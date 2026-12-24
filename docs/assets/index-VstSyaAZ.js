(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const hn=["近心","正中","遠心"],Ae=n=>n?"內側":"外側",Tn=(n,t)=>hn[n?2-t:t],Nh=n=>n===1||n===4,ha=n=>Nh(n.q)?[...n.teeth].reverse():n.teeth,jn=(n,t)=>Nh(n)!==!!t?[2,1,0]:[0,1,2],fd=(n,t)=>jn(n,t)[0]===2,Ui=(n,t)=>{const e=t.charCodeAt(0)-n.charCodeAt(0),i=String.fromCharCode(n.charCodeAt(0)+9),s=RegExp("["+n+"-"+i+"]","g");return r=>r.replace(s,a=>String.fromCharCode(a.charCodeAt(0)+e))},fs=Ui("0","０"),ss=Ui("0","₀"),nc=Ui("0","٠"),xl=Ui("０","0"),pd=Ui("₀","0"),md=Ui("٠","0"),vl=Ui("⑴","①"),ua=n=>md(pd(xl(n))),gd=n=>String.fromCharCode(9312+n-10),Fh=n=>String.fromCharCode(9332+n-10),Ci=n=>n>="①"&&n<="⑩"?n.charCodeAt(0)-9312+10:Number(n),_d=[[/(mesio|disto|mid)-?\s*(?:buccal|labial|facial)/g,"$1外側"],[/(mesio|disto|mid)-?\s*(?:palatal|lingual)/g,"$1內側"],[/(?:buccal|labial|facial)(?:\s*side)?/g,"外側"],[/(?:palatal|lingual)(?:\s*side)?/g,"內側"],[/(?:頰|頬|颊|夾|唇)(?:側|侧|面)|外侧/g,"外側"],[/(?:顎|腭|齶|鄂|舌)(?:側|侧|面)|内侧/g,"內側"],[/mesi(?:al|o)|近中/g,"近心"],[/dist(?:al|o)|远心|遠中|远中/g,"遠心"],[/mid(?:dle)?|中央|中間|中间|中點/g,"正中"],[/((?:近心|正中|遠心)+)[\s、,，]*(外側|內側)/g,"$2$1"],[/(?:not?|without|無|无|沒有|没有|沒|没|未|不)\s*(?:bleeding|bop|出血|流血)|(?:bop|出血)\s*(?:negative|陰性|阴性)/g,"未出血"],[/(?:有\s*)?(?:bleeding|bop|出血|流血)(?:\s*(?:positive|陽性|阳性))?/g,"出血"],[/(?:三點|三個點|三个点|整面|全部|全)都?(?=未?出血)/g,"都"],[/missing|缺失/g,"缺牙"],[/(?:mobility|動搖度?|动摇度?|搖動度?|摇动度?|搖度|摇度|搖|摇)/g,"動搖度"],[/furcation(?:\s*involvement)?|根分叉|根分岔|根岔|分叉|分岔|fi/g,"根叉"],[/(動搖度|根叉)\s*(?:class|grade|degree)?\s*(one|two|three)/g,(n,t,e)=>t+{one:1,two:2,three:3}[e]],[/(動搖度|根叉)\s*(?:class|grade|degree)/g,"$1"],[/(?:其他|其它|其余|剩下)的?/g,"其餘"],[/(?:不對)+|不对|錯了|說錯了?|講錯了?|更正/g,"不對"],[/绕回|繞迴|換(?:到)?內側|换内侧|換側|換邊|換面/g,"繞回"],[/重来/g,"重來"],[/上[一1][颗顆]/g,"上一顆"],[/号/g,"號"],[new RegExp("(?<=[0-9一二三四五六七八號])\\s*(?:和|跟|與|及|還有)\\s*(?=[0-9一二三四十])","g"),"、"]],xd=/^\s*(?:繞回|绕回|繞迴|[換换]到?(?:內|内|顎|腭|舌)[側侧]|換側|換邊|換面)/,vd=n=>_d.reduce((t,[e,i])=>t.replace(e,i),n.toLowerCase()),Oh=n=>n.replaceAll("動搖度","M").replaceAll("根叉","F").replace(/上一顆|重來/g,"R").replace(/[零〇一二兩三四五六七八九幺]/g,t=>"0012234567891"["零〇一二兩三四五六七八九幺".indexOf(t)]).replace(/十([0-9]?)/g,(t,e)=>gd(10+Number(e))).replace(/([MF])其餘正常/g,(t,e)=>"其餘"+e+"0").replace(/([MF])正常/g,(t,e)=>e+"0").replace(/([MF])(?:未檢查|沒檢查|沒有檢查|未記)/g,"$1x").replace(/([MF][0-9d①-⑩])[度級级]/g,"$1"),Bh=/那個|這個|然後|接下來|再來|接著|剛剛|剛才|也|好|喔|哦|欸|嘛|吧|的|[嗯恩呃啊]/g,ic=/^(?:[0-9①-⑩０-９⑴-⑽]|[MF](?:[0-9dx①-⑩]|(?![^]))|R|d|外側|內側|近心|正中|遠心|未?出血|缺牙|繞回|號牙?|都|其餘|不對)+$/,Md=/1(?:點|下|會|起|直|樣|定|邊|些|半)|(?:[0-9]?[①-⑩]|[0-9])(?:秒|分鐘|個|次|天|週|歲|年|遍)/g,zh=/跳過|跳到|下一[顆颗]|植體|溢膿|流膿|退縮|蓋過|改成|改(?=[0-9一二三四五六七八九十])/,da="\\s、,，。；;！!？?",yd=RegExp("["+da+"]+|[^"+da+"]+","g"),Sd=RegExp("^["+da+"]"),ri="[1-4][1-8]",Ed=RegExp("([2-4]?)([②-⑨])(?=(?: *、 *(?:"+ri+"|[2-4]?[②-⑨])(?:號牙?)?)*(?:號| *(?:外側|內側|缺牙|M|F)))","g"),bd=RegExp("(?<![0-9])"+ri+"(?: *、 *"+ri+")+(?=[ 、]*未?出血)","g"),Td=RegExp("(?<![0-9])((?:"+ri+" *、 *)+)(?=[₁-₄][₁-₈])","g"),Ps=n=>n%10-Math.floor(n/10)>=4,Ad=n=>n>=20&&!Ps(n),or="[0-9０-９⑴-⑽零〇一二兩三四五六七八九幺十]",wd=[["later",RegExp(zh.source,"y")],["cut",/[上下][一1]$/y],["idiom",RegExp("[一1](?:點|下(?![一1][顆颗])|會|起|直|樣|定|邊|些|半)|"+or+"+(?:秒|分鐘|個|次|天|週|歲|年|遍)","y")],["whole",RegExp("(?:動搖度|根叉)(?:十"+or+"?|"+or+"|d|其餘正常|正常|未檢查|沒檢查|沒有檢查|未記)[度級级]?|未?出血|缺牙|繞回|上一顆|重來","y")],["open",/動搖度|根叉|外側|內側|近心|正中|遠心|號牙?|都|其餘|不對/y],["number",RegExp(or,"y")],["filler",RegExp(Bh.source,"y")],["other",/[^]/y]];function Rd(n){const t=[];for(let e=0;e<n.length;)for(const[i,s]of wd){s.lastIndex=e;const r=s.exec(n);if(r){t.push({type:i,text:r[0]}),e+=r[0].length;break}}return t}const sc=n=>["other","idiom","cut","later"].includes(n?.type),Cd=/^(?:[頰頬颊夾唇顎腭齶鄂舌外內内近遠远正中缺動动搖摇根分植溢流]|[a-z])/,Pd=/^[好也的]$/,Dd=/^[好的啊喔哦欸嘛吧]$/;function Ld(n,t,e){const i=Rd(n),s=[];let r=[];const a=l=>l.map(c=>c.text).join(""),o=()=>{r.length&&s.push({piece:a(r)}),r=[]};for(let l=0;l<i.length;){if(!sc(i[l])){i[l].type==="number"&&(e=!e),r.push(i[l++]);continue}let c=l+1;for(let x=c;x<i.length&&i[x].type!=="number";x++)if(sc(i[x])){if(i[x].type==="later"||i[l].type==="later")break;c=x+1}let h=i.slice(l,c);const u=r.filter(x=>x.type!=="filler").at(-1),f=i.slice(c).find(x=>x.type!=="filler"),p=a(h),g=u?.type==="open"||h.some(x=>x.type==="later"||x.type==="cut")||/^[a-z]/.test(p),_=Pd.test(r.at(-1)?.text)?r.at(-1).text:"",m=Dd.test(i[c]?.text)?i[c].text:"",d=_+p+m;if(!g&&!e&&d.length>1&&(!f||f.type==="number")){_&&r.pop(),m&&c++;const x=d.length===2&&r.at(-1)?.type==="number"&&i[c]?.type==="number";o(),s.push({piece:d,aside:!0,tight:x}),l=c;continue}const M=[],v=()=>{const x=r.pop();x.type==="number"&&(e=!e),M.unshift(x)};for(;["open","filler"].includes(r.at(-1)?.type);)v();if(M.some(x=>x.type==="open")||Cd.test(p)){const x=r.slice(-2);x.length===2&&!e&&x.every(b=>b.type==="number")&&Ml(t,Oh(a(x)))&&(v(),v())}else e&&r.at(-1)?.type==="number"?v():!g&&!e&&p.length===1&&i[c]?.type==="number"&&(h=[...h,i[c++]]);return o(),s.push({piece:a([...M,...h]),lost:!0,later:h.find(x=>x.type==="later")?.text}),c<i.length&&s.push({piece:a(i.slice(c))}),s}return o(),s}const rc=n=>{const t=[];for(let e=0;e<n.length;e+=2)t.push(n.slice(e,e+2).join("/"));return t.join(" ")},kh=n=>n.length>42?n.slice(0,40)+"…":n;function Id(n,t){const e=vd(xl(n).replaceAll("／","/")).replace(/(1[0-9]|[0-9])\s*\/\s*(1[0-9]|[0-9])/g,(u,...f)=>f.slice(0,2).map(p=>p>=10?Fh(+p):fs(p)).join("")),i=[],s=[],r=[],a=[];let o=0;for(const u of e.match(yd)??[]){if(Sd.test(u)){a.push({piece:u,code:/、/.test(u)?"、":" "});continue}const f=_=>Oh(_.replace(Bh,"")).replace(/^((?:[0-9①-⑩]|號牙?)+)沒有$/,"$1缺牙"),p=f(u);if(!p||ic.test(p)){a.push({piece:u,code:p}),o^=oc(p)%2;continue}const g=(_,m=!1)=>{s.push(tn(_)),r.push({before:tn(a.map(d=>d.piece).join("")),tight:m}),a.push({piece:_,code:" "})};if(!zh.test(u)&&!/[0-9①-⑩０-９⑴-⑽]/.test(p.replace(Md,""))){g(u);continue}for(const _ of Ld(u,t,!!o)){const m=f(_.piece);_.aside?g(_.piece,_.tight):_.lost||m&&!ic.test(m)?a.push({..._,code:" ",lost:!0}):(a.push({piece:_.piece,code:m}),o^=oc(m)%2)}}const l=a.findIndex(u=>u.lost),c=a[l]?.later;if(l>=0&&!c)for(const u of a.slice(l))u.code=" ";let h=a.map(u=>u.code).join("").replace(/([MF]) +(?=[0-9dx①-⑩])/g,"$1").replace(Ed,(u,f,p)=>(f||"1")+(Ci(p)-10)).replace(RegExp("("+ri+")(?:號牙?|(?= *(?:外側|內側|缺牙|M|F)))","g"),(u,f)=>ss(f)).replace(RegExp("(?:"+ri+"[ 、]*)+(?=[₁-₄][₁-₈] *缺牙)","g"),ss).replace(Td,u=>u.replace(RegExp(ri,"g"),f=>(Ps(+f)?ss:nc)(f))).replace(bd,u=>u.replace(RegExp(ri,"g"),nc));if(l>=0){const u=_=>tn(_.map(m=>m.piece).join("")),f=u(a.slice(0,l)),p=u(a.slice(l+1)),g=tn(a[l].piece);i.push({label:g,open:!/[0-9零〇一二兩三四五六七八九幺十０-９⑴-⑽]/.test(p),before:c?void 0:f,note:c?"目前還不支援「"+c+"」，這段不會記錄。":"聽不懂「"+g+"」，漏掉的話後面可能會錯位。",choices:[{label:"略過這段",text:f+" "+p}]})}else{const u=Hh(h,t);h=u.code,u.ask&&i.push(u.ask)}return{marked:vl(h).replace(/[ 、]/g,""),asks:i.map(u=>({items:[],offset:0,end:0,...u})),aside:s,breaks:r}}const oc=n=>n.replace(/[MF][0-9①-⑩]/g,"").match(/[0-9①-⑩０-９⑴-⑽]/g)?.length??0,Ml=(n,t)=>n.teeth.some(e=>!e.is_missing&&String(e.tooth)===t);function Hh(n,t){const e=n.replace(/([MF])[0-9①-⑩]/g,"$1$1");for(const{0:i,index:s}of e.matchAll(/[0-9①-⑩０-９⑴-⑽](?:[0-9①-⑩０-９⑴-⑽ 、]*[0-9①-⑩０-９⑴-⑽])?/g)){const r=e.slice(s+i.length),a=/^ *(?:近心|正中|遠心|都)*未?出血/.test(r)&&i.slice(-2),o=a&&Ml(t,a)?i.slice(0,-2).trimEnd():i,l=Ud(o),c=l??Nd(i,r,t);if(!c)continue;const h=s+(c.skip??0),u=s+(l?o:i).length,f=g=>tn(n.slice(0,h)+" ")+g+tn(" "+n.slice(u)),p=n.slice(0,h)+c.code+n.slice(u);return c.choices?{code:p,ask:{label:kh(tn(n.slice(h,u)).trim()),note:c.note,choices:c.choices.map(({label:g,insert:_})=>({label:g,text:f(_)}))}}:(n=p,Hh(n,t))}return{code:n}}const $r=n=>" "+n.map(t=>t>=10?Fh(t):fs(String(t))).join("")+" ",Vh=n=>n.map(t=>({label:kh(rc(t)),insert:rc(t)}));function Ud(n){const t=n.match(/[0-9①-⑩]+/g)?.find(r=>/[②-⑩]/.test(r)&&r[1]);if(!t)return null;let e=n.indexOf(t);n.slice(0,e).replace(/[ 、]/g,"").length%2&&(e=n.slice(0,e).search(/[^ 、][ 、]*$/));let i=[{values:[],deep:!1}];for(const r of n.slice(e).match(/[^ 、]+/g))for(const a of r){const o=Ci(vl(xl(a))),l=o>10&&r[1]&&/[②-⑩]/.test(a),c=({values:h,deep:u},...f)=>({values:[...h,...f],deep:u||a>="①"&&a<="⑩"&&f[0]>15});i=i.flatMap(h=>l?[c(h,o),c(h,10,o-10)]:[c(h,o)]),i.length>64&&(i.length=64)}if(i=i.filter(r=>r.values.length%2===0),!i.length)return null;const s=i.filter(r=>!r.deep);return s.length&&(i=s),i=i.map(r=>r.values),s.length===1?{skip:e,code:$r(i[0])}:{skip:e,code:$r(i[0]),note:"「十」後面緊接數字，有不同的拆法。也可以改打 7/10 這種寫法。",choices:Vh(i.slice(0,6))}}function Nd(n,t,e){const i=n.match(/[^ 、]+/g);if(i.length<2||!i.every(a=>/^(?:[0-9]|1[0-5])$/.test(a))||!i.some(a=>a[1])||/^[ 、]*(?:[₁-₄]|未?出血)/.test(t)&&i.every(a=>Ml(e,a)))return null;const s=i.map(Number),r=[...i.join("")].map(Number);return s.length%2?null:r.length%2?{code:$r(s)}:{code:$r(r),note:"兩位數有兩種讀法。也可以改打 10/11 這種寫法。",choices:Vh([s,r])}}function tn(n){return ua(vl(n).replace(/([₁-₄][₁-₈])/g," $1號").replace(/([١-٤][١-٨])/g," $1、").replace(/[MF][0-9dx０-９①-⑩]|[0-9０-９①-⑩]{2}/g,t=>/^[０-９①-⑩]{2}$/.test(t)&&/[０-９]/.test(t)?" "+[...t].map(e=>e>="①"&&e<="⑩"?Ci(e):e).join("/")+" ":t)).replace(/[①-⑩]/g,t=>" 十"+" 一二三四五六七八九"[Ci(t)-10].trim()+" ").replace(/([MF])x/g,"$1未檢查").replaceAll("R"," 重來 ").replaceAll("M","動搖度").replaceAll("F","根叉")}const oo={mobility:{nhi:{name:"健保紀錄表",note:"健保表沒有列 0，這裡的 0 代表檢查過、不會搖。",grades:[[0,"檢查過，不會搖"],[1,"已會搖"],[2,"頰舌側水平搖動小於 1 mm"],[3,"頰舌側水平搖動 1 mm 以上"],["D","垂直方向可下壓"]]},miller:{name:"Miller",note:"和健保表的數字不同，這裡的 3 代表垂直也會動。",grades:[[0,"檢查過，只有正常的微小晃動"],[1,"水平搖動增加，最多 1 mm"],[2,"水平搖動超過 1 mm"],[3,"水平和垂直都會搖"]]}},furcation:{hamp:{name:"Hamp",note:"依水平探入的深度分級。健保表記的是幾 mm，目前還不能記。",grades:[[0,"檢查過，探不進根叉"],[1,"水平探入 3 mm 以內"],[2,"水平探入超過 3 mm，沒有貫穿"],[3,"貫穿到另一側"]]},glickman:{name:"Glickman",note:"依骨頭破壞的程度分級。",grades:[[0,"檢查過，沒有根叉病變"],[1,"只影響軟組織，骨頭流失輕微"],[2,"骨頭部分破壞，沒有貫穿"],[3,"貫穿，開口被牙齦蓋住"],[4,"貫穿，看得到開口"]]}}},Ge={mobility:"動搖度",furcation:"根叉"},rn=Object.keys(Ge),fa={mobility:"nhi",furcation:"hamp"},Fd={name:"標準未註明",note:"舊檔沒有寫用哪一套標準。",grades:[0,1,2,3].map(n=>[n,n?"意思未註明":"檢查過，正常"])},Di=(n,t)=>oo[n][t]??Fd,Gh=(n,t,e)=>Di(n,t).grades.some(([i])=>i===e),Us=n=>[n.mobility?"M"+n.mobility:"",n.furcation?"FI"+n.furcation:""].filter(Boolean),Wh=["buccal","lingual"],Yr=["mesial","mid","distal"];function vs(n){return{q:n,phase:0,h:[],teeth:Array.from({length:8},(t,e)=>({quadrant:n,tooth:10*n+e+1,is_missing:!1,mobility:null,mobility_scale:fa.mobility,furcation:null,furcation_scale:fa.furcation,measurements:Object.fromEntries(Wh.map((i,s)=>[i,(s?[...Yr].reverse():Yr).map(r=>({site:r,pd:null,al:null,bop:null}))]))}))}}const ke=n=>n.teeth.filter(t=>!t.is_missing);function ee(n){let t=ke(n),e=n.h.length;if(!t.length||e>=t.length*6)return null;let i=+(n.phase>=2),s=Math.floor(e/3);return{t:t[i?2*t.length-1-s:Math.min(s,t.length-1)],j:i,p:e%3,wait:!i&&e===3*t.length}}const qt=(n,t)=>n.measurements[Wh[t]],qs=n=>n.tooth%10>=6||[14,24].includes(n.tooth),Xh=(n,t)=>n.filter(e=>e.j===t).map(e=>"先看 "+e.n+" "+Ae(e.j)+Tn(e.j,e.p)+"，那一點可能是 "+e.tooth+" 號牙。").join("");function ye(n,t){if(!n)throw Error(t)}function ao(n,t,e){n[t]=e;const i=n.unsure?.filter(s=>s!==t);i?.length?n.unsure=i:delete n.unsure}const $s=(n,t)=>ke(n).filter(e=>e[t]===null&&(t==="mobility"||qs(e)));function yl(n,t){for(const e of $s(n,t))ao(e,t,0);return n}function jh(n,t,e){const{mobility_scale:i,furcation_scale:s}=n.teeth[t];n.teeth[t]=Object.assign(vs(n.q).teeth[t],{mobility_scale:i,furcation_scale:s,is_missing:e})}const Bi="[1-4][1-8]",Od="(近心|正中|遠心)",ar=n=>n.match(/../g),pn=n=>RegExp("^"+n),mn={bleedingTeeth:pn("((?:"+Bi+")+)(未)?出血"),sites:pn("((?:"+Bi+")+)(外側|內側)((?:近心|正中|遠心)+|都)(未)?出血"),sideless:pn("("+Bi+")((?:近心|正中|遠心)+|都)(未)?出血"),bleeding:pn("(外側|內側)?((?:近心|正中|遠心)+|都)?(未)?出血"),missing:pn("((?:"+Bi+")+)缺牙"),grade:pn("((?:"+Bi+")+)([MF])([0-9dx①-⑩])"),furcationSide:pn("(?:"+Bi+")*(?:外側|內側|近心|正中|遠心)F"),rest:pn("其餘([MF])0"),restDry:pn("其餘未出血"),wrap:pn("繞回"),back:pn("(?:R|不對(?=[0-9①-⑩]))"),depth:pn("([0-9①-⑩])([0-9①-⑩])")};function ac(n,t){let e;try{e=lo(n,t,!0)}catch(p){e=p.prefix}const{s:i,marked:s,source:r,spans:a,tail:o}=e,l=ee(i),c=/^[0-9①-⑩]$/.test(o),h=s.slice(0,r.length-o.length);if(!l||l.wait)return{single:c,redo:tn(h)};const u={n:l.t.tooth,j:l.j,p:l.p},f=a.find(p=>p.n===u.n&&p.j===u.j);return{at:u,single:c,redo:tn(l.p&&f?s.slice(0,f.offset):h)+(l.p&&f?.p!==0?" 重來":"")}}function lo(n,t,e=!1){let i=structuredClone(n),s=[],r=[],a=[],o="",l="",c="",h=[],u=[],f=[],p=[],g=[];function _(L){let W=i.teeth.find(Y=>Y.tooth===+L);return ye(W,"請確認目前象限與牙位 "+L),W}const m=L=>{let W=_(L);return ye(!W.is_missing,L+" 已標記缺牙"),W},d=i.h.at(-1);let M=d?qt(_(d.n),d.j)[d.p]:null,v=d?{n:d.n,j:d.j}:null;const x=L=>/^[₀-₉]{2}/.test(l.slice(L)),b=L=>/^[٠-٩]{2}/.test(l.slice(L)),T=L=>x(L)||!/^[０-９]{2}/.test(l.slice(L))&&ke(i).some(W=>String(W.tooth)===o.slice(L,L+2)),A=()=>{const L=ee(i);return L&&!L.wait?{n:L.t.tooth,j:L.j,p:L.p}:null},R=()=>{const L=ee(i);return L&&!L.wait?ke(i).length*3*(L.j+1)-i.h.length:0},S=L=>{const W=_(L);return[...qt(W,0),...qt(W,1)].some(Y=>Y.pd!=null)},y=L=>{const W=A();return!!W&&!a.some(Y=>Y.n===W.n&&Y.j===W.j)&&T(L)&&S(o.slice(L,L+2))},C=L=>Xh(g,L),U=(L,W,Y,tt,Q)=>{h.push({label:Y,note:tt,items:[],offset:L,end:L+W,choices:Q.map(([F,z])=>({label:F,text:tn(l.slice(0,L)+z+l.slice(L+W))}))}),s.push(Y+" 待確認")},B=(L,W)=>{const Y=ar(W[1]).map((Q,F)=>({n:+Q,at:L+F*2})),tt=Y.findIndex(Q=>x(Q.at));return{teeth:Y,doubtful:A()?tt<0?Y.length-1:tt:0}},j=L=>{const W=L.slice(1).map((Y,tt)=>Math.sign(Y-L[tt]));return W.every(Y=>Y&&Y===W[0])},N=(L,W)=>{const{teeth:Y,doubtful:tt}=B(L,W),Q=A()?.p;return Y.every(F=>T(F.at))&&j(Y.map(F=>F.n))&&!(Q&&tt&&(Q+tt)%3===0&&Y.slice(0,tt).every(F=>!b(F.at)&&!Ps(F.n)))},D=(L,W,Y)=>{const{teeth:tt,doubtful:Q}=B(L,W);if(!Q)return tt.map(it=>it.n);const F=W[0].slice(W[1].length),z=it=>it.map(ot=>ot.n).join("、");return U(L,W[0].length,z(tt)+Y,z(tt.slice(0,Q))+" 是牙號，還是深度？",Array.from({length:Q+1},(it,ot)=>[(ot?"深度 "+tt.slice(0,ot).map(lt=>[...String(lt.n)].join("/")).join(" ")+"，":"")+z(tt.slice(ot))+" 號"+Y,tt.map((lt,bt)=>(bt<ot?fs:ss)(String(lt.n))).join("")+F])),[]},k=L=>L==="都"?hn:L.match(RegExp(Od,"g")),O=L=>{const W=A();return!!W&&k(L).every(Y=>[0,1,2].slice(0,W.p+1).some(tt=>Tn(W.j,tt)===Y))},J=(L,W,Y,tt,Q=!0)=>{const F=m(L);for(const z of k(Y))qt(F,W).find(it=>it.site===Yr[hn.indexOf(z)]).bop=!tt;s.push(L+" "+Ae(W)+(Y==="都"?"三點":Y)+" "+tt+"出血"),v={n:L,j:W,said:Q}},nt=L=>{const W=c.match(mn.bleedingTeeth);if(!W)return null;const Y=ar(W[1]).map((tt,Q)=>({n:+tt,offset:L+Q*2,depth:null}));return!Y.every(tt=>T(tt.offset))||(j(Y.map(tt=>tt.n))||Y.splice(0,Y.length-1),R()>=ar(W[1]).length&&Y.every(tt=>!x(tt.offset)&&Ad(tt.n))&&!(Y.length>1&&b(L)&&Y.every(tt=>S(tt.n))))?null:{items:Y,no:!!W[2],label:Y.map(tt=>tt.n).join("、")+(W[2]??"")+"出血",offset:Y[0].offset,end:L+W[0].length}};try{for(const[,L,W]of t.replaceAll("／","/").replace(/[０-９]/g,ua).matchAll(/(\d+)\s*\/\s*(\d+)/g))ye([L,W].every(Y=>/^(?:1[0-9]|[0-9])$/.test(Y)),"PD、AL 限 0–19，斜線數值請分組，例如 3/4 10/11。");({marked:l,asks:h,aside:u,breaks:f}=Id(t,i));for(const L of h)if(L.before!==void 0&&!e){const{at:W,redo:Y}=ac(n,L.before);L.at=W,L.choices.unshift({label:W?"從這一面重報":"從這裡重報",text:Y})}if(!e)for(const{before:L,tight:W}of f){const{at:Y,single:tt}=ac(n,L);Y&&(Y.p||tt||W)&&p.push(Y.n+"-"+Y.j)}for(c=o=ua(l);c;){let L;const W=o.length-c.length;if(W>=(h.at(-1)?.end??0)){const Q=nt(W);if(Q){for(const F of Q.items)m(F.n);h.push(Q)}}const Y=h.at(-1),tt=Y?.items.find(Q=>Q.offset===W);if(tt&&!x(W)&&(tt.depth=A()),tt&&!tt.depth)L=[c.slice(0,Y.end-W)],s.push(Y.label+" 待確認");else if(L=c.match(mn.missing)){ye(i.phase===0,"開始測量後無法宣告缺牙");for(let Q of ar(L[1])){const F=_(Q);ye(rn.every(z=>F[z]===null)&&![...qt(F,0),...qt(F,1)].some(z=>z.bop!=null),Q+" 已有檢查資料，請先核對缺牙狀態。"),F.is_missing=!0,s.push(Q+" 缺牙")}}else if((L=c.match(mn.grade))&&N(W,L)){const Q=L[2]==="F"?"furcation":"mobility",F=L[3]==="d"?"D":L[3]==="x"?null:Ci(L[3]),z=Ge[Q]+" "+(F??"未記");for(const it of D(W,L,z)){const ot=m(it),lt=Di(Q,ot[Q+"_scale"]);ye(Q==="mobility"||qs(ot),it+" 未開放根叉紀錄"),ye(F===null||Gh(Q,ot[Q+"_scale"],F),Ge[Q]+"目前用「"+lt.name+"」，只能記 "+lt.grades[0][0]+" 到 "+lt.grades.at(-1)[0]),ao(ot,Q,F),s.push(it+" "+z)}}else{if(c.match(mn.furcationSide))throw Error("目前每顆牙只能記一個根叉分級，還不能分位置。請說「16 根叉二」這種說法。");if(L=c.match(mn.rest)){const Q=L[1]==="F"?"furcation":"mobility",F=$s(i,Q).length;yl(i,Q),s.push(Ge[Q]+"其餘正常 "+F+" 顆")}else if((L=c.match(mn.sites))&&N(W,L)){const Q=+(L[2]==="內側"),F=L[4]??"";for(const z of D(W,L,L[2]+L[3]+F+"出血"))J(z,Q,L[3],F)}else if(L=c.match(mn.restDry)){const Q=ke(i).flatMap(F=>[...qt(F,0),...qt(F,1)]).filter(F=>F.pd!=null&&F.bop==null);ye(Q.length,"沒有已量測而未記出血的位點");for(const F of Q)F.bop=!1;s.push("其餘 "+Q.length+" 點未出血")}else if((L=c.match(mn.sideless))&&T(W)&&(x(W)||Ps(+L[1])||!O(L[2])||y(W))){const Q=m(L[1]).tooth,F=L[2]+(L[3]??"")+"出血",z=!x(W)&&O(L[2]),it=ee(i)?.wait,ot=!A()&&a.length>0&&!x(W)&&!Ps(Q);it&&!ot?J(Q,0,L[2],L[3]??""):U(W,L[0].length,Q+F,(it?C(0):"")+(ot||y(W)?Q+" 是牙號，還是"+(ot?"最後一點的":"")+"深度？":Q+" 是哪一側？"),[...(it?[0]:[0,1]).map(lt=>[Q+" 號 "+Ae(lt)+F,ss(String(Q))+Ae(lt)+F]),...z?[["深度 "+[...String(Q)].join("/")+"，再記"+F,fs(String(Q))+F]]:[],...ot?[["是深度，可能前面多報了一組，先不收這句",""]]:[]])}else if(L=c.match(mn.bleeding)){const Q=L[3]??"";if(L[1]||L[2]){const F=L[2];ye(v&&F,"請說出牙號和位點，例如「16 外側近心出血」");const z=L[1]?+(L[1]==="內側"):v.j,it=m(v.n),ot=k(F).filter(lt=>qt(it,z).find(bt=>bt.site===Yr[hn.indexOf(lt)]).pd===null);if(ot.length&&!v.said){const lt=v.n+" "+Ae(z)+ot.join("、");U(W,L[0].length,L[0],lt+"還沒有數字，可能漏報了一組。",[["先不收「"+L[0]+"」",""]])}else J(v.n,z,F,Q,v.said)}else{ye(M,"請指定出血位點或接在數值對後方");const F=a.length?i.h.at(-1):d;M.bop=!Q,s.push((a.length?"":"前一批最後一點 ")+F.n+" "+Ae(F.j)+Tn(F.j,F.p)+" "+Q+"出血")}}else if(L=c.match(mn.wrap))ye(i.phase===1&&i.h.length%3===0,"請先完成外側三個位點"),ye(i.h.length===ke(i).length*3,"尚有外側未填，請確認缺牙或補齊數值"),i.phase=2,s.push("繞回 "+ee(i).t.tooth+" "+Ae(1));else if(L=c.match(mn.back)){ye(i.h.length,"沒有可回退的紀錄");let Q=i.h.at(-1);i.phase=Q.j+1;do{let F=i.h.pop();const z=a.pop();z&&g.at(-1)?.offset===z.offset&&g.pop(),Object.assign(qt(_(F.n),F.j)[F.p],{pd:null,al:null,bop:null})}while(i.h.length%3);i.h.length||(i.phase=0),s.push("重填 "+Q.n+" "+Ae(Q.j)),M=v=null}else if(!x(W)&&(L=c.match(mn.depth))){let Q=ee(i);ye(Q,C(1)+"本象限已完成，請切換象限或補註"),ye(!Q.wait,C(0)+"外側已完成，請先說「繞回」");let{t:F,j:z,p:it}=Q,ot=F.tooth,lt=i.h.at(-1)?.n??i.q*10;!it&&Math.abs(ot-lt)>1&&r.push(i.teeth.filter(bt=>bt.tooth>Math.min(ot,lt)&&bt.tooth<Math.max(ot,lt)).map(bt=>bt.tooth).join("、")+" 缺牙，請確認本組屬於 "+ot),M=qt(F,z)[it],M.pd=Ci(L[1]),M.al=Ci(L[2]),v={n:ot,j:z},!tt&&/^..未?出血/.test(c)&&y(W)&&g.push({n:ot,j:z,p:it,offset:W,tooth:+o.slice(W,W+2),text:tn(l.slice(0,W)+ss(o.slice(W,W+2))+l.slice(W+2))}),a.push({n:ot,j:z,p:it,offset:W}),i.h.push({n:ot,j:z,p:it}),i.phase=z+1,ee(i)||(i.phase=3),s.push(ot+" "+Ae(z)[0]+Tn(z,it).replace(/心|正/,"")+" "+M.pd+"/"+M.al)}else throw x(W)&&m(o.slice(W,W+2)),Error(c.startsWith("不對")?"「不對」後面請接這一面新的數字":x(W)?o.slice(W,W+2)+" 號要做什麼？例如「16 外側近心出血」「16 動搖度二」":"無法解析「"+tn(c.slice(0,10)).trim()+"」，請確認 PD／AL 成對及口令")}c=c.slice(L[0].length),!/出血$/.test(L[0])&&!a.length&&(M=v=null)}ye(s.length||u.length||h.length,"請輸入口令"),ye(!h.length,h[0]?.note??"「"+h[0]?.label+"」可能是牙號，也可能是 PD／AL，請先確認。")}catch(L){throw L.prefix={s:i,log:s,warn:r,asks:h,aside:u,broken:p,maybeTooth:g,source:o,marked:l,spans:a,tail:c},L}return{s:i,log:s,warn:r,asks:h,aside:u,broken:p,maybeTooth:g,source:o,marked:l,spans:a,tail:""}}function yo(n,t,e=[]){const i=n.marked.split("");for(const{items:s,no:r,offset:a,end:o}of[...t].reverse()){if(!s.length)continue;const l=(r?"未":"")+"出血";i.splice(a,o-a,...s.map(({n:c},h)=>e[h]?.map(u=>" "+c+u+l+" ").join("")??fs(String(c))),e[s.length-1]?"":l)}return tn(i.join(""))}function Bd(n,t,e,i,s){const r=n.spans.filter(u=>u.n===t&&u.j===e);ye(r.length&&r[0].p===0,"此面從先前批次開始，請改用表格更正"),ye(!i.includes("出血"),"請只報三組 PD／AL");const a=lo(vs(1),i);ye(a.spans.length===3&&a.log.length===3&&/^[0-9①-⑩]{6}$/.test(a.source),"請只報三組 PD／AL");const o=r[0].offset,l=n.source,c=fs(a.source);let h=n.marked;if(s!==r.length*2)ye(/^[0-9①-⑩]+$/.test(l.slice(o,o+s))&&o+s<=l.length,"範圍跨越指令，請直接修正口令"),h=h.slice(0,o)+c+h.slice(o+s);else for(let u=r.length-1;u>=0;u--){const f=r[u].offset;h=h.slice(0,f)+c.slice(u*2,u===r.length-1?6:u*2+2)+h.slice(f+2)}return tn(h)}const gi={pdMin:1,pdDeep:10,probe:15,recession:5,overlap:4,step:5};function qn(n,t){const{pd:e,al:i}=n[t];if(e==null||i==null)return"";const s=i-e,r=Math.max(...[n[t-1],n[t+1]].map(a=>a?.pd==null?0:Math.abs(a.pd-e)));return[e<gi.pdMin&&"PD 是 "+e,e>=gi.pdDeep&&"PD 有 "+e,i>gi.probe&&"AL 超過 "+gi.probe,s>=gi.recession&&"AL 比 PD 多 "+s,-s>=gi.overlap&&"PD 比 AL 多 "+-s,r>=gi.step&&"和旁邊的點差 "+r].filter(Boolean).join("、")}const Ns=n=>n.flatMap(t=>t.teeth);function Sl(n){const t=n.flatMap(ke),e=t.flatMap(a=>[...qt(a,0),...qt(a,1)]),i=e.filter(a=>a.bop!=null),s=e.filter(a=>a.pd!=null),r=i.filter(a=>a.bop).length;return{total:e.length,done:s.length,checked:i.length,positive:r,odd:t.flatMap(a=>[qt(a,0),qt(a,1)]).reduce((a,o)=>a+o.filter((l,c)=>qn(o,c)).length,0),deep:s.filter(a=>a.pd>=6).length,missing:32-t.length}}function Rn(n,t){if(!n)throw Error(t)}function lc(n,t){return Number.isInteger(n)&&n>=0&&n<=t}function zd(n,t,e){const i=t+"_scale",s=n[0]?.[i];return Rn(n.every(r=>r?.[i]===s),Ge[t]+"混用了不同的分級標準。"),s===void 0?n.some(r=>r?.[t])?null:e:(Rn(s===null||Object.hasOwn(oo[t],s),Ge[t]+"的分級標準無法辨識。"),s)}const kd=n=>Ns(n).map(({quadrant:t,tooth:e,is_missing:i,mobility:s,furcation:r,measurements:a})=>({quadrant:t,tooth:e,is_missing:i,mobility:cc(s),furcation:cc(r),measurements:Object.fromEntries(Object.entries(a).map(([o,l])=>[o,l.map(({site:c,pd:h,al:u})=>({site:c,pd:h,al:u}))]))})),cc=n=>n==="D"?3:Math.min(n??0,3);function Hd(n){const t=Ns(n);return rn.flatMap(e=>{const i=n.flatMap(r=>$s(r,e)).length,s=t.filter(r=>r[e]==="D"||r[e]>3);return[i&&Ge[e]+"還有 "+i+" 顆未記，標準版會照舊寫成 0。",s.length&&s.map(r=>r.tooth).join("、")+" 的"+Ge[e]+"是 "+s[0][e]+"，標準版只有 0 到 3，會寫成 3。"].filter(Boolean)})}function qh(n,t=[],e={}){Rn(Array.isArray(n)&&n.length===32,"請選擇包含 32 個 FDI 牙位的 PerioVoice JSON。");const i=Object.fromEntries(rn.map(r=>[r,zd(n,r,e[r])])),s=new Map(n.map(r=>[r?.tooth,r]));return[1,2,3,4].map(r=>{const a=vs(r);for(const h of a.teeth){const u=s.get(h.tooth),f=h.tooth+" 號牙";Rn(u&&u.quadrant===r&&typeof u.is_missing=="boolean",f+" 的編號或缺牙狀態有誤。"),h.is_missing=u.is_missing;for(const p of rn){const g=p+"_scale",_=!(g in u),m=!h.is_missing&&(p==="mobility"||qs(h));let d=u[p],M=!_&&!!u.unsure?.includes?.(p);Rn(d===null?!_:Gh(p,i[p],d),f+" 的分級不適用。"),_&&d===0&&(d=null,M=!0),Rn(m||d===null,f+(h.is_missing?" 同時有缺牙與檢查資料。":" 的分級不適用。")),h[p]=d,i[p]!==void 0&&(h[g]=i[p]),M&&m&&d===null&&(h.unsure??=[]).push(p)}for(const[p,g]of Object.entries(h.measurements)){const _=u.measurements?.[p];Rn(Array.isArray(_)&&_.length===3,f+" 的位點數量有誤。");for(const m of g){const d=_.find(M=>M?.site===m.site);Rn(d&&(d.pd===null&&d.al===null||lc(d.pd,19)&&lc(d.al,19))&&(d.bop==null||typeof d.bop=="boolean"),f+" 的位點或數值有誤。"),Rn(!h.is_missing||d.pd===null&&d.bop==null,f+" 同時有缺牙與檢查資料。"),Object.assign(m,{pd:d.pd,al:d.al,bop:d.bop??null})}}}const o=ke(a);let l=!1;for(const h of[0,1])for(const u of h?[...o].reverse():o)qt(u,h).forEach((f,p)=>{if(f.pd===null){l=!0;return}Rn(!l,"Q"+r+" 位點順序不連續，請確認是否符合本工具的報數順序。"),a.h.push({n:u.tooth,j:h,p})});const c=a.h.length;return a.phase=c?c===o.length*6?3:c>o.length*3||c===o.length*3&&t[r-1]===!0?2:1:0,a})}function $h(n){const t=Sl(n),e=t.total-t.done;return`<div class="summaryBox"><b>${t.done} / ${t.total} 位點</b> · 缺牙 ${t.missing} 顆<br>PD ≥ 6 mm 共 ${t.deep} 點<br>BOP 陽性 ${t.positive} / 已檢 ${t.checked} 點 · 未記 ${t.total-t.checked} 點${t.odd?`<br><span class="warn">數值少見，請再確認 ${t.odd} 點</span>`:""}</div>
 <div class="checkRows">${n.map(i=>{const s=ke(i).length*6,r=ee(i),a=s?r?r.wait?"待繞回":r.t.tooth+" "+Ae(r.j)+Tn(r.j,r.p):"完成":"全缺牙";return`<button data-jump="${i.q}"><b>Q${i.q}</b><span>${i.h.length} / ${s}</span><span>${a}</span></button>`}).join("")}</div><p class="auditNote">${e?"還有 "+e+" 個位點未量測，匯出時以 null 保留。":"已無待測位點。"} 未記 BOP 不算陰性。${rn.map(i=>{const s=n.flatMap(r=>$s(r,i)).length;return s?Ge[i]+"還有 "+s+" 顆未記，不算正常。":""}).join("")}</p>`}function Vd(n,t,e){let i=0,s="",r=!1,a=4,o=6;n.innerHTML=`<div class="cTop"><strong id="cName"></strong>
 <div class="cSides"><button></button><button></button></div>
 <div class="sp"></div><button id="cFold">收合</button></div>
 <div id="cBody"><div class="cFrame"><div class="cLabels"><b>FDI</b><b>BOP</b><b>PD</b><b>AL</b><small></small></div><div class="cScroll"><div class="cRow"></div></div></div>
 <div class="cLegend"><span>PD</span><label>橘 ≥ <select aria-label="PD 橘色門檻"></select></label><label>紅 ≥ <select aria-label="PD 紅色門檻"></select></label><span>mm</span><span class="cBlue">━ AL</span><span><em>●</em> 出血 · − 無 · ○ 未記</span></div></div>`;const l=M=>n.querySelector(M),c=l(".cScroll"),h=l(".cRow"),u=l("#cFold"),f=[...n.querySelectorAll(".cSides button")],[p,g]=n.querySelectorAll("select");let _;function m(){for(const[M,v,x,b]of[[p,1,o-1,a],[g,a+1,19,o]])M.innerHTML=Array.from({length:x-v+1},(T,A)=>"<option>"+(v+A)+"</option>").join(""),M.value=b}m(),p.onchange=g.onchange=()=>{a=+p.value,o=+g.value,m(),e(a,o)},f.forEach((M,v)=>M.onclick=()=>{i=v,r=!1,d(!0)}),u.onclick=()=>{r=!r,d(!0)},h.onclick=M=>{const v=M.target.closest("[data-tooth]");v&&t(+v.dataset.tooth)};function d(M){const{s:v,n:x,current:b,draft:T}=_,A=ha(v),R=jn(v.q,i);if(l("#cName").textContent="Q"+v.q+" 判讀"+(T?" · 草稿":""),f.forEach((D,k)=>{D.textContent=Ae(k),D.setAttribute("aria-pressed",k===i)}),u.textContent=r?"展開":"收合",u.setAttribute("aria-expanded",!r),l("#cBody").hidden=r,r)return;const S=A.map(D=>{const k=i?D.measurements.lingual:D.measurements.buccal;return R.map(O=>k[O])}),y=S.flat().some(D=>D.al>10)?20:10;l(".cLabels small").innerHTML="0<br>"+y;const C=c.scrollLeft;let U="",B="",j=!1;h.innerHTML=A.map((D,k)=>{const O=S[k],J=L=>'<span class="cValues">'+O.map((W,Y)=>{const tt=W[L],Q=L==="bop",F=b&&!b.wait&&b.t.tooth===D.tooth&&b.j===i&&b.p===R[Y],z=Q?tt?"positive":"":L==="al"?"cBlue":tt>=o?"critical":tt>=a?"elevated":"",it=Q?tt?"出血":tt===!1?"未出血":"未記錄":tt==null?"未測":tt+" mm",ot=Q?"":qn(i?D.measurements.lingual:D.measurements.buccal,R[Y]);return`<i title="${D.tooth} ${Ae(i)}${Tn(i,R[Y])} ${L.toUpperCase()} ${it}${ot&&"，請再確認："+ot}" class="${z} ${F?"cNext":""} ${tt==null?"cBlank":""} ${ot&&"odd"}">${Q?tt?"●":tt===!1?"−":"○":tt??"–"}</i>`}).join("")+"</span>";O.forEach((L,W)=>{if(D.is_missing||L.al==null){j=!1;return}const Y=(3*k+W)*24+12,tt=4+32*L.al/y;U+=(j?"L":"M")+Y+" "+tt,j=!0,B+='<circle cx="'+Y+'" cy="'+tt+'" r="2.6"/>'});const nt=Us(D).join(" ");return`<button class="cTooth ${D.tooth===x?"cActive":""} ${D.is_missing?"cAbsent":""}" data-tooth="${D.tooth}"><strong>${D.tooth} <small>${nt}</small></strong>${D.is_missing?"<span>缺牙</span>":J("bop")+J("pd")+J("al")}</button>`}).join("")+`<svg role="img" aria-label="AL 折線，向下增加，0 至 ${y} mm" viewBox="0 0 576 40" preserveAspectRatio="none"><path d="M0 4H576 M0 20H576 M0 36H576" stroke="#d6e6f2" stroke-dasharray="3 3"/><path d="${U}" stroke="#2576d1" stroke-width="1.8" fill="none"/><g fill="#2576d1">${B}</g></svg>`;const N=h.querySelector(".cActive");c.scrollLeft=M&&N?N.offsetLeft+(N.offsetWidth-c.clientWidth)/2:C}return(M,v,x,b,T)=>{const A=v+"/"+x+"/"+(T?M.h.length:""),R=A!==s||!c.clientWidth;R&&(i=x),s=A,_={s:M,n:v,current:b,draft:T},d(R)}}const So=Array.from("零一二三四五六七八九");function Gd(){const n=So.flatMap((t,e)=>[t,...So.slice(e+1).flatMap(i=>[t,i])]);return So.map(t=>{const e=n.indexOf(t);return[...n.slice(e),...n.slice(0,e),t].join(" ")})}const Yh=JSON.stringify(Gd()),Wd="一二五",Xd=1.4,hc=8;function Zh(n){const t=n.map(e=>e.end-e.start);return n.flatMap(({word:e},i)=>{if(!Wd.includes(e))return[];const s=[...t.slice(Math.max(0,i-hc),i),...t.slice(i+1,i+1+hc)].sort((o,l)=>o-l);if(s.length<3)return[];const r=s.length>>1,a=s.length%2?s[r]:(s[r-1]+s[r])/2;return t[i]>a*Xd?[i]:[]})}let Fs;const jd=()=>!!Fs;async function Kh(){if(Fs)return;window.Vosk||await new Promise((t,e)=>{const i=document.createElement("script");i.src="./local/vosk.js",i.onload=t,i.onerror=e,document.head.append(i)});let n;Fs=await Promise.race([window.Vosk.createModel(new URL("./local/cn022.tar.gz",location.href).href,-1),new Promise((t,e)=>n=setTimeout(e,12e4))]).finally(()=>clearTimeout(n))}async function qd(n,t,e,{silence:i=8e3,grace:s=1500}={}){const r=new AudioContext;let a,o,l,c,h,u,f=!1,p=!1,g="",_=[],m=0;function d(){l&&(l.onaudioprocess=null,l.disconnect()),o?.disconnect(),a?.getTracks().forEach(T=>T.stop()),r.close().catch(()=>{})}function M(){clearTimeout(u),f||(u=setTimeout(()=>x("離線語音沒有回應，已停止聆聽"),i))}function v(T,A){setTimeout(()=>{!f&&!p&&T()&&x(A)},s)}function x(T){p||(p=!0,clearTimeout(h),clearTimeout(u),r.state!=="closed"&&d(),c?.remove(),t(T))}try{let T=function(A,R){if(p)return;m--,M();const S=A.replace(/\s/g,"");R&&(_=_.concat(Zh(R).map(y=>g.length+y))),n(g+S,_),R&&(g+=S),f&&m===0&&x()};var b=T;await r.resume(),a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:!0,echoCancellation:!0}});for(const A of a.getTracks())A.onended=()=>{f||x("麥克風斷線了")},A.onmute=()=>v(()=>A.muted,"麥克風被其他程式占用了");if(r.onstatechange=()=>v(()=>r.state!=="running","裝置暫停了收音"),e?.(a),c=new Fs.KaldiRecognizer(r.sampleRate,Yh),c.setWords(!0),c.on("partialresult",A=>T(A.result.partial)),c.on("result",A=>T(A.result.text,A.result.result||[])),c.on("error",()=>x("辨識錯誤，請核對草稿")),o=r.createMediaStreamSource(a),r.audioWorklet){const A=URL.createObjectURL(new Blob([`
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
      `],{type:"text/javascript"}));try{await r.audioWorklet.addModule(A),l=new AudioWorkletNode(r,"perio-capture"),l.port.onmessage=({data:R})=>{if(!p){if(R===null){d(),c.retrieveFinalResult();return}m++,c.acceptWaveformFloat(R,r.sampleRate)}}}catch{l=null}finally{URL.revokeObjectURL(A)}}return l||(l=r.createScriptProcessor(4096,1,1),l.onaudioprocess=A=>{f||(m++,c.acceptWaveform(A.inputBuffer))}),o.connect(l),l.connect(r.destination),M(),{stop(){f||(f=!0,clearTimeout(u),m++,l.port?l.port.postMessage("flush"):(d(),c.retrieveFinalResult()),h=setTimeout(()=>x("處理逾時，請核對草稿"),2e4))}}}catch(T){throw d(),c?.remove(),T}}async function $d(n){await Kh();const t=await fetch(n);if(!t.ok)throw Error("音檔無法讀取");const i=(await new OfflineAudioContext(1,1,16e3).decodeAudioData(await t.arrayBuffer())).getChannelData(0),s=new Fs.KaldiRecognizer(16e3,Yh);s.setWords(!0);try{return await new Promise((r,a)=>{let o="",l=[],c=0;const h=setTimeout(()=>a(Error("辨識逾時")),9e4);function u(){if(c>i.length){clearTimeout(h),r({text:o,suspects:l});return}if(c===i.length){c++,s.retrieveFinalResult();return}const f=c;c=Math.min(c+4e3,i.length),s.acceptWaveformFloat(i.slice(f,c),16e3)}s.on("partialresult",u),s.on("result",f=>{l.push(...Zh(f.result.result||[]).map(p=>o.length+p)),o+=f.result.text.replace(/\s/g,""),u()}),s.on("error",()=>{clearTimeout(h),a(Error("辨識失敗"))}),u()})}finally{s.remove()}}const Yd=[{file:"repeat.wav",seconds:5.2709375,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"fast.wav",seconds:4.2725,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"三四三四三四三四三四三四三四三四三四三四三四三四",edits:0},{file:"quadrant.wav",seconds:20.990875,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五二三三四四五三四三四五六三四四五六",edits:4}],Zd=[{file:"repeat.wav",seconds:7.1245,speed:160,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"八四八四八四八四八四三四八四八四八四八四八四八",edits:12},{file:"fast.wav",seconds:4.5658125,speed:235,expected:"三四三四三四三四三四三四三四三四三四三四三四三四",recognized:"四三九三九三九三九三九三九三九三九三九三九三",edits:12},{file:"quadrant.wav",seconds:22.385375,speed:185,expected:"三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六三四三四五六二三三四四五三四三四三四四五四五六七三三四四五五二三三四四五三四三四五六三四四五五六",recognized:"四三六六二三三六八三三六六七三三六二三三八三六六八六六八三六六二三六八六六七三三三六三六六八六六",edits:66}];function Kd(){return[1,2,3,4].map(n=>{const t=[14,28,38,48][n-1],e=Array.from({length:8},(r,a)=>n*10+a+1).filter(r=>r!==t),i=(r,a)=>[0,1,2].map(o=>{const l=r*7+a*5+o*2,c=r===16&&!a&&o===1?6:r%10>=6?3+l%5:2+l%3,h=c+(c>=6?3:l%2);return c+"/"+h+(c>=5||l%11===0?"出血":"未出血")}).join(" "),s=lo(vs(n),[t+"缺牙",...e.map(r=>i(r,0)),"繞回",...e.reverse().map(r=>i(r,1)),n===1?"16根叉一 17動搖度二":""].join(" ")).s;return rn.reduce(yl,s)})}function Jd(n,t){let e=Array.from({length:t.length+1},(i,s)=>s);for(const i of n){const s=[e[0]+1];for(let r=0;r<t.length;r++)s.push(Math.min(e[r+1]+1,s[r]+1,e[r]+ +(i!==t[r])));e=s}return e.at(-1)}function Qd(){const n=r=>document.getElementById(r),t=[Yd,Zd].flatMap((r,a)=>r.map(({expected:o,file:l},c)=>({expected:o,url:"./clips/"+(a?"basic":"neural")+"-"+l,label:(a?"eSpeak NG":"Piper")+" · "+["重複","加速","長句"][c]+" "+o.length+" 碼"}))),e=document.querySelector(".right");e.hidden=!0,e.insertAdjacentHTML("afterend",`<article class="lab">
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
 </article>`);const i=n("clip"),s=n("testClip");i.onchange=()=>{const r=t[i.selectedIndex];n("player").src=r.url,n("truth").textContent="原文　"+r.expected,n("heardClip").textContent="",n("score").textContent="",n("maybe").textContent=""},i.onchange(),s.onclick=async()=>{const r=t[i.selectedIndex];s.disabled=i.disabled=!0,n("score").textContent="載入模型並辨識中…",n("heardClip").textContent="",n("maybe").textContent="";try{const{text:a,suspects:o}=await $d(r.url);n("heardClip").textContent="辨識　"+(a||"無輸出"),n("score").textContent="辨識 "+a.length+" 碼 · 編輯距離 "+Jd(r.expected,a),o.length&&(n("maybe").textContent="疑似漏碼，請核對："+o.map(l=>"第 "+(l+1)+" 碼「"+a[l]+"」").join("、"))}catch{n("score").textContent="無法完成辨識，請確認網路與可用記憶體後重試。"}finally{s.disabled=i.disabled=!1}}}function tf(n,t){const e=Math.min(19,210/Math.max(1,t),93/Math.max(1,n-t)),i=142;return{scale:e,cej:i,base:i+t*e,margin:i+(t-n)*e}}function ef(n){const{pd:t,al:e,bop:i}=n,s=t!=null&&e!=null,{scale:r,cej:a,base:o,margin:l}=tf(t??0,e??0),c=l+7,h=o-l,u=(_,m,d,M)=>`<path d="M${_} ${m}V${d} M${_-5} ${m}h10 M${_-5} ${d}h10" stroke="${M}" stroke-width="2" fill="none"/>`,f=`M210 ${l} Q216 ${l+h*.3} 209 ${o} C220 ${o} 237 ${l+h*.6} 241 ${l}Z`,p=`M209 388 L209 ${o} C229 ${o} 232 ${c+Math.max(0,h*.5)} 238 ${c} Q241 ${l-6} 257 ${l+2} C278 ${l+12} 284 ${l+53} 331 ${l+63} Q364 ${l+69} 430 ${l+68} L430 388Z`,g=Array.from({length:Math.ceil(o/r)},(_,m)=>`<rect x="216" y="${o-(m+1)*r}" width="8" height="${(m+1)%5===0?5:1.8}" fill="#233a48"/>`).join("");return`<svg class="sectionView" viewBox="0 0 424 380" role="img" aria-label="${s?"PD "+t+"，AL "+e+" 毫米":"未測量"}，局部牙周剖面示意">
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
 <clipPath id="gumCut"><path d="${p}"/></clipPath>
 </defs>
 <path fill="url(#bg)" d="M0 0H424V380H0Z"/>
 <path fill="url(#dentine)" d="M0 54Q40 64 98 38C175 -3 204 52 210 142 L210 384H0Z"/>
 <path fill="#b8814e" opacity=".23" d="M0 51C105 36 163 -5 190 151 Q151 121 150 384H0Z"/>
 <path fill="url(#pulp)" stroke="#d49963" stroke-width="5" d="M-4 147 Q63 139 110 87 C127 74 93 181 91 218 Q90 328 63 384H4 Q36 297 31 235Q35 206 -4 206Z"/>
 <path fill="none" stroke="#942732" stroke-width="4" opacity=".6" d="M26 390Q64 286 48 226T96 128M52 284Q65 264 71 206"/>
 <path fill="url(#ivory)" stroke="#fff2cf" stroke-width="1.2" d="M-5 46C65 75 102 3 161 22C204 36 212 99 210 142Q182 122 166 75C130 39 76 99 -5 86Z"/>
 <path d="M8 53C70 71 119 2 168 31 Q199 46 201 89" stroke="white" stroke-opacity=".56" stroke-width="4" fill="none"/>
 <path d="M207 142V380" stroke="#fff2ca" stroke-width="6" opacity=".66"/>
 <path d="${p}" fill="url(#gingiva)"/>
 <g clip-path="url(#gumCut)">
 <path d="M207 391 L207 ${o} Q240 ${o} 247 ${l+10} C260 ${l+50} 282 ${l+74} 320 ${l+81} Q284 ${l+88} 266 ${l+127} L236 398" fill="#ffb8a9" opacity=".37"/>
 ${Array.from({length:24},(_,m)=>`<path d="M215 ${o+6+m*8} Q${252+m%4*8} ${o+28+m*8} 345 ${o-35+m*12}" stroke="#ffd9c3" stroke-width="1.3" opacity=".19" fill="none"/>`).join("")}
 <path d="${p}" stroke="#ffcdc2" stroke-width="12" opacity=".5" fill="none"/>
 <path d="${p}" stroke="#ffe7d4" stroke-width="3" opacity=".65" fill="none"/>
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
 </svg>`}const El="180",rs={ROTATE:0,DOLLY:1,PAN:2},ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nf=0,uc=1,sf=2,Jh=1,rf=2,Hn=3,ci=0,nn=1,Fe=2,ai=0,os=1,dc=2,fc=3,pc=4,of=5,Ti=100,af=101,lf=102,cf=103,hf=104,uf=200,df=201,ff=202,pf=203,pa=204,ma=205,mf=206,gf=207,_f=208,xf=209,vf=210,Mf=211,yf=212,Sf=213,Ef=214,ga=0,_a=1,xa=2,ps=3,va=4,Ma=5,ya=6,Sa=7,Qh=0,bf=1,Tf=2,li=0,Af=1,wf=2,Rf=3,Cf=4,Pf=5,Df=6,Lf=7,tu=300,ms=301,gs=302,Ea=303,ba=304,co=306,Ta=1e3,wi=1001,Aa=1002,An=1003,If=1004,lr=1005,Pn=1006,Eo=1007,Ri=1008,Ln=1009,eu=1010,nu=1011,Os=1012,bl=1013,Li=1014,Vn=1015,Ys=1016,Tl=1017,Al=1018,Bs=1020,iu=35902,su=35899,ru=1021,ou=1022,bn=1023,zs=1026,ks=1027,au=1028,wl=1029,lu=1030,Rl=1031,Cl=1033,Br=33776,zr=33777,kr=33778,Hr=33779,wa=35840,Ra=35841,Ca=35842,Pa=35843,Da=36196,La=37492,Ia=37496,Ua=37808,Na=37809,Fa=37810,Oa=37811,Ba=37812,za=37813,ka=37814,Ha=37815,Va=37816,Ga=37817,Wa=37818,Xa=37819,ja=37820,qa=37821,$a=36492,Ya=36494,Za=36495,Ka=36283,Ja=36284,Qa=36285,tl=36286,Uf=3200,Nf=3201,cu=0,Ff=1,ni="",_n="srgb",_s="srgb-linear",Zr="linear",se="srgb",zi=7680,mc=519,Of=512,Bf=513,zf=514,hu=515,kf=516,Hf=517,Vf=518,Gf=519,gc=35044,cr=35048,_c="300 es",Dn=2e3,Kr=2001;class Ni{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xc=1234567;const Ds=Math.PI/180,Hs=180/Math.PI;function Ms(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function Pl(n,t){return(n%t+t)%t}function Wf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Xf(n,t,e){return n!==t?(e-n)/(t-n):0}function Ls(n,t,e){return(1-e)*n+e*t}function jf(n,t,e,i){return Ls(n,t,1-Math.exp(-e*i))}function qf(n,t=1){return t-Math.abs(Pl(n,t*2)-t)}function $f(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Yf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Zf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Kf(n,t){return n+Math.random()*(t-n)}function Jf(n){return n*(.5-Math.random())}function Qf(n){n!==void 0&&(xc=n);let t=xc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tp(n){return n*Ds}function ep(n){return n*Hs}function np(n){return(n&n-1)===0&&n!==0}function ip(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rp(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Jr={DEG2RAD:Ds,RAD2DEG:Hs,generateUUID:Ms,clamp:$t,euclideanModulo:Pl,mapLinear:Wf,inverseLerp:Xf,lerp:Ls,damp:jf,pingpong:qf,smoothstep:$f,smootherstep:Yf,randInt:Zf,randFloat:Kf,randFloatSpread:Jf,seededRandom:Qf,degToRad:tp,radToDeg:ep,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:sp,setQuaternionFromProperEuler:rp,normalize:Xe,denormalize:Qi};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-o;const d=l*f+c*p+h*g+u*_,M=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const b=Math.sqrt(v),T=Math.atan2(b,d*M);m=Math.sin(m*T)/b,o=Math.sin(o*T)/b}const x=o*M;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,i=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bo.copy(this).projectOnVector(t),this.sub(bo)}reflect(t){return this.sub(bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bo=new G,vc=new hi;class jt{constructor(t,e,i,s,r,a,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],M=s[1],v=s[4],x=s[7],b=s[2],T=s[5],A=s[8];return r[0]=a*_+o*M+l*b,r[3]=a*m+o*v+l*T,r[6]=a*d+o*x+l*A,r[1]=c*_+h*M+u*b,r[4]=c*m+h*v+u*T,r[7]=c*d+h*x+u*A,r[2]=f*_+p*M+g*b,r[5]=f*m+p*v+g*T,r[8]=f*d+p*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(To.makeScale(t,e)),this}rotate(t){return this.premultiply(To.makeRotation(-t)),this}translate(t,e){return this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const To=new jt;function uu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function op(){const n=Qr("canvas");return n.style.display="block",n}const Mc={};function Vs(n){n in Mc||(Mc[n]=!0,console.warn(n))}function ap(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const yc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){const n={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_s]:{primaries:t,whitePoint:i,transfer:Zr,toXYZ:yc,fromXYZ:Sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:i,transfer:se,toXYZ:yc,fromXYZ:Sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const te=lp();function Wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ki;class cp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ki===void 0&&(ki=Qr("canvas")),ki.width=t.width,ki.height=t.height;const s=ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ki}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wn(e[i]/255)*255):e[i]=Wn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hp=0;class Dl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ao(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let up=0;const wo=new G;class sn extends Ni{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,i=wi,s=wi,r=Pn,a=Ri,o=bn,l=Ln,c=sn.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Ms(),this.name="",this.source=new Dl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wo).x}get height(){return this.source.getSize(wo).y}get depth(){return this.source.getSize(wo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ta:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ta:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=tu;sn.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,i=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(p+1)/2,b=(d+1)/2,T=(h+f)/4,A=(u+_)/4,R=(g+m)/4;return v>x&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=A/i):x>b?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=R/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=A/r,s=R/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dp extends Ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new sn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Dl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends dp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class du extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fp extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zs{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hr.copy(i.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),ur.subVectors(this.max,bs),Hi.subVectors(t.a,bs),Vi.subVectors(t.b,bs),Gi.subVectors(t.c,bs),Yn.subVectors(Vi,Hi),Zn.subVectors(Gi,Vi),_i.subVectors(Hi,Gi);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-_i.z,_i.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,_i.z,0,-_i.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-_i.y,_i.x,0];return!Ro(e,Hi,Vi,Gi,ur)||(e=[1,0,0,0,1,0,0,0,1],!Ro(e,Hi,Vi,Gi,ur))?!1:(dr.crossVectors(Yn,Zn),e=[dr.x,dr.y,dr.z],Ro(e,Hi,Vi,Gi,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Fn=[new G,new G,new G,new G,new G,new G,new G,new G],vn=new G,hr=new Zs,Hi=new G,Vi=new G,Gi=new G,Yn=new G,Zn=new G,_i=new G,bs=new G,ur=new G,dr=new G,xi=new G;function Ro(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xi.fromArray(n,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=i.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const pp=new Zs,Ts=new G,Co=new G;class ys{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):pp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ts,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Co)),this.expandByPoint(Ts.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const On=new G,Po=new G,fr=new G,Kn=new G,Do=new G,pr=new G,Lo=new G;class Ks{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Po.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Po);const r=t.distanceTo(e)*.5,a=-this.direction.dot(fr),o=Kn.dot(this.direction),l=-Kn.dot(fr),c=Kn.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Po).addScaledVector(fr,f),p}intersectSphere(t,e){On.subVectors(t.center,this.origin);const i=On.dot(this.direction),s=On.dot(On)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,i,s,r){Do.subVectors(e,t),pr.subVectors(i,t),Lo.crossVectors(Do,pr);let a=this.direction.dot(Lo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,t);const l=o*this.direction.dot(pr.crossVectors(Kn,pr));if(l<0)return null;const c=o*this.direction.dot(Do.cross(Kn));if(c<0||l+c>a)return null;const h=-o*Kn.dot(Lo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,g,_,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mp,t,gp)}lookAt(t,e,i){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Jn.crossVectors(i,ln),Jn.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Jn.crossVectors(i,ln)),Jn.normalize(),mr.crossVectors(ln,Jn),s[0]=Jn.x,s[4]=mr.x,s[8]=ln.x,s[1]=Jn.y,s[5]=mr.y,s[9]=ln.y,s[2]=Jn.z,s[6]=mr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],M=i[3],v=i[7],x=i[11],b=i[15],T=s[0],A=s[4],R=s[8],S=s[12],y=s[1],C=s[5],U=s[9],B=s[13],j=s[2],N=s[6],D=s[10],k=s[14],O=s[3],J=s[7],nt=s[11],L=s[15];return r[0]=a*T+o*y+l*j+c*O,r[4]=a*A+o*C+l*N+c*J,r[8]=a*R+o*U+l*D+c*nt,r[12]=a*S+o*B+l*k+c*L,r[1]=h*T+u*y+f*j+p*O,r[5]=h*A+u*C+f*N+p*J,r[9]=h*R+u*U+f*D+p*nt,r[13]=h*S+u*B+f*k+p*L,r[2]=g*T+_*y+m*j+d*O,r[6]=g*A+_*C+m*N+d*J,r[10]=g*R+_*U+m*D+d*nt,r[14]=g*S+_*B+m*k+d*L,r[3]=M*T+v*y+x*j+b*O,r[7]=M*A+v*C+x*N+b*J,r[11]=M*R+v*U+x*D+b*nt,r[15]=M*S+v*B+x*k+b*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+_*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],M=u*m*c-_*f*c+_*l*p-o*m*p-u*l*d+o*f*d,v=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,x=h*_*c-g*u*c+g*o*p-a*_*p-h*o*d+a*u*d,b=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,T=e*M+i*v+s*x+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=M*A,t[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*d-i*f*d)*A,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*d+i*l*d)*A,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*A,t[4]=v*A,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*A,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*A,t[8]=x*A,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*d-e*u*d)*A,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*d+e*o*d)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*A,t[12]=b*A,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*A,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,_=a*h,m=a*u,d=o*u,M=l*c,v=l*h,x=l*u,b=i.x,T=i.y,A=i.z;return s[0]=(1-(_+d))*b,s[1]=(p+x)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+d))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+v)*A,s[9]=(m-M)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Wi.set(s[0],s[1],s[2]).length();const a=Wi.set(s[4],s[5],s[6]).length(),o=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);const c=1/r,h=1/a,u=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Dn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Dn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Kr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Dn,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Dn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Kr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Wi=new G,Mn=new de,mp=new G(0,0,0),gp=new G(1,1,1),Jn=new G,mr=new G,ln=new G,Ec=new de,bc=new hi;class In{constructor(t=0,e=0,i=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bc.setFromEuler(this),this.setFromQuaternion(bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _p=0;const Tc=new G,Xi=new hi,Bn=new de,gr=new G,As=new G,xp=new G,vp=new hi,Ac=new G(1,0,0),wc=new G(0,1,0),Rc=new G(0,0,1),Cc={type:"added"},Mp={type:"removed"},ji={type:"childadded",child:null},Io={type:"childremoved",child:null};class Pe extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new G,e=new In,i=new hi,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new jt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Ac,t)}rotateY(t){return this.rotateOnAxis(wc,t)}rotateZ(t){return this.rotateOnAxis(Rc,t)}translateOnAxis(t,e){return Tc.copy(t).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ac,t)}translateY(t){return this.translateOnAxis(wc,t)}translateZ(t){return this.translateOnAxis(Rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?gr.copy(t):gr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(As,gr,this.up):Bn.lookAt(gr,As,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cc),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),Io.child=t,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Pe.DEFAULT_UP=new G(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new G,zn=new G,Uo=new G,kn=new G,qi=new G,$i=new G,Pc=new G,No=new G,Fo=new G,Oo=new G,Bo=new Me,zo=new Me,ko=new Me;class En{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yn.subVectors(s,e),zn.subVectors(i,e),Uo.subVectors(t,e);const a=yn.dot(yn),o=yn.dot(zn),l=yn.dot(Uo),c=zn.dot(zn),h=zn.dot(Uo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Bo.setScalar(0),zo.setScalar(0),ko.setScalar(0),Bo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,i),ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bo,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(t,e,i,s){return yn.subVectors(i,e),zn.subVectors(t,e),yn.cross(zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),yn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return En.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,i),$i.subVectors(r,i),No.subVectors(t,i);const l=qi.dot(No),c=$i.dot(No);if(l<=0&&c<=0)return e.copy(i);Fo.subVectors(t,s);const h=qi.dot(Fo),u=$i.dot(Fo);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(qi,a);Oo.subVectors(t,r);const p=qi.dot(Oo),g=$i.dot(Oo);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector($i,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Pc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Pc,o);const d=1/(m+_+f);return a=_*d,o=f*d,e.copy(i).addScaledVector(qi,a).addScaledVector($i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Ho(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ht{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=te.workingColorSpace){if(t=Pl(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ho(a,r,t+1/3),this.g=Ho(a,r,t),this.b=Ho(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const i=fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return te.workingToColorSpace(ze.copy(this),t),Math.round($t(ze.r*255,0,255))*65536+Math.round($t(ze.g*255,0,255))*256+Math.round($t(ze.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(ze.copy(this),e);const i=ze.r,s=ze.g,r=ze.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=_n){te.workingToColorSpace(ze.copy(this),t);const e=ze.r,i=ze.g,s=ze.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(_r);const i=Ls(Qn.h,_r.h,e),s=Ls(Qn.s,_r.s,e),r=Ls(Qn.l,_r.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Ht;Ht.NAMES=fu;let yp=0;class Fi extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=os,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pa&&(i.blendSrc=this.blendSrc),this.blendDst!==ma&&(i.blendDst=this.blendDst),this.blendEquation!==Ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Gs extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new G,xr=new kt;let Sp=0;class He{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gc,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gc&&(t.usage=this.usage),t}}class pu extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class mu extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class _e extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Ep=0;const gn=new de,Vo=new Pe,Yi=new G,cn=new Zs,ws=new Zs,Ie=new G;class Ue extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?mu:pu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,i){return gn.makeTranslation(t,e,i),this.applyMatrix4(gn),this}scale(t,e,i){return gn.makeScale(t,e,i),this.applyMatrix4(gn),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(cn.min,ws.min),cn.expandByPoint(Ie),Ie.addVectors(cn.max,ws.max),cn.expandByPoint(Ie)):(cn.expandByPoint(ws.min),cn.expandByPoint(ws.max))}cn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),Ie.add(Yi)),s=Math.max(s,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new G,l[R]=new G;const c=new G,h=new G,u=new G,f=new kt,p=new kt,g=new kt,_=new G,m=new G;function d(R,S,y){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[R].add(_),o[S].add(_),o[y].add(_),l[R].add(m),l[S].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,S=M.length;R<S;++R){const y=M[R],C=y.start,U=y.count;for(let B=C,j=C+U;B<j;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new G,x=new G,b=new G,T=new G;function A(R){b.fromBufferAttribute(s,R),T.copy(b);const S=o[R];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),x.crossVectors(T,S);const C=x.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,S=M.length;R<S;++R){const y=M[R],C=y.start,U=y.count;for(let B=C,j=C+U;B<j;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new He(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dc=new de,vi=new Ks,vr=new ys,Lc=new G,Mr=new G,yr=new G,Sr=new G,Go=new G,Er=new G,Ic=new G,br=new G;class Se extends Pe{constructor(t=new Ue,e=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Go.fromBufferAttribute(u,t),a?Er.addScaledVector(Go,h):Er.addScaledVector(Go.sub(e),h))}e.add(Er)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(vr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(vr,Lc)===null||vi.origin.distanceToSquared(Lc)>(t.far-t.near)**2))&&(Dc.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Dc),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,b=v;x<b;x+=3){const T=o.getX(x),A=o.getX(x+1),R=o.getX(x+2);s=Tr(this,d,t,i,c,h,u,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const M=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=Tr(this,a,t,i,c,h,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,b=v;x<b;x+=3){const T=x,A=x+1,R=x+2;s=Tr(this,d,t,i,c,h,u,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const M=m,v=m+1,x=m+2;s=Tr(this,a,t,i,c,h,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function bp(n,t,e,i,s,r,a,o){let l;if(t.side===nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ci,o),l===null)return null;br.copy(o),br.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(br);return c<e.near||c>e.far?null:{distance:c,point:br.clone(),object:n}}function Tr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Mr),n.getVertexPosition(l,yr),n.getVertexPosition(c,Sr);const h=bp(n,t,e,i,Mr,yr,Sr,Ic);if(h){const u=new G;En.getBarycoord(Ic,Mr,yr,Sr,u),s&&(h.uv=En.getInterpolatedAttribute(s,o,l,c,u,new kt)),r&&(h.uv1=En.getInterpolatedAttribute(r,o,l,c,u,new kt)),a&&(h.normal=En.getInterpolatedAttribute(a,o,l,c,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new G,materialIndex:0};En.getNormal(Mr,yr,Sr,f.normal),h.face=f,h.barycoord=u}return h}class Js extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function g(_,m,d,M,v,x,b,T,A,R,S){const y=x/A,C=b/R,U=x/2,B=b/2,j=T/2,N=A+1,D=R+1;let k=0,O=0;const J=new G;for(let nt=0;nt<D;nt++){const L=nt*C-B;for(let W=0;W<N;W++){const Y=W*y-U;J[_]=Y*M,J[m]=L*v,J[d]=j,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[d]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(W/A),u.push(1-nt/R),k+=1}}for(let nt=0;nt<R;nt++)for(let L=0;L<A;L++){const W=f+L+N*nt,Y=f+L+N*(nt+1),tt=f+(L+1)+N*(nt+1),Q=f+(L+1)+N*nt;l.push(W,Y,Q),l.push(Y,tt,Q),O+=6}o.addGroup(p,O,S),p+=O,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function je(n){const t={};for(let e=0;e<n.length;e++){const i=xs(n[e]);for(const s in i)t[s]=i[s]}return t}function Tp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Ap={clone:xs,merge:je};var wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class _u extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new G,Uc=new kt,Nc=new kt;class Sn extends _u{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Uc,Nc),e.subVectors(Nc,Uc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Ki=1;class Cp extends Pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(Zi,Ki,t,e);s.layers=this.layers,this.add(s);const r=new Sn(Zi,Ki,t,e);r.layers=this.layers,this.add(r);const a=new Sn(Zi,Ki,t,e);a.layers=this.layers,this.add(a);const o=new Sn(Zi,Ki,t,e);o.layers=this.layers,this.add(o);const l=new Sn(Zi,Ki,t,e);l.layers=this.layers,this.add(l);const c=new Sn(Zi,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class xu extends sn{constructor(t=[],e=ms,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pp extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:ai});r.uniforms.tEquirect.value=e;const a=new Se(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Pn),new Cp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class es extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dp={type:"move"};class Wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new es;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class el extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Xo=new G,Lp=new G,Ip=new jt;class ei{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Xo.subVectors(i,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Xo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ip.getNormalMatrix(t),s=this.coplanarPoint(Xo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new ys,Up=new kt(.5,.5),Ar=new G;class Il{constructor(t=new ei,e=new ei,i=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Dn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],M=r[12],v=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-a,p-h,d-g,b-M).normalize(),s[1].setComponents(c+a,p+h,d+g,b+M).normalize(),s[2].setComponents(c+o,p+u,d+_,b+v).normalize(),s[3].setComponents(c-o,p-u,d-_,b-v).normalize(),i)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,p-f,d-m,b-x).normalize();else if(s[4].setComponents(c-l,p-f,d-m,b-x).normalize(),e===Dn)s[5].setComponents(c+l,p+f,d+m,b+x).normalize();else if(e===Kr)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){Mi.center.set(0,0,0);const e=Up.distanceTo(t.center);return Mi.radius=.7071067811865476+e,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vu extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const to=new G,eo=new G,Fc=new de,Rs=new Ks,wr=new ys,jo=new G,Oc=new G;class Np extends Pe{constructor(t=new Ue,e=new vu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)to.fromBufferAttribute(e,s-1),eo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=to.distanceTo(eo);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,t.ray.intersectsSphere(wr)===!1)return;Fc.copy(s).invert(),Rs.copy(t.ray).applyMatrix4(Fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const d=h.getX(_),M=h.getX(_+1),v=Rr(this,t,Rs,l,d,M,_);v&&e.push(v)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),d=Rr(this,t,Rs,l,_,m,g-1);d&&e.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const d=Rr(this,t,Rs,l,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){const _=Rr(this,t,Rs,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Rr(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(to.fromBufferAttribute(o,s),eo.fromBufferAttribute(o,r),e.distanceSqToSegment(to,eo,jo,Oc)>i)return;jo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(jo);if(!(c<t.near||c>t.far))return{distance:c,point:Oc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Bc=new G,zc=new G;class Fp extends Np{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Bc.fromBufferAttribute(e,s),zc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Bc.distanceTo(zc);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Op extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const kc=new de,nl=new Ks,Cr=new ys,Pr=new G;class Hc extends Pe{constructor(t=new Ue,e=new Op){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cr.copy(i.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,t.ray.intersectsSphere(Cr)===!1)return;kc.copy(s).invert(),nl.copy(t.ray).applyMatrix4(kc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,_=p;g<_;g++){const m=c.getX(g);Pr.fromBufferAttribute(u,m),Vc(Pr,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,_=p;g<_;g++)Pr.fromBufferAttribute(u,g),Vc(Pr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Vc(n,t,e,i,s,r,a){const o=nl.distanceSqToPoint(n);if(o<e){const l=new G;nl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Mu extends sn{constructor(t,e,i=Li,s,r,a,o=An,l=An,c,h=zs,u=1){if(h!==zs&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yu extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ul extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const _=[],m=i/2;let d=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(p,2));function M(){const x=new G,b=new G;let T=0;const A=(e-t)/i;for(let R=0;R<=r;R++){const S=[],y=R/r,C=y*(e-t)+t;for(let U=0;U<=s;U++){const B=U/s,j=B*l+o,N=Math.sin(j),D=Math.cos(j);b.x=C*N,b.y=-y*i+m,b.z=C*D,u.push(b.x,b.y,b.z),x.set(N,A,D).normalize(),f.push(x.x,x.y,x.z),p.push(B,1-y),S.push(g++)}_.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const y=_[S][R],C=_[S+1][R],U=_[S+1][R+1],B=_[S][R+1];(t>0||S!==0)&&(h.push(y,C,B),T+=3),(e>0||S!==r-1)&&(h.push(C,U,B),T+=3)}c.addGroup(d,T,0),d+=T}function v(x){const b=g,T=new kt,A=new G;let R=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const C=g;for(let U=0;U<=s;U++){const j=U/s*l+o,N=Math.cos(j),D=Math.sin(j);A.x=S*D,A.y=m*y,A.z=S*N,u.push(A.x,A.y,A.z),f.push(0,y,0),T.x=N*.5+.5,T.y=D*.5*y+.5,p.push(T.x,T.y),g++}for(let U=0;U<s;U++){const B=b+U,j=C+U;x===!0?h.push(j,j+1,B):h.push(j+1,j,B),R+=3}c.addGroup(d,R,x===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nl extends Ul{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Nl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bp{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new kt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new G,s=[],r=[],a=[],o=new G,l=new de;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos($t(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos($t(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Fl(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Dr=new G,qo=new Fl,$o=new Fl,Yo=new Fl;class zp extends Bp{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Dr.subVectors(s[0],s[1]).add(s[0]),c=Dr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),qo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),$o.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Yo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(qo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$o.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(qo.calc(l),$o.calc(l),Yo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Qs extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const M=d*f-a;for(let v=0;v<c;v++){const x=v*u-r;g.push(x,-M,0),_.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){const v=M+c*d,x=M+c*(d+1),b=M+1+c*(d+1),T=M+1+c*d;p.push(v,x,T),p.push(x,b,T)}this.setIndex(p),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ol extends Ue{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,p=new G,g=new kt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const d=r+m/i*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let d=0;d<i;d++){const M=d+m,v=M,x=M+i+1,b=M+i+2,T=M+1;o.push(v,x,T),o.push(x,b,T)}}this.setIndex(o),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ho extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new G,f=new G,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){const M=[],v=d/i;let x=0;d===0&&a===0?x=.5/e:d===i&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const T=b/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(T+x,1-v),M.push(c++)}h.push(M)}for(let d=0;d<i;d++)for(let M=0;M<e;M++){const v=h[d][M+1],x=h[d][M],b=h[d+1][M],T=h[d+1][M+1];(d!==0||a>0)&&p.push(v,x,T),(d!==i-1||l<Math.PI)&&p.push(x,b,T)}this.setIndex(p),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ho(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ls extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zo extends ls{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class kp extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hp extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Su extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class il extends Su{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ko=new de,Gc=new G,Wc=new G;class Vp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),Ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ko,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ws extends _u{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gp extends Vp{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sl extends Su{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Gp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wp extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Xc=new de;class Xp{constructor(t,e,i=0,s=1/0){this.ray=new Ks(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(t,e=!0,i=[]){return rl(t,this,i,e),i.sort(jc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)rl(t[s],this,i,e);return i.sort(jc),i}}function jc(n,t){return n.distance-t.distance}function rl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)rl(r[a],t,e,!0)}}class qc{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$t(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos($t(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class jp extends Ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function $c(n,t,e,i){const s=qp(i);switch(e){case ru:return n*t;case au:return n*t/s.components*s.byteLength;case wl:return n*t/s.components*s.byteLength;case lu:return n*t*2/s.components*s.byteLength;case Rl:return n*t*2/s.components*s.byteLength;case ou:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case Cl:return n*t*4/s.components*s.byteLength;case Br:case zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Pa:return Math.max(n,16)*Math.max(t,8)/4;case wa:case Ca:return Math.max(n,8)*Math.max(t,8)/2;case Da:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case za:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ja:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $a:case Ya:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ka:case Ja:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Qa:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qp(n){switch(n){case Ln:case eu:return{byteLength:1,components:1};case Os:case nu:case Ys:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case Li:case bl:case Vn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);function Eu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $p(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,qm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,ig=`#define DISTANCE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,fg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,xg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,yg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Yp,alphahash_pars_fragment:Zp,alphamap_fragment:Kp,alphamap_pars_fragment:Jp,alphatest_fragment:Qp,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:om,bsdfs:am,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:_m,common:xm,cube_uv_reflection_fragment:vm,defaultnormal_vertex:Mm,displacementmap_pars_vertex:ym,displacementmap_vertex:Sm,emissivemap_fragment:Em,emissivemap_pars_fragment:bm,colorspace_fragment:Tm,colorspace_pars_fragment:Am,envmap_fragment:wm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:Dm,fog_vertex:Lm,fog_pars_vertex:Im,fog_fragment:Um,fog_pars_fragment:Nm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:zm,lights_pars_begin:km,lights_toon_fragment:Vm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:jm,lights_physical_pars_fragment:qm,lights_fragment_begin:$m,lights_fragment_maps:Ym,lights_fragment_end:Zm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:n0,map_particle_fragment:i0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:o0,morphinstance_vertex:a0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:d0,normal_fragment_maps:f0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:y0,opaque_fragment:S0,packing:E0,premultiplied_alpha_fragment:b0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:w0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:D0,shadowmap_vertex:L0,shadowmask_pars_fragment:I0,skinbase_vertex:U0,skinning_pars_vertex:N0,skinning_vertex:F0,skinnormal_vertex:O0,specularmap_fragment:B0,specularmap_pars_fragment:z0,tonemapping_fragment:k0,tonemapping_pars_fragment:H0,transmission_fragment:V0,transmission_pars_fragment:G0,uv_pars_fragment:W0,uv_pars_vertex:X0,uv_vertex:j0,worldpos_vertex:q0,background_vert:$0,background_frag:Y0,backgroundCube_vert:Z0,backgroundCube_frag:K0,cube_vert:J0,cube_frag:Q0,depth_vert:tg,depth_frag:eg,distanceRGBA_vert:ng,distanceRGBA_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:og,linedashed_frag:ag,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:hg,meshlambert_frag:ug,meshmatcap_vert:dg,meshmatcap_frag:fg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:_g,meshphysical_vert:xg,meshphysical_frag:vg,meshtoon_vert:Mg,meshtoon_frag:yg,points_vert:Sg,points_frag:Eg,shadow_vert:bg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:wg},mt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Cn={basic:{uniforms:je([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:je([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:je([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:je([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:je([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:je([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:je([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:je([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:je([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:je([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:je([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:je([mt.common,mt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:je([mt.lights,mt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Cn.physical={uniforms:je([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Lr={r:0,b:0,g:0},yi=new In,Rg=new de;function Cg(n,t,e,i,s,r,a){const o=new Ht(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const b=g(v);b===null?d(o,l):b&&b.isColor&&(d(b,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===co)?(h===void 0&&(h=new Se(new Js(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:xs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(x.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(yi)),h.material.toneMapped=te.getTransfer(b.colorSpace)!==se,(u!==b||f!==b.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Se(new Qs(2,2),new Un({name:"BackgroundMaterial",uniforms:xs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=te.getTransfer(b.colorSpace)!==se,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,p=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,x){v.getRGB(Lr,gu(n)),i.buffers.color.setClear(Lr.r,Lr.g,Lr.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:_,addToRenderList:m,dispose:M}}function Pg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(y,C,U,B,j){let N=!1;const D=u(B,U,C);r!==D&&(r=D,c(r.object)),N=p(y,B,U,j),N&&g(y,B,U,j),j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(y,C,U,B),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,C,U){const B=U.wireframe===!0;let j=i[y.id];j===void 0&&(j={},i[y.id]=j);let N=j[C.id];N===void 0&&(N={},j[C.id]=N);let D=N[B];return D===void 0&&(D=f(l()),N[B]=D),D}function f(y){const C=[],U=[],B=[];for(let j=0;j<e;j++)C[j]=0,U[j]=0,B[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:B,object:y,attributes:{},index:null}}function p(y,C,U,B){const j=r.attributes,N=C.attributes;let D=0;const k=U.getAttributes();for(const O in k)if(k[O].location>=0){const nt=j[O];let L=N[O];if(L===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(L=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(L=y.instanceColor)),nt===void 0||nt.attribute!==L||L&&nt.data!==L.data)return!0;D++}return r.attributesNum!==D||r.index!==B}function g(y,C,U,B){const j={},N=C.attributes;let D=0;const k=U.getAttributes();for(const O in k)if(k[O].location>=0){let nt=N[O];nt===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const L={};L.attribute=nt,nt&&nt.data&&(L.data=nt.data),j[O]=L,D++}r.attributes=j,r.attributesNum=D,r.index=B}function _(){const y=r.newAttributes;for(let C=0,U=y.length;C<U;C++)y[C]=0}function m(y){d(y,0)}function d(y,C){const U=r.newAttributes,B=r.enabledAttributes,j=r.attributeDivisors;U[y]=1,B[y]===0&&(n.enableVertexAttribArray(y),B[y]=1),j[y]!==C&&(n.vertexAttribDivisor(y,C),j[y]=C)}function M(){const y=r.newAttributes,C=r.enabledAttributes;for(let U=0,B=C.length;U<B;U++)C[U]!==y[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function v(y,C,U,B,j,N,D){D===!0?n.vertexAttribIPointer(y,C,U,j,N):n.vertexAttribPointer(y,C,U,B,j,N)}function x(y,C,U,B){_();const j=B.attributes,N=U.getAttributes(),D=C.defaultAttributeValues;for(const k in N){const O=N[k];if(O.location>=0){let J=j[k];if(J===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const nt=J.normalized,L=J.itemSize,W=t.get(J);if(W===void 0)continue;const Y=W.buffer,tt=W.type,Q=W.bytesPerElement,F=tt===n.INT||tt===n.UNSIGNED_INT||J.gpuType===bl;if(J.isInterleavedBufferAttribute){const z=J.data,it=z.stride,ot=J.offset;if(z.isInstancedInterleavedBuffer){for(let lt=0;lt<O.locationSize;lt++)d(O.location+lt,z.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let lt=0;lt<O.locationSize;lt++)m(O.location+lt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let lt=0;lt<O.locationSize;lt++)v(O.location+lt,L/O.locationSize,tt,nt,it*Q,(ot+L/O.locationSize*lt)*Q,F)}else{if(J.isInstancedBufferAttribute){for(let z=0;z<O.locationSize;z++)d(O.location+z,J.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let z=0;z<O.locationSize;z++)m(O.location+z);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let z=0;z<O.locationSize;z++)v(O.location+z,L/O.locationSize,tt,nt,L*Q,L/O.locationSize*z*Q,F)}}else if(D!==void 0){const nt=D[k];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(O.location,nt);break;case 3:n.vertexAttrib3fv(O.location,nt);break;case 4:n.vertexAttrib4fv(O.location,nt);break;default:n.vertexAttrib1fv(O.location,nt)}}}}M()}function b(){R();for(const y in i){const C=i[y];for(const U in C){const B=C[U];for(const j in B)h(B[j].object),delete B[j];delete C[U]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const C=i[y.id];for(const U in C){const B=C[U];for(const j in B)h(B[j].object),delete B[j];delete C[U]}delete i[y.id]}function A(y){for(const C in i){const U=i[C];if(U[y.id]===void 0)continue;const B=U[y.id];for(const j in B)h(B[j].object),delete B[j];delete U[y.id]}}function R(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Dg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==bn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===Ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ln&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Vn&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:b,maxSamples:T}}function Ig(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ei,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:i,v=M*4;let x=d.clippingState||null;l.value=x,x=h(g,f,v,p);for(let b=0;b!==v;++b)x[b]=e[b];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const d=p+_*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,x=p;v!==_;++v,x+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ug(n){let t=new WeakMap;function e(a,o){return o===Ea?a.mapping=ms:o===ba&&(a.mapping=gs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ea||o===ba)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Pp(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ns=4,Yc=[.125,.215,.35,.446,.526,.582],Ai=20,Jo=new Ws,Zc=new Ht;let Qo=null,ta=0,ea=0,na=!1;const bi=(1+Math.sqrt(5))/2,Ji=1/bi,Kc=[new G(-bi,Ji,0),new G(bi,Ji,0),new G(-Ji,0,bi),new G(Ji,0,bi),new G(0,bi,-Ji),new G(0,bi,Ji),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Ng=new G;class Jc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Ng}=r;Qo=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,ta,ea),this._renderer.xr.enabled=na,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Ys,format:bn,colorSpace:_s,depthBuffer:!1},s=Qc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(r)),this._blurMaterial=Og(r,t,e)}return s}_compileMaterial(t){const e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,i,s,r){const l=new Sn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Zc),u.toneMapping=li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Gs({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new Se(new Js,_);let d=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,d=!0):(_.color.copy(Zc),d=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));const b=this._cubeSize;Ir(s,x*b,v>2?b:0,b,b),u.setRenderTarget(s),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ir(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Jo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kc[(s-r-1)%Kc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Se(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ai-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ai;m>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const d=[];let M=0;for(let A=0;A<Ai;++A){const R=A/_,S=Math.exp(-R*R/2);d.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const x=this._sizeLods[s],b=3*x*(s>v-ns?s-v+ns:0),T=4*(this._cubeSize-x);Ir(e,b,T,3*x,2*x),l.setRenderTarget(e),l.render(u,Jo)}}function Fg(n){const t=[],e=[],i=[];let s=n;const r=n-ns+1+Yc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ns?l=Yc[a-n+ns-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,M=new Float32Array(_*g*p),v=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,R=T>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(S,_*g*T),v.set(f,m*g*T);const y=[T,T,T,T,T,T];x.set(y,d*g*T)}const b=new Ue;b.setAttribute("position",new He(M,_)),b.setAttribute("uv",new He(v,m)),b.setAttribute("faceIndex",new He(x,d)),t.push(b),s>ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Qc(n,t,e){const i=new Ii(n,t,e);return i.texture.mapping=co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ir(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Og(n,t,e){const i=new Float32Array(Ai),s=new G(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function th(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function eh(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function Bg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ea||l===ba,h=l===ms||l===gs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Jc(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Jc(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function zg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Vs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kg(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let v=0,x=M.length;v<x;v+=3){const b=M[v+0],T=M[v+1],A=M[v+2];f.push(b,T,T,A,A,b)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const b=v+0,T=v+1,A=v+2;f.push(b,T,T,A,A,b)}}else return;const m=new(uu(f)?mu:pu)(f,1);m.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Hg(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*a,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*_[M];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Gg(n,t,e){const i=new WeakMap,s=new Me;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let y=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let b=o.attributes.position.count*x,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const A=new Float32Array(b*T*4*u),R=new du(A,b,T,u);R.type=Vn,R.needsUpdate=!0;const S=x*4;for(let C=0;C<u;C++){const U=d[C],B=M[C],j=v[C],N=b*T*4*C;for(let D=0;D<U.count;D++){const k=D*S;g===!0&&(s.fromBufferAttribute(U,D),A[N+k+0]=s.x,A[N+k+1]=s.y,A[N+k+2]=s.z,A[N+k+3]=0),_===!0&&(s.fromBufferAttribute(B,D),A[N+k+4]=s.x,A[N+k+5]=s.y,A[N+k+6]=s.z,A[N+k+7]=0),m===!0&&(s.fromBufferAttribute(j,D),A[N+k+8]=s.x,A[N+k+9]=s.y,A[N+k+10]=s.z,A[N+k+11]=j.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new kt(b,T)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Wg(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const bu=new sn,nh=new Mu(1,1),Tu=new du,Au=new fp,wu=new xu,ih=[],sh=[],rh=new Float32Array(16),oh=new Float32Array(9),ah=new Float32Array(4);function Ss(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function uo(n,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Xg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function $g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function Yg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,i))return;ah.set(i),n.uniformMatrix2fv(this.addr,!1,ah),Le(e,i)}}function Zg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,i))return;oh.set(i),n.uniformMatrix3fv(this.addr,!1,oh),Le(e,i)}}function Kg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,i))return;rh.set(i),n.uniformMatrix4fv(this.addr,!1,rh),Le(e,i)}}function Jg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function t1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function e1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function n1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function i1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function s1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function r1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function o1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(nh.compareFunction=hu,r=nh):r=bu,e.setTexture2D(t||r,s)}function a1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Au,s)}function l1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||wu,s)}function c1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tu,s)}function h1(n){switch(n){case 5126:return Xg;case 35664:return jg;case 35665:return qg;case 35666:return $g;case 35674:return Yg;case 35675:return Zg;case 35676:return Kg;case 5124:case 35670:return Jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}function u1(n,t){n.uniform1fv(this.addr,t)}function d1(n,t){const e=Ss(t,this.size,2);n.uniform2fv(this.addr,e)}function f1(n,t){const e=Ss(t,this.size,3);n.uniform3fv(this.addr,e)}function p1(n,t){const e=Ss(t,this.size,4);n.uniform4fv(this.addr,e)}function m1(n,t){const e=Ss(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function g1(n,t){const e=Ss(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _1(n,t){const e=Ss(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function x1(n,t){n.uniform1iv(this.addr,t)}function v1(n,t){n.uniform2iv(this.addr,t)}function M1(n,t){n.uniform3iv(this.addr,t)}function y1(n,t){n.uniform4iv(this.addr,t)}function S1(n,t){n.uniform1uiv(this.addr,t)}function E1(n,t){n.uniform2uiv(this.addr,t)}function b1(n,t){n.uniform3uiv(this.addr,t)}function T1(n,t){n.uniform4uiv(this.addr,t)}function A1(n,t,e){const i=this.cache,s=t.length,r=uo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bu,r[a])}function w1(n,t,e){const i=this.cache,s=t.length,r=uo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Au,r[a])}function R1(n,t,e){const i=this.cache,s=t.length,r=uo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||wu,r[a])}function C1(n,t,e){const i=this.cache,s=t.length,r=uo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tu,r[a])}function P1(n){switch(n){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return x1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return y1;case 5125:return S1;case 36294:return E1;case 36295:return b1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}class D1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=h1(e.type)}}class L1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P1(e.type)}}class I1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function lh(n,t){n.seq.push(t),n.map[t.id]=t}function U1(n,t,e){const i=n.name,s=i.length;for(ia.lastIndex=0;;){const r=ia.exec(i),a=ia.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lh(e,c===void 0?new D1(o,n,t):new L1(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new I1(o),lh(e,u)),e=u}}}class Vr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);U1(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function ch(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const N1=37297;let F1=0;function O1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const hh=new jt;function B1(n){te._getMatrix(hh,te.workingColorSpace,n);const t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case Zr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+O1(n.getShaderSource(t),o)}else return r}function z1(n,t){const e=B1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k1(n,t){let e;switch(t){case Af:e="Linear";break;case wf:e="Reinhard";break;case Rf:e="Cineon";break;case Cf:e="ACESFilmic";break;case Df:e="AgX";break;case Lf:e="Neutral";break;case Pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ur=new G;function H1(){te.getLuminanceCoefficients(Ur);const n=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function G1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Cs(n){return n!==""}function dh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(n){return n.replace(X1,q1)}const j1=new Map;function q1(n,t){let e=Yt[t];if(e===void 0){const i=j1.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ol(e)}const $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(n){return n.replace($1,Y1)}function Y1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Z1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function K1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===gs&&(t="ENVMAP_MODE_REFRACTION"),t}function Q1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qh:t="ENVMAP_BLENDING_MULTIPLY";break;case bf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function t_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function e_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Z1(e),c=K1(e),h=J1(e),u=Q1(e),f=t_(e),p=V1(e),g=G1(r),_=s.createProgram();let m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cs).join(`
`),d.length>0&&(d+=`
`)):(m=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),d=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Yt.tonemapping_pars_fragment:"",e.toneMapping!==li?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,z1("linearToOutputTexel",e.outputColorSpace),H1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),a=ol(a),a=dh(a,e),a=fh(a,e),o=ol(o),o=dh(o,e),o=fh(o,e),a=ph(a),o=ph(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=M+m+a,x=M+d+o,b=ch(s,s.VERTEX_SHADER,v),T=ch(s,s.FRAGMENT_SHADER,x);s.attachShader(_,b),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(b)||"",j=s.getShaderInfoLog(T)||"",N=U.trim(),D=B.trim(),k=j.trim();let O=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,T);else{const nt=uh(s,b,"vertex"),L=uh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+nt+`
`+L)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||k==="")&&(J=!1);J&&(C.diagnostics={runnable:O,programLog:N,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:d}})}s.deleteShader(b),s.deleteShader(T),R=new Vr(s,_),S=W1(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,N1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}let n_=0;class i_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new s_(t),e.set(t,i)),i}}class s_{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}}function r_(n,t,e,i,s,r,a){const o=new Ll,l=new i_,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,U,B){const j=U.fog,N=B.geometry,D=S.isMeshStandardMaterial?U.environment:null,k=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),O=k&&k.mapping===co?k.image.height:null,J=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,L=nt!==void 0?nt.length:0;let W=0;N.morphAttributes.position!==void 0&&(W=1),N.morphAttributes.normal!==void 0&&(W=2),N.morphAttributes.color!==void 0&&(W=3);let Y,tt,Q,F;if(J){const ne=Cn[J];Y=ne.vertexShader,tt=ne.fragmentShader}else Y=S.vertexShader,tt=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),F=l.getFragmentShaderID(S);const z=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),ot=B.isInstancedMesh===!0,lt=B.isBatchedMesh===!0,bt=!!S.map,zt=!!S.matcap,I=!!k,Jt=!!S.aoMap,It=!!S.lightMap,Lt=!!S.bumpMap,St=!!S.normalMap,Zt=!!S.displacementMap,vt=!!S.emissiveMap,Gt=!!S.metalnessMap,fe=!!S.roughnessMap,pe=S.anisotropy>0,P=S.clearcoat>0,E=S.dispersion>0,$=S.iridescence>0,st=S.sheen>0,at=S.transmission>0,et=pe&&!!S.anisotropyMap,Dt=P&&!!S.clearcoatMap,ft=P&&!!S.clearcoatNormalMap,wt=P&&!!S.clearcoatRoughnessMap,Ct=$&&!!S.iridescenceMap,ut=$&&!!S.iridescenceThicknessMap,xt=st&&!!S.sheenColorMap,Ot=st&&!!S.sheenRoughnessMap,Pt=!!S.specularMap,gt=!!S.specularColorMap,Xt=!!S.specularIntensityMap,H=at&&!!S.transmissionMap,dt=at&&!!S.thicknessMap,pt=!!S.gradientMap,Et=!!S.alphaMap,ct=S.alphaTest>0,rt=!!S.alphaHash,At=!!S.extensions;let Vt=li;S.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Vt=n.toneMapping);const ce={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Y,fragmentShader:tt,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:F,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:lt,batchingColor:lt&&B._colorsTexture!==null,instancing:ot,instancingColor:ot&&B.instanceColor!==null,instancingMorph:ot&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:_s,alphaToCoverage:!!S.alphaToCoverage,map:bt,matcap:zt,envMap:I,envMapMode:I&&k.mapping,envMapCubeUVHeight:O,aoMap:Jt,lightMap:It,bumpMap:Lt,normalMap:St,displacementMap:f&&Zt,emissiveMap:vt,normalMapObjectSpace:St&&S.normalMapType===Ff,normalMapTangentSpace:St&&S.normalMapType===cu,metalnessMap:Gt,roughnessMap:fe,anisotropy:pe,anisotropyMap:et,clearcoat:P,clearcoatMap:Dt,clearcoatNormalMap:ft,clearcoatRoughnessMap:wt,dispersion:E,iridescence:$,iridescenceMap:Ct,iridescenceThicknessMap:ut,sheen:st,sheenColorMap:xt,sheenRoughnessMap:Ot,specularMap:Pt,specularColorMap:gt,specularIntensityMap:Xt,transmission:at,transmissionMap:H,thicknessMap:dt,gradientMap:pt,opaque:S.transparent===!1&&S.blending===os&&S.alphaToCoverage===!1,alphaMap:Et,alphaTest:ct,alphaHash:rt,combine:S.combine,mapUv:bt&&_(S.map.channel),aoMapUv:Jt&&_(S.aoMap.channel),lightMapUv:It&&_(S.lightMap.channel),bumpMapUv:Lt&&_(S.bumpMap.channel),normalMapUv:St&&_(S.normalMap.channel),displacementMapUv:Zt&&_(S.displacementMap.channel),emissiveMapUv:vt&&_(S.emissiveMap.channel),metalnessMapUv:Gt&&_(S.metalnessMap.channel),roughnessMapUv:fe&&_(S.roughnessMap.channel),anisotropyMapUv:et&&_(S.anisotropyMap.channel),clearcoatMapUv:Dt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ft&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&_(S.sheenRoughnessMap.channel),specularMapUv:Pt&&_(S.specularMap.channel),specularColorMapUv:gt&&_(S.specularColorMap.channel),specularIntensityMapUv:Xt&&_(S.specularIntensityMap.channel),transmissionMapUv:H&&_(S.transmissionMap.channel),thicknessMapUv:dt&&_(S.thicknessMap.channel),alphaMapUv:Et&&_(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||pe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(bt||Et),fog:!!j,useFog:S.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:it,skinning:B.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:W,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:bt&&S.map.isVideoTexture===!0&&te.getTransfer(S.map.colorSpace)===se,decodeVideoTextureEmissive:vt&&S.emissiveMap.isVideoTexture===!0&&te.getTransfer(S.emissiveMap.colorSpace)===se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fe,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:At&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&S.extensions.multiDraw===!0||lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function d(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const y=g[S.type];let C;if(y){const U=Cn[y];C=Ap.clone(U.uniforms)}else C=S.uniforms;return C}function b(S,y){let C;for(let U=0,B=h.length;U<B;U++){const j=h[U];if(j.cacheKey===y){C=j,++C.usedTimes;break}}return C===void 0&&(C=new e_(n,y,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:b,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:R}}function o_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function a_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function gh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _h(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,g,_,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function o(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||a_),i.length>1&&i.sort(f||gh),s.length>1&&s.sort(f||gh)}function h(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function l_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new _h,n.set(i,[a])):s>=r.length?(a=new _h,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function c_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Ht};break;case"SpotLight":e={position:new G,direction:new G,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function h_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let u_=0;function d_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function f_(n){const t=new c_,e=h_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const s=new G,r=new de,a=new de;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,M=0,v=0,x=0,b=0,T=0,A=0;c.sort(d_);for(let S=0,y=c.length;S<y;S++){const C=c[S],U=C.color,B=C.intensity,j=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(C.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(C.sh.coefficients[D],B);A++}else if(C.isDirectionalLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const k=C.shadow,O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=C.shadow.matrix,M++}i.directional[p]=D,p++}else if(C.isSpotLight){const D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(U).multiplyScalar(B),D.distance=j,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,i.spot[_]=D;const k=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,k.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=k.matrix,C.castShadow){const O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.spotShadow[_]=O,i.spotShadowMap[_]=N,x++}_++}else if(C.isRectAreaLight){const D=t.get(C);D.color.copy(U).multiplyScalar(B),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=D,m++}else if(C.isPointLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const k=C.shadow,O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=D,g++}else if(C.isHemisphereLight){const D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(B),D.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[d]=D,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=A,i.version=u_++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const v=c[d];if(v.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function xh(n){const t=new f_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function p_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new xh(n),t.set(s,[o])):r>=a.length?(o=new xh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`;function __(n,t,e){let i=new Il;const s=new kt,r=new kt,a=new Me,o=new kp({depthPacking:Nf}),l=new Hp,c={},h=e.maxTextureSize,u={[ci]:nn,[nn]:ci,[Fe]:Fe},f=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let d=this.type;this.render=function(T,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ai),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=d!==Hn&&this.type===Hn,j=d===Hn&&this.type!==Hn;for(let N=0,D=T.length;N<D;N++){const k=T[N],O=k.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const J=O.getFrameExtents();if(s.multiply(J),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||B===!0||j===!0){const L=this.type!==Hn?{minFilter:An,magFilter:An}:{};O.map!==null&&O.map.dispose(),O.map=new Ii(s.x,s.y,L),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const nt=O.getViewportCount();for(let L=0;L<nt;L++){const W=O.getViewport(L);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(a),O.updateMatrices(k,L),i=O.getFrustum(),x(A,R,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===Hn&&M(O,R),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,C)};function M(T,A){const R=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,R,p,_,null)}function v(T,A,R,S){let y=null;const C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=R.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=y.uuid,B=A.uuid;let j=c[U];j===void 0&&(j={},c[U]=j);let N=j[B];N===void 0&&(N=y.clone(),j[B]=N,A.addEventListener("dispose",b)),y=N}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Hn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=n.properties.get(y);U.light=R}return y}function x(T,A,R,S,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Hn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const B=t.update(T),j=T.material;if(Array.isArray(j)){const N=B.groups;for(let D=0,k=N.length;D<k;D++){const O=N[D],J=j[O.materialIndex];if(J&&J.visible){const nt=v(T,J,S,y);T.onBeforeShadow(n,T,A,R,B,nt,O),n.renderBufferDirect(R,null,B,nt,T,O),T.onAfterShadow(n,T,A,R,B,nt,O)}}}else if(j.visible){const N=v(T,j,S,y);T.onBeforeShadow(n,T,A,R,B,N,null),n.renderBufferDirect(R,null,B,N,T,null),T.onAfterShadow(n,T,A,R,B,N,null)}}const U=T.children;for(let B=0,j=U.length;B<j;B++)x(U[B],A,R,S,y)}function b(T){T.target.removeEventListener("dispose",b);for(const R in c){const S=c[R],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const x_={[ga]:_a,[xa]:ya,[va]:Sa,[ps]:Ma,[_a]:ga,[ya]:xa,[Sa]:va,[Ma]:ps};function v_(n,t){function e(){let H=!1;const dt=new Me;let pt=null;const Et=new Me(0,0,0,0);return{setMask:function(ct){pt!==ct&&!H&&(n.colorMask(ct,ct,ct,ct),pt=ct)},setLocked:function(ct){H=ct},setClear:function(ct,rt,At,Vt,ce){ce===!0&&(ct*=Vt,rt*=Vt,At*=Vt),dt.set(ct,rt,At,Vt),Et.equals(dt)===!1&&(n.clearColor(ct,rt,At,Vt),Et.copy(dt))},reset:function(){H=!1,pt=null,Et.set(-1,0,0,0)}}}function i(){let H=!1,dt=!1,pt=null,Et=null,ct=null;return{setReversed:function(rt){if(dt!==rt){const At=t.get("EXT_clip_control");rt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),dt=rt;const Vt=ct;ct=null,this.setClear(Vt)}},getReversed:function(){return dt},setTest:function(rt){rt?z(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(rt){pt!==rt&&!H&&(n.depthMask(rt),pt=rt)},setFunc:function(rt){if(dt&&(rt=x_[rt]),Et!==rt){switch(rt){case ga:n.depthFunc(n.NEVER);break;case _a:n.depthFunc(n.ALWAYS);break;case xa:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case va:n.depthFunc(n.EQUAL);break;case Ma:n.depthFunc(n.GEQUAL);break;case ya:n.depthFunc(n.GREATER);break;case Sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=rt}},setLocked:function(rt){H=rt},setClear:function(rt){ct!==rt&&(dt&&(rt=1-rt),n.clearDepth(rt),ct=rt)},reset:function(){H=!1,pt=null,Et=null,ct=null,dt=!1}}}function s(){let H=!1,dt=null,pt=null,Et=null,ct=null,rt=null,At=null,Vt=null,ce=null;return{setTest:function(ne){H||(ne?z(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(ne){dt!==ne&&!H&&(n.stencilMask(ne),dt=ne)},setFunc:function(ne,Nn,wn){(pt!==ne||Et!==Nn||ct!==wn)&&(n.stencilFunc(ne,Nn,wn),pt=ne,Et=Nn,ct=wn)},setOp:function(ne,Nn,wn){(rt!==ne||At!==Nn||Vt!==wn)&&(n.stencilOp(ne,Nn,wn),rt=ne,At=Nn,Vt=wn)},setLocked:function(ne){H=ne},setClear:function(ne){ce!==ne&&(n.clearStencil(ne),ce=ne)},reset:function(){H=!1,dt=null,pt=null,Et=null,ct=null,rt=null,At=null,Vt=null,ce=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,M=null,v=null,x=null,b=null,T=null,A=new Ht(0,0,0),R=0,S=!1,y=null,C=null,U=null,B=null,j=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,k=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=k>=2);let J=null,nt={};const L=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),Y=new Me().fromArray(L),tt=new Me().fromArray(W);function Q(H,dt,pt,Et){const ct=new Uint8Array(4),rt=n.createTexture();n.bindTexture(H,rt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<pt;At++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(dt+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return rt}const F={};F[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(n.DEPTH_TEST),a.setFunc(ps),Lt(!1),St(uc),z(n.CULL_FACE),Jt(ai);function z(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function it(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function ot(H,dt){return u[H]!==dt?(n.bindFramebuffer(H,dt),u[H]=dt,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=dt),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function lt(H,dt){let pt=p,Et=!1;if(H){pt=f.get(dt),pt===void 0&&(pt=[],f.set(dt,pt));const ct=H.textures;if(pt.length!==ct.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,At=ct.length;rt<At;rt++)pt[rt]=n.COLOR_ATTACHMENT0+rt;pt.length=ct.length,Et=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(pt)}function bt(H){return g!==H?(n.useProgram(H),g=H,!0):!1}const zt={[Ti]:n.FUNC_ADD,[af]:n.FUNC_SUBTRACT,[lf]:n.FUNC_REVERSE_SUBTRACT};zt[cf]=n.MIN,zt[hf]=n.MAX;const I={[uf]:n.ZERO,[df]:n.ONE,[ff]:n.SRC_COLOR,[pa]:n.SRC_ALPHA,[vf]:n.SRC_ALPHA_SATURATE,[_f]:n.DST_COLOR,[mf]:n.DST_ALPHA,[pf]:n.ONE_MINUS_SRC_COLOR,[ma]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[gf]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[yf]:n.ONE_MINUS_CONSTANT_COLOR,[Sf]:n.CONSTANT_ALPHA,[Ef]:n.ONE_MINUS_CONSTANT_ALPHA};function Jt(H,dt,pt,Et,ct,rt,At,Vt,ce,ne){if(H===ai){_===!0&&(it(n.BLEND),_=!1);return}if(_===!1&&(z(n.BLEND),_=!0),H!==of){if(H!==m||ne!==S){if((d!==Ti||x!==Ti)&&(n.blendEquation(n.FUNC_ADD),d=Ti,x=Ti),ne)switch(H){case os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dc:n.blendFunc(n.ONE,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,v=null,b=null,T=null,A.set(0,0,0),R=0,m=H,S=ne}return}ct=ct||dt,rt=rt||pt,At=At||Et,(dt!==d||ct!==x)&&(n.blendEquationSeparate(zt[dt],zt[ct]),d=dt,x=ct),(pt!==M||Et!==v||rt!==b||At!==T)&&(n.blendFuncSeparate(I[pt],I[Et],I[rt],I[At]),M=pt,v=Et,b=rt,T=At),(Vt.equals(A)===!1||ce!==R)&&(n.blendColor(Vt.r,Vt.g,Vt.b,ce),A.copy(Vt),R=ce),m=H,S=!1}function It(H,dt){H.side===Fe?it(n.CULL_FACE):z(n.CULL_FACE);let pt=H.side===nn;dt&&(pt=!pt),Lt(pt),H.blending===os&&H.transparent===!1?Jt(ai):Jt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const Et=H.stencilWrite;o.setTest(Et),Et&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),vt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(H){y!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),y=H)}function St(H){H!==nf?(z(n.CULL_FACE),H!==C&&(H===uc?n.cullFace(n.BACK):H===sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),C=H}function Zt(H){H!==U&&(D&&n.lineWidth(H),U=H)}function vt(H,dt,pt){H?(z(n.POLYGON_OFFSET_FILL),(B!==dt||j!==pt)&&(n.polygonOffset(dt,pt),B=dt,j=pt)):it(n.POLYGON_OFFSET_FILL)}function Gt(H){H?z(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function fe(H){H===void 0&&(H=n.TEXTURE0+N-1),J!==H&&(n.activeTexture(H),J=H)}function pe(H,dt,pt){pt===void 0&&(J===null?pt=n.TEXTURE0+N-1:pt=J);let Et=nt[pt];Et===void 0&&(Et={type:void 0,texture:void 0},nt[pt]=Et),(Et.type!==H||Et.texture!==dt)&&(J!==pt&&(n.activeTexture(pt),J=pt),n.bindTexture(H,dt||F[H]),Et.type=H,Et.texture=dt)}function P(){const H=nt[J];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(H){Y.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Y.copy(H))}function Ot(H){tt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),tt.copy(H))}function Pt(H,dt){let pt=c.get(dt);pt===void 0&&(pt=new WeakMap,c.set(dt,pt));let Et=pt.get(H);Et===void 0&&(Et=n.getUniformBlockIndex(dt,H.name),pt.set(H,Et))}function gt(H,dt){const Et=c.get(dt).get(H);l.get(dt)!==Et&&(n.uniformBlockBinding(dt,Et,H.__bindingPointIndex),l.set(dt,Et))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},J=null,nt={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,M=null,v=null,x=null,b=null,T=null,A=new Ht(0,0,0),R=0,S=!1,y=null,C=null,U=null,B=null,j=null,Y.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:it,bindFramebuffer:ot,drawBuffers:lt,useProgram:bt,setBlending:Jt,setMaterial:It,setFlipSided:Lt,setCullFace:St,setLineWidth:Zt,setPolygonOffset:vt,setScissorTest:Gt,activeTexture:fe,bindTexture:pe,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:Ct,texImage3D:ut,updateUBOMapping:Pt,uniformBlockBinding:gt,texStorage2D:ft,texStorage3D:wt,texSubImage2D:st,texSubImage3D:at,compressedTexSubImage2D:et,compressedTexSubImage3D:Dt,scissor:xt,viewport:Ot,reset:Xt}}function M_(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return p?new OffscreenCanvas(P,E):Qr("canvas")}function _(P,E,$){let st=1;const at=pe(P);if((at.width>$||at.height>$)&&(st=$/Math.max(at.width,at.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const et=Math.floor(st*at.width),Dt=Math.floor(st*at.height);u===void 0&&(u=g(et,Dt));const ft=E?g(et,Dt):u;return ft.width=et,ft.height=Dt,ft.getContext("2d").drawImage(P,0,0,et,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+et+"x"+Dt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,E,$,st,at=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let et=E;if(E===n.RED&&($===n.FLOAT&&(et=n.R32F),$===n.HALF_FLOAT&&(et=n.R16F),$===n.UNSIGNED_BYTE&&(et=n.R8)),E===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.R8UI),$===n.UNSIGNED_SHORT&&(et=n.R16UI),$===n.UNSIGNED_INT&&(et=n.R32UI),$===n.BYTE&&(et=n.R8I),$===n.SHORT&&(et=n.R16I),$===n.INT&&(et=n.R32I)),E===n.RG&&($===n.FLOAT&&(et=n.RG32F),$===n.HALF_FLOAT&&(et=n.RG16F),$===n.UNSIGNED_BYTE&&(et=n.RG8)),E===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.RG8UI),$===n.UNSIGNED_SHORT&&(et=n.RG16UI),$===n.UNSIGNED_INT&&(et=n.RG32UI),$===n.BYTE&&(et=n.RG8I),$===n.SHORT&&(et=n.RG16I),$===n.INT&&(et=n.RG32I)),E===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.RGB8UI),$===n.UNSIGNED_SHORT&&(et=n.RGB16UI),$===n.UNSIGNED_INT&&(et=n.RGB32UI),$===n.BYTE&&(et=n.RGB8I),$===n.SHORT&&(et=n.RGB16I),$===n.INT&&(et=n.RGB32I)),E===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),$===n.UNSIGNED_INT&&(et=n.RGBA32UI),$===n.BYTE&&(et=n.RGBA8I),$===n.SHORT&&(et=n.RGBA16I),$===n.INT&&(et=n.RGBA32I)),E===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),E===n.RGBA){const Dt=at?Zr:te.getTransfer(st);$===n.FLOAT&&(et=n.RGBA32F),$===n.HALF_FLOAT&&(et=n.RGBA16F),$===n.UNSIGNED_BYTE&&(et=Dt===se?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(P,E){let $;return P?E===null||E===Li||E===Bs?$=n.DEPTH24_STENCIL8:E===Vn?$=n.DEPTH32F_STENCIL8:E===Os&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Li||E===Bs?$=n.DEPTH_COMPONENT24:E===Vn?$=n.DEPTH_COMPONENT32F:E===Os&&($=n.DEPTH_COMPONENT16),$}function b(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==An&&P.minFilter!==Pn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){const E=P.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&h.delete(E)}function A(P){const E=P.target;E.removeEventListener("dispose",A),y(E)}function R(P){const E=i.get(P);if(E.__webglInit===void 0)return;const $=P.source,st=f.get($);if(st){const at=st[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(P),Object.keys(st).length===0&&f.delete($)}i.remove(P)}function S(P){const E=i.get(P);n.deleteTexture(E.__webglTexture);const $=P.source,st=f.get($);delete st[E.__cacheKey],a.memory.textures--}function y(P){const E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let at=0;at<E.__webglFramebuffer[st].length;at++)n.deleteFramebuffer(E.__webglFramebuffer[st][at]);else n.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)n.deleteFramebuffer(E.__webglFramebuffer[st]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=P.textures;for(let st=0,at=$.length;st<at;st++){const et=i.get($[st]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),a.memory.textures--),i.remove($[st])}i.remove(P)}let C=0;function U(){C=0}function B(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function j(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function N(P,E){const $=i.get(P);if(P.isVideoTexture&&Gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){const st=P.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F($,P,E);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+E)}function D(P,E){const $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){F($,P,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+E)}function k(P,E){const $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){F($,P,E);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+E)}function O(P,E){const $=i.get(P);if(P.version>0&&$.__version!==P.version){z($,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+E)}const J={[Ta]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[Aa]:n.MIRRORED_REPEAT},nt={[An]:n.NEAREST,[If]:n.NEAREST_MIPMAP_NEAREST,[lr]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Eo]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},L={[Of]:n.NEVER,[Gf]:n.ALWAYS,[Bf]:n.LESS,[hu]:n.LEQUAL,[zf]:n.EQUAL,[Vf]:n.GEQUAL,[kf]:n.GREATER,[Hf]:n.NOTEQUAL};function W(P,E){if(E.type===Vn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Pn||E.magFilter===Eo||E.magFilter===lr||E.magFilter===Ri||E.minFilter===Pn||E.minFilter===Eo||E.minFilter===lr||E.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,J[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,J[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,J[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,nt[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,nt[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,L[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===An||E.minFilter!==lr&&E.minFilter!==Ri||E.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Y(P,E){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));const st=E.source;let at=f.get(st);at===void 0&&(at={},f.set(st,at));const et=j(E);if(et!==P.__cacheKey){at[et]===void 0&&(at[et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),at[et].usedTimes++;const Dt=at[P.__cacheKey];Dt!==void 0&&(at[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(E)),P.__cacheKey=et,P.__webglTexture=at[et].texture}return $}function tt(P,E,$){return Math.floor(Math.floor(P/$)/E)}function Q(P,E,$,st){const et=P.updateRanges;if(et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,$,st,E.data);else{et.sort((ut,xt)=>ut.start-xt.start);let Dt=0;for(let ut=1;ut<et.length;ut++){const xt=et[Dt],Ot=et[ut],Pt=xt.start+xt.count,gt=tt(Ot.start,E.width,4),Xt=tt(xt.start,E.width,4);Ot.start<=Pt+1&&gt===Xt&&tt(Ot.start+Ot.count-1,E.width,4)===gt?xt.count=Math.max(xt.count,Ot.start+Ot.count-xt.start):(++Dt,et[Dt]=Ot)}et.length=Dt+1;const ft=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ct=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ut=0,xt=et.length;ut<xt;ut++){const Ot=et[ut],Pt=Math.floor(Ot.start/4),gt=Math.ceil(Ot.count/4),Xt=Pt%E.width,H=Math.floor(Pt/E.width),dt=gt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,Xt,H,dt,pt,$,st,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function F(P,E,$){let st=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=n.TEXTURE_3D);const at=Y(P,E),et=E.source;e.bindTexture(st,P.__webglTexture,n.TEXTURE0+$);const Dt=i.get(et);if(et.version!==Dt.__version||at===!0){e.activeTexture(n.TEXTURE0+$);const ft=te.getPrimaries(te.workingColorSpace),wt=E.colorSpace===ni?null:te.getPrimaries(E.colorSpace),Ct=E.colorSpace===ni||ft===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ut=_(E.image,!1,s.maxTextureSize);ut=fe(E,ut);const xt=r.convert(E.format,E.colorSpace),Ot=r.convert(E.type);let Pt=v(E.internalFormat,xt,Ot,E.colorSpace,E.isVideoTexture);W(st,E);let gt;const Xt=E.mipmaps,H=E.isVideoTexture!==!0,dt=Dt.__version===void 0||at===!0,pt=et.dataReady,Et=b(E,ut);if(E.isDepthTexture)Pt=x(E.format===ks,E.type),dt&&(H?e.texStorage2D(n.TEXTURE_2D,1,Pt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Pt,ut.width,ut.height,0,xt,Ot,null));else if(E.isDataTexture)if(Xt.length>0){H&&dt&&e.texStorage2D(n.TEXTURE_2D,Et,Pt,Xt[0].width,Xt[0].height);for(let ct=0,rt=Xt.length;ct<rt;ct++)gt=Xt[ct],H?pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,gt.width,gt.height,xt,Ot,gt.data):e.texImage2D(n.TEXTURE_2D,ct,Pt,gt.width,gt.height,0,xt,Ot,gt.data);E.generateMipmaps=!1}else H?(dt&&e.texStorage2D(n.TEXTURE_2D,Et,Pt,ut.width,ut.height),pt&&Q(E,ut,xt,Ot)):e.texImage2D(n.TEXTURE_2D,0,Pt,ut.width,ut.height,0,xt,Ot,ut.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Pt,Xt[0].width,Xt[0].height,ut.depth);for(let ct=0,rt=Xt.length;ct<rt;ct++)if(gt=Xt[ct],E.format!==bn)if(xt!==null)if(H){if(pt)if(E.layerUpdates.size>0){const At=$c(gt.width,gt.height,E.format,E.type);for(const Vt of E.layerUpdates){const ce=gt.data.subarray(Vt*At/gt.data.BYTES_PER_ELEMENT,(Vt+1)*At/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Vt,gt.width,gt.height,1,xt,ce)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,gt.width,gt.height,ut.depth,xt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Pt,gt.width,gt.height,ut.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,gt.width,gt.height,ut.depth,xt,Ot,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Pt,gt.width,gt.height,ut.depth,0,xt,Ot,gt.data)}else{H&&dt&&e.texStorage2D(n.TEXTURE_2D,Et,Pt,Xt[0].width,Xt[0].height);for(let ct=0,rt=Xt.length;ct<rt;ct++)gt=Xt[ct],E.format!==bn?xt!==null?H?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,gt.width,gt.height,xt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Pt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,gt.width,gt.height,xt,Ot,gt.data):e.texImage2D(n.TEXTURE_2D,ct,Pt,gt.width,gt.height,0,xt,Ot,gt.data)}else if(E.isDataArrayTexture)if(H){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Pt,ut.width,ut.height,ut.depth),pt)if(E.layerUpdates.size>0){const ct=$c(ut.width,ut.height,E.format,E.type);for(const rt of E.layerUpdates){const At=ut.data.subarray(rt*ct/ut.data.BYTES_PER_ELEMENT,(rt+1)*ct/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ut.width,ut.height,1,xt,Ot,At)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,xt,Ot,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,ut.width,ut.height,ut.depth,0,xt,Ot,ut.data);else if(E.isData3DTexture)H?(dt&&e.texStorage3D(n.TEXTURE_3D,Et,Pt,ut.width,ut.height,ut.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,xt,Ot,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,ut.width,ut.height,ut.depth,0,xt,Ot,ut.data);else if(E.isFramebufferTexture){if(dt)if(H)e.texStorage2D(n.TEXTURE_2D,Et,Pt,ut.width,ut.height);else{let ct=ut.width,rt=ut.height;for(let At=0;At<Et;At++)e.texImage2D(n.TEXTURE_2D,At,Pt,ct,rt,0,xt,Ot,null),ct>>=1,rt>>=1}}else if(Xt.length>0){if(H&&dt){const ct=pe(Xt[0]);e.texStorage2D(n.TEXTURE_2D,Et,Pt,ct.width,ct.height)}for(let ct=0,rt=Xt.length;ct<rt;ct++)gt=Xt[ct],H?pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,xt,Ot,gt):e.texImage2D(n.TEXTURE_2D,ct,Pt,xt,Ot,gt);E.generateMipmaps=!1}else if(H){if(dt){const ct=pe(ut);e.texStorage2D(n.TEXTURE_2D,Et,Pt,ct.width,ct.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Ot,ut)}else e.texImage2D(n.TEXTURE_2D,0,Pt,xt,Ot,ut);m(E)&&d(st),Dt.__version=et.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function z(P,E,$){if(E.image.length!==6)return;const st=Y(P,E),at=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+$);const et=i.get(at);if(at.version!==et.__version||st===!0){e.activeTexture(n.TEXTURE0+$);const Dt=te.getPrimaries(te.workingColorSpace),ft=E.colorSpace===ni?null:te.getPrimaries(E.colorSpace),wt=E.colorSpace===ni||Dt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Ct=E.isCompressedTexture||E.image[0].isCompressedTexture,ut=E.image[0]&&E.image[0].isDataTexture,xt=[];for(let rt=0;rt<6;rt++)!Ct&&!ut?xt[rt]=_(E.image[rt],!0,s.maxCubemapSize):xt[rt]=ut?E.image[rt].image:E.image[rt],xt[rt]=fe(E,xt[rt]);const Ot=xt[0],Pt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),Xt=v(E.internalFormat,Pt,gt,E.colorSpace),H=E.isVideoTexture!==!0,dt=et.__version===void 0||st===!0,pt=at.dataReady;let Et=b(E,Ot);W(n.TEXTURE_CUBE_MAP,E);let ct;if(Ct){H&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Xt,Ot.width,Ot.height);for(let rt=0;rt<6;rt++){ct=xt[rt].mipmaps;for(let At=0;At<ct.length;At++){const Vt=ct[At];E.format!==bn?Pt!==null?H?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,0,0,Vt.width,Vt.height,Pt,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,Xt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,0,0,Vt.width,Vt.height,Pt,gt,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,Xt,Vt.width,Vt.height,0,Pt,gt,Vt.data)}}}else{if(ct=E.mipmaps,H&&dt){ct.length>0&&Et++;const rt=pe(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Xt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ut){H?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,xt[rt].width,xt[rt].height,Pt,gt,xt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Xt,xt[rt].width,xt[rt].height,0,Pt,gt,xt[rt].data);for(let At=0;At<ct.length;At++){const ce=ct[At].image[rt].image;H?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,0,0,ce.width,ce.height,Pt,gt,ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,Xt,ce.width,ce.height,0,Pt,gt,ce.data)}}else{H?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Pt,gt,xt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Xt,Pt,gt,xt[rt]);for(let At=0;At<ct.length;At++){const Vt=ct[At];H?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,0,0,Pt,gt,Vt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,Xt,Pt,gt,Vt.image[rt])}}}m(E)&&d(n.TEXTURE_CUBE_MAP),et.__version=at.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function it(P,E,$,st,at,et){const Dt=r.convert($.format,$.colorSpace),ft=r.convert($.type),wt=v($.internalFormat,Dt,ft,$.colorSpace),Ct=i.get(E),ut=i.get($);if(ut.__renderTarget=E,!Ct.__hasExternalTextures){const xt=Math.max(1,E.width>>et),Ot=Math.max(1,E.height>>et);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,et,wt,xt,Ot,E.depth,0,Dt,ft,null):e.texImage2D(at,et,wt,xt,Ot,0,Dt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),vt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,at,ut.__webglTexture,0,Zt(E)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,at,ut.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(P,E,$){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){const st=E.depthTexture,at=st&&st.isDepthTexture?st.type:null,et=x(E.stencilBuffer,at),Dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=Zt(E);vt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,et,E.width,E.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,et,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,et,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,P)}else{const st=E.textures;for(let at=0;at<st.length;at++){const et=st[at],Dt=r.convert(et.format,et.colorSpace),ft=r.convert(et.type),wt=v(et.internalFormat,Dt,ft,et.colorSpace),Ct=Zt(E);$&&vt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,wt,E.width,E.height):vt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,wt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,wt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function lt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=i.get(E.depthTexture);st.__renderTarget=E,(!st.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);const at=st.__webglTexture,et=Zt(E);if(E.depthTexture.format===zs)vt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(E.depthTexture.format===ks)vt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function bt(P){const E=i.get(P),$=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const st=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){const at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",at)};st.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=st}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const st=P.texture.mipmaps;st&&st.length>0?lt(E.__webglFramebuffer[0],P):lt(E.__webglFramebuffer,P)}else if($){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=n.createRenderbuffer(),ot(E.__webglDepthbuffer[st],P,!1);else{const at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,et)}}else{const st=P.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ot(E.__webglDepthbuffer,P,!1);else{const at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,et)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(P,E,$){const st=i.get(P);E!==void 0&&it(st.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&bt(P)}function I(P){const E=P.texture,$=i.get(P),st=i.get(E);P.addEventListener("dispose",A);const at=P.textures,et=P.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=E.version,a.memory.textures++),et){$.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[ft]=[];for(let wt=0;wt<E.mipmaps.length;wt++)$.__webglFramebuffer[ft][wt]=n.createFramebuffer()}else $.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)$.__webglFramebuffer[ft]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let ft=0,wt=at.length;ft<wt;ft++){const Ct=i.get(at[ft]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&vt(P)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ft=0;ft<at.length;ft++){const wt=at[ft];$.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ft]);const Ct=r.convert(wt.format,wt.colorSpace),ut=r.convert(wt.type),xt=v(wt.internalFormat,Ct,ut,wt.colorSpace,P.isXRRenderTarget===!0),Ot=Zt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,xt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,$.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),ot($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),W(n.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)it($.__webglFramebuffer[ft][wt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,wt);else it($.__webglFramebuffer[ft],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(E)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,wt=at.length;ft<wt;ft++){const Ct=at[ft],ut=i.get(Ct);let xt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ut.__webglTexture),W(xt,Ct),it($.__webglFramebuffer,P,Ct,n.COLOR_ATTACHMENT0+ft,xt,0),m(Ct)&&d(xt)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,st.__webglTexture),W(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)it($.__webglFramebuffer[wt],P,E,n.COLOR_ATTACHMENT0,ft,wt);else it($.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,ft,0);m(E)&&d(ft),e.unbindTexture()}P.depthBuffer&&bt(P)}function Jt(P){const E=P.textures;for(let $=0,st=E.length;$<st;$++){const at=E[$];if(m(at)){const et=M(P),Dt=i.get(at).__webglTexture;e.bindTexture(et,Dt),d(et),e.unbindTexture()}}}const It=[],Lt=[];function St(P){if(P.samples>0){if(vt(P)===!1){const E=P.textures,$=P.width,st=P.height;let at=n.COLOR_BUFFER_BIT;const et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(P),ft=E.length>1;if(ft)for(let Ct=0;Ct<E.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const wt=P.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<E.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const ut=i.get(E[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,$,st,0,0,$,st,at,n.NEAREST),l===!0&&(It.length=0,Lt.length=0,It.push(n.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(It.push(et),Lt.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Ct=0;Ct<E.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const ut=i.get(E[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Zt(P){return Math.min(s.maxSamples,P.samples)}function vt(P){const E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Gt(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function fe(P,E){const $=P.colorSpace,st=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==_s&&$!==ni&&(te.getTransfer($)===se?(st!==bn||at!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=N,this.setTexture2DArray=D,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=zt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=vt}function y_(n,t){function e(i,s=ni){let r;const a=te.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===su)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eu)return n.BYTE;if(i===nu)return n.SHORT;if(i===Os)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Ys)return n.HALF_FLOAT;if(i===ru)return n.ALPHA;if(i===ou)return n.RGB;if(i===bn)return n.RGBA;if(i===zs)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===au)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===lu)return n.RG;if(i===Rl)return n.RG_INTEGER;if(i===Cl)return n.RGBA_INTEGER;if(i===Br||i===zr||i===kr||i===Hr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wa||i===Ra||i===Ca||i===Pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Da||i===La||i===Ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Da||i===La)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ia)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===za||i===ka||i===Ha||i===Va||i===Ga||i===Wa||i===Xa||i===ja||i===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ua)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Na)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ba)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===za)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ka)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ha)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Va)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ga)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ja)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$a||i===Ya||i===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$a)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ka||i===Ja||i===Qa||i===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`;class b_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new yu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Un({vertexShader:S_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Qs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T_ extends Ni{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new b_,d={},M=e.getContextAttributes();let v=null,x=null;const b=[],T=[],A=new kt;let R=null;const S=new Sn;S.viewport=new Me;const y=new Sn;y.viewport=new Me;const C=[S,y],U=new Wp;let B=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let z=b[F];return z===void 0&&(z=new Wo,b[F]=z),z.getTargetRaySpace()},this.getControllerGrip=function(F){let z=b[F];return z===void 0&&(z=new Wo,b[F]=z),z.getGripSpace()},this.getHand=function(F){let z=b[F];return z===void 0&&(z=new Wo,b[F]=z),z.getHandSpace()};function N(F){const z=T.indexOf(F.inputSource);if(z===-1)return;const it=b[z];it!==void 0&&(it.update(F.inputSource,F.frame,c||a),it.dispatchEvent({type:F.type,data:F.inputSource}))}function D(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let F=0;F<b.length;F++){const z=T[F];z!==null&&(T[F]=null,b[F].disconnect(z))}B=null,j=null,m.reset();for(const F in d)delete d[F];t.setRenderTarget(v),p=null,f=null,u=null,s=null,x=null,Q.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,ot=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=M.stencil?ks:zs,ot=M.stencil?Bs:Li);const bt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ii(f.textureWidth,f.textureHeight,{format:bn,type:Ln,depthTexture:new Mu(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const it={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ii(p.framebufferWidth,p.framebufferHeight,{format:bn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(F){for(let z=0;z<F.removed.length;z++){const it=F.removed[z],ot=T.indexOf(it);ot>=0&&(T[ot]=null,b[ot].disconnect(it))}for(let z=0;z<F.added.length;z++){const it=F.added[z];let ot=T.indexOf(it);if(ot===-1){for(let bt=0;bt<b.length;bt++)if(bt>=T.length){T.push(it),ot=bt;break}else if(T[bt]===null){T[bt]=it,ot=bt;break}if(ot===-1)break}const lt=b[ot];lt&&lt.connect(it)}}const O=new G,J=new G;function nt(F,z,it){O.setFromMatrixPosition(z.matrixWorld),J.setFromMatrixPosition(it.matrixWorld);const ot=O.distanceTo(J),lt=z.projectionMatrix.elements,bt=it.projectionMatrix.elements,zt=lt[14]/(lt[10]-1),I=lt[14]/(lt[10]+1),Jt=(lt[9]+1)/lt[5],It=(lt[9]-1)/lt[5],Lt=(lt[8]-1)/lt[0],St=(bt[8]+1)/bt[0],Zt=zt*Lt,vt=zt*St,Gt=ot/(-Lt+St),fe=Gt*-Lt;if(z.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(fe),F.translateZ(Gt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),lt[10]===-1)F.projectionMatrix.copy(z.projectionMatrix),F.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const pe=zt+Gt,P=I+Gt,E=Zt-fe,$=vt+(ot-fe),st=Jt*I/P*pe,at=It*I/P*pe;F.projectionMatrix.makePerspective(E,$,st,at,pe,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function L(F,z){z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let z=F.near,it=F.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(it=m.depthFar)),U.near=y.near=S.near=z,U.far=y.far=S.far=it,(B!==U.near||j!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,j=U.far),U.layers.mask=F.layers.mask|6,S.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;const ot=F.parent,lt=U.cameras;L(U,ot);for(let bt=0;bt<lt.length;bt++)L(lt[bt],ot);lt.length===2?nt(U,S,y):U.projectionMatrix.copy(S.projectionMatrix),W(F,U,ot)};function W(F,z,it){it===null?F.matrix.copy(z.matrixWorld):(F.matrix.copy(it.matrixWorld),F.matrix.invert(),F.matrix.multiply(z.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(z.projectionMatrix),F.projectionMatrixInverse.copy(z.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Hs*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(F){return d[F]};let Y=null;function tt(F,z){if(h=z.getViewerPose(c||a),g=z,h!==null){const it=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ot=!1;it.length!==U.cameras.length&&(U.cameras.length=0,ot=!0);for(let I=0;I<it.length;I++){const Jt=it[I];let It=null;if(p!==null)It=p.getViewport(Jt);else{const St=u.getViewSubImage(f,Jt);It=St.viewport,I===0&&(t.setRenderTargetTextures(x,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(x))}let Lt=C[I];Lt===void 0&&(Lt=new Sn,Lt.layers.enable(I),Lt.viewport=new Me,C[I]=Lt),Lt.matrix.fromArray(Jt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Jt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(It.x,It.y,It.width,It.height),I===0&&(U.matrix.copy(Lt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ot===!0&&U.cameras.push(Lt)}const lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const I=u.getDepthInformation(it[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<it.length;I++){const Jt=it[I].camera;if(Jt){let It=d[Jt];It||(It=new yu,d[Jt]=It);const Lt=u.getCameraImage(Jt);It.sourceTexture=Lt}}}}for(let it=0;it<b.length;it++){const ot=T[it],lt=b[it];ot!==null&&lt!==void 0&&lt.update(ot,z,c||a)}Y&&Y(F,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),g=null}const Q=new Eu;Q.setAnimationLoop(tt),this.setAnimationLoop=function(F){Y=F},this.dispose=function(){}}}const Si=new In,A_=new de;function w_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,gu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===nn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===nn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=t.get(d),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,Si.copy(x),Si.x*=-1,Si.y*=-1,Si.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(Si)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const x=v.program;i.uniformBlockBinding(M,x)}function c(M,v){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const b=v.program;i.updateUBOMapping(M,b);const T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){const v=u();M.__bindingPointIndex=v;const x=n.createBuffer(),b=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=s[M.id],x=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,A=x.length;T<A;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,y=R.length;S<y;S++){const C=R[S];if(p(C,T,S,b)===!0){const U=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let j=0;for(let N=0;N<B.length;N++){const D=B[N],k=_(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,U+j,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,j),j+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,v,x,b){const T=M.value,A=v+"_"+x;if(b[A]===void 0)return typeof T=="number"||typeof T=="boolean"?b[A]=T:b[A]=T.clone(),!0;{const R=b[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return b[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(M){const v=M.uniforms;let x=0;const b=16;for(let A=0,R=v.length;A<R;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,C=S.length;y<C;y++){const U=S[y],B=Array.isArray(U.value)?U.value:[U.value];for(let j=0,N=B.length;j<N;j++){const D=B[j],k=_(D),O=x%b,J=O%k.boundary,nt=O+J;x+=J,nt!==0&&b-nt<k.storage&&(x+=b-nt),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=k.storage}}}const T=x%b;return T>0&&(x+=b-T),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(const M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Ru{constructor(t={}){const{canvas:e=op(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=_n;let T=0,A=0,R=null,S=-1,y=null;const C=new Me,U=new Me;let B=null;const j=new Ht(0);let N=0,D=e.width,k=e.height,O=1,J=null,nt=null;const L=new Me(0,0,D,k),W=new Me(0,0,D,k);let Y=!1;const tt=new Il;let Q=!1,F=!1;const z=new de,it=new G,ot=new Me,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function zt(){return R===null?O:1}let I=i;function Jt(w,X){return e.getContext(w,X)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${El}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ct,!1),I===null){const X="webgl2";if(I=Jt(X,w),I===null)throw Jt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let It,Lt,St,Zt,vt,Gt,fe,pe,P,E,$,st,at,et,Dt,ft,wt,Ct,ut,xt,Ot,Pt,gt,Xt;function H(){It=new zg(I),It.init(),Pt=new y_(I,It),Lt=new Lg(I,It,t,Pt),St=new v_(I,It),Lt.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),Zt=new Vg(I),vt=new o_,Gt=new M_(I,It,St,vt,Lt,Pt,Zt),fe=new Ug(x),pe=new Bg(x),P=new $p(I),gt=new Pg(I,P),E=new kg(I,P,Zt,gt),$=new Wg(I,E,P,Zt),ut=new Gg(I,Lt,Gt),ft=new Ig(vt),st=new r_(x,fe,pe,It,Lt,gt,ft),at=new w_(x,vt),et=new l_,Dt=new p_(It),Ct=new Cg(x,fe,pe,St,$,p,l),wt=new __(x,$,Lt),Xt=new R_(I,Zt,Lt,St),xt=new Dg(I,It,Zt),Ot=new Hg(I,It,Zt),Zt.programs=st.programs,x.capabilities=Lt,x.extensions=It,x.properties=vt,x.renderLists=et,x.shadowMap=wt,x.state=St,x.info=Zt}H();const dt=new T_(x,I);this.xr=dt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=It.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=It.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(D,k,!1))},this.getSize=function(w){return w.set(D,k)},this.setSize=function(w,X,Z=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,k=X,e.width=Math.floor(w*O),e.height=Math.floor(X*O),Z===!0&&(e.style.width=w+"px",e.style.height=X+"px"),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(D*O,k*O).floor()},this.setDrawingBufferSize=function(w,X,Z){D=w,k=X,O=Z,e.width=Math.floor(w*Z),e.height=Math.floor(X*Z),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(L)},this.setViewport=function(w,X,Z,K){w.isVector4?L.set(w.x,w.y,w.z,w.w):L.set(w,X,Z,K),St.viewport(C.copy(L).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(W)},this.setScissor=function(w,X,Z,K){w.isVector4?W.set(w.x,w.y,w.z,w.w):W.set(w,X,Z,K),St.scissor(U.copy(W).multiplyScalar(O).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(w){St.setScissorTest(Y=w)},this.setOpaqueSort=function(w){J=w},this.setTransparentSort=function(w){nt=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,Z=!0){let K=0;if(w){let q=!1;if(R!==null){const ht=R.texture.format;q=ht===Cl||ht===Rl||ht===wl}if(q){const ht=R.texture.type,_t=ht===Ln||ht===Li||ht===Os||ht===Bs||ht===Tl||ht===Al,Tt=Ct.getClearColor(),yt=Ct.getClearAlpha(),Ft=Tt.r,Bt=Tt.g,Ut=Tt.b;_t?(g[0]=Ft,g[1]=Bt,g[2]=Ut,g[3]=yt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Ft,_[1]=Bt,_[2]=Ut,_[3]=yt,I.clearBufferiv(I.COLOR,0,_))}else K|=I.COLOR_BUFFER_BIT}X&&(K|=I.DEPTH_BUFFER_BIT),Z&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Ct.dispose(),et.dispose(),Dt.dispose(),vt.dispose(),fe.dispose(),pe.dispose(),$.dispose(),gt.dispose(),Xt.dispose(),st.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",wn),dt.removeEventListener("sessionend",Zl),pi.stop()};function pt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=Zt.autoReset,X=wt.enabled,Z=wt.autoUpdate,K=wt.needsUpdate,q=wt.type;H(),Zt.autoReset=w,wt.enabled=X,wt.autoUpdate=Z,wt.needsUpdate=K,wt.type=q}function ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rt(w){const X=w.target;X.removeEventListener("dispose",rt),At(X)}function At(w){Vt(w),vt.remove(w)}function Vt(w){const X=vt.get(w).programs;X!==void 0&&(X.forEach(function(Z){st.releaseProgram(Z)}),w.isShaderMaterial&&st.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,Z,K,q,ht){X===null&&(X=lt);const _t=q.isMesh&&q.matrixWorld.determinant()<0,Tt=ad(w,X,Z,K,q);St.setMaterial(K,_t);let yt=Z.index,Ft=1;if(K.wireframe===!0){if(yt=E.getWireframeAttribute(Z),yt===void 0)return;Ft=2}const Bt=Z.drawRange,Ut=Z.attributes.position;let Kt=Bt.start*Ft,ie=(Bt.start+Bt.count)*Ft;ht!==null&&(Kt=Math.max(Kt,ht.start*Ft),ie=Math.min(ie,(ht.start+ht.count)*Ft)),yt!==null?(Kt=Math.max(Kt,0),ie=Math.min(ie,yt.count)):Ut!=null&&(Kt=Math.max(Kt,0),ie=Math.min(ie,Ut.count));const ve=ie-Kt;if(ve<0||ve===1/0)return;gt.setup(q,K,Tt,Z,yt);let he,ae=xt;if(yt!==null&&(he=P.get(yt),ae=Ot,ae.setIndex(he)),q.isMesh)K.wireframe===!0?(St.setLineWidth(K.wireframeLinewidth*zt()),ae.setMode(I.LINES)):ae.setMode(I.TRIANGLES);else if(q.isLine){let Nt=K.linewidth;Nt===void 0&&(Nt=1),St.setLineWidth(Nt*zt()),q.isLineSegments?ae.setMode(I.LINES):q.isLineLoop?ae.setMode(I.LINE_LOOP):ae.setMode(I.LINE_STRIP)}else q.isPoints?ae.setMode(I.POINTS):q.isSprite&&ae.setMode(I.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))ae.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Nt=q._multiDrawStarts,me=q._multiDrawCounts,Qt=q._multiDrawCount,on=yt?P.get(yt).bytesPerElement:1,Oi=vt.get(K).currentProgram.getUniforms();for(let an=0;an<Qt;an++)Oi.setValue(I,"_gl_DrawID",an),ae.render(Nt[an]/on,me[an])}else if(q.isInstancedMesh)ae.renderInstances(Kt,ve,q.count);else if(Z.isInstancedBufferGeometry){const Nt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,me=Math.min(Z.instanceCount,Nt);ae.renderInstances(Kt,ve,me)}else ae.render(Kt,ve)};function ce(w,X,Z){w.transparent===!0&&w.side===Fe&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,rr(w,X,Z),w.side=ci,w.needsUpdate=!0,rr(w,X,Z),w.side=Fe):rr(w,X,Z)}this.compile=function(w,X,Z=null){Z===null&&(Z=w),d=Dt.get(Z),d.init(X),v.push(d),Z.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),w!==Z&&w.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();const K=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ht=q.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){const Tt=ht[_t];ce(Tt,Z,q),K.add(Tt)}else ce(ht,Z,q),K.add(ht)}),d=v.pop(),K},this.compileAsync=function(w,X,Z=null){const K=this.compile(w,X,Z);return new Promise(q=>{function ht(){if(K.forEach(function(_t){vt.get(_t).currentProgram.isReady()&&K.delete(_t)}),K.size===0){q(w);return}setTimeout(ht,10)}It.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ne=null;function Nn(w){ne&&ne(w)}function wn(){pi.stop()}function Zl(){pi.start()}const pi=new Eu;pi.setAnimationLoop(Nn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(w){ne=w,dt.setAnimationLoop(w),w===null?pi.stop():pi.start()},dt.addEventListener("sessionstart",wn),dt.addEventListener("sessionend",Zl),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(X),X=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,X,R),d=Dt.get(w,v.length),d.init(X),v.push(d),z.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),tt.setFromProjectionMatrix(z,Dn,X.reversedDepth),F=this.localClippingEnabled,Q=ft.init(this.clippingPlanes,F),m=et.get(w,M.length),m.init(),M.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&vo(ht,X,-1/0,x.sortObjects)}vo(w,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,nt),bt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,bt&&Ct.addToRenderList(m,w),this.info.render.frame++,Q===!0&&ft.beginShadows();const Z=d.state.shadowsArray;wt.render(Z,w,X),Q===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,q=m.transmissive;if(d.setupLights(),X.isArrayCamera){const ht=X.cameras;if(q.length>0)for(let _t=0,Tt=ht.length;_t<Tt;_t++){const yt=ht[_t];Jl(K,q,w,yt)}bt&&Ct.render(w);for(let _t=0,Tt=ht.length;_t<Tt;_t++){const yt=ht[_t];Kl(m,w,yt,yt.viewport)}}else q.length>0&&Jl(K,q,w,X),bt&&Ct.render(w),Kl(m,w,X);R!==null&&A===0&&(Gt.updateMultisampleRenderTarget(R),Gt.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,X),gt.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(d=v[v.length-1],Q===!0&&ft.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function vo(w,X,Z,K){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||tt.intersectsSprite(w)){K&&ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(z);const _t=$.update(w),Tt=w.material;Tt.visible&&m.push(w,_t,Tt,Z,ot.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||tt.intersectsObject(w))){const _t=$.update(w),Tt=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ot.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ot.copy(_t.boundingSphere.center)),ot.applyMatrix4(w.matrixWorld).applyMatrix4(z)),Array.isArray(Tt)){const yt=_t.groups;for(let Ft=0,Bt=yt.length;Ft<Bt;Ft++){const Ut=yt[Ft],Kt=Tt[Ut.materialIndex];Kt&&Kt.visible&&m.push(w,_t,Kt,Z,ot.z,Ut)}}else Tt.visible&&m.push(w,_t,Tt,Z,ot.z,null)}}const ht=w.children;for(let _t=0,Tt=ht.length;_t<Tt;_t++)vo(ht[_t],X,Z,K)}function Kl(w,X,Z,K){const q=w.opaque,ht=w.transmissive,_t=w.transparent;d.setupLightsView(Z),Q===!0&&ft.setGlobalState(x.clippingPlanes,Z),K&&St.viewport(C.copy(K)),q.length>0&&sr(q,X,Z),ht.length>0&&sr(ht,X,Z),_t.length>0&&sr(_t,X,Z),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Jl(w,X,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new Ii(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?Ys:Ln,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const ht=d.state.transmissionRenderTarget[K.id],_t=K.viewport||C;ht.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);const Tt=x.getRenderTarget(),yt=x.getActiveCubeFace(),Ft=x.getActiveMipmapLevel();x.setRenderTarget(ht),x.getClearColor(j),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),bt&&Ct.render(Z);const Bt=x.toneMapping;x.toneMapping=li;const Ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),Q===!0&&ft.setGlobalState(x.clippingPlanes,K),sr(w,Z,K),Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht),It.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ie=0,ve=X.length;ie<ve;ie++){const he=X[ie],ae=he.object,Nt=he.geometry,me=he.material,Qt=he.group;if(me.side===Fe&&ae.layers.test(K.layers)){const on=me.side;me.side=nn,me.needsUpdate=!0,Ql(ae,Z,K,Nt,me,Qt),me.side=on,me.needsUpdate=!0,Kt=!0}}Kt===!0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht))}x.setRenderTarget(Tt,yt,Ft),x.setClearColor(j,N),Ut!==void 0&&(K.viewport=Ut),x.toneMapping=Bt}function sr(w,X,Z){const K=X.isScene===!0?X.overrideMaterial:null;for(let q=0,ht=w.length;q<ht;q++){const _t=w[q],Tt=_t.object,yt=_t.geometry,Ft=_t.group;let Bt=_t.material;Bt.allowOverride===!0&&K!==null&&(Bt=K),Tt.layers.test(Z.layers)&&Ql(Tt,X,Z,yt,Bt,Ft)}}function Ql(w,X,Z,K,q,ht){w.onBeforeRender(x,X,Z,K,q,ht),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(x,X,Z,K,w,ht),q.transparent===!0&&q.side===Fe&&q.forceSinglePass===!1?(q.side=nn,q.needsUpdate=!0,x.renderBufferDirect(Z,X,K,q,w,ht),q.side=ci,q.needsUpdate=!0,x.renderBufferDirect(Z,X,K,q,w,ht),q.side=Fe):x.renderBufferDirect(Z,X,K,q,w,ht),w.onAfterRender(x,X,Z,K,q,ht)}function rr(w,X,Z){X.isScene!==!0&&(X=lt);const K=vt.get(w),q=d.state.lights,ht=d.state.shadowsArray,_t=q.state.version,Tt=st.getParameters(w,q.state,ht,X,Z),yt=st.getProgramCacheKey(Tt);let Ft=K.programs;K.environment=w.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(w.isMeshStandardMaterial?pe:fe).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",rt),Ft=new Map,K.programs=Ft);let Bt=Ft.get(yt);if(Bt!==void 0){if(K.currentProgram===Bt&&K.lightsStateVersion===_t)return ec(w,Tt),Bt}else Tt.uniforms=st.getUniforms(w),w.onBeforeCompile(Tt,x),Bt=st.acquireProgram(Tt,yt),Ft.set(yt,Bt),K.uniforms=Tt.uniforms;const Ut=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=ft.uniform),ec(w,Tt),K.needsLights=cd(w),K.lightsStateVersion=_t,K.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.lightProbe.value=q.state.probe,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.directionalShadowMap.value=q.state.directionalShadowMap,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotShadowMap.value=q.state.spotShadowMap,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMap.value=q.state.pointShadowMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=Bt,K.uniformsList=null,Bt}function tc(w){if(w.uniformsList===null){const X=w.currentProgram.getUniforms();w.uniformsList=Vr.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function ec(w,X){const Z=vt.get(w);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function ad(w,X,Z,K,q){X.isScene!==!0&&(X=lt),Gt.resetTextureUnits();const ht=X.fog,_t=K.isMeshStandardMaterial?X.environment:null,Tt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:_s,yt=(K.isMeshStandardMaterial?pe:fe).get(K.envMap||_t),Ft=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Bt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ut=!!Z.morphAttributes.position,Kt=!!Z.morphAttributes.normal,ie=!!Z.morphAttributes.color;let ve=li;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=x.toneMapping);const he=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ae=he!==void 0?he.length:0,Nt=vt.get(K),me=d.state.lights;if(Q===!0&&(F===!0||w!==y)){const We=w===y&&K.id===S;ft.setState(K,w,We)}let Qt=!1;K.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==me.state.version||Nt.outputColorSpace!==Tt||q.isBatchedMesh&&Nt.batching===!1||!q.isBatchedMesh&&Nt.batching===!0||q.isBatchedMesh&&Nt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Nt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Nt.instancing===!1||!q.isInstancedMesh&&Nt.instancing===!0||q.isSkinnedMesh&&Nt.skinning===!1||!q.isSkinnedMesh&&Nt.skinning===!0||q.isInstancedMesh&&Nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Nt.instancingMorph===!1&&q.morphTexture!==null||Nt.envMap!==yt||K.fog===!0&&Nt.fog!==ht||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ft.numPlanes||Nt.numIntersection!==ft.numIntersection)||Nt.vertexAlphas!==Ft||Nt.vertexTangents!==Bt||Nt.morphTargets!==Ut||Nt.morphNormals!==Kt||Nt.morphColors!==ie||Nt.toneMapping!==ve||Nt.morphTargetsCount!==ae)&&(Qt=!0):(Qt=!0,Nt.__version=K.version);let on=Nt.currentProgram;Qt===!0&&(on=rr(K,X,q));let Oi=!1,an=!1,Es=!1;const ge=on.getUniforms(),dn=Nt.uniforms;if(St.useProgram(on.program)&&(Oi=!0,an=!0,Es=!0),K.id!==S&&(S=K.id,an=!0),Oi||y!==w){St.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ge.setValue(I,"projectionMatrix",w.projectionMatrix),ge.setValue(I,"viewMatrix",w.matrixWorldInverse);const Ye=ge.map.cameraPosition;Ye!==void 0&&Ye.setValue(I,it.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&ge.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ge.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,an=!0,Es=!0)}if(q.isSkinnedMesh){ge.setOptional(I,q,"bindMatrix"),ge.setOptional(I,q,"bindMatrixInverse");const We=q.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),ge.setValue(I,"boneTexture",We.boneTexture,Gt))}q.isBatchedMesh&&(ge.setOptional(I,q,"batchingTexture"),ge.setValue(I,"batchingTexture",q._matricesTexture,Gt),ge.setOptional(I,q,"batchingIdTexture"),ge.setValue(I,"batchingIdTexture",q._indirectTexture,Gt),ge.setOptional(I,q,"batchingColorTexture"),q._colorsTexture!==null&&ge.setValue(I,"batchingColorTexture",q._colorsTexture,Gt));const fn=Z.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ut.update(q,Z,on),(an||Nt.receiveShadow!==q.receiveShadow)&&(Nt.receiveShadow=q.receiveShadow,ge.setValue(I,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(dn.envMap.value=yt,dn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(dn.envMapIntensity.value=X.environmentIntensity),an&&(ge.setValue(I,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&ld(dn,Es),ht&&K.fog===!0&&at.refreshFogUniforms(dn,ht),at.refreshMaterialUniforms(dn,K,O,k,d.state.transmissionRenderTarget[w.id]),Vr.upload(I,tc(Nt),dn,Gt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Vr.upload(I,tc(Nt),dn,Gt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ge.setValue(I,"center",q.center),ge.setValue(I,"modelViewMatrix",q.modelViewMatrix),ge.setValue(I,"normalMatrix",q.normalMatrix),ge.setValue(I,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const We=K.uniformsGroups;for(let Ye=0,Mo=We.length;Ye<Mo;Ye++){const mi=We[Ye];Xt.update(mi,on),Xt.bind(mi,on)}}return on}function ld(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function cd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,X,Z){const K=vt.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),vt.get(w.texture).__webglTexture=X,vt.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){const Z=vt.get(w);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};const hd=I.createFramebuffer();this.setRenderTarget=function(w,X=0,Z=0){R=w,T=X,A=Z;let K=!0,q=null,ht=!1,_t=!1;if(w){const yt=vt.get(w);if(yt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(yt.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(yt.__hasExternalTextures)Gt.rebindTextures(w,vt.get(w.texture).__webglTexture,vt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ut=w.depthTexture;if(yt.__boundDepthTexture!==Ut){if(Ut!==null&&vt.has(Ut)&&(w.width!==Ut.image.width||w.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}const Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(_t=!0);const Bt=vt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[X])?q=Bt[X][Z]:q=Bt[X],ht=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?q=vt.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?q=Bt[Z]:q=Bt,C.copy(w.viewport),U.copy(w.scissor),B=w.scissorTest}else C.copy(L).multiplyScalar(O).floor(),U.copy(W).multiplyScalar(O).floor(),B=Y;if(Z!==0&&(q=hd),St.bindFramebuffer(I.FRAMEBUFFER,q)&&K&&St.drawBuffers(w,q),St.viewport(C),St.scissor(U),St.setScissorTest(B),ht){const yt=vt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,yt.__webglTexture,Z)}else if(_t){const yt=X;for(let Ft=0;Ft<w.textures.length;Ft++){const Bt=vt.get(w.textures[Ft]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ft,Bt.__webglTexture,Z,yt)}}else if(w!==null&&Z!==0){const yt=vt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,yt.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(w,X,Z,K,q,ht,_t,Tt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(yt=yt[_t]),yt){St.bindFramebuffer(I.FRAMEBUFFER,yt);try{const Ft=w.textures[Tt],Bt=Ft.format,Ut=Ft.type;if(!Lt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-K&&Z>=0&&Z<=w.height-q&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Tt),I.readPixels(X,Z,K,q,Pt.convert(Bt),Pt.convert(Ut),ht))}finally{const Ft=R!==null?vt.get(R).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,X,Z,K,q,ht,_t,Tt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(yt=yt[_t]),yt)if(X>=0&&X<=w.width-K&&Z>=0&&Z<=w.height-q){St.bindFramebuffer(I.FRAMEBUFFER,yt);const Ft=w.textures[Tt],Bt=Ft.format,Ut=Ft.type;if(!Lt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.bufferData(I.PIXEL_PACK_BUFFER,ht.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Tt),I.readPixels(X,Z,K,q,Pt.convert(Bt),Pt.convert(Ut),0);const ie=R!==null?vt.get(R).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,ie);const ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ap(I,ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ht),I.deleteBuffer(Kt),I.deleteSync(ve),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,Z=0){const K=Math.pow(2,-Z),q=Math.floor(w.image.width*K),ht=Math.floor(w.image.height*K),_t=X!==null?X.x:0,Tt=X!==null?X.y:0;Gt.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,_t,Tt,q,ht),St.unbindTexture()};const ud=I.createFramebuffer(),dd=I.createFramebuffer();this.copyTextureToTexture=function(w,X,Z=null,K=null,q=0,ht=null){ht===null&&(q!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=q,q=0):ht=0);let _t,Tt,yt,Ft,Bt,Ut,Kt,ie,ve;const he=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(Z!==null)_t=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,yt=Z.isBox3?Z.max.z-Z.min.z:1,Ft=Z.min.x,Bt=Z.min.y,Ut=Z.isBox3?Z.min.z:0;else{const fn=Math.pow(2,-q);_t=Math.floor(he.width*fn),Tt=Math.floor(he.height*fn),w.isDataArrayTexture?yt=he.depth:w.isData3DTexture?yt=Math.floor(he.depth*fn):yt=1,Ft=0,Bt=0,Ut=0}K!==null?(Kt=K.x,ie=K.y,ve=K.z):(Kt=0,ie=0,ve=0);const ae=Pt.convert(X.format),Nt=Pt.convert(X.type);let me;X.isData3DTexture?(Gt.setTexture3D(X,0),me=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Gt.setTexture2DArray(X,0),me=I.TEXTURE_2D_ARRAY):(Gt.setTexture2D(X,0),me=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);const Qt=I.getParameter(I.UNPACK_ROW_LENGTH),on=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Oi=I.getParameter(I.UNPACK_SKIP_PIXELS),an=I.getParameter(I.UNPACK_SKIP_ROWS),Es=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,he.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ft),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ut);const ge=w.isDataArrayTexture||w.isData3DTexture,dn=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){const fn=vt.get(w),We=vt.get(X),Ye=vt.get(fn.__renderTarget),Mo=vt.get(We.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,Ye.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mo.__webglFramebuffer);for(let mi=0;mi<yt;mi++)ge&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(w).__webglTexture,q,Ut+mi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(X).__webglTexture,ht,ve+mi)),I.blitFramebuffer(Ft,Bt,_t,Tt,Kt,ie,_t,Tt,I.DEPTH_BUFFER_BIT,I.NEAREST);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||vt.has(w)){const fn=vt.get(w),We=vt.get(X);St.bindFramebuffer(I.READ_FRAMEBUFFER,ud),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,dd);for(let Ye=0;Ye<yt;Ye++)ge?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fn.__webglTexture,q,Ut+Ye):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fn.__webglTexture,q),dn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,We.__webglTexture,ht,ve+Ye):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,We.__webglTexture,ht),q!==0?I.blitFramebuffer(Ft,Bt,_t,Tt,Kt,ie,_t,Tt,I.COLOR_BUFFER_BIT,I.NEAREST):dn?I.copyTexSubImage3D(me,ht,Kt,ie,ve+Ye,Ft,Bt,_t,Tt):I.copyTexSubImage2D(me,ht,Kt,ie,Ft,Bt,_t,Tt);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else dn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(me,ht,Kt,ie,ve,_t,Tt,yt,ae,Nt,he.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(me,ht,Kt,ie,ve,_t,Tt,yt,ae,he.data):I.texSubImage3D(me,ht,Kt,ie,ve,_t,Tt,yt,ae,Nt,he):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ht,Kt,ie,_t,Tt,ae,Nt,he.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ht,Kt,ie,he.width,he.height,ae,he.data):I.texSubImage2D(I.TEXTURE_2D,ht,Kt,ie,_t,Tt,ae,Nt,he);I.pixelStorei(I.UNPACK_ROW_LENGTH,Qt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,on),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oi),I.pixelStorei(I.UNPACK_SKIP_ROWS,an),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Es),ht===0&&X.generateMipmaps&&I.generateMipmap(me),St.unbindTexture()},this.initRenderTarget=function(w){vt.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,St.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}const vh={type:"change"},zl={type:"start"},Cu={type:"end"},Nr=new Ks,Mh=new ei,C_=Math.cos(70*Jr.DEG2RAD),Re=new G,Ze=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sa=1e-6;class Pu extends jp{constructor(t,e=null){super(t,e),this.state=re.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:ts.ROTATE,TWO:ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new hi,this._lastTargetPosition=new G,this._quat=new hi().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qc,this._sphericalDelta=new qc,this._scale=1,this._panOffset=new G,this._rotateStart=new kt,this._rotateEnd=new kt,this._rotateDelta=new kt,this._panStart=new kt,this._panEnd=new kt,this._panDelta=new kt,this._dollyStart=new kt,this._dollyEnd=new kt,this._dollyDelta=new kt,this._dollyDirection=new G,this._mouse=new kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=D_.bind(this),this._onPointerDown=P_.bind(this),this._onPointerUp=L_.bind(this),this._onContextMenu=z_.bind(this),this._onMouseWheel=N_.bind(this),this._onKeyDown=F_.bind(this),this._onTouchStart=O_.bind(this),this._onTouchMove=B_.bind(this),this._onMouseDown=I_.bind(this),this._onMouseMove=U_.bind(this),this._interceptControlDown=k_.bind(this),this._interceptControlUp=H_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vh),this.update(),this.state=re.NONE}update(t=null){const e=this.object.position;Re.copy(e).sub(this.target),Re.applyQuaternion(this._quat),this._spherical.setFromVector3(Re),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Ze:i>Math.PI&&(i-=Ze),s<-Math.PI?s+=Ze:s>Math.PI&&(s-=Ze),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Re.setFromSpherical(this._spherical),Re.applyQuaternion(this._quatInverse),e.copy(this.target).add(Re),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Re.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new G(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Re.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Nr.origin.copy(this.object.position),Nr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nr.direction))<C_?this.object.lookAt(this.target):(Mh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nr.intersectPlane(Mh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sa||this._lastTargetPosition.distanceToSquared(this.target)>sa?(this.dispatchEvent(vh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ze/60*this.autoRotateSpeed*t:Ze/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Re.setFromMatrixColumn(e,0),Re.multiplyScalar(-t),this._panOffset.add(Re)}_panUp(t,e){this.screenSpacePanning===!0?Re.setFromMatrixColumn(e,1):(Re.setFromMatrixColumn(e,0),Re.crossVectors(this.object.up,Re)),Re.multiplyScalar(t),this._panOffset.add(Re)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Re.copy(s).sub(this.target);let r=Re.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function P_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function D_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function L_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cu),this.state=re.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function I_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=re.DOLLY;break;case rs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=re.ROTATE}break;case rs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(zl)}function U_(n){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function N_(n){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(n.preventDefault(),this.dispatchEvent(zl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Cu))}function F_(n){this.enabled!==!1&&this._handleKeyDown(n)}function O_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ts.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=re.TOUCH_ROTATE;break;case ts.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=re.TOUCH_DOLLY_PAN;break;case ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(zl)}function B_(n){switch(this._trackPointer(n),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=re.NONE}}function z_(n){this.enabled!==!1&&n.preventDefault()}function k_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function H_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V_(n,t){const e=new Ru({antialias:!0,alpha:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),n.append(e.domElement);const i=new el,s=new Ws(-2,2,1.5,-1.5,.01,50),r=new Pu(s,e.domElement);s.position.set(.5,1.65,8),r.enablePan=!1,r.minPolarAngle=.72,r.maxPolarAngle=1.81,r.minAzimuthAngle=-.84,r.maxAzimuthAngle=.84,r.minZoom=.84,r.maxZoom=2.2,r.update(),r.saveState();const a=()=>e.render(i,s);r.addEventListener("change",a);const o=new ResizeObserver(()=>{const v=n.clientWidth,x=n.clientHeight;if(!v||!x)return;const b=Math.max(3.03/v,2.75/x)/2;Object.assign(s,{left:-b*v,right:b*v,top:b*x,bottom:-b*x}),s.updateProjectionMatrix(),e.setSize(v,x),a()});o.observe(n),i.add(new il(16775669,12820380,1.36));for(const[v,x,b,T]of[[-3,5,4,2.3],[4,2,3,.8],[1,4,-3,1.75]]){const A=new sl(16775406,T);A.position.set(v,x,b),i.add(A)}const l=new Zo({color:16775398,roughness:.33,clearcoat:.44,clearcoatRoughness:.18,side:Fe}),c=new ls({color:15254160,roughness:.54,side:Fe}),h=new es;i.add(h);const u=new Zo({color:16777215,vertexColors:!0,clearcoat:.26,clearcoatRoughness:.32,roughness:.57,side:Fe}),f=new Zo({color:11534360,clearcoat:.78,roughness:.21}),p=new ho(.053,20,14),g=new ls({color:5302233,metalness:.18,roughness:.4}),_=new Nl(.062,.122,24),m=new Qs(1,1,192,56);m.setAttribute("color",new He(new Float32Array(m.attributes.position.count*3),3));const d=new Se(m,u);i.add(d);function M(v,x,b,T){h.clear();const A=v.tooth,R=t.toothShape(A),S=2.03*R.w,y=[10767189,13923708,15570577,15769758,13002092].map(D=>new Ht(D)),C=x?[...qt(v,1)].reverse():qt(v,0),U=C.map(D=>D.pd==null?0:Jr.clamp((D.al-D.pd)*.09,-.35,1.08)),B=x?1:-1;for(let D=-1;D<=1;D++){const k=new Se(R.crown,l);k.rotation.x=-Math.PI/2,k.scale.y=B,k.position.set(D*S,-.024*Math.abs(D),-.075*Math.abs(D));const O=new Se(R.root,c);k.add(O),h.add(k)}const j=D=>D*D*(3-2*D);function N(D,k){const O=Math.round(D/S),J=(D/S-O)*2,nt=Math.abs(J),L=j(Math.min(1,nt/.65)),W=O===0?Jr.lerp(U[1],U[J<0?0:2],L)*(1-j(Math.max(0,(nt-.65)/.35))):0,Y=-.065+.25*Math.pow(nt,2.4)-W,tt=R.h*(.83-.39*nt**4)-.045*Math.abs(O)-.072*W,Q=Math.sin(Math.min(1,k/.22)*Math.PI),F=j(Math.max(0,(k-.12)/.88)),z=Y+.06*Q-(1.86+Y)*F,it=tt+(.22+.2*nt**4)*(1-Math.exp(-k*15))+.064*Q+.105*Math.sin(F*3.4)-.36*F*F;return[D,z,it]}for(let D=0;D<=56;D++)for(let k=0;k<=192;k++){const O=(k/192-.5)*3.7*S,J=D/56,nt=D*193+k,L=N(O,J),W=Math.min(3.999,J<.12?J/.12*3:3+(J-.12)/.88),Y=y[Math.floor(W)].clone().lerp(y[Math.floor(W)+1],W%1);Y.multiplyScalar(1+.022*Math.sin(73*k+21*D)),m.attributes.position.setXYZ(nt,...L),m.attributes.color.setXYZ(nt,Y.r,Y.g,Y.b)}m.attributes.position.needsUpdate=m.attributes.color.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),u.transparent=T,u.opacity=T?.36:1,u.depthWrite=!T,u.needsUpdate=!0,C.forEach((D,k)=>{const O=(k-1)*.65*R.w,[,J,nt]=N(O,.07);if(D.bop){const L=new Se(p,f);L.position.set(O,J+.01,nt+.03),L.scale.set(.9,1.25,.8),h.add(L)}if(k===(x?2-b:b)){const L=new Se(_,g);L.rotation.z=Math.PI,L.position.set(O,J+.205,Math.max(nt+.07,R.h+.06)),h.add(L)}}),a()}return{set:M,reset:()=>r.reset(),dispose(){o.disconnect(),r.dispose();for(const v of[m,p,_,u,g,f,l,c])v.dispose();e.dispose(),e.domElement.remove()}}}const le=n=>document.getElementById(n);function G_(){const n=[1,2,3,4].map(vs);for(const[t,e]of[[16,[[4,5],[6,9,!0],[5,7],[3,4],[4,5],[3,4]]],[15,[[3,3],[2,2],[3,4],[3,3],[2,3],[3,3]]],[46,[[5,6],[4,5],[6,7,!0],[3,3],[3,4],[3,4]]]]){const i=n[Math.floor(t/10)-1].teeth[t%10-1];e.forEach(([s,r,a=!1],o)=>Object.assign(qt(i,+(o>=3))[o%3],{pd:s,al:r,bop:a}))}return n}function Du(n,t,e=!1){const s=n.flatMap(m=>m.teeth).filter(m=>!m.is_missing).filter(m=>Object.values(m.measurements).flat().some(d=>d.pd!=null&&d.al!=null));if(!s.length)return;const r=le("patient");let a,o,l,c=!1,h,u;const f=s.reduce((m,d)=>m+Object.values(d.measurements).flat().filter(M=>M.pd!=null).length,0);r.innerHTML=`<div class="phead"><div><small>${e?"模擬案例 · 不寫入紀錄":"已確認紀錄 · 唯讀"}</small><h2>牙周檢查說明</h2></div><div class="sp"></div><button id="returnChart">返回紀錄</button></div>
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
 <div class="pEnd">依量測值繪製的衛教示意，牙冠朝上。牙齦形狀和鄰牙僅供定位，無法據此判斷骨缺損。未測位點以「–」標示。</div>`,r.showModal(),le("returnChart").onclick=()=>r.close(),r.onclose=()=>{u?.cancel(),h?.dispose(),r.replaceChildren()};try{t.toothShape&&(h=V_(le("pScene"),t))}catch{}let p=!h;le("natural").disabled=!h;function g(){u?.cancel(),le("natural").setAttribute("aria-pressed",!p),le("cut").setAttribute("aria-pressed",p),le("pScene").hidden=le("transparent").hidden=le("straight").hidden=p,le("pSlice").hidden=le("playProbe").hidden=!p,le("gesture").textContent=p?"探針由牙齦緣到探診底":"拖曳旋轉 · 雙指縮放",p?le("pSlice").innerHTML=ef(qt(a,o)[l]):h.set(a,o,l,c)}le("playProbe").onclick=()=>{u?.cancel();const m=le("probeMove");m&&(u=m.animate([{transform:"translateY(-"+m.dataset.distance+"px)"},{transform:"translateY(0)"}],{duration:2e3,easing:"ease-in-out",fill:"forwards"}))},le("natural").onclick=()=>{p=!1,g()},le("cut").onclick=()=>{p=!0,g()},le("transparent").onclick=()=>{c=!c,le("transparent").textContent=c?"顯示牙齦":"透視牙根",g()},le("straight").onclick=()=>h.reset();function _(){const m=qt(a,o)[l],d=m.al-m.pd,{quadrant:M}=a;le("pSites").innerHTML="<div><small>PD / AL</small>"+jn(M,0).map(v=>"<small>"+Tn(0,v)+"</small>").join("")+"</div>"+[0,1].map(v=>"<div><b>"+Ae(v)+"</b>"+jn(M,v).map(x=>{const b=qt(a,v)[x];return'<button data-pick="'+v+x+'" aria-pressed="'+(v===o&&l===x)+'" '+(b.pd==null?"disabled":"")+">"+(b.pd==null?"–":b.pd+" / "+b.al)+"</button>"}).join("")+"</div>").join(""),le("pSites").querySelectorAll("button").forEach(v=>v.onclick=()=>{[o,l]=[...v.dataset.pick].map(Number),_()}),le("pReading").innerHTML=`<h3>${a.tooth} 號牙 · ${Ae(o)}${Tn(o,l)}</h3>
 <div><span>探診深度 PD</span><strong>${m.pd} mm</strong></div>
 <div><span>附連喪失 AL</span><strong>${m.al} mm</strong></div>
 <div><span>探診出血</span><strong>${m.bop==null?"未記錄":m.bop?"有":"無"}</strong></div>
 <p>從牙齦邊緣到探診底的距離為 ${m.pd} mm。以牙冠和牙根的交界（CEJ）為基準，${d===0?"估計齦緣與交界齊平。":"估計齦緣朝牙"+(d>0?"根":"冠")+"方向 "+Math.abs(d)+" mm。"}</p>`,g()}le("pTooth").onchange=()=>{a=s.find(M=>M.tooth===+le("pTooth").value);const m=[...qt(a,0),...qt(a,1)],d=m.reduce((M,v,x)=>v.pd!=null&&(M<0||v.pd>m[M].pd)?x:M,-1);o=+(d>=3),l=d%3,_()},e&&(le("pTooth").value="16"),le("pTooth").onchange()}const W_=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],X_=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],Lu=(n,t,e)=>n==null?"#a9c4d4":n>=e?"#ff855f":n>=t?"#ffce65":"#48e8cb";function yh(n,t,e,i,s,r,a,o){const l=n.tooth,c=l%10,h=l<30,u=l<20||l>40,f=c>=6,p=c===4&&h,g=[0,h?18:14,15,17,17,17,21,20,19][c],_=[0,55,56,67,54,55,56,52,46][c],m=f?h?[[0,-2,1,11],[-7,-15,.93,8],[7,15,.85,7]]:[[-7,-14,.98,9],[7,14,.92,8]]:p?[[-3,-8,1,9],[3,8,.89,8]]:[[0,3,1,12]],M="M-14 0 C-16 7 -22 14 -20 24 "+(f?"Q-19 32 -15 31 Q-7 26 -2 30 Q2 32 6 29 Q12 26 16 30 Q20 31 20 24":c===3?"Q-6 34 0 37 Q5 36 20 24":c<3?"Q-20 33 -15 34 Q0 36 15 34 Q20 33 20 24":"Q-15 33 -9 31 Q-1 27 6 32 Q15 36 20 24")+" C22 14 16 7 14 0 Q0 -5 -14 0Z",v=n.is_missing?"×":o?Us(n).join("/"):"";let x="";if(i==="layers"&&s.bone&&(x+='<path fill="#dec496" opacity=".25" d="M-24 -65H24V-14Q0 -9 -24 -14Z"/>'),i!=="layers"||s.roots)for(const[A,R,S,y]of m){const C=-_*S,U=R<0?4:1,B=`M${A-y} 1 C${A-y} -20 ${R-y*.42} ${C+13} ${R+U-1.6} ${C+1.3} Q${R+U} ${C-2} ${R+U+1.6} ${C+1.3} C${R+y*.68} ${C+17} ${A+y} -20 ${A+y} 1Z`;x+='<path class="radix" d="'+B+'"/><path class="canal" d="M'+A+" 5 Q"+R+" -29 "+(R+U)+" "+(C+7)+'"/>'}(i!=="layers"||s.crowns)&&(x+='<path class="enamel" d="'+M+'"/><path class="pulp" d="M-8 16Q0 8 8 16L6 -4H-6Z"/>'),i==="layers"&&s.gums&&(x+='<path fill="#f399a9" opacity=".45" d="M-24 -15H24V9Q0 -3 -24 9Z"/>');const b=[...n.measurements.buccal,...n.measurements.lingual];let T="";return!n.is_missing&&(i!=="layers"||s.findings)&&b.forEach((A,R)=>{if(A[e]==null&&!A.bop)return;const S=(R<3?R-1:4-R)*12;T+='<circle cx="'+S+'" cy="'+(R<3?17:4)+'" r="4.4" fill="'+Lu(A[e],r,a)+'" stroke="'+(A.bop?"#ff435d":"#0c2233")+'" stroke-width="'+(A.bop?3:1)+'"/>'}),`<svg aria-hidden="true" viewBox="-25 -72 50 114" class="toothPic ${t?"hot":""} ${n.is_missing?"absent":""}" style="transform:scaleY(${h?1:-1})"><g transform="scale(${(u?-1:1)*g/20} 1)">${x}${T}</g>${v?'<text y="-14" transform="scale(1 '+(h?1:-1)+')" text-anchor="middle" font-size="'+(n.is_missing?35:13)+'" fill="#ffc6a5">'+v+"</text>":""}</svg>`}const j_=n=>n.is_missing||!Us(n).length?"":'<em class="toothSigns">'+Us(n).join("<br>")+"</em>";function q_(n,t){return n.addEventListener("click",e=>{const i=e.target.closest("[data-fdi]");i&&t(+i.dataset.fdi)}),function(i,s,r,a,o,l,c,h,u=4,f=6){const p=b=>i[Math.floor(b/10)-1].teeth[b%10-1],g=a?.n??r?.t.tooth??i[s-1].h.at(-1)?.n??s*10+1,_=a?.j??r?.j??i[s-1].h.at(-1)?.j??0,m=p(g),d=l==="dots"?"dots":l;n.dataset.kind=d;function M(b){return'<div class="panRow">'+b.map(T=>`<button class="panTooth ${g===T?"picked":""}" data-fdi="${T}" aria-label="${T} 號牙${p(T).is_missing?"，缺牙":""}">${yh(p(T),g===T,o,l,c,u,f)}<span>${T}</span>${j_(p(T))}</button>`).join("")+"</div>"}const v=Math.floor(g/10),x=[m.measurements.buccal,m.measurements.lingual].map((b,T)=>'<div class="siteRow '+(_===T?"onSide":"")+'"><b>'+Ae(T)[0]+"</b>"+jn(v,T).map(A=>[b[A],A]).map(([A,R])=>`<span class="${A.bop?"bleeding":""} ${r&&!r.wait&&r.t.tooth===g&&r.j===T&&r.p===R?"nextSite":""}" style="color:${Lu(A[o],u,f)}">${A.pd==null?"–":A.pd+" / "+A.al}</span>`).join("")+"</div>").join("");n.innerHTML=`<div class="panHeader"><b>全口展開</b><span>${h?"2D 備用視圖 · ":""}患者右 → 左　·　解剖示意</span></div><div class="panMouth">${M(W_)}${M(X_)}</div><div id="magnify"><button class="zoomTooth" data-fdi="${g}" aria-label="放大牙位 ${g}">${yh(m,!0,o,l,c,u,f,!0)}</button><div class="readings"><div><b>${g} 號牙　${Ae(_)}</b><small>${m.is_missing?"缺牙":"PD / AL · mm"}</small></div><div class="siteRow"><i></i>${jn(v,0).map(b=>"<small>"+Tn(0,b)+"</small>").join("")}</div>${x}</div></div>`}}const Iu=document.getElementById("replays");let Je,ii=[];function $_(n,t=!1){if(!window.MediaRecorder){t&&n.getTracks().forEach(e=>e.stop());return}try{const e=new MediaRecorder(n),i=[],s={stream:n,owned:t,recorder:e,marks:new Map,start:performance.now(),end:0};e.ondataavailable=r=>{r.data.size&&i.push(r.data)},e.onstop=()=>{if(!ii.includes(s)||!i.length)return;const r=s.url=URL.createObjectURL(new Blob(i,{type:e.mimeType})),a=s.audio=document.createElement("audio");a.src=r,a.controls=!0,a.preload="metadata";const o=document.createElement("div"),l=document.createElement("small");l.textContent="錄音 "+(ii.indexOf(s)+1)+" · 點上方牙位可定位約略片段";const c=document.createElement("button");c.textContent="刪除",c.onclick=()=>{Uu(s),ii=ii.filter(h=>h!==s),o.remove()},o.append(l,c,a),Iu.append(o)},e.start(),ii.push(s),Je=s}catch{t&&n.getTracks().forEach(e=>e.stop())}}function Y_(n){if(!Je)return;let t=(performance.now()-Je.start)/1e3;for(const e of n)Je.marks.has(e)||Je.marks.set(e,{start:Je.end,end:t}),Je.marks.get(e).end=t;Je.end=t}function kl(){Je&&(Je.recorder.state!=="inactive"&&Je.recorder.stop(),Je.owned&&Je.stream.getTracks().forEach(n=>n.stop()),Je=null)}function Uu(n){n.audio?.pause(),n.url&&URL.revokeObjectURL(n.url)}function Z_(){kl(),ii.forEach(Uu),ii=[],Iu.replaceChildren()}function K_(n){const t=ii.findLast(r=>r.audio&&r.marks.has(n));if(!t)return;const{start:e,end:i}=t.marks.get(n),s=document.createElement("audio");return s.src=t.url,s.controls=!0,s.preload="metadata",s.onloadedmetadata=()=>{s.currentTime=Math.max(0,e-1.5)},s.ontimeupdate=()=>{s.currentTime>i+.6&&!s.paused&&s.pause()},s}const Ke=(n,t,e,i="")=>{const s=Object.assign(document.createElement(t),{textContent:e,className:i});return n.append(s),s},J_=n=>Math.floor(n/10),Q_=({n,j:t,p:e})=>n+" "+Ae(t)+Tn(t,e),Sh=n=>n.map(t=>Q_(t.depth)+" "+[...String(t.n)].join("/")).join("、");function tx(n,t){const{asks:e}=n,[i]=e,{items:s}=i,r=(i.no?"未":"")+"出血",a=e.flatMap(h=>h.items),o=[],l=document.createElement("section");if(l.className="ask",i.choices){Ke(l,"b",i.note),i.at?Ke(l,"small","停在 "+i.at.n+" "+Ae(i.at.j)):i.label&&Ke(l,"small","聽到的是「"+i.label+"」");for(const{label:h,text:u}of i.choices)Ke(l,"button",h).onclick=()=>t(u);return l}const c=h=>{const{n:u,depth:f}=s[h],p=h===s.length-1,g=s.slice(0,h).map(M=>M.n);l.replaceChildren(),Ke(l,"b",p&&!f?u+" 號牙哪裡"+r+"？":p?"「"+i.label+"」的 "+u+" 是深度，還是 "+u+" 號牙？":"前面的 "+u+" 是深度，還是 "+u+" 號牙？"),p&&e.length>1&&Ke(l,"small","共 "+e.length+" 處要確認，先看第一處。"),g.length&&Ke(l,"small",(f?u+" 選牙號的話，":"")+"會接著問前面的 "+g.join("、")+"。"),f&&(Ke(l,"button",(h?"都是深度，記成 ":"深度，記成 ")+Sh(s.slice(0,h+1))).onclick=()=>t(yo(n,[i],o)),p&&e.length>1&&e.every(M=>M.items.length)&&a.every(M=>M.depth)&&(Ke(l,"button","全部 "+e.length+" 處都是深度").onclick=()=>t(yo(n,e)),Ke(l,"small",Sh(a)))),Ke(l,"span",u+" 號牙，請點選"+r+"的位點，可複選");const _=new Set,m=Ke(l,"div","","askSites");for(const M of[0,1])for(const v of jn(J_(u),M)){const x=Ae(M)+Tn(M,v),b=Ke(m,"button",x);b.setAttribute("aria-pressed",!1),b.onclick=()=>{_.delete(x)||_.add(x),b.setAttribute("aria-pressed",_.has(x)),d.disabled=!_.size}}const d=Ke(l,"button","記為 "+u+" 號牙"+r);d.disabled=!0,d.onclick=()=>{o[h]=[..._],h?c(h-1):t(yo(n,[i],o))}};return c(s.length-1),l}const ex={digitsOnly:!0,available:()=>!0,ready:jd,load:Kh,async start(n){let t=!1;const e=await qd(n.text,i=>t?n.ended(i):n.broken(i),n.capture);return{stop(){t=!0,e.stop()}}}},Eh={"not-allowed":"麥克風沒有開放使用，請到瀏覽器設定允許","service-not-allowed":"這個瀏覽器不允許使用語音辨識","audio-capture":"找不到麥克風","language-not-supported":"這個瀏覽器不支援中文語音",network:"網路斷線，瀏覽器語音無法使用"},bh=()=>globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition,nx={digitsOnly:!1,available:()=>!!bh(),ready:()=>!0,load:async()=>{},async start(n,{quiet:t=15e3,retry:e=150,limit:i=3,closing:s=4e3}={}){const r=/Android/i.test(globalThis.navigator?.userAgent||"");let a="",o="",l=!1,c=!1,h=!1,u=!1,f=0,p,g;const _=()=>[a,o].filter(Boolean).join(" ");function m(b){h||(h=!0,clearTimeout(g),b())}function d(b){clearTimeout(g),g=setTimeout(()=>{try{b.abort?.()}catch{}v(b,"")},t)}function M(){u&&(u=!1,n.resumed?.())}function v(b,T){if(h||b!==p)return;p=null,clearTimeout(g);const A=!!o.trim();a=_(),o="";const R=l;if(l=!1,c)return m(()=>n.ended(R?"保留未定稿語音，請逐點核對":void 0));if(Eh[T])return m(()=>n.broken(Eh[T]));if(f=A?0:f+1,f>=i)return m(()=>n.broken("一段時間沒有聽到聲音，已停止聆聽"));u=!0,n.paused?.(r&&A),g=setTimeout(()=>{try{x()}catch{m(()=>n.broken("瀏覽器語音無法重新啟動"))}},e)}function x(){const b=p=new(bh());let T="";b.lang="zh-TW",b.continuous=!r,b.interimResults=!0,b.onstart=()=>b===p&&M(),b.onresult=A=>{if(h||b!==p)return;M(),c||d(b);const R=Array.from(A.results).filter(y=>y[0].transcript.trim()),S=r?R.slice(-1):R;o=S.map(y=>y[0].transcript).join(" "),l=S.some(y=>!y.isFinal),n.text(_(),[])},b.onerror=A=>T=A.error,b.onend=()=>v(b,T),d(b),b.start()}try{x()}catch(b){throw h=!0,clearTimeout(g),b}return n.capture&&globalThis.navigator?.mediaDevices?.getUserMedia({audio:!0}).then(b=>{h?b.getTracks().forEach(T=>T.stop()):n.capture(b,!0)}).catch(()=>{}),{stop(){if(c||h)return;c=!0;const b=p;if(!b)return m(()=>n.ended());clearTimeout(g),g=setTimeout(()=>v(b,""),s),b.stop()}}}},fo={web:nx,local:ex},Hl={ready:{name:"開始聽了",notes:[[660,0,.08],[990,.1,.12]]},inner:{name:"開始聽了，從內側開始",notes:[[880,0,.06],[880,.1,.06],[1320,.2,.14]]},face:{name:"收到一面（三組）",notes:[[1320,0,.07]]},count:{name:"數量不對，或有地方要核對",notes:[[520,0,.16],[520,.22,.24]]},wait:{name:"一面還沒報完，正在等",volume:.12,notes:[[1100,0,.06],[880,.12,.1]]},partway:{name:"停止，這一側還有牙沒報",notes:[[740,0,.32]]},end:{name:"停止，這一側報完了",notes:[[990,0,.08],[660,.1,.12]]},saved:{name:"已寫入",notes:[[660,0,.08],[830,.1,.08],[1100,.2,.16]]},lost:{name:"語音自己停了一下，正在接回",notes:[[440,0,.14]],always:!0},alarm:{name:"語音中斷，後面的數字沒有收到",notes:[0,.3,.6,1.1,1.4,1.7].map((n,t)=>[t%2?620:930,n,.24]),always:!0}},ix=.3,sx=n=>Math.max(...Hl[n].notes.map(([,t,e])=>t+e));let si,Th=0,po=!1;try{po=localStorage.getItem("perio.sound")==="off"}catch{}const Nu=()=>po;function rx(n){po=n;try{localStorage.setItem("perio.sound",n?"off":"on")}catch{}}function tr(){try{si??=new AudioContext,si.state!=="running"&&si.resume().catch(()=>{})}catch{}}function Ce(n,t=1,e=!1){const{notes:i,always:s,volume:r=ix}=Hl[n];if(po&&!s&&!e||(tr(),!si))return!1;try{for(let a=0;a<t;a++){const o=Math.max(si.currentTime+.01,Th);for(const[l,c,h]of i){const u=si.createOscillator(),f=si.createGain();u.frequency.value=l,f.gain.setValueAtTime(0,o+c),f.gain.linearRampToValueAtTime(r,o+c+.008),f.gain.setValueAtTime(r,o+c+h-.02),f.gain.linearRampToValueAtTime(0,o+c+h),u.connect(f).connect(si.destination),u.start(o+c),u.stop(o+c+h)}Th=o+sx(n)+.07}return!0}catch{return!1}}const ox=n=>n.n+"-"+n.j,Fu=n=>n?n.spans.filter(t=>t.p===2).map(ox):[],Ou=({at:n,label:t})=>(n?"停在 "+n.n+" "+Ae(n.j)+"，":"")+"「"+t+"」";function Bu(n){if(!n)return null;if(n.asks?.length){const s=Ou(n.asks[0]);return{kind:n.asks[0].open?"unsaid":"ask",id:"ask-"+s,text:s+"待確認"}}const t=ee(n.s),e=n.tail||"";if((!t||t.wait)&&/^[0-9①-⑩]{2}/.test(e)&&!/^[₀-₉]/.test(n.marked.slice(-e.length)))return{kind:ke(n.s).some(s=>String(s.tooth)===e)?"unsaid":"extra",id:"extra-"+n.s.h.length,text:(t?.wait?"外側":"本象限")+"已經滿了，又多收到數字。"+Xh(n.maybeTooth,t?.wait?0:1)};const i=/^[0-9①-⑩]$/.test(e);return!i&&(!t||t.wait||!t.p)?null:{kind:i?"odd":"short",id:i?"odd-"+n.s.h.length:"short-"+t.t.tooth+"-"+t.j,text:!t||t.wait?"多一個數字":t.t.tooth+(t.j?" 內側":" 外側")+"還差 "+(3-t.p)+" 組"+(i?"，還有一個數字沒有成對":"")}}const Gr={ask:0,extra:0,unsaid:1500,odd:4e3,short:6e3};function ax(n,t){const e=Bu(n);return e&&t>=Gr[e.kind]?{...e,tone:e.kind==="short"?"wait":"count"}:null}const lx=n=>{const t=ee(n);return!t||t.wait},cx=n=>n?"inner":"ready",zu=({said:n,draft:t,doubt:e})=>!n||!t||e?"count":lx(t.s)?"end":"partway",ku=n=>[1,2,3].map(t=>(n-1+t)%4+1),mo=(n,t)=>ku(t).find(e=>ee(n[e-1]))??null,hx=(n,t,{picked:e,digitsOnly:i}={})=>ee(n[t-1])||e===t&&!i?t:mo(n,t)??t,go=n=>ke(n).flatMap(t=>[...qt(t,0),...qt(t,1)]).filter(t=>t.pd!=null&&t.bop==null),ux=(n,t)=>ku(t).find(e=>go(n[e-1]).length)??null;function dx(n){const t=go(n);for(const e of t)e.bop=!1;return t.length}const fx=(n,t,e)=>t.trim()?!!e&&!!ee(e.s)?.wait:!!ee(n)?.wait,px=n=>n.filter(t=>t.unchecked),mx=n=>n.teeth.every(t=>!t.is_missing&&t.mobility==null&&t.furcation==null&&[...qt(t,0),...qt(t,1)].every(e=>e.pd==null&&e.bop==null)),gx=n=>n.spans.some(({n:t,j:e,p:i})=>qn(qt(n.s.teeth[t%10-1],e),i));function _x({recording:n,typed:t,state:e,draft:i,live:s,doubt:r,digitsOnly:a,more:o}){return n?"stop":t.trim()?i?ee(i.s)?"start":r||i.aside.length||i.maybeTooth.length||gx(i)?"look":"confirm":s&&!s.asks?.length&&/^[0-9]$/.test(s.tail)?"start":"look":a&&!ee(e)&&!o?"full":"start"}const xx={code:"Space",key:" "},Hu=n=>!n.ctrlKey&&!n.altKey&&!n.metaKey&&!["Tab","Escape","Shift","Control","Alt","Meta","Unidentified","Process","Dead"].includes(n.key)&&!!(n.key||n.code),Vu=(n,t)=>Hu(t)&&(n.code&&t.code?n.code===t.code:n.key.toLowerCase()===(t.key||"").toLowerCase()),al=({key:n,code:t})=>n===" "?"空白鍵":{Enter:"Enter",PageDown:"Page Down",PageUp:"Page Up",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓"}[n]||(n?.length===1?n.toUpperCase():n||t);const Gu={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Wu=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Wu(s);i.appendChild(r)}),i},vx=(n,t={})=>{const i={...Gu,...t};return Wu(["svg",i,n])};const Mx=(...n)=>{const t=new Set;for(const e of n)if(typeof e=="string")for(const i of e.split(/\s+/))i&&t.add(i);return[...t].join(" ")};const yx=n=>{if(n==null||typeof n!="object")return!1;for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&n[t]!=null)return!0;return!1};const Sx=n=>{let t="",e=!1;for(const i of n){if(i==="-"||i==="_"||i<=" "){e=t.length>0;continue}t.length===0?t+=i.toLowerCase():t+=e?i.toUpperCase():i,e=!1}return t};const Ex=n=>{const t=Sx(n);return t.charAt(0).toUpperCase()+t.slice(1)};const bx=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Ah=n=>typeof n=="string"?n.split(" ").filter(Boolean):!n||!n.class?[]:n.class&&typeof n.class=="string"?n.class.split(" ").filter(Boolean):n.class&&Array.isArray(n.class)?n.class.filter(Boolean):[],wh=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=Ex(s),a=e[r];if(!a)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const o=bx(n),l=yx(o)?{}:{"aria-hidden":"true"},c={...Gu,"data-lucide":s,...l,...i,...o},h=Ah(o),u=Ah(i),f=Mx("lucide",`lucide-${s}`,...h,...u);f&&Object.assign(c,{class:f});const p=vx(a,c);return n.parentNode?.replaceChild(p,n)};const Tx=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const Ax=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];const wx=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const Rx=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const Cx=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4"}],["path",{d:"m9 10-5 5 5 5"}]];const Px=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const Dx=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];const Lx=[["path",{d:"M5 12h14"}]];const Ix=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const Ux=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Nx=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Fx=[["path",{d:"M3 9h18"}],["path",{d:"M9 3v18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];const Ox=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Xu=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document,inTemplates:s}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(i.querySelectorAll(`[${t}]`)).forEach(a=>wh(a,{nameAttr:t,icons:n,attrs:e})),s&&Array.from(i.querySelectorAll("template")).forEach(o=>Xu({icons:n,nameAttr:t,attrs:e,root:o.content,inTemplates:s})),t==="data-lucide"){const a=i.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>wh(o,{nameAttr:"icon-name",icons:n,attrs:e})))}},ra=new WeakMap;function oa(n){if(ra.has(n))return ra.get(n);const t=n.attributes.position,e=n.attributes.normal,i=n.index,s=[],r=[],a=new Map,o=i?i.count:t.count,l=[new G,new G,new G],c=l.map(()=>new G),h=new G,u=new G;function f(g,_,m,d,M,v){const x=Math.round(m*1e3)*1e6+Math.round(g*30)*500+Math.round(_*30);a.has(x)||(a.set(x,!0),s.push(g,_,m),r.push(d,M,v))}for(let g=0;g<o;g+=3){for(let M=0;M<3;M++){const v=i?i.getX(g+M):g+M;l[M].fromBufferAttribute(t,v),c[M].fromBufferAttribute(e,v)}const _=Math.min(l[0].z,l[1].z,l[2].z),m=Math.max(l[0].z,l[1].z,l[2].z),d=.092;for(let M=Math.ceil(_/d)*d;M<m;M+=d)for(let v=0;v<3;v++){const x=l[v],b=(v+1)%3,T=l[b];if(x.z<=M==T.z<=M)continue;const A=(M-x.z)/(T.z-x.z);h.lerpVectors(x,T,A),u.lerpVectors(c[v],c[b],A),f(h.x,h.y,h.z,u.x,u.y,u.z)}}const p=new Ue;return p.setAttribute("position",new _e(s,3)),p.setAttribute("normal",new _e(r,3)),ra.set(n,p),p}function aa(n){return new Un({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{tint:{value:new Ht(n)},size:{value:2}},vertexShader:`uniform float size;varying float intensity;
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
  }`})}class Bx extends Se{constructor(t,e,i=!1,s=!1,r=1e4){const a=new Ue;super(a,e),this.isMarchingCubes=!0;const o=this,l=new Float32Array(36),c=new Float32Array(36),h=new Float32Array(36);this.enableUvs=i,this.enableColors=s,this.init=function(M){this.resolution=M,this.isolation=80,this.size=M,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const v=r*3;this.positionArray=new Float32Array(v*3);const x=new He(this.positionArray,3);x.setUsage(cr),a.setAttribute("position",x),this.normalArray=new Float32Array(v*3);const b=new He(this.normalArray,3);if(b.setUsage(cr),a.setAttribute("normal",b),this.enableUvs){this.uvArray=new Float32Array(v*2);const T=new He(this.uvArray,2);T.setUsage(cr),a.setAttribute("uv",T)}if(this.enableColors){this.colorArray=new Float32Array(v*3);const T=new He(this.colorArray,3);T.setUsage(cr),a.setAttribute("color",T)}a.boundingSphere=new ys(new G,1)};function u(M,v,x){return M+(v-M)*x}function f(M,v,x,b,T,A,R,S,y,C){const U=(x-R)/(S-R),B=o.normal_cache;l[v+0]=b+U*o.delta,l[v+1]=T,l[v+2]=A,c[v+0]=u(B[M+0],B[M+3],U),c[v+1]=u(B[M+1],B[M+4],U),c[v+2]=u(B[M+2],B[M+5],U),h[v+0]=u(o.palette[y*3+0],o.palette[C*3+0],U),h[v+1]=u(o.palette[y*3+1],o.palette[C*3+1],U),h[v+2]=u(o.palette[y*3+2],o.palette[C*3+2],U)}function p(M,v,x,b,T,A,R,S,y,C){const U=(x-R)/(S-R),B=o.normal_cache;l[v+0]=b,l[v+1]=T+U*o.delta,l[v+2]=A;const j=M+o.yd*3;c[v+0]=u(B[M+0],B[j+0],U),c[v+1]=u(B[M+1],B[j+1],U),c[v+2]=u(B[M+2],B[j+2],U),h[v+0]=u(o.palette[y*3+0],o.palette[C*3+0],U),h[v+1]=u(o.palette[y*3+1],o.palette[C*3+1],U),h[v+2]=u(o.palette[y*3+2],o.palette[C*3+2],U)}function g(M,v,x,b,T,A,R,S,y,C){const U=(x-R)/(S-R),B=o.normal_cache;l[v+0]=b,l[v+1]=T,l[v+2]=A+U*o.delta;const j=M+o.zd*3;c[v+0]=u(B[M+0],B[j+0],U),c[v+1]=u(B[M+1],B[j+1],U),c[v+2]=u(B[M+2],B[j+2],U),h[v+0]=u(o.palette[y*3+0],o.palette[C*3+0],U),h[v+1]=u(o.palette[y*3+1],o.palette[C*3+1],U),h[v+2]=u(o.palette[y*3+2],o.palette[C*3+2],U)}function _(M){const v=M*3;o.normal_cache[v]===0&&(o.normal_cache[v+0]=o.field[M-1]-o.field[M+1],o.normal_cache[v+1]=o.field[M-o.yd]-o.field[M+o.yd],o.normal_cache[v+2]=o.field[M-o.zd]-o.field[M+o.zd])}function m(M,v,x,b,T){const A=b+1,R=b+o.yd,S=b+o.zd,y=A+o.yd,C=A+o.zd,U=b+o.yd+o.zd,B=A+o.yd+o.zd;let j=0;const N=o.field[b],D=o.field[A],k=o.field[R],O=o.field[y],J=o.field[S],nt=o.field[C],L=o.field[U],W=o.field[B];N<T&&(j|=1),D<T&&(j|=2),k<T&&(j|=8),O<T&&(j|=4),J<T&&(j|=16),nt<T&&(j|=32),L<T&&(j|=128),W<T&&(j|=64);const Y=zx[j];if(Y===0)return 0;const tt=o.delta,Q=M+tt,F=v+tt,z=x+tt;Y&1&&(_(b),_(A),f(b*3,0,T,M,v,x,N,D,b,A)),Y&2&&(_(A),_(y),p(A*3,3,T,Q,v,x,D,O,A,y)),Y&4&&(_(R),_(y),f(R*3,6,T,M,F,x,k,O,R,y)),Y&8&&(_(b),_(R),p(b*3,9,T,M,v,x,N,k,b,R)),Y&16&&(_(S),_(C),f(S*3,12,T,M,v,z,J,nt,S,C)),Y&32&&(_(C),_(B),p(C*3,15,T,Q,v,z,nt,W,C,B)),Y&64&&(_(U),_(B),f(U*3,18,T,M,F,z,L,W,U,B)),Y&128&&(_(S),_(U),p(S*3,21,T,M,v,z,J,L,S,U)),Y&256&&(_(b),_(S),g(b*3,24,T,M,v,x,N,J,b,S)),Y&512&&(_(A),_(C),g(A*3,27,T,Q,v,x,D,nt,A,C)),Y&1024&&(_(y),_(B),g(y*3,30,T,Q,F,x,O,W,y,B)),Y&2048&&(_(R),_(U),g(R*3,33,T,M,F,x,k,L,R,U)),j<<=4;let it,ot,lt,bt=0,zt=0;for(;Fr[j+zt]!=-1;)it=j+zt,ot=it+1,lt=it+2,d(l,c,h,3*Fr[it],3*Fr[ot],3*Fr[lt]),zt+=3,bt++;return bt}function d(M,v,x,b,T,A){const R=o.count*3;if(o.positionArray[R+0]=M[b],o.positionArray[R+1]=M[b+1],o.positionArray[R+2]=M[b+2],o.positionArray[R+3]=M[T],o.positionArray[R+4]=M[T+1],o.positionArray[R+5]=M[T+2],o.positionArray[R+6]=M[A],o.positionArray[R+7]=M[A+1],o.positionArray[R+8]=M[A+2],o.material.flatShading===!0){const S=(v[b+0]+v[T+0]+v[A+0])/3,y=(v[b+1]+v[T+1]+v[A+1])/3,C=(v[b+2]+v[T+2]+v[A+2])/3;o.normalArray[R+0]=S,o.normalArray[R+1]=y,o.normalArray[R+2]=C,o.normalArray[R+3]=S,o.normalArray[R+4]=y,o.normalArray[R+5]=C,o.normalArray[R+6]=S,o.normalArray[R+7]=y,o.normalArray[R+8]=C}else o.normalArray[R+0]=v[b+0],o.normalArray[R+1]=v[b+1],o.normalArray[R+2]=v[b+2],o.normalArray[R+3]=v[T+0],o.normalArray[R+4]=v[T+1],o.normalArray[R+5]=v[T+2],o.normalArray[R+6]=v[A+0],o.normalArray[R+7]=v[A+1],o.normalArray[R+8]=v[A+2];if(o.enableUvs){const S=o.count*2;o.uvArray[S+0]=M[b+0],o.uvArray[S+1]=M[b+2],o.uvArray[S+2]=M[T+0],o.uvArray[S+3]=M[T+2],o.uvArray[S+4]=M[A+0],o.uvArray[S+5]=M[A+2]}o.enableColors&&(o.colorArray[R+0]=x[b+0],o.colorArray[R+1]=x[b+1],o.colorArray[R+2]=x[b+2],o.colorArray[R+3]=x[T+0],o.colorArray[R+4]=x[T+1],o.colorArray[R+5]=x[T+2],o.colorArray[R+6]=x[A+0],o.colorArray[R+7]=x[A+1],o.colorArray[R+8]=x[A+2]),o.count+=3}this.addBall=function(M,v,x,b,T,A){const R=Math.sign(b);b=Math.abs(b);const S=A!=null;let y=new Ht(M,v,x);if(S)try{y=A instanceof Ht?A:Array.isArray(A)?new Ht(Math.min(Math.abs(A[0]),1),Math.min(Math.abs(A[1]),1),Math.min(Math.abs(A[2]),1)):new Ht(A)}catch{y=new Ht(M,v,x)}const C=this.size*Math.sqrt(b/T),U=x*this.size,B=v*this.size,j=M*this.size;let N=Math.floor(U-C);N<1&&(N=1);let D=Math.floor(U+C);D>this.size-1&&(D=this.size-1);let k=Math.floor(B-C);k<1&&(k=1);let O=Math.floor(B+C);O>this.size-1&&(O=this.size-1);let J=Math.floor(j-C);J<1&&(J=1);let nt=Math.floor(j+C);nt>this.size-1&&(nt=this.size-1);let L,W,Y,tt,Q,F,z,it,ot,lt,bt;for(Y=N;Y<D;Y++)for(Q=this.size2*Y,it=Y/this.size-x,ot=it*it,W=k;W<O;W++)for(tt=Q+this.size*W,z=W/this.size-v,lt=z*z,L=J;L<nt;L++)if(F=L/this.size-M,bt=b/(1e-6+F*F+lt+ot)-T,bt>0){this.field[tt+L]+=bt*R;const zt=Math.sqrt((L-j)*(L-j)+(W-B)*(W-B)+(Y-U)*(Y-U))/C,I=1-zt*zt*zt*(zt*(zt*6-15)+10);this.palette[(tt+L)*3+0]+=y.r*I,this.palette[(tt+L)*3+1]+=y.g*I,this.palette[(tt+L)*3+2]+=y.b*I}},this.addPlaneX=function(M,v){const x=this.size,b=this.yd,T=this.zd,A=this.field;let R,S,y,C,U,B,j,N=x*Math.sqrt(M/v);for(N>x&&(N=x),R=0;R<N;R++)if(B=R/x,C=B*B,U=M/(1e-4+C)-v,U>0)for(S=0;S<x;S++)for(j=R+S*b,y=0;y<x;y++)A[T*y+j]+=U},this.addPlaneY=function(M,v){const x=this.size,b=this.yd,T=this.zd,A=this.field;let R,S,y,C,U,B,j,N,D=x*Math.sqrt(M/v);for(D>x&&(D=x),S=0;S<D;S++)if(B=S/x,C=B*B,U=M/(1e-4+C)-v,U>0)for(j=S*b,R=0;R<x;R++)for(N=j+R,y=0;y<x;y++)A[T*y+N]+=U},this.addPlaneZ=function(M,v){const x=this.size,b=this.yd,T=this.zd,A=this.field;let R,S,y,C,U,B,j,N,D=x*Math.sqrt(M/v);for(D>x&&(D=x),y=0;y<D;y++)if(B=y/x,C=B*B,U=M/(1e-4+C)-v,U>0)for(j=T*y,S=0;S<x;S++)for(N=j+S*b,R=0;R<x;R++)A[N+R]+=U},this.setCell=function(M,v,x,b){const T=this.size2*x+this.size*v+M;this.field[T]=b},this.getCell=function(M,v,x){const b=this.size2*x+this.size*v+M;return this.field[b]},this.blur=function(M=1){const v=this.field,x=v.slice(),b=this.size,T=this.size2;for(let A=0;A<b;A++)for(let R=0;R<b;R++)for(let S=0;S<b;S++){const y=T*S+b*R+A;let C=x[y],U=1;for(let B=-1;B<=1;B+=2){const j=B+A;if(!(j<0||j>=b))for(let N=-1;N<=1;N+=2){const D=N+R;if(!(D<0||D>=b))for(let k=-1;k<=1;k+=2){const O=k+S;if(O<0||O>=b)continue;const J=T*O+b*D+j,nt=x[J];U++,C+=M*(nt-C)/U}}}v[y]=C}},this.reset=function(){for(let M=0;M<this.size3;M++)this.normal_cache[M*3]=0,this.field[M]=0,this.palette[M*3]=this.palette[M*3+1]=this.palette[M*3+2]=0},this.update=function(){this.count=0;const M=this.size-2;for(let v=1;v<M;v++){const x=this.size2*v,b=(v-this.halfsize)/this.halfsize;for(let T=1;T<M;T++){const A=x+this.size*T,R=(T-this.halfsize)/this.halfsize;for(let S=1;S<M;S++){const y=(S-this.halfsize)/this.halfsize,C=A+S;m(y,R,b,C,this.isolation)}}}this.geometry.setDrawRange(0,this.count),a.getAttribute("position").needsUpdate=!0,a.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(a.getAttribute("uv").needsUpdate=!0),this.enableColors&&(a.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}}const zx=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Fr=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]),no=n=>Math.max(0,Math.min(1,n));function Or(n){return n=no(n),n*n*(3-2*n)}function kx(n,t,e=.045){const i=no(.5+.5*(t-n)/e);return n*i+t*(1-i)-e*i*(1-i)}const la=new Map;let Ei;function ca(n,t,e,i){const s=n+":"+t;if(la.has(s))return la.get(s);const r=48;Ei??=new Bx(r,new Gs,!1,!1,26e3),Ei.reset(),Ei.isolation=0;const a=n>=5,o=n===3&&t,l=[1,.79,.51][n-5],c=(t?[1.37,1.39,1.77,1.34,1.38,1.43,1.34,1.12]:[1.23,1.33,1.56,1.42,1.43,1.39,1.32,1.09])[n],h=e*(a?.81:t?.74:.63),u=i*(a?.8:.86),f=a?t?[[c*.98,-.347*l,.285*l,.156,.206,.1,-.035],[c*.88,.312*l,.215*l,.15,.164,-.028,.014],[c,.014,-.45*l,.229,.184,.045,.145]]:[[c,-.337*l,0,.181,.364,.119,.03],[c*.93,.31*l,0,.184,.303,.038,-.025]]:o?[[c,0,.242,.188,.18,.063,-.034],[c*.92,0,-.22,.173,.165,.053,.018]]:[[c,.048,n===2?.095:-.028,h,u,n===1?.123:.068,n===1?-.052:.018]],p=o?.57:n===5?.245:n===6?.32:.45,g=.8,_=1.26,m=-.87;for(let M=0;M<r;M++){const v=-(M*2/r-1)*_-m,x=Math.max(0,v/c),b=.93-.16*Or(x/p),T=Or((x-p+.26)/.43),A=f.map(([R,S,y,C,U,B,j])=>{const N=no(v/R),D=Or((N-.62)/.38),k=f.length>1?Or((N-p+.32)/.95)**.55:N,O=(1-.31*N-.36*N*N)*Math.sqrt(no((1-N)/.11));return[S*k+B*D,y*k+j*D,C,U,O,R]});for(let R=0;R<r;R++)for(let S=0;S<r;S++){const y=(S*2/r-1)*g,C=(R*2/r-1)*g;let U=10;for(const[B,j,N,D,k,O]of A){const J=(y-B)/N,nt=(C-j)/D,L=a||n===3?.13*Math.exp(-nt*nt*9):0,W=Math.sqrt(J*J*(1+L)+nt*nt);U=kx(U,Math.max((W-k)*Math.min(N,D),v-O))}f.length>1&&T<1&&(U=(Math.hypot(y/h,C/u)-b)*h*(1-T)+U*T),Ei.field[S+r*(R+r*M)]=-Math.max(U,-v+.085)}}Ei.update();const d=new Ue;for(const M of["position","normal"])d.setAttribute(M,new He(Ei.geometry.attributes[M].array.slice(0,Ei.count*3),3));return d.scale(g,g,_),d.translate(0,0,m),la.set(s,d),d}function Hx(n,t){let e;try{e=new Ru({antialias:!0,alpha:!0})}catch{return{unavailable:!0,reset(){},zoom(){},update(){}}}e.setPixelRatio(Math.min(2,devicePixelRatio)),n.append(e.domElement);const i=new el,s=new Ws(-5,5,5,-5,.1,100),r=new Pu(s,e.domElement);r.enablePan=!1,r.minZoom=.7,r.maxZoom=2.4,s.position.set(0,-3,20),r.update(),r.saveState();const a=new es;i.add(a,new il(16775935,13404313,1.7));for(let[N,D,k,O]of[[-4,6,8,2.1],[5,-4,4,.65]]){let J=new sl(16777215,O);J.position.set(N,D,k),i.add(J)}const o=[[.47,2.54],[1.33,2.33],[2,1.87],[2.43,1.14],[2.68,.33],[2.84,-.62],[2.92,-1.72],[2.94,-2.78]],l=(N,D,k=0)=>new G(N,D,k),c=new zp([...o.map(([N,D])=>l(-N,D)).reverse(),...o.map(([N,D])=>l(N,D))]);function h(N,D,k,O){let J=[],nt=[],L=[];for(let tt=0;tt<=N;tt++)for(let Q=0;Q<D;Q++){let[F,z,it,ot]=k(tt/N,Q*2*Math.PI/D);J.push(F,z,it),L.push(ot,ot,ot);let lt=tt*D+Q,bt=tt*D+(Q+1)%D;tt&&nt.push(lt-D,bt-D,lt,bt-D,bt,lt)}let W=new Ue;W.setAttribute("position",new _e(J,3)),W.setAttribute("color",new _e(L,3)),W.setIndex(nt),W.computeVertexNormals();let Y=new Se(W,new ls({color:O,vertexColors:!0,side:Fe,roughness:.38}));return a.add(Y),Y}const u=h(340,80,(N,D)=>{let k=Math.max(0,Math.min(1,(N-.04)/.92)),O=c.getPoint(k),J=c.getTangent(k),nt=(N-.04-.92*k)*23;O.addScaledVector(J,nt);let L=(.62+.23*Math.abs(k*2-1)+.035*Math.cos(k*30*Math.PI))*Math.sqrt(Math.max(0,1-(nt/.92)**2)),W=L*Math.cos(D);return[O.x-J.y*W,O.y+J.x*W,L*Math.sin(D)*.78-.53,.88-.38*Math.max(0,Math.sin(D))**8]},15700123);function f(N,D,k,O,J,nt,L){const W=N.geometry.attributes.position,Y=[];function tt(z,it){let ot=z*k+it%k;Y.push(W.getX(ot),W.getY(ot),W.getZ(ot))}for(let z of O)for(let it=0;it<k;it++)tt(z,it),tt(z,it+1);for(let z=0;z<k;z+=J)for(let it=0;it<D;it++)tt(it,z),tt(it+1,z);const Q=new Ue;Q.setAttribute("position",new _e(Y,3));const F=new Fp(Q,new vu({color:nt,transparent:!0,opacity:L,depthWrite:!1,depthTest:!1}));return N.add(F),F}const p=f(u,340,80,Array.from({length:35},(N,D)=>D*10),8,6597053,.26),g=new ho(.073,12,8),_=new Ol(.085,.118,24);function m(N,D,k,O,J,nt){const L=new Se(D,new Gs({color:k,transparent:!0,depthWrite:!1,depthTest:!1,side:Fe}));return L.position.set(O,J,nt),L.renderOrder=5,N.add(L),L}const d=new Se(u.geometry,new ls({color:15193773,transparent:!0,opacity:.52,depthWrite:!1,side:Fe}));d.position.z=-.94,d.scale.set(.99,.99,1.25),a.add(d);const v=new Un({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float f=pow(1.-abs(normalize(n).z),1.7);gl_FragColor=vec4(.68+.28*f,.84+.15*f,.99,.15+.77*f);}",side:Fe}),x=aa(12381951),b=aa(8505085),T=aa(5767130),A=new Gs({visible:!1}),R=[x,b,T];let S=1;const y=new ls({color:16770488,roughness:.6,side:Fe});let C="";const U=[];for(let N of[-1,1])o.forEach(([D,k],O)=>{let J=O>=5,nt=O<3,L=[.47,.41,.45,.42,.43,.57,.54,.5][O],W=[.33,.32,.4,.49,.5,.59,.57,.52][O];const Y=zt=>Math.sign(zt)*Math.abs(zt)**(nt?.74:.62);let tt=h(68,96,(zt,I)=>{let Jt=zt>.55,It=Jt?Math.cos((zt-.55)/.45*Math.PI/2):.66+.34*Math.sin(zt/.55*Math.PI/2),Lt=It*Y(Math.cos(I)),St=It*Y(Math.sin(I)),Zt=(fe,pe,P)=>Math.exp(-((Lt-fe)**2+(St-pe)**2)/P),vt=0;if(nt)vt=.22*Zt(0,.22,O===2?.34:.5)+.08*Zt(.55,.3,.22)+.08*Zt(-.55,.3,.22);else for(let fe of[-1,1])vt+=J?.18*Zt(.46,fe*.47,.16)+.21*Zt(-.46,fe*.47,.16):.23*Zt(0,fe*.48,.23);let Gt=Jt?.57+.16*Math.sqrt(1-It*It)+vt-.07*Zt(0,0,.2):-.28+.85*zt/.55;return[Lt*L,St*W,Gt,Jt?.78+vt*1.1-.17*Zt(0,0,.12):.36+.44*zt/.55]},16775658);tt.position.set(N*D,k,0);let Q=c.getTangent((7.5+N*(O+.5))/15);tt.rotation.z=Math.atan2(Q.y,Q.x);let F=document.createElement("button");F.className="number",n.append(F);let z=f(tt,68,96,[0,22,38,48,55,61],8,10280685,.52),it=Array.from({length:6},(zt,I)=>{let Jt=I<3?0:1,It=N*(Jt?1:-1)*(1-I%3)*L*.62,Lt=(Jt?-1:1)*W*.83;return[m(tt,g,16777215,It,Lt,.42),m(tt,_,16733289,It,Lt,.42)]}),ot=document.createElement("span");ot.className="badge",n.append(ot);const lt=new Se(new Ue,y);tt.add(lt);const bt={roots:lt,w:L,h:W,solid:tt.material,lines:z,marks:it,badge:ot,mesh:tt,label:F,side:N,i:O,pos:l(N*D-Q.y*(W+.57),k+Q.x*(W+.57),.4)};F.onclick=()=>t(bt.n),U.push(bt)});function B(){if(!(!n.clientWidth||!n.clientHeight)){for(const N of R)N.uniforms.size.value=e.getPixelRatio()*Math.min(3.6,Math.max(1.55,S*s.zoom*.042));s.updateMatrixWorld(),e.render(i,s);for(let{label:N,pos:D,mesh:k,badge:O,marks:J}of U){if(!O.hidden){let L=k.position.clone().applyMatrix4(a.matrixWorld).project(s);O.style.left=(L.x+1)*50+"%",O.style.top=(1-L.y)*50+"%"}for(let[,L]of J)L.visible&&L.quaternion.copy(k.getWorldQuaternion(new hi).invert().multiply(s.quaternion));let nt=D.clone().applyMatrix4(a.matrixWorld).project(s);N.style.left=(nt.x+1)*50+"%",N.style.top=(1-nt.y)*50+"%"}}}new ResizeObserver(()=>{if(!n.clientWidth||!n.clientHeight)return;let N=n.clientWidth,D=n.clientHeight,k=Math.max(10/N,8.65/D)/2;Object.assign(s,{left:-N*k,right:N*k,top:D*k,bottom:-D*k}),s.updateProjectionMatrix(),S=1/(2*k),e.setSize(N,D),B()}).observe(n),r.addEventListener("change",B);let j;return e.domElement.onpointerdown=N=>j=[N.clientX,N.clientY],e.domElement.onclick=N=>{if(!j||Math.hypot(N.clientX-j[0],N.clientY-j[1])>5)return;let D=new Xp,k=n.getBoundingClientRect();D.setFromCamera({x:2*(N.clientX-k.left)/k.width-1,y:1-2*(N.clientY-k.top)/k.height},s);let O=D.intersectObjects(U.flatMap(J=>[J.mesh,...J.roots.visible?[J.roots]:[]]),!1)[0];O&&t(U.find(J=>J.mesh===O.object||J.roots===O.object).n)},{toothShape(N){const D=U.find(k=>k.i===N%10-1);return{crown:D.mesh.geometry,root:ca(D.i,N<30,D.w,D.h),w:D.w,h:D.h}},profiles(N){const D=U.find(F=>F.i===N%10-1&&F.side===([1,4].includes(Math.floor(N/10))?-1:1));if(!D)return;const k=N<30,O=new el,J=n.clientWidth||480,nt=n.clientHeight||410,L=new Ws(-2.15,2.15,1.48,-1.48,.1,25);L.position.set(0,0,10),O.add(new il(16775922,11836301,1.72));const W=new sl(16777215,2.5);W.position.set(-3,5,4),O.add(W);const Y=D.solid.clone();Y.color.set(16775661),Y.visible=!0,Y.vertexColors=!1;for(const F of[-1,1]){const z=new Se(D.mesh.geometry,Y),it=new Se(ca(D.i,k,D.w,D.h),y);z.add(it),it.scale.x=D.side,z.rotation.order="XYZ",z.rotation.x=k?Math.PI/2:-Math.PI/2,z.rotation.z=F===-1?k?.17:Math.PI+.17:Math.PI/2+.06,z.position.set(F*1.02,k?-.37:.37,0),O.add(z)}const tt=document.createElement("canvas");tt.width=640,tt.height=440;const Q=tt.getContext("2d");return e.setSize(640/e.getPixelRatio(),440/e.getPixelRatio(),!1),e.render(O,L),Q.drawImage(e.domElement,0,0),e.setSize(J,nt),Y.dispose(),B(),tt},reset:()=>{r.reset(),B()},zoom:N=>{s.zoom=Jr.clamp(s.zoom*N,.7,2.4),s.updateProjectionMatrix(),B()},update(N,D,k,O,J,nt){const L=O==="wire",W=O==="radio",Y=O==="layers",tt=O==="dots",Q=W||Y||tt,F=O!=="solid"&&(!Y||nt.findings);C!==O&&(s.position.set(tt?5:0,tt?-12:Q?-15:-3,tt?17:Q?13:20),s.zoom=1,s.updateProjectionMatrix(),r.update(),r.saveState(),C=O),u.material.visible=O==="solid"||Y&&nt.gums,u.material.transparent=Y,u.material.opacity=Y?.55:1,u.material.depthWrite=!Y,p.visible=L,d.visible=Y&&nt.bone,a.scale.y=N>2?-1:1;for(let z of U){let{mesh:it,label:ot,side:lt,i:bt}=z,zt=z.n=(N>2?lt<0?4:3:lt<0?1:2)*10+bt+1,I=D[Math.floor(zt/10)-1].teeth[bt];it.visible=!0,it.material=tt?A:W&&!I.is_missing?v:z.solid,z.solid.visible=!L&&!I.is_missing&&(!Y||nt.crowns),z.roots.visible=Q&&!I.is_missing&&(!Y||nt.roots),Q&&(z.roots.material=tt?A:W?v:y,z.roots.geometry=ca(bt,N<=2,z.w,z.h),z.roots.scale.x=lt),tt&&(z.cloud||(z.cloud=new Hc(oa(it.geometry),x),z.fibers=new Hc(oa(z.roots.geometry),b),it.add(z.cloud),z.roots.add(z.fibers)),z.cloud.material=zt===k?T:x,z.fibers.material=zt===k?T:b,z.fibers.geometry=oa(z.roots.geometry)),z.cloud&&(z.cloud.visible=z.fibers.visible=tt&&!I.is_missing),z.lines.visible=L,z.lines.material.color.set(I.is_missing?8820133:zt===k?3211215:10610170),z.lines.material.opacity=I.is_missing?.18:zt===k?.95:.55,z.badge.textContent=I.is_missing?"×":Us(I).join(" "),z.badge.hidden=!F||!z.badge.textContent;const Jt=[...I.measurements.buccal,...I.measurements.lingual];z.marks.forEach(([It,Lt],St)=>{let Zt=Jt[St],vt=Zt[J];It.visible=F&&!I.is_missing&&vt!=null,It.material.color.set(vt>=6?16744532:vt>=4?16764763:3467207),Lt.visible=F&&!I.is_missing&&Zt.bop===!0}),z.solid.color.set(zt===k?2344117:I.measurements.buccal[0].pd!=null?12185314:16775658),ot.textContent=zt,ot.className="number"+(k===zt?" active":"")+(I.is_missing?" missing":"")}B()}}}const ju="perio.scales";function _o(){const n={...fa};try{const t=JSON.parse(localStorage.getItem(ju))??{};for(const e of rn)Object.hasOwn(oo[e],t[e])&&(n[e]=t[e])}catch{}return n}function Vx(n,t){try{localStorage.setItem(ju,JSON.stringify({..._o(),[n]:t}))}catch{}}const qu=(n,t,e)=>{for(const i of n.flatMap(s=>s.teeth))i[t+"_scale"]=e;return n};function Vl(){const n=_o(),t=[1,2,3,4].map(e=>vs(e));for(const e of rn)qu(t,e,n[e]);return t}const Gx=(n,t)=>{const e=Di(t,n[t+"_scale"]);return n[t]+"，"+e.grades.find(([i])=>i===n[t])[1]+"（"+e.name+"）"};function Wx(n,t){const e=n.teeth[0][t+"_scale"];return Ge[t]+"<small"+(e===null?' class="warn"':"")+">"+Di(t,e).name+"</small>"}function Xx(n,t){return n.is_missing||t==="furcation"&&!qs(n)?' title="不適用">—':n.unsure?.includes(t)?' class="unsure" title="舊檔寫 0，看不出有沒有檢查">0？':n[t]===null?' title="未記">未記':' class="filled" title="'+Gx(n,t)+'">'+n[t]}function jx(n,t){const e=new Map;for(const i of rn){if(i==="furcation"&&!qs(t))continue;const s=Di(i,t[i+"_scale"]),r=document.createElement("label"),a=document.createElement("select");r.className="gradeField",r.append(Ge[i]+"（"+s.name+"）",a),a.id=i,a.add(new Option("未記",""));for(const[o,l]of s.grades)a.add(new Option(o+"　"+l,o));if(a.value=t[i]??"",n.append(r),t.unsure?.includes(i)){const o=document.createElement("small");o.className="warn",o.textContent="舊檔寫 0，看不出有沒有檢查，請確認。",n.append(o)}e.set(i,a)}return()=>{const i={};for(const[s,r]of e){const a=Di(s,t[s+"_scale"]).grades.find(([o])=>String(o)===r.value)?.[0]??null;a!==t[s]&&(i[s]=a)}return i}}function qx(n){const t=n.flatMap(e=>e.teeth);return rn.map(e=>{const i=t.filter(r=>r.unsure?.includes(e)).length,s=t[0][e+"_scale"]===null;return(i?'<p class="warn">'+Ge[e]+"有 "+i+" 顆是舊檔的 0，看不出有沒有檢查，會標成「0？」。</p>":"")+(s?'<p class="warn">'+Ge[e]+"沒有註明分級標準，匯入後請按「分級標準」選擇。</p>":"")}).join("")}function $x(n,t,e){const i=o=>t.flatMap(l=>l.teeth).filter(l=>l[o]).length;n("<h2>分級標準</h2><p>同一個數字在不同標準裡意思不同。選好後會記在匯出檔，這台裝置的新紀錄也會沿用。</p>"+rn.map(o=>{const l=t[0].teeth[0][o+"_scale"];return'<label class="gradeField">'+Ge[o]+'<select data-kind="'+o+'">'+(l===null?'<option value="">標準未註明</option>':"")+Object.entries(oo[o]).map(([c,h])=>'<option value="'+c+'"'+(c===l?" selected":"")+">"+h.name+"</option>").join("")+'</select></label><div data-about="'+o+'"></div>'}).join("")+'<button class="solid" id="useScales">套用</button>');const s=document.getElementById("modal"),r=[...s.querySelectorAll("[data-kind]")],a=o=>{const l=o.dataset.kind,c=Di(l,o.value),h=s.querySelector('[data-about="'+l+'"]'),u=t[0].teeth[0][l+"_scale"],f=i(l),p=document.createElement("ul");h.replaceChildren(Object.assign(document.createElement("small"),{textContent:c.note}));for(const[g,_]of c.grades)p.append(Object.assign(document.createElement("li"),{textContent:g+"："+_}));h.append(p),f&&o.value!==(u??"")&&h.append(Object.assign(document.createElement("p"),{className:"warn",textContent:u===null?"已記的 "+f+" 顆數字不變，會當成用這套標準記的。":"數字不能直接換算，已記的 "+f+" 顆會改回未記，請重新分級。可按復原。"}))};for(const o of r)o.onchange=()=>a(o),a(o);document.getElementById("useScales").onclick=()=>{let o=structuredClone(t),l=!1;for(const{dataset:c,value:h}of r){const{kind:u}=c,f=t[0].teeth[0][u+"_scale"];if(h&&(Vx(u,h),h!==f)){if(l=!0,f!==null)for(const p of o.flatMap(g=>g.teeth))p[u]&&ao(p,u,null);qu(o,u,h)}}l?e(o):s.close()}}function Yx(n,t,e){const i=rn.map(r=>[r,$s(t,r)]).filter(([,r])=>r.length);if(!i.length)return n("<h2>其餘正常</h2><p>本象限的動搖度和根叉都已經記好了。</p>");const s=i.map(([r])=>[r]);i.length>1&&s.push(rn),n("<h2>其餘正常 · Q"+t.q+"</h2><p>只有真的檢查過而且正常的牙才能補成 0。沒檢查的請留著「未記」。</p>"+i.map(([r,a])=>"<p><b>"+Ge[r]+"未記：</b>"+a.map(o=>o.tooth).join("、")+"</p>").join("")+'<div class="row restRow">'+s.map((r,a)=>'<button class="'+(a===s.length-1?"solid":"")+'">'+(r.length>1?"兩項都":Ge[r[0]]+"其餘")+"正常</button>").join("")+"</div>"),document.getElementById("modal").querySelectorAll(".restRow button").forEach((r,a)=>r.onclick=()=>{const o=structuredClone(t);for(const l of s[a])yl(o,l);e(o)})}Xu({icons:{Box:wx,CircleHelp:Rx,Download:Px,RotateCcw:Nx,Plus:Ux,Minus:Lx,AudioLines:Ax,Mic:Dx,ArrowRight:Tx,Undo2:Ox,CornerDownLeft:Cx,Play:Ix,Table2:Fx}});const V=n=>document.getElementById(n),we=V("words"),Ee=V("modal"),Qe=V("preview");let oe=Vl(),Rt=1,er=[],ue,Wt;const xe=()=>oe[Rt-1],Gn=["右上","左上","左下","右下"],en=["外側","內側"];function Gl(n){if(Mt&&!Wt){const t=Mt.spans.findLast(e=>e.n===n);if(t)return rd(n,t.j)}Ve()&&(Rt=Math.floor(n/10),un(),ll(xe().teeth[n%10-1]))}const xn=Hx(V("scene"),Gl);let $u=[4,6];const Zx=Vd(V("clinical"),Gl,(n,t)=>{$u=[n,t],un()}),Kx=q_(V("pan"),Gl);xn.unavailable&&(V("views").querySelector('[data-view="radio"]').textContent="牙根圖");V("plus").onclick=()=>xn.zoom(1.2);V("minus").onclick=()=>xn.zoom(.83);V("reset").onclick=xn.reset;document.querySelectorAll(".wave").forEach(n=>n.innerHTML=[6,13,8,20,12,28,16,42,23,14,34,20,11,25,14,7].map((t,e)=>'<div style="height:'+t+"px;animation-delay:-"+e*.13+'s"></div>').join(""));function Ve(){if(Wt||we.value.trim()){let n=V("pending");n||(n=document.createElement("div"),n.id="pending",n.className="warn",n.role="status",Qe.prepend(n)),n.textContent=Wt?"請先停止錄音。":"本象限還有草稿，請先確認寫入或取消。",Qe.scrollTop=0;let t=V("pendingHint");return t||(t=document.createElement("button"),t.id="pendingHint",document.body.append(t),t.onclick=()=>{(Wt?V("mic"):Qe).scrollIntoView({block:"center"}),t.remove()}),t.textContent=Wt?"錄音中 · 回到麥克風":"草稿尚未確認 · 前往核對",clearTimeout(Ih),Ih=setTimeout(()=>t.remove(),4500),!1}return!0}function nr(n){er.push({q:Rt,s:xe()}),oe[Rt-1]=n,fi()}function fi(){Xl(),V("restDone").textContent="",V("pendingHint")?.remove(),document.querySelector(".right").classList.remove("spoken"),dl(),Z_(),Mt=null,us.clear(),Xn.clear(),Pi.clear(),we.value="",ue=null,Qe.replaceChildren(),di(!1),un()}function Xs(n){let t=structuredClone(xe());n(t),Ee.close(),nr(t)}function Oe(n){Ee.innerHTML=n+'<button id="close">關閉</button>',V("close").onclick=()=>Ee.close(),Ee.showModal()}function ll(n){let t=n.tooth;if(Oe("<h2>"+t+" 號牙 · "+Gn[Rt-1]+"</h2>"+(n.is_missing?"已標記缺牙":'<div id="grades"></div><button class="solid" id="save">儲存分級</button>')+(xe().phase===0?'<button id="missing">'+(n.is_missing?"恢復牙位":"標記缺牙")+"</button>":"<p>測量開始後，缺牙設定已鎖定。</p>")),!n.is_missing){let i=document.createElement("table");i.style.minWidth="0",i.innerHTML="<tr><th>位點</th><th>PD</th><th>AL</th><th>BOP</th></tr>"+[0,1].map(r=>qt(n,r).map((a,o)=>"<tr><td>"+en[r]+hn[r?2-o:o]+"</td><td>"+(a.pd??"–")+"</td><td>"+(a.al??"–")+"</td><td>"+(a.bop==null?"–":a.bop?"出血":"未出血")+"</td></tr>").join("")).join(""),Ee.querySelector("h2").after(i);const s=xn.profiles?.(t);if(s){let r=document.createElement("section");r.className="profile",r.innerHTML="<b>"+t+" · 牙根示意</b><div><span>頰唇側</span><span>鄰接面</span></div>",r.lastChild.before(s),i.before(r)}}if(V("missing")&&(V("missing").onclick=()=>Xs(i=>jh(i,t%10-1,!n.is_missing))),n.is_missing)return;const e=jx(V("grades"),n);V("save").onclick=()=>{const i=e();Xs(s=>{for(const[r,a]of Object.entries(i))ao(s.teeth[t%10-1],r,a)})}}function Jx(n,t,e,i){let s=xe().teeth[n],r=qt(s,t)[e],a=ee(xe());if(i)return Xs(l=>qt(l.teeth[n],t)[e].bop=r.bop?null:!0);if(r.pd===null&&(!a||a.wait||a.t!==s||a.j!==t||a.p!==e)){Oe("<h2>尚未到達此位點</h2>請依綠框順序輸入，或於外側完成後說「繞回」。");return}Oe("<h2>"+s.tooth+" "+en[t]+hn[t?2-e:e]+'（mm）</h2><form><div class="row">'+["pd","al"].map(l=>l.toUpperCase()+' <input type="number" required min="0" max="19" id="'+l+'" value="'+(r[l]??"")+'">').join("")+'</div><p id="second" class="warn" role="status"></p><button class="solid">確認</button></form>');let o="";V("pd").focus(),Ee.querySelector("form").onsubmit=l=>{l.preventDefault();let c=+V("pd").value,h=+V("al").value;const u=qn(qt(s,t).map((f,p)=>p===e?{pd:c,al:h}:f),e);if(u&&o!==c+"/"+h){o=c+"/"+h,V("second").textContent=u+"，數值少見。確定的話再按一次就會記錄。";return}if(r.pd===null){Ee.close(),qe(c+"/"+h);return}Xs(f=>Object.assign(qt(f.teeth[n],t)[e],{pd:c,al:h}))}}let Mt=null,ir=null,cs=!1,Te="pano",Wr="pd";const Rh=()=>Object.fromEntries(Array.from(V("layers").querySelectorAll("input"),n=>[n.id,n.checked]));V("layers").onchange=()=>un();for(const n of V("views").children)n.onclick=()=>{Te===n.dataset.view&&xn.reset(),Te=n.dataset.view;const t=Te==="pano"||!!xn.unavailable;if(V("stage").classList.toggle("expanded",t),V("pan").hidden=!t,location.protocol!=="file:")try{history.replaceState(null,"","#"+Te)}catch{}for(const e of V("views").children)e.setAttribute("aria-pressed",e===n);V("stage").classList.toggle("xray",Te==="wire"||Te==="radio"||Te==="dots"),V("scale").hidden=Te==="solid",V("layers").hidden=Te!=="layers",V("sketch").hidden=Te!=="layers"&&Te!=="radio"&&Te!=="dots",document.querySelector(".legend").hidden=Te!=="solid",un()};V("metric").onchange=n=>{Wr=n.target.value,un()};function Wl(){V("present").hidden=!!Wt||!!we.value.trim()||!oe.some(n=>n.h.length)}V("present").onclick=()=>{Ve()&&Du(oe,xn)};function un(){rv(),Wl();const n=oe.slice();Mt&&(n[Rt-1]=Mt.s);let t=n[Rt-1],e=ee(t),i=e?.t.tooth,s=n.reduce((g,_)=>g+ke(_).length*6,0),r=n.reduce((g,_)=>g+_.h.length,0);V("progress").innerHTML=(Mt?"含草稿 <b>":"全口進度 <b>")+r+" / "+s+' 位點</b><div class="track"><div style="width:'+(s?r/s*100:0)+'%"></div></div>',V("quadrants").innerHTML=Gn.map((g,_)=>'<button class="'+(Rt===_+1?"chosen":"")+'">'+g+" Q"+(_+1)+"</button>").join(""),Array.from(V("quadrants").children).forEach((g,_)=>g.onclick=()=>{Ve()&&(Rt=ir=_+1,fi(),un())}),V("arch").textContent=Rt<3?"上顎":"下顎",V("clinical").hidden=Te!=="pano";const[a,o]=Te==="pano"&&Wr==="pd"?$u:[4,6];if(V("range1").textContent="0–"+(a-1),V("range2").textContent=a===o-1?a:a+"–"+(o-1),V("range3").textContent="≥"+o,Te==="pano"||xn.unavailable){const g=Mt?.spans.at(-1),_=g&&(!e||e.j===g.j)?g:!e&&$n==="sample"&&!t.teeth[5].is_missing?{n:Rt*10+6,j:0}:null;Te==="pano"&&Zx(t,_?.n??i??t.h.at(-1)?.n??Rt*10+1,_?.j??e?.j??t.h.at(-1)?.j??0,e,!!Mt),Kx(n,Rt,e,_,Wr,Te,Rh(),xn.unavailable,a,o)}else xn.update(Rt,n,i,Te,Wr,Rh());if(V("target").innerHTML=e?"<strong>"+i+"</strong><div><b>"+(Mt&&!e.wait?"下一點 · ":"")+Gn[Rt-1]+" · "+en[e.j]+" · "+(e.wait?"等待繞回":hn[e.j?2-e.p:e.p])+"</b><br><small>"+(t.phase===0?"可先宣告缺牙，或直接報數":e.wait?"說「繞回」切換至"+en[1]:(e.j?"遠心 → 正中 → 近心":"近心 → 正中 → 遠心")+"　PD / AL · 綠框"+(fd(Rt,e.j)?"往左 ←":"往右 →"))+"</small></div>"+Ch()+'<div class="sp"></div><button id="info">'+(t.phase?"牙位詳情":"設定缺牙")+"</button>":"<b>本象限已完成 · 可補註或切換象限</b>"+Ch(),Mt&&Te==="pano"&&Mt.spans.length){const g=document.querySelector("#magnify .readings b");g&&g.prepend("草稿 · ")}e&&(V("info").onclick=()=>{if(!Ve())return;if(t.phase)return ll(e.t);Oe("<h2>設定缺牙 · "+Gn[Rt-1]+'</h2>選取缺牙牙位<div class="opts">'+ha(t).map(_=>'<button data-tooth="'+_.tooth+'" class="'+(_.is_missing?"solid":"")+'">'+_.tooth+"</button>").join("")+'</div><button id="save">套用</button>');let g=[...Ee.querySelectorAll(".opts button")];g.forEach(_=>_.onclick=()=>_.classList.toggle("solid")),V("save").onclick=()=>Xs(_=>g.forEach(m=>{const d=m.dataset.tooth%10-1;m.classList.contains("solid")?jh(_,d,!0):_.teeth[d].is_missing=!1}))}),V("undo").disabled=!er.length||!!Wt||!!we.value.trim(),V("back").disabled=!t.h.length,jr(),V("wrap").disabled=!e?.wait,V("qname").textContent=Gn[Rt-1]+" Q"+Rt;const l=g=>ha(t).map(g).join("");let c='<tr><th colspan="2">牙位 FDI</th>'+l(g=>'<th colspan="3" class="'+(g.tooth===i?"current":"")+'" data-i="'+g.tooth%10+'">'+g.tooth+(g.is_missing?" 缺牙":"")+"</th>")+"</tr>";for(let g of[0,1]){c+='<tr><th rowspan="4">'+en[g]+"</th><th>位點</th>"+l(()=>jn(Rt,g).map(_=>"<th>"+hn[g?2-_:_]+"</th>").join(""))+"</tr>";for(let _ of["pd","al","bop"])c+="<tr><th>"+_.toUpperCase()+"</th>"+l(m=>m.is_missing?'<td colspan="3">×</td>':jn(Rt,g).map(d=>[qt(m,g)[d],d]).map(([d,M])=>'<td class="'+(m===e?.t&&!e.wait&&g===e.j&&M===e.p?"cursor":"")+'"><button class="'+(_==="bop"&&d.bop?"red":d[_]!=null?"filled":"")+(_!=="bop"&&qn(qt(m,g),M)?' odd" title="請再確認：'+qn(qt(m,g),M):"")+'" data-edit="'+[m.tooth%10-1,g,M,+(_==="bop")].join()+'">'+(_==="bop"?d.bop?"●":d.bop===!1?"−":"○":d[_]??"–")+"</button></td>").join(""))+"</tr>"}for(let g of rn)c+='<tr><th colspan="2">'+Wx(t,g)+"</th>"+l(_=>'<td colspan="3"><button data-i="'+_.tooth%10+'"'+Xx(_,g)+"</button></td>")+"</tr>";const h=V("grid"),u=h.scrollLeft;h.innerHTML="<table>"+c+"</table>";const f=h.querySelector("td.cursor");if(f&&(Mt||!u||h.dataset.q!==String(Rt))){const g=f.getBoundingClientRect().left-h.getBoundingClientRect().left+h.scrollLeft;h.scrollLeft=g-h.clientWidth/2}else h.scrollLeft=u;h.dataset.q=String(Rt),V("grid").querySelectorAll("[data-i]").forEach(g=>g.onclick=()=>Ve()&&ll(t.teeth[g.dataset.i-1])),V("grid").querySelectorAll("[data-edit]").forEach(g=>g.onclick=()=>Ve()&&Jx(...g.dataset.edit.split(",").map(Number))),V("qname").textContent+=Mt?" · 未寫入":t.unchecked?" · 未核對":"",$l();let p=t.phase===0?[Rt+"4、"+Rt+"8缺牙","三四 三四 五六","三四出血"]:t.phase===3?[Rt+"7動搖度二",Rt+"6根叉一"]:["三四 三四 五六","三四出血","重來"];V("quick").innerHTML=p.map(g=>"<button>"+g+"</button>").join("");for(let g of V("quick").children)g.onclick=()=>{Wt||qe(we.value+" "+g.textContent)}}function Ch(){const n=Mt?.spans.at(-1);if(!n)return"";const{n:t,j:e,p:i}=n,s=qt(Mt.s.teeth[t%10-1],e),r=s[i],a=Mt.maybeTooth.find(o=>o.n===t&&o.j===e&&o.p===i);return'<div class="got'+(qn(s,i)||a?" odd":"")+'"><small>剛收到 '+t+" "+en[e]+hn[e?2-i:i]+"</small><b>"+r.pd+"/"+r.al+(r.bop?'<i class="red">●</i>':"")+"</b>"+(a?"<small>也可能是 "+a.tooth+" 號牙</small>":"")+"</div>"}function qe(n){Wt&&we.value===n.trim()||(we.value=n.trim(),ui())}function ui(){if(V("mic").setAttribute("aria-label",Wt?"停止報數":"開始語音"),V("pendingHint")?.remove(),Qe.replaceChildren(),ue=null,Mt=null,cs=!1,Xl(),!we.value.trim()){Wt||di(!1),un();return}const n=(i,s="")=>{s&&s!=="aside"&&!/缺牙，請確認本組屬於|^本面尚差/.test(i)&&(cs=!0),Qe.append(Object.assign(document.createElement("div"),{textContent:i,className:s}))};try{if(Mt=ue=lo(xe(),we.value),Ph(),n(ue.log.join("　")),ue.s.h.length>xe().h.length){const i=ee(ue.s);n("本批新增 "+(ue.s.h.length-xe().h.length)+" 點 · "+(i?i.wait?en[0]+"完成":"下一點 "+i.t.tooth+" "+en[i.j]+hn[i.j?2-i.p:i.p]:"本象限完成")),i&&!i.wait&&i.p&&n("本面尚差 "+(3-i.p)+" 組，請確認有無漏報。","warn")}ue.warn.forEach(i=>n(i,"warn"));for(const{n:i,j:s,p:r}of ue.spans){const a=qt(ue.s.teeth[i%10-1],s),o=a[r],l=qn(a,r);l&&n("請再確認 "+i+" "+en[s]+hn[s?2-r:r]+" "+o.pd+"/"+o.al+"："+l+"。沒錯就直接寫入。","warn")}ue.spans.some(({offset:i})=>/^1[0-9]/.test(ue.marked.slice(i,i+2)))&&n("請核對分組，兩位數請用 10/11 或「十、十一」。","warn")}catch(i){Mt=i.prefix||null,Ph(),cs=!0,!Wt&&Mt?.asks.length?Qe.append(tx(Mt,s=>{Pi.clear(),qe(s)})):n(Wt&&(Mt?.tail?.length===1||Mt?.asks.length&&!sd())?"等待下一碼…":i.message,"warn")}if(Mt&&!Mt.asks.length)for(const{n:i,j:s,p:r,tooth:a,text:o}of Mt.maybeTooth){if(n(i+" "+en[s]+hn[s?2-r:r]+" 先記成深度，也可能是 "+a+" 號牙。沒錯就直接寫入。","warn"),Wt)continue;const l=document.createElement("button");l.className="swap",l.textContent="改成 "+a+" 號牙",l.onclick=()=>{Pi.clear(),qe(o),ql()},Qe.append(l)}Mt?.aside.length&&n("放旁邊沒有記錄："+Mt.aside.map(i=>"「"+i+"」").join("、"),"aside"),un(),!Wt&&ue&&us.size&&n("語音曾修訂已完成的牙面，請先核對橘框。","warn"),!Wt&&Mt?.broken.length&&n("橘框旁有聽不懂的話，可能少了一組，請先核對。","warn"),!Wt&&Mt&&Xn.size&&n("橘框內有一碼拖得較長，可能是重複的數字少聽到一次。漏碼會讓後面的牙位一起錯開，請先核對。","warn");let t=document.createElement("div");if(t.className="row",Qe.append(t),ue?.log.length){let i=document.createElement("button");if(i.className="solid",i.textContent="確認寫入",i.disabled=!!Wt,i.onclick=()=>jl(),t.append(i),ee(ue.s)?.wait&&!Wt){const s=document.createElement("button");s.textContent="接續繞回",s.onclick=()=>qe(we.value+" 繞回 "),t.append(s)}}let e=document.createElement("button");e.textContent="取消",e.disabled=!!Wt,e.onclick=fi,t.append(e),Qe.scrollTop=Qe.scrollHeight}we.oninput=ui;we.onkeydown=n=>{n.key==="Enter"&&!n.isComposing&&ui()};V("send").onclick=ui;V("undo").onclick=()=>{if(Ve()){let n=er.pop();if(!n)return;Rt=n.q,oe[Rt-1]=n.s,n.all&&(oe=n.all),fi(),un()}};V("wrap").onclick=()=>{Ve()&&qe("繞回")};V("back").onclick=()=>{Ve()&&qe("上一顆")};V("sample").onclick=()=>{if(!Ve())return;if(!ke(xe()).length){Oe("<h2>本象限全數缺牙</h2>請切換象限。");return}let n=xe(),t="三四 三四 五六",e="四五 三四 三三";!n.phase&&!n.teeth.some(i=>i.is_missing)?qe(Rt+"4、"+Rt+"8缺牙 "+t+"出血"):ee(n)?ee(n).wait?qe("繞回 "+e):qe(Array.from({length:ke(n).length*(n.phase===2?6:3)-n.h.length},(i,s)=>(n.phase===2?e:t).split(" ")[s%3]).join(" ")):qe((ke(n).at(-1)?.tooth??Rt+"7")+"動搖度二")};let io;function Xl(){clearInterval(io),io=null}function jl(n=!1){if(Wt||!ue||io)return;if(!ue.log.length)return fi(),Ne("剛才沒有要記錄的內容");if(/其[餘余]未出血/.test(ue.source)&&hs()){const e=()=>{if(hs())return Ne("出血會晚幾秒出現，"+hs()+" 秒後自動寫入");Xl(),jl(n)};return io=setInterval(e,250),e()}const t=ee(xe())&&!ee(ue.s);n&&(ue.s.unchecked=!0),ir=null,nr(ue.s),Ce("saved"),t&&Yu(Gn[Rt-1]+"已寫入。")}function Yu(n){const t=mo(oe,Rt);Ne(n+(t?"再按一下，從"+Gn[t-1]+"開始":oe.some(e=>go(e).length)?"全口都量完了，請在表格點有出血的位置，再按「其餘未出血」":"全口都量完了"))}const Qx=1e4;let so={},js;function Ph(){const n=Mt?.s.h.length??0;n>xe().h.length&&so[Rt]?.count!==n&&(so[Rt]={count:n,at:performance.now()})}const hs=()=>so[Rt]?Math.max(0,Math.ceil((so[Rt].at+Qx-performance.now())/1e3)):0;function Xr(){clearInterval(js),js=null}function jr(){const n=go(xe()).length,t=!!Wt||!!we.value.trim();(t||!n)&&Xr(),V("rest").disabled=t||!n,V("rest").textContent=js?"等 "+hs()+" 秒再補，點一下取消":n?"其餘 "+n+" 點未出血":"其餘未出血"}function Dh(){const n=structuredClone(xe()),t=dx(n),e=Gn[Rt-1];if(!t)return;nr(n),Ce("saved"),ir=null;const i=e+"其餘 "+t+" 點記為未出血，可按復原。";if(V("restDone").textContent=i,!ee(n)&&mo(oe,Rt))return Yu(i);ee(n)||(Rt=ux(oe,Rt)??Rt),un(),Ne(i)}V("rest").onclick=()=>{if(js)return Xr(),jr();if(!Ve())return;if(tr(),!hs())return Dh();const n=Rt;js=setInterval(()=>{if(Rt!==n)Xr();else if(!hs())return Xr(),Dh();jr()},250),jr()};const $e=V("asr"),Zu=document.querySelector(".privacy"),tv=Zu.textContent;location.protocol==="file:"&&($e.options[1].disabled=!0);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").catch(()=>{});function Ku(n){V("voice").classList.toggle("live",n),V("mic").setAttribute("aria-label",n?"停止報數":"開始語音");const t=matchMedia("(max-width:930px)").matches;!t&&!n||requestAnimationFrame(()=>{if(V("voice").classList.contains("live")!==n)return;const e=[V("target"),V("mic")].every(i=>{const{top:s,bottom:r}=i.getBoundingClientRect();return s>=0&&r<=innerHeight});!t&&e||document.querySelector(t&&n?".panels":".right").scrollIntoView({block:"start"})})}function xo(){const n=$e.value==="local";Zu.textContent=n?"只唸 0–9 單碼，口令與兩位數請手填 · 限模擬資料":tv,V("speak").textContent=n&&!fo.local.ready()?"點麥克風載入離線包（約 50 MB）":"點擊麥克風開始報數"}try{location.protocol!=="file:"&&localStorage.getItem("perio.engine")==="local"&&($e.value="local",xo())}catch{}document.documentElement.hasAttribute("data-local-only")&&($e.options[0].disabled=!0,$e.value="local",xo());$e.onchange=()=>{try{localStorage.setItem("perio.engine",$e.value)}catch{}xo()};let ro=!0,cl=!1;try{ro=localStorage.getItem("perio.practice")!=="off"}catch{}for(const n of["三四五五二二","五五三四一一"])V("readingText").append(Object.assign(document.createElement("span"),{textContent:n}));function di(n){const t=V("mic").getBoundingClientRect().top;cl=n,V("reading").hidden=!ro||!cl,V("readingOn").hidden=ro,scrollBy(0,V("mic").getBoundingClientRect().top-t)}function Ju(n){ro=n;try{localStorage.setItem("perio.practice",n?"on":"off")}catch{}di(n||cl)}V("readingOff").onclick=()=>Ju(!1);V("readingOn").onclick=()=>Ju(!0);di(!1);function ev(n,t){if(!Mt)return;const e=Xn.size,i=Mt.source.length-n.length;for(const s of t){const r=Mt.spans.find(({offset:a})=>i+s>=a&&i+s<a+2);r&&Xn.add(r.n+"-"+r.j)}Xn.size!==e&&$l()}const Ne=n=>V("speak").textContent=n;let is=new Set,hl=[],Qu=0,ul;function td(){gl.clear(),is=new Set(Fu(Mt)),Ku(!0),ul=navigator.wakeLock?.request("screen").catch(()=>{})}function ed(){hl.forEach(clearTimeout),kl(),Wt=null,Qu=performance.now(),$e.disabled=we.disabled=V("mic").disabled=!1,Ku(!1),V("status").textContent="● 待命中",ul?.then(n=>n?.release()),ul=null}const nv=300;function nd(){hl.forEach(clearTimeout),hl=[nv,Gr.unsaid,Gr.odd,Gr.short].map(n=>setTimeout(()=>{if(!Wt)return;const t=[...new Set(Fu(Mt))].filter(i=>!is.has(i));t.forEach(i=>is.add(i)),t.length&&Ce("face",t.length);const e=ax(Mt,n);e&&(is.has(e.id)||(is.add(e.id),Ce(e.tone),ui()),V("suspect").textContent=e.text)},n))}function ql(){Qe.childElementCount&&(document.querySelector(".right").classList.add("spoken"),requestAnimationFrame(()=>Qe.scrollIntoView({block:Mt?.asks.length?"start":"nearest"})))}function dl(n){const t=V("broken");if(t.hidden=!n,t.replaceChildren(),!n)return;const e=Mt?.spans.at(-1),i=Mt&&ee(Mt.s);for(const[s,r]of[["b","語音中斷："+n],["span",(e?"最後收到 "+e.n+" "+en[e.j]+"第 "+(e.p+1)+" 組。":"這次還沒有收到數字。")+(i&&!i.wait?"請從 "+i.t.tooth+" "+en[i.j]+hn[i.j?2-i.p:i.p]+"繼續。":"")]])t.append(Object.assign(document.createElement(s),{textContent:r}))}async function iv(n){const t=V("mic");t.disabled=$e.disabled=!0,Ne("正在載入中文模型…");try{await n.load(),Ne("離線模型就緒，再點一次開始報數"),Ce("saved")}catch{di(!1),Ne("模型載入失敗，請確認網路與裝置空間"),Ce("count")}finally{$e.disabled=t.disabled=!1}}async function id(){const n=fo[$e.value],t=V("mic");if(t.disabled)return;if(tr(),dl(),!n.available()){Ne("瀏覽器不支援語音，請使用文字或範例"),Ce("count");return}if(di(!0),!n.ready())return iv(n);const e=we.value;if(!e.trim()){const c=hx(oe,Rt,{picked:ir,digitsOnly:n.digitsOnly});c!==Rt&&(Rt=c,fi(),di(!0))}const i=fx(xe(),e,ue),s=i?e+" 繞回":e;let r="",a=!1,o=!1;$e.disabled=we.disabled=t.disabled=!0,Wt={stop:()=>a=!0},Wl(),qe(s),ui(),Ne("正在啟動麥克風…");function l(c,h){o||(o=!0,ed(),r||(we.value=e),ui(),h?(dl(c),Ce("alarm")):Ce(zu({said:r,draft:ue,doubt:cs})),h||ql(),Ne(c||(r?n.digitsOnly?"請逐點核對離線辨識結果":"請核對後寫入":"沒有收到語音，請重試或改用文字。")))}try{const c=await n.start({text(h,u){const f=r!==h.trim();r=h.trim(),i&&(h=h.replace(xd,"")),qe(s+" "+h),u.length&&ev(h,u),f&&nd()},ended:h=>l(h),broken:h=>l(h,!0),paused(h){h||Ce("lost"),!r&&/Android/i.test(navigator.userAgent)&&kl(),V("status").textContent="● 接回中",Ne("語音停了一下，請等提示音再繼續");const u=Mt&&ee(Mt.s);u&&!u.wait&&(u.p||Mt.tail)&&Xn.add(u.t.tooth+"-"+u.j),$l()},resumed(){Ce("ready"),V("status").textContent="● 聆聽中",Ne("已接回，請繼續報數")},capture:$_});if(o)return;if(Wt={stop(){t.disabled=!0,Ne("正在處理剩餘語音…"),c.stop()}},a)return Wt.stop();t.disabled=!1,td(),V("status").textContent="● 聆聽中",Ne(n.digitsOnly?"離線報數中，再點一次停止":"再次點擊停止，核對後寫入"),Ce(cx(i))}catch{l("無法啟動語音，請確認麥克風權限",!0)}}V("mic").onclick=()=>Wt?Wt.stop():id();let oi=xx,Lh=-1e3,fl=!0;try{const n=JSON.parse(localStorage.getItem("perio.key"));n?.key&&(oi=n)}catch{}const pl=()=>V("handsfree").textContent="按鍵與提示音（"+al(oi)+"，聲音"+(Nu()?"關":"開")+"）";pl();function sv(){const n=performance.now();if(n-Lh<400)return;Lh=n;const t=_x({recording:!!Wt,typed:we.value,state:xe(),draft:ue,live:Mt,doubt:cs,digitsOnly:fo[$e.value].digitsOnly,more:mo(oe,Rt)});if(t==="stop")return Wt.stop();if(t==="start")return id();if(t==="confirm")return n-Qu<700||jl(!0);if(Ce("count"),t==="full")return Ne("全口都量完了");Ne("還有提醒要看，請核對後點確認寫入"),Qe.scrollIntoView({block:"center"})}addEventListener("pointerdown",()=>fl=!0,!0);addEventListener("keydown",n=>{if(n.key==="Tab"&&(fl=!1),!Vu(oi,n)||V("patient").open)return;const t=document.activeElement;if(!(t?.matches("input:not([type=checkbox])")&&/^(.|Enter)$/.test(n.key))&&!(!fl&&t?.matches("button,a,select,input"))&&!(Ee.open&&!V("redo"))&&(n.preventDefault(),n.stopPropagation(),ml=!0,!n.repeat)){if(Ee.open)return V("redo").disabled||V("redo").click();sv()}},!0);let ml=!1;addEventListener("keyup",n=>{ml&&Vu(oi,n)&&n.preventDefault(),ml=!1},!0);V("handsfree").onclick=()=>{if(Wt)return;Oe('<h2>按鍵與提示音</h2><p>一個鍵就能報完一個象限：按一下開始，再按一下停止。外側報完再按，會直接從內側開始。整個象限報完且沒有提醒時，再按一下就寫入，並標成「未核對」，有空時到「紀錄管理」看過。之後再按一下，會換到下一個象限開始。能當鍵盤用的腳踏板也可以。</p><div class="row"><b id="keyNow"></b><button id="learn">換一個鍵</button></div><p id="learnNote" role="status"></p><label><input type="checkbox" id="soundOn" /> 播放提示音</label><p>關掉後，語音中斷時還是會出聲。</p><div id="tones"></div>');const n=()=>V("keyNow").textContent="目前是 "+al(oi);n(),V("learn").onclick=()=>{V("learnNote").textContent="請踩踏板，或按一下要用的鍵";const t=i=>{if(!Ee.open||!V("learn")||i.key==="Escape")return e();if(Hu(i)){i.preventDefault(),i.stopPropagation(),addEventListener("keyup",s=>s.preventDefault(),{capture:!0,once:!0}),oi={key:i.key||i.code,code:i.code||""};try{localStorage.setItem("perio.key",JSON.stringify(oi))}catch{}e(),n(),pl(),V("learnNote").textContent="已改成 "+al(oi)}},e=()=>{removeEventListener("keydown",t,!0),V("learnNote")&&(V("learnNote").textContent="")};addEventListener("keydown",t,!0)},V("soundOn").checked=!Nu(),V("soundOn").onchange=()=>{rx(!V("soundOn").checked),pl()};for(const[t,{name:e}]of Object.entries(Hl)){const i=document.createElement("button");i.textContent="▷ "+e,i.onclick=()=>Ce(t,1,!0),V("tones").append(i)}};V("scales").onclick=()=>{Ve()&&$x(Oe,oe,n=>{er.push({q:Rt,s:xe(),all:oe}),oe=n,Ee.close(),fi()})};V("restNormal").onclick=()=>{Ve()&&Yx(Oe,xe(),n=>{Ee.close(),nr(n)})};V("export").onclick=()=>{if(Ve()){Oe("<h2>匯出全口 JSON</h2>"+$h(oe)+'<div id="unchecked"></div><p class="auditNote">標準版照 SOP 的格式，不含出血紀錄和分級標準。'+Hd(oe).join("")+'要保留請用完整版。</p><button id="std">SOP v3.0 標準版</button><button class="solid" id="full">含 BOP 完整版</button>'),Yl();for(let n of["std","full"])V(n).onclick=()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n==="std"?kd(oe):Ns(oe),null,2)],{type:"application/json"})),t.download=($n==="sample"?"PerioVoice-sample-":"PerioVoice-")+n+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),Ee.close()}}};V("help").onclick=()=>Oe("<h2>操作指南 · SOP v3.0</h2><p>確認寫入後，按「患者展示」以唯讀方式查看已量測的牙面。每顆牙先顯示探診深度最深的已測點，點其他格即可切換。選「牙根透視」看牙根，點同一按鈕可回正。點雲由牙面等高線上的點組成。象限判讀表顯示 PD 數字、獨立 BOP 與 AL 藍線。AL 向下遞增，缺測處斷線。可左右滑動並切換內外側，PD 門檻同步調整全口展開的 PD 彩點及判讀表，僅供視覺提示。M、FI 是單牙級別，紀錄表的「分級標準」寫出每一級的意思，也可以換標準。沒檢查的動搖度和根叉是「未記」，0 代表檢查過而且正常，都檢查完可按「分級其餘正常」一次補上。全口展開依 FDI 排列上下顎，報數時放大最近一顆。全站的牙位都像面對患者，左邊是患者的右側。報數順序由綠框的移動表示，畫面不會跟著改排列。只有即時草稿的小卡照報的順序排，方便和聽到的話對照。橘色虛框是少見的數值，請再確認一次，不會擋下寫入。<br/>「試看逐牙報數」模擬逐點即時更新。停止後點草稿上的牙位可回放與重錄，錄音在確認、取消或重整時清除。回放依辨識回傳時間粗估。若漏碼，請核對重錄取代的碼數，避免後面錯位。</p><p>線框、X 光感、分層可切換 PD／AL，以毫米區間著色，僅為量測分布示意。紅圈表示出血，× 表示缺牙。點牙位核對數值。</p><p>瀏覽器語音可能送至雲端。離線數字模式首次需連線載入約 50 MB，僅支援逐碼念 0–9，請分外側、內側錄音。口令及 10 以上數值請手填。若瀏覽器清除快取，需重新連線載入。</p><p>連按「範例演示」和「確認寫入」，逐步體驗缺牙、外側、繞回、內側與補註。每次只處理目前象限。</p><p>先說「一四、一八缺牙」。每點先 PD 後 AL，每面三組。可分批說「三四 三四 五六」。10–19 請說「十、十一」或打 10/11。阿拉伯數字連寫預設逐碼拆解，務必核對。</p><p>外側由門牙向後，完成後說「繞回」。內側反向回門牙。「重來」或「上一顆」清除最近一面，未滿三點則重填當面。可按復原。</p><p>麥克風也可以用空白鍵或能當鍵盤用的腳踏板控制，按「按鍵與提示音」可換鍵、試聽或關掉提示音。外側報完再按麥克風，會直接從內側開始。象限寫入後會留在原處，再按一下才換到下一個。用按鍵寫入的象限會標「未核對」，可在「紀錄管理」按「已核對」。出血只要點有出血的位點，再按「其餘未出血」補完已量的位點。</p><p>「三四出血」或「一六外側近心出血」。外側也可以說頰側、唇側或 buccal，內側也可以說顎側、舌側、palatal 或 lingual，出血也可以說 BOP，沒出血可以說「未出血」。新的一批先說「出血」，會記在前一批最後一點。報完一面可以說「遠心出血」或「都出血」。「不對」後面接新的數字，等於重報最近一面。閒話會放旁邊，不記錄。若數字剛好是目前象限的牙號，例如 Q1 的「一六出血」，會先問是牙號還是深度。Q3 的「三四出血」這種常見深度直接記，如果 34 已經量過，又是一面的第一點或一批的第一句，會標橘框，按一下可以改成 34 號牙。打 1/6出血 則直接記為深度。表格 BOP 點一下記成 ● 出血，再點一下回到 ○ 未記。− 是未出血，之後才流血的話點一下就改成 ●。「其餘未出血」只補已量過的位點，最後一面量完未滿 10 秒會先等滿。點牙齒可改分級。例「一七動搖度二」「一六根叉一」。FI 暫開放大臼齒與 14、24。</p><p>Chrome / Edge 語音服務依裝置而異，請勿使用真實病患資料。</p>");const sd=()=>!!Mt?.asks.length&&(!Wt||is.has(Bu(Mt).id));function $l(){const n=Mt?.spans||[],t=[...new Set(n.map(o=>o.n+"-"+o.j))];V("stream").hidden=!Mt,V("faces").replaceChildren();const e=Wt&&Mt?.aside.at(-1);if(V("setAside").hidden=!e,V("setAside").textContent=e?"沒有記錄：「"+e+"」":"",!Mt)return;const i=ee(Mt.s),s=n.at(-1),r=s&&s.p!==2;V("streamLabel").textContent="即時草稿 · "+t.length+" 面 · "+(Wt?"辨識中":"點牙位核對"),V("suspect").textContent=Mt.tail?"核對 "+(s?.n??i?.t.tooth??"")+" 附近":r?"尚差 "+(2-s.p)+" 組":Mt.warn.length?"請看下方提醒":"PD / AL",sd()&&(V("suspect").textContent=Ou(Mt.asks[0])+(Wt?"停止後":"")+"待確認"),Wt&&s&&Y_(t.filter(o=>!gl.has(o)||o===t.at(-1))),Wt&&t.forEach(o=>gl.add(o));let a=!1;for(const o of t){const[l,c]=o.split("-").map(Number),h=document.createElement("button"),u=qt(Mt.s.teeth[l%10-1],c),f=u.map(_=>_.pd+"/"+_.al).join(" ");Wt&&u.every(_=>_.pd!=null)&&(Pi.has(o)&&Pi.get(o)!==f&&us.add(o),Pi.set(o,f));const p=Xn.has(o)||Mt.broken.includes(o);(us.has(o)||p)&&(h.className="revised",V("suspect").textContent=p?"可能漏碼，請核對橘框":"辨識有變動，請核對橘框"),u.some((_,m)=>qn(u,m))&&(h.classList.add("revised"),a=!0);const g=Mt.maybeTooth.find(_=>_.n===l&&_.j===c);g&&h.classList.add("revised"),h.innerHTML="<b>"+l+" "+en[c]+"</b><small>"+(c?"遠 → 近":"近 → 遠")+"</small><span>"+u.map(_=>_.pd==null?"·":_.pd+"/"+_.al+(_.bop?"●":"")).join("　")+"</span>"+(g?"<small>也可能是 "+g.tooth+" 號牙</small>":""),h.dataset.tooth=l,h.disabled=!!Wt,h.onclick=()=>rd(l,c),V("faces").append(h)}a&&!Mt.tail&&!Mt.asks.length&&!us.size&&!Xn.size&&(V("suspect").textContent="數值少見，請再確認橘框"),V("faces").scrollLeft=V("faces").scrollWidth}let gl=new Set,us=new Set,Xn=new Set,Pi=new Map;function rd(n,t){const e=Mt.spans.filter(u=>u.n===n&&u.j===t);if(!e.length||e[0].p!==0)return Oe("<h2>跨批次位點</h2>請核對原文，確認後點表格修正。");const i=e[0].offset,s=e.length*2+(e.at(-1).offset+2===Mt.source.length-1&&/^[0-9]$/.test(Mt.tail)?1:0),r=qt(Mt.s.teeth[n%10-1],t).map(u=>u.pd==null?"–":u.pd+"/"+u.al).join("　");Oe("<h2>"+n+" "+en[t]+" · 單面核對</h2><p>目前 "+r+'</p><div id="clip"></div><p>若漏碼，請先選這一面實際收到幾碼。剩下的數值會重新配對，請逐顆核對。</p><label>取代 <select id="consume">'+[1,2,3,4,5,6,7,8].map(u=>"<option "+(u===s?"selected":"")+">"+u+"</option>").join("")+'</select> 碼</label> <small id="range"></small><input id="fix" placeholder="重新報三組，例如 34 34 56" aria-label="重填數值"><div class="row"><button id="redo">重錄這一面</button><button id="replace" class="solid">更新草稿</button></div><div id="issue" class="warn"></div>');const a=K_(n+"-"+t);a&&(V("clip").textContent="約略片段 · 依辨識時間定位",V("clip").append(a)),V("consume").onchange=()=>{V("range").textContent="從 "+Mt.source.slice(i,i+ +V("consume").value)+" 開始取代"},V("consume").onchange(),V("replace").onclick=()=>{try{const u=Bd(Mt,n,t,V("fix").value,+V("consume").value);us.delete(n+"-"+t),Xn.delete(n+"-"+t),Pi.delete(n+"-"+t),Ee.close(),qe(u)}catch(u){V("issue").textContent=u.message}};let o,l,c=!1;function h(u){o=null,!c&&(V("redo").disabled=!1,V("redo").textContent="重錄這一面",V("replace").disabled=!1,V("fix").disabled=!1,u&&(V("issue").textContent=u))}Ee.onclose=()=>{c=!0,o?.stop(),a?.pause(),Ee.onclose=null},V("redo").onclick=async()=>{if(o){o.stop();return}a?.pause(),V("issue").textContent="",l=!1,V("redo").textContent="停止",V("replace").disabled=!0,V("fix").disabled=!0;const u=(p,g=[])=>{c||(V("fix").value=p,V("issue").textContent=g.length?"有一碼拖得較長，可能是重複的數字少聽到一次，請核對。":"")};tr();const f=fo[$e.value];try{if(V("redo").disabled=!0,!f.available())throw Error();if(f.ready()||await f.load(),c)return;const p=await f.start({text:u,ended:h,broken(g){c||Ce("alarm"),l=!0,h("語音中斷："+g)},paused(g){g||Ce("lost"),c||(V("issue").textContent="語音停了一下，請等提示音")},resumed(){Ce("ready"),c||(V("issue").textContent="已接回，請繼續")}});if(l)return;if(o=p,c)return o.stop();V("redo").disabled=!1,Ce("ready")}catch{c||(V("redo").disabled=!1),h("無法啟動重錄，請手動修正")}}}V("simulate").onclick=()=>{if(!Ve())return;const n=ee(xe());if(!n||n.wait){Oe("<h2>請先繞回或切換象限</h2>");return}let t=["三四","三四","五六出血","二三","三三","四五","六七","二三","三四"].slice(0,ke(xe()).length*(n.j?6:3)-xe().h.length),e=0;const i=()=>{clearInterval(s),ed(),xo(),ui(),Ce(zu({said:!0,draft:ue,doubt:cs})),ql()};tr(),di(!1),Wt={stop:i},Wl(),td(),$e.disabled=we.disabled=!0,V("status").textContent="示範中",Ne("模擬報數 · 點麥克風停止");const s=setInterval(()=>{qe(t.slice(0,++e).join(" ")),nd(),e===t.length&&i()},650)};const $n=location.pathname.split("/").pop().split(".")[0];$n==="sample"&&(oe=Kd(),document.querySelector("h1").textContent="模擬測資",V("testLink").textContent="新紀錄",V("testLink").href="./",Qd());location.protocol==="file:"&&(V("testLink").hidden=!0);const Is="perio.tab.v1."+location.pathname;let qr=$n!=="sample"&&$n!=="patient"&&location.protocol!=="file:",ds="",Ih;function rv(){if(!qr)return;const n=Ns(oe),e=JSON.stringify(n)===JSON.stringify(Ns(Vl()))?"":JSON.stringify({data:n,q:Rt,wrapped:oe.map(i=>i.phase===2),unchecked:oe.map(i=>!!i.unchecked)});if(ds!==e)try{e?sessionStorage.setItem(Is,e):sessionStorage.removeItem(Is),ds=e,V("saved").textContent=e?"已確認資料暫存於本分頁":"本分頁暫存 · 限模擬資料"}catch{try{sessionStorage.removeItem(Is)}catch{}ds="",V("saved").textContent="暫存失敗，請匯出備份"}}function ov(){V("unchecked").replaceChildren(...px(oe).map(n=>{const t=document.createElement("div"),e=document.createElement("button"),i=document.createElement("button");return t.className="row warn",e.textContent="去看",e.dataset.jump=n.q,i.textContent="已核對",i.onclick=()=>{const s=Rt;Rt=n.q,nr({...structuredClone(xe()),unchecked:!1}),Rt=s,un(),Yl()},t.append(Gn[n.q-1]+"還沒核對",e,i),t}))}function Yl(){V("unchecked")&&ov(),Ee.querySelectorAll("[data-jump]").forEach(n=>n.onclick=()=>{Rt=ir=+n.dataset.jump,Ee.close(),un(),document.querySelector(".left").scrollIntoView({block:"start"})})}function od(n,t){oe=n,Rt=t,er=[],Ee.close(),fi()}function av(){Oe('<h2>匯入 PerioVoice JSON</h2><p>僅接受本工具的全口格式，檔案在裝置上讀取。請勿使用真實病患資料。</p><input id="recordFile" type="file" accept=".json,application/json"><div id="loadError" role="alert"></div><div id="candidate"></div>');const n=V("recordFile");n.onchange=async()=>{const t=n.files[0];if(V("candidate").replaceChildren(),V("loadError").textContent="",!!t)try{if(t.size>5e5)throw Error("檔案超過 500 KB。");const e=await t.text();if(!n.isConnected||n.files[0]!==t)return;const i=qh(JSON.parse(e),[],_o()),s=Sl(i);V("candidate").innerHTML="<p>已測 "+s.done+" / "+s.total+" 點，缺牙 "+s.missing+" 顆，BOP 已記 "+s.checked+" 點。</p>"+qx(i)+'<p>匯入會取代這份紀錄與復原歷史。標準版未包含 BOP，匯入後會顯示未記。外側剛完成時請重新下達繞回。</p><button class="solid" id="acceptFile">確認取代並匯入</button>';for(const r of i)r.unchecked=!mx(r);V("acceptFile").onclick=()=>od(i,i.find(r=>ee(r))?.q??1)}catch(e){n.isConnected&&n.files[0]===t&&(V("loadError").textContent=e instanceof SyntaxError?"無法解析 JSON，原紀錄未變更。":e.message)}}}function Uh(){Ve()&&(Oe("<h2>全口核對</h2>"+$h(oe)+'<div id="unchecked"></div><div class="fileActions"><button id="saveFile" class="solid">匯出備份</button><button id="importFile">匯入 JSON</button><button class="danger" id="resetChart">清空紀錄</button></div><p class="auditNote">只暫存已確認的資料。關閉分頁前請匯出完整版。共用裝置使用後請清空。</p>'),Yl(),V("saveFile").onclick=()=>V("export").click(),V("importFile").onclick=av,V("resetChart").onclick=()=>{Oe('<h2>清空本分頁的紀錄？</h2><p>所有象限、暫存與復原歷史將一併清除。需要保留請先匯出完整版。</p><button id="erase" class="danger">確認清空</button>'),V("erase").onclick=()=>od(Vl(),1)})}function lv(){if(!($n==="sample"||$n==="patient")&&(V("recordBar").hidden=!1,V("manage").onclick=Uh,V("toVoice").onclick=()=>document.querySelector(".right").scrollIntoView({block:"start"}),V("saved").textContent=qr?"本分頁暫存 · 限模擬資料":"僅此頁，請匯出備份",!!qr))try{if(ds=sessionStorage.getItem(Is)||"",!ds)return;const n=JSON.parse(ds),t=qh(n.data,n.wrapped,_o()),e=Sl(t);if(!Number.isInteger(n.q)||n.q<1||n.q>4)throw Error();t.forEach((i,s)=>i.unchecked=!!n.unchecked?.[s]),oe=t,Rt=n.q,V("saved").textContent="已復原本分頁的確認資料",Oe("<h2>本分頁有先前紀錄</h2><p>已復原 "+e.done+" / "+e.total+" 點，停在 Q"+Rt+'。未確認草稿與錄音不會復原。請核對後再繼續。</p><button id="resume" class="solid">繼續這份紀錄</button><button id="reviewOld">核對或清空</button>'),V("resume").onclick=()=>Ee.close(),V("reviewOld").onclick=Uh}catch{qr=!1;try{sessionStorage.removeItem(Is)}catch{}V("saved").textContent="暫存不可用，請匯出備份"}}lv();window.addEventListener("beforeunload",n=>{(Wt||we.value.trim())&&(n.preventDefault(),n.returnValue=!0)});const cv=location.hash.slice(1)||$n,_l=[...V("views").children];(_l.find(n=>n.dataset.view===cv)||_l.find(n=>n.dataset.view==="pano")).click();window.addEventListener("hashchange",()=>_l.find(n=>n.dataset.view===location.hash.slice(1))?.click());$n==="patient"&&Du(G_(),xn,!0);
