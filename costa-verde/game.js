(()=>{var du=0,vc=1,pu=2;var Kr=1,mu=2,ks=3,Pi=0,Qt=1,dn=2,Ji=0,Ii=1,En=2,_c=3,yc=4,gu=5;var Ki=100,xu=101,vu=102,_u=103,yu=104,Mu=200,bu=201,Su=202,wu=203,Mc=204,bc=205,Tu=206,Eu=207,Au=208,Ru=209,Cu=210,Pu=211,Iu=212,Lu=213,Du=214,Va=0,Wa=1,Xa=2,Ts=3,qa=4,Ya=5,Za=6,Ja=7,$r=0,Nu=1,Uu=2,Kn=0,Sc=1,wc=2,Tc=3,Ec=4,Ac=5,Rc=6,Cc=7;var Pc=300,$i=301,Hs=302,Ao=303,Ro=304,Ka=1e3,qn=1001,$a=1002,Jt=1003,zu=1004;var jr=1005;var un=1006,Co=1007;var Fn=1008;var pn=1009,Ic=1010,Lc=1011,Gs=1012,Po=1013,On=1014,An=1015,Bn=1016,Io=1017,Lo=1018,ji=1020,Dc=35902,Nc=35899,Uc=1021,zc=1022,kn=1023,hi=1026,di=1027,Do=1028,No=1029,Li=1030,Uo=1031;var zo=1033,Qr=33776,ea=33777,ta=33778,na=33779,Fo=35840,Oo=35841,Bo=35842,ko=35843,Ho=36196,Go=37492,Vo=37496,Wo=37488,Xo=37489,ia=37490,qo=37491,Yo=37808,Zo=37809,Jo=37810,Ko=37811,$o=37812,jo=37813,Qo=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,sa=36285,fl=36286;var fr=2300,ja=2301,Ha=2302,rc=2303,ac=2400,oc=2401,lc=2402;var Fu=3200;var ra=0,Ou=1,Hn="",Zt="srgb",dr="srgb-linear",pr="linear",_t="srgb";var Ga=7680;var Bu=519,ku=512,Hu=513,Gu=514,Fc=515,Vu=516,Wu=517,Oc=518,Bc=519,kc=35044;var Hc="300 es",bn=2e3,Es=2001;function Ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ad(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=mr("canvas");return i.style.display="block",i}var Ch={},As=null;function gr(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function qu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=qu(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=qu(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cr(...i){let e=i.join(" ");e in Ch||(Ch[e]=!0,Ye(...i))}function Yu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zu={[Va]:Va,[Xa]:Za,[qa]:qa,[Ts]:Ya,[Wa]:Wa,[Za]:Xa,[Ja]:Ja,[Ya]:Ts},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,xr=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Rd(i,e){return(i%e+e)%e}function Dl(i,e,t){return(1-t)*i+t*e}function Ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ku(i,e){if(e.constructor===Float32Array)return i;let t=dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $u(i,e){if(e.constructor===Float32Array)return i;let t=dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let d=n[s+0],f=n[s+1],c=n[s+2],h=n[s+3],p=r[a+0],m=r[a+1],o=r[a+2],y=r[a+3];if(h!==y||d!==p||f!==m||c!==o){let x=d*p+f*m+c*o+h*y;x<0&&(p=-p,m=-m,o=-o,y=-y,x=-x);let g=1-l;if(x<.9995){let v=Math.acos(x),M=Math.sin(v);g=Math.sin(g*v)/M,l=Math.sin(l*v)/M,d=d*g+p*l,f=f*g+m*l,c=c*g+o*l,h=h*g+y*l}else{d=d*g+p*l,f=f*g+m*l,c=c*g+o*l,h=h*g+y*l;let v=1/Math.sqrt(d*d+f*f+c*c+h*h);d*=v,f*=v,c*=v,h*=v}}e[t]=d,e[t+1]=f,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],d=n[s+1],f=n[s+2],c=n[s+3],h=r[a],p=r[a+1],m=r[a+2],o=r[a+3];return e[t]=l*o+c*h+d*m-f*p,e[t+1]=d*o+c*p+f*h-l*m,e[t+2]=f*o+c*m+l*p-d*h,e[t+3]=c*o-l*h-d*p-f*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,d=Math.sin,f=l(n/2),c=l(s/2),h=l(r/2),p=d(n/2),m=d(s/2),o=d(r/2);switch(a){case"XYZ":this._x=p*c*h+f*m*o,this._y=f*m*h-p*c*o,this._z=f*c*o+p*m*h,this._w=f*c*h-p*m*o;break;case"YXZ":this._x=p*c*h+f*m*o,this._y=f*m*h-p*c*o,this._z=f*c*o-p*m*h,this._w=f*c*h+p*m*o;break;case"ZXY":this._x=p*c*h-f*m*o,this._y=f*m*h+p*c*o,this._z=f*c*o+p*m*h,this._w=f*c*h-p*m*o;break;case"ZYX":this._x=p*c*h-f*m*o,this._y=f*m*h+p*c*o,this._z=f*c*o-p*m*h,this._w=f*c*h+p*m*o;break;case"YZX":this._x=p*c*h+f*m*o,this._y=f*m*h+p*c*o,this._z=f*c*o-p*m*h,this._w=f*c*h-p*m*o;break;case"XZY":this._x=p*c*h-f*m*o,this._y=f*m*h-p*c*o,this._z=f*c*o+p*m*h,this._w=f*c*h+p*m*o;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],d=t[9],f=t[2],c=t[6],h=t[10],p=n+l+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(c-d)*m,this._y=(r-f)*m,this._z=(a-s)*m}else if(n>l&&n>h){let m=2*Math.sqrt(1+n-l-h);this._w=(c-d)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+f)/m}else if(l>h){let m=2*Math.sqrt(1+l-n-h);this._w=(r-f)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(d+c)/m}else{let m=2*Math.sqrt(1+h-n-l);this._w=(a-s)/m,this._x=(r+f)/m,this._y=(d+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,d=t._y,f=t._z,c=t._w;return this._x=n*c+a*l+s*f-r*d,this._y=s*c+a*d+r*l-n*f,this._z=r*c+a*f+n*d-s*l,this._w=a*c-n*l-s*d-r*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let d=1-t;if(l<.9995){let f=Math.acos(l),c=Math.sin(f);d=Math.sin(d*f)/c,t=Math.sin(t*f)/c,this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+r*t,this._w=this._w*d+a*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+r*t,this._w=this._w*d+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,d=e.w,f=2*(a*s-l*n),c=2*(l*t-r*s),h=2*(r*n-a*t);return this.x=t+d*f+a*h-l*c,this.y=n+d*c+l*f-r*h,this.z=s+d*h+r*c-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,d=t.z;return this.x=s*d-r*l,this.y=r*a-n*d,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new V,Ph=new Sn,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,d,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,d,f)}set(e,t,n,s,r,a,l,d,f){let c=this.elements;return c[0]=e,c[1]=s,c[2]=l,c[3]=t,c[4]=r,c[5]=d,c[6]=n,c[7]=a,c[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],d=n[6],f=n[1],c=n[4],h=n[7],p=n[2],m=n[5],o=n[8],y=s[0],x=s[3],g=s[6],v=s[1],M=s[4],b=s[7],E=s[2],w=s[5],_=s[8];return r[0]=a*y+l*v+d*E,r[3]=a*x+l*M+d*w,r[6]=a*g+l*b+d*_,r[1]=f*y+c*v+h*E,r[4]=f*x+c*M+h*w,r[7]=f*g+c*b+h*_,r[2]=p*y+m*v+o*E,r[5]=p*x+m*M+o*w,r[8]=p*g+m*b+o*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],d=e[6],f=e[7],c=e[8];return t*a*c-t*l*f-n*r*c+n*l*d+s*r*f-s*a*d}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],d=e[6],f=e[7],c=e[8],h=c*a-l*f,p=l*d-c*r,m=f*r-a*d,o=t*h+n*p+s*m;if(o===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/o;return e[0]=h*y,e[1]=(s*f-c*n)*y,e[2]=(l*n-s*a)*y,e[3]=p*y,e[4]=(c*t-s*d)*y,e[5]=(s*r-l*t)*y,e[6]=m*y,e[7]=(n*d-f*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let d=Math.cos(r),f=Math.sin(r);return this.set(n*d,n*f,-n*(d*a+f*l)+a+e,-s*f,s*d,-s*(-f*a+d*l)+l+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new $e,Ih=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let i={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dr]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var ct=Cd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=mr("canvas")),as.width=e.width,as.height=e.height;let s=as.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pd=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(zl(s[a].image)):r.push(zl(s[a]))}else r=zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Id=0,Fl=new V,fn=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,s=qn,r=un,a=Fn,l=kn,d=pn,f=i.DEFAULT_ANISOTROPY,c=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Di(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=d,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ka:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ka:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Pc;fn.DEFAULT_ANISOTROPY=1;var Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,d=e.elements,f=d[0],c=d[4],h=d[8],p=d[1],m=d[5],o=d[9],y=d[2],x=d[6],g=d[10];if(Math.abs(c-p)<.01&&Math.abs(h-y)<.01&&Math.abs(o-x)<.01){if(Math.abs(c+p)<.1&&Math.abs(h+y)<.1&&Math.abs(o+x)<.1&&Math.abs(f+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(f+1)/2,b=(m+1)/2,E=(g+1)/2,w=(c+p)/4,_=(h+y)/4,S=(o+x)/4;return M>b&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=_/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((x-o)*(x-o)+(h-y)*(h-y)+(p-c)*(p-c));return Math.abs(v)<.001&&(v=1),this.x=(x-o)/v,this.y=(h-y)/v,this.z=(p-c)/v,this.w=Math.acos((f+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,d,f,c,h,p,m,o,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,d,f,c,h,p,m,o,y,x)}set(e,t,n,s,r,a,l,d,f,c,h,p,m,o,y,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=d,g[2]=f,g[6]=c,g[10]=h,g[14]=p,g[3]=m,g[7]=o,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),d=Math.cos(s),f=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=a*c,m=a*h,o=l*c,y=l*h;t[0]=d*c,t[4]=-d*h,t[8]=f,t[1]=m+o*f,t[5]=p-y*f,t[9]=-l*d,t[2]=y-p*f,t[6]=o+m*f,t[10]=a*d}else if(e.order==="YXZ"){let p=d*c,m=d*h,o=f*c,y=f*h;t[0]=p+y*l,t[4]=o*l-m,t[8]=a*f,t[1]=a*h,t[5]=a*c,t[9]=-l,t[2]=m*l-o,t[6]=y+p*l,t[10]=a*d}else if(e.order==="ZXY"){let p=d*c,m=d*h,o=f*c,y=f*h;t[0]=p-y*l,t[4]=-a*h,t[8]=o+m*l,t[1]=m+o*l,t[5]=a*c,t[9]=y-p*l,t[2]=-a*f,t[6]=l,t[10]=a*d}else if(e.order==="ZYX"){let p=a*c,m=a*h,o=l*c,y=l*h;t[0]=d*c,t[4]=o*f-m,t[8]=p*f+y,t[1]=d*h,t[5]=y*f+p,t[9]=m*f-o,t[2]=-f,t[6]=l*d,t[10]=a*d}else if(e.order==="YZX"){let p=a*d,m=a*f,o=l*d,y=l*f;t[0]=d*c,t[4]=y-p*h,t[8]=o*h+m,t[1]=h,t[5]=a*c,t[9]=-l*c,t[2]=-f*c,t[6]=m*h+o,t[10]=p-y*h}else if(e.order==="XZY"){let p=a*d,m=a*f,o=l*d,y=l*f;t[0]=d*c,t[4]=-h,t[8]=f*c,t[1]=p*h+y,t[5]=a*c,t[9]=m*h-o,t[2]=o*h-m,t[6]=l*c,t[10]=y*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ld,e,Dd)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),_i.crossVectors(n,gn),_i.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),_i.crossVectors(n,gn)),_i.normalize(),da.crossVectors(gn,_i),s[0]=_i.x,s[4]=da.x,s[8]=gn.x,s[1]=_i.y,s[5]=da.y,s[9]=gn.y,s[2]=_i.z,s[6]=da.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],d=n[8],f=n[12],c=n[1],h=n[5],p=n[9],m=n[13],o=n[2],y=n[6],x=n[10],g=n[14],v=n[3],M=n[7],b=n[11],E=n[15],w=s[0],_=s[4],S=s[8],R=s[12],P=s[1],F=s[5],O=s[9],J=s[13],N=s[2],j=s[6],G=s[10],Y=s[14],Q=s[3],L=s[7],W=s[11],T=s[15];return r[0]=a*w+l*P+d*N+f*Q,r[4]=a*_+l*F+d*j+f*L,r[8]=a*S+l*O+d*G+f*W,r[12]=a*R+l*J+d*Y+f*T,r[1]=c*w+h*P+p*N+m*Q,r[5]=c*_+h*F+p*j+m*L,r[9]=c*S+h*O+p*G+m*W,r[13]=c*R+h*J+p*Y+m*T,r[2]=o*w+y*P+x*N+g*Q,r[6]=o*_+y*F+x*j+g*L,r[10]=o*S+y*O+x*G+g*W,r[14]=o*R+y*J+x*Y+g*T,r[3]=v*w+M*P+b*N+E*Q,r[7]=v*_+M*F+b*j+E*L,r[11]=v*S+M*O+b*G+E*W,r[15]=v*R+M*J+b*Y+E*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],d=e[9],f=e[13],c=e[2],h=e[6],p=e[10],m=e[14],o=e[3],y=e[7],x=e[11],g=e[15],v=d*m-f*p,M=l*m-f*h,b=l*p-d*h,E=a*m-f*c,w=a*p-d*c,_=a*h-l*c;return t*(y*v-x*M+g*b)-n*(o*v-x*E+g*w)+s*(o*M-y*E+g*_)-r*(o*b-y*w+x*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],d=e[2],f=e[6],c=e[10];return t*(a*c-l*f)-n*(r*c-l*d)+s*(r*f-a*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],d=e[6],f=e[7],c=e[8],h=e[9],p=e[10],m=e[11],o=e[12],y=e[13],x=e[14],g=e[15],v=t*l-n*a,M=t*d-s*a,b=t*f-r*a,E=n*d-s*l,w=n*f-r*l,_=s*f-r*d,S=c*y-h*o,R=c*x-p*o,P=c*g-m*o,F=h*x-p*y,O=h*g-m*y,J=p*g-m*x,N=v*J-M*O+b*F+E*P-w*R+_*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/N;return e[0]=(l*J-d*O+f*F)*j,e[1]=(s*O-n*J-r*F)*j,e[2]=(y*_-x*w+g*E)*j,e[3]=(p*w-h*_-m*E)*j,e[4]=(d*P-a*J-f*R)*j,e[5]=(t*J-s*P+r*R)*j,e[6]=(x*b-o*_-g*M)*j,e[7]=(c*_-p*b+m*M)*j,e[8]=(a*O-l*P+f*S)*j,e[9]=(n*P-t*O-r*S)*j,e[10]=(o*w-y*b+g*v)*j,e[11]=(h*b-c*w-m*v)*j,e[12]=(l*R-a*F-d*S)*j,e[13]=(t*F-n*R+s*S)*j,e[14]=(y*M-o*E-x*v)*j,e[15]=(c*E-h*M+p*v)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,d=e.z,f=r*a,c=r*l;return this.set(f*a+n,f*l-s*d,f*d+s*l,0,f*l+s*d,c*l+n,c*d-s*a,0,f*d-s*l,c*d+s*a,r*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,d=t._w,f=r+r,c=a+a,h=l+l,p=r*f,m=r*c,o=r*h,y=a*c,x=a*h,g=l*h,v=d*f,M=d*c,b=d*h,E=n.x,w=n.y,_=n.z;return s[0]=(1-(y+g))*E,s[1]=(m+b)*E,s[2]=(o-M)*E,s[3]=0,s[4]=(m-b)*w,s[5]=(1-(p+g))*w,s[6]=(x+v)*w,s[7]=0,s[8]=(o+M)*_,s[9]=(x-v)*_,s[10]=(1-(p+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=os.set(s[0],s[1],s[2]).length(),l=os.set(s[4],s[5],s[6]).length(),d=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let f=1/a,c=1/l,h=1/d;return In.elements[0]*=f,In.elements[1]*=f,In.elements[2]*=f,In.elements[4]*=c,In.elements[5]*=c,In.elements[6]*=c,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),n.x=a,n.y=l,n.z=d,this}makePerspective(e,t,n,s,r,a,l=bn,d=!1){let f=this.elements,c=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),m=(n+s)/(n-s),o,y;if(d)o=r/(a-r),y=a*r/(a-r);else if(l===bn)o=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===Es)o=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=c,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=h,f[9]=m,f[13]=0,f[2]=0,f[6]=0,f[10]=o,f[14]=y,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=bn,d=!1){let f=this.elements,c=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),m=-(n+s)/(n-s),o,y;if(d)o=1/(a-r),y=a/(a-r);else if(l===bn)o=-2/(a-r),y=-(a+r)/(a-r);else if(l===Es)o=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=c,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=h,f[9]=0,f[13]=m,f[2]=0,f[6]=0,f[10]=o,f[14]=y,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},os=new V,In=new ut,Ld=new V(0,0,0),Dd=new V(1,1,1),_i=new V,da=new V,gn=new V,Dh=new ut,Nh=new Sn,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],d=s[1],f=s[5],c=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(d,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(d,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-c,f),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nd=0,Uh=new V,ls=new Sn,ii=new ut,pa=new V,js=new V,Ud=new V,zd=new Sn,zh=new V(1,0,0),Fh=new V(0,1,0),Oh=new V(0,0,1),Bh={type:"added"},Fd={type:"removed"},cs={type:"childadded",child:null},Ol={type:"childremoved",child:null},Ut=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Zn,n=new Sn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new $e}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(Oh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(Oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(js,pa,this.up):ii.lookAt(pa,js,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(ii),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),cs.child=e,this.dispatchEvent(cs),cs.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,d){return l[d.uuid]===void 0&&(l[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let d=l.shapes;if(Array.isArray(d))for(let f=0,c=d.length;f<c;f++){let h=d[f];r(e.shapes,h)}else r(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let d=0,f=this.material.length;d<f;d++)l.push(r(e.materials,this.material[d]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let d=this.animations[l];s.animations.push(r(e.animations,d))}}if(t){let l=a(e.geometries),d=a(e.materials),f=a(e.textures),c=a(e.images),h=a(e.shapes),p=a(e.skeletons),m=a(e.animations),o=a(e.nodes);l.length>0&&(n.geometries=l),d.length>0&&(n.materials=d),f.length>0&&(n.textures=f),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),o.length>0&&(n.nodes=o)}return n.object=s,n;function a(l){let d=[];for(let f in l){let c=l[f];delete c.metadata,d.push(c)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new V(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Od={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),g=this._getHandJoint(f,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let c=f.joints["index-finger-tip"],h=f.joints["thumb-tip"],p=c.position.distanceTo(h.position),m=.02,o=.005;f.inputState.pinching&&p>m+o?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&p<=m-o&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(d.matrix.fromArray(r.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,r.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(r.linearVelocity)):d.hasLinearVelocity=!1,r.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(r.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return l!==null&&(l.visible=s!==null),d!==null&&(d.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Rd(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bl(a,r,e+1/3),this.g=Bl(a,r,e),this.b=Bl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=ju[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ct.workingToColorSpace(an.copy(this),e),Math.round(at(an.r*255,0,255))*65536+Math.round(at(an.g*255,0,255))*256+Math.round(at(an.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),l=Math.min(n,s,r),d,f,c=(l+a)/2;if(l===a)d=0,f=0;else{let h=a-l;switch(f=c<=.5?h/(a+l):h/(2-a-l),a){case n:d=(s-r)/h+(s<r?6:0);break;case s:d=(r-n)/h+2;break;case r:d=(n-s)/h+4;break}d/=6}return e.h=d,e.s=f,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Zt){ct.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(ma);let n=Dl(yi.h,ma.h,t),s=Dl(yi.s,ma.s,t),r=Dl(yi.l,ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ve;Ve.NAMES=ju;var yr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new V,si=new V,kl=new V,ri=new V,hs=new V,us=new V,kh=new V,Hl=new V,Gl=new V,Vl=new V,Wl=new Ct,Xl=new Ct,ql=new Ct,li=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),si.subVectors(n,t),kl.subVectors(e,t);let a=Ln.dot(Ln),l=Ln.dot(si),d=Ln.dot(kl),f=si.dot(si),c=si.dot(kl),h=a*f-l*l;if(h===0)return r.set(0,0,0),null;let p=1/h,m=(f*d-l*c)*p,o=(a*c-l*d)*p;return r.set(1-m-o,o,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,l,d){return this.getBarycoord(e,t,n,s,ri)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(r,ri.x),d.addScaledVector(a,ri.y),d.addScaledVector(l,ri.z),d)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),si.subVectors(e,t),Ln.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Ln.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;hs.subVectors(s,n),us.subVectors(r,n),Hl.subVectors(e,n);let d=hs.dot(Hl),f=us.dot(Hl);if(d<=0&&f<=0)return t.copy(n);Gl.subVectors(e,s);let c=hs.dot(Gl),h=us.dot(Gl);if(c>=0&&h<=c)return t.copy(s);let p=d*h-c*f;if(p<=0&&d>=0&&c<=0&&d-c>0)return a=d/(d-c),t.copy(n).addScaledVector(hs,a);Vl.subVectors(e,r);let m=hs.dot(Vl),o=us.dot(Vl);if(o>=0&&m<=o)return t.copy(r);let y=m*f-d*o;if(y<=0&&f>=0&&o<=0)return l=f/(f-o),t.copy(n).addScaledVector(us,l);let x=c*o-m*h;if(x<=0&&h-c>=0&&m-o>=0)return kh.subVectors(r,s),l=(h-c)/(h-c+(m-o)),t.copy(s).addScaledVector(kh,l);let g=1/(x+y+p);return a=y*g,l=p*g,t.copy(n).addScaledVector(hs,a).addScaledVector(us,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),xa.subVectors(this.max,Qs),fs.subVectors(e.a,Qs),ds.subVectors(e.b,Qs),ps.subVectors(e.c,Qs),Mi.subVectors(ds,fs),bi.subVectors(ps,ds),ki.subVectors(fs,ps);let t=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-ki.z,ki.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,ki.z,0,-ki.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-ki.y,ki.x,0];return!Yl(t,fs,ds,ps,xa)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,fs,ds,ps,xa))?!1:(va.crossVectors(Mi,bi),t=[va.x,va.y,va.z],Yl(t,fs,ds,ps,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new V,new V,new V,new V,new V,new V,new V,new V],Dn=new V,ga=new Jn,fs=new V,ds=new V,ps=new V,Mi=new V,bi=new V,ki=new V,Qs=new V,xa=new V,va=new V,Hi=new V;function Yl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);let l=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),d=e.dot(Hi),f=t.dot(Hi),c=n.dot(Hi);if(Math.max(-Math.max(d,f,c),Math.min(d,f,c))>l)return!1}return!0}var Ht=new V,_a=new ve,Bd=0,Gt=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ku(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$u(e,this.array)}};var br=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kd=new Jn,er=new V,Zl=new V,ui=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Zl)),this.expandByPoint(er.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hd=0,Mn=new ut,Jl=new Ut,ms=new V,xn=new Jn,tr=new Jn,Yt=new V,Ft=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?Sr:br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];tr.setFromBufferAttribute(l),this.morphTargetsRelative?(Yt.addVectors(xn.min,tr.min),xn.expandByPoint(Yt),Yt.addVectors(xn.max,tr.max),xn.expandByPoint(Yt)):(xn.expandByPoint(tr.min),xn.expandByPoint(tr.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],d=this.morphTargetsRelative;for(let f=0,c=l.count;f<c;f++)Yt.fromBufferAttribute(l,f),d&&(ms.fromBufferAttribute(e,f),Yt.add(ms)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],d=[],f=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new V,d[R]=new V;let c=new V,h=new V,p=new V,m=new ve,o=new ve,y=new ve,x=new V,g=new V;function v(R,P,F){f[R]=f[P]=f[F]=1,c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,P),p.fromBufferAttribute(n,F),m.fromBufferAttribute(r,R),o.fromBufferAttribute(r,P),y.fromBufferAttribute(r,F),h.sub(c),p.sub(c),o.sub(m),y.sub(m);let O=1/(o.x*y.y-y.x*o.y);isFinite(O)&&(x.copy(h).multiplyScalar(y.y).addScaledVector(p,-o.y).multiplyScalar(O),g.copy(p).multiplyScalar(o.x).addScaledVector(h,-y.x).multiplyScalar(O),l[R].add(x),l[P].add(x),l[F].add(x),d[R].add(g),d[P].add(g),d[F].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,P=M.length;R<P;++R){let F=M[R],O=F.start,J=F.count;for(let N=O,j=O+J;N<j;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new V,E=new V,w=new V,_=new V;function S(R){w.fromBufferAttribute(s,R),_.copy(w);let P=l[R];b.copy(P),b.sub(w.multiplyScalar(w.dot(P))).normalize(),E.crossVectors(_,P);let O=E.dot(d[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,O)}for(let R=0,P=n.count;R<P;++R)f[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,l=new V,d=new V,f=new V,c=new V,h=new V;if(e)for(let p=0,m=e.count;p<m;p+=3){let o=e.getX(p+0),y=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,o),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),l.fromBufferAttribute(n,o),d.fromBufferAttribute(n,y),f.fromBufferAttribute(n,x),l.add(c),d.add(c),f.add(c),n.setXYZ(o,l.x,l.y,l.z),n.setXYZ(y,d.x,d.y,d.z),n.setXYZ(x,f.x,f.y,f.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(l,d){let f=l.array,c=l.itemSize,h=l.normalized,p=new f.constructor(d.length*c),m=0,o=0;for(let y=0,x=d.length;y<x;y++){l.isInterleavedBufferAttribute?m=d[y]*l.data.stride+l.offset:m=d[y]*c;for(let g=0;g<c;g++)p[o++]=f[m++]}return new Gt(p,c,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let d=s[l],f=e(d,n);t.setAttribute(l,f)}let r=this.morphAttributes;for(let l in r){let d=[],f=r[l];for(let c=0,h=f.length;c<h;c++){let p=f[c],m=e(p,n);d.push(m)}t.morphAttributes[l]=d}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,d=a.length;l<d;l++){let f=a[l];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let d in n){let f=n[d];e.data.attributes[d]=f.toJSON(e.data)}let s={},r=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],c=[];for(let h=0,p=f.length;h<p;h++){let m=f[h];c.push(m.toJSON(e.data))}c.length>0&&(s[d]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let f in s){let c=s[f];this.setAttribute(f,c.clone(t))}let r=e.morphAttributes;for(let f in r){let c=[],h=r[f];for(let p=0,m=h.length;p<m;p++)c.push(h[p].clone(t));this.morphAttributes[f]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,c=a.length;f<c;f++){let h=a[f];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new V,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?dl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ku(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$u(e,this.data.array)}},Kl=new V,Gd=new V,Vd=new $e,Nn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kl.subVectors(n,t).cross(Gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vd.getNormalMatrix(e),s=this.coplanarPoint(Kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wd=0,Un=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Ii,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=bc,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let d=r[l];delete d.metadata,a.push(d)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Is=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,nr=new V,xs=new V,vs=new V,_s=new ve,ir=new ve,Qu=new ut,ya=new V,sr=new V,Ma=new V,Gh=new ve,$l=new ve,Vh=new ve,Tr=class extends Ut{constructor(e=new Is){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wr(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Ps(n,3,0,!1)),gs.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),Qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ba(ya.set(-.5,-.5,0),vs,a,xs,s,r),ba(sr.set(.5,-.5,0),vs,a,xs,s,r),ba(Ma.set(.5,.5,0),vs,a,xs,s,r),Gh.set(0,0),$l.set(1,0),Vh.set(1,1);let l=e.ray.intersectTriangle(ya,sr,Ma,!1,nr);if(l===null&&(ba(sr.set(-.5,.5,0),vs,a,xs,s,r),$l.set(0,1),l=e.ray.intersectTriangle(ya,Ma,sr,!1,nr),l===null))return;let d=e.ray.origin.distanceTo(nr);d<e.near||d>e.far||t.push({distance:d,point:nr.clone(),uv:li.getInterpolation(nr,ya,sr,Ma,Gh,$l,Vh,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ba(i,e,t,n,s,r){_s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ir.x=r*_s.x-s*_s.y,ir.y=s*_s.x+r*_s.y):ir.copy(_s),i.copy(e),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(Qu)}var oi=new V,jl=new V,Sa=new V,wa=new V,Er=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sa),l=wa.dot(this.direction),d=-wa.dot(Sa),f=wa.lengthSq(),c=Math.abs(1-a*a),h,p,m,o;if(c>0)if(h=a*d-l,p=a*l-d,o=r*c,h>=0)if(p>=-o)if(p<=o){let y=1/c;h*=y,p*=y,m=h*(h+a*p+2*l)+p*(a*h+p+2*d)+f}else p=r,h=Math.max(0,-(a*p+l)),m=-h*h+p*(p+2*d)+f;else p=-r,h=Math.max(0,-(a*p+l)),m=-h*h+p*(p+2*d)+f;else p<=-o?(h=Math.max(0,-(-a*r+l)),p=h>0?-r:Math.min(Math.max(-r,-d),r),m=-h*h+p*(p+2*d)+f):p<=o?(h=0,p=Math.min(Math.max(-r,-d),r),m=p*(p+2*d)+f):(h=Math.max(0,-(a*r+l)),p=h>0?r:Math.min(Math.max(-r,-d),r),m=-h*h+p*(p+2*d)+f);else p=a>0?-r:r,h=Math.max(0,-(a*p+l)),m=-h*h+p*(p+2*d)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(jl).addScaledVector(Sa,p),m}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,d=n+a;return d<0?null:l<0?this.at(d,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,d,f=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,p=this.origin;return f>=0?(n=(e.min.x-p.x)*f,s=(e.max.x-p.x)*f):(n=(e.max.x-p.x)*f,s=(e.min.x-p.x)*f),c>=0?(r=(e.min.y-p.y)*c,a=(e.max.y-p.y)*c):(r=(e.max.y-p.y)*c,a=(e.min.y-p.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-p.z)*h,d=(e.max.z-p.z)*h):(l=(e.max.z-p.z)*h,d=(e.min.z-p.z)*h),n>d||l>s)||((l>n||n!==n)&&(n=l),(d<s||s!==s)&&(s=d),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,d=l.x,f=l.y,c=l.z,h=e.x-a.x,p=e.y-a.y,m=e.z-a.z,o=t.x-a.x,y=t.y-a.y,x=t.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,b=Math.abs(d),E=Math.abs(f),w=Math.abs(c),_,S,R,P,F,O,J,N,j,G,Y,Q;if(b>=E&&b>=w?(R=d,O=h,j=o,Q=g,d>=0?(_=f,S=c,P=p,F=m,J=y,N=x,G=v,Y=M):(_=c,S=f,P=m,F=p,J=x,N=y,G=M,Y=v)):E>=w?(R=f,O=p,j=y,Q=v,f>=0?(_=c,S=d,P=m,F=h,J=x,N=o,G=M,Y=g):(_=d,S=c,P=h,F=m,J=o,N=x,G=g,Y=M)):(R=c,O=m,j=x,Q=M,c>=0?(_=d,S=f,P=h,F=p,J=o,N=y,G=g,Y=v):(_=f,S=d,P=p,F=h,J=y,N=o,G=v,Y=g)),R===0)return null;let L=_/R,W=S/R,T=1/R,U=P-L*O,z=F-W*O,I=J-L*j,X=N-W*j,D=G-L*Q,H=Y-W*Q,k=D*X-H*I,$=U*H-z*D,se=I*z-X*U;if(s){if(k<0||$<0||se<0)return null}else if((k<0||$<0||se<0)&&(k>0||$>0||se>0))return null;let re=k+$+se;if(re===0)return null;let be=T*(k*O+$*j+se*Q);return(re>0?be<0:be>0)?null:this.at(be/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=$r,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wh=new ut,Gi=new Er,Ta=new ui,Xh=new V,Ea=new V,Aa=new V,Ra=new V,Ql=new V,Ca=new V,qh=new V,Pa=new V,Oe=class extends Ut{constructor(e=new Ft,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Ca.set(0,0,0);for(let d=0,f=r.length;d<f;d++){let c=l[d],h=r[d];c!==0&&(Ql.fromBufferAttribute(h,e),a?Ca.addScaledVector(Ql,c):Ca.addScaledVector(Ql.sub(t),c))}t.add(Ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(Ta.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Ta,Xh)===null||Gi.origin.distanceToSquared(Xh)>(e.far-e.near)**2))&&(Wh.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,d=r.attributes.position,f=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let o=0,y=p.length;o<y;o++){let x=p[o],g=a[x.materialIndex],v=Math.max(x.start,m.start),M=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let b=v,E=M;b<E;b+=3){let w=l.getX(b),_=l.getX(b+1),S=l.getX(b+2);s=Ia(this,g,e,n,f,c,h,w,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let o=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let x=o,g=y;x<g;x+=3){let v=l.getX(x),M=l.getX(x+1),b=l.getX(x+2);s=Ia(this,a,e,n,f,c,h,v,M,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(a))for(let o=0,y=p.length;o<y;o++){let x=p[o],g=a[x.materialIndex],v=Math.max(x.start,m.start),M=Math.min(d.count,Math.min(x.start+x.count,m.start+m.count));for(let b=v,E=M;b<E;b+=3){let w=b,_=b+1,S=b+2;s=Ia(this,g,e,n,f,c,h,w,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let o=Math.max(0,m.start),y=Math.min(d.count,m.start+m.count);for(let x=o,g=y;x<g;x+=3){let v=x,M=x+1,b=x+2;s=Ia(this,a,e,n,f,c,h,v,M,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Xd(i,e,t,n,s,r,a,l){let d;if(e.side===Qt?d=n.intersectTriangle(a,r,s,!0,l):d=n.intersectTriangle(s,r,a,e.side===Pi,l),d===null)return null;Pa.copy(l),Pa.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(Pa);return f<t.near||f>t.far?null:{distance:f,point:Pa.clone(),object:i}}function Ia(i,e,t,n,s,r,a,l,d,f){i.getVertexPosition(l,Ea),i.getVertexPosition(d,Aa),i.getVertexPosition(f,Ra);let c=Xd(i,e,t,n,Ea,Aa,Ra,qh);if(c){let h=new V;li.getBarycoord(qh,Ea,Aa,Ra,h),s&&(c.uv=li.getInterpolatedAttribute(s,l,d,f,h,new ve)),r&&(c.uv1=li.getInterpolatedAttribute(r,l,d,f,h,new ve)),a&&(c.normal=li.getInterpolatedAttribute(a,l,d,f,h,new V),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let p={a:l,b:d,c:f,normal:new V,materialIndex:0};li.getNormal(Ea,Aa,Ra,p.normal),c.face=p,c.barycoord=h}return c}var Ar=class extends fn{constructor(e=null,t=1,n=1,s,r,a,l,d,f=Jt,c=Jt,h,p){super(null,a,l,d,f,c,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new ut,Yh=new ut,La=[],Zh=new Jn,qd=new ut,rr=new Oe,ar=new ui,wn=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),Zh.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(Zh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),ar.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),Yh.multiplyMatrices(n,ys),rr.matrixWorld=Yh,rr.raycast(e,La);for(let a=0,l=La.length;a<l;a++){let d=La[a];d.instanceId=r,d.object=this,t.push(d)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Do,An));let r=this.morphTexture.source.data.data,a=0;for(let f=0;f<n.length;f++)a+=n[f];let l=this.geometry.morphTargetsRelative?1:1-a,d=s*e;return r[d]=l,r.set(n,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vi=new ui,Yd=new ve(.5,.5),Da=new V,wi=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],d=r[2],f=r[3],c=r[4],h=r[5],p=r[6],m=r[7],o=r[8],y=r[9],x=r[10],g=r[11],v=r[12],M=r[13],b=r[14],E=r[15];if(s[0].setComponents(f-a,m-c,g-o,E-v).normalize(),s[1].setComponents(f+a,m+c,g+o,E+v).normalize(),s[2].setComponents(f+l,m+h,g+y,E+M).normalize(),s[3].setComponents(f-l,m-h,g-y,E-M).normalize(),n)s[4].setComponents(d,p,x,b).normalize(),s[5].setComponents(f-d,m-p,g-x,E-b).normalize();else if(s[4].setComponents(f-d,m-p,g-x,E-b).normalize(),t===bn)s[5].setComponents(f+d,m+p,g+x,E+b).normalize();else if(t===Es)s[5].setComponents(d,p,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=Yd.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jh=new ut,no=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(Jh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ti=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},io=new V,so=new V,Kh=new ut,or=new Er,Na=new ui,ec=new V,$h=new V,Ds=class extends Ut{constructor(e=new Ft,t=new Ti){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)io.fromBufferAttribute(t,s-1),so.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=io.distanceTo(so);e.setAttribute("lineDistance",new St(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Kh.copy(s).invert(),or.copy(e.ray).applyMatrix4(Kh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),d=l*l,f=this.isLineSegments?2:1,c=n.index,p=n.attributes.position;if(c!==null){let m=Math.max(0,a.start),o=Math.min(c.count,a.start+a.count);for(let y=m,x=o-1;y<x;y+=f){let g=c.getX(y),v=c.getX(y+1),M=Ua(this,e,or,d,g,v,y);M&&t.push(M)}if(this.isLineLoop){let y=c.getX(o-1),x=c.getX(m),g=Ua(this,e,or,d,y,x,o-1);g&&t.push(g)}}else{let m=Math.max(0,a.start),o=Math.min(p.count,a.start+a.count);for(let y=m,x=o-1;y<x;y+=f){let g=Ua(this,e,or,d,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Ua(this,e,or,d,o-1,m,o-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ua(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(io.fromBufferAttribute(l,s),so.fromBufferAttribute(l,r),t.distanceSqToSegment(io,so,ec,$h)>n)return;ec.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(ec);if(!(f<e.near||f>e.far))return{distance:f,point:$h.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var jh=new V,Qh=new V,Rr=class extends Ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jh.fromBufferAttribute(t,s),Qh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jh.distanceTo(Qh);e.setAttribute("lineDistance",new St(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cr=class extends fn{constructor(e=[],t=$i,n,s,r,a,l,d,f,c){super(e,t,n,s,r,a,l,d,f,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ei=class extends fn{constructor(e,t,n,s,r,a,l,d,f){super(e,t,n,s,r,a,l,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends fn{constructor(e,t,n=On,s,r,a,l=Jt,d=Jt,f,c=hi,h=1){if(c!==hi&&c!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,a,l,d,c,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pr=class extends fi{constructor(e,t=On,n=$i,s,r,a=Jt,l=Jt,d,f=hi){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,l,d,f),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ht=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let d=[],f=[],c=[],h=[],p=0,m=0;o("z","y","x",-1,-1,n,t,e,a,r,0),o("z","y","x",1,-1,n,t,-e,a,r,1),o("x","z","y",1,1,e,n,t,s,a,2),o("x","z","y",1,-1,e,n,-t,s,a,3),o("x","y","z",1,-1,e,t,n,s,r,4),o("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(d),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2));function o(y,x,g,v,M,b,E,w,_,S,R){let P=b/_,F=E/S,O=b/2,J=E/2,N=w/2,j=_+1,G=S+1,Y=0,Q=0,L=new V;for(let W=0;W<G;W++){let T=W*F-J;for(let U=0;U<j;U++){let z=U*P-O;L[y]=z*v,L[x]=T*M,L[g]=N,f.push(L.x,L.y,L.z),L[y]=0,L[x]=0,L[g]=w>0?1:-1,c.push(L.x,L.y,L.z),h.push(U/_),h.push(1-W/S),Y+=1}}for(let W=0;W<S;W++)for(let T=0;T<_;T++){let U=p+T+j*W,z=p+T+j*(W+1),I=p+(T+1)+j*(W+1),X=p+(T+1)+j*W;d.push(U,z,X),d.push(z,I,X),Q+=6}l.addGroup(m,Q,R),m+=Q,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Lr=class i extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],d=[],f=new V,c=new ve;a.push(0,0,0),l.push(0,0,1),d.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let m=n+h/t*s;f.x=e*Math.cos(m),f.y=e*Math.sin(m),a.push(f.x,f.y,f.z),l.push(0,0,1),c.x=(a[p]/e+1)/2,c.y=(a[p+1]/e+1)/2,d.push(c.x,c.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:d};let f=this;s=Math.floor(s),r=Math.floor(r);let c=[],h=[],p=[],m=[],o=0,y=[],x=n/2,g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(m,2));function v(){let b=new V,E=new V,w=0,_=(t-e)/n;for(let S=0;S<=r;S++){let R=[],P=S/r,F=P*(t-e)+e;for(let O=0;O<=s;O++){let J=O/s,N=J*d+l,j=Math.sin(N),G=Math.cos(N);E.x=F*j,E.y=-P*n+x,E.z=F*G,h.push(E.x,E.y,E.z),b.set(j,_,G).normalize(),p.push(b.x,b.y,b.z),m.push(J,1-P),R.push(o++)}y.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let P=y[R][S],F=y[R+1][S],O=y[R+1][S+1],J=y[R][S+1];(e>0||R!==0)&&(c.push(P,F,J),w+=3),(t>0||R!==r-1)&&(c.push(F,O,J),w+=3)}f.addGroup(g,w,0),g+=w}function M(b){let E=o,w=new ve,_=new V,S=0,R=b===!0?e:t,P=b===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,x*P,0),p.push(0,P,0),m.push(.5,.5),o++;let F=o;for(let O=0;O<=s;O++){let N=O/s*d+l,j=Math.cos(N),G=Math.sin(N);_.x=R*G,_.y=x*P,_.z=R*j,h.push(_.x,_.y,_.z),p.push(0,P,0),w.x=j*.5+.5,w.y=G*.5*P+.5,m.push(w.x,w.y),o++}for(let O=0;O<s;O++){let J=E+O,N=F+O;b===!0?c.push(N,N+1,J):c.push(N+1,N,J),S+=3}f.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zn=class i extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ro=class i extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),f(n),c(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let M=new V,b=new V,E=new V;for(let w=0;w<t.length;w+=3)m(t[w+0],M),m(t[w+1],b),m(t[w+2],E),d(M,b,E,v)}function d(v,M,b,E){let w=E+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let R=v.clone().lerp(b,S/w),P=M.clone().lerp(b,S/w),F=w-S;for(let O=0;O<=F;O++)O===0&&S===w?_[S][O]=R:_[S][O]=R.clone().lerp(P,O/F)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){let P=Math.floor(R/2);R%2===0?(p(_[S][P+1]),p(_[S+1][P]),p(_[S][P])):(p(_[S][P+1]),p(_[S+1][P+1]),p(_[S+1][P]))}}function f(v){let M=new V;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(v),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function c(){let v=new V;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let b=x(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(b,1-E)}o(),h()}function h(){for(let v=0;v<a.length;v+=6){let M=a[v+0],b=a[v+2],E=a[v+4],w=Math.max(M,b,E),_=Math.min(M,b,E);w>.9&&_<.1&&(M<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function m(v,M){let b=v*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function o(){let v=new V,M=new V,b=new V,E=new V,w=new ve,_=new ve,S=new ve;for(let R=0,P=0;R<r.length;R+=9,P+=6){v.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),w.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),E.copy(v).add(M).add(b).divideScalar(3);let F=x(E);y(w,P+0,v,F),y(_,P+2,M,F),y(S,P+4,b,F)}}function y(v,M,b,E){E<0&&v.x===1&&(a[M]=v.x-1),b.x===0&&b.z===0&&(a[M]=E/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,d=r-1,f;for(;l<=d;)if(s=Math.floor(l+(d-l)/2),f=n[s]-a,f<0)l=s+1;else if(f>0)d=s-1;else{d=s;break}if(s=d,n[s]===a)return s/(r-1);let c=n[s],p=n[s+1]-c,m=(a-c)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),d=t||(a.isVector2?new ve:new V);return d.copy(l).sub(a).normalize(),d}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],l=new V,d=new ut;for(let m=0;m<=e;m++){let o=m/e;s[m]=this.getTangentAt(o,new V)}r[0]=new V,a[0]=new V;let f=Number.MAX_VALUE,c=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=f&&(f=c,n.set(1,0,0)),h<=f&&(f=h,n.set(0,1,0)),p<=f&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let o=Math.acos(at(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(d.makeRotationAxis(l,o))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(at(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(m=-m);for(let o=1;o<=e;o++)r[o].applyMatrix4(d.makeRotationAxis(s[o],m*o)),a[o].crossVectors(s[o],r[o])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=d}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,d=this.aX+this.xRadius*Math.cos(l),f=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=d-this.aX,m=f-this.aY;d=p*c-m*h+this.aX,f=p*h+m*c+this.aY}return n.set(d,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ao=class extends Ns{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gc(){let i=0,e=0,t=0,n=0;function s(r,a,l,d){i=r,e=l,t=-3*r+3*a-2*l-d,n=2*r-2*a+l+d}return{initCatmullRom:function(r,a,l,d,f){s(a,l,f*(l-r),f*(d-a))},initNonuniformCatmullRom:function(r,a,l,d,f,c,h){let p=(a-r)/f-(l-r)/(f+c)+(l-a)/c,m=(l-a)/c-(d-a)/(c+h)+(d-l)/h;p*=c,m*=c,s(a,l,p,m)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var eu=new V,tu=new V,tc=new Gc,nc=new Gc,ic=new Gc,oo=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),d=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:d===0&&l===r-1&&(l=r-2,d=1);let f,c;this.closed||l>0?f=s[(l-1)%r]:(tu.subVectors(s[0],s[1]).add(s[0]),f=tu);let h=s[l%r],p=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(eu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=eu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,o=Math.pow(f.distanceToSquared(h),m),y=Math.pow(h.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(c),m);y<1e-4&&(y=1),o<1e-4&&(o=y),x<1e-4&&(x=y),tc.initNonuniformCatmullRom(f.x,h.x,p.x,c.x,o,y,x),nc.initNonuniformCatmullRom(f.y,h.y,p.y,c.y,o,y,x),ic.initNonuniformCatmullRom(f.z,h.z,p.z,c.z,o,y,x)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(f.x,h.x,p.x,c.x,this.tension),nc.initCatmullRom(f.y,h.y,p.y,c.y,this.tension),ic.initCatmullRom(f.z,h.z,p.z,c.z,this.tension));return n.set(tc.calc(d),nc.calc(d),ic.calc(d)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,d=i*l;return(2*t-2*n+r+a)*d+(-3*t+3*n-2*r-a)*l+r*i+t}function Zd(i,e){let t=1-i;return t*t*e}function Jd(i,e){return 2*(1-i)*i*e}function Kd(i,e){return i*i*e}function hr(i,e,t,n){return Zd(i,e)+Jd(i,t)+Kd(i,n)}function $d(i,e){let t=1-i;return t*t*t*e}function jd(i,e){let t=1-i;return 3*t*t*i*e}function Qd(i,e){return 3*(1-i)*i*i*e}function ep(i,e){return i*i*i*e}function ur(i,e,t,n,s){return $d(i,e)+jd(i,t)+Qd(i,n)+ep(i,s)}var Dr=class extends _n{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ur(e,s.x,r.x,a.x,l.x),ur(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends _n{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ur(e,s.x,r.x,a.x,l.x),ur(e,s.y,r.y,a.y,l.y),ur(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nr=class extends _n{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends _n{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends _n{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends _n{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y),hr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,d=s[a===0?a:a-1],f=s[a],c=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(nu(l,d.x,f.x,c.x,h.x),nu(l,d.y,f.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:oo,CubicBezierCurve:Dr,CubicBezierCurve3:lo,EllipseCurve:Ns,LineCurve:Nr,LineCurve3:co,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:ho,SplineCurve:zr}),uo=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],d=l.getLength(),f=d===0?0:1-a/d;return l.getPointAt(f,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,d=a.getPoints(l);for(let f=0;f<d.length;f++){let c=d[f];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fr=class extends uo{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Nr(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ur(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Dr(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+l,t+d,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,d){let f=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+f,t+c,n,s,r,a,l,d),this}absellipse(e,t,n,s,r,a,l,d){let f=new Ns(e,t,n,s,r,a,l,d);if(this.curves.length>0){let h=f.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(f);let c=f.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Us=class extends Fr{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fr().fromJSON(s))}return this}};function tp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ef(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,d,f;if(n&&(r=ap(i,e,r,t)),i.length>80*t){l=i[0],d=i[1];let c=l,h=d;for(let p=t;p<s;p+=t){let m=i[p],o=i[p+1];m<l&&(l=m),o<d&&(d=o),m>c&&(c=m),o>h&&(h=o)}f=Math.max(c-l,h-d),f=f!==0?32767/f:0}return Or(r,a,t,l,d,f,0),a}function ef(i,e,t,n,s){let r;if(s===xp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=iu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=iu(a/n|0,i[a],i[a+1],r);return r&&zs(r,r.next)&&(kr(r),r=r.next),r}function Xi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zs(t,t.next)||It(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,s,r,a){if(!i)return;!a&&r&&up(i,n,s,r);let l=i;for(;i.prev!==i.next;){let d=i.prev,f=i.next;if(r?ip(i,n,s,r):np(i)){e.push(d.i,i.i,f.i),kr(i),i=f.next,l=f.next;continue}if(i=f,i===l){a?a===1?(i=sp(Xi(i),e),Or(i,e,t,n,s,r,2)):a===2&&rp(i,e,t,n,s,r):Or(Xi(i),e,t,n,s,r,1);break}}}function np(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,d=t.y,f=n.y,c=Math.min(s,r,a),h=Math.min(l,d,f),p=Math.max(s,r,a),m=Math.max(l,d,f),o=n.next;for(;o!==e;){if(o.x>=c&&o.x<=p&&o.y>=h&&o.y<=m&&lr(s,l,r,d,a,f,o.x,o.y)&&It(o.prev,o,o.next)>=0)return!1;o=o.next}return!0}function ip(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let l=s.x,d=r.x,f=a.x,c=s.y,h=r.y,p=a.y,m=Math.min(l,d,f),o=Math.min(c,h,p),y=Math.max(l,d,f),x=Math.max(c,h,p),g=hc(m,o,e,t,n),v=hc(y,x,e,t,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=g&&b&&b.z<=v;){if(M.x>=m&&M.x<=y&&M.y>=o&&M.y<=x&&M!==s&&M!==a&&lr(l,c,d,h,f,p,M.x,M.y)&&It(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=m&&b.x<=y&&b.y>=o&&b.y<=x&&b!==s&&b!==a&&lr(l,c,d,h,f,p,b.x,b.y)&&It(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=y&&M.y>=o&&M.y<=x&&M!==s&&M!==a&&lr(l,c,d,h,f,p,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=v;){if(b.x>=m&&b.x<=y&&b.y>=o&&b.y<=x&&b!==s&&b!==a&&lr(l,c,d,h,f,p,b.x,b.y)&&It(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function sp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!zs(n,s)&&nf(n,t,t.next,s)&&Br(n,s)&&Br(s,n)&&(e.push(n.i,t.i,s.i),kr(t),kr(t.next),t=i=s),t=t.next}while(t!==i);return Xi(t)}function rp(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&pp(a,l)){let d=sf(a,l);a=Xi(a,a.next),d=Xi(d,d.next),Or(a,e,t,n,s,r,0),Or(d,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function ap(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,d=r<a-1?e[r+1]*n:i.length,f=ef(i,l,d,n,!1);f===f.next&&(f.steiner=!0),s.push(dp(f))}s.sort(op);for(let r=0;r<s.length;r++)t=lp(s[r],t);return t}function op(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function lp(i,e){let t=cp(i,e);if(!t)return e;let n=sf(t,i);return Xi(n,n.next),Xi(t,t.next)}function cp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(zs(i,t))return t;do{if(zs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,d=a.x,f=a.y,c=1/0;t=a;do{if(n>=t.x&&t.x>=d&&n!==t.x&&tf(s<f?n:r,s,d,f,s<f?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Br(t,i)&&(h<c||h===c&&(t.x>a.x||t.x===a.x&&hp(a,t)))&&(a=t,c=h)}t=t.next}while(t!==l);return a}function hp(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function up(i,e,t,n){let s=i;do s.z===0&&(s.z=hc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fp(s)}function fp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let f=0;f<t&&(l++,a=a.nextZ,!!a);f++);let d=t;for(;l>0||d>0&&a;)l!==0&&(d===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,d--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function hc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tf(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function lr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&tf(i,e,t,n,s,r,a,l)}function pp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mp(i,e)&&(Br(i,e)&&Br(e,i)&&gp(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||zs(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zs(i,e){return i.x===e.x&&i.y===e.y}function nf(i,e,t,n){let s=Fa(It(i,e,t)),r=Fa(It(i,e,n)),a=Fa(It(t,n,i)),l=Fa(It(t,n,e));return!!(s!==r&&a!==l||s===0&&za(i,t,e)||r===0&&za(i,n,e)||a===0&&za(t,i,n)||l===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fa(i){return i>0?1:i<0?-1:0}function mp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&nf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Br(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function gp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sf(i,e){let t=uc(i.i,i.x,i.y),n=uc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function iu(i,e,t,n){let s=uc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var fc=class{static triangulate(e,t,n=2){return tp(e,t,n)}},Wi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];su(e),ru(n,e);let a=e.length;t.forEach(su);for(let d=0;d<t.length;d++)s.push(a),a+=t[d].length,ru(n,t[d]);let l=fc.triangulate(n,s);for(let d=0;d<l.length;d+=3)r.push(l.slice(d,d+3));return r}};function su(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ru(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hr=class i extends Ft{constructor(e=new Us([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,d=e.length;l<d;l++){let f=e[l];a(f)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(l){let d=[],f=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,o=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:vp,M,b=!1,E,w,_,S;if(g){M=g.getSpacedPoints(c),b=!0,p=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(c,ee),w=new V,_=new V,S=new V}p||(x=0,m=0,o=0,y=0);let R=l.extractPoints(f),P=R.shape,F=R.holes;if(!Wi.isClockWise(P)){P=P.reverse();for(let ee=0,de=F.length;ee<de;ee++){let pe=F[ee];Wi.isClockWise(pe)&&(F[ee]=pe.reverse())}}function J(ee){let pe=10000000000000001e-36,Se=ee[0];for(let _e=1;_e<=ee.length;_e++){let Ue=_e%ee.length,Ce=ee[Ue],et=Ce.x-Se.x,rt=Ce.y-Se.y,ft=et*et+rt*rt,K=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(Se.x),Math.abs(Se.y)),Lt=pe*K*K;if(ft<=Lt){ee.splice(Ue,1),_e--;continue}Se=Ce}}J(P),F.forEach(J);let N=F.length,j=P;for(let ee=0;ee<N;ee++){let de=F[ee];P=P.concat(de)}function G(ee,de,pe){return de||Ze("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,pe)}let Y=P.length;function Q(ee,de,pe){let Se,_e,Ue,Ce=ee.x-de.x,et=ee.y-de.y,rt=pe.x-ee.x,ft=pe.y-ee.y,K=Ce*Ce+et*et,Lt=Ce*ft-et*rt;if(Math.abs(Lt)>Number.EPSILON){let nt=Math.sqrt(K),wt=Math.sqrt(rt*rt+ft*ft),Pe=de.x-et/nt,Dt=de.y+Ce/nt,qe=pe.x-ft/wt,Ke=pe.y+rt/wt,B=((qe-Pe)*ft-(Ke-Dt)*rt)/(Ce*ft-et*rt);Se=Pe+Ce*B-ee.x,_e=Dt+et*B-ee.y;let A=Se*Se+_e*_e;if(A<=2)return new ve(Se,_e);Ue=Math.sqrt(A/2)}else{let nt=!1;Ce>Number.EPSILON?rt>Number.EPSILON&&(nt=!0):Ce<-Number.EPSILON?rt<-Number.EPSILON&&(nt=!0):Math.sign(et)===Math.sign(ft)&&(nt=!0),nt?(Se=-et,_e=Ce,Ue=Math.sqrt(K)):(Se=Ce,_e=et,Ue=Math.sqrt(K/2))}return new ve(Se/Ue,_e/Ue)}let L=[];for(let ee=0,de=j.length,pe=de-1,Se=ee+1;ee<de;ee++,pe++,Se++)pe===de&&(pe=0),Se===de&&(Se=0),L[ee]=Q(j[ee],j[pe],j[Se]);let W=[],T,U=L.concat();for(let ee=0,de=N;ee<de;ee++){let pe=F[ee];T=[];for(let Se=0,_e=pe.length,Ue=_e-1,Ce=Se+1;Se<_e;Se++,Ue++,Ce++)Ue===_e&&(Ue=0),Ce===_e&&(Ce=0),T[Se]=Q(pe[Se],pe[Ue],pe[Ce]);W.push(T),U=U.concat(T)}let z;if(x===0)z=Wi.triangulateShape(j,F);else{let ee=[],de=[];for(let pe=0;pe<x;pe++){let Se=pe/x,_e=m*Math.cos(Se*Math.PI/2),Ue=o*Math.sin(Se*Math.PI/2)+y;for(let Ce=0,et=j.length;Ce<et;Ce++){let rt=G(j[Ce],L[Ce],Ue);$(rt.x,rt.y,-_e),Se===0&&ee.push(rt)}for(let Ce=0,et=N;Ce<et;Ce++){let rt=F[Ce];T=W[Ce];let ft=[];for(let K=0,Lt=rt.length;K<Lt;K++){let nt=G(rt[K],T[K],Ue);$(nt.x,nt.y,-_e),Se===0&&ft.push(nt)}Se===0&&de.push(ft)}}z=Wi.triangulateShape(ee,de)}let I=z.length,X=o+y;for(let ee=0;ee<Y;ee++){let de=p?G(P[ee],U[ee],X):P[ee];b?(_.copy(E.normals[0]).multiplyScalar(de.x),w.copy(E.binormals[0]).multiplyScalar(de.y),S.copy(M[0]).add(_).add(w),$(S.x,S.y,S.z)):$(de.x,de.y,0)}for(let ee=1;ee<=c;ee++)for(let de=0;de<Y;de++){let pe=p?G(P[de],U[de],X):P[de];b?(_.copy(E.normals[ee]).multiplyScalar(pe.x),w.copy(E.binormals[ee]).multiplyScalar(pe.y),S.copy(M[ee]).add(_).add(w),$(S.x,S.y,S.z)):$(pe.x,pe.y,h/c*ee)}for(let ee=x-1;ee>=0;ee--){let de=ee/x,pe=m*Math.cos(de*Math.PI/2),Se=o*Math.sin(de*Math.PI/2)+y;for(let _e=0,Ue=j.length;_e<Ue;_e++){let Ce=G(j[_e],L[_e],Se);$(Ce.x,Ce.y,h+pe)}for(let _e=0,Ue=F.length;_e<Ue;_e++){let Ce=F[_e];T=W[_e];for(let et=0,rt=Ce.length;et<rt;et++){let ft=G(Ce[et],T[et],Se);b?$(ft.x,ft.y+M[c-1].y,M[c-1].x+pe):$(ft.x,ft.y,h+pe)}}}D(),H();function D(){let ee=s.length/3;if(p){let de=0,pe=Y*de;for(let Se=0;Se<I;Se++){let _e=z[Se];se(_e[2]+pe,_e[1]+pe,_e[0]+pe)}de=c+x*2,pe=Y*de;for(let Se=0;Se<I;Se++){let _e=z[Se];se(_e[0]+pe,_e[1]+pe,_e[2]+pe)}}else{for(let de=0;de<I;de++){let pe=z[de];se(pe[2],pe[1],pe[0])}for(let de=0;de<I;de++){let pe=z[de];se(pe[0]+Y*c,pe[1]+Y*c,pe[2]+Y*c)}}n.addGroup(ee,s.length/3-ee,0)}function H(){let ee=s.length/3,de=0;k(j,de),de+=j.length;for(let pe=0,Se=F.length;pe<Se;pe++){let _e=F[pe];k(_e,de),de+=_e.length}n.addGroup(ee,s.length/3-ee,1)}function k(ee,de){let pe=ee.length;for(;--pe>=0;){let Se=pe,_e=pe-1;_e<0&&(_e=ee.length-1);for(let Ue=0,Ce=c+x*2;Ue<Ce;Ue++){let et=Y*Ue,rt=Y*(Ue+1),ft=de+Se+et,K=de+_e+et,Lt=de+_e+rt,nt=de+Se+rt;re(ft,K,Lt,nt)}}}function $(ee,de,pe){d.push(ee),d.push(de),d.push(pe)}function se(ee,de,pe){be(ee),be(de),be(pe);let Se=s.length/3,_e=v.generateTopUV(n,s,Se-3,Se-2,Se-1);me(_e[0]),me(_e[1]),me(_e[2])}function re(ee,de,pe,Se){be(ee),be(de),be(Se),be(de),be(pe),be(Se);let _e=s.length/3,Ue=v.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);me(Ue[0]),me(Ue[1]),me(Ue[3]),me(Ue[1]),me(Ue[2]),me(Ue[3])}function be(ee){s.push(d[ee*3+0]),s.push(d[ee*3+1]),s.push(d[ee*3+2])}function me(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _p(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cc[s.type]().fromJSON(s)),new i(n,e.options)}},vp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],d=e[n*3+1],f=e[s*3],c=e[s*3+1];return[new ve(r,a),new ve(l,d),new ve(f,c)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],d=e[t*3+2],f=e[n*3],c=e[n*3+1],h=e[n*3+2],p=e[s*3],m=e[s*3+1],o=e[s*3+2],y=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(l-c)<Math.abs(a-f)?[new ve(a,1-d),new ve(f,1-h),new ve(p,1-o),new ve(y,1-g)]:[new ve(l,1-d),new ve(c,1-h),new ve(m,1-o),new ve(x,1-g)]}};function _p(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Gr=class i extends ro{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},on=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),d=Math.floor(s),f=l+1,c=d+1,h=e/l,p=t/d,m=[],o=[],y=[],x=[];for(let g=0;g<c;g++){let v=g*p-a;for(let M=0;M<f;M++){let b=M*h-r;o.push(b,-v,0),y.push(0,0,1),x.push(M/l),x.push(1-g/d)}}for(let g=0;g<d;g++)for(let v=0;v<l;v++){let M=v+f*g,b=v+f*(g+1),E=v+1+f*(g+1),w=v+1+f*g;m.push(M,b,w),m.push(b,E,w)}this.setIndex(m),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qi=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let d=Math.min(a+l,Math.PI),f=0,c=[],h=new V,p=new V,m=[],o=[],y=[],x=[];for(let g=0;g<=n;g++){let v=[],M=g/n,b=a+M*l,E=e*Math.cos(b),w=Math.sqrt(e*e-E*E),_=0;g===0&&a===0?_=.5/t:g===n&&d===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let R=S/t,P=s+R*r;h.x=-w*Math.cos(P),h.y=E,h.z=w*Math.sin(P),o.push(h.x,h.y,h.z),p.copy(h).normalize(),y.push(p.x,p.y,p.z),x.push(R+_,1-M),v.push(f++)}c.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let M=c[g][v+1],b=c[g][v],E=c[g+1][v],w=c[g+1][v+1];(g!==0||a>0)&&m.push(M,b,w),(g!==n-1||d<Math.PI)&&m.push(b,E,w)}this.setIndex(m),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(au(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(au(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Qi(i[t]);for(let s in n)e[s]=n[s]}return e}function au(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var rf={clone:Qi,merge:ln},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fo=class extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Vr=class extends Un{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=$r,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gt=class extends Un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=$r,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},po=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mo=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let d=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],d=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case oc:r=e,l=2*t-n;break;case lc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(d===void 0)switch(this.getSettings_().endingEnd){case oc:a=e,d=2*n-t;break;case lc:a=1,d=n+s[1]-s[0];break;default:a=e-1,d=t}let f=(n-t)*.5,c=this.valueSize;this._weightPrev=f/(t-l),this._weightNext=f/(d-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,d=e*l,f=d-l,c=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,o=(n-t)/(s-t),y=o*o,x=y*o,g=-p*x+2*p*y-p*o,v=(1+p)*x+(-1.5-2*p)*y+(-.5+p)*o+1,M=(-1-m)*x+(1.5+m)*y+.5*o,b=m*x-m*y;for(let E=0;E!==l;++E)r[E]=g*a[c+E]+v*a[f+E]+M*a[d+E]+b*a[h+E];return r}},xo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,d=e*l,f=d-l,c=(n-t)/(s-t),h=1-c;for(let p=0;p!==l;++p)r[p]=a[f+p]*h+a[d+p]*c;return r}},vo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_o=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,d=e*l,f=d-l,c=this.inTangents,h=this.outTangents;if(!c||!h){let o=(n-t)/(s-t),y=1-o;for(let x=0;x!==l;++x)r[x]=a[f+x]*y+a[d+x]*o;return r}let p=l*2,m=e-1;for(let o=0;o!==l;++o){let y=a[f+o],x=a[d+o],g=m*p+o*2,v=h[g],M=h[g+1],b=e*p+o*2,E=c[b],w=c[b+1],_=wp(n,t,v,E,s);r[o]=af(_,y,M,w,x)}return r}};function af(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=af(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let d=Sp(r,e,t,n,s);if(Math.abs(d)<1e-10)break;r=Math.max(0,Math.min(1,r-l/d))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oa(e.settings)&&(n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oa(this.settings)&&(ou(this.settings.inTangents,e),ou(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oa(this.settings)&&(lu(this.settings.inTangents,e),lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let d=n[l];if(typeof d=="number"&&isNaN(d)){Ze("KeyframeTrack: Time is not a valid number.",this,l,d),e=!1;break}if(a!==null&&a>d){Ze("KeyframeTrack: Out of order keys.",this,l,d,a),e=!1;break}a=d}if(s!==void 0&&Ad(s))for(let l=0,d=s.length;l!==d;++l){let f=s[l];if(isNaN(f)){Ze("KeyframeTrack: Value is not a valid number.",this,l,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1,a=1;for(let l=1;l<r;++l){let d=!1,f=e[l],c=e[l+1];if(f!==c&&(l!==1||f!==e[0]))if(s)d=!0;else{let h=l*n,p=h-n,m=h+n;for(let o=0;o!==n;++o){let y=t[h+o];if(y!==t[p+o]||y!==t[m+o]){d=!0;break}}}if(d){if(l!==a){e[a]=e[l];let h=l*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,d=a*n,f=0;f!==n;++f)t[d+f]=t[l+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ja;var Ri=class extends yn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=fr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="color";var Mo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="number";var bo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,d=(n-t)/(s-t),f=e*l;for(let c=f+l;f!==c;f+=4)Sn.slerpFlat(r,0,a,f-l,a,f,d);return r}},Wr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends yn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=fr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="vector";var wo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,d,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),d?d(c):c},this.setURLModifier=function(c){return d=c,this},this.addHandler=function(c,h){return f.push(c,h),this},this.removeHandler=function(c){let h=f.indexOf(c);return h!==-1&&f.splice(h,2),this},this.getHandler=function(c){for(let h=0,p=f.length;h<p;h+=2){let m=f[h],o=f[h+1];if(m.global&&(m.lastIndex=0),m.test(c))return o}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},of=new wo,To=class{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xr=class extends Yi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sc=new ut,cu=new V,hu=new V,Fs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(cu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,d=s?s.x/r.x:0,f=s?s.y/r.y:0;e.coordinateSystem===Es||e.reversedDepth?t.set(.5*a,0,0,.5*a+d,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+d,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),t.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ba=new V,ka=new Sn,Xn=new V,qr=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,ka,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ba,ka,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new V,uu=new ve,fu=new ve,$t=class extends qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,uu,fu),t.subVectors(fu,uu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let d=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/d,t-=a.offsetY*n/f,s*=a.width/d,n*=a.height/f}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dc=class extends Fs{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Zi=class extends Yi{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},pc=class extends Fs{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Yr=class extends Yi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zr=class extends qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,d=s-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,l-=c*this.view.offsetY,d=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends Fs{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Yi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bs=-90,Ss=1,Bs=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(bs,Ss,e,t);s.layers=this.layers,this.add(s);let r=new $t(bs,Ss,e,t);r.layers=this.layers,this.add(r);let a=new $t(bs,Ss,e,t);a.layers=this.layers,this.add(a);let l=new $t(bs,Ss,e,t);l.layers=this.layers,this.add(l);let d=new $t(bs,Ss,e,t);d.layers=this.layers,this.add(d);let f=new $t(bs,Ss,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,d]=t;for(let f of t)this.remove(f);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,d,f,c]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),o=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,p,m),e.xr.enabled=o,n.texture.needsPMREMUpdate=!0}},Eo=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wc="\\[\\]\\.:\\/",Tp=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",Ep="[^"+Wc.replace("\\.","")+"]",Ap=/((?:WC+[\/:])*)/.source.replace("WC",Xc),Rp=/(WCOD+)?/.source.replace("WCOD",Ep),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),Ip=new RegExp("^"+Ap+Rp+Cp+Pp+"$"),Lp=["material","materials","bones","map"],gc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(e){let t=Ip.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let d=n(l.children);if(d)return d}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===f){f=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[s];if(a===void 0){let f=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}d=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(d=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=gc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);var Jr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ye("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var xc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function qc(i,e,t,n){let s=Dp(n);switch(t){case Uc:return i*e;case Do:return i*e/s.components*s.byteLength;case No:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case Uo:return i*e*2/s.components*s.byteLength;case zc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case zo:return i*e*4/s.components*s.byteLength;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:case ko:return Math.max(i,16)*Math.max(e,8)/4;case Fo:case Bo:return Math.max(i,8)*Math.max(e,8)/2;case Ho:case Go:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case ia:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sa:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(i){switch(i){case pn:case Ic:return{byteLength:1,components:1};case Gs:case Lc:case Bn:return{byteLength:2,components:1};case Io:case Lo:return{byteLength:2,components:4};case On:case Po:case An:return{byteLength:4,components:1};case Dc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bp(i){let e=new WeakMap;function t(l,d){let f=l.array,c=l.usage,h=f.byteLength,p=i.createBuffer();i.bindBuffer(d,p),i.bufferData(d,f,c),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,d,f){let c=d.array,h=d.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,c);else{h.sort((m,o)=>m.start-o.start);let p=0;for(let m=1;m<h.length;m++){let o=h[p],y=h[m];y.start<=o.start+o.count+1?o.count=Math.max(o.count,y.start+y.count-o.start):(++p,h[p]=y)}h.length=p+1;for(let m=0,o=h.length;m<o;m++){let y=h[m];i.bufferSubData(f,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let d=e.get(l);d&&(i.deleteBuffer(d.buffer),e.delete(l))}function a(l,d){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=e.get(l);(!c||c.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,d));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,d),f.version=l.version}}return{get:s,remove:r,update:a}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,hm=`vec3 transformedNormal = objectNormal;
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
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Im=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Fm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Om=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,km=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,w0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,og=`#define PHONG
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
}`,lg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,xg=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:kp,alphahash_pars_fragment:Hp,alphamap_fragment:Gp,alphamap_pars_fragment:Vp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:Kp,beginnormal_vertex:$p,bsdfs:jp,iridescence_fragment:Qp,bumpmap_pars_fragment:em,clipping_planes_fragment:tm,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:am,color_pars_vertex:om,color_vertex:lm,common:cm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:fm,emissivemap_fragment:dm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:xm,envmap_common_pars_fragment:vm,envmap_pars_fragment:_m,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Im,envmap_vertex:Mm,fog_vertex:bm,fog_pars_vertex:Sm,fog_fragment:wm,fog_pars_fragment:Tm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Am,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Cm,lights_pars_begin:Pm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Nm,lights_phong_pars_fragment:Um,lights_physical_fragment:zm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:km,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:$m,morphinstance_vertex:jm,morphcolor_vertex:Qm,morphnormal_vertex:e0,morphtarget_pars_vertex:t0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:a0,normal_vertex:o0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:f0,opaque_fragment:d0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:x0,dithering_pars_fragment:v0,roughnessmap_fragment:_0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:b0,shadowmap_vertex:S0,shadowmask_pars_fragment:w0,skinbase_vertex:T0,skinning_pars_vertex:E0,skinning_vertex:A0,skinnormal_vertex:R0,specularmap_fragment:C0,specularmap_pars_fragment:P0,tonemapping_fragment:I0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:z0,uv_vertex:F0,worldpos_vertex:O0,background_vert:B0,background_frag:k0,backgroundCube_vert:H0,backgroundCube_frag:G0,cube_vert:V0,cube_frag:W0,depth_vert:X0,depth_frag:q0,distance_vert:Y0,distance_frag:Z0,equirect_vert:J0,equirect_frag:K0,linedashed_vert:$0,linedashed_frag:j0,meshbasic_vert:Q0,meshbasic_frag:eg,meshlambert_vert:tg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:ag,meshphong_vert:og,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:vg},Ne={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},jn={basic:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:ln([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:ln([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:ln([Ne.points,Ne.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:ln([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:ln([Ne.common,Ne.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:ln([Ne.sprite,Ne.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:ln([Ne.common,Ne.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:ln([Ne.lights,Ne.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};jn.physical={uniforms:ln([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var pl={r:0,b:0,g:0},_g=new ut,Pf=new $e;Pf.set(-1,0,0,0,1,0,0,0,1);function yg(i,e,t,n,s,r){let a=new Ve(0),l=s===!0?0:1,d,f,c=null,h=0,p=null;function m(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let b=v.backgroundBlurriness>0;M=e.get(M,b)}return M}function o(v){let M=!1,b=m(v);b===null?x(a,l):b&&b.isColor&&(x(b,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,M){let b=m(M);b&&b.isCubeTexture?(f===void 0&&(f=new Oe(new ht(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Qi(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=b,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Pf),f.material.toneMapped=ct.getTransfer(b.colorSpace)!==_t,(c!==b||h!==b.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,c=b,h=b.version,p=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(d===void 0&&(d=new Oe(new on(2,2),new Tn({name:"BackgroundMaterial",uniforms:Qi(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=b,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.toneMapped=ct.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),d.material.uniforms.uvTransform.value.copy(b.matrix),(c!==b||h!==b.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,c=b,h=b.version,p=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null))}function x(v,M){v.getRGB(pl,Vc(i)),t.buffers.color.setClear(pl.r,pl.g,pl.b,M,r)}function g(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),l=M,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,x(a,l)},render:o,addToRenderList:y,dispose:g}}function Mg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function l(F,O,J,N,j){let G=!1,Y=h(F,N,J,O);r!==Y&&(r=Y,f(r.object)),G=m(F,N,J,j),G&&o(F,N,J,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(F,O,J,N),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function d(){return i.createVertexArray()}function f(F){return i.bindVertexArray(F)}function c(F){return i.deleteVertexArray(F)}function h(F,O,J,N){let j=N.wireframe===!0,G=n[O.id];G===void 0&&(G={},n[O.id]=G);let Y=F.isInstancedMesh===!0?F.id:0,Q=G[Y];Q===void 0&&(Q={},G[Y]=Q);let L=Q[J.id];L===void 0&&(L={},Q[J.id]=L);let W=L[j];return W===void 0&&(W=p(d()),L[j]=W),W}function p(F){let O=[],J=[],N=[];for(let j=0;j<t;j++)O[j]=0,J[j]=0,N[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:J,attributeDivisors:N,object:F,attributes:{},index:null}}function m(F,O,J,N){let j=r.attributes,G=O.attributes,Y=0,Q=J.getAttributes();for(let L in Q)if(Q[L].location>=0){let T=j[L],U=G[L];if(U===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(U=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(U=F.instanceColor)),T===void 0||T.attribute!==U||U&&T.data!==U.data)return!0;Y++}return r.attributesNum!==Y||r.index!==N}function o(F,O,J,N){let j={},G=O.attributes,Y=0,Q=J.getAttributes();for(let L in Q)if(Q[L].location>=0){let T=G[L];T===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(T=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(T=F.instanceColor));let U={};U.attribute=T,T&&T.data&&(U.data=T.data),j[L]=U,Y++}r.attributes=j,r.attributesNum=Y,r.index=N}function y(){let F=r.newAttributes;for(let O=0,J=F.length;O<J;O++)F[O]=0}function x(F){g(F,0)}function g(F,O){let J=r.newAttributes,N=r.enabledAttributes,j=r.attributeDivisors;J[F]=1,N[F]===0&&(i.enableVertexAttribArray(F),N[F]=1),j[F]!==O&&(i.vertexAttribDivisor(F,O),j[F]=O)}function v(){let F=r.newAttributes,O=r.enabledAttributes;for(let J=0,N=O.length;J<N;J++)O[J]!==F[J]&&(i.disableVertexAttribArray(J),O[J]=0)}function M(F,O,J,N,j,G,Y){Y===!0?i.vertexAttribIPointer(F,O,J,j,G):i.vertexAttribPointer(F,O,J,N,j,G)}function b(F,O,J,N){y();let j=N.attributes,G=J.getAttributes(),Y=O.defaultAttributeValues;for(let Q in G){let L=G[Q];if(L.location>=0){let W=j[Q];if(W===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(W=F.instanceColor)),W!==void 0){let T=W.normalized,U=W.itemSize,z=e.get(W);if(z===void 0)continue;let I=z.buffer,X=z.type,D=z.bytesPerElement,H=X===i.INT||X===i.UNSIGNED_INT||W.gpuType===Po;if(W.isInterleavedBufferAttribute){let k=W.data,$=k.isInterleavedBuffer===!0?k.stride:k.itemSize,se=W.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let re=0;re<L.locationSize;re++)g(L.location+re,k.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let re=0;re<L.locationSize;re++)x(L.location+re);i.bindBuffer(i.ARRAY_BUFFER,I);for(let re=0;re<L.locationSize;re++)M(L.location+re,U/L.locationSize,X,T,$*D,(se+U/L.locationSize*re)*D,H)}else{if(W.isInstancedBufferAttribute){for(let k=0;k<L.locationSize;k++)g(L.location+k,W.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let k=0;k<L.locationSize;k++)x(L.location+k);i.bindBuffer(i.ARRAY_BUFFER,I);for(let k=0;k<L.locationSize;k++)M(L.location+k,U/L.locationSize,X,T,U*D,U/L.locationSize*k*D,H)}}else if(Y!==void 0){let T=Y[Q];if(T!==void 0)switch(T.length){case 2:i.vertexAttrib2fv(L.location,T);break;case 3:i.vertexAttrib3fv(L.location,T);break;case 4:i.vertexAttrib4fv(L.location,T);break;default:i.vertexAttrib1fv(L.location,T)}}}}v()}function E(){R();for(let F in n){let O=n[F];for(let J in O){let N=O[J];for(let j in N){let G=N[j];for(let Y in G)c(G[Y].object),delete G[Y];delete N[j]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let J in O){let N=O[J];for(let j in N){let G=N[j];for(let Y in G)c(G[Y].object),delete G[Y];delete N[j]}}delete n[F.id]}function _(F){for(let O in n){let J=n[O];for(let N in J){let j=J[N];if(j[F.id]===void 0)continue;let G=j[F.id];for(let Y in G)c(G[Y].object),delete G[Y];delete j[F.id]}}}function S(F){for(let O in n){let J=n[O],N=F.isInstancedMesh===!0?F.id:0,j=J[N];if(j!==void 0){for(let G in j){let Y=j[G];for(let Q in Y)c(Y[Q].object),delete Y[Q];delete j[G]}delete J[N],Object.keys(J).length===0&&delete n[O]}}}function R(){P(),a=!0,r!==s&&(r=s,f(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:x,disableUnusedAttributes:v}}function bg(i,e,t){let n;function s(d){n=d}function r(d,f){i.drawArrays(n,d,f),t.update(f,n,1)}function a(d,f,c){c!==0&&(i.drawArraysInstanced(n,d,f,c),t.update(f,n,c))}function l(d,f,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,f,0,c);let p=0;for(let m=0;m<c;m++)p+=f[m];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Sg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==kn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let S=_===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==pn&&_!==An&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",c=d(f);c!==f&&(Ye("WebGLRenderer:",f,"not supported, using",c,"instead."),f=c);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),o=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:d,textureFormatReadable:a,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:o,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:b,maxSamples:E,samples:w}}function wg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,l=new $e,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||n!==0||s;return s=p,n=h.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,m){let o=h.clippingPlanes,y=h.clipIntersection,x=h.clipShadows,g=i.get(h);if(!s||o===null||o.length===0||r&&!x)r?c(null):f();else{let v=r?0:n,M=v*4,b=g.clippingState||null;d.value=b,b=c(o,p,M,m);for(let E=0;E!==M;++E)b[E]=t[E];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,p,m,o){let y=h!==null?h.length:0,x=null;if(y!==0){if(x=d.value,o!==!0||x===null){let g=m+y*4,v=p.matrixWorldInverse;l.getNormalMatrix(v),(x===null||x.length<g)&&(x=new Float32Array(g));for(let M=0,b=m;M!==y;++M,b+=4)a.copy(h[M]).applyMatrix4(v,l),a.normal.toArray(x,b),x[b+3]=a.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var la=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ht(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Ji});r.uniforms.tEquirect.value=t;let a=new Oe(s,r),l=t.minFilter;return t.minFilter===Fn&&(t.minFilter=un),new Bs(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},lf=256,Tg=3,Eg=20,If=256,Lf=16,Ag=3,Rg=new V,Cg=new Ve,gl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Oe(new ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Rg}=r,d=this._renderer;this._setSize(a);let f=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let h=d.autoClear,p=d.autoClearColor,m=d.autoClearDepth,o=d.autoClearStencil,y=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,y===null&&(e.background=d.getClearColor(Cg));let x=new Bs(n,s,c);return x.position.copy(l),x.update(d,e),d.autoClear=h,d.autoClearColor=p,d.autoClearDepth=m,d.autoClearStencil=o,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lf,Ju(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===Hs?this._setSize(e.image.length===0?lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cf(e,!1,!1),n=Math.log2(e)-Tg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$i||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pg(),this._integrationMaterial=Ig());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lf);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Ag)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{let d=l>0?Math.log2(t)+.5*Math.log2(6/(If*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=d,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function cf(i,e,t){return new la(i,{minFilter:Fn,generateMipmaps:e,type:Bn,colorSpace:dr,depthBuffer:t})}function ca(i,e,t){return new Tn({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Qt,blending:Ji,depthTest:!1,depthWrite:!1})}function Pg(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${If}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ig(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lg(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hf(){return ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function uf(){return ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===Ao||m===Ro)if(e.has(p)){let o=e.get(p).texture;return l(o,p.mapping)}else{let o=p.image;if(o&&o.height>0){let y=new la(o.height);return y.fromEquirectangularTexture(i,p),e.set(p,y),p.addEventListener("dispose",f),l(y.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,o=m===Ao||m===Ro,y=m===$i||m===Hs;if(o||y){let x=t.get(p),g=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new gl(i)),x=o?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,t.set(p,x),x.texture;if(x!==void 0)return x.texture;{let v=p.image;return o&&v&&v.height>0||y&&v&&d(v)?(n===null&&(n=new gl(i)),x=o?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,t.set(p,x),p.addEventListener("dispose",c),x.texture):null}}}return p}function l(p,m){return m===Ao?p.mapping=$i:m===Ro&&(p.mapping=Hs),p}function d(p){let m=0,o=6;for(let y=0;y<o;y++)p[y]!==void 0&&m++;return m===o}function f(p){let m=p.target;m.removeEventListener("dispose",f);let o=e.get(m);o!==void 0&&(e.delete(m),o.dispose())}function c(p){let m=p.target;m.removeEventListener("dispose",c);let o=t.get(m);o!==void 0&&(t.delete(m),o.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ng(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ug(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(o=>delete s[o]);function l(o){d(o.target)}function d(o){o.index!==null&&e.remove(o.index);for(let x in o.attributes)e.remove(o.attributes[x]);o.removeEventListener("dispose",l),delete s[o.id],a.unregister(o);let y=r.get(o);y&&(e.remove(y),r.delete(o)),n.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,t.memory.geometries--}function f(o,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function c(o){let y=o.attributes;for(let x in y)e.update(y[x],i.ARRAY_BUFFER)}function h(o){let y=o.index,x=o.attributes.position,g=0;if(x===void 0)return;let v=y!==null?y.array.length:x.array.length/3-1,M=x.count>=65535?Sr:br,b=new M(Math.ceil(v/3)*6,1),E=b.array;if(y!==null){let _=y.array;g=y.version;for(let S=0,R=0;S<v;S+=3){let P=_[S+0],F=_[S+1],O=_[S+2];E[R++]=P,E[R++]=F,E[R++]=F,E[R++]=O,E[R++]=O,E[R++]=P}}else{g=x.version;for(let _=0,S=0;_<v;_+=3){let R=_+0,P=_+1,F=_+2;E[S++]=R,E[S++]=P,E[S++]=P,E[S++]=F,E[S++]=F,E[S++]=R}}b.version=g;let w=r.get(o);w&&e.remove(w),r.set(o,b)}function p(o){let y=r.get(o);if(y){let x=o.index;x!==null&&y.version<x.version&&h(o)}else h(o);return r.get(o)}function m(){for(let o in s){let y=s[o].deref();y!==void 0&&d(y)}}return{get:f,update:c,getWireframeAttribute:p,dispose:m}}function zg(i,e,t){let n;function s(h){n=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function d(h,p){i.drawElements(n,p,r,h*a),t.update(p,n,1)}function f(h,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,h*a,m),t.update(p,n,m))}function c(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,m);let y=0;for(let x=0;x<m;x++)y+=p[x];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=d,this.renderInstances=f,this.renderMultiDraw=c}function Fg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,e,t){let n=new WeakMap,s=new Ct;function r(a,l,d){let f=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=c!==void 0?c.length:0,p=n.get(l);if(p===void 0||p.count!==h){let R=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let m=l.morphAttributes.position!==void 0,o=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],M=0;m===!0&&(M=1),o===!0&&(M=2),y===!0&&(M=3);let b=l.attributes.position.count*M,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*E*4*h),_=new vr(w,b,E,h);_.type=An,_.needsUpdate=!0;let S=M*4;for(let P=0;P<h;P++){let F=x[P],O=g[P],J=v[P],N=b*E*4*P;for(let j=0;j<F.count;j++){let G=j*S;m===!0&&(s.fromBufferAttribute(F,j),w[N+G+0]=s.x,w[N+G+1]=s.y,w[N+G+2]=s.z,w[N+G+3]=0),o===!0&&(s.fromBufferAttribute(O,j),w[N+G+4]=s.x,w[N+G+5]=s.y,w[N+G+6]=s.z,w[N+G+7]=0),y===!0&&(s.fromBufferAttribute(J,j),w[N+G+8]=s.x,w[N+G+9]=s.y,w[N+G+10]=s.z,w[N+G+11]=J.itemSize===4?s.w:1)}}p={count:h,texture:_,size:new ve(b,E)},n.set(l,p),l.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<f.length;y++)m+=f[y];let o=l.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",o),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Bg(i,e,t,n,s){let r=new WeakMap;function a(f){let c=s.render.frame,h=f.geometry,p=e.get(f,h);if(r.get(p)!==c&&(e.update(p),r.set(p,c)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),r.get(f)!==c&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,c))),f.isSkinnedMesh){let m=f.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return p}function l(){r=new WeakMap}function d(f){let c=f.target;c.removeEventListener("dispose",d),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:l}}var kg={[Sc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[Ec]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Cc]:"NEUTRAL_TONE_MAPPING",[Ac]:"CUSTOM_TONE_MAPPING"};function Hg(i,e,t,n,s,r){let a=new vn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,d=null,f=null,c=new Ft;c.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new St([0,2,0,0,2,0],2));let h=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Oe(c,h),m=new Zr(-1,1,1,-1,0,1),o=null,y=null,x=!1,g,v=null,M=[],b=!1;this.setSize=function(E,w){a.setSize(E,w),l!==null&&l.setSize(E,w),d!==null&&d.setSize(E,w);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){M=E,b=M.length>0&&M[0].isRenderPass===!0;let w=a.width,_=a.height;M.length>0&&l===null&&(l=new vn(w,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),d=new vn(w,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&f===null&&(f=new fi(w,_),r===!0&&(f.format=di,f.type=ji)),a.dispose(),a.depthTexture=S?f:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<M.length;R++){let P=M[R];P.setSize&&P.setSize(w,_),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(f)}},this.begin=function(E,w){if(x||E.toneMapping===Kn&&M.length===0)return!1;if(v=w,w!==null){let _=w.width,S=w.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Kn,!0},this.hasRenderPass=function(){return b},this.end=function(E,w){E.toneMapping=g,x=!0;let _=a,S=l;for(let R=0;R<M.length;R++){let P=M[R];P.enabled!==!1&&(P.render(E,S,_,w),P.needsSwap!==!1&&(_=S,S=S===l?d:l))}if(o!==E.outputColorSpace||y!==E.toneMapping){o=E.outputColorSpace,y=E.toneMapping,h.defines={},ct.getTransfer(o)===_t&&(h.defines.SRGB_TRANSFER="");let R=kg[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(p,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),c.dispose(),h.dispose()}}var Df=new fn,Nf=new fi(1,1),Uf=new Pr(1),zf=new vr,Ff=new to,Of=new Cr,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),Wt(t,n)}}function Yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;mf.set(n),i.uniformMatrix3fv(this.addr,!1,mf),Wt(t,n)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;pf.set(n),i.uniformMatrix4fv(this.addr,!1,pf),Wt(t,n)}}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function _l(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_l(Nf):r=Df,t.setTexture2D(e||r,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ff,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_l(Uf):r=Of,t.setTextureCube(e||r,s)}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function ox(i){switch(i){case 5126:return Gg;case 35664:return Vg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return $g;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}function lx(i,e){i.uniform1fv(this.addr,e)}function cx(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function hx(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function ux(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function fx(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dx(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function px(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mx(i,e){i.uniform1iv(this.addr,e)}function gx(i,e){i.uniform2iv(this.addr,e)}function xx(i,e){i.uniform3iv(this.addr,e)}function vx(i,e){i.uniform4iv(this.addr,e)}function _x(i,e){i.uniform1uiv(this.addr,e)}function yx(i,e){i.uniform2uiv(this.addr,e)}function Mx(i,e){i.uniform3uiv(this.addr,e)}function bx(i,e){i.uniform4uiv(this.addr,e)}function Sx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_l(Nf):a=Df;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function wx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ff,r[a])}function Tx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_l(Uf):a=Of;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Ex(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zf,r[a])}function Ax(i){switch(i){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return fx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return _x;case 36294:return yx;case 36295:return Mx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ex}}var Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}},$c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function xf(i,e){i.seq.push(e),i.map[e.id]=e}function Rx(i,e,t){let n=i.name,s=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),a=Yc.lastIndex,l=r[1],d=r[2]==="]",f=r[3];if(d&&(l=l|0),f===void 0||f==="["&&a+2===s){xf(t,f===void 0?new Jc(l,i,e):new Kc(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new $c(l),xf(t,h)),t=h}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),d=e.getUniformLocation(t,l.name);Rx(l,d,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],d=n[l.id];d.needsUpdate!==!1&&l.setValue(e,d.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function vf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cx=37297,Px=0;function Ix(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var _f=new $e;function Lx(i){ct._getMatrix(_f,ct.workingColorSpace,i);let e=`mat3( ${_f.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ix(i.getShaderSource(e),l)}else return r}function Dx(i,e){let t=Lx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nx={[Sc]:"Linear",[wc]:"Reinhard",[Tc]:"Cineon",[Ec]:"ACESFilmic",[Rc]:"AgX",[Cc]:"Neutral",[Ac]:"Custom"};function Ux(i,e){let t=Nx[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new V;function zx(){ct.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function Ox(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function oa(i){return i!==""}function Mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(kx,Hx)}function Hx(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jc(t)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(i){return i.replace(Gx,Vx)}function Vx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Wx={[Kr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Xx(i){return Wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qx={[Hs]:"ENVMAP_MODE_REFRACTION"};function Yx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zx={[$r]:"ENVMAP_BLENDING_MULTIPLY",[Nu]:"ENVMAP_BLENDING_MIX",[Uu]:"ENVMAP_BLENDING_ADD"};function Jx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zx[i.combine]||"ENVMAP_BLENDING_NONE"}function Kx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,d=Xx(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Yx(t),h=Jx(t),p=Fx(t),m=Ox(r),o=s.createProgram(),y,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oa).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oa).join(`
`),x.length>0&&(x+=`
`)):(y=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),x=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?st.tonemapping_pars_fragment:"",t.toneMapping!==Kn?Ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Dx("linearToOutputTexel",t.outputColorSpace),zx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),a=jc(a),a=Mf(a,t),a=bf(a,t),l=jc(l),l=Mf(l,t),l=bf(l,t),a=Sf(a),l=Sf(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=g+y+a,M=g+x+l,b=vf(s,s.VERTEX_SHADER,v),E=vf(s,s.FRAGMENT_SHADER,M);s.attachShader(o,b),s.attachShader(o,E),t.index0AttributeName!==void 0?s.bindAttribLocation(o,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(o,0,"position"),s.linkProgram(o);function w(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(o)||"",O=s.getShaderInfoLog(b)||"",J=s.getShaderInfoLog(E)||"",N=F.trim(),j=O.trim(),G=J.trim(),Y=!0,Q=!0;if(s.getProgramParameter(o,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,o,b,E);else{let L=yf(s,b,"vertex"),W=yf(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(o,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+L+`
`+W)}else N!==""?Ye("WebGLProgram: Program Info Log:",N):(j===""||G==="")&&(Q=!1);Q&&(P.diagnostics={runnable:Y,programLog:N,vertexShader:{log:j,prefix:y},fragmentShader:{log:G,prefix:x}})}s.deleteShader(b),s.deleteShader(E),_=new Vs(s,o),S=Bx(s,o)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(o,Cx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(o),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=o,this.vertexShader=b,this.fragmentShader=E,this}var $x=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=$x++,this.code=e,this.usedTimes=0}};function jx(i){return i===Li||i===ia||i===sa}function Qx(i,e,t,n,s,r){let a=new _r,l=new Qc,d=new Set,f=[],c=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return d.add(_),_===0?"uv":`uv${_}`}function o(_,S,R,P,F,O){let J=P.fog,N=F.geometry,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=e.get(_.envMap||j,G),Q=p[_.type],L=n.precision;_.precision!==null&&(L=n.getMaxPrecision(_.precision),L!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",L,"instead."));let W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,T=W!==void 0?W.length:0,U=0;N.morphAttributes.position!==void 0&&(U=1),N.morphAttributes.normal!==void 0&&(U=2),N.morphAttributes.color!==void 0&&(U=3);let z,I,X,D;if(Q){let De=jn[Q];z=De.vertexShader,I=De.fragmentShader}else{z=_.vertexShader,I=_.fragmentShader;let De=l.getVertexShaderStage(_),bt=l.getFragmentShaderStage(_);l.update(_,De,bt),X=De.id,D=bt.id}let H=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),$=F.isInstancedMesh===!0,se=F.isBatchedMesh===!0,re=!!_.map,be=!!_.matcap,me=!!Y,ee=me&&Y.isPMREMTexture===!0,de=!!_.aoMap,pe=!!_.lightMap,Se=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,Ue=!!_.displacementMap,Ce=!!_.emissiveMap,et=!!_.metalnessMap,rt=!!_.roughnessMap,ft=_.anisotropy>0,K=_.clearcoat>0,Lt=_.diffuseRoughness>0,nt=_.dispersion>0,wt=_.retroreflectivity>0,Pe=_.iridescence>0,Dt=_.sheen>0,qe=_.transmission>0,Ke=ft&&!!_.anisotropyMap,B=K&&!!_.clearcoatMap,A=K&&!!_.clearcoatNormalMap,ne=K&&!!_.clearcoatRoughnessMap,ge=Lt&&!!_.diffuseRoughnessMap,fe=Pe&&!!_.iridescenceMap,we=Pe&&!!_.iridescenceThicknessMap,Ie=Dt&&!!_.sheenColorMap,le=Dt&&!!_.sheenRoughnessMap,ce=!!_.specularMap,Ee=!!_.specularColorMap,q=!!_.specularIntensityMap,he=qe&&!!_.transmissionMap,oe=qe&&!!_.thicknessMap,Ae=!!_.gradientMap,ye=!!_.alphaMap,Te=_.alphaTest>0,We=!!_.alphaHash,it=!!_.extensions,xe=Kn;_.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Xe=ee?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,tt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:z,fragmentShader:I,defines:_.defines,customVertexShaderID:X,customFragmentShaderID:D,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:L,batching:se,batchingColor:se&&F._colorsTexture!==null,instancing:$,instancingColor:$&&F.instanceColor!==null,instancingMorph:$&&F.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:be,envMap:me,envMapMode:me&&Y.mapping,envMapPMREM:ee,envMapMaxLod:ee?Xe.length-1:null,envMapSize:ee?Xe[0].width:null,aoMap:de,lightMap:pe,bumpMap:Se,normalMap:_e,displacementMap:Ue,emissiveMap:Ce,normalMapObjectSpace:_e&&_.normalMapType===Ou,normalMapTangentSpace:_e&&_.normalMapType===ra,packedNormalMap:_e&&_.normalMapType===ra&&jx(_.normalMap.format),metalnessMap:et,roughnessMap:rt,anisotropy:ft,anisotropyMap:Ke,clearcoat:K,clearcoatMap:B,clearcoatNormalMap:A,clearcoatRoughnessMap:ne,diffuseRoughness:Lt,diffuseRoughnessMap:ge,dispersion:nt,retroreflection:wt,iridescence:Pe,iridescenceMap:fe,iridescenceThicknessMap:we,sheen:Dt,sheenColorMap:Ie,sheenRoughnessMap:le,specularMap:ce,specularColorMap:Ee,specularIntensityMap:q,transmission:qe,transmissionMap:he,thicknessMap:oe,gradientMap:Ae,opaque:_.transparent===!1&&_.blending===Ii&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:Te,alphaHash:We,combine:_.combine,mapUv:re&&m(_.map.channel),aoMapUv:de&&m(_.aoMap.channel),lightMapUv:pe&&m(_.lightMap.channel),bumpMapUv:Se&&m(_.bumpMap.channel),normalMapUv:_e&&m(_.normalMap.channel),displacementMapUv:Ue&&m(_.displacementMap.channel),emissiveMapUv:Ce&&m(_.emissiveMap.channel),metalnessMapUv:et&&m(_.metalnessMap.channel),roughnessMapUv:rt&&m(_.roughnessMap.channel),anisotropyMapUv:Ke&&m(_.anisotropyMap.channel),clearcoatMapUv:B&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:le&&m(_.sheenRoughnessMap.channel),specularMapUv:ce&&m(_.specularMap.channel),specularColorMapUv:Ee&&m(_.specularColorMap.channel),specularIntensityMapUv:q&&m(_.specularIntensityMap.channel),transmissionMapUv:he&&m(_.transmissionMap.channel),thicknessMapUv:oe&&m(_.thicknessMap.channel),alphaMapUv:ye&&m(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_e||ft),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(re||ye),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:k,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:U,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===dn,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=d.has(1),tt.vertexUv2s=d.has(2),tt.vertexUv3s=d.has(3),d.clear(),tt}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(x(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=p[_.type],R;if(S){let P=jn[S];R=rf.clone(P.uniforms)}else R=_.uniforms;return R}function M(_,S){let R=c.get(S);return R!==void 0?++R.usedTimes:(R=new Kx(i,S,_,s),f.push(R),c.set(S,R)),R}function b(_){if(--_.usedTimes===0){let S=f.indexOf(_);f[S]=f[f.length-1],f.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){l.remove(_)}function w(){l.dispose()}return{getParameters:o,getProgramCacheKey:y,getUniforms:v,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:f,dispose:w}}function ev(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,d){i.get(a)[l]=d}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ef(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function l(p,m,o,y,x,g){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:m,material:o,materialVariant:a(p),groupOrder:y,renderOrder:p.renderOrder,z:x,group:g},i[e]=v):(v.id=p.id,v.object=p,v.geometry=m,v.material=o,v.materialVariant=a(p),v.groupOrder=y,v.renderOrder=p.renderOrder,v.z=x,v.group=g),e++,v}function d(p,m,o,y,x,g,v){v.reversedDepth===!0&&(x=-x);let M=l(p,m,o,y,x,g);o.transmission>0?n.push(M):o.transparent===!0?s.push(M):t.push(M)}function f(p,m,o,y,x,g){let v=l(p,m,o,y,x,g);o.transmission>0?n.unshift(v):o.transparent===!0?s.unshift(v):t.unshift(v)}function c(p,m){t.length>1&&t.sort(p||tv),n.length>1&&n.sort(m||Tf),s.length>1&&s.sort(m||Tf)}function h(){for(let p=e,m=i.length;p<m;p++){let o=i[p];if(o.id===null)break;o.id=null,o.object=null,o.geometry=null,o.material=null,o.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:d,unshift:f,finish:h,sort:c}}function nv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ef,i.set(n,[a])):s>=r.length?(a=new Ef,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ve};break;case"SpotLight":t={position:new V,direction:new V,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rv=0;function av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ov(i){let e=new iv,t=sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new V);let s=new V,r=new ut,a=new ut;function l(f){let c=0,h=0,p=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let m=0,o=0,y=0,x=0,g=0,v=0,M=0,b=0,E=0,w=0,_=0,S=0,R=0,P=0;f.sort(av);for(let O=0,J=f.length;O<J;O++){let N=f[O],j=N.color,G=N.intensity,Y=N.distance,Q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Li?Q=N.shadow.map.texture:Q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=j.r*G,h+=j.g*G,p+=j.b*G;else if(N.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(N.sh.coefficients[L],G);P++}else if(N.isSunLight){let L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,T=t.get(N);T.shadowIntensity=W.intensity,T.shadowBias=W.bias,T.shadowNormalBias=W.normalBias,T.shadowRadius=W.radius,T.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[o]=T,n.sunShadowMap[o]=Q;let U=W.getViewportCount();for(let z=0;z<U;z++)n.sunShadowMatrix[y+z]=W.getMatrix(z),n.sunShadowCascade[y+z]=W._cascadeData[z];y+=U,o++}n.sun[m]=L,m++}else if(N.isDirectionalLight){let L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,T=t.get(N);T.shadowIntensity=W.intensity,T.shadowBias=W.bias,T.shadowNormalBias=W.normalBias,T.shadowRadius=W.radius,T.shadowMapSize=W.mapSize,n.directionalShadow[x]=T,n.directionalShadowMap[x]=Q,n.directionalShadowMatrix[x]=N.shadow.matrix,E++}n.directional[x]=L,x++}else if(N.isSpotLight){let L=e.get(N);L.position.setFromMatrixPosition(N.matrixWorld),L.color.copy(j).multiplyScalar(G),L.distance=Y,L.coneCos=Math.cos(N.angle),L.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),L.decay=N.decay,n.spot[v]=L;let W=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,W.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[v]=W.matrix,N.castShadow){let T=t.get(N);T.shadowIntensity=W.intensity,T.shadowBias=W.bias,T.shadowNormalBias=W.normalBias,T.shadowRadius=W.radius,T.shadowMapSize=W.mapSize,n.spotShadow[v]=T,n.spotShadowMap[v]=Q,_++}v++}else if(N.isRectAreaLight){let L=e.get(N);L.color.copy(j).multiplyScalar(G),L.halfWidth.set(N.width*.5,0,0),L.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=L,M++}else if(N.isPointLight){let L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),L.distance=N.distance,L.decay=N.decay,N.castShadow){let W=N.shadow,T=t.get(N);T.shadowIntensity=W.intensity,T.shadowBias=W.bias,T.shadowNormalBias=W.normalBias,T.shadowRadius=W.radius,T.shadowMapSize=W.mapSize,T.shadowCameraNear=W.camera.near,T.shadowCameraFar=W.camera.far,n.pointShadow[g]=T,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=N.shadow.matrix,w++}n.point[g]=L,g++}else if(N.isHemisphereLight){let L=e.get(N);L.skyColor.copy(N.color).multiplyScalar(G),L.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[b]=L,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=p;let F=n.hash;(F.sunLength!==m||F.directionalLength!==x||F.pointLength!==g||F.spotLength!==v||F.rectAreaLength!==M||F.hemiLength!==b||F.numSunShadows!==o||F.numDirectionalShadows!==E||F.numPointShadows!==w||F.numSpotShadows!==_||F.numSpotMaps!==S||F.numLightProbes!==P)&&(n.sun.length=m,n.directional.length=x,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=b,n.sunShadow.length=o,n.sunShadowMap.length=o,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,F.sunLength=m,F.directionalLength=x,F.pointLength=g,F.spotLength=v,F.rectAreaLength=M,F.hemiLength=b,F.numSunShadows=o,F.numDirectionalShadows=E,F.numPointShadows=w,F.numSpotShadows=_,F.numSpotMaps=S,F.numLightProbes=P,n.version=rv++)}function d(f,c){let h=0,p=0,m=0,o=0,y=0,x=0,g=c.matrixWorldInverse;for(let v=0,M=f.length;v<M;v++){let b=f[v];if(b.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(b.isSpotLight){let E=n.spot[o];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),o++}else if(b.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),m++}else if(b.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),x++}}}return{setup:l,setupView:d,state:n}}function Af(i){let e=new ov(i),t=[],n=[],s=[];function r(h){c.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){n.push(h)}function d(){e.setup(t),s.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function f(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:d,setupLightsView:f,pushLight:a,pushShadow:l}}function lv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Af(i),e.set(s,[l])):r>=a.length?(l=new Af(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],fv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Rf=new ut,aa=new V,Zc=new V;function dv(i,e,t){let n=new wi,s=new ve,r=new ve,a=new Ct,l=new po,d=new mo,f={},c=t.maxTextureSize,h={[Pi]:Qt,[Qt]:Pi,[dn]:dn},p=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let o=new Ft;o.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Oe(o,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let g=this.type;this.render=function(w,_,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===mu&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let R=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let J=g!==this.type;J&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(j=>j.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,j=w.length;N<j;N++){let G=w[N],Y=G.shadow;if(Y===void 0){Ye("WebGLShadowMap:",G,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let Q=Y.getFrameExtents();s.multiply(Q),r.copy(Y.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Q.x),s.x=r.x*Q.x,Y.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Q.y),s.y=r.y*Q.y,Y.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=L,Y.map===null||J===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===ks){if(G.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new vn(s.x,s.y,{format:Li,type:Bn,minFilter:un,magFilter:un,generateMipmaps:!1}),Y.map.texture.name=G.name+".shadowMap",Y.map.depthTexture=new fi(s.x,s.y,An),Y.map.depthTexture.name=G.name+".shadowMapDepth",Y.map.depthTexture.format=hi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Jt,Y.map.depthTexture.magFilter=Jt}else G.isPointLight?(Y.map=new la(s.x),Y.map.depthTexture=new Pr(s.x,On)):(Y.map=new vn(s.x,s.y),Y.map.depthTexture=new fi(s.x,s.y,On)),Y.map.depthTexture.name=G.name+".shadowMap",Y.map.depthTexture.format=hi,this.type===Kr?(Y.map.depthTexture.compareFunction=L?Oc:Fc,Y.map.depthTexture.minFilter=un,Y.map.depthTexture.magFilter=un):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Jt,Y.map.depthTexture.magFilter=Jt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let W=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();G.isPointLight!==!0&&Y.updateMatrices(G,S);let T=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let U=0;U<W;U++){let z=Y.getCamera(U);if(G.isPointLight){let I=Y.camera,X=Y.matrix,D=G.distance||I.far;D!==I.far&&(I.far=D,I.updateProjectionMatrix()),aa.setFromMatrixPosition(G.matrixWorld),I.position.copy(aa),Zc.copy(I.position),Zc.add(uv[U]),I.up.copy(fv[U]),I.lookAt(Zc),I.updateMatrixWorld(),X.makeTranslation(-aa.x,-aa.y,-aa.z),Rf.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Rf,I.coordinateSystem,I.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,U),i.clear();else{U===0&&(i.setRenderTarget(Y.map),i.clear());let I=Y.getViewport(U);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),O.viewport(a)}n=Y.getFrustum(U),b(_,S,z,G,T,this.type)}Y.isPointLightShadow!==!0&&this.type===ks&&v(Y,S),Y.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(R,P,F)};function v(w,_){let S=e.update(y);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new vn(s.x,s.y,{format:Li,type:Bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,p,y,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,m,y,null)}function M(w,_,S,R){let P=null,F=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)P=F;else if(P=S.isPointLight===!0?d:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=P.uuid,J=_.uuid,N=f[O];N===void 0&&(N={},f[O]=N);let j=N[J];j===void 0&&(j=P.clone(),N[J]=j,_.addEventListener("dispose",E)),P=j}if(P.visible=_.visible,P.wireframe=_.wireframe,R===ks?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:h[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=i.properties.get(P);O.light=S}return P}function b(w,_,S,R,P,F){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===ks)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let N=e.update(w),j=w.material;if(Array.isArray(j)){let G=N.groups;for(let Y=0,Q=G.length;Y<Q;Y++){let L=G[Y],W=j[L.materialIndex];if(W&&W.visible){let T=M(w,W,R,F);w.onBeforeShadow(i,w,_,S,N,T,L),i.renderBufferDirect(S,null,N,T,w,L),w.onAfterShadow(i,w,_,S,N,T,L)}}}else if(j.visible){let G=M(w,j,R,F);w.onBeforeShadow(i,w,_,S,N,G,null),i.renderBufferDirect(S,null,N,G,w,null),w.onAfterShadow(i,w,_,S,N,G,null)}}let J=w.children;for(let N=0,j=J.length;N<j;N++)b(J[N],_,S,R,P,F)}function E(w){w.target.removeEventListener("dispose",E);for(let S in f){let R=f[S],P=w.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function pv(i,e){function t(){let q=!1,he=new Ct,oe=null,Ae=new Ct(0,0,0,0);return{setMask:function(ye){oe!==ye&&!q&&(i.colorMask(ye,ye,ye,ye),oe=ye)},setLocked:function(ye){q=ye},setClear:function(ye,Te,We,it,xe){xe===!0&&(ye*=it,Te*=it,We*=it),he.set(ye,Te,We,it),Ae.equals(he)===!1&&(i.clearColor(ye,Te,We,it),Ae.copy(he))},reset:function(){q=!1,oe=null,Ae.set(-1,0,0,0)}}}function n(){let q=!1,he=!1,oe=null,Ae=null,ye=null;return{setReversed:function(Te){if(he!==Te){let We=e.get("EXT_clip_control");Te?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),he=Te;let it=ye;ye=null,this.setClear(it)}},getReversed:function(){return he},setTest:function(Te){Te?k(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!q&&(i.depthMask(Te),oe=Te)},setFunc:function(Te){if(he&&(Te=Zu[Te]),Ae!==Te){switch(Te){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Te}},setLocked:function(Te){q=Te},setClear:function(Te){ye!==Te&&(ye=Te,he&&(Te=1-Te),i.clearDepth(Te))},reset:function(){q=!1,oe=null,Ae=null,ye=null,he=!1}}}function s(){let q=!1,he=null,oe=null,Ae=null,ye=null,Te=null,We=null,it=null,xe=null;return{setTest:function(Xe){q||(Xe?k(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Xe){he!==Xe&&!q&&(i.stencilMask(Xe),he=Xe)},setFunc:function(Xe,tt,De){(oe!==Xe||Ae!==tt||ye!==De)&&(i.stencilFunc(Xe,tt,De),oe=Xe,Ae=tt,ye=De)},setOp:function(Xe,tt,De){(Te!==Xe||We!==tt||it!==De)&&(i.stencilOp(Xe,tt,De),Te=Xe,We=tt,it=De)},setLocked:function(Xe){q=Xe},setClear:function(Xe){xe!==Xe&&(i.clearStencil(Xe),xe=Xe)},reset:function(){q=!1,he=null,oe=null,Ae=null,ye=null,Te=null,We=null,it=null,xe=null}}}let r=new t,a=new n,l=new s,d={},f=new WeakMap,c={},h={},p={},m=new WeakMap,o=[],y=null,x=!1,g=null,v=null,M=null,b=null,E=null,w=null,_=null,S=new Ve(0,0,0),R=0,P=!1,F=null,O=null,J=null,N=null,j=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,Q=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(L)[1]),Y=Q>=1):L.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),Y=Q>=2);let W=null,T={},U=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),I=new Ct().fromArray(U),X=new Ct().fromArray(z);function D(q,he,oe,Ae){let ye=new Uint8Array(4),Te=i.createTexture();i.bindTexture(q,Te),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<oe;We++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(he+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Te}let H={};H[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),k(i.DEPTH_TEST),a.setFunc(Ts),Se(!1),_e(vc),k(i.CULL_FACE),de(Ji);function k(q){c[q]!==!0&&(i.enable(q),c[q]=!0)}function $(q){c[q]!==!1&&(i.disable(q),c[q]=!1)}function se(q,he){return p[q]!==he?(i.bindFramebuffer(q,he),p[q]=he,q===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=he),q===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=he),!0):!1}function re(q,he){let oe=o,Ae=!1;if(q){oe=m.get(he),oe===void 0&&(oe=[],m.set(he,oe));let ye=q.textures;if(oe.length!==ye.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,We=ye.length;Te<We;Te++)oe[Te]=i.COLOR_ATTACHMENT0+Te;oe.length=ye.length,Ae=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(oe)}function be(q){return y!==q?(i.useProgram(q),y=q,!0):!1}let me={[Ki]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[vu]:i.FUNC_REVERSE_SUBTRACT};me[_u]=i.MIN,me[yu]=i.MAX;let ee={[Mu]:i.ZERO,[bu]:i.ONE,[Su]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Cu]:i.SRC_ALPHA_SATURATE,[Au]:i.DST_COLOR,[Tu]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[Ru]:i.ONE_MINUS_DST_COLOR,[Eu]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Iu]:i.ONE_MINUS_CONSTANT_COLOR,[Lu]:i.CONSTANT_ALPHA,[Du]:i.ONE_MINUS_CONSTANT_ALPHA};function de(q,he,oe,Ae,ye,Te,We,it,xe,Xe){if(q===Ji){x===!0&&($(i.BLEND),x=!1);return}if(x===!1&&(k(i.BLEND),x=!0),q!==gu){if(q!==g||Xe!==P){if((v!==Ki||E!==Ki)&&(i.blendEquation(i.FUNC_ADD),v=Ki,E=Ki),Xe)switch(q){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",q);break}else switch(q){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _c:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",q);break}M=null,b=null,w=null,_=null,S.set(0,0,0),R=0,g=q,P=Xe}return}ye=ye||he,Te=Te||oe,We=We||Ae,(he!==v||ye!==E)&&(i.blendEquationSeparate(me[he],me[ye]),v=he,E=ye),(oe!==M||Ae!==b||Te!==w||We!==_)&&(i.blendFuncSeparate(ee[oe],ee[Ae],ee[Te],ee[We]),M=oe,b=Ae,w=Te,_=We),(it.equals(S)===!1||xe!==R)&&(i.blendColor(it.r,it.g,it.b,xe),S.copy(it),R=xe),g=q,P=!1}function pe(q,he){q.side===dn?$(i.CULL_FACE):k(i.CULL_FACE);let oe=q.side===Qt;he&&(oe=!oe),Se(oe),q.blending===Ii&&q.transparent===!1?de(Ji):de(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ae=q.stencilWrite;l.setTest(Ae),Ae&&(l.setMask(q.stencilWriteMask),l.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),l.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ce(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(q){F!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),F=q)}function _e(q){q!==du?(k(i.CULL_FACE),q!==O&&(q===vc?i.cullFace(i.BACK):q===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),O=q}function Ue(q){q!==J&&(Y&&i.lineWidth(q),J=q)}function Ce(q,he,oe){q?(k(i.POLYGON_OFFSET_FILL),(N!==he||j!==oe)&&(N=he,j=oe,a.getReversed()&&(he=-he,oe=-oe),i.polygonOffset(he,oe))):$(i.POLYGON_OFFSET_FILL)}function et(q){q?k(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function rt(q){q===void 0&&(q=i.TEXTURE0+G-1),W!==q&&(i.activeTexture(q),W=q)}function ft(q,he,oe){oe===void 0&&(W===null?oe=i.TEXTURE0+G-1:oe=W);let Ae=T[oe];Ae===void 0&&(Ae={type:void 0,texture:void 0},T[oe]=Ae),(Ae.type!==q||Ae.texture!==he)&&(W!==oe&&(i.activeTexture(oe),W=oe),i.bindTexture(q,he||H[q]),Ae.type=q,Ae.texture=he)}function K(){let q=T[W];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function wt(){try{i.texSubImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Ke(){try{i.texStorage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function B(){try{i.texStorage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function A(){try{i.texImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function ne(){try{i.texImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function ge(q){return h[q]!==void 0?h[q]:i.getParameter(q)}function fe(q,he){h[q]!==he&&(i.pixelStorei(q,he),h[q]=he)}function we(q){I.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),I.copy(q))}function Ie(q){X.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),X.copy(q))}function le(q,he){let oe=f.get(he);oe===void 0&&(oe=new WeakMap,f.set(he,oe));let Ae=oe.get(q);Ae===void 0&&(Ae=i.getUniformBlockIndex(he,q.name),i.uniformBlockBinding(he,Ae,Ae),oe.set(q,Ae))}function ce(q,he,oe){let ye=f.get(he).get(q);d[ye]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,oe),d[ye]=oe)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},h={},W=null,T={},p={},d={},m=new WeakMap,o=[],y=null,x=!1,g=null,v=null,M=null,b=null,E=null,w=null,_=null,S=new Ve(0,0,0),R=0,P=!1,F=null,O=null,J=null,N=null,j=null,I.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:k,disable:$,bindFramebuffer:se,drawBuffers:re,useProgram:be,setBlending:de,setMaterial:pe,setFlipSided:Se,setCullFace:_e,setLineWidth:Ue,setPolygonOffset:Ce,setScissorTest:et,activeTexture:rt,bindTexture:ft,unbindTexture:K,compressedTexImage2D:Lt,compressedTexImage3D:nt,texImage2D:A,texImage3D:ne,pixelStorei:fe,getParameter:ge,updateUBOMapping:le,uniformBlockBinding:ce,texStorage2D:Ke,texStorage3D:B,texSubImage2D:wt,texSubImage3D:Pe,compressedTexSubImage2D:Dt,compressedTexSubImage3D:qe,scissor:we,viewport:Ie,reset:Ee}}function mv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ve,c=new WeakMap,h=new Set,p,m=new WeakMap,o=new Set,y=new FinalizationRegistry(B=>o.delete(B)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,A){return x?new OffscreenCanvas(B,A):mr("canvas")}function v(B,A,ne){let ge=1,fe=Ke(B);if((fe.width>ne||fe.height>ne)&&(ge=ne/Math.max(fe.width,fe.height)),ge<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let we=Math.floor(ge*fe.width),Ie=Math.floor(ge*fe.height);p===void 0&&(p=g(we,Ie));let le=A?g(we,Ie):p;return le.width=we,le.height=Ie,le.getContext("2d").drawImage(B,0,0,we,Ie),Ye("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+we+"x"+Ie+")."),le}else return"data"in B&&Ye("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),B;return B}function M(B){return B.generateMipmaps}function b(B){i.generateMipmap(B)}function E(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(B,A,ne,ge,fe,we=!1){if(B!==null){if(i[B]!==void 0)return i[B];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ie;ge&&(Ie=e.get("EXT_texture_norm16"),Ie||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=A;if(A===i.RED&&(ne===i.FLOAT&&(le=i.R32F),ne===i.HALF_FLOAT&&(le=i.R16F),ne===i.UNSIGNED_BYTE&&(le=i.R8),ne===i.UNSIGNED_SHORT&&Ie&&(le=Ie.R16_EXT),ne===i.SHORT&&Ie&&(le=Ie.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(le=i.R8UI),ne===i.UNSIGNED_SHORT&&(le=i.R16UI),ne===i.UNSIGNED_INT&&(le=i.R32UI),ne===i.BYTE&&(le=i.R8I),ne===i.SHORT&&(le=i.R16I),ne===i.INT&&(le=i.R32I)),A===i.RG&&(ne===i.FLOAT&&(le=i.RG32F),ne===i.HALF_FLOAT&&(le=i.RG16F),ne===i.UNSIGNED_BYTE&&(le=i.RG8),ne===i.UNSIGNED_SHORT&&Ie&&(le=Ie.RG16_EXT),ne===i.SHORT&&Ie&&(le=Ie.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(le=i.RG8UI),ne===i.UNSIGNED_SHORT&&(le=i.RG16UI),ne===i.UNSIGNED_INT&&(le=i.RG32UI),ne===i.BYTE&&(le=i.RG8I),ne===i.SHORT&&(le=i.RG16I),ne===i.INT&&(le=i.RG32I)),A===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(le=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(le=i.RGB16UI),ne===i.UNSIGNED_INT&&(le=i.RGB32UI),ne===i.BYTE&&(le=i.RGB8I),ne===i.SHORT&&(le=i.RGB16I),ne===i.INT&&(le=i.RGB32I)),A===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),ne===i.UNSIGNED_INT&&(le=i.RGBA32UI),ne===i.BYTE&&(le=i.RGBA8I),ne===i.SHORT&&(le=i.RGBA16I),ne===i.INT&&(le=i.RGBA32I)),A===i.RGB&&(ne===i.UNSIGNED_SHORT&&Ie&&(le=Ie.RGB16_EXT),ne===i.SHORT&&Ie&&(le=Ie.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),A===i.RGBA){let ce=we?pr:ct.getTransfer(fe);ne===i.FLOAT&&(le=i.RGBA32F),ne===i.HALF_FLOAT&&(le=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(le=ce===_t?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Ie&&(le=Ie.RGBA16_EXT),ne===i.SHORT&&Ie&&(le=Ie.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(B,A){let ne;return B?A===null||A===On||A===ji?ne=i.DEPTH24_STENCIL8:A===An?ne=i.DEPTH32F_STENCIL8:A===Gs&&(ne=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===On||A===ji?ne=i.DEPTH_COMPONENT24:A===An?ne=i.DEPTH_COMPONENT32F:A===Gs&&(ne=i.DEPTH_COMPONENT16),ne}function S(B,A){return M(B)===!0||B.isFramebufferTexture&&B.minFilter!==Jt&&B.minFilter!==un?Math.log2(Math.max(A.width,A.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?A.mipmaps.length:1}function R(B){let A=new WeakRef(B);n.get(B).__ref=A,o.add(A),y.register(B,A,A)}function P(B){let A=n.get(B).__ref;A!==void 0&&(o.delete(A),y.unregister(A))}function F(B){J(B.target)}function O(B){N(B.target)}function J(B){B.removeEventListener("dispose",F),P(B),G(B),B.isVideoTexture&&c.delete(B),B.isHTMLTexture&&h.delete(B)}function N(B){B.removeEventListener("dispose",O),P(B),Q(B)}function j(){for(let B of o){let A=B.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):J(A))}o.clear(),h.clear()}function G(B){let A=n.get(B);if(A.__webglInit===void 0)return;let ne=B.source,ge=m.get(ne);if(ge){let fe=ge[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&Y(B),Object.keys(ge).length===0&&m.delete(ne)}n.remove(B)}function Y(B){let A=n.get(B);i.deleteTexture(A.__webglTexture);let ne=B.source,ge=m.get(ne);delete ge[A.__cacheKey],a.memory.textures--}function Q(B){let A=n.get(B);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ne=B.depthTexture;if(ne&&ne.renderTarget===B&&J(ne),B.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(A.__webglFramebuffer[fe]))for(let we=0;we<A.__webglFramebuffer[fe].length;we++)i.deleteFramebuffer(A.__webglFramebuffer[fe][we]);else i.deleteFramebuffer(A.__webglFramebuffer[fe]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[fe])}else{if(Array.isArray(A.__webglFramebuffer))for(let fe=0;fe<A.__webglFramebuffer.length;fe++)i.deleteFramebuffer(A.__webglFramebuffer[fe]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let fe=0;fe<A.__webglColorRenderbuffer.length;fe++)A.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[fe]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ge=B.textures;for(let fe=0,we=ge.length;fe<we;fe++){let Ie=n.get(ge[fe]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(ge[fe])}n.remove(B)}let L=0;function W(){L=0}function T(){return L}function U(B){L=B}function z(){let B=L;return B>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,B}function I(B){let A=[];return A.push(B.wrapS),A.push(B.wrapT),A.push(B.wrapR||0),A.push(B.magFilter),A.push(B.minFilter),A.push(B.anisotropy),A.push(B.internalFormat),A.push(B.format),A.push(B.type),A.push(B.generateMipmaps),A.push(B.mipmapsAutoUpdate),A.push(B.premultiplyAlpha),A.push(B.flipY),A.push(B.unpackAlignment),A.push(B.colorSpace),A.join()}function X(B,A){let ne=n.get(B);if(B.isVideoTexture&&Dt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ne.__version!==B.version){let ge=B.image;if(ge===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(ne,B,A);return}}else B.isExternalTexture&&(ne.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+A)}function D(B,A){let ne=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){pe(ne,B,A);return}else B.isExternalTexture&&(ne.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+A)}function H(B,A){let ne=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){pe(ne,B,A);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+A)}function k(B,A){let ne=n.get(B);if(B.version>0&&ne.__version!==B.version){Se(ne,B,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+A)}let $={[Ka]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},se={[Jt]:i.NEAREST,[zu]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},re={[ku]:i.NEVER,[Bc]:i.ALWAYS,[Hu]:i.LESS,[Fc]:i.LEQUAL,[Gu]:i.EQUAL,[Oc]:i.GEQUAL,[Vu]:i.GREATER,[Wu]:i.NOTEQUAL};function be(B,A){if(A.type===An&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===un||A.magFilter===Co||A.magFilter===jr||A.magFilter===Fn||A.minFilter===un||A.minFilter===Co||A.minFilter===jr||A.minFilter===Fn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,$[A.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,$[A.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,$[A.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,se[A.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,se[A.minFilter]),A.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,re[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Jt||A.minFilter!==jr&&A.minFilter!==Fn||A.type===An&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function me(B,A){let ne=!1;B.__webglInit===void 0&&(B.__webglInit=!0,A.addEventListener("dispose",F),R(A));let ge=A.source,fe=m.get(ge);fe===void 0&&(fe={},m.set(ge,fe));let we=I(A);if(we!==B.__cacheKey){fe[we]===void 0&&(fe[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),fe[we].usedTimes++;let Ie=fe[B.__cacheKey];Ie!==void 0&&(fe[B.__cacheKey].usedTimes--,Ie.usedTimes===0&&Y(A)),B.__cacheKey=we,B.__webglTexture=fe[we].texture}return ne}function ee(B,A,ne){return Math.floor(Math.floor(B/ne)/A)}function de(B,A,ne,ge){let we=B.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ne,ge,A.data);else{we.sort((q,he)=>q.start-he.start);let Ie=0;for(let q=1;q<we.length;q++){let he=we[Ie],oe=we[q],Ae=he.start+he.count,ye=ee(oe.start,A.width,4),Te=ee(he.start,A.width,4);oe.start<=Ae+1&&ye===Te&&ee(oe.start+oe.count-1,A.width,4)===ye?he.count=Math.max(he.count,oe.start+oe.count-he.start):(++Ie,we[Ie]=oe)}we.length=Ie+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let q=0,he=we.length;q<he;q++){let oe=we[q],Ae=Math.floor(oe.start/4),ye=Math.ceil(oe.count/4),Te=Ae%A.width,We=Math.floor(Ae/A.width),it=ye,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Te,We,it,xe,ne,ge,A.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function pe(B,A,ne){let ge=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=i.TEXTURE_3D);let fe=me(B,A),we=A.source;t.bindTexture(ge,B.__webglTexture,i.TEXTURE0+ne);let Ie=n.get(we);if(we.version!==Ie.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let xe=ct.getPrimaries(ct.workingColorSpace),Xe=A.colorSpace===Hn?null:ct.getPrimaries(A.colorSpace),tt=A.colorSpace===Hn||xe===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ce=v(A.image,!1,s.maxTextureSize);ce=qe(A,ce);let Ee=r.convert(A.format,A.colorSpace),q=r.convert(A.type),he=w(A.internalFormat,Ee,q,A.normalized,A.colorSpace,A.isVideoTexture);be(ge,A);let oe,Ae=A.mipmaps,ye=A.isVideoTexture!==!0,Te=Ie.__version===void 0||fe===!0,We=we.dataReady,it=S(A,ce);if(A.isDepthTexture)he=_(A.format===di,A.type),Te&&(ye?t.texStorage2D(i.TEXTURE_2D,1,he,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Ee,q,null));else if(A.isDataTexture)if(Ae.length>0){ye&&Te&&t.texStorage2D(i.TEXTURE_2D,it,he,Ae[0].width,Ae[0].height);for(let xe=0,Xe=Ae.length;xe<Xe;xe++)oe=Ae[xe],ye?We&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,oe.width,oe.height,Ee,q,oe.data):t.texImage2D(i.TEXTURE_2D,xe,he,oe.width,oe.height,0,Ee,q,oe.data);A.generateMipmaps=!1}else ye?(Te&&t.texStorage2D(i.TEXTURE_2D,it,he,ce.width,ce.height),We&&de(A,ce,Ee,q)):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Ee,q,ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ye&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,he,Ae[0].width,Ae[0].height,ce.depth);for(let xe=0,Xe=Ae.length;xe<Xe;xe++)if(oe=Ae[xe],A.format!==kn)if(Ee!==null)if(ye){if(We)if(A.layerUpdates.size>0){let tt=qc(oe.width,oe.height,A.format,A.type);for(let De of A.layerUpdates){let bt=oe.data.subarray(De*tt/oe.data.BYTES_PER_ELEMENT,(De+1)*tt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,De,oe.width,oe.height,1,Ee,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,oe.width,oe.height,ce.depth,Ee,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,he,oe.width,oe.height,ce.depth,0,oe.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,oe.width,oe.height,ce.depth,Ee,q,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,he,oe.width,oe.height,ce.depth,0,Ee,q,oe.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ye&&Te&&t.texStorage2D(i.TEXTURE_2D,it,he,Ae[0].width,Ae[0].height);for(let xe=0,Xe=Ae.length;xe<Xe;xe++)oe=Ae[xe],A.format!==kn?Ee!==null?ye?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,oe.width,oe.height,Ee,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,he,oe.width,oe.height,0,oe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?We&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,oe.width,oe.height,Ee,q,oe.data):t.texImage2D(i.TEXTURE_2D,xe,he,oe.width,oe.height,0,Ee,q,oe.data)}else if(A.isDataArrayTexture)if(ye){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,he,ce.width,ce.height,ce.depth),We)if(A.layerUpdates.size>0){let xe=qc(ce.width,ce.height,A.format,A.type);for(let Xe of A.layerUpdates){let tt=ce.data.subarray(Xe*xe/ce.data.BYTES_PER_ELEMENT,(Xe+1)*xe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,ce.width,ce.height,1,Ee,q,tt)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ee,q,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,ce.width,ce.height,ce.depth,0,Ee,q,ce.data);else if(A.isData3DTexture)ye?(Te&&t.texStorage3D(i.TEXTURE_3D,it,he,ce.width,ce.height,ce.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ee,q,ce.data)):t.texImage3D(i.TEXTURE_3D,0,he,ce.width,ce.height,ce.depth,0,Ee,q,ce.data);else if(A.isFramebufferTexture){if(Te)if(ye)t.texStorage2D(i.TEXTURE_2D,it,he,ce.width,ce.height);else{let xe=ce.width,Xe=ce.height;for(let tt=0;tt<it;tt++)t.texImage2D(i.TEXTURE_2D,tt,he,xe,Xe,0,Ee,q,null),xe>>=1,Xe>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),ce.parentNode!==xe){xe.appendChild(ce),h.add(A),xe.onpaint=Xe=>{let tt=Xe.changedElements;for(let De of h)tt.includes(De.image)&&(De.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let tt=i.RGBA,De=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,De,bt,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(ye&&Te){let xe=Ke(Ae[0]);t.texStorage2D(i.TEXTURE_2D,it,he,xe.width,xe.height)}for(let xe=0,Xe=Ae.length;xe<Xe;xe++)oe=Ae[xe],ye?We&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ee,q,oe):t.texImage2D(i.TEXTURE_2D,xe,he,Ee,q,oe);A.generateMipmaps=!1}else if(ye){if(Te){let xe=Ke(ce);t.texStorage2D(i.TEXTURE_2D,it,he,xe.width,xe.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,q,ce)}else t.texImage2D(i.TEXTURE_2D,0,he,Ee,q,ce);M(A)&&A.mipmapsAutoUpdate===!0&&b(ge),Ie.__version=we.version,A.onUpdate&&A.onUpdate(A)}B.__version=A.version}function Se(B,A,ne){if(A.image.length!==6)return;let ge=me(B,A),fe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+ne);let we=n.get(fe);if(fe.version!==we.__version||ge===!0){t.activeTexture(i.TEXTURE0+ne);let Ie=ct.getPrimaries(ct.workingColorSpace),le=A.colorSpace===Hn?null:ct.getPrimaries(A.colorSpace),ce=A.colorSpace===Hn||Ie===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ee=A.isCompressedTexture||A.image[0].isCompressedTexture,q=A.image[0]&&A.image[0].isDataTexture,he=[];for(let De=0;De<6;De++)!Ee&&!q?he[De]=v(A.image[De],!0,s.maxCubemapSize):he[De]=q?A.image[De].image:A.image[De],he[De]=qe(A,he[De]);let oe=he[0],Ae=r.convert(A.format,A.colorSpace),ye=r.convert(A.type),Te=w(A.internalFormat,Ae,ye,A.normalized,A.colorSpace),We=A.isVideoTexture!==!0,it=we.__version===void 0||ge===!0,xe=fe.dataReady,Xe=S(A,oe);be(i.TEXTURE_CUBE_MAP,A);let tt;if(A.isDepthTexture){if(Te=_(A.format===di,A.type),it)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,oe.width,oe.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Te,oe.width,oe.height,0,Ae,ye,null)}else if(Ee){We&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Te,oe.width,oe.height);for(let De=0;De<6;De++){tt=he[De].mipmaps;for(let bt=0;bt<tt.length;bt++){let Xt=tt[bt];A.format!==kn?Ae!==null?We?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,bt,0,0,Xt.width,Xt.height,Ae,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,bt,Te,Xt.width,Xt.height,0,Xt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,bt,0,0,Xt.width,Xt.height,Ae,ye,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,bt,Te,Xt.width,Xt.height,0,Ae,ye,Xt.data)}}}else{if(tt=A.mipmaps,We&&it){tt.length>0&&Xe++;let De=Ke(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Te,De.width,De.height)}for(let De=0;De<6;De++)if(q){We?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,he[De].width,he[De].height,Ae,ye,he[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Te,he[De].width,he[De].height,0,Ae,ye,he[De].data);for(let bt=0;bt<tt.length;bt++){let xi=tt[bt].image[De].image;We?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,bt+1,0,0,xi.width,xi.height,Ae,ye,xi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,bt+1,Te,xi.width,xi.height,0,Ae,ye,xi.data)}}else{We?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Ae,ye,he[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Te,Ae,ye,he[De]);for(let bt=0;bt<tt.length;bt++){let Xt=tt[bt];We?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,bt+1,0,0,Ae,ye,Xt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,bt+1,Te,Ae,ye,Xt.image[De])}}}M(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),we.__version=fe.version,A.onUpdate&&A.onUpdate(A)}B.__version=A.version}function _e(B,A,ne,ge,fe,we){let Ie=r.convert(ne.format,ne.colorSpace),le=r.convert(ne.type),ce=w(ne.internalFormat,Ie,le,ne.normalized,ne.colorSpace),Ee=n.get(A),q=n.get(ne);if(q.__renderTarget=A,!Ee.__hasExternalTextures){let he=Math.max(1,A.width>>we),oe=Math.max(1,A.height>>we);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,we,ce,he,oe,A.depth,0,Ie,le,null):t.texImage2D(fe,we,ce,he,oe,0,Ie,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),Pe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,fe,q.__webglTexture,0,wt(A)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,fe,q.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(B,A,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,B),A.depthBuffer){let ge=A.depthTexture,fe=ge&&ge.isDepthTexture?ge.type:null,we=_(A.stencilBuffer,fe),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(A),we,A.width,A.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(A),we,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,we,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,B)}else{let ge=A.textures;for(let fe=0;fe<ge.length;fe++){let we=ge[fe],Ie=r.convert(we.format,we.colorSpace),le=r.convert(we.type),ce=w(we.internalFormat,Ie,le,we.normalized,we.colorSpace);Pe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(A),ce,A.width,A.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(A),ce,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ce,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(B,A,ne){let ge=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(A.depthTexture);fe.__renderTarget=A;let we=ge?A.depthTexture.image[0]:A.depthTexture.image;(!fe.__webglTexture||we.width!==A.width||we.height!==A.height)&&(we.width=A.width,we.height=A.height,A.depthTexture.needsUpdate=!0),ge?k(A.depthTexture,0):X(A.depthTexture,0);let Ie=fe.__webglTexture,le=wt(A),ce=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Ee=A.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===hi)Pe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,ce,Ie,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,ce,Ie,0);else if(A.depthTexture.format===di)Pe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,ce,Ie,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,ce,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(B){let A=n.get(B),ne=B.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==B.depthTexture){let ge=B.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){let fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",fe)};ge.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=ge}if(B.depthTexture&&!A.__autoAllocateDepthBuffer)if(ne)for(let ge=0;ge<6;ge++)Ce(A.__webglFramebuffer[ge],B,ge);else B.texture.mipmaps.length>0?Ce(A.__webglFramebuffer[0],B,0):Ce(A.__webglFramebuffer,B,0);else if(ne){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=i.createRenderbuffer(),Ue(A.__webglDepthbuffer[ge],B,!1);else{let fe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=A.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,we)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ue(A.__webglDepthbuffer,B,!1);else{let fe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(B,A,ne){let ge=n.get(B);A!==void 0&&_e(ge.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&et(B)}function ft(B){let A=B.texture,ne=n.get(B),ge=n.get(A);B.addEventListener("dispose",O),R(B);let fe=B.textures,we=B.isWebGLCubeRenderTarget===!0,Ie=fe.length>1;if(Ie||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=A.version,a.memory.textures++),we){ne.__webglFramebuffer=[];for(let le=0;le<6;le++)if(A.mipmaps.length>0){ne.__webglFramebuffer[le]=[];for(let ce=0;ce<A.mipmaps.length;ce++)ne.__webglFramebuffer[le][ce]=i.createFramebuffer()}else ne.__webglFramebuffer[le]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let le=0;le<A.mipmaps.length;le++)ne.__webglFramebuffer[le]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let le=0,ce=fe.length;le<ce;le++){let Ee=n.get(fe[le]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Pe(B)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let le=0;le<fe.length;le++){let ce=fe[le];ne.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[le]);let Ee=r.convert(ce.format,ce.colorSpace),q=r.convert(ce.type),he=w(ce.internalFormat,Ee,q,ce.normalized,ce.colorSpace,B.isXRRenderTarget===!0),oe=wt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,he,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ne.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(ne.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),be(i.TEXTURE_CUBE_MAP,A);for(let le=0;le<6;le++)if(A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)_e(ne.__webglFramebuffer[le][ce],B,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else _e(ne.__webglFramebuffer[le],B,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);M(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let le=0,ce=fe.length;le<ce;le++){let Ee=fe[le],q=n.get(Ee),he=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(he=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,q.__webglTexture),be(he,Ee),_e(ne.__webglFramebuffer,B,Ee,i.COLOR_ATTACHMENT0+le,he,0),M(Ee)&&b(he)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(le=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,ge.__webglTexture),be(le,A),A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)_e(ne.__webglFramebuffer[ce],B,A,i.COLOR_ATTACHMENT0,le,ce);else _e(ne.__webglFramebuffer,B,A,i.COLOR_ATTACHMENT0,le,0);M(A)?b(le):A.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&et(B)}function K(B){let A=B.textures;for(let ne=0,ge=A.length;ne<ge;ne++){let fe=A[ne];if(M(fe)&&fe.mipmapsAutoUpdate===!0){let we=E(B),Ie=n.get(fe).__webglTexture;t.bindTexture(we,Ie),b(we),t.unbindTexture()}}}let Lt=[];function nt(B){if(B.samples>0){if(Pe(B)===!1){let A=B.textures,ne=B.width,ge=B.height,fe=i.COLOR_BUFFER_BIT,we=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(B),le=A.length>1;if(le)for(let Ee=0;Ee<A.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ee=0;Ee<A.length;Ee++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let q=n.get(A[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,ne,ge,0,0,ne,ge,fe,i.NEAREST),d===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+Ee),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Lt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ee=0;Ee<A.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let q=n.get(A[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&d){let A=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function wt(B){return Math.min(s.maxSamples,B.samples)}function Pe(B){let A=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Dt(B){let A=a.render.frame;c.get(B)!==A&&(c.set(B,A),B.update())}function qe(B,A){let ne=B.colorSpace,ge=B.format,fe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ne!==dr&&ne!==Hn&&(ct.getTransfer(ne)===_t?(ge!==kn||fe!==pn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",ne)),A}function Ke(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(f.width=B.naturalWidth||B.width,f.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(f.width=B.displayWidth,f.height=B.displayHeight):(f.width=B.width,f.height=B.height),f}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.getTextureUnits=T,this.setTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=D,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=rt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Pe,this.dispose=j}function gv(i,e){function t(n,s=Hn){let r,a=ct.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Lc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Po)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===zc)return i.RGB;if(n===kn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===Qr||n===ea||n===ta||n===na)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===Oo||n===Bo||n===ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===ia||n===qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Go)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===sa||n===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tn({vertexShader:xv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",d=1,f=null,c=null,h=null,p=null,m=null,o=null,y=typeof XRWebGLBinding<"u",x=new th,g={},v=t.getContextAttributes(),M=null,b=null,E=[],w=[],_=new ve,S=null,R=null,P=new $t;P.viewport=new Ct;let F=new $t;F.viewport=new Ct;let O=[P,F],J=new Eo,N=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let X=E[I];return X===void 0&&(X=new Cs,E[I]=X),X.getTargetRaySpace()},this.getControllerGrip=function(I){let X=E[I];return X===void 0&&(X=new Cs,E[I]=X),X.getGripSpace()},this.getHand=function(I){let X=E[I];return X===void 0&&(X=new Cs,E[I]=X),X.getHandSpace()};function G(I){let X=w.indexOf(I.inputSource);if(X===-1)return;let D=E[X];D!==void 0&&(D.update(I.inputSource,I.frame,f||a),D.dispatchEvent({type:I.type,data:I.inputSource}))}function Y(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Q);for(let I=0;I<E.length;I++){let X=w[I];X!==null&&(w[I]=null,E[I].disconnect(X))}N=null,j=null,x.reset();for(let I in g)delete g[I];if(e.setRenderTarget(M),m=null,p=null,h=null,s=null,b=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){let I=R.camera;I.fov=R.fov,I.zoom=R.zoom,I.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){l=I,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(I){f=I},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return o},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,H=null,k=null;v.depth&&(k=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=v.stencil?di:hi,H=v.stencil?ji:On);let $={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer($),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new vn(p.textureWidth,p.textureHeight,{format:kn,type:pn,depthTexture:new fi(p.textureWidth,p.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let D={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,D),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new vn(m.framebufferWidth,m.framebufferHeight,{format:kn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(d),f=null,a=await s.requestReferenceSpace(l),z.setContext(s),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(I){for(let X=0;X<I.removed.length;X++){let D=I.removed[X],H=w.indexOf(D);H>=0&&(w[H]=null,E[H].disconnect(D))}for(let X=0;X<I.added.length;X++){let D=I.added[X],H=w.indexOf(D);if(H===-1){for(let $=0;$<E.length;$++)if($>=w.length){w.push(D),H=$;break}else if(w[$]===null){w[$]=D,H=$;break}if(H===-1)break}let k=E[H];k&&k.connect(D)}}function L(I,X){X===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(X.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let X=I.near,D=I.far;x.texture!==null&&(x.depthNear>0&&(X=x.depthNear),x.depthFar>0&&(D=x.depthFar)),J.near=F.near=P.near=X,J.far=F.far=P.far=D,(N!==J.near||j!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),N=J.near,j=J.far),J.layers.mask=I.layers.mask|6,P.layers.mask=J.layers.mask&-5,F.layers.mask=J.layers.mask&-3;let H=I.parent,k=J.cameras;L(J,H);for(let $=0;$<k.length;$++)L(k[$],H);J.projectionMatrix.copy(P.projectionMatrix),J.projectionMatrixInverse.copy(P.projectionMatrixInverse),R===null&&I.isPerspectiveCamera&&(R={camera:I,fov:I.fov,zoom:I.zoom}),W(I,J,H)};function W(I,X,D){D===null?I.matrix.copy(X.matrixWorld):(I.matrix.copy(D.matrixWorld),I.matrix.invert(),I.matrix.multiply(X.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(X.projectionMatrix),I.projectionMatrixInverse.copy(X.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=xr*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(p===null&&m===null))return d},this.setFoveation=function(I){d=I,p!==null&&(p.fixedFoveation=I),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=I)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(J)},this.getCameraTexture=function(I){return g[I]};let T=null;function U(I,X){if(c=X.getViewerPose(f||a),o=X,c!==null){let D=c.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let H=!1;D.length!==J.cameras.length&&(J.cameras.length=0,H=!0);for(let re=0;re<D.length;re++){let be=D[re],me=null;if(m!==null)me=m.getViewport(be);else{let de=h.getViewSubImage(p,be);me=de.viewport,re===0&&(e.setRenderTargetTextures(b,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(b))}let ee=O[re];ee===void 0&&(ee=new $t,ee.layers.enable(re),ee.viewport=new Ct,O[re]=ee),ee.matrix.fromArray(be.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(be.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(me.x,me.y,me.width,me.height),re===0&&(J.matrix.copy(ee.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),H===!0&&J.cameras.push(ee)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let re=h.getDepthInformation(D[0]);re&&re.isValid&&re.texture&&x.init(re,s.renderState)}if(k&&k.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let re=0;re<D.length;re++){let be=D[re].camera;if(be){let me=g[be];me||(me=new Ir,g[be]=me);let ee=h.getCameraImage(be);me.sourceTexture=ee}}}}for(let D=0;D<E.length;D++){let H=w[D],k=E[D];H!==null&&k!==void 0&&k.update(H,X,f||a)}T&&T(I,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),o=null}let z=new Cf;z.setAnimationLoop(U),this.setAnimationLoop=function(I){T=I},this.dispose=function(){}}},_v=new ut,Bf=new $e;Bf.set(-1,0,0,0,1,0,0,0,1);function yv(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Vc(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,v,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),h(x,g)):g.isMeshPhongMaterial?(r(x,g),c(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&m(x,g,b)):g.isMeshMatcapMaterial?(r(x,g),o(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&l(x,g)):g.isPointsMaterial?d(x,g,v,M):g.isSpriteMaterial?f(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Qt&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Qt&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,b=v.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Bf),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function l(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function d(x,g,v,M){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*v,x.scale.value=M*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function f(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function h(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,v){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function o(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let v=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mv(i,e,t,n){let s={},r={};function a(v,M){let b=M.program;n.uniformBlockBinding(v,b,s[v.id])}function l(v,M){let b=s[v.id];b===void 0&&(o(v),b=d(v),s[v.id]=b,v.addEventListener("dispose",x));let E=M.program;n.updateUBOMapping(v,E);let w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function d(v){let M=i.createBuffer(),b=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function f(v){let M=s[v.id],b=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,_=b.length;w<_;w++){let S=b[w];if(Array.isArray(S))for(let R=0,P=S.length;R<P;R++)c(S[R],w,R,E);else c(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,M,b,E){if(p(v,M,b,E)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){let P=_[R],F=y(P,!0);h(P,v.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function h(v,M,b){typeof v=="number"||typeof v=="boolean"?M[b]=v:v.isMatrix3?(M[b]=v.elements[0],M[b+1]=v.elements[1],M[b+2]=v.elements[2],M[b+3]=0,M[b+4]=v.elements[3],M[b+5]=v.elements[4],M[b+6]=v.elements[5],M[b+7]=0,M[b+8]=v.elements[6],M[b+9]=v.elements[7],M[b+10]=v.elements[8],M[b+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-b),b):v.toArray(M,b)}function p(v,M,b,E){let w=v.value,_=M+"_"+b;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);let S=E[_],R=!1;for(let P=0;P<w.length;P++)m(w[P],S,P)===!0&&(R=!0);return R}return m(w,E,_)}function m(v,M,b){if(M[b]===void 0)return typeof v=="number"||typeof v=="boolean"?M[b]=v:ArrayBuffer.isView(v)?M[b]=v.slice():M[b]=v.clone(),!0;{let E=M[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function o(v){let M=v.uniforms,b=0,E=16;for(let _=0,S=M.length;_<S;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let P=0,F=R.length;P<F;P++){let O=R[P],J=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(M[_])||Array.isArray(O.value),j=b;for(let Y=0,Q=J.length;Y<Q;Y++){let L=J[Y],W=y(L,N),T=b%E,U=T%W.boundary,z=T+U;b+=U,z!==0&&E-z<W.storage&&(b+=E-z),Y===0&&(j=b),b+=W.storage}let G=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new G((b-j)/Float32Array.BYTES_PER_ELEMENT),O.__offset=j}}let w=b%E;return w>0&&(b+=E-w),v.__size=b,v.__cache={},this}function y(v,M){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(v){let M=v.target;M.removeEventListener("dispose",x),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:g}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Sv(){return $n===null&&($n=new Ar(bv,16,16,Li,Bn),$n.name="DFG_LUT",$n.minFilter=un,$n.magFilter=un,$n.wrapS=qn,$n.wrapT=qn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var xl=class{constructor(e={}){let{canvas:t=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:m=pn}=e;this.isWebGLRenderer=!0;let o;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");o=n.getContextAttributes().alpha}else o=a;let y=m,x=new Set([zo,Uo,No]),g=new Set([pn,On,Gs,ji,Io,Lo]),v=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,w=null,_=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,O=null,J=null,N=null,j=null;this._outputColorSpace=Zt;let G=0,Y=0,Q=null,L=-1,W=null,T=new Ct,U=new Ct,z=null,I=new Ve(0),X=0,D=t.width,H=t.height,k=1,$=null,se=null,re=new Ct(0,0,D,H),be=new Ct(0,0,D,H),me=!1,ee=new wi,de=new no,pe=!1,Se=!1,_e=new ut,Ue=new V,Ce=new Ct,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ft(){return Q===null?k:1}let K=n;function Lt(C,Z){return t.getContext(C,Z)}let nt,wt,Pe,Dt,qe,Ke,B,A,ne,ge,fe,we,Ie,le,ce,Ee,q,he,oe,Ae,ye,Te,We;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",De,!1),K===null){let Z="webgl2";if(K=Lt(Z,C),K===null)throw Lt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(C){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Ze("WebGLRenderer: "+C.message),C}function it(){nt=new Ng(K),nt.init(),ye=new gv(K,nt),wt=new Sg(K,nt,e,ye),Pe=new pv(K,nt),wt.reversedDepthBuffer&&p&&Pe.buffers.depth.setReversed(!0),J=K.createFramebuffer(),N=K.createFramebuffer(),j=K.createFramebuffer(),Dt=new Fg(K),qe=new ev,Ke=new mv(K,nt,Pe,qe,wt,ye,Dt),B=new Dg(P),A=new Bp(K),Te=new Mg(K,A),ne=new Ug(K,A,Dt,Te),ge=new Bg(K,ne,A,Te,Dt),he=new Og(K,wt,Ke),ce=new wg(qe),fe=new Qx(P,B,nt,wt,Te,ce),we=new yv(P,qe),Ie=new nv,le=new lv(nt),q=new yg(P,B,Pe,ge,o,d),Ee=new dv(P,ge,wt),We=new Mv(K,Dt,wt,Pe),oe=new bg(K,nt,Dt),Ae=new zg(K,nt,Dt),Dt.programs=fe.programs,P.capabilities=wt,P.extensions=nt,P.properties=qe,P.renderLists=Ie,P.shadowMap=Ee,P.state=Pe,P.info=Dt}y!==pn&&(R=new Hg(y,t.width,t.height,l,s,r));let xe=new nh(P,K);this.xr=xe,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let C=nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(D,H,!1))},this.getSize=function(C){return C.set(D,H)},this.setSize=function(C,Z,ae=!0){if(xe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}D=C,H=Z,t.width=Math.floor(C*k),t.height=Math.floor(Z*k),ae===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(D*k,H*k).floor()},this.setDrawingBufferSize=function(C,Z,ae){D=C,H=Z,k=ae,t.width=Math.floor(C*ae),t.height=Math.floor(Z*ae),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(y===pn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,Z,ae,te){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,Z,ae,te),Pe.viewport(T.copy(re).multiplyScalar(ft()).round())},this.getScissor=function(C){return C.copy(be)},this.setScissor=function(C,Z,ae,te){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,Z,ae,te),Pe.scissor(U.copy(be).multiplyScalar(ft()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){Pe.setScissorTest(me=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){se=C},this.getClearColor=function(C){return C.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,ae=!0){let te=0;if(C){let ie=!1;if(Q!==null){let Le=Q.texture.format;ie=x.has(Le)}if(ie){let Le=Q.texture.type,Be=g.has(Le),Re=q.getClearColor(),ze=q.getClearAlpha(),Ge=Re.r,Qe=Re.g,ot=Re.b;Be?(v[0]=Ge,v[1]=Qe,v[2]=ot,v[3]=ze,K.clearBufferuiv(K.COLOR,0,v)):(M[0]=Ge,M[1]=Qe,M[2]=ot,M[3]=ze,K.clearBufferiv(K.COLOR,0,M))}else te|=K.COLOR_BUFFER_BIT}Z&&(te|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&K.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",De,!1),q.dispose(),Ie.dispose(),le.dispose(),Ke.dispose(),qe.dispose(),B.dispose(),ge.dispose(),ne.dispose(),Te.dispose(),We.dispose(),fe.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",_h),xe.removeEventListener("sessionend",yh),Fi.stop()};function Xe(C){C.preventDefault(),gr("WebGLRenderer: Context Lost."),F=!0}function tt(){gr("WebGLRenderer: Context Restored."),F=!1;let C=Dt.autoReset,Z=Ee.enabled,ae=Ee.autoUpdate,te=Ee.needsUpdate,ie=Ee.type;it(),Dt.autoReset=C,Ee.enabled=Z,Ee.autoUpdate=ae,Ee.needsUpdate=te,Ee.type=ie}function De(C){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function bt(C){let Z=C.target;Z.removeEventListener("dispose",bt),Xt(Z)}function Xt(C){xi(C),qe.remove(C)}function xi(C){let Z=qe.get(C).programs;Z!==void 0&&(Z.forEach(function(ae){fe.releaseProgram(ae)}),C.isShaderMaterial&&fe.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ae,te,ie,Le){Z===null&&(Z=et);let Be=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Re=Sd(C,Z,ae,te,ie);Pe.setMaterial(te,Be);let ze=ae.index,Ge=1;if(te.wireframe===!0){if(ze=ne.getWireframeAttribute(ae),ze===void 0)return;Ge=2}let Qe=ae.drawRange,ot=ae.attributes.position,ke=Qe.start*Ge,lt=(Qe.start+Qe.count)*Ge;Le!==null&&(ke=Math.max(ke,Le.start*Ge),lt=Math.min(lt,(Le.start+Le.count)*Ge)),ze!==null?(ke=Math.max(ke,0),lt=Math.min(lt,ze.count)):ot!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,ot.count));let kt=lt-ke;if(kt<0||kt===1/0)return;Te.setup(ie,te,Re,ae,ze);let Et,Tt=oe;if(ze!==null&&(Et=A.get(ze),Tt=Ae,Tt.setIndex(Et)),ie.isMesh)te.wireframe===!0?(Pe.setLineWidth(te.wireframeLinewidth*ft()),Tt.setMode(K.LINES)):Tt.setMode(K.TRIANGLES);else if(ie.isLine){let nn=te.linewidth;nn===void 0&&(nn=1),Pe.setLineWidth(nn*ft()),ie.isLineSegments?Tt.setMode(K.LINES):ie.isLineLoop?Tt.setMode(K.LINE_LOOP):Tt.setMode(K.LINE_STRIP)}else ie.isPoints?Tt.setMode(K.POINTS):ie.isSprite&&Tt.setMode(K.TRIANGLES);if(ie.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let nn=ie._multiDrawStarts,He=ie._multiDrawCounts,cn=ie._multiDrawCount,mt=ze?A.get(ze).bytesPerElement:1,Oi=qe.get(te).currentProgram.getUniforms();for(let sn=0;sn<cn;sn++)Oi.setValue(K,"_gl_DrawID",sn),Tt.render(nn[sn]/mt,He[sn])}else if(ie.isInstancedMesh)Tt.renderInstances(ke,kt,ie.count);else if(ae.isInstancedBufferGeometry){let nn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,He=Math.min(ae.instanceCount,nn);Tt.renderInstances(ke,kt,He)}else Tt.render(ke,kt)};function vh(C,Z,ae,te){O!==null&&C.isNodeMaterial&&O.setObject(te,C),pe===!0&&ce.setState(C,ae,!1),C.transparent===!0&&C.side===dn&&C.forceSinglePass===!1?(C.side=Qt,C.needsUpdate=!0,$s(C,Z,te),C.side=Pi,C.needsUpdate=!0,$s(C,Z,te),C.side=dn):$s(C,Z,te)}this.compile=function(C,Z,ae=null){ae===null&&(ae=C),O!==null&&O.renderStart(C,Z,ae),w=le.get(ae),w.init(Z),S.push(w),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),C!==ae&&C.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Se=this.localClippingEnabled,pe=ce.init(this.clippingPlanes,Se),pe===!0&&ce.setGlobalState(this.clippingPlanes,Z),O!==null&&Ee.render(w.state.shadowsArray,ae,Z);let te=new Set;return C.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Le=ie.material;if(Le)if(Array.isArray(Le))for(let Be=0;Be<Le.length;Be++){let Re=Le[Be];vh(Re,ae,Z,ie),te.add(Re)}else vh(Le,ae,Z,ie),te.add(Le)}),w=S.pop(),O!==null&&O.renderEnd(),te},this.compileAsync=function(C,Z,ae=null){let te=this.compile(C,Z,ae);return new Promise(ie=>{function Le(){if(te.forEach(function(Be){let ze=qe.get(Be).currentProgram;(ze===void 0||ze.isReady())&&te.delete(Be)}),te.size===0){ie(C);return}setTimeout(Le,10)}nt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Pl=null;function Md(C){Pl&&Pl(C)}function _h(){Fi.stop()}function yh(){Fi.start()}let Fi=new Cf;Fi.setAnimationLoop(Md),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(C){Pl=C,xe.setAnimationLoop(C),C===null?Fi.stop():Fi.start()},xe.addEventListener("sessionstart",_h),xe.addEventListener("sessionend",yh),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(C,Z);let ae=xe.enabled===!0&&xe.isPresenting===!0,te=R!==null&&(Q===null||ae)&&R.begin(P,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(Z),Z=xe.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,Z,Q),w=le.get(C,S.length),w.init(Z),w.state.textureUnits=Ke.getTextureUnits(),S.push(w),_e.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?de.setFromArrayCamera(Z):ee.setFromProjectionMatrix(_e,bn,Z.reversedDepth),Se=this.localClippingEnabled,pe=ce.init(this.clippingPlanes,Se),E=Ie.get(C,_.length),E.init(),_.push(E),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Be=P.xr.getDepthSensingMesh();Be!==null&&Il(Be,Z,-1/0,P.sortObjects)}Il(C,Z,0,P.sortObjects),E.finish(),O!==null&&O.updateLights(w.state.lightsArray),P.sortObjects===!0&&E.sort($,se),rt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,rt&&q.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ce.beginShadows();let ie=w.state.shadowsArray;if(Ee.render(ie,C,Z),pe===!0&&ce.endShadows(),(te&&R.hasRenderPass())===!1){let Be=E.opaque,Re=E.transmissive;if(w.setupLights(),Z.isArrayCamera){let ze=Z.cameras;if(Re.length>0)for(let Ge=0,Qe=ze.length;Ge<Qe;Ge++){let ot=ze[Ge];bh(Be,Re,C,ot)}rt&&q.render(C);for(let Ge=0,Qe=ze.length;Ge<Qe;Ge++){let ot=ze[Ge];Mh(E,C,ot,ot.viewport)}}else Re.length>0&&bh(Be,Re,C,Z),rt&&q.render(C),Mh(E,C,Z)}Q!==null&&Y===0&&(Ke.updateMultisampleRenderTarget(Q),Ke.updateRenderTargetMipmap(Q)),te&&R.end(P),C.isScene===!0&&C.onAfterRender(P,C,Z),Te.resetDefaultState(),L=-1,W=null,S.pop(),S.length>0?(w=S[S.length-1],Ke.setTextureUnits(w.state.textureUnits),pe===!0&&ce.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,O!==null&&O.renderEnd()};function Il(C,Z,ae,te){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Be=Z.isArrayCamera?de:ee;if(!C.frustumCulled||C.intersectsFrustum(Be)){te&&Ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);let Re=ge.update(C),ze=C.material;ze.visible&&E.push(C,Re,ze,ae,Ce.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let Be=Z.isArrayCamera?de:ee;if(!C.frustumCulled||C.intersectsFrustum(Be)){let Re=ge.update(C),ze=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ce.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ce.copy(Re.boundingSphere.center)),Ce.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(ze)){let Ge=Re.groups;for(let Qe=0,ot=Ge.length;Qe<ot;Qe++){let ke=Ge[Qe],lt=ze[ke.materialIndex];lt&&lt.visible&&E.push(C,Re,lt,ae,Ce.z,ke,Z)}}else ze.visible&&E.push(C,Re,ze,ae,Ce.z,null,Z)}}}let Le=C.children;for(let Be=0,Re=Le.length;Be<Re;Be++)Il(Le[Be],Z,ae,te)}function Mh(C,Z,ae,te){let{opaque:ie,transmissive:Le,transparent:Be}=C;w.setupLightsView(ae),pe===!0&&ce.setGlobalState(P.clippingPlanes,ae),te&&Pe.viewport(T.copy(te)),ie.length>0&&ua(ie,Z,ae),Le.length>0&&ua(Le,Z,ae),Be.length>0&&ua(Be,Z,ae),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function bh(C,Z,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[te.id]===void 0){let ke=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[te.id]=new vn(1,1,{generateMipmaps:!0,type:ke?Bn:pn,minFilter:Fn,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Le=w.state.transmissionRenderTarget[te.id],Be=te.viewport||T;Le.setSize(Be.z*P.transmissionResolutionScale,Be.w*P.transmissionResolutionScale);let Re=P.getRenderTarget(),ze=P.getActiveCubeFace(),Ge=P.getActiveMipmapLevel();P.setRenderTarget(Le),P.getClearColor(I),X=P.getClearAlpha(),X<1&&P.setClearColor(16777215,.5),P.clear(),rt&&q.render(ae);let Qe=P.toneMapping;P.toneMapping=Kn;let ot=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),w.setupLightsView(te),pe===!0&&ce.setGlobalState(P.clippingPlanes,te),ua(C,ae,te),Ke.updateMultisampleRenderTarget(Le),Ke.updateRenderTargetMipmap(Le),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let lt=0,kt=Z.length;lt<kt;lt++){let Et=Z[lt],{object:Tt,geometry:nn,material:He,group:cn}=Et;if(He.side===dn&&Tt.layers.test(te.layers)){let mt=He.side;He.side=Qt,He.needsUpdate=!0,Sh(Tt,ae,te,nn,He,cn),He.side=mt,He.needsUpdate=!0,ke=!0}}ke===!0&&(Ke.updateMultisampleRenderTarget(Le),Ke.updateRenderTargetMipmap(Le))}P.setRenderTarget(Re,ze,Ge),P.setClearColor(I,X),ot!==void 0&&(te.viewport=ot),P.toneMapping=Qe}function ua(C,Z,ae){let te=Z.isScene===!0?Z.overrideMaterial:null;for(let ie=0,Le=C.length;ie<Le;ie++){let Be=C[ie],{object:Re,geometry:ze,group:Ge}=Be,Qe=Be.material;Qe.allowOverride===!0&&te!==null&&(Qe=te),Re.layers.test(ae.layers)&&Sh(Re,Z,ae,ze,Qe,Ge)}}function Sh(C,Z,ae,te,ie,Le){O!==null&&ie.isNodeMaterial&&O.setObject(C,ie),C.onBeforeRender(P,Z,ae,te,ie,Le),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ie.onBeforeRender(P,Z,ae,te,C,Le),ie.transparent===!0&&ie.side===dn&&ie.forceSinglePass===!1?(ie.side=Qt,ie.needsUpdate=!0,P.renderBufferDirect(ae,Z,te,ie,C,Le),ie.side=Pi,ie.needsUpdate=!0,P.renderBufferDirect(ae,Z,te,ie,C,Le),ie.side=dn):P.renderBufferDirect(ae,Z,te,ie,C,Le),C.onAfterRender(P,Z,ae,te,ie,Le)}function wh(C){let Z=0;for(let ae of C)ae.texture!==null&&Z++;return Z}function $s(C,Z,ae){Z.isScene!==!0&&(Z=et);let te=qe.get(C),ie=w.state.lights,Le=w.state.shadowsArray,Be=ie.state.version,Re=fe.getParameters(C,ie.state,Le,Z,ae,w.state.lightProbeGridArray),ze=fe.getProgramCacheKey(Re),Ge=te.programs;te.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,te.fog=Z.fog;let Qe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;te.envMap=B.get(C.envMap||te.environment,Qe),te.envMapRotation=te.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",bt),Ge=new Map,te.programs=Ge,te.programVariants=new Map);let ot=Ge.get(ze);if(ot!==void 0){if(te.currentProgram===ot&&te.lightsStateVersion===Be)return Eh(C,Re),ot}else Re.uniforms=fe.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,ae,Re),C.onBeforeCompile(Re,P),ot=fe.acquireProgram(Re,ze),Ge.set(ze,ot),te.uniforms=Re.uniforms;let ke=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=ce.uniform),Eh(C,Re),te.needsLights=Td(C),te.lightsStateVersion=Be,te.needsLights&&(ke.ambientLightColor.value=ie.state.ambient,ke.lightProbe.value=ie.state.probe,ke.sunLights.value=ie.state.sun,ke.sunLightShadows.value=ie.state.sunShadow,ke.directionalLights.value=ie.state.directional,ke.directionalLightShadows.value=ie.state.directionalShadow,ke.spotLights.value=ie.state.spot,ke.spotLightShadows.value=ie.state.spotShadow,ke.rectAreaLights.value=ie.state.rectArea,ke.ltc_1.value=ie.state.rectAreaLTC1,ke.ltc_2.value=ie.state.rectAreaLTC2,ke.pointLights.value=ie.state.point,ke.pointLightShadows.value=ie.state.pointShadow,ke.hemisphereLights.value=ie.state.hemi,ke.sunShadowMatrix.value=ie.state.sunShadowMatrix,ke.sunShadowCascade.value=ie.state.sunShadowCascade,ke.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,ke.spotLightMatrix.value=ie.state.spotLightMatrix,ke.spotLightMap.value=ie.state.spotLightMap,ke.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=wh(w.state.lightProbeGridArray),te.currentProgram=ot,te.uniformsList=null,ot}function bd(C,Z,ae,te,ie){let Le=qe.get(C),Be=Le.currentProgram.id+","+te+","+ie,Re=Le.programVariants.get(Be);return Re===void 0?(Re=$s(C,Z,ae),Le.programVariants.set(Be,Re)):(Le.currentProgram=Re,Le.uniformsList=null,Le.outputColorSpace=te,Le.toneMapping=ie),Re}function Th(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Vs.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Eh(C,Z){let ae=qe.get(C);ae.outputColorSpace=Z.outputColorSpace,ae.batching=Z.batching,ae.batchingColor=Z.batchingColor,ae.instancing=Z.instancing,ae.instancingColor=Z.instancingColor,ae.instancingMorph=Z.instancingMorph,ae.skinning=Z.skinning,ae.morphTargets=Z.morphTargets,ae.morphNormals=Z.morphNormals,ae.morphColors=Z.morphColors,ae.morphTargetsCount=Z.morphTargetsCount,ae.numClippingPlanes=Z.numClippingPlanes,ae.numIntersection=Z.numClipIntersection,ae.vertexAlphas=Z.vertexAlphas,ae.vertexTangents=Z.vertexTangents,ae.toneMapping=Z.toneMapping}function Sd(C,Z,ae,te,ie){Z.isScene!==!0&&(Z=et),Ke.resetTextureUnits();let Le=Z.fog,Be=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?Z.environment:null,Re=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ct.workingColorSpace,ze=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ge=B.get(te.envMap||Be,ze),Qe=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ot=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ke=!!ae.morphAttributes.position,lt=!!ae.morphAttributes.normal,kt=!!ae.morphAttributes.color,Et=Kn;te.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Et=P.toneMapping);let Tt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,nn=Tt!==void 0?Tt.length:0,He=qe.get(te),cn=w.state.lights;if(pe===!0&&(Se===!0||C!==W)){let Pt=C===W&&te.id===L;ce.setState(te,C,Pt)}let mt=!1,Oi=!1;te.version===He.__version?He.needsLights&&He.lightsStateVersion!==cn.state.version||ie.isBatchedMesh&&He.batching===!1||!ie.isBatchedMesh&&He.batching===!0||ie.isBatchedMesh&&He.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&He.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&He.instancing===!1||!ie.isInstancedMesh&&He.instancing===!0||ie.isSkinnedMesh&&He.skinning===!1||!ie.isSkinnedMesh&&He.skinning===!0||ie.isInstancedMesh&&He.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&He.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&He.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&He.instancingMorph===!1&&ie.morphTexture!==null||He.envMap!==Ge||te.fog===!0&&He.fog!==Le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ce.numPlanes||He.numIntersection!==ce.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==ot||He.morphTargets!==ke||He.morphNormals!==lt||He.morphColors!==kt||He.morphTargetsCount!==nn||He.numLightProbeGrids!==wh(w.state.lightProbeGridArray)?mt=!0:(He.outputColorSpace!==Re||He.toneMapping!==Et)&&(Oi=!0):(mt=!0,He.__version=te.version);let sn=He.currentProgram;(mt===!0||Oi===!0)&&(sn=Oi===!0?bd(te,Z,ie,Re,Et):$s(te,Z,ie),O&&te.isNodeMaterial&&O.onUpdateProgram(te,sn,He));let fa=!1,vi=!1,Bi=!1,dt=sn.getUniforms(),Kt=He.uniforms;if(Pe.useProgram(sn.program)&&(fa=!0,vi=!0,Bi=!0),te.id!==L&&(L=te.id,vi=!0),fa||W!==C){Pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),dt.setValue(K,"projectionMatrix",C.projectionMatrix),dt.setValue(K,"viewMatrix",C.matrixWorldInverse);let qt=dt.map.cameraPosition;qt!==void 0&&qt.setValue(K,Ue.setFromMatrixPosition(C.matrixWorld)),wt.logarithmicDepthBuffer&&dt.setValue(K,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&dt.setValue(K,"isOrthographic",C.isOrthographicCamera===!0),W!==C&&(W=C,vi=!0,Bi=!0)}if(He.needsLights&&(cn.state.sunShadowMap.length>0&&dt.setValue(K,"sunShadowMap",cn.state.sunShadowMap,Ke),cn.state.directionalShadowMap.length>0&&dt.setValue(K,"directionalShadowMap",cn.state.directionalShadowMap,Ke),cn.state.spotShadowMap.length>0&&dt.setValue(K,"spotShadowMap",cn.state.spotShadowMap,Ke),cn.state.pointShadowMap.length>0&&dt.setValue(K,"pointShadowMap",cn.state.pointShadowMap,Ke)),ie.isSkinnedMesh){dt.setOptional(K,ie,"bindMatrix"),dt.setOptional(K,ie,"bindMatrixInverse");let Pt=ie.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),dt.setValue(K,"boneTexture",Pt.boneTexture,Ke))}ie.isBatchedMesh&&(dt.setOptional(K,ie,"batchingTexture"),dt.setValue(K,"batchingTexture",ie._matricesTexture,Ke),dt.setOptional(K,ie,"batchingIdTexture"),dt.setValue(K,"batchingIdTexture",ie._indirectTexture,Ke),dt.setOptional(K,ie,"batchingColorTexture"),ie._colorsTexture!==null&&dt.setValue(K,"batchingColorTexture",ie._colorsTexture,Ke));let Pn=ae.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&he.update(ie,ae,sn),(vi||He.receiveShadow!==ie.receiveShadow)&&(He.receiveShadow=ie.receiveShadow,dt.setValue(K,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&Z.environment!==null&&(Kt.envMapIntensity.value=Z.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Sv()),vi){if(dt.setValue(K,"toneMappingExposure",P.toneMappingExposure),He.needsLights&&wd(Kt,Bi),Le&&te.fog===!0&&we.refreshFogUniforms(Kt,Le),we.refreshMaterialUniforms(Kt,te,k,H,w.state.transmissionRenderTarget[C.id]),He.needsLights&&He.numLightProbeGrids>0){let Pt=b,qt=0;for(let ni of w.state.lightProbeGridArray)ni.texture!==null&&(Pt.textures[qt]=ni.texture,Pt.min[qt]=ni.boundingBox.min,Pt.max[qt]=ni.boundingBox.max,Pt.resolution[qt]=ni.resolution,qt++);for(let ni in Pt)Pt[ni].length=qt;Kt.probesSH.value=Pt.textures,Kt.probesMin.value=Pt.min,Kt.probesMax.value=Pt.max,Kt.probesResolution.value=Pt.resolution}Vs.upload(K,Th(He),Kt,Ke)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Vs.upload(K,Th(He),Kt,Ke),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&dt.setValue(K,"center",ie.center),dt.setValue(K,"modelViewMatrix",ie.modelViewMatrix),dt.setValue(K,"normalMatrix",ie.normalMatrix),dt.setValue(K,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let Pt=te.uniformsGroups;for(let qt=0,ni=Pt.length;qt<ni;qt++){let Rh=Pt[qt];We.update(Rh,sn),We.bind(Rh,sn)}}return sn}function wd(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Td(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,Z,ae){let te=qe.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),qe.get(C.texture).__webglTexture=Z,qe.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let ae=qe.get(C);ae.__webglFramebuffer=Z,ae.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,ae=0){Q=C,G=Z,Y=ae;let te=null,ie=!1,Le=!1;if(C){let Re=qe.get(C);if(Re.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(K.FRAMEBUFFER,Re.__webglFramebuffer),T.copy(C.viewport),U.copy(C.scissor),z=C.scissorTest,Pe.viewport(T),Pe.scissor(U),Pe.setScissorTest(z),L=-1;return}else if(Re.__webglFramebuffer===void 0)Ke.setupRenderTarget(C);else if(Re.__hasExternalTextures)Ke.rebindTextures(C,qe.get(C.texture).__webglTexture,qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Qe=C.depthTexture;if(Re.__boundDepthTexture!==Qe){if(Qe!==null&&qe.has(Qe)&&(C.width!==Qe.image.width||C.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(C)}}let ze=C.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Le=!0);let Ge=qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[Z])?te=Ge[Z][ae]:te=Ge[Z],ie=!0):C.samples>0&&Ke.useMultisampledRTT(C)===!1?te=qe.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?te=Ge[ae]:te=Ge,T.copy(C.viewport),U.copy(C.scissor),z=C.scissorTest}else T.copy(re).multiplyScalar(k).floor(),U.copy(be).multiplyScalar(k).floor(),z=me;if(ae!==0&&(te=J),Pe.bindFramebuffer(K.FRAMEBUFFER,te)&&Pe.drawBuffers(C,te),Pe.viewport(T),Pe.scissor(U),Pe.setScissorTest(z),ie){let Re=qe.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Re.__webglTexture,ae)}else if(Le){let Re=Z;for(let ze=0;ze<C.textures.length;ze++){let Ge=qe.get(C.textures[ze]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+ze,Ge.__webglTexture,ae,Re)}}else if(C!==null&&ae!==0){let Re=qe.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Re.__webglTexture,ae)}L=-1};function Ah(C){let Z=qe.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=wt.textureFormatReadable(C.format),Z.__typeReadable=wt.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,ae,te,ie,Le,Be,Re=0){if(!(C&&C.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(ze=ze[Be],Array.isArray(ze)&&(ze=ze[0])),ze){Pe.bindFramebuffer(K.FRAMEBUFFER,ze);try{let Ge=C.textures[Re],Qe=Ge.format,ot=Ge.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Re);let ke=Ah(Ge);if(ke.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-te&&ae>=0&&ae<=C.height-ie&&K.readPixels(Z,ae,te,ie,ye.convert(Qe),ye.convert(ot),Le)}finally{let Ge=Q!==null?qe.get(Q).__webglFramebuffer:null;Pe.bindFramebuffer(K.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,Z,ae,te,ie,Le,Be,Re=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(ze=ze[Be],Array.isArray(ze)&&(ze=ze[0])),ze)if(Z>=0&&Z<=C.width-te&&ae>=0&&ae<=C.height-ie){Pe.bindFramebuffer(K.FRAMEBUFFER,ze);let Ge=C.textures[Re],Qe=Ge.format,ot=Ge.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Re);let ke=Ah(Ge);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,lt),K.bufferData(K.PIXEL_PACK_BUFFER,Le.byteLength,K.STREAM_READ),K.readPixels(Z,ae,te,ie,ye.convert(Qe),ye.convert(ot),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let kt=Q!==null?qe.get(Q).__webglFramebuffer:null;Pe.bindFramebuffer(K.FRAMEBUFFER,kt);let Et=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Yu(K,Et,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,lt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Le),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(lt),K.deleteSync(Et),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,ae=0){let te=Math.pow(2,-ae),ie=Math.floor(C.image.width*te),Le=Math.floor(C.image.height*te),Be=Z!==null?Z.x:0,Re=Z!==null?Z.y:0;Ke.setTexture2D(C,0),K.copyTexSubImage2D(K.TEXTURE_2D,ae,0,0,Be,Re,ie,Le),Pe.unbindTexture()},this.copyTextureToTexture=function(C,Z,ae=null,te=null,ie=0,Le=0){let Be,Re,ze,Ge,Qe,ot,ke,lt,kt,Et=C.isCompressedTexture?C.mipmaps[Le]:C.image;if(ae!==null)Be=ae.max.x-ae.min.x,Re=ae.max.y-ae.min.y,ze=ae.isBox3?ae.max.z-ae.min.z:1,Ge=ae.min.x,Qe=ae.min.y,ot=ae.isBox3?ae.min.z:0;else{let dt=Math.pow(2,-ie);Be=Math.floor(Et.width*dt),Re=Math.floor(Et.height*dt),C.isDataArrayTexture?ze=Et.depth:C.isData3DTexture?ze=Math.floor(Et.depth*dt):ze=1,Ge=0,Qe=0,ot=0}te!==null?(ke=te.x,lt=te.y,kt=te.z):(ke=0,lt=0,kt=0);let Tt=ye.convert(Z.format),nn=ye.convert(Z.type),He;Z.isData3DTexture?(Ke.setTexture3D(Z,0),He=K.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ke.setTexture2DArray(Z,0),He=K.TEXTURE_2D_ARRAY):(Ke.setTexture2D(Z,0),He=K.TEXTURE_2D),Pe.activeTexture(K.TEXTURE0),Pe.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Z.flipY),Pe.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Pe.pixelStorei(K.UNPACK_ALIGNMENT,Z.unpackAlignment);let cn=Pe.getParameter(K.UNPACK_ROW_LENGTH),mt=Pe.getParameter(K.UNPACK_IMAGE_HEIGHT),Oi=Pe.getParameter(K.UNPACK_SKIP_PIXELS),sn=Pe.getParameter(K.UNPACK_SKIP_ROWS),fa=Pe.getParameter(K.UNPACK_SKIP_IMAGES);Pe.pixelStorei(K.UNPACK_ROW_LENGTH,Et.width),Pe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Et.height),Pe.pixelStorei(K.UNPACK_SKIP_PIXELS,Ge),Pe.pixelStorei(K.UNPACK_SKIP_ROWS,Qe),Pe.pixelStorei(K.UNPACK_SKIP_IMAGES,ot);let vi=C.isDataArrayTexture||C.isData3DTexture,Bi=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let dt=qe.get(C),Kt=qe.get(Z),Pn=qe.get(dt.__renderTarget),Pt=qe.get(Kt.__renderTarget);Pe.bindFramebuffer(K.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Pe.bindFramebuffer(K.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let qt=0;qt<ze;qt++)vi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,qe.get(C).__webglTexture,ie,ot+qt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,qe.get(Z).__webglTexture,Le,kt+qt)),K.blitFramebuffer(Ge,Qe,Ge+Be,Qe+Re,ke,lt,ke+Be,lt+Re,K.DEPTH_BUFFER_BIT,K.NEAREST);Pe.bindFramebuffer(K.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ie!==0||C.isRenderTargetTexture||qe.has(C)){let dt=qe.get(C),Kt=qe.get(Z);Pe.bindFramebuffer(K.READ_FRAMEBUFFER,N),Pe.bindFramebuffer(K.DRAW_FRAMEBUFFER,j);for(let Pn=0;Pn<ze;Pn++)vi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,dt.__webglTexture,ie,ot+Pn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,dt.__webglTexture,ie),Bi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Kt.__webglTexture,Le,kt+Pn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Kt.__webglTexture,Le),ie!==0?K.blitFramebuffer(Ge,Qe,Ge+Be,Qe+Re,ke,lt,ke+Be,lt+Re,K.COLOR_BUFFER_BIT,K.NEAREST):Bi?K.copyTexSubImage3D(He,Le,ke,lt,kt+Pn,Ge,Qe,Be,Re):K.copyTexSubImage2D(He,Le,ke,lt,Ge,Qe,Be,Re);Pe.bindFramebuffer(K.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Bi?C.isDataTexture||C.isData3DTexture?K.texSubImage3D(He,Le,ke,lt,kt,Be,Re,ze,Tt,nn,Et.data):Z.isCompressedArrayTexture?K.compressedTexSubImage3D(He,Le,ke,lt,kt,Be,Re,ze,Tt,Et.data):K.texSubImage3D(He,Le,ke,lt,kt,Be,Re,ze,Tt,nn,Et):C.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Le,ke,lt,Be,Re,Tt,nn,Et.data):C.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Le,ke,lt,Et.width,Et.height,Tt,Et.data):K.texSubImage2D(K.TEXTURE_2D,Le,ke,lt,Be,Re,Tt,nn,Et);Pe.pixelStorei(K.UNPACK_ROW_LENGTH,cn),Pe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,mt),Pe.pixelStorei(K.UNPACK_SKIP_PIXELS,Oi),Pe.pixelStorei(K.UNPACK_SKIP_ROWS,sn),Pe.pixelStorei(K.UNPACK_SKIP_IMAGES,fa),Le===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&K.generateMipmap(He),Pe.unbindTexture()},this.initRenderTarget=function(C){qe.get(C).__webglFramebuffer===void 0&&Ke.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ke.setTextureCube(C,0):C.isData3DTexture?Ke.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ke.setTexture2DArray(C,0):Ke.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){G=0,Y=0,Q=null,Pe.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var u={U:{uNight:{value:0},uWet:{value:0},uSky:{value:new Ve("#88aacc")},uTime:{value:0}}},Fe=(i,e,t)=>i<e?e:i>t?t:i,je=(i,e,t)=>i+(e-i)*t,ue=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),Qn=(i,e)=>Math.floor(ue(i,e+1)),xt=i=>i[Math.floor(Math.random()*i.length)],es=(i,e,t)=>{let n=Fe((t-i)/(e-i),0,1);return n*n*(3-2*n)};function en(i,e){let t=(e-i)%(Math.PI*2);return t>Math.PI&&(t-=2*Math.PI),t<-Math.PI&&(t+=2*Math.PI),t}var ih=20241203;function mn(){return ih=ih*1664525+1013904223>>>0,ih/4294967296}var Je=(i,e)=>i+mn()*(e-i),ei=i=>i[Math.floor(mn()*i.length)];var Me=i=>i*100-600,yt=i=>i===6?11:7;function ts(i,e){return e>=9&&i<=4?"port":i<=1?"beach":i>=10&&e<=1?"lake":i>=8&&e<=3?"hills":i>=8&&e>=8?"slums":i>=4&&i<=7&&e>=4&&e<=7?"downtown":"suburb"}function kf(i,e){let t=Math.floor((i+600)/100),n=Math.floor((e+600)/100);return i>606?"desert":i<-606?"beach":e<-606?"mountain":e>606?"forest":ts(Fe(t,0,11),Fe(n,0,11))}var sh={port:"Harbor Works",beach:"Sandy Shores",lake:"Lake Verde",hills:"Verde Hills",slums:"La Ceniza",downtown:"Downtown",suburb:"Palm Grove",desert:"Mesa Desert",mountain:"Sierra Norte",forest:"Pinewood"},Mt=i=>Fe(Math.round((i+600)/100),0,12);function Xs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,d=new Ft;d.morphTargetsRelative=l;let f=0;for(let c=0;c<i.length;++c){let h=i[c],p=0,m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let o in h.attributes){if(!n.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+o+'" attribute exists among all geometries, or in none of them.'),null;r[o]===void 0&&(r[o]=[]),r[o].push(h.attributes[o]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let o in h.morphAttributes){if(!s.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[o].length!==i[0].morphAttributes[o].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+o+'" morph attribute.'),null;a[o]===void 0&&(a[o]=[]),a[o].push(h.morphAttributes[o]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let o;if(t)o=h.index.count;else if(h.attributes.position!==void 0)o=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;d.addGroup(f,o,c),f+=o}}if(t){let c=0,h=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let o=0;o<m.count;++o)h.push(m.getX(o)+c);c+=i[p].attributes.position.count}d.setIndex(h)}for(let c in r){let h=Hf(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;d.setAttribute(c,h)}for(let c in a){let h=a[c][0].length;if(h!==0){d.morphAttributes=d.morphAttributes||{},d.morphAttributes[c]=[];for(let p=0;p<h;++p){let m=[];for(let y=0;y<a[c].length;++y)m.push(a[c][y][p]);let o=Hf(m);if(!o)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;d.morphAttributes[c].push(o)}}}return d}function Hf(i){let e,t,n,s=-1,r=0;for(let f=0;f<i.length;++f){let c=i[f];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),l=new Gt(a,t,n),d=0;for(let f=0;f<i.length;++f){let c=i[f];if(c.isInterleavedBufferAttribute){let h=d/t;for(let p=0,m=c.count;p<m;p++)for(let o=0;o<t;o++){let y=c.getComponent(p,o);l.setComponent(p+h,o,y)}}else a.set(c.array,d);d+=c.count*t}return s!==void 0&&(l.gpuType=s),l}var ti=[{id:"apartment",name:"Safehouse Apartment",bi:3,bj:5,w:26,d:22,h:22,col:12167322,mk:4891647,icon:"\u{1F3E0}",sign:"APARTMENTS"},{id:"garage",name:"Modshop Garage",bi:2,bj:6,w:30,d:22,h:8,col:7043720,mk:16756768,icon:"\u{1F527}",sign:"MODSHOP"},{id:"gun",name:"Bullseye Arms",bi:3,bj:7,w:24,d:18,h:7,col:8014394,mk:16728128,icon:"\u{1F52B}",sign:"BULLSEYE ARMS"},{id:"clothes",name:"Threadz Clothing",bi:2,bj:4,w:24,d:18,h:8,col:13073050,mk:13660415,icon:"\u{1F455}",sign:"THREADZ"},{id:"store",name:"QuickMart",bi:4,bj:8,w:24,d:16,h:6,col:3971674,mk:4259728,icon:"\u{1F6D2}",sign:"QUICKMART 24H"},{id:"bank",name:"Costa Verde Bank",bi:5,bj:5,w:44,d:34,h:20,col:14209728,mk:16765514,icon:"\u{1F3E6}",sign:"COSTA BANK"},{id:"police",name:"Police Station",bi:6,bj:3,w:34,d:24,h:12,col:3824282,mk:4227327,icon:"\u{1F693}",sign:"POLICE DEPT"},{id:"hospital",name:"St. Marta Hospital",bi:7,bj:8,w:40,d:28,h:16,col:15265006,mk:16736384,icon:"\u{1F3E5}",sign:"HOSPITAL"},{id:"spray",name:"Spray & Go",bi:5,bj:8,w:22,d:16,h:6,col:15253536,mk:3203296,icon:"\u{1F3A8}",sign:"SPRAY & GO"},{id:"race",name:"Street Race Start",bi:4,bj:2,w:10,d:8,h:4,col:3355443,mk:16777215,icon:"\u{1F3C1}",sign:"RACE"},{id:"gas",name:"Gas Station",bi:6,bj:1,w:16,d:10,h:5,col:12595248,mk:16744496,icon:"\u26FD",sign:"FUEL"}];function ns(i){let e=(Me(i.bi)+Me(i.bi+1))/2,t=Me(i.bj)+yt(i.bj)+4.5;return{x:e,z:t}}function rh(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ei(n);return s.colorSpace=Zt,s.anisotropy=4,s}function Gf(i,e,t="#fff"){return rh(256,64,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle=t,n.lineWidth=4,n.strokeRect(4,4,s-8,r-8),n.fillStyle=t,n.font="bold 30px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(i,s/2,r/2+2)})}function yl(i,e,t,n){let s=e.geometry,r=e.material,a=e.count,l=new Map,d=new ut,f=new Ve;for(let c=0;c<a;c++){e.getMatrixAt(c,d);let h=d.elements[12],p=d.elements[14],m=Math.floor(h/t)+","+Math.floor(p/t),o=l.get(m);o||(o=[],l.set(m,o)),o.push(c)}i.remove(e);for(let[c,h]of l){let p=new wn(s,r,h.length);h.forEach((m,o)=>{e.getMatrixAt(m,d),p.setMatrixAt(o,d),e.instanceColor&&(e.getColorAt(m,f),p.setColorAt(o,f))}),p.instanceMatrix.needsUpdate=!0,p.computeBoundingSphere(),p.userData.ch=!0,i.add(p),n&&n.push(p)}}function Vf(i,e,t,n){let s=i.userData.chunks;if(s)for(let r of s){if(r.material.transparent&&r.material.opacity<.02){r.visible=!1;continue}let a=r.boundingSphere,l=Math.hypot(a.center.x-e,a.center.z-t)-a.radius;r.visible=l<n}}function Wf(i){let e=[];i.userData.chunks=e;let t={rects:new Map,all:[],barrels:[],pois:ti,trees:0},n=(D,H,k,$,se,re,be)=>{let me={x0:k,x1:$,z0:se,z1:re,h:be},ee=D*32+H;return(t.rects.get(ee)||t.rects.set(ee,[]).get(ee)).push(me),t.all.push(me),me};t.near=(D,H)=>{let k=Math.floor((D+600)/100),$=Math.floor((H+600)/100),se=[];for(let re=-1;re<=1;re++)for(let be=-1;be<=1;be++){let me=t.rects.get((k+re)*32+($+be));if(me)for(let ee of me)se.push(ee)}return se};let s=512,r=document.createElement("canvas");r.width=r.height=s;let a=r.getContext("2d"),l=a.createImageData(s,s),d={port:[112,114,118],beach:[218,196,142],hills:[84,126,58],lake:[40,110,150],slums:[112,92,70],downtown:[88,90,96],suburb:[96,140,70],desert:[206,168,106],mountain:[110,104,98],forest:[44,92,50]};for(let D=0;D<s;D++)for(let H=0;H<s;H++){let k=H/s*2e3-1e3,$=D/s*2e3-1e3,se;k>606?se="desert":k<-606?se="beach":$<-606?se="mountain":$>606?se="forest":se=ts(Fe(Math.floor((k+600)/100),0,11),Fe(Math.floor(($+600)/100),0,11));let re=d[se].slice(),be=(Math.sin(H*12.9898+D*78.233)*43758.5453%1+1)%1*14-7;if(k<-660&&(re=[40,120,160]),se==="forest"&&$>606&&(re=[44,92,50]),se==="lake"){let ee=((k+600)%100+100)%100,de=(($+600)%100+100)%100;(ee<6||ee>94||de<6||de>94)&&(re=[190,176,130])}let me=(D*s+H)*4;l.data[me]=Fe(re[0]+be,0,255),l.data[me+1]=Fe(re[1]+be,0,255),l.data[me+2]=Fe(re[2]+be,0,255),l.data[me+3]=255}a.putImageData(l,0,0);let f=new Ei(r);f.colorSpace=Zt,f.minFilter=Fn,f.anisotropy=4;let c=new gt({color:16777215});c.onBeforeCompile=D=>{Object.assign(D.uniforms,{uGround:{value:f},uWet:u.U.uWet,uSky:u.U.uSky,uTime:u.U.uTime,uNight:u.U.uNight}),D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(transformed,1.0)).xyz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform sampler2D uGround; uniform float uWet,uTime,uNight; uniform vec3 uSky;`).replace("#include <color_fragment>",`#include <color_fragment>
{
 vec2 p=vWP.xz;
 vec3 base=texture2D(uGround,(p+1000.0)/2000.0).rgb;
 float n=fract(sin(dot(floor(p*0.7),vec2(12.9898,78.233)))*43758.5453);
 base*=0.92+0.16*n;
 if(base.b>base.r+0.15&&p.x>-660.0){ base*=0.9+0.12*sin(p.x*0.6+uTime*1.5)*sin(p.y*0.5-uTime); }
 float ix=clamp(floor((p.x+600.0)/100.0+0.5),0.0,12.0); float iz=clamp(floor((p.y+600.0)/100.0+0.5),0.0,12.0);
 float hwx=(ix==6.0)?11.0:7.0; float hwz=(iz==6.0)?11.0:7.0;
 float dx=abs(p.x-(ix*100.0-600.0)); float dz=abs(p.y-(iz*100.0-600.0));
 bool g=p.x>-607.0&&p.x<607.0&&p.y>-607.0&&p.y<607.0;
 bool rx=g&&dx<hwx; bool rz=g&&dz<hwz; bool road=rx||rz;
 float sw=(g&&!road&&(dx<hwx+3.0||dz<hwz+3.0))?1.0:0.0;
 vec3 col=mix(base,vec3(0.56,0.55,0.5)*(0.9+0.15*n),sw);
 vec3 asph=vec3(0.12,0.12,0.14)*(0.88+0.24*n);
 float mark=0.0;
 if(!(rx&&rz)){
  if(rx){ float c=step(dx,0.18)*step(fract(p.y/8.0),0.55); float e=step(hwx-0.7,dx)*step(dx,hwx-0.45); mark=max(c,e); if(ix==6.0){mark=max(mark,step(abs(dx-5.5),0.14)*step(fract(p.y/6.0),0.6));}
        if(dz>hwz+1.0&&dz<hwz+4.0) mark=max(mark,step(fract(p.x/1.5),0.5)); }
  if(rz){ float c=step(dz,0.18)*step(fract(p.x/8.0),0.55); float e=step(hwz-0.7,dz)*step(dz,hwz-0.45); mark=max(mark,max(c,e)); if(iz==6.0){mark=max(mark,step(abs(dz-5.5),0.14)*step(fract(p.x/6.0),0.6));}
        if(dx>hwx+1.0&&dx<hwx+4.0) mark=max(mark,step(fract(p.y/1.5),0.5)); }
 }
 col=mix(col,asph,road?1.0:0.0);
 col=mix(col,vec3(0.86,0.83,0.7),mark*(road?1.0:0.0));
 float wet=uWet*(road?1.0:0.0);
 col=mix(col,col*0.5+uSky*0.16,wet*0.85);
 diffuseColor.rgb=col;
}`)};let h=new Oe(new on(4e3,4e3),c);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,i.add(h);let p=new gt({color:1863572});p.onBeforeCompile=D=>{D.uniforms.uTime=u.U.uTime,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*0.08+uTime*0.9)*0.5+cos(position.y*0.07+uTime*0.7)*0.4;
vWP=(modelMatrix*vec4(transformed,1.0)).xyz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vWP;`).replace("#include <color_fragment>",`#include <color_fragment>
 { float f=smoothstep(-646.0,-662.0,vWP.x); float st=sin(vWP.x*0.5+vWP.z*0.3+uTime*2.0)*sin(vWP.z*0.4-uTime*1.3);
   diffuseColor.rgb+=vec3(0.05,0.1,0.12)*st; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.9,0.97,1.0),f*(0.5+0.5*sin(vWP.z*0.8+uTime*2.5))); }`)};let m=new Oe(new on(1400,3e3,60,60),p);m.rotation.x=-Math.PI/2,m.position.set(-1355,-.4,0),i.add(m);let o=new ht(1,1,1);o.translate(0,.5,0);let y=new gt({color:16777215});y.onBeforeCompile=D=>{D.uniforms.uNight=u.U.uNight,D.uniforms.uWet=u.U.uWet,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vNW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*instanceMatrix*vec4(transformed,1.0)).xyz; vNW=normalize(mat3(instanceMatrix)*normal);`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vNW; uniform float uNight,uWet;`).replace("#include <color_fragment>",`#include <color_fragment>
 { vec3 an=abs(vNW);
   if(an.y<0.5){
     float u=(an.x>0.5)?vWP.z:vWP.x; vec2 cell=vec2(u/3.2,vWP.y/3.6); vec2 f=fract(cell); vec2 id=floor(cell);
     float win=step(0.18,f.x)*step(f.x,0.82)*step(0.2,f.y)*step(f.y,0.78)*step(2.2,vWP.y);
     float sd=vColor.r*17.0+vColor.g*5.0+vColor.b*3.0;
     float h=fract(sin(dot(id+sd,vec2(12.9898,78.233)))*43758.5453);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.14,0.2,0.28)*(0.8+0.6*h)+uWet*0.05,win*0.8);
     float lit=step(0.55,h)*win;
     totalEmissiveRadiance+=lit*mix(vec3(1.0,0.78,0.45),vec3(0.6,0.85,1.0),step(0.85,h))*uNight*1.3;
   } }`)};let x=new Map,g=[],v=new Ve;function M(D,H,k,$,se,re,be,me,ee=!0){g.push({k:Math.floor(D/4)*8+Math.floor(H/4),cx:k,cz:$,w:se,d:re,h:be,col:me}),ee&&n(D,H,k-se/2,k+se/2,$-re/2,$+re/2,be)}let b={downtown:[9082536,7307156,11055288,8030862,6187642,12101776],port:[9071184,6978176,9465952,7831430],beach:[15784104,9425112,15769760,15920336,10539168],hills:[15789024,15260872,14209216,16117992],slums:[9071192,7240298,10127978,8022650,5925498,10516576],suburb:[14733488,13227712,14203048,12110040,15261912,13680784]},E=new Map(ti.map(D=>[D.bi*32+D.bj,D])),w=[12597547,2719929,15105570,2600544,15844367,8359053,9323693],_=[];for(let D=0;D<12;D++)for(let H=0;H<12;H++){let k=ts(D,H),$=Me(D)+yt(D)+4,se=Me(D+1)-yt(D+1)-4,re=Me(H)+yt(H)+4,be=Me(H+1)-yt(H+1)-4,me=($+se)/2,ee=(re+be)/2,de=se-$,pe=be-re,Se=E.get(D*32+H),_e=b[k]||b.suburb;if(k==="lake"){n(D,H,$-2,se+2,re-2,be+2,5);continue}if(Se){M(D,H,me,ee+8,Se.w,Se.d,Se.h,Se.col),t.poiBuilding=t.poiBuilding||{},t.poiBuilding[Se.id]={x:me,z:ee+8,w:Se.w,d:Se.d,h:Se.h};for(let Ue=0;Ue<6;Ue++)_.push([$+Je(2,de-2),re+Je(2,pe-2)]);continue}if(k==="downtown")if(mn()<.5)M(D,H,me,ee,Je(46,66),Je(46,66),Je(70,170),ei(_e));else for(let Ue=0;Ue<2;Ue++)for(let Ce=0;Ce<2;Ce++)M(D,H,$+de*(.25+.5*Ue),re+pe*(.25+.5*Ce),Je(26,34),Je(26,34),Je(34,100),ei(_e));else if(k==="port")if(H===9||mn()<.4){for(let et=0;et<14;et++){let K=2.6*Math.ceil(Je(1,3)),Lt=$+8+et%4*18,nt=re+8+Math.floor(et/4)*18;M(D,H,Lt,nt,12,2.6*2.2,K,ei(w))}let Ue=me,Ce=ee;M(D,H,Ue-14,Ce,2,2,34,14721056),M(D,H,Ue+14,Ce,2,2,34,14721056),M(D,H,Ue,Ce,32,2,2,14721056,!1),g[g.length-1].cy=34,t.barrels.push({x:me+20,z:ee+30,t:"barrel"},{x:me+22,z:ee+30,t:"barrel"},{x:me+21,z:ee+32,t:"barrel"})}else M(D,H,$+de*.27,ee,Je(28,36),Je(50,70),Je(10,16),ei(_e)),M(D,H,$+de*.74,ee,Je(28,36),Je(50,70),Je(10,16),ei(_e)),t.barrels.push({x:me,z:ee+pe*.4,t:"barrel"},{x:me+2,z:ee+pe*.4,t:"barrel"});else if(k==="beach"){for(let Ue=0;Ue<3;Ue++)M(D,H,se-10,re+pe*(.18+.32*Ue),Je(12,18),Je(16,22),Je(5,12),ei(_e));for(let Ue=0;Ue<5;Ue++)_.push([$+Je(0,de*.5),re+Je(0,pe)])}else if(k==="hills"){let Ue=1+Math.floor(mn()*2);for(let Ce=0;Ce<Ue;Ce++)M(D,H,$+de*(Ce?.7:.3),re+pe*(.3+.4*mn()),Je(24,32),Je(20,28),Je(9,14),ei(_e));for(let Ce=0;Ce<14;Ce++)_.push([$+Je(0,de),re+Je(0,pe)])}else if(k==="slums")for(let Ue=0;Ue<3;Ue++)for(let Ce=0;Ce<3;Ce++)mn()<.92&&M(D,H,$+de*(.17+.33*Ue),re+pe*(.17+.33*Ce),Je(15,22),Je(15,22),Je(6,19),ei(_e));else{for(let Ue=0;Ue<3;Ue++)for(let Ce=0;Ce<3;Ce++)mn()<.85&&M(D,H,$+de*(.17+.33*Ue),re+pe*(.17+.33*Ce),Je(12,17),Je(12,17),Je(5,8),ei(_e));for(let Ue=0;Ue<4;Ue++)_.push([$+Je(0,de),re+Je(0,pe)])}}{let D=ti.find(k=>k.id==="gas"),H=ns(D);for(let k=0;k<4;k++)t.barrels.push({x:H.x-9+k*6,z:H.z+10,t:"pump"})}let S=new Map;for(let D of g)S.has(D.k)||S.set(D.k,[]),S.get(D.k).push(D);let R=new Ut;for(let[D,H]of S){let k=new wn(o,y,H.length);H.forEach(($,se)=>{R.position.set($.cx,$.cy||0,$.cz),R.scale.set($.w,$.h,$.d),R.rotation.set(0,0,0),R.updateMatrix(),k.setMatrixAt(se,R.matrix),v.setHex($.col);let re=.9+mn()*.2;v.multiplyScalar(re),k.setColorAt(se,v)}),k.instanceMatrix.needsUpdate=!0,k.instanceColor.needsUpdate=!0,k.castShadow=!0,k.receiveShadow=!0,k.computeBoundingSphere(),i.add(k),e.push(k)}for(let D of ti){let H=t.poiBuilding&&t.poiBuilding[D.id];if(!H)continue;let k=Gf(D.sign,"#"+new Ve(D.mk).getHexString().replace(/^/,""),"#fff"),$=new Oe(new on(Math.min(18,H.w*.8),4.5),new pt({map:k}));$.position.set(H.x,Math.min(H.h-1.5,6.5),H.z-H.d/2-.05),$.rotation.y=Math.PI,i.add($);let se=$.clone();se.position.z=H.z+H.d/2+.05,se.rotation.y=0,i.add(se)}[["NOVAFIZZ","#d12a5a"],["SUNRISE MOBILE","#e08a10"],["KOI BURGER","#2a8a4a"],["ZEPHYR AIR","#2a6ad0"],["VOLTA ENERGY","#8a2ad0"],["PALMA RESORTS","#10a8a0"],["TURBO TIRE","#c03030"],["CASA VERDE","#3a7a3a"]].forEach((D,H)=>{let k=Gf(D[0],D[1]),$=2+H,se=H*137%90-45,re=Me($%12+0)+yt($)+3,be=Me(6)-60+se*3,me=Me(6)+22+(H%2?0:-44),ee=-500+H*120,de=new Oe(new ht(.8,12,.8),new gt({color:5592405}));de.position.set(me,6,ee),i.add(de);let pe=new Oe(new on(16,4),new pt({map:k,side:dn}));pe.position.set(me,13,ee),pe.rotation.y=Math.PI/2,i.add(pe),n(5,5,me-.5,me+.5,ee-.5,ee+.5,12),t.all.pop(),t.rects.get(165).pop()});for(let D=0;D<10;D++){let H=rh(128,128,(me,ee,de)=>{me.fillStyle="rgba(0,0,0,0)",me.clearRect(0,0,ee,de);let pe=["#ff3a8c","#3affd0","#ffe03a","#8a3aff"];me.lineWidth=10,me.lineCap="round";for(let Se=0;Se<4;Se++)me.strokeStyle=pe[(D+Se)%4],me.beginPath(),me.moveTo(10+Math.random()*30,20+Se*26),me.bezierCurveTo(40,Math.random()*128,80,Math.random()*128,120,20+Se*26),me.stroke()}),k=new Oe(new on(7,7),new pt({map:H,transparent:!0})),$=8+D%4,se=8+Math.floor(D/4)%4,re=Me($)+yt($)+4,be=Me(se)+yt(se)+4;k.position.set(re-.3+D%3*0,3.8,be+12+D*5%60),k.rotation.y=-Math.PI/2,i.add(k)}let F=new jt(.25,.35,2.4,5);F.translate(0,1.2,0);let O=new zn(2,3.6,6);O.translate(0,3.6,0);let J=new zn(1.5,3,6);J.translate(0,5.6,0);function N(D,H){let k=new Ve(H),$=D.attributes.position.count,se=new Float32Array($*3);for(let re=0;re<$;re++)se[re*3]=k.r,se[re*3+1]=k.g,se[re*3+2]=k.b;return D.setAttribute("color",new Gt(se,3)),D}let j=Xs([N(F,5914664),N(O,3111482),N(J,3836484)].map(D=>D.toNonIndexed()));for(let D=0;D<(u.mobile?450:900);D++){let H=Je(-640,900),k=Je(625,900);H<-640||_.push([H,k])}for(let D=0;D<120;D++)_.push([Je(-640,-612),Je(-590,590)]);for(let D=0;D<260;D++)_.push([Je(620,700),Je(-600,600)]);let G=new wn(j,new gt({vertexColors:!0}),_.length);_.forEach((D,H)=>{let k=Je(.8,1.6);R.position.set(D[0],0,D[1]),R.scale.set(k,k*Je(.9,1.3),k),R.rotation.set(0,mn()*6,0),R.updateMatrix(),G.setMatrixAt(H,R.matrix),v.setHSL(.28+mn()*.08,.5,.8+mn()*.3),G.setColorAt(H,v)}),G.castShadow=!1,G.computeBoundingSphere(),i.add(G),yl(i,G,160,e);let Y=new gt({color:8024424,flatShading:!0});for(let D=0;D<16;D++){let H=Je(120,260),k=Je(120,260),$=new Oe(new zn(H,k,7,2),Y);$.position.set(-900+D*130+Je(-30,30),k/2-4,-820-Je(0,250)),$.rotation.y=mn()*6,$.scale.y=1,i.add($);let se=new Oe(new zn(H*.3,k*.28,7),new gt({color:15790837,flatShading:!0}));se.position.set($.position.x,k*.86-4,$.position.z),se.rotation.y=$.rotation.y,i.add(se)}for(let D=0;D<8;D++){let H=Je(100,200),k=Je(90,170),$=new Oe(new zn(H,k,7,2),new gt({color:10520680,flatShading:!0}));$.position.set(1150+Je(0,200),k/2-4,-700+D*190),i.add($)}let Q=[];for(let D=0;D<13;D++){let H=yt(D),k=Me(D);for(let $=-6;$<6;$++){let se=$*100+25,re=$*100+75;for(let be of[se,re])for(let me of[-1,1]){let ee=me*(H+1.4);Q.push([k+ee,be,me>0?-1:1,0]),Q.push([be,k+ee,0,me>0?-1:1])}}}let L=Q.filter((D,H)=>Math.abs(D[0])<600&&Math.abs(D[1])<600&&(!u.mobile||H%2===0)),W=new wn(new ht(.22,7,.22).translate(0,3.5,0),new gt({color:4211784}),L.length),T=new wn(new ht(.9,.25,.5).translate(0,7.1,0),new pt({color:16770728}),L.length),U=rh(64,64,D=>{let H=D.createRadialGradient(32,32,0,32,32,32);H.addColorStop(0,"rgba(255,220,150,0.9)"),H.addColorStop(1,"rgba(255,200,120,0)"),D.fillStyle=H,D.fillRect(0,0,64,64)});U.colorSpace=Hn;let z=new pt({map:U,transparent:!0,depthWrite:!1,blending:En,opacity:0});t.glowMat=z,t.lampHead=T.material;let I=new wn(new on(16,16).rotateX(-Math.PI/2).translate(0,.08,0),z,L.length);L.forEach((D,H)=>{R.position.set(D[0],0,D[1]),R.scale.set(1,1,1),R.rotation.set(0,0,0),R.updateMatrix(),W.setMatrixAt(H,R.matrix),T.setMatrixAt(H,R.matrix),R.position.set(D[0]+D[2]*-3,0,D[1]+D[3]*-3),R.updateMatrix(),I.setMatrixAt(H,R.matrix)}),W.computeBoundingSphere(),T.computeBoundingSphere(),I.computeBoundingSphere(),i.add(W,T,I),yl(i,W,160,e),yl(i,T,160,e),yl(i,I,160,e),t.lampCount=L.length,t.markers=[];let X=new jt(2.2,2.2,6,20,1,!0);for(let D of ti){let H=ns(D),k=new Oe(X,new pt({color:D.mk,transparent:!0,opacity:.32,side:dn,depthWrite:!1,blending:En}));k.position.set(H.x,3,H.z),i.add(k),t.markers.push({poi:D,mesh:k,x:H.x,z:H.z})}return t}var ah=i=>new Ve(i),wv=[[0,{top:"#04061a",hor:"#0a1030",sun:"#8899cc",si:0,hs:"#1a2450",hg:"#0c0e18",hi:.55,fog:"#0a0e24"}],[5,{top:"#0a1030",hor:"#2a2a58",sun:"#8899cc",si:0,hs:"#2a3060",hg:"#10121a",hi:.55,fog:"#1a1c3a"}],[6.5,{top:"#3a5a9a",hor:"#ff9a5a",sun:"#ffb070",si:1.5,hs:"#9ab0d8",hg:"#4a4030",hi:.7,fog:"#e0a080"}],[9,{top:"#2f6fd0",hor:"#a4c8ee",sun:"#fff2dc",si:2.6,hs:"#b0d0ff",hg:"#6a6a50",hi:.85,fog:"#a8c8e8"}],[13,{top:"#2a68d0",hor:"#acd2f2",sun:"#ffffff",si:2.9,hs:"#b8d4ff",hg:"#707058",hi:.9,fog:"#aecee8"}],[17,{top:"#3a68b8",hor:"#f0b078",sun:"#ffc080",si:2.5,hs:"#c0c8e8",hg:"#605040",hi:.8,fog:"#e8b890"}],[18.8,{top:"#4a3a7a",hor:"#ff6a3a",sun:"#ff7a40",si:1.6,hs:"#a08ab8",hg:"#4a3a30",hi:.65,fog:"#c86a50"}],[20.5,{top:"#1a1a4a",hor:"#7a3a6a",sun:"#8a5a90",si:.1,hs:"#4a4a88",hg:"#1a1a28",hi:.6,fog:"#4a2a50"}],[22,{top:"#06081c",hor:"#10163a",sun:"#8899cc",si:0,hs:"#202858",hg:"#0c0e18",hi:.55,fog:"#0c1028"}],[24,{top:"#04061a",hor:"#0a1030",sun:"#8899cc",si:0,hs:"#1a2450",hg:"#0c0e18",hi:.55,fog:"#0a0e24"}]],Ml=wv.map(i=>[i[0],Object.fromEntries(Object.entries(i[1]).map(([e,t])=>[e,typeof t=="string"?ah(t):t]))]);function Tv(i){let e=0;for(;e<Ml.length-2&&i>=Ml[e+1][0];)e++;let t=Ml[e],n=Ml[e+1],s=Fe((i-t[0])/(n[0]-t[0]),0,1),r={};for(let a in t[1])r[a]=t[1][a].isColor?t[1][a].clone().lerp(n[1][a],s):je(t[1][a],n[1][a],s);return r}var Xf={clear:{fog:.0016,rain:0,wet:0,cloud:.18,dark:0,light:1},cloudy:{fog:.0026,rain:0,wet:0,cloud:.75,dark:.35,light:.85},rain:{fog:.0042,rain:1,wet:1,cloud:1,dark:.6,light:.7},fog:{fog:.0125,rain:0,wet:.2,cloud:.5,dark:.3,light:.85},storm:{fog:.0055,rain:1.7,wet:1,cloud:1,dark:.85,light:.5}};function qf(i,e){let t={hour:17.6,weatherName:"clear",w:{...Xf.clear},nextChange:150,flash:0,thunderQ:[],forced:!1};i.fog=new yr(11193582,.0016);let n=new Tn({side:Qt,depthWrite:!1,fog:!1,uniforms:{uTop:{value:ah("#2f6fd0")},uHor:{value:ah("#a4c8ee")},uSun:{value:new V(0,1,0)},uNight:u.U.uNight,uTime:u.U.uTime,uCloud:{value:.2},uFlash:{value:0},uDark:{value:0}},vertexShader:"varying vec3 vDir; void main(){vDir=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position=p.xyww;}",fragmentShader:`varying vec3 vDir; uniform vec3 uTop,uHor,uSun; uniform float uNight,uTime,uCloud,uFlash,uDark;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p*=2.02;a*=.5;}return v;}
    void main(){ vec3 d=normalize(vDir); float h=clamp(d.y,0.,1.);
      vec3 col=mix(uHor,uTop,pow(h,0.55));
      float sd=max(dot(d,uSun),0.); col+=(pow(sd,48.)*vec3(1.,.8,.55)*1.4+pow(sd,5.)*uHor*0.5)*(1.-uNight)*(1.-uDark*0.7);
      float md=max(dot(d,-uSun),0.); col+=pow(md,600.)*vec3(0.9,0.95,1.)*uNight*1.6*(1.-uDark);
      if(d.y<0.) col=mix(uHor,uHor*0.55,clamp(-d.y*5.,0.,1.));
      vec3 sp=floor(d*160.); float st=step(0.9972,hash(sp.xy+sp.z*7.31))*uNight*step(0.06,d.y)*(1.-uCloud*0.8); col+=vec3(st);
      float cl=fbm(d.xz/(d.y+0.3)*1.3+uTime*0.012); cl=smoothstep(0.55-uCloud*0.35,0.95,cl)*uCloud*smoothstep(0.0,0.15,d.y);
      vec3 cc=mix(vec3(1.0),uHor*1.1,0.35)*(1.0-0.55*uNight)*(1.0-uDark*0.65); col=mix(col,cc,cl);
      col=mix(col,col*(1.0-0.45*uDark),0.8);
      col+=uFlash*vec3(0.7,0.75,1.0)*(0.4+cl); gl_FragColor=vec4(col,1.0); }`}),s=new Oe(new qi(1500,24,16),n);s.renderOrder=-10,s.frustumCulled=!1,i.add(s),t.dome=s;let r=new Os(16777215,2);r.castShadow=!0,i.add(r,r.target),t.sun=r;let a=new Os(8952285,.3);u.mobile||i.add(a,a.target),t.moon=a;let l=new Xr(11193599,6706500,.8);i.add(l),t.hemi=l,t.setShadow=(m,o)=>{if(r.castShadow=m,m){r.shadow.mapSize.set(o,o);let y=r.shadow.camera;y.left=-55,y.right=55,y.top=55,y.bottom=-55,y.near=1,y.far=260,r.shadow.bias=-6e-4,r.shadow.normalBias=.4,r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null)}};let d=1100,f=new Float32Array(d*6),c=new Float32Array(d*3);for(let m=0;m<d;m++)c[m*3]=ue(-30,30),c[m*3+1]=ue(0,26),c[m*3+2]=ue(-30,30);let h=new Ft;h.setAttribute("position",new Gt(f,3));let p=new Rr(h,new Ti({color:11189200,transparent:!0,opacity:0,depthWrite:!1}));return p.frustumCulled=!1,p.visible=!1,i.add(p),t.setWeather=(m,o)=>{t.weatherName=m,t.forced=!!o,t.nextChange=o?9999:ue(150,300)},t.update=(m,o,y,x=1)=>{t.hour=(t.hour+m*x/60)%24;let g=t.hour,v=Tv(g),M=Xf[t.weatherName];for(let J in M)t.w[J]=je(t.w[J],M[J],Math.min(1,m*.35));if(t.nextChange-=m,t.nextChange<=0&&!t.forced){let J=Math.random();t.setWeather(J<.45?"clear":J<.65?"cloudy":J<.82?"rain":J<.92?"fog":"storm")}let b=g>=19?es(19,21,g):g<5?1:g<6.5?1-es(5,6.5,g):0;u.U.uNight.value=b,u.U.uWet.value=t.w.wet;let E=(g-6.5)/12*Math.PI,w=new V(Math.cos(E),Math.sin(E),.32).normalize(),_=w.y,S=es(-.12,.12,_);t.sun.color.copy(v.sun),t.sun.intensity=v.si*S*je(1,.3,t.w.dark)*(1+.2*t.flash),t.sun.position.copy(y).addScaledVector(w,120),t.sun.target.position.copy(y),_<.04&&t.sun.castShadow&&(t.sun.position.y=Math.max(t.sun.position.y,y.y+18)),t.moon.intensity=.45*b*(1-t.w.dark*.5),t.moon.position.copy(y).addScaledVector(w,-120),t.moon.target.position.copy(y),t.hemi.color.copy(v.hs),t.hemi.groundColor.copy(v.hg),t.hemi.intensity=v.hi*(.9+.5*b)*t.w.light+t.flash*1.2;let R=v.fog.clone().lerp(new Ve(8028812),t.w.dark*.55*(1-b*.8));i.fog.color.copy(R),i.fog.density=t.w.fog,u.U.uSky.value.copy(v.hor);let P=n.uniforms;P.uTop.value.copy(v.top),P.uHor.value.copy(v.hor),P.uSun.value.copy(w),P.uCloud.value=t.w.cloud,P.uDark.value=t.w.dark,P.uFlash.value=t.flash,s.position.copy(o.position),t.weatherName==="storm"&&Math.random()<m*.12&&t.flash<.1&&(t.flash=1,t.thunderQ.push(ue(.4,2.8))),t.flash=Math.max(0,t.flash-m*3.2);for(let J=t.thunderQ.length-1;J>=0;J--)t.thunderQ[J]-=m,t.thunderQ[J]<=0&&(t.thunderQ.splice(J,1),u.audio&&u.audio.thunder());let F=Math.min(1,t.w.rain);if(p.visible=t.w.rain>.03,p.material.opacity=.28*Math.min(1.3,t.w.rain)*(b>.5?1.3:1),p.visible){let J=o.position,N=h.attributes.position.array,j=34,G=.12;for(let Y=0;Y<d;Y++){c[Y*3+1]-=j*m,c[Y*3+1]<-1&&(c[Y*3+1]+=26,c[Y*3]=ue(-30,30),c[Y*3+2]=ue(-30,30));let Q=J.x+c[Y*3],L=J.y-3+c[Y*3+1],W=J.z+c[Y*3+2];N[Y*6]=Q,N[Y*6+1]=L,N[Y*6+2]=W,N[Y*6+3]=Q+G,N[Y*6+4]=L+.9,N[Y*6+5]=W}h.attributes.position.needsUpdate=!0}let O=es(.05,.8,b+(t.w.dark>.5?.25:0));u.world&&(u.world.glowMat.opacity=.65*O,u.world.lampHead.color.setRGB(je(.35,1,O),je(.33,.9,O),je(.28,.65,O))),t.night=b,t.elev=_,e.toneMappingExposure=je(1,1.18,b*.6)},t}var bl=i=>440*Math.pow(2,(i-69)/12),Sl=[{name:"Costa FM 101.3",genre:"Synthwave",dj:"DJ Marisol",bpm:104,col:"#ff4fa8"},{name:"Hot 95 Beats",genre:"Hip-Hop",dj:"MC Tavo",bpm:90,col:"#ffd23a"},{name:"Dune Rock Radio",genre:"Desert Rock",dj:"Big Ray",bpm:128,col:"#ff7a30"}],Ev={0:["You are listening to Costa FM, the sound of the sunset.","Palm trees, neon and a full tank. That is Costa Verde.","Next up, something smooth for the night drive."],1:["Hot 95, where the bass never sleeps.","Shout out to everybody stuck in downtown traffic.","Tavo on the mic, keep it moving, Costa Verde."],2:["Dune Rock Radio, turn it up until the speakers cry.","Big Ray here. Dust, riffs and open highway.","This one goes out to the desert crew."]},Av=["Sounds like somebody has the whole police department on their tail! Keep driving!","Breaking: a chase is heating up. Whoever you are, do not slow down.","Sirens everywhere tonight. I love this city."];function Yf(){let i={ctx:null,on:!1,vol:.8,musicVol:.6,station:-1,intensity:0,engines:[],siren:null},e,t,n,s,r,a,l,d,f;i.init=function(){if(e){e.state==="suspended"&&e.resume();return}try{e=new(window.AudioContext||window.webkitAudioContext)}catch{return}i.ctx=e,t=e.createGain(),t.gain.value=i.vol;let L=e.createDynamicsCompressor();L.threshold.value=-14,L.ratio.value=6,t.connect(L),L.connect(e.destination),n=e.createGain(),s=e.createGain(),r=e.createGain(),s.gain.value=i.musicVol*.6,r.gain.value=.7,n.connect(t),s.connect(t),r.connect(t);let W=e.sampleRate*(u.mobile?.4:1.6),T=e.createBuffer(2,W,e.sampleRate);for(let k=0;k<2;k++){let $=T.getChannelData(k);for(let se=0;se<W;se++)$[se]=(Math.random()*2-1)*Math.pow(1-se/W,2.6)}a=e.createConvolver(),a.buffer=T,l=e.createGain(),l.gain.value=.5,l.connect(a);let U=e.createGain();U.gain.value=.6,a.connect(U),U.connect(t);let z=e.sampleRate*2;d=e.createBuffer(1,z,e.sampleRate);let I=d.getChannelData(0);for(let k=0;k<z;k++)I[k]=Math.random()*2-1;f=e.createBuffer(1,z,e.sampleRate);let X=f.getChannelData(0),D=0;for(let k=0;k<z;k++)D=(D+.02*(Math.random()*2-1))/1.02,X[k]=D*3.5;for(let k=0;k<5;k++){let $=e.createOscillator(),se=e.createOscillator();$.type="sawtooth",se.type="square";let re=e.createBiquadFilter();re.type="lowpass",re.frequency.value=500;let be=e.createGain();be.gain.value=0;let me=e.createStereoPanner();$.connect(re),se.connect(re),re.connect(be),be.connect(me),me.connect(n),$.start(),se.start(),i.engines.push({o1:$,o2:se,f:re,g:be,pan:me,car:null})}{let k=e.createOscillator();k.type="triangle";let $=e.createGain();$.gain.value=0;let se=e.createBiquadFilter();se.type="bandpass",se.frequency.value=1100,se.Q.value=.7,k.connect(se),se.connect($),$.connect(n),k.start(),i.siren={o:k,g:$}}let H=(k,$,se,re)=>{let be=e.createBufferSource();be.buffer=k,be.loop=!0;let me=e.createBiquadFilter();me.type=$,me.frequency.value=se,re&&(me.Q.value=re);let ee=e.createGain();return ee.gain.value=0,be.connect(me),me.connect(ee),ee.connect(r),be.start(),{s:be,f:me,g:ee}};i.rainBed=H(d,"highpass",1400,.5),i.windBed=H(d,"bandpass",500,.6),i.cityBed=H(f,"lowpass",380),i.seaBed=H(d,"lowpass",700),i.on=!0,i.startRadioLoop()},i.setVol=L=>{i.vol=L,t&&(t.gain.value=L)},i.setMusicVol=L=>{i.musicVol=L,s&&(s.gain.value=L*.6)};let c=(L,W)=>{let T=u.cam;if(!T)return{g:1,p:0};let U=L-T.position.x,z=W-T.position.z,I=Math.sqrt(U*U+z*z),X=Math.cos(u.camYaw||0),D=-Math.sin(u.camYaw||0),H=(U*-X+z*-D)/(I||1);return{g:Fe(1/(1+I*I/900),0,1),p:Fe(H*.8,-1,1),d:I}};i.spat=c;function h(L,W,T,U,z,I,X,D){if(!e)return;let H=e.createBufferSource();H.buffer=d,H.loop=!0;let k=e.createBiquadFilter();k.type=U,k.frequency.value=z,I&&(k.Q.value=I);let $=e.createGain();$.gain.setValueAtTime(0,L),$.gain.linearRampToValueAtTime(T,L+.004),$.gain.exponentialRampToValueAtTime(1e-4,L+W),H.connect(k),k.connect($);let se=$;if(D){let re=e.createStereoPanner();re.pan.value=D.p,$.connect(re),se=re}return se.connect(X||n),H.start(L,Math.random()),H.stop(L+W+.05),$}function p(L,W,T,U,z,I,X,D){if(!e)return;let H=e.createOscillator();H.type=T,H.frequency.setValueAtTime(U,L),z&&H.frequency.exponentialRampToValueAtTime(z,L+W);let k=e.createGain();k.gain.setValueAtTime(0,L),k.gain.linearRampToValueAtTime(I,L+.005),k.gain.exponentialRampToValueAtTime(1e-4,L+W),H.connect(k);let $=k;if(D){let se=e.createStereoPanner();se.pan.value=D.p,k.connect(se),$=se}$.connect(X||n),H.start(L),H.stop(L+W+.05)}let m=()=>e?e.currentTime:0,o={};function y(L){let W={pistol:[.5,.45,.18],smg:[.38,.55,.12],shotgun:[.9,.25,.3],rifle:[.6,.35,.2],sniper:[1,.2,.5],rpg:[1,.12,.6]}[L]||[.5,.4,.15],T=e.sampleRate,U=Math.floor(T*W[2]),z=e.createBuffer(1,U,T),I=z.getChannelData(0),X=0;for(let D=0;D<U;D++){let H=D/T,k=Math.exp(-H*(5/W[2]));X+=(Math.random()*2-1-X)*W[1],I[D]=(X*.9+Math.sin(6.28*(40+100*Math.exp(-H*30))*H)*.8*Math.exp(-H*25))*k}return z}let x=0;i.gun=(L,W,T)=>{if(!e)return;if(u.mobile){let D=e.currentTime;if(D-x<.05)return;x=D;let H=W===void 0?{g:1}:c(W,T);if(H.g<.06)return;let k=o[L]||(o[L]=y(L)),$=e.createBufferSource();$.buffer=k;let se=e.createGain();se.gain.value=.8*Math.max(.1,H.g),$.connect(se),se.connect(n),$.start();return}let U=W===void 0?{g:1,p:0,d:0}:c(W,T),z=m(),I={pistol:[.5,2200,.18],smg:[.38,3e3,.12],shotgun:[.9,1200,.3],rifle:[.6,1800,.2],sniper:[1,900,.5],rpg:[1,500,.6]}[L]||[.5,2e3,.15],X=I[0]*Math.max(.05,U.g);if(h(z,I[2],X,"lowpass",I[1],.7,n,U),p(z,.12,"sine",140,40,X*.9,n,U),U.d>20||L==="sniper"||L==="shotgun"){let D=h(z,I[2]*1.5,X*.5,"lowpass",I[1]*.6,.7,l,U)}},i.step=(L,W)=>{if(!e)return;let T={concrete:[2200,.1],sand:[600,.07],grass:[900,.07],water:[1800,.12]}[L]||[1800,.08];h(m(),.07,T[1]*(W||1),"bandpass",T[0],1.2)},i.punch=(L,W)=>{let T=c(L,W);p(m(),.12,"sine",160,60,.5*T.g,n,T),h(m(),.08,.3*T.g,"lowpass",900,.7,n,T)},i.impact=(L,W,T)=>{let U=W===void 0?{g:1,p:0}:c(W,T),z=Fe(L,.1,1)*U.g;h(m(),.25,z*.9,"lowpass",1400,.8,n,U),p(m(),.2,"sawtooth",120,50,z*.35,n,U),L>.5&&h(m()+.02,.3,z*.35,"highpass",3500,.5,n,U)},i.explosion=(L,W)=>{let T=c(L,W),U=Fe(T.g*1.4,.15,1.2);h(m(),1.4,U,"lowpass",500,.6,n,T),h(m(),1.8,U*.6,"lowpass",300,.5,l,T),p(m(),.9,"sine",90,25,U*1.1,n,T)},i.thunder=()=>{e&&(h(m(),3.2,.9,"lowpass",260,.5,n),h(m()+.3,2.4,.5,"lowpass",200,.5,l))},i.horn=(L,W,T=1)=>{if(!e)return;let U=L===void 0?{g:1,p:0}:c(L,W),z=m();for(let I of[392*T,494*T]){let X=e.createOscillator();X.type="square",X.frequency.value=I;let D=e.createGain();D.gain.setValueAtTime(0,z),D.gain.linearRampToValueAtTime(.28*U.g,z+.02),D.gain.setValueAtTime(.28*U.g,z+.35),D.gain.linearRampToValueAtTime(0,z+.42);let H=e.createBiquadFilter();H.type="lowpass",H.frequency.value=2200;let k=e.createStereoPanner();k.pan.value=U.p,X.connect(H),H.connect(D),D.connect(k),k.connect(n),X.start(z),X.stop(z+.5)}},i.coin=()=>{let L=m();p(L,.12,"square",880,0,.15),p(L+.08,.2,"square",1320,0,.15)},i.ui=()=>{p(m(),.06,"triangle",700,0,.12)},i.shot=()=>{},i.shutter=()=>{h(m(),.05,.4,"highpass",3e3),h(m()+.08,.06,.3,"highpass",2500)},i.voice=(L,W,T)=>{if(!e)return;let U=W===void 0?{g:1,p:0}:c(W,T);if(U.g<.06)return;let z=m(),I=xt([110,130,170,210,240]),X=e.createOscillator();X.type="sawtooth";let D=L==="scream"?.7:.28;X.frequency.setValueAtTime(I*(L==="scream"?2.2:1),z),L==="scream"?(X.frequency.linearRampToValueAtTime(I*3.2,z+.25),X.frequency.linearRampToValueAtTime(I*2.4,z+D)):X.frequency.linearRampToValueAtTime(I*.85,z+D);let H=e.createBiquadFilter();H.type="bandpass",H.frequency.value=L==="scream"?900:600,H.Q.value=4;let k=e.createBiquadFilter();k.type="bandpass",k.frequency.value=L==="scream"?2200:1200,k.Q.value=5;let $=e.createGain();$.gain.setValueAtTime(0,z),$.gain.linearRampToValueAtTime(.35*U.g,z+.03),$.gain.linearRampToValueAtTime(0,z+D);let se=e.createStereoPanner();se.pan.value=U.p,X.connect(H),X.connect(k),H.connect($),k.connect($),$.connect(se),se.connect(n),X.start(z),X.stop(z+D+.05)},i.cash=()=>{let L=m();p(L,.1,"triangle",1046,0,.2),p(L+.07,.1,"triangle",1318,0,.2),p(L+.14,.25,"triangle",1568,0,.2)},i.fail=()=>{let L=m();p(L,.4,"sawtooth",300,120,.25),p(L+.3,.5,"sawtooth",200,70,.25)},i.win=()=>{let L=m();[523,659,784,1046].forEach((W,T)=>p(L+T*.12,.3,"triangle",W,0,.22))},i.slowmo=L=>{p(m(),.5,"sine",L?600:200,L?100:700,.3)},i.updateEngines=(L,W)=>{if(e)for(let T=0;T<i.engines.length;T++){let U=i.engines[T],z=L[T],I=e.currentTime;if(!z){U.g.gain.setTargetAtTime(0,I,.1);continue}let X=c(z.x,z.z),D=Math.abs(z.fwd||0),H=Math.min(5,Math.floor(D/9)),k=Fe((D-H*9)/9,0,1)*(H===0?1:.75)+.2+(z.throttle>0?.1:0),$=z.type==="bus"?42:z.type==="motorcycle"?90:z.type==="sports"?72:z.type==="muscle"?55:60,se=$*(.8+k*1.7)*(z.hp<.3?.9:1);U.o1.frequency.setTargetAtTime(se,I,.05),U.o2.frequency.setTargetAtTime(se*.5,I,.05),U.f.frequency.setTargetAtTime(250+k*900+(z.throttle>0?250:0),I,.05);let re=(z.player?.17:.1)*(.55+.45*k+(z.throttle>0?.2:0))*(z.player?1:X.g*1.6);U.g.gain.setTargetAtTime(Fe(re,0,.4),I,.06),U.pan.pan.setTargetAtTime(z.player?0:X.p,I,.05)}},i.updateSiren=(L,W)=>{if(!e||!i.siren)return;let T=e.currentTime;if(L===null){i.siren.g.gain.setTargetAtTime(0,T,.1);return}let U=(Math.sin(T*5.5)+1)/2;i.siren.o.frequency.setTargetAtTime(700+U*700,T,.02),i.siren.g.gain.setTargetAtTime(Fe(1/(1+L*L/1600),0,1)*.2,T,.1)},i.updateAmbient=(L,W,T,U)=>{if(!e)return;let z=e.currentTime;i.rainBed.g.gain.setTargetAtTime(Fe(L.rain*.12,0,.22),z,.5),i.windBed.g.gain.setTargetAtTime(.02+Fe(W/60,0,1)*.1+L.dark*.04,z,.4),i.windBed.f.frequency.setTargetAtTime(300+W*12,z,.4);let I={downtown:.22,suburb:.08,port:.12,slums:.14,beach:.05,hills:.04,desert:.02,forest:.03,mountain:.02,lake:.03}[T]||.05;i.cityBed.g.gain.setTargetAtTime(I,z,1),i.seaBed.g.gain.setTargetAtTime(U*.18,z,.6)};let g=0,v=0,M=0,b=()=>60/(i.station>=0?Sl[i.station].bpm:100)/4,E=[[33,29,36,31],[28,28,31,26],[28,31,33,26]];function w(){return s}function _(L,W=.7){if(i._drumsOn===!1)return;let T=e.createOscillator();T.frequency.setValueAtTime(140,L),T.frequency.exponentialRampToValueAtTime(40,L+.12);let U=e.createGain();U.gain.setValueAtTime(W,L),U.gain.exponentialRampToValueAtTime(.001,L+.2),T.connect(U),U.connect(s),T.start(L),T.stop(L+.25)}function S(L,W=.35){h(L,.16,W,"bandpass",1800,.8,s),p(L,.1,"triangle",220,150,W*.6,s)}function R(L,W=.12,T=!1){h(L,T?.18:.04,W,"highpass",7e3,.5,s)}function P(L,W,T,U="sawtooth",z=.28,I=500){let X=e.createOscillator();X.type=U,X.frequency.value=bl(W);let D=e.createBiquadFilter();D.type="lowpass",D.frequency.setValueAtTime(I*2,L),D.frequency.exponentialRampToValueAtTime(I,L+T);let H=e.createGain();H.gain.setValueAtTime(0,L),H.gain.linearRampToValueAtTime(z,L+.01),H.gain.exponentialRampToValueAtTime(.001,L+T),X.connect(D),D.connect(H),H.connect(s),X.start(L),X.stop(L+T+.05)}function F(L,W,T,U="square",z=.1,I=2200){let X=e.createOscillator();X.type=U,X.frequency.value=bl(W);let D=e.createBiquadFilter();D.type="lowpass",D.frequency.value=I;let H=e.createGain();H.gain.setValueAtTime(z,L),H.gain.exponentialRampToValueAtTime(.001,L+T),X.connect(D),D.connect(H),H.connect(s),H.connect(l),X.start(L),X.stop(L+T+.05)}function O(L,W,T,U=.05){for(let z of W)for(let I of[-7,7]){let X=e.createOscillator();X.type="sawtooth",X.frequency.value=bl(z),X.detune.value=I;let D=e.createBiquadFilter();D.type="lowpass",D.frequency.value=900;let H=e.createGain();H.gain.setValueAtTime(0,L),H.gain.linearRampToValueAtTime(U,L+T*.4),H.gain.linearRampToValueAtTime(0,L+T),X.connect(D),D.connect(H),H.connect(s),X.start(L),X.stop(L+T+.1)}}let J=L=>null;function N(L,W,T,U=.1){for(let z of[0,7,12]){let I=e.createOscillator();I.type="sawtooth",I.frequency.value=bl(W+z);let X=e.createWaveShaper(),D=new Float32Array(256);for(let $=0;$<256;$++){let se=$/128-1;D[$]=Math.tanh(se*5)}X.curve=D;let H=e.createBiquadFilter();H.type="lowpass",H.frequency.value=2400;let k=e.createGain();k.gain.setValueAtTime(U,L),k.gain.exponentialRampToValueAtTime(.001,L+T),I.connect(X),X.connect(H),H.connect(k),k.connect(s),I.start(L),I.stop(L+T+.05)}}let j=[0,3,5,7,10,12,15];function G(L,W,T,U){let z=Math.floor(W/16)%4,I=W%16,X=E[L][z];if(L===0){I%4===0&&_(T),(I===4||I===12)&&S(T),(I%2===1||U)&&R(T,.08+(U?.05:0),I===14),I%2===0&&P(T,X+(I%8===6?12:0),b()*1.6,"sawtooth",.25,450);let D=[0,7,12,16,12,7,3,7][I%8];I%1===0&&F(T,X+24+D+(z%2?3:0),b()*1.3,"square",.06,2600),I===0&&O(T,[X+24,X+31,X+36],b()*16,.04)}else if(L===1){let D=I%2===1?b()*.22:0,H=T+D;(I===0||I===6||I===10||I===13&&z%2)&&_(T,.85),(I===4||I===12)&&S(T,.4),(I%2===0||U&&I%2===1)&&R(H,.1,I===14),(I===0||I===7||I===10)&&P(T,X+(I===7?7:0),b()*3,"sine",.5,300),I%4===2&&Math.random()<.8&&F(T,X+36+j[(I*3+z*2)%7],b()*3,"triangle",.1,3e3),I===0&&O(T,[X+24,X+27,X+31],b()*16,.025)}else(I===0||I===8||I===10)&&_(T,.8),(I===4||I===12)&&S(T,.45),I%2===0&&R(T,.1,!1),I===0&&h(T,.9,.1,"highpass",5e3,.5,s),I%2===0&&N(T,X+12,b()*(I%4===0?1.9:.9),.07),I%4===3&&Math.random()<.5&&F(T,X+36+j[(I+z)%7],b()*2,"sawtooth",.07,3e3)}function Y(L,W,T){if(T<.05)return;let U=L%16;U%4===0&&P(W,28+Math.floor(L/16)%2*3,b()*3.5,"sawtooth",.18*T,260),U%2===0&&R(W,.07*T),U===0&&T>.5&&_(W,.5*T),U===12&&T>.7&&S(W,.25*T),U%8===0&&F(W,40+(U%16?3:0)+Math.floor(T*7),b()*4,"sawtooth",.04*T,900)}let Q=null;return i.startRadioLoop=function(){Q||(g=e.currentTime+.1,Q=setInterval(()=>{if(!e||e.state!=="running")return;let L=e.currentTime+.25;g<e.currentTime-1&&(g=e.currentTime+.05);let W=i.station>=0&&u.inCar,T=i.intensity;for(;g<L;)W?G(i.station,v,g,i.intensity>.4):Y(v,g,T),W&&T>.5&&Y(v,g,T*.4),v++,g+=b()},60))},i.setStation=L=>{i.station=L,v=0,e&&(g=e.currentTime+.1)},i.nextStation=()=>{let L=i.station+1>=Sl.length?-1:i.station+1;return i.setStation(L),L},i.djLine=L=>i.station<0?null:L?xt(Av):xt(Ev[i.station]),i}function Zf(i){let e={},t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.4,"rgba(255,255,255,0.6)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Ei(t),a=u.mobile?36:190,l=[],d=0;for(let w=0;w<a;w++){let _=new Is({map:r,transparent:!0,depthWrite:!1,opacity:0}),S=new Tr(_);S.visible=!1,i.add(S),l.push({s:S,m:_,life:0,max:1,vx:0,vy:0,vz:0,s0:1,s1:1,o:1,grav:0,drag:0,c0:new Ve,c1:new Ve})}e.emit=(w,_,S,R)=>{let P=l[d];d=(d+1)%a,P.s.position.set(w,_,S),P.life=P.max=R.life||.6,P.vx=R.vx||0,P.vy=R.vy||0,P.vz=R.vz||0,P.s0=R.s0||1,P.s1=R.s1||P.s0,P.o=R.o===void 0?1:R.o,P.grav=R.grav||0,P.drag=R.drag||0,P.c0.set(R.c0===void 0?16777215:R.c0),P.c1.set(R.c1===void 0?R.c0===void 0?16777215:R.c0:R.c1),P.m.blending=R.add?En:Ii,P.s.visible=!0,P.s.scale.setScalar(P.s0)},e.smoke=(w,_,S,R=1,P=.35)=>{if(!(u.mobile&&Math.random()<.5))for(let F=0;F<R;F++)e.emit(w+ue(-.3,.3),_,S+ue(-.3,.3),{life:ue(1.1,1.9),vx:ue(-.5,.5),vy:ue(1,2),vz:ue(-.5,.5),s0:1,s1:ue(3.5,5),o:.55,c0:new Ve(P,P,P).getHex(),drag:.8})},e.tireSmoke=(w,_)=>e.emit(w+ue(-.2,.2),.3,_+ue(-.2,.2),{life:.8,vy:.7,vx:ue(-.4,.4),vz:ue(-.4,.4),s0:.7,s1:2.6,o:.4,c0:14540253,drag:1}),e.fire=(w,_,S,R=1)=>{if(!(u.mobile&&Math.random()<.5))for(let P=0;P<R;P++)e.emit(w+ue(-.4,.4),_,S+ue(-.4,.4),{life:ue(.35,.7),vy:ue(1.5,3),vx:ue(-.5,.5),vz:ue(-.5,.5),s0:1.3,s1:.2,o:.9,c0:16760896,c1:16723968,add:!0})},e.spark=(w,_,S,R=5,P=16765056)=>{u.mobile&&(R=Math.min(2,R));for(let F=0;F<R;F++)e.emit(w,_,S,{life:ue(.15,.4),vx:ue(-4,4),vy:ue(0,4),vz:ue(-4,4),s0:.22,s1:.05,o:1,grav:12,c0:P,add:!0})},e.muzzle=(w,_,S)=>{let R=u.mobile?.45:1;e.emit(w,_,S,{life:.05,s0:1.1*R,s1:1.6*R,o:1,c0:16773296,add:!0}),e.light(w,_,S,16760944,4,.07)},e.dust=(w,_,S,R=3)=>{if(!u.mobile)for(let P=0;P<R;P++)e.emit(w,_,S,{life:.6,vy:ue(.3,1),vx:ue(-1,1),vz:ue(-1,1),s0:.5,s1:2,o:.4,c0:11576720,drag:1.5})},e.explosion=(w,_,S=1,R=1)=>{e.emit(w,S+1,_,{life:.35,s0:4*R,s1:12*R,o:1,c0:16769184,c1:16740368,add:!0});for(let P=0;P<(u.mobile?6:14);P++)e.emit(w+ue(-1,1),S+ue(0,2),_+ue(-1,1),{life:ue(.5,1.1),vx:ue(-6,6)*R,vy:ue(1,8),vz:ue(-6,6)*R,s0:2*R,s1:.4,o:.95,c0:16756784,c1:16719872,add:!0,drag:1.2});for(let P=0;P<(u.mobile?5:14);P++)e.emit(w+ue(-2,2),S+ue(0,3),_+ue(-2,2),{life:ue(1.8,3.4),vx:ue(-2,2),vy:ue(2,6),vz:ue(-2,2),s0:2.5*R,s1:9*R,o:.6,c0:2236962,drag:.6});e.light(w,S+2,_,16748608,60*R,.5)};let f=new Yr(16760944,0,40,2);u.mobile||i.add(f);let c=0,h=0;e.light=(w,_,S,R,P,F)=>{u.mobile||(f.position.set(w,_,S),f.color.set(R),h=P,f.intensity=P,c=F,e._flT0=F)};let p=[];for(let w=0;w<(u.mobile?4:14);w++){let _=new Ft().setFromPoints([new V,new V]),S=new Ds(_,new Ti({color:16771488,transparent:!0,opacity:.8,depthWrite:!1}));S.visible=!1,S.frustumCulled=!1,i.add(S),p.push({l:S,t:0})}let m=0;e.tracer=(w,_,S=16771488)=>{let R=p[m];m=(m+1)%p.length;let P=R.l.geometry.attributes.position;P.setXYZ(0,w.x,w.y,w.z),P.setXYZ(1,_.x,_.y,_.z),P.needsUpdate=!0,R.l.material.color.set(S),R.t=.07,R.l.visible=!0};let o=[],y=new on(.28,.28),x=new pt({color:1381653,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let w=0;w<(u.mobile?8:40);w++){let _=new Oe(y,x);_.visible=!1,i.add(_),o.push(_)}let g=0;e.decal=(w,_)=>{let S=o[g];g=(g+1)%o.length,S.position.copy(w).addScaledVector(_,.02),S.lookAt(w.x+_.x,w.y+_.y,w.z+_.z),S.visible=!0};let v=[],M=new ht(.04,.04,.09),b=new pt({color:14200896});for(let w=0;w<(u.mobile?1:24);w++){let _=new Oe(M,b);_.visible=!1,i.add(_),v.push({m:_,vx:0,vy:0,vz:0,t:0})}let E=0;return e.casing=(w,_,S,R,P)=>{if(u.mobile)return;let F=v[E];E=(E+1)%v.length,F.m.position.set(w,_,S),F.vx=R*ue(1,2.5)+ue(-.5,.5),F.vy=ue(1.5,3),F.vz=P*ue(1,2.5)+ue(-.5,.5),F.t=1.2,F.m.visible=!0},e.update=w=>{for(let _ of l){if(_.life<=0)continue;if(_.life-=w,_.life<=0){_.s.visible=!1;continue}let S=1-_.life/_.max;_.vy-=_.grav*w;let R=Math.max(0,1-_.drag*w);_.vx*=R,_.vz*=R,_.vy*=_.grav?1:R,_.s.position.x+=_.vx*w,_.s.position.y+=_.vy*w,_.s.position.z+=_.vz*w,_.s.scale.setScalar(_.s0+(_.s1-_.s0)*S),_.m.color.copy(_.c0).lerp(_.c1,S),_.m.opacity=_.o*(S<.12?S/.12:1-(S-.12)/.88)}for(let _ of p)_.t>0&&(_.t-=w,_.t<=0&&(_.l.visible=!1));for(let _ of v)_.t>0&&(_.t-=w,_.vy-=14*w,_.m.position.x+=_.vx*w,_.m.position.y+=_.vy*w,_.m.position.z+=_.vz*w,_.m.position.y<.03&&(_.m.position.y=.03,_.vy*=-.3,_.vx*=.5,_.vz*=.5),_.m.rotation.x+=w*10,_.t<=0&&(_.m.visible=!1));c>0?(c-=w,f.intensity=h*Math.max(0,c/(e._flT0||.1))):f.intensity=0},e.warm=w=>{for(let _ of l)_.s.visible=w,_.m.opacity=w?.01:0;for(let _ of p)_.l.visible=w;for(let _ of o)_.visible=w;for(let _ of v)_.m.visible=w},e}var zt={fists:{name:"Fists",melee:!0,dmg:12,range:1.9,rate:.42,icon:"\u{1F44A}",price:0},bat:{name:"Bat",melee:!0,dmg:34,range:2.6,rate:.72,icon:"\u{1F3CF}",price:0},pistol:{name:"Pistol",dmg:22,rate:.26,mag:12,spread:.012,rec:.016,auto:!1,pel:1,range:110,price:0,ammoPrice:60,icon:"\u{1F52B}",len:.45,col:2236962},smg:{name:"SMG",dmg:11,rate:.075,mag:30,spread:.032,rec:.011,auto:!0,pel:1,range:90,price:600,ammoPrice:90,icon:"\u{1F52B}",len:.6,col:2763310},shotgun:{name:"Shotgun",dmg:9,rate:.85,mag:6,spread:.075,rec:.07,auto:!1,pel:8,range:40,price:800,ammoPrice:80,icon:"\u{1F4A5}",len:.85,col:4862752},rifle:{name:"Assault Rifle",dmg:19,rate:.1,mag:30,spread:.017,rec:.017,auto:!0,pel:1,range:150,price:1500,ammoPrice:120,icon:"\u{1F52B}",len:.85,col:2898476},sniper:{name:"Sniper Rifle",dmg:100,rate:1.1,mag:5,spread:.002,rec:.08,auto:!1,pel:1,range:350,zoom:!0,price:2200,ammoPrice:150,icon:"\u{1F3AF}",len:1.1,col:1973794},grenade:{name:"Grenade",throw:!0,dmg:130,rate:.9,mag:1,price:400,ammoPrice:400,icon:"\u{1F4A3}",len:.2,col:3364147},rpg:{name:"RPG",rocket:!0,dmg:220,rate:1.4,mag:1,price:3e3,ammoPrice:600,icon:"\u{1F680}",len:1,col:4872762,locked:!0}},Zs=["fists","bat","pistol","smg","shotgun","rifle","sniper","grenade","rpg"],Jf=new Map,Vn=i=>{let e=Jf.get(i);return e||(e=new gt({color:i}),Jf.set(i,e)),e},Gn=(i,e,t)=>new ht(i,e,t),pi={torso:Gn(.5,.7,.28),head:Gn(.27,.29,.27),hair:Gn(.29,.12,.29),longhair:Gn(.29,.34,.1),arm:Gn(.13,.62,.13).translate(0,-.3,0),leg:Gn(.19,.74,.19).translate(0,-.37,0),cap:Gn(.3,.08,.38)},Rv=[15845792,14263418,11959638,9067068,6175526,15251600],Kf=[12597547,2719929,2600544,15844367,15528177,9323693,15105570,1482885,3426654,16740241,9807270],Cv=[2899536,3881787,5917242,2042436,6974064,8018490],oh=[1118481,2824976,5913114,11567168,8947848];function Pv(i){let e=zt[i],t=new Nt;if(!e||e.melee&&i==="fists")return t;let n=e.len||.4;if(i==="bat"){let r=new Oe(Gn(.07,1,.07).translate(0,-.5,0),Vn(9067050));return r.position.set(0,-.5,0),t.add(r),t}let s=new Oe(Gn(.07,n,.1).translate(0,-n/2,0),Vn(e.col||2236962));if(s.position.y=-.55,t.add(s),i!=="grenade"){let r=new Oe(Gn(.06,.14,.07),Vn(1710618));r.position.set(0,-.62,-.07),t.add(r)}if(i==="rpg"){let r=new Oe(new jt(.09,.09,n,8).translate(0,-n/2,0),Vn(4872762));r.position.y=-.4,t.add(r);let a=new Oe(new zn(.12,.25,8).translate(0,-.12,0),Vn(8925986));a.position.y=-.4-n,a.rotation.x=Math.PI,t.add(a)}return t}function $f(i){let e=new Nt,t=new Nt;e.add(t);let n=(o,y,x,g,v,M=t)=>{let b=new Oe(o,Vn(y));return b.position.set(x,g,v),M.add(b),b.castShadow=!1,b},s=n(pi.torso,i.shirt,0,1.07,0),r=n(pi.head,i.skin,0,1.58,0),a=n(pi.hair,i.hair,0,1.74,0);i.long&&n(pi.longhair,i.hair,0,1.55,-.15),i.cap&&n(pi.cap,i.cap,0,1.77,.06);let l=(o,y,x,g)=>{let v=new Nt;v.position.set(x,g,0);let M=new Oe(o,Vn(y));return v.add(M),t.add(v),v},d=l(pi.arm,i.sleeve||i.shirt,-.33,1.38),f=l(pi.arm,i.sleeve||i.shirt,.33,1.38),c=o=>{let y=new Oe(Gn(.12,.12,.12),Vn(i.skin));y.position.y=-.62,o.add(y)};c(d),c(f);let h=l(pi.leg,i.pants,-.13,.74),p=l(pi.leg,i.pants,.13,.74),m={root:e,body:t,torso:s,head:r,armL:d,armR:f,legL:h,legR:p,phase:ue(0,6),wmesh:null,wid:null,bob:0};return m.setWeapon=o=>{m.wid!==o&&(m.wmesh&&f.remove(m.wmesh),m.wmesh=Pv(o),f.add(m.wmesh),m.wid=o)},e.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),m}function qs(i,e,t){let n=t.speed||0;i.phase+=n*e*1.9;let s=Math.sin(i.phase)*Fe(n/2.6,0,1)*(.55+.4*Fe(n/6,0,1)),r=t.down||0;if(i.legL.rotation.x=s*1.1,i.legR.rotation.x=-s*1.1,i.armL.rotation.x=-s*.9,i.armR.rotation.x=s*.9,i.armL.rotation.z=0,i.armR.rotation.z=0,i.body.position.y=Math.abs(Math.sin(i.phase))*.04*Fe(n/3,0,1),t.driving?(i.legL.rotation.x=-1.3,i.legR.rotation.x=-1.3,i.armL.rotation.x=-1.1,i.armR.rotation.x=-1.1,i.body.position.y=-.25):t.aim?(i.armR.rotation.x=-1.5-(t.pitch||0)*.8,i.armL.rotation.x=-1.25-(t.pitch||0)*.8,i.armL.rotation.z=.25):t.hold&&(i.armR.rotation.x=-.9),t.melee>=0&&t.melee!==void 0&&!t.driving){let a=t.melee,l=Math.sin(a*Math.PI);t.bat?i.armR.rotation.x=-2.2+a*3:(i.armR.rotation.x=-1.5*l,i.armL.rotation.x=.4*l,i.legL.rotation.x=-.6*l),i.body.rotation.y=(t.bat?-1:1)*(.5-a)*.8}else i.body.rotation.y=0;t.arms==="wave"&&(i.armR.rotation.x=-2.7+Math.sin(i.phase*2)*.4,i.armL.rotation.x=-2.7-Math.sin(i.phase*2)*.4),t.phone&&(i.armR.rotation.x=-1.9),t.crouch&&!t.driving&&(i.body.position.y=-.32*t.crouch,i.legL.rotation.x=-1*t.crouch,i.legR.rotation.x=-1*t.crouch,i.legL.position.y=.74-0),r>.01?(i.body.rotation.x=-1.5*r,i.body.position.y=.18*r):i.body.rotation.x=0}function Ni(i,e){let t=u.world.near(i.x,i.z),n=null;for(let s of t){let r=Fe(i.x,s.x0,s.x1),a=Fe(i.z,s.z0,s.z1),l=i.x-r,d=i.z-a,f=l*l+d*d;if(f<e*e)if(f>1e-8){let c=Math.sqrt(f);l/=c,d/=c,i.x=r+l*e,i.z=a+d*e,n={nx:l,nz:d}}else{let c=i.x-s.x0,h=s.x1-i.x,p=i.z-s.z0,m=s.z1-i.z,o=Math.min(c,h,p,m);o===c?(i.x=s.x0-e,n={nx:-1,nz:0}):o===h?(i.x=s.x1+e,n={nx:1,nz:0}):o===p?(i.z=s.z0-e,n={nx:0,nz:-1}):(i.z=s.z1+e,n={nx:0,nz:1})}}return n}var lh=i=>{i.x=Fe(i.x,-682,1050),i.z=Fe(i.z,-880,950)},Iv=i=>{let e=xt(Rv);return i==="cop"?{skin:e,shirt:1849976,pants:1319743,hair:xt(oh),cap:1319743}:i==="swat"?{skin:e,shirt:2237994,pants:2237994,hair:1118481,cap:2237994,sleeve:2237994}:i==="gang"?{skin:e,shirt:xt([9050650,6953610,1710618]),pants:2236962,hair:xt(oh),cap:Math.random()<.5?9050650:null}:{skin:e,shirt:xt(Kf),pants:xt(Cv),hair:xt(oh),long:Math.random()<.3,cap:Math.random()<.12?xt(Kf):null}},Ys=class{constructor(e,t){this.kind=e,this.scene=t,this.h=$f(Iv(e)),this.h.root.visible=!1,t.add(this.h.root),this.alive=!1,this.active=!1,this.x=0,this.z=0,this.y=0,this.vx=0,this.vz=0,this.heading=0,this.hp=100,this.state="idle",this.t=0,this.fireT=0,this.down=0,this.hostile=e==="cop"||e==="swat"||e==="gang",this.speedNow=0,this.weapon=e==="swat"?"smg":e==="cop"?"pistol":e==="gang"?xt(["pistol","smg"]):null,this.brave=Math.random()<.1,this.filmer=Math.random()<.2,this.jogger=!1,this.callT=0,this.h.setWeapon(this.weapon||"fists")}spawn(e,t,n,s={}){this.x=e,this.z=t,this.y=0,this.vx=this.vz=0,this.heading=n,this.hp=this.kind==="swat"?160:this.kind==="cop"?100:this.kind==="gang"?90:60,this.alive=!0,this.active=!0,this.state=s.state||"walk",this.t=ue(3,10),this.down=0,this.downT=0,this.fade=0,this.jogger=!!s.jogger,this.dir=n,this.callT=0,this.fireT=ue(.5,1.5),this.h.root.visible=!0,this.h.root.rotation.set(0,0,0),this.h.root.scale.setScalar(1),this.arrest=0,this.beach=!!s.beach,this.perf=!!s.perf,this.sync()}despawn(){this.alive=!1,this.active=!1,this.h.root.visible=!1}sync(){let e=this.h.root;e.position.set(this.x,this.y,this.z),e.rotation.y=this.heading}flee(e,t,n=7){if(!this.alive||this.hostile||this.state==="dead")return;if(this.filmer&&this.state!=="flee"&&Math.random()<.7){this.state="film",this.t=n,this.fx=e,this.fz=t;return}this.state="flee",this.t=n;let s=Math.atan2(this.x-e,this.z-t)+ue(-.5,.5);this.dir=s}hit(e,t,n,s={}){return!this.alive||this.state==="dead"?!1:(this.hp-=e,this.vx+=t||0,this.vz+=n||0,u.audio&&u.audio.voice(Math.random()<.4?"scream":"ouch",this.x,this.z),this.hp<=0?(this.state="dead",this.t=14,this.downT=99,u.onPedKilled&&u.onPedKilled(this,s),!0):(s.knock||e>30?(this.state="down",this.downT=2.2):this.hostile||(this.brave&&s.src==="hero"?(this.state="fight",this.t=6):this.flee(u.player.x,u.player.z,8)),!1))}update(e){if(!this.alive)return;let t=u.player,n=t.x-this.x,s=t.z-this.z,r=n*n+s*s;if(r>32400&&this.state!=="dead"){this.despawn();return}this.h.root.visible=r<22500;let a=0,l={speed:0,melee:-1},d=0;if(Math.abs(this.vx)+Math.abs(this.vz)>.05){this.x+=this.vx*e,this.z+=this.vz*e;let f=Math.max(0,1-4*e);this.vx*=f,this.vz*=f}switch(this.state){case"dead":if(this.down=Math.min(1,this.down+e*3),this.t-=e,this.t<0&&(this.fade+=e,this.h.root.position.y=-this.fade*.8,this.fade>1.5)){this.despawn();return}l.down=this.down,this.sync(),this.fade>0&&(this.h.root.position.y=-this.fade*.8),qs(this.h,e,l);return;case"down":this.down=Math.min(1,this.down+e*5),this.downT-=e,this.downT<=0&&(this.state=this.hostile?"chase":"flee",this.t=5);break;case"walk":{this.down=Math.max(0,this.down-e*4),a=this.jogger?4.4:1.7,this.t-=e,this.x+=Math.sin(this.dir)*a*e,this.z+=Math.cos(this.dir)*a*e,this.heading+=en(this.heading,this.dir)*Math.min(1,e*6),this.beach?this.t<=0&&(this.dir=ue(0,6.28),this.t=ue(3,8),Math.random()<.4&&(this.state="idle",this.t=ue(3,9))):this.t<=0&&(this.t=ue(8,25),Math.random()<.5?this.dir+=Math.PI:Math.random()<.4?(this.state="idle",this.t=ue(2,7)):this.dir+=xt([Math.PI/2,-Math.PI/2]));break}case"idle":this.down=Math.max(0,this.down-e*4),this.t-=e,this.perf&&(l.arms="wave"),this.t<=0&&(this.state="walk",this.t=ue(8,20));break;case"flee":{this.down=Math.max(0,this.down-e*4),a=6.2,this.t-=e,this.x+=Math.sin(this.dir)*a*e,this.z+=Math.cos(this.dir)*a*e,this.heading+=en(this.heading,this.dir)*Math.min(1,e*10),this.t<=0&&(this.state="walk",this.t=ue(6,14));break}case"film":{this.t-=e,l.phone=!0,this.heading+=en(this.heading,Math.atan2(n,s))*Math.min(1,e*5),this.callT+=e,this.callT>3&&!this.called&&(this.called=!0,u.police&&u.police.report(this.x,this.z)),this.t<=0&&(this.state="walk",this.called=!1,this.t=6);break}case"fight":{a=4,r>2.2?(this.dir=Math.atan2(n,s),this.x+=Math.sin(this.dir)*a*e,this.z+=Math.cos(this.dir)*a*e):(this.fireT-=e,this.fireT<=0&&(this.fireT=.9,u.combat.damageHero(t,6,"punch")),l.melee=Math.max(0,1-this.fireT/.9)*.9),this.heading+=en(this.heading,Math.atan2(n,s))*Math.min(1,e*10),this.t-=e,this.t<=0&&(this.state="flee",this.t=5,this.dir=Math.atan2(-n,-s));break}case"chase":{this.down=Math.max(0,this.down-e*4),this.hostileAI(e,n,s,r,l),a=this.speedNow;break}}if(Ni(this,.38),lh(this),u.cars)for(let f of u.cars.list){if(!f.alive||f.dist2>900)continue;let c=this.x-f.x,h=this.z-f.z,p=f.rad+.35;if(c*c+h*h<p*p*1.6){let m=Math.abs(f.fwd);if(m>3.5&&this.state!=="dead"&&f.mode!=="parked"){let o=m*2.6,y=Math.atan2(c,h);this.vx+=Math.sin(f.heading)*m*.7,this.vz+=Math.cos(f.heading)*m*.7,this.hit(o,0,0,{knock:!0,src:f.driver==="player"?"hero":"car",car:f}),f.driver==="player"&&u.crime("hitrun",this.x,this.z,this.hostile?0:45,this)}else{let o=Math.sqrt(c*c+h*h)||1;this.x=f.x+c/o*p,this.z=f.z+h/o*p}}}this.speedNow=a,this.y=0,this.state!=="dead"&&this.state!=="down"&&this.state,this.sync(),l.speed=this.state==="down"?0:a,l.down=this.down,this.weapon&&this.state==="chase"&&this.aiming&&(l.aim=!0),qs(this.h,e,l)}hostileAI(e,t,n,s,r){let a=u.player,l=Math.sqrt(s),d=this.kind==="swat"?32:this.kind==="gang"?26:28;this.fireT-=e;let f=a.vehicle?18:12,c=Math.atan2(t,n);this.heading+=en(this.heading,c)*Math.min(1,e*8),this.aiming=l<d+6,l>f?(this.speedNow=this.kind==="swat"?6:5.6,this.dir=c,this.x+=Math.sin(c)*this.speedNow*e,this.z+=Math.cos(c)*this.speedNow*e):this.speedNow=0,l<d&&this.fireT<=0&&u.combat.los(this.x,this.z,a.x,a.z)&&(this.fireT=this.kind==="swat"?.18:this.kind==="gang"?.5:.7,u.combat.npcShoot(this,a)),this.kind==="cop"&&l<2.2&&!a.vehicle&&u.wanted&&u.wanted.stars>0&&!u.combat.heroDead?(this.arrestT=(this.arrestT||0)+e,this.arrestT>2.2&&(this.arrestT=0,u.police.bust())):this.arrestT=0,l<2&&(r.melee=.5)}},wl=[{id:"karim",name:"Karim Vega",role:"Getaway Driver",color:"#5ec27a",style:{skin:14263418,shirt:2906682,pants:2899536,hair:1118481},ability:"Slow-mo driving + better handling"},{id:"dante",name:"Dante Ruiz",role:"Ex-Soldier",color:"#e0a040",style:{skin:15845792,shirt:6974010,pants:4872762,hair:5913114,cap:4872762},ability:"Slow-mo aiming + damage resistance"},{id:"mara",name:"Mara Quinn",role:"Hacker",color:"#c070ff",style:{skin:15251600,shirt:8010394,pants:1710618,hair:2824976,long:!0},ability:"Hack traffic, cameras and phones"}];function jf(i){return wl.map((t,n)=>{let s={id:t.id,idx:n,name:t.name,role:t.role,color:t.color,ability:t.ability,x:0,z:0,y:0,vy:0,heading:0,hp:100,armor:0,stamina:100,cash:n===0?1500:n===1?800:600,vehicle:null,onGround:!0,weapons:{fists:{mag:0,res:0},bat:{mag:0,res:0},pistol:{mag:12,res:48}},cur:"pistol",style:{...t.style},outfit:0,skills:{driving:10,shooting:10,stamina:10},h:$f(t.style),homeX:0,homeZ:0,wanderT:0,state:"idle",downT:0,down:0,dead:!1,deadT:0,meleeT:-1,crouch:0,aim:!1,fireT:0,reload:0,rollT:0,speed:0,abilityT:0,abilityCd:0};return s.h.setWeapon(s.cur),i.add(s.h.root),s})}var Lv=[null,15158332,3447003,15844367,1752220,16777215,1118481,16743344];function ch(i,e){i.outfit=e;let t=Lv[e]||i.style.shirt;i.h.torso.material=Vn(t),i.h.armL.children[0].material=Vn(t),i.h.armR.children[0].material=Vn(t)}function Js(i,e,t,n){for(let s=0;s<12;s++){let r=ue(0,6.28),a=ue(t,n),l=i+Math.sin(r)*a,d=e+Math.cos(r)*a;if(l<-600||l>600||d<-600||d>600){if(l<-606&&l>-660&&Math.random()<.7)return{x:l,z:d,dir:ue(0,6.28),beach:!0};continue}if(Math.random()<.5){let c=Mt(d),h=(Math.random()<.5?-1:1)*(yt(c)+1.6);return d=Me(c)+h,{x:l,z:d,dir:Math.random()<.5?Math.PI/2:-Math.PI/2}}else{let c=Mt(l),h=(Math.random()<.5?-1:1)*(yt(c)+1.6);return l=Me(c)+h,{x:l,z:d,dir:Math.random()<.5?0:Math.PI}}}return null}for(let i in zt)zt[i].id=i;var td={compact:{n:"Pip Compact",L:3.7,W:1.7,H:.62,cabH:.52,cabL:.52,cabOff:-.1,v:34,acc:15,grip:7,turn:2.5,hp:90,m:.8,cols:[15158332,15844367,3447003,3066993,15528177]},sedan:{n:"Marlin Sedan",L:4.6,W:1.85,H:.66,cabH:.55,cabL:.52,cabOff:-.2,v:42,acc:17,grip:7,turn:2.4,hp:110,m:1,cols:[8359053,2899536,12436423,9316906,2775610,1710618]},sports:{n:"Veloce GT",L:4.4,W:1.95,H:.5,cabH:.42,cabL:.4,cabOff:-.1,v:62,acc:28,grip:8.6,turn:2.9,hp:100,m:.95,cols:[16722490,16763904,2795775,16742912,1118481]},muscle:{n:"Bruiser V8",L:4.9,W:1.96,H:.62,cabH:.46,cabL:.42,cabOff:-.3,v:55,acc:24,grip:6.5,turn:2.3,hp:120,m:1.15,cols:[1973790,12597547,2899600,15263976]},suv:{n:"Ridge SUV",L:4.8,W:2,H:.85,cabH:.62,cabL:.7,cabOff:-.3,v:44,acc:16,grip:6.5,turn:2.1,hp:150,m:1.4,cols:[1710618,14474460,3426654,6965802]},pickup:{n:"Dune Pickup",L:5.2,W:2,H:.8,cabH:.55,cabL:.38,cabOff:.9,bed:!0,v:42,acc:16,grip:6.5,turn:2.2,hp:140,m:1.3,cols:[9067050,13158600,2775690,11151914]},van:{n:"Hauler Van",L:5,W:2,H:1.5,cabH:0,cabL:0,cabOff:0,v:38,acc:13,grip:6,turn:1.9,hp:130,m:1.4,cols:[15790320,3828378,13676576,8026746]},motorcycle:{n:"Zip Bike",L:2.1,W:.7,H:.55,cabH:0,cabL:0,cabOff:0,v:58,acc:30,grip:9,turn:3.4,hp:50,m:.3,cols:[16724016,2121983,1118481,16763904]},police:{n:"CVPD Cruiser",L:4.7,W:1.9,H:.66,cabH:.55,cabL:.52,cabOff:-.2,v:56,acc:24,grip:7.5,turn:2.7,hp:150,m:1.1,cols:[1451082],police:!0},swat:{n:"SWAT Van",L:5.4,W:2.1,H:1.7,cabH:0,cabL:0,cabOff:0,v:46,acc:17,grip:6,turn:2,hp:260,m:1.8,cols:[1382428],police:!0},bus:{n:"City Bus",L:10.5,W:2.6,H:2.5,cabH:0,cabL:0,cabOff:0,v:28,acc:8,grip:5,turn:1.4,hp:400,m:3.2,cols:[2787914,13650464],bus:!0},armored:{n:"Armored Truck",L:6,W:2.4,H:2,cabH:0,cabL:0,cabOff:0,v:32,acc:11,grip:5.5,turn:1.7,hp:520,m:3,cols:[6975352]}},Dv=["compact","sedan","sedan","sedan","suv","pickup","van","muscle","compact","sports","bus"],Ot=(i,e)=>{let t=new Ve(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return i.setAttribute("color",new Gt(s,3)),i},vt=(i,e,t,n,s,r)=>new ht(i,e,t).translate(n,s,r).toNonIndexed(),hh={},Nv=new jt(1,1,.28,14).rotateZ(Math.PI/2),Uv=new gt({color:1381653}),Qf=new Map,Tl=i=>{let e=Qf.get(i);return e||(e=new Vr({color:i,shininess:70,specular:5592405}),Qf.set(i,e)),e},zv=new gt({vertexColors:!0}),nd=new pt({color:12303274}),id=new pt({color:6689041}),Fv=new pt({color:16719904}),Ov=new gt({color:1710102}),uh=new pt({color:16719904}),fh=new pt({color:2117887}),m1=new pt({color:2236979});function Bv(i){if(hh[i])return hh[i];let e=td[i],t=i==="bus"?.55:i==="motorcycle"?.32:i==="armored"||i==="swat"?.5:.36,n=t*.85,s=[],r=[],a=e.H;if(i==="motorcycle")s.push(vt(.28,.28,1,0,n+.38,0),vt(.3,.18,.5,0,n+.62,-.2)),r.push(Ot(vt(.12,.5,.12,0,n+.4,.78),3355443),Ot(vt(.7,.06,.06,0,n+.75,.78),2236962),Ot(vt(.2,.12,.3,0,n+.78,-.5),1710618));else if(e.bus)s.push(vt(e.W,e.H*.78,e.L,0,n+e.H*.39+.15,0)),r.push(Ot(vt(e.W+.03,e.H*.3,e.L*.9,0,n+e.H*.62,0),1385004),Ot(vt(e.W*.9,e.H*.35,.05,0,n+e.H*.6,e.L/2+.01),1385004),Ot(vt(e.W,.5,e.L,0,n+.2,0),2236962));else if(e.cabH===0)s.push(vt(e.W,e.H*.75,e.L,0,n+e.H*.375+.2,0)),r.push(Ot(vt(e.W*.9,e.H*.28,.06,0,n+e.H*.55,e.L/2+.01),1385004),Ot(vt(e.W+.02,.25,e.L,0,n+.2,0),1973790)),i==="armored"&&r.push(Ot(vt(e.W*.8,.25,.06,0,n+e.H*.62,-e.L/2-.01),2236962),Ot(vt(.5,e.H*.2,e.L*.5,e.W/2+.01,n+e.H*.5,-.6),4475472)),i==="swat"&&r.push(Ot(vt(e.W+.02,.2,e.L*.8,0,n+e.H*.55,-.2),5593696));else{s.push(vt(e.W,a,e.L,0,n+a/2,0));let p=e.L*e.cabL,m=e.cabOff,o=e.W*.88;s.push(vt(o,e.cabH,p,0,n+a+e.cabH/2,m)),r.push(Ot(vt(o+.03,e.cabH*.62,p*.9,0,n+a+e.cabH*.52,m),1450542),Ot(vt(o*.9,e.cabH*.6,p+.03,0,n+a+e.cabH*.5,m),1450542)),r.push(Ot(vt(e.W+.04,.16,.14,0,n+.22,e.L/2),2236962),Ot(vt(e.W+.04,.16,.14,0,n+.22,-e.L/2),2236962),Ot(vt(e.W*.5,.14,.05,0,n+.5,e.L/2+.01),1118481)),e.bed&&r.push(Ot(vt(e.W*.92,.35,e.L*.4,0,n+a+.15,-e.L*.28),2763306)),i==="sports"&&r.push(Ot(vt(e.W*.9,.06,.3,0,n+a+.35,-e.L/2+.1),1118481)),e.police&&r.push(Ot(vt(e.W*.5,.1,e.L*.5,0,n+a*.5,0),15790320),Ot(vt(o*.5,.12,.3,0,n+a+e.cabH+.04,m),2236962)),i==="muscle"&&r.push(Ot(vt(.5,.1,e.L*.35,0,n+a+.02,e.L*.28),2236962))}let l=p=>Xs(p),d={paint:l(s),detail:r.length?l(r):null,wr:t,gnd:n,T:e},f=e.W*.34,c=e.L/2+.01,h=n+Math.min(e.H,1)*.62;return d.head=Xs([vt(.34,.14,.04,f,h,c),vt(.34,.14,.04,-f,h,c)]),d.tail=Xs([vt(.34,.14,.04,f,h,-c),vt(.34,.14,.04,-f,h,-c)]),hh[i]=d,d}var dh=[];function sd(i,e,t,n,s=16,r=9,a=3.6){dh.push({x:e,z:t,heading:n,len:s,w:r,h:a,sin:Math.sin(n),cos:Math.cos(n)});let l=new Us;l.moveTo(0,0),l.lineTo(s,0),l.lineTo(s,a),l.lineTo(0,0);let d=new Hr(l,{depth:r,bevelEnabled:!1});d.translate(0,0,-r/2),d.rotateY(-Math.PI/2);let f=new Oe(d,new gt({color:13150272}));f.position.set(e,0,t),f.rotation.y=n,f.castShadow=!0,f.receiveShadow=!0,i.add(f);let c=new Oe(new on(r*.9,.3),new pt({color:1118481}));return c.rotation.x=-Math.PI/2,c.position.set(0,0,0),f}function kv(i,e){let t=0;for(let n of dh){let s=i-n.x,r=e-n.z,a=s*n.sin+r*n.cos,l=s*n.cos-r*n.sin;a>0&&a<n.len&&Math.abs(l)<n.w/2&&(t=Math.max(t,n.h*(a/n.len)))}return t}function Hv(i,e){for(let t of dh){let n=i-t.x,s=e-t.z,r=n*t.sin+s*t.cos,a=n*t.cos-s*t.sin;if(r>0&&r<t.len&&Math.abs(a)<t.w/2)return t.h/t.len}return 0}function rd(i){if(u.hackT>0)return"red";let e=(u.clockT||0)%26,t=e<11,n=e>=11&&e<13,s=e>=13&&e<24,r=e>=24;return i==="z"?t?"green":n?"yellow":"red":s?"green":r?"yellow":"red"}var Gv=1,is=class{constructor(e,t,n){this.id=Gv++,this.type=e;let s=td[e];this.T=s,this.scene=n;let r=Bv(e);this.geo=r,this.root=new Nt,this.body=new Nt,this.root.add(this.body),this.color=t===void 0?xt(s.cols):t,this.paintMesh=new Oe(r.paint,Tl(this.color)),this.body.add(this.paintMesh),r.detail&&(this.detMesh=new Oe(r.detail,zv),this.body.add(this.detMesh)),this.headMesh=new Oe(r.head,nd),this.tailMesh=new Oe(r.tail,id),this.body.add(this.headMesh,this.tailMesh),this.paintMesh.castShadow=!0,this.detMesh&&(this.detMesh.castShadow=!0),this.wheels=[];let a=r.wr,l=s.W/2-.12,d=s.L/2-a*1.6-(s.bus?.5:0),f=-(s.L/2-a*1.6-(s.bus?.9:0)),c=e==="motorcycle"?[[0,d*.95,!0],[0,f*.95,!1]]:[[l,d,!0],[-l,d,!0],[l,f,!1],[-l,f,!1]];for(let h of c){let p=new Nt;p.position.set(h[0],a,h[1]);let m=new Oe(Nv,Uv);m.scale.set(e==="motorcycle"?.5:1,a,a),p.add(m),this.root.add(p),this.wheels.push({pv:p,m,front:h[2]})}if(s.police&&e==="police"){this.barR=new Oe(new ht(.5,.14,.3),uh),this.barB=new Oe(new ht(.5,.14,.3),fh);let h=r.gnd+s.H+s.cabH+.1;this.barR.position.set(.28,h,s.cabOff),this.barB.position.set(-.28,h,s.cabOff),this.body.add(this.barR,this.barB)}if(e==="swat"){this.barR=new Oe(new ht(.5,.14,.3),uh),this.barB=new Oe(new ht(.5,.14,.3),fh);let h=r.gnd+s.H*.82;this.barR.position.set(.4,h,1.5),this.barB.position.set(-.4,h,1.5),this.body.add(this.barR,this.barB)}this.rad=Math.max(.8,s.W*.5),this.off=Math.max(0,s.L/2-this.rad-.1),this.maxhp=s.hp,this.hp=s.hp,this.mass=s.m,this.x=0,this.z=0,this.y=0,this.vy=0,this.heading=0,this.vx=0,this.vz=0,this.fwd=0,this.lat=0,this.steer=0,this.steerIn=0,this.throttle=0,this.hb=!1,this.yawRate=0,this.pitch=0,this.roll=0,this.bounce=0,this.bv=0,this.mode="parked",this.driver=null,this.alive=!1,this.ai=null,this.upg={engine:0,brakes:0,tires:0,armor:0},this.dist2=1e9,this.burning=0,this.wreck=!1,this.air=null,this.stuck=0,this.horn=0,this.pg=0,this.gvp=0,this.dent=0,this.hornT=0,this.root.visible=!1,n.add(this.root)}place(e,t,n,s){this.x=e,this.z=t,this.y=0,this.vy=0,this.heading=n,this.vx=this.vz=0,this.fwd=this.lat=0,this.mode=s,this.alive=!0,this.hp=this.maxhp,this.wreck=!1,this.burning=0,this.driver=null,this.dent=0,this.paintMesh.material=Tl(this.color),this.body.scale.set(1,1,1),this.yawRate=0,this.air=null,this.exploded=!1,this.root.visible=!0,this.sync()}setColor(e){this.color=e,this.wreck||(this.paintMesh.material=Tl(e))}sync(){this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.heading,this.body.rotation.x=this.pitch,this.body.rotation.z=this.roll,this.body.position.y=this.bounce}circles(){return this.off<.3?[[0]]:[[this.off],[-this.off]]}damage(e,t){!this.alive||this.wreck||(e*=Math.pow(.82,this.upg.armor),this.hp-=e,this.lastSrc=t,this.driver&&this.driver!=="player"&&t==="hero"&&u.crime("carshot",this.x,this.z,10),this.hp<=0&&this.explode())}explode(){if(this.exploded)return;this.exploded=!0,this.hp=0,this.wreck=!0,this.paintMesh.material=Ov,this.burning=25,u.combat&&u.combat.explosion(this.x,this.z,this.y+1,{radius:9,dmg:90,src:this.lastSrc||"car",skip:this}),this.driver==="player"?(u.player.vehicle=null,u.exitVehicleForced(this,!0)):this.driver&&(this.driver=null),this.mode="wreck",this.throttle=0,this.vy=6,this.y+=.1,this.air={t:0},this.vx*=.4,this.vz*=.4,this.ai=null,u.onCarDestroyed&&u.onCarDestroyed(this)}step(e){if(!this.alive)return;let t=u.player;this.dist2=(this.x-t.x)*(this.x-t.x)+(this.z-t.z)*(this.z-t.z);let n=this.dist2<260*260;if(this.root.visible=this.dist2<52900||this.driver==="player",this.mode==="parked"||!n&&this.mode!=="traffic"){this.mode==="wreck"&&this.burning>0&&(this.burning-=e,n&&this.dist2<6400&&ed(this));return}if(this.mode==="traffic"){if(!n)return;this.trafficStep(e),this.sync(),this.wheelAnim(e);return}this.driver==="player"||(this.ai&&this.mode==="free"?this.aiDrive(e):this.mode==="free"&&(this.throttle=0,this.hb=this.speedAbs()>1,this.steerIn=0)),this.mode==="wreck"&&(this.throttle=0,this.hb=!0,this.steerIn=0),this.phys(e),this.mode==="free"&&!this.driver&&!this.ai&&Math.abs(this.fwd)<.3&&Math.abs(this.lat)<.3&&!this.air?(this.idleT=(this.idleT||0)+e,this.idleT>4&&(this.mode="parked",this.idleT=0)):this.idleT=0,this.hp<this.maxhp*.3&&!this.wreck&&(Math.random()<e*14&&u.fx.smoke(this.x+Math.sin(this.heading)*this.T.L*.35,this.y+1,this.z+Math.cos(this.heading)*this.T.L*.35,1,.15),this.hp<this.maxhp*.14&&Math.random()<e*20&&u.fx.fire(this.x+Math.sin(this.heading)*this.T.L*.3,this.y+.9,this.z+Math.cos(this.heading)*this.T.L*.3),this.hp<this.maxhp*.12&&(this.hp-=e*(this.maxhp*.02),this.hp<=0&&this.explode())),this.wreck&&this.burning>0&&(this.burning-=e,ed(this)),this.sync(),this.wheelAnim(e)}speedAbs(){return Math.hypot(this.vx,this.vz)}wheelAnim(e){let t=this.fwd*e/this.geo.wr;for(let n of this.wheels)n.m.rotation.x+=t,n.front&&(n.pv.rotation.y=-this.steer*.5);this.barR&&(this.ai||this.driver==="player"||this.mode)}phys(e){let t=this.T,n=this.upg;this.steer=je(this.steer,this.steerIn,Math.min(1,e*9));let s=u.U.uWet.value,r=this.driver==="player"?u.player.skills.driving*.003+(u.player.id==="karim"?.12:0):0,a=Fe(this.fwd/5,-1,1)*(this.fwd<0?.8:1),l=t.turn*(1/(1+Math.abs(this.fwd)/46))*(this.hb?1.7:1)*(1+r);this.yawRate=je(this.yawRate,-this.steer*l*a,Math.min(1,e*9)),this.air?this.heading+=this.yawRate*e*.3:this.heading+=this.yawRate*e;let d=this.heading,f=Math.sin(d),c=Math.cos(d),h=Math.cos(d),p=-Math.sin(d),m=this.vx*f+this.vz*c,o=this.vx*h+this.vz*p,y=t.v*(1+.06*n.engine)*(this.vmul||1),x=t.acc*(1+.12*n.engine),g=38+10*n.brakes;if(!this.air){if(this.throttle>0)m<-.5?m+=this.throttle*g*e:m+=this.throttle*x*Math.max(0,1-m/y)*e;else if(this.throttle<0)m>.5?m-=-this.throttle*g*e:m+=this.throttle*x*.65*Math.max(0,1- -m/(y*.35))*e;else{let _=Math.min(Math.abs(m),(2.2+Math.abs(m)*.06)*e);m-=Math.sign(m)*_}if(this.hb){let _=Math.min(Math.abs(m),14*e);m-=Math.sign(m)*_}m-=m*Math.abs(m)*.0014*e;let w=(this.hb?.9:t.grip*(1+.1*n.tires)*je(1,.72,s))*(1+r*.5)*(Math.abs(this.steer)>.6&&Math.abs(m)>28?.8:1);o*=Math.exp(-w*e),Math.abs(o)>4.5&&Math.abs(m)>6&&this.dist2<3600&&(u.fx.tireSmoke(this.x-f*1.2+h*.7,this.z-c*1.2+p*.7),u.fx.tireSmoke(this.x-f*1.2-h*.7,this.z-c*1.2-p*.7),this.driver==="player"&&(u.player.skills.driving=Math.min(100,u.player.skills.driving+e*.05)))}this.fwd=m,this.lat=o,this.vx=f*m+h*o,this.vz=c*m+p*o;let v=this.x,M=this.z;this.x+=this.vx*e,this.z+=this.vz*e;let b=kv(this.x,this.z),E=Hv(this.x,this.z);if(!this.air)b<this.pg-.01&&this.gvp>1.5&&this.y>b+.05?(this.air={t:0,pitch:0,flips:0,roll:0,dist:0,sx:this.x,sz:this.z},this.vy=this.gvp,this.y=this.pg):(this.gvp=(b-this.y)/Math.max(e,.001),this.y=b,this.pitch=je(this.pitch,-Math.atan(E)*Math.sign(1),Math.min(1,e*8))),this.pg=b;else{this.vy-=24*e,this.y+=this.vy*e,this.air.t+=e;let w=this.driver==="player"&&u.input.moveY||0;if(this.air.pitchV=je(this.air.pitchV||0,w*2.4,e*3),this.pitch+=this.air.pitchV*e,this.air.pitchAcc=(this.air.pitchAcc||0)+this.air.pitchV*e,this.driver==="player"&&(this.roll+=(u.input.camX||0)*0),this.pitch+=(this.vy>0?-.25:.3)*e*(this.air.pitchV?0:1),this.y<=b){let _=-this.vy;this.y=b;let S=Math.abs(this.air.pitchAcc||0)/6.28,R=this.air.t;this.pg=b,this.air.landed=!0;let P=this.air;this.air=null,this.vy=0,this.pitch=0,this.bounce=-.2,_>7&&(this.damage((_-7)*5,"fall"),u.audio&&u.audio.impact(Fe(_/25,.3,1),this.x,this.z),u.fx.dust(this.x,.3,this.z,5)),this.driver==="player"&&R>.6&&u.onStunt&&u.onStunt(R,Math.hypot(this.x-P.sx,this.z-P.sz),S,this),this.mode}}if(this.air&&this.mode!=="wreck"&&this.y<b&&(this.y=b),!this.air&&this.mode!=="wreck"){let w=Fe((this.fwd-this.prevFwd||0)/Math.max(e,.001)*.004,-.05,.05);this.prevFwd=this.fwd,this.pitch=je(this.pitch,-w*0+(this.pitch<0&&E>0?this.pitch:0),Math.min(1,e*4)),this.roll=je(this.roll,Fe(-this.steer*this.fwd*.0016+this.lat*.01,-.1,.1),Math.min(1,e*6))}this.bv+=(-this.bounce*90-this.bv*9)*e,this.bounce+=this.bv*e;for(let w of this.circles()){let _={x:this.x+f*w[0],z:this.z+c*w[0]},S=_.x,R=_.z;if(this.y>1&&this.air)continue;let P=Ni(_,this.rad);if(P){this.x+=_.x-S,this.z+=_.z-R;let F=this.vx*P.nx+this.vz*P.nz;if(F<0){let O=-F;this.vx-=1.25*F*P.nx,this.vz-=1.25*F*P.nz,this.vx*=.92,this.vz*=.92,this.onImpact(O,_.x,_.z)}}}this.x<-682&&(this.x=-682,this.vx=Math.max(0,this.vx)),this.x=Math.min(this.x,1050),this.z=Fe(this.z,-880,950)}onImpact(e,t,n){if(e<3)return;let s=Fe(e/25,.1,1);e>5&&(this.damage((e-5)*2.4*(this.driver==="player",1),"crash"),u.fx.spark(t,.8,n,Math.min(10,e|0)),e>9&&u.fx.smoke(t,.8,n,2,.4)),this.dent=Math.min(.14,this.dent+e*.003),this.body.scale.set(1-this.dent*.5,1-this.dent*.3,1-this.dent),this.bounce=-.08*s,u.audio&&e>4&&u.audio.impact(s,t,n),this.driver==="player"&&(u.combat&&u.combat.shake(s*.7),e>14&&u.slowmoPulse&&u.slowmoPulse(.35,.4))}aiDrive(e){let t=this.ai;if(!t)return;let n=t.tx!==void 0?t.tx:u.player.x,s=t.tz!==void 0?t.tz:u.player.z;t.follow&&(n=t.follow.x,s=t.follow.z);let r=n-this.x,a=s-this.z,l=Math.hypot(r,a);this.stuck=this.stuck||0;let d={x:n,z:s};l>40&&!t.direct&&(d=Vv(this,n,s));let f=Math.atan2(d.x-this.x,d.z-this.z),c=en(this.heading,f);if(this.unstuck>0){this.unstuck-=e,this.throttle=-1,this.steerIn=this.unstuckSteer,this.hb=!1;return}this.hb=!1,this.steerIn=-Fe(c*2.2,-1,1);let h=1,p=Math.abs(this.fwd);Math.abs(c)>1.6&&p>14?h=-.4:Math.abs(c)>.9&&(h=.55),p>26&&Math.abs(c)>.5&&(h=.2),t.maxSpeed&&p>t.maxSpeed&&(h=Math.min(h,-.2)),t.stopDist&&l<t.stopDist&&(h=0,this.hb=!0),this.throttle=h,p<1.2&&h>0&&l>t.stopDist+3?(this.stuck+=e,this.stuck>1.1&&(this.unstuck=1.1,this.unstuckSteer=xt([-1,1]),this.stuck=0)):this.stuck=0}initTraffic(e,t,n,s,r=0){this.mode="traffic",this.tr={ai:e,aj:t,dx:n,dz:s,s:r,off:{x:0,z:0},v:0,vt:ue(10,15),wait:0,hw:0};let l=yt(s!==0?e:t)*.5,d=-s,f=n;this.tr.off={x:d*l,z:f*l},this.tr.lane=l,this.heading=Math.atan2(n,s),this.updateTrafficPos(),this.tr.v=this.tr.vt,this.driver="ai"}updateTrafficPos(){let e=this.tr,t=Me(e.ai),n=Me(e.aj);this.x=t+e.dx*e.s+e.off.x,this.z=n+e.dz*e.s+e.off.z,this.vx=e.dx*e.v,this.vz=e.dz*e.v,this.fwd=e.v}trafficStep(e){let t=this.tr,n=t.dx!==0?"x":"z",s=yt(n==="x"?t.aj:t.ai),r=t.ai+t.dx,a=t.aj+t.dz,f=100-yt(n==="x"?r:a)-3.5,c=t.vt*(this.hp<this.maxhp*.5?.6:1),h=rd(n==="x"?"x":"z");h!=="green"&&t.s<f+.5&&t.s>f-14&&!(h==="yellow"&&t.s>f-4)&&(c=Math.min(c,Math.max(0,(f-t.s)*1.2)));let p=t.dx,m=t.dz,o=14,y=999;for(let M of u.cars.list){if(M===this||!M.alive||M.dist2>52900)continue;let b=M.x-this.x,E=M.z-this.z,w=b*p+E*m;if(w<.5||w>o+M.T.L/2)continue;Math.abs(b*-m+E*p)<2.1+(M.T.W-1.8)*.3&&(y=Math.min(y,w-M.T.L/2-this.T.L/2))}if(u.peds)for(let M of u.peds.list){if(!M.alive||M.state==="dead")continue;let b=M.x-this.x,E=M.z-this.z,w=b*p+E*m;if(w<.5||w>9)continue;Math.abs(b*-m+E*p)<1.5&&(y=Math.min(y,w-this.T.L/2-.5))}if(y<o?(c=Math.min(c,Math.max(0,(y-2.4)*1.6)),y<5&&t.v<2&&(t.wait+=e,t.wait>1.2&&Math.random()<e*.6&&u.audio&&u.audio.horn(this.x,this.z,1+ue(-.1,.1)))):t.wait=0,t.v<c?t.v=Math.min(c,t.v+8*e):t.v=Math.max(c,t.v-18*e),t.s+=t.v*e,this.fwd=t.v,t.s>=100){t.ai=r,t.aj=a,t.s=t.s-100;let M=[],b=[[1,0],[-1,0],[0,1],[0,-1]];for(let O of b){if(O[0]===-t.dx&&O[1]===-t.dz)continue;let J=t.ai+O[0],N=t.aj+O[1];if(J<0||J>12||N<0||N>12)continue;let j=O[0]===t.dx&&O[1]===t.dz;M.push([O,j?4:1.5])}M.length||M.push([[-t.dx,-t.dz],1]);let E=0;for(let O of M)E+=O[1];let w=Math.random()*E,_=M[0][0];for(let O of M)if(w-=O[1],w<=0){_=O[0];break}let S={x:this.x,z:this.z};t.dx=_[0],t.dz=_[1];let R=yt(t.dz!==0?t.ai:t.aj);t.lane=R*.5;let P=Me(t.ai),F=Me(t.aj);t.off={x:S.x-(P+t.dx*t.s),z:S.z-(F+t.dz*t.s)},t.vt=t.ai===6&&t.dz!==0||t.aj===6&&t.dx!==0?ue(20,26):ue(10,15)}let x=-t.dz,g=t.dx;t.off.x=je(t.off.x,x*t.lane,Math.min(1,e*.9)),t.off.z=je(t.off.z,g*t.lane,Math.min(1,e*.9));let v=Math.atan2(t.dx,t.dz);this.heading+=en(this.heading,v)*Math.min(1,e*3.2),this.updateTrafficPos(),this.pitch=je(this.pitch,0,.1),this.roll=0}};function ed(i){Math.random()<.5&&u.fx.fire(i.x+ue(-1,1),i.y+1,i.z+ue(-1,1),1),Math.random()<.2&&u.fx.smoke(i.x,i.y+1.5,i.z,1,.12)}function Vv(i,e,t){let n=Mt(i.x),s=Mt(i.z),r=Mt(e),a=Mt(t),l=Math.abs(i.x-Me(n))<yt(n)+2,d=Math.abs(i.z-Me(s))<yt(s)+2,f=Math.sin(i.heading),c=Math.cos(i.heading);if(l&&d){let m=r-n,o=a-s,y;return m===0?y=!1:o===0?y=!0:y=Math.abs(e-i.x)>Math.abs(t-i.z),y&&m!==0?{x:Me(Fe(n+Math.sign(m),0,12)),z:Me(s)}:o!==0?{x:Me(n),z:Me(Fe(s+Math.sign(o),0,12))}:{x:e,z:t}}if(d){let m=Math.abs(f)>.3?Math.sign(f):Math.sign(e-i.x)||1,o=Fe(Math.round((i.x+600)/100+m*.5+(m>0?.5:-.5)),0,12);return o=m>0?Math.ceil((i.x+600)/100-.1):Math.floor((i.x+600)/100+.1),o=Fe(o,0,12),n===r&&Math.abs(i.x-Me(r))<30?{x:Me(r),z:Me(s)}:{x:Me(o),z:Me(s)}}if(l){let o=(Math.abs(c)>.3?Math.sign(c):Math.sign(t-i.z)||1)>0?Math.ceil((i.z+600)/100-.1):Math.floor((i.z+600)/100+.1);return o=Fe(o,0,12),s===a&&Math.abs(i.z-Me(a))<30?{x:Me(n),z:Me(a)}:{x:Me(n),z:Me(o)}}let h=Math.abs(i.x-Me(n)),p=Math.abs(i.z-Me(s));return h<p?{x:Me(n),z:i.z}:{x:i.x,z:Me(s)}}function ad(i){let e={list:[],scene:i,maxTraffic:16,trafficN:0};u.cars=e,e.spawn=(r,a,l,d,f="parked",c)=>{let h=new is(r,c,i);return h.place(a,l,d,f),e.list.push(h),h},e.remove=r=>{r.alive=!1,r.root.visible=!1},e.populateParked=r=>{let a=0;for(;r>0&&a++<800;){let l=Qn(0,12),d=Math.random()<.5,c=Qn(-6,5)*100+ue(18,82),h=yt(l),p=Math.random()<.5?-1:1,m=p*(h-1.9),o,y,x;if(d?(y=Me(l)+m,o=c,x=p>0?-Math.PI/2:Math.PI/2):(o=Me(l)+m,y=c,x=p>0?0:Math.PI),Math.abs(o)>590||Math.abs(y)>590)continue;let g=xt(["compact","sedan","sedan","sedan","suv","pickup","van","muscle","sports","compact"]);e.spawn(g,o,y,x,"parked"),r--}},e.spawnTrafficAt=(r,a,l,d,f)=>{let c=f||xt(Dv),h=new is(c,void 0,i);return h.place(0,0,0,"traffic"),h.initTraffic(r,a,l,d,ue(5,60)),h.root.visible=!0,e.list.push(h),e.trafficN++,h},e.respawnTraffic=r=>{let a=u.player;for(let l=0;l<20;l++){let d=Fe(Mt(a.x)+Qn(-3,3),0,12),f=Fe(Mt(a.z)+Qn(-3,3),0,12),h=xt([[1,0],[-1,0],[0,1],[0,-1]]);if(d+h[0]<0||d+h[0]>12||f+h[1]<0||f+h[1]>12)continue;let p=Me(d)+h[0]*50,m=Me(f)+h[1]*50,o=Math.hypot(p-a.x,m-a.z);if(!(o<110||o>240))return r.place(0,0,0,"traffic"),r.initTraffic(d,f,h[0],h[1],ue(0,60)),r.vx=r.vz=0,!0}return!1},e.populateTraffic=r=>{e.maxTraffic=r;for(let a=0;a<r;a++){let l=Qn(0,12),d=Qn(0,12),f=xt([[1,0],[-1,0],[0,1],[0,-1]]);if(l+f[0]<0||l+f[0]>12||d+f[1]<0||d+f[1]>12){a--;continue}e.spawnTrafficAt(l,d,f[0],f[1])}};let t=0;e.update=r=>{let a=e.list;for(let d of a)d.step(r);if(a.length){t=(t+1)%a.length;let d=a[t];d.alive&&d.mode==="traffic"&&d.dist2>270*270?e.respawnTraffic(d):d.alive&&(d.hitTraffic||d.recycle)&&d.dist2>260*260&&d.mode!=="wreck"&&d.driver!=="player"&&!d.keep?d.ai==null&&(d.hitTraffic=!1,d.recycle=!1,d.driver="ai",e.respawnTraffic(d)):d.alive&&d.mode==="wreck"&&d.dist2>4e4&&!d.keep&&(d.driver=null,d.exploded=!1,d.wreck=!1,d.paintMesh.material=Tl(d.color),e.respawnTraffic(d))}let l=a.length;for(let d=0;d<l;d++){let f=a[d];if(!(!f.alive||f.dist2>4e4))for(let c=d+1;c<l;c++){let h=a[c];if(!h.alive||h.dist2>4e4||f.mode==="parked"&&h.mode==="parked")continue;let p=h.x-f.x,m=h.z-f.z,o=f.T.L/2+h.T.L/2;if(p*p+m*m>o*o||Math.abs(f.y-h.y)>1.5)continue;let y=f.circles(),x=h.circles(),g=!1;for(let v of y){let M=f.x+Math.sin(f.heading)*v[0],b=f.z+Math.cos(f.heading)*v[0];for(let E of x){let w=h.x+Math.sin(h.heading)*E[0],_=h.z+Math.cos(h.heading)*E[0],S=M-w,R=b-_,P=Math.hypot(S,R),F=f.rad+h.rad;if(P<F&&P>1e-4){g=!0,S/=P,R/=P;let O=F-P,J=f.mode==="parked"?f.mass*3:f.mass,N=h.mode==="parked"?h.mass*3:h.mass,j=N/(J+N),G=J/(J+N);f.x+=S*O*j,f.z+=R*O*j,h.x-=S*O*G,h.z-=R*O*G;let Y=(f.vx-h.vx)*S+(f.vz-h.vz)*R;if(Y<0){let Q=-1.3*Y/(1/J+1/N);f.vx+=S*Q/J,f.vz+=R*Q/J,h.vx-=S*Q/N,h.vz-=R*Q/N;let L=-Y;if(L>2.5){let W=Fe(L/25,.1,1);L>5&&(f.damage((L-5)*2.2*G*2,h.driver==="player"?"hero":"car"),h.damage((L-5)*2.2*j*2,f.driver==="player"?"hero":"car")),f.dent=Math.min(.14,f.dent+L*.002),h.dent=Math.min(.14,h.dent+L*.002),f.body.scale.set(1-f.dent*.5,1-f.dent*.3,1-f.dent),h.body.scale.set(1-h.dent*.5,1-h.dent*.3,1-h.dent);let T=(M+w)/2,U=(b+_)/2;u.fx.spark(T,.8,U,Math.min(8,L|0)),u.audio&&u.audio.impact(W,T,U),(f.driver==="player"||h.driver==="player")&&(u.combat.shake(W*.6),L>14&&u.slowmoPulse&&u.slowmoPulse(.35,.35)),u.onCarCrash&&u.onCarCrash(f,h,L)}}for(let Q of[f,h])(Q.mode==="parked"||Q.mode==="traffic")&&(Q.mode==="traffic"?(Q.mode="free",Q.hitTraffic=!0,Q.driver="ai",Q.ai=null,Q.fwd=Math.hypot(Q.vx,Q.vz)*.5):Q.mode="free",Q.hb=!1)}}}}}},e.nearestEnterable=(r,a,l=4)=>{let d=null,f=l*l;for(let c of e.list){if(!c.alive||c.wreck||c.driver==="player"||c.type==="bus"&&!1)continue;let h=(c.x-r)**2+(c.z-a)**2;h<f&&(f=h,d=c)}return d},e.flash=r=>{let a=Math.floor(r*6)%2;uh.color.setHex(a?16719904:3346448),fh.color.setHex(a?1054771:2121983);let l=u.U.uNight.value;nd.color.setRGB(je(.55,1,l),je(.55,.95,l),je(.5,.7,l)),id.color.setRGB(je(.4,.8,l),.05,.05)},e.tailB=Fv;let n=[],s=[new pt({color:2293572}),new pt({color:16763938}),new pt({color:16720435})];for(let r=0;r<24;r++){let a=new Nt,l=new Oe(new ht(.2,5,.2).translate(0,2.5,0),new gt({color:2763824})),d=new Oe(new ht(.5,.5,.5).translate(0,5.2,0),s[2].clone());a.add(l,d),a.visible=!1,i.add(a),n.push({g:a,head:d})}return e.updateSignals=()=>{let r=u.player,a=Mt(r.x),l=Mt(r.z),d=0;for(let f=-1;f<=1&&d<24;f++)for(let c=-1;c<=1&&d<24;c++){let h=a+f,p=l+c;if(h<0||h>12||p<0||p>12)continue;let m=Me(h),o=Me(p),y=yt(h)+1.2,x=yt(p)+1.2,g=[[y,x,"z"],[-y,-x,"z"],[-y,x,"x"],[y,-x,"x"]];for(let v of g){if(d>=24)break;let M=n[d++];M.g.visible=!0,M.g.position.set(m+v[0],0,o+v[1]);let b=rd(v[2]);M.head.material.color.setHex(b==="green"?2293589:b==="yellow"?16763938:16720435)}}for(;d<24;d++)n[d].g.visible=!1},e}function od(i){let e={heroDead:!1,shakeAmt:0,spreadBloom:0,assistTarget:null,projectiles:[],barrels:[],embers:[]};u.combat=e,e.shake=c=>{e.shakeAmt=Math.max(e.shakeAmt,c)};let t=new gt({color:12597802}),n=new gt({color:15257648}),s=new gt({color:14211288}),r=new gt({color:13378082});e.initBarrels=c=>{for(let h of c){let p=new Nt;if(h.t==="barrel"){p.add(new Oe(new jt(.45,.45,1.1,10).translate(0,.55,0),t));let m=new Oe(new jt(.46,.46,.18,10).translate(0,.6,0),n);p.add(m)}else p.add(new Oe(new ht(.9,1.6,.6).translate(0,.8,0),s)),p.add(new Oe(new ht(.95,.35,.65).translate(0,1.6,0),r));p.position.set(h.x,0,h.z),p.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),i.add(p),e.barrels.push({x:h.x,z:h.z,t:h.t,hp:h.t==="barrel"?25:45,mesh:p,alive:!0,respawn:0})}},e.los=(c,h,p,m)=>{let o=Math.hypot(p-c,m-h),y=Math.ceil(o/4);for(let x=1;x<y;x++){let g=x/y,v=c+(p-c)*g,M=h+(m-h)*g;for(let b of u.world.near(v,M))if(b.h>2.2&&v>b.x0&&v<b.x1&&M>b.z0&&M<b.z1)return!1}return!0};let a=new V;function l(c,h,p){let m=new Set,o={t:p,n:null},y=Math.ceil(Math.min(p,400)/40);for(let x=0;x<=y;x++){let g=c.x+h.x*x*40,v=c.z+h.z*x*40;for(let M of u.world.near(g,v)){if(m.has(M))continue;m.add(M);let b=0,E=o.t,w=0,_=0,S=0,R=[["x",M.x0,M.x1],["y",0,M.h],["z",M.z0,M.z1]],P=!0,F=null;for(let[O,J,N]of R){let j=c[O],G=h[O];if(Math.abs(G)<1e-6){if(j<J||j>N){P=!1;break}}else{let Y=(J-j)/G,Q=(N-j)/G,L=-1;if(Y>Q){let W=Y;Y=Q,Q=W,L=1}if(Y>b&&(b=Y,F=[O,L]),Q<E&&(E=Q),b>E){P=!1;break}}}P&&F&&b>.01&&b<o.t&&(o={t:b,n:F})}}return o}e.castRay=(c,h,p,m={})=>{let o={t:p,type:"none"},y=l(c,h,p);if(y.n&&(o={t:y.t,type:"wall",normal:new V(y.n[0]==="x"?y.n[1]:0,y.n[0]==="y"?y.n[1]:0,y.n[0]==="z"?y.n[1]:0)}),h.y<-1e-4){let g=-c.y/h.y;g>.01&&g<o.t&&(o={t:g,type:"ground",normal:new V(0,1,0)})}let x=(g,v,M,b,E,w,_)=>{let S=c.x-g,R=c.z-v,P=h.x*h.x+h.z*h.z;if(P<1e-8)return;let F=2*(S*h.x+R*h.z),O=S*S+R*R-M*M,J=F*F-4*P*O;if(J<0)return;let N=(-F-Math.sqrt(J))/(2*P);if(N<.05||N>=o.t)return;let j=c.y+h.y*N;j<b||j>E||(o={t:N,type:_,obj:w,normal:new V(-(S+h.x*N),0,-(R+h.z*N)).normalize().negate(),head:_==="ped"&&j>E-.32},o.normal=new V(c.x+h.x*N-g,0,c.z+h.z*N-v).normalize())};if(u.peds)for(let g of u.peds.list){if(!g.alive||g===m.skip||(g.x-c.x)**2+(g.z-c.z)**2>(p+2)**2)continue;let v=g.state==="dead"||g.state==="down";x(g.x,g.z,v?.55:.4,0,v?.5:1.85,g,"ped")}if(u.cars){for(let g of u.cars.list)if(!(!g.alive||g===m.skipCar)&&!((g.x-c.x)**2+(g.z-c.z)**2>(p+8)**2))for(let v of g.circles())x(g.x+Math.sin(g.heading)*v[0],g.z+Math.cos(g.heading)*v[0],g.rad,g.y,g.y+(g.T.H+g.T.cabH+.5),g,"car")}for(let g of e.barrels)g.alive&&x(g.x,g.z,.5,0,g.t==="pump"?1.9:1.1,g,"barrel");if(m.heroTarget){let g=m.heroTarget;x(g.x,g.z,.45,g.y,g.y+1.8,g,"hero")}return o},e.canFire=c=>{let h=zt[c.cur];return c.fireT<=0&&c.reload<=0},e.startReload=c=>{let h=zt[c.cur],p=c.weapons[c.cur];!h||h.melee||!p||c.reload>0||p.mag>=h.mag||p.res<=0||(c.reload=h.id==="shotgun"?1.8:1.4,c.reloadTotal=c.reload,u.audio&&u.audio.ui())},e.finishReload=c=>{let h=zt[c.cur],p=c.weapons[c.cur],m=h.mag-p.mag,o=Math.min(m,p.res);p.mag+=o,p.res-=o},e.pickAssist=(c,h)=>{let p=new V;h.getWorldDirection(p);let m=null,o=.2,y=h.position,x=(g,v,M,b,E)=>{let w=g-y.x,_=v-y.y,S=M-y.z,R=Math.hypot(w,_,S);if(R<2||R>70)return;let F=Math.acos(Fe((w*p.x+_*p.y+S*p.z)/R,-1,1))+(E?0:.03);F<o&&(o=F,m={x:g,y:v,z:M,obj:b,hostile:E})};for(let g of u.peds.list)!g.alive||g.state==="dead"||g.state==="down"||(g.hostile||u.input.touch||u.settings.softLock)&&x(g.x,g.y+1.3,g.z,g,g.hostile);return e.assistTarget=m,m},e.shoot=(c,h)=>{let p=zt[c.cur],m=c.weapons[c.cur];if(!p||p.melee)return!1;if(p.throw)return m.res<=0&&m.mag<=0?!1:(m.mag>0?m.mag--:m.res--,m.mag<=0&&m.res>0&&(m.mag=1,m.res--),c.fireT=p.rate,e.throwGrenade(c,h),!0);if(m.mag<=0)return e.startReload(c),!1;if(m.mag--,c.fireT=p.rate,p.rocket)return e.fireRocket(c,h),m.mag<=0&&e.startReload(c),!0;let o=new V;h.getWorldDirection(o);let x=new V(c.x,c.y+1.45,c.z).clone().sub(h.position),g=Math.max(0,x.dot(o)),v=h.position.clone().addScaledVector(o,g+.3);if(u.settings.aimAssist&&e.assistTarget){let S=e.assistTarget,R=new V(S.x-v.x,S.y-v.y,S.z-v.z).normalize();o.lerp(R,.75).normalize()}let M=1-c.skills.shooting*.004,b=(p.spread*M+e.spreadBloom*.6)*(c.crouch>.5?.7:1)*(c.speed>3?1.4:1)*(c.aimHold?.7:1),E=new V(c.x+Math.sin(c.heading)*.7+Math.cos(c.heading)*-.22,c.y+1.3,c.z+Math.cos(c.heading)*.7-Math.sin(c.heading)*-.22),w=p.pel||1,_=!1;for(let S=0;S<w;S++){let R=o.clone();R.x+=ue(-b,b),R.y+=ue(-b,b),R.z+=ue(-b,b),R.normalize();let P=e.castRay(v,R,p.range,{skipCar:c.vehicle}),F=v.clone().addScaledVector(R,P.t);(S<3||p.pel===1)&&u.fx.tracer(E,F,c.cur==="sniper"?11197951:16771488),e.applyHit(P,F,R,p.dmg,"hero",c),_=!0}return u.fx.muzzle(E.x,E.y,E.z),u.fx.casing(E.x-.2,E.y-.1,E.z,Math.cos(c.heading),-Math.sin(c.heading)),u.audio&&u.audio.gun(c.cur),e.spreadBloom=Math.min(.06,e.spreadBloom+p.rec*.7),u.cam.kick=(u.cam.kick||0)+p.rec*(c.crouch>.5?.6:1),e.shake(p.rec*5),e.alT=(e.alT||0)-0,u.clockT<e.alT||(e.alT=u.clockT+(u.mobile?.3:.1),u.alarm(c.x,c.z,45,"shot"),u.crime("shoot",c.x,c.z,6*(1/(p.rate+.2))*(u.mobile?3:1),null)),c.skills.shooting=Math.min(100,c.skills.shooting+.03),m.mag<=0&&e.startReload(c),!0},e.applyHit=(c,h,p,m,o,y)=>{if(c.type==="wall")u.fx.spark(h.x,h.y,h.z,4),u.fx.dust(h.x,h.y,h.z,1),u.fx.decal(h,c.normal),u.audio;else if(c.type==="ground")u.fx.dust(h.x,.1,h.z,2),u.fx.decal(h,c.normal);else if(c.type==="ped"){let x=c.obj,g=m*(c.head?2.6:1);u.fx.spark(h.x,h.y,h.z,3,16777215);let v=x.hit(g,p.x*3,p.z*3,{src:o,head:c.head,knock:g>40});c.head&&u.ui&&u.ui.floatText(v?"HEADSHOT":"Headshot",h),o==="hero"&&(x.kind==="cop"||x.kind==="swat"?u.crime(v?"killcop":"hitcop",x.x,x.z,v?130:70,x):x.kind==="civ"?u.crime(v?"kill":"assault",x.x,x.z,v?60:25,x):x.kind,u.alarm(x.x,x.z,35,"violence"))}else if(c.type==="car"){let x=c.obj;u.fx.spark(h.x,h.y,h.z,5),x.damage(m*.6,o),(x.mode==="parked"||x.mode==="traffic")&&(x.mode==="traffic"?(x.mode="free",x.hitTraffic=!0,x.driver="ai",x.ai=null):x.mode="free"),x.driver&&x.driver!=="player"&&o==="hero"&&x.ai===null&&x.mode==="free"&&(x.throttle=1,x.steerIn=ue(-.5,.5)),o==="hero"&&u.crime("carshot",x.x,x.z,12,x),x.T.police&&o==="hero"&&u.crime("hitcop",x.x,x.z,60,x)}else if(c.type==="barrel"){let x=c.obj;x.hp-=m,u.fx.spark(h.x,h.y,h.z,4),x.hp<=0&&e.blowBarrel(x,o)}else c.type},e.blowBarrel=(c,h)=>{c.alive&&(c.alive=!1,c.mesh.visible=!1,c.respawn=90,e.explosion(c.x,c.z,.8,{radius:c.t==="pump"?11:8,dmg:c.t==="pump"?110:80,src:h}),e.embers.push({x:c.x,z:c.z,t:8}))},e.melee=c=>{let h=zt[c.cur];return!h||!h.melee||c.fireT>0?!1:(c.fireT=h.rate,c.meleeT=0,c.meleeHit=!1,!0)},e.meleeTick=(c,h)=>{if(c.meleeT<0)return;let p=zt[c.cur];if(c.meleeT+=h/(p.rate*.9),!c.meleeHit&&c.meleeT>.45){c.meleeHit=!0;let m=Math.sin(c.heading),o=Math.cos(c.heading),y=!1;for(let x of u.peds.list){if(!x.alive||x.state==="dead")continue;let g=x.x-c.x,v=x.z-c.z,M=Math.hypot(g,v);if(M>p.range+.4||(g*m+v*o)/M<.35)continue;y=!0;let b=c.cur==="bat"?6:3,E=p.dmg*(c.id==="dante"?1.25:1)*(1+c.skills.stamina*.003),w=x.hit(E,m*b,o*b,{src:"hero",knock:!0});u.audio&&u.audio.punch(x.x,x.z),u.fx.spark(x.x,x.y+1.2,x.z,3,16777215),x.kind==="cop"||x.kind==="swat"?u.crime(w?"killcop":"hitcop",x.x,x.z,w?130:70,x):x.kind==="civ"&&u.crime(w?"kill":"assault",x.x,x.z,w?60:25,x),u.alarm(x.x,x.z,30,"violence")}for(let x of e.barrels){if(!x.alive)continue;let g=x.x-c.x,v=x.z-c.z;Math.hypot(g,v)<p.range+.6&&g*m+v*o>0&&(x.hp-=p.dmg,y=!0,x.hp<=0&&e.blowBarrel(x,"hero"))}y&&e.shake(.2)}c.meleeT>=1&&(c.meleeT=-1)};let d=new gt({color:3364147}),f=new gt({color:6715221});return e.throwGrenade=(c,h)=>{let p=new V;h.getWorldDirection(p);let m=new Oe(new qi(.12,8,8),d);i.add(m);let o={kind:"grenade",m,x:c.x+Math.sin(c.heading)*.6,y:c.y+1.5,z:c.z+Math.cos(c.heading)*.6,vx:p.x*17,vy:p.y*17+5,vz:p.z*17,t:2.2,src:"hero"};e.projectiles.push(o),u.alarm(c.x,c.z,30,"violence"),u.crime("shoot",c.x,c.z,10,null)},e.fireRocket=(c,h)=>{let p=new V;h.getWorldDirection(p);let m=new Oe(new jt(.08,.08,.7,6).rotateX(Math.PI/2),f);i.add(m);let o=new V(c.x+Math.sin(c.heading)*.8,c.y+1.4,c.z+Math.cos(c.heading)*.8),y={kind:"rocket",m,x:o.x,y:o.y,z:o.z,vx:p.x*60,vy:p.y*60,vz:p.z*60,t:5,src:"hero"};e.projectiles.push(y),u.audio&&u.audio.gun("rpg"),u.fx.muzzle(o.x,o.y,o.z),e.shake(.6),u.alarm(c.x,c.z,60,"shot"),u.crime("shoot",c.x,c.z,20,null)},e.explosion=(c,h,p,m={})=>{let o=m.radius||8,y=m.dmg||80;u.fx.explosion(c,h,p,o/8),u.audio&&u.audio.explosion(c,h);let x=u.cam,g=x?Math.hypot(x.position.x-c,x.position.z-h):99;e.shake(Fe(1.2-g/60,0,1.2)),g<30&&u.slowmoPulse&&u.slowmoPulse(.5,.45);for(let b of u.peds.list){if(!b.alive||b.state==="dead")continue;let E=Math.hypot(b.x-c,b.z-h);if(E<o*1.3){let w=1-E/(o*1.3),_=(b.x-c)/(E||1),S=(b.z-h)/(E||1),R=b.hit(y*w*1.4,_*14*w,S*14*w,{src:m.src==="hero"?"hero":"blast",knock:!0});m.src==="hero"&&b.kind==="civ"&&u.crime(R?"kill":"assault",b.x,b.z,R?60:25,b),m.src==="hero"&&(b.kind==="cop"||b.kind==="swat")&&u.crime(R?"killcop":"hitcop",b.x,b.z,R?130:70,b)}}for(let b of u.cars.list){if(!b.alive||b===m.skip)continue;let E=Math.hypot(b.x-c,b.z-h);if(E<o*1.4){let w=1-E/(o*1.4),_=(b.x-c)/(E||1),S=(b.z-h)/(E||1);(b.mode==="parked"||b.mode==="traffic")&&(b.mode==="traffic"&&(b.hitTraffic=!0,b.driver="ai",b.ai=null),b.mode="free"),b.vx+=_*18*w,b.vz+=S*18*w,!b.air&&w>.5&&(b.air={t:0,pitchV:ue(-2,2)},b.vy=6*w),b.damage(y*w*2,m.src)}}let v=u.player,M=Math.hypot(v.x-c,v.z-h);if(M<o*1.2&&!v.vehicle){let b=1-M/(o*1.2);e.damageHero(v,y*b*.9*(m.src==="hero"?.6:1),"blast"),v.vx=(v.x-c)/(M||1)*10*b,v.vz=(v.z-h)/(M||1)*10*b}else M<o*1.2&&v.vehicle&&e.damageHero(v,y*(1-M/(o*1.2))*.3,"blast");for(let b of e.barrels){if(!b.alive)continue;let E=Math.hypot(b.x-c,b.z-h);E<o*1.2&&setTimeout(()=>e.blowBarrel(b,m.src),120+E*30)}m.src==="hero"&&u.crime("explosion",c,h,40,null),u.alarm(c,h,70,"explosion")},e.update=c=>{e.spreadBloom=Math.max(0,e.spreadBloom-c*.12),e.shakeAmt=Math.max(0,e.shakeAmt-c*2.2);for(let h=e.projectiles.length-1;h>=0;h--){let p=e.projectiles[h];p.t-=c;let m=p.x,o=p.y,y=p.z;if(p.kind==="grenade"){p.vy-=20*c,p.x+=p.vx*c,p.y+=p.vy*c,p.z+=p.vz*c,p.y<.12&&(p.y=.12,p.vy=-p.vy*.4,p.vx*=.6,p.vz*=.6);let x={x:p.x,z:p.z};for(let g of u.world.near(p.x,p.z))p.x>g.x0-.1&&p.x<g.x1+.1&&p.z>g.z0-.1&&p.z<g.z1+.1&&p.y<g.h&&(p.x=m,p.z=y,p.vx*=-.4,p.vz*=-.4);if(p.t<=0){i.remove(p.m),e.projectiles.splice(h,1),e.explosion(p.x,p.z,p.y,{radius:10,dmg:130,src:p.src});continue}}else{p.x+=p.vx*c,p.y+=p.vy*c,p.z+=p.vz*c,u.fx.smoke(p.x,p.y,p.z,1,.5),u.fx.fire(p.x,p.y,p.z,1);let x=p.t<=0||p.y<.2;if(!x){for(let g of u.world.near(p.x,p.z))if(p.x>g.x0&&p.x<g.x1&&p.z>g.z0&&p.z<g.z1&&p.y<g.h){x=!0;break}}if(!x){for(let g of u.cars.list)if(g.alive&&(g.x-p.x)**2+(g.z-p.z)**2<g.rad*g.rad*1.4&&p.y<g.y+2.4){x=!0;break}}if(!x){for(let g of u.peds.list)if(g.alive&&g.state!=="dead"&&(g.x-p.x)**2+(g.z-p.z)**2<.5&&p.y<2){x=!0;break}}if(x){i.remove(p.m),e.projectiles.splice(h,1),e.explosion(p.x,p.z,Math.max(p.y,.5),{radius:12,dmg:220,src:p.src});continue}p.m.lookAt(p.x+p.vx,p.y+p.vy,p.z+p.vz)}p.m.position.set(p.x,p.y,p.z)}for(let h of e.barrels)h.alive?h.mesh.visible=(h.x-u.player.x)**2+(h.z-u.player.z)**2<62500:(h.respawn-=c,h.respawn<=0&&(h.x-u.player.x)**2+(h.z-u.player.z)**2>3600&&(h.alive=!0,h.hp=h.t==="barrel"?25:45,h.mesh.visible=!0));for(let h=e.embers.length-1;h>=0;h--){let p=e.embers[h];p.t-=c,Math.random()<c*10&&u.fx.fire(p.x,.3,p.z,1),Math.random()<c*4&&u.fx.smoke(p.x,1,p.z,1,.12),p.t<=0&&e.embers.splice(h,1)}},e.damageHero=(c,h,p)=>{if(!c.dead){if(c.id==="dante"&&(h*=.62),c.armor>0){let m=Math.min(c.armor,h*.7);c.armor-=m,h-=m}c.hp-=h,c.lastHit=0,c===u.player&&(u.ui&&u.ui.hurt(),e.shake(Fe(h/30,.1,.6)),u.audio),c.hp<=0&&(c.hp=0,u.onHeroDead&&u.onHeroDead(c,p))}},e.npcShoot=(c,h)=>{let p=h.x-c.x,m=h.z-c.z,o=Math.hypot(p,m),y={x:c.x+Math.sin(c.heading)*.7,y:1.3,z:c.z+Math.cos(c.heading)*.7},x=c.kind==="swat"?5:6,g=Fe(.62-o/70,.1,.55)*(u.player.speed>4?.7:1)*(u.player.vehicle?.8:1)*(u.player.crouch>.5?.75:1),v={x:h.x,y:1.1,z:h.z},M=Math.random()<g,b=M?0:ue(-1.8,1.8);u.fx.tracer(y,{x:v.x+b,y:v.y+(M?0:ue(-.6,.8)),z:v.z+b},16767136),u.fx.muzzle(y.x,y.y,y.z),u.audio&&u.audio.gun(c.weapon||"pistol",c.x,c.z),u.alarm(c.x,c.z,35,"shot"),M&&(h.vehicle?(h.vehicle.damage(x*1.2,"npc"),e.damageHero(h,x*.25,"bullet")):e.damageHero(h,x,"bullet"))},e}var ld=[25,80,160,260,400];function cd(i){let e={heat:0,stars:0,seenT:99,lastSeen:null,searchR:0,cooldown:0,spawnT:0,blockT:0,heli:null,roadblock:[],onFoot:[],msgT:0,bustingT:0,wasStars:0,evading:!1,visionCars:[]};u.wanted=e,u.police=e;let t=h=>{let p=0;for(let m of ld)h>=m&&p++;return p};e.addHeat=h=>{u.player.dead||(e.heat=Fe(e.heat+h,0,520))},e.clear=()=>{e.heat=0,e.stars=0,e.seenT=99,e.lastSeen=null;for(let h of n())h.ai={tx:h.x+ue(-300,300),tz:h.z+ue(-300,300),maxSpeed:18,leave:!0};for(let h of u.peds.list)(h.kind==="cop"||h.kind==="swat")&&h.alive&&(h.leave=!0)},e.report=(h,p)=>{u.player.dead||Math.hypot(h-u.player.x,p-u.player.z)<60&&(e.addHeat(22),e.lastSeen={x:u.player.x,z:u.player.z},e.seenT=0)},u.crime=(h,p,m,o,y)=>{if(!o||o<=0||u.player.dead||u.noCrime)return;let x=u.player,g=!!u.forceWitness;if(!g){let v=h==="explosion"||h==="kill"||h==="killcop"?45:26;for(let M of u.peds.list){if(!M.alive||M.hostile&&M.kind==="gang"||M.state==="dead"||M===y)continue;let b=Math.hypot(M.x-p,M.z-m);if(M.kind==="cop"||M.kind==="swat"?b<90&&(g=!0):b<v&&u.combat.los(M.x,M.z,p,m)&&(g=!0,(M.state==="walk"||M.state==="idle")&&M.flee(p,m,8)),g)break}if(!g){for(let M of u.cars.list)if(M.alive&&M.T.police&&M.mode!=="wreck"&&Math.hypot(M.x-p,M.z-m)<90){g=!0;break}}}h==="carshot"&&y&&y.driver==="player"||g&&(e.addHeat(o),e.lastSeen={x:x.x,z:x.z},e.seenT=0)};function n(){return u.cars.list.filter(h=>h.alive&&h.T.police&&h.mode!=="traffic"&&h.mode!=="parked"||h.alive&&h.T.police&&h.chasing)}let s=[];function r(h){for(let m of s)if(m.type===h&&(!m.alive||m.poolFree))return m;let p=new is(h,void 0,i);return p.alive=!1,u.cars.list.push(p),s.push(p),p}function a(h){for(let m of u.peds.list)if(m.kind===h&&!m.alive)return m;let p=new Ys(h,i);return u.peds.list.push(p),p}function l(h,p){let m=u.player;for(let o=0;o<30;o++){let y=ue(0,6.28),x=ue(h,p),g=m.x+Math.sin(y)*x,v=m.z+Math.cos(y)*x;if(Math.abs(g)>590||Math.abs(v)>590)continue;let M=Mt(g),b=Mt(v),E=Math.random()<.5,w=E?g:Me(M)+(Math.random()<.5?-3:3),_=E?Me(b)+(Math.random()<.5?-3:3):v,S=E?Math.random()<.5?Math.PI/2:-Math.PI/2:Math.random()<.5?0:Math.PI,R=u.cam,P=w-m.x,F=_-m.z,O=new V;if(R.getWorldDirection(O),!((P*O.x+F*O.z)/Math.hypot(P,F)>.85&&x<150))return{x:w,z:_,h:S}}return null}e.spawnCar=(h,p=130,m=190)=>{let o=l(p,m);if(!o)return null;let y=r(h);return y.place(o.x,o.z,o.h,"free"),y.poolFree=!1,y.driver="ai",y.chasing=!0,y.keep=!0,y.ai={maxSpeed:99,stopDist:0},y.fwd=0,y.paintMesh.material=y.paintMesh.material,y.root.visible=!0,y.hitTraffic=!1,y};function d(){let h=new Nt,p=new gt({color:1316892}),m=new Oe(new ht(2,1.8,5).translate(0,0,0),p);h.add(m);let o=new Oe(new ht(.4,.5,5).translate(0,.4,-4.5),p);h.add(o);let y=new Oe(new ht(1.8,1,1.6).translate(0,.2,2),new gt({color:2241348}));h.add(y);let x=new Nt;x.position.y=1.2;let g=new Oe(new ht(11,.06,.35),p),v=g.clone();v.rotation.y=Math.PI/2,x.add(g,v),h.add(x);let M=new Oe(new ht(.06,1.6,.3).translate(.3,.4,-6.9),p);h.add(M),h.rotor=x,h.tr=M;let b=new Oe(new ht(.3,.2,.3),new pt({color:16719904}));b.position.set(0,1,-1),h.add(b),h.strobe=b;let E=new Zi(16777198,0,160,.28,.6,1);E.position.set(0,-.8,2),u.mobile||(h.add(E),h.add(E.target)),h.sl=E,h.visible=!1,i.add(h);let w=new Oe(new Lr(6,24).rotateX(-Math.PI/2),new pt({color:16777184,transparent:!0,opacity:.22,blending:En,depthWrite:!1}));w.visible=!1,i.add(w),h.disc=w;let _=null;return h}e.heliObj=null;function f(h){let p=e.stars>=4,m=e.heliObj;if(p&&!m&&(m=e.heliObj=d(),m.visible=!0,m.pos={x:u.player.x+ue(-150,150),y:60,z:u.player.z-200},m.ang=0,m.fireT=2),!m)return;if(!p&&(m.pos.y+=h*8,m.pos.x+=h*25,m.pos.y>160||Math.hypot(m.pos.x-u.player.x,m.pos.z-u.player.z)>500)){i.remove(m),i.remove(m.disc),e.heliObj=null,m.sl.intensity=0;return}let o=u.player,y=e.lastSeen||{x:o.x,z:o.z};m.ang+=h*.35;let x=y.x+Math.cos(m.ang)*32,g=y.z+Math.sin(m.ang)*32,v=p?42:m.pos.y,M=x-m.pos.x,b=g-m.pos.z,E=Math.hypot(M,b),w=Math.min(E,30)*1.4;p&&(m.pos.x+=M/(E||1)*w*h,m.pos.z+=b/(E||1)*w*h,m.pos.y=je(m.pos.y,v,h*.5)),m.position.set(m.pos.x,m.pos.y,m.pos.z);let _=Math.atan2(y.x-m.pos.x,y.z-m.pos.z);m.rotation.y+=en(m.rotation.y,_)*Math.min(1,h*2),m.rotor.rotation.y+=h*40,m.rotation.z=je(m.rotation.z,Fe(M*.01,-.2,.2),h*2),m.rotation.x=.12,m.strobe.visible=Math.floor(u.clockT*2)%2===0;let S=u.U.uNight.value,R=p&&(S>.2||u.sky.w.dark>.4||!0),P=new V(o.x,0,o.z);m.sl.target.position.copy(P).sub(m.position).applyQuaternion(m.quaternion.clone().invert()),m.sl.intensity=R?je(60,400,S):0,m.sl.angle=.22,m.disc.visible=R,m.disc.position.set(o.x,.12,o.z),m.disc.material.opacity=.12+.25*S,o.vehicle?m.disc.scale.setScalar(1.4):m.disc.scale.setScalar(1);let F=Math.hypot(m.pos.x-o.x,m.pos.z-o.z)<85;if(F&&p&&!o.dead&&(e.seenT=0,e.lastSeen={x:o.x,z:o.z}),e.stars>=5&&F&&!o.dead&&(m.fireT-=h,m.fireT<=0)){m.fireT=.22;let O={x:m.pos.x,y:m.pos.y-1,z:m.pos.z},J=Math.random()<.18;u.fx.tracer(O,{x:o.x+(J?0:ue(-3,3)),y:1,z:o.z+(J?0:ue(-3,3))},16767136),u.audio&&u.audio.gun("smg",m.pos.x,m.pos.z),J&&(o.vehicle?o.vehicle.damage(5,"npc"):u.combat.damageHero(o,5,"bullet"))}}function c(){let h=u.player,p=h.vehicle;if(!p)return;let m={x:Math.sin(p.heading),z:Math.cos(p.heading)},o=h.x+m.x*170,y=h.z+m.z*170,x,g;if(Math.abs(m.x)>Math.abs(m.z)?(y=Me(Mt(h.z)),o=h.x+Math.sign(m.x)*170,o=Me(Mt(o))+Math.sign(m.x)*-25,x=0,g={x:0,z:1}):(o=Me(Mt(h.x)),y=h.z+Math.sign(m.z)*170,y=Me(Mt(y))+Math.sign(m.z)*-25,x=Math.PI/2,g={x:1,z:0}),!(Math.abs(o)>580||Math.abs(y)>580)){e.clearBlock();for(let v=-1;v<=1;v+=2){let M=r("police");M.place(o+g.x*v*3.6,y+g.z*v*3.6,x+(v>0?.15:-.15),"parked"),M.chasing=!1,M.keep=!0,M.poolFree=!1,M.driver=null,M.ai=null,e.roadblock.push(M)}for(let v=0;v<2;v++){let M=a("cop");M.spawn(o+g.x*(v?-1:1)*7.5+m.x*-3,y+g.z*(v?-1:1)*7.5+m.z*-3,0,{state:"chase"}),e.roadblock.push(M)}e.blockT=45}}return e.clearBlock=()=>{for(let h of e.roadblock)h instanceof is?(h.keep=!1,h.poolFree=!0,h.alive=!1,h.root.visible=!1):h.despawn();e.roadblock.length=0},e.bust=()=>{u.onBusted&&u.onBusted()},e.initPatrols=(h=2)=>{for(let p=0;p<h;p++){let m=Qn(1,11),o=Qn(1,11),y=xt([[1,0],[-1,0],[0,1],[0,-1]]),x=u.cars.spawnTrafficAt(m,o,y[0],y[1],"police");x.patrol=!0}},e.update=h=>{let p=u.player;e.msgT-=h;let m=!1;e.visionCars.length=0;for(let o of u.cars.list){if(!o.alive||!o.T.police||o.wreck)continue;let y=Math.hypot(o.x-p.x,o.z-p.z);if(!(y>70)&&(e.visionCars.push(o),e.stars>0||o.patrol)){let x=Math.abs(en(o.heading,Math.atan2(p.x-o.x,p.z-o.z)));y<58&&x<1.3&&u.combat.los(o.x,o.z,p.x,p.z)&&(m=!0)}}for(let o of u.peds.list){if(!o.alive||o.kind!=="cop"&&o.kind!=="swat"||o.state==="dead")continue;Math.hypot(o.x-p.x,o.z-p.z)<50&&u.combat.los(o.x,o.z,p.x,p.z)&&(m=!0)}if(m&&e.stars>0?(e.seenT=0,e.lastSeen={x:p.x,z:p.z}):e.seenT+=h,e.stars=t(e.heat),e.stars>e.wasStars&&(e.msgT=3,u.ui&&u.ui.toast("WANTED LEVEL "+"\u2605".repeat(e.stars))),e.evading=e.stars>0&&e.seenT>4,e.stars>0&&e.seenT>10?(e.heat-=h*(10+e.stars*4),e.heat<0&&(e.heat=0),e.heat<ld[0]*.6&&(e.heat=0)):e.stars===0&&e.heat>0&&(e.heat=Math.max(0,e.heat-h*3)),e.searchR=e.lastSeen?Fe(25+e.seenT*5,25,90):0,e.wasStars>0&&e.stars===0&&(u.ui&&u.ui.toast("Wanted level lost",2.5),e.clear(),e.lastSeen=null,u.onWantedLost&&u.onWantedLost()),e.wasStars=e.stars,e.stars>0)for(let o of u.cars.list)o.alive&&o.T.police&&o.patrol&&o.mode==="traffic"&&o.dist2<25600&&(o.mode="free",o.patrol=!1,o.chasing=!0,o.keep=!0,o.driver="ai",o.ai={maxSpeed:99,stopDist:0});if(e.stars>0){e.spawnT-=h;let o=[0,2,3,4,5,6][e.stars],y=[0,0,0,1,2,2][e.stars];if(e.spawnT<=0){e.spawnT=3.5;let x=u.cars.list.filter(v=>v.alive&&v.T.police&&v.chasing&&v.type==="police"&&v.mode!=="wreck"),g=u.cars.list.filter(v=>v.alive&&v.type==="swat"&&v.chasing&&v.mode!=="wreck");x.length<o?e.spawnCar("police"):g.length<y&&e.spawnCar("swat",150,210)}e.stars>=4&&e.blockT<=0&&p.vehicle&&Math.abs(p.vehicle.fwd)>12&&e.stars>=5&&c()}e.blockT-=h,e.blockT<=0&&e.roadblock.length&&e.stars<5&&e.clearBlock();for(let o of u.cars.list){if(!o.alive||!o.chasing||o.mode==="wreck"||o.driver==="player")continue;let y=e.seenT<6||!e.lastSeen?{x:p.x,z:p.z}:e.lastSeen,x=Math.hypot(o.x-p.x,o.z-p.z);if(e.stars===0){(!o.ai||!o.ai.leave)&&(o.ai={tx:o.x+ue(-400,400),tz:o.z+ue(-400,400),maxSpeed:18,leave:!0}),x>150&&(o.chasing=!1,o.keep=!1,o.alive=!1,o.root.visible=!1,o.poolFree=!0);continue}if(x>330){let g=l(120,180);g&&(o.place(g.x,g.z,g.h,"free"),o.driver="ai",o.chasing=!0,o.keep=!0);continue}if(o.ai={tx:y.x,tz:y.z,maxSpeed:99,stopDist:0,direct:x<55&&u.combat.los(o.x,o.z,p.x,p.z)},!p.vehicle&&x<20&&Math.abs(o.fwd)<9){if(o.ai.stopDist=8,o.ai.maxSpeed=8,o.ai.tx=p.x,o.ai.tz=p.z,Math.abs(o.fwd)<3&&!o.released){o.released=!0;let g=o.type==="swat"?3:2;for(let v=0;v<g;v++){let M=o.type==="swat"?"swat":"cop",b=a(M);if(u.peds.list.filter(E=>E.alive&&(E.kind==="cop"||E.kind==="swat")).length>=10)break;b.spawn(o.x+Math.cos(o.heading)*(2+v)*1.2,o.z-Math.sin(o.heading)*(2+v)*1.2,0,{state:"chase"}),b.leave=!1}}}else x>30&&(o.released=!1);e.stars>=3&&x<35&&o.type==="police"&&u.combat.los(o.x,o.z,p.x,p.z)&&(o.shootT=(o.shootT||ue(1,3))-h,o.shootT<=0&&(o.shootT=ue(1.2,2.4),u.combat.npcShoot({x:o.x,z:o.z,heading:o.heading,kind:"cop",weapon:"pistol"},p)))}for(let o of u.peds.list)!o.alive||o.kind!=="cop"&&o.kind!=="swat"||(e.stars===0&&o.state!=="dead"?(o.leaveT=(o.leaveT||0)+h,o.state="walk",o.hostile=!1,o.leaveT>12&&(o.despawn(),o.leaveT=0,o.hostile=!0)):(o.hostile=!0,o.leaveT=0,o.state!=="dead"&&o.state!=="down"&&o.state!=="chase"&&(o.state="chase")));f(h)},e}function hd(i){let e=u.input={moveX:0,moveY:0,lookX:0,lookY:0,fire:!1,firePressed:!1,aim:!1,jump:!1,sprint:!1,crouch:!1,hb:!1,horn:!1,interact:!1,reload:!1,nextW:!1,prevW:!1,ability:!1,roll:!1,cam:!1,radio:!1,touch:!1,keys:{},pad:null,slow:!1,phone:!1,map:!1,pause:!1,wheelW:!1,wheelC:!1},t=e.keys;return addEventListener("keydown",n=>{if(!(u.menuOpen&&n.code!=="Escape"&&n.code!=="KeyP")&&!n.repeat){if(t[n.code]=!0,n.code==="KeyF"&&(e.interact=!0),n.code==="KeyR"&&(e.reload=!0),n.code==="KeyQ"&&(e.roll=!0),n.code==="KeyG"&&(e.ability=!0),n.code==="KeyV"&&(e.cam=!0),n.code==="KeyE"&&(e.radio=!0),n.code==="KeyX"&&(e.slow=!0),n.code==="KeyT"&&(e.phone=!0),n.code==="KeyM"&&(e.map=!0),(n.code==="KeyP"||n.code==="Escape")&&(e.pause=!0),n.code==="Tab"&&(n.preventDefault(),e.wheelW=!0),(n.code==="AltLeft"||n.code==="KeyZ")&&(n.preventDefault(),e.wheelC=!0),n.code.startsWith("Digit")){let s=parseInt(n.code.slice(5))-1;s>=0&&s<Zs.length&&(e.selectW=Zs[s])}n.code==="Space"&&n.preventDefault()}}),addEventListener("keyup",n=>{t[n.code]=!1}),i.addEventListener("mousedown",n=>{u.menuOpen||(!document.pointerLockElement&&!e.touch&&i.requestPointerLock&&i.requestPointerLock(),n.button===0&&(e.fire=!0,e.firePressed=!0),n.button===2&&(e.aim=!0))}),addEventListener("mouseup",n=>{n.button===0&&(e.fire=!1),n.button===2&&(e.aim=!1)}),addEventListener("mousemove",n=>{document.pointerLockElement&&(e.lookX+=n.movementX,e.lookY+=n.movementY)}),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("wheel",n=>{u.menuOpen||(n.deltaY>0?e.nextW=!0:e.prevW=!0)}),e.pollKeys=()=>{if(e.touch&&e.touchActive)return;let n=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),s=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?1:0);if(n||s){e.moveX=n,e.moveY=s;let r=Math.hypot(n,s);e.moveX/=r,e.moveY/=r}else e.touchActive||(e.moveX=0,e.moveY=0);e.sprint=!!(t.ShiftLeft||t.ShiftRight)||e.sprintT,e.crouch=!!t.KeyC||e.crouchT,e.jump=!!t.Space||e.jumpT,e.hb=!!t.Space||e.hbT,e.horn=!!t.KeyH||e.hornT},e.pollPad=()=>{let n=navigator.getGamepads&&navigator.getGamepads()||[],s=null;for(let c of n)if(c&&c.connected){s=c;break}if(!s)return;let r=c=>Math.abs(c)<.15?0:c;e.padActive=!0;let a=r(s.axes[0]),l=r(s.axes[1]);(a||l)&&(e.moveX=a,e.moveY=-l),e.lookX+=r(s.axes[2])*14,e.lookY+=r(s.axes[3])*10;let d=c=>s.buttons[c]&&s.buttons[c].pressed,f=(c,h)=>{let p=d(h);p&&!e["_"+c]&&(e[c]=!0),e["_"+c]=p};e.fire=e.fire||d(7),e.aim=e.aim||d(6),e.sprint=e.sprint||d(10),e.jump=e.jump||d(0),e.hb=e.hb||d(0),f("interact",3),f("reload",2),f("nextW",5),f("prevW",4),f("pause",9),f("map",8),f("ability",1),f("roll",13),f("phone",12),e.crouch=e.crouch||d(11)},e}var mi=new V;function ud(i,e){let t={camYaw:0,camPitch:.25,camDist:4.2,camMode:0,camBlend:0,camFrom:null,idleLook:0,manualLook:0,kick:0,fov:65,shakeT:0,hold:{}};u.cam=e,u.camera=e,u.cam.kick=0,u.slowT=0,u.slowEnergy=100,u.timeScale=1;let n=0,s=1;u.slowmoPulse=(o,y)=>{n=Math.max(n,o),s=y},t.slowPulseTick=o=>n>0?(n-=o,s):1;let r=new V,a={t:0};t.switchTo=(o,y)=>{let x=u.player;if(o===x.idx&&!y||u.cutscene)return;x.vehicle&&t.exitVehicle(x,!0);let g=u.heroes[o];u.camFromPos=e.position.clone(),u.camFromQuat=e.quaternion.clone(),t.camBlend=1.1,t.camZoom=1,u.player=g,g.h.root.visible=!0,u.audio&&u.audio.ui(),x.state="idle",x.wanderT=2,x.homeX=x.x,x.homeZ=x.z,t.camYaw=g.heading+Math.PI,t.camYaw=g.heading,u.ui&&u.ui.toast("Now playing: "+g.name,1.8)},t.enterVehicle=(o,y)=>{if(o.vehicle)return;let x=y.driver;if(x&&x!=="player"){let v=u.peds.spawnCivAt(y.x+Math.cos(y.heading)*(y.T.W/2+1),y.z-Math.sin(y.heading)*(y.T.W/2+1));v&&(v.flee(o.x,o.z,10),y.T.police),u.crime(y.T.police?"hitcop":"carjack",y.x,y.z,y.T.police?80:35,null),u.audio&&u.audio.voice("scream",y.x,y.z)}else y.mode==="parked"&&!y.keepOwned&&!y.mission&&u.crime("theft",y.x,y.z,y.T.police?60:28,null);y.mode==="traffic"&&(y.mode="free",y.fwd=y.tr?y.tr.v:0),y.mode="free",y.ai=null,y.chasing=!1,y.keep=!0,y.driver="player",y.hitTraffic=!1,o.vehicle=y,o.h.root.visible=!1,u.inCar=!0,y.throttle=0,y.hb=!1,u.onEnterCar&&u.onEnterCar(y),u.audio&&u.audio.ui(),t.setHeadlight(y)},t.exitVehicle=(o,y)=>{let x=o.vehicle;if(!x||!y&&Math.abs(x.fwd)>16)return!1;let g=Math.cos(x.heading),v=-Math.sin(x.heading),M=!1;for(let b of[1,-1,2.2,-2.2]){let E={x:x.x+g*b*(x.T.W/2+.9),z:x.z+v*b*(x.T.W/2+.9)},w=E.x,_=E.z;if(Ni(E,.45),Math.hypot(E.x-w,E.z-_)<.1){o.x=E.x,o.z=E.z,M=!0;break}}return M||(o.x=x.x+g*3,o.z=x.z+v*3),o.y=0,o.vy=0,o.heading=x.heading,o.vehicle=null,x.driver=null,x.throttle=0,x.hb=!0,x.steerIn=0,o.h.root.visible=!0,u.inCar=!1,o===u.player&&t.setHeadlight(null),u.onExitCar&&u.onExitCar(x),!0},u.exitVehicleForced=(o,y)=>{let x=u.player;x.vehicle===o&&(t.exitVehicle(x,!0),x.vx=ue(-4,4),x.vz=ue(-4,4),x.vy=5,u.combat.damageHero(x,y?35:5,"blast"),x.downT=2)};let l=new Zi(16773836,0,80,.5,.6,1);u.mobile||i.add(l,l.target),t.spot=l,t.setHeadlight=o=>{t.spotCar=o};function d(o,y,x){if(a.t-=y,x>1&&o.y<.05&&a.t<=0){a.t=x>6?.28:.42;let g=u.districtNow,v=o.x<-606||g==="beach"?"sand":(g==="forest"||g==="hills"||g==="suburb")&&Math.random()<.4?"grass":"concrete";u.audio&&u.audio.step(o.x<-650?"water":v,Fe(x/6,.3,1.1))}}function f(o,y){let x=u.input,g=zt[o.cur];if(o.dead){qs(o.h,y,{speed:0,down:1}),o.h.root.position.set(o.x,0,o.z);return}if(o.lastHit=(o.lastHit===void 0?99:o.lastHit)+y,o.lastHit>7&&o.hp<100&&(o.hp=Math.min(100,o.hp+y*1.8)),o.fireT=Math.max(0,o.fireT-y),o.reload>0&&(o.reload-=y,o.reload<=0&&u.combat.finishReload(o)),o.downT>0){o.downT-=y,o.down=Math.min(1,o.down+y*5),o.x+=(o.vx||0)*y,o.z+=(o.vz||0)*y,o.vx*=.92,o.vz*=.92,Ni(o,.4),o.vy-=22*y,o.y=Math.max(0,o.y+o.vy*y),o.y===0&&(o.vy=0),c(o,y,{speed:0,down:o.down});return}else o.down=Math.max(0,o.down-y*4);let v=t.camYaw,M=Math.sin(v),b=Math.cos(v),E=-Math.cos(v),w=Math.sin(v),_=M*x.moveY+E*x.moveX,S=b*x.moveY+w*x.moveX,R=Math.min(1,Math.hypot(x.moveX,x.moveY)),P=(x.aim||x.fire||o.shootT>0)&&!g.melee||x.aim&&g.zoom;o.aimHold=!!(x.aim&&!g.melee),o.crouch=je(o.crouch,x.crouch&&o.y<.05?1:0,Math.min(1,y*10));let F=o.x<-646,O=x.sprint&&o.stamina>5&&R>.1&&!P&&o.crouch<.5?8:R>.6?5.3:3;if(o.crouch>.5&&(O=2),P&&(O=Math.min(O,3.6)),F&&(O=2.4),O>7?(o.stamina=Math.max(0,o.stamina-y*(16-o.skills.stamina*.08)),o.skills.stamina=Math.min(100,o.skills.stamina+y*.06)):o.stamina=Math.min(100,o.stamina+y*(o.stamina<5?6:14)),o.rollT>0)o.rollT-=y,o.speed=9.2,_=o.rollDir.x,S=o.rollDir.z,o.x+=_*9.2*y,o.z+=S*9.2*y;else{let N=_*O*(R>.05?1:0),j=S*O*(R>.05?1:0),G=o.y>.05?4:16;o.vx=je(o.vx||0,N,Math.min(1,y*G)),o.vz=je(o.vz||0,j,Math.min(1,y*G)),o.x+=o.vx*y,o.z+=o.vz*y,o.speed=Math.hypot(o.vx,o.vz)}x.roll&&o.rollT<=0&&o.y<.05&&o.stamina>12&&(o.rollT=.5,o.stamina-=12,o.rollDir={x:R>.1?_/Math.hypot(_,S):Math.sin(o.heading),z:R>.1?S/Math.hypot(_,S):Math.cos(o.heading)},x.roll=!1),x.roll=!1,x.jump&&o.y<.05&&o.rollT<=0&&!F&&(o.vy=7.2,x.jump=!1),o.vy-=22*y,o.y+=o.vy*y,o.y<0&&(o.y=0,o.vy=0),Ni(o,.4),lh(o);for(let N of u.cars.list)if(!(!N.alive||N.driver==="player"||N.dist2>400)&&!(Math.abs(N.y-o.y)>2))for(let j of N.circles()){let G=N.x+Math.sin(N.heading)*j[0],Y=N.z+Math.cos(N.heading)*j[0],Q=o.x-G,L=o.z-Y,W=N.rad+.4,T=Q*Q+L*L;if(T<W*W&&o.y<1.2){let U=Math.sqrt(T)||1,z=Math.hypot(N.vx,N.vz);z>5&&N.mode!=="parked"?(u.combat.damageHero(o,z*1.8,"car"),o.downT=1.4,o.vx=N.vx*.8,o.vz=N.vz*.8,o.vy=4,u.audio&&u.audio.impact(.6,o.x,o.z)):(o.x=G+Q/U*W,o.z=Y+L/U*W)}}if(P||o.aimHold)o.heading+=en(o.heading,v)*Math.min(1,y*14);else if(o.speed>.6){let N=Math.atan2(o.vx,o.vz);o.heading+=en(o.heading,N)*Math.min(1,y*10)}if(x.selectW&&(t.setWeapon(o,x.selectW),x.selectW=null),x.nextW&&(t.cycleWeapon(o,1),x.nextW=!1),x.prevW&&(t.cycleWeapon(o,-1),x.prevW=!1),x.reload&&(u.combat.startReload(o),x.reload=!1),g.melee?((x.fire||x.firePressed)&&o.rollT<=0&&u.combat.melee(o),u.combat.meleeTick(o,y)):(o.meleeT=-1,o.weapons[o.cur]||(o.weapons[o.cur]={mag:0,res:0}),o.cur!=="grenade"&&o.cur,x.fire&&(g.auto||x.firePressed)&&u.combat.canFire(o)&&o.rollT<=0&&(u.combat.shoot(o,e)?o.shootT=.5:u.combat.canFire(o)&&o.weapons[o.cur].mag<=0&&o.weapons[o.cur].res<=0&&x.firePressed&&u.ui.toast("Out of ammo",1))),o.shootT=Math.max(0,(o.shootT||0)-y),x.firePressed=!1,x.interact){x.interact=!1;let N=u.cars.nearestEnterable(o.x,o.z,3.8);N&&o.y<.5?t.enterVehicle(o,N):u.onInteract&&u.onInteract(o)}d(o,y,o.speed),u.combat.pickAssist(o,e);let J=(u.world,0);c(o,y,{speed:o.speed*(o.rollT>0?.8:1),aim:P||o.aimHold||!1,pitch:t.camPitch*-.4+0,melee:o.meleeT,bat:o.cur==="bat",crouch:o.crouch,hold:!g.melee&&!P,down:(o.rollT>0,0),roll:o.rollT}),o.rollT>0&&(o.h.body.rotation.x=(1-o.rollT/.5)*Math.PI*2,o.h.body.position.y=.5)}function c(o,y,x){let g=o.x<-646?-.9:0;o.h.root.position.set(o.x,o.y+g,o.z),o.h.root.rotation.y=o.heading,o.h.setWeapon(o.cur);let v=Object.assign({melee:-1},x);o.x<-646&&(v.speed=2),qs(o.h,y,v)}function h(o,y){let x=u.input,g=o.vehicle;if(!g||!g.alive){o.vehicle=null;return}g.driver="player",g.steerIn=Fe(x.moveX,-1,1);let v=x.moveY;if(Math.abs(g.fwd)<.8||g.fwd>0,g.throttle=v,g.hb=!!x.hb,v<0&&g.fwd>2&&(g.throttle=v),u.cars.tailB,g.tailMesh.material=v<0&&g.fwd>1||g.hb?u.cars.tailB:g.tailMesh.material===u.cars.tailB&&u.cars.tailMat0||g.tailMesh.material,x.horn?(g.hornT=(g.hornT||0)-y,g.hornT<=0&&(g.hornT=.5,u.audio&&u.audio.horn(g.x,g.z,g.type==="bus"?.6:g.type==="motorcycle"?1.5:1),u.alarm(g.x,g.z,12,"horn"))):g.hornT=0,x.interact&&(x.interact=!1,t.exitVehicle(o,!1)),x.radio){x.radio=!1;let M=u.audio.nextStation();u.ui.radioToast(M)}x.nextW&&(x.nextW=!1),x.firePressed=!1,o.x=g.x,o.z=g.z,o.y=g.y,o.heading=g.heading,o.speed=Math.abs(g.fwd),o.vx=g.vx,o.vz=g.vz}function p(o,y){if(o.dead){o.deadT-=y,qs(o.h,y,{speed:0,down:1}),o.deadT<=0&&(o.dead=!1,o.hp=100,o.x=u.hospital.x,o.z=u.hospital.z,o.homeX=o.x,o.homeZ=o.z);return}o.fireT=Math.max(0,o.fireT-y),o.wanderT-=y;let x=0;if(o.state==="idle")o.wanderT<=0&&(o.state="walk",o.wanderT=ue(3,8),o.tx=o.homeX+ue(-25,25),o.tz=o.homeZ+ue(-25,25));else{let v=o.tx-o.x,M=o.tz-o.z;Math.hypot(v,M)<1.2||o.wanderT<=0?(o.state="idle",o.wanderT=ue(3,9)):(x=1.8,o.heading+=en(o.heading,Math.atan2(v,M))*Math.min(1,y*6),o.x+=Math.sin(o.heading)*x*y,o.z+=Math.cos(o.heading)*x*y)}Ni(o,.4),o.speed=x,o.hp=Math.min(100,o.hp+y*2),o.hp<=0&&(o.dead=!0,o.deadT=12);let g=Math.hypot(o.x-u.player.x,o.z-u.player.z);o.h.root.visible=g<200,c(o,y,{speed:x,hold:!0,melee:-1})}t.cycleWeapon=(o,y)=>{let x=Zs.filter(v=>o.weapons[v]&&!(zt[v].locked&&!u.unlock.rpg&&v==="rpg")),g=x.indexOf(o.cur);g=(g+y+x.length)%x.length,t.setWeapon(o,x[g])},t.setWeapon=(o,y)=>{!o.weapons[y]||o.cur===y||(o.cur=y,o.reload=0,o.fireT=.2,o.h.setWeapon(y),u.audio&&u.audio.ui())};function m(o){let y=u.input,x=u.player,g=x.vehicle,v=u.settings.sens||1,M=y.lookX,b=y.lookY,E=u.settings.invertY?-1:1,_=!g&&y.aim&&zt[x.cur].zoom?.35:1;if(Math.abs(M)+Math.abs(b)>.01&&(t.camYaw-=M*.0032*v*_,t.camPitch=Fe(t.camPitch+b*.0028*v*E*_,-.55,1.15),t.manualLook=2.2),y.lookX=0,y.lookY=0,t.manualLook-=o,u.cutscene){let Q=u.cutscene;Q.t+=o;let L=Fe(Q.t/Q.dur,0,1),W=L*L*(3-2*L);e.position.set(je(Q.p0.x,Q.p1.x,W),je(Q.p0.y,Q.p1.y,W),je(Q.p0.z,Q.p1.z,W)),e.lookAt(je(Q.l0.x,Q.l1.x,W),je(Q.l0.y,Q.l1.y,W),je(Q.l0.z,Q.l1.z,W)),e.fov=je(e.fov,55,o*3),e.updateProjectionMatrix(),u.camYaw=t.camYaw;return}let S,R=new V,P=65,F,O=Math.min(1,o*7),J=u.cam.kick||0;if(u.cam.kick*=1-O,t.camPitch-=J*O*1,g){let Q=Math.abs(g.fwd),L=Math.hypot(g.vx,g.vz)>2?Math.atan2(g.vx,g.vz):g.heading,W=g.fwd<-2?g.heading+Math.PI*0:g.heading*.75+L*.25;if(t.manualLook<=0&&(t.camYaw+=en(t.camYaw,g.fwd<-3?g.heading:W)*Math.min(1,o*3.2),t.camPitch=je(t.camPitch,.2,Math.min(1,o*2))),F=g.type==="bus"?15:g.type==="motorcycle"?6:9.5+Q*.03,P=62+Math.min(18,Q*.32)+(u.timeScale<1?6:0),S=new V(g.x,g.y+g.T.H+1,g.z),t.camMode===1){e.position.set(g.x+Math.sin(g.heading)*.9,g.y+g.T.H+.7,g.z+Math.cos(g.heading)*.9),e.rotation.order="YXZ",e.rotation.y=g.heading+Math.PI,e.rotation.x=-.05+t.camPitch*0,e.fov=je(e.fov,P+8,o*5),e.updateProjectionMatrix(),u.camYaw=g.heading,x.h.root.visible=!1;return}}else{let Q=y.aim&&zt[x.cur].zoom;F=(y.aim||y.fire)&&!zt[x.cur].melee?2.8:4.4,P=Q?24:(y.aim?55:65)+(x.speed>7?5:0);let L=(y.aim||y.fire)&&!zt[x.cur].melee?.75:.55,W=-Math.cos(t.camYaw),T=Math.sin(t.camYaw);if(S=new V(x.x+W*L*-1*-1*0,x.y+1.55-x.crouch*.4,x.z),S.x+=W*L,S.z+=T*L,t.camMode===1){e.position.set(x.x,x.y+1.62-x.crouch*.4,x.z),e.rotation.order="YXZ",e.rotation.y=t.camYaw+Math.PI,e.rotation.x=-t.camPitch,e.fov=je(e.fov,Q?24:70,o*8),e.updateProjectionMatrix(),u.camYaw=t.camYaw,x.h.root.visible=!1;return}x.h.root.visible=!0}t.camBlend>0&&(t.camBlend-=o,F*=1+1.2*Math.sin(Fe(t.camBlend/1.1,0,1)*Math.PI));let N=Math.cos(t.camPitch),j=Math.sin(t.camPitch);mi.set(N*Math.sin(t.camYaw),-j,N*Math.cos(t.camYaw));let G=F;for(let Q=.4;Q<=F;Q+=.35){let L=S.x-mi.x*Q,W=S.y-mi.y*Q,T=S.z-mi.z*Q,U=W<.35;if(!U){for(let z of u.world.near(L,T))if(L>z.x0-.2&&L<z.x1+.2&&T>z.z0-.2&&T<z.z1+.2&&W<z.h){U=!0;break}}if(U){G=Math.max(.8,Q-.4);break}}if(t.camDist=G<t.camDist?je(t.camDist,G,Math.min(1,o*20)):je(t.camDist,G,Math.min(1,o*2.2)),R.copy(S).addScaledVector(mi,-t.camDist),R.y=Math.max(R.y,.4),u.camFromPos&&t.camBlend>0){let Q=es(0,1,1-t.camBlend/1.1);R.lerpVectors(u.camFromPos,R,Q)}let Y=u.combat.shakeAmt;Y>.01&&(R.x+=ue(-Y,Y)*.15,R.y+=ue(-Y,Y)*.15,R.z+=ue(-Y,Y)*.15),e.position.copy(R),e.lookAt(S.x+mi.x*10*0,S.y,S.z),g||e.lookAt(S.x+mi.x*20,S.y+mi.y*20,S.z+mi.z*20),e.fov=je(e.fov,P,Math.min(1,o*6)),e.updateProjectionMatrix(),u.camYaw=t.camYaw}return t.update=(o,y)=>{let x=u.input;x.pollKeys(),x.pollPad();let g=u.player;x.cam&&(x.cam=!1,t.camMode=1-t.camMode,t.camMode===0&&(g.h.root.visible=!g.vehicle)),x.slow&&(x.slow=!1,t.toggleSlow()),x.ability&&(x.ability=!1,t.useAbility()),u.slowT>0?(u.slowEnergy-=y*14,u.slowEnergy<=0&&(u.slowEnergy=0,t.toggleSlow(!0))):u.slowEnergy=Math.min(100,u.slowEnergy+y*5),g.abilityCd=Math.max(0,g.abilityCd-o),u.hackT=Math.max(0,(u.hackT||0)-o);for(let b of u.heroes)b===g?b.vehicle?h(b,o):f(b,o):b.vehicle||p(b,o);let v=g.vehicle,M=u.U.uNight.value;if(t.spotCar&&v===t.spotCar&&(M>.15||u.sky.w.dark>.5)){t.spot.intensity=je(t.spot.intensity,180,.2);let b={x:Math.sin(v.heading),z:Math.cos(v.heading)};t.spot.position.set(v.x+b.x*1.5,v.y+.9,v.z+b.z*1.5),t.spot.target.position.set(v.x+b.x*25,0,v.z+b.z*25)}else t.spot.intensity=je(t.spot.intensity,0,.3);u.districtNow=u.districtFn(g.x,g.z),u.lastStepPlayer=g},t.updateCam=o=>m(o),t.toggleSlow=o=>{let y=u.player;if(u.slowT>0||o){u.slowT=0,u.timeScale=1,u.audio&&u.audio.slowmo(!1);return}if(y.id==="karim"){if(!y.vehicle){u.ui.toast("Karim: slow-mo works while driving",1.8);return}}else if(y.id==="dante"){if(y.vehicle){u.ui.toast("Dante: slow-mo works on foot",1.8);return}}else{u.ui.toast("Mara: use HACK (G)",1.6);return}if(u.slowEnergy<20){u.ui.toast("Ability recharging",1.2);return}u.slowT=1,u.timeScale=.35,u.audio&&u.audio.slowmo(!0)},t.useAbility=()=>{let o=u.player;if(o.id!=="mara"){t.toggleSlow();return}if(o.abilityCd>0){u.ui.toast("Hack recharging "+Math.ceil(o.abilityCd)+"s",1.2);return}o.abilityCd=26,u.hackT=14,u.wanted.heat=Math.max(0,u.wanted.heat-40);let y=0;for(let g of u.peds.list)g.alive&&g.kind==="civ"&&Math.hypot(g.x-o.x,g.z-o.z)<28&&g.state!=="dead"&&y++;let x=y*40;o.cash+=x,u.audio&&u.audio.cash(),u.ui.toast("HACK: traffic lights red 14s, cameras wiped"+(y?", phones +$"+x:""),3),u.onHack&&u.onHack(o)},t}function fd(i){let e={list:[],max:30,gangMax:0},t=s=>{for(let a of e.list)if(!a.alive&&a.kind===s)return a;let r=new Ys(s,i);return e.list.push(r),r};e.get=t,e.spawnCivAt=(s,r,a={})=>{let l=t("civ");return l.spawn(s,r,ue(0,6.28),a),l},e.spawnKind=(s,r,a,l={})=>{let d=t(s);return d.spawn(r,a,ue(0,6.28),l),d};let n=0;return e.update=s=>{let r=u.player;if(n-=s,n<=0){n=.25;let a=0,l=0;for(let f of e.list)f.alive&&(f.kind==="civ"?a++:f.kind==="gang"&&!f.mission&&l++);if(a<e.max){let f=Js(r.x,r.z,35,110);if(f){let c=f.x,h=f.z,p=u.cam&&u.cam.position.distanceTo({x:c,y:1,z:h}),m=e.spawnCivAt(c,h,{beach:f.beach,jogger:Math.random()<.12});m.dir=f.dir,m.heading=f.dir}}if(u.districtNow==="slums"&&l<(u.wanted.stars>0?3:6)){let f=Js(r.x,r.z,30,80);if(f&&!f.beach){let c=e.spawnKind("gang",f.x,f.z,{state:"walk"});c.dir=f.dir,c.heading=f.dir}}}for(let a of e.list)a.active&&a.update(s)},e}var Bt=i=>document.querySelector(i),Rt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.innerHTML=t),n},Ks={downtown:"#6c7078",suburb:"#5f8a48",port:"#7a7c80",beach:"#d8c590",hills:"#5a8a40",slums:"#7a6248",lake:"#2f7aa0",desert:"#cfa86a",mountain:"#7a756e",forest:"#2f5c34"};function dd(i,e,t,n){let s=[Mt(i),Mt(e)],r=[Mt(t),Mt(n)],a=[{x:i,z:e},{x:Me(s[0]),z:e}],l={x:Me(s[0]),z:Me(s[1])};a.push(l);let d={x:Me(r[0]),z:Me(s[1])};return a.push(d),a.push({x:Me(r[0]),z:Me(r[1])}),a.push({x:Me(r[0]),z:n}),a.push({x:t,z:n}),a}function pd(){let i={toasts:[],floats:[],touch:!1};u.ui=i;let e=Bt("#ui");e.innerHTML=`
  <div id="hud">
    <div id="mmwrap"><canvas id="mm" width="300" height="300"></canvas><div id="dname"></div></div>
    <div id="bars"><div class="bar hp"><i id="hpb"></i></div><div class="bar ar"><i id="arb"></i></div><div class="bar st"><i id="stb"></i></div><div id="who"></div></div>
    <div id="tr"><div id="clock"></div><div id="cash"></div><div id="stars"></div><div id="ml"></div></div>
    <div id="obj"></div>
    <div id="weapon"><div id="wicon"></div><div id="wname"></div><div id="ammo"></div><div id="abil"><i id="abb"></i><span id="abt"></span></div></div>
    <div id="cross"></div>
    <div id="sub"></div><div id="prompt"></div><div id="toast"></div><div id="radio"></div><div id="hurt"></div><div id="floats"></div><div id="flash"></div><div id="speed"></div><div id="wasted"></div><div id="banner"></div>
  </div>
  <div id="touch"></div>
  <div id="menu"></div>`;let t=Bt("#mm"),n=t.getContext("2d");i.mm=t,i.toast=(v,M=2.2)=>{let b=Bt("#toast");b.textContent=v,b.classList.add("on"),clearTimeout(i._tt),i._tt=setTimeout(()=>b.classList.remove("on"),M*1e3)},i.sub=(v,M,b=3.5)=>{let E=Bt("#sub");E.innerHTML=(v?"<b>"+v+":</b> ":"")+M,E.classList.add("on"),clearTimeout(i._st),i._st=setTimeout(()=>E.classList.remove("on"),b*1e3)},i.banner=(v,M,b=3.2,E="")=>{let w=Bt("#banner");w.className="on "+E,w.innerHTML="<h1>"+v+"</h1><p>"+(M||"")+"</p>",clearTimeout(i._bt),i._bt=setTimeout(()=>w.classList.remove("on"),b*1e3)},i.radioToast=v=>{let M=Bt("#radio"),b=v<0?null:Sl[v];M.innerHTML=b?'<b style="color:'+b.col+'">'+b.name+"</b><br><small>"+b.genre+"</small>":"<b>Radio Off</b>",M.classList.add("on"),clearTimeout(i._rt),i._rt=setTimeout(()=>M.classList.remove("on"),2500)},i.hurt=()=>{let v=Bt("#hurt");v.style.opacity=.7,setTimeout(()=>v.style.opacity=0,120)},i.flash=()=>{let v=Bt("#flash");v.style.opacity=1,setTimeout(()=>v.style.opacity=0,90)},i.prompt=v=>{let M=Bt("#prompt");v?(M.textContent=v,M.classList.add("on")):M.classList.remove("on")},i.objective=v=>{let M=Bt("#obj");v?(M.innerHTML=v,M.classList.add("on")):M.classList.remove("on")},i.floatText=(v,M)=>{let b=Rt("div","ft",v);Bt("#floats").appendChild(b),i.floats.push({e:b,x:M.x,y:M.y,z:M.z,t:1.2})};let s=new V;i.updateFloats=v=>{for(let M=i.floats.length-1;M>=0;M--){let b=i.floats[M];b.t-=v,b.y+=v*1.2,s.set(b.x,b.y,b.z).project(u.cam),s.z>1?b.e.style.display="none":(b.e.style.display="block",b.e.style.left=(s.x*.5+.5)*innerWidth+"px",b.e.style.top=(-s.y*.5+.5)*innerHeight+"px"),b.e.style.opacity=Fe(b.t,0,1),b.t<=0&&(b.e.remove(),i.floats.splice(M,1))}};let r={},a=(v,M,b="textContent")=>{r[v+b]!==M&&(r[v+b]=M,Bt("#"+v)[b]=M)};i.update=v=>{let M=u.player,b=zt[M.cur],E=M.weapons[M.cur]||{mag:0,res:0};Bt("#hpb").style.width=Fe(M.hp,0,100)+"%",Bt("#arb").style.width=Fe(M.armor,0,100)+"%",Bt("#stb").style.width=Fe(M.stamina,0,100)+"%",a("who",M.name.split(" ")[0]);let w=u.sky.hour,_=Math.floor(w),S=Math.floor((w-_)*60),R={clear:"\u2600",cloudy:"\u2601",rain:"\u{1F327}",fog:"\u{1F32B}",storm:"\u26C8"}[u.sky.weatherName];a("clock",(_%12||12)+":"+String(S).padStart(2,"0")+(_<12?" AM":" PM")+" "+(u.sky.night>.5?"\u{1F319}":R)),a("cash","$"+Math.floor(M.cash).toLocaleString());let P=u.wanted.stars,F="";for(let j=0;j<5;j++)F+='<span class="'+(j<P?u.wanted.evading&&Math.floor(u.clockT*2)%2?"dim":"on":"")+'">\u2605</span>';a("stars",F,"innerHTML"),a("dname",sh[u.districtNow]||""),a("wicon",b.icon),a("wname",b.name),a("ammo",b.melee?"":b.throw?"x"+(E.mag+E.res):E.mag+" / "+E.res+(M.reload>0?" \u27F3":"")),Bt("#abb").style.width=(M.id==="mara"?100-Math.min(100,M.abilityCd/26*100):u.slowEnergy)+"%",a("abt",M.id==="mara"?"HACK":"SLOW-MO");let O=M.vehicle;a("speed",O?Math.round(Math.abs(O.fwd)*3.6)+" km/h":"");let J=Bt("#cross"),N=u.combat.assistTarget;J.style.display=!O&&!b.melee&&u.input&&(u.input.aim||u.input.fire||u.input.touch||!0)&&u.camMode!==9?"block":"none",J.className=N&&N.hostile?"hostile":N?"assist":"",document.body.classList.toggle("incar",!!O),document.body.classList.toggle("melee",!!b.melee),i.updateFloats(v),(i._mf=(i._mf||0)+1)%3===0&&i.drawMinimap()};let l=.78;i.mmScale=l;let d=150;i.drawMinimap=()=>{let v=u.player,M=u.camYaw||0,b=Math.cos(M),E=Math.sin(M),w=(G,Y)=>{let Q=G-v.x,L=Y-v.z;return[150+(-b*Q+E*L)*l*1,150-(E*Q+b*L)*l*1]};n.clearRect(0,0,300,300),n.save(),n.beginPath(),n.arc(150,150,148,0,Math.PI*2),n.clip(),n.fillStyle="#16202a",n.fillRect(0,0,300,300);let _=Math.floor((v.x+600)/100),S=Math.floor((v.z+600)/100);for(let G=_-3;G<=_+3;G++)for(let Y=S-3;Y<=S+3;Y++){if(G<0||G>11||Y<0||Y>11)continue;let Q=Me(G),L=Me(G+1),W=Me(Y),T=Me(Y+1),U=ts(G,Y),z=[w(Q,W),w(L,W),w(L,T),w(Q,T)];n.fillStyle=Ks[U],n.globalAlpha=.55,n.beginPath(),n.moveTo(z[0][0],z[0][1]);for(let I=1;I<4;I++)n.lineTo(z[I][0],z[I][1]);n.fill(),U==="slums"&&(n.fillStyle="rgba(200,40,40,0.25)",n.fill()),n.globalAlpha=1}n.strokeStyle="#3a3f4c",n.lineCap="butt";for(let G=0;G<13;G++){let Y=Me(G),Q=yt(G)*2*l;n.lineWidth=Q;let L=w(Y,v.z-250),W=w(Y,v.z+250);n.beginPath(),n.moveTo(L[0],L[1]),n.lineTo(W[0],W[1]),n.stroke(),L=w(v.x-250,Y),W=w(v.x+250,Y),n.beginPath(),n.moveTo(L[0],L[1]),n.lineTo(W[0],W[1]),n.stroke()}if(u.waypoint){let G=dd(v.x,v.z,u.waypoint.x,u.waypoint.z);n.strokeStyle="#ff4fd8",n.lineWidth=3,n.beginPath(),G.forEach((Y,Q)=>{let L=w(Y.x,Y.z);Q?n.lineTo(L[0],L[1]):n.moveTo(L[0],L[1])}),n.stroke()}let R=(G,Y,Q,L=5,W)=>{let T=w(G,Y),U=T[0]-150,z=T[1]-150,I=Math.hypot(U,z);I>138&&(U*=138/I,z*=138/I,T=[150+U,150+z],L*=.8),n.fillStyle=Q,n.beginPath(),W?n.rect(T[0]-L,T[1]-L,L*2,L*2):n.arc(T[0],T[1],L,0,Math.PI*2),n.fill(),n.strokeStyle="#000",n.lineWidth=1.2,n.stroke()};for(let G of u.world.markers)Math.hypot(G.x-v.x,G.z-v.z)<260&&R(G.x,G.z,"#"+G.poi.mk.toString(16).padStart(6,"0"),4.5,!0);if(u.mission&&u.mission.blips)for(let G of u.mission.blips())R(G.x,G.z,G.col||"#ffe03a",6);if(u.events)for(let G of u.events.blips())R(G.x,G.z,G.col,5.5);for(let G of u.heroes)G!==v&&R(G.x,G.z,G.color,4);u.waypoint&&R(u.waypoint.x,u.waypoint.z,"#ff4fd8",6);let P=Math.floor(u.clockT*4)%2,F=u.wanted;if(F.stars>0){if(F.lastSeen){let G=w(F.lastSeen.x,F.lastSeen.z);n.fillStyle="rgba(255,40,40,0.16)",n.strokeStyle="rgba(255,60,60,0.7)",n.lineWidth=2,n.beginPath(),n.arc(G[0],G[1],F.searchR*l,0,Math.PI*2),n.fill(),n.stroke()}for(let G of F.visionCars){if(!G.alive||G.wreck)continue;let Y=w(G.x,G.z),Q=Math.atan2(Math.sin(G.heading-M+0),Math.cos(G.heading-M));n.fillStyle="rgba(255,200,60,0.18)",n.beginPath(),n.moveTo(Y[0],Y[1]);let L=-(G.heading-M)-Math.PI/2;n.arc(Y[0],Y[1],58*l,L-1.3,L+1.3),n.closePath(),n.fill()}}for(let G of u.cars.list)G.alive&&G.T.police&&!G.wreck&&Math.hypot(G.x-v.x,G.z-v.z)<260&&R(G.x,G.z,P?"#ff3030":"#3070ff",5);for(let G of u.peds.list)G.alive&&(G.kind==="cop"||G.kind==="swat")&&G.state!=="dead"&&Math.hypot(G.x-v.x,G.z-v.z)<200&&R(G.x,G.z,P?"#ff3030":"#3070ff",3.5);n.fillStyle="#fff",n.strokeStyle="#000",n.lineWidth=2;let O=v.heading-M;n.save(),n.translate(150,150),n.rotate(O),n.beginPath(),n.moveTo(0,-9),n.lineTo(7,8),n.lineTo(0,4),n.lineTo(-7,8),n.closePath(),n.fill(),n.stroke(),n.restore(),n.restore(),n.strokeStyle="rgba(255,255,255,0.7)",n.lineWidth=4,n.beginPath(),n.arc(150,150,148,0,Math.PI*2),n.stroke();let J=[150+Math.sin(-M)*-1*0+-E*0,0];n.fillStyle="#ff5050",n.font="bold 22px sans-serif";let N=w(v.x,v.z-1e3),j=Math.hypot(N[0]-150,N[1]-150);n.fillText("N",150+(N[0]-150)/j*128-7,150+(N[1]-150)/j*128+8)};let f=Bt("#menu");i.closeMenu=()=>{f.className="",f.innerHTML="",u.menuOpen=!1,i.menuName=null},i.openMenu=(v,M,b="")=>{f.className="on "+b,f.innerHTML=M,u.menuOpen=!0,i.menuName=v},i.btn=(v,M,b="")=>{let E=Rt("button","mb "+b,v);return E.onclick=w=>{u.audio&&u.audio.ui(),M(w)},E},i.panel=(v,M,b,E="")=>{i.openMenu(v,'<div class="panel"><h2>'+M+'</h2><div class="pb"></div></div>',E);let w=f.querySelector(".pb");for(let _ of b)w.appendChild(_);return w},i.startMenu=(v,M,b)=>{let E=[];E.push(Rt("p","tag","An original open-world crime sandbox. Three heroes. One city.")),E.push(i.btn("NEW GAME",M)),v&&E.push(i.btn("CONTINUE",b)),E.push(i.btn("SETTINGS",()=>i.settings(()=>i.startMenu(v,M,b)))),E.push(i.btn("CONTROLS",()=>i.controls(()=>i.startMenu(v,M,b))));let w=i.panel("start",'<span class="logo">COSTA<em>VERDE</em></span>',E,"start")},i.controls=v=>{let M=Rt("div","ctl","<b>Keyboard</b> WASD move \xB7 Shift sprint \xB7 Space jump/handbrake \xB7 C crouch \xB7 Q roll \xB7 F enter/exit/interact \xB7 R reload \xB7 LMB fire \xB7 RMB aim \xB7 Tab weapon wheel \xB7 Alt/Z character wheel \xB7 G ability \xB7 X slow-mo \xB7 V camera \xB7 E radio \xB7 H horn \xB7 T phone \xB7 M map \xB7 P pause<br><b>Touch</b> left stick move/steer (up = gas, down = brake) \xB7 right side drag look \xB7 buttons on screen<br><b>Heroes</b> Karim: slow-mo driving \xB7 Dante: slow-mo aiming + tough \xB7 Mara: HACK (lights, cameras, phones)");i.panel("controls","Controls",[M,i.btn("BACK",v)])},i.settings=v=>{let M=u.settings,b=(Y,Q,L,W,T,U)=>{let z=Rt("label","row","<span>"+Y+"</span>"),I=Rt("input");return I.type="range",I.min=L,I.max=W,I.step=T,I.value=M[Q],I.oninput=()=>{M[Q]=parseFloat(I.value),u.applySettings()},z.appendChild(I),z},E=Rt("label","row","<span>Graphics</span>"),w=Rt("select");w.innerHTML='<option value="0">Low (fast)</option><option value="1">Medium</option><option value="2">High (shadows+bloom)</option>',w.value=M.quality,w.onchange=()=>{M.quality=parseInt(w.value),u.applySettings()},E.appendChild(w);let _=Rt("label","row","<span>Weather</span>"),S=Rt("select");S.innerHTML=["auto","clear","cloudy","rain","fog","storm"].map(Y=>"<option>"+Y+"</option>").join(""),S.value=u.sky.forced?u.sky.weatherName:"auto",S.onchange=()=>{S.value==="auto"?(u.sky.forced=!1,u.sky.nextChange=5):u.sky.setWeather(S.value,!0)},_.appendChild(S);let R=Rt("label","row","<span>Invert Y</span>"),P=Rt("input");P.type="checkbox",P.checked=M.invertY,P.onchange=()=>{M.invertY=P.checked},R.appendChild(P);let F=Rt("label","row","<span>Aim assist</span>"),O=Rt("input");O.type="checkbox",O.checked=M.aimAssist,O.onchange=()=>{M.aimAssist=O.checked},F.appendChild(O);let J=Rt("label","row","<span>Sound off (smoother, restart)</span>"),N=Rt("input");N.type="checkbox",N.checked=!!M.mute,N.onchange=()=>{M.mute=N.checked},J.appendChild(N);let j=Rt("label","row","<span>Touch controls</span>"),G=Rt("input");G.type="checkbox",G.checked=i.touch,G.onchange=()=>{i.setTouch(G.checked)},j.appendChild(G),i.panel("settings","Settings",[E,b("Master volume","vol",0,1,.05),b("Music / radio","musicVol",0,1,.05),b("Look sensitivity","sens",.3,2.5,.05),_,R,F,J,j,i.btn("BACK",()=>{u.saveSettings(),v()})])},i.pause=()=>{u.paused=!0;let v=[i.btn("RESUME",()=>i.resume()),i.btn("MAP",()=>i.map()),i.btn("PHONE",()=>i.phone()),i.btn("STATS",()=>i.stats()),i.btn("SETTINGS",()=>i.settings(i.pause)),i.btn("SAVE GAME",()=>{u.save(),i.toast("Game saved"),i.resume()}),i.btn("EXPORT / IMPORT SAVE",()=>i.saveIO()),i.btn("QUIT TO MENU",()=>{u.save(),location.reload()})];i.panel("pause","Paused",v)},i.resume=()=>{i.closeMenu(),u.paused=!1},i.stats=()=>{let v=u.player,M=Rt("div","ctl",wl.map((b,E)=>{let w=u.heroes[E];return'<b style="color:'+b.color+'">'+b.name+"</b> \u2014 "+b.role+"<br>$"+Math.floor(w.cash)+" \xB7 HP "+Math.round(w.hp)+"<br>Driving "+Math.round(w.skills.driving)+" \xB7 Shooting "+Math.round(w.skills.shooting)+" \xB7 Stamina "+Math.round(w.skills.stamina)+"<br>"}).join("<br>")+"<br><b>Missions completed:</b> "+u.progress.done.length+" \xB7 <b>Packages:</b> "+u.progress.packages.length+"/"+u.packagesTotal+" \xB7 <b>Stunts:</b> "+(u.progress.stunts||0));i.panel("stats","Stats",[M,i.btn("BACK",i.pause)])},i.saveIO=()=>{let v=Rt("textarea");v.value=localStorage.getItem("cv_save")||"",v.rows=6;let M=[Rt("p","tag","Copy this text to back up your save. Paste a save and tap Import to restore."),v,i.btn("IMPORT",()=>{try{JSON.parse(v.value),localStorage.setItem("cv_save",v.value),i.toast("Imported. Reloading..."),setTimeout(()=>location.reload(),600)}catch{i.toast("Invalid save")}}),i.btn("BACK",i.pause)];i.panel("saveio","Export / Import",M)},i.map=()=>{u.paused=!0,i.openMenu("map",'<div class="mapw"><canvas id="fm" width="760" height="760"></canvas><div class="mapbar"><span>Tap map to set waypoint</span></div></div>',"map");let v=Bt("#fm"),M=v.getContext("2d"),b=760/1500,E=750,w=750,_=F=>(F+E)*b,S=F=>(F+w)*b,R=()=>{M.fillStyle="#1c6a8a",M.fillRect(0,0,760,760),M.fillStyle=Ks.desert,M.fillRect(_(606),S(-606),444*b,S(606)-S(-606)),M.fillStyle=Ks.mountain,M.fillRect(0,0,760,S(-606)),M.fillStyle=Ks.forest,M.fillRect(_(-690),S(606),1900*b,S(950)-S(606)),M.fillStyle=Ks.beach,M.fillRect(_(-690),S(-606),84*b,S(606)-S(-606));for(let O=0;O<12;O++)for(let J=0;J<12;J++)M.fillStyle=Ks[ts(O,J)],M.fillRect(_(Me(O)),S(Me(J)),100*b,100*b);M.strokeStyle="#2a2e38";for(let O=0;O<13;O++)M.lineWidth=yt(O)*2*b,M.beginPath(),M.moveTo(_(Me(O)),S(-600)),M.lineTo(_(Me(O)),S(600)),M.stroke(),M.beginPath(),M.moveTo(_(-600),S(Me(O))),M.lineTo(_(600),S(Me(O))),M.stroke();M.font="bold 13px sans-serif",M.fillStyle="rgba(0,0,0,0.55)",M.textAlign="center";let F=[["downtown",0,0],["hills",500,-300],["slums",500,400],["port",-350,500],["beach",-500,-150],["suburb",-120,-380],["lake",500,-500]];for(let[O,J,N]of F)M.fillText(sh[O].toUpperCase(),_(J),S(N));if(u.waypoint){let O=u.player,J=dd(O.x,O.z,u.waypoint.x,u.waypoint.z);M.strokeStyle="#ff4fd8",M.lineWidth=3,M.beginPath(),J.forEach((N,j)=>j?M.lineTo(_(N.x),S(N.z)):M.moveTo(_(N.x),S(N.z))),M.stroke()}for(let O of u.world.markers)M.fillStyle="#"+O.poi.mk.toString(16).padStart(6,"0"),M.fillRect(_(O.x)-5,S(O.z)-5,10,10),M.strokeStyle="#000",M.lineWidth=1,M.strokeRect(_(O.x)-5,S(O.z)-5,10,10),M.font="14px sans-serif",M.fillStyle="#000",M.fillText(O.poi.icon,_(O.x),S(O.z)-8);if(u.mission&&u.mission.blips)for(let O of u.mission.blips())M.fillStyle=O.col||"#ffe03a",M.beginPath(),M.arc(_(O.x),S(O.z),7,0,6.3),M.fill(),M.stroke();for(let O of u.heroes)M.fillStyle=O.color,M.beginPath(),M.arc(_(O.x),S(O.z),O===u.player?7:5,0,6.3),M.fill(),M.strokeStyle="#fff",M.lineWidth=2,M.stroke();u.waypoint&&(M.fillStyle="#ff4fd8",M.beginPath(),M.arc(_(u.waypoint.x),S(u.waypoint.z),7,0,6.3),M.fill())};R(),v.onpointerdown=F=>{let O=v.getBoundingClientRect(),J=(F.clientX-O.left)/O.width*760/b-E,N=(F.clientY-O.top)/O.height*760/b-w;u.waypoint={x:J,z:N},i.toast("Waypoint set",1.4),R()};let P=Bt(".mapbar");P.appendChild(i.btn("CLEAR WAYPOINT",()=>{u.waypoint=null,R()})),P.appendChild(i.btn("CLOSE",()=>{i.closeMenu(),u.paused=!1}))},i.shop=(v,M,b)=>{u.paused=!1,u.shopOpen=!0;let E=b(),w=[];M&&w.push(Rt("p","tag",M));let _=()=>{i.shop(v,M,b)};for(let S of E){let R=i.btn(S.label+(S.price!==void 0?"  \u2014  $"+S.price:""),()=>{S.action()!==!1&&_()},S.disabled?"dis":"");S.desc&&(R.innerHTML+="<small>"+S.desc+"</small>"),S.disabled&&(R.disabled=!0),w.push(R)}w.push(Rt("p","cashline","Cash: $"+Math.floor(u.player.cash))),w.push(i.btn("LEAVE",()=>{i.closeMenu(),u.shopOpen=!1})),i.panel("shop",v,w,"shop")},i.charWheel=()=>{if(u.menuOpen)return;u.timeScale=.12;let v=wl.map((M,b)=>{let E=u.heroes[b];return i.btn('<span class="dot" style="background:'+M.color+'"></span>'+M.name+"<small>"+M.role+" \xB7 "+Math.round(E.hp)+"hp \xB7 $"+Math.floor(E.cash)+"</small>",()=>{i.closeMenu(),u.timeScale=1,u.switchTo(b)},E===u.player?"cur":"")});v.push(i.btn("CANCEL",()=>{i.closeMenu(),u.timeScale=u.slowT>0?.35:1})),i.panel("cwheel","Switch Character",v,"wheel")},i.weaponWheel=()=>{if(u.menuOpen)return;u.timeScale=.12;let v=u.player,M=[];for(let b of Zs){let E=zt[b],w=v.weapons[b];!w||E.locked&&!u.unlock.rpg&&b==="rpg"||M.push(i.btn(E.icon+" "+E.name+(E.melee?"":"<small>"+w.mag+" / "+w.res+"</small>"),()=>{i.closeMenu(),u.timeScale=u.slowT>0?.35:1,u.setWeapon(v,b)},v.cur===b?"cur":""))}M.push(i.btn("CANCEL",()=>{i.closeMenu(),u.timeScale=u.slowT>0?.35:1})),i.panel("wwheel","Weapons",M,"wheel grid")};let c=Bt("#touch"),h=()=>u.input;i.setTouch=v=>{i.touch=v,u.input.touch=v,c.style.display=v?"block":"none",document.body.classList.toggle("touchmode",v)};let p={fire:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r="1.5" fill="#fff"/></svg>',aim:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/></svg>',jump:'<svg viewBox="0 0 24 24"><path d="M5 14l7-7 7 7M5 20l7-7 7 7"/></svg>',act:'<svg viewBox="0 0 24 24"><path d="M3 15l2-6a2 2 0 012-1h10a2 2 0 012 1l2 6v4h-3v-2H6v2H3z"/><circle cx="7.5" cy="14" r="1" fill="#fff"/><circle cx="16.5" cy="14" r="1" fill="#fff"/></svg>',reload:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 11-3-6.2"/><path d="M20 3v5h-5"/></svg>',wpn:'<svg viewBox="0 0 24 24"><path d="M3 10h13l2-2h3v4h-4l-1 3h-4l-1 4H8l1-4H5a2 2 0 01-2-2z"/></svg>',sw:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14c3 0 5 2 5 5"/></svg>',spr:'<svg viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 8-12h-6z"/></svg>',roll:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0114-5"/><path d="M18 2v5h-5"/><path d="M20 12a8 8 0 01-14 5"/><path d="M6 22v-5h5"/></svg>',abil:'<svg viewBox="0 0 24 24"><path d="M12 2l2.6 6.5L21 9l-5 4.5L17.5 21 12 17.3 6.5 21 8 13.5 3 9l6.4-.5z"/></svg>',hb:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 7v6"/><circle cx="12" cy="16.5" r="1" fill="#fff"/></svg>',horn:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 4V5L7 9z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/></svg>',rad:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8l10-5"/><circle cx="16" cy="14" r="2.5"/><path d="M6 12h4M6 15h4"/></svg>',cam:'<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',ph:'<svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 19h2"/></svg>',pausebtn:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',mapb:'<svg viewBox="0 0 24 24"><path d="M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>'},m=[["fire","FIRE","fire"],["aim","AIM","aim"],["jump","JUMP","jump"],["act","F","act"],["reload","R","reload"],["wpn","\u21C4","wpn"],["sw","\u263A","sw"],["spr","\u26A1","spr"],["roll","\u21BB","roll"],["abil","X","abil"],["hb","HB","hb"],["horn","\u266A","horn"],["rad","\u{1F4FB}","rad"],["cam","\u{1F441}","cam"],["ph","\u{1F4F1}","ph"],["pause","II","pausebtn"],["mapb","\u{1F5FA}","mapb"]];for(let v of m){let M=Rt("div","tb "+v[2],p[v[2]]||p[v[0]]||v[1]),b={fire:"FIRE",aim:"AIM",jump:"JUMP"}[v[0]];b&&(M.innerHTML+="<em>"+b+"</em>"),M.dataset.k=v[0],c.appendChild(M)}let o=Rt("div","joy","<i></i>");c.appendChild(o),o.classList.add("rest"),o.style.display="block";let y={joyId:null,joyO:null,lookId:null,lookLast:null},x={fire:v=>{h().fire=v,v&&(h().firePressed=!0)},aim:v=>{v&&(h().aim=!h().aim)},jump:v=>{h().jumpT=v,v&&(h().jump=!0)},act:v=>{v&&(h().interact=!0)},reload:v=>{v&&(h().reload=!0)},wpn:v=>{v&&i.weaponWheel()},sw:v=>{v&&i.charWheel()},spr:v=>{v&&(h().sprintT=!h().sprintT)},roll:v=>{v&&(h().roll=!0)},abil:v=>{v&&(h().ability=!0)},hb:v=>{h().hbT=v},horn:v=>{h().hornT=v},rad:v=>{v&&(h().radio=!0)},cam:v=>{v&&(h().cam=!0)},ph:v=>{v&&i.phone()},pause:v=>{v&&(h().pause=!0)},mapb:v=>{v&&i.map()}};c.addEventListener("pointerdown",v=>{if(v.preventDefault(),u.menuOpen)return;h().touchActive=!0;let M=v.target.closest&&v.target.closest(".tb")||v.target,b=M.dataset&&M.dataset.k;if(b){x[b](!0),M.classList.add("dn"),M.setPointerCapture&&M.setPointerCapture(v.pointerId),M._pid=v.pointerId;return}v.clientX<innerWidth*.45&&y.joyId===null?(y.joyId=v.pointerId,y.joyO={x:v.clientX,y:v.clientY},o.classList.remove("rest"),o.style.left=v.clientX-60+"px",o.style.top=v.clientY-60+"px",o.firstChild.style.transform="translate(0,0)",c.setPointerCapture(v.pointerId)):y.lookId===null&&(y.lookId=v.pointerId,y.lookLast={x:v.clientX,y:v.clientY},c.setPointerCapture(v.pointerId))}),c.addEventListener("pointermove",v=>{if(v.pointerId===y.joyId){let M=v.clientX-y.joyO.x,b=v.clientY-y.joyO.y,E=Math.hypot(M,b),w=55;E>w&&(M*=w/E,b*=w/E),o.firstChild.style.transform="translate("+M+"px,"+b+"px)";let _=M/w,S=-b/w,R=Math.hypot(_,S);R<.15&&(_=S=0),h().moveX=_,h().moveY=S,!u.player.vehicle&&R>.96&&!h().sprintLock?h().sprintT=!0:!u.player.vehicle&&R<.8&&(h().sprintT=!1)}else v.pointerId===y.lookId&&(h().lookX+=(v.clientX-y.lookLast.x)*1.5,h().lookY+=(v.clientY-y.lookLast.y)*1.5,y.lookLast={x:v.clientX,y:v.clientY})});let g=v=>{let M=v.target.closest&&v.target.closest(".tb")||v.target,b=M.dataset&&M.dataset.k;b&&(x[b](!1),M.classList.remove("dn")),v.pointerId===y.joyId&&(y.joyId=null,o.classList.add("rest"),o.style.left="",o.style.top="",o.firstChild.style.transform="translate(0,0)",h().moveX=0,h().moveY=0,h().sprintT=!1,h().touchActive=y.lookId!==null),v.pointerId===y.lookId&&(y.lookId=null)};return c.addEventListener("pointerup",g),c.addEventListener("pointercancel",g),c.addEventListener("touchmove",v=>v.preventDefault(),{passive:!1}),i.setTouch(!1),i}var Cn=i=>{let e=ti.find(t=>t.id===i);return{...ns(e),poi:e}};function md(i){let e={ev:null,cool:50,blipList:[]};u.events=e;let t=new jt(1,1,60,20,1,!0),n=(T,U,z,I=4)=>{let X=new Oe(t,new pt({color:z,transparent:!0,opacity:.3,side:dn,depthWrite:!1,blending:En}));return X.scale.set(I,1,I),X.position.set(T,30,U),i.add(X),X},s=T=>{T&&i.remove(T)},r=()=>u.player,a=(T,U,z)=>Math.hypot(T.x-U,T.z-z),l=()=>u.ui,d=(T,U)=>{for(let z=0;z<20;z++){let I=ue(0,6.28),X=ue(T,U),D=r().x+Math.sin(I)*X,H=r().z+Math.cos(I)*X;if(!(Math.abs(D)>560||Math.abs(H)>560))return{x:D,z:H}}return{x:0,z:0}},f=(T,U,z)=>{T.cash+=U,u.audio.cash(),l().toast((z||"Reward")+"  +$"+U,2.6)},c=()=>!!r().vehicle,h=[{id:"getaway",title:"Getaway Driver",hero:"karim",start:Cn("garage"),dx:-8,dz:2,desc:"Steal a marked sports car and bring it to the garage."},{id:"bank",title:"Bank Job",hero:"mara",start:Cn("apartment"),dx:8,dz:3,desc:"Plan and pull off the bank heist.",req:"getaway"},{id:"armored",title:"Armored Run",hero:"dante",start:Cn("gun"),dx:8,dz:3,desc:"Wreck the armored truck and take the cash.",req:"bank"}];u.progress={done:[],packages:[],stunts:0,garageCar:null,props:[],stocks:{},stockPos:0,play:0};for(let T of h)T.x=T.start.x+T.dx,T.z=T.start.z+T.dz,T.ring=n(T.x,T.z,(T.id==="getaway"||T.id==="bank",16769082),2.6);let p=T=>!u.progress.done.includes(T.id)&&(!T.req||u.progress.done.includes(T.req));e.refreshRings=()=>{for(let T of h)T.ring.visible=p(T)&&!u.mission};let m=(T,U,z)=>{let I=u.mission;if(I){for(let X of I.rings||[])s(X);for(let X of I.cars||[])X.missionCar=!1;u.mission=null,l().objective(null),l().banner(T?"MISSION PASSED":"MISSION FAILED",(U||I.def.title)+(z?"<br>"+z:""),4,T?"pass":"fail"),T?(u.progress.done.push(I.def.id),u.audio.win&&u.audio.win(),u.save&&u.save()):u.audio.fail&&u.audio.fail(),u.noCrime=!1,e.refreshRings(),e.cool=40}},o=(T,U,z,I,X)=>{u.cutscene={p0:new V(...T),p1:new V(...U),l0:new V(...z),l1:new V(...I),dur:X,t:0},setTimeout(()=>{u.cutscene=null},X*1e3/Math.max(.2,u.timeScale))},y=(T,U)=>{let z=0,I=()=>{if(z>=T.length){U&&U();return}let X=T[z++];l().sub(X[0],X[1],3.2),setTimeout(I,3300)};I()},x=T=>{if((u.mission||e.ev)&&(e.ev&&w(!1,!0),u.mission))return;if(r().id!==T.hero){let z=u.heroes.findIndex(I=>I.id===T.hero);l().toast("Switch to "+u.heroes[z].name+" for this mission (Z / Alt)",3);return}let U=u.mission={def:T,stage:0,t:0,rings:[],cars:[],blips:()=>[],update:()=>{}};e.refreshRings();for(let z of h)z.ring.visible=!1;u.audio.ui(),{getaway:g,bank:v,armored:M}[T.id](U)};function g(T){let U=Cn("garage"),z=r().x,I=r().z;u.busy=!0;let X=()=>{u.busy=!1,u.cutscene=null},D=Me(5)+7*1.6,H=Me(4)+30,k=u.cars.spawn("sports",D,H,Math.PI/2,"parked",16764928);k.missionCar=!0,T.cars.push(k);let $=n(D,H,16769082,3);T.rings.push($),o([z+10,8,I+10],[D+14,10,H+14],[z,1,I],[D,1,H],5.5),y([["Vince","Karim. I need a favour. Gold Vortex sports car, parked downtown."],["Vince","Rich guy doesn't deserve it. Bring it to my garage. Don't scratch it."],["Karim","Sure. Let me see if I can find your gold car..."]],X),T.blips=()=>T.stage===0?[{x:D,z:H,col:"#ffe03a"}]:[{x:U.x,z:U.z,col:"#ffe03a"}];let se=n(U.x,U.z+0,16769082,6);se.visible=!1,T.rings.push(se),l().objective("Steal the <b>gold sports car</b> downtown"),T.update=re=>{if(T.t+=re,u.busy)return;let be=r().vehicle;T.stage===0?be===k?(T.stage=1,$.visible=!1,se.visible=!0,u.wanted.addHeat(70),l().objective("Deliver the car to the <b>Modshop Garage</b>"),l().sub("Vince","Cops are on you? Good, lose them first, then come here!",3)):k.alive||m(!1,"","The car was destroyed"):!k.alive||k.wreck?m(!1,"","The car was destroyed"):be===k&&a(k,U.x,U.z)<8&&Math.abs(k.fwd)<4&&(u.wanted.stars>0?l().prompt("Lose the cops first!"):(r().cash+=0,f(r(),2500,"Vince pays"),m(!0,"","$2500 earned")))}}function v(T){let U=Cn("bank"),z=Cn("apartment"),I=r().x,X=r().z;u.busy=!0,o([I-10,9,X+8],[U.x+30,14,U.z+25],[I,1,X],[U.x,6,U.z],6),y([["Mara","Vince gave us the vault schedule. Costa Bank, Friday night. Loud or quiet?"]],()=>{u.busy=!1,u.cutscene=null;let me=[u.ui.btn("<b>QUIET</b><small>Hack the vault, small take $4,500, 1-star heat</small>",()=>{u.ui.closeMenu(),be(!1)}),u.ui.btn("<b>LOUD</b><small>Blast in, big take $11,000, 4-star heat, crew cut 20%</small>",()=>{u.ui.closeMenu(),be(!0)})];u.ui.panel("plan","HEIST PLAN: Costa Bank",[...me])});let D=n(U.x,U.z+4,16769082,4);T.rings.push(D),D.visible=!1;let H=n(z.x,z.z+2,4891647,6);H.visible=!1,T.rings.push(H);let k=!1,$=0,se=0,re=null,be=me=>{k=me,T.stage=0,D.visible=!0,l().objective("Go to the <b>Costa Bank</b> vault entrance"),u.noCrime=!1};T.stage=-1,T.blips=()=>T.stage===0||T.stage===1?[{x:U.x,z:U.z+4,col:"#ffe03a"}]:T.stage===2?[{x:z.x,z:z.z,col:"#4aa3ff"}]:[],T.update=me=>{if(T.stage<0||u.busy)return;let ee=r();if(T.stage===0)a(ee,U.x,U.z+4)<5?(l().prompt("Hold position: "+(ee.id==="mara"?"hacking vault ":"only Mara can hack the vault! Switch with Z")+Math.floor($*100)+"%"),ee.id==="mara"&&($+=me/(k?6:9),Math.random()<me*3&&u.audio.ui()),$>=1&&(T.stage=1,D.visible=!1,l().prompt(null),u.audio.cash(),l().toast("Vault open!",2),k?(u.wanted.addHeat(300),u.alarm(ee.x,ee.z,200,"explosion"),u.fx.explosion(U.x,U.z+6,1,!0)):u.wanted.addHeat(30),l().objective("Grab the <b>cash</b> and <b>escape to the Safehouse</b>"),T.stage=2,H.visible=!0,l().sub("Mara","Got it! Go go go!",2.5))):l().prompt(null);else if(T.stage===2)if(a(ee,z.x,z.z)<8&&u.wanted.stars===0){let de=k?Math.floor(8800):4500;for(let pe of u.heroes)pe.id==="mara"&&(pe.cash+=de);f(ee,0),l().toast("Mara pays herself +$"+de,3),m(!0,"","Take: $"+de)}else a(ee,z.x,z.z)<8&&l().prompt("Lose the cops first!");u.player.dead&&m(!1,"","You were taken down")}}function M(T){let U=Cn("port")||Cn("gas"),z=Cn("gas"),I=r().x,X=r().z;u.busy=!0;let D=Me(8)+0,H=Me(10)+0;o([I+8,7,X+8],[I-12,5,X-6],[I,1,X],[I,1.4,X],4),y([["Ruiz","Armored truck on the Harbor loop. Hit it hard. No one gets hurt on purpose."],["Dante","Always the polite jobs, Ruiz."]],()=>{u.busy=!1,u.cutscene=null});let k=u.cars.spawnTrafficAt(8,9,1,0,"armored");k.missionCar=!0,T.cars.push(k);let $=[];T.blips=()=>T.stage===0?[{x:k.x,z:k.z,col:"#ff4040"}]:$.map(se=>({x:se.x,z:se.z,col:"#40ff60"})),l().objective("Destroy the <b>armored truck</b> (marked red)"),T.update=se=>{if(!u.busy){if(T.t+=se,T.stage===0)if(k.wreck||k.hp<=0){T.stage=1,l().objective("Collect the <b>cash</b>");for(let re=0;re<5;re++){let be=re*1.26,me=new ht(.5,.25,.35),ee=new Oe(me,new pt({color:4251744}));ee.position.set(k.x+Math.sin(be)*4,.5,k.z+Math.cos(be)*4),i.add(ee),$.push({x:ee.position.x,z:ee.position.z,mesh:ee})}u.wanted.addHeat(90)}else a(k,r().x,r().z)>420&&m(!1,"","You lost the truck");else{for(let re of $)!re.got&&a(re,r().x,r().z)<2.6&&(re.got=!0,i.remove(re.mesh),f(r(),900,"Cash")),re.mesh.rotation.y+=se*3,re.mesh.position.y=.6+Math.sin(u.clockT*4)*.12;$.every(re=>re.got)&&(u.unlock.rpg=!0,u.heroes.forEach(re=>{re.weapons.rpg={mag:1,res:4}}),l().toast("RPG unlocked!",3),m(!0,"","RPG unlocked + $4500"))}u.player.dead&&m(!1,"","You were taken down")}}}e.onHeroDown=()=>{u.mission&&m(!1,"","You were taken down"),e.ev&&w(!1,!0)};let b=[],E=0,w=(T,U,z)=>{let I=e.ev;if(I){for(let X of I.rings||[])s(X);e.ev=null,l().objective(null),U||l().toast((T?"Event complete: ":"Event over: ")+(z||I.name),3),e.cool=ue(45,90)}},_=T=>{let U=r(),z={type:T,name:"",t:0,rings:[],blips:[]};if(e.ev=z,u.audio.ui(),T==="chase"){z.name="Hot pursuit";let I=Fe(Mt(U.x)+xt([-1,1]),0,12),X=Mt(U.z),D=I<Mt(U.x)?[1,0]:[-1,0],H=u.cars.spawnTrafficAt(Fe(I,0,12),X,D[0]<0?-1:1,0,"sports");H.tr.vt=34,H.tr.v=30,H.missionCar=!0,z.car=H;for(let k=0;k<2;k++){let $=u.cars.spawnTrafficAt(Fe(I,0,12),X,D[0]<0?-1:1,0,"police");$.tr.s=Math.max(0,H.tr.s-25-k*22),$.tr.vt=33,$.updateTrafficPos&&$.updateTrafficPos(),z.cops=(z.cops||[]).concat($)}l().objective("Police chase! Stop the <b>fleeing car</b> (ram or shoot it)"),l().sub("Radio","All units: pursuit in progress, suspect in gold sedan... er, a fast one!",3.5),z.update=k=>{z.blips=[{x:H.x,z:H.z,col:"#ff4040"}],H.wreck||H.hp<H.T.hp*.35?(f(U,600,"Helped the police"),w(!0,!0,"Suspect stopped")):(a(H,U.x,U.z)>380||z.t>150)&&w(!1)}}else if(T==="robbery"){z.name="Robbery in progress";let I=Js(U.x,U.z,40,70)||{x:U.x+40,z:U.z},X=u.peds.spawnCivAt(I.x,I.z);X.state="flee",X.t=40,X.dir=ue(0,6.28);let D=u.peds.spawnKind("gang",I.x+2,I.z+2,{state:"walk"});D.mission=!0,D.hp=70,D.state="chase",z.rob=D,z.vic=X,l().objective("Stop the <b>robber</b> (marked)"),l().sub("Woman","Help! He took my bag!",3),z.update=H=>{D.alive&&D.state!=="dead"?z.blips=[{x:D.x,z:D.z,col:"#ff4040"}]:(z.blips=[],f(U,350,"Bag returned"),u.audio.voice&&u.audio.voice("thanks",X.x,X.z),w(!0,!0,"Robber stopped")),(z.t>120||a(D,U.x,U.z)>260)&&w(!1)}}else if(T==="race"){z.name="Street race";let I=d(60,110),X=Mt(I.x),D=Me(X)+yt(X)-2,H=I.z;z.cps=[];let k=Me(X),$=H;for(let se=0;se<4;se++)se%2===0?k+=xt([-1,1])*100:$+=xt([-1,1])*100,k=Fe(k,-600,600),$=Fe($,-600,600),z.cps.push({x:k,z:$});z.idx=0,z.ring=n(z.cps[0].x,z.cps[0].z,4259839,7),z.rings.push(z.ring),z.limit=70,l().sub("Racer","Hey! Think you can beat my times? Checkpoints. Go!",3);for(let se=0;se<2;se++){let re=u.cars.spawnTrafficAt(Fe(X,0,12),Mt(H),1,0,xt(["sports","muscle"]));re.tr.vt=26+se*4,re.tr.v=20}z.update=se=>{let re=z.cps[z.idx];z.blips=[{x:re.x,z:re.z,col:"#40ffff"}],l().objective("Street race: checkpoint "+(z.idx+1)+"/4 \xB7 <b>"+Math.max(0,Math.ceil(z.limit-z.t))+"s</b>"),z.ring.position.set(re.x,30,re.z),a(U,re.x,re.z)<10&&c()?(z.idx++,u.audio.coin&&u.audio.coin(),z.idx>=4&&(f(U,1200+Math.floor((z.limit-z.t)*15),"Race won"),w(!0,!0,"Race complete"))):z.t>z.limit&&w(!1)}}else if(T==="help"){z.name="Stranger needs help";let I=Js(U.x,U.z,25,45)||{x:U.x+25,z:U.z},X=u.peds.spawnCivAt(I.x,I.z);X.state="idle",X.t=999,X.fixed=!0,z.vic=X;let D=d(160,300);z.dest=D,z.rings.push(n(I.x,I.z,7381247,2)),z.stage=0,l().objective("A stranger is waving. Drive up in a car and stop next to them."),l().sub("Stranger","Hey! Please, I'm late for an interview!",3),z.update=H=>{z.stage===0?(z.blips=[{x:X.x,z:X.z,col:"#70a0ff"}],X.state="idle",X.t=999,c()&&a(X,U.x,U.z)<7&&Math.abs(U.vehicle.fwd)<3?(z.stage=1,z.t=0,X.despawn(),z.rings[0].position.set(D.x,30,D.z),z.limit=95,l().sub("Stranger","Thanks! Take me to the marker, quick!",3),u.waypoint={x:D.x,z:D.z}):z.t>90&&w(!1)):(z.blips=[{x:D.x,z:D.z,col:"#70a0ff"}],l().objective("Drop the stranger at the marker \xB7 <b>"+Math.max(0,Math.ceil(z.limit-z.t))+"s</b>"),a(U,D.x,D.z)<9&&c()?(f(U,500+Math.floor(Math.max(0,z.limit-z.t)*8),"Tip"),u.waypoint=null,w(!0,!0,"Delivered")):(z.t>z.limit||!c()&&z.t>5)&&(u.waypoint=null,w(!1)))}}e.ev=z};e.blips=()=>e.ev?e.ev.blips:[],e.forceEvent=T=>{e.ev&&w(!1,!0),_(T)};let S=[[6,3,0],[9,6,Math.PI],[3,9,0],[6,9,Math.PI],[7,2,0],[2,3,Math.PI],[8,6,0],[4,6,Math.PI]],R=[];for(let T of S){let U=Me(T[0]),z=Me(T[1])+(T[2]?-30:30),I=Me(T[1])+(T[2]?-34:34)*1;sd(i,U,z,T[2],16,9,3.6),R.push({x:U,z})}let P=0,F=0;u.onStunt=(T,U,z,I)=>{let X=Math.floor(U*4+Math.floor(z)*250+T*30);P++,F=9;let D=Math.min(P,5),H=X*D;u.progress.stunts++,f(r(),H,"STUNT JUMP  "+Math.round(U)+"m"+(z>=1?" \xB7 "+Math.floor(z)+" flip":"")+(D>1?" \xB7 x"+D:"")),l().banner("STUNT JUMP",Math.round(U)+" m \xB7 "+Math.floor(T*10)/10+"s air"+(D>1?" \xB7 COMBO x"+D:""),2.2,"stunt"),u.slowmoPulse(.5,.35)};let O=[];{let T=7,U=()=>(T=T*16807%2147483647,T/2147483647);for(let z=0;z<24;z++){let I=Math.floor(U()*12),X=Math.floor(U()*12);O.push({x:Me(I)+50+U()*0,z:Me(X)+(U()<.5?yt(X)+2:-yt(X)-2)})}}u.packagesTotal=O.length;let J=new wn(new Gr(.5),new pt({color:4259792}),O.length);i.add(J);let N=new ut,j=new Sn,G=new V,Y=new V,Q={gun:()=>u.ui.shop("Bullseye Arms",'"Buy something or get out." Prices per weapon / ammo.',()=>{let T=r(),U=[];for(let z of["pistol","smg","shotgun","rifle","sniper","grenade"]){let I=zt[z];if(!I)continue;let X=T.weapons[z];X?U.push({label:I.icon+" Ammo: "+I.name,price:I.ammoPrice||50,disabled:T.cash<(I.ammoPrice||50),action:()=>{T.cash-=I.ammoPrice||50,X.res+=(I.mag||1)*3,u.audio.cash()}}):U.push({label:I.icon+" "+I.name,price:I.price,disabled:T.cash<I.price,action:()=>{T.cash-=I.price,T.weapons[z]={mag:I.mag||1,res:(I.mag||1)*4},u.audio.cash()}})}return U.push({label:"\u{1F6E1} Body armor",price:400,disabled:T.cash<400||T.armor>=100,action:()=>{T.cash-=400,T.armor=100,u.audio.cash()}}),U}),store:()=>u.ui.shop("QuickMart","Snacks, first aid, spray cans.",()=>{let T=r();return[{label:"\u{1F354} Burger (+30 HP)",price:12,disabled:T.cash<12||T.hp>=100,action:()=>{T.cash-=12,T.hp=Math.min(100,T.hp+30),u.audio.cash()}},{label:"\u{1F48A} Medkit (full HP)",price:80,disabled:T.cash<80||T.hp>=100,action:()=>{T.cash-=80,T.hp=100,u.audio.cash()}},{label:"\u{1F964} Energy drink (stamina)",price:6,action:()=>{T.cash-=6,T.stamina=100,u.audio.cash()}}]}),clothes:()=>u.ui.shop("Threadz","Change your shirt colour.",()=>{let T=r();return["Default","Red","Blue","Yellow","Teal","White","Black","Pink"].map((U,z)=>({label:"\u{1F455} "+U,price:z?40:0,disabled:T.cash<(z?40:0),action:()=>{T.cash-=z?40:0,u.applyOutfit(T,z),u.audio.cash()}}))}),garage:()=>u.ui.shop("Modshop Garage","Paint and upgrade your current car. Garage car is saved.",()=>{let T=r(),U=T.vehicle;if(!U)return[{label:"Drive a car in first",action:()=>!1,disabled:!0}];let I=[["Candy red",12589080],["Ocean blue",1597640],["Sunburst",15773728],["Midnight",1052696],["Pearl white",15790320],["Lime",5820464],["Hot pink",16732064],["Teal",2142368]].map(X=>({label:"\u{1F3A8} "+X[0],price:150,disabled:T.cash<150,action:()=>{T.cash-=150,U.setColor(X[1]),u.audio.cash()}}));return I.push({label:"\u2699 Engine upgrade Lv"+(U.upg.engine||0),price:600*(1+(U.upg.engine||0)),disabled:(U.upg.engine||0)>=3||T.cash<600*(1+(U.upg.engine||0)),action:()=>{T.cash-=600*(1+(U.upg.engine||0)),U.upg.engine=(U.upg.engine||0)+1,u.audio.cash()}}),I.push({label:"\u{1F6E1} Armor upgrade Lv"+(U.upg.armor||0),price:500*(1+(U.upg.armor||0)),disabled:(U.upg.armor||0)>=3||T.cash<500*(1+(U.upg.armor||0)),action:()=>{T.cash-=500*(1+(U.upg.armor||0)),U.upg.armor=(U.upg.armor||0)+1,U.hp=U.T.hp,u.audio.cash()}}),I.push({label:"\u{1F4BE} Save as my garage car",price:0,action:()=>(u.progress.garageCar={type:U.type,color:U.color,upg:{...U.upg}},u.ui.toast("Garage car saved"),!0)}),I}),spray:()=>u.ui.shop("Spray & Go","Fresh paint. Cops lose your car.",()=>{let T=r(),U=T.vehicle,z=250*Math.max(1,u.wanted.stars);return[{label:"\u{1F3A8} Respray and clear wanted level",price:z,disabled:!U||T.cash<z||u.wanted.stars===0||u.wanted.seen,action:()=>{T.cash-=z,u.wanted.clear(),U.setColor(xt(U.T.cols)),u.audio.cash(),u.ui.toast("Wanted level cleared")}}]}),apartment:()=>u.ui.shop("Safehouse","Rest to restore health and skip the night. Save your game.",()=>{let T=r();return[{label:"\u{1F4BE} Save game",price:0,action:()=>{u.save(),u.ui.toast("Saved")}},{label:"\u{1F6CF} Sleep until morning",price:0,action:()=>{u.sky.hour=7.5,T.hp=100,u.ui.toast("Good morning"),u.save()}},{label:"\u{1F501} Skip to evening",price:0,action:()=>{u.sky.hour=18}}]})};e.onInteract=T=>{if(!(T!==r()||T.vehicle)){for(let U of u.world.markers)if(a(T,U.x,U.z)<6){let z=U.poi.id;if(Q[z]){Q[z]();return}if(z==="race"){!e.ev&&!u.mission?_("race"):u.ui.toast("Busy right now");return}if(z==="hospital"||z==="police"||z==="bank"||z==="gas"){u.ui.toast(U.poi.name);return}}for(let U of h)if(p(U)&&!u.mission&&a(T,U.x,U.z)<4.5){x(U);return}}},u.onInteract=e.onInteract,u.ui.phone=()=>{if(u.menuOpen)return;u.paused=!0;let T=()=>{let k=[["\u{1F4CD} GPS",U],["\u{1F697} Call my car",z],["\u{1F933} Selfie",I],["\u{1F4C8} Stocks",D],["\u{1F3E0} Properties",H],["\u{1F4DE} Call Vince",X],["\u2716 Close",()=>{u.ui.closeMenu(),u.paused=!1}]];u.ui.panel("phone","\u{1F4F1} CostaOS",k.map($=>u.ui.btn($[0],$[1])),"phone")},U=()=>u.ui.panel("gps","GPS",[...ti.map(k=>u.ui.btn(k.icon+" "+k.name,()=>{let $=ns(k);u.waypoint={x:$.x,z:$.z},u.ui.toast("Waypoint set: "+k.name),T()})),u.ui.btn("Clear waypoint",()=>{u.waypoint=null,T()}),u.ui.btn("BACK",T)],"phone"),z=()=>{let k=u.progress.garageCar;if(!k){u.ui.toast("Save a car at the garage first");return}let $=r(),se=u.cars.spawn(k.type,$.x+Math.sin(u.camYaw+Math.PI)*-12,$.z+Math.cos(u.camYaw+Math.PI)*-12,$.heading,"parked",k.color);se.upg={...se.upg,...k.upg},u.ui.toast("Your car is on its way"),u.ui.closeMenu(),u.paused=!1},I=()=>{u.ui.closeMenu(),u.paused=!1,u.ui.flash(),u.audio.shutter&&u.audio.shutter(),r().cash+=10,u.ui.toast("Nice selfie! \u{1F4AF} +$10 (influencer income)")},X=()=>{let k=h.find(p);u.ui.toast(k?'Vince: "Meet me at the yellow ring: '+k.title+'."':`Vince: "That's all the work I got."`,4),T()},D=()=>{let k=r(),$=Object.keys(u.stockPrice);u.ui.panel("stocks","\u{1F4C8} Stocks (hero cash: $"+Math.floor(k.cash)+")",[...$.map(se=>{let re=u.progress.stocks[se]||0,be=u.ui.btn(se+"  $"+u.stockPrice[se].toFixed(1)+"  (own "+re+")",()=>{k.cash>=u.stockPrice[se]&&(k.cash-=u.stockPrice[se],u.progress.stocks[se]=re+1,D())}),me=u.ui.btn("Sell "+se,()=>{re>0&&(k.cash+=u.stockPrice[se],u.progress.stocks[se]=re-1,D())}),ee=document.createElement("div");return ee.className="duo",ee.appendChild(be),ee.appendChild(me),ee}),u.ui.btn("BACK",T)],"phone")},H=()=>{let k=r(),$=[["gas","Gas Station",15e3,60],["store","QuickMart",9e3,35],["spray","Spray & Go",7e3,25]];u.ui.panel("props","\u{1F3E0} Properties",[...$.map(se=>{let re=u.progress.props.includes(se[0]);return u.ui.btn((re?"\u2714 OWNED ":"")+se[1]+" \u2014 $"+se[2]+" \xB7 earns $"+se[3]+"/min",()=>{!re&&k.cash>=se[2]&&(k.cash-=se[2],u.progress.props.push(se[0]),u.audio.cash(),H())})}),u.ui.btn("BACK",T)],"phone")};T()},u.stockPrice={SUNCO:40,HARBR:22,NITRO:75,VERDX:12};let L=0,W=0;return e.update=T=>{let U=r();u.clockT=(u.clockT||0)+T,u.mission&&u.mission.update(T),e.ev?(e.ev.t+=T,e.ev.update(T)):!u.mission&&!u.busy&&(e.cool-=T,e.cool<=0&&u.wanted.stars===0&&!u.menuOpen&&!U.dead&&_(xt(U.vehicle?["chase","race","robbery","help","chase"]:["robbery","help","chase","race"])));let z=null;if(!u.cutscene&&!u.menuOpen&&!U.dead&&!u.busy){if(U.vehicle)u.mission&&u.mission.def.id==="getaway"&&u.mission.stage;else{for(let I of u.world.markers)a(U,I.x,I.z)<6&&(z="F: "+I.poi.name);for(let I of h)p(I)&&!u.mission&&a(U,I.x,I.z)<4.5&&(z='F: Start mission "'+I.title+'"'+(U.id!==I.hero?" (as "+u.heroes.find(X=>X.id===I.hero).name+")":""))}u.prompt2&&(z=u.prompt2)}u.mission&&u.mission.stage>=0&&u.mission.def.id==="bank"&&u.mission.stage===0&&a(U,Cn("bank").x,Cn("bank").z+4)<5&&(z=null),z!==e.lastPrompt&&(e.lastPrompt=z,l().prompt(z));for(let I of h)I.ring.visible&&(I.ring.scale.x=I.ring.scale.z=2.6+Math.sin(u.clockT*3)*.3);for(let I of e.ev?e.ev.rings:[])I.scale.x=I.scale.z=(I.scale.x>0?I.scale.x*0+I.scale.x:5)*1;F>0&&(F-=T,F<=0&&(P=0));for(let I=0;I<O.length;I++){let X=u.progress.packages.includes(I),D=O[I];X?N.makeScale(0,0,0):(a(U,D.x,D.z)<(U.vehicle?3.2:2.2)&&(u.progress.packages.push(I),f(U,100,"Hidden package "+u.progress.packages.length+"/"+O.length),u.audio.coin&&u.audio.coin()),Y.set(D.x,1.1+Math.sin(u.clockT*2+I)*.2,D.z),j.setFromAxisAngle(new V(0,1,0),u.clockT*1.5),G.set(1,1,1),N.compose(Y,j,G)),J.setMatrixAt(I,N)}if(J.instanceMatrix.needsUpdate=!0,L+=T,L>=60){L=0;let I=0,X={gas:60,store:35,spray:25};for(let D of u.progress.props)I+=X[D]||0;I&&(U.cash+=I,l().toast("Property income +$"+I,2.5))}if(W+=T,W>8){W=0;for(let I in u.stockPrice)u.stockPrice[I]=Math.max(3,u.stockPrice[I]*(1+ue(-.06,.065)))}},e.refreshRings(),e.rampPos=R,e.startMission=x,e.pois=Cn,e}var Wn={quality:1,vol:.8,musicVol:.6,sens:1,invertY:!1,aimAssist:!0,softLock:!0};try{Object.assign(Wn,JSON.parse(localStorage.getItem("cv_set")||"{}"))}catch{}/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)&&localStorage.getItem("cv_set")===null&&(Wn.quality=0);var mh=new URLSearchParams(location.search);mh.has("q")&&(Wn.quality=+mh.get("q"));u.settings=Wn;u.districtFn=kf;u.clockT=0;u.unlock={rpg:!1};u.applyOutfit=ch;var xd=document.getElementById("c"),ss=new xl({canvas:xd,antialias:!1,powerPreference:"high-performance"});ss.outputColorSpace=Zt;var tn=new Mr;u.scene=tn;var Ui=new $t(65,1,.3,900);tn.add(Ui);u.resScale=1;var gh=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&!matchMedia("(pointer:fine)").matches;u.mobile=gh;gh&&(u.resScale=.65*Math.min(1,380/Math.max(300,innerHeight)),u.autoQ=!0);function ha(){let i=Wn.quality,e=Math.min(devicePixelRatio||1,i===0?1:i===1?1.25:2);ss.setPixelRatio(gh?Math.max(.4,u.resScale*(i===0?1:i===1?1.25:1.6)*Math.min(1,380/Math.max(300,innerHeight))*(innerHeight>380,1)):i===0?Math.min(e,.85):e),ss.setSize(innerWidth,innerHeight,!1),Ui.aspect=innerWidth/innerHeight,Ui.updateProjectionMatrix(),Ui.far=u.mobile?i===0?240:380:i===0?500:800,u.sky&&u.sky.setShadow(i>=2,2048),u.audio&&(u.audio.setVol(Wn.vol),u.audio.setMusicVol(Wn.musicVol)),u.cars&&(u.cars.maxTraffic=u.mobile?i===0?5:9:i===0?8:i===1?14:22),u.peds&&(u.peds.max=u.mobile?i===0?7:14:i===0?18:i===1?28:40),tn.fog&&(tn.fog.far=i===0?420:700)}u.applySettings=ha;u.saveSettings=()=>{try{localStorage.setItem("cv_set",JSON.stringify(Wn))}catch{}};addEventListener("resize",ha);u.audio=Yf();u.fx=Zf(tn);u.sky=qf(tn,ss);var Wv=u.world=Wf(tn);u.heroes=jf(tn);var gi=ad(tn);u.combat=od(tn);u.combat.initBarrels(Wv.barrels);u.peds=fd(tn);var vd=cd(tn);hd(xd);var zi=ud(tn,Ui);u.PS=zi;u.switchTo=zi.switchTo;u.setWeapon=zi.setWeapon;u.ui=pd();var rs=i=>ns(ti.find(e=>e.id===i));u.hospital={x:rs("hospital").x+6,z:rs("hospital").z+3};u.policeSt={x:rs("police").x+6,z:rs("police").z+3};u.alarm=(i,e,t,n)=>{for(let s of u.peds.list){if(!s.alive||s.hostile||s.state==="dead")continue;let r=Math.hypot(s.x-i,s.z-e);if(r<t){if(n==="horn"&&r>8)continue;if(n==="horn"){s.flee(i,e,2);continue}s.flee(i,e,6+Math.random()*4)}}};u.onPedKilled=(i,e)=>{i.kind==="civ"&&Math.random()<.6?u.player.cash+=Math.floor(ue(8,45)):i.kind==="gang"&&Math.random()<.7&&(u.player.cash+=Math.floor(ue(20,80)))};u.onHeroDead=i=>{i.dead||(i.dead=!0,i.deadT=3.2,i.vehicle&&zi.exitVehicle(i,!0),i.cash=Math.floor(i.cash*.9),u.combat.heroDead=i===u.player,u.events.onHeroDown(),i===u.player&&(document.getElementById("wasted").className="on",document.getElementById("wasted").innerHTML="<h1>WASTED</h1><p>Hospital fee $"+Math.floor(i.cash*.1)+"</p>",u.wanted.clear(),setTimeout(()=>{document.getElementById("wasted").className="",u.combat.heroDead=!1},3200)))};u.onBusted=()=>{let i=u.player;i.dead||u.bustedT>0||(u.bustedT=3.5,document.getElementById("wasted").className="on busted",document.getElementById("wasted").innerHTML="<h1>BUSTED</h1><p>Weapons confiscated for the night. Fine $200</p>",u.events.onHeroDown(),setTimeout(()=>{i.vehicle&&zi.exitVehicle(i,!0),i.x=u.policeSt.x,i.z=u.policeSt.z,i.homeX=i.x,i.homeZ=i.z,i.cash=Math.max(0,i.cash-200),u.wanted.clear(),document.getElementById("wasted").className=""},2400))};u.onEnterCar=i=>{let e=i;e.T.police&&u.wanted.stars===0&&u.crime("gta",e.x,e.z,40,e)};u.save=()=>{try{let i={v:1,hero:u.player.idx,hour:u.sky.hour,heroes:u.heroes.map(e=>({x:e.x,z:e.z,hp:e.hp,armor:e.armor,cash:e.cash,weapons:e.weapons,cur:e.cur,outfit:e.outfit,skills:e.skills})),progress:u.progress,unlock:u.unlock,stock:u.stockPrice};localStorage.setItem("cv_save",JSON.stringify(i))}catch{}};u.load=()=>{try{let i=JSON.parse(localStorage.getItem("cv_save"));return i?(i.heroes.forEach((e,t)=>{let n=u.heroes[t];n.vehicle||(n.x=e.x,n.z=e.z),n.hp=Math.max(e.hp,30),n.armor=e.armor,n.cash=e.cash,n.weapons=e.weapons,n.cur=e.cur,n.skills=e.skills||n.skills,n.homeX=n.x,n.homeZ=n.z,e.outfit&&ch(n,e.outfit),n.h.setWeapon(n.cur),n.h.root.position.set(n.x,0,n.z)}),u.progress=Object.assign(u.progress,i.progress),u.unlock.rpg=!!(i.unlock&&i.unlock.rpg),u.sky.hour=i.hour,i.stock&&Object.assign(u.stockPrice,i.stock),i.hero!==u.player.idx&&zi.switchTo(i.hero),u.events.refreshRings(),!0):!1}catch(i){return console.warn("load failed",i),!1}};setInterval(()=>{u.started&&!u.paused&&!u.menuOpen&&u.save()},6e4);var Xv=md(tn);u.ui.phone=u.ui.phone;var Rl=rs("apartment"),Cl=rs("gun"),gd=rs("clothes"),xh=(i,e,t,n)=>{i.x=e,i.z=t,i.heading=n,i.homeX=e,i.homeZ=t,i.h.root.position.set(e,0,t),i.h.root.visible=!0};xh(u.heroes[0],Rl.x,Rl.z+6,0);xh(u.heroes[1],Cl.x+4,Cl.z+6,1);xh(u.heroes[2],gd.x-3,gd.z+6,-1);u.player=u.heroes[0];u.heroes.forEach(i=>{i.weapons.pistol={mag:12,res:60}});u.heroes[1].weapons.smg={mag:30,res:90};u.heroes[1].cur="smg";u.heroes[1].h.setWeapon("smg");u.progress.packages=[];gi.populateParked(u.mobile?12:u.settings.quality===0?20:45);gi.populateTraffic(u.mobile?5:u.settings.quality===0?8:14);vd.initPatrols(u.mobile?1:2);gi.spawn("sports",Rl.x+10,Rl.z+9,Math.PI/2,"parked",2780120);gi.spawn("compact",Cl.x+10,Cl.z+9,Math.PI/2,"parked",13641768);u.sky.hour=17.6;u.paused=!1;u.started=!1;u.timeScale=1;var _d=new Jr;var El=60,Al=0,ph=0;function yd(){requestAnimationFrame(yd);let i=Math.min(_d.getDelta(),.1);if(Al+=i,ph++,Al>1.2&&(El=ph/Al,Al=0,ph=0,u.fps=El,u.autoQ&&u.started&&!document.hidden&&(El<38&&u.resScale>.4?(u.resScale=Math.max(.4,u.resScale*.85),ha()):El>57&&u.resScale<(u.mobile?.85:1)&&(u.resScale=Math.min(u.mobile?.85:1,u.resScale*1.1),ha()))),u.started){let t=u.input;t.pause&&(t.pause=!1,u.menuOpen&&u.ui.menuName&&u.ui.menuName!=="start"?(u.ui.menuName==="pause"||u.ui.menuName==="map"||u.ui.menuName==="phone")&&u.ui.resume():u.menuOpen||u.ui.pause()),t.map&&(t.map=!1,u.menuOpen||u.ui.map()),t.phone&&(t.phone=!1,u.menuOpen||u.ui.phone()),t.wheelW&&(t.wheelW=!1,u.ui.weaponWheel()),t.wheelC&&(t.wheelC=!1,u.ui.charWheel())}let e=u.paused||!u.started?0:i*u.timeScale;if(u.started&&!u.paused&&(u.clockT+=e,u.bustedT>0&&(u.bustedT-=i),zi.update(e,i),gi.update(e),gi.updateSignals&&gi.updateSignals(),gi.flash&&gi.flash(u.clockT),u.peds.update(e),vd.update(e),u.combat.update(e),u.fx.update(e),Xv.update(e),u.audio.updateEngines&&u.audio.updateEngines(u.cars.list.filter(t=>t.alive&&!t.wreck&&Math.hypot(t.x-u.player.x,t.z-u.player.z)<(u.mobile?60:90)).slice(0,u.mobile?5:12).map(t=>({x:t.x,z:t.z,fwd:t.fwd,throttle:t.throttle||0,type:t.type,hp:t.hp,player:t.driver==="player"})),e),u.audio.updateAmbient&&u.audio.updateAmbient(u.sky.w,u.player.speed||0,u.districtNow,u.player.x<-600),u.ui.update(i)),zi.updateCam(i),u.sky.update(e,Ui,u.player,u.timeScale),u.started){let t=u.player.x,n=u.player.z,s=u.mobile?Wn.quality===0?150:230:Wn.quality===0?260:380;Vf(tn,t,n,s);let r=(u.mobile?90:170)**2,a=(u.mobile?55:120)**2;for(let l of u.cars.list)(l.x-t)**2+(l.z-n)**2>r?l.root.visible&&(l.root.visible=!1,l._cvh=!0):l._cvh&&(l.root.visible=!0,l._cvh=!1);for(let l of u.peds.list){if(!l.alive)continue;(l.x-t)**2+(l.z-n)**2>a?l.h.root.visible&&(l.h.root.visible=!1,l._cvh=!0):l._cvh&&(l.h.root.visible=!0,l._cvh=!1)}}ss.render(tn,Ui)}u.start=i=>{try{Wn.mute||u.audio.init()}catch(e){console.warn("audio init failed",e)}u.ui.closeMenu(),u.started=!0,i&&u.load(),_d.getDelta(),u.ui.toast("Welcome to Costa Verde",3)};var qv=!!localStorage.getItem("cv_save");ha();(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(pointer:fine)").matches)&&u.ui.setTouch(!0);addEventListener("touchstart",()=>{u.input.touch||u.ui.setTouch(!0)},{once:!0,passive:!0});u.ui.startMenu(qv,()=>{localStorage.removeItem("cv_save"),u.start(!1)},()=>u.start(!0));mh.has("auto")&&u.start(!1);document.addEventListener("visibilitychange",()=>{document.hidden&&u.started&&!u.menuOpen&&u.ui.pause()});window.__cv=u;u.renderer=ss;window.addEventListener("error",i=>{window.__err=(window.__err||[]).concat(String(i.message)+" @"+i.filename+":"+i.lineno)});try{u.fx.warm(!0),ss.compile(tn,Ui),u.fx.warm(!1)}catch{try{u.fx.warm(!1)}catch{}}yd();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
