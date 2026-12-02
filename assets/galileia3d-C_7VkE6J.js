import{F as Ar,T as Tc,P as bc,B as Ac}from"./galileiaAnim-B6jm9pWh.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vo="169",Rc=0,ma=1,Cc=2,Ep=1,Tp=2,un=3,vn=0,Fe=1,He=2,Ln=0,yr=1,wa=2,_a=3,va=4,Pc=5,Xn=100,Lc=101,Ic=102,Dc=103,Uc=104,Nc=200,Fc=201,Oc=202,Bc=203,$s=204,js=205,zc=206,Gc=207,Hc=208,Vc=209,kc=210,Wc=211,Xc=212,qc=213,Yc=214,Qs=0,to=1,eo=2,Rr=3,no=4,ro=5,io=6,so=7,ko=0,Kc=1,Zc=2,In=0,Jc=1,$c=2,jc=3,Qc=4,tl=5,el=6,nl=7,bp=300,Cr=301,Pr=302,oo=303,ao=304,es=306,po=1e3,Yn=1001,co=1002,ke=1003,rl=1004,di=1005,Ze=1006,us=1007,Kn=1008,xn=1009,Ap=1010,Rp=1011,Qr=1012,Wo=1013,jn=1014,wn=1015,si=1016,Xo=1017,qo=1018,Lr=1020,Cp=35902,Pp=1021,Lp=1022,nn=1023,Ip=1024,Dp=1025,Er=1026,Ir=1027,Up=1028,Yo=1029,Np=1030,Ko=1031,Zo=1033,Ni=33776,Fi=33777,Oi=33778,Bi=33779,lo=35840,ho=35841,go=35842,uo=35843,fo=36196,mo=37492,wo=37496,_o=37808,vo=37809,xo=37810,Mo=37811,So=37812,yo=37813,Eo=37814,To=37815,bo=37816,Ao=37817,Ro=37818,Co=37819,Po=37820,Lo=37821,zi=36492,Io=36494,Do=36495,Fp=36283,Uo=36284,No=36285,Fo=36286,il=3200,sl=3201,Op=0,ol=1,Pn="",tn="srgb",Nn="srgb-linear",Jo="display-p3",ns="display-p3-linear",Yi="linear",de="srgb",Ki="rec709",Zi="p3",sr=7680,xa=519,al=512,pl=513,cl=514,Bp=515,ll=516,dl=517,hl=518,gl=519,Ma=35044,Sa="300 es",_n=2e3,Ji=2001;class Ur{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fs=Math.PI/180,Oo=180/Math.PI;function Nr(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[r&255]+Ae[r>>8&255]+Ae[r>>16&255]+Ae[r>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Te(r,t,e){return Math.max(t,Math.min(e,r))}function ul(r,t){return(r%t+t)%t}function ms(r,t,e){return(1-e)*r+e*t}function Vr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ue(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,i,s,o,a,p,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,p,c)}set(t,e,n,i,s,o,a,p,c){const l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=s,l[5]=p,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],p=n[6],c=n[1],l=n[4],d=n[7],u=n[2],h=n[5],m=n[8],_=i[0],g=i[3],f=i[6],M=i[1],v=i[4],x=i[7],R=i[2],A=i[5],S=i[8];return s[0]=o*_+a*M+p*R,s[3]=o*g+a*v+p*A,s[6]=o*f+a*x+p*S,s[1]=c*_+l*M+d*R,s[4]=c*g+l*v+d*A,s[7]=c*f+l*x+d*S,s[2]=u*_+h*M+m*R,s[5]=u*g+h*v+m*A,s[8]=u*f+h*x+m*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],p=t[6],c=t[7],l=t[8];return e*o*l-e*a*c-n*s*l+n*a*p+i*s*c-i*o*p}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],p=t[6],c=t[7],l=t[8],d=l*o-a*c,u=a*p-l*s,h=c*s-o*p,m=e*d+n*u+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(i*c-l*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(l*e-i*p)*_,t[5]=(i*s-a*e)*_,t[6]=h*_,t[7]=(n*p-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const p=Math.cos(s),c=Math.sin(s);return this.set(n*p,n*c,-n*(p*o+c*a)+o+t,-i*c,i*p,-i*(-c*o+p*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ws.makeScale(t,e)),this}rotate(t){return this.premultiply(ws.makeRotation(-t)),this}translate(t,e){return this.premultiply(ws.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ws=new Xt;function zp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function $i(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function fl(){const r=$i("canvas");return r.style.display="block",r}const ya={};function Gi(r){r in ya||(ya[r]=!0,console.warn(r))}function ml(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function wl(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _l(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ea=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ta=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),kr={[Nn]:{transfer:Yi,primaries:Ki,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[tn]:{transfer:de,primaries:Ki,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[ns]:{transfer:Yi,primaries:Zi,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(Ta),fromReference:r=>r.applyMatrix3(Ea)},[Jo]:{transfer:de,primaries:Zi,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(Ta),fromReference:r=>r.applyMatrix3(Ea).convertLinearToSRGB()}},vl=new Set([Nn,ns]),ie={enabled:!0,_workingColorSpace:Nn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!vl.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;const n=kr[t].toReference,i=kr[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return kr[r].primaries},getTransfer:function(r){return r===Pn?Yi:kr[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(kr[t].luminanceCoefficients)}};function Tr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function _s(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let or;class xl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{or===void 0&&(or=$i("canvas")),or.width=t.width,or.height=t.height;const n=or.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=or}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$i("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Tr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tr(e[n]/255)*255):e[n]=Tr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ml=0;class Gp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ml++}),this.uuid=Nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(vs(i[o].image)):s.push(vs(i[o]))}else s=vs(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function vs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?xl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sl=0;class Le extends Ur{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=Yn,i=Yn,s=Ze,o=Kn,a=nn,p=xn,c=Le.DEFAULT_ANISOTROPY,l=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sl++}),this.uuid=Nr(),this.name="",this.source=new Gp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=p,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case po:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case po:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=bp;Le.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,i=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const p=t.elements,c=p[0],l=p[4],d=p[8],u=p[1],h=p[5],m=p[9],_=p[2],g=p[6],f=p[10];if(Math.abs(l-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(h+1)/2,R=(f+1)/2,A=(l+u)/4,S=(d+_)/4,b=(m+g)/4;return v>x&&v>R?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=A/n,s=S/n):x>R?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=A/i,s=b/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=S/s,i=b/s),this.set(n,i,s,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-l)*(u-l));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(u-l)/M,this.w=Math.acos((c+h+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yl extends Ur{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Le(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hp extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class El extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fr{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let p=n[i+0],c=n[i+1],l=n[i+2],d=n[i+3];const u=s[o+0],h=s[o+1],m=s[o+2],_=s[o+3];if(a===0){t[e+0]=p,t[e+1]=c,t[e+2]=l,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=h,t[e+2]=m,t[e+3]=_;return}if(d!==_||p!==u||c!==h||l!==m){let g=1-a;const f=p*u+c*h+l*m+d*_,M=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const R=Math.sqrt(v),A=Math.atan2(R,f*M);g=Math.sin(g*A)/R,a=Math.sin(a*A)/R}const x=a*M;if(p=p*g+u*x,c=c*g+h*x,l=l*g+m*x,d=d*g+_*x,g===1-a){const R=1/Math.sqrt(p*p+c*c+l*l+d*d);p*=R,c*=R,l*=R,d*=R}}t[e]=p,t[e+1]=c,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],p=n[i+1],c=n[i+2],l=n[i+3],d=s[o],u=s[o+1],h=s[o+2],m=s[o+3];return t[e]=a*m+l*d+p*h-c*u,t[e+1]=p*m+l*u+c*d-a*h,t[e+2]=c*m+l*h+a*u-p*d,t[e+3]=l*m-a*d-p*u-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,p=Math.sin,c=a(n/2),l=a(i/2),d=a(s/2),u=p(n/2),h=p(i/2),m=p(s/2);switch(o){case"XYZ":this._x=u*l*d+c*h*m,this._y=c*h*d-u*l*m,this._z=c*l*m+u*h*d,this._w=c*l*d-u*h*m;break;case"YXZ":this._x=u*l*d+c*h*m,this._y=c*h*d-u*l*m,this._z=c*l*m-u*h*d,this._w=c*l*d+u*h*m;break;case"ZXY":this._x=u*l*d-c*h*m,this._y=c*h*d+u*l*m,this._z=c*l*m+u*h*d,this._w=c*l*d-u*h*m;break;case"ZYX":this._x=u*l*d-c*h*m,this._y=c*h*d+u*l*m,this._z=c*l*m-u*h*d,this._w=c*l*d+u*h*m;break;case"YZX":this._x=u*l*d+c*h*m,this._y=c*h*d+u*l*m,this._z=c*l*m-u*h*d,this._w=c*l*d-u*h*m;break;case"XZY":this._x=u*l*d-c*h*m,this._y=c*h*d-u*l*m,this._z=c*l*m+u*h*d,this._w=c*l*d+u*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],p=e[9],c=e[2],l=e[6],d=e[10],u=n+a+d;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(l-p)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(l-p)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(p+l)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(p+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,p=e._y,c=e._z,l=e._w;return this._x=n*l+o*a+i*c-s*p,this._y=i*l+o*p+s*a-n*c,this._z=s*l+o*c+n*p-i*a,this._w=o*l-n*a-i*p-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const p=1-a*a;if(p<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const c=Math.sqrt(p),l=Math.atan2(c,a),d=Math.sin((1-e)*l)/c,u=Math.sin(e*l)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ba.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ba.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,p=t.w,c=2*(o*i-a*n),l=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+p*c+o*d-a*l,this.y=n+p*l+a*c-s*d,this.z=i+p*d+s*l-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,p=e.z;return this.x=i*p-s*a,this.y=s*o-n*p,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xs.copy(this).projectOnVector(t),this.sub(xs)}reflect(t){return this.sub(xs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xs=new I,ba=new Fr;class Or{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$e):$e.fromBufferAttribute(s,o),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hi.copy(n.boundingBox)),hi.applyMatrix4(t.matrixWorld),this.union(hi)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),gi.subVectors(this.max,Wr),ar.subVectors(t.a,Wr),pr.subVectors(t.b,Wr),cr.subVectors(t.c,Wr),En.subVectors(pr,ar),Tn.subVectors(cr,pr),On.subVectors(ar,cr);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-On.z,On.y,En.z,0,-En.x,Tn.z,0,-Tn.x,On.z,0,-On.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-On.y,On.x,0];return!Ms(e,ar,pr,cr,gi)||(e=[1,0,0,0,1,0,0,0,1],!Ms(e,ar,pr,cr,gi))?!1:(ui.crossVectors(En,Tn),e=[ui.x,ui.y,ui.z],Ms(e,ar,pr,cr,gi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const cn=[new I,new I,new I,new I,new I,new I,new I,new I],$e=new I,hi=new Or,ar=new I,pr=new I,cr=new I,En=new I,Tn=new I,On=new I,Wr=new I,gi=new I,ui=new I,Bn=new I;function Ms(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Bn.fromArray(r,s);const a=i.x*Math.abs(Bn.x)+i.y*Math.abs(Bn.y)+i.z*Math.abs(Bn.z),p=t.dot(Bn),c=e.dot(Bn),l=n.dot(Bn);if(Math.max(-Math.max(p,c,l),Math.min(p,c,l))>a)return!1}return!0}const Tl=new Or,Xr=new I,Ss=new I;class $o{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Tl.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);const e=Xr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ss.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Ss)),this.expandByPoint(Xr.copy(t.center).sub(Ss))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ln=new I,ys=new I,fi=new I,bn=new I,Es=new I,mi=new I,Ts=new I;class bl{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ys.copy(t).add(e).multiplyScalar(.5),fi.copy(e).sub(t).normalize(),bn.copy(this.origin).sub(ys);const s=t.distanceTo(e)*.5,o=-this.direction.dot(fi),a=bn.dot(this.direction),p=-bn.dot(fi),c=bn.lengthSq(),l=Math.abs(1-o*o);let d,u,h,m;if(l>0)if(d=o*p-a,u=o*a-p,m=s*l,d>=0)if(u>=-m)if(u<=m){const _=1/l;d*=_,u*=_,h=d*(d+o*u+2*a)+u*(o*d+u+2*p)+c}else u=s,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*p)+c;else u=-s,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*p)+c;else u<=-m?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-p),s),h=-d*d+u*(u+2*p)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-p),s),h=u*(u+2*p)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-p),s),h=-d*d+u*(u+2*p)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*p)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ys).addScaledVector(fi,u),h}intersectSphere(t,e){ln.subVectors(t.center,this.origin);const n=ln.dot(this.direction),i=ln.dot(ln)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,p=n+o;return p<0?null:a<0?this.at(p,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,p;const c=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),l>=0?(s=(t.min.y-u.y)*l,o=(t.max.y-u.y)*l):(s=(t.max.y-u.y)*l,o=(t.min.y-u.y)*l),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,p=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,p=(t.min.z-u.z)*d),n>p||a>i)||((a>n||n!==n)&&(n=a),(p<i||i!==i)&&(i=p),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,n,i,s){Es.subVectors(e,t),mi.subVectors(n,t),Ts.crossVectors(Es,mi);let o=this.direction.dot(Ts),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bn.subVectors(this.origin,t);const p=a*this.direction.dot(mi.crossVectors(bn,mi));if(p<0)return null;const c=a*this.direction.dot(Es.cross(bn));if(c<0||p+c>o)return null;const l=-a*bn.dot(Ts);return l<0?null:this.at(l/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,s,o,a,p,c,l,d,u,h,m,_,g){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,p,c,l,d,u,h,m,_,g)}set(t,e,n,i,s,o,a,p,c,l,d,u,h,m,_,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=o,f[9]=a,f[13]=p,f[2]=c,f[6]=l,f[10]=d,f[14]=u,f[3]=h,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/lr.setFromMatrixColumn(t,0).length(),s=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),p=Math.cos(i),c=Math.sin(i),l=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*l,h=o*d,m=a*l,_=a*d;e[0]=p*l,e[4]=-p*d,e[8]=c,e[1]=h+m*c,e[5]=u-_*c,e[9]=-a*p,e[2]=_-u*c,e[6]=m+h*c,e[10]=o*p}else if(t.order==="YXZ"){const u=p*l,h=p*d,m=c*l,_=c*d;e[0]=u+_*a,e[4]=m*a-h,e[8]=o*c,e[1]=o*d,e[5]=o*l,e[9]=-a,e[2]=h*a-m,e[6]=_+u*a,e[10]=o*p}else if(t.order==="ZXY"){const u=p*l,h=p*d,m=c*l,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=m+h*a,e[1]=h+m*a,e[5]=o*l,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*p}else if(t.order==="ZYX"){const u=o*l,h=o*d,m=a*l,_=a*d;e[0]=p*l,e[4]=m*c-h,e[8]=u*c+_,e[1]=p*d,e[5]=_*c+u,e[9]=h*c-m,e[2]=-c,e[6]=a*p,e[10]=o*p}else if(t.order==="YZX"){const u=o*p,h=o*c,m=a*p,_=a*c;e[0]=p*l,e[4]=_-u*d,e[8]=m*d+h,e[1]=d,e[5]=o*l,e[9]=-a*l,e[2]=-c*l,e[6]=h*d+m,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*p,h=o*c,m=a*p,_=a*c;e[0]=p*l,e[4]=-d,e[8]=c*l,e[1]=u*d+_,e[5]=o*l,e[9]=h*d-m,e[2]=m*d-h,e[6]=a*l,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Al,t,Rl)}lookAt(t,e,n){const i=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),An.crossVectors(n,ze),An.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),An.crossVectors(n,ze)),An.normalize(),wi.crossVectors(ze,An),i[0]=An.x,i[4]=wi.x,i[8]=ze.x,i[1]=An.y,i[5]=wi.y,i[9]=ze.y,i[2]=An.z,i[6]=wi.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],p=n[8],c=n[12],l=n[1],d=n[5],u=n[9],h=n[13],m=n[2],_=n[6],g=n[10],f=n[14],M=n[3],v=n[7],x=n[11],R=n[15],A=i[0],S=i[4],b=i[8],L=i[12],w=i[1],y=i[5],F=i[9],U=i[13],D=i[2],H=i[6],N=i[10],Z=i[14],W=i[3],st=i[7],pt=i[11],lt=i[15];return s[0]=o*A+a*w+p*D+c*W,s[4]=o*S+a*y+p*H+c*st,s[8]=o*b+a*F+p*N+c*pt,s[12]=o*L+a*U+p*Z+c*lt,s[1]=l*A+d*w+u*D+h*W,s[5]=l*S+d*y+u*H+h*st,s[9]=l*b+d*F+u*N+h*pt,s[13]=l*L+d*U+u*Z+h*lt,s[2]=m*A+_*w+g*D+f*W,s[6]=m*S+_*y+g*H+f*st,s[10]=m*b+_*F+g*N+f*pt,s[14]=m*L+_*U+g*Z+f*lt,s[3]=M*A+v*w+x*D+R*W,s[7]=M*S+v*y+x*H+R*st,s[11]=M*b+v*F+x*N+R*pt,s[15]=M*L+v*U+x*Z+R*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],p=t[9],c=t[13],l=t[2],d=t[6],u=t[10],h=t[14],m=t[3],_=t[7],g=t[11],f=t[15];return m*(+s*p*d-i*c*d-s*a*u+n*c*u+i*a*h-n*p*h)+_*(+e*p*h-e*c*u+s*o*u-i*o*h+i*c*l-s*p*l)+g*(+e*c*d-e*a*h-s*o*d+n*o*h+s*a*l-n*c*l)+f*(-i*a*l-e*p*d+e*a*u+i*o*d-n*o*u+n*p*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],p=t[6],c=t[7],l=t[8],d=t[9],u=t[10],h=t[11],m=t[12],_=t[13],g=t[14],f=t[15],M=d*g*c-_*u*c+_*p*h-a*g*h-d*p*f+a*u*f,v=m*u*c-l*g*c-m*p*h+o*g*h+l*p*f-o*u*f,x=l*_*c-m*d*c+m*a*h-o*_*h-l*a*f+o*d*f,R=m*d*p-l*_*p-m*a*u+o*_*u+l*a*g-o*d*g,A=e*M+n*v+i*x+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/A;return t[0]=M*S,t[1]=(_*u*s-d*g*s-_*i*h+n*g*h+d*i*f-n*u*f)*S,t[2]=(a*g*s-_*p*s+_*i*c-n*g*c-a*i*f+n*p*f)*S,t[3]=(d*p*s-a*u*s-d*i*c+n*u*c+a*i*h-n*p*h)*S,t[4]=v*S,t[5]=(l*g*s-m*u*s+m*i*h-e*g*h-l*i*f+e*u*f)*S,t[6]=(m*p*s-o*g*s-m*i*c+e*g*c+o*i*f-e*p*f)*S,t[7]=(o*u*s-l*p*s+l*i*c-e*u*c-o*i*h+e*p*h)*S,t[8]=x*S,t[9]=(m*d*s-l*_*s-m*n*h+e*_*h+l*n*f-e*d*f)*S,t[10]=(o*_*s-m*a*s+m*n*c-e*_*c-o*n*f+e*a*f)*S,t[11]=(l*a*s-o*d*s-l*n*c+e*d*c+o*n*h-e*a*h)*S,t[12]=R*S,t[13]=(l*_*i-m*d*i+m*n*u-e*_*u-l*n*g+e*d*g)*S,t[14]=(m*a*i-o*_*i-m*n*p+e*_*p+o*n*g-e*a*g)*S,t[15]=(o*d*i-l*a*i+l*n*p-e*d*p-o*n*u+e*a*u)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,p=t.z,c=s*o,l=s*a;return this.set(c*o+n,c*a-i*p,c*p+i*a,0,c*a+i*p,l*a+n,l*p-i*o,0,c*p-i*a,l*p+i*o,s*p*p+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,p=e._w,c=s+s,l=o+o,d=a+a,u=s*c,h=s*l,m=s*d,_=o*l,g=o*d,f=a*d,M=p*c,v=p*l,x=p*d,R=n.x,A=n.y,S=n.z;return i[0]=(1-(_+f))*R,i[1]=(h+x)*R,i[2]=(m-v)*R,i[3]=0,i[4]=(h-x)*A,i[5]=(1-(u+f))*A,i[6]=(g+M)*A,i[7]=0,i[8]=(m+v)*S,i[9]=(g-M)*S,i[10]=(1-(u+_))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=lr.set(i[0],i[1],i[2]).length();const o=lr.set(i[4],i[5],i[6]).length(),a=lr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],je.copy(this);const c=1/s,l=1/o,d=1/a;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=l,je.elements[5]*=l,je.elements[6]*=l,je.elements[8]*=d,je.elements[9]*=d,je.elements[10]*=d,e.setFromRotationMatrix(je),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=_n){const p=this.elements,c=2*s/(e-t),l=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let h,m;if(a===_n)h=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Ji)h=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return p[0]=c,p[4]=0,p[8]=d,p[12]=0,p[1]=0,p[5]=l,p[9]=u,p[13]=0,p[2]=0,p[6]=0,p[10]=h,p[14]=m,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=_n){const p=this.elements,c=1/(e-t),l=1/(n-i),d=1/(o-s),u=(e+t)*c,h=(n+i)*l;let m,_;if(a===_n)m=(o+s)*d,_=-2*d;else if(a===Ji)m=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return p[0]=2*c,p[4]=0,p[8]=0,p[12]=-u,p[1]=0,p[5]=2*l,p[9]=0,p[13]=-h,p[2]=0,p[6]=0,p[10]=_,p[14]=-m,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const lr=new I,je=new he,Al=new I(0,0,0),Rl=new I(1,1,1),An=new I,wi=new I,ze=new I,Aa=new he,Ra=new Fr;class rn{constructor(t=0,e=0,n=0,i=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],p=i[1],c=i[5],l=i[9],d=i[2],u=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(p,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(p,s));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(p,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ra.setFromEuler(this),this.setFromQuaternion(Ra,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Vp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cl=0;const Ca=new I,dr=new Fr,dn=new he,_i=new I,qr=new I,Pl=new I,Ll=new Fr,Pa=new I(1,0,0),La=new I(0,1,0),Ia=new I(0,0,1),Da={type:"added"},Il={type:"removed"},hr={type:"childadded",child:null},bs={type:"childremoved",child:null};class be extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cl++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new I,e=new rn,n=new Fr,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Xt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Pa,t)}rotateY(t){return this.rotateOnAxis(La,t)}rotateZ(t){return this.rotateOnAxis(Ia,t)}translateOnAxis(t,e){return Ca.copy(t).applyQuaternion(this.quaternion),this.position.add(Ca.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pa,t)}translateY(t){return this.translateOnAxis(La,t)}translateZ(t){return this.translateOnAxis(Ia,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_i.copy(t):_i.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(qr,_i,this.up):dn.lookAt(_i,qr,this.up),this.quaternion.setFromRotationMatrix(dn),i&&(dn.extractRotation(i.matrixWorld),dr.setFromRotationMatrix(dn),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Da),hr.child=t,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Il),bs.child=t,this.dispatchEvent(bs),bs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Da),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,Pl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Ll,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,p){return a[p.uuid]===void 0&&(a[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const p=a.shapes;if(Array.isArray(p))for(let c=0,l=p.length;c<l;c++){const d=p[c];s(t.shapes,d)}else s(t.shapes,p)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let p=0,c=this.material.length;p<c;p++)a.push(s(t.materials,this.material[p]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const p=this.animations[a];i.animations.push(s(t.animations,p))}}if(e){const a=o(t.geometries),p=o(t.materials),c=o(t.textures),l=o(t.images),d=o(t.shapes),u=o(t.skeletons),h=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),p.length>0&&(n.materials=p),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const p=[];for(const c in a){const l=a[c];delete l.metadata,p.push(l)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}be.DEFAULT_UP=new I(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new I,hn=new I,As=new I,gn=new I,gr=new I,ur=new I,Ua=new I,Rs=new I,Cs=new I,Ps=new I,Ls=new ae,Is=new ae,Ds=new ae;class en{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qe.subVectors(t,e),i.cross(Qe);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Qe.subVectors(i,e),hn.subVectors(n,e),As.subVectors(t,e);const o=Qe.dot(Qe),a=Qe.dot(hn),p=Qe.dot(As),c=hn.dot(hn),l=hn.dot(As),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,h=(c*p-a*l)*u,m=(o*l-a*p)*u;return s.set(1-h-m,m,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,n,i,s,o,a,p){return this.getBarycoord(t,e,n,i,gn)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(s,gn.x),p.addScaledVector(o,gn.y),p.addScaledVector(a,gn.z),p)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ls.setScalar(0),Is.setScalar(0),Ds.setScalar(0),Ls.fromBufferAttribute(t,e),Is.fromBufferAttribute(t,n),Ds.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ls,s.x),o.addScaledVector(Is,s.y),o.addScaledVector(Ds,s.z),o}static isFrontFacing(t,e,n,i){return Qe.subVectors(n,e),hn.subVectors(t,e),Qe.cross(hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),Qe.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return en.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;gr.subVectors(i,n),ur.subVectors(s,n),Rs.subVectors(t,n);const p=gr.dot(Rs),c=ur.dot(Rs);if(p<=0&&c<=0)return e.copy(n);Cs.subVectors(t,i);const l=gr.dot(Cs),d=ur.dot(Cs);if(l>=0&&d<=l)return e.copy(i);const u=p*d-l*c;if(u<=0&&p>=0&&l<=0)return o=p/(p-l),e.copy(n).addScaledVector(gr,o);Ps.subVectors(t,s);const h=gr.dot(Ps),m=ur.dot(Ps);if(m>=0&&h<=m)return e.copy(s);const _=h*c-p*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ur,a);const g=l*m-h*d;if(g<=0&&d-l>=0&&h-m>=0)return Ua.subVectors(s,i),a=(d-l)/(d-l+(h-m)),e.copy(i).addScaledVector(Ua,a);const f=1/(g+_+u);return o=_*f,a=u*f,e.copy(n).addScaledVector(gr,o).addScaledVector(ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},vi={h:0,s:0,l:0};function Us(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=ul(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Us(o,s,t+1/3),this.g=Us(o,s,t),this.b=Us(o,s,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=kp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ie.fromWorkingColorSpace(Re.copy(this),t),Math.round(Te(Re.r*255,0,255))*65536+Math.round(Te(Re.g*255,0,255))*256+Math.round(Te(Re.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,i=Re.g,s=Re.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let p,c;const l=(a+o)/2;if(a===o)p=0,c=0;else{const d=o-a;switch(c=l<=.5?d/(o+a):d/(2-o-a),o){case n:p=(i-s)/d+(i<s?6:0);break;case i:p=(s-n)/d+2;break;case s:p=(n-i)/d+4;break}p/=6}return t.h=p,t.s=c,t.l=l,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=tn){ie.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,i=Re.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(vi);const n=ms(Rn.h,vi.h,e),i=ms(Rn.s,vi.s,e),s=ms(Rn.l,vi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new Zt;Zt.NAMES=kp;let Dl=0;class Br extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dl++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=yr,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$s,this.blendDst=js,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$s&&(n.blendSrc=this.blendSrc),this.blendDst!==js&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const p=s[a];delete p.metadata,o.push(p)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wp extends Br{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new I,xi=new it;class We{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ma,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix3(t),this.setXY(e,xi.x,xi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ma&&(t.usage=this.usage),t}}class Xp extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qp extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ul=0;const qe=new he,Ns=new be,fr=new I,Ge=new Or,Yr=new Or,ye=new I;class Se extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ul++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zp(t)?qp:Xp)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return Ns.lookAt(t),Ns.updateMatrix(),this.applyMatrix4(Ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ge.setFromBufferAttribute(s),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(Ge.min,Yr.min),Ge.expandByPoint(ye),ye.addVectors(Ge.max,Yr.max),Ge.expandByPoint(ye)):(Ge.expandByPoint(Yr.min),Ge.expandByPoint(Yr.max))}Ge.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)ye.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],p=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)ye.fromBufferAttribute(a,c),p&&(fr.fromBufferAttribute(t,c),ye.add(fr)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],p=[];for(let b=0;b<n.count;b++)a[b]=new I,p[b]=new I;const c=new I,l=new I,d=new I,u=new it,h=new it,m=new it,_=new I,g=new I;function f(b,L,w){c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,L),d.fromBufferAttribute(n,w),u.fromBufferAttribute(s,b),h.fromBufferAttribute(s,L),m.fromBufferAttribute(s,w),l.sub(c),d.sub(c),h.sub(u),m.sub(u);const y=1/(h.x*m.y-m.x*h.y);isFinite(y)&&(_.copy(l).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(y),g.copy(d).multiplyScalar(h.x).addScaledVector(l,-m.x).multiplyScalar(y),a[b].add(_),a[L].add(_),a[w].add(_),p[b].add(g),p[L].add(g),p[w].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let b=0,L=M.length;b<L;++b){const w=M[b],y=w.start,F=w.count;for(let U=y,D=y+F;U<D;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new I,x=new I,R=new I,A=new I;function S(b){R.fromBufferAttribute(i,b),A.copy(R);const L=a[b];v.copy(L),v.sub(R.multiplyScalar(R.dot(L))).normalize(),x.crossVectors(A,L);const y=x.dot(p[b])<0?-1:1;o.setXYZW(b,v.x,v.y,v.z,y)}for(let b=0,L=M.length;b<L;++b){const w=M[b],y=w.start,F=w.count;for(let U=y,D=y+F;U<D;U+=3)S(t.getX(U+0)),S(t.getX(U+1)),S(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);const i=new I,s=new I,o=new I,a=new I,p=new I,c=new I,l=new I,d=new I;if(t)for(let u=0,h=t.count;u<h;u+=3){const m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),l.subVectors(o,s),d.subVectors(i,s),l.cross(d),a.fromBufferAttribute(n,m),p.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(l),p.add(l),c.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,p.x,p.y,p.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,h=e.count;u<h;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),l.subVectors(o,s),d.subVectors(i,s),l.cross(d),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,p){const c=a.array,l=a.itemSize,d=a.normalized,u=new c.constructor(p.length*l);let h=0,m=0;for(let _=0,g=p.length;_<g;_++){a.isInterleavedBufferAttribute?h=p[_]*a.data.stride+a.offset:h=p[_]*l;for(let f=0;f<l;f++)u[m++]=c[h++]}return new We(u,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,i=this.attributes;for(const a in i){const p=i[a],c=t(p,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const p=[],c=s[a];for(let l=0,d=c.length;l<d;l++){const u=c[l],h=t(u,n);p.push(h)}e.morphAttributes[a]=p}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,p=o.length;a<p;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const c in p)p[c]!==void 0&&(t[c]=p[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const p in n){const c=n[p];t.data.attributes[p]=c.toJSON(t.data)}const i={};let s=!1;for(const p in this.morphAttributes){const c=this.morphAttributes[p],l=[];for(let d=0,u=c.length;d<u;d++){const h=c[d];l.push(h.toJSON(t.data))}l.length>0&&(i[p]=l,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const l=i[c];this.setAttribute(c,l.clone(e))}const s=t.morphAttributes;for(const c in s){const l=[],d=s[c];for(let u=0,h=d.length;u<h;u++)l.push(d[u].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,l=o.length;c<l;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Na=new he,zn=new bl,Mi=new $o,Fa=new I,Si=new I,yi=new I,Ei=new I,Fs=new I,Ti=new I,Oa=new I,bi=new I;class Ne extends be{constructor(t=new Se,e=new Wp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Ti.set(0,0,0);for(let p=0,c=s.length;p<c;p++){const l=a[p],d=s[p];l!==0&&(Fs.fromBufferAttribute(d,t),o?Ti.addScaledVector(Fs,l):Ti.addScaledVector(Fs.sub(e),l))}e.add(Ti)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mi.copy(n.boundingSphere),Mi.applyMatrix4(s),zn.copy(t.ray).recast(t.near),!(Mi.containsPoint(zn.origin)===!1&&(zn.intersectSphere(Mi,Fa)===null||zn.origin.distanceToSquared(Fa)>(t.far-t.near)**2))&&(Na.copy(s).invert(),zn.copy(t.ray).applyMatrix4(Na),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,p=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,d=s.attributes.normal,u=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],f=o[g.materialIndex],M=Math.max(g.start,h.start),v=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let x=M,R=v;x<R;x+=3){const A=a.getX(x),S=a.getX(x+1),b=a.getX(x+2);i=Ai(this,f,t,n,c,l,d,A,S,b),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let g=m,f=_;g<f;g+=3){const M=a.getX(g),v=a.getX(g+1),x=a.getX(g+2);i=Ai(this,o,t,n,c,l,d,M,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(p!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],f=o[g.materialIndex],M=Math.max(g.start,h.start),v=Math.min(p.count,Math.min(g.start+g.count,h.start+h.count));for(let x=M,R=v;x<R;x+=3){const A=x,S=x+1,b=x+2;i=Ai(this,f,t,n,c,l,d,A,S,b),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,h.start),_=Math.min(p.count,h.start+h.count);for(let g=m,f=_;g<f;g+=3){const M=g,v=g+1,x=g+2;i=Ai(this,o,t,n,c,l,d,M,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Nl(r,t,e,n,i,s,o,a){let p;if(t.side===Fe?p=n.intersectTriangle(o,s,i,!0,a):p=n.intersectTriangle(i,s,o,t.side===vn,a),p===null)return null;bi.copy(a),bi.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(bi);return c<e.near||c>e.far?null:{distance:c,point:bi.clone(),object:r}}function Ai(r,t,e,n,i,s,o,a,p,c){r.getVertexPosition(a,Si),r.getVertexPosition(p,yi),r.getVertexPosition(c,Ei);const l=Nl(r,t,e,n,Si,yi,Ei,Oa);if(l){const d=new I;en.getBarycoord(Oa,Si,yi,Ei,d),i&&(l.uv=en.getInterpolatedAttribute(i,a,p,c,d,new it)),s&&(l.uv1=en.getInterpolatedAttribute(s,a,p,c,d,new it)),o&&(l.normal=en.getInterpolatedAttribute(o,a,p,c,d,new I),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const u={a,b:p,c,normal:new I,materialIndex:0};en.getNormal(Si,yi,Ei,u.normal),l.face=u,l.barycoord=d}return l}class Gt extends Se{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const p=[],c=[],l=[],d=[];let u=0,h=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(p),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(d,2));function m(_,g,f,M,v,x,R,A,S,b,L){const w=x/S,y=R/b,F=x/2,U=R/2,D=A/2,H=S+1,N=b+1;let Z=0,W=0;const st=new I;for(let pt=0;pt<N;pt++){const lt=pt*y-U;for(let Ht=0;Ht<H;Ht++){const zt=Ht*w-F;st[_]=zt*M,st[g]=lt*v,st[f]=D,c.push(st.x,st.y,st.z),st[_]=0,st[g]=0,st[f]=A>0?1:-1,l.push(st.x,st.y,st.z),d.push(Ht/S),d.push(1-pt/b),Z+=1}}for(let pt=0;pt<b;pt++)for(let lt=0;lt<S;lt++){const Ht=u+lt+H*pt,zt=u+lt+H*(pt+1),K=u+(lt+1)+H*(pt+1),et=u+(lt+1)+H*pt;p.push(Ht,zt,et),p.push(zt,K,et),W+=6}a.addGroup(h,W,L),h+=W,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Dr(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Pe(r){const t={};for(let e=0;e<r.length;e++){const n=Dr(r[e]);for(const i in n)t[i]=n[i]}return t}function Fl(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Yp(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Ol={clone:Dr,merge:Pe};var Bl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Br{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bl,this.fragmentShader=zl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=Fl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kp extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=_n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new I,Ba=new it,za=new it;class Ke extends Kp{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,Ba,za),e.subVectors(za,Ba)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const p=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/p,e-=o.offsetY*n/c,i*=o.width/p,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mr=-90,wr=1;class Gl extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ke(mr,wr,t,e);i.layers=this.layers,this.add(i);const s=new Ke(mr,wr,t,e);s.layers=this.layers,this.add(s);const o=new Ke(mr,wr,t,e);o.layers=this.layers,this.add(o);const a=new Ke(mr,wr,t,e);a.layers=this.layers,this.add(a);const p=new Ke(mr,wr,t,e);p.layers=this.layers,this.add(p);const c=new Ke(mr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,p]=e;for(const c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,p,c,l]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,p),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,l),t.setRenderTarget(d,u,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Zp extends Le{constructor(t,e,n,i,s,o,a,p,c,l){t=t!==void 0?t:[],e=e!==void 0?e:Cr,super(t,e,n,i,s,o,a,p,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hl extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Zp(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gt(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Ln});s.uniforms.tEquirect.value=e;const o=new Ne(i,s),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=Ze),new Gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const Os=new I,Vl=new I,kl=new Xt;class kn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Os.subVectors(n,e).cross(Vl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Os),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kl.getNormalMatrix(t),i=this.coplanarPoint(Os).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gn=new $o,Ri=new I;class jo{constructor(t=new kn,e=new kn,n=new kn,i=new kn,s=new kn,o=new kn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],p=i[3],c=i[4],l=i[5],d=i[6],u=i[7],h=i[8],m=i[9],_=i[10],g=i[11],f=i[12],M=i[13],v=i[14],x=i[15];if(n[0].setComponents(p-s,u-c,g-h,x-f).normalize(),n[1].setComponents(p+s,u+c,g+h,x+f).normalize(),n[2].setComponents(p+o,u+l,g+m,x+M).normalize(),n[3].setComponents(p-o,u-l,g-m,x-M).normalize(),n[4].setComponents(p-a,u-d,g-_,x-v).normalize(),e===_n)n[5].setComponents(p+a,u+d,g+_,x+v).normalize();else if(e===Ji)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){return Gn.center.set(0,0,0),Gn.radius=.7071067811865476,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ri.x=i.normal.x>0?t.max.x:t.min.x,Ri.y=i.normal.y>0?t.max.y:t.min.y,Ri.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ri)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jp(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Wl(r){const t=new WeakMap;function e(a,p){const c=a.array,l=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(p,u),r.bufferData(p,c,l),a.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,p,c){const l=p.array,d=p.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,l);else{d.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<d.length;h++){const m=d[u],_=d[h];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let h=0,m=d.length;h<m;h++){const _=d[h];r.bufferSubData(c,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}p.clearUpdateRanges()}p.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const p=t.get(a);p&&(r.deleteBuffer(p.buffer),t.delete(a))}function o(a,p){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,p));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,p),c.version=a.version}}return{get:i,remove:s,update:o}}class nr extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),p=Math.floor(i),c=a+1,l=p+1,d=t/a,u=e/p,h=[],m=[],_=[],g=[];for(let f=0;f<l;f++){const M=f*u-o;for(let v=0;v<c;v++){const x=v*d-s;m.push(x,-M,0),_.push(0,0,1),g.push(v/a),g.push(1-f/p)}}for(let f=0;f<p;f++)for(let M=0;M<a;M++){const v=M+c*f,x=M+c*(f+1),R=M+1+c*(f+1),A=M+1+c*f;h.push(v,x,A),h.push(x,R,A)}this.setIndex(h),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.width,t.height,t.widthSegments,t.heightSegments)}}var Xl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ql=`#ifdef USE_ALPHAHASH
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
#endif`,Yl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$l=`#ifdef USE_AOMAP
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
#endif`,jl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ql=`#ifdef USE_BATCHING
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
#endif`,td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ud=`#define PI 3.141592653589793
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
} // validated`,fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Md="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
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
}`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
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
#endif`,kd=`struct PhysicalMaterial {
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
}`,Wd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,th=`#if defined( USE_POINTS_UV )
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
#endif`,eh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ih=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oh=`#ifdef USE_MORPHTARGETS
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
#endif`,ah=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ph=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ch=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gh=`#ifdef USE_NORMALMAP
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
#endif`,uh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_h=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Th=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Ah=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ch=`float getShadowMask() {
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
}`,Ph=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lh=`#ifdef USE_SKINNING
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
#endif`,Ih=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dh=`#ifdef USE_SKINNING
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
#endif`,Uh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bh=`#ifdef USE_TRANSMISSION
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
#endif`,zh=`#ifdef USE_TRANSMISSION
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
#endif`,Gh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xh=`uniform sampler2D t2D;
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
}`,qh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jh=`#include <common>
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
}`,$h=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jh=`#define DISTANCE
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
}`,Qh=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,wg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,Mg=`uniform vec3 color;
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
}`,Sg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Xl,alphahash_pars_fragment:ql,alphamap_fragment:Yl,alphamap_pars_fragment:Kl,alphatest_fragment:Zl,alphatest_pars_fragment:Jl,aomap_fragment:$l,aomap_pars_fragment:jl,batching_pars_vertex:Ql,batching_vertex:td,begin_vertex:ed,beginnormal_vertex:nd,bsdfs:rd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:od,clipping_planes_pars_fragment:ad,clipping_planes_pars_vertex:pd,clipping_planes_vertex:cd,color_fragment:ld,color_pars_fragment:dd,color_pars_vertex:hd,color_vertex:gd,common:ud,cube_uv_reflection_fragment:fd,defaultnormal_vertex:md,displacementmap_pars_vertex:wd,displacementmap_vertex:_d,emissivemap_fragment:vd,emissivemap_pars_fragment:xd,colorspace_fragment:Md,colorspace_pars_fragment:Sd,envmap_fragment:yd,envmap_common_pars_fragment:Ed,envmap_pars_fragment:Td,envmap_pars_vertex:bd,envmap_physical_pars_fragment:Od,envmap_vertex:Ad,fog_vertex:Rd,fog_pars_vertex:Cd,fog_fragment:Pd,fog_pars_fragment:Ld,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Dd,lights_lambert_fragment:Ud,lights_lambert_pars_fragment:Nd,lights_pars_begin:Fd,lights_toon_fragment:Bd,lights_toon_pars_fragment:zd,lights_phong_fragment:Gd,lights_phong_pars_fragment:Hd,lights_physical_fragment:Vd,lights_physical_pars_fragment:kd,lights_fragment_begin:Wd,lights_fragment_maps:Xd,lights_fragment_end:qd,logdepthbuf_fragment:Yd,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:Jd,map_fragment:$d,map_pars_fragment:jd,map_particle_fragment:Qd,map_particle_pars_fragment:th,metalnessmap_fragment:eh,metalnessmap_pars_fragment:nh,morphinstance_vertex:rh,morphcolor_vertex:ih,morphnormal_vertex:sh,morphtarget_pars_vertex:oh,morphtarget_vertex:ah,normal_fragment_begin:ph,normal_fragment_maps:ch,normal_pars_fragment:lh,normal_pars_vertex:dh,normal_vertex:hh,normalmap_pars_fragment:gh,clearcoat_normal_fragment_begin:uh,clearcoat_normal_fragment_maps:fh,clearcoat_pars_fragment:mh,iridescence_pars_fragment:wh,opaque_fragment:_h,packing:vh,premultiplied_alpha_fragment:xh,project_vertex:Mh,dithering_fragment:Sh,dithering_pars_fragment:yh,roughnessmap_fragment:Eh,roughnessmap_pars_fragment:Th,shadowmap_pars_fragment:bh,shadowmap_pars_vertex:Ah,shadowmap_vertex:Rh,shadowmask_pars_fragment:Ch,skinbase_vertex:Ph,skinning_pars_vertex:Lh,skinning_vertex:Ih,skinnormal_vertex:Dh,specularmap_fragment:Uh,specularmap_pars_fragment:Nh,tonemapping_fragment:Fh,tonemapping_pars_fragment:Oh,transmission_fragment:Bh,transmission_pars_fragment:zh,uv_pars_fragment:Gh,uv_pars_vertex:Hh,uv_vertex:Vh,worldpos_vertex:kh,background_vert:Wh,background_frag:Xh,backgroundCube_vert:qh,backgroundCube_frag:Yh,cube_vert:Kh,cube_frag:Zh,depth_vert:Jh,depth_frag:$h,distanceRGBA_vert:jh,distanceRGBA_frag:Qh,equirect_vert:tg,equirect_frag:eg,linedashed_vert:ng,linedashed_frag:rg,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:og,meshlambert_frag:ag,meshmatcap_vert:pg,meshmatcap_frag:cg,meshnormal_vert:lg,meshnormal_frag:dg,meshphong_vert:hg,meshphong_frag:gg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:mg,meshtoon_frag:wg,points_vert:_g,points_frag:vg,shadow_vert:xg,shadow_frag:Mg,sprite_vert:Sg,sprite_frag:yg},ut={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},on={basic:{uniforms:Pe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Pe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Pe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Pe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Pe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Pe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Pe([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Pe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Pe([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Pe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Pe([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Pe([ut.common,ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Pe([ut.lights,ut.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};on.physical={uniforms:Pe([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Ci={r:0,b:0,g:0},Hn=new rn,Eg=new he;function Tg(r,t,e,n,i,s,o){const a=new Zt(0);let p=s===!0?0:1,c,l,d=null,u=0,h=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const x=m(M);x===null?f(a,p):x&&x.isColor&&(f(x,1),v=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(M,v){const x=m(v);x&&(x.isCubeTexture||x.mapping===es)?(l===void 0&&(l=new Ne(new Gt(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Dr(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Hn.copy(v.backgroundRotation),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(Hn)),l.material.toneMapped=ie.getTransfer(x.colorSpace)!==de,(d!==x||u!==x.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,h=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new nr(2,2),new Un({name:"BackgroundMaterial",uniforms:Dr(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ie.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,h=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,v){M.getRGB(Ci,Yp(r)),n.buffers.color.setClear(Ci.r,Ci.g,Ci.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),p=v,f(a,p)},getClearAlpha:function(){return p},setClearAlpha:function(M){p=M,f(a,p)},render:_,addToRenderList:g}}function bg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(w,y,F,U,D){let H=!1;const N=d(U,F,y);s!==N&&(s=N,c(s.object)),H=h(w,U,F,D),H&&m(w,U,F,D),D!==null&&t.update(D,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(w,y,F,U),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function p(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function l(w){return r.deleteVertexArray(w)}function d(w,y,F){const U=F.wireframe===!0;let D=n[w.id];D===void 0&&(D={},n[w.id]=D);let H=D[y.id];H===void 0&&(H={},D[y.id]=H);let N=H[U];return N===void 0&&(N=u(p()),H[U]=N),N}function u(w){const y=[],F=[],U=[];for(let D=0;D<e;D++)y[D]=0,F[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:F,attributeDivisors:U,object:w,attributes:{},index:null}}function h(w,y,F,U){const D=s.attributes,H=y.attributes;let N=0;const Z=F.getAttributes();for(const W in Z)if(Z[W].location>=0){const pt=D[W];let lt=H[W];if(lt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor)),pt===void 0||pt.attribute!==lt||lt&&pt.data!==lt.data)return!0;N++}return s.attributesNum!==N||s.index!==U}function m(w,y,F,U){const D={},H=y.attributes;let N=0;const Z=F.getAttributes();for(const W in Z)if(Z[W].location>=0){let pt=H[W];pt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(pt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(pt=w.instanceColor));const lt={};lt.attribute=pt,pt&&pt.data&&(lt.data=pt.data),D[W]=lt,N++}s.attributes=D,s.attributesNum=N,s.index=U}function _(){const w=s.newAttributes;for(let y=0,F=w.length;y<F;y++)w[y]=0}function g(w){f(w,0)}function f(w,y){const F=s.newAttributes,U=s.enabledAttributes,D=s.attributeDivisors;F[w]=1,U[w]===0&&(r.enableVertexAttribArray(w),U[w]=1),D[w]!==y&&(r.vertexAttribDivisor(w,y),D[w]=y)}function M(){const w=s.newAttributes,y=s.enabledAttributes;for(let F=0,U=y.length;F<U;F++)y[F]!==w[F]&&(r.disableVertexAttribArray(F),y[F]=0)}function v(w,y,F,U,D,H,N){N===!0?r.vertexAttribIPointer(w,y,F,D,H):r.vertexAttribPointer(w,y,F,U,D,H)}function x(w,y,F,U){_();const D=U.attributes,H=F.getAttributes(),N=y.defaultAttributeValues;for(const Z in H){const W=H[Z];if(W.location>=0){let st=D[Z];if(st===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(st=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(st=w.instanceColor)),st!==void 0){const pt=st.normalized,lt=st.itemSize,Ht=t.get(st);if(Ht===void 0)continue;const zt=Ht.buffer,K=Ht.type,et=Ht.bytesPerElement,ft=K===r.INT||K===r.UNSIGNED_INT||st.gpuType===Wo;if(st.isInterleavedBufferAttribute){const ct=st.data,It=ct.stride,Dt=st.offset;if(ct.isInstancedInterleavedBuffer){for(let Vt=0;Vt<W.locationSize;Vt++)f(W.location+Vt,ct.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)g(W.location+Vt);r.bindBuffer(r.ARRAY_BUFFER,zt);for(let Vt=0;Vt<W.locationSize;Vt++)v(W.location+Vt,lt/W.locationSize,K,pt,It*et,(Dt+lt/W.locationSize*Vt)*et,ft)}else{if(st.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)f(W.location+ct,st.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ct=0;ct<W.locationSize;ct++)g(W.location+ct);r.bindBuffer(r.ARRAY_BUFFER,zt);for(let ct=0;ct<W.locationSize;ct++)v(W.location+ct,lt/W.locationSize,K,pt,lt*et,lt/W.locationSize*ct*et,ft)}}else if(N!==void 0){const pt=N[Z];if(pt!==void 0)switch(pt.length){case 2:r.vertexAttrib2fv(W.location,pt);break;case 3:r.vertexAttrib3fv(W.location,pt);break;case 4:r.vertexAttrib4fv(W.location,pt);break;default:r.vertexAttrib1fv(W.location,pt)}}}}M()}function R(){b();for(const w in n){const y=n[w];for(const F in y){const U=y[F];for(const D in U)l(U[D].object),delete U[D];delete y[F]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const y=n[w.id];for(const F in y){const U=y[F];for(const D in U)l(U[D].object),delete U[D];delete y[F]}delete n[w.id]}function S(w){for(const y in n){const F=n[y];if(F[w.id]===void 0)continue;const U=F[w.id];for(const D in U)l(U[D].object),delete U[D];delete F[w.id]}}function b(){L(),o=!0,s!==i&&(s=i,c(s.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:b,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function Ag(r,t,e){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,d){d!==0&&(r.drawArraysInstanced(n,c,l,d),e.update(l,n,d))}function a(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let h=0;for(let m=0;m<d;m++)h+=l[m];e.update(h,n,1)}function p(c,l,d,u){if(d===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)o(c[m],l[m],u[m]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,l,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=l[_];for(let _=0;_<u.length;_++)e.update(m,n,u[_])}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=p}function Rg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==nn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const b=S===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==xn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==wn&&!b)}function p(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const l=p(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const S=t.get("EXT_clip_control");S.clipControlEXT(S.LOWER_LEFT_EXT,S.ZERO_TO_ONE_EXT)}const h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:p,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:A}}function Cg(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new kn,a=new Xt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const h=d.length!==0||u||n!==0||i;return i=u,n=d.length,h},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=l(d,u,0)},this.setState=function(d,u,h){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,f=r.get(d);if(!i||m===null||m.length===0||s&&!g)s?l(null):c();else{const M=s?0:n,v=M*4;let x=f.clippingState||null;p.value=x,x=l(m,u,v,h);for(let R=0;R!==v;++R)x[R]=e[R];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){p.value!==e&&(p.value=e,p.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(d,u,h,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=p.value,m!==!0||g===null){const f=h+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,x=h;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}p.value=g,p.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Pg(r){let t=new WeakMap;function e(o,a){return a===oo?o.mapping=Cr:a===ao&&(o.mapping=Pr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===oo||a===ao)if(t.has(o)){const p=t.get(o).texture;return e(p,o.mapping)}else{const p=o.image;if(p&&p.height>0){const c=new Hl(p.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const p=t.get(a);p!==void 0&&(t.delete(a),p.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Qo extends Kp{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,p=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=l*this.view.offsetY,p=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Mr=4,Ga=[.125,.215,.35,.446,.526,.582],qn=20,Bs=new Qo,Ha=new Zt;let zs=null,Gs=0,Hs=0,Vs=!1;const Wn=(1+Math.sqrt(5))/2,_r=1/Wn,Va=[new I(-Wn,_r,0),new I(Wn,_r,0),new I(-_r,0,Wn),new I(_r,0,Wn),new I(0,Wn,-_r),new I(0,Wn,_r),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){zs=this._renderer.getRenderTarget(),Gs=this._renderer.getActiveCubeFace(),Hs=this._renderer.getActiveMipmapLevel(),Vs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zs,Gs,Hs),this._renderer.xr.enabled=Vs,t.scissorTest=!1,Pi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zs=this._renderer.getRenderTarget(),Gs=this._renderer.getActiveCubeFace(),Hs=this._renderer.getActiveMipmapLevel(),Vs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:si,format:nn,colorSpace:Nn,depthBuffer:!1},i=Wa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wa(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(s)),this._blurMaterial=Ig(s,t,e)}return i}_compileMaterial(t){const e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Bs)}_sceneToCubeUV(t,e,n,i){const a=new Ke(90,1,e,n),p=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,u=l.toneMapping;l.getClearColor(Ha),l.toneMapping=In,l.autoClear=!1;const h=new Wp({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),m=new Ne(new Gt,h);let _=!1;const g=t.background;g?g.isColor&&(h.color.copy(g),t.background=null,_=!0):(h.color.copy(Ha),_=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(a.up.set(0,p[f],0),a.lookAt(c[f],0,0)):M===1?(a.up.set(0,0,p[f]),a.lookAt(0,c[f],0)):(a.up.set(0,p[f],0),a.lookAt(0,0,c[f]));const v=this._cubeSize;Pi(i,M*v,f>2?v:0,v,v),l.setRenderTarget(i),_&&l.render(m,a),l.render(t,a)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=u,l.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Cr||t.mapping===Pr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xa());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const p=this._cubeSize;Pi(e,0,0,3*p,2*p),n.setRenderTarget(e),n.render(o,Bs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Va[(i-s-1)%Va.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const p=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,d=new Ne(this._lodPlanes[i],c),u=c.uniforms,h=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*qn-1),_=s/m,g=isFinite(s)?1+Math.floor(l*_):qn;g>qn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qn}`);const f=[];let M=0;for(let S=0;S<qn;++S){const b=S/_,L=Math.exp(-b*b/2);f.push(L),S===0?M+=L:S<g&&(M+=2*L)}for(let S=0;S<f.length;S++)f[S]=f[S]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;const x=this._sizeLods[i],R=3*x*(i>v-Mr?i-v+Mr:0),A=4*(this._cubeSize-x);Pi(e,R,A,3*x,2*x),p.setRenderTarget(e),p.render(d,Bs)}}function Lg(r){const t=[],e=[],n=[];let i=r;const s=r-Mr+1+Ga.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let p=1/a;o>r-Mr?p=Ga[o-r+Mr-1]:o===0&&(p=0),n.push(p);const c=1/(a-2),l=-c,d=1+c,u=[l,l,d,l,d,d,l,l,d,d,l,d],h=6,m=6,_=3,g=2,f=1,M=new Float32Array(_*m*h),v=new Float32Array(g*m*h),x=new Float32Array(f*m*h);for(let A=0;A<h;A++){const S=A%3*2/3-1,b=A>2?0:-1,L=[S,b,0,S+2/3,b,0,S+2/3,b+1,0,S,b,0,S+2/3,b+1,0,S,b+1,0];M.set(L,_*m*A),v.set(u,g*m*A);const w=[A,A,A,A,A,A];x.set(w,f*m*A)}const R=new Se;R.setAttribute("position",new We(M,_)),R.setAttribute("uv",new We(v,g)),R.setAttribute("faceIndex",new We(x,f)),t.push(R),i>Mr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wa(r,t,e){const n=new Qn(r,t,e);return n.texture.mapping=es,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pi(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Ig(r,t,e){const n=new Float32Array(qn),i=new I(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ta(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Xa(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ta(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function qa(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function ta(){return`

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
	`}function Dg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const p=a.mapping,c=p===oo||p===ao,l=p===Cr||p===Pr;if(c||l){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ka(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return c&&h&&h.height>0||l&&h&&i(h)?(e===null&&(e=new ka(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let p=0;const c=6;for(let l=0;l<c;l++)a[l]!==void 0&&p++;return p===c}function s(a){const p=a.target;p.removeEventListener("dispose",s);const c=t.get(p);c!==void 0&&(t.delete(p),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ug(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Gi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ng(r,t,e,n){const i={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const _=u.morphAttributes[m];for(let g=0,f=_.length;g<f;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete i[u.id];const h=s.get(u);h&&(t.remove(h),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function p(d){const u=d.attributes;for(const m in u)t.update(u[m],r.ARRAY_BUFFER);const h=d.morphAttributes;for(const m in h){const _=h[m];for(let g=0,f=_.length;g<f;g++)t.update(_[g],r.ARRAY_BUFFER)}}function c(d){const u=[],h=d.index,m=d.attributes.position;let _=0;if(h!==null){const M=h.array;_=h.version;for(let v=0,x=M.length;v<x;v+=3){const R=M[v+0],A=M[v+1],S=M[v+2];u.push(R,A,A,S,S,R)}}else if(m!==void 0){const M=m.array;_=m.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const R=v+0,A=v+1,S=v+2;u.push(R,A,A,S,S,R)}}else return;const g=new(zp(u)?qp:Xp)(u,1);g.version=_;const f=s.get(d);f&&t.remove(f),s.set(d,g)}function l(d){const u=s.get(d);if(u){const h=d.index;h!==null&&u.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:p,getWireframeAttribute:l}}function Fg(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function p(u,h){r.drawElements(n,h,s,u*o),e.update(h,n,1)}function c(u,h,m){m!==0&&(r.drawElementsInstanced(n,h,s,u*o,m),e.update(h,n,m))}function l(u,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,m);let g=0;for(let f=0;f<m;f++)g+=h[f];e.update(g,n,1)}function d(u,h,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<u.length;f++)c(u[f]/o,h[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,s,u,0,_,0,m);let f=0;for(let M=0;M<m;M++)f+=h[M];for(let M=0;M<_.length;M++)e.update(f,n,_[M])}}this.setMode=i,this.setIndex=a,this.render=p,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function Og(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Bg(r,t,e){const n=new WeakMap,i=new ae;function s(o,a,p){const c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let L=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;h===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*R*4*d),S=new Hp(A,x,R,d);S.type=wn,S.needsUpdate=!0;const b=v*4;for(let w=0;w<d;w++){const y=g[w],F=f[w],U=M[w],D=x*R*4*w;for(let H=0;H<y.count;H++){const N=H*b;h===!0&&(i.fromBufferAttribute(y,H),A[D+N+0]=i.x,A[D+N+1]=i.y,A[D+N+2]=i.z,A[D+N+3]=0),m===!0&&(i.fromBufferAttribute(F,H),A[D+N+4]=i.x,A[D+N+5]=i.y,A[D+N+6]=i.z,A[D+N+7]=0),_===!0&&(i.fromBufferAttribute(U,H),A[D+N+8]=i.x,A[D+N+9]=i.y,A[D+N+10]=i.z,A[D+N+11]=U.itemSize===4?i.w:1)}}u={count:d,texture:S,size:new it(x,R)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];const m=a.morphTargetsRelative?1:1-h;p.getUniforms().setValue(r,"morphTargetBaseInfluence",m),p.getUniforms().setValue(r,"morphTargetInfluences",c)}p.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),p.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function zg(r,t,e,n){let i=new WeakMap;function s(p){const c=n.render.frame,l=p.geometry,d=t.get(p,l);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),p.isInstancedMesh&&(p.hasEventListener("dispose",a)===!1&&p.addEventListener("dispose",a),i.get(p)!==c&&(e.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&e.update(p.instanceColor,r.ARRAY_BUFFER),i.set(p,c))),p.isSkinnedMesh){const u=p.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(p){const c=p.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class $p extends Le{constructor(t,e,n,i,s,o,a,p,c,l=Er){if(l!==Er&&l!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Er&&(n=jn),n===void 0&&l===Ir&&(n=Lr),super(null,i,s,o,a,p,l,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ke,this.minFilter=p!==void 0?p:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const jp=new Le,Ya=new $p(1,1),Qp=new Hp,tc=new El,ec=new Zp,Ka=[],Za=[],Ja=new Float32Array(16),$a=new Float32Array(9),ja=new Float32Array(4);function zr(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Ka[i];if(s===void 0&&(s=new Float32Array(i),Ka[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function xe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Me(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function rs(r,t){let e=Za[t];e===void 0&&(e=new Int32Array(t),Za[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Gg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Hg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;r.uniform2fv(this.addr,t),Me(e,t)}}function Vg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;r.uniform3fv(this.addr,t),Me(e,t)}}function kg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;r.uniform4fv(this.addr,t),Me(e,t)}}function Wg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;ja.set(n),r.uniformMatrix2fv(this.addr,!1,ja),Me(e,n)}}function Xg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;$a.set(n),r.uniformMatrix3fv(this.addr,!1,$a),Me(e,n)}}function qg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;Ja.set(n),r.uniformMatrix4fv(this.addr,!1,Ja),Me(e,n)}}function Yg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Kg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;r.uniform2iv(this.addr,t),Me(e,t)}}function Zg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;r.uniform3iv(this.addr,t),Me(e,t)}}function Jg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;r.uniform4iv(this.addr,t),Me(e,t)}}function $g(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function jg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;r.uniform2uiv(this.addr,t),Me(e,t)}}function Qg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;r.uniform3uiv(this.addr,t),Me(e,t)}}function tu(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;r.uniform4uiv(this.addr,t),Me(e,t)}}function eu(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Ya.compareFunction=Bp,s=Ya):s=jp,e.setTexture2D(t||s,i)}function nu(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||tc,i)}function ru(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ec,i)}function iu(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Qp,i)}function su(r){switch(r){case 5126:return Gg;case 35664:return Hg;case 35665:return Vg;case 35666:return kg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Kg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return $g;case 36294:return jg;case 36295:return Qg;case 36296:return tu;case 35678:case 36198:case 36298:case 36306:case 35682:return eu;case 35679:case 36299:case 36307:return nu;case 35680:case 36300:case 36308:case 36293:return ru;case 36289:case 36303:case 36311:case 36292:return iu}}function ou(r,t){r.uniform1fv(this.addr,t)}function au(r,t){const e=zr(t,this.size,2);r.uniform2fv(this.addr,e)}function pu(r,t){const e=zr(t,this.size,3);r.uniform3fv(this.addr,e)}function cu(r,t){const e=zr(t,this.size,4);r.uniform4fv(this.addr,e)}function lu(r,t){const e=zr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function du(r,t){const e=zr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function hu(r,t){const e=zr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function gu(r,t){r.uniform1iv(this.addr,t)}function uu(r,t){r.uniform2iv(this.addr,t)}function fu(r,t){r.uniform3iv(this.addr,t)}function mu(r,t){r.uniform4iv(this.addr,t)}function wu(r,t){r.uniform1uiv(this.addr,t)}function _u(r,t){r.uniform2uiv(this.addr,t)}function vu(r,t){r.uniform3uiv(this.addr,t)}function xu(r,t){r.uniform4uiv(this.addr,t)}function Mu(r,t,e){const n=this.cache,i=t.length,s=rs(e,i);xe(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||jp,s[o])}function Su(r,t,e){const n=this.cache,i=t.length,s=rs(e,i);xe(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||tc,s[o])}function yu(r,t,e){const n=this.cache,i=t.length,s=rs(e,i);xe(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ec,s[o])}function Eu(r,t,e){const n=this.cache,i=t.length,s=rs(e,i);xe(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Qp,s[o])}function Tu(r){switch(r){case 5126:return ou;case 35664:return au;case 35665:return pu;case 35666:return cu;case 35674:return lu;case 35675:return du;case 35676:return hu;case 5124:case 35670:return gu;case 35667:case 35671:return uu;case 35668:case 35672:return fu;case 35669:case 35673:return mu;case 5125:return wu;case 36294:return _u;case 36295:return vu;case 36296:return xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Mu;case 35679:case 36299:case 36307:return Su;case 35680:case 36300:case 36308:case 36293:return yu;case 36289:case 36303:case 36311:case 36292:return Eu}}class bu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=su(e.type)}}class Au{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tu(e.type)}}class Ru{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const ks=/(\w+)(\])?(\[|\.)?/g;function Qa(r,t){r.seq.push(t),r.map[t.id]=t}function Cu(r,t,e){const n=r.name,i=n.length;for(ks.lastIndex=0;;){const s=ks.exec(n),o=ks.lastIndex;let a=s[1];const p=s[2]==="]",c=s[3];if(p&&(a=a|0),c===void 0||c==="["&&o+2===i){Qa(e,c===void 0?new bu(a,r,t):new Au(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Ru(a),Qa(e,d)),e=d}}}class Hi{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Cu(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],p=n[a.id];p.needsUpdate!==!1&&a.setValue(t,p.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function tp(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Pu=37297;let Lu=0;function Iu(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Du(r){const t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(r);let n;switch(t===e?n="":t===Zi&&e===Ki?n="LinearDisplayP3ToLinearSRGB":t===Ki&&e===Zi&&(n="LinearSRGBToLinearDisplayP3"),r){case Nn:case ns:return[n,"LinearTransferOETF"];case tn:case Jo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function ep(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Iu(r.getShaderSource(t),o)}else return i}function Uu(r,t){const e=Du(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Nu(r,t){let e;switch(t){case Jc:e="Linear";break;case $c:e="Reinhard";break;case jc:e="Cineon";break;case Qc:e="ACESFilmic";break;case el:e="AgX";break;case nl:e="Neutral";break;case tl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Li=new I;function Fu(){ie.getLuminanceCoefficients(Li);const r=Li.x.toFixed(4),t=Li.y.toFixed(4),e=Li.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ou(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function Bu(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zu(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Zr(r){return r!==""}function np(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rp(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bo(r){return r.replace(Gu,Vu)}const Hu=new Map;function Vu(r,t){let e=Wt[t];if(e===void 0){const n=Hu.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bo(e)}const ku=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(r){return r.replace(ku,Wu)}function Wu(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function sp(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xu(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ep?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Tp?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function qu(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Cr:case Pr:t="ENVMAP_TYPE_CUBE";break;case es:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yu(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Pr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ku(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ko:t="ENVMAP_BLENDING_MULTIPLY";break;case Kc:t="ENVMAP_BLENDING_MIX";break;case Zc:t="ENVMAP_BLENDING_ADD";break}return t}function Zu(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ju(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const p=Xu(e),c=qu(e),l=Yu(e),d=Ku(e),u=Zu(e),h=Ou(e),m=Bu(s),_=i.createProgram();let g,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zr).join(`
`),f.length>0&&(f+=`
`)):(g=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+p:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),f=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+p:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Wt.tonemapping_pars_fragment:"",e.toneMapping!==In?Nu("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Uu("linearToOutputTexel",e.outputColorSpace),Fu(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),o=Bo(o),o=np(o,e),o=rp(o,e),a=Bo(a),a=np(a,e),a=rp(a,e),o=ip(o),a=ip(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=M+g+o,x=M+f+a,R=tp(i,i.VERTEX_SHADER,v),A=tp(i,i.FRAGMENT_SHADER,x);i.attachShader(_,R),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(y){if(r.debug.checkShaderErrors){const F=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(R).trim(),D=i.getShaderInfoLog(A).trim();let H=!0,N=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,R,A);else{const Z=ep(i,R,"vertex"),W=ep(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+F+`
`+Z+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||D==="")&&(N=!1);N&&(y.diagnostics={runnable:H,programLog:F,vertexShader:{log:U,prefix:g},fragmentShader:{log:D,prefix:f}})}i.deleteShader(R),i.deleteShader(A),b=new Hi(i,_),L=zu(i,_)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let L;this.getAttributes=function(){return L===void 0&&S(this),L};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,Pu)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lu++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}let $u=0;class ju{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Qu(t),e.set(t,n)),n}}class Qu{constructor(t){this.id=$u++,this.code=t,this.usedTimes=0}}function tf(r,t,e,n,i,s,o){const a=new Vp,p=new ju,c=new Set,l=[],d=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,h=i.vertexTextures;let m=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function f(w,y,F,U,D){const H=U.fog,N=D.geometry,Z=w.isMeshStandardMaterial?U.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||Z),st=W&&W.mapping===es?W.image.height:null,pt=_[w.type];w.precision!==null&&(m=i.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const lt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ht=lt!==void 0?lt.length:0;let zt=0;N.morphAttributes.position!==void 0&&(zt=1),N.morphAttributes.normal!==void 0&&(zt=2),N.morphAttributes.color!==void 0&&(zt=3);let K,et,ft,ct;if(pt){const De=on[pt];K=De.vertexShader,et=De.fragmentShader}else K=w.vertexShader,et=w.fragmentShader,p.update(w),ft=p.getVertexShaderID(w),ct=p.getFragmentShaderID(w);const It=r.getRenderTarget(),Dt=D.isInstancedMesh===!0,Vt=D.isBatchedMesh===!0,Kt=!!w.map,j=!!w.matcap,P=!!W,dt=!!w.aoMap,at=!!w.lightMap,nt=!!w.bumpMap,ht=!!w.normalMap,Pt=!!w.displacementMap,vt=!!w.emissiveMap,C=!!w.metalnessMap,E=!!w.roughnessMap,V=w.anisotropy>0,J=w.clearcoat>0,Q=w.dispersion>0,$=w.iridescence>0,At=w.sheen>0,gt=w.transmission>0,yt=V&&!!w.anisotropyMap,jt=J&&!!w.clearcoatMap,rt=J&&!!w.clearcoatNormalMap,Et=J&&!!w.clearcoatRoughnessMap,Ot=$&&!!w.iridescenceMap,Bt=$&&!!w.iridescenceThicknessMap,Tt=At&&!!w.sheenColorMap,Qt=At&&!!w.sheenRoughnessMap,kt=!!w.specularMap,ce=!!w.specularColorMap,O=!!w.specularIntensityMap,xt=gt&&!!w.transmissionMap,Y=gt&&!!w.thicknessMap,tt=!!w.gradientMap,wt=!!w.alphaMap,Mt=w.alphaTest>0,te=!!w.alphaHash,me=!!w.extensions;let Ie=In;w.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(Ie=r.toneMapping);const ee={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:K,fragmentShader:et,defines:w.defines,customVertexShaderID:ft,customFragmentShaderID:ct,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Vt,batchingColor:Vt&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:It===null?r.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Nn,alphaToCoverage:!!w.alphaToCoverage,map:Kt,matcap:j,envMap:P,envMapMode:P&&W.mapping,envMapCubeUVHeight:st,aoMap:dt,lightMap:at,bumpMap:nt,normalMap:ht,displacementMap:h&&Pt,emissiveMap:vt,normalMapObjectSpace:ht&&w.normalMapType===ol,normalMapTangentSpace:ht&&w.normalMapType===Op,metalnessMap:C,roughnessMap:E,anisotropy:V,anisotropyMap:yt,clearcoat:J,clearcoatMap:jt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Et,dispersion:Q,iridescence:$,iridescenceMap:Ot,iridescenceThicknessMap:Bt,sheen:At,sheenColorMap:Tt,sheenRoughnessMap:Qt,specularMap:kt,specularColorMap:ce,specularIntensityMap:O,transmission:gt,transmissionMap:xt,thicknessMap:Y,gradientMap:tt,opaque:w.transparent===!1&&w.blending===yr&&w.alphaToCoverage===!1,alphaMap:wt,alphaTest:Mt,alphaHash:te,combine:w.combine,mapUv:Kt&&g(w.map.channel),aoMapUv:dt&&g(w.aoMap.channel),lightMapUv:at&&g(w.lightMap.channel),bumpMapUv:nt&&g(w.bumpMap.channel),normalMapUv:ht&&g(w.normalMap.channel),displacementMapUv:Pt&&g(w.displacementMap.channel),emissiveMapUv:vt&&g(w.emissiveMap.channel),metalnessMapUv:C&&g(w.metalnessMap.channel),roughnessMapUv:E&&g(w.roughnessMap.channel),anisotropyMapUv:yt&&g(w.anisotropyMap.channel),clearcoatMapUv:jt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:rt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&g(w.sheenRoughnessMap.channel),specularMapUv:kt&&g(w.specularMap.channel),specularColorMapUv:ce&&g(w.specularColorMap.channel),specularIntensityMapUv:O&&g(w.specularIntensityMap.channel),transmissionMapUv:xt&&g(w.transmissionMap.channel),thicknessMapUv:Y&&g(w.thicknessMap.channel),alphaMapUv:wt&&g(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ht||V),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Kt||wt),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:u,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Kt&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===de,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===He,flipSided:w.side===Fe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:me&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&w.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function M(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)y.push(F),y.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(v(y,w),x(y,w),y.push(r.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function v(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function x(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.alphaToCoverage&&a.enable(20),w.push(a.mask)}function R(w){const y=_[w.type];let F;if(y){const U=on[y];F=Ol.clone(U.uniforms)}else F=w.uniforms;return F}function A(w,y){let F;for(let U=0,D=l.length;U<D;U++){const H=l[U];if(H.cacheKey===y){F=H,++F.usedTimes;break}}return F===void 0&&(F=new Ju(r,y,w,s),l.push(F)),F}function S(w){if(--w.usedTimes===0){const y=l.indexOf(w);l[y]=l[l.length-1],l.pop(),w.destroy()}}function b(w){p.remove(w)}function L(){p.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:R,acquireProgram:A,releaseProgram:S,releaseShaderCache:b,programs:l,dispose:L}}function ef(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,p){r.get(o)[a]=p}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function nf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function op(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ap(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,h,m,_,g){let f=r[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:h,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},r[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=h,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=_,f.group=g),t++,f}function a(d,u,h,m,_,g){const f=o(d,u,h,m,_,g);h.transmission>0?n.push(f):h.transparent===!0?i.push(f):e.push(f)}function p(d,u,h,m,_,g){const f=o(d,u,h,m,_,g);h.transmission>0?n.unshift(f):h.transparent===!0?i.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||nf),n.length>1&&n.sort(u||op),i.length>1&&i.sort(u||op)}function l(){for(let d=t,u=r.length;d<u;d++){const h=r[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:p,finish:l,sort:c}}function rf(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new ap,r.set(n,[o])):i>=s.length?(o=new ap,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function sf(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Zt};break;case"SpotLight":e={position:new I,direction:new I,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function of(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let af=0;function pf(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function cf(r){const t=new sf,e=of(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,s=new he,o=new he;function a(c){let l=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let h=0,m=0,_=0,g=0,f=0,M=0,v=0,x=0,R=0,A=0,S=0;c.sort(pf);for(let L=0,w=c.length;L<w;L++){const y=c[L],F=y.color,U=y.intensity,D=y.distance,H=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)l+=F.r*U,d+=F.g*U,u+=F.b*U;else if(y.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(y.sh.coefficients[N],U);S++}else if(y.isDirectionalLight){const N=t.get(y);if(N.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const Z=y.shadow,W=e.get(y);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=H,n.directionalShadowMatrix[h]=y.shadow.matrix,M++}n.directional[h]=N,h++}else if(y.isSpotLight){const N=t.get(y);N.position.setFromMatrixPosition(y.matrixWorld),N.color.copy(F).multiplyScalar(U),N.distance=D,N.coneCos=Math.cos(y.angle),N.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),N.decay=y.decay,n.spot[_]=N;const Z=y.shadow;if(y.map&&(n.spotLightMap[R]=y.map,R++,Z.updateMatrices(y),y.castShadow&&A++),n.spotLightMatrix[_]=Z.matrix,y.castShadow){const W=e.get(y);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=H,x++}_++}else if(y.isRectAreaLight){const N=t.get(y);N.color.copy(F).multiplyScalar(U),N.halfWidth.set(y.width*.5,0,0),N.halfHeight.set(0,y.height*.5,0),n.rectArea[g]=N,g++}else if(y.isPointLight){const N=t.get(y);if(N.color.copy(y.color).multiplyScalar(y.intensity),N.distance=y.distance,N.decay=y.decay,y.castShadow){const Z=y.shadow,W=e.get(y);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=y.shadow.matrix,v++}n.point[m]=N,m++}else if(y.isHemisphereLight){const N=t.get(y);N.skyColor.copy(y.color).multiplyScalar(U),N.groundColor.copy(y.groundColor).multiplyScalar(U),n.hemi[f]=N,f++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=u;const b=n.hash;(b.directionalLength!==h||b.pointLength!==m||b.spotLength!==_||b.rectAreaLength!==g||b.hemiLength!==f||b.numDirectionalShadows!==M||b.numPointShadows!==v||b.numSpotShadows!==x||b.numSpotMaps!==R||b.numLightProbes!==S)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,b.directionalLength=h,b.pointLength=m,b.spotLength=_,b.rectAreaLength=g,b.hemiLength=f,b.numDirectionalShadows=M,b.numPointShadows=v,b.numSpotShadows=x,b.numSpotMaps=R,b.numLightProbes=S,n.version=af++)}function p(c,l){let d=0,u=0,h=0,m=0,_=0;const g=l.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const v=c[f];if(v.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(v.isSpotLight){const x=n.spot[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),h++}else if(v.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:p,state:n}}function pp(r){const t=new cf(r),e=[],n=[];function i(l){c.camera=l,e.length=0,n.length=0}function s(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function p(l){t.setupView(e,l)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:p,pushLight:s,pushShadow:o}}function lf(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new pp(r),t.set(i,[a])):s>=o.length?(a=new pp(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class df extends Br{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=il,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hf extends Br{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const gf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uf=`uniform sampler2D shadow_pass;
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
}`;function ff(r,t,e){let n=new jo;const i=new it,s=new it,o=new ae,a=new df({depthPacking:sl}),p=new hf,c={},l=e.maxTextureSize,d={[vn]:Fe,[Fe]:vn,[He]:He},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:gf,fragmentShader:uf}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const m=new Se;m.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ne(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ep;let f=this.type;this.render=function(A,S,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const L=r.getRenderTarget(),w=r.getActiveCubeFace(),y=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Ln),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=f!==un&&this.type===un,D=f===un&&this.type!==un;for(let H=0,N=A.length;H<N;H++){const Z=A[H],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const st=W.getFrameExtents();if(i.multiply(st),s.copy(W.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(s.x=Math.floor(l/st.x),i.x=s.x*st.x,W.mapSize.x=s.x),i.y>l&&(s.y=Math.floor(l/st.y),i.y=s.y*st.y,W.mapSize.y=s.y)),W.map===null||U===!0||D===!0){const lt=this.type!==un?{minFilter:ke,magFilter:ke}:{};W.map!==null&&W.map.dispose(),W.map=new Qn(i.x,i.y,lt),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const pt=W.getViewportCount();for(let lt=0;lt<pt;lt++){const Ht=W.getViewport(lt);o.set(s.x*Ht.x,s.y*Ht.y,s.x*Ht.z,s.y*Ht.w),F.viewport(o),W.updateMatrices(Z,lt),n=W.getFrustum(),x(S,b,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===un&&M(W,b),W.needsUpdate=!1}f=this.type,g.needsUpdate=!1,r.setRenderTarget(L,w,y)};function M(A,S){const b=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Qn(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(S,null,b,u,_,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(S,null,b,h,_,null)}function v(A,S,b,L){let w=null;const y=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(y!==void 0)w=y;else if(w=b.isPointLight===!0?p:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const F=w.uuid,U=S.uuid;let D=c[F];D===void 0&&(D={},c[F]=D);let H=D[U];H===void 0&&(H=w.clone(),D[U]=H,S.addEventListener("dispose",R)),w=H}if(w.visible=S.visible,w.wireframe=S.wireframe,L===un?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:d[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=r.properties.get(w);F.light=b}return w}function x(A,S,b,L,w){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===un)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const U=t.update(A),D=A.material;if(Array.isArray(D)){const H=U.groups;for(let N=0,Z=H.length;N<Z;N++){const W=H[N],st=D[W.materialIndex];if(st&&st.visible){const pt=v(A,st,L,w);A.onBeforeShadow(r,A,S,b,U,pt,W),r.renderBufferDirect(b,null,U,pt,A,W),A.onAfterShadow(r,A,S,b,U,pt,W)}}}else if(D.visible){const H=v(A,D,L,w);A.onBeforeShadow(r,A,S,b,U,H,null),r.renderBufferDirect(b,null,U,H,A,null),A.onAfterShadow(r,A,S,b,U,H,null)}}const F=A.children;for(let U=0,D=F.length;U<D;U++)x(F[U],S,b,L,w)}function R(A){A.target.removeEventListener("dispose",R);for(const b in c){const L=c[b],w=A.target.uuid;w in L&&(L[w].dispose(),delete L[w])}}}const mf={[Qs]:to,[eo]:io,[no]:so,[Rr]:ro,[to]:Qs,[io]:eo,[so]:no,[ro]:Rr};function wf(r){function t(){let O=!1;const xt=new ae;let Y=null;const tt=new ae(0,0,0,0);return{setMask:function(wt){Y!==wt&&!O&&(r.colorMask(wt,wt,wt,wt),Y=wt)},setLocked:function(wt){O=wt},setClear:function(wt,Mt,te,me,Ie){Ie===!0&&(wt*=me,Mt*=me,te*=me),xt.set(wt,Mt,te,me),tt.equals(xt)===!1&&(r.clearColor(wt,Mt,te,me),tt.copy(xt))},reset:function(){O=!1,Y=null,tt.set(-1,0,0,0)}}}function e(){let O=!1,xt=!1,Y=null,tt=null,wt=null;return{setReversed:function(Mt){xt=Mt},setTest:function(Mt){Mt?ft(r.DEPTH_TEST):ct(r.DEPTH_TEST)},setMask:function(Mt){Y!==Mt&&!O&&(r.depthMask(Mt),Y=Mt)},setFunc:function(Mt){if(xt&&(Mt=mf[Mt]),tt!==Mt){switch(Mt){case Qs:r.depthFunc(r.NEVER);break;case to:r.depthFunc(r.ALWAYS);break;case eo:r.depthFunc(r.LESS);break;case Rr:r.depthFunc(r.LEQUAL);break;case no:r.depthFunc(r.EQUAL);break;case ro:r.depthFunc(r.GEQUAL);break;case io:r.depthFunc(r.GREATER);break;case so:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}tt=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){wt!==Mt&&(r.clearDepth(Mt),wt=Mt)},reset:function(){O=!1,Y=null,tt=null,wt=null}}}function n(){let O=!1,xt=null,Y=null,tt=null,wt=null,Mt=null,te=null,me=null,Ie=null;return{setTest:function(ee){O||(ee?ft(r.STENCIL_TEST):ct(r.STENCIL_TEST))},setMask:function(ee){xt!==ee&&!O&&(r.stencilMask(ee),xt=ee)},setFunc:function(ee,De,pn){(Y!==ee||tt!==De||wt!==pn)&&(r.stencilFunc(ee,De,pn),Y=ee,tt=De,wt=pn)},setOp:function(ee,De,pn){(Mt!==ee||te!==De||me!==pn)&&(r.stencilOp(ee,De,pn),Mt=ee,te=De,me=pn)},setLocked:function(ee){O=ee},setClear:function(ee){Ie!==ee&&(r.clearStencil(ee),Ie=ee)},reset:function(){O=!1,xt=null,Y=null,tt=null,wt=null,Mt=null,te=null,me=null,Ie=null}}}const i=new t,s=new e,o=new n,a=new WeakMap,p=new WeakMap;let c={},l={},d=new WeakMap,u=[],h=null,m=!1,_=null,g=null,f=null,M=null,v=null,x=null,R=null,A=new Zt(0,0,0),S=0,b=!1,L=null,w=null,y=null,F=null,U=null;const D=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,N=0;const Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=N>=1):Z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=N>=2);let W=null,st={};const pt=r.getParameter(r.SCISSOR_BOX),lt=r.getParameter(r.VIEWPORT),Ht=new ae().fromArray(pt),zt=new ae().fromArray(lt);function K(O,xt,Y,tt){const wt=new Uint8Array(4),Mt=r.createTexture();r.bindTexture(O,Mt),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let te=0;te<Y;te++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(xt,0,r.RGBA,1,1,tt,0,r.RGBA,r.UNSIGNED_BYTE,wt):r.texImage2D(xt+te,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,wt);return Mt}const et={};et[r.TEXTURE_2D]=K(r.TEXTURE_2D,r.TEXTURE_2D,1),et[r.TEXTURE_CUBE_MAP]=K(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[r.TEXTURE_2D_ARRAY]=K(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),et[r.TEXTURE_3D]=K(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ft(r.DEPTH_TEST),s.setFunc(Rr),at(!1),nt(ma),ft(r.CULL_FACE),P(Ln);function ft(O){c[O]!==!0&&(r.enable(O),c[O]=!0)}function ct(O){c[O]!==!1&&(r.disable(O),c[O]=!1)}function It(O,xt){return l[O]!==xt?(r.bindFramebuffer(O,xt),l[O]=xt,O===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=xt),O===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=xt),!0):!1}function Dt(O,xt){let Y=u,tt=!1;if(O){Y=d.get(xt),Y===void 0&&(Y=[],d.set(xt,Y));const wt=O.textures;if(Y.length!==wt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let Mt=0,te=wt.length;Mt<te;Mt++)Y[Mt]=r.COLOR_ATTACHMENT0+Mt;Y.length=wt.length,tt=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,tt=!0);tt&&r.drawBuffers(Y)}function Vt(O){return h!==O?(r.useProgram(O),h=O,!0):!1}const Kt={[Xn]:r.FUNC_ADD,[Lc]:r.FUNC_SUBTRACT,[Ic]:r.FUNC_REVERSE_SUBTRACT};Kt[Dc]=r.MIN,Kt[Uc]=r.MAX;const j={[Nc]:r.ZERO,[Fc]:r.ONE,[Oc]:r.SRC_COLOR,[$s]:r.SRC_ALPHA,[kc]:r.SRC_ALPHA_SATURATE,[Hc]:r.DST_COLOR,[zc]:r.DST_ALPHA,[Bc]:r.ONE_MINUS_SRC_COLOR,[js]:r.ONE_MINUS_SRC_ALPHA,[Vc]:r.ONE_MINUS_DST_COLOR,[Gc]:r.ONE_MINUS_DST_ALPHA,[Wc]:r.CONSTANT_COLOR,[Xc]:r.ONE_MINUS_CONSTANT_COLOR,[qc]:r.CONSTANT_ALPHA,[Yc]:r.ONE_MINUS_CONSTANT_ALPHA};function P(O,xt,Y,tt,wt,Mt,te,me,Ie,ee){if(O===Ln){m===!0&&(ct(r.BLEND),m=!1);return}if(m===!1&&(ft(r.BLEND),m=!0),O!==Pc){if(O!==_||ee!==b){if((g!==Xn||v!==Xn)&&(r.blendEquation(r.FUNC_ADD),g=Xn,v=Xn),ee)switch(O){case yr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case wa:r.blendFunc(r.ONE,r.ONE);break;case _a:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case va:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case yr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case wa:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case _a:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case va:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}f=null,M=null,x=null,R=null,A.set(0,0,0),S=0,_=O,b=ee}return}wt=wt||xt,Mt=Mt||Y,te=te||tt,(xt!==g||wt!==v)&&(r.blendEquationSeparate(Kt[xt],Kt[wt]),g=xt,v=wt),(Y!==f||tt!==M||Mt!==x||te!==R)&&(r.blendFuncSeparate(j[Y],j[tt],j[Mt],j[te]),f=Y,M=tt,x=Mt,R=te),(me.equals(A)===!1||Ie!==S)&&(r.blendColor(me.r,me.g,me.b,Ie),A.copy(me),S=Ie),_=O,b=!1}function dt(O,xt){O.side===He?ct(r.CULL_FACE):ft(r.CULL_FACE);let Y=O.side===Fe;xt&&(Y=!Y),at(Y),O.blending===yr&&O.transparent===!1?P(Ln):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),i.setMask(O.colorWrite);const tt=O.stencilWrite;o.setTest(tt),tt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ft(r.SAMPLE_ALPHA_TO_COVERAGE):ct(r.SAMPLE_ALPHA_TO_COVERAGE)}function at(O){L!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),L=O)}function nt(O){O!==Rc?(ft(r.CULL_FACE),O!==w&&(O===ma?r.cullFace(r.BACK):O===Cc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ct(r.CULL_FACE),w=O}function ht(O){O!==y&&(H&&r.lineWidth(O),y=O)}function Pt(O,xt,Y){O?(ft(r.POLYGON_OFFSET_FILL),(F!==xt||U!==Y)&&(r.polygonOffset(xt,Y),F=xt,U=Y)):ct(r.POLYGON_OFFSET_FILL)}function vt(O){O?ft(r.SCISSOR_TEST):ct(r.SCISSOR_TEST)}function C(O){O===void 0&&(O=r.TEXTURE0+D-1),W!==O&&(r.activeTexture(O),W=O)}function E(O,xt,Y){Y===void 0&&(W===null?Y=r.TEXTURE0+D-1:Y=W);let tt=st[Y];tt===void 0&&(tt={type:void 0,texture:void 0},st[Y]=tt),(tt.type!==O||tt.texture!==xt)&&(W!==Y&&(r.activeTexture(Y),W=Y),r.bindTexture(O,xt||et[O]),tt.type=O,tt.texture=xt)}function V(){const O=st[W];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(O){Ht.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Ht.copy(O))}function Tt(O){zt.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),zt.copy(O))}function Qt(O,xt){let Y=p.get(xt);Y===void 0&&(Y=new WeakMap,p.set(xt,Y));let tt=Y.get(O);tt===void 0&&(tt=r.getUniformBlockIndex(xt,O.name),Y.set(O,tt))}function kt(O,xt){const tt=p.get(xt).get(O);a.get(xt)!==tt&&(r.uniformBlockBinding(xt,tt,O.__bindingPointIndex),a.set(xt,tt))}function ce(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},W=null,st={},l={},d=new WeakMap,u=[],h=null,m=!1,_=null,g=null,f=null,M=null,v=null,x=null,R=null,A=new Zt(0,0,0),S=0,b=!1,L=null,w=null,y=null,F=null,U=null,Ht.set(0,0,r.canvas.width,r.canvas.height),zt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),o.reset()}return{buffers:{color:i,depth:s,stencil:o},enable:ft,disable:ct,bindFramebuffer:It,drawBuffers:Dt,useProgram:Vt,setBlending:P,setMaterial:dt,setFlipSided:at,setCullFace:nt,setLineWidth:ht,setPolygonOffset:Pt,setScissorTest:vt,activeTexture:C,bindTexture:E,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:Et,texImage3D:Ot,updateUBOMapping:Qt,uniformBlockBinding:kt,texStorage2D:jt,texStorage3D:rt,texSubImage2D:$,texSubImage3D:At,compressedTexSubImage2D:gt,compressedTexSubImage3D:yt,scissor:Bt,viewport:Tt,reset:ce}}function cp(r,t,e,n){const i=_f(n);switch(e){case Pp:return r*t;case Ip:return r*t;case Dp:return r*t*2;case Up:return r*t/i.components*i.byteLength;case Yo:return r*t/i.components*i.byteLength;case Np:return r*t*2/i.components*i.byteLength;case Ko:return r*t*2/i.components*i.byteLength;case Lp:return r*t*3/i.components*i.byteLength;case nn:return r*t*4/i.components*i.byteLength;case Zo:return r*t*4/i.components*i.byteLength;case Ni:case Fi:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Oi:case Bi:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ho:case uo:return Math.max(r,16)*Math.max(t,8)/4;case lo:case go:return Math.max(r,8)*Math.max(t,8)/2;case fo:case mo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case wo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Po:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case zi:case Io:case Do:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Fp:case Uo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case No:case Fo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _f(r){switch(r){case xn:case Ap:return{byteLength:1,components:1};case Qr:case Rp:case si:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case jn:case Wo:case wn:return{byteLength:4,components:1};case Cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function vf(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,l=new WeakMap;let d;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return h?new OffscreenCanvas(C,E):$i("canvas")}function _(C,E,V){let J=1;const Q=vt(C);if((Q.width>V||Q.height>V)&&(J=V/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(J*Q.width),At=Math.floor(J*Q.height);d===void 0&&(d=m($,At));const gt=E?m($,At):d;return gt.width=$,gt.height=At,gt.getContext("2d").drawImage(C,0,0,$,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+At+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function g(C){return C.generateMipmaps&&C.minFilter!==ke&&C.minFilter!==Ze}function f(C){r.generateMipmap(C)}function M(C,E,V,J,Q=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=E;if(E===r.RED&&(V===r.FLOAT&&($=r.R32F),V===r.HALF_FLOAT&&($=r.R16F),V===r.UNSIGNED_BYTE&&($=r.R8)),E===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.R8UI),V===r.UNSIGNED_SHORT&&($=r.R16UI),V===r.UNSIGNED_INT&&($=r.R32UI),V===r.BYTE&&($=r.R8I),V===r.SHORT&&($=r.R16I),V===r.INT&&($=r.R32I)),E===r.RG&&(V===r.FLOAT&&($=r.RG32F),V===r.HALF_FLOAT&&($=r.RG16F),V===r.UNSIGNED_BYTE&&($=r.RG8)),E===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RG8UI),V===r.UNSIGNED_SHORT&&($=r.RG16UI),V===r.UNSIGNED_INT&&($=r.RG32UI),V===r.BYTE&&($=r.RG8I),V===r.SHORT&&($=r.RG16I),V===r.INT&&($=r.RG32I)),E===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGB8UI),V===r.UNSIGNED_SHORT&&($=r.RGB16UI),V===r.UNSIGNED_INT&&($=r.RGB32UI),V===r.BYTE&&($=r.RGB8I),V===r.SHORT&&($=r.RGB16I),V===r.INT&&($=r.RGB32I)),E===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGBA8UI),V===r.UNSIGNED_SHORT&&($=r.RGBA16UI),V===r.UNSIGNED_INT&&($=r.RGBA32UI),V===r.BYTE&&($=r.RGBA8I),V===r.SHORT&&($=r.RGBA16I),V===r.INT&&($=r.RGBA32I)),E===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),E===r.RGBA){const At=Q?Yi:ie.getTransfer(J);V===r.FLOAT&&($=r.RGBA32F),V===r.HALF_FLOAT&&($=r.RGBA16F),V===r.UNSIGNED_BYTE&&($=At===de?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(C,E){let V;return C?E===null||E===jn||E===Lr?V=r.DEPTH24_STENCIL8:E===wn?V=r.DEPTH32F_STENCIL8:E===Qr&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===jn||E===Lr?V=r.DEPTH_COMPONENT24:E===wn?V=r.DEPTH_COMPONENT32F:E===Qr&&(V=r.DEPTH_COMPONENT16),V}function x(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==ke&&C.minFilter!==Ze?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){const E=C.target;E.removeEventListener("dispose",R),S(E),E.isVideoTexture&&l.delete(E)}function A(C){const E=C.target;E.removeEventListener("dispose",A),L(E)}function S(C){const E=n.get(C);if(E.__webglInit===void 0)return;const V=C.source,J=u.get(V);if(J){const Q=J[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(C),Object.keys(J).length===0&&u.delete(V)}n.remove(C)}function b(C){const E=n.get(C);r.deleteTexture(E.__webglTexture);const V=C.source,J=u.get(V);delete J[E.__cacheKey],o.memory.textures--}function L(C){const E=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let Q=0;Q<E.__webglFramebuffer[J].length;Q++)r.deleteFramebuffer(E.__webglFramebuffer[J][Q]);else r.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)r.deleteFramebuffer(E.__webglFramebuffer[J]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=C.textures;for(let J=0,Q=V.length;J<Q;J++){const $=n.get(V[J]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(C)}let w=0;function y(){w=0}function F(){const C=w;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),w+=1,C}function U(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function D(C,E){const V=n.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{zt(V,C,E);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+E)}function H(C,E){const V=n.get(C);if(C.version>0&&V.__version!==C.version){zt(V,C,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+E)}function N(C,E){const V=n.get(C);if(C.version>0&&V.__version!==C.version){zt(V,C,E);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+E)}function Z(C,E){const V=n.get(C);if(C.version>0&&V.__version!==C.version){K(V,C,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+E)}const W={[po]:r.REPEAT,[Yn]:r.CLAMP_TO_EDGE,[co]:r.MIRRORED_REPEAT},st={[ke]:r.NEAREST,[rl]:r.NEAREST_MIPMAP_NEAREST,[di]:r.NEAREST_MIPMAP_LINEAR,[Ze]:r.LINEAR,[us]:r.LINEAR_MIPMAP_NEAREST,[Kn]:r.LINEAR_MIPMAP_LINEAR},pt={[al]:r.NEVER,[gl]:r.ALWAYS,[pl]:r.LESS,[Bp]:r.LEQUAL,[cl]:r.EQUAL,[hl]:r.GEQUAL,[ll]:r.GREATER,[dl]:r.NOTEQUAL};function lt(C,E){if(E.type===wn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ze||E.magFilter===us||E.magFilter===di||E.magFilter===Kn||E.minFilter===Ze||E.minFilter===us||E.minFilter===di||E.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,W[E.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,W[E.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,W[E.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,st[E.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,st[E.minFilter]),E.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ke||E.minFilter!==di&&E.minFilter!==Kn||E.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(C,E){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",R));const J=E.source;let Q=u.get(J);Q===void 0&&(Q={},u.set(J,Q));const $=U(E);if($!==C.__cacheKey){Q[$]===void 0&&(Q[$]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[$].usedTimes++;const At=Q[C.__cacheKey];At!==void 0&&(Q[C.__cacheKey].usedTimes--,At.usedTimes===0&&b(E)),C.__cacheKey=$,C.__webglTexture=Q[$].texture}return V}function zt(C,E,V){let J=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=r.TEXTURE_3D);const Q=Ht(C,E),$=E.source;e.bindTexture(J,C.__webglTexture,r.TEXTURE0+V);const At=n.get($);if($.version!==At.__version||Q===!0){e.activeTexture(r.TEXTURE0+V);const gt=ie.getPrimaries(ie.workingColorSpace),yt=E.colorSpace===Pn?null:ie.getPrimaries(E.colorSpace),jt=E.colorSpace===Pn||gt===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let rt=_(E.image,!1,i.maxTextureSize);rt=Pt(E,rt);const Et=s.convert(E.format,E.colorSpace),Ot=s.convert(E.type);let Bt=M(E.internalFormat,Et,Ot,E.colorSpace,E.isVideoTexture);lt(J,E);let Tt;const Qt=E.mipmaps,kt=E.isVideoTexture!==!0,ce=At.__version===void 0||Q===!0,O=$.dataReady,xt=x(E,rt);if(E.isDepthTexture)Bt=v(E.format===Ir,E.type),ce&&(kt?e.texStorage2D(r.TEXTURE_2D,1,Bt,rt.width,rt.height):e.texImage2D(r.TEXTURE_2D,0,Bt,rt.width,rt.height,0,Et,Ot,null));else if(E.isDataTexture)if(Qt.length>0){kt&&ce&&e.texStorage2D(r.TEXTURE_2D,xt,Bt,Qt[0].width,Qt[0].height);for(let Y=0,tt=Qt.length;Y<tt;Y++)Tt=Qt[Y],kt?O&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,Et,Ot,Tt.data):e.texImage2D(r.TEXTURE_2D,Y,Bt,Tt.width,Tt.height,0,Et,Ot,Tt.data);E.generateMipmaps=!1}else kt?(ce&&e.texStorage2D(r.TEXTURE_2D,xt,Bt,rt.width,rt.height),O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,rt.width,rt.height,Et,Ot,rt.data)):e.texImage2D(r.TEXTURE_2D,0,Bt,rt.width,rt.height,0,Et,Ot,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){kt&&ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,Bt,Qt[0].width,Qt[0].height,rt.depth);for(let Y=0,tt=Qt.length;Y<tt;Y++)if(Tt=Qt[Y],E.format!==nn)if(Et!==null)if(kt){if(O)if(E.layerUpdates.size>0){const wt=cp(Tt.width,Tt.height,E.format,E.type);for(const Mt of E.layerUpdates){const te=Tt.data.subarray(Mt*wt/Tt.data.BYTES_PER_ELEMENT,(Mt+1)*wt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,Mt,Tt.width,Tt.height,1,Et,te,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Tt.width,Tt.height,rt.depth,Et,Tt.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Bt,Tt.width,Tt.height,rt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Tt.width,Tt.height,rt.depth,Et,Ot,Tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Bt,Tt.width,Tt.height,rt.depth,0,Et,Ot,Tt.data)}else{kt&&ce&&e.texStorage2D(r.TEXTURE_2D,xt,Bt,Qt[0].width,Qt[0].height);for(let Y=0,tt=Qt.length;Y<tt;Y++)Tt=Qt[Y],E.format!==nn?Et!==null?kt?O&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?O&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,Et,Ot,Tt.data):e.texImage2D(r.TEXTURE_2D,Y,Bt,Tt.width,Tt.height,0,Et,Ot,Tt.data)}else if(E.isDataArrayTexture)if(kt){if(ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,Bt,rt.width,rt.height,rt.depth),O)if(E.layerUpdates.size>0){const Y=cp(rt.width,rt.height,E.format,E.type);for(const tt of E.layerUpdates){const wt=rt.data.subarray(tt*Y/rt.data.BYTES_PER_ELEMENT,(tt+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,Et,Ot,wt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Et,Ot,rt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Bt,rt.width,rt.height,rt.depth,0,Et,Ot,rt.data);else if(E.isData3DTexture)kt?(ce&&e.texStorage3D(r.TEXTURE_3D,xt,Bt,rt.width,rt.height,rt.depth),O&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Et,Ot,rt.data)):e.texImage3D(r.TEXTURE_3D,0,Bt,rt.width,rt.height,rt.depth,0,Et,Ot,rt.data);else if(E.isFramebufferTexture){if(ce)if(kt)e.texStorage2D(r.TEXTURE_2D,xt,Bt,rt.width,rt.height);else{let Y=rt.width,tt=rt.height;for(let wt=0;wt<xt;wt++)e.texImage2D(r.TEXTURE_2D,wt,Bt,Y,tt,0,Et,Ot,null),Y>>=1,tt>>=1}}else if(Qt.length>0){if(kt&&ce){const Y=vt(Qt[0]);e.texStorage2D(r.TEXTURE_2D,xt,Bt,Y.width,Y.height)}for(let Y=0,tt=Qt.length;Y<tt;Y++)Tt=Qt[Y],kt?O&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,Et,Ot,Tt):e.texImage2D(r.TEXTURE_2D,Y,Bt,Et,Ot,Tt);E.generateMipmaps=!1}else if(kt){if(ce){const Y=vt(rt);e.texStorage2D(r.TEXTURE_2D,xt,Bt,Y.width,Y.height)}O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Et,Ot,rt)}else e.texImage2D(r.TEXTURE_2D,0,Bt,Et,Ot,rt);g(E)&&f(J),At.__version=$.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function K(C,E,V){if(E.image.length!==6)return;const J=Ht(C,E),Q=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+V);const $=n.get(Q);if(Q.version!==$.__version||J===!0){e.activeTexture(r.TEXTURE0+V);const At=ie.getPrimaries(ie.workingColorSpace),gt=E.colorSpace===Pn?null:ie.getPrimaries(E.colorSpace),yt=E.colorSpace===Pn||At===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const jt=E.isCompressedTexture||E.image[0].isCompressedTexture,rt=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let tt=0;tt<6;tt++)!jt&&!rt?Et[tt]=_(E.image[tt],!0,i.maxCubemapSize):Et[tt]=rt?E.image[tt].image:E.image[tt],Et[tt]=Pt(E,Et[tt]);const Ot=Et[0],Bt=s.convert(E.format,E.colorSpace),Tt=s.convert(E.type),Qt=M(E.internalFormat,Bt,Tt,E.colorSpace),kt=E.isVideoTexture!==!0,ce=$.__version===void 0||J===!0,O=Q.dataReady;let xt=x(E,Ot);lt(r.TEXTURE_CUBE_MAP,E);let Y;if(jt){kt&&ce&&e.texStorage2D(r.TEXTURE_CUBE_MAP,xt,Qt,Ot.width,Ot.height);for(let tt=0;tt<6;tt++){Y=Et[tt].mipmaps;for(let wt=0;wt<Y.length;wt++){const Mt=Y[wt];E.format!==nn?Bt!==null?kt?O&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,Mt.width,Mt.height,Bt,Mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,Qt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,Mt.width,Mt.height,Bt,Tt,Mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,Qt,Mt.width,Mt.height,0,Bt,Tt,Mt.data)}}}else{if(Y=E.mipmaps,kt&&ce){Y.length>0&&xt++;const tt=vt(Et[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,xt,Qt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){kt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et[tt].width,Et[tt].height,Bt,Tt,Et[tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Qt,Et[tt].width,Et[tt].height,0,Bt,Tt,Et[tt].data);for(let wt=0;wt<Y.length;wt++){const te=Y[wt].image[tt].image;kt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,te.width,te.height,Bt,Tt,te.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,Qt,te.width,te.height,0,Bt,Tt,te.data)}}else{kt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Bt,Tt,Et[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Qt,Bt,Tt,Et[tt]);for(let wt=0;wt<Y.length;wt++){const Mt=Y[wt];kt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,Bt,Tt,Mt.image[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,Qt,Bt,Tt,Mt.image[tt])}}}g(E)&&f(r.TEXTURE_CUBE_MAP),$.__version=Q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function et(C,E,V,J,Q,$){const At=s.convert(V.format,V.colorSpace),gt=s.convert(V.type),yt=M(V.internalFormat,At,gt,V.colorSpace);if(!n.get(E).__hasExternalTextures){const rt=Math.max(1,E.width>>$),Et=Math.max(1,E.height>>$);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,yt,rt,Et,E.depth,0,At,gt,null):e.texImage2D(Q,$,yt,rt,Et,0,At,gt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),nt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,Q,n.get(V).__webglTexture,0,at(E)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,Q,n.get(V).__webglTexture,$),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(C,E,V){if(r.bindRenderbuffer(r.RENDERBUFFER,C),E.depthBuffer){const J=E.depthTexture,Q=J&&J.isDepthTexture?J.type:null,$=v(E.stencilBuffer,Q),At=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=at(E);nt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt,$,E.width,E.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt,$,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,$,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,C)}else{const J=E.textures;for(let Q=0;Q<J.length;Q++){const $=J[Q],At=s.convert($.format,$.colorSpace),gt=s.convert($.type),yt=M($.internalFormat,At,gt,$.colorSpace),jt=at(E);V&&nt(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,jt,yt,E.width,E.height):nt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,jt,yt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,yt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ct(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),D(E.depthTexture,0);const J=n.get(E.depthTexture).__webglTexture,Q=at(E);if(E.depthTexture.format===Er)nt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(E.depthTexture.format===Ir)nt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function It(C){const E=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=J}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ct(E.__webglFramebuffer,C)}else if(V){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=r.createRenderbuffer(),ft(E.__webglDepthbuffer[J],C,!1);else{const Q=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,$)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ft(E.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Q)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Dt(C,E,V){const J=n.get(C);E!==void 0&&et(J.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&It(C)}function Vt(C){const E=C.texture,V=n.get(C),J=n.get(E);C.addEventListener("dispose",A);const Q=C.textures,$=C.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=E.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[gt]=[];for(let yt=0;yt<E.mipmaps.length;yt++)V.__webglFramebuffer[gt][yt]=r.createFramebuffer()}else V.__webglFramebuffer[gt]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)V.__webglFramebuffer[gt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(At)for(let gt=0,yt=Q.length;gt<yt;gt++){const jt=n.get(Q[gt]);jt.__webglTexture===void 0&&(jt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&nt(C)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let gt=0;gt<Q.length;gt++){const yt=Q[gt];V.__webglColorRenderbuffer[gt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[gt]);const jt=s.convert(yt.format,yt.colorSpace),rt=s.convert(yt.type),Et=M(yt.internalFormat,jt,rt,yt.colorSpace,C.isXRRenderTarget===!0),Ot=at(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ot,Et,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,V.__webglColorRenderbuffer[gt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ft(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),lt(r.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)et(V.__webglFramebuffer[gt][yt],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt);else et(V.__webglFramebuffer[gt],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(E)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let gt=0,yt=Q.length;gt<yt;gt++){const jt=Q[gt],rt=n.get(jt);e.bindTexture(r.TEXTURE_2D,rt.__webglTexture),lt(r.TEXTURE_2D,jt),et(V.__webglFramebuffer,C,jt,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,0),g(jt)&&f(r.TEXTURE_2D)}e.unbindTexture()}else{let gt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(gt,J.__webglTexture),lt(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)et(V.__webglFramebuffer[yt],C,E,r.COLOR_ATTACHMENT0,gt,yt);else et(V.__webglFramebuffer,C,E,r.COLOR_ATTACHMENT0,gt,0);g(E)&&f(gt),e.unbindTexture()}C.depthBuffer&&It(C)}function Kt(C){const E=C.textures;for(let V=0,J=E.length;V<J;V++){const Q=E[V];if(g(Q)){const $=C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,At=n.get(Q).__webglTexture;e.bindTexture($,At),f($),e.unbindTexture()}}}const j=[],P=[];function dt(C){if(C.samples>0){if(nt(C)===!1){const E=C.textures,V=C.width,J=C.height;let Q=r.COLOR_BUFFER_BIT;const $=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=n.get(C),gt=E.length>1;if(gt)for(let yt=0;yt<E.length;yt++)e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let yt=0;yt<E.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),gt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);const jt=n.get(E[yt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,jt,0)}r.blitFramebuffer(0,0,V,J,0,0,V,J,Q,r.NEAREST),p===!0&&(j.length=0,P.length=0,j.push(r.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(j.push($),P.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,P)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),gt)for(let yt=0;yt<E.length;yt++){e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);const jt=n.get(E[yt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,jt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&p){const E=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function at(C){return Math.min(i.maxSamples,C.samples)}function nt(C){const E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ht(C){const E=o.render.frame;l.get(C)!==E&&(l.set(C,E),C.update())}function Pt(C,E){const V=C.colorSpace,J=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Nn&&V!==Pn&&(ie.getTransfer(V)===de?(J!==nn||Q!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=y,this.setTexture2D=D,this.setTexture2DArray=H,this.setTexture3D=N,this.setTextureCube=Z,this.rebindTextures=Dt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=et,this.useMultisampledRTT=nt}function xf(r,t){function e(n,i=Pn){let s;const o=ie.getTransfer(i);if(n===xn)return r.UNSIGNED_BYTE;if(n===Xo)return r.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Cp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ap)return r.BYTE;if(n===Rp)return r.SHORT;if(n===Qr)return r.UNSIGNED_SHORT;if(n===Wo)return r.INT;if(n===jn)return r.UNSIGNED_INT;if(n===wn)return r.FLOAT;if(n===si)return r.HALF_FLOAT;if(n===Pp)return r.ALPHA;if(n===Lp)return r.RGB;if(n===nn)return r.RGBA;if(n===Ip)return r.LUMINANCE;if(n===Dp)return r.LUMINANCE_ALPHA;if(n===Er)return r.DEPTH_COMPONENT;if(n===Ir)return r.DEPTH_STENCIL;if(n===Up)return r.RED;if(n===Yo)return r.RED_INTEGER;if(n===Np)return r.RG;if(n===Ko)return r.RG_INTEGER;if(n===Zo)return r.RGBA_INTEGER;if(n===Ni||n===Fi||n===Oi||n===Bi)if(o===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ni)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ni)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fi)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oi)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bi)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===ho||n===go||n===uo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===lo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===mo||n===wo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fo||n===mo)return o===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===wo)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_o||n===vo||n===xo||n===Mo||n===So||n===yo||n===Eo||n===To||n===bo||n===Ao||n===Ro||n===Co||n===Po||n===Lo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_o)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mo)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===So)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Po)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zi||n===Io||n===Do)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===zi)return o===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fp||n===Uo||n===No||n===Fo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===zi)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Mf extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Jt extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sf={type:"move"};class Ws{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,p=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const l=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=l.position.distanceTo(d.position),h=.02,m=.005;c.inputState.pinching&&u>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(p.matrix.fromArray(s.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,s.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(s.linearVelocity)):p.hasLinearVelocity=!1,s.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(s.angularVelocity)):p.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return a!==null&&(a.visible=i!==null),p!==null&&(p.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const yf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ef=`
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

}`;class Tf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Le,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:yf,fragmentShader:Ef,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bf extends Ur{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",p=1,c=null,l=null,d=null,u=null,h=null,m=null;const _=new Tf,g=e.getContextAttributes();let f=null,M=null;const v=[],x=[],R=new it;let A=null;const S=new Ke;S.layers.enable(1),S.viewport=new ae;const b=new Ke;b.layers.enable(2),b.viewport=new ae;const L=[S,b],w=new Mf;w.layers.enable(1),w.layers.enable(2);let y=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=v[K];return et===void 0&&(et=new Ws,v[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=v[K];return et===void 0&&(et=new Ws,v[K]=et),et.getGripSpace()},this.getHand=function(K){let et=v[K];return et===void 0&&(et=new Ws,v[K]=et),et.getHandSpace()};function U(K){const et=x.indexOf(K.inputSource);if(et===-1)return;const ft=v[et];ft!==void 0&&(ft.update(K.inputSource,K.frame,c||o),ft.dispatchEvent({type:K.type,data:K.inputSource}))}function D(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",H);for(let K=0;K<v.length;K++){const et=x[K];et!==null&&(x[K]=null,v[K].disconnect(et))}y=null,F=null,_.reset(),t.setRenderTarget(f),h=null,u=null,d=null,i=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",D),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Qn(h.framebufferWidth,h.framebufferHeight,{format:nn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,ft=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Ir:Er,ft=g.stencil?Lr:jn);const It={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(It),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Qn(u.textureWidth,u.textureHeight,{format:nn,type:xn,depthTexture:new $p(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(p),c=null,o=await i.requestReferenceSpace(a),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(K){for(let et=0;et<K.removed.length;et++){const ft=K.removed[et],ct=x.indexOf(ft);ct>=0&&(x[ct]=null,v[ct].disconnect(ft))}for(let et=0;et<K.added.length;et++){const ft=K.added[et];let ct=x.indexOf(ft);if(ct===-1){for(let Dt=0;Dt<v.length;Dt++)if(Dt>=x.length){x.push(ft),ct=Dt;break}else if(x[Dt]===null){x[Dt]=ft,ct=Dt;break}if(ct===-1)break}const It=v[ct];It&&It.connect(ft)}}const N=new I,Z=new I;function W(K,et,ft){N.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(ft.matrixWorld);const ct=N.distanceTo(Z),It=et.projectionMatrix.elements,Dt=ft.projectionMatrix.elements,Vt=It[14]/(It[10]-1),Kt=It[14]/(It[10]+1),j=(It[9]+1)/It[5],P=(It[9]-1)/It[5],dt=(It[8]-1)/It[0],at=(Dt[8]+1)/Dt[0],nt=Vt*dt,ht=Vt*at,Pt=ct/(-dt+at),vt=Pt*-dt;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(vt),K.translateZ(Pt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),It[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const C=Vt+Pt,E=Kt+Pt,V=nt-vt,J=ht+(ct-vt),Q=j*Kt/E*C,$=P*Kt/E*C;K.projectionMatrix.makePerspective(V,J,Q,$,C,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function st(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let et=K.near,ft=K.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),w.near=b.near=S.near=et,w.far=b.far=S.far=ft,(y!==w.near||F!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),y=w.near,F=w.far);const ct=K.parent,It=w.cameras;st(w,ct);for(let Dt=0;Dt<It.length;Dt++)st(It[Dt],ct);It.length===2?W(w,S,b):w.projectionMatrix.copy(S.projectionMatrix),pt(K,w,ct)};function pt(K,et,ft){ft===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(ft.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Oo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&h===null))return p},this.setFoveation=function(K){p=K,u!==null&&(u.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let lt=null;function Ht(K,et){if(l=et.getViewerPose(c||o),m=et,l!==null){const ft=l.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let ct=!1;ft.length!==w.cameras.length&&(w.cameras.length=0,ct=!0);for(let Dt=0;Dt<ft.length;Dt++){const Vt=ft[Dt];let Kt=null;if(h!==null)Kt=h.getViewport(Vt);else{const P=d.getViewSubImage(u,Vt);Kt=P.viewport,Dt===0&&(t.setRenderTargetTextures(M,P.colorTexture,u.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(M))}let j=L[Dt];j===void 0&&(j=new Ke,j.layers.enable(Dt),j.viewport=new ae,L[Dt]=j),j.matrix.fromArray(Vt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Vt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Dt===0&&(w.matrix.copy(j.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ct===!0&&w.cameras.push(j)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){const Dt=d.getDepthInformation(ft[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let ft=0;ft<v.length;ft++){const ct=x[ft],It=v[ft];ct!==null&&It!==void 0&&It.update(ct,et,c||o)}lt&&lt(K,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}const zt=new Jp;zt.setAnimationLoop(Ht),this.setAnimationLoop=function(K){lt=K},this.dispose=function(){}}}const Vn=new rn,Af=new he;function Rf(r,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Yp(r)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,M,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),l(g,f)):f.isMeshStandardMaterial?(s(g,f),u(g,f),f.isMeshPhysicalMaterial&&h(g,f,x)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),_(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?p(g,f,M,v):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Fe&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Fe&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const M=t.get(f),v=M.envMap,x=M.envMapRotation;v&&(g.envMap.value=v,Vn.copy(x),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),g.envMapRotation.value.setFromMatrix4(Af.makeRotationFromEuler(Vn)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function p(g,f,M,v){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=v*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function h(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fe&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){const M=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cf(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function c(M,v){let x=i[M.id];x===void 0&&(m(M),x=l(M),i[M.id]=x,M.addEventListener("dispose",g));const R=v.program;n.updateUBOMapping(M,R);const A=t.render.frame;s[M.id]!==A&&(u(M),s[M.id]=A)}function l(M){const v=d();M.__bindingPointIndex=v;const x=r.createBuffer(),R=M.__size,A=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,R,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=i[M.id],x=M.uniforms,R=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let A=0,S=x.length;A<S;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let L=0,w=b.length;L<w;L++){const y=b[L];if(h(y,A,L,R)===!0){const F=y.__offset,U=Array.isArray(y.value)?y.value:[y.value];let D=0;for(let H=0;H<U.length;H++){const N=U[H],Z=_(N);typeof N=="number"||typeof N=="boolean"?(y.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,F+D,y.__data)):N.isMatrix3?(y.__data[0]=N.elements[0],y.__data[1]=N.elements[1],y.__data[2]=N.elements[2],y.__data[3]=0,y.__data[4]=N.elements[3],y.__data[5]=N.elements[4],y.__data[6]=N.elements[5],y.__data[7]=0,y.__data[8]=N.elements[6],y.__data[9]=N.elements[7],y.__data[10]=N.elements[8],y.__data[11]=0):(N.toArray(y.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,y.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(M,v,x,R){const A=M.value,S=v+"_"+x;if(R[S]===void 0)return typeof A=="number"||typeof A=="boolean"?R[S]=A:R[S]=A.clone(),!0;{const b=R[S];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return R[S]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function m(M){const v=M.uniforms;let x=0;const R=16;for(let S=0,b=v.length;S<b;S++){const L=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,y=L.length;w<y;w++){const F=L[w],U=Array.isArray(F.value)?F.value:[F.value];for(let D=0,H=U.length;D<H;D++){const N=U[D],Z=_(N),W=x%R,st=W%Z.boundary,pt=W+st;x+=st,pt!==0&&R-pt<Z.storage&&(x+=R-pt),F.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=Z.storage}}}const A=x%R;return A>0&&(x+=R-A),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){const v=M.target;v.removeEventListener("dispose",g);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function f(){for(const M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:p,update:c,dispose:f}}class Pf{constructor(t={}){const{canvas:e=fl(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const h=new Uint32Array(4),m=new Int32Array(4);let _=null,g=null;const f=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=In,this.toneMappingExposure=1;const v=this;let x=!1,R=0,A=0,S=null,b=-1,L=null;const w=new ae,y=new ae;let F=null;const U=new Zt(0);let D=0,H=e.width,N=e.height,Z=1,W=null,st=null;const pt=new ae(0,0,H,N),lt=new ae(0,0,H,N);let Ht=!1;const zt=new jo;let K=!1,et=!1;const ft=new he,ct=new he,It=new I,Dt=new ae,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function j(){return S===null?Z:1}let P=n;function dt(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:p,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vo}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),P===null){const z="webgl2";if(P=dt(z,T),P===null)throw dt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let at,nt,ht,Pt,vt,C,E,V,J,Q,$,At,gt,yt,jt,rt,Et,Ot,Bt,Tt,Qt,kt,ce,O;function xt(){at=new Ug(P),at.init(),kt=new xf(P,at),nt=new Rg(P,at,t,kt),ht=new wf(P),nt.reverseDepthBuffer&&ht.buffers.depth.setReversed(!0),Pt=new Og(P),vt=new ef,C=new vf(P,at,ht,vt,nt,kt,Pt),E=new Pg(v),V=new Dg(v),J=new Wl(P),ce=new bg(P,J),Q=new Ng(P,J,Pt,ce),$=new zg(P,Q,J,Pt),Bt=new Bg(P,nt,C),rt=new Cg(vt),At=new tf(v,E,V,at,nt,ce,rt),gt=new Rf(v,vt),yt=new rf,jt=new lf(at),Ot=new Tg(v,E,V,ht,$,u,p),Et=new ff(v,$,nt),O=new Cf(P,Pt,nt,ht),Tt=new Ag(P,at,Pt),Qt=new Fg(P,at,Pt),Pt.programs=At.programs,v.capabilities=nt,v.extensions=at,v.properties=vt,v.renderLists=yt,v.shadowMap=Et,v.state=ht,v.info=Pt}xt();const Y=new bf(v,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=at.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=at.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(H,N,!1))},this.getSize=function(T){return T.set(H,N)},this.setSize=function(T,z,k=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,N=z,e.width=Math.floor(T*Z),e.height=Math.floor(z*Z),k===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(H*Z,N*Z).floor()},this.setDrawingBufferSize=function(T,z,k){H=T,N=z,Z=k,e.width=Math.floor(T*k),e.height=Math.floor(z*k),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,z,k,X){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,z,k,X),ht.viewport(w.copy(pt).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(lt)},this.setScissor=function(T,z,k,X){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,z,k,X),ht.scissor(y.copy(lt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(T){ht.setScissorTest(Ht=T)},this.setOpaqueSort=function(T){W=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(T=!0,z=!0,k=!0){let X=0;if(T){let G=!1;if(S!==null){const ot=S.texture.format;G=ot===Zo||ot===Ko||ot===Yo}if(G){const ot=S.texture.type,_t=ot===xn||ot===jn||ot===Qr||ot===Lr||ot===Xo||ot===qo,bt=Ot.getClearColor(),Rt=Ot.getClearAlpha(),Nt=bt.r,Ft=bt.g,Ct=bt.b;_t?(h[0]=Nt,h[1]=Ft,h[2]=Ct,h[3]=Rt,P.clearBufferuiv(P.COLOR,0,h)):(m[0]=Nt,m[1]=Ft,m[2]=Ct,m[3]=Rt,P.clearBufferiv(P.COLOR,0,m))}else X|=P.COLOR_BUFFER_BIT}z&&(X|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),k&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),yt.dispose(),jt.dispose(),vt.dispose(),E.dispose(),V.dispose(),$.dispose(),ce.dispose(),O.dispose(),At.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",pa),Y.removeEventListener("sessionend",ca),Fn.stop()};function tt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const T=Pt.autoReset,z=Et.enabled,k=Et.autoUpdate,X=Et.needsUpdate,G=Et.type;xt(),Pt.autoReset=T,Et.enabled=z,Et.autoUpdate=k,Et.needsUpdate=X,Et.type=G}function Mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){const z=T.target;z.removeEventListener("dispose",te),me(z)}function me(T){Ie(T),vt.remove(T)}function Ie(T){const z=vt.get(T).programs;z!==void 0&&(z.forEach(function(k){At.releaseProgram(k)}),T.isShaderMaterial&&At.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,k,X,G,ot){z===null&&(z=Vt);const _t=G.isMesh&&G.matrixWorld.determinant()<0,bt=Mc(T,z,k,X,G);ht.setMaterial(X,_t);let Rt=k.index,Nt=1;if(X.wireframe===!0){if(Rt=Q.getWireframeAttribute(k),Rt===void 0)return;Nt=2}const Ft=k.drawRange,Ct=k.attributes.position;let oe=Ft.start*Nt,le=(Ft.start+Ft.count)*Nt;ot!==null&&(oe=Math.max(oe,ot.start*Nt),le=Math.min(le,(ot.start+ot.count)*Nt)),Rt!==null?(oe=Math.max(oe,0),le=Math.min(le,Rt.count)):Ct!=null&&(oe=Math.max(oe,0),le=Math.min(le,Ct.count));const ue=le-oe;if(ue<0||ue===1/0)return;ce.setup(G,X,bt,k,Rt);let Oe,ne=Tt;if(Rt!==null&&(Oe=J.get(Rt),ne=Qt,ne.setIndex(Oe)),G.isMesh)X.wireframe===!0?(ht.setLineWidth(X.wireframeLinewidth*j()),ne.setMode(P.LINES)):ne.setMode(P.TRIANGLES);else if(G.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),ht.setLineWidth(Lt*j()),G.isLineSegments?ne.setMode(P.LINES):G.isLineLoop?ne.setMode(P.LINE_LOOP):ne.setMode(P.LINE_STRIP)}else G.isPoints?ne.setMode(P.POINTS):G.isSprite&&ne.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ne.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ne.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Lt=G._multiDrawStarts,Ee=G._multiDrawCounts,re=G._multiDrawCount,Je=Rt?J.get(Rt).bytesPerElement:1,ir=vt.get(X).currentProgram.getUniforms();for(let Be=0;Be<re;Be++)ir.setValue(P,"_gl_DrawID",Be),ne.render(Lt[Be]/Je,Ee[Be])}else if(G.isInstancedMesh)ne.renderInstances(oe,ue,G.count);else if(k.isInstancedBufferGeometry){const Lt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ee=Math.min(k.instanceCount,Lt);ne.renderInstances(oe,ue,Ee)}else ne.render(oe,ue)};function ee(T,z,k){T.transparent===!0&&T.side===He&&T.forceSinglePass===!1?(T.side=Fe,T.needsUpdate=!0,li(T,z,k),T.side=vn,T.needsUpdate=!0,li(T,z,k),T.side=He):li(T,z,k)}this.compile=function(T,z,k=null){k===null&&(k=T),g=jt.get(k),g.init(z),M.push(g),k.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),T!==k&&T.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();const X=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ot=G.material;if(ot)if(Array.isArray(ot))for(let _t=0;_t<ot.length;_t++){const bt=ot[_t];ee(bt,k,G),X.add(bt)}else ee(ot,k,G),X.add(ot)}),M.pop(),g=null,X},this.compileAsync=function(T,z,k=null){const X=this.compile(T,z,k);return new Promise(G=>{function ot(){if(X.forEach(function(_t){vt.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){G(T);return}setTimeout(ot,10)}at.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let De=null;function pn(T){De&&De(T)}function pa(){Fn.stop()}function ca(){Fn.start()}const Fn=new Jp;Fn.setAnimationLoop(pn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(T){De=T,Y.setAnimationLoop(T),T===null?Fn.stop():Fn.start()},Y.addEventListener("sessionstart",pa),Y.addEventListener("sessionend",ca),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(z),z=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,z,S),g=jt.get(T,M.length),g.init(z),M.push(g),ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),zt.setFromProjectionMatrix(ct),et=this.localClippingEnabled,K=rt.init(this.clippingPlanes,et),_=yt.get(T,f.length),_.init(),f.push(_),Y.enabled===!0&&Y.isPresenting===!0){const ot=v.xr.getDepthSensingMesh();ot!==null&&ls(ot,z,-1/0,v.sortObjects)}ls(T,z,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(W,st),Kt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Kt&&Ot.addToRenderList(_,T),this.info.render.frame++,K===!0&&rt.beginShadows();const k=g.state.shadowsArray;Et.render(k,T,z),K===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=_.opaque,G=_.transmissive;if(g.setupLights(),z.isArrayCamera){const ot=z.cameras;if(G.length>0)for(let _t=0,bt=ot.length;_t<bt;_t++){const Rt=ot[_t];da(X,G,T,Rt)}Kt&&Ot.render(T);for(let _t=0,bt=ot.length;_t<bt;_t++){const Rt=ot[_t];la(_,T,Rt,Rt.viewport)}}else G.length>0&&da(X,G,T,z),Kt&&Ot.render(T),la(_,T,z);S!==null&&(C.updateMultisampleRenderTarget(S),C.updateRenderTargetMipmap(S)),T.isScene===!0&&T.onAfterRender(v,T,z),ce.resetDefaultState(),b=-1,L=null,M.pop(),M.length>0?(g=M[M.length-1],K===!0&&rt.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,f.pop(),f.length>0?_=f[f.length-1]:_=null};function ls(T,z,k,X){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)k=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||zt.intersectsSprite(T)){X&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);const _t=$.update(T),bt=T.material;bt.visible&&_.push(T,_t,bt,k,Dt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||zt.intersectsObject(T))){const _t=$.update(T),bt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Dt.copy(_t.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(bt)){const Rt=_t.groups;for(let Nt=0,Ft=Rt.length;Nt<Ft;Nt++){const Ct=Rt[Nt],oe=bt[Ct.materialIndex];oe&&oe.visible&&_.push(T,_t,oe,k,Dt.z,Ct)}}else bt.visible&&_.push(T,_t,bt,k,Dt.z,null)}}const ot=T.children;for(let _t=0,bt=ot.length;_t<bt;_t++)ls(ot[_t],z,k,X)}function la(T,z,k,X){const G=T.opaque,ot=T.transmissive,_t=T.transparent;g.setupLightsView(k),K===!0&&rt.setGlobalState(v.clippingPlanes,k),X&&ht.viewport(w.copy(X)),G.length>0&&ci(G,z,k),ot.length>0&&ci(ot,z,k),_t.length>0&&ci(_t,z,k),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function da(T,z,k,X){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new Qn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?si:xn,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ot=g.state.transmissionRenderTarget[X.id],_t=X.viewport||w;ot.setSize(_t.z,_t.w);const bt=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(U),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),Kt&&Ot.render(k);const Rt=v.toneMapping;v.toneMapping=In;const Nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),K===!0&&rt.setGlobalState(v.clippingPlanes,X),ci(T,k,X),C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Ct=0,oe=z.length;Ct<oe;Ct++){const le=z[Ct],ue=le.object,Oe=le.geometry,ne=le.material,Lt=le.group;if(ne.side===He&&ue.layers.test(X.layers)){const Ee=ne.side;ne.side=Fe,ne.needsUpdate=!0,ha(ue,k,X,Oe,ne,Lt),ne.side=Ee,ne.needsUpdate=!0,Ft=!0}}Ft===!0&&(C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot))}v.setRenderTarget(bt),v.setClearColor(U,D),Nt!==void 0&&(X.viewport=Nt),v.toneMapping=Rt}function ci(T,z,k){const X=z.isScene===!0?z.overrideMaterial:null;for(let G=0,ot=T.length;G<ot;G++){const _t=T[G],bt=_t.object,Rt=_t.geometry,Nt=X===null?_t.material:X,Ft=_t.group;bt.layers.test(k.layers)&&ha(bt,z,k,Rt,Nt,Ft)}}function ha(T,z,k,X,G,ot){T.onBeforeRender(v,z,k,X,G,ot),T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(v,z,k,X,T,ot),G.transparent===!0&&G.side===He&&G.forceSinglePass===!1?(G.side=Fe,G.needsUpdate=!0,v.renderBufferDirect(k,z,X,G,T,ot),G.side=vn,G.needsUpdate=!0,v.renderBufferDirect(k,z,X,G,T,ot),G.side=He):v.renderBufferDirect(k,z,X,G,T,ot),T.onAfterRender(v,z,k,X,G,ot)}function li(T,z,k){z.isScene!==!0&&(z=Vt);const X=vt.get(T),G=g.state.lights,ot=g.state.shadowsArray,_t=G.state.version,bt=At.getParameters(T,G.state,ot,z,k),Rt=At.getProgramCacheKey(bt);let Nt=X.programs;X.environment=T.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(T.isMeshStandardMaterial?V:E).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",te),Nt=new Map,X.programs=Nt);let Ft=Nt.get(Rt);if(Ft!==void 0){if(X.currentProgram===Ft&&X.lightsStateVersion===_t)return ua(T,bt),Ft}else bt.uniforms=At.getUniforms(T),T.onBeforeCompile(bt,v),Ft=At.acquireProgram(bt,Rt),Nt.set(Rt,Ft),X.uniforms=bt.uniforms;const Ct=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),ua(T,bt),X.needsLights=yc(T),X.lightsStateVersion=_t,X.needsLights&&(Ct.ambientLightColor.value=G.state.ambient,Ct.lightProbe.value=G.state.probe,Ct.directionalLights.value=G.state.directional,Ct.directionalLightShadows.value=G.state.directionalShadow,Ct.spotLights.value=G.state.spot,Ct.spotLightShadows.value=G.state.spotShadow,Ct.rectAreaLights.value=G.state.rectArea,Ct.ltc_1.value=G.state.rectAreaLTC1,Ct.ltc_2.value=G.state.rectAreaLTC2,Ct.pointLights.value=G.state.point,Ct.pointLightShadows.value=G.state.pointShadow,Ct.hemisphereLights.value=G.state.hemi,Ct.directionalShadowMap.value=G.state.directionalShadowMap,Ct.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ct.spotShadowMap.value=G.state.spotShadowMap,Ct.spotLightMatrix.value=G.state.spotLightMatrix,Ct.spotLightMap.value=G.state.spotLightMap,Ct.pointShadowMap.value=G.state.pointShadowMap,Ct.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=Ft,X.uniformsList=null,Ft}function ga(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=Hi.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function ua(T,z){const k=vt.get(T);k.outputColorSpace=z.outputColorSpace,k.batching=z.batching,k.batchingColor=z.batchingColor,k.instancing=z.instancing,k.instancingColor=z.instancingColor,k.instancingMorph=z.instancingMorph,k.skinning=z.skinning,k.morphTargets=z.morphTargets,k.morphNormals=z.morphNormals,k.morphColors=z.morphColors,k.morphTargetsCount=z.morphTargetsCount,k.numClippingPlanes=z.numClippingPlanes,k.numIntersection=z.numClipIntersection,k.vertexAlphas=z.vertexAlphas,k.vertexTangents=z.vertexTangents,k.toneMapping=z.toneMapping}function Mc(T,z,k,X,G){z.isScene!==!0&&(z=Vt),C.resetTextureUnits();const ot=z.fog,_t=X.isMeshStandardMaterial?z.environment:null,bt=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Nn,Rt=(X.isMeshStandardMaterial?V:E).get(X.envMap||_t),Nt=X.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ft=!!k.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ct=!!k.morphAttributes.position,oe=!!k.morphAttributes.normal,le=!!k.morphAttributes.color;let ue=In;X.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(ue=v.toneMapping);const Oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ne=Oe!==void 0?Oe.length:0,Lt=vt.get(X),Ee=g.state.lights;if(K===!0&&(et===!0||T!==L)){const Xe=T===L&&X.id===b;rt.setState(X,T,Xe)}let re=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ee.state.version||Lt.outputColorSpace!==bt||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==Rt||X.fog===!0&&Lt.fog!==ot||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Nt||Lt.vertexTangents!==Ft||Lt.morphTargets!==Ct||Lt.morphNormals!==oe||Lt.morphColors!==le||Lt.toneMapping!==ue||Lt.morphTargetsCount!==ne)&&(re=!0):(re=!0,Lt.__version=X.version);let Je=Lt.currentProgram;re===!0&&(Je=li(X,z,G));let ir=!1,Be=!1,ds=!1;const fe=Je.getUniforms(),yn=Lt.uniforms;if(ht.useProgram(Je.program)&&(ir=!0,Be=!0,ds=!0),X.id!==b&&(b=X.id,Be=!0),ir||L!==T){nt.reverseDepthBuffer?(ft.copy(T.projectionMatrix),wl(ft),_l(ft),fe.setValue(P,"projectionMatrix",ft)):fe.setValue(P,"projectionMatrix",T.projectionMatrix),fe.setValue(P,"viewMatrix",T.matrixWorldInverse);const Xe=fe.map.cameraPosition;Xe!==void 0&&Xe.setValue(P,It.setFromMatrixPosition(T.matrixWorld)),nt.logarithmicDepthBuffer&&fe.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&fe.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,Be=!0,ds=!0)}if(G.isSkinnedMesh){fe.setOptional(P,G,"bindMatrix"),fe.setOptional(P,G,"bindMatrixInverse");const Xe=G.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),fe.setValue(P,"boneTexture",Xe.boneTexture,C))}G.isBatchedMesh&&(fe.setOptional(P,G,"batchingTexture"),fe.setValue(P,"batchingTexture",G._matricesTexture,C),fe.setOptional(P,G,"batchingIdTexture"),fe.setValue(P,"batchingIdTexture",G._indirectTexture,C),fe.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&fe.setValue(P,"batchingColorTexture",G._colorsTexture,C));const hs=k.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&Bt.update(G,k,Je),(Be||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,fe.setValue(P,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(yn.envMap.value=Rt,yn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(yn.envMapIntensity.value=z.environmentIntensity),Be&&(fe.setValue(P,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&Sc(yn,ds),ot&&X.fog===!0&&gt.refreshFogUniforms(yn,ot),gt.refreshMaterialUniforms(yn,X,Z,N,g.state.transmissionRenderTarget[T.id]),Hi.upload(P,ga(Lt),yn,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Hi.upload(P,ga(Lt),yn,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&fe.setValue(P,"center",G.center),fe.setValue(P,"modelViewMatrix",G.modelViewMatrix),fe.setValue(P,"normalMatrix",G.normalMatrix),fe.setValue(P,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Xe=X.uniformsGroups;for(let gs=0,Ec=Xe.length;gs<Ec;gs++){const fa=Xe[gs];O.update(fa,Je),O.bind(fa,Je)}}return Je}function Sc(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function yc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(T,z,k){vt.get(T.texture).__webglTexture=z,vt.get(T.depthTexture).__webglTexture=k;const X=vt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=k===void 0,X.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){const k=vt.get(T);k.__webglFramebuffer=z,k.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,k=0){S=T,R=z,A=k;let X=!0,G=null,ot=!1,_t=!1;if(T){const Rt=vt.get(T);if(Rt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Rt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Rt.__hasExternalTextures)C.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ct=T.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&vt.has(Ct)&&(T.width!==Ct.image.width||T.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(_t=!0);const Ft=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[z])?G=Ft[z][k]:G=Ft[z],ot=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?G=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?G=Ft[k]:G=Ft,w.copy(T.viewport),y.copy(T.scissor),F=T.scissorTest}else w.copy(pt).multiplyScalar(Z).floor(),y.copy(lt).multiplyScalar(Z).floor(),F=Ht;if(ht.bindFramebuffer(P.FRAMEBUFFER,G)&&X&&ht.drawBuffers(T,G),ht.viewport(w),ht.scissor(y),ht.setScissorTest(F),ot){const Rt=vt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Rt.__webglTexture,k)}else if(_t){const Rt=vt.get(T.texture),Nt=z||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.__webglTexture,k||0,Nt)}b=-1},this.readRenderTargetPixels=function(T,z,k,X,G,ot,_t){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){ht.bindFramebuffer(P.FRAMEBUFFER,bt);try{const Rt=T.texture,Nt=Rt.format,Ft=Rt.type;if(!nt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-X&&k>=0&&k<=T.height-G&&P.readPixels(z,k,X,G,kt.convert(Nt),kt.convert(Ft),ot)}finally{const Rt=S!==null?vt.get(S).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,z,k,X,G,ot,_t){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){const Rt=T.texture,Nt=Rt.format,Ft=Rt.type;if(!nt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-X&&k>=0&&k<=T.height-G){ht.bindFramebuffer(P.FRAMEBUFFER,bt);const Ct=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ct),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(z,k,X,G,kt.convert(Nt),kt.convert(Ft),0);const oe=S!==null?vt.get(S).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,oe);const le=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ml(P,le,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ct),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.deleteBuffer(Ct),P.deleteSync(le),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,k=0){T.isTexture!==!0&&(Gi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-k),G=Math.floor(T.image.width*X),ot=Math.floor(T.image.height*X),_t=z!==null?z.x:0,bt=z!==null?z.y:0;C.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,_t,bt,G,ot),ht.unbindTexture()},this.copyTextureToTexture=function(T,z,k=null,X=null,G=0){T.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],z=arguments[2],G=arguments[3]||0,k=null);let ot,_t,bt,Rt,Nt,Ft;k!==null?(ot=k.max.x-k.min.x,_t=k.max.y-k.min.y,bt=k.min.x,Rt=k.min.y):(ot=T.image.width,_t=T.image.height,bt=0,Rt=0),X!==null?(Nt=X.x,Ft=X.y):(Nt=0,Ft=0);const Ct=kt.convert(z.format),oe=kt.convert(z.type);C.setTexture2D(z,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);const le=P.getParameter(P.UNPACK_ROW_LENGTH),ue=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Oe=P.getParameter(P.UNPACK_SKIP_PIXELS),ne=P.getParameter(P.UNPACK_SKIP_ROWS),Lt=P.getParameter(P.UNPACK_SKIP_IMAGES),Ee=T.isCompressedTexture?T.mipmaps[G]:T.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ee.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Rt),T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,G,Nt,Ft,ot,_t,Ct,oe,Ee.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,G,Nt,Ft,Ee.width,Ee.height,Ct,Ee.data):P.texSubImage2D(P.TEXTURE_2D,G,Nt,Ft,ot,_t,Ct,oe,Ee),P.pixelStorei(P.UNPACK_ROW_LENGTH,le),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Lt),G===0&&z.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),ht.unbindTexture()},this.copyTextureToTexture3D=function(T,z,k=null,X=null,G=0){T.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,X=arguments[1]||null,T=arguments[2],z=arguments[3],G=arguments[4]||0);let ot,_t,bt,Rt,Nt,Ft,Ct,oe,le;const ue=T.isCompressedTexture?T.mipmaps[G]:T.image;k!==null?(ot=k.max.x-k.min.x,_t=k.max.y-k.min.y,bt=k.max.z-k.min.z,Rt=k.min.x,Nt=k.min.y,Ft=k.min.z):(ot=ue.width,_t=ue.height,bt=ue.depth,Rt=0,Nt=0,Ft=0),X!==null?(Ct=X.x,oe=X.y,le=X.z):(Ct=0,oe=0,le=0);const Oe=kt.convert(z.format),ne=kt.convert(z.type);let Lt;if(z.isData3DTexture)C.setTexture3D(z,0),Lt=P.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)C.setTexture2DArray(z,0),Lt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);const Ee=P.getParameter(P.UNPACK_ROW_LENGTH),re=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Je=P.getParameter(P.UNPACK_SKIP_PIXELS),ir=P.getParameter(P.UNPACK_SKIP_ROWS),Be=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ue.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Rt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ft),T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Lt,G,Ct,oe,le,ot,_t,bt,Oe,ne,ue.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(Lt,G,Ct,oe,le,ot,_t,bt,Oe,ue.data):P.texSubImage3D(Lt,G,Ct,oe,le,ot,_t,bt,Oe,ne,ue),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,re),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Je),P.pixelStorei(P.UNPACK_SKIP_ROWS,ir),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Be),G===0&&z.generateMipmaps&&P.generateMipmap(Lt),ht.unbindTexture()},this.initRenderTarget=function(T){vt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){R=0,A=0,S=null,ht.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Jo?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===ns?"display-p3":"srgb"}}class Lf extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class If extends Le{constructor(t,e,n,i,s,o,a,p,c){super(t,e,n,i,s,o,a,p,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class an{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,p=s-1,c;for(;a<=p;)if(i=Math.floor(a+(p-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)p=i-1;else{p=i;break}if(i=p,n[i]===o)return i/(s-1);const l=n[i],u=n[i+1]-l,h=(o-l)/u;return(i+h)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),p=e||(o.isVector2?new it:new I);return p.copy(a).sub(o).normalize(),p}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],s=[],o=[],a=new I,p=new he;for(let h=0;h<=t;h++){const m=h/t;i[h]=this.getTangentAt(m,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const l=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Te(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(p.makeRotationAxis(a,m))}o[h].crossVectors(i[h],s[h])}if(e===!0){let h=Math.acos(Te(s[0].dot(s[t]),-1,1));h/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let m=1;m<=t;m++)s[m].applyMatrix4(p.makeRotationAxis(i[m],h*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ea extends an{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=p}getPoint(t,e=new it){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let p=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=p-this.aX,h=c-this.aY;p=u*l-h*d+this.aX,c=u*d+h*l+this.aY}return n.set(p,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Df extends ea{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function na(){let r=0,t=0,e=0,n=0;function i(s,o,a,p){r=s,t=a,e=-3*s+3*o-2*a-p,n=2*s-2*o+a+p}return{initCatmullRom:function(s,o,a,p,c){i(o,a,c*(a-s),c*(p-o))},initNonuniformCatmullRom:function(s,o,a,p,c,l,d){let u=(o-s)/c-(a-s)/(c+l)+(a-o)/l,h=(a-o)/l-(p-o)/(l+d)+(p-a)/d;u*=l,h*=l,i(o,a,u,h)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Ii=new I,Xs=new na,qs=new na,Ys=new na;class Uf extends an{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),p=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:p===0&&a===s-1&&(a=s-2,p=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:(Ii.subVectors(i[0],i[1]).add(i[0]),c=Ii);const d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:(Ii.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Ii),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(l),h);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Xs.initNonuniformCatmullRom(c.x,d.x,u.x,l.x,m,_,g),qs.initNonuniformCatmullRom(c.y,d.y,u.y,l.y,m,_,g),Ys.initNonuniformCatmullRom(c.z,d.z,u.z,l.z,m,_,g)}else this.curveType==="catmullrom"&&(Xs.initCatmullRom(c.x,d.x,u.x,l.x,this.tension),qs.initCatmullRom(c.y,d.y,u.y,l.y,this.tension),Ys.initCatmullRom(c.z,d.z,u.z,l.z,this.tension));return n.set(Xs.calc(p),qs.calc(p),Ys.calc(p)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lp(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,p=r*a;return(2*e-2*n+s+o)*p+(-3*e+3*n-2*s-o)*a+s*r+e}function Nf(r,t){const e=1-r;return e*e*t}function Ff(r,t){return 2*(1-r)*r*t}function Of(r,t){return r*r*t}function $r(r,t,e,n){return Nf(r,t)+Ff(r,e)+Of(r,n)}function Bf(r,t){const e=1-r;return e*e*e*t}function zf(r,t){const e=1-r;return 3*e*e*r*t}function Gf(r,t){return 3*(1-r)*r*r*t}function Hf(r,t){return r*r*r*t}function jr(r,t,e,n,i){return Bf(r,t)+zf(r,e)+Gf(r,n)+Hf(r,i)}class nc extends an{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(jr(t,i.x,s.x,o.x,a.x),jr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vf extends an{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(jr(t,i.x,s.x,o.x,a.x),jr(t,i.y,s.y,o.y,a.y),jr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rc extends an{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kf extends an{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ic extends an{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set($r(t,i.x,s.x,o.x),$r(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sc extends an{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set($r(t,i.x,s.x,o.x),$r(t,i.y,s.y,o.y),$r(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oc extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,p=i[o===0?o:o-1],c=i[o],l=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(lp(a,p.x,c.x,l.x,d.x),lp(a,p.y,c.y,l.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new it().fromArray(i))}return this}}var ji=Object.freeze({__proto__:null,ArcCurve:Df,CatmullRomCurve3:Uf,CubicBezierCurve:nc,CubicBezierCurve3:Vf,EllipseCurve:ea,LineCurve:rc,LineCurve3:kf,QuadraticBezierCurve:ic,QuadraticBezierCurve3:sc,SplineCurve:oc});class Wf extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ji[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],p=a.getLength(),c=p===0?0:1-o/p;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,p=o.getPoints(a);for(let c=0;c<p.length;c++){const l=p[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ji[i.type]().fromJSON(i))}return this}}class dp extends Wf{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new rc(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new ic(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new nc(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new oc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(t+a,e+p,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,p){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,n,i,s,o,a,p),this}absellipse(t,e,n,i,s,o,a,p){const c=new ea(t,e,n,i,s,o,a,p);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ra extends Se{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Te(i,0,Math.PI*2);const s=[],o=[],a=[],p=[],c=[],l=1/e,d=new I,u=new it,h=new I,m=new I,_=new I;let g=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,h.x=f*1,h.y=-g,h.z=f*0,_.copy(h),h.normalize(),p.push(h.x,h.y,h.z);break;case t.length-1:p.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,h.x=f*1,h.y=-g,h.z=f*0,m.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),p.push(h.x,h.y,h.z),_.copy(m)}for(let M=0;M<=e;M++){const v=n+M*l*i,x=Math.sin(v),R=Math.cos(v);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*x,d.y=t[A].y,d.z=t[A].x*R,o.push(d.x,d.y,d.z),u.x=M/e,u.y=A/(t.length-1),a.push(u.x,u.y);const S=p[3*A+0]*x,b=p[3*A+1],L=p[3*A+0]*R;c.push(S,b,L)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const x=v+M*t.length,R=x,A=x+t.length,S=x+t.length+1,b=x+1;s.push(R,A,b),s.push(S,b,A)}this.setIndex(s),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.points,t.segments,t.phiStart,t.phiLength)}}class ia extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],p=[],c=new I,l=new it;o.push(0,0,0),a.push(0,0,1),p.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const h=n+d/e*i;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(o[u]/t+1)/2,l.y=(o[u+1]/t+1)/2,p.push(l.x,l.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Yt extends Se{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:p};const c=this;i=Math.floor(i),s=Math.floor(s);const l=[],d=[],u=[],h=[];let m=0;const _=[],g=n/2;let f=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2));function M(){const x=new I,R=new I;let A=0;const S=(e-t)/n;for(let b=0;b<=s;b++){const L=[],w=b/s,y=w*(e-t)+t;for(let F=0;F<=i;F++){const U=F/i,D=U*p+a,H=Math.sin(D),N=Math.cos(D);R.x=y*H,R.y=-w*n+g,R.z=y*N,d.push(R.x,R.y,R.z),x.set(H,S,N).normalize(),u.push(x.x,x.y,x.z),h.push(U,1-w),L.push(m++)}_.push(L)}for(let b=0;b<i;b++)for(let L=0;L<s;L++){const w=_[L][b],y=_[L+1][b],F=_[L+1][b+1],U=_[L][b+1];t>0&&(l.push(w,y,U),A+=3),e>0&&(l.push(y,F,U),A+=3)}c.addGroup(f,A,0),f+=A}function v(x){const R=m,A=new it,S=new I;let b=0;const L=x===!0?t:e,w=x===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,g*w,0),u.push(0,w,0),h.push(.5,.5),m++;const y=m;for(let F=0;F<=i;F++){const D=F/i*p+a,H=Math.cos(D),N=Math.sin(D);S.x=L*N,S.y=g*w,S.z=L*H,d.push(S.x,S.y,S.z),u.push(0,w,0),A.x=H*.5+.5,A.y=N*.5*w+.5,h.push(A.x,A.y),m++}for(let F=0;F<i;F++){const U=R+F,D=y+F;x===!0?l.push(D,D+1,U):l.push(D+1,D,U),b+=3}c.addGroup(f,b,x===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oi extends Yt{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new oi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class is extends Se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),l(),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(s.slice(),3)),this.setAttribute("uv",new $t(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new I,x=new I,R=new I;for(let A=0;A<e.length;A+=3)h(e[A+0],v),h(e[A+1],x),h(e[A+2],R),p(v,x,R,M)}function p(M,v,x,R){const A=R+1,S=[];for(let b=0;b<=A;b++){S[b]=[];const L=M.clone().lerp(x,b/A),w=v.clone().lerp(x,b/A),y=A-b;for(let F=0;F<=y;F++)F===0&&b===A?S[b][F]=L:S[b][F]=L.clone().lerp(w,F/y)}for(let b=0;b<A;b++)for(let L=0;L<2*(A-b)-1;L++){const w=Math.floor(L/2);L%2===0?(u(S[b][w+1]),u(S[b+1][w]),u(S[b][w])):(u(S[b][w+1]),u(S[b+1][w+1]),u(S[b+1][w]))}}function c(M){const v=new I;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(M),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function l(){const M=new I;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];const x=g(M)/2/Math.PI+.5,R=f(M)/Math.PI+.5;o.push(x,1-R)}m(),d()}function d(){for(let M=0;M<o.length;M+=6){const v=o[M+0],x=o[M+2],R=o[M+4],A=Math.max(v,x,R),S=Math.min(v,x,R);A>.9&&S<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function h(M,v){const x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function m(){const M=new I,v=new I,x=new I,R=new I,A=new it,S=new it,b=new it;for(let L=0,w=0;L<s.length;L+=9,w+=6){M.set(s[L+0],s[L+1],s[L+2]),v.set(s[L+3],s[L+4],s[L+5]),x.set(s[L+6],s[L+7],s[L+8]),A.set(o[w+0],o[w+1]),S.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),R.copy(M).add(v).add(x).divideScalar(3);const y=g(R);_(A,w+0,M,y),_(S,w+2,v,y),_(b,w+4,x,y)}}function _(M,v,x,R){R<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=R/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.vertices,t.indices,t.radius,t.details)}}class rr extends is{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rr(t.radius,t.detail)}}class Mn extends dp{constructor(t){super(t),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new dp().fromJSON(i))}return this}}const Xf={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=ac(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,p,c,l,d,u,h;if(n&&(s=Jf(r,t,s,e)),r.length>80*e){a=c=r[0],p=l=r[1];for(let m=e;m<i;m+=e)d=r[m],u=r[m+1],d<a&&(a=d),u<p&&(p=u),d>c&&(c=d),u>l&&(l=u);h=Math.max(c-a,l-p),h=h!==0?32767/h:0}return ti(s,o,e,a,p,h,0),o}};function ac(r,t,e,n,i){let s,o;if(i===am(r,t,e,n)>0)for(s=t;s<e;s+=n)o=hp(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=hp(s,r[s],r[s+1],o);return o&&ss(o,o.next)&&(ni(o),o=o.next),o}function tr(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(ss(e,e.next)||ge(e.prev,e,e.next)===0)){if(ni(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ti(r,t,e,n,i,s,o){if(!r)return;!o&&s&&em(r,n,i,s);let a=r,p,c;for(;r.prev!==r.next;){if(p=r.prev,c=r.next,s?Yf(r,n,i,s):qf(r)){t.push(p.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),ni(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Kf(tr(r),t,e),ti(r,t,e,n,i,s,2)):o===2&&Zf(r,t,e,n,i,s):ti(tr(r),t,e,n,i,s,1);break}}}function qf(r){const t=r.prev,e=r,n=r.next;if(ge(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,p=e.y,c=n.y,l=i<s?i<o?i:o:s<o?s:o,d=a<p?a<c?a:c:p<c?p:c,u=i>s?i>o?i:o:s>o?s:o,h=a>p?a>c?a:c:p>c?p:c;let m=n.next;for(;m!==t;){if(m.x>=l&&m.x<=u&&m.y>=d&&m.y<=h&&Sr(i,a,s,p,o,c,m.x,m.y)&&ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yf(r,t,e,n){const i=r.prev,s=r,o=r.next;if(ge(i,s,o)>=0)return!1;const a=i.x,p=s.x,c=o.x,l=i.y,d=s.y,u=o.y,h=a<p?a<c?a:c:p<c?p:c,m=l<d?l<u?l:u:d<u?d:u,_=a>p?a>c?a:c:p>c?p:c,g=l>d?l>u?l:u:d>u?d:u,f=zo(h,m,t,e,n),M=zo(_,g,t,e,n);let v=r.prevZ,x=r.nextZ;for(;v&&v.z>=f&&x&&x.z<=M;){if(v.x>=h&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Sr(a,l,p,d,c,u,v.x,v.y)&&ge(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=h&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Sr(a,l,p,d,c,u,x.x,x.y)&&ge(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=h&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Sr(a,l,p,d,c,u,v.x,v.y)&&ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=h&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Sr(a,l,p,d,c,u,x.x,x.y)&&ge(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Kf(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!ss(i,s)&&pc(i,n,n.next,s)&&ei(i,s)&&ei(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),ni(n),ni(n.next),n=r=s),n=n.next}while(n!==r);return tr(n)}function Zf(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&im(o,a)){let p=cc(o,a);o=tr(o,o.next),p=tr(p,p.next),ti(o,t,e,n,i,s,0),ti(p,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Jf(r,t,e,n){const i=[];let s,o,a,p,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,p=s<o-1?t[s+1]*n:r.length,c=ac(r,a,p,n,!1),c===c.next&&(c.steiner=!0),i.push(rm(c));for(i.sort($f),s=0;s<i.length;s++)e=jf(i[s],e);return e}function $f(r,t){return r.x-t.x}function jf(r,t){const e=Qf(r,t);if(!e)return t;const n=cc(e,r);return tr(n,n.next),tr(e,e.next)}function Qf(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,p=i.x,c=i.y;let l=1/0,d;e=i;do s>=e.x&&e.x>=p&&s!==e.x&&Sr(o<c?s:n,o,p,c,o<c?n:s,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(s-e.x),ei(e,r)&&(d<l||d===l&&(e.x>i.x||e.x===i.x&&tm(i,e)))&&(i=e,l=d)),e=e.next;while(e!==a);return i}function tm(r,t){return ge(r.prev,r,t.prev)<0&&ge(t.next,r,r.next)<0}function em(r,t,e,n){let i=r;do i.z===0&&(i.z=zo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,nm(i)}function nm(r){let t,e,n,i,s,o,a,p,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(p=c;a>0||p>0&&n;)a!==0&&(p===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,p--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function zo(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function rm(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Sr(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function im(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!sm(r,t)&&(ei(r,t)&&ei(t,r)&&om(r,t)&&(ge(r.prev,r,t.prev)||ge(r,t.prev,t))||ss(r,t)&&ge(r.prev,r,r.next)>0&&ge(t.prev,t,t.next)>0)}function ge(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function ss(r,t){return r.x===t.x&&r.y===t.y}function pc(r,t,e,n){const i=Ui(ge(r,t,e)),s=Ui(ge(r,t,n)),o=Ui(ge(e,n,r)),a=Ui(ge(e,n,t));return!!(i!==s&&o!==a||i===0&&Di(r,e,t)||s===0&&Di(r,n,t)||o===0&&Di(e,r,n)||a===0&&Di(e,t,n))}function Di(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ui(r){return r>0?1:r<0?-1:0}function sm(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&pc(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ei(r,t){return ge(r.prev,r,r.next)<0?ge(r,t,r.next)>=0&&ge(r,r.prev,t)>=0:ge(r,t,r.prev)<0||ge(r,r.next,t)<0}function om(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function cc(r,t){const e=new Go(r.i,r.x,r.y),n=new Go(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function hp(r,t,e,n){const i=new Go(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ni(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Go(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function am(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Dn{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Dn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];gp(t),up(n,t);let o=t.length;e.forEach(gp);for(let p=0;p<e.length;p++)i.push(o),o+=e[p].length,up(n,e[p]);const a=Xf.triangulate(n,i);for(let p=0;p<a.length;p+=3)s.push(a.slice(p,p+3));return s}}function gp(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function up(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class ai extends Se{constructor(t=new Mn([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,p=t.length;a<p;a++){const c=t[a];o(c)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(s,2)),this.computeVertexNormals();function o(a){const p=[],c=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:pm;let v,x=!1,R,A,S,b;f&&(v=f.getSpacedPoints(l),x=!0,u=!1,R=f.computeFrenetFrames(l,!1),A=new I,S=new I,b=new I),u||(g=0,h=0,m=0,_=0);const L=a.extractPoints(c);let w=L.shape;const y=L.holes;if(!Dn.isClockWise(w)){w=w.reverse();for(let j=0,P=y.length;j<P;j++){const dt=y[j];Dn.isClockWise(dt)&&(y[j]=dt.reverse())}}const U=Dn.triangulateShape(w,y),D=w;for(let j=0,P=y.length;j<P;j++){const dt=y[j];w=w.concat(dt)}function H(j,P,dt){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(P,dt)}const N=w.length,Z=U.length;function W(j,P,dt){let at,nt,ht;const Pt=j.x-P.x,vt=j.y-P.y,C=dt.x-j.x,E=dt.y-j.y,V=Pt*Pt+vt*vt,J=Pt*E-vt*C;if(Math.abs(J)>Number.EPSILON){const Q=Math.sqrt(V),$=Math.sqrt(C*C+E*E),At=P.x-vt/Q,gt=P.y+Pt/Q,yt=dt.x-E/$,jt=dt.y+C/$,rt=((yt-At)*E-(jt-gt)*C)/(Pt*E-vt*C);at=At+Pt*rt-j.x,nt=gt+vt*rt-j.y;const Et=at*at+nt*nt;if(Et<=2)return new it(at,nt);ht=Math.sqrt(Et/2)}else{let Q=!1;Pt>Number.EPSILON?C>Number.EPSILON&&(Q=!0):Pt<-Number.EPSILON?C<-Number.EPSILON&&(Q=!0):Math.sign(vt)===Math.sign(E)&&(Q=!0),Q?(at=-vt,nt=Pt,ht=Math.sqrt(V)):(at=Pt,nt=vt,ht=Math.sqrt(V/2))}return new it(at/ht,nt/ht)}const st=[];for(let j=0,P=D.length,dt=P-1,at=j+1;j<P;j++,dt++,at++)dt===P&&(dt=0),at===P&&(at=0),st[j]=W(D[j],D[dt],D[at]);const pt=[];let lt,Ht=st.concat();for(let j=0,P=y.length;j<P;j++){const dt=y[j];lt=[];for(let at=0,nt=dt.length,ht=nt-1,Pt=at+1;at<nt;at++,ht++,Pt++)ht===nt&&(ht=0),Pt===nt&&(Pt=0),lt[at]=W(dt[at],dt[ht],dt[Pt]);pt.push(lt),Ht=Ht.concat(lt)}for(let j=0;j<g;j++){const P=j/g,dt=h*Math.cos(P*Math.PI/2),at=m*Math.sin(P*Math.PI/2)+_;for(let nt=0,ht=D.length;nt<ht;nt++){const Pt=H(D[nt],st[nt],at);ct(Pt.x,Pt.y,-dt)}for(let nt=0,ht=y.length;nt<ht;nt++){const Pt=y[nt];lt=pt[nt];for(let vt=0,C=Pt.length;vt<C;vt++){const E=H(Pt[vt],lt[vt],at);ct(E.x,E.y,-dt)}}}const zt=m+_;for(let j=0;j<N;j++){const P=u?H(w[j],Ht[j],zt):w[j];x?(S.copy(R.normals[0]).multiplyScalar(P.x),A.copy(R.binormals[0]).multiplyScalar(P.y),b.copy(v[0]).add(S).add(A),ct(b.x,b.y,b.z)):ct(P.x,P.y,0)}for(let j=1;j<=l;j++)for(let P=0;P<N;P++){const dt=u?H(w[P],Ht[P],zt):w[P];x?(S.copy(R.normals[j]).multiplyScalar(dt.x),A.copy(R.binormals[j]).multiplyScalar(dt.y),b.copy(v[j]).add(S).add(A),ct(b.x,b.y,b.z)):ct(dt.x,dt.y,d/l*j)}for(let j=g-1;j>=0;j--){const P=j/g,dt=h*Math.cos(P*Math.PI/2),at=m*Math.sin(P*Math.PI/2)+_;for(let nt=0,ht=D.length;nt<ht;nt++){const Pt=H(D[nt],st[nt],at);ct(Pt.x,Pt.y,d+dt)}for(let nt=0,ht=y.length;nt<ht;nt++){const Pt=y[nt];lt=pt[nt];for(let vt=0,C=Pt.length;vt<C;vt++){const E=H(Pt[vt],lt[vt],at);x?ct(E.x,E.y+v[l-1].y,v[l-1].x+dt):ct(E.x,E.y,d+dt)}}}K(),et();function K(){const j=i.length/3;if(u){let P=0,dt=N*P;for(let at=0;at<Z;at++){const nt=U[at];It(nt[2]+dt,nt[1]+dt,nt[0]+dt)}P=l+g*2,dt=N*P;for(let at=0;at<Z;at++){const nt=U[at];It(nt[0]+dt,nt[1]+dt,nt[2]+dt)}}else{for(let P=0;P<Z;P++){const dt=U[P];It(dt[2],dt[1],dt[0])}for(let P=0;P<Z;P++){const dt=U[P];It(dt[0]+N*l,dt[1]+N*l,dt[2]+N*l)}}n.addGroup(j,i.length/3-j,0)}function et(){const j=i.length/3;let P=0;ft(D,P),P+=D.length;for(let dt=0,at=y.length;dt<at;dt++){const nt=y[dt];ft(nt,P),P+=nt.length}n.addGroup(j,i.length/3-j,1)}function ft(j,P){let dt=j.length;for(;--dt>=0;){const at=dt;let nt=dt-1;nt<0&&(nt=j.length-1);for(let ht=0,Pt=l+g*2;ht<Pt;ht++){const vt=N*ht,C=N*(ht+1),E=P+at+vt,V=P+nt+vt,J=P+nt+C,Q=P+at+C;Dt(E,V,J,Q)}}}function ct(j,P,dt){p.push(j),p.push(P),p.push(dt)}function It(j,P,dt){Vt(j),Vt(P),Vt(dt);const at=i.length/3,nt=M.generateTopUV(n,i,at-3,at-2,at-1);Kt(nt[0]),Kt(nt[1]),Kt(nt[2])}function Dt(j,P,dt,at){Vt(j),Vt(P),Vt(at),Vt(P),Vt(dt),Vt(at);const nt=i.length/3,ht=M.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);Kt(ht[0]),Kt(ht[1]),Kt(ht[3]),Kt(ht[1]),Kt(ht[2]),Kt(ht[3])}function Vt(j){i.push(p[j*3+0]),i.push(p[j*3+1]),i.push(p[j*3+2])}function Kt(j){s.push(j.x),s.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cm(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ji[i.type]().fromJSON(i)),new ai(n,t.options)}}const pm={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],p=t[n*3+1],c=t[i*3],l=t[i*3+1];return[new it(s,o),new it(a,p),new it(c,l)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],p=t[e*3+2],c=t[n*3],l=t[n*3+1],d=t[n*3+2],u=t[i*3],h=t[i*3+1],m=t[i*3+2],_=t[s*3],g=t[s*3+1],f=t[s*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new it(o,1-p),new it(c,1-d),new it(u,1-m),new it(_,1-f)]:[new it(a,1-p),new it(l,1-d),new it(h,1-m),new it(g,1-f)]}};function cm(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class sn extends is{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sn(t.radius,t.detail)}}class Gr extends Se{constructor(t=new Mn([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,p=0;if(Array.isArray(t)===!1)c(t);else for(let l=0;l<t.length;l++)c(t[l]),this.addGroup(a,p,l),a+=p,p=0;this.setIndex(n),this.setAttribute("position",new $t(i,3)),this.setAttribute("normal",new $t(s,3)),this.setAttribute("uv",new $t(o,2));function c(l){const d=i.length/3,u=l.extractPoints(e);let h=u.shape;const m=u.holes;Dn.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,f=m.length;g<f;g++){const M=m[g];Dn.isClockWise(M)===!0&&(m[g]=M.reverse())}const _=Dn.triangulateShape(h,m);for(let g=0,f=m.length;g<f;g++){const M=m[g];h=h.concat(M)}for(let g=0,f=h.length;g<f;g++){const M=h[g];i.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let g=0,f=_.length;g<f;g++){const M=_[g],v=M[0]+d,x=M[1]+d,R=M[2]+d;n.push(v,x,R),p+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return lm(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new Gr(n,t.curveSegments)}}function lm(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class Sn extends Se{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const p=Math.min(o+a,Math.PI);let c=0;const l=[],d=new I,u=new I,h=[],m=[],_=[],g=[];for(let f=0;f<=n;f++){const M=[],v=f/n;let x=0;f===0&&o===0?x=.5/e:f===n&&p===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const A=R/e;d.x=-t*Math.cos(i+A*s)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+A*s)*Math.sin(o+v*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(A+x,1-v),M.push(c++)}l.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const v=l[f][M+1],x=l[f][M],R=l[f+1][M],A=l[f+1][M+1];(f!==0||o>0)&&h.push(v,x,A),(f!==n-1||p<Math.PI)&&h.push(x,R,A)}this.setIndex(h),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class os extends Se{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],p=[],c=[],l=new I,d=new I,u=new I;for(let h=0;h<=n;h++)for(let m=0;m<=i;m++){const _=m/i*s,g=h/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),l.x=t*Math.cos(_),l.y=t*Math.sin(_),u.subVectors(d,l).normalize(),p.push(u.x,u.y,u.z),c.push(m/i),c.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=i;m++){const _=(i+1)*h+m-1,g=(i+1)*(h-1)+m-1,f=(i+1)*(h-1)+m,M=(i+1)*h+m;o.push(_,g,M),o.push(g,f,M)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class lc extends Se{constructor(t=new sc(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,p=new I,c=new it;let l=new I;const d=[],u=[],h=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2));function _(){for(let v=0;v<e;v++)g(v);g(s===!1?e:0),M(),f()}function g(v){l=t.getPointAt(v/e,l);const x=o.normals[v],R=o.binormals[v];for(let A=0;A<=i;A++){const S=A/i*Math.PI*2,b=Math.sin(S),L=-Math.cos(S);p.x=L*x.x+b*R.x,p.y=L*x.y+b*R.y,p.z=L*x.z+b*R.z,p.normalize(),u.push(p.x,p.y,p.z),a.x=l.x+n*p.x,a.y=l.y+n*p.y,a.z=l.z+n*p.z,d.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=e;v++)for(let x=1;x<=i;x++){const R=(i+1)*(v-1)+(x-1),A=(i+1)*v+(x-1),S=(i+1)*v+x,b=(i+1)*(v-1)+x;m.push(R,A,b),m.push(A,S,b)}}function M(){for(let v=0;v<=e;v++)for(let x=0;x<=i;x++)c.x=v/e,c.y=x/i,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new lc(new ji[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class dm extends Br{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class dc extends Br{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Op,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sa extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hm extends sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ks=new he,fp=new I,mp=new I;class hc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),mp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mp),e.updateMatrixWorld(),Ks.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ks),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ks)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const wp=new he,Kr=new I,Zs=new I;class gm extends hc{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Kr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Kr),Zs.copy(n.position),Zs.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zs),n.updateMatrixWorld(),i.makeTranslation(-Kr.x,-Kr.y,-Kr.z),wp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wp)}}class Km extends sa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class um extends hc{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fm extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new um}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vo);function mm(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,p=new Se;let c=0;for(let l=0;l<r.length;++l){const d=r[l];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.attributes[h]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.morphAttributes[h])}if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;p.addGroup(c,h,l),c+=h}}if(e){let l=0;const d=[];for(let u=0;u<r.length;++u){const h=r[u].index;for(let m=0;m<h.count;++m)d.push(h.getX(m)+l);l+=r[u].attributes.position.count}p.setIndex(d)}for(const l in s){const d=_p(s[l]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;p.setAttribute(l,d)}for(const l in o){const d=o[l][0].length;if(d===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[l]=[];for(let u=0;u<d;++u){const h=[];for(let _=0;_<o[l].length;++_)h.push(o[l][_][u]);const m=_p(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;p.morphAttributes[l].push(m)}}return p}function _p(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const l=r[c];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*e}const o=new t(s),a=new We(o,e,n);let p=0;for(let c=0;c<r.length;++c){const l=r[c];if(l.isInterleavedBufferAttribute){const d=p/e;for(let u=0,h=l.count;u<h;u++)for(let m=0;m<e;m++){const _=l.getComponent(u,m);a.setComponent(u+d,m,_)}}else o.set(l.array,p);p+=l.count*e}return i!==void 0&&(a.gpuType=i),a}const pi=["gggggggsrrrrrrrrgggggggggggggssggrrrggggggggggsggggggggggggggggggggggggggdddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrgdggdgrrrrrrrrrrrrrrrrrrrrrrrrrrrgggrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","gggggggssrrrrrrrrrrrrgggggggssggggrrgggggggggggggggggggggggggggggggggggggggdddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrggddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ggggggggsrrrrrrrrrrrssggggggggggggrrgggggggggggggggggggggggggggggggggggggggggdddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ggggggggssrrrrrrrrrrsssgggggggggggggggggggggggggggggggggggggggggggggggggggggggdddrrrrrrrrrrrrrrrrrrrrrrrrrrrrdddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ggggggggssrrrrrrrrrrssssggggggggggggggggggggggggggsssggggggggggggggggggggggggggddddddddrrrrddddrrrrrrrrrrrrrrddddddddddrrrrrrrrrrrrrrrrrrddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","gggggggsssrrrrrrrrrrsssgggggggggggggggggggsggggggsssggggggggggggggggggggggggggggddddddddddddddddrrrrrrrrrrrrddddddddddddrrrrrrrrrrrrrrrrdddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ssggggssssrrrrrrrrrrsssgggggggggggggggggggssggggssssggggggggggggggggggggggggggggddddddddddddddddrrrrrrrrrrrrddddddddddddrrrrrrrrrrrrrrrrddddddddddggdrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ssggggssssrrrrrrrrrrsssgggggggggggggggggggssssssssssgggggggggggggggggggggggggggggdddddddddddddddrrrrrrrrrrrrrddddddddddrrrrrrrrrrrrrrrrdddddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ssgggsssssrrrrrrrrrrsssggggggggggggggggggggsssssssggggggggggggsgggggggggggdddgggggddddddddddddddrrrrrrrrrrrrrrrddddddrrrrrrrrrrrrrrrrdddddddddddggggdgdrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ssggsssssrrrrrrrrrrrrssgggggggggggrrsggggggggsssssggggggggggggssggggggggggdddgggggddddddddddddddrrrrrrrrrrrrrrrrddddrrrrrrrrrrrrrrrrddddddddddddggddddggrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","sssgsssrrrrrrrrrrrrrrssssgsssssggsssggggggggggsssgggggggggggggssggggggggggdddggggdddddddddddddddrrrrrrrrrrrrrrrrddddrrrrrrrrrrrrrrrrddddddddddddgggddgggrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ssssssrrrrrrrrrrrrrrrrsssssssssssssgggggggggggsssggggggggggggggsggggggggggddgggggdddddddddddddddrrrrrrrrrrrrrrrrdddddrrrrrrrrrrrrrrrdddddddddddddgdddggrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","rgggggrrrrrrwwwwwwwwwwwwssssssssssgggggggggggsssrrggggggggggggggssgggggggddgggggdddddrrrrrrdddddrrrrrrrrrrrrrrrrdddddddddddrrrrrrrrrddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","gggggggrrrrrwwwwwwwwwwwwsssssggggggggggggggggsssggggggggggggggggssggggdgdddggggdddddrrrrrrrrddddrrrrrrrrrrrrrrrrddddddddddddrrrrrrrrddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ggggggggrgrrwwwwwwwwwwwwrrrrggggggggggggggggggggggggggggggggggggssssssdddddgggddddddrrrrrrrrddddrrrrrrrrrrrrrrrrddddddddddddrrrrrrrrddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","gggggggggggrwwwwwwwwwwwwrrrrgssggggggggggggggggggggggggggggggggggsssssddddgggddddddddrrrrrrdddddrrrrrrrrrrrrrrrrdddddddddddddrrrrrrdddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","gggggggggggswwwwwwwwwwwwwwwwwwwwgggggggggggggggggggggggggggggggggggsssdddggggdddddddddddddddddddrrrrrrrrrrrrrrrrddddddddddddddddddddddddddddddrrdddddddrrrrrrrrrrrrrrddddddrrrrrrrrrrrrrrrrrrrrr","gggggssgggsswwwwwwwwwwwwwwwwwwwwggggggggggggggggggggggggggggggggggggssddggggggddddddddddddddddddrrrrrrrrrrrrrrrrdddddddddddddddddddddddddggdgggrddddddddrrrrrrrrrrrrddddddddrrrrrrrrrrrrrrrrrrrr","ggggsssssssswwwwwwwwwwwwwwwwwwwwgggggggggggggggggggggggggggggggsgggggsddggggggggddddddddddddddddrrrrrrrrrrrrrrrrddddddddddddddddddddddddrggggggrddddddddrrrrrrrrrrrrddddddddrrrrrrrrrrrrrrrrrrrr","gggrsssssssswwwwwwwwwwwwwwwwwwwwgggggggggggggggggsssgggggggssssssggggsddgggggggggdddddddddddddddrrrrrrrrrrrrrrrdddddddddddddddddddddddddddddddrdddddddddrrrrrrrrrrrdddddddddrrrrrrrrrrrrrrrrrrrr","gggrsssgwwwwwwwwwwwwwwwwwwwwwwwwwwwwgggggggggggggssssssssssssssssgggssddrgggggggggddddddddddddddrrrrrrrrrdddddddddddddddddddddddddddddddddddddddddddddddrrrrrdddddddddddddddrrrrrrrrrrrrrrrrrrrr","ggggssggwwwwwwwwwwwwwwwwwwwwwwwwwwwwggggggggggggggsssssssssssssssgggssddggggggggggggddddddddddddrrrrrrrrddddddddddddddddddddddddddddddddddddddddddddddddrrrrddddddddddddddddrrrrrrrrrrrrrrrrrrrr","ggggggggwwwwwwwwwwwwwwwwwwwwwwwwwwwwggggggggggggggsssssssssssssssssggggggggggggdgggggdddddddddddrrrrrrrrddddddddddddddddddddddddddddddddddddddddddddddddrrrrddddddddddddddddrrrrrrrrrrrddddrrrrr","ggggggggwwwwwwwwwwwwwwwwwwwwwwwwwwwwgggggggggggggsssssssssssssssssggggggggggggddggggggddddddddddrrrrrrrdddddddddddddddddddddddddddddddddddddddddddddddddrrrrdddddddddddgdddrrrrrrrrrrdddddddrrrr","ggggggggwwwwwwwwwwwwwwwwwwwwwwwwwwwwgggggggggggggssssssssssssssssssgggggggggggggggggggdddddddrrrdddddddddddddddddddddrrddddddddddddddddddddddddddddddddddrrrddddddddddgggddrrrrrrdddddddggddrrrr","ggggggggwwwwwwwwwwwwwwwwwwwwwwwwwwwwgggggggggggggsssggsssssssssssssgrrrggrgggggggggggdddddddrrrrddddddddddddddddddddrrrrddddddddddddddddddddddddddddddddddrrdddddddddggggrrrrrrrddddddddgggrrrrr","ggggggggwwwwwwwwwwwwwwwwwwwwwwwwwwwwsssggggggggggggggggssssssssssgsgrrrrrrrrggrggggggdddddddgrrrddddddddddddddddddddrrrrdddddddddddddddddddddddddddddddddgrrddddddddrrrrrrrrrrrrddddddddrrrrrrrr","ggggggggwwwwwwwwwwwwwwwwwwwwwwwwwwwwgsssssgggggggssssgggssssssssssggrrrrrrrrrrrrggggdddddddggrrrdddddddddddddddddddrrrrrrdddddddddddddddddddddddddddddddddrddddddddrrrrrrrrrrrrrrddddddrrrrrrrrr","gggggggswwwwwwwwwwwwwwwwwwwwwwwwsggggggsssrgggrrsssssssssssssssssssgrrrgggrrrrrrrgggdddddddgggddgggggddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrddddddddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","gggggggswwwwwwwwwwwwwwwwwwwwwwwwgggggggsssgggrrrssssssssssssssssssssrrgggggggrrrrgggdddddddgggggggggggddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrddddddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ggggggggwwwwwwwwwwwwwwwwwwwwwwwwggggggggssggrrrrsssssssssssssssssgssrrggggggggrrrrgggddddddgggggggggggddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrdddddrrdddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ggggggggwwwwwwwwwwwwwwwwwwwwwwwwggggggggssrgrrrssssssssssssssssssgsssrgggggggggrrrrggdddddddggggggggggddddddrrrrgggrrrrrrrrrrrrrrrrrrrrrrrrrrrrddddddrrdddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","sgggggggggggwwwwwwwwwwwwwwwwwwwwwwwwggggssggsssssssssssssssssssssgssssggggggggggrrrgggdddddddggggggggddddddddgggggddrrrrrrrrrrrrrrrrrrrrrrrrrdddddddddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","gggggggggssswwwwwwwwwwwwwwwwwwwwwwwwgggggggggssssssssssssssssssssssssgggggggggggrrrggggddddddddddddddddddddddggggdddrrrrrrrrrrrrrrrrrrrrrrrrddddddddddddddddddddrrrrrrrrrrrrrrrrrrrddddrrrrrrrrr","gggggggggssswwwwwwwwwwwwwwwwwwwwwwwwgggggggggsssssssssssssssssssssssgggggggggggggrrggggdddddddddddddddddddddddggddddrrrrrrrrrrrrrrrrrrrrrrrrddddddddddddddddddddrrrrrrrrrrrrrrrddddddddddrrrrrrr","gggggggggssgwwwwwwwwwwwwwwwwwwwwwwwwrgggggssssssssssssssssssssssssssgggggggggggggrrgggggddddddddddddddddddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrdddddddddddddddddddrrrrrrrrrrrrrrrdddddddggddddrrrrr","gggggggggssgggggwwwwwwwwwwwwwwwwwwwwwwwwggsssssssssssssssrrssssssssggggggggggggggrrgggggdddddddddgggggddddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrdddddddddddddrrrrrrrrrrrrrrrrrrrrrdddgggggggdddrrrrr","ggggggsssssgggggwwwwwwwwwwwwwwwwwwwwwwwwgggsssssssssssssrrrrsssssssgggggggggggggrrrgggggddddddggggggggggddddddddddddrrrrrrrrrrrrrrrrrrrrrrrrddddddddddddrrrrrrrrrrrrrrrrrrrrrrggggggggggggddrrrr","rrssssssssggggggwwwwwwwwwwwwwwwwwwwwwwwwggggssssssssssssrrrrssssssssggggggggggrrrrrgggggdddddggggggggggggdddddddddddrrrrrrrrrrrrrrrrrrrrrrrrddddddddddddrrrrrrrrrrrrrrrrrrrrrrggggggggggggddrrrr","rrssssssssggggggwwwwwwwwwwwwwwwwwwwwwwwwggggggggsssssssssrrssssssgsssgggrrgggrrrrrgggggddddddggggggggggggggddddddddddrrrrrrrrrrrrrrrrrrrrrrddddddddddddddrrrrrrrrrrrrrrrrrrrrrdgggggggggggdddrrr","rrrssssssggggggggggrwwwwwwwwwwwwwwwwgggggggggggggggssssssssssssggrrrrrggggggggrrrgggggddddddggggggggggggggggggdddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddgggggggggggdddddd","rrrrrsssssggggggggggwwwwwwwwwwwwwwwwggggggggggggggggssssssssssggggrrrrggggggggrrgggggdddddddggggggggggggggggggdddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddgggggggggggdddddd","grrrrrggggggggggggggwwwwwwwwwwwwwwwwggggggggggggggggggggssssggggggggggggggggggggggggddddddddgggdgggggddgggggdddgggddddddddddddddddddggddggddddddddddddddddddddddddddddddddddddgddggddgggddgddddd","ggrrrrggggggggggggggwwwwwwwwwwwwwwwwgrrggggggggggggggggggggggggggggggggggggggggggggrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","ggrrrgggggggggrrrgggggggwwwwwwwwwwwwwwwwwwwwggggrrrggggggggggsssggggggpppppppgggppppppppppppppppppppppppppppppppprrrrrrrrrrrrrrppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","ggrrrgggggggggrrrrggggggwwwwwwwwwwwwwwwwwwwwgggsrrrrggggggggsssssssssspppppppppppppppppppppppppppppppppppppppppprrrrrrrrrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","grrrrrggggggggrrrgggggggwwwwwwwwwwwwwwwwwwwwggssrrrggggggggssssssssssspppppppppppppppppppppppppppppppppppppppppprrrrrrrrrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","rrrrrrgggggrrrrgggggggggwwwwwwwwwwwwwwwwwwwwgsssrrggggggggggsssssssssspppppppppppppppgppppppppppppppppppppppppppprrrrrrrrrrrrrrppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","gggssgggggrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwrggggggggggggsssssssssppppppppppppgggggppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","gggggggggggrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwggggggggggggggssssssssgggggggggggggggggpppppppppppppppppppppppppppppppppppppppppppppppppprrrpppppppppppppppppppppppppppppppppppppppppppppppppppp","ggggsssggggggrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwggggggggggggggsssssssgggggggggggggggggppppppppppppppppppppppppppppppppppppppppppppppppppprrrpppppppppppppppppppppppppppppppppppppppppppppppppppp","gggsssssrggggrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwggggggggggggggsssssssggggggggggggggppppppppppppppppppppppppppppppppppppppppppppppppppppprrrrrppppppprrpppppppppppppppppppppppppppppppppppppppppp","gggsssssssgssssswwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwggggggggggggggrsssssggggggggggggggpppppppppppppppppppppppppppppppppppppppppppppppppppppprrrrrrrppppprrpppppppppppppppppppppppppppppppppppppppppp","gggggssssssssssswwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwggggggggggggggrrssssgggggggggggggppppppppppppppppppppppppppppppppppppppppppppppppppppppprrrrrrrrpppprrpppppppppppppppppppppppppppppppppppppppppp","ggggggggsssssssswwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwgggggggggggggggrssssgggggggggggggppppppppppppppppppppppppppppppppppppppppppppppppppppppprrrrrrrrpppprrpppppppppppppppppppppppppppppppppppppppppp","gggggggggssssssswwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwgggggggggggggggrsssssggggggggggggppppppppppppppppppppppppppppppppppppppppppppppppppppppprrrrrrrrpppprrpppppppppppppppppppppppppppppppppppppppppp","ggggggggggsssssswwwwwwwwwwwwwwwwwwwwwwwwwwwwrrggggggggggggggggggsssssggggggggggrrrrrrrrppppppppppppppppppppppppppppppppppppppppppppppppprrrrrrrrpppprrpppppppppppppppppppppppppppppppppppppppppp","gggggggggggssssswwwwwwwwwwwwwwwwwwwwwwwwwwwwrrggggggggggggggggggssssssggggggggrrrrrrrrrrppppppppppppppppppppppppppppppppppppppppppppppppprrrrrrppppprrpppppppppppppppppppppppppppppppppppppppppp","gggggggggggssssswwwwwwwwwwwwwwwwwwwwwwwwwwwwrrggggggggggggggggggssssssgggggrrrrrrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrppppppppppppppppppppppppppppppprrrrrrrrrrr","ggggggggggggsssswwwwwwwwwwwwwwwwwwwwwwwwwwwwrrgggggggggggsggggggssssssggggrrrrrrrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppprrrrrrrrrrrr","sgggggggggggggssssssssssssssssssssssrrrrrrrrrrrgggggggssrgggggggssssssgggrrrrrrrrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppprrrrrrrrrrrr","ggggggggggggggggssssssssssssssssssssrrrrrrrrrrrrggggggsrrgggggggssssssgggrrrrrrrrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppprrrrrrrrrrrr","ggggggggggggggggssssssssssssssssssssrrrrrrrrrrrgggggggrrrgggggggssssssggggrrrrrrrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppprrrrrrrrrrrr","ggggggggggggggggsssssssssssssssssssssrrrrrgrggggggggggrrrgggggggssssssgggggrrrrrrrrrrrrppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrppppppppppppppppppppppppppppppprrrrrrrrrrr","rgggggrrgggggggsrrrrrrrgsssssssssssssssssgggggggggggggrrgggggggsssssssgggggppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppp","rggggrrrgggggggsrrrrrggggggggssssssssssssgggggggrrrgggggggggggsssssssgggggpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppp","rrrrrrrgggggggggggggggggggggggggggsssssssggggggsrrrrggggggggssssssssgggggppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppp","rrrrrrgggggggggggggggggggggggggggggsssssssggggggrrrggggggggssssssssgggggpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppp","grrrrgggggggggggggggggggggggggggggggsssssssggggggrrgggggssssssssssgggggpppppppppppgggppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppp","ggrrrggggggggggggggggggggggggggggggggsssssssgggggggggggsssssssssgggggggpppgggggggggggppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrrppppppppppppppppppppppppppppppppppppppppp","ggrrrggggggggggggggggggggggggggggggggssssssssgggggggggsssssssssgggggggpppggggggggggggpppprrrrrrpppppppppprrrrrrrrppppppppppppppppppppppppppppppppppprrrrrrrppppppppppppppppppppppppppppppppppppp","grrrrgggggggggggggggggggggggggggggggggssssssssgggggggssssssssggggggggsppggggggggggggppppprrrrrrpppppppppprrrrrrrrrppppppppppppppppppppppppppppppppppprrrrrrppppppppppppppppppppppppppppppppppppp","rrrrsggggggggggggggggggggggggggggggggggssssssssssgggssssssssggggssssssppggggggggggppppppppppppppppppppppprrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","ggrrggggggggggggggggggggggggggggggggggggsssssssssssssssssssggggggsssssppgggggggggppppppppppppppppppppppppprrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","ggggggggggggggggggggggggggggggggggggggggggssssssssssssssssgggggggssssspppgggggpppppppppppppppppppppppppppprrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","gggggggggggggggggggggggggggggggggggggggggggsssssssssssssssggggggggsssspppgggppppppppppppppppppppppppppppprrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","ggggggggggggggggggggggggssggggggggggggggggggggsssssssssssggggggggssssrgrgggpppppppppppppppppppppppppppppprrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp","gggggggggggggggggggggggssgggggggggggggrrggggggggssssssssssgggggggssssrggrrppppppppppppppppppppppppppppprrrrrrrrrrrrppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppppp","gggrsggggggggggsgggggsssgggggggggggggrrrrggggggggsssssssssgggggggsssssgrrrppppppppppppppppppppppppppppprrrrrrrrrrrrrrrrrrrrrrrrppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppppr","ggrrrssggggggggssgggssssggggggggggggrrrrrrrgggggggssssssssggggggggssssgrrrpppppppppppppppppppppppppppprrrrrrrrrrrrrrrrrrrrrrrrrppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppprr","grrrrrrrgggggggsssssssssgggggggggggsrrrrrrggggggggssssssssgggggggggsssrrrrpppppppppppppppppppppppppppprrrppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppprr","rrrrrrrrrrggggggsssssssggggggggggggsrrgggggggggggsssssssssggggggggggssrrrrpppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppprr","rrrrrrrrrrrggggggsssssggggggggggggggggggggggggggsssssssssgggssggggggsgrrrrpppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppprr","rrrrrrrrrrggggggggsssgggggggggggggggggggggggggssssssssssggggsggggggsssrrrppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppprr","ggssrrrrrgggggggggsssgggggggggggggggggggggsssssssssssssssgggggggggsssspppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppppppppppppppppppppprr","ggggggrrggggggggggssssgggggggggggggggggggssssssssssssssgggsggggsssssssppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrrpppppppppppppppppprrpppppppppppppppppppppprr","gggggggggggggggggsssssrgggggggggggggggsssssssssssssgggggsssssgssssssssppppppppppppppppprrrrrrrrrrpppppppppppppppppppppppppppppppppppppppprrrrrrrrrrrpppppppppppppppppprrpppppppppppppppppppppprr","gggggggggssggggggsssssgggggggggsssssssssssssssssggggggggsssssssssssssspppppppppppppppprrrrrrrrrrrrppppppppppppppppppppppppppppppppppppppprrrrrrrrrrppppppppppppppppppprrpppppppppppppppppppppppr","gggggggggssgggggggggggggggggggssssssssssssssssgggggggggrssssggsssssssspppppppppppppppprrrrrrrrrrrrpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppp","ggggggggggsssggggggggggggggggssssssssssssssgggggggrrrrrggssgggsssssssspppppppppppppppprrrrrrrrrrrppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppp","gggggggggggssgggggggggggggggsssssssssssssgggggggggrrrrggggggggsssssssspppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppp","ggggggggggggggggggggggggggggssssssssssssgggggggggggggggggggggssssssssspppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppp","ggggggggggggggggggggggggggggsssssssssssggggggggggggggggggggsssssssssssppppppppppppppppppppppppppppppppppppppprrppppppppppppppppppppppppppppppppppppppppppppppppppppppprrpppppppppppppppppppppppp","gggggggggggggggggggggggggggssssssssssssggggggggggggggssggssssggggggsssppppppppppppppppppppppppppppppppppppppprrppppppppppppppppppppppppppppppppppppppppppppppppppppppprrrppppppppppppppppppppppp","ggggggggggggggggggggggggggsssssssssssssgggggggggggsssssssssgggggggggsspppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrrrrrrrrrrrrrrrrrrrrppppp","gggsggggggggggggggsssssssssssssssssssssggggggggggsssssssssggggggggggggppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrrrrrrrrrrrrrrrrrrrrrppp","ggsssggggggggggrrrrrrrrrrrrsssssssssssssggggggggrrrrrrrssggggggggggggggpppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppprrrrrrrrrrrrrrrrr","gggsggggggggggrrrrrrrrrrrrrrssssssssssssrggggggrrrrrrrrrsggggggggggggggppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwpppppppprrrrrrrrrrrrrrrr","ggggggggggggggrrrrrrrrrrrrrrssssssssssssrggggrrrrrrrrrrrggggggggggggggggppppppppppppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwpppppppprrrrrrrrrrrrrrrr","gggggggggggggrrrrrrrrrrrrrrrssssssssssssrgggrrrrrrrrrrrggggggggggggggggggpppppppppppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwpppppppprrrrrrrrrrrrrrrr","ggggggggggggrrrrrrrrrrrrrrrrssssssssssssrrggrrrrrrrrrrrggggggggggggggggggpppppppppppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","gggggggggrrrrrrrrrrrrrrrrrrrssssssssssssrrrrrrrrrrrrrrrgggggggggggggggggpppppppprgppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","rrrrrrrrrrrrrrrrrrrrrrrrrrrrgsssssssssggrrrrrrrrrrrrrrrrggggssggggssgggppppppgggggppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","rrrrrrrrrrrrrrrrrrrrrrrrrgggggssssssssggggggggrrrrrrrrrrsgggsssssssssgppppppgggggggpppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","rrrrrrrrrrrrrssssgggggggggggggssssssssggggggggggsssggggssssssssssssssspppppgggggggggppppppppppppppppppppprrpppppwwwwwwwwwwwwwwwwwwwwwwppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","rrrrrrrrrrrrsssgggggggggggggggssssssssgggggggggggggggggssssssssssssssgpppppgggggggggpppppppppppppppppppprrrrppppwwwwwwwwwwwwwwwwwwwwwwppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","rrrrrrrrrrrrssggggggggggggggggssssssssggggggggggggggggggssssssssssssggppppggggggggggpppppppppppppppppppprrrrppppwwwwwwwwwwwwwwwwwwwwwwppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","rrrrrrrrrrrrgggggggggggggggggggssssssssggggggggggggggggggggggggssssggggppppppppppgrrppppppppppppppppppppprrpppppwwwwwwwwwwwwwwwwwwwwwwppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","rrrrrrrrrrrrsggggggggggggggggggssssssssggggggggggggggggggggggggsssgggggpppppppppppppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","grrrrrrrssrrsgggggggggsggggggggssssssssggggggggggggggrrrrrgggggsssgggggpppppppppppppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","rrrrrrrgsssgggggggggggsssggggggssssssssgggggggggggggrrrrrrrggggggggggggpppppppppppppppppppppppppppppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","gggrggggggggggggggggggggsggggggssssssssggggggggggggrrrrrrrrrggggggggggggppppgpppppppppppppppppppppppppppppppppppppppppppppppppppwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","gggggggggggggggggggggggggggggggsssssssggggggggggggrrrrrrrrrrrrrggggggggggpppgggppggggpppppppppppprrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","gggggggggggggggssssgggggggggggssssssssgggggsssggggrrrrrrrrrrrrrrgggggggggpppgggggggggppppppppppprrrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","ggggggggggggggsssssgggggggggssssssssssgggggsssgggggrrrrrrrrrrrrgggggggggggggggggggggpppppppppppprrrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","ggggggggggggggssssggggggggsssssssssssggggggggggggggggggggrrrgggggggggggggggggpppppgppppppppppppprrrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","gggggggggggggggggggggssssssssssssssssgggggggggggggggggggggggggggggggggggrrggrrrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","ggggggggggggggggggggssssssssssssssssssgggggggggggggggggggggggggggggggggrrrrrrrrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","gggggggggggssgggggsssssssssssssssggssssssssgggggggggggggggggggggggggggrrrrrrrrrrrrgrgrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","ggggggggggggsggggsssssssssssggggggggssssssssggggggggggggggggggggggggrrrrrrrrrrrrgggggggrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","gggggggggggggggggssssssssggggggggggggssssssssgggggggggggggrrrrrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","ggggggggggggggggssssssssggggggggggggggggssssggggggggggssgrrrrrrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","ggggggggggggggggsssssssgggggggggggggggggggggggggggggggssrrrrrrrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","gggggggggggssgggsssssssggggggggggggggsggggggggggggggggsrrrrrrrrrrrrrrrrrwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww","ggggggggggssrrggrrrrrssgggggggggggggrrrrggggggggggggrrrrrrrrrrrrrrrrrrrrggggrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","gggssggggggsrrggrrrrrrsggggggggggggggrrggggggggggggrrrrrrrrrrrrrrrrrrrrrrrgrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ggrrsgggggggggggrrrrrrrggggggggggggggggggggggggggrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr","ggrrsggggggggggggrrrrrrrggggggggggggggggggggggggrrrrrrrrgrrrrrrrrrrrrrrrrrgrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr"],Jn=["....#######.....####......###...........###############...######################################",".....#####.......##........##...........###############...######################################",".....#####.......#.........#................#...######......########....########################",".....#####.......#.........#....................######......########.......#####################",".....#####.......#..............................########..########..........####################","...########.....................................########..########.........#####################","#..###..................####..............####..########......####......########################","######......##........###.................####..########......####......########################","##..............................................########...............#....######....##########","##..................................##..........########............#..#....######....##########","##..................................##..........####........................##........##########","##................................####..........####........................##........#####...##","..................................########....##..........##.................#.......###......##",".......................#..........########....##..........##.................#....######....####","..................#..###..........########............##################........################","..................#..###..........########............##################..##....################","..................##................######................############..........##########.#####","..................##................######................############..........#######......###","............................##......######................############......###########.......##","#...........................##......######................############......###########.......##","##......##........####..........####..####......................................................","####....##........####..........####..####......................................................","############............##..............................########................................","############............##......................#..#....########................................","....####................#............................................#..........................","....####............................................................##....#.....................","...............................#....####............................####..#.....................","...............................#....####............................####..#.....................","......................##............########........................####..#.....................","......................###...........########..............................#...............######","..................########..##......########..............................#...............######","..................############......########..............................#...............######","#..#....####............######............................................#.....................","####.......#............######............................................#.....................","####....................##................................................#.....................","####....................##..................####....#####.................####..................","##...................................................####..............................#........","##...................................................####.......................................","##..............######............###...............#####................#......................","##..............######.............##..............#############.........#.....................#","#####.............####.............##..............#.....................#.....................#","######............####..........#..##..............#.....................#.....................#","#.##.....................................................................#.........#...........#","...........#...............................######...................######.........#...........#","........................####...............######..................................#............","........................####.......................................................#............","......................................................##...........................#............","...................................................................................###########..","#..###########......########............................................................########","##############......########............................................................########","##############......########............#.......................................................","##############......########............#.......................................................","######..................................#...........##..........................................","######..................................##..........##..........................................","####.#..................#######..#..............................................................","####....................##########..............................................................","........................########................######..........................................","........................########................######..........................................","................................############....................................................","................................############....................................................","............................########............................................................","............................########............................................................","......#####..###################################################################################","##..############################################################################################"],wm=[[380,392,720,500],[372,560,720,700],[600,300,800,420],[960,320,1120,420]];for(let r=0;r<Jn.length;r++){let t=Jn[r];for(const[e,n,i,s]of wm){if(r*16+8<n||r*16+8>s)continue;const o=Math.max(0,Math.floor(e/16)),a=Math.min(t.length,Math.ceil(i/16));t=t.slice(0,o)+".".repeat(Math.max(0,a-o))+t.slice(a)}Jn[r]=t}const as=1536,ps=1024,gc=1.5,fn=8,B=Math.SQRT2,Vi=Math.SQRT1_2;let ri=7;const qt=()=>(ri=ri*16807%2147483647)/2147483647,Ut=(r,t)=>r+qt()*(t-r),Ce=(r,t)=>{let e=r*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295},vp=r=>r*r*(3-2*r);function _e(r,t){const e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=Ce(e,n),a=Ce(e+1,n),p=Ce(e,n+1),c=Ce(e+1,n+1),l=vp(i),d=vp(s);return o+(a-o)*l+(p-o)*d+(o-a-p+c)*l*d}const ii=(r,t)=>_e(r,t)*.6+_e(r*2.1,t*2.1)*.28+_e(r*4.3,t*4.3)*.12,cs=r=>new Zt(r),er=(r,t,e=0)=>new I(r,e,t*B),xp=new Map;function Hr(r,t={}){const e=r+(t.side??"")+(t.vc?"v":"");let n=xp.get(e);return n||(n=new dc({color:t.vc?16777215:cs(r),flatShading:!0,side:t.side??vn,vertexColors:!!t.vc}),xp.set(e,n)),n}function mt(r,t,e={}){const n=new Ne(r,Hr(t,e));return n.castShadow=!0,n.receiveShadow=!0,n}function St(r,t,e=.07,n=0){const i=r.index?r.toNonIndexed():r,s=i.getAttribute("position"),o=cs(t),a=new Float32Array(s.count*3);for(let c=0;c<s.count;c+=3){const l=1+(qt()-.5)*2*e;for(let d=0;d<3;d++)a[(c+d)*3]=o.r*l,a[(c+d)*3+1]=o.g*l,a[(c+d)*3+2]=o.b*l}if(n){const c=new Map;for(let l=0;l<s.count;l++){const d=`${s.getX(l).toFixed(2)},${s.getY(l).toFixed(2)},${s.getZ(l).toFixed(2)}`;let u=c.get(d);u||c.set(d,u=[Ut(-n,n),Ut(-n,n),Ut(-n,n)]),s.setXYZ(l,s.getX(l)+u[0],s.getY(l)+u[1],s.getZ(l)+u[2])}i.computeVertexNormals()}i.setAttribute("color",new We(a,3));const p=new Ne(i,Hr("#fff",{vc:!0}));return p.castShadow=!0,p.receiveShadow=!0,p}const se=(r,t,e)=>new Gt(r,t,e,Math.max(1,Math.round(r/10)),Math.max(1,Math.round(t/10)),Math.max(1,Math.round(e/10)));function q(r,t,e,n){return r.position.set(t,e,n),r}const Ve=[],ve=new Jt;let Qi;function pe(r,t,e,n=!0){Ve.push({g:r,depth:t,kind:e,block:n,ref:Qi})}function Jr(r,t,e,n){const i=new Jt,s=t+e*.95,o=(s-t)*B,a=er(r,s),p=St(new Yt(e*.1,e*.16,o,7,3),"#6b4a2e",.12,e*.02);i.add(q(p,a.x,o/2,a.z));for(let d=0;d<3;d++){const u=St(new Yt(e*.04,e*.07,e*.7,5),"#5e4028",.1),h=d/3*Math.PI*2+qt();u.rotation.set(Math.cos(h)*.8,0,Math.sin(h)*.8),i.add(q(u,a.x+Math.sin(h)*e*.2,o*.75,a.z-Math.cos(h)*e*.2))}const c=n??["#4c8a2c","#5a9c33","#68ad3b","#3f7826","#73b844"],l=7;for(let d=0;d<l;d++){const u=d/l*Math.PI*2+qt(),h=d===0?0:e*Ut(.32,.5),m=e*(d===0?.62:Ut(.4,.52)),_=St(new sn(m,1),c[(d+Math.floor(qt()*5))%c.length],.1,m*.12);i.add(q(_,a.x+Math.cos(u)*h,o+(d===0?e*.12:Ut(-.25,.3)*e),a.z+Math.sin(u)*h*.8))}for(let d=0;d<3;d++){const u=qt()*Math.PI*2,h=St(new oi(e*.06,e*.3,4),"#5e4028",.1);h.rotation.set(Math.cos(u)*1.2,0,Math.sin(u)*1.2),i.add(q(h,a.x+Math.sin(u)*e*.12,e*.04,a.z+Math.cos(u)*e*.12))}pe(i,s,"tree")}function uc(r,t,e){const n=new Jt,i=t+e*2.25,s=(i-t)*B,o=er(r,i),a=(qt()-.5)*.5*e,p=9;let c=new I(o.x,0,o.z);for(let d=0;d<p;d++){const u=d/p,h=(d+1)/p,m=new I(o.x+Math.sin(u*1.6)*a,u*s,o.z),_=new I(o.x+Math.sin(h*1.6)*a,h*s,o.z),g=m.distanceTo(_),f=mt(new Yt(e*.075,e*.095,g*1.05,7),d%2?"#8a6a40":"#78592f");f.position.copy(m).lerp(_,.5),f.quaternion.setFromUnitVectors(new I(0,1,0),_.clone().sub(m).normalize()),n.add(f),c=_}const l=9;for(let d=0;d<l;d++){const u=d/l*Math.PI*2+qt()*.4;n.add(_m(c,u,e*Ut(1,1.25),e*.24,d%2?"#4f9a34":"#3f8429"))}for(let d=0;d<3;d++){const u=mt(new sn(e*.08,0),"#6a4a22");n.add(q(u,c.x+Math.cos(d*2.1)*e*.1,c.y-e*.1,c.z+Math.sin(d*2.1)*e*.1))}pe(n,i,"palm")}function _m(r,t,e,n,i){const o=[],a=new I(Math.cos(t),0,Math.sin(t)),p=new I(-a.z,0,a.x),c=d=>r.clone().addScaledVector(a,d*e).add(new I(0,Math.sin(d*Math.PI*.7)*e*.22-d*d*e*.55,0));for(let d=0;d<7;d++){const u=d/7,h=(d+1)/7,m=c(u),_=c(h),g=n*Math.sin(Math.PI*Math.min(1,u*1.1+.08))*(d%2?.75:1),f=n*Math.sin(Math.PI*Math.min(1,h*1.1+.08))*(d%2?1:.75),M=m.clone().addScaledVector(p,g),v=m.clone().addScaledVector(p,-g),x=_.clone().addScaledVector(p,f),R=_.clone().addScaledVector(p,-f),A=m.clone().add(new I(0,n*.15,0)),S=_.clone().add(new I(0,n*.15,0));for(const[b,L,w]of[[M,A,x],[A,S,x],[A,v,R],[A,R,S]])o.push(b.x,b.y,b.z,L.x,L.y,L.z,w.x,w.y,w.z)}const l=new Se;return l.setAttribute("position",new $t(o,3)),l.computeVertexNormals(),mt(l,i,{side:He})}function ki(r,t,e,n=!1){const i=new Jt,s=t+e*.55,o=(s-t)*B,a=er(r,s);for(let p=0;p<5;p++){const c=qt()*Math.PI*2,l=p?e*Ut(.25,.45):0,d=e*(p?Ut(.38,.5):.55);i.add(q(St(new sn(d,1),["#4a8a2e","#5a9a36","#3e7a28"][p%3],.12,d*.15),a.x+Math.cos(c)*l,o*.75+Ut(-.1,.15)*e,a.z+Math.sin(c)*l*.7))}if(n)for(let p=0;p<8;p++){const c=qt()*Math.PI*2;i.add(q(mt(new sn(e*.08,0),["#f4f0e0","#c879d8","#f2c94c"][p%3]),a.x+Math.cos(c)*e*.45,o*.9+Ut(-.2,.3)*e,a.z+Math.sin(c)*e*.4+e*.2))}pe(i,s,"bush")}const ts=["#d9bb8c","#d3b383","#dcc296","#cfae7e"];function Ye(r,t,e,n,i,s={}){const o=s.group??new Jt,a=t-r,p=n*B,c=i*B,l=(r+t)/2,d=e*B-p/2,u=s.color??ts[Math.floor(qt()*ts.length)];o.add(q(St(se(a,c,p),u,.06),l,c/2,d));const h=3;for(const[_,g,f,M]of[[a,h,l,d-p/2+h/2],[a,h,l,d+p/2-h/2],[h,p,r+h/2,d],[h,p,t-h/2,d]])o.add(q(St(se(_,5,g),u,.05),f,c+2.5,M));o.add(q(St(se(a-2*h,1,p-2*h),"#e6cfa2",.05),l,c+.5,d));const m=e*B+.6;if(s.door!==void 0){const _=Math.min(c*.55,34);o.add(q(mt(new Gt(18,_+3,1.5),"#8a6a44"),s.door,(_+3)/2,m)),o.add(q(mt(new Gt(14,_,1.6),"#5a3a22"),s.door,_/2,m+.3)),o.add(q(mt(new Gt(24,3,8),"#bfa478"),s.door,1.5,m+4))}for(const _ of s.win??[]){const g=c*.68;o.add(q(mt(new Gt(12,13,1.4),"#7a5a38"),_,g,m)),o.add(q(mt(new Gt(8,9,1.6),"#2a2018"),_,g,m+.2))}if(s.beams!==!1)for(let _=r+10;_<t-6;_+=18){const g=mt(new Yt(1.6,1.6,9,5),"#6a4a2c");g.rotation.x=Math.PI/2,o.add(q(g,_,c-6,m+3))}return s.noAdd||pe(o,e,"house"),o}function vr(r,t,e,n,i,s,o,a={}){const p=a.group??new Jt,c=t-r,l=n*B,d=i*B,u=(r+t)/2,h=e*B-l,m=e*B;for(const v of[r+3,t-3])for(const x of[h+3,m-3])p.add(q(mt(new Yt(1.8,2,d,5),"#6a4a2c"),v,d/2,x));const _=16*B;p.add(q(St(se(c-8,_,l*.5),"#8a5e36",.1),u,_/2,m-l*.3));const g=["#e8892e","#d94a3a","#e8c440","#7aa83a","#a0522d"];for(let v=0;v<Math.floor(c/8);v++){const x=mt(new sn(Ut(2.5,4),0),g[Math.floor(qt()*g.length)]);p.add(q(x,r+8+qt()*(c-16),_+2.5,m-l*.3+Ut(-l*.2,l*.2)))}for(let v=0;v<2;v++){const x=mt(new Yt(4,5,10,7),"#b0683a");p.add(q(x,r+6+v*9,5,m+5))}const f=Math.max(4,Math.round(c/14)),M=c/f;for(let v=0;v<f;v++){const x=mt(new Gt(M+.2,1.2,l+10),v%2?o:s);x.rotation.x=.32,p.add(q(x,r+M*(v+.5),d+2,h+(l+10)/2-2));const R=mt(new Gt(M+.2,7,1),v%2?o:s);p.add(q(R,r+M*(v+.5),d-4.5-1.6,m+6.5))}return a.noAdd||pe(p,e+4,"stall"),p}function mn(r,t,e=16){const n=new Jt,i=St(se(e,e*.9,e),"#9a6a3a",.12);return n.add(q(i,r,e*.45,t*B-e/2)),n.add(q(mt(new Gt(e+.4,2,e+.4),"#6a4422"),r,e*.45,t*B-e/2)),n}function br(r,t,e=7){const n=new Jt;n.add(q(St(new Yt(e*.9,e,e*2.4,9,2),"#8a5a30",.1),r,e*1.2,t*B-e));for(const i of[.5,1.9])n.add(q(mt(new Yt(e*1.01,e*1.01,1.2,9),"#4a3a2a"),r,i*e,t*B-e));return n}function $n(r,t,e=1,n="#b5703f"){const i=[[0,0],[4,.5],[6,4],[7,9],[5,14],[3,16],[3.5,18],[0,18]].map(([o,a])=>new it(o*e,a*e)),s=St(new ra(i,8),n,.08);return q(s,r,0,t*B-6*e)}function vm(){const r=new Jt,t=1208,e=1440,n=(t+e)/2,i="#e0cba0";r.add(q(St(se(e-t,12*B,150*B),"#cdb48a",.05),n,6*B,548*B-75*B));for(let _=0;_<3;_++)ve.add(q(St(se(130-_*10,(4+_*4)*B,6*B),"#d6c096",.05),1322,(2+_*2)*B,(566-_*6)*B-3*B));const s=515,o=68,a=66;r.add(q(St(se(e-t-16,a*B,o*B),i,.05),n,12*B+a*B/2,s*B-o*B/2));const p=62*B,c=12*B+p;for(let _=0;_<6;_++){const g=t+22+_*((e-t-44)/5);r.add(q(St(new Yt(6,7,p,10,4),"#efe0bc",.04),g,12*B+p/2,538*B)),r.add(q(mt(new Gt(17,4,17),"#d6c096"),g,12*B+2,538*B)),r.add(q(mt(new Gt(17,4,17),"#d6c096"),g,c-2,538*B))}const l=548*B,d=(s-o)*B;r.add(q(St(se(e-t,10,l-d),"#d8c29a",.04),n,c+5,(l+d)/2));const u=new Mn;u.moveTo(-232/2,0),u.lineTo((e-t)/2,0),u.lineTo(0,26*B),u.closePath();const h=new ai(u,{depth:l-d,bevelEnabled:!1}),m=St(h,"#d9c49c",.05);r.add(q(m,n,c+10,d));for(const _ of[0,Math.PI]){const g=new Mn;for(let M=0;M<3;M++){const v=_+Math.PI/2+M*Math.PI*2/3;M?g.lineTo(Math.cos(v)*11,Math.sin(v)*11):g.moveTo(Math.cos(v)*11,Math.sin(v)*11)}g.closePath();const f=mt(new Gr(g),"#5a4a32");r.add(q(f,n,c+10+10*B,l+.8))}r.add(q(mt(new Gt(30,44*B*.9,2),"#5a3a22"),n,12*B+22*B*.9,s*B+1));for(const _ of[n-58,n+58])r.add(q(mt(new Gt(14,30*B,1),"#3a5a9a"),_,12*B+45*B,s*B+1)),r.add(q(mt(new Gt(14,4,1.2),"#e8c440"),_,12*B+31*B,s*B+1.2));for(const _ of[1240,1405])r.add($n(_,570,1,"#a0603a")),r.add(q(St(new sn(9,1),"#4f8f30",.1,1),_,22,570*B-6));pe(r,550,"house")}function fc(r,t,e=1){const n=new Jt;n.scale.setScalar(e),n.position.set(r*(1-e),0,t*B*(1-e));const i=t*B;n.add(q(St(new Yt(30,32,24*B,14,3,!0),"#9a9a96",.12,1),r,12*B,i)),n.add(q(St(new Yt(22,22,24*B,14,1,!0),"#6a6a66",.1),r,12*B,i)),n.add(q(St(new os(26,5,5,16),"#b0aea6",.1),r,24*B,i).rotateX(Math.PI/2)),n.add(q(mt(new ia(22,14),"#1e3a50"),r,20*B,i).rotateX(-Math.PI/2));for(const s of[r-30,r+30])n.add(q(mt(new Gt(5,52*B,5),"#6a4a2c"),s,26*B,i));n.add(q(mt(new Yt(2.5,2.5,64,6),"#6a4a2c"),r,48*B,i).rotateZ(Math.PI/2)),n.add(q(mt(new Yt(4,3.5,7,7),"#7a5230"),r,38*B,i)),n.add(q(mt(new Yt(.5,.5,14,3),"#cbb48a"),r,44*B,i)),pe(n,t+30/B,"well")}function mc(r,t,e){const n=new Jt,i=52*B,s=e*B-4;for(const o of[r,t])n.add(q(mt(new Gt(5,i,5),"#6a4a2c"),o,i/2,s));n.add(q(mt(new Gt(t-r+10,4,4),"#6a4a2c"),(r+t)/2,i-4,s));for(let o=0;o<=8;o++){const a=r+4+o*(t-r-8)/8;n.add(q(mt(new Gt(.8,i*.6,.8),"#d8ccb0"),a,i*.6,s+1))}for(let o=0;o<6;o++)n.add(q(mt(new Gt(t-r-8,.8,.8),"#d8ccb0"),(r+t)/2,i*.33+o*i*.1,s+1));pe(n,e,"net")}function Wi(r,t){const e=new Jt;e.add(q(mt(new Gt(4,34,4),"#6a4a2c"),r,17,t*B-2)),e.add(q(St(se(30,13,3),"#9a6a3a",.1),r,30,t*B)),pe(e,t,"sign")}function Xi(r,t,e=1){const n=new Jt,i=mt(new Yt(2*e,3.5*e,30*e,5),"#6a5038");n.add(q(i,r,15*e,t*B));for(let s=0;s<5;s++){const o=mt(new Yt(.8*e,1.6*e,Ut(12,20)*e,4),"#6a5038"),a=qt()*Math.PI*2;o.rotation.set(Math.cos(a)*.9,0,Math.sin(a)*.9),n.add(q(o,r+Math.sin(a)*6*e,Ut(20,32)*e,t*B-Math.cos(a)*6*e))}pe(n,t,"tree")}function Ho(r,t,e,n){const i=new Jt,s=t-r,o=(r+t)/2,a=e*B,p=new Sn(1,18,8,0,Math.PI*2,Math.PI/2,Math.PI/2),c=St(p,"#8a5a30",.12);c.material=Hr("#fff",{vc:!0,side:He}),c.scale.set(s*.5,16,s*.19),i.add(q(c,o,12,a));const l=mt(new os(1,.05,4,28),"#5a3a1e");l.rotation.x=Math.PI/2,l.scale.set(s*.5,s*.19,40),i.add(q(l,o,12,a));for(let d=-1;d<=1;d++)i.add(q(mt(new Gt(4,2.5,s*.3),"#6a4422"),o+d*s*.2,8,a));if(n){const d=66*B;i.add(q(mt(new Yt(1.6,2,d,6),"#6a4a2c"),o-5,d/2+6,a)),i.add(q(mt(new Yt(1.2,1.2,58,5),"#6a4a2c"),o-5,d,a+2).rotateZ(Math.PI/2-.25));const u=new nr(52,d*.7,6,6),h=u.getAttribute("position");for(let _=0;_<h.count;_++)h.setZ(_,Math.sin((h.getX(_)+26)/52*Math.PI)*7);u.computeVertexNormals();const m=mt(u,"#f0e6cc",{side:He});m.rotation.z=-.25,i.add(q(m,o-5,d*.62,a+4))}pe(i,e+12,"boat",!1)}function xm(){const r=new Jt,t=404,e=520,n=206,i=236,s=46*B;for(const u of[t,e])for(const h of[n,i])r.add(q(mt(new Yt(2,2.4,s+(h===n?8:0),5),"#6a4a2c"),u,(s+(h===n?8:0))/2,h*B));const o=new nr(e-t+14,(i-n)*B+14,8,6),a=o.getAttribute("position");for(let u=0;u<a.count;u++)a.setZ(u,-Math.sin((a.getX(u)+(e-t+14)/2)/(e-t+14)*Math.PI)*6);o.computeVertexNormals();const p=mt(o,"#e8dcc0",{side:He});p.rotation.x=-Math.PI/2+.12,r.add(q(p,(t+e)/2,s+2,(n+i)/2*B)),r.add(q(St(se(30,10,10),"#7a5230",.1),430,5,230*B)),pe(r,i+2,"tent");const c=new Jt;c.add(br(372,262,8)),c.add(br(388,266,7)),pe(c,266,"crate");const l=(u,h,m,_)=>{const g=new Jt,f=Math.max(2,Math.round(Math.hypot(m-u,(_-h)*B)/26));for(let M=0;M<=f;M++){const v=M/f;g.add(q(mt(new Gt(4,26,4),"#7a5230"),u+(m-u)*v,13,(h+(_-h)*v)*B))}for(const M of[10,20]){const v=er(u,h,M),x=er(m,_,M),R=mt(new Gt(v.distanceTo(x),2.5,2.5),"#8a6038");R.position.copy(v).lerp(x,.5),R.rotation.y=-Math.atan2(x.z-v.z,x.x-v.x),g.add(R)}pe(g,Math.max(h,_),"fence")};l(548,214,640,214),l(642,216,652,318);const d=new Jt;for(let u=0;u<9;u++){const h=u/9*Math.PI*2;d.add(q(St(new rr(4.5,0),"#8a8680",.15),Ar.x+Math.cos(h)*22,2,(Ar.y+8)*B+Math.sin(h)*15))}ve.add(d)}function Mm(){const r=(t,e,n,i,s,o)=>{const a=n-t,p=(i-e)*B,c=(t+n)/2,l=e*B+p/2;if(o==="x")for(let d=t;d<n;d+=9)ve.add(q(St(new Gt(8.4,3,p),d%2?"#8a6038":"#7a5230",.1),d+4.5,s,l));else for(let d=e*B;d<i*B;d+=9)ve.add(q(St(new Gt(a,3,8.4),"#8a6038",.1),c,s,d+4.5));for(const d of[t+3,n-3])for(let u=e*B+4;u<=i*B;u+=40)ve.add(q(mt(new Yt(3,3.4,s+26,6),"#5e4028"),d,(s+26)/2-12,u))};r(1060,742,1345,784,6,"x"),r(920,742,1070,812,5,"z"),r(866,806,1070,868,4,"z")}function Sm(r,t,e,n,i){const s=(n-e)*B/i;for(let o=0;o<i;o++)ve.add(q(St(se(t-r,(i-o)*3+1,s),"#c8b48a",.08),(r+t)/2,((i-o)*3+1)/2,e*B+s*(o+.5)))}function ym(r,t,e,n){for(let i=0;i<(e-r)*(n-t)/160;i++){const s=Ut(r,e),o=Ut(t+10,n),a=Ut(10,22),p=mt(new Yt(.5,.9,a,3),qt()<.7?"#6a9a3a":"#a89a4a");p.rotation.z=Ut(-.25,.25),ve.add(q(p,s,a/2,o*B)),qt()<.3&&ve.add(q(mt(new Yt(1.4,1.4,4,5),"#7a4a2a"),s,a,o*B))}}const Em={hMax:(r,t)=>t<345&&r>690?62:r<230&&t<150?70:0,top:(r,t)=>{var e;return t<345&&r>690?"#d8a862":((e=pi[Math.min(127,Math.floor(t/8))])==null?void 0:e[Math.min(191,Math.floor(r/8))])==="g"?"#6aa63c":"#9a9286"},side:(r,t,e)=>t<345&&r>690?e?"#b5743c":"#a3652f":e?"#8c7f6c":"#7c705f"};function wc(r=as,t=ps,e=(i,s)=>Jn[s][i]==="#",n=Em){const s=r/4+1,o=t/4+1,a=r/16,p=t/16,c=(S,b)=>{const L=Math.floor(S*4/16),w=Math.floor(b*4/16),y=(H,N)=>H<0||N<0||H>=a||N>=p?0:e(H,N)?1:0,F=S*4%16===0,U=b*4%16===0;let D=y(L,w);return F&&(D&=y(L-1,w)),U&&(D&=y(L,w-1)),F&&U&&(D&=y(L-1,w-1)),D},l=new Uint8Array(s*o);for(let S=0;S<o;S++)for(let b=0;b<s;b++)l[S*s+b]=c(b,S);const d=new Float32Array(s*o),u=new Float32Array(s*o),h=new Float32Array(s*o).fill(1e9);for(let S=0;S<s;S++){let b=0;for(let L=0;L<o;L++)d[L*s+S]=b=l[L*s+S]?b+1:0;b=0;for(let L=o-1;L>=0;L--)u[L*s+S]=b=l[L*s+S]?b+1:0}for(let S=0;S<s*o;S++)l[S]||(h[S]=0);for(let S=0;S<o;S++)for(let b=0;b<s;b++){const L=S*s+b;b>0&&(h[L]=Math.min(h[L],h[L-1]+1)),S>0&&(h[L]=Math.min(h[L],h[L-s]+1)),b>0&&S>0&&(h[L]=Math.min(h[L],h[L-s-1]+1.4)),b<s-1&&S>0&&(h[L]=Math.min(h[L],h[L-s+1]+1.4))}for(let S=o-1;S>=0;S--)for(let b=s-1;b>=0;b--){const L=S*s+b;b<s-1&&(h[L]=Math.min(h[L],h[L+1]+1)),S<o-1&&(h[L]=Math.min(h[L],h[L+s]+1)),b<s-1&&S<o-1&&(h[L]=Math.min(h[L],h[L+s+1]+1.4)),b>0&&S<o-1&&(h[L]=Math.min(h[L],h[L+s-1]+1.4))}const m=n.hMax,_=new Float32Array(s*o);for(let S=0;S<o;S++)for(let b=0;b<s;b++){const L=S*s+b;if(!l[L])continue;const w=b*4,y=S*4;let F=Math.min(m(w,y),(d[L]-1)*4*.85,(u[L]-1)*4*3.2,(h[L]-.5)*4*2.4);n.flatTop||(F+=(ii(w*.06,y*.06)-.5)*10*Math.min(1,F/12)),_[L]=Math.max(0,Math.min(F,(d[L]-1)*4*.9))}const g=[],f=[],M=(S,b)=>{const L=b*s+S,w=_[L],y=w>0?n.jitter??1.2:0,F=S*4+(Ce(S,b)-.5)*2*y,U=b*4+(Ce(b,S)-.5)*2*y;return[F,w*B+.4,U*B,w]},v=new Zt,x=new Zt;for(let S=0;S<o-1;S++)for(let b=0;b<s-1;b++){const L=S*s+b;if(!(_[L]>.3||_[L+1]>.3||_[L+s]>.3||_[L+s+1]>.3))continue;const w=M(b,S),y=M(b+1,S),F=M(b,S+1),U=M(b+1,S+1);for(const[D,H,N]of[[w,F,y],[y,F,U]]){const Z=new I(H[0]-D[0],H[1]-D[1],H[2]-D[2]),W=new I(N[0]-D[0],N[1]-D[1],N[2]-D[2]),st=Z.cross(W).normalize(),pt=(D[0]+H[0]+N[0])/3,lt=(D[2]+H[2]+N[2])/3/B,Ht=(D[3]+H[3]+N[3])/3,zt=.92+Ce(Math.floor(pt/3),Math.floor(lt/3))*.16;if(st.y>.8&&Ht>3)v.set(n.top(pt,lt)).multiplyScalar(zt),f.push(v.r,v.g,v.b,v.r,v.g,v.b,v.r,v.g,v.b);else{const K=Math.floor(Ht/7+ii(pt*.05,lt*.05)*2)%2;x.set(n.side(pt,lt,K)).multiplyScalar(zt),f.push(x.r,x.g,x.b,x.r,x.g,x.b,x.r,x.g,x.b)}g.push(D[0],D[1],D[2],H[0],H[1],H[2],N[0],N[1],N[2])}}const R=new Se;R.setAttribute("position",new $t(g,3)),R.setAttribute("color",new $t(f,3)),R.computeVertexNormals();const A=new Ne(R,Hr("#fff",{vc:!0}));return A.castShadow=!0,A.receiveShadow=!0,A}function Tm(){const r=["#8f8a82","#9a948a","#7f7a72","#a39c90"];for(let t=0;t<64;t++)for(let e=0;e<96;e++){if(Jn[t][e]!=="#")continue;const n=e*16+8,i=t*16+8;if(i<345&&n>690||n<230&&i<150||Math.hypot(n-Ar.x,i-Ar.y-8)<30||qt()<.3)continue;const s=qt()<.35?2:1;for(let o=0;o<s;o++){const a=o?Ut(5,7):Ut(9,12.5),p=qt()<.25?["#9a8a74","#8a7a64"][Math.floor(qt()*2)]:r[Math.floor(qt()*r.length)],c=St(new rr(a,1),p,.1,a*.2);c.scale.set(Ut(.9,1.2),Ut(.6,.8),Ut(.8,1)),c.rotation.y=qt()*6;const l=Ut(-5,5),d=o?Ut(2,6):Ut(0,4);if(ve.add(q(c,n+l,a*.3,(i+d)*B)),qt()<.5){const u=St(new Sn(a*.75,7,3,0,Math.PI*2,0,Math.PI/2.6),"#5d8f36",.15);u.scale.set(1,.5,.9),ve.add(q(u,n+l,a*.3+a*.38,(i+d)*B))}if(qt()<.35&&pi[Math.floor(i/8)][Math.floor(n/8)]==="g"){const u=St(new sn(4,0),"#5a9a36",.15,.7);ve.add(q(u,n+Ut(-9,9),2,(i+7)*B))}}}}function bm(){const r=as,t=ps,e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d"),i=n.createImageData(r,t),s=i.data,o=192,a=128,p=(_,g)=>pi[Math.max(0,Math.min(a-1,g))][Math.max(0,Math.min(o-1,_))],c=new Float32Array(o*a).fill(99),l=[];for(let _=0;_<a;_++)for(let g=0;g<o;g++)p(g,_)!=="w"&&(c[_*o+g]=0,l.push(g,_));for(let _=0;_<l.length;_+=2){const g=l[_],f=l[_+1],M=c[f*o+g];for(const[v,x]of[[1,0],[-1,0],[0,1],[0,-1]]){const R=g+v,A=f+x;R<0||A<0||R>=o||A>=a||c[A*o+R]<=M+1||(c[A*o+R]=M+1,l.push(R,A))}}const d=(_,g)=>{const f=_/8-.5,M=g/8-.5,v=Math.max(0,Math.min(o-2,Math.floor(f))),x=Math.max(0,Math.min(a-2,Math.floor(M))),R=Math.max(0,Math.min(1,f-v)),A=Math.max(0,Math.min(1,M-x)),S=c[x*o+v],b=c[x*o+v+1],L=c[(x+1)*o+v],w=c[(x+1)*o+v+1];return(S*(1-R)+b*R)*(1-A)+(L*(1-R)+w*R)*A},u=(_,g)=>{const f=_/8-.5,M=g/8-.5,v=Math.floor(f),x=Math.floor(M),R=f-v,A=M-x,S=(b,L)=>p(b,L)==="w"?1:0;return(S(v,x)*(1-R)+S(v+1,x)*R)*(1-A)+(S(v,x+1)*(1-R)+S(v+1,x+1)*R)*A},h={g:[104,166,58],s:[221,188,128],d:[216,170,104],p:[214,196,158],r:[150,120,84]},m=(_,g,f,M)=>{s[_]=Math.max(0,Math.min(255,g)),s[_+1]=Math.max(0,Math.min(255,f)),s[_+2]=Math.max(0,Math.min(255,M)),s[_+3]=255};for(let _=0;_<t;_++)for(let g=0;g<r;g++){const f=(_*r+g)*4,M=g+(_e(g*.05,_*.05)-.5)*18+(_e(g*.17,_*.17)-.5)*6,v=_+(_e(g*.05+40,_*.05)-.5)*18+(_e(g*.17+9,_*.17)-.5)*6;let x=p(Math.floor(M/8),Math.floor(v/8));const R=ii(g*.02,_*.02),A=Ce(g,_),S=u(g+(_e(g*.09,_*.09)-.5)*7,_+(_e(g*.09+17,_*.09)-.5)*7);if(x==="w"&&S<=.5){x="s";for(const[U,D]of[[0,0],[8,0],[-8,0],[0,8],[0,-8],[8,8],[-8,-8],[8,-8],[-8,8],[16,0],[-16,0],[0,16],[0,-16]]){const H=p(Math.floor((g+U)/8),Math.floor((_+D)/8));if(H!=="w"){x=H;break}}}if(S>.5){const U=d(g,_),D=Math.min(1,U/7);let H=94-D*64,N=196-D*86,Z=214-D*44;if(Math.sin(g*.3+Math.sin(_*.21)*2.5+_*.08)+_e(g*.09,_*.3)*1.6>1.75&&(H+=28,N+=30,Z+=22),U<.9){const st=(.9-U)*(.6+_e(g*.2,_*.2)*.8);H+=st*150,N+=st*70,Z+=st*40}m(f,H,N,Z);continue}const b=h[x]??h.s;let L=b[0],w=b[1],y=b[2];const F=(R-.5)*34+(A-.5)*14;if(x==="g"){L+=F*.7-8,w+=F-4,y+=F*.4-6,_e(g*.012+3,_*.012)>.62&&(L-=22,w-=14,y-=12),A>.93?(L-=30,w-=34,y-=20):A<.05&&(L+=26,w+=28,y+=10);const D=Ce(Math.floor(g/3),Math.floor(_/3));if(D>.997){const H=[[248,244,230],[200,120,216],[242,200,76]][Math.floor(D*1e3)%3];L=H[0],w=H[1],y=H[2]}}else if(x==="p"){const U=Math.floor(_/11),D=U%2?7:0,H=Math.floor((g+D)/15),N=(g+D)%15,Z=_%11,W=(Ce(H,U)-.5)*26;N===0||Z===0?_e(g*.03,_*.03)>.55?(L=96,w=128,y=62):(L=156,w=138,y=104):(L+=W+F*.4,w+=W+F*.4,y+=W*.9+F*.3,(N===1||Z===1)&&(L+=12,w+=12,y+=10),(N===14||Z===10)&&(L-=14,w-=14,y-=12))}else if(x==="d"){const U=Math.sin(g*.11+_*.03+R*6);L+=F+U*6,w+=F*.9+U*5,y+=F*.7+U*3,A>.985&&(L-=40,w-=40,y-=34)}else L+=F,w+=F*.9,y+=F*.7,A>.975&&(L-=36,w-=34,y-=30);x==="s"&&(p(Math.floor((g+6)/8),Math.floor(_/8))==="g"||p(Math.floor((g-6)/8),Math.floor(_/8))==="g"||p(Math.floor(g/8),Math.floor((_+6)/8))==="g"||p(Math.floor(g/8),Math.floor((_-6)/8))==="g")&&(L-=18,w-=20,y-=18),m(f,L,w,y)}return n.putImageData(i,0,0),e}function Am(r,t,e){const n=r.getImageData(0,0,t,e),i=n.data,s=new Uint8Array(t*e);for(let o=0;o<t*e;o++)s[o]=i[o*4+3]>110?1:0;for(let o=0;o<e;o++)for(let a=0;a<t;a++){const p=o*t+a;s[p]||(a>0&&s[p-1]||a<t-1&&s[p+1]||o>0&&s[p-t]||o<e-1&&s[p+t])&&(i[p*4]=28,i[p*4+1]=18,i[p*4+2]=12,i[p*4+3]=190)}r.putImageData(n,0,0)}function _c(r,t,e){const n=new Jt,i=t+e*.95,s=er(r,i),o=e*2.3;n.add(q(St(new Yt(e*.07,e*.12,o*.5,6),"#5a3a24",.1),s.x,o*.25,s.z));const a=["#2f6a34","#3a7a3a","#2a5e30","#44863e"];for(let p=0;p<4;p++){const c=p/4,l=e*(.78-c*.17),d=St(new oi(l,e*.75,8,2),a[p%a.length],.12,l*.08);d.rotation.y=qt()*3,n.add(q(d,s.x,o*.3+c*o*.55,s.z))}pe(n,i,"tree")}function vc(r=192,t=128,e=(i,s)=>pi[s][i],n=(i,s)=>Jn[s>>1][i>>1]==="#"){const i=[],s=new he,o=new Fr,a=new rn,p=(g,f,M,v,x,R=0,A=0,S=0,b=1)=>{const L=g.index?g.toNonIndexed():g.clone(),w=cs(f),y=.85+qt()*.3,F=new Float32Array(L.getAttribute("position").count*3);for(let U=0;U<F.length;U+=3)F[U]=w.r*y,F[U+1]=w.g*y,F[U+2]=w.b*y;L.setAttribute("color",new We(F,3)),L.deleteAttribute("uv"),s.compose(new I(M,x,v*B),o.setFromEuler(a.set(R,S,A)),new I(b,b,b)),L.applyMatrix4(s),i.push(L)},c=new oi(.9,7,3),l=new Sn(1,5,3).scale(3.6,.6,1.3).translate(3.2,0,0),d=new sn(1.4,0),u=new Sn(2.4,6,3,0,Math.PI*2,0,Math.PI/2),h=new Yt(.7,.9,3,5);for(let g=0;g<t;g++)for(let f=0;f<r;f++){const M=e(f,g);if(M!=="g"&&!(M==="s"&&qt()<.08)||n(f,g))continue;const v=qt();if(v>.55)continue;const x=f*8+qt()*8,R=g*8+qt()*8,A=["#4f8f2f","#62a63a","#3f7a28","#78b848"];if(v<.33)for(let S=0;S<5;S++)p(c,A[Math.floor(qt()*4)],x+Ut(-2.5,2.5),R+Ut(-1.5,1.5),3,Ut(-.4,.4),Ut(-.4,.4));else if(v<.44)for(let S=0;S<6;S++){const b=S/6*Math.PI*2;p(l,A[S%2?0:2],x,R,2.2,0,-.35,b+Ut(-.2,.2),1)}else if(v<.51){const S=["#f4f0e0","#c879d8","#f2c94c","#e8604a","#7ab0f0"][Math.floor(qt()*5)];for(let b=0;b<3;b++){const L=x+Ut(-3,3),w=R+Ut(-2,2);p(c,"#4f8f2f",L,w,3),p(d,S,L,w,6.5)}}else if(v<.525)for(let S=0;S<2;S++){const b=x+Ut(-3,3),L=R+Ut(-2,2);p(h,"#efe4cc",b,L,1.5),p(u,qt()<.6?"#c0392b":"#a07040",b,L,3)}else p(d,"#9a948a",x,R,.8,qt(),qt(),qt(),Ut(1,1.8))}if(!i.length)return;const m=mm(i);if(!m)return;m.computeVertexNormals();const _=new Ne(m,Hr("#fff",{vc:!0}));_.receiveShadow=!0,ve.add(_)}function qi(r,t,e=1,n="#7a4a2a",i=!0){const s=new Jt,o=(t-5)*B,a=St(new Sn(1,12,8),n,.06);a.scale.set(15,7.5,6.5),s.add(q(a,r,21,o));for(const[u,h]of[[-10,-3],[-9,3],[9,-3],[10,3]])s.add(q(St(new Yt(1.5,1.2,16,6),n,.06),r+u*e,8,o+h));for(const[u,h]of[[-10,-3],[-9,3],[9,-3],[10,3]])s.add(q(mt(new Yt(1.4,1.6,2,6),"#2a1e16"),r+u*e,1,o+h));const p=St(new Yt(3,4.2,14,8),n,.06);p.rotation.z=-.75*e,s.add(q(p,r+15*e,30,o));const c=St(new Gt(11,5,5),n,.06);c.rotation.z=-.45*e,s.add(q(c,r+23*e,34,o)),s.add(q(mt(new Gt(2,4,1.5),n),r+18*e,40,o-1.5)),s.add(q(mt(new Gt(2,4,1.5),n),r+18*e,40,o+1.5));const l=mt(new Gt(12,3,2),"#2a1a12");l.rotation.z=-.75*e,s.add(q(l,r+13*e,34,o));const d=mt(new Yt(1.8,.6,13,6),"#2a1a12");return d.rotation.z=.35*e,s.add(q(d,r-16*e,17,o)),pe(s,t,"horse",i),s}function Mp(r,t,e=1,n="#7a4a2a"){const i=new Jt,s=(t-8)*B;i.add(q(St(se(34,4,18*B),"#8a5a32",.1),r,13,s));for(const o of[-9*B,9*B])i.add(q(St(se(34,6,1.4),"#7a4a28",.1),r,18,s+o));i.add(q(St(se(1.4,6,18*B),"#7a4a28",.1),r-17*e,18,s));for(const o of[-10.5*B,10.5*B]){const a=St(new Yt(9,9,2,14),"#5a3a20",.08);a.rotation.x=Math.PI/2,i.add(q(a,r-2*e,9,s+o));const p=mt(new Yt(2,2,2.6,8),"#3a2614");p.rotation.x=Math.PI/2,i.add(q(p,r-2*e,9,s+o))}for(const o of[-5,5]){const a=mt(new Yt(.8,.8,26,6),"#6a4424");a.rotation.z=Math.PI/2-.12*e,i.add(q(a,r+28*e,16,s+o))}for(let o=0;o<4;o++)i.add(q(St(new Sn(5,8,6),["#d8c8a0","#c8b48a","#e0d0a8"][o%3],.08),r-10*e+o*6*e,19,s+(o%2?3:-3)));i.add(q($n(0,0,.8),r+8*e,15,s+.5)),pe(i,t,"cart"),qi(r+46*e,t-1,e,n)}function Rm(){ri=7,Ve.length=0,ve.clear();const r={"515,795":[505,760,42],"553,60":[553,55,82],"430,138":[425,140,30]};for(const s of Tc){const[o,a,p]=r[s[0]+","+s[1]]??s;o<240&&(o+a)%3!==0||o<60?_c(o,a,p):Jr(o,a,p)}const t={"845,712":null,"1444,307":[1468,302,54],"1075,361":null,"1175,369":[1192,369,46]};for(const s of bc){const o=t[s[0]+","+s[1]];if(o===null)continue;const[a,p,c]=o??s;uc(a,p,c)}Ac.forEach(([s,o,a],p)=>ki(s,o,a,p%3===0)),ki(560,330,20,!0),ki(580,470,18),vm(),Ye(712,862,526,44,47,{win:[745,800],door:void 0,beams:!0}),Ye(700,935,640,40,72,{door:872,win:[730,785,830]});{const s=new Jt;Ye(858,990,528,30,44,{win:[905,955],group:s,noAdd:!0});const o=mt(new Gt(32,28*B,1.5),"#c0392b");s.add(q(o,868,44*B-10,528*B+2));for(let a=0;a<7;a++){const p=992+a*8;s.add(q(St(se(9,(44-a*6)*B,16*B),"#d3b383",.06),p+4.5,(44-a*6)*B/2,(488+a*10)*B))}pe(s,548,"house")}Ye(902,1062,476,40,48,{win:[930,990,1040]}),Ye(1092,1205,556,30,84,{door:1185,win:[1120,1160]}),vr(1078,1176,566,34,54,"#3a6aa8","#f2ead8"),vr(922,1016,628,34,46,"#3a6aa8","#e8893a");for(const[s,o]of[[930,640],[944,646],[958,640]]){const a=new Jt;a.add($n(s,o,1.1)),pe(a,o,"crate")}Ye(628,745,656,30,50,{door:690,win:[650,720]}),vr(700,790,692,34,52,"#c0392b","#f2ead8"),Ye(510,680,792,44,80,{door:610,win:[540,650]}),Ye(655,815,846,40,74,{door:735,win:[690,785]}),Ye(1470,1536,452,30,66,{win:[1500]}),vr(1432,1536,522,34,58,"#c0392b","#e8893a"),Ye(1408,1536,620,40,64,{win:[1440,1500]}),Ye(1385,1512,700,40,60,{win:[1420,1480]}),vr(1350,1456,750,30,56,"#c86a2a","#f2ead8"),fc(1120,657),mc(1232,1296,748);const e=(s,o)=>{const a=new Jt;s.forEach(p=>a.add(p)),pe(a,o,"crate")};e([mn(882,792,18),mn(904,790,15),mn(892,774,14)],793),e([mn(812,840,18)],840),e([br(1490,746,8),br(1510,744,8),mn(1500,728,14)],746),e([$n(1395,718,1),$n(1410,716,.9)],718),e([mn(1520,520,16),br(1500,516,7)],520),xm(),Wi(760,238),Wi(630,322),Wi(395,538),Xi(920,205,.8),Xi(790,28,.9),Xi(700,120,.8);for(const[s,o,a,p]of[[253,272,385,354],[138,304,216,386],[104,164,133,196],[675,928,703,986],[1470,752,1536,802]])ym(s,o,a,p);Sm(228,316,760,800,4),Tm(),Mp(330,590,1,"#7a4a2a"),Mp(1240,600,-1,"#d8d0c0"),qi(200,600,1,"#5a3a22"),qi(250,640,-1,"#e8e0d0"),qi(150,880,1,"#2a2220"),vc(),Mm(),Ho(1050,1230,862,!0),Ho(1272,1400,838,!1);const n=new Jt,i=new Mn;i.moveTo(-22,0),i.lineTo(-22,14),i.absarc(0,14,22,Math.PI,0,!0),i.lineTo(22,0),i.closePath(),n.add(q(mt(new Gr(i),"#140c08"),1330,0,128*B+1)),ve.add(n)}const xc=new Set(["crate","jar","basket","bench","rock","cairn","table","barrel","backpack","stone"]),Cm=13;async function oa(r,t,e,n,i){const s=gc,o=document.createElement("canvas"),a=new Pf({canvas:o,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});a.setPixelRatio(1),a.setClearColor(0,0),a.shadowMap.enabled=!0,a.shadowMap.type=Tp,a.shadowMap.autoUpdate=!1;const p=new Lf,c=new hm((i==null?void 0:i.hemi[0])??16772829,(i==null?void 0:i.hemi[1])??6969920,(i==null?void 0:i.hemi[2])??1.3);p.add(c);const l=new fm((i==null?void 0:i.sun[0])??16769720,(i==null?void 0:i.sun[1])??3),d=new I(r/2,0,t/2*B);l.position.copy(d).add(new I(...(i==null?void 0:i.dir)??[-520,1e3,-420])),l.target.position.copy(d),p.add(l,l.target),c.layers.enableAll(),l.layers.enableAll(),l.castShadow=!0;const u=a.capabilities.maxTextureSize;l.shadow.mapSize.set(Math.min(4096,u),Math.min(4096,u));const h=l.shadow.camera,m=Math.max(r,t*B)*.85+200;h.left=-m,h.right=m,h.top=m,h.bottom=-m,h.near=10,h.far=3200+m,h.updateProjectionMatrix(),h.layers.enableAll(),l.shadow.bias=-6e-4,l.shadow.normalBias=.8;const _=new If(e);_.colorSpace=tn,_.magFilter=ke,_.minFilter=Ze;const g=new Ne(new nr(r,t*B),i!=null&&i.shadowOnly?new dm({opacity:.45,color:656914}):new dc({map:_}));g.rotation.x=-Math.PI/2,g.position.copy(d),g.receiveShadow=!0,p.add(g);for(const D of n)p.add(D),D.traverse(H=>{H.isLight&&H.layers.enableAll()});p.add(ve),ve.traverse(D=>D.layers.set(0));for(const D of Ve)p.add(D.g),D.g.traverse(H=>H.layers.set(2));const f=new Qo(0,1,0,-1,1,8e3),M=4e3;f.position.set(0,M*Vi,M*Vi),f.lookAt(0,0,0);const v=(D,H,N,Z)=>{f.left=D,f.right=N,f.top=-H,f.bottom=-Z,f.updateProjectionMatrix();const W=Math.max(1,Math.round((N-D)*s)),st=Math.max(1,Math.round((Z-H)*s));return a.setSize(W,st,!1),[W,st]};a.shadowMap.needsUpdate=!0;const x=document.createElement("canvas");x.width=Math.round(r*s),x.height=Math.round(t*s);const R=x.getContext("2d");f.layers.set(0);const A=Math.ceil(r/800),S=Math.ceil(t/640);for(let D=0;D<S;D++)for(let H=0;H<A;H++){const N=H*r/A,Z=D*t/S;v(N,Z,N+r/A,Z+t/S),a.render(p,f),R.drawImage(o,Math.round(N*s),Math.round(Z*s)),await new Promise(W=>setTimeout(W,0))}const b=Math.ceil(r/fn),L=Math.ceil(t/fn),w=new Float32Array(b*L),y=new Float32Array(b*L),F=[],U=new Or;f.layers.set(1);for(const D of Ve){U.setFromObject(D.g);let H=1/0,N=1/0,Z=-1/0,W=-1/0;for(const zt of[U.min.x,U.max.x])for(const K of[U.min.y,U.max.y])for(const et of[U.min.z,U.max.z]){const ft=(et-K)*Vi;H=Math.min(H,zt),Z=Math.max(Z,zt),N=Math.min(N,ft),W=Math.max(W,ft)}H=Math.floor(H-2),N=Math.floor(N-2),Z=Math.ceil(Z+2),W=Math.ceil(W+2),D.g.traverse(zt=>zt.layers.set(1));const[st,pt]=v(H,N,Z,W);a.render(p,f),D.g.traverse(zt=>zt.layers.set(2));const lt=document.createElement("canvas");lt.width=st,lt.height=pt;const Ht=lt.getContext("2d",{willReadFrequently:!0});if(Ht.drawImage(o,0,0),F.push({canvas:lt,x:H,y:N,w:Z-H,h:W-N,depth:D.depth,kind:D.kind,ref:D.ref}),D.block){const zt=xc.has(D.kind)?y:w,K=Ht.getImageData(0,0,st,pt).data;for(let et=0;et<pt;et++)for(let ft=0;ft<st;ft++){if(K[(et*st+ft)*4+3]<110)continue;const ct=Math.floor((H+ft/s)/fn),It=Math.floor((N+et/s)/fn);ct>=0&&It>=0&&ct<b&&It<L&&(zt[It*b+ct]+=1)}}Am(Ht,st,pt)}return a.dispose(),a.forceContextLoss(),{bg:x,sprites:F,cover:w,coverLow:y,cols:b,rows:L,full:fn*s*(fn*s)}}async function Pm(){Rm();const{bg:r,sprites:t,cover:e,cols:n,rows:i,full:s}=await oa(as,ps,bm(),[wc()]),o=new Uint8Array(n*i),a=new Uint8Array(n*i),p=(c,l)=>[[920,742,1070,812],[866,806,1070,868],[1060,742,1345,784]].some(([d,u,h,m])=>c>=d&&c<h&&l>=u&&l<m);for(let c=0;c<i;c++)for(let l=0;l<n;l++){const d=c*n+l,u=l*fn+4,h=c*fn+4,m=pi[c][l]==="w";a[d]=m?1:0,e[d]>s*.4&&(o[d]=1),Jn[Math.floor(h/16)][Math.floor(u/16)]==="#"&&Math.hypot(Math.floor(u/16)*16+8-Ar.x,Math.floor(h/16)*16+8-Ar.y-8)>=30&&(o[d]=1),m&&!p(u,h)&&(o[d]=1)}return{bg:r,sprites:t,blocked:o,water:a,cols:n,rows:i,fall:{x0:104,x1:166,y0:18,y1:112}}}const Sp={grass:[104,166,58],grass2:[96,158,54],dgrass:[78,136,48],darkgrass:[62,112,44],flowers:[100,160,56],sand:[221,190,130],dirt:[168,128,86],stone:[200,186,156],marble:[232,226,212],rock:[146,134,116],field:[190,158,92],soil:[124,92,56],mountain:[176,150,116],snow:[238,240,246],floor:[156,122,88],cliff:[128,110,88],wall:[150,130,100],water:[60,140,190],deep:[40,100,160]},Js=new Set(["stone","marble","floor","field","soil"]),Zn=new Set(["grass","grass2","dgrass","darkgrass","flowers"]),xr=r=>r==="water"||r==="deep";function Lm(r,t,e){const n=document.createElement("canvas");n.width=r,n.height=t;const i=n.getContext("2d"),s=i.createImageData(r,t),o=s.data,a=r/16,p=t/16,c=new Float32Array(a*p).fill(99),l=[];for(let h=0;h<p;h++)for(let m=0;m<a;m++)xr(e(m,h))||(c[h*a+m]=0,l.push(m,h));for(let h=0;h<l.length;h+=2){const m=l[h],_=l[h+1],g=c[_*a+m];for(const[f,M]of[[1,0],[-1,0],[0,1],[0,-1]]){const v=m+f,x=_+M;v<0||x<0||v>=a||x>=p||c[x*a+v]<=g+1||(c[x*a+v]=g+1,l.push(v,x))}}const d=(h,m)=>{const _=h/16-.5,g=m/16-.5,f=Math.max(0,Math.min(a-2,Math.floor(_))),M=Math.max(0,Math.min(p-2,Math.floor(g))),v=Math.max(0,Math.min(1,_-f)),x=Math.max(0,Math.min(1,g-M));return(c[M*a+f]*(1-v)+c[M*a+f+1]*v)*(1-x)+(c[(M+1)*a+f]*(1-v)+c[(M+1)*a+f+1]*v)*x},u=(h,m,_,g)=>{o[h]=Math.max(0,Math.min(255,m)),o[h+1]=Math.max(0,Math.min(255,_)),o[h+2]=Math.max(0,Math.min(255,g)),o[h+3]=255};for(let h=0;h<t;h++)for(let m=0;m<r;m++){const _=(h*r+m)*4,g=e(Math.floor(m/16),Math.floor(h/16));let f=g;if(!Js.has(g)){const L=m+(_e(m*.06,h*.06)-.5)*14,w=h+(_e(m*.06+40,h*.06)-.5)*14,y=e(Math.floor(L/16),Math.floor(w/16));Js.has(y)||(f=y)}if(xr(f)&&xr(g)||xr(g)&&d(m,h)>.3){const L=d(m,h),w=Math.min(1,L/5);let y=94-w*64,F=196-w*86,U=214-w*44;if(Math.sin(m*.3+Math.sin(h*.21)*2.5+h*.08)+_e(m*.09,h*.3)*1.6>1.75&&(y+=28,F+=30,U+=22),L<.6){const H=(.6-L)*1.4*(.6+_e(m*.2,h*.2)*.8);y+=H*150,F+=H*70,U+=H*40}u(_,y,F,U);continue}xr(f)&&(f="sand");const M=Sp[f]??Sp.sand;let v=M[0],x=M[1],R=M[2];const A=ii(m*.02,h*.02),S=Ce(m,h),b=(A-.5)*30+(S-.5)*14;if(Zn.has(f)){v+=b*.7-8,x+=b-4,R+=b*.4-6,_e(m*.012+3,h*.012)>.62&&(v-=20,x-=12,R-=10),S>.93?(v-=30,x-=34,R-=20):S<.05&&(v+=24,x+=26,R+=10);const L=Ce(Math.floor(m/3),Math.floor(h/3));if(L>(f==="flowers"?.97:.997)){const w=[[248,244,230],[200,120,216],[242,200,76],[232,96,74]][Math.floor(L*1e3)%4];v=w[0],x=w[1],R=w[2]}}else if(f==="stone"||f==="marble"){const L=f==="marble"?1.6:1,w=Math.floor(h/(11*L)),y=w%2?7*L:0,F=Math.floor((m+y)/(15*L)),U=(m+y)%(15*L),D=h%(11*L),H=(Ce(F,w)-.5)*(f==="marble"?12:26);U<1||D<1?f==="stone"&&_e(m*.03,h*.03)>.55?(v=96,x=128,R=62):(v-=46,x-=46,R-=44):(v+=H+b*.3,x+=H+b*.3,R+=H*.9+b*.25,(U<2||D<2)&&(v+=12,x+=12,R+=10))}else if(f==="floor"){const L=Math.floor(h/6);v+=(Ce(L,Math.floor((m+L*13)/40))-.5)*24,x=v*.78,R=v*.56,h%6===0&&(v-=30,x-=26,R-=20)}else if(f==="field"||f==="soil"){const L=Math.sin(h*.8)>.4;v+=b*.6+(L?-18:6),x+=b*.5+(L?-16:4),R+=b*.4+(L?-12:2),f==="field"&&Ce(m>>1,h>>1)>.9&&(v+=30,x+=26,R-=10)}else f==="snow"?(v+=b*.3,x+=b*.3,R+=b*.2):(v+=b,x+=b*.9,R+=b*.7,S>.975&&(v-=36,x-=34,R-=30));!Zn.has(f)&&!Js.has(f)&&[[6,0],[-6,0],[0,6],[0,-6]].some(([w,y])=>Zn.has(e(Math.floor((m+w)/16),Math.floor((h+y)/16))))&&(v-=16,x-=18,R-=16),u(_,v,x,R)}return i.putImageData(s,0,0),n}function aa(r,t,e,n,i,s){return q(St(se(e,i*B,n*B),s,.06),r,i*B/2,t*B-n*B/2)}function Im(r,t,e,n){const i=new Jt,s=r-e/2,o=Math.max(8,n*.08),a=n*.42,p=n*.16,c=n-o-a-p-8;i.add(aa(r,t,e,Math.max(20,c*.9)+14,o,"#cdb48a"));for(let g=0;g<3;g++)ve.add(q(St(se(e*.4-g*8,(3+g*3)*B,5*B),"#d6c096",.05),r,(1.5+g*1.5)*B,(t+14-g*5)*B-2.5*B));const l=t-14;i.add(q(St(se(e-14,a*B,Math.max(16,c)*B),"#e0cba0",.05),r,o*B+a*B/2,l*B-Math.max(16,c)*B/2));const d=Math.max(4,Math.round(e/26));for(let g=0;g<d;g++){const f=s+12+g*(e-24)/(d-1);i.add(q(St(new Yt(4.5,5.5,a*B,10,3),"#efe0bc",.04),f,o*B+a*B/2,(t-6)*B))}const u=o*B+a*B,h=(t-2)*B,m=(l-Math.max(16,c))*B;i.add(q(St(se(e,8,h-m),"#d8c29a",.04),r,u+4,(h+m)/2));const _=new Mn;_.moveTo(-e/2,0),_.lineTo(e/2,0),_.lineTo(0,p*B),_.closePath(),i.add(q(St(new ai(_,{depth:h-m,bevelEnabled:!1}),"#d9c49c",.05),r,u+8,m)),i.add(q(mt(new Gt(e*.12,a*B*.7,2),"#5a3a22"),r,o*B+a*B*.35,l*B+1)),pe(i,t+8,"house")}function Dm(r,t,e,n){const i=new Jt,s=e*.7,o=n-s;i.add(aa(r,t,e,s,o,"#bfa880"));for(let a=0;a<4;a++)for(const p of[0,1]){const c=r-e/2+4+a*(e-8)/3;i.add(q(St(se(7,8,6),"#c8b28a",.06),c,o*B+4,(t-(p?s-3:3))*B))}i.add(q(mt(new Gt(e*.3,o*B*.35,2),"#3a2a1a"),r,o*B*.18,t*B+1)),i.add(q(mt(new Gt(6,10,2),"#2a2018"),r,o*B*.7,t*B+1)),pe(i,t,"house")}function Um(r,t,e,n){const i=new Jt,s=e*.28,o=22;for(const a of[-1,1])i.add(aa(r+a*(e/2-s/2),t,s,o,n-o,"#bfa880"));i.add(q(St(se(e-s*2+2,(n-o)*B*.3,o*B),"#c8b28a",.06),r,(n-o)*B*.85,t*B-o*B/2));for(let a=0;a<6;a++)i.add(q(St(se(6,7,6),"#c8b28a",.06),r-e/2+4+a*(e-8)/5,(n-o)*B+3.5,(t-3)*B));pe(i,t,"house")}function Nm(r,t,e,n,i){const s=new Jt,o=n*.45,a=n-o,p=new Mn;p.moveTo(-e/2,0),p.lineTo(e/2,0),p.lineTo(0,a*B),p.closePath();const c=["#8a5a3a","#a8784a","#6a4a3a","#c8a878"][i%4];s.add(q(St(new ai(p,{depth:o*B,bevelEnabled:!1}),c,.1),r,0,(t-o)*B));const l=new Mn;l.moveTo(-e*.14,0),l.lineTo(e*.14,0),l.lineTo(0,a*B*.55),l.closePath(),s.add(q(mt(new Gr(l),"#2a1a10"),r,.5,t*B+.6));for(const d of[-1,1])s.add(q(mt(new Yt(.6,.6,18,3),"#5a3a22"),r+d*(e/2+4),6,t*B+4).rotateZ(d*.6));pe(s,t,"tent")}function yp(r,t,e,n,i){const s=new Jt,o=["#8f8a82","#9a948a","#7f7a72","#a39c90"];for(let a=0;a<n;a++){const p=a?e*Ut(.45,.7):e,c=St(new rr(p,1),o[Math.floor(qt()*4)],.1,p*.2);c.scale.set(Ut(.9,1.2),Ut(.65,.85),Ut(.8,1));const l=a?Ut(-e,e):0,d=a?Ut(-2,3):0;if(s.add(q(c,r+l,p*.35,(t-p*.6+d)*B)),i&&qt()<.6){const u=St(new Sn(p*.75,7,3,0,Math.PI*2,0,Math.PI/2.6),"#5d8f36",.15);u.scale.set(1,.5,.9),s.add(q(u,r+l,p*.35+p*.4,(t-p*.6+d)*B))}}pe(s,t,e<10?"rock":"bigrock")}function Fm(r,t){const e=new Jt,n=St(new rr(30,1),"#9a9286",.1,4);n.scale.set(1.2,.9,.7),e.add(q(n,r,20,(t-22)*B));const i=new Mn;i.moveTo(-9,0),i.lineTo(-9,8),i.absarc(0,8,9,Math.PI,0,!0),i.lineTo(9,0),i.closePath(),e.add(q(mt(new Gr(i),"#140c08"),r,0,(t-22)*B+22*.7*1.02)),pe(e,t,"rock")}function Om(r,t,e,n){const i=new Jt,s=e*B;if(r==="table"){i.add(q(St(se(30,3,16),"#8a5e36",.1),t,14,s-10));for(const o of[-12,12])for(const a of[-16,-4])i.add(q(mt(new Gt(2.5,14,2.5),"#5a3a22"),t+o,7,s+a));for(let o=0;o<3;o++)i.add(q(mt(new Yt(3,2.5,3,7),["#e8dcc0","#b5703f","#d9a441"][o]),t-8+o*8,17,s-10))}else if(r==="bench"){i.add(q(St(se(28,3,8),"#8a5e36",.1),t,8,s-5));for(const o of[-11,11])i.add(q(mt(new Gt(3,8,6),"#5a3a22"),t+o,4,s-5))}else if(r==="altar")i.add(q(St(se(26,18,18),"#cdbf9e",.06),t,9,s-10)),i.add(q(St(se(30,3,22),"#e0d4b4",.05),t,19.5,s-10));else if(r==="pillar")i.add(q(St(new Yt(6,7,60,10,4),"#efe0bc",.04),t,30,s-6)),i.add(q(mt(new Gt(18,5,18),"#d6c096"),t,2.5,s-6)),i.add(q(mt(new Gt(18,5,18),"#d6c096"),t,61,s-6));else if(r==="cross")i.add(q(St(se(6,70,6),"#6a4a2c",.12),t,35,s-4)),i.add(q(St(se(40,6,6),"#6a4a2c",.12),t,52,s-4));else if(r==="fence"){for(const o of[-14,0,14])i.add(q(mt(new Gt(3.5,20,3.5),"#7a5230"),t+o,10,s-4));for(const o of[7,15])i.add(q(mt(new Gt(32,2.5,2.5),"#8a6038"),t,o,s-4))}else if(r==="cairn")for(let o=0;o<4;o++)i.add(q(St(new rr(7-o*1.3,0),"#9a948a",.1,.8),t+Ut(-2,2),4+o*7,s-8));else if(r==="jar")i.add($n(t-4,e,1.1)),i.add($n(t+6,e+2,.8,"#a0603a"));else if(r==="basket"){i.add(q(St(new Yt(8,6,9,9,2,!0),"#c8a060",.12),t,4.5,s-6));for(let o=0;o<5;o++)i.add(q(mt(new sn(2.6,0),["#e8892e","#d94a3a","#7aa83a"][o%3]),t+Ut(-4,4),9,s-6+Ut(-3,3)))}else if(r==="crate")i.add(mn(t,e,16)),n%2&&i.add(mn(t+4,e-4,12));else return null;return i}const Bm=new Set(["tree","olive","fig","mustard","palm","bush","deadtree","rock","bigrock","house","temple","tower","gate","well","stall","tent","tomb","table","bench","altar","pillar","cross","fence","cairn","jar","basket","crate","sign","boat","net"]);async function zm(r,t){ri=1e3+t*77,Ve.length=0,ve.clear();const e=r.w*16,n=r.h*16,i=(R,A)=>r.grid[Math.max(0,Math.min(r.h-1,A))][Math.max(0,Math.min(r.w-1,R))],s=[],o=["#7a8a5a","#8a9a68","#6a7a4c","#94a674","#76865a"],a=["#3f7a2a","#4a8a30","#356a24","#56963a","#2f6022"],p=["#8aa83a","#9ab848","#7a9830","#a8c060","#6a8a2a"];r.objects.forEach((R,A)=>{if(!Bm.has(R.o))return;const S=(R.x+.5)*16,b=(R.y+1)*16;Qi=A;const L=Ve.length;switch(R.o){case"tree":{const w=21+R.v%3*2;R.v%4===0?_c(S,b-.95*w,w):Jr(S,b-.95*w,w);break}case"olive":Jr(S,b-.95*19,19,o);break;case"fig":Jr(S,b-.95*22,22,a);break;case"mustard":Jr(S,b-.95*20,20,p);break;case"palm":uc(S,b-2.25*15,15);break;case"bush":ki(S,b-.55*11,11,R.v%3===0);break;case"deadtree":Xi(S,b,.9);break;case"rock":yp(S,b,8,1+R.v%2,Zn.has(i(R.x,R.y)));break;case"bigrock":yp(S,b,15,3,Zn.has(i(R.x,R.y)));break;case"house":{const w=(R.w??6)*16,y=(R.h??4)*16,F=b-4,U=y*.42,D=y*.58,H=S-w/2+2,N=S+w/2-2;Ye(H,N,F,U,D,{door:S+(R.v%2?w*.18:-w*.18),win:[H+w*.18,N-w*.18].filter(Z=>Math.abs(Z-(S+(R.v%2?w*.18:-w*.18)))>16),color:ts[R.v%ts.length]});break}case"temple":Im(S,b-6,(R.w??8)*16,(R.h??6)*16);break;case"tower":Dm(S,b-2,(R.w??2)*16+8,(R.h??5)*16);break;case"gate":Um(S,b-2,(R.w??5)*16,(R.h??4)*16);break;case"well":fc(S,b-12,.55);break;case"stall":vr(S-22,S+22,b-2,18,34,["#3a6aa8","#c0392b","#c86a2a","#6a8a3a"][R.v%4],"#f2ead8");break;case"tent":Nm(S,b-2,(R.w??3)*16,(R.h??3)*16,R.v);break;case"tomb":Fm(S,b-2);break;case"sign":Wi(S,b-2);break;case"boat":Ho(S-38,S+38,b-8,R.v%2===0);break;case"net":mc(S-22,S+22,b-2);break;default:{const w=Om(R.o,S,b,R.v);w&&pe(w,b,R.o,R.solid)}}for(let w=L;w<Ve.length;w++)R.solid||(Ve[w].block=!1);Ve.length>L&&s.push(A),Qi=void 0});const c=(R,A)=>{const S=i(R,A);return S==="cliff"||S==="wall"},l={hMax:(R,A)=>i(Math.floor(R/16),Math.floor(A/16))==="wall"?34:44,top:(R,A)=>{if(i(Math.floor(R/16),Math.floor(A/16))==="wall")return"#d2bf98";const b=i(Math.floor(R/16),Math.floor(A/16)-2);return Zn.has(b)?"#6aa63c":b==="snow"?"#eef0f4":"#a8987c"},side:(R,A,S)=>i(Math.floor(R/16),Math.floor(A/16))==="wall"?S?"#b8a27a":"#a88f68":S?"#8c7f6c":"#7c705f"};vc(e/8,n/8,(R,A)=>{const S=i(R>>1,A>>1);return Zn.has(S)?"g":S==="sand"||S==="dirt"||S==="mountain"?"s":"x"},(R,A)=>c(R>>1,A>>1));const{bg:d,sprites:u,cover:h,coverLow:m,cols:_,rows:g,full:f}=await oa(e,n,Lm(e,n,i),[wc(e,n,c,l)]),M=new Uint8Array(_*g),v=new Uint8Array(_*g);for(let R=0;R<v.length;R++)m[R]>f*.4&&h[R]<=f*.4&&(v[R]=1);const x=new Uint8Array(_*g);for(let R=0;R<g;R++)for(let A=0;A<_;A++){const S=R*_+A;h[S]>f*.4&&(M[S]=1),xr(i(A>>1,R>>1))&&(x[S]=1)}return{bg:d,sprites:u,blocked:M,water:x,cols:_,rows:g,handled:s,low:v}}const Gm={P:er,mat:Hr,mesh:mt,mottled:St,box:se,at:q,rnd:qt,rr:Ut,hash:Ce,fbm:ii,vnoise:_e,hex:cs,crate:mn,barrel:br,S:B,K:Vi};function Hm(r){ri=r,Ve.length=0,ve.clear()}function Vm(r,t,e,n=!0){pe(r,t,e,n)}function km(r){Qi=r}function Wm(){return Ve.length}function Xm(r){for(let t=r;t<Ve.length;t++)Ve[t].block=!1}const qm=ve,Zm=Object.freeze(Object.defineProperty({__proto__:null,G3_CELL:fn,G3_H:ps,G3_RS:gc,G3_W:as,K3:Gm,LOW_H:Cm,LOW_KINDS:xc,buildGalileia3D:Pm,buildProc3D:zm,k3Add:Vm,k3Count:Wm,k3Decor:qm,k3Ref:km,k3Reset:Hm,k3Unblock:Xm,renderScene:oa},Symbol.toStringTag,{value:"Module"}));export{Gt as B,Uf as C,rr as D,Jt as G,sn as I,Gm as K,Ne as M,Km as P,Sn as S,lc as T,I as V,Wm as a,Xm as b,qm as c,os as d,Yt as e,Vm as f,oi as g,Wp as h,Zt as i,km as j,Hm as k,Zm as l,oa as r};
