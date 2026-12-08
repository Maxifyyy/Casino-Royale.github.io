(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,M=1022,N=1023,P=1026,F=1027,ee=1028,I=1029,te=1030,L=1031,ne=1033,R=33776,z=33777,re=33778,B=33779,V=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,De=37821,H=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,Pe=2300,Fe=2301,Ie=2302,Le=2303,Re=2400,ze=2401,Be=2402,Ve=3200,He=`srgb`,Ue=`srgb-linear`,We=`linear`,Ge=`srgb`,Ke=7680,qe=35044,Je=2e3;function Ye(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ze(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Qe(){let e=Ze(`canvas`);return e.style.display=`block`,e}var $e={};function et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function nt(...e){e=tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function rt(...e){e=tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function it(...e){let t=e.join(` `);t in $e||($e[t]=!0,nt(...e))}function at(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ot={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},st=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ct=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),lt=Math.PI/180,ut=180/Math.PI;function dt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ct[e&255]+ct[e>>8&255]+ct[e>>16&255]+ct[e>>24&255]+`-`+ct[t&255]+ct[t>>8&255]+`-`+ct[t>>16&15|64]+ct[t>>24&255]+`-`+ct[n&63|128]+ct[n>>8&255]+`-`+ct[n>>16&255]+ct[n>>24&255]+ct[r&255]+ct[r>>8&255]+ct[r>>16&255]+ct[r>>24&255]).toLowerCase()}function ft(e,t,n){return Math.max(t,Math.min(n,e))}function pt(e,t){return(e%t+t)%t}function mt(e,t,n){return(1-n)*e+n*t}function ht(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function gt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _t(e,t){if(t.constructor===Float32Array)return e;let n=gt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vt(e,t){if(t.constructor===Float32Array)return e;let n=gt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}o=Symbol.iterator;var U=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=U,e.prototype.isVector2=!0;var yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:nt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var W=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bt.copy(this).projectOnVector(e),this.sub(bt)}reflect(e){return this.sub(bt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=W,t.prototype.isVector3=!0;var bt=new W,xt=new yt,St=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return it(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ct.makeScale(e,t)),this}rotate(e){return it(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ct.makeRotation(-e)),this}translate(e,t){return it(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ct.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=St,n.prototype.isMatrix3=!0;var Ct=new St,wt=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tt=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Et(){let e={enabled:!0,workingColorSpace:Ue,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ot(e.r),e.g=Ot(e.g),e.b=Ot(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=kt(e.r),e.g=kt(e.g),e.b=kt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?We:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ue]:{primaries:t,whitePoint:r,transfer:We,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:r,transfer:Ge,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),e}var Dt=Et();function Ot(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function kt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var At,jt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{At===void 0&&(At=Ze(`canvas`)),At.width=e.width,At.height=e.height;let t=At.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=At}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ze(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ot(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ot(t[e]/255)*255):t[e]=Ot(t[e]);return{data:t,width:e.width,height:e.height}}return nt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Mt=0,Nt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mt++}),this.uuid=dt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Pt(r[t].image)):e.push(Pt(r[t]))}else e=Pt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Pt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?jt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(nt(`Texture: Unable to serialize Texture.`),{})}var Ft=0,It=new W,Lt=class e extends st{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=N,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ft++}),this.uuid=dt(),this.name=``,this.source=new Nt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(It).x}get height(){return this.source.getSize(It).y}get depth(){return this.source.getSize(It).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null,Lt.DEFAULT_MAPPING=300,Lt.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var Rt=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=Rt,r.prototype.isVector4=!0;var zt=class extends st{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Lt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Nt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Bt=class extends zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vt=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ht=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ut=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Wt.setFromMatrixColumn(e,0).length(),i=1/Wt.setFromMatrixColumn(e,1).length(),a=1/Wt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kt,e,qt)}lookAt(e,t,n){let r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Jt.crossVectors(n,Xt),Jt.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Jt.crossVectors(n,Xt)),Jt.normalize(),Yt.crossVectors(Xt,Jt),r[0]=Jt.x,r[4]=Yt.x,r[8]=Xt.x,r[1]=Jt.y,r[5]=Yt.y,r[9]=Xt.y,r[2]=Jt.z,r[6]=Yt.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Wt.set(r[0],r[1],r[2]).length(),o=Wt.set(r[4],r[5],r[6]).length(),s=Wt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Gt.copy(this);let c=1/a,l=1/o,u=1/s;return Gt.elements[0]*=c,Gt.elements[1]*=c,Gt.elements[2]*=c,Gt.elements[4]*=l,Gt.elements[5]*=l,Gt.elements[6]*=l,Gt.elements[8]*=u,Gt.elements[9]*=u,Gt.elements[10]*=u,t.setFromRotationMatrix(Gt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=Ut,i.prototype.isMatrix4=!0;var Wt=new W,Gt=new Ut,Kt=new W(0,0,0),qt=new W(1,1,1),Jt=new W,Yt=new W,Xt=new W,Zt=new Ut,Qt=new yt,$t=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ft(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:nt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qt.setFromEuler(this),this.setFromQuaternion(Qt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER=`XYZ`;var en=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tn=0,nn=new W,rn=new yt,an=new Ut,on=new W,sn=new W,cn=new W,ln=new yt,un=new W(1,0,0),dn=new W(0,1,0),fn=new W(0,0,1),pn={type:`added`},mn={type:`removed`},hn={type:`childadded`,child:null},gn={type:`childremoved`,child:null},_n=class e extends st{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tn++}),this.uuid=dt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new $t,r=new yt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new St}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new en,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.multiply(rn),this}rotateOnWorldAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.premultiply(rn),this}rotateX(e){return this.rotateOnAxis(un,e)}rotateY(e){return this.rotateOnAxis(dn,e)}rotateZ(e){return this.rotateOnAxis(fn,e)}translateOnAxis(e,t){return nn.copy(e).applyQuaternion(this.quaternion),this.position.add(nn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(un,e)}translateY(e){return this.translateOnAxis(dn,e)}translateZ(e){return this.translateOnAxis(fn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?on.copy(e):on.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(sn,on,this.up):an.lookAt(on,sn,this.up),this.quaternion.setFromRotationMatrix(an),r&&(an.extractRotation(r.matrixWorld),rn.setFromRotationMatrix(an),this.quaternion.premultiply(rn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(rt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null):rt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mn),gn.child=e,this.dispatchEvent(gn),gn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,e,cn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};_n.DEFAULT_UP=new W(0,1,0),_n.DEFAULT_MATRIX_AUTO_UPDATE=!0,_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var G=class extends _n{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vn={type:`move`},yn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new G,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new G,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new G,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new G;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xn={h:0,s:0,l:0},Sn={h:0,s:0,l:0};function Cn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var wn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=He){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=pt(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Cn(i,r,e+1/3),this.g=Cn(i,r,e),this.b=Cn(i,r,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=He){function n(t){t!==void 0&&parseFloat(t)<1&&nt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:nt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);nt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=He){let n=bn[e.toLowerCase()];return n===void 0?nt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ot(e.r),this.g=Ot(e.g),this.b=Ot(e.b),this}copyLinearToSRGB(e){return this.r=kt(e.r),this.g=kt(e.g),this.b=kt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=He){return Dt.workingToColorSpace(Tn.copy(this),e),Math.round(ft(Tn.r*255,0,255))*65536+Math.round(ft(Tn.g*255,0,255))*256+Math.round(ft(Tn.b*255,0,255))}getHexString(e=He){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,r=Tn.g,i=Tn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=He){Dt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,r=Tn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(Sn);let n=mt(xn.h,Sn.h,t),r=mt(xn.s,Sn.s,t),i=mt(xn.l,Sn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new wn;wn.NAMES=bn;var En=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new wn(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Dn=class extends _n{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new W,kn=new W,An=new W,jn=new W,Mn=new W,Nn=new W,Pn=new W,Fn=new W,In=new W,Ln=new W,Rn=new Rt,zn=new Rt,Bn=new Rt,Vn=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),On.subVectors(e,t),r.cross(On);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){On.subVectors(r,t),kn.subVectors(n,t),An.subVectors(e,t);let a=On.dot(On),o=On.dot(kn),s=On.dot(An),c=kn.dot(kn),l=kn.dot(An),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,jn)!==null&&jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,jn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,jn.x),s.addScaledVector(a,jn.y),s.addScaledVector(o,jn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Rn.setScalar(0),zn.setScalar(0),Bn.setScalar(0),Rn.fromBufferAttribute(e,t),zn.fromBufferAttribute(e,n),Bn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Rn,i.x),a.addScaledVector(zn,i.y),a.addScaledVector(Bn,i.z),a}static isFrontFacing(e,t,n,r){return On.subVectors(n,t),kn.subVectors(e,t),On.cross(kn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),On.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Mn.subVectors(r,n),Nn.subVectors(i,n),Fn.subVectors(e,n);let s=Mn.dot(Fn),c=Nn.dot(Fn);if(s<=0&&c<=0)return t.copy(n);In.subVectors(e,r);let l=Mn.dot(In),u=Nn.dot(In);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Mn,a);Ln.subVectors(e,i);let f=Mn.dot(Ln),p=Nn.dot(Ln);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Nn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Pn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Pn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Mn,a).addScaledVector(Nn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Wn):Wn.fromBufferAttribute(r,t),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Gn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Gn.copy(e.boundingBox)),Gn.applyMatrix4(e.matrixWorld),this.union(Gn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qn),$n.subVectors(this.max,Qn),Kn.subVectors(e.a,Qn),qn.subVectors(e.b,Qn),Jn.subVectors(e.c,Qn),Yn.subVectors(qn,Kn),Xn.subVectors(Jn,qn),Zn.subVectors(Kn,Jn);let t=[0,-Yn.z,Yn.y,0,-Xn.z,Xn.y,0,-Zn.z,Zn.y,Yn.z,0,-Yn.x,Xn.z,0,-Xn.x,Zn.z,0,-Zn.x,-Yn.y,Yn.x,0,-Xn.y,Xn.x,0,-Zn.y,Zn.x,0];return!nr(t,Kn,qn,Jn,$n)||(t=[1,0,0,0,1,0,0,0,1],!nr(t,Kn,qn,Jn,$n))?!1:(er.crossVectors(Yn,Xn),t=[er.x,er.y,er.z],nr(t,Kn,qn,Jn,$n))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new W,new W,new W,new W,new W,new W,new W,new W],Wn=new W,Gn=new Hn,Kn=new W,qn=new W,Jn=new W,Yn=new W,Xn=new W,Zn=new W,Qn=new W,$n=new W,er=new W,tr=new W;function nr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){tr.fromArray(e,a);let o=i.x*Math.abs(tr.x)+i.y*Math.abs(tr.y)+i.z*Math.abs(tr.z),s=t.dot(tr),c=n.dot(tr),l=r.dot(tr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rr=new W,ir=new U,ar=0,or=class extends st{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ar++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=qe,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:gt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix4(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyNormalMatrix(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.transformDirection(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_t(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vt(e,this.array):Math.round(e*t)}},sr=class extends or{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cr=class extends or{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lr=class extends or{constructor(e,t,n){super(new Float32Array(e),t,n)}},ur=new Hn,dr=new W,fr=new W,pr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ur.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(fr)),this.expandByPoint(dr.copy(e.center).sub(fr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mr=0,hr=new Ut,gr=new _n,_r=new W,vr=new Hn,yr=new Hn,br=new W,xr=class e extends st{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=dt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ye(e)?cr:sr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new St().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hr.makeRotationFromQuaternion(e),this.applyMatrix4(hr),this}rotateX(e){return hr.makeRotationX(e),this.applyMatrix4(hr),this}rotateY(e){return hr.makeRotationY(e),this.applyMatrix4(hr),this}rotateZ(e){return hr.makeRotationZ(e),this.applyMatrix4(hr),this}translate(e,t,n){return hr.makeTranslation(e,t,n),this.applyMatrix4(hr),this}scale(e,t,n){return hr.makeScale(e,t,n),this.applyMatrix4(hr),this}lookAt(e){return gr.lookAt(e),gr.updateMatrix(),this.applyMatrix4(gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&nt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vr.setFromBufferAttribute(n),this.morphTargetsRelative?(br.addVectors(this.boundingBox.min,vr.min),this.boundingBox.expandByPoint(br),br.addVectors(this.boundingBox.max,vr.max),this.boundingBox.expandByPoint(br)):(this.boundingBox.expandByPoint(vr.min),this.boundingBox.expandByPoint(vr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(vr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yr.setFromBufferAttribute(n),this.morphTargetsRelative?(br.addVectors(vr.min,yr.min),vr.expandByPoint(br),br.addVectors(vr.max,yr.max),vr.expandByPoint(br)):(vr.expandByPoint(yr.min),vr.expandByPoint(yr.max))}vr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)br.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(br));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)br.fromBufferAttribute(a,t),o&&(_r.fromBufferAttribute(e,t),br.add(_r)),r=Math.max(r,n.distanceToSquared(br))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new or(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new or(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)br.fromBufferAttribute(e,t),br.normalize(),e.setXYZ(t,br.x,br.y,br.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new or(a,r,i)}if(this.index===null)return nt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=qe,this.updateRanges=[],this.version=0,this.uuid=dt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var wr=new W,Tr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix4(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyNormalMatrix(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.transformDirection(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){et(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new or(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){et(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_t(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vt(e,this.data.array):Math.round(e*t)}},Er=new W,Dr=new W,Or=new St,kr=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Er.subVectors(n,t).cross(Dr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Er),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Or.getNormalMatrix(e),r=this.coplanarPoint(Er).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ar=0,jr=class extends st{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ar++}),this.uuid=dt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ke,this.stencilZFail=Ke,this.stencilZPass=Ke,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new wn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new kr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Mr=class extends jr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new wn(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nr,Pr=new W,Fr=new W,Ir=new W,Lr=new U,Rr=new U,zr=new Ut,Br=new W,Vr=new W,Hr=new W,Ur=new U,Wr=new U,Gr=new U,Kr=class extends _n{constructor(e=new Mr){if(super(),this.isSprite=!0,this.type=`Sprite`,Nr===void 0){Nr=new xr;let e=new Sr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute(`position`,new Tr(e,3,0,!1)),Nr.setAttribute(`uv`,new Tr(e,2,3,!1))}this.geometry=Nr,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Fr.setFromMatrixScale(this.matrixWorld),zr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Ir.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;qr(Br.set(-.5,-.5,0),Ir,a,Fr,r,i),qr(Vr.set(.5,-.5,0),Ir,a,Fr,r,i),qr(Hr.set(.5,.5,0),Ir,a,Fr,r,i),Ur.set(0,0),Wr.set(1,0),Gr.set(1,1);let o=e.ray.intersectTriangle(Br,Vr,Hr,!1,Pr);if(o===null&&(qr(Vr.set(-.5,.5,0),Ir,a,Fr,r,i),Wr.set(0,1),o=e.ray.intersectTriangle(Br,Hr,Vr,!1,Pr),o===null))return;let s=e.ray.origin.distanceTo(Pr);s<e.near||s>e.far||t.push({distance:s,point:Pr.clone(),uv:Vn.getInterpolation(Pr,Br,Vr,Hr,Ur,Wr,Gr,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function qr(e,t,n,r,i,a){Lr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Rr.copy(Lr):(Rr.x=a*Lr.x-i*Lr.y,Rr.y=i*Lr.x+a*Lr.y),e.copy(t),e.x+=Rr.x,e.y+=Rr.y,e.applyMatrix4(zr)}var Jr=new W,Yr=new W,Xr=new W,Zr=new W,Qr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jr.copy(this.origin).addScaledVector(this.direction,t),Jr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Yr.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),Zr.copy(this.origin).sub(Yr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Xr),o=Zr.dot(this.direction),s=-Zr.dot(Xr),c=Zr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yr).addScaledVector(Xr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Jr.subVectors(e.center,this.origin);let n=Jr.dot(this.direction),r=Jr.dot(Jr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Jr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,te=E-F*D,L=O-P*A,ne=k-F*A,R=j-P*N,z=M-F*N,re=R*ne-z*L,B=I*z-te*R,V=L*te-ne*I;if(r){if(re<0||B<0||V<0)return null}else if((re<0||B<0||V<0)&&(re>0||B>0||V>0))return null;let ie=re+B+V;if(ie===0)return null;let ae=ee*(re*D+B*A+V*N);return(ie>0?ae<0:ae>0)?null:this.at(ae/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$r=class extends jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new wn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ei=new Ut,ti=new Qr,ni=new pr,ri=new W,ii=new W,ai=new W,oi=new W,si=new W,ci=new W,li=new W,ui=new W,K=class extends _n{constructor(e=new xr,t=new $r){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ci.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(si.fromBufferAttribute(s,e),a?ci.addScaledVector(si,r):ci.addScaledVector(si.sub(t),r))}t.add(ci)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ni.copy(n.boundingSphere),ni.applyMatrix4(i),ti.copy(e.ray).recast(e.near),ni.containsPoint(ti.origin)===!1&&(ti.intersectSphere(ni,ri)===null||ti.origin.distanceToSquared(ri)>(e.far-e.near)**2)||(ei.copy(i).invert(),ti.copy(e.ray).applyMatrix4(ei),(n.boundingBox===null||ti.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=fi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=fi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=fi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=fi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function di(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ui.copy(s),ui.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ui);return l<n.near||l>n.far?null:{distance:l,point:ui.clone(),object:e}}function fi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ii),e.getVertexPosition(c,ai),e.getVertexPosition(l,oi);let u=di(e,t,n,r,ii,ai,oi,li);if(u){let e=new W;Vn.getBarycoord(li,ii,ai,oi,e),i&&(u.uv=Vn.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=Vn.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=Vn.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};Vn.getNormal(ii,ai,oi,t.normal),u.face=t,u.barycoord=e}return u}var pi=class extends Lt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mi=class extends or{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hi=new Ut,gi=new Ut,_i=[],vi=new Hn,yi=new Ut,bi=new K,xi=new pr,Si=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,yi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hi),vi.copy(e.boundingBox).applyMatrix4(hi),this.boundingBox.union(vi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hi),xi.copy(e.boundingSphere).applyMatrix4(hi),this.boundingSphere.union(xi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bi.geometry=this.geometry,bi.material=this.material,bi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xi.copy(this.boundingSphere),xi.applyMatrix4(n),e.ray.intersectsSphere(xi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hi),gi.multiplyMatrices(n,hi),bi.matrixWorld=gi,bi.raycast(e,_i);for(let e=0,n=_i.length;e<n;e++){let n=_i[e];n.instanceId=i,n.object=this,t.push(n)}_i.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(r*this.count),r,this.count,ee,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ci=new pr,wi=new U(.5,.5),Ti=new W,Ei=class{constructor(e=new kr,t=new kr,n=new kr,r=new kr,i=new kr,a=new kr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Je,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476+wi.distanceTo(e.center),Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ti.x=r.normal.x>0?e.max.x:e.min.x,Ti.y=r.normal.y>0?e.max.y:e.min.y,Ti.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ti)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Di=new Ut,Oi=class e{constructor(){this.coordinateSystem=Je,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Di.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ei),n[e].setFromProjectionMatrix(Di,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ei),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ki=class extends jr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new wn(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ai=new Ut,ji=new Qr,Mi=new pr,Ni=new W,Pi=class extends _n{constructor(e=new xr,t=new ki){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mi.copy(n.boundingSphere),Mi.applyMatrix4(r),Mi.radius+=i,e.ray.intersectsSphere(Mi)===!1)return;Ai.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Ai);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ni.fromBufferAttribute(l,n),Fi(Ni,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ni.fromBufferAttribute(l,a),Fi(Ni,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Fi(e,t,n,r,i,a,o){let s=ji.distanceSqToPoint(e);if(s<n){let n=new W;ji.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ii=class extends Lt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Li=class extends Lt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ri=class extends Lt{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=P,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zi=class extends Ri{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=P){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bi=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},q=class e extends xr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lr(c,3)),this.setAttribute(`normal`,new lr(l,3)),this.setAttribute(`uv`,new lr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vi=class e extends xr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new lr(o,3)),this.setAttribute(`normal`,new lr(s,3)),this.setAttribute(`uv`,new lr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Hi=class e extends xr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new lr(a,3)),this.setAttribute(`normal`,new lr(o,3)),this.setAttribute(`uv`,new lr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},J=class e extends xr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new lr(u,3)),this.setAttribute(`normal`,new lr(d,3)),this.setAttribute(`uv`,new lr(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ui=class e extends J{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wi=class e extends xr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new lr(i,3)),this.setAttribute(`normal`,new lr(i.slice(),3)),this.setAttribute(`uv`,new lr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Gi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new Ut;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ft(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ft(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ki=class extends Gi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qi=class extends Ki{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ji(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Yi=new W,Xi=new W,Zi=new Ji,Qi=new Ji,$i=new Ji,ea=class extends Gi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Xi.subVectors(r[0],r[1]).add(r[0]),c=Xi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Yi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Yi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Zi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Qi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),$i.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Zi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Qi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),$i.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Zi.calc(s),Qi.calc(s),$i.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ta(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function na(e,t){let n=1-e;return n*n*t}function ra(e,t){return 2*(1-e)*e*t}function ia(e,t){return e*e*t}function aa(e,t,n,r){return na(e,t)+ra(e,n)+ia(e,r)}function oa(e,t){let n=1-e;return n*n*n*t}function sa(e,t){let n=1-e;return 3*n*n*e*t}function ca(e,t){return 3*(1-e)*e*e*t}function la(e,t){return e*e*e*t}function ua(e,t,n,r,i){return oa(e,t)+sa(e,n)+ca(e,r)+la(e,i)}var da=class extends Gi{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,r.x,i.x,a.x,o.x),ua(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Gi{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,r.x,i.x,a.x,o.x),ua(e,r.y,i.y,a.y,o.y),ua(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends Gi{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Gi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Gi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(aa(e,r.x,i.x,a.x),aa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Gi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(aa(e,r.x,i.x,a.x),aa(e,r.y,i.y,a.y),aa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ta(o,s.x,c.x,l.x,u.x),ta(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},va=Object.freeze({__proto__:null,ArcCurve:qi,CatmullRomCurve3:ea,CubicBezierCurve:da,CubicBezierCurve3:fa,EllipseCurve:Ki,LineCurve:pa,LineCurve3:ma,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ga,SplineCurve:_a}),ya=class extends Gi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new va[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new va[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ba=class extends ya{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pa(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ha(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new da(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _a([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ki(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xa=class extends ba{constructor(e){super(e),this.uuid=dt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ba().fromJSON(n))}return this}};function Sa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ca(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Aa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ta(a,o,n,s,c,l,0),o}function Ca(e,t,n,r,i){let a;if(i===eo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Za(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Za(i/r|0,e[i],e[i+1],a);return a&&Ua(a,a.next)&&(Qa(a),a=a.next),a}function wa(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(Ua(n,n.next)||Ha(n.prev,n,n.next)===0)){if(Qa(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ta(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Fa(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Da(e,r,i,a):Ea(e))t.push(c.i,e.i,l.i),Qa(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Oa(wa(e),t),Ta(e,t,n,r,i,a,2)):o===2&&ka(e,t,n,r,i,a):Ta(wa(e),t,n,r,i,a,1);break}}}function Ea(e){let t=e.prev,n=e,r=e.next;if(Ha(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ba(i,s,a,c,o,l,m.x,m.y)&&Ha(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Da(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ha(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=La(p,m,t,n,r),v=La(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ba(s,u,c,d,l,f,y.x,y.y)&&Ha(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ba(s,u,c,d,l,f,b.x,b.y)&&Ha(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ba(s,u,c,d,l,f,y.x,y.y)&&Ha(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ba(s,u,c,d,l,f,b.x,b.y)&&Ha(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Oa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ua(r,i)&&Wa(r,n,n.next,i)&&Ja(r,i)&&Ja(i,r)&&(t.push(r.i,n.i,i.i),Qa(n),Qa(n.next),n=e=i),n=n.next}while(n!==e);return wa(n)}function ka(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Va(o,e)){let s=Xa(o,e);o=wa(o,o.next),s=wa(s,s.next),Ta(o,t,n,r,i,a,0),Ta(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Aa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ca(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ra(o))}i.sort(ja);for(let e=0;e<i.length;e++)n=Ma(i[e],n);return n}function ja(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ma(e,t){let n=Na(e,t);if(!n)return t;let r=Xa(n,e);return wa(r,r.next),wa(n,n.next)}function Na(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ua(e,n))return n;do{if(Ua(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&za(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ja(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Pa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Pa(e,t){return Ha(e.prev,e,t.prev)<0&&Ha(t.next,e,e.next)<0}function Fa(e,t,n,r){let i=e;do i.z===0&&(i.z=La(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ia(i)}function Ia(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function La(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ra(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function za(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ba(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&za(e,t,n,r,i,a,o,s)}function Va(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!qa(e,t)&&(Ja(e,t)&&Ja(t,e)&&Ya(e,t)&&(Ha(e.prev,e,t.prev)||Ha(e,t.prev,t))||Ua(e,t)&&Ha(e.prev,e,e.next)>0&&Ha(t.prev,t,t.next)>0)}function Ha(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ua(e,t){return e.x===t.x&&e.y===t.y}function Wa(e,t,n,r){let i=Ka(Ha(e,t,n)),a=Ka(Ha(e,t,r)),o=Ka(Ha(n,r,e)),s=Ka(Ha(n,r,t));return!!(i!==a&&o!==s||i===0&&Ga(e,n,t)||a===0&&Ga(e,r,t)||o===0&&Ga(n,e,r)||s===0&&Ga(n,t,r))}function Ga(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ka(e){return e>0?1:e<0?-1:0}function qa(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Wa(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ja(e,t){return Ha(e.prev,e,e.next)<0?Ha(e,t,e.next)>=0&&Ha(e,e.prev,t)>=0:Ha(e,t,e.prev)<0||Ha(e,e.next,t)<0}function Ya(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Xa(e,t){let n=$a(e.i,e.x,e.y),r=$a(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Za(e,t,n,r){let i=$a(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Qa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function $a(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function eo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var to=class{static triangulate(e,t,n=2){return Sa(e,t,n)}},no=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ro(e),io(n,e);let a=e.length;t.forEach(ro);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,io(n,t[e]);let o=to.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ro(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function io(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ao=class e extends xr{constructor(e=new xa([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new lr(r,3)),this.setAttribute(`uv`,new lr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?oo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!no.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];no.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||rt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=no.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);R(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);R(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=no.triangulateShape(e,t)}let ee=F.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),R(x.x,x.y,x.z)):R(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),R(x.x,x.y,x.z)):R(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);R(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?R(i.x,i.y+g[s-1].y,g[s-1].x+n):R(i.x,i.y,c+n)}}}te(),L();function te(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];z(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];z(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];z(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];z(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function L(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function R(e,t,n){a.push(e),a.push(t),a.push(n)}function z(e,t,i){B(e),B(t),B(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);V(o[0]),V(o[1]),V(o[2])}function re(e,t,i,a){B(e),B(t),B(a),B(t),B(i),B(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);V(s[0]),V(s[1]),V(s[3]),V(s[1]),V(s[2]),V(s[3])}function B(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function V(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return so(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new va[i.type]().fromJSON(i)),new e(r,t.options)}},oo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function so(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var co=class e extends xr{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new lr(a,3)),this.setAttribute(`uv`,new lr(o,2)),this.setAttribute(`normal`,new lr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},lo=class e extends Wi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uo=class e extends xr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lr(p,3)),this.setAttribute(`normal`,new lr(m,3)),this.setAttribute(`uv`,new lr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fo=class e extends xr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new lr(s,3)),this.setAttribute(`normal`,new lr(c,3)),this.setAttribute(`uv`,new lr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},po=class e extends xr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new lr(p,3)),this.setAttribute(`normal`,new lr(m,3)),this.setAttribute(`uv`,new lr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mo=class e extends xr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new lr(c,3)),this.setAttribute(`normal`,new lr(l,3)),this.setAttribute(`uv`,new lr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ho=class e extends xr{constructor(e=new ga(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new lr(u,3)),this.setAttribute(`normal`,new lr(d,3)),this.setAttribute(`uv`,new lr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new va[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function go(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vo(i))i.isRenderTargetTexture?(nt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _o(e){let t={};for(let n=0;n<e.length;n++){let r=go(e[n]);for(let e in r)t[e]=r[e]}return t}function vo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function bo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Dt.workingColorSpace}var xo={clone:go,merge:_o},So=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Co=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wo=class extends jr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=So,this.fragmentShader=Co,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=yo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new wn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Rt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new St().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},To=class extends wo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Y=class extends jr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new wn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eo=class extends Y{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return it(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){it(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Do=class extends jr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new wn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oo=class extends jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ve,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ao(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function jo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Mo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},No=class extends Mo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Re,endingEnd:Re}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ze:i=e,o=2*t-n;break;case Be:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ze:a=e,s=2*n-t;break;case Be:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Po=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Fo=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Io=class extends Mo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=zo(n,t,g,y,r);i[p]=Lo(x,o,_,b,m)}return i}};function Lo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ro(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function zo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Lo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ro(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Bo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),jo(e.settings)&&(n.settings={inTangents:Ao(e.settings.inTangents,Array),outTangents:Ao(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Io(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pe:t=this.InterpolantFactoryMethodDiscrete;break;case Fe:t=this.InterpolantFactoryMethodLinear;break;case Ie:t=this.InterpolantFactoryMethodSmooth;break;case Le:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return nt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pe;case this.InterpolantFactoryMethodLinear:return Fe;case this.InterpolantFactoryMethodSmooth:return Ie;case this.InterpolantFactoryMethodBezier:return Le}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;jo(this.settings)&&(Vo(this.settings.inTangents,e),Vo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;jo(this.settings)&&(Ho(this.settings.inTangents,e),Ho(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(rt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){rt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){rt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Xe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){rt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ie,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,jo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Vo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ho(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Bo.prototype.ValueTypeName=``,Bo.prototype.TimeBufferType=Float32Array,Bo.prototype.ValueBufferType=Float32Array,Bo.prototype.DefaultInterpolation=Fe;var Uo=class extends Bo{constructor(e,t,n){super(e,t,n)}};Uo.prototype.ValueTypeName=`bool`,Uo.prototype.ValueBufferType=Array,Uo.prototype.DefaultInterpolation=Pe,Uo.prototype.InterpolantFactoryMethodLinear=void 0,Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}};Wo.prototype.ValueTypeName=`color`;var Go=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName=`number`;var Ko=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yt.slerpFlat(i,0,a,c-o,a,c,s);return i}},qo=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName=`quaternion`,qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Bo{constructor(e,t,n){super(e,t,n)}};Jo.prototype.ValueTypeName=`string`,Jo.prototype.ValueBufferType=Array,Jo.prototype.DefaultInterpolation=Pe,Jo.prototype.InterpolantFactoryMethodLinear=void 0,Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName=`vector`;var Xo=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new wn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zo=class extends Xo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qo=new Ut,$o=new W,es=new W,ts=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$o.setFromMatrixPosition(e.matrixWorld),t.position.copy($o),es.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(es),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ns=new W,rs=new yt,is=new W,as=class extends _n{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ns,rs,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ns,rs,is.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ns,rs,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ns,rs,is.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new W,ss=new U,cs=new U,ls=class extends as{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ut*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ut*2*Math.atan(Math.tan(lt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,ss,cs),t.subVectors(cs,ss)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},us=class extends ts{constructor(){super(new ls(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ut*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ds=class extends Xo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new us}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fs=class extends ts{constructor(){super(new ls(90,1,.5,500)),this.isPointLightShadow=!0}},ps=class extends Xo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new fs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ms=class extends as{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hs=-90,gs=1,_s=class extends _n{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ls(hs,gs,e,t);r.layers=this.layers,this.add(r);let i=new ls(hs,gs,e,t);i.layers=this.layers,this.add(i);let a=new ls(hs,gs,e,t);a.layers=this.layers,this.add(a);let o=new ls(hs,gs,e,t);o.layers=this.layers,this.add(o);let s=new ls(hs,gs,e,t);s.layers=this.layers,this.add(s);let c=new ls(hs,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vs=class extends ls{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ys=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bs.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function bs(){this._document.hidden===!1&&this.reset()}var xs=`\\[\\]\\.:\\/`,Ss=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cs=`[^\\[\\]\\.:\\/]`,ws=`[^`+xs.replace(`\\.`,``)+`]`,Ts=`((?:WC+[\\/:])*)`.replace(`WC`,Cs),Es=`(WCOD+)?`.replace(`WCOD`,ws),Ds=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cs),Os=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cs),ks=RegExp(`^`+Ts+Es+Ds+Os+`$`),As=[`material`,`materials`,`bones`,`map`],js=class{constructor(e,t,n){let r=n||Ms.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ms=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ss,``)}static parseTrackName(e){let t=ks.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);As.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){nt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){rt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){rt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){rt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){rt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){rt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){rt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){rt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){rt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){rt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){rt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ms.Composite=js,Ms.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ms.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ms.prototype.GetterByBindingType=[Ms.prototype._getValue_direct,Ms.prototype._getValue_array,Ms.prototype._getValue_arrayElement,Ms.prototype._getValue_toArray],Ms.prototype.SetterByBindingTypeAndVersioning=[[Ms.prototype._setValue_direct,Ms.prototype._setValue_direct_setNeedsUpdate,Ms.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ms.prototype._setValue_array,Ms.prototype._setValue_array_setNeedsUpdate,Ms.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ms.prototype._setValue_arrayElement,Ms.prototype._setValue_arrayElement_setNeedsUpdate,Ms.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ms.prototype._setValue_fromArray,Ms.prototype._setValue_fromArray_setNeedsUpdate,Ms.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ns=new Ut,Ps=class{constructor(e,t,n=0,r=1/0){this.ray=new Qr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new en,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ns.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ns),this}intersectObject(e,t=!0,n=[]){return Is(e,this,n,t),n.sort(Fs),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Is(e[r],this,n,t);return n.sort(Fs),n}};function Fs(e,t){return e.distance-t.distance}function Is(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Is(r[e],t,n,!0)}}a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function Ls(e,t,n,r){let i=Rs(r);switch(n){case j:return e*t;case ee:case I:return e*t/i.components*i.byteLength;case te:case L:return e*t*2/i.components*i.byteLength;case M:return e*t*3/i.components*i.byteLength;case N:case ne:return e*t*4/i.components*i.byteLength;case R:case z:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case B:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case V:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case De:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case H:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Rs(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?nt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function zs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Bs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Vs={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},X={common:{diffuse:{value:new wn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new wn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new wn(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Hs={basic:{uniforms:_o([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Vs.meshbasic_vert,fragmentShader:Vs.meshbasic_frag},lambert:{uniforms:_o([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new wn(0)},envMapIntensity:{value:1}}]),vertexShader:Vs.meshlambert_vert,fragmentShader:Vs.meshlambert_frag},phong:{uniforms:_o([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new wn(0)},specular:{value:new wn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vs.meshphong_vert,fragmentShader:Vs.meshphong_frag},standard:{uniforms:_o([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new wn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vs.meshphysical_vert,fragmentShader:Vs.meshphysical_frag},toon:{uniforms:_o([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new wn(0)}}]),vertexShader:Vs.meshtoon_vert,fragmentShader:Vs.meshtoon_frag},matcap:{uniforms:_o([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Vs.meshmatcap_vert,fragmentShader:Vs.meshmatcap_frag},points:{uniforms:_o([X.points,X.fog]),vertexShader:Vs.points_vert,fragmentShader:Vs.points_frag},dashed:{uniforms:_o([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vs.linedashed_vert,fragmentShader:Vs.linedashed_frag},depth:{uniforms:_o([X.common,X.displacementmap]),vertexShader:Vs.depth_vert,fragmentShader:Vs.depth_frag},normal:{uniforms:_o([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Vs.meshnormal_vert,fragmentShader:Vs.meshnormal_frag},sprite:{uniforms:_o([X.sprite,X.fog]),vertexShader:Vs.sprite_vert,fragmentShader:Vs.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vs.background_vert,fragmentShader:Vs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Vs.backgroundCube_vert,fragmentShader:Vs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vs.cube_vert,fragmentShader:Vs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vs.equirect_vert,fragmentShader:Vs.equirect_frag},distance:{uniforms:_o([X.common,X.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vs.distance_vert,fragmentShader:Vs.distance_frag},shadow:{uniforms:_o([X.lights,X.fog,{color:{value:new wn(0)},opacity:{value:1}}]),vertexShader:Vs.shadow_vert,fragmentShader:Vs.shadow_frag}};Hs.physical={uniforms:_o([Hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new wn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new wn(0)},specularColor:{value:new wn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Vs.meshphysical_vert,fragmentShader:Vs.meshphysical_frag};var Us={r:0,b:0,g:0},Ws=new Ut,Gs=new St;Gs.set(-1,0,0,0,1,0,0,0,1);function Ks(e,t,n,r,i,a){let o=new wn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new q(1,1,1),new wo({name:`BackgroundCubeMaterial`,uniforms:go(Hs.backgroundCube.uniforms),vertexShader:Hs.backgroundCube.vertexShader,fragmentShader:Hs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ws.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gs),l.material.toneMapped=Dt.getTransfer(i.colorSpace)!==Ge,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new uo(2,2),new wo({name:`BackgroundMaterial`,uniforms:go(Hs.background.uniforms),vertexShader:Hs.background.vertexShader,fragmentShader:Hs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(i.colorSpace)!==Ge,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Us,bo(e)),n.buffers.color.setClear(Us.r,Us.g,Us.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function qs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Js(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ys(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(nt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&nt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&nt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Xs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new kr,s=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Zs=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ii(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new q(5,5,5),i=new wo({name:`CubemapFromEquirect`,uniforms:go(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new _s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Qs=256,$s=3,ec=20,tc=256,nc=16,rc=3,ic=new W,ac=new wn,oc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _s(1,10,null),this._boxMesh=new K(new q(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ic}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ac));let h=new _s(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qs,ht(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Qs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sc(e,!1,!1),n=Math.log2(e)-$s;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lc(),this._integrationMaterial=uc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/nc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-rc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(tc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function sc(e,t,n){return new Zs(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:Ue,depthBuffer:n})}function cc(e,t,n){return new wo({name:e,uniforms:t,vertexShader:Vs.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lc(){return cc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tc}u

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
	`)}function uc(){return cc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nc}},`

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
	`)}function dc(){return cc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ec}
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
	`)}function fc(){return cc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pc(){return cc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Zs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new oc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new oc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function hc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&it(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?cr:sr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function _c(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:rt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function yc(e,t,n){let r=new WeakMap,i=new Rt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Vt(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function bc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var xc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sc(e,t,n,r,i,a){let o=new Bt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xr;u.setAttribute(`position`,new lr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lr([0,2,0,0,2,0],2));let d=new To({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new ms(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Bt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new Bt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ri(t,n),a===!0&&(l.format=F,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Dt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Cc=new Lt,wc=new Ri(1,1),Tc=new zi(1),Ec=new Vt,Dc=new Ht,Oc=new Ii,kc=[],Ac=[],jc=new Float32Array(16),Mc=new Float32Array(9),Nc=new Float32Array(4);function Pc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=kc[i];if(a===void 0&&(a=new Float32Array(i),kc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Fc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ic(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Lc(e,t){let n=Ac[t];n===void 0&&(n=new Int32Array(t),Ac[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Rc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fc(n,t))return;e.uniform2fv(this.addr,t),Ic(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Fc(n,t))return;e.uniform3fv(this.addr,t),Ic(n,t)}}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fc(n,t))return;e.uniform4fv(this.addr,t),Ic(n,t)}}function Hc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ic(n,t)}else{if(Fc(n,r))return;Nc.set(r),e.uniformMatrix2fv(this.addr,!1,Nc),Ic(n,r)}}function Uc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ic(n,t)}else{if(Fc(n,r))return;Mc.set(r),e.uniformMatrix3fv(this.addr,!1,Mc),Ic(n,r)}}function Wc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ic(n,t)}else{if(Fc(n,r))return;jc.set(r),e.uniformMatrix4fv(this.addr,!1,jc),Ic(n,r)}}function Gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fc(n,t))return;e.uniform2iv(this.addr,t),Ic(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fc(n,t))return;e.uniform3iv(this.addr,t),Ic(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fc(n,t))return;e.uniform4iv(this.addr,t),Ic(n,t)}}function Yc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fc(n,t))return;e.uniform2uiv(this.addr,t),Ic(n,t)}}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fc(n,t))return;e.uniform3uiv(this.addr,t),Ic(n,t)}}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fc(n,t))return;e.uniform4uiv(this.addr,t),Ic(n,t)}}function $c(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function el(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?$c(wc):Cc,n.setTexture2D(t||a,i)}function tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Dc,i)}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?$c(Tc):Oc,n.setTextureCube(t||a,i)}function rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ec,i)}function il(e){switch(e){case 5126:return Rc;case 35664:return zc;case 35665:return Bc;case 35666:return Vc;case 35674:return Hc;case 35675:return Uc;case 35676:return Wc;case 5124:case 35670:return Gc;case 35667:case 35671:return Kc;case 35668:case 35672:return qc;case 35669:case 35673:return Jc;case 5125:return Yc;case 36294:return Xc;case 36295:return Zc;case 36296:return Qc;case 35678:case 36198:case 36298:case 36306:case 35682:return el;case 35679:case 36299:case 36307:return tl;case 35680:case 36300:case 36308:case 36293:return nl;case 36289:case 36303:case 36311:case 36292:return rl}}function al(e,t){e.uniform1fv(this.addr,t)}function ol(e,t){let n=Pc(t,this.size,2);e.uniform2fv(this.addr,n)}function sl(e,t){let n=Pc(t,this.size,3);e.uniform3fv(this.addr,n)}function cl(e,t){let n=Pc(t,this.size,4);e.uniform4fv(this.addr,n)}function ll(e,t){let n=Pc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ul(e,t){let n=Pc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dl(e,t){let n=Pc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fl(e,t){e.uniform1iv(this.addr,t)}function pl(e,t){e.uniform2iv(this.addr,t)}function ml(e,t){e.uniform3iv(this.addr,t)}function hl(e,t){e.uniform4iv(this.addr,t)}function gl(e,t){e.uniform1uiv(this.addr,t)}function _l(e,t){e.uniform2uiv(this.addr,t)}function vl(e,t){e.uniform3uiv(this.addr,t)}function yl(e,t){e.uniform4uiv(this.addr,t)}function bl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?$c(wc):Cc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Dc,a[e])}function Sl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?$c(Tc):Oc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Cl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ec,a[e])}function wl(e){switch(e){case 5126:return al;case 35664:return ol;case 35665:return sl;case 35666:return cl;case 35674:return ll;case 35675:return ul;case 35676:return dl;case 5124:case 35670:return fl;case 35667:case 35671:return pl;case 35668:case 35672:return ml;case 35669:case 35673:return hl;case 5125:return gl;case 36294:return _l;case 36295:return vl;case 36296:return yl;case 35678:case 36198:case 36298:case 36306:case 35682:return bl;case 35679:case 36299:case 36307:return xl;case 35680:case 36300:case 36308:case 36293:return Sl;case 36289:case 36303:case 36311:case 36292:return Cl}}var Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=il(t.type)}},El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wl(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function kl(e,t){e.seq.push(t),e.map[t.id]=t}function Al(e,t,n){let r=e.name,i=r.length;for(Ol.lastIndex=0;;){let a=Ol.exec(r),o=Ol.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){kl(n,l===void 0?new Tl(s,e,t):new El(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Dl(s),kl(n,e)),n=e}}}var jl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Al(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ml(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Nl=37297,Pl=0;function Fl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Il=new St;function Ll(e){Dt._getMatrix(Il,Dt.workingColorSpace,e);let t=`mat3( ${Il.elements.map(e=>e.toFixed(4))} )`;switch(Dt.getTransfer(e)){case We:return[t,`LinearTransferOETF`];case Ge:return[t,`sRGBTransferOETF`];default:return nt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Rl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Fl(e.getShaderSource(t),r)}return i}function zl(e,t){let n=Ll(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Bl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Vl(e,t){let n=Bl[t];return n===void 0?(nt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Hl=new W;function Ul(){return Dt.getLuminanceCoefficients(Hl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Hl.x.toFixed(4)}, ${Hl.y.toFixed(4)}, ${Hl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Wl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ql).join(`
`)}function Gl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Kl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ql(e){return e!==``}function Jl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(e){return e.replace(Xl,Ql)}function Ql(e,t){let n=Vs[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Zl(n)}var $l=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(e){return e.replace($l,tu)}function tu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ru={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function iu(e){return ru[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var au={302:`ENVMAP_MODE_REFRACTION`};function ou(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:au[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var su={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function cu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:su[e.combine]||`ENVMAP_BLENDING_NONE`}function lu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=iu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ou(n),d=cu(n),f=Wl(n),p=Gl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ql).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ql).join(`
`),g.length>0&&(g+=`
`)):(h=[nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ql).join(`
`),g=[nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Vs.tonemapping_pars_fragment,n.toneMapping===0?``:Vl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Vs.colorspace_pars_fragment,zl(`linearToOutputTexel`,n.outputColorSpace),Ul(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ql).join(`
`)),o=Zl(o),o=Jl(o,n),o=Yl(o,n),s=Zl(s),s=Jl(s,n),s=Yl(s,n),o=eu(o),s=eu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ml(i,i.VERTEX_SHADER,v),x=Ml(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Rl(i,b,`vertex`),n=Rl(i,x,`fragment`);rt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):nt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new jl(i,m),w=Kl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Nl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Pl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var uu=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fu(e),t.set(e,n)),n}},fu=class{constructor(e){this.id=uu++,this.code=e,this.usedTimes=0}};function pu(e){return e===1030||e===37490||e===36285}function mu(e,t,n,r,i,a){let o=new en,s=new du,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&nt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Hs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,ee=!!b,I=ee&&b.isPMREMTexture===!0,te=!!i.aoMap,L=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,z=!!i.displacementMap,re=!!i.emissiveMap,B=!!i.metalnessMap,V=!!i.roughnessMap,ie=i.anisotropy>0,ae=i.clearcoat>0,oe=i.diffuseRoughness>0,se=i.dispersion>0,ce=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=ie&&!!i.anisotropyMap,pe=ae&&!!i.clearcoatMap,me=ae&&!!i.clearcoatNormalMap,he=ae&&!!i.clearcoatRoughnessMap,ge=oe&&!!i.diffuseRoughnessMap,_e=le&&!!i.iridescenceMap,ve=le&&!!i.iridescenceThicknessMap,ye=ue&&!!i.sheenColorMap,be=ue&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=de&&!!i.transmissionMap,Te=de&&!!i.thicknessMap,Ee=!!i.gradientMap,De=!!i.alphaMap,H=i.alphaTest>0,Oe=!!i.alphaHash,ke=!!i.extensions,Ae=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let je=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Me={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:ee,envMapMode:ee&&b.mapping,envMapPMREM:I,envMapMaxLod:I?je.length-1:null,envMapSize:I?je[0].width:null,aoMap:te,lightMap:L,bumpMap:ne,normalMap:R,displacementMap:z,emissiveMap:re,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&pu(i.normalMap.format),metalnessMap:B,roughnessMap:V,anisotropy:ie,anisotropyMap:fe,clearcoat:ae,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:oe,diffuseRoughnessMap:ge,dispersion:se,retroreflection:ce,iridescence:le,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:ue,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:de,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:De,alphaTest:H,alphaHash:Oe,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:z&&p(i.displacementMap.channel),emissiveMapUv:re&&p(i.emissiveMap.channel),metalnessMapUv:B&&p(i.metalnessMap.channel),roughnessMapUv:V&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:De&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(R||ie),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||De),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Dt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:re&&i.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Hs[t];n=xo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new lu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function hu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function gu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _u(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||gu),r.length>1&&r.sort(t||_u),i.length>1&&i.sort(t||_u)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function yu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new vu,e.set(t,[i])):n>=r.length?(i=new vu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function bu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new wn};break;case`SpotLight`:n={position:new W,direction:new W,color:new wn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new wn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new wn,groundColor:new wn};break;case`RectAreaLight`:n={color:new wn,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function xu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Su=0;function Cu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function wu(e){let t=new bu,n=xu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new Ut,o=new Ut;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Cu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Su++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Tu(e){let t=new wu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Eu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Tu(e),t.set(n,[a])):r>=i.length?(a=new Tu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Du=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ou=`uniform sampler2D shadow_pass;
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
}`,ku=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Au=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ju=new Ut,Mu=new W,Nu=new W;function Pu(e,t,n){let r=new Ei,i=new U,a=new U,o=new Rt,s=new Oo,c=new ko,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new wo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:Du,fragmentShader:Ou}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new xr;g.setAttribute(`position`,new or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new K(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(nt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){nt(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){nt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Bt(i.x,i.y,{format:te,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ri(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=P,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new Zs(i.x),d.map.depthTexture=new zi(i.x,C)):(d.map=new Bt(i.x,i.y),d.map.depthTexture=new Ri(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=P,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Mu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Mu),Nu.copy(e.position),Nu.add(ku[t]),e.up.copy(Au[t]),e.lookAt(Nu),e.updateMatrixWorld(),n.makeTranslation(-Mu.x,-Mu.y,-Mu.z),ju.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ju,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new Bt(i.x,i.y,{format:te,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Fu(e,t){function n(){let t=!1,n=new Rt,r=null,i=new Rt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):V(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ot[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):V(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new wn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let ee=null,I={},te=e.getParameter(e.SCISSOR_BOX),L=e.getParameter(e.VIEWPORT),ne=new Rt().fromArray(te),R=new Rt().fromArray(L);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),B(e.DEPTH_TEST),o.setFunc(3),de(!1),fe(1),B(e.CULL_FACE),le(0);function B(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function V(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ie(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ae(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function oe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(V(e.BLEND),g=!1);else if(g===!1&&(B(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:rt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:rt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:rt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:rt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(se[n],se[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ue(t,n){t.side===2?V(e.CULL_FACE):B(e.CULL_FACE);let r=t.side===1;n&&(r=!r),de(r),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):V(e.SAMPLE_ALPHA_TO_COVERAGE)}function de(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function fe(t){t===0?V(e.CULL_FACE):(B(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function pe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function me(t,n,r){t?(B(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):V(e.POLYGON_OFFSET_FILL)}function he(t){t?B(e.SCISSOR_TEST):V(e.SCISSOR_TEST)}function ge(t){t===void 0&&(t=e.TEXTURE0+M-1),ee!==t&&(e.activeTexture(t),ee=t)}function _e(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+M-1:ee);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)}function ve(){let t=I[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ye(){try{e.compressedTexImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function be(){try{e.compressedTexImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function xe(){try{e.texSubImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Se(){try{e.texSubImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Te(){try{e.texStorage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Ee(){try{e.texStorage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function H(){try{e.texImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Oe(t){return d[t]===void 0?e.getParameter(t):d[t]}function ke(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ae(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function je(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,I={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new wn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:B,disable:V,bindFramebuffer:ie,drawBuffers:ae,useProgram:oe,setBlending:le,setMaterial:ue,setFlipSided:de,setCullFace:fe,setLineWidth:pe,setPolygonOffset:me,setScissorTest:he,activeTexture:ge,bindTexture:_e,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:be,texImage2D:De,texImage3D:H,pixelStorei:ke,getParameter:Oe,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:Te,texStorage3D:Ee,texSubImage2D:xe,texSubImage3D:Se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:we,scissor:Ae,viewport:je,reset:Pe}}function Iu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ze(`canvas`)}function D(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),nt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&nt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];nt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||nt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?We:Dt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,nt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){L(e.target)}function te(e){ne(e.target)}function L(e){e.removeEventListener(`dispose`,I),ee(e),R(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,te),ee(e),re(e)}function R(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&z(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function z(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let B=0;function V(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&Se(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)nt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)nt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},se={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&nt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=V(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&z(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Dt.getPrimaries(Dt.workingColorSpace),r=o.colorSpace===``?null:Dt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Ce(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);le(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=N(o,t);if(o.isDepthTexture)p=M(o.format===F,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&fe(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Ls(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else nt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?nt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Ls(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=we(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=we(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Dt.getPrimaries(Dt.workingColorSpace),r=o.colorSpace===``?null:Dt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h);le(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===F,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?nt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Dt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&nt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):rt(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=B;return e>=i.maxTextures&&nt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),B+=1,e},this.resetTextureUnits=function(){B=0},this.getTextureUnits=function(){return B},this.setTextureUnits=function(e){B=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),le(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):L(t))}C.clear(),b.clear()}}function Lu(e,t){function n(n,r=``){let i,a=Dt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ru=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zu=`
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

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wo({vertexShader:Ru,fragmentShader:zu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new uo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends st{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Bu,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new U,T=null,E=null,D=new ls;D.viewport=new Rt;let k=new ls;k.viewport=new Rt;let A=[D,k],j=new vs,M=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new yn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new yn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new yn,x[e]=t),t.getHandSpace()};function I(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,L);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,ee=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&nt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&nt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,L),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?F:P,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Bt(d.textureWidth,d.textureHeight,{format:N,type:v,depthTexture:new Ri(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Bt(f.framebufferWidth,f.framebufferHeight,{format:N,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function L(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(M!==j.near||ee!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,ee=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ne(j,i);for(let e=0;e<a.length;e++)ne(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),R(e,j,i)};function R(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let z=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new ls,o.layers.enable(n),o.viewport=new Rt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Bi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}z&&z(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let B=new zs;B.setAnimationLoop(re),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},Hu=new Ut,Uu=new St;Uu.set(-1,0,0,0,1,0,0,0,1);function Wu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,bo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Hu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Uu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Gu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?nt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):nt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ku=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qu=null;function Ju(){return qu===null&&(qu=new pi(Ku,16,16,te,T),qu.name=`DFG_LUT`,qu.minFilter=h,qu.magFilter=h,qu.wrapS=u,qu.wrapT=u,qu.generateMipmaps=!1,qu.needsUpdate=!0),qu}var Yu=class{constructor(e={}){let{canvas:t=Qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ne,L,I]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,ee=null,te=null,R=null;this._outputColorSpace=He;let z=0,re=0,B=null,V=-1,ie=null,ae=new Rt,oe=new Rt,se=null,ce=new wn(0),le=0,ue=t.width,de=t.height,fe=1,pe=null,me=null,he=new Rt(0,0,ue,de),ge=new Rt(0,0,ue,de),_e=!1,ve=new Ei,ye=new Oi,be=!1,xe=!1,Se=new Ut,Ce=new W,we=new Rt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return B===null?fe:1}let H=n;function Oe(e,n){return t.getContext(e,n)}let ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,Ue,We,Ge,Ke,qe,Ye,Xe,Ze,$e,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),H===null){let t=`webgl2`;if(H=Oe(t,e),H===null)throw Oe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),rt(`WebGLRenderer: `+e.message),e}function it(){ke=new hc(H),ke.init(),Ze=new Lu(H,ke),Ae=new Ys(H,ke,e,Ze),je=new Fu(H,ke),Ae.reversedDepthBuffer&&d&&je.buffers.depth.setReversed(!0),ee=H.createFramebuffer(),te=H.createFramebuffer(),R=H.createFramebuffer(),Me=new vc(H),Ne=new hu,Pe=new Iu(H,ke,je,Ne,Ae,Ze,Me),Fe=new mc(N),Ie=new Bs(H),$e=new qs(H,Ie),Le=new gc(H,Ie,Me,$e),Re=new bc(H,Le,Ie,$e,Me),qe=new yc(H,Ae,Pe),We=new Xs(Ne),ze=new mu(N,Fe,ke,Ae,$e,We),Be=new Wu(N,Ne),Ve=new yu,Ue=new Eu(ke),Ke=new Ks(N,Fe,je,Re,p,s),Ge=new Pu(N,Re,Ae),tt=new Gu(H,Me,Ae,je),Ye=new Js(H,ke,Me),Xe=new _c(H,ke,Me),Me.programs=ze.programs,N.capabilities=Ae,N.extensions=ke,N.properties=Ne,N.renderLists=Ve,N.shadowMap=Ge,N.state=je,N.info=Me}m!==1009&&(M=new Sc(m,t.width,t.height,o,r,i));let ot=new Vu(N,H);this.xr=ot,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){ot.isPresenting?nt(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)rt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){nt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),je.viewport(ae.copy(he).multiplyScalar(De()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),je.scissor(oe.copy(ge).multiplyScalar(De()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){je.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(B!==null){let t=B.texture.format;e=h.has(t)}if(e){let e=B.texture.type,t=g.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,H.clearBufferuiv(H.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,H.clearBufferiv(H.COLOR,0,b))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Ke.dispose(),Ve.dispose(),Ue.dispose(),Pe.dispose(),Ne.dispose(),Fe.dispose(),Re.dispose(),Le.dispose(),$e.dispose(),tt.dispose(),ze.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,gt),ot.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),et(`WebGLRenderer: Context Lost.`),P=!0}function ct(){et(`WebGLRenderer: Context Restored.`),P=!1;let e=Me.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;it(),Me.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function lt(e){rt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),Ne.remove(e)}function ft(e){let t=Ne.get(e).programs;t!==void 0&&(t.forEach(function(e){ze.releaseProgram(e)}),e.isShaderMaterial&&ze.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);je.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Le.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;$e.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=Ie.get(c),g=Xe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(je.setLineWidth(r.wireframeLinewidth*De()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),je.setLineWidth(e*De()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(ke.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ie.get(c).bytesPerElement:1,o=Ne.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),be===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=Ue.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),xe=this.localClippingEnabled,be=We.init(this.clippingPlanes,xe),be===!0&&We.setGlobalState(this.clippingPlanes,t),F!==null&&Ge.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),k=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ne.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ke.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new zs;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,ot.setAnimationLoop(e),e===null?vt.stop():vt.start()},ot.addEventListener(`sessionstart`,gt),ot.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){rt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=M!==null&&(B===null||n)&&M.begin(N,B);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,B),k=Ue.get(e,j.length),k.init(t),k.state.textureUnits=Pe.getTextureUnits(),j.push(k),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(Se,Je,t.reversedDepth),xe=this.localClippingEnabled,be=We.init(this.clippingPlanes,xe),w=Ve.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&U(e,t,-1/0,N.sortObjects)}U(e,t,0,N.sortObjects),w.finish(),F!==null&&F.updateLights(k.state.lightsArray),N.sortObjects===!0&&w.sort(pe,me),Ee=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ee&&Ke.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&We.beginShadows();let i=k.state.shadowsArray;if(Ge.render(i,e,t),be===!0&&We.endShadows(),(r&&M.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bt(n,r,e,i[t]);Ee&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(w,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Ee&&Ke.render(e),yt(w,e,t)}B!==null&&re===0&&(Pe.updateMultisampleRenderTarget(B),Pe.updateRenderTargetMipmap(B)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),$e.resetDefaultState(),V=-1,ie=null,j.pop(),j.length>0?(k=j[j.length-1],Pe.setTextureUnits(k.state.textureUnits),be===!0&&We.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function U(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=Re.update(e),a=e.material;a.visible&&w.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Re.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,we.z,s,t)}}else a.visible&&w.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)U(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),be===!0&&We.setGlobalState(N.clippingPlanes,n),r&&je.viewport(ae.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ke.has(`EXT_color_buffer_half_float`)||ke.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Bt(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,Ae.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ce),le=N.getClearAlpha(),le<1&&N.setClearColor(0xffffff,.5),N.clear(),Ee&&Ke.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),be===!0&&We.setGlobalState(N.clippingPlanes,r),xt(e,n,r),Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a),ke.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(ce,le),d!==void 0&&(r.viewport=d),N.toneMapping=u}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=Te);let r=Ne.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=ze.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=ze.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Fe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=ze.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=ze.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Ot(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=Ne.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=jl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=Ne.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=Te),Pe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=B===null?N.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Dt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Fe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ne.get(r),y=k.state.lights;if(be===!0&&(xe===!0||e!==ie)){let t=e===ie&&r.id===V;We.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?Tt(r,t,i,s,h):wt(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(je.useProgram(C.program)&&(w=!0,T=!0,E=!0),r.id!==V&&(V=r.id,T=!0),w||ie!==e){je.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(H,`projectionMatrix`,e.projectionMatrix),D.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(H,Ce.setFromMatrixPosition(e.matrixWorld)),Ae.logarithmicDepthBuffer&&D.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(H,`sunShadowMap`,y.state.sunShadowMap,Pe),y.state.directionalShadowMap.length>0&&D.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,Pe),y.state.spotShadowMap.length>0&&D.setValue(H,`spotShadowMap`,y.state.spotShadowMap,Pe),y.state.pointShadowMap.length>0&&D.setValue(H,`pointShadowMap`,y.state.pointShadowMap,Pe)),i.isSkinnedMesh){D.setOptional(H,i,`bindMatrix`),D.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(H,`boneTexture`,e.boneTexture,Pe))}i.isBatchedMesh&&(D.setOptional(H,i,`batchingTexture`),D.setValue(H,`batchingTexture`,i._matricesTexture,Pe),D.setOptional(H,i,`batchingIdTexture`),D.setValue(H,`batchingIdTexture`,i._indirectTexture,Pe),D.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(H,`batchingColorTexture`,i._colorsTexture,Pe));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&qe.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Ju()),T){if(D.setValue(H,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&At(O,E),a&&r.fog===!0&&Be.refreshFogUniforms(O,a),Be.refreshMaterialUniforms(O,r,fe,de,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}jl.upload(H,Et(v),O,Pe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(jl.upload(H,Et(v),O,Pe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(H,`center`,i.center),D.setValue(H,`modelViewMatrix`,i.modelViewMatrix),D.setValue(H,`normalMatrix`,i.normalMatrix),D.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,C),tt.bind(n,C)}}return C}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(e,t,n){let r=Ne.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ne.get(e.texture).__webglTexture=t,Ne.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ne.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){B=e,z=t,re=n;let r=null,i=!1,a=!1;if(e){let o=Ne.get(e);if(o.__useDefaultFramebuffer!==void 0){je.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,je.viewport(ae),je.scissor(oe),je.setScissorTest(se),V=-1;return}if(o.__webglFramebuffer===void 0)Pe.setupRenderTarget(e);else if(o.__hasExternalTextures)Pe.rebindTextures(e,Ne.get(e.texture).__webglTexture,Ne.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ne.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Pe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ne.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Pe.useMultisampledRTT(e)===!1?Ne.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(he).multiplyScalar(fe).floor(),oe.copy(ge).multiplyScalar(fe).floor(),se=_e;if(n!==0&&(r=ee),je.bindFramebuffer(H.FRAMEBUFFER,r)&&je.drawBuffers(e,r),je.viewport(ae),je.scissor(oe),je.setScissorTest(se),i){let r=Ne.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ne.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ne.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}V=-1};function Mt(e){let t=Ne.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ae.textureFormatReadable(e.format),t.__typeReadable=Ae.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ne.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){je.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,Ze.convert(c),Ze.convert(l),a)}finally{let e=B===null?null:Ne.get(B).__webglFramebuffer;je.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ne.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){je.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,Ze.convert(l),Ze.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=B===null?null:Ne.get(B).__webglFramebuffer;je.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await at(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Pe.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),je.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ze.convert(t.format),_=Ze.convert(t.type),v;t.isData3DTexture?(Pe.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Pe.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(Pe.setTexture2D(t,0),v=H.TEXTURE_2D),je.activeTexture(H.TEXTURE0),je.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),je.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),je.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=je.getParameter(H.UNPACK_ROW_LENGTH),b=je.getParameter(H.UNPACK_IMAGE_HEIGHT),x=je.getParameter(H.UNPACK_SKIP_PIXELS),S=je.getParameter(H.UNPACK_SKIP_ROWS),C=je.getParameter(H.UNPACK_SKIP_IMAGES);je.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),je.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),je.pixelStorei(H.UNPACK_SKIP_PIXELS,l),je.pixelStorei(H.UNPACK_SKIP_ROWS,u),je.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ne.get(e),r=Ne.get(t),h=Ne.get(n.__renderTarget),g=Ne.get(r.__renderTarget);je.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ne.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ne.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);je.bindFramebuffer(H.READ_FRAMEBUFFER,null),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ne.has(e)){let n=Ne.get(e),r=Ne.get(t);je.bindFramebuffer(H.READ_FRAMEBUFFER,te),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,R);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);je.bindFramebuffer(H.READ_FRAMEBUFFER,null),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);je.pixelStorei(H.UNPACK_ROW_LENGTH,y),je.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),je.pixelStorei(H.UNPACK_SKIP_PIXELS,x),je.pixelStorei(H.UNPACK_SKIP_ROWS,S),je.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),je.unbindTexture()},this.initRenderTarget=function(e){Ne.get(e).__webglFramebuffer===void 0&&Pe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Pe.setTextureCube(e,0):e.isData3DTexture?Pe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Pe.setTexture2DArray(e,0):Pe.setTexture2D(e,0),je.unbindTexture()},this.resetState=function(){z=0,re=0,B=null,je.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}},Xu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Zu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Qu=new ms(-1,1,1,-1,0,1),$u=new class extends xr{constructor(){super(),this.setAttribute(`position`,new lr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new lr([0,2,0,0,2,0],2))}},ed=class{constructor(e){this._mesh=new K($u,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Qu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},td=class extends Zu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wo?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xo.clone(e.uniforms),this.material=new wo({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ed(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},nd=class extends Zu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},rd=class extends Zu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},id=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:T}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new td(Xu),this.copyPass.material.blending=0,this.timer=new ys}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}nd!==void 0&&(r instanceof nd?n=!0:r instanceof rd&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ad=class extends Zu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new wn}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},od={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wn(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},sd=class e extends Zu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new U(256,256):new U(e.x,e.y),this.clearColor=new wn(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(i,a,{type:T,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Bt(i,a,{type:T,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Bt(i,a,{type:T,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=od;this.highPassUniforms=xo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wo({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xo.clone(Xu.uniforms),this.blendMaterial=new wo({uniforms:this.copyUniforms,vertexShader:Xu.vertexShader,fragmentShader:Xu.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new wn,this._oldClearAlpha=1,this._basic=new $r,this._fsQuad=new ed(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new wo({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new wo({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};sd.BlurDirectionX=new U(1,0),sd.BlurDirectionY=new U(0,1);var cd={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ld=class extends Zu{constructor(){super(),this.isOutputPass=!0,this.uniforms=xo.clone(cd.uniforms),this.material=new To({name:cd.name,uniforms:this.uniforms,vertexShader:cd.vertexShader,fragmentShader:cd.fragmentShader}),this._fsQuad=new ed(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ud=class extends Dn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new q;e.deleteAttribute(`uv`);let t=new Y({side:1}),n=new Y,r=new ps(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new K(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Si(e,n,6),o=new _n;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new K(e,dd(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new K(e,dd(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new K(e,dd(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new K(e,dd(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new K(e,dd(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new K(e,dd(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function dd(e){return new Do({color:0,emissive:0xffffff,emissiveIntensity:e})}function fd(e){let t=new Yu({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),n=window.matchMedia?.(`(pointer: coarse)`).matches??!1?1.5:1.85;t.setPixelRatio(Math.min(window.devicePixelRatio||1,n)),t.setSize(window.innerWidth,window.innerHeight,!1),t.outputColorSpace=He,t.toneMapping=4,t.toneMappingExposure=.98,t.shadowMap.enabled=!0,t.shadowMap.type=2;let r=new Dn;r.background=new wn(329482),r.fog=new En(329738,.021);let i=new ls(38,window.innerWidth/window.innerHeight,.05,90);r.environment=new oc(t).fromScene(new ud,.04).texture,r.environmentIntensity=.32;let a=new U(window.innerWidth,window.innerHeight),o=new id(t,new Bt(a.x,a.y,{type:T,samples:4}));o.setPixelRatio(t.getPixelRatio()),o.setSize(a.x,a.y),o.addPass(new ad(r,i));let s=new sd(new U(a.x,a.y),.19,.5,1.12);o.addPass(s),o.addPass(new ld);let c={Low:{dpr:.7,shadows:!1,shadowSize:1024,bloom:.1,fog:1.25,exposure:1},Medium:{dpr:1,shadows:!0,shadowSize:1024,bloom:.14,fog:1.1,exposure:.98},High:{dpr:1.3,shadows:!0,shadowSize:2048,bloom:.19,fog:1,exposure:.98},Ultra:{dpr:1.55,shadows:!0,shadowSize:2048,bloom:.21,fog:.95,exposure:1},Cinematic:{dpr:1.85,shadows:!0,shadowSize:4096,bloom:.24,fog:.92,exposure:1.02}},l=`High`;function u(e){let n=c[e]||c.High;l=e in c?e:`High`,t.shadowMap.enabled=n.shadows,s.strength=n.bloom,t.toneMappingExposure=n.exposure;let i=r.fog?.density||.021;r.fog&&(r.fog.density=i*n.fog),t.setPixelRatio(Math.min(window.devicePixelRatio||1,n.dpr)),o.setPixelRatio(t.getPixelRatio()),o.setSize(window.innerWidth,window.innerHeight),r.traverse(e=>{e.isLight&&e.shadow&&e.castShadow&&e.shadow.mapSize.x!==n.shadowSize&&(e.shadow.mapSize.set(n.shadowSize,n.shadowSize),e.shadow.map?.dispose(),e.shadow.map=null)})}function d(){let e=window.innerWidth,r=window.innerHeight;a.set(e,r),i.aspect=e/r,i.updateProjectionMatrix(),t.setPixelRatio(Math.min(window.devicePixelRatio||1,n)),t.setSize(e,r,!1),o.setPixelRatio(t.getPixelRatio()),o.setSize(e,r),s.setSize(e,r)}window.addEventListener(`resize`,d);let f=new Ps,p=new U;function m(){o.render()}return{renderer:t,scene:r,camera:i,composer:o,bloom:s,render:m,resize:d,raycaster:f,pointer:p,size:a,setQuality:u,get quality(){return l}}}function pd(e,t=new U){return t.x=e.clientX/window.innerWidth*2-1,t.y=-(e.clientY/window.innerHeight)*2+1,t}function md(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function hd(e,{repeat:t=[1,1],srgb:n=!0,aniso:r=8}={}){let i=new Li(e);return n&&(i.colorSpace=He),i.wrapS=i.wrapT=l,i.anisotropy=r,i.repeat.set(t[0],t[1]),i.needsUpdate=!0,i}function gd(e,t,n,r=12){let i=e.getImageData(0,0,t,n),a=i.data;for(let e=0;e<a.length;e+=4){let t=(Math.random()-.5)*r;a[e]+=t,a[e+1]+=t,a[e+2]+=t}e.putImageData(i,0,0)}function _d(e,t,n,r,i,a,o){e.save();for(let s=0;s<r;s++){let r=Math.random()*t,s=Math.random()*n,c=o*(.35+Math.random()),l=e.createRadialGradient(r,s,0,r,s,c);l.addColorStop(0,i),l.addColorStop(1,`transparent`),e.globalAlpha=a*(.4+Math.random()*.6),e.fillStyle=l,e.beginPath(),e.arc(r,s,c,0,Math.PI*2),e.fill()}e.restore()}function vd(e,t=2){let n=e.width,r=e.height,i=e.getContext(`2d`).getImageData(0,0,n,r).data,a=new Float32Array(n*r);for(let e=0,t=0;e<i.length;e+=4,t++)a[t]=(i[e]*.299+i[e+1]*.587+i[e+2]*.114)/255;let o=md(n,r),s=o.getContext(`2d`),c=s.createImageData(n,r),l=c.data;for(let e=0;e<r;e++){let i=(e-1+r)%r*n,o=(e+1)%r*n,s=e*n;for(let r=0;r<n;r++){let c=(r-1+n)%n,u=(a[s+(r+1)%n]-a[s+c])*t,d=(a[o+r]-a[i+r])*t,f=-u,p=-d,m=1,h=Math.hypot(f,p,m);f/=h,p/=h,m/=h;let g=(e*n+r)*4;l[g]=(f*.5+.5)*255,l[g+1]=(p*.5+.5)*255,l[g+2]=(m*.5+.5)*255,l[g+3]=255}}return s.putImageData(c,0,0),o}var yd=new Map,bd=(e,t)=>(yd.has(e)||yd.set(e,t()),yd.get(e)),xd=typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches?.55:1,Sd=e=>Math.max(96,Math.round(e*xd/8)*8);function Cd(e){let t=e>>>0;return()=>{t+=0x6d2b79f5;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function wd(e,t,n,r){let i=Cd(r),a=new Float32Array(n*n);for(let e=0;e<a.length;e++)a[e]=i();let o=new Float32Array(e*t);for(let r=0;r<t;r++){let i=r/t*n,s=Math.floor(i),c=i-s,l=c*c*(3-2*c),u=s%n*n,d=(s+1)%n*n;for(let t=0;t<e;t++){let i=t/e*n,s=Math.floor(i),c=i-s,f=c*c*(3-2*c),p=s%n,m=(s+1)%n,h=a[u+p]+(a[u+m]-a[u+p])*f,g=a[d+p]+(a[d+m]-a[d+p])*f;o[r*e+t]=h+(g-h)*l}}return o}function Td(e,t,n,r,i,a=.5){let o=new Float32Array(e*t),s=1,c=0,l=Math.max(2,Math.round(n));for(let n=0;n<r;n++){let r=wd(e,t,Math.min(l,Math.max(2,Math.round(e/2))),i+n*137);for(let e=0;e<o.length;e++)o[e]+=r[e]*s;c+=s,s*=a,l*=2}for(let e=0;e<o.length;e++)o[e]/=c;return o}function Ed(e,t,n,{lo:r=0,hi:i=255,curve:a=1}={}){let o=md(t,n),s=o.getContext(`2d`),c=s.createImageData(t,n),l=c.data;for(let t=0;t<e.length;t++){let n=Math.min(1,Math.max(0,e[t]))**+a;n=r+(i-r)*n;let o=t*4;l[o]=l[o+1]=l[o+2]=n,l[o+3]=255}return s.putImageData(c,0,0),o}function Dd(e,{blur:t=0,invert:n=!1}={}){let r=e.width,i=e.height,a=md(r,i),o=a.getContext(`2d`);return t&&(o.filter=`blur(${t}px)`),o.drawImage(e,0,0),o.filter=`none`,n&&(o.globalCompositeOperation=`difference`,o.fillStyle=`#fff`,o.fillRect(0,0,r,i),o.globalCompositeOperation=`source-over`),a}function Od(e,{count:t=900,len:n=14,width:r=1,light:i=.1,dark:a=.1,angle:o=null,seed:s=7}={}){let c=e.width,l=e.height,u=e.getContext(`2d`),d=Cd(s);for(let e=0;e<t;e++){let e=d()*c,t=d()*l,s=o===null?d()*Math.PI*2:o+(d()-.5)*.35,f=n*(.4+d()*1.4);u.strokeStyle=d()>.5?`rgba(255,255,255,${i*d()})`:`rgba(0,0,0,${a*d()})`,u.lineWidth=r,u.beginPath(),u.moveTo(e,t),u.lineTo(e+Math.cos(s)*f,t+Math.sin(s)*f),u.stroke()}}function kd(e,t,n=.55){let r=e.width,i=e.height,a=md(r,i),o=a.getContext(`2d`);return o.drawImage(e,0,0),o.globalAlpha=n,o.globalCompositeOperation=`color`,o.fillStyle=t,o.fillRect(0,0,r,i),o.globalAlpha=1,o.globalCompositeOperation=`source-over`,a}function Ad(e,t,n,r=1){let i=e.width,a=e.height,o=e.getContext(`2d`).getImageData(0,0,i,a).data,s=md(i,a),c=s.getContext(`2d`),l=c.createImageData(i,a),u=l.data;for(let e=0;e<u.length;e+=4){let i=((o[e]*.299+o[e+1]*.587+o[e+2]*.114)/255)**r,a=Math.round((t+(n-t)*i)*255);u[e]=u[e+1]=u[e+2]=a,u[e+3]=255}return c.putImageData(l,0,0),s}function jd(e,t=512){let n=Math.min(t,e.width);if(n===e.width)return e;let r=md(n,n),i=r.getContext(`2d`);return i.imageSmoothingEnabled=!0,i.imageSmoothingQuality=`high`,i.drawImage(e,0,0,n,n),r}function Md(e,t,{repeat:n,nStr:r=1.2,rLo:i=.4,rHi:a=.9,rCurve:o=1,displacement:s=!1,aniso:c=8}={}){let l=jd(t,512),u={map:hd(e,{repeat:n,aniso:c}),normal:hd(vd(l,r),{repeat:n,srgb:!1,aniso:c}),rough:hd(Ad(l,i,a,o),{repeat:n,srgb:!1,aniso:c})};return s&&(u.height=hd(t,{repeat:n,srgb:!1,aniso:c})),u}function Nd(e=[4,4],t=`#0b4433`){return bd(`felt`+e+t,()=>{let n=Sd(640),r=Ed(Td(n,n,5,5,91),n,n,{lo:132,hi:210,curve:1.15});Od(r,{count:n*5,len:n*.03,width:1,light:.3,dark:.16,seed:3}),Od(r,{count:n*3,len:n*.05,width:1,light:.22,dark:.12,seed:8,angle:Math.PI/2});let i=r.getContext(`2d`);i.globalAlpha=.1;for(let e=0;e<26;e++){let t=Math.random()*n;i.strokeStyle=e%2?`#ffffff`:`#000000`,i.lineWidth=n*(.008+Math.random()*.02),i.beginPath(),i.moveTo(0,t),i.bezierCurveTo(n*.3,t+8,n*.6,t-10,n,t+3),i.stroke()}i.globalAlpha=1;let a=kd(r,t,.82),o=a.getContext(`2d`);return o.globalAlpha=.22,_d(o,n,n,24,`#000000`,.3,n*.22),_d(o,n,n,12,`#ffffff`,.14,n*.16),o.globalAlpha=1,gd(o,n,n,12),Md(a,r,{repeat:e,nStr:1.15,rLo:.82,rHi:.98,displacement:!0,aniso:16})})}function Pd(e,t){let n=t/2;e.lineCap=`round`;for(let r=-n;r<=t+n;r+=n)for(let i=-n;i<=t+n;i+=n){let a=i+Math.round(r/n)%2*(n/2);e.save(),e.translate(a,r),e.strokeStyle=`rgba(196, 156, 88, 0.55)`,e.lineWidth=t*.004;for(let n=0;n<4;n++){let r=n*Math.PI/2;e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(Math.cos(r+.5)*t*.085,Math.sin(r+.5)*t*.085,Math.cos(r)*t*.115,Math.sin(r)*t*.115),e.quadraticCurveTo(Math.cos(r-.5)*t*.085,Math.sin(r-.5)*t*.085,0,0),e.stroke()}e.fillStyle=`rgba(168, 120, 58, 0.28)`,e.beginPath(),e.arc(0,0,t*.028,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(214, 176, 104, 0.4)`,e.lineWidth=t*.0022,e.beginPath(),e.arc(0,0,t*.056,0,Math.PI*2),e.stroke(),e.fillStyle=`rgba(148, 100, 48, 0.3)`;for(let n=0;n<4;n++){let r=Math.PI/4+n*Math.PI/2,i=Math.cos(r)*t*.16,a=Math.sin(r)*t*.16;e.beginPath();for(let n=0;n<6;n++){let r=n/6*Math.PI*2;e.ellipse(i+Math.cos(r)*t*.014,a+Math.sin(r)*t*.014,t*.012,t*.006,r,0,Math.PI*2)}e.fill()}e.restore()}}function Fd(e=[7,7]){return bd(`carpet`+e,()=>{let t=Sd(1024),n=md(t,t),r=n.getContext(`2d`),i=r.createLinearGradient(0,0,t,t);i.addColorStop(0,`#3d1217`),i.addColorStop(.45,`#4c171b`),i.addColorStop(1,`#2b0b10`),r.fillStyle=i,r.fillRect(0,0,t,t),Pd(r,t);let a=Math.round(t/2),o=md(a,a),s=o.getContext(`2d`),c=s.createImageData(a,a),l=c.data,u=Cd(41);for(let e=0;e<l.length;e+=4){let t=u(),n=(t>.5?.09:.12)*255;l[e]=t>.5?255:0,l[e+1]=t>.5?220:0,l[e+2]=t>.5?180:0,l[e+3]=n}s.putImageData(c,0,0),r.imageSmoothingEnabled=!1,r.globalCompositeOperation=`overlay`,r.drawImage(o,0,0,t,t),r.globalCompositeOperation=`source-over`,r.imageSmoothingEnabled=!0,r.globalCompositeOperation=`overlay`,_d(r,t,t,26,`#000000`,.3,t*.16),_d(r,t,t,14,`#8a6a3a`,.12,t*.24),r.globalCompositeOperation=`source-over`,gd(r,t,t,10);let d=Dd(n,{blur:.6}),f=d.getContext(`2d`),p=Td(t,t,12,4,77);return f.globalCompositeOperation=`overlay`,f.globalAlpha=.55,f.drawImage(Ed(p,t,t,{lo:90,hi:200}),0,0),f.globalAlpha=1,f.globalCompositeOperation=`source-over`,Od(d,{count:t*2,len:6,width:1,light:.14,dark:.12,seed:12}),Md(n,d,{repeat:e,nStr:2.6,rLo:.9,rHi:1,displacement:!0,aniso:16})})}function Id(e=[1,1],t=!1){return bd(`wood`+e+t,()=>{let n=Sd(1024),r=md(n,n),i=r.getContext(`2d`),a=t?[`#40230f`,`#241206`,`#512c14`]:[`#82502a`,`#452611`,`#9a6533`],o=i.createLinearGradient(0,0,n,n);o.addColorStop(0,a[0]),o.addColorStop(.5,a[1]),o.addColorStop(1,a[2]),i.fillStyle=o,i.fillRect(0,0,n,n);let s=Cd(t?5:6),c=n*(.2+s()*.6),l=n*(.2+s()*.6);for(let e=0;e<90;e++){let t=e/90*n*1.5;i.strokeStyle=e%2?`rgba(0,0,0,${.02+s()*.045})`:`rgba(255,214,150,${.012+s()*.03})`,i.lineWidth=n*(.0016+s()*.0035),i.beginPath(),i.ellipse(c+Math.sin(e*.3)*n*.04,l,t,t*.55,.35,0,Math.PI*2),i.stroke()}for(let e=0;e<420;e++){let t=s()*n,r=n*(6e-4+s()*.0026),a=n*(.004+s()*.014);i.strokeStyle=s()>.5?`rgba(0,0,0,${.04+s()*.14})`:`rgba(255,214,160,${.02+s()*.07})`,i.lineWidth=r,i.beginPath();for(let r=0;r<=n;r+=n/48){let o=t+Math.sin(r/n*Math.PI*2+e*.7)*a;r===0?i.moveTo(o,r):i.lineTo(o,r)}i.stroke()}for(let e=0;e<2600;e++){let e=s()*n,t=s()*n,r=n*(.002+s()*.012);i.strokeStyle=`rgba(0,0,0,${.06+s()*.18})`,i.lineWidth=n*.0012,i.beginPath(),i.moveTo(e,t),i.lineTo(e+r*.2,t+r),i.stroke()}for(let e=0;e<5;e++){let e=s()*n,t=s()*n;i.strokeStyle=`rgba(0,0,0,${.18+s()*.22})`,i.lineWidth=n*.0016,i.beginPath(),i.moveTo(e,t);for(let r=0;r<24;r++)e+=(s()-.5)*n*.03,t+=n*.012,i.lineTo(e,t);i.stroke()}i.globalCompositeOperation=`overlay`,_d(i,n,n,18,`#ffffff`,.1,n*.2),_d(i,n,n,10,`#000000`,.14,n*.24),i.globalCompositeOperation=`source-over`,gd(i,n,n,6);let u=Dd(r,{blur:.4});return Od(u,{count:2600,len:n*.014,width:1,light:.12,dark:.2,seed:21,angle:Math.PI/2}),Md(r,u,{repeat:e,nStr:1.7,rLo:.22,rHi:.55,rCurve:1.4,displacement:!0,aniso:16})})}function Ld(e=[1,1]){return bd(`marble`+e,()=>{let t=Sd(1024),n=md(t,t),r=n.getContext(`2d`),i=r.createLinearGradient(0,0,t,t);i.addColorStop(0,`#f3efe5`),i.addColorStop(.45,`#ded7c7`),i.addColorStop(.75,`#f6f1e6`),i.addColorStop(1,`#d8d0bf`),r.fillStyle=i,r.fillRect(0,0,t,t);let a=Cd(13);r.lineCap=`round`;for(let e=0;e<90;e++){r.strokeStyle=a()>.28?`rgba(${46+a()*40},${44+a()*36},${40+a()*34},${.06+a()*.26})`:`rgba(255,255,255,${.1+a()*.3})`,r.lineWidth=t*(6e-4+a()*.0042),r.beginPath();let e=a()*t,n=-t*.05;for(r.moveTo(e,n);n<t*1.05;)e+=(a()-.5)*t*.08,n+=t*(.012+a()*.03),r.quadraticCurveTo(e+(a()-.5)*t*.06,n-t*.012,e,n);r.stroke()}for(let e=0;e<8;e++){let n=a()*t;r.strokeStyle=`rgba(70,66,60,${.1+a()*.14})`,r.lineWidth=t*(.004+a()*.01),r.beginPath(),r.moveTo(n,-20);for(let i=0;i<t+20;i+=t*.08)r.lineTo(n+Math.sin(i*.004+e)*t*.13+(a()-.5)*t*.03,i);r.stroke()}for(let e=0;e<5e3;e++){let e=a()*t,n=a()*t,i=.02+a()*.09;r.fillStyle=a()>.5?`rgba(255,255,255,${i})`:`rgba(90,84,74,${i})`,r.fillRect(e,n,1+a()*2,1+a()*2)}r.globalCompositeOperation=`overlay`,_d(r,t,t,16,`#b9b0a1`,.16,t*.22),r.globalCompositeOperation=`source-over`,gd(r,t,t,4);let o=Dd(n,{blur:.5}),s=o.getContext(`2d`);return s.globalAlpha=.4,s.drawImage(Ed(Td(t,t,9,3,5),t,t,{lo:90,hi:190}),0,0),s.globalAlpha=1,Md(n,o,{repeat:e,nStr:.7,rLo:.06,rHi:.26,aniso:16})})}function Rd(e=[1,1]){return bd(`brass`+e,()=>{let t=Sd(512),n=md(t,t),r=n.getContext(`2d`),i=r.createLinearGradient(0,0,t,0);i.addColorStop(0,`#8a6828`),i.addColorStop(.18,`#e8cc86`),i.addColorStop(.42,`#c9a555`),i.addColorStop(.62,`#f5e0a8`),i.addColorStop(.85,`#b8913f`),i.addColorStop(1,`#8a6828`),r.fillStyle=i,r.fillRect(0,0,t,t);let a=Cd(29);for(let e=0;e<900;e++){let e=a()*t;r.strokeStyle=a()>.5?`rgba(255,255,255,${.05+a()*.1})`:`rgba(0,0,0,${.04+a()*.09})`,r.lineWidth=.7,r.beginPath(),r.moveTo(0,e),r.lineTo(t,e+(a()-.5)*3),r.stroke()}let o=Td(t,t,4,4,61),s=md(t,t),c=s.getContext(`2d`).createImageData(t,t);for(let e=0;e<o.length;e++){let t=Math.max(0,Math.min(1,(o[e]-.45)*3)),n=e*4;c.data[n]=72,c.data[n+1]=92,c.data[n+2]=62,c.data[n+3]=t*170}s.getContext(`2d`).putImageData(c,0,0),r.drawImage(s,0,0);for(let e=0;e<60;e++){let e=a()*t,n=a()*t,i=t*(.02+a()*.14),o=a()*Math.PI;r.strokeStyle=`rgba(255,246,220,${.1+a()*.25})`,r.lineWidth=.6,r.beginPath(),r.moveTo(e,n),r.lineTo(e+Math.cos(o)*i,n+Math.sin(o)*i),r.stroke()}gd(r,t,t,5);let l=Dd(n,{blur:.35});return Od(l,{count:1200,len:t*.12,width:1,light:.08,dark:.1,seed:33,angle:0}),Md(n,l,{repeat:e,nStr:.85,rLo:.1,rHi:.46,aniso:16})})}function zd(e=[4,2]){return bd(`wallpaper`+e,()=>{let t=Sd(640),n=md(t,t),r=n.getContext(`2d`),i=r.createLinearGradient(0,0,0,t);i.addColorStop(0,`#12402f`),i.addColorStop(.5,`#0a2a21`),i.addColorStop(1,`#144634`),r.fillStyle=i,r.fillRect(0,0,t,t);let a=Cd(17);for(let e=0;e<t;e+=3)r.strokeStyle=`rgba(255,255,255,${.012+a()*.02})`,r.lineWidth=1,r.beginPath(),r.moveTo(0,e+.5),r.lineTo(t,e+.5),r.stroke(),r.strokeStyle=`rgba(0,0,0,${.02+a()*.03})`,r.beginPath(),r.moveTo(e+.5,0),r.lineTo(e+.5,t),r.stroke();let o=t/4;r.lineCap=`round`;for(let e=0;e<=t;e+=o)for(let n=0;n<=t;n+=o){let i=n+(e/o%2?o/2:0);r.save(),r.translate(i,e),r.rotate(Math.PI/4),r.strokeStyle=`rgba(206, 168, 96, 0.26)`,r.lineWidth=t*.0035,r.beginPath(),r.moveTo(0,-t*.045),r.bezierCurveTo(t*.036,-t*.024,t*.036,t*.024,0,t*.05),r.bezierCurveTo(-t*.036,t*.024,-t*.036,-t*.024,0,-t*.045),r.stroke(),r.strokeStyle=`rgba(226, 190, 118, 0.16)`,r.lineWidth=t*.0018,r.beginPath(),r.moveTo(0,-t*.045),r.lineTo(0,t*.05),r.stroke(),r.globalAlpha=.3,r.beginPath(),r.arc(0,0,t*.066,0,Math.PI*2),r.stroke(),r.globalAlpha=1,r.restore()}r.globalCompositeOperation=`overlay`,_d(r,t,t,12,`#000000`,.2,t*.3),r.globalCompositeOperation=`source-over`,gd(r,t,t,10);let s=Dd(n,{blur:.7});return Od(s,{count:1400,len:4,width:1,light:.06,dark:.08,seed:44,angle:Math.PI/4}),Md(n,s,{repeat:e,nStr:1,rLo:.78,rHi:.95})})}function Bd(e=[2,2],t=`#5a0f18`){return bd(`velvet`+e+t,()=>{let n=Sd(512),r=Ed(Td(n,n,28,4,71),n,n,{lo:96,hi:210,curve:1.2});Od(r,{count:n*4,len:8,width:1,light:.16,dark:.2,seed:51,angle:0});let i=kd(r,t,.86),a=i.getContext(`2d`),o=a.createLinearGradient(0,0,n*.6,n);return o.addColorStop(0,`rgba(255,255,255,0.16)`),o.addColorStop(.5,`rgba(0,0,0,0.05)`),o.addColorStop(1,`rgba(255,255,255,0.08)`),a.fillStyle=o,a.fillRect(0,0,n,n),gd(a,n,n,8),Md(i,r,{repeat:e,nStr:1.5,rLo:.6,rHi:.92,aniso:16})})}function Vd(e=[3,3],t=`#e9e4d8`){return bd(`tile`+e+t,()=>{let n=Sd(512),r=md(n,n),i=r.getContext(`2d`),a=md(n,n),o=a.getContext(`2d`),s=n/4,c=s*.055,l=Cd(9);i.fillStyle=`#8c8578`,i.fillRect(0,0,n,n),o.fillStyle=`#3a3a3a`,o.fillRect(0,0,n,n);for(let e=0;e<4;e++)for(let n=0;n<4;n++){let r=n*s,a=e*s,u=.94+l()*.06;i.fillStyle=t,i.globalAlpha=u,i.fillRect(r+c,a+c,s-c*2,s-c*2),i.globalAlpha=1;let d=r+s*(.2+l()*.6),f=a+s*(.2+l()*.6),p=i.createRadialGradient(d,f,0,d,f,s*.55);p.addColorStop(0,`rgba(255,255,255,0.35)`),p.addColorStop(1,`rgba(255,255,255,0)`),i.fillStyle=p,i.fillRect(r+c,a+c,s-c*2,s-c*2),o.fillStyle=`#e6e6e6`,o.fillRect(r+c,a+c,s-c*2,s-c*2)}for(let e=0;e<900;e++){let e=l()*n,t=l()*n;i.fillStyle=`rgba(0,0,0,${.02+l()*.05})`,i.fillRect(e,t,1,1)}return gd(i,n,n,4),Md(r,a,{repeat:e,nStr:1.1,rLo:.08,rHi:.7,aniso:16})})}function Hd(e=[2,2],t=`#d8d2c4`){return bd(`plaster`+e+t,()=>{let n=Sd(512),r=Ed(Td(n,n,7,5,23),n,n,{lo:120,hi:205});Od(r,{count:1500,len:5,width:1,light:.12,dark:.12,seed:24});let i=kd(r,t,.7),a=i.getContext(`2d`);return a.globalCompositeOperation=`overlay`,_d(a,n,n,10,`#000000`,.12,n*.25),a.globalCompositeOperation=`source-over`,gd(a,n,n,6),Md(i,r,{repeat:e,nStr:1,rLo:.82,rHi:.95})})}function Ud(e=[3,3],t=`#171a22`){return bd(`fabric`+e+t,()=>{let n=Sd(512),r=md(n,n),i=r.getContext(`2d`);i.fillStyle=`#8a8a8a`,i.fillRect(0,0,n,n),i.strokeStyle=`rgba(255,255,255,0.5)`,i.lineWidth=1.2;for(let e=-n;e<n*2;e+=4)i.beginPath(),i.moveTo(e,0),i.lineTo(e+n,n),i.stroke();i.strokeStyle=`rgba(0,0,0,0.35)`;for(let e=-n;e<n*2;e+=8)i.beginPath(),i.moveTo(e+2,0),i.lineTo(e+2+n,n),i.stroke();Od(r,{count:1600,len:4,width:1,light:.12,dark:.14,seed:41});let a=kd(r,t,.8),o=a.getContext(`2d`);return o.globalCompositeOperation=`overlay`,_d(o,n,n,8,`#ffffff`,.08,n*.3),o.globalCompositeOperation=`source-over`,gd(o,n,n,6),Md(a,r,{repeat:e,nStr:1.2,rLo:.72,rHi:.94,aniso:16})})}function Wd(e=[1,1],t=`#d9a985`){return bd(`skin`+e+t,()=>{let n=Sd(512),r=Ed(Td(n,n,9,4,53),n,n,{lo:148,hi:186}),i=r.getContext(`2d`),a=Cd(57);for(let e=0;e<n*6;e++){let e=a()*n,t=a()*n;i.fillStyle=`rgba(0,0,0,${.08+a()*.16})`,i.beginPath(),i.arc(e,t,.6+a()*.9,0,Math.PI*2),i.fill()}i.strokeStyle=`rgba(0,0,0,0.06)`,i.lineWidth=1;for(let e=0;e<40;e++){let e=a()*n,t=a()*n;i.beginPath(),i.moveTo(e,t),i.quadraticCurveTo(e+8,t+2,e+16+a()*10,t+(a()-.5)*6),i.stroke()}let o=kd(r,t,.62),s=o.getContext(`2d`);return s.globalCompositeOperation=`soft-light`,_d(s,n,n,10,`#c0483c`,.22,n*.2),s.globalCompositeOperation=`source-over`,gd(s,n,n,3),Md(o,r,{repeat:e,nStr:.6,rLo:.44,rHi:.66,aniso:8})})}function Gd(e){return bd(`chip`+e,()=>{let t=md(256,256),n=t.getContext(`2d`);n.save(),n.translate(128,128);for(let t=0;t<16;t++)n.beginPath(),n.moveTo(0,0),n.arc(0,0,124,t*Math.PI/8,(t+1)*Math.PI/8),n.closePath(),n.fillStyle=t%2?`#f4efe2`:e,n.fill();return n.beginPath(),n.arc(0,0,82,0,Math.PI*2),n.fillStyle=e,n.fill(),n.lineWidth=6,n.strokeStyle=`rgba(255,255,255,0.55)`,n.stroke(),n.beginPath(),n.arc(0,0,66,0,Math.PI*2),n.fillStyle=`rgba(0,0,0,0.16)`,n.fill(),n.restore(),gd(n,256,256,10),hd(t,{aniso:16})})}var Kd=`#1b1b1d`,qd=`#b3242b`;function Jd(e,t,n){let r=n/100;if(e.beginPath(),t===1)e.moveTo(0,46*r),e.bezierCurveTo(-52*r,6*r,-38*r,-46*r,0,-20*r),e.bezierCurveTo(38*r,-46*r,52*r,6*r,0,46*r);else if(t===2)e.moveTo(0,-48*r),e.lineTo(40*r,0),e.lineTo(0,48*r),e.lineTo(-40*r,0);else if(t===0)e.moveTo(0,48*r),e.bezierCurveTo(-16*r,26*r,-48*r,16*r,-48*r,-8*r),e.bezierCurveTo(-48*r,-34*r,-16*r,-38*r,0,-12*r),e.bezierCurveTo(16*r,-38*r,48*r,-34*r,48*r,-8*r),e.bezierCurveTo(48*r,16*r,16*r,26*r,0,48*r);else{let t=22*r;for(let n=0;n<3;n++){let i=-Math.PI/2+n*Math.PI*2/3;e.moveTo(Math.cos(i)*20*r+t,Math.sin(i)*20*r+0),e.arc(Math.cos(i)*20*r,Math.sin(i)*20*r,t,0,Math.PI*2)}e.moveTo(0,52*r),e.bezierCurveTo(-4*r,26*r,-12*r,18*r,-12*r,18*r),e.lineTo(12*r,18*r),e.bezierCurveTo(12*r,18*r,4*r,26*r,0,52*r)}e.closePath(),e.fill()}var Yd={11:`J`,12:`Q`,13:`K`,14:`A`},Xd={2:[[50,26],[50,74]],3:[[50,24],[50,50],[50,76]],4:[[30,26],[70,26],[30,74],[70,74]],5:[[30,26],[70,26],[50,50],[30,74],[70,74]],6:[[30,24],[70,24],[30,50],[70,50],[30,76],[70,76]],7:[[30,24],[70,24],[50,37],[30,50],[70,50],[30,76],[70,76]],8:[[30,22],[70,22],[50,36],[30,50],[70,50],[50,64],[30,78],[70,78]],9:[[30,20],[70,20],[30,40],[70,40],[50,50],[30,60],[70,60],[30,80],[70,80]],10:[[30,19],[70,19],[50,30],[30,41],[70,41],[30,59],[70,59],[50,70],[30,81],[70,81]]};function Zd(e,t){return bd(`card${e}-${t}`,()=>{let n=md(420,588),r=n.getContext(`2d`),i=t===1||t===2?qd:Kd;r.fillStyle=`#fbf7ec`,r.fillRect(0,0,420,588);let a=r.createLinearGradient(0,0,420,588);a.addColorStop(0,`rgba(255,255,255,0.75)`),a.addColorStop(.45,`rgba(255,255,255,0)`),a.addColorStop(1,`rgba(120,110,90,0.13)`),r.fillStyle=a,r.fillRect(0,0,420,588),r.strokeStyle=`rgba(60,55,45,0.28)`,r.lineWidth=2,r.strokeRect(8,8,404,572);let o=Yd[e]||String(e);if(r.fillStyle=i,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`600 54px "Cormorant Garamond", Georgia, serif`,r.fillText(o,44,52),r.save(),r.translate(44,100),Jd(r,t,30),r.restore(),r.save(),r.translate(376,536),r.rotate(Math.PI),r.fillText(o,0,0),r.restore(),r.save(),r.translate(376,488),r.rotate(Math.PI),Jd(r,t,30),r.restore(),e>=11&&e<=13){r.strokeStyle=`rgba(160, 120, 45, 0.85)`,r.lineWidth=3,r.strokeRect(104,74,212,440),r.strokeStyle=`rgba(160, 120, 45, 0.4)`,r.lineWidth=1.2,r.strokeRect(114,84,192,420),r.fillStyle=`rgba(198, 160, 88, 0.1)`,r.fillRect(114,84,192,420);let e=e=>{r.save(),r.translate(210,294),e&&r.rotate(Math.PI),r.fillStyle=t===1||t===2?`rgba(150, 34, 40, 0.85)`:`rgba(28, 38, 66, 0.85)`,r.beginPath(),r.moveTo(-88,18),r.quadraticCurveTo(-70,-92,0,-100),r.quadraticCurveTo(70,-92,88,18),r.quadraticCurveTo(0,44,-88,18),r.fill(),r.strokeStyle=`rgba(205, 168, 92, 0.9)`,r.lineWidth=3,r.stroke(),r.fillStyle=`rgba(214, 176, 92, 0.95)`,r.beginPath(),r.moveTo(-44,-108),r.lineTo(-44,-146),r.lineTo(-22,-126),r.lineTo(0,-156),r.lineTo(22,-126),r.lineTo(44,-146),r.lineTo(44,-108),r.closePath(),r.fill(),r.strokeStyle=`rgba(120, 88, 30, 0.9)`,r.lineWidth=1.6,r.stroke(),r.fillStyle=`#f0d5b6`,r.beginPath(),r.arc(0,-72,30,0,Math.PI*2),r.fill(),r.strokeStyle=`rgba(90, 60, 30, 0.6)`,r.lineWidth=1.4,r.stroke(),r.fillStyle=i,r.font=`600 22px "Cormorant Garamond", Georgia, serif`,r.fillText(o,0,34),r.restore()};e(!1),e(!0),r.save(),r.translate(210,294),Jd(r,t,46),r.restore()}else if(e===14)r.save(),r.translate(210,294),Jd(r,t,190),r.restore();else{let n=Xd[e]||[];for(let[e,i]of n){let n=120+e/100*180,a=100+i/100*388;r.save(),r.translate(n,a),i>55&&r.rotate(Math.PI),Jd(r,t,52),r.restore()}}r.strokeStyle=`rgba(90, 80, 60, 0.12)`,r.lineWidth=1;for(let e=0;e<120;e++){let e=Math.random()*588;r.beginPath(),r.moveTo(Math.random()*420*.6,e),r.lineTo(Math.random()*420*.6+126,e+(Math.random()-.5)*6),r.stroke()}return gd(r,420,588,6),hd(n,{aniso:16})})}function Qd(){return bd(`cardback`,()=>{let e=md(420,588),t=e.getContext(`2d`),n=t.createRadialGradient(210,294,20,210,294,588*.7);n.addColorStop(0,`#8e1f25`),n.addColorStop(1,`#4d0d12`),t.fillStyle=n,t.fillRect(0,0,420,588),t.strokeStyle=`rgba(230, 200, 140, 0.55)`,t.lineWidth=3,t.strokeRect(14,14,392,560),t.lineWidth=1,t.strokeRect(24,24,372,540),t.save(),t.beginPath(),t.rect(30,30,360,528),t.clip(),t.strokeStyle=`rgba(226, 197, 138, 0.34)`,t.lineWidth=2;for(let e=-588;e<1008;e+=34)t.beginPath(),t.moveTo(e,0),t.lineTo(e+588,588),t.stroke(),t.beginPath(),t.moveTo(e+588,0),t.lineTo(e,588),t.stroke();t.strokeStyle=`rgba(246, 226, 180, 0.5)`,t.lineWidth=6;for(let e=-588;e<1008;e+=136)t.beginPath(),t.moveTo(e,0),t.lineTo(e+588,588),t.stroke();return t.restore(),t.save(),t.translate(210,294),t.strokeStyle=`rgba(244, 220, 165, 0.75)`,t.lineWidth=3,t.beginPath(),t.arc(0,0,92,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,78,0,Math.PI*2),t.stroke(),t.fillStyle=`rgba(244, 220, 165, 0.9)`,t.font=`600 34px "Cormorant Garamond", Georgia, serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`CR`,0,2),t.font=`500 13px "Inter", sans-serif`,t.fillText(`MONTE CARLO`,0,34),t.restore(),gd(t,420,588,8),hd(e,{aniso:16})})}var $d={1:[[.5,.5]],2:[[.28,.28],[.72,.72]],3:[[.26,.26],[.5,.5],[.74,.74]],4:[[.28,.28],[.72,.28],[.28,.72],[.72,.72]],5:[[.26,.26],[.74,.26],[.5,.5],[.26,.74],[.74,.74]],6:[[.28,.24],[.72,.24],[.28,.5],[.72,.5],[.28,.76],[.72,.76]]};function ef(e){return bd(`die`+e,()=>{let t=md(256,256),n=t.getContext(`2d`),r=n.createRadialGradient(89.6,76.8,10,128,128,204.8);r.addColorStop(0,`#fffdf6`),r.addColorStop(.7,`#f0e9d8`),r.addColorStop(1,`#d8cfba`),n.fillStyle=r,n.fillRect(0,0,256,256),n.strokeStyle=`rgba(120,105,80,0.35)`,n.lineWidth=6,n.strokeRect(3,3,250,250);for(let[t,r]of $d[e]){let e=t*256,i=r*256,a=n.createRadialGradient(e-5,i-6,2,e,i,21);a.addColorStop(0,`#2b2b2b`),a.addColorStop(1,`#08080a`),n.fillStyle=a,n.beginPath(),n.arc(e,i,21,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(255,255,255,0.18)`,n.lineWidth=2,n.beginPath(),n.arc(e,i+2,19,.2,Math.PI-.2),n.stroke()}return gd(n,256,256,7),hd(t,{aniso:8})})}function tf(e,t,n=37){return bd(`numring`+e.join(`,`)+n,()=>{let r=2048,i=md(r,200),a=i.getContext(`2d`);a.fillStyle=`#0b0b0c`,a.fillRect(0,0,r,200);let o=r/n;for(let r=0;r<n;r++){let n=e[r],i=t.has(n);a.fillStyle=n===0?`#0d6b3d`:i?`#a81f1a`:`#111114`,a.fillRect(r*o,0,o,200),a.strokeStyle=`rgba(0,0,0,0.8)`,a.lineWidth=3,a.strokeRect(r*o,0,o,200),a.save(),a.translate(r*o+o/2,100),a.rotate(Math.PI/2),a.fillStyle=`#f6efdc`,a.font=`600 74px "Cormorant Garamond", Georgia, serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(String(n),0,0),a.restore(),a.fillStyle=`rgba(224, 190, 118, 0.8)`,a.fillRect(r*o,190,4,10)}return hd(i,{aniso:16})})}function nf(e,t,n,r,i){e.save(),e.translate(n,r);let a=i/100;switch(e.textAlign=`center`,e.textBaseline=`middle`,t){case`seven`:{let t=e.createLinearGradient(-30*a,-40*a,30*a,40*a);t.addColorStop(0,`#ffd76b`),t.addColorStop(.5,`#c8311f`),t.addColorStop(1,`#7c1109`),e.fillStyle=t,e.font=`700 ${92*a}px "Cormorant Garamond", Georgia, serif`,e.strokeStyle=`#5a0d07`,e.lineWidth=4*a,e.fillText(`7`,0,0),e.strokeText(`7`,0,0);break}case`bar`:e.fillStyle=`#141414`,e.fillRect(-44*a,-20*a,88*a,40*a),e.strokeStyle=`#e5c67d`,e.lineWidth=3*a,e.strokeRect(-44*a,-20*a,88*a,40*a),e.fillStyle=`#f2d791`,e.font=`700 ${30*a}px "Inter", sans-serif`,e.fillText(`BAR`,0,2*a);break;case`bell`:e.fillStyle=`#d9a628`,e.beginPath(),e.moveTo(-34*a,26*a),e.quadraticCurveTo(-30*a,-34*a,0,-38*a),e.quadraticCurveTo(30*a,-34*a,34*a,26*a),e.closePath(),e.fill(),e.fillStyle=`#a87a14`,e.fillRect(-38*a,26*a,76*a,9*a),e.beginPath(),e.arc(0,44*a,9*a,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255,255,255,0.5)`,e.beginPath(),e.ellipse(-14*a,-14*a,7*a,15*a,-.4,0,Math.PI*2),e.fill();break;case`cherry`:e.strokeStyle=`#2f6b2a`,e.lineWidth=5*a,e.beginPath(),e.moveTo(-16*a,6*a),e.quadraticCurveTo(0,-34*a,24*a,-40*a),e.stroke();for(let[t,n,r]of[[-16,22,20],[18,16,19]]){let i=e.createRadialGradient(t*a-6*a,n*a-6*a,2,t*a,n*a,r*a);i.addColorStop(0,`#ff6b6b`),i.addColorStop(1,`#a5121b`),e.fillStyle=i,e.beginPath(),e.arc(t*a,n*a,r*a,0,Math.PI*2),e.fill()}break;case`diamond`:{let t=e.createLinearGradient(-30*a,-40*a,30*a,40*a);t.addColorStop(0,`#ffffff`),t.addColorStop(.45,`#8fd8ef`),t.addColorStop(1,`#2b7fbe`),e.fillStyle=t,e.beginPath(),e.moveTo(0,-46*a),e.lineTo(38*a,0),e.lineTo(0,46*a),e.lineTo(-38*a,0),e.closePath(),e.fill(),e.strokeStyle=`rgba(255,255,255,0.7)`,e.lineWidth=2*a,e.stroke();break}case`crown`:e.fillStyle=`#e7c264`,e.beginPath(),e.moveTo(-46*a,28*a),e.lineTo(-46*a,-22*a),e.lineTo(-23*a,2*a),e.lineTo(0,-34*a),e.lineTo(23*a,2*a),e.lineTo(46*a,-22*a),e.lineTo(46*a,28*a),e.closePath(),e.fill(),e.strokeStyle=`#8a6414`,e.lineWidth=2.5*a,e.stroke(),e.fillStyle=`#b3242b`,e.beginPath(),e.arc(0,12*a,6*a,0,Math.PI*2),e.fill();break;case`star`:e.fillStyle=`#f0c95a`,e.beginPath();for(let t=0;t<10;t++){let n=t%2?20*a:46*a,r=-Math.PI/2+t*Math.PI/5;e[t?`lineTo`:`moveTo`](Math.cos(r)*n,Math.sin(r)*n)}e.closePath(),e.fill();break;default:e.fillStyle=`#b3242b`,e.font=`700 ${60*a}px "Cormorant Garamond", Georgia, serif`,e.fillText(String(t),0,0)}e.restore()}var rf={1:{c:`#efe9dc`,s:`#2f6fb3`,ct:`#1b1b1b`},5:{c:`#bf2f27`,s:`#f7f2e4`,ct:`#fff8ea`},10:{c:`#1f5fae`,s:`#f7f2e4`,ct:`#fff8ea`},25:{c:`#1c7f4c`,s:`#f7f2e4`,ct:`#fff8ea`},100:{c:`#22222a`,s:`#f7f2e4`,ct:`#fff8ea`},500:{c:`#6d3a8d`,s:`#f7f2e4`,ct:`#fff8ea`},1e3:{c:`#d9772a`,s:`#2b1a0a`,ct:`#2b1608`}},af=new J(.034,.034,.008,40),of=new Map;function sf(e){if(!of.has(e)){let t=rf[e]||rf[10],n=new Y({map:Gd(t.c),roughness:.52,metalness:.04,envMapIntensity:.55}),r=new Y({color:new wn(t.c),roughness:.6,metalness:.05});r.color.multiplyScalar(.8),of.set(e,[r,n,n])}return of.get(e)}function cf(e){let t=new K(af,sf(e));return t.castShadow=!0,t.receiveShadow=!0,t.userData.value=e,t}var lf=(e,t)=>e+Math.random()*(t-e),uf=e=>Math.round(e*100)/100,df=e=>(Math.round(e*100)/100).toLocaleString(`de-DE`,{minimumFractionDigits:0,maximumFractionDigits:2})+` €`,ff=null;function pf(){return ff||(ff=new q(.092,.129,.006)),ff}var mf=new Y({color:0xfdf9ef,roughness:.72}),hf=new Y({map:Qd(),roughness:.55,metalness:.02}),gf=new Map;function _f(e){let t=e.r+`-`+e.s;return gf.has(t)||gf.set(t,new Y({map:Zd(e.r,e.s),roughness:.62,metalness:0})),gf.get(t)}function vf(e,t=!0){let n=new K(pf(),[mf,mf,mf,mf,t?_f(e):hf,t?hf:_f(e)]);return n.castShadow=!0,n.receiveShadow=!0,n.rotation.x=-Math.PI/2,n}function yf(e,t){e.material[4]=_f(t),e.material[5]=hf}var Z=new Y({color:0xd9b164,metalness:1,roughness:.24,envMapIntensity:1.1}),bf=new Y({color:9071156,metalness:1,roughness:.42,envMapIntensity:.9});function xf(e,{w:t=1,h:n=.25,size:r=110,color:i=`#e8cd90`,bg:a=`#0b1a15`,font:o=`500 AQ`}={}){let s=1024,c=Math.max(64,Math.round(s*n/t)),l=md(s,c),u=l.getContext(`2d`);a&&(u.fillStyle=a,u.fillRect(0,0,s,c)),u.fillStyle=i,u.textAlign=`center`,u.textBaseline=`middle`,u.font=`500 ${s/1024*r}px "Cormorant Garamond", Georgia, serif`,u.letterSpacing=`10px`,u.fillText(e.toUpperCase(),s/2,c/2+2),gd(u,s,c,6);let d=new Y({map:hd(l,{aniso:16}),roughness:.44,metalness:.3});return new K(new uo(t,n),d)}function Sf({w:e=2.2,d:t=1.4,h:n=.86,feltTex:r,woodTex:i}){let a=new G,o=i.map.clone();o.repeat.set(3,2),o.needsUpdate=!0;let s=i.normal.clone();s.repeat.set(3,2),s.needsUpdate=!0;let c=i.rough.clone();c.repeat.set(3,2),c.needsUpdate=!0;let l=new K(new q(e,n,t),new Y({map:o,normalMap:s,roughnessMap:c,roughness:.34,metalness:.02,envMapIntensity:.5}));l.position.y=n/2,l.castShadow=!0,l.receiveShadow=!0,a.add(l);let u=new K(new uo(e-.04,t-.04),new Y({map:r.map,normalMap:r.normal,roughnessMap:r.rough,roughness:.94,metalness:0}));u.rotation.x=-Math.PI/2,u.position.y=n+.001,u.receiveShadow=!0,a.add(u);let d=new Y({color:3807762,roughness:.62,metalness:.03}),f=.05,p=.09,m=[[e+.12,f,p,0,n+.018,t/2+.02],[e+.12,f,p,0,n+.018,-t/2-.02],[p,f,t+.14,-e/2-.02,n+.018,0],[p,f,t+.14,e/2+.02,n+.018,0]];for(let[e,t,n,r,i,o]of m){let s=new K(new q(e,t,n),d);s.position.set(r,i,o),s.castShadow=!0,s.receiveShadow=!0,a.add(s)}for(let[r,i,o,s]of[[e+.03,.018,0,(t+.03)/2],[e+.03,.018,0,-(t+.03)/2],[.018,t+.03,(e+.03)/2,0],[.018,t+.03,-(e+.03)/2,0]]){let e=new K(new q(r,.007,i),Z);e.position.set(o,n+.008,s),a.add(e)}return{group:a,topY:n+.002,body:l}}function Cf(e,{x:t,y:n,z:r,target:i,intensity:a=55,angle:o=.62,color:s=0xffd8a8,shadow:c=!0,penumbra:l=.6}){let u=new ds(s,a,16,o,l,1.6);return u.position.set(t,n,r),u.target.position.set(i[0],i[1],i[2]),u.castShadow=c,c&&(u.shadow.mapSize.set(1024,1024),u.shadow.bias=-.0016,u.shadow.normalBias=.02,u.shadow.camera.near=.6,u.shadow.camera.far=16),e.add(u,u.target),u}function wf(e=.05,t=0xffe4b0){return new K(new po(e,14,10),new Y({color:t,emissive:t,emissiveIntensity:2.2,roughness:.3,metalness:0}))}function Tf(e=0xffcf94,t=1.4,n=.35){let r=md(128,128),i=r.getContext(`2d`),a=typeof e==`number`?`#`+e.toString(16).padStart(6,`0`):e,o=i.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,a),o.addColorStop(.35,a),o.addColorStop(1,`rgba(0,0,0,0)`),i.globalAlpha=n,i.fillStyle=o,i.fillRect(0,0,128,128);let s=new Kr(new Mr({map:hd(r),transparent:!0,depthWrite:!1,blending:2}));return s.scale.set(t,t,1),s}function Ef(){let e=[];for(let t=0;t<4;t++)for(let n=2;n<=14;n++)e.push({r:n,s:t});for(let t=e.length-1;t>0;t--){let n=Math.random()*(t+1)|0;[e[t],e[n]]=[e[n],e[t]]}return e}var Df=e=>e.r===14?11:e.r>=10?10:e.r;function Of(e){let t=0,n=0;for(let r of e)t+=Df(r),r.r===14&&n++;for(;t>21&&n>0;)t-=10,n--;return{t,soft:n>0}}var kf={w:34,d:28,h:7.6};function Af(e){let t=Id([2,2],!0),n=Fd([8,7]),r=Ld([2,2]),i=zd([5,2]),a=Rd([3,3]),o=new Y({map:t.map,normalMap:t.normal,roughnessMap:t.rough,roughness:.4,metalness:.03}),s=new Eo({map:r.map,normalMap:r.normal,roughnessMap:r.rough,color:0xcfc8ba,roughness:.3,metalness:.05,clearcoat:.28,clearcoatRoughness:.3,envMapIntensity:.5}),c=new Y({map:i.map,normalMap:i.normal,normalScale:new U(1.25,1.25),roughnessMap:i.rough,roughness:.92,metalness:.02}),l=new Y({map:a.map,normalMap:a.normal,normalScale:new U(.9,.9),roughnessMap:a.rough,metalness:1,roughness:.24,envMapIntensity:1.4}),u=new Y({map:a.map,normalMap:a.normal,roughnessMap:a.rough,color:9345652,metalness:1,roughness:.62,envMapIntensity:.85}),d=new Y({map:t.map,normalMap:t.normal,roughnessMap:t.rough,roughness:.42,metalness:.04}),f=new $r({color:525829}),p=new Y({color:989462,roughness:.92,metalness:.04}),m=new Y({color:2823184,roughness:.7,metalness:.02}),h=new $r({map:(()=>{let e=md(128,128),t=e.getContext(`2d`),n=t.createRadialGradient(64,64,5.12,64,64,64);return n.addColorStop(0,`rgba(0,0,0,0.9)`),n.addColorStop(.52,`rgba(0,0,0,0.44)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),hd(e,{srgb:!1,aniso:2})})(),color:0,transparent:!0,opacity:.7,depthWrite:!1,toneMapped:!1}),g=(()=>{let e=md(32,32),t=e.getContext(`2d`),n=t.createRadialGradient(16,16,0,16,16,16);return n.addColorStop(0,`rgba(255,246,224,1)`),n.addColorStop(.45,`rgba(255,236,196,0.5)`),n.addColorStop(1,`rgba(255,230,180,0)`),t.fillStyle=n,t.fillRect(0,0,32,32),hd(e,{srgb:!1,aniso:1})})(),_=new Y({map:n.map,color:9140840,normalMap:n.normal,normalScale:new U(1.35,1.35),roughnessMap:n.rough,roughness:.97,metalness:0}),v=n.height&&n.height.isTexture?n.height:null;v?(_.displacementMap=v,_.displacementScale=.035,_.displacementBias=-.0175):(_.bumpMap=n.normal,_.bumpScale=.12);let y=new K(new uo(kf.w,kf.d,160,130),_);y.rotation.x=-Math.PI/2,y.receiveShadow=!0,e.add(y);let b=new Y({color:1776152,roughness:.28,metalness:.1});for(let[t,n,r,i]of[[kf.w,1.6,0,kf.d/2-.8],[kf.w,1.6,0,-kf.d/2+.8],[1.6,kf.d,kf.w/2-.8,0],[1.6,kf.d,-kf.w/2+.8,0]]){let a=new K(new q(t,.02,n),b);a.position.set(r,.011,i),a.receiveShadow=!0,e.add(a)}let x=new K(new uo(kf.w,kf.d),p);x.rotation.x=Math.PI/2,x.position.y=kf.h+.22,e.add(x);let S=new Y({color:726033,roughness:.84,metalness:.08}),C=[-17,-12,-6,0,6,12,17],w=[-14,-10,-6.6,-3.3,0,3.3,6.6,10,14],T=new Si(new q(1,1,1),S,C.length+w.length);{let e=new Ut,t=new yt,n=0;for(let r of C)e.compose(new W(r,kf.h+.11,0),t,new W(.1,.22,kf.d)),T.setMatrixAt(n++,e);for(let r of w)e.compose(new W(0,kf.h+.11,r),t,new W(kf.w,.22,.1)),T.setMatrixAt(n++,e);T.instanceMatrix.needsUpdate=!0}e.add(T);let E=new Y({color:660497,roughness:.75,metalness:.14});for(let t=-12;t<=12;t+=6){let n=new K(new q(.5,.5,kf.d),E);n.position.set(t,kf.h-.26,0),n.castShadow=!0,e.add(n);let r=new K(new q(.54,.03,kf.d),l);r.position.set(t,kf.h-.52,0),e.add(r)}for(let t=-10;t<=10;t+=6.6){let n=new K(new q(kf.w,.4,.34),E);n.position.set(0,kf.h-.22,t),e.add(n)}let D=new G;e.add(D);function O(e,t,n,r){let i=new G;i.position.set(t,0,n),i.rotation.y=r;let a=new K(new uo(e,kf.h-1.5),c);a.position.set(0,1.5+(kf.h-1.5)/2,0),a.receiveShadow=!0,i.add(a);let p=Id([8,1],!0),m=new K(new q(e,1.5,.18),new Y({map:p.map,normalMap:p.normal,roughnessMap:p.rough,roughness:.38,metalness:.04}));m.position.set(0,.75,.09),m.receiveShadow=!0,i.add(m);let h=new K(new q(e,.09,.26),l);h.position.set(0,1.5,.11),i.add(h);let g=new K(new q(e,.24,.24),o);g.position.set(0,.12,.11),i.add(g);let _=new K(new q(e,.22,.3),l);_.position.set(0,kf.h-.12,.12),i.add(_);let v=Math.max(2,Math.round(e/2.8)),y=e/v,b=[],x=[];for(let t=0;t<v;t++){let n=-e/2+y*(t+.5),r=Math.min(y-.46,1.9),i=.66,a=.62;b.push([n,1,r+.14,.1,.035]),b.push([n,a-i/2-.05,r+.14,.1,.035]),b.push([n-r/2-.05,a,.1,i,.035]),b.push([n+r/2+.05,a,.1,i,.035]),x.push([n,1.058,r+.16,.022,.012]),x.push([n,a-i/2-.108,r+.16,.022,.012])}let S=new Si(new q(1,1,1),d,b.length),C=new Si(new q(1,1,1),f,x.length);{let e=new Ut,t=new yt;b.forEach(([n,r,i,a,o],s)=>{e.compose(new W(n,r,.19),t,new W(i,a,o)),S.setMatrixAt(s,e)}),x.forEach(([n,r,i,a,o],s)=>{e.compose(new W(n,r,.196),t,new W(i,a,o)),C.setMatrixAt(s,e)}),S.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0}i.add(S,C);let w=Math.max(2,Math.round(e/4.2));for(let t=0;t<=w;t++){let n=-e/2+t*e/w,r=new K(new q(.5,kf.h,.34),s);r.position.set(n,kf.h/2,.17),r.castShadow=!0,r.receiveShadow=!0,i.add(r);let a=new K(new q(.62,.1,.42),l);a.position.set(n,kf.h-.55,.19),i.add(a);let o=new K(new q(.62,.12,.42),l);o.position.set(n,.32,.19),i.add(o);let c=new K(new q(.64,.035,.44),u);c.position.set(n,.27,.19),i.add(c);let d=new K(new q(.64,.03,.44),u);d.position.set(n,kf.h-.61,.19),i.add(d)}D.add(i)}O(kf.w,0,-kf.d/2,0),O(kf.w,0,kf.d/2,Math.PI),O(kf.d,-kf.w/2,0,Math.PI/2),O(kf.d,kf.w/2,0,-Math.PI/2);let k=new lo(.055,0),A=new Eo({color:0xfff4dd,metalness:.1,roughness:.05,envMapIntensity:2.4,transparent:!0,opacity:.55,clearcoat:1,clearcoatRoughness:.05,depthWrite:!1,flatShading:!0}),j=[];function M(t,n,r=1){let i=new G;i.position.set(t,kf.h-.4,n),i.scale.setScalar(r);let a=new K(new J(.035,.035,1.5,10),l);a.position.y=-.75,i.add(a);let o=new K(new J(.24,.3,.12,16),l);o.position.y=-.02,i.add(o);let s=[{r:.95,y:-1.5,bulbs:10},{r:.6,y:-2.05,bulbs:7}],c=!0;for(let e of s){let t=new K(new mo(e.r,.035,8,60),l);t.rotation.x=Math.PI/2,t.position.y=e.y,i.add(t);for(let t=0;t<e.bulbs;t++){let n=t/e.bulbs*Math.PI*2,r=Math.cos(n)*e.r,a=Math.sin(n)*e.r,o=new K(new J(.018,.018,.3,6),l);o.position.set(r*.9,e.y+.14,a*.9),i.add(o);let s=wf(.055);s.position.set(r,e.y+.32,a),i.add(s);let c=Tf(0xffd9a0,.36,.22);c.position.copy(s.position),i.add(c)}c&&(c=!1)}let u=new Si(k,A,64),d=new Ut;for(let e=0;e<64;e++){let t=Math.random()*Math.PI*2,n=.35+Math.random()*.75,r=-1.65-Math.random()*.7;d.makeTranslation(Math.cos(t)*n,r,Math.sin(t)*n),u.setMatrixAt(e,d)}u.instanceMatrix.needsUpdate=!0,i.add(u);let f=new Si(new Ui(.032,.13,5),A,34);for(let e=0;e<34;e++){let t=e/34*Math.PI*2+.4,n=.5+e%3*.26,r=-1.55-e%5*.16;d.compose(new W(Math.cos(t)*n,r,Math.sin(t)*n),new yt().setFromAxisAngle(new W(1,0,0),Math.PI),new W(1,1,1)),f.setMatrixAt(e,d)}f.instanceMatrix.needsUpdate=!0,i.add(f);let p=new ps(0xffc98a,9,18,2);return p.position.y=-1.7,p.castShadow=!1,i.add(p),j.push(p),e.add(i),i}M(0,.5,1),M(-10.5,-4,.82),M(10.5,-4,.82);for(let t of[{x:0,z:1.6,y:5.2,shadow:!0},{x:-6.1,z:1,y:4.9,shadow:!0},{x:6.1,z:1,y:4.9,shadow:!0},{x:11.6,z:-9.4,y:4.6,shadow:!1},{x:-11.6,z:-9.4,y:4.6,shadow:!1}]){Cf(e,{x:t.x,y:t.y,z:t.z,target:[t.x,.95,t.z],intensity:t.shadow?52:40,angle:.52,penumbra:.75,shadow:t.shadow});let n=new G,r=new K(new J(.38,.2,.26,20,1,!0),new Y({color:1924166,roughness:.6,metalness:.2,side:2}));r.position.set(t.x,t.y-.3,t.z),n.add(r);let i=new K(new mo(.38,.014,6,32),l);i.rotation.x=Math.PI/2,i.position.set(t.x,t.y-.43,t.z),n.add(i);let a=new K(new J(.008,.008,2.2,5),new Y({color:657930}));a.position.set(t.x,t.y+.85,t.z),n.add(a),e.add(n)}let N=new G;N.position.set(0,0,-12.2),e.add(N);let P=new K(new q(10,1.12,.9),o);P.position.set(0,.56,0),P.castShadow=!0,P.receiveShadow=!0,N.add(P);let F=new K(new q(10.6,.09,1.12),s);F.position.set(0,1.16,0),F.castShadow=!0,F.receiveShadow=!0,N.add(F);let ee=new K(new J(.035,.035,10.4,12),l);ee.rotation.z=Math.PI/2,ee.position.set(0,1.36,-.44),N.add(ee);let I=new K(new q(10.8,2.4,.14),new Y({color:989205,roughness:.92,metalness:.03,envMapIntensity:.18}));I.position.set(0,1.95,-1.3),I.receiveShadow=!0,N.add(I);let te=new K(new uo(9.6,2.6),new Y({color:1120535,metalness:.55,roughness:.62,envMapIntensity:.12}));te.position.set(0,2.5,-1.42),N.add(te);let L=new K(new q(9.9,2.9,.1),l);L.position.set(0,2.5,-1.46),N.add(L);let ne=new Eo({color:1849899,metalness:.1,roughness:.3,transparent:!0,opacity:.94,envMapIntensity:.45,clearcoat:.25,clearcoatRoughness:.28}),R=new J(.055,.07,.34,10),z=new J(.022,.022,.16,8),re=new Si(R,ne,34),B=new Si(z,ne,34),V=new Ut;for(let e=0;e<34;e++){let t=-4.2+e%17*.5,n=1.95+Math.floor(e/17)*.62;V.makeTranslation(t,n,-1.2),re.setMatrixAt(e,V),V.makeTranslation(t,n+.24,-1.2),B.setMatrixAt(e,V)}re.instanceMatrix.needsUpdate=!0,B.instanceMatrix.needsUpdate=!0,N.add(re,B);for(let e=0;e<2;e++){let t=new K(new q(8.8,.05,.34),o);t.position.set(0,1.74+e*.62,-1.2),N.add(t)}let ie=new J(.22,.2,.12,20);for(let e=0;e<5;e++){let t=-3.6+e*1.8,n=new K(ie,m);n.position.set(t,.78,1),n.castShadow=!0,N.add(n);let r=new K(new J(.05,.07,.72,10),l);r.position.set(t,.38,1),N.add(r);let i=new K(new J(.24,.24,.03,16),l);i.position.set(t,.03,1),N.add(i)}let ae=new G;ae.position.set(0,0,kf.d/2-.12);for(let e of[-1,1]){let t=new K(new q(1.15,3.1,.12),o);t.position.set(e*.6,1.55,0),ae.add(t);let n=new K(new po(.045,12,10),l);n.position.set(e*.14,1.5,-.1),ae.add(n)}let oe=new K(new q(2.9,.16,.26),l);oe.position.set(0,3.2,0),ae.add(oe),e.add(ae);let se=new K(new uo(3.2,.62),new Y({color:793109,emissive:1708550,roughness:.5,metalness:.3,map:(()=>{let e=md(1024,200),t=e.getContext(`2d`);return t.fillStyle=`#0b1712`,t.fillRect(0,0,1024,200),t.strokeStyle=`rgba(216,178,100,0.6)`,t.lineWidth=6,t.strokeRect(14,14,996,172),t.fillStyle=`#e8cd90`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`600 78px "Cormorant Garamond", Georgia, serif`,t.fillText(`CASINO ROYALE`,512,104),hd(e,{aniso:16})})()}));se.position.set(0,4.4,-kf.d/2+.24),e.add(se);let ce=new ps(0xffd9a0,2.2,7.5,2);ce.position.set(0,3.9,-12.6),e.add(ce);let le=new Y({color:6033176,roughness:.85}),ue=new Y({color:0xb08d47,metalness:1,roughness:.3});for(let t of[-3.6,3.6]){let n=new K(new J(.045,.06,1.1,12),ue);n.position.set(t,.55,9.2),n.castShadow=!0,e.add(n);let r=new K(new po(.07,12,10),ue);r.position.set(t,1.12,9.2),e.add(r)}let de=new K(new ho(new ea([new W(-3.6,1.02,9.2),new W(0,.82,9.2),new W(3.6,1.02,9.2)]),24,.028,8,!1),le);de.castShadow=!0,e.add(de);for(let[t,n,r,i]of[[0,1.6,5.4,4.2],[-6.1,1,4.6,3.6],[6.1,1,4.6,3.6],[9.6,-9.6,2.3,2.3],[11.6,-9.6,2.3,2.3],[13.6,-9.6,2.3,2.3],[15.6,-9.6,2.3,2.3],[-11.6,-9.4,4.4,4.4],[-5.2,-6.4,4.8,3.4],[0,-12.2,9.4,3.4]]){let a=new K(new uo(r,i),h);a.rotation.x=-Math.PI/2,a.position.set(t,.026,n),e.add(a)}let fe=new Float32Array(780);for(let e=0;e<260;e++)fe[e*3]=(Math.random()-.5)*30,fe[e*3+1]=.5+Math.random()*5.6,fe[e*3+2]=(Math.random()-.5)*24;let pe=new xr;pe.setAttribute(`position`,new or(fe,3));let me=new Pi(pe,new ki({map:g,color:0xffe3b8,size:.045,sizeAttenuation:!0,transparent:!0,opacity:.2,depthWrite:!1,blending:2,toneMapped:!1}));me.frustumCulled=!1;let he=performance.now();me.onBeforeRender=()=>{let e=(performance.now()-he)*2e-5;me.rotation.y=e,me.position.y=Math.sin(e*7)*.06},e.add(me),e.add(new Zo(3820354,788999,.95));let ge=new ps(0xffdcb0,9,20,2);return ge.position.set(0,5.8,8.6),e.add(ge),{chandelierPoints:j,floor:y}}var jf=e=>new W(e[0],e[1],e[2]),Mf=e=>e*e*e*(e*(e*6-15)+10);function Nf({camera:e,cineEl:t,subEl:n,reduced:r=!1}){let i=t,a=n,o={pos:jf([0,4.3,13.2]),look:jf([0,1.5,.4]),fov:42},s={pos:o.pos.clone(),look:o.look.clone(),fov:o.fov},c=null,l=0;function u(){e.position.copy(s.pos),e.lookAt(s.look);let t=window.innerWidth/window.innerHeight,n=t<.8?1.3:t<1.05?1.16:1,r=s.fov*n;Math.abs(e.fov-r)>.001&&(e.fov=r,e.updateProjectionMatrix())}function d(e){clearTimeout(0),e?(a.textContent=e,a.classList.add(`on`)):a.classList.remove(`on`)}function f(e){i.classList.toggle(`on`,e),i.classList.toggle(`hidden`,!1),e||setTimeout(()=>{i.classList.contains(`on`)||i.classList.add(`hidden`)},700)}function p(e,t){let n=Mf(t);s.pos.lerpVectors(e.fromPos,e.toPos,n),s.pos.y+=Math.sin(Math.PI*n)*(e.lift||0),s.look.lerpVectors(e.fromLook,e.toLook,n),s.fov=e.fromFov+(e.toFov-e.fromFov)*n}let m=r?2.6:1;function h(e,{letterbox:t=!0,lift:n=.35}={}){return new Promise(r=>{let i=[],a=s.pos.clone(),o=s.look.clone(),l=s.fov;for(let t of e){let e=jf(t.pos),r=jf(t.look);i.push({fromPos:a.clone(),toPos:e,fromLook:o.clone(),toLook:r,fromFov:l,toFov:t.fov??l,dur:Math.max(.35,(t.dur??3)/m),text:t.text,lift:t.lift??n}),a=e,o=r,l=t.fov??l}c={segments:i,i:0,t:0,resolve:r,letterbox:t},f(t),g()})}function g(){let e=c.segments[c.i];c.t=0,e.text!==void 0&&d(e.text)}function _(){if(!c)return;let e=c;c=null,d(``),f(!1),o={pos:s.pos.clone(),look:s.look.clone(),fov:s.fov},e.resolve()}function v(e,t=1.7){return h([{pos:e.pos,look:e.look,fov:e.fov,dur:t}],{letterbox:!1,lift:.12})}function y(e){e&&(o={pos:jf(e.pos),look:jf(e.look),fov:e.fov??o.fov}),s.pos.copy(o.pos),s.look.copy(o.look),s.fov=o.fov,u()}function b(e){if(!c){l+=e,s.pos.copy(o.pos),s.pos.x+=Math.sin(l*.27)*.014,s.pos.y+=Math.sin(l*.41+1.2)*.008,s.look.x+=Math.sin(l*.19+.4)*.01,u();return}let t=c.segments[c.i];c.t+=e;let n=Math.min(1,c.t/t.dur);p(t,n),u(),n>=1&&(c.i++,c.i>=c.segments.length?_():g())}function x(){let t=new W;e.getWorldDirection(t),o={pos:e.position.clone(),look:e.position.clone().add(t.multiplyScalar(3)),fov:e.fov},s.pos.copy(o.pos),s.look.copy(o.look),s.fov=o.fov}function S(){if(!c)return;let e=c.segments[c.segments.length-1];s.pos.copy(e.toPos),s.look.copy(e.toLook),s.fov=e.toFov,u(),_()}return{play:h,goTo:v,snap:y,update:b,skip:S,syncFrom:x,setText:d,get busy(){return!!c}}}var Pf={menu:{pos:[0,4.35,13.4],look:[0,1.5,.2],fov:42},intro:[{pos:[0,2.15,12.4],look:[0,2.6,-3],fov:46,dur:3.4,text:`Willkommen im Casino Royale.`},{pos:[0,5.1,8.6],look:[0,1.1,-1.5],fov:44,dur:3.2,text:`Ein Saal, fünf Tische, eine Nacht.`},{pos:[-6.4,2,3.4],look:[-11.6,1.2,-9.4],fov:42,dur:3,text:`Glücksrad, Slots, Blackjack — jedes Spiel hat seinen Preis.`},{pos:[1.1,1.62,3.15],look:[-.15,1.02,1.1],fov:40,dur:3.2,text:`Roulette. Eine Null. Kein Erbarmen.`},{pos:[0,4.35,13.4],look:[0,1.5,.2],fov:42,dur:3,text:`Ihr Startkapital: 1.000 €. Wählen Sie Ihren Tisch.`}]},Ff=1e3,If=[1,5,10,25,100,500,1e3],Lf=[{name:`Hausgast`,limit:0,price:0,note:`Kein Kredit. Sie spielen nur mit eigenem Geld.`},{name:`Kredit I`,limit:1500,price:400,note:`Rahmen bis −1.500 €.`},{name:`Kredit II`,limit:4e3,price:1100,note:`Rahmen bis −4.000 €.`},{name:`Kredit III`,limit:1e4,price:2600,note:`Rahmen bis −10.000 €.`},{name:`Kredit IV`,limit:3e4,price:6500,note:`Rahmen bis −30.000 €. Der Saal kennt Sie jetzt.`}],Rf=`casino-royale-3d-v1`,zf=e=>Math.round(e*100)/100;function Bf(e){let t={balance:Ff,peak:Ff,hi:Ff,rounds:0,tier:0,over:!1};try{let e=JSON.parse(localStorage.getItem(Rf));e&&typeof e.balance==`number`&&isFinite(e.balance)&&(t.balance=zf(e.balance),t.peak=zf(Math.max(e.peak??1e3,t.balance)),t.hi=zf(Math.max(e.hi??1e3,t.balance)),t.rounds=Math.max(0,e.rounds|0),t.tier=Math.min(Lf.length-1,Math.max(0,e.tier|0)),t.over=!!e.over)}catch{}let n=()=>{try{localStorage.setItem(Rf,JSON.stringify(t))}catch{}},r={s:t,get limit(){return-Lf[t.tier].limit},room(){return zf(t.balance+r.limit)},add(r){return t.balance=zf(t.balance+r),t.peak=Math.max(t.peak,t.balance),t.hi=Math.max(t.hi,t.balance),n(),e?.(),t.balance},can(e){return e>0&&e<=r.room()+.004},bank(r){t.rounds++,n(),e?.()},buyTier(r){let i=Lf[r];return!i||r<=t.tier||t.balance<i.price?!1:(t.balance=zf(t.balance-i.price),t.tier=r,n(),e?.(),!0)},playable(){return r.room()>=4.996},reset(){t.balance=Ff,t.peak=Ff,t.hi=Ff,t.rounds=0,t.tier=0,t.over=!1,n(),e?.()},save:n};return r}var Vf=`casino-royale-audio-v1`,Hf=[`master`,`music`,`sfx`,`ambience`,`voice`],Uf={master:.8,music:.34,sfx:.85,ambience:.6,voice:.9};function Wf(){let e=null,t=!1,n=!1,r={...Uf},i=null,a=null,o=null,s=null,c=0,l={x:0,z:0,yaw:0};try{let e=JSON.parse(localStorage.getItem(Vf)||`{}`);if(e&&typeof e==`object`){for(let t of Hf)typeof e[t]==`number`&&isFinite(e[t])&&(r[t]=Math.min(1,Math.max(0,e[t])));typeof e.muted==`boolean`&&(n=e.muted)}}catch{}function u(){try{localStorage.setItem(Vf,JSON.stringify({...r,muted:n}))}catch{}}function d(){if(e)return e.state===`suspended`&&e.resume().catch(()=>{}),e;try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;e=new t,p()}catch{e=null}return e}function f(t=1.9){let n=Math.max(1,Math.floor(e.sampleRate*t)),r=e.createBuffer(2,n,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<n;e++){let r=e/n,i=(1-r)**2.6;t[e]=(Math.random()*2-1)*i*(.55+.45*(1-r))}}return r}function p(){if(!e||i)return;let t=e.createGain();t.gain.value=n?0:r.master,t.connect(e.destination);let a={};for(let n of Hf){if(n===`master`)continue;let i=e.createGain();i.gain.value=r[n],i.connect(t),a[n]=i}let o=e.createConvolver();o.buffer=f(2.1);let s=e.createGain();s.gain.value=.5,o.connect(s),s.connect(t);let c={};for(let t of[`music`,`sfx`,`ambience`,`voice`]){let n=e.createGain();n.gain.value=t===`sfx`?.16:t===`ambience`?.22:.08,a[t].connect(n),n.connect(o),c[t]=n}i={master:t,bus:a,conv:o,wet:s,sends:c}}let m=(e=`sfx`)=>i?i.bus[e]||i.bus.sfx:null;function h(t=1){let n=e.createBuffer(1,Math.max(1,Math.floor(e.sampleRate*t)),e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;return n}function g(t,n,r,i,a,o=0){let s=e.currentTime+o;t.gain.cancelScheduledValues(s),t.gain.setValueAtTime(1e-4,s),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),s+n),t.gain.exponentialRampToValueAtTime(1e-4,s+n+r),a&&t.connect(a)}function _(t,n=.12,r=`sine`,i=.14,a=null,o=0,s=0){if(!e)return;let c=e.createOscillator(),l=e.createGain();c.type=r,c.frequency.value=t,c.detune.value=s,c.connect(l),g(l,.006,n,i,a||m(`sfx`),o);let u=e.currentTime+o;c.start(u),c.stop(u+n+.08)}function v(t,n,r,i,a=`bandpass`,o=null,s=0){if(!e)return;let c=e.createBufferSource();c.buffer=h(Math.max(.1,r+.05));let l=e.createBiquadFilter();l.type=a,l.frequency.value=t,l.Q.value=n;let u=e.createGain();c.connect(l),l.connect(u),g(u,.002,r,i,o||m(`sfx`),s);let d=e.currentTime+s;c.start(d),c.stop(d+r+.06)}function y(e,t=1500){v(t,3.4,.05,.1,`bandpass`,e)}function b(t){v(2400,3.2,.045,.12,`bandpass`,t),e&&v(3100,3.6,.03,.06,`bandpass`,t,.022)}function x(e,t=0){v(1700,1.1,.12,.09,`highpass`,e,t)}function S(){if(!e||a||!i)return;let t=e.createBufferSource();t.buffer=h(4),t.loop=!0;let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=340;let r=e.createGain();r.gain.value=1e-4,t.connect(n),n.connect(r),r.connect(m(`ambience`)),r.gain.setTargetAtTime(.045,e.currentTime,2.2),t.start(),a={src:t,g:r}}function C(){if(a){try{a.g.gain.setTargetAtTime(1e-4,e.currentTime,.5),a.src.stop(e.currentTime+2)}catch{}a=null}}let w=[{bass:73.42,notes:[146.83,174.61,220,261.63]},{bass:98,notes:[196,246.94,293.66,349.23]},{bass:65.41,notes:[130.81,164.81,196,246.94]},{bass:55,notes:[110,130.81,164.81,196]}];function T(){if(!e||o||!i)return;let t=60/76,n=0,r=e.currentTime+.15,a=m(`music`),s=()=>{if(e&&o)for(;r<e.currentTime+.9;){let i=Math.floor(n/4)%w.length,o=n%4,s=w[i],c=Math.max(0,r-e.currentTime);(o===0||o===2)&&_(s.bass/2,.9,`sine`,.05,a,c),o===0&&s.notes.forEach((e,t)=>_(e,1.1,`triangle`,.018,a,c+t*.012)),o===2&&_(s.notes[n/2%s.notes.length|0]*2,.6,`sine`,.012,a,c+t*.5),r+=t,n++}};o={timer:setInterval(s,240)},s()}function E(){o&&(clearInterval(o.timer),o=null)}function D(){if(c||!e)return;let r=()=>{if(!t||n)c=setTimeout(r,4e3);else{try{let t=m(`ambience`);if(t){let n=e.createStereoPanner();n.pan.value=Math.random()*1.4-.7,n.connect(t);let r=2+Math.floor(Math.random()*3);for(let e=0;e<r;e++)v(500+Math.random()*500,2.2,.16+Math.random()*.2,.012,`bandpass`,n,e*.11)}}catch{}c=setTimeout(r,7e3+Math.random()*9e3)}};c=setTimeout(r,5e3)}function O(){clearTimeout(c),c=0}function k(){e&&(S(),T(),D())}function A(){C(),E(),O()}function j(t){if(!e||!i||!t)return null;let n=t.x??t[0]??0,r=t.z??t[2]??0,a=n-l.x,o=r-l.z,s=Math.hypot(a,o);Math.sin(l.yaw),Math.cos(l.yaw);let c=Math.cos(l.yaw),u=-Math.sin(l.yaw),d=s>.001?(a*c+o*u)/s:0,f=Math.max(-1,Math.min(1,d)),p=1/(1+s*.55),h=e.createGain();h.gain.value=p;let g=e.createStereoPanner?e.createStereoPanner():null;return g?(g.pan.value=f,h.connect(g),g.connect(m(`sfx`))):h.connect(m(`sfx`)),h}let M={carpet:e=>v(620,.9,.09,.05,`lowpass`,e),marble:e=>{v(2600,2.4,.045,.07,`bandpass`,e),v(1200,1.2,.06,.05,`lowpass`,e)},wood:e=>v(1400,1.6,.06,.06,`bandpass`,e),stone:e=>v(2100,2,.05,.065,`bandpass`,e)};return{unlock(){t=!0,d()&&i&&(n||k())},get ready(){return!!e&&!!i&&t},get muted(){return n},setMuted(t){n=!!t,i&&e&&i.master.gain.setTargetAtTime(n?0:r.master,e.currentTime,.12),u()},setBus(t,a){if(!Hf.includes(t))return;let o=Math.min(1,Math.max(0,Number(a)||0));r[t]=o,i&&e&&(t===`master`?i.master.gain.setTargetAtTime(n?0:o,e.currentTime,.1):i.bus[t]&&i.bus[t].gain.setTargetAtTime(o,e.currentTime,.1)),u()},getBus(e){return r[e]??0},getBuses(){return{...r,muted:n}},setListener(e,t=0){e&&(l.x=e.x??e[0]??l.x,l.z=e.z??e[2]??l.z,l.yaw=t)},play3D(n,r){if(!t||!e)return;let i=j(r);if(i)switch(n){case`chip`:case`chipStack`:b(i);break;case`card`:case`cardFlip`:x(i);break;case`click`:y(i);break;case`footstep`:M.marble(i);break;case`win`:_(523.25,.3,`triangle`,.1,i);break;default:y(i)}},click(){t&&e&&y(m(`sfx`),1500)},chip(){t&&e&&b(m(`sfx`))},chipStack(){if(t&&e)for(let n=0;n<4;n++)setTimeout(()=>t&&e&&b(m(`sfx`)),n*34+Math.random()*20)},card(){t&&e&&x(m(`sfx`))},cardFlip(){t&&e&&(x(m(`sfx`)),setTimeout(()=>t&&e&&x(m(`sfx`)),70))},dice(){if(t&&e)for(let n=0;n<5;n++)setTimeout(()=>t&&e&&v(700+Math.random()*900,2.4,.05,.09),n*70+Math.random()*40)},spin(n=6){if(!t||!e)return;let r=e.createBufferSource();r.buffer=h(n+.4);let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=420,i.Q.value=1.2;let a=e.createGain();r.connect(i),i.connect(a),a.connect(m(`sfx`));let o=e.currentTime;a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(.05,o+.25),a.gain.exponentialRampToValueAtTime(1e-4,o+n),i.frequency.setValueAtTime(680,o),i.frequency.exponentialRampToValueAtTime(240,o+n),r.start(),r.stop(o+n+.2)},rouletteBall(n=5){if(!t||!e)return;let r=m(`sfx`),i=0,a=.07;for(;i<n;){let n=i;setTimeout(()=>{t&&e&&v(1800+Math.random()*900,4.2,.022,.05-Math.min(.03,n*.004),`bandpass`,r)},n*1e3),i+=a,a=Math.min(.42,a*1.055)}},footstep(n=`carpet`){t&&e&&(M[n]||M.carpet)(m(`sfx`))},win(n=!1){if(!t||!e)return;let r=m(`sfx`);(n?[523.25,659.25,783.99,1046.5]:[523.25,783.99]).forEach((e,t)=>_(e,.35,`triangle`,n?.16:.1,r,t*.09)),n&&_(1567.98,.6,`sine`,.07,r,.42)},lose(){if(!t||!e)return;let n=m(`sfx`);_(196,.42,`sine`,.1,n),_(146.8,.5,`sine`,.09,n,.12)},push(){t&&e&&_(392,.2,`sine`,.07,m(`sfx`))},tick(){t&&e&&v(1200,3,.02,.045,`bandpass`,m(`sfx`))},fountain(n=!0){if(t&&e){if(n&&!s){let t=e.createBufferSource();t.buffer=h(3),t.loop=!0;let n=e.createBiquadFilter();n.type=`bandpass`,n.frequency.value=1500,n.Q.value=.7;let r=e.createGain();r.gain.value=1e-4,t.connect(n),n.connect(r),r.connect(m(`ambience`)),r.gain.setTargetAtTime(.03,e.currentTime,1.4),t.start(),s={src:t,g:r}}else if(!n&&s){try{s.g.gain.setTargetAtTime(1e-4,e.currentTime,.6),s.src.stop(e.currentTime+2)}catch{}s=null}}},elevator(){if(!t||!e)return;let n=m(`sfx`);_(880,.18,`sine`,.07,n),_(659.25,.3,`sine`,.06,n,.2)},door(){if(!t||!e)return;let n=m(`sfx`);v(320,1.2,.18,.09,`lowpass`,n),_(120,.12,`sine`,.05,n,.09)},startRoom(){t&&S()},stopRoom(){C()},startAmbience:k,stopAmbience:A,startMusic:T,stopMusic:E}}var Gf=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),Kf=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],qf=Math.PI*2/37;function Jf(e,t){if(e.startsWith(`n`))return Number(e.slice(1))===t?36:0;if(t===0)return 0;switch(e){case`red`:return Gf.has(t)?2:0;case`black`:return Gf.has(t)?0:2;case`even`:return t%2==0?2:0;case`odd`:return t%2==1?2:0;case`low`:return t<=18?2:0;case`high`:return t>=19?2:0;case`d1`:return t<=12?3:0;case`d2`:return t>=13&&t<=24?3:0;case`d3`:return t>=25?3:0;default:return 0}}var Yf=10,Xf=2.9,Zf=1.02,Qf=.6,$f=2048,ep=742,tp={x0:88,x1:2030,y0:16,y1:468},np=(tp.x1-tp.x0)/12,rp=(tp.y1-tp.y0)/3;function ip(){let e=md($f,ep),t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,ep);n.addColorStop(0,`#0e4c39`),n.addColorStop(.6,`#0b3d2e`),n.addColorStop(1,`#0d4735`),t.fillStyle=n,t.fillRect(0,0,$f,ep),t.globalAlpha=.14;for(let e=0;e<$f;e+=3)t.strokeStyle=e%6?`#0a3527`:`#16795a`,t.beginPath(),t.moveTo(e,0),t.lineTo(e,ep),t.stroke();for(let e=0;e<ep;e+=3)t.beginPath(),t.moveTo(0,e),t.lineTo($f,e),t.stroke();t.globalAlpha=1;let r=`#f4ecd6`;function i(e,n,r,i,a){a&&(t.fillStyle=a,t.fillRect(e,n,r,i)),t.strokeStyle=`rgba(226, 198, 132, 0.62)`,t.lineWidth=2,t.strokeRect(e+1,n+1,r-2,i-2)}function a(e,n,i,a,o=r,s=600){t.fillStyle=o,t.font=`${s} ${a}px "Inter", system-ui, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,n,i)}function o(e,n,i,a,o=r){t.fillStyle=o,t.font=`600 ${a}px "Cormorant Garamond", Georgia, serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,n,i)}i(18,tp.y0,66,tp.y1-tp.y0,`#0a6b40`),o(`0`,51,(tp.y0+tp.y1)/2,54);for(let e=1;e<=36;e++){let t=Math.floor((e-1)/3),n=(e-1)%3,r=tp.x0+t*np,a=tp.y0+n*rp;i(r,a,np,rp,Gf.has(e)?`#a3231d`:`#14151a`),o(String(e),r+np/2,a+rp/2+2,46)}return[[`1. DUTZEND`,1,12],[`2. DUTZEND`,13,24],[`3. DUTZEND`,25,36]].forEach(([e,n,r],o)=>{let s=tp.x0+o*np*4;i(s,480,np*4,92,`rgba(255,255,255,0.03)`),a(e,s+np*2,526,26),t.globalAlpha=.5,a(`${n}–${r}`,s+np*2,554,15,`#cbbf9f`,500),t.globalAlpha=1}),[[`1–18`,`low`],[`GERADE`,`even`],[`ROT`,`red`],[`SCHWARZ`,`black`],[`UNGERADE`,`odd`],[`19–36`,`high`]].forEach(([e,t],n)=>{let r=tp.x0+np*2*n,o=np*2;t===`red`?i(r,586,o,100,`#a3231d`):t===`black`?i(r,586,o,100,`#14151a`):i(r,586,o,100,`rgba(255,255,255,0.03)`),a(e,r+o/2,636,t===`red`||t===`black`?24:22)}),t.strokeStyle=`rgba(226, 198, 132, 0.5)`,t.lineWidth=4,t.strokeRect(8,8,2032,726),hd(e,{aniso:16})}function ap(e,t,n,r=0,i=1){let a=new xr,o=[],s=[],c=[];for(let a=0;a<=n;a++){let c=a/n*Math.PI*2,l=Math.cos(c),u=Math.sin(c);o.push(e*l,0,e*u),s.push(a/n,r),o.push(t*l,0,t*u),s.push(a/n,i)}for(let e=0;e<n;e++){let t=e*2,n=e*2+1,r=e*2+2,i=e*2+3;c.push(t,r,n,n,r,i)}return a.setAttribute(`position`,new lr(o,3)),a.setAttribute(`uv`,new lr(s,2)),a.setIndex(c),a.computeVertexNormals(),a}function op(e){let t=new G,n=new G;t.add(n);let r=new Eo({color:3807762,roughness:.28,metalness:.08,clearcoat:.7,clearcoatRoughness:.25,envMapIntensity:.8}),i=new K(new J(.665,.685,.07,64),r);i.position.y=-.035,i.castShadow=!0,i.receiveShadow=!0,n.add(i);let a=new K(new co([[.155,.03],[.335,.028],[.415,.022],[.565,.022],[.59,.045],[.612,.095],[.638,.15],[.658,.178],[.668,.188]].map(([e,t])=>new U(e,t)),72),r);a.material.side=2,a.receiveShadow=!0,n.add(a);let o=new K(new mo(.664,.016,12,84),Z);o.rotation.x=Math.PI/2,o.position.y=.188,n.add(o);let s=new K(ap(.598,.622,96),new Y({color:8013097,roughness:.22,metalness:.35,envMapIntensity:.9}));s.position.y=.148,n.add(s);let c=new G;t.add(c);let l=new K(ap(.42,.565,148),new Y({map:e,roughness:.4,metalness:.16,envMapIntensity:.8,emissive:2365968,emissiveIntensity:.7,side:2}));l.position.y=.026,c.add(l);let u=new Y({color:0xd9b164,metalness:1,roughness:.3,envMapIntensity:1.2});for(let e=0;e<37;e++){let t=e*qf,n=new K(new q(.006,.034,.146),u);n.position.set(Math.cos(t)*.493,.044,Math.sin(t)*.493),n.rotation.y=Math.PI/2-t,n.castShadow=!0,c.add(n)}let d=new K(new J(.055,.42,.09,48,1,!0),r);d.material=new Eo({color:4858904,roughness:.3,metalness:.1,clearcoat:.8,envMapIntensity:.8,side:2}),d.position.y=.068,d.receiveShadow=!0,c.add(d);let f=new K(ap(.42,.425,64),u);f.position.y=.112,c.add(f);let p=new K(new J(.04,.075,.08,20),Z);p.position.y=.15,c.add(p);for(let e=0;e<4;e++){let t=e/4*Math.PI*2,n=new K(new q(.012,.012,.3),Z);n.position.set(Math.cos(t)*.15,.13,Math.sin(t)*.15),n.rotation.y=Math.PI/2-t,c.add(n)}let m=new K(new po(.032,20,16),Z);m.position.y=.205,c.add(m);let h=new K(new po(.027,22,16),new Y({color:0xf7f4ec,metalness:.35,roughness:.14,envMapIntensity:1.6}));return h.castShadow=!0,t.add(h),{group:t,head:c,ball:h,stat:n}}function sp(e){let t=new G;t.position.set(0,0,1.6),e.scene.add(t);let n=Id([1,1],!0),r=Nd([3,3]);Ld([1,1]);let i=ip(),a=tf(Kf,Gf,37),o=Sf({w:3.3,d:2.35,h:.84,feltTex:r,woodTex:n});t.add(o.group);let s=o.topY,c=new K(new uo(Xf,Zf),new Y({map:i,roughness:.92,metalness:0,normalMap:hd(vd(i.image,.7),{srgb:!1}),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));c.rotation.x=-Math.PI/2,c.position.set(0,s+.002,Qf),c.receiveShadow=!0,t.add(c);let l=2.96,u=1.08;for(let[e,n,r,i]of[[l,.012,0,Qf-u/2],[l,.012,0,1.1400000000000001],[.012,u,-1.48,Qf],[.012,u,l/2,Qf]]){let a=new K(new q(e,.008,n),Z);a.position.set(r,s+.004,i),t.add(a)}let d=op(a);d.group.scale.setScalar(.9),d.group.position.set(0,s+.004,-.55),t.add(d.group);let f=new K(new J(.72,.72,.012,64),new Y({color:1709330,roughness:.72,metalness:.06}));f.position.set(0,s+.001,-.55),f.receiveShadow=!0,t.add(f);let p=new ps(0xffd9a8,3.4,2.4,2);p.position.set(0,s+1.12,-.55),t.add(p);{let e=(Kf.indexOf(11)+.5)*qf;d.ball.position.set(Math.cos(e)*.493,.05,Math.sin(e)*.493)}let m=new K(new q(.5,.02,.13),bf);m.position.set(-1.42,s+.012,-.95),t.add(m);for(let e=0;e<8;e++){let n=cf([5,25,100,500][e%4]);n.position.set(-1.62+e%4*.13,s+.03+Math.floor(e/4)*.009,-.95),t.add(n)}let h=md(512,128),g=h.getContext(`2d`);g.fillStyle=`#0b1712`,g.fillRect(0,0,512,128),g.strokeStyle=`rgba(216,178,100,0.7)`,g.lineWidth=5,g.strokeRect(8,8,496,112),g.fillStyle=`#e8cd90`,g.font=`600 46px "Cormorant Garamond", Georgia, serif`,g.textAlign=`center`,g.textBaseline=`middle`,g.fillText(`ROULETTE`,256,54),g.font=`500 22px "Inter", sans-serif`,g.fillStyle=`rgba(232,205,144,0.7)`,g.fillText(`EINZELNULL · 37 FÄCHER`,256,92);let _=new K(new uo(.86,.215),new Y({map:hd(h,{aniso:16}),roughness:.5,metalness:.25}));_.rotation.x=-Math.PI/2,_.position.set(.95,s+.003,1.42),t.add(_);let v=new $r({transparent:!0,opacity:0,depthWrite:!1}),y=[],b=new Map,x=null,S=!1,C=null,w=null,T=0,E=(e,t)=>({x:(e/$f-.5)*Xf,z:(t/ep-.5)*Zf+Qf});function D(e,n,r,i,a){let o=E(e+r/2,n+i/2),c=new K(new uo(r/$f*Xf,i/ep*Zf),v);return c.rotation.x=-Math.PI/2,c.position.set(o.x,s+.012,o.z),c.userData={bet:a,cx:o.x,cz:o.z},t.add(c),y.push(c),c}D(18,tp.y0,66,tp.y1-tp.y0,`n0`);for(let e=1;e<=36;e++){let t=Math.floor((e-1)/3),n=(e-1)%3;D(tp.x0+t*np,tp.y0+n*rp,np,rp,`n`+e)}[[`d1`,1,12],[`d2`,13,24],[`d3`,25,36]].forEach(([e,t,n],r)=>{D(tp.x0+r*np*4,480,np*4,92,e)}),[`low`,`even`,`red`,`black`,`odd`,`high`].forEach((e,t)=>{D(tp.x0+t*np*2,586,np*2,100,e)});let O=e=>y.find(t=>t.userData.bet===e);function k(){let e=0;for(let t of b.values())e+=t.amount;return e}function A(e,n){let r=b.get(e)||{amount:0,chips:[]},i=O(e);if(!i)return;let a=r.chips.length,o=cf(n);o.position.set(i.userData.cx+lf(-.012,.012),s+.016+a*.0085,i.userData.cz+lf(-.012,.012)),o.rotation.y=lf(0,Math.PI),o.userData.appear=0,o.userData.baseY=o.position.y,o.position.y+=.12,r.chips.push(o),r.amount+=n,b.set(e,r),t.add(o)}function j(t){if(S)return;if(!e.store.can(e.chip())){e.toast(`Nicht genug Guthaben für diesen Jeton`);return}let n=e.chip();e.spend(n),A(t,n),e.audio.chip(),e.setStake(k()),z()}function M(n=!1){if(S)return;let r=k();r>0&&e.win(r);for(let e of b.values())for(let n of e.chips)t.remove(n);b.clear(),e.setStake(0),n||z(),e.renderAccount()}function N(){if(S||!x)return;let t=x.reduce((e,t)=>e+t.amount,0);if(!e.store.can(t))e.toast(`Für die Wiederholung fehlen ${df(t-e.store.room())}`);else{M(!0);for(let t of x){let n=t.amount,r=Math.min(4,Math.ceil(n/Math.max(e.chip(),1)));for(let i=0;i<r;i++)e.spend(n/r),A(t.key,n/r)}e.audio.chip(),e.setStake(k()),e.renderAccount(),z()}}function P(e){let t=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches?2.4:7.2,n=t*.5,r=t*.78,i=(170+Math.random()*120)*(Math.PI/180),a=Math.random()*Math.PI*2,o=(Kf.indexOf(e)+.5)*qf,s=Math.random()*Math.PI*2,c=1.15,l=e=>a+i*(1-(1-Math.min(1,e/t))**4),u=e=>s+13.5*c*(1-Math.exp(-e/c)),d=u(n),f=o-l(r)-d;f=Math.atan2(Math.sin(f),Math.cos(f));let p=f<0?-1:1;return f=Math.abs(f)+Math.PI*2*(1.1+Math.random()*.5),f*=p,{T:t,T1:n,TL:r,n:e,pocket:o,wheelAt:l,at(e){let t=l(e),i,a,s;if(e<n)i=u(e),a=.606-e/n*.004,s=.176;else if(e<r){let t=(e-n)/(r-n),o=t*t*(3-2*t);i=d+f*o,a=.606+(.493-.606)*o;let c=Math.abs(Math.sin(t*Math.PI*3.1))*(1-t)*.062;s=.176+-.126*o+c}else{i=o-t;let n=Math.max(0,1-(e-r)/.5);i+=Math.sin((e-r)*34)*.004*n,a=.493,s=.05}return{W:t,beta:i,rho:a,y:s}}}}function F(e){if(!C)return;C.t+=e;let t=C,n=Math.min(t.plan.T,t.t),r=t.plan.at(n);if(d.head.rotation.y=r.W,d.ball.position.set(Math.cos(r.beta)*r.rho,r.y,Math.sin(r.beta)*r.rho),t.t>=t.plan.T&&!t.done){t.done=!0;let e=t.plan.n;d.head.rotation.y=t.plan.wheelAt(t.plan.T);let n=t.plan.at(t.plan.T);d.ball.position.set(Math.cos(n.beta)*.493,.05,Math.sin(n.beta)*.493),ee(e)}}async function ee(t){let n=0,r=0,i=[];for(let[e,a]of b){r+=a.amount;let o=Jf(e,t);o>0&&(n+=a.amount*o,i.push(e))}n=Math.round(n*100)/100,n>0&&e.win(n);let a=t===0?`Grün`:Gf.has(t)?`Rot`:`Schwarz`,o=Math.round((n-r)*100)/100;n>0?(e.audio.win(n>r*3),e.flash(String(t),`${a} · ${o>=0?`+`:``}${df(o)}`,o>=0?`win`:`lose`)):(e.audio.lose(),e.flash(String(t),`${a} · ${df(-r)}`,`lose`));let s=y.find(e=>e.userData.bet===`n`+t);s&&(w=s,T=0,s.material=s.material.clone());let c=[];for(let[e,n]of b){let r=Jf(e,t)>0;for(let e of n.chips)c.push({mesh:e,won:r})}b.clear(),e.setStake(0),e.renderAccount(),c.forEach(({mesh:e,won:t},n)=>{setTimeout(()=>{e.userData.sweep=0,e.userData.won=t},n*30)}),S=!1,C=null,e.afterRound(),z()}function I(){S||(k()<Yf?e.toast(`Mindesteinsatz ${df(Yf)} — setzen Sie mehr Jetons.`):(S=!0,x=Array.from(b.entries()).map(([e,t])=>({key:e,amount:t.amount})),z(),e.audio.spin(6.8),e.setHint(`Nichts geht mehr — die Kugel rollt.`),C={plan:P(Math.floor(Math.random()*37)),t:0,done:!1},setTimeout(()=>{S&&e.setHint(``)},7200)))}function te(e){let t=e.intersectObjects(y,!1)[0];return t?t.object:null}function L(e){if(S)return;let t=te(e);t&&j(t.userData.bet)}function ne(e){return!S&&!!te(e)}function R(t){t.innerHTML=``,t.appendChild(e.button(`Drehen`,I,{primary:!0,disabled:S||k()<Yf})),t.appendChild(e.button(`Einsätze löschen`,()=>M(),{disabled:S||k()===0})),t.appendChild(e.button(`Letzte Einsätze`,N,{disabled:S||!x}))}let z=()=>R(e.actions);function re(e){if(F(e),t.children.forEach(n=>{if(n.userData.appear!==void 0&&n.userData.appear<1){n.userData.appear=Math.min(1,n.userData.appear+e*7);let t=n.userData.appear;n.position.y=n.userData.baseY+(1-t)*(1-t)*.12}if(n.userData.sweep!==void 0){n.userData.sweep+=e*2.4;let r=Math.min(1,n.userData.sweep);n.position.y=n.userData.baseY-r*.35,n.scale.setScalar(Math.max(.001,1-r)),r>=1&&t.remove(n)}}),w){T+=e;let t=.5+.5*Math.sin(T*9);w.material.opacity=.16+t*.2,w.material.color.setHex(0xffd98a),T>2.4&&(w.material.opacity=0,w=null)}C||(d.head.rotation.y+=e*.004)}return{id:`roulette`,name:`Roulette`,blurb:`Ein Kessel, 37 Fächer, eine Null. Setzen Sie direkt auf den Filz.`,tagline:`Roulette — der Kessel dreht sich, bis nur eine Zahl übrig bleibt.`,hint:`Klicken Sie auf den Filz, um Jetons zu setzen.`,meta:[`ab 10 €`,`35 : 1`],camera:{pos:[0,3.12,5.45],look:[0,1.02,1.42],fov:40},station:t,stake:k,enter(){R(e.actions),e.setStake(k()),e.setHint(`Klicken Sie auf den Filz, um Jetons zu setzen.`)},leave(){},update:re,onPointer:L,hover:ne,renderActions:R,reset(){M(!0),x=null,S=!1,C=null}}}function cp(){let e=[],t=0;function n(t,n,r=e=>e*e*(3-2*e)){return new Promise(i=>{e.push({t:0,dur:Math.max(1e-4,t),fn:n,ease:r,resolve:i})})}function r(e){return n(e,null,e=>e)}function i(n){t+=n;for(let t=e.length-1;t>=0;t--){let r=e[t];r.t+=n;let i=Math.min(1,r.t/r.dur);r.fn?.(r.ease(i),i),i>=1&&(e.splice(t,1),r.resolve())}}function a(){for(let t of e)t.resolve();e.length=0}return{run:n,wait:r,update:i,clear:a,get busy(){return e.length>0},get time(){return t}}}var lp=e=>1-(1-e)**3,up=20;function dp(){let e=1024,t=md(e,512),n=t.getContext(`2d`);return n.clearRect(0,0,e,512),n.strokeStyle=`rgba(232, 205, 144, 0.55)`,n.lineWidth=3,n.beginPath(),n.arc(e/2,501.76,e*.42,Math.PI*1.18,Math.PI*1.82),n.stroke(),n.save(),n.translate(e/2,120.32),n.rotate(Math.PI),n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`rgba(232, 205, 144, 0.78)`,n.font=`600 28px "Inter", sans-serif`,n.fillText(`BLACKJACK ZAHLT 3 : 2`,0,-18),n.font=`500 20px "Inter", sans-serif`,n.fillStyle=`rgba(232, 205, 144, 0.5)`,n.fillText(`DEALER ZIEHT BIS 17 UND STEHT AUF SOFT 17`,0,18),n.restore(),n.strokeStyle=`rgba(232, 205, 144, 0.85)`,n.lineWidth=5,n.beginPath(),n.arc(e/2,419.84,84,0,Math.PI*2),n.stroke(),n.lineWidth=1.6,n.beginPath(),n.arc(e/2,419.84,70,0,Math.PI*2),n.stroke(),hd(t,{aniso:16})}function fp(e){let t=new G;t.position.set(-6.1,0,1),e.scene.add(t);let n=Id([1,1],!0),r=Sf({w:2.2,d:1.8,h:.82,feltTex:Nd([3,3]),woodTex:n});t.add(r.group);let i=r.topY,a=new K(new uo(2.05,1.62),new $r({map:dp(),transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,i+.0025,.02),t.add(a);let o=new K(new q(.17,.1,.14),new Y({color:2757128,roughness:.5}));o.position.set(-.86,i+.05,-.55),o.castShadow=!0,t.add(o);let s=new K(new q(.175,.012,.02),Z);s.position.set(-.86,i+.075,-.48),t.add(s);let c=cp(),l=new W(-.86,i+.09,-.5),u={phase:`bet`,bet:0,hands:[],dealer:[],cur:0,split:!1,busy:!1,hideHole:!0},d=[];function f(){return d.length<60&&(d=d.concat(Ef()),d.sort(()=>Math.random()-.5)),d.pop()}let p=[],m=new W(0,i+.006,.72);function h(){e.setStake(u.bet),P(e.actions)}function g(){if(u.busy||u.phase!==`bet`)return;let n=e.chip();if(!e.store.can(n)){e.toast(`Nicht genug Guthaben`);return}e.spend(n),u.bet=uf(u.bet+n);let r=cf(n),i=p.length;r.position.set(m.x+(Math.random()-.5)*.02,m.y+i*.0085,m.z+(Math.random()-.5)*.02),r.rotation.y=Math.random()*Math.PI,t.add(r),p.push(r),e.audio.chip(),h()}function _(){u.busy||u.phase!==`bet`||u.bet===0||(e.win(u.bet),u.bet=0,p.forEach(e=>t.remove(e)),p.length=0,h())}function v(e,n){let r=new G;return r.position.set(n,i+.004,.16),t.add(r),{cards:[],meshes:[],bet:e,done:!1,res:``,group:r,total:0}}function y(){for(let e of u.hands)t.remove(e.group);u.hands=[],t.remove(b),b=new G,b.position.set(0,i+.004,-.46),t.add(b),u.dealer=[],u.dealerMeshes=[]}let b=new G;b.position.set(0,i+.004,-.46),t.add(b),u.dealerMeshes=[];async function x(t,n,r,i,a=.34){let o=new W((r-(i-1)/2)*.055,.001+r*.0012,0),s=n.worldToLocal(l.clone());t.position.copy(s),t.position.y+=.08,t.scale.setScalar(.96);let u=s.clone(),d=(r-(i-1)/2)*.05;t.rotation.set(-Math.PI/2,0,d+.25),await c.run(a,e=>{t.position.lerpVectors(u,o,e),t.position.y+=Math.sin(e*Math.PI)*.16,t.rotation.z=d+.25*(1-e)}),t.position.copy(o),t.rotation.z=d,e.audio.card()}function S(e,t,n=!0){let r=vf(t,n);return e.group.add(r),e.meshes.push(r),e.cards.push(t),x(r,e.group,e.meshes.length-1,e.meshes.length)}function C(e,t=!0){let n=vf(e,t);return b.add(n),u.dealerMeshes.push(n),u.dealer.push(e),x(n,b,u.dealerMeshes.length-1,u.dealerMeshes.length)}function w(){return u.hands[u.cur]}function T(e){return Of(e)}async function E(){if(u.busy||u.phase!==`bet`)return;if(u.bet<up){e.toast(`Mindesteinsatz ${df(up)}`);return}u.busy=!0,y(),p.forEach(e=>t.remove(e)),p.length=0,u.hands=[v(u.bet,0)],u.dealer=[],u.dealerMeshes=[],u.split=!1,u.cur=0,u.hideHole=!0,u.phase=`play`,P(e.actions),e.setStake(u.bet),e.setHint(`Deine Karten …`),await S(u.hands[0],f(),!0),await C(f(),!0),await S(u.hands[0],f(),!0),await C(f(),!1),u.busy=!1;let n=T(u.hands[0].cards).t,r=T(u.dealer).t;n===21||r===21?await D():(e.setHint(`Karte, halten oder verdoppeln.`),P(e.actions))}async function D(){u.busy=!0,u.hideHole=!1,yf(u.dealerMeshes[1],u.dealer[1]),u.phase=`done`;let t=u.hands[0],n=T(t.cards).t===21,r=T(u.dealer).t===21,i=0,a=``;n&&r?(i=t.bet,t.res=`Push`,a=`Beide Blackjack — Push.`,e.audio.push()):n?(i=t.bet*2.5,t.res=`Blackjack`,a=`Blackjack! Zahlt 3 : 2.`,e.audio.win(!0)):(t.res=`Verloren`,a=`Dealer hat Blackjack.`,e.audio.lose()),i>0&&e.win(i),e.flash(n&&r?`Push`:n?`Blackjack`:`Dealer`,a,i>t.bet?`win`:`lose`),u.busy=!1,u.bet=0,e.setStake(0),P(e.actions),e.afterRound()}async function O(){if(u.busy||u.phase!==`play`)return;let t=w();u.busy=!0,await S(t,f(),!0);let n=T(t.cards).t;e.setHint(`Summe ${n}`),n>21?(t.done=!0,t.res=`Überkauft`,e.setHint(``),await c.wait(.25),await j()):n===21&&(t.done=!0,await j()),u.busy=!1,P(e.actions)}async function k(){if(u.busy||u.phase!==`play`)return;let t=w();t.cards.length===2&&e.store.can(t.bet)&&(u.busy=!0,e.spend(t.bet),t.bet=uf(t.bet*2),u.bet=uf(u.bet+t.bet/2),e.setStake(u.bet),await S(t,f(),!0),t.done=!0,T(t.cards).t>21&&(t.res=`Überkauft`),await c.wait(.3),await j(),u.busy=!1,P(e.actions))}async function A(){if(u.busy||u.phase!==`play`||u.split)return;let n=w();if(n.cards.length!==2)return;let[r,i]=n.cards;if(Math.min(r.r,10)!==Math.min(i.r,10)&&r.r!==i.r)return;if(!e.store.can(n.bet)){e.toast(`Für das Teilen fehlt Guthaben`);return}u.busy=!0,e.spend(n.bet),u.split=!0;let a=v(n.bet,-.34),o=v(n.bet,.34);t.remove(n.group),u.hands.splice(u.cur,1,a,o),await S(a,{...r},!0),await S(o,{...i},!0),await S(a,f(),!0),await S(o,f(),!0),e.setStake(uf(u.hands.reduce((e,t)=>e+t.bet,0))),u.cur=0,u.busy=!1,e.setHint(`Geteilte Hände — linke Hand zuerst.`),P(e.actions)}async function j(){u.busy&&u.phase===`play`&&(u.cur,u.hands.length);let t=u.cur;for(;t<u.hands.length&&u.hands[t].done;)t++;u.cur=t,t>=u.hands.length?await N():P(e.actions)}async function M(){u.busy||u.phase!==`play`||(u.busy=!0,w().done=!0,await c.wait(.15),await j(),u.busy=!1,P(e.actions))}async function N(){u.phase=`dealer`,u.busy=!0,u.hideHole=!1,e.setHint(`Der Dealer deckt auf …`),P(e.actions),await c.wait(.55);let t=u.dealerMeshes[1];if(t&&(await c.run(.1,e=>{t.scale.x=1-e*.8}),yf(t,u.dealer[1]),await c.run(.12,e=>{t.scale.x=.2+e*.8}),e.audio.card()),u.hands.some(e=>T(e.cards).t<=21))for(;T(u.dealer).t<17;)await c.wait(.35),await C(f(),!0);await c.wait(.3);let n=T(u.dealer).t,r=0,i=0;for(let e of u.hands){let t=T(e.cards).t;r+=e.bet,t>21?e.res=`Überkauft`:n>21||t>n?(e.res=`Gewonnen`,i+=e.bet*2):t===n?(e.res=`Push`,i+=e.bet):e.res=`Verloren`}i=uf(i),i>0&&e.win(i);let a=uf(i-r);a>0?e.audio.win(a>r*.9):e.audio.lose(),e.flash(n>21?`Bust`:String(n),`Dealer ${n}${n>21?` · überkauft`:``} · ${a>=0?`+`:``}${df(a)}`,a>0?`win`:a===0?``:`lose`),u.busy=!1,u.phase=`done`,u.bet=0,e.setStake(0),e.setHint(``),P(e.actions),e.afterRound()}function P(t){if(t.innerHTML=``,u.phase===`bet`)t.appendChild(e.button(`+ ${df(e.chip())}`,g,{disabled:!e.store.can(e.chip())})),t.appendChild(e.button(`Einsatz löschen`,_,{disabled:u.bet===0})),t.appendChild(e.button(`Austeilen`,E,{primary:!0,disabled:u.bet<up}));else if(u.phase===`play`){let n=w(),r=!u.busy&&n&&n.cards.length===2&&e.store.can(n.bet),i=!u.busy&&!u.split&&n&&n.cards.length===2&&(n.cards[0].r,n.cards[0].r!==void 0)&&Math.min(n.cards[0].r,10)===Math.min(n.cards[1].r,10)&&e.store.can(n.bet);t.appendChild(e.button(`Karte`,O,{primary:!0,disabled:u.busy})),t.appendChild(e.button(`Halten`,M,{disabled:u.busy})),t.appendChild(e.button(`Verdoppeln`,k,{disabled:!r})),t.appendChild(e.button(`Teilen`,A,{disabled:!i}))}else t.appendChild(e.button(`Neuer Einsatz`,()=>{u.phase=`bet`,u.bet=0,u.hands=[],u.dealer=[],y(),e.setStake(0),P(e.actions)},{primary:!0}))}function F(e){c.update(e)}return{id:`blackjack`,name:`Blackjack`,blurb:`Sechs Decks, Dealer steht auf Soft 17. Verdoppeln und Teilen inklusive.`,tagline:`Blackjack — näher an 21 als der Dealer. Nicht einen Punkt mehr.`,hint:`Setzen Sie mit dem gewählten Jeton und teilen Sie aus.`,meta:[`ab 20 €`,`3 : 2`],camera:{pos:[-6.1,2.5,5.15],look:[-6.1,1,.85],fov:40},station:t,stake:()=>u.bet,enter(){u.phase=u.phase===`done`?`bet`:u.phase,P(e.actions),e.setStake(u.bet),e.setHint(`Setzen Sie mit dem gewählten Jeton und teilen Sie aus.`)},leave(){},update:F,renderActions:P,reset(){c.clear(),u.phase=`bet`,u.bet=0,u.busy=!1,u.hands=[],u.dealer=[],p.forEach(e=>t.remove(e)),p.length=0,y(),e.setStake(0)}}}var pp=10,mp=2.25,hp=.98,gp=.5,_p=2048,vp=892,yp={4:60,5:30,6:17,7:12,8:8,9:6,10:6,11:6,12:6,13:8,14:12,15:17,16:30,17:60},bp=24,xp={y:104,h:186},Sp={y:300,h:142},Cp={y:452,h:184},wp={y:646,h:184},Tp=1984/3,Ep=996,Dp=1952/7,Op=[];function kp(){Op.push({key:`small`,x:bp,y:xp.y,w:Tp,h:xp.h,label:`KLEIN`,sub:`4 – 10 · 1 : 1`}),Op.push({key:`big`,x:693.3333333333334,y:xp.y,w:Tp,h:xp.h,label:`GROSS`,sub:`11 – 17 · 1 : 1`}),Op.push({key:`triple`,x:1362.6666666666667,y:xp.y,w:Tp,h:xp.h,label:`DREIFACH`,sub:`30 : 1`}),Op.push({key:`even`,x:bp,y:Sp.y,w:Ep,h:Sp.h,label:`GERADE`,sub:`1 : 1`}),Op.push({key:`odd`,x:1028,y:Sp.y,w:Ep,h:Sp.h,label:`UNGERADE`,sub:`1 : 1`});for(let e=4;e<=17;e++){let t=(e-4)%7,n=e<=10?Cp:wp;Op.push({key:`t`+e,x:bp+t*286.85714285714283,y:n.y,w:Dp,h:n.h,label:String(e),sub:`${yp[e]} : 1`,total:!0})}}kp();function Ap(){let e=md(_p,vp),t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,vp);n.addColorStop(0,`#0f5140`),n.addColorStop(.55,`#0b3f30`),n.addColorStop(1,`#0d4936`),t.fillStyle=n,t.fillRect(0,0,_p,vp),t.globalAlpha=.13;for(let e=0;e<_p;e+=3)t.strokeStyle=e%6?`#0a3527`:`#177d5d`,t.beginPath(),t.moveTo(e,0),t.lineTo(e,vp),t.stroke();for(let e=0;e<vp;e+=3)t.strokeStyle=e%6?`#0a3527`:`#177d5d`,t.beginPath(),t.moveTo(0,e),t.lineTo(_p,e),t.stroke();t.globalAlpha=1;let r=t.createRadialGradient(_p/2,vp/2,vp*.2,_p/2,vp/2,vp*1.1);r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(1,`rgba(0,0,0,0.32)`),t.fillStyle=r,t.fillRect(0,0,_p,vp);let i=`rgba(226, 198, 132, 0.6)`,a=`#f4ecd6`,o=`rgba(226, 205, 164, 0.55)`;t.fillStyle=a,t.font=`600 46px "Cormorant Garamond", Georgia, serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`S I C   B O`,_p/2,50),t.fillStyle=o,t.font=`500 17px "Inter", system-ui, sans-serif`,t.fillText(`DREI WÜRFEL · ZAHLEN 1 BIS 6`,_p/2,84);function s(e,n){t.beginPath(),t.arc(e,n,3.4,0,Math.PI*2),t.fill()}t.save(),t.globalAlpha=.55;for(let[e,n]of[[58,5],[1990,4]]){t.strokeStyle=i,t.lineWidth=1.6,t.strokeRect(e-16,26,32,32),t.fillStyle=`rgba(232, 205, 144, 0.7)`;let r={4:[[-8,-8],[8,-8],[-8,8],[8,8]],5:[[-8,-8],[8,-8],[0,0],[-8,8],[8,8]]}[n];for(let[t,n]of r)s(e+t,42+n)}t.restore();let c=(e,n,r,a,{fill:o=`rgba(255,255,255,0.028)`,strong:s=!1}={})=>{t.fillStyle=o,t.fillRect(e,n,r,a),t.strokeStyle=s?`rgba(232, 205, 144, 0.75)`:i,t.lineWidth=s?3:2,t.strokeRect(e+1,n+1,r-2,a-2)};for(let e of Op){let n=e.key===`triple`;c(e.x,e.y,e.w,e.h,{fill:n?`rgba(163, 35, 29, 0.28)`:`rgba(255,255,255,0.028)`,strong:n});let r=e.x+e.w/2,i=e.y+e.h/2;e.total?(t.fillStyle=a,t.font=`600 76px "Cormorant Garamond", Georgia, serif`,t.fillText(e.label,r,i-22),t.fillStyle=o,t.font=`500 19px "Inter", system-ui, sans-serif`,t.fillText(e.sub,r,i+42)):(t.fillStyle=a,t.font=`600 38px "Inter", system-ui, sans-serif`,t.fillText(e.label,r,i-16),t.fillStyle=o,t.font=`500 20px "Inter", system-ui, sans-serif`,t.fillText(e.sub,r,i+30))}return t.fillStyle=`rgba(226, 205, 164, 0.42)`,t.font=`500 17px "Inter", system-ui, sans-serif`,t.textAlign=`center`,t.fillText(`KLEIN, GROSS, GERADE UND UNGERADE VERLIEREN BEI EINEM DREIFACH`,_p/2,858),t.strokeStyle=`rgba(226, 198, 132, 0.55)`,t.lineWidth=4,t.strokeRect(8,8,2032,876),t.strokeStyle=`rgba(226, 198, 132, 0.2)`,t.lineWidth=1.5,t.strokeRect(18,18,2012,856),hd(e,{aniso:16})}var jp={1:[0,0,0],6:[Math.PI,0,0],2:[-Math.PI/2,0,0],5:[Math.PI/2,0,0],3:[0,0,Math.PI/2],4:[0,0,-Math.PI/2]},Mp=new W(0,1,0);function Np(e){let t=new yt().setFromEuler(new $t(...jp[e]));return new yt().setFromAxisAngle(Mp,lf(0,Math.PI*2)).multiply(t)}function Pp(e){let t=new G;t.position.set(6.1,0,1),e.scene.add(t);let n=Id([1,1],!0),r=Nd([3,3]),i=Sf({w:2.4,d:2,h:.82,feltTex:r,woodTex:n});t.add(i.group);let a=i.topY+.018,o=new K(new uo(2.34,1.94),new Y({map:r.map,normalMap:r.normal,roughnessMap:r.rough,roughness:.94,metalness:0}));o.rotation.x=-Math.PI/2,o.position.set(0,a-.001,0),o.receiveShadow=!0,t.add(o);let s=Ap(),c=new K(new uo(mp,hp),new Y({map:s,normalMap:hd(vd(s.image,.65),{srgb:!1}),roughness:.93,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));c.rotation.x=-Math.PI/2,c.position.set(0,a+.001,gp),c.receiveShadow=!0,t.add(c);for(let[e,n,r,i]of[[2.3,.01,0,gp-hp/2],[2.3,.01,0,.99],[.01,hp,-1.125,gp],[.01,hp,mp/2,gp]]){let o=new K(new q(e,.007,n),Z);o.position.set(r,a+.002,i),t.add(o)}let l=-.5,u=1.84,d=.92,f=new Y({color:3347727,roughness:.62,metalness:.06}),p=.028;for(let[e,n,r,i]of[[u,.035,0,l-d/2],[u,.035,0,-.03999999999999998],[.035,d,-.92,l],[.035,d,u/2,l]]){let o=new K(new q(e,p,n),f);o.position.set(r,a+p/2,i),o.castShadow=!0,o.receiveShadow=!0,t.add(o);let s=new K(new q(e,.006,n),Z);s.position.set(r,a+p+.002,i),t.add(s)}for(let e of[-1,1])for(let n of[-1,1]){let r=new K(new J(.022,.022,.05,12),Z);r.position.set(e*u*.5,a+.022,l+n*d*.5),r.castShadow=!0,t.add(r)}let m=.13,h=new q(m,m,m),g={1:new Y({map:ef(1),roughness:.34,metalness:.02,envMapIntensity:.7}),2:new Y({map:ef(2),roughness:.34,metalness:.02,envMapIntensity:.7}),3:new Y({map:ef(3),roughness:.34,metalness:.02,envMapIntensity:.7}),4:new Y({map:ef(4),roughness:.34,metalness:.02,envMapIntensity:.7}),5:new Y({map:ef(5),roughness:.34,metalness:.02,envMapIntensity:.7}),6:new Y({map:ef(6),roughness:.34,metalness:.02,envMapIntensity:.7})},_=[g[3],g[4],g[1],g[6],g[2],g[5]],v=[new W(-.26,0,-.4),new W(.03,0,-.55),new W(.27,0,-.37)],y=v.map(e=>e.clone()),b=v.map((e,n)=>{let r=new K(h,_);return r.castShadow=!0,r.receiveShadow=!0,r.position.set(e.x,a+m/2,e.z),r.quaternion.copy(Np(n+1)),t.add(r),r}),x=new K(new J(.075,.068,.17,20,1,!0),new Y({color:3805709,roughness:.72,metalness:.03,side:2}));x.rotation.z=Math.PI/2,x.position.set(1.03,a+.076,-.72),x.castShadow=!0,t.add(x);let S=new K(new mo(.075,.007,8,24),Z);S.rotation.y=Math.PI/2,S.position.set(1.115,a+.076,-.72),t.add(S);let C=new K(new q(.22,.014,.1),bf);C.position.set(-1.04,a+.007,-.55),t.add(C);for(let e=0;e<2;e++){let n=cf([25,100][e]);n.position.set(-1.1+e*.11,a+.02,-.55),t.add(n)}let w=new $r({transparent:!0,opacity:0,depthWrite:!1}),T=[],E=new Map,D=[],O=null,k=!1,A=0,j=(e,t)=>({x:(e/_p-.5)*mp,z:(t/vp-.5)*hp+gp});for(let e of Op){let n=j(e.x+e.w/2,e.y+e.h/2),r=new K(new uo(e.w/_p*mp,e.h/vp*hp),w);r.rotation.x=-Math.PI/2,r.position.set(n.x,a+.008,n.z),r.userData={bet:e.key,cx:n.x,cz:n.z},t.add(r),T.push(r)}function M(){let e=0;for(let t of E.values())e+=t.amount;return e}function N(e,n){let r=T.find(t=>t.userData.bet===e);if(!r)return;let i=E.get(e)||{amount:0,chips:[]},o=i.chips.length,s=cf(n);s.position.set(r.userData.cx+lf(-.014,.014),a+.014+o*.0085,r.userData.cz+lf(-.014,.014)),s.rotation.y=lf(0,Math.PI),s.userData.appear=0,s.userData.baseY=s.position.y,s.position.y+=.13,i.chips.push(s),i.amount=uf(i.amount+n),E.set(e,i),D.push(s),t.add(s)}function P(t){if(k)return;let n=e.chip();e.store.can(n)?(e.spend(n),N(t,n),e.audio.chip(),e.setStake(M()),V(e.actions)):e.toast(`Nicht genug Guthaben für diesen Jeton`)}function F(n=!1){if(k)return;let r=M();r>0&&e.win(r);for(let e of E.values())for(let n of e.chips)t.remove(n);for(let e=D.length-1;e>=0;e--)t.children.includes(D[e])||D.splice(e,1);E.clear(),e.setStake(0),e.renderAccount(),n||V(e.actions)}function ee(){if(k||!O)return;let t=uf(O.reduce((e,t)=>e+t.amount,0));if(!e.store.can(t))e.toast(`Für die Wiederholung fehlen ${df(t-e.store.room())}`);else{F(!0);for(let e of O)N(e.key,e.amount);e.audio.chip(),e.setStake(M()),e.renderAccount(),V(e.actions)}}function I(e,t,n){if(e===`small`)return!n&&t>=4&&t<=10?2:0;if(e===`big`)return!n&&t>=11&&t<=17?2:0;if(e===`even`)return!n&&t%2==0?2:0;if(e===`odd`)return!n&&t%2==1?2:0;if(e===`triple`)return n?31:0;if(e.charAt(0)===`t`){let n=Number(e.slice(1));return n===t?yp[n]+1:0}return 0}let te=cp();function L(e,t,n){let r=new W(y[n].x+lf(-.04,.04),a+m/2,y[n].z+lf(-.04,.04)),i=new W(r.x*.25+lf(-.05,.05),a+.62,.06);e.position.copy(i);let o=new yt().setFromEuler(new $t(lf(0,Math.PI*2),lf(0,Math.PI*2),lf(0,Math.PI*2))),s=Np(t),c=new W(lf(-1,1),lf(-1,1),lf(-1,1)).normalize(),l=new yt,u=new yt,d=1.45+n*.09;return te.run(d,t=>{let d=Math.min(1,t/.66),f=t<.66?Math.abs(Math.sin(d*Math.PI*2.6))*(1-d)*.09:Math.abs(Math.sin((t-.66)/.34*Math.PI*2))*.035*(1-t);e.position.set(i.x+(r.x-i.x)*d+Math.sin(t*8+n)*.018*(1-d),a+m/2+(1-d)*(1-d)*.6+f,i.z+(r.z-i.z)*d);let p=Math.min(1,Math.max(0,(t-.08)/.92));l.copy(o).slerp(s,p*p*(3-2*p)),u.setFromAxisAngle(c,(1-t)*(1-t)*15),e.quaternion.copy(l).multiply(u)}).then(()=>{e.position.copy(r),e.quaternion.copy(s),y[n].set(r.x,0,r.z)})}async function ne(t){let n=t[0]+t[1]+t[2],r=t[0]===t[1]&&t[1]===t[2],i=0,a=0;for(let[e,t]of E){a+=t.amount;let o=I(e,n,r);o>0&&(i+=t.amount*o)}i=uf(i),a=uf(a),i>0&&e.win(i);let o=uf(i-a);i>0?e.audio.win(i>a*3):e.audio.lose(),e.flash(String(n),`${t.join(` · `)}${r?` · Dreifach`:``} · ${o>=0?`+`:``}${df(o)}`,o>0?`win`:o===0?``:`lose`);for(let e of E.values())for(let t of e.chips)t.userData.sweep=0,t.userData.baseY=t.position.y;E.clear(),e.setStake(0),e.renderAccount(),await te.wait(.5),e.afterRound()}async function R(){if(k)return;if(M()<pp){e.toast(`Mindesteinsatz ${df(pp)} — setzen Sie mehr Jetons.`);return}k=!0;let t=++A;O=Array.from(E.entries()).map(([e,t])=>({key:e,amount:t.amount})),V(e.actions),e.setHint(`Die Würfel sind unterwegs …`),e.audio.dice();let n=[0,1,2].map(()=>1+Math.floor(Math.random()*6));await Promise.all(b.map((e,t)=>L(e,n[t],t))),t===A&&(await ne(n),t===A&&(k=!1,e.setHint(`Klicken Sie auf den Filz, um Jetons zu setzen.`),V(e.actions)))}function z(e){let t=e.intersectObjects(T,!1)[0];return t?t.object:null}function re(e){if(k)return;let t=z(e);t&&P(t.userData.bet)}function B(e){return!k&&!!z(e)}function V(t){t.innerHTML=``,t.appendChild(e.button(`Würfeln`,R,{primary:!0,disabled:k||M()<pp})),t.appendChild(e.button(`Einsätze löschen`,()=>F(),{disabled:k||M()===0})),t.appendChild(e.button(`Letzte Einsätze`,ee,{disabled:k||!O}))}function ie(e){te.update(e);for(let n of D){if(n.userData.appear!==void 0&&n.userData.appear<1){n.userData.appear=Math.min(1,n.userData.appear+e*7);let t=n.userData.appear;n.position.y=n.userData.baseY+(1-t)*(1-t)*.13}if(n.userData.sweep!==void 0){n.userData.sweep+=e*2.2;let r=Math.min(1,n.userData.sweep);n.position.y=n.userData.baseY-r*.32,n.scale.setScalar(Math.max(.001,1-r)),r>=1&&t.children.includes(n)&&t.remove(n)}}}return{id:`dice`,name:`Sic Bo`,blurb:`Drei Würfel, ein Wurf. Klein, Groß, Dreifach oder eine exakte Summe.`,tagline:`Sic Bo — drei Würfel fallen, und mit ihnen jede Wette auf dem Filz.`,hint:`Klicken Sie auf den Filz, um Jetons zu setzen.`,meta:[`ab 10 €`,`180 : 1`],camera:{pos:[6.1,2.6,5.25],look:[6.1,1,.95],fov:40},station:t,stake:M,enter(){V(e.actions),e.setStake(M()),e.setHint(`Klicken Sie auf den Filz, um Jetons zu setzen.`)},leave(){},update:ie,onPointer:re,hover:B,renderActions:V,reset(){A++,k=!1,te.clear(),F(!0),O=null,b.forEach((e,t)=>{e.position.set(v[t].x,a+m/2,v[t].z),e.quaternion.copy(Np(t+1)),y[t].set(v[t].x,0,v[t].z)})}}}var Fp=5,Ip=8,Lp=[`seven`,`crown`,`diamond`,`bell`,`cherry`,`bar`],Rp={seven:2,crown:4,diamond:6,bell:8,cherry:10,bar:10},zp={seven:500,crown:100,diamond:40,bell:18,cherry:12,bar:8},Bp={seven:`Sieben`,crown:`Krone`,diamond:`Diamant`,bell:`Glocke`,cherry:`Kirsche`,bar:`Bar`},Vp=[[[0,0],[1,0],[2,0]],[[0,1],[1,1],[2,1]],[[0,2],[1,2],[2,2]],[[0,0],[1,1],[2,2]],[[0,2],[1,1],[2,0]]],Hp=1.12,Up=[-.27,0,.27],Wp=.24,Gp=.56,Kp=Gp/3;function qp(){let e=0;for(let t of Lp)e+=Rp[t];let t=Math.random()*e;for(let e of Lp)if(t-=Rp[e],t<=0)return e;return`bar`}function Jp(e){let t=md(256,256*e.length),n=t.getContext(`2d`);e.forEach((e,t)=>{let r=t*256,i=n.createLinearGradient(0,r,0,r+256);i.addColorStop(0,`#e6d6b0`),i.addColorStop(.16,`#fffaf0`),i.addColorStop(.5,`#fffdf6`),i.addColorStop(.84,`#f6ecd6`),i.addColorStop(1,`#ddcba4`),n.fillStyle=i,n.fillRect(0,r,256,256),nf(n,e,128,r+128,163.84),n.strokeStyle=`rgba(120, 95, 50, 0.32)`,n.lineWidth=2,n.strokeRect(1,r+1,254,254)}),gd(n,256,256*e.length,5);let r=hd(t,{aniso:16});return r.wrapS=l,r.wrapT=l,r.repeat.set(1,3/e.length),r}function Yp(){let e=1024,t=md(e,256),n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,256);return r.addColorStop(0,`#2a0f0c`),r.addColorStop(.55,`#12090b`),r.addColorStop(1,`#2a0f0c`),n.fillStyle=r,n.fillRect(0,0,e,256),n.strokeStyle=`rgba(232, 196, 120, 0.85)`,n.lineWidth=8,n.strokeRect(12,12,1e3,232),n.lineWidth=2,n.strokeRect(30,30,964,196),n.fillStyle=`#f6dda2`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`600 118px "Cormorant Garamond", Georgia, serif`,n.shadowColor=`rgba(255, 190, 90, 0.95)`,n.shadowBlur=34,n.fillText(`ROYALE`,e/2,117.76),n.shadowBlur=0,n.font=`600 30px "Inter", sans-serif`,n.fillStyle=`rgba(246, 221, 162, 0.75)`,n.letterSpacing=`12px`,n.fillText(`FÜNF LINIEN`,e/2,194.56),hd(t,{aniso:16})}function Xp(e,t={}){let n=t.x??11.6,r=t.z??-9.6,i=new G;i.position.set(n,0,r),e.scene.add(i);let a=cp(),o=new Eo({color:1708044,roughness:.22,metalness:.12,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:.9}),s=new Y({color:0xd8d8d8,metalness:1,roughness:.18,envMapIntensity:1.2}),c=new Y({color:0xffd79a,emissive:0xffb45e,emissiveIntensity:1.5,roughness:.35}),l=new K(new q(1.16,.16,.74),o);l.position.y=.08,l.castShadow=!0,l.receiveShadow=!0,i.add(l);let u=new K(new q(1.19,.03,.77),bf);u.position.y=.165,i.add(u);let d=new K(new q(1,1.44,.6),o);d.position.y=.88,d.castShadow=!0,d.receiveShadow=!0,i.add(d);for(let e of[-1,1]){let t=new K(new q(.035,1.44,.035),Z);t.position.set(e*.483,.88,.29),t.castShadow=!0,i.add(t)}let f=new K(new q(1.04,.34,.62),o);f.position.y=1.77,f.castShadow=!0,i.add(f);let p=Yp(),m=new K(new uo(.92,.27),new Y({map:p,emissiveMap:p,emissive:0xffbf7a,emissiveIntensity:.85,roughness:.42,metalness:.2}));m.position.set(0,1.77,.312),i.add(m);let h=new ps(0xffb765,1.6,2.4,2);h.position.set(0,1.72,.55),i.add(h);let g=new K(new q(1.08,.035,.66),Z);g.position.y=1.955,i.add(g);let _=[],v=new po(.022,10,8),y=[];for(let e=0;e<11;e++)y.push(-.46+e*.092);for(let e of y)for(let t of[1.61,1.945]){let n=new K(v,c.clone());n.position.set(e,t,.315),i.add(n),_.push(n)}let b=[],x=[],S=[],C=[0,1,2],w=new K(new q(.82,.64,.02),new Y({color:526090,roughness:.85}));w.position.set(0,Hp,.298),i.add(w);for(let e=0;e<3;e++){let t=[];for(let e=0;e<Ip;e++)t.push(qp());b.push(t);let n=Jp(t);x.push(n);let r=new K(new uo(Wp,Gp),new Y({map:n,emissiveMap:n,emissive:0xffffff,emissiveIntensity:.55,roughness:.62,metalness:.04,envMapIntensity:.4}));r.position.set(Up[e],Hp,.306),i.add(r),S.push(r);let a=md(64,256),o=a.getContext(`2d`),s=o.createLinearGradient(0,0,0,256);s.addColorStop(0,`rgba(0,0,0,0.55)`),s.addColorStop(.28,`rgba(0,0,0,0)`),s.addColorStop(.72,`rgba(0,0,0,0)`),s.addColorStop(1,`rgba(0,0,0,0.55)`),o.fillStyle=s,o.fillRect(0,0,64,256);let c=new K(new uo(Wp,Gp),new $r({map:hd(a),transparent:!0,depthWrite:!1}));c.position.set(Up[e],Hp,.308),i.add(c)}for(let e of[-.135,.135]){let t=new K(new q(.014,.62,.028),Z);t.position.set(e,Hp,.318),i.add(t)}for(let[e,t,n,r]of[[.84,.03,0,1.445],[.84,.03,0,.7950000000000002]]){let a=new K(new q(e,t,.05),Z);a.position.set(n,r,.32),i.add(a)}for(let e of[-1,1]){let t=new K(new q(.03,.68,.05),Z);t.position.set(e*.417,Hp,.32),i.add(t)}let T=new K(new uo(.82,.64),new Eo({color:0xcfe4dd,metalness:.1,roughness:.06,transparent:!0,opacity:.1,envMapIntensity:1.4,side:2}));T.position.set(0,Hp,.334),i.add(T);let E=e=>Hp+(1-e)*Kp,D=Vp.map(e=>{let[t,n]=[e[0],e[2]],r=Up[t[0]],a=Up[n[0]],o=E(t[1]),s=E(n[1]),c=new K(new uo(Math.hypot(a-r,s-o),.014),new $r({color:0xffd27a,transparent:!0,opacity:0,blending:2,depthWrite:!1}));return c.position.set((r+a)/2,(o+s)/2,.338),c.rotation.z=Math.atan2(s-o,a-r),i.add(c),c}),O=0,k=[],A=new G;A.position.set(.56,.82,.02),i.add(A);let j=new K(new J(.06,.07,.1,14),s);j.rotation.z=Math.PI/2,j.position.set(.03,0,0),i.add(j);let M=new K(new J(.018,.018,.52,10),s);M.position.y=.26,A.add(M);let N=new K(new po(.055,18,14),Z);N.position.y=.53,A.add(N),A.rotation.z=-.12;let P=new K(new q(.72,.13,.2),o);P.position.set(0,.5,.36),P.castShadow=!0,i.add(P);let F=new K(new q(.74,.02,.22),Z);F.position.set(0,.565,.36),i.add(F);let ee=new K(new q(.64,.02,.13),new Y({color:328965,roughness:.9}));ee.position.set(0,.578,.36),i.add(ee);for(let e=0;e<3;e++){let t=new K(new J(.028,.028,.02,14),e===1?Z:s);t.rotation.x=Math.PI/2,t.position.set(-.14+e*.14,.7,.305),i.add(t)}let I=[],te=new W(0,.59,.36);function L(){I.forEach(e=>i.remove(e)),I.length=0}function ne(){L();let e=[],t=R;for(let n of[1e3,500,100,25,10,5,1])for(;t>=n-.001&&e.length<14;)e.push(n),t=uf(t-n);e.forEach((e,t)=>{let n=cf(e);n.position.set(te.x+t%3*.006,te.y+t*.0085,te.z+t%2*.004),n.rotation.y=Math.random()*Math.PI,i.add(n),I.push(n)})}let R=0,z=!1;function re(e,t){return b[e][(C[e]-1+t+Ip)%Ip]}function B(e){return((6-e)/Ip%1+1)%1}function V(e,t){let n=B(t);return x[e].offset.y=n,n}for(let e=0;e<3;e++)C[e]=Math.floor(Math.random()*Ip),V(e,C[e]);function ie(e){let t=e/Vp.length,n=0,r=[];return Vp.forEach((e,i)=>{let a=e.map(([e,t])=>re(e,t));if(a[0]===a[1]&&a[1]===a[2]){let e=zp[a[0]]||0;e>0&&(n+=e*t,r.push({idx:i,sym:a[0],mult:e,three:!0}))}else{let e={};for(let t of a)e[t]=(e[t]||0)+1;for(let a in e)if(e[a]===2&&(a===`cherry`||a===`bar`)){n+=.5*t,r.push({idx:i,sym:a,mult:.5,three:!1});break}}}),{total:uf(n),wins:r}}function ae(t){t.innerHTML=``;let n=e.store.room();t.appendChild(e.button(`+ ${df(e.chip())}`,oe,{disabled:z||e.chip()>n-R+.004})),t.appendChild(e.button(`Drehen`,ce,{primary:!0,disabled:z||R<Fp||R>n+.004})),t.appendChild(e.button(`Einsatz löschen`,se,{disabled:z||R===0}))}function oe(){if(z)return;let t=e.chip();R+t>e.store.room()+.004?e.toast(`Nicht genug Guthaben für diesen Jeton`):(R=uf(R+t),ne(),e.audio.chip(),e.setStake(R),ae(e.actions))}function se(){z||R===0||(R=0,L(),e.setStake(0),ae(e.actions))}async function ce(){if(z)return;if(R<Fp){e.toast(`Mindesteinsatz ${df(Fp)}`);return}if(!e.store.can(R)){e.toast(`Nicht genug Guthaben`);return}let t=R;z=!0,e.spend(t),R=0,L(),e.setStake(0),e.renderAccount(),e.setHint(`Walzen laufen …`),ae(e.actions),C[0]=Math.floor(Math.random()*Ip),C[1]=Math.floor(Math.random()*Ip),C[2]=Math.floor(Math.random()*Ip),k=[],O=0,D.forEach(e=>e.material.opacity=0),a.run(.28,e=>{A.rotation.z=-.12-.55*Math.sin(e*Math.PI*.5)}).then(()=>{a.run(.5,e=>{A.rotation.z=-.67+.55*e},e=>e*e)});let n=[1.55,2.05,2.55],r=[];for(let t=0;t<3;t++){let i=x[t],o=i.offset.y,s=(B(C[t])-o%1+1)%1;s+=3+t*.7;let c=o+s;r.push(a.run(n[t],e=>{i.offset.y=o+s*e},lp).then(()=>{i.offset.y=c,e.audio.tick()}))}await Promise.all(r);let i=ie(t);if(i.total,e.setHint(``),i.total>0){e.win(i.total),e.audio.win(i.total>t*4);let n=i.wins.reduce((e,t)=>t.mult>e.mult?t:e,i.wins[0]);e.flash(df(i.total),`${i.wins.length} Linie${i.wins.length>1?`n`:``} · ${Bp[n.sym]} · Einsatz ${df(t)}`,`win`),k=i.wins.map(e=>e.idx),O=2.6}else e.audio.lose(),e.flash(`Kein Gewinn`,`Einsatz ${df(t)} verloren`,`lose`);e.renderAccount(),z=!1,ae(e.actions),e.afterRound()}function le(e){a.update(e);let t=a.time;if(m.material.emissiveIntensity=1.15+Math.sin(t*2.1)*.25,_.forEach((e,n)=>{e.material.emissiveIntensity=1.1+Math.max(0,Math.sin(t*3.2-n*.55))*2.6}),h.intensity=2.6+Math.sin(t*2.1)*.5,O>0){O-=e;let n=.55+.45*Math.sin(t*10);D.forEach(e=>{e.material.opacity=0}),k.forEach(e=>{let t=D[e];t&&(t.material.opacity=.25+n*.55)}),O<=0&&(D.forEach(e=>e.material.opacity=0),k=[])}}return{id:t.id??`slots`,name:t.name??`Spielautomat`,hidden:t.hidden??!1,blurb:`Drei Walzen, fünf Gewinnlinien und ein Hebel, der nie lange stillsteht.`,tagline:`Der Automat — fünf Linien, drei Walzen, kein Erbarmen.`,hint:`Einsatz mit den Jetons aufbauen, dann den Hebel ziehen.`,meta:[`ab 5 €`,`500 : 1`],camera:{pos:[n,2.05,r+3.35],look:[n,1.3,r+.1],fov:42},station:i,stake:()=>R,enter(){ae(e.actions),e.setStake(R),e.setHint(`Einsatz mit den Jetons aufbauen, dann den Hebel ziehen.`)},leave(){},update:le,renderActions:ae,reset(){a.clear(),z=!1,R=0,L(),C[0]=Math.floor(Math.random()*Ip),C[1]=Math.floor(Math.random()*Ip),C[2]=Math.floor(Math.random()*Ip);for(let e=0;e<3;e++)V(e,C[e]);O=0,k=[],D.forEach(e=>e.material.opacity=0),e.setStake(0)}}}var Zp=10,Qp=Math.PI*2,$p=24,em=Qp/$p,tm=1.66,nm=.7,rm=1.02,im={red:1,black:1,gold:5},am={red:`ROT`,black:`SCHWARZ`,gold:`GOLD`},om={red:-.6,black:0,gold:.6};function sm(){let e=Array($p).fill(null);for(let t=0;t<$p;t+=6)e[t]=`gold`;let t=0;for(let n=0;n<$p;n++)e[n]||(e[n]=t++%2==0?`red`:`black`);return e}var cm=sm(),lm={gold:`crown`,red:`seven`,black:`diamond`},um=new Map;function dm(e){if(um.has(e))return um.get(e);let t=md(256,256),n=t.getContext(`2d`),r=n.createRadialGradient(97.28,81.92,6,128,128,133.12);r.addColorStop(0,`#fffaf0`),r.addColorStop(.72,`#f2e6c8`),r.addColorStop(1,`#d5c199`),n.fillStyle=r,n.beginPath(),n.arc(128,128,107.52,0,Qp),n.fill(),n.strokeStyle=`rgba(150, 112, 42, 0.85)`,n.lineWidth=5,n.stroke(),n.beginPath(),n.arc(128,128,93.44,0,Qp),n.lineWidth=1.5,n.strokeStyle=`rgba(150, 112, 42, 0.4)`,n.stroke(),nf(n,lm[e]||`star`,128,128,128),gd(n,256,256,4);let i=hd(t,{aniso:8});return um.set(e,i),i}function fm(){let e=1024,t=md(e,288),n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,288);r.addColorStop(0,`#0f4c39`),r.addColorStop(.6,`#0a3a2b`),r.addColorStop(1,`#0c4735`),n.fillStyle=r,n.fillRect(0,0,e,288),n.globalAlpha=.13;for(let t=0;t<e;t+=3)n.strokeStyle=t%6?`#0a3527`:`#167a5a`,n.beginPath(),n.moveTo(t,0),n.lineTo(t,288),n.stroke();for(let t=0;t<288;t+=3)n.beginPath(),n.moveTo(0,t),n.lineTo(e,t),n.stroke();n.globalAlpha=1;for(let e of[{x:168,label:`ROT`,pay:`1 : 1`,color:`#a3231d`},{x:512,label:`SCHWARZ`,pay:`1 : 1`,color:`#14151a`},{x:856,label:`GOLD`,pay:`5 : 1`,color:`#b8892f`}])n.beginPath(),n.arc(e.x,150,104,0,Qp),n.fillStyle=e.color,n.fill(),n.lineWidth=5,n.strokeStyle=`rgba(232, 205, 144, 0.85)`,n.stroke(),n.beginPath(),n.arc(e.x,150,88,0,Qp),n.lineWidth=1.6,n.strokeStyle=`rgba(232, 205, 144, 0.45)`,n.stroke(),n.fillStyle=`#f6eeda`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`700 27px "Inter", system-ui, sans-serif`,n.fillText(e.label,e.x,142),n.font=`600 22px "Cormorant Garamond", Georgia, serif`,n.fillStyle=`rgba(246, 238, 218, 0.78)`,n.fillText(e.pay,e.x,176);return n.strokeStyle=`rgba(226, 198, 132, 0.42)`,n.lineWidth=4,n.strokeRect(8,8,1008,272),hd(t,{aniso:16})}function pm(e,t,n,r,i){let a=new xa;a.moveTo(Math.cos(n)*t,Math.sin(n)*t),a.absarc(0,0,t,n,r,!1),a.lineTo(Math.cos(r)*e,Math.sin(r)*e),a.absarc(0,0,e,r,n,!0),a.closePath();let o=new ao(a,{depth:i,bevelEnabled:!1,curveSegments:16,steps:1});return o.translate(0,0,-i/2),o.computeVertexNormals(),o}function mm(e){let t=new G;t.position.set(-11.6,0,-9.6),e.scene.add(t);let n=Id([1,1],!0),r=Ld([1,1]),i=cp(),a=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,o=new K(new J(.46,.52,.14,48),new Y({map:r.map,normalMap:r.normal,roughnessMap:r.rough,roughness:.2,metalness:.08,envMapIntensity:.9}));o.position.y=.07,o.castShadow=!0,o.receiveShadow=!0,t.add(o);let s=new K(new mo(.47,.018,10,64),Z);s.rotation.x=Math.PI/2,s.position.y=.145,t.add(s);let c=new K(new J(.075,.095,1.6,24),Z);c.position.set(0,.9,-.34),c.castShadow=!0,t.add(c);let l=new K(new J(.045,.045,.44,16),Z);l.rotation.x=Math.PI/2,l.position.set(0,tm,-.17),t.add(l);let u=new K(new q(.04,.04,.44),Z);u.position.set(0,1.91,-.16),u.castShadow=!0,t.add(u);let d=new K(new mo(.095,.022,10,24),bf);d.rotation.x=Math.PI/2,d.position.set(0,tm,-.34),t.add(d);let f=new K(new q(1.9,nm,.56),new Y({map:n.map,normalMap:n.normal,roughnessMap:n.rough,roughness:.36,metalness:.03}));f.position.set(0,nm/2,rm),f.castShadow=!0,f.receiveShadow=!0,t.add(f);let p=new K(new uo(1.9,.56),new Y({map:fm(),roughness:.94,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));p.rotation.x=-Math.PI/2,p.position.set(0,.702,rm),p.receiveShadow=!0,t.add(p);let m=new K(new q(1.93,.02,.59),Z);m.position.set(0,.706,rm),t.add(m),p.position.y=.718;let h=new G;h.position.set(0,tm,0),t.add(h);let g=new G;h.add(g);let _=new K(new J(.9299999999999999,.9299999999999999,.06,64),new Y({color:1379080,roughness:.6,metalness:.25}));_.rotation.x=Math.PI/2,_.position.z=-.045,_.castShadow=!0,g.add(_);let v={red:new Eo({color:9379104,roughness:.36,metalness:.18,clearcoat:.55,clearcoatRoughness:.35,envMapIntensity:.85}),black:new Eo({color:1184535,roughness:.34,metalness:.22,clearcoat:.6,clearcoatRoughness:.3,envMapIntensity:.9}),gold:new Eo({color:0xb8892f,roughness:.24,metalness:.9,clearcoat:.4,clearcoatRoughness:.25,envMapIntensity:1.3})},y=.05;for(let e=0;e<$p;e++){let t=cm[e],n=(e-.5)*em,r=new K(pm(.2,.9149999999999999,n,(e+.5)*em,y),v[t]);r.castShadow=!0,r.receiveShadow=!0,g.add(r);let i=e*em,a=new K(new uo(.135,.135),new Y({map:dm(t),transparent:!0,roughness:.55,metalness:.05}));a.position.set(Math.cos(i)*.62,Math.sin(i)*.62,.029),a.rotation.z=i-Math.PI/2,g.add(a);let o=new K(new po(.017,14,10),Z);o.position.set(Math.cos(n)*.9049999999999999,Math.sin(n)*.9049999999999999,.037000000000000005),o.castShadow=!0,g.add(o);let s=new K(new q(.006,.055,.05),bf);s.position.set(Math.cos(n)*.56,Math.sin(n)*.56,y/2),s.rotation.z=n-Math.PI/2,g.add(s)}let b=new K(new mo(.9299999999999999,.026,14,96),Z);b.position.z=.005,b.castShadow=!0,g.add(b);let x=new K(new J(.185,.2,.13,40),Z);x.rotation.x=Math.PI/2,x.position.z=.055,x.castShadow=!0,g.add(x);for(let[e,t]of[[.185,.122],[.13,.121],[.075,.12]]){let n=new K(new mo(e,.008,8,40),bf);n.position.z=t,g.add(n)}let S=new K(new po(.055,20,16),Z);S.position.z=.135,S.castShadow=!0,g.add(S);let C=new G;C.position.set(0,.8899999999999999,.1),h.add(C);let w=new K(new q(.045,.24,.035),Z);w.position.y=.13,w.castShadow=!0,C.add(w);let T=new K(new Ui(.055,.16,4),Z);T.rotation.z=Math.PI,T.rotation.y=Math.PI/4,T.position.y=-.02,T.castShadow=!0,C.add(T);let E=new K(new mo(.08,.014,8,24),bf);E.rotation.x=Math.PI/2,E.position.y=.25,C.add(E);let D=new Map,O=[],k=new $r({transparent:!0,opacity:0,depthWrite:!1}),A=!1,j=0;for(let e of[`red`,`black`,`gold`]){let n=new K(new uo(.4,.4),k);n.rotation.x=-Math.PI/2,n.position.set(om[e],.73,rm),n.userData.bet=e,t.add(n),O.push(n)}function M(){let e=0;for(let t of D.values())e+=t.amount;return e}function N(n){if(A)return;let r=e.chip();if(!r||r<=0){e.toast(`Kein Jeton gewählt`);return}if(!e.store.can(r)){e.toast(`Nicht genug Guthaben für diesen Jeton`);return}e.spend(r);let i=D.get(n)||{amount:0,chips:[]},a=cf(r);a.position.set(om[n]+lf(-.015,.015),.73+i.chips.length*.0085,rm+lf(-.015,.015)),a.rotation.y=lf(0,Math.PI),a.userData.drop=0,a.userData.baseY=a.position.y,a.position.y+=.1,i.chips.push(a),i.amount+=r,D.set(n,i),t.add(a),e.audio.chip(),e.setStake(M()),ne(e.actions)}function P(n=!0){if(!A){if(n){let t=M();t>0&&e.win(t)}for(let e of D.values())for(let n of e.chips)t.remove(n);D.clear(),e.setStake(0),e.renderAccount(),ne(e.actions)}}function F(){if(A)return;if(M()<Zp){e.toast(`Mindesteinsatz ${df(Zp)} — setzen Sie mehr Jetons.`);return}A=!0;let t=++j;ne(e.actions),e.setHint(`Das Rad dreht — nichts geht mehr.`),e.audio.spin(a?2.4:6);let n=Math.floor(Math.random()*$p),r=cm[n],o=g.rotation.z,s=((Math.PI/2-n*em+lf(-.3,.3)*em-o)%Qp+Qp)%Qp,c=Qp*(4+Math.floor(Math.random()*3))+s,l=a?2.4:6,u=0,d=-1;i.run(l,t=>{let n=1-(1-t)**3,r=o+c*n;g.rotation.z=r;let a=Math.floor((r-o)/em);a!==u&&(u=a,i.time-d>.08&&(d=i.time,e.audio.tick()))},e=>e).then(()=>{g.rotation.z=o+c,ee(r,t)})}function ee(t,n){if(n!==j)return;let r=0,i=0;for(let[e,n]of D)r+=n.amount,e===t&&(i+=n.amount*(im[t]+1));i=Math.round(i*100)/100,i>0&&e.win(i);let a=Math.round((i-r)*100)/100,o=am[t],s=`${im[t]+1}×`;i>0?(e.audio.win(t===`gold`),e.flash(o,`${s} · ${a>=0?`+`:``}${df(a)}`,`win`)):(e.audio.lose(),e.flash(o,`${s} · −${df(r)}`,`lose`));let c=[];for(let e of D.values())c.push(...e.chips);D.clear(),e.setStake(0),e.renderAccount(),c.forEach((e,t)=>{setTimeout(()=>{e.userData.sweep=0},t*26)}),A=!1,e.setHint(`Setzen Sie auf Rot, Schwarz oder Gold.`),ne(e.actions),e.afterRound()}function I(e){let t=e.intersectObjects(O,!1)[0];return t?t.object:null}function te(e){if(A)return;let t=I(e);t&&N(t.userData.bet)}function L(e){return!A&&!!I(e)}function ne(t){if(t){t.innerHTML=``,t.appendChild(e.button(`Drehen`,F,{primary:!0,disabled:A||M()<Zp}));for(let n of[`red`,`black`,`gold`])t.appendChild(e.button(am[n],()=>N(n),{disabled:A||!e.store.can(e.chip())}));t.appendChild(e.button(`Einsätze löschen`,()=>P(!0),{disabled:A||M()===0}))}}function R(e){i.update(e);for(let n of t.children.slice()){if(n.userData.drop!==void 0&&n.userData.drop<1){n.userData.drop=Math.min(1,n.userData.drop+e*7);let t=n.userData.drop;n.position.y=n.userData.baseY+(1-t)*(1-t)*.1}if(n.userData.sweep!==void 0){n.userData.sweep+=e*2.2;let r=Math.min(1,n.userData.sweep);n.position.y=n.userData.baseY+r*.06,n.scale.setScalar(Math.max(.001,1-r)),r>=1&&(t.remove(n),n.userData.sweep=void 0)}}A||(T.material=Z)}return{id:`wheel`,name:`Glücksrad`,blurb:`Vierundzwanzig Felder, vier davon in Gold. Ein Zeiger, keine Gnade.`,tagline:`Das Glücksrad — vier goldene Felder gegen den Rest des Saals.`,hint:`Setzen Sie auf Rot, Schwarz oder Gold.`,meta:[`ab 10 €`,`5 : 1`],camera:{pos:[-11.6,2.55,-4.85],look:[-11.6,1.3,-9.55],fov:44},station:t,stake:M,enter(){ne(e.actions),e.setStake(M()),e.setHint(`Setzen Sie auf Rot, Schwarz oder Gold.`)},leave(){},update:R,onPointer:te,hover:L,renderActions:ne,reset(){j++,i.clear(),A=!1;for(let e of D.values())for(let n of e.chips)t.remove(n);D.clear(),g.rotation.z=Math.PI/2,e.setStake(0)}}}var hm=-5.2,gm=-6.4,_m=.028,vm=1.4,ym=.775,bm=.066,xm=.72,Sm=.82,Cm=4.2,wm=-.86,Tm=.72,Em={1:`#f4c11b`,2:`#1b4fa3`,3:`#bf2026`,4:`#5d2f86`,5:`#e0781f`,6:`#13703c`,7:`#701f28`,8:`#141414`,9:`#f4c11b`,10:`#1b4fa3`,11:`#bf2026`,12:`#5d2f86`,13:`#e0781f`,14:`#13703c`,15:`#701f28`},Dm=[[-1.4,-.775],[-1.4,ym],[0,-.775],[0,ym],[vm,-.775],[vm,ym]];function Om(e){let t=md(256,256),n=t.getContext(`2d`),r=Em[e]||`#f6f0e2`;n.fillStyle=`#f8f3e6`,n.fillRect(0,0,256,256),e>=9?(n.fillStyle=r,n.fillRect(0,74.24,256,107.52)):(n.fillStyle=r,n.fillRect(0,0,256,256));for(let t of[128])n.beginPath(),n.arc(128,t,39.68,0,Math.PI*2),n.fillStyle=`#fbf7ec`,n.fill(),n.strokeStyle=`rgba(40,32,20,0.18)`,n.lineWidth=2,n.stroke(),n.fillStyle=`#161310`,n.font=`700 51px "Inter", Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(e),128,t+1.536);return gd(n,256,256,10),hd(t,{aniso:8})}function km(){let e=md(128,128),t=e.getContext(`2d`);return t.fillStyle=`#faf5e8`,t.fillRect(0,0,128,128),t.fillStyle=`#b8231f`,t.beginPath(),t.arc(64,64,11.52,0,Math.PI*2),t.fill(),gd(t,128,128,8),hd(e,{aniso:8})}function Am(e){let t=new G;t.position.set(hm,0,gm),e.scene.add(t);let n=Id([2,1],!0),r=Nd([3,2],`#0a5a3c`),i=Rd([2,2]),a=new Y({map:n.map,normalMap:n.normal,roughnessMap:n.rough,roughness:.34,metalness:.04,envMapIntensity:.5}),o=new Y({map:r.map,normalMap:r.normal,roughnessMap:r.rough,roughness:.96,metalness:0}),s=new Y({map:i.map,normalMap:i.normal,roughnessMap:i.rough,metalness:1,roughness:.3,envMapIntensity:1.2}),c=new K(new q(2.82,.05,1.57),o);c.position.y=.775,c.receiveShadow=!0,t.add(c);let l=new K(new q(3.0999999999999996,.18,1.85),a);l.position.y=.65,l.castShadow=!0,l.receiveShadow=!0,t.add(l);let u=.11,d=new Y({map:r.map,normalMap:r.normal,roughness:.95,metalness:0});for(let[e,n,r,i]of[[3.04,u,0,.8300000000000001],[3.04,u,0,-.775-u/2],[u,1.79,1.4549999999999998,0],[u,1.79,-1.4-u/2,0]]){let a=new K(new q(e,.085,n),d);a.position.set(r,.8375,i),a.castShadow=!0,a.receiveShadow=!0,t.add(a)}for(let[e,n,r,i]of[[3.2399999999999998,.17,0,.935],[3.2399999999999998,.17,0,-.935],[.17,2.05,1.5599999999999998,0],[.17,2.05,-1.4-.16,0]]){let o=new K(new q(e,.045,n),a);o.position.set(r,.907,i),o.castShadow=!0,o.receiveShadow=!0,t.add(o)}for(let[e,n,r,i]of[[3.26,.012,0,1.02],[3.26,.012,0,-1.02],[.012,2.0700000000000003,1.645,0],[.012,2.0700000000000003,-1.645,0]]){let a=new K(new q(e,.012,n),s);a.position.set(r,.929,i),t.add(a)}let f=new Y({color:461066,roughness:.9,metalness:.1}),p=new Y({color:2364945,roughness:.55,metalness:.15});for(let[e,n]of Dm){let r=new K(new J(bm,bm,.06,18,1,!0),f);r.position.set(e,.772,n),t.add(r);let i=new K(new Hi(bm,18),f);i.rotation.x=-Math.PI/2,i.position.set(e,.745,n),t.add(i);let a=new K(new mo(bm*.98,.012,6,20),Z);a.rotation.x=Math.PI/2,a.position.set(e,.802,n),t.add(a);let o=new K(new mo(bm*1.06,.015,6,20),p);o.rotation.x=Math.PI/2,o.position.set(e,.806,n),t.add(o)}let m=new q(.15,.56,.15);for(let e of[-1,1])for(let n of[-1,1]){let r=new K(m,a);r.position.set(e*1.3499999999999999,.28+.01,n*.755),r.castShadow=!0,t.add(r);let i=new K(new J(.075,.085,.05,12),s);i.position.set(e*1.3499999999999999,.025,n*.755),t.add(i)}let h=new K(new q(vm*2-.1,.14,ym*2-.1),a);h.position.y=.48000000000000004,t.add(h);let g=xf(`Billard`,{w:.9,h:.16,size:120});g.position.set(0,.6000000000000001,1.075),t.add(g),Cf(e.scene,{x:hm,y:3,z:gm,target:[hm,.9,gm],intensity:46,angle:.78,penumbra:.8,shadow:!1});let _=new G,v=new Y({color:1331515,roughness:.45,metalness:.35,side:2}),y=new K(new J(.22,.62,.22,4,1,!0),v);y.rotation.y=Math.PI/4,y.position.set(hm,2.96,gm),_.add(y);let b=new K(new mo(.62,.012,6,4),Z);b.rotation.x=Math.PI/2,b.rotation.z=Math.PI/4,b.position.set(hm,2.85,gm),_.add(b);let x=new K(new J(.008,.008,4.4,5),new Y({color:657930}));x.position.set(hm,5.1,gm),_.add(x),e.scene.add(_);let S=new po(_m,20,14),C=new Map;function w(e){return C.has(e)||C.set(e,new Eo({map:e===0?km():Om(e),roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15})),C.get(e)}let T=[];for(let e=0;e<=15;e++){let n=new K(S,w(e));n.castShadow=!0,n.receiveShadow=!1,t.add(n),T.push({num:e,mesh:n,x:0,z:0,vx:0,vz:0,potted:!1})}let E=T[0],D=new Y({map:n.map,roughness:.32,metalness:.05}),O=new J(.0075,.0115,1.32,10);O.rotateZ(Math.PI/2);let k=new K(O,D);k.castShadow=!0;let A=new G;A.add(k);let j=new K(new J(.0085,.0085,.03,10),new Y({color:3107727,roughness:.6}));j.rotation.z=Math.PI/2,j.position.x=-.675,A.add(j),k.position.x=.675,A.position.y=.8280000000000001,t.add(A);let M=new $r({color:0xf6e8c4,transparent:!0,opacity:.32,depthWrite:!1}),N=new G;N.position.y=.804,t.add(N);let P=new K(new uo(1,.012),M);P.rotation.x=-Math.PI/2,N.add(P);let F=new K(new fo(_m*1.5,_m*1.75,28),new $r({color:0xf6e8c4,transparent:!0,opacity:.28,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.position.y=.804,t.add(F);let ee={x:1,z:0},I=.6,te=!1,L=!1,ne=0,R=0,z=0,re=0,B=new kr(new W(0,1,0),-.8),V=new W;new W;function ie(e,t,n){e.x=t,e.z=n,e.vx=0,e.vz=0,e.potted=!1,e.mesh.visible=!0,e.mesh.position.set(t,.8280000000000001,n),e.mesh.rotation.set(0,0,0)}function ae(){te=!1,R=0,z=0,ee={x:1,z:0},ie(E,wm,0);let e=[1,9,2,10,8,3,11,4,12,5,13,6,14,7,15],t=0;for(let n=0;n<5;n++)for(let r=0;r<=n;r++){let i=e[t++];ie(T[i],Tm+_m*1.78*n,(r-n/2)*(_m*2.03))}for(let e of T)e.potted&&(e.mesh.visible=!1);oe()}function oe(){let t=T.filter(e=>e.num!==0&&e.num!==8&&!e.potted).length,n=T[8].potted?`Die 8 ist gefallen.`:`Noch ${t} Kugeln · die 8 zuletzt · ${z} ${z===1?`Stoß`:`Stöße`}`;e.setHint(n)}function se(){let e=[[wm,0],[wm,.18],[wm,-.18],[-1.02,0],[-.7,0],[-.4,0]];for(let[t,n]of e){let e=!0;for(let r of T)if(!(r===E||r.potted)&&Math.hypot(r.x-t,r.z-n)<_m*2.6){e=!1;break}if(e)return[t,n]}return[wm,0]}function ce(e){e.potted=!0,e.mesh.visible=!1,e.vx=0,e.vz=0,R++}function le(e){for(let t of T){if(t.potted)continue;let n=Math.hypot(t.vx,t.vz);if(n>0){let r=Math.max(0,n-xm*e);if(r<.01)t.vx=0,t.vz=0;else{let e=r/n;t.vx*=e,t.vz*=e}t.x+=t.vx*e,t.z+=t.vz*e}}for(let e=0;e<T.length;e++){let t=T[e];if(!t.potted)for(let n=e+1;n<T.length;n++){let e=T[n];if(e.potted)continue;let r=e.x-t.x,i=e.z-t.z,a=r*r+i*i,o=_m*2;if(a>=o*o)continue;let s=Math.sqrt(a);s<1e-6&&(r=.001,i=0,s=.001);let c=r/s,l=i/s,u=(o-s)/2;t.x-=c*u,t.z-=l*u,e.x+=c*u,e.z+=l*u;let d=(t.vx-e.vx)*c+(t.vz-e.vz)*l;if(d>0){let n=1.95*d/2;t.vx-=n*c,t.vz-=n*l,e.vx+=n*c,e.vz+=n*l}}}for(let e of T){if(e.potted)continue;let t=!1;for(let[n,r]of Dm){let i=Math.hypot(e.x-n,e.z-r);if(i<bm*.92){ce(e),t=!0;break}i<bm*1.5&&(t=!0)}e.potted||(t?(e.x=Math.max(-1.3887999999999998,Math.min(vm-_m*.4,e.x)),e.z=Math.max(-.7638,Math.min(ym-_m*.4,e.z))):(e.x>1.3719999999999999?(e.x=1.3719999999999999,e.vx>0&&(e.vx=-e.vx*Sm)):e.x<-1.3719999999999999&&(e.x=-1.3719999999999999,e.vx<0&&(e.vx=-e.vx*Sm)),e.z>.747?(e.z=.747,e.vz>0&&(e.vz=-e.vz*Sm)):e.z<-.747&&(e.z=-.747,e.vz<0&&(e.vz=-e.vz*Sm))))}}function ue(){for(let e of T)if(!e.potted&&(e.vx!==0||e.vz!==0))return!0;return!1}function de(){te=!1;let t=T[8];if(E.potted){E.potted=!1,E.mesh.visible=!0;let[t,n]=se();ie(E,t,n),e.toast(`Weiß im Loch — neu aufgelegt.`)}t.potted?(T.filter(e=>e.num!==0&&e.num!==8&&!e.potted).length===0?(e.audio?.win?.(!0),e.flash?.(`Sauber!`,`Alle Kugeln versenkt — die 8 zuletzt.`,`good`),setTimeout(()=>ae(),3200)):(e.audio?.lose?.(),e.toast(`Die 8 fiel zu früh — neuer Tisch.`),e.flash?.(`Foul`,`Die 8 muss zuletzt fallen.`,`bad`),setTimeout(()=>ae(),2600)),oe()):(R>0&&e.audio?.chip?.(),oe())}function fe(e){let t=e.x-(hm+E.x),n=e.z-(gm+E.z),r=Math.hypot(t,n);r<.02||(ee={x:t/r,z:n/r},pe())}function pe(){let e=E.x,t=E.z;F.position.set(e,.804,t),A.position.set(e,.8252,t),A.rotation.y=Math.atan2(ee.z,-ee.x),A.rotation.z=.055;let n=te?.02:.09+I*.12;k.position.x=.675+n,j.position.x=n;let r=.35+I*.55;N.position.set(e,.804,t),N.rotation.y=Math.atan2(-ee.z,ee.x),P.scale.set(r,1,1),P.position.x=r/2+_m,N.visible=!te&&L,F.visible=!te&&L,A.visible=!te&&L}function me(){if(te||!L)return;let t=Math.min(Cm,.9+I*3.3);E.vx=ee.x*t,E.vz=ee.z*t,te=!0,z++,R=0,ne=.18,e.audio?.click?.(),pe(),oe()}function he(e,t){if(ne>0&&(ne=Math.max(0,ne-e),ne===0&&pe()),te){let t=Math.min(e,.05)/4;for(let e=0;e<4;e++)le(t);ue()||de()}for(let t of T)t.potted||(t.mesh.position.set(t.x,.8280000000000001,t.z),te&&Math.hypot(t.vx,t.vz)>.001&&(t.mesh.rotation.x+=t.vz/_m*e,t.mesh.rotation.z-=t.vx/_m*e));!te&&L&&(A.position.y=.8252+Math.sin(t*1.4)*.0015),re>0&&(re-=e)}function ge(e){return!L||te||(e.ray.intersectPlane(B,V),!V)?!1:(fe(V),!0)}function _e(e,t){L&&(te||(e.ray.intersectPlane(B,V),V&&fe(V),me()))}function ve(t,n){let r=document.createElement(`button`);return r.type=`button`,r.className=`btn`+(Math.abs(I-t)<.01?` primary`:``),r.textContent=n,r.style.minWidth=`58px`,r.style.padding=`0 10px`,r.addEventListener(`click`,n=>{n.stopPropagation(),te||(I=t,e.audio?.chip?.(),pe(),ye(e.actions))}),r}function ye(t){t.innerHTML=``;let n=document.createElement(`div`);n.style.cssText=`display:flex;align-items:center;gap:6px`;let r=document.createElement(`span`);r.textContent=`Kraft`,r.style.cssText=`font:600 10px/1 Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#9db3a8;margin-right:2px`,n.appendChild(r);for(let[e,t]of[[.25,`25`],[.5,`50`],[.75,`75`],[1,`100`]])n.appendChild(ve(e,t));t.appendChild(n),t.appendChild(e.button(`Neue Aufstellung`,()=>{ae(),e.toast(`Neu aufgesetzt`)})),t.appendChild(e.button(`Stoßen`,()=>me(),{primary:!0,disabled:te}))}return ae(),pe(),{id:`billiards`,name:`Billard`,blurb:`Ein echter Pool-Tisch: zielen, Kraft wählen, stoßen — die 8 zuletzt.`,tagline:`Der Billardtisch — ruhige Hand, harte Banden.`,hint:`Mit der Maus zielen, Kraft unten wählen, dann klicken.`,meta:[`kein Einsatz`,`8-Ball`],camera:{pos:[hm,2.5,-3.45],look:[hm,.82,-6.45],fov:48},station:t,hidden:!1,stake:()=>0,enter(){L=!0,te=!1,pe(),ye(e.actions),e.setStake(0),oe()},leave(){L=!1,N.visible=!1,F.visible=!1,A.visible=!1},update:he,hover:ge,onPointer:_e,renderActions:ye,reset(){ae(),pe()}}}var jm=500,Mm=25,Nm=50,Pm=4,Fm=[`Du`,`Viktor`,`Contessa`,`M. Duval`],Im=[{suit:1844272,skin:0xb98e6a,hair:1183500},{suit:1710624,skin:0xc9a184,hair:2760728},{suit:2757664,skin:0xa9785c,hair:1774096},{suit:1318954,skin:0xcbab8e,hair:3814188}],Lm=[`Höchste Karte`,`Paar`,`Zwei Paare`,`Drilling`,`Straße`,`Flush`,`Full House`,`Vierling`,`Straight Flush`];function Rm(e){let t=e.map(e=>e.r).sort((e,t)=>t-e),n=e.map(e=>e.s),r=n.every(e=>e===n[0]),i=new Map;for(let e of t)i.set(e,(i.get(e)||0)+1);let a=[...i.entries()].sort((e,t)=>t[1]-e[1]||t[0]-e[0]),o=[...new Set(t)],s=0;return o.length===5&&(o[0]-o[4]===4?s=o[0]:o[0]===14&&o[1]===5&&o[4]===2&&(s=5)),r&&s?[8,s]:a[0][1]===4?[7,a[0][0],a[1][0]]:a[0][1]===3&&a[1][1]===2?[6,a[0][0],a[1][0]]:r?[5,...t]:s?[4,s]:a[0][1]===3?[3,a[0][0],a[1][0],a[2][0]]:a[0][1]===2&&a[1][1]===2?[2,a[0][0],a[1][0],a[2][0]]:a[0][1]===2?[1,a[0][0],a[1][0],a[2][0],a[3][0]]:[0,...t]}function zm(e){if(e.length<5)return[-1];let t=null;for(let n=0;n<e.length-4;n++)for(let r=n+1;r<e.length-3;r++)for(let i=r+1;i<e.length-2;i++)for(let a=i+1;a<e.length-1;a++)for(let o=a+1;o<e.length;o++){let s=Rm([e[n],e[r],e[i],e[a],e[o]]);(!t||Bm(s,t)>0)&&(t=s)}return t||[-1]}function Bm(e,t){let n=Math.max(e.length,t.length);for(let r=0;r<n;r++){let n=e[r]??-1,i=t[r]??-1;if(n!==i)return n-i}return 0}var Vm=e=>Lm[Math.max(0,Math.min(8,e?.[0]??0))],Hm=e=>({11:`B`,12:`D`,13:`K`,14:`A`})[e]||String(e),Um=e=>Hm(e.r)+[`♠`,`♥`,`♦`,`♣`][e.s];function Wm(){let e=md(512,512),t=e.getContext(`2d`);t.clearRect(0,0,512,512);let n=(e,n,r)=>{t.beginPath(),t.arc(256,256,e,0,Math.PI*2),t.strokeStyle=`rgba(232, 205, 144, ${r})`,t.lineWidth=n,t.stroke()};return n(235.52,3,.35),n(158.72,6,.5),n(138.24,1.5,.3),t.save(),t.translate(256,256),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`rgba(232, 205, 144, 0.42)`,t.font=`600 44px "Cormorant Garamond", Georgia, serif`,t.fillText(`STAFF`,0,-18),t.font=`500 26px "Inter", sans-serif`,t.fillStyle=`rgba(232, 205, 144, 0.28)`,t.fillText(`NO LIMIT`,0,24),t.restore(),hd(e,{aniso:16})}function Gm(e,{facing:t=0}={}){let n=new G,r=new Y({color:e.suit,roughness:.68,metalness:.04}),i=new Y({color:0xded6c4,roughness:.8}),a=new Y({color:e.skin,roughness:.62,metalness:.02}),o=new Y({color:e.hair,roughness:.9}),s=new K(new q(.46,.52,.28),r);s.position.y=.86,s.castShadow=!0,n.add(s);let c=new K(new q(.14,.34,.02),i);c.position.set(0,.9,.145),n.add(c);let l=new K(new J(.05,.055,.09,10),a);l.position.y=1.16,n.add(l);let u=new K(new po(.115,20,16),a);u.position.y=1.28,u.scale.set(.92,1.06,.94),u.castShadow=!0,n.add(u);let d=new K(new po(.118,18,14,0,Math.PI*2,0,Math.PI*.62),o);d.position.y=1.295,n.add(d);for(let e of[-1,1]){let t=new K(new J(.048,.042,.46,10),r);t.position.set(e*.24,.78,.1),t.rotation.set(.42,0,e*.16),t.castShadow=!0,n.add(t);let i=new K(new po(.045,10,8),a);i.position.set(e*.21,.62,.24),n.add(i)}return n.rotation.y=t,n}function Km(e){let t=new G,n=new K(new J(.27,.26,.13,24),e);n.position.y=.47,n.castShadow=!0,t.add(n);let r=new K(new J(.05,.09,.42,12),bf);r.position.y=.22,t.add(r);let i=new K(new J(.24,.24,.03,20),bf);i.position.y=.015,t.add(i);let a=new K(new q(.44,.42,.09),e);return a.position.set(0,.78,-.24),a.rotation.x=-.12,a.castShadow=!0,t.add(a),t}function qm(e,t={}){let n=t.x??-14,r=t.z??9,i=t.y??0,a=new G;a.position.set(n,i,r),e.scene.add(a);let o=cp(),s=Nd([3,3],`#0a2b3d`),c=Id([1,1],!0),l=t.topY??.94,u=t.bare!==!0,d=new Y({map:c.map,normalMap:c.normal,roughnessMap:c.rough,roughness:.32,metalness:.03,envMapIntensity:.6}),f=new Y({color:2756370,roughness:.6,metalness:.05}),p=new K(new J(.36,.5,.82,28),d);p.position.y=.41,p.castShadow=!0,p.receiveShadow=!0,u&&a.add(p);let m=new K(new J(.62,.62,.06,32),bf);m.position.y=.03,u&&a.add(m);let h=new K(new J(1,1,.1,48),d);h.position.y=l-.05,h.castShadow=!0,h.receiveShadow=!0,u&&a.add(h);let g=new K(new Hi(.98,48),new Y({map:s.map,normalMap:s.normal,roughnessMap:s.rough,roughness:.95,metalness:0}));g.rotation.x=-Math.PI/2,g.position.y=l+.001,g.receiveShadow=!0,u&&a.add(g);let _=new K(new Hi(.98,48),new $r({map:Wm(),transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=l+.0025,u&&a.add(_);let v=new K(new mo(1.02,.085,12,64),f);v.rotation.x=Math.PI/2,v.position.y=l+.03,v.castShadow=!0,u&&a.add(v);let y=new K(new mo(1.02,.012,8,72),Z);y.rotation.x=Math.PI/2,y.position.y=l+.098,u&&a.add(y);let b=(e,t)=>new W(Math.sin(e*Math.PI/2)*t,0,Math.cos(e*Math.PI/2)*t),x=[];for(let e=1;e<Pm;e++){let t=b(e,1.52),n=Km(f);n.position.copy(b(e,1.78)),n.rotation.y=e*Math.PI/2+Math.PI,a.add(n);let r=Gm(Im[e],{facing:e*Math.PI/2+Math.PI});r.position.copy(t),a.add(r),x[e]=r}let S=Km(f);S.position.copy(b(0,1.78)),S.rotation.y=Math.PI,a.add(S);let C=new G;C.position.set(0,2.55,0);let w=new K(new J(.46,.3,.24,24,1,!0),new Y({color:1060896,roughness:.55,metalness:.25,side:2}));w.position.y=-.1,C.add(w);let T=new K(new mo(.46,.014,6,40),Z);T.rotation.x=Math.PI/2,T.position.y=.02,C.add(T);let E=new K(new J(.008,.008,1.4,5),new Y({color:657930}));E.position.y=.72,C.add(E);let D=new ps(0xffcf94,7.5,7.5,2);D.position.y=-.22,C.add(D),a.add(C),Cf(e.scene,{x:-14,y:3.55,z:9,target:[-14,.95,9],intensity:26,angle:.62,penumbra:.8,shadow:!1});let O={phase:`idle`,pot:0,stacks:[jm,jm,jm,jm],betThis:[0,0,0,0],currentBet:0,inHand:[!1,!1,!1,!1],folded:[!1,!1,!1,!1],allIn:[!1,!1,!1,!1],community:[],hands:[[],[],[],[]],holeMeshes:[[],[],[],[]],communityMeshes:[],actor:-1,dealer:0,street:-1,log:``,busy:!1},k=new G;a.add(k);let A=new G;A.position.set(0,l+.006,-.16),a.add(A);let j=[];for(let e=0;e<Pm;e++){let t=new G,n=b(e,.66);t.position.set(n.x,l+.006,n.z),t.rotation.y=e*Math.PI/2,a.add(t),j[e]=t}let M=new K(new q(.16,.09,.13),new Y({color:2363401,roughness:.45}));M.position.set(.52,l+.045,-.62),M.castShadow=!0,a.add(M);let N=new W(.52,l+.1,-.62),P=[];function F(){return P.length<12&&(P=P.concat(Ef())),P.pop()}function ee(){a.remove(k),k=new G,a.add(k);let t=[1e3,500,100,25],n=Math.round(O.pot),r=[];for(let e of t)for(;n>=e;)r.push(e),n-=e;r.slice(0,14).forEach((e,t)=>{let n=cf(e);n.position.set((Math.random()-.5)*.03,l+.006+t*.0088,-.16+(Math.random()-.5)*.03),n.rotation.y=Math.random()*Math.PI,k.add(n)}),e.setStake(O.pot),I()}function I(){if(O.phase===`idle`){e.setHint(`Buy-in ${df(jm)} · Blinds ${te}/${L} · kein Limit`);return}if(O.phase===`done`){let t=O.net??0;e.setHint(`${O.log} · Ergebnis ${t>0?`+`:``}${df(t)} · nächste Hand mit ${df(jm)} Buy-in`);return}let t=`Du ${df(O.stacks[0])}`,n=O.actor===0?` · dein Zug`:O.actor>0?` · ${Fm[O.actor]} am Zug`:``,r=``;O.hands[0].length===2&&O.community.length>=3?r=` · ${Vm(zm([...O.hands[0],...O.community]))}`:O.hands[0].length===2&&(r=` · ${O.hands[0].map(Um).join(` `)}`);let i=O.inHand.map((e,t)=>e&&!O.folded[t]&&t>0?Fm[t]:null).filter(Boolean).join(`, `);e.setHint(`Pot ${df(O.pot)} · ${t}${r}${n}${i?` · im Spiel: ${i}`:``}`)}let te=df(Mm),L=df(Nm);function ne(e,t,n,r=.24){let i=t.worldToLocal(N.clone());e.position.copy(i),e.position.y+=.08;let a=i.clone();return o.run(r,t=>{e.position.lerpVectors(a,n,t),e.position.y+=Math.sin(t*Math.PI)*.12})}function R(){for(let e=0;e<Pm;e++){for(let t of O.holeMeshes[e])j[e].remove(t);O.holeMeshes[e]=[],O.hands[e]=[]}for(let e of O.communityMeshes)A.remove(e);O.communityMeshes=[],O.community=[];for(let e of x)e&&(e.userData.hidden=!1)}async function z(t,n){let r=O.hands[t],i=F(),a=vf(i,n);j[t].add(a);let o=r.length,s=new W((o-.5)*.052,.001+o*.0015,0);await ne(a,j[t],s),O.holeMeshes[t].push(a),r.push(i),e.audio.card?.()}async function re(t){for(let n=0;n<t;n++){let t=F(),n=vf(t,!0);A.add(n);let r=new W((O.communityMeshes.length-2)*.115,.001,0);await ne(n,A,r),O.communityMeshes.push(n),O.community.push(t),e.audio.card?.()}}let B=e=>O.inHand[e]&&!O.folded[e]&&!O.allIn[e]&&O.stacks[e]>.004,V=e=>Math.max(0,uf(O.currentBet-O.betThis[e])),ie=()=>O.inHand.filter((e,t)=>e&&!O.folded[t]).length;function ae(e,t){let n=Math.min(uf(t),O.stacks[e]);return O.stacks[e]=uf(O.stacks[e]-n),O.betThis[e]=uf(O.betThis[e]+n),O.pot=uf(O.pot+n),O.stacks[e]<=.004&&(O.allIn[e]=!0),ee(),n}function oe(){return Math.max(Nm,Math.round((O.pot||100)*.5/25)*25)}function se(e,t){let n=Math.min(V(e),O.stacks[e]);if(t.type===`fold`)return O.folded[e]=!0,`passt`;if(t.type===`call`){let t=ae(e,n);return t>0?`geht mit ${df(t)}`:`checkt`}if(t.type===`raise`){let t=ae(e,n+Math.min(oe(),Math.max(0,O.stacks[e]-n)));return O.currentBet=Math.max(O.currentBet,O.betThis[e]),`erhöht auf ${df(O.currentBet)} (${df(t)})`}if(t.type===`allin`){let t=ae(e,O.stacks[e]);return O.currentBet=Math.max(O.currentBet,O.betThis[e]),`geht All-in mit ${df(t)}`}return`checkt`}function ce(e){let t=O.hands[e];if(t.length<2)return 0;if(O.street===0){let[e,n]=t;if(e.r===n.r)return Math.min(1,.62+(e.r-2)/30);let r=(e.r+n.r)/28*.62;return e.s===n.s&&(r+=.1),Math.max(e.r,n.r)>=12&&(r+=.12),e.r-n.r<=2&&(r+=.08),Math.min(1,r)}let n=zm([...t,...O.community]),r=n[0]/8,i=(n[1]??2)/14;return Math.min(1,r*.86+i*.14)}function le(e){let t=Math.min(V(e),O.stacks[e]),n=ce(e)+(Math.random()-.5)*.16,r=O.pot>0?t/(O.pot+t):0;return t<=.004?n>.68&&O.stacks[e]>oe()*2?{type:`raise`}:{type:`call`}:n<Math.max(.28,r*.9)?{type:`fold`}:n>.8&&O.stacks[e]>t+oe()?{type:`raise`}:O.stacks[e]<=t+.004?{type:`allin`}:{type:`call`}}let ue=null;function de(){return new Promise(t=>{ue=t,O.phase=`bet`,I(),ve(e.actions)})}function fe(e){if(!ue)return;let t=ue;ue=null,t(e)}async function pe(t){let n=new Set;for(let e=0;e<Pm;e++)B(e)&&n.add(e);let r=t,i=0;for(;n.size>0&&i++<64;){if(ie()<=1)return;if(!n.has(r)){r=(r+1)%Pm;continue}let t=r;if(!B(t)){n.delete(t),r=(t+1)%Pm;continue}O.actor=t,I();let i;t===0?i=await de():(await o.wait(.42+Math.random()*.35),i=le(t));let a=se(t,i);if(O.log=`${Fm[t]} ${a}`,t===0&&e.toast(O.log),n.delete(t),i.type===`raise`||i.type===`allin`)for(let e=0;e<Pm;e++)e!==t&&B(e)&&n.add(e);r=(t+1)%Pm}}function me(){O.street++,O.betThis=[0,0,0,0],O.currentBet=0,O.actor=-1,ee()}async function he(){O.phase=`show`,O.actor=-1,I(),ve(e.actions),await o.wait(.4);let t=[];for(let n=0;n<Pm;n++){if(!O.inHand[n]||O.folded[n])continue;n>0&&O.holeMeshes[n].forEach((e,t)=>yf(e,O.hands[n][t]));let r=zm([...O.hands[n],...O.community]);t.push({seat:n,score:r,name:Vm(r)}),e.audio.card?.()}if(!t.length)return ge([]);t.sort((e,t)=>Bm(t.score,e.score));let n=t[0].score,r=t.filter(e=>Bm(e.score,n)===0),i=uf(O.pot/r.length);for(let e of r)O.stacks[e.seat]=uf(O.stacks[e.seat]+i);let a=r.some(e=>e.seat===0),s=t.find(e=>e.seat===0);e.flash(a?`Gewonnen`:r[0].name,a?`${s.name} · +${df(+i)} · Pot ${df(O.pot)}`:`${Fm[r[0].seat]} gewinnt ${df(i)} · ${r[0].name}`,a?`win`:`lose`),a?e.audio.win(!0):e.audio.lose(),ge(r,!0)}function ge(t,n=!1){O.pot=0,ee(),O.phase=`done`,O.actor=-1,e.setStake(0);let r=O.stacks[0];r>0&&e.win(r);let i=uf(r-jm);O.stacks[0]=0,O.log=t&&t.length?`${t.map(e=>Fm[e.seat]).join(` & `)} gewinnen`:`Hand beendet`,O.net=i,I(),ve(e.actions),n||e.flash(i>0?`+${df(i)}`:i<0?df(i):`Patt`,`Auszahlung ${df(r)} von ${df(jm)} Buy-in`,i>0?`win`:i<0?`lose`:``),e.afterRound()}async function _e(){if(O.busy)return;if(!e.store.can(jm)){e.toast(`Buy-in ${df(jm)} — so viel liegt nicht mehr im Rahmen`);return}O.busy=!0,O.phase=`deal`,ue=null,R(),e.spend(jm),O.stacks=[jm,jm,jm,jm],O.betThis=[0,0,0,0],O.currentBet=0,O.pot=0,O.inHand=[!0,!0,!0,!0],O.folded=[!1,!1,!1,!1],O.allIn=[!1,!1,!1,!1],O.street=-1,O.actor=-1,O.log=``,ee(),ve(e.actions),O.dealer=(O.dealer+1)%Pm;let t=(O.dealer+1)%Pm,n=(O.dealer+2)%Pm;ae(t,Math.min(Mm,O.stacks[t])),ae(n,Math.min(Nm,O.stacks[n])),O.currentBet=Nm,O.street=0,I();for(let e=0;e<2;e++)for(let e=0;e<Pm;e++){let n=(t+e)%Pm;await z(n,n===0)}await o.wait(.2),O.phase=`bet`,await pe((n+1)%Pm);for(let e of[{n:3,wait:.35},{n:1,wait:.35},{n:1,wait:.35}]){if(ie()<=1)break;me(),await o.wait(e.wait),await re(e.n),await o.wait(.15),await pe((O.dealer+1)%Pm)}if(ie()<=1){let t=O.inHand.findIndex((e,t)=>e&&!O.folded[t]);t>=0&&(O.stacks[t]=uf(O.stacks[t]+O.pot),e.flash(`Pot`,`${Fm[t]} nimmt ${df(O.pot)} — alle anderen passen`,t===0?`win`:`lose`)),ge([{seat:t}],!0)}else await he();O.busy=!1,O.phase=O.phase===`done`?`done`:O.phase,ve(e.actions)}function ve(t){if(t.innerHTML=``,O.phase===`idle`||O.phase===`done`)t.appendChild(e.button(O.phase===`idle`?`Buy-in ${df(jm)} & geben`:`Nächste Hand`,_e,{primary:!0,disabled:O.busy||!e.store.can(jm)}));else if(O.phase===`bet`&&ue&&O.actor===0){let n=Math.min(V(0),O.stacks[0]),r=O.stacks[0]>n+Nm*.5;t.appendChild(e.button(`Passen`,()=>fe({type:`fold`}))),t.appendChild(e.button(n>0?`Mitgehen ${df(n)}`:`Check`,()=>fe({type:`call`}),{primary:!0})),t.appendChild(e.button(`Erhöhen +${df(oe())}`,()=>fe({type:`raise`}),{disabled:!r})),t.appendChild(e.button(`All-in ${df(O.stacks[0])}`,()=>fe({type:`allin`}),{disabled:O.stacks[0]<=0}))}else(O.phase===`deal`||O.phase===`bet`||O.phase===`show`)&&t.appendChild(e.button(`…`,()=>{},{disabled:!0}))}function ye(e,t){o.update(e),D.intensity=7.2+Math.sin(t*1.7)*.35}return{id:t.id??`poker`,name:t.name??`Poker · Staff Only`,blurb:t.blurb??`Texas Hold’em, drei Gegner, kein Limit. Eintritt nur mit Einladung.`,tagline:t.tagline??`Hinter der Tür ohne Schild: eine Hand, die mehr kostet als der Abend.`,hint:`Buy-in ${df(jm)} · Blinds ${te}/${L} · kein Limit`,meta:t.meta??[`ab 500 €`,`No Limit`],camera:{pos:[n,i+2.95,r+1.9],look:[n,i+.92,r-.25],fov:52},station:a,hidden:t.hidden??!0,stake:()=>O.pot,enter(){O.phase===`done`&&(O.phase=`idle`),ee(),ve(e.actions),I()},leave(){},update:ye,renderActions:ve,reset(){o.clear(),ue=null,O.busy=!1,O.phase=`idle`,O.pot=0,O.stacks=[jm,jm,jm,jm],O.betThis=[0,0,0,0],O.currentBet=0,O.inHand=[!1,!1,!1,!1],O.folded=[!1,!1,!1,!1],O.allIn=[!1,!1,!1,!1],O.street=-1,O.actor=-1,R(),ee(),e.setStake(0),ve(e.actions)}}}var Jm=3.2,Ym=2.5;function Xm(e){let t=[],n=[],r=new G;r.name=`rooms`,e.add(r);let i=Id([3,1],!0),a=Ld([2,2]),o=zd([4,2]),s=new Y({map:i.map,normalMap:i.normal,roughnessMap:i.rough,roughness:.34,metalness:.04}),c=new Y({map:o.map,normalMap:o.normal,roughnessMap:o.rough,roughness:.9,metalness:.02}),l=new Y({map:a.map,normalMap:a.normal,roughnessMap:a.rough,roughness:.16,metalness:.05,envMapIntensity:.9}),u=new Y({color:2758416,roughness:.4,metalness:.05}),d=new Y({color:1186327,roughness:.95}),f=new Y({color:0xdfe6e2,metalness:1,roughness:.07,envMapIntensity:1.9}),p=new Eo({color:0xf1f2ee,roughness:.08,metalness:.02,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.05}),m=new Eo({color:0xa8bab4,metalness:1,roughness:.16,envMapIntensity:1.7,clearcoat:1,clearcoatRoughness:.1}),h=new Eo({map:i.map,normalMap:i.normal,roughnessMap:i.rough,color:6964006,roughness:.24,metalness:.04,clearcoat:.9,clearcoatRoughness:.16,envMapIntensity:1.1}),g=Id([4,4],!0),_=new Y({map:g.map,normalMap:g.normal,roughnessMap:g.rough,color:9067576,roughness:.28,metalness:.05,envMapIntensity:1.1}),v=new Y({color:4853528,roughness:.94,metalness:.01}),y=new Eo({color:3345428,normalMap:o.normal,normalScale:new U(.45,.45),roughness:.88,metalness:.02,sheen:1,sheenColor:new wn(9055028),sheenRoughness:.62,envMapIntensity:.5});function b(e,t,n,r,i){let a=md(512,512),o=a.getContext(`2d`);o.fillStyle=t,o.fillRect(0,0,512,512);let s=512/n;for(let t=0;t<n;t++)for(let r=0;r<n;r++){let n=r*s+2,a=t*s+2;o.fillStyle=e,o.fillRect(n,a,s-4,s-4),o.globalAlpha=.14,o.fillStyle=`#ffffff`,o.fillRect(n,a,s-4,(s-4)*.34),o.globalAlpha=1,i&&(o.strokeStyle=`rgba(105, 120, 112, 0.28)`,o.lineWidth=1.3,o.beginPath(),o.moveTo(n+5,a+s*.62),o.bezierCurveTo(n+s*.35,a+s*.4,n+s*.6,a+s*.8,n+s-6,a+s*.5),o.stroke())}gd(o,512,512,7);let c=md(256,256),l=c.getContext(`2d`);l.fillStyle=`#ffffff`,l.fillRect(0,0,256,256),l.strokeStyle=`#141414`,l.lineWidth=3;let u=256/n;for(let e=0;e<=n;e++)l.beginPath(),l.moveTo(e*u,0),l.lineTo(e*u,256),l.stroke(),l.beginPath(),l.moveTo(0,e*u),l.lineTo(256,e*u),l.stroke();let d=hd(c,{srgb:!1,repeat:r});return new Eo({map:hd(a,{repeat:r}),bumpMap:d,bumpScale:.25,roughness:.16,metalness:.03,clearcoat:.85,clearcoatRoughness:.08,envMapIntensity:.9})}let x=b(`#e8e0cf`,`#b9ae97`,6,[2,4],!0),S=b(`#d9cdb4`,`#8d8271`,4,[2,5],!0),C=b(`#8f9b96`,`#4e5a56`,6,[2,4],!1),w=b(`#5a635f`,`#323a37`,4,[2,5],!1);function T(e,t,n,i,a,o,s,c=!1){let l=new K(new q(e,t,n),i);return l.position.set(a,o,s),l.castShadow=c,l.receiveShadow=!0,r.add(l),l}function E(e,n,r,i){t.push({x0:e,x1:n,z0:r,z1:i})}function D(e,t,n,r){let i=t-e,a=r-n,o=(e+t)/2,l=(n+r)/2;T(i,1.5,a,s,o,.75,l),T(i,5.96,a,c,o,4.48,l),T(i+.03,.12,a+.03,Z,o,1.5,l),T(i+.03,.16,a+.03,Z,o,7.51,l),T(i+.01,.24,a+.01,u,o,.12,l),E(e,t,n,r)}function O(e,t,n,r,i){let a=e;for(let e of i)e.x0>a&&D(a,e.x0,n,r),T(e.x1-e.x0,5.1,r-n,c,(e.x0+e.x1)/2,5.05,(n+r)/2),a=e.x1;a<t&&D(a,t,n,r)}function k(e,t,n,i,a,o,s){let c=new K(new uo(e,t),n);return c.position.set(i,a,o),c.rotation.y=s,c.receiveShadow=!0,r.add(c),c}function A(e,t,n,i){let a=new K(new uo(t-e,i-n),d);a.rotation.x=Math.PI/2,a.position.set((e+t)/2,Jm,(n+i)/2),r.add(a)}function j(e,t,n,i,a){let o=new K(new uo(t-e,i-n),a);return o.rotation.x=-Math.PI/2,o.position.set((e+t)/2,.014,(n+i)/2),o.receiveShadow=!0,r.add(o),o}function M(e,t,n){let r=.1;T(r,Ym,.26,Z,e-r/2,Ym/2,n),T(r,Ym,.26,Z,t+r/2,Ym/2,n),T(t-e+r*2,.12,.26,Z,(e+t)/2,2.56,n),T(t-e,.02,.34,u,(e+t)/2,.011,n)}function N(e,t,n,i){let a=new G;a.position.set(e,0,t);let o=new K(new q(n,2.34,.06),u);o.position.set(i*n/2,1.17,0),o.castShadow=!0,o.receiveShadow=!0,a.add(o);let c=new K(new q(n*.72,1,.075),s);c.position.set(i*n/2,1.15,0),a.add(c);let l=new K(new po(.038,12,10),Z);l.position.set(i*(n-.13),1.08,.07),a.add(l),a.rotation.y=i>0?-1.4:1.4,r.add(a);let d=.18;return i>0?E(e-.02,e+d,t,t+1.2):E(e-d,e+.02,t,t+1.2),a}function P(e,t,n,{color:i=`#f6dfa8`,bg:a=`#0c1512`,w:o=1.05,glow:s=6965778}={}){let c=xf(e,{w:o,h:.24,size:92,color:i,bg:a});return c.position.set(t,2.68,n),c.rotation.y=Math.PI,c.material.emissive=new wn(s),c.material.emissiveMap=c.material.map,c.material.emissiveIntensity=.85,r.add(c),c}function F(e,t,n,i,a){let o=new ps(n,i,a,2);o.position.set(e,2.95,t),o.castShadow=!1,r.add(o);let s=new K(new J(.17,.2,.05,18),new Y({color:0xf6e7c8,emissive:new wn(n),emissiveIntensity:1.4,roughness:.5}));return s.position.set(e,3.16,t),r.add(s),o}let ee=12.2,I=16.8,te=6.2,L=11.7,ne=[12.72,13.94],R=[15.12,16.34];D(ee,12.399999999999999,te,L),D(16.6,I,te,L),D(ee,I,11.5,L),O(ee,I,te,6.4,[{x0:ne[0],x1:ne[1]},{x0:R[0],x1:R[1]}]),D(14.4,14.6,6.4,11.5),M(ne[0],ne[1],6.3),M(R[0],R[1],6.3),N(ne[1],6.36,ne[1]-ne[0]-.06,-1),N(R[0],6.36,R[1]-R[0]-.06,1),P(`Damen`,(ne[0]+ne[1])/2,6.17),P(`Herren`,(R[0]+R[1])/2,6.17);let z=12.399999999999999,re=14.4;j(z,re,6.4,11.5,S),k(2.0000000000000018,Jm,x,12.409999999999998,Jm/2,8.95,Math.PI/2),k(2.0000000000000018,Jm,x,14.39,Jm/2,8.95,-Math.PI/2),k(2.0000000000000018,Jm,x,13.399999999999999,Jm/2,11.49,Math.PI),k(2.0000000000000018,Jm,x,13.399999999999999,Jm/2,6.41,0),A(z,re,6.4,11.5),F(13.399999999999999,8.5,0xffcf9a,7,6.5),T(.56,.86,1.9,u,12.689999999999998,.43,8.05,!0),T(.6,.06,1.96,l,12.7,.9,8.05,!0),E(z,12.999999999999998,7.06,9.04);for(let e of[7.55,8.55]){let t=new K(new J(.17,.14,.11,20,1,!0),p);t.position.set(12.719999999999999,.95,e),r.add(t);let n=new K(new J(.018,.018,.2,8),f);n.position.set(12.519999999999998,1.03,e),n.rotation.z=-.35,r.add(n)}k(1.7,.85,m,12.419999999999998,1.62,8.05,Math.PI/2),T(1.78,.06,.06,Z,12.45,1.19,8.05),T(1.78,.06,.06,Z,12.45,2.06,8.05),T(.3,.34,.12,f,14.32,1.35,7.1,!0);for(let e=0;e<2;e++){let t=z+e*2.0000000000000018/2,n=z+(e+1)*2.0000000000000018/2,i=(t+n)/2;T(.05,2.2,1.56,u,t+.03,1.1,10.72),T(.06,2.2,.06,f,n-.06,1.1,9.96);let a=new K(new q(.62,2.1,.04),h);a.position.set(i+.32,1.05,9.96),a.rotation.y=-1.35,r.add(a);let o=new K(new q(.36,.4,.52),p);o.position.set(i,.22,11.1),o.castShadow=!0,r.add(o);let s=new K(new q(.36,.42,.16),p);s.position.set(i,.62,11.32),r.add(s);let c=new K(new mo(.14,.035,8,18),p);c.rotation.x=Math.PI/2,c.position.set(i,.43,11.05),r.add(c)}E(z,12.459999999999999,9.95,11.5),E(13.37,13.429999999999998,9.95,11.5);let B=14.6,V=16.6;j(B,V,6.4,11.5,w),k(2.0000000000000018,Jm,C,14.61,Jm/2,8.95,Math.PI/2),k(2.0000000000000018,Jm,C,16.59,Jm/2,8.95,-Math.PI/2),k(2.0000000000000018,Jm,C,15.600000000000001,Jm/2,11.49,Math.PI),k(2.0000000000000018,Jm,C,15.600000000000001,Jm/2,6.41,0),A(B,V,6.4,11.5),F(15.600000000000001,8.5,0xdfeaff,5.5,6.2),T(.56,.84,1.5,u,16.310000000000002,.42,7.75,!0),T(.6,.06,1.56,l,16.3,.88,7.75,!0),E(16,V,6.98,8.52);for(let e of[7.35,8.15]){let t=new K(new q(.4,.1,.34),p);t.position.set(16.3,.92,e),r.add(t);let n=new K(new J(.016,.016,.2,8),f);n.position.set(16.490000000000002,1.02,e),n.rotation.z=.35,r.add(n)}k(1.5,.8,m,16.580000000000002,1.6,7.75,-Math.PI/2);for(let e of[7.05,7.95]){let t=new K(new Vi(.15,.24,4,12),p);t.position.set(14.799999999999999,1.02,e),t.castShadow=!0,r.add(t);let n=new K(new J(.15,.15,.05,14),f);n.position.set(14.799999999999999,1.24,e),r.add(n)}E(B,14.95,6.8,8.25),T(.05,2.2,1.56,u,15.600000000000001,1.1,10.72),T(.05,2.2,1.56,u,16.540000000000003,1.1,10.72);for(let e=0;e<2;e++){let t=(B+e*2.0000000000000018/2+(B+(e+1)*2.0000000000000018/2))/2,n=new K(new q(.6,2.1,.04),h);n.position.set(t-.3,1.05,9.96),n.rotation.y=1.35,r.add(n);let i=new K(new q(.36,.4,.52),p);i.position.set(t,.22,11.1),i.castShadow=!0,r.add(i);let a=new K(new q(.36,.42,.16),p);a.position.set(t,.62,11.32),r.add(a)}E(15.570000000000002,15.63,9.95,11.5);let ie=-16.8,ae=-11.6,oe=6.2,se=11.7,ce=[-14.86,-13.64];D(ie,-16.6,oe,se),D(-11.799999999999999,ae,oe,se),D(ie,ae,11.5,se),O(ie,ae,oe,6.4,[{x0:ce[0],x1:ce[1]}]),M(ce[0],ce[1],6.3),N(ce[1],6.36,ce[1]-ce[0]-.06,-1),P(`Staff only`,(ce[0]+ce[1])/2,6.17,{color:`#f0c9a2`,bg:`#170a0a`,w:1.25,glow:8006160});let le=-16.6,ue=-11.799999999999999,de=6.4,fe=11.5,pe=-14.2,me=8.95;j(le,ue,de,fe,_),k(5.1,Jm,y,-16.59,Jm/2,me,Math.PI/2),k(5.1,Jm,y,-11.809999999999999,Jm/2,me,-Math.PI/2),k(4.8000000000000025,Jm,y,pe,Jm/2,11.49,Math.PI),k(4.8000000000000025,Jm,y,pe,Jm/2,6.41,0),A(le,ue,de,fe),F(pe,me,0xff7a45,6,7);for(let[e,t,n,r]of[[4.8000000000000025,.05,pe,6.45],[4.8000000000000025,.05,pe,11.45],[.05,5.1,-16.55,me],[.05,5.1,-11.85,me]])T(e,1.15,t,s,n,.575,r);T(4.8000000000000025,.05,.05,Z,pe,1.16,11.44),T(4.8000000000000025,.05,.05,Z,pe,1.16,6.46);let he=new K(new uo(3.6,3.6),v);he.rotation.x=-Math.PI/2,he.position.set(-14,.02,9),he.receiveShadow=!0,r.add(he),T(.9,1,.42,new Y({color:1844e3,metalness:.85,roughness:.34}),-14,.55,11.26,!0);let ge=new K(new J(.12,.12,.05,20),Z);ge.rotation.x=Math.PI/2,ge.position.set(-14,.62,11.03),r.add(ge);let _e=xf(`Privé`,{w:.36,h:.1,size:46,color:`#e6c98a`,bg:`#1a211d`});_e.position.set(-14,.94,11.028),_e.rotation.y=Math.PI,r.add(_e);let ve=new K(new mo(.1,.018,8,20),Z);ve.position.set(-13.78,.62,11.03),r.add(ve),E(-14.5,-13.5,11,fe);let ye=-16.2,be=7.15,xe=new K(new J(.035,.045,1.9,10),u);xe.position.set(ye,.95,be),xe.castShadow=!0,r.add(xe);let Se=new K(new J(.24,.26,.05,14),u);Se.position.set(ye,.03,be),r.add(Se);for(let e=0;e<4;e++){let t=e/4*Math.PI*2,n=new K(new J(.01,.01,.26,6),Z);n.position.set(ye+Math.cos(t)*.1,1.86,be+Math.sin(t)*.1),n.rotation.z=Math.cos(t)*.7,n.rotation.x=Math.sin(t)*.7,r.add(n)}E(-16.5,-15.899999999999999,6.8500000000000005,7.45),T(.7,.78,.7,u,-16.15,.39,10.15,!0),T(.74,.05,.74,l,-16.15,.8,10.15,!0),E(-16.52,-15.78,9.78,10.52);let Ce=new K(new J(.09,.12,.26,14),new Eo({color:7027218,metalness:.1,roughness:.08,transparent:!0,opacity:.82,envMapIntensity:1.6,clearcoat:1}));Ce.position.set(-16.15,.95,10.15),r.add(Ce);let we=new K(new po(.05,12,10),Z);we.position.set(-16.15,1.11,10.15),r.add(we);for(let e=0;e<3;e++){let t=new K(new J(.035,.028,.09,12,1,!0),new Eo({color:0xdfe9e4,metalness:0,roughness:.05,transparent:!0,opacity:.35,envMapIntensity:1.8,side:2}));t.position.set(-16.34+e*.13,.87,9.98),r.add(t)}for(let[e,t,n]of[[-16.51,7.6,Math.PI/2],[-11.889999999999999,7.6,-Math.PI/2]]){let i=new K(new J(.16,.09,.22,16,1,!0),new Y({color:8002066,emissive:0xff6a35,emissiveIntensity:.75,roughness:.7,side:2}));i.position.set(e,2.25,t),r.add(i);let a=new K(new J(.012,.012,.22,6),Z);a.position.set(e+(n>0?.1:-.1),2.36,t),a.rotation.z=Math.PI/2,r.add(a)}let Te=xf(`Privé`,{w:.7,h:.2,size:76,color:`#c9a86a`,bg:`#1a0c0c`});return Te.position.set(pe,1.72,6.470000000000001),r.add(Te),n.push({id:`damen`,label:`Damen`,pos:[13.33,0,5.95]}),n.push({id:`herren`,label:`Herren`,pos:[15.73,0,5.95]}),n.push({id:`staff`,label:`Staff only`,pos:[-14.25,0,5.95]}),{colliders:t,doorways:n}}function Zm(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Qm(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Qm(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Qm(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new or(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var $m=Math.PI*2,eh=Math.PI/180;function th(e,t,n){return e<t?t:e>n?n:e}function nh(e,t){let n=(t-e)%$m;return n>Math.PI&&(n-=$m),n<-Math.PI&&(n+=$m),n}var rh=null;function ih(){if(rh)return rh;let e=md(256,256),t=e.getContext(`2d`);t.fillStyle=`#d8d8d8`,t.fillRect(0,0,256,256);for(let e=0;e<256;e+=4)for(let n=0;n<256;n+=4){let r=(n+e>>2)%2==0;t.fillStyle=r?`#e4e4e4`:`#c9c9c9`,t.fillRect(n,e,4,4),t.fillStyle=r?`rgba(255,255,255,0.10)`:`rgba(0,0,0,0.08)`,t.fillRect(n,e,4,2)}for(let e=0;e<9e3;e++){let e=Math.random()*256,n=Math.random()*256;t.fillStyle=Math.random()>.5?`rgba(255,255,255,0.07)`:`rgba(0,0,0,0.07)`,t.fillRect(e,n,1,1+Math.random()*2)}let n=hd(e,{repeat:[3,3],aniso:8}),r=hd(vd(e,1.5),{srgb:!1,repeat:[3,3]}),i=md(128,128),a=i.getContext(`2d`);a.fillStyle=`#ececec`,a.fillRect(0,0,128,128);for(let e=0;e<128;e+=2)a.fillStyle=e%4?`rgba(0,0,0,0.06)`:`rgba(255,255,255,0.09)`,a.fillRect(e,0,1,128),a.fillRect(0,e,128,1);let o=hd(vd(i,1.1),{srgb:!1,repeat:[4,4]}),s=md(256,256),c=s.getContext(`2d`);c.fillStyle=`#808080`,c.fillRect(0,0,256,256);for(let e=0;e<900;e++){let e=Math.random()*256,t=Math.random()*256,n=3+Math.random()*6,r=c.createRadialGradient(e,t,.5,e,t,n);r.addColorStop(0,`rgba(235,235,235,0.9)`),r.addColorStop(.65,`rgba(120,120,120,0.5)`),r.addColorStop(1,`rgba(70,70,70,0)`),c.fillStyle=r,c.beginPath(),c.ellipse(e,t,n,n*(.7+Math.random()*.5),Math.random()*Math.PI,0,$m),c.fill()}let l=hd(vd(s,1.9),{srgb:!1,repeat:[2,2]}),u=md(256,256),d=u.getContext(`2d`);d.fillStyle=`#8a8a8a`,d.fillRect(0,0,256,256);for(let e=0;e<14e3;e++){let e=Math.random()*256,t=Math.random()*256;d.fillStyle=Math.random()>.5?`rgba(255,255,255,0.16)`:`rgba(0,0,0,0.16)`,d.fillRect(e,t,1,1)}for(let e=0;e<120;e++){let e=Math.random()*256,t=Math.random()*256,n=6+Math.random()*18,r=d.createRadialGradient(e,t,1,e,t,n);r.addColorStop(0,`rgba(255,255,255,0.05)`),r.addColorStop(1,`rgba(0,0,0,0)`),d.fillStyle=r,d.fillRect(e-n,t-n,n*2,n*2)}let f=hd(vd(u,.7),{srgb:!1,repeat:[2,2]}),p=md(128,128),m=p.getContext(`2d`);m.fillStyle=`#787878`,m.fillRect(0,0,128,128);for(let e=0;e<220;e++){let e=Math.random()*128;m.strokeStyle=Math.random()>.5?`rgba(255,255,255,0.5)`:`rgba(0,0,0,0.45)`,m.lineWidth=Math.random()*1.6+.4,m.beginPath(),m.moveTo(e,-4),m.bezierCurveTo(e+6,44.8,e-6,89.6,e+2,132),m.stroke()}let h=hd(vd(p,1.6),{srgb:!1,repeat:[2,2]}),g=md(128,128),_=g.getContext(`2d`),v=_.createRadialGradient(64,64,0,64,64,64);return v.addColorStop(0,`rgba(0,0,0,0.62)`),v.addColorStop(.45,`rgba(0,0,0,0.34)`),v.addColorStop(1,`rgba(0,0,0,0)`),_.fillStyle=v,_.fillRect(0,0,128,128),rh={fabricMap:n,fabricN:r,shirtN:o,leatherN:l,skinN:f,hairN:h,shadow:new $r({map:hd(g),transparent:!0,depthWrite:!1,opacity:.85})},rh}var ah=null;function oh(){if(ah)return ah;let e=ih(),t=new Map,n=(e,t,n)=>`${e}|${t}|${n||``}`,r=(e,r,i)=>{let a=n(e,r),o=t.get(a);return o||(o=i(r),o.name=a,t.set(a,o)),o},i={skin(t){return r(`skin`,t,t=>new Eo({color:t,roughness:.56,metalness:0,normalMap:e.skinN,normalScale:new U(.32,.32),clearcoat:.16,clearcoatRoughness:.62,sheen:.55,sheenColor:new wn(0xff9478),sheenRoughness:.9,envMapIntensity:.55}))},blush(e){return r(`blush`,e,e=>new Eo({color:e,roughness:.6,metalness:0,transparent:!0,opacity:.55,depthWrite:!1,clearcoat:.1,clearcoatRoughness:.7,envMapIntensity:.4}))},suit(t){return r(`suit`,t,t=>new Eo({color:t,map:e.fabricMap,normalMap:e.fabricN,normalScale:new U(.85,.85),roughness:.72,metalness:.04,sheen:.35,sheenColor:new wn(9080730),sheenRoughness:.75,clearcoat:.08,clearcoatRoughness:.8,envMapIntensity:.7}))},silk(t){return r(`silk`,t,t=>new Eo({color:t,map:e.fabricMap,normalMap:e.fabricN,normalScale:new U(.4,.4),roughness:.34,metalness:.08,sheen:1,sheenColor:new wn(0xffd9c2),sheenRoughness:.45,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:1.05}))},shirt(t){return r(`shirt`,t,t=>new Eo({color:t,normalMap:e.shirtN,normalScale:new U(.5,.5),roughness:.62,metalness:0,clearcoat:.06,clearcoatRoughness:.7,envMapIntensity:.6}))},accent(t){return r(`accent`,t,t=>new Eo({color:t,map:e.fabricMap,normalMap:e.fabricN,normalScale:new U(.5,.5),roughness:.4,metalness:.18,sheen:.6,sheenColor:new wn(0xffe6c0),sheenRoughness:.5,clearcoat:.3,clearcoatRoughness:.4,envMapIntensity:1}))},hair(t){return r(`hair`,t,t=>new Eo({color:t,normalMap:e.hairN,normalScale:new U(1.3,1.3),roughness:.42,metalness:.06,sheen:.9,sheenColor:new wn(0x9a8b74),sheenRoughness:.5,clearcoat:.2,clearcoatRoughness:.4,envMapIntensity:.8}))},leather(t){return r(`leather`,t,t=>new Eo({color:t,normalMap:e.leatherN,normalScale:new U(.7,.7),roughness:.34,metalness:.12,clearcoat:.55,clearcoatRoughness:.32,envMapIntensity:1}))},sclera(e=0xf6f3ee){return r(`sclera`,e,e=>new Eo({color:e,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8}))},iris(e){return r(`iris`,e,e=>new Eo({color:e,roughness:.08,metalness:.05,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2}))},pupil(){return r(`pupil`,328965,e=>new Eo({color:e,roughness:.04,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6}))},lips(e){return r(`lips`,e,e=>new Eo({color:e,roughness:.34,clearcoat:.5,clearcoatRoughness:.3,sheen:.4,sheenColor:new wn(0xff8f86),envMapIntensity:.6}))},mouth(){return r(`mouth`,2756368,e=>new Y({color:e,roughness:.85}))},gold(e=0xd9b164){return r(`gold`,e,e=>new Y({color:e,metalness:1,roughness:.26,envMapIntensity:1.3}))},glass(){return r(`glass`,0xdfe8e2,e=>new Eo({color:e,metalness:0,roughness:.06,transparent:!0,opacity:.32,envMapIntensity:1.5,clearcoat:1,depthWrite:!1}))}};return ah=i,i}var sh=class{constructor(){this.map=new Map}add(e,t,n=[0,0,0],r=[0,0,0],i=[1,1,1]){let a=new Ut().compose(new W(n[0],n[1],n[2]),new yt().setFromEuler(new $t(r[0],r[1],r[2],`XYZ`)),new W(i[0],i[1],i[2])),o=e.clone().applyMatrix4(a);for(let e of Object.keys(o.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&o.deleteAttribute(e);let s=this.map.get(t.uuid);return s||(s={material:t,geos:[]},this.map.set(t.uuid,s)),s.geos.push(o),o}flush(e){for(let{material:t,geos:n}of this.map.values()){let r;n.length===1?r=n[0]:(r=Zm(n,!1),r||(console.warn(`[npcs] merge failed for`,t.name),r=n[0]));let i=new K(r,t);i.castShadow=!1,i.receiveShadow=!1,e.add(i)}return this.map.clear(),e}},ch=(e,t)=>new Vi(e,t,3,10),lh=(e,t,n)=>new q(e,t,n);function uh(e,t,n,r){for(let t=0;t<7;t++){let r=-1.15+t/6*2.3,i=.075+Math.random()*.03;e.add(ch(.012,i),n,[Math.sin(r)*.075,.145-Math.abs(r)*.02,Math.cos(r)*.062-.01],[.35,r*.8,Math.sin(r)*.4],[1,1,.7])}let i=new po(.118,18,12,0,$m,0,Math.PI*.58);e.add(i,n,[0,.108,0],[-.06,0,0],[.98,1.02,1]),t===`bun`?(e.add(new po(.062,12,10),n,[0,.135,-.105],[0,0,0],[1,.85,.9]),e.add(new mo(.05,.008,6,18),r,[0,.115,-.09],[Math.PI/2,0,0])):t===`long`&&(e.add(ch(.082,.2),n,[0,0,-.07],[.1,0,0],[1,1,.72]),e.add(ch(.05,.16),n,[-.075,.02,.02],[0,0,.2],[.8,1,.8]),e.add(ch(.05,.16),n,[.075,.02,.02],[0,0,-.2],[.8,1,.8]))}function dh(e,t,n){let r=new G;r.position.y=1.565,e.add(r);let i=n.skin(t.skin??0xe0b493),a=n.hair(t.hair??1709072),o=n.hair(t.hair??1709072),s=n.blush(0xc9705a),c=n.lips(t.lips??0x9c4a44),l=new sh,u=new po(.115,20,16);l.add(u,i,[0,.1,0],[0,0,0],[.93,1.06,.99]),l.add(new po(.062,14,12),i,[0,.042,.05],[0,0,0],[1.05,.85,.95]);let d=new Ui(.019,.048,8);l.add(d,i,[0,.093,.112],[Math.PI/2,0,0],[1,1,1]);for(let e of[-1,1])l.add(new po(.026,10,8),i,[e*.104,.095,-.005],[0,0,e*.2],[.45,1,.7]);for(let e of[-1,1])l.add(new po(.03,10,8),s,[e*.058,.072,.106],[0,0,e*.12],[1.05,.72,.2]);if(l.add(new po(.015,10,8),s,[0,.088,.127],[0,0,0],[1,.9,.55]),uh(l,t.haarStyle||`short`,a,n.gold(0xc9a457)),t.hat){let e=n.suit(t.suit??1314831),r=n.accent(t.accent??3354666);l.add(new J(.19,.19,.012,22),e,[0,.2,0]),l.add(new J(.105,.118,.13,20),e,[0,.268,0]),l.add(new J(.107,.119,.026,20),r,[0,.216,0])}l.flush(r);let f=t.eyes??4864552,p=[],m=n.sclera(),h=n.iris(f),g=n.pupil(),_=n.skin(t.skin??0xe0b493);for(let e of[-1,1]){let t=new G;t.position.set(e*.044,.113,.101),r.add(t);let n=new K(new po(.0165,14,12),m);n.scale.set(1,.95,.85),t.add(n);let i=new G;t.add(i);let a=new K(new po(.0092,12,10),h);a.position.z=.0126,a.scale.set(1,1,.5),i.add(a);let o=new K(new po(.0046,10,8),g);o.position.z=.0156,o.scale.set(1,1,.5),i.add(o);let s=new K(new po(.0182,14,8,0,$m,0,Math.PI*.55),_);s.scale.set(1.02,.98,.9);let c=new G;c.position.copy(t.position),c.add(s),s.position.set(0,0,0),r.add(c),p.push({eye:t,gaze:i,lidPivot:c,side:e})}let v=new sh;for(let e of[-1,1])v.add(lh(.05,.0085,.012),o,[e*.047,.148,.1],[0,0,e*.1]);let y=new G;r.add(y),v.flush(y);let b=new G;b.position.set(0,.048,.03),r.add(b);let x=new K(new q(.04,.014,.012),n.mouth());x.position.set(0,.008,.074),b.add(x);let S=new K(new q(.038,.009,.012),c);S.position.set(0,.006,.078),b.add(S);let C=new K(new q(.042,.008,.012),c);return C.position.set(0,.064,.107),r.add(C),{headPivot:r,eyes:p,brows:y,jaw:b,lowerLip:S,lipMesh:C,skinMat:i}}function fh(e,t){let{skin:n=0xe0b493,hair:r=1709072,suit:i=1314831,shirt:a=0xe8e2d2,accent:o=9248556,dress:s=null,hat:c=!1,vest:l=!1,bowTie:u=!0,pearls:d=!1,lapels:f=!0,haarStyle:p=`short`}=e,m=t.suit(i),h=t.shirt(a),g=t.accent(o),_=s?t.silk(s):m,v=t.leather(723465),y=t.skin(n),b=new G,x=new K(new uo(.92,.92),ih().shadow);x.rotation.x=-Math.PI/2,x.position.y=.014,b.add(x);let S=new G;b.add(S);let C=new G,w=new G;for(let[e,t]of[[C,-1],[w,1]]){e.position.set(t*.085,.9,0),S.add(e);let n=new sh;n.add(ch(.068,.42),s?y:m,[0,-.27,0]),n.add(lh(.11,.06,.24),v,[0,-.98,.035]),n.flush(e)}if(s){let e=new K(new J(.16,.34,.92,18,1,!0),_);e.position.y=.56,S.add(e);let t=new K(new mo(.34,.012,6,28),g);t.rotation.x=Math.PI/2,t.position.y=.1,S.add(t);for(let[e,t]of[[C,-1],[w,1]]){e.visible=!1;let n=new K(lh(.07,.05,.16),v);n.position.set(t*.08,.03,.03),S.add(n)}}let T=new G;b.add(T);let E=new sh;if(E.add(lh(.3,.18,.21),s?_:m,[0,.94,0]),E.add(new Vi(.165,.34,3,12),s?_:m,[0,1.24,0],[0,0,0],[1,1,.72]),E.add(new J(.05,.058,.11,10),y,[0,1.5,0]),!s){if(E.add(lh(.135,.4,.022),h,[0,1.26,.136]),E.add(lh(.016,.36,.012),h,[0,1.26,.15]),E.add(lh(.09,.03,.09),h,[0,1.455,.05]),f)for(let e of[-1,1])E.add(lh(.078,.34,.024),m,[e*.09,1.25,.146],[0,0,e*.16]);if(l){E.add(lh(.17,.42,.03),m,[0,1.19,.148]);for(let e=0;e<4;e++)E.add(new po(.0075,8,6),t.gold(0xd9b164),[0,1.35-e*.075,.168]);E.add(lh(.2,.06,.02),g,[0,1.085,.152])}if(u){let e=lh(.052,.046,.03);E.add(e,g,[0,1.44,.147]);for(let e of[-1,1])E.add(lh(.058,.042,.022),g,[e*.052,1.44,.147],[0,0,e*.2])}}d&&E.add(new mo(.062,.008,6,22),t.accent(0xf2e6c8),[0,1.46,0],[Math.PI/2,0,0]),E.flush(T);let D=dh(T,{...e,skin:n,hair:r},t),O=s?y:m,k=new G,A=new G;for(let[e,t]of[[k,-1],[A,1]]){e.position.set(t*.198,1.395,0);let n=new sh;n.add(new po(.062,10,8),O,[0,-.02,0],[0,0,0],[1,.9,.9]),n.add(ch(.052,.3),O,[0,-.205,0]),n.add(ch(.046,.24),s?y:O,[0,-.47,0]),s||n.add(new J(.05,.05,.026,10),h,[0,-.59,0]),n.add(new po(.048,10,8),y,[0,-.645,0],[0,0,0],[.9,1.1,.7]),n.flush(e),e.rotation.x=.06,T.add(e)}return{group:b,upper:T,headPivot:D.headPivot,eyes:D.eyes,brows:D.brows,jaw:D.jaw,lowerLip:D.lowerLip,lipMesh:D.lipMesh,armL:k,armR:A,legL:C,legR:w,skinMat:y}}function ph(e,t,n){let{armR:r,armL:i}=t,a=n.gold(),o=n.glass();if(e===`tray`){let e=new K(new J(.17,.17,.012,22),a);e.position.set(0,-.62,.09),i.add(e);let t=new K(new J(.032,.026,.1,12),o);t.position.set(.02,-.55,.12),i.add(t),i.rotation.x=-.5}else if(e===`glass`){let e=new K(new J(.037,.032,.11,12),o);e.position.set(0,-.63,.02),r.add(e);let t=new K(new J(.031,.029,.045,12),new Eo({color:9062930,transparent:!0,opacity:.85,roughness:.2,clearcoat:1}));t.position.set(0,-.66,.02),r.add(t),r.rotation.x=-.75}else if(e===`chips`){let e=n.accent(2051978),t=n.accent(9248556);for(let n=0;n<3;n++){let i=new K(new J(.032,.032,.009,16),n===1?e:t);i.position.set(0,-.6-n*.011,.05),r.add(i)}r.rotation.x=-.55}else if(e===`coin`){let e=new K(new J(.022,.022,.006,16),a);e.rotation.x=Math.PI/2,e.position.set(0,-.64,.06),r.add(e),r.rotation.x=-.9}else if(e===`clutch`){let e=new K(lh(.16,.1,.05),n.leather(1774866));e.position.set(0,-.62,.06),r.add(e),r.rotation.x=-.35}else if(e===`cane`){let e=new K(new J(.012,.014,.95,8),n.leather(1183243));e.position.set(.02,-.5,.12),r.add(e);let t=new K(new po(.026,10,8),a);t.position.set(.02,-.02,.12),r.add(t),r.rotation.x=-.12}return t.group}var mh=[{id:`barkeeper`,name:`Luca`,at:[0,-13.05],facing:0,look:{skin:0xc98f6a,hair:1182986,suit:1512467,shirt:0xf2eee2,accent:61e5,vest:!0,lapels:!1,haarStyle:`short`,eyes:3811866},prop:`tray`,lines:[`Was darf ich Ihnen bringen? Der Champagner ist kalt, alles andere ist Verhandlungssache.`,`Die Bar ist der einzige Ort hier, an dem man mit klarem Kopf verliert.`,`Ein Drink beruhigt die Nerven — und leert die Brieftasche langsamer als der Roulettetisch.`],react:`Zweimal derselbe Wunsch? Sie haben entweder Durst oder einen Plan. Beides zahlt sich hier aus.`},{id:`roulette-gast`,name:`Herr Brandner`,at:[3.05,3.95],facing:-2.4,look:{skin:0xe6bfa0,hair:2826521,suit:1052687,shirt:0xefe9d8,accent:2969451,haarStyle:`short`,eyes:4016978},prop:`chips`,lines:[`Rot ist eine Farbe, mein Freund. Rot ist ein Versprechen. Rot ist meistens falsch.`,`Ich setze nie auf Zahlen. Zahlen haben mich nie gemocht.`,`Der Kessel hat kein Gedächtnis. Ich leider schon.`],react:`Sie stehen noch hier? Dann setzen Sie doch endlich — das Warten kostet mehr als das Verlieren.`},{id:`smoking`,name:`Viktor`,at:[-2.2,10.8],facing:2.8,look:{skin:0xd8ab8b,hair:3812642,suit:855051,shirt:0xeae4d4,accent:8198692,haarStyle:`short`,eyes:3029809},prop:`glass`,patrol:[[-2.2,10.8],[-3.9,8.6],[-2.1,7.1],[-.4,8.9]],speed:.52,lines:[`Der Saal hat zwei Sorten Gäste: die, die gehen, wenn sie gewinnen, und die, die bleiben.`,`Ich kenne den Barkeeper, den Croupier und den Portier. Das ist teurer, als es klingt.`,`Man verliert hier nicht gegen das Haus. Man verliert gegen die Uhr.`],react:`Wenn Sie etwas wissen wollen, fragen Sie nicht mich. Fragen Sie die Tür hinten links.`},{id:`graefin`,name:`Gräfin Ilse`,at:[-8.8,-8],facing:.9,look:{skin:0xf0cdb4,hair:4857624,suit:2821910,shirt:0xe9dcc4,accent:0xd8b164,dress:1194541,pearls:!0,bowTie:!1,lapels:!1,haarStyle:`bun`,lips:0xa8303a,eyes:4942650},prop:`clutch`,lines:[`Gold ist keine Farbe, Schätzchen. Gold ist eine Temperatur.`,`Ich spiele hier seit dreißig Jahren. Das Rad dreht sich, ich nicht.`,`Mein Mann sagt, ich sei abergläubisch. Mein Mann setzt auf Schwarz.`],react:`Kommen Sie nach Mitternacht wieder. Dann ist das Rad ehrlicher — oder ich bin es.`},{id:`automat`,name:`Toni`,at:[12.9,-6.7],facing:3,look:{skin:0xa9704b,hair:1314828,suit:2304560,shirt:0xdcd3bd,accent:4156243,bowTie:!1,haarStyle:`short`,eyes:2825234},prop:`coin`,lines:[`Dieser Automat hat mir letzte Woche dreihundert Euro gegeben. Ich nenne ihn „Chef".`,`Fünf Linien. Ich sehe immer nur die, die ich nicht getroffen habe.`,`Ein Hebel, ein Klick, ein Moment Hoffnung. Das ist billiger als jeder Therapeut.`],react:`Psst. Wenn er kalt ist, kommt gleich was. Das ist keine Statistik, das ist Gefühl.`},{id:`konsul`,name:`Der Konsul`,at:[-10.75,7.15],facing:1.4,look:{skin:0xd3a583,hair:1775121,suit:987411,shirt:0xcfc7b4,accent:3354666,hat:!0,bowTie:!1,lapels:!1,haarStyle:`short`,eyes:4868676},prop:`cane`,patrol:[[-10.75,7.15],[-9.2,8.5],[-7.9,9.8],[-9.6,10.6]],speed:.4,lines:[`Die Tür dort ist für Personal. Und für Gäste, die Personal bezahlen können.`,`Ich bin nur ein Gast. Ein Gast mit einem sehr guten Gedächtnis.`,`Man sagt, hinten links wird nicht Roulette gespielt, sondern Zukunft.`],react:`Fragen Sie nicht nach dem Einsatz. Fragen Sie, ob Sie ihn sich leisten können.`}];function hh(e){let t=oh(),n=[],r=new G;r.name=`npcs`,e.add(r);for(let e of mh){let i=fh(e.look,t);ph(e.prop,i,t);let a=i.group,o=i.armL.rotation.x,s=i.armR.rotation.x;a.position.set(e.at[0],0,e.at[1]),a.rotation.y=e.facing??0,r.add(a);let c={seed:Math.random()*10,headTarget:0,headNow:0,nextHead:1+Math.random()*3,waypoint:0,pause:0,walking:!1,lineIndex:Math.floor(Math.random()*e.lines.length),blink:0,nextBlink:1.5+Math.random()*4,gazeX:0,gazeY:0,gazeTX:0,gazeTY:0,nextSaccade:.6+Math.random()*2,browLift:0,nextBrow:3+Math.random()*6,talk:0,nod:0,nextNod:5+Math.random()*9,lookAtPoint:null},l={id:e.id,name:e.name,group:a,pos:a.position,radius:1.7,say(){c.talk=2.5,c.nod=.9},lookAt(e){c.lookAtPoint=e?new W(e.x,e.y??1.5,e.z):null},update(t,n,r){let l=c,u=Math.min(t,.06),d=!1;if(e.patrol){if(l.pause>0)l.pause-=u;else{let t=e.patrol[l.waypoint],n=t[0]-a.position.x,r=t[1]-a.position.z,i=Math.hypot(n,r);if(i<.12)l.pause=1.6+Math.random()*3.2,l.waypoint=(l.waypoint+1)%e.patrol.length;else{let t=Math.min(i,(e.speed??.5)*u);a.position.x+=n/i*t,a.position.z+=r/i*t;let o=Math.atan2(n,r);a.rotation.y+=nh(a.rotation.y,o)*Math.min(1,u*3.2),d=!0}}}l.walking=d;let f=Math.sin(n*1.15+l.seed);i.upper.position.y=f*.006,i.upper.rotation.z=Math.sin(n*.42+l.seed)*.012;let p=d?Math.sin(n*5.2+l.seed):0;i.legL&&i.legL.visible&&(i.legL.rotation.x=p*.42,i.legR.rotation.x=-p*.42),!e.prop||e.prop===`clutch`?i.armL.rotation.x=o+(d?-p*.3:Math.sin(n*.8+l.seed)*.03):i.armL.rotation.x=o+Math.sin(n*.8+l.seed)*.02,e.prop!==`glass`&&e.prop!==`chips`&&e.prop!==`coin`&&e.prop!==`cane`&&(i.armR.rotation.x=s+(d?p*.26:Math.sin(n*.8+l.seed+1.5)*.025));let m=0,h=0,g=r||l.lookAtPoint,_=!1;if(g){let e=g.x-a.position.x,t=g.z-a.position.z,n=Math.hypot(e,t);if(n<4.2&&n>.001){_=!0;let n=nh(a.rotation.y,Math.atan2(e,t));n=th(n,-70*eh,70*eh),m=n*.78,h=n*.22}}_||(l.nextHead-=u,l.nextHead<=0&&(l.nextHead=2.5+Math.random()*5,l.headTarget=(Math.random()-.5)*(d?.3:.9)),l.headNow+=(l.headTarget-l.headNow)*Math.min(1,u*2.2),m=l.headNow),i.headPivot.rotation.y+=(m-i.headPivot.rotation.y)*Math.min(1,u*4.2),i.upper.rotation.y+=(h-i.upper.rotation.y)*Math.min(1,u*2.4),l.nextNod-=u,l.nextNod<=0&&(l.nextNod=7+Math.random()*12,l.nod=.8);let v=0;l.nod>0&&(l.nod=Math.max(0,l.nod-u),v=Math.sin((.8-l.nod)*Math.PI*2.6)*.06*Math.min(1,l.nod*3)),i.headPivot.rotation.x=Math.sin(n*.6+l.seed)*.025+f*.5*.02+v,l.nextBlink-=u,l.nextBlink<=0&&(l.nextBlink=2+Math.random()*4,l.blink=.12);let y=0;if(l.blink>0){l.blink=Math.max(0,l.blink-u);let e=1-l.blink/.12;y=e<.45?e/.45:1-(e-.45)/.55}for(let e of i.eyes)e.lidPivot.rotation.x=-.78+y*2.55;l.nextSaccade-=u,l.nextSaccade<=0&&(l.nextSaccade=1+Math.random()*2.2,l.gazeTX=(Math.random()-.5)*.006,l.gazeTY=(Math.random()-.5)*.004),l.gazeX+=(l.gazeTX-l.gazeX)*Math.min(1,u*14),l.gazeY+=(l.gazeTY-l.gazeY)*Math.min(1,u*14);for(let e of i.eyes)e.gaze.position.x=l.gazeX,e.gaze.position.y=l.gazeY;l.nextBrow-=u,l.nextBrow<=0&&(l.nextBrow=3+Math.random()*7,l.browLift=(Math.random()-.45)*.05);let b=l.browLift+(l.talk>0?.045:0)+Math.sin(n*.7+l.seed)*.008;if(i.brows.position.y+=(b-i.brows.position.y)*Math.min(1,u*8),l.talk>0){l.talk=Math.max(0,l.talk-u);let e=Math.min(1,l.talk*2.2)*Math.min(1,(2.5-l.talk)*4),t=(.5+.5*Math.sin(n*17.5+l.seed*3))*e;i.jaw.rotation.x=t*.22,i.jaw.position.y=.048-t*.004,i.lowerLip.scale.y=1+t*.4,i.headPivot.rotation.z=Math.sin(n*6.5+l.seed)*.012*e}else i.jaw.rotation.x+=(0-i.jaw.rotation.x)*Math.min(1,u*10),i.jaw.position.y+=(.048-i.jaw.position.y)*Math.min(1,u*10),i.lowerLip.scale.y+=(1-i.lowerLip.scale.y)*Math.min(1,u*10),i.headPivot.rotation.z+=(0-i.headPivot.rotation.z)*Math.min(1,u*6)},line(){let t=e.lines[c.lineIndex%e.lines.length];return c.lineIndex++,l.say(),t},react(){return l.say(),e.react}};n.push(l)}return{list:n,update(e,t,r){for(let i of n)i.update(e,t,r)}}}var Q={x:-15.55,z:-4.05,w:1.05,d:1.78},gh={x:-14.62,z:.95};function _h(){let e=md(640,400),t=e.getContext(`2d`),n=t.createLinearGradient(0,0,640,400);n.addColorStop(0,`#0c1018`),n.addColorStop(.55,`#141019`),n.addColorStop(1,`#0a0c12`),t.fillStyle=n,t.fillRect(0,0,640,400);let r=[`rgba(212,168,98,`,`rgba(255,196,120,`,`rgba(120,26,36,`,`rgba(240,228,200,`];for(let e=0;e<46;e++){let e=Math.random()*640,n=Math.random()*400,i=60+Math.random()*260,a=Math.random()*Math.PI*1.4-.4;t.strokeStyle=r[Math.random()*r.length|0]+(.12+Math.random()*.5)+`)`,t.lineWidth=3+Math.random()*26,t.lineCap=`round`,t.beginPath(),t.moveTo(e,n),t.bezierCurveTo(e+Math.cos(a)*i*.4,n+Math.sin(a)*i*.4+40,e+Math.cos(a)*i*.7,n+Math.sin(a)*i*.7-30,e+Math.cos(a)*i,n+Math.sin(a)*i),t.stroke()}for(let e=0;e<90;e++)t.fillStyle=`rgba(255, 214, 150, ${.1+Math.random()*.6})`,t.fillRect(Math.random()*640,Math.random()*400,1+Math.random()*3,1+Math.random()*3);let i=t.createRadialGradient(320,200,100,320,200,340);return i.addColorStop(0,`rgba(0,0,0,0)`),i.addColorStop(1,`rgba(0,0,0,0.55)`),t.fillStyle=i,t.fillRect(0,0,640,400),hd(e,{aniso:4})}function vh(e,{LEVEL:t=4.1,room:n,M:r,colliders:i=[]}){let a=n||{x0:-17,x1:-14.2,z0:-6,z1:1.8},o=new G;o.name=`vip-lounge`,e.add(o);let s=(e,t,n,r,i,a,s,c={})=>{let l=new K(new q(e,t,n),r);return l.position.set(i,a,s),c.receive!==!1&&(l.receiveShadow=!0),c.cast&&(l.castShadow=!0),o.add(l),l},c=(e,t,n,r,i,a,s,c=16)=>{let l=new K(new J(e,t,n,c),r);return l.position.set(i,a,s),o.add(l),l},l=Nd([2,2],`#0a3d2c`),u=new Y({map:l.map,normalMap:l.normal,roughnessMap:l.rough,color:1927759,roughness:.95,metalness:0}),d=Q.d/Q.w;c(.34,.42,.1,r.brass,Q.x,t+.05,Q.z,28),c(.15,.2,.62,r.wood,Q.x,t+.35,Q.z,20);let f=c(.5,.5,.14,r.wood,Q.x,t+.66,Q.z,44);f.scale.z=d;let p=c(.46,.46,.02,u,Q.x,t+.745,Q.z,44);p.scale.z=d,p.receiveShadow=!0;let m=new K(new mo(.5,.052,10,52),r.velvet);m.rotation.x=Math.PI/2,m.scale.z=d,m.position.set(Q.x,t+.77,Q.z),o.add(m);for(let[e,n,r]of[[-.3,-.5,[1e3,500,500]],[.32,-.55,[100,100,500]],[-.28,.52,[5e3,1e3]],[.3,.48,[25,100,100,500]],[0,-.72,[100]],[-.02,.75,[1e3,5e3]]])r.forEach((r,i)=>{let a=cf(r);a.position.set(Q.x+e,t+.765+i*.021,Q.z+n),a.rotation.y=Math.random()*Math.PI,o.add(a)});let h=vf({r:14,s:0},!1);h.position.set(Q.x+.12,t+.768,Q.z-.02),o.add(h);let g=vf({r:13,s:1},!1);g.position.set(Q.x+.14,t+.772,Q.z+.02),g.rotation.z=.08,o.add(g);for(let e of[-1,1]){let n=vf({r:2+(e+1)*4,s:e>0?2:0},e>0);n.position.set(Q.x+e*.2,t+.768,Q.z+.42*e),o.add(n)}c(.06,.055,.035,new Eo({color:1316892,roughness:.1,metalness:.3,clearcoat:1}),Q.x-.16,t+.775,Q.z+.06,18);for(let e of[-1,1])c(.032,.022,.13,new Eo({color:0xf4dcae,transparent:!0,opacity:.62,roughness:.06,metalness:.05}),Q.x+e*.34,t+.83,Q.z+.16*e,12);c(.012,.012,.62,r.brass,Q.x,t+2.42,Q.z,8);let _=new K(new J(.3,.16,.2,22,1,!0),r.brass);_.position.set(Q.x,t+2.06,Q.z),o.add(_);let v=wf(.055,0xffe0b4);v.position.set(Q.x,t+1.98,Q.z),o.add(v);let y=Tf(0xffcf94,1.5,.28);y.position.set(Q.x,t+1.98,Q.z),o.add(y);let b=new ps(0xffc384,4.2,4.2,2);b.position.set(Q.x,t+1.94,Q.z),o.add(b);let x=(e,n,i)=>{let a=new G;a.position.set(e,t,n),a.rotation.y=i*Math.PI/2;let s=new K(new q(.46,.09,.44),r.velvet);s.position.y=.46,s.castShadow=!0,a.add(s);let c=new K(new q(.44,.56,.07),r.velvet);c.position.set(-.2,.72,0),c.rotation.z=-.08,a.add(c);for(let e of[-1,1])for(let t of[-1,1]){let n=new K(new J(.017,.014,.45,8),Z);n.position.set(e*.18,.225,t*.16),a.add(n)}let l=new K(new q(.46,.02,.45),r.brass);l.position.y=.415,a.add(l),o.add(a)};for(let e of[-.62,0,.62])x(Q.x-.72,Q.z+e,1),x(Q.x+.72,Q.z+e,-1);let S=new K(new uo(2.15,2.75),r.carpet);S.rotation.x=-Math.PI/2,S.position.set(Q.x,t+.017,Q.z),o.add(S);let C=(e,n,i,a)=>s(e,.004,n,r.brass,i,t+.019,a,{receive:!1});C(2.15,.03,Q.x,Q.z-1.36),C(2.15,.03,Q.x,Q.z+1.36),C(.03,2.75,Q.x-1.06,Q.z),C(.03,2.75,Q.x+1.06,Q.z);for(let e of[.24,.82])s(.62,.035,.36,r.wood,gh.x,t+e,gh.z),s(.64,.012,.38,r.brass,gh.x,t+e-.024,gh.z,{receive:!1});for(let e of[-1,1])for(let n of[-1,1]){c(.011,.011,.58,r.brass,gh.x+e*.27,t+.53,gh.z+n*.14,8);let i=new K(new mo(.035,.011,6,12),Z);i.position.set(gh.x+e*.27,t+.04,gh.z+n*.14),i.rotation.y=Math.PI/2,o.add(i)}let w=new K(new mo(.11,.012,6,14,Math.PI),r.brass);w.position.set(gh.x,t+.94,gh.z+.17),w.rotation.y=Math.PI/2,o.add(w),c(.1,.08,.2,r.brass,gh.x-.1,t+.94,gh.z-.04,18);let T=new Eo({color:1717031,roughness:.14,metalness:.08,clearcoat:.9,envMapIntensity:.9}),E=(e,n,i=.3)=>{let a=new K(new J(.04,.055,i,12),T);a.position.set(e,t+.9+i/2,n),o.add(a);let s=new K(new J(.022,.032,.1,10),T);s.position.set(e,t+.9+i+.03,n),o.add(s);let c=new K(new J(.024,.024,.05,10),r.brass);c.position.set(e,t+.9+i+.075,n),o.add(c)};E(gh.x-.1,gh.z-.04,.26),E(gh.x+.12,gh.z+.06,.3),E(gh.x+.02,gh.z-.12,.28);for(let e=0;e<3;e++)c(.036,.028,.012,new Eo({color:0xf6e6c2,transparent:!0,opacity:.55,roughness:.06}),gh.x+.2,t+.9+e*.014,gh.z-.02,12);s(.3,.02,.22,r.velvet,gh.x+.05,t+.84,gh.z-.02);let D=xf(`CHAMPAGNER · 50 €`,{w:.72,h:.16,size:108});D.position.set(gh.x-.02,t+1.02,gh.z+.02),D.rotation.x=-1.2,o.add(D);let O=Tf(0xffd9a0,.6,.16);O.position.set(gh.x-.02,t+1.04,gh.z-.04),o.add(O);let k={x0:-16.5,x1:-14.8,z0:1.5,z1:1.72},A=[-16.33,-14.97];for(let e of A){c(.012,.055,1,r.brass,e,t+.5,1.62,14);let n=new K(new po(.048,14,10),r.brass);n.position.set(e,t+1.03,1.62),o.add(n);let i=new K(new J(.13,.15,.03,20),r.brass);i.position.set(e,t+.015,1.62),o.add(i)}let j=[],M=A[0],N=A[1];for(let e=0;e<=10;e++){let n=e/10,r=M+(N-M)*n,i=Math.sin(Math.PI*n)*.19;j.push(new W(r,t+.95-i,1.62))}let P=new K(new ho(new ea(j),26,.024,8,!1),r.velvet);o.add(P);let F={...k,level:1,vipGate:!0};i.push(F);let ee=_h(),I=new K(new uo(1.5,.94),new Y({map:ee,roughness:.72,metalness:.04,envMapIntensity:.4}));I.position.set(-15.75,t+1.78,a.z0+.061),o.add(I);let te=t+1.78;s(1.6,.05,.06,r.brass,-15.75,te+.5,a.z0+.07,{receive:!1}),s(1.6,.05,.06,r.brass,-15.75,te-.5,a.z0+.07,{receive:!1}),s(.05,1.05,.06,r.brass,-16.57,te,a.z0+.07,{receive:!1}),s(.05,1.05,.06,r.brass,-14.93,te,a.z0+.07,{receive:!1});let L=new ps(0xffd2a0,1.1,1.9,2);L.position.set(-15.75,t+2.35,a.z0+.4),o.add(L),s(.84,.68,.34,r.wood,-14.78,t+.34,-5.55),s(.88,.04,.38,r.stone,-14.78,t+.7,-5.55);for(let e of[-1,1])s(.02,.3,.02,r.brass,-14.78+e*.2,t+.35,-5.39,{receive:!1});s(.24,.07,.15,r.wood,-14.86,t+.76,-5.58),s(.25,.012,.16,r.brass,-14.86,t+.8,-5.58,{receive:!1});for(let e of[-1,1])c(.032,.024,.12,new Eo({color:0xf6e2b8,transparent:!0,opacity:.6,roughness:.07,metalness:.04}),-14.66+e*.06,t+.78,-5.5,12);let ne=-15.6,R=-2.3,z=new K(new mo(.3,.018,8,28),r.brass);z.rotation.x=Math.PI/2,z.position.set(ne,t+2.42,R),o.add(z),c(.01,.01,.42,r.brass,ne,t+2.65,R,8);for(let e=0;e<6;e++){let n=e/6*Math.PI*2,i=ne+Math.cos(n)*.3,a=R+Math.sin(n)*.3;c(.012,.012,.16,r.brass,i,t+2.52,a,8),c(.018,.018,.12,new Y({color:0xf3e6cc,roughness:.8}),i,t+2.44,a,8);let s=wf(.026,0xffd9a0);s.position.set(i,t+2.52,a),o.add(s)}let re=Tf(0xffc98a,1.7,.26);re.position.set(ne,t+2.4,R),o.add(re);let B=new ps(0xffc07a,3,3.6,2);return B.position.set(ne,t+2.34,R),o.add(B),i.push({x0:Q.x-Q.w/2-.06,x1:Q.x+Q.w/2+.06,z0:Q.z-Q.d/2-.06,z1:Q.z+Q.d/2+.06,level:1}),i.push({x0:gh.x-.34,x1:gh.x+.34,z0:gh.z-.2,z1:gh.z+.22,level:1}),i.push({x0:-15.24,x1:-14.3,z0:-5.76,z1:-5.34,level:1}),{group:o,table:[Q.x,Q.z+1.5],stake:100,service:[-15.15,.95],chairSeats:[[Q.x-.72,Q.z-.62],[Q.x-.72,Q.z],[Q.x-.72,Q.z+.62],[Q.x+.72,Q.z-.62],[Q.x+.72,Q.z],[Q.x+.72,Q.z+.62]],gate:F}}var yh=4.1,bh=.22,xh=1.05;function Sh(){let e=1024,t=md(e,512),n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,`#050a16`),r.addColorStop(.45,`#0b1730`),r.addColorStop(.72,`#1d2b46`),r.addColorStop(1,`#5b4230`),n.fillStyle=r,n.fillRect(0,0,e,512);for(let t=0;t<260;t++){let t=Math.random()*e,r=Math.random()*512*.55;n.fillStyle=`rgba(220, 232, 255, ${Math.random()*.5+.1})`,n.fillRect(t,r,1.2,1.2)}let i=n.createRadialGradient(e*.5,440.32,10,e*.5,440.32,e*.6);i.addColorStop(0,`rgba(255, 176, 96, 0.30)`),i.addColorStop(1,`rgba(255, 150, 70, 0)`),n.fillStyle=i,n.fillRect(0,0,e,512);for(let e of[{y:399.36,hMin:90,hMax:210,col:`#0a1120`,lit:.25},{y:440.32,hMin:70,hMax:170,col:`#101a2c`,lit:.4},{y:486.4,hMin:50,hMax:130,col:`#161f31`,lit:.55}]){let t=-20;for(;t<1044;){let r=26+Math.random()*54,i=e.hMin+Math.random()*(e.hMax-e.hMin);n.fillStyle=e.col,n.fillRect(t,e.y-i,r,i+(512-e.y));let a=Math.max(1,Math.floor(r/9)),o=Math.max(2,Math.floor(i/12));for(let r=0;r<a;r++)for(let a=0;a<o;a++)Math.random()>e.lit||(n.fillStyle=Math.random()>.7?`rgba(255, 214, 150, 0.9)`:`rgba(180, 210, 255, 0.55)`,n.fillRect(t+4+r*9,e.y-i+5+a*12,4,5));Math.random()>.82&&(n.fillStyle=e.col,n.beginPath(),n.moveTo(t+r/2-5,e.y-i),n.lineTo(t+r/2,e.y-i-26),n.lineTo(t+r/2+5,e.y-i),n.closePath(),n.fill(),n.fillStyle=`rgba(255, 120, 80, 0.9)`,n.fillRect(t+r/2-1,e.y-i-30,2,2)),t+=r+6+Math.random()*10}}let a=n.createLinearGradient(0,281.6,0,512);return a.addColorStop(0,`rgba(255, 150, 90, 0)`),a.addColorStop(1,`rgba(120, 80, 60, 0.35)`),n.fillStyle=a,n.fillRect(0,281.6,e,230.4),hd(t,{aniso:8})}function Ch(){let e=Ld([3,3]),t=Id([2,2],!0),n=Rd([2,2]),r=Bd([3,3],`#3d0d16`),i=Fd([4,3]),a=Vd([4,4],`#ded6c4`);return{stone:new Eo({map:e.map,normalMap:e.normal,roughnessMap:e.rough,color:0xcfc8bb,roughness:.28,metalness:.04,clearcoat:.35,clearcoatRoughness:.32,envMapIntensity:.55}),soffit:new Y({color:2827293,roughness:.92,metalness:.02}),wood:new Eo({map:t.map,normalMap:t.normal,roughnessMap:t.rough,color:0x9a8a78,roughness:.42,metalness:.05,clearcoat:.3,clearcoatRoughness:.4}),brass:new Y({map:n.map,normalMap:n.normal,roughnessMap:n.rough,color:0xd8b264,metalness:.95,roughness:.28,envMapIntensity:1.1}),velvet:new Eo({map:r.map,normalMap:r.normal,color:6951968,roughness:.85,metalness:.02,sheen:1,sheenColor:new wn(0xff8f7a),sheenRoughness:.5}),carpet:new Y({map:i.map,normalMap:i.normal,color:9140840,roughness:.98,metalness:0}),tile:new Eo({map:a.map,normalMap:a.normal,color:0xe6ded0,roughness:.22,metalness:.04,clearcoat:.7,clearcoatRoughness:.2,envMapIntensity:.6}),glass:new Eo({color:0xbcd2d2,metalness:.1,roughness:.06,transparent:!0,opacity:.16,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:.04,depthWrite:!1,side:2}),led:new Y({color:0xffd79a,emissive:0xffb45e,emissiveIntensity:1.4,roughness:.4,metalness:.2,toneMapped:!1})}}function wh(e){let t=new G;t.name=`galerie`,e.add(t);let n=Ch(),r=[],i=[],a=[],o=(e,n,r,i,a,o,s,c={})=>{let l=new K(new q(e,n,r),i);return l.position.set(a,o,s),c.receive!==!1&&(l.receiveShadow=!0),c.cast&&(l.castShadow=!0),t.add(l),l};for(let e of[{x0:-17,x1:-14.2,z0:-11.2,z1:11.2},{x0:14.2,x1:17,z0:-11.2,z1:11.2},{x0:-17,x1:17,z0:11.2,z1:14}]){let t=e.x1-e.x0,r=e.z1-e.z0;o(t,bh,r,n.stone,(e.x0+e.x1)/2,yh-bh/2,(e.z0+e.z1)/2),o(t-.06,.02,r-.06,n.soffit,(e.x0+e.x1)/2,3.8679999999999994,(e.z0+e.z1)/2,{receive:!1}),i.push({...e,y:yh})}i.length=0,i.push({id:`galerie-links`,label:`Galerie West`,x0:-17,x1:-14.2,z0:-11.2,z1:11.2,y:yh},{id:`galerie-rechts`,label:`Galerie Ost`,x0:14.2,x1:17,z0:-11.2,z1:11.2,y:yh},{id:`galerie-front`,label:`Galerie`,x0:-17,x1:17,z0:11.2,z1:14,y:yh},{id:`vip`,label:`VIP · Privé`,x0:-17,x1:-14.2,z0:-6,z1:1.8,y:yh});let s={x0:-11.2,x1:-8.6,z0:7.2,z1:11.2},c=new Si(new q(s.x1-s.x0,.13,(s.z1-s.z0)/18+.02),n.glass,18),l=new Si(new q(s.x1-s.x0+.04,.03,.07),n.brass,18),u=new _n,d=(s.z1-s.z0)/18;for(let e=0;e<18;e++){let t=(e+1)*(yh/18),n=s.z0+e*d+d/2;u.position.set((s.x0+s.x1)/2,t-.065,n),u.rotation.set(0,0,0),u.updateMatrix(),c.setMatrixAt(e,u.matrix),u.position.set((s.x0+s.x1)/2,t-.01,n+d/2),u.updateMatrix(),l.setMatrixAt(e,u.matrix)}c.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,c.receiveShadow=!0,t.add(c,l);for(let e of[s.x0-.06,s.x1+.06]){let t=o(.07,xh,4.6,n.brass,e,2.9499999999999997,(s.z0+s.z1)/2);t.rotation.x=Math.atan2(yh,s.z1-s.z0)*0;for(let t=0;t<=6;t++){let r=t/6*yh;o(.05,.9,.05,n.brass,e,r+.45,s.z0+t/6*(s.z1-s.z0),{receive:!1})}}a.push({x0:s.x0,x1:s.x1,z0:s.z0,z1:s.z1,y0:0,y1:yh,axis:`z`});function f(e,t,i,a){let s=t-e>a-i,c=s?t-e:a-i,l=(e+t)/2,u=(i+a)/2;o(s?c:.06,.9500000000000001,s?.06:c,n.glass,l,4.574999999999999,u,{receive:!1}),o(s?c:.1,.07,s?.1:c,n.brass,l,5.1499999999999995,u,{receive:!1});let d=Math.max(2,Math.round(c/1.4));for(let t=0;t<=d;t++){let r=t/d;o(.05,xh,.05,n.brass,s?e+r*c:l,4.625,s?u:i+r*c,{receive:!1})}r.push({x0:Math.min(e,t)-.06,x1:Math.max(e,t)+.06,z0:Math.min(i,a)-.06,z1:Math.max(i,a)+.06,level:1})}f(-14.2,-14.2,-11.2,-6.05),f(-14.2,-14.2,1.85,11.2),f(14.2,14.2,-11.2,11.2),f(-14.2,s.x0,11.2,11.2),f(s.x1,14.2,11.2,11.2),f(-17,-14.2,-11.2,-11.2),f(14.2,17,-11.2,-11.2);let p={x0:-17,x1:-14.2,z0:-6,z1:1.8,wall:.12,h:2.9},m=(p.x0+p.x1)/2;o(p.x1-p.x0,p.h,p.wall,n.velvet,m,yh+p.h/2,p.z0,{cast:!0}),r.push({x0:p.x0,x1:p.x1,z0:p.z0-p.wall/2,z1:p.z0+p.wall/2,level:1});let h=-16.4,g=-14.9;o(h-p.x0,p.h,p.wall,n.velvet,(p.x0+h)/2,yh+p.h/2,p.z1,{cast:!0}),o(p.x1-g,p.h,p.wall,n.velvet,(g+p.x1)/2,yh+p.h/2,p.z1,{cast:!0}),r.push({x0:p.x0,x1:h,z0:p.z1-p.wall/2,z1:p.z1+p.wall/2,level:1}),r.push({x0:g,x1:p.x1,z0:p.z1-p.wall/2,z1:p.z1+p.wall/2,level:1}),o(.1,1,p.z1-p.z0,n.wood,p.x1-.05,4.6,(p.z0+p.z1)/2),o(.16,.09,p.z1-p.z0,n.brass,p.x1-.05,5.119999999999999,(p.z0+p.z1)/2,{receive:!1}),r.push({x0:p.x1-.12,x1:p.x1,z0:p.z0,z1:p.z1,level:1}),o(p.x1-p.x0,.18,p.z1-p.z0,n.wood,m,yh+p.h,(p.z0+p.z1)/2);let _=new K(new uo(2.3,5.6),n.carpet);_.rotation.x=-Math.PI/2,_.position.set(m,4.111999999999999,(p.z0+p.z1)/2),t.add(_),((e,r,i)=>{let a=new G;a.position.set(e,yh,r),a.rotation.y=i;let o=new K(new q(.85,.34,2),n.velvet);o.position.y=.26,o.castShadow=!0,a.add(o);let s=new K(new q(.2,.6,2),n.velvet);s.position.set(-.34,.62,0),a.add(s);for(let e of[-1,1]){let t=new K(new q(.85,.22,.16),n.velvet);t.position.set(0,.5,e*.92),a.add(t);for(let t of[-1,1]){let n=new K(new J(.03,.025,.16,8),Z);n.position.set(t*.35,.08,e*.85),a.add(n)}}t.add(a)})(p.x0+.75,0,0);let v=new K(new J(.5,.5,.06,28),n.stone);v.position.set(m+.55,4.56,-1.6),v.castShadow=!0,t.add(v);let y=new K(new J(.06,.1,.44,12),Z);y.position.set(m+.55,4.319999999999999,-1.6),t.add(y);let b=new K(new J(.17,.13,.26,20,1,!0),n.brass);b.position.set(m+.55,4.72,-1.6),t.add(b);let x=new K(new J(.045,.06,.3,12),new Eo({color:1915434,roughness:.16,metalness:.1,clearcoat:.8,envMapIntensity:.8}));x.position.set(m+.55,4.88,-1.6),t.add(x);for(let e of[-1,1]){let n=new K(new J(.035,.02,.16,12,1,!0),new Eo({color:0xf3d79a,transparent:!0,opacity:.7,roughness:.08,metalness:.05}));n.position.set(m+.55+e*.22,4.66,-1.6+e*.12),t.add(n)}let S=new K(new J(.025,.03,1.5,10),Z);S.position.set(p.x1-.55,4.85,p.z0+.75),t.add(S);let C=new K(new J(.24,.18,.28,18,1,!0),new Y({color:3807762,roughness:.7,side:2,emissive:2755845,emissiveIntensity:.6}));C.position.set(p.x1-.55,5.66,p.z0+.75),t.add(C);let w=new ps(0xffb27a,5.5,7,2);w.position.set(m,6.3999999999999995,-2.2),t.add(w);let T=xf(`VIP · PRIVÉ`,{w:1.5,h:.28,size:120});T.position.set(m,6.6499999999999995,p.z1+.02),T.rotation.y=Math.PI,t.add(T);let E=Tf(0xffd9a0,.9,.18);E.position.set(m,6.6499999999999995,p.z1-.1),t.add(E);let D=vh(t,{LEVEL:yh,room:p,M:n,colliders:r}),O={x:15.6,z:0,w:1.5,d:2,h:2.6};o(.16,O.h+.3,O.d+.34,n.brass,16.85,yh+O.h/2,O.z,{receive:!1}),o(.1,O.h,O.d,new Y({color:724240,roughness:.5,metalness:.4}),16.9,yh+O.h/2,O.z,{receive:!1});for(let e of[-1,1]){let r=new K(new q(.06,O.h-.1,.86),n.brass);r.position.set(16.8,yh+O.h/2,O.z+e*.55),t.add(r)}let k=new K(new q(1.6,O.h,1.9),new Y({color:1709842,roughness:.6,metalness:.3}));k.position.set(15.95,yh+O.h/2-.02,O.z),k.material.transparent=!0,k.material.opacity=.18,t.add(k);let A=new ps(0xffd0a0,3.2,3.2,2);A.position.set(15.9,6.3,O.z),t.add(A);let j=xf(`▲  02  ▼`,{w:.6,h:.2,size:130});j.position.set(16.78,yh+O.h+.25,O.z),j.rotation.y=-Math.PI/2,t.add(j),r.push({x0:16.7,x1:17,z0:O.z-O.d/2,z1:O.z+O.d/2,level:1});let M=Sh(),N=new Y({map:M,emissiveMap:M,emissive:0xffffff,emissiveIntensity:.55,roughness:.12,metalness:.2,envMapIntensity:.5}),P=new K(new uo(24,2.8),N);P.position.set(0,5.8,-13.92),t.add(P);for(let e=-2;e<=2;e++)o(.07,2.8,.08,n.brass,e*5.9,5.8,-13.88,{receive:!1});o(24.3,.12,.12,n.brass,0,7.22,-13.88,{receive:!1}),o(24.3,.12,.12,n.brass,0,4.38,-13.88,{receive:!1});let F=new K(new uo(24,2.8),new Eo({color:0x9fb6c8,transparent:!0,opacity:.07,roughness:.04,metalness:.6,envMapIntensity:1.2,depthWrite:!1}));F.position.set(0,5.8,-13.86),t.add(F);let ee=new q(.09,.035,.34),I=[{x:-14.16,z0:-11,z1:11,axis:`z`},{x:14.16,z0:-11,z1:11,axis:`z`},{z:11.16,x0:-14,x1:14,axis:`x`}],te=0;for(let e of I)te+=Math.floor((e.axis===`z`?e.z1-e.z0:e.x1-e.x0)/.34);let L=new Si(ee,n.led,te),ne=0,R=[];for(let e of I){let t=e.axis===`z`?e.z1-e.z0:e.x1-e.x0,n=Math.floor(t/.34);for(let r=0;r<n;r++){let i=(r+.5)/n;u.position.set(e.axis===`z`?e.x:e.x0+i*t,4.119999999999999,e.axis===`z`?e.z0+i*t:e.z),u.rotation.set(0,0,0),u.updateMatrix(),L.setMatrixAt(ne,u.matrix),R.push(ne),ne++}}L.instanceMatrix.needsUpdate=!0,L.frustumCulled=!1,t.add(L);let z=0;function re(e){z+=e;let t=1.05+Math.sin(z*1.35)*.35;n.led.emissiveIntensity=t;let r=.1+Math.sin(z*.22)*.018;n.led.emissive.setHSL(r,.82,.56),n.led.color.setHSL(r,.7,.72),Math.floor(z*6)%12;for(let e=0;e<R.length;e+=12)L.setColorAt?.(e,new wn(1,1,1));L.instanceColor&&(L.instanceColor.needsUpdate=!0)}let B=new wn(0xffcf8a);for(let e=0;e<R.length;e++)L.setColorAt?.(e,B);return L.instanceColor&&(L.instanceColor.needsUpdate=!0),{colliders:r,ramps:a,zones:i,elevator:{ground:[O.x,0],upper:[O.x,yh],x:O.x,z:O.z},vip:{room:{x0:p.x0,x1:p.x1,z0:p.z0,z1:p.z1,y:yh},table:D.table,stake:D.stake,service:D.service,gate:D.gate,chairs:D.chairSeats},update:re}}var Th=Math.PI*2,Eh=Math.PI/180,Dh=(e,t,n)=>e<t?t:e>n?n:e;function Oh(e,t){let n=(t-e)%Th;return n>Math.PI&&(n-=Th),n<-Math.PI&&(n+=Th),n}var kh=e=>`#`+(e>>>0).toString(16).padStart(6,`0`),Ah=new Map;function jh(e,t){let n=Ah.get(e);return n||(n=t(),n.name=e,Ah.set(e,n)),n}function Mh(e){return jh(`cloth:`+e,()=>{let t=Ud([3,3],kh(e));return new Eo({color:0xffffff,map:t.map,normalMap:t.normal??null,normalScale:new U(.6,.6),roughness:.74,metalness:.03,sheen:.34,sheenColor:new wn(9410468),sheenRoughness:.78,clearcoat:.06,clearcoatRoughness:.8,envMapIntensity:.7})})}function Nh(e){return jh(`skin:`+e,()=>{let t=Wd([1,1],kh(e));return new Eo({color:0xffffff,map:t.map,normalMap:t.normal??null,normalScale:new U(.3,.3),roughness:.56,metalness:0,clearcoat:.14,clearcoatRoughness:.62,sheen:.5,sheenColor:new wn(0xff9478),sheenRoughness:.9,envMapIntensity:.55})})}function Ph(e,t=.5,n=0){return jh(`plain:${e}:${t}:${n}`,()=>new Y({color:e,roughness:t,metalness:n,envMapIntensity:.8}))}function Fh(e){return jh(`hair:`+e,()=>new Eo({color:e,roughness:.44,metalness:.05,sheen:.85,sheenColor:new wn(0x9a8b74),sheenRoughness:.5,clearcoat:.18,clearcoatRoughness:.42,envMapIntensity:.8}))}function Ih(){return jh(`glass`,()=>new Eo({color:0xe4ece6,roughness:.06,metalness:0,transparent:!0,opacity:.4,clearcoat:1,clearcoatRoughness:.05,depthWrite:!1}))}function Lh(){return jh(`gold`,()=>new Y({color:0xd9b164,metalness:1,roughness:.26,envMapIntensity:1.2}))}var Rh=null;function zh(){if(Rh)return Rh;let e=md(128,128),t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(0,0,0,0.62)`),n.addColorStop(.48,`rgba(0,0,0,0.32)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Rh=new $r({map:hd(e),transparent:!0,depthWrite:!1,opacity:.85}),Rh}var Bh=class{constructor(){this.map=new Map}add(e,t,n=[0,0,0],r=[0,0,0],i=[1,1,1]){let a=new Ut().compose(new W(n[0],n[1],n[2]),new yt().setFromEuler(new $t(r[0],r[1],r[2],`XYZ`)),new W(i[0],i[1],i[2])),o=e.clone().applyMatrix4(a);for(let e of Object.keys(o.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&o.deleteAttribute(e);let s=this.map.get(t.uuid);s||(s={material:t,geos:[]},this.map.set(t.uuid,s)),s.geos.push(o)}flush(e){for(let{material:t,geos:n}of this.map.values()){let r=n[0];n.length>1&&(r=Zm(n,!1)||n[0]);let i=new K(r,t);i.castShadow=!1,i.receiveShadow=!1,e.add(i)}return this.map.clear(),e}},Vh=(e,t)=>new Vi(e,t,3,8),Hh=(e,t,n)=>new q(e,t,n);function Uh(e){let t=e.colors??{},n=Mh(t.suit??1447707),r=Mh(t.shirt??0xf0ebdd),i=Mh(t.accent??1315860),a=Nh(t.skin??0xe0b493),o=Fh(t.hair??1709072),s=Ph(723465,.34,.12),c=new G;e.broad&&(c.scale.x=1.1);let l=new K(new uo(.95,.95),zh());l.rotation.x=-Math.PI/2,l.position.y=.014,c.add(l);let u=new G;c.add(u);let d=new G,f=new G;for(let[e,t]of[[d,-1],[f,1]]){e.position.set(t*.086,.9,0);let r=new Bh;r.add(Vh(.068,.7),n,[0,-.44,0]),r.add(Hh(.108,.058,.235),s,[0,-.87,.036]),r.flush(e),u.add(e)}if(e.skirt){let t=Mh(e.skirt),n=new K(new J(.155,.3,.86,16,1,!0),t);n.position.y=.62,u.add(n);let r=new K(new mo(.3,.011,6,24),i);r.rotation.x=Math.PI/2,r.position.y=.19,u.add(r)}let p=new G;c.add(p);let m=new Bh;if(m.add(Hh(.3,.18,.21),n,[0,.94,0]),m.add(Vh(.163,.34),n,[0,1.24,0],[0,0,0],[1,1,.72]),m.add(new J(.049,.057,.11,10),a,[0,1.5,0]),m.add(Hh(.134,.39,.022),r,[0,1.26,.134]),m.add(Hh(.015,.35,.011),r,[0,1.26,.148]),m.add(Hh(.088,.03,.088),r,[0,1.452,.05]),e.vest){let t=Mh(e.vest===!0?0xece7db:e.vest);m.add(Hh(.168,.42,.03),t,[0,1.19,.146]);for(let e=0;e<3;e++)m.add(new po(.0075,6,5),Lh(),[0,1.33-e*.075,.166])}if(e.bowTie){m.add(Hh(.05,.044,.03),i,[0,1.437,.145]);for(let e of[-1,1])m.add(Hh(.055,.04,.022),i,[e*.05,1.437,.145],[0,0,e*.2])}if(e.lapels)for(let e of[-1,1])m.add(Hh(.076,.32,.024),n,[e*.088,1.25,.144],[0,0,e*.16]);e.badge&&m.add(Hh(.045,.016,.006),Lh(),[.06,1.33,.152]),m.flush(p);let h=new G,g=new G;for(let[e,t]of[[h,-1],[g,1]]){e.position.set(t*.198,1.392,0);let i=new Bh;i.add(new po(.06,8,6),n,[0,-.018,0],[0,0,0],[1,.9,.9]),i.add(Vh(.05,.29),n,[0,-.195,0]),i.add(new J(.049,.049,.024,8),r,[0,-.56,0]),i.add(new po(.046,8,6),a,[0,-.615,0],[0,0,0],[.9,1.1,.7]),i.flush(e),p.add(e)}if(e.prop===`tray`){let e=new K(new J(.165,.165,.011,18),Lh());e.position.set(0,-.6,.1),h.add(e);for(let e of[-.05,.06]){let t=new K(new J(.031,.026,.095,10),Ih());t.position.set(e,-.547,.11),h.add(t);let n=new K(new J(.026,.023,.05,10),Ph(0xc9762a,.12,.05));n.position.set(e,-.565,.11),h.add(n)}}else if(e.prop===`cards`){let e=new K(new q(.092,.02,.129),Ph(0xf7f1e2,.6,0));e.position.set(0,-.6,.06),g.add(e)}else if(e.prop===`cup`){let e=new K(new J(.058,.048,.095,12),Ph(2759186,.5,.02));e.position.set(0,-.62,.07),g.add(e);let t=new K(new po(.058,10,6,0,Th,0,Math.PI/2),Lh());t.position.set(0,-.573,.07),g.add(t)}else if(e.prop===`earpiece`){let e=new K(new mo(.021,.0045,5,10),Ph(1776411,.4,.3));e.position.set(-.1,1.63,.02),e.rotation.y=Math.PI/2,p.add(e);let t=new K(new J(.0025,.0025,.12,5),Ph(1118481,.6,0));t.position.set(-.098,1.56,-.01),p.add(t)}let _=new G;_.position.y=1.565,p.add(_);let v=new Bh;v.add(new po(.115,10,8),a,[0,.1,0],[0,0,0],[.93,1.06,.99]),v.add(new po(.06,8,6),a,[0,.045,.05],[0,0,0],[1.05,.85,.95]),v.add(new Ui(.018,.045,6),a,[0,.092,.11],[Math.PI/2,0,0]);for(let e of[-1,1])v.add(new po(.025,6,5),a,[e*.103,.095,-.005],[0,0,e*.2],[.45,1,.7]);v.add(new po(.118,10,6,0,Th,0,Math.PI*.56),o,[0,.108,0],[-.06,0,0],[.99,1.02,1]),e.hairStyle===`bun`?v.add(new po(.058,8,6),o,[0,.132,-.1],[0,0,0],[1,.85,.9]):e.hairStyle===`tied`&&v.add(Vh(.055,.16),o,[0,.02,-.1],[.12,0,0],[1,1,.6]);for(let e of[-1,1])v.add(Hh(.048,.008,.012),o,[e*.046,.147,.098],[0,0,e*.1]);v.flush(_);let y=[],b=Ph(0xf4efe6,.18,0),x=Ph(2826520,.12,.05);for(let e of[-1,1]){let t=new G;t.position.set(e*.044,.113,.101);let n=new K(new po(.0155,8,6),b);n.scale.set(1,.95,.8),t.add(n);let r=new K(new po(.0072,7,5),x);r.position.z=.0105,r.scale.set(1,1,.55),t.add(r),_.add(t),y.push(t)}let S=new K(Hh(.036,.0075,.01),Ph(3282458,.7,0));return S.position.set(0,.056,.106),_.add(S),{group:c,upper:p,headPivot:_,armL:h,armR:g,legL:d,legR:f,eyes:y,mouth:S}}var Wh=[{id:`croupier-roulette`,name:`Croupier am Kessel`,role:`croupier`,task:`wheel`,at:[0,-.62],facing:0,radius:2.2,colors:{suit:1316122,shirt:0xf2eee2,accent:1184274,hair:1774864,skin:0xdcae8c},vest:!0,bowTie:!0,lapels:!0,badge:!0,hairStyle:`short`,lines:[`Meine Damen und Herren, die Einsätze bitte — das Rad wartet auf niemanden.`,`Rien ne va plus. Ab jetzt gehört die Kugel nicht mehr Ihnen.`,`Siebenunddreißig Fächer. Eines davon ist ehrlicher als der Rest.`,`Der Kessel hat kein Gedächtnis. Das ist sein einziger Vorteil.`]},{id:`croupier-blackjack`,name:`Croupier am Blackjack`,role:`croupier`,task:`cards`,at:[-6.1,-.62],facing:0,radius:2.2,colors:{suit:1250329,shirt:0xf0ece0,accent:1052688,hair:2365970,skin:0xc99772},vest:!0,bowTie:!0,lapels:!0,badge:!0,hairStyle:`short`,prop:`cards`,lines:[`Karten, meine Damen und Herren. Sechzehn gegen eine Zehn — viel Glück.`,`Der Dealer zieht bis siebzehn. Das ist keine Regel, das ist ein Versprechen.`,`Split, Doppel, Versicherung — am Ende entscheidet eine Karte.`,`Ich mische ehrlich. Das ist der langweiligste Teil meines Berufs.`]},{id:`croupier-dice`,name:`Croupier am Sic Bo`,role:`croupier`,task:`dice`,at:[6.1,-.62],facing:0,radius:2.2,colors:{suit:1185306,shirt:0xeee9dc,accent:1118481,hair:1643536,skin:0xd7a684},vest:!0,bowTie:!0,lapels:!0,badge:!0,hairStyle:`short`,prop:`cup`,lines:[`Drei Würfel, ein Wurf. Kleine Wette, große Entscheidung.`,`Der Becher ist leer, das Feld ist voll — setzen Sie, bevor ich schüttle.`,`Groß oder klein? Der Unterschied sind drei Augen und ein Herzinfarkt.`,`Sic Bo heißt „sichere Würfel". Die Namensgebung war ein Werbetrick.`]},{id:`kellnerin`,name:`Kellnerin Mara`,role:`waiter`,task:`serve`,at:[1.8,-10.4],facing:Math.PI,radius:1.8,speed:1,skirt:1381916,colors:{suit:1710882,shirt:0xf3eee2,accent:6951968,hair:3809814,skin:0xe9c3a2},bowTie:!1,lapels:!0,hairStyle:`tied`,prop:`tray`,path:[[1.8,-10.4],[3.3,-2.2],[3.3,4.3],[-4.4,4.3],[7.2,4.3],[9.6,3],[9.6,-6.2],[1.8,-8]],dwell:[2.8,0,2.6,2.4,2.4,0,0,0],lines:[`Champagner, Whisky oder etwas, das nach einer guten Entscheidung aussieht?`,`Am Roulette gehen die Gläser schnell leer. Ich habe aufgehört, das zu hinterfragen.`,`Wenn Sie gewinnen, komme ich wieder. Wenn nicht, kenne ich den Weg zur Bar.`,`Vorsicht, das Tablett ist schwerer als Ihre Verluste heute Abend.`,`Die Bar schließt nie. Sie sollten sich trotzdem einen Zeitpunkt setzen.`]},{id:`kellner`,name:`Kellner Jonas`,role:`waiter`,task:`serve`,at:[1.8,-10.4],facing:0,radius:1.8,speed:.92,colors:{suit:1645088,shirt:0xf1ece0,accent:1915474,hair:1709329,skin:0xcf9c74},vest:!0,bowTie:!0,lapels:!1,hairStyle:`short`,prop:`tray`,path:[[1.8,-10.4],[1.8,-6.4],[9.6,-6.2],[11.6,-7.8],[-2.4,-4.3],[-5.2,-4.4],[-3,-4.3],[1.8,-6.4]],dwell:[2.4,0,0,2.6,0,2.4,0,0],lines:[`An den Automaten wird nicht bedient — aber ich sehe, dass Sie es trotzdem versuchen.`,`Am Billard trinkt man langsam. Am Roulette schnell. Ich passe mich an.`,`Ein Wasser? Mutig. Die meisten bestellen erst nach dem dritten Verlust etwas Stärkeres.`,`Ich laufe diese Runde seit vier Stunden. Sie ist immer noch die schönste im Saal.`]},{id:`security`,name:`Sicherheitsdienst · Herr Kroll`,role:`security`,task:`patrol`,at:[-8,11.2],facing:Math.PI/2,radius:2.1,broad:!0,speed:.72,colors:{suit:1053984,shirt:1777704,accent:658706,hair:1183242,skin:0xb9855f},vest:!1,bowTie:!1,lapels:!1,hairStyle:`short`,prop:`earpiece`,path:[[-8,11.2],[8,11.2]],dwell:[3.2,3.2],lines:[`Der Saal ist ruhig. Das ändert sich meistens kurz nach Mitternacht.`,`Wenn jemand zu oft gewinnt, ist das kein Glück. Das ist ein Gespräch.`,`Ich stehe hier seit acht Jahren. Ich habe mehr Verluste gesehen als Ihre Bank.`,`Bitte bleiben Sie hinter der Linie. Auch wenn Sie gerade gewinnen.`,`Die Kameras sehen alles. Ich sehe den Rest.`]},{id:`hostess`,name:`Empfang · Claire`,role:`hostess`,task:`host`,at:[6.8,9.2],facing:Math.PI,radius:1.9,colors:{suit:3805728,shirt:0xf2ecdf,accent:0xd8b164,hair:2759186,skin:0xf0cdb0},vest:!1,bowTie:!1,lapels:!0,badge:!0,hairStyle:`bun`,lines:[`Willkommen im Royal. Darf ich Ihnen einen Tisch empfehlen?`,`Die Bar ist links, das Glück ist überall und die Rechnung am Ende.`,`Für die obere Galerie brauchen Sie nur die Treppe und ein wenig Geduld.`,`Wenn Sie etwas brauchen: Ich bin hier. Fast immer.`,`Ein guter Abend beginnt mit einem Platz, den man sich leisten kann.`]}];function Gh(e){let t=new G;t.name=`staff`,e.add(t);let n=[];for(let e of Wh){let r=Uh(e),i=r.group;i.position.set(e.at[0],0,e.at[1]),i.rotation.y=e.facing??0,t.add(i);let a={seed:Math.random()*10,wp:e.path?1%e.path.length:0,pause:0,moving:!1,stride:0,blink:0,nextBlink:1.4+Math.random()*4,talk:0,action:0,nextAction:2.5+Math.random()*4,headY:0,headTY:0,nextHead:1+Math.random()*3,scan:0,scanDir:1,lineIndex:Math.floor(Math.random()*e.lines.length),baseArmL:r.armL.rotation.x,baseArmR:r.armR.rotation.x};function o(){a.talk=2.6}function s(t,n,o){let s=Math.min(t,.06),c=!1;if(e.path){if(a.pause>0)a.pause-=s;else{let t=e.path[a.wp],n=t[0]-i.position.x,r=t[1]-i.position.z,o=Math.hypot(n,r);if(o<.12)a.pause=(e.dwell&&e.dwell[a.wp])??1.8,a.wp=(a.wp+1)%e.path.length;else{let t=Math.min(o,(e.speed??.95)*s);i.position.x+=n/o*t,i.position.z+=r/o*t,i.rotation.y+=Oh(i.rotation.y,Math.atan2(n,r))*Math.min(1,s*3.4),a.stride+=s*(e.speed??.95)*6.6,c=!0}}}a.moving=c;let l=Math.sin(n*1.12+a.seed),u=c?Math.abs(Math.sin(a.stride))*.022:0;r.upper.position.y=l*.006+u,r.upper.rotation.z=Math.sin(n*.4+a.seed)*.01;let d=c?Math.sin(a.stride)*.4:0;r.legL.rotation.x=d,r.legR.rotation.x=-d;let f=r.armL,p=r.armR;switch(e.task){case`serve`:f.rotation.x=-1.16+(c?Math.sin(a.stride)*.05:Math.sin(n*1.2+a.seed)*.02),f.rotation.z=.08,p.rotation.x=a.baseArmR+(c?Math.sin(a.stride+Math.PI)*.26:Math.sin(n*1.1+a.seed)*.03);break;case`patrol`:f.rotation.set(-1.18,0,.92+Math.sin(n*.9)*.012),p.rotation.set(-1.18,0,-.92-Math.sin(n*.9)*.012);break;case`host`:f.rotation.set(-.42,0,.3+Math.sin(n*.8+a.seed)*.01),p.rotation.set(-.42,0,-.3-Math.sin(n*.8+a.seed)*.01);break;case`wheel`:{a.nextAction-=s,a.nextAction<=0&&(a.nextAction=5.5+Math.random()*5,a.action=1.1);let e=0;a.action>0&&(a.action=Math.max(0,a.action-s),e=Math.sin((1-a.action/1.1)*Math.PI)),p.rotation.x=a.baseArmR-.2-e*1.35,p.rotation.z=-e*.5,f.rotation.x=a.baseArmL+Math.sin(n*.9+a.seed)*.03;break}case`cards`:{let e=Math.sin(n*2.3+a.seed);f.rotation.x=-.72+e*.14,p.rotation.x=-.72-e*.14;break}case`dice`:{let e=Math.sin(n*8.5);p.rotation.x=-1.05+e*.16,p.rotation.z=Math.sin(n*8.5+1.1)*.18,f.rotation.x=a.baseArmL+Math.sin(n*.7)*.02;break}default:f.rotation.x=a.baseArmL+(c?-d*.3:Math.sin(n*.8+a.seed)*.03),p.rotation.x=a.baseArmR+(c?d*.3:Math.sin(n*.8+a.seed+1.4)*.03)}let m=0;if((e.task===`patrol`||e.task===`host`)&&(a.nextHead-=s,a.nextHead<=0&&(a.nextHead=2.6+Math.random()*3.4,a.headTY=(Math.random()-.5)*.95),a.headY+=(a.headTY-a.headY)*Math.min(1,s*1.8),m=a.headY),o){let e=o.x-i.position.x,t=o.z-i.position.z,n=Math.hypot(e,t);if(n<4.4&&n>.01){let n=Oh(i.rotation.y,Math.atan2(e,t));n=Dh(n,-70*Eh,70*Eh),m=n*.8}}if(r.headPivot.rotation.y+=(m-r.headPivot.rotation.y)*Math.min(1,s*4),a.talk>0){a.talk=Math.max(0,a.talk-s);let e=Math.min(1,a.talk*2)*Math.min(1,(2.6-a.talk)*4),t=(.5+.5*Math.sin(n*16.5+a.seed*2))*e;r.mouth.scale.y=1+t*3.4,r.headPivot.rotation.x=Math.sin(n*.55+a.seed)*.02+Math.sin(n*5.2+a.seed)*.03*e,r.headPivot.rotation.z=Math.sin(n*6+a.seed)*.01*e}else r.mouth.scale.y+=(1-r.mouth.scale.y)*Math.min(1,s*10),r.headPivot.rotation.x+=(Math.sin(n*.55+a.seed)*.02-r.headPivot.rotation.x)*Math.min(1,s*4),r.headPivot.rotation.z+=(0-r.headPivot.rotation.z)*Math.min(1,s*5);a.nextBlink-=s,a.nextBlink<=0&&(a.nextBlink=2.2+Math.random()*4.5,a.blink=.13);let h=0;if(a.blink>0){a.blink=Math.max(0,a.blink-s);let e=1-a.blink/.13;h=e<.45?e/.45:1-(e-.45)/.55}for(let e of r.eyes)e.scale.y=1-h*.92}n.push({id:e.id,name:e.name,role:e.role,group:i,pos:i.position,radius:e.radius??1.8,path:e.path??null,say:o,update:s,line(){let t=e.lines[a.lineIndex%e.lines.length];return a.lineIndex+=1,o(),t}})}return{list:n,update(e,t,r){for(let i of n)i.update(e,t,r)}}}function Kh(e){e.updateMatrixWorld(!0);let t=new Map,n=[];if(e.traverse(e=>{if(!e.isMesh||e.isSprite||!e.geometry||Array.isArray(e.material)||e.userData&&e.userData.animated)return;let r=e.geometry.clone();for(let e of Object.keys(r.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&r.deleteAttribute(e);if(r.attributes.normal||r.computeVertexNormals(),!r.attributes.uv)return;r.applyMatrix4(e.matrixWorld);let i=e.material.uuid,a=t.get(i);a||t.set(i,a={mat:e.material,geos:[]}),a.geos.push(r),n.push(e)}),n.length<4)return 0;for(let e of n)e.parent?.remove(e);for(let{mat:n,geos:r}of t.values()){let t=r.length===1?r[0]:Zm(r,!1);if(!t){for(let t of r)e.add(new K(t,n));continue}let i=new K(t,n);i.receiveShadow=!0,e.add(i)}return t.size}var qh={x0:52,x1:70,z0:-8,z1:8,h:4.2},Jh={x:59.3,w:1.8},Yh={z1:9.2};function Xh(){let e=1024,t=md(e,512),n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,`#04070f`),r.addColorStop(.5,`#0b1526`),r.addColorStop(.78,`#1d2231`),r.addColorStop(1,`#3a2a1c`),n.fillStyle=r,n.fillRect(0,0,e,512);for(let t=0;t<220;t++){let t=Math.random()*e,r=Math.random()*512*.62;n.fillStyle=`rgba(255, 240, 214, ${.12+Math.random()*.5})`,n.fillRect(t,r,1+Math.random(),1+Math.random())}for(let t of[{base:368.64,hMin:90,hMax:210,col:`#0a1220`,lit:`rgba(240, 198, 120,`,win:26},{base:409.6,hMin:60,hMax:150,col:`#0d1729`,lit:`rgba(255, 214, 140,`,win:20},{base:460.8,hMin:30,hMax:90,col:`#101b2e`,lit:`rgba(255, 226, 170,`,win:16}]){let r=-20;for(;r<e;){let e=26+Math.random()*54,i=t.hMin+Math.random()*(t.hMax-t.hMin);n.fillStyle=t.col,n.fillRect(r,t.base-i,e,i+40),n.fillStyle=`rgba(255,255,255,0.05)`,n.fillRect(r,t.base-i,e,2);let a=Math.max(1,Math.floor(e/11)),o=Math.max(1,Math.floor(i/14));for(let s=0;s<a;s++)for(let c=0;c<o;c++){if(Math.random()>.42)continue;let l=r+5+e/a*s,u=t.base-i+6+i/o*c;n.fillStyle=`${t.lit}${.28+Math.random()*.6})`,n.fillRect(l,u,t.win/3,5)}r+=e+6+Math.random()*10}}let i=n.createLinearGradient(0,307.2,0,512);return i.addColorStop(0,`rgba(255, 170, 90, 0)`),i.addColorStop(1,`rgba(255, 150, 70, 0.28)`),n.fillStyle=i,n.fillRect(0,307.2,e,204.8),hd(t,{aniso:8})}function Zh(){let e=1024,t=md(768,e),n=t.getContext(`2d`);n.fillStyle=`#101816`,n.fillRect(0,0,768,e);let r=()=>Math.random();for(let t=0;t<2600;t++)n.fillStyle=`rgba(255,255,255,${r()*.03})`,n.fillRect(r()*768,r()*e,1+r()*2,1);n.textAlign=`center`,n.fillStyle=`#efe7cf`,n.font=`600 74px "Cormorant Garamond", Georgia, serif`,n.fillText(`LE CERCLE`,384,118),n.font=`400 34px Georgia, serif`,n.fillStyle=`#cbbe9c`,n.fillText(`CARTE DU SOIR`,384,168),n.strokeStyle=`rgba(239,231,207,0.5)`,n.lineWidth=2,n.beginPath(),n.moveTo(90,200),n.lineTo(678,200),n.stroke();let i=[[`ENTRÉES`,null],[`TARTAR VON RIND`,`18`],[`GÄNSELEBER · BRIOCHE`,`24`],[`HÜHNERCONSOMMÉ`,`14`],[`PLATS`,null],[`HOHLRÜCKEN IM SALZ`,`42`],[`HUMMER · BEURRE BLANC`,`58`],[`LAMM · AUBERGINE`,`46`],[`STEINBUTT · ZITRONE`,`39`],[`DESSERTS`,null],[`CRÈME BRÛLÉE`,`12`],[`SCHOKOLADE · KIRSCH`,`14`]],a=262;for(let[e,t]of i)t?(n.textAlign=`left`,n.fillStyle=`#efe7cf`,n.font=`400 31px Georgia, serif`,n.fillText(e,90,a),n.textAlign=`right`,n.fillStyle=`#e8cd90`,n.fillText(`${t} €`,678,a),a+=52):(n.textAlign=`left`,n.fillStyle=`#d8b164`,n.font=`600 27px Georgia, serif`,n.fillText(e,90,a+18),n.strokeStyle=`rgba(216,177,100,0.35)`,n.beginPath(),n.moveTo(90,a+34),n.lineTo(678,a+34),n.stroke(),a+=76);return n.textAlign=`center`,n.fillStyle=`rgba(203,190,156,0.7)`,n.font=`italic 400 26px Georgia, serif`,n.fillText(`Service inklusive · Küche bis 23:30`,384,970),gd(n,768,e,5),hd(t,{aniso:8})}function Qh(e){let t=new G;t.name=`restaurant`,e.add(t);let n=[],r=[],i=[],a=[],o=[],s=[],c=Id([5,4],!0),l=Id([3,1],!0),u=Hd([3,3],`#d9cfba`),d=Fd([4,6]),f=Ud([2,2],`#f2ecdd`),p=Ld([1,1]),m=Bd([2,2],`#4a0c16`),h={floor:new Eo({map:c.map,normalMap:c.normal,roughnessMap:c.rough,roughness:.4,metalness:.02,envMapIntensity:.55}),runner:new Y({map:d.map,normalMap:d.normal,color:7148833,roughness:.94,metalness:0}),panel:new Eo({map:l.map,normalMap:l.normal,roughnessMap:l.rough,color:7031338,roughness:.48,metalness:.03,envMapIntensity:.5}),wall:new Y({color:2966582,roughness:.9,metalness:0}),ceiling:new Y({map:u.map,normalMap:u.normal,color:0xe6dcc9,roughness:.92,metalness:0}),cloth:new Y({map:f.map,normalMap:f.normal,roughness:.86,metalness:0}),stone:new Eo({map:p.map,normalMap:p.normal,roughnessMap:p.rough,roughness:.24,metalness:.06,envMapIntensity:.9}),velvet:new Eo({map:m.map,normalMap:m.normal,color:6098969,roughness:.86,sheen:.5,sheenColor:new wn(9055539),sheenRoughness:.8,metalness:0}),brass:Z,brassDark:bf,wood:new Eo({map:c.map,normalMap:c.normal,color:6175262,roughness:.42,metalness:.04,envMapIntensity:.6}),glass:new Eo({color:0xdff0ef,transparent:!0,opacity:.22,roughness:.06,metalness:.1,envMapIntensity:1.2}),flame:new $r({color:0xffc98a}),paper:new Y({color:0xf3ead4,roughness:.82}),wax:new Y({color:0xf1e3c8,roughness:.8}),stem:new Y({color:3877402,roughness:.9}),plant:new Y({color:2315055,roughness:.86})},g=(e,n,r,i,a,o,s)=>{let c=new K(new q(e,n,r),i);return c.position.set(a,o,s),c.receiveShadow=!0,t.add(c),c},_=(e,n,r,i,a,o,s,c=18)=>{let l=new K(new J(e,n,r,c),i);return l.position.set(a,o,s),t.add(l),l},v=(e,n,r,i,a,o,s=0)=>{let c=new K(new uo(e,n),r);return c.position.set(i,a,o),c.rotation.y=s,t.add(c),c},y=qh.x1-qh.x0,b=qh.z1-qh.z0,x=(qh.x0+qh.x1)/2,S=(qh.z0+qh.z1)/2;g(y,.2,b,h.floor,x,-.1,S),g(1.6,.012,9.4,h.runner,Jh.x,.007,2.2),g(6.6,.012,1.5,h.runner,65.2,.007,.4),g(2.4,.2,1.4,h.stone,Jh.x,-.1,8.6),g(.22,3.2,1.6,h.panel,58.28,1.6,8.6),g(.22,3.2,1.6,h.panel,60.32,1.6,8.6),g(2.4,.26,.24,h.panel,Jh.x,3.15,9.4),g(2.42,3.1,.22,h.panel,Jh.x,1.55,9.4),n.push({x0:58,x1:58.42,z0:7.9,z1:9.45,level:0},{x0:60.18,x1:60.6,z0:7.9,z1:9.45,level:0},{x0:58,x1:60.6,z0:9.28,z1:9.6,level:0});let C=qh.h;g(.22,C,b+.44,h.wall,qh.x0-.11,C/2,S),g(.22,C,b+.44,h.wall,qh.x1+.11,C/2,S),g(y+.44,C,.22,h.wall,x,C/2,qh.z0-.11);let w=Jh.x-Jh.w/2-qh.x0,T=qh.x1-(Jh.x+Jh.w/2);g(w,C,.22,h.wall,qh.x0+w/2,C/2,qh.z1+.11),g(T,C,.22,h.wall,qh.x1-T/2,C/2,qh.z1+.11),g(Jh.w,C-2.9,.22,h.wall,Jh.x,2.9+(C-2.9)/2,qh.z1+.11),n.push({x0:qh.x0-.4,x1:qh.x0,z0:qh.z0-.4,z1:qh.z1+.4,level:0},{x0:qh.x1,x1:qh.x1+.4,z0:qh.z0-.4,z1:qh.z1+.4,level:0},{x0:qh.x0-.4,x1:qh.x1+.4,z0:qh.z0-.4,z1:qh.z0,level:0},{x0:qh.x0-.4,x1:Jh.x-Jh.w/2,z0:qh.z1,z1:qh.z1+.4,level:0},{x0:Jh.x+Jh.w/2,x1:qh.x1+.4,z0:qh.z1,z1:qh.z1+.4,level:0}),g(.1,1.1,b-.2,h.panel,qh.x0+.05,.55,S),g(.1,1.1,b-.2,h.panel,qh.x1-.05,.55,S),g(y-.2,1.1,.1,h.panel,x,.55,qh.z0+.05),g(w-.1,1.1,.1,h.panel,qh.x0+(w-.1)/2,.55,qh.z1-.05),g(T-.1,1.1,.1,h.panel,qh.x1-(T-.1)/2,.55,qh.z1-.05);for(let e of[1.12,1.18])g(.06,.03,b-.2,h.brass,qh.x0+.08,e,S),g(.06,.03,b-.2,h.brass,qh.x1-.08,e,S),g(y-.2,.03,.06,h.brass,x,e,qh.z0+.08);g(y+.2,.16,b+.2,h.ceiling,x,C+.08,S);for(let e=-4;e<=4;e++)g(y-.4,.03,.05,h.brassDark,x,C-.02,S+e*1.7);for(let e=-5;e<=5;e++)g(.05,.03,b-.4,h.brassDark,x+e*1.6,C-.02,S);let E=new $r({map:Xh()}),D=h.brassDark,O=qh.z0+.12;v(6.4,2.7,E,55.9,2.5,O+.01,0),g(6.7,.1,.1,D,55.9,3.9,O+.05),g(6.7,.1,.1,D,55.9,1.13,O+.05);for(let e of[52.6,55.9,59.2])g(.1,2.8,.1,D,e,2.5,O+.05);for(let e of[52.5,59.3]){let t=g(1,3.5,.16,h.velvet,e,2.2,O+.22);t.rotation.z=.03}g(7.4,.16,.2,h.velvet,55.9,4.02,O+.2);let k=qh.x1-.12;v(5.2,2.6,E,k-.01,2.6,-4.6,-Math.PI/2),g(.1,.1,5.5,D,k-.05,3.92,-4.6),g(.1,.1,5.5,D,k-.05,1.28,-4.6);for(let e of[-7.2,-4.6,-2])g(.1,2.7,.1,D,k-.05,2.6,e);let A=qh.z0+.12;g(2.6,1.4,.12,new Y({color:658189,roughness:.9}),67,2.1,A),g(2.6,.1,.5,h.stone,67,1.42,A+.3),g(2.8,.12,.16,D,67,2.86,A+.06),g(.12,1.6,.16,D,65.66,2.1,A+.06),g(.12,1.6,.16,D,68.34,2.1,A+.06);let j=new ps(0xffb271,2.4,4.4,2);j.position.set(67,2.5,A+.5),t.add(j);let M=Tf(0xffb271,2,.3);M.position.set(67,2.15,A+.42),t.add(M);let N=xf(`PASS`,{w:.7,h:.2,color:`#f0d6a2`,bg:`#141a18`});N.position.set(67,2.98,A+.14),t.add(N);let P=new Mr({map:Tf(0xfff3e0,1,.5).material.map,transparent:!0,depthWrite:!1,blending:2});for(let e=0;e<7;e++){let e=new Kr(P.clone());e.scale.set(.5,.5,1),e.position.set(66.1+Math.random()*1.8,1.6+Math.random()*.5,A+.55),e.userData={y0:e.position.y,speed:.14+Math.random()*.12,phase:Math.random()},t.add(e),o.push(e)}let F=qh.x1-1.15;g(.9,1.06,4.4,h.wood,F,.53,0),g(1.05,.08,4.55,h.stone,F,1.1,0),g(.06,.1,4.4,h.brass,F-.46,.98,0),g(.88,.1,4.4,h.brassDark,F,.06,0),g(.66,.5,1.9,h.glass,F-.1,1.42,-.9),g(.7,.05,1.96,h.brass,F-.1,1.68,-.9);let ee=[0xf4d9c0,7027234,0xe8d18f];for(let e=0;e<3;e++)_(.14,.14,.11,new Y({color:ee[e],roughness:.7}),F-.1,1.24,-1.5+e*.6,18);g(.34,.5,.42,new Y({color:1908514,roughness:.35,metalness:.7}),F+.12,1.39,.9),_(.06,.06,.1,new Eo({color:2764081,roughness:.2,metalness:.8}),F+.12,1.16,.9,12),g(.5,.05,2.6,h.wood,qh.x1-.35,2.05,.4);for(let e=0;e<9;e++)_(.032,.026,.13,h.glass,qh.x1-.35,2.15,-.75+e*.28,10);let I=new ps(0xffcf9a,2.2,4.6,2);I.position.set(F-.5,2.4,.2),t.add(I);for(let e of[-.7,.7])_(.22,.24,.06,h.velvet,F-1.05,.74,e,18),_(.03,.03,.7,h.brass,F-1.05,.37,e,10),_(.2,.2,.03,h.brass,F-1.05,.02,e,16);n.push({x0:F-.5,x1:qh.x1,z0:-2.3,z1:2.3,level:0});let te=[[55.2,-5.5,2],[58.2,-5.5,2],[61.2,-5.5,2],[64.2,-5.5,2],[55.2,0,4],[58.2,0,4],[61.2,0,4],[64.2,0,4]],L=(e,n,r)=>{let i=new G;i.position.set(e,0,n),i.rotation.y=r;let a=new K(new q(.42,.08,.4),h.velvet);a.position.y=.46,i.add(a);let o=new K(new q(.4,.5,.06),h.velvet);o.position.set(0,.72,-.18),o.rotation.x=-.08,i.add(o);for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let n=new K(new J(.018,.015,.44,8),h.wood);n.position.set(e*.17,.22,t*.16),i.add(n)}return t.add(i),i},ne=0;for(let[e,n,o]of te){ne+=1;let c=`resto-${ne}`,l=o===2?.82:1.06;_(.09,.12,.68,h.wood,e,.34,n,16),_(.32,.32,.04,h.brassDark,e,.02,n,20),g(l,.07,l,h.cloth,e,.72,n),g(l+.02,.26,l+.02,h.cloth,e,.58,n);for(let t of[-1,1])_(.13,.13,.012,h.paper,e+t*l*.24,.766,n,22),_(.035,.026,.12,h.glass,e+t*l*.3,.83,n-l*.26,12),g(.012,.006,.15,h.brass,e+t*l*.36,.77,n+.04),g(.012,.006,.15,h.brass,e+t*l*.4,.77,n+.04);if(o===4)for(let t of[-1,1])_(.13,.13,.012,h.paper,e,.766,n+t*l*.24,22);_(.012,.02,.1,h.brass,e,.8,n,10),_(.018,.018,.16,h.wax,e,.92,n,10);let u=new K(new po(.018,8,8),h.flame);u.position.set(e,1.02,n),t.add(u),u.userData.animated=!0,a.push({mesh:u,y:1.02,phase:Math.random()*6.28});let d=Tf(0xffb876,.42,.4);d.position.set(e,1.02,n),t.add(d),s.push(d);let f=g(.12,.005,.18,h.paper,e+.1,.768,n+.22);f.rotation.y=.3;let p=g(.12,.005,.18,h.paper,e-.12,.768,n-.2);p.rotation.y=-.5,L(e-.72,n,0),L(e+.72,n,Math.PI),o===4&&(L(e,n-.78,Math.PI/2),L(e,n+.78,-Math.PI/2)),i.push({id:c,seats:o,pos:[e,n]}),r.push({id:c,label:o===2?`Tisch für zwei`:`Tisch für vier`,pos:[e,n+.95],radius:1.15,kind:`table`})}let R=(e,r)=>{_(.26,.22,.42,h.stone,e,.21,r,18),_(.04,.04,.5,h.stem,e,.6,r,8);for(let n=0;n<9;n++){let i=n/9*Math.PI*2,a=new K(new po(.28+Math.random()*.1,8,6),h.plant);a.position.set(e+Math.cos(i)*.28,1.05+Math.random()*.55,r+Math.sin(i)*.28),a.scale.set(1,.55,1),t.add(a)}n.push({x0:e-.3,x1:e+.3,z0:r-.3,z1:r+.3,level:0})};R(53.1,7),R(52.9,-6.8),_(.04,.06,1.7,h.brass,61.1,.85,7.2,10),_(.3,.3,.03,h.brass,61.1,1.72,7.2,16);for(let e=0;e<4;e++){let t=e/4*Math.PI*2;_(.012,.012,.16,h.brass,61.1+Math.cos(t)*.22,1.62,7.2+Math.sin(t)*.22,6)}let z=xf(`RESTAURANT · LE CERCLE`,{w:2.6,h:.4,size:74});z.position.set(Jh.x,3.28,qh.z1-.02),z.rotation.y=Math.PI,t.add(z);let re=new Y({map:Zh(),roughness:.9,metalness:0});g(1.32,1.76,.06,h.wood,qh.x0+.14,2,2),v(1.16,1.6,re,qh.x0+.19,2,2,Math.PI/2);let B=new ps(0xffe0b0,.9,2.6,2);B.position.set(qh.x0+.8,2.9,2),t.add(B);for(let e of[56,61,66]){_(.012,.012,1,h.brass,e,qh.h-.55,0,8);let n=new K(new mo(.34,.02,8,30),h.brass);n.rotation.x=Math.PI/2,n.position.set(e,3.1,0),t.add(n);for(let n=0;n<6;n++){let r=n/6*Math.PI*2,i=e+Math.cos(r)*.34,a=0+Math.sin(r)*.34;_(.012,.012,.16,h.brass,i,3.18,a,6);let o=wf(.032,0xffe6c0);o.position.set(i,3.28,a),t.add(o)}let r=Tf(0xffcf9a,1.9,.3);r.position.set(e,3.2,0),t.add(r),s.push(r);let i=new ps(0xffc78a,3,8.5,2);i.position.set(e,3.15,0),t.add(i)}for(let[e,n,r]of[[qh.x0+.16,-3.4,Math.PI/2],[qh.x0+.16,5.2,Math.PI/2],[qh.x1-.16,5.2,-Math.PI/2]]){_(.05,.05,.16,h.brass,e,2.5,n,10);let i=wf(.035,0xffdcae);i.position.set(e+Math.cos(r)*.1,2.62,n),t.add(i);let a=Tf(0xffc98a,.8,.3);a.position.set(e+Math.cos(r)*.12,2.62,n),t.add(a)}g(Jh.w,2.9,.1,h.glass,Jh.x,1.45,qh.z1-.02),g(.08,2.9,.14,h.brassDark,Jh.x-Jh.w/2+.04,1.45,qh.z1-.02),g(.08,2.9,.14,h.brassDark,Jh.x+Jh.w/2-.04,1.45,qh.z1-.02),_(.02,.02,.24,h.brass,Jh.x-.12,1.05,qh.z1-.1,8),r.push({id:`resto-bar`,label:`Service · Theke`,pos:[F-1.55,.2],radius:1.45,kind:`bar`}),r.push({id:`resto-pass`,label:`Küche · Pass`,pos:[67,A+1.2],radius:1.4,kind:`pass`}),r.push({id:`resto-exit`,label:`Zurück ins Casino`,pos:[Jh.x,Yh.z1-.35],radius:1.3,kind:`exit`});let V=Kh(t),ie=0;function ae(e,t){ie+=e;for(let e of a){let t=.85+Math.sin(ie*9+e.phase)*.1+Math.sin(ie*21+e.phase*2)*.05;e.mesh.scale.set(.9+t*.2,t,.9+t*.2),e.mesh.position.y=e.y+Math.sin(ie*6+e.phase)*.006}for(let e of s)e.material.opacity=.26+Math.sin(ie*5+e.position.x)*.05;for(let t of o){t.position.y+=e*t.userData.speed,t.position.x+=Math.sin(ie*1.6+t.userData.phase*6)*e*.05;let n=t.position.y-t.userData.y0;t.material.opacity=Math.max(0,.32*(1-n/.9));let r=.35+n*.7;t.scale.set(r,r,1),n>.9&&(t.position.y=t.userData.y0,t.position.x=66.1+Math.random()*1.8)}}return{group:t,colliders:n,spots:r,tables:i,bar:[F-1.4,0],door:[Jh.x,Yh.z1-.15],room:{...qh,doorX:Jh.x},merged:V,update:ae}}var $h={x0:52,x1:70,z0:18,z1:23,h:3.1},eg={x0:58,x1:62,z0:23,z1:32,h:3.1},tg={x0:52,x1:58,z0:26,z1:31,h:3},ng={x0:62,x1:68,z0:26,z1:31,h:3},rg={x0:52,x1:70,z0:32,z1:36,h:3},ig=.18,ag=1.1,og=2.3;function sg(){let e=md(512,256),t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`#050a16`),n.addColorStop(.5,`#0b1730`),n.addColorStop(.92,`#22304a`),t.fillStyle=n,t.fillRect(0,0,512,256);for(let e=0;e<180;e++)t.fillStyle=`rgba(255,246,224,${.12+Math.random()*.55})`,t.fillRect(Math.random()*512,Math.random()*256*.55,1,1);let r=t.createRadialGradient(402,54,3,402,54,48);r.addColorStop(0,`rgba(255,240,214,0.85)`),r.addColorStop(1,`rgba(255,240,214,0)`),t.fillStyle=r,t.beginPath(),t.arc(402,54,48,0,Math.PI*2),t.fill(),t.fillStyle=`#f7edd4`,t.beginPath(),t.arc(402,54,12,0,Math.PI*2),t.fill(),[{base:184.32,lo:26,hi:74,col:`#0e1a2c`,win:`rgba(255,206,138,0.35)`,w:[18,44]},{base:209.92,lo:40,hi:118,col:`#0a1220`,win:`rgba(255,214,150,0.55)`,w:[26,62]},{base:240.64,lo:60,hi:168,col:`#060c16`,win:`rgba(255,226,170,0.8)`,w:[34,78]}].forEach((e,n)=>{let r=-30;for(;r<542;){let i=e.w[0]+Math.random()*(e.w[1]-e.w[0]),a=e.lo+Math.random()*(e.hi-e.lo),o=e.base-a;t.fillStyle=e.col,t.fillRect(r,o,i,a+8),Math.random()>.72&&(t.beginPath(),t.moveTo(r+i*.5,o-14),t.lineTo(r+i*.5-4,o),t.lineTo(r+i*.5+4,o),t.closePath(),t.fill());let s=Math.max(2,Math.floor(i/9)),c=Math.max(2,Math.floor(a/11));for(let n=0;n<s;n++)for(let i=0;i<c;i++)Math.random()>.42||(t.fillStyle=e.win,t.fillRect(r+4+n*9,o+5+i*11,3.5,5));n===2&&Math.random()>.5&&(t.fillStyle=`rgba(255,190,120,0.16)`,t.fillRect(r,o,i,2)),r+=i+6+Math.random()*14}});let i=t.createLinearGradient(0,153.6,0,256);return i.addColorStop(0,`rgba(255,150,80,0)`),i.addColorStop(1,`rgba(255,150,80,0.18)`),t.fillStyle=i,t.fillRect(0,153.6,512,102.4),hd(e,{aniso:4})}function cg(){let e=md(256,144),t=e.getContext(`2d`),n=t.createLinearGradient(0,0,256,144);n.addColorStop(0,`#0a2a4a`),n.addColorStop(.55,`#12406b`),n.addColorStop(1,`#08101c`),t.fillStyle=n,t.fillRect(0,0,256,144),t.fillStyle=`rgba(150,210,255,0.22)`;for(let e=0;e<26;e++)t.fillRect(Math.random()*256,Math.random()*144,20+Math.random()*60,2+Math.random()*6);return t.fillStyle=`rgba(255,220,150,0.35)`,t.beginPath(),t.arc(179.2,64.8,26,0,Math.PI*2),t.fill(),hd(e,{aniso:4})}function lg(e){let t=new G;t.name=`hotel`,e.add(t);let n=[],r=[],i=[],a=[],o=Id([2,1],!0),s=new Y({map:o.map,normalMap:o.normal,roughnessMap:o.rough,roughness:.32,metalness:.05,envMapIntensity:.5}),c=Ld([2,2]),l=new Y({map:c.map,normalMap:c.normal,roughnessMap:c.rough,roughness:.22,metalness:.06,envMapIntensity:.7}),u=zd([3,2]),d=new Y({map:u.map,normalMap:u.normal,roughnessMap:u.rough,color:0x9d8f7c,roughness:.86,metalness:.02}),f=Fd([3,3]),p=new Y({map:f.map,normalMap:f.normal,roughnessMap:f.rough,color:7297618,roughness:.98,metalness:0}),m=new Y({map:f.map,normalMap:f.normal,roughnessMap:f.rough,color:5973552,roughness:.98,metalness:0}),h=new Y({map:Hd([2,2]).map,color:0xbdb4a5,roughness:.95,metalness:0}),g=Bd([2,2],`#4d1220`),_=new Y({map:g.map,normalMap:g.normal,roughnessMap:g.rough,color:5903392,roughness:.9,metalness:.02}),v=Ud([2,2],`#1c2333`),y=new Y({map:v.map,normalMap:v.normal,roughnessMap:v.rough,roughness:.92,metalness:.02}),b=new Y({color:0xe8e2d6,roughness:.86,metalness:0}),x=new Eo({color:0xa8c8dd,transparent:!0,opacity:.2,roughness:.06,metalness:0,side:2}),S=sg(),C=new Y({map:S,emissive:0xffffff,emissiveMap:S,emissiveIntensity:.7,roughness:.9,metalness:0}),w=cg(),T=new Y({map:w,emissive:0xffffff,emissiveMap:w,emissiveIntensity:1,roughness:.35,metalness:.1}),E=(e,n,r,i,a,o,s,c={})=>{let l=new K(new q(e,n,r),i);return l.position.set(a,o,s),l.receiveShadow=c.receive!==!1,c.cast&&(l.castShadow=!0),t.add(l),l},D=(e,n,r,i,a,o,s,c=18)=>{let l=new K(new J(e,n,r,c),i);return l.position.set(a,o,s),t.add(l),l},O=(e,n,r,i,a,o,s=0,c=0)=>{let l=new K(new uo(e,n),r);return l.position.set(i,a,o),l.rotation.set(c,s,0),t.add(l),l},k=(e,t,r,i,a)=>{let o=a?[[e,a[0]],[a[1],t]]:[[e,t]];for(let[e,t]of o)t-e<.02||(E(t-e,i,ig,d,(e+t)/2,i/2,r,{cast:!0}),n.push({x0:e,x1:t,z0:r-ig/2,z1:r+ig/2,level:0}));a&&E(a[1]-a[0],Math.max(.02,i-og),ig,d,(a[0]+a[1])/2,(i+og)/2,r,{cast:!0})},A=(e,t,r,i,a)=>{let o=a?[[e,a[0]],[a[1],t]]:[[e,t]];for(let[e,t]of o)t-e<.02||(E(ig,i,t-e,d,r,i/2,(e+t)/2,{cast:!0}),n.push({x0:r-ig/2,x1:r+ig/2,z0:e,z1:t,level:0}));a&&E(ig,Math.max(.02,i-og),a[1]-a[0],d,r,(i+og)/2,(a[0]+a[1])/2,{cast:!0})},j=(e,t,n,r,i)=>{let a=E(t-e,.05,r-n,i,(e+t)/2,-.025,(n+r)/2);return a.receiveShadow=!0,a},M=(e,t,n,r,i)=>{E(t-e,.06,r-n,h,(e+t)/2,i+.03,(n+r)/2),E(t-e,.05,.1,Z,(e+t)/2,i-.02,r-.06,{receive:!1})},N=(e,n,r,a,o=0xffd9a8,s=7)=>{let c=new ps(o,a,s,2);return c.position.set(e,n,r),c.userData.base=a,c.userData.ph=Math.random()*Math.PI*2,t.add(c),i.push(c),c};j($h.x0,$h.x1,$h.z0,$h.z1,l),M($h.x0,$h.x1,$h.z0,$h.z1,$h.h),k($h.x0,$h.x1,$h.z0,$h.h,[58.6,61.4]),k($h.x0,$h.x1,$h.z1,$h.h,[eg.x0+.2,eg.x1-.2]),A($h.z0,$h.z1,$h.x0,$h.h),A($h.z0,$h.z1,$h.x1,$h.h);for(let e of[58.35,61.65])E(.07,2.3,1.1,x,e,1.15,$h.z0+.75,{receive:!1}),E(.09,2.35,.09,Z,e,1.17,$h.z0+1.3,{receive:!1}),n.push({x0:e-.05,x1:e+.05,z0:$h.z0+.2,z1:$h.z0+1.3,level:0});E(3.2,.16,.2,Z,60,2.38,$h.z0+.02,{receive:!1});let P=xf(`ZUM CASINO`,{w:1.9,h:.26,size:96});P.position.set(60,2.66,$h.z0+.12),t.add(P);let F={x0:56.8,x1:60.4,z:21.2};E(3.6,1.02,.26,s,58.6,.51,F.z,{cast:!0}),E(3.8,.08,.42,l,58.6,1.06,F.z,{cast:!0}),E(3.8,.05,.34,Z,58.6,.14,F.z+.02,{receive:!1});for(let e of[-1.7,-.85,0,.85,1.7])E(.06,.92,.28,Z,58.6+e,.5,F.z+.02,{receive:!1});n.push({x0:56.6,x1:60.6,z0:F.z-.22,z1:F.z+.24,level:0});let ee=$h.z1-.14;E(3.4,1.5,.16,s,54.4,1.95,ee,{cast:!0});for(let e=0;e<2;e++)for(let n=0;n<4;n++){let r=53.1+n*.86,i=2.4-e*.72;E(.7,.6,.04,new Y({color:1183243,roughness:.9}),r,i,ee-.1),E(.74,.03,.12,Z,r,i+.32,ee-.14,{receive:!1});let a=xf(String(101+e*4+n),{w:.16,h:.08,size:150,bg:`#0b0f14`});a.position.set(r,i+.36,ee-.21),t.add(a)}let I=xf(`RÉCEPTION`,{w:2.2,h:.34,size:104});I.position.set(54.4,2.96,ee-.12),t.add(I),D(.03,.05,1.5,Z,60.9,.75,22.35,10);let te=new K(new J(.24,.3,.28,20,1,!0),new Y({color:0xf0dcb4,emissive:0xffcf94,emissiveIntensity:1.1,roughness:.7,side:2}));te.position.set(60.9,1.62,22.35),t.add(te),a.push(te.material);let L=(e,r,i)=>{let a=new G;a.position.set(e,0,r),a.rotation.y=i;let o=new K(new q(.86,.36,.82),y);o.position.y=.44,a.add(o);let s=new K(new q(.86,.62,.18),y);s.position.set(0,.7,-.32),a.add(s);for(let e of[-.36,.36]){let t=new K(new q(.14,.2,.78),y);t.position.set(e,.62,0),a.add(t)}return t.add(a),n.push({x0:e-.5,x1:e+.5,z0:r-.5,z1:r+.5,level:0}),a};L(53.6,19.9,.4),L(55.6,19.9,-.4),D(.34,.3,.42,l,54.6,.21,20.9,22),D(.035,.05,.3,Z,54.6,.6,20.9,10);let ne=wf(.075,0xffdcae);ne.position.set(54.6,.82,20.9),t.add(ne),a.push(ne.material);let R=new K(new uo(4.4,3),m);R.rotation.x=-Math.PI/2,R.position.set(54.8,.012,20.2),t.add(R);let z=D(.3,.24,.46,s,68.6,.23,18.7,18);z.castShadow=!0;for(let e=0;e<7;e++){let n=new K(new po(.26,8,6),new Y({color:3101240,roughness:.9}));n.position.set(68.6+Math.cos(e)*.2,.7+e%3*.22,18.7+Math.sin(e)*.2),n.scale.set(1,1.5,1),t.add(n)}let re=O(1.5,1,C,69.88,1.85,20.6,-Math.PI/2);re.material=new Y({map:S,color:9075304,roughness:.85}),E(1.62,1.12,.06,Z,69.92,1.85,20.6,{receive:!1}),N(60,2.86,20.4,26,0xffd8a4,9),N(54.4,2.2,22.2,12,0xffc98a,6),j(eg.x0,eg.x1,eg.z0,eg.z1,p),M(eg.x0,eg.x1,eg.z0,eg.z1,eg.h);let B=new K(new uo(1.9,eg.z1-eg.z0-.6),m);B.rotation.x=-Math.PI/2,B.position.set(60,.014,(eg.z0+eg.z1)/2),t.add(B),E(2.06,.01,eg.z1-eg.z0-.6,Z,60,.006,(eg.z0+eg.z1)/2,{receive:!1});let V=[28.1,29.2];A(eg.z0,eg.z1,eg.x0,eg.h,V),A(eg.z0,eg.z1,eg.x1,eg.h,V);for(let e of[24.6,27.1,30])for(let n of[eg.x0+.1,eg.x1-.1]){let r=new K(new Ui(.13,.22,12,1,!0),new Y({color:0xf2ddb6,emissive:0xffcf94,emissiveIntensity:1.3,roughness:.7,side:2}));r.position.set(n,2.15,e),r.rotation.x=Math.PI,t.add(r),a.push(r.material)}N(60,2.9,25.4,9,0xffd8a8,6),N(60,2.9,30.4,9,0xffd8a8,6);let ie=(e,n,r,i)=>{let a=new G;a.position.set(e,0,n),a.rotation.y=r;let o=ag/2,c=new K(new q(ag,2.18,.07),s);c.position.set(o,1.09,0),a.add(c);for(let e of[.72,1.52]){let t=new K(new q(.8400000000000001,.56,.02),s);t.position.set(o,e,.045),a.add(t);let n=new K(new q(.9000000000000001,.62,.012),Z);n.position.set(o,e,.038),a.add(n)}let l=new K(new po(.045,12,10),Z);l.position.set(.9600000000000001,1.04,.07),a.add(l);let u=xf(i,{w:.3,h:.14,size:170,bg:`#0b0f14`});return u.position.set(o,2.05,.05),a.add(u),t.add(a),a};for(let e of[eg.x0,eg.x1])E(.1,2.32,.1,Z,e,1.16,V[0]-.05,{receive:!1}),E(.1,2.32,.1,Z,e,1.16,V[1]+.05,{receive:!1}),E(.1,.12,1.4,Z,e,2.3,(V[0]+V[1])/2,{receive:!1});ie(eg.x0-.02,V[0]+.02,Math.PI,`101`),ie(eg.x1+.02,V[0]+.02,0,`102`),j(tg.x0,tg.x1,tg.z0,tg.z1,p),M(tg.x0,tg.x1,tg.z0,tg.z1,tg.h),k(tg.x0,tg.x1,tg.z0,tg.h),k(tg.x0,tg.x1,tg.z1,tg.h),A(tg.z0,tg.z1,tg.x0,tg.h),O(2.2,1.4,C,tg.x0+.13,1.5,29.4,Math.PI/2),E(2.4,.12,.16,Z,tg.x0+.16,2.24,29.4,{receive:!1}),E(2.4,.16,.28,l,tg.x0+.2,.78,29.4,{receive:!1}),E(.16,1.4,.08,Z,tg.x0+.16,1.5,29.4,{receive:!1});let ae=(e,t,r,i,a=b,o=1)=>{E(r+.16,.34,i+.14,s,e,.17,t,{cast:!0}),E(r,.24,i,b,e,.46,t,{cast:!0}),E(r-.1,.12,i*.42,a,e,.62,t+i*.26,{receive:!1}),E(r*.42,.14,.42,b,e-r*.22,.64,t-i*.32,{receive:!1}),E(r*.42,.14,.42,b,e+r*.22,.64,t-i*.32,{receive:!1}),E(r+.2,1,.12,a,e,.62,t+(i/2+.06)*o,{cast:!0}),n.push({x0:e-r/2-.1,x1:e+r/2+.1,z0:t-i/2-.1,z1:t+i/2+.12,level:0})};ae(55.2,29.4,1.8,2.1,_);for(let e of[53.9,56.5]){E(.52,.5,.42,s,e,.25,30.3,{cast:!0}),E(.56,.04,.46,l,e,.52,30.3,{receive:!1}),D(.02,.03,.3,Z,e,.68,30.3,8);let n=new K(new J(.13,.17,.18,16,1,!0),new Y({color:0xf3e2c2,emissive:0xffcf94,emissiveIntensity:1.6,roughness:.7,side:2}));n.position.set(e,.9,30.3),t.add(n),a.push(n.material)}N(55.2,1.35,30,7,0xffcf99,5),E(1.2,2.1,.6,s,57.1,1.05,30.5,{cast:!0}),E(1.26,.06,.64,Z,57.1,2.12,30.5,{receive:!1});for(let e of[-.2,.2]){let n=new K(new J(.012,.012,.34,8),Z);n.position.set(57.1+e,1.2,30.82),t.add(n)}n.push({x0:56.45,x1:57.75,z0:30.14,z1:30.86,level:0}),E(1.3,.06,.6,s,56.9,.76,26.6,{cast:!0});for(let[e,t]of[[-.55,-.24],[.55,-.24],[-.55,.24],[.55,.24]])E(.06,.74,.06,Z,56.9+e,.37,26.6+t,{receive:!1});O(.96,.56,T,56.9,1.5,tg.z0+.14,0),E(1.02,.62,.05,new Y({color:658448,roughness:.5,metalness:.4}),56.9,1.5,tg.z0+.1,{receive:!1}),O(1.8,2.2,new Y({color:7297618,roughness:.95,side:2,transparent:!0,opacity:.95}),53.1,1.1,27.1,0),D(.12,.12,.05,Z,52.6,2.15,26.6,12),E(.06,.06,1.6,Z,52.35,2.3,27,{receive:!1}),n.push({x0:52.1,x1:54.1,z0:26.9,z1:27.35,level:0}),j(ng.x0,ng.x1,ng.z0,ng.z1,p),M(ng.x0,ng.x1,ng.z0,ng.z1,ng.h),k(ng.x0,ng.x1,ng.z0,ng.h),k(ng.x0,ng.x1,ng.z1,ng.h),A(ng.z0,ng.z1,ng.x1,ng.h),O(2.4,1.5,C,ng.x1-.13,1.55,29.4,-Math.PI/2),E(2.6,.12,.16,Z,ng.x1-.16,2.34,29.4,{receive:!1}),E(2.6,.1,.3,l,ng.x1-.2,.78,29.4,{receive:!1}),ae(64.6,29.4,2,2.2,_);for(let e of[63.4,65.8]){E(.54,.5,.44,s,e,.25,30.4,{cast:!0}),E(.58,.04,.48,l,e,.52,30.4,{receive:!1});let n=new K(new J(.13,.17,.18,16,1,!0),new Y({color:0xf3e2c2,emissive:0xffcf94,emissiveIntensity:1.7,roughness:.7,side:2}));n.position.set(e,.86,30.4),t.add(n),a.push(n.material)}N(64.6,1.35,30,8,0xffcf99,5),L(66.9,27,-2.2),D(.28,.24,.4,l,66.2,.2,27.9,20);let oe=E(1,.92,.5,s,62.7,.46,26.7,{cast:!0});E(1.06,.05,.54,l,62.7,.94,26.7,{receive:!1});for(let e=0;e<3;e++)D(.035,.045,.22,new Eo({color:1915434,roughness:.15,clearcoat:.8}),62.45+e*.24,1.07,26.7,10);n.push({x0:62.15,x1:63.25,z0:26.4,z1:27,level:0}),oe.receiveShadow=!0,E(.06,2.2,1.2,x,62.35,1.1,30.6,{receive:!1}),E(.06,2.2,.06,Z,62.35,1.1,31.2,{receive:!1}),D(.16,.16,.04,Z,62.75,2.25,30.6,16),n.push({x0:62.1,x1:62.5,z0:30,z1:31.2,level:0}),j(rg.x0,rg.x1,rg.z0,rg.z1,p),M(rg.x0,rg.x1,rg.z0,rg.z1,rg.h),k(rg.x0,rg.x1,rg.z1,rg.h),A(rg.z0,rg.z1,rg.x0,rg.h),A(rg.z0,rg.z1,rg.x1,rg.h),k(rg.x0,eg.x0,rg.z0,rg.h),k(eg.x1,rg.x1,rg.z0,rg.h),k(eg.x0,eg.x1,rg.z0,rg.h,[59.4,60.6]),O(15.6,1.6,C,61,1.6,rg.z1-.14,Math.PI),E(15.8,.14,.18,Z,61,2.44,rg.z1-.16,{receive:!1}),E(15.8,.18,.34,l,61,.8,rg.z1-.18,{receive:!1});for(let e of[55,58,61,64,67])E(.08,1.6,.1,Z,e,1.6,rg.z1-.16,{receive:!1});E(2.1,.34,1.7,s,54,.17,34.4,{cast:!0}),E(2,.24,1.6,b,54,.46,34.4,{cast:!0}),E(.8,.14,1.5,_,54,.6,34.4,{receive:!1}),E(.14,1.1,1.9,_,52.95,.66,34.4,{cast:!0}),n.push({x0:52.9,x1:55.1,z0:33.5,z1:35.3,level:0}),E(2,.42,.9,_,58,.21,35.2,{cast:!0}),E(2,.6,.2,_,58,.5,35.6,{cast:!0});for(let e of[-.9,.9])E(.18,.34,.9,_,58+e,.6,35.2,{receive:!1});n.push({x0:56.9,x1:59.1,z0:34.7,z1:35.8,level:0}),D(.55,.55,.05,l,63.2,.75,34.5,28),D(.08,.1,.72,Z,63.2,.38,34.5,12),D(.34,.34,.04,Z,63.2,.02,34.5,20);for(let[e,t]of[[62.4,34],[64,35]]){E(.42,.06,.42,_,e,.46,t,{receive:!1}),E(.42,.5,.1,_,e+(e<63.2?-.16:.16),.72,t+(t<34.5?-.16:.16),{receive:!1});for(let[n,r]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])E(.05,.46,.05,Z,e+n,.23,t+r,{receive:!1})}n.push({x0:62.55,x1:63.85,z0:33.85,z1:35.15,level:0}),D(.92,.86,.56,l,67.4,.28,34.3,28);let se=new Eo({color:3047309,emissive:1924971,emissiveIntensity:.25,roughness:.1,metalness:.25,transparent:!0,opacity:.9}),ce=new K(new Hi(.84,32),se);ce.rotation.x=-Math.PI/2,ce.position.set(67.4,.5,34.3),t.add(ce);for(let e=0;e<3;e++){let n=new K(new fo(.12+e*.2,.14+e*.2,24),new $r({color:0xa9e6f2,transparent:!0,opacity:.16,side:2}));n.rotation.x=-Math.PI/2,n.position.set(67.4,.512,34.3),t.add(n)}n.push({x0:66.4,x1:68.4,z0:33.3,z1:35.3,level:0}),D(.02,.02,.6,Z,61.2,2.72,34.4,6);let le=new K(new mo(.42,.03,8,28),Z);le.rotation.x=Math.PI/2,le.position.set(61.2,2.4,34.4),t.add(le);for(let e=0;e<8;e++){let n=e/8*Math.PI*2,r=wf(.045,0xffe2b4);r.position.set(61.2+Math.cos(n)*.42,2.46,34.4+Math.sin(n)*.42),t.add(r)}N(61.2,2.3,34.4,16,0xffd7a4,7),N(67.4,1,34.3,8,9427172,4.5),E(.1,2.34,.1,Z,59.4,1.17,rg.z0,{receive:!1}),E(.1,2.34,.1,Z,60.6,1.17,rg.z0,{receive:!1}),E(1.4,.12,.1,Z,60,2.34,rg.z0,{receive:!1});let ue=xf(`103 · SUITE`,{w:.8,h:.16,size:150,bg:`#0b0f14`});ue.position.set(60,2.55,rg.z0-.06),t.add(ue),r.push({id:`reception`,label:`Rezeption`,pos:[60,20.6],radius:2.2,kind:`reception`},{id:`room-101`,label:`Zimmer 101 · Standard`,pos:[59.1,28.6],radius:1.5,kind:`room`},{id:`room-102`,label:`Zimmer 102 · Deluxe`,pos:[60.9,28.6],radius:1.5,kind:`room`},{id:`room-103`,label:`Suite 103`,pos:[60,31.5],radius:1.7,kind:`room`},{id:`exit`,label:`Zum Casino`,pos:[60,18.5],radius:1.8,kind:`exit`});let de=[{id:`101`,name:`Standard`,price:120,bed:[55.2,29.4],window:[tg.x0+.2,29.4]},{id:`102`,name:`Deluxe`,price:240,bed:[64.6,29.4],window:[ng.x1-.2,29.4]},{id:`103`,name:`Suite`,price:480,bed:[54,34.4],window:[61,rg.z1-.2]}],fe=0;function pe(e,t=0){fe+=e,T.emissiveIntensity=1.05+Math.sin(t*7.3)*.16+Math.sin(t*13.7)*.08;for(let e=0;e<a.length;e++){let n=a[e];n.emissiveIntensity=(n.userData.base??(n.userData.base=n.emissiveIntensity))*(.93+Math.sin(t*1.5+e*1.9)*.07)}for(let e of i)e.intensity=e.userData.base*(.95+Math.sin(t*1.1+e.userData.ph)*.05);ce.rotation.y+=e*.32,ce.position.y=.5+Math.sin(t*1.6)*.007,se.emissiveIntensity=.22+Math.sin(t*2.3)*.07}return{group:t,colliders:n,spots:r,rooms:de,door:[60,18.6],reception:[60,20.4],update:pe}}var ug=.3,dg=Ud([2,2],`#15171e`),fg=Wd([1,1],`#d7a883`),pg={suit:new Eo({map:dg.map,normalMap:dg.normal,roughnessMap:dg.rough,color:1777447,roughness:.74,metalness:.08,sheen:.18,sheenColor:new wn(2765632),sheenRoughness:.7}),lapel:new Eo({map:dg.map,normalMap:dg.normal,color:724242,roughness:.6,metalness:.16,sheen:.3,sheenColor:new wn(1778224)}),shirt:new Y({color:0xefe9dc,roughness:.82}),skin:new Eo({map:fg.map,normalMap:fg.normal,roughnessMap:fg.rough,roughness:.6,metalness:0,clearcoat:.14,clearcoatRoughness:.55,sheen:.25,sheenColor:new wn(0xffb894)}),hair:new Y({color:2365973,roughness:.88}),shoe:new Y({color:657932,roughness:.35,metalness:.25}),gold:new Y({color:0xc9a457,metalness:1,roughness:.28})};function mg(e,t,n){let r=new K(new Vi(t,e,4,8),n);return r.castShadow=!0,r}function hg({scene:e,camera:t,host:n,bounds:r={x:16.6,z:13.6}}){let i=new G;i.visible=!1,e.add(i);let a=new G;i.add(a);let o=new K(new Vi(.19,.42,6,12),pg.suit);o.position.y=1.16,o.castShadow=!0,a.add(o);let s=new K(new q(.2,.4,.03),pg.shirt);s.position.set(0,1.21,.17),a.add(s);for(let e of[-1,1]){let t=new K(new q(.1,.42,.04),pg.lapel);t.position.set(e*.12,1.22,.16),t.rotation.z=e*.12,a.add(t)}let c=new K(new q(.11,.035,.03),pg.lapel);c.position.set(0,1.42,.18),a.add(c);let l=new K(new po(.012,8,6),pg.gold);l.position.set(0,1.42,.2),a.add(l);let u=new G;u.position.y=1.62,a.add(u);let d=new K(new po(.115,18,16),pg.skin);d.scale.set(.94,1.06,.96),d.castShadow=!0,u.add(d);let f=new K(new po(.118,16,12,0,Math.PI*2,0,Math.PI*.58),pg.hair);f.position.y=.012,u.add(f);let p=new K(new Ui(.022,.05,8),pg.skin);p.rotation.x=Math.PI/2,p.position.set(0,-.005,.112),u.add(p);let m=new G;m.visible=!1,u.add(m);for(let e of[-1,1]){let t=new K(new mo(.028,.005,6,14),pg.lapel);t.position.set(e*.038,.022,.104),m.add(t);let n=new K(new Hi(.026,14),new Eo({color:658706,roughness:.05,metalness:.4,transparent:!0,opacity:.6}));n.position.set(e*.038,.022,.102),m.add(n)}let h=new K(new q(.02,.004,.004),pg.lapel);h.position.set(0,.024,.106),m.add(h);let g=new Y({color:1708560,roughness:.88,metalness:0}),_=new G;_.visible=!1,u.add(_);let v=new K(new q(.058,.013,.02),g);v.position.set(0,-.031,.103),_.add(v);for(let e of[-1,1]){let t=new K(new q(.016,.055,.03),g);t.position.set(e*.088,-.028,.058),t.rotation.y=e*.35,_.add(t)}let y=new K(new po(.072,14,10,0,Math.PI*2,Math.PI*.42,Math.PI*.5),g);y.position.set(0,-.052,.03),y.scale.set(1.05,1,1.12),_.add(y);for(let e of[-1,1]){let t=new K(new po(.012,8,6),pg.lapel);t.position.set(e*.038,.022,.1),u.add(t)}let b=new G,x=new G;b.position.set(-.235,1.38,0),x.position.set(.235,1.38,0);for(let[e,t]of[[b,-1],[x,1]]){let n=mg(.36,.062,pg.suit);n.position.y=-.2,e.add(n);let r=new K(new po(.05,10,8),pg.skin);r.position.y=-.41,e.add(r),e.rotation.z=t*.06,a.add(e)}let S=new K(new mo(.05,.008,6,18),pg.gold);S.rotation.x=Math.PI/2,S.position.set(0,-.36,0),S.visible=!1,b.add(S);let C=new G,w=new G;C.position.set(-.088,.92,0),w.position.set(.088,.92,0);for(let e of[C,w]){let t=mg(.7,.078,pg.suit);t.position.y=-.38,e.add(t);let n=new K(new q(.11,.06,.24),pg.shoe);n.position.set(0,-.79,.05),n.castShadow=!0,e.add(n),a.add(e)}let T=new G;T.position.set(0,-.46,.06),x.add(T);let E=null,D=!1,O={flute:()=>new J(.032,.016,.17,12,1,!0),wine:()=>new J(.045,.03,.12,12,1,!0),beer:()=>new J(.043,.038,.16,12),tumbler:()=>new J(.045,.04,.1,12),bottle:()=>new J(.035,.05,.24,12)};function k(e,t){E&&(T.remove(E),E.geometry.dispose(),E.material.dispose()),E=new K((O[e]||O.tumbler)(),new Eo({color:t,transparent:!0,opacity:.86,roughness:.08,metalness:.05,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.6,side:2})),E.position.y=.02,T.add(E),D=!0,x.rotation.x=-.55}function A(){E&&(T.remove(E),E.geometry.dispose(),E.material.dispose(),E=null),D=!1,x.rotation.x=0}let j=new Set,M=new W(0,0,11.2),N=Math.PI,P=.14,F=0,ee=0,I=!1,te=[],L={x:0,y:0},ne=new Map,R=`third`,z=0,re=0,B=!0,V=!1,ie=0,ae=null,oe=0,se=[],ce=[];function le(e,t){if(!I)return;let n=e.key.toLowerCase();[`w`,`a`,`s`,`d`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,`shift`].includes(n)&&(e.preventDefault(),t?j.add(n):j.delete(n))}window.addEventListener(`keydown`,e=>le(e,!0)),window.addEventListener(`keyup`,e=>le(e,!1));let ue=document.getElementById(`stick`),de=document.getElementById(`stick-knob`),fe=null,pe={x:0,y:0},me=3.5,he=N,ge=P,_e=null;function ve(e,t){he-=e*.0034,ge=Math.min(.85,Math.max(-.32,ge+t*.0026))}function ye(e,t){ve(e,t),N=he,P=ge}function be(e,t=0,n=0){ue&&(ue.classList.toggle(`hidden`,!e),ue.classList.toggle(`on`,e),e&&(ue.style.transform=`translate(${t}px, ${n}px) translate(-50%, -50%)`),de&&(de.style.transform=``))}function xe(e){I&&(e.pointerType===`touch`&&e.clientX<innerWidth*.5&&fe===null?(fe=e.pointerId,pe={x:e.clientX,y:e.clientY},ne.set(e.pointerId,{role:`move`}),be(!0,e.clientX,e.clientY)):ne.set(e.pointerId,{x:e.clientX,y:e.clientY,role:`look`}))}function Se(e){if(!I)return;if(e.pointerId===fe){let t=e.clientX-pe.x,n=e.clientY-pe.y,r=Math.hypot(t,n)||1,i=r>58?58/r:1,a=t*i,o=n*i;L.x=a/58,L.y=o/58,de&&(de.style.transform=`translate(${a}px, ${o}px)`);return}let t=ne.get(e.pointerId);if(!t||t.role!==`look`)return;let n=[...ne.entries()].filter(([,e])=>e.role===`look`);if(n.length>=2){let r=n.find(([t])=>t!==e.pointerId);if(r){let t=Math.hypot(e.clientX-r[1].x,e.clientY-r[1].y);_e!==null&&(me=Math.min(5.4,Math.max(2.3,me-(t-_e)*.012))),_e=t}t.x=e.clientX,t.y=e.clientY}else ve(e.clientX-t.x,e.clientY-t.y),t.x=e.clientX,t.y=e.clientY}function Ce(e){e.pointerId===fe&&(fe=null,L.x=0,L.y=0,be(!1)),ne.delete(e.pointerId),[...ne.values()].some(e=>e.role===`look`)||(_e=null)}n.addEventListener(`pointerdown`,xe),n.addEventListener(`pointermove`,Se),window.addEventListener(`pointerup`,Ce),window.addEventListener(`pointercancel`,Ce);function we(e,t){let n=0;for(let r of ce)if(e>r.x0&&e<r.x1&&t>r.z0&&t<r.z1){let e=Math.min(1,Math.max(0,(t-r.z0)/(r.z1-r.z0)));n=Math.max(n,r.y0+(r.y1-r.y0)*e)}for(let r of se)e>r.x0&&e<r.x1&&t>r.z0&&t<r.z1&&(n=Math.max(n,r.y));return n}function Te(e,t){for(let n of se)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1)return!0;for(let n of ce)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1)return!0;return!1}function Ee(e,t){let n=+(oe>2);if(n===1&&!Te(e,t))return!0;for(let r of te)if((r.level??0)===n&&e>r.x0-ug&&e<r.x1+ug&&t>r.z0-ug&&t<r.z1+ug)return!0;return!1}function De(e,n){if(!I)return;let s=Math.min(1,e*16);N+=(he-N)*s,P+=(ge-P)*s;let c=we(M.x,M.z);Math.abs(c-oe)>.002?oe+=(c-oe)*Math.min(1,e*12):oe=c,V||(z-=12*e,re=Math.max(0,re+z*e),B=re<=1e-4&&z<=0,B&&(z=0));let l=(j.has(`w`)||j.has(`arrowup`)?1:0)-(j.has(`s`)||j.has(`arrowdown`)?1:0),d=(j.has(`d`)||j.has(`arrowright`)?1:0)-(j.has(`a`)||j.has(`arrowleft`)?1:0)-L.x,f=l-L.y;V&&(Math.abs(d)>.05||Math.abs(f)>.05)&&stand();let p=Math.hypot(d,f);p>1&&(d/=p,f/=p);let m=j.has(`shift`)?1.75:1,h=Math.min(1,Math.hypot(d,f))*2.5*m;if(F+=(h-F)*Math.min(1,e*9),Math.abs(d)>.02||Math.abs(f)>.02){let t=Math.sin(N),n=Math.cos(N),i=Math.cos(N),a=-Math.sin(N),o=(t*f+i*d)*F*e,s=(n*f+a*d)*F*e,c=M.x+o;!Ee(c,M.z)&&Math.abs(c)<r.x&&(M.x=c);let l=M.z+s;!Ee(M.x,l)&&Math.abs(l)<r.z&&(M.z=l);let u=(Math.atan2(t*f+i*d,n*f+a*d)-N+Math.PI*3)%(Math.PI*2)-Math.PI;N+=u*Math.min(1,e*10),ee+=e*(4+F*2.4),ie+=F*e,ie>.9&&(ie=0,ae?.())}else ee+=e*1.2;i.position.set(M.x,oe+re-(V?.36:0),M.z),a.rotation.y=N;let g=Math.min(1,F/2.4),_=Math.sin(ee)*.5*g;C.rotation.x=_,w.rotation.x=-_,D?b.rotation.x=-.15+Math.sin(ee*.7)*.05:b.rotation.x=-_*.8,x.rotation.x=D?-.55:_*.8,a.position.y=Math.abs(Math.sin(ee))*.028*g,V&&(C.rotation.x=-1.35,w.rotation.x=-1.3,b.rotation.x=-.45,x.rotation.x=D?-.85:-.45,a.position.y=0),u.rotation.y=Math.sin(ee*.31)*.16*(1-g),o.scale.y=1+Math.sin(n*1.7)*.008;let v=1.62+re+oe-(V?.44:0);if(R===`first`){i.visible=!1,t.position.set(M.x,v,M.z);let e=Math.cos(P);t.lookAt(M.x+Math.sin(N)*e*2,v-Math.sin(P)*2,M.z+Math.cos(N)*e*2),Math.abs(t.fov-68)>.01&&(t.fov=68,t.updateProjectionMatrix())}else{i.visible=!0;let e=me,n=Math.cos(P)*e,a=M.x-Math.sin(N)*n,o=M.z-Math.cos(N)*n,s=(V?1.18:1.52)+Math.sin(P)*e+re+oe;t.position.set(Math.max(-r.x+.2,Math.min(r.x-.2,a)),Math.max(.5,s),Math.max(-r.z+.2,Math.min(r.z-.2,o))),t.lookAt(M.x+Math.sin(N)*1.8,(V?1:1.32)+re+oe,M.z+Math.cos(N)*1.8),Math.abs(t.fov-52)>.01&&(t.fov=52,t.updateProjectionMatrix())}}return{group:i,get pos(){return M},get yaw(){return N},get enabled(){return I},setColliders(e){te=e},setBounds(e={}){e.x&&(r.x=e.x),e.z&&(r.z=e.z)},setFloors({zones:e=[],ramps:t=[]}={}){se=e,ce=t},get floor(){return oe},teleport(e,t,n=0){M.x=e,M.z=t,oe=n,re=0,z=0,F=0},enable(e){e&&M.set(e[0],0,e[1]),I=!0,i.visible=!0,j.clear(),L={x:0,y:0},N=Math.atan2(-M.x,-M.z+.001),P=.14,he=N,ge=P,me=3.5,F=0},disable(){I=!1,i.visible=!1,j.clear(),ne.clear(),fe=null,be(!1),L={x:0,y:0}},lookBy:ye,giveGlass:k,clearGlass:A,update:De,get view(){return R},get sitting(){return V},setView(e){R=e===`first`?`first`:`third`,i&&(i.visible=R===`third`)},toggleView(){return this.setView(R===`third`?`first`:`third`),R},jump(){V||B&&(z=4.6,B=!1)},sit(e=!0){V=e,F=0,e&&(z=0)},stand(){V=!1},applyLook(e={}){let t=e.outfit||e.suit;t&&(pg.suit.color.set(t),pg.lapel.color.set(t).multiplyScalar(.55));let n=e.hairColor||e.hair;n&&pg.hair.color.set(n),e.skin&&pg.skin.color.set(e.skin);let r=e.accessory;r&&(m.visible=r===`brille`||r===`glasses`,S.visible=r===`uhr`||r===`watch`);let i=e.height??1,s=e.build??1,c=e.shoulders??1;a.scale.y=i,o.scale.set(c,1,s*.92);for(let e of[b,x])e.scale.set(s,1,s*.92);for(let e of[C,w])e.scale.set(s,1,s*.92);let l=e.headW??1,d=e.jaw??1;u.scale.set(l*(.86+.14*d),1,l),p.scale.setScalar(e.nose??1),f.scale.set(l,1,l),e.beard&&(_.visible=e.beard!==`keiner`,e.beard===`dreitagebart`?y.visible=!1:y.visible=!0,e.beardColor&&g.color.set(e.beardColor))},set onStep(e){ae=e}}}var gg=[{id:`champagne`,name:`Champagner`,note:`Dom Pérignon, Brut · im Kelch`,price:45,glass:`flute`,color:0xf6dd9c,fizz:`Der Korken knallt. Zwei Gäste drehen sich um — einer neidisch.`},{id:`rose`,name:`Champagner Rosé`,note:`Laurent-Perrier · gut gekühlt`,price:58,glass:`flute`,color:0xf2a8a4,fizz:`Rosé im Kelch. Der Abend hat gerade offiziell begonnen.`},{id:`white`,name:`Weißwein`,note:`Riesling, trocken · 0,15 l`,price:12,glass:`wine`,color:0xe9e3ac,fizz:`Säure, Kälte, ein Hauch von Pfirsich. Sehr vernünftig.`},{id:`red`,name:`Rotwein`,note:`Bordeaux, Jahrgang 2016`,price:15,glass:`wine`,color:6164508,fizz:`Schwer, dunkel, teuer im Nachgeschmack.`},{id:`beer`,name:`Bier`,note:`Pils, vom Fass · 0,4 l`,price:8,glass:`beer`,color:0xdca644,fizz:`Schaumkrone bis zum Rand. Kein Kommentar nötig.`},{id:`whisky`,name:`Whisky`,note:`Single Malt, 12 Jahre · pur`,price:16,glass:`tumbler`,color:0xb3762a,fizz:`Torfig, warm, ein bisschen zu gut.`},{id:`whisky-ice`,name:`Whisky mit Eis`,note:`Single Malt, zwei große Würfel`,price:17,glass:`tumbler`,color:0xc48f42,fizz:`Die Würfel knacken. Luca nickt anerkennend.`},{id:`rum`,name:`Rum`,note:`Jamaika, 8 Jahre · pur`,price:14,glass:`tumbler`,color:8142610,fizz:`Melasse und Karibik in einem Glas, mitten im Winter.`},{id:`rum-cola`,name:`Rum mit Cola`,note:`Cuba Libre, mit Limette`,price:15,glass:`tumbler`,color:3545098,fizz:`Zucker, Kohlensäure, gefährlich trinkbar.`},{id:`water`,name:`Wasser`,note:`Still, mit Eis und Zitrone`,price:5,glass:`tumbler`,color:0xc3dbe0,fizz:`Der Barkeeper sieht Sie an, als hätten Sie ihn beleidigt.`}];function _g({listEl:e,store:t,audio:n,toast:r,onDrink:i}){let a=0;function o(){e.innerHTML=``;for(let n of gg){let r=document.createElement(`div`);r.className=`drink-row`;let i=document.createElement(`div`);i.className=`drink-info`,i.innerHTML=`<div class="lvl">${n.name}</div><div class="lim">${n.note}</div>`;let a=document.createElement(`div`);a.className=`price`,a.textContent=df(n.price);let o=document.createElement(`button`);o.type=`button`,o.className=`btn`,o.textContent=`Bestellen`,o.disabled=t.s.balance<n.price,o.addEventListener(`click`,()=>s(n)),r.append(i,a,o),e.appendChild(r)}}function s(e){t.s.balance<e.price?r(`Dafür reicht das Guthaben nicht — die Bar kennt keine Kredite.`):(t.add(-e.price),a++,n?.chip?.(),n?.click?.(),i?.(e,a),o())}return{render:o,reset(){a=0}}}var vg=`casino-royale-progress-v1`,yg=[{id:`smoking`,name:`Smoking`,level:1,look:{suit:`#151a22`,hair:`#241a15`,accessory:`bowtie`}},{id:`mitternacht`,name:`Mitternachtsblau`,level:2,look:{suit:`#16233c`,hair:`#241a15`,accessory:`bowtie`}},{id:`bordeaux`,name:`Bordeaux`,level:4,look:{suit:`#3a1219`,hair:`#1b1210`,accessory:`watch`}},{id:`elfenbein`,name:`Elfenbein`,level:6,look:{suit:`#d8cdb6`,hair:`#3b2a1c`,accessory:`watch`}},{id:`obsidian`,name:`Obsidian`,level:9,look:{suit:`#0b0d10`,hair:`#0e0b09`,accessory:`glasses`}}],bg=[{id:`dunkel`,name:`Dunkelbraun`,level:1,look:{hair:`#241a15`}},{id:`schwarz`,name:`Schwarz`,level:1,look:{hair:`#0e0c0b`}},{id:`blond`,name:`Blond`,level:3,look:{hair:`#b98b46`}},{id:`silber`,name:`Silber`,level:5,look:{hair:`#b8b3aa`}},{id:`rot`,name:`Kastanie`,level:7,look:{hair:`#6b2f1c`}}],xg=[{id:`bowtie`,name:`Fliege`,level:1,look:{accessory:`bowtie`}},{id:`none`,name:`Ohne`,level:1,look:{accessory:`none`}},{id:`watch`,name:`Goldene Uhr`,level:2,look:{accessory:`watch`}},{id:`glasses`,name:`Sonnenbrille`,level:5,look:{accessory:`glasses`}}],Sg=[{id:`firstBet`,name:`Erster Einsatz`,desc:`Setze zum ersten Mal einen Chip.`},{id:`highRoller`,name:`High Roller`,desc:`Gewinne eine Runde mit mindestens 200 €.`},{id:`explorer`,name:`Flaneur`,desc:`Besuche Bar, Toiletten, Staff-Raum, Billard und alle Tische.`},{id:`taste`,name:`Guter Geschmack`,desc:`Bestelle etwas an der Bar.`},{id:`poolShark`,name:`Billardhai`,desc:`Loche eine Kugel am Billardtisch.`},{id:`bluff`,name:`Bluff`,desc:`Setze dich an den geheimen Pokertisch.`},{id:`streak`,name:`Serie`,desc:`Gewinne drei Runden in Folge.`}],Cg=[`roulette`,`blackjack`,`dice`,`slots`,`wheel`,`billiards`,`poker`,`bar`,`damen`,`herren`,`staff`];function wg(){let e={level:1,xp:0,coins:1e3,stats:{rounds:0,bets:0,wins:0,distance:0,drinks:0,best:1e3,streak:0,bestStreak:0},areas:[],look:{suit:`#151a22`,hair:`#241a15`,accessory:`bowtie`},quality:`High`,photo:!1};try{let t=JSON.parse(localStorage.getItem(vg));t&&typeof t.level==`number`&&(e.level=Math.max(1,t.level|0),e.xp=Math.max(0,t.xp|0),e.stats={...e.stats,...t.stats||{}},e.areas=Array.isArray(t.areas)?t.areas:[],e.look={...e.look,...t.look||{}},e.quality=t.quality||e.quality,e.coins=t.coins??e.coins)}catch{}let t=new Set,n=()=>Math.round(140*1.32**(e.level-1)),r=()=>{try{localStorage.setItem(vg,JSON.stringify({level:e.level,xp:e.xp,coins:e.coins,stats:e.stats,areas:e.areas,look:e.look,quality:e.quality}))}catch{}},i=()=>{r();for(let e of t)e(l.data)},a=()=>yg.map(t=>({...t,locked:e.level<t.level})),o=()=>bg.map(t=>({...t,locked:e.level<t.level})),s=()=>xg.map(t=>({...t,locked:e.level<t.level})),c=()=>{let t=e.stats,n={firstBet:t.bets>0,highRoller:(t.biggestWin||0)>=200,explorer:Cg.every(t=>e.areas.includes(t)),taste:t.drinks>0,poolShark:(t.potted||0)>0,bluff:e.areas.includes(`poker`),streak:(t.bestStreak||0)>=3};return Sg.map(e=>({...e,done:!!n[e.id]}))},l={get level(){return e.level},get xp(){return e.xp},get xpNext(){return n()},get look(){return e.look},get outfits(){return a()},get hairs(){return o()},get accessories(){return s()},get achievements(){return c()},get stats(){return e.stats},get data(){return{level:e.level,xp:e.xp,xpNext:n(),coins:e.coins,achievements:c(),stats:e.stats,outfits:a(),hairs:o(),accessories:s(),look:e.look}},on(e){return t.add(e),()=>t.delete(e)},addXp(t,r=``){e.xp+=Math.max(0,Math.round(t));let a=!1;for(;e.xp>=n();)e.xp-=n(),e.level+=1,a=!0;return i(),{leveled:a,level:e.level,why:r}},stat(t,n=1){e.stats[t]=(e.stats[t]||0)+n,t===`wins`&&(e.stats.streak=(e.stats.streak||0)+1,e.stats.bestStreak=Math.max(e.stats.bestStreak||0,e.stats.streak)),i()},resetStreak(){e.stats.streak=0,i()},bigWin(t){e.stats.biggestWin=Math.max(e.stats.biggestWin||0,t),i()},visitArea(t){return!t||e.areas.includes(t)?!1:(e.areas.push(t),i(),!0)},setLook(t){e.look={...e.look,...t},i()},setQuality(t){e.quality=t,i()},get quality(){return e.quality},save:r};return l}var Tg=[`map`,`profile`,`inventory`,`settings`],Eg={walls:[{x:0,z:-14,w:34,d:.32},{x:0,z:14,w:34,d:.32},{x:-17,z:0,w:.32,d:28},{x:17,z:0,w:.32,d:28}],rects:[{x:0,z:1.6,w:5.2,d:3.2,kind:`table`,label:`Roulette`},{x:-6.1,z:1,w:3.4,d:2.2,kind:`table`,label:`Blackjack`},{x:6.1,z:1,w:3.4,d:2.2,kind:`table`,label:`Sic Bo`},{x:-11.6,z:-9.4,w:2.6,d:2.6,kind:`table`,label:`Glücksrad`},{x:-5.2,z:-6.4,w:3.4,d:2,kind:`table`,label:`Billard`},{x:0,z:-12.2,w:10.6,d:1.2,kind:`bar`,label:`Bar`},{x:9.6,z:-9.6,w:1.4,d:1.2,kind:`machine`,label:``},{x:11.6,z:-9.6,w:1.4,d:1.2,kind:`machine`,label:`Automaten`},{x:13.6,z:-9.6,w:1.4,d:1.2,kind:`machine`,label:``},{x:15.6,z:-9.6,w:1.4,d:1.2,kind:`machine`,label:``},{x:14.5,z:8.95,w:4.6,d:5.5,kind:`room`,label:`Damen · Herren`},{x:-14.2,z:8.95,w:5.2,d:5.5,kind:`room`,label:`Staff Only`}],circle:{x:-14,z:9,r:1.05,label:`Poker`},door:{x:0,z:13.7,w:2.6,d:.5,label:`Eingang`}},Dg=[{id:`smoking`,name:`Smoking`,level:1,look:{suit:`#15171e`}},{id:`midnight`,name:`Midnight Blue`,level:1,look:{suit:`#131b2c`}},{id:`ivory`,name:`Elfenbein`,level:3,look:{suit:`#d8cdb4`}},{id:`bordeaux`,name:`Bordeaux`,level:5,look:{suit:`#3a1218`}},{id:`emerald`,name:`Smaragd`,level:8,look:{suit:`#0f2b22`}}],Og=[{id:`short`,name:`Kurz`,level:1,look:{hair:`short`,hairColor:`#241a15`}},{id:`side`,name:`Seitenscheitel`,level:1,look:{hair:`side`,hairColor:`#241a15`}},{id:`silver`,name:`Silbergrau`,level:2,look:{hair:`short`,hairColor:`#a9a7a2`}},{id:`auburn`,name:`Kastanie`,level:4,look:{hair:`side`,hairColor:`#5a2f1c`}},{id:`black`,name:`Schwarz`,level:1,look:{hair:`short`,hairColor:`#0e0c0b`}}],kg=[{id:`none`,name:`Ohne`,level:1,look:{accessory:`none`}},{id:`tie`,name:`Krawatte`,level:2,look:{accessory:`tie`}},{id:`bowtie`,name:`Fliege`,level:1,look:{accessory:`bowtie`}},{id:`watch`,name:`Goldene Uhr`,level:4,look:{accessory:`watch`}},{id:`glasses`,name:`Brille`,level:6,look:{accessory:`glasses`}}],Ag=(e,t,n)=>e<t?t:e>n?n:e;function jg(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.textContent=n),r}function Mg(e){return new Intl.NumberFormat(`de-DE`).format(Math.round(e||0))}function Ng(e={}){let t=e.mount||document.body,n=e.actions||{},r=e.state||{},i=()=>(typeof e.progress==`function`?e.progress():e.progress)||{},a=()=>(typeof r.getPlayerPos==`function`?r.getPlayerPos():null)||{x:0,z:0},o=()=>{let e=typeof r.getYaw==`function`?r.getYaw():0;return Number.isFinite(e)?e:0},s=jg(`div`,`royal-ui`);t.appendChild(s);let c=jg(`div`,`royal-minimap`);c.innerHTML=`<canvas width="380" height="320"></canvas><div class="royal-mm-head"><span>Salon</span><b id="royal-mm-area">Haupthalle</b></div>`,c.classList.add(`hidden`);let l=c.querySelector(`canvas`),u=l.getContext(`2d`),d=c.querySelector(`#royal-mm-area`);c.tabIndex=0,c.setAttribute(`role`,`button`),c.setAttribute(`aria-label`,`Karte öffnen (M)`),s.appendChild(c);let f=jg(`div`,`royal-prompt hidden`);f.innerHTML=`<b>E</b><span></span>`;let p=f.querySelector(`span`);s.appendChild(f);let m=jg(`div`,`royal-toast`);s.appendChild(m);let h=jg(`div`,`royal-photo hidden`);h.innerHTML=`
    <i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>
    <div class="royal-photo-bar"><span id="royal-exif">f/2.0 · 1/125 · ISO 200 · 35 mm</span>
      <span class="royal-photo-hint">H — Foto speichern · ESC — beenden</span></div>`,s.appendChild(h);function g(e,t,n,r){return[(n+17)/34*e,(r+14)/28*t]}function _(e,t,n,r){e.clearRect(0,0,t,n),e.fillStyle=r?`rgba(18, 27, 24, 0.92)`:`rgba(14, 21, 19, 0.86)`,e.fillRect(0,0,t,n);let[i,a]=g(t,n,-16.2,-13.2);e.fillStyle=`rgba(58, 24, 22, 0.5)`,e.fillRect(i,a,32.4/34*t,26.4/28*n),e.fillStyle=`rgba(216, 178, 100, 0.55)`;for(let r of Eg.walls){let[i,a]=g(t,n,r.x-r.w/2,r.z-r.d/2);e.fillRect(i,a,r.w/34*t,r.d/28*n)}let[o,s]=g(t,n,Eg.door.x-Eg.door.w/2,Eg.door.z-Eg.door.d/2);e.fillStyle=`rgba(216, 178, 100, 0.9)`,e.fillRect(o,s,Eg.door.w/34*t,Eg.door.d/28*n);for(let r of Eg.rects){let[i,a]=g(t,n,r.x-r.w/2,r.z-r.d/2),o=r.w/34*t,s=r.d/28*n;r.kind===`table`?(e.fillStyle=`rgba(20, 92, 70, 0.9)`,e.strokeStyle=`rgba(216, 178, 100, 0.75)`):r.kind===`bar`?(e.fillStyle=`rgba(92, 60, 24, 0.95)`,e.strokeStyle=`rgba(240, 214, 150, 0.8)`):r.kind===`machine`?(e.fillStyle=`rgba(120, 34, 30, 0.9)`,e.strokeStyle=`rgba(216, 178, 100, 0.6)`):(e.fillStyle=`rgba(34, 46, 42, 0.95)`,e.strokeStyle=`rgba(216, 178, 100, 0.4)`),e.lineWidth=Math.max(1,t*.004),e.beginPath(),typeof e.roundRect==`function`?e.roundRect(i,a,o,s,Math.min(4,o*.18)):e.rect(i,a,o,s),e.fill(),e.stroke()}{let[r,i]=g(t,n,Eg.circle.x,Eg.circle.z);e.beginPath(),e.arc(r,i,Eg.circle.r/34*t,0,Math.PI*2),e.fillStyle=`rgba(92, 20, 26, 0.95)`,e.fill(),e.strokeStyle=`rgba(216, 178, 100, 0.8)`,e.stroke()}if(r){e.font=`500 ${Math.round(t*.014)}px Inter, sans-serif`,e.fillStyle=`rgba(245, 238, 218, 0.75)`,e.textAlign=`center`,e.textBaseline=`middle`;for(let r of Eg.rects){if(!r.label)continue;let[i,a]=g(t,n,r.x,r.z);e.fillText(r.label.toUpperCase(),i,a-(r.kind===`room`?0:r.d/28*n*.72))}let[r,i]=g(t,n,Eg.circle.x,Eg.circle.z);e.fillText(`POKER`,r,i+Eg.circle.r/34*t+t*.016);let[a,o]=g(t,n,0,13.7);e.fillText(`EINGANG`,a,o+n*.05),e.fillStyle=`rgba(216, 178, 100, 0.85)`,e.font=`600 ${Math.round(t*.012)}px Inter, sans-serif`;let[s,c]=g(t,n,0,-14);e.fillText(`N`,s,c+n*.026)}}function v(e,t,n,r){let i=a(),[s,c]=g(t,n,i.x,i.z);e.save(),e.translate(s,c),e.rotate(Math.PI-o());let l=Math.max(4,t*.022)*r;e.beginPath(),e.moveTo(0,-l*1.5),e.lineTo(l,l),e.lineTo(0,l*.45),e.lineTo(-l,l),e.closePath(),e.fillStyle=`#f2dda6`,e.shadowColor=`rgba(242, 221, 166, 0.9)`,e.shadowBlur=l*1.6,e.fill(),e.restore()}let y=0;function b(e){if(c.classList.contains(`hidden`))return;let t=performance.now();!e&&t-y<66||(y=t,_(u,l.width,l.height,!1),v(u,l.width,l.height,1))}let x={};function S(e,t,n,r={}){let i=jg(`div`,`royal-sheet royal-sheet-${e} hidden`),a=jg(`div`,`royal-card`+(r.wide?` wide`:``)),o=jg(`div`,`royal-head`);o.innerHTML=`<p class="royal-kicker">${t}</p><h2 class="royal-title">${n}</h2>`;let c=jg(`button`,`royal-x`,`×`);c.type=`button`,c.setAttribute(`aria-label`,`Schließen`),c.addEventListener(`click`,()=>z()),o.appendChild(c);let l=jg(`div`,`royal-body`);return a.append(o,l),i.appendChild(a),i.addEventListener(`pointerdown`,e=>{e.target===i&&z()}),s.appendChild(i),x[e]={sheet:i,body:l},l}let C=S(`map`,`Orientierung`,`Grundriss`,{wide:!0});C.innerHTML=`<div class="royal-mapwrap"><canvas width="1120" height="900"></canvas></div>
    <div class="royal-legend">
      <span><i class="k table"></i>Tische</span>
      <span><i class="k bar"></i>Bar</span>
      <span><i class="k machine"></i>Automaten</span>
      <span><i class="k room"></i>Räume</span>
      <span><i class="k you"></i>Sie</span>
    </div>
    <div class="royal-foot"><button type="button" class="royal-btn" data-close>Schließen</button></div>`;let w=C.querySelector(`canvas`),T=w.getContext(`2d`);C.querySelector(`[data-close]`).addEventListener(`click`,()=>z());function E(){_(T,w.width,w.height,!0);let e=performance.now()/700,t=a(),[n,r]=g(w.width,w.height,t.x,t.z);T.beginPath(),T.arc(n,r,w.width*.02*(1+Math.sin(e)*.18),0,Math.PI*2),T.strokeStyle=`rgba(242, 221, 166, 0.6)`,T.lineWidth=w.width*.004,T.stroke(),v(T,w.width,w.height,1.5)}let D=S(`profile`,`Gastakte`,`Ihr Profil`),O=S(`inventory`,`Garderobe`,`Inventar`,{wide:!0}),k=S(`settings`,`Pause`,`Einstellungen`);function A(e,t){return(Array.isArray(t[e])&&t[e].length?t[e]:{outfits:Dg,hairs:Og,accessories:kg}[e]).map((t,n)=>({id:t.id||`${e}-${n}`,name:t.name||`Unbenannt`,level:t.level||1,look:t.look||{},locked:t.locked===!0}))}function j(){let e=i(),t=e.level||1,n=e.xp||0,r=e.xpNext||100,a=Ag(n/Math.max(1,r)*100,0,100),o=Array.isArray(e.achievements)?e.achievements:[],s=e.stats||{},c=A(`outfits`,e),l=c.filter(e=>!e.locked&&t>=e.level).length;D.innerHTML=`
      <div class="royal-level">
        <div class="royal-ring" style="--p:${a.toFixed(1)}"><span>${t}</span></div>
        <div class="royal-xp">
          <div class="royal-row"><b>Level ${t}</b><span>${Mg(n)} / ${Mg(r)} EP</span></div>
          <div class="royal-bar"><i style="width:${a.toFixed(1)}%"></i></div>
          <p>${Mg(e.coins||0)} Jetons · ${l} von ${c.length} Outfits freigeschaltet</p>
        </div>
      </div>
      <div class="royal-cols">
        <div>
          <h3>Erfolge</h3>
          <ul class="royal-list">
            ${o.length?o.map(e=>`<li class="${e.done?`on`:``}"><i></i><div><b>${e.name||`Erfolg`}</b><span>${e.desc||``}</span></div></li>`).join(``):`<li class="empty">Noch keine Erfolge — setzen Sie sich an einen Tisch.</li>`}
          </ul>
        </div>
        <div>
          <h3>Statistik</h3>
          <dl class="royal-stats">
            ${[[`Runden`,Mg(s.rounds)],[`Einsätze`,`${Mg(s.wagered)} €`],[`Gewinne`,`${Mg(s.won)} €`],[`Gelaufen`,`${Mg(s.distance)} m`],[`Bestes Guthaben`,`${Mg(s.peak)} €`],[`Getränke`,Mg(s.drinks)]].map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``)}
          </dl>
        </div>
      </div>
      <div class="royal-foot"><button type="button" class="royal-btn" data-close>Schließen</button></div>`,D.querySelector(`[data-close]`).addEventListener(`click`,()=>z())}let M=[{id:`outfits`,name:`Outfits`},{id:`hairs`,name:`Haare`},{id:`accessories`,name:`Accessoires`}],N=`outfits`;function P(){let e=i(),t=e.level||1,r=e.look||{};O.innerHTML=`
      <div class="royal-tabs">${M.map(e=>`<button type="button" class="royal-tab ${e.id===N?`on`:``}" data-tab="${e.id}">${e.name}</button>`).join(``)}</div>
      <div class="royal-grid" data-grid></div>
      <div class="royal-foot"><button type="button" class="royal-btn" data-close>Fertig</button></div>`;let a=O.querySelector(`[data-grid]`),o=A(N,e),s=N===`outfits`?`suit`:N===`hairs`?`hair`:`accessory`;for(let e of o){let i=e.locked||t<e.level,o=!i&&r[s]&&(r[s]===e.id||e.look[s]&&r[s]===e.look[s]),c=jg(`button`,`royal-tile`+(i?` locked`:``)+(o?` on`:``));c.type=`button`,c.innerHTML=`
        <span class="sw" style="--c:${e.look.suit||e.look.hairColor||`#242a33`}"></span>
        <b>${e.name}</b>
        <span class="meta">${i?`ab Level ${e.level}`:o?`getragen`:`anlegen`}</span>`,c.addEventListener(`click`,()=>{i?se(`Noch gesperrt — ab Level ${e.level}`):(typeof n.applyLook==`function`&&n.applyLook({...r||{},...e.look}),O.querySelectorAll(`.royal-tile`).forEach(e=>e.classList.remove(`on`)),c.classList.add(`on`),c.querySelector(`.meta`).textContent=`getragen`,se(`${e.name} angelegt`),P())}),a.appendChild(c)}O.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{N=e.dataset.tab,P()})),O.querySelector(`[data-close]`).addEventListener(`click`,()=>z())}let F=[`Low`,`Medium`,`High`,`Ultra`,`Cinematic`],ee=[{id:`master`,name:`Gesamt`},{id:`music`,name:`Musik`},{id:`sfx`,name:`Effekte`},{id:`ambience`,name:`Ambiente`}],I={quality:`High`,volumes:{master:80,music:55,sfx:80,ambience:65}};function te(){k.innerHTML=`
      <h3>Grafik</h3>
      <div class="royal-seg" data-quality>
        ${F.map(e=>`<button type="button" data-q="${e}" class="${e===I.quality?`on`:``}">${e}</button>`).join(``)}
      </div>
      <p class="royal-note">Cinematic schaltet weiche Schatten und Bloom auf Maximum, Low spart Akku auf Tablets.</p>
      <h3>Lautstärke</h3>
      <div class="royal-sliders">
        ${ee.map(e=>`<label><span>${e.name}</span><input type="range" min="0" max="100" step="1" value="${I.volumes[e.id]??70}" data-bus="${e.id}"><b>${I.volumes[e.id]??70}</b></label>`).join(``)}
      </div>
      <h3>Modus</h3>
      <div class="royal-actions">
        <button type="button" class="royal-btn" data-photo>Fotomodus</button>
        <button type="button" class="royal-btn" data-map>Karte</button>
        <button type="button" class="royal-btn" data-profile>Profil</button>
      </div>
      <div class="royal-foot"><button type="button" class="royal-btn primary" data-close>Weiterspielen</button></div>`,k.querySelectorAll(`[data-quality] button`).forEach(e=>e.addEventListener(`click`,()=>{I.quality=e.dataset.q,k.querySelectorAll(`[data-quality] button`).forEach(t=>t.classList.toggle(`on`,t===e)),typeof n.setQuality==`function`&&n.setQuality(I.quality),se(`Grafikprofil: ${I.quality}`)})),k.querySelectorAll(`input[type=range]`).forEach(e=>{let t=e.nextElementSibling;e.addEventListener(`input`,()=>{let r=Number(e.value);I.volumes[e.dataset.bus]=r,t.textContent=String(r),typeof n.setVolume==`function`&&n.setVolume(e.dataset.bus,r/100)})}),k.querySelector(`[data-photo]`).addEventListener(`click`,()=>{z(),V(!0)}),k.querySelector(`[data-map]`).addEventListener(`click`,()=>R(`map`)),k.querySelector(`[data-profile]`).addEventListener(`click`,()=>R(`profile`)),k.querySelector(`[data-close]`).addEventListener(`click`,()=>z())}let L=null;function ne(){for(let e of Tg)x[e].sheet.classList.toggle(`hidden`,L!==e);s.classList.toggle(`royal-blocking`,!!L)}function R(e){Tg.includes(e)&&(e===`profile`&&j(),e===`inventory`&&P(),e===`settings`&&te(),e===`map`&&E(),L=e,ne())}function z(){L=null,ne()}function re(e){L===e?z():R(e)}let B=!1;function V(e){B=!!e,h.classList.toggle(`hidden`,!B),s.classList.toggle(`royal-photo-on`,B),typeof n.togglePhoto==`function`&&n.togglePhoto(B)}function ie(e){c.classList.toggle(`hidden`,!e),e&&b(!0)}function ae(e){e?(p.textContent=e,f.classList.remove(`hidden`)):f.classList.add(`hidden`)}let oe=0;function se(e){e&&(m.textContent=e,m.classList.add(`on`),clearTimeout(oe),oe=setTimeout(()=>m.classList.remove(`on`),2400))}function ce(e){d&&(d.textContent=e||`Haupthalle`)}function le(){return!!L||B}function ue(e){if(e.key===`Escape`){if(B){V(!1),e.preventDefault(),e.stopPropagation();return}L&&(z(),e.preventDefault(),e.stopPropagation());return}if(B){(e.key===`h`||e.key===`H`)&&(se(`Foto gespeichert — im Fotomodus bleibt die Welt stehen.`),e.preventDefault(),e.stopPropagation());return}if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.key.toLowerCase();(t===`m`||t===`p`||t===`i`)&&(re(t===`m`?`map`:t===`p`?`profile`:`inventory`),e.preventDefault(),e.stopPropagation())}window.addEventListener(`keydown`,ue,!0),c.addEventListener(`click`,()=>R(`map`)),c.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&R(`map`)});function de(){L===`profile`&&j(),L===`inventory`&&P(),L===`map`&&E(),L===`settings`&&te()}function fe(){L===`map`?E():b(!1)}function pe(){window.removeEventListener(`keydown`,ue,!0),s.remove()}return{open:R,close:z,toggle:re,refresh:de,isOpen:le,update:fe,setArea:ce,toast:se,setPrompt:ae,setWalkMode:ie,setPhoto:V,destroy:pe}}var Pg={height:1,build:1,shoulders:1,headW:1,jaw:1,nose:1,skin:`#d9a789`,hairColor:`#1a1210`,outfit:`#101725`,accessory:`brille`,beard:`keiner`,beardColor:`#1a1210`},Fg=[`#f2d3b6`,`#e6bd9a`,`#d9a789`,`#b9825e`,`#8e5c3c`,`#5f3a25`],Ig=[`#1a1210`,`#2b1d14`,`#4a2f1c`,`#7a4a24`,`#b0793c`,`#d9c29a`,`#8c8c8c`,`#5b2a3a`],Lg=[`#101725`,`#0f1f2c`,`#1c2233`,`#241a2e`,`#2a0f12`,`#101410`,`#3b2f22`,`#1b1b1b`],Rg=[[`keiner`,`Keiner`],[`brille`,`Brille`],[`uhr`,`Uhr`]],zg=[[`keiner`,`Keiner`],[`dreitagebart`,`Dreitagebart`],[`vollbart`,`Vollbart`]],Bg=[{key:`height`,label:`Körpergröße`,min:.92,max:1.1,step:.01,sec:`body`},{key:`build`,label:`Statur`,min:.85,max:1.25,step:.01,sec:`body`},{key:`shoulders`,label:`Schulterbreite`,min:.88,max:1.22,step:.01,sec:`body`},{key:`headW`,label:`Kopfbreite`,min:.9,max:1.1,step:.005,sec:`face`},{key:`jaw`,label:`Kiefer`,min:.8,max:1.25,step:.01,sec:`face`},{key:`nose`,label:`Nase`,min:.75,max:1.35,step:.01,sec:`face`}],Vg=`button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])`,Hg=()=>`
  <div class="rc-backdrop" data-close></div>
  <section class="rc-panel" role="document" tabindex="-1">
    <header class="rc-head">
      <div>
        <p class="rc-kicker">Erscheinungsbild</p>
        <h2 id="rc-title">Charakter</h2>
      </div>
      <button class="rc-x" type="button" data-close aria-label="Editor schließen">✕</button>
    </header>
    <div class="rc-body">
      <section class="rc-sec" data-sec="body" aria-labelledby="rc-body-h">
        <h3 id="rc-body-h">Körper</h3>
        <div data-slots="body"></div>
      </section>
      <section class="rc-sec" data-sec="face" aria-labelledby="rc-face-h">
        <h3 id="rc-face-h">Gesicht</h3>
        <div data-slots="face"></div>
      </section>
      <section class="rc-sec" aria-labelledby="rc-skin-h">
        <h3 id="rc-skin-h">Haut &amp; Haar</h3>
        <p class="rc-field-head" style="margin:0 0 8px"><label id="rc-skin-l">Hautton</label></p>
        <div class="rc-swatches" data-colors="skin" role="group" aria-labelledby="rc-skin-l"></div>
        <p class="rc-field-head" style="margin:14px 0 8px"><label id="rc-hair-l">Haarfarbe</label></p>
        <div class="rc-swatches" data-colors="hairColor" role="group" aria-labelledby="rc-hair-l"></div>
        <p class="rc-field-head" style="margin:16px 0 8px"><label id="rc-beard-l">Bart</label></p>
        <div class="rc-seg" data-seg="beard" role="group" aria-labelledby="rc-beard-l"></div>
        <p class="rc-field-head" style="margin:12px 0 8px"><label id="rc-beardc-l">Bartfarbe</label></p>
        <div class="rc-swatches" data-colors="beardColor" role="group" aria-labelledby="rc-beardc-l"></div>
      </section>
      <section class="rc-sec" aria-labelledby="rc-suit-h">
        <h3 id="rc-suit-h">Anzug</h3>
        <p class="rc-field-head" style="margin:0 0 8px"><label id="rc-outfit-l">Stoff</label></p>
        <div class="rc-swatches" data-colors="outfit" role="group" aria-labelledby="rc-outfit-l"></div>
        <p class="rc-field-head" style="margin:14px 0 8px"><label id="rc-acc-l">Accessoire</label></p>
        <div class="rc-seg" data-seg="accessory" role="group" aria-labelledby="rc-acc-l"></div>
      </section>
      <p class="rc-hint">Alles wirkt sofort auf die Figur und wird gespeichert.</p>
    </div>
    <footer class="rc-foot">
      <button class="rc-btn" type="button" data-act="random">Zufällig</button>
      <button class="rc-btn" type="button" data-act="reset">Zurücksetzen</button>
      <button class="rc-btn primary" type="button" data-act="done">Fertig</button>
    </footer>
  </section>
`;function Ug({mount:e,look:t,onChange:n,onClose:r}={}){let i=e??document.body,a={...Pg,...t??{}},o=document.createElement(`div`);o.className=`royal-char hidden`,o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-modal`,`true`),o.setAttribute(`aria-labelledby`,`rc-title`),o.hidden=!0,o.innerHTML=Hg(),i.appendChild(o);let s=o.querySelector(`.rc-panel`),c=new Map,l=new Map,u=new Map,d=e=>`${e.toFixed(2).replace(`.`,`,`)} ×`;for(let e of Bg){let t=o.querySelector(`[data-slots="${e.sec}"]`),n=document.createElement(`div`);n.className=`rc-field`;let r=document.createElement(`div`);r.className=`rc-field-head`;let i=document.createElement(`label`);i.htmlFor=`rc-${e.key}`,i.textContent=e.label;let s=document.createElement(`output`);s.htmlFor=`rc-${e.key}`,s.textContent=d(a[e.key]),r.append(i,s);let l=document.createElement(`input`);l.type=`range`,l.id=`rc-${e.key}`,l.min=String(e.min),l.max=String(e.max),l.step=String(e.step),l.value=String(a[e.key]),l.setAttribute(`aria-label`,e.label),l.addEventListener(`input`,()=>{a[e.key]=Number(l.value),s.textContent=d(a[e.key]),m()}),n.append(r,l),t.appendChild(n),c.set(e.key,{input:l,out:s})}function f(e,t){let n=o.querySelector(`[data-colors="${e}"]`);if(!n)return;let r=[];for(let i of t){let t=document.createElement(`button`);t.type=`button`,t.className=`rc-swatch`,t.style.background=i,t.dataset.hex=i,t.setAttribute(`aria-label`,`Farbe ${i}`),t.addEventListener(`click`,()=>h(e,i)),n.appendChild(t),r.push(t)}let i=document.createElement(`input`);i.type=`color`,i.className=`rc-color`,i.value=a[e],i.setAttribute(`aria-label`,`Eigene Farbe wählen`),i.addEventListener(`input`,()=>h(e,i.value)),n.appendChild(i),l.set(e,{buttons:r,custom:i})}f(`skin`,Fg),f(`hairColor`,Ig),f(`outfit`,Lg),f(`beardColor`,Ig);function p(e,t){let n=o.querySelector(`[data-seg="${e}"]`);if(!n)return;let r=[];for(let[i,a]of t){let t=document.createElement(`button`);t.type=`button`,t.textContent=a,t.dataset.value=i,t.setAttribute(`aria-pressed`,`false`),t.addEventListener(`click`,()=>h(e,i)),n.appendChild(t),r.push(t)}u.set(e,r)}p(`accessory`,Rg),p(`beard`,zg);function m(){n?.({...a})}function h(e,t){a[e]!==t&&(a[e]=t,g(),m())}function g(){for(let[e,t]of c)t.input.value=String(a[e]),t.out.textContent=d(a[e]);for(let[e,t]of l){let n=String(a[e]).toLowerCase();for(let e of t.buttons)e.setAttribute(`aria-pressed`,e.dataset.hex.toLowerCase()===n?`true`:`false`);t.custom.value=a[e]}for(let[e,t]of u)for(let n of t)n.setAttribute(`aria-pressed`,n.dataset.value===a[e]?`true`:`false`)}function _(e,t,n){let r=Math.round((t-e)/n);return Number((e+Math.round(Math.random()*r)*n).toFixed(3))}function v(e){return e[Math.floor(Math.random()*e.length)]}let y=!1,b=0,x=null;function S(e){e&&Object.assign(a,e),g(),x=document.activeElement,y=!0,clearTimeout(b),o.hidden=!1,o.classList.remove(`hidden`),o.offsetWidth,o.classList.add(`on`),(s.querySelector(Vg)??s).focus({preventScroll:!0})}function C(){y&&(y=!1,o.classList.remove(`on`),clearTimeout(b),b=setTimeout(()=>{y||(o.classList.add(`hidden`),o.hidden=!0)},180),x&&typeof x.focus==`function`&&x.focus({preventScroll:!0}),r?.())}function w(){return[...s.querySelectorAll(Vg)].filter(e=>e.offsetParent!==null||e===document.activeElement)}function T(e){if(!y)return;if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),C();return}if(e.key!==`Tab`)return;let t=w();if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}window.addEventListener(`keydown`,T,!0);let E=e=>{y&&e.stopPropagation()};o.addEventListener(`keydown`,E,!1),o.addEventListener(`keyup`,E,!1);let D=e=>{if(e.target.closest(`[data-close]`)){C();return}let t=e.target.closest(`[data-act]`);if(!t)return;let n=t.dataset.act;n===`done`?C():n===`reset`?(Object.assign(a,Pg),g(),m()):n===`random`&&(Object.assign(a,{height:_(.94,1.08,.01),build:_(.9,1.18,.01),shoulders:_(.92,1.16,.01),headW:_(.94,1.06,.005),jaw:_(.86,1.16,.01),nose:_(.85,1.2,.01),skin:v(Fg),hairColor:v(Ig),outfit:v(Lg),beardColor:a.hairColor,accessory:v([`keiner`,`brille`,`uhr`]),beard:v([`keiner`,`dreitagebart`,`vollbart`])}),g(),m())};return o.addEventListener(`click`,D),g(),{open:S,close:C,toggle(e){y?C():S(e)},isOpen:()=>y,getLook:()=>({...a}),destroy(){clearTimeout(b),window.removeEventListener(`keydown`,T,!0),o.removeEventListener(`keydown`,E,!1),o.removeEventListener(`keyup`,E,!1),o.removeEventListener(`click`,D),o.remove(),y=!1}}}var Wg=`perf-monitor-style`,Gg=.55,Kg=.05,qg=22,Jg=13,Yg=.5,Xg=1;function Zg(){if(typeof document>`u`||document.getElementById(Wg))return;let e=document.createElement(`style`);e.id=Wg,e.textContent=`
.perf-hud {
  position: fixed; top: 78px; right: 18px; z-index: 60;
  min-width: 176px; padding: 10px 12px;
  font: 600 11px/1.5 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  letter-spacing: 0.04em; color: #e8dfc8;
  background: linear-gradient(180deg, rgba(10, 15, 13, 0.88), rgba(10, 15, 13, 0.7));
  border: 1px solid rgba(216, 178, 100, 0.32); border-radius: 4px;
  backdrop-filter: blur(14px) saturate(120%);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  pointer-events: none; user-select: none;
  opacity: 0; transform: translateY(-4px); transition: opacity 0.18s ease, transform 0.18s ease;
}
.perf-hud.on { opacity: 1; transform: none; }
.perf-hud .perf-row { display: flex; justify-content: space-between; gap: 16px; }
.perf-hud .perf-k { color: rgba(232, 223, 200, 0.55); text-transform: uppercase; font-size: 9px; letter-spacing: 0.16em; }
.perf-hud .perf-v { color: #f3e7c8; font-variant-numeric: tabular-nums; }
.perf-hud .perf-v.warn { color: #e8b45a; }
.perf-hud .perf-v.bad { color: #e2705f; }
.perf-hud .perf-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 6px; padding-bottom: 6px;
  border-bottom: 1px solid rgba(216, 178, 100, 0.2);
  font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: #d8b264;
}
.perf-hud .perf-auto {
  pointer-events: auto; cursor: pointer;
  padding: 2px 7px; border-radius: 2px;
  border: 1px solid rgba(216, 178, 100, 0.35);
  background: rgba(216, 178, 100, 0.06);
  color: rgba(232, 223, 200, 0.6);
  font: inherit; font-size: 9px; letter-spacing: 0.14em;
}
.perf-hud .perf-auto.on { color: #12140f; background: #d8b264; border-color: #d8b264; }
.perf-hud .perf-bar { height: 3px; margin-top: 8px; background: rgba(255,255,255,0.08); border-radius: 2px; overflow: hidden; }
.perf-hud .perf-bar i { display: block; height: 100%; width: 100%; background: linear-gradient(90deg, #8a6a2f, #d8b264); transition: width 0.3s ease; }
@media (max-width: 720px) { .perf-hud { top: 66px; right: 10px; min-width: 150px; font-size: 10px; } }
`,document.head.appendChild(e)}function Qg({renderer:e,composer:t,baseRatio:n,mount:r}={}){if(!e)throw Error(`createPerfMonitor braucht einen Renderer`);Zg();let i=r||(typeof document<`u`?document.body:null),a=Math.max(Gg,n||e.getPixelRatio?.()||1),o=Math.min(a,e.getPixelRatio?.()||1),s=!0,c=!1,l=typeof window<`u`?window.innerWidth:1280,u=typeof window<`u`?window.innerHeight:720,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;e.info&&(e.info.autoReset=!1);let S=null,C=null;function w(){i&&!S&&(S=document.createElement(`div`),S.className=`perf-hud`,S.innerHTML=`
      <div class="perf-head"><span>Performance</span><button type="button" class="perf-auto on">Auto</button></div>
      <div class="perf-row"><span class="perf-k">FPS</span><span class="perf-v" data-f="fps">–</span></div>
      <div class="perf-row"><span class="perf-k">Frame</span><span class="perf-v" data-f="ms">–</span></div>
      <div class="perf-row"><span class="perf-k">Auflösung</span><span class="perf-v" data-f="scale">–</span></div>
      <div class="perf-row"><span class="perf-k">Draw Calls</span><span class="perf-v" data-f="calls">–</span></div>
      <div class="perf-row"><span class="perf-k">Dreiecke</span><span class="perf-v" data-f="tris">–</span></div>
      <div class="perf-bar"><i data-f="bar"></i></div>
    `,i.appendChild(S),C={},S.querySelectorAll(`[data-f]`).forEach(e=>{C[e.dataset.f]=e}),C.auto=S.querySelector(`.perf-auto`),C.auto.addEventListener(`click`,e=>{e.stopPropagation(),O(!s)}))}function T(){if(!S||!C)return;let e=C.fps;e.textContent=_?String(Math.round(_)):`–`,e.classList.toggle(`warn`,_>0&&_<45),e.classList.toggle(`bad`,_>0&&_<28),C.ms.textContent=v>0?`${v.toFixed(1)} ms`:`–`,C.ms.classList.toggle(`warn`,v>qg),C.ms.classList.toggle(`bad`,v>33),C.scale.textContent=`${Math.round(o*100)} %`,C.calls.textContent=String(b);let t=x;C.tris.textContent=typeof t==`number`?t>1e3?`${(t/1e3).toFixed(1)}k`:String(t):`–`,C.bar.style.width=`${Math.max(0,Math.min(1,1-(v-8)/34))*100}%`}function E(){e.setPixelRatio(o),t?.setPixelRatio?.(o),e.setSize?.(l,u,!1),t?.setSize?.(l,u),C&&C.auto.classList.toggle(`on`,s)}function D(){typeof window<`u`&&(l=window.innerWidth,u=window.innerHeight,e.setPixelRatio(o),t?.setPixelRatio?.(o),e.setSize?.(l,u,!1),t?.setSize?.(l,u))}typeof window<`u`&&window.addEventListener(`resize`,D,{passive:!0});function O(e){s=!!e,C&&C.auto.classList.toggle(`on`,s),d=0,f=0,p=0}function k(e){return c=typeof e==`boolean`?e:!c,c&&w(),S?.classList.toggle(`on`,c),c&&(d=0,f=0,p=0,T()),c}function A(t=.016,n){let r=typeof n==`number`?n:performance.now();if(typeof document<`u`&&document.hidden){h=.6,g=r;return}if(h>0){h-=t,g=r;return}e.info&&(b=e.info.render.calls,x=e.info.render.triangles,e.info.reset());let i;g>0?(i=r-g,(i<=0||i>500)&&(i=t*1e3)):i=t*1e3,g=r,i>0&&i<500&&(d+=i,f+=1),p+=t,m>0&&(m-=t),y+=t;let l=1e3/Math.max(1,i);if(_=_?_+(l-_)*Math.min(1,t*3):l,v=v?v+(i-v)*Math.min(1,t*3):i,(!(v>0)||v>600)&&(v=Math.max(1,i)),y>.25&&(y=0,c&&T()),!s||f===0||p<Yg)return;let u=d/f;d=0,f=0,p=0,m>0||(u>qg&&o-Kg>=.549999?(o=Math.max(Gg,+(o-Kg).toFixed(2)),E(),m=Xg):u<Jg&&o+Kg<=a+1e-6&&(o=Math.min(a,+(o+Kg).toFixed(2)),E(),m=Xg))}function j(){return{fps:Math.round(_),ms:+v.toFixed(1),scale:+o.toFixed(2),ratio:+(e.getPixelRatio?.()??o).toFixed(2),ceiling:+a.toFixed(2),adaptive:s,calls:b,triangles:x}}return typeof window<`u`&&window.addEventListener(`keydown`,e=>{e.key===`F3`&&(e.preventDefault(),k())},!0),{update:A,toggle:k,isOpen:()=>c,setAdaptive:O,get scale(){return+o.toFixed(2)},get adaptive(){return s},stats:j,apply:E,destroy(){typeof window<`u`&&window.removeEventListener(`resize`,D),S?.remove(),S=null,C=null}}}var $g={x:16.4,z:13.4},e_={x:78,z:44};function t_(e){let t=$(`fade`);t.classList.add(`on`),setTimeout(()=>{e(),setTimeout(()=>t.classList.remove(`on`),150)},360)}var $=e=>document.getElementById(e),n_=$(`stage`),r_=fd(n_);Af(r_.scene);var i_=Xm(r_.scene),a_=hh(r_.scene),o_=wh(r_.scene),s_=Gh(r_.scene),c_=Qh(r_.scene),l_=lg(r_.scene);for(let e of[c_.group,l_.group])e?.traverse?.(e=>{e.isLight&&(e.intensity*=.55)});var u_=Bf(__),d_=Wf(),f_=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,p_=Nf({camera:r_.camera,cineEl:$(`cine`),subEl:$(`cine-sub`),reduced:f_}),m_=25,h_=null,g_=null;function __(){let e=u_.s,t=$(`balance`);t.textContent=df(e.balance),t.classList.toggle(`neg`,e.balance<0);let n=e.balance+v_()-Ff;$(`delta`).textContent=n===0?`Startkapital`:`${n>0?`+`:``}${df(n)} seit Start`,$(`delta`).style.color=n<0?`var(--bad)`:n>0?`var(--good)`:``;let r=$(`debt`);e.balance<0&&u_.limit>0?(r.hidden=!1,r.querySelector(`i`).style.width=`${Math.min(1,-e.balance/u_.limit)*100}%`,$(`debt-t`).textContent=`Im Minus: ${df(-e.balance)} von ${df(u_.limit)}`):r.hidden=!0}function v_(){return h_&&h_.stake?h_.stake():0}var y_=0;function b_(e){let t=$(`toast`);t.textContent=e,t.classList.add(`on`),clearTimeout(y_),y_=setTimeout(()=>t.classList.remove(`on`),2200)}function x_(e){$(`hint`).textContent=e||``}function S_(e){$(`stake`).textContent=df(e),__()}var C_=null,w_=0;function T_(e,t,n=``){C_||(C_=document.createElement(`div`),C_.className=`table-message`,$(`app`).appendChild(C_)),C_.innerHTML=`<b>${e}</b><span>${t}</span>`,C_.dataset.kind=n,C_.classList.add(`on`),clearTimeout(w_),w_=setTimeout(()=>C_.classList.remove(`on`),2800)}function E_(e,t,{primary:n=!1,disabled:r=!1,wide:i=!1}={}){let a=document.createElement(`button`);return a.type=`button`,a.className=`btn`+(n?` primary`:``),a.textContent=e,a.disabled=r,i&&(a.style.minWidth=`124px`),a.addEventListener(`click`,e=>{e.stopPropagation(),d_.unlock(),a.disabled||t(e)}),a}function D_(){let e=$(`chips`);e.innerHTML=``;for(let t of If){let n=rf[t],r=document.createElement(`button`);r.type=`button`,r.className=`chip`,r.style.setProperty(`--c`,n.c),r.style.setProperty(`--s`,n.s),r.style.setProperty(`--ct`,n.ct),r.setAttribute(`aria-label`,`Jeton ${t} €`),r.dataset.v=t;let i=document.createElement(`span`);i.textContent=t>=1e3?`1k`:String(t),r.appendChild(i),r.setAttribute(`aria-pressed`,String(t===m_)),r.addEventListener(`click`,()=>O_(t)),e.appendChild(r)}let t=document.createElement(`button`);t.type=`button`,t.className=`chip allin`,t.textContent=`All in`,t.addEventListener(`click`,()=>{let e=u_.room();e<5?b_(`Kein Geld mehr für einen Einsatz`):(m_=Math.max(5,Math.floor(e)),k_(),d_.chip(),b_(`All in: ${df(m_)}`))}),e.appendChild(t)}function O_(e){m_=e,k_(),d_.chip(),h_?.onChip?.(e)}function k_(){document.querySelectorAll(`#chips .chip`).forEach(e=>{e.dataset.v&&e.setAttribute(`aria-pressed`,String(Number(e.dataset.v)===m_))})}var A_=[],j_={scene:r_.scene,camera:r_.camera,renderer:r_.renderer,audio:d_,store:u_,actions:$(`actions`),chip:()=>m_,button:E_,toast:b_,flash:T_,setHint:x_,setStake:S_,renderAccount:__,spend(e){u_.add(-e),f1.stat(`bets`)},win(e){u_.add(e),f1.stat(`wins`),f1.bigWin(e),f1.addXp(Math.max(2,Math.round(e/20)))},afterRound(){return u_.bank(0),f1.stat(`rounds`),f1.addXp(4),!u_.playable()&&(setTimeout(G_,1600),!0)}};[sp,fp,Pp,Xp,mm].forEach(e=>{A_.push(e(j_))}),A_.push(Am(j_),qm(j_));var M_=o_.vip,N_=qm(j_,{x:M_.table[0],z:M_.table[1]-1.5,y:M_.room.y,topY:.745,bare:!0,id:`poker-vip`,name:`Privé-Poker · VIP`,blurb:`Texas Hold’em über den Dächern, drei Gegner, kein Limit. Nur für Mitglieder.`,tagline:`Oben, wo die Stadt durchs Glas schaut: eine Hand, die niemand sieht.`});N_.camera.pos=[M_.table[0],M_.room.y+2.02,M_.table[1]+1.72],N_.camera.look=[M_.table[0],M_.room.y+.82,M_.table[1]-.25],A_.push(N_);var P_=[9.6,11.6,13.6,15.6];[`II`,`III`,`IV`].forEach((e,t)=>{A_.push(Xp(j_,{id:`slots${t+2}`,name:`Spielautomat ${e}`,x:P_[t+1],z:-9.6,hidden:!0}))});function F_(){let e=$(`table-grid`);e.innerHTML=``,A_.filter(e=>!e.hidden).forEach((t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.className=`table-card`,r.innerHTML=`
      <span class="idx">${String(n+1).padStart(2,`0`)}</span>
      <h3>${t.name}</h3>
      <p>${t.blurb}</p>
      <span class="meta"><span>${t.meta?.[0]??``}</span><span>${t.meta?.[1]??``}</span></span>`,r.addEventListener(`click`,()=>B_(t)),e.appendChild(r)})}function I_(e){g_&&g_!==e&&g_.classList.add(`hidden`),g_=e,e.classList.remove(`hidden`),e.scrollTop=0}function L_(){[`menu`,`shop`,`over`,`drinks`,`choice`].forEach(e=>$(e).classList.add(`hidden`)),g_=null}function R_({kicker:e,title:t,sub:n,items:r}){$(`choice-kicker`).textContent=e,$(`choice-title`).textContent=t,$(`choice-sub`).textContent=n||``;let i=$(`choice-list`);i.textContent=``;for(let e of r){let t=document.createElement(`button`);t.type=`button`,t.className=`choice-row`;let n=document.createElement(`span`),r=document.createElement(`b`);if(r.textContent=e.label,n.appendChild(r),e.note){let t=document.createElement(`small`);t.textContent=e.note,n.appendChild(t)}if(t.appendChild(n),e.price!=null){let n=document.createElement(`span`);n.className=`choice-price`,n.textContent=df(e.price),t.appendChild(n)}t.disabled=!!e.disabled,t.addEventListener(`click`,()=>{L_(),e.action?.()}),i.appendChild(t)}I_($(`choice`)),d_.click?.()}var z_=0;async function B_(e,t={}){z_++,Q_=!!t.fromWalk,X_&&(j1(!1),p_.syncFrom()),L_(),d_.unlock(),e.id,H_(),await p_.play([{pos:e.camera.pos,look:e.camera.look,fov:e.camera.fov,dur:2.1,text:e.tagline}],{letterbox:!1,lift:.08}),h_=e,e.enter?.(),e.id&&f1.visitArea(e.id)&&f1.addXp(20);let n=e.id!==`billiards`&&e.id!==`poker`;$(`chips`).hidden=!n;let r=document.querySelector(`.stake`);r&&(r.hidden=!n),$(`hud`).classList.remove(`hidden`),x_(e.hint??``),S_(0),V_()}function V_(){h_&&(h_.renderActions?.($(`actions`)),H_())}function H_(){h_&&h_.stake&&S_(h_.stake())}function U_(){p_.busy||(h_?.leave?.(),h_=null,Q_=!1,j1(!1),$(`actions`).innerHTML=``,x_(``),S_(0),I_($(`menu`)),p_.goTo(Pf.menu,1.5),d_.click?.())}function W_(){let e=$(`credit-list`);e.innerHTML=``,Lf.forEach((t,n)=>{let r=document.createElement(`div`);r.className=`credit-row`+(n===u_.s.tier?` on`:``);let i=n<=u_.s.tier;if(r.innerHTML=`
      <div>
        <div class="lvl">${t.name}</div>
        <div class="lim">${t.note}</div>
      </div>
      <div class="price">${n===0?`—`:df(t.price)}</div>`,i){let e=document.createElement(`span`);e.className=`state`,e.textContent=n===u_.s.tier?`Aktiv`:`Gekauft`,r.appendChild(e)}else{let e=E_(n===u_.s.tier+1?`Kaufen`:`Gesperrt`,()=>{u_.buyTier(n)?(d_.win(!0),b_(`${t.name} freigeschaltet — Rahmen ${df(t.limit)}`),W_(),__()):b_(`Nicht genug Guthaben für diese Stufe`)},{primary:n===u_.s.tier+1,disabled:n!==u_.s.tier+1||u_.s.balance<t.price});r.appendChild(e)}e.appendChild(r)})}function G_(){if(u_.s.over)return;u_.s.over=!0,u_.save(),d_.lose();let e=u_.s;$(`over-sub`).textContent=`Ihr Kreditrahmen ist erschöpft. Sie können sich den kleinsten Einsatz (${df(5)}) nicht mehr leisten.`,$(`over-stats`).innerHTML=`
    <div><dt>Kontostand</dt><dd>${df(e.balance)}</dd></div>
    <div><dt>Runden</dt><dd>${e.rounds}</dd></div>
    <div><dt>Höchststand</dt><dd>${df(e.hi)}</dd></div>
    <div><dt>Verlust</dt><dd>${df(Math.max(0,Ff-e.balance))}</dd></div>`,I_($(`over`)),p_.goTo(Pf.menu,2.4)}var K_=hg({scene:r_.scene,camera:r_.camera,host:n_,bounds:{x:16.4,z:13.4}});K_.setFloors({zones:o_.zones,ramps:o_.ramps});var q_=[...i_.colliders,...o_.colliders,...c_.colliders,...l_.colliders,{x0:-2.7,x1:2.7,z0:-1,z1:4.2},{x0:-8.3,x1:-3.9,z0:-.7,z1:2.7},{x0:3.9,x1:8.3,z0:-.7,z1:2.7},{x0:-13.5,x1:-9.7,z0:-11.3,z1:-7.5},{x0:-5.3,x1:5.3,z0:-13,z1:-11.5},{x0:-7.1,x1:-3.3,z0:-7.8,z1:-5},{x0:-15.3,x1:-12.7,z0:7.7,z1:10.3},...P_.map(e=>({x0:e-.72,x1:e+.72,z0:-10.3,z1:-8.9}))];K_.setColliders(q_);var J_=null;function Y_(){if(f1===void 0)return;let e=f1.level>=3;e!==J_&&(J_=e,K_.setColliders(e?q_.filter(e=>!e.vipGate):q_))}var X_=!1,Z_=!1,Q_=!1,$_=null,e1=[];function t1(e,t,n,r,i=0){e1.push({pos:new W(e[0],0,e[1]),radius:t,label:n,action:r,level:i})}function n1(e,t,n,r=0){e1.push({pos:new W(e.pos.x,0,e.pos.z),dynamic:e,radius:e.radius,label:t,action:n,level:r})}var r1={poker:[-14,7.25],billiards:[-5.2,-4.2],roulette:[0,4.35],blackjack:[-6.1,3.5],dice:[6.1,3.5],slots:[11.6,-7.2],slots2:[9.6,-7.2],slots3:[13.6,-7.2],slots4:[15.6,-7.2],wheel:[-11.6,-6.6]};for(let e of A_){if(!e.camera||e.id===`poker-vip`)continue;let t=r1[e.id];if(!t){let[n,,r]=e.camera.pos;t=[n,r+.6]}t1(t,2,e.name,()=>B_(e,{fromWalk:!0}))}t1([0,-10.2],2.4,`Zur Bar`,T1),t1([15.6,0],1.9,`Aufzug`,()=>{let e=K_.floor>2;K_.teleport(15.6,.4,e?0:4.1),d_.elevator?.(),b_(e?`Erdgeschoss`:`Galerie · VIP-Lounge`)});for(let e of a_.list)t1([e.pos.x,e.pos.z],e.radius,e.name,()=>O1(e));for(let e of s_.list)n1(e,e.name,()=>O1(e));function i1(){t_(()=>{K_.teleport(59.3,8.2),K_.setBounds(e_),p1.setArea(`Restaurant · Le Cercle`),d_.door?.()})}function a1(){t_(()=>{K_.teleport(60,18.9),K_.setBounds(e_),p1.setArea(`Hotel · Réception`),d_.door?.()})}function o1(e=7.2,t=-10.2){t_(()=>{K_.teleport(e,t),K_.setBounds($g),p1.setArea(`Haupthalle`),d_.door?.()})}t1([7.2,-10.6],1.9,`Restaurant · Le Cercle`,i1),t1([-3.2,11.2],1.9,`Hotel · Réception`,a1);function s1(e,t,n,r){u_.can(t)?(u_.add(-t),f1.addXp(n),f1.stat(`dinner`),f1.visitArea(`restaurant`),K_.giveGlass(`wine`,7147292),d_.chipStack?.(),b_(r),__()):b_(`Dafür reicht das Guthaben nicht.`)}for(let e of c_.spots)e.kind===`exit`?t1(e.pos,1.5,`Zum Casino`,()=>o1(7.2,-10.2)):e.kind===`table`?t1(e.pos,1.25,`${e.label} · Menü 65 €`,()=>s1(e.label,65,10,`Drei Gänge, eine Flasche, ein guter Abend.`)):e.kind===`bar`?t1(e.pos,1.6,`Bar · Apéritif 18 €`,()=>s1(`Apéritif`,18,4,`Ein Negroni, eiskalt gerührt.`)):e.kind===`pass`&&t1(e.pos,1.5,`Küche · Degustation 34 €`,()=>s1(`Degustation`,34,6,`Vom Pass, noch heiss.`));var c1=new Set;function l1(e){c1.has(e.id)||(u_.can(e.price)?(u_.add(-e.price),c1.add(e.id),f1.addXp(30),f1.stat(`hotel`),f1.visitArea(e.id===`103`?`suite`:`hotel`),d_.win?.(),__(),b_(`Zimmer ${e.id} gebucht — ${e.name}.`)):b_(`Dieses Zimmer liegt über Ihrem Rahmen.`))}function u1(){R_({kicker:`Réception`,title:`Zimmer wählen`,sub:`Die Rechnung läuft über Ihr Spielkonto. Der Schlüssel liegt danach an der Rezeption.`,items:l_.rooms.map(e=>({label:`Zimmer ${e.id} · ${e.name}`,note:c1.has(e.id)?`Gebucht — der Schlüssel ist da`:`Noch frei`,price:c1.has(e.id)?null:e.price,disabled:c1.has(e.id)||!u_.can(e.price),action:()=>l1(e)}))})}t1(l_.reception,2.2,`Rezeption · Zimmer buchen`,u1);for(let e of l_.spots)e.kind===`room`?t1(e.pos,1.5,`Zimmer ${e.id}`,()=>{c1.has(e.id)?(f1.addXp(6),f1.stat(`nacht`),b_(`Zimmer ${e.id} — der Schlüssel passt.`)):u1()}):e.kind===`exit`&&t1(e.pos,1.5,`Zum Casino`,()=>o1(-3.2,11.2));$(`choice-close`).addEventListener(`click`,()=>L_());var d1=o_.vip;t1([d1.table[0],d1.table[1]],1.8,`Privé-Poker`,()=>B_(N_,{fromWalk:!0}),1),t1([d1.service[0],d1.service[1]],1.8,`Champagner · 50 €`,()=>{u_.can(50)?(u_.add(-50),K_.giveGlass(`flute`,0xf7e6bb),f1.addXp(12),f1.stat(`champagner`),b_(`Dom Pérignon, gekühlt auf 8 °C — serviert.`),d_.chipStack?.(),__()):b_(`Für den Champagner fehlt das Guthaben.`)},1);var f1=wg(),p1=Ng({mount:$(`app`),progress:f1,actions:{setQuality(e){r_.setQuality(e),f1.setQuality(e)},setVolume(e,t){d_.setBus?.(e,t)},applyLook(e){K_.applyLook(e),f1.setLook(e)},togglePhoto(e){C1(e)},teleport(e){U_();let t=A_.find(t=>t.id===e);t&&B_(t)}},state:{getPlayerPos:()=>K_.pos,getYaw:()=>K_.yaw}});r_.setQuality(f1.quality);var m1=`casino-look-v2`;function h1(){try{return JSON.parse(localStorage.getItem(m1)||`{}`)||{}}catch{return{}}}var g1=h1(),_1={height:1,build:1,shoulders:1,headW:1,jaw:1,nose:1,skin:`#d9a789`,hairColor:`#1a1210`,outfit:`#101725`,accessory:`keiner`,beard:`keiner`,beardColor:`#1a1210`,...f1.look,...g1};_1.suit&&!_1.outfit&&(_1.outfit=_1.suit);var v1=Ug({mount:$(`app`),look:_1,onChange(e){Object.assign(_1,e),K_.applyLook(_1);try{localStorage.setItem(m1,JSON.stringify(_1))}catch{}}});K_.applyLook(_1),window.addEventListener(`keydown`,e=>{!X_||g_||p_.busy||(e.key===`k`||e.key===`K`)&&(e.preventDefault(),v1.toggle())});var y1=Qg({renderer:r_.renderer,composer:r_.composer,baseRatio:r_.renderer.getPixelRatio(),mount:$(`app`)});K_.onStep=()=>d_.footstep?.(`carpet`);function b1(e,t){return e>45?t>12?{id:`hotel`,label:`Hotel · Réception`}:{id:`restaurant`,label:`Restaurant · Le Cercle`}:K_.floor>2?e<-12.8&&t>-6.2&&t<2?{id:`vip`,label:`VIP · Privé`}:{id:`galerie`,label:`Galerie`}:e>12.2&&e<16.8&&t>6.2?e<14.5?{id:`damen`,label:`Damen`}:{id:`herren`,label:`Herren`}:e<-11.6&&e>-16.8&&t>6.2?{id:`staff`,label:`Staff Only`}:t<-10.4?{id:`bar`,label:`Bar`}:e>8.4&&t<-8?{id:`slots`,label:`Automaten`}:e<-9.2&&t<-7.4?{id:`wheel`,label:`Glücksrad`}:e>-7.6&&e<-2.8&&t>-8.2&&t<-4.8?{id:`billiards`,label:`Billard`}:Math.abs(e)<3.2&&t>-1.2&&t<4.6?{id:`roulette`,label:`Roulette`}:e>-8.4&&e<-3.8&&t>-1.2&&t<3?{id:`blackjack`,label:`Blackjack`}:e>3.8&&e<8.4&&t>-1.2&&t<3?{id:`dice`,label:`Sic Bo`}:{id:`halle`,label:`Haupthalle`}}var x1=`halle`;function S1(){let e=b1(K_.pos.x,K_.pos.z);e.id!==x1&&(x1=e.id,f1.visitArea(e.id)&&f1.addXp(15),p1.setArea(e.label))}function C1(e){$(`app`).classList.toggle(`photo`,e),e?$(`walk-hud`).classList.add(`hidden`):X_&&$(`walk-hud`).classList.remove(`hidden`)}var w1=_g({listEl:$(`drink-list`),store:u_,audio:d_,toast:b_,onDrink(e){K_.giveGlass(e.glass,e.color),b_(`${e.name} · ${df(e.price)} — ${e.fizz}`),f1.stat(`drinks`),f1.addXp(5),f1.visitArea(`bar`),__()}});function T1(){w1.render(),I_($(`drinks`)),d_.click?.()}var E1=0,D1=new Map;function O1(e){let t=(D1.get(e.id)||0)+1;D1.set(e.id,t),e.say?.();let n=t>1&&e.react?e.react():e.line(),r=$(`bubble`);r.innerHTML=`<b>${e.name}</b>${n}`,r.classList.add(`on`),clearTimeout(E1),E1=setTimeout(()=>r.classList.remove(`on`),6500),d_.click?.()}function k1(){let e=null,t=1/0,n=+(K_.floor>2);for(let r of e1){if((r.level??0)!==n)continue;r.dynamic&&(r.pos.x=r.dynamic.pos.x,r.pos.z=r.dynamic.pos.z);let i=(r.pos.x-K_.pos.x)**2+(r.pos.z-K_.pos.z)**2;i<r.radius*r.radius&&i<t&&(t=i,e=r)}if(e===$_)return;$_=e;let r=$(`prompt`);e?($(`prompt-label`).textContent=e.label,r.classList.remove(`hidden`),requestAnimationFrame(()=>r.classList.add(`on`))):(r.classList.remove(`on`),r.classList.add(`hidden`))}function A1(){X_&&$_&&(d_.click?.(),$_.action())}function j1(e){X_!==e&&(X_=e,$(`app`).classList.toggle(`walking`,e),$(`walk-hud`).classList.toggle(`hidden`,!e),$(`btn-walk`).setAttribute(`aria-pressed`,String(e)),e?(L_(),h_=null,Q_=!1,$(`actions`).innerHTML=``,$(`hud`).classList.remove(`hidden`),x_(``),S_(0),K_.enable(Z_?[K_.pos.x,K_.pos.z]:[0,9.2]),Z_=!0,$_=null,x1=`halle`,p1.setWalkMode(!0),S1(),d_.click?.()):(K_.disable(),K_.stand(),p1.setWalkMode(!1),$(`prompt`).classList.remove(`on`),$(`prompt`).classList.add(`hidden`),$(`bubble`).classList.remove(`on`),$_=null))}function M1(){h_?.leave?.(),h_=null,$(`actions`).innerHTML=``,S_(0),j1(!0)}function N1(){D_(),F_(),__(),p_.snap(Pf.menu),$(`btn-menu`).addEventListener(`click`,()=>{d_.click?.(),U_()}),$(`menu-shop`).addEventListener(`click`,()=>{W_(),I_($(`shop`))}),$(`shop-close`).addEventListener(`click`,()=>{I_($(`menu`))}),$(`menu-replay`).addEventListener(`click`,()=>{L_(),P1()}),$(`menu-reset`).addEventListener(`click`,()=>{let e=$(`menu-reset`);e.dataset.arm===`1`?(u_.reset(),A_.forEach(e=>e.reset?.()),e.dataset.arm=``,e.textContent=`Spiel zurücksetzen`,d_.win(),__(),b_(`Neu gestartet mit ${df(Ff)}`),I_($(`menu`))):(e.dataset.arm=`1`,e.textContent=`Wirklich? Nochmal klicken`,setTimeout(()=>{e.dataset.arm=``,e.textContent=`Spiel zurücksetzen`},3500))}),$(`btn-walk`).addEventListener(`click`,()=>j1(!X_)),$(`menu-walk`).addEventListener(`click`,()=>{L_(),j1(!0)}),$(`prompt`).addEventListener(`click`,e=>{e.stopPropagation(),A1()}),$(`drinks-close`).addEventListener(`click`,()=>L_()),$(`over-btn`).addEventListener(`click`,()=>{u_.reset(),A_.forEach(e=>e.reset?.()),L_(),__(),h_=null,p_.goTo(Pf.menu,1.2),I_($(`menu`))}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&(p_.busy?p_.skip():g_&&g_.id!==`over`?X_?L_():U_():h_&&Q_?M1():X_&&p1.open(`settings`)),e.key===` `&&p_.busy&&(e.preventDefault(),p_.skip()),(e.key===`e`||e.key===`E`)&&X_&&(e.preventDefault(),A1()),(e.key===`c`||e.key===`C`)&&X_&&b_(K_.toggleView()===`first`?`Erste Person`:`Dritte Person`),(e.key===`f`||e.key===`F`)&&X_&&!g_&&(K_.sitting?K_.stand():K_.sit()),e.key===` `&&X_&&!p_.busy&&(e.preventDefault(),K_.jump()),e.key!==`f`&&e.key!==`F`||X_||g_||p_.busy||j1(!0)}),n_.addEventListener(`pointerdown`,F1),n_.addEventListener(`pointermove`,L1),window.addEventListener(`pointerdown`,e=>{d_.unlock(),p_.busy&&!e.target.closest(`button`)&&p_.skip()},{capture:!0});let e=$(`loader`);$(`loader-bar`).style.width=`100%`,$(`loader-text`).textContent=`Tische werden gedeckt …`,setTimeout(()=>{e.classList.add(`gone`),setTimeout(()=>e.remove(),1100),u_.s.over?(G_(),I_($(`menu`))):P1()},420),requestAnimationFrame(B1)}async function P1(){if(h_)return;let e=++z_;L_(),$(`hud`).classList.add(`hidden`),await p_.play(Pf.intro,{letterbox:!0}),e===z_&&I_($(`menu`))}function F1(e){X_||(p_.busy?p_.skip():!g_&&h_?.onPointer&&(r_.pointer.copy(pd(e)),r_.raycaster.setFromCamera(r_.pointer,r_.camera),h_.onPointer(r_.raycaster,e)))}var I1=0;function L1(e){if(!h_?.hover||p_.busy||g_)return;let t=performance.now();t-I1<60||(I1=t,r_.pointer.copy(pd(e)),r_.raycaster.setFromCamera(r_.pointer,r_.camera),n_.style.cursor=h_.hover(r_.raycaster)?`pointer`:`default`)}var R1=performance.now(),z1=0;function B1(e){let t=Math.min(.05,(e-R1)/1e3);R1=e,z1+=t,X_?(K_.update(t,z1),k1(),S1(),d_.setListener?.(r_.camera.position,K_.yaw)):p_.update(t),a_.update(t,z1,K_.pos),s_.update?.(t,z1,K_.pos),y1.update?.(t,performance.now()),Y_(),o_.update?.(t),c_.update?.(t,z1),l_.update?.(t,z1),p1.update?.(t);for(let e of A_)e.update?.(t,z1);r_.render(),requestAnimationFrame(B1)}N1(),window.__casino={store:u_,games:A_,director:p_,engine:r_,selectTable:B_,avatar:K_,npcs:a_,rooms:i_,setWalking:j1,upper:o_};