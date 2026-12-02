import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=c=>({e:c}),E=v=>v&&typeof v=='object';
const R=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
const Z=c=>String.fromCharCode(65+c);
const E0=Date.UTC(1899,11,30);
function N(v){if(v===null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return+v;const s=v.trim();if(!R.test(s))throw e('#VALUE!');return s.at(-1)=='%'?+s.slice(0,-1)/100:+s}
function T(v){return v===null?'':typeof v=='number'?''+ +v.toPrecision(15):typeof v=='string'?v:v?'TRUE':'FALSE'}
function B(v){if(v===null||typeof v=='boolean'||typeof v=='number')return!!v;const s=v.toLowerCase();if(s!='true'&&s!='false')throw e('#VALUE!');return s=='true'}
const y=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function K(a,b){const x=y(a),z=y(b);if(x!==z)return x<z?-1:1;if(x===0)return Math.sign(a-b);if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a-b}
function L(s){const t=[],x=/\s+|\d*\.?\d+|"(?:""|[^"])*"|[a-z$]+\d*|<=|>=|<>|[<>=&+\-*/^%(),:]/gyi;let m;while(m=x.exec(s)){const w=m[0];if(w<'!')continue;if(+w[0]>=0)t.push(['n',+w]);else if(w[0]=='"')t.push(['s',w.slice(1,-1).replace(/""/g,'"')]);else if(/[a-z$]/i.test(w[0])){const r=w.replace(/\$/g,'').toUpperCase();t.push(+r.slice(-1)>=0?['r',r]:['w',r])}else t.push([w])}return t}
const W=['<=<>=','&','+-','*/','^'];
let RF=[];
function P(s){RF=[];const T=L(s);let p=0;const k=()=>T[p],j=()=>T[p++];
function M(){const t=j();
if(t[0]=='n'||t[0]=='s')return[t[0],t[1]];
if(t[0]=='r'){RF.push(t[1]);if(k()&&k()[0]==':'){j();const u=j();RF.push(...G(t[1],u[1]));return['g',t[1],u[1]]}return['r',t[1]]}
if(t[0]=='w'){if(t[1]=='TRUE'||t[1]=='FALSE')return['b',t[1]=='TRUE'];
if(k()[0]=='('){j();const a=[];while(k()[0]!=')'){a.push(Q(1));if(k()[0]==',')j()}j();return['c',t[1],a]}
return['e','#NAME?']}
if(t[0]=='('){const q=Q(1);j();return q}
throw 0}
function U(){const t=k();if('+-'.includes(t[0])){j();return['u',t[0],U()]}let n=M();while(k()&&k()[0]=='%'){j();n=['p',n]}return n}
function Q(m){let l=U();for(;;){const t=k(),b=t?W.findIndex(g=>g.includes(t[0]))+1:0;if(!b||b<m)break;l=['o',j()[0],l,Q(b+1)]}return l}
const q=Q(1);if(p<T.length)throw 0;return q}
function S(r){return[r.charCodeAt(0)-65,+r.slice(1)]}
function G(a,b){const[x1,y1]=S(a),[x2,y2]=S(b),o=[];for(let r=Math.min(y1,y2);r<=Math.max(y1,y2);r++)for(let c=Math.min(x1,x2);c<=Math.max(x1,x2);c++)o.push(Z(c)+r);return o}
function TB(n){const a=S(n[1]),b=n[0]=='r'?a:S(n[2]);return[Math.abs(b[0]-a[0])+1,Math.abs(b[1]-a[1])+1,Math.min(a[0],b[0]),Math.min(a[1],b[1])]}
function RS(a){return a[0]=='r'?[a[1]]:a[0]=='g'?G(a[1],a[2]):null}
let cells=new Map(),memo=new Map();
function V(r){const c=cells.get(r)||{v:null};const v=c.k=='f'?C(r):c.v;if(E(v))throw v;return v}
function C(r){if(memo.has(r))return memo.get(r);const c=cells.get(r);let v;try{v=c.z?e('#CIRC!'):X(c.a)}catch(x){v=x}memo.set(r,v);return v}
function X(n){const k=n[0];
if('nsb'.includes(k))return n[1];
if(k=='e'||k=='g')throw e(k=='e'?n[1]:'#VALUE!');
if(k=='r')return V(n[1]);
if(k=='p')return N(X(n[1]))/100;
if(k=='u')return n[1]=='+'?X(n[2]):-N(X(n[2]));
if(k=='o')return H(n[1],X(n[2]),X(n[3]));
return F(n)}
const nl=(v,o)=>v??[0,'',false][y(o)];
function H(o,l,r){
if(o=='&')return T(l)+T(r);
if('+-*/^'.includes(o)){const a=N(l),b=N(r);let x;
if(o=='^'){if(a===0&&b===0)throw e('#NUM!');if(a===0&&b<0)throw e('#DIV/0!');x=a**b;if(x!=x)throw e('#NUM!')}
else{if(o=='/'&&b===0)throw e('#DIV/0!');x={'+':a+b,'-':a-b,'*':a*b,'/':a/b}[o]}
if(!isFinite(x))throw e('#NUM!');return x}
l=nl(l,r);r=nl(r,l);
const c=K(l,r);
return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
function lk(v,rs,t){let b=-1;for(let i=0;i<rs.length;i++){let c;try{c=V(rs[i])}catch{continue}if(c===null)continue;if(y(c)!=y(v))continue;const k=K(c,v);if(t==0){if(k==0)return i;continue}if(t==1?k<=0:k>=0)b=i;else break}return b}
function ac(A,a,b){if(A.length<a||b&&A.length>b)throw e('#VALUE!')}
function rr(a){if(!'rg'.includes(a[0]))throw e('#VALUE!')}
function ag(f,A){ac(A,1);let s=0,c=0,mn=1/0,mx=-1/0;const ad=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;if(!isFinite(s))throw e('#NUM!')};
for(const a of A){const rs=RS(a);if(rs){for(const r of rs){const v=V(r);if(typeof v=='number')ad(v)}}else ad(N(X(a)))}
if(f=='SUM')return s;if(f=='MIN')return c?mn:0;if(f=='MAX')return c?mx:0;if(!c)throw e('#DIV/0!');return s/c}
function ct(f,A){ac(A,1);let c=0;
for(const a of A){const rs=RS(a);if(rs){for(const r of rs){try{if(typeof V(r)=='number')c++}catch{}}}else{try{const v=X(a);if(typeof v=='string')N(v);if(v!==null)c++}catch{}}}
return c}
function fi(f,A){ac(A,2,3);const b=B(X(A[0]));return b?X(A[1]):A.length==3?X(A[2]):false}
function vl(f,A){ac(A,3,4);
const v=X(A[0]);if(v===null)throw e('#N/A');rr(A[1]);
const[w,h,mc,mr]=TB(A[1]);
const ci=Math.trunc(N(X(A[2])));
let ap=true;if(A.length==4)ap=B(X(A[3]));
if(ci<1)throw e('#VALUE!');if(ci>w)throw e('#REF!');
const ix=lk(v,G(Z(mc)+mr,Z(mc)+(mr+h-1)),ap?1:0);if(ix<0)throw e('#N/A');
return V(Z(mc+ci-1)+(mr+ix))}
function ix(f,A){ac(A,2,3);rr(A[0]);
const[w,h,mc,mr]=TB(A[0]);
let row=1,col=1;
if(A.length==2){const t=Math.trunc(N(X(A[1])));if(h==1&&w>1)col=t;else row=t}
else{row=Math.trunc(N(X(A[1])));col=Math.trunc(N(X(A[2])))}
if(row<1||col<1)throw e('#VALUE!');if(row>h||col>w)throw e('#REF!');
return V(Z(mc+col-1)+(mr+row-1))}
function mh(f,A){ac(A,2,3);
const v=X(A[0]);if(v===null)throw e('#N/A');rr(A[1]);
let t=1;if(A.length==3){const s=Math.trunc(N(X(A[2])));t=s>0?1:s<0?-1:0}
const[w,h]=TB(A[1]);
if(h>1&&w>1)throw e('#N/A');
const rs=RS(A[1]);
const ix=lk(v,rs,t);if(ix<0)throw e('#N/A');return ix+1}
function cc(f,A){ac(A,1);let o='';
for(const a of A){const rs=RS(a);if(rs){for(const r of rs)o+=T(V(r))}else o+=T(X(a))}
return o}
function lr(f,A){ac(A,1,2);
const t=T(X(A[0]));let n=1;
if(A.length==2)n=Math.trunc(N(X(A[1])));
if(n<0)throw e('#VALUE!');
return f=='LEFT'?t.slice(0,n):n==0?'':t.slice(-n)}
function dt(f,A){ac(A,3,3);
const yi=Math.trunc(N(X(A[0]))),mn=Math.trunc(N(X(A[1]))),dn=Math.trunc(N(X(A[2])));
if(yi<1900||yi>9999)throw e('#NUM!');
const s=Math.round((Date.UTC(yi,mn-1,dn)-E0)/864e5);
if(s<61||s>2958465)throw e('#NUM!');return s}
function ym(f,A){ac(A,1,1);
const s=Math.floor(N(X(A[0])));
if(s<61||s>2958465)throw e('#NUM!');
const d=new Date(E0+s*864e5);
return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
const FN={SUM:ag,AVERAGE:ag,MIN:ag,MAX:ag,COUNT:ct,IF:fi,VLOOKUP:vl,INDEX:ix,MATCH:mh,CONCAT:cc,LEFT:lr,RIGHT:lr,LEN:(f,A)=>{ac(A,1,1);return T(X(A[0])).length},DATE:dt,YEAR:ym,MONTH:ym,DAY:ym};
function F(n){const h=FN[n[1]];if(!h)throw e('#NAME?');return h(n[1],n[2])}
function cy(f){const s=new Set([f]),t=[...(cells.get(f).eg||[])];while(t.length){const x=t.pop();if(x==f)return true;if(s.has(x))continue;s.add(x);t.push(...(cells.get(x).eg||[]))}return false}
function fm(v){return v===null?'0':E(v)?v.e:typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE'}
for(let k=1;k<=10;k++){const id='i'+('00'+k).slice(-3);
const tx=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
cells.clear();memo.clear();
const od=[];
for(const ln of tx.split('\n')){if(!ln)continue;const[r,s]=ln.split('\t');
let c;
if(s[0]=='='){let a;try{a=P(s.slice(1))}catch{a=['e','#NAME?'];RF=[]}c={k:'f',a,z:false,rf:RF}}
else if(s[0]=="'")c={k:'t',v:s.slice(1)};
else if(s=='TRUE'||s=='FALSE')c={k:'b',v:s=='TRUE'};
else if(/^-?\d+(\.\d+)?$/.test(s))c={k:'n',v:+s};
else c={k:'t',v:s};
cells.set(r,c);if(c.k=='f')od.push(r)}
for(const f of od){const c=cells.get(f);c.eg=c.rf.filter(r=>cells.get(r)?.k=='f')}
for(const f of od)cells.get(f).z=cy(f);
let ou=od.map(f=>f+'\t'+fm(C(f))+'\n').join('');
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',ou)}
