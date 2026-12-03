(()=>{var du=0,xc=1,fu=2;var Kr=1,pu=2,Bs=3,Ci=0,Qt=1,dn=2,Zi=0,Pi=1,Tn=2,vc=3,_c=4,mu=5;var Ji=100,gu=101,xu=102,vu=103,_u=104,yu=200,Mu=201,bu=202,Su=203,yc=204,Mc=205,wu=206,Tu=207,Eu=208,Au=209,Ru=210,Cu=211,Pu=212,Iu=213,Lu=214,Va=0,Wa=1,Xa=2,ws=3,qa=4,Ya=5,Za=6,Ja=7,$r=0,Du=1,Nu=2,Jn=0,bc=1,Sc=2,wc=3,Tc=4,Ec=5,Ac=6,Rc=7;var Cc=300,Ki=301,ks=302,Ao=303,Ro=304,Ka=1e3,Xn=1001,$a=1002,Jt=1003,Uu=1004;var jr=1005;var hn=1006,Co=1007;var Fn=1008;var pn=1009,Pc=1010,Ic=1011,Hs=1012,Po=1013,On=1014,En=1015,Bn=1016,Io=1017,Lo=1018,$i=1020,Lc=35902,Dc=35899,Nc=1021,Uc=1022,kn=1023,ci=1026,di=1027,Do=1028,No=1029,Ii=1030,Uo=1031;var zo=1033,Qr=33776,ea=33777,ta=33778,na=33779,Fo=35840,Oo=35841,Bo=35842,ko=35843,Ho=36196,Go=37492,Vo=37496,Wo=37488,Xo=37489,ia=37490,qo=37491,Yo=37808,Zo=37809,Jo=37810,Ko=37811,$o=37812,jo=37813,Qo=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,sa=36285,dl=36286;var dr=2300,ja=2301,Ha=2302,sc=2303,rc=2400,ac=2401,oc=2402;var zu=3200;var ra=0,Fu=1,Hn="",Zt="srgb",fr="srgb-linear",pr="linear",_t="srgb";var Ga=7680;var Ou=519,Bu=512,ku=513,Hu=514,zc=515,Gu=516,Vu=517,Fc=518,Oc=519,Bc=35044;var kc="300 es",bn=2e3,Ts=2001;function wf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=mr("canvas");return i.style.display="block",i}var Rh={},Es=null;function gr(...i){let e="THREE."+i.shift();Es?Es("log",e,...i):console.log(e,...i)}function Xu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Xu(i);let e="THREE."+i.shift();if(Es)Es("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Xu(i);let e="THREE."+i.shift();if(Es)Es("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cr(...i){let e=i.join(" ");e in Rh||(Rh[e]=!0,Ye(...i))}function qu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yu={[Va]:Va,[Xa]:Za,[qa]:qa,[ws]:Ya,[Wa]:Wa,[Za]:Xa,[Ja]:Ja,[Ya]:ws},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,xr=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Ef(i,e){return(i%e+e)%e}function Ll(i,e,t){return(1-t)*i+t*e}function Zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(i,e){if(e.constructor===Float32Array)return i;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ku(i,e){if(e.constructor===Float32Array)return i;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let f=n[s+0],u=n[s+1],c=n[s+2],h=n[s+3],p=r[a+0],m=r[a+1],o=r[a+2],y=r[a+3];if(h!==y||f!==p||u!==m||c!==o){let x=f*p+u*m+c*o+h*y;x<0&&(p=-p,m=-m,o=-o,y=-y,x=-x);let g=1-l;if(x<.9995){let v=Math.acos(x),b=Math.sin(v);g=Math.sin(g*v)/b,l=Math.sin(l*v)/b,f=f*g+p*l,u=u*g+m*l,c=c*g+o*l,h=h*g+y*l}else{f=f*g+p*l,u=u*g+m*l,c=c*g+o*l,h=h*g+y*l;let v=1/Math.sqrt(f*f+u*u+c*c+h*h);f*=v,u*=v,c*=v,h*=v}}e[t]=f,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],f=n[s+1],u=n[s+2],c=n[s+3],h=r[a],p=r[a+1],m=r[a+2],o=r[a+3];return e[t]=l*o+c*h+f*m-u*p,e[t+1]=f*o+c*p+u*h-l*m,e[t+2]=u*o+c*m+l*p-f*h,e[t+3]=c*o-l*h-f*p-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,f=Math.sin,u=l(n/2),c=l(s/2),h=l(r/2),p=f(n/2),m=f(s/2),o=f(r/2);switch(a){case"XYZ":this._x=p*c*h+u*m*o,this._y=u*m*h-p*c*o,this._z=u*c*o+p*m*h,this._w=u*c*h-p*m*o;break;case"YXZ":this._x=p*c*h+u*m*o,this._y=u*m*h-p*c*o,this._z=u*c*o-p*m*h,this._w=u*c*h+p*m*o;break;case"ZXY":this._x=p*c*h-u*m*o,this._y=u*m*h+p*c*o,this._z=u*c*o+p*m*h,this._w=u*c*h-p*m*o;break;case"ZYX":this._x=p*c*h-u*m*o,this._y=u*m*h+p*c*o,this._z=u*c*o-p*m*h,this._w=u*c*h+p*m*o;break;case"YZX":this._x=p*c*h+u*m*o,this._y=u*m*h+p*c*o,this._z=u*c*o-p*m*h,this._w=u*c*h-p*m*o;break;case"XZY":this._x=p*c*h-u*m*o,this._y=u*m*h-p*c*o,this._z=u*c*o+p*m*h,this._w=u*c*h+p*m*o;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],f=t[9],u=t[2],c=t[6],h=t[10],p=n+l+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(c-f)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>l&&n>h){let m=2*Math.sqrt(1+n-l-h);this._w=(c-f)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(l>h){let m=2*Math.sqrt(1+l-n-h);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(f+c)/m}else{let m=2*Math.sqrt(1+h-n-l);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(f+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,f=t._y,u=t._z,c=t._w;return this._x=n*c+a*l+s*u-r*f,this._y=s*c+a*f+r*l-n*u,this._z=r*c+a*u+n*f-s*l,this._w=a*c-n*l-s*f-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let f=1-t;if(l<.9995){let u=Math.acos(l),c=Math.sin(u);f=Math.sin(f*u)/c,t=Math.sin(t*u)/c,this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+a*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,f=e.w,u=2*(a*s-l*n),c=2*(l*t-r*s),h=2*(r*n-a*t);return this.x=t+f*u+a*h-l*c,this.y=n+f*c+l*u-r*h,this.z=s+f*h+r*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,f=t.z;return this.x=s*f-r*l,this.y=r*a-n*f,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new X,Ch=new Sn,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,f,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,f,u)}set(e,t,n,s,r,a,l,f,u){let c=this.elements;return c[0]=e,c[1]=s,c[2]=l,c[3]=t,c[4]=r,c[5]=f,c[6]=n,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],f=n[6],u=n[1],c=n[4],h=n[7],p=n[2],m=n[5],o=n[8],y=s[0],x=s[3],g=s[6],v=s[1],b=s[4],M=s[7],T=s[2],w=s[5],_=s[8];return r[0]=a*y+l*v+f*T,r[3]=a*x+l*b+f*w,r[6]=a*g+l*M+f*_,r[1]=u*y+c*v+h*T,r[4]=u*x+c*b+h*w,r[7]=u*g+c*M+h*_,r[2]=p*y+m*v+o*T,r[5]=p*x+m*b+o*w,r[8]=p*g+m*M+o*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],f=e[6],u=e[7],c=e[8];return t*a*c-t*l*u-n*r*c+n*l*f+s*r*u-s*a*f}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],f=e[6],u=e[7],c=e[8],h=c*a-l*u,p=l*f-c*r,m=u*r-a*f,o=t*h+n*p+s*m;if(o===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/o;return e[0]=h*y,e[1]=(s*u-c*n)*y,e[2]=(l*n-s*a)*y,e[3]=p*y,e[4]=(c*t-s*f)*y,e[5]=(s*r-l*t)*y,e[6]=m*y,e[7]=(n*f-u*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let f=Math.cos(r),u=Math.sin(r);return this.set(n*f,n*u,-n*(f*a+u*l)+a+e,-s*u,s*f,-s*(-u*a+f*l)+l+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new $e,Ph=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){let i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var ct=Af();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=mr("canvas")),rs.width=e.width,rs.height=e.height;let s=rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rf=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Cf=0,zl=new X,un=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=hn,a=Fn,l=kn,f=pn,u=i.DEFAULT_ANISOTROPY,c=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Li(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=f,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ka:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ka:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Cc;un.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,f=e.elements,u=f[0],c=f[4],h=f[8],p=f[1],m=f[5],o=f[9],y=f[2],x=f[6],g=f[10];if(Math.abs(c-p)<.01&&Math.abs(h-y)<.01&&Math.abs(o-x)<.01){if(Math.abs(c+p)<.1&&Math.abs(h+y)<.1&&Math.abs(o+x)<.1&&Math.abs(u+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(u+1)/2,M=(m+1)/2,T=(g+1)/2,w=(c+p)/4,_=(h+y)/4,S=(o+x)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=_/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((x-o)*(x-o)+(h-y)*(h-y)+(p-c)*(p-c));return Math.abs(v)<.001&&(v=1),this.x=(x-o)/v,this.y=(h-y)/v,this.z=(p-c)/v,this.w=Math.acos((u+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,f,u,c,h,p,m,o,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,f,u,c,h,p,m,o,y,x)}set(e,t,n,s,r,a,l,f,u,c,h,p,m,o,y,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=f,g[2]=u,g[6]=c,g[10]=h,g[14]=p,g[3]=m,g[7]=o,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),f=Math.cos(s),u=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=a*c,m=a*h,o=l*c,y=l*h;t[0]=f*c,t[4]=-f*h,t[8]=u,t[1]=m+o*u,t[5]=p-y*u,t[9]=-l*f,t[2]=y-p*u,t[6]=o+m*u,t[10]=a*f}else if(e.order==="YXZ"){let p=f*c,m=f*h,o=u*c,y=u*h;t[0]=p+y*l,t[4]=o*l-m,t[8]=a*u,t[1]=a*h,t[5]=a*c,t[9]=-l,t[2]=m*l-o,t[6]=y+p*l,t[10]=a*f}else if(e.order==="ZXY"){let p=f*c,m=f*h,o=u*c,y=u*h;t[0]=p-y*l,t[4]=-a*h,t[8]=o+m*l,t[1]=m+o*l,t[5]=a*c,t[9]=y-p*l,t[2]=-a*u,t[6]=l,t[10]=a*f}else if(e.order==="ZYX"){let p=a*c,m=a*h,o=l*c,y=l*h;t[0]=f*c,t[4]=o*u-m,t[8]=p*u+y,t[1]=f*h,t[5]=y*u+p,t[9]=m*u-o,t[2]=-u,t[6]=l*f,t[10]=a*f}else if(e.order==="YZX"){let p=a*f,m=a*u,o=l*f,y=l*u;t[0]=f*c,t[4]=y-p*h,t[8]=o*h+m,t[1]=h,t[5]=a*c,t[9]=-l*c,t[2]=-u*c,t[6]=m*h+o,t[10]=p-y*h}else if(e.order==="XZY"){let p=a*f,m=a*u,o=l*f,y=l*u;t[0]=f*c,t[4]=-h,t[8]=u*c,t[1]=p*h+y,t[5]=a*c,t[9]=m*h-o,t[2]=o*h-m,t[6]=l*c,t[10]=y*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,If)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),vi.crossVectors(n,gn),vi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),vi.crossVectors(n,gn)),vi.normalize(),fa.crossVectors(gn,vi),s[0]=vi.x,s[4]=fa.x,s[8]=gn.x,s[1]=vi.y,s[5]=fa.y,s[9]=gn.y,s[2]=vi.z,s[6]=fa.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],f=n[8],u=n[12],c=n[1],h=n[5],p=n[9],m=n[13],o=n[2],y=n[6],x=n[10],g=n[14],v=n[3],b=n[7],M=n[11],T=n[15],w=s[0],_=s[4],S=s[8],L=s[12],C=s[1],z=s[5],B=s[9],Z=s[13],N=s[2],$=s[6],P=s[10],F=s[14],O=s[3],H=s[7],W=s[11],E=s[15];return r[0]=a*w+l*C+f*N+u*O,r[4]=a*_+l*z+f*$+u*H,r[8]=a*S+l*B+f*P+u*W,r[12]=a*L+l*Z+f*F+u*E,r[1]=c*w+h*C+p*N+m*O,r[5]=c*_+h*z+p*$+m*H,r[9]=c*S+h*B+p*P+m*W,r[13]=c*L+h*Z+p*F+m*E,r[2]=o*w+y*C+x*N+g*O,r[6]=o*_+y*z+x*$+g*H,r[10]=o*S+y*B+x*P+g*W,r[14]=o*L+y*Z+x*F+g*E,r[3]=v*w+b*C+M*N+T*O,r[7]=v*_+b*z+M*$+T*H,r[11]=v*S+b*B+M*P+T*W,r[15]=v*L+b*Z+M*F+T*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],f=e[9],u=e[13],c=e[2],h=e[6],p=e[10],m=e[14],o=e[3],y=e[7],x=e[11],g=e[15],v=f*m-u*p,b=l*m-u*h,M=l*p-f*h,T=a*m-u*c,w=a*p-f*c,_=a*h-l*c;return t*(y*v-x*b+g*M)-n*(o*v-x*T+g*w)+s*(o*b-y*T+g*_)-r*(o*M-y*w+x*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],f=e[2],u=e[6],c=e[10];return t*(a*c-l*u)-n*(r*c-l*f)+s*(r*u-a*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],f=e[6],u=e[7],c=e[8],h=e[9],p=e[10],m=e[11],o=e[12],y=e[13],x=e[14],g=e[15],v=t*l-n*a,b=t*f-s*a,M=t*u-r*a,T=n*f-s*l,w=n*u-r*l,_=s*u-r*f,S=c*y-h*o,L=c*x-p*o,C=c*g-m*o,z=h*x-p*y,B=h*g-m*y,Z=p*g-m*x,N=v*Z-b*B+M*z+T*C-w*L+_*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/N;return e[0]=(l*Z-f*B+u*z)*$,e[1]=(s*B-n*Z-r*z)*$,e[2]=(y*_-x*w+g*T)*$,e[3]=(p*w-h*_-m*T)*$,e[4]=(f*C-a*Z-u*L)*$,e[5]=(t*Z-s*C+r*L)*$,e[6]=(x*M-o*_-g*b)*$,e[7]=(c*_-p*M+m*b)*$,e[8]=(a*B-l*C+u*S)*$,e[9]=(n*C-t*B-r*S)*$,e[10]=(o*w-y*M+g*v)*$,e[11]=(h*M-c*w-m*v)*$,e[12]=(l*L-a*z-f*S)*$,e[13]=(t*z-n*L+s*S)*$,e[14]=(y*b-o*T-x*v)*$,e[15]=(c*T-h*b+p*v)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,f=e.z,u=r*a,c=r*l;return this.set(u*a+n,u*l-s*f,u*f+s*l,0,u*l+s*f,c*l+n,c*f-s*a,0,u*f-s*l,c*f+s*a,r*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,f=t._w,u=r+r,c=a+a,h=l+l,p=r*u,m=r*c,o=r*h,y=a*c,x=a*h,g=l*h,v=f*u,b=f*c,M=f*h,T=n.x,w=n.y,_=n.z;return s[0]=(1-(y+g))*T,s[1]=(m+M)*T,s[2]=(o-b)*T,s[3]=0,s[4]=(m-M)*w,s[5]=(1-(p+g))*w,s[6]=(x+v)*w,s[7]=0,s[8]=(o+b)*_,s[9]=(x-v)*_,s[10]=(1-(p+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=as.set(s[0],s[1],s[2]).length(),l=as.set(s[4],s[5],s[6]).length(),f=as.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let u=1/a,c=1/l,h=1/f;return Pn.elements[0]*=u,Pn.elements[1]*=u,Pn.elements[2]*=u,Pn.elements[4]*=c,Pn.elements[5]*=c,Pn.elements[6]*=c,Pn.elements[8]*=h,Pn.elements[9]*=h,Pn.elements[10]*=h,t.setFromRotationMatrix(Pn),n.x=a,n.y=l,n.z=f,this}makePerspective(e,t,n,s,r,a,l=bn,f=!1){let u=this.elements,c=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),m=(n+s)/(n-s),o,y;if(f)o=r/(a-r),y=a*r/(a-r);else if(l===bn)o=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===Ts)o=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=c,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=h,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=o,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=bn,f=!1){let u=this.elements,c=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),m=-(n+s)/(n-s),o,y;if(f)o=1/(a-r),y=a/(a-r);else if(l===bn)o=-2/(a-r),y=-(a+r)/(a-r);else if(l===Ts)o=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=c,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=h,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=o,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new X,Pn=new ft,Pf=new X(0,0,0),If=new X(1,1,1),vi=new X,fa=new X,gn=new X,Lh=new ft,Dh=new Sn,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],f=s[1],u=s[5],c=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lf=0,Nh=new X,os=new Sn,ni=new ft,pa=new X,js=new X,Df=new X,Nf=new Sn,Uh=new X(1,0,0),zh=new X(0,1,0),Fh=new X(0,0,1),Oh={type:"added"},Uf={type:"removed"},ls={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ut=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Yn,n=new Sn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new $e}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(js,pa,this.up):ni.lookAt(pa,js,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ni),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),ls.child=e,this.dispatchEvent(ls),ls.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uf),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,f){return l[f.uuid]===void 0&&(l[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let f=l.shapes;if(Array.isArray(f))for(let u=0,c=f.length;u<c;u++){let h=f[u];r(e.shapes,h)}else r(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let f=0,u=this.material.length;f<u;f++)l.push(r(e.materials,this.material[f]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let f=this.animations[l];s.animations.push(r(e.animations,f))}}if(t){let l=a(e.geometries),f=a(e.materials),u=a(e.textures),c=a(e.images),h=a(e.shapes),p=a(e.skeletons),m=a(e.animations),o=a(e.nodes);l.length>0&&(n.geometries=l),f.length>0&&(n.materials=f),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),o.length>0&&(n.nodes=o)}return n.object=s,n;function a(l){let f=[];for(let u in l){let c=l[u];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new X(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},zf={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),g=this._getHandJoint(u,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],p=c.position.distanceTo(h.position),m=.02,o=.005;u.inputState.pinching&&p>m+o?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=m-o&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return l!==null&&(l.visible=s!==null),f!==null&&(f.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Ef(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ol(a,r,e+1/3),this.g=Ol(a,r,e),this.b=Ol(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=$u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ct.workingToColorSpace(rn.copy(this),e),Math.round(at(rn.r*255,0,255))*65536+Math.round(at(rn.g*255,0,255))*256+Math.round(at(rn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),f,u,c=(l+a)/2;if(l===a)f=0,u=0;else{let h=a-l;switch(u=c<=.5?h/(a+l):h/(2-a-l),a){case n:f=(s-r)/h+(s<r?6:0);break;case s:f=(r-n)/h+2;break;case r:f=(n-s)/h+4;break}f/=6}return e.h=f,e.s=u,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Zt){ct.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(ma);let n=Ll(_i.h,ma.h,t),s=Ll(_i.s,ma.s,t),r=Ll(_i.l,ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ve;Ve.NAMES=$u;var yr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new X,ii=new X,Bl=new X,si=new X,cs=new X,hs=new X,Bh=new X,kl=new X,Hl=new X,Gl=new X,Vl=new Rt,Wl=new Rt,Xl=new Rt,oi=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),ii.subVectors(n,t),Bl.subVectors(e,t);let a=In.dot(In),l=In.dot(ii),f=In.dot(Bl),u=ii.dot(ii),c=ii.dot(Bl),h=a*u-l*l;if(h===0)return r.set(0,0,0),null;let p=1/h,m=(u*f-l*c)*p,o=(a*c-l*f)*p;return r.set(1-m-o,o,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,l,f){return this.getBarycoord(e,t,n,s,si)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,si.x),f.addScaledVector(a,si.y),f.addScaledVector(l,si.z),f)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Vl.fromBufferAttribute(e,t),Wl.fromBufferAttribute(e,n),Xl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Wl,r.y),a.addScaledVector(Xl,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),ii.subVectors(e,t),In.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),In.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;cs.subVectors(s,n),hs.subVectors(r,n),kl.subVectors(e,n);let f=cs.dot(kl),u=hs.dot(kl);if(f<=0&&u<=0)return t.copy(n);Hl.subVectors(e,s);let c=cs.dot(Hl),h=hs.dot(Hl);if(c>=0&&h<=c)return t.copy(s);let p=f*h-c*u;if(p<=0&&f>=0&&c<=0&&f-c>0)return a=f/(f-c),t.copy(n).addScaledVector(cs,a);Gl.subVectors(e,r);let m=cs.dot(Gl),o=hs.dot(Gl);if(o>=0&&m<=o)return t.copy(r);let y=m*u-f*o;if(y<=0&&u>=0&&o<=0)return l=u/(u-o),t.copy(n).addScaledVector(hs,l);let x=c*o-m*h;if(x<=0&&h-c>=0&&m-o>=0)return Bh.subVectors(r,s),l=(h-c)/(h-c+(m-o)),t.copy(s).addScaledVector(Bh,l);let g=1/(x+y+p);return a=y*g,l=p*g,t.copy(n).addScaledVector(cs,a).addScaledVector(hs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),xa.subVectors(this.max,Qs),us.subVectors(e.a,Qs),ds.subVectors(e.b,Qs),fs.subVectors(e.c,Qs),yi.subVectors(ds,us),Mi.subVectors(fs,ds),Bi.subVectors(us,fs);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Bi.z,Bi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Bi.z,0,-Bi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Bi.y,Bi.x,0];return!ql(t,us,ds,fs,xa)||(t=[1,0,0,0,1,0,0,0,1],!ql(t,us,ds,fs,xa))?!1:(va.crossVectors(yi,Mi),t=[va.x,va.y,va.z],ql(t,us,ds,fs,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new X,new X,new X,new X,new X,new X,new X,new X],Ln=new X,ga=new Zn,us=new X,ds=new X,fs=new X,yi=new X,Mi=new X,Bi=new X,Qs=new X,xa=new X,va=new X,ki=new X;function ql(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let l=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),f=e.dot(ki),u=t.dot(ki),c=n.dot(ki);if(Math.max(-Math.max(f,u,c),Math.min(f,u,c))>l)return!1}return!0}var Ht=new X,_a=new _e,Ff=0,Gt=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?fl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ju(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ku(e,this.array)}};var br=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Of=new Zn,er=new X,Yl=new X,hi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Of.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Yl)),this.expandByPoint(er.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bf=0,Mn=new ft,Zl=new Ut,ps=new X,xn=new Zn,tr=new Zn,Yt=new X,Ft=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?Sr:br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];tr.setFromBufferAttribute(l),this.morphTargetsRelative?(Yt.addVectors(xn.min,tr.min),xn.expandByPoint(Yt),Yt.addVectors(xn.max,tr.max),xn.expandByPoint(Yt)):(xn.expandByPoint(tr.min),xn.expandByPoint(tr.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],f=this.morphTargetsRelative;for(let u=0,c=l.count;u<c;u++)Yt.fromBufferAttribute(l,u),f&&(ps.fromBufferAttribute(e,u),Yt.add(ps)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],f=[],u=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new X,f[L]=new X;let c=new X,h=new X,p=new X,m=new _e,o=new _e,y=new _e,x=new X,g=new X;function v(L,C,z){u[L]=u[C]=u[z]=1,c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,C),p.fromBufferAttribute(n,z),m.fromBufferAttribute(r,L),o.fromBufferAttribute(r,C),y.fromBufferAttribute(r,z),h.sub(c),p.sub(c),o.sub(m),y.sub(m);let B=1/(o.x*y.y-y.x*o.y);isFinite(B)&&(x.copy(h).multiplyScalar(y.y).addScaledVector(p,-o.y).multiplyScalar(B),g.copy(p).multiplyScalar(o.x).addScaledVector(h,-y.x).multiplyScalar(B),l[L].add(x),l[C].add(x),l[z].add(x),f[L].add(g),f[C].add(g),f[z].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,C=b.length;L<C;++L){let z=b[L],B=z.start,Z=z.count;for(let N=B,$=B+Z;N<$;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new X,T=new X,w=new X,_=new X;function S(L){w.fromBufferAttribute(s,L),_.copy(w);let C=l[L];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),T.crossVectors(_,C);let B=T.dot(f[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,B)}for(let L=0,C=n.count;L<C;++L)u[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,a=new X,l=new X,f=new X,u=new X,c=new X,h=new X;if(e)for(let p=0,m=e.count;p<m;p+=3){let o=e.getX(p+0),y=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,o),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),l.fromBufferAttribute(n,o),f.fromBufferAttribute(n,y),u.fromBufferAttribute(n,x),l.add(c),f.add(c),u.add(c),n.setXYZ(o,l.x,l.y,l.z),n.setXYZ(y,f.x,f.y,f.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(l,f){let u=l.array,c=l.itemSize,h=l.normalized,p=new u.constructor(f.length*c),m=0,o=0;for(let y=0,x=f.length;y<x;y++){l.isInterleavedBufferAttribute?m=f[y]*l.data.stride+l.offset:m=f[y]*c;for(let g=0;g<c;g++)p[o++]=u[m++]}return new Gt(p,c,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let f=s[l],u=e(f,n);t.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let f=[],u=r[l];for(let c=0,h=u.length;c<h;c++){let p=u[c],m=e(p,n);f.push(m)}t.morphAttributes[l]=f}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let u=n[f];e.data.attributes[f]=u.toJSON(e.data)}let s={},r=!1;for(let f in this.morphAttributes){let u=this.morphAttributes[f],c=[];for(let h=0,p=u.length;h<p;h++){let m=u[h];c.push(m.toJSON(e.data))}c.length>0&&(s[f]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(t))}let r=e.morphAttributes;for(let u in r){let c=[],h=r[u];for(let p=0,m=h.length;p<m;p++)c.push(h[p].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,c=a.length;u<c;u++){let h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function kh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var cn=new X,Cs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?fl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ju(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ku(e,this.data.array)}},Jl=new X,kf=new X,Hf=new $e,Dn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jl.subVectors(n,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(Jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gf=0,Nn=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Pi,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let f=r[l];delete f.metadata,a.push(f)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ps=class extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,nr=new X,gs=new X,xs=new X,vs=new _e,ir=new _e,ju=new ft,ya=new X,sr=new X,Ma=new X,Hh=new _e,Kl=new _e,Gh=new _e,Tr=class extends Ut{constructor(e=new Ps){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wr(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Cs(n,3,0,!1)),ms.setAttribute("uv",new Cs(n,2,3,!1))}this.geometry=ms,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),ju.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ba(ya.set(-.5,-.5,0),xs,a,gs,s,r),ba(sr.set(.5,-.5,0),xs,a,gs,s,r),ba(Ma.set(.5,.5,0),xs,a,gs,s,r),Hh.set(0,0),Kl.set(1,0),Gh.set(1,1);let l=e.ray.intersectTriangle(ya,sr,Ma,!1,nr);if(l===null&&(ba(sr.set(-.5,.5,0),xs,a,gs,s,r),Kl.set(0,1),l=e.ray.intersectTriangle(ya,Ma,sr,!1,nr),l===null))return;let f=e.ray.origin.distanceTo(nr);f<e.near||f>e.far||t.push({distance:f,point:nr.clone(),uv:oi.getInterpolation(nr,ya,sr,Ma,Hh,Kl,Gh,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ba(i,e,t,n,s,r){vs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ir.x=r*vs.x-s*vs.y,ir.y=s*vs.x+r*vs.y):ir.copy(vs),i.copy(e),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(ju)}var ai=new X,$l=new X,Sa=new X,wa=new X,Er=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$l.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),wa.copy(this.origin).sub($l);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sa),l=wa.dot(this.direction),f=-wa.dot(Sa),u=wa.lengthSq(),c=Math.abs(1-a*a),h,p,m,o;if(c>0)if(h=a*f-l,p=a*l-f,o=r*c,h>=0)if(p>=-o)if(p<=o){let y=1/c;h*=y,p*=y,m=h*(h+a*p+2*l)+p*(a*h+p+2*f)+u}else p=r,h=Math.max(0,-(a*p+l)),m=-h*h+p*(p+2*f)+u;else p=-r,h=Math.max(0,-(a*p+l)),m=-h*h+p*(p+2*f)+u;else p<=-o?(h=Math.max(0,-(-a*r+l)),p=h>0?-r:Math.min(Math.max(-r,-f),r),m=-h*h+p*(p+2*f)+u):p<=o?(h=0,p=Math.min(Math.max(-r,-f),r),m=p*(p+2*f)+u):(h=Math.max(0,-(a*r+l)),p=h>0?r:Math.min(Math.max(-r,-f),r),m=-h*h+p*(p+2*f)+u);else p=a>0?-r:r,h=Math.max(0,-(a*p+l)),m=-h*h+p*(p+2*f)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($l).addScaledVector(Sa,p),m}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,f=n+a;return f<0?null:l<0?this.at(f,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,f,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),c>=0?(r=(e.min.y-p.y)*c,a=(e.max.y-p.y)*c):(r=(e.max.y-p.y)*c,a=(e.min.y-p.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-p.z)*h,f=(e.max.z-p.z)*h):(l=(e.max.z-p.z)*h,f=(e.min.z-p.z)*h),n>f||l>s)||((l>n||n!==n)&&(n=l),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,f=l.x,u=l.y,c=l.z,h=e.x-a.x,p=e.y-a.y,m=e.z-a.z,o=t.x-a.x,y=t.y-a.y,x=t.z-a.z,g=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(f),T=Math.abs(u),w=Math.abs(c),_,S,L,C,z,B,Z,N,$,P,F,O;if(M>=T&&M>=w?(L=f,B=h,$=o,O=g,f>=0?(_=u,S=c,C=p,z=m,Z=y,N=x,P=v,F=b):(_=c,S=u,C=m,z=p,Z=x,N=y,P=b,F=v)):T>=w?(L=u,B=p,$=y,O=v,u>=0?(_=c,S=f,C=m,z=h,Z=x,N=o,P=b,F=g):(_=f,S=c,C=h,z=m,Z=o,N=x,P=g,F=b)):(L=c,B=m,$=x,O=b,c>=0?(_=f,S=u,C=h,z=p,Z=o,N=y,P=g,F=v):(_=u,S=f,C=p,z=h,Z=y,N=o,P=v,F=g)),L===0)return null;let H=_/L,W=S/L,E=1/L,U=C-H*B,G=z-W*B,D=Z-H*$,I=N-W*$,V=P-H*O,j=F-W*O,Y=V*I-j*D,ie=U*j-G*V,ce=D*G-I*U;if(s){if(Y<0||ie<0||ce<0)return null}else if((Y<0||ie<0||ce<0)&&(Y>0||ie>0||ce>0))return null;let de=Y+ie+ce;if(de===0)return null;let xe=E*(Y*B+ie*$+ce*O);return(de>0?xe<0:xe>0)?null:this.at(xe/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=$r,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vh=new ft,Hi=new Er,Ta=new hi,Wh=new X,Ea=new X,Aa=new X,Ra=new X,jl=new X,Ca=new X,Xh=new X,Pa=new X,ze=class extends Ut{constructor(e=new Ft,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Ca.set(0,0,0);for(let f=0,u=r.length;f<u;f++){let c=l[f],h=r[f];c!==0&&(jl.fromBufferAttribute(h,e),a?Ca.addScaledVector(jl,c):Ca.addScaledVector(jl.sub(t),c))}t.add(Ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Ta.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Ta,Wh)===null||Hi.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Vh.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Vh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,f=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let o=0,y=p.length;o<y;o++){let x=p[o],g=a[x.materialIndex],v=Math.max(x.start,m.start),b=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let M=v,T=b;M<T;M+=3){let w=l.getX(M),_=l.getX(M+1),S=l.getX(M+2);s=Ia(this,g,e,n,u,c,h,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let o=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let x=o,g=y;x<g;x+=3){let v=l.getX(x),b=l.getX(x+1),M=l.getX(x+2);s=Ia(this,a,e,n,u,c,h,v,b,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(a))for(let o=0,y=p.length;o<y;o++){let x=p[o],g=a[x.materialIndex],v=Math.max(x.start,m.start),b=Math.min(f.count,Math.min(x.start+x.count,m.start+m.count));for(let M=v,T=b;M<T;M+=3){let w=M,_=M+1,S=M+2;s=Ia(this,g,e,n,u,c,h,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let o=Math.max(0,m.start),y=Math.min(f.count,m.start+m.count);for(let x=o,g=y;x<g;x+=3){let v=x,b=x+1,M=x+2;s=Ia(this,a,e,n,u,c,h,v,b,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Vf(i,e,t,n,s,r,a,l){let f;if(e.side===Qt?f=n.intersectTriangle(a,r,s,!0,l):f=n.intersectTriangle(s,r,a,e.side===Ci,l),f===null)return null;Pa.copy(l),Pa.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Pa);return u<t.near||u>t.far?null:{distance:u,point:Pa.clone(),object:i}}function Ia(i,e,t,n,s,r,a,l,f,u){i.getVertexPosition(l,Ea),i.getVertexPosition(f,Aa),i.getVertexPosition(u,Ra);let c=Vf(i,e,t,n,Ea,Aa,Ra,Xh);if(c){let h=new X;oi.getBarycoord(Xh,Ea,Aa,Ra,h),s&&(c.uv=oi.getInterpolatedAttribute(s,l,f,u,h,new _e)),r&&(c.uv1=oi.getInterpolatedAttribute(r,l,f,u,h,new _e)),a&&(c.normal=oi.getInterpolatedAttribute(a,l,f,u,h,new X),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let p={a:l,b:f,c:u,normal:new X,materialIndex:0};oi.getNormal(Ea,Aa,Ra,p.normal),c.face=p,c.barycoord=h}return c}var Ar=class extends un{constructor(e=null,t=1,n=1,s,r,a,l,f,u=Jt,c=Jt,h,p){super(null,a,l,f,u,c,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new ft,qh=new ft,La=[],Yh=new Zn,Wf=new ft,rr=new ze,ar=new hi,Un=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Yh.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(Yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),ar.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),qh.multiplyMatrices(n,_s),rr.matrixWorld=qh,rr.raycast(e,La);for(let a=0,l=La.length;a<l;a++){let f=La[a];f.instanceId=r,f.object=this,t.push(f)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Do,En));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,f=s*e;return r[f]=l,r.set(n,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new hi,Xf=new _e(.5,.5),Da=new X,Si=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],f=r[2],u=r[3],c=r[4],h=r[5],p=r[6],m=r[7],o=r[8],y=r[9],x=r[10],g=r[11],v=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(u-a,m-c,g-o,T-v).normalize(),s[1].setComponents(u+a,m+c,g+o,T+v).normalize(),s[2].setComponents(u+l,m+h,g+y,T+b).normalize(),s[3].setComponents(u-l,m-h,g-y,T-b).normalize(),n)s[4].setComponents(f,p,x,M).normalize(),s[5].setComponents(u-f,m-p,g-x,T-M).normalize();else if(s[4].setComponents(u-f,m-p,g-x,T-M).normalize(),t===bn)s[5].setComponents(u+f,m+p,g+x,T+M).normalize();else if(t===Ts)s[5].setComponents(f,p,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=Xf.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zh=new ft,no=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(Zh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wi=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},io=new X,so=new X,Jh=new ft,or=new Er,Na=new hi,Ql=new X,Kh=new X,Ls=class extends Ut{constructor(e=new Ft,t=new wi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)io.fromBufferAttribute(t,s-1),so.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=io.distanceTo(so);e.setAttribute("lineDistance",new St(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Jh.copy(s).invert(),or.copy(e.ray).applyMatrix4(Jh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=l*l,u=this.isLineSegments?2:1,c=n.index,p=n.attributes.position;if(c!==null){let m=Math.max(0,a.start),o=Math.min(c.count,a.start+a.count);for(let y=m,x=o-1;y<x;y+=u){let g=c.getX(y),v=c.getX(y+1),b=Ua(this,e,or,f,g,v,y);b&&t.push(b)}if(this.isLineLoop){let y=c.getX(o-1),x=c.getX(m),g=Ua(this,e,or,f,y,x,o-1);g&&t.push(g)}}else{let m=Math.max(0,a.start),o=Math.min(p.count,a.start+a.count);for(let y=m,x=o-1;y<x;y+=u){let g=Ua(this,e,or,f,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Ua(this,e,or,f,o-1,m,o-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ua(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(io.fromBufferAttribute(l,s),so.fromBufferAttribute(l,r),t.distanceSqToSegment(io,so,Ql,Kh)>n)return;Ql.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Ql);if(!(u<e.near||u>e.far))return{distance:u,point:Kh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var $h=new X,jh=new X,Rr=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$h.fromBufferAttribute(t,s),jh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$h.distanceTo(jh);e.setAttribute("lineDistance",new St(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cr=class extends un{constructor(e=[],t=Ki,n,s,r,a,l,f,u,c){super(e,t,n,s,r,a,l,f,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ti=class extends un{constructor(e,t,n,s,r,a,l,f,u){super(e,t,n,s,r,a,l,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends un{constructor(e,t,n=On,s,r,a,l=Jt,f=Jt,u,c=ci,h=1){if(c!==ci&&c!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,a,l,f,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pr=class extends ui{constructor(e,t=On,n=Ki,s,r,a=Jt,l=Jt,f,u=ci){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,l,f,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ht=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let f=[],u=[],c=[],h=[],p=0,m=0;o("z","y","x",-1,-1,n,t,e,a,r,0),o("z","y","x",1,-1,n,t,-e,a,r,1),o("x","z","y",1,1,e,n,t,s,a,2),o("x","z","y",1,-1,e,n,-t,s,a,3),o("x","y","z",1,-1,e,t,n,s,r,4),o("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2));function o(y,x,g,v,b,M,T,w,_,S,L){let C=M/_,z=T/S,B=M/2,Z=T/2,N=w/2,$=_+1,P=S+1,F=0,O=0,H=new X;for(let W=0;W<P;W++){let E=W*z-Z;for(let U=0;U<$;U++){let G=U*C-B;H[y]=G*v,H[x]=E*b,H[g]=N,u.push(H.x,H.y,H.z),H[y]=0,H[x]=0,H[g]=w>0?1:-1,c.push(H.x,H.y,H.z),h.push(U/_),h.push(1-W/S),F+=1}}for(let W=0;W<S;W++)for(let E=0;E<_;E++){let U=p+E+$*W,G=p+E+$*(W+1),D=p+(E+1)+$*(W+1),I=p+(E+1)+$*W;f.push(U,G,I),f.push(G,D,I),O+=6}l.addGroup(m,O,L),m+=O,p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Lr=class i extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],f=[],u=new X,c=new _e;a.push(0,0,0),l.push(0,0,1),f.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let m=n+h/t*s;u.x=e*Math.cos(m),u.y=e*Math.sin(m),a.push(u.x,u.y,u.z),l.push(0,0,1),c.x=(a[p]/e+1)/2,c.y=(a[p+1]/e+1)/2,f.push(c.x,c.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:f};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],h=[],p=[],m=[],o=0,y=[],x=n/2,g=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(m,2));function v(){let M=new X,T=new X,w=0,_=(t-e)/n;for(let S=0;S<=r;S++){let L=[],C=S/r,z=C*(t-e)+e;for(let B=0;B<=s;B++){let Z=B/s,N=Z*f+l,$=Math.sin(N),P=Math.cos(N);T.x=z*$,T.y=-C*n+x,T.z=z*P,h.push(T.x,T.y,T.z),M.set($,_,P).normalize(),p.push(M.x,M.y,M.z),m.push(Z,1-C),L.push(o++)}y.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let C=y[L][S],z=y[L+1][S],B=y[L+1][S+1],Z=y[L][S+1];(e>0||L!==0)&&(c.push(C,z,Z),w+=3),(t>0||L!==r-1)&&(c.push(z,B,Z),w+=3)}u.addGroup(g,w,0),g+=w}function b(M){let T=o,w=new _e,_=new X,S=0,L=M===!0?e:t,C=M===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,x*C,0),p.push(0,C,0),m.push(.5,.5),o++;let z=o;for(let B=0;B<=s;B++){let N=B/s*f+l,$=Math.cos(N),P=Math.sin(N);_.x=L*P,_.y=x*C,_.z=L*$,h.push(_.x,_.y,_.z),p.push(0,C,0),w.x=$*.5+.5,w.y=P*.5*C+.5,m.push(w.x,w.y),o++}for(let B=0;B<s;B++){let Z=T+B,N=z+B;M===!0?c.push(N,N+1,Z):c.push(N+1,N,Z),S+=3}u.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zn=class i extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ro=class i extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),u(n),c(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let b=new X,M=new X,T=new X;for(let w=0;w<t.length;w+=3)m(t[w+0],b),m(t[w+1],M),m(t[w+2],T),f(b,M,T,v)}function f(v,b,M,T){let w=T+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let L=v.clone().lerp(M,S/w),C=b.clone().lerp(M,S/w),z=w-S;for(let B=0;B<=z;B++)B===0&&S===w?_[S][B]=L:_[S][B]=L.clone().lerp(C,B/z)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){let C=Math.floor(L/2);L%2===0?(p(_[S][C+1]),p(_[S+1][C]),p(_[S][C])):(p(_[S][C+1]),p(_[S+1][C+1]),p(_[S+1][C]))}}function u(v){let b=new X;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function c(){let v=new X;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=x(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(M,1-T)}o(),h()}function h(){for(let v=0;v<a.length;v+=6){let b=a[v+0],M=a[v+2],T=a[v+4],w=Math.max(b,M,T),_=Math.min(b,M,T);w>.9&&_<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function m(v,b){let M=v*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function o(){let v=new X,b=new X,M=new X,T=new X,w=new _e,_=new _e,S=new _e;for(let L=0,C=0;L<r.length;L+=9,C+=6){v.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),w.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),T.copy(v).add(b).add(M).divideScalar(3);let z=x(T);y(w,C+0,v,z),y(_,C+2,b,z),y(S,C+4,M,z)}}function y(v,b,M,T){T<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,f=r-1,u;for(;l<=f;)if(s=Math.floor(l+(f-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)f=s-1;else{f=s;break}if(s=f,n[s]===a)return s/(r-1);let c=n[s],p=n[s+1]-c,m=(a-c)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),f=t||(a.isVector2?new _e:new X);return f.copy(l).sub(a).normalize(),f}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,s=[],r=[],a=[],l=new X,f=new ft;for(let m=0;m<=e;m++){let o=m/e;s[m]=this.getTangentAt(o,new X)}r[0]=new X,a[0]=new X;let u=Number.MAX_VALUE,c=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),p<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let o=Math.acos(at(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(f.makeRotationAxis(l,o))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(at(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(m=-m);for(let o=1;o<=e;o++)r[o].applyMatrix4(f.makeRotationAxis(s[o],m*o)),a[o].crossVectors(s[o],r[o])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=f}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,f=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=f-this.aX,m=u-this.aY;f=p*c-m*h+this.aX,u=p*h+m*c+this.aY}return n.set(f,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ao=class extends Ds{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let i=0,e=0,t=0,n=0;function s(r,a,l,f){i=r,e=l,t=-3*r+3*a-2*l-f,n=2*r-2*a+l+f}return{initCatmullRom:function(r,a,l,f,u){s(a,l,u*(l-r),u*(f-a))},initNonuniformCatmullRom:function(r,a,l,f,u,c,h){let p=(a-r)/u-(l-r)/(u+c)+(l-a)/c,m=(l-a)/c-(f-a)/(c+h)+(f-l)/h;p*=c,m*=c,s(a,l,p,m)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Qh=new X,eu=new X,ec=new Hc,tc=new Hc,nc=new Hc,oo=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),f=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:f===0&&l===r-1&&(l=r-2,f=1);let u,c;this.closed||l>0?u=s[(l-1)%r]:(eu.subVectors(s[0],s[1]).add(s[0]),u=eu);let h=s[l%r],p=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(Qh.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Qh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,o=Math.pow(u.distanceToSquared(h),m),y=Math.pow(h.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(c),m);y<1e-4&&(y=1),o<1e-4&&(o=y),x<1e-4&&(x=y),ec.initNonuniformCatmullRom(u.x,h.x,p.x,c.x,o,y,x),tc.initNonuniformCatmullRom(u.y,h.y,p.y,c.y,o,y,x),nc.initNonuniformCatmullRom(u.z,h.z,p.z,c.z,o,y,x)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(u.x,h.x,p.x,c.x,this.tension),tc.initCatmullRom(u.y,h.y,p.y,c.y,this.tension),nc.initCatmullRom(u.z,h.z,p.z,c.z,this.tension));return n.set(ec.calc(f),tc.calc(f),nc.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,f=i*l;return(2*t-2*n+r+a)*f+(-3*t+3*n-2*r-a)*l+r*i+t}function qf(i,e){let t=1-i;return t*t*e}function Yf(i,e){return 2*(1-i)*i*e}function Zf(i,e){return i*i*e}function hr(i,e,t,n){return qf(i,e)+Yf(i,t)+Zf(i,n)}function Jf(i,e){let t=1-i;return t*t*t*e}function Kf(i,e){let t=1-i;return 3*t*t*i*e}function $f(i,e){return 3*(1-i)*i*i*e}function jf(i,e){return i*i*i*e}function ur(i,e,t,n,s){return Jf(i,e)+Kf(i,t)+$f(i,n)+jf(i,s)}var Dr=class extends _n{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ur(e,s.x,r.x,a.x,l.x),ur(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends _n{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ur(e,s.x,r.x,a.x,l.x),ur(e,s.y,r.y,a.y,l.y),ur(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nr=class extends _n{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends _n{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends _n{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends _n{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y),hr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,f=s[a===0?a:a-1],u=s[a],c=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(tu(l,f.x,u.x,c.x,h.x),tu(l,f.y,u.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},lc=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:oo,CubicBezierCurve:Dr,CubicBezierCurve3:lo,EllipseCurve:Ds,LineCurve:Nr,LineCurve3:co,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:ho,SplineCurve:zr}),uo=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],f=l.getLength(),u=f===0?0:1-a/f;return l.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,f=a.getPoints(l);for(let u=0;u<f.length;u++){let c=f[u];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fr=class extends uo{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Nr(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ur(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Dr(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+l,t+f,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,f){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,n,s,r,a,l,f),this}absellipse(e,t,n,s,r,a,l,f){let u=new Ds(e,t,n,s,r,a,l,f);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ns=class extends Fr{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fr().fromJSON(s))}return this}};function Qf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,f,u;if(n&&(r=sp(i,e,r,t)),i.length>80*t){l=i[0],f=i[1];let c=l,h=f;for(let p=t;p<s;p+=t){let m=i[p],o=i[p+1];m<l&&(l=m),o<f&&(f=o),m>c&&(c=m),o>h&&(h=o)}u=Math.max(c-l,h-f),u=u!==0?32767/u:0}return Or(r,a,t,l,f,u,0),a}function Qu(i,e,t,n,s){let r;if(s===mp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=nu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=nu(a/n|0,i[a],i[a+1],r);return r&&Us(r,r.next)&&(kr(r),r=r.next),r}function Wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||Pt(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let f=i.prev,u=i.next;if(r?tp(i,n,s,r):ep(i)){e.push(f.i,i.i,u.i),kr(i),i=u.next,l=u.next;continue}if(i=u,i===l){a?a===1?(i=np(Wi(i),e),Or(i,e,t,n,s,r,2)):a===2&&ip(i,e,t,n,s,r):Or(Wi(i),e,t,n,s,r,1);break}}}function ep(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,f=t.y,u=n.y,c=Math.min(s,r,a),h=Math.min(l,f,u),p=Math.max(s,r,a),m=Math.max(l,f,u),o=n.next;for(;o!==e;){if(o.x>=c&&o.x<=p&&o.y>=h&&o.y<=m&&lr(s,l,r,f,a,u,o.x,o.y)&&Pt(o.prev,o,o.next)>=0)return!1;o=o.next}return!0}function tp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let l=s.x,f=r.x,u=a.x,c=s.y,h=r.y,p=a.y,m=Math.min(l,f,u),o=Math.min(c,h,p),y=Math.max(l,f,u),x=Math.max(c,h,p),g=cc(m,o,e,t,n),v=cc(y,x,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=g&&M&&M.z<=v;){if(b.x>=m&&b.x<=y&&b.y>=o&&b.y<=x&&b!==s&&b!==a&&lr(l,c,f,h,u,p,b.x,b.y)&&Pt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=m&&M.x<=y&&M.y>=o&&M.y<=x&&M!==s&&M!==a&&lr(l,c,f,h,u,p,M.x,M.y)&&Pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=m&&b.x<=y&&b.y>=o&&b.y<=x&&b!==s&&b!==a&&lr(l,c,f,h,u,p,b.x,b.y)&&Pt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=m&&M.x<=y&&M.y>=o&&M.y<=x&&M!==s&&M!==a&&lr(l,c,f,h,u,p,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function np(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Us(n,s)&&td(n,t,t.next,s)&&Br(n,s)&&Br(s,n)&&(e.push(n.i,t.i,s.i),kr(t),kr(t.next),t=i=s),t=t.next}while(t!==i);return Wi(t)}function ip(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&dp(a,l)){let f=nd(a,l);a=Wi(a,a.next),f=Wi(f,f.next),Or(a,e,t,n,s,r,0),Or(f,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function sp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,f=r<a-1?e[r+1]*n:i.length,u=Qu(i,l,f,n,!1);u===u.next&&(u.steiner=!0),s.push(up(u))}s.sort(rp);for(let r=0;r<s.length;r++)t=ap(s[r],t);return t}function rp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ap(i,e){let t=op(i,e);if(!t)return e;let n=nd(t,i);return Wi(n,n.next),Wi(t,t.next)}function op(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Us(i,t))return t;do{if(Us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,f=a.x,u=a.y,c=1/0;t=a;do{if(n>=t.x&&t.x>=f&&n!==t.x&&ed(s<u?n:r,s,f,u,s<u?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Br(t,i)&&(h<c||h===c&&(t.x>a.x||t.x===a.x&&lp(a,t)))&&(a=t,c=h)}t=t.next}while(t!==l);return a}function lp(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function cp(i,e,t,n){let s=i;do s.z===0&&(s.z=cc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hp(s)}function hp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let u=0;u<t&&(l++,a=a.nextZ,!!a);u++);let f=t;for(;l>0||f>0&&a;)l!==0&&(f===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function cc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function up(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ed(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function lr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&ed(i,e,t,n,s,r,a,l)}function dp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fp(i,e)&&(Br(i,e)&&Br(e,i)&&pp(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Us(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Us(i,e){return i.x===e.x&&i.y===e.y}function td(i,e,t,n){let s=Fa(Pt(i,e,t)),r=Fa(Pt(i,e,n)),a=Fa(Pt(t,n,i)),l=Fa(Pt(t,n,e));return!!(s!==r&&a!==l||s===0&&za(i,t,e)||r===0&&za(i,n,e)||a===0&&za(t,i,n)||l===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fa(i){return i>0?1:i<0?-1:0}function fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&td(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Br(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function pp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nd(i,e){let t=hc(i.i,i.x,i.y),n=hc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nu(i,e,t,n){let s=hc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var uc=class{static triangulate(e,t,n=2){return Qf(e,t,n)}},Vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];iu(e),su(n,e);let a=e.length;t.forEach(iu);for(let f=0;f<t.length;f++)s.push(a),a+=t[f].length,su(n,t[f]);let l=uc.triangulate(n,s);for(let f=0;f<l.length;f+=3)r.push(l.slice(f,f+3));return r}};function iu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function su(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hr=class i extends Ft{constructor(e=new Ns([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,f=e.length;l<f;l++){let u=e[l];a(u)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(l){let f=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,o=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:gp,b,M=!1,T,w,_,S;if(g){b=g.getSpacedPoints(c),M=!0,p=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(c,ne),w=new X,_=new X,S=new X}p||(x=0,m=0,o=0,y=0);let L=l.extractPoints(u),C=L.shape,z=L.holes;if(!Vi.isClockWise(C)){C=C.reverse();for(let ne=0,pe=z.length;ne<pe;ne++){let me=z[ne];Vi.isClockWise(me)&&(z[ne]=me.reverse())}}function Z(ne){let me=10000000000000001e-36,Ie=ne[0];for(let fe=1;fe<=ne.length;fe++){let Fe=fe%ne.length,Be=ne[Fe],it=Be.x-Ie.x,rt=Be.y-Ie.y,ut=it*it+rt*rt,K=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ie.x),Math.abs(Ie.y)),Lt=me*K*K;if(ut<=Lt){ne.splice(Fe,1),fe--;continue}Ie=Be}}Z(C),z.forEach(Z);let N=z.length,$=C;for(let ne=0;ne<N;ne++){let pe=z[ne];C=C.concat(pe)}function P(ne,pe,me){return pe||Ze("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,me)}let F=C.length;function O(ne,pe,me){let Ie,fe,Fe,Be=ne.x-pe.x,it=ne.y-pe.y,rt=me.x-ne.x,ut=me.y-ne.y,K=Be*Be+it*it,Lt=Be*ut-it*rt;if(Math.abs(Lt)>Number.EPSILON){let st=Math.sqrt(K),wt=Math.sqrt(rt*rt+ut*ut),Re=pe.x-it/st,Dt=pe.y+Be/st,qe=me.x-ut/wt,Ke=me.y+rt/wt,k=((qe-Re)*ut-(Ke-Dt)*rt)/(Be*ut-it*rt);Ie=Re+Be*k-ne.x,fe=Dt+it*k-ne.y;let A=Ie*Ie+fe*fe;if(A<=2)return new _e(Ie,fe);Fe=Math.sqrt(A/2)}else{let st=!1;Be>Number.EPSILON?rt>Number.EPSILON&&(st=!0):Be<-Number.EPSILON?rt<-Number.EPSILON&&(st=!0):Math.sign(it)===Math.sign(ut)&&(st=!0),st?(Ie=-it,fe=Be,Fe=Math.sqrt(K)):(Ie=Be,fe=it,Fe=Math.sqrt(K/2))}return new _e(Ie/Fe,fe/Fe)}let H=[];for(let ne=0,pe=$.length,me=pe-1,Ie=ne+1;ne<pe;ne++,me++,Ie++)me===pe&&(me=0),Ie===pe&&(Ie=0),H[ne]=O($[ne],$[me],$[Ie]);let W=[],E,U=H.concat();for(let ne=0,pe=N;ne<pe;ne++){let me=z[ne];E=[];for(let Ie=0,fe=me.length,Fe=fe-1,Be=Ie+1;Ie<fe;Ie++,Fe++,Be++)Fe===fe&&(Fe=0),Be===fe&&(Be=0),E[Ie]=O(me[Ie],me[Fe],me[Be]);W.push(E),U=U.concat(E)}let G;if(x===0)G=Vi.triangulateShape($,z);else{let ne=[],pe=[];for(let me=0;me<x;me++){let Ie=me/x,fe=m*Math.cos(Ie*Math.PI/2),Fe=o*Math.sin(Ie*Math.PI/2)+y;for(let Be=0,it=$.length;Be<it;Be++){let rt=P($[Be],H[Be],Fe);ie(rt.x,rt.y,-fe),Ie===0&&ne.push(rt)}for(let Be=0,it=N;Be<it;Be++){let rt=z[Be];E=W[Be];let ut=[];for(let K=0,Lt=rt.length;K<Lt;K++){let st=P(rt[K],E[K],Fe);ie(st.x,st.y,-fe),Ie===0&&ut.push(st)}Ie===0&&pe.push(ut)}}G=Vi.triangulateShape(ne,pe)}let D=G.length,I=o+y;for(let ne=0;ne<F;ne++){let pe=p?P(C[ne],U[ne],I):C[ne];M?(_.copy(T.normals[0]).multiplyScalar(pe.x),w.copy(T.binormals[0]).multiplyScalar(pe.y),S.copy(b[0]).add(_).add(w),ie(S.x,S.y,S.z)):ie(pe.x,pe.y,0)}for(let ne=1;ne<=c;ne++)for(let pe=0;pe<F;pe++){let me=p?P(C[pe],U[pe],I):C[pe];M?(_.copy(T.normals[ne]).multiplyScalar(me.x),w.copy(T.binormals[ne]).multiplyScalar(me.y),S.copy(b[ne]).add(_).add(w),ie(S.x,S.y,S.z)):ie(me.x,me.y,h/c*ne)}for(let ne=x-1;ne>=0;ne--){let pe=ne/x,me=m*Math.cos(pe*Math.PI/2),Ie=o*Math.sin(pe*Math.PI/2)+y;for(let fe=0,Fe=$.length;fe<Fe;fe++){let Be=P($[fe],H[fe],Ie);ie(Be.x,Be.y,h+me)}for(let fe=0,Fe=z.length;fe<Fe;fe++){let Be=z[fe];E=W[fe];for(let it=0,rt=Be.length;it<rt;it++){let ut=P(Be[it],E[it],Ie);M?ie(ut.x,ut.y+b[c-1].y,b[c-1].x+me):ie(ut.x,ut.y,h+me)}}}V(),j();function V(){let ne=s.length/3;if(p){let pe=0,me=F*pe;for(let Ie=0;Ie<D;Ie++){let fe=G[Ie];ce(fe[2]+me,fe[1]+me,fe[0]+me)}pe=c+x*2,me=F*pe;for(let Ie=0;Ie<D;Ie++){let fe=G[Ie];ce(fe[0]+me,fe[1]+me,fe[2]+me)}}else{for(let pe=0;pe<D;pe++){let me=G[pe];ce(me[2],me[1],me[0])}for(let pe=0;pe<D;pe++){let me=G[pe];ce(me[0]+F*c,me[1]+F*c,me[2]+F*c)}}n.addGroup(ne,s.length/3-ne,0)}function j(){let ne=s.length/3,pe=0;Y($,pe),pe+=$.length;for(let me=0,Ie=z.length;me<Ie;me++){let fe=z[me];Y(fe,pe),pe+=fe.length}n.addGroup(ne,s.length/3-ne,1)}function Y(ne,pe){let me=ne.length;for(;--me>=0;){let Ie=me,fe=me-1;fe<0&&(fe=ne.length-1);for(let Fe=0,Be=c+x*2;Fe<Be;Fe++){let it=F*Fe,rt=F*(Fe+1),ut=pe+Ie+it,K=pe+fe+it,Lt=pe+fe+rt,st=pe+Ie+rt;de(ut,K,Lt,st)}}}function ie(ne,pe,me){f.push(ne),f.push(pe),f.push(me)}function ce(ne,pe,me){xe(ne),xe(pe),xe(me);let Ie=s.length/3,fe=v.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);Ae(fe[0]),Ae(fe[1]),Ae(fe[2])}function de(ne,pe,me,Ie){xe(ne),xe(pe),xe(Ie),xe(pe),xe(me),xe(Ie);let fe=s.length/3,Fe=v.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Ae(Fe[0]),Ae(Fe[1]),Ae(Fe[3]),Ae(Fe[1]),Ae(Fe[2]),Ae(Fe[3])}function xe(ne){s.push(f[ne*3+0]),s.push(f[ne*3+1]),s.push(f[ne*3+2])}function Ae(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new lc[s.type]().fromJSON(s)),new i(n,e.options)}},gp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],f=e[n*3+1],u=e[s*3],c=e[s*3+1];return[new _e(r,a),new _e(l,f),new _e(u,c)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],f=e[t*3+2],u=e[n*3],c=e[n*3+1],h=e[n*3+2],p=e[s*3],m=e[s*3+1],o=e[s*3+2],y=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(l-c)<Math.abs(a-u)?[new _e(a,1-f),new _e(u,1-h),new _e(p,1-o),new _e(y,1-g)]:[new _e(l,1-f),new _e(c,1-h),new _e(m,1-o),new _e(x,1-g)]}};function xp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Gr=class i extends ro{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},an=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),f=Math.floor(s),u=l+1,c=f+1,h=e/l,p=t/f,m=[],o=[],y=[],x=[];for(let g=0;g<c;g++){let v=g*p-a;for(let b=0;b<u;b++){let M=b*h-r;o.push(M,-v,0),y.push(0,0,1),x.push(b/l),x.push(1-g/f)}}for(let g=0;g<f;g++)for(let v=0;v<l;v++){let b=v+u*g,M=v+u*(g+1),T=v+1+u*(g+1),w=v+1+u*g;m.push(b,M,w),m.push(M,T,w)}this.setIndex(m),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xi=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(a+l,Math.PI),u=0,c=[],h=new X,p=new X,m=[],o=[],y=[],x=[];for(let g=0;g<=n;g++){let v=[],b=g/n,M=a+b*l,T=e*Math.cos(M),w=Math.sqrt(e*e-T*T),_=0;g===0&&a===0?_=.5/t:g===n&&f===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let L=S/t,C=s+L*r;h.x=-w*Math.cos(C),h.y=T,h.z=w*Math.sin(C),o.push(h.x,h.y,h.z),p.copy(h).normalize(),y.push(p.x,p.y,p.z),x.push(L+_,1-b),v.push(u++)}c.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let b=c[g][v+1],M=c[g][v],T=c[g+1][v],w=c[g+1][v+1];(g!==0||a>0)&&m.push(b,M,w),(g!==n-1||f<Math.PI)&&m.push(M,T,w)}this.setIndex(m),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ru(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ru(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let s in n)e[s]=n[s]}return e}function ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var id={clone:ji,merge:on},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fo=class extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Vr=class extends Nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=$r,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gt=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=$r,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},po=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mo=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],f=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ac:r=e,l=2*t-n;break;case oc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(f===void 0)switch(this.getSettings_().endingEnd){case ac:a=e,f=2*n-t;break;case oc:a=1,f=n+s[1]-s[0];break;default:a=e-1,f=t}let u=(n-t)*.5,c=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(f-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,f=e*l,u=f-l,c=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,o=(n-t)/(s-t),y=o*o,x=y*o,g=-p*x+2*p*y-p*o,v=(1+p)*x+(-1.5-2*p)*y+(-.5+p)*o+1,b=(-1-m)*x+(1.5+m)*y+.5*o,M=m*x-m*y;for(let T=0;T!==l;++T)r[T]=g*a[c+T]+v*a[u+T]+b*a[f+T]+M*a[h+T];return r}},xo=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,f=e*l,u=f-l,c=(n-t)/(s-t),h=1-c;for(let p=0;p!==l;++p)r[p]=a[u+p]*h+a[f+p]*c;return r}},vo=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_o=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,f=e*l,u=f-l,c=this.inTangents,h=this.outTangents;if(!c||!h){let o=(n-t)/(s-t),y=1-o;for(let x=0;x!==l;++x)r[x]=a[u+x]*y+a[f+x]*o;return r}let p=l*2,m=e-1;for(let o=0;o!==l;++o){let y=a[u+o],x=a[f+o],g=m*p+o*2,v=h[g],b=h[g+1],M=e*p+o*2,T=c[M],w=c[M+1],_=bp(n,t,v,T,s);r[o]=sd(_,y,b,w,x)}return r}};function sd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=sd(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let f=Mp(r,e,t,n,s);if(Math.abs(f)<1e-10)break;r=Math.max(0,Math.min(1,r-l/f))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oa(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case sc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oa(this.settings)&&(au(this.settings.inTangents,e),au(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oa(this.settings)&&(ou(this.settings.inTangents,e),ou(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let f=n[l];if(typeof f=="number"&&isNaN(f)){Ze("KeyframeTrack: Time is not a valid number.",this,l,f),e=!1;break}if(a!==null&&a>f){Ze("KeyframeTrack: Out of order keys.",this,l,f,a),e=!1;break}a=f}if(s!==void 0&&Tf(s))for(let l=0,f=s.length;l!==f;++l){let u=s[l];if(isNaN(u)){Ze("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1,a=1;for(let l=1;l<r;++l){let f=!1,u=e[l],c=e[l+1];if(u!==c&&(l!==1||u!==e[0]))if(s)f=!0;else{let h=l*n,p=h-n,m=h+n;for(let o=0;o!==n;++o){let y=t[h+o];if(y!==t[p+o]||y!==t[m+o]){f=!0;break}}}if(f){if(l!==a){e[a]=e[l];let h=l*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,f=a*n,u=0;u!==n;++u)t[f+u]=t[l+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function au(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ja;var Ai=class extends yn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=dr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="color";var Mo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="number";var bo=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,f=(n-t)/(s-t),u=e*l;for(let c=u+l;u!==c;u+=4)Sn.slerpFlat(r,0,a,u-l,a,u,f);return r}},Wr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends yn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=dr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="vector";var wo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,f,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,p=u.length;h<p;h+=2){let m=u[h],o=u[h+1];if(m.global&&(m.lastIndex=0),m.test(c))return o}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new wo,To=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xr=class extends qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ic=new ft,lu=new X,cu=new X,zs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lu.setFromMatrixPosition(e.matrixWorld),t.position.copy(lu),cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ic,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,f=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+f,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+f,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),t.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ba=new X,ka=new Sn,Wn=new X,qr=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,ka,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ba,ka,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new X,hu=new _e,uu=new _e,$t=class extends qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,hu,uu),t.subVectors(uu,hu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Il*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/f,t-=a.offsetY*n/u,s*=a.width/f,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dc=class extends zs{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Yi=class extends qi{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fc=class extends zs{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Yr=class extends qi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zr=class extends qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=c*this.view.offsetY,f=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pc=class extends zs{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ms=-90,bs=1,Os=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Ms,bs,e,t);s.layers=this.layers,this.add(s);let r=new $t(Ms,bs,e,t);r.layers=this.layers,this.add(r);let a=new $t(Ms,bs,e,t);a.layers=this.layers,this.add(a);let l=new $t(Ms,bs,e,t);l.layers=this.layers,this.add(l);let f=new $t(Ms,bs,e,t);f.layers=this.layers,this.add(f);let u=new $t(Ms,bs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,f]=t;for(let u of t)this.remove(u);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,f,u,c]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),o=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,p,m),e.xr.enabled=o,n.texture.needsPMREMUpdate=!0}},Eo=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vc="\\[\\]\\.:\\/",Sp=new RegExp("["+Vc+"]","g"),Wc="[^"+Vc+"]",wp="[^"+Vc.replace("\\.","")+"]",Tp=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Ep=/(WCOD+)?/.source.replace("WCOD",wp),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),Rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Cp=new RegExp("^"+Tp+Ep+Ap+Rp+"$"),Pp=["material","materials","bones","map"],mc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let f=n(l.children);if(f)return f}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=mc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xv=new Float32Array(1);var Jr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ye("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var gc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Xc(i,e,t,n){let s=Ip(n);switch(t){case Nc:return i*e;case Do:return i*e/s.components*s.byteLength;case No:return i*e/s.components*s.byteLength;case Ii:return i*e*2/s.components*s.byteLength;case Uo:return i*e*2/s.components*s.byteLength;case Uc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case zo:return i*e*4/s.components*s.byteLength;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:case ko:return Math.max(i,16)*Math.max(e,8)/4;case Fo:case Bo:return Math.max(i,8)*Math.max(e,8)/2;case Ho:case Go:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case ia:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sa:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ip(i){switch(i){case pn:case Pc:return{byteLength:1,components:1};case Hs:case Ic:case Bn:return{byteLength:2,components:1};case Io:case Lo:return{byteLength:2,components:4};case On:case Po:case En:return{byteLength:4,components:1};case Lc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ad(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fp(i){let e=new WeakMap;function t(l,f){let u=l.array,c=l.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(f,p),i.bufferData(f,u,c),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,f,u){let c=f.array,h=f.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,c);else{h.sort((m,o)=>m.start-o.start);let p=0;for(let m=1;m<h.length;m++){let o=h[p],y=h[m];y.start<=o.start+o.count+1?o.count=Math.max(o.count,y.start+y.count-o.start):(++p,h[p]=y)}h.length=p+1;for(let m=0,o=h.length;m<o;m++){let y=h[m];i.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=e.get(l);f&&(i.deleteBuffer(f.buffer),e.delete(l))}function a(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=e.get(l);(!c||c.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,f));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,f),u.version=l.version}}return{get:s,remove:r,update:a}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Um=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform float backgroundBlurriness;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,W0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,lg=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:kp,alphamap_pars_fragment:Hp,alphatest_fragment:Gp,alphatest_pars_fragment:Vp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:Zp,beginnormal_vertex:Jp,bsdfs:Kp,iridescence_fragment:$p,bumpmap_pars_fragment:jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:tm,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:am,common:om,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:dm,colorspace_fragment:fm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:xm,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Cm,envmap_vertex:_m,fog_vertex:ym,fog_pars_vertex:Mm,fog_fragment:bm,fog_pars_fragment:Sm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Tm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:Am,lights_pars_begin:Rm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Im,lights_phong_fragment:Lm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Nm,lights_physical_pars_fragment:Um,lights_fragment_begin:zm,lights_fragment_maps:Fm,lights_fragment_end:Om,lightprobes_pars_fragment:Bm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Vm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Km,morphcolor_vertex:$m,morphnormal_vertex:jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:e0,normal_fragment_begin:t0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:l0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:h0,opaque_fragment:u0,packing:d0,premultiplied_alpha_fragment:f0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:y0,shadowmap_vertex:M0,shadowmask_pars_fragment:b0,skinbase_vertex:S0,skinning_pars_vertex:w0,skinning_vertex:T0,skinnormal_vertex:E0,specularmap_fragment:A0,specularmap_pars_fragment:R0,tonemapping_fragment:C0,tonemapping_pars_fragment:P0,transmission_fragment:I0,transmission_pars_fragment:L0,uv_pars_fragment:D0,uv_pars_vertex:N0,uv_vertex:U0,worldpos_vertex:z0,background_vert:F0,background_frag:O0,backgroundCube_vert:B0,backgroundCube_frag:k0,cube_vert:H0,cube_frag:G0,depth_vert:V0,depth_frag:W0,distance_vert:X0,distance_frag:q0,equirect_vert:Y0,equirect_frag:Z0,linedashed_vert:J0,linedashed_frag:K0,meshbasic_vert:$0,meshbasic_frag:j0,meshlambert_vert:Q0,meshlambert_frag:eg,meshmatcap_vert:tg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},De={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},$n={basic:{uniforms:on([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:on([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:on([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:on([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:on([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ve(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:on([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:on([De.points,De.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:on([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:on([De.common,De.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:on([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:on([De.sprite,De.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:on([De.common,De.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:on([De.lights,De.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};$n.physical={uniforms:on([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var pl={r:0,b:0,g:0},xg=new ft,Rd=new $e;Rd.set(-1,0,0,0,1,0,0,0,1);function vg(i,e,t,n,s,r){let a=new Ve(0),l=s===!0?0:1,f,u,c=null,h=0,p=null;function m(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let M=v.backgroundBlurriness>0;b=e.get(b,M)}return b}function o(v){let b=!1,M=m(v);M===null?x(a,l):M&&M.isColor&&(x(M,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,b){let M=m(b);M&&M.isCubeTexture?(u===void 0&&(u=new ze(new ht(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:ji($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Rd),u.material.toneMapped=ct.getTransfer(M.colorSpace)!==_t,(c!==M||h!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,c=M,h=M.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(f===void 0&&(f=new ze(new an(2,2),new wn({name:"BackgroundMaterial",uniforms:ji($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=M,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.toneMapped=ct.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),f.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,c=M,h=M.version,p=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null))}function x(v,b){v.getRGB(pl,Gc(i)),t.buffers.color.setClear(pl.r,pl.g,pl.b,b,r)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),l=b,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,x(a,l)},render:o,addToRenderList:y,dispose:g}}function _g(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function l(z,B,Z,N,$){let P=!1,F=h(z,N,Z,B);r!==F&&(r=F,u(r.object)),P=m(z,N,Z,$),P&&o(z,N,Z,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,M(z,B,Z,N),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function f(){return i.createVertexArray()}function u(z){return i.bindVertexArray(z)}function c(z){return i.deleteVertexArray(z)}function h(z,B,Z,N){let $=N.wireframe===!0,P=n[B.id];P===void 0&&(P={},n[B.id]=P);let F=z.isInstancedMesh===!0?z.id:0,O=P[F];O===void 0&&(O={},P[F]=O);let H=O[Z.id];H===void 0&&(H={},O[Z.id]=H);let W=H[$];return W===void 0&&(W=p(f()),H[$]=W),W}function p(z){let B=[],Z=[],N=[];for(let $=0;$<t;$++)B[$]=0,Z[$]=0,N[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:N,object:z,attributes:{},index:null}}function m(z,B,Z,N){let $=r.attributes,P=B.attributes,F=0,O=Z.getAttributes();for(let H in O)if(O[H].location>=0){let E=$[H],U=P[H];if(U===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(U=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(U=z.instanceColor)),E===void 0||E.attribute!==U||U&&E.data!==U.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function o(z,B,Z,N){let $={},P=B.attributes,F=0,O=Z.getAttributes();for(let H in O)if(O[H].location>=0){let E=P[H];E===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(E=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(E=z.instanceColor));let U={};U.attribute=E,E&&E.data&&(U.data=E.data),$[H]=U,F++}r.attributes=$,r.attributesNum=F,r.index=N}function y(){let z=r.newAttributes;for(let B=0,Z=z.length;B<Z;B++)z[B]=0}function x(z){g(z,0)}function g(z,B){let Z=r.newAttributes,N=r.enabledAttributes,$=r.attributeDivisors;Z[z]=1,N[z]===0&&(i.enableVertexAttribArray(z),N[z]=1),$[z]!==B&&(i.vertexAttribDivisor(z,B),$[z]=B)}function v(){let z=r.newAttributes,B=r.enabledAttributes;for(let Z=0,N=B.length;Z<N;Z++)B[Z]!==z[Z]&&(i.disableVertexAttribArray(Z),B[Z]=0)}function b(z,B,Z,N,$,P,F){F===!0?i.vertexAttribIPointer(z,B,Z,$,P):i.vertexAttribPointer(z,B,Z,N,$,P)}function M(z,B,Z,N){y();let $=N.attributes,P=Z.getAttributes(),F=B.defaultAttributeValues;for(let O in P){let H=P[O];if(H.location>=0){let W=$[O];if(W===void 0&&(O==="instanceMatrix"&&z.instanceMatrix&&(W=z.instanceMatrix),O==="instanceColor"&&z.instanceColor&&(W=z.instanceColor)),W!==void 0){let E=W.normalized,U=W.itemSize,G=e.get(W);if(G===void 0)continue;let D=G.buffer,I=G.type,V=G.bytesPerElement,j=I===i.INT||I===i.UNSIGNED_INT||W.gpuType===Po;if(W.isInterleavedBufferAttribute){let Y=W.data,ie=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,ce=W.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)g(H.location+de,Y.meshPerAttribute);z.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let de=0;de<H.locationSize;de++)x(H.location+de);i.bindBuffer(i.ARRAY_BUFFER,D);for(let de=0;de<H.locationSize;de++)b(H.location+de,U/H.locationSize,I,E,ie*V,(ce+U/H.locationSize*de)*V,j)}else{if(W.isInstancedBufferAttribute){for(let Y=0;Y<H.locationSize;Y++)g(H.location+Y,W.meshPerAttribute);z.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Y=0;Y<H.locationSize;Y++)x(H.location+Y);i.bindBuffer(i.ARRAY_BUFFER,D);for(let Y=0;Y<H.locationSize;Y++)b(H.location+Y,U/H.locationSize,I,E,U*V,U/H.locationSize*Y*V,j)}}else if(F!==void 0){let E=F[O];if(E!==void 0)switch(E.length){case 2:i.vertexAttrib2fv(H.location,E);break;case 3:i.vertexAttrib3fv(H.location,E);break;case 4:i.vertexAttrib4fv(H.location,E);break;default:i.vertexAttrib1fv(H.location,E)}}}}v()}function T(){L();for(let z in n){let B=n[z];for(let Z in B){let N=B[Z];for(let $ in N){let P=N[$];for(let F in P)c(P[F].object),delete P[F];delete N[$]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;let B=n[z.id];for(let Z in B){let N=B[Z];for(let $ in N){let P=N[$];for(let F in P)c(P[F].object),delete P[F];delete N[$]}}delete n[z.id]}function _(z){for(let B in n){let Z=n[B];for(let N in Z){let $=Z[N];if($[z.id]===void 0)continue;let P=$[z.id];for(let F in P)c(P[F].object),delete P[F];delete $[z.id]}}}function S(z){for(let B in n){let Z=n[B],N=z.isInstancedMesh===!0?z.id:0,$=Z[N];if($!==void 0){for(let P in $){let F=$[P];for(let O in F)c(F[O].object),delete F[O];delete $[P]}delete Z[N],Object.keys(Z).length===0&&delete n[B]}}}function L(){C(),a=!0,r!==s&&(r=s,u(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:x,disableUnusedAttributes:v}}function yg(i,e,t){let n;function s(f){n=f}function r(f,u){i.drawArrays(n,f,u),t.update(u,n,1)}function a(f,u,c){c!==0&&(i.drawArraysInstanced(n,f,u,c),t.update(u,n,c))}function l(f,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,u,0,c);let p=0;for(let m=0;m<c;m++)p+=u[m];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Mg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==kn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let S=_===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==pn&&_!==En&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function f(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=f(u);c!==u&&(Ye("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),o=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:o,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:w}}function bg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Dn,l=new $e,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||n!==0||s;return s=p,n=h.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,m){let o=h.clippingPlanes,y=h.clipIntersection,x=h.clipShadows,g=i.get(h);if(!s||o===null||o.length===0||r&&!x)r?c(null):u();else{let v=r?0:n,b=v*4,M=g.clippingState||null;f.value=M,M=c(o,p,b,m);for(let T=0;T!==b;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,p,m,o){let y=h!==null?h.length:0,x=null;if(y!==0){if(x=f.value,o!==!0||x===null){let g=m+y*4,v=p.matrixWorldInverse;l.getNormalMatrix(v),(x===null||x.length<g)&&(x=new Float32Array(g));for(let b=0,M=m;b!==y;++b,M+=4)a.copy(h[b]).applyMatrix4(v,l),a.normal.toArray(x,M),x[M+3]=a.constant}f.value=x,f.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var la=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ht(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Zi});r.uniforms.tEquirect.value=t;let a=new ze(s,r),l=t.minFilter;return t.minFilter===Fn&&(t.minFilter=hn),new Os(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ad=256,Sg=3,wg=20,Cd=256,Pd=16,Tg=3,Eg=new X,Ag=new Ve,gl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new ze(new ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Eg}=r,f=this._renderer;this._setSize(a);let u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let h=f.autoClear,p=f.autoClearColor,m=f.autoClearDepth,o=f.autoClearStencil,y=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,y===null&&(e.background=f.getClearColor(Ag));let x=new Os(n,s,c);return x.position.copy(l),x.update(f,e),f.autoClear=h,f.autoClearColor=p,f.autoClearDepth=m,f.autoClearStencil=o,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ad,Zu(e))}_fromTexture(e,t){e.mapping===Ki||e.mapping===ks?this._setSize(e.image.length===0?ad:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=od(e,!1,!1),n=Math.log2(e)-Sg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=od(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ki||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ld()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rg(),this._integrationMaterial=Cg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Tg)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{let f=l>0?Math.log2(t)+.5*Math.log2(6/(Cd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=f,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function od(i,e,t){return new la(i,{minFilter:Fn,generateMipmaps:e,type:Bn,colorSpace:fr,depthBuffer:t})}function ca(i,e,t){return new wn({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Qt,blending:Zi,depthTest:!1,depthWrite:!1})}function Rg(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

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
	`)}function Cg(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pd}},`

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
	`)}function Pg(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wg}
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
	`)}function ld(){return ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cd(){return ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ig(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===Ao||m===Ro)if(e.has(p)){let o=e.get(p).texture;return l(o,p.mapping)}else{let o=p.image;if(o&&o.height>0){let y=new la(o.height);return y.fromEquirectangularTexture(i,p),e.set(p,y),p.addEventListener("dispose",u),l(y.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,o=m===Ao||m===Ro,y=m===Ki||m===ks;if(o||y){let x=t.get(p),g=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new gl(i)),x=o?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,t.set(p,x),x.texture;if(x!==void 0)return x.texture;{let v=p.image;return o&&v&&v.height>0||y&&v&&f(v)?(n===null&&(n=new gl(i)),x=o?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,t.set(p,x),p.addEventListener("dispose",c),x.texture):null}}}return p}function l(p,m){return m===Ao?p.mapping=Ki:m===Ro&&(p.mapping=ks),p}function f(p){let m=0,o=6;for(let y=0;y<o;y++)p[y]!==void 0&&m++;return m===o}function u(p){let m=p.target;m.removeEventListener("dispose",u);let o=e.get(m);o!==void 0&&(e.delete(m),o.dispose())}function c(p){let m=p.target;m.removeEventListener("dispose",c);let o=t.get(m);o!==void 0&&(t.delete(m),o.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Lg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cr("WebGLRenderer: "+n+" extension not supported."),s}}}function Dg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(o=>delete s[o]);function l(o){f(o.target)}function f(o){o.index!==null&&e.remove(o.index);for(let x in o.attributes)e.remove(o.attributes[x]);o.removeEventListener("dispose",l),delete s[o.id],a.unregister(o);let y=r.get(o);y&&(e.remove(y),r.delete(o)),n.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,t.memory.geometries--}function u(o,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function c(o){let y=o.attributes;for(let x in y)e.update(y[x],i.ARRAY_BUFFER)}function h(o){let y=o.index,x=o.attributes.position,g=0;if(x===void 0)return;let v=y!==null?y.array.length:x.array.length/3-1,b=x.count>=65535?Sr:br,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(y!==null){let _=y.array;g=y.version;for(let S=0,L=0;S<v;S+=3){let C=_[S+0],z=_[S+1],B=_[S+2];T[L++]=C,T[L++]=z,T[L++]=z,T[L++]=B,T[L++]=B,T[L++]=C}}else{g=x.version;for(let _=0,S=0;_<v;_+=3){let L=_+0,C=_+1,z=_+2;T[S++]=L,T[S++]=C,T[S++]=C,T[S++]=z,T[S++]=z,T[S++]=L}}M.version=g;let w=r.get(o);w&&e.remove(w),r.set(o,M)}function p(o){let y=r.get(o);if(y){let x=o.index;x!==null&&y.version<x.version&&h(o)}else h(o);return r.get(o)}function m(){for(let o in s){let y=s[o].deref();y!==void 0&&f(y)}}return{get:u,update:c,getWireframeAttribute:p,dispose:m}}function Ng(i,e,t){let n;function s(h){n=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function f(h,p){i.drawElements(n,p,r,h*a),t.update(p,n,1)}function u(h,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,h*a,m),t.update(p,n,m))}function c(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,m);let y=0;for(let x=0;x<m;x++)y+=p[x];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=f,this.renderInstances=u,this.renderMultiDraw=c}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zg(i,e,t){let n=new WeakMap,s=new Rt;function r(a,l,f){let u=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=c!==void 0?c.length:0,p=n.get(l);if(p===void 0||p.count!==h){let L=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let m=l.morphAttributes.position!==void 0,o=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],b=0;m===!0&&(b=1),o===!0&&(b=2),y===!0&&(b=3);let M=l.attributes.position.count*b,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*T*4*h),_=new vr(w,M,T,h);_.type=En,_.needsUpdate=!0;let S=b*4;for(let C=0;C<h;C++){let z=x[C],B=g[C],Z=v[C],N=M*T*4*C;for(let $=0;$<z.count;$++){let P=$*S;m===!0&&(s.fromBufferAttribute(z,$),w[N+P+0]=s.x,w[N+P+1]=s.y,w[N+P+2]=s.z,w[N+P+3]=0),o===!0&&(s.fromBufferAttribute(B,$),w[N+P+4]=s.x,w[N+P+5]=s.y,w[N+P+6]=s.z,w[N+P+7]=0),y===!0&&(s.fromBufferAttribute(Z,$),w[N+P+8]=s.x,w[N+P+9]=s.y,w[N+P+10]=s.z,w[N+P+11]=Z.itemSize===4?s.w:1)}}p={count:h,texture:_,size:new _e(M,T)},n.set(l,p),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<u.length;y++)m+=u[y];let o=l.morphTargetsRelative?1:1-m;f.getUniforms().setValue(i,"morphTargetBaseInfluence",o),f.getUniforms().setValue(i,"morphTargetInfluences",u)}f.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Fg(i,e,t,n,s){let r=new WeakMap;function a(u){let c=s.render.frame,h=u.geometry,p=e.get(u,h);if(r.get(p)!==c&&(e.update(p),r.set(p,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",f)===!1&&u.addEventListener("dispose",f),r.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return p}function l(){r=new WeakMap}function f(u){let c=u.target;c.removeEventListener("dispose",f),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:l}}var Og={[bc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Ac]:"AGX_TONE_MAPPING",[Rc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function Bg(i,e,t,n,s,r){let a=new vn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,f=null,u=null,c=new Ft;c.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new St([0,2,0,0,2,0],2));let h=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ze(c,h),m=new Zr(-1,1,1,-1,0,1),o=null,y=null,x=!1,g,v=null,b=[],M=!1;this.setSize=function(T,w){a.setSize(T,w),l!==null&&l.setSize(T,w),f!==null&&f.setSize(T,w);for(let _=0;_<b.length;_++){let S=b[_];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let w=a.width,_=a.height;b.length>0&&l===null&&(l=new vn(w,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),f=new vn(w,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&u===null&&(u=new ui(w,_),r===!0&&(u.format=di,u.type=$i)),a.dispose(),a.depthTexture=S?u:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<b.length;L++){let C=b[L];C.setSize&&C.setSize(w,_),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(T,w){if(x||T.toneMapping===Jn&&b.length===0)return!1;if(v=w,w!==null){let _=w.width,S=w.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Jn,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=g,x=!0;let _=a,S=l;for(let L=0;L<b.length;L++){let C=b[L];C.enabled!==!1&&(C.render(T,S,_,w),C.needsSwap!==!1&&(_=S,S=S===l?f:l))}if(o!==T.outputColorSpace||y!==T.toneMapping){o=T.outputColorSpace,y=T.toneMapping,h.defines={},ct.getTransfer(o)===_t&&(h.defines.SRGB_TRANSFER="");let L=Og[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(p,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),c.dispose(),h.dispose()}}var Id=new un,Ld=new ui(1,1),Dd=new Pr(1),Nd=new vr,Ud=new to,zd=new Cr,hd=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),Wt(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),Wt(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),Wt(t,n)}}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function _l(i){return i.version===0&&(i.compareFunction=Oc,i.needsUpdate=!0),i}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_l(Ld):r=Id,t.setTexture2D(e||r,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ud,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_l(Dd):r=zd,t.setTextureCube(e||r,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nd,s)}function rx(i){switch(i){case 5126:return kg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return $g;case 36294:return jg;case 36295:return Qg;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ax(i,e){i.uniform1fv(this.addr,e)}function ox(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function lx(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function cx(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function hx(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ux(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fx(i,e){i.uniform1iv(this.addr,e)}function px(i,e){i.uniform2iv(this.addr,e)}function mx(i,e){i.uniform3iv(this.addr,e)}function gx(i,e){i.uniform4iv(this.addr,e)}function xx(i,e){i.uniform1uiv(this.addr,e)}function vx(i,e){i.uniform2uiv(this.addr,e)}function _x(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function Mx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_l(Ld):a=Id;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function bx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ud,r[a])}function Sx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_l(Dd):a=zd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function wx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nd,r[a])}function Tx(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}var Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function md(i,e){i.seq.push(e),i.map[e.id]=e}function Ex(i,e,t){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),a=qc.lastIndex,l=r[1],f=r[2]==="]",u=r[3];if(f&&(l=l|0),u===void 0||u==="["&&a+2===s){md(t,u===void 0?new Zc(l,i,e):new Jc(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new Kc(l),md(t,h)),t=h}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),f=e.getUniformLocation(t,l.name);Ex(l,f,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],f=n[l.id];f.needsUpdate!==!1&&l.setValue(e,f.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,Rx=0;function Cx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var xd=new $e;function Px(i){ct._getMatrix(xd,ct.workingColorSpace,i);let e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(e),l)}else return r}function Ix(i,e){let t=Px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[bc]:"Linear",[Sc]:"Reinhard",[wc]:"Cineon",[Tc]:"ACESFilmic",[Ac]:"AgX",[Rc]:"Neutral",[Ec]:"Custom"};function Dx(i,e){let t=Lx[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new X;function Nx(){ct.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function zx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function oa(i){return i!==""}function _d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(Ox,Bx)}function Bx(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $c(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(i){return i.replace(kx,Hx)}function Hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Gx={[Kr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function Vx(i){return Gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[ks]:"ENVMAP_MODE_REFRACTION"};function Xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[$r]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Nu]:"ENVMAP_BLENDING_ADD"};function Yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function Zx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,f=Vx(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Xx(t),h=Yx(t),p=Ux(t),m=zx(r),o=s.createProgram(),y,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oa).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oa).join(`
`),x.length>0&&(x+=`
`)):(y=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),x=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),a=$c(a),a=_d(a,t),a=yd(a,t),l=$c(l),l=_d(l,t),l=yd(l,t),a=Md(a),l=Md(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=g+y+a,b=g+x+l,M=gd(s,s.VERTEX_SHADER,v),T=gd(s,s.FRAGMENT_SHADER,b);s.attachShader(o,M),s.attachShader(o,T),t.index0AttributeName!==void 0?s.bindAttribLocation(o,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(o,0,"position"),s.linkProgram(o);function w(C){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(o)||"",B=s.getShaderInfoLog(M)||"",Z=s.getShaderInfoLog(T)||"",N=z.trim(),$=B.trim(),P=Z.trim(),F=!0,O=!0;if(s.getProgramParameter(o,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,o,M,T);else{let H=vd(s,M,"vertex"),W=vd(s,T,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(o,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+H+`
`+W)}else N!==""?Ye("WebGLProgram: Program Info Log:",N):($===""||P==="")&&(O=!1);O&&(C.diagnostics={runnable:F,programLog:N,vertexShader:{log:$,prefix:y},fragmentShader:{log:P,prefix:x}})}s.deleteShader(M),s.deleteShader(T),_=new Gs(s,o),S=Fx(s,o)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(o,Ax)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(o),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=o,this.vertexShader=M,this.fragmentShader=T,this}var Jx=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qc(e),t.set(e,n)),n}},Qc=class{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}};function Kx(i){return i===Ii||i===ia||i===sa}function $x(i,e,t,n,s,r){let a=new _r,l=new jc,f=new Set,u=[],c=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return f.add(_),_===0?"uv":`uv${_}`}function o(_,S,L,C,z,B){let Z=C.fog,N=z.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||$,P),O=p[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,E=W!==void 0?W.length:0,U=0;N.morphAttributes.position!==void 0&&(U=1),N.morphAttributes.normal!==void 0&&(U=2),N.morphAttributes.color!==void 0&&(U=3);let G,D,I,V;if(O){let Le=$n[O];G=Le.vertexShader,D=Le.fragmentShader}else{G=_.vertexShader,D=_.fragmentShader;let Le=l.getVertexShaderStage(_),bt=l.getFragmentShaderStage(_);l.update(_,Le,bt),I=Le.id,V=bt.id}let j=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),ie=z.isInstancedMesh===!0,ce=z.isBatchedMesh===!0,de=!!_.map,xe=!!_.matcap,Ae=!!F,ne=Ae&&F.isPMREMTexture===!0,pe=!!_.aoMap,me=!!_.lightMap,Ie=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,Fe=!!_.displacementMap,Be=!!_.emissiveMap,it=!!_.metalnessMap,rt=!!_.roughnessMap,ut=_.anisotropy>0,K=_.clearcoat>0,Lt=_.diffuseRoughness>0,st=_.dispersion>0,wt=_.retroreflectivity>0,Re=_.iridescence>0,Dt=_.sheen>0,qe=_.transmission>0,Ke=ut&&!!_.anisotropyMap,k=K&&!!_.clearcoatMap,A=K&&!!_.clearcoatNormalMap,ee=K&&!!_.clearcoatRoughnessMap,ge=Lt&&!!_.diffuseRoughnessMap,ue=Re&&!!_.iridescenceMap,be=Re&&!!_.iridescenceThicknessMap,Ce=Dt&&!!_.sheenColorMap,ae=Dt&&!!_.sheenRoughnessMap,oe=!!_.specularMap,we=!!_.specularColorMap,q=!!_.specularIntensityMap,le=qe&&!!_.transmissionMap,re=qe&&!!_.thicknessMap,Te=!!_.gradientMap,ye=!!_.alphaMap,Se=_.alphaTest>0,We=!!_.alphaHash,tt=!!_.extensions,ve=Jn;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Xe=ne?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,et={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:G,fragmentShader:D,defines:_.defines,customVertexShaderID:I,customFragmentShaderID:V,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:ce,batchingColor:ce&&z._colorsTexture!==null,instancing:ie,instancingColor:ie&&z.instanceColor!==null,instancingMorph:ie&&z.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:de,matcap:xe,envMap:Ae,envMapMode:Ae&&F.mapping,envMapPMREM:ne,envMapMaxLod:ne?Xe.length-1:null,envMapSize:ne?Xe[0].width:null,aoMap:pe,lightMap:me,bumpMap:Ie,normalMap:fe,displacementMap:Fe,emissiveMap:Be,normalMapObjectSpace:fe&&_.normalMapType===Fu,normalMapTangentSpace:fe&&_.normalMapType===ra,packedNormalMap:fe&&_.normalMapType===ra&&Kx(_.normalMap.format),metalnessMap:it,roughnessMap:rt,anisotropy:ut,anisotropyMap:Ke,clearcoat:K,clearcoatMap:k,clearcoatNormalMap:A,clearcoatRoughnessMap:ee,diffuseRoughness:Lt,diffuseRoughnessMap:ge,dispersion:st,retroreflection:wt,iridescence:Re,iridescenceMap:ue,iridescenceThicknessMap:be,sheen:Dt,sheenColorMap:Ce,sheenRoughnessMap:ae,specularMap:oe,specularColorMap:we,specularIntensityMap:q,transmission:qe,transmissionMap:le,thicknessMap:re,gradientMap:Te,opaque:_.transparent===!1&&_.blending===Pi&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:Se,alphaHash:We,combine:_.combine,mapUv:de&&m(_.map.channel),aoMapUv:pe&&m(_.aoMap.channel),lightMapUv:me&&m(_.lightMap.channel),bumpMapUv:Ie&&m(_.bumpMap.channel),normalMapUv:fe&&m(_.normalMap.channel),displacementMapUv:Fe&&m(_.displacementMap.channel),emissiveMapUv:Be&&m(_.emissiveMap.channel),metalnessMapUv:it&&m(_.metalnessMap.channel),roughnessMapUv:rt&&m(_.roughnessMap.channel),anisotropyMapUv:Ke&&m(_.anisotropyMap.channel),clearcoatMapUv:k&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ae&&m(_.sheenRoughnessMap.channel),specularMapUv:oe&&m(_.specularMap.channel),specularColorMapUv:we&&m(_.specularColorMap.channel),specularIntensityMapUv:q&&m(_.specularIntensityMap.channel),transmissionMapUv:le&&m(_.transmissionMap.channel),thicknessMapUv:re&&m(_.thicknessMap.channel),alphaMapUv:ye&&m(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(fe||ut),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!N.attributes.uv&&(de||ye),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:U,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:de&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:Be&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===dn,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:tt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&_.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return et.vertexUv1s=f.has(1),et.vertexUv2s=f.has(2),et.vertexUv3s=f.has(3),f.clear(),et}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(x(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=p[_.type],L;if(S){let C=$n[S];L=id.clone(C.uniforms)}else L=_.uniforms;return L}function b(_,S){let L=c.get(S);return L!==void 0?++L.usedTimes:(L=new Zx(i,S,_,s),u.push(L),c.set(S,L)),L}function M(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function T(_){l.remove(_)}function w(){l.dispose()}return{getParameters:o,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:w}}function jx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,f){i.get(a)[l]=f}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function l(p,m,o,y,x,g){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:m,material:o,materialVariant:a(p),groupOrder:y,renderOrder:p.renderOrder,z:x,group:g},i[e]=v):(v.id=p.id,v.object=p,v.geometry=m,v.material=o,v.materialVariant=a(p),v.groupOrder=y,v.renderOrder=p.renderOrder,v.z=x,v.group=g),e++,v}function f(p,m,o,y,x,g,v){v.reversedDepth===!0&&(x=-x);let b=l(p,m,o,y,x,g);o.transmission>0?n.push(b):o.transparent===!0?s.push(b):t.push(b)}function u(p,m,o,y,x,g){let v=l(p,m,o,y,x,g);o.transmission>0?n.unshift(v):o.transparent===!0?s.unshift(v):t.unshift(v)}function c(p,m){t.length>1&&t.sort(p||Qx),n.length>1&&n.sort(m||Sd),s.length>1&&s.sort(m||Sd)}function h(){for(let p=e,m=i.length;p<m;p++){let o=i[p];if(o.id===null)break;o.id=null,o.object=null,o.geometry=null,o.material=null,o.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:f,unshift:u,finish:h,sort:c}}function ev(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wd,i.set(n,[a])):s>=r.length?(a=new wd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Ve};break;case"SpotLight":t={position:new X,direction:new X,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iv=0;function sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rv(i){let e=new tv,t=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new X);let s=new X,r=new ft,a=new ft;function l(u){let c=0,h=0,p=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let m=0,o=0,y=0,x=0,g=0,v=0,b=0,M=0,T=0,w=0,_=0,S=0,L=0,C=0;u.sort(sv);for(let B=0,Z=u.length;B<Z;B++){let N=u[B],$=N.color,P=N.intensity,F=N.distance,O=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ii?O=N.shadow.map.texture:O=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=$.r*P,h+=$.g*P,p+=$.b*P;else if(N.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(N.sh.coefficients[H],P);C++}else if(N.isSunLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,E=t.get(N);E.shadowIntensity=W.intensity,E.shadowBias=W.bias,E.shadowNormalBias=W.normalBias,E.shadowRadius=W.radius,E.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[o]=E,n.sunShadowMap[o]=O;let U=W.getViewportCount();for(let G=0;G<U;G++)n.sunShadowMatrix[y+G]=W.getMatrix(G),n.sunShadowCascade[y+G]=W._cascadeData[G];y+=U,o++}n.sun[m]=H,m++}else if(N.isDirectionalLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,E=t.get(N);E.shadowIntensity=W.intensity,E.shadowBias=W.bias,E.shadowNormalBias=W.normalBias,E.shadowRadius=W.radius,E.shadowMapSize=W.mapSize,n.directionalShadow[x]=E,n.directionalShadowMap[x]=O,n.directionalShadowMatrix[x]=N.shadow.matrix,T++}n.directional[x]=H,x++}else if(N.isSpotLight){let H=e.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy($).multiplyScalar(P),H.distance=F,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[v]=H;let W=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,W.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[v]=W.matrix,N.castShadow){let E=t.get(N);E.shadowIntensity=W.intensity,E.shadowBias=W.bias,E.shadowNormalBias=W.normalBias,E.shadowRadius=W.radius,E.shadowMapSize=W.mapSize,n.spotShadow[v]=E,n.spotShadowMap[v]=O,_++}v++}else if(N.isRectAreaLight){let H=e.get(N);H.color.copy($).multiplyScalar(P),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=H,b++}else if(N.isPointLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let W=N.shadow,E=t.get(N);E.shadowIntensity=W.intensity,E.shadowBias=W.bias,E.shadowNormalBias=W.normalBias,E.shadowRadius=W.radius,E.shadowMapSize=W.mapSize,E.shadowCameraNear=W.camera.near,E.shadowCameraFar=W.camera.far,n.pointShadow[g]=E,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=N.shadow.matrix,w++}n.point[g]=H,g++}else if(N.isHemisphereLight){let H=e.get(N);H.skyColor.copy(N.color).multiplyScalar(P),H.groundColor.copy(N.groundColor).multiplyScalar(P),n.hemi[M]=H,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=p;let z=n.hash;(z.sunLength!==m||z.directionalLength!==x||z.pointLength!==g||z.spotLength!==v||z.rectAreaLength!==b||z.hemiLength!==M||z.numSunShadows!==o||z.numDirectionalShadows!==T||z.numPointShadows!==w||z.numSpotShadows!==_||z.numSpotMaps!==S||z.numLightProbes!==C)&&(n.sun.length=m,n.directional.length=x,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=o,n.sunShadowMap.length=o,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=C,z.sunLength=m,z.directionalLength=x,z.pointLength=g,z.spotLength=v,z.rectAreaLength=b,z.hemiLength=M,z.numSunShadows=o,z.numDirectionalShadows=T,z.numPointShadows=w,z.numSpotShadows=_,z.numSpotMaps=S,z.numLightProbes=C,n.version=iv++)}function f(u,c){let h=0,p=0,m=0,o=0,y=0,x=0,g=c.matrixWorldInverse;for(let v=0,b=u.length;v<b;v++){let M=u[v];if(M.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(M.isSpotLight){let T=n.spot[o];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),o++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),m++}else if(M.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:l,setupView:f,state:n}}function Td(i){let e=new rv(i),t=[],n=[],s=[];function r(h){c.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){n.push(h)}function f(){e.setup(t),s.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function u(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:f,setupLightsView:u,pushLight:a,pushShadow:l}}function av(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Td(i),e.set(s,[l])):r>=a.length?(l=new Td(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],hv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Ed=new ft,aa=new X,Yc=new X;function uv(i,e,t){let n=new Si,s=new _e,r=new _e,a=new Rt,l=new po,f=new mo,u={},c=t.maxTextureSize,h={[Ci]:Qt,[Qt]:Ci,[dn]:dn},p=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let o=new Ft;o.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ze(o,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let g=this.type;this.render=function(w,_,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===pu&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Zi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Z=g!==this.type;Z&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach($=>$.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,$=w.length;N<$;N++){let P=w[N],F=P.shadow;if(F===void 0){Ye("WebGLShadowMap:",P,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let O=F.getFrameExtents();s.multiply(O),r.copy(F.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/O.x),s.x=r.x*O.x,F.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/O.y),s.y=r.y*O.y,F.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||Z===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Bs){if(P.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new vn(s.x,s.y,{format:Ii,type:Bn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),F.map.texture.name=P.name+".shadowMap",F.map.depthTexture=new ui(s.x,s.y,En),F.map.depthTexture.name=P.name+".shadowMapDepth",F.map.depthTexture.format=ci,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Jt,F.map.depthTexture.magFilter=Jt}else P.isPointLight?(F.map=new la(s.x),F.map.depthTexture=new Pr(s.x,On)):(F.map=new vn(s.x,s.y),F.map.depthTexture=new ui(s.x,s.y,On)),F.map.depthTexture.name=P.name+".shadowMap",F.map.depthTexture.format=ci,this.type===Kr?(F.map.depthTexture.compareFunction=H?Fc:zc,F.map.depthTexture.minFilter=hn,F.map.depthTexture.magFilter=hn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Jt,F.map.depthTexture.magFilter=Jt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let W=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();P.isPointLight!==!0&&F.updateMatrices(P,S);let E=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let U=0;U<W;U++){let G=F.getCamera(U);if(P.isPointLight){let D=F.camera,I=F.matrix,V=P.distance||D.far;V!==D.far&&(D.far=V,D.updateProjectionMatrix()),aa.setFromMatrixPosition(P.matrixWorld),D.position.copy(aa),Yc.copy(D.position),Yc.add(cv[U]),D.up.copy(hv[U]),D.lookAt(Yc),D.updateMatrixWorld(),I.makeTranslation(-aa.x,-aa.y,-aa.z),Ed.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Ed,D.coordinateSystem,D.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,U),i.clear();else{U===0&&(i.setRenderTarget(F.map),i.clear());let D=F.getViewport(U);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),B.viewport(a)}n=F.getFrustum(U),M(_,S,G,P,E,this.type)}F.isPointLightShadow!==!0&&this.type===Bs&&v(F,S),F.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(L,C,z)};function v(w,_){let S=e.update(y);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new vn(s.x,s.y,{format:Ii,type:Bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,p,y,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,m,y,null)}function b(w,_,S,L){let C=null,z=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)C=z;else if(C=S.isPointLight===!0?f:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=C.uuid,Z=_.uuid,N=u[B];N===void 0&&(N={},u[B]=N);let $=N[Z];$===void 0&&($=C.clone(),N[Z]=$,_.addEventListener("dispose",T)),C=$}if(C.visible=_.visible,C.wireframe=_.wireframe,L===Bs?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:h[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=S}return C}function M(w,_,S,L,C,z){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===Bs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let N=e.update(w),$=w.material;if(Array.isArray($)){let P=N.groups;for(let F=0,O=P.length;F<O;F++){let H=P[F],W=$[H.materialIndex];if(W&&W.visible){let E=b(w,W,L,z);w.onBeforeShadow(i,w,_,S,N,E,H),i.renderBufferDirect(S,null,N,E,w,H),w.onAfterShadow(i,w,_,S,N,E,H)}}}else if($.visible){let P=b(w,$,L,z);w.onBeforeShadow(i,w,_,S,N,P,null),i.renderBufferDirect(S,null,N,P,w,null),w.onAfterShadow(i,w,_,S,N,P,null)}}let Z=w.children;for(let N=0,$=Z.length;N<$;N++)M(Z[N],_,S,L,C,z)}function T(w){w.target.removeEventListener("dispose",T);for(let S in u){let L=u[S],C=w.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function dv(i,e){function t(){let q=!1,le=new Rt,re=null,Te=new Rt(0,0,0,0);return{setMask:function(ye){re!==ye&&!q&&(i.colorMask(ye,ye,ye,ye),re=ye)},setLocked:function(ye){q=ye},setClear:function(ye,Se,We,tt,ve){ve===!0&&(ye*=tt,Se*=tt,We*=tt),le.set(ye,Se,We,tt),Te.equals(le)===!1&&(i.clearColor(ye,Se,We,tt),Te.copy(le))},reset:function(){q=!1,re=null,Te.set(-1,0,0,0)}}}function n(){let q=!1,le=!1,re=null,Te=null,ye=null;return{setReversed:function(Se){if(le!==Se){let We=e.get("EXT_clip_control");Se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),le=Se;let tt=ye;ye=null,this.setClear(tt)}},getReversed:function(){return le},setTest:function(Se){Se?Y(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Se){re!==Se&&!q&&(i.depthMask(Se),re=Se)},setFunc:function(Se){if(le&&(Se=Yu[Se]),Te!==Se){switch(Se){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Se}},setLocked:function(Se){q=Se},setClear:function(Se){ye!==Se&&(ye=Se,le&&(Se=1-Se),i.clearDepth(Se))},reset:function(){q=!1,re=null,Te=null,ye=null,le=!1}}}function s(){let q=!1,le=null,re=null,Te=null,ye=null,Se=null,We=null,tt=null,ve=null;return{setTest:function(Xe){q||(Xe?Y(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Xe){le!==Xe&&!q&&(i.stencilMask(Xe),le=Xe)},setFunc:function(Xe,et,Le){(re!==Xe||Te!==et||ye!==Le)&&(i.stencilFunc(Xe,et,Le),re=Xe,Te=et,ye=Le)},setOp:function(Xe,et,Le){(Se!==Xe||We!==et||tt!==Le)&&(i.stencilOp(Xe,et,Le),Se=Xe,We=et,tt=Le)},setLocked:function(Xe){q=Xe},setClear:function(Xe){ve!==Xe&&(i.clearStencil(Xe),ve=Xe)},reset:function(){q=!1,le=null,re=null,Te=null,ye=null,Se=null,We=null,tt=null,ve=null}}}let r=new t,a=new n,l=new s,f={},u=new WeakMap,c={},h={},p={},m=new WeakMap,o=[],y=null,x=!1,g=null,v=null,b=null,M=null,T=null,w=null,_=null,S=new Ve(0,0,0),L=0,C=!1,z=null,B=null,Z=null,N=null,$=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,O=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=O>=1):H.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=O>=2);let W=null,E={},U=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),D=new Rt().fromArray(U),I=new Rt().fromArray(G);function V(q,le,re,Te){let ye=new Uint8Array(4),Se=i.createTexture();i.bindTexture(q,Se),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<re;We++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(le+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Se}let j={};j[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Y(i.DEPTH_TEST),a.setFunc(ws),Ie(!1),fe(xc),Y(i.CULL_FACE),pe(Zi);function Y(q){c[q]!==!0&&(i.enable(q),c[q]=!0)}function ie(q){c[q]!==!1&&(i.disable(q),c[q]=!1)}function ce(q,le){return p[q]!==le?(i.bindFramebuffer(q,le),p[q]=le,q===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=le),q===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=le),!0):!1}function de(q,le){let re=o,Te=!1;if(q){re=m.get(le),re===void 0&&(re=[],m.set(le,re));let ye=q.textures;if(re.length!==ye.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,We=ye.length;Se<We;Se++)re[Se]=i.COLOR_ATTACHMENT0+Se;re.length=ye.length,Te=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Te=!0);Te&&i.drawBuffers(re)}function xe(q){return y!==q?(i.useProgram(q),y=q,!0):!1}let Ae={[Ji]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};Ae[vu]=i.MIN,Ae[_u]=i.MAX;let ne={[yu]:i.ZERO,[Mu]:i.ONE,[bu]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[wu]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(q,le,re,Te,ye,Se,We,tt,ve,Xe){if(q===Zi){x===!0&&(ie(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),q!==mu){if(q!==g||Xe!==C){if((v!==Ji||T!==Ji)&&(i.blendEquation(i.FUNC_ADD),v=Ji,T=Ji),Xe)switch(q){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",q);break}else switch(q){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",q);break}b=null,M=null,w=null,_=null,S.set(0,0,0),L=0,g=q,C=Xe}return}ye=ye||le,Se=Se||re,We=We||Te,(le!==v||ye!==T)&&(i.blendEquationSeparate(Ae[le],Ae[ye]),v=le,T=ye),(re!==b||Te!==M||Se!==w||We!==_)&&(i.blendFuncSeparate(ne[re],ne[Te],ne[Se],ne[We]),b=re,M=Te,w=Se,_=We),(tt.equals(S)===!1||ve!==L)&&(i.blendColor(tt.r,tt.g,tt.b,ve),S.copy(tt),L=ve),g=q,C=!1}function me(q,le){q.side===dn?ie(i.CULL_FACE):Y(i.CULL_FACE);let re=q.side===Qt;le&&(re=!re),Ie(re),q.blending===Pi&&q.transparent===!1?pe(Zi):pe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Te=q.stencilWrite;l.setTest(Te),Te&&(l.setMask(q.stencilWriteMask),l.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),l.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Be(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(q){z!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),z=q)}function fe(q){q!==du?(Y(i.CULL_FACE),q!==B&&(q===xc?i.cullFace(i.BACK):q===fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),B=q}function Fe(q){q!==Z&&(F&&i.lineWidth(q),Z=q)}function Be(q,le,re){q?(Y(i.POLYGON_OFFSET_FILL),(N!==le||$!==re)&&(N=le,$=re,a.getReversed()&&(le=-le,re=-re),i.polygonOffset(le,re))):ie(i.POLYGON_OFFSET_FILL)}function it(q){q?Y(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function rt(q){q===void 0&&(q=i.TEXTURE0+P-1),W!==q&&(i.activeTexture(q),W=q)}function ut(q,le,re){re===void 0&&(W===null?re=i.TEXTURE0+P-1:re=W);let Te=E[re];Te===void 0&&(Te={type:void 0,texture:void 0},E[re]=Te),(Te.type!==q||Te.texture!==le)&&(W!==re&&(i.activeTexture(re),W=re),i.bindTexture(q,le||j[q]),Te.type=q,Te.texture=le)}function K(){let q=E[W];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function wt(){try{i.texSubImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Re(){try{i.texSubImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Ke(){try{i.texStorage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function k(){try{i.texStorage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function A(){try{i.texImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function ee(){try{i.texImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function ge(q){return h[q]!==void 0?h[q]:i.getParameter(q)}function ue(q,le){h[q]!==le&&(i.pixelStorei(q,le),h[q]=le)}function be(q){D.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),D.copy(q))}function Ce(q){I.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),I.copy(q))}function ae(q,le){let re=u.get(le);re===void 0&&(re=new WeakMap,u.set(le,re));let Te=re.get(q);Te===void 0&&(Te=i.getUniformBlockIndex(le,q.name),i.uniformBlockBinding(le,Te,Te),re.set(q,Te))}function oe(q,le,re){let ye=u.get(le).get(q);f[ye]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,re),f[ye]=re)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},h={},W=null,E={},p={},f={},m=new WeakMap,o=[],y=null,x=!1,g=null,v=null,b=null,M=null,T=null,w=null,_=null,S=new Ve(0,0,0),L=0,C=!1,z=null,B=null,Z=null,N=null,$=null,D.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Y,disable:ie,bindFramebuffer:ce,drawBuffers:de,useProgram:xe,setBlending:pe,setMaterial:me,setFlipSided:Ie,setCullFace:fe,setLineWidth:Fe,setPolygonOffset:Be,setScissorTest:it,activeTexture:rt,bindTexture:ut,unbindTexture:K,compressedTexImage2D:Lt,compressedTexImage3D:st,texImage2D:A,texImage3D:ee,pixelStorei:ue,getParameter:ge,updateUBOMapping:ae,uniformBlockBinding:oe,texStorage2D:Ke,texStorage3D:k,texSubImage2D:wt,texSubImage3D:Re,compressedTexSubImage2D:Dt,compressedTexSubImage3D:qe,scissor:be,viewport:Ce,reset:we}}function fv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new _e,c=new WeakMap,h=new Set,p,m=new WeakMap,o=new Set,y=new FinalizationRegistry(k=>o.delete(k)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,A){return x?new OffscreenCanvas(k,A):mr("canvas")}function v(k,A,ee){let ge=1,ue=Ke(k);if((ue.width>ee||ue.height>ee)&&(ge=ee/Math.max(ue.width,ue.height)),ge<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let be=Math.floor(ge*ue.width),Ce=Math.floor(ge*ue.height);p===void 0&&(p=g(be,Ce));let ae=A?g(be,Ce):p;return ae.width=be,ae.height=Ce,ae.getContext("2d").drawImage(k,0,0,be,Ce),Ye("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+be+"x"+Ce+")."),ae}else return"data"in k&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),k;return k}function b(k){return k.generateMipmaps}function M(k){i.generateMipmap(k)}function T(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(k,A,ee,ge,ue,be=!1){if(k!==null){if(i[k]!==void 0)return i[k];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ce;ge&&(Ce=e.get("EXT_texture_norm16"),Ce||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=A;if(A===i.RED&&(ee===i.FLOAT&&(ae=i.R32F),ee===i.HALF_FLOAT&&(ae=i.R16F),ee===i.UNSIGNED_BYTE&&(ae=i.R8),ee===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.R16_EXT),ee===i.SHORT&&Ce&&(ae=Ce.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.R8UI),ee===i.UNSIGNED_SHORT&&(ae=i.R16UI),ee===i.UNSIGNED_INT&&(ae=i.R32UI),ee===i.BYTE&&(ae=i.R8I),ee===i.SHORT&&(ae=i.R16I),ee===i.INT&&(ae=i.R32I)),A===i.RG&&(ee===i.FLOAT&&(ae=i.RG32F),ee===i.HALF_FLOAT&&(ae=i.RG16F),ee===i.UNSIGNED_BYTE&&(ae=i.RG8),ee===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RG16_EXT),ee===i.SHORT&&Ce&&(ae=Ce.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RG16UI),ee===i.UNSIGNED_INT&&(ae=i.RG32UI),ee===i.BYTE&&(ae=i.RG8I),ee===i.SHORT&&(ae=i.RG16I),ee===i.INT&&(ae=i.RG32I)),A===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),ee===i.UNSIGNED_INT&&(ae=i.RGB32UI),ee===i.BYTE&&(ae=i.RGB8I),ee===i.SHORT&&(ae=i.RGB16I),ee===i.INT&&(ae=i.RGB32I)),A===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ae=i.RGBA32UI),ee===i.BYTE&&(ae=i.RGBA8I),ee===i.SHORT&&(ae=i.RGBA16I),ee===i.INT&&(ae=i.RGBA32I)),A===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGB16_EXT),ee===i.SHORT&&Ce&&(ae=Ce.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),A===i.RGBA){let oe=be?pr:ct.getTransfer(ue);ee===i.FLOAT&&(ae=i.RGBA32F),ee===i.HALF_FLOAT&&(ae=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ae=oe===_t?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGBA16_EXT),ee===i.SHORT&&Ce&&(ae=Ce.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(k,A){let ee;return k?A===null||A===On||A===$i?ee=i.DEPTH24_STENCIL8:A===En?ee=i.DEPTH32F_STENCIL8:A===Hs&&(ee=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===On||A===$i?ee=i.DEPTH_COMPONENT24:A===En?ee=i.DEPTH_COMPONENT32F:A===Hs&&(ee=i.DEPTH_COMPONENT16),ee}function S(k,A){return b(k)===!0||k.isFramebufferTexture&&k.minFilter!==Jt&&k.minFilter!==hn?Math.log2(Math.max(A.width,A.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?A.mipmaps.length:1}function L(k){let A=new WeakRef(k);n.get(k).__ref=A,o.add(A),y.register(k,A,A)}function C(k){let A=n.get(k).__ref;A!==void 0&&(o.delete(A),y.unregister(A))}function z(k){Z(k.target)}function B(k){N(k.target)}function Z(k){k.removeEventListener("dispose",z),C(k),P(k),k.isVideoTexture&&c.delete(k),k.isHTMLTexture&&h.delete(k)}function N(k){k.removeEventListener("dispose",B),C(k),O(k)}function $(){for(let k of o){let A=k.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):Z(A))}o.clear(),h.clear()}function P(k){let A=n.get(k);if(A.__webglInit===void 0)return;let ee=k.source,ge=m.get(ee);if(ge){let ue=ge[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&F(k),Object.keys(ge).length===0&&m.delete(ee)}n.remove(k)}function F(k){let A=n.get(k);i.deleteTexture(A.__webglTexture);let ee=k.source,ge=m.get(ee);delete ge[A.__cacheKey],a.memory.textures--}function O(k){let A=n.get(k);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ee=k.depthTexture;if(ee&&ee.renderTarget===k&&Z(ee),k.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(A.__webglFramebuffer[ue]))for(let be=0;be<A.__webglFramebuffer[ue].length;be++)i.deleteFramebuffer(A.__webglFramebuffer[ue][be]);else i.deleteFramebuffer(A.__webglFramebuffer[ue]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ue])}else{if(Array.isArray(A.__webglFramebuffer))for(let ue=0;ue<A.__webglFramebuffer.length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[ue]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ue=0;ue<A.__webglColorRenderbuffer.length;ue++)A.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ue]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ge=k.textures;for(let ue=0,be=ge.length;ue<be;ue++){let Ce=n.get(ge[ue]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(ge[ue])}n.remove(k)}let H=0;function W(){H=0}function E(){return H}function U(k){H=k}function G(){let k=H;return k>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,k}function D(k){let A=[];return A.push(k.wrapS),A.push(k.wrapT),A.push(k.wrapR||0),A.push(k.magFilter),A.push(k.minFilter),A.push(k.anisotropy),A.push(k.internalFormat),A.push(k.format),A.push(k.type),A.push(k.generateMipmaps),A.push(k.mipmapsAutoUpdate),A.push(k.premultiplyAlpha),A.push(k.flipY),A.push(k.unpackAlignment),A.push(k.colorSpace),A.join()}function I(k,A){let ee=n.get(k);if(k.isVideoTexture&&Dt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ee.__version!==k.version){let ge=k.image;if(ge===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{me(ee,k,A);return}}else k.isExternalTexture&&(ee.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+A)}function V(k,A){let ee=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ee.__version!==k.version){me(ee,k,A);return}else k.isExternalTexture&&(ee.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+A)}function j(k,A){let ee=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ee.__version!==k.version){me(ee,k,A);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+A)}function Y(k,A){let ee=n.get(k);if(k.version>0&&ee.__version!==k.version){Ie(ee,k,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+A)}let ie={[Ka]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},ce={[Jt]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},de={[Bu]:i.NEVER,[Oc]:i.ALWAYS,[ku]:i.LESS,[zc]:i.LEQUAL,[Hu]:i.EQUAL,[Fc]:i.GEQUAL,[Gu]:i.GREATER,[Vu]:i.NOTEQUAL};function xe(k,A){if(A.type===En&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===hn||A.magFilter===Co||A.magFilter===jr||A.magFilter===Fn||A.minFilter===hn||A.minFilter===Co||A.minFilter===jr||A.minFilter===Fn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ie[A.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ie[A.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ie[A.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ce[A.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ce[A.minFilter]),A.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,de[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Jt||A.minFilter!==jr&&A.minFilter!==Fn||A.type===En&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ae(k,A){let ee=!1;k.__webglInit===void 0&&(k.__webglInit=!0,A.addEventListener("dispose",z),L(A));let ge=A.source,ue=m.get(ge);ue===void 0&&(ue={},m.set(ge,ue));let be=D(A);if(be!==k.__cacheKey){ue[be]===void 0&&(ue[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),ue[be].usedTimes++;let Ce=ue[k.__cacheKey];Ce!==void 0&&(ue[k.__cacheKey].usedTimes--,Ce.usedTimes===0&&F(A)),k.__cacheKey=be,k.__webglTexture=ue[be].texture}return ee}function ne(k,A,ee){return Math.floor(Math.floor(k/ee)/A)}function pe(k,A,ee,ge){let be=k.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ee,ge,A.data);else{be.sort((q,le)=>q.start-le.start);let Ce=0;for(let q=1;q<be.length;q++){let le=be[Ce],re=be[q],Te=le.start+le.count,ye=ne(re.start,A.width,4),Se=ne(le.start,A.width,4);re.start<=Te+1&&ye===Se&&ne(re.start+re.count-1,A.width,4)===ye?le.count=Math.max(le.count,re.start+re.count-le.start):(++Ce,be[Ce]=re)}be.length=Ce+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let q=0,le=be.length;q<le;q++){let re=be[q],Te=Math.floor(re.start/4),ye=Math.ceil(re.count/4),Se=Te%A.width,We=Math.floor(Te/A.width),tt=ye,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Se,We,tt,ve,ee,ge,A.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function me(k,A,ee){let ge=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=i.TEXTURE_3D);let ue=Ae(k,A),be=A.source;t.bindTexture(ge,k.__webglTexture,i.TEXTURE0+ee);let Ce=n.get(be);if(be.version!==Ce.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ve=ct.getPrimaries(ct.workingColorSpace),Xe=A.colorSpace===Hn?null:ct.getPrimaries(A.colorSpace),et=A.colorSpace===Hn||ve===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=v(A.image,!1,s.maxTextureSize);oe=qe(A,oe);let we=r.convert(A.format,A.colorSpace),q=r.convert(A.type),le=w(A.internalFormat,we,q,A.normalized,A.colorSpace,A.isVideoTexture);xe(ge,A);let re,Te=A.mipmaps,ye=A.isVideoTexture!==!0,Se=Ce.__version===void 0||ue===!0,We=be.dataReady,tt=S(A,oe);if(A.isDepthTexture)le=_(A.format===di,A.type),Se&&(ye?t.texStorage2D(i.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,we,q,null));else if(A.isDataTexture)if(Te.length>0){ye&&Se&&t.texStorage2D(i.TEXTURE_2D,tt,le,Te[0].width,Te[0].height);for(let ve=0,Xe=Te.length;ve<Xe;ve++)re=Te[ve],ye?We&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,re.width,re.height,we,q,re.data):t.texImage2D(i.TEXTURE_2D,ve,le,re.width,re.height,0,we,q,re.data);A.generateMipmaps=!1}else ye?(Se&&t.texStorage2D(i.TEXTURE_2D,tt,le,oe.width,oe.height),We&&pe(A,oe,we,q)):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,we,q,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ye&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,le,Te[0].width,Te[0].height,oe.depth);for(let ve=0,Xe=Te.length;ve<Xe;ve++)if(re=Te[ve],A.format!==kn)if(we!==null)if(ye){if(We)if(A.layerUpdates.size>0){let et=Xc(re.width,re.height,A.format,A.type);for(let Le of A.layerUpdates){let bt=re.data.subarray(Le*et/re.data.BYTES_PER_ELEMENT,(Le+1)*et/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Le,re.width,re.height,1,we,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,oe.depth,we,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,le,re.width,re.height,oe.depth,0,re.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,oe.depth,we,q,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,le,re.width,re.height,oe.depth,0,we,q,re.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ye&&Se&&t.texStorage2D(i.TEXTURE_2D,tt,le,Te[0].width,Te[0].height);for(let ve=0,Xe=Te.length;ve<Xe;ve++)re=Te[ve],A.format!==kn?we!==null?ye?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,re.width,re.height,we,re.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,le,re.width,re.height,0,re.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?We&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,re.width,re.height,we,q,re.data):t.texImage2D(i.TEXTURE_2D,ve,le,re.width,re.height,0,we,q,re.data)}else if(A.isDataArrayTexture)if(ye){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,le,oe.width,oe.height,oe.depth),We)if(A.layerUpdates.size>0){let ve=Xc(oe.width,oe.height,A.format,A.type);for(let Xe of A.layerUpdates){let et=oe.data.subarray(Xe*ve/oe.data.BYTES_PER_ELEMENT,(Xe+1)*ve/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,oe.width,oe.height,1,we,q,et)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,q,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,we,q,oe.data);else if(A.isData3DTexture)ye?(Se&&t.texStorage3D(i.TEXTURE_3D,tt,le,oe.width,oe.height,oe.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,q,oe.data)):t.texImage3D(i.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,we,q,oe.data);else if(A.isFramebufferTexture){if(Se)if(ye)t.texStorage2D(i.TEXTURE_2D,tt,le,oe.width,oe.height);else{let ve=oe.width,Xe=oe.height;for(let et=0;et<tt;et++)t.texImage2D(i.TEXTURE_2D,et,le,ve,Xe,0,we,q,null),ve>>=1,Xe>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ve=i.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),oe.parentNode!==ve){ve.appendChild(oe),h.add(A),ve.onpaint=Xe=>{let et=Xe.changedElements;for(let Le of h)et.includes(Le.image)&&(Le.needsUpdate=!0)},ve.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let et=i.RGBA,Le=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,Le,bt,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(ye&&Se){let ve=Ke(Te[0]);t.texStorage2D(i.TEXTURE_2D,tt,le,ve.width,ve.height)}for(let ve=0,Xe=Te.length;ve<Xe;ve++)re=Te[ve],ye?We&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,we,q,re):t.texImage2D(i.TEXTURE_2D,ve,le,we,q,re);A.generateMipmaps=!1}else if(ye){if(Se){let ve=Ke(oe);t.texStorage2D(i.TEXTURE_2D,tt,le,ve.width,ve.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,q,oe)}else t.texImage2D(i.TEXTURE_2D,0,le,we,q,oe);b(A)&&A.mipmapsAutoUpdate===!0&&M(ge),Ce.__version=be.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function Ie(k,A,ee){if(A.image.length!==6)return;let ge=Ae(k,A),ue=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+ee);let be=n.get(ue);if(ue.version!==be.__version||ge===!0){t.activeTexture(i.TEXTURE0+ee);let Ce=ct.getPrimaries(ct.workingColorSpace),ae=A.colorSpace===Hn?null:ct.getPrimaries(A.colorSpace),oe=A.colorSpace===Hn||Ce===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let we=A.isCompressedTexture||A.image[0].isCompressedTexture,q=A.image[0]&&A.image[0].isDataTexture,le=[];for(let Le=0;Le<6;Le++)!we&&!q?le[Le]=v(A.image[Le],!0,s.maxCubemapSize):le[Le]=q?A.image[Le].image:A.image[Le],le[Le]=qe(A,le[Le]);let re=le[0],Te=r.convert(A.format,A.colorSpace),ye=r.convert(A.type),Se=w(A.internalFormat,Te,ye,A.normalized,A.colorSpace),We=A.isVideoTexture!==!0,tt=be.__version===void 0||ge===!0,ve=ue.dataReady,Xe=S(A,re);xe(i.TEXTURE_CUBE_MAP,A);let et;if(A.isDepthTexture){if(Se=_(A.format===di,A.type),tt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,re.width,re.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,re.width,re.height,0,Te,ye,null)}else if(we){We&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Se,re.width,re.height);for(let Le=0;Le<6;Le++){et=le[Le].mipmaps;for(let bt=0;bt<et.length;bt++){let Xt=et[bt];A.format!==kn?Te!==null?We?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt,0,0,Xt.width,Xt.height,Te,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt,Se,Xt.width,Xt.height,0,Xt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt,0,0,Xt.width,Xt.height,Te,ye,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt,Se,Xt.width,Xt.height,0,Te,ye,Xt.data)}}}else{if(et=A.mipmaps,We&&tt){et.length>0&&Xe++;let Le=Ke(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Se,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(q){We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,le[Le].width,le[Le].height,Te,ye,le[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,le[Le].width,le[Le].height,0,Te,ye,le[Le].data);for(let bt=0;bt<et.length;bt++){let gi=et[bt].image[Le].image;We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt+1,0,0,gi.width,gi.height,Te,ye,gi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt+1,Se,gi.width,gi.height,0,Te,ye,gi.data)}}else{We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Te,ye,le[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,Te,ye,le[Le]);for(let bt=0;bt<et.length;bt++){let Xt=et[bt];We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt+1,0,0,Te,ye,Xt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt+1,Se,Te,ye,Xt.image[Le])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),be.__version=ue.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function fe(k,A,ee,ge,ue,be){let Ce=r.convert(ee.format,ee.colorSpace),ae=r.convert(ee.type),oe=w(ee.internalFormat,Ce,ae,ee.normalized,ee.colorSpace),we=n.get(A),q=n.get(ee);if(q.__renderTarget=A,!we.__hasExternalTextures){let le=Math.max(1,A.width>>be),re=Math.max(1,A.height>>be);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,be,oe,le,re,A.depth,0,Ce,ae,null):t.texImage2D(ue,be,oe,le,re,0,Ce,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Re(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ue,q.__webglTexture,0,wt(A)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ue,q.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(k,A,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,k),A.depthBuffer){let ge=A.depthTexture,ue=ge&&ge.isDepthTexture?ge.type:null,be=_(A.stencilBuffer,ue),Ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(A),be,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(A),be,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,be,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,k)}else{let ge=A.textures;for(let ue=0;ue<ge.length;ue++){let be=ge[ue],Ce=r.convert(be.format,be.colorSpace),ae=r.convert(be.type),oe=w(be.internalFormat,Ce,ae,be.normalized,be.colorSpace);Re(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(A),oe,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(A),oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,oe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(k,A,ee){let ge=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(A.depthTexture);ue.__renderTarget=A;let be=ge?A.depthTexture.image[0]:A.depthTexture.image;(!ue.__webglTexture||be.width!==A.width||be.height!==A.height)&&(be.width=A.width,be.height=A.height,A.depthTexture.needsUpdate=!0),ge?Y(A.depthTexture,0):I(A.depthTexture,0);let Ce=ue.__webglTexture,ae=wt(A),oe=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,we=A.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ci)Re(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,oe,Ce,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,we,oe,Ce,0);else if(A.depthTexture.format===di)Re(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,oe,Ce,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,we,oe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(k){let A=n.get(k),ee=k.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==k.depthTexture){let ge=k.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){let ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",ue)};ge.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=ge}if(k.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let ge=0;ge<6;ge++)Be(A.__webglFramebuffer[ge],k,ge);else k.texture.mipmaps.length>0?Be(A.__webglFramebuffer[0],k,0):Be(A.__webglFramebuffer,k,0);else if(ee){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=i.createRenderbuffer(),Fe(A.__webglDepthbuffer[ge],k,!1);else{let ue=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,be)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Fe(A.__webglDepthbuffer,k,!1);else{let ue=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(k,A,ee){let ge=n.get(k);A!==void 0&&fe(ge.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&it(k)}function ut(k){let A=k.texture,ee=n.get(k),ge=n.get(A);k.addEventListener("dispose",B),L(k);let ue=k.textures,be=k.isWebGLCubeRenderTarget===!0,Ce=ue.length>1;if(Ce||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=A.version,a.memory.textures++),be){ee.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0){ee.__webglFramebuffer[ae]=[];for(let oe=0;oe<A.mipmaps.length;oe++)ee.__webglFramebuffer[ae][oe]=i.createFramebuffer()}else ee.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ae=0;ae<A.mipmaps.length;ae++)ee.__webglFramebuffer[ae]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ae=0,oe=ue.length;ae<oe;ae++){let we=n.get(ue[ae]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&Re(k)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ae=0;ae<ue.length;ae++){let oe=ue[ae];ee.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ae]);let we=r.convert(oe.format,oe.colorSpace),q=r.convert(oe.type),le=w(oe.internalFormat,we,q,oe.normalized,oe.colorSpace,k.isXRRenderTarget===!0),re=wt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,le,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(ee.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),xe(i.TEXTURE_CUBE_MAP,A);for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)fe(ee.__webglFramebuffer[ae][oe],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,oe);else fe(ee.__webglFramebuffer[ae],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);b(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ae=0,oe=ue.length;ae<oe;ae++){let we=ue[ae],q=n.get(we),le=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(le=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,q.__webglTexture),xe(le,we),fe(ee.__webglFramebuffer,k,we,i.COLOR_ATTACHMENT0+ae,le,0),b(we)&&M(le)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ae=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,ge.__webglTexture),xe(ae,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)fe(ee.__webglFramebuffer[oe],k,A,i.COLOR_ATTACHMENT0,ae,oe);else fe(ee.__webglFramebuffer,k,A,i.COLOR_ATTACHMENT0,ae,0);b(A)?M(ae):A.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&it(k)}function K(k){let A=k.textures;for(let ee=0,ge=A.length;ee<ge;ee++){let ue=A[ee];if(b(ue)&&ue.mipmapsAutoUpdate===!0){let be=T(k),Ce=n.get(ue).__webglTexture;t.bindTexture(be,Ce),M(be),t.unbindTexture()}}}let Lt=[];function st(k){if(k.samples>0){if(Re(k)===!1){let A=k.textures,ee=k.width,ge=k.height,ue=i.COLOR_BUFFER_BIT,be=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(k),ae=A.length>1;if(ae)for(let we=0;we<A.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<A.length;we++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let q=n.get(A[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,ee,ge,0,0,ee,ge,ue,i.NEAREST),f===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+we),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Lt.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let we=0;we<A.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let q=n.get(A[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&f){let A=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function wt(k){return Math.min(s.maxSamples,k.samples)}function Re(k){let A=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Dt(k){let A=a.render.frame;c.get(k)!==A&&(c.set(k,A),k.update())}function qe(k,A){let ee=k.colorSpace,ge=k.format,ue=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ee!==fr&&ee!==Hn&&(ct.getTransfer(ee)===_t?(ge!==kn||ue!==pn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",ee)),A}function Ke(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(u.width=k.naturalWidth||k.width,u.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(u.width=k.displayWidth,u.height=k.displayHeight):(u.width=k.width,u.height=k.height),u}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.getTextureUnits=E,this.setTextureUnits=U,this.setTexture2D=I,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=Y,this.rebindTextures=rt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Re,this.dispose=$}function pv(i,e){function t(n,s=Hn){let r,a=ct.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Po)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Uc)return i.RGB;if(n===kn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===Qr||n===ea||n===ta||n===na)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===Oo||n===Bo||n===ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===ia||n===qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Go)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===sa||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wn({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",f=1,u=null,c=null,h=null,p=null,m=null,o=null,y=typeof XRWebGLBinding<"u",x=new eh,g={},v=t.getContextAttributes(),b=null,M=null,T=[],w=[],_=new _e,S=null,L=null,C=new $t;C.viewport=new Rt;let z=new $t;z.viewport=new Rt;let B=[C,z],Z=new Eo,N=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let I=T[D];return I===void 0&&(I=new Rs,T[D]=I),I.getTargetRaySpace()},this.getControllerGrip=function(D){let I=T[D];return I===void 0&&(I=new Rs,T[D]=I),I.getGripSpace()},this.getHand=function(D){let I=T[D];return I===void 0&&(I=new Rs,T[D]=I),I.getHandSpace()};function P(D){let I=w.indexOf(D.inputSource);if(I===-1)return;let V=T[I];V!==void 0&&(V.update(D.inputSource,D.frame,u||a),V.dispatchEvent({type:D.type,data:D.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let D=0;D<T.length;D++){let I=w[D];I!==null&&(w[D]=null,T[D].disconnect(I))}N=null,$=null,x.reset();for(let D in g)delete g[D];if(e.setRenderTarget(b),m=null,p=null,h=null,s=null,M=null,G.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),L!==null){let D=L.camera;D.fov=L.fov,D.zoom=L.zoom,D.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){l=D,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(D){u=D},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return o},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,j=null,Y=null;v.depth&&(Y=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=v.stencil?di:ci,j=v.stencil?$i:On);let ie={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(ie),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new vn(p.textureWidth,p.textureHeight,{format:kn,type:pn,depthTexture:new ui(p.textureWidth,p.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let V={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,V),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new vn(m.framebufferWidth,m.framebufferHeight,{format:kn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(f),u=null,a=await s.requestReferenceSpace(l),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(D){for(let I=0;I<D.removed.length;I++){let V=D.removed[I],j=w.indexOf(V);j>=0&&(w[j]=null,T[j].disconnect(V))}for(let I=0;I<D.added.length;I++){let V=D.added[I],j=w.indexOf(V);if(j===-1){for(let ie=0;ie<T.length;ie++)if(ie>=w.length){w.push(V),j=ie;break}else if(w[ie]===null){w[ie]=V,j=ie;break}if(j===-1)break}let Y=T[j];Y&&Y.connect(V)}}function H(D,I){I===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(I.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let I=D.near,V=D.far;x.texture!==null&&(x.depthNear>0&&(I=x.depthNear),x.depthFar>0&&(V=x.depthFar)),Z.near=z.near=C.near=I,Z.far=z.far=C.far=V,(N!==Z.near||$!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),N=Z.near,$=Z.far),Z.layers.mask=D.layers.mask|6,C.layers.mask=Z.layers.mask&-5,z.layers.mask=Z.layers.mask&-3;let j=D.parent,Y=Z.cameras;H(Z,j);for(let ie=0;ie<Y.length;ie++)H(Y[ie],j);Z.projectionMatrix.copy(C.projectionMatrix),Z.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&D.isPerspectiveCamera&&(L={camera:D,fov:D.fov,zoom:D.zoom}),W(D,Z,j)};function W(D,I,V){V===null?D.matrix.copy(I.matrixWorld):(D.matrix.copy(V.matrixWorld),D.matrix.invert(),D.matrix.multiply(I.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=xr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(p===null&&m===null))return f},this.setFoveation=function(D){f=D,p!==null&&(p.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(D){return g[D]};let E=null;function U(D,I){if(c=I.getViewerPose(u||a),o=I,c!==null){let V=c.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let j=!1;V.length!==Z.cameras.length&&(Z.cameras.length=0,j=!0);for(let de=0;de<V.length;de++){let xe=V[de],Ae=null;if(m!==null)Ae=m.getViewport(xe);else{let pe=h.getViewSubImage(p,xe);Ae=pe.viewport,de===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let ne=B[de];ne===void 0&&(ne=new $t,ne.layers.enable(de),ne.viewport=new Rt,B[de]=ne),ne.matrix.fromArray(xe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(xe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),de===0&&(Z.matrix.copy(ne.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),j===!0&&Z.cameras.push(ne)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let de=h.getDepthInformation(V[0]);de&&de.isValid&&de.texture&&x.init(de,s.renderState)}if(Y&&Y.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let de=0;de<V.length;de++){let xe=V[de].camera;if(xe){let Ae=g[xe];Ae||(Ae=new Ir,g[xe]=Ae);let ne=h.getCameraImage(xe);Ae.sourceTexture=ne}}}}for(let V=0;V<T.length;V++){let j=w[V],Y=T[V];j!==null&&Y!==void 0&&Y.update(j,I,u||a)}E&&E(D,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),o=null}let G=new Ad;G.setAnimationLoop(U),this.setAnimationLoop=function(D){E=D},this.dispose=function(){}}},xv=new ft,Fd=new $e;Fd.set(-1,0,0,0,1,0,0,0,1);function vv(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Gc(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),h(x,g)):g.isMeshPhongMaterial?(r(x,g),c(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&m(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),o(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&l(x,g)):g.isPointsMaterial?f(x,g,v,b):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Qt&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Qt&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,M=v.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Fd),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function l(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function f(x,g,v,b){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*v,x.scale.value=b*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function h(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,v){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function o(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let v=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _v(i,e,t,n){let s={},r={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,s[v.id])}function l(v,b){let M=s[v.id];M===void 0&&(o(v),M=f(v),s[v.id]=M,v.addEventListener("dispose",x));let T=b.program;n.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(u(v),r[v.id]=w)}function f(v){let b=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function u(v){let b=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,_=M.length;w<_;w++){let S=M[w];if(Array.isArray(S))for(let L=0,C=S.length;L<C;L++)c(S[L],w,L,T);else c(S,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,b,M,T){if(p(v,b,M,T)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let C=_[L],z=y(C,!0);h(C,v.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function h(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function p(v,b,M,T){let w=v.value,_=b+"_"+M;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);let S=T[_],L=!1;for(let C=0;C<w.length;C++)m(w[C],S,C)===!0&&(L=!0);return L}return m(w,T,_)}function m(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function o(v){let b=v.uniforms,M=0,T=16;for(let _=0,S=b.length;_<S;_++){let L=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,z=L.length;C<z;C++){let B=L[C],Z=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(b[_])||Array.isArray(B.value),$=M;for(let F=0,O=Z.length;F<O;F++){let H=Z[F],W=y(H,N),E=M%T,U=E%W.boundary,G=E+U;M+=U,G!==0&&T-G<W.storage&&(M+=T-G),F===0&&($=M),M+=W.storage}let P=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new P((M-$)/Float32Array.BYTES_PER_ELEMENT),B.__offset=$}}let w=M%T;return w>0&&(M+=T-w),v.__size=M,v.__cache={},this}function y(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(v){let b=v.target;b.removeEventListener("dispose",x),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:g}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function Mv(){return Kn===null&&(Kn=new Ar(yv,16,16,Ii,Bn),Kn.name="DFG_LUT",Kn.minFilter=hn,Kn.magFilter=hn,Kn.wrapS=Xn,Kn.wrapT=Xn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var xl=class{constructor(e={}){let{canvas:t=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:m=pn}=e;this.isWebGLRenderer=!0;let o;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");o=n.getContextAttributes().alpha}else o=a;let y=m,x=new Set([zo,Uo,No]),g=new Set([pn,On,Hs,$i,Io,Lo]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,w=null,_=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,B=null,Z=null,N=null,$=null;this._outputColorSpace=Zt;let P=0,F=0,O=null,H=-1,W=null,E=new Rt,U=new Rt,G=null,D=new Ve(0),I=0,V=t.width,j=t.height,Y=1,ie=null,ce=null,de=new Rt(0,0,V,j),xe=new Rt(0,0,V,j),Ae=!1,ne=new Si,pe=new no,me=!1,Ie=!1,fe=new ft,Fe=new X,Be=new Rt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ut(){return O===null?Y:1}let K=n;function Lt(R,J){return t.getContext(R,J)}let st,wt,Re,Dt,qe,Ke,k,A,ee,ge,ue,be,Ce,ae,oe,we,q,le,re,Te,ye,Se,We;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Le,!1),K===null){let J="webgl2";if(K=Lt(J,R),K===null)throw Lt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(R){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ze("WebGLRenderer: "+R.message),R}function tt(){st=new Lg(K),st.init(),ye=new pv(K,st),wt=new Mg(K,st,e,ye),Re=new dv(K,st),wt.reversedDepthBuffer&&p&&Re.buffers.depth.setReversed(!0),Z=K.createFramebuffer(),N=K.createFramebuffer(),$=K.createFramebuffer(),Dt=new Ug(K),qe=new jx,Ke=new fv(K,st,Re,qe,wt,ye,Dt),k=new Ig(C),A=new Fp(K),Se=new _g(K,A),ee=new Dg(K,A,Dt,Se),ge=new Fg(K,ee,A,Se,Dt),le=new zg(K,wt,Ke),oe=new bg(qe),ue=new $x(C,k,st,wt,Se,oe),be=new vv(C,qe),Ce=new ev,ae=new av(st),q=new vg(C,k,Re,ge,o,f),we=new uv(C,ge,wt),We=new _v(K,Dt,wt,Re),re=new yg(K,st,Dt),Te=new Ng(K,st,Dt),Dt.programs=ue.programs,C.capabilities=wt,C.extensions=st,C.properties=qe,C.renderLists=Ce,C.shadowMap=we,C.state=Re,C.info=Dt}y!==pn&&(L=new Bg(y,t.width,t.height,l,s,r));let ve=new th(C,K);this.xr=ve,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(V,j,!1))},this.getSize=function(R){return R.set(V,j)},this.setSize=function(R,J,se=!0){if(ve.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,j=J,t.width=Math.floor(R*Y),t.height=Math.floor(J*Y),se===!0&&(t.style.width=R+"px",t.style.height=J+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(V*Y,j*Y).floor()},this.setDrawingBufferSize=function(R,J,se){V=R,j=J,Y=se,t.width=Math.floor(R*se),t.height=Math.floor(J*se),this.setViewport(0,0,R,J)},this.setEffects=function(R){if(y===pn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let J=0;J<R.length;J++)if(R[J].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(de)},this.setViewport=function(R,J,se,Q){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,J,se,Q),Re.viewport(E.copy(de).multiplyScalar(ut()).round())},this.getScissor=function(R){return R.copy(xe)},this.setScissor=function(R,J,se,Q){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,J,se,Q),Re.scissor(U.copy(xe).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){Re.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){ie=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(R=!0,J=!0,se=!0){let Q=0;if(R){let te=!1;if(O!==null){let Pe=O.texture.format;te=x.has(Pe)}if(te){let Pe=O.texture.type,Oe=g.has(Pe),Ee=q.getClearColor(),Ne=q.getClearAlpha(),Ge=Ee.r,Qe=Ee.g,ot=Ee.b;Oe?(v[0]=Ge,v[1]=Qe,v[2]=ot,v[3]=Ne,K.clearBufferuiv(K.COLOR,0,v)):(b[0]=Ge,b[1]=Qe,b[2]=ot,b[3]=Ne,K.clearBufferiv(K.COLOR,0,b))}else Q|=K.COLOR_BUFFER_BIT}J&&(Q|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&K.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),q.dispose(),Ce.dispose(),ae.dispose(),Ke.dispose(),qe.dispose(),k.dispose(),ge.dispose(),ee.dispose(),Se.dispose(),We.dispose(),ue.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",vh),ve.removeEventListener("sessionend",_h),zi.stop()};function Xe(R){R.preventDefault(),gr("WebGLRenderer: Context Lost."),z=!0}function et(){gr("WebGLRenderer: Context Restored."),z=!1;let R=Dt.autoReset,J=we.enabled,se=we.autoUpdate,Q=we.needsUpdate,te=we.type;tt(),Dt.autoReset=R,we.enabled=J,we.autoUpdate=se,we.needsUpdate=Q,we.type=te}function Le(R){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function bt(R){let J=R.target;J.removeEventListener("dispose",bt),Xt(J)}function Xt(R){gi(R),qe.remove(R)}function gi(R){let J=qe.get(R).programs;J!==void 0&&(J.forEach(function(se){ue.releaseProgram(se)}),R.isShaderMaterial&&ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,se,Q,te,Pe){J===null&&(J=it);let Oe=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ee=Mf(R,J,se,Q,te);Re.setMaterial(Q,Oe);let Ne=se.index,Ge=1;if(Q.wireframe===!0){if(Ne=ee.getWireframeAttribute(se),Ne===void 0)return;Ge=2}let Qe=se.drawRange,ot=se.attributes.position,ke=Qe.start*Ge,lt=(Qe.start+Qe.count)*Ge;Pe!==null&&(ke=Math.max(ke,Pe.start*Ge),lt=Math.min(lt,(Pe.start+Pe.count)*Ge)),Ne!==null?(ke=Math.max(ke,0),lt=Math.min(lt,Ne.count)):ot!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,ot.count));let kt=lt-ke;if(kt<0||kt===1/0)return;Se.setup(te,Q,Ee,se,Ne);let Et,Tt=re;if(Ne!==null&&(Et=A.get(Ne),Tt=Te,Tt.setIndex(Et)),te.isMesh)Q.wireframe===!0?(Re.setLineWidth(Q.wireframeLinewidth*ut()),Tt.setMode(K.LINES)):Tt.setMode(K.TRIANGLES);else if(te.isLine){let tn=Q.linewidth;tn===void 0&&(tn=1),Re.setLineWidth(tn*ut()),te.isLineSegments?Tt.setMode(K.LINES):te.isLineLoop?Tt.setMode(K.LINE_LOOP):Tt.setMode(K.LINE_STRIP)}else te.isPoints?Tt.setMode(K.POINTS):te.isSprite&&Tt.setMode(K.TRIANGLES);if(te.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Tt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let tn=te._multiDrawStarts,He=te._multiDrawCounts,ln=te._multiDrawCount,mt=Ne?A.get(Ne).bytesPerElement:1,Fi=qe.get(Q).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)Fi.setValue(K,"_gl_DrawID",nn),Tt.render(tn[nn]/mt,He[nn])}else if(te.isInstancedMesh)Tt.renderInstances(ke,kt,te.count);else if(se.isInstancedBufferGeometry){let tn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,He=Math.min(se.instanceCount,tn);Tt.renderInstances(ke,kt,He)}else Tt.render(ke,kt)};function xh(R,J,se,Q){B!==null&&R.isNodeMaterial&&B.setObject(Q,R),me===!0&&oe.setState(R,se,!1),R.transparent===!0&&R.side===dn&&R.forceSinglePass===!1?(R.side=Qt,R.needsUpdate=!0,$s(R,J,Q),R.side=Ci,R.needsUpdate=!0,$s(R,J,Q),R.side=dn):$s(R,J,Q)}this.compile=function(R,J,se=null){se===null&&(se=R),B!==null&&B.renderStart(R,J,se),w=ae.get(se),w.init(J),S.push(w),se.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),R!==se&&R.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Ie=this.localClippingEnabled,me=oe.init(this.clippingPlanes,Ie),me===!0&&oe.setGlobalState(this.clippingPlanes,J),B!==null&&we.render(w.state.shadowsArray,se,J);let Q=new Set;return R.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Pe=te.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){let Ee=Pe[Oe];xh(Ee,se,J,te),Q.add(Ee)}else xh(Pe,se,J,te),Q.add(Pe)}),w=S.pop(),B!==null&&B.renderEnd(),Q},this.compileAsync=function(R,J,se=null){let Q=this.compile(R,J,se);return new Promise(te=>{function Pe(){if(Q.forEach(function(Oe){let Ne=qe.get(Oe).currentProgram;(Ne===void 0||Ne.isReady())&&Q.delete(Oe)}),Q.size===0){te(R);return}setTimeout(Pe,10)}st.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Cl=null;function _f(R){Cl&&Cl(R)}function vh(){zi.stop()}function _h(){zi.start()}let zi=new Ad;zi.setAnimationLoop(_f),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(R){Cl=R,ve.setAnimationLoop(R),R===null?zi.stop():zi.start()},ve.addEventListener("sessionstart",vh),ve.addEventListener("sessionend",_h),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;B!==null&&B.renderStart(R,J);let se=ve.enabled===!0&&ve.isPresenting===!0,Q=L!==null&&(O===null||se)&&L.begin(C,O);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(J),J=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,J,O),w=ae.get(R,S.length),w.init(J),w.state.textureUnits=Ke.getTextureUnits(),S.push(w),fe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?pe.setFromArrayCamera(J):ne.setFromProjectionMatrix(fe,bn,J.reversedDepth),Ie=this.localClippingEnabled,me=oe.init(this.clippingPlanes,Ie),T=Ce.get(R,_.length),T.init(),_.push(T),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Oe=C.xr.getDepthSensingMesh();Oe!==null&&Pl(Oe,J,-1/0,C.sortObjects)}Pl(R,J,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(ie,ce),rt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,rt&&q.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),me===!0&&oe.beginShadows();let te=w.state.shadowsArray;if(we.render(te,R,J),me===!0&&oe.endShadows(),(Q&&L.hasRenderPass())===!1){let Oe=T.opaque,Ee=T.transmissive;if(w.setupLights(),J.isArrayCamera){let Ne=J.cameras;if(Ee.length>0)for(let Ge=0,Qe=Ne.length;Ge<Qe;Ge++){let ot=Ne[Ge];Mh(Oe,Ee,R,ot)}rt&&q.render(R);for(let Ge=0,Qe=Ne.length;Ge<Qe;Ge++){let ot=Ne[Ge];yh(T,R,ot,ot.viewport)}}else Ee.length>0&&Mh(Oe,Ee,R,J),rt&&q.render(R),yh(T,R,J)}O!==null&&F===0&&(Ke.updateMultisampleRenderTarget(O),Ke.updateRenderTargetMipmap(O)),Q&&L.end(C),R.isScene===!0&&R.onAfterRender(C,R,J),Se.resetDefaultState(),H=-1,W=null,S.pop(),S.length>0?(w=S[S.length-1],Ke.setTextureUnits(w.state.textureUnits),me===!0&&oe.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,B!==null&&B.renderEnd()};function Pl(R,J,se,Q){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Oe=J.isArrayCamera?pe:ne;if(!R.frustumCulled||R.intersectsFrustum(Oe)){Q&&Be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(fe);let Ee=ge.update(R),Ne=R.material;Ne.visible&&T.push(R,Ee,Ne,se,Be.z,null,J)}}else if(R.isMesh||R.isLine||R.isPoints){let Oe=J.isArrayCamera?pe:ne;if(!R.frustumCulled||R.intersectsFrustum(Oe)){let Ee=ge.update(R),Ne=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Be.copy(R.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Be.copy(Ee.boundingSphere.center)),Be.applyMatrix4(R.matrixWorld).applyMatrix4(fe)),Array.isArray(Ne)){let Ge=Ee.groups;for(let Qe=0,ot=Ge.length;Qe<ot;Qe++){let ke=Ge[Qe],lt=Ne[ke.materialIndex];lt&&lt.visible&&T.push(R,Ee,lt,se,Be.z,ke,J)}}else Ne.visible&&T.push(R,Ee,Ne,se,Be.z,null,J)}}}let Pe=R.children;for(let Oe=0,Ee=Pe.length;Oe<Ee;Oe++)Pl(Pe[Oe],J,se,Q)}function yh(R,J,se,Q){let{opaque:te,transmissive:Pe,transparent:Oe}=R;w.setupLightsView(se),me===!0&&oe.setGlobalState(C.clippingPlanes,se),Q&&Re.viewport(E.copy(Q)),te.length>0&&ua(te,J,se),Pe.length>0&&ua(Pe,J,se),Oe.length>0&&ua(Oe,J,se),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Mh(R,J,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let ke=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new vn(1,1,{generateMipmaps:!0,type:ke?Bn:pn,minFilter:Fn,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Pe=w.state.transmissionRenderTarget[Q.id],Oe=Q.viewport||E;Pe.setSize(Oe.z*C.transmissionResolutionScale,Oe.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),Ne=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(Pe),C.getClearColor(D),I=C.getClearAlpha(),I<1&&C.setClearColor(16777215,.5),C.clear(),rt&&q.render(se);let Qe=C.toneMapping;C.toneMapping=Jn;let ot=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),me===!0&&oe.setGlobalState(C.clippingPlanes,Q),ua(R,se,Q),Ke.updateMultisampleRenderTarget(Pe),Ke.updateRenderTargetMipmap(Pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let lt=0,kt=J.length;lt<kt;lt++){let Et=J[lt],{object:Tt,geometry:tn,material:He,group:ln}=Et;if(He.side===dn&&Tt.layers.test(Q.layers)){let mt=He.side;He.side=Qt,He.needsUpdate=!0,bh(Tt,se,Q,tn,He,ln),He.side=mt,He.needsUpdate=!0,ke=!0}}ke===!0&&(Ke.updateMultisampleRenderTarget(Pe),Ke.updateRenderTargetMipmap(Pe))}C.setRenderTarget(Ee,Ne,Ge),C.setClearColor(D,I),ot!==void 0&&(Q.viewport=ot),C.toneMapping=Qe}function ua(R,J,se){let Q=J.isScene===!0?J.overrideMaterial:null;for(let te=0,Pe=R.length;te<Pe;te++){let Oe=R[te],{object:Ee,geometry:Ne,group:Ge}=Oe,Qe=Oe.material;Qe.allowOverride===!0&&Q!==null&&(Qe=Q),Ee.layers.test(se.layers)&&bh(Ee,J,se,Ne,Qe,Ge)}}function bh(R,J,se,Q,te,Pe){B!==null&&te.isNodeMaterial&&B.setObject(R,te),R.onBeforeRender(C,J,se,Q,te,Pe),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),te.onBeforeRender(C,J,se,Q,R,Pe),te.transparent===!0&&te.side===dn&&te.forceSinglePass===!1?(te.side=Qt,te.needsUpdate=!0,C.renderBufferDirect(se,J,Q,te,R,Pe),te.side=Ci,te.needsUpdate=!0,C.renderBufferDirect(se,J,Q,te,R,Pe),te.side=dn):C.renderBufferDirect(se,J,Q,te,R,Pe),R.onAfterRender(C,J,se,Q,te,Pe)}function Sh(R){let J=0;for(let se of R)se.texture!==null&&J++;return J}function $s(R,J,se){J.isScene!==!0&&(J=it);let Q=qe.get(R),te=w.state.lights,Pe=w.state.shadowsArray,Oe=te.state.version,Ee=ue.getParameters(R,te.state,Pe,J,se,w.state.lightProbeGridArray),Ne=ue.getProgramCacheKey(Ee),Ge=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?J.environment:null,Q.fog=J.fog;let Qe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=k.get(R.envMap||Q.environment,Qe),Q.envMapRotation=Q.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",bt),Ge=new Map,Q.programs=Ge,Q.programVariants=new Map);let ot=Ge.get(Ne);if(ot!==void 0){if(Q.currentProgram===ot&&Q.lightsStateVersion===Oe)return Th(R,Ee),ot}else Ee.uniforms=ue.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,se,Ee),R.onBeforeCompile(Ee,C),ot=ue.acquireProgram(Ee,Ne),Ge.set(Ne,ot),Q.uniforms=Ee.uniforms;let ke=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ke.clippingPlanes=oe.uniform),Th(R,Ee),Q.needsLights=Sf(R),Q.lightsStateVersion=Oe,Q.needsLights&&(ke.ambientLightColor.value=te.state.ambient,ke.lightProbe.value=te.state.probe,ke.sunLights.value=te.state.sun,ke.sunLightShadows.value=te.state.sunShadow,ke.directionalLights.value=te.state.directional,ke.directionalLightShadows.value=te.state.directionalShadow,ke.spotLights.value=te.state.spot,ke.spotLightShadows.value=te.state.spotShadow,ke.rectAreaLights.value=te.state.rectArea,ke.ltc_1.value=te.state.rectAreaLTC1,ke.ltc_2.value=te.state.rectAreaLTC2,ke.pointLights.value=te.state.point,ke.pointLightShadows.value=te.state.pointShadow,ke.hemisphereLights.value=te.state.hemi,ke.sunShadowMatrix.value=te.state.sunShadowMatrix,ke.sunShadowCascade.value=te.state.sunShadowCascade,ke.directionalShadowMatrix.value=te.state.directionalShadowMatrix,ke.spotLightMatrix.value=te.state.spotLightMatrix,ke.spotLightMap.value=te.state.spotLightMap,ke.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=Sh(w.state.lightProbeGridArray),Q.currentProgram=ot,Q.uniformsList=null,ot}function yf(R,J,se,Q,te){let Pe=qe.get(R),Oe=Pe.currentProgram.id+","+Q+","+te,Ee=Pe.programVariants.get(Oe);return Ee===void 0?(Ee=$s(R,J,se),Pe.programVariants.set(Oe,Ee)):(Pe.currentProgram=Ee,Pe.uniformsList=null,Pe.outputColorSpace=Q,Pe.toneMapping=te),Ee}function wh(R){if(R.uniformsList===null){let J=R.currentProgram.getUniforms();R.uniformsList=Gs.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function Th(R,J){let se=qe.get(R);se.outputColorSpace=J.outputColorSpace,se.batching=J.batching,se.batchingColor=J.batchingColor,se.instancing=J.instancing,se.instancingColor=J.instancingColor,se.instancingMorph=J.instancingMorph,se.skinning=J.skinning,se.morphTargets=J.morphTargets,se.morphNormals=J.morphNormals,se.morphColors=J.morphColors,se.morphTargetsCount=J.morphTargetsCount,se.numClippingPlanes=J.numClippingPlanes,se.numIntersection=J.numClipIntersection,se.vertexAlphas=J.vertexAlphas,se.vertexTangents=J.vertexTangents,se.toneMapping=J.toneMapping}function Mf(R,J,se,Q,te){J.isScene!==!0&&(J=it),Ke.resetTextureUnits();let Pe=J.fog,Oe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?J.environment:null,Ee=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ct.workingColorSpace,Ne=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ge=k.get(Q.envMap||Oe,Ne),Qe=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ot=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ke=!!se.morphAttributes.position,lt=!!se.morphAttributes.normal,kt=!!se.morphAttributes.color,Et=Jn;Q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Et=C.toneMapping);let Tt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,tn=Tt!==void 0?Tt.length:0,He=qe.get(Q),ln=w.state.lights;if(me===!0&&(Ie===!0||R!==W)){let Ct=R===W&&Q.id===H;oe.setState(Q,R,Ct)}let mt=!1,Fi=!1;Q.version===He.__version?He.needsLights&&He.lightsStateVersion!==ln.state.version||te.isBatchedMesh&&He.batching===!1||!te.isBatchedMesh&&He.batching===!0||te.isBatchedMesh&&He.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&He.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&He.instancing===!1||!te.isInstancedMesh&&He.instancing===!0||te.isSkinnedMesh&&He.skinning===!1||!te.isSkinnedMesh&&He.skinning===!0||te.isInstancedMesh&&He.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&He.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&He.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&He.instancingMorph===!1&&te.morphTexture!==null||He.envMap!==Ge||Q.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==oe.numPlanes||He.numIntersection!==oe.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==ot||He.morphTargets!==ke||He.morphNormals!==lt||He.morphColors!==kt||He.morphTargetsCount!==tn||He.numLightProbeGrids!==Sh(w.state.lightProbeGridArray)?mt=!0:(He.outputColorSpace!==Ee||He.toneMapping!==Et)&&(Fi=!0):(mt=!0,He.__version=Q.version);let nn=He.currentProgram;(mt===!0||Fi===!0)&&(nn=Fi===!0?yf(Q,J,te,Ee,Et):$s(Q,J,te),B&&Q.isNodeMaterial&&B.onUpdateProgram(Q,nn,He));let da=!1,xi=!1,Oi=!1,dt=nn.getUniforms(),Kt=He.uniforms;if(Re.useProgram(nn.program)&&(da=!0,xi=!0,Oi=!0),Q.id!==H&&(H=Q.id,xi=!0),da||W!==R){Re.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),dt.setValue(K,"projectionMatrix",R.projectionMatrix),dt.setValue(K,"viewMatrix",R.matrixWorldInverse);let qt=dt.map.cameraPosition;qt!==void 0&&qt.setValue(K,Fe.setFromMatrixPosition(R.matrixWorld)),wt.logarithmicDepthBuffer&&dt.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&dt.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,xi=!0,Oi=!0)}if(He.needsLights&&(ln.state.sunShadowMap.length>0&&dt.setValue(K,"sunShadowMap",ln.state.sunShadowMap,Ke),ln.state.directionalShadowMap.length>0&&dt.setValue(K,"directionalShadowMap",ln.state.directionalShadowMap,Ke),ln.state.spotShadowMap.length>0&&dt.setValue(K,"spotShadowMap",ln.state.spotShadowMap,Ke),ln.state.pointShadowMap.length>0&&dt.setValue(K,"pointShadowMap",ln.state.pointShadowMap,Ke)),te.isSkinnedMesh){dt.setOptional(K,te,"bindMatrix"),dt.setOptional(K,te,"bindMatrixInverse");let Ct=te.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),dt.setValue(K,"boneTexture",Ct.boneTexture,Ke))}te.isBatchedMesh&&(dt.setOptional(K,te,"batchingTexture"),dt.setValue(K,"batchingTexture",te._matricesTexture,Ke),dt.setOptional(K,te,"batchingIdTexture"),dt.setValue(K,"batchingIdTexture",te._indirectTexture,Ke),dt.setOptional(K,te,"batchingColorTexture"),te._colorsTexture!==null&&dt.setValue(K,"batchingColorTexture",te._colorsTexture,Ke));let Cn=se.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&le.update(te,se,nn),(xi||He.receiveShadow!==te.receiveShadow)&&(He.receiveShadow=te.receiveShadow,dt.setValue(K,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&J.environment!==null&&(Kt.envMapIntensity.value=J.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Mv()),xi){if(dt.setValue(K,"toneMappingExposure",C.toneMappingExposure),He.needsLights&&bf(Kt,Oi),Pe&&Q.fog===!0&&be.refreshFogUniforms(Kt,Pe),be.refreshMaterialUniforms(Kt,Q,Y,j,w.state.transmissionRenderTarget[R.id]),He.needsLights&&He.numLightProbeGrids>0){let Ct=M,qt=0;for(let ti of w.state.lightProbeGridArray)ti.texture!==null&&(Ct.textures[qt]=ti.texture,Ct.min[qt]=ti.boundingBox.min,Ct.max[qt]=ti.boundingBox.max,Ct.resolution[qt]=ti.resolution,qt++);for(let ti in Ct)Ct[ti].length=qt;Kt.probesSH.value=Ct.textures,Kt.probesMin.value=Ct.min,Kt.probesMax.value=Ct.max,Kt.probesResolution.value=Ct.resolution}Gs.upload(K,wh(He),Kt,Ke)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Gs.upload(K,wh(He),Kt,Ke),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&dt.setValue(K,"center",te.center),dt.setValue(K,"modelViewMatrix",te.modelViewMatrix),dt.setValue(K,"normalMatrix",te.normalMatrix),dt.setValue(K,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Ct=Q.uniformsGroups;for(let qt=0,ti=Ct.length;qt<ti;qt++){let Ah=Ct[qt];We.update(Ah,nn),We.bind(Ah,nn)}}return nn}function bf(R,J){R.ambientLightColor.needsUpdate=J,R.lightProbe.needsUpdate=J,R.sunLights.needsUpdate=J,R.sunLightShadows.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function Sf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(R,J,se){let Q=qe.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),qe.get(R.texture).__webglTexture=J,qe.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,J){let se=qe.get(R);se.__webglFramebuffer=J,se.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(R,J=0,se=0){O=R,P=J,F=se;let Q=null,te=!1,Pe=!1;if(R){let Ee=qe.get(R);if(Ee.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(K.FRAMEBUFFER,Ee.__webglFramebuffer),E.copy(R.viewport),U.copy(R.scissor),G=R.scissorTest,Re.viewport(E),Re.scissor(U),Re.setScissorTest(G),H=-1;return}else if(Ee.__webglFramebuffer===void 0)Ke.setupRenderTarget(R);else if(Ee.__hasExternalTextures)Ke.rebindTextures(R,qe.get(R.texture).__webglTexture,qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qe=R.depthTexture;if(Ee.__boundDepthTexture!==Qe){if(Qe!==null&&qe.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(R)}}let Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let Ge=qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[J])?Q=Ge[J][se]:Q=Ge[J],te=!0):R.samples>0&&Ke.useMultisampledRTT(R)===!1?Q=qe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?Q=Ge[se]:Q=Ge,E.copy(R.viewport),U.copy(R.scissor),G=R.scissorTest}else E.copy(de).multiplyScalar(Y).floor(),U.copy(xe).multiplyScalar(Y).floor(),G=Ae;if(se!==0&&(Q=Z),Re.bindFramebuffer(K.FRAMEBUFFER,Q)&&Re.drawBuffers(R,Q),Re.viewport(E),Re.scissor(U),Re.setScissorTest(G),te){let Ee=qe.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee.__webglTexture,se)}else if(Pe){let Ee=J;for(let Ne=0;Ne<R.textures.length;Ne++){let Ge=qe.get(R.textures[Ne]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ne,Ge.__webglTexture,se,Ee)}}else if(R!==null&&se!==0){let Ee=qe.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ee.__webglTexture,se)}H=-1};function Eh(R){let J=qe.get(R);return(J.__readFormat!==R.format||J.__readType!==R.type)&&(J.__readFormat=R.format,J.__readType=R.type,J.__formatReadable=wt.textureFormatReadable(R.format),J.__typeReadable=wt.textureTypeReadable(R.type)),J}this.readRenderTargetPixels=function(R,J,se,Q,te,Pe,Oe,Ee=0){if(!(R&&R.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Re.bindFramebuffer(K.FRAMEBUFFER,Ne);try{let Ge=R.textures[Ee],Qe=Ge.format,ot=Ge.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ee);let ke=Eh(Ge);if(ke.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-Q&&se>=0&&se<=R.height-te&&K.readPixels(J,se,Q,te,ye.convert(Qe),ye.convert(ot),Pe)}finally{let Ge=O!==null?qe.get(O).__webglFramebuffer:null;Re.bindFramebuffer(K.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,J,se,Q,te,Pe,Oe,Ee=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(J>=0&&J<=R.width-Q&&se>=0&&se<=R.height-te){Re.bindFramebuffer(K.FRAMEBUFFER,Ne);let Ge=R.textures[Ee],Qe=Ge.format,ot=Ge.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ee);let ke=Eh(Ge);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,lt),K.bufferData(K.PIXEL_PACK_BUFFER,Pe.byteLength,K.STREAM_READ),K.readPixels(J,se,Q,te,ye.convert(Qe),ye.convert(ot),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let kt=O!==null?qe.get(O).__webglFramebuffer:null;Re.bindFramebuffer(K.FRAMEBUFFER,kt);let Et=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await qu(K,Et,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,lt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Pe),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(lt),K.deleteSync(Et),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,J=null,se=0){let Q=Math.pow(2,-se),te=Math.floor(R.image.width*Q),Pe=Math.floor(R.image.height*Q),Oe=J!==null?J.x:0,Ee=J!==null?J.y:0;Ke.setTexture2D(R,0),K.copyTexSubImage2D(K.TEXTURE_2D,se,0,0,Oe,Ee,te,Pe),Re.unbindTexture()},this.copyTextureToTexture=function(R,J,se=null,Q=null,te=0,Pe=0){let Oe,Ee,Ne,Ge,Qe,ot,ke,lt,kt,Et=R.isCompressedTexture?R.mipmaps[Pe]:R.image;if(se!==null)Oe=se.max.x-se.min.x,Ee=se.max.y-se.min.y,Ne=se.isBox3?se.max.z-se.min.z:1,Ge=se.min.x,Qe=se.min.y,ot=se.isBox3?se.min.z:0;else{let dt=Math.pow(2,-te);Oe=Math.floor(Et.width*dt),Ee=Math.floor(Et.height*dt),R.isDataArrayTexture?Ne=Et.depth:R.isData3DTexture?Ne=Math.floor(Et.depth*dt):Ne=1,Ge=0,Qe=0,ot=0}Q!==null?(ke=Q.x,lt=Q.y,kt=Q.z):(ke=0,lt=0,kt=0);let Tt=ye.convert(J.format),tn=ye.convert(J.type),He;J.isData3DTexture?(Ke.setTexture3D(J,0),He=K.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ke.setTexture2DArray(J,0),He=K.TEXTURE_2D_ARRAY):(Ke.setTexture2D(J,0),He=K.TEXTURE_2D),Re.activeTexture(K.TEXTURE0),Re.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,J.flipY),Re.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Re.pixelStorei(K.UNPACK_ALIGNMENT,J.unpackAlignment);let ln=Re.getParameter(K.UNPACK_ROW_LENGTH),mt=Re.getParameter(K.UNPACK_IMAGE_HEIGHT),Fi=Re.getParameter(K.UNPACK_SKIP_PIXELS),nn=Re.getParameter(K.UNPACK_SKIP_ROWS),da=Re.getParameter(K.UNPACK_SKIP_IMAGES);Re.pixelStorei(K.UNPACK_ROW_LENGTH,Et.width),Re.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Et.height),Re.pixelStorei(K.UNPACK_SKIP_PIXELS,Ge),Re.pixelStorei(K.UNPACK_SKIP_ROWS,Qe),Re.pixelStorei(K.UNPACK_SKIP_IMAGES,ot);let xi=R.isDataArrayTexture||R.isData3DTexture,Oi=J.isDataArrayTexture||J.isData3DTexture;if(R.isDepthTexture){let dt=qe.get(R),Kt=qe.get(J),Cn=qe.get(dt.__renderTarget),Ct=qe.get(Kt.__renderTarget);Re.bindFramebuffer(K.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let qt=0;qt<Ne;qt++)xi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,qe.get(R).__webglTexture,te,ot+qt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,qe.get(J).__webglTexture,Pe,kt+qt)),K.blitFramebuffer(Ge,Qe,Ge+Oe,Qe+Ee,ke,lt,ke+Oe,lt+Ee,K.DEPTH_BUFFER_BIT,K.NEAREST);Re.bindFramebuffer(K.READ_FRAMEBUFFER,null),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(te!==0||R.isRenderTargetTexture||qe.has(R)){let dt=qe.get(R),Kt=qe.get(J);Re.bindFramebuffer(K.READ_FRAMEBUFFER,N),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,$);for(let Cn=0;Cn<Ne;Cn++)xi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,dt.__webglTexture,te,ot+Cn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,dt.__webglTexture,te),Oi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Kt.__webglTexture,Pe,kt+Cn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Kt.__webglTexture,Pe),te!==0?K.blitFramebuffer(Ge,Qe,Ge+Oe,Qe+Ee,ke,lt,ke+Oe,lt+Ee,K.COLOR_BUFFER_BIT,K.NEAREST):Oi?K.copyTexSubImage3D(He,Pe,ke,lt,kt+Cn,Ge,Qe,Oe,Ee):K.copyTexSubImage2D(He,Pe,ke,lt,Ge,Qe,Oe,Ee);Re.bindFramebuffer(K.READ_FRAMEBUFFER,null),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Oi?R.isDataTexture||R.isData3DTexture?K.texSubImage3D(He,Pe,ke,lt,kt,Oe,Ee,Ne,Tt,tn,Et.data):J.isCompressedArrayTexture?K.compressedTexSubImage3D(He,Pe,ke,lt,kt,Oe,Ee,Ne,Tt,Et.data):K.texSubImage3D(He,Pe,ke,lt,kt,Oe,Ee,Ne,Tt,tn,Et):R.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Pe,ke,lt,Oe,Ee,Tt,tn,Et.data):R.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Pe,ke,lt,Et.width,Et.height,Tt,Et.data):K.texSubImage2D(K.TEXTURE_2D,Pe,ke,lt,Oe,Ee,Tt,tn,Et);Re.pixelStorei(K.UNPACK_ROW_LENGTH,ln),Re.pixelStorei(K.UNPACK_IMAGE_HEIGHT,mt),Re.pixelStorei(K.UNPACK_SKIP_PIXELS,Fi),Re.pixelStorei(K.UNPACK_SKIP_ROWS,nn),Re.pixelStorei(K.UNPACK_SKIP_IMAGES,da),Pe===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&K.generateMipmap(He),Re.unbindTexture()},this.initRenderTarget=function(R){qe.get(R).__webglFramebuffer===void 0&&Ke.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ke.setTextureCube(R,0):R.isData3DTexture?Ke.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ke.setTexture2DArray(R,0):Ke.setTexture2D(R,0),Re.unbindTexture()},this.resetState=function(){P=0,F=0,O=null,Re.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var d={U:{uNight:{value:0},uWet:{value:0},uSky:{value:new Ve("#88aacc")},uTime:{value:0}}},Ue=(i,e,t)=>i<e?e:i>t?t:i,je=(i,e,t)=>i+(e-i)*t,he=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),jn=(i,e)=>Math.floor(he(i,e+1)),xt=i=>i[Math.floor(Math.random()*i.length)],Qi=(i,e,t)=>{let n=Ue((t-i)/(e-i),0,1);return n*n*(3-2*n)};function en(i,e){let t=(e-i)%(Math.PI*2);return t>Math.PI&&(t-=2*Math.PI),t<-Math.PI&&(t+=2*Math.PI),t}var nh=20241203;function mn(){return nh=nh*1664525+1013904223>>>0,nh/4294967296}var Je=(i,e)=>i+mn()*(e-i),Qn=i=>i[Math.floor(mn()*i.length)];var Me=i=>i*100-600,yt=i=>i===6?11:7;function es(i,e){return e>=9&&i<=4?"port":i<=1?"beach":i>=10&&e<=1?"lake":i>=8&&e<=3?"hills":i>=8&&e>=8?"slums":i>=4&&i<=7&&e>=4&&e<=7?"downtown":"suburb"}function Od(i,e){let t=Math.floor((i+600)/100),n=Math.floor((e+600)/100);return i>606?"desert":i<-606?"beach":e<-606?"mountain":e>606?"forest":es(Ue(t,0,11),Ue(n,0,11))}var ih={port:"Harbor Works",beach:"Sandy Shores",lake:"Lake Verde",hills:"Verde Hills",slums:"La Ceniza",downtown:"Downtown",suburb:"Palm Grove",desert:"Mesa Desert",mountain:"Sierra Norte",forest:"Pinewood"},Mt=i=>Ue(Math.round((i+600)/100),0,12);function Ws(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,f=new Ft;f.morphTargetsRelative=l;let u=0;for(let c=0;c<i.length;++c){let h=i[c],p=0,m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let o in h.attributes){if(!n.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+o+'" attribute exists among all geometries, or in none of them.'),null;r[o]===void 0&&(r[o]=[]),r[o].push(h.attributes[o]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let o in h.morphAttributes){if(!s.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[o].length!==i[0].morphAttributes[o].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+o+'" morph attribute.'),null;a[o]===void 0&&(a[o]=[]),a[o].push(h.morphAttributes[o]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let o;if(t)o=h.index.count;else if(h.attributes.position!==void 0)o=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;f.addGroup(u,o,c),u+=o}}if(t){let c=0,h=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let o=0;o<m.count;++o)h.push(m.getX(o)+c);c+=i[p].attributes.position.count}f.setIndex(h)}for(let c in r){let h=Bd(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;f.setAttribute(c,h)}for(let c in a){let h=a[c][0].length;if(h!==0){f.morphAttributes=f.morphAttributes||{},f.morphAttributes[c]=[];for(let p=0;p<h;++p){let m=[];for(let y=0;y<a[c].length;++y)m.push(a[c][y][p]);let o=Bd(m);if(!o)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;f.morphAttributes[c].push(o)}}}return f}function Bd(i){let e,t,n,s=-1,r=0;for(let u=0;u<i.length;++u){let c=i[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),l=new Gt(a,t,n),f=0;for(let u=0;u<i.length;++u){let c=i[u];if(c.isInterleavedBufferAttribute){let h=f/t;for(let p=0,m=c.count;p<m;p++)for(let o=0;o<t;o++){let y=c.getComponent(p,o);l.setComponent(p+h,o,y)}}else a.set(c.array,f);f+=c.count*t}return s!==void 0&&(l.gpuType=s),l}var ei=[{id:"apartment",name:"Safehouse Apartment",bi:3,bj:5,w:26,d:22,h:22,col:12167322,mk:4891647,icon:"\u{1F3E0}",sign:"APARTMENTS"},{id:"garage",name:"Modshop Garage",bi:2,bj:6,w:30,d:22,h:8,col:7043720,mk:16756768,icon:"\u{1F527}",sign:"MODSHOP"},{id:"gun",name:"Bullseye Arms",bi:3,bj:7,w:24,d:18,h:7,col:8014394,mk:16728128,icon:"\u{1F52B}",sign:"BULLSEYE ARMS"},{id:"clothes",name:"Threadz Clothing",bi:2,bj:4,w:24,d:18,h:8,col:13073050,mk:13660415,icon:"\u{1F455}",sign:"THREADZ"},{id:"store",name:"QuickMart",bi:4,bj:8,w:24,d:16,h:6,col:3971674,mk:4259728,icon:"\u{1F6D2}",sign:"QUICKMART 24H"},{id:"bank",name:"Costa Verde Bank",bi:5,bj:5,w:44,d:34,h:20,col:14209728,mk:16765514,icon:"\u{1F3E6}",sign:"COSTA BANK"},{id:"police",name:"Police Station",bi:6,bj:3,w:34,d:24,h:12,col:3824282,mk:4227327,icon:"\u{1F693}",sign:"POLICE DEPT"},{id:"hospital",name:"St. Marta Hospital",bi:7,bj:8,w:40,d:28,h:16,col:15265006,mk:16736384,icon:"\u{1F3E5}",sign:"HOSPITAL"},{id:"spray",name:"Spray & Go",bi:5,bj:8,w:22,d:16,h:6,col:15253536,mk:3203296,icon:"\u{1F3A8}",sign:"SPRAY & GO"},{id:"race",name:"Street Race Start",bi:4,bj:2,w:10,d:8,h:4,col:3355443,mk:16777215,icon:"\u{1F3C1}",sign:"RACE"},{id:"gas",name:"Gas Station",bi:6,bj:1,w:16,d:10,h:5,col:12595248,mk:16744496,icon:"\u26FD",sign:"FUEL"}];function ts(i){let e=(Me(i.bi)+Me(i.bi+1))/2,t=Me(i.bj)+yt(i.bj)+4.5;return{x:e,z:t}}function sh(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ti(n);return s.colorSpace=Zt,s.anisotropy=4,s}function kd(i,e,t="#fff"){return sh(256,64,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle=t,n.lineWidth=4,n.strokeRect(4,4,s-8,r-8),n.fillStyle=t,n.font="bold 30px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(i,s/2,r/2+2)})}function Hd(i){let e={rects:new Map,all:[],barrels:[],pois:ei,trees:0},t=(I,V,j,Y,ie,ce,de)=>{let xe={x0:j,x1:Y,z0:ie,z1:ce,h:de},Ae=I*32+V;return(e.rects.get(Ae)||e.rects.set(Ae,[]).get(Ae)).push(xe),e.all.push(xe),xe};e.near=(I,V)=>{let j=Math.floor((I+600)/100),Y=Math.floor((V+600)/100),ie=[];for(let ce=-1;ce<=1;ce++)for(let de=-1;de<=1;de++){let xe=e.rects.get((j+ce)*32+(Y+de));if(xe)for(let Ae of xe)ie.push(Ae)}return ie};let n=512,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d"),a=r.createImageData(n,n),l={port:[112,114,118],beach:[218,196,142],hills:[84,126,58],lake:[40,110,150],slums:[112,92,70],downtown:[88,90,96],suburb:[96,140,70],desert:[206,168,106],mountain:[110,104,98],forest:[44,92,50]};for(let I=0;I<n;I++)for(let V=0;V<n;V++){let j=V/n*2e3-1e3,Y=I/n*2e3-1e3,ie;j>606?ie="desert":j<-606?ie="beach":Y<-606?ie="mountain":Y>606?ie="forest":ie=es(Ue(Math.floor((j+600)/100),0,11),Ue(Math.floor((Y+600)/100),0,11));let ce=l[ie].slice(),de=(Math.sin(V*12.9898+I*78.233)*43758.5453%1+1)%1*14-7;if(j<-660&&(ce=[40,120,160]),ie==="forest"&&Y>606&&(ce=[44,92,50]),ie==="lake"){let Ae=((j+600)%100+100)%100,ne=((Y+600)%100+100)%100;(Ae<6||Ae>94||ne<6||ne>94)&&(ce=[190,176,130])}let xe=(I*n+V)*4;a.data[xe]=Ue(ce[0]+de,0,255),a.data[xe+1]=Ue(ce[1]+de,0,255),a.data[xe+2]=Ue(ce[2]+de,0,255),a.data[xe+3]=255}r.putImageData(a,0,0);let f=new Ti(s);f.colorSpace=Zt,f.minFilter=Fn,f.anisotropy=4;let u=new gt({color:16777215});u.onBeforeCompile=I=>{Object.assign(I.uniforms,{uGround:{value:f},uWet:d.U.uWet,uSky:d.U.uSky,uTime:d.U.uTime,uNight:d.U.uNight}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(transformed,1.0)).xyz;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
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
}`)};let c=new ze(new an(4e3,4e3),u);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,i.add(c);let h=new gt({color:1863572});h.onBeforeCompile=I=>{I.uniforms.uTime=d.U.uTime,I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*0.08+uTime*0.9)*0.5+cos(position.y*0.07+uTime*0.7)*0.4;
vWP=(modelMatrix*vec4(transformed,1.0)).xyz;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vWP;`).replace("#include <color_fragment>",`#include <color_fragment>
 { float f=smoothstep(-646.0,-662.0,vWP.x); float st=sin(vWP.x*0.5+vWP.z*0.3+uTime*2.0)*sin(vWP.z*0.4-uTime*1.3);
   diffuseColor.rgb+=vec3(0.05,0.1,0.12)*st; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.9,0.97,1.0),f*(0.5+0.5*sin(vWP.z*0.8+uTime*2.5))); }`)};let p=new ze(new an(1400,3e3,60,60),h);p.rotation.x=-Math.PI/2,p.position.set(-1355,-.4,0),i.add(p);let m=new ht(1,1,1);m.translate(0,.5,0);let o=new gt({color:16777215});o.onBeforeCompile=I=>{I.uniforms.uNight=d.U.uNight,I.uniforms.uWet=d.U.uWet,I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vNW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*instanceMatrix*vec4(transformed,1.0)).xyz; vNW=normalize(mat3(instanceMatrix)*normal);`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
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
   } }`)};let y=new Map,x=[],g=new Ve;function v(I,V,j,Y,ie,ce,de,xe,Ae=!0){x.push({k:Math.floor(I/4)*8+Math.floor(V/4),cx:j,cz:Y,w:ie,d:ce,h:de,col:xe}),Ae&&t(I,V,j-ie/2,j+ie/2,Y-ce/2,Y+ce/2,de)}let b={downtown:[9082536,7307156,11055288,8030862,6187642,12101776],port:[9071184,6978176,9465952,7831430],beach:[15784104,9425112,15769760,15920336,10539168],hills:[15789024,15260872,14209216,16117992],slums:[9071192,7240298,10127978,8022650,5925498,10516576],suburb:[14733488,13227712,14203048,12110040,15261912,13680784]},M=new Map(ei.map(I=>[I.bi*32+I.bj,I])),T=[12597547,2719929,15105570,2600544,15844367,8359053,9323693],w=[];for(let I=0;I<12;I++)for(let V=0;V<12;V++){let j=es(I,V),Y=Me(I)+yt(I)+4,ie=Me(I+1)-yt(I+1)-4,ce=Me(V)+yt(V)+4,de=Me(V+1)-yt(V+1)-4,xe=(Y+ie)/2,Ae=(ce+de)/2,ne=ie-Y,pe=de-ce,me=M.get(I*32+V),Ie=b[j]||b.suburb;if(j==="lake"){t(I,V,Y-2,ie+2,ce-2,de+2,5);continue}if(me){v(I,V,xe,Ae+8,me.w,me.d,me.h,me.col),e.poiBuilding=e.poiBuilding||{},e.poiBuilding[me.id]={x:xe,z:Ae+8,w:me.w,d:me.d,h:me.h};for(let fe=0;fe<6;fe++)w.push([Y+Je(2,ne-2),ce+Je(2,pe-2)]);continue}if(j==="downtown")if(mn()<.5)v(I,V,xe,Ae,Je(46,66),Je(46,66),Je(70,170),Qn(Ie));else for(let fe=0;fe<2;fe++)for(let Fe=0;Fe<2;Fe++)v(I,V,Y+ne*(.25+.5*fe),ce+pe*(.25+.5*Fe),Je(26,34),Je(26,34),Je(34,100),Qn(Ie));else if(j==="port")if(V===9||mn()<.4){for(let Be=0;Be<14;Be++){let ut=2.6*Math.ceil(Je(1,3)),K=Y+8+Be%4*18,Lt=ce+8+Math.floor(Be/4)*18;v(I,V,K,Lt,12,2.6*2.2,ut,Qn(T))}let fe=xe,Fe=Ae;v(I,V,fe-14,Fe,2,2,34,14721056),v(I,V,fe+14,Fe,2,2,34,14721056),v(I,V,fe,Fe,32,2,2,14721056,!1),x[x.length-1].cy=34,e.barrels.push({x:xe+20,z:Ae+30,t:"barrel"},{x:xe+22,z:Ae+30,t:"barrel"},{x:xe+21,z:Ae+32,t:"barrel"})}else v(I,V,Y+ne*.27,Ae,Je(28,36),Je(50,70),Je(10,16),Qn(Ie)),v(I,V,Y+ne*.74,Ae,Je(28,36),Je(50,70),Je(10,16),Qn(Ie)),e.barrels.push({x:xe,z:Ae+pe*.4,t:"barrel"},{x:xe+2,z:Ae+pe*.4,t:"barrel"});else if(j==="beach"){for(let fe=0;fe<3;fe++)v(I,V,ie-10,ce+pe*(.18+.32*fe),Je(12,18),Je(16,22),Je(5,12),Qn(Ie));for(let fe=0;fe<5;fe++)w.push([Y+Je(0,ne*.5),ce+Je(0,pe)])}else if(j==="hills"){let fe=1+Math.floor(mn()*2);for(let Fe=0;Fe<fe;Fe++)v(I,V,Y+ne*(Fe?.7:.3),ce+pe*(.3+.4*mn()),Je(24,32),Je(20,28),Je(9,14),Qn(Ie));for(let Fe=0;Fe<14;Fe++)w.push([Y+Je(0,ne),ce+Je(0,pe)])}else if(j==="slums")for(let fe=0;fe<3;fe++)for(let Fe=0;Fe<3;Fe++)mn()<.92&&v(I,V,Y+ne*(.17+.33*fe),ce+pe*(.17+.33*Fe),Je(15,22),Je(15,22),Je(6,19),Qn(Ie));else{for(let fe=0;fe<3;fe++)for(let Fe=0;Fe<3;Fe++)mn()<.85&&v(I,V,Y+ne*(.17+.33*fe),ce+pe*(.17+.33*Fe),Je(12,17),Je(12,17),Je(5,8),Qn(Ie));for(let fe=0;fe<4;fe++)w.push([Y+Je(0,ne),ce+Je(0,pe)])}}{let I=ei.find(j=>j.id==="gas"),V=ts(I);for(let j=0;j<4;j++)e.barrels.push({x:V.x-9+j*6,z:V.z+10,t:"pump"})}let _=new Map;for(let I of x)_.has(I.k)||_.set(I.k,[]),_.get(I.k).push(I);let S=new Ut;for(let[I,V]of _){let j=new Un(m,o,V.length);V.forEach((Y,ie)=>{S.position.set(Y.cx,Y.cy||0,Y.cz),S.scale.set(Y.w,Y.h,Y.d),S.rotation.set(0,0,0),S.updateMatrix(),j.setMatrixAt(ie,S.matrix),g.setHex(Y.col);let ce=.9+mn()*.2;g.multiplyScalar(ce),j.setColorAt(ie,g)}),j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0,j.castShadow=!0,j.receiveShadow=!0,j.computeBoundingSphere(),i.add(j)}for(let I of ei){let V=e.poiBuilding&&e.poiBuilding[I.id];if(!V)continue;let j=kd(I.sign,"#"+new Ve(I.mk).getHexString().replace(/^/,""),"#fff"),Y=new ze(new an(Math.min(18,V.w*.8),4.5),new pt({map:j}));Y.position.set(V.x,Math.min(V.h-1.5,6.5),V.z-V.d/2-.05),Y.rotation.y=Math.PI,i.add(Y);let ie=Y.clone();ie.position.z=V.z+V.d/2+.05,ie.rotation.y=0,i.add(ie)}[["NOVAFIZZ","#d12a5a"],["SUNRISE MOBILE","#e08a10"],["KOI BURGER","#2a8a4a"],["ZEPHYR AIR","#2a6ad0"],["VOLTA ENERGY","#8a2ad0"],["PALMA RESORTS","#10a8a0"],["TURBO TIRE","#c03030"],["CASA VERDE","#3a7a3a"]].forEach((I,V)=>{let j=kd(I[0],I[1]),Y=2+V,ie=V*137%90-45,ce=Me(Y%12+0)+yt(Y)+3,de=Me(6)-60+ie*3,xe=Me(6)+22+(V%2?0:-44),Ae=-500+V*120,ne=new ze(new ht(.8,12,.8),new gt({color:5592405}));ne.position.set(xe,6,Ae),i.add(ne);let pe=new ze(new an(16,4),new pt({map:j,side:dn}));pe.position.set(xe,13,Ae),pe.rotation.y=Math.PI/2,i.add(pe),t(5,5,xe-.5,xe+.5,Ae-.5,Ae+.5,12),e.all.pop(),e.rects.get(165).pop()});for(let I=0;I<10;I++){let V=sh(128,128,(xe,Ae,ne)=>{xe.fillStyle="rgba(0,0,0,0)",xe.clearRect(0,0,Ae,ne);let pe=["#ff3a8c","#3affd0","#ffe03a","#8a3aff"];xe.lineWidth=10,xe.lineCap="round";for(let me=0;me<4;me++)xe.strokeStyle=pe[(I+me)%4],xe.beginPath(),xe.moveTo(10+Math.random()*30,20+me*26),xe.bezierCurveTo(40,Math.random()*128,80,Math.random()*128,120,20+me*26),xe.stroke()}),j=new ze(new an(7,7),new pt({map:V,transparent:!0})),Y=8+I%4,ie=8+Math.floor(I/4)%4,ce=Me(Y)+yt(Y)+4,de=Me(ie)+yt(ie)+4;j.position.set(ce-.3+I%3*0,3.8,de+12+I*5%60),j.rotation.y=-Math.PI/2,i.add(j)}let C=new jt(.25,.35,2.4,5);C.translate(0,1.2,0);let z=new zn(2,3.6,6);z.translate(0,3.6,0);let B=new zn(1.5,3,6);B.translate(0,5.6,0);function Z(I,V){let j=new Ve(V),Y=I.attributes.position.count,ie=new Float32Array(Y*3);for(let ce=0;ce<Y;ce++)ie[ce*3]=j.r,ie[ce*3+1]=j.g,ie[ce*3+2]=j.b;return I.setAttribute("color",new Gt(ie,3)),I}let N=Ws([Z(C,5914664),Z(z,3111482),Z(B,3836484)].map(I=>I.toNonIndexed()));for(let I=0;I<900;I++){let V=Je(-640,900),j=Je(625,900);V<-640||w.push([V,j])}for(let I=0;I<120;I++)w.push([Je(-640,-612),Je(-590,590)]);for(let I=0;I<260;I++)w.push([Je(620,700),Je(-600,600)]);let $=new Un(N,new gt({vertexColors:!0}),w.length);w.forEach((I,V)=>{let j=Je(.8,1.6);S.position.set(I[0],0,I[1]),S.scale.set(j,j*Je(.9,1.3),j),S.rotation.set(0,mn()*6,0),S.updateMatrix(),$.setMatrixAt(V,S.matrix),g.setHSL(.28+mn()*.08,.5,.8+mn()*.3),$.setColorAt(V,g)}),$.castShadow=!1,$.computeBoundingSphere(),i.add($);let P=new gt({color:8024424,flatShading:!0});for(let I=0;I<16;I++){let V=Je(120,260),j=Je(120,260),Y=new ze(new zn(V,j,7,2),P);Y.position.set(-900+I*130+Je(-30,30),j/2-4,-820-Je(0,250)),Y.rotation.y=mn()*6,Y.scale.y=1,i.add(Y);let ie=new ze(new zn(V*.3,j*.28,7),new gt({color:15790837,flatShading:!0}));ie.position.set(Y.position.x,j*.86-4,Y.position.z),ie.rotation.y=Y.rotation.y,i.add(ie)}for(let I=0;I<8;I++){let V=Je(100,200),j=Je(90,170),Y=new ze(new zn(V,j,7,2),new gt({color:10520680,flatShading:!0}));Y.position.set(1150+Je(0,200),j/2-4,-700+I*190),i.add(Y)}let F=[];for(let I=0;I<13;I++){let V=yt(I),j=Me(I);for(let Y=-6;Y<6;Y++){let ie=Y*100+25,ce=Y*100+75;for(let de of[ie,ce])for(let xe of[-1,1]){let Ae=xe*(V+1.4);F.push([j+Ae,de,xe>0?-1:1,0]),F.push([de,j+Ae,0,xe>0?-1:1])}}}let O=F.filter(I=>Math.abs(I[0])<600&&Math.abs(I[1])<600&&!(I[0]>400&&I[1]<-400&&!1)),H=new Un(new ht(.22,7,.22).translate(0,3.5,0),new gt({color:4211784}),O.length),W=new Un(new ht(.9,.25,.5).translate(0,7.1,0),new pt({color:16770728}),O.length),E=sh(64,64,I=>{let V=I.createRadialGradient(32,32,0,32,32,32);V.addColorStop(0,"rgba(255,220,150,0.9)"),V.addColorStop(1,"rgba(255,200,120,0)"),I.fillStyle=V,I.fillRect(0,0,64,64)});E.colorSpace=Hn;let U=new pt({map:E,transparent:!0,depthWrite:!1,blending:Tn,opacity:0});e.glowMat=U,e.lampHead=W.material;let G=new Un(new an(16,16).rotateX(-Math.PI/2).translate(0,.08,0),U,O.length);O.forEach((I,V)=>{S.position.set(I[0],0,I[1]),S.scale.set(1,1,1),S.rotation.set(0,0,0),S.updateMatrix(),H.setMatrixAt(V,S.matrix),W.setMatrixAt(V,S.matrix),S.position.set(I[0]+I[2]*-3,0,I[1]+I[3]*-3),S.updateMatrix(),G.setMatrixAt(V,S.matrix)}),H.computeBoundingSphere(),W.computeBoundingSphere(),G.computeBoundingSphere(),i.add(H,W,G),e.lampCount=O.length,e.markers=[];let D=new jt(2.2,2.2,6,20,1,!0);for(let I of ei){let V=ts(I),j=new ze(D,new pt({color:I.mk,transparent:!0,opacity:.32,side:dn,depthWrite:!1,blending:Tn}));j.position.set(V.x,3,V.z),i.add(j),e.markers.push({poi:I,mesh:j,x:V.x,z:V.z})}return e}var rh=i=>new Ve(i),bv=[[0,{top:"#04061a",hor:"#0a1030",sun:"#8899cc",si:0,hs:"#1a2450",hg:"#0c0e18",hi:.55,fog:"#0a0e24"}],[5,{top:"#0a1030",hor:"#2a2a58",sun:"#8899cc",si:0,hs:"#2a3060",hg:"#10121a",hi:.55,fog:"#1a1c3a"}],[6.5,{top:"#3a5a9a",hor:"#ff9a5a",sun:"#ffb070",si:1.5,hs:"#9ab0d8",hg:"#4a4030",hi:.7,fog:"#e0a080"}],[9,{top:"#2f6fd0",hor:"#a4c8ee",sun:"#fff2dc",si:2.6,hs:"#b0d0ff",hg:"#6a6a50",hi:.85,fog:"#a8c8e8"}],[13,{top:"#2a68d0",hor:"#acd2f2",sun:"#ffffff",si:2.9,hs:"#b8d4ff",hg:"#707058",hi:.9,fog:"#aecee8"}],[17,{top:"#3a68b8",hor:"#f0b078",sun:"#ffc080",si:2.5,hs:"#c0c8e8",hg:"#605040",hi:.8,fog:"#e8b890"}],[18.8,{top:"#4a3a7a",hor:"#ff6a3a",sun:"#ff7a40",si:1.6,hs:"#a08ab8",hg:"#4a3a30",hi:.65,fog:"#c86a50"}],[20.5,{top:"#1a1a4a",hor:"#7a3a6a",sun:"#8a5a90",si:.1,hs:"#4a4a88",hg:"#1a1a28",hi:.6,fog:"#4a2a50"}],[22,{top:"#06081c",hor:"#10163a",sun:"#8899cc",si:0,hs:"#202858",hg:"#0c0e18",hi:.55,fog:"#0c1028"}],[24,{top:"#04061a",hor:"#0a1030",sun:"#8899cc",si:0,hs:"#1a2450",hg:"#0c0e18",hi:.55,fog:"#0a0e24"}]],yl=bv.map(i=>[i[0],Object.fromEntries(Object.entries(i[1]).map(([e,t])=>[e,typeof t=="string"?rh(t):t]))]);function Sv(i){let e=0;for(;e<yl.length-2&&i>=yl[e+1][0];)e++;let t=yl[e],n=yl[e+1],s=Ue((i-t[0])/(n[0]-t[0]),0,1),r={};for(let a in t[1])r[a]=t[1][a].isColor?t[1][a].clone().lerp(n[1][a],s):je(t[1][a],n[1][a],s);return r}var Gd={clear:{fog:.0016,rain:0,wet:0,cloud:.18,dark:0,light:1},cloudy:{fog:.0026,rain:0,wet:0,cloud:.75,dark:.35,light:.85},rain:{fog:.0042,rain:1,wet:1,cloud:1,dark:.6,light:.7},fog:{fog:.0125,rain:0,wet:.2,cloud:.5,dark:.3,light:.85},storm:{fog:.0055,rain:1.7,wet:1,cloud:1,dark:.85,light:.5}};function Vd(i,e){let t={hour:17.6,weatherName:"clear",w:{...Gd.clear},nextChange:150,flash:0,thunderQ:[],forced:!1};i.fog=new yr(11193582,.0016);let n=new wn({side:Qt,depthWrite:!1,fog:!1,uniforms:{uTop:{value:rh("#2f6fd0")},uHor:{value:rh("#a4c8ee")},uSun:{value:new X(0,1,0)},uNight:d.U.uNight,uTime:d.U.uTime,uCloud:{value:.2},uFlash:{value:0},uDark:{value:0}},vertexShader:"varying vec3 vDir; void main(){vDir=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position=p.xyww;}",fragmentShader:`varying vec3 vDir; uniform vec3 uTop,uHor,uSun; uniform float uNight,uTime,uCloud,uFlash,uDark;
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
      col+=uFlash*vec3(0.7,0.75,1.0)*(0.4+cl); gl_FragColor=vec4(col,1.0); }`}),s=new ze(new Xi(1500,24,16),n);s.renderOrder=-10,s.frustumCulled=!1,i.add(s),t.dome=s;let r=new Fs(16777215,2);r.castShadow=!0,i.add(r,r.target),t.sun=r;let a=new Fs(8952285,.3);i.add(a,a.target),t.moon=a;let l=new Xr(11193599,6706500,.8);i.add(l),t.hemi=l,t.setShadow=(m,o)=>{if(r.castShadow=m,m){r.shadow.mapSize.set(o,o);let y=r.shadow.camera;y.left=-55,y.right=55,y.top=55,y.bottom=-55,y.near=1,y.far=260,r.shadow.bias=-6e-4,r.shadow.normalBias=.4,r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null)}};let f=1100,u=new Float32Array(f*6),c=new Float32Array(f*3);for(let m=0;m<f;m++)c[m*3]=he(-30,30),c[m*3+1]=he(0,26),c[m*3+2]=he(-30,30);let h=new Ft;h.setAttribute("position",new Gt(u,3));let p=new Rr(h,new wi({color:11189200,transparent:!0,opacity:0,depthWrite:!1}));return p.frustumCulled=!1,p.visible=!1,i.add(p),t.setWeather=(m,o)=>{t.weatherName=m,t.forced=!!o,t.nextChange=o?9999:he(150,300)},t.update=(m,o,y,x=1)=>{t.hour=(t.hour+m*x/60)%24;let g=t.hour,v=Sv(g),b=Gd[t.weatherName];for(let Z in b)t.w[Z]=je(t.w[Z],b[Z],Math.min(1,m*.35));if(t.nextChange-=m,t.nextChange<=0&&!t.forced){let Z=Math.random();t.setWeather(Z<.45?"clear":Z<.65?"cloudy":Z<.82?"rain":Z<.92?"fog":"storm")}let M=g>=19?Qi(19,21,g):g<5?1:g<6.5?1-Qi(5,6.5,g):0;d.U.uNight.value=M,d.U.uWet.value=t.w.wet;let T=(g-6.5)/12*Math.PI,w=new X(Math.cos(T),Math.sin(T),.32).normalize(),_=w.y,S=Qi(-.12,.12,_);t.sun.color.copy(v.sun),t.sun.intensity=v.si*S*je(1,.3,t.w.dark)*(1+.2*t.flash),t.sun.position.copy(y).addScaledVector(w,120),t.sun.target.position.copy(y),_<.04&&t.sun.castShadow&&(t.sun.position.y=Math.max(t.sun.position.y,y.y+18)),t.moon.intensity=.45*M*(1-t.w.dark*.5),t.moon.position.copy(y).addScaledVector(w,-120),t.moon.target.position.copy(y),t.hemi.color.copy(v.hs),t.hemi.groundColor.copy(v.hg),t.hemi.intensity=v.hi*(.9+.5*M)*t.w.light+t.flash*1.2;let L=v.fog.clone().lerp(new Ve(8028812),t.w.dark*.55*(1-M*.8));i.fog.color.copy(L),i.fog.density=t.w.fog,d.U.uSky.value.copy(v.hor);let C=n.uniforms;C.uTop.value.copy(v.top),C.uHor.value.copy(v.hor),C.uSun.value.copy(w),C.uCloud.value=t.w.cloud,C.uDark.value=t.w.dark,C.uFlash.value=t.flash,s.position.copy(o.position),t.weatherName==="storm"&&Math.random()<m*.12&&t.flash<.1&&(t.flash=1,t.thunderQ.push(he(.4,2.8))),t.flash=Math.max(0,t.flash-m*3.2);for(let Z=t.thunderQ.length-1;Z>=0;Z--)t.thunderQ[Z]-=m,t.thunderQ[Z]<=0&&(t.thunderQ.splice(Z,1),d.audio&&d.audio.thunder());let z=Math.min(1,t.w.rain);if(p.visible=t.w.rain>.03,p.material.opacity=.28*Math.min(1.3,t.w.rain)*(M>.5?1.3:1),p.visible){let Z=o.position,N=h.attributes.position.array,$=34,P=.12;for(let F=0;F<f;F++){c[F*3+1]-=$*m,c[F*3+1]<-1&&(c[F*3+1]+=26,c[F*3]=he(-30,30),c[F*3+2]=he(-30,30));let O=Z.x+c[F*3],H=Z.y-3+c[F*3+1],W=Z.z+c[F*3+2];N[F*6]=O,N[F*6+1]=H,N[F*6+2]=W,N[F*6+3]=O+P,N[F*6+4]=H+.9,N[F*6+5]=W}h.attributes.position.needsUpdate=!0}let B=Qi(.05,.8,M+(t.w.dark>.5?.25:0));d.world&&(d.world.glowMat.opacity=.65*B,d.world.lampHead.color.setRGB(je(.35,1,B),je(.33,.9,B),je(.28,.65,B))),t.night=M,t.elev=_,e.toneMappingExposure=je(1,1.18,M*.6)},t}var Ml=i=>440*Math.pow(2,(i-69)/12),bl=[{name:"Costa FM 101.3",genre:"Synthwave",dj:"DJ Marisol",bpm:104,col:"#ff4fa8"},{name:"Hot 95 Beats",genre:"Hip-Hop",dj:"MC Tavo",bpm:90,col:"#ffd23a"},{name:"Dune Rock Radio",genre:"Desert Rock",dj:"Big Ray",bpm:128,col:"#ff7a30"}],wv={0:["You are listening to Costa FM, the sound of the sunset.","Palm trees, neon and a full tank. That is Costa Verde.","Next up, something smooth for the night drive."],1:["Hot 95, where the bass never sleeps.","Shout out to everybody stuck in downtown traffic.","Tavo on the mic, keep it moving, Costa Verde."],2:["Dune Rock Radio, turn it up until the speakers cry.","Big Ray here. Dust, riffs and open highway.","This one goes out to the desert crew."]},Tv=["Sounds like somebody has the whole police department on their tail! Keep driving!","Breaking: a chase is heating up. Whoever you are, do not slow down.","Sirens everywhere tonight. I love this city."];function Wd(){let i={ctx:null,on:!1,vol:.8,musicVol:.6,station:-1,intensity:0,engines:[],siren:null},e,t,n,s,r,a,l,f,u;i.init=function(){if(e){e.state==="suspended"&&e.resume();return}try{e=new(window.AudioContext||window.webkitAudioContext)}catch{return}i.ctx=e,t=e.createGain(),t.gain.value=i.vol;let P=e.createDynamicsCompressor();P.threshold.value=-14,P.ratio.value=6,t.connect(P),P.connect(e.destination),n=e.createGain(),s=e.createGain(),r=e.createGain(),s.gain.value=i.musicVol*.6,r.gain.value=.7,n.connect(t),s.connect(t),r.connect(t);let F=e.sampleRate*1.6,O=e.createBuffer(2,F,e.sampleRate);for(let I=0;I<2;I++){let V=O.getChannelData(I);for(let j=0;j<F;j++)V[j]=(Math.random()*2-1)*Math.pow(1-j/F,2.6)}a=e.createConvolver(),a.buffer=O,l=e.createGain(),l.gain.value=.5,l.connect(a);let H=e.createGain();H.gain.value=.6,a.connect(H),H.connect(t);let W=e.sampleRate*2;f=e.createBuffer(1,W,e.sampleRate);let E=f.getChannelData(0);for(let I=0;I<W;I++)E[I]=Math.random()*2-1;u=e.createBuffer(1,W,e.sampleRate);let U=u.getChannelData(0),G=0;for(let I=0;I<W;I++)G=(G+.02*(Math.random()*2-1))/1.02,U[I]=G*3.5;for(let I=0;I<5;I++){let V=e.createOscillator(),j=e.createOscillator();V.type="sawtooth",j.type="square";let Y=e.createBiquadFilter();Y.type="lowpass",Y.frequency.value=500;let ie=e.createGain();ie.gain.value=0;let ce=e.createStereoPanner();V.connect(Y),j.connect(Y),Y.connect(ie),ie.connect(ce),ce.connect(n),V.start(),j.start(),i.engines.push({o1:V,o2:j,f:Y,g:ie,pan:ce,car:null})}{let I=e.createOscillator();I.type="triangle";let V=e.createGain();V.gain.value=0;let j=e.createBiquadFilter();j.type="bandpass",j.frequency.value=1100,j.Q.value=.7,I.connect(j),j.connect(V),V.connect(n),I.start(),i.siren={o:I,g:V}}let D=(I,V,j,Y)=>{let ie=e.createBufferSource();ie.buffer=I,ie.loop=!0;let ce=e.createBiquadFilter();ce.type=V,ce.frequency.value=j,Y&&(ce.Q.value=Y);let de=e.createGain();return de.gain.value=0,ie.connect(ce),ce.connect(de),de.connect(r),ie.start(),{s:ie,f:ce,g:de}};i.rainBed=D(f,"highpass",1400,.5),i.windBed=D(f,"bandpass",500,.6),i.cityBed=D(u,"lowpass",380),i.seaBed=D(f,"lowpass",700),i.on=!0,i.startRadioLoop()},i.setVol=P=>{i.vol=P,t&&(t.gain.value=P)},i.setMusicVol=P=>{i.musicVol=P,s&&(s.gain.value=P*.6)};let c=(P,F)=>{let O=d.cam;if(!O)return{g:1,p:0};let H=P-O.position.x,W=F-O.position.z,E=Math.sqrt(H*H+W*W),U=Math.cos(d.camYaw||0),G=-Math.sin(d.camYaw||0),D=(H*-U+W*-G)/(E||1);return{g:Ue(1/(1+E*E/900),0,1),p:Ue(D*.8,-1,1),d:E}};i.spat=c;function h(P,F,O,H,W,E,U,G){if(!e)return;let D=e.createBufferSource();D.buffer=f,D.loop=!0;let I=e.createBiquadFilter();I.type=H,I.frequency.value=W,E&&(I.Q.value=E);let V=e.createGain();V.gain.setValueAtTime(0,P),V.gain.linearRampToValueAtTime(O,P+.004),V.gain.exponentialRampToValueAtTime(1e-4,P+F),D.connect(I),I.connect(V);let j=V;if(G){let Y=e.createStereoPanner();Y.pan.value=G.p,V.connect(Y),j=Y}return j.connect(U||n),D.start(P,Math.random()),D.stop(P+F+.05),V}function p(P,F,O,H,W,E,U,G){if(!e)return;let D=e.createOscillator();D.type=O,D.frequency.setValueAtTime(H,P),W&&D.frequency.exponentialRampToValueAtTime(W,P+F);let I=e.createGain();I.gain.setValueAtTime(0,P),I.gain.linearRampToValueAtTime(E,P+.005),I.gain.exponentialRampToValueAtTime(1e-4,P+F),D.connect(I);let V=I;if(G){let j=e.createStereoPanner();j.pan.value=G.p,I.connect(j),V=j}V.connect(U||n),D.start(P),D.stop(P+F+.05)}let m=()=>e?e.currentTime:0;i.gun=(P,F,O)=>{if(!e)return;let H=F===void 0?{g:1,p:0,d:0}:c(F,O),W=m(),E={pistol:[.5,2200,.18],smg:[.38,3e3,.12],shotgun:[.9,1200,.3],rifle:[.6,1800,.2],sniper:[1,900,.5],rpg:[1,500,.6]}[P]||[.5,2e3,.15],U=E[0]*Math.max(.05,H.g);if(h(W,E[2],U,"lowpass",E[1],.7,n,H),p(W,.12,"sine",140,40,U*.9,n,H),H.d>20||P==="sniper"||P==="shotgun"){let G=h(W,E[2]*1.5,U*.5,"lowpass",E[1]*.6,.7,l,H)}},i.step=(P,F)=>{if(!e)return;let O={concrete:[2200,.1],sand:[600,.07],grass:[900,.07],water:[1800,.12]}[P]||[1800,.08];h(m(),.07,O[1]*(F||1),"bandpass",O[0],1.2)},i.punch=(P,F)=>{let O=c(P,F);p(m(),.12,"sine",160,60,.5*O.g,n,O),h(m(),.08,.3*O.g,"lowpass",900,.7,n,O)},i.impact=(P,F,O)=>{let H=F===void 0?{g:1,p:0}:c(F,O),W=Ue(P,.1,1)*H.g;h(m(),.25,W*.9,"lowpass",1400,.8,n,H),p(m(),.2,"sawtooth",120,50,W*.35,n,H),P>.5&&h(m()+.02,.3,W*.35,"highpass",3500,.5,n,H)},i.explosion=(P,F)=>{let O=c(P,F),H=Ue(O.g*1.4,.15,1.2);h(m(),1.4,H,"lowpass",500,.6,n,O),h(m(),1.8,H*.6,"lowpass",300,.5,l,O),p(m(),.9,"sine",90,25,H*1.1,n,O)},i.thunder=()=>{e&&(h(m(),3.2,.9,"lowpass",260,.5,n),h(m()+.3,2.4,.5,"lowpass",200,.5,l))},i.horn=(P,F,O=1)=>{if(!e)return;let H=P===void 0?{g:1,p:0}:c(P,F),W=m();for(let E of[392*O,494*O]){let U=e.createOscillator();U.type="square",U.frequency.value=E;let G=e.createGain();G.gain.setValueAtTime(0,W),G.gain.linearRampToValueAtTime(.28*H.g,W+.02),G.gain.setValueAtTime(.28*H.g,W+.35),G.gain.linearRampToValueAtTime(0,W+.42);let D=e.createBiquadFilter();D.type="lowpass",D.frequency.value=2200;let I=e.createStereoPanner();I.pan.value=H.p,U.connect(D),D.connect(G),G.connect(I),I.connect(n),U.start(W),U.stop(W+.5)}},i.coin=()=>{let P=m();p(P,.12,"square",880,0,.15),p(P+.08,.2,"square",1320,0,.15)},i.ui=()=>{p(m(),.06,"triangle",700,0,.12)},i.shot=()=>{},i.shutter=()=>{h(m(),.05,.4,"highpass",3e3),h(m()+.08,.06,.3,"highpass",2500)},i.voice=(P,F,O)=>{if(!e)return;let H=F===void 0?{g:1,p:0}:c(F,O);if(H.g<.06)return;let W=m(),E=xt([110,130,170,210,240]),U=e.createOscillator();U.type="sawtooth";let G=P==="scream"?.7:.28;U.frequency.setValueAtTime(E*(P==="scream"?2.2:1),W),P==="scream"?(U.frequency.linearRampToValueAtTime(E*3.2,W+.25),U.frequency.linearRampToValueAtTime(E*2.4,W+G)):U.frequency.linearRampToValueAtTime(E*.85,W+G);let D=e.createBiquadFilter();D.type="bandpass",D.frequency.value=P==="scream"?900:600,D.Q.value=4;let I=e.createBiquadFilter();I.type="bandpass",I.frequency.value=P==="scream"?2200:1200,I.Q.value=5;let V=e.createGain();V.gain.setValueAtTime(0,W),V.gain.linearRampToValueAtTime(.35*H.g,W+.03),V.gain.linearRampToValueAtTime(0,W+G);let j=e.createStereoPanner();j.pan.value=H.p,U.connect(D),U.connect(I),D.connect(V),I.connect(V),V.connect(j),j.connect(n),U.start(W),U.stop(W+G+.05)},i.cash=()=>{let P=m();p(P,.1,"triangle",1046,0,.2),p(P+.07,.1,"triangle",1318,0,.2),p(P+.14,.25,"triangle",1568,0,.2)},i.fail=()=>{let P=m();p(P,.4,"sawtooth",300,120,.25),p(P+.3,.5,"sawtooth",200,70,.25)},i.win=()=>{let P=m();[523,659,784,1046].forEach((F,O)=>p(P+O*.12,.3,"triangle",F,0,.22))},i.slowmo=P=>{p(m(),.5,"sine",P?600:200,P?100:700,.3)},i.updateEngines=(P,F)=>{if(e)for(let O=0;O<i.engines.length;O++){let H=i.engines[O],W=P[O],E=e.currentTime;if(!W){H.g.gain.setTargetAtTime(0,E,.1);continue}let U=c(W.x,W.z),G=Math.abs(W.fwd||0),D=Math.min(5,Math.floor(G/9)),I=Ue((G-D*9)/9,0,1)*(D===0?1:.75)+.2+(W.throttle>0?.1:0),V=W.type==="bus"?42:W.type==="motorcycle"?90:W.type==="sports"?72:W.type==="muscle"?55:60,j=V*(.8+I*1.7)*(W.hp<.3?.9:1);H.o1.frequency.setTargetAtTime(j,E,.05),H.o2.frequency.setTargetAtTime(j*.5,E,.05),H.f.frequency.setTargetAtTime(250+I*900+(W.throttle>0?250:0),E,.05);let Y=(W.player?.17:.1)*(.55+.45*I+(W.throttle>0?.2:0))*(W.player?1:U.g*1.6);H.g.gain.setTargetAtTime(Ue(Y,0,.4),E,.06),H.pan.pan.setTargetAtTime(W.player?0:U.p,E,.05)}},i.updateSiren=(P,F)=>{if(!e||!i.siren)return;let O=e.currentTime;if(P===null){i.siren.g.gain.setTargetAtTime(0,O,.1);return}let H=(Math.sin(O*5.5)+1)/2;i.siren.o.frequency.setTargetAtTime(700+H*700,O,.02),i.siren.g.gain.setTargetAtTime(Ue(1/(1+P*P/1600),0,1)*.2,O,.1)},i.updateAmbient=(P,F,O,H)=>{if(!e)return;let W=e.currentTime;i.rainBed.g.gain.setTargetAtTime(Ue(P.rain*.12,0,.22),W,.5),i.windBed.g.gain.setTargetAtTime(.02+Ue(F/60,0,1)*.1+P.dark*.04,W,.4),i.windBed.f.frequency.setTargetAtTime(300+F*12,W,.4);let E={downtown:.22,suburb:.08,port:.12,slums:.14,beach:.05,hills:.04,desert:.02,forest:.03,mountain:.02,lake:.03}[O]||.05;i.cityBed.g.gain.setTargetAtTime(E,W,1),i.seaBed.g.gain.setTargetAtTime(H*.18,W,.6)};let o=0,y=0,x=0,g=()=>60/(i.station>=0?bl[i.station].bpm:100)/4,v=[[33,29,36,31],[28,28,31,26],[28,31,33,26]];function b(){return s}function M(P,F=.7){if(i._drumsOn===!1)return;let O=e.createOscillator();O.frequency.setValueAtTime(140,P),O.frequency.exponentialRampToValueAtTime(40,P+.12);let H=e.createGain();H.gain.setValueAtTime(F,P),H.gain.exponentialRampToValueAtTime(.001,P+.2),O.connect(H),H.connect(s),O.start(P),O.stop(P+.25)}function T(P,F=.35){h(P,.16,F,"bandpass",1800,.8,s),p(P,.1,"triangle",220,150,F*.6,s)}function w(P,F=.12,O=!1){h(P,O?.18:.04,F,"highpass",7e3,.5,s)}function _(P,F,O,H="sawtooth",W=.28,E=500){let U=e.createOscillator();U.type=H,U.frequency.value=Ml(F);let G=e.createBiquadFilter();G.type="lowpass",G.frequency.setValueAtTime(E*2,P),G.frequency.exponentialRampToValueAtTime(E,P+O);let D=e.createGain();D.gain.setValueAtTime(0,P),D.gain.linearRampToValueAtTime(W,P+.01),D.gain.exponentialRampToValueAtTime(.001,P+O),U.connect(G),G.connect(D),D.connect(s),U.start(P),U.stop(P+O+.05)}function S(P,F,O,H="square",W=.1,E=2200){let U=e.createOscillator();U.type=H,U.frequency.value=Ml(F);let G=e.createBiquadFilter();G.type="lowpass",G.frequency.value=E;let D=e.createGain();D.gain.setValueAtTime(W,P),D.gain.exponentialRampToValueAtTime(.001,P+O),U.connect(G),G.connect(D),D.connect(s),D.connect(l),U.start(P),U.stop(P+O+.05)}function L(P,F,O,H=.05){for(let W of F)for(let E of[-7,7]){let U=e.createOscillator();U.type="sawtooth",U.frequency.value=Ml(W),U.detune.value=E;let G=e.createBiquadFilter();G.type="lowpass",G.frequency.value=900;let D=e.createGain();D.gain.setValueAtTime(0,P),D.gain.linearRampToValueAtTime(H,P+O*.4),D.gain.linearRampToValueAtTime(0,P+O),U.connect(G),G.connect(D),D.connect(s),U.start(P),U.stop(P+O+.1)}}let C=P=>null;function z(P,F,O,H=.1){for(let W of[0,7,12]){let E=e.createOscillator();E.type="sawtooth",E.frequency.value=Ml(F+W);let U=e.createWaveShaper(),G=new Float32Array(256);for(let V=0;V<256;V++){let j=V/128-1;G[V]=Math.tanh(j*5)}U.curve=G;let D=e.createBiquadFilter();D.type="lowpass",D.frequency.value=2400;let I=e.createGain();I.gain.setValueAtTime(H,P),I.gain.exponentialRampToValueAtTime(.001,P+O),E.connect(U),U.connect(D),D.connect(I),I.connect(s),E.start(P),E.stop(P+O+.05)}}let B=[0,3,5,7,10,12,15];function Z(P,F,O,H){let W=Math.floor(F/16)%4,E=F%16,U=v[P][W];if(P===0){E%4===0&&M(O),(E===4||E===12)&&T(O),(E%2===1||H)&&w(O,.08+(H?.05:0),E===14),E%2===0&&_(O,U+(E%8===6?12:0),g()*1.6,"sawtooth",.25,450);let G=[0,7,12,16,12,7,3,7][E%8];E%1===0&&S(O,U+24+G+(W%2?3:0),g()*1.3,"square",.06,2600),E===0&&L(O,[U+24,U+31,U+36],g()*16,.04)}else if(P===1){let G=E%2===1?g()*.22:0,D=O+G;(E===0||E===6||E===10||E===13&&W%2)&&M(O,.85),(E===4||E===12)&&T(O,.4),(E%2===0||H&&E%2===1)&&w(D,.1,E===14),(E===0||E===7||E===10)&&_(O,U+(E===7?7:0),g()*3,"sine",.5,300),E%4===2&&Math.random()<.8&&S(O,U+36+B[(E*3+W*2)%7],g()*3,"triangle",.1,3e3),E===0&&L(O,[U+24,U+27,U+31],g()*16,.025)}else(E===0||E===8||E===10)&&M(O,.8),(E===4||E===12)&&T(O,.45),E%2===0&&w(O,.1,!1),E===0&&h(O,.9,.1,"highpass",5e3,.5,s),E%2===0&&z(O,U+12,g()*(E%4===0?1.9:.9),.07),E%4===3&&Math.random()<.5&&S(O,U+36+B[(E+W)%7],g()*2,"sawtooth",.07,3e3)}function N(P,F,O){if(O<.05)return;let H=P%16;H%4===0&&_(F,28+Math.floor(P/16)%2*3,g()*3.5,"sawtooth",.18*O,260),H%2===0&&w(F,.07*O),H===0&&O>.5&&M(F,.5*O),H===12&&O>.7&&T(F,.25*O),H%8===0&&S(F,40+(H%16?3:0)+Math.floor(O*7),g()*4,"sawtooth",.04*O,900)}let $=null;return i.startRadioLoop=function(){$||(o=e.currentTime+.1,$=setInterval(()=>{if(!e||e.state!=="running")return;let P=e.currentTime+.25;o<e.currentTime-1&&(o=e.currentTime+.05);let F=i.station>=0&&d.inCar,O=i.intensity;for(;o<P;)F?Z(i.station,y,o,i.intensity>.4):N(y,o,O),F&&O>.5&&N(y,o,O*.4),y++,o+=g()},60))},i.setStation=P=>{i.station=P,y=0,e&&(o=e.currentTime+.1)},i.nextStation=()=>{let P=i.station+1>=bl.length?-1:i.station+1;return i.setStation(P),P},i.djLine=P=>i.station<0?null:P?xt(Tv):xt(wv[i.station]),i}function Xd(i){let e={},t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.4,"rgba(255,255,255,0.6)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Ti(t),a=190,l=[],f=0;for(let w=0;w<a;w++){let _=new Ps({map:r,transparent:!0,depthWrite:!1,opacity:0}),S=new Tr(_);S.visible=!1,i.add(S),l.push({s:S,m:_,life:0,max:1,vx:0,vy:0,vz:0,s0:1,s1:1,o:1,grav:0,drag:0,c0:new Ve,c1:new Ve})}e.emit=(w,_,S,L)=>{let C=l[f];f=(f+1)%a,C.s.position.set(w,_,S),C.life=C.max=L.life||.6,C.vx=L.vx||0,C.vy=L.vy||0,C.vz=L.vz||0,C.s0=L.s0||1,C.s1=L.s1||C.s0,C.o=L.o===void 0?1:L.o,C.grav=L.grav||0,C.drag=L.drag||0,C.c0.set(L.c0===void 0?16777215:L.c0),C.c1.set(L.c1===void 0?L.c0===void 0?16777215:L.c0:L.c1),C.m.blending=L.add?Tn:Pi,C.s.visible=!0,C.s.scale.setScalar(C.s0)},e.smoke=(w,_,S,L=1,C=.35)=>{for(let z=0;z<L;z++)e.emit(w+he(-.3,.3),_,S+he(-.3,.3),{life:he(1.1,1.9),vx:he(-.5,.5),vy:he(1,2),vz:he(-.5,.5),s0:1,s1:he(3.5,5),o:.55,c0:new Ve(C,C,C).getHex(),drag:.8})},e.tireSmoke=(w,_)=>e.emit(w+he(-.2,.2),.3,_+he(-.2,.2),{life:.8,vy:.7,vx:he(-.4,.4),vz:he(-.4,.4),s0:.7,s1:2.6,o:.4,c0:14540253,drag:1}),e.fire=(w,_,S,L=1)=>{for(let C=0;C<L;C++)e.emit(w+he(-.4,.4),_,S+he(-.4,.4),{life:he(.35,.7),vy:he(1.5,3),vx:he(-.5,.5),vz:he(-.5,.5),s0:1.3,s1:.2,o:.9,c0:16760896,c1:16723968,add:!0})},e.spark=(w,_,S,L=5,C=16765056)=>{for(let z=0;z<L;z++)e.emit(w,_,S,{life:he(.15,.4),vx:he(-4,4),vy:he(0,4),vz:he(-4,4),s0:.22,s1:.05,o:1,grav:12,c0:C,add:!0})},e.muzzle=(w,_,S)=>{e.emit(w,_,S,{life:.06,s0:1.1,s1:1.6,o:1,c0:16773296,add:!0}),e.light(w,_,S,16760944,4,.07)},e.dust=(w,_,S,L=3)=>{for(let C=0;C<L;C++)e.emit(w,_,S,{life:.6,vy:he(.3,1),vx:he(-1,1),vz:he(-1,1),s0:.5,s1:2,o:.4,c0:11576720,drag:1.5})},e.explosion=(w,_,S=1,L=1)=>{e.emit(w,S+1,_,{life:.35,s0:4*L,s1:12*L,o:1,c0:16769184,c1:16740368,add:!0});for(let C=0;C<14;C++)e.emit(w+he(-1,1),S+he(0,2),_+he(-1,1),{life:he(.5,1.1),vx:he(-6,6)*L,vy:he(1,8),vz:he(-6,6)*L,s0:2*L,s1:.4,o:.95,c0:16756784,c1:16719872,add:!0,drag:1.2});for(let C=0;C<14;C++)e.emit(w+he(-2,2),S+he(0,3),_+he(-2,2),{life:he(1.8,3.4),vx:he(-2,2),vy:he(2,6),vz:he(-2,2),s0:2.5*L,s1:9*L,o:.6,c0:2236962,drag:.6});e.light(w,S+2,_,16748608,60*L,.5)};let u=new Yr(16760944,0,40,2);i.add(u);let c=0,h=0;e.light=(w,_,S,L,C,z)=>{u.position.set(w,_,S),u.color.set(L),h=C,u.intensity=C,c=z,e._flT0=z};let p=[];for(let w=0;w<14;w++){let _=new Ft().setFromPoints([new X,new X]),S=new Ls(_,new wi({color:16771488,transparent:!0,opacity:.8,depthWrite:!1}));S.visible=!1,S.frustumCulled=!1,i.add(S),p.push({l:S,t:0})}let m=0;e.tracer=(w,_,S=16771488)=>{let L=p[m];m=(m+1)%p.length;let C=L.l.geometry.attributes.position;C.setXYZ(0,w.x,w.y,w.z),C.setXYZ(1,_.x,_.y,_.z),C.needsUpdate=!0,L.l.material.color.set(S),L.t=.07,L.l.visible=!0};let o=[],y=new an(.28,.28),x=new pt({color:1381653,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let w=0;w<40;w++){let _=new ze(y,x);_.visible=!1,i.add(_),o.push(_)}let g=0;e.decal=(w,_)=>{let S=o[g];g=(g+1)%o.length,S.position.copy(w).addScaledVector(_,.02),S.lookAt(w.x+_.x,w.y+_.y,w.z+_.z),S.visible=!0};let v=[],b=new ht(.04,.04,.09),M=new pt({color:14200896});for(let w=0;w<24;w++){let _=new ze(b,M);_.visible=!1,i.add(_),v.push({m:_,vx:0,vy:0,vz:0,t:0})}let T=0;return e.casing=(w,_,S,L,C)=>{let z=v[T];T=(T+1)%v.length,z.m.position.set(w,_,S),z.vx=L*he(1,2.5)+he(-.5,.5),z.vy=he(1.5,3),z.vz=C*he(1,2.5)+he(-.5,.5),z.t=1.2,z.m.visible=!0},e.update=w=>{for(let _ of l){if(_.life<=0)continue;if(_.life-=w,_.life<=0){_.s.visible=!1;continue}let S=1-_.life/_.max;_.vy-=_.grav*w;let L=Math.max(0,1-_.drag*w);_.vx*=L,_.vz*=L,_.vy*=_.grav?1:L,_.s.position.x+=_.vx*w,_.s.position.y+=_.vy*w,_.s.position.z+=_.vz*w,_.s.scale.setScalar(_.s0+(_.s1-_.s0)*S),_.m.color.copy(_.c0).lerp(_.c1,S),_.m.opacity=_.o*(S<.12?S/.12:1-(S-.12)/.88)}for(let _ of p)_.t>0&&(_.t-=w,_.t<=0&&(_.l.visible=!1));for(let _ of v)_.t>0&&(_.t-=w,_.vy-=14*w,_.m.position.x+=_.vx*w,_.m.position.y+=_.vy*w,_.m.position.z+=_.vz*w,_.m.position.y<.03&&(_.m.position.y=.03,_.vy*=-.3,_.vx*=.5,_.vz*=.5),_.m.rotation.x+=w*10,_.t<=0&&(_.m.visible=!1));c>0?(c-=w,u.intensity=h*Math.max(0,c/(e._flT0||.1))):u.intensity=0},e}var zt={fists:{name:"Fists",melee:!0,dmg:12,range:1.9,rate:.42,icon:"\u{1F44A}",price:0},bat:{name:"Bat",melee:!0,dmg:34,range:2.6,rate:.72,icon:"\u{1F3CF}",price:0},pistol:{name:"Pistol",dmg:22,rate:.26,mag:12,spread:.012,rec:.016,auto:!1,pel:1,range:110,price:0,ammoPrice:60,icon:"\u{1F52B}",len:.45,col:2236962},smg:{name:"SMG",dmg:11,rate:.075,mag:30,spread:.032,rec:.011,auto:!0,pel:1,range:90,price:600,ammoPrice:90,icon:"\u{1F52B}",len:.6,col:2763310},shotgun:{name:"Shotgun",dmg:9,rate:.85,mag:6,spread:.075,rec:.07,auto:!1,pel:8,range:40,price:800,ammoPrice:80,icon:"\u{1F4A5}",len:.85,col:4862752},rifle:{name:"Assault Rifle",dmg:19,rate:.1,mag:30,spread:.017,rec:.017,auto:!0,pel:1,range:150,price:1500,ammoPrice:120,icon:"\u{1F52B}",len:.85,col:2898476},sniper:{name:"Sniper Rifle",dmg:100,rate:1.1,mag:5,spread:.002,rec:.08,auto:!1,pel:1,range:350,zoom:!0,price:2200,ammoPrice:150,icon:"\u{1F3AF}",len:1.1,col:1973794},grenade:{name:"Grenade",throw:!0,dmg:130,rate:.9,mag:1,price:400,ammoPrice:400,icon:"\u{1F4A3}",len:.2,col:3364147},rpg:{name:"RPG",rocket:!0,dmg:220,rate:1.4,mag:1,price:3e3,ammoPrice:600,icon:"\u{1F680}",len:1,col:4872762,locked:!0}},Ys=["fists","bat","pistol","smg","shotgun","rifle","sniper","grenade","rpg"],qd=new Map,Vn=i=>{let e=qd.get(i);return e||(e=new gt({color:i}),qd.set(i,e)),e},Gn=(i,e,t)=>new ht(i,e,t),fi={torso:Gn(.5,.7,.28),head:Gn(.27,.29,.27),hair:Gn(.29,.12,.29),longhair:Gn(.29,.34,.1),arm:Gn(.13,.62,.13).translate(0,-.3,0),leg:Gn(.19,.74,.19).translate(0,-.37,0),cap:Gn(.3,.08,.38)},Ev=[15845792,14263418,11959638,9067068,6175526,15251600],Yd=[12597547,2719929,2600544,15844367,15528177,9323693,15105570,1482885,3426654,16740241,9807270],Av=[2899536,3881787,5917242,2042436,6974064,8018490],ah=[1118481,2824976,5913114,11567168,8947848];function Rv(i){let e=zt[i],t=new Nt;if(!e||e.melee&&i==="fists")return t;let n=e.len||.4;if(i==="bat"){let r=new ze(Gn(.07,1,.07).translate(0,-.5,0),Vn(9067050));return r.position.set(0,-.5,0),t.add(r),t}let s=new ze(Gn(.07,n,.1).translate(0,-n/2,0),Vn(e.col||2236962));if(s.position.y=-.55,t.add(s),i!=="grenade"){let r=new ze(Gn(.06,.14,.07),Vn(1710618));r.position.set(0,-.62,-.07),t.add(r)}if(i==="rpg"){let r=new ze(new jt(.09,.09,n,8).translate(0,-n/2,0),Vn(4872762));r.position.y=-.4,t.add(r);let a=new ze(new zn(.12,.25,8).translate(0,-.12,0),Vn(8925986));a.position.y=-.4-n,a.rotation.x=Math.PI,t.add(a)}return t}function Zd(i){let e=new Nt,t=new Nt;e.add(t);let n=(o,y,x,g,v,b=t)=>{let M=new ze(o,Vn(y));return M.position.set(x,g,v),b.add(M),M.castShadow=!1,M},s=n(fi.torso,i.shirt,0,1.07,0),r=n(fi.head,i.skin,0,1.58,0),a=n(fi.hair,i.hair,0,1.74,0);i.long&&n(fi.longhair,i.hair,0,1.55,-.15),i.cap&&n(fi.cap,i.cap,0,1.77,.06);let l=(o,y,x,g)=>{let v=new Nt;v.position.set(x,g,0);let b=new ze(o,Vn(y));return v.add(b),t.add(v),v},f=l(fi.arm,i.sleeve||i.shirt,-.33,1.38),u=l(fi.arm,i.sleeve||i.shirt,.33,1.38),c=o=>{let y=new ze(Gn(.12,.12,.12),Vn(i.skin));y.position.y=-.62,o.add(y)};c(f),c(u);let h=l(fi.leg,i.pants,-.13,.74),p=l(fi.leg,i.pants,.13,.74),m={root:e,body:t,torso:s,head:r,armL:f,armR:u,legL:h,legR:p,phase:he(0,6),wmesh:null,wid:null,bob:0};return m.setWeapon=o=>{m.wid!==o&&(m.wmesh&&u.remove(m.wmesh),m.wmesh=Rv(o),u.add(m.wmesh),m.wid=o)},e.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),m}function Xs(i,e,t){let n=t.speed||0;i.phase+=n*e*1.9;let s=Math.sin(i.phase)*Ue(n/2.6,0,1)*(.55+.4*Ue(n/6,0,1)),r=t.down||0;if(i.legL.rotation.x=s*1.1,i.legR.rotation.x=-s*1.1,i.armL.rotation.x=-s*.9,i.armR.rotation.x=s*.9,i.armL.rotation.z=0,i.armR.rotation.z=0,i.body.position.y=Math.abs(Math.sin(i.phase))*.04*Ue(n/3,0,1),t.driving?(i.legL.rotation.x=-1.3,i.legR.rotation.x=-1.3,i.armL.rotation.x=-1.1,i.armR.rotation.x=-1.1,i.body.position.y=-.25):t.aim?(i.armR.rotation.x=-1.5-(t.pitch||0)*.8,i.armL.rotation.x=-1.25-(t.pitch||0)*.8,i.armL.rotation.z=.25):t.hold&&(i.armR.rotation.x=-.9),t.melee>=0&&t.melee!==void 0&&!t.driving){let a=t.melee,l=Math.sin(a*Math.PI);t.bat?i.armR.rotation.x=-2.2+a*3:(i.armR.rotation.x=-1.5*l,i.armL.rotation.x=.4*l,i.legL.rotation.x=-.6*l),i.body.rotation.y=(t.bat?-1:1)*(.5-a)*.8}else i.body.rotation.y=0;t.arms==="wave"&&(i.armR.rotation.x=-2.7+Math.sin(i.phase*2)*.4,i.armL.rotation.x=-2.7-Math.sin(i.phase*2)*.4),t.phone&&(i.armR.rotation.x=-1.9),t.crouch&&!t.driving&&(i.body.position.y=-.32*t.crouch,i.legL.rotation.x=-1*t.crouch,i.legR.rotation.x=-1*t.crouch,i.legL.position.y=.74-0),r>.01?(i.body.rotation.x=-1.5*r,i.body.position.y=.18*r):i.body.rotation.x=0}function Di(i,e){let t=d.world.near(i.x,i.z),n=null;for(let s of t){let r=Ue(i.x,s.x0,s.x1),a=Ue(i.z,s.z0,s.z1),l=i.x-r,f=i.z-a,u=l*l+f*f;if(u<e*e)if(u>1e-8){let c=Math.sqrt(u);l/=c,f/=c,i.x=r+l*e,i.z=a+f*e,n={nx:l,nz:f}}else{let c=i.x-s.x0,h=s.x1-i.x,p=i.z-s.z0,m=s.z1-i.z,o=Math.min(c,h,p,m);o===c?(i.x=s.x0-e,n={nx:-1,nz:0}):o===h?(i.x=s.x1+e,n={nx:1,nz:0}):o===p?(i.z=s.z0-e,n={nx:0,nz:-1}):(i.z=s.z1+e,n={nx:0,nz:1})}}return n}var oh=i=>{i.x=Ue(i.x,-682,1050),i.z=Ue(i.z,-880,950)},Cv=i=>{let e=xt(Ev);return i==="cop"?{skin:e,shirt:1849976,pants:1319743,hair:xt(ah),cap:1319743}:i==="swat"?{skin:e,shirt:2237994,pants:2237994,hair:1118481,cap:2237994,sleeve:2237994}:i==="gang"?{skin:e,shirt:xt([9050650,6953610,1710618]),pants:2236962,hair:xt(ah),cap:Math.random()<.5?9050650:null}:{skin:e,shirt:xt(Yd),pants:xt(Av),hair:xt(ah),long:Math.random()<.3,cap:Math.random()<.12?xt(Yd):null}},qs=class{constructor(e,t){this.kind=e,this.scene=t,this.h=Zd(Cv(e)),this.h.root.visible=!1,t.add(this.h.root),this.alive=!1,this.active=!1,this.x=0,this.z=0,this.y=0,this.vx=0,this.vz=0,this.heading=0,this.hp=100,this.state="idle",this.t=0,this.fireT=0,this.down=0,this.hostile=e==="cop"||e==="swat"||e==="gang",this.speedNow=0,this.weapon=e==="swat"?"smg":e==="cop"?"pistol":e==="gang"?xt(["pistol","smg"]):null,this.brave=Math.random()<.1,this.filmer=Math.random()<.2,this.jogger=!1,this.callT=0,this.h.setWeapon(this.weapon||"fists")}spawn(e,t,n,s={}){this.x=e,this.z=t,this.y=0,this.vx=this.vz=0,this.heading=n,this.hp=this.kind==="swat"?160:this.kind==="cop"?100:this.kind==="gang"?90:60,this.alive=!0,this.active=!0,this.state=s.state||"walk",this.t=he(3,10),this.down=0,this.downT=0,this.fade=0,this.jogger=!!s.jogger,this.dir=n,this.callT=0,this.fireT=he(.5,1.5),this.h.root.visible=!0,this.h.root.rotation.set(0,0,0),this.h.root.scale.setScalar(1),this.arrest=0,this.beach=!!s.beach,this.perf=!!s.perf,this.sync()}despawn(){this.alive=!1,this.active=!1,this.h.root.visible=!1}sync(){let e=this.h.root;e.position.set(this.x,this.y,this.z),e.rotation.y=this.heading}flee(e,t,n=7){if(!this.alive||this.hostile||this.state==="dead")return;if(this.filmer&&this.state!=="flee"&&Math.random()<.7){this.state="film",this.t=n,this.fx=e,this.fz=t;return}this.state="flee",this.t=n;let s=Math.atan2(this.x-e,this.z-t)+he(-.5,.5);this.dir=s}hit(e,t,n,s={}){return!this.alive||this.state==="dead"?!1:(this.hp-=e,this.vx+=t||0,this.vz+=n||0,d.audio&&d.audio.voice(Math.random()<.4?"scream":"ouch",this.x,this.z),this.hp<=0?(this.state="dead",this.t=14,this.downT=99,d.onPedKilled&&d.onPedKilled(this,s),!0):(s.knock||e>30?(this.state="down",this.downT=2.2):this.hostile||(this.brave&&s.src==="hero"?(this.state="fight",this.t=6):this.flee(d.player.x,d.player.z,8)),!1))}update(e){if(!this.alive)return;let t=d.player,n=t.x-this.x,s=t.z-this.z,r=n*n+s*s;if(r>32400&&this.state!=="dead"){this.despawn();return}this.h.root.visible=r<22500;let a=0,l={speed:0,melee:-1},f=0;if(Math.abs(this.vx)+Math.abs(this.vz)>.05){this.x+=this.vx*e,this.z+=this.vz*e;let u=Math.max(0,1-4*e);this.vx*=u,this.vz*=u}switch(this.state){case"dead":if(this.down=Math.min(1,this.down+e*3),this.t-=e,this.t<0&&(this.fade+=e,this.h.root.position.y=-this.fade*.8,this.fade>1.5)){this.despawn();return}l.down=this.down,this.sync(),this.fade>0&&(this.h.root.position.y=-this.fade*.8),Xs(this.h,e,l);return;case"down":this.down=Math.min(1,this.down+e*5),this.downT-=e,this.downT<=0&&(this.state=this.hostile?"chase":"flee",this.t=5);break;case"walk":{this.down=Math.max(0,this.down-e*4),a=this.jogger?4.4:1.7,this.t-=e,this.x+=Math.sin(this.dir)*a*e,this.z+=Math.cos(this.dir)*a*e,this.heading+=en(this.heading,this.dir)*Math.min(1,e*6),this.beach?this.t<=0&&(this.dir=he(0,6.28),this.t=he(3,8),Math.random()<.4&&(this.state="idle",this.t=he(3,9))):this.t<=0&&(this.t=he(8,25),Math.random()<.5?this.dir+=Math.PI:Math.random()<.4?(this.state="idle",this.t=he(2,7)):this.dir+=xt([Math.PI/2,-Math.PI/2]));break}case"idle":this.down=Math.max(0,this.down-e*4),this.t-=e,this.perf&&(l.arms="wave"),this.t<=0&&(this.state="walk",this.t=he(8,20));break;case"flee":{this.down=Math.max(0,this.down-e*4),a=6.2,this.t-=e,this.x+=Math.sin(this.dir)*a*e,this.z+=Math.cos(this.dir)*a*e,this.heading+=en(this.heading,this.dir)*Math.min(1,e*10),this.t<=0&&(this.state="walk",this.t=he(6,14));break}case"film":{this.t-=e,l.phone=!0,this.heading+=en(this.heading,Math.atan2(n,s))*Math.min(1,e*5),this.callT+=e,this.callT>3&&!this.called&&(this.called=!0,d.police&&d.police.report(this.x,this.z)),this.t<=0&&(this.state="walk",this.called=!1,this.t=6);break}case"fight":{a=4,r>2.2?(this.dir=Math.atan2(n,s),this.x+=Math.sin(this.dir)*a*e,this.z+=Math.cos(this.dir)*a*e):(this.fireT-=e,this.fireT<=0&&(this.fireT=.9,d.combat.damageHero(t,6,"punch")),l.melee=Math.max(0,1-this.fireT/.9)*.9),this.heading+=en(this.heading,Math.atan2(n,s))*Math.min(1,e*10),this.t-=e,this.t<=0&&(this.state="flee",this.t=5,this.dir=Math.atan2(-n,-s));break}case"chase":{this.down=Math.max(0,this.down-e*4),this.hostileAI(e,n,s,r,l),a=this.speedNow;break}}if(Di(this,.38),oh(this),d.cars)for(let u of d.cars.list){if(!u.alive||u.dist2>900)continue;let c=this.x-u.x,h=this.z-u.z,p=u.rad+.35;if(c*c+h*h<p*p*1.6){let m=Math.abs(u.fwd);if(m>3.5&&this.state!=="dead"&&u.mode!=="parked"){let o=m*2.6,y=Math.atan2(c,h);this.vx+=Math.sin(u.heading)*m*.7,this.vz+=Math.cos(u.heading)*m*.7,this.hit(o,0,0,{knock:!0,src:u.driver==="player"?"hero":"car",car:u}),u.driver==="player"&&d.crime("hitrun",this.x,this.z,this.hostile?0:45,this)}else{let o=Math.sqrt(c*c+h*h)||1;this.x=u.x+c/o*p,this.z=u.z+h/o*p}}}this.speedNow=a,this.y=0,this.state!=="dead"&&this.state!=="down"&&this.state,this.sync(),l.speed=this.state==="down"?0:a,l.down=this.down,this.weapon&&this.state==="chase"&&this.aiming&&(l.aim=!0),Xs(this.h,e,l)}hostileAI(e,t,n,s,r){let a=d.player,l=Math.sqrt(s),f=this.kind==="swat"?32:this.kind==="gang"?26:28;this.fireT-=e;let u=a.vehicle?18:12,c=Math.atan2(t,n);this.heading+=en(this.heading,c)*Math.min(1,e*8),this.aiming=l<f+6,l>u?(this.speedNow=this.kind==="swat"?6:5.6,this.dir=c,this.x+=Math.sin(c)*this.speedNow*e,this.z+=Math.cos(c)*this.speedNow*e):this.speedNow=0,l<f&&this.fireT<=0&&d.combat.los(this.x,this.z,a.x,a.z)&&(this.fireT=this.kind==="swat"?.18:this.kind==="gang"?.5:.7,d.combat.npcShoot(this,a)),this.kind==="cop"&&l<2.2&&!a.vehicle&&d.wanted&&d.wanted.stars>0&&!d.combat.heroDead?(this.arrestT=(this.arrestT||0)+e,this.arrestT>2.2&&(this.arrestT=0,d.police.bust())):this.arrestT=0,l<2&&(r.melee=.5)}},Sl=[{id:"karim",name:"Karim Vega",role:"Getaway Driver",color:"#5ec27a",style:{skin:14263418,shirt:2906682,pants:2899536,hair:1118481},ability:"Slow-mo driving + better handling"},{id:"dante",name:"Dante Ruiz",role:"Ex-Soldier",color:"#e0a040",style:{skin:15845792,shirt:6974010,pants:4872762,hair:5913114,cap:4872762},ability:"Slow-mo aiming + damage resistance"},{id:"mara",name:"Mara Quinn",role:"Hacker",color:"#c070ff",style:{skin:15251600,shirt:8010394,pants:1710618,hair:2824976,long:!0},ability:"Hack traffic, cameras and phones"}];function Jd(i){return Sl.map((t,n)=>{let s={id:t.id,idx:n,name:t.name,role:t.role,color:t.color,ability:t.ability,x:0,z:0,y:0,vy:0,heading:0,hp:100,armor:0,stamina:100,cash:n===0?1500:n===1?800:600,vehicle:null,onGround:!0,weapons:{fists:{mag:0,res:0},bat:{mag:0,res:0},pistol:{mag:12,res:48}},cur:"pistol",style:{...t.style},outfit:0,skills:{driving:10,shooting:10,stamina:10},h:Zd(t.style),homeX:0,homeZ:0,wanderT:0,state:"idle",downT:0,down:0,dead:!1,deadT:0,meleeT:-1,crouch:0,aim:!1,fireT:0,reload:0,rollT:0,speed:0,abilityT:0,abilityCd:0};return s.h.setWeapon(s.cur),i.add(s.h.root),s})}var Pv=[null,15158332,3447003,15844367,1752220,16777215,1118481,16743344];function lh(i,e){i.outfit=e;let t=Pv[e]||i.style.shirt;i.h.torso.material=Vn(t),i.h.armL.children[0].material=Vn(t),i.h.armR.children[0].material=Vn(t)}function Zs(i,e,t,n){for(let s=0;s<12;s++){let r=he(0,6.28),a=he(t,n),l=i+Math.sin(r)*a,f=e+Math.cos(r)*a;if(l<-600||l>600||f<-600||f>600){if(l<-606&&l>-660&&Math.random()<.7)return{x:l,z:f,dir:he(0,6.28),beach:!0};continue}if(Math.random()<.5){let c=Mt(f),h=(Math.random()<.5?-1:1)*(yt(c)+1.6);return f=Me(c)+h,{x:l,z:f,dir:Math.random()<.5?Math.PI/2:-Math.PI/2}}else{let c=Mt(l),h=(Math.random()<.5?-1:1)*(yt(c)+1.6);return l=Me(c)+h,{x:l,z:f,dir:Math.random()<.5?0:Math.PI}}}return null}for(let i in zt)zt[i].id=i;var jd={compact:{n:"Pip Compact",L:3.7,W:1.7,H:.62,cabH:.52,cabL:.52,cabOff:-.1,v:34,acc:15,grip:7,turn:2.5,hp:90,m:.8,cols:[15158332,15844367,3447003,3066993,15528177]},sedan:{n:"Marlin Sedan",L:4.6,W:1.85,H:.66,cabH:.55,cabL:.52,cabOff:-.2,v:42,acc:17,grip:7,turn:2.4,hp:110,m:1,cols:[8359053,2899536,12436423,9316906,2775610,1710618]},sports:{n:"Veloce GT",L:4.4,W:1.95,H:.5,cabH:.42,cabL:.4,cabOff:-.1,v:62,acc:28,grip:8.6,turn:2.9,hp:100,m:.95,cols:[16722490,16763904,2795775,16742912,1118481]},muscle:{n:"Bruiser V8",L:4.9,W:1.96,H:.62,cabH:.46,cabL:.42,cabOff:-.3,v:55,acc:24,grip:6.5,turn:2.3,hp:120,m:1.15,cols:[1973790,12597547,2899600,15263976]},suv:{n:"Ridge SUV",L:4.8,W:2,H:.85,cabH:.62,cabL:.7,cabOff:-.3,v:44,acc:16,grip:6.5,turn:2.1,hp:150,m:1.4,cols:[1710618,14474460,3426654,6965802]},pickup:{n:"Dune Pickup",L:5.2,W:2,H:.8,cabH:.55,cabL:.38,cabOff:.9,bed:!0,v:42,acc:16,grip:6.5,turn:2.2,hp:140,m:1.3,cols:[9067050,13158600,2775690,11151914]},van:{n:"Hauler Van",L:5,W:2,H:1.5,cabH:0,cabL:0,cabOff:0,v:38,acc:13,grip:6,turn:1.9,hp:130,m:1.4,cols:[15790320,3828378,13676576,8026746]},motorcycle:{n:"Zip Bike",L:2.1,W:.7,H:.55,cabH:0,cabL:0,cabOff:0,v:58,acc:30,grip:9,turn:3.4,hp:50,m:.3,cols:[16724016,2121983,1118481,16763904]},police:{n:"CVPD Cruiser",L:4.7,W:1.9,H:.66,cabH:.55,cabL:.52,cabOff:-.2,v:56,acc:24,grip:7.5,turn:2.7,hp:150,m:1.1,cols:[1451082],police:!0},swat:{n:"SWAT Van",L:5.4,W:2.1,H:1.7,cabH:0,cabL:0,cabOff:0,v:46,acc:17,grip:6,turn:2,hp:260,m:1.8,cols:[1382428],police:!0},bus:{n:"City Bus",L:10.5,W:2.6,H:2.5,cabH:0,cabL:0,cabOff:0,v:28,acc:8,grip:5,turn:1.4,hp:400,m:3.2,cols:[2787914,13650464],bus:!0},armored:{n:"Armored Truck",L:6,W:2.4,H:2,cabH:0,cabL:0,cabOff:0,v:32,acc:11,grip:5.5,turn:1.7,hp:520,m:3,cols:[6975352]}},Iv=["compact","sedan","sedan","sedan","suv","pickup","van","muscle","compact","sports","bus"],Ot=(i,e)=>{let t=new Ve(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return i.setAttribute("color",new Gt(s,3)),i},vt=(i,e,t,n,s,r)=>new ht(i,e,t).translate(n,s,r).toNonIndexed(),ch={},Lv=new jt(1,1,.28,14).rotateZ(Math.PI/2),Dv=new gt({color:1381653}),Kd=new Map,wl=i=>{let e=Kd.get(i);return e||(e=new Vr({color:i,shininess:70,specular:5592405}),Kd.set(i,e)),e},Nv=new gt({vertexColors:!0}),Qd=new pt({color:12303274}),ef=new pt({color:6689041}),Uv=new pt({color:16719904}),zv=new gt({color:1710102}),hh=new pt({color:16719904}),uh=new pt({color:2117887}),p1=new pt({color:2236979});function Fv(i){if(ch[i])return ch[i];let e=jd[i],t=i==="bus"?.55:i==="motorcycle"?.32:i==="armored"||i==="swat"?.5:.36,n=t*.85,s=[],r=[],a=e.H;if(i==="motorcycle")s.push(vt(.28,.28,1,0,n+.38,0),vt(.3,.18,.5,0,n+.62,-.2)),r.push(Ot(vt(.12,.5,.12,0,n+.4,.78),3355443),Ot(vt(.7,.06,.06,0,n+.75,.78),2236962),Ot(vt(.2,.12,.3,0,n+.78,-.5),1710618));else if(e.bus)s.push(vt(e.W,e.H*.78,e.L,0,n+e.H*.39+.15,0)),r.push(Ot(vt(e.W+.03,e.H*.3,e.L*.9,0,n+e.H*.62,0),1385004),Ot(vt(e.W*.9,e.H*.35,.05,0,n+e.H*.6,e.L/2+.01),1385004),Ot(vt(e.W,.5,e.L,0,n+.2,0),2236962));else if(e.cabH===0)s.push(vt(e.W,e.H*.75,e.L,0,n+e.H*.375+.2,0)),r.push(Ot(vt(e.W*.9,e.H*.28,.06,0,n+e.H*.55,e.L/2+.01),1385004),Ot(vt(e.W+.02,.25,e.L,0,n+.2,0),1973790)),i==="armored"&&r.push(Ot(vt(e.W*.8,.25,.06,0,n+e.H*.62,-e.L/2-.01),2236962),Ot(vt(.5,e.H*.2,e.L*.5,e.W/2+.01,n+e.H*.5,-.6),4475472)),i==="swat"&&r.push(Ot(vt(e.W+.02,.2,e.L*.8,0,n+e.H*.55,-.2),5593696));else{s.push(vt(e.W,a,e.L,0,n+a/2,0));let p=e.L*e.cabL,m=e.cabOff,o=e.W*.88;s.push(vt(o,e.cabH,p,0,n+a+e.cabH/2,m)),r.push(Ot(vt(o+.03,e.cabH*.62,p*.9,0,n+a+e.cabH*.52,m),1450542),Ot(vt(o*.9,e.cabH*.6,p+.03,0,n+a+e.cabH*.5,m),1450542)),r.push(Ot(vt(e.W+.04,.16,.14,0,n+.22,e.L/2),2236962),Ot(vt(e.W+.04,.16,.14,0,n+.22,-e.L/2),2236962),Ot(vt(e.W*.5,.14,.05,0,n+.5,e.L/2+.01),1118481)),e.bed&&r.push(Ot(vt(e.W*.92,.35,e.L*.4,0,n+a+.15,-e.L*.28),2763306)),i==="sports"&&r.push(Ot(vt(e.W*.9,.06,.3,0,n+a+.35,-e.L/2+.1),1118481)),e.police&&r.push(Ot(vt(e.W*.5,.1,e.L*.5,0,n+a*.5,0),15790320),Ot(vt(o*.5,.12,.3,0,n+a+e.cabH+.04,m),2236962)),i==="muscle"&&r.push(Ot(vt(.5,.1,e.L*.35,0,n+a+.02,e.L*.28),2236962))}let l=p=>Ws(p),f={paint:l(s),detail:r.length?l(r):null,wr:t,gnd:n,T:e},u=e.W*.34,c=e.L/2+.01,h=n+Math.min(e.H,1)*.62;return f.head=Ws([vt(.34,.14,.04,u,h,c),vt(.34,.14,.04,-u,h,c)]),f.tail=Ws([vt(.34,.14,.04,u,h,-c),vt(.34,.14,.04,-u,h,-c)]),ch[i]=f,f}var dh=[];function tf(i,e,t,n,s=16,r=9,a=3.6){dh.push({x:e,z:t,heading:n,len:s,w:r,h:a,sin:Math.sin(n),cos:Math.cos(n)});let l=new Ns;l.moveTo(0,0),l.lineTo(s,0),l.lineTo(s,a),l.lineTo(0,0);let f=new Hr(l,{depth:r,bevelEnabled:!1});f.translate(0,0,-r/2),f.rotateY(-Math.PI/2);let u=new ze(f,new gt({color:13150272}));u.position.set(e,0,t),u.rotation.y=n,u.castShadow=!0,u.receiveShadow=!0,i.add(u);let c=new ze(new an(r*.9,.3),new pt({color:1118481}));return c.rotation.x=-Math.PI/2,c.position.set(0,0,0),u}function Ov(i,e){let t=0;for(let n of dh){let s=i-n.x,r=e-n.z,a=s*n.sin+r*n.cos,l=s*n.cos-r*n.sin;a>0&&a<n.len&&Math.abs(l)<n.w/2&&(t=Math.max(t,n.h*(a/n.len)))}return t}function Bv(i,e){for(let t of dh){let n=i-t.x,s=e-t.z,r=n*t.sin+s*t.cos,a=n*t.cos-s*t.sin;if(r>0&&r<t.len&&Math.abs(a)<t.w/2)return t.h/t.len}return 0}function nf(i){if(d.hackT>0)return"red";let e=(d.clockT||0)%26,t=e<11,n=e>=11&&e<13,s=e>=13&&e<24,r=e>=24;return i==="z"?t?"green":n?"yellow":"red":s?"green":r?"yellow":"red"}var kv=1,ns=class{constructor(e,t,n){this.id=kv++,this.type=e;let s=jd[e];this.T=s,this.scene=n;let r=Fv(e);this.geo=r,this.root=new Nt,this.body=new Nt,this.root.add(this.body),this.color=t===void 0?xt(s.cols):t,this.paintMesh=new ze(r.paint,wl(this.color)),this.body.add(this.paintMesh),r.detail&&(this.detMesh=new ze(r.detail,Nv),this.body.add(this.detMesh)),this.headMesh=new ze(r.head,Qd),this.tailMesh=new ze(r.tail,ef),this.body.add(this.headMesh,this.tailMesh),this.paintMesh.castShadow=!0,this.detMesh&&(this.detMesh.castShadow=!0),this.wheels=[];let a=r.wr,l=s.W/2-.12,f=s.L/2-a*1.6-(s.bus?.5:0),u=-(s.L/2-a*1.6-(s.bus?.9:0)),c=e==="motorcycle"?[[0,f*.95,!0],[0,u*.95,!1]]:[[l,f,!0],[-l,f,!0],[l,u,!1],[-l,u,!1]];for(let h of c){let p=new Nt;p.position.set(h[0],a,h[1]);let m=new ze(Lv,Dv);m.scale.set(e==="motorcycle"?.5:1,a,a),p.add(m),this.root.add(p),this.wheels.push({pv:p,m,front:h[2]})}if(s.police&&e==="police"){this.barR=new ze(new ht(.5,.14,.3),hh),this.barB=new ze(new ht(.5,.14,.3),uh);let h=r.gnd+s.H+s.cabH+.1;this.barR.position.set(.28,h,s.cabOff),this.barB.position.set(-.28,h,s.cabOff),this.body.add(this.barR,this.barB)}if(e==="swat"){this.barR=new ze(new ht(.5,.14,.3),hh),this.barB=new ze(new ht(.5,.14,.3),uh);let h=r.gnd+s.H*.82;this.barR.position.set(.4,h,1.5),this.barB.position.set(-.4,h,1.5),this.body.add(this.barR,this.barB)}this.rad=Math.max(.8,s.W*.5),this.off=Math.max(0,s.L/2-this.rad-.1),this.maxhp=s.hp,this.hp=s.hp,this.mass=s.m,this.x=0,this.z=0,this.y=0,this.vy=0,this.heading=0,this.vx=0,this.vz=0,this.fwd=0,this.lat=0,this.steer=0,this.steerIn=0,this.throttle=0,this.hb=!1,this.yawRate=0,this.pitch=0,this.roll=0,this.bounce=0,this.bv=0,this.mode="parked",this.driver=null,this.alive=!1,this.ai=null,this.upg={engine:0,brakes:0,tires:0,armor:0},this.dist2=1e9,this.burning=0,this.wreck=!1,this.air=null,this.stuck=0,this.horn=0,this.pg=0,this.gvp=0,this.dent=0,this.hornT=0,this.root.visible=!1,n.add(this.root)}place(e,t,n,s){this.x=e,this.z=t,this.y=0,this.vy=0,this.heading=n,this.vx=this.vz=0,this.fwd=this.lat=0,this.mode=s,this.alive=!0,this.hp=this.maxhp,this.wreck=!1,this.burning=0,this.driver=null,this.dent=0,this.paintMesh.material=wl(this.color),this.body.scale.set(1,1,1),this.yawRate=0,this.air=null,this.exploded=!1,this.root.visible=!0,this.sync()}setColor(e){this.color=e,this.wreck||(this.paintMesh.material=wl(e))}sync(){this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.heading,this.body.rotation.x=this.pitch,this.body.rotation.z=this.roll,this.body.position.y=this.bounce}circles(){return this.off<.3?[[0]]:[[this.off],[-this.off]]}damage(e,t){!this.alive||this.wreck||(e*=Math.pow(.82,this.upg.armor),this.hp-=e,this.lastSrc=t,this.driver&&this.driver!=="player"&&t==="hero"&&d.crime("carshot",this.x,this.z,10),this.hp<=0&&this.explode())}explode(){if(this.exploded)return;this.exploded=!0,this.hp=0,this.wreck=!0,this.paintMesh.material=zv,this.burning=25,d.combat&&d.combat.explosion(this.x,this.z,this.y+1,{radius:9,dmg:90,src:this.lastSrc||"car",skip:this}),this.driver==="player"?(d.player.vehicle=null,d.exitVehicleForced(this,!0)):this.driver&&(this.driver=null),this.mode="wreck",this.throttle=0,this.vy=6,this.y+=.1,this.air={t:0},this.vx*=.4,this.vz*=.4,this.ai=null,d.onCarDestroyed&&d.onCarDestroyed(this)}step(e){if(!this.alive)return;let t=d.player;this.dist2=(this.x-t.x)*(this.x-t.x)+(this.z-t.z)*(this.z-t.z);let n=this.dist2<260*260;if(this.root.visible=this.dist2<52900||this.driver==="player",this.mode==="parked"||!n&&this.mode!=="traffic"){this.mode==="wreck"&&this.burning>0&&(this.burning-=e,n&&this.dist2<6400&&$d(this));return}if(this.mode==="traffic"){if(!n)return;this.trafficStep(e),this.sync(),this.wheelAnim(e);return}this.driver==="player"||(this.ai&&this.mode==="free"?this.aiDrive(e):this.mode==="free"&&(this.throttle=0,this.hb=this.speedAbs()>1,this.steerIn=0)),this.mode==="wreck"&&(this.throttle=0,this.hb=!0,this.steerIn=0),this.phys(e),this.mode==="free"&&!this.driver&&!this.ai&&Math.abs(this.fwd)<.3&&Math.abs(this.lat)<.3&&!this.air?(this.idleT=(this.idleT||0)+e,this.idleT>4&&(this.mode="parked",this.idleT=0)):this.idleT=0,this.hp<this.maxhp*.3&&!this.wreck&&(Math.random()<e*14&&d.fx.smoke(this.x+Math.sin(this.heading)*this.T.L*.35,this.y+1,this.z+Math.cos(this.heading)*this.T.L*.35,1,.15),this.hp<this.maxhp*.14&&Math.random()<e*20&&d.fx.fire(this.x+Math.sin(this.heading)*this.T.L*.3,this.y+.9,this.z+Math.cos(this.heading)*this.T.L*.3),this.hp<this.maxhp*.12&&(this.hp-=e*(this.maxhp*.02),this.hp<=0&&this.explode())),this.wreck&&this.burning>0&&(this.burning-=e,$d(this)),this.sync(),this.wheelAnim(e)}speedAbs(){return Math.hypot(this.vx,this.vz)}wheelAnim(e){let t=this.fwd*e/this.geo.wr;for(let n of this.wheels)n.m.rotation.x+=t,n.front&&(n.pv.rotation.y=-this.steer*.5);this.barR&&(this.ai||this.driver==="player"||this.mode)}phys(e){let t=this.T,n=this.upg;this.steer=je(this.steer,this.steerIn,Math.min(1,e*9));let s=d.U.uWet.value,r=this.driver==="player"?d.player.skills.driving*.003+(d.player.id==="karim"?.12:0):0,a=Ue(this.fwd/5,-1,1)*(this.fwd<0?.8:1),l=t.turn*(1/(1+Math.abs(this.fwd)/46))*(this.hb?1.7:1)*(1+r);this.yawRate=je(this.yawRate,-this.steer*l*a,Math.min(1,e*9)),this.air?this.heading+=this.yawRate*e*.3:this.heading+=this.yawRate*e;let f=this.heading,u=Math.sin(f),c=Math.cos(f),h=Math.cos(f),p=-Math.sin(f),m=this.vx*u+this.vz*c,o=this.vx*h+this.vz*p,y=t.v*(1+.06*n.engine)*(this.vmul||1),x=t.acc*(1+.12*n.engine),g=38+10*n.brakes;if(!this.air){if(this.throttle>0)m<-.5?m+=this.throttle*g*e:m+=this.throttle*x*Math.max(0,1-m/y)*e;else if(this.throttle<0)m>.5?m-=-this.throttle*g*e:m+=this.throttle*x*.65*Math.max(0,1- -m/(y*.35))*e;else{let _=Math.min(Math.abs(m),(2.2+Math.abs(m)*.06)*e);m-=Math.sign(m)*_}if(this.hb){let _=Math.min(Math.abs(m),14*e);m-=Math.sign(m)*_}m-=m*Math.abs(m)*.0014*e;let w=(this.hb?.9:t.grip*(1+.1*n.tires)*je(1,.72,s))*(1+r*.5)*(Math.abs(this.steer)>.6&&Math.abs(m)>28?.8:1);o*=Math.exp(-w*e),Math.abs(o)>4.5&&Math.abs(m)>6&&this.dist2<3600&&(d.fx.tireSmoke(this.x-u*1.2+h*.7,this.z-c*1.2+p*.7),d.fx.tireSmoke(this.x-u*1.2-h*.7,this.z-c*1.2-p*.7),this.driver==="player"&&(d.player.skills.driving=Math.min(100,d.player.skills.driving+e*.05)))}this.fwd=m,this.lat=o,this.vx=u*m+h*o,this.vz=c*m+p*o;let v=this.x,b=this.z;this.x+=this.vx*e,this.z+=this.vz*e;let M=Ov(this.x,this.z),T=Bv(this.x,this.z);if(!this.air)M<this.pg-.01&&this.gvp>1.5&&this.y>M+.05?(this.air={t:0,pitch:0,flips:0,roll:0,dist:0,sx:this.x,sz:this.z},this.vy=this.gvp,this.y=this.pg):(this.gvp=(M-this.y)/Math.max(e,.001),this.y=M,this.pitch=je(this.pitch,-Math.atan(T)*Math.sign(1),Math.min(1,e*8))),this.pg=M;else{this.vy-=24*e,this.y+=this.vy*e,this.air.t+=e;let w=this.driver==="player"&&d.input.moveY||0;if(this.air.pitchV=je(this.air.pitchV||0,w*2.4,e*3),this.pitch+=this.air.pitchV*e,this.air.pitchAcc=(this.air.pitchAcc||0)+this.air.pitchV*e,this.driver==="player"&&(this.roll+=(d.input.camX||0)*0),this.pitch+=(this.vy>0?-.25:.3)*e*(this.air.pitchV?0:1),this.y<=M){let _=-this.vy;this.y=M;let S=Math.abs(this.air.pitchAcc||0)/6.28,L=this.air.t;this.pg=M,this.air.landed=!0;let C=this.air;this.air=null,this.vy=0,this.pitch=0,this.bounce=-.2,_>7&&(this.damage((_-7)*5,"fall"),d.audio&&d.audio.impact(Ue(_/25,.3,1),this.x,this.z),d.fx.dust(this.x,.3,this.z,5)),this.driver==="player"&&L>.6&&d.onStunt&&d.onStunt(L,Math.hypot(this.x-C.sx,this.z-C.sz),S,this),this.mode}}if(this.air&&this.mode!=="wreck"&&this.y<M&&(this.y=M),!this.air&&this.mode!=="wreck"){let w=Ue((this.fwd-this.prevFwd||0)/Math.max(e,.001)*.004,-.05,.05);this.prevFwd=this.fwd,this.pitch=je(this.pitch,-w*0+(this.pitch<0&&T>0?this.pitch:0),Math.min(1,e*4)),this.roll=je(this.roll,Ue(-this.steer*this.fwd*.0016+this.lat*.01,-.1,.1),Math.min(1,e*6))}this.bv+=(-this.bounce*90-this.bv*9)*e,this.bounce+=this.bv*e;for(let w of this.circles()){let _={x:this.x+u*w[0],z:this.z+c*w[0]},S=_.x,L=_.z;if(this.y>1&&this.air)continue;let C=Di(_,this.rad);if(C){this.x+=_.x-S,this.z+=_.z-L;let z=this.vx*C.nx+this.vz*C.nz;if(z<0){let B=-z;this.vx-=1.25*z*C.nx,this.vz-=1.25*z*C.nz,this.vx*=.92,this.vz*=.92,this.onImpact(B,_.x,_.z)}}}this.x<-682&&(this.x=-682,this.vx=Math.max(0,this.vx)),this.x=Math.min(this.x,1050),this.z=Ue(this.z,-880,950)}onImpact(e,t,n){if(e<3)return;let s=Ue(e/25,.1,1);e>5&&(this.damage((e-5)*2.4*(this.driver==="player",1),"crash"),d.fx.spark(t,.8,n,Math.min(10,e|0)),e>9&&d.fx.smoke(t,.8,n,2,.4)),this.dent=Math.min(.14,this.dent+e*.003),this.body.scale.set(1-this.dent*.5,1-this.dent*.3,1-this.dent),this.bounce=-.08*s,d.audio&&e>4&&d.audio.impact(s,t,n),this.driver==="player"&&(d.combat&&d.combat.shake(s*.7),e>14&&d.slowmoPulse&&d.slowmoPulse(.35,.4))}aiDrive(e){let t=this.ai;if(!t)return;let n=t.tx!==void 0?t.tx:d.player.x,s=t.tz!==void 0?t.tz:d.player.z;t.follow&&(n=t.follow.x,s=t.follow.z);let r=n-this.x,a=s-this.z,l=Math.hypot(r,a);this.stuck=this.stuck||0;let f={x:n,z:s};l>40&&!t.direct&&(f=Hv(this,n,s));let u=Math.atan2(f.x-this.x,f.z-this.z),c=en(this.heading,u);if(this.unstuck>0){this.unstuck-=e,this.throttle=-1,this.steerIn=this.unstuckSteer,this.hb=!1;return}this.hb=!1,this.steerIn=-Ue(c*2.2,-1,1);let h=1,p=Math.abs(this.fwd);Math.abs(c)>1.6&&p>14?h=-.4:Math.abs(c)>.9&&(h=.55),p>26&&Math.abs(c)>.5&&(h=.2),t.maxSpeed&&p>t.maxSpeed&&(h=Math.min(h,-.2)),t.stopDist&&l<t.stopDist&&(h=0,this.hb=!0),this.throttle=h,p<1.2&&h>0&&l>t.stopDist+3?(this.stuck+=e,this.stuck>1.1&&(this.unstuck=1.1,this.unstuckSteer=xt([-1,1]),this.stuck=0)):this.stuck=0}initTraffic(e,t,n,s,r=0){this.mode="traffic",this.tr={ai:e,aj:t,dx:n,dz:s,s:r,off:{x:0,z:0},v:0,vt:he(10,15),wait:0,hw:0};let l=yt(s!==0?e:t)*.5,f=-s,u=n;this.tr.off={x:f*l,z:u*l},this.tr.lane=l,this.heading=Math.atan2(n,s),this.updateTrafficPos(),this.tr.v=this.tr.vt,this.driver="ai"}updateTrafficPos(){let e=this.tr,t=Me(e.ai),n=Me(e.aj);this.x=t+e.dx*e.s+e.off.x,this.z=n+e.dz*e.s+e.off.z,this.vx=e.dx*e.v,this.vz=e.dz*e.v,this.fwd=e.v}trafficStep(e){let t=this.tr,n=t.dx!==0?"x":"z",s=yt(n==="x"?t.aj:t.ai),r=t.ai+t.dx,a=t.aj+t.dz,u=100-yt(n==="x"?r:a)-3.5,c=t.vt*(this.hp<this.maxhp*.5?.6:1),h=nf(n==="x"?"x":"z");h!=="green"&&t.s<u+.5&&t.s>u-14&&!(h==="yellow"&&t.s>u-4)&&(c=Math.min(c,Math.max(0,(u-t.s)*1.2)));let p=t.dx,m=t.dz,o=14,y=999;for(let b of d.cars.list){if(b===this||!b.alive||b.dist2>52900)continue;let M=b.x-this.x,T=b.z-this.z,w=M*p+T*m;if(w<.5||w>o+b.T.L/2)continue;Math.abs(M*-m+T*p)<2.1+(b.T.W-1.8)*.3&&(y=Math.min(y,w-b.T.L/2-this.T.L/2))}if(d.peds)for(let b of d.peds.list){if(!b.alive||b.state==="dead")continue;let M=b.x-this.x,T=b.z-this.z,w=M*p+T*m;if(w<.5||w>9)continue;Math.abs(M*-m+T*p)<1.5&&(y=Math.min(y,w-this.T.L/2-.5))}if(y<o?(c=Math.min(c,Math.max(0,(y-2.4)*1.6)),y<5&&t.v<2&&(t.wait+=e,t.wait>1.2&&Math.random()<e*.6&&d.audio&&d.audio.horn(this.x,this.z,1+he(-.1,.1)))):t.wait=0,t.v<c?t.v=Math.min(c,t.v+8*e):t.v=Math.max(c,t.v-18*e),t.s+=t.v*e,this.fwd=t.v,t.s>=100){t.ai=r,t.aj=a,t.s=t.s-100;let b=[],M=[[1,0],[-1,0],[0,1],[0,-1]];for(let B of M){if(B[0]===-t.dx&&B[1]===-t.dz)continue;let Z=t.ai+B[0],N=t.aj+B[1];if(Z<0||Z>12||N<0||N>12)continue;let $=B[0]===t.dx&&B[1]===t.dz;b.push([B,$?4:1.5])}b.length||b.push([[-t.dx,-t.dz],1]);let T=0;for(let B of b)T+=B[1];let w=Math.random()*T,_=b[0][0];for(let B of b)if(w-=B[1],w<=0){_=B[0];break}let S={x:this.x,z:this.z};t.dx=_[0],t.dz=_[1];let L=yt(t.dz!==0?t.ai:t.aj);t.lane=L*.5;let C=Me(t.ai),z=Me(t.aj);t.off={x:S.x-(C+t.dx*t.s),z:S.z-(z+t.dz*t.s)},t.vt=t.ai===6&&t.dz!==0||t.aj===6&&t.dx!==0?he(20,26):he(10,15)}let x=-t.dz,g=t.dx;t.off.x=je(t.off.x,x*t.lane,Math.min(1,e*.9)),t.off.z=je(t.off.z,g*t.lane,Math.min(1,e*.9));let v=Math.atan2(t.dx,t.dz);this.heading+=en(this.heading,v)*Math.min(1,e*3.2),this.updateTrafficPos(),this.pitch=je(this.pitch,0,.1),this.roll=0}};function $d(i){Math.random()<.5&&d.fx.fire(i.x+he(-1,1),i.y+1,i.z+he(-1,1),1),Math.random()<.2&&d.fx.smoke(i.x,i.y+1.5,i.z,1,.12)}function Hv(i,e,t){let n=Mt(i.x),s=Mt(i.z),r=Mt(e),a=Mt(t),l=Math.abs(i.x-Me(n))<yt(n)+2,f=Math.abs(i.z-Me(s))<yt(s)+2,u=Math.sin(i.heading),c=Math.cos(i.heading);if(l&&f){let m=r-n,o=a-s,y;return m===0?y=!1:o===0?y=!0:y=Math.abs(e-i.x)>Math.abs(t-i.z),y&&m!==0?{x:Me(Ue(n+Math.sign(m),0,12)),z:Me(s)}:o!==0?{x:Me(n),z:Me(Ue(s+Math.sign(o),0,12))}:{x:e,z:t}}if(f){let m=Math.abs(u)>.3?Math.sign(u):Math.sign(e-i.x)||1,o=Ue(Math.round((i.x+600)/100+m*.5+(m>0?.5:-.5)),0,12);return o=m>0?Math.ceil((i.x+600)/100-.1):Math.floor((i.x+600)/100+.1),o=Ue(o,0,12),n===r&&Math.abs(i.x-Me(r))<30?{x:Me(r),z:Me(s)}:{x:Me(o),z:Me(s)}}if(l){let o=(Math.abs(c)>.3?Math.sign(c):Math.sign(t-i.z)||1)>0?Math.ceil((i.z+600)/100-.1):Math.floor((i.z+600)/100+.1);return o=Ue(o,0,12),s===a&&Math.abs(i.z-Me(a))<30?{x:Me(n),z:Me(a)}:{x:Me(n),z:Me(o)}}let h=Math.abs(i.x-Me(n)),p=Math.abs(i.z-Me(s));return h<p?{x:Me(n),z:i.z}:{x:i.x,z:Me(s)}}function sf(i){let e={list:[],scene:i,maxTraffic:16,trafficN:0};d.cars=e,e.spawn=(r,a,l,f,u="parked",c)=>{let h=new ns(r,c,i);return h.place(a,l,f,u),e.list.push(h),h},e.remove=r=>{r.alive=!1,r.root.visible=!1},e.populateParked=r=>{let a=0;for(;r>0&&a++<800;){let l=jn(0,12),f=Math.random()<.5,c=jn(-6,5)*100+he(18,82),h=yt(l),p=Math.random()<.5?-1:1,m=p*(h-1.9),o,y,x;if(f?(y=Me(l)+m,o=c,x=p>0?-Math.PI/2:Math.PI/2):(o=Me(l)+m,y=c,x=p>0?0:Math.PI),Math.abs(o)>590||Math.abs(y)>590)continue;let g=xt(["compact","sedan","sedan","sedan","suv","pickup","van","muscle","sports","compact"]);e.spawn(g,o,y,x,"parked"),r--}},e.spawnTrafficAt=(r,a,l,f,u)=>{let c=u||xt(Iv),h=new ns(c,void 0,i);return h.place(0,0,0,"traffic"),h.initTraffic(r,a,l,f,he(5,60)),h.root.visible=!0,e.list.push(h),e.trafficN++,h},e.respawnTraffic=r=>{let a=d.player;for(let l=0;l<20;l++){let f=Ue(Mt(a.x)+jn(-3,3),0,12),u=Ue(Mt(a.z)+jn(-3,3),0,12),h=xt([[1,0],[-1,0],[0,1],[0,-1]]);if(f+h[0]<0||f+h[0]>12||u+h[1]<0||u+h[1]>12)continue;let p=Me(f)+h[0]*50,m=Me(u)+h[1]*50,o=Math.hypot(p-a.x,m-a.z);if(!(o<110||o>240))return r.place(0,0,0,"traffic"),r.initTraffic(f,u,h[0],h[1],he(0,60)),r.vx=r.vz=0,!0}return!1},e.populateTraffic=r=>{e.maxTraffic=r;for(let a=0;a<r;a++){let l=jn(0,12),f=jn(0,12),u=xt([[1,0],[-1,0],[0,1],[0,-1]]);if(l+u[0]<0||l+u[0]>12||f+u[1]<0||f+u[1]>12){a--;continue}e.spawnTrafficAt(l,f,u[0],u[1])}};let t=0;e.update=r=>{let a=e.list;for(let f of a)f.step(r);if(a.length){t=(t+1)%a.length;let f=a[t];f.alive&&f.mode==="traffic"&&f.dist2>270*270?e.respawnTraffic(f):f.alive&&(f.hitTraffic||f.recycle)&&f.dist2>260*260&&f.mode!=="wreck"&&f.driver!=="player"&&!f.keep?f.ai==null&&(f.hitTraffic=!1,f.recycle=!1,f.driver="ai",e.respawnTraffic(f)):f.alive&&f.mode==="wreck"&&f.dist2>4e4&&!f.keep&&(f.driver=null,f.exploded=!1,f.wreck=!1,f.paintMesh.material=wl(f.color),e.respawnTraffic(f))}let l=a.length;for(let f=0;f<l;f++){let u=a[f];if(!(!u.alive||u.dist2>4e4))for(let c=f+1;c<l;c++){let h=a[c];if(!h.alive||h.dist2>4e4||u.mode==="parked"&&h.mode==="parked")continue;let p=h.x-u.x,m=h.z-u.z,o=u.T.L/2+h.T.L/2;if(p*p+m*m>o*o||Math.abs(u.y-h.y)>1.5)continue;let y=u.circles(),x=h.circles(),g=!1;for(let v of y){let b=u.x+Math.sin(u.heading)*v[0],M=u.z+Math.cos(u.heading)*v[0];for(let T of x){let w=h.x+Math.sin(h.heading)*T[0],_=h.z+Math.cos(h.heading)*T[0],S=b-w,L=M-_,C=Math.hypot(S,L),z=u.rad+h.rad;if(C<z&&C>1e-4){g=!0,S/=C,L/=C;let B=z-C,Z=u.mode==="parked"?u.mass*3:u.mass,N=h.mode==="parked"?h.mass*3:h.mass,$=N/(Z+N),P=Z/(Z+N);u.x+=S*B*$,u.z+=L*B*$,h.x-=S*B*P,h.z-=L*B*P;let F=(u.vx-h.vx)*S+(u.vz-h.vz)*L;if(F<0){let O=-1.3*F/(1/Z+1/N);u.vx+=S*O/Z,u.vz+=L*O/Z,h.vx-=S*O/N,h.vz-=L*O/N;let H=-F;if(H>2.5){let W=Ue(H/25,.1,1);H>5&&(u.damage((H-5)*2.2*P*2,h.driver==="player"?"hero":"car"),h.damage((H-5)*2.2*$*2,u.driver==="player"?"hero":"car")),u.dent=Math.min(.14,u.dent+H*.002),h.dent=Math.min(.14,h.dent+H*.002),u.body.scale.set(1-u.dent*.5,1-u.dent*.3,1-u.dent),h.body.scale.set(1-h.dent*.5,1-h.dent*.3,1-h.dent);let E=(b+w)/2,U=(M+_)/2;d.fx.spark(E,.8,U,Math.min(8,H|0)),d.audio&&d.audio.impact(W,E,U),(u.driver==="player"||h.driver==="player")&&(d.combat.shake(W*.6),H>14&&d.slowmoPulse&&d.slowmoPulse(.35,.35)),d.onCarCrash&&d.onCarCrash(u,h,H)}}for(let O of[u,h])(O.mode==="parked"||O.mode==="traffic")&&(O.mode==="traffic"?(O.mode="free",O.hitTraffic=!0,O.driver="ai",O.ai=null,O.fwd=Math.hypot(O.vx,O.vz)*.5):O.mode="free",O.hb=!1)}}}}}},e.nearestEnterable=(r,a,l=4)=>{let f=null,u=l*l;for(let c of e.list){if(!c.alive||c.wreck||c.driver==="player"||c.type==="bus"&&!1)continue;let h=(c.x-r)**2+(c.z-a)**2;h<u&&(u=h,f=c)}return f},e.flash=r=>{let a=Math.floor(r*6)%2;hh.color.setHex(a?16719904:3346448),uh.color.setHex(a?1054771:2121983);let l=d.U.uNight.value;Qd.color.setRGB(je(.55,1,l),je(.55,.95,l),je(.5,.7,l)),ef.color.setRGB(je(.4,.8,l),.05,.05)},e.tailB=Uv;let n=[],s=[new pt({color:2293572}),new pt({color:16763938}),new pt({color:16720435})];for(let r=0;r<24;r++){let a=new Nt,l=new ze(new ht(.2,5,.2).translate(0,2.5,0),new gt({color:2763824})),f=new ze(new ht(.5,.5,.5).translate(0,5.2,0),s[2].clone());a.add(l,f),a.visible=!1,i.add(a),n.push({g:a,head:f})}return e.updateSignals=()=>{let r=d.player,a=Mt(r.x),l=Mt(r.z),f=0;for(let u=-1;u<=1&&f<24;u++)for(let c=-1;c<=1&&f<24;c++){let h=a+u,p=l+c;if(h<0||h>12||p<0||p>12)continue;let m=Me(h),o=Me(p),y=yt(h)+1.2,x=yt(p)+1.2,g=[[y,x,"z"],[-y,-x,"z"],[-y,x,"x"],[y,-x,"x"]];for(let v of g){if(f>=24)break;let b=n[f++];b.g.visible=!0,b.g.position.set(m+v[0],0,o+v[1]);let M=nf(v[2]);b.head.material.color.setHex(M==="green"?2293589:M==="yellow"?16763938:16720435)}}for(;f<24;f++)n[f].g.visible=!1},e}function rf(i){let e={heroDead:!1,shakeAmt:0,spreadBloom:0,assistTarget:null,projectiles:[],barrels:[],embers:[]};d.combat=e,e.shake=c=>{e.shakeAmt=Math.max(e.shakeAmt,c)};let t=new gt({color:12597802}),n=new gt({color:15257648}),s=new gt({color:14211288}),r=new gt({color:13378082});e.initBarrels=c=>{for(let h of c){let p=new Nt;if(h.t==="barrel"){p.add(new ze(new jt(.45,.45,1.1,10).translate(0,.55,0),t));let m=new ze(new jt(.46,.46,.18,10).translate(0,.6,0),n);p.add(m)}else p.add(new ze(new ht(.9,1.6,.6).translate(0,.8,0),s)),p.add(new ze(new ht(.95,.35,.65).translate(0,1.6,0),r));p.position.set(h.x,0,h.z),p.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),i.add(p),e.barrels.push({x:h.x,z:h.z,t:h.t,hp:h.t==="barrel"?25:45,mesh:p,alive:!0,respawn:0})}},e.los=(c,h,p,m)=>{let o=Math.hypot(p-c,m-h),y=Math.ceil(o/4);for(let x=1;x<y;x++){let g=x/y,v=c+(p-c)*g,b=h+(m-h)*g;for(let M of d.world.near(v,b))if(M.h>2.2&&v>M.x0&&v<M.x1&&b>M.z0&&b<M.z1)return!1}return!0};let a=new X;function l(c,h,p){let m=new Set,o={t:p,n:null},y=Math.ceil(Math.min(p,400)/40);for(let x=0;x<=y;x++){let g=c.x+h.x*x*40,v=c.z+h.z*x*40;for(let b of d.world.near(g,v)){if(m.has(b))continue;m.add(b);let M=0,T=o.t,w=0,_=0,S=0,L=[["x",b.x0,b.x1],["y",0,b.h],["z",b.z0,b.z1]],C=!0,z=null;for(let[B,Z,N]of L){let $=c[B],P=h[B];if(Math.abs(P)<1e-6){if($<Z||$>N){C=!1;break}}else{let F=(Z-$)/P,O=(N-$)/P,H=-1;if(F>O){let W=F;F=O,O=W,H=1}if(F>M&&(M=F,z=[B,H]),O<T&&(T=O),M>T){C=!1;break}}}C&&z&&M>.01&&M<o.t&&(o={t:M,n:z})}}return o}e.castRay=(c,h,p,m={})=>{let o={t:p,type:"none"},y=l(c,h,p);if(y.n&&(o={t:y.t,type:"wall",normal:new X(y.n[0]==="x"?y.n[1]:0,y.n[0]==="y"?y.n[1]:0,y.n[0]==="z"?y.n[1]:0)}),h.y<-1e-4){let g=-c.y/h.y;g>.01&&g<o.t&&(o={t:g,type:"ground",normal:new X(0,1,0)})}let x=(g,v,b,M,T,w,_)=>{let S=c.x-g,L=c.z-v,C=h.x*h.x+h.z*h.z;if(C<1e-8)return;let z=2*(S*h.x+L*h.z),B=S*S+L*L-b*b,Z=z*z-4*C*B;if(Z<0)return;let N=(-z-Math.sqrt(Z))/(2*C);if(N<.05||N>=o.t)return;let $=c.y+h.y*N;$<M||$>T||(o={t:N,type:_,obj:w,normal:new X(-(S+h.x*N),0,-(L+h.z*N)).normalize().negate(),head:_==="ped"&&$>T-.32},o.normal=new X(c.x+h.x*N-g,0,c.z+h.z*N-v).normalize())};if(d.peds)for(let g of d.peds.list){if(!g.alive||g===m.skip||(g.x-c.x)**2+(g.z-c.z)**2>(p+2)**2)continue;let v=g.state==="dead"||g.state==="down";x(g.x,g.z,v?.55:.4,0,v?.5:1.85,g,"ped")}if(d.cars){for(let g of d.cars.list)if(!(!g.alive||g===m.skipCar)&&!((g.x-c.x)**2+(g.z-c.z)**2>(p+8)**2))for(let v of g.circles())x(g.x+Math.sin(g.heading)*v[0],g.z+Math.cos(g.heading)*v[0],g.rad,g.y,g.y+(g.T.H+g.T.cabH+.5),g,"car")}for(let g of e.barrels)g.alive&&x(g.x,g.z,.5,0,g.t==="pump"?1.9:1.1,g,"barrel");if(m.heroTarget){let g=m.heroTarget;x(g.x,g.z,.45,g.y,g.y+1.8,g,"hero")}return o},e.canFire=c=>{let h=zt[c.cur];return c.fireT<=0&&c.reload<=0},e.startReload=c=>{let h=zt[c.cur],p=c.weapons[c.cur];!h||h.melee||!p||c.reload>0||p.mag>=h.mag||p.res<=0||(c.reload=h.id==="shotgun"?1.8:1.4,c.reloadTotal=c.reload,d.audio&&d.audio.ui())},e.finishReload=c=>{let h=zt[c.cur],p=c.weapons[c.cur],m=h.mag-p.mag,o=Math.min(m,p.res);p.mag+=o,p.res-=o},e.pickAssist=(c,h)=>{let p=new X;h.getWorldDirection(p);let m=null,o=.2,y=h.position,x=(g,v,b,M,T)=>{let w=g-y.x,_=v-y.y,S=b-y.z,L=Math.hypot(w,_,S);if(L<2||L>70)return;let z=Math.acos(Ue((w*p.x+_*p.y+S*p.z)/L,-1,1))+(T?0:.03);z<o&&(o=z,m={x:g,y:v,z:b,obj:M,hostile:T})};for(let g of d.peds.list)!g.alive||g.state==="dead"||g.state==="down"||(g.hostile||d.input.touch||d.settings.softLock)&&x(g.x,g.y+1.3,g.z,g,g.hostile);return e.assistTarget=m,m},e.shoot=(c,h)=>{let p=zt[c.cur],m=c.weapons[c.cur];if(!p||p.melee)return!1;if(p.throw)return m.res<=0&&m.mag<=0?!1:(m.mag>0?m.mag--:m.res--,m.mag<=0&&m.res>0&&(m.mag=1,m.res--),c.fireT=p.rate,e.throwGrenade(c,h),!0);if(m.mag<=0)return e.startReload(c),!1;if(m.mag--,c.fireT=p.rate,p.rocket)return e.fireRocket(c,h),m.mag<=0&&e.startReload(c),!0;let o=new X;h.getWorldDirection(o);let x=new X(c.x,c.y+1.45,c.z).clone().sub(h.position),g=Math.max(0,x.dot(o)),v=h.position.clone().addScaledVector(o,g+.3);if(d.settings.aimAssist&&e.assistTarget){let S=e.assistTarget,L=new X(S.x-v.x,S.y-v.y,S.z-v.z).normalize();o.lerp(L,.75).normalize()}let b=1-c.skills.shooting*.004,M=(p.spread*b+e.spreadBloom*.6)*(c.crouch>.5?.7:1)*(c.speed>3?1.4:1)*(c.aimHold?.7:1),T=new X(c.x+Math.sin(c.heading)*.7+Math.cos(c.heading)*-.22,c.y+1.3,c.z+Math.cos(c.heading)*.7-Math.sin(c.heading)*-.22),w=p.pel||1,_=!1;for(let S=0;S<w;S++){let L=o.clone();L.x+=he(-M,M),L.y+=he(-M,M),L.z+=he(-M,M),L.normalize();let C=e.castRay(v,L,p.range,{skipCar:c.vehicle}),z=v.clone().addScaledVector(L,C.t);(S<3||p.pel===1)&&d.fx.tracer(T,z,c.cur==="sniper"?11197951:16771488),e.applyHit(C,z,L,p.dmg,"hero",c),_=!0}return d.fx.muzzle(T.x,T.y,T.z),d.fx.casing(T.x-.2,T.y-.1,T.z,Math.cos(c.heading),-Math.sin(c.heading)),d.audio&&d.audio.gun(c.cur),e.spreadBloom=Math.min(.06,e.spreadBloom+p.rec*.7),d.cam.kick=(d.cam.kick||0)+p.rec*(c.crouch>.5?.6:1),e.shake(p.rec*5),d.alarm(c.x,c.z,45,"shot"),d.crime("shoot",c.x,c.z,6*(1/(p.rate+.2)),null),c.skills.shooting=Math.min(100,c.skills.shooting+.03),m.mag<=0&&e.startReload(c),!0},e.applyHit=(c,h,p,m,o,y)=>{if(c.type==="wall")d.fx.spark(h.x,h.y,h.z,4),d.fx.dust(h.x,h.y,h.z,1),d.fx.decal(h,c.normal),d.audio;else if(c.type==="ground")d.fx.dust(h.x,.1,h.z,2),d.fx.decal(h,c.normal);else if(c.type==="ped"){let x=c.obj,g=m*(c.head?2.6:1);d.fx.spark(h.x,h.y,h.z,3,16777215);let v=x.hit(g,p.x*3,p.z*3,{src:o,head:c.head,knock:g>40});c.head&&d.ui&&d.ui.floatText(v?"HEADSHOT":"Headshot",h),o==="hero"&&(x.kind==="cop"||x.kind==="swat"?d.crime(v?"killcop":"hitcop",x.x,x.z,v?130:70,x):x.kind==="civ"?d.crime(v?"kill":"assault",x.x,x.z,v?60:25,x):x.kind,d.alarm(x.x,x.z,35,"violence"))}else if(c.type==="car"){let x=c.obj;d.fx.spark(h.x,h.y,h.z,5),x.damage(m*.6,o),(x.mode==="parked"||x.mode==="traffic")&&(x.mode==="traffic"?(x.mode="free",x.hitTraffic=!0,x.driver="ai",x.ai=null):x.mode="free"),x.driver&&x.driver!=="player"&&o==="hero"&&x.ai===null&&x.mode==="free"&&(x.throttle=1,x.steerIn=he(-.5,.5)),o==="hero"&&d.crime("carshot",x.x,x.z,12,x),x.T.police&&o==="hero"&&d.crime("hitcop",x.x,x.z,60,x)}else if(c.type==="barrel"){let x=c.obj;x.hp-=m,d.fx.spark(h.x,h.y,h.z,4),x.hp<=0&&e.blowBarrel(x,o)}else c.type},e.blowBarrel=(c,h)=>{c.alive&&(c.alive=!1,c.mesh.visible=!1,c.respawn=90,e.explosion(c.x,c.z,.8,{radius:c.t==="pump"?11:8,dmg:c.t==="pump"?110:80,src:h}),e.embers.push({x:c.x,z:c.z,t:8}))},e.melee=c=>{let h=zt[c.cur];return!h||!h.melee||c.fireT>0?!1:(c.fireT=h.rate,c.meleeT=0,c.meleeHit=!1,!0)},e.meleeTick=(c,h)=>{if(c.meleeT<0)return;let p=zt[c.cur];if(c.meleeT+=h/(p.rate*.9),!c.meleeHit&&c.meleeT>.45){c.meleeHit=!0;let m=Math.sin(c.heading),o=Math.cos(c.heading),y=!1;for(let x of d.peds.list){if(!x.alive||x.state==="dead")continue;let g=x.x-c.x,v=x.z-c.z,b=Math.hypot(g,v);if(b>p.range+.4||(g*m+v*o)/b<.35)continue;y=!0;let M=c.cur==="bat"?6:3,T=p.dmg*(c.id==="dante"?1.25:1)*(1+c.skills.stamina*.003),w=x.hit(T,m*M,o*M,{src:"hero",knock:!0});d.audio&&d.audio.punch(x.x,x.z),d.fx.spark(x.x,x.y+1.2,x.z,3,16777215),x.kind==="cop"||x.kind==="swat"?d.crime(w?"killcop":"hitcop",x.x,x.z,w?130:70,x):x.kind==="civ"&&d.crime(w?"kill":"assault",x.x,x.z,w?60:25,x),d.alarm(x.x,x.z,30,"violence")}for(let x of e.barrels){if(!x.alive)continue;let g=x.x-c.x,v=x.z-c.z;Math.hypot(g,v)<p.range+.6&&g*m+v*o>0&&(x.hp-=p.dmg,y=!0,x.hp<=0&&e.blowBarrel(x,"hero"))}y&&e.shake(.2)}c.meleeT>=1&&(c.meleeT=-1)};let f=new gt({color:3364147}),u=new gt({color:6715221});return e.throwGrenade=(c,h)=>{let p=new X;h.getWorldDirection(p);let m=new ze(new Xi(.12,8,8),f);i.add(m);let o={kind:"grenade",m,x:c.x+Math.sin(c.heading)*.6,y:c.y+1.5,z:c.z+Math.cos(c.heading)*.6,vx:p.x*17,vy:p.y*17+5,vz:p.z*17,t:2.2,src:"hero"};e.projectiles.push(o),d.alarm(c.x,c.z,30,"violence"),d.crime("shoot",c.x,c.z,10,null)},e.fireRocket=(c,h)=>{let p=new X;h.getWorldDirection(p);let m=new ze(new jt(.08,.08,.7,6).rotateX(Math.PI/2),u);i.add(m);let o=new X(c.x+Math.sin(c.heading)*.8,c.y+1.4,c.z+Math.cos(c.heading)*.8),y={kind:"rocket",m,x:o.x,y:o.y,z:o.z,vx:p.x*60,vy:p.y*60,vz:p.z*60,t:5,src:"hero"};e.projectiles.push(y),d.audio&&d.audio.gun("rpg"),d.fx.muzzle(o.x,o.y,o.z),e.shake(.6),d.alarm(c.x,c.z,60,"shot"),d.crime("shoot",c.x,c.z,20,null)},e.explosion=(c,h,p,m={})=>{let o=m.radius||8,y=m.dmg||80;d.fx.explosion(c,h,p,o/8),d.audio&&d.audio.explosion(c,h);let x=d.cam,g=x?Math.hypot(x.position.x-c,x.position.z-h):99;e.shake(Ue(1.2-g/60,0,1.2)),g<30&&d.slowmoPulse&&d.slowmoPulse(.5,.45);for(let M of d.peds.list){if(!M.alive||M.state==="dead")continue;let T=Math.hypot(M.x-c,M.z-h);if(T<o*1.3){let w=1-T/(o*1.3),_=(M.x-c)/(T||1),S=(M.z-h)/(T||1),L=M.hit(y*w*1.4,_*14*w,S*14*w,{src:m.src==="hero"?"hero":"blast",knock:!0});m.src==="hero"&&M.kind==="civ"&&d.crime(L?"kill":"assault",M.x,M.z,L?60:25,M),m.src==="hero"&&(M.kind==="cop"||M.kind==="swat")&&d.crime(L?"killcop":"hitcop",M.x,M.z,L?130:70,M)}}for(let M of d.cars.list){if(!M.alive||M===m.skip)continue;let T=Math.hypot(M.x-c,M.z-h);if(T<o*1.4){let w=1-T/(o*1.4),_=(M.x-c)/(T||1),S=(M.z-h)/(T||1);(M.mode==="parked"||M.mode==="traffic")&&(M.mode==="traffic"&&(M.hitTraffic=!0,M.driver="ai",M.ai=null),M.mode="free"),M.vx+=_*18*w,M.vz+=S*18*w,!M.air&&w>.5&&(M.air={t:0,pitchV:he(-2,2)},M.vy=6*w),M.damage(y*w*2,m.src)}}let v=d.player,b=Math.hypot(v.x-c,v.z-h);if(b<o*1.2&&!v.vehicle){let M=1-b/(o*1.2);e.damageHero(v,y*M*.9*(m.src==="hero"?.6:1),"blast"),v.vx=(v.x-c)/(b||1)*10*M,v.vz=(v.z-h)/(b||1)*10*M}else b<o*1.2&&v.vehicle&&e.damageHero(v,y*(1-b/(o*1.2))*.3,"blast");for(let M of e.barrels){if(!M.alive)continue;let T=Math.hypot(M.x-c,M.z-h);T<o*1.2&&setTimeout(()=>e.blowBarrel(M,m.src),120+T*30)}m.src==="hero"&&d.crime("explosion",c,h,40,null),d.alarm(c,h,70,"explosion")},e.update=c=>{e.spreadBloom=Math.max(0,e.spreadBloom-c*.12),e.shakeAmt=Math.max(0,e.shakeAmt-c*2.2);for(let h=e.projectiles.length-1;h>=0;h--){let p=e.projectiles[h];p.t-=c;let m=p.x,o=p.y,y=p.z;if(p.kind==="grenade"){p.vy-=20*c,p.x+=p.vx*c,p.y+=p.vy*c,p.z+=p.vz*c,p.y<.12&&(p.y=.12,p.vy=-p.vy*.4,p.vx*=.6,p.vz*=.6);let x={x:p.x,z:p.z};for(let g of d.world.near(p.x,p.z))p.x>g.x0-.1&&p.x<g.x1+.1&&p.z>g.z0-.1&&p.z<g.z1+.1&&p.y<g.h&&(p.x=m,p.z=y,p.vx*=-.4,p.vz*=-.4);if(p.t<=0){i.remove(p.m),e.projectiles.splice(h,1),e.explosion(p.x,p.z,p.y,{radius:10,dmg:130,src:p.src});continue}}else{p.x+=p.vx*c,p.y+=p.vy*c,p.z+=p.vz*c,d.fx.smoke(p.x,p.y,p.z,1,.5),d.fx.fire(p.x,p.y,p.z,1);let x=p.t<=0||p.y<.2;if(!x){for(let g of d.world.near(p.x,p.z))if(p.x>g.x0&&p.x<g.x1&&p.z>g.z0&&p.z<g.z1&&p.y<g.h){x=!0;break}}if(!x){for(let g of d.cars.list)if(g.alive&&(g.x-p.x)**2+(g.z-p.z)**2<g.rad*g.rad*1.4&&p.y<g.y+2.4){x=!0;break}}if(!x){for(let g of d.peds.list)if(g.alive&&g.state!=="dead"&&(g.x-p.x)**2+(g.z-p.z)**2<.5&&p.y<2){x=!0;break}}if(x){i.remove(p.m),e.projectiles.splice(h,1),e.explosion(p.x,p.z,Math.max(p.y,.5),{radius:12,dmg:220,src:p.src});continue}p.m.lookAt(p.x+p.vx,p.y+p.vy,p.z+p.vz)}p.m.position.set(p.x,p.y,p.z)}for(let h of e.barrels)h.alive?h.mesh.visible=(h.x-d.player.x)**2+(h.z-d.player.z)**2<62500:(h.respawn-=c,h.respawn<=0&&(h.x-d.player.x)**2+(h.z-d.player.z)**2>3600&&(h.alive=!0,h.hp=h.t==="barrel"?25:45,h.mesh.visible=!0));for(let h=e.embers.length-1;h>=0;h--){let p=e.embers[h];p.t-=c,Math.random()<c*10&&d.fx.fire(p.x,.3,p.z,1),Math.random()<c*4&&d.fx.smoke(p.x,1,p.z,1,.12),p.t<=0&&e.embers.splice(h,1)}},e.damageHero=(c,h,p)=>{if(!c.dead){if(c.id==="dante"&&(h*=.62),c.armor>0){let m=Math.min(c.armor,h*.7);c.armor-=m,h-=m}c.hp-=h,c.lastHit=0,c===d.player&&(d.ui&&d.ui.hurt(),e.shake(Ue(h/30,.1,.6)),d.audio),c.hp<=0&&(c.hp=0,d.onHeroDead&&d.onHeroDead(c,p))}},e.npcShoot=(c,h)=>{let p=h.x-c.x,m=h.z-c.z,o=Math.hypot(p,m),y={x:c.x+Math.sin(c.heading)*.7,y:1.3,z:c.z+Math.cos(c.heading)*.7},x=c.kind==="swat"?5:6,g=Ue(.62-o/70,.1,.55)*(d.player.speed>4?.7:1)*(d.player.vehicle?.8:1)*(d.player.crouch>.5?.75:1),v={x:h.x,y:1.1,z:h.z},b=Math.random()<g,M=b?0:he(-1.8,1.8);d.fx.tracer(y,{x:v.x+M,y:v.y+(b?0:he(-.6,.8)),z:v.z+M},16767136),d.fx.muzzle(y.x,y.y,y.z),d.audio&&d.audio.gun(c.weapon||"pistol",c.x,c.z),d.alarm(c.x,c.z,35,"shot"),b&&(h.vehicle?(h.vehicle.damage(x*1.2,"npc"),e.damageHero(h,x*.25,"bullet")):e.damageHero(h,x,"bullet"))},e}var af=[25,80,160,260,400];function of(i){let e={heat:0,stars:0,seenT:99,lastSeen:null,searchR:0,cooldown:0,spawnT:0,blockT:0,heli:null,roadblock:[],onFoot:[],msgT:0,bustingT:0,wasStars:0,evading:!1,visionCars:[]};d.wanted=e,d.police=e;let t=h=>{let p=0;for(let m of af)h>=m&&p++;return p};e.addHeat=h=>{d.player.dead||(e.heat=Ue(e.heat+h,0,520))},e.clear=()=>{e.heat=0,e.stars=0,e.seenT=99,e.lastSeen=null;for(let h of n())h.ai={tx:h.x+he(-300,300),tz:h.z+he(-300,300),maxSpeed:18,leave:!0};for(let h of d.peds.list)(h.kind==="cop"||h.kind==="swat")&&h.alive&&(h.leave=!0)},e.report=(h,p)=>{d.player.dead||Math.hypot(h-d.player.x,p-d.player.z)<60&&(e.addHeat(22),e.lastSeen={x:d.player.x,z:d.player.z},e.seenT=0)},d.crime=(h,p,m,o,y)=>{if(!o||o<=0||d.player.dead||d.noCrime)return;let x=d.player,g=!!d.forceWitness;if(!g){let v=h==="explosion"||h==="kill"||h==="killcop"?45:26;for(let b of d.peds.list){if(!b.alive||b.hostile&&b.kind==="gang"||b.state==="dead"||b===y)continue;let M=Math.hypot(b.x-p,b.z-m);if(b.kind==="cop"||b.kind==="swat"?M<90&&(g=!0):M<v&&d.combat.los(b.x,b.z,p,m)&&(g=!0,(b.state==="walk"||b.state==="idle")&&b.flee(p,m,8)),g)break}if(!g){for(let b of d.cars.list)if(b.alive&&b.T.police&&b.mode!=="wreck"&&Math.hypot(b.x-p,b.z-m)<90){g=!0;break}}}h==="carshot"&&y&&y.driver==="player"||g&&(e.addHeat(o),e.lastSeen={x:x.x,z:x.z},e.seenT=0)};function n(){return d.cars.list.filter(h=>h.alive&&h.T.police&&h.mode!=="traffic"&&h.mode!=="parked"||h.alive&&h.T.police&&h.chasing)}let s=[];function r(h){for(let m of s)if(m.type===h&&(!m.alive||m.poolFree))return m;let p=new ns(h,void 0,i);return p.alive=!1,d.cars.list.push(p),s.push(p),p}function a(h){for(let m of d.peds.list)if(m.kind===h&&!m.alive)return m;let p=new qs(h,i);return d.peds.list.push(p),p}function l(h,p){let m=d.player;for(let o=0;o<30;o++){let y=he(0,6.28),x=he(h,p),g=m.x+Math.sin(y)*x,v=m.z+Math.cos(y)*x;if(Math.abs(g)>590||Math.abs(v)>590)continue;let b=Mt(g),M=Mt(v),T=Math.random()<.5,w=T?g:Me(b)+(Math.random()<.5?-3:3),_=T?Me(M)+(Math.random()<.5?-3:3):v,S=T?Math.random()<.5?Math.PI/2:-Math.PI/2:Math.random()<.5?0:Math.PI,L=d.cam,C=w-m.x,z=_-m.z,B=new X;if(L.getWorldDirection(B),!((C*B.x+z*B.z)/Math.hypot(C,z)>.85&&x<150))return{x:w,z:_,h:S}}return null}e.spawnCar=(h,p=130,m=190)=>{let o=l(p,m);if(!o)return null;let y=r(h);return y.place(o.x,o.z,o.h,"free"),y.poolFree=!1,y.driver="ai",y.chasing=!0,y.keep=!0,y.ai={maxSpeed:99,stopDist:0},y.fwd=0,y.paintMesh.material=y.paintMesh.material,y.root.visible=!0,y.hitTraffic=!1,y};function f(){let h=new Nt,p=new gt({color:1316892}),m=new ze(new ht(2,1.8,5).translate(0,0,0),p);h.add(m);let o=new ze(new ht(.4,.5,5).translate(0,.4,-4.5),p);h.add(o);let y=new ze(new ht(1.8,1,1.6).translate(0,.2,2),new gt({color:2241348}));h.add(y);let x=new Nt;x.position.y=1.2;let g=new ze(new ht(11,.06,.35),p),v=g.clone();v.rotation.y=Math.PI/2,x.add(g,v),h.add(x);let b=new ze(new ht(.06,1.6,.3).translate(.3,.4,-6.9),p);h.add(b),h.rotor=x,h.tr=b;let M=new ze(new ht(.3,.2,.3),new pt({color:16719904}));M.position.set(0,1,-1),h.add(M),h.strobe=M;let T=new Yi(16777198,0,160,.28,.6,1);T.position.set(0,-.8,2),h.add(T),h.add(T.target),h.sl=T,h.visible=!1,i.add(h);let w=new ze(new Lr(6,24).rotateX(-Math.PI/2),new pt({color:16777184,transparent:!0,opacity:.22,blending:Tn,depthWrite:!1}));w.visible=!1,i.add(w),h.disc=w;let _=null;return h}e.heliObj=null;function u(h){let p=e.stars>=4,m=e.heliObj;if(p&&!m&&(m=e.heliObj=f(),m.visible=!0,m.pos={x:d.player.x+he(-150,150),y:60,z:d.player.z-200},m.ang=0,m.fireT=2),!m)return;if(!p&&(m.pos.y+=h*8,m.pos.x+=h*25,m.pos.y>160||Math.hypot(m.pos.x-d.player.x,m.pos.z-d.player.z)>500)){i.remove(m),i.remove(m.disc),e.heliObj=null,m.sl.intensity=0;return}let o=d.player,y=e.lastSeen||{x:o.x,z:o.z};m.ang+=h*.35;let x=y.x+Math.cos(m.ang)*32,g=y.z+Math.sin(m.ang)*32,v=p?42:m.pos.y,b=x-m.pos.x,M=g-m.pos.z,T=Math.hypot(b,M),w=Math.min(T,30)*1.4;p&&(m.pos.x+=b/(T||1)*w*h,m.pos.z+=M/(T||1)*w*h,m.pos.y=je(m.pos.y,v,h*.5)),m.position.set(m.pos.x,m.pos.y,m.pos.z);let _=Math.atan2(y.x-m.pos.x,y.z-m.pos.z);m.rotation.y+=en(m.rotation.y,_)*Math.min(1,h*2),m.rotor.rotation.y+=h*40,m.rotation.z=je(m.rotation.z,Ue(b*.01,-.2,.2),h*2),m.rotation.x=.12,m.strobe.visible=Math.floor(d.clockT*2)%2===0;let S=d.U.uNight.value,L=p&&(S>.2||d.sky.w.dark>.4||!0),C=new X(o.x,0,o.z);m.sl.target.position.copy(C).sub(m.position).applyQuaternion(m.quaternion.clone().invert()),m.sl.intensity=L?je(60,400,S):0,m.sl.angle=.22,m.disc.visible=L,m.disc.position.set(o.x,.12,o.z),m.disc.material.opacity=.12+.25*S,o.vehicle?m.disc.scale.setScalar(1.4):m.disc.scale.setScalar(1);let z=Math.hypot(m.pos.x-o.x,m.pos.z-o.z)<85;if(z&&p&&!o.dead&&(e.seenT=0,e.lastSeen={x:o.x,z:o.z}),e.stars>=5&&z&&!o.dead&&(m.fireT-=h,m.fireT<=0)){m.fireT=.22;let B={x:m.pos.x,y:m.pos.y-1,z:m.pos.z},Z=Math.random()<.18;d.fx.tracer(B,{x:o.x+(Z?0:he(-3,3)),y:1,z:o.z+(Z?0:he(-3,3))},16767136),d.audio&&d.audio.gun("smg",m.pos.x,m.pos.z),Z&&(o.vehicle?o.vehicle.damage(5,"npc"):d.combat.damageHero(o,5,"bullet"))}}function c(){let h=d.player,p=h.vehicle;if(!p)return;let m={x:Math.sin(p.heading),z:Math.cos(p.heading)},o=h.x+m.x*170,y=h.z+m.z*170,x,g;if(Math.abs(m.x)>Math.abs(m.z)?(y=Me(Mt(h.z)),o=h.x+Math.sign(m.x)*170,o=Me(Mt(o))+Math.sign(m.x)*-25,x=0,g={x:0,z:1}):(o=Me(Mt(h.x)),y=h.z+Math.sign(m.z)*170,y=Me(Mt(y))+Math.sign(m.z)*-25,x=Math.PI/2,g={x:1,z:0}),!(Math.abs(o)>580||Math.abs(y)>580)){e.clearBlock();for(let v=-1;v<=1;v+=2){let b=r("police");b.place(o+g.x*v*3.6,y+g.z*v*3.6,x+(v>0?.15:-.15),"parked"),b.chasing=!1,b.keep=!0,b.poolFree=!1,b.driver=null,b.ai=null,e.roadblock.push(b)}for(let v=0;v<2;v++){let b=a("cop");b.spawn(o+g.x*(v?-1:1)*7.5+m.x*-3,y+g.z*(v?-1:1)*7.5+m.z*-3,0,{state:"chase"}),e.roadblock.push(b)}e.blockT=45}}return e.clearBlock=()=>{for(let h of e.roadblock)h instanceof ns?(h.keep=!1,h.poolFree=!0,h.alive=!1,h.root.visible=!1):h.despawn();e.roadblock.length=0},e.bust=()=>{d.onBusted&&d.onBusted()},e.initPatrols=(h=2)=>{for(let p=0;p<h;p++){let m=jn(1,11),o=jn(1,11),y=xt([[1,0],[-1,0],[0,1],[0,-1]]),x=d.cars.spawnTrafficAt(m,o,y[0],y[1],"police");x.patrol=!0}},e.update=h=>{let p=d.player;e.msgT-=h;let m=!1;e.visionCars.length=0;for(let o of d.cars.list){if(!o.alive||!o.T.police||o.wreck)continue;let y=Math.hypot(o.x-p.x,o.z-p.z);if(!(y>70)&&(e.visionCars.push(o),e.stars>0||o.patrol)){let x=Math.abs(en(o.heading,Math.atan2(p.x-o.x,p.z-o.z)));y<58&&x<1.3&&d.combat.los(o.x,o.z,p.x,p.z)&&(m=!0)}}for(let o of d.peds.list){if(!o.alive||o.kind!=="cop"&&o.kind!=="swat"||o.state==="dead")continue;Math.hypot(o.x-p.x,o.z-p.z)<50&&d.combat.los(o.x,o.z,p.x,p.z)&&(m=!0)}if(m&&e.stars>0?(e.seenT=0,e.lastSeen={x:p.x,z:p.z}):e.seenT+=h,e.stars=t(e.heat),e.stars>e.wasStars&&(e.msgT=3,d.ui&&d.ui.toast("WANTED LEVEL "+"\u2605".repeat(e.stars))),e.evading=e.stars>0&&e.seenT>4,e.stars>0&&e.seenT>10?(e.heat-=h*(10+e.stars*4),e.heat<0&&(e.heat=0),e.heat<af[0]*.6&&(e.heat=0)):e.stars===0&&e.heat>0&&(e.heat=Math.max(0,e.heat-h*3)),e.searchR=e.lastSeen?Ue(25+e.seenT*5,25,90):0,e.wasStars>0&&e.stars===0&&(d.ui&&d.ui.toast("Wanted level lost",2.5),e.clear(),e.lastSeen=null,d.onWantedLost&&d.onWantedLost()),e.wasStars=e.stars,e.stars>0)for(let o of d.cars.list)o.alive&&o.T.police&&o.patrol&&o.mode==="traffic"&&o.dist2<25600&&(o.mode="free",o.patrol=!1,o.chasing=!0,o.keep=!0,o.driver="ai",o.ai={maxSpeed:99,stopDist:0});if(e.stars>0){e.spawnT-=h;let o=[0,2,3,4,5,6][e.stars],y=[0,0,0,1,2,2][e.stars];if(e.spawnT<=0){e.spawnT=3.5;let x=d.cars.list.filter(v=>v.alive&&v.T.police&&v.chasing&&v.type==="police"&&v.mode!=="wreck"),g=d.cars.list.filter(v=>v.alive&&v.type==="swat"&&v.chasing&&v.mode!=="wreck");x.length<o?e.spawnCar("police"):g.length<y&&e.spawnCar("swat",150,210)}e.stars>=4&&e.blockT<=0&&p.vehicle&&Math.abs(p.vehicle.fwd)>12&&e.stars>=5&&c()}e.blockT-=h,e.blockT<=0&&e.roadblock.length&&e.stars<5&&e.clearBlock();for(let o of d.cars.list){if(!o.alive||!o.chasing||o.mode==="wreck"||o.driver==="player")continue;let y=e.seenT<6||!e.lastSeen?{x:p.x,z:p.z}:e.lastSeen,x=Math.hypot(o.x-p.x,o.z-p.z);if(e.stars===0){(!o.ai||!o.ai.leave)&&(o.ai={tx:o.x+he(-400,400),tz:o.z+he(-400,400),maxSpeed:18,leave:!0}),x>150&&(o.chasing=!1,o.keep=!1,o.alive=!1,o.root.visible=!1,o.poolFree=!0);continue}if(x>330){let g=l(120,180);g&&(o.place(g.x,g.z,g.h,"free"),o.driver="ai",o.chasing=!0,o.keep=!0);continue}if(o.ai={tx:y.x,tz:y.z,maxSpeed:99,stopDist:0,direct:x<55&&d.combat.los(o.x,o.z,p.x,p.z)},!p.vehicle&&x<20&&Math.abs(o.fwd)<9){if(o.ai.stopDist=8,o.ai.maxSpeed=8,o.ai.tx=p.x,o.ai.tz=p.z,Math.abs(o.fwd)<3&&!o.released){o.released=!0;let g=o.type==="swat"?3:2;for(let v=0;v<g;v++){let b=o.type==="swat"?"swat":"cop",M=a(b);if(d.peds.list.filter(T=>T.alive&&(T.kind==="cop"||T.kind==="swat")).length>=10)break;M.spawn(o.x+Math.cos(o.heading)*(2+v)*1.2,o.z-Math.sin(o.heading)*(2+v)*1.2,0,{state:"chase"}),M.leave=!1}}}else x>30&&(o.released=!1);e.stars>=3&&x<35&&o.type==="police"&&d.combat.los(o.x,o.z,p.x,p.z)&&(o.shootT=(o.shootT||he(1,3))-h,o.shootT<=0&&(o.shootT=he(1.2,2.4),d.combat.npcShoot({x:o.x,z:o.z,heading:o.heading,kind:"cop",weapon:"pistol"},p)))}for(let o of d.peds.list)!o.alive||o.kind!=="cop"&&o.kind!=="swat"||(e.stars===0&&o.state!=="dead"?(o.leaveT=(o.leaveT||0)+h,o.state="walk",o.hostile=!1,o.leaveT>12&&(o.despawn(),o.leaveT=0,o.hostile=!0)):(o.hostile=!0,o.leaveT=0,o.state!=="dead"&&o.state!=="down"&&o.state!=="chase"&&(o.state="chase")));u(h)},e}function lf(i){let e=d.input={moveX:0,moveY:0,lookX:0,lookY:0,fire:!1,firePressed:!1,aim:!1,jump:!1,sprint:!1,crouch:!1,hb:!1,horn:!1,interact:!1,reload:!1,nextW:!1,prevW:!1,ability:!1,roll:!1,cam:!1,radio:!1,touch:!1,keys:{},pad:null,slow:!1,phone:!1,map:!1,pause:!1,wheelW:!1,wheelC:!1},t=e.keys;return addEventListener("keydown",n=>{if(!(d.menuOpen&&n.code!=="Escape"&&n.code!=="KeyP")&&!n.repeat){if(t[n.code]=!0,n.code==="KeyF"&&(e.interact=!0),n.code==="KeyR"&&(e.reload=!0),n.code==="KeyQ"&&(e.roll=!0),n.code==="KeyG"&&(e.ability=!0),n.code==="KeyV"&&(e.cam=!0),n.code==="KeyE"&&(e.radio=!0),n.code==="KeyX"&&(e.slow=!0),n.code==="KeyT"&&(e.phone=!0),n.code==="KeyM"&&(e.map=!0),(n.code==="KeyP"||n.code==="Escape")&&(e.pause=!0),n.code==="Tab"&&(n.preventDefault(),e.wheelW=!0),(n.code==="AltLeft"||n.code==="KeyZ")&&(n.preventDefault(),e.wheelC=!0),n.code.startsWith("Digit")){let s=parseInt(n.code.slice(5))-1;s>=0&&s<Ys.length&&(e.selectW=Ys[s])}n.code==="Space"&&n.preventDefault()}}),addEventListener("keyup",n=>{t[n.code]=!1}),i.addEventListener("mousedown",n=>{d.menuOpen||(!document.pointerLockElement&&!e.touch&&i.requestPointerLock&&i.requestPointerLock(),n.button===0&&(e.fire=!0,e.firePressed=!0),n.button===2&&(e.aim=!0))}),addEventListener("mouseup",n=>{n.button===0&&(e.fire=!1),n.button===2&&(e.aim=!1)}),addEventListener("mousemove",n=>{document.pointerLockElement&&(e.lookX+=n.movementX,e.lookY+=n.movementY)}),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("wheel",n=>{d.menuOpen||(n.deltaY>0?e.nextW=!0:e.prevW=!0)}),e.pollKeys=()=>{if(e.touch&&e.touchActive)return;let n=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),s=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?1:0);if(n||s){e.moveX=n,e.moveY=s;let r=Math.hypot(n,s);e.moveX/=r,e.moveY/=r}else e.touchActive||(e.moveX=0,e.moveY=0);e.sprint=!!(t.ShiftLeft||t.ShiftRight)||e.sprintT,e.crouch=!!t.KeyC||e.crouchT,e.jump=!!t.Space||e.jumpT,e.hb=!!t.Space||e.hbT,e.horn=!!t.KeyH||e.hornT},e.pollPad=()=>{let n=navigator.getGamepads&&navigator.getGamepads()||[],s=null;for(let c of n)if(c&&c.connected){s=c;break}if(!s)return;let r=c=>Math.abs(c)<.15?0:c;e.padActive=!0;let a=r(s.axes[0]),l=r(s.axes[1]);(a||l)&&(e.moveX=a,e.moveY=-l),e.lookX+=r(s.axes[2])*14,e.lookY+=r(s.axes[3])*10;let f=c=>s.buttons[c]&&s.buttons[c].pressed,u=(c,h)=>{let p=f(h);p&&!e["_"+c]&&(e[c]=!0),e["_"+c]=p};e.fire=e.fire||f(7),e.aim=e.aim||f(6),e.sprint=e.sprint||f(10),e.jump=e.jump||f(0),e.hb=e.hb||f(0),u("interact",3),u("reload",2),u("nextW",5),u("prevW",4),u("pause",9),u("map",8),u("ability",1),u("roll",13),u("phone",12),e.crouch=e.crouch||f(11)},e}var pi=new X;function cf(i,e){let t={camYaw:0,camPitch:.25,camDist:4.2,camMode:0,camBlend:0,camFrom:null,idleLook:0,manualLook:0,kick:0,fov:65,shakeT:0,hold:{}};d.cam=e,d.camera=e,d.cam.kick=0,d.slowT=0,d.slowEnergy=100,d.timeScale=1;let n=0,s=1;d.slowmoPulse=(o,y)=>{n=Math.max(n,o),s=y},t.slowPulseTick=o=>n>0?(n-=o,s):1;let r=new X,a={t:0};t.switchTo=(o,y)=>{let x=d.player;if(o===x.idx&&!y||d.cutscene)return;x.vehicle&&t.exitVehicle(x,!0);let g=d.heroes[o];d.camFromPos=e.position.clone(),d.camFromQuat=e.quaternion.clone(),t.camBlend=1.1,t.camZoom=1,d.player=g,g.h.root.visible=!0,d.audio&&d.audio.ui(),x.state="idle",x.wanderT=2,x.homeX=x.x,x.homeZ=x.z,t.camYaw=g.heading+Math.PI,t.camYaw=g.heading,d.ui&&d.ui.toast("Now playing: "+g.name,1.8)},t.enterVehicle=(o,y)=>{if(o.vehicle)return;let x=y.driver;if(x&&x!=="player"){let v=d.peds.spawnCivAt(y.x+Math.cos(y.heading)*(y.T.W/2+1),y.z-Math.sin(y.heading)*(y.T.W/2+1));v&&(v.flee(o.x,o.z,10),y.T.police),d.crime(y.T.police?"hitcop":"carjack",y.x,y.z,y.T.police?80:35,null),d.audio&&d.audio.voice("scream",y.x,y.z)}else y.mode==="parked"&&!y.keepOwned&&!y.mission&&d.crime("theft",y.x,y.z,y.T.police?60:28,null);y.mode==="traffic"&&(y.mode="free",y.fwd=y.tr?y.tr.v:0),y.mode="free",y.ai=null,y.chasing=!1,y.keep=!0,y.driver="player",y.hitTraffic=!1,o.vehicle=y,o.h.root.visible=!1,d.inCar=!0,y.throttle=0,y.hb=!1,d.onEnterCar&&d.onEnterCar(y),d.audio&&d.audio.ui(),t.setHeadlight(y)},t.exitVehicle=(o,y)=>{let x=o.vehicle;if(!x||!y&&Math.abs(x.fwd)>16)return!1;let g=Math.cos(x.heading),v=-Math.sin(x.heading),b=!1;for(let M of[1,-1,2.2,-2.2]){let T={x:x.x+g*M*(x.T.W/2+.9),z:x.z+v*M*(x.T.W/2+.9)},w=T.x,_=T.z;if(Di(T,.45),Math.hypot(T.x-w,T.z-_)<.1){o.x=T.x,o.z=T.z,b=!0;break}}return b||(o.x=x.x+g*3,o.z=x.z+v*3),o.y=0,o.vy=0,o.heading=x.heading,o.vehicle=null,x.driver=null,x.throttle=0,x.hb=!0,x.steerIn=0,o.h.root.visible=!0,d.inCar=!1,o===d.player&&t.setHeadlight(null),d.onExitCar&&d.onExitCar(x),!0},d.exitVehicleForced=(o,y)=>{let x=d.player;x.vehicle===o&&(t.exitVehicle(x,!0),x.vx=he(-4,4),x.vz=he(-4,4),x.vy=5,d.combat.damageHero(x,y?35:5,"blast"),x.downT=2)};let l=new Yi(16773836,0,80,.5,.6,1);i.add(l,l.target),t.spot=l,t.setHeadlight=o=>{t.spotCar=o};function f(o,y,x){if(a.t-=y,x>1&&o.y<.05&&a.t<=0){a.t=x>6?.28:.42;let g=d.districtNow,v=o.x<-606||g==="beach"?"sand":(g==="forest"||g==="hills"||g==="suburb")&&Math.random()<.4?"grass":"concrete";d.audio&&d.audio.step(o.x<-650?"water":v,Ue(x/6,.3,1.1))}}function u(o,y){let x=d.input,g=zt[o.cur];if(o.dead){Xs(o.h,y,{speed:0,down:1}),o.h.root.position.set(o.x,0,o.z);return}if(o.lastHit=(o.lastHit===void 0?99:o.lastHit)+y,o.lastHit>7&&o.hp<100&&(o.hp=Math.min(100,o.hp+y*1.8)),o.fireT=Math.max(0,o.fireT-y),o.reload>0&&(o.reload-=y,o.reload<=0&&d.combat.finishReload(o)),o.downT>0){o.downT-=y,o.down=Math.min(1,o.down+y*5),o.x+=(o.vx||0)*y,o.z+=(o.vz||0)*y,o.vx*=.92,o.vz*=.92,Di(o,.4),o.vy-=22*y,o.y=Math.max(0,o.y+o.vy*y),o.y===0&&(o.vy=0),c(o,y,{speed:0,down:o.down});return}else o.down=Math.max(0,o.down-y*4);let v=t.camYaw,b=Math.sin(v),M=Math.cos(v),T=-Math.cos(v),w=Math.sin(v),_=b*x.moveY+T*x.moveX,S=M*x.moveY+w*x.moveX,L=Math.min(1,Math.hypot(x.moveX,x.moveY)),C=(x.aim||x.fire||o.shootT>0)&&!g.melee||x.aim&&g.zoom;o.aimHold=!!(x.aim&&!g.melee),o.crouch=je(o.crouch,x.crouch&&o.y<.05?1:0,Math.min(1,y*10));let z=o.x<-646,B=x.sprint&&o.stamina>5&&L>.1&&!C&&o.crouch<.5?8:L>.6?5.3:3;if(o.crouch>.5&&(B=2),C&&(B=Math.min(B,3.6)),z&&(B=2.4),B>7?(o.stamina=Math.max(0,o.stamina-y*(16-o.skills.stamina*.08)),o.skills.stamina=Math.min(100,o.skills.stamina+y*.06)):o.stamina=Math.min(100,o.stamina+y*(o.stamina<5?6:14)),o.rollT>0)o.rollT-=y,o.speed=9.2,_=o.rollDir.x,S=o.rollDir.z,o.x+=_*9.2*y,o.z+=S*9.2*y;else{let N=_*B*(L>.05?1:0),$=S*B*(L>.05?1:0),P=o.y>.05?4:16;o.vx=je(o.vx||0,N,Math.min(1,y*P)),o.vz=je(o.vz||0,$,Math.min(1,y*P)),o.x+=o.vx*y,o.z+=o.vz*y,o.speed=Math.hypot(o.vx,o.vz)}x.roll&&o.rollT<=0&&o.y<.05&&o.stamina>12&&(o.rollT=.5,o.stamina-=12,o.rollDir={x:L>.1?_/Math.hypot(_,S):Math.sin(o.heading),z:L>.1?S/Math.hypot(_,S):Math.cos(o.heading)},x.roll=!1),x.roll=!1,x.jump&&o.y<.05&&o.rollT<=0&&!z&&(o.vy=7.2,x.jump=!1),o.vy-=22*y,o.y+=o.vy*y,o.y<0&&(o.y=0,o.vy=0),Di(o,.4),oh(o);for(let N of d.cars.list)if(!(!N.alive||N.driver==="player"||N.dist2>400)&&!(Math.abs(N.y-o.y)>2))for(let $ of N.circles()){let P=N.x+Math.sin(N.heading)*$[0],F=N.z+Math.cos(N.heading)*$[0],O=o.x-P,H=o.z-F,W=N.rad+.4,E=O*O+H*H;if(E<W*W&&o.y<1.2){let U=Math.sqrt(E)||1,G=Math.hypot(N.vx,N.vz);G>5&&N.mode!=="parked"?(d.combat.damageHero(o,G*1.8,"car"),o.downT=1.4,o.vx=N.vx*.8,o.vz=N.vz*.8,o.vy=4,d.audio&&d.audio.impact(.6,o.x,o.z)):(o.x=P+O/U*W,o.z=F+H/U*W)}}if(C||o.aimHold)o.heading+=en(o.heading,v)*Math.min(1,y*14);else if(o.speed>.6){let N=Math.atan2(o.vx,o.vz);o.heading+=en(o.heading,N)*Math.min(1,y*10)}if(x.selectW&&(t.setWeapon(o,x.selectW),x.selectW=null),x.nextW&&(t.cycleWeapon(o,1),x.nextW=!1),x.prevW&&(t.cycleWeapon(o,-1),x.prevW=!1),x.reload&&(d.combat.startReload(o),x.reload=!1),g.melee?((x.fire||x.firePressed)&&o.rollT<=0&&d.combat.melee(o),d.combat.meleeTick(o,y)):(o.meleeT=-1,o.weapons[o.cur]||(o.weapons[o.cur]={mag:0,res:0}),o.cur!=="grenade"&&o.cur,x.fire&&(g.auto||x.firePressed)&&d.combat.canFire(o)&&o.rollT<=0&&(d.combat.shoot(o,e)?o.shootT=.5:d.combat.canFire(o)&&o.weapons[o.cur].mag<=0&&o.weapons[o.cur].res<=0&&x.firePressed&&d.ui.toast("Out of ammo",1))),o.shootT=Math.max(0,(o.shootT||0)-y),x.firePressed=!1,x.interact){x.interact=!1;let N=d.cars.nearestEnterable(o.x,o.z,3.8);N&&o.y<.5?t.enterVehicle(o,N):d.onInteract&&d.onInteract(o)}f(o,y,o.speed),d.combat.pickAssist(o,e);let Z=(d.world,0);c(o,y,{speed:o.speed*(o.rollT>0?.8:1),aim:C||o.aimHold||!1,pitch:t.camPitch*-.4+0,melee:o.meleeT,bat:o.cur==="bat",crouch:o.crouch,hold:!g.melee&&!C,down:(o.rollT>0,0),roll:o.rollT}),o.rollT>0&&(o.h.body.rotation.x=(1-o.rollT/.5)*Math.PI*2,o.h.body.position.y=.5)}function c(o,y,x){let g=o.x<-646?-.9:0;o.h.root.position.set(o.x,o.y+g,o.z),o.h.root.rotation.y=o.heading,o.h.setWeapon(o.cur);let v=Object.assign({melee:-1},x);o.x<-646&&(v.speed=2),Xs(o.h,y,v)}function h(o,y){let x=d.input,g=o.vehicle;if(!g||!g.alive){o.vehicle=null;return}g.driver="player",g.steerIn=Ue(x.moveX,-1,1);let v=x.moveY;if(Math.abs(g.fwd)<.8||g.fwd>0,g.throttle=v,g.hb=!!x.hb,v<0&&g.fwd>2&&(g.throttle=v),d.cars.tailB,g.tailMesh.material=v<0&&g.fwd>1||g.hb?d.cars.tailB:g.tailMesh.material===d.cars.tailB&&d.cars.tailMat0||g.tailMesh.material,x.horn?(g.hornT=(g.hornT||0)-y,g.hornT<=0&&(g.hornT=.5,d.audio&&d.audio.horn(g.x,g.z,g.type==="bus"?.6:g.type==="motorcycle"?1.5:1),d.alarm(g.x,g.z,12,"horn"))):g.hornT=0,x.interact&&(x.interact=!1,t.exitVehicle(o,!1)),x.radio){x.radio=!1;let b=d.audio.nextStation();d.ui.radioToast(b)}x.nextW&&(x.nextW=!1),x.firePressed=!1,o.x=g.x,o.z=g.z,o.y=g.y,o.heading=g.heading,o.speed=Math.abs(g.fwd),o.vx=g.vx,o.vz=g.vz}function p(o,y){if(o.dead){o.deadT-=y,Xs(o.h,y,{speed:0,down:1}),o.deadT<=0&&(o.dead=!1,o.hp=100,o.x=d.hospital.x,o.z=d.hospital.z,o.homeX=o.x,o.homeZ=o.z);return}o.fireT=Math.max(0,o.fireT-y),o.wanderT-=y;let x=0;if(o.state==="idle")o.wanderT<=0&&(o.state="walk",o.wanderT=he(3,8),o.tx=o.homeX+he(-25,25),o.tz=o.homeZ+he(-25,25));else{let v=o.tx-o.x,b=o.tz-o.z;Math.hypot(v,b)<1.2||o.wanderT<=0?(o.state="idle",o.wanderT=he(3,9)):(x=1.8,o.heading+=en(o.heading,Math.atan2(v,b))*Math.min(1,y*6),o.x+=Math.sin(o.heading)*x*y,o.z+=Math.cos(o.heading)*x*y)}Di(o,.4),o.speed=x,o.hp=Math.min(100,o.hp+y*2),o.hp<=0&&(o.dead=!0,o.deadT=12);let g=Math.hypot(o.x-d.player.x,o.z-d.player.z);o.h.root.visible=g<200,c(o,y,{speed:x,hold:!0,melee:-1})}t.cycleWeapon=(o,y)=>{let x=Ys.filter(v=>o.weapons[v]&&!(zt[v].locked&&!d.unlock.rpg&&v==="rpg")),g=x.indexOf(o.cur);g=(g+y+x.length)%x.length,t.setWeapon(o,x[g])},t.setWeapon=(o,y)=>{!o.weapons[y]||o.cur===y||(o.cur=y,o.reload=0,o.fireT=.2,o.h.setWeapon(y),d.audio&&d.audio.ui())};function m(o){let y=d.input,x=d.player,g=x.vehicle,v=d.settings.sens||1,b=y.lookX,M=y.lookY,T=d.settings.invertY?-1:1,_=!g&&y.aim&&zt[x.cur].zoom?.35:1;if(Math.abs(b)+Math.abs(M)>.01&&(t.camYaw-=b*.0032*v*_,t.camPitch=Ue(t.camPitch+M*.0028*v*T*_,-.55,1.15),t.manualLook=2.2),y.lookX=0,y.lookY=0,t.manualLook-=o,d.cutscene){let O=d.cutscene;O.t+=o;let H=Ue(O.t/O.dur,0,1),W=H*H*(3-2*H);e.position.set(je(O.p0.x,O.p1.x,W),je(O.p0.y,O.p1.y,W),je(O.p0.z,O.p1.z,W)),e.lookAt(je(O.l0.x,O.l1.x,W),je(O.l0.y,O.l1.y,W),je(O.l0.z,O.l1.z,W)),e.fov=je(e.fov,55,o*3),e.updateProjectionMatrix(),d.camYaw=t.camYaw;return}let S,L=new X,C=65,z,B=Math.min(1,o*7),Z=d.cam.kick||0;if(d.cam.kick*=1-B,t.camPitch-=Z*B*1,g){let O=Math.abs(g.fwd),H=Math.hypot(g.vx,g.vz)>2?Math.atan2(g.vx,g.vz):g.heading,W=g.fwd<-2?g.heading+Math.PI*0:g.heading*.75+H*.25;if(t.manualLook<=0&&(t.camYaw+=en(t.camYaw,g.fwd<-3?g.heading:W)*Math.min(1,o*3.2),t.camPitch=je(t.camPitch,.2,Math.min(1,o*2))),z=g.type==="bus"?15:g.type==="motorcycle"?6:9.5+O*.03,C=62+Math.min(18,O*.32)+(d.timeScale<1?6:0),S=new X(g.x,g.y+g.T.H+1,g.z),t.camMode===1){e.position.set(g.x+Math.sin(g.heading)*.9,g.y+g.T.H+.7,g.z+Math.cos(g.heading)*.9),e.rotation.order="YXZ",e.rotation.y=g.heading+Math.PI,e.rotation.x=-.05+t.camPitch*0,e.fov=je(e.fov,C+8,o*5),e.updateProjectionMatrix(),d.camYaw=g.heading,x.h.root.visible=!1;return}}else{let O=y.aim&&zt[x.cur].zoom;z=(y.aim||y.fire)&&!zt[x.cur].melee?2.8:4.4,C=O?24:(y.aim?55:65)+(x.speed>7?5:0);let H=(y.aim||y.fire)&&!zt[x.cur].melee?.75:.55,W=-Math.cos(t.camYaw),E=Math.sin(t.camYaw);if(S=new X(x.x+W*H*-1*-1*0,x.y+1.55-x.crouch*.4,x.z),S.x+=W*H,S.z+=E*H,t.camMode===1){e.position.set(x.x,x.y+1.62-x.crouch*.4,x.z),e.rotation.order="YXZ",e.rotation.y=t.camYaw+Math.PI,e.rotation.x=-t.camPitch,e.fov=je(e.fov,O?24:70,o*8),e.updateProjectionMatrix(),d.camYaw=t.camYaw,x.h.root.visible=!1;return}x.h.root.visible=!0}t.camBlend>0&&(t.camBlend-=o,z*=1+1.2*Math.sin(Ue(t.camBlend/1.1,0,1)*Math.PI));let N=Math.cos(t.camPitch),$=Math.sin(t.camPitch);pi.set(N*Math.sin(t.camYaw),-$,N*Math.cos(t.camYaw));let P=z;for(let O=.4;O<=z;O+=.35){let H=S.x-pi.x*O,W=S.y-pi.y*O,E=S.z-pi.z*O,U=W<.35;if(!U){for(let G of d.world.near(H,E))if(H>G.x0-.2&&H<G.x1+.2&&E>G.z0-.2&&E<G.z1+.2&&W<G.h){U=!0;break}}if(U){P=Math.max(.8,O-.4);break}}if(t.camDist=P<t.camDist?je(t.camDist,P,Math.min(1,o*20)):je(t.camDist,P,Math.min(1,o*2.2)),L.copy(S).addScaledVector(pi,-t.camDist),L.y=Math.max(L.y,.4),d.camFromPos&&t.camBlend>0){let O=Qi(0,1,1-t.camBlend/1.1);L.lerpVectors(d.camFromPos,L,O)}let F=d.combat.shakeAmt;F>.01&&(L.x+=he(-F,F)*.15,L.y+=he(-F,F)*.15,L.z+=he(-F,F)*.15),e.position.copy(L),e.lookAt(S.x+pi.x*10*0,S.y,S.z),g||e.lookAt(S.x+pi.x*20,S.y+pi.y*20,S.z+pi.z*20),e.fov=je(e.fov,C,Math.min(1,o*6)),e.updateProjectionMatrix(),d.camYaw=t.camYaw}return t.update=(o,y)=>{let x=d.input;x.pollKeys(),x.pollPad();let g=d.player;x.cam&&(x.cam=!1,t.camMode=1-t.camMode,t.camMode===0&&(g.h.root.visible=!g.vehicle)),x.slow&&(x.slow=!1,t.toggleSlow()),x.ability&&(x.ability=!1,t.useAbility()),d.slowT>0?(d.slowEnergy-=y*14,d.slowEnergy<=0&&(d.slowEnergy=0,t.toggleSlow(!0))):d.slowEnergy=Math.min(100,d.slowEnergy+y*5),g.abilityCd=Math.max(0,g.abilityCd-o),d.hackT=Math.max(0,(d.hackT||0)-o);for(let M of d.heroes)M===g?M.vehicle?h(M,o):u(M,o):M.vehicle||p(M,o);let v=g.vehicle,b=d.U.uNight.value;if(t.spotCar&&v===t.spotCar&&(b>.15||d.sky.w.dark>.5)){t.spot.intensity=je(t.spot.intensity,180,.2);let M={x:Math.sin(v.heading),z:Math.cos(v.heading)};t.spot.position.set(v.x+M.x*1.5,v.y+.9,v.z+M.z*1.5),t.spot.target.position.set(v.x+M.x*25,0,v.z+M.z*25)}else t.spot.intensity=je(t.spot.intensity,0,.3);d.districtNow=d.districtFn(g.x,g.z),d.lastStepPlayer=g},t.updateCam=o=>m(o),t.toggleSlow=o=>{let y=d.player;if(d.slowT>0||o){d.slowT=0,d.timeScale=1,d.audio&&d.audio.slowmo(!1);return}if(y.id==="karim"){if(!y.vehicle){d.ui.toast("Karim: slow-mo works while driving",1.8);return}}else if(y.id==="dante"){if(y.vehicle){d.ui.toast("Dante: slow-mo works on foot",1.8);return}}else{d.ui.toast("Mara: use HACK (G)",1.6);return}if(d.slowEnergy<20){d.ui.toast("Ability recharging",1.2);return}d.slowT=1,d.timeScale=.35,d.audio&&d.audio.slowmo(!0)},t.useAbility=()=>{let o=d.player;if(o.id!=="mara"){t.toggleSlow();return}if(o.abilityCd>0){d.ui.toast("Hack recharging "+Math.ceil(o.abilityCd)+"s",1.2);return}o.abilityCd=26,d.hackT=14,d.wanted.heat=Math.max(0,d.wanted.heat-40);let y=0;for(let g of d.peds.list)g.alive&&g.kind==="civ"&&Math.hypot(g.x-o.x,g.z-o.z)<28&&g.state!=="dead"&&y++;let x=y*40;o.cash+=x,d.audio&&d.audio.cash(),d.ui.toast("HACK: traffic lights red 14s, cameras wiped"+(y?", phones +$"+x:""),3),d.onHack&&d.onHack(o)},t}function hf(i){let e={list:[],max:30,gangMax:0},t=s=>{for(let a of e.list)if(!a.alive&&a.kind===s)return a;let r=new qs(s,i);return e.list.push(r),r};e.get=t,e.spawnCivAt=(s,r,a={})=>{let l=t("civ");return l.spawn(s,r,he(0,6.28),a),l},e.spawnKind=(s,r,a,l={})=>{let f=t(s);return f.spawn(r,a,he(0,6.28),l),f};let n=0;return e.update=s=>{let r=d.player;if(n-=s,n<=0){n=.25;let a=0,l=0;for(let u of e.list)u.alive&&(u.kind==="civ"?a++:u.kind==="gang"&&!u.mission&&l++);if(a<e.max){let u=Zs(r.x,r.z,35,110);if(u){let c=u.x,h=u.z,p=d.cam&&d.cam.position.distanceTo({x:c,y:1,z:h}),m=e.spawnCivAt(c,h,{beach:u.beach,jogger:Math.random()<.12});m.dir=u.dir,m.heading=u.dir}}if(d.districtNow==="slums"&&l<(d.wanted.stars>0?3:6)){let u=Zs(r.x,r.z,30,80);if(u&&!u.beach){let c=e.spawnKind("gang",u.x,u.z,{state:"walk"});c.dir=u.dir,c.heading=u.dir}}}for(let a of e.list)a.active&&a.update(s)},e}var Bt=i=>document.querySelector(i),It=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.innerHTML=t),n},Js={downtown:"#6c7078",suburb:"#5f8a48",port:"#7a7c80",beach:"#d8c590",hills:"#5a8a40",slums:"#7a6248",lake:"#2f7aa0",desert:"#cfa86a",mountain:"#7a756e",forest:"#2f5c34"};function uf(i,e,t,n){let s=[Mt(i),Mt(e)],r=[Mt(t),Mt(n)],a=[{x:i,z:e},{x:Me(s[0]),z:e}],l={x:Me(s[0]),z:Me(s[1])};a.push(l);let f={x:Me(r[0]),z:Me(s[1])};return a.push(f),a.push({x:Me(r[0]),z:Me(r[1])}),a.push({x:Me(r[0]),z:n}),a.push({x:t,z:n}),a}function df(){let i={toasts:[],floats:[],touch:!1};d.ui=i;let e=Bt("#ui");e.innerHTML=`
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
  <div id="menu"></div>`;let t=Bt("#mm"),n=t.getContext("2d");i.mm=t,i.toast=(v,b=2.2)=>{let M=Bt("#toast");M.textContent=v,M.classList.add("on"),clearTimeout(i._tt),i._tt=setTimeout(()=>M.classList.remove("on"),b*1e3)},i.sub=(v,b,M=3.5)=>{let T=Bt("#sub");T.innerHTML=(v?"<b>"+v+":</b> ":"")+b,T.classList.add("on"),clearTimeout(i._st),i._st=setTimeout(()=>T.classList.remove("on"),M*1e3)},i.banner=(v,b,M=3.2,T="")=>{let w=Bt("#banner");w.className="on "+T,w.innerHTML="<h1>"+v+"</h1><p>"+(b||"")+"</p>",clearTimeout(i._bt),i._bt=setTimeout(()=>w.classList.remove("on"),M*1e3)},i.radioToast=v=>{let b=Bt("#radio"),M=v<0?null:bl[v];b.innerHTML=M?'<b style="color:'+M.col+'">'+M.name+"</b><br><small>"+M.genre+"</small>":"<b>Radio Off</b>",b.classList.add("on"),clearTimeout(i._rt),i._rt=setTimeout(()=>b.classList.remove("on"),2500)},i.hurt=()=>{let v=Bt("#hurt");v.style.opacity=.7,setTimeout(()=>v.style.opacity=0,120)},i.flash=()=>{let v=Bt("#flash");v.style.opacity=1,setTimeout(()=>v.style.opacity=0,90)},i.prompt=v=>{let b=Bt("#prompt");v?(b.textContent=v,b.classList.add("on")):b.classList.remove("on")},i.objective=v=>{let b=Bt("#obj");v?(b.innerHTML=v,b.classList.add("on")):b.classList.remove("on")},i.floatText=(v,b)=>{let M=It("div","ft",v);Bt("#floats").appendChild(M),i.floats.push({e:M,x:b.x,y:b.y,z:b.z,t:1.2})};let s=new X;i.updateFloats=v=>{for(let b=i.floats.length-1;b>=0;b--){let M=i.floats[b];M.t-=v,M.y+=v*1.2,s.set(M.x,M.y,M.z).project(d.cam),s.z>1?M.e.style.display="none":(M.e.style.display="block",M.e.style.left=(s.x*.5+.5)*innerWidth+"px",M.e.style.top=(-s.y*.5+.5)*innerHeight+"px"),M.e.style.opacity=Ue(M.t,0,1),M.t<=0&&(M.e.remove(),i.floats.splice(b,1))}};let r={},a=(v,b,M="textContent")=>{r[v+M]!==b&&(r[v+M]=b,Bt("#"+v)[M]=b)};i.update=v=>{let b=d.player,M=zt[b.cur],T=b.weapons[b.cur]||{mag:0,res:0};Bt("#hpb").style.width=Ue(b.hp,0,100)+"%",Bt("#arb").style.width=Ue(b.armor,0,100)+"%",Bt("#stb").style.width=Ue(b.stamina,0,100)+"%",a("who",b.name.split(" ")[0]);let w=d.sky.hour,_=Math.floor(w),S=Math.floor((w-_)*60),L={clear:"\u2600",cloudy:"\u2601",rain:"\u{1F327}",fog:"\u{1F32B}",storm:"\u26C8"}[d.sky.weatherName];a("clock",(_%12||12)+":"+String(S).padStart(2,"0")+(_<12?" AM":" PM")+" "+(d.sky.night>.5?"\u{1F319}":L)),a("cash","$"+Math.floor(b.cash).toLocaleString());let C=d.wanted.stars,z="";for(let $=0;$<5;$++)z+='<span class="'+($<C?d.wanted.evading&&Math.floor(d.clockT*2)%2?"dim":"on":"")+'">\u2605</span>';a("stars",z,"innerHTML"),a("dname",ih[d.districtNow]||""),a("wicon",M.icon),a("wname",M.name),a("ammo",M.melee?"":M.throw?"x"+(T.mag+T.res):T.mag+" / "+T.res+(b.reload>0?" \u27F3":"")),Bt("#abb").style.width=(b.id==="mara"?100-Math.min(100,b.abilityCd/26*100):d.slowEnergy)+"%",a("abt",b.id==="mara"?"HACK":"SLOW-MO");let B=b.vehicle;a("speed",B?Math.round(Math.abs(B.fwd)*3.6)+" km/h":"");let Z=Bt("#cross"),N=d.combat.assistTarget;Z.style.display=!B&&!M.melee&&d.input&&(d.input.aim||d.input.fire||d.input.touch||!0)&&d.camMode!==9?"block":"none",Z.className=N&&N.hostile?"hostile":N?"assist":"",document.body.classList.toggle("incar",!!B),document.body.classList.toggle("melee",!!M.melee),i.updateFloats(v),(i._mf=(i._mf||0)+1)%3===0&&i.drawMinimap()};let l=.78;i.mmScale=l;let f=150;i.drawMinimap=()=>{let v=d.player,b=d.camYaw||0,M=Math.cos(b),T=Math.sin(b),w=(P,F)=>{let O=P-v.x,H=F-v.z;return[150+(-M*O+T*H)*l*1,150-(T*O+M*H)*l*1]};n.clearRect(0,0,300,300),n.save(),n.beginPath(),n.arc(150,150,148,0,Math.PI*2),n.clip(),n.fillStyle="#16202a",n.fillRect(0,0,300,300);let _=Math.floor((v.x+600)/100),S=Math.floor((v.z+600)/100);for(let P=_-3;P<=_+3;P++)for(let F=S-3;F<=S+3;F++){if(P<0||P>11||F<0||F>11)continue;let O=Me(P),H=Me(P+1),W=Me(F),E=Me(F+1),U=es(P,F),G=[w(O,W),w(H,W),w(H,E),w(O,E)];n.fillStyle=Js[U],n.globalAlpha=.55,n.beginPath(),n.moveTo(G[0][0],G[0][1]);for(let D=1;D<4;D++)n.lineTo(G[D][0],G[D][1]);n.fill(),U==="slums"&&(n.fillStyle="rgba(200,40,40,0.25)",n.fill()),n.globalAlpha=1}n.strokeStyle="#3a3f4c",n.lineCap="butt";for(let P=0;P<13;P++){let F=Me(P),O=yt(P)*2*l;n.lineWidth=O;let H=w(F,v.z-250),W=w(F,v.z+250);n.beginPath(),n.moveTo(H[0],H[1]),n.lineTo(W[0],W[1]),n.stroke(),H=w(v.x-250,F),W=w(v.x+250,F),n.beginPath(),n.moveTo(H[0],H[1]),n.lineTo(W[0],W[1]),n.stroke()}if(d.waypoint){let P=uf(v.x,v.z,d.waypoint.x,d.waypoint.z);n.strokeStyle="#ff4fd8",n.lineWidth=3,n.beginPath(),P.forEach((F,O)=>{let H=w(F.x,F.z);O?n.lineTo(H[0],H[1]):n.moveTo(H[0],H[1])}),n.stroke()}let L=(P,F,O,H=5,W)=>{let E=w(P,F),U=E[0]-150,G=E[1]-150,D=Math.hypot(U,G);D>138&&(U*=138/D,G*=138/D,E=[150+U,150+G],H*=.8),n.fillStyle=O,n.beginPath(),W?n.rect(E[0]-H,E[1]-H,H*2,H*2):n.arc(E[0],E[1],H,0,Math.PI*2),n.fill(),n.strokeStyle="#000",n.lineWidth=1.2,n.stroke()};for(let P of d.world.markers)Math.hypot(P.x-v.x,P.z-v.z)<260&&L(P.x,P.z,"#"+P.poi.mk.toString(16).padStart(6,"0"),4.5,!0);if(d.mission&&d.mission.blips)for(let P of d.mission.blips())L(P.x,P.z,P.col||"#ffe03a",6);if(d.events)for(let P of d.events.blips())L(P.x,P.z,P.col,5.5);for(let P of d.heroes)P!==v&&L(P.x,P.z,P.color,4);d.waypoint&&L(d.waypoint.x,d.waypoint.z,"#ff4fd8",6);let C=Math.floor(d.clockT*4)%2,z=d.wanted;if(z.stars>0){if(z.lastSeen){let P=w(z.lastSeen.x,z.lastSeen.z);n.fillStyle="rgba(255,40,40,0.16)",n.strokeStyle="rgba(255,60,60,0.7)",n.lineWidth=2,n.beginPath(),n.arc(P[0],P[1],z.searchR*l,0,Math.PI*2),n.fill(),n.stroke()}for(let P of z.visionCars){if(!P.alive||P.wreck)continue;let F=w(P.x,P.z),O=Math.atan2(Math.sin(P.heading-b+0),Math.cos(P.heading-b));n.fillStyle="rgba(255,200,60,0.18)",n.beginPath(),n.moveTo(F[0],F[1]);let H=-(P.heading-b)-Math.PI/2;n.arc(F[0],F[1],58*l,H-1.3,H+1.3),n.closePath(),n.fill()}}for(let P of d.cars.list)P.alive&&P.T.police&&!P.wreck&&Math.hypot(P.x-v.x,P.z-v.z)<260&&L(P.x,P.z,C?"#ff3030":"#3070ff",5);for(let P of d.peds.list)P.alive&&(P.kind==="cop"||P.kind==="swat")&&P.state!=="dead"&&Math.hypot(P.x-v.x,P.z-v.z)<200&&L(P.x,P.z,C?"#ff3030":"#3070ff",3.5);n.fillStyle="#fff",n.strokeStyle="#000",n.lineWidth=2;let B=v.heading-b;n.save(),n.translate(150,150),n.rotate(B),n.beginPath(),n.moveTo(0,-9),n.lineTo(7,8),n.lineTo(0,4),n.lineTo(-7,8),n.closePath(),n.fill(),n.stroke(),n.restore(),n.restore(),n.strokeStyle="rgba(255,255,255,0.7)",n.lineWidth=4,n.beginPath(),n.arc(150,150,148,0,Math.PI*2),n.stroke();let Z=[150+Math.sin(-b)*-1*0+-T*0,0];n.fillStyle="#ff5050",n.font="bold 22px sans-serif";let N=w(v.x,v.z-1e3),$=Math.hypot(N[0]-150,N[1]-150);n.fillText("N",150+(N[0]-150)/$*128-7,150+(N[1]-150)/$*128+8)};let u=Bt("#menu");i.closeMenu=()=>{u.className="",u.innerHTML="",d.menuOpen=!1,i.menuName=null},i.openMenu=(v,b,M="")=>{u.className="on "+M,u.innerHTML=b,d.menuOpen=!0,i.menuName=v},i.btn=(v,b,M="")=>{let T=It("button","mb "+M,v);return T.onclick=w=>{d.audio&&d.audio.ui(),b(w)},T},i.panel=(v,b,M,T="")=>{i.openMenu(v,'<div class="panel"><h2>'+b+'</h2><div class="pb"></div></div>',T);let w=u.querySelector(".pb");for(let _ of M)w.appendChild(_);return w},i.startMenu=(v,b,M)=>{let T=[];T.push(It("p","tag","An original open-world crime sandbox. Three heroes. One city.")),T.push(i.btn("NEW GAME",b)),v&&T.push(i.btn("CONTINUE",M)),T.push(i.btn("SETTINGS",()=>i.settings(()=>i.startMenu(v,b,M)))),T.push(i.btn("CONTROLS",()=>i.controls(()=>i.startMenu(v,b,M))));let w=i.panel("start",'<span class="logo">COSTA<em>VERDE</em></span>',T,"start")},i.controls=v=>{let b=It("div","ctl","<b>Keyboard</b> WASD move \xB7 Shift sprint \xB7 Space jump/handbrake \xB7 C crouch \xB7 Q roll \xB7 F enter/exit/interact \xB7 R reload \xB7 LMB fire \xB7 RMB aim \xB7 Tab weapon wheel \xB7 Alt/Z character wheel \xB7 G ability \xB7 X slow-mo \xB7 V camera \xB7 E radio \xB7 H horn \xB7 T phone \xB7 M map \xB7 P pause<br><b>Touch</b> left stick move/steer (up = gas, down = brake) \xB7 right side drag look \xB7 buttons on screen<br><b>Heroes</b> Karim: slow-mo driving \xB7 Dante: slow-mo aiming + tough \xB7 Mara: HACK (lights, cameras, phones)");i.panel("controls","Controls",[b,i.btn("BACK",v)])},i.settings=v=>{let b=d.settings,M=($,P,F,O,H,W)=>{let E=It("label","row","<span>"+$+"</span>"),U=It("input");return U.type="range",U.min=F,U.max=O,U.step=H,U.value=b[P],U.oninput=()=>{b[P]=parseFloat(U.value),d.applySettings()},E.appendChild(U),E},T=It("label","row","<span>Graphics</span>"),w=It("select");w.innerHTML='<option value="0">Low (fast)</option><option value="1">Medium</option><option value="2">High (shadows+bloom)</option>',w.value=b.quality,w.onchange=()=>{b.quality=parseInt(w.value),d.applySettings()},T.appendChild(w);let _=It("label","row","<span>Weather</span>"),S=It("select");S.innerHTML=["auto","clear","cloudy","rain","fog","storm"].map($=>"<option>"+$+"</option>").join(""),S.value=d.sky.forced?d.sky.weatherName:"auto",S.onchange=()=>{S.value==="auto"?(d.sky.forced=!1,d.sky.nextChange=5):d.sky.setWeather(S.value,!0)},_.appendChild(S);let L=It("label","row","<span>Invert Y</span>"),C=It("input");C.type="checkbox",C.checked=b.invertY,C.onchange=()=>{b.invertY=C.checked},L.appendChild(C);let z=It("label","row","<span>Aim assist</span>"),B=It("input");B.type="checkbox",B.checked=b.aimAssist,B.onchange=()=>{b.aimAssist=B.checked},z.appendChild(B);let Z=It("label","row","<span>Touch controls</span>"),N=It("input");N.type="checkbox",N.checked=i.touch,N.onchange=()=>{i.setTouch(N.checked)},Z.appendChild(N),i.panel("settings","Settings",[T,M("Master volume","vol",0,1,.05),M("Music / radio","musicVol",0,1,.05),M("Look sensitivity","sens",.3,2.5,.05),_,L,z,Z,i.btn("BACK",()=>{d.saveSettings(),v()})])},i.pause=()=>{d.paused=!0;let v=[i.btn("RESUME",()=>i.resume()),i.btn("MAP",()=>i.map()),i.btn("PHONE",()=>i.phone()),i.btn("STATS",()=>i.stats()),i.btn("SETTINGS",()=>i.settings(i.pause)),i.btn("SAVE GAME",()=>{d.save(),i.toast("Game saved"),i.resume()}),i.btn("EXPORT / IMPORT SAVE",()=>i.saveIO()),i.btn("QUIT TO MENU",()=>{d.save(),location.reload()})];i.panel("pause","Paused",v)},i.resume=()=>{i.closeMenu(),d.paused=!1},i.stats=()=>{let v=d.player,b=It("div","ctl",Sl.map((M,T)=>{let w=d.heroes[T];return'<b style="color:'+M.color+'">'+M.name+"</b> \u2014 "+M.role+"<br>$"+Math.floor(w.cash)+" \xB7 HP "+Math.round(w.hp)+"<br>Driving "+Math.round(w.skills.driving)+" \xB7 Shooting "+Math.round(w.skills.shooting)+" \xB7 Stamina "+Math.round(w.skills.stamina)+"<br>"}).join("<br>")+"<br><b>Missions completed:</b> "+d.progress.done.length+" \xB7 <b>Packages:</b> "+d.progress.packages.length+"/"+d.packagesTotal+" \xB7 <b>Stunts:</b> "+(d.progress.stunts||0));i.panel("stats","Stats",[b,i.btn("BACK",i.pause)])},i.saveIO=()=>{let v=It("textarea");v.value=localStorage.getItem("cv_save")||"",v.rows=6;let b=[It("p","tag","Copy this text to back up your save. Paste a save and tap Import to restore."),v,i.btn("IMPORT",()=>{try{JSON.parse(v.value),localStorage.setItem("cv_save",v.value),i.toast("Imported. Reloading..."),setTimeout(()=>location.reload(),600)}catch{i.toast("Invalid save")}}),i.btn("BACK",i.pause)];i.panel("saveio","Export / Import",b)},i.map=()=>{d.paused=!0,i.openMenu("map",'<div class="mapw"><canvas id="fm" width="760" height="760"></canvas><div class="mapbar"><span>Tap map to set waypoint</span></div></div>',"map");let v=Bt("#fm"),b=v.getContext("2d"),M=760/1500,T=750,w=750,_=z=>(z+T)*M,S=z=>(z+w)*M,L=()=>{b.fillStyle="#1c6a8a",b.fillRect(0,0,760,760),b.fillStyle=Js.desert,b.fillRect(_(606),S(-606),444*M,S(606)-S(-606)),b.fillStyle=Js.mountain,b.fillRect(0,0,760,S(-606)),b.fillStyle=Js.forest,b.fillRect(_(-690),S(606),1900*M,S(950)-S(606)),b.fillStyle=Js.beach,b.fillRect(_(-690),S(-606),84*M,S(606)-S(-606));for(let B=0;B<12;B++)for(let Z=0;Z<12;Z++)b.fillStyle=Js[es(B,Z)],b.fillRect(_(Me(B)),S(Me(Z)),100*M,100*M);b.strokeStyle="#2a2e38";for(let B=0;B<13;B++)b.lineWidth=yt(B)*2*M,b.beginPath(),b.moveTo(_(Me(B)),S(-600)),b.lineTo(_(Me(B)),S(600)),b.stroke(),b.beginPath(),b.moveTo(_(-600),S(Me(B))),b.lineTo(_(600),S(Me(B))),b.stroke();b.font="bold 13px sans-serif",b.fillStyle="rgba(0,0,0,0.55)",b.textAlign="center";let z=[["downtown",0,0],["hills",500,-300],["slums",500,400],["port",-350,500],["beach",-500,-150],["suburb",-120,-380],["lake",500,-500]];for(let[B,Z,N]of z)b.fillText(ih[B].toUpperCase(),_(Z),S(N));if(d.waypoint){let B=d.player,Z=uf(B.x,B.z,d.waypoint.x,d.waypoint.z);b.strokeStyle="#ff4fd8",b.lineWidth=3,b.beginPath(),Z.forEach((N,$)=>$?b.lineTo(_(N.x),S(N.z)):b.moveTo(_(N.x),S(N.z))),b.stroke()}for(let B of d.world.markers)b.fillStyle="#"+B.poi.mk.toString(16).padStart(6,"0"),b.fillRect(_(B.x)-5,S(B.z)-5,10,10),b.strokeStyle="#000",b.lineWidth=1,b.strokeRect(_(B.x)-5,S(B.z)-5,10,10),b.font="14px sans-serif",b.fillStyle="#000",b.fillText(B.poi.icon,_(B.x),S(B.z)-8);if(d.mission&&d.mission.blips)for(let B of d.mission.blips())b.fillStyle=B.col||"#ffe03a",b.beginPath(),b.arc(_(B.x),S(B.z),7,0,6.3),b.fill(),b.stroke();for(let B of d.heroes)b.fillStyle=B.color,b.beginPath(),b.arc(_(B.x),S(B.z),B===d.player?7:5,0,6.3),b.fill(),b.strokeStyle="#fff",b.lineWidth=2,b.stroke();d.waypoint&&(b.fillStyle="#ff4fd8",b.beginPath(),b.arc(_(d.waypoint.x),S(d.waypoint.z),7,0,6.3),b.fill())};L(),v.onpointerdown=z=>{let B=v.getBoundingClientRect(),Z=(z.clientX-B.left)/B.width*760/M-T,N=(z.clientY-B.top)/B.height*760/M-w;d.waypoint={x:Z,z:N},i.toast("Waypoint set",1.4),L()};let C=Bt(".mapbar");C.appendChild(i.btn("CLEAR WAYPOINT",()=>{d.waypoint=null,L()})),C.appendChild(i.btn("CLOSE",()=>{i.closeMenu(),d.paused=!1}))},i.shop=(v,b,M)=>{d.paused=!1,d.shopOpen=!0;let T=M(),w=[];b&&w.push(It("p","tag",b));let _=()=>{i.shop(v,b,M)};for(let S of T){let L=i.btn(S.label+(S.price!==void 0?"  \u2014  $"+S.price:""),()=>{S.action()!==!1&&_()},S.disabled?"dis":"");S.desc&&(L.innerHTML+="<small>"+S.desc+"</small>"),S.disabled&&(L.disabled=!0),w.push(L)}w.push(It("p","cashline","Cash: $"+Math.floor(d.player.cash))),w.push(i.btn("LEAVE",()=>{i.closeMenu(),d.shopOpen=!1})),i.panel("shop",v,w,"shop")},i.charWheel=()=>{if(d.menuOpen)return;d.timeScale=.12;let v=Sl.map((b,M)=>{let T=d.heroes[M];return i.btn('<span class="dot" style="background:'+b.color+'"></span>'+b.name+"<small>"+b.role+" \xB7 "+Math.round(T.hp)+"hp \xB7 $"+Math.floor(T.cash)+"</small>",()=>{i.closeMenu(),d.timeScale=1,d.switchTo(M)},T===d.player?"cur":"")});v.push(i.btn("CANCEL",()=>{i.closeMenu(),d.timeScale=d.slowT>0?.35:1})),i.panel("cwheel","Switch Character",v,"wheel")},i.weaponWheel=()=>{if(d.menuOpen)return;d.timeScale=.12;let v=d.player,b=[];for(let M of Ys){let T=zt[M],w=v.weapons[M];!w||T.locked&&!d.unlock.rpg&&M==="rpg"||b.push(i.btn(T.icon+" "+T.name+(T.melee?"":"<small>"+w.mag+" / "+w.res+"</small>"),()=>{i.closeMenu(),d.timeScale=d.slowT>0?.35:1,d.setWeapon(v,M)},v.cur===M?"cur":""))}b.push(i.btn("CANCEL",()=>{i.closeMenu(),d.timeScale=d.slowT>0?.35:1})),i.panel("wwheel","Weapons",b,"wheel grid")};let c=Bt("#touch"),h=()=>d.input;i.setTouch=v=>{i.touch=v,d.input.touch=v,c.style.display=v?"block":"none",document.body.classList.toggle("touchmode",v)};let p={fire:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r="1.5" fill="#fff"/></svg>',aim:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/></svg>',jump:'<svg viewBox="0 0 24 24"><path d="M5 14l7-7 7 7M5 20l7-7 7 7"/></svg>',act:'<svg viewBox="0 0 24 24"><path d="M3 15l2-6a2 2 0 012-1h10a2 2 0 012 1l2 6v4h-3v-2H6v2H3z"/><circle cx="7.5" cy="14" r="1" fill="#fff"/><circle cx="16.5" cy="14" r="1" fill="#fff"/></svg>',reload:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 11-3-6.2"/><path d="M20 3v5h-5"/></svg>',wpn:'<svg viewBox="0 0 24 24"><path d="M3 10h13l2-2h3v4h-4l-1 3h-4l-1 4H8l1-4H5a2 2 0 01-2-2z"/></svg>',sw:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14c3 0 5 2 5 5"/></svg>',spr:'<svg viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 8-12h-6z"/></svg>',roll:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0114-5"/><path d="M18 2v5h-5"/><path d="M20 12a8 8 0 01-14 5"/><path d="M6 22v-5h5"/></svg>',abil:'<svg viewBox="0 0 24 24"><path d="M12 2l2.6 6.5L21 9l-5 4.5L17.5 21 12 17.3 6.5 21 8 13.5 3 9l6.4-.5z"/></svg>',hb:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 7v6"/><circle cx="12" cy="16.5" r="1" fill="#fff"/></svg>',horn:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 4V5L7 9z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/></svg>',rad:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8l10-5"/><circle cx="16" cy="14" r="2.5"/><path d="M6 12h4M6 15h4"/></svg>',cam:'<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',ph:'<svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 19h2"/></svg>',pausebtn:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',mapb:'<svg viewBox="0 0 24 24"><path d="M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>'},m=[["fire","FIRE","fire"],["aim","AIM","aim"],["jump","JUMP","jump"],["act","F","act"],["reload","R","reload"],["wpn","\u21C4","wpn"],["sw","\u263A","sw"],["spr","\u26A1","spr"],["roll","\u21BB","roll"],["abil","X","abil"],["hb","HB","hb"],["horn","\u266A","horn"],["rad","\u{1F4FB}","rad"],["cam","\u{1F441}","cam"],["ph","\u{1F4F1}","ph"],["pause","II","pausebtn"],["mapb","\u{1F5FA}","mapb"]];for(let v of m){let b=It("div","tb "+v[2],p[v[2]]||p[v[0]]||v[1]),M={fire:"FIRE",aim:"AIM",jump:"JUMP"}[v[0]];M&&(b.innerHTML+="<em>"+M+"</em>"),b.dataset.k=v[0],c.appendChild(b)}let o=It("div","joy","<i></i>");c.appendChild(o),o.classList.add("rest"),o.style.display="block";let y={joyId:null,joyO:null,lookId:null,lookLast:null},x={fire:v=>{h().fire=v,v&&(h().firePressed=!0)},aim:v=>{v&&(h().aim=!h().aim)},jump:v=>{h().jumpT=v,v&&(h().jump=!0)},act:v=>{v&&(h().interact=!0)},reload:v=>{v&&(h().reload=!0)},wpn:v=>{v&&i.weaponWheel()},sw:v=>{v&&i.charWheel()},spr:v=>{v&&(h().sprintT=!h().sprintT)},roll:v=>{v&&(h().roll=!0)},abil:v=>{v&&(h().ability=!0)},hb:v=>{h().hbT=v},horn:v=>{h().hornT=v},rad:v=>{v&&(h().radio=!0)},cam:v=>{v&&(h().cam=!0)},ph:v=>{v&&i.phone()},pause:v=>{v&&(h().pause=!0)},mapb:v=>{v&&i.map()}};c.addEventListener("pointerdown",v=>{if(v.preventDefault(),d.menuOpen)return;h().touchActive=!0;let b=v.target.closest&&v.target.closest(".tb")||v.target,M=b.dataset&&b.dataset.k;if(M){x[M](!0),b.classList.add("dn"),b.setPointerCapture&&b.setPointerCapture(v.pointerId),b._pid=v.pointerId;return}v.clientX<innerWidth*.45&&y.joyId===null?(y.joyId=v.pointerId,y.joyO={x:v.clientX,y:v.clientY},o.classList.remove("rest"),o.style.left=v.clientX-60+"px",o.style.top=v.clientY-60+"px",o.firstChild.style.transform="translate(0,0)",c.setPointerCapture(v.pointerId)):y.lookId===null&&(y.lookId=v.pointerId,y.lookLast={x:v.clientX,y:v.clientY},c.setPointerCapture(v.pointerId))}),c.addEventListener("pointermove",v=>{if(v.pointerId===y.joyId){let b=v.clientX-y.joyO.x,M=v.clientY-y.joyO.y,T=Math.hypot(b,M),w=55;T>w&&(b*=w/T,M*=w/T),o.firstChild.style.transform="translate("+b+"px,"+M+"px)";let _=b/w,S=-M/w,L=Math.hypot(_,S);L<.15&&(_=S=0),h().moveX=_,h().moveY=S,!d.player.vehicle&&L>.96&&!h().sprintLock?h().sprintT=!0:!d.player.vehicle&&L<.8&&(h().sprintT=!1)}else v.pointerId===y.lookId&&(h().lookX+=(v.clientX-y.lookLast.x)*1.5,h().lookY+=(v.clientY-y.lookLast.y)*1.5,y.lookLast={x:v.clientX,y:v.clientY})});let g=v=>{let b=v.target.closest&&v.target.closest(".tb")||v.target,M=b.dataset&&b.dataset.k;M&&(x[M](!1),b.classList.remove("dn")),v.pointerId===y.joyId&&(y.joyId=null,o.classList.add("rest"),o.style.left="",o.style.top="",o.firstChild.style.transform="translate(0,0)",h().moveX=0,h().moveY=0,h().sprintT=!1,h().touchActive=y.lookId!==null),v.pointerId===y.lookId&&(y.lookId=null)};return c.addEventListener("pointerup",g),c.addEventListener("pointercancel",g),c.addEventListener("touchmove",v=>v.preventDefault(),{passive:!1}),i.setTouch(!1),i}var Rn=i=>{let e=ei.find(t=>t.id===i);return{...ts(e),poi:e}};function ff(i){let e={ev:null,cool:50,blipList:[]};d.events=e;let t=new jt(1,1,60,20,1,!0),n=(E,U,G,D=4)=>{let I=new ze(t,new pt({color:G,transparent:!0,opacity:.3,side:dn,depthWrite:!1,blending:Tn}));return I.scale.set(D,1,D),I.position.set(E,30,U),i.add(I),I},s=E=>{E&&i.remove(E)},r=()=>d.player,a=(E,U,G)=>Math.hypot(E.x-U,E.z-G),l=()=>d.ui,f=(E,U)=>{for(let G=0;G<20;G++){let D=he(0,6.28),I=he(E,U),V=r().x+Math.sin(D)*I,j=r().z+Math.cos(D)*I;if(!(Math.abs(V)>560||Math.abs(j)>560))return{x:V,z:j}}return{x:0,z:0}},u=(E,U,G)=>{E.cash+=U,d.audio.cash(),l().toast((G||"Reward")+"  +$"+U,2.6)},c=()=>!!r().vehicle,h=[{id:"getaway",title:"Getaway Driver",hero:"karim",start:Rn("garage"),dx:-8,dz:2,desc:"Steal a marked sports car and bring it to the garage."},{id:"bank",title:"Bank Job",hero:"mara",start:Rn("apartment"),dx:8,dz:3,desc:"Plan and pull off the bank heist.",req:"getaway"},{id:"armored",title:"Armored Run",hero:"dante",start:Rn("gun"),dx:8,dz:3,desc:"Wreck the armored truck and take the cash.",req:"bank"}];d.progress={done:[],packages:[],stunts:0,garageCar:null,props:[],stocks:{},stockPos:0,play:0};for(let E of h)E.x=E.start.x+E.dx,E.z=E.start.z+E.dz,E.ring=n(E.x,E.z,(E.id==="getaway"||E.id==="bank",16769082),2.6);let p=E=>!d.progress.done.includes(E.id)&&(!E.req||d.progress.done.includes(E.req));e.refreshRings=()=>{for(let E of h)E.ring.visible=p(E)&&!d.mission};let m=(E,U,G)=>{let D=d.mission;if(D){for(let I of D.rings||[])s(I);for(let I of D.cars||[])I.missionCar=!1;d.mission=null,l().objective(null),l().banner(E?"MISSION PASSED":"MISSION FAILED",(U||D.def.title)+(G?"<br>"+G:""),4,E?"pass":"fail"),E?(d.progress.done.push(D.def.id),d.audio.win&&d.audio.win(),d.save&&d.save()):d.audio.fail&&d.audio.fail(),d.noCrime=!1,e.refreshRings(),e.cool=40}},o=(E,U,G,D,I)=>{d.cutscene={p0:new X(...E),p1:new X(...U),l0:new X(...G),l1:new X(...D),dur:I,t:0},setTimeout(()=>{d.cutscene=null},I*1e3/Math.max(.2,d.timeScale))},y=(E,U)=>{let G=0,D=()=>{if(G>=E.length){U&&U();return}let I=E[G++];l().sub(I[0],I[1],3.2),setTimeout(D,3300)};D()},x=E=>{if((d.mission||e.ev)&&(e.ev&&w(!1,!0),d.mission))return;if(r().id!==E.hero){let G=d.heroes.findIndex(D=>D.id===E.hero);l().toast("Switch to "+d.heroes[G].name+" for this mission (Z / Alt)",3);return}let U=d.mission={def:E,stage:0,t:0,rings:[],cars:[],blips:()=>[],update:()=>{}};e.refreshRings();for(let G of h)G.ring.visible=!1;d.audio.ui(),{getaway:g,bank:v,armored:b}[E.id](U)};function g(E){let U=Rn("garage"),G=r().x,D=r().z;d.busy=!0;let I=()=>{d.busy=!1,d.cutscene=null},V=Me(5)+7*1.6,j=Me(4)+30,Y=d.cars.spawn("sports",V,j,Math.PI/2,"parked",16764928);Y.missionCar=!0,E.cars.push(Y);let ie=n(V,j,16769082,3);E.rings.push(ie),o([G+10,8,D+10],[V+14,10,j+14],[G,1,D],[V,1,j],5.5),y([["Vince","Karim. I need a favour. Gold Vortex sports car, parked downtown."],["Vince","Rich guy doesn't deserve it. Bring it to my garage. Don't scratch it."],["Karim","Sure. Let me see if I can find your gold car..."]],I),E.blips=()=>E.stage===0?[{x:V,z:j,col:"#ffe03a"}]:[{x:U.x,z:U.z,col:"#ffe03a"}];let ce=n(U.x,U.z+0,16769082,6);ce.visible=!1,E.rings.push(ce),l().objective("Steal the <b>gold sports car</b> downtown"),E.update=de=>{if(E.t+=de,d.busy)return;let xe=r().vehicle;E.stage===0?xe===Y?(E.stage=1,ie.visible=!1,ce.visible=!0,d.wanted.addHeat(70),l().objective("Deliver the car to the <b>Modshop Garage</b>"),l().sub("Vince","Cops are on you? Good, lose them first, then come here!",3)):Y.alive||m(!1,"","The car was destroyed"):!Y.alive||Y.wreck?m(!1,"","The car was destroyed"):xe===Y&&a(Y,U.x,U.z)<8&&Math.abs(Y.fwd)<4&&(d.wanted.stars>0?l().prompt("Lose the cops first!"):(r().cash+=0,u(r(),2500,"Vince pays"),m(!0,"","$2500 earned")))}}function v(E){let U=Rn("bank"),G=Rn("apartment"),D=r().x,I=r().z;d.busy=!0,o([D-10,9,I+8],[U.x+30,14,U.z+25],[D,1,I],[U.x,6,U.z],6),y([["Mara","Vince gave us the vault schedule. Costa Bank, Friday night. Loud or quiet?"]],()=>{d.busy=!1,d.cutscene=null;let Ae=[d.ui.btn("<b>QUIET</b><small>Hack the vault, small take $4,500, 1-star heat</small>",()=>{d.ui.closeMenu(),xe(!1)}),d.ui.btn("<b>LOUD</b><small>Blast in, big take $11,000, 4-star heat, crew cut 20%</small>",()=>{d.ui.closeMenu(),xe(!0)})];d.ui.panel("plan","HEIST PLAN: Costa Bank",[...Ae])});let V=n(U.x,U.z+4,16769082,4);E.rings.push(V),V.visible=!1;let j=n(G.x,G.z+2,4891647,6);j.visible=!1,E.rings.push(j);let Y=!1,ie=0,ce=0,de=null,xe=Ae=>{Y=Ae,E.stage=0,V.visible=!0,l().objective("Go to the <b>Costa Bank</b> vault entrance"),d.noCrime=!1};E.stage=-1,E.blips=()=>E.stage===0||E.stage===1?[{x:U.x,z:U.z+4,col:"#ffe03a"}]:E.stage===2?[{x:G.x,z:G.z,col:"#4aa3ff"}]:[],E.update=Ae=>{if(E.stage<0||d.busy)return;let ne=r();if(E.stage===0)a(ne,U.x,U.z+4)<5?(l().prompt("Hold position: "+(ne.id==="mara"?"hacking vault ":"only Mara can hack the vault! Switch with Z")+Math.floor(ie*100)+"%"),ne.id==="mara"&&(ie+=Ae/(Y?6:9),Math.random()<Ae*3&&d.audio.ui()),ie>=1&&(E.stage=1,V.visible=!1,l().prompt(null),d.audio.cash(),l().toast("Vault open!",2),Y?(d.wanted.addHeat(300),d.alarm(ne.x,ne.z,200,"explosion"),d.fx.explosion(U.x,U.z+6,1,!0)):d.wanted.addHeat(30),l().objective("Grab the <b>cash</b> and <b>escape to the Safehouse</b>"),E.stage=2,j.visible=!0,l().sub("Mara","Got it! Go go go!",2.5))):l().prompt(null);else if(E.stage===2)if(a(ne,G.x,G.z)<8&&d.wanted.stars===0){let pe=Y?Math.floor(8800):4500;for(let me of d.heroes)me.id==="mara"&&(me.cash+=pe);u(ne,0),l().toast("Mara pays herself +$"+pe,3),m(!0,"","Take: $"+pe)}else a(ne,G.x,G.z)<8&&l().prompt("Lose the cops first!");d.player.dead&&m(!1,"","You were taken down")}}function b(E){let U=Rn("port")||Rn("gas"),G=Rn("gas"),D=r().x,I=r().z;d.busy=!0;let V=Me(8)+0,j=Me(10)+0;o([D+8,7,I+8],[D-12,5,I-6],[D,1,I],[D,1.4,I],4),y([["Ruiz","Armored truck on the Harbor loop. Hit it hard. No one gets hurt on purpose."],["Dante","Always the polite jobs, Ruiz."]],()=>{d.busy=!1,d.cutscene=null});let Y=d.cars.spawnTrafficAt(8,9,1,0,"armored");Y.missionCar=!0,E.cars.push(Y);let ie=[];E.blips=()=>E.stage===0?[{x:Y.x,z:Y.z,col:"#ff4040"}]:ie.map(ce=>({x:ce.x,z:ce.z,col:"#40ff60"})),l().objective("Destroy the <b>armored truck</b> (marked red)"),E.update=ce=>{if(!d.busy){if(E.t+=ce,E.stage===0)if(Y.wreck||Y.hp<=0){E.stage=1,l().objective("Collect the <b>cash</b>");for(let de=0;de<5;de++){let xe=de*1.26,Ae=new ht(.5,.25,.35),ne=new ze(Ae,new pt({color:4251744}));ne.position.set(Y.x+Math.sin(xe)*4,.5,Y.z+Math.cos(xe)*4),i.add(ne),ie.push({x:ne.position.x,z:ne.position.z,mesh:ne})}d.wanted.addHeat(90)}else a(Y,r().x,r().z)>420&&m(!1,"","You lost the truck");else{for(let de of ie)!de.got&&a(de,r().x,r().z)<2.6&&(de.got=!0,i.remove(de.mesh),u(r(),900,"Cash")),de.mesh.rotation.y+=ce*3,de.mesh.position.y=.6+Math.sin(d.clockT*4)*.12;ie.every(de=>de.got)&&(d.unlock.rpg=!0,d.heroes.forEach(de=>{de.weapons.rpg={mag:1,res:4}}),l().toast("RPG unlocked!",3),m(!0,"","RPG unlocked + $4500"))}d.player.dead&&m(!1,"","You were taken down")}}}e.onHeroDown=()=>{d.mission&&m(!1,"","You were taken down"),e.ev&&w(!1,!0)};let M=[],T=0,w=(E,U,G)=>{let D=e.ev;if(D){for(let I of D.rings||[])s(I);e.ev=null,l().objective(null),U||l().toast((E?"Event complete: ":"Event over: ")+(G||D.name),3),e.cool=he(45,90)}},_=E=>{let U=r(),G={type:E,name:"",t:0,rings:[],blips:[]};if(e.ev=G,d.audio.ui(),E==="chase"){G.name="Hot pursuit";let D=Ue(Mt(U.x)+xt([-1,1]),0,12),I=Mt(U.z),V=D<Mt(U.x)?[1,0]:[-1,0],j=d.cars.spawnTrafficAt(Ue(D,0,12),I,V[0]<0?-1:1,0,"sports");j.tr.vt=34,j.tr.v=30,j.missionCar=!0,G.car=j;for(let Y=0;Y<2;Y++){let ie=d.cars.spawnTrafficAt(Ue(D,0,12),I,V[0]<0?-1:1,0,"police");ie.tr.s=Math.max(0,j.tr.s-25-Y*22),ie.tr.vt=33,ie.updateTrafficPos&&ie.updateTrafficPos(),G.cops=(G.cops||[]).concat(ie)}l().objective("Police chase! Stop the <b>fleeing car</b> (ram or shoot it)"),l().sub("Radio","All units: pursuit in progress, suspect in gold sedan... er, a fast one!",3.5),G.update=Y=>{G.blips=[{x:j.x,z:j.z,col:"#ff4040"}],j.wreck||j.hp<j.T.hp*.35?(u(U,600,"Helped the police"),w(!0,!0,"Suspect stopped")):(a(j,U.x,U.z)>380||G.t>150)&&w(!1)}}else if(E==="robbery"){G.name="Robbery in progress";let D=Zs(U.x,U.z,40,70)||{x:U.x+40,z:U.z},I=d.peds.spawnCivAt(D.x,D.z);I.state="flee",I.t=40,I.dir=he(0,6.28);let V=d.peds.spawnKind("gang",D.x+2,D.z+2,{state:"walk"});V.mission=!0,V.hp=70,V.state="chase",G.rob=V,G.vic=I,l().objective("Stop the <b>robber</b> (marked)"),l().sub("Woman","Help! He took my bag!",3),G.update=j=>{V.alive&&V.state!=="dead"?G.blips=[{x:V.x,z:V.z,col:"#ff4040"}]:(G.blips=[],u(U,350,"Bag returned"),d.audio.voice&&d.audio.voice("thanks",I.x,I.z),w(!0,!0,"Robber stopped")),(G.t>120||a(V,U.x,U.z)>260)&&w(!1)}}else if(E==="race"){G.name="Street race";let D=f(60,110),I=Mt(D.x),V=Me(I)+yt(I)-2,j=D.z;G.cps=[];let Y=Me(I),ie=j;for(let ce=0;ce<4;ce++)ce%2===0?Y+=xt([-1,1])*100:ie+=xt([-1,1])*100,Y=Ue(Y,-600,600),ie=Ue(ie,-600,600),G.cps.push({x:Y,z:ie});G.idx=0,G.ring=n(G.cps[0].x,G.cps[0].z,4259839,7),G.rings.push(G.ring),G.limit=70,l().sub("Racer","Hey! Think you can beat my times? Checkpoints. Go!",3);for(let ce=0;ce<2;ce++){let de=d.cars.spawnTrafficAt(Ue(I,0,12),Mt(j),1,0,xt(["sports","muscle"]));de.tr.vt=26+ce*4,de.tr.v=20}G.update=ce=>{let de=G.cps[G.idx];G.blips=[{x:de.x,z:de.z,col:"#40ffff"}],l().objective("Street race: checkpoint "+(G.idx+1)+"/4 \xB7 <b>"+Math.max(0,Math.ceil(G.limit-G.t))+"s</b>"),G.ring.position.set(de.x,30,de.z),a(U,de.x,de.z)<10&&c()?(G.idx++,d.audio.coin&&d.audio.coin(),G.idx>=4&&(u(U,1200+Math.floor((G.limit-G.t)*15),"Race won"),w(!0,!0,"Race complete"))):G.t>G.limit&&w(!1)}}else if(E==="help"){G.name="Stranger needs help";let D=Zs(U.x,U.z,25,45)||{x:U.x+25,z:U.z},I=d.peds.spawnCivAt(D.x,D.z);I.state="idle",I.t=999,I.fixed=!0,G.vic=I;let V=f(160,300);G.dest=V,G.rings.push(n(D.x,D.z,7381247,2)),G.stage=0,l().objective("A stranger is waving. Drive up in a car and stop next to them."),l().sub("Stranger","Hey! Please, I'm late for an interview!",3),G.update=j=>{G.stage===0?(G.blips=[{x:I.x,z:I.z,col:"#70a0ff"}],I.state="idle",I.t=999,c()&&a(I,U.x,U.z)<7&&Math.abs(U.vehicle.fwd)<3?(G.stage=1,G.t=0,I.despawn(),G.rings[0].position.set(V.x,30,V.z),G.limit=95,l().sub("Stranger","Thanks! Take me to the marker, quick!",3),d.waypoint={x:V.x,z:V.z}):G.t>90&&w(!1)):(G.blips=[{x:V.x,z:V.z,col:"#70a0ff"}],l().objective("Drop the stranger at the marker \xB7 <b>"+Math.max(0,Math.ceil(G.limit-G.t))+"s</b>"),a(U,V.x,V.z)<9&&c()?(u(U,500+Math.floor(Math.max(0,G.limit-G.t)*8),"Tip"),d.waypoint=null,w(!0,!0,"Delivered")):(G.t>G.limit||!c()&&G.t>5)&&(d.waypoint=null,w(!1)))}}e.ev=G};e.blips=()=>e.ev?e.ev.blips:[],e.forceEvent=E=>{e.ev&&w(!1,!0),_(E)};let S=[[6,3,0],[9,6,Math.PI],[3,9,0],[6,9,Math.PI],[7,2,0],[2,3,Math.PI],[8,6,0],[4,6,Math.PI]],L=[];for(let E of S){let U=Me(E[0]),G=Me(E[1])+(E[2]?-30:30),D=Me(E[1])+(E[2]?-34:34)*1;tf(i,U,G,E[2],16,9,3.6),L.push({x:U,z:G})}let C=0,z=0;d.onStunt=(E,U,G,D)=>{let I=Math.floor(U*4+Math.floor(G)*250+E*30);C++,z=9;let V=Math.min(C,5),j=I*V;d.progress.stunts++,u(r(),j,"STUNT JUMP  "+Math.round(U)+"m"+(G>=1?" \xB7 "+Math.floor(G)+" flip":"")+(V>1?" \xB7 x"+V:"")),l().banner("STUNT JUMP",Math.round(U)+" m \xB7 "+Math.floor(E*10)/10+"s air"+(V>1?" \xB7 COMBO x"+V:""),2.2,"stunt"),d.slowmoPulse(.5,.35)};let B=[];{let E=7,U=()=>(E=E*16807%2147483647,E/2147483647);for(let G=0;G<24;G++){let D=Math.floor(U()*12),I=Math.floor(U()*12);B.push({x:Me(D)+50+U()*0,z:Me(I)+(U()<.5?yt(I)+2:-yt(I)-2)})}}d.packagesTotal=B.length;let Z=new Un(new Gr(.5),new pt({color:4259792}),B.length);i.add(Z);let N=new ft,$=new Sn,P=new X,F=new X,O={gun:()=>d.ui.shop("Bullseye Arms",'"Buy something or get out." Prices per weapon / ammo.',()=>{let E=r(),U=[];for(let G of["pistol","smg","shotgun","rifle","sniper","grenade"]){let D=zt[G];if(!D)continue;let I=E.weapons[G];I?U.push({label:D.icon+" Ammo: "+D.name,price:D.ammoPrice||50,disabled:E.cash<(D.ammoPrice||50),action:()=>{E.cash-=D.ammoPrice||50,I.res+=(D.mag||1)*3,d.audio.cash()}}):U.push({label:D.icon+" "+D.name,price:D.price,disabled:E.cash<D.price,action:()=>{E.cash-=D.price,E.weapons[G]={mag:D.mag||1,res:(D.mag||1)*4},d.audio.cash()}})}return U.push({label:"\u{1F6E1} Body armor",price:400,disabled:E.cash<400||E.armor>=100,action:()=>{E.cash-=400,E.armor=100,d.audio.cash()}}),U}),store:()=>d.ui.shop("QuickMart","Snacks, first aid, spray cans.",()=>{let E=r();return[{label:"\u{1F354} Burger (+30 HP)",price:12,disabled:E.cash<12||E.hp>=100,action:()=>{E.cash-=12,E.hp=Math.min(100,E.hp+30),d.audio.cash()}},{label:"\u{1F48A} Medkit (full HP)",price:80,disabled:E.cash<80||E.hp>=100,action:()=>{E.cash-=80,E.hp=100,d.audio.cash()}},{label:"\u{1F964} Energy drink (stamina)",price:6,action:()=>{E.cash-=6,E.stamina=100,d.audio.cash()}}]}),clothes:()=>d.ui.shop("Threadz","Change your shirt colour.",()=>{let E=r();return["Default","Red","Blue","Yellow","Teal","White","Black","Pink"].map((U,G)=>({label:"\u{1F455} "+U,price:G?40:0,disabled:E.cash<(G?40:0),action:()=>{E.cash-=G?40:0,d.applyOutfit(E,G),d.audio.cash()}}))}),garage:()=>d.ui.shop("Modshop Garage","Paint and upgrade your current car. Garage car is saved.",()=>{let E=r(),U=E.vehicle;if(!U)return[{label:"Drive a car in first",action:()=>!1,disabled:!0}];let D=[["Candy red",12589080],["Ocean blue",1597640],["Sunburst",15773728],["Midnight",1052696],["Pearl white",15790320],["Lime",5820464],["Hot pink",16732064],["Teal",2142368]].map(I=>({label:"\u{1F3A8} "+I[0],price:150,disabled:E.cash<150,action:()=>{E.cash-=150,U.setColor(I[1]),d.audio.cash()}}));return D.push({label:"\u2699 Engine upgrade Lv"+(U.upg.engine||0),price:600*(1+(U.upg.engine||0)),disabled:(U.upg.engine||0)>=3||E.cash<600*(1+(U.upg.engine||0)),action:()=>{E.cash-=600*(1+(U.upg.engine||0)),U.upg.engine=(U.upg.engine||0)+1,d.audio.cash()}}),D.push({label:"\u{1F6E1} Armor upgrade Lv"+(U.upg.armor||0),price:500*(1+(U.upg.armor||0)),disabled:(U.upg.armor||0)>=3||E.cash<500*(1+(U.upg.armor||0)),action:()=>{E.cash-=500*(1+(U.upg.armor||0)),U.upg.armor=(U.upg.armor||0)+1,U.hp=U.T.hp,d.audio.cash()}}),D.push({label:"\u{1F4BE} Save as my garage car",price:0,action:()=>(d.progress.garageCar={type:U.type,color:U.color,upg:{...U.upg}},d.ui.toast("Garage car saved"),!0)}),D}),spray:()=>d.ui.shop("Spray & Go","Fresh paint. Cops lose your car.",()=>{let E=r(),U=E.vehicle,G=250*Math.max(1,d.wanted.stars);return[{label:"\u{1F3A8} Respray and clear wanted level",price:G,disabled:!U||E.cash<G||d.wanted.stars===0||d.wanted.seen,action:()=>{E.cash-=G,d.wanted.clear(),U.setColor(xt(U.T.cols)),d.audio.cash(),d.ui.toast("Wanted level cleared")}}]}),apartment:()=>d.ui.shop("Safehouse","Rest to restore health and skip the night. Save your game.",()=>{let E=r();return[{label:"\u{1F4BE} Save game",price:0,action:()=>{d.save(),d.ui.toast("Saved")}},{label:"\u{1F6CF} Sleep until morning",price:0,action:()=>{d.sky.hour=7.5,E.hp=100,d.ui.toast("Good morning"),d.save()}},{label:"\u{1F501} Skip to evening",price:0,action:()=>{d.sky.hour=18}}]})};e.onInteract=E=>{if(!(E!==r()||E.vehicle)){for(let U of d.world.markers)if(a(E,U.x,U.z)<6){let G=U.poi.id;if(O[G]){O[G]();return}if(G==="race"){!e.ev&&!d.mission?_("race"):d.ui.toast("Busy right now");return}if(G==="hospital"||G==="police"||G==="bank"||G==="gas"){d.ui.toast(U.poi.name);return}}for(let U of h)if(p(U)&&!d.mission&&a(E,U.x,U.z)<4.5){x(U);return}}},d.onInteract=e.onInteract,d.ui.phone=()=>{if(d.menuOpen)return;d.paused=!0;let E=()=>{let Y=[["\u{1F4CD} GPS",U],["\u{1F697} Call my car",G],["\u{1F933} Selfie",D],["\u{1F4C8} Stocks",V],["\u{1F3E0} Properties",j],["\u{1F4DE} Call Vince",I],["\u2716 Close",()=>{d.ui.closeMenu(),d.paused=!1}]];d.ui.panel("phone","\u{1F4F1} CostaOS",Y.map(ie=>d.ui.btn(ie[0],ie[1])),"phone")},U=()=>d.ui.panel("gps","GPS",[...ei.map(Y=>d.ui.btn(Y.icon+" "+Y.name,()=>{let ie=ts(Y);d.waypoint={x:ie.x,z:ie.z},d.ui.toast("Waypoint set: "+Y.name),E()})),d.ui.btn("Clear waypoint",()=>{d.waypoint=null,E()}),d.ui.btn("BACK",E)],"phone"),G=()=>{let Y=d.progress.garageCar;if(!Y){d.ui.toast("Save a car at the garage first");return}let ie=r(),ce=d.cars.spawn(Y.type,ie.x+Math.sin(d.camYaw+Math.PI)*-12,ie.z+Math.cos(d.camYaw+Math.PI)*-12,ie.heading,"parked",Y.color);ce.upg={...ce.upg,...Y.upg},d.ui.toast("Your car is on its way"),d.ui.closeMenu(),d.paused=!1},D=()=>{d.ui.closeMenu(),d.paused=!1,d.ui.flash(),d.audio.shutter&&d.audio.shutter(),r().cash+=10,d.ui.toast("Nice selfie! \u{1F4AF} +$10 (influencer income)")},I=()=>{let Y=h.find(p);d.ui.toast(Y?'Vince: "Meet me at the yellow ring: '+Y.title+'."':`Vince: "That's all the work I got."`,4),E()},V=()=>{let Y=r(),ie=Object.keys(d.stockPrice);d.ui.panel("stocks","\u{1F4C8} Stocks (hero cash: $"+Math.floor(Y.cash)+")",[...ie.map(ce=>{let de=d.progress.stocks[ce]||0,xe=d.ui.btn(ce+"  $"+d.stockPrice[ce].toFixed(1)+"  (own "+de+")",()=>{Y.cash>=d.stockPrice[ce]&&(Y.cash-=d.stockPrice[ce],d.progress.stocks[ce]=de+1,V())}),Ae=d.ui.btn("Sell "+ce,()=>{de>0&&(Y.cash+=d.stockPrice[ce],d.progress.stocks[ce]=de-1,V())}),ne=document.createElement("div");return ne.className="duo",ne.appendChild(xe),ne.appendChild(Ae),ne}),d.ui.btn("BACK",E)],"phone")},j=()=>{let Y=r(),ie=[["gas","Gas Station",15e3,60],["store","QuickMart",9e3,35],["spray","Spray & Go",7e3,25]];d.ui.panel("props","\u{1F3E0} Properties",[...ie.map(ce=>{let de=d.progress.props.includes(ce[0]);return d.ui.btn((de?"\u2714 OWNED ":"")+ce[1]+" \u2014 $"+ce[2]+" \xB7 earns $"+ce[3]+"/min",()=>{!de&&Y.cash>=ce[2]&&(Y.cash-=ce[2],d.progress.props.push(ce[0]),d.audio.cash(),j())})}),d.ui.btn("BACK",E)],"phone")};E()},d.stockPrice={SUNCO:40,HARBR:22,NITRO:75,VERDX:12};let H=0,W=0;return e.update=E=>{let U=r();d.clockT=(d.clockT||0)+E,d.mission&&d.mission.update(E),e.ev?(e.ev.t+=E,e.ev.update(E)):!d.mission&&!d.busy&&(e.cool-=E,e.cool<=0&&d.wanted.stars===0&&!d.menuOpen&&!U.dead&&_(xt(U.vehicle?["chase","race","robbery","help","chase"]:["robbery","help","chase","race"])));let G=null;if(!d.cutscene&&!d.menuOpen&&!U.dead&&!d.busy){if(U.vehicle)d.mission&&d.mission.def.id==="getaway"&&d.mission.stage;else{for(let D of d.world.markers)a(U,D.x,D.z)<6&&(G="F: "+D.poi.name);for(let D of h)p(D)&&!d.mission&&a(U,D.x,D.z)<4.5&&(G='F: Start mission "'+D.title+'"'+(U.id!==D.hero?" (as "+d.heroes.find(I=>I.id===D.hero).name+")":""))}d.prompt2&&(G=d.prompt2)}d.mission&&d.mission.stage>=0&&d.mission.def.id==="bank"&&d.mission.stage===0&&a(U,Rn("bank").x,Rn("bank").z+4)<5&&(G=null),G!==e.lastPrompt&&(e.lastPrompt=G,l().prompt(G));for(let D of h)D.ring.visible&&(D.ring.scale.x=D.ring.scale.z=2.6+Math.sin(d.clockT*3)*.3);for(let D of e.ev?e.ev.rings:[])D.scale.x=D.scale.z=(D.scale.x>0?D.scale.x*0+D.scale.x:5)*1;z>0&&(z-=E,z<=0&&(C=0));for(let D=0;D<B.length;D++){let I=d.progress.packages.includes(D),V=B[D];I?N.makeScale(0,0,0):(a(U,V.x,V.z)<(U.vehicle?3.2:2.2)&&(d.progress.packages.push(D),u(U,100,"Hidden package "+d.progress.packages.length+"/"+B.length),d.audio.coin&&d.audio.coin()),F.set(V.x,1.1+Math.sin(d.clockT*2+D)*.2,V.z),$.setFromAxisAngle(new X(0,1,0),d.clockT*1.5),P.set(1,1,1),N.compose(F,$,P)),Z.setMatrixAt(D,N)}if(Z.instanceMatrix.needsUpdate=!0,H+=E,H>=60){H=0;let D=0,I={gas:60,store:35,spray:25};for(let V of d.progress.props)D+=I[V]||0;D&&(U.cash+=D,l().toast("Property income +$"+D,2.5))}if(W+=E,W>8){W=0;for(let D in d.stockPrice)d.stockPrice[D]=Math.max(3,d.stockPrice[D]*(1+he(-.06,.065)))}},e.refreshRings(),e.rampPos=L,e.startMission=x,e.pois=Rn,e}var Ni={quality:1,vol:.8,musicVol:.6,sens:1,invertY:!1,aimAssist:!0,softLock:!0};try{Object.assign(Ni,JSON.parse(localStorage.getItem("cv_set")||"{}"))}catch{}/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)&&localStorage.getItem("cv_set")===null&&(Ni.quality=0);var ph=new URLSearchParams(location.search);ph.has("q")&&(Ni.quality=+ph.get("q"));d.settings=Ni;d.districtFn=Od;d.clockT=0;d.unlock={rpg:!1};d.applyOutfit=lh;var mf=document.getElementById("c"),Ks=new xl({canvas:mf,antialias:!1,powerPreference:"high-performance"});Ks.outputColorSpace=Zt;var fn=new Mr;d.scene=fn;var is=new $t(65,1,.3,900);fn.add(is);d.resScale=1;var mh=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&!matchMedia("(pointer:fine)").matches;d.mobile=mh;mh&&(d.resScale=Math.min(1,380/Math.max(300,innerHeight)),d.autoQ=!0);function ha(){let i=Ni.quality,e=Math.min(devicePixelRatio||1,i===0?1:i===1?1.25:2);Ks.setPixelRatio(mh?Math.max(.5,d.resScale*(i===0?1:i===1?1.25:1.6)*Math.min(1,380/Math.max(300,innerHeight))*(innerHeight>380,1)):i===0?Math.min(e,.85):e),Ks.setSize(innerWidth,innerHeight,!1),is.aspect=innerWidth/innerHeight,is.updateProjectionMatrix(),is.far=i===0?500:800,d.sky&&d.sky.setShadow(i>=2,2048),d.audio&&(d.audio.setVol(Ni.vol),d.audio.setMusicVol(Ni.musicVol)),d.cars&&(d.cars.maxTraffic=i===0?8:i===1?14:22),d.peds&&(d.peds.max=i===0?18:i===1?28:40),fn.fog&&(fn.fog.far=i===0?420:700)}d.applySettings=ha;d.saveSettings=()=>{try{localStorage.setItem("cv_set",JSON.stringify(Ni))}catch{}};addEventListener("resize",ha);d.audio=Wd();d.fx=Xd(fn);d.sky=Vd(fn,Ks);var Gv=d.world=Hd(fn);d.heroes=Jd(fn);var mi=sf(fn);d.combat=rf(fn);d.combat.initBarrels(Gv.barrels);d.peds=hf(fn);var gf=of(fn);lf(mf);var Ui=cf(fn,is);d.PS=Ui;d.switchTo=Ui.switchTo;d.setWeapon=Ui.setWeapon;d.ui=df();var ss=i=>ts(ei.find(e=>e.id===i));d.hospital={x:ss("hospital").x+6,z:ss("hospital").z+3};d.policeSt={x:ss("police").x+6,z:ss("police").z+3};d.alarm=(i,e,t,n)=>{for(let s of d.peds.list){if(!s.alive||s.hostile||s.state==="dead")continue;let r=Math.hypot(s.x-i,s.z-e);if(r<t){if(n==="horn"&&r>8)continue;if(n==="horn"){s.flee(i,e,2);continue}s.flee(i,e,6+Math.random()*4)}}};d.onPedKilled=(i,e)=>{i.kind==="civ"&&Math.random()<.6?d.player.cash+=Math.floor(he(8,45)):i.kind==="gang"&&Math.random()<.7&&(d.player.cash+=Math.floor(he(20,80)))};d.onHeroDead=i=>{i.dead||(i.dead=!0,i.deadT=3.2,i.vehicle&&Ui.exitVehicle(i,!0),i.cash=Math.floor(i.cash*.9),d.combat.heroDead=i===d.player,d.events.onHeroDown(),i===d.player&&(document.getElementById("wasted").className="on",document.getElementById("wasted").innerHTML="<h1>WASTED</h1><p>Hospital fee $"+Math.floor(i.cash*.1)+"</p>",d.wanted.clear(),setTimeout(()=>{document.getElementById("wasted").className="",d.combat.heroDead=!1},3200)))};d.onBusted=()=>{let i=d.player;i.dead||d.bustedT>0||(d.bustedT=3.5,document.getElementById("wasted").className="on busted",document.getElementById("wasted").innerHTML="<h1>BUSTED</h1><p>Weapons confiscated for the night. Fine $200</p>",d.events.onHeroDown(),setTimeout(()=>{i.vehicle&&Ui.exitVehicle(i,!0),i.x=d.policeSt.x,i.z=d.policeSt.z,i.homeX=i.x,i.homeZ=i.z,i.cash=Math.max(0,i.cash-200),d.wanted.clear(),document.getElementById("wasted").className=""},2400))};d.onEnterCar=i=>{let e=i;e.T.police&&d.wanted.stars===0&&d.crime("gta",e.x,e.z,40,e)};d.save=()=>{try{let i={v:1,hero:d.player.idx,hour:d.sky.hour,heroes:d.heroes.map(e=>({x:e.x,z:e.z,hp:e.hp,armor:e.armor,cash:e.cash,weapons:e.weapons,cur:e.cur,outfit:e.outfit,skills:e.skills})),progress:d.progress,unlock:d.unlock,stock:d.stockPrice};localStorage.setItem("cv_save",JSON.stringify(i))}catch{}};d.load=()=>{try{let i=JSON.parse(localStorage.getItem("cv_save"));return i?(i.heroes.forEach((e,t)=>{let n=d.heroes[t];n.vehicle||(n.x=e.x,n.z=e.z),n.hp=Math.max(e.hp,30),n.armor=e.armor,n.cash=e.cash,n.weapons=e.weapons,n.cur=e.cur,n.skills=e.skills||n.skills,n.homeX=n.x,n.homeZ=n.z,e.outfit&&lh(n,e.outfit),n.h.setWeapon(n.cur),n.h.root.position.set(n.x,0,n.z)}),d.progress=Object.assign(d.progress,i.progress),d.unlock.rpg=!!(i.unlock&&i.unlock.rpg),d.sky.hour=i.hour,i.stock&&Object.assign(d.stockPrice,i.stock),i.hero!==d.player.idx&&Ui.switchTo(i.hero),d.events.refreshRings(),!0):!1}catch(i){return console.warn("load failed",i),!1}};setInterval(()=>{d.started&&!d.paused&&!d.menuOpen&&d.save()},6e4);var Vv=ff(fn);d.ui.phone=d.ui.phone;var Al=ss("apartment"),Rl=ss("gun"),pf=ss("clothes"),gh=(i,e,t,n)=>{i.x=e,i.z=t,i.heading=n,i.homeX=e,i.homeZ=t,i.h.root.position.set(e,0,t),i.h.root.visible=!0};gh(d.heroes[0],Al.x,Al.z+6,0);gh(d.heroes[1],Rl.x+4,Rl.z+6,1);gh(d.heroes[2],pf.x-3,pf.z+6,-1);d.player=d.heroes[0];d.heroes.forEach(i=>{i.weapons.pistol={mag:12,res:60}});d.heroes[1].weapons.smg={mag:30,res:90};d.heroes[1].cur="smg";d.heroes[1].h.setWeapon("smg");d.progress.packages=[];mi.populateParked(d.settings.quality===0?20:45);mi.populateTraffic(d.settings.quality===0?8:14);gf.initPatrols(2);mi.spawn("sports",Al.x+10,Al.z+9,Math.PI/2,"parked",2780120);mi.spawn("compact",Rl.x+10,Rl.z+9,Math.PI/2,"parked",13641768);d.sky.hour=17.6;d.paused=!1;d.started=!1;d.timeScale=1;var xf=new Jr;var Tl=60,El=0,fh=0;function vf(){requestAnimationFrame(vf);let i=Math.min(xf.getDelta(),.1);if(El+=i,fh++,El>1.2&&(Tl=fh/El,El=0,fh=0,d.fps=Tl,d.autoQ&&d.started&&!document.hidden&&(Tl<38&&d.resScale>.5?(d.resScale=Math.max(.5,d.resScale*.85),ha()):Tl>57&&d.resScale<1&&(d.resScale=Math.min(1,d.resScale*1.1),ha()))),d.started){let t=d.input;t.pause&&(t.pause=!1,d.menuOpen&&d.ui.menuName&&d.ui.menuName!=="start"?(d.ui.menuName==="pause"||d.ui.menuName==="map"||d.ui.menuName==="phone")&&d.ui.resume():d.menuOpen||d.ui.pause()),t.map&&(t.map=!1,d.menuOpen||d.ui.map()),t.phone&&(t.phone=!1,d.menuOpen||d.ui.phone()),t.wheelW&&(t.wheelW=!1,d.ui.weaponWheel()),t.wheelC&&(t.wheelC=!1,d.ui.charWheel())}let e=d.paused||!d.started?0:i*d.timeScale;d.started&&!d.paused&&(d.clockT+=e,d.bustedT>0&&(d.bustedT-=i),Ui.update(e,i),mi.update(e),mi.updateSignals&&mi.updateSignals(),mi.flash&&mi.flash(d.clockT),d.peds.update(e),gf.update(e),d.combat.update(e),d.fx.update(e),Vv.update(e),d.audio.updateEngines&&d.audio.updateEngines(d.cars.list.filter(t=>t.alive&&!t.wreck&&Math.hypot(t.x-d.player.x,t.z-d.player.z)<90).map(t=>({x:t.x,z:t.z,fwd:t.fwd,throttle:t.throttle||0,type:t.type,hp:t.hp,player:t.driver==="player"})),e),d.audio.updateAmbient&&d.audio.updateAmbient(d.sky.w,d.player.speed||0,d.districtNow,d.player.x<-600),d.ui.update(i)),Ui.updateCam(i),d.sky.update(e,is,d.player,d.timeScale),Ks.render(fn,is)}d.start=i=>{try{d.audio.init()}catch(e){console.warn("audio init failed",e)}d.ui.closeMenu(),d.started=!0,i&&d.load(),xf.getDelta(),d.ui.toast("Welcome to Costa Verde",3)};var Wv=!!localStorage.getItem("cv_save");ha();(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(pointer:fine)").matches)&&d.ui.setTouch(!0);addEventListener("touchstart",()=>{d.input.touch||d.ui.setTouch(!0)},{once:!0,passive:!0});d.ui.startMenu(Wv,()=>{localStorage.removeItem("cv_save"),d.start(!1)},()=>d.start(!0));ph.has("auto")&&d.start(!1);document.addEventListener("visibilitychange",()=>{document.hidden&&d.started&&!d.menuOpen&&d.ui.pause()});window.__cv=d;d.renderer=Ks;window.addEventListener("error",i=>{window.__err=(window.__err||[]).concat(String(i.message)+" @"+i.filename+":"+i.lineno)});vf();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
