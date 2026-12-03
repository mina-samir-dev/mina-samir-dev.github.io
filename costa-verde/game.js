(()=>{var uu=0,gc=1,du=2;var Jr=1,fu=2,Bs=3,Pi=0,Qt=1,dn=2,Zi=0,Ii=1,Tn=2,xc=3,vc=4,pu=5;var Ji=100,mu=101,gu=102,xu=103,vu=104,_u=200,yu=201,Mu=202,bu=203,_c=204,yc=205,Su=206,wu=207,Tu=208,Eu=209,Au=210,Ru=211,Cu=212,Pu=213,Iu=214,Ga=0,Va=1,Wa=2,ws=3,Xa=4,qa=5,Ya=6,Za=7,Kr=0,Lu=1,Du=2,Jn=0,Mc=1,bc=2,Sc=3,wc=4,Tc=5,Ec=6,Ac=7;var Rc=300,Ki=301,ks=302,Eo=303,Ao=304,Ja=1e3,Xn=1001,Ka=1002,Jt=1003,Nu=1004;var $r=1005;var hn=1006,Ro=1007;var Fn=1008;var pn=1009,Cc=1010,Pc=1011,Hs=1012,Co=1013,On=1014,En=1015,Bn=1016,Po=1017,Io=1018,$i=1020,Ic=35902,Lc=35899,Dc=1021,Nc=1022,kn=1023,hi=1026,fi=1027,Lo=1028,Do=1029,Li=1030,No=1031;var Uo=1033,jr=33776,Qr=33777,ea=33778,ta=33779,zo=35840,Fo=35841,Oo=35842,Bo=35843,ko=36196,Ho=37492,Go=37496,Vo=37488,Wo=37489,na=37490,Xo=37491,qo=37808,Yo=37809,Zo=37810,Jo=37811,Ko=37812,$o=37813,jo=37814,Qo=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,ll=36495,cl=36283,hl=36284,ia=36285,ul=36286;var ur=2300,$a=2301,ka=2302,ic=2303,sc=2400,rc=2401,ac=2402;var Uu=3200;var sa=0,zu=1,Hn="",Zt="srgb",dr="srgb-linear",fr="linear",_t="srgb";var Ha=7680;var Fu=519,Ou=512,Bu=513,ku=514,Uc=515,Hu=516,Gu=517,zc=518,Fc=519,Oc=35044;var Bc="300 es",bn=2e3,Ts=2001;function Sf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vu(){let i=pr("canvas");return i.style.display="block",i}var Ah={},Es=null;function mr(...i){let e="THREE."+i.shift();Es?Es("log",e,...i):console.log(e,...i)}function Wu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Wu(i);let e="THREE."+i.shift();if(Es)Es("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Wu(i);let e="THREE."+i.shift();if(Es)Es("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function lr(...i){let e=i.join(" ");e in Ah||(Ah[e]=!0,Ye(...i))}function Xu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qu={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[ws]:qa,[Va]:Va,[Ya]:Wa,[Za]:Za,[qa]:ws},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pl=Math.PI/180,gr=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Tf(i,e){return(i%e+e)%e}function Il(i,e,t){return(1-t)*i+t*e}function Yu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zu(i,e){if(e.constructor===Float32Array)return i;let t=dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ju(i,e){if(e.constructor===Float32Array)return i;let t=dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let f=n[s+0],d=n[s+1],c=n[s+2],u=n[s+3],m=r[a+0],g=r[a+1],o=r[a+2],y=r[a+3];if(u!==y||f!==m||d!==g||c!==o){let x=f*m+d*g+c*o+u*y;x<0&&(m=-m,g=-g,o=-o,y=-y,x=-x);let h=1-l;if(x<.9995){let v=Math.acos(x),b=Math.sin(v);h=Math.sin(h*v)/b,l=Math.sin(l*v)/b,f=f*h+m*l,d=d*h+g*l,c=c*h+o*l,u=u*h+y*l}else{f=f*h+m*l,d=d*h+g*l,c=c*h+o*l,u=u*h+y*l;let v=1/Math.sqrt(f*f+d*d+c*c+u*u);f*=v,d*=v,c*=v,u*=v}}e[t]=f,e[t+1]=d,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],f=n[s+1],d=n[s+2],c=n[s+3],u=r[a],m=r[a+1],g=r[a+2],o=r[a+3];return e[t]=l*o+c*u+f*g-d*m,e[t+1]=f*o+c*m+d*u-l*g,e[t+2]=d*o+c*g+l*m-f*u,e[t+3]=c*o-l*u-f*m-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,f=Math.sin,d=l(n/2),c=l(s/2),u=l(r/2),m=f(n/2),g=f(s/2),o=f(r/2);switch(a){case"XYZ":this._x=m*c*u+d*g*o,this._y=d*g*u-m*c*o,this._z=d*c*o+m*g*u,this._w=d*c*u-m*g*o;break;case"YXZ":this._x=m*c*u+d*g*o,this._y=d*g*u-m*c*o,this._z=d*c*o-m*g*u,this._w=d*c*u+m*g*o;break;case"ZXY":this._x=m*c*u-d*g*o,this._y=d*g*u+m*c*o,this._z=d*c*o+m*g*u,this._w=d*c*u-m*g*o;break;case"ZYX":this._x=m*c*u-d*g*o,this._y=d*g*u+m*c*o,this._z=d*c*o-m*g*u,this._w=d*c*u+m*g*o;break;case"YZX":this._x=m*c*u+d*g*o,this._y=d*g*u+m*c*o,this._z=d*c*o-m*g*u,this._w=d*c*u-m*g*o;break;case"XZY":this._x=m*c*u-d*g*o,this._y=d*g*u-m*c*o,this._z=d*c*o+m*g*u,this._w=d*c*u+m*g*o;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],f=t[9],d=t[2],c=t[6],u=t[10],m=n+l+u;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(c-f)*g,this._y=(r-d)*g,this._z=(a-s)*g}else if(n>l&&n>u){let g=2*Math.sqrt(1+n-l-u);this._w=(c-f)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+d)/g}else if(l>u){let g=2*Math.sqrt(1+l-n-u);this._w=(r-d)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(f+c)/g}else{let g=2*Math.sqrt(1+u-n-l);this._w=(a-s)/g,this._x=(r+d)/g,this._y=(f+c)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,f=t._y,d=t._z,c=t._w;return this._x=n*c+a*l+s*d-r*f,this._y=s*c+a*f+r*l-n*d,this._z=r*c+a*d+n*f-s*l,this._w=a*c-n*l-s*f-r*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let f=1-t;if(l<.9995){let d=Math.acos(l),c=Math.sin(d);f=Math.sin(f*d)/c,t=Math.sin(t*d)/c,this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+a*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,f=e.w,d=2*(a*s-l*n),c=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+f*d+a*u-l*c,this.y=n+f*c+l*d-r*u,this.z=s+f*u+r*c-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,f=t.z;return this.x=s*f-r*l,this.y=r*a-n*f,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new q,Rh=new Sn,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,f,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,f,d)}set(e,t,n,s,r,a,l,f,d){let c=this.elements;return c[0]=e,c[1]=s,c[2]=l,c[3]=t,c[4]=r,c[5]=f,c[6]=n,c[7]=a,c[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],f=n[6],d=n[1],c=n[4],u=n[7],m=n[2],g=n[5],o=n[8],y=s[0],x=s[3],h=s[6],v=s[1],b=s[4],M=s[7],T=s[2],w=s[5],_=s[8];return r[0]=a*y+l*v+f*T,r[3]=a*x+l*b+f*w,r[6]=a*h+l*M+f*_,r[1]=d*y+c*v+u*T,r[4]=d*x+c*b+u*w,r[7]=d*h+c*M+u*_,r[2]=m*y+g*v+o*T,r[5]=m*x+g*b+o*w,r[8]=m*h+g*M+o*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],f=e[6],d=e[7],c=e[8];return t*a*c-t*l*d-n*r*c+n*l*f+s*r*d-s*a*f}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],f=e[6],d=e[7],c=e[8],u=c*a-l*d,m=l*f-c*r,g=d*r-a*f,o=t*u+n*m+s*g;if(o===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/o;return e[0]=u*y,e[1]=(s*d-c*n)*y,e[2]=(l*n-s*a)*y,e[3]=m*y,e[4]=(c*t-s*f)*y,e[5]=(s*r-l*t)*y,e[6]=g*y,e[7]=(n*f-d*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let f=Math.cos(r),d=Math.sin(r);return this.set(n*f,n*d,-n*(f*a+d*l)+a+e,-s*d,s*f,-s*(-d*a+f*l)+l+t,0,0,1),this}scale(e,t){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new $e,Ch=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let i={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dr]:{primaries:e,whitePoint:n,transfer:fr,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var ct=Ef();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=pr("canvas")),rs.width=e.width,rs.height=e.height;let s=rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Af=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Nl(s[a].image)):r.push(Nl(s[a]))}else r=Nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Rf=0,Ul=new q,un=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=hn,a=Fn,l=kn,f=pn,d=i.DEFAULT_ANISOTROPY,c=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Di(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=f,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ja:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ja:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Rc;un.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,f=e.elements,d=f[0],c=f[4],u=f[8],m=f[1],g=f[5],o=f[9],y=f[2],x=f[6],h=f[10];if(Math.abs(c-m)<.01&&Math.abs(u-y)<.01&&Math.abs(o-x)<.01){if(Math.abs(c+m)<.1&&Math.abs(u+y)<.1&&Math.abs(o+x)<.1&&Math.abs(d+g+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(d+1)/2,M=(g+1)/2,T=(h+1)/2,w=(c+m)/4,_=(u+y)/4,S=(o+x)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=_/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((x-o)*(x-o)+(u-y)*(u-y)+(m-c)*(m-c));return Math.abs(v)<.001&&(v=1),this.x=(x-o)/v,this.y=(u-y)/v,this.z=(m-c)/v,this.w=Math.acos((d+g+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,f,d,c,u,m,g,o,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,f,d,c,u,m,g,o,y,x)}set(e,t,n,s,r,a,l,f,d,c,u,m,g,o,y,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=l,h[13]=f,h[2]=d,h[6]=c,h[10]=u,h[14]=m,h[3]=g,h[7]=o,h[11]=y,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),f=Math.cos(s),d=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let m=a*c,g=a*u,o=l*c,y=l*u;t[0]=f*c,t[4]=-f*u,t[8]=d,t[1]=g+o*d,t[5]=m-y*d,t[9]=-l*f,t[2]=y-m*d,t[6]=o+g*d,t[10]=a*f}else if(e.order==="YXZ"){let m=f*c,g=f*u,o=d*c,y=d*u;t[0]=m+y*l,t[4]=o*l-g,t[8]=a*d,t[1]=a*u,t[5]=a*c,t[9]=-l,t[2]=g*l-o,t[6]=y+m*l,t[10]=a*f}else if(e.order==="ZXY"){let m=f*c,g=f*u,o=d*c,y=d*u;t[0]=m-y*l,t[4]=-a*u,t[8]=o+g*l,t[1]=g+o*l,t[5]=a*c,t[9]=y-m*l,t[2]=-a*d,t[6]=l,t[10]=a*f}else if(e.order==="ZYX"){let m=a*c,g=a*u,o=l*c,y=l*u;t[0]=f*c,t[4]=o*d-g,t[8]=m*d+y,t[1]=f*u,t[5]=y*d+m,t[9]=g*d-o,t[2]=-d,t[6]=l*f,t[10]=a*f}else if(e.order==="YZX"){let m=a*f,g=a*d,o=l*f,y=l*d;t[0]=f*c,t[4]=y-m*u,t[8]=o*u+g,t[1]=u,t[5]=a*c,t[9]=-l*c,t[2]=-d*c,t[6]=g*u+o,t[10]=m-y*u}else if(e.order==="XZY"){let m=a*f,g=a*d,o=l*f,y=l*d;t[0]=f*c,t[4]=-u,t[8]=d*c,t[1]=m*u+y,t[5]=a*c,t[9]=g*u-o,t[2]=o*u-g,t[6]=l*c,t[10]=y*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cf,e,Pf)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),_i.crossVectors(n,gn),_i.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),_i.crossVectors(n,gn)),_i.normalize(),da.crossVectors(gn,_i),s[0]=_i.x,s[4]=da.x,s[8]=gn.x,s[1]=_i.y,s[5]=da.y,s[9]=gn.y,s[2]=_i.z,s[6]=da.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],f=n[8],d=n[12],c=n[1],u=n[5],m=n[9],g=n[13],o=n[2],y=n[6],x=n[10],h=n[14],v=n[3],b=n[7],M=n[11],T=n[15],w=s[0],_=s[4],S=s[8],I=s[12],R=s[1],L=s[5],V=s[9],J=s[13],z=s[2],G=s[6],D=s[10],B=s[14],U=s[3],H=s[7],X=s[11],E=s[15];return r[0]=a*w+l*R+f*z+d*U,r[4]=a*_+l*L+f*G+d*H,r[8]=a*S+l*V+f*D+d*X,r[12]=a*I+l*J+f*B+d*E,r[1]=c*w+u*R+m*z+g*U,r[5]=c*_+u*L+m*G+g*H,r[9]=c*S+u*V+m*D+g*X,r[13]=c*I+u*J+m*B+g*E,r[2]=o*w+y*R+x*z+h*U,r[6]=o*_+y*L+x*G+h*H,r[10]=o*S+y*V+x*D+h*X,r[14]=o*I+y*J+x*B+h*E,r[3]=v*w+b*R+M*z+T*U,r[7]=v*_+b*L+M*G+T*H,r[11]=v*S+b*V+M*D+T*X,r[15]=v*I+b*J+M*B+T*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],f=e[9],d=e[13],c=e[2],u=e[6],m=e[10],g=e[14],o=e[3],y=e[7],x=e[11],h=e[15],v=f*g-d*m,b=l*g-d*u,M=l*m-f*u,T=a*g-d*c,w=a*m-f*c,_=a*u-l*c;return t*(y*v-x*b+h*M)-n*(o*v-x*T+h*w)+s*(o*b-y*T+h*_)-r*(o*M-y*w+x*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],f=e[2],d=e[6],c=e[10];return t*(a*c-l*d)-n*(r*c-l*f)+s*(r*d-a*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],f=e[6],d=e[7],c=e[8],u=e[9],m=e[10],g=e[11],o=e[12],y=e[13],x=e[14],h=e[15],v=t*l-n*a,b=t*f-s*a,M=t*d-r*a,T=n*f-s*l,w=n*d-r*l,_=s*d-r*f,S=c*y-u*o,I=c*x-m*o,R=c*h-g*o,L=u*x-m*y,V=u*h-g*y,J=m*h-g*x,z=v*J-b*V+M*L+T*R-w*I+_*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return e[0]=(l*J-f*V+d*L)*G,e[1]=(s*V-n*J-r*L)*G,e[2]=(y*_-x*w+h*T)*G,e[3]=(m*w-u*_-g*T)*G,e[4]=(f*R-a*J-d*I)*G,e[5]=(t*J-s*R+r*I)*G,e[6]=(x*M-o*_-h*b)*G,e[7]=(c*_-m*M+g*b)*G,e[8]=(a*V-l*R+d*S)*G,e[9]=(n*R-t*V-r*S)*G,e[10]=(o*w-y*M+h*v)*G,e[11]=(u*M-c*w-g*v)*G,e[12]=(l*I-a*L-f*S)*G,e[13]=(t*L-n*I+s*S)*G,e[14]=(y*b-o*T-x*v)*G,e[15]=(c*T-u*b+m*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,f=e.z,d=r*a,c=r*l;return this.set(d*a+n,d*l-s*f,d*f+s*l,0,d*l+s*f,c*l+n,c*f-s*a,0,d*f-s*l,c*f+s*a,r*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,f=t._w,d=r+r,c=a+a,u=l+l,m=r*d,g=r*c,o=r*u,y=a*c,x=a*u,h=l*u,v=f*d,b=f*c,M=f*u,T=n.x,w=n.y,_=n.z;return s[0]=(1-(y+h))*T,s[1]=(g+M)*T,s[2]=(o-b)*T,s[3]=0,s[4]=(g-M)*w,s[5]=(1-(m+h))*w,s[6]=(x+v)*w,s[7]=0,s[8]=(o+b)*_,s[9]=(x-v)*_,s[10]=(1-(m+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=as.set(s[0],s[1],s[2]).length(),l=as.set(s[4],s[5],s[6]).length(),f=as.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let d=1/a,c=1/l,u=1/f;return Pn.elements[0]*=d,Pn.elements[1]*=d,Pn.elements[2]*=d,Pn.elements[4]*=c,Pn.elements[5]*=c,Pn.elements[6]*=c,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=a,n.y=l,n.z=f,this}makePerspective(e,t,n,s,r,a,l=bn,f=!1){let d=this.elements,c=2*r/(t-e),u=2*r/(n-s),m=(t+e)/(t-e),g=(n+s)/(n-s),o,y;if(f)o=r/(a-r),y=a*r/(a-r);else if(l===bn)o=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===Ts)o=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return d[0]=c,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=u,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=o,d[14]=y,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=bn,f=!1){let d=this.elements,c=2/(t-e),u=2/(n-s),m=-(t+e)/(t-e),g=-(n+s)/(n-s),o,y;if(f)o=1/(a-r),y=a/(a-r);else if(l===bn)o=-2/(a-r),y=-(a+r)/(a-r);else if(l===Ts)o=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return d[0]=c,d[4]=0,d[8]=0,d[12]=m,d[1]=0,d[5]=u,d[9]=0,d[13]=g,d[2]=0,d[6]=0,d[10]=o,d[14]=y,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new q,Pn=new ft,Cf=new q(0,0,0),Pf=new q(1,1,1),_i=new q,da=new q,gn=new q,Ih=new ft,Lh=new Sn,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],f=s[1],d=s[5],c=s[9],u=s[2],m=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(f,d)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,d),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,g),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},If=0,Dh=new q,os=new Sn,ii=new ft,fa=new q,$s=new q,Lf=new q,Df=new Sn,Nh=new q(1,0,0),Uh=new q(0,1,0),zh=new q(0,0,1),Fh={type:"added"},Nf={type:"removed"},ls={type:"childadded",child:null},zl={type:"childremoved",child:null},Ut=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new Yn,n=new Sn,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new $e}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(zh,e)}translateOnAxis(e,t){return Dh.copy(e).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt($s,fa,this.up):ii.lookAt(fa,$s,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ii),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fh),ls.child=e,this.dispatchEvent(ls),ls.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nf),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fh),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,Lf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,f){return l[f.uuid]===void 0&&(l[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let f=l.shapes;if(Array.isArray(f))for(let d=0,c=f.length;d<c;d++){let u=f[d];r(e.shapes,u)}else r(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let f=0,d=this.material.length;f<d;f++)l.push(r(e.materials,this.material[f]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let f=this.animations[l];s.animations.push(r(e.animations,f))}}if(t){let l=a(e.geometries),f=a(e.materials),d=a(e.textures),c=a(e.images),u=a(e.shapes),m=a(e.skeletons),g=a(e.animations),o=a(e.nodes);l.length>0&&(n.geometries=l),f.length>0&&(n.materials=f),d.length>0&&(n.textures=d),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),o.length>0&&(n.nodes=o)}return n.object=s,n;function a(l){let f=[];for(let d in l){let c=l[d];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new q(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uf={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,f=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),h=this._getHandJoint(d,y);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let c=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],m=c.position.distanceTo(u.position),g=.02,o=.005;d.inputState.pinching&&m>g+o?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&m<=g-o&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Uf)))}return l!==null&&(l.visible=s!==null),f!==null&&(f.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Tf(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fl(a,r,e+1/3),this.g=Fl(a,r,e),this.b=Fl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=Ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ct.workingToColorSpace(rn.copy(this),e),Math.round(at(rn.r*255,0,255))*65536+Math.round(at(rn.g*255,0,255))*256+Math.round(at(rn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),f,d,c=(l+a)/2;if(l===a)f=0,d=0;else{let u=a-l;switch(d=c<=.5?u/(a+l):u/(2-a-l),a){case n:f=(s-r)/u+(s<r?6:0);break;case s:f=(r-n)/u+2;break;case r:f=(n-s)/u+4;break}f/=6}return e.h=f,e.s=d,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Zt){ct.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(pa);let n=Il(yi.h,pa.h,t),s=Il(yi.s,pa.s,t),r=Il(yi.l,pa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ve;Ve.NAMES=Ku;var _r=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var yr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new q,si=new q,Ol=new q,ri=new q,cs=new q,hs=new q,Oh=new q,Bl=new q,kl=new q,Hl=new q,Gl=new Rt,Vl=new Rt,Wl=new Rt,li=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),si.subVectors(n,t),Ol.subVectors(e,t);let a=In.dot(In),l=In.dot(si),f=In.dot(Ol),d=si.dot(si),c=si.dot(Ol),u=a*d-l*l;if(u===0)return r.set(0,0,0),null;let m=1/u,g=(d*f-l*c)*m,o=(a*c-l*f)*m;return r.set(1-g-o,o,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,l,f){return this.getBarycoord(e,t,n,s,ri)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,ri.x),f.addScaledVector(a,ri.y),f.addScaledVector(l,ri.z),f)}static getInterpolatedAttribute(e,t,n,s,r,a){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),si.subVectors(e,t),In.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),si.subVectors(this.a,this.b),In.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;cs.subVectors(s,n),hs.subVectors(r,n),Bl.subVectors(e,n);let f=cs.dot(Bl),d=hs.dot(Bl);if(f<=0&&d<=0)return t.copy(n);kl.subVectors(e,s);let c=cs.dot(kl),u=hs.dot(kl);if(c>=0&&u<=c)return t.copy(s);let m=f*u-c*d;if(m<=0&&f>=0&&c<=0&&f-c>0)return a=f/(f-c),t.copy(n).addScaledVector(cs,a);Hl.subVectors(e,r);let g=cs.dot(Hl),o=hs.dot(Hl);if(o>=0&&g<=o)return t.copy(r);let y=g*d-f*o;if(y<=0&&d>=0&&o<=0)return l=d/(d-o),t.copy(n).addScaledVector(hs,l);let x=c*o-g*u;if(x<=0&&u-c>=0&&g-o>=0)return Oh.subVectors(r,s),l=(u-c)/(u-c+(g-o)),t.copy(s).addScaledVector(Oh,l);let h=1/(x+y+m);return a=y*h,l=m*h,t.copy(n).addScaledVector(cs,a).addScaledVector(hs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),ga.subVectors(this.max,js),us.subVectors(e.a,js),ds.subVectors(e.b,js),fs.subVectors(e.c,js),Mi.subVectors(ds,us),bi.subVectors(fs,ds),Bi.subVectors(us,fs);let t=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-Bi.z,Bi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,Bi.z,0,-Bi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-Bi.y,Bi.x,0];return!Xl(t,us,ds,fs,ga)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,us,ds,fs,ga))?!1:(xa.crossVectors(Mi,bi),t=[xa.x,xa.y,xa.z],Xl(t,us,ds,fs,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new q,new q,new q,new q,new q,new q,new q,new q],Ln=new q,ma=new Zn,us=new q,ds=new q,fs=new q,Mi=new q,bi=new q,Bi=new q,js=new q,ga=new q,xa=new q,ki=new q;function Xl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let l=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),f=e.dot(ki),d=t.dot(ki),c=n.dot(ki);if(Math.max(-Math.max(f,d,c),Math.min(f,d,c))>l)return!1}return!0}var Ht=new q,va=new _e,zf=0,Gt=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ju(e,this.array)}};var Mr=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var br=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ff=new Zn,Qs=new q,ql=new q,ui=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ff.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(ql)),this.expandByPoint(Qs.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Of=0,Mn=new ft,Yl=new Ut,ps=new q,xn=new Zn,er=new Zn,Yt=new q,Ft=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sf(e)?br:Mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];er.setFromBufferAttribute(l),this.morphTargetsRelative?(Yt.addVectors(xn.min,er.min),xn.expandByPoint(Yt),Yt.addVectors(xn.max,er.max),xn.expandByPoint(Yt)):(xn.expandByPoint(er.min),xn.expandByPoint(er.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],f=this.morphTargetsRelative;for(let d=0,c=l.count;d<c;d++)Yt.fromBufferAttribute(l,d),f&&(ps.fromBufferAttribute(e,d),Yt.add(ps)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],f=[],d=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new q,f[I]=new q;let c=new q,u=new q,m=new q,g=new _e,o=new _e,y=new _e,x=new q,h=new q;function v(I,R,L){d[I]=d[R]=d[L]=1,c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),m.fromBufferAttribute(n,L),g.fromBufferAttribute(r,I),o.fromBufferAttribute(r,R),y.fromBufferAttribute(r,L),u.sub(c),m.sub(c),o.sub(g),y.sub(g);let V=1/(o.x*y.y-y.x*o.y);isFinite(V)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(m,-o.y).multiplyScalar(V),h.copy(m).multiplyScalar(o.x).addScaledVector(u,-y.x).multiplyScalar(V),l[I].add(x),l[R].add(x),l[L].add(x),f[I].add(h),f[R].add(h),f[L].add(h))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,R=b.length;I<R;++I){let L=b[I],V=L.start,J=L.count;for(let z=V,G=V+J;z<G;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new q,T=new q,w=new q,_=new q;function S(I){w.fromBufferAttribute(s,I),_.copy(w);let R=l[I];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(_,R);let V=T.dot(f[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,V)}for(let I=0,R=n.count;I<R;++I)d[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let s=new q,r=new q,a=new q,l=new q,f=new q,d=new q,c=new q,u=new q;if(e)for(let m=0,g=e.count;m<g;m+=3){let o=e.getX(m+0),y=e.getX(m+1),x=e.getX(m+2);s.fromBufferAttribute(t,o),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),l.fromBufferAttribute(n,o),f.fromBufferAttribute(n,y),d.fromBufferAttribute(n,x),l.add(c),f.add(c),d.add(c),n.setXYZ(o,l.x,l.y,l.z),n.setXYZ(y,f.x,f.y,f.z),n.setXYZ(x,d.x,d.y,d.z)}else for(let m=0,g=t.count;m<g;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(m+0,c.x,c.y,c.z),n.setXYZ(m+1,c.x,c.y,c.z),n.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(l,f){let d=l.array,c=l.itemSize,u=l.normalized,m=new d.constructor(f.length*c),g=0,o=0;for(let y=0,x=f.length;y<x;y++){l.isInterleavedBufferAttribute?g=f[y]*l.data.stride+l.offset:g=f[y]*c;for(let h=0;h<c;h++)m[o++]=d[g++]}return new Gt(m,c,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let f=s[l],d=e(f,n);t.setAttribute(l,d)}let r=this.morphAttributes;for(let l in r){let f=[],d=r[l];for(let c=0,u=d.length;c<u;c++){let m=d[c],g=e(m,n);f.push(g)}t.morphAttributes[l]=f}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let d in f)f[d]!==void 0&&(e[d]=f[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let d=n[f];e.data.attributes[f]=d.toJSON(e.data)}let s={},r=!1;for(let f in this.morphAttributes){let d=this.morphAttributes[f],c=[];for(let u=0,m=d.length;u<m;u++){let g=d[u];c.push(g.toJSON(e.data))}c.length>0&&(s[f]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let d in s){let c=s[d];this.setAttribute(d,c.clone(t))}let r=e.morphAttributes;for(let d in r){let c=[],u=r[d];for(let m=0,g=u.length;m<g;m++)c.push(u[m].clone(t));this.morphAttributes[d]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,c=a.length;d<c;d++){let u=a[d];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var cn=new q,Cs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?dl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ju(e,this.data.array)}},Zl=new q,Bf=new q,kf=new $e,Dn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zl.subVectors(n,t).cross(Bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kf.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hf=0,Nn=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Ii,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=yc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let f=r[l];delete f.metadata,a.push(f)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ps=class extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,tr=new q,gs=new q,xs=new q,vs=new _e,nr=new _e,$u=new ft,_a=new q,ir=new q,ya=new q,kh=new _e,Jl=new _e,Hh=new _e,wr=class extends Ut{constructor(e=new Ps){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sr(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Cs(n,3,0,!1)),ms.setAttribute("uv",new Cs(n,2,3,!1))}this.geometry=ms,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),$u.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ma(_a.set(-.5,-.5,0),xs,a,gs,s,r),Ma(ir.set(.5,-.5,0),xs,a,gs,s,r),Ma(ya.set(.5,.5,0),xs,a,gs,s,r),kh.set(0,0),Jl.set(1,0),Hh.set(1,1);let l=e.ray.intersectTriangle(_a,ir,ya,!1,tr);if(l===null&&(Ma(ir.set(-.5,.5,0),xs,a,gs,s,r),Jl.set(0,1),l=e.ray.intersectTriangle(_a,ya,ir,!1,tr),l===null))return;let f=e.ray.origin.distanceTo(tr);f<e.near||f>e.far||t.push({distance:f,point:tr.clone(),uv:li.getInterpolation(tr,_a,ir,ya,kh,Jl,Hh,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ma(i,e,t,n,s,r){vs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(nr.x=r*vs.x-s*vs.y,nr.y=s*vs.x+r*vs.y):nr.copy(vs),i.copy(e),i.x+=nr.x,i.y+=nr.y,i.applyMatrix4($u)}var oi=new q,Kl=new q,ba=new q,Sa=new q,Tr=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kl.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Sa.copy(this.origin).sub(Kl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ba),l=Sa.dot(this.direction),f=-Sa.dot(ba),d=Sa.lengthSq(),c=Math.abs(1-a*a),u,m,g,o;if(c>0)if(u=a*f-l,m=a*l-f,o=r*c,u>=0)if(m>=-o)if(m<=o){let y=1/c;u*=y,m*=y,g=u*(u+a*m+2*l)+m*(a*u+m+2*f)+d}else m=r,u=Math.max(0,-(a*m+l)),g=-u*u+m*(m+2*f)+d;else m=-r,u=Math.max(0,-(a*m+l)),g=-u*u+m*(m+2*f)+d;else m<=-o?(u=Math.max(0,-(-a*r+l)),m=u>0?-r:Math.min(Math.max(-r,-f),r),g=-u*u+m*(m+2*f)+d):m<=o?(u=0,m=Math.min(Math.max(-r,-f),r),g=m*(m+2*f)+d):(u=Math.max(0,-(a*r+l)),m=u>0?r:Math.min(Math.max(-r,-f),r),g=-u*u+m*(m+2*f)+d);else m=a>0?-r:r,u=Math.max(0,-(a*m+l)),g=-u*u+m*(m+2*f)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kl).addScaledVector(ba,m),g}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,f=n+a;return f<0?null:l<0?this.at(f,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,f,d=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,m=this.origin;return d>=0?(n=(e.min.x-m.x)*d,s=(e.max.x-m.x)*d):(n=(e.max.x-m.x)*d,s=(e.min.x-m.x)*d),c>=0?(r=(e.min.y-m.y)*c,a=(e.max.y-m.y)*c):(r=(e.max.y-m.y)*c,a=(e.min.y-m.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-m.z)*u,f=(e.max.z-m.z)*u):(l=(e.max.z-m.z)*u,f=(e.min.z-m.z)*u),n>f||l>s)||((l>n||n!==n)&&(n=l),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,f=l.x,d=l.y,c=l.z,u=e.x-a.x,m=e.y-a.y,g=e.z-a.z,o=t.x-a.x,y=t.y-a.y,x=t.z-a.z,h=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(f),T=Math.abs(d),w=Math.abs(c),_,S,I,R,L,V,J,z,G,D,B,U;if(M>=T&&M>=w?(I=f,V=u,G=o,U=h,f>=0?(_=d,S=c,R=m,L=g,J=y,z=x,D=v,B=b):(_=c,S=d,R=g,L=m,J=x,z=y,D=b,B=v)):T>=w?(I=d,V=m,G=y,U=v,d>=0?(_=c,S=f,R=g,L=u,J=x,z=o,D=b,B=h):(_=f,S=c,R=u,L=g,J=o,z=x,D=h,B=b)):(I=c,V=g,G=x,U=b,c>=0?(_=f,S=d,R=u,L=m,J=o,z=y,D=h,B=v):(_=d,S=f,R=m,L=u,J=y,z=o,D=v,B=h)),I===0)return null;let H=_/I,X=S/I,E=1/I,F=R-H*V,k=L-X*V,N=J-H*G,P=z-X*G,W=D-H*U,j=B-X*U,Z=W*P-j*N,ie=F*j-k*W,ce=N*k-P*F;if(s){if(Z<0||ie<0||ce<0)return null}else if((Z<0||ie<0||ce<0)&&(Z>0||ie>0||ce>0))return null;let de=Z+ie+ce;if(de===0)return null;let xe=E*(Z*V+ie*G+ce*U);return(de>0?xe<0:xe>0)?null:this.at(xe/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Kr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new ft,Hi=new Tr,wa=new ui,Vh=new q,Ta=new q,Ea=new q,Aa=new q,$l=new q,Ra=new q,Wh=new q,Ca=new q,ze=class extends Ut{constructor(e=new Ft,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Ra.set(0,0,0);for(let f=0,d=r.length;f<d;f++){let c=l[f],u=r[f];c!==0&&($l.fromBufferAttribute(u,e),a?Ra.addScaledVector($l,c):Ra.addScaledVector($l.sub(t),c))}t.add(Ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(wa.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(wa,Vh)===null||Hi.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,f=r.attributes.position,d=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,m=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let o=0,y=m.length;o<y;o++){let x=m[o],h=a[x.materialIndex],v=Math.max(x.start,g.start),b=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let M=v,T=b;M<T;M+=3){let w=l.getX(M),_=l.getX(M+1),S=l.getX(M+2);s=Pa(this,h,e,n,d,c,u,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let o=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let x=o,h=y;x<h;x+=3){let v=l.getX(x),b=l.getX(x+1),M=l.getX(x+2);s=Pa(this,a,e,n,d,c,u,v,b,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(a))for(let o=0,y=m.length;o<y;o++){let x=m[o],h=a[x.materialIndex],v=Math.max(x.start,g.start),b=Math.min(f.count,Math.min(x.start+x.count,g.start+g.count));for(let M=v,T=b;M<T;M+=3){let w=M,_=M+1,S=M+2;s=Pa(this,h,e,n,d,c,u,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let o=Math.max(0,g.start),y=Math.min(f.count,g.start+g.count);for(let x=o,h=y;x<h;x+=3){let v=x,b=x+1,M=x+2;s=Pa(this,a,e,n,d,c,u,v,b,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Gf(i,e,t,n,s,r,a,l){let f;if(e.side===Qt?f=n.intersectTriangle(a,r,s,!0,l):f=n.intersectTriangle(s,r,a,e.side===Pi,l),f===null)return null;Ca.copy(l),Ca.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Ca);return d<t.near||d>t.far?null:{distance:d,point:Ca.clone(),object:i}}function Pa(i,e,t,n,s,r,a,l,f,d){i.getVertexPosition(l,Ta),i.getVertexPosition(f,Ea),i.getVertexPosition(d,Aa);let c=Gf(i,e,t,n,Ta,Ea,Aa,Wh);if(c){let u=new q;li.getBarycoord(Wh,Ta,Ea,Aa,u),s&&(c.uv=li.getInterpolatedAttribute(s,l,f,d,u,new _e)),r&&(c.uv1=li.getInterpolatedAttribute(r,l,f,d,u,new _e)),a&&(c.normal=li.getInterpolatedAttribute(a,l,f,d,u,new q),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let m={a:l,b:f,c:d,normal:new q,materialIndex:0};li.getNormal(Ta,Ea,Aa,m.normal),c.face=m,c.barycoord=u}return c}var Er=class extends un{constructor(e=null,t=1,n=1,s,r,a,l,f,d=Jt,c=Jt,u,m){super(null,a,l,f,d,c,s,r,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new ft,Xh=new ft,Ia=[],qh=new Zn,Vf=new ft,sr=new ze,rr=new ui,Un=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),qh.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),rr.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Xh.multiplyMatrices(n,_s),sr.matrixWorld=Xh,sr.raycast(e,Ia);for(let a=0,l=Ia.length;a<l;a++){let f=Ia[a];f.instanceId=r,f.object=this,t.push(f)}Ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,Lo,En));let r=this.morphTexture.source.data.data,a=0;for(let d=0;d<n.length;d++)a+=n[d];let l=this.geometry.morphTargetsRelative?1:1-a,f=s*e;return r[f]=l,r.set(n,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new ui,Wf=new _e(.5,.5),La=new q,wi=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],f=r[2],d=r[3],c=r[4],u=r[5],m=r[6],g=r[7],o=r[8],y=r[9],x=r[10],h=r[11],v=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(d-a,g-c,h-o,T-v).normalize(),s[1].setComponents(d+a,g+c,h+o,T+v).normalize(),s[2].setComponents(d+l,g+u,h+y,T+b).normalize(),s[3].setComponents(d-l,g-u,h-y,T-b).normalize(),n)s[4].setComponents(f,m,x,M).normalize(),s[5].setComponents(d-f,g-m,h-x,T-M).normalize();else if(s[4].setComponents(d-f,g-m,h-x,T-M).normalize(),t===bn)s[5].setComponents(d+f,g+m,h+x,T+M).normalize();else if(t===Ts)s[5].setComponents(f,m,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=Wf.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(La.x=s.normal.x>0?e.max.x:e.min.x,La.y=s.normal.y>0?e.max.y:e.min.y,La.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yh=new ft,to=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(Yh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ti=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},no=new q,io=new q,Zh=new ft,ar=new Tr,Da=new ui,jl=new q,Jh=new q,Ls=class extends Ut{constructor(e=new Ft,t=new Ti){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)no.fromBufferAttribute(t,s-1),io.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=no.distanceTo(io);e.setAttribute("lineDistance",new St(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Zh.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Zh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=l*l,d=this.isLineSegments?2:1,c=n.index,m=n.attributes.position;if(c!==null){let g=Math.max(0,a.start),o=Math.min(c.count,a.start+a.count);for(let y=g,x=o-1;y<x;y+=d){let h=c.getX(y),v=c.getX(y+1),b=Na(this,e,ar,f,h,v,y);b&&t.push(b)}if(this.isLineLoop){let y=c.getX(o-1),x=c.getX(g),h=Na(this,e,ar,f,y,x,o-1);h&&t.push(h)}}else{let g=Math.max(0,a.start),o=Math.min(m.count,a.start+a.count);for(let y=g,x=o-1;y<x;y+=d){let h=Na(this,e,ar,f,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=Na(this,e,ar,f,o-1,g,o-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Na(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(no.fromBufferAttribute(l,s),io.fromBufferAttribute(l,r),t.distanceSqToSegment(no,io,jl,Jh)>n)return;jl.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(jl);if(!(d<e.near||d>e.far))return{distance:d,point:Jh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Kh=new q,$h=new q,Ar=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Kh.fromBufferAttribute(t,s),$h.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kh.distanceTo($h);e.setAttribute("lineDistance",new St(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rr=class extends un{constructor(e=[],t=Ki,n,s,r,a,l,f,d,c){super(e,t,n,s,r,a,l,f,d,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ei=class extends un{constructor(e,t,n,s,r,a,l,f,d){super(e,t,n,s,r,a,l,f,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends un{constructor(e,t,n=On,s,r,a,l=Jt,f=Jt,d,c=hi,u=1){if(c!==hi&&c!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:u};super(m,s,r,a,l,f,c,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cr=class extends di{constructor(e,t=On,n=Ki,s,r,a=Jt,l=Jt,f,d=hi){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,l,f,d),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pr=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ht=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let f=[],d=[],c=[],u=[],m=0,g=0;o("z","y","x",-1,-1,n,t,e,a,r,0),o("z","y","x",1,-1,n,t,-e,a,r,1),o("x","z","y",1,1,e,n,t,s,a,2),o("x","z","y",1,-1,e,n,-t,s,a,3),o("x","y","z",1,-1,e,t,n,s,r,4),o("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(u,2));function o(y,x,h,v,b,M,T,w,_,S,I){let R=M/_,L=T/S,V=M/2,J=T/2,z=w/2,G=_+1,D=S+1,B=0,U=0,H=new q;for(let X=0;X<D;X++){let E=X*L-J;for(let F=0;F<G;F++){let k=F*R-V;H[y]=k*v,H[x]=E*b,H[h]=z,d.push(H.x,H.y,H.z),H[y]=0,H[x]=0,H[h]=w>0?1:-1,c.push(H.x,H.y,H.z),u.push(F/_),u.push(1-X/S),B+=1}}for(let X=0;X<S;X++)for(let E=0;E<_;E++){let F=m+E+G*X,k=m+E+G*(X+1),N=m+(E+1)+G*(X+1),P=m+(E+1)+G*X;f.push(F,k,P),f.push(k,N,P),U+=6}l.addGroup(g,U,I),g+=U,m+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ir=class i extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],f=[],d=new q,c=new _e;a.push(0,0,0),l.push(0,0,1),f.push(.5,.5);for(let u=0,m=3;u<=t;u++,m+=3){let g=n+u/t*s;d.x=e*Math.cos(g),d.y=e*Math.sin(g),a.push(d.x,d.y,d.z),l.push(0,0,1),c.x=(a[m]/e+1)/2,c.y=(a[m+1]/e+1)/2,f.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:f};let d=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],m=[],g=[],o=0,y=[],x=n/2,h=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(g,2));function v(){let M=new q,T=new q,w=0,_=(t-e)/n;for(let S=0;S<=r;S++){let I=[],R=S/r,L=R*(t-e)+e;for(let V=0;V<=s;V++){let J=V/s,z=J*f+l,G=Math.sin(z),D=Math.cos(z);T.x=L*G,T.y=-R*n+x,T.z=L*D,u.push(T.x,T.y,T.z),M.set(G,_,D).normalize(),m.push(M.x,M.y,M.z),g.push(J,1-R),I.push(o++)}y.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let R=y[I][S],L=y[I+1][S],V=y[I+1][S+1],J=y[I][S+1];(e>0||I!==0)&&(c.push(R,L,J),w+=3),(t>0||I!==r-1)&&(c.push(L,V,J),w+=3)}d.addGroup(h,w,0),h+=w}function b(M){let T=o,w=new _e,_=new q,S=0,I=M===!0?e:t,R=M===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,x*R,0),m.push(0,R,0),g.push(.5,.5),o++;let L=o;for(let V=0;V<=s;V++){let z=V/s*f+l,G=Math.cos(z),D=Math.sin(z);_.x=I*D,_.y=x*R,_.z=I*G,u.push(_.x,_.y,_.z),m.push(0,R,0),w.x=G*.5+.5,w.y=D*.5*R+.5,g.push(w.x,w.y),o++}for(let V=0;V<s;V++){let J=T+V,z=L+V;M===!0?c.push(z,z+1,J):c.push(z+1,z,J),S+=3}d.addGroup(h,S,M===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zn=class i extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class i extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),d(n),c(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let b=new q,M=new q,T=new q;for(let w=0;w<t.length;w+=3)g(t[w+0],b),g(t[w+1],M),g(t[w+2],T),f(b,M,T,v)}function f(v,b,M,T){let w=T+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let I=v.clone().lerp(M,S/w),R=b.clone().lerp(M,S/w),L=w-S;for(let V=0;V<=L;V++)V===0&&S===w?_[S][V]=I:_[S][V]=I.clone().lerp(R,V/L)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let R=Math.floor(I/2);I%2===0?(m(_[S][R+1]),m(_[S+1][R]),m(_[S][R])):(m(_[S][R+1]),m(_[S+1][R+1]),m(_[S+1][R]))}}function d(v){let b=new q;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function c(){let v=new q;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=x(v)/2/Math.PI+.5,T=h(v)/Math.PI+.5;a.push(M,1-T)}o(),u()}function u(){for(let v=0;v<a.length;v+=6){let b=a[v+0],M=a[v+2],T=a[v+4],w=Math.max(b,M,T),_=Math.min(b,M,T);w>.9&&_<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function m(v){r.push(v.x,v.y,v.z)}function g(v,b){let M=v*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function o(){let v=new q,b=new q,M=new q,T=new q,w=new _e,_=new _e,S=new _e;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),w.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),T.copy(v).add(b).add(M).divideScalar(3);let L=x(T);y(w,R+0,v,L),y(_,R+2,b,L),y(S,R+4,M,L)}}function y(v,b,M,T){T<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,f=r-1,d;for(;l<=f;)if(s=Math.floor(l+(f-l)/2),d=n[s]-a,d<0)l=s+1;else if(d>0)f=s-1;else{f=s;break}if(s=f,n[s]===a)return s/(r-1);let c=n[s],m=n[s+1]-c,g=(a-c)/m;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),f=t||(a.isVector2?new _e:new q);return f.copy(l).sub(a).normalize(),f}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],a=[],l=new q,f=new ft;for(let g=0;g<=e;g++){let o=g/e;s[g]=this.getTangentAt(o,new q)}r[0]=new q,a[0]=new q;let d=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);c<=d&&(d=c,n.set(1,0,0)),u<=d&&(d=u,n.set(0,1,0)),m<=d&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let o=Math.acos(at(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(f.makeRotationAxis(l,o))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(at(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(g=-g);for(let o=1;o<=e;o++)r[o].applyMatrix4(f.makeRotationAxis(s[o],g*o)),a[o].crossVectors(s[o],r[o])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=f}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,f=this.aX+this.xRadius*Math.cos(l),d=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=f-this.aX,g=d-this.aY;f=m*c-g*u+this.aX,d=m*u+g*c+this.aY}return n.set(f,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ro=class extends Ds{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kc(){let i=0,e=0,t=0,n=0;function s(r,a,l,f){i=r,e=l,t=-3*r+3*a-2*l-f,n=2*r-2*a+l+f}return{initCatmullRom:function(r,a,l,f,d){s(a,l,d*(l-r),d*(f-a))},initNonuniformCatmullRom:function(r,a,l,f,d,c,u){let m=(a-r)/d-(l-r)/(d+c)+(l-a)/c,g=(l-a)/c-(f-a)/(c+u)+(f-l)/u;m*=c,g*=c,s(a,l,m,g)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var jh=new q,Qh=new q,Ql=new kc,ec=new kc,tc=new kc,ao=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),f=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:f===0&&l===r-1&&(l=r-2,f=1);let d,c;this.closed||l>0?d=s[(l-1)%r]:(Qh.subVectors(s[0],s[1]).add(s[0]),d=Qh);let u=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(jh.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=jh),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,o=Math.pow(d.distanceToSquared(u),g),y=Math.pow(u.distanceToSquared(m),g),x=Math.pow(m.distanceToSquared(c),g);y<1e-4&&(y=1),o<1e-4&&(o=y),x<1e-4&&(x=y),Ql.initNonuniformCatmullRom(d.x,u.x,m.x,c.x,o,y,x),ec.initNonuniformCatmullRom(d.y,u.y,m.y,c.y,o,y,x),tc.initNonuniformCatmullRom(d.z,u.z,m.z,c.z,o,y,x)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(d.x,u.x,m.x,c.x,this.tension),ec.initCatmullRom(d.y,u.y,m.y,c.y,this.tension),tc.initCatmullRom(d.z,u.z,m.z,c.z,this.tension));return n.set(Ql.calc(f),ec.calc(f),tc.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function eu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,f=i*l;return(2*t-2*n+r+a)*f+(-3*t+3*n-2*r-a)*l+r*i+t}function Xf(i,e){let t=1-i;return t*t*e}function qf(i,e){return 2*(1-i)*i*e}function Yf(i,e){return i*i*e}function cr(i,e,t,n){return Xf(i,e)+qf(i,t)+Yf(i,n)}function Zf(i,e){let t=1-i;return t*t*t*e}function Jf(i,e){let t=1-i;return 3*t*t*i*e}function Kf(i,e){return 3*(1-i)*i*i*e}function $f(i,e){return i*i*i*e}function hr(i,e,t,n,s){return Zf(i,e)+Jf(i,t)+Kf(i,n)+$f(i,s)}var Lr=class extends _n{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(hr(e,s.x,r.x,a.x,l.x),hr(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends _n{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(hr(e,s.x,r.x,a.x,l.x),hr(e,s.y,r.y,a.y,l.y),hr(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dr=class extends _n{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends _n{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends _n{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends _n{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y),cr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,f=s[a===0?a:a-1],d=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(eu(l,f.x,d.x,c.x,u.x),eu(l,f.y,d.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:ao,CubicBezierCurve:Lr,CubicBezierCurve3:oo,EllipseCurve:Ds,LineCurve:Dr,LineCurve3:lo,QuadraticBezierCurve:Nr,QuadraticBezierCurve3:co,SplineCurve:Ur}),ho=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],f=l.getLength(),d=f===0?0:1-a/f;return l.getPointAt(d,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,f=a.getPoints(l);for(let d=0;d<f.length;d++){let c=f[d];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zr=class extends ho{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Dr(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Nr(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Lr(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+l,t+f,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,f){let d=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+d,t+c,n,s,r,a,l,f),this}absellipse(e,t,n,s,r,a,l,f){let d=new Ds(e,t,n,s,r,a,l,f);if(this.curves.length>0){let u=d.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(d);let c=d.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ns=class extends zr{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zr().fromJSON(s))}return this}};function jf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ju(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,f,d;if(n&&(r=ip(i,e,r,t)),i.length>80*t){l=i[0],f=i[1];let c=l,u=f;for(let m=t;m<s;m+=t){let g=i[m],o=i[m+1];g<l&&(l=g),o<f&&(f=o),g>c&&(c=g),o>u&&(u=o)}d=Math.max(c-l,u-f),d=d!==0?32767/d:0}return Fr(r,a,t,l,f,d,0),a}function ju(i,e,t,n,s){let r;if(s===pp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=tu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=tu(a/n|0,i[a],i[a+1],r);return r&&Us(r,r.next)&&(Br(r),r=r.next),r}function Wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&lp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let f=i.prev,d=i.next;if(r?ep(i,n,s,r):Qf(i)){e.push(f.i,i.i,d.i),Br(i),i=d.next,l=d.next;continue}if(i=d,i===l){a?a===1?(i=tp(Wi(i),e),Fr(i,e,t,n,s,r,2)):a===2&&np(i,e,t,n,s,r):Fr(Wi(i),e,t,n,s,r,1);break}}}function Qf(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,f=t.y,d=n.y,c=Math.min(s,r,a),u=Math.min(l,f,d),m=Math.max(s,r,a),g=Math.max(l,f,d),o=n.next;for(;o!==e;){if(o.x>=c&&o.x<=m&&o.y>=u&&o.y<=g&&or(s,l,r,f,a,d,o.x,o.y)&&Pt(o.prev,o,o.next)>=0)return!1;o=o.next}return!0}function ep(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let l=s.x,f=r.x,d=a.x,c=s.y,u=r.y,m=a.y,g=Math.min(l,f,d),o=Math.min(c,u,m),y=Math.max(l,f,d),x=Math.max(c,u,m),h=lc(g,o,e,t,n),v=lc(y,x,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=h&&M&&M.z<=v;){if(b.x>=g&&b.x<=y&&b.y>=o&&b.y<=x&&b!==s&&b!==a&&or(l,c,f,u,d,m,b.x,b.y)&&Pt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=g&&M.x<=y&&M.y>=o&&M.y<=x&&M!==s&&M!==a&&or(l,c,f,u,d,m,M.x,M.y)&&Pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=h;){if(b.x>=g&&b.x<=y&&b.y>=o&&b.y<=x&&b!==s&&b!==a&&or(l,c,f,u,d,m,b.x,b.y)&&Pt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=g&&M.x<=y&&M.y>=o&&M.y<=x&&M!==s&&M!==a&&or(l,c,f,u,d,m,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function tp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Us(n,s)&&ed(n,t,t.next,s)&&Or(n,s)&&Or(s,n)&&(e.push(n.i,t.i,s.i),Br(t),Br(t.next),t=i=s),t=t.next}while(t!==i);return Wi(t)}function np(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&up(a,l)){let f=td(a,l);a=Wi(a,a.next),f=Wi(f,f.next),Fr(a,e,t,n,s,r,0),Fr(f,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function ip(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,f=r<a-1?e[r+1]*n:i.length,d=ju(i,l,f,n,!1);d===d.next&&(d.steiner=!0),s.push(hp(d))}s.sort(sp);for(let r=0;r<s.length;r++)t=rp(s[r],t);return t}function sp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rp(i,e){let t=ap(i,e);if(!t)return e;let n=td(t,i);return Wi(n,n.next),Wi(t,t.next)}function ap(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Us(i,t))return t;do{if(Us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,f=a.x,d=a.y,c=1/0;t=a;do{if(n>=t.x&&t.x>=f&&n!==t.x&&Qu(s<d?n:r,s,f,d,s<d?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Or(t,i)&&(u<c||u===c&&(t.x>a.x||t.x===a.x&&op(a,t)))&&(a=t,c=u)}t=t.next}while(t!==l);return a}function op(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function lp(i,e,t,n){let s=i;do s.z===0&&(s.z=lc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cp(s)}function cp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let d=0;d<t&&(l++,a=a.nextZ,!!a);d++);let f=t;for(;l>0||f>0&&a;)l!==0&&(f===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function lc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qu(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function or(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&Qu(i,e,t,n,s,r,a,l)}function up(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dp(i,e)&&(Or(i,e)&&Or(e,i)&&fp(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Us(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Us(i,e){return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){let s=za(Pt(i,e,t)),r=za(Pt(i,e,n)),a=za(Pt(t,n,i)),l=za(Pt(t,n,e));return!!(s!==r&&a!==l||s===0&&Ua(i,t,e)||r===0&&Ua(i,n,e)||a===0&&Ua(t,i,n)||l===0&&Ua(t,e,n))}function Ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function dp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Or(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function fp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function td(i,e){let t=cc(i.i,i.x,i.y),n=cc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tu(i,e,t,n){let s=cc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var hc=class{static triangulate(e,t,n=2){return jf(e,t,n)}},Vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nu(e),iu(n,e);let a=e.length;t.forEach(nu);for(let f=0;f<t.length;f++)s.push(a),a+=t[f].length,iu(n,t[f]);let l=hc.triangulate(n,s);for(let f=0;f<l.length;f+=3)r.push(l.slice(f,f+3));return r}};function nu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function iu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var kr=class i extends Ft{constructor(e=new Ns([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,f=e.length;l<f;l++){let d=e[l];a(d)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(l){let f=[],d=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,o=t.bevelSize!==void 0?t.bevelSize:g-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:mp,b,M=!1,T,w,_,S;if(h){b=h.getSpacedPoints(c),M=!0,m=!1;let ne=h.isCatmullRomCurve3?h.closed:!1;T=h.computeFrenetFrames(c,ne),w=new q,_=new q,S=new q}m||(x=0,g=0,o=0,y=0);let I=l.extractPoints(d),R=I.shape,L=I.holes;if(!Vi.isClockWise(R)){R=R.reverse();for(let ne=0,pe=L.length;ne<pe;ne++){let me=L[ne];Vi.isClockWise(me)&&(L[ne]=me.reverse())}}function J(ne){let me=10000000000000001e-36,Ie=ne[0];for(let fe=1;fe<=ne.length;fe++){let Fe=fe%ne.length,Be=ne[Fe],it=Be.x-Ie.x,rt=Be.y-Ie.y,ut=it*it+rt*rt,$=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ie.x),Math.abs(Ie.y)),Lt=me*$*$;if(ut<=Lt){ne.splice(Fe,1),fe--;continue}Ie=Be}}J(R),L.forEach(J);let z=L.length,G=R;for(let ne=0;ne<z;ne++){let pe=L[ne];R=R.concat(pe)}function D(ne,pe,me){return pe||Ze("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,me)}let B=R.length;function U(ne,pe,me){let Ie,fe,Fe,Be=ne.x-pe.x,it=ne.y-pe.y,rt=me.x-ne.x,ut=me.y-ne.y,$=Be*Be+it*it,Lt=Be*ut-it*rt;if(Math.abs(Lt)>Number.EPSILON){let st=Math.sqrt($),wt=Math.sqrt(rt*rt+ut*ut),Re=pe.x-it/st,Dt=pe.y+Be/st,qe=me.x-ut/wt,Ke=me.y+rt/wt,O=((qe-Re)*ut-(Ke-Dt)*rt)/(Be*ut-it*rt);Ie=Re+Be*O-ne.x,fe=Dt+it*O-ne.y;let A=Ie*Ie+fe*fe;if(A<=2)return new _e(Ie,fe);Fe=Math.sqrt(A/2)}else{let st=!1;Be>Number.EPSILON?rt>Number.EPSILON&&(st=!0):Be<-Number.EPSILON?rt<-Number.EPSILON&&(st=!0):Math.sign(it)===Math.sign(ut)&&(st=!0),st?(Ie=-it,fe=Be,Fe=Math.sqrt($)):(Ie=Be,fe=it,Fe=Math.sqrt($/2))}return new _e(Ie/Fe,fe/Fe)}let H=[];for(let ne=0,pe=G.length,me=pe-1,Ie=ne+1;ne<pe;ne++,me++,Ie++)me===pe&&(me=0),Ie===pe&&(Ie=0),H[ne]=U(G[ne],G[me],G[Ie]);let X=[],E,F=H.concat();for(let ne=0,pe=z;ne<pe;ne++){let me=L[ne];E=[];for(let Ie=0,fe=me.length,Fe=fe-1,Be=Ie+1;Ie<fe;Ie++,Fe++,Be++)Fe===fe&&(Fe=0),Be===fe&&(Be=0),E[Ie]=U(me[Ie],me[Fe],me[Be]);X.push(E),F=F.concat(E)}let k;if(x===0)k=Vi.triangulateShape(G,L);else{let ne=[],pe=[];for(let me=0;me<x;me++){let Ie=me/x,fe=g*Math.cos(Ie*Math.PI/2),Fe=o*Math.sin(Ie*Math.PI/2)+y;for(let Be=0,it=G.length;Be<it;Be++){let rt=D(G[Be],H[Be],Fe);ie(rt.x,rt.y,-fe),Ie===0&&ne.push(rt)}for(let Be=0,it=z;Be<it;Be++){let rt=L[Be];E=X[Be];let ut=[];for(let $=0,Lt=rt.length;$<Lt;$++){let st=D(rt[$],E[$],Fe);ie(st.x,st.y,-fe),Ie===0&&ut.push(st)}Ie===0&&pe.push(ut)}}k=Vi.triangulateShape(ne,pe)}let N=k.length,P=o+y;for(let ne=0;ne<B;ne++){let pe=m?D(R[ne],F[ne],P):R[ne];M?(_.copy(T.normals[0]).multiplyScalar(pe.x),w.copy(T.binormals[0]).multiplyScalar(pe.y),S.copy(b[0]).add(_).add(w),ie(S.x,S.y,S.z)):ie(pe.x,pe.y,0)}for(let ne=1;ne<=c;ne++)for(let pe=0;pe<B;pe++){let me=m?D(R[pe],F[pe],P):R[pe];M?(_.copy(T.normals[ne]).multiplyScalar(me.x),w.copy(T.binormals[ne]).multiplyScalar(me.y),S.copy(b[ne]).add(_).add(w),ie(S.x,S.y,S.z)):ie(me.x,me.y,u/c*ne)}for(let ne=x-1;ne>=0;ne--){let pe=ne/x,me=g*Math.cos(pe*Math.PI/2),Ie=o*Math.sin(pe*Math.PI/2)+y;for(let fe=0,Fe=G.length;fe<Fe;fe++){let Be=D(G[fe],H[fe],Ie);ie(Be.x,Be.y,u+me)}for(let fe=0,Fe=L.length;fe<Fe;fe++){let Be=L[fe];E=X[fe];for(let it=0,rt=Be.length;it<rt;it++){let ut=D(Be[it],E[it],Ie);M?ie(ut.x,ut.y+b[c-1].y,b[c-1].x+me):ie(ut.x,ut.y,u+me)}}}W(),j();function W(){let ne=s.length/3;if(m){let pe=0,me=B*pe;for(let Ie=0;Ie<N;Ie++){let fe=k[Ie];ce(fe[2]+me,fe[1]+me,fe[0]+me)}pe=c+x*2,me=B*pe;for(let Ie=0;Ie<N;Ie++){let fe=k[Ie];ce(fe[0]+me,fe[1]+me,fe[2]+me)}}else{for(let pe=0;pe<N;pe++){let me=k[pe];ce(me[2],me[1],me[0])}for(let pe=0;pe<N;pe++){let me=k[pe];ce(me[0]+B*c,me[1]+B*c,me[2]+B*c)}}n.addGroup(ne,s.length/3-ne,0)}function j(){let ne=s.length/3,pe=0;Z(G,pe),pe+=G.length;for(let me=0,Ie=L.length;me<Ie;me++){let fe=L[me];Z(fe,pe),pe+=fe.length}n.addGroup(ne,s.length/3-ne,1)}function Z(ne,pe){let me=ne.length;for(;--me>=0;){let Ie=me,fe=me-1;fe<0&&(fe=ne.length-1);for(let Fe=0,Be=c+x*2;Fe<Be;Fe++){let it=B*Fe,rt=B*(Fe+1),ut=pe+Ie+it,$=pe+fe+it,Lt=pe+fe+rt,st=pe+Ie+rt;de(ut,$,Lt,st)}}}function ie(ne,pe,me){f.push(ne),f.push(pe),f.push(me)}function ce(ne,pe,me){xe(ne),xe(pe),xe(me);let Ie=s.length/3,fe=v.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);Ae(fe[0]),Ae(fe[1]),Ae(fe[2])}function de(ne,pe,me,Ie){xe(ne),xe(pe),xe(Ie),xe(pe),xe(me),xe(Ie);let fe=s.length/3,Fe=v.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Ae(Fe[0]),Ae(Fe[1]),Ae(Fe[3]),Ae(Fe[1]),Ae(Fe[2]),Ae(Fe[3])}function xe(ne){s.push(f[ne*3+0]),s.push(f[ne*3+1]),s.push(f[ne*3+2])}function Ae(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new oc[s.type]().fromJSON(s)),new i(n,e.options)}},mp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],f=e[n*3+1],d=e[s*3],c=e[s*3+1];return[new _e(r,a),new _e(l,f),new _e(d,c)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],f=e[t*3+2],d=e[n*3],c=e[n*3+1],u=e[n*3+2],m=e[s*3],g=e[s*3+1],o=e[s*3+2],y=e[r*3],x=e[r*3+1],h=e[r*3+2];return Math.abs(l-c)<Math.abs(a-d)?[new _e(a,1-f),new _e(d,1-u),new _e(m,1-o),new _e(y,1-h)]:[new _e(l,1-f),new _e(c,1-u),new _e(g,1-o),new _e(x,1-h)]}};function gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hr=class i extends so{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},an=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),f=Math.floor(s),d=l+1,c=f+1,u=e/l,m=t/f,g=[],o=[],y=[],x=[];for(let h=0;h<c;h++){let v=h*m-a;for(let b=0;b<d;b++){let M=b*u-r;o.push(M,-v,0),y.push(0,0,1),x.push(b/l),x.push(1-h/f)}}for(let h=0;h<f;h++)for(let v=0;v<l;v++){let b=v+d*h,M=v+d*(h+1),T=v+1+d*(h+1),w=v+1+d*h;g.push(b,M,w),g.push(M,T,w)}this.setIndex(g),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xi=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(a+l,Math.PI),d=0,c=[],u=new q,m=new q,g=[],o=[],y=[],x=[];for(let h=0;h<=n;h++){let v=[],b=h/n,M=a+b*l,T=e*Math.cos(M),w=Math.sqrt(e*e-T*T),_=0;h===0&&a===0?_=.5/t:h===n&&f===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let I=S/t,R=s+I*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),o.push(u.x,u.y,u.z),m.copy(u).normalize(),y.push(m.x,m.y,m.z),x.push(I+_,1-b),v.push(d++)}c.push(v)}for(let h=0;h<n;h++)for(let v=0;v<t;v++){let b=c[h][v+1],M=c[h][v],T=c[h+1][v],w=c[h+1][v+1];(h!==0||a>0)&&g.push(b,M,w),(h!==n-1||f<Math.PI)&&g.push(M,T,w)}this.setIndex(g),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(su(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(su(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let s in n)e[s]=n[s]}return e}function su(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var nd={clone:ji,merge:on},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uo=class extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Gr=class extends Nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Kr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gt=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Kr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fo=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},po=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],f=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case rc:r=e,l=2*t-n;break;case ac:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(f===void 0)switch(this.getSettings_().endingEnd){case rc:a=e,f=2*n-t;break;case ac:a=1,f=n+s[1]-s[0];break;default:a=e-1,f=t}let d=(n-t)*.5,c=this.valueSize;this._weightPrev=d/(t-l),this._weightNext=d/(f-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,f=e*l,d=f-l,c=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,g=this._weightNext,o=(n-t)/(s-t),y=o*o,x=y*o,h=-m*x+2*m*y-m*o,v=(1+m)*x+(-1.5-2*m)*y+(-.5+m)*o+1,b=(-1-g)*x+(1.5+g)*y+.5*o,M=g*x-g*y;for(let T=0;T!==l;++T)r[T]=h*a[c+T]+v*a[d+T]+b*a[f+T]+M*a[u+T];return r}},go=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,f=e*l,d=f-l,c=(n-t)/(s-t),u=1-c;for(let m=0;m!==l;++m)r[m]=a[d+m]*u+a[f+m]*c;return r}},xo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vo=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,f=e*l,d=f-l,c=this.inTangents,u=this.outTangents;if(!c||!u){let o=(n-t)/(s-t),y=1-o;for(let x=0;x!==l;++x)r[x]=a[d+x]*y+a[f+x]*o;return r}let m=l*2,g=e-1;for(let o=0;o!==l;++o){let y=a[d+o],x=a[f+o],h=g*m+o*2,v=u[h],b=u[h+1],M=e*m+o*2,T=c[M],w=c[M+1],_=Mp(n,t,v,T,s);r[o]=id(_,y,b,w,x)}return r}};function id(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Mp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=id(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let f=yp(r,e,t,n,s);if(Math.abs(f)<1e-10)break;r=Math.max(0,Math.min(1,r-l/f))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fa(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break;case ic:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fa(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fa(this.settings)&&(au(this.settings.inTangents,e),au(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let f=n[l];if(typeof f=="number"&&isNaN(f)){Ze("KeyframeTrack: Time is not a valid number.",this,l,f),e=!1;break}if(a!==null&&a>f){Ze("KeyframeTrack: Out of order keys.",this,l,f,a),e=!1;break}a=f}if(s!==void 0&&wf(s))for(let l=0,f=s.length;l!==f;++l){let d=s[l];if(isNaN(d)){Ze("KeyframeTrack: Value is not a valid number.",this,l,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=e.length-1,a=1;for(let l=1;l<r;++l){let f=!1,d=e[l],c=e[l+1];if(d!==c&&(l!==1||d!==e[0]))if(s)f=!0;else{let u=l*n,m=u-n,g=u+n;for(let o=0;o!==n;++o){let y=t[u+o];if(y!==t[m+o]||y!==t[g+o]){f=!0;break}}}if(f){if(l!==a){e[a]=e[l];let u=l*n,m=a*n;for(let g=0;g!==n;++g)t[m+g]=t[u+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,f=a*n,d=0;d!==n;++d)t[f+d]=t[l+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ru(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function au(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=$a;var Ri=class extends yn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ur;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="color";var yo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="number";var Mo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,f=(n-t)/(s-t),d=e*l;for(let c=d+l;d!==c;d+=4)Sn.slerpFlat(r,0,a,d-l,a,d,f);return r}},Vr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends yn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ur;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="vector";var So=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,f,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,u){return d.push(c,u),this},this.removeHandler=function(c){let u=d.indexOf(c);return u!==-1&&d.splice(u,2),this},this.getHandler=function(c){for(let u=0,m=d.length;u<m;u+=2){let g=d[u],o=d[u+1];if(g.global&&(g.lastIndex=0),g.test(c))return o}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sd=new So,wo=class{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wr=class extends qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nc=new ft,ou=new q,lu=new q,zs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(ou),lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,f=s?s.x/r.x:0,d=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+f,0,.5*l,0,.5*l+d,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+f,0,.5*l,0,.5*l+d,0,0,.5,.5,0,0,0,1),t.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oa=new q,Ba=new Sn,Wn=new q,Xr=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oa,Ba,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Oa,Ba,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new q,cu=new _e,hu=new _e,$t=class extends Xr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,cu,hu),t.subVectors(hu,cu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/f,t-=a.offsetY*n/d,s*=a.width/f,n*=a.height/d}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uc=class extends zs{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Yi=class extends qi{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new uc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},dc=class extends zs{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},qr=class extends qi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yr=class extends Xr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,l-=c*this.view.offsetY,f=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fc=class extends zs{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new fc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ms=-90,bs=1,Os=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Ms,bs,e,t);s.layers=this.layers,this.add(s);let r=new $t(Ms,bs,e,t);r.layers=this.layers,this.add(r);let a=new $t(Ms,bs,e,t);a.layers=this.layers,this.add(a);let l=new $t(Ms,bs,e,t);l.layers=this.layers,this.add(l);let f=new $t(Ms,bs,e,t);f.layers=this.layers,this.add(f);let d=new $t(Ms,bs,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,f]=t;for(let d of t)this.remove(d);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,f,d,c]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),o=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,m,g),e.xr.enabled=o,n.texture.needsPMREMUpdate=!0}},To=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Gc="\\[\\]\\.:\\/",bp=new RegExp("["+Gc+"]","g"),Vc="[^"+Gc+"]",Sp="[^"+Gc.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",Vc),Tp=/(WCOD+)?/.source.replace("WCOD",Sp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),Rp=new RegExp("^"+wp+Tp+Ep+Ap+"$"),Cp=["material","materials","bones","map"],pc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(e){let t=Rp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let f=n(l.children);if(f)return f}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===d){d=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[s];if(a===void 0){let d=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=pc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var Zr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ye("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var mc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Wc(i,e,t,n){let s=Pp(n);switch(t){case Dc:return i*e;case Lo:return i*e/s.components*s.byteLength;case Do:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case No:return i*e*2/s.components*s.byteLength;case Nc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Uo:return i*e*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:case Bo:return Math.max(i,16)*Math.max(e,8)/4;case zo:case Oo:return Math.max(i,8)*Math.max(e,8)/2;case ko:case Ho:case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case na:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ol:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(i){switch(i){case pn:case Cc:return{byteLength:1,components:1};case Hs:case Pc:case Bn:return{byteLength:2,components:1};case Po:case Io:return{byteLength:2,components:4};case On:case Co:case En:return{byteLength:4,components:1};case Ic:case Lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ed(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zp(i){let e=new WeakMap;function t(l,f){let d=l.array,c=l.usage,u=d.byteLength,m=i.createBuffer();i.bindBuffer(f,m),i.bufferData(f,d,c),l.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=i.HALF_FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,f,d){let c=f.array,u=f.updateRanges;if(i.bindBuffer(d,l),u.length===0)i.bufferSubData(d,0,c);else{u.sort((g,o)=>g.start-o.start);let m=0;for(let g=1;g<u.length;g++){let o=u[m],y=u[g];y.start<=o.start+o.count+1?o.count=Math.max(o.count,y.start+y.count-o.start):(++m,u[m]=y)}u.length=m+1;for(let g=0,o=u.length;g<o;g++){let y=u[g];i.bufferSubData(d,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=e.get(l);f&&(i.deleteBuffer(f.buffer),e.delete(l))}function a(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=e.get(l);(!c||c.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,f));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,f),d.version=l.version}}return{get:s,remove:r,update:a}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Nm=`uniform sampler2D dfgLUT;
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
}`,Um=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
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
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform float backgroundBlurriness;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Hp,alphatest_pars_fragment:Gp,aomap_fragment:Vp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:$p,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:em,clipping_planes_vertex:tm,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:dm,colorspace_pars_fragment:fm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Rm,envmap_vertex:vm,fog_vertex:_m,fog_pars_vertex:ym,fog_fragment:Mm,fog_pars_fragment:bm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Im,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Nm,lights_fragment_begin:Um,lights_fragment_maps:zm,lights_fragment_end:Fm,lightprobes_pars_fragment:Om,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Gm,map_fragment:Vm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Jm,morphcolor_vertex:Km,morphnormal_vertex:$m,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:e0,normal_fragment_maps:t0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:d0,project_vertex:f0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:v0,shadowmap_pars_vertex:_0,shadowmap_vertex:y0,shadowmask_pars_fragment:M0,skinbase_vertex:b0,skinning_pars_vertex:S0,skinning_vertex:w0,skinnormal_vertex:T0,specularmap_fragment:E0,specularmap_pars_fragment:A0,tonemapping_fragment:R0,tonemapping_pars_fragment:C0,transmission_fragment:P0,transmission_pars_fragment:I0,uv_pars_fragment:L0,uv_pars_vertex:D0,uv_vertex:N0,worldpos_vertex:U0,background_vert:z0,background_frag:F0,backgroundCube_vert:O0,backgroundCube_frag:B0,cube_vert:k0,cube_frag:H0,depth_vert:G0,depth_frag:V0,distance_vert:W0,distance_frag:X0,equirect_vert:q0,equirect_frag:Y0,linedashed_vert:Z0,linedashed_frag:J0,meshbasic_vert:K0,meshbasic_frag:$0,meshlambert_vert:j0,meshlambert_frag:Q0,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},De={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},$n={basic:{uniforms:on([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:on([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:on([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:on([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:on([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ve(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:on([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:on([De.points,De.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:on([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:on([De.common,De.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:on([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:on([De.sprite,De.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:on([De.common,De.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:on([De.lights,De.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};$n.physical={uniforms:on([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var fl={r:0,b:0,g:0},gg=new ft,Ad=new $e;Ad.set(-1,0,0,0,1,0,0,0,1);function xg(i,e,t,n,s,r){let a=new Ve(0),l=s===!0?0:1,f,d,c=null,u=0,m=null;function g(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let M=v.backgroundBlurriness>0;b=e.get(b,M)}return b}function o(v){let b=!1,M=g(v);M===null?x(a,l):M&&M.isColor&&(x(M,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,b){let M=g(b);M&&M.isCubeTexture?(d===void 0&&(d=new ze(new ht(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:ji($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=M,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Ad),d.material.toneMapped=ct.getTransfer(M.colorSpace)!==_t,(c!==M||u!==M.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,c=M,u=M.version,m=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(f===void 0&&(f=new ze(new an(2,2),new wn({name:"BackgroundMaterial",uniforms:ji($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=M,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.toneMapped=ct.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),f.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||u!==M.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,c=M,u=M.version,m=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null))}function x(v,b){v.getRGB(fl,Hc(i)),t.buffers.color.setClear(fl.r,fl.g,fl.b,b,r)}function h(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),l=b,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,x(a,l)},render:o,addToRenderList:y,dispose:h}}function vg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function l(L,V,J,z,G){let D=!1,B=u(L,z,J,V);r!==B&&(r=B,d(r.object)),D=g(L,z,J,G),D&&o(L,z,J,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,M(L,V,J,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function f(){return i.createVertexArray()}function d(L){return i.bindVertexArray(L)}function c(L){return i.deleteVertexArray(L)}function u(L,V,J,z){let G=z.wireframe===!0,D=n[V.id];D===void 0&&(D={},n[V.id]=D);let B=L.isInstancedMesh===!0?L.id:0,U=D[B];U===void 0&&(U={},D[B]=U);let H=U[J.id];H===void 0&&(H={},U[J.id]=H);let X=H[G];return X===void 0&&(X=m(f()),H[G]=X),X}function m(L){let V=[],J=[],z=[];for(let G=0;G<t;G++)V[G]=0,J[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:z,object:L,attributes:{},index:null}}function g(L,V,J,z){let G=r.attributes,D=V.attributes,B=0,U=J.getAttributes();for(let H in U)if(U[H].location>=0){let E=G[H],F=D[H];if(F===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(F=L.instanceColor)),E===void 0||E.attribute!==F||F&&E.data!==F.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function o(L,V,J,z){let G={},D=V.attributes,B=0,U=J.getAttributes();for(let H in U)if(U[H].location>=0){let E=D[H];E===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(E=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(E=L.instanceColor));let F={};F.attribute=E,E&&E.data&&(F.data=E.data),G[H]=F,B++}r.attributes=G,r.attributesNum=B,r.index=z}function y(){let L=r.newAttributes;for(let V=0,J=L.length;V<J;V++)L[V]=0}function x(L){h(L,0)}function h(L,V){let J=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;J[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),G[L]!==V&&(i.vertexAttribDivisor(L,V),G[L]=V)}function v(){let L=r.newAttributes,V=r.enabledAttributes;for(let J=0,z=V.length;J<z;J++)V[J]!==L[J]&&(i.disableVertexAttribArray(J),V[J]=0)}function b(L,V,J,z,G,D,B){B===!0?i.vertexAttribIPointer(L,V,J,G,D):i.vertexAttribPointer(L,V,J,z,G,D)}function M(L,V,J,z){y();let G=z.attributes,D=J.getAttributes(),B=V.defaultAttributeValues;for(let U in D){let H=D[U];if(H.location>=0){let X=G[U];if(X===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let E=X.normalized,F=X.itemSize,k=e.get(X);if(k===void 0)continue;let N=k.buffer,P=k.type,W=k.bytesPerElement,j=P===i.INT||P===i.UNSIGNED_INT||X.gpuType===Co;if(X.isInterleavedBufferAttribute){let Z=X.data,ie=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,ce=X.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)h(H.location+de,Z.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let de=0;de<H.locationSize;de++)x(H.location+de);i.bindBuffer(i.ARRAY_BUFFER,N);for(let de=0;de<H.locationSize;de++)b(H.location+de,F/H.locationSize,P,E,ie*W,(ce+F/H.locationSize*de)*W,j)}else{if(X.isInstancedBufferAttribute){for(let Z=0;Z<H.locationSize;Z++)h(H.location+Z,X.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Z=0;Z<H.locationSize;Z++)x(H.location+Z);i.bindBuffer(i.ARRAY_BUFFER,N);for(let Z=0;Z<H.locationSize;Z++)b(H.location+Z,F/H.locationSize,P,E,F*W,F/H.locationSize*Z*W,j)}}else if(B!==void 0){let E=B[U];if(E!==void 0)switch(E.length){case 2:i.vertexAttrib2fv(H.location,E);break;case 3:i.vertexAttrib3fv(H.location,E);break;case 4:i.vertexAttrib4fv(H.location,E);break;default:i.vertexAttrib1fv(H.location,E)}}}}v()}function T(){I();for(let L in n){let V=n[L];for(let J in V){let z=V[J];for(let G in z){let D=z[G];for(let B in D)c(D[B].object),delete D[B];delete z[G]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let V=n[L.id];for(let J in V){let z=V[J];for(let G in z){let D=z[G];for(let B in D)c(D[B].object),delete D[B];delete z[G]}}delete n[L.id]}function _(L){for(let V in n){let J=n[V];for(let z in J){let G=J[z];if(G[L.id]===void 0)continue;let D=G[L.id];for(let B in D)c(D[B].object),delete D[B];delete G[L.id]}}}function S(L){for(let V in n){let J=n[V],z=L.isInstancedMesh===!0?L.id:0,G=J[z];if(G!==void 0){for(let D in G){let B=G[D];for(let U in B)c(B[U].object),delete B[U];delete G[D]}delete J[z],Object.keys(J).length===0&&delete n[V]}}}function I(){R(),a=!0,r!==s&&(r=s,d(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:x,disableUnusedAttributes:v}}function _g(i,e,t){let n;function s(f){n=f}function r(f,d){i.drawArrays(n,f,d),t.update(d,n,1)}function a(f,d,c){c!==0&&(i.drawArraysInstanced(n,f,d,c),t.update(d,n,c))}function l(f,d,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,d,0,c);let m=0;for(let g=0;g<c;g++)m+=d[g];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function yg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==kn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let S=_===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==pn&&_!==En&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function f(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",c=f(d);c!==d&&(Ye("WebGLRenderer:",d,"not supported, using",c,"instead."),d=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),o=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:o,maxTextureSize:y,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:w}}function Mg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Dn,l=new $e,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let g=u.length!==0||m||n!==0||s;return s=m,n=u.length,g},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){t=c(u,m,0)},this.setState=function(u,m,g){let o=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,h=i.get(u);if(!s||o===null||o.length===0||r&&!x)r?c(null):d();else{let v=r?0:n,b=v*4,M=h.clippingState||null;f.value=M,M=c(o,m,b,g);for(let T=0;T!==b;++T)M[T]=t[T];h.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function d(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,m,g,o){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=f.value,o!==!0||x===null){let h=g+y*4,v=m.matrixWorldInverse;l.getNormalMatrix(v),(x===null||x.length<h)&&(x=new Float32Array(h));for(let b=0,M=g;b!==y;++b,M+=4)a.copy(u[b]).applyMatrix4(v,l),a.normal.toArray(x,M),x[M+3]=a.constant}f.value=x,f.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var oa=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ht(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Zi});r.uniforms.tEquirect.value=t;let a=new ze(s,r),l=t.minFilter;return t.minFilter===Fn&&(t.minFilter=hn),new Os(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},rd=256,bg=3,Sg=20,Rd=256,Cd=16,wg=3,Tg=new q,Eg=new Ve,ml=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new ze(new ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Tg}=r,f=this._renderer;this._setSize(a);let d=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=f.autoClear,m=f.autoClearColor,g=f.autoClearDepth,o=f.autoClearStencil,y=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,y===null&&(e.background=f.getClearColor(Eg));let x=new Os(n,s,c);return x.position.copy(l),x.update(f,e),f.autoClear=u,f.autoClearColor=m,f.autoClearDepth=g,f.autoClearStencil=o,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rd,Yu(e))}_fromTexture(e,t){e.mapping===Ki||e.mapping===ks?this._setSize(e.image.length===0?rd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ad(e,!1,!1),n=Math.log2(e)-bg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ad(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ki||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=od()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=Rg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-wg)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{let f=l>0?Math.log2(t)+.5*Math.log2(6/(Rd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=f,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ad(i,e,t){return new oa(i,{minFilter:Fn,generateMipmaps:e,type:Bn,colorSpace:dr,depthBuffer:t})}function la(i,e,t){return new wn({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Qt,blending:Zi,depthTest:!1,depthWrite:!1})}function Ag(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rd}u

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
	`)}function Rg(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cd}},`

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
	`)}function Cg(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function od(){return la("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ld(){return la("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,g=!1){return m==null?null:g?a(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===Eo||g===Ao)if(e.has(m)){let o=e.get(m).texture;return l(o,m.mapping)}else{let o=m.image;if(o&&o.height>0){let y=new oa(o.height);return y.fromEquirectangularTexture(i,m),e.set(m,y),m.addEventListener("dispose",d),l(y.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,o=g===Eo||g===Ao,y=g===Ki||g===ks;if(o||y){let x=t.get(m),h=x!==void 0?x.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==h)return n===null&&(n=new ml(i)),x=o?n.fromEquirectangular(m,x):n.fromCubemap(m,x),x.texture.pmremVersion=m.pmremVersion,t.set(m,x),x.texture;if(x!==void 0)return x.texture;{let v=m.image;return o&&v&&v.height>0||y&&v&&f(v)?(n===null&&(n=new ml(i)),x=o?n.fromEquirectangular(m):n.fromCubemap(m),x.texture.pmremVersion=m.pmremVersion,t.set(m,x),m.addEventListener("dispose",c),x.texture):null}}}return m}function l(m,g){return g===Eo?m.mapping=Ki:g===Ao&&(m.mapping=ks),m}function f(m){let g=0,o=6;for(let y=0;y<o;y++)m[y]!==void 0&&g++;return g===o}function d(m){let g=m.target;g.removeEventListener("dispose",d);let o=e.get(g);o!==void 0&&(e.delete(g),o.dispose())}function c(m){let g=m.target;g.removeEventListener("dispose",c);let o=t.get(g);o!==void 0&&(t.delete(g),o.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lr("WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(o=>delete s[o]);function l(o){f(o.target)}function f(o){o.index!==null&&e.remove(o.index);for(let x in o.attributes)e.remove(o.attributes[x]);o.removeEventListener("dispose",l),delete s[o.id],a.unregister(o);let y=r.get(o);y&&(e.remove(y),r.delete(o)),n.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,t.memory.geometries--}function d(o,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function c(o){let y=o.attributes;for(let x in y)e.update(y[x],i.ARRAY_BUFFER)}function u(o){let y=o.index,x=o.attributes.position,h=0;if(x===void 0)return;let v=y!==null?y.array.length:x.array.length/3-1,b=x.count>=65535?br:Mr,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(y!==null){let _=y.array;h=y.version;for(let S=0,I=0;S<v;S+=3){let R=_[S+0],L=_[S+1],V=_[S+2];T[I++]=R,T[I++]=L,T[I++]=L,T[I++]=V,T[I++]=V,T[I++]=R}}else{h=x.version;for(let _=0,S=0;_<v;_+=3){let I=_+0,R=_+1,L=_+2;T[S++]=I,T[S++]=R,T[S++]=R,T[S++]=L,T[S++]=L,T[S++]=I}}M.version=h;let w=r.get(o);w&&e.remove(w),r.set(o,M)}function m(o){let y=r.get(o);if(y){let x=o.index;x!==null&&y.version<x.version&&u(o)}else u(o);return r.get(o)}function g(){for(let o in s){let y=s[o].deref();y!==void 0&&f(y)}}return{get:d,update:c,getWireframeAttribute:m,dispose:g}}function Dg(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function f(u,m){i.drawElements(n,m,r,u*a),t.update(m,n,1)}function d(u,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,u*a,g),t.update(m,n,g))}function c(u,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,g);let y=0;for(let x=0;x<g;x++)y+=m[x];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=c}function Ng(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ug(i,e,t){let n=new WeakMap,s=new Rt;function r(a,l,f){let d=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=c!==void 0?c.length:0,m=n.get(l);if(m===void 0||m.count!==u){let I=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",I)};m!==void 0&&m.texture.dispose();let g=l.morphAttributes.position!==void 0,o=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],h=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],b=0;g===!0&&(b=1),o===!0&&(b=2),y===!0&&(b=3);let M=l.attributes.position.count*b,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*T*4*u),_=new xr(w,M,T,u);_.type=En,_.needsUpdate=!0;let S=b*4;for(let R=0;R<u;R++){let L=x[R],V=h[R],J=v[R],z=M*T*4*R;for(let G=0;G<L.count;G++){let D=G*S;g===!0&&(s.fromBufferAttribute(L,G),w[z+D+0]=s.x,w[z+D+1]=s.y,w[z+D+2]=s.z,w[z+D+3]=0),o===!0&&(s.fromBufferAttribute(V,G),w[z+D+4]=s.x,w[z+D+5]=s.y,w[z+D+6]=s.z,w[z+D+7]=0),y===!0&&(s.fromBufferAttribute(J,G),w[z+D+8]=s.x,w[z+D+9]=s.y,w[z+D+10]=s.z,w[z+D+11]=J.itemSize===4?s.w:1)}}m={count:u,texture:_,size:new _e(M,T)},n.set(l,m),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let y=0;y<d.length;y++)g+=d[y];let o=l.morphTargetsRelative?1:1-g;f.getUniforms().setValue(i,"morphTargetBaseInfluence",o),f.getUniforms().setValue(i,"morphTargetInfluences",d)}f.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function zg(i,e,t,n,s){let r=new WeakMap;function a(d){let c=s.render.frame,u=d.geometry,m=e.get(d,u);if(r.get(m)!==c&&(e.update(m),r.set(m,c)),d.isInstancedMesh&&(d.hasEventListener("dispose",f)===!1&&d.addEventListener("dispose",f),r.get(d)!==c&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),r.set(d,c))),d.isSkinnedMesh){let g=d.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return m}function l(){r=new WeakMap}function f(d){let c=d.target;c.removeEventListener("dispose",f),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:l}}var Fg={[Mc]:"LINEAR_TONE_MAPPING",[bc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[wc]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function Og(i,e,t,n,s,r){let a=new vn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,f=null,d=null,c=new Ft;c.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new St([0,2,0,0,2,0],2));let u=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ze(c,u),g=new Yr(-1,1,1,-1,0,1),o=null,y=null,x=!1,h,v=null,b=[],M=!1;this.setSize=function(T,w){a.setSize(T,w),l!==null&&l.setSize(T,w),f!==null&&f.setSize(T,w);for(let _=0;_<b.length;_++){let S=b[_];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let w=a.width,_=a.height;b.length>0&&l===null&&(l=new vn(w,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),f=new vn(w,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&d===null&&(d=new di(w,_),r===!0&&(d.format=fi,d.type=$i)),a.dispose(),a.depthTexture=S?d:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<b.length;I++){let R=b[I];R.setSize&&R.setSize(w,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(d)}},this.begin=function(T,w){if(x||T.toneMapping===Jn&&b.length===0)return!1;if(v=w,w!==null){let _=w.width,S=w.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return M===!1&&T.setRenderTarget(a),h=T.toneMapping,T.toneMapping=Jn,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=h,x=!0;let _=a,S=l;for(let I=0;I<b.length;I++){let R=b[I];R.enabled!==!1&&(R.render(T,S,_,w),R.needsSwap!==!1&&(_=S,S=S===l?f:l))}if(o!==T.outputColorSpace||y!==T.toneMapping){o=T.outputColorSpace,y=T.toneMapping,u.defines={},ct.getTransfer(o)===_t&&(u.defines.SRGB_TRANSFER="");let I=Fg[y];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(m,g),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),c.dispose(),u.dispose()}}var Pd=new un,Id=new di(1,1),Ld=new Cr(1),Dd=new xr,Nd=new eo,Ud=new Rr,cd=[],hd=[],ud=new Float32Array(16),dd=new Float32Array(9),fd=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cd[s];if(r===void 0&&(r=new Float32Array(s),cd[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xl(i,e){let t=hd[e];t===void 0&&(t=new Int32Array(e),hd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;fd.set(n),i.uniformMatrix2fv(this.addr,!1,fd),Wt(t,n)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;dd.set(n),i.uniformMatrix3fv(this.addr,!1,dd),Wt(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;ud.set(n),i.uniformMatrix4fv(this.addr,!1,ud),Wt(t,n)}}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function vl(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vl(Id):r=Pd,t.setTexture2D(e||r,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nd,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vl(Ld):r=Ud,t.setTextureCube(e||r,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dd,s)}function sx(i){switch(i){case 5126:return Bg;case 35664:return kg;case 35665:return Hg;case 35666:return Gg;case 35674:return Vg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return $g;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,e){i.uniform1fv(this.addr,e)}function ax(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function ox(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function lx(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function cx(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hx(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ux(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dx(i,e){i.uniform1iv(this.addr,e)}function fx(i,e){i.uniform2iv(this.addr,e)}function px(i,e){i.uniform3iv(this.addr,e)}function mx(i,e){i.uniform4iv(this.addr,e)}function gx(i,e){i.uniform1uiv(this.addr,e)}function xx(i,e){i.uniform2uiv(this.addr,e)}function vx(i,e){i.uniform3uiv(this.addr,e)}function _x(i,e){i.uniform4uiv(this.addr,e)}function yx(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vl(Id):a=Pd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Mx(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nd,r[a])}function bx(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vl(Ld):a=Ud;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Sx(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dd,r[a])}function wx(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return dx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return vx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Sx}}var Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sx(t.type)}},Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},Jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function pd(i,e){i.seq.push(e),i.map[e.id]=e}function Tx(i,e,t){let n=i.name,s=n.length;for(Xc.lastIndex=0;;){let r=Xc.exec(n),a=Xc.lastIndex,l=r[1],f=r[2]==="]",d=r[3];if(f&&(l=l|0),d===void 0||d==="["&&a+2===s){pd(t,d===void 0?new Yc(l,i,e):new Zc(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new Jc(l),pd(t,u)),t=u}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),f=e.getUniformLocation(t,l.name);Tx(l,f,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],f=n[l.id];f.needsUpdate!==!1&&l.setValue(e,f.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function md(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ex=37297,Ax=0;function Rx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var gd=new $e;function Cx(i){ct._getMatrix(gd,ct.workingColorSpace,i);let e=`mat3( ${gd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case fr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(e),l)}else return r}function Px(i,e){let t=Cx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ix={[Mc]:"Linear",[bc]:"Reinhard",[Sc]:"Cineon",[wc]:"ACESFilmic",[Ec]:"AgX",[Ac]:"Neutral",[Tc]:"Custom"};function Lx(i,e){let t=Ix[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new q;function Dx(){ct.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),e=pl.y.toFixed(4),t=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function aa(i){return i!==""}function vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _d(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(i){return i.replace(Fx,Ox)}function Ox(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kc(t)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(i){return i.replace(Bx,kx)}function kx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Hx={[Jr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return Hx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vx={[ks]:"ENVMAP_MODE_REFRACTION"};function Wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xx={[Kr]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Du]:"ENVMAP_BLENDING_ADD"};function qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xx[i.combine]||"ENVMAP_BLENDING_NONE"}function Yx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,f=Gx(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Wx(t),u=qx(t),m=Nx(t),g=Ux(r),o=s.createProgram(),y,x,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),x.length>0&&(x+=`
`)):(y=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),x=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?Lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Px("linearToOutputTexel",t.outputColorSpace),Dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),a=Kc(a),a=vd(a,t),a=_d(a,t),l=Kc(l),l=vd(l,t),l=_d(l,t),a=yd(a),l=yd(l),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=h+y+a,b=h+x+l,M=md(s,s.VERTEX_SHADER,v),T=md(s,s.FRAGMENT_SHADER,b);s.attachShader(o,M),s.attachShader(o,T),t.index0AttributeName!==void 0?s.bindAttribLocation(o,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(o,0,"position"),s.linkProgram(o);function w(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(o)||"",V=s.getShaderInfoLog(M)||"",J=s.getShaderInfoLog(T)||"",z=L.trim(),G=V.trim(),D=J.trim(),B=!0,U=!0;if(s.getProgramParameter(o,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,o,M,T);else{let H=xd(s,M,"vertex"),X=xd(s,T,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(o,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+H+`
`+X)}else z!==""?Ye("WebGLProgram: Program Info Log:",z):(G===""||D==="")&&(U=!1);U&&(R.diagnostics={runnable:B,programLog:z,vertexShader:{log:G,prefix:y},fragmentShader:{log:D,prefix:x}})}s.deleteShader(M),s.deleteShader(T),_=new Gs(s,o),S=zx(s,o)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(o,Ex)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(o),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ax++,this.cacheKey=e,this.usedTimes=1,this.program=o,this.vertexShader=M,this.fragmentShader=T,this}var Zx=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jc(e),t.set(e,n)),n}},jc=class{constructor(e){this.id=Zx++,this.code=e,this.usedTimes=0}};function Jx(i){return i===Li||i===na||i===ia}function Kx(i,e,t,n,s,r){let a=new vr,l=new $c,f=new Set,d=[],c=new Map,u=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return f.add(_),_===0?"uv":`uv${_}`}function o(_,S,I,R,L,V){let J=R.fog,z=L.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||G,D),U=m[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let X=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,E=X!==void 0?X.length:0,F=0;z.morphAttributes.position!==void 0&&(F=1),z.morphAttributes.normal!==void 0&&(F=2),z.morphAttributes.color!==void 0&&(F=3);let k,N,P,W;if(U){let Le=$n[U];k=Le.vertexShader,N=Le.fragmentShader}else{k=_.vertexShader,N=_.fragmentShader;let Le=l.getVertexShaderStage(_),bt=l.getFragmentShaderStage(_);l.update(_,Le,bt),P=Le.id,W=bt.id}let j=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),ie=L.isInstancedMesh===!0,ce=L.isBatchedMesh===!0,de=!!_.map,xe=!!_.matcap,Ae=!!B,ne=Ae&&B.isPMREMTexture===!0,pe=!!_.aoMap,me=!!_.lightMap,Ie=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,Fe=!!_.displacementMap,Be=!!_.emissiveMap,it=!!_.metalnessMap,rt=!!_.roughnessMap,ut=_.anisotropy>0,$=_.clearcoat>0,Lt=_.diffuseRoughness>0,st=_.dispersion>0,wt=_.retroreflectivity>0,Re=_.iridescence>0,Dt=_.sheen>0,qe=_.transmission>0,Ke=ut&&!!_.anisotropyMap,O=$&&!!_.clearcoatMap,A=$&&!!_.clearcoatNormalMap,ee=$&&!!_.clearcoatRoughnessMap,ge=Lt&&!!_.diffuseRoughnessMap,ue=Re&&!!_.iridescenceMap,be=Re&&!!_.iridescenceThicknessMap,Ce=Dt&&!!_.sheenColorMap,ae=Dt&&!!_.sheenRoughnessMap,oe=!!_.specularMap,we=!!_.specularColorMap,Y=!!_.specularIntensityMap,le=qe&&!!_.transmissionMap,re=qe&&!!_.thicknessMap,Te=!!_.gradientMap,ye=!!_.alphaMap,Se=_.alphaTest>0,We=!!_.alphaHash,tt=!!_.extensions,ve=Jn;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Xe=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,et={shaderID:U,shaderType:_.type,shaderName:_.name,vertexShader:k,fragmentShader:N,defines:_.defines,customVertexShaderID:P,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:ce,batchingColor:ce&&L._colorsTexture!==null,instancing:ie,instancingColor:ie&&L.instanceColor!==null,instancingMorph:ie&&L.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:de,matcap:xe,envMap:Ae,envMapMode:Ae&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?Xe.length-1:null,envMapSize:ne?Xe[0].width:null,aoMap:pe,lightMap:me,bumpMap:Ie,normalMap:fe,displacementMap:Fe,emissiveMap:Be,normalMapObjectSpace:fe&&_.normalMapType===zu,normalMapTangentSpace:fe&&_.normalMapType===sa,packedNormalMap:fe&&_.normalMapType===sa&&Jx(_.normalMap.format),metalnessMap:it,roughnessMap:rt,anisotropy:ut,anisotropyMap:Ke,clearcoat:$,clearcoatMap:O,clearcoatNormalMap:A,clearcoatRoughnessMap:ee,diffuseRoughness:Lt,diffuseRoughnessMap:ge,dispersion:st,retroreflection:wt,iridescence:Re,iridescenceMap:ue,iridescenceThicknessMap:be,sheen:Dt,sheenColorMap:Ce,sheenRoughnessMap:ae,specularMap:oe,specularColorMap:we,specularIntensityMap:Y,transmission:qe,transmissionMap:le,thicknessMap:re,gradientMap:Te,opaque:_.transparent===!1&&_.blending===Ii&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:Se,alphaHash:We,combine:_.combine,mapUv:de&&g(_.map.channel),aoMapUv:pe&&g(_.aoMap.channel),lightMapUv:me&&g(_.lightMap.channel),bumpMapUv:Ie&&g(_.bumpMap.channel),normalMapUv:fe&&g(_.normalMap.channel),displacementMapUv:Fe&&g(_.displacementMap.channel),emissiveMapUv:Be&&g(_.emissiveMap.channel),metalnessMapUv:it&&g(_.metalnessMap.channel),roughnessMapUv:rt&&g(_.roughnessMap.channel),anisotropyMapUv:Ke&&g(_.anisotropyMap.channel),clearcoatMapUv:O&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ae&&g(_.sheenRoughnessMap.channel),specularMapUv:oe&&g(_.specularMap.channel),specularColorMapUv:we&&g(_.specularColorMap.channel),specularIntensityMapUv:Y&&g(_.specularIntensityMap.channel),transmissionMapUv:le&&g(_.transmissionMap.channel),thicknessMapUv:re&&g(_.thicknessMap.channel),alphaMapUv:ye&&g(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(fe||ut),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(de||ye),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:F,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:V.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:de&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:Be&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===dn,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:tt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&_.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return et.vertexUv1s=f.has(1),et.vertexUv2s=f.has(2),et.vertexUv3s=f.has(3),f.clear(),et}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(x(S,_),h(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function h(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=m[_.type],I;if(S){let R=$n[S];I=nd.clone(R.uniforms)}else I=_.uniforms;return I}function b(_,S){let I=c.get(S);return I!==void 0?++I.usedTimes:(I=new Yx(i,S,_,s),d.push(I),c.set(S,I)),I}function M(_){if(--_.usedTimes===0){let S=d.indexOf(_);d[S]=d[d.length-1],d.pop(),c.delete(_.cacheKey),_.destroy()}}function T(_){l.remove(_)}function w(){l.dispose()}return{getParameters:o,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:d,dispose:w}}function $x(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,f){i.get(a)[l]=f}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function l(m,g,o,y,x,h){let v=i[e];return v===void 0?(v={id:m.id,object:m,geometry:g,material:o,materialVariant:a(m),groupOrder:y,renderOrder:m.renderOrder,z:x,group:h},i[e]=v):(v.id=m.id,v.object=m,v.geometry=g,v.material=o,v.materialVariant=a(m),v.groupOrder=y,v.renderOrder=m.renderOrder,v.z=x,v.group=h),e++,v}function f(m,g,o,y,x,h,v){v.reversedDepth===!0&&(x=-x);let b=l(m,g,o,y,x,h);o.transmission>0?n.push(b):o.transparent===!0?s.push(b):t.push(b)}function d(m,g,o,y,x,h){let v=l(m,g,o,y,x,h);o.transmission>0?n.unshift(v):o.transparent===!0?s.unshift(v):t.unshift(v)}function c(m,g){t.length>1&&t.sort(m||jx),n.length>1&&n.sort(g||bd),s.length>1&&s.sort(g||bd)}function u(){for(let m=e,g=i.length;m<g;m++){let o=i[m];if(o.id===null)break;o.id=null,o.object=null,o.geometry=null,o.material=null,o.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:f,unshift:d,finish:u,sort:c}}function Qx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Sd,i.set(n,[a])):s>=r.length?(a=new Sd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new Ve};break;case"SpotLight":t={position:new q,direction:new q,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nv=0;function iv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sv(i){let e=new ev,t=tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new q);let s=new q,r=new ft,a=new ft;function l(d){let c=0,u=0,m=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let g=0,o=0,y=0,x=0,h=0,v=0,b=0,M=0,T=0,w=0,_=0,S=0,I=0,R=0;d.sort(iv);for(let V=0,J=d.length;V<J;V++){let z=d[V],G=z.color,D=z.intensity,B=z.distance,U=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Li?U=z.shadow.map.texture:U=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)c+=G.r*D,u+=G.g*D,m+=G.b*D;else if(z.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(z.sh.coefficients[H],D);R++}else if(z.isSunLight){let H=e.get(z);if(H.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let X=z.shadow,E=t.get(z);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[o]=E,n.sunShadowMap[o]=U;let F=X.getViewportCount();for(let k=0;k<F;k++)n.sunShadowMatrix[y+k]=X.getMatrix(k),n.sunShadowCascade[y+k]=X._cascadeData[k];y+=F,o++}n.sun[g]=H,g++}else if(z.isDirectionalLight){let H=e.get(z);if(H.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let X=z.shadow,E=t.get(z);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize=X.mapSize,n.directionalShadow[x]=E,n.directionalShadowMap[x]=U,n.directionalShadowMatrix[x]=z.shadow.matrix,T++}n.directional[x]=H,x++}else if(z.isSpotLight){let H=e.get(z);H.position.setFromMatrixPosition(z.matrixWorld),H.color.copy(G).multiplyScalar(D),H.distance=B,H.coneCos=Math.cos(z.angle),H.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),H.decay=z.decay,n.spot[v]=H;let X=z.shadow;if(z.map&&(n.spotLightMap[S]=z.map,S++,X.updateMatrices(z),z.castShadow&&I++),n.spotLightMatrix[v]=X.matrix,z.castShadow){let E=t.get(z);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize=X.mapSize,n.spotShadow[v]=E,n.spotShadowMap[v]=U,_++}v++}else if(z.isRectAreaLight){let H=e.get(z);H.color.copy(G).multiplyScalar(D),H.halfWidth.set(z.width*.5,0,0),H.halfHeight.set(0,z.height*.5,0),n.rectArea[b]=H,b++}else if(z.isPointLight){let H=e.get(z);if(H.color.copy(z.color).multiplyScalar(z.intensity),H.distance=z.distance,H.decay=z.decay,z.castShadow){let X=z.shadow,E=t.get(z);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize=X.mapSize,E.shadowCameraNear=X.camera.near,E.shadowCameraFar=X.camera.far,n.pointShadow[h]=E,n.pointShadowMap[h]=U,n.pointShadowMatrix[h]=z.shadow.matrix,w++}n.point[h]=H,h++}else if(z.isHemisphereLight){let H=e.get(z);H.skyColor.copy(z.color).multiplyScalar(D),H.groundColor.copy(z.groundColor).multiplyScalar(D),n.hemi[M]=H,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=m;let L=n.hash;(L.sunLength!==g||L.directionalLength!==x||L.pointLength!==h||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==M||L.numSunShadows!==o||L.numDirectionalShadows!==T||L.numPointShadows!==w||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==R)&&(n.sun.length=g,n.directional.length=x,n.spot.length=v,n.rectArea.length=b,n.point.length=h,n.hemi.length=M,n.sunShadow.length=o,n.sunShadowMap.length=o,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,L.sunLength=g,L.directionalLength=x,L.pointLength=h,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=M,L.numSunShadows=o,L.numDirectionalShadows=T,L.numPointShadows=w,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=R,n.version=nv++)}function f(d,c){let u=0,m=0,g=0,o=0,y=0,x=0,h=c.matrixWorldInverse;for(let v=0,b=d.length;v<b;v++){let M=d[v];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(h),u++}else if(M.isDirectionalLight){let T=n.directional[m];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),m++}else if(M.isSpotLight){let T=n.spot[o];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),o++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(h),a.identity(),r.copy(M.matrixWorld),r.premultiply(h),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(h),g++}else if(M.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(h),x++}}}return{setup:l,setupView:f,state:n}}function wd(i){let e=new sv(i),t=[],n=[],s=[];function r(u){c.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function f(){e.setup(t),s.sort((u,m)=>u.priority-m.priority||u.id-m.id)}function d(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:f,setupLightsView:d,pushLight:a,pushShadow:l}}function rv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new wd(i),e.set(s,[l])):r>=a.length?(l=new wd(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`,lv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],cv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Td=new ft,ra=new q,qc=new q;function hv(i,e,t){let n=new wi,s=new _e,r=new _e,a=new Rt,l=new fo,f=new po,d={},c=t.maxTextureSize,u={[Pi]:Qt,[Qt]:Pi,[dn]:dn},m=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:av,fragmentShader:ov}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let o=new Ft;o.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ze(o,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let h=this.type;this.render=function(w,_,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===fu&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Zi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=h!==this.type;J&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=w.length;z<G;z++){let D=w[z],B=D.shadow;if(B===void 0){Ye("WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let U=B.getFrameExtents();s.multiply(U),r.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/U.x),s.x=r.x*U.x,B.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/U.y),s.y=r.y*U.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||J===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Bs){if(D.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new vn(s.x,s.y,{format:Li,type:Bn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),B.map.texture.name=D.name+".shadowMap",B.map.depthTexture=new di(s.x,s.y,En),B.map.depthTexture.name=D.name+".shadowMapDepth",B.map.depthTexture.format=hi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Jt,B.map.depthTexture.magFilter=Jt}else D.isPointLight?(B.map=new oa(s.x),B.map.depthTexture=new Cr(s.x,On)):(B.map=new vn(s.x,s.y),B.map.depthTexture=new di(s.x,s.y,On)),B.map.depthTexture.name=D.name+".shadowMap",B.map.depthTexture.format=hi,this.type===Jr?(B.map.depthTexture.compareFunction=H?zc:Uc,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Jt,B.map.depthTexture.magFilter=Jt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();D.isPointLight!==!0&&B.updateMatrices(D,S);let E=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let F=0;F<X;F++){let k=B.getCamera(F);if(D.isPointLight){let N=B.camera,P=B.matrix,W=D.distance||N.far;W!==N.far&&(N.far=W,N.updateProjectionMatrix()),ra.setFromMatrixPosition(D.matrixWorld),N.position.copy(ra),qc.copy(N.position),qc.add(lv[F]),N.up.copy(cv[F]),N.lookAt(qc),N.updateMatrixWorld(),P.makeTranslation(-ra.x,-ra.y,-ra.z),Td.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Td,N.coordinateSystem,N.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,F),i.clear();else{F===0&&(i.setRenderTarget(B.map),i.clear());let N=B.getViewport(F);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),V.viewport(a)}n=B.getFrustum(F),M(_,S,k,D,E,this.type)}B.isPointLightShadow!==!0&&this.type===Bs&&v(B,S),B.needsUpdate=!1}h=this.type,x.needsUpdate=!1,i.setRenderTarget(I,R,L)};function v(w,_){let S=e.update(y);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new vn(s.x,s.y,{format:Li,type:Bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),m.uniforms.shadow_pass.value=w.map.depthTexture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,m,y,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,g,y,null)}function b(w,_,S,I){let R=null,L=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?f:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let V=R.uuid,J=_.uuid,z=d[V];z===void 0&&(z={},d[V]=z);let G=z[J];G===void 0&&(G=R.clone(),z[J]=G,_.addEventListener("dispose",T)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,I===Bs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=i.properties.get(R);V.light=S}return R}function M(w,_,S,I,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Bs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let z=e.update(w),G=w.material;if(Array.isArray(G)){let D=z.groups;for(let B=0,U=D.length;B<U;B++){let H=D[B],X=G[H.materialIndex];if(X&&X.visible){let E=b(w,X,I,L);w.onBeforeShadow(i,w,_,S,z,E,H),i.renderBufferDirect(S,null,z,E,w,H),w.onAfterShadow(i,w,_,S,z,E,H)}}}else if(G.visible){let D=b(w,G,I,L);w.onBeforeShadow(i,w,_,S,z,D,null),i.renderBufferDirect(S,null,z,D,w,null),w.onAfterShadow(i,w,_,S,z,D,null)}}let J=w.children;for(let z=0,G=J.length;z<G;z++)M(J[z],_,S,I,R,L)}function T(w){w.target.removeEventListener("dispose",T);for(let S in d){let I=d[S],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function uv(i,e){function t(){let Y=!1,le=new Rt,re=null,Te=new Rt(0,0,0,0);return{setMask:function(ye){re!==ye&&!Y&&(i.colorMask(ye,ye,ye,ye),re=ye)},setLocked:function(ye){Y=ye},setClear:function(ye,Se,We,tt,ve){ve===!0&&(ye*=tt,Se*=tt,We*=tt),le.set(ye,Se,We,tt),Te.equals(le)===!1&&(i.clearColor(ye,Se,We,tt),Te.copy(le))},reset:function(){Y=!1,re=null,Te.set(-1,0,0,0)}}}function n(){let Y=!1,le=!1,re=null,Te=null,ye=null;return{setReversed:function(Se){if(le!==Se){let We=e.get("EXT_clip_control");Se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),le=Se;let tt=ye;ye=null,this.setClear(tt)}},getReversed:function(){return le},setTest:function(Se){Se?Z(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Se){re!==Se&&!Y&&(i.depthMask(Se),re=Se)},setFunc:function(Se){if(le&&(Se=qu[Se]),Te!==Se){switch(Se){case Ga:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Se}},setLocked:function(Se){Y=Se},setClear:function(Se){ye!==Se&&(ye=Se,le&&(Se=1-Se),i.clearDepth(Se))},reset:function(){Y=!1,re=null,Te=null,ye=null,le=!1}}}function s(){let Y=!1,le=null,re=null,Te=null,ye=null,Se=null,We=null,tt=null,ve=null;return{setTest:function(Xe){Y||(Xe?Z(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Xe){le!==Xe&&!Y&&(i.stencilMask(Xe),le=Xe)},setFunc:function(Xe,et,Le){(re!==Xe||Te!==et||ye!==Le)&&(i.stencilFunc(Xe,et,Le),re=Xe,Te=et,ye=Le)},setOp:function(Xe,et,Le){(Se!==Xe||We!==et||tt!==Le)&&(i.stencilOp(Xe,et,Le),Se=Xe,We=et,tt=Le)},setLocked:function(Xe){Y=Xe},setClear:function(Xe){ve!==Xe&&(i.clearStencil(Xe),ve=Xe)},reset:function(){Y=!1,le=null,re=null,Te=null,ye=null,Se=null,We=null,tt=null,ve=null}}}let r=new t,a=new n,l=new s,f={},d=new WeakMap,c={},u={},m={},g=new WeakMap,o=[],y=null,x=!1,h=null,v=null,b=null,M=null,T=null,w=null,_=null,S=new Ve(0,0,0),I=0,R=!1,L=null,V=null,J=null,z=null,G=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,U=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=U>=1):H.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=U>=2);let X=null,E={},F=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),N=new Rt().fromArray(F),P=new Rt().fromArray(k);function W(Y,le,re,Te){let ye=new Uint8Array(4),Se=i.createTexture();i.bindTexture(Y,Se),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<re;We++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(le+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Se}let j={};j[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Z(i.DEPTH_TEST),a.setFunc(ws),Ie(!1),fe(gc),Z(i.CULL_FACE),pe(Zi);function Z(Y){c[Y]!==!0&&(i.enable(Y),c[Y]=!0)}function ie(Y){c[Y]!==!1&&(i.disable(Y),c[Y]=!1)}function ce(Y,le){return m[Y]!==le?(i.bindFramebuffer(Y,le),m[Y]=le,Y===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=le),Y===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=le),!0):!1}function de(Y,le){let re=o,Te=!1;if(Y){re=g.get(le),re===void 0&&(re=[],g.set(le,re));let ye=Y.textures;if(re.length!==ye.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,We=ye.length;Se<We;Se++)re[Se]=i.COLOR_ATTACHMENT0+Se;re.length=ye.length,Te=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Te=!0);Te&&i.drawBuffers(re)}function xe(Y){return y!==Y?(i.useProgram(Y),y=Y,!0):!1}let Ae={[Ji]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};Ae[xu]=i.MIN,Ae[vu]=i.MAX;let ne={[_u]:i.ZERO,[yu]:i.ONE,[Mu]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(Y,le,re,Te,ye,Se,We,tt,ve,Xe){if(Y===Zi){x===!0&&(ie(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),Y!==pu){if(Y!==h||Xe!==R){if((v!==Ji||T!==Ji)&&(i.blendEquation(i.FUNC_ADD),v=Ji,T=Ji),Xe)switch(Y){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.ONE,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xc:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",Y);break}b=null,M=null,w=null,_=null,S.set(0,0,0),I=0,h=Y,R=Xe}return}ye=ye||le,Se=Se||re,We=We||Te,(le!==v||ye!==T)&&(i.blendEquationSeparate(Ae[le],Ae[ye]),v=le,T=ye),(re!==b||Te!==M||Se!==w||We!==_)&&(i.blendFuncSeparate(ne[re],ne[Te],ne[Se],ne[We]),b=re,M=Te,w=Se,_=We),(tt.equals(S)===!1||ve!==I)&&(i.blendColor(tt.r,tt.g,tt.b,ve),S.copy(tt),I=ve),h=Y,R=!1}function me(Y,le){Y.side===dn?ie(i.CULL_FACE):Z(i.CULL_FACE);let re=Y.side===Qt;le&&(re=!re),Ie(re),Y.blending===Ii&&Y.transparent===!1?pe(Zi):pe(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Te=Y.stencilWrite;l.setTest(Te),Te&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Be(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(Y){L!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),L=Y)}function fe(Y){Y!==uu?(Z(i.CULL_FACE),Y!==V&&(Y===gc?i.cullFace(i.BACK):Y===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),V=Y}function Fe(Y){Y!==J&&(B&&i.lineWidth(Y),J=Y)}function Be(Y,le,re){Y?(Z(i.POLYGON_OFFSET_FILL),(z!==le||G!==re)&&(z=le,G=re,a.getReversed()&&(le=-le,re=-re),i.polygonOffset(le,re))):ie(i.POLYGON_OFFSET_FILL)}function it(Y){Y?Z(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function rt(Y){Y===void 0&&(Y=i.TEXTURE0+D-1),X!==Y&&(i.activeTexture(Y),X=Y)}function ut(Y,le,re){re===void 0&&(X===null?re=i.TEXTURE0+D-1:re=X);let Te=E[re];Te===void 0&&(Te={type:void 0,texture:void 0},E[re]=Te),(Te.type!==Y||Te.texture!==le)&&(X!==re&&(i.activeTexture(re),X=re),i.bindTexture(Y,le||j[Y]),Te.type=Y,Te.texture=le)}function $(){let Y=E[X];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function wt(){try{i.texSubImage2D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function Re(){try{i.texSubImage3D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function Ke(){try{i.texStorage2D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function O(){try{i.texStorage3D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function A(){try{i.texImage2D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function ee(){try{i.texImage3D(...arguments)}catch(Y){Ze("WebGLState:",Y)}}function ge(Y){return u[Y]!==void 0?u[Y]:i.getParameter(Y)}function ue(Y,le){u[Y]!==le&&(i.pixelStorei(Y,le),u[Y]=le)}function be(Y){N.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),N.copy(Y))}function Ce(Y){P.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),P.copy(Y))}function ae(Y,le){let re=d.get(le);re===void 0&&(re=new WeakMap,d.set(le,re));let Te=re.get(Y);Te===void 0&&(Te=i.getUniformBlockIndex(le,Y.name),i.uniformBlockBinding(le,Te,Te),re.set(Y,Te))}function oe(Y,le,re){let ye=d.get(le).get(Y);f[ye]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,re),f[ye]=re)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},X=null,E={},m={},f={},g=new WeakMap,o=[],y=null,x=!1,h=null,v=null,b=null,M=null,T=null,w=null,_=null,S=new Ve(0,0,0),I=0,R=!1,L=null,V=null,J=null,z=null,G=null,N.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Z,disable:ie,bindFramebuffer:ce,drawBuffers:de,useProgram:xe,setBlending:pe,setMaterial:me,setFlipSided:Ie,setCullFace:fe,setLineWidth:Fe,setPolygonOffset:Be,setScissorTest:it,activeTexture:rt,bindTexture:ut,unbindTexture:$,compressedTexImage2D:Lt,compressedTexImage3D:st,texImage2D:A,texImage3D:ee,pixelStorei:ue,getParameter:ge,updateUBOMapping:ae,uniformBlockBinding:oe,texStorage2D:Ke,texStorage3D:O,texSubImage2D:wt,texSubImage3D:Re,compressedTexSubImage2D:Dt,compressedTexSubImage3D:qe,scissor:be,viewport:Ce,reset:we}}function dv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new _e,c=new WeakMap,u=new Set,m,g=new WeakMap,o=new Set,y=new FinalizationRegistry(O=>o.delete(O)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(O,A){return x?new OffscreenCanvas(O,A):pr("canvas")}function v(O,A,ee){let ge=1,ue=Ke(O);if((ue.width>ee||ue.height>ee)&&(ge=ee/Math.max(ue.width,ue.height)),ge<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let be=Math.floor(ge*ue.width),Ce=Math.floor(ge*ue.height);m===void 0&&(m=h(be,Ce));let ae=A?h(be,Ce):m;return ae.width=be,ae.height=Ce,ae.getContext("2d").drawImage(O,0,0,be,Ce),Ye("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+be+"x"+Ce+")."),ae}else return"data"in O&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),O;return O}function b(O){return O.generateMipmaps}function M(O){i.generateMipmap(O)}function T(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(O,A,ee,ge,ue,be=!1){if(O!==null){if(i[O]!==void 0)return i[O];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ce;ge&&(Ce=e.get("EXT_texture_norm16"),Ce||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=A;if(A===i.RED&&(ee===i.FLOAT&&(ae=i.R32F),ee===i.HALF_FLOAT&&(ae=i.R16F),ee===i.UNSIGNED_BYTE&&(ae=i.R8),ee===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.R16_EXT),ee===i.SHORT&&Ce&&(ae=Ce.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.R8UI),ee===i.UNSIGNED_SHORT&&(ae=i.R16UI),ee===i.UNSIGNED_INT&&(ae=i.R32UI),ee===i.BYTE&&(ae=i.R8I),ee===i.SHORT&&(ae=i.R16I),ee===i.INT&&(ae=i.R32I)),A===i.RG&&(ee===i.FLOAT&&(ae=i.RG32F),ee===i.HALF_FLOAT&&(ae=i.RG16F),ee===i.UNSIGNED_BYTE&&(ae=i.RG8),ee===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RG16_EXT),ee===i.SHORT&&Ce&&(ae=Ce.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RG16UI),ee===i.UNSIGNED_INT&&(ae=i.RG32UI),ee===i.BYTE&&(ae=i.RG8I),ee===i.SHORT&&(ae=i.RG16I),ee===i.INT&&(ae=i.RG32I)),A===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),ee===i.UNSIGNED_INT&&(ae=i.RGB32UI),ee===i.BYTE&&(ae=i.RGB8I),ee===i.SHORT&&(ae=i.RGB16I),ee===i.INT&&(ae=i.RGB32I)),A===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ae=i.RGBA32UI),ee===i.BYTE&&(ae=i.RGBA8I),ee===i.SHORT&&(ae=i.RGBA16I),ee===i.INT&&(ae=i.RGBA32I)),A===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGB16_EXT),ee===i.SHORT&&Ce&&(ae=Ce.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),A===i.RGBA){let oe=be?fr:ct.getTransfer(ue);ee===i.FLOAT&&(ae=i.RGBA32F),ee===i.HALF_FLOAT&&(ae=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ae=oe===_t?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGBA16_EXT),ee===i.SHORT&&Ce&&(ae=Ce.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(O,A){let ee;return O?A===null||A===On||A===$i?ee=i.DEPTH24_STENCIL8:A===En?ee=i.DEPTH32F_STENCIL8:A===Hs&&(ee=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===On||A===$i?ee=i.DEPTH_COMPONENT24:A===En?ee=i.DEPTH_COMPONENT32F:A===Hs&&(ee=i.DEPTH_COMPONENT16),ee}function S(O,A){return b(O)===!0||O.isFramebufferTexture&&O.minFilter!==Jt&&O.minFilter!==hn?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function I(O){let A=new WeakRef(O);n.get(O).__ref=A,o.add(A),y.register(O,A,A)}function R(O){let A=n.get(O).__ref;A!==void 0&&(o.delete(A),y.unregister(A))}function L(O){J(O.target)}function V(O){z(O.target)}function J(O){O.removeEventListener("dispose",L),R(O),D(O),O.isVideoTexture&&c.delete(O),O.isHTMLTexture&&u.delete(O)}function z(O){O.removeEventListener("dispose",V),R(O),U(O)}function G(){for(let O of o){let A=O.deref();A!==void 0&&(A.isRenderTarget===!0?z(A):J(A))}o.clear(),u.clear()}function D(O){let A=n.get(O);if(A.__webglInit===void 0)return;let ee=O.source,ge=g.get(ee);if(ge){let ue=ge[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&B(O),Object.keys(ge).length===0&&g.delete(ee)}n.remove(O)}function B(O){let A=n.get(O);i.deleteTexture(A.__webglTexture);let ee=O.source,ge=g.get(ee);delete ge[A.__cacheKey],a.memory.textures--}function U(O){let A=n.get(O);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ee=O.depthTexture;if(ee&&ee.renderTarget===O&&J(ee),O.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(A.__webglFramebuffer[ue]))for(let be=0;be<A.__webglFramebuffer[ue].length;be++)i.deleteFramebuffer(A.__webglFramebuffer[ue][be]);else i.deleteFramebuffer(A.__webglFramebuffer[ue]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ue])}else{if(Array.isArray(A.__webglFramebuffer))for(let ue=0;ue<A.__webglFramebuffer.length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[ue]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ue=0;ue<A.__webglColorRenderbuffer.length;ue++)A.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ue]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ge=O.textures;for(let ue=0,be=ge.length;ue<be;ue++){let Ce=n.get(ge[ue]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(ge[ue])}n.remove(O)}let H=0;function X(){H=0}function E(){return H}function F(O){H=O}function k(){let O=H;return O>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,O}function N(O){let A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.mipmapsAutoUpdate),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function P(O,A){let ee=n.get(O);if(O.isVideoTexture&&Dt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ee.__version!==O.version){let ge=O.image;if(ge===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{me(ee,O,A);return}}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+A)}function W(O,A){let ee=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){me(ee,O,A);return}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+A)}function j(O,A){let ee=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){me(ee,O,A);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+A)}function Z(O,A){let ee=n.get(O);if(O.version>0&&ee.__version!==O.version){Ie(ee,O,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+A)}let ie={[Ja]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},ce={[Jt]:i.NEAREST,[Nu]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Ro]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},de={[Ou]:i.NEVER,[Fc]:i.ALWAYS,[Bu]:i.LESS,[Uc]:i.LEQUAL,[ku]:i.EQUAL,[zc]:i.GEQUAL,[Hu]:i.GREATER,[Gu]:i.NOTEQUAL};function xe(O,A){if(A.type===En&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===hn||A.magFilter===Ro||A.magFilter===$r||A.magFilter===Fn||A.minFilter===hn||A.minFilter===Ro||A.minFilter===$r||A.minFilter===Fn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,ie[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,ie[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,ie[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,ce[A.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,ce[A.minFilter]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,de[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Jt||A.minFilter!==$r&&A.minFilter!==Fn||A.type===En&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ae(O,A){let ee=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",L),I(A));let ge=A.source,ue=g.get(ge);ue===void 0&&(ue={},g.set(ge,ue));let be=N(A);if(be!==O.__cacheKey){ue[be]===void 0&&(ue[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),ue[be].usedTimes++;let Ce=ue[O.__cacheKey];Ce!==void 0&&(ue[O.__cacheKey].usedTimes--,Ce.usedTimes===0&&B(A)),O.__cacheKey=be,O.__webglTexture=ue[be].texture}return ee}function ne(O,A,ee){return Math.floor(Math.floor(O/ee)/A)}function pe(O,A,ee,ge){let be=O.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ee,ge,A.data);else{be.sort((Y,le)=>Y.start-le.start);let Ce=0;for(let Y=1;Y<be.length;Y++){let le=be[Ce],re=be[Y],Te=le.start+le.count,ye=ne(re.start,A.width,4),Se=ne(le.start,A.width,4);re.start<=Te+1&&ye===Se&&ne(re.start+re.count-1,A.width,4)===ye?le.count=Math.max(le.count,re.start+re.count-le.start):(++Ce,be[Ce]=re)}be.length=Ce+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Y=0,le=be.length;Y<le;Y++){let re=be[Y],Te=Math.floor(re.start/4),ye=Math.ceil(re.count/4),Se=Te%A.width,We=Math.floor(Te/A.width),tt=ye,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Se,We,tt,ve,ee,ge,A.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function me(O,A,ee){let ge=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=i.TEXTURE_3D);let ue=Ae(O,A),be=A.source;t.bindTexture(ge,O.__webglTexture,i.TEXTURE0+ee);let Ce=n.get(be);if(be.version!==Ce.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ve=ct.getPrimaries(ct.workingColorSpace),Xe=A.colorSpace===Hn?null:ct.getPrimaries(A.colorSpace),et=A.colorSpace===Hn||ve===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=v(A.image,!1,s.maxTextureSize);oe=qe(A,oe);let we=r.convert(A.format,A.colorSpace),Y=r.convert(A.type),le=w(A.internalFormat,we,Y,A.normalized,A.colorSpace,A.isVideoTexture);xe(ge,A);let re,Te=A.mipmaps,ye=A.isVideoTexture!==!0,Se=Ce.__version===void 0||ue===!0,We=be.dataReady,tt=S(A,oe);if(A.isDepthTexture)le=_(A.format===fi,A.type),Se&&(ye?t.texStorage2D(i.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,we,Y,null));else if(A.isDataTexture)if(Te.length>0){ye&&Se&&t.texStorage2D(i.TEXTURE_2D,tt,le,Te[0].width,Te[0].height);for(let ve=0,Xe=Te.length;ve<Xe;ve++)re=Te[ve],ye?We&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,re.width,re.height,we,Y,re.data):t.texImage2D(i.TEXTURE_2D,ve,le,re.width,re.height,0,we,Y,re.data);A.generateMipmaps=!1}else ye?(Se&&t.texStorage2D(i.TEXTURE_2D,tt,le,oe.width,oe.height),We&&pe(A,oe,we,Y)):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,we,Y,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ye&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,le,Te[0].width,Te[0].height,oe.depth);for(let ve=0,Xe=Te.length;ve<Xe;ve++)if(re=Te[ve],A.format!==kn)if(we!==null)if(ye){if(We)if(A.layerUpdates.size>0){let et=Wc(re.width,re.height,A.format,A.type);for(let Le of A.layerUpdates){let bt=re.data.subarray(Le*et/re.data.BYTES_PER_ELEMENT,(Le+1)*et/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Le,re.width,re.height,1,we,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,oe.depth,we,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,le,re.width,re.height,oe.depth,0,re.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,oe.depth,we,Y,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,le,re.width,re.height,oe.depth,0,we,Y,re.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ye&&Se&&t.texStorage2D(i.TEXTURE_2D,tt,le,Te[0].width,Te[0].height);for(let ve=0,Xe=Te.length;ve<Xe;ve++)re=Te[ve],A.format!==kn?we!==null?ye?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,re.width,re.height,we,re.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,le,re.width,re.height,0,re.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?We&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,re.width,re.height,we,Y,re.data):t.texImage2D(i.TEXTURE_2D,ve,le,re.width,re.height,0,we,Y,re.data)}else if(A.isDataArrayTexture)if(ye){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,le,oe.width,oe.height,oe.depth),We)if(A.layerUpdates.size>0){let ve=Wc(oe.width,oe.height,A.format,A.type);for(let Xe of A.layerUpdates){let et=oe.data.subarray(Xe*ve/oe.data.BYTES_PER_ELEMENT,(Xe+1)*ve/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,oe.width,oe.height,1,we,Y,et)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,Y,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,we,Y,oe.data);else if(A.isData3DTexture)ye?(Se&&t.texStorage3D(i.TEXTURE_3D,tt,le,oe.width,oe.height,oe.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,Y,oe.data)):t.texImage3D(i.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,we,Y,oe.data);else if(A.isFramebufferTexture){if(Se)if(ye)t.texStorage2D(i.TEXTURE_2D,tt,le,oe.width,oe.height);else{let ve=oe.width,Xe=oe.height;for(let et=0;et<tt;et++)t.texImage2D(i.TEXTURE_2D,et,le,ve,Xe,0,we,Y,null),ve>>=1,Xe>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ve=i.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),oe.parentNode!==ve){ve.appendChild(oe),u.add(A),ve.onpaint=Xe=>{let et=Xe.changedElements;for(let Le of u)et.includes(Le.image)&&(Le.needsUpdate=!0)},ve.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let et=i.RGBA,Le=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,Le,bt,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(ye&&Se){let ve=Ke(Te[0]);t.texStorage2D(i.TEXTURE_2D,tt,le,ve.width,ve.height)}for(let ve=0,Xe=Te.length;ve<Xe;ve++)re=Te[ve],ye?We&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,we,Y,re):t.texImage2D(i.TEXTURE_2D,ve,le,we,Y,re);A.generateMipmaps=!1}else if(ye){if(Se){let ve=Ke(oe);t.texStorage2D(i.TEXTURE_2D,tt,le,ve.width,ve.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Y,oe)}else t.texImage2D(i.TEXTURE_2D,0,le,we,Y,oe);b(A)&&A.mipmapsAutoUpdate===!0&&M(ge),Ce.__version=be.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Ie(O,A,ee){if(A.image.length!==6)return;let ge=Ae(O,A),ue=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ee);let be=n.get(ue);if(ue.version!==be.__version||ge===!0){t.activeTexture(i.TEXTURE0+ee);let Ce=ct.getPrimaries(ct.workingColorSpace),ae=A.colorSpace===Hn?null:ct.getPrimaries(A.colorSpace),oe=A.colorSpace===Hn||Ce===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let we=A.isCompressedTexture||A.image[0].isCompressedTexture,Y=A.image[0]&&A.image[0].isDataTexture,le=[];for(let Le=0;Le<6;Le++)!we&&!Y?le[Le]=v(A.image[Le],!0,s.maxCubemapSize):le[Le]=Y?A.image[Le].image:A.image[Le],le[Le]=qe(A,le[Le]);let re=le[0],Te=r.convert(A.format,A.colorSpace),ye=r.convert(A.type),Se=w(A.internalFormat,Te,ye,A.normalized,A.colorSpace),We=A.isVideoTexture!==!0,tt=be.__version===void 0||ge===!0,ve=ue.dataReady,Xe=S(A,re);xe(i.TEXTURE_CUBE_MAP,A);let et;if(A.isDepthTexture){if(Se=_(A.format===fi,A.type),tt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,re.width,re.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,re.width,re.height,0,Te,ye,null)}else if(we){We&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Se,re.width,re.height);for(let Le=0;Le<6;Le++){et=le[Le].mipmaps;for(let bt=0;bt<et.length;bt++){let Xt=et[bt];A.format!==kn?Te!==null?We?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt,0,0,Xt.width,Xt.height,Te,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt,Se,Xt.width,Xt.height,0,Xt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt,0,0,Xt.width,Xt.height,Te,ye,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt,Se,Xt.width,Xt.height,0,Te,ye,Xt.data)}}}else{if(et=A.mipmaps,We&&tt){et.length>0&&Xe++;let Le=Ke(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Se,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Y){We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,le[Le].width,le[Le].height,Te,ye,le[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,le[Le].width,le[Le].height,0,Te,ye,le[Le].data);for(let bt=0;bt<et.length;bt++){let xi=et[bt].image[Le].image;We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt+1,0,0,xi.width,xi.height,Te,ye,xi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt+1,Se,xi.width,xi.height,0,Te,ye,xi.data)}}else{We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Te,ye,le[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,Te,ye,le[Le]);for(let bt=0;bt<et.length;bt++){let Xt=et[bt];We?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt+1,0,0,Te,ye,Xt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,bt+1,Se,Te,ye,Xt.image[Le])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),be.__version=ue.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function fe(O,A,ee,ge,ue,be){let Ce=r.convert(ee.format,ee.colorSpace),ae=r.convert(ee.type),oe=w(ee.internalFormat,Ce,ae,ee.normalized,ee.colorSpace),we=n.get(A),Y=n.get(ee);if(Y.__renderTarget=A,!we.__hasExternalTextures){let le=Math.max(1,A.width>>be),re=Math.max(1,A.height>>be);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,be,oe,le,re,A.depth,0,Ce,ae,null):t.texImage2D(ue,be,oe,le,re,0,Ce,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Re(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ue,Y.__webglTexture,0,wt(A)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ue,Y.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(O,A,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){let ge=A.depthTexture,ue=ge&&ge.isDepthTexture?ge.type:null,be=_(A.stencilBuffer,ue),Ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(A),be,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(A),be,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,be,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,O)}else{let ge=A.textures;for(let ue=0;ue<ge.length;ue++){let be=ge[ue],Ce=r.convert(be.format,be.colorSpace),ae=r.convert(be.type),oe=w(be.internalFormat,Ce,ae,be.normalized,be.colorSpace);Re(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(A),oe,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(A),oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,oe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(O,A,ee){let ge=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(A.depthTexture);ue.__renderTarget=A;let be=ge?A.depthTexture.image[0]:A.depthTexture.image;(!ue.__webglTexture||be.width!==A.width||be.height!==A.height)&&(be.width=A.width,be.height=A.height,A.depthTexture.needsUpdate=!0),ge?Z(A.depthTexture,0):P(A.depthTexture,0);let Ce=ue.__webglTexture,ae=wt(A),oe=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,we=A.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===hi)Re(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,oe,Ce,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,we,oe,Ce,0);else if(A.depthTexture.format===fi)Re(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,oe,Ce,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,we,oe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(O){let A=n.get(O),ee=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){let ge=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){let ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",ue)};ge.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=ge}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let ge=0;ge<6;ge++)Be(A.__webglFramebuffer[ge],O,ge);else O.texture.mipmaps.length>0?Be(A.__webglFramebuffer[0],O,0):Be(A.__webglFramebuffer,O,0);else if(ee){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=i.createRenderbuffer(),Fe(A.__webglDepthbuffer[ge],O,!1);else{let ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,be)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Fe(A.__webglDepthbuffer,O,!1);else{let ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(O,A,ee){let ge=n.get(O);A!==void 0&&fe(ge.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&it(O)}function ut(O){let A=O.texture,ee=n.get(O),ge=n.get(A);O.addEventListener("dispose",V),I(O);let ue=O.textures,be=O.isWebGLCubeRenderTarget===!0,Ce=ue.length>1;if(Ce||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=A.version,a.memory.textures++),be){ee.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0){ee.__webglFramebuffer[ae]=[];for(let oe=0;oe<A.mipmaps.length;oe++)ee.__webglFramebuffer[ae][oe]=i.createFramebuffer()}else ee.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ae=0;ae<A.mipmaps.length;ae++)ee.__webglFramebuffer[ae]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ae=0,oe=ue.length;ae<oe;ae++){let we=n.get(ue[ae]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&Re(O)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ae=0;ae<ue.length;ae++){let oe=ue[ae];ee.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ae]);let we=r.convert(oe.format,oe.colorSpace),Y=r.convert(oe.type),le=w(oe.internalFormat,we,Y,oe.normalized,oe.colorSpace,O.isXRRenderTarget===!0),re=wt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,le,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(ee.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),xe(i.TEXTURE_CUBE_MAP,A);for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)fe(ee.__webglFramebuffer[ae][oe],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,oe);else fe(ee.__webglFramebuffer[ae],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);b(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ae=0,oe=ue.length;ae<oe;ae++){let we=ue[ae],Y=n.get(we),le=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(le=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Y.__webglTexture),xe(le,we),fe(ee.__webglFramebuffer,O,we,i.COLOR_ATTACHMENT0+ae,le,0),b(we)&&M(le)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ae=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,ge.__webglTexture),xe(ae,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)fe(ee.__webglFramebuffer[oe],O,A,i.COLOR_ATTACHMENT0,ae,oe);else fe(ee.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,ae,0);b(A)?M(ae):A.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&it(O)}function $(O){let A=O.textures;for(let ee=0,ge=A.length;ee<ge;ee++){let ue=A[ee];if(b(ue)&&ue.mipmapsAutoUpdate===!0){let be=T(O),Ce=n.get(ue).__webglTexture;t.bindTexture(be,Ce),M(be),t.unbindTexture()}}}let Lt=[];function st(O){if(O.samples>0){if(Re(O)===!1){let A=O.textures,ee=O.width,ge=O.height,ue=i.COLOR_BUFFER_BIT,be=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(O),ae=A.length>1;if(ae)for(let we=0;we<A.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<A.length;we++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let Y=n.get(A[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,ee,ge,0,0,ee,ge,ue,i.NEAREST),f===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+we),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Lt.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let we=0;we<A.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let Y=n.get(A[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&f){let A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function wt(O){return Math.min(s.maxSamples,O.samples)}function Re(O){let A=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Dt(O){let A=a.render.frame;c.get(O)!==A&&(c.set(O,A),O.update())}function qe(O,A){let ee=O.colorSpace,ge=O.format,ue=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ee!==dr&&ee!==Hn&&(ct.getTransfer(ee)===_t?(ge!==kn||ue!==pn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",ee)),A}function Ke(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(d.width=O.naturalWidth||O.width,d.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(d.width=O.displayWidth,d.height=O.displayHeight):(d.width=O.width,d.height=O.height),d}this.allocateTextureUnit=k,this.resetTextureUnits=X,this.getTextureUnits=E,this.setTextureUnits=F,this.setTexture2D=P,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=Z,this.rebindTextures=rt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Re,this.dispose=G}function fv(i,e){function t(n,s=Hn){let r,a=ct.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return i.BYTE;if(n===Pc)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===kn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===No)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===ea||n===ta)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===Fo||n===Oo||n===Bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===na||n===Xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ko||n===Ho)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vo)return r.COMPRESSED_R11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Yo||n===Zo||n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===ia||n===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wn({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",f=1,d=null,c=null,u=null,m=null,g=null,o=null,y=typeof XRWebGLBinding<"u",x=new Qc,h={},v=t.getContextAttributes(),b=null,M=null,T=[],w=[],_=new _e,S=null,I=null,R=new $t;R.viewport=new Rt;let L=new $t;L.viewport=new Rt;let V=[R,L],J=new To,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let P=T[N];return P===void 0&&(P=new Rs,T[N]=P),P.getTargetRaySpace()},this.getControllerGrip=function(N){let P=T[N];return P===void 0&&(P=new Rs,T[N]=P),P.getGripSpace()},this.getHand=function(N){let P=T[N];return P===void 0&&(P=new Rs,T[N]=P),P.getHandSpace()};function D(N){let P=w.indexOf(N.inputSource);if(P===-1)return;let W=T[P];W!==void 0&&(W.update(N.inputSource,N.frame,d||a),W.dispatchEvent({type:N.type,data:N.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",U);for(let N=0;N<T.length;N++){let P=w[N];P!==null&&(w[N]=null,T[N].disconnect(P))}z=null,G=null,x.reset();for(let N in h)delete h[N];if(e.setRenderTarget(b),g=null,m=null,u=null,s=null,M=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),I!==null){let N=I.camera;N.fov=I.fov,N.zoom=I.zoom,N.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){l=N,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(N){d=N},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return o},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,j=null,Z=null;v.depth&&(Z=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=v.stencil?fi:hi,j=v.stencil?$i:On);let ie={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(ie),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),M=new vn(m.textureWidth,m.textureHeight,{format:kn,type:pn,depthTexture:new di(m.textureWidth,m.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let W={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new vn(g.framebufferWidth,g.framebufferHeight,{format:kn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(f),d=null,a=await s.requestReferenceSpace(l),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(N){for(let P=0;P<N.removed.length;P++){let W=N.removed[P],j=w.indexOf(W);j>=0&&(w[j]=null,T[j].disconnect(W))}for(let P=0;P<N.added.length;P++){let W=N.added[P],j=w.indexOf(W);if(j===-1){for(let ie=0;ie<T.length;ie++)if(ie>=w.length){w.push(W),j=ie;break}else if(w[ie]===null){w[ie]=W,j=ie;break}if(j===-1)break}let Z=T[j];Z&&Z.connect(W)}}function H(N,P){P===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(P.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let P=N.near,W=N.far;x.texture!==null&&(x.depthNear>0&&(P=x.depthNear),x.depthFar>0&&(W=x.depthFar)),J.near=L.near=R.near=P,J.far=L.far=R.far=W,(z!==J.near||G!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),z=J.near,G=J.far),J.layers.mask=N.layers.mask|6,R.layers.mask=J.layers.mask&-5,L.layers.mask=J.layers.mask&-3;let j=N.parent,Z=J.cameras;H(J,j);for(let ie=0;ie<Z.length;ie++)H(Z[ie],j);J.projectionMatrix.copy(R.projectionMatrix),J.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&N.isPerspectiveCamera&&(I={camera:N,fov:N.fov,zoom:N.zoom}),X(N,J,j)};function X(N,P,W){W===null?N.matrix.copy(P.matrixWorld):(N.matrix.copy(W.matrixWorld),N.matrix.invert(),N.matrix.multiply(P.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=gr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(m===null&&g===null))return f},this.setFoveation=function(N){f=N,m!==null&&(m.fixedFoveation=N),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(J)},this.getCameraTexture=function(N){return h[N]};let E=null;function F(N,P){if(c=P.getViewerPose(d||a),o=P,c!==null){let W=c.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let j=!1;W.length!==J.cameras.length&&(J.cameras.length=0,j=!0);for(let de=0;de<W.length;de++){let xe=W[de],Ae=null;if(g!==null)Ae=g.getViewport(xe);else{let pe=u.getViewSubImage(m,xe);Ae=pe.viewport,de===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let ne=V[de];ne===void 0&&(ne=new $t,ne.layers.enable(de),ne.viewport=new Rt,V[de]=ne),ne.matrix.fromArray(xe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(xe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),de===0&&(J.matrix.copy(ne.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),j===!0&&J.cameras.push(ne)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let de=u.getDepthInformation(W[0]);de&&de.isValid&&de.texture&&x.init(de,s.renderState)}if(Z&&Z.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let de=0;de<W.length;de++){let xe=W[de].camera;if(xe){let Ae=h[xe];Ae||(Ae=new Pr,h[xe]=Ae);let ne=u.getCameraImage(xe);Ae.sourceTexture=ne}}}}for(let W=0;W<T.length;W++){let j=w[W],Z=T[W];j!==null&&Z!==void 0&&Z.update(j,P,d||a)}E&&E(N,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),o=null}let k=new Ed;k.setAnimationLoop(F),this.setAnimationLoop=function(N){E=N},this.dispose=function(){}}},gv=new ft,zd=new $e;zd.set(-1,0,0,0,1,0,0,0,1);function xv(i,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function n(x,h){h.color.getRGB(x.fogColor.value,Hc(i)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,v,b,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),u(x,h)):h.isMeshPhongMaterial?(r(x,h),c(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),m(x,h),h.isMeshPhysicalMaterial&&g(x,h,M)):h.isMeshMatcapMaterial?(r(x,h),o(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),y(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&l(x,h)):h.isPointsMaterial?f(x,h,v,b):h.isSpriteMaterial?d(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Qt&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Qt&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let v=e.get(h),b=v.envMap,M=v.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(zd),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function l(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function f(x,h,v,b){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*v,x.scale.value=b*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function d(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function c(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function u(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function m(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function g(x,h,v){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Qt&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function o(x,h){h.matcap&&(x.matcap.value=h.matcap)}function y(x,h){let v=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,e,t,n){let s={},r={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,s[v.id])}function l(v,b){let M=s[v.id];M===void 0&&(o(v),M=f(v),s[v.id]=M,v.addEventListener("dispose",x));let T=b.program;n.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function f(v){let b=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function d(v){let b=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,_=M.length;w<_;w++){let S=M[w];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)c(S[I],w,I,T);else c(S,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,b,M,T){if(m(v,b,M,T)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let I=0;I<_.length;I++){let R=_[I],L=y(R,!0);u(R,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function m(v,b,M,T){let w=v.value,_=b+"_"+M;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);let S=T[_],I=!1;for(let R=0;R<w.length;R++)g(w[R],S,R)===!0&&(I=!0);return I}return g(w,T,_)}function g(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function o(v){let b=v.uniforms,M=0,T=16;for(let _=0,S=b.length;_<S;_++){let I=Array.isArray(b[_])?b[_]:[b[_]];for(let R=0,L=I.length;R<L;R++){let V=I[R],J=Array.isArray(V.value)?V.value:[V.value],z=Array.isArray(b[_])||Array.isArray(V.value),G=M;for(let B=0,U=J.length;B<U;B++){let H=J[B],X=y(H,z),E=M%T,F=E%X.boundary,k=E+F;M+=F,k!==0&&T-k<X.storage&&(M+=T-k),B===0&&(G=M),M+=X.storage}let D=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new D((M-G)/Float32Array.BYTES_PER_ELEMENT),V.__offset=G}}let w=M%T;return w>0&&(M+=T-w),v.__size=M,v.__cache={},this}function y(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(v){let b=v.target;b.removeEventListener("dispose",x),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:h}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function yv(){return Kn===null&&(Kn=new Er(_v,16,16,Li,Bn),Kn.name="DFG_LUT",Kn.minFilter=hn,Kn.magFilter=hn,Kn.wrapS=Xn,Kn.wrapT=Xn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var gl=class{constructor(e={}){let{canvas:t=Vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:d=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:g=pn}=e;this.isWebGLRenderer=!0;let o;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");o=n.getContextAttributes().alpha}else o=a;let y=g,x=new Set([Uo,No,Do]),h=new Set([pn,On,Hs,$i,Po,Io]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,w=null,_=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,V=null,J=null,z=null,G=null;this._outputColorSpace=Zt;let D=0,B=0,U=null,H=-1,X=null,E=new Rt,F=new Rt,k=null,N=new Ve(0),P=0,W=t.width,j=t.height,Z=1,ie=null,ce=null,de=new Rt(0,0,W,j),xe=new Rt(0,0,W,j),Ae=!1,ne=new wi,pe=new to,me=!1,Ie=!1,fe=new ft,Fe=new q,Be=new Rt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ut(){return U===null?Z:1}let $=n;function Lt(C,K){return t.getContext(C,K)}let st,wt,Re,Dt,qe,Ke,O,A,ee,ge,ue,be,Ce,ae,oe,we,Y,le,re,Te,ye,Se,We;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:f,preserveDrawingBuffer:d,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Le,!1),$===null){let K="webgl2";if($=Lt(K,C),$===null)throw Lt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(C){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ze("WebGLRenderer: "+C.message),C}function tt(){st=new Ig($),st.init(),ye=new fv($,st),wt=new yg($,st,e,ye),Re=new uv($,st),wt.reversedDepthBuffer&&m&&Re.buffers.depth.setReversed(!0),J=$.createFramebuffer(),z=$.createFramebuffer(),G=$.createFramebuffer(),Dt=new Ng($),qe=new $x,Ke=new dv($,st,Re,qe,wt,ye,Dt),O=new Pg(R),A=new zp($),Se=new vg($,A),ee=new Lg($,A,Dt,Se),ge=new zg($,ee,A,Se,Dt),le=new Ug($,wt,Ke),oe=new Mg(qe),ue=new Kx(R,O,st,wt,Se,oe),be=new xv(R,qe),Ce=new Qx,ae=new rv(st),Y=new xg(R,O,Re,ge,o,f),we=new hv(R,ge,wt),We=new vv($,Dt,wt,Re),re=new _g($,st,Dt),Te=new Dg($,st,Dt),Dt.programs=ue.programs,R.capabilities=wt,R.extensions=st,R.properties=qe,R.renderLists=Ce,R.shadowMap=we,R.state=Re,R.info=Dt}y!==pn&&(I=new Og(y,t.width,t.height,l,s,r));let ve=new eh(R,$);this.xr=ve,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=st.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=st.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(W,j,!1))},this.getSize=function(C){return C.set(W,j)},this.setSize=function(C,K,se=!0){if(ve.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,j=K,t.width=Math.floor(C*Z),t.height=Math.floor(K*Z),se===!0&&(t.style.width=C+"px",t.style.height=K+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(W*Z,j*Z).floor()},this.setDrawingBufferSize=function(C,K,se){W=C,j=K,Z=se,t.width=Math.floor(C*se),t.height=Math.floor(K*se),this.setViewport(0,0,C,K)},this.setEffects=function(C){if(y===pn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let K=0;K<C.length;K++)if(C[K].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(de)},this.setViewport=function(C,K,se,Q){C.isVector4?de.set(C.x,C.y,C.z,C.w):de.set(C,K,se,Q),Re.viewport(E.copy(de).multiplyScalar(ut()).round())},this.getScissor=function(C){return C.copy(xe)},this.setScissor=function(C,K,se,Q){C.isVector4?xe.set(C.x,C.y,C.z,C.w):xe.set(C,K,se,Q),Re.scissor(F.copy(xe).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(C){Re.setScissorTest(Ae=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){ce=C},this.getClearColor=function(C){return C.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,se=!0){let Q=0;if(C){let te=!1;if(U!==null){let Pe=U.texture.format;te=x.has(Pe)}if(te){let Pe=U.texture.type,Oe=h.has(Pe),Ee=Y.getClearColor(),Ne=Y.getClearAlpha(),Ge=Ee.r,Qe=Ee.g,ot=Ee.b;Oe?(v[0]=Ge,v[1]=Qe,v[2]=ot,v[3]=Ne,$.clearBufferuiv($.COLOR,0,v)):(b[0]=Ge,b[1]=Qe,b[2]=ot,b[3]=Ne,$.clearBufferiv($.COLOR,0,b))}else Q|=$.COLOR_BUFFER_BIT}K&&(Q|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&$.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),V=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Y.dispose(),Ce.dispose(),ae.dispose(),Ke.dispose(),qe.dispose(),O.dispose(),ge.dispose(),ee.dispose(),Se.dispose(),We.dispose(),ue.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",xh),ve.removeEventListener("sessionend",vh),zi.stop()};function Xe(C){C.preventDefault(),mr("WebGLRenderer: Context Lost."),L=!0}function et(){mr("WebGLRenderer: Context Restored."),L=!1;let C=Dt.autoReset,K=we.enabled,se=we.autoUpdate,Q=we.needsUpdate,te=we.type;tt(),Dt.autoReset=C,we.enabled=K,we.autoUpdate=se,we.needsUpdate=Q,we.type=te}function Le(C){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function bt(C){let K=C.target;K.removeEventListener("dispose",bt),Xt(K)}function Xt(C){xi(C),qe.remove(C)}function xi(C){let K=qe.get(C).programs;K!==void 0&&(K.forEach(function(se){ue.releaseProgram(se)}),C.isShaderMaterial&&ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,se,Q,te,Pe){K===null&&(K=it);let Oe=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ee=yf(C,K,se,Q,te);Re.setMaterial(Q,Oe);let Ne=se.index,Ge=1;if(Q.wireframe===!0){if(Ne=ee.getWireframeAttribute(se),Ne===void 0)return;Ge=2}let Qe=se.drawRange,ot=se.attributes.position,ke=Qe.start*Ge,lt=(Qe.start+Qe.count)*Ge;Pe!==null&&(ke=Math.max(ke,Pe.start*Ge),lt=Math.min(lt,(Pe.start+Pe.count)*Ge)),Ne!==null?(ke=Math.max(ke,0),lt=Math.min(lt,Ne.count)):ot!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,ot.count));let kt=lt-ke;if(kt<0||kt===1/0)return;Se.setup(te,Q,Ee,se,Ne);let Et,Tt=re;if(Ne!==null&&(Et=A.get(Ne),Tt=Te,Tt.setIndex(Et)),te.isMesh)Q.wireframe===!0?(Re.setLineWidth(Q.wireframeLinewidth*ut()),Tt.setMode($.LINES)):Tt.setMode($.TRIANGLES);else if(te.isLine){let tn=Q.linewidth;tn===void 0&&(tn=1),Re.setLineWidth(tn*ut()),te.isLineSegments?Tt.setMode($.LINES):te.isLineLoop?Tt.setMode($.LINE_LOOP):Tt.setMode($.LINE_STRIP)}else te.isPoints?Tt.setMode($.POINTS):te.isSprite&&Tt.setMode($.TRIANGLES);if(te.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Tt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let tn=te._multiDrawStarts,He=te._multiDrawCounts,ln=te._multiDrawCount,mt=Ne?A.get(Ne).bytesPerElement:1,Fi=qe.get(Q).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)Fi.setValue($,"_gl_DrawID",nn),Tt.render(tn[nn]/mt,He[nn])}else if(te.isInstancedMesh)Tt.renderInstances(ke,kt,te.count);else if(se.isInstancedBufferGeometry){let tn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,He=Math.min(se.instanceCount,tn);Tt.renderInstances(ke,kt,He)}else Tt.render(ke,kt)};function gh(C,K,se,Q){V!==null&&C.isNodeMaterial&&V.setObject(Q,C),me===!0&&oe.setState(C,se,!1),C.transparent===!0&&C.side===dn&&C.forceSinglePass===!1?(C.side=Qt,C.needsUpdate=!0,Ks(C,K,Q),C.side=Pi,C.needsUpdate=!0,Ks(C,K,Q),C.side=dn):Ks(C,K,Q)}this.compile=function(C,K,se=null){se===null&&(se=C),V!==null&&V.renderStart(C,K,se),w=ae.get(se),w.init(K),S.push(w),se.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),C!==se&&C.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),w.setupLights(),V!==null&&V.updateLights(w.state.lightsArray),Ie=this.localClippingEnabled,me=oe.init(this.clippingPlanes,Ie),me===!0&&oe.setGlobalState(this.clippingPlanes,K),V!==null&&we.render(w.state.shadowsArray,se,K);let Q=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Pe=te.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){let Ee=Pe[Oe];gh(Ee,se,K,te),Q.add(Ee)}else gh(Pe,se,K,te),Q.add(Pe)}),w=S.pop(),V!==null&&V.renderEnd(),Q},this.compileAsync=function(C,K,se=null){let Q=this.compile(C,K,se);return new Promise(te=>{function Pe(){if(Q.forEach(function(Oe){let Ne=qe.get(Oe).currentProgram;(Ne===void 0||Ne.isReady())&&Q.delete(Oe)}),Q.size===0){te(C);return}setTimeout(Pe,10)}st.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Rl=null;function vf(C){Rl&&Rl(C)}function xh(){zi.stop()}function vh(){zi.start()}let zi=new Ed;zi.setAnimationLoop(vf),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(C){Rl=C,ve.setAnimationLoop(C),C===null?zi.stop():zi.start()},ve.addEventListener("sessionstart",xh),ve.addEventListener("sessionend",vh),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(C,K);let se=ve.enabled===!0&&ve.isPresenting===!0,Q=I!==null&&(U===null||se)&&I.begin(R,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(K),K=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,K,U),w=ae.get(C,S.length),w.init(K),w.state.textureUnits=Ke.getTextureUnits(),S.push(w),fe.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?pe.setFromArrayCamera(K):ne.setFromProjectionMatrix(fe,bn,K.reversedDepth),Ie=this.localClippingEnabled,me=oe.init(this.clippingPlanes,Ie),T=Ce.get(C,_.length),T.init(),_.push(T),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Oe=R.xr.getDepthSensingMesh();Oe!==null&&Cl(Oe,K,-1/0,R.sortObjects)}Cl(C,K,0,R.sortObjects),T.finish(),V!==null&&V.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(ie,ce),rt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,rt&&Y.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),me===!0&&oe.beginShadows();let te=w.state.shadowsArray;if(we.render(te,C,K),me===!0&&oe.endShadows(),(Q&&I.hasRenderPass())===!1){let Oe=T.opaque,Ee=T.transmissive;if(w.setupLights(),K.isArrayCamera){let Ne=K.cameras;if(Ee.length>0)for(let Ge=0,Qe=Ne.length;Ge<Qe;Ge++){let ot=Ne[Ge];yh(Oe,Ee,C,ot)}rt&&Y.render(C);for(let Ge=0,Qe=Ne.length;Ge<Qe;Ge++){let ot=Ne[Ge];_h(T,C,ot,ot.viewport)}}else Ee.length>0&&yh(Oe,Ee,C,K),rt&&Y.render(C),_h(T,C,K)}U!==null&&B===0&&(Ke.updateMultisampleRenderTarget(U),Ke.updateRenderTargetMipmap(U)),Q&&I.end(R),C.isScene===!0&&C.onAfterRender(R,C,K),Se.resetDefaultState(),H=-1,X=null,S.pop(),S.length>0?(w=S[S.length-1],Ke.setTextureUnits(w.state.textureUnits),me===!0&&oe.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,V!==null&&V.renderEnd()};function Cl(C,K,se,Q){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Oe=K.isArrayCamera?pe:ne;if(!C.frustumCulled||C.intersectsFrustum(Oe)){Q&&Be.setFromMatrixPosition(C.matrixWorld).applyMatrix4(fe);let Ee=ge.update(C),Ne=C.material;Ne.visible&&T.push(C,Ee,Ne,se,Be.z,null,K)}}else if(C.isMesh||C.isLine||C.isPoints){let Oe=K.isArrayCamera?pe:ne;if(!C.frustumCulled||C.intersectsFrustum(Oe)){let Ee=ge.update(C),Ne=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Be.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Be.copy(Ee.boundingSphere.center)),Be.applyMatrix4(C.matrixWorld).applyMatrix4(fe)),Array.isArray(Ne)){let Ge=Ee.groups;for(let Qe=0,ot=Ge.length;Qe<ot;Qe++){let ke=Ge[Qe],lt=Ne[ke.materialIndex];lt&&lt.visible&&T.push(C,Ee,lt,se,Be.z,ke,K)}}else Ne.visible&&T.push(C,Ee,Ne,se,Be.z,null,K)}}}let Pe=C.children;for(let Oe=0,Ee=Pe.length;Oe<Ee;Oe++)Cl(Pe[Oe],K,se,Q)}function _h(C,K,se,Q){let{opaque:te,transmissive:Pe,transparent:Oe}=C;w.setupLightsView(se),me===!0&&oe.setGlobalState(R.clippingPlanes,se),Q&&Re.viewport(E.copy(Q)),te.length>0&&ha(te,K,se),Pe.length>0&&ha(Pe,K,se),Oe.length>0&&ha(Oe,K,se),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function yh(C,K,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let ke=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new vn(1,1,{generateMipmaps:!0,type:ke?Bn:pn,minFilter:Fn,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Pe=w.state.transmissionRenderTarget[Q.id],Oe=Q.viewport||E;Pe.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Ne=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(N),P=R.getClearAlpha(),P<1&&R.setClearColor(16777215,.5),R.clear(),rt&&Y.render(se);let Qe=R.toneMapping;R.toneMapping=Jn;let ot=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),me===!0&&oe.setGlobalState(R.clippingPlanes,Q),ha(C,se,Q),Ke.updateMultisampleRenderTarget(Pe),Ke.updateRenderTargetMipmap(Pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let lt=0,kt=K.length;lt<kt;lt++){let Et=K[lt],{object:Tt,geometry:tn,material:He,group:ln}=Et;if(He.side===dn&&Tt.layers.test(Q.layers)){let mt=He.side;He.side=Qt,He.needsUpdate=!0,Mh(Tt,se,Q,tn,He,ln),He.side=mt,He.needsUpdate=!0,ke=!0}}ke===!0&&(Ke.updateMultisampleRenderTarget(Pe),Ke.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Ee,Ne,Ge),R.setClearColor(N,P),ot!==void 0&&(Q.viewport=ot),R.toneMapping=Qe}function ha(C,K,se){let Q=K.isScene===!0?K.overrideMaterial:null;for(let te=0,Pe=C.length;te<Pe;te++){let Oe=C[te],{object:Ee,geometry:Ne,group:Ge}=Oe,Qe=Oe.material;Qe.allowOverride===!0&&Q!==null&&(Qe=Q),Ee.layers.test(se.layers)&&Mh(Ee,K,se,Ne,Qe,Ge)}}function Mh(C,K,se,Q,te,Pe){V!==null&&te.isNodeMaterial&&V.setObject(C,te),C.onBeforeRender(R,K,se,Q,te,Pe),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(R,K,se,Q,C,Pe),te.transparent===!0&&te.side===dn&&te.forceSinglePass===!1?(te.side=Qt,te.needsUpdate=!0,R.renderBufferDirect(se,K,Q,te,C,Pe),te.side=Pi,te.needsUpdate=!0,R.renderBufferDirect(se,K,Q,te,C,Pe),te.side=dn):R.renderBufferDirect(se,K,Q,te,C,Pe),C.onAfterRender(R,K,se,Q,te,Pe)}function bh(C){let K=0;for(let se of C)se.texture!==null&&K++;return K}function Ks(C,K,se){K.isScene!==!0&&(K=it);let Q=qe.get(C),te=w.state.lights,Pe=w.state.shadowsArray,Oe=te.state.version,Ee=ue.getParameters(C,te.state,Pe,K,se,w.state.lightProbeGridArray),Ne=ue.getProgramCacheKey(Ee),Ge=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?K.environment:null,Q.fog=K.fog;let Qe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=O.get(C.envMap||Q.environment,Qe),Q.envMapRotation=Q.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",bt),Ge=new Map,Q.programs=Ge,Q.programVariants=new Map);let ot=Ge.get(Ne);if(ot!==void 0){if(Q.currentProgram===ot&&Q.lightsStateVersion===Oe)return wh(C,Ee),ot}else Ee.uniforms=ue.getUniforms(C),V!==null&&C.isNodeMaterial&&V.build(C,se,Ee),C.onBeforeCompile(Ee,R),ot=ue.acquireProgram(Ee,Ne),Ge.set(Ne,ot),Q.uniforms=Ee.uniforms;let ke=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=oe.uniform),wh(C,Ee),Q.needsLights=bf(C),Q.lightsStateVersion=Oe,Q.needsLights&&(ke.ambientLightColor.value=te.state.ambient,ke.lightProbe.value=te.state.probe,ke.sunLights.value=te.state.sun,ke.sunLightShadows.value=te.state.sunShadow,ke.directionalLights.value=te.state.directional,ke.directionalLightShadows.value=te.state.directionalShadow,ke.spotLights.value=te.state.spot,ke.spotLightShadows.value=te.state.spotShadow,ke.rectAreaLights.value=te.state.rectArea,ke.ltc_1.value=te.state.rectAreaLTC1,ke.ltc_2.value=te.state.rectAreaLTC2,ke.pointLights.value=te.state.point,ke.pointLightShadows.value=te.state.pointShadow,ke.hemisphereLights.value=te.state.hemi,ke.sunShadowMatrix.value=te.state.sunShadowMatrix,ke.sunShadowCascade.value=te.state.sunShadowCascade,ke.directionalShadowMatrix.value=te.state.directionalShadowMatrix,ke.spotLightMatrix.value=te.state.spotLightMatrix,ke.spotLightMap.value=te.state.spotLightMap,ke.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=bh(w.state.lightProbeGridArray),Q.currentProgram=ot,Q.uniformsList=null,ot}function _f(C,K,se,Q,te){let Pe=qe.get(C),Oe=Pe.currentProgram.id+","+Q+","+te,Ee=Pe.programVariants.get(Oe);return Ee===void 0?(Ee=Ks(C,K,se),Pe.programVariants.set(Oe,Ee)):(Pe.currentProgram=Ee,Pe.uniformsList=null,Pe.outputColorSpace=Q,Pe.toneMapping=te),Ee}function Sh(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=Gs.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function wh(C,K){let se=qe.get(C);se.outputColorSpace=K.outputColorSpace,se.batching=K.batching,se.batchingColor=K.batchingColor,se.instancing=K.instancing,se.instancingColor=K.instancingColor,se.instancingMorph=K.instancingMorph,se.skinning=K.skinning,se.morphTargets=K.morphTargets,se.morphNormals=K.morphNormals,se.morphColors=K.morphColors,se.morphTargetsCount=K.morphTargetsCount,se.numClippingPlanes=K.numClippingPlanes,se.numIntersection=K.numClipIntersection,se.vertexAlphas=K.vertexAlphas,se.vertexTangents=K.vertexTangents,se.toneMapping=K.toneMapping}function yf(C,K,se,Q,te){K.isScene!==!0&&(K=it),Ke.resetTextureUnits();let Pe=K.fog,Oe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?K.environment:null,Ee=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ct.workingColorSpace,Ne=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ge=O.get(Q.envMap||Oe,Ne),Qe=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ot=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ke=!!se.morphAttributes.position,lt=!!se.morphAttributes.normal,kt=!!se.morphAttributes.color,Et=Jn;Q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Et=R.toneMapping);let Tt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,tn=Tt!==void 0?Tt.length:0,He=qe.get(Q),ln=w.state.lights;if(me===!0&&(Ie===!0||C!==X)){let Ct=C===X&&Q.id===H;oe.setState(Q,C,Ct)}let mt=!1,Fi=!1;Q.version===He.__version?He.needsLights&&He.lightsStateVersion!==ln.state.version||te.isBatchedMesh&&He.batching===!1||!te.isBatchedMesh&&He.batching===!0||te.isBatchedMesh&&He.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&He.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&He.instancing===!1||!te.isInstancedMesh&&He.instancing===!0||te.isSkinnedMesh&&He.skinning===!1||!te.isSkinnedMesh&&He.skinning===!0||te.isInstancedMesh&&He.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&He.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&He.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&He.instancingMorph===!1&&te.morphTexture!==null||He.envMap!==Ge||Q.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==oe.numPlanes||He.numIntersection!==oe.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==ot||He.morphTargets!==ke||He.morphNormals!==lt||He.morphColors!==kt||He.morphTargetsCount!==tn||He.numLightProbeGrids!==bh(w.state.lightProbeGridArray)?mt=!0:(He.outputColorSpace!==Ee||He.toneMapping!==Et)&&(Fi=!0):(mt=!0,He.__version=Q.version);let nn=He.currentProgram;(mt===!0||Fi===!0)&&(nn=Fi===!0?_f(Q,K,te,Ee,Et):Ks(Q,K,te),V&&Q.isNodeMaterial&&V.onUpdateProgram(Q,nn,He));let ua=!1,vi=!1,Oi=!1,dt=nn.getUniforms(),Kt=He.uniforms;if(Re.useProgram(nn.program)&&(ua=!0,vi=!0,Oi=!0),Q.id!==H&&(H=Q.id,vi=!0),ua||X!==C){Re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),dt.setValue($,"projectionMatrix",C.projectionMatrix),dt.setValue($,"viewMatrix",C.matrixWorldInverse);let qt=dt.map.cameraPosition;qt!==void 0&&qt.setValue($,Fe.setFromMatrixPosition(C.matrixWorld)),wt.logarithmicDepthBuffer&&dt.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&dt.setValue($,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,vi=!0,Oi=!0)}if(He.needsLights&&(ln.state.sunShadowMap.length>0&&dt.setValue($,"sunShadowMap",ln.state.sunShadowMap,Ke),ln.state.directionalShadowMap.length>0&&dt.setValue($,"directionalShadowMap",ln.state.directionalShadowMap,Ke),ln.state.spotShadowMap.length>0&&dt.setValue($,"spotShadowMap",ln.state.spotShadowMap,Ke),ln.state.pointShadowMap.length>0&&dt.setValue($,"pointShadowMap",ln.state.pointShadowMap,Ke)),te.isSkinnedMesh){dt.setOptional($,te,"bindMatrix"),dt.setOptional($,te,"bindMatrixInverse");let Ct=te.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),dt.setValue($,"boneTexture",Ct.boneTexture,Ke))}te.isBatchedMesh&&(dt.setOptional($,te,"batchingTexture"),dt.setValue($,"batchingTexture",te._matricesTexture,Ke),dt.setOptional($,te,"batchingIdTexture"),dt.setValue($,"batchingIdTexture",te._indirectTexture,Ke),dt.setOptional($,te,"batchingColorTexture"),te._colorsTexture!==null&&dt.setValue($,"batchingColorTexture",te._colorsTexture,Ke));let Cn=se.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&le.update(te,se,nn),(vi||He.receiveShadow!==te.receiveShadow)&&(He.receiveShadow=te.receiveShadow,dt.setValue($,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&K.environment!==null&&(Kt.envMapIntensity.value=K.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=yv()),vi){if(dt.setValue($,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&Mf(Kt,Oi),Pe&&Q.fog===!0&&be.refreshFogUniforms(Kt,Pe),be.refreshMaterialUniforms(Kt,Q,Z,j,w.state.transmissionRenderTarget[C.id]),He.needsLights&&He.numLightProbeGrids>0){let Ct=M,qt=0;for(let ni of w.state.lightProbeGridArray)ni.texture!==null&&(Ct.textures[qt]=ni.texture,Ct.min[qt]=ni.boundingBox.min,Ct.max[qt]=ni.boundingBox.max,Ct.resolution[qt]=ni.resolution,qt++);for(let ni in Ct)Ct[ni].length=qt;Kt.probesSH.value=Ct.textures,Kt.probesMin.value=Ct.min,Kt.probesMax.value=Ct.max,Kt.probesResolution.value=Ct.resolution}Gs.upload($,Sh(He),Kt,Ke)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Gs.upload($,Sh(He),Kt,Ke),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&dt.setValue($,"center",te.center),dt.setValue($,"modelViewMatrix",te.modelViewMatrix),dt.setValue($,"normalMatrix",te.normalMatrix),dt.setValue($,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Ct=Q.uniformsGroups;for(let qt=0,ni=Ct.length;qt<ni;qt++){let Eh=Ct[qt];We.update(Eh,nn),We.bind(Eh,nn)}}return nn}function Mf(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.sunLights.needsUpdate=K,C.sunLightShadows.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function bf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,K,se){let Q=qe.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),qe.get(C.texture).__webglTexture=K,qe.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let se=qe.get(C);se.__webglFramebuffer=K,se.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,se=0){U=C,D=K,B=se;let Q=null,te=!1,Pe=!1;if(C){let Ee=qe.get(C);if(Ee.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer($.FRAMEBUFFER,Ee.__webglFramebuffer),E.copy(C.viewport),F.copy(C.scissor),k=C.scissorTest,Re.viewport(E),Re.scissor(F),Re.setScissorTest(k),H=-1;return}else if(Ee.__webglFramebuffer===void 0)Ke.setupRenderTarget(C);else if(Ee.__hasExternalTextures)Ke.rebindTextures(C,qe.get(C.texture).__webglTexture,qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Qe=C.depthTexture;if(Ee.__boundDepthTexture!==Qe){if(Qe!==null&&qe.has(Qe)&&(C.width!==Qe.image.width||C.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(C)}}let Ne=C.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let Ge=qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[K])?Q=Ge[K][se]:Q=Ge[K],te=!0):C.samples>0&&Ke.useMultisampledRTT(C)===!1?Q=qe.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?Q=Ge[se]:Q=Ge,E.copy(C.viewport),F.copy(C.scissor),k=C.scissorTest}else E.copy(de).multiplyScalar(Z).floor(),F.copy(xe).multiplyScalar(Z).floor(),k=Ae;if(se!==0&&(Q=J),Re.bindFramebuffer($.FRAMEBUFFER,Q)&&Re.drawBuffers(C,Q),Re.viewport(E),Re.scissor(F),Re.setScissorTest(k),te){let Ee=qe.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ee.__webglTexture,se)}else if(Pe){let Ee=K;for(let Ne=0;Ne<C.textures.length;Ne++){let Ge=qe.get(C.textures[Ne]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ne,Ge.__webglTexture,se,Ee)}}else if(C!==null&&se!==0){let Ee=qe.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ee.__webglTexture,se)}H=-1};function Th(C){let K=qe.get(C);return(K.__readFormat!==C.format||K.__readType!==C.type)&&(K.__readFormat=C.format,K.__readType=C.type,K.__formatReadable=wt.textureFormatReadable(C.format),K.__typeReadable=wt.textureTypeReadable(C.type)),K}this.readRenderTargetPixels=function(C,K,se,Q,te,Pe,Oe,Ee=0){if(!(C&&C.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Re.bindFramebuffer($.FRAMEBUFFER,Ne);try{let Ge=C.textures[Ee],Qe=Ge.format,ot=Ge.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ee);let ke=Th(Ge);if(ke.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-Q&&se>=0&&se<=C.height-te&&$.readPixels(K,se,Q,te,ye.convert(Qe),ye.convert(ot),Pe)}finally{let Ge=U!==null?qe.get(U).__webglFramebuffer:null;Re.bindFramebuffer($.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,K,se,Q,te,Pe,Oe,Ee=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(K>=0&&K<=C.width-Q&&se>=0&&se<=C.height-te){Re.bindFramebuffer($.FRAMEBUFFER,Ne);let Ge=C.textures[Ee],Qe=Ge.format,ot=Ge.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ee);let ke=Th(Ge);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,lt),$.bufferData($.PIXEL_PACK_BUFFER,Pe.byteLength,$.STREAM_READ),$.readPixels(K,se,Q,te,ye.convert(Qe),ye.convert(ot),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let kt=U!==null?qe.get(U).__webglFramebuffer:null;Re.bindFramebuffer($.FRAMEBUFFER,kt);let Et=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Xu($,Et,4),$.bindBuffer($.PIXEL_PACK_BUFFER,lt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Pe),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(lt),$.deleteSync(Et),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,se=0){let Q=Math.pow(2,-se),te=Math.floor(C.image.width*Q),Pe=Math.floor(C.image.height*Q),Oe=K!==null?K.x:0,Ee=K!==null?K.y:0;Ke.setTexture2D(C,0),$.copyTexSubImage2D($.TEXTURE_2D,se,0,0,Oe,Ee,te,Pe),Re.unbindTexture()},this.copyTextureToTexture=function(C,K,se=null,Q=null,te=0,Pe=0){let Oe,Ee,Ne,Ge,Qe,ot,ke,lt,kt,Et=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if(se!==null)Oe=se.max.x-se.min.x,Ee=se.max.y-se.min.y,Ne=se.isBox3?se.max.z-se.min.z:1,Ge=se.min.x,Qe=se.min.y,ot=se.isBox3?se.min.z:0;else{let dt=Math.pow(2,-te);Oe=Math.floor(Et.width*dt),Ee=Math.floor(Et.height*dt),C.isDataArrayTexture?Ne=Et.depth:C.isData3DTexture?Ne=Math.floor(Et.depth*dt):Ne=1,Ge=0,Qe=0,ot=0}Q!==null?(ke=Q.x,lt=Q.y,kt=Q.z):(ke=0,lt=0,kt=0);let Tt=ye.convert(K.format),tn=ye.convert(K.type),He;K.isData3DTexture?(Ke.setTexture3D(K,0),He=$.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ke.setTexture2DArray(K,0),He=$.TEXTURE_2D_ARRAY):(Ke.setTexture2D(K,0),He=$.TEXTURE_2D),Re.activeTexture($.TEXTURE0),Re.pixelStorei($.UNPACK_FLIP_Y_WEBGL,K.flipY),Re.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Re.pixelStorei($.UNPACK_ALIGNMENT,K.unpackAlignment);let ln=Re.getParameter($.UNPACK_ROW_LENGTH),mt=Re.getParameter($.UNPACK_IMAGE_HEIGHT),Fi=Re.getParameter($.UNPACK_SKIP_PIXELS),nn=Re.getParameter($.UNPACK_SKIP_ROWS),ua=Re.getParameter($.UNPACK_SKIP_IMAGES);Re.pixelStorei($.UNPACK_ROW_LENGTH,Et.width),Re.pixelStorei($.UNPACK_IMAGE_HEIGHT,Et.height),Re.pixelStorei($.UNPACK_SKIP_PIXELS,Ge),Re.pixelStorei($.UNPACK_SKIP_ROWS,Qe),Re.pixelStorei($.UNPACK_SKIP_IMAGES,ot);let vi=C.isDataArrayTexture||C.isData3DTexture,Oi=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let dt=qe.get(C),Kt=qe.get(K),Cn=qe.get(dt.__renderTarget),Ct=qe.get(Kt.__renderTarget);Re.bindFramebuffer($.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Re.bindFramebuffer($.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let qt=0;qt<Ne;qt++)vi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,qe.get(C).__webglTexture,te,ot+qt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,qe.get(K).__webglTexture,Pe,kt+qt)),$.blitFramebuffer(Ge,Qe,Ge+Oe,Qe+Ee,ke,lt,ke+Oe,lt+Ee,$.DEPTH_BUFFER_BIT,$.NEAREST);Re.bindFramebuffer($.READ_FRAMEBUFFER,null),Re.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||qe.has(C)){let dt=qe.get(C),Kt=qe.get(K);Re.bindFramebuffer($.READ_FRAMEBUFFER,z),Re.bindFramebuffer($.DRAW_FRAMEBUFFER,G);for(let Cn=0;Cn<Ne;Cn++)vi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dt.__webglTexture,te,ot+Cn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,dt.__webglTexture,te),Oi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Kt.__webglTexture,Pe,kt+Cn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Kt.__webglTexture,Pe),te!==0?$.blitFramebuffer(Ge,Qe,Ge+Oe,Qe+Ee,ke,lt,ke+Oe,lt+Ee,$.COLOR_BUFFER_BIT,$.NEAREST):Oi?$.copyTexSubImage3D(He,Pe,ke,lt,kt+Cn,Ge,Qe,Oe,Ee):$.copyTexSubImage2D(He,Pe,ke,lt,Ge,Qe,Oe,Ee);Re.bindFramebuffer($.READ_FRAMEBUFFER,null),Re.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Oi?C.isDataTexture||C.isData3DTexture?$.texSubImage3D(He,Pe,ke,lt,kt,Oe,Ee,Ne,Tt,tn,Et.data):K.isCompressedArrayTexture?$.compressedTexSubImage3D(He,Pe,ke,lt,kt,Oe,Ee,Ne,Tt,Et.data):$.texSubImage3D(He,Pe,ke,lt,kt,Oe,Ee,Ne,Tt,tn,Et):C.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Pe,ke,lt,Oe,Ee,Tt,tn,Et.data):C.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Pe,ke,lt,Et.width,Et.height,Tt,Et.data):$.texSubImage2D($.TEXTURE_2D,Pe,ke,lt,Oe,Ee,Tt,tn,Et);Re.pixelStorei($.UNPACK_ROW_LENGTH,ln),Re.pixelStorei($.UNPACK_IMAGE_HEIGHT,mt),Re.pixelStorei($.UNPACK_SKIP_PIXELS,Fi),Re.pixelStorei($.UNPACK_SKIP_ROWS,nn),Re.pixelStorei($.UNPACK_SKIP_IMAGES,ua),Pe===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&$.generateMipmap(He),Re.unbindTexture()},this.initRenderTarget=function(C){qe.get(C).__webglFramebuffer===void 0&&Ke.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ke.setTextureCube(C,0):C.isData3DTexture?Ke.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ke.setTexture2DArray(C,0):Ke.setTexture2D(C,0),Re.unbindTexture()},this.resetState=function(){D=0,B=0,U=null,Re.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var p={U:{uNight:{value:0},uWet:{value:0},uSky:{value:new Ve("#88aacc")},uTime:{value:0}}},Ue=(i,e,t)=>i<e?e:i>t?t:i,je=(i,e,t)=>i+(e-i)*t,he=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),jn=(i,e)=>Math.floor(he(i,e+1)),xt=i=>i[Math.floor(Math.random()*i.length)],Qi=(i,e,t)=>{let n=Ue((t-i)/(e-i),0,1);return n*n*(3-2*n)};function en(i,e){let t=(e-i)%(Math.PI*2);return t>Math.PI&&(t-=2*Math.PI),t<-Math.PI&&(t+=2*Math.PI),t}var th=20241203;function mn(){return th=th*1664525+1013904223>>>0,th/4294967296}var Je=(i,e)=>i+mn()*(e-i),Qn=i=>i[Math.floor(mn()*i.length)];var Me=i=>i*100-600,yt=i=>i===6?11:7;function es(i,e){return e>=9&&i<=4?"port":i<=1?"beach":i>=10&&e<=1?"lake":i>=8&&e<=3?"hills":i>=8&&e>=8?"slums":i>=4&&i<=7&&e>=4&&e<=7?"downtown":"suburb"}function Fd(i,e){let t=Math.floor((i+600)/100),n=Math.floor((e+600)/100);return i>606?"desert":i<-606?"beach":e<-606?"mountain":e>606?"forest":es(Ue(t,0,11),Ue(n,0,11))}var nh={port:"Harbor Works",beach:"Sandy Shores",lake:"Lake Verde",hills:"Verde Hills",slums:"La Ceniza",downtown:"Downtown",suburb:"Palm Grove",desert:"Mesa Desert",mountain:"Sierra Norte",forest:"Pinewood"},Mt=i=>Ue(Math.round((i+600)/100),0,12);function Ws(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,f=new Ft;f.morphTargetsRelative=l;let d=0;for(let c=0;c<i.length;++c){let u=i[c],m=0,g=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let o in u.attributes){if(!n.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+o+'" attribute exists among all geometries, or in none of them.'),null;r[o]===void 0&&(r[o]=[]),r[o].push(u.attributes[o]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let o in u.morphAttributes){if(!s.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[o].length!==i[0].morphAttributes[o].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+o+'" morph attribute.'),null;a[o]===void 0&&(a[o]=[]),a[o].push(u.morphAttributes[o]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let o;if(t)o=u.index.count;else if(u.attributes.position!==void 0)o=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;f.addGroup(d,o,c),d+=o}}if(t){let c=0,u=[];for(let m=0;m<i.length;++m){let g=i[m].index;for(let o=0;o<g.count;++o)u.push(g.getX(o)+c);c+=i[m].attributes.position.count}f.setIndex(u)}for(let c in r){let u=Od(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;f.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u!==0){f.morphAttributes=f.morphAttributes||{},f.morphAttributes[c]=[];for(let m=0;m<u;++m){let g=[];for(let y=0;y<a[c].length;++y)g.push(a[c][y][m]);let o=Od(g);if(!o)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;f.morphAttributes[c].push(o)}}}return f}function Od(i){let e,t,n,s=-1,r=0;for(let d=0;d<i.length;++d){let c=i[d];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),l=new Gt(a,t,n),f=0;for(let d=0;d<i.length;++d){let c=i[d];if(c.isInterleavedBufferAttribute){let u=f/t;for(let m=0,g=c.count;m<g;m++)for(let o=0;o<t;o++){let y=c.getComponent(m,o);l.setComponent(m+u,o,y)}}else a.set(c.array,f);f+=c.count*t}return s!==void 0&&(l.gpuType=s),l}var ei=[{id:"apartment",name:"Safehouse Apartment",bi:3,bj:5,w:26,d:22,h:22,col:12167322,mk:4891647,icon:"\u{1F3E0}",sign:"APARTMENTS"},{id:"garage",name:"Modshop Garage",bi:2,bj:6,w:30,d:22,h:8,col:7043720,mk:16756768,icon:"\u{1F527}",sign:"MODSHOP"},{id:"gun",name:"Bullseye Arms",bi:3,bj:7,w:24,d:18,h:7,col:8014394,mk:16728128,icon:"\u{1F52B}",sign:"BULLSEYE ARMS"},{id:"clothes",name:"Threadz Clothing",bi:2,bj:4,w:24,d:18,h:8,col:13073050,mk:13660415,icon:"\u{1F455}",sign:"THREADZ"},{id:"store",name:"QuickMart",bi:4,bj:8,w:24,d:16,h:6,col:3971674,mk:4259728,icon:"\u{1F6D2}",sign:"QUICKMART 24H"},{id:"bank",name:"Costa Verde Bank",bi:5,bj:5,w:44,d:34,h:20,col:14209728,mk:16765514,icon:"\u{1F3E6}",sign:"COSTA BANK"},{id:"police",name:"Police Station",bi:6,bj:3,w:34,d:24,h:12,col:3824282,mk:4227327,icon:"\u{1F693}",sign:"POLICE DEPT"},{id:"hospital",name:"St. Marta Hospital",bi:7,bj:8,w:40,d:28,h:16,col:15265006,mk:16736384,icon:"\u{1F3E5}",sign:"HOSPITAL"},{id:"spray",name:"Spray & Go",bi:5,bj:8,w:22,d:16,h:6,col:15253536,mk:3203296,icon:"\u{1F3A8}",sign:"SPRAY & GO"},{id:"race",name:"Street Race Start",bi:4,bj:2,w:10,d:8,h:4,col:3355443,mk:16777215,icon:"\u{1F3C1}",sign:"RACE"},{id:"gas",name:"Gas Station",bi:6,bj:1,w:16,d:10,h:5,col:12595248,mk:16744496,icon:"\u26FD",sign:"FUEL"}];function ts(i){let e=(Me(i.bi)+Me(i.bi+1))/2,t=Me(i.bj)+yt(i.bj)+4.5;return{x:e,z:t}}function ih(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ei(n);return s.colorSpace=Zt,s.anisotropy=4,s}function Bd(i,e,t="#fff"){return ih(256,64,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle=t,n.lineWidth=4,n.strokeRect(4,4,s-8,r-8),n.fillStyle=t,n.font="bold 30px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(i,s/2,r/2+2)})}function kd(i){let e={rects:new Map,all:[],barrels:[],pois:ei,trees:0},t=(P,W,j,Z,ie,ce,de)=>{let xe={x0:j,x1:Z,z0:ie,z1:ce,h:de},Ae=P*32+W;return(e.rects.get(Ae)||e.rects.set(Ae,[]).get(Ae)).push(xe),e.all.push(xe),xe};e.near=(P,W)=>{let j=Math.floor((P+600)/100),Z=Math.floor((W+600)/100),ie=[];for(let ce=-1;ce<=1;ce++)for(let de=-1;de<=1;de++){let xe=e.rects.get((j+ce)*32+(Z+de));if(xe)for(let Ae of xe)ie.push(Ae)}return ie};let n=512,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d"),a=r.createImageData(n,n),l={port:[112,114,118],beach:[218,196,142],hills:[84,126,58],lake:[40,110,150],slums:[112,92,70],downtown:[88,90,96],suburb:[96,140,70],desert:[206,168,106],mountain:[110,104,98],forest:[44,92,50]};for(let P=0;P<n;P++)for(let W=0;W<n;W++){let j=W/n*2e3-1e3,Z=P/n*2e3-1e3,ie;j>606?ie="desert":j<-606?ie="beach":Z<-606?ie="mountain":Z>606?ie="forest":ie=es(Ue(Math.floor((j+600)/100),0,11),Ue(Math.floor((Z+600)/100),0,11));let ce=l[ie].slice(),de=(Math.sin(W*12.9898+P*78.233)*43758.5453%1+1)%1*14-7;if(j<-660&&(ce=[40,120,160]),ie==="forest"&&Z>606&&(ce=[44,92,50]),ie==="lake"){let Ae=((j+600)%100+100)%100,ne=((Z+600)%100+100)%100;(Ae<6||Ae>94||ne<6||ne>94)&&(ce=[190,176,130])}let xe=(P*n+W)*4;a.data[xe]=Ue(ce[0]+de,0,255),a.data[xe+1]=Ue(ce[1]+de,0,255),a.data[xe+2]=Ue(ce[2]+de,0,255),a.data[xe+3]=255}r.putImageData(a,0,0);let f=new Ei(s);f.colorSpace=Zt,f.minFilter=Fn,f.anisotropy=4;let d=new gt({color:16777215});d.onBeforeCompile=P=>{Object.assign(P.uniforms,{uGround:{value:f},uWet:p.U.uWet,uSky:p.U.uSky,uTime:p.U.uTime,uNight:p.U.uNight}),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(transformed,1.0)).xyz;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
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
}`)};let c=new ze(new an(4e3,4e3),d);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,i.add(c);let u=new gt({color:1863572});u.onBeforeCompile=P=>{P.uniforms.uTime=p.U.uTime,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*0.08+uTime*0.9)*0.5+cos(position.y*0.07+uTime*0.7)*0.4;
vWP=(modelMatrix*vec4(transformed,1.0)).xyz;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vWP;`).replace("#include <color_fragment>",`#include <color_fragment>
 { float f=smoothstep(-646.0,-662.0,vWP.x); float st=sin(vWP.x*0.5+vWP.z*0.3+uTime*2.0)*sin(vWP.z*0.4-uTime*1.3);
   diffuseColor.rgb+=vec3(0.05,0.1,0.12)*st; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.9,0.97,1.0),f*(0.5+0.5*sin(vWP.z*0.8+uTime*2.5))); }`)};let m=new ze(new an(1400,3e3,60,60),u);m.rotation.x=-Math.PI/2,m.position.set(-1355,-.4,0),i.add(m);let g=new ht(1,1,1);g.translate(0,.5,0);let o=new gt({color:16777215});o.onBeforeCompile=P=>{P.uniforms.uNight=p.U.uNight,P.uniforms.uWet=p.U.uWet,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vNW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*instanceMatrix*vec4(transformed,1.0)).xyz; vNW=normalize(mat3(instanceMatrix)*normal);`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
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
   } }`)};let y=new Map,x=[],h=new Ve;function v(P,W,j,Z,ie,ce,de,xe,Ae=!0){x.push({k:Math.floor(P/4)*8+Math.floor(W/4),cx:j,cz:Z,w:ie,d:ce,h:de,col:xe}),Ae&&t(P,W,j-ie/2,j+ie/2,Z-ce/2,Z+ce/2,de)}let b={downtown:[9082536,7307156,11055288,8030862,6187642,12101776],port:[9071184,6978176,9465952,7831430],beach:[15784104,9425112,15769760,15920336,10539168],hills:[15789024,15260872,14209216,16117992],slums:[9071192,7240298,10127978,8022650,5925498,10516576],suburb:[14733488,13227712,14203048,12110040,15261912,13680784]},M=new Map(ei.map(P=>[P.bi*32+P.bj,P])),T=[12597547,2719929,15105570,2600544,15844367,8359053,9323693],w=[];for(let P=0;P<12;P++)for(let W=0;W<12;W++){let j=es(P,W),Z=Me(P)+yt(P)+4,ie=Me(P+1)-yt(P+1)-4,ce=Me(W)+yt(W)+4,de=Me(W+1)-yt(W+1)-4,xe=(Z+ie)/2,Ae=(ce+de)/2,ne=ie-Z,pe=de-ce,me=M.get(P*32+W),Ie=b[j]||b.suburb;if(j==="lake"){t(P,W,Z-2,ie+2,ce-2,de+2,5);continue}if(me){v(P,W,xe,Ae+8,me.w,me.d,me.h,me.col),e.poiBuilding=e.poiBuilding||{},e.poiBuilding[me.id]={x:xe,z:Ae+8,w:me.w,d:me.d,h:me.h};for(let fe=0;fe<6;fe++)w.push([Z+Je(2,ne-2),ce+Je(2,pe-2)]);continue}if(j==="downtown")if(mn()<.5)v(P,W,xe,Ae,Je(46,66),Je(46,66),Je(70,170),Qn(Ie));else for(let fe=0;fe<2;fe++)for(let Fe=0;Fe<2;Fe++)v(P,W,Z+ne*(.25+.5*fe),ce+pe*(.25+.5*Fe),Je(26,34),Je(26,34),Je(34,100),Qn(Ie));else if(j==="port")if(W===9||mn()<.4){for(let Be=0;Be<14;Be++){let ut=2.6*Math.ceil(Je(1,3)),$=Z+8+Be%4*18,Lt=ce+8+Math.floor(Be/4)*18;v(P,W,$,Lt,12,2.6*2.2,ut,Qn(T))}let fe=xe,Fe=Ae;v(P,W,fe-14,Fe,2,2,34,14721056),v(P,W,fe+14,Fe,2,2,34,14721056),v(P,W,fe,Fe,32,2,2,14721056,!1),x[x.length-1].cy=34,e.barrels.push({x:xe+20,z:Ae+30,t:"barrel"},{x:xe+22,z:Ae+30,t:"barrel"},{x:xe+21,z:Ae+32,t:"barrel"})}else v(P,W,Z+ne*.27,Ae,Je(28,36),Je(50,70),Je(10,16),Qn(Ie)),v(P,W,Z+ne*.74,Ae,Je(28,36),Je(50,70),Je(10,16),Qn(Ie)),e.barrels.push({x:xe,z:Ae+pe*.4,t:"barrel"},{x:xe+2,z:Ae+pe*.4,t:"barrel"});else if(j==="beach"){for(let fe=0;fe<3;fe++)v(P,W,ie-10,ce+pe*(.18+.32*fe),Je(12,18),Je(16,22),Je(5,12),Qn(Ie));for(let fe=0;fe<5;fe++)w.push([Z+Je(0,ne*.5),ce+Je(0,pe)])}else if(j==="hills"){let fe=1+Math.floor(mn()*2);for(let Fe=0;Fe<fe;Fe++)v(P,W,Z+ne*(Fe?.7:.3),ce+pe*(.3+.4*mn()),Je(24,32),Je(20,28),Je(9,14),Qn(Ie));for(let Fe=0;Fe<14;Fe++)w.push([Z+Je(0,ne),ce+Je(0,pe)])}else if(j==="slums")for(let fe=0;fe<3;fe++)for(let Fe=0;Fe<3;Fe++)mn()<.92&&v(P,W,Z+ne*(.17+.33*fe),ce+pe*(.17+.33*Fe),Je(15,22),Je(15,22),Je(6,19),Qn(Ie));else{for(let fe=0;fe<3;fe++)for(let Fe=0;Fe<3;Fe++)mn()<.85&&v(P,W,Z+ne*(.17+.33*fe),ce+pe*(.17+.33*Fe),Je(12,17),Je(12,17),Je(5,8),Qn(Ie));for(let fe=0;fe<4;fe++)w.push([Z+Je(0,ne),ce+Je(0,pe)])}}{let P=ei.find(j=>j.id==="gas"),W=ts(P);for(let j=0;j<4;j++)e.barrels.push({x:W.x-9+j*6,z:W.z+10,t:"pump"})}let _=new Map;for(let P of x)_.has(P.k)||_.set(P.k,[]),_.get(P.k).push(P);let S=new Ut;for(let[P,W]of _){let j=new Un(g,o,W.length);W.forEach((Z,ie)=>{S.position.set(Z.cx,Z.cy||0,Z.cz),S.scale.set(Z.w,Z.h,Z.d),S.rotation.set(0,0,0),S.updateMatrix(),j.setMatrixAt(ie,S.matrix),h.setHex(Z.col);let ce=.9+mn()*.2;h.multiplyScalar(ce),j.setColorAt(ie,h)}),j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0,j.castShadow=!0,j.receiveShadow=!0,j.computeBoundingSphere(),i.add(j)}for(let P of ei){let W=e.poiBuilding&&e.poiBuilding[P.id];if(!W)continue;let j=Bd(P.sign,"#"+new Ve(P.mk).getHexString().replace(/^/,""),"#fff"),Z=new ze(new an(Math.min(18,W.w*.8),4.5),new pt({map:j}));Z.position.set(W.x,Math.min(W.h-1.5,6.5),W.z-W.d/2-.05),Z.rotation.y=Math.PI,i.add(Z);let ie=Z.clone();ie.position.z=W.z+W.d/2+.05,ie.rotation.y=0,i.add(ie)}[["NOVAFIZZ","#d12a5a"],["SUNRISE MOBILE","#e08a10"],["KOI BURGER","#2a8a4a"],["ZEPHYR AIR","#2a6ad0"],["VOLTA ENERGY","#8a2ad0"],["PALMA RESORTS","#10a8a0"],["TURBO TIRE","#c03030"],["CASA VERDE","#3a7a3a"]].forEach((P,W)=>{let j=Bd(P[0],P[1]),Z=2+W,ie=W*137%90-45,ce=Me(Z%12+0)+yt(Z)+3,de=Me(6)-60+ie*3,xe=Me(6)+22+(W%2?0:-44),Ae=-500+W*120,ne=new ze(new ht(.8,12,.8),new gt({color:5592405}));ne.position.set(xe,6,Ae),i.add(ne);let pe=new ze(new an(16,4),new pt({map:j,side:dn}));pe.position.set(xe,13,Ae),pe.rotation.y=Math.PI/2,i.add(pe),t(5,5,xe-.5,xe+.5,Ae-.5,Ae+.5,12),e.all.pop(),e.rects.get(165).pop()});for(let P=0;P<10;P++){let W=ih(128,128,(xe,Ae,ne)=>{xe.fillStyle="rgba(0,0,0,0)",xe.clearRect(0,0,Ae,ne);let pe=["#ff3a8c","#3affd0","#ffe03a","#8a3aff"];xe.lineWidth=10,xe.lineCap="round";for(let me=0;me<4;me++)xe.strokeStyle=pe[(P+me)%4],xe.beginPath(),xe.moveTo(10+Math.random()*30,20+me*26),xe.bezierCurveTo(40,Math.random()*128,80,Math.random()*128,120,20+me*26),xe.stroke()}),j=new ze(new an(7,7),new pt({map:W,transparent:!0})),Z=8+P%4,ie=8+Math.floor(P/4)%4,ce=Me(Z)+yt(Z)+4,de=Me(ie)+yt(ie)+4;j.position.set(ce-.3+P%3*0,3.8,de+12+P*5%60),j.rotation.y=-Math.PI/2,i.add(j)}let R=new jt(.25,.35,2.4,5);R.translate(0,1.2,0);let L=new zn(2,3.6,6);L.translate(0,3.6,0);let V=new zn(1.5,3,6);V.translate(0,5.6,0);function J(P,W){let j=new Ve(W),Z=P.attributes.position.count,ie=new Float32Array(Z*3);for(let ce=0;ce<Z;ce++)ie[ce*3]=j.r,ie[ce*3+1]=j.g,ie[ce*3+2]=j.b;return P.setAttribute("color",new Gt(ie,3)),P}let z=Ws([J(R,5914664),J(L,3111482),J(V,3836484)].map(P=>P.toNonIndexed()));for(let P=0;P<900;P++){let W=Je(-640,900),j=Je(625,900);W<-640||w.push([W,j])}for(let P=0;P<120;P++)w.push([Je(-640,-612),Je(-590,590)]);for(let P=0;P<260;P++)w.push([Je(620,700),Je(-600,600)]);let G=new Un(z,new gt({vertexColors:!0}),w.length);w.forEach((P,W)=>{let j=Je(.8,1.6);S.position.set(P[0],0,P[1]),S.scale.set(j,j*Je(.9,1.3),j),S.rotation.set(0,mn()*6,0),S.updateMatrix(),G.setMatrixAt(W,S.matrix),h.setHSL(.28+mn()*.08,.5,.8+mn()*.3),G.setColorAt(W,h)}),G.castShadow=!1,G.computeBoundingSphere(),i.add(G);let D=new gt({color:8024424,flatShading:!0});for(let P=0;P<16;P++){let W=Je(120,260),j=Je(120,260),Z=new ze(new zn(W,j,7,2),D);Z.position.set(-900+P*130+Je(-30,30),j/2-4,-820-Je(0,250)),Z.rotation.y=mn()*6,Z.scale.y=1,i.add(Z);let ie=new ze(new zn(W*.3,j*.28,7),new gt({color:15790837,flatShading:!0}));ie.position.set(Z.position.x,j*.86-4,Z.position.z),ie.rotation.y=Z.rotation.y,i.add(ie)}for(let P=0;P<8;P++){let W=Je(100,200),j=Je(90,170),Z=new ze(new zn(W,j,7,2),new gt({color:10520680,flatShading:!0}));Z.position.set(1150+Je(0,200),j/2-4,-700+P*190),i.add(Z)}let B=[];for(let P=0;P<13;P++){let W=yt(P),j=Me(P);for(let Z=-6;Z<6;Z++){let ie=Z*100+25,ce=Z*100+75;for(let de of[ie,ce])for(let xe of[-1,1]){let Ae=xe*(W+1.4);B.push([j+Ae,de,xe>0?-1:1,0]),B.push([de,j+Ae,0,xe>0?-1:1])}}}let U=B.filter(P=>Math.abs(P[0])<600&&Math.abs(P[1])<600&&!(P[0]>400&&P[1]<-400&&!1)),H=new Un(new ht(.22,7,.22).translate(0,3.5,0),new gt({color:4211784}),U.length),X=new Un(new ht(.9,.25,.5).translate(0,7.1,0),new pt({color:16770728}),U.length),E=ih(64,64,P=>{let W=P.createRadialGradient(32,32,0,32,32,32);W.addColorStop(0,"rgba(255,220,150,0.9)"),W.addColorStop(1,"rgba(255,200,120,0)"),P.fillStyle=W,P.fillRect(0,0,64,64)});E.colorSpace=Hn;let F=new pt({map:E,transparent:!0,depthWrite:!1,blending:Tn,opacity:0});e.glowMat=F,e.lampHead=X.material;let k=new Un(new an(16,16).rotateX(-Math.PI/2).translate(0,.08,0),F,U.length);U.forEach((P,W)=>{S.position.set(P[0],0,P[1]),S.scale.set(1,1,1),S.rotation.set(0,0,0),S.updateMatrix(),H.setMatrixAt(W,S.matrix),X.setMatrixAt(W,S.matrix),S.position.set(P[0]+P[2]*-3,0,P[1]+P[3]*-3),S.updateMatrix(),k.setMatrixAt(W,S.matrix)}),H.computeBoundingSphere(),X.computeBoundingSphere(),k.computeBoundingSphere(),i.add(H,X,k),e.lampCount=U.length,e.markers=[];let N=new jt(2.2,2.2,6,20,1,!0);for(let P of ei){let W=ts(P),j=new ze(N,new pt({color:P.mk,transparent:!0,opacity:.32,side:dn,depthWrite:!1,blending:Tn}));j.position.set(W.x,3,W.z),i.add(j),e.markers.push({poi:P,mesh:j,x:W.x,z:W.z})}return e}var sh=i=>new Ve(i),Mv=[[0,{top:"#04061a",hor:"#0a1030",sun:"#8899cc",si:0,hs:"#1a2450",hg:"#0c0e18",hi:.55,fog:"#0a0e24"}],[5,{top:"#0a1030",hor:"#2a2a58",sun:"#8899cc",si:0,hs:"#2a3060",hg:"#10121a",hi:.55,fog:"#1a1c3a"}],[6.5,{top:"#3a5a9a",hor:"#ff9a5a",sun:"#ffb070",si:1.5,hs:"#9ab0d8",hg:"#4a4030",hi:.7,fog:"#e0a080"}],[9,{top:"#2f6fd0",hor:"#a4c8ee",sun:"#fff2dc",si:2.6,hs:"#b0d0ff",hg:"#6a6a50",hi:.85,fog:"#a8c8e8"}],[13,{top:"#2a68d0",hor:"#acd2f2",sun:"#ffffff",si:2.9,hs:"#b8d4ff",hg:"#707058",hi:.9,fog:"#aecee8"}],[17,{top:"#3a68b8",hor:"#f0b078",sun:"#ffc080",si:2.5,hs:"#c0c8e8",hg:"#605040",hi:.8,fog:"#e8b890"}],[18.8,{top:"#4a3a7a",hor:"#ff6a3a",sun:"#ff7a40",si:1.6,hs:"#a08ab8",hg:"#4a3a30",hi:.65,fog:"#c86a50"}],[20.5,{top:"#1a1a4a",hor:"#7a3a6a",sun:"#8a5a90",si:.1,hs:"#4a4a88",hg:"#1a1a28",hi:.6,fog:"#4a2a50"}],[22,{top:"#06081c",hor:"#10163a",sun:"#8899cc",si:0,hs:"#202858",hg:"#0c0e18",hi:.55,fog:"#0c1028"}],[24,{top:"#04061a",hor:"#0a1030",sun:"#8899cc",si:0,hs:"#1a2450",hg:"#0c0e18",hi:.55,fog:"#0a0e24"}]],_l=Mv.map(i=>[i[0],Object.fromEntries(Object.entries(i[1]).map(([e,t])=>[e,typeof t=="string"?sh(t):t]))]);function bv(i){let e=0;for(;e<_l.length-2&&i>=_l[e+1][0];)e++;let t=_l[e],n=_l[e+1],s=Ue((i-t[0])/(n[0]-t[0]),0,1),r={};for(let a in t[1])r[a]=t[1][a].isColor?t[1][a].clone().lerp(n[1][a],s):je(t[1][a],n[1][a],s);return r}var Hd={clear:{fog:.0016,rain:0,wet:0,cloud:.18,dark:0,light:1},cloudy:{fog:.0026,rain:0,wet:0,cloud:.75,dark:.35,light:.85},rain:{fog:.0042,rain:1,wet:1,cloud:1,dark:.6,light:.7},fog:{fog:.0125,rain:0,wet:.2,cloud:.5,dark:.3,light:.85},storm:{fog:.0055,rain:1.7,wet:1,cloud:1,dark:.85,light:.5}};function Gd(i,e){let t={hour:17.6,weatherName:"clear",w:{...Hd.clear},nextChange:150,flash:0,thunderQ:[],forced:!1};i.fog=new _r(11193582,.0016);let n=new wn({side:Qt,depthWrite:!1,fog:!1,uniforms:{uTop:{value:sh("#2f6fd0")},uHor:{value:sh("#a4c8ee")},uSun:{value:new q(0,1,0)},uNight:p.U.uNight,uTime:p.U.uTime,uCloud:{value:.2},uFlash:{value:0},uDark:{value:0}},vertexShader:"varying vec3 vDir; void main(){vDir=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position=p.xyww;}",fragmentShader:`varying vec3 vDir; uniform vec3 uTop,uHor,uSun; uniform float uNight,uTime,uCloud,uFlash,uDark;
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
      col+=uFlash*vec3(0.7,0.75,1.0)*(0.4+cl); gl_FragColor=vec4(col,1.0); }`}),s=new ze(new Xi(1500,24,16),n);s.renderOrder=-10,s.frustumCulled=!1,i.add(s),t.dome=s;let r=new Fs(16777215,2);r.castShadow=!0,i.add(r,r.target),t.sun=r;let a=new Fs(8952285,.3);i.add(a,a.target),t.moon=a;let l=new Wr(11193599,6706500,.8);i.add(l),t.hemi=l,t.setShadow=(g,o)=>{if(r.castShadow=g,g){r.shadow.mapSize.set(o,o);let y=r.shadow.camera;y.left=-55,y.right=55,y.top=55,y.bottom=-55,y.near=1,y.far=260,r.shadow.bias=-6e-4,r.shadow.normalBias=.4,r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null)}};let f=1100,d=new Float32Array(f*6),c=new Float32Array(f*3);for(let g=0;g<f;g++)c[g*3]=he(-30,30),c[g*3+1]=he(0,26),c[g*3+2]=he(-30,30);let u=new Ft;u.setAttribute("position",new Gt(d,3));let m=new Ar(u,new Ti({color:11189200,transparent:!0,opacity:0,depthWrite:!1}));return m.frustumCulled=!1,m.visible=!1,i.add(m),t.setWeather=(g,o)=>{t.weatherName=g,t.forced=!!o,t.nextChange=o?9999:he(150,300)},t.update=(g,o,y,x=1)=>{t.hour=(t.hour+g*x/60)%24;let h=t.hour,v=bv(h),b=Hd[t.weatherName];for(let J in b)t.w[J]=je(t.w[J],b[J],Math.min(1,g*.35));if(t.nextChange-=g,t.nextChange<=0&&!t.forced){let J=Math.random();t.setWeather(J<.45?"clear":J<.65?"cloudy":J<.82?"rain":J<.92?"fog":"storm")}let M=h>=19?Qi(19,21,h):h<5?1:h<6.5?1-Qi(5,6.5,h):0;p.U.uNight.value=M,p.U.uWet.value=t.w.wet;let T=(h-6.5)/12*Math.PI,w=new q(Math.cos(T),Math.sin(T),.32).normalize(),_=w.y,S=Qi(-.12,.12,_);t.sun.color.copy(v.sun),t.sun.intensity=v.si*S*je(1,.3,t.w.dark)*(1+.2*t.flash),t.sun.position.copy(y).addScaledVector(w,120),t.sun.target.position.copy(y),_<.04&&t.sun.castShadow&&(t.sun.position.y=Math.max(t.sun.position.y,y.y+18)),t.moon.intensity=.45*M*(1-t.w.dark*.5),t.moon.position.copy(y).addScaledVector(w,-120),t.moon.target.position.copy(y),t.hemi.color.copy(v.hs),t.hemi.groundColor.copy(v.hg),t.hemi.intensity=v.hi*(.9+.5*M)*t.w.light+t.flash*1.2;let I=v.fog.clone().lerp(new Ve(8028812),t.w.dark*.55*(1-M*.8));i.fog.color.copy(I),i.fog.density=t.w.fog,p.U.uSky.value.copy(v.hor);let R=n.uniforms;R.uTop.value.copy(v.top),R.uHor.value.copy(v.hor),R.uSun.value.copy(w),R.uCloud.value=t.w.cloud,R.uDark.value=t.w.dark,R.uFlash.value=t.flash,s.position.copy(o.position),t.weatherName==="storm"&&Math.random()<g*.12&&t.flash<.1&&(t.flash=1,t.thunderQ.push(he(.4,2.8))),t.flash=Math.max(0,t.flash-g*3.2);for(let J=t.thunderQ.length-1;J>=0;J--)t.thunderQ[J]-=g,t.thunderQ[J]<=0&&(t.thunderQ.splice(J,1),p.audio&&p.audio.thunder());let L=Math.min(1,t.w.rain);if(m.visible=t.w.rain>.03,m.material.opacity=.28*Math.min(1.3,t.w.rain)*(M>.5?1.3:1),m.visible){let J=o.position,z=u.attributes.position.array,G=34,D=.12;for(let B=0;B<f;B++){c[B*3+1]-=G*g,c[B*3+1]<-1&&(c[B*3+1]+=26,c[B*3]=he(-30,30),c[B*3+2]=he(-30,30));let U=J.x+c[B*3],H=J.y-3+c[B*3+1],X=J.z+c[B*3+2];z[B*6]=U,z[B*6+1]=H,z[B*6+2]=X,z[B*6+3]=U+D,z[B*6+4]=H+.9,z[B*6+5]=X}u.attributes.position.needsUpdate=!0}let V=Qi(.05,.8,M+(t.w.dark>.5?.25:0));p.world&&(p.world.glowMat.opacity=.65*V,p.world.lampHead.color.setRGB(je(.35,1,V),je(.33,.9,V),je(.28,.65,V))),t.night=M,t.elev=_,e.toneMappingExposure=je(1,1.18,M*.6)},t}var yl=i=>440*Math.pow(2,(i-69)/12),Ml=[{name:"Costa FM 101.3",genre:"Synthwave",dj:"DJ Marisol",bpm:104,col:"#ff4fa8"},{name:"Hot 95 Beats",genre:"Hip-Hop",dj:"MC Tavo",bpm:90,col:"#ffd23a"},{name:"Dune Rock Radio",genre:"Desert Rock",dj:"Big Ray",bpm:128,col:"#ff7a30"}],Sv={0:["You are listening to Costa FM, the sound of the sunset.","Palm trees, neon and a full tank. That is Costa Verde.","Next up, something smooth for the night drive."],1:["Hot 95, where the bass never sleeps.","Shout out to everybody stuck in downtown traffic.","Tavo on the mic, keep it moving, Costa Verde."],2:["Dune Rock Radio, turn it up until the speakers cry.","Big Ray here. Dust, riffs and open highway.","This one goes out to the desert crew."]},wv=["Sounds like somebody has the whole police department on their tail! Keep driving!","Breaking: a chase is heating up. Whoever you are, do not slow down.","Sirens everywhere tonight. I love this city."];function Vd(){let i={ctx:null,on:!1,vol:.8,musicVol:.6,station:-1,intensity:0,engines:[],siren:null},e,t,n,s,r,a,l,f,d;i.init=function(){if(e){e.state==="suspended"&&e.resume();return}try{e=new(window.AudioContext||window.webkitAudioContext)}catch{return}i.ctx=e,t=e.createGain(),t.gain.value=i.vol;let D=e.createDynamicsCompressor();D.threshold.value=-14,D.ratio.value=6,t.connect(D),D.connect(e.destination),n=e.createGain(),s=e.createGain(),r=e.createGain(),s.gain.value=i.musicVol*.6,r.gain.value=.7,n.connect(t),s.connect(t),r.connect(t);let B=e.sampleRate*1.6,U=e.createBuffer(2,B,e.sampleRate);for(let P=0;P<2;P++){let W=U.getChannelData(P);for(let j=0;j<B;j++)W[j]=(Math.random()*2-1)*Math.pow(1-j/B,2.6)}a=e.createConvolver(),a.buffer=U,l=e.createGain(),l.gain.value=.5,l.connect(a);let H=e.createGain();H.gain.value=.6,a.connect(H),H.connect(t);let X=e.sampleRate*2;f=e.createBuffer(1,X,e.sampleRate);let E=f.getChannelData(0);for(let P=0;P<X;P++)E[P]=Math.random()*2-1;d=e.createBuffer(1,X,e.sampleRate);let F=d.getChannelData(0),k=0;for(let P=0;P<X;P++)k=(k+.02*(Math.random()*2-1))/1.02,F[P]=k*3.5;for(let P=0;P<5;P++){let W=e.createOscillator(),j=e.createOscillator();W.type="sawtooth",j.type="square";let Z=e.createBiquadFilter();Z.type="lowpass",Z.frequency.value=500;let ie=e.createGain();ie.gain.value=0;let ce=e.createStereoPanner();W.connect(Z),j.connect(Z),Z.connect(ie),ie.connect(ce),ce.connect(n),W.start(),j.start(),i.engines.push({o1:W,o2:j,f:Z,g:ie,pan:ce,car:null})}{let P=e.createOscillator();P.type="triangle";let W=e.createGain();W.gain.value=0;let j=e.createBiquadFilter();j.type="bandpass",j.frequency.value=1100,j.Q.value=.7,P.connect(j),j.connect(W),W.connect(n),P.start(),i.siren={o:P,g:W}}let N=(P,W,j,Z)=>{let ie=e.createBufferSource();ie.buffer=P,ie.loop=!0;let ce=e.createBiquadFilter();ce.type=W,ce.frequency.value=j,Z&&(ce.Q.value=Z);let de=e.createGain();return de.gain.value=0,ie.connect(ce),ce.connect(de),de.connect(r),ie.start(),{s:ie,f:ce,g:de}};i.rainBed=N(f,"highpass",1400,.5),i.windBed=N(f,"bandpass",500,.6),i.cityBed=N(d,"lowpass",380),i.seaBed=N(f,"lowpass",700),i.on=!0,i.startRadioLoop()},i.setVol=D=>{i.vol=D,t&&(t.gain.value=D)},i.setMusicVol=D=>{i.musicVol=D,s&&(s.gain.value=D*.6)};let c=(D,B)=>{let U=p.cam;if(!U)return{g:1,p:0};let H=D-U.position.x,X=B-U.position.z,E=Math.sqrt(H*H+X*X),F=Math.cos(p.camYaw||0),k=-Math.sin(p.camYaw||0),N=(H*-F+X*-k)/(E||1);return{g:Ue(1/(1+E*E/900),0,1),p:Ue(N*.8,-1,1),d:E}};i.spat=c;function u(D,B,U,H,X,E,F,k){if(!e)return;let N=e.createBufferSource();N.buffer=f,N.loop=!0;let P=e.createBiquadFilter();P.type=H,P.frequency.value=X,E&&(P.Q.value=E);let W=e.createGain();W.gain.setValueAtTime(0,D),W.gain.linearRampToValueAtTime(U,D+.004),W.gain.exponentialRampToValueAtTime(1e-4,D+B),N.connect(P),P.connect(W);let j=W;if(k){let Z=e.createStereoPanner();Z.pan.value=k.p,W.connect(Z),j=Z}return j.connect(F||n),N.start(D,Math.random()),N.stop(D+B+.05),W}function m(D,B,U,H,X,E,F,k){if(!e)return;let N=e.createOscillator();N.type=U,N.frequency.setValueAtTime(H,D),X&&N.frequency.exponentialRampToValueAtTime(X,D+B);let P=e.createGain();P.gain.setValueAtTime(0,D),P.gain.linearRampToValueAtTime(E,D+.005),P.gain.exponentialRampToValueAtTime(1e-4,D+B),N.connect(P);let W=P;if(k){let j=e.createStereoPanner();j.pan.value=k.p,P.connect(j),W=j}W.connect(F||n),N.start(D),N.stop(D+B+.05)}let g=()=>e?e.currentTime:0;i.gun=(D,B,U)=>{if(!e)return;let H=B===void 0?{g:1,p:0,d:0}:c(B,U),X=g(),E={pistol:[.5,2200,.18],smg:[.38,3e3,.12],shotgun:[.9,1200,.3],rifle:[.6,1800,.2],sniper:[1,900,.5],rpg:[1,500,.6]}[D]||[.5,2e3,.15],F=E[0]*Math.max(.05,H.g);if(u(X,E[2],F,"lowpass",E[1],.7,n,H),m(X,.12,"sine",140,40,F*.9,n,H),H.d>20||D==="sniper"||D==="shotgun"){let k=u(X,E[2]*1.5,F*.5,"lowpass",E[1]*.6,.7,l,H)}},i.step=(D,B)=>{if(!e)return;let U={concrete:[2200,.1],sand:[600,.07],grass:[900,.07],water:[1800,.12]}[D]||[1800,.08];u(g(),.07,U[1]*(B||1),"bandpass",U[0],1.2)},i.punch=(D,B)=>{let U=c(D,B);m(g(),.12,"sine",160,60,.5*U.g,n,U),u(g(),.08,.3*U.g,"lowpass",900,.7,n,U)},i.impact=(D,B,U)=>{let H=B===void 0?{g:1,p:0}:c(B,U),X=Ue(D,.1,1)*H.g;u(g(),.25,X*.9,"lowpass",1400,.8,n,H),m(g(),.2,"sawtooth",120,50,X*.35,n,H),D>.5&&u(g()+.02,.3,X*.35,"highpass",3500,.5,n,H)},i.explosion=(D,B)=>{let U=c(D,B),H=Ue(U.g*1.4,.15,1.2);u(g(),1.4,H,"lowpass",500,.6,n,U),u(g(),1.8,H*.6,"lowpass",300,.5,l,U),m(g(),.9,"sine",90,25,H*1.1,n,U)},i.thunder=()=>{e&&(u(g(),3.2,.9,"lowpass",260,.5,n),u(g()+.3,2.4,.5,"lowpass",200,.5,l))},i.horn=(D,B,U=1)=>{if(!e)return;let H=D===void 0?{g:1,p:0}:c(D,B),X=g();for(let E of[392*U,494*U]){let F=e.createOscillator();F.type="square",F.frequency.value=E;let k=e.createGain();k.gain.setValueAtTime(0,X),k.gain.linearRampToValueAtTime(.28*H.g,X+.02),k.gain.setValueAtTime(.28*H.g,X+.35),k.gain.linearRampToValueAtTime(0,X+.42);let N=e.createBiquadFilter();N.type="lowpass",N.frequency.value=2200;let P=e.createStereoPanner();P.pan.value=H.p,F.connect(N),N.connect(k),k.connect(P),P.connect(n),F.start(X),F.stop(X+.5)}},i.coin=()=>{let D=g();m(D,.12,"square",880,0,.15),m(D+.08,.2,"square",1320,0,.15)},i.ui=()=>{m(g(),.06,"triangle",700,0,.12)},i.shot=()=>{},i.shutter=()=>{u(g(),.05,.4,"highpass",3e3),u(g()+.08,.06,.3,"highpass",2500)},i.voice=(D,B,U)=>{if(!e)return;let H=B===void 0?{g:1,p:0}:c(B,U);if(H.g<.06)return;let X=g(),E=xt([110,130,170,210,240]),F=e.createOscillator();F.type="sawtooth";let k=D==="scream"?.7:.28;F.frequency.setValueAtTime(E*(D==="scream"?2.2:1),X),D==="scream"?(F.frequency.linearRampToValueAtTime(E*3.2,X+.25),F.frequency.linearRampToValueAtTime(E*2.4,X+k)):F.frequency.linearRampToValueAtTime(E*.85,X+k);let N=e.createBiquadFilter();N.type="bandpass",N.frequency.value=D==="scream"?900:600,N.Q.value=4;let P=e.createBiquadFilter();P.type="bandpass",P.frequency.value=D==="scream"?2200:1200,P.Q.value=5;let W=e.createGain();W.gain.setValueAtTime(0,X),W.gain.linearRampToValueAtTime(.35*H.g,X+.03),W.gain.linearRampToValueAtTime(0,X+k);let j=e.createStereoPanner();j.pan.value=H.p,F.connect(N),F.connect(P),N.connect(W),P.connect(W),W.connect(j),j.connect(n),F.start(X),F.stop(X+k+.05)},i.cash=()=>{let D=g();m(D,.1,"triangle",1046,0,.2),m(D+.07,.1,"triangle",1318,0,.2),m(D+.14,.25,"triangle",1568,0,.2)},i.fail=()=>{let D=g();m(D,.4,"sawtooth",300,120,.25),m(D+.3,.5,"sawtooth",200,70,.25)},i.win=()=>{let D=g();[523,659,784,1046].forEach((B,U)=>m(D+U*.12,.3,"triangle",B,0,.22))},i.slowmo=D=>{m(g(),.5,"sine",D?600:200,D?100:700,.3)},i.updateEngines=(D,B)=>{if(e)for(let U=0;U<i.engines.length;U++){let H=i.engines[U],X=D[U],E=e.currentTime;if(!X){H.g.gain.setTargetAtTime(0,E,.1);continue}let F=c(X.x,X.z),k=Math.abs(X.fwd||0),N=Math.min(5,Math.floor(k/9)),P=Ue((k-N*9)/9,0,1)*(N===0?1:.75)+.2+(X.throttle>0?.1:0),W=X.type==="bus"?42:X.type==="motorcycle"?90:X.type==="sports"?72:X.type==="muscle"?55:60,j=W*(.8+P*1.7)*(X.hp<.3?.9:1);H.o1.frequency.setTargetAtTime(j,E,.05),H.o2.frequency.setTargetAtTime(j*.5,E,.05),H.f.frequency.setTargetAtTime(250+P*900+(X.throttle>0?250:0),E,.05);let Z=(X.player?.17:.1)*(.55+.45*P+(X.throttle>0?.2:0))*(X.player?1:F.g*1.6);H.g.gain.setTargetAtTime(Ue(Z,0,.4),E,.06),H.pan.pan.setTargetAtTime(X.player?0:F.p,E,.05)}},i.updateSiren=(D,B)=>{if(!e||!i.siren)return;let U=e.currentTime;if(D===null){i.siren.g.gain.setTargetAtTime(0,U,.1);return}let H=(Math.sin(U*5.5)+1)/2;i.siren.o.frequency.setTargetAtTime(700+H*700,U,.02),i.siren.g.gain.setTargetAtTime(Ue(1/(1+D*D/1600),0,1)*.2,U,.1)},i.updateAmbient=(D,B,U,H)=>{if(!e)return;let X=e.currentTime;i.rainBed.g.gain.setTargetAtTime(Ue(D.rain*.12,0,.22),X,.5),i.windBed.g.gain.setTargetAtTime(.02+Ue(B/60,0,1)*.1+D.dark*.04,X,.4),i.windBed.f.frequency.setTargetAtTime(300+B*12,X,.4);let E={downtown:.22,suburb:.08,port:.12,slums:.14,beach:.05,hills:.04,desert:.02,forest:.03,mountain:.02,lake:.03}[U]||.05;i.cityBed.g.gain.setTargetAtTime(E,X,1),i.seaBed.g.gain.setTargetAtTime(H*.18,X,.6)};let o=0,y=0,x=0,h=()=>60/(i.station>=0?Ml[i.station].bpm:100)/4,v=[[33,29,36,31],[28,28,31,26],[28,31,33,26]];function b(){return s}function M(D,B=.7){if(i._drumsOn===!1)return;let U=e.createOscillator();U.frequency.setValueAtTime(140,D),U.frequency.exponentialRampToValueAtTime(40,D+.12);let H=e.createGain();H.gain.setValueAtTime(B,D),H.gain.exponentialRampToValueAtTime(.001,D+.2),U.connect(H),H.connect(s),U.start(D),U.stop(D+.25)}function T(D,B=.35){u(D,.16,B,"bandpass",1800,.8,s),m(D,.1,"triangle",220,150,B*.6,s)}function w(D,B=.12,U=!1){u(D,U?.18:.04,B,"highpass",7e3,.5,s)}function _(D,B,U,H="sawtooth",X=.28,E=500){let F=e.createOscillator();F.type=H,F.frequency.value=yl(B);let k=e.createBiquadFilter();k.type="lowpass",k.frequency.setValueAtTime(E*2,D),k.frequency.exponentialRampToValueAtTime(E,D+U);let N=e.createGain();N.gain.setValueAtTime(0,D),N.gain.linearRampToValueAtTime(X,D+.01),N.gain.exponentialRampToValueAtTime(.001,D+U),F.connect(k),k.connect(N),N.connect(s),F.start(D),F.stop(D+U+.05)}function S(D,B,U,H="square",X=.1,E=2200){let F=e.createOscillator();F.type=H,F.frequency.value=yl(B);let k=e.createBiquadFilter();k.type="lowpass",k.frequency.value=E;let N=e.createGain();N.gain.setValueAtTime(X,D),N.gain.exponentialRampToValueAtTime(.001,D+U),F.connect(k),k.connect(N),N.connect(s),N.connect(l),F.start(D),F.stop(D+U+.05)}function I(D,B,U,H=.05){for(let X of B)for(let E of[-7,7]){let F=e.createOscillator();F.type="sawtooth",F.frequency.value=yl(X),F.detune.value=E;let k=e.createBiquadFilter();k.type="lowpass",k.frequency.value=900;let N=e.createGain();N.gain.setValueAtTime(0,D),N.gain.linearRampToValueAtTime(H,D+U*.4),N.gain.linearRampToValueAtTime(0,D+U),F.connect(k),k.connect(N),N.connect(s),F.start(D),F.stop(D+U+.1)}}let R=D=>null;function L(D,B,U,H=.1){for(let X of[0,7,12]){let E=e.createOscillator();E.type="sawtooth",E.frequency.value=yl(B+X);let F=e.createWaveShaper(),k=new Float32Array(256);for(let W=0;W<256;W++){let j=W/128-1;k[W]=Math.tanh(j*5)}F.curve=k;let N=e.createBiquadFilter();N.type="lowpass",N.frequency.value=2400;let P=e.createGain();P.gain.setValueAtTime(H,D),P.gain.exponentialRampToValueAtTime(.001,D+U),E.connect(F),F.connect(N),N.connect(P),P.connect(s),E.start(D),E.stop(D+U+.05)}}let V=[0,3,5,7,10,12,15];function J(D,B,U,H){let X=Math.floor(B/16)%4,E=B%16,F=v[D][X];if(D===0){E%4===0&&M(U),(E===4||E===12)&&T(U),(E%2===1||H)&&w(U,.08+(H?.05:0),E===14),E%2===0&&_(U,F+(E%8===6?12:0),h()*1.6,"sawtooth",.25,450);let k=[0,7,12,16,12,7,3,7][E%8];E%1===0&&S(U,F+24+k+(X%2?3:0),h()*1.3,"square",.06,2600),E===0&&I(U,[F+24,F+31,F+36],h()*16,.04)}else if(D===1){let k=E%2===1?h()*.22:0,N=U+k;(E===0||E===6||E===10||E===13&&X%2)&&M(U,.85),(E===4||E===12)&&T(U,.4),(E%2===0||H&&E%2===1)&&w(N,.1,E===14),(E===0||E===7||E===10)&&_(U,F+(E===7?7:0),h()*3,"sine",.5,300),E%4===2&&Math.random()<.8&&S(U,F+36+V[(E*3+X*2)%7],h()*3,"triangle",.1,3e3),E===0&&I(U,[F+24,F+27,F+31],h()*16,.025)}else(E===0||E===8||E===10)&&M(U,.8),(E===4||E===12)&&T(U,.45),E%2===0&&w(U,.1,!1),E===0&&u(U,.9,.1,"highpass",5e3,.5,s),E%2===0&&L(U,F+12,h()*(E%4===0?1.9:.9),.07),E%4===3&&Math.random()<.5&&S(U,F+36+V[(E+X)%7],h()*2,"sawtooth",.07,3e3)}function z(D,B,U){if(U<.05)return;let H=D%16;H%4===0&&_(B,28+Math.floor(D/16)%2*3,h()*3.5,"sawtooth",.18*U,260),H%2===0&&w(B,.07*U),H===0&&U>.5&&M(B,.5*U),H===12&&U>.7&&T(B,.25*U),H%8===0&&S(B,40+(H%16?3:0)+Math.floor(U*7),h()*4,"sawtooth",.04*U,900)}let G=null;return i.startRadioLoop=function(){G||(o=e.currentTime+.1,G=setInterval(()=>{if(!e||e.state!=="running")return;let D=e.currentTime+.25;o<e.currentTime-1&&(o=e.currentTime+.05);let B=i.station>=0&&p.inCar,U=i.intensity;for(;o<D;)B?J(i.station,y,o,i.intensity>.4):z(y,o,U),B&&U>.5&&z(y,o,U*.4),y++,o+=h()},60))},i.setStation=D=>{i.station=D,y=0,e&&(o=e.currentTime+.1)},i.nextStation=()=>{let D=i.station+1>=Ml.length?-1:i.station+1;return i.setStation(D),D},i.djLine=D=>i.station<0?null:D?xt(wv):xt(Sv[i.station]),i}function Wd(i){let e={},t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.4,"rgba(255,255,255,0.6)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Ei(t),a=190,l=[],f=0;for(let w=0;w<a;w++){let _=new Ps({map:r,transparent:!0,depthWrite:!1,opacity:0}),S=new wr(_);S.visible=!1,i.add(S),l.push({s:S,m:_,life:0,max:1,vx:0,vy:0,vz:0,s0:1,s1:1,o:1,grav:0,drag:0,c0:new Ve,c1:new Ve})}e.emit=(w,_,S,I)=>{let R=l[f];f=(f+1)%a,R.s.position.set(w,_,S),R.life=R.max=I.life||.6,R.vx=I.vx||0,R.vy=I.vy||0,R.vz=I.vz||0,R.s0=I.s0||1,R.s1=I.s1||R.s0,R.o=I.o===void 0?1:I.o,R.grav=I.grav||0,R.drag=I.drag||0,R.c0.set(I.c0===void 0?16777215:I.c0),R.c1.set(I.c1===void 0?I.c0===void 0?16777215:I.c0:I.c1),R.m.blending=I.add?Tn:Ii,R.s.visible=!0,R.s.scale.setScalar(R.s0)},e.smoke=(w,_,S,I=1,R=.35)=>{for(let L=0;L<I;L++)e.emit(w+he(-.3,.3),_,S+he(-.3,.3),{life:he(1.1,1.9),vx:he(-.5,.5),vy:he(1,2),vz:he(-.5,.5),s0:1,s1:he(3.5,5),o:.55,c0:new Ve(R,R,R).getHex(),drag:.8})},e.tireSmoke=(w,_)=>e.emit(w+he(-.2,.2),.3,_+he(-.2,.2),{life:.8,vy:.7,vx:he(-.4,.4),vz:he(-.4,.4),s0:.7,s1:2.6,o:.4,c0:14540253,drag:1}),e.fire=(w,_,S,I=1)=>{for(let R=0;R<I;R++)e.emit(w+he(-.4,.4),_,S+he(-.4,.4),{life:he(.35,.7),vy:he(1.5,3),vx:he(-.5,.5),vz:he(-.5,.5),s0:1.3,s1:.2,o:.9,c0:16760896,c1:16723968,add:!0})},e.spark=(w,_,S,I=5,R=16765056)=>{for(let L=0;L<I;L++)e.emit(w,_,S,{life:he(.15,.4),vx:he(-4,4),vy:he(0,4),vz:he(-4,4),s0:.22,s1:.05,o:1,grav:12,c0:R,add:!0})},e.muzzle=(w,_,S)=>{e.emit(w,_,S,{life:.06,s0:1.1,s1:1.6,o:1,c0:16773296,add:!0}),e.light(w,_,S,16760944,4,.07)},e.dust=(w,_,S,I=3)=>{for(let R=0;R<I;R++)e.emit(w,_,S,{life:.6,vy:he(.3,1),vx:he(-1,1),vz:he(-1,1),s0:.5,s1:2,o:.4,c0:11576720,drag:1.5})},e.explosion=(w,_,S=1,I=1)=>{e.emit(w,S+1,_,{life:.35,s0:4*I,s1:12*I,o:1,c0:16769184,c1:16740368,add:!0});for(let R=0;R<14;R++)e.emit(w+he(-1,1),S+he(0,2),_+he(-1,1),{life:he(.5,1.1),vx:he(-6,6)*I,vy:he(1,8),vz:he(-6,6)*I,s0:2*I,s1:.4,o:.95,c0:16756784,c1:16719872,add:!0,drag:1.2});for(let R=0;R<14;R++)e.emit(w+he(-2,2),S+he(0,3),_+he(-2,2),{life:he(1.8,3.4),vx:he(-2,2),vy:he(2,6),vz:he(-2,2),s0:2.5*I,s1:9*I,o:.6,c0:2236962,drag:.6});e.light(w,S+2,_,16748608,60*I,.5)};let d=new qr(16760944,0,40,2);i.add(d);let c=0,u=0;e.light=(w,_,S,I,R,L)=>{d.position.set(w,_,S),d.color.set(I),u=R,d.intensity=R,c=L,e._flT0=L};let m=[];for(let w=0;w<14;w++){let _=new Ft().setFromPoints([new q,new q]),S=new Ls(_,new Ti({color:16771488,transparent:!0,opacity:.8,depthWrite:!1}));S.visible=!1,S.frustumCulled=!1,i.add(S),m.push({l:S,t:0})}let g=0;e.tracer=(w,_,S=16771488)=>{let I=m[g];g=(g+1)%m.length;let R=I.l.geometry.attributes.position;R.setXYZ(0,w.x,w.y,w.z),R.setXYZ(1,_.x,_.y,_.z),R.needsUpdate=!0,I.l.material.color.set(S),I.t=.07,I.l.visible=!0};let o=[],y=new an(.28,.28),x=new pt({color:1381653,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let w=0;w<40;w++){let _=new ze(y,x);_.visible=!1,i.add(_),o.push(_)}let h=0;e.decal=(w,_)=>{let S=o[h];h=(h+1)%o.length,S.position.copy(w).addScaledVector(_,.02),S.lookAt(w.x+_.x,w.y+_.y,w.z+_.z),S.visible=!0};let v=[],b=new ht(.04,.04,.09),M=new pt({color:14200896});for(let w=0;w<24;w++){let _=new ze(b,M);_.visible=!1,i.add(_),v.push({m:_,vx:0,vy:0,vz:0,t:0})}let T=0;return e.casing=(w,_,S,I,R)=>{let L=v[T];T=(T+1)%v.length,L.m.position.set(w,_,S),L.vx=I*he(1,2.5)+he(-.5,.5),L.vy=he(1.5,3),L.vz=R*he(1,2.5)+he(-.5,.5),L.t=1.2,L.m.visible=!0},e.update=w=>{for(let _ of l){if(_.life<=0)continue;if(_.life-=w,_.life<=0){_.s.visible=!1;continue}let S=1-_.life/_.max;_.vy-=_.grav*w;let I=Math.max(0,1-_.drag*w);_.vx*=I,_.vz*=I,_.vy*=_.grav?1:I,_.s.position.x+=_.vx*w,_.s.position.y+=_.vy*w,_.s.position.z+=_.vz*w,_.s.scale.setScalar(_.s0+(_.s1-_.s0)*S),_.m.color.copy(_.c0).lerp(_.c1,S),_.m.opacity=_.o*(S<.12?S/.12:1-(S-.12)/.88)}for(let _ of m)_.t>0&&(_.t-=w,_.t<=0&&(_.l.visible=!1));for(let _ of v)_.t>0&&(_.t-=w,_.vy-=14*w,_.m.position.x+=_.vx*w,_.m.position.y+=_.vy*w,_.m.position.z+=_.vz*w,_.m.position.y<.03&&(_.m.position.y=.03,_.vy*=-.3,_.vx*=.5,_.vz*=.5),_.m.rotation.x+=w*10,_.t<=0&&(_.m.visible=!1));c>0?(c-=w,d.intensity=u*Math.max(0,c/(e._flT0||.1))):d.intensity=0},e}var zt={fists:{name:"Fists",melee:!0,dmg:12,range:1.9,rate:.42,icon:"\u{1F44A}",price:0},bat:{name:"Bat",melee:!0,dmg:34,range:2.6,rate:.72,icon:"\u{1F3CF}",price:0},pistol:{name:"Pistol",dmg:22,rate:.26,mag:12,spread:.012,rec:.016,auto:!1,pel:1,range:110,price:0,ammoPrice:60,icon:"\u{1F52B}",len:.45,col:2236962},smg:{name:"SMG",dmg:11,rate:.075,mag:30,spread:.032,rec:.011,auto:!0,pel:1,range:90,price:600,ammoPrice:90,icon:"\u{1F52B}",len:.6,col:2763310},shotgun:{name:"Shotgun",dmg:9,rate:.85,mag:6,spread:.075,rec:.07,auto:!1,pel:8,range:40,price:800,ammoPrice:80,icon:"\u{1F4A5}",len:.85,col:4862752},rifle:{name:"Assault Rifle",dmg:19,rate:.1,mag:30,spread:.017,rec:.017,auto:!0,pel:1,range:150,price:1500,ammoPrice:120,icon:"\u{1F52B}",len:.85,col:2898476},sniper:{name:"Sniper Rifle",dmg:100,rate:1.1,mag:5,spread:.002,rec:.08,auto:!1,pel:1,range:350,zoom:!0,price:2200,ammoPrice:150,icon:"\u{1F3AF}",len:1.1,col:1973794},grenade:{name:"Grenade",throw:!0,dmg:130,rate:.9,mag:1,price:400,ammoPrice:400,icon:"\u{1F4A3}",len:.2,col:3364147},rpg:{name:"RPG",rocket:!0,dmg:220,rate:1.4,mag:1,price:3e3,ammoPrice:600,icon:"\u{1F680}",len:1,col:4872762,locked:!0}},Ys=["fists","bat","pistol","smg","shotgun","rifle","sniper","grenade","rpg"],Xd=new Map,Vn=i=>{let e=Xd.get(i);return e||(e=new gt({color:i}),Xd.set(i,e)),e},Gn=(i,e,t)=>new ht(i,e,t),pi={torso:Gn(.5,.7,.28),head:Gn(.27,.29,.27),hair:Gn(.29,.12,.29),longhair:Gn(.29,.34,.1),arm:Gn(.13,.62,.13).translate(0,-.3,0),leg:Gn(.19,.74,.19).translate(0,-.37,0),cap:Gn(.3,.08,.38)},Tv=[15845792,14263418,11959638,9067068,6175526,15251600],qd=[12597547,2719929,2600544,15844367,15528177,9323693,15105570,1482885,3426654,16740241,9807270],Ev=[2899536,3881787,5917242,2042436,6974064,8018490],rh=[1118481,2824976,5913114,11567168,8947848];function Av(i){let e=zt[i],t=new Nt;if(!e||e.melee&&i==="fists")return t;let n=e.len||.4;if(i==="bat"){let r=new ze(Gn(.07,1,.07).translate(0,-.5,0),Vn(9067050));return r.position.set(0,-.5,0),t.add(r),t}let s=new ze(Gn(.07,n,.1).translate(0,-n/2,0),Vn(e.col||2236962));if(s.position.y=-.55,t.add(s),i!=="grenade"){let r=new ze(Gn(.06,.14,.07),Vn(1710618));r.position.set(0,-.62,-.07),t.add(r)}if(i==="rpg"){let r=new ze(new jt(.09,.09,n,8).translate(0,-n/2,0),Vn(4872762));r.position.y=-.4,t.add(r);let a=new ze(new zn(.12,.25,8).translate(0,-.12,0),Vn(8925986));a.position.y=-.4-n,a.rotation.x=Math.PI,t.add(a)}return t}function Yd(i){let e=new Nt,t=new Nt;e.add(t);let n=(o,y,x,h,v,b=t)=>{let M=new ze(o,Vn(y));return M.position.set(x,h,v),b.add(M),M.castShadow=!1,M},s=n(pi.torso,i.shirt,0,1.07,0),r=n(pi.head,i.skin,0,1.58,0),a=n(pi.hair,i.hair,0,1.74,0);i.long&&n(pi.longhair,i.hair,0,1.55,-.15),i.cap&&n(pi.cap,i.cap,0,1.77,.06);let l=(o,y,x,h)=>{let v=new Nt;v.position.set(x,h,0);let b=new ze(o,Vn(y));return v.add(b),t.add(v),v},f=l(pi.arm,i.sleeve||i.shirt,-.33,1.38),d=l(pi.arm,i.sleeve||i.shirt,.33,1.38),c=o=>{let y=new ze(Gn(.12,.12,.12),Vn(i.skin));y.position.y=-.62,o.add(y)};c(f),c(d);let u=l(pi.leg,i.pants,-.13,.74),m=l(pi.leg,i.pants,.13,.74),g={root:e,body:t,torso:s,head:r,armL:f,armR:d,legL:u,legR:m,phase:he(0,6),wmesh:null,wid:null,bob:0};return g.setWeapon=o=>{g.wid!==o&&(g.wmesh&&d.remove(g.wmesh),g.wmesh=Av(o),d.add(g.wmesh),g.wid=o)},e.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),g}function Xs(i,e,t){let n=t.speed||0;i.phase+=n*e*1.9;let s=Math.sin(i.phase)*Ue(n/2.6,0,1)*(.55+.4*Ue(n/6,0,1)),r=t.down||0;if(i.legL.rotation.x=s*1.1,i.legR.rotation.x=-s*1.1,i.armL.rotation.x=-s*.9,i.armR.rotation.x=s*.9,i.armL.rotation.z=0,i.armR.rotation.z=0,i.body.position.y=Math.abs(Math.sin(i.phase))*.04*Ue(n/3,0,1),t.driving?(i.legL.rotation.x=-1.3,i.legR.rotation.x=-1.3,i.armL.rotation.x=-1.1,i.armR.rotation.x=-1.1,i.body.position.y=-.25):t.aim?(i.armR.rotation.x=-1.5-(t.pitch||0)*.8,i.armL.rotation.x=-1.25-(t.pitch||0)*.8,i.armL.rotation.z=.25):t.hold&&(i.armR.rotation.x=-.9),t.melee>=0&&t.melee!==void 0&&!t.driving){let a=t.melee,l=Math.sin(a*Math.PI);t.bat?i.armR.rotation.x=-2.2+a*3:(i.armR.rotation.x=-1.5*l,i.armL.rotation.x=.4*l,i.legL.rotation.x=-.6*l),i.body.rotation.y=(t.bat?-1:1)*(.5-a)*.8}else i.body.rotation.y=0;t.arms==="wave"&&(i.armR.rotation.x=-2.7+Math.sin(i.phase*2)*.4,i.armL.rotation.x=-2.7-Math.sin(i.phase*2)*.4),t.phone&&(i.armR.rotation.x=-1.9),t.crouch&&!t.driving&&(i.body.position.y=-.32*t.crouch,i.legL.rotation.x=-1*t.crouch,i.legR.rotation.x=-1*t.crouch,i.legL.position.y=.74-0),r>.01?(i.body.rotation.x=-1.5*r,i.body.position.y=.18*r):i.body.rotation.x=0}function Ni(i,e){let t=p.world.near(i.x,i.z),n=null;for(let s of t){let r=Ue(i.x,s.x0,s.x1),a=Ue(i.z,s.z0,s.z1),l=i.x-r,f=i.z-a,d=l*l+f*f;if(d<e*e)if(d>1e-8){let c=Math.sqrt(d);l/=c,f/=c,i.x=r+l*e,i.z=a+f*e,n={nx:l,nz:f}}else{let c=i.x-s.x0,u=s.x1-i.x,m=i.z-s.z0,g=s.z1-i.z,o=Math.min(c,u,m,g);o===c?(i.x=s.x0-e,n={nx:-1,nz:0}):o===u?(i.x=s.x1+e,n={nx:1,nz:0}):o===m?(i.z=s.z0-e,n={nx:0,nz:-1}):(i.z=s.z1+e,n={nx:0,nz:1})}}return n}var ah=i=>{i.x=Ue(i.x,-682,1050),i.z=Ue(i.z,-880,950)},Rv=i=>{let e=xt(Tv);return i==="cop"?{skin:e,shirt:1849976,pants:1319743,hair:xt(rh),cap:1319743}:i==="swat"?{skin:e,shirt:2237994,pants:2237994,hair:1118481,cap:2237994,sleeve:2237994}:i==="gang"?{skin:e,shirt:xt([9050650,6953610,1710618]),pants:2236962,hair:xt(rh),cap:Math.random()<.5?9050650:null}:{skin:e,shirt:xt(qd),pants:xt(Ev),hair:xt(rh),long:Math.random()<.3,cap:Math.random()<.12?xt(qd):null}},qs=class{constructor(e,t){this.kind=e,this.scene=t,this.h=Yd(Rv(e)),this.h.root.visible=!1,t.add(this.h.root),this.alive=!1,this.active=!1,this.x=0,this.z=0,this.y=0,this.vx=0,this.vz=0,this.heading=0,this.hp=100,this.state="idle",this.t=0,this.fireT=0,this.down=0,this.hostile=e==="cop"||e==="swat"||e==="gang",this.speedNow=0,this.weapon=e==="swat"?"smg":e==="cop"?"pistol":e==="gang"?xt(["pistol","smg"]):null,this.brave=Math.random()<.1,this.filmer=Math.random()<.2,this.jogger=!1,this.callT=0,this.h.setWeapon(this.weapon||"fists")}spawn(e,t,n,s={}){this.x=e,this.z=t,this.y=0,this.vx=this.vz=0,this.heading=n,this.hp=this.kind==="swat"?160:this.kind==="cop"?100:this.kind==="gang"?90:60,this.alive=!0,this.active=!0,this.state=s.state||"walk",this.t=he(3,10),this.down=0,this.downT=0,this.fade=0,this.jogger=!!s.jogger,this.dir=n,this.callT=0,this.fireT=he(.5,1.5),this.h.root.visible=!0,this.h.root.rotation.set(0,0,0),this.h.root.scale.setScalar(1),this.arrest=0,this.beach=!!s.beach,this.perf=!!s.perf,this.sync()}despawn(){this.alive=!1,this.active=!1,this.h.root.visible=!1}sync(){let e=this.h.root;e.position.set(this.x,this.y,this.z),e.rotation.y=this.heading}flee(e,t,n=7){if(!this.alive||this.hostile||this.state==="dead")return;if(this.filmer&&this.state!=="flee"&&Math.random()<.7){this.state="film",this.t=n,this.fx=e,this.fz=t;return}this.state="flee",this.t=n;let s=Math.atan2(this.x-e,this.z-t)+he(-.5,.5);this.dir=s}hit(e,t,n,s={}){return!this.alive||this.state==="dead"?!1:(this.hp-=e,this.vx+=t||0,this.vz+=n||0,p.audio&&p.audio.voice(Math.random()<.4?"scream":"ouch",this.x,this.z),this.hp<=0?(this.state="dead",this.t=14,this.downT=99,p.onPedKilled&&p.onPedKilled(this,s),!0):(s.knock||e>30?(this.state="down",this.downT=2.2):this.hostile||(this.brave&&s.src==="hero"?(this.state="fight",this.t=6):this.flee(p.player.x,p.player.z,8)),!1))}update(e){if(!this.alive)return;let t=p.player,n=t.x-this.x,s=t.z-this.z,r=n*n+s*s;if(r>32400&&this.state!=="dead"){this.despawn();return}this.h.root.visible=r<22500;let a=0,l={speed:0,melee:-1},f=0;if(Math.abs(this.vx)+Math.abs(this.vz)>.05){this.x+=this.vx*e,this.z+=this.vz*e;let d=Math.max(0,1-4*e);this.vx*=d,this.vz*=d}switch(this.state){case"dead":if(this.down=Math.min(1,this.down+e*3),this.t-=e,this.t<0&&(this.fade+=e,this.h.root.position.y=-this.fade*.8,this.fade>1.5)){this.despawn();return}l.down=this.down,this.sync(),this.fade>0&&(this.h.root.position.y=-this.fade*.8),Xs(this.h,e,l);return;case"down":this.down=Math.min(1,this.down+e*5),this.downT-=e,this.downT<=0&&(this.state=this.hostile?"chase":"flee",this.t=5);break;case"walk":{this.down=Math.max(0,this.down-e*4),a=this.jogger?4.4:1.7,this.t-=e,this.x+=Math.sin(this.dir)*a*e,this.z+=Math.cos(this.dir)*a*e,this.heading+=en(this.heading,this.dir)*Math.min(1,e*6),this.beach?this.t<=0&&(this.dir=he(0,6.28),this.t=he(3,8),Math.random()<.4&&(this.state="idle",this.t=he(3,9))):this.t<=0&&(this.t=he(8,25),Math.random()<.5?this.dir+=Math.PI:Math.random()<.4?(this.state="idle",this.t=he(2,7)):this.dir+=xt([Math.PI/2,-Math.PI/2]));break}case"idle":this.down=Math.max(0,this.down-e*4),this.t-=e,this.perf&&(l.arms="wave"),this.t<=0&&(this.state="walk",this.t=he(8,20));break;case"flee":{this.down=Math.max(0,this.down-e*4),a=6.2,this.t-=e,this.x+=Math.sin(this.dir)*a*e,this.z+=Math.cos(this.dir)*a*e,this.heading+=en(this.heading,this.dir)*Math.min(1,e*10),this.t<=0&&(this.state="walk",this.t=he(6,14));break}case"film":{this.t-=e,l.phone=!0,this.heading+=en(this.heading,Math.atan2(n,s))*Math.min(1,e*5),this.callT+=e,this.callT>3&&!this.called&&(this.called=!0,p.police&&p.police.report(this.x,this.z)),this.t<=0&&(this.state="walk",this.called=!1,this.t=6);break}case"fight":{a=4,r>2.2?(this.dir=Math.atan2(n,s),this.x+=Math.sin(this.dir)*a*e,this.z+=Math.cos(this.dir)*a*e):(this.fireT-=e,this.fireT<=0&&(this.fireT=.9,p.combat.damageHero(t,6,"punch")),l.melee=Math.max(0,1-this.fireT/.9)*.9),this.heading+=en(this.heading,Math.atan2(n,s))*Math.min(1,e*10),this.t-=e,this.t<=0&&(this.state="flee",this.t=5,this.dir=Math.atan2(-n,-s));break}case"chase":{this.down=Math.max(0,this.down-e*4),this.hostileAI(e,n,s,r,l),a=this.speedNow;break}}if(Ni(this,.38),ah(this),p.cars)for(let d of p.cars.list){if(!d.alive||d.dist2>900)continue;let c=this.x-d.x,u=this.z-d.z,m=d.rad+.35;if(c*c+u*u<m*m*1.6){let g=Math.abs(d.fwd);if(g>3.5&&this.state!=="dead"&&d.mode!=="parked"){let o=g*2.6,y=Math.atan2(c,u);this.vx+=Math.sin(d.heading)*g*.7,this.vz+=Math.cos(d.heading)*g*.7,this.hit(o,0,0,{knock:!0,src:d.driver==="player"?"hero":"car",car:d}),d.driver==="player"&&p.crime("hitrun",this.x,this.z,this.hostile?0:45,this)}else{let o=Math.sqrt(c*c+u*u)||1;this.x=d.x+c/o*m,this.z=d.z+u/o*m}}}this.speedNow=a,this.y=0,this.state!=="dead"&&this.state!=="down"&&this.state,this.sync(),l.speed=this.state==="down"?0:a,l.down=this.down,this.weapon&&this.state==="chase"&&this.aiming&&(l.aim=!0),Xs(this.h,e,l)}hostileAI(e,t,n,s,r){let a=p.player,l=Math.sqrt(s),f=this.kind==="swat"?32:this.kind==="gang"?26:28;this.fireT-=e;let d=a.vehicle?18:12,c=Math.atan2(t,n);this.heading+=en(this.heading,c)*Math.min(1,e*8),this.aiming=l<f+6,l>d?(this.speedNow=this.kind==="swat"?6:5.6,this.dir=c,this.x+=Math.sin(c)*this.speedNow*e,this.z+=Math.cos(c)*this.speedNow*e):this.speedNow=0,l<f&&this.fireT<=0&&p.combat.los(this.x,this.z,a.x,a.z)&&(this.fireT=this.kind==="swat"?.18:this.kind==="gang"?.5:.7,p.combat.npcShoot(this,a)),this.kind==="cop"&&l<2.2&&!a.vehicle&&p.wanted&&p.wanted.stars>0&&!p.combat.heroDead?(this.arrestT=(this.arrestT||0)+e,this.arrestT>2.2&&(this.arrestT=0,p.police.bust())):this.arrestT=0,l<2&&(r.melee=.5)}},bl=[{id:"karim",name:"Karim Vega",role:"Getaway Driver",color:"#5ec27a",style:{skin:14263418,shirt:2906682,pants:2899536,hair:1118481},ability:"Slow-mo driving + better handling"},{id:"dante",name:"Dante Ruiz",role:"Ex-Soldier",color:"#e0a040",style:{skin:15845792,shirt:6974010,pants:4872762,hair:5913114,cap:4872762},ability:"Slow-mo aiming + damage resistance"},{id:"mara",name:"Mara Quinn",role:"Hacker",color:"#c070ff",style:{skin:15251600,shirt:8010394,pants:1710618,hair:2824976,long:!0},ability:"Hack traffic, cameras and phones"}];function Zd(i){return bl.map((t,n)=>{let s={id:t.id,idx:n,name:t.name,role:t.role,color:t.color,ability:t.ability,x:0,z:0,y:0,vy:0,heading:0,hp:100,armor:0,stamina:100,cash:n===0?1500:n===1?800:600,vehicle:null,onGround:!0,weapons:{fists:{mag:0,res:0},bat:{mag:0,res:0},pistol:{mag:12,res:48}},cur:"pistol",style:{...t.style},outfit:0,skills:{driving:10,shooting:10,stamina:10},h:Yd(t.style),homeX:0,homeZ:0,wanderT:0,state:"idle",downT:0,down:0,dead:!1,deadT:0,meleeT:-1,crouch:0,aim:!1,fireT:0,reload:0,rollT:0,speed:0,abilityT:0,abilityCd:0};return s.h.setWeapon(s.cur),i.add(s.h.root),s})}var Cv=[null,15158332,3447003,15844367,1752220,16777215,1118481,16743344];function oh(i,e){i.outfit=e;let t=Cv[e]||i.style.shirt;i.h.torso.material=Vn(t),i.h.armL.children[0].material=Vn(t),i.h.armR.children[0].material=Vn(t)}function Zs(i,e,t,n){for(let s=0;s<12;s++){let r=he(0,6.28),a=he(t,n),l=i+Math.sin(r)*a,f=e+Math.cos(r)*a;if(l<-600||l>600||f<-600||f>600){if(l<-606&&l>-660&&Math.random()<.7)return{x:l,z:f,dir:he(0,6.28),beach:!0};continue}if(Math.random()<.5){let c=Mt(f),u=(Math.random()<.5?-1:1)*(yt(c)+1.6);return f=Me(c)+u,{x:l,z:f,dir:Math.random()<.5?Math.PI/2:-Math.PI/2}}else{let c=Mt(l),u=(Math.random()<.5?-1:1)*(yt(c)+1.6);return l=Me(c)+u,{x:l,z:f,dir:Math.random()<.5?0:Math.PI}}}return null}for(let i in zt)zt[i].id=i;var $d={compact:{n:"Pip Compact",L:3.7,W:1.7,H:.62,cabH:.52,cabL:.52,cabOff:-.1,v:34,acc:15,grip:7,turn:2.5,hp:90,m:.8,cols:[15158332,15844367,3447003,3066993,15528177]},sedan:{n:"Marlin Sedan",L:4.6,W:1.85,H:.66,cabH:.55,cabL:.52,cabOff:-.2,v:42,acc:17,grip:7,turn:2.4,hp:110,m:1,cols:[8359053,2899536,12436423,9316906,2775610,1710618]},sports:{n:"Veloce GT",L:4.4,W:1.95,H:.5,cabH:.42,cabL:.4,cabOff:-.1,v:62,acc:28,grip:8.6,turn:2.9,hp:100,m:.95,cols:[16722490,16763904,2795775,16742912,1118481]},muscle:{n:"Bruiser V8",L:4.9,W:1.96,H:.62,cabH:.46,cabL:.42,cabOff:-.3,v:55,acc:24,grip:6.5,turn:2.3,hp:120,m:1.15,cols:[1973790,12597547,2899600,15263976]},suv:{n:"Ridge SUV",L:4.8,W:2,H:.85,cabH:.62,cabL:.7,cabOff:-.3,v:44,acc:16,grip:6.5,turn:2.1,hp:150,m:1.4,cols:[1710618,14474460,3426654,6965802]},pickup:{n:"Dune Pickup",L:5.2,W:2,H:.8,cabH:.55,cabL:.38,cabOff:.9,bed:!0,v:42,acc:16,grip:6.5,turn:2.2,hp:140,m:1.3,cols:[9067050,13158600,2775690,11151914]},van:{n:"Hauler Van",L:5,W:2,H:1.5,cabH:0,cabL:0,cabOff:0,v:38,acc:13,grip:6,turn:1.9,hp:130,m:1.4,cols:[15790320,3828378,13676576,8026746]},motorcycle:{n:"Zip Bike",L:2.1,W:.7,H:.55,cabH:0,cabL:0,cabOff:0,v:58,acc:30,grip:9,turn:3.4,hp:50,m:.3,cols:[16724016,2121983,1118481,16763904]},police:{n:"CVPD Cruiser",L:4.7,W:1.9,H:.66,cabH:.55,cabL:.52,cabOff:-.2,v:56,acc:24,grip:7.5,turn:2.7,hp:150,m:1.1,cols:[1451082],police:!0},swat:{n:"SWAT Van",L:5.4,W:2.1,H:1.7,cabH:0,cabL:0,cabOff:0,v:46,acc:17,grip:6,turn:2,hp:260,m:1.8,cols:[1382428],police:!0},bus:{n:"City Bus",L:10.5,W:2.6,H:2.5,cabH:0,cabL:0,cabOff:0,v:28,acc:8,grip:5,turn:1.4,hp:400,m:3.2,cols:[2787914,13650464],bus:!0},armored:{n:"Armored Truck",L:6,W:2.4,H:2,cabH:0,cabL:0,cabOff:0,v:32,acc:11,grip:5.5,turn:1.7,hp:520,m:3,cols:[6975352]}},Pv=["compact","sedan","sedan","sedan","suv","pickup","van","muscle","compact","sports","bus"],Ot=(i,e)=>{let t=new Ve(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return i.setAttribute("color",new Gt(s,3)),i},vt=(i,e,t,n,s,r)=>new ht(i,e,t).translate(n,s,r).toNonIndexed(),lh={},Iv=new jt(1,1,.28,14).rotateZ(Math.PI/2),Lv=new gt({color:1381653}),Jd=new Map,Sl=i=>{let e=Jd.get(i);return e||(e=new Gr({color:i,shininess:70,specular:5592405}),Jd.set(i,e)),e},Dv=new gt({vertexColors:!0}),jd=new pt({color:12303274}),Qd=new pt({color:6689041}),Nv=new pt({color:16719904}),Uv=new gt({color:1710102}),ch=new pt({color:16719904}),hh=new pt({color:2117887}),fb=new pt({color:2236979});function zv(i){if(lh[i])return lh[i];let e=$d[i],t=i==="bus"?.55:i==="motorcycle"?.32:i==="armored"||i==="swat"?.5:.36,n=t*.85,s=[],r=[],a=e.H;if(i==="motorcycle")s.push(vt(.28,.28,1,0,n+.38,0),vt(.3,.18,.5,0,n+.62,-.2)),r.push(Ot(vt(.12,.5,.12,0,n+.4,.78),3355443),Ot(vt(.7,.06,.06,0,n+.75,.78),2236962),Ot(vt(.2,.12,.3,0,n+.78,-.5),1710618));else if(e.bus)s.push(vt(e.W,e.H*.78,e.L,0,n+e.H*.39+.15,0)),r.push(Ot(vt(e.W+.03,e.H*.3,e.L*.9,0,n+e.H*.62,0),1385004),Ot(vt(e.W*.9,e.H*.35,.05,0,n+e.H*.6,e.L/2+.01),1385004),Ot(vt(e.W,.5,e.L,0,n+.2,0),2236962));else if(e.cabH===0)s.push(vt(e.W,e.H*.75,e.L,0,n+e.H*.375+.2,0)),r.push(Ot(vt(e.W*.9,e.H*.28,.06,0,n+e.H*.55,e.L/2+.01),1385004),Ot(vt(e.W+.02,.25,e.L,0,n+.2,0),1973790)),i==="armored"&&r.push(Ot(vt(e.W*.8,.25,.06,0,n+e.H*.62,-e.L/2-.01),2236962),Ot(vt(.5,e.H*.2,e.L*.5,e.W/2+.01,n+e.H*.5,-.6),4475472)),i==="swat"&&r.push(Ot(vt(e.W+.02,.2,e.L*.8,0,n+e.H*.55,-.2),5593696));else{s.push(vt(e.W,a,e.L,0,n+a/2,0));let m=e.L*e.cabL,g=e.cabOff,o=e.W*.88;s.push(vt(o,e.cabH,m,0,n+a+e.cabH/2,g)),r.push(Ot(vt(o+.03,e.cabH*.62,m*.9,0,n+a+e.cabH*.52,g),1450542),Ot(vt(o*.9,e.cabH*.6,m+.03,0,n+a+e.cabH*.5,g),1450542)),r.push(Ot(vt(e.W+.04,.16,.14,0,n+.22,e.L/2),2236962),Ot(vt(e.W+.04,.16,.14,0,n+.22,-e.L/2),2236962),Ot(vt(e.W*.5,.14,.05,0,n+.5,e.L/2+.01),1118481)),e.bed&&r.push(Ot(vt(e.W*.92,.35,e.L*.4,0,n+a+.15,-e.L*.28),2763306)),i==="sports"&&r.push(Ot(vt(e.W*.9,.06,.3,0,n+a+.35,-e.L/2+.1),1118481)),e.police&&r.push(Ot(vt(e.W*.5,.1,e.L*.5,0,n+a*.5,0),15790320),Ot(vt(o*.5,.12,.3,0,n+a+e.cabH+.04,g),2236962)),i==="muscle"&&r.push(Ot(vt(.5,.1,e.L*.35,0,n+a+.02,e.L*.28),2236962))}let l=m=>Ws(m),f={paint:l(s),detail:r.length?l(r):null,wr:t,gnd:n,T:e},d=e.W*.34,c=e.L/2+.01,u=n+Math.min(e.H,1)*.62;return f.head=Ws([vt(.34,.14,.04,d,u,c),vt(.34,.14,.04,-d,u,c)]),f.tail=Ws([vt(.34,.14,.04,d,u,-c),vt(.34,.14,.04,-d,u,-c)]),lh[i]=f,f}var uh=[];function ef(i,e,t,n,s=16,r=9,a=3.6){uh.push({x:e,z:t,heading:n,len:s,w:r,h:a,sin:Math.sin(n),cos:Math.cos(n)});let l=new Ns;l.moveTo(0,0),l.lineTo(s,0),l.lineTo(s,a),l.lineTo(0,0);let f=new kr(l,{depth:r,bevelEnabled:!1});f.translate(0,0,-r/2),f.rotateY(-Math.PI/2);let d=new ze(f,new gt({color:13150272}));d.position.set(e,0,t),d.rotation.y=n,d.castShadow=!0,d.receiveShadow=!0,i.add(d);let c=new ze(new an(r*.9,.3),new pt({color:1118481}));return c.rotation.x=-Math.PI/2,c.position.set(0,0,0),d}function Fv(i,e){let t=0;for(let n of uh){let s=i-n.x,r=e-n.z,a=s*n.sin+r*n.cos,l=s*n.cos-r*n.sin;a>0&&a<n.len&&Math.abs(l)<n.w/2&&(t=Math.max(t,n.h*(a/n.len)))}return t}function Ov(i,e){for(let t of uh){let n=i-t.x,s=e-t.z,r=n*t.sin+s*t.cos,a=n*t.cos-s*t.sin;if(r>0&&r<t.len&&Math.abs(a)<t.w/2)return t.h/t.len}return 0}function tf(i){if(p.hackT>0)return"red";let e=(p.clockT||0)%26,t=e<11,n=e>=11&&e<13,s=e>=13&&e<24,r=e>=24;return i==="z"?t?"green":n?"yellow":"red":s?"green":r?"yellow":"red"}var Bv=1,ns=class{constructor(e,t,n){this.id=Bv++,this.type=e;let s=$d[e];this.T=s,this.scene=n;let r=zv(e);this.geo=r,this.root=new Nt,this.body=new Nt,this.root.add(this.body),this.color=t===void 0?xt(s.cols):t,this.paintMesh=new ze(r.paint,Sl(this.color)),this.body.add(this.paintMesh),r.detail&&(this.detMesh=new ze(r.detail,Dv),this.body.add(this.detMesh)),this.headMesh=new ze(r.head,jd),this.tailMesh=new ze(r.tail,Qd),this.body.add(this.headMesh,this.tailMesh),this.paintMesh.castShadow=!0,this.detMesh&&(this.detMesh.castShadow=!0),this.wheels=[];let a=r.wr,l=s.W/2-.12,f=s.L/2-a*1.6-(s.bus?.5:0),d=-(s.L/2-a*1.6-(s.bus?.9:0)),c=e==="motorcycle"?[[0,f*.95,!0],[0,d*.95,!1]]:[[l,f,!0],[-l,f,!0],[l,d,!1],[-l,d,!1]];for(let u of c){let m=new Nt;m.position.set(u[0],a,u[1]);let g=new ze(Iv,Lv);g.scale.set(e==="motorcycle"?.5:1,a,a),m.add(g),this.root.add(m),this.wheels.push({pv:m,m:g,front:u[2]})}if(s.police&&e==="police"){this.barR=new ze(new ht(.5,.14,.3),ch),this.barB=new ze(new ht(.5,.14,.3),hh);let u=r.gnd+s.H+s.cabH+.1;this.barR.position.set(.28,u,s.cabOff),this.barB.position.set(-.28,u,s.cabOff),this.body.add(this.barR,this.barB)}if(e==="swat"){this.barR=new ze(new ht(.5,.14,.3),ch),this.barB=new ze(new ht(.5,.14,.3),hh);let u=r.gnd+s.H*.82;this.barR.position.set(.4,u,1.5),this.barB.position.set(-.4,u,1.5),this.body.add(this.barR,this.barB)}this.rad=Math.max(.8,s.W*.5),this.off=Math.max(0,s.L/2-this.rad-.1),this.maxhp=s.hp,this.hp=s.hp,this.mass=s.m,this.x=0,this.z=0,this.y=0,this.vy=0,this.heading=0,this.vx=0,this.vz=0,this.fwd=0,this.lat=0,this.steer=0,this.steerIn=0,this.throttle=0,this.hb=!1,this.yawRate=0,this.pitch=0,this.roll=0,this.bounce=0,this.bv=0,this.mode="parked",this.driver=null,this.alive=!1,this.ai=null,this.upg={engine:0,brakes:0,tires:0,armor:0},this.dist2=1e9,this.burning=0,this.wreck=!1,this.air=null,this.stuck=0,this.horn=0,this.pg=0,this.gvp=0,this.dent=0,this.hornT=0,this.root.visible=!1,n.add(this.root)}place(e,t,n,s){this.x=e,this.z=t,this.y=0,this.vy=0,this.heading=n,this.vx=this.vz=0,this.fwd=this.lat=0,this.mode=s,this.alive=!0,this.hp=this.maxhp,this.wreck=!1,this.burning=0,this.driver=null,this.dent=0,this.paintMesh.material=Sl(this.color),this.body.scale.set(1,1,1),this.yawRate=0,this.air=null,this.exploded=!1,this.root.visible=!0,this.sync()}setColor(e){this.color=e,this.wreck||(this.paintMesh.material=Sl(e))}sync(){this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.heading,this.body.rotation.x=this.pitch,this.body.rotation.z=this.roll,this.body.position.y=this.bounce}circles(){return this.off<.3?[[0]]:[[this.off],[-this.off]]}damage(e,t){!this.alive||this.wreck||(e*=Math.pow(.82,this.upg.armor),this.hp-=e,this.lastSrc=t,this.driver&&this.driver!=="player"&&t==="hero"&&p.crime("carshot",this.x,this.z,10),this.hp<=0&&this.explode())}explode(){if(this.exploded)return;this.exploded=!0,this.hp=0,this.wreck=!0,this.paintMesh.material=Uv,this.burning=25,p.combat&&p.combat.explosion(this.x,this.z,this.y+1,{radius:9,dmg:90,src:this.lastSrc||"car",skip:this}),this.driver==="player"?(p.player.vehicle=null,p.exitVehicleForced(this,!0)):this.driver&&(this.driver=null),this.mode="wreck",this.throttle=0,this.vy=6,this.y+=.1,this.air={t:0},this.vx*=.4,this.vz*=.4,this.ai=null,p.onCarDestroyed&&p.onCarDestroyed(this)}step(e){if(!this.alive)return;let t=p.player;this.dist2=(this.x-t.x)*(this.x-t.x)+(this.z-t.z)*(this.z-t.z);let n=this.dist2<260*260;if(this.root.visible=this.dist2<52900||this.driver==="player",this.mode==="parked"||!n&&this.mode!=="traffic"){this.mode==="wreck"&&this.burning>0&&(this.burning-=e,n&&this.dist2<6400&&Kd(this));return}if(this.mode==="traffic"){if(!n)return;this.trafficStep(e),this.sync(),this.wheelAnim(e);return}this.driver==="player"||(this.ai&&this.mode==="free"?this.aiDrive(e):this.mode==="free"&&(this.throttle=0,this.hb=this.speedAbs()>1,this.steerIn=0)),this.mode==="wreck"&&(this.throttle=0,this.hb=!0,this.steerIn=0),this.phys(e),this.mode==="free"&&!this.driver&&!this.ai&&Math.abs(this.fwd)<.3&&Math.abs(this.lat)<.3&&!this.air?(this.idleT=(this.idleT||0)+e,this.idleT>4&&(this.mode="parked",this.idleT=0)):this.idleT=0,this.hp<this.maxhp*.3&&!this.wreck&&(Math.random()<e*14&&p.fx.smoke(this.x+Math.sin(this.heading)*this.T.L*.35,this.y+1,this.z+Math.cos(this.heading)*this.T.L*.35,1,.15),this.hp<this.maxhp*.14&&Math.random()<e*20&&p.fx.fire(this.x+Math.sin(this.heading)*this.T.L*.3,this.y+.9,this.z+Math.cos(this.heading)*this.T.L*.3),this.hp<this.maxhp*.12&&(this.hp-=e*(this.maxhp*.02),this.hp<=0&&this.explode())),this.wreck&&this.burning>0&&(this.burning-=e,Kd(this)),this.sync(),this.wheelAnim(e)}speedAbs(){return Math.hypot(this.vx,this.vz)}wheelAnim(e){let t=this.fwd*e/this.geo.wr;for(let n of this.wheels)n.m.rotation.x+=t,n.front&&(n.pv.rotation.y=-this.steer*.5);this.barR&&(this.ai||this.driver==="player"||this.mode)}phys(e){let t=this.T,n=this.upg;this.steer=je(this.steer,this.steerIn,Math.min(1,e*9));let s=p.U.uWet.value,r=this.driver==="player"?p.player.skills.driving*.003+(p.player.id==="karim"?.12:0):0,a=Ue(this.fwd/5,-1,1)*(this.fwd<0?.8:1),l=t.turn*(1/(1+Math.abs(this.fwd)/46))*(this.hb?1.7:1)*(1+r);this.yawRate=je(this.yawRate,-this.steer*l*a,Math.min(1,e*9)),this.air?this.heading+=this.yawRate*e*.3:this.heading+=this.yawRate*e;let f=this.heading,d=Math.sin(f),c=Math.cos(f),u=Math.cos(f),m=-Math.sin(f),g=this.vx*d+this.vz*c,o=this.vx*u+this.vz*m,y=t.v*(1+.06*n.engine)*(this.vmul||1),x=t.acc*(1+.12*n.engine),h=38+10*n.brakes;if(!this.air){if(this.throttle>0)g<-.5?g+=this.throttle*h*e:g+=this.throttle*x*Math.max(0,1-g/y)*e;else if(this.throttle<0)g>.5?g-=-this.throttle*h*e:g+=this.throttle*x*.65*Math.max(0,1- -g/(y*.35))*e;else{let _=Math.min(Math.abs(g),(2.2+Math.abs(g)*.06)*e);g-=Math.sign(g)*_}if(this.hb){let _=Math.min(Math.abs(g),14*e);g-=Math.sign(g)*_}g-=g*Math.abs(g)*.0014*e;let w=(this.hb?.9:t.grip*(1+.1*n.tires)*je(1,.72,s))*(1+r*.5)*(Math.abs(this.steer)>.6&&Math.abs(g)>28?.8:1);o*=Math.exp(-w*e),Math.abs(o)>4.5&&Math.abs(g)>6&&this.dist2<3600&&(p.fx.tireSmoke(this.x-d*1.2+u*.7,this.z-c*1.2+m*.7),p.fx.tireSmoke(this.x-d*1.2-u*.7,this.z-c*1.2-m*.7),this.driver==="player"&&(p.player.skills.driving=Math.min(100,p.player.skills.driving+e*.05)))}this.fwd=g,this.lat=o,this.vx=d*g+u*o,this.vz=c*g+m*o;let v=this.x,b=this.z;this.x+=this.vx*e,this.z+=this.vz*e;let M=Fv(this.x,this.z),T=Ov(this.x,this.z);if(!this.air)M<this.pg-.01&&this.gvp>1.5&&this.y>M+.05?(this.air={t:0,pitch:0,flips:0,roll:0,dist:0,sx:this.x,sz:this.z},this.vy=this.gvp,this.y=this.pg):(this.gvp=(M-this.y)/Math.max(e,.001),this.y=M,this.pitch=je(this.pitch,-Math.atan(T)*Math.sign(1),Math.min(1,e*8))),this.pg=M;else{this.vy-=24*e,this.y+=this.vy*e,this.air.t+=e;let w=this.driver==="player"&&p.input.moveY||0;if(this.air.pitchV=je(this.air.pitchV||0,w*2.4,e*3),this.pitch+=this.air.pitchV*e,this.air.pitchAcc=(this.air.pitchAcc||0)+this.air.pitchV*e,this.driver==="player"&&(this.roll+=(p.input.camX||0)*0),this.pitch+=(this.vy>0?-.25:.3)*e*(this.air.pitchV?0:1),this.y<=M){let _=-this.vy;this.y=M;let S=Math.abs(this.air.pitchAcc||0)/6.28,I=this.air.t;this.pg=M,this.air.landed=!0;let R=this.air;this.air=null,this.vy=0,this.pitch=0,this.bounce=-.2,_>7&&(this.damage((_-7)*5,"fall"),p.audio&&p.audio.impact(Ue(_/25,.3,1),this.x,this.z),p.fx.dust(this.x,.3,this.z,5)),this.driver==="player"&&I>.6&&p.onStunt&&p.onStunt(I,Math.hypot(this.x-R.sx,this.z-R.sz),S,this),this.mode}}if(this.air&&this.mode!=="wreck"&&this.y<M&&(this.y=M),!this.air&&this.mode!=="wreck"){let w=Ue((this.fwd-this.prevFwd||0)/Math.max(e,.001)*.004,-.05,.05);this.prevFwd=this.fwd,this.pitch=je(this.pitch,-w*0+(this.pitch<0&&T>0?this.pitch:0),Math.min(1,e*4)),this.roll=je(this.roll,Ue(-this.steer*this.fwd*.0016+this.lat*.01,-.1,.1),Math.min(1,e*6))}this.bv+=(-this.bounce*90-this.bv*9)*e,this.bounce+=this.bv*e;for(let w of this.circles()){let _={x:this.x+d*w[0],z:this.z+c*w[0]},S=_.x,I=_.z;if(this.y>1&&this.air)continue;let R=Ni(_,this.rad);if(R){this.x+=_.x-S,this.z+=_.z-I;let L=this.vx*R.nx+this.vz*R.nz;if(L<0){let V=-L;this.vx-=1.25*L*R.nx,this.vz-=1.25*L*R.nz,this.vx*=.92,this.vz*=.92,this.onImpact(V,_.x,_.z)}}}this.x<-682&&(this.x=-682,this.vx=Math.max(0,this.vx)),this.x=Math.min(this.x,1050),this.z=Ue(this.z,-880,950)}onImpact(e,t,n){if(e<3)return;let s=Ue(e/25,.1,1);e>5&&(this.damage((e-5)*2.4*(this.driver==="player",1),"crash"),p.fx.spark(t,.8,n,Math.min(10,e|0)),e>9&&p.fx.smoke(t,.8,n,2,.4)),this.dent=Math.min(.14,this.dent+e*.003),this.body.scale.set(1-this.dent*.5,1-this.dent*.3,1-this.dent),this.bounce=-.08*s,p.audio&&e>4&&p.audio.impact(s,t,n),this.driver==="player"&&(p.combat&&p.combat.shake(s*.7),e>14&&p.slowmoPulse&&p.slowmoPulse(.35,.4))}aiDrive(e){let t=this.ai;if(!t)return;let n=t.tx!==void 0?t.tx:p.player.x,s=t.tz!==void 0?t.tz:p.player.z;t.follow&&(n=t.follow.x,s=t.follow.z);let r=n-this.x,a=s-this.z,l=Math.hypot(r,a);this.stuck=this.stuck||0;let f={x:n,z:s};l>40&&!t.direct&&(f=kv(this,n,s));let d=Math.atan2(f.x-this.x,f.z-this.z),c=en(this.heading,d);if(this.unstuck>0){this.unstuck-=e,this.throttle=-1,this.steerIn=this.unstuckSteer,this.hb=!1;return}this.hb=!1,this.steerIn=-Ue(c*2.2,-1,1);let u=1,m=Math.abs(this.fwd);Math.abs(c)>1.6&&m>14?u=-.4:Math.abs(c)>.9&&(u=.55),m>26&&Math.abs(c)>.5&&(u=.2),t.maxSpeed&&m>t.maxSpeed&&(u=Math.min(u,-.2)),t.stopDist&&l<t.stopDist&&(u=0,this.hb=!0),this.throttle=u,m<1.2&&u>0&&l>t.stopDist+3?(this.stuck+=e,this.stuck>1.1&&(this.unstuck=1.1,this.unstuckSteer=xt([-1,1]),this.stuck=0)):this.stuck=0}initTraffic(e,t,n,s,r=0){this.mode="traffic",this.tr={ai:e,aj:t,dx:n,dz:s,s:r,off:{x:0,z:0},v:0,vt:he(10,15),wait:0,hw:0};let l=yt(s!==0?e:t)*.5,f=-s,d=n;this.tr.off={x:f*l,z:d*l},this.tr.lane=l,this.heading=Math.atan2(n,s),this.updateTrafficPos(),this.tr.v=this.tr.vt,this.driver="ai"}updateTrafficPos(){let e=this.tr,t=Me(e.ai),n=Me(e.aj);this.x=t+e.dx*e.s+e.off.x,this.z=n+e.dz*e.s+e.off.z,this.vx=e.dx*e.v,this.vz=e.dz*e.v,this.fwd=e.v}trafficStep(e){let t=this.tr,n=t.dx!==0?"x":"z",s=yt(n==="x"?t.aj:t.ai),r=t.ai+t.dx,a=t.aj+t.dz,d=100-yt(n==="x"?r:a)-3.5,c=t.vt*(this.hp<this.maxhp*.5?.6:1),u=tf(n==="x"?"x":"z");u!=="green"&&t.s<d+.5&&t.s>d-14&&!(u==="yellow"&&t.s>d-4)&&(c=Math.min(c,Math.max(0,(d-t.s)*1.2)));let m=t.dx,g=t.dz,o=14,y=999;for(let b of p.cars.list){if(b===this||!b.alive||b.dist2>52900)continue;let M=b.x-this.x,T=b.z-this.z,w=M*m+T*g;if(w<.5||w>o+b.T.L/2)continue;Math.abs(M*-g+T*m)<2.1+(b.T.W-1.8)*.3&&(y=Math.min(y,w-b.T.L/2-this.T.L/2))}if(p.peds)for(let b of p.peds.list){if(!b.alive||b.state==="dead")continue;let M=b.x-this.x,T=b.z-this.z,w=M*m+T*g;if(w<.5||w>9)continue;Math.abs(M*-g+T*m)<1.5&&(y=Math.min(y,w-this.T.L/2-.5))}if(y<o?(c=Math.min(c,Math.max(0,(y-2.4)*1.6)),y<5&&t.v<2&&(t.wait+=e,t.wait>1.2&&Math.random()<e*.6&&p.audio&&p.audio.horn(this.x,this.z,1+he(-.1,.1)))):t.wait=0,t.v<c?t.v=Math.min(c,t.v+8*e):t.v=Math.max(c,t.v-18*e),t.s+=t.v*e,this.fwd=t.v,t.s>=100){t.ai=r,t.aj=a,t.s=t.s-100;let b=[],M=[[1,0],[-1,0],[0,1],[0,-1]];for(let V of M){if(V[0]===-t.dx&&V[1]===-t.dz)continue;let J=t.ai+V[0],z=t.aj+V[1];if(J<0||J>12||z<0||z>12)continue;let G=V[0]===t.dx&&V[1]===t.dz;b.push([V,G?4:1.5])}b.length||b.push([[-t.dx,-t.dz],1]);let T=0;for(let V of b)T+=V[1];let w=Math.random()*T,_=b[0][0];for(let V of b)if(w-=V[1],w<=0){_=V[0];break}let S={x:this.x,z:this.z};t.dx=_[0],t.dz=_[1];let I=yt(t.dz!==0?t.ai:t.aj);t.lane=I*.5;let R=Me(t.ai),L=Me(t.aj);t.off={x:S.x-(R+t.dx*t.s),z:S.z-(L+t.dz*t.s)},t.vt=t.ai===6&&t.dz!==0||t.aj===6&&t.dx!==0?he(20,26):he(10,15)}let x=-t.dz,h=t.dx;t.off.x=je(t.off.x,x*t.lane,Math.min(1,e*.9)),t.off.z=je(t.off.z,h*t.lane,Math.min(1,e*.9));let v=Math.atan2(t.dx,t.dz);this.heading+=en(this.heading,v)*Math.min(1,e*3.2),this.updateTrafficPos(),this.pitch=je(this.pitch,0,.1),this.roll=0}};function Kd(i){Math.random()<.5&&p.fx.fire(i.x+he(-1,1),i.y+1,i.z+he(-1,1),1),Math.random()<.2&&p.fx.smoke(i.x,i.y+1.5,i.z,1,.12)}function kv(i,e,t){let n=Mt(i.x),s=Mt(i.z),r=Mt(e),a=Mt(t),l=Math.abs(i.x-Me(n))<yt(n)+2,f=Math.abs(i.z-Me(s))<yt(s)+2,d=Math.sin(i.heading),c=Math.cos(i.heading);if(l&&f){let g=r-n,o=a-s,y;return g===0?y=!1:o===0?y=!0:y=Math.abs(e-i.x)>Math.abs(t-i.z),y&&g!==0?{x:Me(Ue(n+Math.sign(g),0,12)),z:Me(s)}:o!==0?{x:Me(n),z:Me(Ue(s+Math.sign(o),0,12))}:{x:e,z:t}}if(f){let g=Math.abs(d)>.3?Math.sign(d):Math.sign(e-i.x)||1,o=Ue(Math.round((i.x+600)/100+g*.5+(g>0?.5:-.5)),0,12);return o=g>0?Math.ceil((i.x+600)/100-.1):Math.floor((i.x+600)/100+.1),o=Ue(o,0,12),n===r&&Math.abs(i.x-Me(r))<30?{x:Me(r),z:Me(s)}:{x:Me(o),z:Me(s)}}if(l){let o=(Math.abs(c)>.3?Math.sign(c):Math.sign(t-i.z)||1)>0?Math.ceil((i.z+600)/100-.1):Math.floor((i.z+600)/100+.1);return o=Ue(o,0,12),s===a&&Math.abs(i.z-Me(a))<30?{x:Me(n),z:Me(a)}:{x:Me(n),z:Me(o)}}let u=Math.abs(i.x-Me(n)),m=Math.abs(i.z-Me(s));return u<m?{x:Me(n),z:i.z}:{x:i.x,z:Me(s)}}function nf(i){let e={list:[],scene:i,maxTraffic:16,trafficN:0};p.cars=e,e.spawn=(r,a,l,f,d="parked",c)=>{let u=new ns(r,c,i);return u.place(a,l,f,d),e.list.push(u),u},e.remove=r=>{r.alive=!1,r.root.visible=!1},e.populateParked=r=>{let a=0;for(;r>0&&a++<800;){let l=jn(0,12),f=Math.random()<.5,c=jn(-6,5)*100+he(18,82),u=yt(l),m=Math.random()<.5?-1:1,g=m*(u-1.9),o,y,x;if(f?(y=Me(l)+g,o=c,x=m>0?-Math.PI/2:Math.PI/2):(o=Me(l)+g,y=c,x=m>0?0:Math.PI),Math.abs(o)>590||Math.abs(y)>590)continue;let h=xt(["compact","sedan","sedan","sedan","suv","pickup","van","muscle","sports","compact"]);e.spawn(h,o,y,x,"parked"),r--}},e.spawnTrafficAt=(r,a,l,f,d)=>{let c=d||xt(Pv),u=new ns(c,void 0,i);return u.place(0,0,0,"traffic"),u.initTraffic(r,a,l,f,he(5,60)),u.root.visible=!0,e.list.push(u),e.trafficN++,u},e.respawnTraffic=r=>{let a=p.player;for(let l=0;l<20;l++){let f=Ue(Mt(a.x)+jn(-3,3),0,12),d=Ue(Mt(a.z)+jn(-3,3),0,12),u=xt([[1,0],[-1,0],[0,1],[0,-1]]);if(f+u[0]<0||f+u[0]>12||d+u[1]<0||d+u[1]>12)continue;let m=Me(f)+u[0]*50,g=Me(d)+u[1]*50,o=Math.hypot(m-a.x,g-a.z);if(!(o<110||o>240))return r.place(0,0,0,"traffic"),r.initTraffic(f,d,u[0],u[1],he(0,60)),r.vx=r.vz=0,!0}return!1},e.populateTraffic=r=>{e.maxTraffic=r;for(let a=0;a<r;a++){let l=jn(0,12),f=jn(0,12),d=xt([[1,0],[-1,0],[0,1],[0,-1]]);if(l+d[0]<0||l+d[0]>12||f+d[1]<0||f+d[1]>12){a--;continue}e.spawnTrafficAt(l,f,d[0],d[1])}};let t=0;e.update=r=>{let a=e.list;for(let f of a)f.step(r);if(a.length){t=(t+1)%a.length;let f=a[t];f.alive&&f.mode==="traffic"&&f.dist2>270*270?e.respawnTraffic(f):f.alive&&(f.hitTraffic||f.recycle)&&f.dist2>260*260&&f.mode!=="wreck"&&f.driver!=="player"&&!f.keep?f.ai==null&&(f.hitTraffic=!1,f.recycle=!1,f.driver="ai",e.respawnTraffic(f)):f.alive&&f.mode==="wreck"&&f.dist2>4e4&&!f.keep&&(f.driver=null,f.exploded=!1,f.wreck=!1,f.paintMesh.material=Sl(f.color),e.respawnTraffic(f))}let l=a.length;for(let f=0;f<l;f++){let d=a[f];if(!(!d.alive||d.dist2>4e4))for(let c=f+1;c<l;c++){let u=a[c];if(!u.alive||u.dist2>4e4||d.mode==="parked"&&u.mode==="parked")continue;let m=u.x-d.x,g=u.z-d.z,o=d.T.L/2+u.T.L/2;if(m*m+g*g>o*o||Math.abs(d.y-u.y)>1.5)continue;let y=d.circles(),x=u.circles(),h=!1;for(let v of y){let b=d.x+Math.sin(d.heading)*v[0],M=d.z+Math.cos(d.heading)*v[0];for(let T of x){let w=u.x+Math.sin(u.heading)*T[0],_=u.z+Math.cos(u.heading)*T[0],S=b-w,I=M-_,R=Math.hypot(S,I),L=d.rad+u.rad;if(R<L&&R>1e-4){h=!0,S/=R,I/=R;let V=L-R,J=d.mode==="parked"?d.mass*3:d.mass,z=u.mode==="parked"?u.mass*3:u.mass,G=z/(J+z),D=J/(J+z);d.x+=S*V*G,d.z+=I*V*G,u.x-=S*V*D,u.z-=I*V*D;let B=(d.vx-u.vx)*S+(d.vz-u.vz)*I;if(B<0){let U=-1.3*B/(1/J+1/z);d.vx+=S*U/J,d.vz+=I*U/J,u.vx-=S*U/z,u.vz-=I*U/z;let H=-B;if(H>2.5){let X=Ue(H/25,.1,1);H>5&&(d.damage((H-5)*2.2*D*2,u.driver==="player"?"hero":"car"),u.damage((H-5)*2.2*G*2,d.driver==="player"?"hero":"car")),d.dent=Math.min(.14,d.dent+H*.002),u.dent=Math.min(.14,u.dent+H*.002),d.body.scale.set(1-d.dent*.5,1-d.dent*.3,1-d.dent),u.body.scale.set(1-u.dent*.5,1-u.dent*.3,1-u.dent);let E=(b+w)/2,F=(M+_)/2;p.fx.spark(E,.8,F,Math.min(8,H|0)),p.audio&&p.audio.impact(X,E,F),(d.driver==="player"||u.driver==="player")&&(p.combat.shake(X*.6),H>14&&p.slowmoPulse&&p.slowmoPulse(.35,.35)),p.onCarCrash&&p.onCarCrash(d,u,H)}}for(let U of[d,u])(U.mode==="parked"||U.mode==="traffic")&&(U.mode==="traffic"?(U.mode="free",U.hitTraffic=!0,U.driver="ai",U.ai=null,U.fwd=Math.hypot(U.vx,U.vz)*.5):U.mode="free",U.hb=!1)}}}}}},e.nearestEnterable=(r,a,l=4)=>{let f=null,d=l*l;for(let c of e.list){if(!c.alive||c.wreck||c.driver==="player"||c.type==="bus"&&!1)continue;let u=(c.x-r)**2+(c.z-a)**2;u<d&&(d=u,f=c)}return f},e.flash=r=>{let a=Math.floor(r*6)%2;ch.color.setHex(a?16719904:3346448),hh.color.setHex(a?1054771:2121983);let l=p.U.uNight.value;jd.color.setRGB(je(.55,1,l),je(.55,.95,l),je(.5,.7,l)),Qd.color.setRGB(je(.4,.8,l),.05,.05)},e.tailB=Nv;let n=[],s=[new pt({color:2293572}),new pt({color:16763938}),new pt({color:16720435})];for(let r=0;r<24;r++){let a=new Nt,l=new ze(new ht(.2,5,.2).translate(0,2.5,0),new gt({color:2763824})),f=new ze(new ht(.5,.5,.5).translate(0,5.2,0),s[2].clone());a.add(l,f),a.visible=!1,i.add(a),n.push({g:a,head:f})}return e.updateSignals=()=>{let r=p.player,a=Mt(r.x),l=Mt(r.z),f=0;for(let d=-1;d<=1&&f<24;d++)for(let c=-1;c<=1&&f<24;c++){let u=a+d,m=l+c;if(u<0||u>12||m<0||m>12)continue;let g=Me(u),o=Me(m),y=yt(u)+1.2,x=yt(m)+1.2,h=[[y,x,"z"],[-y,-x,"z"],[-y,x,"x"],[y,-x,"x"]];for(let v of h){if(f>=24)break;let b=n[f++];b.g.visible=!0,b.g.position.set(g+v[0],0,o+v[1]);let M=tf(v[2]);b.head.material.color.setHex(M==="green"?2293589:M==="yellow"?16763938:16720435)}}for(;f<24;f++)n[f].g.visible=!1},e}function sf(i){let e={heroDead:!1,shakeAmt:0,spreadBloom:0,assistTarget:null,projectiles:[],barrels:[],embers:[]};p.combat=e,e.shake=c=>{e.shakeAmt=Math.max(e.shakeAmt,c)};let t=new gt({color:12597802}),n=new gt({color:15257648}),s=new gt({color:14211288}),r=new gt({color:13378082});e.initBarrels=c=>{for(let u of c){let m=new Nt;if(u.t==="barrel"){m.add(new ze(new jt(.45,.45,1.1,10).translate(0,.55,0),t));let g=new ze(new jt(.46,.46,.18,10).translate(0,.6,0),n);m.add(g)}else m.add(new ze(new ht(.9,1.6,.6).translate(0,.8,0),s)),m.add(new ze(new ht(.95,.35,.65).translate(0,1.6,0),r));m.position.set(u.x,0,u.z),m.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),i.add(m),e.barrels.push({x:u.x,z:u.z,t:u.t,hp:u.t==="barrel"?25:45,mesh:m,alive:!0,respawn:0})}},e.los=(c,u,m,g)=>{let o=Math.hypot(m-c,g-u),y=Math.ceil(o/4);for(let x=1;x<y;x++){let h=x/y,v=c+(m-c)*h,b=u+(g-u)*h;for(let M of p.world.near(v,b))if(M.h>2.2&&v>M.x0&&v<M.x1&&b>M.z0&&b<M.z1)return!1}return!0};let a=new q;function l(c,u,m){let g=new Set,o={t:m,n:null},y=Math.ceil(Math.min(m,400)/40);for(let x=0;x<=y;x++){let h=c.x+u.x*x*40,v=c.z+u.z*x*40;for(let b of p.world.near(h,v)){if(g.has(b))continue;g.add(b);let M=0,T=o.t,w=0,_=0,S=0,I=[["x",b.x0,b.x1],["y",0,b.h],["z",b.z0,b.z1]],R=!0,L=null;for(let[V,J,z]of I){let G=c[V],D=u[V];if(Math.abs(D)<1e-6){if(G<J||G>z){R=!1;break}}else{let B=(J-G)/D,U=(z-G)/D,H=-1;if(B>U){let X=B;B=U,U=X,H=1}if(B>M&&(M=B,L=[V,H]),U<T&&(T=U),M>T){R=!1;break}}}R&&L&&M>.01&&M<o.t&&(o={t:M,n:L})}}return o}e.castRay=(c,u,m,g={})=>{let o={t:m,type:"none"},y=l(c,u,m);if(y.n&&(o={t:y.t,type:"wall",normal:new q(y.n[0]==="x"?y.n[1]:0,y.n[0]==="y"?y.n[1]:0,y.n[0]==="z"?y.n[1]:0)}),u.y<-1e-4){let h=-c.y/u.y;h>.01&&h<o.t&&(o={t:h,type:"ground",normal:new q(0,1,0)})}let x=(h,v,b,M,T,w,_)=>{let S=c.x-h,I=c.z-v,R=u.x*u.x+u.z*u.z;if(R<1e-8)return;let L=2*(S*u.x+I*u.z),V=S*S+I*I-b*b,J=L*L-4*R*V;if(J<0)return;let z=(-L-Math.sqrt(J))/(2*R);if(z<.05||z>=o.t)return;let G=c.y+u.y*z;G<M||G>T||(o={t:z,type:_,obj:w,normal:new q(-(S+u.x*z),0,-(I+u.z*z)).normalize().negate(),head:_==="ped"&&G>T-.32},o.normal=new q(c.x+u.x*z-h,0,c.z+u.z*z-v).normalize())};if(p.peds)for(let h of p.peds.list){if(!h.alive||h===g.skip||(h.x-c.x)**2+(h.z-c.z)**2>(m+2)**2)continue;let v=h.state==="dead"||h.state==="down";x(h.x,h.z,v?.55:.4,0,v?.5:1.85,h,"ped")}if(p.cars){for(let h of p.cars.list)if(!(!h.alive||h===g.skipCar)&&!((h.x-c.x)**2+(h.z-c.z)**2>(m+8)**2))for(let v of h.circles())x(h.x+Math.sin(h.heading)*v[0],h.z+Math.cos(h.heading)*v[0],h.rad,h.y,h.y+(h.T.H+h.T.cabH+.5),h,"car")}for(let h of e.barrels)h.alive&&x(h.x,h.z,.5,0,h.t==="pump"?1.9:1.1,h,"barrel");if(g.heroTarget){let h=g.heroTarget;x(h.x,h.z,.45,h.y,h.y+1.8,h,"hero")}return o},e.canFire=c=>{let u=zt[c.cur];return c.fireT<=0&&c.reload<=0},e.startReload=c=>{let u=zt[c.cur],m=c.weapons[c.cur];!u||u.melee||!m||c.reload>0||m.mag>=u.mag||m.res<=0||(c.reload=u.id==="shotgun"?1.8:1.4,c.reloadTotal=c.reload,p.audio&&p.audio.ui())},e.finishReload=c=>{let u=zt[c.cur],m=c.weapons[c.cur],g=u.mag-m.mag,o=Math.min(g,m.res);m.mag+=o,m.res-=o},e.pickAssist=(c,u)=>{let m=new q;u.getWorldDirection(m);let g=null,o=.2,y=u.position,x=(h,v,b,M,T)=>{let w=h-y.x,_=v-y.y,S=b-y.z,I=Math.hypot(w,_,S);if(I<2||I>70)return;let L=Math.acos(Ue((w*m.x+_*m.y+S*m.z)/I,-1,1))+(T?0:.03);L<o&&(o=L,g={x:h,y:v,z:b,obj:M,hostile:T})};for(let h of p.peds.list)!h.alive||h.state==="dead"||h.state==="down"||(h.hostile||p.input.touch||p.settings.softLock)&&x(h.x,h.y+1.3,h.z,h,h.hostile);return e.assistTarget=g,g},e.shoot=(c,u)=>{let m=zt[c.cur],g=c.weapons[c.cur];if(!m||m.melee)return!1;if(m.throw)return g.res<=0&&g.mag<=0?!1:(g.mag>0?g.mag--:g.res--,g.mag<=0&&g.res>0&&(g.mag=1,g.res--),c.fireT=m.rate,e.throwGrenade(c,u),!0);if(g.mag<=0)return e.startReload(c),!1;if(g.mag--,c.fireT=m.rate,m.rocket)return e.fireRocket(c,u),g.mag<=0&&e.startReload(c),!0;let o=new q;u.getWorldDirection(o);let x=new q(c.x,c.y+1.45,c.z).clone().sub(u.position),h=Math.max(0,x.dot(o)),v=u.position.clone().addScaledVector(o,h+.3);if(p.settings.aimAssist&&e.assistTarget){let S=e.assistTarget,I=new q(S.x-v.x,S.y-v.y,S.z-v.z).normalize();o.lerp(I,.75).normalize()}let b=1-c.skills.shooting*.004,M=(m.spread*b+e.spreadBloom*.6)*(c.crouch>.5?.7:1)*(c.speed>3?1.4:1)*(c.aimHold?.7:1),T=new q(c.x+Math.sin(c.heading)*.7+Math.cos(c.heading)*-.22,c.y+1.3,c.z+Math.cos(c.heading)*.7-Math.sin(c.heading)*-.22),w=m.pel||1,_=!1;for(let S=0;S<w;S++){let I=o.clone();I.x+=he(-M,M),I.y+=he(-M,M),I.z+=he(-M,M),I.normalize();let R=e.castRay(v,I,m.range,{skipCar:c.vehicle}),L=v.clone().addScaledVector(I,R.t);(S<3||m.pel===1)&&p.fx.tracer(T,L,c.cur==="sniper"?11197951:16771488),e.applyHit(R,L,I,m.dmg,"hero",c),_=!0}return p.fx.muzzle(T.x,T.y,T.z),p.fx.casing(T.x-.2,T.y-.1,T.z,Math.cos(c.heading),-Math.sin(c.heading)),p.audio&&p.audio.gun(c.cur),e.spreadBloom=Math.min(.06,e.spreadBloom+m.rec*.7),p.cam.kick=(p.cam.kick||0)+m.rec*(c.crouch>.5?.6:1),e.shake(m.rec*5),p.alarm(c.x,c.z,45,"shot"),p.crime("shoot",c.x,c.z,6*(1/(m.rate+.2)),null),c.skills.shooting=Math.min(100,c.skills.shooting+.03),g.mag<=0&&e.startReload(c),!0},e.applyHit=(c,u,m,g,o,y)=>{if(c.type==="wall")p.fx.spark(u.x,u.y,u.z,4),p.fx.dust(u.x,u.y,u.z,1),p.fx.decal(u,c.normal),p.audio;else if(c.type==="ground")p.fx.dust(u.x,.1,u.z,2),p.fx.decal(u,c.normal);else if(c.type==="ped"){let x=c.obj,h=g*(c.head?2.6:1);p.fx.spark(u.x,u.y,u.z,3,16777215);let v=x.hit(h,m.x*3,m.z*3,{src:o,head:c.head,knock:h>40});c.head&&p.ui&&p.ui.floatText(v?"HEADSHOT":"Headshot",u),o==="hero"&&(x.kind==="cop"||x.kind==="swat"?p.crime(v?"killcop":"hitcop",x.x,x.z,v?130:70,x):x.kind==="civ"?p.crime(v?"kill":"assault",x.x,x.z,v?60:25,x):x.kind,p.alarm(x.x,x.z,35,"violence"))}else if(c.type==="car"){let x=c.obj;p.fx.spark(u.x,u.y,u.z,5),x.damage(g*.6,o),(x.mode==="parked"||x.mode==="traffic")&&(x.mode==="traffic"?(x.mode="free",x.hitTraffic=!0,x.driver="ai",x.ai=null):x.mode="free"),x.driver&&x.driver!=="player"&&o==="hero"&&x.ai===null&&x.mode==="free"&&(x.throttle=1,x.steerIn=he(-.5,.5)),o==="hero"&&p.crime("carshot",x.x,x.z,12,x),x.T.police&&o==="hero"&&p.crime("hitcop",x.x,x.z,60,x)}else if(c.type==="barrel"){let x=c.obj;x.hp-=g,p.fx.spark(u.x,u.y,u.z,4),x.hp<=0&&e.blowBarrel(x,o)}else c.type},e.blowBarrel=(c,u)=>{c.alive&&(c.alive=!1,c.mesh.visible=!1,c.respawn=90,e.explosion(c.x,c.z,.8,{radius:c.t==="pump"?11:8,dmg:c.t==="pump"?110:80,src:u}),e.embers.push({x:c.x,z:c.z,t:8}))},e.melee=c=>{let u=zt[c.cur];return!u||!u.melee||c.fireT>0?!1:(c.fireT=u.rate,c.meleeT=0,c.meleeHit=!1,!0)},e.meleeTick=(c,u)=>{if(c.meleeT<0)return;let m=zt[c.cur];if(c.meleeT+=u/(m.rate*.9),!c.meleeHit&&c.meleeT>.45){c.meleeHit=!0;let g=Math.sin(c.heading),o=Math.cos(c.heading),y=!1;for(let x of p.peds.list){if(!x.alive||x.state==="dead")continue;let h=x.x-c.x,v=x.z-c.z,b=Math.hypot(h,v);if(b>m.range+.4||(h*g+v*o)/b<.35)continue;y=!0;let M=c.cur==="bat"?6:3,T=m.dmg*(c.id==="dante"?1.25:1)*(1+c.skills.stamina*.003),w=x.hit(T,g*M,o*M,{src:"hero",knock:!0});p.audio&&p.audio.punch(x.x,x.z),p.fx.spark(x.x,x.y+1.2,x.z,3,16777215),x.kind==="cop"||x.kind==="swat"?p.crime(w?"killcop":"hitcop",x.x,x.z,w?130:70,x):x.kind==="civ"&&p.crime(w?"kill":"assault",x.x,x.z,w?60:25,x),p.alarm(x.x,x.z,30,"violence")}for(let x of e.barrels){if(!x.alive)continue;let h=x.x-c.x,v=x.z-c.z;Math.hypot(h,v)<m.range+.6&&h*g+v*o>0&&(x.hp-=m.dmg,y=!0,x.hp<=0&&e.blowBarrel(x,"hero"))}y&&e.shake(.2)}c.meleeT>=1&&(c.meleeT=-1)};let f=new gt({color:3364147}),d=new gt({color:6715221});return e.throwGrenade=(c,u)=>{let m=new q;u.getWorldDirection(m);let g=new ze(new Xi(.12,8,8),f);i.add(g);let o={kind:"grenade",m:g,x:c.x+Math.sin(c.heading)*.6,y:c.y+1.5,z:c.z+Math.cos(c.heading)*.6,vx:m.x*17,vy:m.y*17+5,vz:m.z*17,t:2.2,src:"hero"};e.projectiles.push(o),p.alarm(c.x,c.z,30,"violence"),p.crime("shoot",c.x,c.z,10,null)},e.fireRocket=(c,u)=>{let m=new q;u.getWorldDirection(m);let g=new ze(new jt(.08,.08,.7,6).rotateX(Math.PI/2),d);i.add(g);let o=new q(c.x+Math.sin(c.heading)*.8,c.y+1.4,c.z+Math.cos(c.heading)*.8),y={kind:"rocket",m:g,x:o.x,y:o.y,z:o.z,vx:m.x*60,vy:m.y*60,vz:m.z*60,t:5,src:"hero"};e.projectiles.push(y),p.audio&&p.audio.gun("rpg"),p.fx.muzzle(o.x,o.y,o.z),e.shake(.6),p.alarm(c.x,c.z,60,"shot"),p.crime("shoot",c.x,c.z,20,null)},e.explosion=(c,u,m,g={})=>{let o=g.radius||8,y=g.dmg||80;p.fx.explosion(c,u,m,o/8),p.audio&&p.audio.explosion(c,u);let x=p.cam,h=x?Math.hypot(x.position.x-c,x.position.z-u):99;e.shake(Ue(1.2-h/60,0,1.2)),h<30&&p.slowmoPulse&&p.slowmoPulse(.5,.45);for(let M of p.peds.list){if(!M.alive||M.state==="dead")continue;let T=Math.hypot(M.x-c,M.z-u);if(T<o*1.3){let w=1-T/(o*1.3),_=(M.x-c)/(T||1),S=(M.z-u)/(T||1),I=M.hit(y*w*1.4,_*14*w,S*14*w,{src:g.src==="hero"?"hero":"blast",knock:!0});g.src==="hero"&&M.kind==="civ"&&p.crime(I?"kill":"assault",M.x,M.z,I?60:25,M),g.src==="hero"&&(M.kind==="cop"||M.kind==="swat")&&p.crime(I?"killcop":"hitcop",M.x,M.z,I?130:70,M)}}for(let M of p.cars.list){if(!M.alive||M===g.skip)continue;let T=Math.hypot(M.x-c,M.z-u);if(T<o*1.4){let w=1-T/(o*1.4),_=(M.x-c)/(T||1),S=(M.z-u)/(T||1);(M.mode==="parked"||M.mode==="traffic")&&(M.mode==="traffic"&&(M.hitTraffic=!0,M.driver="ai",M.ai=null),M.mode="free"),M.vx+=_*18*w,M.vz+=S*18*w,!M.air&&w>.5&&(M.air={t:0,pitchV:he(-2,2)},M.vy=6*w),M.damage(y*w*2,g.src)}}let v=p.player,b=Math.hypot(v.x-c,v.z-u);if(b<o*1.2&&!v.vehicle){let M=1-b/(o*1.2);e.damageHero(v,y*M*.9*(g.src==="hero"?.6:1),"blast"),v.vx=(v.x-c)/(b||1)*10*M,v.vz=(v.z-u)/(b||1)*10*M}else b<o*1.2&&v.vehicle&&e.damageHero(v,y*(1-b/(o*1.2))*.3,"blast");for(let M of e.barrels){if(!M.alive)continue;let T=Math.hypot(M.x-c,M.z-u);T<o*1.2&&setTimeout(()=>e.blowBarrel(M,g.src),120+T*30)}g.src==="hero"&&p.crime("explosion",c,u,40,null),p.alarm(c,u,70,"explosion")},e.update=c=>{e.spreadBloom=Math.max(0,e.spreadBloom-c*.12),e.shakeAmt=Math.max(0,e.shakeAmt-c*2.2);for(let u=e.projectiles.length-1;u>=0;u--){let m=e.projectiles[u];m.t-=c;let g=m.x,o=m.y,y=m.z;if(m.kind==="grenade"){m.vy-=20*c,m.x+=m.vx*c,m.y+=m.vy*c,m.z+=m.vz*c,m.y<.12&&(m.y=.12,m.vy=-m.vy*.4,m.vx*=.6,m.vz*=.6);let x={x:m.x,z:m.z};for(let h of p.world.near(m.x,m.z))m.x>h.x0-.1&&m.x<h.x1+.1&&m.z>h.z0-.1&&m.z<h.z1+.1&&m.y<h.h&&(m.x=g,m.z=y,m.vx*=-.4,m.vz*=-.4);if(m.t<=0){i.remove(m.m),e.projectiles.splice(u,1),e.explosion(m.x,m.z,m.y,{radius:10,dmg:130,src:m.src});continue}}else{m.x+=m.vx*c,m.y+=m.vy*c,m.z+=m.vz*c,p.fx.smoke(m.x,m.y,m.z,1,.5),p.fx.fire(m.x,m.y,m.z,1);let x=m.t<=0||m.y<.2;if(!x){for(let h of p.world.near(m.x,m.z))if(m.x>h.x0&&m.x<h.x1&&m.z>h.z0&&m.z<h.z1&&m.y<h.h){x=!0;break}}if(!x){for(let h of p.cars.list)if(h.alive&&(h.x-m.x)**2+(h.z-m.z)**2<h.rad*h.rad*1.4&&m.y<h.y+2.4){x=!0;break}}if(!x){for(let h of p.peds.list)if(h.alive&&h.state!=="dead"&&(h.x-m.x)**2+(h.z-m.z)**2<.5&&m.y<2){x=!0;break}}if(x){i.remove(m.m),e.projectiles.splice(u,1),e.explosion(m.x,m.z,Math.max(m.y,.5),{radius:12,dmg:220,src:m.src});continue}m.m.lookAt(m.x+m.vx,m.y+m.vy,m.z+m.vz)}m.m.position.set(m.x,m.y,m.z)}for(let u of e.barrels)u.alive?u.mesh.visible=(u.x-p.player.x)**2+(u.z-p.player.z)**2<62500:(u.respawn-=c,u.respawn<=0&&(u.x-p.player.x)**2+(u.z-p.player.z)**2>3600&&(u.alive=!0,u.hp=u.t==="barrel"?25:45,u.mesh.visible=!0));for(let u=e.embers.length-1;u>=0;u--){let m=e.embers[u];m.t-=c,Math.random()<c*10&&p.fx.fire(m.x,.3,m.z,1),Math.random()<c*4&&p.fx.smoke(m.x,1,m.z,1,.12),m.t<=0&&e.embers.splice(u,1)}},e.damageHero=(c,u,m)=>{if(!c.dead){if(c.id==="dante"&&(u*=.62),c.armor>0){let g=Math.min(c.armor,u*.7);c.armor-=g,u-=g}c.hp-=u,c.lastHit=0,c===p.player&&(p.ui&&p.ui.hurt(),e.shake(Ue(u/30,.1,.6)),p.audio),c.hp<=0&&(c.hp=0,p.onHeroDead&&p.onHeroDead(c,m))}},e.npcShoot=(c,u)=>{let m=u.x-c.x,g=u.z-c.z,o=Math.hypot(m,g),y={x:c.x+Math.sin(c.heading)*.7,y:1.3,z:c.z+Math.cos(c.heading)*.7},x=c.kind==="swat"?5:6,h=Ue(.62-o/70,.1,.55)*(p.player.speed>4?.7:1)*(p.player.vehicle?.8:1)*(p.player.crouch>.5?.75:1),v={x:u.x,y:1.1,z:u.z},b=Math.random()<h,M=b?0:he(-1.8,1.8);p.fx.tracer(y,{x:v.x+M,y:v.y+(b?0:he(-.6,.8)),z:v.z+M},16767136),p.fx.muzzle(y.x,y.y,y.z),p.audio&&p.audio.gun(c.weapon||"pistol",c.x,c.z),p.alarm(c.x,c.z,35,"shot"),b&&(u.vehicle?(u.vehicle.damage(x*1.2,"npc"),e.damageHero(u,x*.25,"bullet")):e.damageHero(u,x,"bullet"))},e}var rf=[25,80,160,260,400];function af(i){let e={heat:0,stars:0,seenT:99,lastSeen:null,searchR:0,cooldown:0,spawnT:0,blockT:0,heli:null,roadblock:[],onFoot:[],msgT:0,bustingT:0,wasStars:0,evading:!1,visionCars:[]};p.wanted=e,p.police=e;let t=u=>{let m=0;for(let g of rf)u>=g&&m++;return m};e.addHeat=u=>{p.player.dead||(e.heat=Ue(e.heat+u,0,520))},e.clear=()=>{e.heat=0,e.stars=0,e.seenT=99,e.lastSeen=null;for(let u of n())u.ai={tx:u.x+he(-300,300),tz:u.z+he(-300,300),maxSpeed:18,leave:!0};for(let u of p.peds.list)(u.kind==="cop"||u.kind==="swat")&&u.alive&&(u.leave=!0)},e.report=(u,m)=>{p.player.dead||Math.hypot(u-p.player.x,m-p.player.z)<60&&(e.addHeat(22),e.lastSeen={x:p.player.x,z:p.player.z},e.seenT=0)},p.crime=(u,m,g,o,y)=>{if(!o||o<=0||p.player.dead||p.noCrime)return;let x=p.player,h=!!p.forceWitness;if(!h){let v=u==="explosion"||u==="kill"||u==="killcop"?45:26;for(let b of p.peds.list){if(!b.alive||b.hostile&&b.kind==="gang"||b.state==="dead"||b===y)continue;let M=Math.hypot(b.x-m,b.z-g);if(b.kind==="cop"||b.kind==="swat"?M<90&&(h=!0):M<v&&p.combat.los(b.x,b.z,m,g)&&(h=!0,(b.state==="walk"||b.state==="idle")&&b.flee(m,g,8)),h)break}if(!h){for(let b of p.cars.list)if(b.alive&&b.T.police&&b.mode!=="wreck"&&Math.hypot(b.x-m,b.z-g)<90){h=!0;break}}}u==="carshot"&&y&&y.driver==="player"||h&&(e.addHeat(o),e.lastSeen={x:x.x,z:x.z},e.seenT=0)};function n(){return p.cars.list.filter(u=>u.alive&&u.T.police&&u.mode!=="traffic"&&u.mode!=="parked"||u.alive&&u.T.police&&u.chasing)}let s=[];function r(u){for(let g of s)if(g.type===u&&(!g.alive||g.poolFree))return g;let m=new ns(u,void 0,i);return m.alive=!1,p.cars.list.push(m),s.push(m),m}function a(u){for(let g of p.peds.list)if(g.kind===u&&!g.alive)return g;let m=new qs(u,i);return p.peds.list.push(m),m}function l(u,m){let g=p.player;for(let o=0;o<30;o++){let y=he(0,6.28),x=he(u,m),h=g.x+Math.sin(y)*x,v=g.z+Math.cos(y)*x;if(Math.abs(h)>590||Math.abs(v)>590)continue;let b=Mt(h),M=Mt(v),T=Math.random()<.5,w=T?h:Me(b)+(Math.random()<.5?-3:3),_=T?Me(M)+(Math.random()<.5?-3:3):v,S=T?Math.random()<.5?Math.PI/2:-Math.PI/2:Math.random()<.5?0:Math.PI,I=p.cam,R=w-g.x,L=_-g.z,V=new q;if(I.getWorldDirection(V),!((R*V.x+L*V.z)/Math.hypot(R,L)>.85&&x<150))return{x:w,z:_,h:S}}return null}e.spawnCar=(u,m=130,g=190)=>{let o=l(m,g);if(!o)return null;let y=r(u);return y.place(o.x,o.z,o.h,"free"),y.poolFree=!1,y.driver="ai",y.chasing=!0,y.keep=!0,y.ai={maxSpeed:99,stopDist:0},y.fwd=0,y.paintMesh.material=y.paintMesh.material,y.root.visible=!0,y.hitTraffic=!1,y};function f(){let u=new Nt,m=new gt({color:1316892}),g=new ze(new ht(2,1.8,5).translate(0,0,0),m);u.add(g);let o=new ze(new ht(.4,.5,5).translate(0,.4,-4.5),m);u.add(o);let y=new ze(new ht(1.8,1,1.6).translate(0,.2,2),new gt({color:2241348}));u.add(y);let x=new Nt;x.position.y=1.2;let h=new ze(new ht(11,.06,.35),m),v=h.clone();v.rotation.y=Math.PI/2,x.add(h,v),u.add(x);let b=new ze(new ht(.06,1.6,.3).translate(.3,.4,-6.9),m);u.add(b),u.rotor=x,u.tr=b;let M=new ze(new ht(.3,.2,.3),new pt({color:16719904}));M.position.set(0,1,-1),u.add(M),u.strobe=M;let T=new Yi(16777198,0,160,.28,.6,1);T.position.set(0,-.8,2),u.add(T),u.add(T.target),u.sl=T,u.visible=!1,i.add(u);let w=new ze(new Ir(6,24).rotateX(-Math.PI/2),new pt({color:16777184,transparent:!0,opacity:.22,blending:Tn,depthWrite:!1}));w.visible=!1,i.add(w),u.disc=w;let _=null;return u}e.heliObj=null;function d(u){let m=e.stars>=4,g=e.heliObj;if(m&&!g&&(g=e.heliObj=f(),g.visible=!0,g.pos={x:p.player.x+he(-150,150),y:60,z:p.player.z-200},g.ang=0,g.fireT=2),!g)return;if(!m&&(g.pos.y+=u*8,g.pos.x+=u*25,g.pos.y>160||Math.hypot(g.pos.x-p.player.x,g.pos.z-p.player.z)>500)){i.remove(g),i.remove(g.disc),e.heliObj=null,g.sl.intensity=0;return}let o=p.player,y=e.lastSeen||{x:o.x,z:o.z};g.ang+=u*.35;let x=y.x+Math.cos(g.ang)*32,h=y.z+Math.sin(g.ang)*32,v=m?42:g.pos.y,b=x-g.pos.x,M=h-g.pos.z,T=Math.hypot(b,M),w=Math.min(T,30)*1.4;m&&(g.pos.x+=b/(T||1)*w*u,g.pos.z+=M/(T||1)*w*u,g.pos.y=je(g.pos.y,v,u*.5)),g.position.set(g.pos.x,g.pos.y,g.pos.z);let _=Math.atan2(y.x-g.pos.x,y.z-g.pos.z);g.rotation.y+=en(g.rotation.y,_)*Math.min(1,u*2),g.rotor.rotation.y+=u*40,g.rotation.z=je(g.rotation.z,Ue(b*.01,-.2,.2),u*2),g.rotation.x=.12,g.strobe.visible=Math.floor(p.clockT*2)%2===0;let S=p.U.uNight.value,I=m&&(S>.2||p.sky.w.dark>.4||!0),R=new q(o.x,0,o.z);g.sl.target.position.copy(R).sub(g.position).applyQuaternion(g.quaternion.clone().invert()),g.sl.intensity=I?je(60,400,S):0,g.sl.angle=.22,g.disc.visible=I,g.disc.position.set(o.x,.12,o.z),g.disc.material.opacity=.12+.25*S,o.vehicle?g.disc.scale.setScalar(1.4):g.disc.scale.setScalar(1);let L=Math.hypot(g.pos.x-o.x,g.pos.z-o.z)<85;if(L&&m&&!o.dead&&(e.seenT=0,e.lastSeen={x:o.x,z:o.z}),e.stars>=5&&L&&!o.dead&&(g.fireT-=u,g.fireT<=0)){g.fireT=.22;let V={x:g.pos.x,y:g.pos.y-1,z:g.pos.z},J=Math.random()<.18;p.fx.tracer(V,{x:o.x+(J?0:he(-3,3)),y:1,z:o.z+(J?0:he(-3,3))},16767136),p.audio&&p.audio.gun("smg",g.pos.x,g.pos.z),J&&(o.vehicle?o.vehicle.damage(5,"npc"):p.combat.damageHero(o,5,"bullet"))}}function c(){let u=p.player,m=u.vehicle;if(!m)return;let g={x:Math.sin(m.heading),z:Math.cos(m.heading)},o=u.x+g.x*170,y=u.z+g.z*170,x,h;if(Math.abs(g.x)>Math.abs(g.z)?(y=Me(Mt(u.z)),o=u.x+Math.sign(g.x)*170,o=Me(Mt(o))+Math.sign(g.x)*-25,x=0,h={x:0,z:1}):(o=Me(Mt(u.x)),y=u.z+Math.sign(g.z)*170,y=Me(Mt(y))+Math.sign(g.z)*-25,x=Math.PI/2,h={x:1,z:0}),!(Math.abs(o)>580||Math.abs(y)>580)){e.clearBlock();for(let v=-1;v<=1;v+=2){let b=r("police");b.place(o+h.x*v*3.6,y+h.z*v*3.6,x+(v>0?.15:-.15),"parked"),b.chasing=!1,b.keep=!0,b.poolFree=!1,b.driver=null,b.ai=null,e.roadblock.push(b)}for(let v=0;v<2;v++){let b=a("cop");b.spawn(o+h.x*(v?-1:1)*7.5+g.x*-3,y+h.z*(v?-1:1)*7.5+g.z*-3,0,{state:"chase"}),e.roadblock.push(b)}e.blockT=45}}return e.clearBlock=()=>{for(let u of e.roadblock)u instanceof ns?(u.keep=!1,u.poolFree=!0,u.alive=!1,u.root.visible=!1):u.despawn();e.roadblock.length=0},e.bust=()=>{p.onBusted&&p.onBusted()},e.initPatrols=(u=2)=>{for(let m=0;m<u;m++){let g=jn(1,11),o=jn(1,11),y=xt([[1,0],[-1,0],[0,1],[0,-1]]),x=p.cars.spawnTrafficAt(g,o,y[0],y[1],"police");x.patrol=!0}},e.update=u=>{let m=p.player;e.msgT-=u;let g=!1;e.visionCars.length=0;for(let o of p.cars.list){if(!o.alive||!o.T.police||o.wreck)continue;let y=Math.hypot(o.x-m.x,o.z-m.z);if(!(y>70)&&(e.visionCars.push(o),e.stars>0||o.patrol)){let x=Math.abs(en(o.heading,Math.atan2(m.x-o.x,m.z-o.z)));y<58&&x<1.3&&p.combat.los(o.x,o.z,m.x,m.z)&&(g=!0)}}for(let o of p.peds.list){if(!o.alive||o.kind!=="cop"&&o.kind!=="swat"||o.state==="dead")continue;Math.hypot(o.x-m.x,o.z-m.z)<50&&p.combat.los(o.x,o.z,m.x,m.z)&&(g=!0)}if(g&&e.stars>0?(e.seenT=0,e.lastSeen={x:m.x,z:m.z}):e.seenT+=u,e.stars=t(e.heat),e.stars>e.wasStars&&(e.msgT=3,p.ui&&p.ui.toast("WANTED LEVEL "+"\u2605".repeat(e.stars))),e.evading=e.stars>0&&e.seenT>4,e.stars>0&&e.seenT>10?(e.heat-=u*(10+e.stars*4),e.heat<0&&(e.heat=0),e.heat<rf[0]*.6&&(e.heat=0)):e.stars===0&&e.heat>0&&(e.heat=Math.max(0,e.heat-u*3)),e.searchR=e.lastSeen?Ue(25+e.seenT*5,25,90):0,e.wasStars>0&&e.stars===0&&(p.ui&&p.ui.toast("Wanted level lost",2.5),e.clear(),e.lastSeen=null,p.onWantedLost&&p.onWantedLost()),e.wasStars=e.stars,e.stars>0)for(let o of p.cars.list)o.alive&&o.T.police&&o.patrol&&o.mode==="traffic"&&o.dist2<25600&&(o.mode="free",o.patrol=!1,o.chasing=!0,o.keep=!0,o.driver="ai",o.ai={maxSpeed:99,stopDist:0});if(e.stars>0){e.spawnT-=u;let o=[0,2,3,4,5,6][e.stars],y=[0,0,0,1,2,2][e.stars];if(e.spawnT<=0){e.spawnT=3.5;let x=p.cars.list.filter(v=>v.alive&&v.T.police&&v.chasing&&v.type==="police"&&v.mode!=="wreck"),h=p.cars.list.filter(v=>v.alive&&v.type==="swat"&&v.chasing&&v.mode!=="wreck");x.length<o?e.spawnCar("police"):h.length<y&&e.spawnCar("swat",150,210)}e.stars>=4&&e.blockT<=0&&m.vehicle&&Math.abs(m.vehicle.fwd)>12&&e.stars>=5&&c()}e.blockT-=u,e.blockT<=0&&e.roadblock.length&&e.stars<5&&e.clearBlock();for(let o of p.cars.list){if(!o.alive||!o.chasing||o.mode==="wreck"||o.driver==="player")continue;let y=e.seenT<6||!e.lastSeen?{x:m.x,z:m.z}:e.lastSeen,x=Math.hypot(o.x-m.x,o.z-m.z);if(e.stars===0){(!o.ai||!o.ai.leave)&&(o.ai={tx:o.x+he(-400,400),tz:o.z+he(-400,400),maxSpeed:18,leave:!0}),x>150&&(o.chasing=!1,o.keep=!1,o.alive=!1,o.root.visible=!1,o.poolFree=!0);continue}if(x>330){let h=l(120,180);h&&(o.place(h.x,h.z,h.h,"free"),o.driver="ai",o.chasing=!0,o.keep=!0);continue}if(o.ai={tx:y.x,tz:y.z,maxSpeed:99,stopDist:0,direct:x<55&&p.combat.los(o.x,o.z,m.x,m.z)},!m.vehicle&&x<20&&Math.abs(o.fwd)<9){if(o.ai.stopDist=8,o.ai.maxSpeed=8,o.ai.tx=m.x,o.ai.tz=m.z,Math.abs(o.fwd)<3&&!o.released){o.released=!0;let h=o.type==="swat"?3:2;for(let v=0;v<h;v++){let b=o.type==="swat"?"swat":"cop",M=a(b);if(p.peds.list.filter(T=>T.alive&&(T.kind==="cop"||T.kind==="swat")).length>=10)break;M.spawn(o.x+Math.cos(o.heading)*(2+v)*1.2,o.z-Math.sin(o.heading)*(2+v)*1.2,0,{state:"chase"}),M.leave=!1}}}else x>30&&(o.released=!1);e.stars>=3&&x<35&&o.type==="police"&&p.combat.los(o.x,o.z,m.x,m.z)&&(o.shootT=(o.shootT||he(1,3))-u,o.shootT<=0&&(o.shootT=he(1.2,2.4),p.combat.npcShoot({x:o.x,z:o.z,heading:o.heading,kind:"cop",weapon:"pistol"},m)))}for(let o of p.peds.list)!o.alive||o.kind!=="cop"&&o.kind!=="swat"||(e.stars===0&&o.state!=="dead"?(o.leaveT=(o.leaveT||0)+u,o.state="walk",o.hostile=!1,o.leaveT>12&&(o.despawn(),o.leaveT=0,o.hostile=!0)):(o.hostile=!0,o.leaveT=0,o.state!=="dead"&&o.state!=="down"&&o.state!=="chase"&&(o.state="chase")));d(u)},e}function of(i){let e=p.input={moveX:0,moveY:0,lookX:0,lookY:0,fire:!1,firePressed:!1,aim:!1,jump:!1,sprint:!1,crouch:!1,hb:!1,horn:!1,interact:!1,reload:!1,nextW:!1,prevW:!1,ability:!1,roll:!1,cam:!1,radio:!1,touch:!1,keys:{},pad:null,slow:!1,phone:!1,map:!1,pause:!1,wheelW:!1,wheelC:!1},t=e.keys;return addEventListener("keydown",n=>{if(!(p.menuOpen&&n.code!=="Escape"&&n.code!=="KeyP")&&!n.repeat){if(t[n.code]=!0,n.code==="KeyF"&&(e.interact=!0),n.code==="KeyR"&&(e.reload=!0),n.code==="KeyQ"&&(e.roll=!0),n.code==="KeyG"&&(e.ability=!0),n.code==="KeyV"&&(e.cam=!0),n.code==="KeyE"&&(e.radio=!0),n.code==="KeyX"&&(e.slow=!0),n.code==="KeyT"&&(e.phone=!0),n.code==="KeyM"&&(e.map=!0),(n.code==="KeyP"||n.code==="Escape")&&(e.pause=!0),n.code==="Tab"&&(n.preventDefault(),e.wheelW=!0),(n.code==="AltLeft"||n.code==="KeyZ")&&(n.preventDefault(),e.wheelC=!0),n.code.startsWith("Digit")){let s=parseInt(n.code.slice(5))-1;s>=0&&s<Ys.length&&(e.selectW=Ys[s])}n.code==="Space"&&n.preventDefault()}}),addEventListener("keyup",n=>{t[n.code]=!1}),i.addEventListener("mousedown",n=>{p.menuOpen||(!document.pointerLockElement&&!e.touch&&i.requestPointerLock&&i.requestPointerLock(),n.button===0&&(e.fire=!0,e.firePressed=!0),n.button===2&&(e.aim=!0))}),addEventListener("mouseup",n=>{n.button===0&&(e.fire=!1),n.button===2&&(e.aim=!1)}),addEventListener("mousemove",n=>{document.pointerLockElement&&(e.lookX+=n.movementX,e.lookY+=n.movementY)}),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("wheel",n=>{p.menuOpen||(n.deltaY>0?e.nextW=!0:e.prevW=!0)}),e.pollKeys=()=>{if(e.touch&&e.touchActive)return;let n=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),s=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?1:0);if(n||s){e.moveX=n,e.moveY=s;let r=Math.hypot(n,s);e.moveX/=r,e.moveY/=r}else e.touchActive||(e.moveX=0,e.moveY=0);e.sprint=!!(t.ShiftLeft||t.ShiftRight)||e.sprintT,e.crouch=!!t.KeyC||e.crouchT,e.jump=!!t.Space||e.jumpT,e.hb=!!t.Space||e.hbT,e.horn=!!t.KeyH||e.hornT},e.pollPad=()=>{let n=navigator.getGamepads&&navigator.getGamepads()||[],s=null;for(let c of n)if(c&&c.connected){s=c;break}if(!s)return;let r=c=>Math.abs(c)<.15?0:c;e.padActive=!0;let a=r(s.axes[0]),l=r(s.axes[1]);(a||l)&&(e.moveX=a,e.moveY=-l),e.lookX+=r(s.axes[2])*14,e.lookY+=r(s.axes[3])*10;let f=c=>s.buttons[c]&&s.buttons[c].pressed,d=(c,u)=>{let m=f(u);m&&!e["_"+c]&&(e[c]=!0),e["_"+c]=m};e.fire=e.fire||f(7),e.aim=e.aim||f(6),e.sprint=e.sprint||f(10),e.jump=e.jump||f(0),e.hb=e.hb||f(0),d("interact",3),d("reload",2),d("nextW",5),d("prevW",4),d("pause",9),d("map",8),d("ability",1),d("roll",13),d("phone",12),e.crouch=e.crouch||f(11)},e}var mi=new q;function lf(i,e){let t={camYaw:0,camPitch:.25,camDist:4.2,camMode:0,camBlend:0,camFrom:null,idleLook:0,manualLook:0,kick:0,fov:65,shakeT:0,hold:{}};p.cam=e,p.camera=e,p.cam.kick=0,p.slowT=0,p.slowEnergy=100,p.timeScale=1;let n=0,s=1;p.slowmoPulse=(o,y)=>{n=Math.max(n,o),s=y},t.slowPulseTick=o=>n>0?(n-=o,s):1;let r=new q,a={t:0};t.switchTo=(o,y)=>{let x=p.player;if(o===x.idx&&!y||p.cutscene)return;x.vehicle&&t.exitVehicle(x,!0);let h=p.heroes[o];p.camFromPos=e.position.clone(),p.camFromQuat=e.quaternion.clone(),t.camBlend=1.1,t.camZoom=1,p.player=h,h.h.root.visible=!0,p.audio&&p.audio.ui(),x.state="idle",x.wanderT=2,x.homeX=x.x,x.homeZ=x.z,t.camYaw=h.heading+Math.PI,t.camYaw=h.heading,p.ui&&p.ui.toast("Now playing: "+h.name,1.8)},t.enterVehicle=(o,y)=>{if(o.vehicle)return;let x=y.driver;if(x&&x!=="player"){let v=p.peds.spawnCivAt(y.x+Math.cos(y.heading)*(y.T.W/2+1),y.z-Math.sin(y.heading)*(y.T.W/2+1));v&&(v.flee(o.x,o.z,10),y.T.police),p.crime(y.T.police?"hitcop":"carjack",y.x,y.z,y.T.police?80:35,null),p.audio&&p.audio.voice("scream",y.x,y.z)}else y.mode==="parked"&&!y.keepOwned&&!y.mission&&p.crime("theft",y.x,y.z,y.T.police?60:28,null);y.mode==="traffic"&&(y.mode="free",y.fwd=y.tr?y.tr.v:0),y.mode="free",y.ai=null,y.chasing=!1,y.keep=!0,y.driver="player",y.hitTraffic=!1,o.vehicle=y,o.h.root.visible=!1,p.inCar=!0,y.throttle=0,y.hb=!1,p.onEnterCar&&p.onEnterCar(y),p.audio&&p.audio.ui(),t.setHeadlight(y)},t.exitVehicle=(o,y)=>{let x=o.vehicle;if(!x||!y&&Math.abs(x.fwd)>16)return!1;let h=Math.cos(x.heading),v=-Math.sin(x.heading),b=!1;for(let M of[1,-1,2.2,-2.2]){let T={x:x.x+h*M*(x.T.W/2+.9),z:x.z+v*M*(x.T.W/2+.9)},w=T.x,_=T.z;if(Ni(T,.45),Math.hypot(T.x-w,T.z-_)<.1){o.x=T.x,o.z=T.z,b=!0;break}}return b||(o.x=x.x+h*3,o.z=x.z+v*3),o.y=0,o.vy=0,o.heading=x.heading,o.vehicle=null,x.driver=null,x.throttle=0,x.hb=!0,x.steerIn=0,o.h.root.visible=!0,p.inCar=!1,o===p.player&&t.setHeadlight(null),p.onExitCar&&p.onExitCar(x),!0},p.exitVehicleForced=(o,y)=>{let x=p.player;x.vehicle===o&&(t.exitVehicle(x,!0),x.vx=he(-4,4),x.vz=he(-4,4),x.vy=5,p.combat.damageHero(x,y?35:5,"blast"),x.downT=2)};let l=new Yi(16773836,0,80,.5,.6,1);i.add(l,l.target),t.spot=l,t.setHeadlight=o=>{t.spotCar=o};function f(o,y,x){if(a.t-=y,x>1&&o.y<.05&&a.t<=0){a.t=x>6?.28:.42;let h=p.districtNow,v=o.x<-606||h==="beach"?"sand":(h==="forest"||h==="hills"||h==="suburb")&&Math.random()<.4?"grass":"concrete";p.audio&&p.audio.step(o.x<-650?"water":v,Ue(x/6,.3,1.1))}}function d(o,y){let x=p.input,h=zt[o.cur];if(o.dead){Xs(o.h,y,{speed:0,down:1}),o.h.root.position.set(o.x,0,o.z);return}if(o.lastHit=(o.lastHit===void 0?99:o.lastHit)+y,o.lastHit>7&&o.hp<100&&(o.hp=Math.min(100,o.hp+y*1.8)),o.fireT=Math.max(0,o.fireT-y),o.reload>0&&(o.reload-=y,o.reload<=0&&p.combat.finishReload(o)),o.downT>0){o.downT-=y,o.down=Math.min(1,o.down+y*5),o.x+=(o.vx||0)*y,o.z+=(o.vz||0)*y,o.vx*=.92,o.vz*=.92,Ni(o,.4),o.vy-=22*y,o.y=Math.max(0,o.y+o.vy*y),o.y===0&&(o.vy=0),c(o,y,{speed:0,down:o.down});return}else o.down=Math.max(0,o.down-y*4);let v=t.camYaw,b=Math.sin(v),M=Math.cos(v),T=-Math.cos(v),w=Math.sin(v),_=b*x.moveY+T*x.moveX,S=M*x.moveY+w*x.moveX,I=Math.min(1,Math.hypot(x.moveX,x.moveY)),R=(x.aim||x.fire||o.shootT>0)&&!h.melee||x.aim&&h.zoom;o.aimHold=!!(x.aim&&!h.melee),o.crouch=je(o.crouch,x.crouch&&o.y<.05?1:0,Math.min(1,y*10));let L=o.x<-646,V=x.sprint&&o.stamina>5&&I>.1&&!R&&o.crouch<.5?8:I>.6?5.3:3;if(o.crouch>.5&&(V=2),R&&(V=Math.min(V,3.6)),L&&(V=2.4),V>7?(o.stamina=Math.max(0,o.stamina-y*(16-o.skills.stamina*.08)),o.skills.stamina=Math.min(100,o.skills.stamina+y*.06)):o.stamina=Math.min(100,o.stamina+y*(o.stamina<5?6:14)),o.rollT>0)o.rollT-=y,o.speed=9.2,_=o.rollDir.x,S=o.rollDir.z,o.x+=_*9.2*y,o.z+=S*9.2*y;else{let z=_*V*(I>.05?1:0),G=S*V*(I>.05?1:0),D=o.y>.05?4:16;o.vx=je(o.vx||0,z,Math.min(1,y*D)),o.vz=je(o.vz||0,G,Math.min(1,y*D)),o.x+=o.vx*y,o.z+=o.vz*y,o.speed=Math.hypot(o.vx,o.vz)}x.roll&&o.rollT<=0&&o.y<.05&&o.stamina>12&&(o.rollT=.5,o.stamina-=12,o.rollDir={x:I>.1?_/Math.hypot(_,S):Math.sin(o.heading),z:I>.1?S/Math.hypot(_,S):Math.cos(o.heading)},x.roll=!1),x.roll=!1,x.jump&&o.y<.05&&o.rollT<=0&&!L&&(o.vy=7.2,x.jump=!1),o.vy-=22*y,o.y+=o.vy*y,o.y<0&&(o.y=0,o.vy=0),Ni(o,.4),ah(o);for(let z of p.cars.list)if(!(!z.alive||z.driver==="player"||z.dist2>400)&&!(Math.abs(z.y-o.y)>2))for(let G of z.circles()){let D=z.x+Math.sin(z.heading)*G[0],B=z.z+Math.cos(z.heading)*G[0],U=o.x-D,H=o.z-B,X=z.rad+.4,E=U*U+H*H;if(E<X*X&&o.y<1.2){let F=Math.sqrt(E)||1,k=Math.hypot(z.vx,z.vz);k>5&&z.mode!=="parked"?(p.combat.damageHero(o,k*1.8,"car"),o.downT=1.4,o.vx=z.vx*.8,o.vz=z.vz*.8,o.vy=4,p.audio&&p.audio.impact(.6,o.x,o.z)):(o.x=D+U/F*X,o.z=B+H/F*X)}}if(R||o.aimHold)o.heading+=en(o.heading,v)*Math.min(1,y*14);else if(o.speed>.6){let z=Math.atan2(o.vx,o.vz);o.heading+=en(o.heading,z)*Math.min(1,y*10)}if(x.selectW&&(t.setWeapon(o,x.selectW),x.selectW=null),x.nextW&&(t.cycleWeapon(o,1),x.nextW=!1),x.prevW&&(t.cycleWeapon(o,-1),x.prevW=!1),x.reload&&(p.combat.startReload(o),x.reload=!1),h.melee?((x.fire||x.firePressed)&&o.rollT<=0&&p.combat.melee(o),p.combat.meleeTick(o,y)):(o.meleeT=-1,o.weapons[o.cur]||(o.weapons[o.cur]={mag:0,res:0}),o.cur!=="grenade"&&o.cur,x.fire&&(h.auto||x.firePressed)&&p.combat.canFire(o)&&o.rollT<=0&&(p.combat.shoot(o,e)?o.shootT=.5:p.combat.canFire(o)&&o.weapons[o.cur].mag<=0&&o.weapons[o.cur].res<=0&&x.firePressed&&p.ui.toast("Out of ammo",1))),o.shootT=Math.max(0,(o.shootT||0)-y),x.firePressed=!1,x.interact){x.interact=!1;let z=p.cars.nearestEnterable(o.x,o.z,3.8);z&&o.y<.5?t.enterVehicle(o,z):p.onInteract&&p.onInteract(o)}f(o,y,o.speed),p.combat.pickAssist(o,e);let J=(p.world,0);c(o,y,{speed:o.speed*(o.rollT>0?.8:1),aim:R||o.aimHold||!1,pitch:t.camPitch*-.4+0,melee:o.meleeT,bat:o.cur==="bat",crouch:o.crouch,hold:!h.melee&&!R,down:(o.rollT>0,0),roll:o.rollT}),o.rollT>0&&(o.h.body.rotation.x=(1-o.rollT/.5)*Math.PI*2,o.h.body.position.y=.5)}function c(o,y,x){let h=o.x<-646?-.9:0;o.h.root.position.set(o.x,o.y+h,o.z),o.h.root.rotation.y=o.heading,o.h.setWeapon(o.cur);let v=Object.assign({melee:-1},x);o.x<-646&&(v.speed=2),Xs(o.h,y,v)}function u(o,y){let x=p.input,h=o.vehicle;if(!h||!h.alive){o.vehicle=null;return}h.driver="player",h.steerIn=Ue(x.moveX,-1,1);let v=x.moveY;if(Math.abs(h.fwd)<.8||h.fwd>0,h.throttle=v,h.hb=!!x.hb,v<0&&h.fwd>2&&(h.throttle=v),p.cars.tailB,h.tailMesh.material=v<0&&h.fwd>1||h.hb?p.cars.tailB:h.tailMesh.material===p.cars.tailB&&p.cars.tailMat0||h.tailMesh.material,x.horn?(h.hornT=(h.hornT||0)-y,h.hornT<=0&&(h.hornT=.5,p.audio&&p.audio.horn(h.x,h.z,h.type==="bus"?.6:h.type==="motorcycle"?1.5:1),p.alarm(h.x,h.z,12,"horn"))):h.hornT=0,x.interact&&(x.interact=!1,t.exitVehicle(o,!1)),x.radio){x.radio=!1;let b=p.audio.nextStation();p.ui.radioToast(b)}x.nextW&&(x.nextW=!1),x.firePressed=!1,o.x=h.x,o.z=h.z,o.y=h.y,o.heading=h.heading,o.speed=Math.abs(h.fwd),o.vx=h.vx,o.vz=h.vz}function m(o,y){if(o.dead){o.deadT-=y,Xs(o.h,y,{speed:0,down:1}),o.deadT<=0&&(o.dead=!1,o.hp=100,o.x=p.hospital.x,o.z=p.hospital.z,o.homeX=o.x,o.homeZ=o.z);return}o.fireT=Math.max(0,o.fireT-y),o.wanderT-=y;let x=0;if(o.state==="idle")o.wanderT<=0&&(o.state="walk",o.wanderT=he(3,8),o.tx=o.homeX+he(-25,25),o.tz=o.homeZ+he(-25,25));else{let v=o.tx-o.x,b=o.tz-o.z;Math.hypot(v,b)<1.2||o.wanderT<=0?(o.state="idle",o.wanderT=he(3,9)):(x=1.8,o.heading+=en(o.heading,Math.atan2(v,b))*Math.min(1,y*6),o.x+=Math.sin(o.heading)*x*y,o.z+=Math.cos(o.heading)*x*y)}Ni(o,.4),o.speed=x,o.hp=Math.min(100,o.hp+y*2),o.hp<=0&&(o.dead=!0,o.deadT=12);let h=Math.hypot(o.x-p.player.x,o.z-p.player.z);o.h.root.visible=h<200,c(o,y,{speed:x,hold:!0,melee:-1})}t.cycleWeapon=(o,y)=>{let x=Ys.filter(v=>o.weapons[v]&&!(zt[v].locked&&!p.unlock.rpg&&v==="rpg")),h=x.indexOf(o.cur);h=(h+y+x.length)%x.length,t.setWeapon(o,x[h])},t.setWeapon=(o,y)=>{!o.weapons[y]||o.cur===y||(o.cur=y,o.reload=0,o.fireT=.2,o.h.setWeapon(y),p.audio&&p.audio.ui())};function g(o){let y=p.input,x=p.player,h=x.vehicle,v=p.settings.sens||1,b=y.lookX,M=y.lookY,T=p.settings.invertY?-1:1,_=!h&&y.aim&&zt[x.cur].zoom?.35:1;if(Math.abs(b)+Math.abs(M)>.01&&(t.camYaw-=b*.0032*v*_,t.camPitch=Ue(t.camPitch+M*.0028*v*T*_,-.55,1.15),t.manualLook=2.2),y.lookX=0,y.lookY=0,t.manualLook-=o,p.cutscene){let U=p.cutscene;U.t+=o;let H=Ue(U.t/U.dur,0,1),X=H*H*(3-2*H);e.position.set(je(U.p0.x,U.p1.x,X),je(U.p0.y,U.p1.y,X),je(U.p0.z,U.p1.z,X)),e.lookAt(je(U.l0.x,U.l1.x,X),je(U.l0.y,U.l1.y,X),je(U.l0.z,U.l1.z,X)),e.fov=je(e.fov,55,o*3),e.updateProjectionMatrix(),p.camYaw=t.camYaw;return}let S,I=new q,R=65,L,V=Math.min(1,o*7),J=p.cam.kick||0;if(p.cam.kick*=1-V,t.camPitch-=J*V*1,h){let U=Math.abs(h.fwd),H=Math.hypot(h.vx,h.vz)>2?Math.atan2(h.vx,h.vz):h.heading,X=h.fwd<-2?h.heading+Math.PI*0:h.heading*.75+H*.25;if(t.manualLook<=0&&(t.camYaw+=en(t.camYaw,h.fwd<-3?h.heading:X)*Math.min(1,o*3.2),t.camPitch=je(t.camPitch,.2,Math.min(1,o*2))),L=h.type==="bus"?15:h.type==="motorcycle"?6:9.5+U*.03,R=62+Math.min(18,U*.32)+(p.timeScale<1?6:0),S=new q(h.x,h.y+h.T.H+1,h.z),t.camMode===1){e.position.set(h.x+Math.sin(h.heading)*.9,h.y+h.T.H+.7,h.z+Math.cos(h.heading)*.9),e.rotation.order="YXZ",e.rotation.y=h.heading+Math.PI,e.rotation.x=-.05+t.camPitch*0,e.fov=je(e.fov,R+8,o*5),e.updateProjectionMatrix(),p.camYaw=h.heading,x.h.root.visible=!1;return}}else{let U=y.aim&&zt[x.cur].zoom;L=(y.aim||y.fire)&&!zt[x.cur].melee?2.8:4.4,R=U?24:(y.aim?55:65)+(x.speed>7?5:0);let H=(y.aim||y.fire)&&!zt[x.cur].melee?.75:.55,X=-Math.cos(t.camYaw),E=Math.sin(t.camYaw);if(S=new q(x.x+X*H*-1*-1*0,x.y+1.55-x.crouch*.4,x.z),S.x+=X*H,S.z+=E*H,t.camMode===1){e.position.set(x.x,x.y+1.62-x.crouch*.4,x.z),e.rotation.order="YXZ",e.rotation.y=t.camYaw+Math.PI,e.rotation.x=-t.camPitch,e.fov=je(e.fov,U?24:70,o*8),e.updateProjectionMatrix(),p.camYaw=t.camYaw,x.h.root.visible=!1;return}x.h.root.visible=!0}t.camBlend>0&&(t.camBlend-=o,L*=1+1.2*Math.sin(Ue(t.camBlend/1.1,0,1)*Math.PI));let z=Math.cos(t.camPitch),G=Math.sin(t.camPitch);mi.set(z*Math.sin(t.camYaw),-G,z*Math.cos(t.camYaw));let D=L;for(let U=.4;U<=L;U+=.35){let H=S.x-mi.x*U,X=S.y-mi.y*U,E=S.z-mi.z*U,F=X<.35;if(!F){for(let k of p.world.near(H,E))if(H>k.x0-.2&&H<k.x1+.2&&E>k.z0-.2&&E<k.z1+.2&&X<k.h){F=!0;break}}if(F){D=Math.max(.8,U-.4);break}}if(t.camDist=D<t.camDist?je(t.camDist,D,Math.min(1,o*20)):je(t.camDist,D,Math.min(1,o*2.2)),I.copy(S).addScaledVector(mi,-t.camDist),I.y=Math.max(I.y,.4),p.camFromPos&&t.camBlend>0){let U=Qi(0,1,1-t.camBlend/1.1);I.lerpVectors(p.camFromPos,I,U)}let B=p.combat.shakeAmt;B>.01&&(I.x+=he(-B,B)*.15,I.y+=he(-B,B)*.15,I.z+=he(-B,B)*.15),e.position.copy(I),e.lookAt(S.x+mi.x*10*0,S.y,S.z),h||e.lookAt(S.x+mi.x*20,S.y+mi.y*20,S.z+mi.z*20),e.fov=je(e.fov,R,Math.min(1,o*6)),e.updateProjectionMatrix(),p.camYaw=t.camYaw}return t.update=(o,y)=>{let x=p.input;x.pollKeys(),x.pollPad();let h=p.player;x.cam&&(x.cam=!1,t.camMode=1-t.camMode,t.camMode===0&&(h.h.root.visible=!h.vehicle)),x.slow&&(x.slow=!1,t.toggleSlow()),x.ability&&(x.ability=!1,t.useAbility()),p.slowT>0?(p.slowEnergy-=y*14,p.slowEnergy<=0&&(p.slowEnergy=0,t.toggleSlow(!0))):p.slowEnergy=Math.min(100,p.slowEnergy+y*5),h.abilityCd=Math.max(0,h.abilityCd-o),p.hackT=Math.max(0,(p.hackT||0)-o);for(let M of p.heroes)M===h?M.vehicle?u(M,o):d(M,o):M.vehicle||m(M,o);let v=h.vehicle,b=p.U.uNight.value;if(t.spotCar&&v===t.spotCar&&(b>.15||p.sky.w.dark>.5)){t.spot.intensity=je(t.spot.intensity,180,.2);let M={x:Math.sin(v.heading),z:Math.cos(v.heading)};t.spot.position.set(v.x+M.x*1.5,v.y+.9,v.z+M.z*1.5),t.spot.target.position.set(v.x+M.x*25,0,v.z+M.z*25)}else t.spot.intensity=je(t.spot.intensity,0,.3);p.districtNow=p.districtFn(h.x,h.z),p.lastStepPlayer=h},t.updateCam=o=>g(o),t.toggleSlow=o=>{let y=p.player;if(p.slowT>0||o){p.slowT=0,p.timeScale=1,p.audio&&p.audio.slowmo(!1);return}if(y.id==="karim"){if(!y.vehicle){p.ui.toast("Karim: slow-mo works while driving",1.8);return}}else if(y.id==="dante"){if(y.vehicle){p.ui.toast("Dante: slow-mo works on foot",1.8);return}}else{p.ui.toast("Mara: use HACK (G)",1.6);return}if(p.slowEnergy<20){p.ui.toast("Ability recharging",1.2);return}p.slowT=1,p.timeScale=.35,p.audio&&p.audio.slowmo(!0)},t.useAbility=()=>{let o=p.player;if(o.id!=="mara"){t.toggleSlow();return}if(o.abilityCd>0){p.ui.toast("Hack recharging "+Math.ceil(o.abilityCd)+"s",1.2);return}o.abilityCd=26,p.hackT=14,p.wanted.heat=Math.max(0,p.wanted.heat-40);let y=0;for(let h of p.peds.list)h.alive&&h.kind==="civ"&&Math.hypot(h.x-o.x,h.z-o.z)<28&&h.state!=="dead"&&y++;let x=y*40;o.cash+=x,p.audio&&p.audio.cash(),p.ui.toast("HACK: traffic lights red 14s, cameras wiped"+(y?", phones +$"+x:""),3),p.onHack&&p.onHack(o)},t}function cf(i){let e={list:[],max:30,gangMax:0},t=s=>{for(let a of e.list)if(!a.alive&&a.kind===s)return a;let r=new qs(s,i);return e.list.push(r),r};e.get=t,e.spawnCivAt=(s,r,a={})=>{let l=t("civ");return l.spawn(s,r,he(0,6.28),a),l},e.spawnKind=(s,r,a,l={})=>{let f=t(s);return f.spawn(r,a,he(0,6.28),l),f};let n=0;return e.update=s=>{let r=p.player;if(n-=s,n<=0){n=.25;let a=0,l=0;for(let d of e.list)d.alive&&(d.kind==="civ"?a++:d.kind==="gang"&&!d.mission&&l++);if(a<e.max){let d=Zs(r.x,r.z,35,110);if(d){let c=d.x,u=d.z,m=p.cam&&p.cam.position.distanceTo({x:c,y:1,z:u}),g=e.spawnCivAt(c,u,{beach:d.beach,jogger:Math.random()<.12});g.dir=d.dir,g.heading=d.dir}}if(p.districtNow==="slums"&&l<(p.wanted.stars>0?3:6)){let d=Zs(r.x,r.z,30,80);if(d&&!d.beach){let c=e.spawnKind("gang",d.x,d.z,{state:"walk"});c.dir=d.dir,c.heading=d.dir}}}for(let a of e.list)a.active&&a.update(s)},e}var Bt=i=>document.querySelector(i),It=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.innerHTML=t),n},Js={downtown:"#6c7078",suburb:"#5f8a48",port:"#7a7c80",beach:"#d8c590",hills:"#5a8a40",slums:"#7a6248",lake:"#2f7aa0",desert:"#cfa86a",mountain:"#7a756e",forest:"#2f5c34"};function hf(i,e,t,n){let s=[Mt(i),Mt(e)],r=[Mt(t),Mt(n)],a=[{x:i,z:e},{x:Me(s[0]),z:e}],l={x:Me(s[0]),z:Me(s[1])};a.push(l);let f={x:Me(r[0]),z:Me(s[1])};return a.push(f),a.push({x:Me(r[0]),z:Me(r[1])}),a.push({x:Me(r[0]),z:n}),a.push({x:t,z:n}),a}function uf(){let i={toasts:[],floats:[],touch:!1};p.ui=i;let e=Bt("#ui");e.innerHTML=`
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
  <div id="menu"></div>`;let t=Bt("#mm"),n=t.getContext("2d");i.mm=t,i.toast=(h,v=2.2)=>{let b=Bt("#toast");b.textContent=h,b.classList.add("on"),clearTimeout(i._tt),i._tt=setTimeout(()=>b.classList.remove("on"),v*1e3)},i.sub=(h,v,b=3.5)=>{let M=Bt("#sub");M.innerHTML=(h?"<b>"+h+":</b> ":"")+v,M.classList.add("on"),clearTimeout(i._st),i._st=setTimeout(()=>M.classList.remove("on"),b*1e3)},i.banner=(h,v,b=3.2,M="")=>{let T=Bt("#banner");T.className="on "+M,T.innerHTML="<h1>"+h+"</h1><p>"+(v||"")+"</p>",clearTimeout(i._bt),i._bt=setTimeout(()=>T.classList.remove("on"),b*1e3)},i.radioToast=h=>{let v=Bt("#radio"),b=h<0?null:Ml[h];v.innerHTML=b?'<b style="color:'+b.col+'">'+b.name+"</b><br><small>"+b.genre+"</small>":"<b>Radio Off</b>",v.classList.add("on"),clearTimeout(i._rt),i._rt=setTimeout(()=>v.classList.remove("on"),2500)},i.hurt=()=>{let h=Bt("#hurt");h.style.opacity=.7,setTimeout(()=>h.style.opacity=0,120)},i.flash=()=>{let h=Bt("#flash");h.style.opacity=1,setTimeout(()=>h.style.opacity=0,90)},i.prompt=h=>{let v=Bt("#prompt");h?(v.textContent=h,v.classList.add("on")):v.classList.remove("on")},i.objective=h=>{let v=Bt("#obj");h?(v.innerHTML=h,v.classList.add("on")):v.classList.remove("on")},i.floatText=(h,v)=>{let b=It("div","ft",h);Bt("#floats").appendChild(b),i.floats.push({e:b,x:v.x,y:v.y,z:v.z,t:1.2})};let s=new q;i.updateFloats=h=>{for(let v=i.floats.length-1;v>=0;v--){let b=i.floats[v];b.t-=h,b.y+=h*1.2,s.set(b.x,b.y,b.z).project(p.cam),s.z>1?b.e.style.display="none":(b.e.style.display="block",b.e.style.left=(s.x*.5+.5)*innerWidth+"px",b.e.style.top=(-s.y*.5+.5)*innerHeight+"px"),b.e.style.opacity=Ue(b.t,0,1),b.t<=0&&(b.e.remove(),i.floats.splice(v,1))}};let r={},a=(h,v,b="textContent")=>{r[h+b]!==v&&(r[h+b]=v,Bt("#"+h)[b]=v)};i.update=h=>{let v=p.player,b=zt[v.cur],M=v.weapons[v.cur]||{mag:0,res:0};Bt("#hpb").style.width=Ue(v.hp,0,100)+"%",Bt("#arb").style.width=Ue(v.armor,0,100)+"%",Bt("#stb").style.width=Ue(v.stamina,0,100)+"%",a("who",v.name.split(" ")[0]);let T=p.sky.hour,w=Math.floor(T),_=Math.floor((T-w)*60),S={clear:"\u2600",cloudy:"\u2601",rain:"\u{1F327}",fog:"\u{1F32B}",storm:"\u26C8"}[p.sky.weatherName];a("clock",(w%12||12)+":"+String(_).padStart(2,"0")+(w<12?" AM":" PM")+" "+(p.sky.night>.5?"\u{1F319}":S)),a("cash","$"+Math.floor(v.cash).toLocaleString());let I=p.wanted.stars,R="";for(let z=0;z<5;z++)R+='<span class="'+(z<I?p.wanted.evading&&Math.floor(p.clockT*2)%2?"dim":"on":"")+'">\u2605</span>';a("stars",R,"innerHTML"),a("dname",nh[p.districtNow]||""),a("wicon",b.icon),a("wname",b.name),a("ammo",b.melee?"":b.throw?"x"+(M.mag+M.res):M.mag+" / "+M.res+(v.reload>0?" \u27F3":"")),Bt("#abb").style.width=(v.id==="mara"?100-Math.min(100,v.abilityCd/26*100):p.slowEnergy)+"%",a("abt",v.id==="mara"?"HACK":"SLOW-MO");let L=v.vehicle;a("speed",L?Math.round(Math.abs(L.fwd)*3.6)+" km/h":"");let V=Bt("#cross"),J=p.combat.assistTarget;V.style.display=!L&&!b.melee&&p.input&&(p.input.aim||p.input.fire||p.input.touch||!0)&&p.camMode!==9?"block":"none",V.className=J&&J.hostile?"hostile":J?"assist":"",document.body.classList.toggle("incar",!!L),document.body.classList.toggle("melee",!!b.melee),i.updateFloats(h),i.drawMinimap()};let l=.78;i.mmScale=l;let f=150;i.drawMinimap=()=>{let h=p.player,v=p.camYaw||0,b=Math.cos(v),M=Math.sin(v),T=(G,D)=>{let B=G-h.x,U=D-h.z;return[150+(-b*B+M*U)*l*1,150-(M*B+b*U)*l*1]};n.clearRect(0,0,300,300),n.save(),n.beginPath(),n.arc(150,150,148,0,Math.PI*2),n.clip(),n.fillStyle="#16202a",n.fillRect(0,0,300,300);let w=Math.floor((h.x+600)/100),_=Math.floor((h.z+600)/100);for(let G=w-3;G<=w+3;G++)for(let D=_-3;D<=_+3;D++){if(G<0||G>11||D<0||D>11)continue;let B=Me(G),U=Me(G+1),H=Me(D),X=Me(D+1),E=es(G,D),F=[T(B,H),T(U,H),T(U,X),T(B,X)];n.fillStyle=Js[E],n.globalAlpha=.55,n.beginPath(),n.moveTo(F[0][0],F[0][1]);for(let k=1;k<4;k++)n.lineTo(F[k][0],F[k][1]);n.fill(),E==="slums"&&(n.fillStyle="rgba(200,40,40,0.25)",n.fill()),n.globalAlpha=1}n.strokeStyle="#3a3f4c",n.lineCap="butt";for(let G=0;G<13;G++){let D=Me(G),B=yt(G)*2*l;n.lineWidth=B;let U=T(D,h.z-250),H=T(D,h.z+250);n.beginPath(),n.moveTo(U[0],U[1]),n.lineTo(H[0],H[1]),n.stroke(),U=T(h.x-250,D),H=T(h.x+250,D),n.beginPath(),n.moveTo(U[0],U[1]),n.lineTo(H[0],H[1]),n.stroke()}if(p.waypoint){let G=hf(h.x,h.z,p.waypoint.x,p.waypoint.z);n.strokeStyle="#ff4fd8",n.lineWidth=3,n.beginPath(),G.forEach((D,B)=>{let U=T(D.x,D.z);B?n.lineTo(U[0],U[1]):n.moveTo(U[0],U[1])}),n.stroke()}let S=(G,D,B,U=5,H)=>{let X=T(G,D),E=X[0]-150,F=X[1]-150,k=Math.hypot(E,F);k>138&&(E*=138/k,F*=138/k,X=[150+E,150+F],U*=.8),n.fillStyle=B,n.beginPath(),H?n.rect(X[0]-U,X[1]-U,U*2,U*2):n.arc(X[0],X[1],U,0,Math.PI*2),n.fill(),n.strokeStyle="#000",n.lineWidth=1.2,n.stroke()};for(let G of p.world.markers)Math.hypot(G.x-h.x,G.z-h.z)<260&&S(G.x,G.z,"#"+G.poi.mk.toString(16).padStart(6,"0"),4.5,!0);if(p.mission&&p.mission.blips)for(let G of p.mission.blips())S(G.x,G.z,G.col||"#ffe03a",6);if(p.events)for(let G of p.events.blips())S(G.x,G.z,G.col,5.5);for(let G of p.heroes)G!==h&&S(G.x,G.z,G.color,4);p.waypoint&&S(p.waypoint.x,p.waypoint.z,"#ff4fd8",6);let I=Math.floor(p.clockT*4)%2,R=p.wanted;if(R.stars>0){if(R.lastSeen){let G=T(R.lastSeen.x,R.lastSeen.z);n.fillStyle="rgba(255,40,40,0.16)",n.strokeStyle="rgba(255,60,60,0.7)",n.lineWidth=2,n.beginPath(),n.arc(G[0],G[1],R.searchR*l,0,Math.PI*2),n.fill(),n.stroke()}for(let G of R.visionCars){if(!G.alive||G.wreck)continue;let D=T(G.x,G.z),B=Math.atan2(Math.sin(G.heading-v+0),Math.cos(G.heading-v));n.fillStyle="rgba(255,200,60,0.18)",n.beginPath(),n.moveTo(D[0],D[1]);let U=-(G.heading-v)-Math.PI/2;n.arc(D[0],D[1],58*l,U-1.3,U+1.3),n.closePath(),n.fill()}}for(let G of p.cars.list)G.alive&&G.T.police&&!G.wreck&&Math.hypot(G.x-h.x,G.z-h.z)<260&&S(G.x,G.z,I?"#ff3030":"#3070ff",5);for(let G of p.peds.list)G.alive&&(G.kind==="cop"||G.kind==="swat")&&G.state!=="dead"&&Math.hypot(G.x-h.x,G.z-h.z)<200&&S(G.x,G.z,I?"#ff3030":"#3070ff",3.5);n.fillStyle="#fff",n.strokeStyle="#000",n.lineWidth=2;let L=h.heading-v;n.save(),n.translate(150,150),n.rotate(L),n.beginPath(),n.moveTo(0,-9),n.lineTo(7,8),n.lineTo(0,4),n.lineTo(-7,8),n.closePath(),n.fill(),n.stroke(),n.restore(),n.restore(),n.strokeStyle="rgba(255,255,255,0.7)",n.lineWidth=4,n.beginPath(),n.arc(150,150,148,0,Math.PI*2),n.stroke();let V=[150+Math.sin(-v)*-1*0+-M*0,0];n.fillStyle="#ff5050",n.font="bold 22px sans-serif";let J=T(h.x,h.z-1e3),z=Math.hypot(J[0]-150,J[1]-150);n.fillText("N",150+(J[0]-150)/z*128-7,150+(J[1]-150)/z*128+8)};let d=Bt("#menu");i.closeMenu=()=>{d.className="",d.innerHTML="",p.menuOpen=!1,i.menuName=null},i.openMenu=(h,v,b="")=>{d.className="on "+b,d.innerHTML=v,p.menuOpen=!0,i.menuName=h},i.btn=(h,v,b="")=>{let M=It("button","mb "+b,h);return M.onclick=T=>{p.audio&&p.audio.ui(),v(T)},M},i.panel=(h,v,b,M="")=>{i.openMenu(h,'<div class="panel"><h2>'+v+'</h2><div class="pb"></div></div>',M);let T=d.querySelector(".pb");for(let w of b)T.appendChild(w);return T},i.startMenu=(h,v,b)=>{let M=[];M.push(It("p","tag","An original open-world crime sandbox. Three heroes. One city.")),M.push(i.btn("NEW GAME",v)),h&&M.push(i.btn("CONTINUE",b)),M.push(i.btn("SETTINGS",()=>i.settings(()=>i.startMenu(h,v,b)))),M.push(i.btn("CONTROLS",()=>i.controls(()=>i.startMenu(h,v,b))));let T=i.panel("start",'<span class="logo">COSTA<em>VERDE</em></span>',M,"start")},i.controls=h=>{let v=It("div","ctl","<b>Keyboard</b> WASD move \xB7 Shift sprint \xB7 Space jump/handbrake \xB7 C crouch \xB7 Q roll \xB7 F enter/exit/interact \xB7 R reload \xB7 LMB fire \xB7 RMB aim \xB7 Tab weapon wheel \xB7 Alt/Z character wheel \xB7 G ability \xB7 X slow-mo \xB7 V camera \xB7 E radio \xB7 H horn \xB7 T phone \xB7 M map \xB7 P pause<br><b>Touch</b> left stick move/steer (up = gas, down = brake) \xB7 right side drag look \xB7 buttons on screen<br><b>Heroes</b> Karim: slow-mo driving \xB7 Dante: slow-mo aiming + tough \xB7 Mara: HACK (lights, cameras, phones)");i.panel("controls","Controls",[v,i.btn("BACK",h)])},i.settings=h=>{let v=p.settings,b=(z,G,D,B,U,H)=>{let X=It("label","row","<span>"+z+"</span>"),E=It("input");return E.type="range",E.min=D,E.max=B,E.step=U,E.value=v[G],E.oninput=()=>{v[G]=parseFloat(E.value),p.applySettings()},X.appendChild(E),X},M=It("label","row","<span>Graphics</span>"),T=It("select");T.innerHTML='<option value="0">Low (fast)</option><option value="1">Medium</option><option value="2">High (shadows+bloom)</option>',T.value=v.quality,T.onchange=()=>{v.quality=parseInt(T.value),p.applySettings()},M.appendChild(T);let w=It("label","row","<span>Weather</span>"),_=It("select");_.innerHTML=["auto","clear","cloudy","rain","fog","storm"].map(z=>"<option>"+z+"</option>").join(""),_.value=p.sky.forced?p.sky.weatherName:"auto",_.onchange=()=>{_.value==="auto"?(p.sky.forced=!1,p.sky.nextChange=5):p.sky.setWeather(_.value,!0)},w.appendChild(_);let S=It("label","row","<span>Invert Y</span>"),I=It("input");I.type="checkbox",I.checked=v.invertY,I.onchange=()=>{v.invertY=I.checked},S.appendChild(I);let R=It("label","row","<span>Aim assist</span>"),L=It("input");L.type="checkbox",L.checked=v.aimAssist,L.onchange=()=>{v.aimAssist=L.checked},R.appendChild(L);let V=It("label","row","<span>Touch controls</span>"),J=It("input");J.type="checkbox",J.checked=i.touch,J.onchange=()=>{i.setTouch(J.checked)},V.appendChild(J),i.panel("settings","Settings",[M,b("Master volume","vol",0,1,.05),b("Music / radio","musicVol",0,1,.05),b("Look sensitivity","sens",.3,2.5,.05),w,S,R,V,i.btn("BACK",()=>{p.saveSettings(),h()})])},i.pause=()=>{p.paused=!0;let h=[i.btn("RESUME",()=>i.resume()),i.btn("MAP",()=>i.map()),i.btn("PHONE",()=>i.phone()),i.btn("STATS",()=>i.stats()),i.btn("SETTINGS",()=>i.settings(i.pause)),i.btn("SAVE GAME",()=>{p.save(),i.toast("Game saved"),i.resume()}),i.btn("EXPORT / IMPORT SAVE",()=>i.saveIO()),i.btn("QUIT TO MENU",()=>{p.save(),location.reload()})];i.panel("pause","Paused",h)},i.resume=()=>{i.closeMenu(),p.paused=!1},i.stats=()=>{let h=p.player,v=It("div","ctl",bl.map((b,M)=>{let T=p.heroes[M];return'<b style="color:'+b.color+'">'+b.name+"</b> \u2014 "+b.role+"<br>$"+Math.floor(T.cash)+" \xB7 HP "+Math.round(T.hp)+"<br>Driving "+Math.round(T.skills.driving)+" \xB7 Shooting "+Math.round(T.skills.shooting)+" \xB7 Stamina "+Math.round(T.skills.stamina)+"<br>"}).join("<br>")+"<br><b>Missions completed:</b> "+p.progress.done.length+" \xB7 <b>Packages:</b> "+p.progress.packages.length+"/"+p.packagesTotal+" \xB7 <b>Stunts:</b> "+(p.progress.stunts||0));i.panel("stats","Stats",[v,i.btn("BACK",i.pause)])},i.saveIO=()=>{let h=It("textarea");h.value=localStorage.getItem("cv_save")||"",h.rows=6;let v=[It("p","tag","Copy this text to back up your save. Paste a save and tap Import to restore."),h,i.btn("IMPORT",()=>{try{JSON.parse(h.value),localStorage.setItem("cv_save",h.value),i.toast("Imported. Reloading..."),setTimeout(()=>location.reload(),600)}catch{i.toast("Invalid save")}}),i.btn("BACK",i.pause)];i.panel("saveio","Export / Import",v)},i.map=()=>{p.paused=!0,i.openMenu("map",'<div class="mapw"><canvas id="fm" width="760" height="760"></canvas><div class="mapbar"><span>Tap map to set waypoint</span></div></div>',"map");let h=Bt("#fm"),v=h.getContext("2d"),b=760/1500,M=750,T=750,w=R=>(R+M)*b,_=R=>(R+T)*b,S=()=>{v.fillStyle="#1c6a8a",v.fillRect(0,0,760,760),v.fillStyle=Js.desert,v.fillRect(w(606),_(-606),444*b,_(606)-_(-606)),v.fillStyle=Js.mountain,v.fillRect(0,0,760,_(-606)),v.fillStyle=Js.forest,v.fillRect(w(-690),_(606),1900*b,_(950)-_(606)),v.fillStyle=Js.beach,v.fillRect(w(-690),_(-606),84*b,_(606)-_(-606));for(let L=0;L<12;L++)for(let V=0;V<12;V++)v.fillStyle=Js[es(L,V)],v.fillRect(w(Me(L)),_(Me(V)),100*b,100*b);v.strokeStyle="#2a2e38";for(let L=0;L<13;L++)v.lineWidth=yt(L)*2*b,v.beginPath(),v.moveTo(w(Me(L)),_(-600)),v.lineTo(w(Me(L)),_(600)),v.stroke(),v.beginPath(),v.moveTo(w(-600),_(Me(L))),v.lineTo(w(600),_(Me(L))),v.stroke();v.font="bold 13px sans-serif",v.fillStyle="rgba(0,0,0,0.55)",v.textAlign="center";let R=[["downtown",0,0],["hills",500,-300],["slums",500,400],["port",-350,500],["beach",-500,-150],["suburb",-120,-380],["lake",500,-500]];for(let[L,V,J]of R)v.fillText(nh[L].toUpperCase(),w(V),_(J));if(p.waypoint){let L=p.player,V=hf(L.x,L.z,p.waypoint.x,p.waypoint.z);v.strokeStyle="#ff4fd8",v.lineWidth=3,v.beginPath(),V.forEach((J,z)=>z?v.lineTo(w(J.x),_(J.z)):v.moveTo(w(J.x),_(J.z))),v.stroke()}for(let L of p.world.markers)v.fillStyle="#"+L.poi.mk.toString(16).padStart(6,"0"),v.fillRect(w(L.x)-5,_(L.z)-5,10,10),v.strokeStyle="#000",v.lineWidth=1,v.strokeRect(w(L.x)-5,_(L.z)-5,10,10),v.font="14px sans-serif",v.fillStyle="#000",v.fillText(L.poi.icon,w(L.x),_(L.z)-8);if(p.mission&&p.mission.blips)for(let L of p.mission.blips())v.fillStyle=L.col||"#ffe03a",v.beginPath(),v.arc(w(L.x),_(L.z),7,0,6.3),v.fill(),v.stroke();for(let L of p.heroes)v.fillStyle=L.color,v.beginPath(),v.arc(w(L.x),_(L.z),L===p.player?7:5,0,6.3),v.fill(),v.strokeStyle="#fff",v.lineWidth=2,v.stroke();p.waypoint&&(v.fillStyle="#ff4fd8",v.beginPath(),v.arc(w(p.waypoint.x),_(p.waypoint.z),7,0,6.3),v.fill())};S(),h.onpointerdown=R=>{let L=h.getBoundingClientRect(),V=(R.clientX-L.left)/L.width*760/b-M,J=(R.clientY-L.top)/L.height*760/b-T;p.waypoint={x:V,z:J},i.toast("Waypoint set",1.4),S()};let I=Bt(".mapbar");I.appendChild(i.btn("CLEAR WAYPOINT",()=>{p.waypoint=null,S()})),I.appendChild(i.btn("CLOSE",()=>{i.closeMenu(),p.paused=!1}))},i.shop=(h,v,b)=>{p.paused=!1,p.shopOpen=!0;let M=b(),T=[];v&&T.push(It("p","tag",v));let w=()=>{i.shop(h,v,b)};for(let _ of M){let S=i.btn(_.label+(_.price!==void 0?"  \u2014  $"+_.price:""),()=>{_.action()!==!1&&w()},_.disabled?"dis":"");_.desc&&(S.innerHTML+="<small>"+_.desc+"</small>"),_.disabled&&(S.disabled=!0),T.push(S)}T.push(It("p","cashline","Cash: $"+Math.floor(p.player.cash))),T.push(i.btn("LEAVE",()=>{i.closeMenu(),p.shopOpen=!1})),i.panel("shop",h,T,"shop")},i.charWheel=()=>{if(p.menuOpen)return;p.timeScale=.12;let h=bl.map((v,b)=>{let M=p.heroes[b];return i.btn('<span class="dot" style="background:'+v.color+'"></span>'+v.name+"<small>"+v.role+" \xB7 "+Math.round(M.hp)+"hp \xB7 $"+Math.floor(M.cash)+"</small>",()=>{i.closeMenu(),p.timeScale=1,p.switchTo(b)},M===p.player?"cur":"")});h.push(i.btn("CANCEL",()=>{i.closeMenu(),p.timeScale=p.slowT>0?.35:1})),i.panel("cwheel","Switch Character",h,"wheel")},i.weaponWheel=()=>{if(p.menuOpen)return;p.timeScale=.12;let h=p.player,v=[];for(let b of Ys){let M=zt[b],T=h.weapons[b];!T||M.locked&&!p.unlock.rpg&&b==="rpg"||v.push(i.btn(M.icon+" "+M.name+(M.melee?"":"<small>"+T.mag+" / "+T.res+"</small>"),()=>{i.closeMenu(),p.timeScale=p.slowT>0?.35:1,p.setWeapon(h,b)},h.cur===b?"cur":""))}v.push(i.btn("CANCEL",()=>{i.closeMenu(),p.timeScale=p.slowT>0?.35:1})),i.panel("wwheel","Weapons",v,"wheel grid")};let c=Bt("#touch"),u=()=>p.input;i.setTouch=h=>{i.touch=h,p.input.touch=h,c.style.display=h?"block":"none",document.body.classList.toggle("touchmode",h)};let m=[["fire","FIRE","fire"],["aim","AIM","aim"],["jump","JUMP","jump"],["act","F","act"],["reload","R","reload"],["wpn","\u21C4","wpn"],["sw","\u263A","sw"],["spr","\u26A1","spr"],["roll","\u21BB","roll"],["abil","X","abil"],["hb","HB","hb"],["horn","\u266A","horn"],["rad","\u{1F4FB}","rad"],["cam","\u{1F441}","cam"],["ph","\u{1F4F1}","ph"],["pause","II","pausebtn"],["mapb","\u{1F5FA}","mapb"]];for(let h of m){let v=It("div","tb "+h[2],h[1]);v.dataset.k=h[0],c.appendChild(v)}let g=It("div","joy","<i></i>");c.appendChild(g);let o={joyId:null,joyO:null,lookId:null,lookLast:null},y={fire:h=>{u().fire=h,h&&(u().firePressed=!0)},aim:h=>{h&&(u().aim=!u().aim)},jump:h=>{u().jumpT=h,h&&(u().jump=!0)},act:h=>{h&&(u().interact=!0)},reload:h=>{h&&(u().reload=!0)},wpn:h=>{h&&i.weaponWheel()},sw:h=>{h&&i.charWheel()},spr:h=>{h&&(u().sprintT=!u().sprintT)},roll:h=>{h&&(u().roll=!0)},abil:h=>{h&&(u().ability=!0)},hb:h=>{u().hbT=h},horn:h=>{u().hornT=h},rad:h=>{h&&(u().radio=!0)},cam:h=>{h&&(u().cam=!0)},ph:h=>{h&&i.phone()},pause:h=>{h&&(u().pause=!0)},mapb:h=>{h&&i.map()}};c.addEventListener("pointerdown",h=>{if(h.preventDefault(),p.menuOpen)return;u().touchActive=!0;let v=h.target.dataset&&h.target.dataset.k;if(v){y[v](!0),h.target.classList.add("dn"),h.target.setPointerCapture&&h.target.setPointerCapture(h.pointerId),h.target._pid=h.pointerId;return}h.clientX<innerWidth*.45&&o.joyId===null?(o.joyId=h.pointerId,o.joyO={x:h.clientX,y:h.clientY},g.style.display="block",g.style.left=h.clientX-60+"px",g.style.top=h.clientY-60+"px",g.firstChild.style.transform="translate(0,0)",c.setPointerCapture(h.pointerId)):o.lookId===null&&(o.lookId=h.pointerId,o.lookLast={x:h.clientX,y:h.clientY},c.setPointerCapture(h.pointerId))}),c.addEventListener("pointermove",h=>{if(h.pointerId===o.joyId){let v=h.clientX-o.joyO.x,b=h.clientY-o.joyO.y,M=Math.hypot(v,b),T=55;M>T&&(v*=T/M,b*=T/M),g.firstChild.style.transform="translate("+v+"px,"+b+"px)";let w=v/T,_=-b/T,S=Math.hypot(w,_);S<.15&&(w=_=0),u().moveX=w,u().moveY=_,!p.player.vehicle&&S>.96&&!u().sprintLock?u().sprintT=!0:!p.player.vehicle&&S<.8&&(u().sprintT=!1)}else h.pointerId===o.lookId&&(u().lookX+=(h.clientX-o.lookLast.x)*1.5,u().lookY+=(h.clientY-o.lookLast.y)*1.5,o.lookLast={x:h.clientX,y:h.clientY})});let x=h=>{let v=h.target.dataset&&h.target.dataset.k;v&&(y[v](!1),h.target.classList.remove("dn")),h.pointerId===o.joyId&&(o.joyId=null,g.style.display="none",u().moveX=0,u().moveY=0,u().sprintT=!1,u().touchActive=o.lookId!==null),h.pointerId===o.lookId&&(o.lookId=null)};return c.addEventListener("pointerup",x),c.addEventListener("pointercancel",x),c.addEventListener("touchmove",h=>h.preventDefault(),{passive:!1}),i.setTouch(!1),i}var Rn=i=>{let e=ei.find(t=>t.id===i);return{...ts(e),poi:e}};function df(i){let e={ev:null,cool:50,blipList:[]};p.events=e;let t=new jt(1,1,60,20,1,!0),n=(E,F,k,N=4)=>{let P=new ze(t,new pt({color:k,transparent:!0,opacity:.3,side:dn,depthWrite:!1,blending:Tn}));return P.scale.set(N,1,N),P.position.set(E,30,F),i.add(P),P},s=E=>{E&&i.remove(E)},r=()=>p.player,a=(E,F,k)=>Math.hypot(E.x-F,E.z-k),l=()=>p.ui,f=(E,F)=>{for(let k=0;k<20;k++){let N=he(0,6.28),P=he(E,F),W=r().x+Math.sin(N)*P,j=r().z+Math.cos(N)*P;if(!(Math.abs(W)>560||Math.abs(j)>560))return{x:W,z:j}}return{x:0,z:0}},d=(E,F,k)=>{E.cash+=F,p.audio.cash(),l().toast((k||"Reward")+"  +$"+F,2.6)},c=()=>!!r().vehicle,u=[{id:"getaway",title:"Getaway Driver",hero:"karim",start:Rn("garage"),dx:-8,dz:2,desc:"Steal a marked sports car and bring it to the garage."},{id:"bank",title:"Bank Job",hero:"mara",start:Rn("apartment"),dx:8,dz:3,desc:"Plan and pull off the bank heist.",req:"getaway"},{id:"armored",title:"Armored Run",hero:"dante",start:Rn("gun"),dx:8,dz:3,desc:"Wreck the armored truck and take the cash.",req:"bank"}];p.progress={done:[],packages:[],stunts:0,garageCar:null,props:[],stocks:{},stockPos:0,play:0};for(let E of u)E.x=E.start.x+E.dx,E.z=E.start.z+E.dz,E.ring=n(E.x,E.z,(E.id==="getaway"||E.id==="bank",16769082),2.6);let m=E=>!p.progress.done.includes(E.id)&&(!E.req||p.progress.done.includes(E.req));e.refreshRings=()=>{for(let E of u)E.ring.visible=m(E)&&!p.mission};let g=(E,F,k)=>{let N=p.mission;if(N){for(let P of N.rings||[])s(P);for(let P of N.cars||[])P.missionCar=!1;p.mission=null,l().objective(null),l().banner(E?"MISSION PASSED":"MISSION FAILED",(F||N.def.title)+(k?"<br>"+k:""),4,E?"pass":"fail"),E?(p.progress.done.push(N.def.id),p.audio.win&&p.audio.win(),p.save&&p.save()):p.audio.fail&&p.audio.fail(),p.noCrime=!1,e.refreshRings(),e.cool=40}},o=(E,F,k,N,P)=>{p.cutscene={p0:new q(...E),p1:new q(...F),l0:new q(...k),l1:new q(...N),dur:P,t:0},setTimeout(()=>{p.cutscene=null},P*1e3/Math.max(.2,p.timeScale))},y=(E,F)=>{let k=0,N=()=>{if(k>=E.length){F&&F();return}let P=E[k++];l().sub(P[0],P[1],3.2),setTimeout(N,3300)};N()},x=E=>{if((p.mission||e.ev)&&(e.ev&&w(!1,!0),p.mission))return;if(r().id!==E.hero){let k=p.heroes.findIndex(N=>N.id===E.hero);l().toast("Switch to "+p.heroes[k].name+" for this mission (Z / Alt)",3);return}let F=p.mission={def:E,stage:0,t:0,rings:[],cars:[],blips:()=>[],update:()=>{}};e.refreshRings();for(let k of u)k.ring.visible=!1;p.audio.ui(),{getaway:h,bank:v,armored:b}[E.id](F)};function h(E){let F=Rn("garage"),k=r().x,N=r().z;p.busy=!0;let P=()=>{p.busy=!1,p.cutscene=null},W=Me(5)+7*1.6,j=Me(4)+30,Z=p.cars.spawn("sports",W,j,Math.PI/2,"parked",16764928);Z.missionCar=!0,E.cars.push(Z);let ie=n(W,j,16769082,3);E.rings.push(ie),o([k+10,8,N+10],[W+14,10,j+14],[k,1,N],[W,1,j],5.5),y([["Vince","Karim. I need a favour. Gold Vortex sports car, parked downtown."],["Vince","Rich guy doesn't deserve it. Bring it to my garage. Don't scratch it."],["Karim","Sure. Let me see if I can find your gold car..."]],P),E.blips=()=>E.stage===0?[{x:W,z:j,col:"#ffe03a"}]:[{x:F.x,z:F.z,col:"#ffe03a"}];let ce=n(F.x,F.z+0,16769082,6);ce.visible=!1,E.rings.push(ce),l().objective("Steal the <b>gold sports car</b> downtown"),E.update=de=>{if(E.t+=de,p.busy)return;let xe=r().vehicle;E.stage===0?xe===Z?(E.stage=1,ie.visible=!1,ce.visible=!0,p.wanted.addHeat(70),l().objective("Deliver the car to the <b>Modshop Garage</b>"),l().sub("Vince","Cops are on you? Good, lose them first, then come here!",3)):Z.alive||g(!1,"","The car was destroyed"):!Z.alive||Z.wreck?g(!1,"","The car was destroyed"):xe===Z&&a(Z,F.x,F.z)<8&&Math.abs(Z.fwd)<4&&(p.wanted.stars>0?l().prompt("Lose the cops first!"):(r().cash+=0,d(r(),2500,"Vince pays"),g(!0,"","$2500 earned")))}}function v(E){let F=Rn("bank"),k=Rn("apartment"),N=r().x,P=r().z;p.busy=!0,o([N-10,9,P+8],[F.x+30,14,F.z+25],[N,1,P],[F.x,6,F.z],6),y([["Mara","Vince gave us the vault schedule. Costa Bank, Friday night. Loud or quiet?"]],()=>{p.busy=!1,p.cutscene=null;let Ae=[p.ui.btn("<b>QUIET</b><small>Hack the vault, small take $4,500, 1-star heat</small>",()=>{p.ui.closeMenu(),xe(!1)}),p.ui.btn("<b>LOUD</b><small>Blast in, big take $11,000, 4-star heat, crew cut 20%</small>",()=>{p.ui.closeMenu(),xe(!0)})];p.ui.panel("plan","HEIST PLAN: Costa Bank",[...Ae])});let W=n(F.x,F.z+4,16769082,4);E.rings.push(W),W.visible=!1;let j=n(k.x,k.z+2,4891647,6);j.visible=!1,E.rings.push(j);let Z=!1,ie=0,ce=0,de=null,xe=Ae=>{Z=Ae,E.stage=0,W.visible=!0,l().objective("Go to the <b>Costa Bank</b> vault entrance"),p.noCrime=!1};E.stage=-1,E.blips=()=>E.stage===0||E.stage===1?[{x:F.x,z:F.z+4,col:"#ffe03a"}]:E.stage===2?[{x:k.x,z:k.z,col:"#4aa3ff"}]:[],E.update=Ae=>{if(E.stage<0||p.busy)return;let ne=r();if(E.stage===0)a(ne,F.x,F.z+4)<5?(l().prompt("Hold position: "+(ne.id==="mara"?"hacking vault ":"only Mara can hack the vault! Switch with Z")+Math.floor(ie*100)+"%"),ne.id==="mara"&&(ie+=Ae/(Z?6:9),Math.random()<Ae*3&&p.audio.ui()),ie>=1&&(E.stage=1,W.visible=!1,l().prompt(null),p.audio.cash(),l().toast("Vault open!",2),Z?(p.wanted.addHeat(300),p.alarm(ne.x,ne.z,200,"explosion"),p.fx.explosion(F.x,F.z+6,1,!0)):p.wanted.addHeat(30),l().objective("Grab the <b>cash</b> and <b>escape to the Safehouse</b>"),E.stage=2,j.visible=!0,l().sub("Mara","Got it! Go go go!",2.5))):l().prompt(null);else if(E.stage===2)if(a(ne,k.x,k.z)<8&&p.wanted.stars===0){let pe=Z?Math.floor(8800):4500;for(let me of p.heroes)me.id==="mara"&&(me.cash+=pe);d(ne,0),l().toast("Mara pays herself +$"+pe,3),g(!0,"","Take: $"+pe)}else a(ne,k.x,k.z)<8&&l().prompt("Lose the cops first!");p.player.dead&&g(!1,"","You were taken down")}}function b(E){let F=Rn("port")||Rn("gas"),k=Rn("gas"),N=r().x,P=r().z;p.busy=!0;let W=Me(8)+0,j=Me(10)+0;o([N+8,7,P+8],[N-12,5,P-6],[N,1,P],[N,1.4,P],4),y([["Ruiz","Armored truck on the Harbor loop. Hit it hard. No one gets hurt on purpose."],["Dante","Always the polite jobs, Ruiz."]],()=>{p.busy=!1,p.cutscene=null});let Z=p.cars.spawnTrafficAt(8,9,1,0,"armored");Z.missionCar=!0,E.cars.push(Z);let ie=[];E.blips=()=>E.stage===0?[{x:Z.x,z:Z.z,col:"#ff4040"}]:ie.map(ce=>({x:ce.x,z:ce.z,col:"#40ff60"})),l().objective("Destroy the <b>armored truck</b> (marked red)"),E.update=ce=>{if(!p.busy){if(E.t+=ce,E.stage===0)if(Z.wreck||Z.hp<=0){E.stage=1,l().objective("Collect the <b>cash</b>");for(let de=0;de<5;de++){let xe=de*1.26,Ae=new ht(.5,.25,.35),ne=new ze(Ae,new pt({color:4251744}));ne.position.set(Z.x+Math.sin(xe)*4,.5,Z.z+Math.cos(xe)*4),i.add(ne),ie.push({x:ne.position.x,z:ne.position.z,mesh:ne})}p.wanted.addHeat(90)}else a(Z,r().x,r().z)>420&&g(!1,"","You lost the truck");else{for(let de of ie)!de.got&&a(de,r().x,r().z)<2.6&&(de.got=!0,i.remove(de.mesh),d(r(),900,"Cash")),de.mesh.rotation.y+=ce*3,de.mesh.position.y=.6+Math.sin(p.clockT*4)*.12;ie.every(de=>de.got)&&(p.unlock.rpg=!0,p.heroes.forEach(de=>{de.weapons.rpg={mag:1,res:4}}),l().toast("RPG unlocked!",3),g(!0,"","RPG unlocked + $4500"))}p.player.dead&&g(!1,"","You were taken down")}}}e.onHeroDown=()=>{p.mission&&g(!1,"","You were taken down"),e.ev&&w(!1,!0)};let M=[],T=0,w=(E,F,k)=>{let N=e.ev;if(N){for(let P of N.rings||[])s(P);e.ev=null,l().objective(null),F||l().toast((E?"Event complete: ":"Event over: ")+(k||N.name),3),e.cool=he(45,90)}},_=E=>{let F=r(),k={type:E,name:"",t:0,rings:[],blips:[]};if(e.ev=k,p.audio.ui(),E==="chase"){k.name="Hot pursuit";let N=Ue(Mt(F.x)+xt([-1,1]),0,12),P=Mt(F.z),W=N<Mt(F.x)?[1,0]:[-1,0],j=p.cars.spawnTrafficAt(Ue(N,0,12),P,W[0]<0?-1:1,0,"sports");j.tr.vt=34,j.tr.v=30,j.missionCar=!0,k.car=j;for(let Z=0;Z<2;Z++){let ie=p.cars.spawnTrafficAt(Ue(N,0,12),P,W[0]<0?-1:1,0,"police");ie.tr.s=Math.max(0,j.tr.s-25-Z*22),ie.tr.vt=33,ie.updateTrafficPos&&ie.updateTrafficPos(),k.cops=(k.cops||[]).concat(ie)}l().objective("Police chase! Stop the <b>fleeing car</b> (ram or shoot it)"),l().sub("Radio","All units: pursuit in progress, suspect in gold sedan... er, a fast one!",3.5),k.update=Z=>{k.blips=[{x:j.x,z:j.z,col:"#ff4040"}],j.wreck||j.hp<j.T.hp*.35?(d(F,600,"Helped the police"),w(!0,!0,"Suspect stopped")):(a(j,F.x,F.z)>380||k.t>150)&&w(!1)}}else if(E==="robbery"){k.name="Robbery in progress";let N=Zs(F.x,F.z,40,70)||{x:F.x+40,z:F.z},P=p.peds.spawnCivAt(N.x,N.z);P.state="flee",P.t=40,P.dir=he(0,6.28);let W=p.peds.spawnKind("gang",N.x+2,N.z+2,{state:"walk"});W.mission=!0,W.hp=70,W.state="chase",k.rob=W,k.vic=P,l().objective("Stop the <b>robber</b> (marked)"),l().sub("Woman","Help! He took my bag!",3),k.update=j=>{W.alive&&W.state!=="dead"?k.blips=[{x:W.x,z:W.z,col:"#ff4040"}]:(k.blips=[],d(F,350,"Bag returned"),p.audio.voice&&p.audio.voice("thanks",P.x,P.z),w(!0,!0,"Robber stopped")),(k.t>120||a(W,F.x,F.z)>260)&&w(!1)}}else if(E==="race"){k.name="Street race";let N=f(60,110),P=Mt(N.x),W=Me(P)+yt(P)-2,j=N.z;k.cps=[];let Z=Me(P),ie=j;for(let ce=0;ce<4;ce++)ce%2===0?Z+=xt([-1,1])*100:ie+=xt([-1,1])*100,Z=Ue(Z,-600,600),ie=Ue(ie,-600,600),k.cps.push({x:Z,z:ie});k.idx=0,k.ring=n(k.cps[0].x,k.cps[0].z,4259839,7),k.rings.push(k.ring),k.limit=70,l().sub("Racer","Hey! Think you can beat my times? Checkpoints. Go!",3);for(let ce=0;ce<2;ce++){let de=p.cars.spawnTrafficAt(Ue(P,0,12),Mt(j),1,0,xt(["sports","muscle"]));de.tr.vt=26+ce*4,de.tr.v=20}k.update=ce=>{let de=k.cps[k.idx];k.blips=[{x:de.x,z:de.z,col:"#40ffff"}],l().objective("Street race: checkpoint "+(k.idx+1)+"/4 \xB7 <b>"+Math.max(0,Math.ceil(k.limit-k.t))+"s</b>"),k.ring.position.set(de.x,30,de.z),a(F,de.x,de.z)<10&&c()?(k.idx++,p.audio.coin&&p.audio.coin(),k.idx>=4&&(d(F,1200+Math.floor((k.limit-k.t)*15),"Race won"),w(!0,!0,"Race complete"))):k.t>k.limit&&w(!1)}}else if(E==="help"){k.name="Stranger needs help";let N=Zs(F.x,F.z,25,45)||{x:F.x+25,z:F.z},P=p.peds.spawnCivAt(N.x,N.z);P.state="idle",P.t=999,P.fixed=!0,k.vic=P;let W=f(160,300);k.dest=W,k.rings.push(n(N.x,N.z,7381247,2)),k.stage=0,l().objective("A stranger is waving. Drive up in a car and stop next to them."),l().sub("Stranger","Hey! Please, I'm late for an interview!",3),k.update=j=>{k.stage===0?(k.blips=[{x:P.x,z:P.z,col:"#70a0ff"}],P.state="idle",P.t=999,c()&&a(P,F.x,F.z)<7&&Math.abs(F.vehicle.fwd)<3?(k.stage=1,k.t=0,P.despawn(),k.rings[0].position.set(W.x,30,W.z),k.limit=95,l().sub("Stranger","Thanks! Take me to the marker, quick!",3),p.waypoint={x:W.x,z:W.z}):k.t>90&&w(!1)):(k.blips=[{x:W.x,z:W.z,col:"#70a0ff"}],l().objective("Drop the stranger at the marker \xB7 <b>"+Math.max(0,Math.ceil(k.limit-k.t))+"s</b>"),a(F,W.x,W.z)<9&&c()?(d(F,500+Math.floor(Math.max(0,k.limit-k.t)*8),"Tip"),p.waypoint=null,w(!0,!0,"Delivered")):(k.t>k.limit||!c()&&k.t>5)&&(p.waypoint=null,w(!1)))}}e.ev=k};e.blips=()=>e.ev?e.ev.blips:[],e.forceEvent=E=>{e.ev&&w(!1,!0),_(E)};let S=[[6,3,0],[9,6,Math.PI],[3,9,0],[6,9,Math.PI],[7,2,0],[2,3,Math.PI],[8,6,0],[4,6,Math.PI]],I=[];for(let E of S){let F=Me(E[0]),k=Me(E[1])+(E[2]?-30:30),N=Me(E[1])+(E[2]?-34:34)*1;ef(i,F,k,E[2],16,9,3.6),I.push({x:F,z:k})}let R=0,L=0;p.onStunt=(E,F,k,N)=>{let P=Math.floor(F*4+Math.floor(k)*250+E*30);R++,L=9;let W=Math.min(R,5),j=P*W;p.progress.stunts++,d(r(),j,"STUNT JUMP  "+Math.round(F)+"m"+(k>=1?" \xB7 "+Math.floor(k)+" flip":"")+(W>1?" \xB7 x"+W:"")),l().banner("STUNT JUMP",Math.round(F)+" m \xB7 "+Math.floor(E*10)/10+"s air"+(W>1?" \xB7 COMBO x"+W:""),2.2,"stunt"),p.slowmoPulse(.5,.35)};let V=[];{let E=7,F=()=>(E=E*16807%2147483647,E/2147483647);for(let k=0;k<24;k++){let N=Math.floor(F()*12),P=Math.floor(F()*12);V.push({x:Me(N)+50+F()*0,z:Me(P)+(F()<.5?yt(P)+2:-yt(P)-2)})}}p.packagesTotal=V.length;let J=new Un(new Hr(.5),new pt({color:4259792}),V.length);i.add(J);let z=new ft,G=new Sn,D=new q,B=new q,U={gun:()=>p.ui.shop("Bullseye Arms",'"Buy something or get out." Prices per weapon / ammo.',()=>{let E=r(),F=[];for(let k of["pistol","smg","shotgun","rifle","sniper","grenade"]){let N=zt[k];if(!N)continue;let P=E.weapons[k];P?F.push({label:N.icon+" Ammo: "+N.name,price:N.ammoPrice||50,disabled:E.cash<(N.ammoPrice||50),action:()=>{E.cash-=N.ammoPrice||50,P.res+=(N.mag||1)*3,p.audio.cash()}}):F.push({label:N.icon+" "+N.name,price:N.price,disabled:E.cash<N.price,action:()=>{E.cash-=N.price,E.weapons[k]={mag:N.mag||1,res:(N.mag||1)*4},p.audio.cash()}})}return F.push({label:"\u{1F6E1} Body armor",price:400,disabled:E.cash<400||E.armor>=100,action:()=>{E.cash-=400,E.armor=100,p.audio.cash()}}),F}),store:()=>p.ui.shop("QuickMart","Snacks, first aid, spray cans.",()=>{let E=r();return[{label:"\u{1F354} Burger (+30 HP)",price:12,disabled:E.cash<12||E.hp>=100,action:()=>{E.cash-=12,E.hp=Math.min(100,E.hp+30),p.audio.cash()}},{label:"\u{1F48A} Medkit (full HP)",price:80,disabled:E.cash<80||E.hp>=100,action:()=>{E.cash-=80,E.hp=100,p.audio.cash()}},{label:"\u{1F964} Energy drink (stamina)",price:6,action:()=>{E.cash-=6,E.stamina=100,p.audio.cash()}}]}),clothes:()=>p.ui.shop("Threadz","Change your shirt colour.",()=>{let E=r();return["Default","Red","Blue","Yellow","Teal","White","Black","Pink"].map((F,k)=>({label:"\u{1F455} "+F,price:k?40:0,disabled:E.cash<(k?40:0),action:()=>{E.cash-=k?40:0,p.applyOutfit(E,k),p.audio.cash()}}))}),garage:()=>p.ui.shop("Modshop Garage","Paint and upgrade your current car. Garage car is saved.",()=>{let E=r(),F=E.vehicle;if(!F)return[{label:"Drive a car in first",action:()=>!1,disabled:!0}];let N=[["Candy red",12589080],["Ocean blue",1597640],["Sunburst",15773728],["Midnight",1052696],["Pearl white",15790320],["Lime",5820464],["Hot pink",16732064],["Teal",2142368]].map(P=>({label:"\u{1F3A8} "+P[0],price:150,disabled:E.cash<150,action:()=>{E.cash-=150,F.setColor(P[1]),p.audio.cash()}}));return N.push({label:"\u2699 Engine upgrade Lv"+(F.upg.engine||0),price:600*(1+(F.upg.engine||0)),disabled:(F.upg.engine||0)>=3||E.cash<600*(1+(F.upg.engine||0)),action:()=>{E.cash-=600*(1+(F.upg.engine||0)),F.upg.engine=(F.upg.engine||0)+1,p.audio.cash()}}),N.push({label:"\u{1F6E1} Armor upgrade Lv"+(F.upg.armor||0),price:500*(1+(F.upg.armor||0)),disabled:(F.upg.armor||0)>=3||E.cash<500*(1+(F.upg.armor||0)),action:()=>{E.cash-=500*(1+(F.upg.armor||0)),F.upg.armor=(F.upg.armor||0)+1,F.hp=F.T.hp,p.audio.cash()}}),N.push({label:"\u{1F4BE} Save as my garage car",price:0,action:()=>(p.progress.garageCar={type:F.type,color:F.color,upg:{...F.upg}},p.ui.toast("Garage car saved"),!0)}),N}),spray:()=>p.ui.shop("Spray & Go","Fresh paint. Cops lose your car.",()=>{let E=r(),F=E.vehicle,k=250*Math.max(1,p.wanted.stars);return[{label:"\u{1F3A8} Respray and clear wanted level",price:k,disabled:!F||E.cash<k||p.wanted.stars===0||p.wanted.seen,action:()=>{E.cash-=k,p.wanted.clear(),F.setColor(xt(F.T.cols)),p.audio.cash(),p.ui.toast("Wanted level cleared")}}]}),apartment:()=>p.ui.shop("Safehouse","Rest to restore health and skip the night. Save your game.",()=>{let E=r();return[{label:"\u{1F4BE} Save game",price:0,action:()=>{p.save(),p.ui.toast("Saved")}},{label:"\u{1F6CF} Sleep until morning",price:0,action:()=>{p.sky.hour=7.5,E.hp=100,p.ui.toast("Good morning"),p.save()}},{label:"\u{1F501} Skip to evening",price:0,action:()=>{p.sky.hour=18}}]})};e.onInteract=E=>{if(!(E!==r()||E.vehicle)){for(let F of p.world.markers)if(a(E,F.x,F.z)<6){let k=F.poi.id;if(U[k]){U[k]();return}if(k==="race"){!e.ev&&!p.mission?_("race"):p.ui.toast("Busy right now");return}if(k==="hospital"||k==="police"||k==="bank"||k==="gas"){p.ui.toast(F.poi.name);return}}for(let F of u)if(m(F)&&!p.mission&&a(E,F.x,F.z)<4.5){x(F);return}}},p.onInteract=e.onInteract,p.ui.phone=()=>{if(p.menuOpen)return;p.paused=!0;let E=()=>{let Z=[["\u{1F4CD} GPS",F],["\u{1F697} Call my car",k],["\u{1F933} Selfie",N],["\u{1F4C8} Stocks",W],["\u{1F3E0} Properties",j],["\u{1F4DE} Call Vince",P],["\u2716 Close",()=>{p.ui.closeMenu(),p.paused=!1}]];p.ui.panel("phone","\u{1F4F1} CostaOS",Z.map(ie=>p.ui.btn(ie[0],ie[1])),"phone")},F=()=>p.ui.panel("gps","GPS",[...ei.map(Z=>p.ui.btn(Z.icon+" "+Z.name,()=>{let ie=ts(Z);p.waypoint={x:ie.x,z:ie.z},p.ui.toast("Waypoint set: "+Z.name),E()})),p.ui.btn("Clear waypoint",()=>{p.waypoint=null,E()}),p.ui.btn("BACK",E)],"phone"),k=()=>{let Z=p.progress.garageCar;if(!Z){p.ui.toast("Save a car at the garage first");return}let ie=r(),ce=p.cars.spawn(Z.type,ie.x+Math.sin(p.camYaw+Math.PI)*-12,ie.z+Math.cos(p.camYaw+Math.PI)*-12,ie.heading,"parked",Z.color);ce.upg={...ce.upg,...Z.upg},p.ui.toast("Your car is on its way"),p.ui.closeMenu(),p.paused=!1},N=()=>{p.ui.closeMenu(),p.paused=!1,p.ui.flash(),p.audio.shutter&&p.audio.shutter(),r().cash+=10,p.ui.toast("Nice selfie! \u{1F4AF} +$10 (influencer income)")},P=()=>{let Z=u.find(m);p.ui.toast(Z?'Vince: "Meet me at the yellow ring: '+Z.title+'."':`Vince: "That's all the work I got."`,4),E()},W=()=>{let Z=r(),ie=Object.keys(p.stockPrice);p.ui.panel("stocks","\u{1F4C8} Stocks (hero cash: $"+Math.floor(Z.cash)+")",[...ie.map(ce=>{let de=p.progress.stocks[ce]||0,xe=p.ui.btn(ce+"  $"+p.stockPrice[ce].toFixed(1)+"  (own "+de+")",()=>{Z.cash>=p.stockPrice[ce]&&(Z.cash-=p.stockPrice[ce],p.progress.stocks[ce]=de+1,W())}),Ae=p.ui.btn("Sell "+ce,()=>{de>0&&(Z.cash+=p.stockPrice[ce],p.progress.stocks[ce]=de-1,W())}),ne=document.createElement("div");return ne.className="duo",ne.appendChild(xe),ne.appendChild(Ae),ne}),p.ui.btn("BACK",E)],"phone")},j=()=>{let Z=r(),ie=[["gas","Gas Station",15e3,60],["store","QuickMart",9e3,35],["spray","Spray & Go",7e3,25]];p.ui.panel("props","\u{1F3E0} Properties",[...ie.map(ce=>{let de=p.progress.props.includes(ce[0]);return p.ui.btn((de?"\u2714 OWNED ":"")+ce[1]+" \u2014 $"+ce[2]+" \xB7 earns $"+ce[3]+"/min",()=>{!de&&Z.cash>=ce[2]&&(Z.cash-=ce[2],p.progress.props.push(ce[0]),p.audio.cash(),j())})}),p.ui.btn("BACK",E)],"phone")};E()},p.stockPrice={SUNCO:40,HARBR:22,NITRO:75,VERDX:12};let H=0,X=0;return e.update=E=>{let F=r();p.clockT=(p.clockT||0)+E,p.mission&&p.mission.update(E),e.ev?(e.ev.t+=E,e.ev.update(E)):!p.mission&&!p.busy&&(e.cool-=E,e.cool<=0&&p.wanted.stars===0&&!p.menuOpen&&!F.dead&&_(xt(F.vehicle?["chase","race","robbery","help","chase"]:["robbery","help","chase","race"])));let k=null;if(!p.cutscene&&!p.menuOpen&&!F.dead&&!p.busy){if(F.vehicle)p.mission&&p.mission.def.id==="getaway"&&p.mission.stage;else{for(let N of p.world.markers)a(F,N.x,N.z)<6&&(k="F: "+N.poi.name);for(let N of u)m(N)&&!p.mission&&a(F,N.x,N.z)<4.5&&(k='F: Start mission "'+N.title+'"'+(F.id!==N.hero?" (as "+p.heroes.find(P=>P.id===N.hero).name+")":""))}p.prompt2&&(k=p.prompt2)}p.mission&&p.mission.stage>=0&&p.mission.def.id==="bank"&&p.mission.stage===0&&a(F,Rn("bank").x,Rn("bank").z+4)<5&&(k=null),k!==e.lastPrompt&&(e.lastPrompt=k,l().prompt(k));for(let N of u)N.ring.visible&&(N.ring.scale.x=N.ring.scale.z=2.6+Math.sin(p.clockT*3)*.3);for(let N of e.ev?e.ev.rings:[])N.scale.x=N.scale.z=(N.scale.x>0?N.scale.x*0+N.scale.x:5)*1;L>0&&(L-=E,L<=0&&(R=0));for(let N=0;N<V.length;N++){let P=p.progress.packages.includes(N),W=V[N];P?z.makeScale(0,0,0):(a(F,W.x,W.z)<(F.vehicle?3.2:2.2)&&(p.progress.packages.push(N),d(F,100,"Hidden package "+p.progress.packages.length+"/"+V.length),p.audio.coin&&p.audio.coin()),B.set(W.x,1.1+Math.sin(p.clockT*2+N)*.2,W.z),G.setFromAxisAngle(new q(0,1,0),p.clockT*1.5),D.set(1,1,1),z.compose(B,G,D)),J.setMatrixAt(N,z)}if(J.instanceMatrix.needsUpdate=!0,H+=E,H>=60){H=0;let N=0,P={gas:60,store:35,spray:25};for(let W of p.progress.props)N+=P[W]||0;N&&(F.cash+=N,l().toast("Property income +$"+N,2.5))}if(X+=E,X>8){X=0;for(let N in p.stockPrice)p.stockPrice[N]=Math.max(3,p.stockPrice[N]*(1+he(-.06,.065)))}},e.refreshRings(),e.rampPos=I,e.startMission=x,e.pois=Rn,e}var ti={quality:1,vol:.8,musicVol:.6,sens:1,invertY:!1,aimAssist:!0,softLock:!0};try{Object.assign(ti,JSON.parse(localStorage.getItem("cv_set")||"{}"))}catch{}/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)&&localStorage.getItem("cv_set")===null&&(ti.quality=0);var ph=new URLSearchParams(location.search);ph.has("q")&&(ti.quality=+ph.get("q"));p.settings=ti;p.districtFn=Fd;p.clockT=0;p.unlock={rpg:!1};p.applyOutfit=oh;var pf=document.getElementById("c"),ca=new gl({canvas:pf,antialias:!1,powerPreference:"high-performance"});ca.outputColorSpace=Zt;var fn=new yr;p.scene=fn;var is=new $t(65,1,.3,900);fn.add(is);function Al(){let i=ti.quality,e=Math.min(devicePixelRatio||1,i===0?1:i===1?1.25:2);ca.setPixelRatio(i===0?Math.min(e,.85):e),ca.setSize(innerWidth,innerHeight,!1),is.aspect=innerWidth/innerHeight,is.updateProjectionMatrix(),is.far=i===0?500:800,p.sky&&p.sky.setShadow(i>=2,2048),p.audio&&(p.audio.setVol(ti.vol),p.audio.setMusicVol(ti.musicVol)),p.cars&&(p.cars.maxTraffic=i===0?10:i===1?16:24),p.peds&&(p.peds.max=i===0?18:i===1?28:40),fn.fog&&(fn.fog.far=i===0?420:700)}p.applySettings=Al;p.saveSettings=()=>{try{localStorage.setItem("cv_set",JSON.stringify(ti))}catch{}};addEventListener("resize",Al);p.audio=Vd();p.fx=Wd(fn);p.sky=Gd(fn,ca);var Hv=p.world=kd(fn);p.heroes=Zd(fn);var gi=nf(fn);p.combat=sf(fn);p.combat.initBarrels(Hv.barrels);p.peds=cf(fn);var mf=af(fn);of(pf);var Ui=lf(fn,is);p.PS=Ui;p.switchTo=Ui.switchTo;p.setWeapon=Ui.setWeapon;p.ui=uf();var ss=i=>ts(ei.find(e=>e.id===i));p.hospital={x:ss("hospital").x+6,z:ss("hospital").z+3};p.policeSt={x:ss("police").x+6,z:ss("police").z+3};p.alarm=(i,e,t,n)=>{for(let s of p.peds.list){if(!s.alive||s.hostile||s.state==="dead")continue;let r=Math.hypot(s.x-i,s.z-e);if(r<t){if(n==="horn"&&r>8)continue;if(n==="horn"){s.flee(i,e,2);continue}s.flee(i,e,6+Math.random()*4)}}};p.onPedKilled=(i,e)=>{i.kind==="civ"&&Math.random()<.6?p.player.cash+=Math.floor(he(8,45)):i.kind==="gang"&&Math.random()<.7&&(p.player.cash+=Math.floor(he(20,80)))};p.onHeroDead=i=>{i.dead||(i.dead=!0,i.deadT=3.2,i.vehicle&&Ui.exitVehicle(i,!0),i.cash=Math.floor(i.cash*.9),p.combat.heroDead=i===p.player,p.events.onHeroDown(),i===p.player&&(document.getElementById("wasted").className="on",document.getElementById("wasted").innerHTML="<h1>WASTED</h1><p>Hospital fee $"+Math.floor(i.cash*.1)+"</p>",p.wanted.clear(),setTimeout(()=>{document.getElementById("wasted").className="",p.combat.heroDead=!1},3200)))};p.onBusted=()=>{let i=p.player;i.dead||p.bustedT>0||(p.bustedT=3.5,document.getElementById("wasted").className="on busted",document.getElementById("wasted").innerHTML="<h1>BUSTED</h1><p>Weapons confiscated for the night. Fine $200</p>",p.events.onHeroDown(),setTimeout(()=>{i.vehicle&&Ui.exitVehicle(i,!0),i.x=p.policeSt.x,i.z=p.policeSt.z,i.homeX=i.x,i.homeZ=i.z,i.cash=Math.max(0,i.cash-200),p.wanted.clear(),document.getElementById("wasted").className=""},2400))};p.onEnterCar=i=>{let e=i;e.T.police&&p.wanted.stars===0&&p.crime("gta",e.x,e.z,40,e)};p.save=()=>{try{let i={v:1,hero:p.player.idx,hour:p.sky.hour,heroes:p.heroes.map(e=>({x:e.x,z:e.z,hp:e.hp,armor:e.armor,cash:e.cash,weapons:e.weapons,cur:e.cur,outfit:e.outfit,skills:e.skills})),progress:p.progress,unlock:p.unlock,stock:p.stockPrice};localStorage.setItem("cv_save",JSON.stringify(i))}catch{}};p.load=()=>{try{let i=JSON.parse(localStorage.getItem("cv_save"));return i?(i.heroes.forEach((e,t)=>{let n=p.heroes[t];n.vehicle||(n.x=e.x,n.z=e.z),n.hp=Math.max(e.hp,30),n.armor=e.armor,n.cash=e.cash,n.weapons=e.weapons,n.cur=e.cur,n.skills=e.skills||n.skills,n.homeX=n.x,n.homeZ=n.z,e.outfit&&oh(n,e.outfit),n.h.setWeapon(n.cur),n.h.root.position.set(n.x,0,n.z)}),p.progress=Object.assign(p.progress,i.progress),p.unlock.rpg=!!(i.unlock&&i.unlock.rpg),p.sky.hour=i.hour,i.stock&&Object.assign(p.stockPrice,i.stock),i.hero!==p.player.idx&&Ui.switchTo(i.hero),p.events.refreshRings(),!0):!1}catch(i){return console.warn("load failed",i),!1}};setInterval(()=>{p.started&&!p.paused&&!p.menuOpen&&p.save()},6e4);var Gv=df(fn);p.ui.phone=p.ui.phone;var Tl=ss("apartment"),El=ss("gun"),ff=ss("clothes"),mh=(i,e,t,n)=>{i.x=e,i.z=t,i.heading=n,i.homeX=e,i.homeZ=t,i.h.root.position.set(e,0,t),i.h.root.visible=!0};mh(p.heroes[0],Tl.x,Tl.z+6,0);mh(p.heroes[1],El.x+4,El.z+6,1);mh(p.heroes[2],ff.x-3,ff.z+6,-1);p.player=p.heroes[0];p.heroes.forEach(i=>{i.weapons.pistol={mag:12,res:60}});p.heroes[1].weapons.smg={mag:30,res:90};p.heroes[1].cur="smg";p.heroes[1].h.setWeapon("smg");p.progress.packages=[];gi.populateParked(p.settings.quality===0?30:50);gi.populateTraffic(14);mf.initPatrols(2);gi.spawn("sports",Tl.x+10,Tl.z+9,Math.PI/2,"parked",2780120);gi.spawn("compact",El.x+10,El.z+9,Math.PI/2,"parked",13641768);p.sky.hour=17.6;p.paused=!1;p.started=!1;p.timeScale=1;var gf=new Zr;var dh=60,wl=0,fh=0;function xf(){requestAnimationFrame(xf);let i=Math.min(gf.getDelta(),.1);if(wl+=i,fh++,wl>1&&(dh=fh/wl,wl=0,fh=0,p.fps=dh,p.autoQ&&dh<22&&ti.quality>0&&(ti.quality--,Al())),p.started){let t=p.input;t.pause&&(t.pause=!1,p.menuOpen&&p.ui.menuName&&p.ui.menuName!=="start"?(p.ui.menuName==="pause"||p.ui.menuName==="map"||p.ui.menuName==="phone")&&p.ui.resume():p.menuOpen||p.ui.pause()),t.map&&(t.map=!1,p.menuOpen||p.ui.map()),t.phone&&(t.phone=!1,p.menuOpen||p.ui.phone()),t.wheelW&&(t.wheelW=!1,p.ui.weaponWheel()),t.wheelC&&(t.wheelC=!1,p.ui.charWheel())}let e=p.paused||!p.started?0:i*p.timeScale;p.started&&!p.paused&&(p.clockT+=e,p.bustedT>0&&(p.bustedT-=i),Ui.update(e,i),gi.update(e),gi.updateSignals&&gi.updateSignals(),gi.flash&&gi.flash(p.clockT),p.peds.update(e),mf.update(e),p.combat.update(e),p.fx.update(e),Gv.update(e),p.audio.updateEngines&&p.audio.updateEngines(p.cars.list.filter(t=>t.alive&&!t.wreck&&Math.hypot(t.x-p.player.x,t.z-p.player.z)<90).map(t=>({x:t.x,z:t.z,fwd:t.fwd,throttle:t.throttle||0,type:t.type,hp:t.hp,player:t.driver==="player"})),e),p.audio.updateAmbient&&p.audio.updateAmbient(p.sky.w,p.player.speed||0,p.districtNow,p.player.x<-600),p.ui.update(i)),Ui.updateCam(i),p.sky.update(e,is,p.player,p.timeScale),ca.render(fn,is)}p.start=i=>{p.audio.init(),p.ui.closeMenu(),p.started=!0,i&&p.load(),gf.getDelta(),p.ui.toast("Welcome to Costa Verde",3)};var Vv=!!localStorage.getItem("cv_save");Al();matchMedia("(pointer:coarse)").matches&&p.ui.setTouch(!0);p.ui.startMenu(Vv,()=>{localStorage.removeItem("cv_save"),p.start(!1)},()=>p.start(!0));ph.has("auto")&&p.start(!1);document.addEventListener("visibilitychange",()=>{document.hidden&&p.started&&!p.menuOpen&&p.ui.pause()});window.__cv=p;window.addEventListener("error",i=>{window.__err=(window.__err||[]).concat(String(i.message)+" @"+i.filename+":"+i.lineno)});xf();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
