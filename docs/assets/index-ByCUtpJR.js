(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const xr={mobility:{nhi:{name:"健保紀錄表",note:"健保表沒有列 0，這裡的 0 代表檢查過、不會搖。",grades:[[0,"檢查過，不會搖"],[1,"已會搖"],[2,"頰舌側水平搖動小於 1 mm"],[3,"頰舌側水平搖動 1 mm 以上"],["D","垂直方向可下壓"]]},miller:{name:"Miller",note:"和健保表的數字不同，這裡的 3 代表垂直也會動。",grades:[[0,"檢查過，只有正常的微小晃動"],[1,"水平搖動增加，最多 1 mm"],[2,"水平搖動超過 1 mm"],[3,"水平和垂直都會搖"]]}},furcation:{hamp:{name:"Hamp",note:"依水平探入的深度分級。健保表記的是幾 mm，目前還不能記。",grades:[[0,"檢查過，探不進根叉"],[1,"水平探入 3 mm 以內"],[2,"水平探入超過 3 mm，沒有貫穿"],[3,"貫穿到另一側"]]},glickman:{name:"Glickman",note:"依骨頭破壞的程度分級。",grades:[[0,"檢查過，沒有根叉病變"],[1,"只影響軟組織，骨頭流失輕微"],[2,"骨頭部分破壞，沒有貫穿"],[3,"貫穿，開口被牙齦蓋住"],[4,"貫穿，看得到開口"]]}}},Ze={mobility:"動搖度",furcation:"根叉"},cn=Object.keys(Ze),yc={mobility:"nhi",furcation:"hamp"},mm={name:"標準未註明",note:"舊檔沒有寫用哪一套標準。",grades:[0,1,2,3].map(n=>[n,n?"意思未註明":"檢查過，正常"])},ii=(n,t)=>xr[n][t]??mm,La=(n,t,e)=>ii(n,t).grades.some(([i])=>i===e),so=n=>[n.mobility?"M"+n.mobility:"",n.furcation?"FI"+n.furcation:""].filter(Boolean),dn=["近心","正中","遠心"],Me=n=>n?"內側":"外側",kn=(n,t)=>dn[n?2-t:t],qr=(n=[])=>n.map(t=>"先看 "+t.n+" "+Me(t.j)+kn(t.j,t.p)+"，那一點可能是 "+t.tooth+" 號牙。").join(""),mf=n=>n===1||n===4,Sc=n=>mf(n.q)?[...n.teeth].reverse():n.teeth,Zi=(n,t)=>mf(n)!==!!t?[2,1,0]:[0,1,2],xh=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],vh=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],Pu={sop:{name:"SOP v3.0 分象限",note:"一次一個象限，外側從門牙往後，繞回後內側回到門牙。"},arch:{name:"全顎，下顎先外側",note:"上顎外側 18 到 28，內側回來。下顎外側 48 到 38，內側回來。"},archInner:{name:"全顎，下顎先內側",note:"上顎外側 18 到 28，內側回來。下顎內側 48 到 38，外側回來。"}},gf=n=>Object.hasOwn(Pu,n);function Ns(n,t,e){return{j:t,jaw:e,name:(e??"")+Me(t),list:n.map((i,s)=>{const r=n[s-1],o=n[s+1],a=o&&Math.floor(o/10)===Math.floor(i/10)?o>i:i>r;return{n:i,order:a!==!!t?[0,1,2]:[2,1,0]}})}}const Ml=n=>[...n].reverse(),yl=new Map;function _f(n,t){const e=n+t;if(!yl.has(e)){const i=Array.from({length:8},(s,r)=>t*10+r+1);yl.set(e,n==="sop"?[Ns(i,0),Ns(Ml(i),1)]:[Ns(xh,0,"上顎"),Ns(Ml(xh),1,"上顎"),Ns(vh,+(n==="archInner"),"下顎"),Ns(Ml(vh),+(n!=="archInner"),"下顎")])}return yl.get(e)}const Bn=["buccal","lingual"],bs=["mesial","mid","distal"],xf=n=>({quadrant:Math.floor(n/10),tooth:n,is_missing:!1,is_implant:!1,mobility:null,mobility_scale:yc.mobility,furcation:null,furcation_scale:yc.furcation,report:"pair",measurements:Object.fromEntries(Bn.map((t,e)=>[t,(e?[...bs].reverse():bs).map(i=>({site:i,pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null}))]))});function So(n){return{q:n,route:"sop",leg:0,at:null,h:[],teeth:Array.from({length:8},(t,e)=>xf(10*n+e+1))}}const Pn=n=>n.teeth.filter(t=>!t.is_missing),je=(n,t)=>n.teeth.find(e=>e.tooth===+t),Qt=(n,t)=>n.measurements[Bn[t]],Xn=n=>[...Qt(n,0),...Qt(n,1)],Es=n=>n.tooth%10>=6||[14,24].includes(n.tooth),Cs=n=>n.teeth[0].report,si=n=>Cs(n)==="pd"?1:2,Ji=(n,t)=>n.is_implant||t.pd===null?null:n.report==="pd"?t.margin_mm===null?null:t.pd+t.margin_mm:t.al,Ni=(n,t)=>Qt(n,t).map(e=>({...e,al:Ji(n,e)})),bo=(n,t)=>!!n.skipped?.includes(Bn[t]);function Ue(n){return _f(n.route,n.q).map(({list:t,...e})=>({...e,faces:t.map(({n:i,order:s})=>({t:je(n,i),j:e.j,order:s})).filter(({t:i})=>!i.is_missing)}))}const Qa=(n,t,e)=>_f(n.route,n.q).find(i=>i.j===e&&i.list.some(s=>s.n===+t)).list.find(i=>i.n===+t).order,Du=({t:n,j:t})=>Qt(n,t).filter(e=>e.pd===null).length,pa=n=>Du(n)>0&&!bo(n.t,n.j);function le(n){const t=Ue(n),{faces:e}=t[n.leg],i=n.at?e.findIndex(c=>c.t.tooth===n.at):0,s=e.slice(Math.max(0,i)).find(pa);if(s){const c=s.order.find(l=>Qt(s.t,s.j)[l].pd===null);return{t:s.t,j:s.j,p:c,left:Du(s),order:s.order,leg:n.leg,wait:!1,gaps:[]}}const r=t.slice(0,n.leg+1).flatMap(c=>c.faces.filter(pa)),o=t.slice(n.leg+1).some(c=>c.faces.some(pa));if(!r.length&&!o)return null;const a=e.at(-1)??r[0];return{t:a.t,j:a.j,p:a.order[0],left:0,order:a.order,leg:n.leg,wait:!0,gaps:r}}const ro=n=>{const t=le(n);return!t||t.wait&&!t.gaps.length},Qs=n=>Pn(n).length&&!le(n)?3:n.leg?2:n.h.length?1:0;function Lo(n,t,e){n.leg=t,n.at=null;const i=le(n);return e&&(i?.wait||i?.t.tooth!==e)&&(n.at=e),n}const gm={pd:null,al:null,margin_mm:null,cej:null,bop:null,pus:null};function Sl(n,t,e){for(const i of Qt(t,e))Object.assign(i,gm);oo(t,e,!1),n.h=n.h.filter(i=>i.n!==t.tooth||i.j!==e),vr(n,li(n).filter(i=>i!==tr(t.tooth,e)))}const tr=(n,t)=>n+"-"+t,li=n=>n.loose??[];function vr(n,t){t.length?n.loose=[...new Set(t)]:delete n.loose,tl(n,lr(n))}const lr=n=>n.late??[];function tl(n,t){const e=li(n),i=[...new Set(t)].filter(s=>e.includes(s));i.length?n.late=i:delete n.late}function oo(n,t,e){const i=Bn.filter((s,r)=>r===t?e:bo(n,r));i.length?n.skipped=i:delete n.skipped}function vf(n,t,e,i,{pd:s,al:r=null}){const o=Qt(t,e)[i];o.pd===null&&n.h.push({n:t.tooth,j:e,p:i}),Object.assign(o,{pd:s,al:t.report==="pd"?null:r}),oo(t,e,!1)}const Ia=n=>n.mobility!==null||n.furcation!==null||Xn(n).some(t=>t.pd!==null||t.bop!==null||t.pus!==null);function Mr(n,t,e){n[t]=e,t==="furcation"&&delete n.furcation_sites;const i=n.unsure?.filter(s=>s!==t);i?.length?n.unsure=i:delete n.unsure}const Mf=n=>Es(n)?n.tooth%10<6?["mesial","distal"]:n.tooth<30?["buccal","mesial","distal"]:["buccal","lingual"]:[];function _m(n,t,e){const i={...n.furcation_sites};e===null?delete i[t]:i[t]=e;const s=Object.values(i);Mr(n,"furcation",s.length?Math.max(...s):null),s.length&&(n.furcation_sites=i)}const Eo=(n,t)=>Pn(n).filter(e=>e[t]===null&&(t==="mobility"||Es(e)&&!e.is_implant));function Lu(n,t){for(const e of Eo(n,t))Mr(e,t,0);return n}function Ua(n,t,e){const i=n.teeth.findIndex(a=>a.tooth===+t),{mobility_scale:s,furcation_scale:r,report:o}=n.teeth[i];n.teeth[i]=Object.assign(xf(+t),{mobility_scale:s,furcation_scale:r,report:o,is_missing:e}),n.h=n.h.filter(a=>a.n!==+t),vr(n,li(n).filter(a=>!a.startsWith(t+"-"))),n.at===+t&&(n.at=null)}function yf(n,t){for(const e of n.flatMap(i=>i.teeth))e.report=t;return n}function Sf(n,t){n.h=[],n.at=null,n.leg=0;const e=Ue(n),i=r=>r.faces.some(o=>Du(o)<3);for(const r of e)for(const{t:o,j:a,order:c}of r.faces)for(const l of c)Qt(o,a)[l].pd!==null&&n.h.push({n:o.tooth,j:a,p:l});if(t&&e[t.leg])return n.leg=t.leg,je(n,t.at)&&(n.at=t.at),n;const s=e.findIndex(r=>r.faces.some(pa));return n.leg=s<0?e.length-1:s&&!i(e[s])?s-1:s,Pn(n).length||(n.leg=0),n}function el(n,t,e=[]){const i=n.flatMap(o=>o.teeth),s=t!=="sop",r=o=>n.some(a=>a.unchecked&&a.teeth.some(c=>o.includes(c)));return(s?[i]:[1,2,3,4].map(o=>i.slice(8*o-8,8*o))).map((o,a)=>{const c={q:s?0:a+1,route:t,leg:0,at:null,h:[],teeth:o};return r(o)&&(c.unchecked=!0),vr(c,n.flatMap(li).filter(l=>o.some(u=>l.startsWith(u.tooth+"-")))),tl(c,n.flatMap(lr)),Sf(c,e[a])})}const bf=n=>{const t=n.flatMap(e=>e.teeth);return[1,2,3,4].map(e=>({q:e,h:n.flatMap(i=>i.h).filter(i=>Math.floor(i.n/10)===e),teeth:t.slice(8*e-8,8*e).map(i=>({...i,measurements:Object.fromEntries(Bn.map((s,r)=>[s,Ni(i,r)]))}))}))},xi={pdMin:1,pdDeep:10,probe:15,recession:5,overlap:4,margin:7,step:5};function Oi(n,t){const{pd:e,al:i=null,margin_mm:s=null}=n[t];if(e==null)return"";const r=i!==null&&s===null,o=r?i-e:0,a=Math.max(...[n[t-1],n[t+1]].map(c=>c?.pd==null?0:Math.abs(c.pd-e)));return[e<xi.pdMin&&"PD 是 "+e,e>=xi.pdDeep&&"PD 有 "+e,i>xi.probe&&"AL 超過 "+xi.probe,o>=xi.recession&&"AL 比 PD 多 "+o,-o>=xi.overlap&&"PD 比 AL 多 "+-o,s>=xi.margin&&"退縮有 "+s,-s>=xi.margin&&"牙齦蓋過 "+-s,a>=xi.step&&"和旁邊的點差 "+a].filter(Boolean).join("、")}const Ts=n=>n.flatMap(t=>t.teeth);function Yr(n){const t=n.flatMap(Pn),e=t.flatMap(Xn),i=e.filter(o=>o.bop!=null),s=e.filter(o=>o.pd!=null),r=i.filter(o=>o.bop).length;return{total:e.length,done:s.length,checked:i.length,positive:r,odd:t.flatMap(o=>[Ni(o,0),Ni(o,1)]).reduce((o,a)=>o+a.filter((c,l)=>Oi(a,l)).length,0),deep:s.filter(o=>o.pd>=6).length,missing:32-t.length}}const nl=5;function xm(n){const t=Ts(n).filter(r=>!r.is_missing),e=r=>!r.is_implant,i=r=>r.map(o=>o.tooth),s=t.filter(r=>Xn(r).some(o=>o.pd>=nl));return{teeth:i(s.filter(e)),implants:i(s.filter(r=>r.is_implant)),partial:i(t.filter(r=>e(r)&&!s.includes(r)&&Xn(r).some(o=>o.pd===null)))}}function Ef(n){const{teeth:t,implants:e,partial:i}=xm(n),s=r=>r.length?"（"+r.join("、")+"）":"";return"PD ≥ "+nl+" mm 共 "+t.length+" 顆牙"+s(t)+(e.length?"，另有植體 "+e.join("、"):"")+(i.length?"。還有 "+i.length+" 顆沒量完":"")}function Rn(n,t){if(!n)throw Error(t)}function Mh(n,t){return Number.isInteger(n)&&n>=0&&n<=t}function vm(n,t,e){const i=t+"_scale",s=n[0]?.[i];return Rn(n.every(r=>r?.[i]===s),Ze[t]+"混用了不同的分級標準。"),s===void 0?n.some(r=>r?.[t])?null:e:(Rn(s===null||Object.hasOwn(xr[t],s),Ze[t]+"的分級標準無法辨識。"),s)}const Mm=n=>Ts(n).map(t=>({quadrant:t.quadrant,tooth:t.tooth,is_missing:t.is_missing,mobility:yh(t.mobility),furcation:yh(t.furcation),measurements:Object.fromEntries(Object.entries(t.measurements).map(([e,i])=>[e,i.map(s=>({site:s.site,pd:s.pd,al:t.report==="pd"?Ji(t,s):s.al}))]))})),yh=n=>n==="D"?3:Math.min(n??0,3);function ym(n){const t=Ts(n),e=t.filter(o=>o.is_implant),i=t.filter(o=>o.report==="pd").flatMap(o=>Xn(o).filter(a=>a.pd!==null&&Ji(o,a)===null)),s=[e.length&&e.map(o=>o.tooth).join("、")+" 是植體，標準版沒有這個欄位，看起來會像自然牙。",i.length&&"有 "+i.length+" 點沒有 AL，因為沒報牙齦邊緣，標準版會留空。"].filter(Boolean);return[...cn.flatMap(o=>{const a=n.flatMap(l=>Eo(l,o)).length,c=t.filter(l=>l[o]==="D"||l[o]>3);return[a&&Ze[o]+"還有 "+a+" 顆未記，標準版會照舊寫成 0。",c.length&&c.map(l=>l.tooth).join("、")+" 的"+Ze[o]+"是 "+c[0][o]+"，標準版只有 0 到 3，會寫成 3。"].filter(Boolean)}),...s]}function Sm(n){const t=n[0]?.report;return Rn(n.every(e=>e?.report===t),"檔案混用了不同的報法。"),Rn(t===void 0||t==="pair"||t==="pd","檔案的報法無法辨識。"),t??(n.some(e=>Object.values(e?.measurements??{}).flat().some(i=>i?.pd!=null&&i.al===null))?"pd":"pair")}const bl=(n,...t)=>n==null||t.includes(n);function bm(n,t,e){if(!n)return null;let{pd:i,al:s,margin_mm:r=null,cej:o=null,bop:a=null,pus:c=null}=n;const l=i!==null;if(l&&!Mh(i,19)||!bl(a,!0,!1)||!bl(c,!0,!1))return null;if(t==="pair"){if((l?!Mh(s,19):s!==null)||r!==null||o!==null)return null}else if(!e&&l&&s!==null&&([r,s]=[s-i,null]),s!==null||!bl(o,"hidden")||r!==null&&(!l||!Number.isInteger(r)||i+r<0))return null;return{pd:i,al:s,margin_mm:r,cej:o,bop:a,pus:c}}function Tf(n,t=[],e={}){Rn(Array.isArray(n)&&n.length===32,"請選擇包含 32 個 FDI 牙位的 PerioVoice JSON。");const i=Object.fromEntries(cn.map(a=>[a,vm(n,a,e[a])])),s=Sm(n),r=n[0].report!==void 0,o=new Map(n.map(a=>[a?.tooth,a]));return[1,2,3,4].map(a=>{const c=So(a);for(const u of c.teeth){const h=o.get(u.tooth),f=u.tooth+" 號牙";Rn(h&&h.quadrant===a&&typeof h.is_missing=="boolean",f+" 的編號或缺牙狀態有誤。"),u.is_missing=h.is_missing,u.is_implant=h.is_implant??!1,u.report=s,Rn(typeof u.is_implant=="boolean"&&!(u.is_implant&&u.is_missing),f+" 的植體狀態有誤。");for(const d of cn){const g=d+"_scale",v=!(g in h),m=!u.is_missing&&(d==="mobility"||Es(u)&&!u.is_implant);let p=h[d],M=!v&&!!h.unsure?.includes?.(d);Rn(p===null?!v:La(d,i[d],p),f+" 的分級不適用。"),v&&p===0&&(p=null,M=!0),Rn(m||p===null,f+(u.is_missing?" 同時有缺牙與檢查資料。":" 的分級不適用。")),u[d]=p,i[d]!==void 0&&(u[g]=i[d]),M&&m&&p===null&&(u.unsure??=[]).push(d)}if(h.furcation_sites){const d=Object.entries(h.furcation_sites);Rn(d.length&&d.every(([g,v])=>Mf(u).includes(g)&&La("furcation",i.furcation,v))&&Math.max(...d.map(([,g])=>g))===u.furcation,f+" 的根叉位置有誤。"),u.furcation_sites={...h.furcation_sites}}h.skipped&&(Rn(!u.is_missing&&Array.isArray(h.skipped)&&h.skipped.length&&h.skipped.every(d=>Bn.includes(d)),f+" 的留白記號有誤。"),u.skipped=Bn.filter(d=>h.skipped.includes(d)));for(const[d,g]of Object.entries(u.measurements)){const v=h.measurements?.[d];Rn(Array.isArray(v)&&v.length===3,f+" 的位點數量有誤。");for(const m of g){const p=bm(v.find(M=>M?.site===m.site),s,r);Rn(p,f+" 的位點或數值有誤。"),Rn(!u.is_missing||Object.values(p).every(M=>M===null),f+" 同時有缺牙與檢查資料。"),Object.assign(m,p)}}}const l=t[a-1];return Sf(c,l===!0?{leg:1}:l&&typeof l=="object"?l:null)})}function Em(n){return[1,2,3,4].map(t=>{const e=n.length===4?n[t-1]:n[0],i=Pn(e).filter(l=>l.quadrant===t),s=i.flatMap(Xn),r=s.filter(l=>l.pd!==null).length,o=le(e),a=Ue(e).slice(0,e.leg+1).flatMap(l=>l.faces).filter(l=>o?.gaps.some(u=>u.t===l.t&&u.j===l.j)),c=s.length?r===s.length?"完成":o?o.wait?a.length?"漏 "+a[0].t.tooth+" "+Me(a[0].j):"待繞回":o.t.quadrant===t?o.t.tooth+" "+Me(o.j)+kn(o.j,o.p):"還沒報完":"其餘留白":"全缺牙";return{q:t,total:s.length,done:r,next:c}})}function wf(n){const t=Yr(n),e=t.total-t.done;return`<div class="summaryBox"><b>${t.done} / ${t.total} 位點</b> · 缺牙 ${t.missing} 顆<br>PD ≥ 6 mm 共 ${t.deep} 點<br>${Ef(n)}<br>BOP 陽性 ${t.positive} / 已檢 ${t.checked} 點 · 未記 ${t.total-t.checked} 點${t.odd?`<br><span class="warn">數值少見，請再確認 ${t.odd} 點</span>`:""}</div>
 <div class="checkRows">${Em(n).map(({q:i,total:s,done:r,next:o})=>`<button data-jump="${i}"><b>Q${i}</b><span>${r} / ${s}</span><span>${o}</span></button>`).join("")}</div><p class="auditNote">${e?"還有 "+e+" 個位點未量測，匯出時留白。":"已無待測位點。"} 未記 BOP 不算陰性。${cn.map(i=>{const s=n.flatMap(r=>Eo(r,i)).length;return s?Ze[i]+"還有 "+s+" 顆未記，不算正常。":""}).join("")}</p>`}function Tm(n,t,e){let i=0,s="",r=!1,o=4,a=6;n.innerHTML=`<div class="cTop"><strong id="cName"></strong>
 <div class="cSides"><button></button><button></button></div>
 <div class="sp"></div><button id="cFold">收合</button></div>
 <div id="cBody"><div class="cFrame"><div class="cLabels"><b>FDI</b><b>BOP</b><b>PD</b><b>AL</b><small></small></div><div class="cScroll"><div class="cRow"></div></div></div>
 <div class="cLegend"><span>PD</span><label>橘 ≥ <select aria-label="PD 橘色門檻"></select></label><label>紅 ≥ <select aria-label="PD 紅色門檻"></select></label><span>mm</span><span class="cBlue">━ AL</span><span><em>●</em> 出血 · − 無 · ○ 未記</span></div></div>`;const c=M=>n.querySelector(M),l=c(".cScroll"),u=c(".cRow"),h=c("#cFold"),f=[...n.querySelectorAll(".cSides button")],[d,g]=n.querySelectorAll("select");let v;function m(){for(const[M,S,_,A]of[[d,1,a-1,o],[g,o+1,19,a]])M.innerHTML=Array.from({length:_-S+1},(b,R)=>"<option>"+(S+R)+"</option>").join(""),M.value=A}m(),d.onchange=g.onchange=()=>{o=+d.value,a=+g.value,m(),e(o,a)},f.forEach((M,S)=>M.onclick=()=>{i=S,r=!1,p(!0)}),h.onclick=()=>{r=!r,p(!0)},u.onclick=M=>{const S=M.target.closest("[data-tooth]");S&&t(+S.dataset.tooth)};function p(M){const{s:S,n:_,current:A,draft:b}=v,R=Sc(S),w=Zi(S.q,i);if(c("#cName").textContent="Q"+S.q+" 判讀"+(b?" · 草稿":""),f.forEach((L,V)=>{L.textContent=Me(V),L.setAttribute("aria-pressed",V===i)}),h.textContent=r?"展開":"收合",h.setAttribute("aria-expanded",!r),c("#cBody").hidden=r,r)return;const x=R.map(L=>{const V=i?L.measurements.lingual:L.measurements.buccal;return w.map(z=>V[z])}),y=x.flat().some(L=>L.al>10)?20:10;c(".cLabels small").innerHTML="0<br>"+y;const D=l.scrollLeft;let U="",O="",X=!1;u.innerHTML=R.map((L,V)=>{const z=x[V],et=tt=>'<span class="cValues">'+z.map((ut,ht)=>{const mt=ut[tt],Ot=tt==="bop",Q=A&&!A.wait&&A.t.tooth===L.tooth&&A.j===i&&A.p===w[ht],$=Ot?mt?"positive":"":tt==="al"?"cBlue":mt>=a?"critical":mt>=o?"elevated":"",pt=Ot?mt?"出血":mt===!1?"未出血":"未記錄":mt==null?"未測":mt+" mm",It=Ot?"":Oi(i?L.measurements.lingual:L.measurements.buccal,w[ht]);return`<i title="${L.tooth} ${Me(i)}${kn(i,w[ht])} ${tt.toUpperCase()} ${pt}${It&&"，請再確認："+It}" class="${$} ${Q?"cNext":""} ${mt==null?"cBlank":""} ${It&&"odd"}">${Ot?mt?"●":mt===!1?"−":"○":mt??"–"}</i>`}).join("")+"</span>";z.forEach((tt,ut)=>{if(L.is_missing||tt.al==null){X=!1;return}const ht=(3*V+ut)*24+12,mt=4+32*tt.al/y;U+=(X?"L":"M")+ht+" "+mt,X=!0,O+='<circle cx="'+ht+'" cy="'+mt+'" r="2.6"/>'});const st=so(L).join(" ");return`<button class="cTooth ${L.tooth===_?"cActive":""} ${L.is_missing?"cAbsent":""}" data-tooth="${L.tooth}"><strong>${L.tooth} <small>${st}</small></strong>${L.is_missing?"<span>缺牙</span>":et("bop")+et("pd")+et("al")}</button>`}).join("")+`<svg role="img" aria-label="AL 折線，向下增加，0 至 ${y} mm" viewBox="0 0 576 40" preserveAspectRatio="none"><path d="M0 4H576 M0 20H576 M0 36H576" stroke="#d6e6f2" stroke-dasharray="3 3"/><path d="${U}" stroke="#2576d1" stroke-width="1.8" fill="none"/><g fill="#2576d1">${O}</g></svg>`;const F=u.querySelector(".cActive");l.scrollLeft=M&&F?F.offsetLeft+(F.offsetWidth-l.clientWidth)/2:D}return(M,S,_,A,b)=>{const R=S+"/"+_+"/"+(b?M.h.length:""),w=R!==s||!l.clientWidth;w&&(i=_),s=R,v={s:M,n:S,current:A,draft:b},p(w)}}const Ps=(n,t)=>{const e=t.charCodeAt(0)-n.charCodeAt(0),i=String.fromCharCode(n.charCodeAt(0)+9),s=RegExp("["+n+"-"+i+"]","g");return r=>r.replace(s,o=>String.fromCharCode(o.charCodeAt(0)+e))},ao=Ps("0","０"),Cn=Ps("0","₀"),wm=Ps("0","٠"),il=Ps("０","0"),Am=Ps("₀","0"),Rm=Ps("٠","0"),sl=Ps("⑴","①"),ma=n=>Rm(Am(il(n))),Cm=n=>String.fromCharCode(9312+n-10),Af=n=>String.fromCharCode(9332+n-10),un=n=>{const t=sl(il(n));return t>="①"&&t<="⑩"?t.charCodeAt(0)-9312+10:Number(t)},Pm=[[/(mesio|disto|mid)-?\s*(?:buccal|labial|facial)/g,"$1外側"],[/(mesio|disto|mid)-?\s*(?:palatal|lingual)/g,"$1內側"],[/(?:buccal|labial|facial)(?:\s*side)?/g,"外側"],[/(?:palatal|lingual)(?:\s*side)?/g,"內側"],[/(?:頰|頬|颊|夾|唇)(?:側|侧|面)|外侧/g,"外側"],[/(?:顎|腭|齶|鄂|舌)(?:側|侧|面)|内侧/g,"內側"],[/mesi(?:al|o)|近中/g,"近心"],[/dist(?:al|o)|远心|遠中|远中/g,"遠心"],[/mid(?:dle)?|中央|中間|中间|中點/g,"正中"],[/((?:近心|正中|遠心)+)[\s、,，]*(外側|內側)/g,"$2$1"],[/(?:not?|without|無|无|沒有|没有|沒|没|未|不)\s*(?:bleeding|bop|出血|流血)|(?:bop|出血)\s*(?:negative|陰性|阴性)/g,"未出血"],[/(?:有\s*)?(?:bleeding|bop|出血|流血)(?:\s*(?:positive|陽性|阳性))?/g,"出血"],[/(?:三點|三個點|三个点|整面|全部|全)都?(?=未?出血)/g,"都"],[/missing|缺失/g,"缺牙"],[/(?:mobility|動搖度?|动摇度?|搖動度?|摇动度?|搖度|摇度|搖|摇)/g,"動搖度"],[/furcation(?:\s*involvement)?|根分叉|根分岔|根岔|分叉|分岔|fi/g,"根叉"],[/(動搖度|根叉)\s*(?:class|grade|degree)?\s*(one|two|three)/g,(n,t,e)=>t+{one:1,two:2,three:3}[e]],[/(動搖度|根叉)\s*(?:class|grade|degree)/g,"$1"],[/(?:其他|其它|其余|剩下)的?/g,"其餘"],[/下[一1]?(?:[顆颗棵課课刻科克]|[個个]牙?)|\bnext(?:\s*tooth)?/g,"下顆"],[/(?:[這这那][一1]?[顆颗]\s*)?(?:跳過|跳过|略過|略过|\bskip\b)/g,"跳過"],[/跳至|先量|先報|先报|回到/g,"跳到"],[/从/g,"從"],[/(?:開始|开始)?(?:重新報|重新报|重报|重唸|重念)/g,"重報"],[/(從\s*[^\s，,。]{2,4}?)\s*(?:開始|开始)?(?:重報|重來|重来)/g,"$1重報"],[/\bimplant\b|植牙|植体/g,"植體"],[/(?:not?|without|無|无|沒有|没有|沒|没|未)\s*(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿|膿|脓)/g,"未溢膿"],[/(?:有\s*)?(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿)/g,"溢膿"],[/(?:更)?改(?:成|為|为)?/g,"改"],[/(?:沒有|没有|沒|没|無|无)\s*(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)|看不到\s*cej/g,"無退縮"],[/(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)/g,"退縮"],[/(?:牙齦|牙龈)?(?:蓋過|盖过)(?:\s*cej)?/g,"蓋過"],[/[換换]到?([上下])[顎腭颚]/g,"換$1顎"],[/[換换]到?外側/g,"換外側"],[/(?:不對)+|不对|錯了|說錯了?|講錯了?|更正/g,"不對"],[/[換换]到?內側/g,"換內側"],[/绕回|繞迴|[換换][側邊面]/g,"繞回"],[/重来/g,"重來"],[/上[一1][颗顆]/g,"上一顆"],[/号/g,"號"],[new RegExp("(?<=[0-9一二三四五六七八號])\\s*(?:和|跟|與|及|還有)\\s*(?=[0-9一二三四十])","g"),"、"]],Dm=/^\s*(?:繞回|绕回|繞迴|[換换]到?(?:(?:內|内|外|頰|颊|唇|顎|腭|舌)[側侧]|[上下][顎腭颚])|換側|換邊|換面)/,Lm=n=>Pm.reduce((t,[e,i])=>t.replace(e,i),n.toLowerCase()),bc=n=>n.replaceAll("動搖度","M").replaceAll("根叉","F").replace(/上一顆|重來/g,"R").replace(/[零〇一二兩三四五六七八九幺]/g,t=>"0012234567891"["零〇一二兩三四五六七八九幺".indexOf(t)]).replace(/十([0-9]?)/g,(t,e)=>Cm(10+Number(e))).replace(/([MF])其餘正常/g,(t,e)=>"其餘"+e+"0").replace(/([MF])正常/g,(t,e)=>e+"0").replace(/([MF])(?:未檢查|沒檢查|沒有檢查|未記)/g,"$1x").replace(/([MF][0-9d①-⑩])[度級级]/g,"$1"),Im=/[0-9①-⑩０-９⑴-⑽]/,Na=/那個|這個|然後|接下來|再來|接著|剛剛|剛才|也|好|喔|哦|欸|嘛|吧|的|[嗯恩呃啊]/g,Um=/^(?:[0-9①-⑩０-９⑴-⑽]|[MF](?:[0-9dx①-⑩]|(?![^]))|R|d|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞])+$/,Nm=/1(?:點|下|會|起|直|樣|定|邊|些|半)|(?:[0-9]?[①-⑩]|[0-9])(?:秒|分鐘|個|次|天|週|歲|年|遍)/g,ws="[零〇一二兩三四五六七八九幺十0-9０-９⑴-⑽]",Sh=RegExp("(?:"+ws+")+","y"),bh=RegExp("一(?:點|下|會|起|直|樣|定|邊|些|半)|"+ws+"+(?:秒|分鐘|個|次|天|週|歲|年|遍)","y"),Om=RegExp("(?:動搖度|根叉)(?:其餘正常|正常|未檢查|沒檢查|沒有檢查|未記|d|"+ws+"[度級级]?)?|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞]|上一顆|重來|"+Na.source+"|"+ws,"y"),Ec="\\s、,，。；;！!？?",Fm=RegExp("["+Ec+"]+|[^"+Ec+"]+","g"),km=RegExp("^["+Ec+"]"),Kr="",ga="",Iu="[ "+Kr+"]*",Bm="[ 、"+Kr+"]*",Xi="[1-4][1-8]",Rf="外側|內側|缺牙|植體|M|F",zm=RegExp("([2-4]?)([②-⑨])(?=(?: *、 *(?:"+Xi+"|[2-4]?[②-⑨])(?:號牙?)?)*(?:號|"+Iu+"(?:"+Rf+")))","g"),Hm=RegExp("(?<![0-9])((?:"+Xi+" *、 *)+)(?=[₁-₄][₁-₈])","g"),Vm=RegExp("((?:跳到|從) *)(?:("+Xi+")|([2-4]?)([②-⑨]))","g"),Gm=RegExp("((?:"+Xi+Bm+")+)(?=[₁-₄][₁-₈]"+Iu+"缺牙)","g"),_a=n=>n%10-Math.floor(n/10)>=4,Tc=n=>{const t=[];for(let e=0;e<n.length;e+=2)t.push(n.slice(e,e+2).join("/"));return t.join(" ")},Zr=(n,t)=>{if(t===2)return Tc(n);const e=[];for(let i=0;i<n.length;i+=3)e.push(n.slice(i,i+3).join("/"));return e.join(" ")};function Wm(n,t){const e=[];let i=0;const s=r=>(r.lastIndex=i,r.exec(n)?.[0]??"");for(;i<n.length;){let r="",o="",a;for(;!s(bh)&&(a=s(Om));)[r,i]=[r+a,i+a.length];if(i<n.length){const d=r.match(RegExp("(?:"+Na.source+")+$"))?.[0]??"";[r,o]=[r.slice(0,r.length-d.length),d]}for(r&&e.push({piece:r,code:bc(r.replace(Na,""))});i<n.length&&((a=s(bh))||!s(Sh));)[o,i]=[o+(a||n[i]),i+(a.length||1)];if(!o)continue;const c=s(Sh),l=bc(c).length%(t===1?3:2),u=c.slice(0,l),h=!l&&c.length<=6&&i+c.length===n.length,f=RegExp(ws+"$").exec(r)?.[0]??"";e.push({piece:o,lead:f,tight:!!f&&!!c&&o.length===2,code:ga,stretch:o,label:o+(l?u:h?c:""),drop:l||(h?c.length:0),whole:!!c&&!l,talk:o.length>1&&!l,open:!c||/^[上下這那]$/.test(o)&&c.length<2&&i+1===n.length})}return e}const Cf=n=>n.length>42?n.slice(0,40)+"…":n,jm={"⊖":"負","⊕":"正","⊟":"減","⊞":"加"},Xm={負:"⊖",负:"⊖","-":"⊖","−":"⊖","－":"⊖",minus:"⊖",正:"⊕","+":"⊕","＋":"⊕",plus:"⊕",減:"⊟",减:"⊟",加:"⊞"},$m=n=>n.replace(RegExp("(minus|plus|[負负正減减加]|[-−－+＋])(?=[\\s、,，]*"+ws+")","g"),(t,e,i,s)=>/[-−－+＋]/.test(e)&&/[0-9０-９]$/.test(s.slice(0,i))&&!RegExp("(?:退縮|蓋過)(?:"+ws+"|[-+\\s⊖⊕⊟⊞])*$").test(s.slice(0,i))?e:Xm[e]),Pf=n=>n>=10?Af(+n):ao(String(+n)),qm="(1[0-9]|[0-9])\\s*/\\s*(1[0-9]|[0-9])";function Ym(n,t,e=2){const i=b=>Wn(b,e),s=Lm(il(n).replaceAll("／","/")),r=(e===1?$m(s):s).replace(e===1?/(?:1[0-9]|[0-9])(?:\s*\/\s*(?:1[0-9]|[0-9]))+/g:RegExp(qm,"g"),b=>" "+b.split("/").map(R=>Pf(R.trim())).join("")+" "),o=[],a=[],c=[];for(const b of r.match(Fm)??[]){if(km.test(b)){a.push({piece:b,code:/、/.test(b)?"、":" "});continue}const R=bc(b.replace(Na,"")).replace(/^((?:[0-9①-⑩]|號牙?)+)沒有$/,"$1缺牙");!R||Um.test(R)?a.push({piece:b,code:R}):Im.test(R.replace(Nm,""))?a.push(...Wm(b,e)):(o.push(i(b)),a.push({piece:b,code:Kr}))}let l=a.map(b=>b.code).join("").replace(/([MF]) +(?=[0-9dx①-⑩])/g,"$1").replace(Vm,(b,R,w,x,y)=>R+Cn(w??(x||"1")+(un(y)-10))).replace(zm,(b,R,w)=>(R||"1")+(un(w)-10)).replace(RegExp("("+Xi+")(?:號牙?|(?="+Iu+"(?:"+Rf+")))","g"),(b,R)=>Cn(R)).replace(/號牙?/g,"").replace(Gm,(b,R,w,x)=>{const y=b.match(RegExp(Xi,"g"));return!t.h.length&&!/[0-9①-⑩０-９⑴-⑽] *$/.test(x.slice(0,w))&&new Set(y).size===y.length&&y.every(D=>Uu(t,D))?b.replace(RegExp(Xi,"g"),Cn):b}).replace(Hm,b=>b.replace(RegExp(Xi,"g"),R=>(e===1||_a(+R)?Cn:wm)(R)));const u=b=>i(b.map(R=>R.piece).join(""));a.forEach((b,R)=>{if(!b.stretch)return;const w=u(a.slice(0,R)),x=u(a.slice(R+1)),y=i(b.label),D=[];b.whole&&D.push({label:"不收「"+i(b.stretch)+"」，後面的數字照收",text:w+" "+x}),(!b.whole||b.drop)&&D.push({label:"略過這段",text:w+" "+x.slice(b.drop)}),c.push({label:y,note:"聽不懂「"+y+"」，裡面有數字，漏掉的話後面會錯位。",choices:D,said:i(b.stretch),items:[],offset:0,end:0,talk:b.talk?i(b.stretch):null,stretch:b.stretch,lead:b.lead,tight:b.tight,open:b.open&&!/\S/.test(u(a.slice(R+2)))})});const h=[],f=a.findIndex(b=>b.stretch),d=l.indexOf(ga),g=(e===1?Km:Df)(d<0?l:l.slice(0,d),t);if(g.ask){const b=d<0?"":" "+u(a.slice(f));for(const R of g.ask.choices)R.text+=b;h.push({items:[],offset:0,end:0,...g.ask})}l=g.code+(d<0?"":l.slice(d)),e===2&&(l=sl(l));let v="",m=!1,p=!1;const M=new Set,S=new Set,_=new Set,A=new Map;for(const b of l){if(b==="、"&&(p=!0),b===Kr&&S.add(v.length),b===ga&&A.set(v.length,[...A.get(v.length)??[],c.shift()]),[" ","、",Kr,ga].includes(b)){m=!0;continue}p&&_.add(v.length),p=!1,m&&M.add(v.length),m=!1,v+=b}return{marked:v,starts:M,commas:_,talk:S,unread:A,asks:h,aside:o}}const Uu=(n,t)=>n.teeth.some(e=>!e.is_missing&&String(e.tooth)===t);function Km(n){return{code:n.replace(new RegExp("(?<![0-9①-⑩０-９⑴-⑽₀-₉])(?:1[0-5]|[0-9])(?: +(?:1[0-5]|[0-9])(?![0-9①-⑩０-９⑴-⑽₀-₉]))+(?![0-9①-⑩０-９⑴-⑽₀-₉])","g"),t=>t.trim().split(/ +/).map(Pf).join(""))}}function Nr(n,t=15){let e=[[]];for(const i of n){const s=un(i),r=s>10&&i>="①"&&i<="⑩";e=e.flatMap(o=>r?[[...o,s],[...o,10,s-10]]:[[...o,s]]),e.length>64&&(e.length=64)}return e.filter(i=>i.every(s=>s<=t))}function Df(n,t){const e=n.replace(/([MF])[0-9①-⑩]/g,"$1$1");for(const{0:i,index:s}of e.matchAll(/[0-9①-⑩０-９⑴-⑽](?:[0-9①-⑩０-９⑴-⑽ 、]*[0-9①-⑩０-９⑴-⑽])?/g)){const r=e.slice(s+i.length),o=/^ *(?:近心|正中|遠心|都)*未?(?:出血|溢膿)/.test(r)&&i.slice(-2),a=o&&Uu(t,o)?i.slice(0,-2).trimEnd():i,c=Zm(a),l=c??Jm(i,r,t);if(!l)continue;const u=s+(l.skip??0),h=s+(c?a:i).length,f=g=>Wn(n.slice(0,u)+" ")+g+Wn(" "+n.slice(h)),d=n.slice(0,u)+l.code+n.slice(h);return l.choices?{code:d,ask:{label:Cf(Wn(n.slice(u,h)).trim()),note:l.note,choices:l.choices.map(({label:g,insert:v})=>({label:g,text:f(v)}))}}:(n=d,Df(n,t))}return{code:n}}const Oa=n=>" "+n.map(t=>t>=10?Af(t):ao(String(t))).join("")+" ",Lf=n=>n.map(t=>({label:Cf(Tc(t)),insert:Tc(t)}));function Zm(n){const t=n.match(/[0-9①-⑩]+/g)?.find(r=>/[②-⑩]/.test(r)&&r[1]);if(!t)return null;let e=n.indexOf(t);n.slice(0,e).replace(/[ 、]/g,"").length%2&&(e=n.slice(0,e).search(/[^ 、][ 、]*$/));let i=[{values:[],deep:!1}];for(const r of n.slice(e).match(/[^ 、]+/g))for(const o of r){const a=un(sl(il(o))),c=a>10&&r[1]&&/[②-⑩]/.test(o),l=({values:u,deep:h},...f)=>({values:[...u,...f],deep:h||o>="①"&&o<="⑩"&&f[0]>15});i=i.flatMap(u=>c?[l(u,a),l(u,10,a-10)]:[l(u,a)]),i.length>64&&(i.length=64)}if(i=i.filter(r=>r.values.length%2===0),!i.length)return null;const s=i.filter(r=>!r.deep);return s.length&&(i=s),i=i.map(r=>r.values),s.length===1?{skip:e,code:Oa(i[0])}:{skip:e,code:Oa(i[0]),note:"「十」後面緊接數字，有不同的拆法。也可以改打 7/10 這種寫法。",choices:Lf(i.slice(0,6))}}function Jm(n,t,e){const i=n.match(/[^ 、]+/g);if(i.length<2||!i.every(o=>/^(?:[0-9]|1[0-5])$/.test(o))||!i.some(o=>o[1])||/^[ 、]*(?:[₁-₄]|未?(?:出血|溢膿))/.test(t)&&i.every(o=>Uu(e,o)))return null;const s=i.map(Number),r=[...i.join("")].map(Number);return s.length%2?null:r.length%2?{code:Oa(s)}:{code:Oa(r),note:"兩位數有兩種讀法。也可以改打 10/11 這種寫法。",choices:Lf([s,r])}}function Wn(n,t=2){return t===1&&(n=n.replace(/[０-９⑴-⑽]+/g,e=>" "+Zr([...e].map(un),1)+" ")),ma(sl(n).replace(/([₁-₄][₁-₈])/g," $1號").replace(/([١-٤][١-٨])/g," $1、").replace(/[MF][0-9dx０-９①-⑩]|[0-9０-９①-⑩]{2}/g,e=>/^[０-９①-⑩]{2}$/.test(e)&&/[０-９]/.test(e)?" "+[...e].map(i=>i>="①"&&i<="⑩"?un(i):i).join("/")+" ":e)).replace(/[①-⑩]/g,e=>" 十"+" 一二三四五六七八九"[un(e)-10].trim()+" ").replace(/([MF])x/g,"$1未檢查").replaceAll("R"," 重來 ").replaceAll("下顆"," 下一顆 ").replaceAll("M","動搖度").replaceAll("F","根叉").replace(/[⊖⊕⊟⊞]/g,e=>jm[e]).replace(/[\u0001\u0002]/g," ")}function Se(n,t){if(!n)throw Error(t)}const on="[1-4][1-8]",wi="(?:近心|正中|遠心)",Ci="[0-9①-⑩⑴-⑽]",Io=n=>n.match(/../g),qe=n=>RegExp("^"+n),Be={signTeeth:qe("((?:"+on+")+)(未)?(出血|溢膿)"),sites:qe("((?:"+on+")+)(外側|內側)("+wi+"+|都)(未)?(出血|溢膿)"),sideless:qe("("+on+")("+wi+"+|都)(未)?(出血|溢膿)"),sign:qe("(外側|內側)?("+wi+"+|都)?(未)?(出血|溢膿)"),missing:qe("((?:"+on+")+)缺牙"),implant:qe("((?:"+on+")+)植體"),grade:qe("((?:"+on+")+)([MF])([0-9dx①-⑩])"),entrance:qe("("+on+")?(外側|內側近心|內側遠心|內側|近心|遠心)F([0-9x①-⑩])"),rest:qe("其餘([MF])0"),restDry:qe("其餘未(出血|溢膿)"),next:qe("下顆"),wrap:qe("(繞回|換內側|換外側|換[上下]顎)"),notMissing:qe("不對(?=((?:"+on+")+)缺牙)"),back:qe("(?:R|重報|不對(?=[0-9①-⑩⑴-⑽]))"),again:qe("(從)?("+on+")(外側|內側)?重報"),jump:qe("跳到("+on+")(外側|內側)?"),skip:qe("("+on+")?(外側|內側)?跳過"),clear:qe("("+on+")清空"),change:qe("("+on+")?(外側|內側)?("+wi+")?改("+Ci+"+)"),margin:qe("("+on+")?(外側|內側)?("+wi+")?(退縮|蓋過)("+Ci+"+)"),signed:qe("(?:(?:"+on+")?(?:外側|內側)?(?:"+wi+")?(?:退縮|蓋過)"+Ci+"*)?[⊖⊕⊟⊞](?:"+Ci+"|[⊖⊕⊟⊞])*"),noMargin:qe("("+on+")?(外側|內側)?("+wi+")?無退縮")},Qm=RegExp("^(?:"+on+")+缺牙"),Eh=RegExp("從("+on+")(外側|內側)?重報"),tg=RegExp("^(?:"+Ci+"\\s*(?=下顆))?(?:下顆)?((?:"+Ci+"|\\s)*)(?:下顆)?\\s*R"),Th=/[0-9①-⑩]/,$n=/[0-9①-⑩⑴-⑽]/,Os=n=>+(n==="內側"),eg=n=>bs[dn.indexOf(n)];function Nu(n,t){let e=structuredClone(n),i=[],s=[],r=[],o=[],a="",c="",l=new Set,u=new Set,h=new Set,f=new Map,d="",g=[],v=[],m=[],p=[],M=[];const S=new Map,_=si(e),A=_===1,b=E=>{const H=je(e,E);return Se(H,"請確認目前象限與牙位 "+E),H},R=E=>{let H=b(E);return Se(!H.is_missing,E+" 已標記缺牙"),H},w=(E,H)=>E+" "+Me(H),x=e.h.at(-1);let y=x?Qt(b(x.n),x.j)[x.p]:null,D=x?{n:x.n,j:x.j}:null,U=null,O=!1,X=!1;const F=E=>{E?e.straddled=!0:delete e.straddled},L=E=>/^[₀-₉]{2}/.test(c.slice(E)),V=E=>/^[٠-٩]{2}/.test(c.slice(E)),z=E=>/^[０-９]{2}/.test(c.slice(E)),et=E=>L(E)||!z(E)&&Pn(e).some(H=>String(H.tooth)===a.slice(E,E+2)),st=()=>{const E=le(e);return E&&!E.wait?{n:E.t.tooth,j:E.j,p:E.p,step:3-E.left}:null},tt=(E,H=c.length)=>Wn(Array.from(c.slice(E,H),(I,ct)=>(ct&&l.has(E+ct)?" ":"")+I).join(""),_),ut=E=>[...f.entries()].filter(([H])=>H>=E).reduce((H,[I,ct],vt,Rt)=>H+ct.map(Yt=>" "+Yt.said).join("")+" "+tt(I,Rt[vt+1]?.[0]),tt(E,[...f.keys()].find(H=>H>=E))),ht=E=>{const H=tt(0,E);return Qm.test(a.slice(E))?H:H.replace(/不對\s*$/," 重來 ")},mt=(E,H,I,ct,vt)=>{g.push({label:I,note:ct,items:[],offset:E,end:E+H,choices:vt.map(([Rt,Yt])=>({label:Rt,text:ht(E)+" "+Wn(Yt,_)+" "+ut(E+H)}))}),i.push(I+" 待確認")},Ot=(E,H)=>Ue(e)[e.leg].faces.findIndex(ct=>ct.t.tooth===E&&ct.j===H),Q=(E,H,I)=>{const ct=o.find(Yt=>Yt.n===E&&Yt.j===H),vt=Qt(b(E),H),Rt=ct?ct.stored:vt.some(Yt=>Yt.pd!==null);return ht(ct?ct.offset:I)+(Rt?" "+E+"號"+Me(H)+"重報 ":" ")},$=()=>{const E=li(e);return Ue(e)[e.leg].faces.map(H=>({n:H.t.tooth,j:H.j})).filter(H=>E.includes(tr(H.n,H.j)))},pt=E=>$().every(H=>H.n===E.t.tooth&&H.j===E.j),It=E=>{const H=$(),[I]=H,ct=Y=>H.some(nt=>nt.n===Y.n&&nt.j===Y.j),vt=o.filter(ct),Rt=H.filter(Y=>vt.find(nt=>nt.n===Y.n&&nt.j===Y.j)?.stored??!vt.some(nt=>nt.n===Y.n&&nt.j===Y.j)),{faces:Yt}=Ue(e).find(Y=>Y.faces.some(nt=>nt.t.tooth===I.n&&nt.j===I.j)),ge=Yt.slice(Yt.findIndex(Y=>Y.t.tooth===I.n)).map(Y=>({n:Y.t.tooth,j:Y.j,t:Y.t})).filter(Y=>Qt(Y.t,Y.j).some(nt=>nt.pd!==null)),k=Y=>Y.n+"號"+Me(Y.j)+"重報 ";return{label:"從 "+w(I.n,I.j)+" 重報",text:ht(vt[0]?.offset??E)+" "+(Rt.length?ge.every(ct)&&H.every(Y=>Y.j===I.j)?"從"+k(I):[...Rt].reverse().map(k).join("")+(Rt[0].n===I.n&&Rt[0].j===I.j?"":"跳到"+I.n+"號"+Me(I.j)+" "):"")}},yt=(E,{label:H,note:I,options:ct=[],range:vt=!1,open:Rt=!1,partial:Yt=!1,fill:ge})=>{const k=st(),Y=a.slice(E),nt=Y.match(Eh);if(nt){const[,Vt,ie]=nt,xe=Ot(+Vt,ie?Os(ie):k?.j??le(e)?.j),Oe=k?Ot(k.n,k.j):1/0;if(xe>=0&&xe<=Oe){i.push("放棄後面沒對齊的內容");for(const En of[...f.keys()])En<=E+nt.index&&f.delete(En);const _i=$().filter(En=>{const C=Ot(En.n,En.j);return C>=0&&C<xe});return vt&&_i.length&&s.push(_i.map(En=>w(En.n,En.j)).join("、")+" 沒有對齊過，你從 "+Vt+" 重報，請核對。"),E+nt.index}}const Et=Y.match(tg),Ct=$(),Kt=e.h.at(-1);if(Et&&Ct.length===1&&Ct[0].n===Kt.n&&Ct[0].j===Kt.j&&Et[1].replace(/\s/g,"").length<6){const Vt=E+Et[0].length-1;i.push("放棄後面沒對齊的內容");for(const ie of[...f.keys()])ie<=Vt&&f.delete(ie);return Vt}const ye=[];vt&&Ct.some(Vt=>Vt.n!==k?.n||Vt.j!==k.j)?ye.push(It(E)):k?ye.push({label:"從這一面重報",text:Q(k.n,k.j,E)}):ye.push({label:"從這裡重報",text:ht(E)});for(const Vt of k?p:[])Vt.n===k.n&&Vt.j===k.j&&ye.push({label:"前面那句是 "+Vt.tooth+" 號牙，不是深度",text:Vt.text});g.push({label:H,note:I,items:[],offset:E,end:E,halt:!0,since:Y.slice(1).match(/下顆|R/g)?.length??0,open:Rt,partial:Yt,at:k&&{n:k.n,j:k.j,p:k.p},choices:[...ye,...ct]});for(const Vt of ge??[]){const ie=le(e);if(!ie||ie.wait)break;Nt(ie,[Vt],E,1)}throw Error(I)},Xt=()=>{const E=le(e),H=Ue(e)[E.leg].faces,I=Ot(E.t.tooth,E.j);return H.slice(I+1).find(ct=>Qt(ct.t,ct.j).every(vt=>vt.pd===null))?.t.tooth},Jt=()=>{const E=$(),H=st()??E.at(-1),[I=H]=E;return I.n!==H.n||I.j!==H.j?w(I.n,I.j)+"到 "+w(H.n,H.j):w(H.n,H.j)},N=E=>A?E.left+" 個數字":E.left+" 組",_t=(E,H,I)=>{const ct=le(e);if(!ct||ct.wait||ct.left===3)return null;const vt=Xt(),Rt=ut(E+H),Yt=pt(ct);return yt(E,{label:I,range:!0,note:w(ct.t.tooth,ct.j)+"還差 "+N(ct)+"就說「"+I+"」。"+(Yt?"":Jt()+" 沒有對齊，")+"後面的還沒存。",options:vt&&Yt&&$n.test(ma(Rt))&&I==="下一顆"?[{label:ct.t.tooth+" 先留白，後面從 "+vt+" 照收",text:Q(ct.t.tooth,ct.j,E)+" 跳到"+vt+"號 "+Rt}]:[]})},St=()=>{const E=$().map(H=>tr(H.n,H.j)).filter(H=>!lr(e).includes(H));vr(e,li(e).filter(H=>!E.includes(H))),O=!0,F(!1)},Pt=()=>{const E=$();tl(e,[...lr(e),...E.map(H=>tr(H.n,H.j))]);for(const H of E)M.some(I=>I.n===H.n&&I.j===H.j)||M.push(H)},Ut=E=>{const H=le(e),I=H&&!H.wait;for(const vt of E)Ua(e,vt,!0),i.push(vt+" 缺牙");const ct=le(e);I&&(!ct||ct.wait&&!ct.gaps.length)&&Pt()},Zt=(E,H)=>{const I=Io(H[1]).map((vt,Rt)=>({n:+vt,at:E+Rt*2})),ct=I.findIndex(vt=>L(vt.at));return{teeth:I,doubtful:st()?ct<0?I.length-1:ct:0}},Dt=E=>{const H=E.slice(1).map((I,ct)=>Math.sign(I-E[ct]));return H.every(I=>I&&I===H[0])},j=(E,H)=>{const{teeth:I,doubtful:ct}=Zt(E,H),vt=st()?.step;return I.every(Rt=>et(Rt.at))&&(!ct||Dt(I.map(Rt=>Rt.n)))&&!(vt&&ct&&(vt+ct)%3===0&&I.slice(0,ct).every(Rt=>!V(Rt.at)&&!_a(Rt.n)))},ft=(E,H,I)=>{const{teeth:ct,doubtful:vt}=Zt(E,H);if(!vt)return ct.map(ge=>ge.n);const Rt=H[0].slice(H[1].length),Yt=ge=>ge.map(k=>k.n).join("、");return mt(E,H[0].length,Yt(ct)+I,Yt(ct.slice(0,vt))+" 是牙號，還是深度？",Array.from({length:vt+1},(ge,k)=>[(k?"深度 "+ct.slice(0,k).map(Y=>[...String(Y.n)].join("/")).join(" ")+"，":"")+Yt(ct.slice(k))+" 號"+I,ct.map((Y,nt)=>(nt<k?ao:Cn)(String(Y.n))).join("")+Rt])),[]},gt=E=>E==="都"?dn:E.match(RegExp(wi,"g")),P=(E,H,I)=>Qt(E,H).find(ct=>ct.site===eg(I)),T=E=>{const H=st();return!!H&&gt(E).every(I=>kn(H.j,H.p)===I||P(b(H.n),H.j,I).pd!==null)},G={出血:"bop",溢膿:"pus"},J=(E,H,I,ct,vt,Rt=!0)=>{const Yt=R(E),ge=gt(I).filter(k=>P(Yt,H,k).pd===null);for(const k of gt(I))P(Yt,H,k)[G[vt]]=!ct;ge.length&&!ct&&r.push(w(E,H)+ge.join("、")),i.push(w(E,H)+(I==="都"?"三點":I)+" "+ct+vt),D={n:E,j:H,said:Rt}},lt=E=>Pn(e).some(H=>H.tooth===E&&Xn(H).some(I=>I.pd!==null)),rt=E=>(!o.length||st()?.step===0)&&lt(E),zt=E=>{const H=Math.floor(E/10);return H>=2&&E%10-H<=3},at=E=>{const H=d.match(Be.signTeeth);if(!H)return null;const I=Io(H[1]),ct=E+2*I.length-2,vt=I.every((ge,k)=>!k||h.has(E+2*k)),Rt=!A&&!L(ct)&&st();if(!vt&&(!Dt(I)||$n.test(a[E-1]??"")||Rt?.step)||Rt&&zt(+I.at(-1))&&!(I.length>1&&vt&&I.every(ge=>lt(+ge))))return null;const Yt=Io(H[1]).map((ge,k)=>({n:+ge,offset:E+k*2,depth:null}));return Yt.every(ge=>et(ge.offset))?{items:Yt,no:!!H[2],what:H[3],label:Yt.map(ge=>ge.n).join("、")+(H[2]??"")+H[3],offset:E,end:E+H[0].length}:null},At=E=>{let H=E,I=E;for(;H>0&&!l.has(H)&&$n.test(a[H-1]);)H--;for(;I<a.length&&$n.test(a[I])&&!(++I!==E&&l.has(I)););return{from:H,to:I}},Nt=(E,H,I,ct)=>{const{t:vt,j:Rt,p:Yt,left:ge}=E,k=vt.tooth;if(ge===3){const nt=xt(E.leg),Et=nt.indexOf(k),Ct=e.h.at(-1),Kt=X?Et-1:Ct&&Ct.j===Rt&&nt.includes(Ct.n)?nt.indexOf(Ct.n):E.leg&&!e.at?Et-1:e.at?nt.indexOf(e.at)-1:-1,ye=nt.slice(Kt+1,Et),Vt=ye.filter(xe=>b(xe).is_missing),ie=ye.filter(xe=>!b(xe).is_missing);Vt.length&&s.push(Vt.join("、")+" 缺牙，請確認本組屬於 "+k),ie.length&&s.push(ie.join("、")+" 之前已經報過，這組記到 "+k+"，請核對")}X=!1;const Y=ge<3&&!o.some(nt=>nt.n===k&&nt.j===Rt);y=Qt(vt,Rt)[Yt],vf(e,vt,Rt,Yt,{pd:H[0],al:H[1]}),vr(e,[...li(e),tr(k,Rt)]),D={n:k,j:Rt},o.push({n:k,j:Rt,p:Yt,step:3-ge,done:ge===1,offset:I,size:ct,stored:Y}),O=!1,i.push(k+" "+Me(Rt)[0]+kn(Rt,Yt).replace(/心|正/,"")+" "+H.join("/"))},xt=E=>{const H=e.teeth.filter(ct=>ct.is_missing);for(const ct of H)ct.is_missing=!1;const I=Ue(e)[E].faces.map(ct=>ct.t.tooth);for(const ct of H)ct.is_missing=!0;return I},Ft=()=>{const E=le(e);return E?.wait?E.gaps:Ue(e).slice(0,e.leg+1).flatMap(H=>H.faces).filter(H=>Qt(H.t,H.j).some(I=>I.pd===null)&&!bo(H.t,H.j))},ne=E=>{const H=Ue(e)[e.leg].faces,I=H.slice(-E.length);return E.length&&E.length<=2&&E.length<H.length&&Ue(e)[e.leg+1]&&E.every((ct,vt)=>ct.t===I[vt].t&&ct.j===I[vt].j&&!ct.t.is_implant&&!Ia(ct.t))?E.map(ct=>ct.t.tooth):[]},qt=(E,H)=>ne(Ft()).includes(E.tooth)&&Ot(E.tooth,H)>=0,kt=E=>{const H=Ue(e)[e.leg+1].faces.find(I=>!E.includes(I.t.tooth)&&Qt(I.t,I.j).some(ct=>ct.pd===null));return H?"，從 "+w(H.t.tooth,H.j)+"接著報":"，換邊"},fe=(E,H)=>{const I=a.slice(E),ct=I.search(/缺牙/);if(ct<2||!RegExp("^(?:"+Ci+"|下顆)*$").test(I.slice(0,ct)))return null;const vt=[];let Rt=ct;for(;Rt>=2&&H.includes(+I.slice(Rt-2,Rt))&&!vt.includes(+I.slice(Rt-2,Rt))&&(L(E+Rt-2)||V(E+Rt-2)||Rt===2);)Rt-=2,vt.unshift(+I.slice(Rt,Rt+2));return vt.length?{teeth:vt,at:E+Rt,length:ct+2-Rt}:null},W=(E,H)=>{const I=_t(E,H[0].length,"繞回");if(I!==null)return I;const ct=le(e);Se(ct,"這裡已經量完"),Se(e.h.length,"請先完成外側三個位點");let vt=Ft(),Rt=ne(vt);const Yt=E+H[0].length;for(let Et,Ct=Yt;Rt.length&&(Et=fe(Ct,Rt),!!Et);Ct=Et.at+Et.length)Ut(Et.teeth),S.set(Et.at,Et.length),vt=Ft(),Rt=ne(vt);if(Rt.length){const Et=a.slice(Yt),Ct=Et.match(Be.jump)??Et.match(RegExp("^"+Eh.source));if(Ct&&Ue(e)[e.leg].faces.some(Kt=>Kt.t.tooth===+Ct[1]&&(!Ct[2]||Os(Ct[2])===Kt.j)))return i.push("先不繞回"),Yt}const ge=Ue(e);if(vt.length){const Et=[...new Set(vt.map(xe=>xe.j))].map(xe=>Me(xe)+" "+vt.filter(Oe=>Oe.j===xe).map(Oe=>Oe.t.tooth).join("、")).join("，"),Ct=vt[0],Kt=$().length?Jt():"",ye="跳到"+Ct.t.tooth+"號"+Me(Ct.j),Vt=Rt.join("、"),ie=Kt?[It(E)]:[];throw g.push({label:"繞回",note:Rt.length?Vt+" 還沒報。缺牙請說「"+Vt+" 缺牙」，或點下面。"+(Kt&&Vt+" 還在的話，先看 "+$().at(-1).n+" 的數字對不對，不對就是前面漏了一面。"):Et+" 還沒報完，還不能換邊。"+(Kt&&Kt+" 沒有對齊，前面可能漏報了一面。"),items:[],offset:E,end:E,halt:!0,forgotten:Rt.length?Rt:void 0,at:{n:Ct.t.tooth,j:Ct.j},choices:[...Rt.length?[{label:Vt+" 缺牙"+kt(Rt),text:ht(E)+" "+Wn(Rt.map(xe=>Cn(String(xe))).join("")+"缺牙",_)+" "+tt(E)}]:ie,{label:"回去報 "+w(Ct.t.tooth,Ct.j),text:ht(E)+" "+ye+" "},{label:"這幾面留白，換邊",text:ht(E)+" "+vt.map(xe=>xe.t.tooth+"號"+Me(xe.j)+"跳過").join(" ")+" "+tt(E)},...Rt.length?ie:[]]}),Error(g.at(-1).note)}const k=ge[e.leg+1],[,Y]=H;Se(k,"這裡已經量完"),Se(Y==="繞回"||Y==="換內側"&&k.j===1||Y==="換外側"&&k.j===0||k.jaw===Y.slice(1)&&k.jaw!==ge[e.leg].jaw,"接下來是"+k.name+"，請確認要去的地方"),St(),Lo(e,e.leg+1),X=!0;const nt=le(e);return i.push("繞回 "+(nt?w(nt.t.tooth,nt.j):k.name)),y=D=null,null},bt=(E,H)=>{const I=R(E),ct=Ue(e),vt=H?Os(H):le(e)?.j??ct[e.leg].j,Rt=ct.findIndex(Yt=>Yt.j===vt&&Yt.faces.some(ge=>ge.t===I));return{t:I,j:vt,leg:Rt}},Lt=(E,H,I,ct)=>{const vt=Gt(E,H);if(!vt)return null;const{n:Rt,j:Yt}=vt,ge=b(Rt),k=I.map(nt=>P(ge,Yt,nt)),Y=H[0].replace(RegExp(Ci+"+$"),"")+(ct??"");return k.some(nt=>nt.pd===null)?yt(E,{label:Y,note:w(Rt,Yt)+"還沒有深度，先報深度才能記牙齦邊緣。"}):ct&&k.some((nt,Et)=>nt.pd+ct[Et]<0)?yt(E,{label:Y,note:w(Rt,Yt)+"算出來 AL 會小於 0，有一個量錯了，請重量。",options:[{label:"先不收牙齦邊緣",text:ht(E)+" "+ut(E+H[0].length)}]}):(k.forEach((nt,Et)=>Object.assign(nt,ct?{margin_mm:ct[Et],cej:null}:{margin_mm:null,cej:"hidden"})),i.push(w(Rt,Yt)+I.map((nt,Et)=>ct?nt+(ct[Et]<0?" 蓋 "+-ct[Et]:" 退 "+ct[Et])+(ge.is_implant?"":"，AL "+Ji(ge,k[Et])):nt+" 看不到 CEJ").join("、")),D={n:Rt,j:Yt},null)},Gt=(E,H)=>{const I=+(H[1]??D?.n),ct=H[2]?Os(H[2]):I===D?.n?D.j:void 0;if(Se(I,"請先報數，或說出牙號和位置"),R(I),ct!==void 0)return{n:I,j:ct};const vt=H[0].slice(H[1].length);return mt(E,H[0].length,tt(E,E+H[0].length).trim(),I+" 是哪一側？",[...[0,1].map(Rt=>[I+" 號"+Me(Rt),Cn(String(I))+Me(Rt)+c.slice(E+H[1].length,E+H[1].length+vt.length)])]),null},Mt=(E,H)=>Qa(e,E,H).map(I=>kn(H,I));try{if(!A)for(const[,E,H]of t.replaceAll("／","/").replace(/[０-９]/g,ma).matchAll(/(\d+)\s*\/\s*(\d+)/g))Se([E,H].every(I=>/^(?:1[0-9]|[0-9])$/.test(I)),"PD、AL 限 0–19，斜線數值請分組，例如 3/4 10/11。");for({marked:c,starts:l,commas:h,talk:u,unread:f,asks:g,aside:v}=Ym(t,e,_),d=a=ma(c);;){let E,H=null;const I=a.length-d.length,ct=!A&&$n.test(d[0]??"")&&!L(I);for(const k of ct?[I,I+1]:[I]){const Y=st(),nt=k>I;u.delete(k)&&Y&&(Y.step||nt)&&m.push(Y.n+"-"+Y.j);const Et=f.get(k);if(!Et||H!==null)continue;const[Ct,...Kt]=Et;if(Ct.talk&&!nt){v.push(Ct.talk),Y&&(Y.step||Ct.tight)&&m.push(Y.n+"-"+Y.j),Kt.length?f.set(k,Kt):f.delete(k),H=I;continue}H=yt(I,{...Ct,label:nt?Ct.lead+Ct.stretch:Ct.label,options:Ct.choices})}if(H!==null){d=a.slice(H);continue}if(S.has(I)){d=d.slice(S.get(I)),S.delete(I);continue}if(!d)break;const vt=k=>k===null?!1:(d=a.slice(k),!0);if(I>=(g.at(-1)?.end??0)&&(!A||L(I))){const k=at(I);if(k){for(const Y of k.items)R(Y.n);g.push(k)}}const Rt=g.at(-1),Yt=Rt?.items.find(k=>k.offset===I);if(Yt&&!L(I)){const k=st();Yt.depth=k&&{n:k.n,j:k.j,p:k.p}}const ge=A&&$n.test(d[0])&&!L(I);if(Yt&&!Yt.depth)E=[d.slice(0,Rt.end-I)],i.push(Rt.label+" 待確認");else if(ge){const{to:k}=At(I),Y=le(e),nt=c.slice(I,k),Et=a.slice(k).match(/^(未)?(出血|溢膿)/);if(Se(Y,qr(p)+"本象限已完成，請切換象限或補註"),Y.wait)E=dt(Y,I);else{const Ct=Oe=>Y.left===3?Oe%3===0:Oe===Y.left,Kt=Nr(nt),ye=Kt.filter(Oe=>Ct(Oe.length)),Vt=a.slice(k-2,k),ie=Et&&k-I>=2&&!ye.length&&et(k-2)&&Nr(nt.slice(0,-2)).filter(Oe=>!Oe.length||Ct(Oe.length));let xe=ye;if(ie?.length&&(xe=ie,!ie[0].length)){const Oe=Vt+(Et[1]??"")+Et[2];R(Vt),E=[Vt+Et[0]],g.push({items:[{n:+Vt,offset:I,depth:null}],no:!!Et[1],what:Et[2],label:Oe,offset:I,end:I+E[0].length}),i.push(Oe+" 待確認")}if(!E){!xe.length&&k===a.length&&!f.has(k)&&Kt.some(C=>C.length<Y.left)&&(xe=Kt.filter(C=>C.length<Y.left));const _i=[...nt].map(un).join(" ");if(xe.length!==1){const C=yt(I,{label:Wn(nt,1).trim(),note:xe.length>1?"「"+_i+"」有不同的拆法，請選一種。":Y.left<3?w(Y.t.tooth,Y.j)+"還差 "+N(Y)+"，這段的數量不對。":"「"+_i+"」不是三個一組，"+w(Y.t.tooth,Y.j)+" 沒有對齊。",open:k===a.length,partial:k===a.length&&Kt.length===1,fill:k===a.length&&Kt.length===1?Kt[0]:null,options:xe.length>1?xe.slice(0,4).map(K=>({label:Zr(K,1),text:ht(I)+" "+Zr(K,1)+" "+ut(k)})):[]});if(vt(C))continue}let En=I;for(const C of xe[0])Nt(le(e),[C],En,1),En=Math.min(En+1,k-1);E=[a.slice(I,ie?.length?k-2:k)]}}}else if((E=d.match(Be.notMissing))&&j(I+2,[E[1]+"缺牙",E[1]])){const k=e.h.at(-1)?.n;if(Io(E[1]).includes(String(k))){const{j:Y}=e.h.at(-1);Sl(e,b(k),Y),i.push("清掉 "+w(k,Y));for(let nt=o.length-1;nt>=0;nt--)o[nt].n===k&&o[nt].j===Y&&o.splice(nt,1);y=D=null}}else if((E=d.match(Be.missing))&&j(I,E)){const k=ft(I,E,"缺牙"),Y=k.filter(nt=>Ia(b(nt)));Y.length?mt(I,E[0].length,k.join("、")+"缺牙",Y.join("、")+" 已有檢查資料，標成缺牙會清掉。",[["清掉 "+Y.join("、")+" 的資料，標成缺牙",Y.map(nt=>Cn(String(nt))+"清空").join("")+k.map(nt=>Cn(String(nt))).join("")+"缺牙"],["略過「"+k.join("、")+"缺牙」",""]]):Ut(k)}else if((E=d.match(Be.implant))&&j(I,E))for(const k of ft(I,E,"植體")){const Y=R(k);Y.furcation!==null?mt(I,E[0].length,k+"植體",k+" 已經記了根叉，植體沒有根叉。",[["清掉根叉，標成植體",Cn(String(k))+"Fx"+Cn(String(k))+"植體"],["略過「"+k+"植體」",""]]):(Y.is_implant=!0,delete Y.unsure,i.push(k+" 植體"))}else if((E=d.match(Be.clear))&&L(I)){const k=b(E[1]).tooth;Ua(e,k,!1),i.push(k+" 清空"),y=D=null}else if((E=d.match(Be.entrance))&&(!E[1]||et(I))){const k=E[1]??U;Se(k,"請說出牙號，例如「16 外側根叉二」");const Y=R(k),nt=E[3]==="x"?null:un(E[3]),Et={外側:"buccal",內側:"lingual",近心:"mesial",遠心:"distal"}[E[2].slice(-2)],Ct=ii("furcation",Y.furcation_scale);E[1]&&st()&&!L(I)&&ft(I,E,""),Se(Es(Y),k+" 未開放根叉紀錄"),Se(!Y.is_implant,k+" 是植體，沒有根叉"),Se(Mf(Y).includes(Et),k+" 的根叉沒有"+E[2]+"這個入口"),Se(nt===null||La("furcation",Y.furcation_scale,nt),"根叉目前用「"+Ct.name+"」，沒有 "+nt+" 級"),_m(Y,Et,nt),U=k,i.push(k+" "+E[2]+"根叉 "+(nt??"未記"))}else if((E=d.match(Be.grade))&&j(I,E)){const k=E[2]==="F"?"furcation":"mobility",Y=E[3]==="d"?"D":E[3]==="x"?null:un(E[3]),nt=Ze[k]+" "+(Y??"未記");for(const Et of ft(I,E,nt)){const Ct=R(Et),Kt=ii(k,Ct[k+"_scale"]);if(Se(k==="mobility"||Es(Ct),Et+" 未開放根叉紀錄"),k==="furcation"&&Ct.is_implant){mt(I,E[0].length,Et+nt,Et+" 是植體，沒有根叉。",[["不收「"+Et+nt+"」",""]]);continue}Se(Y===null||La(k,Ct[k+"_scale"],Y),Ze[k]+"目前用「"+Kt.name+"」，只能記 "+Kt.grades[0][0]+" 到 "+Kt.grades.at(-1)[0]),Mr(Ct,k,Y),U=Et,i.push(Et+" "+nt)}}else if(E=d.match(Be.rest)){const k=E[1]==="F"?"furcation":"mobility",Y=Eo(e,k).length;Lu(e,k),i.push(Ze[k]+"其餘正常 "+Y+" 顆")}else if((E=d.match(Be.sites))&&j(I,E)){const k=Os(E[2]),Y=E[4]??"";for(const nt of ft(I,E,E[2]+E[3]+Y+E[5]))J(nt,k,E[3],Y,E[5])}else if(E=d.match(Be.restDry)){const k=G[E[1]],Y=Pn(e).flatMap(Xn).filter(nt=>nt.pd!=null&&nt[k]==null);Se(Y.length,"沒有已量測而未記"+E[1]+"的位點");for(const nt of Y)nt[k]=!1;i.push("其餘 "+Y.length+" 點未"+E[1])}else if((E=d.match(Be.sideless))&&et(I)&&(L(I)||_a(+E[1])||!T(E[2])||rt(+E[1]))){const k=R(E[1]),Y=le(e),nt=[0,1].filter(Vt=>gt(E[2]).every(ie=>P(k,Vt,ie).pd!==null)),Et=!L(I)&&!_a(k.tooth)&&I>0&&$n.test(a[I-1]);if((!Y||Y.wait)&&nt.length===1&&!Et){J(k.tooth,nt[0],E[2],E[3]??"",E[4]),d=d.slice(E[0].length);continue}const Ct=R(E[1]).tooth,Kt=E[2]+(E[3]??"")+E[4],ye=!L(I)&&T(E[2]);mt(I,E[0].length,Ct+Kt,Y?.wait&&Et?"這一側已經報滿，"+Ct+" 是牙號，還是前面多報了一組？":Ct+" 是哪一側？",[...[0,1].map(Vt=>[Ct+" 號 "+Me(Vt)+Kt,Cn(String(Ct))+Me(Vt)+Kt]),...ye?[["深度 "+[...String(Ct)].join("/")+"，再記"+Kt,ao(String(Ct))+Kt]]:[]]),Y?.wait&&Et&&$().length&&g.at(-1).choices.unshift({...It(I),label:"前面多報了一組，"+It(I).label})}else if(E=d.match(Be.sign)){const k=E[3]??"",Y=E[4];if(E[1]||E[2]){const nt=E[2];Se(D&&nt,"請說出牙號和位點，例如「16 外側近心出血」");const Et=E[1]?Os(E[1]):D.j,Ct=R(D.n),Kt=gt(nt).filter(ye=>P(Ct,Et,ye).pd===null);if(Kt.length&&!D.said){const ye=w(D.n,Et)+Kt.join("、"),Vt=yt(I,{label:E[0],range:!0,note:ye+"還沒有數字，可能漏報了一組。",options:[{label:"先不收「"+E[0]+"」",text:ht(I)+" "+ut(I+E[0].length)}]});if(vt(Vt))continue}J(D.n,Et,nt,k,Y,D.said)}else{Se(y,"請指定"+Y+"位點或接在數值對後方");const nt=o.length?e.h.at(-1):x;y[G[Y]]=!k,i.push((o.length?"":"前一批最後一點 ")+w(nt.n,nt.j)+kn(nt.j,nt.p)+" "+k+Y)}}else if(E=d.match(Be.next)){if(vt(_t(I,E[0].length,"下一顆")))continue;const k=le(e);if(k&&!k.wait&&(O||!o.length&&!e.h.length)){const Y=w(k.t.tooth,k.j),nt=yt(I,{label:"下一顆",note:Y+"還沒有數字就說「下一顆」，可能漏聽了一整面。",options:[{label:Y+" 留白，往下一顆",text:ht(I)+" 跳過 "+ut(I+E[0].length)},{label:"不收這句「下一顆」",text:ht(I)+" "+ut(I+E[0].length)}]});if(vt(nt))continue}St()}else if(E=d.match(Be.wrap)){if(vt(W(I,E)))continue}else if((E=d.match(Be.skip))&&(!E[1]||L(I))){const k=le(e),{t:Y,j:nt}=E[1]||E[2]?bt(E[1]??k?.t.tooth,E[2]):{t:k?.t,j:k?.j};if(Se(Y&&(E[1]||!k.wait),"這一側沒有要跳過的牙"),Qt(Y,nt).some(Et=>Et.pd!==null)){const Et=w(Y.tooth,nt),Ct=yt(I,{label:tt(I,I+E[0].length).trim(),range:!0,note:Et+"已經有數字，跳過會清掉。",options:[{label:"清掉 "+Et+"，留白",text:Q(Y.tooth,nt,I)+" "+Y.tooth+"號"+Me(nt)+"跳過 "+ut(I+E[0].length)}]});if(vt(Ct))continue}qt(Y,nt)&&Pt(),oo(Y,nt,!0),i.push(w(Y.tooth,nt)+" 留白"),k&&Y===k.t&&nt===k.j&&St(),O=!1,X=!0,y=D=null}else if(E=d.match(Be.jump)){if(vt(_t(I,E[0].length,tt(I,I+E[0].length).trim())))continue;const{t:k,j:Y,leg:nt}=bt(E[1],E[2]),Et=k.tooth;Qt(k,Y).every(Ct=>Ct.pd!==null)?mt(I,E[0].length,"跳到 "+Et,w(Et,Y)+"已經有數字了。",[["重報 "+w(Et,Y),Cn(String(Et))+Me(Y)+"重報"],["略過「跳到 "+Et+"」",""]]):(qt(k,Y)&&Pt(),oo(k,Y,!1),St(),Lo(e,nt,Et),i.push("跳到 "+w(Et,Y)),X=!0,O=!1,y=D=null)}else if((E=d.match(Be.again))&&L(I+!!E[1])){const{t:k,j:Y,leg:nt}=bt(E[2],E[3]),Et=Ue(e)[nt].faces,Ct=Et.findIndex(Vt=>Vt.t===k),Kt=E[1]?Et.slice(Ct):[Et[Ct]],ye=Kt.filter(Vt=>Qt(Vt.t,Vt.j).some(ie=>ie.pd!==null));for(const Vt of Kt)Sl(e,Vt.t,Vt.j);o=o.filter(Vt=>!Kt.some(ie=>ie.t.tooth===Vt.n&&ie.j===Vt.j)),Lo(e,nt,k.tooth),i.push((E[1]?"從 ":"")+w(k.tooth,Y)+" 重報"+(ye.length>1?"，清掉 "+ye.length+" 面":"")),F(!1),X=!0,O=!1,y=D=null}else if(E=d.match(Be.back)){Se(e.h.length,"沒有可回退的紀錄");const{n:k,j:Y}=e.h.at(-1);Sl(e,b(k),Y),o=o.filter(nt=>nt.n!==k||nt.j!==Y),Lo(e,Ue(e).findIndex(nt=>nt.j===Y&&nt.faces.some(Et=>Et.t.tooth===k)),k),O=!1,F(!1),X=!0,i.push("重填 "+w(k,Y)),y=D=null}else if((E=d.match(Be.change))&&(!E[1]||et(I))){const k=I+E[0].length-E[4].length,Y=A?At(k).to:k+2;E[0]=a.slice(I,Y);const nt=A?Nr(c.slice(k,Y)).filter(Oe=>Oe.length===1):[[...E[4].slice(0,2)].map(un)];Se(nt.length===1&&nt[0].length===_,A?"請說要改成幾 mm":"請說 PD 和 AL 兩個數字");const Et=Gt(I,E);if(!Et){d=a.slice(Y);continue}const{n:Ct,j:Kt}=Et,ye=b(Ct),Vt=E[3]??(E[1]||E[2]||!y?null:dn[bs.indexOf(y.site)]),ie=Vt&&P(ye,Kt,Vt);if(Se(ie,"請說出是近心、正中還是遠心"),ie.pd===null){const Oe=yt(I,{label:tt(I,I+E[0].length).trim(),note:w(Ct,Kt)+Vt+"還沒有數字，不能改。"});if(vt(Oe))continue}const xe=A?ie.pd:ie.pd+"/"+ie.al;Se(!A||ie.margin_mm===null||nt[0][0]+ie.margin_mm>=0,w(Ct,Kt)+Vt+"算出來 AL 會小於 0，請重量"),Object.assign(ie,{pd:nt[0][0],al:A?null:nt[0][1]}),i.push(w(Ct,Kt)+Vt+" "+xe+" 改成 "+nt[0].join("/")),y=ie,D={n:Ct,j:Kt}}else if(E=d.match(Be.signed)){const k=E[0].search(/[⊖⊕⊟⊞][^⊖⊕⊟⊞]*$/)+I+1;let{to:Y}=At(k);for(;Y-k<3&&!RegExp(wi).test(E[0])&&At(k).to===k+1&&At(Y).to===Y+1;)Y++;E[0]=a.slice(I,Y),mt(I,E[0].length,tt(I,I+E[0].length).trim(),"聽到正負號，各家的意思不同，所以沒有記。牙齦退到 CEJ 以下請說「退縮」，蓋過 CEJ 請說「蓋過」，後面只報數字。",[["先不收這段，等一下重說",""]])}else if((E=d.match(Be.margin)??d.match(Be.noMargin))&&(!E[1]||et(I)))if(!A)mt(I,E[0].length,tt(I,I+E[0].length).trim(),"現在是 PD、AL 成對報，AL 已經報了，不收牙齦邊緣。",[["不收這段",""]]);else if(E[4]){const k=I+E[0].length-E[5].length,{to:Y}=At(k);E[0]=a.slice(I,Y);const nt=Gt(I,E);if(!nt){d=a.slice(Y);continue}const{n:Et,j:Ct}=nt,Kt=E[3]?[E[3]]:Mt(Et,Ct),ye=Nr(c.slice(k,Y)).filter(Vt=>Vt.length===Kt.length);if(ye.length!==1){const Vt=c.slice(k,Y),ie=Nr(Vt).filter(xe=>xe.length===1);mt(I,E[0].length,tt(I,Y).trim(),ie.length===1?E[4]+"是哪一點？":E[4]+"要三個數字，或說出是哪一點。",[...ie.length===1&&!E[3]?Kt.map(xe=>[xe+E[4]+" "+ie[0][0],(E[1]?Cn(E[1]):"")+(E[2]??"")+xe+E[4]+Vt]):[],["不收這段",""]])}else{const Vt=Lt(I,E,Kt,ye[0].map(ie=>E[4]==="蓋過"&&ie?-ie:ie));if(vt(Vt))continue}}else{const k=Lt(I,E,E[3]?[E[3]]:dn,null);if(vt(k))continue}else if(L(I)){const k=+d.slice(0,2),Y=d.slice(2);R(k),Se(Th.test(Y[0]??"")||$n.test(Y[0]??"")||/^(?:下顆|$)/.test(Y),k+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");const nt=le(e);if(!Y&&nt?.t.tooth!==k)throw Error(k+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」");if(Se(nt,qr(p)+"本象限已完成，請切換象限或補註"),E=[d.slice(0,2)],nt.wait)E=dt(nt,I);else if(nt.t.tooth!==k){const Et=Ue(e)[e.leg].faces,Ct=Et.find(Vt=>Vt.t.tooth===k),Kt=Ct&&Qt(Ct.t,Ct.j).every(Vt=>Vt.pd!==null),ye=_t(I,2,k+"號")??yt(I,{range:!0,label:k+"號",note:"接下來應該是 "+w(nt.t.tooth,nt.j)+"，你說 "+k+"。前面可能多報或少報了一面。",options:Ct?[{label:Kt?"重報 "+w(k,Ct.j):"就從 "+k+" 開始，中間先留白",text:ht(I)+" "+(Kt?k+"號"+Me(Ct.j)+"重報 ":"跳到"+k+"號 ")+ut(I+2)}]:[]});if(vt(ye))continue}else if(nt.left<3){if(vt(_t(I,2,k+"號")))continue}else St();O=!1}else if(!A&&$n.test(d[0])&&/^.[^0-9①-⑩]/.test(d)){const k=le(e),Y=k&&!k.wait&&Xt(),nt=d.slice(1).match(Be.next),Et=yt(I,{range:!0,label:un(d[0])+(nt?" 下一顆":""),note:(k&&!k.wait?w(k.t.tooth,k.j)+"的":"")+"「"+un(d[0])+"」沒有成對，漏了一個數字。後面的還沒存。",options:nt&&Y&&pt(k)&&$n.test(a.slice(I+1))?[{label:k.t.tooth+" 先留白，後面從 "+Y+" 照收",text:Q(k.t.tooth,k.j,I)+" 跳到"+Y+"號 "+ut(I+1+nt[0].length)}]:[]});if(vt(Et))continue}else if(!A&&$n.test(d[0])){Se(d.length>1,"最後的「"+un(d)+"」還沒有成對，請補另一個數字");const k=le(e);if(Se(k,qr(p)+"本象限已完成，請切換象限或補註"),k.wait)E=dt(k,I);else{const Y=l.has(I+1),{to:nt}=At(I+Y),Et=nt-I-Y,Ct=Y||l.has(I)||!I,Kt=Ct&&Et>0&&Et%6===0&&Th.test(c[I+Y])&&(Y||k.left<3),ye=Kt&&(Y||e.straddled);if(Ct&&F(Kt),ye){const xe=Xt(),Oe=ut(I+Y),_i=yt(I,{label:ng(tt(I+Y,nt).trim()),range:!0,note:w(k.t.tooth,k.j)+"還差 "+N(k)+"，"+(Y?"":"連續兩段")+"後面卻是完整的一面，前面可能少報或多報了。",open:nt===a.length,options:[...xe&&pt(k)?[{label:k.t.tooth+" 先留白，後面從 "+xe+" 照收",text:Q(k.t.tooth,k.j,I)+" 跳到"+xe+"號 "+Oe}]:[],...Y?[]:[{label:"沒有少，照順序收",text:ht(I)+" "+Zr([...a.slice(I,nt)].map(un),2)+" "+ut(nt)}]]});if(vt(_i))continue}const Vt=+d.slice(0,2),ie=d.slice(2).match(/^未?(?:出血|溢膿)/);ie&&!z(I)&&zt(Vt)&&rt(Vt)&&p.push({n:k.t.tooth,j:k.j,p:k.p,offset:I,tooth:Vt,text:ht(I)+" "+Vt+"號"+ie[0]+" "+ut(I+2+ie[0].length)}),Nt(k,[un(d[0]),un(d[1])],I,2),E=[d.slice(0,2)]}}else if(f.size){const k=[...f.values()][0][0],Y=yt(I,{...k,options:k.choices});if(vt(Y))continue}else throw Error(d.startsWith("不對")?"「不對」後面請接這一面新的數字":"無法解析「"+Wn(d.slice(0,10),_).trim()+"」，請確認"+(A?"數字":" PD／AL 成對")+"及口令");d=d.slice(E[0].length),!/(?:出血|溢膿)$/.test(E[0])&&!o.length&&(y=D=null)}if(!i.length&&O){const E=le(e);i.push("已對齊"+(E&&!E.wait?"，接著報 "+w(E.t.tooth,E.j):""))}Se(i.length||v.length||g.length,"請輸入口令"),Se(!g.length,g[0]?.note??"「"+g[0]?.label+"」可能是牙號，也可能是"+(A?"深度":" PD／AL")+"，請先確認。")}catch(E){throw E.prefix=jt(d),E}return jt("");function dt(E,H){if(!E.gaps.length)throw Error(Me(E.j)+"已完成，請先說「繞回」");const{t:I,j:ct}=E.gaps[0],vt=w(I.tooth,ct);throw g.push({label:Wn(d.slice(0,2),_).trim(),note:"這一側走到底了，"+vt+"還空著。",items:[],offset:H,end:H,halt:!0,at:{n:I.tooth,j:ct},choices:[{label:"這些數字從 "+vt+" 開始",text:ht(H)+" 跳到"+I.tooth+"號"+Me(ct)+" "+ut(H)},{label:"先不收這些數字",text:ht(H)}]}),Error(g.at(-1).note)}function jt(E){return{s:e,log:i,warn:s,early:r,asks:g,aside:v,broken:m,late:M.filter(H=>lr(e).includes(tr(H.n,H.j))),maybeTooth:p.filter(H=>o.some(I=>I.n===H.n&&I.j===H.j&&I.offset===H.offset)),source:a,marked:c,starts:l,spans:o,loose:li(e),tail:E}}}const ng=n=>n.length>42?n.slice(0,40)+"…":n,If=({marked:n,starts:t})=>Array.from(n,(e,i)=>(t?.has(i)?" ":"")+e);function El(n,t,e=[]){const i=If(n),s=si(n.s);for(const{items:r,no:o,what:a="出血",offset:c,end:l}of[...t].reverse()){if(!r.length)continue;const u=(o?"未":"")+a;i.splice(c,l-c," ",...r.map(({n:h},f)=>e[f]?.map(d=>" "+h+d+u+" ").join("")??ao(String(h))),e[r.length-1]?"":u)}return Wn(i.join(""),s)}function ig(n,t,e,i,s){const r=n.spans.filter(f=>f.n===t&&f.j===e),o=si(n.s),a=o===1?"請只報三個 PD":"請只報三組 PD／AL";Se(r.length&&r[0].step===0,"此面從先前批次開始，請改用表格更正"),Se(!/出血|溢膿/.test(i),a);const c=Nu(yf([So(1)],Cs(n.s))[0],i);Se(c.spans.length===3&&c.log.length===3,a);const l=r[0].offset,u=If(n),h=c.spans.map(({n:f,j:d,p:g})=>{const v=Qt(je(c.s,f),d)[g];return Zr(o===1?[v.pd]:[v.pd,v.al],o)});if(s!==r.length*o)Se(RegExp("^"+Ci+"+$").test(n.source.slice(l,l+s))&&l+s<=n.source.length,"範圍跨越指令，請直接修正口令"),u.splice(l,s," "+h.join(o===1?"/":" ")+" ");else if(o===1)u.splice(l,s," "+h.join("/")+" ");else for(let f=r.length-1;f>=0;f--)u.splice(r[f].offset,2," "+h.slice(f,f===r.length-1?3:f+1).join(" ")+" ");return Wn(u.join(""),o)}const Jr=Array.from("零一二三四五六七八九");function sg(){const n=Jr.flatMap((t,e)=>[t,...Jr.slice(e+1).flatMap(i=>[t,i])]);return Jr.map(t=>{const e=n.indexOf(t);return[...n.slice(e),...n.slice(0,e),t].join(" ")})}const rl="下一顆",Uf={"下 一颗":rl,出血:"出血",返回:"繞回",前往:"跳到",跳过:"跳過",重来:"重來"},lo={暂停:"暫停",继续:"繼續",确认:"確認",取消:"取消"},Nf=JSON.stringify([...sg(),...Object.keys({...Uf,...lo}).flatMap(n=>Jr.map(t=>[t,n,t].join(" ")))]),ol=n=>Jr.includes(n);function Of(n,t=!1){let e="";return n.forEach((i,s)=>{if(ol(i))return e+=i;if(lo[i])return e+=" ";if(i==="一颗"&&n[s-1]==="下"||i==="下"&&t&&s===n.length-1)return;const r=/^(?:下|一颗)$/.test(i)?rl:Uf[i];r&&(e+=" "+r+" ")}),e.replace(/  +/g," ").trim()}function rg(n){const t=n.findLastIndex(e=>lo[e.word]);return t<0?null:{word:lo[n[t].word],last:t===n.length-1}}function og(n){const[t,e]=n.slice(-2);return e&&lo[t.word]&&ol(e.word)&&e.start-t.end<.05?n.slice(0,-1):n}function ag(n,t,e,i=""){const s=[...n],r=o=>o==="下"||o==="一颗";for(const o of t.filter(a=>a<=e)){const a=s.findIndex(u=>(u.start+u.end)/2>o),c=a<0?s.length:a;!(c?r(s[c-1].word):i.endsWith(rl))&&!r(s[c]?.word)&&s.splice(c,0,{word:"一颗",start:o,end:o})}return{words:s,ahead:t.filter(o=>o>e)}}const Ou=n=>Array.from(n.replaceAll(rl,"")).filter(ol).length,lg="一二五",cg=1.4,wh=8;function Ff(n){const t=n.filter(i=>ol(i.word)),e=t.map(i=>i.end-i.start);return t.flatMap(({word:i},s)=>{if(!lg.includes(i))return[];const r=[...e.slice(Math.max(0,s-wh),s),...e.slice(s+1,s+1+wh)].sort((c,l)=>c-l);if(r.length<3)return[];const o=r.length>>1,a=r.length%2?r[o]:(r[o-1]+r[o])/2;return e[s]>a*cg?[s]:[]})}const kf=(n,t)=>[n,t].filter(Boolean).join(" ");let co;const ug=()=>!!co;async function Bf(){if(co)return;window.Vosk||await new Promise((t,e)=>{const i=document.createElement("script");i.src="./local/vosk.js",i.onload=t,i.onerror=e,document.head.append(i)});let n;co=await Promise.race([window.Vosk.createModel(new URL("./local/cn022.tar.gz",location.href).href,-1),new Promise((t,e)=>n=setTimeout(e,12e4))]).finally(()=>clearTimeout(n))}async function hg(n,t,e,{silence:i=8e3,grace:s=1500,guarded:r}={}){const o=new AudioContext;let a,c,l,u,h,f,d=!1,g=!1,v="",m=[],p=0,M=!1,S=null,_=[],A=0,b=0,R=[],w=0;function x(F){p++,A+=F/o.sampleRate,b=performance.now(),R.push(A)}function y(){l&&(l.onaudioprocess=null,l.disconnect()),c?.disconnect(),a?.getTracks().forEach(F=>F.stop()),o.close().catch(()=>{})}function D(){clearTimeout(f),!d&&!M&&(f=setTimeout(()=>O("離線語音沒有回應，已停止聆聽"),i))}function U(F,L){setTimeout(()=>{!d&&!g&&F()&&O(L)},s)}function O(F){g||(g=!0,clearTimeout(h),clearTimeout(f),o.state!=="closed"&&y(),u?.remove(),t(F),S?.())}try{let F=function(L,V){if(g)return;const z=V&&og(V);p--,w=R.shift()??1/0,D();let et=L.split(/\s+/).filter(Boolean);if(z){const ut=ag(z,_,w,v);et=ut.words.map(ht=>ht.word),_=ut.ahead}const st=kf(v,Of(et,!z));if(z){const ut=Ou(v);m=m.concat(Ff(z).map(ht=>ut+ht)),v=st}n(st,m);const tt=z&&!d&&!M&&rg(z);tt&&r?.(tt),d&&p===0?O():M&&p===0&&S?.()};var X=F;await o.resume(),a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:!0,echoCancellation:!0}});for(const L of a.getTracks())L.onended=()=>{d||O("麥克風斷線了")},L.onmute=()=>U(()=>L.muted,"麥克風被其他程式占用了");if(o.onstatechange=()=>U(()=>o.state!=="running","裝置暫停了收音"),e?.(a),u=new co.KaldiRecognizer(o.sampleRate,Nf),u.setWords(!0),u.on("partialresult",L=>F(L.result.partial)),u.on("result",L=>F(L.result.text,L.result.result||[])),u.on("error",()=>O("辨識錯誤，請核對草稿")),c=o.createMediaStreamSource(a),o.audioWorklet){const L=URL.createObjectURL(new Blob([`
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
      `],{type:"text/javascript"}));try{await o.audioWorklet.addModule(L),l=new AudioWorkletNode(o,"perio-capture"),l.port.onmessage=({data:V})=>{if(!g){if(V===null){y(),u.retrieveFinalResult();return}M||(x(V.length),u.acceptWaveformFloat(V,o.sampleRate))}}}catch{l=null}finally{URL.revokeObjectURL(L)}}return l||(l=o.createScriptProcessor(4096,1,1),l.onaudioprocess=L=>{!d&&!M&&(x(L.inputBuffer.length),u.acceptWaveform(L.inputBuffer))}),c.connect(l),l.connect(o.destination),D(),{mark(){!d&&!M&&_.push(A+(b?(performance.now()-b)/1e3:0))},hold(){return d||g||M?Promise.resolve():(M=!0,clearTimeout(f),p++,R.push(A),new Promise(L=>{const V=setTimeout(L,s);S=()=>{clearTimeout(V),L()},u.retrieveFinalResult()}))},release(){d||g||!M||(M=!1,S=null,v="",m=[],_=[],D())},stop(){d||(d=!0,clearTimeout(f),p++,l.port?l.port.postMessage("flush"):(y(),u.retrieveFinalResult()),h=setTimeout(()=>O("處理逾時，請核對草稿"),2e4))}}}catch(F){throw y(),u?.remove(),F}}async function dg(n){await Bf();const t=await fetch(n);if(!t.ok)throw Error("音檔無法讀取");const i=(await new OfflineAudioContext(1,1,16e3).decodeAudioData(await t.arrayBuffer())).getChannelData(0),s=new co.KaldiRecognizer(16e3,Nf);s.setWords(!0);try{return await new Promise((r,o)=>{let a="",c=[],l=0;const u=setTimeout(()=>o(Error("辨識逾時")),9e4);function h(){if(l>i.length){clearTimeout(u),r({text:a,suspects:c});return}if(l===i.length){l++,s.retrieveFinalResult();return}const f=l;l=Math.min(l+4e3,i.length),s.acceptWaveformFloat(i.slice(f,l),16e3)}s.on("partialresult",h),s.on("result",f=>{const d=f.result.result||[],g=Ou(a);c.push(...Ff(d).map(v=>g+v)),a=kf(a,Of(d.map(v=>v.word))),h()}),s.on("error",()=>{clearTimeout(u),o(Error("辨識失敗"))}),h()})}finally{s.remove()}}const fg=[{file:"repeat.wav",seconds:5.2709375,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"fast.wav",seconds:4.2725,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"quadrant.wav",seconds:20.990875,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六",edits:4}],pg=[{file:"repeat.wav",seconds:7.1245,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"八四八四八四八四八四三四八四八四八四八四八四八",edits:12},{file:"fast.wav",seconds:4.5658125,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"四三九三九三九三九三九三九三九三九三九三九三",edits:12},{file:"quadrant.wav",seconds:22.385375,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"四三六六二三三六八三三六六七三三六二三三八三六六八六六八三六六二三六八六六七三三三六三六六八六六",edits:66}];function mg(){return[1,2,3,4].map(n=>{const t=[14,28,38,48][n-1],e=Array.from({length:8},(r,o)=>n*10+o+1).filter(r=>r!==t),i=(r,o)=>[0,1,2].map(a=>{const c=r*7+o*5+a*2,l=r===16&&!o&&a===1?6:r%10>=6?3+c%5:2+c%3,u=l+(l>=6?3:c%2);return l+"/"+u+(l>=5||c%11===0?"出血":"未出血")}).join(" "),s=Nu(So(n),[t+"缺牙",...e.map(r=>i(r,0)),"繞回",...e.reverse().map(r=>i(r,1)),n===1?"16根叉一 17動搖度二":""].join(" ")).s;return cn.reduce(Lu,s)})}function gg(n,t){let e=Array.from({length:t.length+1},(i,s)=>s);for(const i of n){const s=[e[0]+1];for(let r=0;r<t.length;r++)s.push(Math.min(e[r+1]+1,s[r]+1,e[r]+ +(i!==t[r])));e=s}return e.at(-1)}function _g(){const n=r=>document.getElementById(r),t=[fg,pg].flatMap((r,o)=>r.map(({expected:a,file:c},l)=>({expected:a,url:"./clips/"+(o?"basic":"neural")+"-"+c,label:(o?"eSpeak NG":"Piper")+" · "+["重複","加速","長句"][l]+" "+a.length+" 碼"}))),e=document.querySelector(".right");e.hidden=!0,e.insertAdjacentHTML("afterend",`<article class="lab" data-for="read">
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
 </article>`);const i=n("clip"),s=n("testClip");i.onchange=()=>{const r=t[i.selectedIndex];n("player").src=r.url,n("truth").textContent="原文　"+r.expected,n("heardClip").textContent="",n("score").textContent="",n("maybe").textContent=""},i.onchange(),s.onclick=async()=>{const r=t[i.selectedIndex];s.disabled=i.disabled=!0,n("score").textContent="載入模型並辨識中…",n("heardClip").textContent="",n("maybe").textContent="";try{const{text:o,suspects:a}=await dg(r.url),c=o.replace(/[^零一二三四五六七八九]/g,"");n("heardClip").textContent="辨識　"+(c||"無輸出"),n("score").textContent="辨識 "+c.length+" 碼 · 編輯距離 "+gg(r.expected,c),a.length&&(n("maybe").textContent="疑似漏碼，請核對："+a.map(l=>"第 "+(l+1)+" 碼「"+c[l]+"」").join("、"))}catch{n("score").textContent="無法完成辨識，請確認網路與可用記憶體後重試。"}finally{s.disabled=i.disabled=!1}}}function xg(n,t){const e=Math.min(19,210/Math.max(1,t),93/Math.max(1,n-t)),i=142;return{scale:e,cej:i,base:i+t*e,margin:i+(t-n)*e}}function vg(n){const{pd:t,al:e,bop:i}=n,s=t!=null&&e!=null,{scale:r,cej:o,base:a,margin:c}=xg(t??0,e??0),l=c+7,u=a-c,h=(v,m,p,M)=>`<path d="M${v} ${m}V${p} M${v-5} ${m}h10 M${v-5} ${p}h10" stroke="${M}" stroke-width="2" fill="none"/>`,f=`M210 ${c} Q216 ${c+u*.3} 209 ${a} C220 ${a} 237 ${c+u*.6} 241 ${c}Z`,d=`M209 388 L209 ${a} C229 ${a} 232 ${l+Math.max(0,u*.5)} 238 ${l} Q241 ${c-6} 257 ${c+2} C278 ${c+12} 284 ${c+53} 331 ${c+63} Q364 ${c+69} 430 ${c+68} L430 388Z`,g=Array.from({length:Math.ceil(a/r)},(v,m)=>`<rect x="216" y="${a-(m+1)*r}" width="8" height="${(m+1)%5===0?5:1.8}" fill="#233a48"/>`).join("");return`<svg class="sectionView" viewBox="0 0 424 380" role="img" aria-label="${s?"PD "+t+"，AL "+e+" 毫米":"未測量"}，局部牙周剖面示意">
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
 <path d="M207 391 L207 ${a} Q240 ${a} 247 ${c+10} C260 ${c+50} 282 ${c+74} 320 ${c+81} Q284 ${c+88} 266 ${c+127} L236 398" fill="#ffb8a9" opacity=".37"/>
 ${Array.from({length:24},(v,m)=>`<path d="M215 ${a+6+m*8} Q${252+m%4*8} ${a+28+m*8} 345 ${a-35+m*12}" stroke="#ffd9c3" stroke-width="1.3" opacity=".19" fill="none"/>`).join("")}
 <path d="${d}" stroke="#ffcdc2" stroke-width="12" opacity=".5" fill="none"/>
 <path d="${d}" stroke="#ffe7d4" stroke-width="3" opacity=".65" fill="none"/>
 </g>
 <rect width="424" height="380" filter="url(#pore)" opacity=".11"/>
 ${s?`<path d="${f}" fill="url(#deep)"/>
 <g id="probeMove" data-distance="${u+27}"><rect x="216" y="-5" width="8" height="${a+5}" rx="4" fill="url(#steel)"/>${g}</g>
 <path d="M117 142H210" stroke="#6c4c2b" stroke-dasharray="4 3" stroke-width="1.5"/>
 <rect x="20" y="128" width="98" height="27" rx="6" fill="#493824" opacity=".88"/><text x="69" y="146" text-anchor="middle" fill="white" font-size="13">CEJ 釉牙骨質界</text>
 <path d="M187 142V${a} M182 ${a}H219" stroke="#7a4b19" stroke-width="1.5" fill="none"/>
 <path d="M242 ${c}H398M212 ${a}H398" stroke="white" opacity=".73" stroke-dasharray="4 3"/>
 ${h(187,142,a,"#805725")}${h(383,c,a,"#fffaf6")}
 <g font-size="15" font-weight="600" text-anchor="middle">
 <rect x="112" y="${Math.max(164,(a+o)/2-14)}" width="69" height="28" rx="7" fill="#644321"/><text x="146" y="${Math.max(183,(a+o)/2+5)}" fill="#fff2d8">AL ${e}</text>
 <rect x="303" y="${Math.min(336,(a+c)/2-14)}" width="69" height="28" rx="7" fill="#092e3b"/><text x="337" y="${Math.min(355,(a+c)/2+5)}" fill="#89ffec">PD ${t}</text></g>
 <text x="303" y="${c-9}" font-size="13" fill="white">牙齦緣</text>
 ${i?`<g transform="translate(239 ${c-5})"><path d="M-6 4Q-12 -2 -5 -12L1 -21Q3 -15 9 -8C16 6 0 11 -6 4" fill="url(#blood)"/><ellipse cx="-3" cy="-6" rx="2" ry="4" fill="white" opacity=".71"/></g>`:""}`:'<rect width="424" height="380" fill="#081b29" opacity=".57"/><text x="212" y="190" fill="white" text-anchor="middle" font-size="18">此位點尚未量測</text>'}
 </svg>`}const Fu="180",cr={ROTATE:0,DOLLY:1,PAN:2},nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mg=0,Ah=1,yg=2,zf=1,Sg=2,Ti=3,Qi=0,Dn=1,hn=2,qi=0,ur=1,Rh=2,Ch=3,Ph=4,bg=5,ps=100,Eg=101,Tg=102,wg=103,Ag=104,Rg=200,Cg=201,Pg=202,Dg=203,wc=204,Ac=205,Lg=206,Ig=207,Ug=208,Ng=209,Og=210,Fg=211,kg=212,Bg=213,zg=214,Rc=0,Cc=1,Pc=2,yr=3,Dc=4,Lc=5,Ic=6,Uc=7,Hf=0,Hg=1,Vg=2,Yi=0,Gg=1,Wg=2,jg=3,Xg=4,$g=5,qg=6,Yg=7,Vf=300,Sr=301,br=302,Nc=303,Oc=304,al=306,Fc=1e3,_s=1001,kc=1002,ei=1003,Kg=1004,Uo=1005,ci=1006,Tl=1007,xs=1008,di=1009,Gf=1010,Wf=1011,uo=1012,ku=1013,As=1014,Pi=1015,To=1016,Bu=1017,zu=1018,ho=1020,jf=35902,Xf=35899,$f=1021,qf=1022,ti=1023,fo=1026,po=1027,Yf=1028,Hu=1029,Kf=1030,Vu=1031,Gu=1033,xa=33776,va=33777,Ma=33778,ya=33779,Bc=35840,zc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,jc=37496,Xc=37808,$c=37809,qc=37810,Yc=37811,Kc=37812,Zc=37813,Jc=37814,Qc=37815,tu=37816,eu=37817,nu=37818,iu=37819,su=37820,ru=37821,ou=36492,au=36494,lu=36495,cu=36283,uu=36284,hu=36285,du=36286,Zg=3200,Jg=3201,Zf=0,Qg=1,Wi="",Gn="srgb",Er="srgb-linear",Fa="linear",Re="srgb",Fs=7680,Dh=519,t0=512,e0=513,n0=514,Jf=515,i0=516,s0=517,r0=518,o0=519,Lh=35044,No=35048,Ih="300 es",ui=2e3,ka=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uh=1234567;const Qr=Math.PI/180,mo=180/Math.PI;function Ar(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function Wu(n,t){return(n%t+t)%t}function a0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function l0(n,t,e){return n!==t?(e-n)/(t-n):0}function to(n,t,e){return(1-e)*n+e*t}function c0(n,t,e,i){return to(n,t,1-Math.exp(-e*i))}function u0(n,t=1){return t-Math.abs(Wu(n,t*2)-t)}function h0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function d0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function f0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function p0(n,t){return n+Math.random()*(t-n)}function m0(n){return n*(.5-Math.random())}function g0(n){n!==void 0&&(Uh=n);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _0(n){return n*Qr}function x0(n){return n*mo}function v0(n){return(n&n-1)===0&&n!==0}function M0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function y0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function S0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function er(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ba={DEG2RAD:Qr,RAD2DEG:mo,generateUUID:Ar,clamp:me,euclideanModulo:Wu,mapLinear:a0,inverseLerp:l0,lerp:to,damp:c0,pingpong:u0,smoothstep:h0,smootherstep:d0,randInt:f0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:_0,radToDeg:x0,isPowerOfTwo:v0,ceilPowerOfTwo:M0,floorPowerOfTwo:y0,setQuaternionFromProperEuler:S0,normalize:Mn,denormalize:er};class ue{constructor(t=0,e=0){ue.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ts{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*v,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),b=Math.atan2(A,p*M);m=Math.sin(m*b)/A,a=Math.sin(a*b)/A}const _=a*M;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+v*_,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new q,Nh=new ts;class pe{constructor(t,e,i,s,r,o,a,c,l){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],S=s[4],_=s[7],A=s[2],b=s[5],R=s[8];return r[0]=o*v+a*M+c*A,r[3]=o*m+a*S+c*b,r[6]=o*p+a*_+c*R,r[1]=l*v+u*M+h*A,r[4]=l*m+u*S+h*b,r[7]=l*p+u*_+h*R,r[2]=f*v+d*M+g*A,r[5]=f*m+d*S+g*b,r[8]=f*p+d*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*l-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Al=new pe;function Qf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function b0(){const n=za("canvas");return n.style.display="block",n}const Oh={};function go(n){n in Oh||(Oh[n]=!0,console.warn(n))}function E0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Fh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){const n={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return go("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return go("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Er]:{primaries:t,whitePoint:i,transfer:Fa,toXYZ:Fh,fromXYZ:kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:Fh,fromXYZ:kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}const Ee=T0();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ks;class w0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=za("canvas")),ks.width=t.width,ks.height=t.height;const s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=za("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let A0=0;class ju{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rl(s[o].image)):r.push(Rl(s[o]))}else r=Rl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?w0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let R0=0;const Cl=new q;class Ln extends Ds{constructor(t=Ln.DEFAULT_IMAGE,e=Ln.DEFAULT_MAPPING,i=_s,s=_s,r=ci,o=xs,a=ti,c=di,l=Ln.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ar(),this.name="",this.source=new ju(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fc:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fc:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Vf;Ln.DEFAULT_ANISOTROPY=1;class Ye{constructor(t=0,e=0,i=0,s=1){Ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,_=(d+1)/2,A=(p+1)/2,b=(u+f)/4,R=(h+v)/4,w=(g+m)/4;return S>_&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=R/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=w/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class C0 extends Ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Ln(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ju(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends C0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class tp extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class P0 extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wo{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Fo.subVectors(this.max,Or),Bs.subVectors(t.a,Or),zs.subVectors(t.b,Or),Hs.subVectors(t.c,Or),Fi.subVectors(zs,Bs),ki.subVectors(Hs,zs),ss.subVectors(Bs,Hs);let e=[0,-Fi.z,Fi.y,0,-ki.z,ki.y,0,-ss.z,ss.y,Fi.z,0,-Fi.x,ki.z,0,-ki.x,ss.z,0,-ss.x,-Fi.y,Fi.x,0,-ki.y,ki.x,0,-ss.y,ss.x,0];return!Pl(e,Bs,zs,Hs,Fo)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,Bs,zs,Hs,Fo))?!1:(ko.crossVectors(Fi,ki),e=[ko.x,ko.y,ko.z],Pl(e,Bs,zs,Hs,Fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const vi=[new q,new q,new q,new q,new q,new q,new q,new q],qn=new q,Oo=new wo,Bs=new q,zs=new q,Hs=new q,Fi=new q,ki=new q,ss=new q,Or=new q,Fo=new q,ko=new q,rs=new q;function Pl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){rs.fromArray(n,r);const a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=t.dot(rs),l=e.dot(rs),u=i.dot(rs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const D0=new wo,Fr=new q,Dl=new q;class Rr{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):D0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);const e=Fr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Dl)),this.expandByPoint(Fr.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Mi=new q,Ll=new q,Bo=new q,Bi=new q,Il=new q,zo=new q,Ul=new q;class Ao{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ll.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Ll);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Bo),a=Bi.dot(this.direction),c=-Bi.dot(Bo),l=Bi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ll).addScaledVector(Bo,f),d}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,i,s,r){Il.subVectors(e,t),zo.subVectors(i,t),Ul.crossVectors(Il,zo);let o=this.direction.dot(Ul),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);const c=a*this.direction.dot(zo.crossVectors(Bi,zo));if(c<0)return null;const l=a*this.direction.dot(Il.cross(Bi));if(l<0||c+l>o)return null;const u=-a*Bi.dot(Ul);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ke{constructor(t,e,i,s,r,o,a,c,l,u,h,f,d,g,v,m){ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,f,d,g,v,m)}set(t,e,i,s,r,o,a,c,l,u,h,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ke().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f-v*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(L0,t,I0)}lookAt(t,e,i){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),zi.crossVectors(i,On),zi.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),zi.crossVectors(i,On)),zi.normalize(),Ho.crossVectors(On,zi),s[0]=zi.x,s[4]=Ho.x,s[8]=On.x,s[1]=zi.y,s[5]=Ho.y,s[9]=On.y,s[2]=zi.z,s[6]=Ho.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],S=i[7],_=i[11],A=i[15],b=s[0],R=s[4],w=s[8],x=s[12],y=s[1],D=s[5],U=s[9],O=s[13],X=s[2],F=s[6],L=s[10],V=s[14],z=s[3],et=s[7],st=s[11],tt=s[15];return r[0]=o*b+a*y+c*X+l*z,r[4]=o*R+a*D+c*F+l*et,r[8]=o*w+a*U+c*L+l*st,r[12]=o*x+a*O+c*V+l*tt,r[1]=u*b+h*y+f*X+d*z,r[5]=u*R+h*D+f*F+d*et,r[9]=u*w+h*U+f*L+d*st,r[13]=u*x+h*O+f*V+d*tt,r[2]=g*b+v*y+m*X+p*z,r[6]=g*R+v*D+m*F+p*et,r[10]=g*w+v*U+m*L+p*st,r[14]=g*x+v*O+m*V+p*tt,r[3]=M*b+S*y+_*X+A*z,r[7]=M*R+S*D+_*F+A*et,r[11]=M*w+S*U+_*L+A*st,r[15]=M*x+S*O+_*V+A*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-i*o*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=h*m*l-v*f*l+v*c*d-a*m*d-h*c*p+a*f*p,S=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*v*l-g*h*l+g*a*d-o*v*d-u*a*p+o*h*p,A=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,b=e*M+i*S+s*_+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/b;return t[0]=M*R,t[1]=(v*f*r-h*m*r-v*s*d+i*m*d+h*s*p-i*f*p)*R,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*R,t[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*R,t[4]=S*R,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*R,t[8]=_*R,t[9]=(g*h*r-u*v*r-g*i*d+e*v*d+u*i*p-e*h*p)*R,t[10]=(o*v*r-g*a*r+g*i*l-e*v*l-o*i*p+e*a*p)*R,t[11]=(u*a*r-o*h*r-u*i*l+e*h*l+o*i*d-e*a*d)*R,t[12]=A*R,t[13]=(u*v*s-g*h*s+g*i*f-e*v*f-u*i*m+e*h*m)*R,t[14]=(g*a*s-o*v*s-g*i*c+e*v*c+o*i*m-e*a*m)*R,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*f+e*a*f)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,v=o*u,m=o*h,p=a*h,M=c*l,S=c*u,_=c*h,A=i.x,b=i.y,R=i.z;return s[0]=(1-(v+p))*A,s[1]=(d+_)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(f+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+S)*R,s[9]=(m-M)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Vs.set(s[0],s[1],s[2]).length();const o=Vs.set(s[4],s[5],s[6]).length(),a=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);const l=1/r,u=1/o,h=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ui,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===ui)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ka)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ui,c=!1){const l=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===ui)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===ka)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Vs=new q,Yn=new ke,L0=new q(0,0,0),I0=new q(1,1,1),zi=new q,Ho=new q,On=new q,Bh=new ke,zh=new ts;class fi{constructor(t=0,e=0,i=0,s=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class Xu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let U0=0;const Hh=new q,Gs=new ts,yi=new ke,Vo=new q,kr=new q,N0=new q,O0=new ts,Vh=new q(1,0,0),Gh=new q(0,1,0),Wh=new q(0,0,1),jh={type:"added"},F0={type:"removed"},Ws={type:"childadded",child:null},Nl={type:"childremoved",child:null};class en extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const t=new q,e=new fi,i=new ts,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new pe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vo.copy(t):Vo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(kr,Vo,this.up):yi.lookAt(Vo,kr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(yi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(F0),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,N0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,O0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}en.DEFAULT_UP=new q(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new q,Si=new q,Ol=new q,bi=new q,js=new q,Xs=new q,Xh=new q,Fl=new q,kl=new q,Bl=new q,zl=new Ye,Hl=new Ye,Vl=new Ye;class Jn{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),Si.subVectors(i,e),Ol.subVectors(t,e);const o=Kn.dot(Kn),a=Kn.dot(Si),c=Kn.dot(Ol),l=Si.dot(Si),u=Si.dot(Ol),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return zl.setScalar(0),Hl.setScalar(0),Vl.setScalar(0),zl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,i),Vl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zl,r.x),o.addScaledVector(Hl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),Si.subVectors(t,e),Kn.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Kn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Jn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;js.subVectors(s,i),Xs.subVectors(r,i),Fl.subVectors(t,i);const c=js.dot(Fl),l=Xs.dot(Fl);if(c<=0&&l<=0)return e.copy(i);kl.subVectors(t,s);const u=js.dot(kl),h=Xs.dot(kl);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(js,o);Bl.subVectors(t,r);const d=js.dot(Bl),g=Xs.dot(Bl);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Xs,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Xh.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Xh,a);const p=1/(m+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(js,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class de{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Wu(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gl(o,r,t+1/3),this.g=Gl(o,r,t),this.b=Gl(o,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){const i=ep[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return Ee.workingToColorSpace(pn.copy(this),t),Math.round(me(pn.r*255,0,255))*65536+Math.round(me(pn.g*255,0,255))*256+Math.round(me(pn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(pn.copy(this),e);const i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Gn){Ee.workingToColorSpace(pn.copy(this),t);const e=pn.r,i=pn.g,s=pn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(Go);const i=to(Hi.h,Go.h,e),s=to(Hi.s,Go.s,e),r=to(Hi.l,Go.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new de;de.NAMES=ep;let k0=0;class Ls extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=ur,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Ac,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ac&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class _o extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new q,Wo=new ue;let B0=0;class _n{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=er(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=er(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=er(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=er(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}}class np extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ip extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xe extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}}let z0=0;const Vn=new ke,Wl=new en,$s=new q,Fn=new wo,Br=new wo,rn=new q;class ln extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?ip:np)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Fn.min,Br.min),Fn.expandByPoint(rn),rn.addVectors(Fn.max,Br.max),Fn.expandByPoint(rn)):(Fn.expandByPoint(Br.min),Fn.expandByPoint(Br.max))}Fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)rn.fromBufferAttribute(a,l),c&&($s.fromBufferAttribute(t,l),rn.add($s)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<i.count;w++)a[w]=new q,c[w]=new q;const l=new q,u=new q,h=new q,f=new ue,d=new ue,g=new ue,v=new q,m=new q;function p(w,x,y){l.fromBufferAttribute(i,w),u.fromBufferAttribute(i,x),h.fromBufferAttribute(i,y),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,y),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(D),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[w].add(v),a[x].add(v),a[y].add(v),c[w].add(m),c[x].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,x=M.length;w<x;++w){const y=M[w],D=y.start,U=y.count;for(let O=D,X=D+U;O<X;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new q,_=new q,A=new q,b=new q;function R(w){A.fromBufferAttribute(s,w),b.copy(A);const x=a[w];S.copy(x),S.sub(A.multiplyScalar(A.dot(x))).normalize(),_.crossVectors(b,x);const D=_.dot(c[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,D)}for(let w=0,x=M.length;w<x;++w){const y=M[w],D=y.start,U=y.count;for(let O=D,X=D+U;O<X;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,u=new q,h=new q;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new _n(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $h=new ke,os=new Ao,jo=new Rr,qh=new q,Xo=new q,$o=new q,qo=new q,jl=new q,Yo=new q,Yh=new q,Ko=new q;class Ke extends en{constructor(t=new ln,e=new _o){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(jl.fromBufferAttribute(h,t),o?Yo.addScaledVector(jl,u):Yo.addScaledVector(jl.sub(e),u))}e.add(Yo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(jo.containsPoint(os.origin)===!1&&(os.intersectSphere(jo,qh)===null||os.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&($h.copy(r).invert(),os.copy(t.ray).applyMatrix4($h),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=S;_<A;_+=3){const b=a.getX(_),R=a.getX(_+1),w=a.getX(_+2);s=Zo(this,p,t,i,l,u,h,b,R,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=Zo(this,o,t,i,l,u,h,M,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=S;_<A;_+=3){const b=_,R=_+1,w=_+2;s=Zo(this,p,t,i,l,u,h,b,R,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,S=m+1,_=m+2;s=Zo(this,o,t,i,l,u,h,M,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function H0(n,t,e,i,s,r,o,a){let c;if(t.side===Dn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Qi,a),c===null)return null;Ko.copy(a),Ko.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ko);return l<e.near||l>e.far?null:{distance:l,point:Ko.clone(),object:n}}function Zo(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Xo),n.getVertexPosition(c,$o),n.getVertexPosition(l,qo);const u=H0(n,t,e,i,Xo,$o,qo,Yh);if(u){const h=new q;Jn.getBarycoord(Yh,Xo,$o,qo,h),s&&(u.uv=Jn.getInterpolatedAttribute(s,a,c,l,h,new ue)),r&&(u.uv1=Jn.getInterpolatedAttribute(r,a,c,l,h,new ue)),o&&(u.normal=Jn.getInterpolatedAttribute(o,a,c,l,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new q,materialIndex:0};Jn.getNormal(Xo,$o,qo,f.normal),u.face=f,u.barycoord=h}return u}class Ro extends ln{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function g(v,m,p,M,S,_,A,b,R,w,x){const y=_/R,D=A/w,U=_/2,O=A/2,X=b/2,F=R+1,L=w+1;let V=0,z=0;const et=new q;for(let st=0;st<L;st++){const tt=st*D-O;for(let ut=0;ut<F;ut++){const ht=ut*y-U;et[v]=ht*M,et[m]=tt*S,et[p]=X,l.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[p]=b>0?1:-1,u.push(et.x,et.y,et.z),h.push(ut/R),h.push(1-st/w),V+=1}}for(let st=0;st<w;st++)for(let tt=0;tt<R;tt++){const ut=f+tt+F*st,ht=f+tt+F*(st+1),mt=f+(tt+1)+F*(st+1),Ot=f+(tt+1)+F*st;c.push(ut,ht,Ot),c.push(ht,mt,Ot),z+=6}a.addGroup(d,z,x),d+=z,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Tr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function yn(n){const t={};for(let e=0;e<n.length;e++){const i=Tr(n[e]);for(const s in i)t[s]=i[s]}return t}function V0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function sp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const G0={clone:Tr,merge:yn};var W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=j0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=V0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class rp extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new q,Kh=new ue,Zh=new ue;class Zn extends rp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,Zh),e.subVectors(Zh,Kh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qs=-90,Ys=1;class X0 extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zn(qs,Ys,t,e);s.layers=this.layers,this.add(s);const r=new Zn(qs,Ys,t,e);r.layers=this.layers,this.add(r);const o=new Zn(qs,Ys,t,e);o.layers=this.layers,this.add(o);const a=new Zn(qs,Ys,t,e);a.layers=this.layers,this.add(a);const c=new Zn(qs,Ys,t,e);c.layers=this.layers,this.add(c);const l=new Zn(qs,Ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class op extends Ln{constructor(t=[],e=Sr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $0 extends Rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new op(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ro(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:qi});r.uniforms.tEquirect.value=e;const o=new Ke(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=ci),new X0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ir extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q0={type:"move"};class Xl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ir;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class fu extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const $l=new q,Y0=new q,K0=new pe;class Gi{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=$l.subVectors(i,e).cross(Y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta($l),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||K0.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new Rr,Z0=new ue(.5,.5),Jo=new q;class $u{constructor(t=new Gi,e=new Gi,i=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],S=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-o,d-u,p-g,A-M).normalize(),s[1].setComponents(l+o,d+u,p+g,A+M).normalize(),s[2].setComponents(l+a,d+h,p+v,A+S).normalize(),s[3].setComponents(l-a,d-h,p-v,A-S).normalize(),i)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,A-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-_).normalize(),e===ui)s[5].setComponents(l+c,d+f,p+m,A+_).normalize();else if(e===ka)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);const e=Z0.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Jo.x=s.normal.x>0?t.max.x:t.min.x,Jo.y=s.normal.y>0?t.max.y:t.min.y,Jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ap extends Ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ha=new q,Va=new q,Jh=new ke,zr=new Ao,Qo=new Rr,ql=new q,Qh=new q;class J0 extends en{constructor(t=new ln,e=new ap){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ha.fromBufferAttribute(e,s-1),Va.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ha.distanceTo(Va);t.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Jh.copy(s).invert(),zr.copy(t.ray).applyMatrix4(Jh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){const p=u.getX(v),M=u.getX(v+1),S=ta(this,t,zr,c,p,M,v);S&&e.push(S)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(d),p=ta(this,t,zr,c,v,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){const p=ta(this,t,zr,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=ta(this,t,zr,c,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ta(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Ha.fromBufferAttribute(a,s),Va.fromBufferAttribute(a,r),e.distanceSqToSegment(Ha,Va,ql,Qh)>i)return;ql.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ql);if(!(l<t.near||l>t.far))return{distance:l,point:Qh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const td=new q,ed=new q;class Q0 extends J0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)td.fromBufferAttribute(e,s),ed.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+td.distanceTo(ed);t.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class t1 extends Ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nd=new ke,pu=new Ao,ea=new Rr,na=new q;class id extends en{constructor(t=new ln,e=new t1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;nd.copy(s).invert(),pu.copy(t.ray).applyMatrix4(nd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);na.fromBufferAttribute(h,m),sd(na,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)na.fromBufferAttribute(h,g),sd(na,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function sd(n,t,e,i,s,r,o){const a=pu.distanceSqToPoint(n);if(a<e){const c=new q;pu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class lp extends Ln{constructor(t,e,i=As,s,r,o,a=ei,c=ei,l,u=fo,h=1){if(u!==fo&&u!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ju(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cp extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class qu extends ln{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const v=[],m=i/2;let p=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function M(){const _=new q,A=new q;let b=0;const R=(e-t)/i;for(let w=0;w<=r;w++){const x=[],y=w/r,D=y*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,X=O*c+a,F=Math.sin(X),L=Math.cos(X);A.x=D*F,A.y=-y*i+m,A.z=D*L,h.push(A.x,A.y,A.z),_.set(F,R,L).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-y),x.push(g++)}v.push(x)}for(let w=0;w<s;w++)for(let x=0;x<r;x++){const y=v[x][w],D=v[x+1][w],U=v[x+1][w+1],O=v[x][w+1];(t>0||x!==0)&&(u.push(y,D,O),b+=3),(e>0||x!==r-1)&&(u.push(D,U,O),b+=3)}l.addGroup(p,b,0),p+=b}function S(_){const A=g,b=new ue,R=new q;let w=0;const x=_===!0?t:e,y=_===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const D=g;for(let U=0;U<=s;U++){const X=U/s*c+a,F=Math.cos(X),L=Math.sin(X);R.x=x*L,R.y=m*y,R.z=x*F,h.push(R.x,R.y,R.z),f.push(0,y,0),b.x=F*.5+.5,b.y=L*.5*y+.5,d.push(b.x,b.y),g++}for(let U=0;U<s;U++){const O=A+U,X=D+U;_===!0?u.push(X,X+1,O):u.push(X+1,X,O),w+=3}l.addGroup(p,w,_===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yu extends qu{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Yu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class e1{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ue:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new q,s=[],r=[],o=[],a=new q,c=new ke;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Ku(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ia=new q,Yl=new Ku,Kl=new Ku,Zl=new Ku;class n1 extends e1{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ia.subVectors(s[0],s[1]).add(s[0]),l=ia);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ia),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Yl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Kl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Zl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Kl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Zl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Yl.calc(c),Kl.calc(c),Zl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Co extends ln{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const M=p*f-o;for(let S=0;S<l;S++){const _=S*h-r;g.push(_,-M,0),v.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const S=M+l*p,_=M+l*(p+1),A=M+1+l*(p+1),b=M+1+l*p;d.push(S,_,b),d.push(_,A,b)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.width,t.height,t.widthSegments,t.heightSegments)}}class Zu extends ln{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new q,g=new ue;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const M=p+m,S=M,_=M+i+1,A=M+i+2,b=M+1;a.push(S,_,b),a.push(_,A,b)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ll extends ln{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new q,f=new q,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],S=p/i;let _=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const b=A/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(b+_,1-S),M.push(l++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const S=u[p][M+1],_=u[p][M],A=u[p+1][M],b=u[p+1][M+1];(p!==0||o>0)&&d.push(S,_,b),(p!==i-1||c<Math.PI)&&d.push(_,A,b)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dr extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zf,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jl extends dr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class i1 extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class s1 extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class up extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mu extends up{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ql=new ke,rd=new q,od=new q;class r1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $u,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(rd),od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(od),e.updateMatrixWorld(),Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xo extends rp{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class o1 extends r1{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gu extends up{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new o1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class a1 extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ad=new ke;class l1{constructor(t,e,i=0,s=1/0){this.ray=new Ao(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Xu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ad.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ad),this}intersectObject(t,e=!0,i=[]){return _u(t,this,i,e),i.sort(ld),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)_u(t[s],this,i,e);return i.sort(ld),i}}function ld(n,t){return n.distance-t.distance}function _u(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)_u(r[o],t,e,!0)}}class cd{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class c1 extends Ds{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ud(n,t,e,i){const s=u1(i);switch(e){case $f:return n*t;case Yf:return n*t/s.components*s.byteLength;case Hu:return n*t/s.components*s.byteLength;case Kf:return n*t*2/s.components*s.byteLength;case Vu:return n*t*2/s.components*s.byteLength;case qf:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case Gu:return n*t*4/s.components*s.byteLength;case xa:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zc:case Vc:return Math.max(n,16)*Math.max(t,8)/4;case Bc:case Hc:return Math.max(n,8)*Math.max(t,8)/2;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ru:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ou:case au:case lu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cu:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hu:case du:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u1(n){switch(n){case di:case Gf:return{byteLength:1,components:1};case uo:case Wf:case To:return{byteLength:2,components:1};case Bu:case zu:return{byteLength:2,components:4};case As:case ku:case Pi:return{byteLength:4,components:1};case jf:case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fu);function hp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function h1(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var d1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f1=`#ifdef USE_ALPHAHASH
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
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M1=`#ifdef USE_BATCHING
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
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T1=`#ifdef USE_IRIDESCENCE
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
#endif`,w1=`#ifdef USE_BUMPMAP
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,N1=`#define PI 3.141592653589793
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
} // validated`,O1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F1=`vec3 transformedNormal = objectNormal;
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
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q1=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c_=`PhysicalMaterial material;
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
#endif`,u_=`struct PhysicalMaterial {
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
}`,h_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,N_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,xx=`#if DEPTH_PACKING == 3200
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
}`,vx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,wx=`uniform vec3 diffuse;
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
}`,Ax=`#define LAMBERT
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,Fx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Bx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:d1,alphahash_pars_fragment:f1,alphamap_fragment:p1,alphamap_pars_fragment:m1,alphatest_fragment:g1,alphatest_pars_fragment:_1,aomap_fragment:x1,aomap_pars_fragment:v1,batching_pars_vertex:M1,batching_vertex:y1,begin_vertex:S1,beginnormal_vertex:b1,bsdfs:E1,iridescence_fragment:T1,bumpmap_pars_fragment:w1,clipping_planes_fragment:A1,clipping_planes_pars_fragment:R1,clipping_planes_pars_vertex:C1,clipping_planes_vertex:P1,color_fragment:D1,color_pars_fragment:L1,color_pars_vertex:I1,color_vertex:U1,common:N1,cube_uv_reflection_fragment:O1,defaultnormal_vertex:F1,displacementmap_pars_vertex:k1,displacementmap_vertex:B1,emissivemap_fragment:z1,emissivemap_pars_fragment:H1,colorspace_fragment:V1,colorspace_pars_fragment:G1,envmap_fragment:W1,envmap_common_pars_fragment:j1,envmap_pars_fragment:X1,envmap_pars_vertex:$1,envmap_physical_pars_fragment:s_,envmap_vertex:q1,fog_vertex:Y1,fog_pars_vertex:K1,fog_fragment:Z1,fog_pars_fragment:J1,gradientmap_pars_fragment:Q1,lightmap_pars_fragment:t_,lights_lambert_fragment:e_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:o_,lights_phong_fragment:a_,lights_phong_pars_fragment:l_,lights_physical_fragment:c_,lights_physical_pars_fragment:u_,lights_fragment_begin:h_,lights_fragment_maps:d_,lights_fragment_end:f_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:__,map_fragment:x_,map_pars_fragment:v_,map_particle_fragment:M_,map_particle_pars_fragment:y_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:b_,morphinstance_vertex:E_,morphcolor_vertex:T_,morphnormal_vertex:w_,morphtarget_pars_vertex:A_,morphtarget_vertex:R_,normal_fragment_begin:C_,normal_fragment_maps:P_,normal_pars_fragment:D_,normal_pars_vertex:L_,normal_vertex:I_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:N_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:F_,iridescence_pars_fragment:k_,opaque_fragment:B_,packing:z_,premultiplied_alpha_fragment:H_,project_vertex:V_,dithering_fragment:G_,dithering_pars_fragment:W_,roughnessmap_fragment:j_,roughnessmap_pars_fragment:X_,shadowmap_pars_fragment:$_,shadowmap_pars_vertex:q_,shadowmap_vertex:Y_,shadowmask_pars_fragment:K_,skinbase_vertex:Z_,skinning_pars_vertex:J_,skinning_vertex:Q_,skinnormal_vertex:tx,specularmap_fragment:ex,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ox,uv_pars_fragment:ax,uv_pars_vertex:lx,uv_vertex:cx,worldpos_vertex:ux,background_vert:hx,background_frag:dx,backgroundCube_vert:fx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:_x,depth_frag:xx,distanceRGBA_vert:vx,distanceRGBA_frag:Mx,equirect_vert:yx,equirect_frag:Sx,linedashed_vert:bx,linedashed_frag:Ex,meshbasic_vert:Tx,meshbasic_frag:wx,meshlambert_vert:Ax,meshlambert_frag:Rx,meshmatcap_vert:Cx,meshmatcap_frag:Px,meshnormal_vert:Dx,meshnormal_frag:Lx,meshphong_vert:Ix,meshphong_frag:Ux,meshphysical_vert:Nx,meshphysical_frag:Ox,meshtoon_vert:Fx,meshtoon_frag:kx,points_vert:Bx,points_frag:zx,shadow_vert:Hx,shadow_frag:Vx,sprite_vert:Gx,sprite_frag:Wx},Bt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},oi={basic:{uniforms:yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:yn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:yn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:yn([Bt.points,Bt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:yn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:yn([Bt.common,Bt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:yn([Bt.sprite,Bt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:yn([Bt.common,Bt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:yn([Bt.lights,Bt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};oi.physical={uniforms:yn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const sa={r:0,b:0,g:0},ls=new fi,jx=new ke;function Xx(n,t,e,i,s,r,o){const a=new de(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const A=g(S);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===al)?(u===void 0&&(u=new Ke(new Ro(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Tr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ls.copy(_.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(ls)),u.material.toneMapped=Ee.getTransfer(A.colorSpace)!==Re,(h!==A||f!==A.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ke(new Co(2,2),new pi({name:"BackgroundMaterial",uniforms:Tr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(A.colorSpace)!==Re,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,_){S.getRGB(sa,sp(n)),i.buffers.color.setClear(sa.r,sa.g,sa.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:m,dispose:M}}function $x(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(y,D,U,O,X){let F=!1;const L=h(O,U,D);r!==L&&(r=L,l(r.object)),F=d(y,O,U,X),F&&g(y,O,U,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(y,D,U,O),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,D,U){const O=U.wireframe===!0;let X=i[y.id];X===void 0&&(X={},i[y.id]=X);let F=X[D.id];F===void 0&&(F={},X[D.id]=F);let L=F[O];return L===void 0&&(L=f(c()),F[O]=L),L}function f(y){const D=[],U=[],O=[];for(let X=0;X<e;X++)D[X]=0,U[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,D,U,O){const X=r.attributes,F=D.attributes;let L=0;const V=U.getAttributes();for(const z in V)if(V[z].location>=0){const st=X[z];let tt=F[z];if(tt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),st===void 0||st.attribute!==tt||tt&&st.data!==tt.data)return!0;L++}return r.attributesNum!==L||r.index!==O}function g(y,D,U,O){const X={},F=D.attributes;let L=0;const V=U.getAttributes();for(const z in V)if(V[z].location>=0){let st=F[z];st===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(st=y.instanceColor));const tt={};tt.attribute=st,st&&st.data&&(tt.data=st.data),X[z]=tt,L++}r.attributes=X,r.attributesNum=L,r.index=O}function v(){const y=r.newAttributes;for(let D=0,U=y.length;D<U;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const U=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;U[y]=1,O[y]===0&&(n.enableVertexAttribArray(y),O[y]=1),X[y]!==D&&(n.vertexAttribDivisor(y,D),X[y]=D)}function M(){const y=r.newAttributes,D=r.enabledAttributes;for(let U=0,O=D.length;U<O;U++)D[U]!==y[U]&&(n.disableVertexAttribArray(U),D[U]=0)}function S(y,D,U,O,X,F,L){L===!0?n.vertexAttribIPointer(y,D,U,X,F):n.vertexAttribPointer(y,D,U,O,X,F)}function _(y,D,U,O){v();const X=O.attributes,F=U.getAttributes(),L=D.defaultAttributeValues;for(const V in F){const z=F[V];if(z.location>=0){let et=X[V];if(et===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){const st=et.normalized,tt=et.itemSize,ut=t.get(et);if(ut===void 0)continue;const ht=ut.buffer,mt=ut.type,Ot=ut.bytesPerElement,Q=mt===n.INT||mt===n.UNSIGNED_INT||et.gpuType===ku;if(et.isInterleavedBufferAttribute){const $=et.data,pt=$.stride,It=et.offset;if($.isInstancedInterleavedBuffer){for(let yt=0;yt<z.locationSize;yt++)p(z.location+yt,$.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let yt=0;yt<z.locationSize;yt++)m(z.location+yt);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let yt=0;yt<z.locationSize;yt++)S(z.location+yt,tt/z.locationSize,mt,st,pt*Ot,(It+tt/z.locationSize*yt)*Ot,Q)}else{if(et.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)p(z.location+$,et.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let $=0;$<z.locationSize;$++)m(z.location+$);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let $=0;$<z.locationSize;$++)S(z.location+$,tt/z.locationSize,mt,st,tt*Ot,tt/z.locationSize*$*Ot,Q)}}else if(L!==void 0){const st=L[V];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(z.location,st);break;case 3:n.vertexAttrib3fv(z.location,st);break;case 4:n.vertexAttrib4fv(z.location,st);break;default:n.vertexAttrib1fv(z.location,st)}}}}M()}function A(){w();for(const y in i){const D=i[y];for(const U in D){const O=D[U];for(const X in O)u(O[X].object),delete O[X];delete D[U]}delete i[y]}}function b(y){if(i[y.id]===void 0)return;const D=i[y.id];for(const U in D){const O=D[U];for(const X in O)u(O[X].object),delete O[X];delete D[U]}delete i[y.id]}function R(y){for(const D in i){const U=i[D];if(U[y.id]===void 0)continue;const O=U[y.id];for(const X in O)u(O[X].object),delete O[X];delete U[y.id]}}function w(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function qx(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ti&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const w=R===To&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==di&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Pi&&!w)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function Kx(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Gi,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const M=r?0:i,S=M*4;let _=p.clippingState||null;c.value=_,_=u(g,f,S,d);for(let A=0;A!==S;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=d;S!==v;++S,_+=4)o.copy(h[S]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Zx(n){let t=new WeakMap;function e(o,a){return a===Nc?o.mapping=Sr:a===Oc&&(o.mapping=br),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Nc||a===Oc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new $0(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const sr=4,hd=[.125,.215,.35,.446,.526,.582],ms=20,tc=new xo,dd=new de;let ec=null,nc=0,ic=0,sc=!1;const ds=(1+Math.sqrt(5))/2,Ks=1/ds,fd=[new q(-ds,Ks,0),new q(ds,Ks,0),new q(-Ks,0,ds),new q(Ks,0,ds),new q(0,ds,-Ks),new q(0,ds,Ks),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Jx=new q;class pd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Jx}=r;ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,nc,ic),this._renderer.xr.enabled=sc,t.scissorTest=!1,ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:To,format:ti,colorSpace:Er,depthBuffer:!1},s=md(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qx(r)),this._blurMaterial=tv(r,t,e)}return s}_compileMaterial(t){const e=new Ke(this._lodPlanes[0],t);this._renderer.compile(e,tc)}_sceneToCubeUV(t,e,i,s,r){const c=new Zn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(dd),h.toneMapping=Yi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new _o({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),m=new Ke(new Ro,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(dd),p=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));const A=this._cubeSize;ra(s,_*A,S>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Sr||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ra(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,tc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fd[(s-r-1)%fd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ke(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ms-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):ms;m>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ms}`);const p=[];let M=0;for(let R=0;R<ms;++R){const w=R/v,x=Math.exp(-w*w/2);p.push(x),R===0?M+=x:R<m&&(M+=2*x)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;const _=this._sizeLods[s],A=3*_*(s>S-sr?s-S+sr:0),b=4*(this._cubeSize-_);ra(e,A,b,3*_,2*_),c.setRenderTarget(e),c.render(h,tc)}}function Qx(n){const t=[],e=[],i=[];let s=n;const r=n-sr+1+hd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-sr?c=hd[o-n+sr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),S=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let b=0;b<d;b++){const R=b%3*2/3-1,w=b>2?0:-1,x=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];M.set(x,v*g*b),S.set(f,m*g*b);const y=[b,b,b,b,b,b];_.set(y,p*g*b)}const A=new ln;A.setAttribute("position",new _n(M,v)),A.setAttribute("uv",new _n(S,m)),A.setAttribute("faceIndex",new _n(_,p)),t.push(A),s>sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function md(n,t,e){const i=new Rs(n,t,e);return i.texture.mapping=al,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ra(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function tv(n,t,e){const i=new Float32Array(ms),s=new q(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function gd(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function _d(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ju(),fragmentShader:`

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
	`}function ev(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Nc||c===Oc,u=c===Sr||c===br;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new pd(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new pd(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function nv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&go("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function iv(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let S=0,_=M.length;S<_;S+=3){const A=M[S+0],b=M[S+1],R=M[S+2];f.push(A,b,b,R,R,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let S=0,_=M.length/3-1;S<_;S+=3){const A=S+0,b=S+1,R=S+2;f.push(A,b,b,R,R,A)}}else return;const m=new(Qf(f)?ip:np)(f,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function sv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function h(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function rv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ov(n,t,e){const i=new WeakMap,s=new Ye;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let y=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*b*4*h),w=new tp(R,A,b,h);w.type=Pi,w.needsUpdate=!0;const x=_*4;for(let D=0;D<h;D++){const U=p[D],O=M[D],X=S[D],F=A*b*4*D;for(let L=0;L<U.count;L++){const V=L*x;g===!0&&(s.fromBufferAttribute(U,L),R[F+V+0]=s.x,R[F+V+1]=s.y,R[F+V+2]=s.z,R[F+V+3]=0),v===!0&&(s.fromBufferAttribute(O,L),R[F+V+4]=s.x,R[F+V+5]=s.y,R[F+V+6]=s.z,R[F+V+7]=0),m===!0&&(s.fromBufferAttribute(X,L),R[F+V+8]=s.x,R[F+V+9]=s.y,R[F+V+10]=s.z,R[F+V+11]=X.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new ue(A,b)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function av(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const dp=new Ln,xd=new lp(1,1),fp=new tp,pp=new P0,mp=new op,vd=[],Md=[],yd=new Float32Array(16),Sd=new Float32Array(9),bd=new Float32Array(4);function Cr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=vd[s];if(r===void 0&&(r=new Float32Array(s),vd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cl(n,t){let e=Md[t];e===void 0&&(e=new Int32Array(t),Md[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function lv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function cv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function uv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function dv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;bd.set(i),n.uniformMatrix2fv(this.addr,!1,bd),sn(e,i)}}function fv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Sd.set(i),n.uniformMatrix3fv(this.addr,!1,Sd),sn(e,i)}}function pv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;yd.set(i),n.uniformMatrix4fv(this.addr,!1,yd),sn(e,i)}}function mv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function gv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function _v(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function xv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function vv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Mv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function Sv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function bv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xd.compareFunction=Jf,r=xd):r=dp,e.setTexture2D(t||r,s)}function Ev(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pp,s)}function Tv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mp,s)}function wv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fp,s)}function Av(n){switch(n){case 5126:return lv;case 35664:return cv;case 35665:return uv;case 35666:return hv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return Mv;case 36295:return yv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return wv}}function Rv(n,t){n.uniform1fv(this.addr,t)}function Cv(n,t){const e=Cr(t,this.size,2);n.uniform2fv(this.addr,e)}function Pv(n,t){const e=Cr(t,this.size,3);n.uniform3fv(this.addr,e)}function Dv(n,t){const e=Cr(t,this.size,4);n.uniform4fv(this.addr,e)}function Lv(n,t){const e=Cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Iv(n,t){const e=Cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Uv(n,t){const e=Cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Nv(n,t){n.uniform1iv(this.addr,t)}function Ov(n,t){n.uniform2iv(this.addr,t)}function Fv(n,t){n.uniform3iv(this.addr,t)}function kv(n,t){n.uniform4iv(this.addr,t)}function Bv(n,t){n.uniform1uiv(this.addr,t)}function zv(n,t){n.uniform2uiv(this.addr,t)}function Hv(n,t){n.uniform3uiv(this.addr,t)}function Vv(n,t){n.uniform4uiv(this.addr,t)}function Gv(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dp,r[o])}function Wv(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pp,r[o])}function jv(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mp,r[o])}function Xv(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fp,r[o])}function $v(n){switch(n){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Dv;case 35674:return Lv;case 35675:return Iv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Ov;case 35668:case 35672:return Fv;case 35669:case 35673:return kv;case 5125:return Bv;case 36294:return zv;case 36295:return Hv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Xv}}class qv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Av(e.type)}}class Yv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$v(e.type)}}class Kv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function Ed(n,t){n.seq.push(t),n.map[t.id]=t}function Zv(n,t,e){const i=n.name,s=i.length;for(rc.lastIndex=0;;){const r=rc.exec(i),o=rc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ed(e,l===void 0?new qv(a,n,t):new Yv(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Kv(a),Ed(e,h)),e=h}}}class Sa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Zv(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Td(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Jv=37297;let Qv=0;function tM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const wd=new pe;function eM(n){Ee._getMatrix(wd,Ee.workingColorSpace,n);const t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Fa:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ad(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tM(n.getShaderSource(t),a)}else return r}function nM(n,t){const e=eM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iM(n,t){let e;switch(t){case Gg:e="Linear";break;case Wg:e="Reinhard";break;case jg:e="Cineon";break;case Xg:e="ACESFilmic";break;case qg:e="AgX";break;case Yg:e="Neutral";break;case $g:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const oa=new q;function sM(){Ee.getLuminanceCoefficients(oa);const n=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function oM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function aM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xr(n){return n!==""}function Rd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lM=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(n){return n.replace(lM,uM)}const cM=new Map;function uM(n,t){let e=_e[t];if(e===void 0){const i=cM.get(t);if(i!==void 0)e=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return xu(e)}const hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(n){return n.replace(hM,dM)}function dM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function fM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sg?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function pM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Sr:case br:t="ENVMAP_TYPE_CUBE";break;case al:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===br&&(t="ENVMAP_MODE_REFRACTION"),t}function gM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hf:t="ENVMAP_BLENDING_MULTIPLY";break;case Hg:t="ENVMAP_BLENDING_MIX";break;case Vg:t="ENVMAP_BLENDING_ADD";break}return t}function _M(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function xM(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=fM(e),l=pM(e),u=mM(e),h=gM(e),f=_M(e),d=rM(e),g=oM(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(m=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Yi?iM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,nM("linearToOutputTexel",e.outputColorSpace),sM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=xu(o),o=Rd(o,e),o=Cd(o,e),a=xu(a),a=Rd(a,e),a=Cd(a,e),o=Pd(o),a=Pd(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+m+o,_=M+p+a,A=Td(s,s.VERTEX_SHADER,S),b=Td(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(D){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(A)||"",X=s.getShaderInfoLog(b)||"",F=U.trim(),L=O.trim(),V=X.trim();let z=!0,et=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,b);else{const st=Ad(s,A,"vertex"),tt=Ad(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+st+`
`+tt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||V==="")&&(et=!1);et&&(D.diagnostics={runnable:z,programLog:F,vertexShader:{log:L,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(A),s.deleteShader(b),w=new Sa(s,v),x=aM(s,v)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Jv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=b,this}let vM=0;class MM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new yM(t),e.set(t,i)),i}}class yM{constructor(t){this.id=vM++,this.code=t,this.usedTimes=0}}function SM(n,t,e,i,s,r,o){const a=new Xu,c=new MM,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,D,U,O){const X=U.fog,F=O.geometry,L=x.isMeshStandardMaterial?U.environment:null,V=(x.isMeshStandardMaterial?e:t).get(x.envMap||L),z=V&&V.mapping===al?V.image.height:null,et=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const st=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,tt=st!==void 0?st.length:0;let ut=0;F.morphAttributes.position!==void 0&&(ut=1),F.morphAttributes.normal!==void 0&&(ut=2),F.morphAttributes.color!==void 0&&(ut=3);let ht,mt,Ot,Q;if(et){const I=oi[et];ht=I.vertexShader,mt=I.fragmentShader}else ht=x.vertexShader,mt=x.fragmentShader,c.update(x),Ot=c.getVertexShaderID(x),Q=c.getFragmentShaderID(x);const $=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),It=O.isInstancedMesh===!0,yt=O.isBatchedMesh===!0,Xt=!!x.map,Jt=!!x.matcap,N=!!V,_t=!!x.aoMap,St=!!x.lightMap,Pt=!!x.bumpMap,Ut=!!x.normalMap,Zt=!!x.displacementMap,Dt=!!x.emissiveMap,j=!!x.metalnessMap,ft=!!x.roughnessMap,gt=x.anisotropy>0,P=x.clearcoat>0,T=x.dispersion>0,G=x.iridescence>0,J=x.sheen>0,lt=x.transmission>0,rt=gt&&!!x.anisotropyMap,zt=P&&!!x.clearcoatMap,at=P&&!!x.clearcoatNormalMap,At=P&&!!x.clearcoatRoughnessMap,Nt=G&&!!x.iridescenceMap,xt=G&&!!x.iridescenceThicknessMap,Ft=J&&!!x.sheenColorMap,ne=J&&!!x.sheenRoughnessMap,qt=!!x.specularMap,kt=!!x.specularColorMap,fe=!!x.specularIntensityMap,W=lt&&!!x.transmissionMap,bt=lt&&!!x.thicknessMap,Lt=!!x.gradientMap,Gt=!!x.alphaMap,Mt=x.alphaTest>0,dt=!!x.alphaHash,jt=!!x.extensions;let E=Yi;x.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(E=n.toneMapping);const H={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:ht,fragmentShader:mt,defines:x.defines,customVertexShaderID:Ot,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:yt,batchingColor:yt&&O._colorsTexture!==null,instancing:It,instancingColor:It&&O.instanceColor!==null,instancingMorph:It&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Er,alphaToCoverage:!!x.alphaToCoverage,map:Xt,matcap:Jt,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:z,aoMap:_t,lightMap:St,bumpMap:Pt,normalMap:Ut,displacementMap:f&&Zt,emissiveMap:Dt,normalMapObjectSpace:Ut&&x.normalMapType===Qg,normalMapTangentSpace:Ut&&x.normalMapType===Zf,metalnessMap:j,roughnessMap:ft,anisotropy:gt,anisotropyMap:rt,clearcoat:P,clearcoatMap:zt,clearcoatNormalMap:at,clearcoatRoughnessMap:At,dispersion:T,iridescence:G,iridescenceMap:Nt,iridescenceThicknessMap:xt,sheen:J,sheenColorMap:Ft,sheenRoughnessMap:ne,specularMap:qt,specularColorMap:kt,specularIntensityMap:fe,transmission:lt,transmissionMap:W,thicknessMap:bt,gradientMap:Lt,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Mt,alphaHash:dt,combine:x.combine,mapUv:Xt&&v(x.map.channel),aoMapUv:_t&&v(x.aoMap.channel),lightMapUv:St&&v(x.lightMap.channel),bumpMapUv:Pt&&v(x.bumpMap.channel),normalMapUv:Ut&&v(x.normalMap.channel),displacementMapUv:Zt&&v(x.displacementMap.channel),emissiveMapUv:Dt&&v(x.emissiveMap.channel),metalnessMapUv:j&&v(x.metalnessMap.channel),roughnessMapUv:ft&&v(x.roughnessMap.channel),anisotropyMapUv:rt&&v(x.anisotropyMap.channel),clearcoatMapUv:zt&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:at&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&v(x.sheenRoughnessMap.channel),specularMapUv:qt&&v(x.specularMap.channel),specularColorMapUv:kt&&v(x.specularColorMap.channel),specularIntensityMapUv:fe&&v(x.specularIntensityMap.channel),transmissionMapUv:W&&v(x.transmissionMap.channel),thicknessMapUv:bt&&v(x.thicknessMap.channel),alphaMapUv:Gt&&v(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ut||gt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Xt||Gt),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pt,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:E,decodeVideoTexture:Xt&&x.map.isVideoTexture===!0&&Ee.getTransfer(x.map.colorSpace)===Re,decodeVideoTextureEmissive:Dt&&x.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(x.emissiveMap.colorSpace)===Re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hn,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:jt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&x.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return H.vertexUv1s=l.has(1),H.vertexUv2s=l.has(2),H.vertexUv3s=l.has(3),l.clear(),H}function p(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(M(y,x),S(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function M(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function S(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){const y=g[x.type];let D;if(y){const U=oi[y];D=G0.clone(U.uniforms)}else D=x.uniforms;return D}function A(x,y){let D;for(let U=0,O=u.length;U<O;U++){const X=u[U];if(X.cacheKey===y){D=X,++D.usedTimes;break}}return D===void 0&&(D=new xM(n,y,x,r),u.push(D)),D}function b(x){if(--x.usedTimes===0){const y=u.indexOf(x);u[y]=u[u.length-1],u.pop(),x.destroy()}}function R(x){c.remove(x)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:R,programs:u,dispose:w}}function bM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function EM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ld(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Id(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||EM),i.length>1&&i.sort(f||Ld),s.length>1&&s.sort(f||Ld)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function TM(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Id,n.set(i,[o])):s>=r.length?(o=new Id,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function wM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new de};break;case"SpotLight":e={position:new q,direction:new q,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function AM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let RM=0;function CM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function PM(n){const t=new wM,e=AM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);const s=new q,r=new ke,o=new ke;function a(l){let u=0,h=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,S=0,_=0,A=0,b=0,R=0;l.sort(CM);for(let x=0,y=l.length;x<y;x++){const D=l[x],U=D.color,O=D.intensity,X=D.distance,F=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=U.r*O,h+=U.g*O,f+=U.b*O;else if(D.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(D.sh.coefficients[L],O);R++}else if(D.isDirectionalLight){const L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,z=e.get(D);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=D.shadow.matrix,M++}i.directional[d]=L,d++}else if(D.isSpotLight){const L=t.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(U).multiplyScalar(O),L.distance=X,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,i.spot[v]=L;const V=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,V.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[v]=V.matrix,D.castShadow){const z=e.get(D);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=F,_++}v++}else if(D.isRectAreaLight){const L=t.get(D);L.color.copy(U).multiplyScalar(O),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=L,m++}else if(D.isPointLight){const L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){const V=D.shadow,z=e.get(D);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=D.shadow.matrix,S++}i.point[g]=L,g++}else if(D.isHemisphereLight){const L=t.get(D);L.skyColor.copy(D.color).multiplyScalar(O),L.groundColor.copy(D.groundColor).multiplyScalar(O),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const w=i.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==M||w.numPointShadows!==S||w.numSpotShadows!==_||w.numSpotMaps!==A||w.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+A-b,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,w.directionalLength=d,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=M,w.numPointShadows=S,w.numSpotShadows=_,w.numSpotMaps=A,w.numLightProbes=R,i.version=RM++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const S=l[p];if(S.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(S.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Ud(n){const t=new PM(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function DM(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ud(n),t.set(s,[a])):r>=o.length?(a=new Ud(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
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
}`;function UM(n,t,e){let i=new $u;const s=new ue,r=new ue,o=new Ye,a=new i1({depthPacking:Jg}),c=new s1,l={},u=e.maxTextureSize,h={[Qi]:Dn,[Dn]:Qi,[hn]:hn},f=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:LM,fragmentShader:IM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let p=this.type;this.render=function(b,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const x=n.getRenderTarget(),y=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(qi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==Ti&&this.type===Ti,X=p===Ti&&this.type!==Ti;for(let F=0,L=b.length;F<L;F++){const V=b[F],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const et=z.getFrameExtents();if(s.multiply(et),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,z.mapSize.y=r.y)),z.map===null||O===!0||X===!0){const tt=this.type!==Ti?{minFilter:ei,magFilter:ei}:{};z.map!==null&&z.map.dispose(),z.map=new Rs(s.x,s.y,tt),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const st=z.getViewportCount();for(let tt=0;tt<st;tt++){const ut=z.getViewport(tt);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),U.viewport(o),z.updateMatrices(V,tt),i=z.getFrustum(),_(R,w,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Ti&&M(z,w),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,y,D)};function M(b,R){const w=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Rs(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,w,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,w,d,v,null)}function S(b,R,w,x){let y=null;const D=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)y=D;else if(y=w.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=y.uuid,O=R.uuid;let X=l[U];X===void 0&&(X={},l[U]=X);let F=X[O];F===void 0&&(F=y.clone(),X[O]=F,R.addEventListener("dispose",A)),y=F}if(y.visible=R.visible,y.wireframe=R.wireframe,x===Ti?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:h[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=n.properties.get(y);U.light=w}return y}function _(b,R,w,x,y){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Ti)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const O=t.update(b),X=b.material;if(Array.isArray(X)){const F=O.groups;for(let L=0,V=F.length;L<V;L++){const z=F[L],et=X[z.materialIndex];if(et&&et.visible){const st=S(b,et,x,y);b.onBeforeShadow(n,b,R,w,O,st,z),n.renderBufferDirect(w,null,O,st,b,z),b.onAfterShadow(n,b,R,w,O,st,z)}}}else if(X.visible){const F=S(b,X,x,y);b.onBeforeShadow(n,b,R,w,O,F,null),n.renderBufferDirect(w,null,O,F,b,null),b.onAfterShadow(n,b,R,w,O,F,null)}}const U=b.children;for(let O=0,X=U.length;O<X;O++)_(U[O],R,w,x,y)}function A(b){b.target.removeEventListener("dispose",A);for(const w in l){const x=l[w],y=b.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const NM={[Rc]:Cc,[Pc]:Ic,[Dc]:Uc,[yr]:Lc,[Cc]:Rc,[Ic]:Pc,[Uc]:Dc,[Lc]:yr};function OM(n,t){function e(){let W=!1;const bt=new Ye;let Lt=null;const Gt=new Ye(0,0,0,0);return{setMask:function(Mt){Lt!==Mt&&!W&&(n.colorMask(Mt,Mt,Mt,Mt),Lt=Mt)},setLocked:function(Mt){W=Mt},setClear:function(Mt,dt,jt,E,H){H===!0&&(Mt*=E,dt*=E,jt*=E),bt.set(Mt,dt,jt,E),Gt.equals(bt)===!1&&(n.clearColor(Mt,dt,jt,E),Gt.copy(bt))},reset:function(){W=!1,Lt=null,Gt.set(-1,0,0,0)}}}function i(){let W=!1,bt=!1,Lt=null,Gt=null,Mt=null;return{setReversed:function(dt){if(bt!==dt){const jt=t.get("EXT_clip_control");dt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),bt=dt;const E=Mt;Mt=null,this.setClear(E)}},getReversed:function(){return bt},setTest:function(dt){dt?$(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(dt){Lt!==dt&&!W&&(n.depthMask(dt),Lt=dt)},setFunc:function(dt){if(bt&&(dt=NM[dt]),Gt!==dt){switch(dt){case Rc:n.depthFunc(n.NEVER);break;case Cc:n.depthFunc(n.ALWAYS);break;case Pc:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Lc:n.depthFunc(n.GEQUAL);break;case Ic:n.depthFunc(n.GREATER);break;case Uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Gt=dt}},setLocked:function(dt){W=dt},setClear:function(dt){Mt!==dt&&(bt&&(dt=1-dt),n.clearDepth(dt),Mt=dt)},reset:function(){W=!1,Lt=null,Gt=null,Mt=null,bt=!1}}}function s(){let W=!1,bt=null,Lt=null,Gt=null,Mt=null,dt=null,jt=null,E=null,H=null;return{setTest:function(I){W||(I?$(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(I){bt!==I&&!W&&(n.stencilMask(I),bt=I)},setFunc:function(I,ct,vt){(Lt!==I||Gt!==ct||Mt!==vt)&&(n.stencilFunc(I,ct,vt),Lt=I,Gt=ct,Mt=vt)},setOp:function(I,ct,vt){(dt!==I||jt!==ct||E!==vt)&&(n.stencilOp(I,ct,vt),dt=I,jt=ct,E=vt)},setLocked:function(I){W=I},setClear:function(I){H!==I&&(n.clearStencil(I),H=I)},reset:function(){W=!1,bt=null,Lt=null,Gt=null,Mt=null,dt=null,jt=null,E=null,H=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,_=null,A=null,b=null,R=new de(0,0,0),w=0,x=!1,y=null,D=null,U=null,O=null,X=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,V=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=V>=2);let et=null,st={};const tt=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),ht=new Ye().fromArray(tt),mt=new Ye().fromArray(ut);function Ot(W,bt,Lt,Gt){const Mt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(W,dt),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<Lt;jt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,Gt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(bt+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return dt}const Q={};Q[n.TEXTURE_2D]=Ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(yr),Pt(!1),Ut(Ah),$(n.CULL_FACE),_t(qi);function $(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function pt(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function It(W,bt){return h[W]!==bt?(n.bindFramebuffer(W,bt),h[W]=bt,W===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=bt),W===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function yt(W,bt){let Lt=d,Gt=!1;if(W){Lt=f.get(bt),Lt===void 0&&(Lt=[],f.set(bt,Lt));const Mt=W.textures;if(Lt.length!==Mt.length||Lt[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,jt=Mt.length;dt<jt;dt++)Lt[dt]=n.COLOR_ATTACHMENT0+dt;Lt.length=Mt.length,Gt=!0}}else Lt[0]!==n.BACK&&(Lt[0]=n.BACK,Gt=!0);Gt&&n.drawBuffers(Lt)}function Xt(W){return g!==W?(n.useProgram(W),g=W,!0):!1}const Jt={[ps]:n.FUNC_ADD,[Eg]:n.FUNC_SUBTRACT,[Tg]:n.FUNC_REVERSE_SUBTRACT};Jt[wg]=n.MIN,Jt[Ag]=n.MAX;const N={[Rg]:n.ZERO,[Cg]:n.ONE,[Pg]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[Og]:n.SRC_ALPHA_SATURATE,[Ug]:n.DST_COLOR,[Lg]:n.DST_ALPHA,[Dg]:n.ONE_MINUS_SRC_COLOR,[Ac]:n.ONE_MINUS_SRC_ALPHA,[Ng]:n.ONE_MINUS_DST_COLOR,[Ig]:n.ONE_MINUS_DST_ALPHA,[Fg]:n.CONSTANT_COLOR,[kg]:n.ONE_MINUS_CONSTANT_COLOR,[Bg]:n.CONSTANT_ALPHA,[zg]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(W,bt,Lt,Gt,Mt,dt,jt,E,H,I){if(W===qi){v===!0&&(pt(n.BLEND),v=!1);return}if(v===!1&&($(n.BLEND),v=!0),W!==bg){if(W!==m||I!==x){if((p!==ps||_!==ps)&&(n.blendEquation(n.FUNC_ADD),p=ps,_=ps),I)switch(W){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rh:n.blendFunc(n.ONE,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ch:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,S=null,A=null,b=null,R.set(0,0,0),w=0,m=W,x=I}return}Mt=Mt||bt,dt=dt||Lt,jt=jt||Gt,(bt!==p||Mt!==_)&&(n.blendEquationSeparate(Jt[bt],Jt[Mt]),p=bt,_=Mt),(Lt!==M||Gt!==S||dt!==A||jt!==b)&&(n.blendFuncSeparate(N[Lt],N[Gt],N[dt],N[jt]),M=Lt,S=Gt,A=dt,b=jt),(E.equals(R)===!1||H!==w)&&(n.blendColor(E.r,E.g,E.b,H),R.copy(E),w=H),m=W,x=!1}function St(W,bt){W.side===hn?pt(n.CULL_FACE):$(n.CULL_FACE);let Lt=W.side===Dn;bt&&(Lt=!Lt),Pt(Lt),W.blending===ur&&W.transparent===!1?_t(qi):_t(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const Gt=W.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Dt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(W){y!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),y=W)}function Ut(W){W!==Mg?($(n.CULL_FACE),W!==D&&(W===Ah?n.cullFace(n.BACK):W===yg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),D=W}function Zt(W){W!==U&&(L&&n.lineWidth(W),U=W)}function Dt(W,bt,Lt){W?($(n.POLYGON_OFFSET_FILL),(O!==bt||X!==Lt)&&(n.polygonOffset(bt,Lt),O=bt,X=Lt)):pt(n.POLYGON_OFFSET_FILL)}function j(W){W?$(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function ft(W){W===void 0&&(W=n.TEXTURE0+F-1),et!==W&&(n.activeTexture(W),et=W)}function gt(W,bt,Lt){Lt===void 0&&(et===null?Lt=n.TEXTURE0+F-1:Lt=et);let Gt=st[Lt];Gt===void 0&&(Gt={type:void 0,texture:void 0},st[Lt]=Gt),(Gt.type!==W||Gt.texture!==bt)&&(et!==Lt&&(n.activeTexture(Lt),et=Lt),n.bindTexture(W,bt||Q[W]),Gt.type=W,Gt.texture=bt)}function P(){const W=st[et];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function At(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Nt(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(W){ht.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),ht.copy(W))}function ne(W){mt.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),mt.copy(W))}function qt(W,bt){let Lt=l.get(bt);Lt===void 0&&(Lt=new WeakMap,l.set(bt,Lt));let Gt=Lt.get(W);Gt===void 0&&(Gt=n.getUniformBlockIndex(bt,W.name),Lt.set(W,Gt))}function kt(W,bt){const Gt=l.get(bt).get(W);c.get(bt)!==Gt&&(n.uniformBlockBinding(bt,Gt,W.__bindingPointIndex),c.set(bt,Gt))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},et=null,st={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,_=null,A=null,b=null,R=new de(0,0,0),w=0,x=!1,y=null,D=null,U=null,O=null,X=null,ht.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:pt,bindFramebuffer:It,drawBuffers:yt,useProgram:Xt,setBlending:_t,setMaterial:St,setFlipSided:Pt,setCullFace:Ut,setLineWidth:Zt,setPolygonOffset:Dt,setScissorTest:j,activeTexture:ft,bindTexture:gt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Nt,texImage3D:xt,updateUBOMapping:qt,uniformBlockBinding:kt,texStorage2D:at,texStorage3D:At,texSubImage2D:J,texSubImage3D:lt,compressedTexSubImage2D:rt,compressedTexSubImage3D:zt,scissor:Ft,viewport:ne,reset:fe}}function FM(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):za("canvas")}function v(P,T,G){let J=1;const lt=gt(P);if((lt.width>G||lt.height>G)&&(J=G/Math.max(lt.width,lt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const rt=Math.floor(J*lt.width),zt=Math.floor(J*lt.height);h===void 0&&(h=g(rt,zt));const at=T?g(rt,zt):h;return at.width=rt,at.height=zt,at.getContext("2d").drawImage(P,0,0,rt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+rt+"x"+zt+")."),at}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,T,G,J,lt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let rt=T;if(T===n.RED&&(G===n.FLOAT&&(rt=n.R32F),G===n.HALF_FLOAT&&(rt=n.R16F),G===n.UNSIGNED_BYTE&&(rt=n.R8)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.R8UI),G===n.UNSIGNED_SHORT&&(rt=n.R16UI),G===n.UNSIGNED_INT&&(rt=n.R32UI),G===n.BYTE&&(rt=n.R8I),G===n.SHORT&&(rt=n.R16I),G===n.INT&&(rt=n.R32I)),T===n.RG&&(G===n.FLOAT&&(rt=n.RG32F),G===n.HALF_FLOAT&&(rt=n.RG16F),G===n.UNSIGNED_BYTE&&(rt=n.RG8)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.RG8UI),G===n.UNSIGNED_SHORT&&(rt=n.RG16UI),G===n.UNSIGNED_INT&&(rt=n.RG32UI),G===n.BYTE&&(rt=n.RG8I),G===n.SHORT&&(rt=n.RG16I),G===n.INT&&(rt=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),G===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),G===n.UNSIGNED_INT&&(rt=n.RGB32UI),G===n.BYTE&&(rt=n.RGB8I),G===n.SHORT&&(rt=n.RGB16I),G===n.INT&&(rt=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),G===n.UNSIGNED_INT&&(rt=n.RGBA32UI),G===n.BYTE&&(rt=n.RGBA8I),G===n.SHORT&&(rt=n.RGBA16I),G===n.INT&&(rt=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),T===n.RGBA){const zt=lt?Fa:Ee.getTransfer(J);G===n.FLOAT&&(rt=n.RGBA32F),G===n.HALF_FLOAT&&(rt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(rt=zt===Re?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(P,T){let G;return P?T===null||T===As||T===ho?G=n.DEPTH24_STENCIL8:T===Pi?G=n.DEPTH32F_STENCIL8:T===uo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===As||T===ho?G=n.DEPTH_COMPONENT24:T===Pi?G=n.DEPTH_COMPONENT32F:T===uo&&(G=n.DEPTH_COMPONENT16),G}function A(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ei&&P.minFilter!==ci?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){const T=P.target;T.removeEventListener("dispose",b),w(T),T.isVideoTexture&&u.delete(T)}function R(P){const T=P.target;T.removeEventListener("dispose",R),y(T)}function w(P){const T=i.get(P);if(T.__webglInit===void 0)return;const G=P.source,J=f.get(G);if(J){const lt=J[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&x(P),Object.keys(J).length===0&&f.delete(G)}i.remove(P)}function x(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const G=P.source,J=f.get(G);delete J[T.__cacheKey],o.memory.textures--}function y(P){const T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let lt=0;lt<T.__webglFramebuffer[J].length;lt++)n.deleteFramebuffer(T.__webglFramebuffer[J][lt]);else n.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)n.deleteFramebuffer(T.__webglFramebuffer[J]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=P.textures;for(let J=0,lt=G.length;J<lt;J++){const rt=i.get(G[J]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(G[J])}i.remove(P)}let D=0;function U(){D=0}function O(){const P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function X(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function F(P,T){const G=i.get(P);if(P.isVideoTexture&&j(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function L(P,T){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Q(G,P,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function V(P,T){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Q(G,P,T);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function z(P,T){const G=i.get(P);if(P.version>0&&G.__version!==P.version){$(G,P,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}const et={[Fc]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[kc]:n.MIRRORED_REPEAT},st={[ei]:n.NEAREST,[Kg]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},tt={[t0]:n.NEVER,[o0]:n.ALWAYS,[e0]:n.LESS,[Jf]:n.LEQUAL,[n0]:n.EQUAL,[r0]:n.GEQUAL,[i0]:n.GREATER,[s0]:n.NOTEQUAL};function ut(P,T){if(T.type===Pi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ci||T.magFilter===Tl||T.magFilter===Uo||T.magFilter===xs||T.minFilter===ci||T.minFilter===Tl||T.minFilter===Uo||T.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,et[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,et[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,et[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,st[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,st[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,tt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ei||T.minFilter!==Uo&&T.minFilter!==xs||T.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ht(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));const J=T.source;let lt=f.get(J);lt===void 0&&(lt={},f.set(J,lt));const rt=X(T);if(rt!==P.__cacheKey){lt[rt]===void 0&&(lt[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),lt[rt].usedTimes++;const zt=lt[P.__cacheKey];zt!==void 0&&(lt[P.__cacheKey].usedTimes--,zt.usedTimes===0&&x(T)),P.__cacheKey=rt,P.__webglTexture=lt[rt].texture}return G}function mt(P,T,G){return Math.floor(Math.floor(P/G)/T)}function Ot(P,T,G,J){const rt=P.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,J,T.data);else{rt.sort((xt,Ft)=>xt.start-Ft.start);let zt=0;for(let xt=1;xt<rt.length;xt++){const Ft=rt[zt],ne=rt[xt],qt=Ft.start+Ft.count,kt=mt(ne.start,T.width,4),fe=mt(Ft.start,T.width,4);ne.start<=qt+1&&kt===fe&&mt(ne.start+ne.count-1,T.width,4)===kt?Ft.count=Math.max(Ft.count,ne.start+ne.count-Ft.start):(++zt,rt[zt]=ne)}rt.length=zt+1;const at=n.getParameter(n.UNPACK_ROW_LENGTH),At=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let xt=0,Ft=rt.length;xt<Ft;xt++){const ne=rt[xt],qt=Math.floor(ne.start/4),kt=Math.ceil(ne.count/4),fe=qt%T.width,W=Math.floor(qt/T.width),bt=kt,Lt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,fe,W,bt,Lt,G,J,T.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,at),n.pixelStorei(n.UNPACK_SKIP_PIXELS,At),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function Q(P,T,G){let J=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=n.TEXTURE_3D);const lt=ht(P,T),rt=T.source;e.bindTexture(J,P.__webglTexture,n.TEXTURE0+G);const zt=i.get(rt);if(rt.version!==zt.__version||lt===!0){e.activeTexture(n.TEXTURE0+G);const at=Ee.getPrimaries(Ee.workingColorSpace),At=T.colorSpace===Wi?null:Ee.getPrimaries(T.colorSpace),Nt=T.colorSpace===Wi||at===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let xt=v(T.image,!1,s.maxTextureSize);xt=ft(T,xt);const Ft=r.convert(T.format,T.colorSpace),ne=r.convert(T.type);let qt=S(T.internalFormat,Ft,ne,T.colorSpace,T.isVideoTexture);ut(J,T);let kt;const fe=T.mipmaps,W=T.isVideoTexture!==!0,bt=zt.__version===void 0||lt===!0,Lt=rt.dataReady,Gt=A(T,xt);if(T.isDepthTexture)qt=_(T.format===po,T.type),bt&&(W?e.texStorage2D(n.TEXTURE_2D,1,qt,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,qt,xt.width,xt.height,0,Ft,ne,null));else if(T.isDataTexture)if(fe.length>0){W&&bt&&e.texStorage2D(n.TEXTURE_2D,Gt,qt,fe[0].width,fe[0].height);for(let Mt=0,dt=fe.length;Mt<dt;Mt++)kt=fe[Mt],W?Lt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,kt.width,kt.height,Ft,ne,kt.data):e.texImage2D(n.TEXTURE_2D,Mt,qt,kt.width,kt.height,0,Ft,ne,kt.data);T.generateMipmaps=!1}else W?(bt&&e.texStorage2D(n.TEXTURE_2D,Gt,qt,xt.width,xt.height),Lt&&Ot(T,xt,Ft,ne)):e.texImage2D(n.TEXTURE_2D,0,qt,xt.width,xt.height,0,Ft,ne,xt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){W&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,qt,fe[0].width,fe[0].height,xt.depth);for(let Mt=0,dt=fe.length;Mt<dt;Mt++)if(kt=fe[Mt],T.format!==ti)if(Ft!==null)if(W){if(Lt)if(T.layerUpdates.size>0){const jt=ud(kt.width,kt.height,T.format,T.type);for(const E of T.layerUpdates){const H=kt.data.subarray(E*jt/kt.data.BYTES_PER_ELEMENT,(E+1)*jt/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,E,kt.width,kt.height,1,Ft,H)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,kt.width,kt.height,xt.depth,Ft,kt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,qt,kt.width,kt.height,xt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,kt.width,kt.height,xt.depth,Ft,ne,kt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,qt,kt.width,kt.height,xt.depth,0,Ft,ne,kt.data)}else{W&&bt&&e.texStorage2D(n.TEXTURE_2D,Gt,qt,fe[0].width,fe[0].height);for(let Mt=0,dt=fe.length;Mt<dt;Mt++)kt=fe[Mt],T.format!==ti?Ft!==null?W?Lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,kt.width,kt.height,Ft,kt.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,qt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Lt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,kt.width,kt.height,Ft,ne,kt.data):e.texImage2D(n.TEXTURE_2D,Mt,qt,kt.width,kt.height,0,Ft,ne,kt.data)}else if(T.isDataArrayTexture)if(W){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,qt,xt.width,xt.height,xt.depth),Lt)if(T.layerUpdates.size>0){const Mt=ud(xt.width,xt.height,T.format,T.type);for(const dt of T.layerUpdates){const jt=xt.data.subarray(dt*Mt/xt.data.BYTES_PER_ELEMENT,(dt+1)*Mt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,xt.width,xt.height,1,Ft,ne,jt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ft,ne,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,qt,xt.width,xt.height,xt.depth,0,Ft,ne,xt.data);else if(T.isData3DTexture)W?(bt&&e.texStorage3D(n.TEXTURE_3D,Gt,qt,xt.width,xt.height,xt.depth),Lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ft,ne,xt.data)):e.texImage3D(n.TEXTURE_3D,0,qt,xt.width,xt.height,xt.depth,0,Ft,ne,xt.data);else if(T.isFramebufferTexture){if(bt)if(W)e.texStorage2D(n.TEXTURE_2D,Gt,qt,xt.width,xt.height);else{let Mt=xt.width,dt=xt.height;for(let jt=0;jt<Gt;jt++)e.texImage2D(n.TEXTURE_2D,jt,qt,Mt,dt,0,Ft,ne,null),Mt>>=1,dt>>=1}}else if(fe.length>0){if(W&&bt){const Mt=gt(fe[0]);e.texStorage2D(n.TEXTURE_2D,Gt,qt,Mt.width,Mt.height)}for(let Mt=0,dt=fe.length;Mt<dt;Mt++)kt=fe[Mt],W?Lt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ft,ne,kt):e.texImage2D(n.TEXTURE_2D,Mt,qt,Ft,ne,kt);T.generateMipmaps=!1}else if(W){if(bt){const Mt=gt(xt);e.texStorage2D(n.TEXTURE_2D,Gt,qt,Mt.width,Mt.height)}Lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ft,ne,xt)}else e.texImage2D(n.TEXTURE_2D,0,qt,Ft,ne,xt);m(T)&&p(J),zt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function $(P,T,G){if(T.image.length!==6)return;const J=ht(P,T),lt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);const rt=i.get(lt);if(lt.version!==rt.__version||J===!0){e.activeTexture(n.TEXTURE0+G);const zt=Ee.getPrimaries(Ee.workingColorSpace),at=T.colorSpace===Wi?null:Ee.getPrimaries(T.colorSpace),At=T.colorSpace===Wi||zt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,xt=T.image[0]&&T.image[0].isDataTexture,Ft=[];for(let dt=0;dt<6;dt++)!Nt&&!xt?Ft[dt]=v(T.image[dt],!0,s.maxCubemapSize):Ft[dt]=xt?T.image[dt].image:T.image[dt],Ft[dt]=ft(T,Ft[dt]);const ne=Ft[0],qt=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),fe=S(T.internalFormat,qt,kt,T.colorSpace),W=T.isVideoTexture!==!0,bt=rt.__version===void 0||J===!0,Lt=lt.dataReady;let Gt=A(T,ne);ut(n.TEXTURE_CUBE_MAP,T);let Mt;if(Nt){W&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,fe,ne.width,ne.height);for(let dt=0;dt<6;dt++){Mt=Ft[dt].mipmaps;for(let jt=0;jt<Mt.length;jt++){const E=Mt[jt];T.format!==ti?qt!==null?W?Lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,jt,0,0,E.width,E.height,qt,E.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,jt,fe,E.width,E.height,0,E.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,jt,0,0,E.width,E.height,qt,kt,E.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,jt,fe,E.width,E.height,0,qt,kt,E.data)}}}else{if(Mt=T.mipmaps,W&&bt){Mt.length>0&&Gt++;const dt=gt(Ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,fe,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(xt){W?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ft[dt].width,Ft[dt].height,qt,kt,Ft[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,fe,Ft[dt].width,Ft[dt].height,0,qt,kt,Ft[dt].data);for(let jt=0;jt<Mt.length;jt++){const H=Mt[jt].image[dt].image;W?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,jt+1,0,0,H.width,H.height,qt,kt,H.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,jt+1,fe,H.width,H.height,0,qt,kt,H.data)}}else{W?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,qt,kt,Ft[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,fe,qt,kt,Ft[dt]);for(let jt=0;jt<Mt.length;jt++){const E=Mt[jt];W?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,jt+1,0,0,qt,kt,E.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,jt+1,fe,qt,kt,E.image[dt])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),rt.__version=lt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pt(P,T,G,J,lt,rt){const zt=r.convert(G.format,G.colorSpace),at=r.convert(G.type),At=S(G.internalFormat,zt,at,G.colorSpace),Nt=i.get(T),xt=i.get(G);if(xt.__renderTarget=T,!Nt.__hasExternalTextures){const Ft=Math.max(1,T.width>>rt),ne=Math.max(1,T.height>>rt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,rt,At,Ft,ne,T.depth,0,zt,at,null):e.texImage2D(lt,rt,At,Ft,ne,0,zt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,lt,xt.__webglTexture,0,Zt(T)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,lt,xt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(P,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const J=T.depthTexture,lt=J&&J.isDepthTexture?J.type:null,rt=_(T.stencilBuffer,lt),zt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Zt(T);Dt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,rt,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,rt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,rt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,P)}else{const J=T.textures;for(let lt=0;lt<J.length;lt++){const rt=J[lt],zt=r.convert(rt.format,rt.colorSpace),at=r.convert(rt.type),At=S(rt.internalFormat,zt,at,rt.colorSpace),Nt=Zt(T);G&&Dt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,At,T.width,T.height):Dt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,At,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,At,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const lt=J.__webglTexture,rt=Zt(T);if(T.depthTexture.format===fo)Dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(T.depthTexture.format===po)Dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Xt(P){const T=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",lt)};J.addEventListener("dispose",lt),T.__depthDisposeCallback=lt}T.__boundDepthTexture=J}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const J=P.texture.mipmaps;J&&J.length>0?yt(T.__webglFramebuffer[0],P):yt(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=n.createRenderbuffer(),It(T.__webglDepthbuffer[J],P,!1);else{const lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=T.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,rt)}}else{const J=P.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),It(T.__webglDepthbuffer,P,!1);else{const lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(P,T,G){const J=i.get(P);T!==void 0&&pt(J.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Xt(P)}function N(P){const T=P.texture,G=i.get(P),J=i.get(T);P.addEventListener("dispose",R);const lt=P.textures,rt=P.isWebGLCubeRenderTarget===!0,zt=lt.length>1;if(zt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=T.version,o.memory.textures++),rt){G.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[at]=[];for(let At=0;At<T.mipmaps.length;At++)G.__webglFramebuffer[at][At]=n.createFramebuffer()}else G.__webglFramebuffer[at]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)G.__webglFramebuffer[at]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(zt)for(let at=0,At=lt.length;at<At;at++){const Nt=i.get(lt[at]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Dt(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let at=0;at<lt.length;at++){const At=lt[at];G.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[at]);const Nt=r.convert(At.format,At.colorSpace),xt=r.convert(At.type),Ft=S(At.internalFormat,Nt,xt,At.colorSpace,P.isXRRenderTarget===!0),ne=Zt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Ft,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,G.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),It(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ut(n.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)pt(G.__webglFramebuffer[at][At],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,At);else pt(G.__webglFramebuffer[at],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let at=0,At=lt.length;at<At;at++){const Nt=lt[at],xt=i.get(Nt);let Ft=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ft=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ft,xt.__webglTexture),ut(Ft,Nt),pt(G.__webglFramebuffer,P,Nt,n.COLOR_ATTACHMENT0+at,Ft,0),m(Nt)&&p(Ft)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,J.__webglTexture),ut(at,T),T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)pt(G.__webglFramebuffer[At],P,T,n.COLOR_ATTACHMENT0,at,At);else pt(G.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,at,0);m(T)&&p(at),e.unbindTexture()}P.depthBuffer&&Xt(P)}function _t(P){const T=P.textures;for(let G=0,J=T.length;G<J;G++){const lt=T[G];if(m(lt)){const rt=M(P),zt=i.get(lt).__webglTexture;e.bindTexture(rt,zt),p(rt),e.unbindTexture()}}}const St=[],Pt=[];function Ut(P){if(P.samples>0){if(Dt(P)===!1){const T=P.textures,G=P.width,J=P.height;let lt=n.COLOR_BUFFER_BIT;const rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(P),at=T.length>1;if(at)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const At=P.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);const xt=i.get(T[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xt,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,lt,n.NEAREST),c===!0&&(St.length=0,Pt.length=0,St.push(n.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(St.push(rt),Pt.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);const xt=i.get(T[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Zt(P){return Math.min(s.maxSamples,P.samples)}function Dt(P){const T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function j(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ft(P,T){const G=P.colorSpace,J=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Er&&G!==Wi&&(Ee.getTransfer(G)===Re?(J!==ti||lt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=L,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=Jt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Dt}function kM(n,t){function e(i,s=Wi){let r;const o=Ee.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gf)return n.BYTE;if(i===Wf)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===ku)return n.INT;if(i===As)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===To)return n.HALF_FLOAT;if(i===$f)return n.ALPHA;if(i===qf)return n.RGB;if(i===ti)return n.RGBA;if(i===fo)return n.DEPTH_COMPONENT;if(i===po)return n.DEPTH_STENCIL;if(i===Yf)return n.RED;if(i===Hu)return n.RED_INTEGER;if(i===Kf)return n.RG;if(i===Vu)return n.RG_INTEGER;if(i===Gu)return n.RGBA_INTEGER;if(i===xa||i===va||i===Ma||i===ya)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bc||i===zc||i===Hc||i===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Wc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xc||i===$c||i===qc||i===Yc||i===Kc||i===Zc||i===Jc||i===Qc||i===tu||i===eu||i===nu||i===iu||i===su||i===ru)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$c)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===iu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===su)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ru)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ou||i===au||i===lu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ou)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cu||i===uu||i===hu||i===du)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`;class HM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new cp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new pi({vertexShader:BM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new Co(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class VM extends Ds{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new HM,p={},M=e.getContextAttributes();let S=null,_=null;const A=[],b=[],R=new ue;let w=null;const x=new Zn;x.viewport=new Ye;const y=new Zn;y.viewport=new Ye;const D=[x,y],U=new a1;let O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let $=A[Q];return $===void 0&&($=new Xl,A[Q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Q){let $=A[Q];return $===void 0&&($=new Xl,A[Q]=$),$.getGripSpace()},this.getHand=function(Q){let $=A[Q];return $===void 0&&($=new Xl,A[Q]=$),$.getHandSpace()};function F(Q){const $=b.indexOf(Q.inputSource);if($===-1)return;const pt=A[$];pt!==void 0&&(pt.update(Q.inputSource,Q.frame,l||o),pt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function L(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let Q=0;Q<A.length;Q++){const $=b[Q];$!==null&&(b[Q]=null,A[Q].disconnect($))}O=null,X=null,m.reset();for(const Q in p)delete p[Q];t.setRenderTarget(S),d=null,f=null,h=null,s=null,_=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,It=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=M.stencil?po:fo,It=M.stencil?ho:As);const Xt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Rs(f.textureWidth,f.textureHeight,{format:ti,type:di,depthTexture:new lp(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Rs(d.framebufferWidth,d.framebufferHeight,{format:ti,type:di,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Q){for(let $=0;$<Q.removed.length;$++){const pt=Q.removed[$],It=b.indexOf(pt);It>=0&&(b[It]=null,A[It].disconnect(pt))}for(let $=0;$<Q.added.length;$++){const pt=Q.added[$];let It=b.indexOf(pt);if(It===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=b.length){b.push(pt),It=Xt;break}else if(b[Xt]===null){b[Xt]=pt,It=Xt;break}if(It===-1)break}const yt=A[It];yt&&yt.connect(pt)}}const z=new q,et=new q;function st(Q,$,pt){z.setFromMatrixPosition($.matrixWorld),et.setFromMatrixPosition(pt.matrixWorld);const It=z.distanceTo(et),yt=$.projectionMatrix.elements,Xt=pt.projectionMatrix.elements,Jt=yt[14]/(yt[10]-1),N=yt[14]/(yt[10]+1),_t=(yt[9]+1)/yt[5],St=(yt[9]-1)/yt[5],Pt=(yt[8]-1)/yt[0],Ut=(Xt[8]+1)/Xt[0],Zt=Jt*Pt,Dt=Jt*Ut,j=It/(-Pt+Ut),ft=j*-Pt;if($.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ft),Q.translateZ(j),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),yt[10]===-1)Q.projectionMatrix.copy($.projectionMatrix),Q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const gt=Jt+j,P=N+j,T=Zt-ft,G=Dt+(It-ft),J=_t*N/P*gt,lt=St*N/P*gt;Q.projectionMatrix.makePerspective(T,G,J,lt,gt,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function tt(Q,$){$===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices($.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let $=Q.near,pt=Q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),U.near=y.near=x.near=$,U.far=y.far=x.far=pt,(O!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,X=U.far),U.layers.mask=Q.layers.mask|6,x.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;const It=Q.parent,yt=U.cameras;tt(U,It);for(let Xt=0;Xt<yt.length;Xt++)tt(yt[Xt],It);yt.length===2?st(U,x,y):U.projectionMatrix.copy(x.projectionMatrix),ut(Q,U,It)};function ut(Q,$,pt){pt===null?Q.matrix.copy($.matrixWorld):(Q.matrix.copy(pt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply($.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy($.projectionMatrix),Q.projectionMatrixInverse.copy($.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=mo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Q){return p[Q]};let ht=null;function mt(Q,$){if(u=$.getViewerPose(l||o),g=$,u!==null){const pt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let It=!1;pt.length!==U.cameras.length&&(U.cameras.length=0,It=!0);for(let N=0;N<pt.length;N++){const _t=pt[N];let St=null;if(d!==null)St=d.getViewport(_t);else{const Ut=h.getViewSubImage(f,_t);St=Ut.viewport,N===0&&(t.setRenderTargetTextures(_,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(_))}let Pt=D[N];Pt===void 0&&(Pt=new Zn,Pt.layers.enable(N),Pt.viewport=new Ye,D[N]=Pt),Pt.matrix.fromArray(_t.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(_t.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(St.x,St.y,St.width,St.height),N===0&&(U.matrix.copy(Pt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),It===!0&&U.cameras.push(Pt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const N=h.getDepthInformation(pt[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<pt.length;N++){const _t=pt[N].camera;if(_t){let St=p[_t];St||(St=new cp,p[_t]=St);const Pt=h.getCameraImage(_t);St.sourceTexture=Pt}}}}for(let pt=0;pt<A.length;pt++){const It=b[pt],yt=A[pt];It!==null&&yt!==void 0&&yt.update(It,$,l||o)}ht&&ht(Q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const Ot=new hp;Ot.setAnimationLoop(mt),this.setAnimationLoop=function(Q){ht=Q},this.dispose=function(){}}}const cs=new fi,GM=new ke;function WM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,sp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,_=M.envMapRotation;S&&(m.envMap.value=S,cs.copy(_),cs.x*=-1,cs.y*=-1,cs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(cs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const _=S.program;i.uniformBlockBinding(M,_)}function l(M,S){let _=s[M.id];_===void 0&&(g(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",m));const A=S.program;i.updateUBOMapping(M,A);const b=t.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function u(M){const S=h();M.__bindingPointIndex=S;const _=n.createBuffer(),A=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=s[M.id],_=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,R=_.length;b<R;b++){const w=Array.isArray(_[b])?_[b]:[_[b]];for(let x=0,y=w.length;x<y;x++){const D=w[x];if(d(D,b,x,A)===!0){const U=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let F=0;F<O.length;F++){const L=O[F],V=v(L);typeof L=="number"||typeof L=="boolean"?(D.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,U+X,D.__data)):L.isMatrix3?(D.__data[0]=L.elements[0],D.__data[1]=L.elements[1],D.__data[2]=L.elements[2],D.__data[3]=0,D.__data[4]=L.elements[3],D.__data[5]=L.elements[4],D.__data[6]=L.elements[5],D.__data[7]=0,D.__data[8]=L.elements[6],D.__data[9]=L.elements[7],D.__data[10]=L.elements[8],D.__data[11]=0):(L.toArray(D.__data,X),X+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,S,_,A){const b=M.value,R=S+"_"+_;if(A[R]===void 0)return typeof b=="number"||typeof b=="boolean"?A[R]=b:A[R]=b.clone(),!0;{const w=A[R];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return A[R]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(M){const S=M.uniforms;let _=0;const A=16;for(let R=0,w=S.length;R<w;R++){const x=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,D=x.length;y<D;y++){const U=x[y],O=Array.isArray(U.value)?U.value:[U.value];for(let X=0,F=O.length;X<F;X++){const L=O[X],V=v(L),z=_%A,et=z%V.boundary,st=z+et;_+=et,st!==0&&A-st<V.storage&&(_+=A-st),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=V.storage}}}const b=_%A;return b>0&&(_+=A-b),M.__size=_,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class gp{constructor(t={}){const{canvas:e=b0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=Gn;let b=0,R=0,w=null,x=-1,y=null;const D=new Ye,U=new Ye;let O=null;const X=new de(0);let F=0,L=e.width,V=e.height,z=1,et=null,st=null;const tt=new Ye(0,0,L,V),ut=new Ye(0,0,L,V);let ht=!1;const mt=new $u;let Ot=!1,Q=!1;const $=new ke,pt=new q,It=new Ye,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Jt(){return w===null?z:1}let N=i;function _t(C,K){return e.getContext(C,K)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fu}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),N===null){const K="webgl2";if(N=_t(K,C),N===null)throw _t(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let St,Pt,Ut,Zt,Dt,j,ft,gt,P,T,G,J,lt,rt,zt,at,At,Nt,xt,Ft,ne,qt,kt,fe;function W(){St=new nv(N),St.init(),qt=new kM(N,St),Pt=new Yx(N,St,t,qt),Ut=new OM(N,St),Pt.reversedDepthBuffer&&f&&Ut.buffers.depth.setReversed(!0),Zt=new rv(N),Dt=new bM,j=new FM(N,St,Ut,Dt,Pt,qt,Zt),ft=new Zx(_),gt=new ev(_),P=new h1(N),kt=new $x(N,P),T=new iv(N,P,Zt,kt),G=new av(N,T,P,Zt),xt=new ov(N,Pt,j),at=new Kx(Dt),J=new SM(_,ft,gt,St,Pt,kt,at),lt=new WM(_,Dt),rt=new TM,zt=new DM(St),Nt=new Xx(_,ft,gt,Ut,G,d,c),At=new UM(_,G,Pt),fe=new jM(N,Zt,Pt,Ut),Ft=new qx(N,St,Zt),ne=new sv(N,St,Zt),Zt.programs=J.programs,_.capabilities=Pt,_.extensions=St,_.properties=Dt,_.renderLists=rt,_.shadowMap=At,_.state=Ut,_.info=Zt}W();const bt=new VM(_,N);this.xr=bt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=St.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=St.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(L,V,!1))},this.getSize=function(C){return C.set(L,V)},this.setSize=function(C,K,it=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=C,V=K,e.width=Math.floor(C*z),e.height=Math.floor(K*z),it===!0&&(e.style.width=C+"px",e.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(L*z,V*z).floor()},this.setDrawingBufferSize=function(C,K,it){L=C,V=K,z=it,e.width=Math.floor(C*it),e.height=Math.floor(K*it),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(tt)},this.setViewport=function(C,K,it,ot){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,K,it,ot),Ut.viewport(D.copy(tt).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,K,it,ot){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,K,it,ot),Ut.scissor(U.copy(ut).multiplyScalar(z).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(C){Ut.setScissorTest(ht=C)},this.setOpaqueSort=function(C){et=C},this.setTransparentSort=function(C){st=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,it=!0){let ot=0;if(C){let Z=!1;if(w!==null){const wt=w.texture.format;Z=wt===Gu||wt===Vu||wt===Hu}if(Z){const wt=w.texture.type,Ht=wt===di||wt===As||wt===uo||wt===ho||wt===Bu||wt===zu,$t=Nt.getClearColor(),Wt=Nt.getClearAlpha(),oe=$t.r,ce=$t.g,te=$t.b;Ht?(g[0]=oe,g[1]=ce,g[2]=te,g[3]=Wt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=oe,v[1]=ce,v[2]=te,v[3]=Wt,N.clearBufferiv(N.COLOR,0,v))}else ot|=N.COLOR_BUFFER_BIT}K&&(ot|=N.DEPTH_BUFFER_BIT),it&&(ot|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Nt.dispose(),rt.dispose(),zt.dispose(),Dt.dispose(),ft.dispose(),gt.dispose(),G.dispose(),kt.dispose(),fe.dispose(),J.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",vt),bt.removeEventListener("sessionend",Rt),Yt.stop()};function Lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=Zt.autoReset,K=At.enabled,it=At.autoUpdate,ot=At.needsUpdate,Z=At.type;W(),Zt.autoReset=C,At.enabled=K,At.autoUpdate=it,At.needsUpdate=ot,At.type=Z}function Mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function dt(C){const K=C.target;K.removeEventListener("dispose",dt),jt(K)}function jt(C){E(C),Dt.remove(C)}function E(C){const K=Dt.get(C).programs;K!==void 0&&(K.forEach(function(it){J.releaseProgram(it)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,it,ot,Z,wt){K===null&&(K=yt);const Ht=Z.isMesh&&Z.matrixWorld.determinant()<0,$t=Vt(C,K,it,ot,Z);Ut.setMaterial(ot,Ht);let Wt=it.index,oe=1;if(ot.wireframe===!0){if(Wt=T.getWireframeAttribute(it),Wt===void 0)return;oe=2}const ce=it.drawRange,te=it.attributes.position;let ve=ce.start*oe,Ae=(ce.start+ce.count)*oe;wt!==null&&(ve=Math.max(ve,wt.start*oe),Ae=Math.min(Ae,(wt.start+wt.count)*oe)),Wt!==null?(ve=Math.max(ve,0),Ae=Math.min(Ae,Wt.count)):te!=null&&(ve=Math.max(ve,0),Ae=Math.min(Ae,te.count));const $e=Ae-ve;if($e<0||$e===1/0)return;kt.setup(Z,ot,$t,it,Wt);let Fe,Pe=Ft;if(Wt!==null&&(Fe=P.get(Wt),Pe=ne,Pe.setIndex(Fe)),Z.isMesh)ot.wireframe===!0?(Ut.setLineWidth(ot.wireframeLinewidth*Jt()),Pe.setMode(N.LINES)):Pe.setMode(N.TRIANGLES);else if(Z.isLine){let se=ot.linewidth;se===void 0&&(se=1),Ut.setLineWidth(se*Jt()),Z.isLineSegments?Pe.setMode(N.LINES):Z.isLineLoop?Pe.setMode(N.LINE_LOOP):Pe.setMode(N.LINE_STRIP)}else Z.isPoints?Pe.setMode(N.POINTS):Z.isSprite&&Pe.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)go("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const se=Z._multiDrawStarts,Ge=Z._multiDrawCounts,be=Z._multiDrawCount,Un=Wt?P.get(Wt).bytesPerElement:1,Us=Dt.get(ot).currentProgram.getUniforms();for(let Nn=0;Nn<be;Nn++)Us.setValue(N,"_gl_DrawID",Nn),Pe.render(se[Nn]/Un,Ge[Nn])}else if(Z.isInstancedMesh)Pe.renderInstances(ve,$e,Z.count);else if(it.isInstancedBufferGeometry){const se=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ge=Math.min(it.instanceCount,se);Pe.renderInstances(ve,$e,Ge)}else Pe.render(ve,$e)};function H(C,K,it){C.transparent===!0&&C.side===hn&&C.forceSinglePass===!1?(C.side=Dn,C.needsUpdate=!0,Ct(C,K,it),C.side=Qi,C.needsUpdate=!0,Ct(C,K,it),C.side=hn):Ct(C,K,it)}this.compile=function(C,K,it=null){it===null&&(it=C),p=zt.get(it),p.init(K),S.push(p),it.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),C!==it&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const ot=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const wt=Z.material;if(wt)if(Array.isArray(wt))for(let Ht=0;Ht<wt.length;Ht++){const $t=wt[Ht];H($t,it,Z),ot.add($t)}else H(wt,it,Z),ot.add(wt)}),p=S.pop(),ot},this.compileAsync=function(C,K,it=null){const ot=this.compile(C,K,it);return new Promise(Z=>{function wt(){if(ot.forEach(function(Ht){Dt.get(Ht).currentProgram.isReady()&&ot.delete(Ht)}),ot.size===0){Z(C);return}setTimeout(wt,10)}St.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let I=null;function ct(C){I&&I(C)}function vt(){Yt.stop()}function Rt(){Yt.start()}const Yt=new hp;Yt.setAnimationLoop(ct),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(C){I=C,bt.setAnimationLoop(C),C===null?Yt.stop():Yt.start()},bt.addEventListener("sessionstart",vt),bt.addEventListener("sessionend",Rt),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(K),K=bt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,K,w),p=zt.get(C,S.length),p.init(K),S.push(p),$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),mt.setFromProjectionMatrix($,ui,K.reversedDepth),Q=this.localClippingEnabled,Ot=at.init(this.clippingPlanes,Q),m=rt.get(C,M.length),m.init(),M.push(m),bt.enabled===!0&&bt.isPresenting===!0){const wt=_.xr.getDepthSensingMesh();wt!==null&&ge(wt,K,-1/0,_.sortObjects)}ge(C,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(et,st),Xt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Xt&&Nt.addToRenderList(m,C),this.info.render.frame++,Ot===!0&&at.beginShadows();const it=p.state.shadowsArray;At.render(it,C,K),Ot===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=m.opaque,Z=m.transmissive;if(p.setupLights(),K.isArrayCamera){const wt=K.cameras;if(Z.length>0)for(let Ht=0,$t=wt.length;Ht<$t;Ht++){const Wt=wt[Ht];Y(ot,Z,C,Wt)}Xt&&Nt.render(C);for(let Ht=0,$t=wt.length;Ht<$t;Ht++){const Wt=wt[Ht];k(m,C,Wt,Wt.viewport)}}else Z.length>0&&Y(ot,Z,C,K),Xt&&Nt.render(C),k(m,C,K);w!==null&&R===0&&(j.updateMultisampleRenderTarget(w),j.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(_,C,K),kt.resetDefaultState(),x=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],Ot===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ge(C,K,it,ot){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||mt.intersectsSprite(C)){ot&&It.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);const Ht=G.update(C),$t=C.material;$t.visible&&m.push(C,Ht,$t,it,It.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||mt.intersectsObject(C))){const Ht=G.update(C),$t=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),It.copy(C.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),It.copy(Ht.boundingSphere.center)),It.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray($t)){const Wt=Ht.groups;for(let oe=0,ce=Wt.length;oe<ce;oe++){const te=Wt[oe],ve=$t[te.materialIndex];ve&&ve.visible&&m.push(C,Ht,ve,it,It.z,te)}}else $t.visible&&m.push(C,Ht,$t,it,It.z,null)}}const wt=C.children;for(let Ht=0,$t=wt.length;Ht<$t;Ht++)ge(wt[Ht],K,it,ot)}function k(C,K,it,ot){const Z=C.opaque,wt=C.transmissive,Ht=C.transparent;p.setupLightsView(it),Ot===!0&&at.setGlobalState(_.clippingPlanes,it),ot&&Ut.viewport(D.copy(ot)),Z.length>0&&nt(Z,K,it),wt.length>0&&nt(wt,K,it),Ht.length>0&&nt(Ht,K,it),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Y(C,K,it,ot){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new Rs(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?To:di,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const wt=p.state.transmissionRenderTarget[ot.id],Ht=ot.viewport||D;wt.setSize(Ht.z*_.transmissionResolutionScale,Ht.w*_.transmissionResolutionScale);const $t=_.getRenderTarget(),Wt=_.getActiveCubeFace(),oe=_.getActiveMipmapLevel();_.setRenderTarget(wt),_.getClearColor(X),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Xt&&Nt.render(it);const ce=_.toneMapping;_.toneMapping=Yi;const te=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),Ot===!0&&at.setGlobalState(_.clippingPlanes,ot),nt(C,it,ot),j.updateMultisampleRenderTarget(wt),j.updateRenderTargetMipmap(wt),St.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ae=0,$e=K.length;Ae<$e;Ae++){const Fe=K[Ae],Pe=Fe.object,se=Fe.geometry,Ge=Fe.material,be=Fe.group;if(Ge.side===hn&&Pe.layers.test(ot.layers)){const Un=Ge.side;Ge.side=Dn,Ge.needsUpdate=!0,Et(Pe,it,ot,se,Ge,be),Ge.side=Un,Ge.needsUpdate=!0,ve=!0}}ve===!0&&(j.updateMultisampleRenderTarget(wt),j.updateRenderTargetMipmap(wt))}_.setRenderTarget($t,Wt,oe),_.setClearColor(X,F),te!==void 0&&(ot.viewport=te),_.toneMapping=ce}function nt(C,K,it){const ot=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,wt=C.length;Z<wt;Z++){const Ht=C[Z],$t=Ht.object,Wt=Ht.geometry,oe=Ht.group;let ce=Ht.material;ce.allowOverride===!0&&ot!==null&&(ce=ot),$t.layers.test(it.layers)&&Et($t,K,it,Wt,ce,oe)}}function Et(C,K,it,ot,Z,wt){C.onBeforeRender(_,K,it,ot,Z,wt),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(_,K,it,ot,C,wt),Z.transparent===!0&&Z.side===hn&&Z.forceSinglePass===!1?(Z.side=Dn,Z.needsUpdate=!0,_.renderBufferDirect(it,K,ot,Z,C,wt),Z.side=Qi,Z.needsUpdate=!0,_.renderBufferDirect(it,K,ot,Z,C,wt),Z.side=hn):_.renderBufferDirect(it,K,ot,Z,C,wt),C.onAfterRender(_,K,it,ot,Z,wt)}function Ct(C,K,it){K.isScene!==!0&&(K=yt);const ot=Dt.get(C),Z=p.state.lights,wt=p.state.shadowsArray,Ht=Z.state.version,$t=J.getParameters(C,Z.state,wt,K,it),Wt=J.getProgramCacheKey($t);let oe=ot.programs;ot.environment=C.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(C.isMeshStandardMaterial?gt:ft).get(C.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,oe===void 0&&(C.addEventListener("dispose",dt),oe=new Map,ot.programs=oe);let ce=oe.get(Wt);if(ce!==void 0){if(ot.currentProgram===ce&&ot.lightsStateVersion===Ht)return ye(C,$t),ce}else $t.uniforms=J.getUniforms(C),C.onBeforeCompile($t,_),ce=J.acquireProgram($t,Wt),oe.set(Wt,ce),ot.uniforms=$t.uniforms;const te=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(te.clippingPlanes=at.uniform),ye(C,$t),ot.needsLights=xe(C),ot.lightsStateVersion=Ht,ot.needsLights&&(te.ambientLightColor.value=Z.state.ambient,te.lightProbe.value=Z.state.probe,te.directionalLights.value=Z.state.directional,te.directionalLightShadows.value=Z.state.directionalShadow,te.spotLights.value=Z.state.spot,te.spotLightShadows.value=Z.state.spotShadow,te.rectAreaLights.value=Z.state.rectArea,te.ltc_1.value=Z.state.rectAreaLTC1,te.ltc_2.value=Z.state.rectAreaLTC2,te.pointLights.value=Z.state.point,te.pointLightShadows.value=Z.state.pointShadow,te.hemisphereLights.value=Z.state.hemi,te.directionalShadowMap.value=Z.state.directionalShadowMap,te.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,te.spotShadowMap.value=Z.state.spotShadowMap,te.spotLightMatrix.value=Z.state.spotLightMatrix,te.spotLightMap.value=Z.state.spotLightMap,te.pointShadowMap.value=Z.state.pointShadowMap,te.pointShadowMatrix.value=Z.state.pointShadowMatrix),ot.currentProgram=ce,ot.uniformsList=null,ce}function Kt(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=Sa.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function ye(C,K){const it=Dt.get(C);it.outputColorSpace=K.outputColorSpace,it.batching=K.batching,it.batchingColor=K.batchingColor,it.instancing=K.instancing,it.instancingColor=K.instancingColor,it.instancingMorph=K.instancingMorph,it.skinning=K.skinning,it.morphTargets=K.morphTargets,it.morphNormals=K.morphNormals,it.morphColors=K.morphColors,it.morphTargetsCount=K.morphTargetsCount,it.numClippingPlanes=K.numClippingPlanes,it.numIntersection=K.numClipIntersection,it.vertexAlphas=K.vertexAlphas,it.vertexTangents=K.vertexTangents,it.toneMapping=K.toneMapping}function Vt(C,K,it,ot,Z){K.isScene!==!0&&(K=yt),j.resetTextureUnits();const wt=K.fog,Ht=ot.isMeshStandardMaterial?K.environment:null,$t=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Er,Wt=(ot.isMeshStandardMaterial?gt:ft).get(ot.envMap||Ht),oe=ot.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ce=!!it.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),te=!!it.morphAttributes.position,ve=!!it.morphAttributes.normal,Ae=!!it.morphAttributes.color;let $e=Yi;ot.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&($e=_.toneMapping);const Fe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Pe=Fe!==void 0?Fe.length:0,se=Dt.get(ot),Ge=p.state.lights;if(Ot===!0&&(Q===!0||C!==y)){const vn=C===y&&ot.id===x;at.setState(ot,C,vn)}let be=!1;ot.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Ge.state.version||se.outputColorSpace!==$t||Z.isBatchedMesh&&se.batching===!1||!Z.isBatchedMesh&&se.batching===!0||Z.isBatchedMesh&&se.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&se.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&se.instancing===!1||!Z.isInstancedMesh&&se.instancing===!0||Z.isSkinnedMesh&&se.skinning===!1||!Z.isSkinnedMesh&&se.skinning===!0||Z.isInstancedMesh&&se.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&se.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&se.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&se.instancingMorph===!1&&Z.morphTexture!==null||se.envMap!==Wt||ot.fog===!0&&se.fog!==wt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==at.numPlanes||se.numIntersection!==at.numIntersection)||se.vertexAlphas!==oe||se.vertexTangents!==ce||se.morphTargets!==te||se.morphNormals!==ve||se.morphColors!==Ae||se.toneMapping!==$e||se.morphTargetsCount!==Pe)&&(be=!0):(be=!0,se.__version=ot.version);let Un=se.currentProgram;be===!0&&(Un=Ct(ot,K,Z));let Us=!1,Nn=!1,Ur=!1;const We=Un.getUniforms(),zn=se.uniforms;if(Ut.useProgram(Un.program)&&(Us=!0,Nn=!0,Ur=!0),ot.id!==x&&(x=ot.id,Nn=!0),Us||y!==C){Ut.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),We.setValue(N,"projectionMatrix",C.projectionMatrix),We.setValue(N,"viewMatrix",C.matrixWorldInverse);const Tn=We.map.cameraPosition;Tn!==void 0&&Tn.setValue(N,pt.setFromMatrixPosition(C.matrixWorld)),Pt.logarithmicDepthBuffer&&We.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&We.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,Nn=!0,Ur=!0)}if(Z.isSkinnedMesh){We.setOptional(N,Z,"bindMatrix"),We.setOptional(N,Z,"bindMatrixInverse");const vn=Z.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),We.setValue(N,"boneTexture",vn.boneTexture,j))}Z.isBatchedMesh&&(We.setOptional(N,Z,"batchingTexture"),We.setValue(N,"batchingTexture",Z._matricesTexture,j),We.setOptional(N,Z,"batchingIdTexture"),We.setValue(N,"batchingIdTexture",Z._indirectTexture,j),We.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&We.setValue(N,"batchingColorTexture",Z._colorsTexture,j));const Hn=it.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&xt.update(Z,it,Un),(Nn||se.receiveShadow!==Z.receiveShadow)&&(se.receiveShadow=Z.receiveShadow,We.setValue(N,"receiveShadow",Z.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(zn.envMap.value=Wt,zn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(zn.envMapIntensity.value=K.environmentIntensity),Nn&&(We.setValue(N,"toneMappingExposure",_.toneMappingExposure),se.needsLights&&ie(zn,Ur),wt&&ot.fog===!0&&lt.refreshFogUniforms(zn,wt),lt.refreshMaterialUniforms(zn,ot,z,V,p.state.transmissionRenderTarget[C.id]),Sa.upload(N,Kt(se),zn,j)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Sa.upload(N,Kt(se),zn,j),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&We.setValue(N,"center",Z.center),We.setValue(N,"modelViewMatrix",Z.modelViewMatrix),We.setValue(N,"normalMatrix",Z.normalMatrix),We.setValue(N,"modelMatrix",Z.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const vn=ot.uniformsGroups;for(let Tn=0,vl=vn.length;Tn<vl;Tn++){const is=vn[Tn];fe.update(is,Un),fe.bind(is,Un)}}return Un}function ie(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function xe(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,K,it){const ot=Dt.get(C);ot.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Dt.get(C.texture).__webglTexture=K,Dt.get(C.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:it,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){const it=Dt.get(C);it.__webglFramebuffer=K,it.__useDefaultFramebuffer=K===void 0};const Oe=N.createFramebuffer();this.setRenderTarget=function(C,K=0,it=0){w=C,b=K,R=it;let ot=!0,Z=null,wt=!1,Ht=!1;if(C){const Wt=Dt.get(C);if(Wt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(N.FRAMEBUFFER,null),ot=!1;else if(Wt.__webglFramebuffer===void 0)j.setupRenderTarget(C);else if(Wt.__hasExternalTextures)j.rebindTextures(C,Dt.get(C.texture).__webglTexture,Dt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const te=C.depthTexture;if(Wt.__boundDepthTexture!==te){if(te!==null&&Dt.has(te)&&(C.width!==te.image.width||C.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(C)}}const oe=C.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ht=!0);const ce=Dt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ce[K])?Z=ce[K][it]:Z=ce[K],wt=!0):C.samples>0&&j.useMultisampledRTT(C)===!1?Z=Dt.get(C).__webglMultisampledFramebuffer:Array.isArray(ce)?Z=ce[it]:Z=ce,D.copy(C.viewport),U.copy(C.scissor),O=C.scissorTest}else D.copy(tt).multiplyScalar(z).floor(),U.copy(ut).multiplyScalar(z).floor(),O=ht;if(it!==0&&(Z=Oe),Ut.bindFramebuffer(N.FRAMEBUFFER,Z)&&ot&&Ut.drawBuffers(C,Z),Ut.viewport(D),Ut.scissor(U),Ut.setScissorTest(O),wt){const Wt=Dt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+K,Wt.__webglTexture,it)}else if(Ht){const Wt=K;for(let oe=0;oe<C.textures.length;oe++){const ce=Dt.get(C.textures[oe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+oe,ce.__webglTexture,it,Wt)}}else if(C!==null&&it!==0){const Wt=Dt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wt.__webglTexture,it)}x=-1},this.readRenderTargetPixels=function(C,K,it,ot,Z,wt,Ht,$t=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht]),Wt){Ut.bindFramebuffer(N.FRAMEBUFFER,Wt);try{const oe=C.textures[$t],ce=oe.format,te=oe.type;if(!Pt.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ot&&it>=0&&it<=C.height-Z&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+$t),N.readPixels(K,it,ot,Z,qt.convert(ce),qt.convert(te),wt))}finally{const oe=w!==null?Dt.get(w).__webglFramebuffer:null;Ut.bindFramebuffer(N.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(C,K,it,ot,Z,wt,Ht,$t=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht]),Wt)if(K>=0&&K<=C.width-ot&&it>=0&&it<=C.height-Z){Ut.bindFramebuffer(N.FRAMEBUFFER,Wt);const oe=C.textures[$t],ce=oe.format,te=oe.type;if(!Pt.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ve),N.bufferData(N.PIXEL_PACK_BUFFER,wt.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+$t),N.readPixels(K,it,ot,Z,qt.convert(ce),qt.convert(te),0);const Ae=w!==null?Dt.get(w).__webglFramebuffer:null;Ut.bindFramebuffer(N.FRAMEBUFFER,Ae);const $e=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await E0(N,$e,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ve),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,wt),N.deleteBuffer(ve),N.deleteSync($e),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,it=0){const ot=Math.pow(2,-it),Z=Math.floor(C.image.width*ot),wt=Math.floor(C.image.height*ot),Ht=K!==null?K.x:0,$t=K!==null?K.y:0;j.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,it,0,0,Ht,$t,Z,wt),Ut.unbindTexture()};const _i=N.createFramebuffer(),En=N.createFramebuffer();this.copyTextureToTexture=function(C,K,it=null,ot=null,Z=0,wt=null){wt===null&&(Z!==0?(go("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=Z,Z=0):wt=0);let Ht,$t,Wt,oe,ce,te,ve,Ae,$e;const Fe=C.isCompressedTexture?C.mipmaps[wt]:C.image;if(it!==null)Ht=it.max.x-it.min.x,$t=it.max.y-it.min.y,Wt=it.isBox3?it.max.z-it.min.z:1,oe=it.min.x,ce=it.min.y,te=it.isBox3?it.min.z:0;else{const Hn=Math.pow(2,-Z);Ht=Math.floor(Fe.width*Hn),$t=Math.floor(Fe.height*Hn),C.isDataArrayTexture?Wt=Fe.depth:C.isData3DTexture?Wt=Math.floor(Fe.depth*Hn):Wt=1,oe=0,ce=0,te=0}ot!==null?(ve=ot.x,Ae=ot.y,$e=ot.z):(ve=0,Ae=0,$e=0);const Pe=qt.convert(K.format),se=qt.convert(K.type);let Ge;K.isData3DTexture?(j.setTexture3D(K,0),Ge=N.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(j.setTexture2DArray(K,0),Ge=N.TEXTURE_2D_ARRAY):(j.setTexture2D(K,0),Ge=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,K.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,K.unpackAlignment);const be=N.getParameter(N.UNPACK_ROW_LENGTH),Un=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Us=N.getParameter(N.UNPACK_SKIP_PIXELS),Nn=N.getParameter(N.UNPACK_SKIP_ROWS),Ur=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Fe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Fe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,oe),N.pixelStorei(N.UNPACK_SKIP_ROWS,ce),N.pixelStorei(N.UNPACK_SKIP_IMAGES,te);const We=C.isDataArrayTexture||C.isData3DTexture,zn=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){const Hn=Dt.get(C),vn=Dt.get(K),Tn=Dt.get(Hn.__renderTarget),vl=Dt.get(vn.__renderTarget);Ut.bindFramebuffer(N.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let is=0;is<Wt;is++)We&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Dt.get(C).__webglTexture,Z,te+is),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Dt.get(K).__webglTexture,wt,$e+is)),N.blitFramebuffer(oe,ce,Ht,$t,ve,Ae,Ht,$t,N.DEPTH_BUFFER_BIT,N.NEAREST);Ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Dt.has(C)){const Hn=Dt.get(C),vn=Dt.get(K);Ut.bindFramebuffer(N.READ_FRAMEBUFFER,_i),Ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,En);for(let Tn=0;Tn<Wt;Tn++)We?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Hn.__webglTexture,Z,te+Tn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Hn.__webglTexture,Z),zn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vn.__webglTexture,wt,$e+Tn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vn.__webglTexture,wt),Z!==0?N.blitFramebuffer(oe,ce,Ht,$t,ve,Ae,Ht,$t,N.COLOR_BUFFER_BIT,N.NEAREST):zn?N.copyTexSubImage3D(Ge,wt,ve,Ae,$e+Tn,oe,ce,Ht,$t):N.copyTexSubImage2D(Ge,wt,ve,Ae,oe,ce,Ht,$t);Ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else zn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Ge,wt,ve,Ae,$e,Ht,$t,Wt,Pe,se,Fe.data):K.isCompressedArrayTexture?N.compressedTexSubImage3D(Ge,wt,ve,Ae,$e,Ht,$t,Wt,Pe,Fe.data):N.texSubImage3D(Ge,wt,ve,Ae,$e,Ht,$t,Wt,Pe,se,Fe):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,wt,ve,Ae,Ht,$t,Pe,se,Fe.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,wt,ve,Ae,Fe.width,Fe.height,Pe,Fe.data):N.texSubImage2D(N.TEXTURE_2D,wt,ve,Ae,Ht,$t,Pe,se,Fe);N.pixelStorei(N.UNPACK_ROW_LENGTH,be),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Un),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Us),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ur),wt===0&&K.generateMipmaps&&N.generateMipmap(Ge),Ut.unbindTexture()},this.initRenderTarget=function(C){Dt.get(C).__webglFramebuffer===void 0&&j.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?j.setTextureCube(C,0):C.isData3DTexture?j.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?j.setTexture2DArray(C,0):j.setTexture2D(C,0),Ut.unbindTexture()},this.resetState=function(){b=0,R=0,w=null,Ut.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}const Nd={type:"change"},Qu={type:"start"},_p={type:"end"},aa=new Ao,Od=new Gi,XM=Math.cos(70*Ba.DEG2RAD),tn=new q,wn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oc=1e-6;class xp extends c1{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cr.ROTATE,MIDDLE:cr.DOLLY,RIGHT:cr.PAN},this.touches={ONE:nr.ROTATE,TWO:nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new ts,this._lastTargetPosition=new q,this._quat=new ts().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cd,this._sphericalDelta=new cd,this._scale=1,this._panOffset=new q,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new q,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qM.bind(this),this._onPointerDown=$M.bind(this),this._onPointerUp=YM.bind(this),this._onContextMenu=ny.bind(this),this._onMouseWheel=JM.bind(this),this._onKeyDown=QM.bind(this),this._onTouchStart=ty.bind(this),this._onTouchMove=ey.bind(this),this._onMouseDown=KM.bind(this),this._onMouseMove=ZM.bind(this),this._interceptControlDown=iy.bind(this),this._interceptControlUp=sy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nd),this.update(),this.state=Ce.NONE}update(t=null){const e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=wn:i>Math.PI&&(i-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=tn.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(aa.origin.copy(this.object.position),aa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(aa.direction))<XM?this.object.lookAt(this.target):(Od.setFromNormalAndCoplanarPoint(this.object.up,this.target),aa.intersectPlane(Od,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>oc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oc||this._lastTargetPosition.distanceToSquared(this.target)>oc?(this.dispatchEvent(Nd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ue,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function $M(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function qM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function YM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_p),this.state=Ce.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function KM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case cr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case cr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Qu)}function ZM(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function JM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(_p))}function QM(n){this.enabled!==!1&&this._handleKeyDown(n)}function ty(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case nr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case nr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Qu)}function ey(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function ny(n){this.enabled!==!1&&n.preventDefault()}function iy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ry(n,t){const e=new gp({antialias:!0,alpha:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),n.append(e.domElement);const i=new fu,s=new xo(-2,2,1.5,-1.5,.01,50),r=new xp(s,e.domElement);s.position.set(.5,1.65,8),r.enablePan=!1,r.minPolarAngle=.72,r.maxPolarAngle=1.81,r.minAzimuthAngle=-.84,r.maxAzimuthAngle=.84,r.minZoom=.84,r.maxZoom=2.2,r.update(),r.saveState();const o=()=>e.render(i,s);r.addEventListener("change",o);const a=new ResizeObserver(()=>{const S=n.clientWidth,_=n.clientHeight;if(!S||!_)return;const A=Math.max(3.03/S,2.75/_)/2;Object.assign(s,{left:-A*S,right:A*S,top:A*_,bottom:-A*_}),s.updateProjectionMatrix(),e.setSize(S,_),o()});a.observe(n),i.add(new mu(16775669,12820380,1.36));for(const[S,_,A,b]of[[-3,5,4,2.3],[4,2,3,.8],[1,4,-3,1.75]]){const R=new gu(16775406,b);R.position.set(S,_,A),i.add(R)}const c=new Jl({color:16775398,roughness:.33,clearcoat:.44,clearcoatRoughness:.18,side:hn}),l=new dr({color:15254160,roughness:.54,side:hn}),u=new ir;i.add(u);const h=new Jl({color:16777215,vertexColors:!0,clearcoat:.26,clearcoatRoughness:.32,roughness:.57,side:hn}),f=new Jl({color:11534360,clearcoat:.78,roughness:.21}),d=new ll(.053,20,14),g=new dr({color:5302233,metalness:.18,roughness:.4}),v=new Yu(.062,.122,24),m=new Co(1,1,192,56);m.setAttribute("color",new _n(new Float32Array(m.attributes.position.count*3),3));const p=new Ke(m,h);i.add(p);function M(S,_,A,b){u.clear();const R=S.tooth,w=t.toothShape(R),x=2.03*w.w,y=[10767189,13923708,15570577,15769758,13002092].map(L=>new de(L)),D=_?[...Qt(S,1)].reverse():Qt(S,0),U=D.map(L=>L.pd==null?0:Ba.clamp((L.al-L.pd)*.09,-.35,1.08)),O=_?1:-1;for(let L=-1;L<=1;L++){const V=new Ke(w.crown,c);V.rotation.x=-Math.PI/2,V.scale.y=O,V.position.set(L*x,-.024*Math.abs(L),-.075*Math.abs(L));const z=new Ke(w.root,l);V.add(z),u.add(V)}const X=L=>L*L*(3-2*L);function F(L,V){const z=Math.round(L/x),et=(L/x-z)*2,st=Math.abs(et),tt=X(Math.min(1,st/.65)),ut=z===0?Ba.lerp(U[1],U[et<0?0:2],tt)*(1-X(Math.max(0,(st-.65)/.35))):0,ht=-.065+.25*Math.pow(st,2.4)-ut,mt=w.h*(.83-.39*st**4)-.045*Math.abs(z)-.072*ut,Ot=Math.sin(Math.min(1,V/.22)*Math.PI),Q=X(Math.max(0,(V-.12)/.88)),$=ht+.06*Ot-(1.86+ht)*Q,pt=mt+(.22+.2*st**4)*(1-Math.exp(-V*15))+.064*Ot+.105*Math.sin(Q*3.4)-.36*Q*Q;return[L,$,pt]}for(let L=0;L<=56;L++)for(let V=0;V<=192;V++){const z=(V/192-.5)*3.7*x,et=L/56,st=L*193+V,tt=F(z,et),ut=Math.min(3.999,et<.12?et/.12*3:3+(et-.12)/.88),ht=y[Math.floor(ut)].clone().lerp(y[Math.floor(ut)+1],ut%1);ht.multiplyScalar(1+.022*Math.sin(73*V+21*L)),m.attributes.position.setXYZ(st,...tt),m.attributes.color.setXYZ(st,ht.r,ht.g,ht.b)}m.attributes.position.needsUpdate=m.attributes.color.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),h.transparent=b,h.opacity=b?.36:1,h.depthWrite=!b,h.needsUpdate=!0,D.forEach((L,V)=>{const z=(V-1)*.65*w.w,[,et,st]=F(z,.07);if(L.bop){const tt=new Ke(d,f);tt.position.set(z,et+.01,st+.03),tt.scale.set(.9,1.25,.8),u.add(tt)}if(V===(_?2-A:A)){const tt=new Ke(v,g);tt.rotation.z=Math.PI,tt.position.set(z,et+.205,Math.max(st+.07,w.h+.06)),u.add(tt)}}),o()}return{set:M,reset:()=>r.reset(),dispose(){a.disconnect(),r.dispose();for(const S of[m,d,v,h,g,f,c,l])S.dispose();e.dispose(),e.domElement.remove()}}}const De=n=>document.getElementById(n);function oy(){const n=[1,2,3,4].map(So);for(const[t,e]of[[16,[[4,5],[6,9,!0],[5,7],[3,4],[4,5],[3,4]]],[15,[[3,3],[2,2],[3,4],[3,3],[2,3],[3,3]]],[46,[[5,6],[4,5],[6,7,!0],[3,3],[3,4],[3,4]]]]){const i=n[Math.floor(t/10)-1].teeth[t%10-1];e.forEach(([s,r,o=!1],a)=>Object.assign(Qt(i,+(a>=3))[a%3],{pd:s,al:r,bop:o}))}return n}function vp(n,t,e=!1){const s=bf(n).flatMap(p=>p.teeth).filter(p=>!p.is_missing).filter(p=>Object.values(p.measurements).flat().some(M=>M.pd!=null&&M.al!=null));if(!s.length)return;const r=De("patient");let o,a,c,l=!1,u,h;const f=s.reduce((p,M)=>p+Object.values(M.measurements).flat().filter(S=>S.pd!=null).length,0);r.innerHTML=`<div class="phead"><div><small>${e?"模擬案例 · 不寫入紀錄":"已確認紀錄 · 唯讀"}</small><h2>牙周檢查說明</h2></div><div class="sp"></div><button id="returnChart">返回紀錄</button></div>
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
 <div class="pEnd">依量測值繪製的衛教示意，牙冠朝上。牙齦形狀和鄰牙僅供定位，無法據此判斷骨缺損。未測位點以「–」標示。</div>`,r.showModal(),De("returnChart").onclick=()=>r.close(),r.onclose=()=>{h?.cancel(),u?.dispose(),r.replaceChildren()};try{t.toothShape&&(u=ry(De("pScene"),t))}catch{}let d=!u;De("natural").disabled=!u;function g(){h?.cancel(),De("natural").setAttribute("aria-pressed",!d),De("cut").setAttribute("aria-pressed",d),De("pScene").hidden=De("transparent").hidden=De("straight").hidden=d,De("pSlice").hidden=De("playProbe").hidden=!d,De("gesture").textContent=d?"探針由牙齦緣到探診底":"拖曳旋轉 · 雙指縮放",d?De("pSlice").innerHTML=vg(Qt(o,a)[c]):u.set(o,a,c,l)}De("playProbe").onclick=()=>{h?.cancel();const p=De("probeMove");p&&(h=p.animate([{transform:"translateY(-"+p.dataset.distance+"px)"},{transform:"translateY(0)"}],{duration:2e3,easing:"ease-in-out",fill:"forwards"}))},De("natural").onclick=()=>{d=!1,g()},De("cut").onclick=()=>{d=!0,g()},De("transparent").onclick=()=>{l=!l,De("transparent").textContent=l?"顯示牙齦":"透視牙根",g()},De("straight").onclick=()=>u.reset();function v(){const p=Qt(o,a)[c],M=p.al-p.pd,{quadrant:S}=o;De("pSites").innerHTML="<div><small>PD / AL</small>"+Zi(S,0).map(_=>"<small>"+kn(0,_)+"</small>").join("")+"</div>"+[0,1].map(_=>"<div><b>"+Me(_)+"</b>"+Zi(S,_).map(A=>{const b=Qt(o,_)[A];return'<button data-pick="'+_+A+'" aria-pressed="'+(_===a&&c===A)+'" '+(b.pd==null||b.al==null?"disabled":"")+">"+(b.pd==null?"–":b.pd+" / "+(b.al??"–"))+"</button>"}).join("")+"</div>").join(""),De("pSites").querySelectorAll("button").forEach(_=>_.onclick=()=>{[a,c]=[..._.dataset.pick].map(Number),v()}),De("pReading").innerHTML=`<h3>${o.tooth} 號牙 · ${Me(a)}${kn(a,c)}</h3>
 <div><span>探診深度 PD</span><strong>${p.pd} mm</strong></div>
 <div><span>附連喪失 AL</span><strong>${p.al} mm</strong></div>
 <div><span>探診出血</span><strong>${p.bop==null?"未記錄":p.bop?"有":"無"}</strong></div>
 <p>從牙齦邊緣到探診底的距離為 ${p.pd} mm。以牙冠和牙根的交界（CEJ）為基準，${M===0?"估計齦緣與交界齊平。":"估計齦緣朝牙"+(M>0?"根":"冠")+"方向 "+Math.abs(M)+" mm。"}</p>`,g()}De("pTooth").onchange=()=>{o=s.find(S=>S.tooth===+De("pTooth").value);const p=[...Qt(o,0),...Qt(o,1)],M=p.reduce((S,_,A)=>_.pd!=null&&_.al!=null&&(S<0||_.pd>p[S].pd)?A:S,-1);a=+(M>=3),c=M%3,v()};const m=p=>Math.max(...[...Qt(p,0),...Qt(p,1)].filter(M=>M.pd!=null&&M.al!=null).map(M=>M.pd));De("pTooth").value=String(s.reduce((p,M)=>m(M)>m(p)?M:p).tooth),De("pTooth").onchange()}const ay=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],ly=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],Mp=(n,t,e)=>n==null?"#a9c4d4":n>=e?"#ff855f":n>=t?"#ffce65":"#48e8cb";function Fd(n,t,e,i,s,r,o,a){const c=n.tooth,l=c%10,u=c<30,h=c<20||c>40,f=l>=6,d=l===4&&u,g=[0,u?18:14,15,17,17,17,21,20,19][l],v=[0,55,56,67,54,55,56,52,46][l],m=f?u?[[0,-2,1,11],[-7,-15,.93,8],[7,15,.85,7]]:[[-7,-14,.98,9],[7,14,.92,8]]:d?[[-3,-8,1,9],[3,8,.89,8]]:[[0,3,1,12]],M="M-14 0 C-16 7 -22 14 -20 24 "+(f?"Q-19 32 -15 31 Q-7 26 -2 30 Q2 32 6 29 Q12 26 16 30 Q20 31 20 24":l===3?"Q-6 34 0 37 Q5 36 20 24":l<3?"Q-20 33 -15 34 Q0 36 15 34 Q20 33 20 24":"Q-15 33 -9 31 Q-1 27 6 32 Q15 36 20 24")+" C22 14 16 7 14 0 Q0 -5 -14 0Z",S=n.is_missing?"×":a?so(n).join("/"):"";let _="";if(i==="layers"&&s.bone&&(_+='<path fill="#dec496" opacity=".25" d="M-24 -65H24V-14Q0 -9 -24 -14Z"/>'),i!=="layers"||s.roots)for(const[R,w,x,y]of m){const D=-v*x,U=w<0?4:1,O=`M${R-y} 1 C${R-y} -20 ${w-y*.42} ${D+13} ${w+U-1.6} ${D+1.3} Q${w+U} ${D-2} ${w+U+1.6} ${D+1.3} C${w+y*.68} ${D+17} ${R+y} -20 ${R+y} 1Z`;_+='<path class="radix" d="'+O+'"/><path class="canal" d="M'+R+" 5 Q"+w+" -29 "+(w+U)+" "+(D+7)+'"/>'}(i!=="layers"||s.crowns)&&(_+='<path class="enamel" d="'+M+'"/><path class="pulp" d="M-8 16Q0 8 8 16L6 -4H-6Z"/>'),i==="layers"&&s.gums&&(_+='<path fill="#f399a9" opacity=".45" d="M-24 -15H24V9Q0 -3 -24 9Z"/>');const A=[...n.measurements.buccal,...n.measurements.lingual];let b="";return!n.is_missing&&(i!=="layers"||s.findings)&&A.forEach((R,w)=>{if(R[e]==null&&!R.bop)return;const x=(w<3?w-1:4-w)*12;b+='<circle cx="'+x+'" cy="'+(w<3?17:4)+'" r="4.4" fill="'+Mp(R[e],r,o)+'" stroke="'+(R.bop?"#ff435d":"#0c2233")+'" stroke-width="'+(R.bop?3:1)+'"/>'}),`<svg aria-hidden="true" viewBox="-25 -72 50 114" class="toothPic ${t?"hot":""} ${n.is_missing?"absent":""}" style="transform:scaleY(${u?1:-1})"><g transform="scale(${(h?-1:1)*g/20} 1)">${_}${b}</g>${S?'<text y="-14" transform="scale(1 '+(u?1:-1)+')" text-anchor="middle" font-size="'+(n.is_missing?35:13)+'" fill="#ffc6a5">'+S+"</text>":""}</svg>`}const cy=n=>n.is_missing||!so(n).length?"":'<em class="toothSigns">'+so(n).join("<br>")+"</em>";function uy(n,t){return n.addEventListener("click",e=>{const i=e.target.closest("[data-fdi]");i&&t(+i.dataset.fdi)}),function(i,s,r,o,a,c,l,u,h=4,f=6){const d=A=>i[Math.floor(A/10)-1].teeth[A%10-1],g=o?.n??r?.t.tooth??i[s-1].h.at(-1)?.n??s*10+1,v=o?.j??r?.j??i[s-1].h.at(-1)?.j??0,m=d(g),p=c==="dots"?"dots":c;n.dataset.kind=p;function M(A){return'<div class="panRow">'+A.map(b=>`<button class="panTooth ${g===b?"picked":""}" data-fdi="${b}" aria-label="${b} 號牙${d(b).is_missing?"，缺牙":""}">${Fd(d(b),g===b,a,c,l,h,f)}<span>${b}</span>${cy(d(b))}</button>`).join("")+"</div>"}const S=Math.floor(g/10),_=[m.measurements.buccal,m.measurements.lingual].map((A,b)=>'<div class="siteRow '+(v===b?"onSide":"")+'"><b>'+Me(b)[0]+"</b>"+Zi(S,b).map(R=>[A[R],R]).map(([R,w])=>`<span class="${R.bop?"bleeding":""} ${r&&!r.wait&&r.t.tooth===g&&r.j===b&&r.p===w?"nextSite":""}" style="color:${Mp(R[a],h,f)}">${R.pd==null?"–":R.pd+" / "+(R.al??"–")}</span>`).join("")+"</div>").join("");n.innerHTML=`<div class="panHeader"><b>全口展開</b><span>${u?"2D 備用視圖 · ":""}患者右 → 左　·　解剖示意</span></div><div class="panMouth">${M(ay)}${M(ly)}</div><div id="magnify"><button class="zoomTooth" data-fdi="${g}" aria-label="放大牙位 ${g}">${Fd(m,!0,a,c,l,h,f,!0)}</button><div class="readings"><div><b>${g} 號牙　${Me(v)}</b><small>${m.is_missing?"缺牙":"PD / AL · mm"}</small></div><div class="siteRow"><i></i>${Zi(S,0).map(A=>"<small>"+kn(0,A)+"</small>").join("")}</div>${_}</div></div>`}}const th=document.getElementById("replays");let Ie,ai=[];function yp(n,t=!1){if(!window.MediaRecorder){t&&n.getTracks().forEach(e=>e.stop());return}try{const e=new MediaRecorder(n),i=[],s={stream:n,owned:t,recorder:e,marks:new Map,start:performance.now(),end:0,skipped:0,restedAt:null};e.ondataavailable=r=>{r.data.size&&i.push(r.data)},e.onstop=()=>{if(!ai.includes(s)||!i.length)return;const r=s.url=URL.createObjectURL(new Blob(i,{type:e.mimeType})),o=s.audio=document.createElement("audio");o.src=r,o.controls=!0,o.preload="metadata";const a=document.createElement("div"),c=document.createElement("small");c.textContent="錄音 "+(ai.indexOf(s)+1)+" · 點上方牙位可定位約略片段";const l=document.createElement("button");l.textContent="刪除",l.onclick=()=>{nh(s),ai=ai.filter(u=>u!==s),a.remove()},a.append(c,l,o),th.append(a)},e.start(),ai.push(s),Ie=s}catch{t&&n.getTracks().forEach(e=>e.stop())}}function hy(n){if(!Ie)return;let t=((Ie.restedAt??performance.now())-Ie.start-Ie.skipped)/1e3;for(const e of n)Ie.marks.has(e)||Ie.marks.set(e,{start:Ie.end,end:t}),Ie.marks.get(e).end=t;Ie.end=t}function ba(n){if(!(!Ie||n===(Ie.restedAt!==null))){try{n?Ie.recorder.pause():Ie.recorder.resume()}catch{return}n?Ie.restedAt=performance.now():(Ie.skipped+=performance.now()-Ie.restedAt,Ie.restedAt=null)}}function dy(){if(!Ie)return Sp();const{stream:n,owned:t,recorder:e,restedAt:i}=Ie;Ie=null,ai.forEach(nh),ai=[],th.replaceChildren(),e.state!=="inactive"&&e.stop(),yp(n,t),i!==null&&ba(!0)}function eh(){Ie&&(Ie.recorder.state!=="inactive"&&Ie.recorder.stop(),Ie.owned&&Ie.stream.getTracks().forEach(n=>n.stop()),Ie=null)}function nh(n){n.audio?.pause(),n.url&&URL.revokeObjectURL(n.url)}function Sp(){eh(),ai.forEach(nh),ai=[],th.replaceChildren()}function fy(n){const t=ai.findLast(r=>r.audio&&r.marks.has(n));if(!t)return;const{start:e,end:i}=t.marks.get(n),s=document.createElement("audio");return s.src=t.url,s.controls=!0,s.preload="metadata",s.onloadedmetadata=()=>{s.currentTime=Math.max(0,e-1.5)},s.ontimeupdate=()=>{s.currentTime>i+.6&&!s.paused&&s.pause()},s}const bp={web:"瀏覽器語音",local:"離線語音",typed:"打字",tap:"點選",import:"匯入",undo:"復原",example:"範例"},py=5e3,Ep=["pd","al","margin_mm","cej","bop","pus"],Tp=["is_missing","is_implant",...cn,"furcation_sites","skipped"],wp=[...cn.map(n=>n+"_scale"),"report"],my=["exam_date","exam_stage"],Ap=(n,t)=>JSON.stringify(n)===JSON.stringify(t);function ac(n,t,e){const i={},s={};for(const r of e){const[o,a]=[n[r]??null,t[r]??null];Ap(o,a)||(i[r]=o,s[r]=a)}return Object.keys(s).length?{from:i,to:s}:null}function gy(n,t){const e=[],i=new Map(n.flatMap(o=>o.teeth).map(o=>[o.tooth,o])),s=t.flatMap(o=>o.teeth),r=ac(i.get(s[0].tooth),s[0],wp);r&&e.push(r);for(const o of s){const a=i.get(o.tooth);if(a===o)continue;const c=ac(a,o,Tp);c&&e.push({tooth:o.tooth,...c});for(const l of Bn)o.measurements[l].forEach((u,h)=>{const f=ac(a.measurements[l][h],u,Ep);f&&e.push({tooth:o.tooth,side:l,site:u.site,...f})})}return e}function Rp(n,t=py){let e=n.reduce((s,r)=>s+r.changes.length,0),i=0;for(;e-i>t&&n.length>1;)i+=n.shift().changes.length;return i}const _y=n=>n===null||n===!1,lc=n=>Object.values(n.from).some(t=>!_y(t)),la="空白",xy=n=>n>0?"退縮 "+n:n<0?"蓋過 "+-n:"齊平",kd=n=>n===null?"未記":String(n),vu={buccal:"外側",lingual:"內側",mesial:"近心",distal:"遠心"},Bd=n=>t=>t===null?"未註明":ii(n,t).name,vy={pd:["PD",n=>n??la],al:["AL",n=>n??la],margin_mm:["牙齦邊緣",n=>n===null?la:xy(n)],cej:["CEJ",n=>n?"看不到":la],bop:["出血",n=>n===null?"未記":n?"有":"無"],pus:["溢膿",n=>n===null?"未記":n?"有":"無"],is_missing:["缺牙",n=>n?"是":"否"],is_implant:["植體",n=>n?"是":"否"],mobility:[Ze.mobility,kd],furcation:[Ze.furcation,kd],furcation_sites:["根叉入口",n=>n?Object.entries(n).map(([t,e])=>vu[t]+" "+e).join("、"):"未記"],skipped:["留白",n=>n?n.map(t=>vu[t]).join("、"):"無"],mobility_scale:["動搖度標準",Bd("mobility")],furcation_scale:["根叉標準",Bd("furcation")],report:["報法",n=>n==="pd"?"只報 PD":"報 PD、AL"],exam_date:["檢查日期",n=>n??"未記"],exam_stage:["術前或術後",n=>({before:"術前",after:"術後"})[n]??"未選"]};function My({tooth:n,side:t,site:e}){return n?t?n+" "+Me(Bn.indexOf(t))+dn[bs.indexOf(e)]:n+" 號牙":"整份"}const yy=n=>My(n)+"　"+Object.keys(n.to).map(t=>{const[e,i]=vy[t];return e+" "+i(n.from[t])+" → "+i(n.to[t])}).join("，"),Sy=n=>n.by.map(t=>bp[t]).join("加")+(n.written==="key"?"，按鍵寫入":""),vo={pd:n=>Number.isInteger(n)&&n>=0&&n<=19,margin_mm:n=>Number.isInteger(n)&&Math.abs(n)<=38,cej:n=>n==="hidden",mobility:n=>[0,1,2,3,"D"].includes(n),furcation:n=>[0,1,2,3,4].includes(n),furcation_sites:n=>typeof n=="object"&&Object.entries(n).every(([t,e])=>Object.hasOwn(vu,t)&&vo.furcation(e)),skipped:n=>Array.isArray(n)&&n.every(t=>Bn.includes(t)),mobility_scale:n=>Object.hasOwn(xr.mobility,n),furcation_scale:n=>Object.hasOwn(xr.furcation,n),report:n=>["pair","pd"].includes(n),exam_date:ih,exam_stage:n=>["before","after"].includes(n)};vo.al=vo.pd;for(const n of["bop","pus","is_missing","is_implant"])vo[n]=t=>typeof t=="boolean";function ih(n){if(typeof n!="string"||!/^\d{4}-\d\d-\d\d$/.test(n))return!1;const t=new Date(n+"T00:00:00Z");return!isNaN(t)&&t.toISOString().startsWith(n)}function by(n){const t=n.side?Ep:n.tooth?Tp:[...wp,...my],e=Object.keys(n.to);if(!((n.tooth===void 0||Number.isInteger(n.tooth)&&/^[1-4][1-8]$/.test(n.tooth))&&(n.side===void 0?n.site===void 0:n.tooth&&Bn.includes(n.side)&&bs.includes(n.site))&&e.length&&Ap([...e].sort(),Object.keys(n.from).sort())&&e.every(l=>t.includes(l)&&[n.from[l],n.to[l]].every(u=>u===null||vo[l](u)))))throw Error();const{tooth:s,side:r,site:o,from:a,to:c}=n;return JSON.parse(JSON.stringify({tooth:s,side:r,site:o,from:a,to:c}))}function Cp(n){try{return n.map(t=>{const e=new Date(t.at);if(!(!isNaN(e)&&t.by.length&&t.by.every(s=>Object.hasOwn(bp,s))&&[void 0,"key"].includes(t.written)))throw Error();return{at:e.toISOString(),by:[...t.by],...t.written&&{written:t.written},...Number.isInteger(t.sites)&&{sites:t.sites},changes:t.changes.map(by)}})}catch{return null}}const Pp="PerioVoice",Ea=2,eo={before:"術前",after:"術後"},sh=n=>eo[n]??"未選術前術後",Ga=()=>({date:null,stage:null});function Hr(n=new Date){const t=e=>String(e).padStart(2,"0");return[n.getFullYear(),t(n.getMonth()+1),t(n.getDate())].join("-")}const Ey=(n,t)=>{const e=n[0].teeth[0][t+"_scale"],{name:i,grades:s}=ii(t,e);return{id:e,name:i,grades:Object.fromEntries(s)}},Ty=(n,{exam:t=Ga(),history:e=[],dropped:i=0}={},s=new Date)=>({format:Pp,version:Ea,exported_at:s.toISOString(),exam:{date:t.date,stage:t.stage},scales:Object.fromEntries(cn.map(r=>[r,Ey(n,r)])),teeth:Ts(n),history:e,history_dropped:i}),wy=n=>["PerioVoice-full",n.date,n.stage].filter(Boolean).join("-")+".json";function Zs(n,t){if(!n)throw Error(t)}function Ay(n){if(Array.isArray(n))return{teeth:n,exam:Ga(),history:[],dropped:0,version:1};Zs(n?.format===Pp,"這不是 PerioVoice 的匯出檔。"),Zs(n.version===Ea,n.version>Ea?"這個檔案來自較新的版本，請重新整理網頁後再試。":"檔案的格式版本無法辨識。");const{date:t=null,stage:e=null}=n.exam??{};Zs(t===null||ih(t),"檔案的檢查日期有誤。"),Zs(e===null||Object.hasOwn(eo,e),"檔案的術前術後無法辨識。"),Zs(Array.isArray(n.teeth),"檔案裡沒有牙位資料。");for(const r of cn)Zs(n.scales?.[r]?.id===n.teeth[0]?.[r+"_scale"],Ze[r]+"的分級標準前後不一致。");const i=Cp(n.history??[]),s=Number.isInteger(n.history_dropped)?n.history_dropped:0;return{teeth:n.teeth,exam:{date:t,stage:e},dropped:s+(i?Rp(i):0),history:i,version:Ea}}const $r=2,ca=n=>n.flatMap(t=>t.teeth);function Ry(n,t){const e=new Map(ca(t).map(l=>[l.tooth,l])),i={sites:[],implants:[],gone:[],goneDepth:{},returned:[],absent:[],implanted:[],unmeasured:0,grades:[],gradeSkips:[],mixed:ca(n)[0].report!==ca(t)[0].report};for(const l of ca(n)){const u=e.get(l.tooth);if(l.is_missing||u.is_missing){(l.is_missing&&u.is_missing?i.absent:l.is_missing?i.returned:i.gone).push(l.tooth);const f=Xn(l).flatMap(d=>d.pd??[]);!l.is_missing&&f.length&&(i.goneDepth[l.tooth]=Math.max(...f));continue}if(l.is_implant!==u.is_implant){i.implanted.push(l.tooth);continue}const h=l.is_implant?i.implants:i.sites;if(Bn.forEach((f,d)=>Qt(l,d).forEach((g,v)=>{const m=Qt(u,d)[v];if(g.pd===null||m.pd===null){l.is_implant||i.unmeasured++;return}const p=[Ji(l,g),Ji(u,m)];h.push({tooth:l.tooth,side:f,site:g.site,pd:[g.pd,m.pd],al:p.includes(null)?null:p,bop:g.bop===null||m.bop===null?null:[g.bop,m.bop]})})),!l.is_implant)for(const f of cn){if(l[f]===null||u[f]===null)continue;const d=f+"_scale";l[d]!==u[d]||l[d]===null?i.gradeSkips.includes(f)||i.gradeSkips.push(f):l[f]!==u[f]&&i.grades.push({tooth:l.tooth,kind:f,scale:l[d],grade:[l[f],u[f]]})}}const{sites:s}=i,r=l=>u=>u[l]?u[l][1]-u[l][0]:0,o=(l,u)=>s.filter(h=>u*r(l)(h)>=$r).sort((h,f)=>u*(r(l)(f)-r(l)(h))),a=l=>new Set(s.filter(u=>u.pd[l]>=nl).map(u=>u.tooth)).size,c=s.filter(l=>l.bop);return{...i,teeth:new Set(s.map(l=>l.tooth)).size,deep:[a(0),a(1)],deeper:o("pd",1),shallower:o("pd",-1),alMore:o("al",1),alLess:o("al",-1),alCompared:s.filter(l=>l.al).length,bop:[0,1].map(l=>c.filter(u=>u.bop[l]).length),bopCompared:c.length}}const zd=({date:n,stage:t})=>(n??"日期未記")+"　"+sh(t),Dp=n=>n.tooth+" "+Me(Bn.indexOf(n.side))+dn[bs.indexOf(n.site)],ua=(n,t,e)=>t.length?"<h3>"+n+"（"+t.length+" 點）</h3><ul>"+t.map(i=>"<li>"+Dp(i)+"　"+e.toUpperCase()+" <b>"+i[e][0]+" → "+i[e][1]+"</b></li>").join("")+"</ul>":"";function Cy(n,t){const e=n,i=[e.gone.length&&"後一次缺牙："+e.gone.map(a=>a in e.goneDepth?a+"（前一次最深 "+e.goneDepth[a]+" mm）":a).join("、"),e.returned.length&&"只有前一次標缺牙："+e.returned.join("、"),e.absent.length&&"兩次都缺牙："+e.absent.join("、"),e.implanted.length&&"只有一次標成植體："+e.implanted.join("、"),e.unmeasured&&"至少有一次沒量到："+e.unmeasured+" 點"].filter(Boolean),s='<div class="exams"><span>前一次<b>'+zd(t[0])+"</b></span><span>後一次<b>"+zd(t[1])+"</b></span></div>",r=i.length?"<h3>沒有拿來比的</h3><p>"+i.join("<br>")+"</p>":"";if(!e.sites.length)return s+'<p class="warn">兩次沒有同時量到的自然牙位點，沒辦法比較。</p>'+r;const o=e.sites.length-e.deeper.length-e.shallower.length;return s+'<div class="summaryBox"><b>PD ≥ '+nl+" mm："+e.deep[0]+" 顆 → "+e.deep[1]+" 顆</b><br>只算兩次都量到的位點，"+e.teeth+" 顆牙、"+e.sites.length+" 點<br>PD 變淺 "+$r+" mm 以上 "+e.shallower.length+" 點 · 變深 "+e.deeper.length+" 點 · 其餘 "+o+" 點差不到 "+$r+" mm<br>"+(e.alCompared?"AL 增加 "+$r+" mm 以上 "+e.alMore.length+" 點 · 減少 "+e.alLess.length+" 點（可比 "+e.alCompared+" 點）":"AL 沒有兩次都有的位點")+"<br>"+(e.bopCompared?"出血 "+e.bop[0]+" 點 → "+e.bop[1]+" 點（兩次都記了的 "+e.bopCompared+" 點）":"出血沒有兩次都記的位點")+'</div><p class="auditNote">同一點重量常差 1 mm，所以差 '+$r+" mm 以上才算變化。這個界線由 AI 提出，還沒有牙醫確認。"+(e.mixed?"兩次的報法不同，AL 一次是報的、一次是算的，請留意。":"")+"</p>"+ua("PD 變深",e.deeper,"pd")+ua("PD 變淺",e.shallower,"pd")+ua("AL 增加",e.alMore,"al")+ua("AL 減少",e.alLess,"al")+(e.grades.length?"<h3>分級不同</h3><ul>"+e.grades.map(a=>"<li>"+a.tooth+" "+Ze[a.kind]+"　<b>"+a.grade.join(" → ")+"</b>（"+ii(a.kind,a.scale).name+"）</li>").join("")+"</ul>":"")+(e.gradeSkips.length?'<p class="warn">'+e.gradeSkips.map(a=>Ze[a]).join("、")+"兩次用的分級標準不同或沒註明，數字不能直接比，所以沒有列。</p>":"")+(e.implants.length?"<h3>植體，不算進上面</h3><ul>"+e.implants.map(a=>"<li>"+Dp(a)+"　PD <b>"+a.pd.join(" → ")+"</b></li>").join("")+"</ul>":"")+r}function Py(n,t){return n.date&&t.date&&n.date!==t.date?n.date<t.date?0:1:n.stage&&t.stage&&n.stage!==t.stage?n.stage==="before"?0:1:null}const Dy=n=>n.n+"-"+n.j,rh=n=>n?n.spans.filter(t=>t.done).map(Dy):[],Lp=({at:n,label:t})=>(n?"停在 "+n.n+" "+Me(n.j)+"，":"")+"「"+t+"」";function Wa(n){if(!n)return null;if(n.asks?.length){const o=Lp(n.asks[0]),a=qr(n.maybeTooth);return{kind:n.asks[0].partial?"short":n.asks[0].open?"unsaid":"ask",id:"ask-"+o+"-"+(n.asks[0].since??0),text:o+"待確認"+(a&&"。"+a)}}const t=le(n.s),e=n.tail||"",i=Cs(n.s)==="pd",s=i?" 個數字":" 組";if((!t||t.wait)&&(i?/^[0-9①-⑩⑴-⑽]/:/^[0-9①-⑩]{2}/).test(e)&&!/^[₀-₉]/.test(n.marked.slice(-e.length)))return{kind:Pn(n.s).some(o=>String(o.tooth)===e)?"unsaid":"extra",id:"extra-"+n.s.h.length,text:(t?Me(t.j):"本象限")+"已經滿了，又多收到數字。"+(li(n.s).some(o=>!Ue(n.s)[n.s.leg].faces.some(a=>o===a.t.tooth+"-"+a.j))?"前一側沒有對齊過，可能漏報了一面。":"")+qr(n.maybeTooth)};if(n.early?.length)return{kind:"ask",id:"early-"+n.early[0],text:n.early[0]+"還沒有數字，前面可能漏報"};const r=/^[0-9①-⑩]$/.test(e);return!r&&(!t||t.wait||t.left===3)?null:{kind:r?"odd":"short",id:r?"odd-"+n.s.h.length:"short-"+t.t.tooth+"-"+t.j,text:!t||t.wait?"多一個數字":t.t.tooth+(t.j?" 內側":" 外側")+"還差 "+t.left+s+(r?"，還有一個數字沒有成對":"")}}const fr={ask:0,extra:0,unsaid:1500,odd:4e3,short:6e3};function Ly(n,t){const e=Wa(n);return e&&t>=fr[e.kind]?{...e,tone:e.kind==="short"?"wait":"count"}:null}const Hd=n=>n?"inner":"ready",Ip=({said:n,draft:t,doubt:e})=>!n||!t||e?"count":ro(t.s)?"end":"partway",Up=(n,t)=>n.length===1?[]:[1,2,3].map(e=>(t-1+e)%4+1),ul=(n,t)=>Up(n,t).find(e=>le(n[e-1]))??null,Iy=(n,t,{picked:e,fewWords:i}={})=>le(n[t-1]??n[0])||e===t&&!i?t:ul(n,t)??t,hl=n=>Pn(n).flatMap(Xn).filter(t=>t.pd!=null&&t.bop==null),Uy=(n,t)=>Up(n,t).find(e=>hl(n[e-1]).length)??null;function Ny(n){const t=hl(n);for(const e of t)e.bop=!1;return t.length}const wr=n=>!!le(n)&&ro(n),Oy=(n,t,e)=>t.trim()?!!e&&wr(e.s):wr(n),Fy=n=>n.filter(t=>t.unchecked),fs=n=>n.teeth.every(t=>!t.is_missing&&!t.is_implant&&!Ia(t)),ky=n=>n.spans.some(({n:t,j:e,p:i})=>Oi(Ni(je(n.s,t),e),i));function By({recording:n,typed:t,state:e,draft:i,live:s,doubt:r,fewWords:o,more:a}){return n?"stop":t.trim()?i?le(i.s)?"start":r||i.aside.length||i.maybeTooth.length||ky(i)?"look":"confirm":s?.asks?.[0]?.forgotten&&!o||s&&!s.asks?.length&&/^[0-9]$/.test(s.tail)?"start":"look":o&&!le(e)&&!a?"full":"start"}const zy={code:"Space",key:" "},Hy={code:"",key:"Enter"},Np=n=>!n.ctrlKey&&!n.altKey&&!n.metaKey&&!["Tab","Escape","Shift","Control","Alt","Meta","Unidentified","Process","Dead"].includes(n.key)&&!!(n.key||n.code),pr=(n,t)=>Np(t)&&(n.code&&t.code?n.code===t.code:n.key.toLowerCase()===(t.key||"").toLowerCase()),Ta=({key:n,code:t})=>n===" "?"空白鍵":{Enter:"Enter",PageDown:"Page Down",PageUp:"Page Up",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓"}[n]||(n?.length===1?n.toUpperCase():n||t),Op="perio.way",oh={pair:{name:"每點報 PD、AL",note:"SOP v3.0 的報法，一面六個數字。AL 照報的存。"},pd:{name:"每點只報 PD",note:"一面三個數字。有退縮才加報，例如「三二三 退縮一二一」，AL 由程式算。沒報牙齦邊緣時 AL 留空。"}};function Vy(){const n={route:"sop",report:"pair"};try{const t=JSON.parse(localStorage.getItem(Op))??{};gf(t.route)&&(n.route=t.route),Object.hasOwn(oh,t.report)&&(n.report=t.report)}catch{}return n}const Gy=n=>Pu[n[0].route].name+"，"+oh[Cs(n[0])].name;function Wy(n,t,e){const i={route:t[0].route,report:Cs(t[0])},s=t.some(c=>c.h.length),r=(c,l)=>Object.entries(l).map(([u,{name:h,note:f}])=>'<label class="way"><input type="radio" name="'+c+'" value="'+u+'"'+(u===i[c]?" checked":"")+(c==="report"&&s?" disabled":"")+"/><span><b>"+h+"</b><small>"+f+"</small></span></label>").join("");n("<h2>報法</h2><p>預設照 SOP v3.0。其他選項由 AI 提出，還沒有牙醫確認。</p><h3>順序</h3>"+r("route",Pu)+"<p>換順序不會動到已經記好的數字。</p><h3>每點報什麼</h3>"+r("report",oh)+(s?"<p>這份紀錄已經有數字，中途不能換。同一串數字在兩種報法裡意思不同。</p>":"")+'<button class="solid" id="useWay">套用</button>');const o=document.getElementById("modal"),a=c=>o.querySelector('[name="'+c+'"]:checked').value;document.getElementById("useWay").onclick=()=>{const c={route:a("route"),report:a("report")};try{localStorage.setItem(Op,JSON.stringify(c))}catch{}if(c.route===i.route&&c.report===i.report)return o.close();const l=structuredClone(t);if(c.report!==i.report)for(const u of l.flatMap(h=>h.teeth))u.report=c.report;e(el(l,c.route))}}const Fp="perio.scales";function dl(){const n={...yc};try{const t=JSON.parse(localStorage.getItem(Fp))??{};for(const e of cn)Object.hasOwn(xr[e],t[e])&&(n[e]=t[e])}catch{}return n}function jy(n,t){try{localStorage.setItem(Fp,JSON.stringify({...dl(),[n]:t}))}catch{}}const kp=(n,t,e)=>{for(const i of n.flatMap(s=>s.teeth))i[t+"_scale"]=e;return n};function Bp(){const n=dl(),t=[1,2,3,4].map(i=>So(i));for(const i of cn)kp(t,i,n[i]);const e=Vy();return el(yf(t,e.report),e.route)}const Xy=(n,t)=>{const e=ii(t,n[t+"_scale"]);return n[t]+"，"+e.grades.find(([i])=>i===n[t])[1]+"（"+e.name+"）"},$y={buccal:"外側",lingual:"內側",mesial:"近心",distal:"遠心"},zp=n=>n.furcation===null?"":n.furcation_sites?Object.entries(n.furcation_sites).map(([t,e])=>$y[t]+" "+e+" 級").join("、"):"入口未記";function qy(n,t){const e=n.teeth[0][t+"_scale"];return Ze[t]+"<small"+(e===null?' class="warn"':"")+">"+ii(t,e).name+"</small>"}function Yy(n,t){return n.is_missing||t==="furcation"&&(!Es(n)||n.is_implant)?' title="不適用">—':n.unsure?.includes(t)?' class="unsure" title="舊檔寫 0，看不出有沒有檢查">0？':n[t]===null?' title="未記">未記':' class="filled" title="'+Xy(n,t)+(t==="furcation"?"。"+zp(n):"")+'">'+n[t]}function Ky(n,t){const e=new Map;for(const i of cn){if(i==="furcation"&&(!Es(t)||t.is_implant))continue;const s=ii(i,t[i+"_scale"]),r=document.createElement("label"),o=document.createElement("select");r.className="gradeField",r.append(Ze[i]+"（"+s.name+"）",o),o.id=i,o.add(new Option("未記",""));for(const[a,c]of s.grades)o.add(new Option(a+"　"+c,a));if(o.value=t[i]??"",n.append(r),t.unsure?.includes(i)){const a=document.createElement("small");a.className="warn",a.textContent="舊檔寫 0，看不出有沒有檢查，請確認。",n.append(a)}i==="furcation"&&t.furcation!==null&&n.append(Object.assign(document.createElement("small"),{textContent:zp(t)+"。說「16 外側根叉二」可以記入口。"})),e.set(i,o)}return()=>{const i={};for(const[s,r]of e){const o=ii(s,t[s+"_scale"]).grades.find(([a])=>String(a)===r.value)?.[0]??null;o!==t[s]&&(i[s]=o)}return i}}function Zy(n){const t=n.flatMap(e=>e.teeth);return cn.map(e=>{const i=t.filter(r=>r.unsure?.includes(e)).length,s=t[0][e+"_scale"]===null;return(i?'<p class="warn">'+Ze[e]+"有 "+i+" 顆是舊檔的 0，看不出有沒有檢查，會標成「0？」。</p>":"")+(s?'<p class="warn">'+Ze[e]+"沒有註明分級標準，匯入後請按「分級標準」選擇。</p>":"")}).join("")}function Jy(n,t,e){const i=a=>t.flatMap(c=>c.teeth).filter(c=>c[a]).length;n("<h2>分級標準</h2><p>同一個數字在不同標準裡意思不同。選好後會記在匯出檔，這台裝置的新紀錄也會沿用。</p>"+cn.map(a=>{const c=t[0].teeth[0][a+"_scale"];return'<label class="gradeField">'+Ze[a]+'<select data-kind="'+a+'">'+(c===null?'<option value="">標準未註明</option>':"")+Object.entries(xr[a]).map(([l,u])=>'<option value="'+l+'"'+(l===c?" selected":"")+">"+u.name+"</option>").join("")+'</select></label><div data-about="'+a+'"></div>'}).join("")+'<button class="solid" id="useScales">套用</button>');const s=document.getElementById("modal"),r=[...s.querySelectorAll("[data-kind]")],o=a=>{const c=a.dataset.kind,l=ii(c,a.value),u=s.querySelector('[data-about="'+c+'"]'),h=t[0].teeth[0][c+"_scale"],f=i(c),d=document.createElement("ul");u.replaceChildren(Object.assign(document.createElement("small"),{textContent:l.note}));for(const[g,v]of l.grades)d.append(Object.assign(document.createElement("li"),{textContent:g+"："+v}));u.append(d),f&&a.value!==(h??"")&&u.append(Object.assign(document.createElement("p"),{className:"warn",textContent:h===null?"已記的 "+f+" 顆數字不變，會當成用這套標準記的。":"數字不能直接換算，已記的 "+f+" 顆會改回未記，請重新分級。可按復原。"}))};for(const a of r)a.onchange=()=>o(a),o(a);document.getElementById("useScales").onclick=()=>{let a=structuredClone(t),c=!1;for(const{dataset:l,value:u}of r){const{kind:h}=l,f=t[0].teeth[0][h+"_scale"];if(u&&(jy(h,u),u!==f)){if(c=!0,f!==null)for(const d of a.flatMap(g=>g.teeth))d[h]&&Mr(d,h,null);kp(a,h,u)}}c?e(a):s.close()}}function Qy(n,t,e){const i=cn.map(r=>[r,Eo(t,r)]).filter(([,r])=>r.length);if(!i.length)return n("<h2>其餘正常</h2><p>本象限的動搖度和根叉都已經記好了。</p>");const s=i.map(([r])=>[r]);i.length>1&&s.push(cn),n("<h2>其餘正常 · "+(t.q?"Q"+t.q:"全口")+"</h2><p>只有真的檢查過而且正常的牙才能補成 0。沒檢查的請留著「未記」。</p>"+i.map(([r,o])=>"<p><b>"+Ze[r]+"未記：</b>"+o.map(a=>a.tooth).join("、")+"</p>").join("")+'<div class="row restRow">'+s.map((r,o)=>'<button class="'+(o===s.length-1?"solid":"")+'">'+(r.length>1?"兩項都":Ze[r[0]]+"其餘")+"正常</button>").join("")+"</div>"),document.getElementById("modal").querySelectorAll(".restRow button").forEach((r,o)=>r.onclick=()=>{const a=structuredClone(t);for(const c of s[o])Lu(a,c);e(a)})}const Js="perio.record.",Vd="perio.keep",Gd=36e5,tS=12,ja=30,ah=[[1,"1 小時"],[4,"4 小時"],[12,"12 小時"],[72,"3 天"],[168,"7 天"]],cc=n=>ah.find(([t])=>t===n)[1];function eS(n,t=Date.now){const e=s=>n.removeItem(Js+s),i={hours(){const s=Number(n.getItem(Vd));return ah.some(([r])=>r===s)?s:tS},setHours:s=>n.setItem(Vd,String(s)),isExpired:s=>t()-s>i.hours()*Gd,get(s){let r;try{r=JSON.parse(n.getItem(Js+s))}catch{}return Number.isFinite(r?.at)?(r.at=Math.min(r.at,t()),i.isExpired(r.at)?(e(s),null):r):(e(s),null)},put(s,r){const o=t();return n.setItem(Js+s,JSON.stringify({...r,at:o})),o},drop:e,list(){return Array.from({length:n.length},(r,o)=>n.key(o)).filter(r=>r?.startsWith(Js)).map(r=>r.slice(Js.length)).map(r=>({id:r,record:i.get(r)})).filter(r=>r.record).sort((r,o)=>o.record.at-r.record.at)},expiredBy:s=>i.list().filter(({record:r})=>t()-r.at>s*Gd),clear:()=>i.list().forEach(({id:s})=>e(s)),wasRemoved:(s,r)=>s.storageArea===n&&(s.key===null||s.key===Js+r&&s.newValue===null)};return i}const nS=400,he=n=>document.getElementById(n),gs="perio.tab",iS=500,uc=6e4,sS=5e6,hc=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),Vr=n=>new Date(n).toLocaleString("zh-TW",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}),rS=n=>new Date(n).toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit",hour12:!1}),oS=n=>({data:Ts(n),route:n[0].route,sections:n.map(t=>({leg:t.leg,at:t.at,h:t.h,loose:li(t),late:lr(t),straddled:!!t.straddled,unchecked:!!t.unchecked}))});function aS({data:n,route:t,sections:e=[]}){const i=el(Tf(n,[],dl()),gf(t)?t:"sop",e);return i.forEach((s,r)=>{const o=e[r]??{},a=l=>l.n+"-"+l.j+"-"+l.p,c=new Set(s.h.map(a));o.h?.length===s.h.length&&new Set(o.h.map(a)).size===s.h.length&&o.h.every(l=>c.has(a(l)))&&(s.h=o.h.map(({n:l,j:u,p:h})=>({n:l,j:u,p:h}))),vr(s,o.loose??[]),tl(s,o.late??[]),o.straddled&&(s.straddled=!0),o.unchecked&&(s.unchecked=!0)}),i}async function Hp(n){if(n.size>sS)throw Error("檔案超過 5 MB。");let t;try{t=JSON.parse(await n.text())}catch{throw Error("無法解析 JSON，原紀錄未變更。")}const{teeth:e,...i}=Ay(t);return{...i,all:Tf(e,[],dl())}}function Gr(n,t,e=!1){return navigator.locks?new Promise(i=>{const s=new AbortController,r=setTimeout(()=>s.abort(),1500);let o=!1;navigator.locks.request(gs+"."+n,e?{steal:e}:{signal:s.signal},()=>(clearTimeout(r),o=!0,new Promise(a=>i(a)))).catch(a=>o?t():i(a.name==="AbortError"?null:()=>{}))}):Promise.resolve(()=>{})}async function Wd(){const{held:n=[]}=await navigator.locks?.query()??{};return new Set(n.map(t=>t.name.slice(gs.length+1)))}function lS(n){let t=null,e=null;if(n.save)try{e=sessionStorage,t=eS(localStorage),t.hours()}catch{t=null}let i=null,s=()=>{},r=!0,o=[],a=0,c="",l=Ga(),u=!1,h=null,f=[],d=0,g=new Set,v=null,m=null,p=Date.now(),M=!1,S=!1,_=!1,A=!1,b=!1;const R=({all:j,text:ft})=>!!ft.trim()||!!f.length||!!l.date||!!l.stage||!j.every(fs);function w(){const j=he("saved");if(j.classList.toggle("warn",S),!t)return j.textContent="僅此頁，請匯出備份";if(S)return j.textContent="沒有存到，請匯出備份";const ft=document.createElement("span"),gt=document.createElement("b"),P=n.read().text.trim();ft.className="wide",ft.textContent="，沒用就自動清除。限模擬資料",gt.textContent=M?$({exam:l,started:h,all:n.read().all})+"。":"",j.replaceChildren(gt,(P&&M?"草稿已存，還沒確認":M?"已存":"自動存")+"，留 "+cc(t.hours()),ft)}function x(){if(clearTimeout(m),m=null,!t||r)return;const j=n.read();p=Date.now(),R(j)&&(h??=p);try{R(j)?t.put(i,{v:1,...oS(j.all),q:j.q,exam:l,dated:u,started:h,history:f,dropped:d,draft:j.text.trim()?{text:j.text,by:[...g],flagged:[...j.flagged],missed:[...j.missed]}:null}):t.drop(i),M=R(j),S=!1}catch{S=!0}w()}function y(j,ft){!j.length&&!ft||(f.push({at:new Date().toISOString(),by:g.size?[...g]:["tap"],...v&&{written:v},...ft,changes:j}),d+=Rp(f))}function D(){if(r)return;const{all:j,q:ft,text:gt}=n.read(),P=j.length!==o.length||j.some((J,lt)=>J!==o[lt]);if(P){const J=o.every(fs);y(gy(o,j).filter(lt=>lt.tooth||!J)),o=j.slice(),!u&&!j.every(fs)&&(l={...l,date:l.date??Hr()},u=!0)}const T=P||ft!==a||c&&!gt.trim(),G=gt!==c;a=ft,c=gt,gt.trim()||(g.clear(),v=null),T?x():G&&!m&&(m=setTimeout(x,iS))}function U(j,ft){r=!0,_=!1,clearTimeout(m),m=null,l=j.exam??Ga(),u=j.dated??!!l.date,h=j.started??null,f=j.history??[],d=j.dropped??0,n.load(j);const gt=n.read();if(o=gt.all.slice(),a=gt.q,c=gt.text,g=new Set(j.draft?.by??[]),v=null,r=!1,!ft)return x();p=ft,M=!0,w()}const O=()=>U({all:Bp(),q:1});function X(j){const ft=Cp(j.history??[]),{date:gt=null,stage:P=null}=j.exam??{},T=j.draft;return{all:aS(j),q:[1,2,3,4].includes(j.q)?j.q:1,exam:{date:ih(gt)?gt:null,stage:Object.hasOwn(eo,P)?P:null},dated:!!j.dated,started:Number.isFinite(j.started)?j.started:Date.parse(ft?.[0]?.at)||j.at,history:ft??[],dropped:j.dropped||0,draft:T?.text?.trim()?{text:T.text,by:T.by??[],flagged:T.flagged??[],missed:T.missed??[]}:null}}const F=j=>{try{return X(j)}catch{return null}};async function L(j,ft){const gt=t.get(j),P=gt&&F(gt);if(!P)return!1;const T=await Gr(j,et,ft);return T?(V(),i=j,s=T,e.setItem(gs,i),U(P),!0):!1}function V(){x(),s()}async function z(){const j=hc(),ft=await Gr(j,et);V(),i=j,s=ft??(()=>{}),e.setItem(gs,i),O()}async function et(){r=!0,clearTimeout(m),i=hc(),e.setItem(gs,i),s=await Gr(i,et)??(()=>{}),O(),n.dialog("<h2>這份紀錄搬走了</h2><p>它已經在另一個分頁打開，請到那裡繼續。這個分頁現在是空白的。</p>")}function st(){const j=cc(t.hours());O(),n.dialog("<h2>紀錄已自動清除</h2><p>這份紀錄超過 "+j+"沒有使用，已經從這台裝置清掉。要改保留多久，請到「紀錄管理」。</p>")}function tt(){if(r||!t)return;const j=n.read();j.busy?p=Date.now():t.isExpired(p)&&R(j)&&st(),t.list()}function ut(j){return j.preventDefault?.(),j.stopImmediatePropagation?.(),!0}function ht(j){return j.key==="Tab"&&(A=!0),A?!1:(j.repeat||n.refuse?.(),ut(j))}function mt(j,ft){if(r||!t)return!1;if(_&&!he("modal").open&&(_=!1),_)return ft&&ht(j);const gt=n.read();if(gt.busy)return!1;if(t.isExpired(p))tt();else if(R(gt)&&Q(p))pt();else return Date.now()-p<=uc||(M?x():p=Date.now()),!1;return b=!ft,ft&&_?ht(j):ut(j)}const Ot=j=>(b=!1,mt(j,!0)),Q=j=>Date.now()-j>ja*uc;function $({exam:j,started:ft,all:gt}){const P=ft&&Hr(new Date(ft));return(j.date?"檢查日期 "+j.date:gt?.every(fs)?"新紀錄":"檢查日期未記")+(j.stage?"，"+eo[j.stage]:"")+(ft?"，"+(P===j.date?rS(ft):Vr(ft))+" 開始":"")}function pt(j=!1){const ft=Q(p),gt=n.read(),P=Yr(gt.all);if(n.dialog((ft?"<h2>還是同一位嗎？</h2><p>這份紀錄超過 "+ja+" 分鐘沒有使用。</p>":"<h2>接回剛才的紀錄</h2>")+"<p><b>"+$({exam:l,started:h,all:gt.all})+"</b><br>最後使用 "+Vr(p)+"<br>已量 "+P.done+" / "+P.total+" 點，停在 Q"+gt.q+"</p>"+(gt.text.trim()?'<p class="warn">還有一段草稿沒有確認'+(j?"，已經放回報數區":"")+"。它還不算紀錄，請核對後再寫入。</p>":"")+(l.date&&l.date!==Hr()?"<p>接著量的數值也會算在這個檢查日期。</p>":"")+'<button id="resume" class="solid">'+(ft?"同一位，接著做":"繼續這份紀錄")+'</button><button id="nextPatient">下一位，另開一份</button>'+(ft?"":'<button id="reviewOld">核對或清空</button>')+"<p>另開一份時，這一份會留在裝置上。</p>"),he("resume").onclick=()=>{_=!1,x(),he("modal").close()},he("nextPatient").onclick=z,!ft)return he("reviewOld").onclick=()=>{he("modal").close(),St()};_=!0,A=!1,he("close").remove()}const It=j=>{const ft=F(j);if(!ft)return null;const gt=Yr(ft.all);return $(ft)+"，"+gt.done+" / "+gt.total+" 點"+(ft.draft?"，有草稿還沒確認":"")+"，最後使用 "+Vr(j.at)};function yt(j,ft,gt){j.replaceChildren(...t.list().filter(P=>P.id!==i).map(({id:P,record:T})=>{const G=document.createElement("div"),J=document.createElement("span"),lt=It(T);if(G.className="savedRow",J.textContent=(lt??"有一份讀不出來，"+Vr(T.at))+(ft.has(P)?"。另一個分頁還開著":""),G.append(J),lt){const zt=document.createElement("button");zt.textContent=ft.has(P)?"搬到這裡":gt.open,zt.className=gt.main?"solid":"",zt.onclick=async()=>{zt.disabled=!0,!await L(P,ft.has(P))&&(zt.disabled=!1,J.textContent="這份打不開。可能剛被清除，或另一個分頁正在用。")},G.append(zt)}if(ft.has(P))return G;const rt=document.createElement("button");return rt.className="danger",rt.textContent="刪除",Pt(rt,"確定刪除？",()=>{t.drop(P),G.remove()}),G.append(rt),G}))}function Xt(){const j="perio.tab.v1."+location.pathname;try{const ft=JSON.parse(e.getItem(j));if(e.removeItem(j),!ft)return null;const gt=ft.places??ft.wrapped?.map(P=>({leg:+!!P}));return F({...ft,sections:gt?.map((P,T)=>({...P,loose:ft.loose?.[T],unchecked:ft.unchecked?.[T]}))})}catch{return null}}async function Jt(){if(o=n.read().all.slice(),!t)return r=!1,w();let j=e.getItem(gs),ft=j&&await Gr(j,et);ft?i=j:(j=null,i=hc(),ft=await Gr(i,et)),s=ft??(()=>{}),e.setItem(gs,i);const gt=j&&t.get(j),P=gt&&F(gt)||Xt();if(r=!1,o=n.read().all.slice(),addEventListener("pagehide",()=>m&&x()),document.addEventListener("visibilitychange",()=>document.hidden?m&&x():tt()),addEventListener("pointerdown",G=>{b=!1,mt(G,!1)},!0),addEventListener("keydown",Ot,!0),addEventListener("keyup",G=>_&&!A&&G.preventDefault(),!0),addEventListener("click",G=>{b?ut(G):mt(G,!1),b=!1},!0),addEventListener("storage",G=>{t.wasRemoved(G,i)&&M&&!n.read().busy?(O(),n.dialog("<h2>紀錄已清除</h2><p>另一個分頁清除了這台裝置上的紀錄，或這份已經超過保留時間。</p>")):w()}),setInterval(tt,uc/2),w(),P)return U(P,gt?.at),pt(!0);const T=await Wd();!t.list().some(G=>G.id!==i)||R(n.read())||he("modal").open||(n.dialog('<h2>這台裝置上有先前的紀錄</h2><p>選一份繼續，或開新的一份。沒選的會留到保留時間到為止。</p><div id="others"></div><button id="newRecord">開新的一份</button>'),yt(he("others"),T,{open:"繼續這份",main:!0}),he("newRecord").onclick=()=>he("modal").close(),_=!0,A=!1)}const N=()=>'<div class="examFields"><label>檢查日期<input type="date" id="examDate" max="'+Hr()+'"/></label><label>術前或術後<select id="examStage"><option value="">未選</option>'+Object.entries(eo).map(([j,ft])=>'<option value="'+j+'">'+ft+"</option>").join("")+'</select></label><small id="examNote" class="warn" role="status"></small></div>';function _t(){const j=he("examDate"),ft=he("examStage"),gt=P=>{const T={},G={};for(const J of["date","stage"])P[J]!==l[J]&&(T["exam_"+J]=l[J],G["exam_"+J]=P[J]);Object.values(T).some(Boolean)&&y([{from:T,to:G}]),l=P,u=!0,x()};j.value=l.date??"",ft.value=l.stage??"",j.onchange=()=>{const P=j.value>Hr()||!!j.validity?.badInput;if(he("examNote").textContent=P?"日期不對或晚於今天，沒有更改。":"",P)return j.value=l.date??"";gt({...l,date:j.value||null})},ft.onchange=()=>gt({...l,stage:ft.value||null})}function St(){if(!n.idle()||(n.dialog("<h2>全口核對</h2>"+wf(n.read().all)+'<div id="unchecked"></div>'+N()+'<div class="fileActions"><button id="saveFile" class="solid">匯出備份</button><button id="importFile">匯入 JSON</button><button id="compare">前後比較</button><button id="changes">修改紀錄</button>'+(t?'<button id="another">下一位，另開一份</button>':"")+'<button class="danger" id="resetChart">清除</button></div>'+(t?'<label class="keep">沒有使用多久就自動清除<select id="keep">'+ah.map(([gt,P])=>'<option value="'+gt+'">'+P+"</option>").join("")+'</select></label><p class="auditNote">紀錄、草稿和修改紀錄都存在這台裝置的瀏覽器裡，沒有加密，也不會傳出去。別人用同一個瀏覽器就看得到。共用裝置用完請按「清除」。只能放模擬資料。</p><div id="others"></div>':'<p class="auditNote">這個頁面不會自動存，關掉前請匯出完整版。只能放模擬資料。</p>')),n.jump(),_t(),he("saveFile").onclick=n.exportFile,he("importFile").onclick=n.importFile,he("compare").onclick=Dt,he("changes").onclick=Zt,he("resetChart").onclick=Ut,!t))return;he("another").onclick=z,he("keep").value=t.hours();const j=he("others"),ft=async()=>{const gt=await Wd();j.isConnected&&(yt(j,gt,{open:"打開"}),j.childElementCount&&j.prepend(Object.assign(document.createElement("h3"),{textContent:"這台裝置上的其他紀錄"})))};he("keep").onchange=()=>{const gt=+he("keep").value,P=()=>{try{t.setHours(gt)}catch{S=!0}w()},T=t.expiredBy(gt).filter(J=>J.id!==i).length;if(!T)return P(),ft();const G=cc(gt);n.dialog("<h2>保留時間改成 "+G+"？</h2><p>這台裝置上另外 "+T+" 份已經超過 "+G+'沒有使用，改了會馬上刪除，找不回來。</p><button id="shorten" class="danger">改成 '+G+"，刪除 "+T+' 份</button><button id="keepLonger">不要改</button>',{deletes:!0}),he("shorten").onclick=()=>{P(),St()},he("keepLonger").onclick=St},ft()}function Pt(j,ft,gt){const P=j.textContent;let T=null;j.onclick=()=>{if(T===null){for(const G of he("modal").querySelectorAll("[data-sure]"))G.undo();T=performance.now(),j.dataset.sure="",j.textContent=ft,he("close")?.focus({preventScroll:!0})}else performance.now()-T>nS&&gt()},j.undo=()=>{T=null,delete j.dataset.sure,j.textContent=P}}function Ut(){if(!n.idle())return;const j=t?t.list().filter(ft=>ft.id!==i).length:0;n.dialog('<h2>清除紀錄</h2><p>清掉的紀錄、草稿和修改紀錄都找不回來。要留著請先匯出完整版。</p><button id="erase" class="danger">清空這一份</button>'+(t?'<button id="eraseAll" class="danger">全部清除'+(j?"，含另外 "+j+" 份":"")+'</button><p class="auditNote">「全部清除」會清掉這台裝置上的每一份，其他開著的分頁也會清空，正在錄音的分頁除外。按鍵、提示音等設定和離線語音模型會留著。</p>':""),{deletes:!0}),Pt(he("erase"),"再按一次，清空這一份",O),t&&Pt(he("eraseAll"),"再按一次，全部清除",()=>{t.clear(),O()})}function Zt(){n.dialog('<h2>修改紀錄</h2><p>程式沒有帳號，只知道在這台裝置上什麼時候改了哪裡，不知道是誰改的。完整版匯出會帶著這份紀錄。</p><div class="examFields"><label>牙位<select id="onlyTooth"><option value="">全部</option></select></label><label class="tick"><input type="checkbox" id="onlyFixes"/>只看改掉原有數值的</label></div><div id="log"></div>');const j=new Set(f.flatMap(gt=>gt.changes.map(P=>P.tooth)).filter(Boolean));for(const gt of[...j].sort((P,T)=>P-T))he("onlyTooth").add(new Option(gt+" 號牙",gt));const ft=()=>{const gt=+he("onlyTooth").value,P=he("onlyFixes").checked,T=f.map(G=>({e:G,changes:G.changes.filter(J=>(!gt||J.tooth===gt)&&(!P||lc(J)))})).filter(({e:G,changes:J})=>J.length||!gt&&!P&&G.sites).reverse();he("log").replaceChildren(...T.map(({e:G,changes:J})=>{const lt=document.createElement("details"),rt=document.createElement("summary"),zt=J.filter(lc).length,at=J.length-zt;rt.textContent=Vr(G.at)+"　"+Sy(G)+"　"+[G.sites!==void 0&&"帶入 "+G.sites+" 點",at&&"新增 "+at+" 處",zt&&"改 "+zt+" 處"].filter(Boolean).join("、"),lt.append(rt);const At=()=>{if(lt.childElementCount>1)return;const Nt=document.createElement("ul");Nt.append(...J.map(xt=>Object.assign(document.createElement("li"),{textContent:yy(xt),className:lc(xt)?"fixed":""}))),lt.append(Nt)};return lt.ontoggle=At,J.length&&J.length<=6&&(lt.open=!0,At()),lt})),T.length||(he("log").textContent=f.length?"沒有符合的修改。":"還沒有修改。"),d&&he("log").append(Object.assign(document.createElement("p"),{textContent:"更早的 "+d+" 處已經刪掉，因為紀錄太長。"}))};he("onlyTooth").onchange=he("onlyFixes").onchange=ft,ft()}function Dt(){const j=n.read(),ft=t?t.list().filter(at=>at.id!==i):[],gt=[null,null];let P=null;const T='<option value="">請選擇</option><option value="file">選檔案</option>'+(j.all.every(fs)?"":'<option value="now">目前這份</option>')+ft.map(({id:at,record:At})=>[at,It(At)]).filter(([,at])=>at).map(([at,At])=>'<option value="'+at+'">裝置上：'+At+"</option>").join("");n.dialog("<h2>前後比較</h2><p>選兩次檢查。程式不知道是不是同一位病人，請自己核對。</p>"+[0,1].map(at=>'<div class="pick"><label>第 '+(at+1)+' 份<select data-source="'+at+'">'+T+'</select></label><input type="file" data-file="'+at+'" accept=".json,application/json" aria-label="第 '+(at+1)+' 份的檔案"/><small data-note="'+at+'" role="status"></small></div>').join("")+'<div id="result"></div>');const G=he("modal"),J=(at,At)=>G.querySelector("[data-"+at+'="'+At+'"]'),lt=()=>{if(!gt[0]||!gt[1])return he("result").replaceChildren();const at=Py(gt[0].exam,gt[1].exam),[At,Nt]=P??at===1?[gt[1],gt[0]]:gt,xt=[at===null&&"看不出哪一次在前，請確認順序，不對就按「前後對調」。",at!==null&&P!==null&&P!==(at===1)&&"現在的順序和檢查日期或術前術後相反。",At.exam.stage==="after"&&Nt.exam.stage==="before"&&"前一次是術後、後一次是術前，請核對有沒有選錯。",JSON.stringify(Ts(At.all))===JSON.stringify(Ts(Nt.all))&&"兩份的內容一樣，可能選到同一份。"].filter(Boolean);he("result").innerHTML=xt.map(Ft=>'<p class="warn">'+Ft+"</p>").join("")+Cy(Ry(At.all,Nt.all),[At.exam,Nt.exam])+'<button id="flip">前後對調</button>',he("flip").onclick=()=>{P=!(P??at===1),lt()}},rt=at=>{const At=J("source",at).value,Nt=J("file",at);if(P=null,gt[at]=null,Nt.hidden=At!=="file",J("note",at).textContent="",!At)return lt();if(At==="now")gt[at]={all:j.all,exam:l};else if(At!=="file"){const xt=t.get(At);gt[at]=xt&&F(xt)}else if(Nt.files[0])return zt(at,Nt.files[0]);lt()},zt=async(at,At)=>{try{const Nt=await Hp(At);if(J("file",at)?.files[0]!==At)return;gt[at]=Nt,J("note",at).textContent=(Nt.exam.date??"沒有檢查日期")+"，"+sh(Nt.exam.stage)}catch(Nt){J("note",at)&&(J("note",at).textContent=Nt.message)}he("result")&&lt()};for(const at of[0,1])J("source",at).onchange=J("file",at).onchange=()=>rt(at);j.all.every(fs)||(J("source",1).value="now"),rt(0),rt(1)}return{start:Jt,sync:D,write:x,manage:St,clearDialog:Ut,historyDialog:Zt,compareDialog:Dt,examHtml:N,wireExam:_t,from:j=>g.add(j),guardKey:Ot,isAsking:()=>_&&he("modal").open,lastUsed(j){x(),p=j},byKey:()=>v="key",atRisk:({busy:j,text:ft})=>j||(!t||S)&&!!ft.trim(),file:()=>Ty(n.read().all,{exam:l,history:f,dropped:d}),fileName:()=>wy(l),take({all:j,exam:ft,history:gt,dropped:P}){const T=[...gt??[]];T.push({at:new Date().toISOString(),by:["import"],sites:Yr(j).done,changes:[]}),U({all:j,q:j.length===1?Math.floor((le(j[0])?.t.tooth??11)/10):j.find(G=>le(G))?.q??1,exam:ft,dated:!0,history:T,dropped:P})}}}const An=(n,t,e,i="")=>{const s=Object.assign(document.createElement(t),{textContent:e,className:i});return n.append(s),s},cS=n=>Math.floor(n/10),uS=({n,j:t,p:e})=>n+" "+Me(t)+kn(t,e),jd=n=>n.map(t=>uS(t.depth)+" "+[...String(t.n)].join("/")).join("、");function hS(n,t){const{asks:e}=n,[i]=e,{items:s}=i,r=(i.no?"未":"")+(i.what??"出血"),o=e.flatMap(u=>u.items),a=[],c=document.createElement("section");if(c.className="ask",i.choices){An(c,"b",i.note),i.at?An(c,"small","停在 "+i.at.n+" "+Me(i.at.j)):i.label&&An(c,"small","聽到的是「"+i.label+"」");for(const{label:u,text:h}of i.choices)An(c,"button",u).onclick=()=>t(h);return c}const l=u=>{const{n:h,depth:f}=s[u],d=u===s.length-1,g=s.slice(0,u).map(M=>M.n);c.replaceChildren(),An(c,"b",d&&!f?h+" 號牙哪裡"+r+"？":d?"「"+i.label+"」的 "+h+" 是深度，還是 "+h+" 號牙？":"前面的 "+h+" 是深度，還是 "+h+" 號牙？"),d&&e.length>1&&An(c,"small","共 "+e.length+" 處要確認，先看第一處。"),g.length&&An(c,"small",(f?h+" 選牙號的話，":"")+"會接著問前面的 "+g.join("、")+"。"),f&&(An(c,"button",(u?"都是深度，記成 ":"深度，記成 ")+jd(s.slice(0,u+1))).onclick=()=>t(El(n,[i],a)),d&&e.length>1&&e.every(M=>M.items.length)&&o.every(M=>M.depth)&&(An(c,"button","全部 "+e.length+" 處都是深度").onclick=()=>t(El(n,e)),An(c,"small",jd(o)))),An(c,"span",h+" 號牙，請點選"+r+"的位點，可複選");const v=new Set,m=An(c,"div","","askSites");for(const M of[0,1])for(const S of Zi(cS(h),M)){const _=Me(M)+kn(M,S),A=An(m,"button",_);A.setAttribute("aria-pressed",!1),A.onclick=()=>{v.delete(_)||v.add(_),A.setAttribute("aria-pressed",v.has(_)),p.disabled=!v.size}}const p=An(c,"button","記為 "+h+" 號牙"+r);p.disabled=!0,p.onclick=()=>{a[u]=[...v],u?l(u-1):t(El(n,[i],a))}};return l(s.length-1),c}const dS={fewWords:!0,available:()=>!0,ready:ug,load:Bf,async start(n){let t=!1;const e=await hg(n.text,i=>t?n.ended(i):n.broken(i),n.capture,{guarded:n.guarded});return{stop(){t=!0,e.stop()},mark:e.mark,hold:e.hold,release(){e.release(),n.resumed?.()}}}},Xd={"not-allowed":"麥克風沒有開放使用，請到瀏覽器設定允許","service-not-allowed":"這個瀏覽器不允許使用語音辨識","audio-capture":"找不到麥克風","language-not-supported":"這個瀏覽器不支援中文語音",network:"網路斷線，瀏覽器語音無法使用"},$d=()=>globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition,fS={fewWords:!1,available:()=>!!$d(),ready:()=>!0,load:async()=>{},async start(n,{quiet:t=15e3,retry:e=150,limit:i=3,closing:s=4e3}={}){const r=/Android/i.test(globalThis.navigator?.userAgent||"");let o="",a="",c=!1,l=!1,u=!1,h=!1,f=!1,d,g=0,v,m;const p=()=>[o,a].filter(Boolean).join(" ");function M(w){u||(u=!0,clearTimeout(m),w(),d?.())}function S(w){clearTimeout(m),m=setTimeout(()=>{try{w.abort?.()}catch{}A(w,"")},t)}function _(){h&&(h=!1,n.resumed?.())}function A(w,x){if(u||w!==v)return;v=null,clearTimeout(m);const y=!!a.trim();o=p(),a="";const D=c;if(c=!1,l)return M(()=>n.ended(D?"保留未定稿語音，請逐點核對":void 0));if(Xd[x])return M(()=>n.broken(Xd[x]));if(f)return d?.();if(g=y||n.resting?.()?0:g+1,g>=i)return M(()=>n.broken("一段時間沒有聽到聲音，已停止聆聽"));h=!0,n.paused?.(r&&y),m=setTimeout(b,e)}function b(){try{R()}catch{M(()=>n.broken("瀏覽器語音無法重新啟動"))}}function R(){const w=v=new($d());let x="";w.lang="zh-TW",w.continuous=!r,w.interimResults=!0,w.onstart=()=>w===v&&_(),w.onresult=y=>{if(u||w!==v)return;_(),!l&&!f&&S(w);const D=Array.from(y.results).filter(O=>O[0].transcript.trim()),U=r?D.slice(-1):D;a=U.map(O=>O[0].transcript).join(" "),c=U.some(O=>!O.isFinal),n.text(p(),[])},w.onerror=y=>x=y.error,w.onend=()=>A(w,x),S(w),w.start()}try{R()}catch(w){throw u=!0,clearTimeout(m),w}return n.capture&&globalThis.navigator?.mediaDevices?.getUserMedia({audio:!0}).then(w=>{u?w.getTracks().forEach(x=>x.stop()):n.capture(w,!0)}).catch(()=>{}),{stop(){if(l||u)return;l=!0;const w=v;if(!w)return M(()=>n.ended());clearTimeout(m),m=setTimeout(()=>A(w,""),s),w.stop()},hold(){if(l||u||f)return Promise.resolve();f=!0,clearTimeout(m);const w=v;return w?new Promise(x=>{d=x,m=setTimeout(()=>A(w,""),s),w.stop()}):Promise.resolve()},release(){l||u||!f||(f=!1,d=null,o=a="",g=0,h=!0,b())}}}},Is={web:fS,local:dS},lh={ready:{name:"開始聽了",notes:[[660,0,.08],[990,.1,.12]]},inner:{name:"開始聽了，從內側開始",notes:[[880,0,.06],[880,.1,.06],[1320,.2,.14]]},face:{name:"收到一面（三組）",notes:[[1320,0,.07]]},count:{name:"數量不對，或有地方要核對",notes:[[520,0,.16],[520,.22,.24]]},wait:{name:"一面還沒報完，正在等",volume:.12,notes:[[1100,0,.06],[880,.12,.1]]},partway:{name:"停止，這一側還有牙沒報",notes:[[740,0,.32]]},end:{name:"停止，這一側報完了",notes:[[990,0,.08],[660,.1,.12]]},side:{name:"這一側報滿了，等你確認",notes:[[990,0,.08],[990,.12,.08],[1320,.24,.16]]},rest:{name:"已暫停，說什麼都不記",notes:[[880,0,.1],[590,.13,.2]]},saved:{name:"已寫入",notes:[[660,0,.08],[830,.1,.08],[1100,.2,.16]]},lost:{name:"語音自己停了一下，正在接回",notes:[[440,0,.14]],always:!0},alarm:{name:"語音中斷，後面的數字沒有收到",notes:[0,.3,.6,1.1,1.4,1.7].map((n,t)=>[t%2?620:930,n,.24]),always:!0}},pS=.3,mS=n=>Math.max(...lh[n].notes.map(([,t,e])=>t+e));let ji,qd=0,fl=!1;try{fl=localStorage.getItem("perio.sound")==="off"}catch{}const Vp=()=>fl;function gS(n){fl=n;try{localStorage.setItem("perio.sound",n?"off":"on")}catch{}}function Pr(){try{ji??=new AudioContext,ji.state!=="running"&&ji.resume().catch(()=>{})}catch{}}function ze(n,t=1,e=!1){const{notes:i,always:s,volume:r=pS}=lh[n];if(fl&&!s&&!e||(Pr(),!ji))return!1;try{for(let o=0;o<t;o++){const a=Math.max(ji.currentTime+.01,qd);for(const[c,l,u]of i){const h=ji.createOscillator(),f=ji.createGain();h.frequency.value=c,f.gain.setValueAtTime(0,a+l),f.gain.linearRampToValueAtTime(r,a+l+.008),f.gain.setValueAtTime(r,a+l+u-.02),f.gain.linearRampToValueAtTime(0,a+l+u),h.connect(f).connect(ji.destination),h.start(a+l),h.stop(a+l+u)}qd=a+mS(n)+.07}return!0}catch{return!1}}const Li=()=>globalThis.speechSynthesis,_S=n=>n.lang.replace("_","-").toLowerCase(),xS=[/^(zh|cmn)-(hant-)?tw/,/^(zh|cmn)(?!-(hant-)?(hk|mo))/],Gp=()=>!!Li()&&typeof globalThis.SpeechSynthesisUtterance=="function";function Wp(n){const t=Li().getVoices().filter(e=>!n||e.localService);for(const e of xS){const i=t.filter(s=>e.test(_S(s)));if(i.length)return i.find(s=>s.localService)??i[0]}return null}try{Li()?.getVoices()}catch{}let pl=!1;try{pl=localStorage.getItem("perio.voice")==="off"}catch{}const Yd=()=>pl;function vS(n){pl=n,n&&Ri();try{localStorage.setItem("perio.voice",n?"off":"on")}catch{}}function jp(n=!1){return pl||!Gp()?!1:Li().getVoices().length>0?!!Wp(n):!n}let Kd=!1;function MS(){if(!(Kd||!Gp()))try{const n=new SpeechSynthesisUtterance(" ");n.volume=0,Li().speak(n),Kd=!0}catch{}}let rr=null;function Ri(){if(!rr)return;const{end:n}=rr;n(!1);try{Li().cancel()}catch{}}function no(n,{local:t=!1,start:e=3e3,perChar:i=450}={}){return Ri(),jp(t)?new Promise(s=>{let r;const o=c=>{rr?.end===o&&(clearTimeout(r),rr=null,s(c))},a=()=>{o(!1);try{Li().cancel()}catch{}};try{const c=new SpeechSynthesisUtterance(n),l=Wp(t);c.lang=l?.lang??"zh-TW",l&&(c.voice=l),c.rate=1.1,c.onstart=()=>{clearTimeout(r),r=setTimeout(a,2e3+n.length*i)},c.onend=()=>o(!0),c.onerror=()=>o(!1),rr={line:c,end:o},r=setTimeout(a,e),Li().resume?.(),Li().speak(c)}catch{rr={end:o},o(!1)}}):Promise.resolve(!1)}const ch="[0-9零〇一二兩三四五六七八九十]",Xp="[\\s、,，。.；;！!？?]",dc="(?<=^|"+Xp+"|"+ch+"|[好嗯喔哦啊恩血膿顆颗來来回牙報报過过對对號号])",fc="[了喔哦啊吧囉啦呀]*(?=$|"+Xp+"|"+ch+"{2})",yS=RegExp("(?<pause>(?<![不別别沒没有要])(?:暫停|暂停)(?:一下)?)|(?<go>(?:"+dc+"|(?<=我們|我们|那|請|请))(?:繼續|继续)"+fc+")|(?<yes>"+dc+"(?:確認|确认)(?:寫入|写入)?"+fc+")|(?<no>(?:"+dc+"|(?<=確認|确认))取消"+fc+")","g"),SS={go:"continue",yes:"confirm",no:"cancel"};function Mu(n,t=!1){let e="",i=0,s=!1;for(const{0:o,index:a,groups:c}of n.matchAll(yS)){const[l]=Object.entries(c).find(([,u])=>u!==void 0);if(s){if(l!=="go")continue;s=!1,i=a+o.length;continue}if(e+=n.slice(i,a)+" ",i=a+o.length,l==="pause")s=!0;else if(l!=="go"||t)return{text:yu(e),resting:s,order:SS[l],after:n.slice(i).trim(),during:""}}const r=n.slice(i);return{text:yu(s?e:e+r),resting:s,order:null,after:"",during:s?r.trim():""}}function $p(n){const{order:t,after:e,text:i,resting:s}=Mu(n,!0);return t?yu(i+" "+$p(e)):s?n:i}const bS=n=>RegExp("(?:"+ch+"\\s*){6}|下[一1]?[顆颗棵課科]").test(n),yu=n=>n.replace(/\s+/g," ").trim(),Ai=n=>n===2?"兩":String(n),Dr=n=>Array.from(String(n),t=>"零一二三四五六七八九"[t]).join(""),uh=n=>n.replace(new RegExp("(?<![0-9])[1-4][1-8](?=\\s*(?:外側|內側|號|缺牙))","g"),Dr).replace(/[「」]/g," "),or=n=>n.slice(0,3).map(Dr).join("、")+(n.length>3?"這幾顆":""),hh=(n,t,e)=>Ue(n).findIndex(i=>i.faces.some(s=>s.t.tooth===t&&s.j===e)),ES=n=>Qt(n.t,n.j).some(t=>t.pd!==null);function Zd(n){const t=n?.spans.at(-1);if(!t)return!1;if(ro(n.s))return!0;const e=le(n.s);return hh(n.s,t.n,t.j)<e.leg&&!Ue(n.s)[e.leg].faces.some(ES)}const Wr=n=>JSON.stringify(n.s.teeth),Jd="零一二三四五六七八九十",Qd=n=>n>10?"十"+Jd[n-10]:n===null?"沒有":Jd[n],tf=n=>n.flatMap(t=>Qt(t.t,t.j)).filter(t=>t.bop).length;function qp({s:n,spans:t}){const e=Ue(n);return[...new Set(t.map(i=>hh(n,i.n,i.j)))].sort((i,s)=>i-s).map(i=>({...e[i],i,full:e[i].faces.filter(s=>Qt(s.t,s.j).every(r=>r.pd!==null))}))}const Yp=n=>qp(n).map(({i:t,full:e})=>t+":"+e.length).join(),Kp=(n,t)=>!!t&&!!n&&t.sides===Yp(n);function TS(n,t,e){const i={bleeding:0,values:0,graded:[],gone:[],back:[],implants:[]};for(const s of t.teeth){const r=je(n,s.tooth);if(s.is_missing!==r.is_missing&&i[s.is_missing?"gone":"back"].push(s.tooth),!s.is_missing){s.is_implant&&!r.is_implant&&i.implants.push(s.tooth),(s.mobility!==r.mobility||s.furcation!==r.furcation)&&i.graded.push(s.tooth);for(const o of[0,1])e.has(hh(t,s.tooth,o))||Qt(s,o).forEach((a,c)=>{const l=Qt(r,o)[c];a.bop&&!l.bop&&i.bleeding++,(a.pd!==l.pd||a.al!==l.al)&&i.values++})}}return[i.gone.length&&"缺牙，"+or(i.gone),i.back.length&&"不再是缺牙，"+or(i.back),i.implants.length&&"植體 "+or(i.implants),i.graded.length&&"動搖度或根叉，"+or(i.graded),i.values&&"另外改了 "+Ai(i.values)+" 點深度",i.bleeding&&"另外補了出血 "+Ai(i.bleeding)+" 點"].filter(Boolean)}function wS(n,t){const{s:e,spans:i}=n,s=new Set([...t,...n.broken]),r=new Map;for(const o of n.maybeTooth)s.add(o.n+"-"+o.j);for(const{n:o,j:a,p:c}of i){const l=Ni(je(e,o),a);if(!Oi(l,c))continue;const{pd:u,al:h}=l[c];r.set([o,a,c,u,h].join(),{key:o+"-"+a,words:Dr(o)+kn(a,c)+" PD "+Qd(u)+(h===null?"":"、AL "+Qd(h))})}return{vague:s,rare:r}}const AS=2;function wa(n,t,e,i=[],s=null){const{s:r}=t,o=Kp(t,s)?s:null,a=qp(t),c=new Set(a.map(({i:_})=>_)),{vague:l,rare:u}=wS(t,i),h=a.reduce((_,A)=>_+tf(A.faces),0),f=[];if(o){const _=a.flatMap(({faces:A})=>A).filter(A=>{const b=Qt(je(o.s,A.t.tooth),A.j);return Qt(A.t,A.j).some((R,w)=>R.pd!==b[w].pd||R.al!==b[w].al||R.margin_mm!==b[w].margin_mm)});_.length&&f.push(or([...new Set(_.map(A=>A.t.tooth))])+"改過"),h!==o.bleeding&&f.push(h?"出血共 "+Ai(h)+" 點":"沒有出血了")}else for(const{faces:_,full:A,name:b}of a){const R=_.filter(x=>!A.includes(x)&&!bo(x.t,x.j)),w=tf(_);f.push((Ue(r).length>2?"":e)+b+" "+Ai(A.length)+" 顆，"+(w?"出血 "+Ai(w)+" 點":"沒有報出血")+(R.length?"，還有 "+Ai(R.length)+" 顆沒報完":""))}f.push(...TS(o?.s??n,r,c));const d=[...u].filter(([_])=>!o?.rare.has(_)),g=[...l].filter(_=>!o?.vague.has(_)),v=new Set([...d.map(([,_])=>_.key),...g]),m=d.length<=AS?d:[],p=[...new Set([...v].filter(_=>!m.some(([,A])=>A.key===_)).map(_=>_.split("-")[0]))];v.size&&f.push(Ai(v.size)+" 處要看，"+[...m.map(([,_])=>_.words),p.length&&or(p)].filter(Boolean).join("，"));const M=t.aside.length-(o?.aside??0);if(M>0&&f.push(Ai(M)+" 句話沒有記"),o&&!f.length)return wa(n,t,e,i);f.length||f.push(uh(t.log.slice(0,3).join("，")));const S=new Set([...o?.said??[],...m.map(([_])=>_)]);return{text:f.filter(Boolean).join("。")+"。",clear:!l.size&&!t.aside.length&&[...u.keys()].every(_=>S.has(_)),sides:Yp(t),s:r,bleeding:h,rare:u,vague:l,aside:t.aside.length,said:S}}const RS=n=>{const t=n.map(Dr).join("、");return t+" 還沒報，缺牙請說"+t+"缺牙"},CS=n=>n.warn.some(t=>!/缺牙，請確認本組屬於/.test(t))||!!n.early.length;function PS(n){const t=le(n);return t?(t.wait&&!t.gaps.length?"":"從"+Dr(t.t.tooth))+Me(t.j)+(t.wait&&!t.gaps.length?"報完了":""):"都量完了"}const pc=(n,t=!1)=>{const e=new Set(n?.spans.map(i=>i.n+"-"+i.j)).size;return"要清掉這次"+(e?"報的 "+Ai(e)+" 面":"還沒寫入的內容")+(t?"嗎？請按「清掉」或「留著」。":"嗎？再說一次取消就清掉，要留著請說繼續。")},ef=(n,t=!1)=>t&&n!=="暫停"?"離線要用按的，請按「清掉」或「留著」。":{確認:"沒有寫入。離線要用按鍵，按一下停止，再按一下寫入。",取消:"沒有取消。離線要用按鍵，按一下停止，再按「取消」。",暫停:"沒有暫停。離線要用按鍵，請按「暫停」。",繼續:"正在聽，直接報就好。"}[n];const Zp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Jp=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Jp(s);i.appendChild(r)}),i},DS=(n,t={})=>{const i={...Zp,...t};return Jp(["svg",i,n])};const LS=(...n)=>{const t=new Set;for(const e of n)if(typeof e=="string")for(const i of e.split(/\s+/))i&&t.add(i);return[...t].join(" ")};const IS=n=>{if(n==null||typeof n!="object")return!1;for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&n[t]!=null)return!0;return!1};const US=n=>{let t="",e=!1;for(const i of n){if(i==="-"||i==="_"||i<=" "){e=t.length>0;continue}t.length===0?t+=i.toLowerCase():t+=e?i.toUpperCase():i,e=!1}return t};const NS=n=>{const t=US(n);return t.charAt(0).toUpperCase()+t.slice(1)};const OS=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),nf=n=>typeof n=="string"?n.split(" ").filter(Boolean):!n||!n.class?[]:n.class&&typeof n.class=="string"?n.class.split(" ").filter(Boolean):n.class&&Array.isArray(n.class)?n.class.filter(Boolean):[],sf=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=NS(s),o=e[r];if(!o)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const a=OS(n),c=IS(a)?{}:{"aria-hidden":"true"},l={...Zp,"data-lucide":s,...c,...i,...a},u=nf(a),h=nf(i),f=LS("lucide",`lucide-${s}`,...u,...h);f&&Object.assign(l,{class:f});const d=DS(o,l);return n.parentNode?.replaceChild(d,n)};const FS=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const kS=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];const BS=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const zS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const HS=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4"}],["path",{d:"m9 10-5 5 5 5"}]];const VS=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const GS=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];const WS=[["path",{d:"M5 12h14"}]];const jS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const XS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const $S=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const qS=[["path",{d:"M3 9h18"}],["path",{d:"M9 3v18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];const YS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Qp=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document,inTemplates:s}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(i.querySelectorAll(`[${t}]`)).forEach(o=>sf(o,{nameAttr:t,icons:n,attrs:e})),s&&Array.from(i.querySelectorAll("template")).forEach(a=>Qp({icons:n,nameAttr:t,attrs:e,root:a.content,inTemplates:s})),t==="data-lucide"){const o=i.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>sf(a,{nameAttr:"icon-name",icons:n,attrs:e})))}},mc=new WeakMap;function gc(n){if(mc.has(n))return mc.get(n);const t=n.attributes.position,e=n.attributes.normal,i=n.index,s=[],r=[],o=new Map,a=i?i.count:t.count,c=[new q,new q,new q],l=c.map(()=>new q),u=new q,h=new q;function f(g,v,m,p,M,S){const _=Math.round(m*1e3)*1e6+Math.round(g*30)*500+Math.round(v*30);o.has(_)||(o.set(_,!0),s.push(g,v,m),r.push(p,M,S))}for(let g=0;g<a;g+=3){for(let M=0;M<3;M++){const S=i?i.getX(g+M):g+M;c[M].fromBufferAttribute(t,S),l[M].fromBufferAttribute(e,S)}const v=Math.min(c[0].z,c[1].z,c[2].z),m=Math.max(c[0].z,c[1].z,c[2].z),p=.092;for(let M=Math.ceil(v/p)*p;M<m;M+=p)for(let S=0;S<3;S++){const _=c[S],A=(S+1)%3,b=c[A];if(_.z<=M==b.z<=M)continue;const R=(M-_.z)/(b.z-_.z);u.lerpVectors(_,b,R),h.lerpVectors(l[S],l[A],R),f(u.x,u.y,u.z,h.x,h.y,h.z)}}const d=new ln;return d.setAttribute("position",new Xe(s,3)),d.setAttribute("normal",new Xe(r,3)),mc.set(n,d),d}function _c(n){return new pi({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{tint:{value:new de(n)},size:{value:2}},vertexShader:`uniform float size;varying float intensity;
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
  }`})}class KS extends Ke{constructor(t,e,i=!1,s=!1,r=1e4){const o=new ln;super(o,e),this.isMarchingCubes=!0;const a=this,c=new Float32Array(36),l=new Float32Array(36),u=new Float32Array(36);this.enableUvs=i,this.enableColors=s,this.init=function(M){this.resolution=M,this.isolation=80,this.size=M,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const S=r*3;this.positionArray=new Float32Array(S*3);const _=new _n(this.positionArray,3);_.setUsage(No),o.setAttribute("position",_),this.normalArray=new Float32Array(S*3);const A=new _n(this.normalArray,3);if(A.setUsage(No),o.setAttribute("normal",A),this.enableUvs){this.uvArray=new Float32Array(S*2);const b=new _n(this.uvArray,2);b.setUsage(No),o.setAttribute("uv",b)}if(this.enableColors){this.colorArray=new Float32Array(S*3);const b=new _n(this.colorArray,3);b.setUsage(No),o.setAttribute("color",b)}o.boundingSphere=new Rr(new q,1)};function h(M,S,_){return M+(S-M)*_}function f(M,S,_,A,b,R,w,x,y,D){const U=(_-w)/(x-w),O=a.normal_cache;c[S+0]=A+U*a.delta,c[S+1]=b,c[S+2]=R,l[S+0]=h(O[M+0],O[M+3],U),l[S+1]=h(O[M+1],O[M+4],U),l[S+2]=h(O[M+2],O[M+5],U),u[S+0]=h(a.palette[y*3+0],a.palette[D*3+0],U),u[S+1]=h(a.palette[y*3+1],a.palette[D*3+1],U),u[S+2]=h(a.palette[y*3+2],a.palette[D*3+2],U)}function d(M,S,_,A,b,R,w,x,y,D){const U=(_-w)/(x-w),O=a.normal_cache;c[S+0]=A,c[S+1]=b+U*a.delta,c[S+2]=R;const X=M+a.yd*3;l[S+0]=h(O[M+0],O[X+0],U),l[S+1]=h(O[M+1],O[X+1],U),l[S+2]=h(O[M+2],O[X+2],U),u[S+0]=h(a.palette[y*3+0],a.palette[D*3+0],U),u[S+1]=h(a.palette[y*3+1],a.palette[D*3+1],U),u[S+2]=h(a.palette[y*3+2],a.palette[D*3+2],U)}function g(M,S,_,A,b,R,w,x,y,D){const U=(_-w)/(x-w),O=a.normal_cache;c[S+0]=A,c[S+1]=b,c[S+2]=R+U*a.delta;const X=M+a.zd*3;l[S+0]=h(O[M+0],O[X+0],U),l[S+1]=h(O[M+1],O[X+1],U),l[S+2]=h(O[M+2],O[X+2],U),u[S+0]=h(a.palette[y*3+0],a.palette[D*3+0],U),u[S+1]=h(a.palette[y*3+1],a.palette[D*3+1],U),u[S+2]=h(a.palette[y*3+2],a.palette[D*3+2],U)}function v(M){const S=M*3;a.normal_cache[S]===0&&(a.normal_cache[S+0]=a.field[M-1]-a.field[M+1],a.normal_cache[S+1]=a.field[M-a.yd]-a.field[M+a.yd],a.normal_cache[S+2]=a.field[M-a.zd]-a.field[M+a.zd])}function m(M,S,_,A,b){const R=A+1,w=A+a.yd,x=A+a.zd,y=R+a.yd,D=R+a.zd,U=A+a.yd+a.zd,O=R+a.yd+a.zd;let X=0;const F=a.field[A],L=a.field[R],V=a.field[w],z=a.field[y],et=a.field[x],st=a.field[D],tt=a.field[U],ut=a.field[O];F<b&&(X|=1),L<b&&(X|=2),V<b&&(X|=8),z<b&&(X|=4),et<b&&(X|=16),st<b&&(X|=32),tt<b&&(X|=128),ut<b&&(X|=64);const ht=ZS[X];if(ht===0)return 0;const mt=a.delta,Ot=M+mt,Q=S+mt,$=_+mt;ht&1&&(v(A),v(R),f(A*3,0,b,M,S,_,F,L,A,R)),ht&2&&(v(R),v(y),d(R*3,3,b,Ot,S,_,L,z,R,y)),ht&4&&(v(w),v(y),f(w*3,6,b,M,Q,_,V,z,w,y)),ht&8&&(v(A),v(w),d(A*3,9,b,M,S,_,F,V,A,w)),ht&16&&(v(x),v(D),f(x*3,12,b,M,S,$,et,st,x,D)),ht&32&&(v(D),v(O),d(D*3,15,b,Ot,S,$,st,ut,D,O)),ht&64&&(v(U),v(O),f(U*3,18,b,M,Q,$,tt,ut,U,O)),ht&128&&(v(x),v(U),d(x*3,21,b,M,S,$,et,tt,x,U)),ht&256&&(v(A),v(x),g(A*3,24,b,M,S,_,F,et,A,x)),ht&512&&(v(R),v(D),g(R*3,27,b,Ot,S,_,L,st,R,D)),ht&1024&&(v(y),v(O),g(y*3,30,b,Ot,Q,_,z,ut,y,O)),ht&2048&&(v(w),v(U),g(w*3,33,b,M,Q,_,V,tt,w,U)),X<<=4;let pt,It,yt,Xt=0,Jt=0;for(;ha[X+Jt]!=-1;)pt=X+Jt,It=pt+1,yt=pt+2,p(c,l,u,3*ha[pt],3*ha[It],3*ha[yt]),Jt+=3,Xt++;return Xt}function p(M,S,_,A,b,R){const w=a.count*3;if(a.positionArray[w+0]=M[A],a.positionArray[w+1]=M[A+1],a.positionArray[w+2]=M[A+2],a.positionArray[w+3]=M[b],a.positionArray[w+4]=M[b+1],a.positionArray[w+5]=M[b+2],a.positionArray[w+6]=M[R],a.positionArray[w+7]=M[R+1],a.positionArray[w+8]=M[R+2],a.material.flatShading===!0){const x=(S[A+0]+S[b+0]+S[R+0])/3,y=(S[A+1]+S[b+1]+S[R+1])/3,D=(S[A+2]+S[b+2]+S[R+2])/3;a.normalArray[w+0]=x,a.normalArray[w+1]=y,a.normalArray[w+2]=D,a.normalArray[w+3]=x,a.normalArray[w+4]=y,a.normalArray[w+5]=D,a.normalArray[w+6]=x,a.normalArray[w+7]=y,a.normalArray[w+8]=D}else a.normalArray[w+0]=S[A+0],a.normalArray[w+1]=S[A+1],a.normalArray[w+2]=S[A+2],a.normalArray[w+3]=S[b+0],a.normalArray[w+4]=S[b+1],a.normalArray[w+5]=S[b+2],a.normalArray[w+6]=S[R+0],a.normalArray[w+7]=S[R+1],a.normalArray[w+8]=S[R+2];if(a.enableUvs){const x=a.count*2;a.uvArray[x+0]=M[A+0],a.uvArray[x+1]=M[A+2],a.uvArray[x+2]=M[b+0],a.uvArray[x+3]=M[b+2],a.uvArray[x+4]=M[R+0],a.uvArray[x+5]=M[R+2]}a.enableColors&&(a.colorArray[w+0]=_[A+0],a.colorArray[w+1]=_[A+1],a.colorArray[w+2]=_[A+2],a.colorArray[w+3]=_[b+0],a.colorArray[w+4]=_[b+1],a.colorArray[w+5]=_[b+2],a.colorArray[w+6]=_[R+0],a.colorArray[w+7]=_[R+1],a.colorArray[w+8]=_[R+2]),a.count+=3}this.addBall=function(M,S,_,A,b,R){const w=Math.sign(A);A=Math.abs(A);const x=R!=null;let y=new de(M,S,_);if(x)try{y=R instanceof de?R:Array.isArray(R)?new de(Math.min(Math.abs(R[0]),1),Math.min(Math.abs(R[1]),1),Math.min(Math.abs(R[2]),1)):new de(R)}catch{y=new de(M,S,_)}const D=this.size*Math.sqrt(A/b),U=_*this.size,O=S*this.size,X=M*this.size;let F=Math.floor(U-D);F<1&&(F=1);let L=Math.floor(U+D);L>this.size-1&&(L=this.size-1);let V=Math.floor(O-D);V<1&&(V=1);let z=Math.floor(O+D);z>this.size-1&&(z=this.size-1);let et=Math.floor(X-D);et<1&&(et=1);let st=Math.floor(X+D);st>this.size-1&&(st=this.size-1);let tt,ut,ht,mt,Ot,Q,$,pt,It,yt,Xt;for(ht=F;ht<L;ht++)for(Ot=this.size2*ht,pt=ht/this.size-_,It=pt*pt,ut=V;ut<z;ut++)for(mt=Ot+this.size*ut,$=ut/this.size-S,yt=$*$,tt=et;tt<st;tt++)if(Q=tt/this.size-M,Xt=A/(1e-6+Q*Q+yt+It)-b,Xt>0){this.field[mt+tt]+=Xt*w;const Jt=Math.sqrt((tt-X)*(tt-X)+(ut-O)*(ut-O)+(ht-U)*(ht-U))/D,N=1-Jt*Jt*Jt*(Jt*(Jt*6-15)+10);this.palette[(mt+tt)*3+0]+=y.r*N,this.palette[(mt+tt)*3+1]+=y.g*N,this.palette[(mt+tt)*3+2]+=y.b*N}},this.addPlaneX=function(M,S){const _=this.size,A=this.yd,b=this.zd,R=this.field;let w,x,y,D,U,O,X,F=_*Math.sqrt(M/S);for(F>_&&(F=_),w=0;w<F;w++)if(O=w/_,D=O*O,U=M/(1e-4+D)-S,U>0)for(x=0;x<_;x++)for(X=w+x*A,y=0;y<_;y++)R[b*y+X]+=U},this.addPlaneY=function(M,S){const _=this.size,A=this.yd,b=this.zd,R=this.field;let w,x,y,D,U,O,X,F,L=_*Math.sqrt(M/S);for(L>_&&(L=_),x=0;x<L;x++)if(O=x/_,D=O*O,U=M/(1e-4+D)-S,U>0)for(X=x*A,w=0;w<_;w++)for(F=X+w,y=0;y<_;y++)R[b*y+F]+=U},this.addPlaneZ=function(M,S){const _=this.size,A=this.yd,b=this.zd,R=this.field;let w,x,y,D,U,O,X,F,L=_*Math.sqrt(M/S);for(L>_&&(L=_),y=0;y<L;y++)if(O=y/_,D=O*O,U=M/(1e-4+D)-S,U>0)for(X=b*y,x=0;x<_;x++)for(F=X+x*A,w=0;w<_;w++)R[F+w]+=U},this.setCell=function(M,S,_,A){const b=this.size2*_+this.size*S+M;this.field[b]=A},this.getCell=function(M,S,_){const A=this.size2*_+this.size*S+M;return this.field[A]},this.blur=function(M=1){const S=this.field,_=S.slice(),A=this.size,b=this.size2;for(let R=0;R<A;R++)for(let w=0;w<A;w++)for(let x=0;x<A;x++){const y=b*x+A*w+R;let D=_[y],U=1;for(let O=-1;O<=1;O+=2){const X=O+R;if(!(X<0||X>=A))for(let F=-1;F<=1;F+=2){const L=F+w;if(!(L<0||L>=A))for(let V=-1;V<=1;V+=2){const z=V+x;if(z<0||z>=A)continue;const et=b*z+A*L+X,st=_[et];U++,D+=M*(st-D)/U}}}S[y]=D}},this.reset=function(){for(let M=0;M<this.size3;M++)this.normal_cache[M*3]=0,this.field[M]=0,this.palette[M*3]=this.palette[M*3+1]=this.palette[M*3+2]=0},this.update=function(){this.count=0;const M=this.size-2;for(let S=1;S<M;S++){const _=this.size2*S,A=(S-this.halfsize)/this.halfsize;for(let b=1;b<M;b++){const R=_+this.size*b,w=(b-this.halfsize)/this.halfsize;for(let x=1;x<M;x++){const y=(x-this.halfsize)/this.halfsize,D=R+x;m(y,w,A,D,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}}const ZS=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),ha=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]),Xa=n=>Math.max(0,Math.min(1,n));function da(n){return n=Xa(n),n*n*(3-2*n)}function JS(n,t,e=.045){const i=Xa(.5+.5*(t-n)/e);return n*i+t*(1-i)-e*i*(1-i)}const xc=new Map;let us;function vc(n,t,e,i){const s=n+":"+t;if(xc.has(s))return xc.get(s);const r=48;us??=new KS(r,new _o,!1,!1,26e3),us.reset(),us.isolation=0;const o=n>=5,a=n===3&&t,c=[1,.79,.51][n-5],l=(t?[1.37,1.39,1.77,1.34,1.38,1.43,1.34,1.12]:[1.23,1.33,1.56,1.42,1.43,1.39,1.32,1.09])[n],u=e*(o?.81:t?.74:.63),h=i*(o?.8:.86),f=o?t?[[l*.98,-.347*c,.285*c,.156,.206,.1,-.035],[l*.88,.312*c,.215*c,.15,.164,-.028,.014],[l,.014,-.45*c,.229,.184,.045,.145]]:[[l,-.337*c,0,.181,.364,.119,.03],[l*.93,.31*c,0,.184,.303,.038,-.025]]:a?[[l,0,.242,.188,.18,.063,-.034],[l*.92,0,-.22,.173,.165,.053,.018]]:[[l,.048,n===2?.095:-.028,u,h,n===1?.123:.068,n===1?-.052:.018]],d=a?.57:n===5?.245:n===6?.32:.45,g=.8,v=1.26,m=-.87;for(let M=0;M<r;M++){const S=-(M*2/r-1)*v-m,_=Math.max(0,S/l),A=.93-.16*da(_/d),b=da((_-d+.26)/.43),R=f.map(([w,x,y,D,U,O,X])=>{const F=Xa(S/w),L=da((F-.62)/.38),V=f.length>1?da((F-d+.32)/.95)**.55:F,z=(1-.31*F-.36*F*F)*Math.sqrt(Xa((1-F)/.11));return[x*V+O*L,y*V+X*L,D,U,z,w]});for(let w=0;w<r;w++)for(let x=0;x<r;x++){const y=(x*2/r-1)*g,D=(w*2/r-1)*g;let U=10;for(const[O,X,F,L,V,z]of R){const et=(y-O)/F,st=(D-X)/L,tt=o||n===3?.13*Math.exp(-st*st*9):0,ut=Math.sqrt(et*et*(1+tt)+st*st);U=JS(U,Math.max((ut-V)*Math.min(F,L),S-z))}f.length>1&&b<1&&(U=(Math.hypot(y/u,D/h)-A)*u*(1-b)+U*b),us.field[x+r*(w+r*M)]=-Math.max(U,-S+.085)}}us.update();const p=new ln;for(const M of["position","normal"])p.setAttribute(M,new _n(us.geometry.attributes[M].array.slice(0,us.count*3),3));return p.scale(g,g,v),p.translate(0,0,m),xc.set(s,p),p}function QS(n,t){let e;try{e=new gp({antialias:!0,alpha:!0})}catch{return{unavailable:!0,reset(){},zoom(){},update(){}}}e.setPixelRatio(Math.min(2,devicePixelRatio)),n.append(e.domElement);const i=new fu,s=new xo(-5,5,5,-5,.1,100),r=new xp(s,e.domElement);r.enablePan=!1,r.minZoom=.7,r.maxZoom=2.4,s.position.set(0,-3,20),r.update(),r.saveState();const o=new ir;i.add(o,new mu(16775935,13404313,1.7));for(let[F,L,V,z]of[[-4,6,8,2.1],[5,-4,4,.65]]){let et=new gu(16777215,z);et.position.set(F,L,V),i.add(et)}const a=[[.47,2.54],[1.33,2.33],[2,1.87],[2.43,1.14],[2.68,.33],[2.84,-.62],[2.92,-1.72],[2.94,-2.78]],c=(F,L,V=0)=>new q(F,L,V),l=new n1([...a.map(([F,L])=>c(-F,L)).reverse(),...a.map(([F,L])=>c(F,L))]);function u(F,L,V,z){let et=[],st=[],tt=[];for(let mt=0;mt<=F;mt++)for(let Ot=0;Ot<L;Ot++){let[Q,$,pt,It]=V(mt/F,Ot*2*Math.PI/L);et.push(Q,$,pt),tt.push(It,It,It);let yt=mt*L+Ot,Xt=mt*L+(Ot+1)%L;mt&&st.push(yt-L,Xt-L,yt,Xt-L,Xt,yt)}let ut=new ln;ut.setAttribute("position",new Xe(et,3)),ut.setAttribute("color",new Xe(tt,3)),ut.setIndex(st),ut.computeVertexNormals();let ht=new Ke(ut,new dr({color:z,vertexColors:!0,side:hn,roughness:.38}));return o.add(ht),ht}const h=u(340,80,(F,L)=>{let V=Math.max(0,Math.min(1,(F-.04)/.92)),z=l.getPoint(V),et=l.getTangent(V),st=(F-.04-.92*V)*23;z.addScaledVector(et,st);let tt=(.62+.23*Math.abs(V*2-1)+.035*Math.cos(V*30*Math.PI))*Math.sqrt(Math.max(0,1-(st/.92)**2)),ut=tt*Math.cos(L);return[z.x-et.y*ut,z.y+et.x*ut,tt*Math.sin(L)*.78-.53,.88-.38*Math.max(0,Math.sin(L))**8]},15700123);function f(F,L,V,z,et,st,tt){const ut=F.geometry.attributes.position,ht=[];function mt($,pt){let It=$*V+pt%V;ht.push(ut.getX(It),ut.getY(It),ut.getZ(It))}for(let $ of z)for(let pt=0;pt<V;pt++)mt($,pt),mt($,pt+1);for(let $=0;$<V;$+=et)for(let pt=0;pt<L;pt++)mt(pt,$),mt(pt+1,$);const Ot=new ln;Ot.setAttribute("position",new Xe(ht,3));const Q=new Q0(Ot,new ap({color:st,transparent:!0,opacity:tt,depthWrite:!1,depthTest:!1}));return F.add(Q),Q}const d=f(h,340,80,Array.from({length:35},(F,L)=>L*10),8,6597053,.26),g=new ll(.073,12,8),v=new Zu(.085,.118,24);function m(F,L,V,z,et,st){const tt=new Ke(L,new _o({color:V,transparent:!0,depthWrite:!1,depthTest:!1,side:hn}));return tt.position.set(z,et,st),tt.renderOrder=5,F.add(tt),tt}const p=new Ke(h.geometry,new dr({color:15193773,transparent:!0,opacity:.52,depthWrite:!1,side:hn}));p.position.z=-.94,p.scale.set(.99,.99,1.25),o.add(p);const S=new pi({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float f=pow(1.-abs(normalize(n).z),1.7);gl_FragColor=vec4(.68+.28*f,.84+.15*f,.99,.15+.77*f);}",side:hn}),_=_c(12381951),A=_c(8505085),b=_c(5767130),R=new _o({visible:!1}),w=[_,A,b];let x=1;const y=new dr({color:16770488,roughness:.6,side:hn});let D="";const U=[];for(let F of[-1,1])a.forEach(([L,V],z)=>{let et=z>=5,st=z<3,tt=[.47,.41,.45,.42,.43,.57,.54,.5][z],ut=[.33,.32,.4,.49,.5,.59,.57,.52][z];const ht=Jt=>Math.sign(Jt)*Math.abs(Jt)**(st?.74:.62);let mt=u(68,96,(Jt,N)=>{let _t=Jt>.55,St=_t?Math.cos((Jt-.55)/.45*Math.PI/2):.66+.34*Math.sin(Jt/.55*Math.PI/2),Pt=St*ht(Math.cos(N)),Ut=St*ht(Math.sin(N)),Zt=(ft,gt,P)=>Math.exp(-((Pt-ft)**2+(Ut-gt)**2)/P),Dt=0;if(st)Dt=.22*Zt(0,.22,z===2?.34:.5)+.08*Zt(.55,.3,.22)+.08*Zt(-.55,.3,.22);else for(let ft of[-1,1])Dt+=et?.18*Zt(.46,ft*.47,.16)+.21*Zt(-.46,ft*.47,.16):.23*Zt(0,ft*.48,.23);let j=_t?.57+.16*Math.sqrt(1-St*St)+Dt-.07*Zt(0,0,.2):-.28+.85*Jt/.55;return[Pt*tt,Ut*ut,j,_t?.78+Dt*1.1-.17*Zt(0,0,.12):.36+.44*Jt/.55]},16775658);mt.position.set(F*L,V,0);let Ot=l.getTangent((7.5+F*(z+.5))/15);mt.rotation.z=Math.atan2(Ot.y,Ot.x);let Q=document.createElement("button");Q.className="number",n.append(Q);let $=f(mt,68,96,[0,22,38,48,55,61],8,10280685,.52),pt=Array.from({length:6},(Jt,N)=>{let _t=N<3?0:1,St=F*(_t?1:-1)*(1-N%3)*tt*.62,Pt=(_t?-1:1)*ut*.83;return[m(mt,g,16777215,St,Pt,.42),m(mt,v,16733289,St,Pt,.42)]}),It=document.createElement("span");It.className="badge",n.append(It);const yt=new Ke(new ln,y);mt.add(yt);const Xt={roots:yt,w:tt,h:ut,solid:mt.material,lines:$,marks:pt,badge:It,mesh:mt,label:Q,side:F,i:z,pos:c(F*L-Ot.y*(ut+.57),V+Ot.x*(ut+.57),.4)};Q.onclick=()=>t(Xt.n),U.push(Xt)});function O(){if(!(!n.clientWidth||!n.clientHeight)){for(const F of w)F.uniforms.size.value=e.getPixelRatio()*Math.min(3.6,Math.max(1.55,x*s.zoom*.042));s.updateMatrixWorld(),e.render(i,s);for(let{label:F,pos:L,mesh:V,badge:z,marks:et}of U){if(!z.hidden){let tt=V.position.clone().applyMatrix4(o.matrixWorld).project(s);z.style.left=(tt.x+1)*50+"%",z.style.top=(1-tt.y)*50+"%"}for(let[,tt]of et)tt.visible&&tt.quaternion.copy(V.getWorldQuaternion(new ts).invert().multiply(s.quaternion));let st=L.clone().applyMatrix4(o.matrixWorld).project(s);F.style.left=(st.x+1)*50+"%",F.style.top=(1-st.y)*50+"%"}}}new ResizeObserver(()=>{if(!n.clientWidth||!n.clientHeight)return;let F=n.clientWidth,L=n.clientHeight,V=Math.max(10/F,8.65/L)/2;Object.assign(s,{left:-F*V,right:F*V,top:L*V,bottom:-L*V}),s.updateProjectionMatrix(),x=1/(2*V),e.setSize(F,L),O()}).observe(n),r.addEventListener("change",O);let X;return e.domElement.onpointerdown=F=>X=[F.clientX,F.clientY],e.domElement.onclick=F=>{if(!X||Math.hypot(F.clientX-X[0],F.clientY-X[1])>5)return;let L=new l1,V=n.getBoundingClientRect();L.setFromCamera({x:2*(F.clientX-V.left)/V.width-1,y:1-2*(F.clientY-V.top)/V.height},s);let z=L.intersectObjects(U.flatMap(et=>[et.mesh,...et.roots.visible?[et.roots]:[]]),!1)[0];z&&t(U.find(et=>et.mesh===z.object||et.roots===z.object).n)},{toothShape(F){const L=U.find(V=>V.i===F%10-1);return{crown:L.mesh.geometry,root:vc(L.i,F<30,L.w,L.h),w:L.w,h:L.h}},profiles(F){const L=U.find(Q=>Q.i===F%10-1&&Q.side===([1,4].includes(Math.floor(F/10))?-1:1));if(!L)return;const V=F<30,z=new fu,et=n.clientWidth||480,st=n.clientHeight||410,tt=new xo(-2.15,2.15,1.48,-1.48,.1,25);tt.position.set(0,0,10),z.add(new mu(16775922,11836301,1.72));const ut=new gu(16777215,2.5);ut.position.set(-3,5,4),z.add(ut);const ht=L.solid.clone();ht.color.set(16775661),ht.visible=!0,ht.vertexColors=!1;for(const Q of[-1,1]){const $=new Ke(L.mesh.geometry,ht),pt=new Ke(vc(L.i,V,L.w,L.h),y);$.add(pt),pt.scale.x=L.side,$.rotation.order="XYZ",$.rotation.x=V?Math.PI/2:-Math.PI/2,$.rotation.z=Q===-1?V?.17:Math.PI+.17:Math.PI/2+.06,$.position.set(Q*1.02,V?-.37:.37,0),z.add($)}const mt=document.createElement("canvas");mt.width=640,mt.height=440;const Ot=mt.getContext("2d");return e.setSize(640/e.getPixelRatio(),440/e.getPixelRatio(),!1),e.render(z,tt),Ot.drawImage(e.domElement,0,0),e.setSize(et,st),ht.dispose(),O(),mt},reset:()=>{r.reset(),O()},zoom:F=>{s.zoom=Ba.clamp(s.zoom*F,.7,2.4),s.updateProjectionMatrix(),O()},update(F,L,V,z,et,st){const tt=z==="wire",ut=z==="radio",ht=z==="layers",mt=z==="dots",Ot=ut||ht||mt,Q=z!=="solid"&&(!ht||st.findings);D!==z&&(s.position.set(mt?5:0,mt?-12:Ot?-15:-3,mt?17:Ot?13:20),s.zoom=1,s.updateProjectionMatrix(),r.update(),r.saveState(),D=z),h.material.visible=z==="solid"||ht&&st.gums,h.material.transparent=ht,h.material.opacity=ht?.55:1,h.material.depthWrite=!ht,d.visible=tt,p.visible=ht&&st.bone,o.scale.y=F>2?-1:1;for(let $ of U){let{mesh:pt,label:It,side:yt,i:Xt}=$,Jt=$.n=(F>2?yt<0?4:3:yt<0?1:2)*10+Xt+1,N=L[Math.floor(Jt/10)-1].teeth[Xt];pt.visible=!0,pt.material=mt?R:ut&&!N.is_missing?S:$.solid,$.solid.visible=!tt&&!N.is_missing&&(!ht||st.crowns),$.roots.visible=Ot&&!N.is_missing&&(!ht||st.roots),Ot&&($.roots.material=mt?R:ut?S:y,$.roots.geometry=vc(Xt,F<=2,$.w,$.h),$.roots.scale.x=yt),mt&&($.cloud||($.cloud=new id(gc(pt.geometry),_),$.fibers=new id(gc($.roots.geometry),A),pt.add($.cloud),$.roots.add($.fibers)),$.cloud.material=Jt===V?b:_,$.fibers.material=Jt===V?b:A,$.fibers.geometry=gc($.roots.geometry)),$.cloud&&($.cloud.visible=$.fibers.visible=mt&&!N.is_missing),$.lines.visible=tt,$.lines.material.color.set(N.is_missing?8820133:Jt===V?3211215:10610170),$.lines.material.opacity=N.is_missing?.18:Jt===V?.95:.55,$.badge.textContent=N.is_missing?"×":so(N).join(" "),$.badge.hidden=!Q||!$.badge.textContent;const _t=[...N.measurements.buccal,...N.measurements.lingual];$.marks.forEach(([St,Pt],Ut)=>{let Zt=_t[Ut],Dt=Zt[et];St.visible=Q&&!N.is_missing&&Dt!=null,St.material.color.set(Dt>=6?16744532:Dt>=4?16764763:3467207),Pt.visible=Q&&!N.is_missing&&Zt.bop===!0}),$.solid.color.set(Jt===V?2344117:N.measurements.buccal[0].pd!=null?12185314:16775658),It.textContent=Jt,It.className="number"+(V===Jt?" active":"")+(N.is_missing?" missing":"")}O()}}}Qp({icons:{Box:BS,CircleHelp:zS,Download:VS,RotateCcw:$S,Plus:XS,Minus:WS,AudioLines:kS,Mic:GS,ArrowRight:FS,Undo2:YS,CornerDownLeft:HS,Play:jS,Table2:qS}});const B=n=>document.getElementById(n),Ne=B("words"),He=B("modal"),Qn=B("preview");let we=Bp(),ae=1,Lr=[],re,ml=!1,ee;const es=()=>we.length===1,mi=()=>es()?0:ae-1,Te=()=>we[mi()],$i=["右上","左上","左下","右下"],xn=["外側","內側"],ar=(n=mi())=>es()?"全口":$i[n],gl=n=>Math.floor(n/10),_l=(n,t)=>t.pd==null?"·":Cs(Te())==="pd"?t.pd+(t.margin_mm===null?"":dh(t)):t.pd+"/"+t.al,dh=n=>n.cej==="hidden"?"看不到":n.margin_mm===null?"–":n.margin_mm>0?"退"+n.margin_mm:n.margin_mm<0?"蓋"+-n.margin_mm:"平";function fh(n){if(Tt&&!ee){const t=Tt.spans.findLast(e=>e.n===n);if(t)return fm(n,t.j)}an()&&(ae=Math.floor(n/10),In(),Su(je(Te(),n)))}const jn=QS(B("scene"),fh);let Aa=[4,6];const tb=Tm(B("clinical"),fh,(n,t)=>{Aa=[n,t],In()}),eb=uy(B("pan"),fh);jn.unavailable&&(B("views").querySelector('[data-view="radio"]').textContent="牙根圖");B("plus").onclick=()=>jn.zoom(1.2);B("minus").onclick=()=>jn.zoom(.83);B("reset").onclick=jn.reset;document.querySelectorAll(".wave").forEach(n=>n.innerHTML=[6,13,8,20,12,28,16,42,23,14,34,20,11,25,14,7].map((t,e)=>'<div style="height:'+t+"px;animation-delay:-"+e*.13+'s"></div>').join(""));let mr="read";function ns(n){const t=mr!==n;mr=n,document.body.dataset.mode=n;for(const e of B("modes").children)e.setAttribute("aria-pressed",e.dataset.mode===n);t&&(scrollTo(0,0),In())}for(const n of B("modes").children)n.onclick=()=>ns(n.dataset.mode);function an(){if(ee||Ne.value.trim()){let n=B("pending");n||(n=document.createElement("div"),n.id="pending",n.className="warn",n.role="status",Qn.prepend(n)),n.textContent=ee?"請先停止錄音。":"還有草稿，請先確認寫入或取消。",Qn.scrollTop=0;let t=B("pendingHint");return t||(t=document.createElement("button"),t.id="pendingHint",document.body.append(t),t.onclick=()=>{ns("read"),(ee?B("mic"):Qn).scrollIntoView({block:"center"}),t.remove()}),t.textContent=ee?"錄音中 · 回到麥克風":"草稿尚未確認 · 前往核對",clearTimeout(pf),pf=setTimeout(()=>t.remove(),4500),!1}return!0}function Po(n){Lr.push({q:ae,s:Te()}),we[mi()]=n,ni()}function ni(){mh(),ml=!1,B("restDone").textContent="",B("pendingHint")?.remove(),Au(),ri(),clearTimeout(Da),Ri(),ee?dy():Sp(),Tt=null,Ui.clear(),Sn.clear(),Ss.clear(),Ne.value="",re=null,Qn.replaceChildren(),B("whole").hidden=!0,Ii(!1),In()}function vs(n){let t=structuredClone(Te());n(t),He.close(),Po(t)}function bn(n,{deletes:t=!1}={}){He.innerHTML=n+'<button id="close"'+(t?" autofocus":"")+">關閉</button>",B("close").onclick=()=>He.close(),He.toggleAttribute("data-deletes",t),He.showModal(),t&&B("close").focus()}function Su(n){let t=n.tooth;const e=Ia(n);if(bn("<h2>"+t+" 號牙 · "+$i[gl(t)-1]+(n.is_implant?" · 植體":"")+"</h2>"+(n.is_missing?"已標記缺牙":'<div id="grades"></div><button class="solid" id="save">儲存分級</button>')+'<div class="row"><button id="missing">'+(n.is_missing?"恢復牙位":e?"標記缺牙，清掉這顆的資料":"標記缺牙")+"</button>"+(n.is_missing?"":'<button id="implant">'+(n.is_implant?"改回自然牙":"標成植體")+"</button>")+"</div>"+[0,1].filter(s=>bo(n,s)).map(s=>'<button data-unskip="'+s+'">'+xn[s]+"已留白，改回要報</button>").join("")),!n.is_missing){let s=document.createElement("table");s.style.minWidth="0",s.innerHTML="<tr><th>位點</th><th>PD</th><th>"+(n.is_implant&&n.report==="pair"?"第二個數字":"AL")+"</th><th>BOP</th></tr>"+[0,1].map(o=>Qt(n,o).map((a,c)=>"<tr><td>"+xn[o]+dn[o?2-c:c]+"</td><td>"+(a.pd??"–")+(a.margin_mm===null&&!a.cej?"":" "+dh(a))+"</td><td>"+((n.is_implant?a.al:Ji(n,a))??"–")+"</td><td>"+(a.bop==null?"–":a.bop?"出血":"未出血")+(a.pus?"、溢膿":"")+"</td></tr>").join("")).join(""),He.querySelector("h2").after(s);const r=jn.profiles?.(t);if(r){let o=document.createElement("section");o.className="profile",o.innerHTML="<b>"+t+" · 牙根示意</b><div><span>頰唇側</span><span>鄰接面</span></div>",o.lastChild.before(r),s.before(o)}}if(B("missing").onclick=()=>vs(s=>Ua(s,t,!n.is_missing)),He.querySelectorAll("[data-unskip]").forEach(s=>s.onclick=()=>vs(r=>oo(je(r,t),+s.dataset.unskip,!1))),n.is_missing)return;B("implant").onclick=()=>vs(s=>{const r=je(s,t);r.is_implant=!n.is_implant,r.is_implant&&Mr(r,"furcation",null)});const i=Ky(B("grades"),n);B("save").onclick=()=>{const s=i();vs(r=>{for(const[o,a]of Object.entries(s))Mr(je(r,t),o,a)})}}function nb(n,t,e,i){let s=je(Te(),n),r=Qt(s,t)[e];if(i)return vs(h=>Qt(je(h,n),t)[e].bop=r.bop?null:!0);const o=s.report==="pd",a=(h,f)=>f+' <input type="number" required min="0" max="19" id="'+h+'" value="'+(r[h]??"")+'">',c=(h,f)=>'<option value="'+h+'"'+(String(r.cej??r.margin_mm??"")===String(h)?" selected":"")+">"+f+"</option>",l=Array.from({length:15},(h,f)=>f+1);bn("<h2>"+n+" "+xn[t]+dn[t?2-e:e]+'（mm）</h2><form><div class="row">'+a("pd","PD")+(o?'牙齦邊緣 <select id="edge">'+c("","沒量")+c(0,"和 CEJ 齊平")+l.map(h=>c(h,"退縮 "+h)).join("")+l.map(h=>c(-h,"蓋過 "+h)).join("")+c("hidden","看不到 CEJ")+"</select>":a("al",s.is_implant?"第二個數字":"AL"))+'</div><label><input type="checkbox" id="pus"'+(r.pus?" checked":"")+'/> 溢膿</label><p id="second" class="warn" role="status"></p><button class="solid">確認</button></form>');let u="";B("pd").focus(),He.querySelector("form").onsubmit=h=>{h.preventDefault();const f={pd:+B("pd").value,al:o?null:+B("al").value},d=o?B("edge").value:"",g=d===""||d==="hidden"?null:+d,v=d==="hidden"?"hidden":null,m=[f.pd,f.al,d].join();if(g!==null&&f.pd+g<0){B("second").textContent="算出來 AL 會小於 0，有一個量錯了，請重量。";return}const p={...s,measurements:structuredClone(s.measurements)};Object.assign(Qt(p,t)[e],f,{margin_mm:g,cej:v});const M=Oi(Ni(p,t),e);if(M&&u!==m){u=m,B("second").textContent=M+"，數值少見。確定的話再按一次就會記錄。";return}const S=B("pus").checked||(r.pus===null?null:!1);vs(_=>{const A=je(_,n);vf(_,A,t,e,f),Object.assign(Qt(A,t)[e],{margin_mm:g,cej:v,pus:S})})}}let Tt=null,Ir=null,gr=!1,mn="pano",Ra="pd";const rf=()=>Object.fromEntries(Array.from(B("layers").querySelectorAll("input"),n=>[n.id,n.checked]));B("layers").onchange=()=>In();for(const n of B("views").children)n.onclick=()=>{mn===n.dataset.view&&jn.reset(),mn=n.dataset.view;const t=mn==="pano"||!!jn.unavailable;if(B("stage").classList.toggle("expanded",t),B("pan").hidden=!t,location.protocol!=="file:")try{mr==="show"&&history.replaceState(null,"","#"+mn)}catch{}for(const e of B("views").children)e.setAttribute("aria-pressed",e===n);B("stage").classList.toggle("xray",mn==="wire"||mn==="radio"||mn==="dots"),B("scale").hidden=mn==="solid",B("layers").hidden=mn!=="layers",B("sketch").hidden=mn!=="layers"&&mn!=="radio"&&mn!=="dots",document.querySelector(".legend").hidden=mn!=="solid",In()};B("metric").onchange=n=>{Ra=n.target.value,In()};function ph(){B("present").hidden=!!ee||!!Ne.value.trim()||!we.some(n=>Pn(n).some(t=>Xn(t).some(e=>Ji(t,e)!==null)))}B("present").onclick=()=>{an()&&vp(we,jn)};function In(){Ve.sync(),ph();const n=we.slice();Tt&&(n[mi()]=Tt.s);const t=bf(n),e=t[ae-1],i=Cs(n[0])==="pd";let s=n[mi()],r=le(s),o=r?.t.tooth,a=n.reduce((x,y)=>x+Pn(y).length*6,0),c=n.reduce((x,y)=>x+y.h.length,0);B("progress").innerHTML=(Tt?"含草稿 <b>":"全口進度 <b>")+c+" / "+a+' 位點</b><div class="track"><div style="width:'+(a?c/a*100:0)+'%"></div></div>',B("quadrants").innerHTML=$i.map((x,y)=>'<button class="'+(ae===y+1?"chosen":"")+'">'+x+" Q"+(y+1)+"</button>").join(""),Array.from(B("quadrants").children).forEach((x,y)=>x.onclick=()=>{an()&&(ae=Ir=y+1,ni(),In())}),B("arch").textContent=ae<3?"上顎":"下顎";const[l,u]=Ra==="pd"?Aa:[4,6];B("range1").textContent="0–"+(l-1),B("range2").textContent=l===u-1?l:l+"–"+(u-1),B("range3").textContent="≥"+u;const h=Tt?.spans.at(-1),f=h&&(!r||r.j===h.j)?h:!r&&gi==="sample"&&!e.teeth[5].is_missing?{n:ae*10+6,j:0}:null;mr==="check"&&tb(e,f?.n??o??e.h.at(-1)?.n??ae*10+1,f?.j??r?.j??e.h.at(-1)?.j??0,r,!!Tt),B("deepList").textContent=Ef(n),mr==="show"&&(mn==="pano"||jn.unavailable?eb(t,ae,r,f,Ra,mn,rf(),jn.unavailable,l,u):jn.update(ae,t,o,mn,Ra,rf()));const d=r?.gaps??[],g=r?d.length?[...new Set(d.map(x=>x.t.tooth+" "+xn[x.j]))].join("、")+"。說「跳到 "+d[0].t.tooth+"」回去報":r.wait?"說「繞回」切換至"+Ue(s)[r.leg+1].name:Qs(s)===0?"可先宣告缺牙，或直接報數":Tt?.spans.length?"":r.order.map(x=>dn[r.j?2-x:x]).join(" → ")+(i?"　只報 PD":"　PD / AL")+" · 每面說完接「下一顆」":"";if(B("target").innerHTML=r?"<strong>"+o+"</strong><div><b>"+xn[r.j]+"</b><span>"+(Tt&&!r.wait?"下一點 · ":"")+$i[gl(o)-1]+" · "+(d.length?"還有 "+d.length+" 面沒報":r.wait?"等待繞回":dn[r.j?2-r.p:r.p])+"</span>"+(g&&"<small>"+g+"</small>")+"</div>"+of()+'<div class="sp"></div><button id="info">'+(Qs(s)?"牙位詳情":"設定缺牙")+"</button>":'<b class="full">'+(es()?"全口":"本象限")+"已完成 · 可補註"+(es()?"":"或切換象限")+"</b>"+of(),B("way").textContent="報法："+Gy(n),B("way").disabled=!!ee,Tt&&mr==="show"&&Tt.spans.length){const x=document.querySelector("#magnify .readings b");x&&x.prepend("草稿 · ")}r&&(B("info").onclick=()=>{if(!an())return;if(Qs(s))return Su(je(Te(),o));bn("<h2>設定缺牙 · "+$i[ae-1]+'</h2>選取缺牙牙位<div class="opts">'+Sc(e).map(y=>'<button data-tooth="'+y.tooth+'" class="'+(y.is_missing?"solid":"")+'">'+y.tooth+"</button>").join("")+'</div><button id="save">套用</button>');let x=[...He.querySelectorAll(".opts button")];x.forEach(y=>y.onclick=()=>y.classList.toggle("solid")),B("save").onclick=()=>vs(y=>x.forEach(D=>{const U=+D.dataset.tooth,O=D.classList.contains("solid");O!==je(y,U).is_missing&&Ua(y,U,O)}))}),B("undo").disabled=B("undoChart").disabled=!Lr.length||!!ee||!!Ne.value.trim(),B("back").disabled=!s.h.length,Pa(),B("wrap").disabled=!wr(s),B("qname").textContent=$i[ae-1]+" Q"+ae;const v=x=>Sc(e).map(x).join("");let m='<tr><th colspan="2">牙位 FDI</th>'+v(x=>'<th colspan="3" class="'+(x.tooth===o?"current":"")+'" data-i="'+x.tooth%10+'">'+x.tooth+(x.is_missing?" 缺牙":x.is_implant?" 植體":"")+"</th>")+"</tr>";const p=["pd",...i?["margin_mm"]:[],"al","bop"];e.teeth.some(x=>Xn(x).some(y=>y.pus!==null))&&p.push("pus");const M={margin_mm:"邊緣",pus:"溢膿"},S=(x,y,D,U)=>{const O=Qt(x,y)[D];if(U==="margin_mm")return O.pd===null?"–":dh(O);if(U==="bop"||U==="pus")return O[U]?"●":O[U]===!1?"−":"○";if(U==="al"&&x.is_implant&&!i){const X=Qt(je(s,x.tooth),y)[D].al;return X===null?"–":"("+X+")"}return O[U]??"–"};for(let x of[0,1]){m+='<tr><th rowspan="'+(p.length+1)+'">'+xn[x]+"</th><th>位點</th>"+v(()=>Zi(ae,x).map(y=>"<th>"+dn[x?2-y:y]+"</th>").join(""))+"</tr>";for(let y of p)m+="<tr><th>"+(M[y]??y.toUpperCase())+"</th>"+v(D=>D.is_missing?'<td colspan="3">×</td>':Zi(ae,x).map(U=>{const O=Qt(D,x)[U],X=y==="pd"||y==="al"?Oi(Qt(D,x),U):"",F=y!=="pd"||O.pd===null?"":O.pd>=Aa[1]?" critical":O.pd>=Aa[0]?" elevated":"";return'<td class="'+(r&&!r.wait&&D.tooth===o&&x===r.j&&U===r.p?"cursor":"")+'"><button class="'+((y==="bop"||y==="pus")&&O[y]?"red":O[y]!=null?"filled":"")+F+(X?' odd" title="請再確認：'+X:y==="al"&&D.is_implant&&!i?'" title="植體的第二個數字，不是 AL':"")+'" data-edit="'+[D.tooth,x,U,+(y==="bop")].join()+'">'+S(D,x,U,y)+"</button></td>"}).join(""))+"</tr>"}for(let x of cn)m+='<tr><th colspan="2">'+qy(e,x)+"</th>"+v(y=>'<td colspan="3"><button data-i="'+y.tooth%10+'"'+Yy(y,x)+"</button></td>")+"</tr>";const _=B("grid"),A=_.scrollLeft;_.innerHTML="<table>"+m+"</table>";const b=_.querySelector("td.cursor");if(b&&(Tt||!A||_.dataset.q!==String(ae))){const x=b.getBoundingClientRect().left-_.getBoundingClientRect().left+_.scrollLeft;_.scrollLeft=x-_.clientWidth/2}else _.scrollLeft=A;_.dataset.q=String(ae),B("grid").querySelectorAll("[data-i]").forEach(x=>x.onclick=()=>an()&&Su(je(Te(),ae*10+ +x.dataset.i))),B("grid").querySelectorAll("[data-edit]").forEach(x=>x.onclick=()=>an()&&nb(...x.dataset.edit.split(",").map(Number))),B("qname").textContent+=Tt?" · 未寫入":s.unchecked?" · 未核對":"",Ka();const R=i?"三二三":"三四 三四 五六";let w={0:[ae+"4、"+ae+"8缺牙",R,"下一顆"],1:[R,"下一顆",i?"退縮一二一":"遠心出血","重來"],3:[ae+"7動搖度二",ae+"6根叉一"]};w=w[Qs(s)===2?1:Qs(s)],B("quick").innerHTML=w.map(x=>"<button>"+x+"</button>").join("");for(let x of B("quick").children)x.onclick=()=>{ee||gn(Ne.value+" "+x.textContent)}}function of(){const n=Tt?.spans.at(-1);if(!n)return"";const{n:t,j:e,p:i}=n,s=je(Tt.s,t),r=Ni(s,e),o=r.some(c=>c.pd===null),a=Tt.maybeTooth.find(c=>c.n===t&&c.j===e);return'<div class="got"><small>'+(o?"正在報 ":"剛報完 ")+t+" "+xn[e]+"</small><div>"+Qa(Tt.s,t,e).map(c=>{const l=Qt(s,e)[c];return'<b class="'+(Oi(r,c)?"odd ":"")+(a?.p===c?"maybe ":"")+(o&&c===i?"now":"")+'" title="'+dn[e?2-c:c]+'">'+_l(s,l)+(l.bop?'<i class="red">●</i>':"")+"</b>"}).join(" ")+"</div>"+(a?"<small>也可能是 "+a.tooth+" 號牙</small>":"")+"</div>"}function gn(n){ee&&Ne.value===n.trim()||(Ne.value=n.trim(),hi())}function hi(){if(B("mic").setAttribute("aria-label",ee?"停止報數":"開始語音"),B("pendingHint")?.remove(),Qn.replaceChildren(),B("whole").hidden=!0,re=null,Tt=null,gr=!1,mh(),!Ne.value.trim()){ee||Ii(!1),In();return}const n=(r,o="")=>{o&&o!=="aside"&&!/缺牙，請確認本組屬於|^本面尚差/.test(r)&&(gr=!0),Qn.append(Object.assign(document.createElement("div"),{textContent:r,className:o}))};try{Tt=re=Nu(Te(),Ne.value),af();const r=si(Te())===1?" 個數字":" 組";if(re.s.h.length>Te().h.length){const o=le(re.s);o&&!o.wait&&o.left<3&&n("本面尚差 "+o.left+r+"，請確認有無漏報。","warn")}re.warn.forEach(o=>n(o,"warn")),re.early.length&&n(re.early.join("、")+"還沒有深度就先記了，前面可能漏報，請核對。","warn");for(const{n:o,j:a,p:c}of re.spans){const l=je(re.s,o),u=Ni(l,a),h=Qt(l,a)[c],f=Oi(u,c);f&&n("請再確認 "+o+" "+xn[a]+dn[a?2-c:c]+" "+_l(l,h)+"："+f+"。沒錯就直接寫入。","warn")}si(Te())===2&&re.spans.some(({offset:o})=>/^1[0-9]/.test(re.marked.slice(o,o+2)))&&n("請核對分組，兩位數請用 10/11 或「十、十一」。","warn")}catch(r){Tt=r.prefix||null,af(),gr=!0,!ee&&Tt?.asks.length?Qn.append(hS(Tt,o=>{Ss.clear(),gn(o)})):n(ee&&(Tt?.tail?.length===1||Tt?.asks.length&&!dm())?"等待下一碼…":r.message,"warn")}if(ml&&n("這段草稿是上次留下的，還沒確認，請核對後再寫入。","warn"),Tt&&!Tt.asks.length)for(const{n:r,j:o,p:a,tooth:c,text:l}of Tt.maybeTooth){if(n(r+" "+xn[o]+dn[o?2-a:a]+" 先記成深度，也可能是 "+c+" 號牙。沒錯就直接寫入。","warn"),ee)continue;const u=document.createElement("button");u.className="swap",u.textContent="改成 "+c+" 號牙",u.onclick=()=>{Ss.clear(),gn(l),Do()},Qn.append(u)}Tt?.aside.length&&n("放旁邊沒有記錄："+Tt.aside.map(r=>"「"+r+"」").join("、"),"aside");const t=Tt?.log.filter(r=>/^跳到 \d/.test(r))??[];if(t.length&&Is[Qe.value].fewWords&&n("離線語音聽到「"+t.join("、")+"」，請核對牙號。","warn"),es()&&Tt){const r=Tt.spans.at(-1)?.n??le(Tt.s)?.t.tooth;r&&(ae=gl(r))}In(),!ee&&re&&Ui.size&&n("語音曾修訂已完成的牙面，請先核對橘框。","warn"),!ee&&Tt?.broken.length&&n("橘框旁有聽不懂的話，可能少了一組，請先核對。","warn"),!ee&&Tt&&Sn.size&&n("橘框內有一碼拖得較長，可能是重複的數字少聽到一次。漏碼會讓後面的牙位一起錯開，請先核對。","warn");const e=re?ib(re):[];if(e.length&&n("另外記了："+e.join("、")),re?.late.length){const[r,o]=[re.late[0],re.late.at(-1)].map(a=>a.n+" "+xn[a.j]);n((r===o?r:r+"到 "+o)+"沒說過「下一顆」，可能漏了一面，請看一下牙號對不對。")}B("whole").hidden=!re?.log.length,B("whole").lastElementChild.textContent=re?.log.join("　")??"";let i=document.createElement("div");if(i.className="row",Qn.append(i),re?.log.length){let r=document.createElement("button");if(r.className="solid",r.textContent="確認寫入",r.disabled=!!ee,r.onclick=()=>gh(),i.append(r),wr(re.s)&&!ee){const o=document.createElement("button");o.textContent="接續繞回",o.onclick=()=>gn(Ne.value+" 繞回 "),i.append(o)}}let s=document.createElement("button");s.textContent="取消",s.disabled=!!ee,s.onclick=ni,i.append(s)}function ib({log:n,spans:t}){const e=new Set(t.map(i=>i.n+" "+xn[i.j]));return n.filter(i=>!/^\d\d [外內][近中遠] /.test(i)&&!/^(?:繞回|已對齊|先不繞回|跳到)/.test(i)&&!(/(?:出血|溢膿)$/.test(i)&&e.has(i.slice(0,5))))}Ne.oninput=()=>{Ve.from("typed"),hi()};Ne.onkeydown=n=>{n.key==="Enter"&&!n.isComposing&&hi()};B("send").onclick=hi;B("undo").onclick=B("undoChart").onclick=()=>{if(an()){let n=Lr.pop();if(!n)return;Ve.from("undo"),ae=n.q,n.all?we=n.all:we[mi()]=n.s,ni(),In()}};B("wrap").onclick=()=>{an()&&gn("繞回")};B("back").onclick=()=>{an()&&gn("上一顆")};B("sample").onclick=()=>{if(!an())return;if(!Pn(Te()).length){bn("<h2>本象限全數缺牙</h2>請切換象限。");return}const n=Te(),t=si(n)===1,e=t?"三二三":"三四 三四 五六",i=t?"四三四":"四五 三四 三三",s=le(n);if(Ve.from("example"),!Qs(n)&&!n.teeth.some(r=>r.is_missing))gn(ae+"4、"+ae+"8缺牙 "+(es()?e:e+"出血"));else if(!s)gn((Pn(n).at(-1)?.tooth??ae+"7")+"動搖度二");else if(wr(n))gn("繞回 "+i);else if(s.wait)gn("跳到"+s.gaps[0].t.tooth+"號"+xn[s.gaps[0].j]);else{const r=Ue(n)[s.leg].faces,o=r.slice(r.findIndex(c=>c.t===s.t)).filter(c=>Qt(c.t,c.j).every(l=>l.pd===null)).length,a=s.j?i:e;gn([s.left<3?t?[...a].slice(-s.left).join(""):a.split(" ").slice(-s.left).join(" "):"",...Array(o).fill(a)].filter(Boolean).join(t?" ":" 下一顆 "))}};let $a;function mh(){clearInterval($a),$a=null}function gh(n=!1){if(ee||!re||$a)return;if(!re.log.length)return ni(),Le("剛才沒有要記錄的內容");if(/其[餘余]未出血/.test(re.source)&&Ki()){const e=()=>{if(Ki())return Le("出血會晚幾秒出現，"+Ki()+" 秒後自動寫入");mh(),gh(n)};return $a=setInterval(e,250),e()}n&&Ve.byKey(),tm(n)&&em(ar()+"已寫入。")}function tm(n){const t=!!le(Te())&&!le(re.s);return n&&(re.s.unchecked=!0),Ir=null,Po(re.s),ze("saved"),t}const bu=()=>{const n=ul(we,ae);return n?"再按一下，從"+$i[n-1]+"開始":we.some(t=>hl(t).length)?"全口都量完了，請到「核對」點有出血的位置，再按「其餘未出血」":"全口都量完了"},em=n=>Le(n+bu()),sb=1e4;let Mo={},yo;function af(){const n=Tt?.s.h.length??0;n>Te().h.length&&Mo[mi()]?.count!==n&&(Mo[mi()]={count:n,at:performance.now()})}const Ki=()=>Mo[mi()]?Math.max(0,Math.ceil((Mo[mi()].at+sb-performance.now())/1e3)):0;function Ca(){clearInterval(yo),yo=null}function Pa(){const n=hl(Te()).length,t=!!ee||!!Ne.value.trim();(t||!n)&&Ca(),B("rest").disabled=t||!n,B("rest").textContent=yo?"等 "+Ki()+" 秒再補，點一下取消":n?"其餘 "+n+" 點未出血":"其餘未出血"}function lf(){const n=structuredClone(Te()),t=Ny(n),e=ar();if(!t)return;Po(n),ze("saved"),Ir=null;const i=e+"其餘 "+t+" 點記為未出血，可按復原。";if(B("restDone").textContent=i,!le(n)&&ul(we,ae))return em(i);le(n)||(ae=Uy(we,ae)??ae),In(),Le(i)}B("rest").onclick=()=>{if(yo)return Ca(),Pa();if(!an())return;if(Pr(),!Ki())return lf();const n=ae;yo=setInterval(()=>{if(ae!==n)Ca();else if(!Ki())return Ca(),lf();Pa()},250),Pa()};const Qe=B("asr"),nm=document.querySelector(".privacy"),rb=nm.textContent;location.protocol==="file:"&&(Qe.options[1].disabled=!0);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").catch(()=>{});function im(n){B("voice").classList.toggle("live",n),B("mic").setAttribute("aria-label",n?"停止報數":"開始語音"),n&&(ns("read"),scrollTo(0,0),B("between").scrollTop=0)}function xl(){const n=Qe.value==="local";nm.textContent=n?"只聽得懂 0–9 和六個口令，「暫停」「確認」請用按鍵 · 限模擬資料":rb,B("speak").textContent=n&&!Is.local.ready()?"點麥克風載入離線包（約 50 MB）":"點擊麥克風開始報數"}try{location.protocol!=="file:"&&localStorage.getItem("perio.engine")==="local"&&(Qe.value="local",xl())}catch{}document.documentElement.hasAttribute("data-local-only")&&(Qe.options[0].disabled=!0,Qe.value="local",xl());Qe.onchange=()=>{try{localStorage.setItem("perio.engine",Qe.value)}catch{}xl()};let qa=!0,Eu=!1;try{qa=localStorage.getItem("perio.practice")!=="off"}catch{}for(const n of["三四五五二二","五五三四一一"])B("readingText").append(Object.assign(document.createElement("span"),{textContent:n}));function Ii(n){Eu=n,B("reading").hidden=!qa||!Eu,B("readingOn").hidden=qa}function sm(n){qa=n;try{localStorage.setItem("perio.practice",n?"on":"off")}catch{}Ii(n||Eu)}B("readingOff").onclick=()=>sm(!1);B("readingOn").onclick=()=>sm(!0);Ii(!1);function ob(n,t,e){if(!Tt)return;const i=[...Sn].join(),s=[...Tt.source.matchAll(/[0-9]/g)].map(o=>o.index),r=s.length-Ou(n);Sn=new Set(e);for(const o of t){const a=Tt.spans.find(({offset:l})=>s[r+o]>=l&&s[r+o]<l+si(Tt.s)),c=a&&a.n+"-"+a.j;Tt.loose.includes(c)&&Sn.add(c)}[...Sn].join()!==i&&Ka()}const Le=n=>B("speak").textContent=n;let Ms=new Set,_r=[],rm=0,Tu;function om(){Za.clear(),Ms=new Set(rh(Tt)),im(!0),Tu=navigator.wakeLock?.request("screen").catch(()=>{})}function am(){_r.forEach(clearTimeout),eh(),ee=null,B("nextFace").hidden=B("hold").hidden=!0,rm=performance.now(),Qe.disabled=Ne.disabled=B("mic").disabled=!1,im(!1),B("status").textContent="● 待命中",Tu?.then(n=>n?.release()),Tu=null}const ab=300,lm=2500,lb=5e3;function wu(n,t=lm){_r.forEach(clearTimeout),_r=[ab,fr.unsaid,fr.odd,fr.short].map(e=>setTimeout(()=>{if(!ee)return;const i=[...new Set(rh(Tt))].filter(r=>!Ms.has(r));i.forEach(r=>Ms.add(r)),i.length&&ze("face",i.length);const s=Ly(Tt,e);s&&(Ms.has(s.id)||(Ms.add(s.id),ze(s.tone),hi()),B("suspect").textContent=s.text)},e)),n&&_r.push(setTimeout(n,t))}function Do(){Qn.childElementCount&&requestAnimationFrame(()=>{B("between").scrollTop=0,Qn.scrollIntoView({block:"nearest"})})}function Au(n){const t=B("broken");if(t.hidden=!n,t.replaceChildren(),!n)return;const e=Tt?.spans.at(-1),i=Tt&&le(Tt.s);for(const[s,r]of[["b","語音中斷："+n],["span",(e?"最後收到 "+e.n+" "+xn[e.j]+"第 "+(e.step+1)+(si(Te())===1?" 個數字。":" 組。"):"這次還沒有收到數字。")+(i&&!i.wait?"請從 "+i.t.tooth+" "+xn[i.j]+dn[i.j?2-i.p:i.p]+"繼續。":"")]])t.append(Object.assign(document.createElement(s),{textContent:r}))}async function cb(n){const t=B("mic");t.disabled=Qe.disabled=!0,Le("正在載入中文模型…");try{await n.load(),Le("離線模型就緒，再點一次開始報數"),ze("saved")}catch{Ii(!1),Le("模型載入失敗，請確認網路與裝置空間"),ze("count")}finally{Qe.disabled=t.disabled=!1}}function ri(n,t=[]){const e=B("talk");if(e.hidden=!n,e.replaceChildren(),!n)return;e.append(Object.assign(document.createElement("b"),{textContent:n}));const i=document.createElement("div");i.className="row";for(const[s,r]of t){const o=document.createElement("button");o.textContent=s,o.onclick=r,i.append(o)}t.length&&e.append(i),B("between").scrollTop=0}const Mc=()=>[...Ui,...Sn],Ei=async(n,t="side")=>{const e=await no(uh(n),{local:Is[Qe.value].fewWords});return e||ze(t),e};let Da;const cf=(n,{fewWords:t})=>t?n.map(Dr).join("、")+" 還沒報，缺牙請停下來點一下":RS(n),uf=n=>n.replace("，或點下面。","，或停下來點選。"),jr=n=>new Promise(t=>setTimeout(t,n)),ub=500,hf=250,hs=1e4,hb=ja*6e4;async function cm(){const n=Is[Qe.value],t=B("mic");if(t.disabled||Ve.isAsking())return;if(clearTimeout(Da),Ri(),Pr(),MS(),ns("read"),Au(),ri(),!n.available()){Le("瀏覽器不支援語音，請使用文字或範例"),ze("count");return}if(Ii(!0),!n.ready())return cb(n);const e=Ne.value;if(!e.trim()){const _t=Iy(we,ae,{picked:Ir,fewWords:n.fewWords});_t!==ae&&(ae=_t,ni(),Ii(!0))}let i=Oy(Te(),e,re),s=i?e+" 繞回":e,r=e,o=new Set(Sn),a="",c="",l=!1,u=!1,h=!1,f,d=null,g=null,v=!1,m=!1,p=!1,M=!1,S="",_=null,A=!1,b=-hs,R="",w=new Map,x=-hs,y=Date.now(),D=null,U=null,O;function X(){y=Date.now(),clearTimeout(U),U=setTimeout(()=>{D=y,ee.stop()},hb)}Qe.disabled=Ne.disabled=t.disabled=!0,ee={stop:()=>u=!0},ph(),gn(s),hi(),Le("正在啟動麥克風…");const F=()=>n.fewWords?"離線報數中，再點一次停止":"聆聽中。報完一側會唸摘要，說「確認」就寫入";function L(_t){m=_t,_r.forEach(clearTimeout),ba(_t),(_t||!p)&&ze(_t?"rest":"ready"),_t?(ri(p?"暫停中，麥克風已關。按「繼續」再報":"暫停中，說什麼都不記。說「繼續」再報",[["繼續",Xt]]),Le("暫停中")):(V(),Le(F())),B("hold").textContent=_t?"繼續":"暫停",B("status").textContent=_t?p?"● 麥克風已關":"● 暫停中":"● 聆聽中",Ka()}function V(){v?ri(pc(Tt,n.fewWords),[["清掉",()=>tt("cancel")],["留著",()=>tt("continue")]]):d&&re&&d.key===Wr(re)?ri(d.text,[["確認寫入",()=>tt("tap")],["取消",()=>tt("cancel")]]):Tt?.asks[0]?.forgotten&&x>0?ri(uf(Tt.asks[0].note)):ri(R)}function z({word:_t,last:St}){if(h||M||m||(l=!0,X(),Le(ef(_t,v)),!St)||(R=ef(_t,v),V(),performance.now()-(w.get(_t)??-hs)<hs))return;const Pt=()=>w.set(_t,performance.now());if(Wa(Tt))return Pt(),ze("count");wu(()=>{Pt(),tt("guarded")},fr.unsaid)}function et(_t,St){const Pt=[c,_t.trim()].filter(Boolean).join(" "),Ut=a!==Pt,Zt=n.fewWords?{text:Pt,resting:!1,order:null,during:""}:Mu(Pt,v);a=Pt,Pt&&(l=!0,Ve.from(Qe.value));const Dt=i?Zt.text.replace(Dm,""):Zt.text;if(gn(s+" "+Dt),ob(Dt,St,o),M||(Zt.resting!==m&&L(Zt.resting),Zt.order?O??=setTimeout(()=>tt(),ub):(clearTimeout(O),O=null),!Ut))return;if(m){bS(Zt.during)&&performance.now()-b>hs&&st();return}X(),R&&Le(F()),R="",(d||v||!B("talk").hidden)&&V();const j=Tt?.asks[0]?.forgotten;wu(Zt.order?null:()=>tt(j?"forgotten":"side"),j?fr.unsaid:Kp(re,g)?lb:lm)}async function st(){if(b=performance.now(),M=!0,await f.hold(),h)return;const _t=ht();if(_t.resting&&(c="暫停",ze("count"),await jr(600),h||await no("還在暫停",{local:n.fewWords}),await jr(hf)),!h){if(M=!1,_){const St=_;return _=null,tt(St)}if(A)return A=!1,Jt();_t.resting||L(!1),mt()}}async function tt(_t){if(h||!f||Ve.isAsking())return;if(M){!["side","forgotten"].includes(_t)&&!p&&(_=_t,Ri());return}if(_t==="side"&&!ut())return;if(_t==="forgotten"){if(performance.now()-x<hs)return;x=performance.now()}if(M=!0,_r.forEach(clearTimeout),clearTimeout(O),O=null,await f.hold(),h)return;B("status").textContent="● 麥克風先停",ba(!0);const St=ht();if(St.resting&&!m)c="暫停";else{for(_=_t==="side"||_t==="forgotten"?St.order??_t:_t??St.order;_;){const Pt=_;_=null;const Ut=await Ot(Pt);if(h)return;if(Ut)return S=ar()+"已寫入。",ee.stop()}c=$p(c)}if(m=!1,B("hold").textContent="暫停",ba(!1),await jr(hf),!h){if(M=!1,V(),A)return A=!1,Jt();mt()}}const ut=()=>Zd(re)&&d?.key!==Wr(re);function ht(){const _t=n.fewWords?{text:a,resting:!1,order:null,after:""}:Mu(a,v);return s=r=Ne.value,i=!1,o=new Set(Sn),c=_t.after,a="",_t}function mt(){f.release(),c&&et("",[])}async function Ot(_t){if(_t==="cancel")await pt();else{if(_t==="confirm")return It();if(_t==="tap")return It(!0);if(_t==="continue"){if(!v)return!1;v=!1,g=null,re&&await $()}else _t==="forgotten"?await Q():_t==="guarded"?(await Ei(R,"count"),!h&&!v&&ut()&&await $()):ut()&&await $()}return!1}async function Q(){const _t=Tt?.asks[0]?.forgotten;_t&&(Le(uf(Tt.asks[0].note)),await Ei(cf(_t,n),"count"))}async function $(){const _t=Wr(re),St=wa(Te(),re,ar(),Mc(),g),Pt=n.fewWords?le(re.s)?"接內側請說返回。":"請按一下停止。":"確認嗎？";d={key:_t,text:wa(Te(),re,ar(),Mc()).text},Le(jp(n.fewWords)?"正在唸摘要，麥克風先停":d.text),V(),!(!await Ei(St.text+Pt)||!d)&&(g=St,d.heard=St.clear&&!CS(re)&&!ml)}async function pt(){if(/^(?:繞回)?$/.test(Ne.value.trim()))return Ei("沒有還沒寫入的內容。","count");if(!v)return v=!0,d=null,V(),Ei(pc(Tt,n.fewWords),"count");v=!1,d=g=null,ni(),yt(),await Ei("清掉了，"+PS(Tt?.s??Te())+"。","side")}async function It(_t){if(v)return await Ei(pc(Tt,n.fewWords),"count"),!1;if(!re){const Zt=Wa(Tt)?.text,Dt=Zt?"還不能寫入。"+Zt:"沒有還沒寫入的內容。";return Le(Dt),await Ei(Dt,"count"),!1}if(d?.key!==Wr(re))return await $(),!1;for(;/其[餘余]未出血/.test(re.source)&&Ki();)if(Le("出血會晚幾秒出現，"+Ki()+" 秒後寫入"),await jr(250),h||!re)return!1;const St=!_t&&!d.heard,Pt=re.log.length>0,Ut=Pt&&tm(St);return Pt||ni(),d=g=null,Ut?!0:(yt(),await jr(400),!1)}function yt(){i=wr(Te()),r="",s=i?"繞回":"",o=new Set,Za.clear(),gn(s),hi(),Ms=new Set(rh(Tt))}async function Xt(){if(!(h||!f))return p?(L(!1),p=M=!1,mt()):m?tt("continue"):M?(A=!0,Ri()):Jt()}async function Jt(){M=p=!0,clearTimeout(O),O=null,await f.hold(),!h&&(ht(),L(!0))}function N(_t,St){if(h)return;h=!0,clearTimeout(O),clearTimeout(U),Ri();const Pt=d?.key;am(),B("hold").textContent="暫停",Ne.value.trim()===s.trim()&&(Ne.value=r),hi(),ri();const Ut=!Ne.value.trim();if(St?(Au(_t),ze("alarm")):(!S||!Ut)&&ze(Ip({said:l,draft:re,doubt:gr})),St||Do(),S&&Ut&&!St)return Ii(!1),Le(S+bu()),Ei(S+bu(),"end");if(Le(_t||(l?n.fewWords?"請逐點核對離線辨識結果":"請核對後寫入":"沒有收到語音，請重試或改用文字。")),D)return Ve.lastUsed(D),Le("超過 "+ja+" 分鐘沒有報數，已停止收音");const Zt=Tt?.asks[0]?.forgotten;if(!St&&Zt&&performance.now()-x>hs&&(Da=setTimeout(()=>no(cf(Zt,n),{local:n.fewWords}),600)),!St&&Zd(re)&&Pt!==Wr(re)){const{text:Dt}=wa(Te(),re,ar(),Mc());ri(Dt),Da=setTimeout(()=>no(uh(Dt),{local:n.fewWords}),600)}}try{if(f=await n.start({text:et,guarded:z,ended:_t=>N(_t),broken:_t=>N(_t,!0),resting:()=>m,paused(_t){if(!l&&/Android/i.test(navigator.userAgent)&&eh(),m)return;_t||ze("lost"),B("status").textContent="● 接回中",Le("語音停了一下，請等提示音再繼續");const St=Tt&&le(Tt.s);if(St&&!St.wait&&(St.left<3||Tt.tail))for(const Pt of[o,Sn])Pt.add(St.t.tooth+"-"+St.j);Ka()},resumed(){m||(ze(Hd(i&&!a)),B("status").textContent="● 聆聽中",Le(R||(v?n.fewWords?"請按「清掉」或「留著」":"再說一次「取消」就清掉，說「繼續」留著":d?n.fewWords?"接內側請說「返回」，或點一下停止":"說「確認」寫入，要改直接說":"請繼續報數")))},capture:yp}),h)return;if(ee={stop(){t.disabled=!0,Ri(),Le("正在處理剩餘語音…"),B("nextFace").hidden=B("hold").hidden=!0,f.stop()},mark:f.mark,hold:Xt},u)return ee.stop();t.disabled=!1,om(),X(),B("nextFace").hidden=!ee.mark,B("hold").hidden=!1,B("status").textContent="● 聆聽中",Le(F()),ze(Hd(i))}catch{N("無法啟動語音，請確認麥克風權限",!0)}}B("hold").onclick=()=>ee?.hold?.();B("mic").onclick=()=>ee?ee.stop():cm();const um=(n,t)=>{try{const e=JSON.parse(localStorage.getItem(n));if(e?.key)return e}catch{}return t};let ys=um("perio.key",zy),io=um("perio.next",Hy),df=-1e3,ff=-1e3,Ru=!0;function hm(){const n=performance.now();!ee?.mark||n-ff<400||(ff=n,ee.mark())}B("nextFace").onclick=hm;const Cu=()=>B("handsfree").textContent="按鍵與提示音（"+Ta(ys)+"，聲音"+(Vp()?"關":"開")+"）";Cu();function db(){const n=performance.now();if(n-df<400)return;df=n;const t=By({recording:!!ee,typed:Ne.value,state:Te(),draft:re,live:Tt,doubt:gr,fewWords:Is[Qe.value].fewWords,more:ul(we,ae)});if(t==="stop")return ee.stop();if(t==="start")return cm();if(t==="confirm")return n-rm<700||gh(!0);if(ze("count"),ns("read"),t==="full")return Le("全口都量完了");Le("還有提醒要看，請核對後點確認寫入"),Do()}addEventListener("pointerdown",()=>Ru=!0,!0);addEventListener("keydown",n=>{if(Ve.guardKey(n))return;if(n.key==="Tab"&&(Ru=!1),He.open&&"deletes"in He.dataset&&pr(ys,n)){n.preventDefault(),n.stopPropagation(),Ya=!0;return}const t=!!ee?.mark&&pr(io,n);if(!(t||pr(ys,n))||B("patient").open)return;const e=document.activeElement;if(!(e?.matches("input:not([type=checkbox])")&&/^(.|Enter)$/.test(n.key))&&!(!Ru&&e?.matches("button,a,select,input"))&&!(He.open&&!B("redo"))&&(n.preventDefault(),n.stopPropagation(),Ya=!0,!n.repeat)){if(t)return hm();if(He.open)return B("redo").disabled||B("redo").click();db()}},!0);let Ya=!1;addEventListener("keyup",n=>{Ya&&(pr(ys,n)||pr(io,n))&&n.preventDefault(),Ya=!1},!0);B("handsfree").onclick=()=>{if(ee)return;bn('<h2>按鍵與提示音</h2><p>一個鍵就能報完一個象限：按一下開始，再按一下停止。外側報完再按，會直接從內側開始。整個象限報完且沒有提醒時，再按一下就寫入，並標成「未核對」，有空時到「紀錄管理」看過。之後再按一下，會換到下一個象限開始。能當鍵盤用的腳踏板也可以。</p><div class="row"><b id="keyNow"></b><button id="learn">換一個鍵</button></div><p>離線語音沒聽到「下一顆」時，可以在報數中按第二個鍵，或點畫面上的「下一顆」，效果和用說的一樣。</p><div class="row"><b id="nextNow"></b><button id="learnNext">換第二個鍵</button></div><p id="learnNote" role="status"></p><label><input type="checkbox" id="voiceOn" /> 走完一側唸出摘要</label><p>唸的時候麥克風會先停，唸完響一聲再繼續收。關掉後摘要只顯示在畫面上，說「確認」寫入的象限會標「未核對」。</p><button id="tryVoice">▷ 試聽摘要的聲音</button><p id="voiceNote" role="status"></p><label><input type="checkbox" id="soundOn" /> 播放提示音</label><p>關掉後，語音中斷時還是會出聲。</p><div id="tones"></div>');const n=()=>{B("keyNow").textContent="目前是 "+Ta(ys),B("nextNow").textContent="「下一顆」是 "+Ta(io)};n();let t;const e=i=>{t?.(),B("learnNote").textContent="請踩踏板，或按一下要用的鍵";const s=o=>{if(!He.open||!B("learn")||o.key==="Escape")return r();if(!Np(o))return;if(o.preventDefault(),o.stopPropagation(),addEventListener("keyup",c=>c.preventDefault(),{capture:!0,once:!0}),pr(i?ys:io,o)){B("learnNote").textContent="兩個鍵不能一樣，請換一個";return}const a={key:o.key||o.code,code:o.code||""};i?io=a:ys=a;try{localStorage.setItem(i?"perio.next":"perio.key",JSON.stringify(a))}catch{}r(),n(),Cu(),B("learnNote").textContent="已改成 "+Ta(a)},r=t=()=>{removeEventListener("keydown",s,!0),B("learnNote")&&(B("learnNote").textContent="")};addEventListener("keydown",s,!0)};B("learn").onclick=()=>e(!1),B("learnNext").onclick=()=>e(!0),B("voiceOn").checked=!Yd(),B("voiceOn").onchange=()=>vS(!B("voiceOn").checked),B("tryVoice").onclick=async()=>{const i=await no("右上外側 8 顆，出血 3 點。確認嗎？",{local:Is[Qe.value].fewWords});B("voiceNote")&&(B("voiceNote").textContent=i?"":Yd()?"摘要的聲音已關掉":"這台裝置沒有可用的中文聲音，摘要只會顯示在畫面上")},B("soundOn").checked=!Vp(),B("soundOn").onchange=()=>{gS(!B("soundOn").checked),Cu()};for(const[i,{name:s}]of Object.entries(lh)){const r=document.createElement("button");r.textContent="▷ "+s,r.onclick=()=>ze(i,1,!0),B("tones").append(r)}};B("scales").onclick=()=>{an()&&Jy(bn,we,n=>{Lr.push({q:ae,all:we}),we=n,He.close(),ni()})};B("way").onclick=()=>{an()&&Wy(bn,we,n=>{Lr.push({q:ae,all:we}),we=n,es()&&(ae=gl(le(we[0])?.t.tooth??ae*10)),He.close(),ni()})};B("restNormal").onclick=()=>{an()&&Qy(bn,Te(),n=>{He.close(),Po(n)})};B("export").onclick=()=>{if(an()){bn("<h2>匯出全口 JSON</h2>"+wf(we)+'<div id="unchecked"></div><p class="auditNote">標準版照 SOP 的格式，不含出血紀錄和分級標準。'+ym(we).join("")+"要保留請用完整版。</p>"+Ve.examHtml()+'<p class="auditNote">檢查日期、術前術後和修改紀錄只會放進完整版。</p><button id="std">SOP v3.0 標準版</button><button class="solid" id="full">含 BOP 完整版</button>'),_h(),Ve.wireExam();for(let n of["std","full"])B(n).onclick=()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n==="std"?Mm(we):Ve.file(),null,2)],{type:"application/json"}));const e=n==="std"?"PerioVoice-std.json":Ve.fileName();t.download=gi==="sample"?e.replace("-","-sample-"):e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),He.close()}}};B("help").onclick=()=>bn("<h2>操作指南 · SOP v3.0</h2><p>上面三個分頁：「報數」只留牙位、剛收到的數字和麥克風。「核對」放紀錄表、判讀表和紀錄管理。「說明」放圖和患者展示。引擎、報法、打字和範例在「報數」下面的「更多」。</p><p>用瀏覽器語音時，報完一側停一下，程式會唸摘要，例如「右上外側 8 顆，出血 6 點，兩處要看」。唸的時候麥克風先停，唸完響一聲再繼續收。說「確認」才寫入，然後自動接到內側。要改就直接說，改完只再唸有變動的地方。少見的數值超過兩處，或有沒聽懂的話，用說的確認會標「未核對」，有空再看畫面。說「取消」會再問一次。說「暫停」以後說什麼都不記，說「繼續」再接著報。忘了說「繼續」就報數，會聽到「還在暫停」。暫停時瀏覽器語音仍在聽，麥克風旁的「暫停」按鈕才會真的關掉麥克風。離線語音聽到「確認」「取消」「暫停」「繼續」不會照做，只會提醒按哪裡，請用按鍵。</p><p>確認寫入後，按「患者展示」以唯讀方式查看已量測的牙面，先打開最深的那顆。每顆牙先顯示探診深度最深的已測點，點其他格即可切換。選「牙根透視」看牙根，點同一按鈕可回正。點雲由牙面等高線上的點組成。「核對」裡的象限判讀表顯示 PD 數字、獨立 BOP 與 AL 藍線。AL 向下遞增，缺測處斷線。可左右滑動並切換內外側，PD 門檻同步調整全口展開的 PD 彩點及判讀表，僅供視覺提示。M、FI 是單牙級別，紀錄表的「分級標準」寫出每一級的意思，也可以換標準。沒檢查的動搖度和根叉是「未記」，0 代表檢查過而且正常，都檢查完可按「分級其餘正常」一次補上。全口展開依 FDI 排列上下顎，報數時放大最近一顆。全站的牙位都像面對患者，左邊是患者的右側。紀錄表的報數順序由綠框的移動表示，畫面不會跟著改排列。只有即時草稿的小卡照報的順序排，方便和聽到的話對照。紫色虛框是少見的數值，請再確認一次，不會擋下寫入。PD 的橘字和紅字是深度，門檻和判讀表一樣。<br/>「試看逐牙報數」模擬逐點即時更新。停止後點草稿上的牙位可回放與重錄，錄音在確認、取消或重整時清除。草稿和紀錄會自動存在這台裝置，關掉再開可以接著做，太久沒用會自動清除，時間在「紀錄管理」可以改。超過 30 分鐘沒用，會先問是不是同一位。「修改紀錄」列出每次改了什麼，「前後比較」對照兩次檢查。回放依辨識回傳時間粗估。若漏碼，請核對重錄取代的碼數，避免後面錯位。</p><p>線框、X 光感、分層可切換 PD／AL，以毫米區間著色，僅為量測分布示意。紅圈表示出血，× 表示缺牙。點牙位核對數值。</p><p>瀏覽器語音可能送至雲端。離線語音首次需連線載入約 50 MB，只聽得懂 0–9 和六個口令：「下一顆」「出血」「重來」「返回」（就是繞回）「前往一六」（就是跳到 16）「跳過」。每面說完請接「下一顆」，數量不對會響低音，說「重來」再把那一面報一次就好。沒有出血不要用說的，可能聽成出血，最後按「其餘未出血」。10 以上數值請手填。若瀏覽器清除快取，需重新連線載入。</p><p>連按「範例演示」和「確認寫入」，逐步體驗缺牙、外側、繞回、內側與補註。每次只處理目前象限。</p><p>先說「一四、一八缺牙」，量到一半才發現也可以說「一二缺牙」。每點先 PD 後 AL，每面三組。每面說完接「下一顆」，數量不對時會停在那一顆，不會往後錯。可分批說「三四 三四 五六」。10–19 請說「十、十一」或打 10/11。阿拉伯數字連寫預設逐碼拆解，務必核對。</p><p>外側由門牙向後，完成後說「繞回」。內側反向回門牙。「重來」或「上一顆」清除最近一面，未滿三點則重填當面。可按復原。「一一外側遠心改四四」只改一點。「跳到一六」先報別顆，「跳過」留白，「從一三重報」清掉 13 之後的同一側再報。表格任何一格都可以直接點來填。空著的牙面會在換邊時列出來。智齒缺牙忘了先說就「繞回」時，程式會問，說「一八缺牙」就從 17 內側接著報。</p><p>「三六植體」標成植體，第二個數字照存但不當成 AL。「一六外側根叉二」記下入口。「一六內側遠心溢膿」和出血分開記。</p><p>「報法」按鈕可以改成全顎路線，或每點只報 PD。只報 PD 時一面三個數字，有退縮再說「退縮一二一」或「正中退縮二」，牙齦蓋過牙冠說「蓋過三三三」，AL 由程式算。沒報邊緣時 AL 留空。</p><p>麥克風也可以用空白鍵或能當鍵盤用的腳踏板控制，按「按鍵與提示音」可換鍵、試聽或關掉提示音。外側報完再按麥克風，會直接從內側開始。象限寫入後會留在原處，再按一下才換到下一個。用按鍵寫入的象限會標「未核對」，可在「紀錄管理」按「已核對」。出血只要點有出血的位點，再按「其餘未出血」補完已量的位點。</p><p>「三四出血」或「一六外側近心出血」。外側也可以說頰側、唇側或 buccal，內側也可以說顎側、舌側、palatal 或 lingual，出血也可以說 BOP，沒出血可以說「未出血」。新的一批先說「出血」，會記在前一批最後一點。報完一面可以說「遠心出血」或「都出血」。「不對」後面接新的數字，等於重報最近一面。閒話會放旁邊，不記錄。若數字剛好是目前象限的牙號，例如 Q1 的「一六出血」，會先問是牙號還是深度。打 1/6出血 則直接記為深度。表格 BOP 點一下記成 ● 出血，再點一下回到 ○ 未記。− 是未出血，之後才流血的話點一下就改成 ●。「其餘未出血」只補已量過的位點，最後一面量完未滿 10 秒會先等滿。點牙齒可改分級。例「一七動搖度二」「一六根叉一」。「三四出血」是剛報的那一點，若也可能是量過的牙號會標橘框。FI 暫開放大臼齒與 14、24。</p><p>Chrome / Edge 語音服務依裝置而異，請勿使用真實病患資料。</p>");const dm=()=>!!Tt?.asks.length&&(!ee||Ms.has(Wa(Tt).id));function Ka(){const n=Tt?.spans||[],t=[...new Set(n.map(c=>c.n+"-"+c.j))];B("stream").hidden=!Tt,B("faces").replaceChildren();const e=ee&&Tt?.aside.at(-1);if(B("setAside").hidden=!e,B("setAside").textContent=e?"沒有記錄：「"+e+"」":"",!Tt)return;const i=le(Tt.s),s=n.at(-1),r=s&&!s.done,o=si(Tt.s)===1;B("streamLabel").textContent="即時草稿 · "+t.length+" 面 · "+(ee?"辨識中":"點牙位核對"),fb(Tt),B("suspect").textContent=Tt.tail?"核對 "+(s?.n??i?.t.tooth??"")+" 附近":r?"尚差 "+(2-s.step)+(o?" 個數字":" 組"):Tt.warn.length?"請看下方提醒":o?"PD":"PD / AL",dm()&&(B("suspect").textContent=Lp(Tt.asks[0])+(ee?"停止後":"")+"待確認"),ee&&s&&hy(t.filter(c=>!Za.has(c)||c===t.at(-1))),ee&&t.forEach(c=>Za.add(c));let a=!1;for(const c of t){const[l,u]=c.split("-").map(Number),h=document.createElement("button"),f=je(Tt.s,l),d=Qa(Tt.s,l,u),g=Ni(f,u),v=g.map(M=>M.pd+"/"+M.al).join(" ");ee&&g.every(M=>M.pd!=null)&&(Ss.has(c)&&Ss.get(c)!==v&&Ui.add(c),Ss.set(c,v));const m=Sn.has(c)||Tt.broken.includes(c);(Ui.has(c)||m)&&(h.className="revised",B("suspect").textContent=m?"可能漏碼，請核對橘框":"辨識有變動，請核對橘框");const p=Tt.maybeTooth.find(M=>M.n===l&&M.j===u);p&&h.classList.add("revised"),g.some((M,S)=>Oi(g,S))&&(h.classList.add("odd"),a=!0),h.innerHTML="<b>"+l+" "+xn[u]+"</b><small>"+[d[0],d[2]].map(M=>dn[u?2-M:M][0]).join(" → ")+"</small><span>"+d.map(M=>_l(f,Qt(f,u)[M])+(g[M].bop?"●":"")).join("　")+"</span>"+(p?"<small>也可能是 "+p.tooth+" 號牙</small>":""),h.dataset.tooth=l,h.disabled=!!ee,h.onclick=()=>fm(l,u),B("faces").append(h)}a&&!Tt.tail&&!Tt.asks.length&&!Ui.size&&!Sn.size&&(B("suspect").textContent="數值少見，請再確認紫框"),B("faces").scrollLeft=B("faces").scrollWidth}let fa=null;function fb({loose:n,s:t}){fa===null&&n.length>1&&!ro(t)?fa=n[1]:n.length>2&&(fa="");const e=n.length===2&&n[1]===fa&&!ro(t);B("nextHint").hidden=!e}let Za=new Set,Ui=new Set,Sn=new Set,Ss=new Map;function fm(n,t){const e=Tt.spans.filter(g=>g.n===n&&g.j===t);if(!e.length||e[0].step!==0)return bn("<h2>跨批次位點</h2>請核對原文，確認後點表格修正。");const i=e[0].offset,s=si(Tt.s),r=s===1?"三個數字，例如 323":"三組，例如 34 34 56",o=e.length*s+(s===2&&e.at(-1).offset+2===Tt.source.length-1&&/^[0-9]$/.test(Tt.tail)?1:0),a=je(Tt.s,n),c=Qa(Tt.s,n,t).map(g=>_l(a,Qt(a,t)[g])).join("　");bn("<h2>"+n+" "+xn[t]+" · 單面核對</h2><p>目前 "+c+'</p><div id="clip"></div><p>若漏碼，請先選這一面實際收到幾碼。剩下的數值會重新配對，請逐顆核對。</p><label>取代 <select id="consume">'+[1,2,3,4,5,6,7,8].map(g=>"<option "+(g===o?"selected":"")+">"+g+"</option>").join("")+'</select> 碼</label> <small id="range"></small><input id="fix" placeholder="重新報'+r+'" aria-label="重填數值"><div class="row"><button id="redo">重錄這一面</button><button id="replace" class="solid">更新草稿</button></div><div id="issue" class="warn"></div>');const l=fy(n+"-"+t);l&&(B("clip").textContent="約略片段 · 依辨識時間定位",B("clip").append(l)),B("consume").onchange=()=>{B("range").textContent="從 "+Tt.source.slice(i,i+ +B("consume").value)+" 開始取代"},B("consume").onchange(),B("fix").oninput=()=>Ve.from("typed"),B("replace").onclick=()=>{try{const g=ig(Tt,n,t,B("fix").value,+B("consume").value);Ui.delete(n+"-"+t),Sn.delete(n+"-"+t),Ss.delete(n+"-"+t),He.close(),gn(g)}catch(g){B("issue").textContent=g.message}};let u,h,f=!1;function d(g){u=null,!f&&(B("redo").disabled=!1,B("redo").textContent="重錄這一面",B("replace").disabled=!1,B("fix").disabled=!1,g&&(B("issue").textContent=g))}He.onclose=()=>{f=!0,u?.stop(),l?.pause(),He.onclose=null},B("redo").onclick=async()=>{if(u){u.stop();return}l?.pause(),B("issue").textContent="",h=!1,B("redo").textContent="停止",B("replace").disabled=!0,B("fix").disabled=!0;const g=(m,p=[])=>{f||(Ve.from(Qe.value),B("fix").value=m,B("issue").textContent=p.length?"有一碼拖得較長，可能是重複的數字少聽到一次，請核對。":"")};Pr();const v=Is[Qe.value];try{if(B("redo").disabled=!0,!v.available())throw Error();if(v.ready()||await v.load(),f)return;const m=await v.start({text:g,guarded({word:p}){f||(B("issue").textContent="「"+p+"」離線要用按鍵。報完請按停止，再按「更新草稿」。")},ended:d,broken(p){f||ze("alarm"),h=!0,d("語音中斷："+p)},paused(p){p||ze("lost"),f||(B("issue").textContent="語音停了一下，請等提示音")},resumed(){ze("ready"),f||(B("issue").textContent="已接回，請繼續")}});if(h)return;if(u=m,f)return u.stop();B("redo").disabled=!1,ze("ready")}catch{f||(B("redo").disabled=!1),d("無法啟動重錄，請手動修正")}}}B("simulate").onclick=()=>{if(!an())return;const n=le(Te()),t=si(Te())===1;if(!n||n.wait){bn("<h2>請先繞回或切換象限</h2>");return}let e=["三四","三四","五六出血","二三","三三","四五","六七","二三","三四"].slice(0,Ue(Te())[n.leg].faces.flatMap(o=>Qt(o.t,o.j)).filter(o=>o.pd===null).length);t&&(e=e.map((o,a)=>o[0]+(a%3===2?o.slice(2):"")));let i=0;const s=()=>{clearInterval(r),am(),xl(),hi(),ze(Ip({said:!0,draft:re,doubt:gr})),Do()};Pr(),Ri(),ri(),Ii(!1),ee={stop:s},ph(),om(),Qe.disabled=Ne.disabled=!0,B("status").textContent="示範中",Le("模擬報數 · 點麥克風停止"),Ve.from("example");const r=setInterval(()=>{i++,gn(e.slice(0,i).map((o,a)=>o+(t?a%3===2?" ":"":" ")).join("")),wu(),i===e.length&&s()},650)};const gi=location.pathname.split("/").pop().split(".")[0];gi==="sample"&&(we=mg(),document.querySelector("h1").textContent="模擬測資",B("testLink").textContent="新紀錄",B("testLink").href="./",_g(),B("modes").firstElementChild.textContent="語音自測");location.protocol==="file:"&&(B("testLink").hidden=!0);let pf;const Ve=lS({save:gi!=="sample"&&gi!=="patient"&&location.protocol!=="file:",read:()=>({all:we,q:ae,text:Ne.value,flagged:Ui,missed:Sn,busy:!!ee}),load:mb,dialog:bn,idle:an,jump:_h,importFile:gb,exportFile:()=>B("export").click(),refuse(){Pr(),ze("count")}});function pb(){B("unchecked").replaceChildren(...Fy(we).map(n=>{const t=document.createElement("div"),e=document.createElement("button"),i=document.createElement("button");return t.className="row warn",e.textContent="去看",e.dataset.jump=n.q||1,i.textContent="已核對",i.onclick=()=>{const s=ae;es()||(ae=n.q),Po({...structuredClone(Te()),unchecked:!1}),ae=s,In(),_h()},t.append((n.q?$i[n.q-1]:"全口")+"還沒核對",e,i),t}))}function _h(){B("unchecked")&&pb(),He.querySelectorAll("[data-jump]").forEach(n=>n.onclick=()=>{ae=Ir=+n.dataset.jump,He.close(),In(),ns("check")})}function mb({all:n,q:t,draft:e}){ee?.stop(),we=n,ae=t,Lr=[],Mo={},Ir=null,B("patient").open&&B("patient").close(),He.close(),ni(),e&&(Ui=new Set(e.flagged),Sn=new Set(e.missed),Ne.value=e.text,ml=!0,hi(),Do())}function gb(){bn('<h2>匯入 PerioVoice JSON</h2><p>僅接受本工具的全口格式，檔案在裝置上讀取。請勿使用真實病患資料。</p><input id="recordFile" type="file" accept=".json,application/json"><div id="loadError" role="alert"></div><div id="candidate"></div>');const n=B("recordFile");n.onchange=async()=>{const t=n.files[0];if(B("candidate").replaceChildren(),B("loadError").textContent="",!!t)try{const e=await Hp(t);if(!n.isConnected||n.files[0]!==t)return;const i=el(e.all,we[0].route),s=Yr(i);B("candidate").innerHTML="<p>已測 "+s.done+" / "+s.total+" 點，缺牙 "+s.missing+" 顆，BOP 已記 "+s.checked+" 點。檢查日期"+(e.exam.date?" "+e.exam.date:"未記")+"，"+sh(e.exam.stage)+"。</p>"+Zy(i)+(e.history?"":'<p class="warn">檔案裡的修改紀錄讀不出來，不會匯入。</p>')+'<p>匯入會取代這份紀錄、修改紀錄與復原歷史。要留著這份，請先到紀錄管理按「下一位，另開一份」。標準版未包含 BOP，匯入後會顯示未記。外側剛完成時請重新下達繞回。</p><button class="solid" id="acceptFile">確認取代並匯入</button>';for(const r of i)r.unchecked=!fs(r);B("acceptFile").onclick=()=>Ve.take({...e,all:i})}catch(e){n.isConnected&&n.files[0]===t&&(B("loadError").textContent=e.message)}}}if(gi!=="sample"&&gi!=="patient"){B("recordBar").hidden=B("records").hidden=B("saved").hidden=!1,B("manage").onclick=Ve.manage,B("wipe").onclick=Ve.clearDialog;for(const[n,t]of[["changesNow",Ve.historyDialog],["compareNow",Ve.compareDialog]])B(n).onclick=()=>an()&&t()}Ve.start();window.addEventListener("beforeunload",n=>{Ve.atRisk({busy:!!ee,text:Ne.value})&&(n.preventDefault(),n.returnValue=!0)});const pm=location.hash.slice(1)||gi,Ja=[...B("views").children];(Ja.find(n=>n.dataset.view===pm)||Ja.find(n=>n.dataset.view==="pano")).click();window.addEventListener("hashchange",()=>{const n=Ja.find(t=>t.dataset.view===location.hash.slice(1));n&&(n.click(),ns("show"))});(Ja.some(n=>n.dataset.view===pm)||["sample","patient"].includes(gi))&&ns("show");gi==="patient"&&vp(oy(),jn,!0);
