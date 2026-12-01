import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const X=v=>E.includes(v);
const RC=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5;
const J=z=>new Date(z*864e5).toISOString().slice(0,10).split('-').map(Number);
const EP=D(1899,12,30);
const Z=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function tok(src){const o=[];let a=0;TR.lastIndex=0;while(a<src.length){TR.lastIndex=a;const m=TR.exec(src);if(!m)break;a=TR.lastIndex;o.push(m[1]!==undefined?['l',+m[1]]:m[2]!==undefined?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?['r',m[3].replaceAll('$','')]:m[4]!==undefined?['w',m[4].toUpperCase()]:['o',m[5]]);}return o;}
function evaluate(text){
const at=[];
for(const line of text.split('\n')){if(!line)continue;const p=line.split('\t'),c=p[0].charCodeAt(0)-64,r=+p[0].slice(1),s=p[1],f=s[0]=='=',a=f?tok(s.slice(1)):null,v=f?undefined:Z(s);at[r*32+c]=[p[0],c,r,f,a,v];}
const fs=at.filter(x=>x&&x[3]);
for(const f of fs){const o=new Set();for(const t of f[4]){if(t[0]!='r')continue;const q=t[1].split(':');let a=RC(q[0]),b=RC(q[1]||q[0]);if(a[0]>b[0]||a[0]==b[0]&&a[1]>b[1])[a,b]=[b,a];for(const g of fs)if(g[1]>=a[0]&&g[1]<=b[0]&&g[2]>=a[1]&&g[2]<=b[1])o.add(g);}f[6]=[...o];}
const cc=new Set();
for(const f of fs){const s=new Set([f]),t=[...f[6]];while(t.length){const x=t.pop();if(x===f){cc.add(f);break;}if(!s.has(x)){s.add(x);t.push(...x[6]);}}}
const Y=x=>Number.isFinite(x)?x:E[5];
const NT=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/;
const val=v=>Array.isArray(v)?v[0]=='r'?V(v[1],v[2]):E[1]:v;
let m;
const N=v=>(v=val(v),typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?v?1:0:(m=NT.exec(v.trim()))?m[2]=='%'?+m[1]/100:+m[1]:E[1]);
const U=v=>(v=val(v),typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15)));
const B=v=>(v=val(v),typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:(m=v.toUpperCase())=='TRUE'?true:m=='FALSE'?false:E[1]);
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const d=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const O=(a,b)=>{a??=d(b);b??=d(a);const x=R(a)-R(b);if(x)return x<0?-1:1;if(R(a)==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return+a<+b?-1:+a>+b?1:0;};
const V=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x[3])return x[5];if(cc.has(x))return E[6];return x[5]===undefined?x[5]=run(x[4])??0:x[5];};
const Q=v=>Array.isArray(v)?v[0]=='g'?v:['g',v[1],v[2],v[1],v[2]]:null;
const G=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const S=args=>{const o=[];for(const a of args){const q=Q(a);if(q){for(const v of G(q)){if(X(v))return v;typeof v=='number'&&o.push(v);}}else{const v=N(a);if(X(v))return v;o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||R(x)!=R(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const W=v=>X(v)?v:Math.trunc(v);
const WN=a=>W(N(a));
const C=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):E[1];
function s(a,l){const t=U(a[0]);if(X(t))return t;const n=a.length==2?WN(a[1]):1;if(X(n))return n;if(n<0)return E[1];return l?t.slice(0,n):n==0?'':t.slice(-n);}
function p(a,k){let n=N(a[0]);if(X(n))return n;n=Math.floor(n);return n<61||n>2958465?E[5]:J(n+EP)[k];}
const F={
SUM(a){const x=S(a);return X(x)?x:Y(x.reduce((s,v)=>s+v,0));},
AVERAGE(a){const x=S(a);return X(x)?x:x.length?Y(x.reduce((s,v)=>s+v,0)/x.length):E[0];},
MIN(a){const x=S(a);return X(x)?x:x.length?Math.min(...x):0;},
MAX(a){const x=S(a);return X(x)?x:x.length?Math.max(...x):0;},
COUNT(a){let n=0;for(const q of a){const r=Q(q);if(r){for(const v of G(r))n+=typeof v=='number';continue;}n+=typeof q=='number'||typeof q=='boolean'||(typeof q=='string'&&!X(N(q)));}return n;},
IF:C(a=>{const c=B(a[0]);return X(c)?c:c?a[1]:a.length==3?a[2]:false;},2,3),
VLOOKUP:C(a=>{const v=val(a[0]);if(X(v))return v;if(v===null)return E[4];const q=Q(a[1]);if(!q)return E[1];const c=WN(a[2]);if(X(c))return c;const ap=a.length==4?B(a[3]):true;if(X(ap))return ap;if(c<1)return E[1];if(c>q[3]-q[1]+1)return E[2];const k=L(v,G(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?E[4]:V(q[1]+c-1,q[2]+k);},3,4),
INDEX:C(a=>{const q=Q(a[0]);if(!q)return E[1];let r=WN(a[1]);if(X(r))return r;let c=1;if(a.length==3){c=WN(a[2]);if(X(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return E[1];return r>q[4]-q[2]+1||c>q[3]-q[1]+1?E[2]:V(q[1]+c-1,q[2]+r-1);},2,3),
MATCH:C(a=>{const v=val(a[0]);if(X(v))return v;if(v===null)return E[4];const q=Q(a[1]);if(!q)return E[1];let t=1;if(a.length==3){t=WN(a[2]);if(X(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return E[4];const k=L(v,G(q),t);return k<0?E[4]:k+1;},2,3),
CONCAT(a){let s='';for(const q of a){const r=Q(q);for(const v of r?G(r):[q]){const t=U(v);if(X(t))return t;s+=t;}}return s;},
LEFT:C(a=>s(a,1),1,2),RIGHT:C(a=>s(a,0),1,2),
LEN:C(a=>{const t=U(a[0]);return X(t)?t:t.length;},1,1),
DATE:C(a=>{const pp=a.map(WN);const x=pp.find(X);if(x)return x;if(pp[0]<1900||pp[0]>9999)return E[5];const mo=pp[0]*12+pp[1]-1,yy=Math.floor(mo/12),sv=D(yy,mo-yy*12+1,1)+pp[2]-1-EP;return sv<61||sv>2958465?E[5]:sv;},3,3),
YEAR:C(a=>p(a,0),1,1),MONTH:C(a=>p(a,1),1,1),DAY:C(a=>p(a,2),1,1)};
function bin(op,a,b){a=val(a);b=val(b);
if(op=='&'){const s=U(a);if(X(s))return s;const t=U(b);return X(t)?t:s+t;}
if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(X(a))return a;if(X(b))return b;const o=O(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(op=='/')return y==0?E[0]:Y(x/y);
if(op!='^')return Y(op=='+'?x+y:op=='-'?x-y:x*y);
if(x==0)return y==0?E[5]:y<0?E[0]:0;
const pw=Math.pow(x,y);return pw!=pw?E[5]:Y(pw);}
function run(t0){let T=t0,i=0;
const is=v=>T[i]&&T[i][0]=='o'&&T[i][1]==v;
function prim(){const t=T[i++];if(!t)throw 0;
if(t[0]=='l')return t[1];
if(t[0]=='r'){const q=t[1].split(':');if(q.length==1){const z=RC(q[0]);return['r',z[0],z[1]];}const a=RC(q[0]),b=RC(q[1]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
if(t[0]=='w'){if(is('(')){i++;const A=[];while(!is(')')){A.push(ex(0));if(is(','))i++;}if(!is(')'))throw 0;i++;const f=F[t[1]];return f?f(A):E[3];}if(t[1]=='TRUE'||t[1]=='FALSE')return t[1]=='TRUE';return E[3];}
if(t[0]=='o'&&t[1]=='('){const e=ex(0);if(!is(')'))throw 0;i++;return e;}
throw 0;}
function un(){if(is('-')||is('+')){const o=T[i++][1],v=un();if(o=='+')return val(v);const x=N(v);return X(x)?x:x==0?0:-x;}return prim();}
function pct(){let a=un();while(is('%')){i++;const x=N(a);a=X(x)?x:x/100;}return a;}
function ex(p){let a=pct();while(T[i]&&LV[T[i][1]]>p){const o=T[i++][1];a=bin(o,a,ex(LV[o]));}return a;}
const v=ex(0);if(i<T.length)throw 0;return val(v);}
const M=v=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v||0;
return at.filter(x=>x&&x[3]).map(x=>x[0]+'\t'+M(V(x[1],x[2]))+'\n').join('');}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of readdirSync(I).sort()){const o=evaluate(readFileSync(I+'/'+id+'/workbook.txt','utf8'));mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',o);}
