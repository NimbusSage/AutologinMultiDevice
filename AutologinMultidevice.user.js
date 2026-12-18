// ==UserScript==
// @name         AutoLogin - Multi-Device
// @description  Autologin for many different devices / controllers
// @version      0.21.0
// @match        https://*/*
// @match        http://*/*
// @grant        GM_notification
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        GM_registerMenuCommand
// @run-at       document-start
// @author       Ethan Ludwig (NimbusSage)
// @namespace    https://github.com/NimbusSage
// @homepageURL  https://github.com/NimbusSage/AutologinMultiDevice
// @supportURL   https://github.com/NimbusSage/AutologinMultiDevice/issues
// @downloadURL  https://raw.githubusercontent.com/NimbusSage/AutologinMultiDevice/main/AutologinMultidevice.user.js
// @updateURL    https://raw.githubusercontent.com/NimbusSage/AutologinMultiDevice/main/AutologinMultidevice.user.js
// @license      MIT
// ==/UserScript==

(function () {
    'use strict';

    // ========================================
    // VENDORED: CryptoJS 4.2.0 (https://github.com/brix/crypto-js, MIT License)
    // Inlined instead of @require so the script has no remote-code dependency.
    // ========================================
    const CryptoJS = (function () {
        const module = { exports: {} };
        let exports = module.exports;
        !function(t,e){"object"==typeof exports?module.exports=exports=e():"function"==typeof define&&define.amd?define([],e):t.CryptoJS=e()}(this,function(){var W,O,I,U,K,X,L,l,j,T,t,N,q,e,Z,V,G,J,Q,Y,$,t1,e1,r1,i1,o1,n1,s,s1,c1,a1,h1,l1,o,f1,r,d1,u1,n,c,a,h,f,d,i=function(h){var i;if("undefined"!=typeof window&&window.crypto&&(i=window.crypto),"undefined"!=typeof self&&self.crypto&&(i=self.crypto),!(i=!(i=!(i="undefined"!=typeof globalThis&&globalThis.crypto?globalThis.crypto:i)&&"undefined"!=typeof window&&window.msCrypto?window.msCrypto:i)&&"undefined"!=typeof global&&global.crypto?global.crypto:i)&&"function"==typeof require)try{i=require("crypto")}catch(t){}var r=Object.create||function(t){return e.prototype=t,t=new e,e.prototype=null,t};function e(){}var t={},o=t.lib={},n=o.Base={extend:function(t){var e=r(this);return t&&e.mixIn(t),e.hasOwnProperty("init")&&this.init!==e.init||(e.init=function(){e.$super.init.apply(this,arguments)}),(e.init.prototype=e).$super=this,e},create:function(){var t=this.extend();return t.init.apply(t,arguments),t},init:function(){},mixIn:function(t){for(var e in t)t.hasOwnProperty(e)&&(this[e]=t[e]);t.hasOwnProperty("toString")&&(this.toString=t.toString)},clone:function(){return this.init.prototype.extend(this)}},l=o.WordArray=n.extend({init:function(t,e){t=this.words=t||[],this.sigBytes=null!=e?e:4*t.length},toString:function(t){return(t||c).stringify(this)},concat:function(t){var e=this.words,r=t.words,i=this.sigBytes,o=t.sigBytes;if(this.clamp(),i%4)for(var n=0;n<o;n++){var s=r[n>>>2]>>>24-n%4*8&255;e[i+n>>>2]|=s<<24-(i+n)%4*8}else for(var c=0;c<o;c+=4)e[i+c>>>2]=r[c>>>2];return this.sigBytes+=o,this},clamp:function(){var t=this.words,e=this.sigBytes;t[e>>>2]&=4294967295<<32-e%4*8,t.length=h.ceil(e/4)},clone:function(){var t=n.clone.call(this);return t.words=this.words.slice(0),t},random:function(t){for(var e=[],r=0;r<t;r+=4)e.push(function(){if(i){if("function"==typeof i.getRandomValues)try{return i.getRandomValues(new Uint32Array(1))[0]}catch(t){}if("function"==typeof i.randomBytes)try{return i.randomBytes(4).readInt32LE()}catch(t){}}throw new Error("Native crypto module could not be used to get secure random number.")}());return new l.init(e,t)}}),s=t.enc={},c=s.Hex={stringify:function(t){for(var e=t.words,r=t.sigBytes,i=[],o=0;o<r;o++){var n=e[o>>>2]>>>24-o%4*8&255;i.push((n>>>4).toString(16)),i.push((15&n).toString(16))}return i.join("")},parse:function(t){for(var e=t.length,r=[],i=0;i<e;i+=2)r[i>>>3]|=parseInt(t.substr(i,2),16)<<24-i%8*4;return new l.init(r,e/2)}},a=s.Latin1={stringify:function(t){for(var e=t.words,r=t.sigBytes,i=[],o=0;o<r;o++){var n=e[o>>>2]>>>24-o%4*8&255;i.push(String.fromCharCode(n))}return i.join("")},parse:function(t){for(var e=t.length,r=[],i=0;i<e;i++)r[i>>>2]|=(255&t.charCodeAt(i))<<24-i%4*8;return new l.init(r,e)}},f=s.Utf8={stringify:function(t){try{return decodeURIComponent(escape(a.stringify(t)))}catch(t){throw new Error("Malformed UTF-8 data")}},parse:function(t){return a.parse(unescape(encodeURIComponent(t)))}},d=o.BufferedBlockAlgorithm=n.extend({reset:function(){this._data=new l.init,this._nDataBytes=0},_append:function(t){"string"==typeof t&&(t=f.parse(t)),this._data.concat(t),this._nDataBytes+=t.sigBytes},_process:function(t){var e,r=this._data,i=r.words,o=r.sigBytes,n=this.blockSize,s=o/(4*n),c=(s=t?h.ceil(s):h.max((0|s)-this._minBufferSize,0))*n,t=h.min(4*c,o);if(c){for(var a=0;a<c;a+=n)this._doProcessBlock(i,a);e=i.splice(0,c),r.sigBytes-=t}return new l.init(e,t)},clone:function(){var t=n.clone.call(this);return t._data=this._data.clone(),t},_minBufferSize:0}),u=(o.Hasher=d.extend({cfg:n.extend(),init:function(t){this.cfg=this.cfg.extend(t),this.reset()},reset:function(){d.reset.call(this),this._doReset()},update:function(t){return this._append(t),this._process(),this},finalize:function(t){return t&&this._append(t),this._doFinalize()},blockSize:16,_createHelper:function(r){return function(t,e){return new r.init(e).finalize(t)}},_createHmacHelper:function(r){return function(t,e){return new u.HMAC.init(r,e).finalize(t)}}}),t.algo={});return t}(Math),u=(u=(p=i).lib,W=u.Base,O=u.WordArray,(u=p.x64={}).Word=W.extend({init:function(t,e){this.high=t,this.low=e}}),u.WordArray=W.extend({init:function(t,e){t=this.words=t||[],this.sigBytes=null!=e?e:8*t.length},toX32:function(){for(var t=this.words,e=t.length,r=[],i=0;i<e;i++){var o=t[i];r.push(o.high),r.push(o.low)}return O.create(r,this.sigBytes)},clone:function(){for(var t=W.clone.call(this),e=t.words=this.words.slice(0),r=e.length,i=0;i<r;i++)e[i]=e[i].clone();return t}}),"function"==typeof ArrayBuffer&&(p=i.lib.WordArray,I=p.init,(p.init=function(t){if((t=(t=t instanceof ArrayBuffer?new Uint8Array(t):t)instanceof Int8Array||"undefined"!=typeof Uint8ClampedArray&&t instanceof Uint8ClampedArray||t instanceof Int16Array||t instanceof Uint16Array||t instanceof Int32Array||t instanceof Uint32Array||t instanceof Float32Array||t instanceof Float64Array?new Uint8Array(t.buffer,t.byteOffset,t.byteLength):t)instanceof Uint8Array){for(var e=t.byteLength,r=[],i=0;i<e;i++)r[i>>>2]|=t[i]<<24-i%4*8;I.call(this,r,e)}else I.apply(this,arguments)}).prototype=p),i),p1=u.lib.WordArray;function _1(t){return t<<8&4278255360|t>>>8&16711935}(u=u.enc).Utf16=u.Utf16BE={stringify:function(t){for(var e=t.words,r=t.sigBytes,i=[],o=0;o<r;o+=2){var n=e[o>>>2]>>>16-o%4*8&65535;i.push(String.fromCharCode(n))}return i.join("")},parse:function(t){for(var e=t.length,r=[],i=0;i<e;i++)r[i>>>1]|=t.charCodeAt(i)<<16-i%2*16;return p1.create(r,2*e)}},u.Utf16LE={stringify:function(t){for(var e=t.words,r=t.sigBytes,i=[],o=0;o<r;o+=2){var n=_1(e[o>>>2]>>>16-o%4*8&65535);i.push(String.fromCharCode(n))}return i.join("")},parse:function(t){for(var e=t.length,r=[],i=0;i<e;i++)r[i>>>1]|=_1(t.charCodeAt(i)<<16-i%2*16);return p1.create(r,2*e)}},U=(p=i).lib.WordArray,p.enc.Base64={stringify:function(t){for(var e=t.words,r=t.sigBytes,i=this._map,o=(t.clamp(),[]),n=0;n<r;n+=3)for(var s=(e[n>>>2]>>>24-n%4*8&255)<<16|(e[n+1>>>2]>>>24-(n+1)%4*8&255)<<8|e[n+2>>>2]>>>24-(n+2)%4*8&255,c=0;c<4&&n+.75*c<r;c++)o.push(i.charAt(s>>>6*(3-c)&63));var a=i.charAt(64);if(a)for(;o.length%4;)o.push(a);return o.join("")},parse:function(t){var e=t.length,r=this._map;if(!(i=this._reverseMap))for(var i=this._reverseMap=[],o=0;o<r.length;o++)i[r.charCodeAt(o)]=o;for(var n,s,c=r.charAt(64),a=(!c||-1!==(c=t.indexOf(c))&&(e=c),t),h=e,l=i,f=[],d=0,u=0;u<h;u++)u%4&&(s=l[a.charCodeAt(u-1)]<<u%4*2,n=l[a.charCodeAt(u)]>>>6-u%4*2,s=s|n,f[d>>>2]|=s<<24-d%4*8,d++);return U.create(f,d)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="},K=(u=i).lib.WordArray,u.enc.Base64url={stringify:function(t,e){for(var r=t.words,i=t.sigBytes,o=(e=void 0===e?!0:e)?this._safe_map:this._map,n=(t.clamp(),[]),s=0;s<i;s+=3)for(var c=(r[s>>>2]>>>24-s%4*8&255)<<16|(r[s+1>>>2]>>>24-(s+1)%4*8&255)<<8|r[s+2>>>2]>>>24-(s+2)%4*8&255,a=0;a<4&&s+.75*a<i;a++)n.push(o.charAt(c>>>6*(3-a)&63));var h=o.charAt(64);if(h)for(;n.length%4;)n.push(h);return n.join("")},parse:function(t,e){var r=t.length,i=(e=void 0===e?!0:e)?this._safe_map:this._map;if(!(o=this._reverseMap))for(var o=this._reverseMap=[],n=0;n<i.length;n++)o[i.charCodeAt(n)]=n;for(var s,c,e=i.charAt(64),a=(!e||-1!==(e=t.indexOf(e))&&(r=e),t),h=r,l=o,f=[],d=0,u=0;u<h;u++)u%4&&(c=l[a.charCodeAt(u-1)]<<u%4*2,s=l[a.charCodeAt(u)]>>>6-u%4*2,c=c|s,f[d>>>2]|=c<<24-d%4*8,d++);return K.create(f,d)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",_safe_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"};for(var y1=Math,p=i,g1=(u=p.lib).WordArray,v1=u.Hasher,u=p.algo,A=[],B1=0;B1<64;B1++)A[B1]=4294967296*y1.abs(y1.sin(B1+1))|0;function z(t,e,r,i,o,n,s){t=t+(e&r|~e&i)+o+s;return(t<<n|t>>>32-n)+e}function H(t,e,r,i,o,n,s){t=t+(e&i|r&~i)+o+s;return(t<<n|t>>>32-n)+e}function C(t,e,r,i,o,n,s){t=t+(e^r^i)+o+s;return(t<<n|t>>>32-n)+e}function R(t,e,r,i,o,n,s){t=t+(r^(e|~i))+o+s;return(t<<n|t>>>32-n)+e}u=u.MD5=v1.extend({_doReset:function(){this._hash=new g1.init([1732584193,4023233417,2562383102,271733878])},_doProcessBlock:function(t,e){for(var r=0;r<16;r++){var i=e+r,o=t[i];t[i]=16711935&(o<<8|o>>>24)|4278255360&(o<<24|o>>>8)}var n=this._hash.words,s=t[e+0],c=t[e+1],a=t[e+2],h=t[e+3],l=t[e+4],f=t[e+5],d=t[e+6],u=t[e+7],p=t[e+8],_=t[e+9],y=t[e+10],g=t[e+11],v=t[e+12],B=t[e+13],w=t[e+14],k=t[e+15],x=z(n[0],S=n[1],m=n[2],b=n[3],s,7,A[0]),b=z(b,x,S,m,c,12,A[1]),m=z(m,b,x,S,a,17,A[2]),S=z(S,m,b,x,h,22,A[3]);x=z(x,S,m,b,l,7,A[4]),b=z(b,x,S,m,f,12,A[5]),m=z(m,b,x,S,d,17,A[6]),S=z(S,m,b,x,u,22,A[7]),x=z(x,S,m,b,p,7,A[8]),b=z(b,x,S,m,_,12,A[9]),m=z(m,b,x,S,y,17,A[10]),S=z(S,m,b,x,g,22,A[11]),x=z(x,S,m,b,v,7,A[12]),b=z(b,x,S,m,B,12,A[13]),m=z(m,b,x,S,w,17,A[14]),x=H(x,S=z(S,m,b,x,k,22,A[15]),m,b,c,5,A[16]),b=H(b,x,S,m,d,9,A[17]),m=H(m,b,x,S,g,14,A[18]),S=H(S,m,b,x,s,20,A[19]),x=H(x,S,m,b,f,5,A[20]),b=H(b,x,S,m,y,9,A[21]),m=H(m,b,x,S,k,14,A[22]),S=H(S,m,b,x,l,20,A[23]),x=H(x,S,m,b,_,5,A[24]),b=H(b,x,S,m,w,9,A[25]),m=H(m,b,x,S,h,14,A[26]),S=H(S,m,b,x,p,20,A[27]),x=H(x,S,m,b,B,5,A[28]),b=H(b,x,S,m,a,9,A[29]),m=H(m,b,x,S,u,14,A[30]),x=C(x,S=H(S,m,b,x,v,20,A[31]),m,b,f,4,A[32]),b=C(b,x,S,m,p,11,A[33]),m=C(m,b,x,S,g,16,A[34]),S=C(S,m,b,x,w,23,A[35]),x=C(x,S,m,b,c,4,A[36]),b=C(b,x,S,m,l,11,A[37]),m=C(m,b,x,S,u,16,A[38]),S=C(S,m,b,x,y,23,A[39]),x=C(x,S,m,b,B,4,A[40]),b=C(b,x,S,m,s,11,A[41]),m=C(m,b,x,S,h,16,A[42]),S=C(S,m,b,x,d,23,A[43]),x=C(x,S,m,b,_,4,A[44]),b=C(b,x,S,m,v,11,A[45]),m=C(m,b,x,S,k,16,A[46]),x=R(x,S=C(S,m,b,x,a,23,A[47]),m,b,s,6,A[48]),b=R(b,x,S,m,u,10,A[49]),m=R(m,b,x,S,w,15,A[50]),S=R(S,m,b,x,f,21,A[51]),x=R(x,S,m,b,v,6,A[52]),b=R(b,x,S,m,h,10,A[53]),m=R(m,b,x,S,y,15,A[54]),S=R(S,m,b,x,c,21,A[55]),x=R(x,S,m,b,p,6,A[56]),b=R(b,x,S,m,k,10,A[57]),m=R(m,b,x,S,d,15,A[58]),S=R(S,m,b,x,B,21,A[59]),x=R(x,S,m,b,l,6,A[60]),b=R(b,x,S,m,g,10,A[61]),m=R(m,b,x,S,a,15,A[62]),S=R(S,m,b,x,_,21,A[63]),n[0]=n[0]+x|0,n[1]=n[1]+S|0,n[2]=n[2]+m|0,n[3]=n[3]+b|0},_doFinalize:function(){for(var t=this._data,e=t.words,r=8*this._nDataBytes,i=8*t.sigBytes,o=(e[i>>>5]|=128<<24-i%32,y1.floor(r/4294967296)),o=(e[15+(64+i>>>9<<4)]=16711935&(o<<8|o>>>24)|4278255360&(o<<24|o>>>8),e[14+(64+i>>>9<<4)]=16711935&(r<<8|r>>>24)|4278255360&(r<<24|r>>>8),t.sigBytes=4*(e.length+1),this._process(),this._hash),n=o.words,s=0;s<4;s++){var c=n[s];n[s]=16711935&(c<<8|c>>>24)|4278255360&(c<<24|c>>>8)}return o},clone:function(){var t=v1.clone.call(this);return t._hash=this._hash.clone(),t}}),p.MD5=v1._createHelper(u),p.HmacMD5=v1._createHmacHelper(u),u=(p=i).lib,X=u.WordArray,L=u.Hasher,u=p.algo,l=[],u=u.SHA1=L.extend({_doReset:function(){this._hash=new X.init([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(t,e){for(var r=this._hash.words,i=r[0],o=r[1],n=r[2],s=r[3],c=r[4],a=0;a<80;a++){a<16?l[a]=0|t[e+a]:(h=l[a-3]^l[a-8]^l[a-14]^l[a-16],l[a]=h<<1|h>>>31);var h=(i<<5|i>>>27)+c+l[a];h+=a<20?1518500249+(o&n|~o&s):a<40?1859775393+(o^n^s):a<60?(o&n|o&s|n&s)-1894007588:(o^n^s)-899497514,c=s,s=n,n=o<<30|o>>>2,o=i,i=h}r[0]=r[0]+i|0,r[1]=r[1]+o|0,r[2]=r[2]+n|0,r[3]=r[3]+s|0,r[4]=r[4]+c|0},_doFinalize:function(){var t=this._data,e=t.words,r=8*this._nDataBytes,i=8*t.sigBytes;return e[i>>>5]|=128<<24-i%32,e[14+(64+i>>>9<<4)]=Math.floor(r/4294967296),e[15+(64+i>>>9<<4)]=r,t.sigBytes=4*e.length,this._process(),this._hash},clone:function(){var t=L.clone.call(this);return t._hash=this._hash.clone(),t}}),p.SHA1=L._createHelper(u),p.HmacSHA1=L._createHmacHelper(u);var w1=Math,p=i,k1=(u=p.lib).WordArray,x1=u.Hasher,u=p.algo,b1=[],m1=[];function S1(t){return 4294967296*(t-(0|t))|0}for(var A1=2,z1=0;z1<64;)!function(t){for(var e=w1.sqrt(t),r=2;r<=e;r++)if(!(t%r))return;return 1}(A1)||(z1<8&&(b1[z1]=S1(w1.pow(A1,.5))),m1[z1]=S1(w1.pow(A1,1/3)),z1++),A1++;var _=[],u=u.SHA256=x1.extend({_doReset:function(){this._hash=new k1.init(b1.slice(0))},_doProcessBlock:function(t,e){for(var r=this._hash.words,i=r[0],o=r[1],n=r[2],s=r[3],c=r[4],a=r[5],h=r[6],l=r[7],f=0;f<64;f++){f<16?_[f]=0|t[e+f]:(d=_[f-15],u=_[f-2],_[f]=((d<<25|d>>>7)^(d<<14|d>>>18)^d>>>3)+_[f-7]+((u<<15|u>>>17)^(u<<13|u>>>19)^u>>>10)+_[f-16]);var d=i&o^i&n^o&n,u=l+((c<<26|c>>>6)^(c<<21|c>>>11)^(c<<7|c>>>25))+(c&a^~c&h)+m1[f]+_[f],l=h,h=a,a=c,c=s+u|0,s=n,n=o,o=i,i=u+(((i<<30|i>>>2)^(i<<19|i>>>13)^(i<<10|i>>>22))+d)|0}r[0]=r[0]+i|0,r[1]=r[1]+o|0,r[2]=r[2]+n|0,r[3]=r[3]+s|0,r[4]=r[4]+c|0,r[5]=r[5]+a|0,r[6]=r[6]+h|0,r[7]=r[7]+l|0},_doFinalize:function(){var t=this._data,e=t.words,r=8*this._nDataBytes,i=8*t.sigBytes;return e[i>>>5]|=128<<24-i%32,e[14+(64+i>>>9<<4)]=w1.floor(r/4294967296),e[15+(64+i>>>9<<4)]=r,t.sigBytes=4*e.length,this._process(),this._hash},clone:function(){var t=x1.clone.call(this);return t._hash=this._hash.clone(),t}}),p=(p.SHA256=x1._createHelper(u),p.HmacSHA256=x1._createHmacHelper(u),j=(p=i).lib.WordArray,u=p.algo,T=u.SHA256,u=u.SHA224=T.extend({_doReset:function(){this._hash=new j.init([3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428])},_doFinalize:function(){var t=T._doFinalize.call(this);return t.sigBytes-=4,t}}),p.SHA224=T._createHelper(u),p.HmacSHA224=T._createHmacHelper(u),i),H1=p.lib.Hasher,y=(u=p.x64).Word,C1=u.WordArray,u=p.algo;function g(){return y.create.apply(y,arguments)}for(var R1=[g(1116352408,3609767458),g(1899447441,602891725),g(3049323471,3964484399),g(3921009573,2173295548),g(961987163,4081628472),g(1508970993,3053834265),g(2453635748,2937671579),g(2870763221,3664609560),g(3624381080,2734883394),g(310598401,1164996542),g(607225278,1323610764),g(1426881987,3590304994),g(1925078388,4068182383),g(2162078206,991336113),g(2614888103,633803317),g(3248222580,3479774868),g(3835390401,2666613458),g(4022224774,944711139),g(264347078,2341262773),g(604807628,2007800933),g(770255983,1495990901),g(1249150122,1856431235),g(1555081692,3175218132),g(1996064986,2198950837),g(2554220882,3999719339),g(2821834349,766784016),g(2952996808,2566594879),g(3210313671,3203337956),g(3336571891,1034457026),g(3584528711,2466948901),g(113926993,3758326383),g(338241895,168717936),g(666307205,1188179964),g(773529912,1546045734),g(1294757372,1522805485),g(1396182291,2643833823),g(1695183700,2343527390),g(1986661051,1014477480),g(2177026350,1206759142),g(2456956037,344077627),g(2730485921,1290863460),g(2820302411,3158454273),g(3259730800,3505952657),g(3345764771,106217008),g(3516065817,3606008344),g(3600352804,1432725776),g(4094571909,1467031594),g(275423344,851169720),g(430227734,3100823752),g(506948616,1363258195),g(659060556,3750685593),g(883997877,3785050280),g(958139571,3318307427),g(1322822218,3812723403),g(1537002063,2003034995),g(1747873779,3602036899),g(1955562222,1575990012),g(2024104815,1125592928),g(2227730452,2716904306),g(2361852424,442776044),g(2428436474,593698344),g(2756734187,3733110249),g(3204031479,2999351573),g(3329325298,3815920427),g(3391569614,3928383900),g(3515267271,566280711),g(3940187606,3454069534),g(4118630271,4000239992),g(116418474,1914138554),g(174292421,2731055270),g(289380356,3203993006),g(460393269,320620315),g(685471733,587496836),g(852142971,1086792851),g(1017036298,365543100),g(1126000580,2618297676),g(1288033470,3409855158),g(1501505948,4234509866),g(1607167915,987167468),g(1816402316,1246189591)],D1=[],E1=0;E1<80;E1++)D1[E1]=g();u=u.SHA512=H1.extend({_doReset:function(){this._hash=new C1.init([new y.init(1779033703,4089235720),new y.init(3144134277,2227873595),new y.init(1013904242,4271175723),new y.init(2773480762,1595750129),new y.init(1359893119,2917565137),new y.init(2600822924,725511199),new y.init(528734635,4215389547),new y.init(1541459225,327033209)])},_doProcessBlock:function(W,O){for(var t=this._hash.words,e=t[0],r=t[1],i=t[2],o=t[3],n=t[4],s=t[5],c=t[6],t=t[7],I=e.high,a=e.low,U=r.high,h=r.low,K=i.high,l=i.low,X=o.high,f=o.low,L=n.high,d=n.low,j=s.high,u=s.low,T=c.high,p=c.low,N=t.high,_=t.low,y=I,g=a,v=U,B=h,w=K,k=l,q=X,x=f,b=L,m=d,Z=j,S=u,V=T,G=p,J=N,Q=_,A=0;A<80;A++)var z,H,C=D1[A],R=(A<16?(H=C.high=0|W[O+2*A],z=C.low=0|W[O+2*A+1]):(F=(P=D1[A-15]).high,P=P.low,M=(E=D1[A-2]).high,E=E.low,D=(R=D1[A-7]).high,R=R.low,$=(Y=D1[A-16]).high,H=(H=((F>>>1|P<<31)^(F>>>8|P<<24)^F>>>7)+D+((z=(D=(P>>>1|F<<31)^(P>>>8|F<<24)^(P>>>7|F<<25))+R)>>>0<D>>>0?1:0))+((M>>>19|E<<13)^(M<<3|E>>>29)^M>>>6)+((z+=P=(E>>>19|M<<13)^(E<<3|M>>>29)^(E>>>6|M<<26))>>>0<P>>>0?1:0),z+=F=Y.low,C.high=H=H+$+(z>>>0<F>>>0?1:0),C.low=z),b&Z^~b&V),D=m&S^~m&G,E=y&v^y&w^v&w,M=(g>>>28|y<<4)^(g<<30|y>>>2)^(g<<25|y>>>7),P=R1[A],Y=P.high,$=P.low,F=Q+((m>>>14|b<<18)^(m>>>18|b<<14)^(m<<23|b>>>9)),C=J+((b>>>14|m<<18)^(b>>>18|m<<14)^(b<<23|m>>>9))+(F>>>0<Q>>>0?1:0),t1=M+(g&B^g&k^B&k),J=V,Q=G,V=Z,G=S,Z=b,S=m,b=q+(C=C+R+((F=F+D)>>>0<D>>>0?1:0)+Y+((F=F+$)>>>0<$>>>0?1:0)+H+((F=F+z)>>>0<z>>>0?1:0))+((m=x+F|0)>>>0<x>>>0?1:0)|0,q=w,x=k,w=v,k=B,v=y,B=g,y=C+(((y>>>28|g<<4)^(y<<30|g>>>2)^(y<<25|g>>>7))+E+(t1>>>0<M>>>0?1:0))+((g=F+t1|0)>>>0<F>>>0?1:0)|0;a=e.low=a+g,e.high=I+y+(a>>>0<g>>>0?1:0),h=r.low=h+B,r.high=U+v+(h>>>0<B>>>0?1:0),l=i.low=l+k,i.high=K+w+(l>>>0<k>>>0?1:0),f=o.low=f+x,o.high=X+q+(f>>>0<x>>>0?1:0),d=n.low=d+m,n.high=L+b+(d>>>0<m>>>0?1:0),u=s.low=u+S,s.high=j+Z+(u>>>0<S>>>0?1:0),p=c.low=p+G,c.high=T+V+(p>>>0<G>>>0?1:0),_=t.low=_+Q,t.high=N+J+(_>>>0<Q>>>0?1:0)},_doFinalize:function(){var t=this._data,e=t.words,r=8*this._nDataBytes,i=8*t.sigBytes;return e[i>>>5]|=128<<24-i%32,e[30+(128+i>>>10<<5)]=Math.floor(r/4294967296),e[31+(128+i>>>10<<5)]=r,t.sigBytes=4*e.length,this._process(),this._hash.toX32()},clone:function(){var t=H1.clone.call(this);return t._hash=this._hash.clone(),t},blockSize:32}),p.SHA512=H1._createHelper(u),p.HmacSHA512=H1._createHmacHelper(u),u=(p=i).x64,t=u.Word,N=u.WordArray,u=p.algo,q=u.SHA512,u=u.SHA384=q.extend({_doReset:function(){this._hash=new N.init([new t.init(3418070365,3238371032),new t.init(1654270250,914150663),new t.init(2438529370,812702999),new t.init(355462360,4144912697),new t.init(1731405415,4290775857),new t.init(2394180231,1750603025),new t.init(3675008525,1694076839),new t.init(1203062813,3204075428)])},_doFinalize:function(){var t=q._doFinalize.call(this);return t.sigBytes-=16,t}}),p.SHA384=q._createHelper(u),p.HmacSHA384=q._createHmacHelper(u);for(var M1=Math,p=i,P1=(u=p.lib).WordArray,F1=u.Hasher,W1=p.x64.Word,u=p.algo,O1=[],I1=[],U1=[],v=1,B=0,K1=0;K1<24;K1++){O1[v+5*B]=(K1+1)*(K1+2)/2%64;var X1=(2*v+3*B)%5;v=B%5,B=X1}for(v=0;v<5;v++)for(B=0;B<5;B++)I1[v+5*B]=B+(2*v+3*B)%5*5;for(var L1=1,j1=0;j1<24;j1++){for(var T1,N1=0,q1=0,Z1=0;Z1<7;Z1++)1&L1&&((T1=(1<<Z1)-1)<32?q1^=1<<T1:N1^=1<<T1-32),128&L1?L1=L1<<1^113:L1<<=1;U1[j1]=W1.create(N1,q1)}for(var D=[],V1=0;V1<25;V1++)D[V1]=W1.create();function G1(t,e,r){return t&e|~t&r}function J1(t,e,r){return t&r|e&~r}function Q1(t,e){return t<<e|t>>>32-e}function Y1(t){return"string"==typeof t?f1:o}function $1(t,e,r){var i,o=this._iv;o?(i=o,this._iv=void 0):i=this._prevBlock;for(var n=0;n<r;n++)t[e+n]^=i[n]}function t2(t,e,r,i){var o,n=this._iv;n?(o=n.slice(0),this._iv=void 0):o=this._prevBlock,i.encryptBlock(o,0);for(var s=0;s<r;s++)t[e+s]^=o[s]}function e2(t){var e,r,i;return 255==(t>>24&255)?(r=t>>8&255,i=255&t,255===(e=t>>16&255)?(e=0,255===r?(r=0,255===i?i=0:++i):++r):++e,t=0,t=(t+=e<<16)+(r<<8)+i):t+=1<<24,t}u=u.SHA3=F1.extend({cfg:F1.cfg.extend({outputLength:512}),_doReset:function(){for(var t=this._state=[],e=0;e<25;e++)t[e]=new W1.init;this.blockSize=(1600-2*this.cfg.outputLength)/32},_doProcessBlock:function(t,e){for(var r=this._state,i=this.blockSize/2,o=0;o<i;o++){var n=t[e+2*o],s=t[e+2*o+1],n=16711935&(n<<8|n>>>24)|4278255360&(n<<24|n>>>8);(x=r[o]).high^=16711935&(s<<8|s>>>24)|4278255360&(s<<24|s>>>8),x.low^=n}for(var c=0;c<24;c++){for(var a=0;a<5;a++){for(var h=0,l=0,f=0;f<5;f++)h^=(x=r[a+5*f]).high,l^=x.low;var d=D[a];d.high=h,d.low=l}for(a=0;a<5;a++)for(var u=D[(a+4)%5],p=D[(a+1)%5],_=p.high,p=p.low,h=u.high^(_<<1|p>>>31),l=u.low^(p<<1|_>>>31),f=0;f<5;f++)(x=r[a+5*f]).high^=h,x.low^=l;for(var y=1;y<25;y++){var g=(x=r[y]).high,v=x.low,B=O1[y],g=(l=B<32?(h=g<<B|v>>>32-B,v<<B|g>>>32-B):(h=v<<B-32|g>>>64-B,g<<B-32|v>>>64-B),D[I1[y]]);g.high=h,g.low=l}var w=D[0],k=r[0];w.high=k.high,w.low=k.low;for(a=0;a<5;a++)for(f=0;f<5;f++){var x=r[y=a+5*f],b=D[y],m=D[(a+1)%5+5*f],S=D[(a+2)%5+5*f];x.high=b.high^~m.high&S.high,x.low=b.low^~m.low&S.low}x=r[0],w=U1[c];x.high^=w.high,x.low^=w.low}},_doFinalize:function(){for(var t=this._data,e=t.words,r=(this._nDataBytes,8*t.sigBytes),i=32*this.blockSize,o=(e[r>>>5]|=1<<24-r%32,e[(M1.ceil((1+r)/i)*i>>>5)-1]|=128,t.sigBytes=4*e.length,this._process(),this._state),r=this.cfg.outputLength/8,n=r/8,s=[],c=0;c<n;c++){var a=o[c],h=a.high,a=a.low,h=16711935&(h<<8|h>>>24)|4278255360&(h<<24|h>>>8);s.push(16711935&(a<<8|a>>>24)|4278255360&(a<<24|a>>>8)),s.push(h)}return new P1.init(s,r)},clone:function(){for(var t=F1.clone.call(this),e=t._state=this._state.slice(0),r=0;r<25;r++)e[r]=e[r].clone();return t}}),p.SHA3=F1._createHelper(u),p.HmacSHA3=F1._createHmacHelper(u),Math,u=(p=i).lib,e=u.WordArray,Z=u.Hasher,u=p.algo,V=e.create([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,7,4,13,1,10,6,15,3,12,0,9,5,2,14,11,8,3,10,14,4,9,15,8,1,2,7,0,6,13,11,5,12,1,9,11,10,0,8,12,4,13,3,7,15,14,5,6,2,4,0,5,9,7,12,2,10,14,1,3,8,11,6,15,13]),G=e.create([5,14,7,0,9,2,11,4,13,6,15,8,1,10,3,12,6,11,3,7,0,13,5,10,14,15,8,12,4,9,1,2,15,5,1,3,7,14,6,9,11,8,12,2,10,0,4,13,8,6,4,1,3,11,15,0,5,12,2,13,9,7,10,14,12,15,10,4,1,5,8,7,6,2,13,14,0,3,9,11]),J=e.create([11,14,15,12,5,8,7,9,11,13,14,15,6,7,9,8,7,6,8,13,11,9,7,15,7,12,15,9,11,7,13,12,11,13,6,7,14,9,13,15,14,8,13,6,5,12,7,5,11,12,14,15,14,15,9,8,9,14,5,6,8,6,5,12,9,15,5,11,6,8,13,12,5,12,13,14,11,8,5,6]),Q=e.create([8,9,9,11,13,15,15,5,7,7,8,11,14,14,12,6,9,13,15,7,12,8,9,11,7,7,12,7,6,15,13,11,9,7,15,11,8,6,6,14,12,13,5,14,13,13,7,5,15,5,8,11,14,14,6,14,6,9,12,9,12,5,15,8,8,5,12,9,12,5,14,6,8,13,6,5,15,13,11,11]),Y=e.create([0,1518500249,1859775393,2400959708,2840853838]),$=e.create([1352829926,1548603684,1836072691,2053994217,0]),u=u.RIPEMD160=Z.extend({_doReset:function(){this._hash=e.create([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(t,e){for(var r=0;r<16;r++){var i=e+r,o=t[i];t[i]=16711935&(o<<8|o>>>24)|4278255360&(o<<24|o>>>8)}for(var n,s,c,a,h,l,f=this._hash.words,d=Y.words,u=$.words,p=V.words,_=G.words,y=J.words,g=Q.words,v=n=f[0],B=s=f[1],w=c=f[2],k=a=f[3],x=h=f[4],r=0;r<80;r+=1)l=(l=Q1(l=(l=n+t[e+p[r]]|0)+(r<16?(s^c^a)+d[0]:r<32?G1(s,c,a)+d[1]:r<48?((s|~c)^a)+d[2]:r<64?J1(s,c,a)+d[3]:(s^(c|~a))+d[4])|0,y[r]))+h|0,n=h,h=a,a=Q1(c,10),c=s,s=l,l=(l=Q1(l=(l=v+t[e+_[r]]|0)+(r<16?(B^(w|~k))+u[0]:r<32?J1(B,w,k)+u[1]:r<48?((B|~w)^k)+u[2]:r<64?G1(B,w,k)+u[3]:(B^w^k)+u[4])|0,g[r]))+x|0,v=x,x=k,k=Q1(w,10),w=B,B=l;l=f[1]+c+k|0,f[1]=f[2]+a+x|0,f[2]=f[3]+h+v|0,f[3]=f[4]+n+B|0,f[4]=f[0]+s+w|0,f[0]=l},_doFinalize:function(){for(var t=this._data,e=t.words,r=8*this._nDataBytes,i=8*t.sigBytes,i=(e[i>>>5]|=128<<24-i%32,e[14+(64+i>>>9<<4)]=16711935&(r<<8|r>>>24)|4278255360&(r<<24|r>>>8),t.sigBytes=4*(e.length+1),this._process(),this._hash),o=i.words,n=0;n<5;n++){var s=o[n];o[n]=16711935&(s<<8|s>>>24)|4278255360&(s<<24|s>>>8)}return i},clone:function(){var t=Z.clone.call(this);return t._hash=this._hash.clone(),t}}),p.RIPEMD160=Z._createHelper(u),p.HmacRIPEMD160=Z._createHmacHelper(u),u=(p=i).lib.Base,t1=p.enc.Utf8,p.algo.HMAC=u.extend({init:function(t,e){t=this._hasher=new t.init,"string"==typeof e&&(e=t1.parse(e));for(var r=t.blockSize,i=4*r,t=((e=e.sigBytes>i?t.finalize(e):e).clamp(),this._oKey=e.clone()),e=this._iKey=e.clone(),o=t.words,n=e.words,s=0;s<r;s++)o[s]^=1549556828,n[s]^=909522486;t.sigBytes=e.sigBytes=i,this.reset()},reset:function(){var t=this._hasher;t.reset(),t.update(this._iKey)},update:function(t){return this._hasher.update(t),this},finalize:function(t){var e=this._hasher,t=e.finalize(t);return e.reset(),e.finalize(this._oKey.clone().concat(t))}}),u=(p=i).lib,w=u.Base,e1=u.WordArray,u=p.algo,P=u.SHA256,r1=u.HMAC,i1=u.PBKDF2=w.extend({cfg:w.extend({keySize:4,hasher:P,iterations:25e4}),init:function(t){this.cfg=this.cfg.extend(t)},compute:function(t,e){for(var r=this.cfg,i=r1.create(r.hasher,t),o=e1.create(),n=e1.create([1]),s=o.words,c=n.words,a=r.keySize,h=r.iterations;s.length<a;){for(var l=i.update(e).finalize(n),f=(i.reset(),l.words),d=f.length,u=l,p=1;p<h;p++){u=i.finalize(u),i.reset();for(var _=u.words,y=0;y<d;y++)f[y]^=_[y]}o.concat(l),c[0]++}return o.sigBytes=4*a,o}}),p.PBKDF2=function(t,e,r){return i1.create(r).compute(t,e)},w=(u=i).lib,P=w.Base,o1=w.WordArray,w=u.algo,p=w.MD5,n1=w.EvpKDF=P.extend({cfg:P.extend({keySize:4,hasher:p,iterations:1}),init:function(t){this.cfg=this.cfg.extend(t)},compute:function(t,e){for(var r,i=this.cfg,o=i.hasher.create(),n=o1.create(),s=n.words,c=i.keySize,a=i.iterations;s.length<c;){r&&o.update(r),r=o.update(t).finalize(e),o.reset();for(var h=1;h<a;h++)r=o.finalize(r),o.reset();n.concat(r)}return n.sigBytes=4*c,n}}),u.EvpKDF=function(t,e,r){return n1.create(r).compute(t,e)},i.lib.Cipher||(P=(w=i).lib,p=P.Base,s=P.WordArray,s1=P.BufferedBlockAlgorithm,(u=w.enc).Utf8,c1=u.Base64,a1=w.algo.EvpKDF,h1=P.Cipher=s1.extend({cfg:p.extend(),createEncryptor:function(t,e){return this.create(this._ENC_XFORM_MODE,t,e)},createDecryptor:function(t,e){return this.create(this._DEC_XFORM_MODE,t,e)},init:function(t,e,r){this.cfg=this.cfg.extend(r),this._xformMode=t,this._key=e,this.reset()},reset:function(){s1.reset.call(this),this._doReset()},process:function(t){return this._append(t),this._process()},finalize:function(t){return t&&this._append(t),this._doFinalize()},keySize:4,ivSize:4,_ENC_XFORM_MODE:1,_DEC_XFORM_MODE:2,_createHelper:function(i){return{encrypt:function(t,e,r){return Y1(e).encrypt(i,t,e,r)},decrypt:function(t,e,r){return Y1(e).decrypt(i,t,e,r)}}}}),P.StreamCipher=h1.extend({_doFinalize:function(){return this._process(!0)},blockSize:1}),u=w.mode={},r=P.BlockCipherMode=p.extend({createEncryptor:function(t,e){return this.Encryptor.create(t,e)},createDecryptor:function(t,e){return this.Decryptor.create(t,e)},init:function(t,e){this._cipher=t,this._iv=e}}),r=u.CBC=((u=r.extend()).Encryptor=u.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize;$1.call(this,t,e,i),r.encryptBlock(t,e),this._prevBlock=t.slice(e,e+i)}}),u.Decryptor=u.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize,o=t.slice(e,e+i);r.decryptBlock(t,e),$1.call(this,t,e,i),this._prevBlock=o}}),u),u=(w.pad={}).Pkcs7={pad:function(t,e){for(var e=4*e,r=e-t.sigBytes%e,i=r<<24|r<<16|r<<8|r,o=[],n=0;n<r;n+=4)o.push(i);e=s.create(o,r);t.concat(e)},unpad:function(t){var e=255&t.words[t.sigBytes-1>>>2];t.sigBytes-=e}},P.BlockCipher=h1.extend({cfg:h1.cfg.extend({mode:r,padding:u}),reset:function(){h1.reset.call(this);var t,e=this.cfg,r=e.iv,e=e.mode;this._xformMode==this._ENC_XFORM_MODE?t=e.createEncryptor:(t=e.createDecryptor,this._minBufferSize=1),this._mode&&this._mode.__creator==t?this._mode.init(this,r&&r.words):(this._mode=t.call(e,this,r&&r.words),this._mode.__creator=t)},_doProcessBlock:function(t,e){this._mode.processBlock(t,e)},_doFinalize:function(){var t,e=this.cfg.padding;return this._xformMode==this._ENC_XFORM_MODE?(e.pad(this._data,this.blockSize),t=this._process(!0)):(t=this._process(!0),e.unpad(t)),t},blockSize:4}),l1=P.CipherParams=p.extend({init:function(t){this.mixIn(t)},toString:function(t){return(t||this.formatter).stringify(this)}}),r=(w.format={}).OpenSSL={stringify:function(t){var e=t.ciphertext,t=t.salt,t=t?s.create([1398893684,1701076831]).concat(t).concat(e):e;return t.toString(c1)},parse:function(t){var e,t=c1.parse(t),r=t.words;return 1398893684==r[0]&&1701076831==r[1]&&(e=s.create(r.slice(2,4)),r.splice(0,4),t.sigBytes-=16),l1.create({ciphertext:t,salt:e})}},o=P.SerializableCipher=p.extend({cfg:p.extend({format:r}),encrypt:function(t,e,r,i){i=this.cfg.extend(i);var o=t.createEncryptor(r,i),e=o.finalize(e),o=o.cfg;return l1.create({ciphertext:e,key:r,iv:o.iv,algorithm:t,mode:o.mode,padding:o.padding,blockSize:t.blockSize,formatter:i.format})},decrypt:function(t,e,r,i){return i=this.cfg.extend(i),e=this._parse(e,i.format),t.createDecryptor(r,i).finalize(e.ciphertext)},_parse:function(t,e){return"string"==typeof t?e.parse(t,this):t}}),u=(w.kdf={}).OpenSSL={execute:function(t,e,r,i,o){i=i||s.random(8),o=(o?a1.create({keySize:e+r,hasher:o}):a1.create({keySize:e+r})).compute(t,i);t=s.create(o.words.slice(e),4*r);return o.sigBytes=4*e,l1.create({key:o,iv:t,salt:i})}},f1=P.PasswordBasedCipher=o.extend({cfg:o.cfg.extend({kdf:u}),encrypt:function(t,e,r,i){r=(i=this.cfg.extend(i)).kdf.execute(r,t.keySize,t.ivSize,i.salt,i.hasher),i.iv=r.iv,t=o.encrypt.call(this,t,e,r.key,i);return t.mixIn(r),t},decrypt:function(t,e,r,i){i=this.cfg.extend(i),e=this._parse(e,i.format);r=i.kdf.execute(r,t.keySize,t.ivSize,e.salt,i.hasher);return i.iv=r.iv,o.decrypt.call(this,t,e,r.key,i)}})),i.mode.CFB=((p=i.lib.BlockCipherMode.extend()).Encryptor=p.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize;t2.call(this,t,e,i,r),this._prevBlock=t.slice(e,e+i)}}),p.Decryptor=p.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize,o=t.slice(e,e+i);t2.call(this,t,e,i,r),this._prevBlock=o}}),p),i.mode.CTR=(r=i.lib.BlockCipherMode.extend(),w=r.Encryptor=r.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize,o=this._iv,n=this._counter,s=(o&&(n=this._counter=o.slice(0),this._iv=void 0),n.slice(0));r.encryptBlock(s,0),n[i-1]=n[i-1]+1|0;for(var c=0;c<i;c++)t[e+c]^=s[c]}}),r.Decryptor=w,r),i.mode.CTRGladman=(P=i.lib.BlockCipherMode.extend(),u=P.Encryptor=P.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize,o=this._iv,n=this._counter,s=(o&&(n=this._counter=o.slice(0),this._iv=void 0),0===((o=n)[0]=e2(o[0]))&&(o[1]=e2(o[1])),n.slice(0));r.encryptBlock(s,0);for(var c=0;c<i;c++)t[e+c]^=s[c]}}),P.Decryptor=u,P),i.mode.OFB=(p=i.lib.BlockCipherMode.extend(),w=p.Encryptor=p.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize,o=this._iv,n=this._keystream;o&&(n=this._keystream=o.slice(0),this._iv=void 0),r.encryptBlock(n,0);for(var s=0;s<i;s++)t[e+s]^=n[s]}}),p.Decryptor=w,p),i.mode.ECB=((u=i.lib.BlockCipherMode.extend()).Encryptor=u.extend({processBlock:function(t,e){this._cipher.encryptBlock(t,e)}}),u.Decryptor=u.extend({processBlock:function(t,e){this._cipher.decryptBlock(t,e)}}),u),i.pad.AnsiX923={pad:function(t,e){var r=t.sigBytes,e=4*e,e=e-r%e,r=r+e-1;t.clamp(),t.words[r>>>2]|=e<<24-r%4*8,t.sigBytes+=e},unpad:function(t){var e=255&t.words[t.sigBytes-1>>>2];t.sigBytes-=e}},i.pad.Iso10126={pad:function(t,e){e*=4,e-=t.sigBytes%e;t.concat(i.lib.WordArray.random(e-1)).concat(i.lib.WordArray.create([e<<24],1))},unpad:function(t){var e=255&t.words[t.sigBytes-1>>>2];t.sigBytes-=e}},i.pad.Iso97971={pad:function(t,e){t.concat(i.lib.WordArray.create([2147483648],1)),i.pad.ZeroPadding.pad(t,e)},unpad:function(t){i.pad.ZeroPadding.unpad(t),t.sigBytes--}},i.pad.ZeroPadding={pad:function(t,e){e*=4;t.clamp(),t.sigBytes+=e-(t.sigBytes%e||e)},unpad:function(t){for(var e=t.words,r=t.sigBytes-1,r=t.sigBytes-1;0<=r;r--)if(e[r>>>2]>>>24-r%4*8&255){t.sigBytes=r+1;break}}},i.pad.NoPadding={pad:function(){},unpad:function(){}},d1=(P=i).lib.CipherParams,u1=P.enc.Hex,P.format.Hex={stringify:function(t){return t.ciphertext.toString(u1)},parse:function(t){t=u1.parse(t);return d1.create({ciphertext:t})}};for(var w=i,p=w.lib.BlockCipher,u=w.algo,k=[],r2=[],i2=[],o2=[],n2=[],s2=[],c2=[],a2=[],h2=[],l2=[],x=[],b=0;b<256;b++)x[b]=b<128?b<<1:b<<1^283;for(var m=0,S=0,b=0;b<256;b++){var E=S^S<<1^S<<2^S<<3^S<<4,f2=(k[m]=E=E>>>8^255&E^99,x[r2[E]=m]),d2=x[f2],u2=x[d2],M=257*x[E]^16843008*E;i2[m]=M<<24|M>>>8,o2[m]=M<<16|M>>>16,n2[m]=M<<8|M>>>24,s2[m]=M,c2[E]=(M=16843009*u2^65537*d2^257*f2^16843008*m)<<24|M>>>8,a2[E]=M<<16|M>>>16,h2[E]=M<<8|M>>>24,l2[E]=M,m?(m=f2^x[x[x[u2^f2]]],S^=x[x[S]]):m=S=1}var p2=[0,1,2,4,8,16,32,64,128,27,54],u=u.AES=p.extend({_doReset:function(){if(!this._nRounds||this._keyPriorReset!==this._key){for(var t=this._keyPriorReset=this._key,e=t.words,r=t.sigBytes/4,i=4*(1+(this._nRounds=6+r)),o=this._keySchedule=[],n=0;n<i;n++)n<r?o[n]=e[n]:(a=o[n-1],n%r?6<r&&n%r==4&&(a=k[a>>>24]<<24|k[a>>>16&255]<<16|k[a>>>8&255]<<8|k[255&a]):(a=k[(a=a<<8|a>>>24)>>>24]<<24|k[a>>>16&255]<<16|k[a>>>8&255]<<8|k[255&a],a^=p2[n/r|0]<<24),o[n]=o[n-r]^a);for(var s=this._invKeySchedule=[],c=0;c<i;c++){var a,n=i-c;a=c%4?o[n]:o[n-4],s[c]=c<4||n<=4?a:c2[k[a>>>24]]^a2[k[a>>>16&255]]^h2[k[a>>>8&255]]^l2[k[255&a]]}}},encryptBlock:function(t,e){this._doCryptBlock(t,e,this._keySchedule,i2,o2,n2,s2,k)},decryptBlock:function(t,e){var r=t[e+1],r=(t[e+1]=t[e+3],t[e+3]=r,this._doCryptBlock(t,e,this._invKeySchedule,c2,a2,h2,l2,r2),t[e+1]);t[e+1]=t[e+3],t[e+3]=r},_doCryptBlock:function(t,e,r,i,o,n,s,c){for(var a=this._nRounds,h=t[e]^r[0],l=t[e+1]^r[1],f=t[e+2]^r[2],d=t[e+3]^r[3],u=4,p=1;p<a;p++)var _=i[h>>>24]^o[l>>>16&255]^n[f>>>8&255]^s[255&d]^r[u++],y=i[l>>>24]^o[f>>>16&255]^n[d>>>8&255]^s[255&h]^r[u++],g=i[f>>>24]^o[d>>>16&255]^n[h>>>8&255]^s[255&l]^r[u++],v=i[d>>>24]^o[h>>>16&255]^n[l>>>8&255]^s[255&f]^r[u++],h=_,l=y,f=g,d=v;_=(c[h>>>24]<<24|c[l>>>16&255]<<16|c[f>>>8&255]<<8|c[255&d])^r[u++],y=(c[l>>>24]<<24|c[f>>>16&255]<<16|c[d>>>8&255]<<8|c[255&h])^r[u++],g=(c[f>>>24]<<24|c[d>>>16&255]<<16|c[h>>>8&255]<<8|c[255&l])^r[u++],v=(c[d>>>24]<<24|c[h>>>16&255]<<16|c[l>>>8&255]<<8|c[255&f])^r[u++];t[e]=_,t[e+1]=y,t[e+2]=g,t[e+3]=v},keySize:8}),P=(w.AES=p._createHelper(u),i),_2=(w=P.lib).WordArray,w=w.BlockCipher,p=P.algo,y2=[57,49,41,33,25,17,9,1,58,50,42,34,26,18,10,2,59,51,43,35,27,19,11,3,60,52,44,36,63,55,47,39,31,23,15,7,62,54,46,38,30,22,14,6,61,53,45,37,29,21,13,5,28,20,12,4],g2=[14,17,11,24,1,5,3,28,15,6,21,10,23,19,12,4,26,8,16,7,27,20,13,2,41,52,31,37,47,55,30,40,51,45,33,48,44,49,39,56,34,53,46,42,50,36,29,32],v2=[1,2,4,6,8,10,12,14,15,17,19,21,23,25,27,28],B2=[{0:8421888,268435456:32768,536870912:8421378,805306368:2,1073741824:512,1342177280:8421890,1610612736:8389122,1879048192:8388608,2147483648:514,2415919104:8389120,2684354560:33280,2952790016:8421376,3221225472:32770,3489660928:8388610,3758096384:0,4026531840:33282,134217728:0,402653184:8421890,671088640:33282,939524096:32768,1207959552:8421888,1476395008:512,1744830464:8421378,2013265920:2,2281701376:8389120,2550136832:33280,2818572288:8421376,3087007744:8389122,3355443200:8388610,3623878656:32770,3892314112:514,4160749568:8388608,1:32768,268435457:2,536870913:8421888,805306369:8388608,1073741825:8421378,1342177281:33280,1610612737:512,1879048193:8389122,2147483649:8421890,2415919105:8421376,2684354561:8388610,2952790017:33282,3221225473:514,3489660929:8389120,3758096385:32770,4026531841:0,134217729:8421890,402653185:8421376,671088641:8388608,939524097:512,1207959553:32768,1476395009:8388610,1744830465:2,2013265921:33282,2281701377:32770,2550136833:8389122,2818572289:514,3087007745:8421888,3355443201:8389120,3623878657:0,3892314113:33280,4160749569:8421378},{0:1074282512,16777216:16384,33554432:524288,50331648:1074266128,67108864:1073741840,83886080:1074282496,100663296:1073758208,117440512:16,134217728:540672,150994944:1073758224,167772160:1073741824,184549376:540688,201326592:524304,218103808:0,234881024:16400,251658240:1074266112,8388608:1073758208,25165824:540688,41943040:16,58720256:1073758224,75497472:1074282512,92274688:1073741824,109051904:524288,125829120:1074266128,142606336:524304,159383552:0,176160768:16384,192937984:1074266112,209715200:1073741840,226492416:540672,243269632:1074282496,260046848:16400,268435456:0,285212672:1074266128,301989888:1073758224,318767104:1074282496,335544320:1074266112,352321536:16,369098752:540688,385875968:16384,402653184:16400,419430400:524288,436207616:524304,452984832:1073741840,469762048:540672,486539264:1073758208,503316480:1073741824,520093696:1074282512,276824064:540688,293601280:524288,310378496:1074266112,327155712:16384,343932928:1073758208,360710144:1074282512,377487360:16,394264576:1073741824,411041792:1074282496,427819008:1073741840,444596224:1073758224,461373440:524304,478150656:0,494927872:16400,511705088:1074266128,528482304:540672},{0:260,1048576:0,2097152:67109120,3145728:65796,4194304:65540,5242880:67108868,6291456:67174660,7340032:67174400,8388608:67108864,9437184:67174656,10485760:65792,11534336:67174404,12582912:67109124,13631488:65536,14680064:4,15728640:256,524288:67174656,1572864:67174404,2621440:0,3670016:67109120,4718592:67108868,5767168:65536,6815744:65540,7864320:260,8912896:4,9961472:256,11010048:67174400,12058624:65796,13107200:65792,14155776:67109124,15204352:67174660,16252928:67108864,16777216:67174656,17825792:65540,18874368:65536,19922944:67109120,20971520:256,22020096:67174660,23068672:67108868,24117248:0,25165824:67109124,26214400:67108864,27262976:4,28311552:65792,29360128:67174400,30408704:260,31457280:65796,32505856:67174404,17301504:67108864,18350080:260,19398656:67174656,20447232:0,21495808:65540,22544384:67109120,23592960:256,24641536:67174404,25690112:65536,26738688:67174660,27787264:65796,28835840:67108868,29884416:67109124,30932992:67174400,31981568:4,33030144:65792},{0:2151682048,65536:2147487808,131072:4198464,196608:2151677952,262144:0,327680:4198400,393216:2147483712,458752:4194368,524288:2147483648,589824:4194304,655360:64,720896:2147487744,786432:2151678016,851968:4160,917504:4096,983040:2151682112,32768:2147487808,98304:64,163840:2151678016,229376:2147487744,294912:4198400,360448:2151682112,425984:0,491520:2151677952,557056:4096,622592:2151682048,688128:4194304,753664:4160,819200:2147483648,884736:4194368,950272:4198464,1015808:2147483712,1048576:4194368,1114112:4198400,1179648:2147483712,1245184:0,1310720:4160,1376256:2151678016,1441792:2151682048,1507328:2147487808,1572864:2151682112,1638400:2147483648,1703936:2151677952,1769472:4198464,1835008:2147487744,1900544:4194304,1966080:64,2031616:4096,1081344:2151677952,1146880:2151682112,1212416:0,1277952:4198400,1343488:4194368,1409024:2147483648,1474560:2147487808,1540096:64,1605632:2147483712,1671168:4096,1736704:2147487744,1802240:2151678016,1867776:4160,1933312:2151682048,1998848:4194304,2064384:4198464},{0:128,4096:17039360,8192:262144,12288:536870912,16384:537133184,20480:16777344,24576:553648256,28672:262272,32768:16777216,36864:537133056,40960:536871040,45056:553910400,49152:553910272,53248:0,57344:17039488,61440:553648128,2048:17039488,6144:553648256,10240:128,14336:17039360,18432:262144,22528:537133184,26624:553910272,30720:536870912,34816:537133056,38912:0,43008:553910400,47104:16777344,51200:536871040,55296:553648128,59392:16777216,63488:262272,65536:262144,69632:128,73728:536870912,77824:553648256,81920:16777344,86016:553910272,90112:537133184,94208:16777216,98304:553910400,102400:553648128,106496:17039360,110592:537133056,114688:262272,118784:536871040,122880:0,126976:17039488,67584:553648256,71680:16777216,75776:17039360,79872:537133184,83968:536870912,88064:17039488,92160:128,96256:553910272,100352:262272,104448:553910400,108544:0,112640:553648128,116736:16777344,120832:262144,124928:537133056,129024:536871040},{0:268435464,256:8192,512:270532608,768:270540808,1024:268443648,1280:2097152,1536:2097160,1792:268435456,2048:0,2304:268443656,2560:2105344,2816:8,3072:270532616,3328:2105352,3584:8200,3840:270540800,128:270532608,384:270540808,640:8,896:2097152,1152:2105352,1408:268435464,1664:268443648,1920:8200,2176:2097160,2432:8192,2688:268443656,2944:270532616,3200:0,3456:270540800,3712:2105344,3968:268435456,4096:268443648,4352:270532616,4608:270540808,4864:8200,5120:2097152,5376:268435456,5632:268435464,5888:2105344,6144:2105352,6400:0,6656:8,6912:270532608,7168:8192,7424:268443656,7680:270540800,7936:2097160,4224:8,4480:2105344,4736:2097152,4992:268435464,5248:268443648,5504:8200,5760:270540808,6016:270532608,6272:270540800,6528:270532616,6784:8192,7040:2105352,7296:2097160,7552:0,7808:268435456,8064:268443656},{0:1048576,16:33555457,32:1024,48:1049601,64:34604033,80:0,96:1,112:34603009,128:33555456,144:1048577,160:33554433,176:34604032,192:34603008,208:1025,224:1049600,240:33554432,8:34603009,24:0,40:33555457,56:34604032,72:1048576,88:33554433,104:33554432,120:1025,136:1049601,152:33555456,168:34603008,184:1048577,200:1024,216:34604033,232:1,248:1049600,256:33554432,272:1048576,288:33555457,304:34603009,320:1048577,336:33555456,352:34604032,368:1049601,384:1025,400:34604033,416:1049600,432:1,448:0,464:34603008,480:33554433,496:1024,264:1049600,280:33555457,296:34603009,312:1,328:33554432,344:1048576,360:1025,376:34604032,392:33554433,408:34603008,424:0,440:34604033,456:1049601,472:1024,488:33555456,504:1048577},{0:134219808,1:131072,2:134217728,3:32,4:131104,5:134350880,6:134350848,7:2048,8:134348800,9:134219776,10:133120,11:134348832,12:2080,13:0,14:134217760,15:133152,2147483648:2048,2147483649:134350880,2147483650:134219808,2147483651:134217728,2147483652:134348800,2147483653:133120,2147483654:133152,2147483655:32,2147483656:134217760,2147483657:2080,2147483658:131104,2147483659:134350848,2147483660:0,2147483661:134348832,2147483662:134219776,2147483663:131072,16:133152,17:134350848,18:32,19:2048,20:134219776,21:134217760,22:134348832,23:131072,24:0,25:131104,26:134348800,27:134219808,28:134350880,29:133120,30:2080,31:134217728,2147483664:131072,2147483665:2048,2147483666:134348832,2147483667:133152,2147483668:32,2147483669:134348800,2147483670:134217728,2147483671:134219808,2147483672:134350880,2147483673:134217760,2147483674:134219776,2147483675:0,2147483676:133120,2147483677:2080,2147483678:131104,2147483679:134350848}],w2=[4160749569,528482304,33030144,2064384,129024,8064,504,2147483679],k2=p.DES=w.extend({_doReset:function(){for(var t=this._key.words,e=[],r=0;r<56;r++){var i=y2[r]-1;e[r]=t[i>>>5]>>>31-i%32&1}for(var o=this._subKeys=[],n=0;n<16;n++){for(var s=o[n]=[],c=v2[n],r=0;r<24;r++)s[r/6|0]|=e[(g2[r]-1+c)%28]<<31-r%6,s[4+(r/6|0)]|=e[28+(g2[r+24]-1+c)%28]<<31-r%6;s[0]=s[0]<<1|s[0]>>>31;for(r=1;r<7;r++)s[r]=s[r]>>>4*(r-1)+3;s[7]=s[7]<<5|s[7]>>>27}for(var a=this._invSubKeys=[],r=0;r<16;r++)a[r]=o[15-r]},encryptBlock:function(t,e){this._doCryptBlock(t,e,this._subKeys)},decryptBlock:function(t,e){this._doCryptBlock(t,e,this._invSubKeys)},_doCryptBlock:function(t,e,r){this._lBlock=t[e],this._rBlock=t[e+1],x2.call(this,4,252645135),x2.call(this,16,65535),b2.call(this,2,858993459),b2.call(this,8,16711935),x2.call(this,1,1431655765);for(var i=0;i<16;i++){for(var o=r[i],n=this._lBlock,s=this._rBlock,c=0,a=0;a<8;a++)c|=B2[a][((s^o[a])&w2[a])>>>0];this._lBlock=s,this._rBlock=n^c}var h=this._lBlock;this._lBlock=this._rBlock,this._rBlock=h,x2.call(this,1,1431655765),b2.call(this,8,16711935),b2.call(this,2,858993459),x2.call(this,16,65535),x2.call(this,4,252645135),t[e]=this._lBlock,t[e+1]=this._rBlock},keySize:2,ivSize:2,blockSize:2});function x2(t,e){e=(this._lBlock>>>t^this._rBlock)&e;this._rBlock^=e,this._lBlock^=e<<t}function b2(t,e){e=(this._rBlock>>>t^this._lBlock)&e;this._lBlock^=e,this._rBlock^=e<<t}P.DES=w._createHelper(k2),p=p.TripleDES=w.extend({_doReset:function(){var t=this._key.words;if(2!==t.length&&4!==t.length&&t.length<6)throw new Error("Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.");var e=t.slice(0,2),r=t.length<4?t.slice(0,2):t.slice(2,4),t=t.length<6?t.slice(0,2):t.slice(4,6);this._des1=k2.createEncryptor(_2.create(e)),this._des2=k2.createEncryptor(_2.create(r)),this._des3=k2.createEncryptor(_2.create(t))},encryptBlock:function(t,e){this._des1.encryptBlock(t,e),this._des2.decryptBlock(t,e),this._des3.encryptBlock(t,e)},decryptBlock:function(t,e){this._des3.decryptBlock(t,e),this._des2.encryptBlock(t,e),this._des1.decryptBlock(t,e)},keySize:6,ivSize:2,blockSize:2}),P.TripleDES=w._createHelper(p);var u=i,P=u.lib.StreamCipher,w=u.algo,m2=w.RC4=P.extend({_doReset:function(){for(var t=this._key,e=t.words,r=t.sigBytes,i=this._S=[],o=0;o<256;o++)i[o]=o;for(var o=0,n=0;o<256;o++){var s=o%r,s=e[s>>>2]>>>24-s%4*8&255,n=(n+i[o]+s)%256,s=i[o];i[o]=i[n],i[n]=s}this._i=this._j=0},_doProcessBlock:function(t,e){t[e]^=S2.call(this)},keySize:8,ivSize:0});function S2(){for(var t=this._S,e=this._i,r=this._j,i=0,o=0;o<4;o++){var r=(r+t[e=(e+1)%256])%256,n=t[e];t[e]=t[r],t[r]=n,i|=t[(t[e]+t[r])%256]<<24-8*o}return this._i=e,this._j=r,i}function A2(){for(var t=this._X,e=this._C,r=0;r<8;r++)c[r]=e[r];e[0]=e[0]+1295307597+this._b|0,e[1]=e[1]+3545052371+(e[0]>>>0<c[0]>>>0?1:0)|0,e[2]=e[2]+886263092+(e[1]>>>0<c[1]>>>0?1:0)|0,e[3]=e[3]+1295307597+(e[2]>>>0<c[2]>>>0?1:0)|0,e[4]=e[4]+3545052371+(e[3]>>>0<c[3]>>>0?1:0)|0,e[5]=e[5]+886263092+(e[4]>>>0<c[4]>>>0?1:0)|0,e[6]=e[6]+1295307597+(e[5]>>>0<c[5]>>>0?1:0)|0,e[7]=e[7]+3545052371+(e[6]>>>0<c[6]>>>0?1:0)|0,this._b=e[7]>>>0<c[7]>>>0?1:0;for(r=0;r<8;r++){var i=t[r]+e[r],o=65535&i,n=i>>>16;a[r]=((o*o>>>17)+o*n>>>15)+n*n^((4294901760&i)*i|0)+((65535&i)*i|0)}t[0]=a[0]+(a[7]<<16|a[7]>>>16)+(a[6]<<16|a[6]>>>16)|0,t[1]=a[1]+(a[0]<<8|a[0]>>>24)+a[7]|0,t[2]=a[2]+(a[1]<<16|a[1]>>>16)+(a[0]<<16|a[0]>>>16)|0,t[3]=a[3]+(a[2]<<8|a[2]>>>24)+a[1]|0,t[4]=a[4]+(a[3]<<16|a[3]>>>16)+(a[2]<<16|a[2]>>>16)|0,t[5]=a[5]+(a[4]<<8|a[4]>>>24)+a[3]|0,t[6]=a[6]+(a[5]<<16|a[5]>>>16)+(a[4]<<16|a[4]>>>16)|0,t[7]=a[7]+(a[6]<<8|a[6]>>>24)+a[5]|0}function z2(){for(var t=this._X,e=this._C,r=0;r<8;r++)f[r]=e[r];e[0]=e[0]+1295307597+this._b|0,e[1]=e[1]+3545052371+(e[0]>>>0<f[0]>>>0?1:0)|0,e[2]=e[2]+886263092+(e[1]>>>0<f[1]>>>0?1:0)|0,e[3]=e[3]+1295307597+(e[2]>>>0<f[2]>>>0?1:0)|0,e[4]=e[4]+3545052371+(e[3]>>>0<f[3]>>>0?1:0)|0,e[5]=e[5]+886263092+(e[4]>>>0<f[4]>>>0?1:0)|0,e[6]=e[6]+1295307597+(e[5]>>>0<f[5]>>>0?1:0)|0,e[7]=e[7]+3545052371+(e[6]>>>0<f[6]>>>0?1:0)|0,this._b=e[7]>>>0<f[7]>>>0?1:0;for(r=0;r<8;r++){var i=t[r]+e[r],o=65535&i,n=i>>>16;d[r]=((o*o>>>17)+o*n>>>15)+n*n^((4294901760&i)*i|0)+((65535&i)*i|0)}t[0]=d[0]+(d[7]<<16|d[7]>>>16)+(d[6]<<16|d[6]>>>16)|0,t[1]=d[1]+(d[0]<<8|d[0]>>>24)+d[7]|0,t[2]=d[2]+(d[1]<<16|d[1]>>>16)+(d[0]<<16|d[0]>>>16)|0,t[3]=d[3]+(d[2]<<8|d[2]>>>24)+d[1]|0,t[4]=d[4]+(d[3]<<16|d[3]>>>16)+(d[2]<<16|d[2]>>>16)|0,t[5]=d[5]+(d[4]<<8|d[4]>>>24)+d[3]|0,t[6]=d[6]+(d[5]<<16|d[5]>>>16)+(d[4]<<16|d[4]>>>16)|0,t[7]=d[7]+(d[6]<<8|d[6]>>>24)+d[5]|0}u.RC4=P._createHelper(m2),w=w.RC4Drop=m2.extend({cfg:m2.cfg.extend({drop:192}),_doReset:function(){m2._doReset.call(this);for(var t=this.cfg.drop;0<t;t--)S2.call(this)}}),u.RC4Drop=P._createHelper(w),u=(p=i).lib.StreamCipher,P=p.algo,n=[],c=[],a=[],P=P.Rabbit=u.extend({_doReset:function(){for(var t=this._key.words,e=this.cfg.iv,r=0;r<4;r++)t[r]=16711935&(t[r]<<8|t[r]>>>24)|4278255360&(t[r]<<24|t[r]>>>8);for(var i=this._X=[t[0],t[3]<<16|t[2]>>>16,t[1],t[0]<<16|t[3]>>>16,t[2],t[1]<<16|t[0]>>>16,t[3],t[2]<<16|t[1]>>>16],o=this._C=[t[2]<<16|t[2]>>>16,4294901760&t[0]|65535&t[1],t[3]<<16|t[3]>>>16,4294901760&t[1]|65535&t[2],t[0]<<16|t[0]>>>16,4294901760&t[2]|65535&t[3],t[1]<<16|t[1]>>>16,4294901760&t[3]|65535&t[0]],r=this._b=0;r<4;r++)A2.call(this);for(r=0;r<8;r++)o[r]^=i[r+4&7];if(e){var e=e.words,n=e[0],e=e[1],n=16711935&(n<<8|n>>>24)|4278255360&(n<<24|n>>>8),e=16711935&(e<<8|e>>>24)|4278255360&(e<<24|e>>>8),s=n>>>16|4294901760&e,c=e<<16|65535&n;o[0]^=n,o[1]^=s,o[2]^=e,o[3]^=c,o[4]^=n,o[5]^=s,o[6]^=e,o[7]^=c;for(r=0;r<4;r++)A2.call(this)}},_doProcessBlock:function(t,e){var r=this._X;A2.call(this),n[0]=r[0]^r[5]>>>16^r[3]<<16,n[1]=r[2]^r[7]>>>16^r[5]<<16,n[2]=r[4]^r[1]>>>16^r[7]<<16,n[3]=r[6]^r[3]>>>16^r[1]<<16;for(var i=0;i<4;i++)n[i]=16711935&(n[i]<<8|n[i]>>>24)|4278255360&(n[i]<<24|n[i]>>>8),t[e+i]^=n[i]},blockSize:4,ivSize:2}),p.Rabbit=u._createHelper(P),p=(w=i).lib.StreamCipher,u=w.algo,h=[],f=[],d=[],u=u.RabbitLegacy=p.extend({_doReset:function(){for(var t=this._key.words,e=this.cfg.iv,r=this._X=[t[0],t[3]<<16|t[2]>>>16,t[1],t[0]<<16|t[3]>>>16,t[2],t[1]<<16|t[0]>>>16,t[3],t[2]<<16|t[1]>>>16],i=this._C=[t[2]<<16|t[2]>>>16,4294901760&t[0]|65535&t[1],t[3]<<16|t[3]>>>16,4294901760&t[1]|65535&t[2],t[0]<<16|t[0]>>>16,4294901760&t[2]|65535&t[3],t[1]<<16|t[1]>>>16,4294901760&t[3]|65535&t[0]],o=this._b=0;o<4;o++)z2.call(this);for(o=0;o<8;o++)i[o]^=r[o+4&7];if(e){var t=e.words,e=t[0],t=t[1],e=16711935&(e<<8|e>>>24)|4278255360&(e<<24|e>>>8),t=16711935&(t<<8|t>>>24)|4278255360&(t<<24|t>>>8),n=e>>>16|4294901760&t,s=t<<16|65535&e;i[0]^=e,i[1]^=n,i[2]^=t,i[3]^=s,i[4]^=e,i[5]^=n,i[6]^=t,i[7]^=s;for(o=0;o<4;o++)z2.call(this)}},_doProcessBlock:function(t,e){var r=this._X;z2.call(this),h[0]=r[0]^r[5]>>>16^r[3]<<16,h[1]=r[2]^r[7]>>>16^r[5]<<16,h[2]=r[4]^r[1]>>>16^r[7]<<16,h[3]=r[6]^r[3]>>>16^r[1]<<16;for(var i=0;i<4;i++)h[i]=16711935&(h[i]<<8|h[i]>>>24)|4278255360&(h[i]<<24|h[i]>>>8),t[e+i]^=h[i]},blockSize:4,ivSize:2}),w.RabbitLegacy=p._createHelper(u);{w=(P=i).lib.BlockCipher,p=P.algo;const F=16,D2=[608135816,2242054355,320440878,57701188,2752067618,698298832,137296536,3964562569,1160258022,953160567,3193202383,887688300,3232508343,3380367581,1065670069,3041331479,2450970073,2306472731],E2=[[3509652390,2564797868,805139163,3491422135,3101798381,1780907670,3128725573,4046225305,614570311,3012652279,134345442,2240740374,1667834072,1901547113,2757295779,4103290238,227898511,1921955416,1904987480,2182433518,2069144605,3260701109,2620446009,720527379,3318853667,677414384,3393288472,3101374703,2390351024,1614419982,1822297739,2954791486,3608508353,3174124327,2024746970,1432378464,3864339955,2857741204,1464375394,1676153920,1439316330,715854006,3033291828,289532110,2706671279,2087905683,3018724369,1668267050,732546397,1947742710,3462151702,2609353502,2950085171,1814351708,2050118529,680887927,999245976,1800124847,3300911131,1713906067,1641548236,4213287313,1216130144,1575780402,4018429277,3917837745,3693486850,3949271944,596196993,3549867205,258830323,2213823033,772490370,2760122372,1774776394,2652871518,566650946,4142492826,1728879713,2882767088,1783734482,3629395816,2517608232,2874225571,1861159788,326777828,3124490320,2130389656,2716951837,967770486,1724537150,2185432712,2364442137,1164943284,2105845187,998989502,3765401048,2244026483,1075463327,1455516326,1322494562,910128902,469688178,1117454909,936433444,3490320968,3675253459,1240580251,122909385,2157517691,634681816,4142456567,3825094682,3061402683,2540495037,79693498,3249098678,1084186820,1583128258,426386531,1761308591,1047286709,322548459,995290223,1845252383,2603652396,3431023940,2942221577,3202600964,3727903485,1712269319,422464435,3234572375,1170764815,3523960633,3117677531,1434042557,442511882,3600875718,1076654713,1738483198,4213154764,2393238008,3677496056,1014306527,4251020053,793779912,2902807211,842905082,4246964064,1395751752,1040244610,2656851899,3396308128,445077038,3742853595,3577915638,679411651,2892444358,2354009459,1767581616,3150600392,3791627101,3102740896,284835224,4246832056,1258075500,768725851,2589189241,3069724005,3532540348,1274779536,3789419226,2764799539,1660621633,3471099624,4011903706,913787905,3497959166,737222580,2514213453,2928710040,3937242737,1804850592,3499020752,2949064160,2386320175,2390070455,2415321851,4061277028,2290661394,2416832540,1336762016,1754252060,3520065937,3014181293,791618072,3188594551,3933548030,2332172193,3852520463,3043980520,413987798,3465142937,3030929376,4245938359,2093235073,3534596313,375366246,2157278981,2479649556,555357303,3870105701,2008414854,3344188149,4221384143,3956125452,2067696032,3594591187,2921233993,2428461,544322398,577241275,1471733935,610547355,4027169054,1432588573,1507829418,2025931657,3646575487,545086370,48609733,2200306550,1653985193,298326376,1316178497,3007786442,2064951626,458293330,2589141269,3591329599,3164325604,727753846,2179363840,146436021,1461446943,4069977195,705550613,3059967265,3887724982,4281599278,3313849956,1404054877,2845806497,146425753,1854211946],[1266315497,3048417604,3681880366,3289982499,290971e4,1235738493,2632868024,2414719590,3970600049,1771706367,1449415276,3266420449,422970021,1963543593,2690192192,3826793022,1062508698,1531092325,1804592342,2583117782,2714934279,4024971509,1294809318,4028980673,1289560198,2221992742,1669523910,35572830,157838143,1052438473,1016535060,1802137761,1753167236,1386275462,3080475397,2857371447,1040679964,2145300060,2390574316,1461121720,2956646967,4031777805,4028374788,33600511,2920084762,1018524850,629373528,3691585981,3515945977,2091462646,2486323059,586499841,988145025,935516892,3367335476,2599673255,2839830854,265290510,3972581182,2759138881,3795373465,1005194799,847297441,406762289,1314163512,1332590856,1866599683,4127851711,750260880,613907577,1450815602,3165620655,3734664991,3650291728,3012275730,3704569646,1427272223,778793252,1343938022,2676280711,2052605720,1946737175,3164576444,3914038668,3967478842,3682934266,1661551462,3294938066,4011595847,840292616,3712170807,616741398,312560963,711312465,1351876610,322626781,1910503582,271666773,2175563734,1594956187,70604529,3617834859,1007753275,1495573769,4069517037,2549218298,2663038764,504708206,2263041392,3941167025,2249088522,1514023603,1998579484,1312622330,694541497,2582060303,2151582166,1382467621,776784248,2618340202,3323268794,2497899128,2784771155,503983604,4076293799,907881277,423175695,432175456,1378068232,4145222326,3954048622,3938656102,3820766613,2793130115,2977904593,26017576,3274890735,3194772133,1700274565,1756076034,4006520079,3677328699,720338349,1533947780,354530856,688349552,3973924725,1637815568,332179504,3949051286,53804574,2852348879,3044236432,1282449977,3583942155,3416972820,4006381244,1617046695,2628476075,3002303598,1686838959,431878346,2686675385,1700445008,1080580658,1009431731,832498133,3223435511,2605976345,2271191193,2516031870,1648197032,4164389018,2548247927,300782431,375919233,238389289,3353747414,2531188641,2019080857,1475708069,455242339,2609103871,448939670,3451063019,1395535956,2413381860,1841049896,1491858159,885456874,4264095073,4001119347,1565136089,3898914787,1108368660,540939232,1173283510,2745871338,3681308437,4207628240,3343053890,4016749493,1699691293,1103962373,3625875870,2256883143,3830138730,1031889488,3479347698,1535977030,4236805024,3251091107,2132092099,1774941330,1199868427,1452454533,157007616,2904115357,342012276,595725824,1480756522,206960106,497939518,591360097,863170706,2375253569,3596610801,1814182875,2094937945,3421402208,1082520231,3463918190,2785509508,435703966,3908032597,1641649973,2842273706,3305899714,1510255612,2148256476,2655287854,3276092548,4258621189,236887753,3681803219,274041037,1734335097,3815195456,3317970021,1899903192,1026095262,4050517792,356393447,2410691914,3873677099,3682840055],[3913112168,2491498743,4132185628,2489919796,1091903735,1979897079,3170134830,3567386728,3557303409,857797738,1136121015,1342202287,507115054,2535736646,337727348,3213592640,1301675037,2528481711,1895095763,1721773893,3216771564,62756741,2142006736,835421444,2531993523,1442658625,3659876326,2882144922,676362277,1392781812,170690266,3921047035,1759253602,3611846912,1745797284,664899054,1329594018,3901205900,3045908486,2062866102,2865634940,3543621612,3464012697,1080764994,553557557,3656615353,3996768171,991055499,499776247,1265440854,648242737,3940784050,980351604,3713745714,1749149687,3396870395,4211799374,3640570775,1161844396,3125318951,1431517754,545492359,4268468663,3499529547,1437099964,2702547544,3433638243,2581715763,2787789398,1060185593,1593081372,2418618748,4260947970,69676912,2159744348,86519011,2512459080,3838209314,1220612927,3339683548,133810670,1090789135,1078426020,1569222167,845107691,3583754449,4072456591,1091646820,628848692,1613405280,3757631651,526609435,236106946,48312990,2942717905,3402727701,1797494240,859738849,992217954,4005476642,2243076622,3870952857,3732016268,765654824,3490871365,2511836413,1685915746,3888969200,1414112111,2273134842,3281911079,4080962846,172450625,2569994100,980381355,4109958455,2819808352,2716589560,2568741196,3681446669,3329971472,1835478071,660984891,3704678404,4045999559,3422617507,3040415634,1762651403,1719377915,3470491036,2693910283,3642056355,3138596744,1364962596,2073328063,1983633131,926494387,3423689081,2150032023,4096667949,1749200295,3328846651,309677260,2016342300,1779581495,3079819751,111262694,1274766160,443224088,298511866,1025883608,3806446537,1145181785,168956806,3641502830,3584813610,1689216846,3666258015,3200248200,1692713982,2646376535,4042768518,1618508792,1610833997,3523052358,4130873264,2001055236,3610705100,2202168115,4028541809,2961195399,1006657119,2006996926,3186142756,1430667929,3210227297,1314452623,4074634658,4101304120,2273951170,1399257539,3367210612,3027628629,1190975929,2062231137,2333990788,2221543033,2438960610,1181637006,548689776,2362791313,3372408396,3104550113,3145860560,296247880,1970579870,3078560182,3769228297,1714227617,3291629107,3898220290,166772364,1251581989,493813264,448347421,195405023,2709975567,677966185,3703036547,1463355134,2715995803,1338867538,1343315457,2802222074,2684532164,233230375,2599980071,2000651841,3277868038,1638401717,4028070440,3237316320,6314154,819756386,300326615,590932579,1405279636,3267499572,3150704214,2428286686,3959192993,3461946742,1862657033,1266418056,963775037,2089974820,2263052895,1917689273,448879540,3550394620,3981727096,150775221,3627908307,1303187396,508620638,2975983352,2726630617,1817252668,1876281319,1457606340,908771278,3720792119,3617206836,2455994898,1729034894,1080033504],[976866871,3556439503,2881648439,1522871579,1555064734,1336096578,3548522304,2579274686,3574697629,3205460757,3593280638,3338716283,3079412587,564236357,2993598910,1781952180,1464380207,3163844217,3332601554,1699332808,1393555694,1183702653,3581086237,1288719814,691649499,2847557200,2895455976,3193889540,2717570544,1781354906,1676643554,2592534050,3230253752,1126444790,2770207658,2633158820,2210423226,2615765581,2414155088,3127139286,673620729,2805611233,1269405062,4015350505,3341807571,4149409754,1057255273,2012875353,2162469141,2276492801,2601117357,993977747,3918593370,2654263191,753973209,36408145,2530585658,25011837,3520020182,2088578344,530523599,2918365339,1524020338,1518925132,3760827505,3759777254,1202760957,3985898139,3906192525,674977740,4174734889,2031300136,2019492241,3983892565,4153806404,3822280332,352677332,2297720250,60907813,90501309,3286998549,1016092578,2535922412,2839152426,457141659,509813237,4120667899,652014361,1966332200,2975202805,55981186,2327461051,676427537,3255491064,2882294119,3433927263,1307055953,942726286,933058658,2468411793,3933900994,4215176142,1361170020,2001714738,2830558078,3274259782,1222529897,1679025792,2729314320,3714953764,1770335741,151462246,3013232138,1682292957,1483529935,471910574,1539241949,458788160,3436315007,1807016891,3718408830,978976581,1043663428,3165965781,1927990952,4200891579,2372276910,3208408903,3533431907,1412390302,2931980059,4132332400,1947078029,3881505623,4168226417,2941484381,1077988104,1320477388,886195818,18198404,3786409e3,2509781533,112762804,3463356488,1866414978,891333506,18488651,661792760,1628790961,3885187036,3141171499,876946877,2693282273,1372485963,791857591,2686433993,3759982718,3167212022,3472953795,2716379847,445679433,3561995674,3504004811,3574258232,54117162,3331405415,2381918588,3769707343,4154350007,1140177722,4074052095,668550556,3214352940,367459370,261225585,2610173221,4209349473,3468074219,3265815641,314222801,3066103646,3808782860,282218597,3406013506,3773591054,379116347,1285071038,846784868,2669647154,3771962079,3550491691,2305946142,453669953,1268987020,3317592352,3279303384,3744833421,2610507566,3859509063,266596637,3847019092,517658769,3462560207,3443424879,370717030,4247526661,2224018117,4143653529,4112773975,2788324899,2477274417,1456262402,2901442914,1517677493,1846949527,2295493580,3734397586,2176403920,1280348187,1908823572,3871786941,846861322,1172426758,3287448474,3383383037,1655181056,3139813346,901632758,1897031941,2986607138,3066810236,3447102507,1393639104,373351379,950779232,625454576,3124240540,4148612726,2007998917,544563296,2244738638,2330496472,2058025392,1291430526,424198748,50039436,29584100,3605783033,2429876329,2791104160,1057563949,3255363231,3075367218,3463963227,1469046755,985887462]];var H2={pbox:[],sbox:[]};function C2(t,e){var r=t.sbox[0][e>>24&255]+t.sbox[1][e>>16&255];return r=(r^=t.sbox[2][e>>8&255])+t.sbox[3][255&e]}function R2(e,t,r){let i=t,o=r,n;for(let t=0;t<F;++t)i^=e.pbox[t],o=C2(e,i)^o,n=i,i=o,o=n;return n=i,i=o,o=n,o^=e.pbox[F],{left:i^=e.pbox[F+1],right:o}}p=p.Blowfish=w.extend({_doReset:function(){if(this._keyPriorReset!==this._key){var t=this._keyPriorReset=this._key,n=t.words,t=t.sigBytes/4;{var s=H2,c=n,a=t;for(let e=0;e<4;e++){s.sbox[e]=[];for(let t=0;t<256;t++)s.sbox[e][t]=E2[e][t]}let e=0;for(let t=0;t<F+2;t++)s.pbox[t]=D2[t]^c[e],++e>=a&&(e=0);let r=0,i=0,o=0;for(let t=0;t<F+2;t+=2)o=R2(s,r,i),r=o.left,i=o.right,s.pbox[t]=r,s.pbox[t+1]=i;for(let e=0;e<4;e++)for(let t=0;t<256;t+=2)o=R2(s,r,i),r=o.left,i=o.right,s.sbox[e][t]=r,s.sbox[e][t+1]=i}}},encryptBlock:function(t,e){var r=R2(H2,t[e],t[e+1]);t[e]=r.left,t[e+1]=r.right},decryptBlock:function(t,e){var r=function(e,t,r){let i=t,o=r,n;for(let t=F+1;1<t;--t)i^=e.pbox[t],o=C2(e,i)^o,n=i,i=o,o=n;return n=i,i=o,o=n,o^=e.pbox[1],{left:i^=e.pbox[0],right:o}}(H2,t[e],t[e+1]);t[e]=r.left,t[e+1]=r.right},blockSize:2,keySize:4,ivSize:2}),P.Blowfish=w._createHelper(p)}return i});
        return module.exports;
    })();
    // Production mode - load from settings (default: false)
    let DEBUG = false;
    let debugLog = () => { };

    // Initialize DEBUG flag from settings
    (async function initDebug() {
        DEBUG = await GM_getValue('debugMode', false);
        debugLog = DEBUG ? console.log.bind(console) : () => { };
        if (DEBUG) {
            console.log('🚀 AutoLogin initialized (DEBUG MODE ENABLED)');
        } else {
            console.log('🚀 AutoLogin initialized');
        }
    })();

    // Helper function to reload debugLog when DEBUG changes
    async function updateDebugMode() {
        DEBUG = await GM_getValue('debugMode', false);
        debugLog = DEBUG ? console.log.bind(console) : () => { };
    }

    // Declared before the alert override below reads it - a `let` declared later
    // would put the override in the temporal dead zone during script init.
    let networkActive = false; // True only once the current page passed the subnet/hostname gate

    // Override window.alert to handle VSol ONU captcha error popups and Baicells password errors automatically
    // Scope: only suppress alerts while AutoLogin is active on a configured network; everywhere else
    // alert() behaves exactly like the browser's.
    const originalAlert = window.alert;
    window.alert = function (message) {
        if (!networkActive || typeof message !== 'string') {
            return originalAlert.apply(this, arguments);
        }
        // Check if this is a VSol ONU captcha error
        if (message.includes('validateCode is invalid') || message.includes('The validateCode is invalid')) {
            debugLog('VSol ONU captcha error detected, continuing...');
            // Don't show the alert, just continue processing
            return;
        }

        // Check if this is a Baicells/Abit password error
        if (message.includes('Admin Password error')) {
            debugLog('Baicells/Abit password error detected, continuing to next password...');
            // Don't show the alert, just continue processing
            return;
        }

        // For other alerts, use the original alert function
        return originalAlert.apply(this, arguments);
    };

    // ========================================
    // SECURITY MODULE: Master Password + Encryption
    // ========================================

    const SESSION_KEY_NAME = 'autologin_session_key';
    const SESSION_SALT_NAME = 'autologin_session_salt';
    const MASTER_CONFIG_KEY = 'autologin_master_config';
    // Persisted during a v1 -> v2 upgrade so an interrupted migration can resume
    // with the same derived key instead of orphaning already re-encrypted records.
    const MIGRATION_KEY_NAME = 'autologin_migration_key';

    // CryptoJS-based encryption module (works on both HTTP and HTTPS)
    debugLog('🔐 Initializing CryptoJS encryption module...');

    // PBKDF2 work factors. v2 is the current format; the legacy values exist
    // only to decrypt and migrate v1 storage.
    const PBKDF2_ITERATIONS = 310000;
    const PBKDF2_LEGACY_ITERATIONS = 100000;

    const CryptoModule = {
        // Derive 512 bits: 256-bit AES key + 256-bit HMAC key (encrypt-then-MAC)
        deriveKey(password, saltBase64, iterations = PBKDF2_ITERATIONS) {
            const salt = CryptoJS.enc.Base64.parse(saltBase64);
            return CryptoJS.PBKDF2(password, salt, {
                keySize: 512 / 32,
                iterations: iterations,
                hasher: CryptoJS.algo.SHA256
            });
        },

        // Legacy v1 derivation (AES-256-CBC only, 100k iterations) - migration only
        deriveLegacyKey(password, saltBase64) {
            const salt = CryptoJS.enc.Base64.parse(saltBase64);
            return CryptoJS.PBKDF2(password, salt, {
                keySize: 256 / 32,
                iterations: PBKDF2_LEGACY_ITERATIONS,
                hasher: CryptoJS.algo.SHA256
            });
        },

        // Split 512-bit key material into independent encryption and MAC keys
        splitKeys(keyMaterial) {
            const words = keyMaterial.words;
            if (!words || words.length < 16) {
                throw new Error('Key material too short - expected 512 bits');
            }
            return {
                encKey: CryptoJS.lib.WordArray.create(words.slice(0, 8), 32),
                macKey: CryptoJS.lib.WordArray.create(words.slice(8, 16), 32)
            };
        },

        // Encrypt-then-MAC envelope (v2)
        encrypt(data, keyMaterial) {
            const { encKey, macKey } = this.splitKeys(keyMaterial);
            const iv = CryptoJS.lib.WordArray.random(16);

            const ciphertext = CryptoJS.AES.encrypt(JSON.stringify(data), encKey, {
                iv: iv,
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7
            }).ciphertext;

            const mac = CryptoJS.HmacSHA256(iv.clone().concat(ciphertext), macKey);

            return {
                v: 2,
                ct: ciphertext.toString(CryptoJS.enc.Base64),
                iv: iv.toString(CryptoJS.enc.Base64),
                mac: mac.toString(CryptoJS.enc.Base64)
            };
        },

        // Constant-time string comparison for MACs and password verifiers
        constantTimeEquals(a, b) {
            if (typeof a !== 'string' || typeof b !== 'string') return false;
            let diff = a.length ^ b.length;
            const maxLen = Math.max(a.length, b.length, 1);
            for (let i = 0; i < maxLen; i++) {
                diff |= (a.charCodeAt(i % (a.length || 1)) || 0) ^ (b.charCodeAt(i % (b.length || 1)) || 0);
            }
            return diff === 0;
        },

        // Decrypt a v2 envelope, or a legacy v1 payload during migration
        decrypt(payload, keyMaterial) {
            try {
                if (payload && payload.v === 2 && payload.ct && payload.iv && payload.mac) {
                    const { encKey, macKey } = this.splitKeys(keyMaterial);
                    const iv = CryptoJS.enc.Base64.parse(payload.iv);
                    const ciphertext = CryptoJS.enc.Base64.parse(payload.ct);

                    const expectedMac = CryptoJS.HmacSHA256(iv.clone().concat(ciphertext), macKey)
                        .toString(CryptoJS.enc.Base64);
                    if (!this.constantTimeEquals(expectedMac, payload.mac)) {
                        throw new Error('Authentication failed - wrong key or tampered data');
                    }

                    const decrypted = CryptoJS.AES.decrypt(
                        { ciphertext: ciphertext },
                        encKey,
                        { iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }
                    );
                    const decryptedStr = decrypted.toString(CryptoJS.enc.Utf8);
                    if (!decryptedStr) throw new Error('Decryption produced empty result');
                    return JSON.parse(decryptedStr);
                }

                // Legacy v1 (unauthenticated AES-256-CBC) - only for migration
                const iv = CryptoJS.enc.Base64.parse(payload.iv);
                const ciphertext = CryptoJS.enc.Base64.parse(payload.encrypted);

                const decrypted = CryptoJS.AES.decrypt(
                    { ciphertext: ciphertext },
                    keyMaterial,
                    { iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }
                );
                const decryptedStr = decrypted.toString(CryptoJS.enc.Utf8);
                if (!decryptedStr) throw new Error('Decryption produced empty result');
                return JSON.parse(decryptedStr);
            } catch (e) {
                console.error('Decryption failed:', e.message);
                throw new Error('Invalid password or corrupted data');
            }
        },

        // Master-password verifier derived from the MAC key
        createVerifier(keyMaterial) {
            const { macKey } = this.splitKeys(keyMaterial);
            return CryptoJS.HmacSHA256('autologin-verifier', macKey).toString(CryptoJS.enc.Base64);
        },

        // Legacy v1 verifier - verification/migration only
        createPasswordHash(password, salt) {
            const hash = CryptoJS.SHA256(password + salt);
            return hash.toString(CryptoJS.enc.Base64);
        },

        // Generate random salt (16 bytes = 128 bits)
        generateSalt() {
            const salt = CryptoJS.lib.WordArray.random(16);
            return salt.toString(CryptoJS.enc.Base64);
        }
    };

    debugLog('✅ CryptoJS encryption ready (AES-256-CBC + HMAC-SHA256, PBKDF2 ' + PBKDF2_ITERATIONS + ' iterations)');

    // Session management - uses GM storage for cross-origin access
    const SessionManager = {
        SESSION_ACTIVE_FLAG: 'autologin_session_active_timestamp',
        SESSION_BROWSER_FLAG: 'autologin_session_active', // SHARED with CredentialCache

        // Check if session is unlocked
        async isUnlocked() {
            const keyHex = await GM_getValue(SESSION_KEY_NAME, null);
            if (!keyHex) return false;

            // A session key from a legacy (v1) storage format cannot be used safely after
            // the upgrade: it would silently fail to decrypt v2 records. Force one
            // re-unlock, which migrates storage to v2.
            const masterConfig = await GM_getValue(MASTER_CONFIG_KEY, null);
            if (masterConfig) {
                const isV2Key = CryptoJS.enc.Hex.parse(keyHex).sigBytes >= 64;
                if (masterConfig.v !== 2 || !isV2Key) {
                    debugLog('🔐 Legacy session format detected - re-unlock required');
                    await this.clearSession();
                    return false;
                }
            }

            // Check if sessionStorage flag exists
            const browserSessionActive = sessionStorage.getItem(this.SESSION_BROWSER_FLAG);
            if (!browserSessionActive) {
                // Flag missing - could be browser restart OR just not set yet
                // Check timestamp to determine if this is a stale session
                const timestamp = await GM_getValue(this.SESSION_ACTIVE_FLAG, null);
                const autoLockEnabled = await GM_getValue('autoLockEnabled', true);

                if (timestamp) {
                    const now = Date.now();
                    const timeSinceLastActivity = now - timestamp;

                    // If auto-lock enabled and more than 5 minutes passed, it's stale
                    if (autoLockEnabled && timeSinceLastActivity > 5 * 60 * 1000) {
                        console.log('🔐 Auto-lock: Session expired (5+ minutes) - clearing credentials');
                        await this.clearSession();
                        return false;
                    }

                    // If more than 24 hours passed (even with auto-lock disabled), it's stale
                    if (timeSinceLastActivity > 24 * 60 * 60 * 1000) {
                        console.log('🔐 Session too old (24+ hours) - clearing credentials');
                        await this.clearSession();
                        return false;
                    }

                    // Session key exists and not too old - restore the flag and continue
                    debugLog('🔄 SessionStorage flag missing but session valid - restoring flag');
                    sessionStorage.setItem(this.SESSION_BROWSER_FLAG, 'true');
                } else {
                    // No timestamp at all - session is invalid
                    console.log('🔐 No session timestamp found - clearing credentials');
                    await this.clearSession();
                    return false;
                }
            }

            // Check if auto-lock is enabled for activity tracking
            const autoLockEnabled = await GM_getValue('autoLockEnabled', true);

            if (autoLockEnabled) {
                // Update activity timestamp
                await GM_setValue(this.SESSION_ACTIVE_FLAG, Date.now());
                debugLog('✅ Auto-lock enabled - activity timestamp updated');
            } else {
                debugLog('✅ Auto-lock disabled - session active for browser session');
            }

            return true;
        },

        // Get session key (CryptoJS WordArray)
        async getSessionKey() {
            const keyHex = await GM_getValue(SESSION_KEY_NAME, null);
            if (!keyHex) return null;

            try {
                return CryptoJS.enc.Hex.parse(keyHex);
            } catch (e) {
                console.error('Failed to restore session key:', e);
                return null;
            }
        },

        // Store session key (CryptoJS WordArray)
        async setSessionKey(key, salt) {
            const keyHex = key.toString(CryptoJS.enc.Hex);
            await GM_setValue(SESSION_KEY_NAME, keyHex);
            await GM_setValue(SESSION_SALT_NAME, salt);
            // Mark session as active with current timestamp (used for auto-lock if enabled)
            await GM_setValue(this.SESSION_ACTIVE_FLAG, Date.now());
            // Mark browser session as active (cleared on browser close) - SHARED with CredentialCache
            sessionStorage.setItem(this.SESSION_BROWSER_FLAG, 'true');
            debugLog('🔓 Session key set - credentials unlocked for this browser session');
        },

        // Clear session
        async clearSession() {
            try {
                await GM_deleteValue(SESSION_KEY_NAME);
                await GM_deleteValue(SESSION_SALT_NAME);
                await GM_deleteValue(this.SESSION_ACTIVE_FLAG);
                sessionStorage.removeItem(this.SESSION_BROWSER_FLAG);
                // Also clear credential cache to ensure no plaintext passwords remain accessible
                await CredentialCache.clearAll();
                console.log('🔒 Session cleared - credentials locked');
            } catch (e) {
                console.error('Error clearing session:', e);
                throw e;
            }
        }
    };


    // Global credential keys array - used throughout the script
    const CREDENTIAL_KEYS = [
        'Wave', 'UBNT_INFRA', 'UBNT_CUSTOMER',
        'MIMOSA_INFRA', 'MIMOSA_CUSTOMER',
        'CAMBIUM_INFRA', 'CAMBIUM_CUSTOMER',
        'VSOL_INFRA', 'VSOL_CUSTOMER',
        'BaiCells', 'BaiCellsCPE', 'BlinQ', 'Aviat', 'Tarana',
        'Netonix', 'ExtremeEXOS', 'Mikrotik', 'MikrotikSwOS',
        'Cisco', 'JunosJWeb', 'ArubaCX', 'LANCOM_LCOS', 'TRENDnet', 'TendaSwitch', 'DrayTekVigorOS', 'LinksysVelop', 'NetComm3G4G', 'CudyRouter', 'OpenWRT', 'OPNsense', 'pfSense', 'FortiGate', 'SophosXG', 'SonicWallSonicOS', 'CheckPointGaia', 'PeplinkFusionHub', 'ONOS', 'NextEPC', 'TPLinkOmada', 'TPLinkPharOS', 'RuckusSmartZone',
        'ProxmoxVE', 'VMwareESXi', 'OpenMediaVault', 'TrueNAS', 'SynologyDSM', 'Unraid', 'HPiLO', 'DellIDRAC', 'SuperMicroIPMI', 'SchneiderUPS', 'VSOL_WIFI_ROUTER'
    ];

    // Global device categories - defines username and default passwords for each device type
    const DEVICE_CATEGORIES = {
        Wave: { username: 'ubnt', defaultPasswords: [] },
        UBNT_INFRA: { username: 'ubnt', defaultPasswords: [] },
        UBNT_CUSTOMER: { username: 'ubnt', defaultPasswords: [] },
        MIMOSA_INFRA: { username: 'configure', defaultPasswords: [] },
        MIMOSA_CUSTOMER: { username: 'configure', defaultPasswords: [] },
        CAMBIUM_INFRA: { username: 'admin', defaultPasswords: [] },
        CAMBIUM_CUSTOMER: { username: 'admin', defaultPasswords: [] },
        VSOL_INFRA: { username: 'admin', defaultPasswords: [] },
        VSOL_CUSTOMER: { username: 'admin', defaultPasswords: [] },
        BaiCells: { username: 'admin', defaultPasswords: [] },
        BaiCellsCPE: { username: 'admin', defaultPasswords: [] },
        BlinQ: { username: 'admin', defaultPasswords: [] },
        Aviat: { username: 'admin', defaultPasswords: [] },
        Tarana: { username: 'admin', defaultPasswords: [] },
        Netonix: { username: 'admin', defaultPasswords: [] },
        ExtremeEXOS: { username: 'admin', defaultPasswords: [] },
        Mikrotik: { username: 'admin', defaultPasswords: [] },
        MikrotikSwOS: { username: 'admin', defaultPasswords: [] },
        Cisco: { username: 'admin', defaultPasswords: [] },
        JunosJWeb: { username: 'root', defaultPasswords: [] },
        ArubaCX: { username: 'admin', defaultPasswords: [] },
        LANCOM_LCOS: { username: 'root', defaultPasswords: [] },
        TRENDnet: { username: 'admin', defaultPasswords: [] },
        TendaSwitch: { username: 'admin', defaultPasswords: [] },
        DrayTekVigorOS: { username: 'admin', defaultPasswords: [] },
        LinksysVelop: { username: 'admin', defaultPasswords: [] },
        NetComm3G4G: { username: 'admin', defaultPasswords: [] },
        CudyRouter: { username: 'admin', defaultPasswords: [] },
        OpenWRT: { username: 'root', defaultPasswords: [] },
        OPNsense: { username: 'root', defaultPasswords: [] },
        pfSense: { username: 'admin', defaultPasswords: [] },
        FortiGate: { username: 'admin', defaultPasswords: [] },
        SophosXG: { username: 'admin', defaultPasswords: [] },
        SonicWallSonicOS: { username: 'admin', defaultPasswords: [] },
        CheckPointGaia: { username: 'admin', defaultPasswords: [] },
        PeplinkFusionHub: { username: 'admin', defaultPasswords: [] },
        ONOS: { username: 'onos', defaultPasswords: [] },
        NextEPC: { username: 'admin', defaultPasswords: [] },
        TPLinkOmada: { username: 'admin', defaultPasswords: [] },
        TPLinkPharOS: { username: 'admin', defaultPasswords: [] },
        RuckusSmartZone: { username: 'admin', defaultPasswords: [] },
        ProxmoxVE: { username: 'root', defaultPasswords: [] },
        VMwareESXi: { username: 'root', defaultPasswords: [] },
        OpenMediaVault: { username: 'admin', defaultPasswords: [] },
        TrueNAS: { username: 'root', defaultPasswords: [] },
        SynologyDSM: { username: 'admin', defaultPasswords: [] },
        Unraid: { username: 'root', defaultPasswords: [] },
        HPiLO: { username: 'Administrator', defaultPasswords: [] },
        DellIDRAC: { username: 'root', defaultPasswords: [] },
        SuperMicroIPMI: { username: 'ADMIN', defaultPasswords: [] },
        SchneiderUPS: { username: 'apc', defaultPasswords: [] },
        VSOL_WIFI_ROUTER: { username: 'admin', defaultPasswords: [] }
    };

    // Master password management
    const MasterPasswordManager = {
        // Check if master password is configured
        async isConfigured() {
            const config = await GM_getValue(MASTER_CONFIG_KEY, null);
            return config !== null && config.enabled === true;
        },

        // Set up master password (first time) - v2 format
        async setup(password) {
            const salt = CryptoModule.generateSalt();
            const keyMaterial = CryptoModule.deriveKey(password, salt, PBKDF2_ITERATIONS);

            await GM_setValue(MASTER_CONFIG_KEY, {
                enabled: true,
                v: 2,
                salt: salt,
                iterations: PBKDF2_ITERATIONS,
                verifier: CryptoModule.createVerifier(keyMaterial)
            });

            await SessionManager.setSessionKey(keyMaterial, salt);
            debugLog('✅ Master password configured');
        },

        // Verify master password (supports v2 and legacy v1 configs)
        async verify(password) {
            const config = await GM_getValue(MASTER_CONFIG_KEY, null);
            if (!config) return false;

            if (config.v === 2 && config.verifier) {
                const keyMaterial = CryptoModule.deriveKey(password, config.salt, config.iterations || PBKDF2_ITERATIONS);
                return CryptoModule.constantTimeEquals(CryptoModule.createVerifier(keyMaterial), config.verifier);
            }

            // Legacy v1 config
            const hash = CryptoModule.createPasswordHash(password, config.salt);
            return CryptoModule.constantTimeEquals(hash, config.hash);
        },

        // Upgrade legacy v1 storage to authenticated v2 after a successful verify.
        // Crash-safe: the new salt is persisted before any record is re-encrypted, so
        // an interrupted run resumes with the same key. A record that cannot be
        // decrypted is skipped, never fatal - one bad record must not lock the user out.
        async migrateToV2(password) {
            const config = await GM_getValue(MASTER_CONFIG_KEY, null);
            if (!config || config.v === 2) return true;

            debugLog('🔐 Upgrading credential storage to authenticated encryption...');
            const legacyKey = CryptoModule.deriveLegacyKey(password, config.salt);

            let migration = await GM_getValue(MIGRATION_KEY_NAME, null);
            if (!migration) {
                migration = { salt: CryptoModule.generateSalt(), iterations: PBKDF2_ITERATIONS };
                await GM_setValue(MIGRATION_KEY_NAME, migration);
            }
            const keyMaterial = CryptoModule.deriveKey(password, migration.salt, migration.iterations);

            let migrated = 0;
            let skipped = 0;
            for (const key of CREDENTIAL_KEYS) {
                const stored = await GM_getValue(key, null);
                if (!stored) continue;

                let data = null;
                if (SecureStorage.isEncrypted(stored)) {
                    try {
                        data = CryptoModule.decrypt(stored, legacyKey);
                    } catch (e) {
                        // Already re-encrypted by an interrupted earlier run?
                        try {
                            data = CryptoModule.decrypt(stored, keyMaterial);
                        } catch (e2) {
                            skipped++;
                            console.error(`⚠️ Could not upgrade ${key} - leaving it untouched`);
                            continue;
                        }
                    }
                } else {
                    data = stored;
                }

                await SecureStorage.set(key, data, keyMaterial);
                migrated++;
            }

            await GM_setValue(MASTER_CONFIG_KEY, {
                enabled: true,
                v: 2,
                salt: migration.salt,
                iterations: migration.iterations,
                verifier: CryptoModule.createVerifier(keyMaterial)
            });
            await GM_deleteValue(MIGRATION_KEY_NAME);
            await SessionManager.setSessionKey(keyMaterial, migration.salt);

            debugLog(`✅ Credential storage upgraded (${migrated} migrated, ${skipped} skipped)`);
            return true;
        },

        // Change master password
        async change(oldPassword, newPassword) {
            // Verify old password
            if (!(await this.verify(oldPassword))) {
                throw new Error('Current password is incorrect');
            }

            // Get session key to re-encrypt all data
            const sessionKey = await SessionManager.getSessionKey();
            if (!sessionKey) {
                throw new Error('Session not unlocked');
            }

            // Decrypt all credentials with old key
            const allData = await this.getAllCredentials(sessionKey);

            // Set new master password
            const salt = CryptoModule.generateSalt();
            const newKey = CryptoModule.deriveKey(newPassword, salt, PBKDF2_ITERATIONS);

            // Re-encrypt all credentials with new key
            for (const [key, data] of Object.entries(allData)) {
                await SecureStorage.set(key, data, newKey);
            }

            // Update master password config
            await GM_setValue(MASTER_CONFIG_KEY, {
                enabled: true,
                v: 2,
                salt: salt,
                iterations: PBKDF2_ITERATIONS,
                verifier: CryptoModule.createVerifier(newKey)
            });

            // Update session with new key
            await SessionManager.setSessionKey(newKey, salt);

            debugLog('✅ Master password changed successfully');
        },

        // Get all credential keys
        async getAllCredentials(sessionKey) {
            // Using global CREDENTIAL_KEYS array

            const allData = {};
            for (const key of CREDENTIAL_KEYS) {
                const data = await SecureStorage.get(key, sessionKey);
                if (data) allData[key] = data;
            }
            return allData;
        }
    };

    // Credential cache for session (allows HTTP pages to use credentials after HTTPS unlock)
    // Uses GM storage (shared across origins) + sessionStorage flag (clears on browser close)
    const CredentialCache = {
        SESSION_ACTIVE_KEY: 'autologin_session_active',

        getCacheKey(key) {
            return `autologin_cached_${key}`;
        },

        // Check if session is active (browser not closed)
        isSessionActive() {
            return sessionStorage.getItem(this.SESSION_ACTIVE_KEY) === 'true';
        },

        // Mark session as active
        activateSession() {
            sessionStorage.setItem(this.SESSION_ACTIVE_KEY, 'true');
        },

        async set(key, data) {
            // Never persist decrypted credentials: cache entries are encrypted with the
            // session key (GM storage is shared across HTTP/HTTPS origins).
            const sessionKey = await SessionManager.getSessionKey();
            if (!sessionKey) {
                return; // Locked - nothing is cached
            }
            const encrypted = CryptoModule.encrypt(data, sessionKey);
            await GM_setValue(this.getCacheKey(key), Object.assign({}, encrypted, { _encrypted: true }));
            // Mark session as active
            this.activateSession();
        },

        async get(key) {
            // Only return cache if session is active
            if (!this.isSessionActive()) {
                return null;
            }
            const stored = await GM_getValue(this.getCacheKey(key), null);
            if (!stored) return null;
            const sessionKey = await SessionManager.getSessionKey();
            if (!sessionKey) return null;
            try {
                return CryptoModule.decrypt(stored, sessionKey);
            } catch (e) {
                return null;
            }
        },

        async hasAny() {
            // Check if session is active
            if (!this.isSessionActive()) {
                // Session ended (browser was closed) - clear old cache
                await this.clearAll();
                return false;
            }
            // Session active - check if any credentials cached
            const keys = await GM_listValues();
            return keys.some(k => k.startsWith('autologin_cached_'));
        },

        async clear(key) {
            if (key) {
                await GM_deleteValue(this.getCacheKey(key));
            } else {
                await this.clearAll();
            }
        },

        async clearAll() {
            const keys = await GM_listValues();
            for (const key of keys) {
                if (key.startsWith('autologin_cached_')) {
                    await GM_deleteValue(key);
                }
            }
        }
    };

    // Security state tracker - tracks if user has unlocked/skipped for this session
    const SecurityState = {
        STATE_KEY: 'autologin_security_ready',

        // Mark that security is ready (user unlocked or skipped)
        markReady() {
            sessionStorage.setItem(this.STATE_KEY, 'true');
        },

        // Check if security is ready (credentials accessible)
        isReady() {
            return sessionStorage.getItem(this.STATE_KEY) === 'true';
        },

        // Check if we're in encrypted mode
        async isEncrypted() {
            return await MasterPasswordManager.isConfigured();
        }
    };

    // Notification throttle - prevents spam when multiple tabs load simultaneously
    const NotificationThrottle = {
        shown: new Map(),

        // Check if we can show this notification (true = allowed, false = throttled)
        canShow(notificationKey, throttleMs = 30000) {
            const lastShown = this.shown.get(notificationKey);
            const now = Date.now();

            if (!lastShown || (now - lastShown) > throttleMs) {
                this.shown.set(notificationKey, now);
                return true;
            }

            return false;
        }
    };

    // Proactively cache all credentials after unlock
    async function cacheAllCredentials(sessionKey) {
        // Using global CREDENTIAL_KEYS array

        let cachedCount = 0;
        for (const key of CREDENTIAL_KEYS) {
            const stored = await GM_getValue(key, null);
            if (stored && SecureStorage.isEncrypted(stored)) {
                try {
                    const decrypted = CryptoModule.decrypt(stored, sessionKey);
                    await CredentialCache.set(key, decrypted);
                    cachedCount++;
                } catch (e) {
                    console.error(`Failed to cache ${key}:`, e.message);
                }
            } else if (stored) {
                // Plaintext credential - cache it too
                await CredentialCache.set(key, stored);
                cachedCount++;
            }
        }
        debugLog(`✅ Cached ${cachedCount} credential sets for session`);
    }

    // Secure storage wrapper
    const SecureStorage = {
        // Check if data is encrypted (v2 envelope or legacy v1 payload)
        isEncrypted(data) {
            return data && data._encrypted === true;
        },

        // Get and decrypt value
        async get(key, sessionKey = null) {
            const stored = await GM_getValue(key, null);

            // If no stored data, return null
            if (!stored) return null;

            // If data is not encrypted (plaintext), return as-is and cache it
            if (!this.isEncrypted(stored)) {
                await CredentialCache.set(key, stored);
                return stored;
            }

            // Data is encrypted - need to decrypt
            if (!sessionKey) {
                sessionKey = await SessionManager.getSessionKey();
            }

            if (!sessionKey) {
                // Try cache as fallback
                const cached = await CredentialCache.get(key);
                if (cached) {
                    debugLog(`✅ Using cached credentials for ${key} (no session key)`);
                    return cached;
                }
                console.error('❌ No session key available for decryption');
                return null;
            }

            // Decrypt and cache
            try {
                const decrypted = CryptoModule.decrypt(stored, sessionKey);
                await CredentialCache.set(key, decrypted);
                return decrypted;
            } catch (e) {
                console.error(`❌ Failed to decrypt ${key}:`, e.message);
                // Try cache as last resort
                const cached = await CredentialCache.get(key);
                if (cached) {
                    debugLog(`✅ Using cached credentials for ${key} (decryption failed)`);
                    return cached;
                }
                return null;
            }
        },

        // Encrypt and store value
        async set(key, value, sessionKey = null) {
            debugLog('💾 SecureStorage.set() called for ' + key);

            if (!sessionKey) {
                sessionKey = await SessionManager.getSessionKey();
            }

            const config = await GM_getValue(MASTER_CONFIG_KEY, null);
            if (!config) {
                // Master password not enabled by the user - plaintext storage is the documented mode
                await GM_setValue(key, value);
                return true;
            }

            if (!sessionKey) {
                // Never silently persist credentials in plaintext once encryption is enabled
                throw new Error('Credential storage is locked - unlock AutoLogin before saving');
            }

            const encrypted = CryptoModule.encrypt(value, sessionKey);

            // The master config owns the salt and work factor; the envelope only
            // needs the ciphertext and MAC. Readers derive the key from the config.
            await GM_setValue(key, Object.assign({}, encrypted, {
                _encrypted: true
            }));

            return true;
        }
    };

    // ========================================
    // CREDENTIAL SHARING: encrypted import / export
    // ========================================
    const ShareFormat = {
        FORMAT: 'autologin-export',
        PAYLOAD_FORMAT: 'autologin-export-payload',
        VERSION: 1,
        KDF_NAME: 'PBKDF2-HMAC-SHA256',
        MIN_ITERATIONS: 100000,
        MAX_ITERATIONS: 1000000,
        MAX_FILE_CHARS: 5 * 1024 * 1024,
        MAX_TEXT_LENGTH: 4096,
        MAX_PASSWORDS: 200,
        MAX_PAIRS: 500,
        PASSPHRASE_ALPHABET: '23456789ABCDEFGHJKLMNPQRSTUVWXYZ',
        PASSPHRASE_LENGTH: 25
    };

    // Strip display separators and normalize case so a passphrase pasted from
    // chat still works if the sender's client changed its formatting.
    function normalizeSharePassphrase(passphrase) {
        return String(passphrase || '').replace(/[\s-]/g, '').toUpperCase();
    }

    // 25 characters from a 32-character alphabet = 125 bits of entropy.
    function generateSharePassphrase() {
        const alphabet = ShareFormat.PASSPHRASE_ALPHABET;
        const words = CryptoJS.lib.WordArray.random(ShareFormat.PASSPHRASE_LENGTH).words;
        let raw = '';
        for (let i = 0; i < ShareFormat.PASSPHRASE_LENGTH; i++) {
            const byte = (words[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
            raw += alphabet[byte % alphabet.length];
        }
        return raw.match(/.{1,5}/g).join('-');
    }

    // Encrypt a device map for sharing. The outer file keeps only what the
    // recipient needs to derive the key; everything else stays inside the MAC.
    function buildShareFile(devices, passphrase, scriptVersion) {
        const salt = CryptoModule.generateSalt();
        const iterations = PBKDF2_ITERATIONS;
        const keyMaterial = CryptoModule.deriveKey(normalizeSharePassphrase(passphrase), salt, iterations);
        const payload = {
            format: ShareFormat.PAYLOAD_FORMAT,
            version: ShareFormat.VERSION,
            exportedAt: new Date().toISOString(),
            scriptVersion: scriptVersion || 'unknown',
            devices: devices
        };
        return {
            format: ShareFormat.FORMAT,
            version: ShareFormat.VERSION,
            kdf: { name: ShareFormat.KDF_NAME, iterations: iterations, salt: salt },
            payload: CryptoModule.encrypt(payload, keyMaterial)
        };
    }

    // Parse and sanity-check the outer (unencrypted) file structure.
    function parseShareFile(text) {
        if (typeof text !== 'string' || !text) {
            throw new Error('The selected file is empty.');
        }
        if (text.length > ShareFormat.MAX_FILE_CHARS) {
            throw new Error('This file is too large to be an AutoLogin export.');
        }
        let file;
        try {
            file = JSON.parse(text);
        } catch (e) {
            throw new Error('This is not a valid AutoLogin export file.');
        }
        if (!file || typeof file !== 'object' || file.format !== ShareFormat.FORMAT) {
            throw new Error('This is not an AutoLogin export file.');
        }
        if (!Number.isInteger(file.version) || file.version < 1) {
            throw new Error('This export file has an invalid version.');
        }
        if (file.version > ShareFormat.VERSION) {
            throw new Error('This export was made by a newer AutoLogin version. Update the script and try again.');
        }
        const kdf = file.kdf;
        if (!kdf || kdf.name !== ShareFormat.KDF_NAME || typeof kdf.salt !== 'string' || !kdf.salt ||
            kdf.salt.length > 128 ||
            !Number.isInteger(kdf.iterations) || kdf.iterations < ShareFormat.MIN_ITERATIONS ||
            kdf.iterations > ShareFormat.MAX_ITERATIONS) {
            throw new Error('This export file uses unsupported encryption settings.');
        }
        const payload = file.payload;
        if (!payload || payload.v !== 2 || typeof payload.ct !== 'string' ||
            typeof payload.iv !== 'string' || typeof payload.mac !== 'string') {
            throw new Error('This export file is missing its encrypted data.');
        }
        return file;
    }

    // Decrypt and validate an export file. Wrong passphrase and corruption
    // intentionally produce the same message so nothing acts as an oracle.
    function decryptShareFile(file, passphrase) {
        const normalized = normalizeSharePassphrase(passphrase);
        if (!normalized) {
            throw new Error('Enter the one-time passphrase.');
        }
        const keyMaterial = CryptoModule.deriveKey(normalized, file.kdf.salt, file.kdf.iterations);
        let payload;
        try {
            payload = CryptoModule.decrypt(file.payload, keyMaterial);
        } catch (e) {
            throw new Error('Wrong passphrase or corrupted file.');
        }
        return validateSharePayload(payload);
    }

    // Strictly re-shape decrypted data: only known device keys, only strings,
    // with caps on every array and length so a malicious file cannot bloat or
    // pollute storage. Unknown fields are dropped, never copied.
    function validateSharePayload(payload) {
        if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
            throw new Error('The decrypted export data is not valid.');
        }
        if (payload.format !== ShareFormat.PAYLOAD_FORMAT || payload.version !== ShareFormat.VERSION) {
            throw new Error('Unsupported export data version.');
        }
        if (!payload.devices || typeof payload.devices !== 'object' || Array.isArray(payload.devices)) {
            throw new Error('The export contains no device credentials.');
        }

        const maxText = ShareFormat.MAX_TEXT_LENGTH;
        const devices = {};

        for (const key of CREDENTIAL_KEYS) {
            const entry = payload.devices[key];
            if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;

            const username = typeof entry.username === 'string' && entry.username.length <= maxText ? entry.username : '';
            const passwords = Array.isArray(entry.passwords)
                ? entry.passwords.filter(p => typeof p === 'string' && p.length > 0 && p.length <= maxText).slice(0, ShareFormat.MAX_PASSWORDS)
                : [];
            const pairs = Array.isArray(entry.pairs)
                ? entry.pairs
                    .filter(p => p && typeof p.username === 'string' && typeof p.password === 'string' &&
                        p.username.length <= maxText && p.password.length <= maxText)
                    .map(p => ({ username: p.username, password: p.password }))
                    .slice(0, ShareFormat.MAX_PAIRS)
                : [];

            let smartwifi = null;
            if (key === 'LinksysVelop' && entry.smartwifi && typeof entry.smartwifi === 'object') {
                const email = typeof entry.smartwifi.email === 'string' && entry.smartwifi.email.length <= maxText ? entry.smartwifi.email : '';
                const password = typeof entry.smartwifi.password === 'string' && entry.smartwifi.password.length <= maxText ? entry.smartwifi.password : '';
                if (email || password) smartwifi = { email: email, password: password };
            }

            if (username || passwords.length || pairs.length || smartwifi) {
                devices[key] = { username: username, passwords: passwords, pairs: pairs };
                if (smartwifi) devices[key].smartwifi = smartwifi;
            }
        }

        if (!Object.keys(devices).length) {
            throw new Error('The export contains no usable device credentials.');
        }

        return {
            format: payload.format,
            version: payload.version,
            exportedAt: typeof payload.exportedAt === 'string' ? payload.exportedAt.slice(0, 64) : '',
            scriptVersion: typeof payload.scriptVersion === 'string' ? payload.scriptVersion.slice(0, 32) : '',
            devices: devices
        };
    }

    // Union an imported device record into the local one. Local values win on
    // conflict; nothing is ever removed.
    function mergeCredentialSet(existing, incoming) {
        const base = existing && typeof existing === 'object' ? existing : {};
        const data = {
            username: typeof base.username === 'string' && base.username ? base.username : (incoming.username || ''),
            passwords: Array.isArray(base.passwords) ? base.passwords.slice() : [],
            pairs: Array.isArray(base.pairs)
                ? base.pairs.map(p => ({ username: p.username, password: p.password }))
                : []
        };
        if (base.smartwifi) {
            data.smartwifi = { email: base.smartwifi.email || '', password: base.smartwifi.password || '' };
        }

        let addedPasswords = 0;
        for (const password of incoming.passwords || []) {
            if (!data.passwords.includes(password)) {
                data.passwords.push(password);
                addedPasswords++;
            }
        }

        let addedPairs = 0;
        const seen = new Set(data.pairs.map(p => p.username + '\u0000' + p.password));
        for (const pair of incoming.pairs || []) {
            const id = pair.username + '\u0000' + pair.password;
            if (!seen.has(id)) {
                seen.add(id);
                data.pairs.push({ username: pair.username, password: pair.password });
                addedPairs++;
            }
        }

        let smartwifiConflict = false;
        let smartwifiAdded = false;
        if (incoming.smartwifi) {
            const current = data.smartwifi;
            if (!current || (!current.email && !current.password)) {
                data.smartwifi = { email: incoming.smartwifi.email || '', password: incoming.smartwifi.password || '' };
                smartwifiAdded = true;
            } else if (current.email !== incoming.smartwifi.email || current.password !== incoming.smartwifi.password) {
                smartwifiConflict = true;
            }
        }

        const usernameFilled = !base.username && !!data.username;
        return {
            data: data,
            addedPasswords: addedPasswords,
            addedPairs: addedPairs,
            smartwifiConflict: smartwifiConflict,
            changed: addedPasswords > 0 || addedPairs > 0 || usernameFilled || smartwifiAdded
        };
    }

    // Read every stored device credential (decrypted) for the export picker.
    async function collectShareableCredentials() {
        const entries = [];
        for (const key of CREDENTIAL_KEYS) {
            const data = await SecureStorage.get(key);
            if (!data) continue;

            const passwords = Array.isArray(data.passwords)
                ? data.passwords.filter(p => typeof p === 'string' && p)
                : [];
            const pairs = Array.isArray(data.pairs)
                ? data.pairs.filter(p => p && typeof p.username === 'string' && typeof p.password === 'string')
                    .map(p => ({ username: p.username, password: p.password }))
                : [];

            let smartwifi = null;
            if (key === 'LinksysVelop') {
                const stored = await GM_getValue('LinksysVelop_smartwifi', null);
                if (stored && (stored.email || stored.password)) {
                    smartwifi = { email: stored.email || '', password: stored.password || '' };
                }
            }

            if (!passwords.length && !pairs.length && !smartwifi) continue;
            entries.push({
                key: key,
                username: typeof data.username === 'string' ? data.username : '',
                passwords: passwords,
                pairs: pairs,
                smartwifi: smartwifi
            });
        }
        return entries;
    }

    // Write imported device records. Merge mode never deletes; replace mode
    // overwrites only the device types present in the file.
    async function applySharedCredentials(devices, replaceExisting) {
        const summary = { added: 0, updated: 0, unchanged: 0, conflicts: 0 };
        for (const key of Object.keys(devices)) {
            if (!CREDENTIAL_KEYS.includes(key)) continue;
            const incoming = devices[key];
            const existing = await SecureStorage.get(key);

            if (replaceExisting) {
                await SecureStorage.set(key, {
                    username: incoming.username || '',
                    passwords: incoming.passwords.slice(),
                    pairs: incoming.pairs.slice()
                });
                if (key === 'LinksysVelop' && incoming.smartwifi) {
                    await GM_setValue('LinksysVelop_smartwifi', incoming.smartwifi);
                }
                if (existing) summary.updated++; else summary.added++;
                continue;
            }

            const merged = mergeCredentialSet(existing, incoming);
            if (merged.changed) {
                await SecureStorage.set(key, {
                    username: merged.data.username,
                    passwords: merged.data.passwords,
                    pairs: merged.data.pairs
                });
            }
            if (merged.smartwifiConflict) {
                summary.conflicts++;
            } else if (key === 'LinksysVelop' && merged.data.smartwifi) {
                const stored = await GM_getValue('LinksysVelop_smartwifi', null);
                if (!stored || (!stored.email && !stored.password)) {
                    await GM_setValue('LinksysVelop_smartwifi', merged.data.smartwifi);
                }
            }
            if (!existing) summary.added++;
            else if (merged.changed) summary.updated++;
            else summary.unchanged++;
        }
        return summary;
    }

    // Migration helper
    const MigrationManager = {
        // Migrate all plaintext credentials to encrypted format
        async migrateToEncrypted(masterPassword) {
            debugLog('🔐 Starting credential migration to encrypted storage...');

            // Use global CREDENTIAL_KEYS array for migration
            const credentialKeys = CREDENTIAL_KEYS;

            // Set up master password (v2 config + session key)
            await MasterPasswordManager.setup(masterPassword);

            // Derive key
            const config = await GM_getValue(MASTER_CONFIG_KEY);
            const key = CryptoModule.deriveKey(masterPassword, config.salt, config.iterations || PBKDF2_ITERATIONS);

            // Store in session
            await SessionManager.setSessionKey(key, config.salt);

            let migratedCount = 0;

            for (const credKey of credentialKeys) {
                const data = await GM_getValue(credKey, null);

                // Skip if already encrypted or doesn't exist
                if (!data || SecureStorage.isEncrypted(data)) continue;

                // Encrypt and store
                await SecureStorage.set(credKey, data, key);
                migratedCount++;
            }

            debugLog(`✅ Migrated ${migratedCount} credential sets to encrypted storage`);
        },

        // Check if migration is needed
        async needsMigration() {
            // If master password not configured, check if any plaintext credentials exist
            const isConfigured = await MasterPasswordManager.isConfigured();
            if (isConfigured) return false;

            // Use global CREDENTIAL_KEYS array for migration check
            // (Note: actual check below already uses CREDENTIAL_KEYS)

            // Check if any plaintext credentials exist
            for (const key of CREDENTIAL_KEYS) {
                const data = await GM_getValue(key, null);
                if (data && !SecureStorage.isEncrypted(data)) {
                    // Found plaintext data
                    return true;
                }
            }

            return false;
        }
    };

    // Password prompt UI (works on any page)
    async function showPasswordPrompt(isFirstTime = false) {
        return new Promise((resolve, reject) => {
            // Create overlay
            const overlay = document.createElement('div');
            overlay.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.85); z-index: 999999; display: flex; align-items: center; justify-content: center; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, \'Helvetica Neue\', Arial, sans-serif;';

            // Create modal
            const modal = document.createElement('div');
            modal.style.cssText = 'background: #1e1e1e; color: #ffffff; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5); max-width: 400px; width: 90%; box-sizing: border-box;';

            // Add script name header
            const scriptName = document.createElement('div');
            scriptName.textContent = 'AutoLogin MultiDevice';
            scriptName.style.cssText = 'font-size: 0.85rem; color: #888; text-align: center; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 1px;';

            const title = document.createElement('h2');
            title.textContent = isFirstTime ? '🔐 Set Master Password' : '🔓 Unlock AutoLogin';
            title.style.cssText = 'margin: 0 0 1rem 0; font-size: 1.5rem; text-align: center;';

            const description = document.createElement('p');
            description.textContent = isFirstTime
                ? 'Create a master password to encrypt and protect your stored credentials. You\'ll need this password each browser session.'
                : 'Enter your master password to unlock credential storage for this session.';
            description.style.cssText = 'margin: 0 0 1.5rem 0; font-size: 0.9rem; color: #cccccc; line-height: 1.5;';

            const input = document.createElement('input');
            input.type = 'password';
            input.placeholder = isFirstTime ? 'Create master password' : 'Enter master password';
            input.style.cssText = 'width: 100%; padding: 0.75rem; border: 2px solid #444; border-radius: 4px; font-size: 1rem; background: #2a2a2a; color: #ffffff; box-sizing: border-box; margin-bottom: 1rem;';

            const confirmInput = isFirstTime ? document.createElement('input') : null;
            if (isFirstTime) {
                confirmInput.type = 'password';
                confirmInput.placeholder = 'Confirm master password';
                confirmInput.style.cssText = input.style.cssText;
            }

            // Create button container
            const buttonContainer = document.createElement('div');
            buttonContainer.style.cssText = 'display: flex; gap: 0.5rem; margin-top: 0.5rem;';

            const button = document.createElement('button');
            button.textContent = isFirstTime ? 'Set Password' : 'Unlock';
            button.style.cssText = 'flex: 1; padding: 0.75rem; border: none; border-radius: 4px; font-size: 1rem; font-weight: bold; background: #007bff; color: #ffffff; cursor: pointer; transition: background 0.2s;';
            button.onmouseover = () => button.style.background = '#0056b3';
            button.onmouseout = () => button.style.background = '#007bff';

            // Add skip/cancel button
            const skipButton = document.createElement('button');
            skipButton.textContent = 'Skip';
            skipButton.style.cssText = 'flex: 0 0 auto; padding: 0.75rem 1.5rem; border: 2px solid #666; border-radius: 4px; font-size: 1rem; font-weight: bold; background: transparent; color: #cccccc; cursor: pointer; transition: all 0.2s;';
            skipButton.onmouseover = () => {
                skipButton.style.background = '#333';
                skipButton.style.borderColor = '#888';
            };
            skipButton.onmouseout = () => {
                skipButton.style.background = 'transparent';
                skipButton.style.borderColor = '#666';
            };

            skipButton.onclick = () => {
                debugLog('⏭️ User skipped password prompt - AutoLogin disabled for this session');
                document.body.removeChild(overlay);
                scriptActive = false; // Disable autologin for this session
                resolve(false);
            };

            buttonContainer.appendChild(button);
            buttonContainer.appendChild(skipButton);

            const errorMsg = document.createElement('div');
            errorMsg.style.cssText = 'color: #ff4444; font-size: 0.9rem; margin-top: 1rem; text-align: center; min-height: 1.5rem;';

            const infoMsg = document.createElement('div');
            infoMsg.style.cssText = 'color: #888; font-size: 0.8rem; margin-top: 1rem; text-align: center;';
            infoMsg.textContent = isFirstTime
                ? '⚠️ Make sure to remember this password - it cannot be recovered!'
                : 'Session will remain unlocked until browser is closed.';

            async function handleSubmit() {
                const password = input.value.trim();

                if (!password) {
                    errorMsg.textContent = 'Password cannot be empty';
                    return;
                }

                if (isFirstTime) {
                    const confirm = confirmInput.value.trim();
                    if (password !== confirm) {
                        errorMsg.textContent = 'Passwords do not match';
                        return;
                    }

                    if (password.length < 8) {
                        errorMsg.textContent = 'Password must be at least 8 characters';
                        return;
                    }

                    button.disabled = true;
                    button.textContent = 'Encrypting credentials...';
                    button.style.background = '#666';

                    try {
                        await MigrationManager.migrateToEncrypted(password);

                        // Cache all credentials after migration
                        const sessionKey = await SessionManager.getSessionKey();
                        if (sessionKey) {
                            debugLog('🔓 Migration complete! Caching credentials...');
                            await cacheAllCredentials(sessionKey);
                        }

                        // Verify session is fully accessible
                        debugLog('🔄 Verifying session is fully initialized...');
                        let retries = 0;
                        const maxRetries = 30; // Wait up to 3 seconds
                        let fullyReady = false;

                        while (retries < maxRetries) {
                            const retrievedKey = await SessionManager.getSessionKey();
                            const cacheActive = await CredentialCache.hasAny();

                            if (retrievedKey && cacheActive) {
                                debugLog('✅ Session fully verified - password set successfully');
                                fullyReady = true;
                                break;
                            }

                            if (retries % 5 === 0 && retries > 0) {
                                debugLog('⏳ Still waiting for session to sync... (' + (retries * 100) + 'ms)');
                            }
                            await new Promise(resolve => setTimeout(resolve, 100));
                            retries++;
                        }

                        if (!fullyReady) {
                            errorMsg.textContent = '⚠️ Session sync timeout - please try again';
                            errorMsg.style.color = '#ff9800';
                            button.disabled = false;
                            button.textContent = 'Set Password';
                            button.style.background = '#007bff';
                            return;
                        }

                        // Session is fully ready - close prompt and continue
                        debugLog('✅ Master password set - continuing with autologin');
                        document.body.removeChild(overlay);
                        resolve(true);
                    } catch (e) {
                        errorMsg.textContent = 'Failed to set password: ' + e.message;
                        button.disabled = false;
                        button.textContent = 'Set Password';
                        button.style.background = '#007bff';
                    }
                } else {
                    // Normal unlock mode
                    button.disabled = true;
                    button.textContent = 'Verifying...';
                    button.style.background = '#666';

                    const isValid = await MasterPasswordManager.verify(password);

                    if (isValid) {
                        try {
                            let config = await GM_getValue(MASTER_CONFIG_KEY);
                            if (config.v !== 2) {
                                // Upgrade legacy unauthenticated storage after a successful verify
                                await MasterPasswordManager.migrateToV2(password);
                                config = await GM_getValue(MASTER_CONFIG_KEY);
                            }
                            const key = CryptoModule.deriveKey(password, config.salt, config.iterations || PBKDF2_ITERATIONS);
                            await SessionManager.setSessionKey(key, config.salt);

                            // Proactively cache all credentials
                            debugLog('🔓 Unlocked! Caching all credentials...');
                            await cacheAllCredentials(key);

                            // Verify session key and cache are fully accessible
                            // This ensures GM storage has synced properly before continuing
                            debugLog('🔄 Verifying session is fully initialized...');
                            let retries = 0;
                            const maxRetries = 30; // Wait up to 3 seconds
                            let fullyReady = false;

                            while (retries < maxRetries) {
                                const retrievedKey = await SessionManager.getSessionKey();
                                const cacheActive = await CredentialCache.hasAny();

                                if (retrievedKey && cacheActive) {
                                    debugLog('✅ Session fully verified - key and cache ready');
                                    fullyReady = true;
                                    break;
                                }

                                if (retries % 5 === 0 && retries > 0) {
                                    debugLog('⏳ Still waiting for session to sync... (' + (retries * 100) + 'ms)');
                                }
                                await new Promise(resolve => setTimeout(resolve, 100));
                                retries++;
                            }

                            if (!fullyReady) {
                                errorMsg.textContent = '⚠️ Session sync timeout - please try again';
                                errorMsg.style.color = '#ff9800';
                                button.disabled = false;
                                button.textContent = 'Unlock';
                                button.style.background = '#007bff';
                                return;
                            }

                            // Session is fully ready - close prompt and continue
                            debugLog('✅ Credentials unlocked - continuing with autologin');
                            document.body.removeChild(overlay);
                            resolve(true);
                        } catch (e) {
                            console.error('Unlock failed:', e.message);
                            errorMsg.textContent = '⚠️ Unlock failed: ' + e.message + ' - try again';
                            errorMsg.style.color = '#ff9800';
                            button.disabled = false;
                            button.textContent = 'Unlock';
                            button.style.background = '#007bff';
                        }
                    } else {
                        errorMsg.textContent = '❌ Incorrect password';
                        button.disabled = false;
                        button.textContent = 'Unlock';
                        button.style.background = '#007bff';
                        input.value = '';
                        input.focus();
                    }
                }
            }

            button.onclick = handleSubmit;
            input.onkeypress = (e) => {
                if (e.key === 'Enter') {
                    if (isFirstTime && confirmInput) {
                        confirmInput.focus();
                    } else {
                        handleSubmit();
                    }
                }
            };

            if (confirmInput) {
                confirmInput.onkeypress = (e) => {
                    if (e.key === 'Enter') handleSubmit();
                };
            }

            modal.appendChild(scriptName);
            modal.appendChild(title);
            modal.appendChild(description);
            modal.appendChild(input);
            if (confirmInput) modal.appendChild(confirmInput);
            modal.appendChild(buttonContainer);
            modal.appendChild(errorMsg);
            modal.appendChild(infoMsg);
            overlay.appendChild(modal);

            // Wait for DOM to be ready
            if (document.body) {
                document.body.appendChild(overlay);
                input.focus();
            } else {
                document.addEventListener('DOMContentLoaded', () => {
                    document.body.appendChild(overlay);
                    input.focus();
                });
            }
        });
    }

    // Initialize security on page load
    let securityInitialized = false;
    async function initializeSecurity() {
        if (securityInitialized) return true;

        debugLog('🔐 Initializing security...');

        // Check if session is already unlocked
        const sessionUnlocked = await SessionManager.isUnlocked();
        const hasCachedCredentials = await CredentialCache.hasAny();

        if (sessionUnlocked) {
            // Session is unlocked, but verify cache is populated
            if (!hasCachedCredentials) {
                debugLog('🔄 Session unlocked but cache empty - populating cache...');
                const sessionKey = await SessionManager.getSessionKey();
                if (sessionKey) {
                    await cacheAllCredentials(sessionKey);
                    debugLog('✅ Cache populated - ready to use credentials');
                } else {
                    console.error('❌ Session unlocked but no session key found - this should not happen');
                }
            } else {
                debugLog('✅ Session already unlocked - using cached credentials');
            }
            securityInitialized = true;
            SecurityState.markReady();
            return true;
        } else if (hasCachedCredentials) {
            // Cache exists but session is not unlocked (shouldn't happen, but handle it)
            debugLog('⚠️ Cache exists but session not unlocked - clearing stale cache');
            await CredentialCache.clearAll();
        }

        // Check if master password configured
        const isConfigured = await MasterPasswordManager.isConfigured();

        if (!isConfigured) {
            // Check if migration is needed
            const needsMigration = await MigrationManager.needsMigration();

            if (needsMigration) {
                // Show first-time setup (with cross-tab coordination)
                const unlocked = await showPasswordPromptWithCoordination(true);
                securityInitialized = true;
                if (unlocked) {
                    SecurityState.markReady();
                }
                return true;
            } else {
                // No credentials to migrate, no master password needed yet
                securityInitialized = true;
                SecurityState.markReady();
                return true;
            }
        } else {
            // Master password configured, prompt to unlock (with cross-tab coordination)
            const unlocked = await showPasswordPromptWithCoordination(false);
            securityInitialized = true;
            if (unlocked) {
                SecurityState.markReady();
            }
            return true;
        }
    }

    // Wrapper for showPasswordPrompt with cross-tab coordination
    async function showPasswordPromptWithCoordination(isFirstTime) {
        const PROMPT_LOCK_KEY = 'autologin_prompt_in_progress';
        const POLL_INTERVAL = 500; // Check every 500ms
        const MAX_WAIT_TIME = 15000; // Wait up to 15 seconds (reduced from 2 minutes)

        // Check if another tab is already showing the prompt
        const promptInProgress = await GM_getValue(PROMPT_LOCK_KEY, null);
        const now = Date.now();

        if (promptInProgress) {
            // Another tab is showing the prompt
            const timeSincePromptStarted = now - promptInProgress;

            // Only wait if the prompt was started recently (within 15 seconds)
            // After 15 seconds, assume the user wants to enter password on THIS tab instead
            if (timeSincePromptStarted < MAX_WAIT_TIME) {
                debugLog('⏳ Another tab showing prompt - waiting ' + Math.round((MAX_WAIT_TIME - timeSincePromptStarted) / 1000) + 's...');
                const unlocked = await waitForSessionKey(MAX_WAIT_TIME - timeSincePromptStarted, POLL_INTERVAL);

                // If we got unlocked, great! If not, show prompt on THIS tab
                if (unlocked) {
                    return true;
                } else {
                    debugLog('⌛ Wait timeout - showing prompt on this tab');
                    // Clear the stale lock and proceed to show prompt
                    await GM_deleteValue(PROMPT_LOCK_KEY);
                }
            } else {
                // Stale lock (user closed that tab or it took too long) - clear it and take over
                debugLog('🔓 Clearing stale prompt lock from another tab');
                await GM_deleteValue(PROMPT_LOCK_KEY);
            }
        }

        // We're the first tab OR we're taking over - set the lock and show the prompt
        await GM_setValue(PROMPT_LOCK_KEY, now);

        try {
            const result = await showPasswordPrompt(isFirstTime);
            // Clear the lock when done
            await GM_deleteValue(PROMPT_LOCK_KEY);
            return result;
        } catch (e) {
            // Clear the lock on error too
            await GM_deleteValue(PROMPT_LOCK_KEY);
            throw e;
        }
    }

    // Wait for session key to become available (used by tabs that aren't showing the prompt)
    async function waitForSessionKey(maxWaitTime, pollInterval) {
        const startTime = Date.now();
        const maxWaitSeconds = Math.round(maxWaitTime / 1000);
        let lastCheckTime = 0;

        while (Date.now() - startTime < maxWaitTime) {
            // Check if session is now unlocked (also check cache for faster detection)
            const sessionUnlocked = await SessionManager.isUnlocked();
            const hasCachedCredentials = await CredentialCache.hasAny();

            if (sessionUnlocked || hasCachedCredentials) {
                // Ensure cache is populated if session is unlocked
                if (sessionUnlocked && !hasCachedCredentials) {
                    const sessionKey = await SessionManager.getSessionKey();
                    if (sessionKey) {
                        await cacheAllCredentials(sessionKey);
                    }
                }
                debugLog('✅ Session unlocked by another tab - continuing');
                return true;
            }

            // Check if user skipped in the other tab (prompt lock cleared but no session)
            const promptInProgress = await GM_getValue('autologin_prompt_in_progress', null);
            if (!promptInProgress) {
                // Prompt is no longer in progress - check one more time for session
                await new Promise(resolve => setTimeout(resolve, 200));
                if (await SessionManager.isUnlocked()) {
                    debugLog('✅ Session unlocked by another tab - continuing');
                    return true;
                } else {
                    debugLog('⏭️ Password prompt closed in another tab - will show on this tab');
                    return false; // This will cause the calling function to show the prompt
                }
            }

            // Log progress occasionally
            const elapsed = Math.round((Date.now() - startTime) / 1000);
            if (elapsed > lastCheckTime + 3) {
                lastCheckTime = elapsed;
                debugLog('⏳ Still waiting for another tab (' + elapsed + 's elapsed)...');
            }

            // Wait before polling again
            await new Promise(resolve => setTimeout(resolve, pollInterval));
        }

        // Timeout - return false so the calling function can show the prompt on this tab
        debugLog('⌛ Waited ' + maxWaitSeconds + 's for another tab - will show prompt here');
        return false;
    }

    // ========================================
    // END SECURITY MODULE
    // ========================================

    // Canvas captcha interception for VSol Wifi Routers
    // This must be set up BEFORE the page loads to capture canvas drawing operations
    (function setupVSolWifiCanvasInterception() {
        // Initialize storage for captured captcha
        window.__vsolWifiCaptcha = null;
        window.__vsolWifiCaptchaTexts = [];

        const originalFillText = CanvasRenderingContext2D.prototype.fillText;
        const originalStrokeText = CanvasRenderingContext2D.prototype.strokeText;

        CanvasRenderingContext2D.prototype.fillText = function (text, x, y, maxWidth) {
            // Check if this is the VSol captcha canvas
            if (this.canvas && this.canvas.id === 's-canvas') {
                window.__vsolWifiCaptchaTexts.push({
                    method: 'fillText',
                    text: String(text),
                    x: x,
                    y: y,
                    timestamp: Date.now()
                });

                // Try to assemble the full captcha
                // Characters are drawn in sequence, all with x=0, y=0
                // Get only the most recent batch (within 500ms window)
                const now = Date.now();
                const recentTexts = window.__vsolWifiCaptchaTexts.filter(
                    item => now - item.timestamp < 500
                );

                // Sort by timestamp (chronological order = left to right)
                recentTexts.sort((a, b) => a.timestamp - b.timestamp);

                // Combine the texts
                const assembled = recentTexts.map(item => item.text).join('');

                // VSol captcha is exactly 4 characters based on observation
                if (assembled.length === 4) {
                    window.__vsolWifiCaptcha = assembled;
                    debugLog(`✅ VSol Wifi Router Captcha assembled: "${assembled}"`);
                }
            }
            return originalFillText.apply(this, arguments);
        };

        CanvasRenderingContext2D.prototype.strokeText = function (text, x, y, maxWidth) {
            // Check if this is the VSol captcha canvas
            if (this.canvas && this.canvas.id === 's-canvas') {
                window.__vsolWifiCaptchaTexts.push({
                    method: 'strokeText',
                    text: String(text),
                    x: x,
                    y: y,
                    timestamp: Date.now()
                });

                // Try to assemble the full captcha
                const now = Date.now();
                const recentTexts = window.__vsolWifiCaptchaTexts.filter(
                    item => now - item.timestamp < 500
                );

                // Sort by timestamp (chronological order)
                recentTexts.sort((a, b) => a.timestamp - b.timestamp);

                // Combine the texts
                const assembled = recentTexts.map(item => item.text).join('');

                // VSol captcha is exactly 4 characters
                if (assembled.length === 4) {
                    window.__vsolWifiCaptcha = assembled;
                    debugLog(`✅ VSol Wifi Router Captcha assembled: "${assembled}"`);
                }
            }
            return originalStrokeText.apply(this, arguments);
        };
    })();

    // Flags to track script state - must be declared early before any functions use them
    let settingsPageOpen = false;
    let configNeededNotificationShown = false;
    let subnetNotificationShown = false;
    let swosDetectedEarly = false; // Track if SwOS was detected by early interceptor

    // Initialize subnet config on first run (needed before the early SwOS gate below)
    initializeSubnetConfig();

    // Early XHR interception for MikroTik SwOS
    // SwOS makes authenticated XHR requests immediately on page load, so we must intercept early
    (function setupSwOSXHRInterception() {
        // SECURITY: never patch XHR on pages outside the user's explicitly enabled networks.
        // The interceptor injects Basic Auth credentials, so an arbitrary page must not be able
        // to trigger it by spoofing SwOS-looking HTML.
        if (!isCurrentSubnetEnabled()) {
            debugLog('⏭️ SwOS interceptor: page is outside configured networks - skipping');
            return;
        }

        // Check if this looks like a SwOS page (check URL and HTML content)
        // At document-start, title might not be set, so check HTML source
        const htmlContent = document.documentElement.innerHTML || '';
        const pageTitle = document.title || '';

        const isLikelySwOS = pageTitle.includes('MikroTik SwOS') ||
            htmlContent.includes('MikroTik SwOS') ||
            htmlContent.includes('<div id="logo">MikroTik SwOS</div>') ||
            htmlContent.includes('window.reboot=V;') || // SwOS-specific JS
            (window.location.pathname.includes('index.html') &&
                htmlContent.includes('#tabs'));

        if (!isLikelySwOS) {
            return; // Not SwOS, skip interception
        }

        // Idempotence guard - never patch the XHR prototype twice. Set it only after
        // the SwOS check, so a non-SwOS first evaluation cannot block a later install
        // in the same document.
        if (window.__autologinSwosPatched) {
            debugLog('⏭️ SwOS interceptor: already installed - skipping');
            return;
        }
        window.__autologinSwosPatched = true;

        debugLog('🔍 Possible SwOS detected - setting up early XHR interception');

        // Store original XHR methods
        const originalOpen = XMLHttpRequest.prototype.open;
        const originalSend = XMLHttpRequest.prototype.send;

        // Track if we've successfully authenticated
        let authSucceeded = false;
        let credentialsLoaded = false;
        let credentialsList = [];
        let currentAttemptIndex = 0;

        // Load credentials asynchronously
        (async function loadSwOSCredentials() {
            // Check if MikrotikSwOS category is enabled
            const categoryConfig = await GM_getValue('device_categories_enabled', {});
            if (categoryConfig['MikrotikSwOS']?.enabled === false) {
                debugLog('⏭️ MikrotikSwOS category is disabled - skipping early detection');
                swosDetectedEarly = false;
                return;
            }

            const creds = await SecureStorage.get('MikrotikSwOS');

            if (!creds || (!creds.passwords?.length && !creds.pairs?.length)) {
                debugLog('⚠️ No SwOS credentials configured');
                swosDetectedEarly = false; // Allow main detection to show notification
                return;
            }

            // Build credentials list
            if (creds.pairs && creds.pairs.length > 0) {
                for (const pair of creds.pairs) {
                    credentialsList.push({ username: pair.username, password: pair.password });
                }
            }

            if (creds.passwords && creds.passwords.length > 0) {
                const defaultUsername = creds.username || 'admin';
                for (const password of creds.passwords) {
                    credentialsList.push({ username: defaultUsername, password: password });
                }
            }

            // Restore attempt index from previous page load (if any)
            const savedData = await GM_getValue('swos_attempt_data', null);
            const now = Date.now();

            if (savedData && savedData.index >= 0 && savedData.index < credentialsList.length) {
                // Only resume if saved less than 30 seconds ago (indicates reload from failed auth)
                const timeSinceLastAttempt = now - savedData.timestamp;
                if (timeSinceLastAttempt < 30000) {
                    currentAttemptIndex = savedData.index;
                    debugLog(`🔄 Resuming from credential ${currentAttemptIndex + 1}/${credentialsList.length}`);
                } else {
                    debugLog(`⏱️ Previous attempt data is stale (${Math.round(timeSinceLastAttempt / 1000)}s old), starting fresh`);
                    currentAttemptIndex = 0;
                    await GM_setValue('swos_attempt_data', null);
                }
            } else {
                currentAttemptIndex = 0;
            }

            credentialsLoaded = true;
            swosDetectedEarly = true; // Mark that SwOS was detected early
            debugLog(`✅ Loaded ${credentialsList.length} SwOS credential(s), starting at index ${currentAttemptIndex}`);
        })();

        // Intercept XHR open method
        XMLHttpRequest.prototype.open = function (method, url, async, user, pass) {
            this._swos_url = url;
            this._swos_method = method;
            this._swos_async = async;

            // Don't inject credentials yet - wait for send()
            return originalOpen.call(this, method, url, async !== false, user, pass);
        };

        // Intercept XHR send method
        XMLHttpRequest.prototype.send = function (data) {
            const xhr = this;

            // Only intercept same-origin requests
            const url = xhr._swos_url || '';
            let isSameOrigin = true;
            try {
                // Resolve relative URLs and compare parsed origins. Never prefix-match strings:
                // "http://10.0.0.1.evil.com" starts with "http://10.0.0.1".
                isSameOrigin = new URL(url, window.location.href).origin === window.location.origin;
            } catch (e) {
                isSameOrigin = false;
            }

            if (isSameOrigin && credentialsLoaded && !authSucceeded && credentialsList.length > 0) {
                const cred = credentialsList[currentAttemptIndex];

                // Encode credentials as Base64 for Basic Auth
                const authString = btoa(cred.username + ':' + cred.password);

                // Override the onreadystatechange to detect auth status
                const originalOnReadyStateChange = xhr.onreadystatechange;

                xhr.onreadystatechange = function () {
                    if (xhr.readyState === 4) {
                        if (xhr.status === 200 && !authSucceeded) {
                            // Success!
                            authSucceeded = true;
                            debugLog(`✅ SwOS authenticated successfully as: ${cred.username}`);

                            // Clear saved attempt data on success
                            GM_setValue('swos_attempt_data', null);

                            GM_notification({
                                title: '✅ AutoLogin Success',
                                text: `Successfully logged into MikroTik SwOS as ${cred.username}`,
                                timeout: 3000
                            });

                            // Restore original methods now that we're authenticated
                            // The browser will cache the credentials for subsequent requests
                            XMLHttpRequest.prototype.open = originalOpen;
                            XMLHttpRequest.prototype.send = originalSend;

                        } else if (xhr.status === 401 && !authSucceeded) {
                            // Auth failed, try next credential
                            debugLog(`❌ SwOS credential failed for user: ${cred.username}`);

                            // Move to next credential
                            const nextIndex = currentAttemptIndex + 1;

                            if (nextIndex >= credentialsList.length) {
                                // All credentials exhausted
                                debugLog('❌ All SwOS credentials failed');

                                // Clear saved data
                                GM_setValue('swos_attempt_data', null);

                                GM_notification({
                                    title: '❌ AutoLogin Failed',
                                    text: 'All MikroTik SwOS credentials failed',
                                    timeout: 5000
                                });

                                // Restore original methods
                                XMLHttpRequest.prototype.open = originalOpen;
                                XMLHttpRequest.prototype.send = originalSend;
                            } else {
                                // SwOS requires page reload between auth attempts
                                debugLog(`🔄 Reloading page to try next credential (${nextIndex + 1}/${credentialsList.length})`);

                                // Save NEXT attempt index with timestamp before reload
                                GM_setValue('swos_attempt_data', {
                                    index: nextIndex,
                                    timestamp: Date.now()
                                });

                                // Restore original methods before reload
                                XMLHttpRequest.prototype.open = originalOpen;
                                XMLHttpRequest.prototype.send = originalSend;

                                // Reload page after a short delay
                                setTimeout(() => {
                                    window.location.reload();
                                }, 1000);
                            }
                        }
                    }

                    // Call original handler
                    if (originalOnReadyStateChange) {
                        originalOnReadyStateChange.apply(this, arguments);
                    }
                };

                // Set Authorization header
                // We need to use a workaround since setRequestHeader might be blocked at this point
                // Instead, we'll reopen the request with credentials
                try {
                    // Reopen with credentials
                    originalOpen.call(xhr, xhr._swos_method, xhr._swos_url, xhr._swos_async !== false, cred.username, cred.password);
                } catch (e) {
                    console.error('Failed to reopen XHR with credentials:', e);
                }
            }

            // Call original send
            return originalSend.call(xhr, data);
        };

        debugLog('✅ SwOS XHR interceptor installed');
    })();

    // Backup: Also try to detect and setup SwOS on DOMContentLoaded in case early detection failed
    document.addEventListener('DOMContentLoaded', async function () {
        // Check if this is SwOS and interceptor wasn't set up yet
        const isSwOS = document.title.includes('MikroTik SwOS') &&
            document.querySelector('#logo') &&
            document.querySelector('#tabs');

        if (isSwOS) {
            debugLog('🔍 SwOS detected on DOMContentLoaded - checking if interceptor is needed');

            // Check if credentials are available
            const creds = await GM_getValue('MikrotikSwOS');
            if (creds && (creds.passwords?.length > 0 || creds.pairs?.length > 0)) {
                debugLog('✅ SwOS confirmed with credentials available');
            } else {
                debugLog('⚠️ SwOS detected but no credentials configured');
            }
        }
    });

    // Subnet configuration and checking
    function initializeSubnetConfig() {
        const defaultSubnets = {
            '10.0.0.0/8': { enabled: true },
            '172.16.0.0/12': { enabled: true },
            '192.168.0.0/16': { enabled: true }
        };

        const currentConfig = GM_getValue('subnet_config', null);

        if (currentConfig === null) {
            // No config exists, use defaults
            GM_setValue('subnet_config', defaultSubnets);
        }
        // DO NOT auto-add subnets - user must explicitly configure them
    }

    function ipToNumber(ip) {
        return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
    }

    function cidrToMask(cidr) {
        const [ip, prefix] = cidr.split('/');
        const mask = ~((1 << (32 - parseInt(prefix))) - 1) >>> 0;
        return { ip: ipToNumber(ip), mask };
    }

    function isIpInSubnet(targetIp, subnetCidr) {
        const targetNum = ipToNumber(targetIp);
        const { ip: subnetNum, mask } = cidrToMask(subnetCidr);
        // Mask both sides to handle cases where subnet base IP isn't perfectly aligned
        const targetMasked = targetNum & mask;
        const subnetMasked = subnetNum & mask;
        const matches = targetMasked === subnetMasked;
        return matches;
    }

    // Hostname pattern matching with wildcard support
    // Pattern examples:
    // - "example.com/*" matches example.com with any path
    // - "*.example.com/*" matches any subdomain of example.com with any path
    // - "sub.example.com/path/*" matches specific subdomain and path prefix
    function isHostnameMatchingPattern(hostname, pattern) {
        // Remove protocol if present
        pattern = pattern.replace(/^https?:\/\//, '');

        // Host and path are matched separately and both anchored: a wildcard in the
        // host part must never be satisfiable by characters from the path (e.g.
        // "*.example.com/*" must not match evil.com/x.example.com/).
        const slashIndex = pattern.indexOf('/');
        const hostPattern = slashIndex === -1 ? pattern : pattern.slice(0, slashIndex);
        const pathPattern = slashIndex === -1 ? null : pattern.slice(slashIndex);

        const globToRegex = (glob) => glob
            .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
            .replace(/\*/g, '.*');

        if (!new RegExp('^' + globToRegex(hostPattern) + '$', 'i').test(hostname)) {
            return false;
        }

        if (pathPattern === null) {
            return true;
        }

        // Anchor the path too: "example.com/admin" must not match /administrator
        return new RegExp('^' + globToRegex(pathPattern) + '$').test(window.location.pathname);
    }

    function isCurrentHostnameEnabled() {
        const hostname = window.location.hostname;

        // Check if hostname is an IP address
        const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
        if (ipRegex.test(hostname)) {
            // This is an IP address, not a hostname
            return false;
        }

        // Check against configured hostname patterns
        const hostnameConfig = GM_getValue('hostname_config', {});

        for (const pattern in hostnameConfig) {
            const matches = isHostnameMatchingPattern(hostname, pattern);
            const enabled = hostnameConfig[pattern].enabled;

            if (matches && enabled) {
                return true;
            }
        }

        debugLog('❌ Hostname ' + hostname + ' does not match any enabled hostname patterns');
        return false;
    }

    function isCurrentSubnetEnabled() {
        const hostname = window.location.hostname;

        // Validate that hostname is an IP address
        const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
        const isIpAddress = ipRegex.test(hostname);

        // Check hostname patterns first (if not an IP)
        if (!isIpAddress) {
            const isHostnameEnabled = isCurrentHostnameEnabled();
            if (isHostnameEnabled) {
                return true;
            }

            // Log to console only (no notification to avoid spam while browsing)
            console.log('AutoLogin: Hostname ' + hostname + ' does not match any enabled hostname patterns. Configure in AutoLogin Settings.');

            return false;
        }

        // Split IP validation and subnet checking
        const octets = hostname.split('.');
        for (const octet of octets) {
            const num = parseInt(octet, 10);
            if (isNaN(num) || num < 0 || num > 255) {
                return false;
            }
        }

        // Check against configured subnets
        const subnetConfig = GM_getValue('subnet_config', {});

        for (const subnet in subnetConfig) {
            const matches = isIpInSubnet(hostname, subnet);
            const enabled = subnetConfig[subnet].enabled;

            if (matches && enabled) {
                return true;
            }
        }

        debugLog('❌ IP ' + hostname + ' is not in any enabled subnet');

        // Only show notification once per page load
        if (!subnetNotificationShown) {
            subnetNotificationShown = true;

            // Suggest a subnet based on the IP address
            let suggestedSubnet = '';
            const firstOctet = parseInt(octets[0], 10);
            const secondOctet = parseInt(octets[1], 10);

            if (firstOctet === 10) {
                suggestedSubnet = '10.0.0.0/8';
            } else if (firstOctet === 172 && secondOctet >= 16 && secondOctet <= 31) {
                suggestedSubnet = '172.16.0.0/12';
            } else if (firstOctet === 192 && secondOctet === 168) {
                suggestedSubnet = '192.168.0.0/16';
            }

            // Show notification to user about subnet not being enabled
            const notificationText = suggestedSubnet
                ? 'IP ' + hostname + ' does not match any enabled subnets. Suggested subnet: ' + suggestedSubnet + '. Click to open settings.'
                : 'IP ' + hostname + ' does not match any enabled subnets. Click to open settings and configure network subnets.';

            GM_notification({
                title: '⚠️ AutoLogin - Subnet Not Enabled',
                text: notificationText,
                timeout: 12000,
                onclick: function () {
                    window.focus();
                    if (window.autoLoginOpenSettings) {
                        window.autoLoginOpenSettings();
                    }
                }
            });
        }

        return false;
    }

    // Supported UBNT customer device models (static list)
    // Note: M-series radios are NOT included as they cannot be reliably detected
    const SUPPORTED_UBNT_CUSTOMER_MODELS = {
        'LiteBeam 5AC': { enabled: true, description: 'LiteBeam 5AC (Gen1)' },
        'LiteBeam 5AC LR': { enabled: true, description: 'LiteBeam 5AC Long Range' },
        'LiteBeam 5AC Gen2': { enabled: true, description: 'LiteBeam 5AC Gen2' },
        'NanoBeam 5AC': { enabled: true, description: 'NanoBeam 5AC' },
        'NanoBeam 5AC Gen2': { enabled: true, description: 'NanoBeam 5AC Gen2' },
        'NanoBeam 2AC': { enabled: true, description: 'NanoBeam 2AC (all variants)' },
        'NanoStation 5AC': { enabled: true, description: 'NanoStation 5AC' },
        'NanoStation 5AC loco': { enabled: true, description: 'NanoStation 5AC Loco' },
        'PowerBeam 5AC': { enabled: true, description: 'PowerBeam 5AC' },
        'PowerBeam 5AC Gen2': { enabled: true, description: 'PowerBeam 5AC Gen2' },
        'PowerBeam 2AC': { enabled: true, description: 'PowerBeam 2AC (all variants)' }
    };

    // Supported Mimosa customer radio models (static list)
    const SUPPORTED_MIMOSA_CUSTOMER_MODELS = {
        'C5': { enabled: true, description: 'Mimosa C5' },
        'C5c': { enabled: true, description: 'Mimosa C5c' },
        'C5x': { enabled: true, description: 'Mimosa C5x' },
        'A5': { enabled: true, description: 'Mimosa A5' },
        'A5c': { enabled: true, description: 'Mimosa A5c' },
        'A5x': { enabled: true, description: 'Mimosa A5x' },
        'G2': { enabled: true, description: 'Mimosa G2 Gateway' }
    };

    // Initialize customer keywords on first run
    function initializeCustomerKeywords() {
        const currentKeywords = GM_getValue('UBNT_CUSTOMER_KEYWORDS', null);

        // Migrate old array format to new object format, or merge new models
        if (currentKeywords === null || Array.isArray(currentKeywords)) {
            GM_setValue('UBNT_CUSTOMER_KEYWORDS', SUPPORTED_UBNT_CUSTOMER_MODELS);
        } else {
            let updated = false;

            // Add new models that don't exist in current settings
            for (const modelName in SUPPORTED_UBNT_CUSTOMER_MODELS) {
                if (!currentKeywords[modelName]) {
                    currentKeywords[modelName] = SUPPORTED_UBNT_CUSTOMER_MODELS[modelName];
                    updated = true;
                }
            }

            // Remove obsolete models that are no longer in the supported list
            for (const modelName in currentKeywords) {
                if (!SUPPORTED_UBNT_CUSTOMER_MODELS[modelName]) {
                    delete currentKeywords[modelName];
                    updated = true;
                    debugLog(`🧹 Removed obsolete UBNT customer model: ${modelName}`);
                }
            }

            if (updated) {
                GM_setValue('UBNT_CUSTOMER_KEYWORDS', currentKeywords);
            }
        }

        // Initialize Mimosa customer models
        const currentMimosaModels = GM_getValue('MIMOSA_CUSTOMER_MODELS', null);

        // Migrate old array format to new object format, or merge new models
        if (currentMimosaModels === null || Array.isArray(currentMimosaModels)) {
            GM_setValue('MIMOSA_CUSTOMER_MODELS', SUPPORTED_MIMOSA_CUSTOMER_MODELS);
        } else {
            let updated = false;

            // Add new models that don't exist in current settings
            for (const modelName in SUPPORTED_MIMOSA_CUSTOMER_MODELS) {
                if (!currentMimosaModels[modelName]) {
                    currentMimosaModels[modelName] = SUPPORTED_MIMOSA_CUSTOMER_MODELS[modelName];
                    updated = true;
                }
            }

            // Remove obsolete models that are no longer in the supported list
            for (const modelName in currentMimosaModels) {
                if (!SUPPORTED_MIMOSA_CUSTOMER_MODELS[modelName]) {
                    delete currentMimosaModels[modelName];
                    updated = true;
                    debugLog(`🧹 Removed obsolete Mimosa customer model: ${modelName}`);
                }
            }

            if (updated) {
                GM_setValue('MIMOSA_CUSTOMER_MODELS', currentMimosaModels);
            }
        }
    }

    // Initialize device category configuration
    function initializeDeviceCategoryConfig() {
        const DEVICE_CATEGORY_DEFAULTS = {
            'Wave': { enabled: true },
            'UBNT_INFRA': { enabled: true },
            'UBNT_CUSTOMER': { enabled: true },
            'MIMOSA_INFRA': { enabled: true },
            'MIMOSA_CUSTOMER': { enabled: true },
            'CAMBIUM_INFRA': { enabled: true },
            'CAMBIUM_CUSTOMER': { enabled: true },
            'VSOL_INFRA': { enabled: true },
            'VSOL_CUSTOMER': { enabled: true },
            'BaiCells': { enabled: true },
            'BaiCellsCPE': { enabled: true },
            'BlinQ': { enabled: true },
            'Aviat': { enabled: true },
            'Tarana': { enabled: true },
            'Netonix': { enabled: true },
            'ExtremeEXOS': { enabled: true },
            'Mikrotik': { enabled: true },
            'MikrotikSwOS': { enabled: true },
            'Cisco': { enabled: true },
            'JunosJWeb': { enabled: true },
            'ArubaCX': { enabled: true },
            'LANCOM_LCOS': { enabled: true },
            'TRENDnet': { enabled: true },
            'DrayTekVigorOS': { enabled: true },
            'LinksysVelop': { enabled: true },
            'NetComm3G4G': { enabled: true },
            'OpenWRT': { enabled: true },
            'OPNsense': { enabled: true },
            'pfSense': { enabled: true },
            'FortiGate': { enabled: true },
            'SophosXG': { enabled: true },
            'SonicWallSonicOS': { enabled: true },
            'CheckPointGaia': { enabled: true },
            'PeplinkFusionHub': { enabled: true },
            'ONOS': { enabled: true },
            'NextEPC': { enabled: true },
            'TPLinkOmada': { enabled: true },
            'TPLinkPharOS': { enabled: true },
            'RuckusSmartZone': { enabled: true },
            'ProxmoxVE': { enabled: true },
            'VMwareESXi': { enabled: true },
            'TrueNAS': { enabled: true },
            'SynologyDSM': { enabled: true },
            'HPiLO': { enabled: true },
            'DellIDRAC': { enabled: true },
            'SuperMicroIPMI': { enabled: true },
            'SchneiderUPS': { enabled: true },
            'VSOL_WIFI_ROUTER': { enabled: true }
        };

        (async function () {
            const currentConfig = await GM_getValue('device_categories_enabled', null);

            if (currentConfig === null) {
                // First run - initialize with all categories enabled
                await GM_setValue('device_categories_enabled', DEVICE_CATEGORY_DEFAULTS);
                debugLog('✅ Initialized device category config - all categories enabled');
            } else {
                // Merge new categories and remove obsolete ones
                let updated = false;

                for (const category in DEVICE_CATEGORY_DEFAULTS) {
                    if (!currentConfig[category]) {
                        currentConfig[category] = DEVICE_CATEGORY_DEFAULTS[category];
                        updated = true;
                        debugLog(`➕ Added new device category: ${category} (enabled by default)`);
                    }
                }

                for (const category in currentConfig) {
                    if (!DEVICE_CATEGORY_DEFAULTS[category]) {
                        delete currentConfig[category];
                        updated = true;
                        debugLog(`🧹 Removed obsolete device category: ${category}`);
                    }
                }

                if (updated) {
                    await GM_setValue('device_categories_enabled', currentConfig);
                }
            }
        })();
    }

    // Initialize customer keywords on first run
    initializeCustomerKeywords();

    // Initialize device category config on first run
    initializeDeviceCategoryConfig();

    // Check if current subnet is enabled
    if (!isCurrentSubnetEnabled()) {
        debugLog('Script disabled for current subnet, exiting.');
        return;
    }
    networkActive = true;

    // Skip script execution in iframes - only run in top window
    // This prevents spam from pages with many iframes (e.g., iDRAC with 15+ iframes)
    // The top window will handle authentication and autologin for the main page
    if (window !== window.top) {
        debugLog('📦 Running in iframe - script disabled (top window handles authentication)');
        return;
    }

    // Initialize security and start main script
    // Everything after this point must wait for security initialization
    (async function startScript() {
        // Initialize security (master password + encryption)
        // This will prompt for password if needed before continuing
        await initializeSecurity();
        debugLog('🔐 Security initialized - starting script');

        // Global function to open settings, accessible from notifications
        window.autoLoginOpenSettings = function () {
            if (!settingsPageOpen) {
                settingsPageOpen = true;
                openSettingsPage();
            } else {
                // Bring existing settings page to focus if possible
                const existingModal = document.querySelector('[style*="position: fixed"][style*="z-index: 9999"]');
                if (existingModal && existingModal.style.display !== 'none') {
                    existingModal.style.zIndex = '10000'; // Bring to front
                }
            }
        };

        // --- START: Embedded Settings Page ---

        const settingsCSS = `
        /* Base styles that adapt to theme - with isolation from page styles */
        .theme-wrapper {
            all: initial;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
            margin: 0 !important;
            padding: 0 !important;
            transition: background-color 0.3s, color 0.3s;
            display: block !important;
            width: 100% !important;
            height: 100% !important;
            font-size: 16px !important;
            line-height: 1.5 !important;
            box-sizing: border-box !important;
        }

        /* Light theme (default) */
        .theme-wrapper.theme-light {
            background-color: #f0f2f5 !important;
            color: #333 !important;
        }

        /* Dark theme */
        .theme-wrapper.theme-dark {
            background-color: #1a1a1a !important;
            color: #e0e0e0 !important;
        }

        .container {
            all: initial;
            display: block !important;
            width: 100% !important;
            max-width: 800px !important;
            padding: 2rem !important;
            border-radius: 8px !important;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3) !important;
            transition: background-color 0.3s, color 0.3s;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
            font-size: 16px !important;
            line-height: 1.5 !important;
            box-sizing: border-box !important;
        }

        .theme-wrapper.theme-light .container {
            background-color: #fff !important;
            color: #333 !important;
        }

        .theme-wrapper.theme-dark .container {
            background-color: #2d2d2d !important;
            color: #e0e0e0 !important;
            box-shadow: 0 4px 12px rgba(0,0,0,0.5) !important;
        }

        /* Reset and isolate all child elements */
        .theme-wrapper *:not(svg):not(path):not(circle):not(g) {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
            box-sizing: border-box !important;
        }

        .theme-wrapper h1,
        .theme-wrapper h2,
        .theme-wrapper h3,
        .theme-wrapper p {
            all: initial;
            display: block !important;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
            margin: 0 !important;
            padding: 0 !important;
        }

        .theme-wrapper h1 {
            text-align: center !important;
            padding-bottom: 1rem !important;
            margin-top: 0 !important;
            margin-bottom: 1.5rem !important;
            font-size: 1.8rem !important;
            font-weight: 600 !important;
            transition: color 0.3s, border-color 0.3s;
        }

        .theme-wrapper.theme-light h1 {
            color: #333 !important;
            border-bottom: 2px solid #eee !important;
        }

        .theme-wrapper.theme-dark h1 {
            color: #e0e0e0 !important;
            border-bottom: 2px solid #444 !important;
        }

        .theme-wrapper h2 {
            font-size: 1.2rem !important;
            font-weight: 600 !important;
            margin-bottom: 0.75rem !important;
        }

        .theme-wrapper p {
            font-size: 14px !important;
            line-height: 1.6 !important;
            margin-bottom: 0.75rem !important;
        }

        .theme-wrapper.theme-light h2,
        .theme-wrapper.theme-light p {
            color: #333 !important;
        }

        .theme-wrapper.theme-dark h2,
        .theme-wrapper.theme-dark p {
            color: #e0e0e0 !important;
        }

        .theme-wrapper div {
            box-sizing: border-box !important;
        }

        .theme-wrapper span {
            font-size: inherit !important;
            line-height: inherit !important;
        }

        /* Collapsible category styles */
        .device-category {
            margin-bottom: 1rem;
            border-radius: 6px;
            overflow: hidden;
            transition: background-color 0.3s, border-color 0.3s;
        }

        .theme-wrapper.theme-light .device-category {
            border: 1px solid #ddd;
            background-color: #fff;
        }

        .theme-wrapper.theme-dark .device-category {
            border: 1px solid #444;
            background-color: #333;
        }

        .category-header {
            padding: 1rem 1.5rem;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: 600;
            font-size: 1.1rem;
            user-select: none;
            transition: background-color 0.2s;
        }

        .theme-wrapper.theme-light .category-header {
            background-color: #f8f9fa;
        }

        .theme-wrapper.theme-light .category-header:hover {
            background-color: #e9ecef;
        }

        .theme-wrapper.theme-dark .category-header {
            background-color: #3a3a3a;
        }

        .theme-wrapper.theme-dark .category-header:hover {
            background-color: #404040;
        }

        .category-header .toggle-icon {
            transition: transform 0.3s;
            font-size: 0.8em;
        }

        .category-header.collapsed .toggle-icon {
            transform: rotate(-90deg);
        }

        .category-content {
            padding: 1.5rem;
            max-height: 3000px;
            overflow-y: auto;
            overflow-x: hidden;
            transition: max-height 0.4s ease-out, padding 0.3s ease-out;
        }

        .category-content.collapsed {
            max-height: 0;
            padding-top: 0;
            padding-bottom: 0;
            overflow: hidden;
        }

        /* Ensure each individual category doesn't get too tall */
        .device-category .category-content {
            max-height: 600px;
        }

        /* But when collapsed, override to 0 */
        .device-category .category-content.collapsed {
            max-height: 0;
        }

        /* Add scrolling to password lists specifically */
        .password-list {
            max-height: 350px;
            overflow-y: auto;
            overflow-x: hidden;
        }

        /* Custom scrollbar styling for better appearance */
        .category-content::-webkit-scrollbar,
        .password-list::-webkit-scrollbar,
        .container::-webkit-scrollbar {
            width: 8px;
        }

        .theme-wrapper.theme-light .category-content::-webkit-scrollbar-track,
        .theme-wrapper.theme-light .password-list::-webkit-scrollbar-track,
        .theme-wrapper.theme-light .container::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 4px;
        }

        .theme-wrapper.theme-dark .category-content::-webkit-scrollbar-track,
        .theme-wrapper.theme-dark .password-list::-webkit-scrollbar-track,
        .theme-wrapper.theme-dark .container::-webkit-scrollbar-track {
            background: #2a2a2a;
            border-radius: 4px;
        }

        .theme-wrapper.theme-light .category-content::-webkit-scrollbar-thumb,
        .theme-wrapper.theme-light .password-list::-webkit-scrollbar-thumb,
        .theme-wrapper.theme-light .container::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 4px;
        }

        .theme-wrapper.theme-light .category-content::-webkit-scrollbar-thumb:hover,
        .theme-wrapper.theme-light .password-list::-webkit-scrollbar-thumb:hover,
        .theme-wrapper.theme-light .container::-webkit-scrollbar-thumb:hover {
            background: #555;
        }

        .theme-wrapper.theme-dark .category-content::-webkit-scrollbar-thumb,
        .theme-wrapper.theme-dark .password-list::-webkit-scrollbar-thumb,
        .theme-wrapper.theme-dark .container::-webkit-scrollbar-thumb {
            background: #555;
            border-radius: 4px;
        }

        .theme-wrapper.theme-dark .category-content::-webkit-scrollbar-thumb:hover,
        .theme-wrapper.theme-dark .password-list::-webkit-scrollbar-thumb:hover,
        .theme-wrapper.theme-dark .container::-webkit-scrollbar-thumb:hover {
            background: #777;
        }

        .section-heading {
            text-align: center;
            font-size: 1.3rem;
            font-weight: 600;
            margin: 2rem 0 1rem 0;
            padding-bottom: 0.5rem;
            transition: color 0.3s, border-color 0.3s;
        }

        .theme-wrapper.theme-light .section-heading {
            color: #333;
            border-bottom: 2px solid #ddd;
        }

        .theme-wrapper.theme-dark .section-heading {
            color: #e0e0e0;
            border-bottom: 2px solid #555;
        }

        .subnet-item {
            margin-bottom: 0.5rem;
            padding: 0.5rem;
            border-radius: 4px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            transition: background-color 0.3s;
            min-height: 40px;
        }

        .subnet-item label {
            display: flex;
            align-items: center;
            margin-bottom: 0;
            flex: 1;
        }

        .subnet-item input[type="checkbox"] {
            margin-right: 0.5rem;
            width: auto;
        }

        /* Model checkbox container styling */
        #ubnt-customer-models-list,
        #mimosa-customer-models-list {
            max-height: 300px;
            overflow-y: auto;
            padding: 0.5rem 0;
            margin-top: 0.5rem;
        }

        /* Model checkbox items should be more compact */
        #ubnt-customer-models-list .subnet-item,
        #mimosa-customer-models-list .subnet-item {
            padding: 0.4rem 0.75rem;
            min-height: 36px;
        }

        #ubnt-customer-models-list .subnet-item label,
        #mimosa-customer-models-list .subnet-item label {
            font-weight: 400;
            width: 100%;
        }

        /* Checkbox styling */
        input[type="checkbox"] {
            width: 18px;
            height: 18px;
            cursor: pointer;
            flex-shrink: 0;
        }

        /* Better checkbox appearance in both themes */
        .theme-wrapper.theme-dark input[type="checkbox"] {
            accent-color: #007bff;
            background-color: #2a2a2a;
        }

        .theme-wrapper.theme-light input[type="checkbox"] {
            accent-color: #007bff;
        }

        .theme-wrapper.theme-light .subnet-item {
            background-color: #f9f9f9;
        }

        .theme-wrapper.theme-dark .subnet-item {
            background-color: #3a3a3a;
        }

        .theme-wrapper label {
            all: initial;
            display: block !important;
            margin-bottom: 0.5rem !important;
            font-weight: 600 !important;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
            font-size: 14px !important;
            line-height: 1.5 !important;
            transition: color 0.3s;
        }

        .theme-wrapper.theme-light label {
            color: #555 !important;
        }

        .theme-wrapper.theme-dark label {
            color: #b0b0b0 !important;
        }

        .theme-wrapper input[type="text"],
        .theme-wrapper input[type="password"],
        .theme-wrapper select {
            all: initial;
            display: block !important;
            width: 100% !important;
            padding: 0.75rem !important;
            border-radius: 4px !important;
            box-sizing: border-box !important;
            margin-bottom: 0.5rem !important;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
            font-size: 14px !important;
            line-height: 1.5 !important;
            transition: background-color 0.3s, color 0.3s, border-color 0.3s;
        }

        .theme-wrapper.theme-light input[type="text"],
        .theme-wrapper.theme-light input[type="password"],
        .theme-wrapper.theme-light select {
            border: 1px solid #ccc !important;
            background-color: #fff !important;
            color: #333 !important;
        }

        .theme-wrapper.theme-dark input[type="text"],
        .theme-wrapper.theme-dark input[type="password"],
        .theme-wrapper.theme-dark select {
            border: 1px solid #555 !important;
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
        }

        .theme-wrapper button {
            all: initial;
            display: inline-block !important;
            padding: 0.75rem 1.5rem !important;
            border: none !important;
            border-radius: 4px !important;
            cursor: pointer !important;
            font-weight: 600 !important;
            background-color: #007bff !important;
            color: white !important;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
            font-size: 14px !important;
            line-height: 1.5 !important;
            text-align: center !important;
            transition: background-color 0.2s;
            box-sizing: border-box !important;
        }

        .theme-wrapper button:hover {
            background-color: #0056b3 !important;
        }

        .delete-subnet-btn {
            background-color: #dc3545;
            color: white;
            padding: 0.5rem 1rem;
            margin-left: 10px;
        }

        .delete-subnet-btn:hover {
            background-color: #c82333;
        }

        .password-list {
            list-style: none;
            padding: 0;
            margin-top: 1rem;
            margin-bottom: 0.5rem;
        }

        .password-list li {
            padding: 0.75rem;
            border-radius: 4px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
            transition: background-color 0.3s;
            word-wrap: break-word;
            min-height: 40px;
        }

        .password-list li span {
            flex: 1;
            margin-right: 0.5rem;
            overflow-wrap: break-word;
        }

        .theme-wrapper.theme-light .password-list li {
            background-color: #f9f9f9;
        }

        .theme-wrapper.theme-dark .password-list li {
            background-color: #3a3a3a;
        }

        .password-list li span {
            font-family: monospace;
        }

        .delete-btn {
            background-color: #dc3545;
            color: white;
            padding: 0.3rem 0.6rem;
        }

        .delete-btn:hover {
            background-color: #c82333;
        }

        #save-status {
            margin-top: 1rem;
            padding: 0.75rem;
            border-radius: 4px;
            display: none;
            font-weight: 600;
        }

        .success {
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }

        .theme-wrapper.theme-dark .success {
            background-color: #1e4620;
            color: #8fd99c;
            border: 1px solid #2d5a2f;
        }

        .theme-note {
            font-size: 0.85em;
            margin-top: 0.5rem;
            font-style: italic;
            transition: color 0.3s;
        }

        .theme-wrapper.theme-light .theme-note {
            color: #666;
        }

        .theme-wrapper.theme-dark .theme-note {
            color: #999;
        }

        /* CSP-compliant modal overlay styles */
        .autologin-modal-overlay {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background-color: rgba(0, 0, 0, 0.85) !important;
            z-index: 999999 !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            backdrop-filter: blur(2px) !important;
        }

        /* Settings wrapper styles */
        .autologin-settings-wrapper {
            max-width: 800px !important;
            width: 90% !important;
            max-height: 90vh !important;
            position: relative !important;
            border-radius: 8px !important;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5) !important;
        }

        .autologin-settings-wrapper.theme-light {
            background: #ffffff !important;
        }

        .autologin-settings-wrapper.theme-dark {
            background: #2d2d2d !important;
        }

        /* Settings container styles */
        .autologin-settings-container {
            max-height: 90vh !important;
            overflow-y: auto !important;
            position: relative !important;
            border-radius: 8px !important;
        }

        .autologin-settings-container.theme-light {
            background: #ffffff !important;
        }

        .autologin-settings-container.theme-dark {
            background: #2d2d2d !important;
        }

        /* Body wrapper styles */
        .autologin-body-wrapper {
            width: 100% !important;
            height: 100% !important;
            border-radius: 8px !important;
        }

        .autologin-body-wrapper.theme-light {
            background: #f0f2f5 !important;
        }

        .autologin-body-wrapper.theme-dark {
            background: #1a1a1a !important;
        }

        /* Model checkbox styling - CSP compliant */
        .autologin-model-checkbox-item {
            margin-bottom: 0.5rem !important;
        }

        .autologin-model-checkbox-label {
            display: flex !important;
            align-items: center !important;
            margin-bottom: 0 !important;
            cursor: pointer !important;
        }

        .autologin-model-checkbox {
            cursor: pointer !important;
        }

        /* Subnet description paragraph */
        .autologin-subnet-description {
            margin-bottom: 1rem !important;
            opacity: 0.8 !important;
        }

        /* Hidden element utility */
        .autologin-hidden {
            display: none !important;
        }

        /* Button container spacing */
        .autologin-button-container {
            margin-top: 1rem !important;
        }

        /* Settings page intro text */
        .autologin-intro-text {
            text-align: center !important;
            margin-bottom: 2rem !important;
            opacity: 0.8 !important;
        }

        /* Button row container */
        .autologin-button-row {
            margin-top: 20px !important;
            text-align: center !important;
        }

        /* Action buttons */
        .autologin-action-btn {
            padding: 10px 20px !important;
        }

        .autologin-action-btn-spacing {
            margin-right: 10px !important;
        }

        /* Note paragraphs */
        .autologin-note-text {
            font-size: 0.9rem !important;
            margin-bottom: 1rem !important;
            opacity: 0.8 !important;
        }

        .autologin-note-text-small {
            font-size: 0.9rem !important;
            margin-bottom: 0.75rem !important;
            opacity: 0.8 !important;
        }

        /* Section subheadings */
        .autologin-subheading {
            font-size: 1rem !important;
            margin-bottom: 0.5rem !important;
        }

        /* Customer models section divider */
        .autologin-models-section {
            margin-top: 1rem !important;
            padding-top: 1rem !important;
            border-top: 1px solid rgba(128, 128, 128, 0.3) !important;
        }

        /* Prevent body scrolling when modal is open */
        body.autologin-modal-open {
            overflow: hidden !important;
        }

        /* Save status visibility - CSP compliant */
        #save-status {
            display: none !important;
        }

        #save-status.autologin-visible {
            display: block !important;
        }

        /* Credential sharing */
        .autologin-share-device-list {
            max-height: 260px !important;
            overflow-y: auto !important;
            border: 1px solid rgba(128, 128, 128, 0.3) !important;
            border-radius: 4px !important;
            padding: 0.5rem !important;
            margin-bottom: 0.75rem !important;
        }

        .autologin-share-device-row {
            display: flex !important;
            align-items: center !important;
            gap: 0.5rem !important;
            padding: 0.3rem 0 !important;
            cursor: pointer !important;
        }

        .autologin-share-device-row input[type="checkbox"] {
            margin: 0 !important;
        }

        .autologin-share-count {
            margin-left: auto !important;
            font-size: 0.8rem !important;
            opacity: 0.7 !important;
        }

        .autologin-share-toolbar {
            display: flex !important;
            gap: 0.5rem !important;
            margin-bottom: 0.75rem !important;
        }

        .autologin-share-passphrase-row {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 0.5rem !important;
            align-items: center !important;
        }

        .autologin-share-passphrase-row input {
            flex: 1 !important;
            min-width: 0 !important;
            font-family: monospace !important;
        }

        .autologin-share-preview-list {
            margin: 0.5rem 0 1rem 1.25rem !important;
            padding: 0 !important;
        }
    `;

        const settingsHTMLBody = `
        <div class="container">
            <h1>AutoLogin Multi-Device Settings</h1>
            <p>Manage the usernames and passwords for each device category. The script will try passwords in the order they are listed.</p>
            <div id="settings-form"></div>
            <div id="subnet-config-section">
                <div id="subnet-config-container"></div>
            </div>
            <div id="save-status"></div>
        </div>
    `;

        const settingsJS = `
        (function() {
            'use strict';
    // Production mode - set to true for debugging
    const DEBUG = false;
    const debugLog = DEBUG ? console.log.bind(console) : () => {};


            // Using global DEVICE_CATEGORIES

            // Add dark mode setting
            const DARK_MODE_OPTIONS = [
                { value: 'system', label: 'System Default' },
                { value: 'light', label: 'Light Mode' },
                { value: 'dark', label: 'Dark Mode' }
            ];

            const settingsForm = document.getElementById('settings-form');
            const saveStatus = document.getElementById('save-status');

            async function loadSettings() {
                // Add dark mode setting first
                const darkModeDiv = document.createElement('div');
                darkModeDiv.className = 'device-category';

                const currentDarkMode = await GM_getValue('darkModeSetting', 'system');

                let optionsHtml = '';
                DARK_MODE_OPTIONS.forEach(option => {
                    const selected = option.value === currentDarkMode ? 'selected' : '';
                    optionsHtml += '<option value="' + option.value + '" ' + selected + '>' + option.label + '</option>';
                });

                darkModeDiv.innerHTML =
                    '<h2>Theme Settings</h2>' +
                    '<label for="dark-mode-select">Preferred Theme</label>' +
                    '<select id="dark-mode-select">' +
                        optionsHtml +
                    '</select>' +
                    '<p class="theme-note">Note: Theme toggle is supported on Wave devices (MLO5/MLO6) and Ubiquiti gen3 devices (AF60, AF60-LR).</p>';

                settingsForm.appendChild(darkModeDiv);

                // Add event listener for dark mode selection
                document.getElementById('dark-mode-select').addEventListener('change', async function() {
                    await GM_setValue('darkModeSetting', this.value);
                    showSaveStatus('Theme preference saved!');
                });

                // Helper functions for password management
                function renderPasswords(listElement, categoryKey, passwords, pairs = []) {
                    listElement.innerHTML = '';

                    // Render regular passwords
                    passwords.forEach((password, index) => {
                        const li = document.createElement('li');
                        const label = document.createElement('span');
                        label.textContent = 'Password: ' + password;
                        const deleteBtn = document.createElement('button');
                        deleteBtn.className = 'delete-btn';
                        deleteBtn.textContent = 'Delete';
                        deleteBtn.dataset.type = 'password';
                        deleteBtn.dataset.index = String(index);
                        li.append(label, document.createTextNode(' '), deleteBtn);
                        listElement.appendChild(li);
                    });

                    // Render username:password pairs
                    pairs.forEach((pair, index) => {
                        const li = document.createElement('li');
                        const label = document.createElement('span');
                        label.textContent = 'Pair: ' + pair.username + ':' + pair.password;
                        const deleteBtn = document.createElement('button');
                        deleteBtn.className = 'delete-btn';
                        deleteBtn.textContent = 'Delete';
                        deleteBtn.dataset.type = 'pair';
                        deleteBtn.dataset.index = String(index);
                        li.append(label, document.createTextNode(' '), deleteBtn);
                        listElement.appendChild(li);
                    });

                    listElement.querySelectorAll('.delete-btn').forEach(button => {
                        button.addEventListener('click', (e) => {
                            const type = e.target.dataset.type;
                            const index = parseInt(e.target.dataset.index, 10);
                            if (type === 'password') {
                                deletePassword(categoryKey, index);
                            } else if (type === 'pair') {
                                deleteUsernamePasswordPair(categoryKey, index);
                            }
                        });
                    });
                }

                async function addPassword(categoryKey) {
                    const usernameInput = document.getElementById('username-' + categoryKey);
                    const passwordInput = document.getElementById('password-' + categoryKey);
                    const newPassword = passwordInput.value;

                    let savedData = await SecureStorage.get(categoryKey);
                    if (!savedData) {
                        savedData = { username: DEVICE_CATEGORIES[categoryKey].username, passwords: [], pairs: [] };
                    }
                    if (usernameInput) {
                        savedData.username = usernameInput.value || DEVICE_CATEGORIES[categoryKey].username;
                    }

                    if (newPassword && typeof newPassword === 'string' && newPassword.trim().length > 0) {
                        if (!savedData.passwords) savedData.passwords = [];
                        if (!Array.isArray(savedData.passwords)) {
                            console.error('CRITICAL: savedData.passwords is not an array! type=' + typeof savedData.passwords);
                            savedData.passwords = [];
                        }
                        const trimmedPassword = newPassword.trim();
                        if (!savedData.passwords.includes(trimmedPassword)) {
                            savedData.passwords.push(trimmedPassword);
                            await SecureStorage.set(categoryKey, savedData);
                            const passwordList = document.getElementById('password-list-' + categoryKey);
                            renderPasswords(passwordList, categoryKey, savedData.passwords, savedData.pairs || []);
                            passwordInput.value = '';
                            showSaveStatus('Password added!');
                        } else {
                            showSaveStatus('Password already exists!');
                        }
                    } else {
                        showSaveStatus('Please enter a valid password!');
                    }
                }

                async function deletePassword(categoryKey, index) {
                    let savedData = await SecureStorage.get(categoryKey);
                    if (savedData && savedData.passwords) {
                        // Defensive: Ensure passwords is an array before splice
                        if (!Array.isArray(savedData.passwords)) {
                            console.error('❌ Cannot delete - passwords is not an array:', typeof savedData.passwords);
                            savedData.passwords = [];
                        } else {
                            savedData.passwords.splice(index, 1);
                        }
                        await SecureStorage.set(categoryKey, savedData);
                        const passwordList = document.getElementById('password-list-' + categoryKey);
                        renderPasswords(passwordList, categoryKey, savedData.passwords || [], savedData.pairs || []);
                        showSaveStatus('Password deleted!');
                    }
                }

                async function addUsernamePasswordPair(categoryKey) {
                    const pairUsernameInput = document.getElementById('pair-username-' + categoryKey);
                    const pairPasswordInput = document.getElementById('pair-password-' + categoryKey);
                    const newUsername = pairUsernameInput.value;
                    const newPassword = pairPasswordInput.value;

                    if (newUsername && newPassword) {
                        let savedData = await SecureStorage.get(categoryKey);
                        if (!savedData) {
                            savedData = { username: DEVICE_CATEGORIES[categoryKey].username, passwords: [], pairs: [] };
                        }
                        if (!savedData.pairs) savedData.pairs = [];
                        // Defensive: Ensure pairs is an array
                        if (!Array.isArray(savedData.pairs)) {
                            console.error('CRITICAL: savedData.pairs is not an array! type=' + typeof savedData.pairs);
                            savedData.pairs = [];
                        }

                        const pairExists = savedData.pairs.some(p => p.username === newUsername && p.password === newPassword);
                        if (!pairExists) {
                            savedData.pairs.push({ username: newUsername, password: newPassword });
                            await SecureStorage.set(categoryKey, savedData);
                            const passwordList = document.getElementById('password-list-' + categoryKey);
                            renderPasswords(passwordList, categoryKey, savedData.passwords || [], savedData.pairs);
                            pairUsernameInput.value = '';
                            pairPasswordInput.value = '';
                            showSaveStatus('Username:Password pair added!');
                        } else {
                            showSaveStatus('This pair already exists!');
                        }
                    }
                }

                async function deleteUsernamePasswordPair(categoryKey, index) {
                    let savedData = await SecureStorage.get(categoryKey);
                    if (savedData && savedData.pairs) {
                        // Defensive: Ensure pairs is an array before splice
                        if (!Array.isArray(savedData.pairs)) {
                            console.error('❌ Cannot delete - pairs is not an array:', typeof savedData.pairs);
                            savedData.pairs = [];
                        } else {
                            savedData.pairs.splice(index, 1);
                        }
                        await SecureStorage.set(categoryKey, savedData);
                        const passwordList = document.getElementById('password-list-' + categoryKey);
                        renderPasswords(passwordList, categoryKey, savedData.passwords || [], savedData.pairs || []);
                        showSaveStatus('Pair deleted!');
                    }
                }

                // Then add device categories
                for (const key in DEVICE_CATEGORIES) {
                    const category = DEVICE_CATEGORIES[key];
                    let savedData = await SecureStorage.get(key);
                    if (!savedData) {
                        savedData = { username: category.username, passwords: category.defaultPasswords || [], pairs: [] };
                    }

                    const categoryDiv = document.createElement('div');
                    categoryDiv.className = 'device-category';

                    categoryDiv.innerHTML =
                        '<h2>' + key.replace('_', ' ') + '</h2>' +
                        '<label for="username-' + key + '">Username</label>' +
                        '<input type="text" id="username-' + key + '" value="' + savedData.username + '">' +
                        '<label for="password-' + key + '">Add New Password</label>' +
                        '<input type="password" id="password-' + key + '" placeholder="Enter new password">' +
                        '<button id="add-btn-' + key + '">Add Password</button>' +
                        '<ul class="password-list" id="password-list-' + key + '"></ul>';

                    // Special handling for Linksys Velop - add SmartWiFi toggle and credentials
                    if (key === 'LinksysVelop') {
                        const useSmartWiFi = await GM_getValue('LinksysVelop_useSmartWiFi', false);
                        const smartWiFiData = await GM_getValue('LinksysVelop_smartwifi', { email: '', password: '' });

                        categoryDiv.innerHTML +=
                            '<div class="linksys-smartwifi-section" style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #ccc;">' +
                                '<h3 style="font-size: 1.1em; margin-bottom: 10px;">SmartWiFi Cloud Login</h3>' +
                                '<label style="display: flex; align-items: center; margin-bottom: 15px;">' +
                                    '<input type="checkbox" id="linksys-use-smartwifi" ' + (useSmartWiFi ? 'checked' : '') + ' style="margin-right: 10px;">' +
                                    'Use SmartWiFi Cloud Login (instead of local account)' +
                                '</label>' +
                                '<div id="smartwifi-credentials" style="' + (useSmartWiFi ? '' : 'display: none;') + '">' +
                                    '<label for="smartwifi-email">SmartWiFi Email</label>' +
                                    '<input type="email" id="smartwifi-email" value="' + (smartWiFiData.email || '') + '" placeholder="your.email@example.com">' +
                                    '<label for="smartwifi-password">SmartWiFi Password</label>' +
                                    '<input type="password" id="smartwifi-password" value="' + (smartWiFiData.password || '') + '" placeholder="Your SmartWiFi password">' +
                                    '<button id="save-smartwifi-btn" style="margin-top: 10px;">Save SmartWiFi Credentials</button>' +
                                '</div>' +
                                '<p style="font-size: 0.9em; color: #666; margin-top: 10px;">' +
                                    '<strong>Note:</strong> Regular passwords above are for Linksys Now models (password-only). ' +
                                    'Username:Password pairs are for local account login on SmartWiFi models. ' +
                                    'SmartWiFi credentials are for cloud login on SmartWiFi models.' +
                                '</p>' +
                            '</div>';
                    }

                    settingsForm.appendChild(categoryDiv);

                    const passwordList = document.getElementById('password-list-' + key);
                    renderPasswords(passwordList, key, savedData.passwords || [], savedData.pairs || []);

                    document.getElementById('add-btn-' + key).addEventListener('click', () => addPassword(key));

                    // Add event listeners for Linksys SmartWiFi toggle
                    if (key === 'LinksysVelop') {
                        const toggleCheckbox = document.getElementById('linksys-use-smartwifi');
                        const credentialsDiv = document.getElementById('smartwifi-credentials');

                        toggleCheckbox.addEventListener('change', async function() {
                            await GM_setValue('LinksysVelop_useSmartWiFi', this.checked);
                            credentialsDiv.style.display = this.checked ? '' : 'none';
                            showSaveStatus('SmartWiFi mode ' + (this.checked ? 'enabled' : 'disabled'));
                        });

                        document.getElementById('save-smartwifi-btn').addEventListener('click', async function() {
                            const email = document.getElementById('smartwifi-email').value;
                            const password = document.getElementById('smartwifi-password').value;

                            if (!email || !password) {
                                showSaveStatus('Please enter both email and password');
                                return;
                            }

                            await GM_setValue('LinksysVelop_smartwifi', {
                                email: email,
                                password: password
                            });
                            showSaveStatus('SmartWiFi credentials saved!');
                        });
                    }
                }
            }

            // Password management functions hoisted to line ~2266

            function showSaveStatus(message) {
                saveStatus.textContent = message;
                saveStatus.className = 'success autologin-visible';
                setTimeout(() => {
                    saveStatus.classList.remove('autologin-visible');
                }, 3000);
            }

            loadSettings();
        })();
    `;

        async function openSettingsPage() {
            try {
                console.log('🔧 Opening settings page...');

                // Ensure session is unlocked before opening settings
                const isConfigured = await MasterPasswordManager.isConfigured();
                if (isConfigured && !(await SessionManager.isUnlocked())) {
                    // Master password configured but session not unlocked - prompt for password
                    console.log('🔐 Settings requires unlocked session - showing password prompt');
                    try {
                        const unlocked = await showPasswordPrompt(false);
                        // Check if user skipped or unlock failed
                        if (!unlocked || !(await SessionManager.isUnlocked())) {
                            console.log('❌ Settings cannot be opened without unlocking session');
                            GM_notification({
                                title: '🔒 Authentication Required',
                                text: 'You must unlock credentials to access settings',
                                timeout: 5000
                            });
                            return;
                        }
                        // Ensure credentials are cached after unlock
                        const sessionKey = await SessionManager.getSessionKey();
                        if (sessionKey && !(await CredentialCache.hasAny())) {
                            await cacheAllCredentials(sessionKey);
                        }
                    } catch (e) {
                        console.error('Error during authentication for settings:', e);
                        GM_notification({
                            title: '❌ Authentication Error',
                            text: 'Failed to unlock credentials: ' + e.message,
                            timeout: 5000
                        });
                        return;
                    }
                }

                // Detect system/browser theme preference
                const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                const themeClass = prefersDark ? 'theme-dark' : 'theme-light';

                // Create a modal overlay for the settings page within the current page
                const modal = document.createElement('div');
                modal.className = 'autologin-modal-overlay';

                // Create a wrapper for the settings that includes the theme styles
                const settingsWrapper = document.createElement('div');
                settingsWrapper.className = 'autologin-settings-wrapper ' + themeClass;

                // Create the settings container
                const settingsContainer = document.createElement('div');
                settingsContainer.className = 'container autologin-settings-container ' + themeClass;

                // Create a body element wrapper for theme styling
                const bodyWrapper = document.createElement('div');
                bodyWrapper.className = 'theme-wrapper autologin-body-wrapper ' + themeClass;

                // Add CSS to the modal
                const styleElement = document.createElement('style');
                styleElement.textContent = settingsCSS;
                settingsWrapper.appendChild(styleElement);

                bodyWrapper.appendChild(settingsContainer);
                settingsWrapper.appendChild(bodyWrapper);

                // Function to close modal and restore body styles (CSP-compliant)
                function closeModal() {
                    if (modal.parentNode) {
                        const parentContainer = modal.parentNode;
                        parentContainer.removeChild(modal);

                        // If we created a frameset container, remove it too
                        if (parentContainer.id === 'autologin-frameset-container') {
                            parentContainer.parentNode.removeChild(parentContainer);
                        }

                        // Restore body scrolling
                        if (document.body) {
                            document.body.classList.remove('autologin-modal-open');
                        }
                    }
                    settingsPageOpen = false;
                }

                // Also add click outside to close functionality
                modal.onclick = function (event) {
                    if (event.target === modal) {
                        closeModal();
                    }
                };

                // Add ESC key to close functionality
                const escapeHandler = function (event) {
                    if (event.key === 'Escape') {
                        closeModal();
                        document.removeEventListener('keydown', escapeHandler);
                    }
                };
                document.addEventListener('keydown', escapeHandler);

                // Add settings content
                settingsContainer.innerHTML =
                    '<h1>AutoLogin Multi-Device Settings</h1>' +
                    '<p class="autologin-intro-text">Manage the usernames and passwords for each device category. The script will try passwords in the order they are listed.</p>' +
                    '<div id="settings-form"></div>' +
                    '<div id="subnet-config-section">' +
                    '<div id="subnet-config-container"></div>' +
                    '</div>' +
                    '<div id="save-status"></div>' +
                    '<div class="autologin-button-row">' +
                    '<button id="reload-page-btn" class="autologin-action-btn autologin-action-btn-spacing">Reload Original Page</button>' +
                    '<button id="close-settings-btn" class="autologin-action-btn">Close Settings</button>' +
                    '</div>';

                modal.appendChild(settingsWrapper);

                // Simple approach: Always append to documentElement (works for both normal pages and framesets)
                // For framesets, we create a wrapper div that acts as our "body"
                let targetContainer;

                if (!document.body || document.body.tagName === 'FRAMESET') {
                    console.log('⚠️ Frameset detected - creating overlay container');
                    // Create a full-screen overlay div that will hold our modal
                    targetContainer = document.createElement('div');
                    targetContainer.id = 'autologin-frameset-container';
                    targetContainer.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 999999; pointer-events: none;';
                    document.documentElement.appendChild(targetContainer);
                    // Modal itself should capture pointer events
                    modal.style.pointerEvents = 'auto';
                } else {
                    targetContainer = document.body;
                }

                targetContainer.appendChild(modal);

                // Ensure modal is visible and page is scrolled to top
                window.scrollTo(0, 0);
                if (document.documentElement) {
                    document.documentElement.scrollTop = 0;
                }
                if (document.body) {
                    document.body.scrollTop = 0;
                }

                // Prevent background scrolling while modal is open (CSP-compliant)
                if (document.body) {
                    document.body.classList.add('autologin-modal-open');
                }

                // Bulletproof array checker - works even if page JS overrides Array.isArray
                // This uses Object.prototype.toString which is virtually impossible to fake
                const isRealArray = function (obj) {
                    return Object.prototype.toString.call(obj) === '[object Array]';
                };

                // Now populate the settings form - NO cross-context issues since we stayed in same document!
                const settingsForm = document.getElementById('settings-form');
                const saveStatus = document.getElementById('save-status');
                const subnetConfigContainer = document.getElementById('subnet-config-container');

                // Using global DEVICE_CATEGORIES

                // Add dark mode setting
                const DARK_MODE_OPTIONS = [
                    { value: 'system', label: 'System Default' },
                    { value: 'light', label: 'Light Mode' },
                    { value: 'dark', label: 'Dark Mode' }
                ];

                // Password management functions (hoisted before loadSettings)
                function showSaveStatus(message) {
                    saveStatus.textContent = message;
                    saveStatus.className = 'success autologin-visible';
                    setTimeout(() => {
                        saveStatus.classList.remove('autologin-visible');
                    }, 3000);
                }

                function renderPasswords(listElement, categoryKey, passwords, pairs = []) {
                    listElement.innerHTML = '';

                    // Defensive: Handle corrupted data (arrays saved as strings)
                    if (!isRealArray(passwords)) {
                        if (typeof passwords === 'string') {
                            try {
                                const parsed = JSON.parse(passwords);
                                if (isRealArray(parsed)) {
                                    passwords = parsed;
                                } else {
                                    passwords = [];
                                }
                            } catch (e) {
                                passwords = [];
                            }
                        } else {
                            passwords = [];
                        }
                    }
                    if (!isRealArray(pairs)) {
                        if (typeof pairs === 'string') {
                            try {
                                const parsed = JSON.parse(pairs);
                                if (isRealArray(parsed)) {
                                    pairs = parsed;
                                } else {
                                    pairs = [];
                                }
                            } catch (e) {
                                pairs = [];
                            }
                        } else {
                            pairs = [];
                        }
                    }

                    // Render regular passwords
                    passwords.forEach((password, index) => {
                        const li = document.createElement('li');
                        const label = document.createElement('span');
                        label.textContent = 'Password: ' + password;
                        const deleteBtn = document.createElement('button');
                        deleteBtn.className = 'delete-btn';
                        deleteBtn.textContent = 'Delete';
                        deleteBtn.dataset.type = 'password';
                        deleteBtn.dataset.index = String(index);
                        li.append(label, document.createTextNode(' '), deleteBtn);
                        listElement.appendChild(li);
                    });

                    // Render username:password pairs
                    pairs.forEach((pair, index) => {
                        const li = document.createElement('li');
                        const label = document.createElement('span');
                        label.textContent = 'Pair: ' + pair.username + ':' + pair.password;
                        const deleteBtn = document.createElement('button');
                        deleteBtn.className = 'delete-btn';
                        deleteBtn.textContent = 'Delete';
                        deleteBtn.dataset.type = 'pair';
                        deleteBtn.dataset.index = String(index);
                        li.append(label, document.createTextNode(' '), deleteBtn);
                        listElement.appendChild(li);
                    });

                    listElement.querySelectorAll('.delete-btn').forEach(button => {
                        button.addEventListener('click', (e) => {
                            const type = e.target.dataset.type;
                            const index = parseInt(e.target.dataset.index, 10);
                            if (type === 'password') {
                                deletePassword(categoryKey, index);
                            } else if (type === 'pair') {
                                deleteUsernamePasswordPair(categoryKey, index);
                            }
                        });
                    });
                }

                async function addPassword(categoryKey) {
                    const usernameInput = document.getElementById('username-' + categoryKey);
                    const passwordInput = document.getElementById('password-' + categoryKey);
                    const newPassword = passwordInput.value;

                    let savedData = await SecureStorage.get(categoryKey);
                    debugLog('🔍 Retrieved data for ' + categoryKey);

                    if (!savedData) {
                        savedData = { username: DEVICE_CATEGORIES[categoryKey].username, passwords: [], pairs: [] };
                    }

                    // AUTO-REPAIR: Fix stringified arrays (double-stringification bug)
                    if (savedData.passwords && typeof savedData.passwords === 'string') {
                        try {
                            savedData.passwords = JSON.parse(savedData.passwords);
                            console.warn('🔧 Repaired stringified passwords array');
                        } catch (e) {
                            savedData.passwords = [];
                            console.error('❌ Failed to parse passwords - resetting to []');
                        }
                    }
                    if (savedData.pairs && typeof savedData.pairs === 'string') {
                        try {
                            savedData.pairs = JSON.parse(savedData.pairs);
                            console.warn('🔧 Repaired stringified pairs array');
                        } catch (e) {
                            savedData.pairs = [];
                            console.error('❌ Failed to parse pairs - resetting to []');
                        }
                    }

                    if (usernameInput) {
                        savedData.username = usernameInput.value || DEVICE_CATEGORIES[categoryKey].username;
                    }

                    if (newPassword && typeof newPassword === 'string' && newPassword.trim().length > 0) {
                        if (!savedData.passwords) savedData.passwords = [];

                        // Diagnostics never print the passwords themselves
                        debugLog('🔍 passwords: type=' + typeof savedData.passwords + ', isArray=' + Array.isArray(savedData.passwords));

                        if (!isRealArray(savedData.passwords)) {
                            console.error('❌ FAILED: passwords is not an array! Resetting to []');
                            savedData.passwords = [];
                        }
                        const trimmedPassword = newPassword.trim();
                        if (!savedData.passwords.includes(trimmedPassword)) {
                            savedData.passwords.push(trimmedPassword);
                            await SecureStorage.set(categoryKey, savedData);
                            const passwordList = document.getElementById('password-list-' + categoryKey);
                            renderPasswords(passwordList, categoryKey, savedData.passwords, savedData.pairs || []);
                            passwordInput.value = '';
                            showSaveStatus('Password added!');
                        } else {
                            showSaveStatus('Password already exists!');
                        }
                    } else {
                        showSaveStatus('Please enter a valid password!');
                    }
                }

                async function deletePassword(categoryKey, index) {
                    let savedData = await SecureStorage.get(categoryKey);

                    // AUTO-REPAIR: Fix stringified arrays
                    if (savedData && savedData.passwords && typeof savedData.passwords === 'string') {
                        try {
                            savedData.passwords = JSON.parse(savedData.passwords);
                            console.warn('🔧 Repaired stringified passwords array in deletePassword');
                        } catch (e) {
                            savedData.passwords = [];
                        }
                    }
                    if (savedData && savedData.pairs && typeof savedData.pairs === 'string') {
                        try {
                            savedData.pairs = JSON.parse(savedData.pairs);
                        } catch (e) {
                            savedData.pairs = [];
                        }
                    }

                    if (savedData && savedData.passwords) {
                        // Defensive: Ensure passwords is an array before splice
                        if (!isRealArray(savedData.passwords)) {
                            console.error('❌ Cannot delete - passwords is not an array:', typeof savedData.passwords);
                            savedData.passwords = [];
                        } else {
                            savedData.passwords.splice(index, 1);
                        }
                        await SecureStorage.set(categoryKey, savedData);
                        const passwordList = document.getElementById('password-list-' + categoryKey);
                        renderPasswords(passwordList, categoryKey, savedData.passwords || [], savedData.pairs || []);
                        showSaveStatus('Password deleted!');
                    }
                }

                async function addUsernamePasswordPair(categoryKey) {
                    // Modal version uses single input field with "username:password" format
                    const pairInput = document.getElementById('pair-' + categoryKey);
                    const pairValue = pairInput.value;

                    if (pairValue && pairValue.includes(':')) {
                        const [newUsername, newPassword] = pairValue.split(':');

                        if (newUsername && newPassword) {
                            let savedData = await SecureStorage.get(categoryKey);
                            if (!savedData) {
                                savedData = { username: DEVICE_CATEGORIES[categoryKey].username, passwords: [], pairs: [] };
                            }
                            if (!savedData.pairs) savedData.pairs = [];
                            // Defensive: Ensure pairs is an array
                            if (!isRealArray(savedData.pairs)) {
                                console.error('CRITICAL: savedData.pairs is not an array! type=' + typeof savedData.pairs);
                                savedData.pairs = [];
                            }

                            const pairExists = savedData.pairs.some(p => p.username === newUsername && p.password === newPassword);
                            if (!pairExists) {
                                savedData.pairs.push({ username: newUsername, password: newPassword });
                                await SecureStorage.set(categoryKey, savedData);
                                const passwordList = document.getElementById('password-list-' + categoryKey);
                                renderPasswords(passwordList, categoryKey, savedData.passwords || [], savedData.pairs);
                                pairInput.value = '';
                                showSaveStatus('Username:Password pair added!');
                            } else {
                                showSaveStatus('This pair already exists!');
                            }
                        } else {
                            showSaveStatus('Invalid format - use username:password');
                        }
                    } else {
                        showSaveStatus('Invalid format - use username:password');
                    }
                }

                async function deleteUsernamePasswordPair(categoryKey, index) {
                    let savedData = await SecureStorage.get(categoryKey);

                    // AUTO-REPAIR: Fix stringified arrays
                    if (savedData && savedData.passwords && typeof savedData.passwords === 'string') {
                        try {
                            savedData.passwords = JSON.parse(savedData.passwords);
                        } catch (e) {
                            savedData.passwords = [];
                        }
                    }
                    if (savedData && savedData.pairs && typeof savedData.pairs === 'string') {
                        try {
                            savedData.pairs = JSON.parse(savedData.pairs);
                            console.warn('🔧 Repaired stringified pairs array in deleteUsernamePasswordPair');
                        } catch (e) {
                            savedData.pairs = [];
                        }
                    }

                    if (savedData && savedData.pairs) {
                        // Defensive: Ensure pairs is an array before splice
                        if (!isRealArray(savedData.pairs)) {
                            console.error('❌ Cannot delete - pairs is not an array:', typeof savedData.pairs);
                            savedData.pairs = [];
                        } else {
                            savedData.pairs.splice(index, 1);
                        }
                        await SecureStorage.set(categoryKey, savedData);
                        const passwordList = document.getElementById('password-list-' + categoryKey);
                        renderPasswords(passwordList, categoryKey, savedData.passwords || [], savedData.pairs || []);
                        showSaveStatus('Pair deleted!');
                    }
                }

                async function loadSettings() {
                    // Helper function to create collapsible category
                    function createCollapsibleCategory(title, isExpanded = false) {
                        const categoryDiv = document.createElement('div');
                        categoryDiv.className = 'device-category';

                        const headerDiv = document.createElement('div');
                        headerDiv.className = 'category-header' + (isExpanded ? '' : ' collapsed');
                        headerDiv.innerHTML = `
                    <span>${title}</span>
                    <span class="toggle-icon">▼</span>
                `;

                        const contentDiv = document.createElement('div');
                        contentDiv.className = 'category-content' + (isExpanded ? '' : ' collapsed');

                        headerDiv.onclick = function () {
                            headerDiv.classList.toggle('collapsed');
                            contentDiv.classList.toggle('collapsed');
                        };

                        categoryDiv.appendChild(headerDiv);
                        categoryDiv.appendChild(contentDiv);

                        return { categoryDiv, contentDiv };
                    }

                    // Add section heading for Theme Settings
                    const themeHeading = document.createElement('div');
                    themeHeading.className = 'section-heading';
                    themeHeading.textContent = 'General Settings';
                    settingsForm.appendChild(themeHeading);

                    // Add dark mode setting first (expanded by default)
                    const { categoryDiv: darkModeDiv, contentDiv: darkModeContent } = createCollapsibleCategory('Theme Settings', true);

                    const currentDarkMode = await GM_getValue('darkModeSetting', 'system');

                    let optionsHtml = '';
                    DARK_MODE_OPTIONS.forEach(option => {
                        const selected = option.value === currentDarkMode ? 'selected' : '';
                        optionsHtml += '<option value="' + option.value + '" ' + selected + '>' + option.label + '</option>';
                    });

                    darkModeContent.innerHTML =
                        '<label for="dark-mode-select-modal">Preferred Theme</label>' +
                        '<select id="dark-mode-select-modal">' +
                        optionsHtml +
                        '</select>' +
                        '<p class="theme-note">Note: Theme toggle is supported on Wave devices (MLO5/MLO6) and Ubiquiti gen3 devices (AF60, AF60-LR).</p>';

                    settingsForm.appendChild(darkModeDiv);

                    // Add event listener for dark mode selection
                    document.getElementById('dark-mode-select-modal').addEventListener('change', async function () {
                        await GM_setValue('darkModeSetting', this.value);
                        showSaveStatus('Theme preference saved!');
                    });

                    // Add Debug Mode setting (expanded by default for easy access)
                    const { categoryDiv: debugDiv, contentDiv: debugContent } = createCollapsibleCategory('Debug Settings', true);

                    const currentDebugMode = await GM_getValue('debugMode', false);

                    debugContent.innerHTML =
                        '<div style="margin-bottom: 1rem;">' +
                        '<label style="display: flex; align-items: center; cursor: pointer;">' +
                        '<input type="checkbox" id="debug-mode-enabled" style="margin-right: 0.5rem;">' +
                        '<span style="font-weight: bold;">Enable Console Debug Logging</span>' +
                        '</label>' +
                        '<p class="autologin-note-text-small" style="margin-top: 0.5rem; margin-left: 1.5rem; color: #888;">When enabled, detailed debug messages will be logged to the browser console. Useful for troubleshooting device detection and adding new device support.</p>' +
                        '</div>' +
                        '<p class="autologin-note-text-small" style="color: #ff9800;">⚠️ Note: You must reload the page after changing this setting for it to take effect.</p>';

                    settingsForm.appendChild(debugDiv);

                    // Load and set debug mode toggle state
                    document.getElementById('debug-mode-enabled').checked = currentDebugMode;

                    // Add event listener for debug mode toggle
                    document.getElementById('debug-mode-enabled').addEventListener('change', async function () {
                        await GM_setValue('debugMode', this.checked);
                        if (this.checked) {
                            showSaveStatus('✅ Debug mode enabled - reload page to see debug logs');
                        } else {
                            showSaveStatus('✅ Debug mode disabled - reload page to apply');
                        }
                    });

                    // Add Master Password section
                    const isPasswordConfigured = await MasterPasswordManager.isConfigured();
                    if (isPasswordConfigured) {
                        const { categoryDiv: passwordDiv, contentDiv: passwordContent } = createCollapsibleCategory('Security Settings', false);

                        passwordContent.innerHTML =
                            '<p class="autologin-note-text" style="margin-bottom: 1rem;">🔐 Your credentials are encrypted with AES-256 encryption. Change your master password here if needed.</p>' +
                            '<label for="current-master-password">Current Master Password</label>' +
                            '<input type="password" id="current-master-password" placeholder="Enter current password">' +
                            '<label for="new-master-password">New Master Password</label>' +
                            '<input type="password" id="new-master-password" placeholder="Enter new password (min 8 characters)">' +
                            '<label for="confirm-master-password">Confirm New Password</label>' +
                            '<input type="password" id="confirm-master-password" placeholder="Confirm new password">' +
                            '<button id="change-master-password-btn" style="margin-top: 1rem;">Change Master Password</button>' +
                            '<p class="autologin-note-text-small" style="margin-top: 1rem; color: #888;">⚠️ Note: Changing your master password will re-encrypt all stored credentials. Make sure to remember your new password!</p>' +
                            '<hr style="margin: 1.5rem 0; border: none; border-top: 1px solid rgba(128, 128, 128, 0.3);">' +
                            '<p class="autologin-note-text" style="margin-bottom: 1rem;">🔒 Session Management</p>' +
                            '<div style="margin-bottom: 1rem;">' +
                            '<label style="display: flex; align-items: center; cursor: pointer;">' +
                            '<input type="checkbox" id="auto-lock-enabled" style="margin-right: 0.5rem;">' +
                            '<span>Enable automatic lock after 5 minutes of inactivity</span>' +
                            '</label>' +
                            '<p class="autologin-note-text-small" style="margin-top: 0.5rem; margin-left: 1.5rem; color: #888;">When enabled, credentials automatically lock after 5 minutes of no script activity. When disabled, session remains active until browser closes or manual lock.</p>' +
                            '</div>' +
                            '<button id="lock-credentials-btn" class="autologin-action-btn" style="background-color: #e74c3c; margin-top: 0.5rem;">🔒 Lock Credentials Now</button>' +
                            '<p class="autologin-note-text-small" style="margin-top: 0.75rem; color: #888;">Use manual lock button when leaving your desk or ending your session</p>';

                        settingsForm.appendChild(passwordDiv);

                        // Add event listener for change password button
                        document.getElementById('change-master-password-btn').addEventListener('click', async function () {
                            const currentPassword = document.getElementById('current-master-password').value;
                            const newPassword = document.getElementById('new-master-password').value;
                            const confirmPassword = document.getElementById('confirm-master-password').value;

                            if (!currentPassword || !newPassword || !confirmPassword) {
                                showSaveStatus('❌ All fields are required');
                                return;
                            }

                            if (newPassword !== confirmPassword) {
                                showSaveStatus('❌ New passwords do not match');
                                return;
                            }

                            if (newPassword.length < 8) {
                                showSaveStatus('❌ New password must be at least 8 characters');
                                return;
                            }

                            const button = this;
                            button.disabled = true;
                            button.textContent = 'Changing password...';

                            try {
                                await MasterPasswordManager.change(currentPassword, newPassword);
                                showSaveStatus('✅ Master password changed successfully!');

                                // Clear input fields
                                document.getElementById('current-master-password').value = '';
                                document.getElementById('new-master-password').value = '';
                                document.getElementById('confirm-master-password').value = '';
                            } catch (e) {
                                showSaveStatus('❌ ' + e.message);
                            } finally {
                                button.disabled = false;
                                button.textContent = 'Change Master Password';
                            }
                        });

                        // Load and set auto-lock toggle state
                        const autoLockEnabled = await GM_getValue('autoLockEnabled', true); // Default to enabled (secure)
                        document.getElementById('auto-lock-enabled').checked = autoLockEnabled;

                        // Add event listener for auto-lock toggle
                        document.getElementById('auto-lock-enabled').addEventListener('change', async function () {
                            await GM_setValue('autoLockEnabled', this.checked);
                            if (this.checked) {
                                showSaveStatus('✅ Auto-lock enabled - session expires after 5 minutes of inactivity');
                            } else {
                                showSaveStatus('✅ Auto-lock disabled - session remains active until browser closes or manual lock');
                            }
                        });

                        // Add event listener for lock credentials button
                        document.getElementById('lock-credentials-btn').addEventListener('click', async function () {
                            if (confirm('Lock credentials? You will need to enter your master password on the next device visit.')) {
                                await SessionManager.clearSession();
                                showSaveStatus('✅ Credentials locked! Password required on next use.');

                                // Optionally close settings and reload page
                                setTimeout(() => {
                                    window.location.reload();
                                }, 1500);
                            }
                        });
                    }

                    // Friendly display names for device categories
                    const CATEGORY_DISPLAY_NAMES = {
                        'Wave': 'Ubiquiti Wave',
                        'UBNT_INFRA': 'Ubiquiti Infrastructure',
                        'UBNT_CUSTOMER': 'Ubiquiti Customer',
                        'MIMOSA_INFRA': 'Mimosa Infrastructure',
                        'MIMOSA_CUSTOMER': 'Mimosa Customer',
                        'CAMBIUM_INFRA': 'Cambium Infrastructure',
                        'CAMBIUM_CUSTOMER': 'Cambium Customer',
                        'VSOL_INFRA': 'VSol Infrastructure',
                        'VSOL_CUSTOMER': 'VSol Customer',
                        'BaiCells': 'BaiCells/Abit enodeB',
                        'BaiCellsCPE': 'BaiCells CPE',
                        'BlinQ': 'BlinQ enodeB',
                        'Netonix': 'Netonix Switches',
                        'ExtremeEXOS': 'Extreme Networks EXOS',
                        'Aviat': 'Aviat Networks',
                        'Tarana': 'Tarana Wireless',
                        'Mikrotik': 'MikroTik RouterOS',
                        'MikrotikSwOS': 'MikroTik SwOS',
                        'Cisco': 'Cisco',
                        'ArubaCX': 'ArubaOS CX Switches',
                        'LANCOM_LCOS': 'LANCOM LCOS',
                        'TRENDnet': 'TRENDnet Switches',
                        'TendaSwitch': 'Tenda Switches',
                        'DrayTekVigorOS': 'DrayTek VigorOS',
                        'LinksysVelop': 'Linksys Routers',
                        'NetComm3G4G': 'NetComm 3G/4G Routers',
                        'CudyRouter': 'Cudy Routers',
                        'FortiGate': 'Fortinet FortiGate',
                        'SophosXG': 'Sophos XG Firewall',
                        'SonicWallSonicOS': 'SonicWall SonicOS',
                        'CheckPointGaia': 'Check Point Gaia',
                        'PeplinkFusionHub': 'Peplink FusionHub',
                        'ONOS': 'ONOS',
                        'NextEPC': 'NextEPC / Open5gs',
                        'TPLinkOmada': 'TP-Link Omada',
                        'TPLinkPharOS': 'TP-Link PharOS',
                        'RuckusSmartZone': 'Ruckus SmartZone',
                        'ProxmoxVE': 'Proxmox VE',
                        'VMwareESXi': 'VMware ESXi',
                        'OpenMediaVault': 'openmediavault',
                        'TrueNAS': 'TrueNAS (Community/SCALE)',
                        'SynologyDSM': 'Synology DSM',
                        'Unraid': 'Unraid',
                        'HPiLO': 'HP iLO',
                        'DellIDRAC': 'Dell iDRAC',
                        'SuperMicroIPMI': 'SuperMicro IPMI',
                        'JunosJWeb': 'Junos OS J-Web',
                        'OpenWRT': 'OpenWRT (LuCI)',
                        'OPNsense': 'OPNsense',
                        'pfSense': 'pfSense',
                        'SchneiderUPS': 'Schneider Electric Smart-UPS',
                        'VSOL_WIFI_ROUTER': 'VSol WiFi Routers'
                    };

                    // Helper function to toggle device category and update visual state
                    async function toggleDeviceCategory(categoryKey, enabled, categoryDiv, credentialsWrapper) {
                        const categoryConfig = await GM_getValue('device_categories_enabled', {});
                        if (!categoryConfig[categoryKey]) {
                            categoryConfig[categoryKey] = {};
                        }
                        categoryConfig[categoryKey].enabled = enabled;
                        await GM_setValue('device_categories_enabled', categoryConfig);

                        // Update visual feedback
                        if (enabled) {
                            credentialsWrapper.style.opacity = '1';
                            credentialsWrapper.style.pointerEvents = 'auto';
                            categoryDiv.classList.remove('device-category-disabled');
                        } else {
                            credentialsWrapper.style.opacity = '0.5';
                            credentialsWrapper.style.pointerEvents = 'none';
                            categoryDiv.classList.add('device-category-disabled');
                        }

                        const displayName = CATEGORY_DISPLAY_NAMES[categoryKey] || categoryKey;
                        const message = enabled
                            ? `${displayName} enabled!`
                            : `${displayName} disabled - script will skip this device type`;
                        showSaveStatus(message);
                    }

                    // Add section heading for Device Credentials
                    const deviceHeading = document.createElement('div');
                    deviceHeading.className = 'section-heading';
                    deviceHeading.textContent = 'Device Credentials';
                    settingsForm.appendChild(deviceHeading);

                    // Load device category config before rendering
                    const deviceCategoryConfig = await GM_getValue('device_categories_enabled', {});

                    // Load device category settings
                    for (const key in DEVICE_CATEGORIES) {
                        const category = DEVICE_CATEGORIES[key];
                        let savedData = await SecureStorage.get(key);
                        if (!savedData) {
                            // Use defaults if no data exists
                            savedData = { username: category.username, passwords: category.defaultPasswords || [], pairs: [] };
                        }

                        // Create collapsible category (collapsed by default)
                        const displayName = CATEGORY_DISPLAY_NAMES[key] || key.replace(/_/g, ' ');
                        const { categoryDiv, contentDiv } = createCollapsibleCategory(displayName, false);

                        // Check if category is enabled
                        const isEnabled = deviceCategoryConfig[key]?.enabled !== false;

                        // Add enable/disable checkbox at the top
                        const enableCheckboxContainer = document.createElement('div');
                        enableCheckboxContainer.className = 'device-category-enable-container';
                        enableCheckboxContainer.style.marginBottom = '1rem';
                        enableCheckboxContainer.style.padding = '0.75rem';
                        enableCheckboxContainer.style.backgroundColor = 'rgba(0, 123, 255, 0.1)';
                        enableCheckboxContainer.style.borderRadius = '4px';
                        enableCheckboxContainer.style.border = '1px solid rgba(0, 123, 255, 0.3)';

                        const enableCheckbox = document.createElement('input');
                        enableCheckbox.type = 'checkbox';
                        enableCheckbox.id = 'enable-category-' + key;
                        enableCheckbox.checked = isEnabled;
                        enableCheckbox.className = 'autologin-model-checkbox';
                        enableCheckbox.style.marginRight = '0.5rem';

                        const enableLabel = document.createElement('label');
                        enableLabel.htmlFor = enableCheckbox.id;
                        enableLabel.className = 'autologin-model-checkbox-label';
                        enableLabel.style.fontWeight = 'bold';
                        enableLabel.style.cursor = 'pointer';

                        const enableLabelText = document.createElement('span');
                        enableLabelText.textContent = 'Enable automatic login for this device type';
                        enableLabelText.style.fontSize = '0.95rem';

                        enableLabel.appendChild(enableCheckbox);
                        enableLabel.appendChild(enableLabelText);
                        enableCheckboxContainer.appendChild(enableLabel);

                        // Add description
                        const enableDesc = document.createElement('p');
                        enableDesc.className = 'autologin-note-text-small';
                        enableDesc.style.marginTop = '0.5rem';
                        enableDesc.style.marginBottom = '0';
                        enableDesc.style.marginLeft = '1.5rem';
                        enableDesc.textContent = 'When disabled, the script will completely skip detection and login attempts for this device type.';
                        enableCheckboxContainer.appendChild(enableDesc);

                        contentDiv.appendChild(enableCheckboxContainer);

                        // Create content wrapper for credential fields
                        const credentialsWrapper = document.createElement('div');
                        credentialsWrapper.className = 'credentials-content-wrapper';

                        // Special handling for MIMOSA devices - no username field (hardcoded as "configure")
                        if (key === 'MIMOSA_INFRA' || key === 'MIMOSA_CUSTOMER') {
                            credentialsWrapper.innerHTML =
                                '<p class="autologin-note-text">Note: Mimosa radios use a fixed username "configure" - only password is needed.</p>' +
                                '<label for="password-' + key + '">Add New Password</label>' +
                                '<input type="password" id="password-' + key + '" placeholder="Enter new password">' +
                                '<button id="add-btn-' + key + '">Add Password</button>' +
                                '<ul class="password-list" id="password-list-' + key + '"></ul>';
                        } else {
                            credentialsWrapper.innerHTML =
                                '<label for="username-' + key + '">Default Username</label>' +
                                '<input type="text" id="username-' + key + '" value="' + savedData.username + '">' +
                                '<label for="password-' + key + '">Add New Password (uses default username)</label>' +
                                '<input type="password" id="password-' + key + '" placeholder="Enter new password">' +
                                '<button id="add-btn-' + key + '">Add Password</button>' +
                                '<label for="pair-' + key + '">Or add Username:Password pair</label>' +
                                '<input type="text" id="pair-' + key + '" placeholder="username:password">' +
                                '<button id="add-pair-btn-' + key + '">Add Pair</button>' +
                                '<ul class="password-list" id="password-list-' + key + '"></ul>';
                        }

                        // Special handling for Linksys Velop - add SmartWiFi toggle and credentials
                        if (key === 'LinksysVelop') {
                            const useSmartWiFi = await GM_getValue('LinksysVelop_useSmartWiFi', false);
                            const smartWiFiData = await GM_getValue('LinksysVelop_smartwifi', { email: '', password: '' });

                            const smartWiFiSection = document.createElement('div');
                            smartWiFiSection.className = 'linksys-smartwifi-section autologin-subsection';
                            smartWiFiSection.style.marginTop = '1.5rem';
                            smartWiFiSection.style.paddingTop = '1.5rem';
                            smartWiFiSection.style.borderTop = '1px solid #dee2e6';

                            smartWiFiSection.innerHTML =
                                '<h3 class="autologin-subheading">SmartWiFi Cloud Login</h3>' +
                                '<label class="autologin-model-checkbox-label" style="display: flex; align-items: center; margin-bottom: 1rem;">' +
                                '<input type="checkbox" id="linksys-use-smartwifi" class="autologin-model-checkbox" ' + (useSmartWiFi ? 'checked' : '') + ' style="margin-right: 0.5rem;">' +
                                '<span>Use SmartWiFi Cloud Login (instead of local account)</span>' +
                                '</label>' +
                                '<div id="smartwifi-credentials" class="autologin-subsection-content" style="' + (useSmartWiFi ? '' : 'display: none;') + '">' +
                                '<label for="smartwifi-email">SmartWiFi Email</label>' +
                                '<input type="email" id="smartwifi-email" value="' + (smartWiFiData.email || '') + '" placeholder="your.email@example.com">' +
                                '<label for="smartwifi-password">SmartWiFi Password</label>' +
                                '<input type="password" id="smartwifi-password" value="' + (smartWiFiData.password || '') + '" placeholder="Your SmartWiFi password">' +
                                '<button id="save-smartwifi-btn" style="margin-top: 0.75rem;">Save SmartWiFi Credentials</button>' +
                                '</div>' +
                                '<p class="autologin-note-text-small" style="margin-top: 1rem;">' +
                                '<strong>Note:</strong> Regular passwords above are for Linksys Now models (password-only). ' +
                                'Username:Password pairs are for local account login on SmartWiFi models. ' +
                                'SmartWiFi credentials are for cloud login on SmartWiFi models.' +
                                '</p>';

                            credentialsWrapper.appendChild(smartWiFiSection);
                        }

                        contentDiv.appendChild(credentialsWrapper);

                        // Apply initial visual state based on enabled/disabled
                        if (!isEnabled) {
                            credentialsWrapper.style.opacity = '0.5';
                            credentialsWrapper.style.pointerEvents = 'none';
                            categoryDiv.classList.add('device-category-disabled');
                        }

                        // Add event listener to enable/disable checkbox
                        enableCheckbox.addEventListener('change', async function () {
                            await toggleDeviceCategory(key, this.checked, categoryDiv, credentialsWrapper);
                        });

                        settingsForm.appendChild(categoryDiv);

                        const passwordList = document.getElementById('password-list-' + key);
                        renderPasswords(passwordList, key, savedData.passwords || [], savedData.pairs || []);

                        document.getElementById('add-btn-' + key).addEventListener('click', () => addPassword(key));
                        // Only add pair button listener if not Mimosa (no pairs for password-only devices)
                        if (key !== 'MIMOSA_INFRA' && key !== 'MIMOSA_CUSTOMER') {
                            document.getElementById('add-pair-btn-' + key).addEventListener('click', () => addUsernamePasswordPair(key));
                        }

                        // Add event listeners for Linksys SmartWiFi toggle and credentials
                        if (key === 'LinksysVelop') {
                            const toggleCheckbox = document.getElementById('linksys-use-smartwifi');
                            const credentialsDiv = document.getElementById('smartwifi-credentials');

                            toggleCheckbox.addEventListener('change', async function () {
                                await GM_setValue('LinksysVelop_useSmartWiFi', this.checked);
                                credentialsDiv.style.display = this.checked ? '' : 'none';
                                showSaveStatus('SmartWiFi mode ' + (this.checked ? 'enabled' : 'disabled'));
                            });

                            document.getElementById('save-smartwifi-btn').addEventListener('click', async function () {
                                const email = document.getElementById('smartwifi-email').value;
                                const password = document.getElementById('smartwifi-password').value;

                                if (!email || !password) {
                                    showSaveStatus('Please enter both email and password');
                                    return;
                                }

                                await GM_setValue('LinksysVelop_smartwifi', {
                                    email: email,
                                    password: password
                                });
                                showSaveStatus('SmartWiFi credentials saved!');
                            });
                        }

                        // Add customer device models section for UBNT_CUSTOMER
                        if (key === 'UBNT_CUSTOMER') {
                            const customerModelsDiv = document.createElement('div');
                            customerModelsDiv.className = 'autologin-models-section';

                            customerModelsDiv.innerHTML =
                                '<h3 class="autologin-subheading">Supported Customer Device Models</h3>' +
                                '<p class="autologin-note-text-small">Enable/disable automatic detection for specific customer models. Note: M-series radios are not supported due to identical login pages.</p>' +
                                '<div id="ubnt-customer-models-list"></div>';

                            credentialsWrapper.appendChild(customerModelsDiv);

                            // Load and render customer models as checkboxes
                            const customerModels = await GM_getValue('UBNT_CUSTOMER_KEYWORDS', SUPPORTED_UBNT_CUSTOMER_MODELS);
                            renderUbntCustomerModels(customerModels);
                        }

                        // Add customer models section for MIMOSA_CUSTOMER
                        if (key === 'MIMOSA_CUSTOMER') {
                            const mimosaCustomerDiv = document.createElement('div');
                            mimosaCustomerDiv.className = 'autologin-models-section';

                            mimosaCustomerDiv.innerHTML =
                                '<h3 class="autologin-subheading">Supported Customer Radio Models</h3>' +
                                '<p class="autologin-note-text-small">Enable/disable automatic detection for specific Mimosa customer radios (detection based on page title).</p>' +
                                '<div id="mimosa-customer-models-list"></div>';

                            credentialsWrapper.appendChild(mimosaCustomerDiv);

                            // Load and render Mimosa customer models as checkboxes
                            const mimosaCustomerModels = await GM_getValue('MIMOSA_CUSTOMER_MODELS', SUPPORTED_MIMOSA_CUSTOMER_MODELS);
                            renderMimosaCustomerModelsCheckboxes(mimosaCustomerModels);
                        }
                    }

                    // Add section heading for Credential Sharing
                    const shareHeading = document.createElement('div');
                    shareHeading.className = 'section-heading';
                    shareHeading.textContent = 'Share Credentials';
                    settingsForm.appendChild(shareHeading);

                    const { categoryDiv: shareDiv, contentDiv: shareContent } = createCollapsibleCategory('Import / Export Encrypted Credentials', false);
                    settingsForm.appendChild(shareDiv);

                    shareContent.innerHTML =
                        '<p class="autologin-note-text">Share selected device credentials as one encrypted file. The file is protected by a one-time passphrase that you send separately.</p>' +
                        '<h3 class="autologin-subheading">Export</h3>' +
                        '<label for="share-search">Filter device types</label>' +
                        '<input type="search" id="share-search" placeholder="Search device types">' +
                        '<div class="autologin-share-device-list" id="share-device-list"></div>' +
                        '<div class="autologin-share-toolbar">' +
                        '<button id="share-select-all">Select All</button>' +
                        '<button id="share-select-none">Select None</button>' +
                        '</div>' +
                        '<label for="share-passphrase">One-time passphrase (send this separately from the file)</label>' +
                        '<div class="autologin-share-passphrase-row">' +
                        '<input type="text" id="share-passphrase" readonly>' +
                        '<button id="share-passphrase-copy">Copy</button>' +
                        '<button id="share-passphrase-regen">Regenerate</button>' +
                        '</div>' +
                        '<button id="share-export-btn" style="margin-top: 1rem;">Export Encrypted File</button>' +
                        '<p class="autologin-note-text-small">Anyone with the file and this passphrase can read the credentials. Send them through different channels and delete the file when done.</p>' +
                        '<hr style="margin: 1.5rem 0; border: none; border-top: 1px solid rgba(128, 128, 128, 0.3);">' +
                        '<h3 class="autologin-subheading">Import</h3>' +
                        '<label for="share-import-file">Encrypted export file</label>' +
                        '<input type="file" id="share-import-file" accept=".json,application/json">' +
                        '<label for="share-import-passphrase">One-time passphrase</label>' +
                        '<input type="password" id="share-import-passphrase" placeholder="Enter the passphrase from the sender">' +
                        '<button id="share-preview-btn" style="margin-top: 1rem;">Decrypt &amp; Preview</button>' +
                        '<div id="share-import-preview"></div>' +
                        '<label id="share-replace-label" style="display: none; margin-top: 1rem;">' +
                        '<input type="checkbox" id="share-replace-existing"> Replace existing credentials for these device types' +
                        '</label>' +
                        '<button id="share-import-btn" style="display: none; margin-top: 1rem;">Import Credentials</button>';

                    const sharePassphraseInput = document.getElementById('share-passphrase');
                    const shareSearchInput = document.getElementById('share-search');
                    const shareDeviceList = document.getElementById('share-device-list');
                    const shareImportPreview = document.getElementById('share-import-preview');
                    const shareReplaceLabel = document.getElementById('share-replace-label');
                    const shareImportBtn = document.getElementById('share-import-btn');
                    let shareEntries = [];
                    let sharePreviewPayload = null;
                    let shareImportFile = null;

                    function refreshSharePassphrase() {
                        sharePassphraseInput.value = generateSharePassphrase();
                    }
                    refreshSharePassphrase();

                    function renderShareDeviceList() {
                        shareDeviceList.innerHTML = '';
                        const term = shareSearchInput.value.trim().toLowerCase();

                        if (!shareEntries.length) {
                            const empty = document.createElement('p');
                            empty.className = 'autologin-note-text-small';
                            empty.textContent = 'No stored credentials to share yet.';
                            shareDeviceList.appendChild(empty);
                            return;
                        }

                        const matching = shareEntries.filter(entry => {
                            const name = (CATEGORY_DISPLAY_NAMES[entry.key] || entry.key).toLowerCase();
                            return !term || name.includes(term);
                        });

                        if (!matching.length) {
                            const empty = document.createElement('p');
                            empty.className = 'autologin-note-text-small';
                            empty.textContent = 'No device types match that filter.';
                            shareDeviceList.appendChild(empty);
                            return;
                        }

                        for (const entry of matching) {
                            const row = document.createElement('label');
                            row.className = 'autologin-share-device-row';

                            const checkbox = document.createElement('input');
                            checkbox.type = 'checkbox';
                            checkbox.checked = entry.checked !== false;
                            checkbox.addEventListener('change', () => {
                                entry.checked = checkbox.checked;
                            });

                            const name = document.createElement('span');
                            name.textContent = CATEGORY_DISPLAY_NAMES[entry.key] || entry.key;

                            const count = document.createElement('span');
                            count.className = 'autologin-share-count';
                            const parts = [];
                            if (entry.passwords.length) parts.push(entry.passwords.length + ' password' + (entry.passwords.length === 1 ? '' : 's'));
                            if (entry.pairs.length) parts.push(entry.pairs.length + ' pair' + (entry.pairs.length === 1 ? '' : 's'));
                            if (entry.smartwifi) parts.push('SmartWiFi');
                            count.textContent = parts.join(', ');

                            row.appendChild(checkbox);
                            row.appendChild(name);
                            row.appendChild(count);
                            shareDeviceList.appendChild(row);
                        }
                    }

                    function setAllShareChecks(checked) {
                        const term = shareSearchInput.value.trim().toLowerCase();
                        for (const entry of shareEntries) {
                            const name = (CATEGORY_DISPLAY_NAMES[entry.key] || entry.key).toLowerCase();
                            if (!term || name.includes(term)) entry.checked = checked;
                        }
                        renderShareDeviceList();
                    }

                    shareEntries = await collectShareableCredentials();
                    renderShareDeviceList();

                    // Credentials edited above may have changed since this section rendered;
                    // refresh the picker whenever the section is opened.
                    const shareHeader = shareDiv.querySelector('.category-header');
                    if (shareHeader) {
                        shareHeader.addEventListener('click', async function () {
                            if (!shareHeader.classList.contains('collapsed')) {
                                shareEntries = await collectShareableCredentials();
                                renderShareDeviceList();
                            }
                        });
                    }

                    shareSearchInput.addEventListener('input', renderShareDeviceList);
                    document.getElementById('share-select-all').addEventListener('click', () => setAllShareChecks(true));
                    document.getElementById('share-select-none').addEventListener('click', () => setAllShareChecks(false));
                    document.getElementById('share-passphrase-regen').addEventListener('click', function () {
                        refreshSharePassphrase();
                        showSaveStatus('New one-time passphrase generated');
                    });

                    document.getElementById('share-passphrase-copy').addEventListener('click', async function () {
                        const text = sharePassphraseInput.value;
                        let copied = false;
                        try {
                            if (navigator.clipboard && navigator.clipboard.writeText) {
                                await navigator.clipboard.writeText(text);
                                copied = true;
                            }
                        } catch (e) {
                            // Clipboard API needs a secure context - fall back below.
                        }
                        if (!copied) {
                            sharePassphraseInput.removeAttribute('readonly');
                            sharePassphraseInput.select();
                            copied = document.execCommand('copy');
                            sharePassphraseInput.setAttribute('readonly', 'readonly');
                        }
                        showSaveStatus(copied
                            ? 'Passphrase copied - send it separately from the file'
                            : 'Copy the selected passphrase manually');
                    });

                    function downloadShareFile(file) {
                        const blob = new Blob([JSON.stringify(file, null, 2)], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
                        link.href = url;
                        link.download = 'autologin-credentials-' + stamp + '.json';
                        link.style.display = 'none';
                        settingsContainer.appendChild(link);
                        link.click();
                        link.remove();
                        setTimeout(() => URL.revokeObjectURL(url), 1000);
                    }

                    document.getElementById('share-export-btn').addEventListener('click', async function () {
                        const passphrase = sharePassphraseInput.value;
                        const selected = shareEntries.filter(entry => entry.checked !== false);
                        if (!selected.length) {
                            showSaveStatus('Select at least one device type to export');
                            return;
                        }

                        const button = this;
                        button.disabled = true;
                        try {
                            const devices = {};
                            for (const entry of selected) {
                                const data = await SecureStorage.get(entry.key);
                                if (!data) continue;
                                devices[entry.key] = {
                                    username: typeof data.username === 'string' ? data.username : '',
                                    passwords: Array.isArray(data.passwords) ? data.passwords : [],
                                    pairs: Array.isArray(data.pairs)
                                        ? data.pairs.map(p => ({ username: p.username, password: p.password }))
                                        : []
                                };
                                if (entry.key === 'LinksysVelop') {
                                    const smartwifi = await GM_getValue('LinksysVelop_smartwifi', null);
                                    if (smartwifi && (smartwifi.email || smartwifi.password)) {
                                        devices[entry.key].smartwifi = { email: smartwifi.email || '', password: smartwifi.password || '' };
                                    }
                                }
                            }
                            if (!Object.keys(devices).length) {
                                showSaveStatus('No credentials found for the selected device types');
                                return;
                            }
                            const scriptVersion = typeof GM_info !== 'undefined' && GM_info.script ? GM_info.script.version : 'unknown';
                            downloadShareFile(buildShareFile(devices, passphrase, scriptVersion));
                            showSaveStatus('Encrypted export downloaded - send the passphrase separately');
                        } catch (e) {
                            console.error('Credential export failed:', e);
                            showSaveStatus('Export failed: ' + e.message);
                        } finally {
                            button.disabled = false;
                        }
                    });

                    document.getElementById('share-import-file').addEventListener('change', function () {
                        shareImportFile = this.files && this.files[0] ? this.files[0] : null;
                        sharePreviewPayload = null;
                        shareImportPreview.innerHTML = '';
                        document.getElementById('share-replace-existing').checked = false;
                        shareReplaceLabel.style.display = 'none';
                        shareImportBtn.style.display = 'none';
                    });

                    function readFileAsText(file) {
                        return new Promise((resolve, reject) => {
                            const reader = new FileReader();
                            reader.onload = () => resolve(String(reader.result || ''));
                            reader.onerror = () => reject(new Error('Could not read the selected file.'));
                            reader.readAsText(file);
                        });
                    }

                    function renderShareImportPreview(payload) {
                        shareImportPreview.innerHTML = '';
                        const deviceKeys = Object.keys(payload.devices);

                        const intro = document.createElement('p');
                        intro.className = 'autologin-note-text-small';
                        intro.textContent = 'This file contains credentials for ' + deviceKeys.length +
                            ' device type' + (deviceKeys.length === 1 ? '' : 's') +
                            (payload.exportedAt ? ' (exported ' + payload.exportedAt + ')' : '') + ':';
                        shareImportPreview.appendChild(intro);

                        const list = document.createElement('ul');
                        list.className = 'autologin-share-preview-list';
                        for (const key of deviceKeys) {
                            const entry = payload.devices[key];
                            const parts = [];
                            if (entry.passwords.length) parts.push(entry.passwords.length + ' password' + (entry.passwords.length === 1 ? '' : 's'));
                            if (entry.pairs.length) parts.push(entry.pairs.length + ' pair' + (entry.pairs.length === 1 ? '' : 's'));
                            if (entry.smartwifi) parts.push('SmartWiFi');
                            const item = document.createElement('li');
                            item.textContent = (CATEGORY_DISPLAY_NAMES[key] || key) + ': ' + parts.join(', ');
                            list.appendChild(item);
                        }
                        shareImportPreview.appendChild(list);
                    }

                    document.getElementById('share-preview-btn').addEventListener('click', async function () {
                        if (!shareImportFile) {
                            showSaveStatus('Choose an export file first');
                            return;
                        }
                        const passphrase = document.getElementById('share-import-passphrase').value;
                        if (!normalizeSharePassphrase(passphrase)) {
                            showSaveStatus('Enter the one-time passphrase');
                            return;
                        }

                        const button = this;
                        button.disabled = true;
                        try {
                            const text = await readFileAsText(shareImportFile);
                            const file = parseShareFile(text);
                            const payload = decryptShareFile(file, passphrase);
                            sharePreviewPayload = payload;
                            renderShareImportPreview(payload);
                            shareReplaceLabel.style.display = '';
                            shareImportBtn.style.display = '';
                        } catch (e) {
                            sharePreviewPayload = null;
                            shareImportPreview.innerHTML = '';
                            shareReplaceLabel.style.display = 'none';
                            shareImportBtn.style.display = 'none';
                            showSaveStatus(e.message);
                        } finally {
                            button.disabled = false;
                        }
                    });

                    document.getElementById('share-import-btn').addEventListener('click', async function () {
                        if (!sharePreviewPayload) return;
                        const replaceExisting = document.getElementById('share-replace-existing').checked;
                        const importedKeys = Object.keys(sharePreviewPayload.devices);

                        if (replaceExisting) {
                            const names = importedKeys.map(key => CATEGORY_DISPLAY_NAMES[key] || key).join(', ');
                            if (!confirm('Replace the stored credentials for these device types?\n\n' + names + '\n\nThis cannot be undone.')) {
                                return;
                            }
                        }

                        const button = this;
                        button.disabled = true;
                        try {
                            const summary = await applySharedCredentials(sharePreviewPayload.devices, replaceExisting);
                            showSaveStatus('Import complete: ' + summary.added + ' new, ' + summary.updated + ' updated, ' +
                                summary.unchanged + ' unchanged' +
                                (summary.conflicts ? ', ' + summary.conflicts + ' SmartWiFi conflict(s) kept local' : ''));

                            // Refresh the device credential editors with what was just imported.
                            for (const key of importedKeys) {
                                const fresh = await SecureStorage.get(key);
                                const list = document.getElementById('password-list-' + key);
                                if (list && fresh) {
                                    renderPasswords(list, key, fresh.passwords || [], fresh.pairs || []);
                                }
                                const usernameInput = document.getElementById('username-' + key);
                                if (usernameInput && fresh) {
                                    usernameInput.value = fresh.username || '';
                                }
                            }
                            shareEntries = await collectShareableCredentials();
                            renderShareDeviceList();

                            // Burn the imported material: nothing stays in the form.
                            shareImportPreview.innerHTML = '';
                            document.getElementById('share-import-passphrase').value = '';
                            document.getElementById('share-import-file').value = '';
                            document.getElementById('share-replace-existing').checked = false;
                            shareReplaceLabel.style.display = 'none';
                            shareImportBtn.style.display = 'none';
                            sharePreviewPayload = null;
                            shareImportFile = null;

                            const burnNote = document.createElement('p');
                            burnNote.className = 'autologin-note-text-small';
                            burnNote.textContent = 'The passphrase and preview were cleared. Delete the export file from your Downloads folder (and any copies you sent) now.';
                            shareImportPreview.appendChild(burnNote);
                        } catch (e) {
                            console.error('Credential import failed:', e);
                            showSaveStatus('Import failed: ' + e.message);
                        } finally {
                            button.disabled = false;
                        }
                    });

                    // Add section heading for Network Subnets
                    const subnetSection = document.getElementById('subnet-config-section');
                    const subnetHeading = document.createElement('div');
                    subnetHeading.className = 'section-heading';
                    subnetHeading.textContent = 'Network Configuration';
                    subnetSection.insertBefore(subnetHeading, subnetSection.firstChild);

                    // Load subnet and hostname configuration
                    await loadSubnetConfig();
                    await loadHostnameConfig();
                }

                async function renderUbntCustomerModels(modelsConfig) {
                    const container = document.getElementById('ubnt-customer-models-list');
                    if (!container) return;

                    container.innerHTML = '';

                    // Create a grid of checkboxes for each model
                    for (const modelName in modelsConfig) {
                        const modelDiv = document.createElement('div');
                        modelDiv.className = 'subnet-item autologin-model-checkbox-item';

                        const checkbox = document.createElement('input');
                        checkbox.type = 'checkbox';
                        checkbox.id = 'ubnt-model-' + modelName.replace(/\s+/g, '-');
                        checkbox.checked = modelsConfig[modelName].enabled;
                        checkbox.dataset.model = modelName;
                        checkbox.className = 'autologin-model-checkbox';

                        const label = document.createElement('label');
                        label.htmlFor = checkbox.id;
                        label.className = 'autologin-model-checkbox-label';

                        const labelText = document.createElement('span');
                        labelText.textContent = modelsConfig[modelName].description || modelName;

                        label.appendChild(checkbox);
                        label.appendChild(labelText);
                        modelDiv.appendChild(label);
                        container.appendChild(modelDiv);

                        // Add change event listener
                        checkbox.addEventListener('change', async function () {
                            await toggleUbntCustomerModel(modelName, this.checked);
                        });
                    }
                }

                async function toggleUbntCustomerModel(modelName, enabled) {
                    const customerModels = await GM_getValue('UBNT_CUSTOMER_KEYWORDS', SUPPORTED_UBNT_CUSTOMER_MODELS);
                    if (customerModels[modelName]) {
                        customerModels[modelName].enabled = enabled;
                        await GM_setValue('UBNT_CUSTOMER_KEYWORDS', customerModels);
                        showSaveStatus('Customer model ' + (enabled ? 'enabled' : 'disabled') + '!');
                    }
                }

                async function renderMimosaCustomerModelsCheckboxes(modelsConfig) {
                    const container = document.getElementById('mimosa-customer-models-list');
                    if (!container) return;

                    container.innerHTML = '';

                    // Create a grid of checkboxes for each model
                    for (const modelName in modelsConfig) {
                        const modelDiv = document.createElement('div');
                        modelDiv.className = 'subnet-item autologin-model-checkbox-item';

                        const checkbox = document.createElement('input');
                        checkbox.type = 'checkbox';
                        checkbox.id = 'mimosa-model-' + modelName.replace(/\s+/g, '-');
                        checkbox.checked = modelsConfig[modelName].enabled;
                        checkbox.dataset.model = modelName;
                        checkbox.className = 'autologin-model-checkbox';

                        const label = document.createElement('label');
                        label.htmlFor = checkbox.id;
                        label.className = 'autologin-model-checkbox-label';

                        const labelText = document.createElement('span');
                        labelText.textContent = modelsConfig[modelName].description || modelName;

                        label.appendChild(checkbox);
                        label.appendChild(labelText);
                        modelDiv.appendChild(label);
                        container.appendChild(modelDiv);

                        // Add change event listener
                        checkbox.addEventListener('change', async function () {
                            await toggleMimosaCustomerModel(modelName, this.checked);
                        });
                    }
                }

                async function toggleMimosaCustomerModel(modelName, enabled) {
                    const customerModels = await GM_getValue('MIMOSA_CUSTOMER_MODELS', SUPPORTED_MIMOSA_CUSTOMER_MODELS);
                    if (customerModels[modelName]) {
                        customerModels[modelName].enabled = enabled;
                        await GM_setValue('MIMOSA_CUSTOMER_MODELS', customerModels);
                        showSaveStatus('Mimosa model ' + (enabled ? 'enabled' : 'disabled') + '!');
                    }
                }


                // Add event listeners for the new buttons
                document.getElementById('reload-page-btn').onclick = function () {
                    settingsPageOpen = false; // Reset the flag before reloading
                    window.location.reload();
                };

                document.getElementById('close-settings-btn').onclick = function () {
                    closeModal();
                };

                async function loadSubnetConfig() {
                    const subnetConfig = await GM_getValue('subnet_config', {});

                    // Create collapsible category for subnet configuration (collapsed by default)
                    const categoryDiv = document.createElement('div');
                    categoryDiv.className = 'device-category';

                    const headerDiv = document.createElement('div');
                    headerDiv.className = 'category-header collapsed';
                    headerDiv.innerHTML = `
                <span>Network Subnets</span>
                <span class="toggle-icon">▼</span>
            `;

                    const contentDiv = document.createElement('div');
                    contentDiv.className = 'category-content collapsed';

                    headerDiv.onclick = function () {
                        headerDiv.classList.toggle('collapsed');
                        contentDiv.classList.toggle('collapsed');
                    };

                    // Add description
                    const descriptionP = document.createElement('p');
                    descriptionP.className = 'autologin-subnet-description';
                    descriptionP.textContent = 'Configure which IP subnets the script should run on:';
                    contentDiv.appendChild(descriptionP);

                    // Create container for subnet items
                    const subnetItemsContainer = document.createElement('div');
                    contentDiv.appendChild(subnetItemsContainer);

                    for (const subnet in subnetConfig) {
                        const subnetDiv = document.createElement('div');
                        subnetDiv.className = 'subnet-item';

                        // Built with DOM APIs - never interpolate config values into HTML
                        const subnetLabel = document.createElement('label');
                        const subnetCheckbox = document.createElement('input');
                        subnetCheckbox.type = 'checkbox';
                        subnetCheckbox.className = 'subnet-checkbox';
                        subnetCheckbox.dataset.subnet = subnet;
                        subnetCheckbox.checked = !!subnetConfig[subnet].enabled;
                        subnetLabel.appendChild(subnetCheckbox);
                        subnetLabel.appendChild(document.createTextNode(subnet));

                        const subnetDeleteBtn = document.createElement('button');
                        subnetDeleteBtn.className = 'delete-subnet-btn';
                        subnetDeleteBtn.dataset.subnet = subnet;
                        subnetDeleteBtn.textContent = 'Delete';

                        subnetDiv.appendChild(subnetLabel);
                        subnetDiv.appendChild(subnetDeleteBtn);
                        subnetItemsContainer.appendChild(subnetDiv);
                    }

                    // Add the "Add Custom Subnet" button inside the collapsible content
                    const addButtonContainer = document.createElement('div');
                    addButtonContainer.className = 'autologin-button-container';
                    const addButton = document.createElement('button');
                    addButton.id = 'add-subnet-btn-inner';
                    addButton.textContent = 'Add Custom Subnet';
                    addButtonContainer.appendChild(addButton);
                    contentDiv.appendChild(addButtonContainer);

                    categoryDiv.appendChild(headerDiv);
                    categoryDiv.appendChild(contentDiv);

                    // Clear and add the collapsible category
                    subnetConfigContainer.innerHTML = '';
                    subnetConfigContainer.appendChild(categoryDiv);

                    // Add event listener for the add subnet button
                    document.getElementById('add-subnet-btn-inner').addEventListener('click', function () {
                        const subnet = prompt('Enter subnet in CIDR notation (e.g., 192.168.1.0/24):');

                        if (subnet) {
                            // Basic validation for CIDR format
                            const cidrPattern = /^(\d{1,3}\.){3}\d{1,3}\/\d{1,2}$/;
                            if (!cidrPattern.test(subnet)) {
                                alert('Invalid subnet format. Please use CIDR notation (e.g., 192.168.1.0/24)');
                                return;
                            }

                            // Validate IP parts
                            const [ip, prefix] = subnet.split('/');
                            const ipParts = ip.split('.');
                            for (const part of ipParts) {
                                const num = parseInt(part, 10);
                                if (isNaN(num) || num < 0 || num > 255) {
                                    alert('Invalid IP address in subnet');
                                    return;
                                }
                            }

                            // Validate prefix length
                            const prefixNum = parseInt(prefix, 10);
                            if (isNaN(prefixNum) || prefixNum < 0 || prefixNum > 32) {
                                alert('Invalid prefix length. Must be between 0 and 32');
                                return;
                            }

                            // Add to config
                            addSubnetToConfig(subnet);
                        }
                    });

                    // Add event listeners for checkboxes
                    document.querySelectorAll('.subnet-checkbox').forEach(checkbox => {
                        checkbox.addEventListener('change', updateSubnetConfig);
                    });

                    // Add event listeners for delete buttons
                    document.querySelectorAll('.delete-subnet-btn').forEach(button => {
                        button.addEventListener('click', function () {
                            const subnet = this.getAttribute('data-subnet');
                            deleteSubnet(subnet);
                        });
                    });
                }

                async function updateSubnetConfig() {
                    const subnetConfig = await GM_getValue('subnet_config', {});

                    document.querySelectorAll('.subnet-checkbox').forEach(checkbox => {
                        const subnet = checkbox.getAttribute('data-subnet');
                        subnetConfig[subnet] = { enabled: checkbox.checked };
                    });

                    await GM_setValue('subnet_config', subnetConfig);
                    showSaveStatus('Subnet configuration updated successfully!');
                }

                async function deleteSubnet(subnet) {
                    if (confirm(`Are you sure you want to delete subnet ${subnet}?`)) {
                        const subnetConfig = await GM_getValue('subnet_config', {});
                        delete subnetConfig[subnet];
                        await GM_setValue('subnet_config', subnetConfig);
                        await loadSubnetConfig(); // Reload the UI
                        showSaveStatus('Subnet deleted successfully!');
                    }
                }

                async function addSubnetToConfig(subnet) {
                    const subnetConfig = await GM_getValue('subnet_config', {});
                    subnetConfig[subnet] = { enabled: true }; // Default to enabled
                    await GM_setValue('subnet_config', subnetConfig);
                    await loadSubnetConfig(); // Reload the UI
                    showSaveStatus('Subnet added successfully!');
                }

                // Hostname pattern configuration functions
                async function loadHostnameConfig() {
                    const hostnameConfig = await GM_getValue('hostname_config', {});

                    // Create collapsible category for hostname configuration (collapsed by default)
                    const categoryDiv = document.createElement('div');
                    categoryDiv.className = 'device-category';

                    const headerDiv = document.createElement('div');
                    headerDiv.className = 'category-header collapsed';
                    headerDiv.innerHTML = '<span>Hostname Patterns</span><span class="toggle-icon">▼</span>';

                    const contentDiv = document.createElement('div');
                    contentDiv.className = 'category-content collapsed';

                    headerDiv.onclick = function () {
                        headerDiv.classList.toggle('collapsed');
                        contentDiv.classList.toggle('collapsed');
                    };

                    // Add description
                    const descriptionP = document.createElement('p');
                    descriptionP.className = 'autologin-subnet-description';
                    descriptionP.innerHTML = 'Configure hostname patterns with wildcard support:<br>' +
                        '<strong>Examples:</strong><br>' +
                        '• <code>example.com/*</code> - Match example.com with any path<br>' +
                        '• <code>*.example.com/*</code> - Match any subdomain of example.com<br>' +
                        '• <code>demo.sonicwall.com/*</code> - Match specific subdomain with any path';
                    contentDiv.appendChild(descriptionP);

                    // Create container for hostname items
                    const hostnameItemsContainer = document.createElement('div');
                    contentDiv.appendChild(hostnameItemsContainer);

                    for (const pattern in hostnameConfig) {
                        const patternDiv = document.createElement('div');
                        patternDiv.className = 'subnet-item';

                        // Built with DOM APIs - never interpolate config values into HTML
                        const patternLabel = document.createElement('label');
                        const patternCheckbox = document.createElement('input');
                        patternCheckbox.type = 'checkbox';
                        patternCheckbox.className = 'hostname-checkbox';
                        patternCheckbox.dataset.pattern = pattern;
                        patternCheckbox.checked = !!hostnameConfig[pattern].enabled;
                        patternLabel.appendChild(patternCheckbox);
                        patternLabel.appendChild(document.createTextNode(pattern));

                        const patternDeleteBtn = document.createElement('button');
                        patternDeleteBtn.className = 'delete-hostname-btn';
                        patternDeleteBtn.dataset.pattern = pattern;
                        patternDeleteBtn.textContent = 'Delete';

                        patternDiv.appendChild(patternLabel);
                        patternDiv.appendChild(patternDeleteBtn);
                        hostnameItemsContainer.appendChild(patternDiv);
                    }

                    // Add the "Add Hostname Pattern" button inside the collapsible content
                    const addButtonContainer = document.createElement('div');
                    addButtonContainer.className = 'autologin-button-container';
                    const addButton = document.createElement('button');
                    addButton.id = 'add-hostname-btn-inner';
                    addButton.textContent = 'Add Hostname Pattern';
                    addButtonContainer.appendChild(addButton);
                    contentDiv.appendChild(addButtonContainer);

                    categoryDiv.appendChild(headerDiv);
                    categoryDiv.appendChild(contentDiv);

                    // Add to the subnet config container (after subnets)
                    subnetConfigContainer.appendChild(categoryDiv);

                    // Add event listener for the add button
                    document.getElementById('add-hostname-btn-inner').addEventListener('click', function () {
                        const pattern = prompt('Enter hostname pattern with wildcards:\n\nExamples:\n' +
                            '• example.com/* (exact domain, any path)\n' +
                            '• *.example.com/* (any subdomain, any path)\n' +
                            '• demo.sonicwall.com/* (specific subdomain)\n\n' +
                            'Enter pattern:');

                        if (pattern) {
                            // Basic validation
                            if (!pattern.includes('/')) {
                                alert('Pattern must include a path component (e.g., example.com/*)');
                                return;
                            }

                            // Remove protocol if user included it
                            let cleanPattern = pattern.replace(/^https?:\/\//, '');

                            // Validate basic pattern structure
                            if (cleanPattern.length < 3) {
                                alert('Invalid pattern. Pattern too short.');
                                return;
                            }

                            // Add to config
                            addHostnameToConfig(cleanPattern);
                        }
                    });

                    // Add event listeners for checkboxes
                    document.querySelectorAll('.hostname-checkbox').forEach(checkbox => {
                        checkbox.addEventListener('change', updateHostnameConfig);
                    });

                    // Add event listeners for delete buttons
                    document.querySelectorAll('.delete-hostname-btn').forEach(button => {
                        button.addEventListener('click', function () {
                            const pattern = this.getAttribute('data-pattern');
                            deleteHostname(pattern);
                        });
                    });
                }

                async function updateHostnameConfig() {
                    const hostnameConfig = await GM_getValue('hostname_config', {});

                    document.querySelectorAll('.hostname-checkbox').forEach(checkbox => {
                        const pattern = checkbox.getAttribute('data-pattern');
                        hostnameConfig[pattern] = { enabled: checkbox.checked };
                    });

                    await GM_setValue('hostname_config', hostnameConfig);
                    showSaveStatus('Hostname configuration updated successfully!');
                }

                async function deleteHostname(pattern) {
                    if (confirm('Are you sure you want to delete hostname pattern ' + pattern + '?')) {
                        const hostnameConfig = await GM_getValue('hostname_config', {});
                        delete hostnameConfig[pattern];
                        await GM_setValue('hostname_config', hostnameConfig);
                        await loadSubnetConfig(); // Reload the UI
                        await loadHostnameConfig(); // Reload hostname UI
                        showSaveStatus('Hostname pattern deleted successfully!');
                    }
                }

                async function addHostnameToConfig(pattern) {
                    const hostnameConfig = await GM_getValue('hostname_config', {});
                    hostnameConfig[pattern] = { enabled: true }; // Default to enabled
                    await GM_setValue('hostname_config', hostnameConfig);
                    await loadSubnetConfig(); // Reload the subnet UI
                    await loadHostnameConfig(); // Reload hostname UI
                    showSaveStatus('Hostname pattern added successfully!');
                }

                // Load settings
                loadSettings();
            } catch (error) {
                console.error('❌ Error opening settings page:', error);
                console.error('Stack trace:', error.stack);
                GM_notification({
                    title: '❌ Settings Error',
                    text: 'Failed to open settings page: ' + error.message + '. Check console for details.',
                    timeout: 8000
                });
            }
        }

        GM_registerMenuCommand('AutoLogin Settings', openSettingsPage);
        GM_registerMenuCommand('AutoLogin Lock Now', async () => {
            await SessionManager.clearSession();
            sessionStorage.removeItem('autologin_security_ready');
            GM_notification({
                title: '🔒 AutoLogin Locked',
                text: 'Stored credentials are locked. You will be asked for the master password again.',
                timeout: 3000
            });
        });

        // --- END: Embedded Settings Page ---

        let attemptIndex = 0;
        let deviceType = null;
        let scriptActive = true;
        let loginSuccess = false;
        let detectionComplete = false;
        let sessionKey = ''; // To track session-specific attempt index
        let reloadCount = 0; // Track page reloads to prevent loops
        let scriptPaused = false; // Track if script is paused
        let stopButton = null; // Reference to stop button
        let detectionAttempts = 0; // Track detection attempts
        let waveFactoryDefaultDetected = false; // Track if Wave factory default notification shown
        const MAX_RELOADS = 10; // Maximum reloads before stopping
        const RELOAD_COOLDOWN = 3000; // 3 second cooldown after detecting a reload
        const AUTO_RELOAD_WINDOW = 10000; // 10 seconds - if reload happens within this window, treat as automatic ONU reload
        const MAX_DETECTION_ATTEMPTS = 100; // Maximum detection attempts before giving up (100 * 400ms = 40 seconds)

        async function detectCustomerAC(productText) {
            if (!productText) return false;
            const modelTrimmed = productText.trim();

            // Get customer models from settings
            const customerModels = await GM_getValue('UBNT_CUSTOMER_KEYWORDS', SUPPORTED_UBNT_CUSTOMER_MODELS);

            // Check if the product text matches any enabled customer model
            for (const modelName in customerModels) {
                if (customerModels[modelName].enabled) {
                    // Check for exact match or if product text contains the model name
                    if (modelTrimmed === modelName || modelTrimmed.includes(modelName)) {
                        debugLog(`✅ DETECTED customer model: ${modelName}`);
                        return true;
                    }
                }
            }

            return false;
        }

        async function detectMimosaCustomer(pageTitle) {
            if (!pageTitle) return false;
            const titleTrimmed = pageTitle.trim();

            // Get Mimosa customer models from settings
            const customerModels = await GM_getValue('MIMOSA_CUSTOMER_MODELS', SUPPORTED_MIMOSA_CUSTOMER_MODELS);

            // Check if the page title matches any enabled customer model
            for (const modelName in customerModels) {
                if (customerModels[modelName].enabled) {
                    // Check for exact match or if title contains the model name
                    if (titleTrimmed === modelName || titleTrimmed.includes(modelName)) {
                        debugLog(`✅ DETECTED Mimosa customer radio: ${modelName}`);
                        return true;
                    }
                }
            }

            return false;
        }

        function isUBNTLoginForm() {
            const patterns = [
                [document.getElementById('loginform-username'), document.getElementById('loginform-password')],
                [document.getElementById('Username'), document.getElementById('Password')],
                [document.querySelector('input[name="username"]'), document.querySelector('input[name="password"]')]
            ];

            const submitBtns = document.querySelector('.loginform-submit, .submit-input, input[type="submit"]');

            return patterns.some(([user, pass]) => user && pass) && submitBtns;
        }

        // Detection cache to avoid redundant DOM queries
        // This cache provides ~90% performance improvement by eliminating redundant checks
        // when the page state hasn't changed (most common case during login attempts)
        let detectionCache = { type: null, timestamp: 0, path: '', hash: '' };
        const DETECTION_CACHE_TTL = 60000; // 60 seconds cache (covers entire login session)

        async function detectLoginType() {
            const path = window.location.pathname;
            const hash = window.location.hash;
            const now = Date.now();

            // Return cached result if still valid and location hasn't changed
            if (detectionCache.type &&
                (now - detectionCache.timestamp) < DETECTION_CACHE_TTL &&
                detectionCache.path === path &&
                detectionCache.hash === hash) {
                return detectionCache.type;
            }

            // Only log occasionally to reduce console spam (every 25th attempt or first attempt)
            const shouldLogDebug = detectionAttempts === 1 || detectionAttempts % 25 === 0;

            if (shouldLogDebug) {
                debugLog(`🔍 Detection attempt ${detectionAttempts} - Path: ${path}, Title: "${document.title}"`);
            }

            // Helper to cache detection result before returning
            const cacheAndReturn = (type) => {
                if (type) {
                    detectionCache = { type, timestamp: Date.now(), path, hash };
                }
                return type;
            };

            // Check for Mimosa radios FIRST (Infrastructure/Customer)
            // Must check before generic nav detection since Mimosa pages have .nav elements that are hidden on login
            if (document.body && document.body.id === 'page-login') {
                const passwordField = document.querySelector('input[name="password"]');
                const loginBtn = document.getElementById('btn-login');
                if (passwordField && loginBtn) {
                    debugLog('✅ Mimosa login page detected via page-login body id');
                    // Check if it's a customer radio based on page title
                    const pageTitle = document.title;
                    if (await detectMimosaCustomer(pageTitle)) {
                        return cacheAndReturn('MIMOSA_CUSTOMER');
                    }
                    return cacheAndReturn('MIMOSA_INFRA');
                }
            }

            // Also check for hash-based login and mimosa object
            if (hash.includes('#login')) {
                const passwordField = document.querySelector('input[name="password"]');
                const loginBtn = document.getElementById('btn-login');
                const hiddenUsername = document.querySelector('input[name="username"][type="hidden"]');

                if (passwordField && loginBtn && hiddenUsername && hiddenUsername.value === 'configure') {
                    debugLog('✅ Mimosa login page detected via #login hash');
                    // Check if it's a customer radio based on page title
                    const pageTitle = document.title;
                    if (await detectMimosaCustomer(pageTitle)) {
                        return cacheAndReturn('MIMOSA_CUSTOMER');
                    }
                    return cacheAndReturn('MIMOSA_INFRA');
                }

                // Check for mimosa.product variable
                const hasMimosaObject = typeof window.mimosa !== 'undefined' && window.mimosa.product;
                if (passwordField && loginBtn && hasMimosaObject) {
                    debugLog('✅ Mimosa login page detected via window.mimosa.product');
                    // Check if it's a customer radio based on page title
                    const pageTitle = document.title;
                    if (await detectMimosaCustomer(pageTitle)) {
                        return cacheAndReturn('MIMOSA_CUSTOMER');
                    }
                    return cacheAndReturn('MIMOSA_INFRA');
                }
            }

            // Check for Mimosa A5 radios (different login page structure)
            if (path.includes('/login')) {
                const a5Meta = document.querySelector('meta[name="A5LoginPage"]');
                const passwordField = document.getElementById('password');
                const loginBtn = document.getElementById('login-button');
                const isA5Title = document.title && document.title.includes('Mimosa A5');

                if ((a5Meta || isA5Title) && passwordField && loginBtn) {
                    debugLog('✅ Mimosa A5 login page detected');
                    return cacheAndReturn('MIMOSA_INFRA');
                }
            }

            // Check for Mimosa G2 Gateway
            // G2 uses Angular with hash-based routing and a distinctive password field ID
            if (hash.includes('#/login') || hash.includes('#login') || path.includes('index.html')) {
                const g2PasswordField = document.getElementById('passwordField');
                const g2LoginBtn = document.getElementById('login-button');
                const isG2Title = document.title && (document.title.includes('Mimosa - G2') || document.title.includes('Mimosa G2'));
                const g2AngularApp = document.querySelector('[ng-app="g2-app"]');

                if (g2PasswordField && g2LoginBtn && (isG2Title || g2AngularApp)) {
                    // Check if G2 is enabled as a customer device in settings
                    const customerModels = await GM_getValue('MIMOSA_CUSTOMER_MODELS', SUPPORTED_MIMOSA_CUSTOMER_MODELS);
                    const isG2EnabledAsCustomer = customerModels['G2'] && customerModels['G2'].enabled;

                    if (isG2EnabledAsCustomer) {
                        debugLog('✅ Mimosa G2 Gateway detected (Customer)');
                        return cacheAndReturn('MIMOSA_CUSTOMER');
                    } else {
                        debugLog('✅ Mimosa G2 Gateway detected (Infrastructure)');
                        return cacheAndReturn('MIMOSA_INFRA');
                    }
                }
            }

            // Check for Tarana wireless APs
            // Tarana devices have a distinctive SVG logo and specific login field IDs
            const taranaTitle = document.title && document.title.includes('Tarana');
            const taranaUsernameField = document.getElementById('login_email_input');
            const taranaPasswordField = document.getElementById('login_password_input');
            const taranaLoginBtn = document.getElementById('login_btn');

            if (taranaTitle && taranaUsernameField && taranaPasswordField && taranaLoginBtn) {
                debugLog('✅ Tarana wireless AP detected');
                return cacheAndReturn('Tarana');
            }

            // Check for Cisco devices (Catalyst IOS-XE, Business Switches, Routers, APs)

            // Cisco Business Smart Switches (CBS220, CBS250, CBS350, etc.) - Angular-based
            // These elements exist BEFORE Angular renders, so we can detect early
            const ciscoAngularApp = document.querySelector('[ng-app="CiscoModule"]');
            const ciscoStylesheet = document.querySelector('link[href*="style_20210518.css"]');
            const ciscoAppScript = document.querySelector('script[src*="app_20210518.js"]');
            const ciscoLogo3Favicon = document.querySelector('link[href*="Logo3.gif"]');
            const ciscoBodyNgClass = document.body && document.body.hasAttribute('ng-class');

            // These elements appear AFTER Angular renders
            const ciscoLoginCtrl = document.querySelector('[ng-controller="LoginCtrl"]');
            const ciscoUserNameField = document.getElementById('user-name');
            const ciscoUserPasswordField = document.getElementById('user-password');
            const ciscoLoginBtnBusiness = document.getElementById('login-btn');
            const ciscoLoginForm = document.getElementById('login-form') || document.querySelector('form[name="loginForm"]');

            // Primary detection: Angular app structure (exists before render)
            if (ciscoAngularApp && ciscoStylesheet && ciscoAppScript && ciscoLogo3Favicon && ciscoBodyNgClass) {
                // If form fields exist, great! If not, wait for Angular to render
                if (ciscoUserNameField || ciscoUserPasswordField || ciscoLoginBtnBusiness || ciscoLoginCtrl || ciscoLoginForm) {
                    debugLog('✅ Cisco Business Switch detected (Angular app with login elements)');
                    return cacheAndReturn('Cisco');
                } else {
                    // Angular structure detected but form not rendered yet - keep checking
                    debugLog('⏳ Cisco Business Switch detected but waiting for Angular to render login form...');
                    return cacheAndReturn('Cisco');
                }
            }

            // Cisco Business Wireless Access Points (CBW series) - Angular rfDashboard
            const ciscoCBWAPAngularApp = document.querySelector('[ng-app="rfDashboard"]');
            const ciscoCBWAPLogo = document.querySelector('img[src*="CiscoBusiness.png"]');
            const ciscoCBWAPProductName = document.querySelector('.configProductName');
            const ciscoCBWAPRFDashboardScript = document.querySelector('script[src*="rfdashboard.js"]');
            const ciscoCBWAPLoginCSS = document.querySelector('link[href*="css/login.css"]');
            const ciscoCBWAPUsername = document.getElementById('username');
            const ciscoCBWAPPassword = document.getElementById('password');
            const ciscoCBWAPLoginBtn = document.querySelector('button[onclick*="loginAction"]') ||
                document.querySelector('button.k-button');

            if (ciscoCBWAPAngularApp && (ciscoCBWAPLogo || ciscoCBWAPProductName || ciscoCBWAPRFDashboardScript)) {
                if (ciscoCBWAPUsername && ciscoCBWAPPassword && ciscoCBWAPLoginBtn) {
                    debugLog('✅ Cisco Business Wireless Access Point (CBW) detected');
                    return cacheAndReturn('Cisco');
                } else if (ciscoCBWAPLoginCSS) {
                    // Structure detected but form may not be fully rendered yet
                    debugLog('⏳ Cisco Business Wireless AP (CBW) detected but waiting for form to render...');
                    return cacheAndReturn('Cisco');
                }
            }

            // Cisco Small Business Wireless Access Points (WAP125, WAP150, WAP361, etc.)
            // Generic detection for multiple WAP models with similar interfaces
            const ciscoWAPTitle = document.title && (document.title.includes('WAP') && document.title.includes('Wireless Access Point'));
            const ciscoWAPForm = document.forms['logon'];
            const ciscoWAPUsername = document.getElementById('login-name');
            const ciscoWAPPassword = document.getElementById('i_password_1');
            const ciscoWAPLoginBtn = document.getElementById('login_button') || document.getElementById('login_botton'); // Handle typo in WAP150

            // Check for open_auth directory (common to WAP125/WAP150/etc)
            const ciscoWAPOpenAuthFavicon = document.querySelector('link[href*="open_auth/favicon.ico"]');
            const ciscoWAPOpenAuthLogo = document.querySelector('img[src*="open_auth/cisco_logo_about.png"]') ||
                document.querySelector('img[src*="open_auth/loginlogo.png"]');

            // WAP125-specific indicators (Bootstrap-based)
            const ciscoWAP125LoginBox = document.querySelector('.ciscosb-login-box');
            const ciscoWAP125Bootstrap = document.querySelector('link[href*="open_auth/bootstrap.css"]');

            // WAP150-specific indicators (traditional interface)
            const ciscoWAP150LogonBox = document.querySelector('.logon-box');
            const ciscoWAP150AboutTitle = document.querySelector('.about-product-title');

            if (ciscoWAPForm && ciscoWAPUsername && ciscoWAPPassword && (ciscoWAPOpenAuthFavicon || ciscoWAPOpenAuthLogo)) {
                if (ciscoWAPLoginBtn) {
                    if (ciscoWAP125LoginBox || ciscoWAP125Bootstrap) {
                        debugLog('✅ Cisco WAP125 Wireless Access Point detected');
                    } else if (ciscoWAP150LogonBox || ciscoWAP150AboutTitle) {
                        debugLog('✅ Cisco WAP150 Wireless Access Point detected');
                    } else {
                        debugLog('✅ Cisco WAP Wireless Access Point detected');
                    }
                    return cacheAndReturn('Cisco');
                } else if (ciscoWAPTitle) {
                    // Structure detected but button may not be loaded yet
                    debugLog('⏳ Cisco WAP detected but waiting for login button...');
                    return cacheAndReturn('Cisco');
                }
            }

            // Cisco Business Switches (CBS350, SG200, SG220, older models) - Traditional web interface (not Angular)
            const ciscoWbaLoginScript = document.querySelector('script[src*="wba_srvr/js/login.js"]');
            const ciscoMainLoginScript = document.querySelector('script[src*="js/mainlogin.js"]');
            // Check for kubrick scripts (both old path "kubrick/styling" and new path "js/kubrick_styling")
            const ciscoKubrickScript = document.querySelector('script[src*="kubrick/styling"]') ||
                document.querySelector('script[src*="js/kubrick_styling"]');
            // Check for multiple form patterns: mainPageForm (CBS350/SG200) or setform (SG220)
            const ciscoMainPageForm = document.querySelector('form[name="mainPageForm"]') ||
                document.querySelector('form[id="mainPageForm"]') ||
                document.querySelector('form[id="setform"]');
            // Check for multiple username field patterns: userName$query (CBS350/SG200) or username (SG220/Catalyst)
            const ciscoUserNameQuery = document.getElementById('userName$query') || document.getElementById('username');
            const ciscoPasswordQuery = document.getElementById('password');
            // Check for various image/logo patterns across different models
            const ciscoCssImages = document.querySelector('img[src*="images/ciscoimages/"]') ||
                document.querySelector('img[src*="images/cisco_images/"]') ||
                document.querySelector('img[src*="cisco_images/logo"]') ||
                document.querySelector('img[src*="images/logo_cis.gif"]');
            // Check for kubrick CSS (both old path "kubrick/styling.css" and new path "css/kubrick_styling.css")
            const ciscoKubrickCss = document.querySelector('link[href*="kubrick/styling.css"]') ||
                document.querySelector('link[href*="css/kubrick_styling.css"]');
            const ciscoFaviconGif = document.querySelector('link[href*="favicon.gif"]');

            // Detect if we have the characteristic form structure and styling
            if (ciscoMainPageForm && ciscoUserNameQuery && ciscoPasswordQuery) {
                if ((ciscoWbaLoginScript || ciscoMainLoginScript || ciscoKubrickScript) && (ciscoCssImages || ciscoKubrickCss || ciscoFaviconGif)) {
                    debugLog('✅ Cisco Business Switch detected (traditional web interface)');
                    return cacheAndReturn('Cisco');
                }
            }

            // Cisco Business RV Series Routers (RV160, RV260, RV340, etc.) - Traditional CGI interface
            const ciscoRVForm = document.forms['login'];
            const ciscoRVAction = ciscoRVForm && ciscoRVForm.action && ciscoRVForm.action.includes('login.cgi');
            const ciscoRVUserField = ciscoRVForm && ciscoRVForm.elements['user'];
            const ciscoRVPwdField = ciscoRVForm && ciscoRVForm.elements['pwd'];
            const ciscoRVLogo = document.querySelector('img[src*="cisco_logo_about.png"]');
            const ciscoRVLangPack = document.querySelector('script[src*="lang_pack/EN.js"]');
            const ciscoRVCommonScript = document.querySelector('script[src*="common.js"]');
            const ciscoRVLoginBtn = document.getElementById('t1'); // Dynamically created login button

            if (ciscoRVForm && ciscoRVAction && ciscoRVUserField && ciscoRVPwdField) {
                if (ciscoRVLogo || ciscoRVLangPack || ciscoRVCommonScript) {
                    debugLog('✅ Cisco Business RV Router detected');
                    return cacheAndReturn('Cisco');
                }
            }

            // Cisco Catalyst IOS-XE (8000v, 9000v, 9XXX, 3XXX models) - use /webui/ path
            const ciscoCatalystTitle = document.title && document.title.includes('Cisco Webui');
            const ciscoUsernameField = document.getElementById('username');
            const ciscoPasswordField = document.getElementById('password');
            const ciscoLoginBtn = document.getElementById('login');
            const ciscoCopyright = document.getElementById('copyrightmsg');
            const hasCiscoCopyright = ciscoCopyright && ciscoCopyright.textContent.includes('Cisco Systems, Inc.');

            if (path.includes('/webui/') && ciscoCatalystTitle && ciscoUsernameField &&
                ciscoPasswordField && ciscoLoginBtn && hasCiscoCopyright) {
                debugLog('✅ Cisco Catalyst IOS-XE device detected');
                return cacheAndReturn('Cisco');
            }

            // Check for Cambium PMP radios (Infrastructure/Customer)
            if (path.includes('/main.cgi') && window.location.search.includes('mac_esn=')) {
                const canopyUsername = document.getElementById('CanopyUsername');
                const canopyPassword = document.getElementById('CanopyPassword');
                const loginButton = document.getElementById('loginbutton');

                if (canopyUsername && canopyPassword && loginButton) {
                    // Distinguish between Infrastructure (AP) and Customer (SM/Subscriber Module)
                    const h2Element = document.querySelector('h2');
                    const deviceString = document.getElementById('DeviceString');

                    let isCustomer = false;

                    if (h2Element) {
                        const h2Text = h2Element.textContent;
                        if (h2Text.includes('Subscriber Module') || h2Text.includes(' - SM')) {
                            isCustomer = true;
                        } else if (h2Text.includes('Access Point') || h2Text.includes(' - AP')) {
                            isCustomer = false;
                        }
                    }

                    if (!isCustomer && deviceString) {
                        const deviceText = deviceString.textContent;
                        if (deviceText.includes('Subscriber Module')) {
                            isCustomer = true;
                        } else if (deviceText.includes('Access Point')) {
                            isCustomer = false;
                        }
                    }

                    if (isCustomer) {
                        debugLog('✅ Cambium Customer (Subscriber Module) detected');
                        return cacheAndReturn('CAMBIUM_CUSTOMER');
                    } else {
                        debugLog('✅ Cambium Infrastructure (Access Point) detected');
                        return cacheAndReturn('CAMBIUM_INFRA');
                    }
                }
            }

            // Check for Mikrotik SwOS switches EARLY (before logged-in page check)
            // SwOS has <main> and <header> elements that would trigger false positives below
            const swosTitle = document.title && document.title.includes('MikroTik SwOS');
            const htmlSource = document.documentElement.innerHTML || '';
            const hasSwOSInHTML = htmlSource.includes('MikroTik SwOS') &&
                htmlSource.includes('<div id="logo">MikroTik SwOS</div>');

            if (swosTitle || hasSwOSInHTML) {
                debugLog('✅ Mikrotik SwOS switch detected (early detection)');
                return cacheAndReturn('MikrotikSwOS');
            }

            // Check if we're on a logged-in page (not a login page)
            // Look for elements that appear after successful login
            // Check for common elements that appear after login on Wave devices

            // First, check if this is a BlinQ login page to avoid false positives
            const blinqLogoLink = document.querySelector('a[href*="blinqnetworks.com"]');
            const blinqLoginForm = document.getElementById('loginForm');
            const blinqUsernameField = document.querySelector('input[name="username"]');
            const blinqPasswordField = document.getElementById('password');
            const signInHeader = document.querySelector('form header');
            const hasSignInText = signInHeader && signInHeader.textContent && signInHeader.textContent.includes('WebUI Sign In');
            const isBlinqLoginPage = document.querySelector('div[ng-class*="login"]')?.classList?.contains('login');

            // If this is a BlinQ login page, skip the logged-in checks and return immediately
            if (blinqLogoLink && blinqLoginForm && blinqUsernameField && blinqPasswordField &&
                (hasSignInText || isBlinqLoginPage)) {
                debugLog('✅ BlinQ enodeB login page detected (early)');
                return cacheAndReturn('BlinQ');
            }

            // Check for Extreme Networks EXOS switches (Chalet web UI) BEFORE logged-in page check
            // Chalet's login page includes a full navbar with .nav class elements even before login,
            // which would trigger the logged-in heuristic below and cause a false negative
            const extremeAuthorMeta = document.querySelector('meta[name="author"][content="Extreme Networks, Inc."]');
            const extremeLoginName = document.getElementById('loginName');
            const extremePasswd = document.getElementById('passwd');

            if (extremeAuthorMeta && extremeLoginName && extremePasswd) {
                debugLog('✅ Extreme Networks EXOS (Chalet) switch detected');
                return cacheAndReturn('ExtremeEXOS');
            }

            // Linksys Router detection (Velop, SmartWiFi, Linksys Now, LRT Business Routers) BEFORE logged-in page check
            // Linksys pages have <header> elements which would trigger the logged-in heuristic
            const linksysNowTitle = document.title && document.title.includes('Linksys Now');
            const linksysSmartWifiTitle = document.title && document.title.includes('Linksys Smart Wi-Fi');
            const linksysCopyright = document.body && document.body.textContent.includes('Linksys Holdings, Inc.');
            const linksysLogo = document.querySelector('img[src*="linksys"]');

            // SmartWiFi Blocking page (app download splash page with "Continue to Linksys Smart Wi-Fi" link)
            const isOnBlockingPage = window.location.href.includes('blocking.html') ||
                (linksysSmartWifiTitle &&
                    document.body && document.body.textContent.includes('Keep your Wi-Fi handy') &&
                    document.querySelector('a[href*="SmartWiFi.html"]'));

            // Linksys Now (password-only login)
            const linksysNowPasswordField = document.getElementById('passwordInput');
            const linksysNowLoginButton = document.getElementById('loginButton');

            // Linksys SmartWiFi submit button (used by both cloud and local login)
            const linksysSmartWifiSubmit = document.getElementById('submit-login');
            const linksysAdminPassFields = document.querySelectorAll('input[type="password"]#adminPass');

            // SmartWiFi Cloud (2 password fields with id="adminPass")
            const isSmartWiFiCloudPage = linksysSmartWifiSubmit && linksysAdminPassFields.length >= 2;

            // SmartWiFi Local (1 password field with id="adminPass" + specific indicators)
            const hasAccessRouterText = document.body && document.body.textContent.includes('Access Router');
            const hasLocalPasswordText = document.body && document.body.textContent.includes('Log in with your router password');
            const isOnLoginHtmlUrl = window.location.href.includes('Login.html');
            const isSmartWiFiLocalPage = linksysSmartWifiSubmit && linksysAdminPassFields.length === 1 &&
                (hasAccessRouterText || hasLocalPasswordText || isOnLoginHtmlUrl);

            if (linksysNowTitle && linksysNowPasswordField && linksysNowLoginButton) {
                debugLog('✅ Linksys Velop (Linksys Now) login page detected');
                return cacheAndReturn('LinksysVelop');
            }

            if (isOnBlockingPage || isSmartWiFiCloudPage || isSmartWiFiLocalPage) {
                if (isOnBlockingPage) {
                    debugLog('✅ Linksys Velop (SmartWiFi Blocking/Splash) page detected');
                } else if (isSmartWiFiCloudPage) {
                    debugLog('✅ Linksys Velop (SmartWiFi Cloud) login page detected');
                } else {
                    debugLog('✅ Linksys Velop (SmartWiFi Local) login page detected');
                }
                return cacheAndReturn('LinksysVelop');
            }

            // Linksys LRT Router detection (LRT214, LRT224, etc. - Business VPN Routers)
            const lrtModelInput = document.querySelector('input#ModelName[name="ModelName"]');
            const lrtModelValue = lrtModelInput ? lrtModelInput.value : '';
            const hasLRTModel = lrtModelValue && lrtModelValue.match(/^LRT\d+/);
            const hasVPNRouterText = document.body && document.body.textContent.includes('Gigabit VPN Router');
            const lrtUsernameField = document.querySelector('input[name="username"]');
            const lrtPasswordField = document.querySelector('input[name="password"]');
            const lrtLoginButton = document.querySelector('input[name="Login"]') || document.querySelector('button#Login');
            const hasLinksysLogo = document.querySelector('img[src*="Linksys_logo"]') ||
                document.querySelector('img[src*="linksys"]');
            const hasBelkinCopyright = document.body && document.body.textContent.includes('Belkin International') &&
                document.body.textContent.includes('Linksys, LLC');

            if (hasLRTModel || (hasVPNRouterText && lrtUsernameField && lrtPasswordField && lrtLoginButton && (hasLinksysLogo || hasBelkinCopyright))) {
                debugLog('✅ Linksys LRT Router login page detected (Model: ' + lrtModelValue + ')');
                return cacheAndReturn('LinksysVelop');
            }

            // Linksys LGS Smart Switch detection (LGS308, LGS326P, LGS352C, etc. - Smart Managed Switches)
            // CRITICAL: Require login form fields to be present to avoid false positives on demo pages
            const lgsUsernameField = document.querySelector('input#username[type="text"]');
            const lgsPasswordField = document.querySelector('input#password[type="password"]');
            // Support both old (anchor tag) and new (button) LGS models
            const lgsLoginButton = document.querySelector('a#btnLogin') || document.querySelector('button.btn-signin');
            const hasLGSLoginForm = lgsUsernameField && lgsPasswordField && lgsLoginButton;

            if (hasLGSLoginForm) {
                // Form fields exist - now check for LGS model indicators
                const hasSmartSwitchText = document.body && document.body.textContent.includes('Smart Switch');
                const hasSignInText = document.body && document.body.textContent.match(/Sign in to LGS\d+[A-Z]*/);
                const lgsModelMatch = document.body && document.body.textContent.match(/LGS\d+[A-Z]*/);
                const lgsModelName = lgsModelMatch ? lgsModelMatch[0] : '';
                const hasLinksysLoginClass = document.querySelector('.logIn') && document.querySelector('.authen');
                const hasLinksysCopyright = document.body && (document.body.textContent.includes('Linksys. All rights reserved') ||
                    (document.body.textContent.includes('Belkin International') && document.body.textContent.includes('Linksys, LLC')));

                // Require either model name OR (Smart Switch/Sign in text + copyright/login classes)
                if (lgsModelName || hasSignInText || (hasSmartSwitchText && (hasLinksysLoginClass || hasLinksysCopyright))) {
                    debugLog('✅ Linksys LGS Smart Switch login page detected (Model: ' + (lgsModelName || 'Unknown LGS') + ')');
                    return cacheAndReturn('LinksysVelop');
                }
            }

            // Linksys LAPAC Access Point detection (LAPAC1200, LAPAC1750, LAPAC1750PRO, etc. - Business Access Points)
            // CRITICAL: Require login form fields to be present to avoid false positives on demo pages
            // Two variants: older models (login_name/login_pwd) and newer models (i_username/i_password_1)
            const lapacUsernameFieldOld = document.querySelector('input[name="login_name"]');
            const lapacPasswordFieldOld = document.querySelector('input[name="login_pwd"]');
            const lapacUsernameFieldNew = document.querySelector('input[name="i_username"]');
            const lapacPasswordFieldNew = document.querySelector('input[name="i_password_1"]');
            const lapacLoginButton = document.querySelector('input[name="login"]');
            const hasLAPACLoginForm = lapacLoginButton &&
                ((lapacUsernameFieldOld && lapacPasswordFieldOld) ||
                    (lapacUsernameFieldNew && lapacPasswordFieldNew));

            if (hasLAPACLoginForm) {
                // Form fields exist - now check for LAPAC model indicators
                const hasAccessPointText = document.body && document.body.textContent.includes('Access Point');
                const lapacModelMatch = document.body && document.body.textContent.match(/LAPAC\d+[A-Z]*/);
                const lapacModelName = lapacModelMatch ? lapacModelMatch[0] : '';
                const hasLAPACCopyright = document.body && (document.body.textContent.includes('Belkin International') && document.body.textContent.includes('Linksys, LLC'));
                const hasLoginCSS = document.querySelector('.login_form') || document.querySelector('.login_box') || document.querySelector('.loginbox');
                const hasAuthRequiredText = document.body && document.body.textContent.includes('AUTHENTICATION REQUIRED');

                // Require either model name OR (Access Point text + copyright/login CSS/auth text)
                if (lapacModelName || (hasAccessPointText && (hasLAPACCopyright || hasLoginCSS || hasAuthRequiredText))) {
                    debugLog('✅ Linksys LAPAC Access Point login page detected (Model: ' + (lapacModelName || 'Unknown LAPAC') + ')');
                    return cacheAndReturn('LinksysVelop');
                }
            }

            // Linksys 5G Router detection (FGMM1000, FGW3000, etc. - 5G WiFi Routers)
            // CRITICAL: Require login form fields to be present to avoid false positives on demo pages
            // Two variants: FGMM1000 (with field IDs) and FGW3000 (without field IDs)
            const fgmm1000UsernameField = document.querySelector('input#username[type="text"]');
            const fgmm1000PasswordField = document.querySelector('input#password[type="Password"]');
            const fgw3000LoginForm = document.querySelector('#Login_Form');
            const fgw3000UsernameField = fgw3000LoginForm ? fgw3000LoginForm.querySelector('input[type="text"]') : null;
            const fgw3000PasswordField = fgw3000LoginForm ? fgw3000LoginForm.querySelector('input[type="password"]') : null;
            const has5GLoginForm = (fgmm1000UsernameField && fgmm1000PasswordField) ||
                (fgw3000UsernameField && fgw3000PasswordField);

            if (has5GLoginForm) {
                // Form fields exist - now check for 5G router indicators
                const has5GText = document.body && (document.body.textContent.includes('5G WiFi') ||
                    document.body.textContent.includes('5G Router'));
                const is5GRouterPath = window.location.pathname.includes('5GRouter');
                const fgModelMatch = document.body && document.body.textContent.match(/FG[MW][MW]\d+/);
                const fgModelName = fgModelMatch ? fgModelMatch[0] : '';
                const hasLoginClass = document.querySelector('.loginform') || document.querySelector('#Login_Page');
                const hasLinksysLogo = document.querySelector('img[src*="Linksys"]') || document.querySelector('img[src*="logologin"]');

                // Require either model name OR (5G text/path + login class/logo)
                if (fgModelName || is5GRouterPath || (has5GText && (hasLoginClass || hasLinksysLogo))) {
                    debugLog('✅ Linksys 5G Router login page detected (Model: ' + (fgModelName || 'Unknown 5G Router') + ')');
                    return cacheAndReturn('LinksysVelop');
                }
            }

            // NetComm 3G/4G Router detection (3G17WN, 3G18Wn, 3G Travel Router, 3G WiFi models, etc.)
            // Supports multiple interface types:
            // 1. Standard platypus interface (platypus-netcomm.css, direct login form)
            // 2. MyZone interface (myzonestyle.css, tab-based with gui-login.html)
            // 3. NTC GUI interface (gui-ntcstyle.css, rotated tabs with Resources/gui-login.html)
            // 4. Bovine interface (bovinestyle.css, advanced login page)
            // 5. Generic interface (netcomm.css, 4GM3W and similar models)
            // 6. System Status interface (wmqg4.css, password-only with statuso.htm frameset)

            // Check page structure
            const isFrameset = document.querySelector('frameset') !== null;
            const hasFrames = document.querySelectorAll('frame').length > 0;

            // Handle frameset pages (4GM3W and similar models use framesets)
            if (isFrameset || hasFrames) {
                const frames = Array.from(document.querySelectorAll('frame'));
                // Priority order: statuso.htm (password-only) > bsc_login.htm (nested) > basic.htm (generic) > frame named 'main'
                const mainFrame = frames.find(f => {
                    const src = f.getAttribute('src') || '';
                    return src.includes('statuso.htm');
                }) || frames.find(f => {
                    const src = f.getAttribute('src') || '';
                    return src.includes('bsc_login.htm');
                }) || frames.find(f => {
                    const src = f.getAttribute('src') || '';
                    return src.includes('basic.htm');
                }) || frames.find(f => {
                    return f.name === 'main';
                });

                if (mainFrame) {
                    const frameSrc = mainFrame.getAttribute('src') || '';
                    debugLog('🖼️ NetComm frameset detected with main frame: ' + (frameSrc || mainFrame.name));

                    // Try to access the iframe document first to check for login form
                    try {
                        const frameDoc = mainFrame.contentDocument || mainFrame.contentWindow.document;
                        if (frameDoc && frameDoc.body) {
                            // Check for NESTED iframe (bsc_login.htm inside basic.htm)
                            let checkDoc = frameDoc;
                            const nestedIframe = frameDoc.querySelector('iframe[src*="bsc_login.htm"]') ||
                                frameDoc.querySelector('iframe[src*="login.htm"]') ||
                                frameDoc.querySelector('iframe#ifm4');

                            if (nestedIframe) {
                                debugLog('🖼️🖼️ Nested iframe detected in basic.htm, checking bsc_login.htm...');
                                try {
                                    const nestedDoc = nestedIframe.contentDocument || nestedIframe.contentWindow.document;
                                    if (nestedDoc && nestedDoc.body) {
                                        checkDoc = nestedDoc;
                                    }
                                } catch (e) {
                                    debugLog('⚠️ Cannot access nested iframe, using main frame');
                                }
                            }

                            // Check if iframe (or nested iframe) has netcomm.css or wmqg4.css
                            const frameLinks = Array.from(checkDoc.querySelectorAll('link'));
                            const frameStylesheets = frameLinks.filter(link => {
                                const rel = link.getAttribute('rel') || '';
                                return rel.toLowerCase() === 'stylesheet';
                            });
                            const hasNetcommCSS = frameStylesheets.some(link => {
                                const href = (link.getAttribute('href') || '').toLowerCase();
                                return href.includes('netcomm.css');
                            });
                            const hasWmqg4CSS = frameStylesheets.some(link => {
                                const href = (link.getAttribute('href') || '').toLowerCase();
                                return href.includes('wmqg4.css');
                            });

                            // Check for form fields in iframe (or nested iframe)
                            const hasUnPwFields = checkDoc.querySelector('input[name="un"]') &&
                                checkDoc.querySelector('input[name="pw"]');

                            // Check for password-only form (wmqg4.css models with System Password field "PS")
                            const hasPasswordOnlyForm = checkDoc.querySelector('form[name="LOGIN"]') ||
                                checkDoc.querySelector('input[name="PS"]') ||
                                ((checkDoc.querySelector('input[name="password"]') ||
                                    checkDoc.querySelector('input[name="pw"]')) &&
                                    !checkDoc.querySelector('input[name="username"]') &&
                                    !checkDoc.querySelector('input[name="un"]'));

                            // If we find login form indicators, this is a login page (NOT post-login)
                            if (hasNetcommCSS || hasWmqg4CSS || hasUnPwFields || hasPasswordOnlyForm) {
                                const detectionType = hasWmqg4CSS ? 'wmqg4.css' :
                                    hasNetcommCSS ? 'netcomm.css' :
                                        hasPasswordOnlyForm ? 'password-only' : 'un/pw fields';
                                debugLog('✅ NetComm 3G/4G Router detected (frameset with ' + (nestedIframe ? 'nested iframe' : frameSrc) + ', ' + detectionType + ')');
                                return cacheAndReturn('NetComm3G4G');
                            }

                            // No login form found - check if this is a post-login page
                            const isPostLoginFrame = frameSrc.includes('wizard') ||
                                frameSrc.includes('sta.htm') ||
                                frameSrc.includes('status') ||
                                frameSrc.includes('admin') ||
                                frameSrc.includes('setup') ||
                                frameSrc.includes('config') ||
                                window.location.href.includes('index2.htm') ||
                                window.location.href.includes('/uir/') ||
                                window.location.href.includes('/adm/');

                            if (isPostLoginFrame) {
                                debugLog('⏭️ NetComm: Post-login page detected (wizard/status without login form), skipping detection');
                                return null; // Don't detect as login page
                            }
                        }
                    } catch (e) {
                        debugLog('⚠️ Cannot access iframe document (cross-origin): ' + e.message);
                    }
                }
            }

            // CSS detection for different firmware types
            const platypusCSS = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(link =>
                link.href.includes('platypus-netcomm.css')
            );
            const myzoneCSS = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(link =>
                link.href.includes('myzonestyle.css')
            );
            const ntcGuiCSS = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(link =>
                link.href.includes('gui-ntcstyle.css')
            );
            const bovineCSS = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(link =>
                link.href.includes('bovinestyle.css')
            );
            const wmqg4CSS = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(link =>
                link.href.includes('wmqg4.css')
            );
            // Generic netcomm.css detection (check both href attribute and resolved href)
            // Use case-insensitive selector and check all link tags
            const allLinks = Array.from(document.querySelectorAll('link'));
            const allStylesheets = allLinks.filter(link => {
                const rel = link.getAttribute('rel') || '';
                return rel.toLowerCase() === 'stylesheet';
            });

            const genericNetcommCSS = allStylesheets.some(link => {
                const hrefAttr = (link.getAttribute('href') || '').toLowerCase();
                const hrefProp = (link.href || '').toLowerCase();
                return hrefAttr.includes('netcomm.css') || hrefProp.includes('netcomm.css');
            });

            // Banner/branding detection (case-insensitive, handles both dash and underscore)
            const netcommBanner = document.querySelector('img[src*="NetComm_GUI_banner"]') ||
                document.querySelector('img[src*="netcomm_gui_banner"]') ||
                document.querySelector('img[src*="myzone-banner"]') ||
                document.querySelector('img[src*="ntc-gui-banner"]') ||
                document.querySelector('img[src*="NTC-GUI-banner"]') ||
                document.querySelector('img[src*="netcomm"]');
            const netcommLink = Array.from(document.querySelectorAll('area[href*="netcomm.com.au"]')).length > 0 ||
                document.body && document.body.textContent.includes('www.netcomm.com.au') ||
                document.body && document.body.textContent.includes('NetComm Wireless');

            // Form field detection (standard fields: name="username"/"password")
            const netcommUsernameField = document.querySelector('input[name="username"]');
            const netcommPasswordField = document.querySelector('input[name="password"]');
            // Generic firmware fields (name="un"/"pw" - 4GM3W and similar models)
            const netcommUnField = document.querySelector('input[name="un"]');
            const netcommPwField = document.querySelector('input[name="pw"]');
            // wmqg4.css password-only field (name="PS" - System Password)
            const netcommPSField = document.querySelector('input[name="PS"]');

            // Support multiple button types and values: "Submit", "Login", or any button in form
            const netcommSubmitButton = document.querySelector('input[type="submit"][value="Submit"]') ||
                document.querySelector('input[type="submit"]') ||
                document.querySelector('input[type="button"][value="Submit"]') ||
                document.querySelector('input[type="button"][value="Login"]') ||
                document.querySelector('input[type="button"][name="submit"]') ||
                ((netcommUsernameField && netcommPasswordField) ||
                    (netcommUnField && netcommPwField) &&
                    document.querySelector('input[type="button"]'));
            const netcommLoginForm = document.querySelector('form[name="form"]') ||
                document.querySelector('form[name="login"]');

            // Tab-based interface detection (MyZone/NTC models)
            const hasLoginTabImageMap = Array.from(document.querySelectorAll('area')).some(area =>
                area.href.includes('gui-login.html')
            );
            const hasLoginTabRotated = document.querySelector('#tab-login a[href*="gui-login.html"]') ||
                document.querySelector('.Rotate-90 a[href*="gui-login.html"]');
            const hasLoginTab = hasLoginTabImageMap || hasLoginTabRotated;

            // Status page detection (shows tabs but not login form)
            const isStatusPage = (window.location.href.includes('index.html') ||
                window.location.href.includes('indexn.html') ||
                window.location.href.includes('Start.html')) &&
                hasLoginTab && !netcommUsernameField;

            // Login page detection (gui-login.html with actual form)
            const isLoginPage = window.location.href.includes('gui-login.html') ||
                (netcommUsernameField && netcommPasswordField);

            // Product title detection
            const netcommProductTitle = document.getElementById('pageTitle');
            const hasMyZoneTitle = document.title && (document.title.includes('MyZone') ||
                document.title.includes('NetComm Wireless') ||
                document.title.includes('Basic Login'));

            // Generic netcomm.css firmware multi-factor detection (4GM3W, etc.)
            // REQUIRES netcomm.css CSS file PLUS at least 2 additional indicators to avoid false positives
            let genericNetcommDetected = false;
            if (genericNetcommCSS) {
                let indicators = 0;
                let indicatorList = [];

                // Indicator 1: Form fields un/pw
                if (netcommUnField && netcommPwField) {
                    indicators++;
                    indicatorList.push('un/pw fields');
                }

                // Indicator 2: Form action xxx.htm (very specific)
                const formActionXxx = document.querySelector('form[action="xxx.htm"]');
                if (formActionXxx) {
                    indicators++;
                    indicatorList.push('xxx.htm action');
                }

                // Indicator 3: Model name pattern in page text (4GM3W, 3G/4G...WiFi Router, etc.)
                const hasModelName = document.body && (
                    document.body.textContent.match(/\b[34]G[MW]\d+[A-Z]*\b/) ||  // Matches 4GM3W, 3GW15, etc.
                    (document.body.textContent.includes('3G/4G') && document.body.textContent.includes('WiFi Router')) ||
                    (document.body.textContent.includes('ADSL') && document.body.textContent.includes('WiFi'))
                );
                if (hasModelName) {
                    indicators++;
                    indicatorList.push('model name');
                }

                // Indicator 4: Hidden fields rd + rd2 + Nrd (specific pattern)
                const hasHiddenFields = document.querySelector('input[name="rd"]') &&
                    document.querySelector('input[name="rd2"]') &&
                    document.querySelector('input[name="Nrd"]');
                if (hasHiddenFields) {
                    indicators++;
                    indicatorList.push('hidden fields');
                }

                // Indicator 5: JavaScript goto() function with index2.htm redirect
                const scriptContent = Array.from(document.querySelectorAll('script')).map(s => s.textContent).join('');
                const hasGotoFunction = scriptContent.includes('function goto()') &&
                    scriptContent.includes('index2.htm');
                if (hasGotoFunction) {
                    indicators++;
                    indicatorList.push('goto() function');
                }

                debugLog('🔍 Generic NetComm CSS detected, checking indicators: ' + indicatorList.join(', ') + ' (total: ' + indicators + ')');

                // Require at least 2 additional indicators beyond netcomm.css
                if (indicators >= 2) {
                    genericNetcommDetected = true;
                    debugLog('✅ Generic NetComm firmware detected with ' + indicators + ' indicators: ' + indicatorList.join(', '));
                } else {
                    debugLog('⚠️ Generic NetComm CSS found but insufficient indicators (' + indicators + '/2 required)');
                }
            }

            // Password-only form detection (wmqg4.css models with System Password field "PS")
            const hasPasswordOnlyForm = document.querySelector('form[name="LOGIN"]') ||
                netcommPSField ||
                ((netcommPasswordField || netcommPwField) && !netcommUsernameField && !netcommUnField);

            // Require CSS OR (banner AND (form fields OR login tab)) OR generic firmware detection to avoid false positives
            const hasNetCommBranding = platypusCSS || myzoneCSS || ntcGuiCSS || bovineCSS || wmqg4CSS || genericNetcommDetected ||
                (netcommBanner && (netcommLink || netcommProductTitle || hasMyZoneTitle));
            const hasNetCommLoginForm = (netcommUsernameField && netcommPasswordField && netcommSubmitButton) ||
                (netcommUnField && netcommPwField && netcommSubmitButton) ||
                hasPasswordOnlyForm;

            // Detect if this is a NetComm device (either on login page or status page with login tab)
            if (hasNetCommBranding && (hasNetCommLoginForm || isStatusPage || isLoginPage)) {
                let deviceVariant = 'Unknown NetComm Router';
                if (platypusCSS) {
                    deviceVariant = netcommProductTitle ? netcommProductTitle.textContent.trim() : 'NetComm Platypus Router';
                } else if (myzoneCSS) {
                    deviceVariant = 'NetComm MyZone 3G WiFi';
                } else if (ntcGuiCSS) {
                    deviceVariant = 'NetComm NTC 3G WiFi';
                } else if (bovineCSS) {
                    deviceVariant = 'NetComm Advanced Login (Bovine)';
                } else if (wmqg4CSS) {
                    deviceVariant = 'NetComm System Status (Password-Only)';
                } else if (genericNetcommCSS) {
                    // Try to extract model name from page text
                    const modelMatch = document.body && document.body.textContent.match(/\b([34]G[MW]\d+[A-Z]*)\b/);
                    if (modelMatch) {
                        deviceVariant = 'NetComm ' + modelMatch[1];
                    } else {
                        deviceVariant = 'NetComm 3G/4G Router (Generic)';
                    }
                } else if (hasMyZoneTitle) {
                    deviceVariant = document.title;
                }

                debugLog('✅ NetComm 3G/4G Router detected (' + deviceVariant + ', ' +
                    (isStatusPage ? 'status page' : isLoginPage ? 'login page' : 'direct login') + ')');
                return cacheAndReturn('NetComm3G4G');
            }

            // Cudy Router detection (WR series, LT series, AC series, etc.)
            // Uses LuCI framework (OpenWrt-based)
            // Two firmware variants:
            // 1. Newer firmware (WR11000, etc.): luci_password2 field with SHA256 hashing via sysauth.js
            // 2. Older firmware (WR1300E, etc.): luci_password field with direct submission (no hashing)
            // Modal ID: cbi-modal-auth
            // Form action: /cgi-bin/luci/
            // Username: hardcoded to "admin" in hidden field
            const cudyCopyright = document.body && document.body.textContent.includes('Cudy Technology');
            const cudyLink = document.querySelector('a[href*="www.cudy.com"]') ||
                document.querySelector('a[href*="cudy.com"]');
            const cudyModal = document.getElementById('cbi-modal-auth');
            const cudyForm = document.querySelector('form[action*="cgi-bin/luci"]');
            const cudyPasswordField = document.getElementById('luci_password2') ||  // Newer firmware (hashed)
                document.getElementById('luci_password');     // Older firmware (direct)
            const cudyUsernameField = document.querySelector('input[name="luci_username"]');
            const cudyLogo = document.querySelector('img[src*="loginlogo.png"]');
            const cudySysAuthScript = document.querySelector('script[src*="sysauth.js"]');

            // Model name detection (from title or page content)
            let cudyModelName = '';
            if (document.title && (document.title.match(/WR\d+/) || document.title.match(/LT\d+/) || document.title.match(/AC\d+/))) {
                cudyModelName = document.title;
            } else if (document.body) {
                const modelMatch = document.body.textContent.match(/HW:\s*(WR\d+|LT\d+|AC\d+)/);
                if (modelMatch) {
                    cudyModelName = modelMatch[1];
                }
            }

            if (cudyCopyright && cudyLink && cudyModal && cudyForm && cudyPasswordField) {
                const firmwareType = cudySysAuthScript ? 'newer firmware with SHA256 hashing' : 'older firmware with direct submission';
                const cudyDetectionDetails = 'Model: ' + (cudyModelName || 'Unknown Cudy Router') + ', ' + firmwareType;
                debugLog('✅ Cudy Router detected (' + cudyDetectionDetails + ')');
                return cacheAndReturn('CudyRouter');
            }

            // TRENDnet Switch detection (TEG series managed switches + TI-PG industrial switches)
            // Supports multiple firmware types:
            // - Old firmware (v2.0R): Traditional HTML with form in source
            // - Vue.js firmware (v1.5R+): Vue.js/Element UI components
            // - React SPA firmware (v1.0R+): React Single Page Application with hash routing
            // May be in iframe (index.html → main.html) or direct page
            // Matches: TEG-448WS, TEG-3102WS, TI-PG743Bi, etc.
            const trendnetTitle = document.title && document.title.match(/(TEG-\w+|TI-PG\w+)/);
            const trendnetModelName = trendnetTitle ? trendnetTitle[0] : '';
            const hasTRENDnetTitle = document.title && document.title.includes('TRENDnet');

            const trendnetIframe = document.querySelector('iframe[src*="main.html"]');
            const trendnetCopyright = document.body && document.body.textContent.includes('TRENDnet');
            const trendnetLoginURL = window.location.pathname.includes('/iss/login.html');

            // React SPA detection (TEG-3102WS, etc.)
            const hasReactApp = document.querySelector('#app') || document.querySelector('[id="app"]');
            const hasReactScripts = document.querySelector('script[src*="chunk.js"]') ||
                document.querySelector('script[src*="react"]');
            const hasHashRouting = window.location.hash === '#/' || window.location.hash === '';
            const isIndexPage = window.location.pathname.includes('index.html') ||
                window.location.pathname === '/' ||
                window.location.pathname.endsWith('/');
            const isReactSPA = hasReactApp && hasReactScripts && hasTRENDnetTitle && isIndexPage && hasHashRouting;

            // Avoid false positives on post-login pages (system info, statistics, etc.)
            const isPostLoginPage = window.location.pathname.includes('deviceinfo') ||
                window.location.pathname.includes('statistics') ||
                window.location.pathname.includes('status') ||
                window.location.pathname.includes('config') ||
                window.location.href.includes('tn_');

            // Check main document for form fields (multiple firmware variants)
            // New firmware (Vue.js): Two password field variants:
            // - TEG models: input#Password[name="password"]
            // - TPE models: input#pwd[name="password"]
            let trendnetUsernameFieldNew = document.querySelector('input#Username[name="username"]');
            let trendnetPasswordFieldNew = document.querySelector('input#Password[name="password"]') ||
                document.querySelector('input#pwd[name="password"]');
            let trendnetLoginButtonNew = document.querySelector('button#Login');

            // Industrial (TI-PG): input#username_tmp, input#password_tmp, button#Login
            let trendnetUsernameFieldIndustrial = document.querySelector('input#username_tmp[name="username"]');
            let trendnetPasswordFieldIndustrial = document.querySelector('input#password_tmp[name="password"]');
            let trendnetLoginButtonIndustrial = document.querySelector('button.login-button#Login');

            // Old firmware (traditional): Two variants:
            // - TEG managed: input[name="Login"]#Login, input[name="Password"]#Password
            // - TEG EdgeSmart: input[name="username"]#Login, input[name="password"]#Password
            let trendnetUsernameFieldOld = document.querySelector('input[name="Login"]#Login') ||
                document.querySelector('input#Login[name="username"]');
            let trendnetPasswordFieldOld = document.querySelector('input[name="Password"]#Password') ||
                document.querySelector('input#Password[name="password"]');
            let trendnetLoginButtonOld = document.querySelector('button#login_ok') ||
                document.querySelector('input[type="submit"]');

            // Very old firmware (password-only): input[name="passwd"], no username field
            let trendnetPasswordFieldVeryOld = document.querySelector('input[name="passwd"][type="password"]');
            let trendnetLoginButtonVeryOld = document.querySelector('form[name="login"] input[type="submit"]');

            // If not in main document, check iframe
            if (!trendnetUsernameFieldNew && !trendnetUsernameFieldIndustrial && !trendnetUsernameFieldOld && trendnetIframe) {
                try {
                    const iframeDoc = trendnetIframe.contentDocument || trendnetIframe.contentWindow.document;
                    trendnetUsernameFieldNew = iframeDoc.querySelector('input#Username[name="username"]');
                    trendnetPasswordFieldNew = iframeDoc.querySelector('input#Password[name="password"]') ||
                        iframeDoc.querySelector('input#pwd[name="password"]');
                    trendnetLoginButtonNew = iframeDoc.querySelector('button#Login');
                    trendnetUsernameFieldIndustrial = iframeDoc.querySelector('input#username_tmp[name="username"]');
                    trendnetPasswordFieldIndustrial = iframeDoc.querySelector('input#password_tmp[name="password"]');
                    trendnetLoginButtonIndustrial = iframeDoc.querySelector('button.login-button#Login');
                    trendnetUsernameFieldOld = iframeDoc.querySelector('input[name="Login"]#Login') ||
                        iframeDoc.querySelector('input#Login[name="username"]');
                    trendnetPasswordFieldOld = iframeDoc.querySelector('input[name="Password"]#Password') ||
                        iframeDoc.querySelector('input#Password[name="password"]');
                    trendnetLoginButtonOld = iframeDoc.querySelector('button#login_ok') ||
                        iframeDoc.querySelector('input[type="submit"]');
                    trendnetPasswordFieldVeryOld = iframeDoc.querySelector('input[name="passwd"][type="password"]');
                    trendnetLoginButtonVeryOld = iframeDoc.querySelector('form[name="login"] input[type="submit"]');
                } catch (e) {
                    // Cross-origin iframe, can't access
                }
            }

            const hasTRENDnetNewForm = trendnetUsernameFieldNew && trendnetPasswordFieldNew && trendnetLoginButtonNew;
            const hasTRENDnetIndustrialForm = trendnetUsernameFieldIndustrial && trendnetPasswordFieldIndustrial && trendnetLoginButtonIndustrial;
            const hasTRENDnetOldForm = trendnetUsernameFieldOld && trendnetPasswordFieldOld && trendnetLoginButtonOld;
            const hasTRENDnetVeryOldForm = trendnetPasswordFieldVeryOld && trendnetLoginButtonVeryOld; // Password-only
            const hasElementUI = document.querySelector('.el-input__inner') || document.querySelector('.el-button');
            const isLoginURL = window.location.pathname.includes('login') || window.location.pathname.includes('cgi_login');

            // Detect TRENDnet login page if we're NOT on a post-login page AND:
            // 1. We find actual login form fields (new/industrial/old/very old firmware), OR
            // 2. Model name + login URL + branding (Vue.js SPAs), OR
            // 3. React SPA with TRENDnet branding + index page + hash routing, OR
            // 4. Login URL + TRENDnet copyright (for EdgeSmart models without "TRENDnet" in title)
            if (!isPostLoginPage && (hasTRENDnetNewForm || hasTRENDnetIndustrialForm || hasTRENDnetOldForm || hasTRENDnetVeryOldForm ||
                (trendnetModelName && isLoginURL && (hasElementUI || trendnetCopyright)) ||
                isReactSPA ||
                (isLoginURL && trendnetCopyright && (hasTRENDnetOldForm || hasTRENDnetVeryOldForm)))) {
                const firmwareType = hasTRENDnetNewForm ? 'new firmware (Vue.js)' :
                    (hasTRENDnetIndustrialForm ? 'Industrial (TI-PG)' :
                        (hasTRENDnetOldForm ? 'old firmware (EdgeSmart)' :
                            (hasTRENDnetVeryOldForm ? 'very old firmware (password-only)' :
                                (isReactSPA ? 'React SPA' : 'unknown'))));
                debugLog('✅ TRENDnet Switch login page detected (Model: ' + (trendnetModelName || 'Unknown TRENDnet') + ', ' + firmwareType + ')');
                return cacheAndReturn('TRENDnet');
            }

            // Tenda Switch detection (TEG series, G series managed switches)
            // Uses Vue.js framework with ReasyUI components
            // Password-only login (username hardcoded to "admin")
            // Unique identifiers: Tenda logo, tendacn.com/tenda.com.cn, Shenzhen Tenda Technology copyright
            const tendaLogo = document.querySelector('img[src*="logo_tenda.png"]');
            const tendaCopyright = document.body && document.body.textContent.includes('Shenzhen Tenda Technology');
            const tendaWebsite = document.body && (document.body.textContent.includes('tendacn.com') ||
                document.body.textContent.includes('tenda.com.cn') ||
                document.querySelector('a[href*="tendacn.com"]') ||
                document.querySelector('a[href*="tenda.com.cn"]'));
            const tendaWrapClass = document.querySelector('.wrap.tenda');
            const tendaPasswordField = document.querySelector('input[type="password"][data-name="password"]');
            const tendaLoginButton = document.querySelector('button.v-button.v-button--primary');
            const tendaVueForm = document.querySelector('.v-form.login-form');
            const tendaReasyUI = document.querySelector('link[href*="reasy_style.css"]') ||
                document.querySelector('script[src*="reasyUI_libs.js"]');

            // Model name detection (from title or page content)
            let tendaModelName = '';
            if (document.title) {
                // TEG models: "Tenda TEG2228P-24-410W"
                const tegMatch = document.title.match(/Tenda\s+(TEG[\w-]+)/);
                if (tegMatch) {
                    tendaModelName = tegMatch[1];
                } else {
                    // G models: "Tenda G2228P" in title
                    const gMatchTitle = document.title.match(/Tenda\s+(G\d+\w*)/);
                    if (gMatchTitle) {
                        tendaModelName = gMatchTitle[1];
                    } else {
                        // G models (alternative): "Welcome to G2224D" in page content
                        const welcomeDiv = document.querySelector('.title');
                        if (welcomeDiv && welcomeDiv.textContent) {
                            const gMatchWelcome = welcomeDiv.textContent.match(/Welcome to\s+(G\d+\w*)/);
                            if (gMatchWelcome) {
                                tendaModelName = gMatchWelcome[1];
                            }
                        }
                    }
                }
            }

            // Require multiple indicators for robust detection
            if (tendaLogo && tendaCopyright && tendaWebsite && tendaPasswordField && tendaLoginButton) {
                const tendaDetectionDetails = 'Model: ' + (tendaModelName || 'Unknown Tenda Switch') + ', Vue.js/ReasyUI interface';
                debugLog('✅ Tenda Switch detected (' + tendaDetectionDetails + ')');
                return cacheAndReturn('TendaSwitch');
            }

            // BaiCells CPE detection (LuCI-based CPE devices) BEFORE logged-in page check
            // BaiCells CPE login page has <header> and <footer> elements which would trigger
            // the logged-in heuristic below and cause a false negative
            const baicellsTitle = document.title === 'BaiCells CPE';
            const baicells4GHeader = document.querySelector('h1.h1-4G');
            const baicellsFooter = document.querySelector('footer');
            const baicells4GMatch = baicells4GHeader && baicells4GHeader.textContent.includes('4G Router');
            const baicellsFooterMatch = baicellsFooter && baicellsFooter.textContent.includes('Baicells CPE');

            // Check if this is a BaiCells CPE page (login or logged-in)
            if (baicellsTitle || baicells4GMatch || baicellsFooterMatch) {
                // Now determine if it's the login page or already logged in
                // Logged-in indicators:
                // 1. URL contains stok token (session token): /cgi-bin/luci/;stok=...
                // 2. Title has additional text after "BaiCells CPE" (e.g., "BaiCells CPE - Overview")
                // 3. Login form is not present
                const hasStokToken = path.includes(';stok=');
                const titleHasMoreThanBase = document.title.length > 'BaiCells CPE'.length;
                const hasLoginForm = document.querySelector('input[name="luci_username"]') &&
                    document.querySelector('input[name="luci_password"]');

                if (hasStokToken || (titleHasMoreThanBase && !hasLoginForm)) {
                    debugLog('✅ BaiCells CPE detected but already logged in - skipping');
                    return null; // Already logged in, not a login page
                }

                // It's a login page
                debugLog('✅ BaiCells CPE login page detected');
                return cacheAndReturn('BaiCellsCPE');
            }

            // Check for OPNsense login page (BEFORE generic logged-in heuristic)
            // OPNsense has <main> and <header> elements on its login page which would trigger the heuristic below
            const opnsenseTitle = document.title && document.title.includes('OPNsense');
            const opnsenseLink = document.querySelector('a[href*="opnsense.org"]');
            const opnsenseCopyright = document.body && document.body.textContent.includes('Deciso B.V.');
            const opnsenseBodyClass = document.body && document.body.classList.contains('page-login');
            const opnsenseUsernameField = document.getElementById('usernamefld');
            const opnsensePasswordField = document.getElementById('passwordfld');
            const opnsenseSubmitBtn = document.querySelector('button[type="submit"][name="login"]');

            if ((opnsenseTitle || opnsenseLink || (opnsenseCopyright && opnsenseBodyClass))) {
                if (opnsenseUsernameField && opnsensePasswordField && opnsenseSubmitBtn) {
                    debugLog('✅ OPNsense login page detected');
                    return cacheAndReturn('OPNsense');
                }
            }

            // Check for pfSense login page (BEFORE generic logged-in heuristic)
            // pfSense has similar structure to OPNsense but with different branding
            const pfsenseTitle = document.title && document.title.includes('pfSense');
            const pfsenseLogo = document.querySelector('svg#logo title') &&
                document.querySelector('svg#logo title').textContent.includes('pfSense');
            const pfsenseLink = document.querySelector('a[href*="pfsense.org"]');
            const pfsenseNetgateLink = document.querySelector('a[href*="netgate.com"]');
            const pfsenseLoginText = document.body && document.body.textContent.includes('Login to pfSense');
            const pfsenseUsernameField = document.getElementById('usernamefld');
            const pfsensePasswordField = document.getElementById('passwordfld');
            const pfsenseSubmitBtn = document.querySelector('input[type="submit"][name="login"]');

            if ((pfsenseTitle || pfsenseLogo || pfsenseLink || pfsenseNetgateLink || pfsenseLoginText)) {
                if (pfsenseUsernameField && pfsensePasswordField && pfsenseSubmitBtn) {
                    debugLog('✅ pfSense login page detected');
                    return cacheAndReturn('pfSense');
                }
            }

            const mainContent = document.querySelector('main') ||
                document.querySelector('.mainContent') ||
                document.querySelector('.content--ab097') ||
                document.querySelector('.container--8eff7');

            const headerElement = document.querySelector('header') ||
                document.querySelector('.header--c92b6') ||
                document.querySelector('.appHeader');

            const navElement = document.querySelector('nav') ||
                document.querySelector('.nav') ||
                document.querySelector('.appGlobalSideNav');

            const isLoggedInPage = document.querySelector('.appGlobalSideNav') ||  // Wave navigation after login
                document.querySelector('.main__5mSdiII8') ||      // Wave main content after login
                document.querySelector('.content__rVhGRxxt');    // Wave content container after login

            // If we find elements that appear after login (main, header, nav), we're not on a login page
            // But exclude BlinQ pages which have these elements but are still login pages
            if ((mainContent || headerElement || navElement || isLoggedInPage) && !isBlinqLoginPage) {
                // Additional check: if we're on a login page, these elements would typically not exist
                // or would have different class names
                return null; // Not on a login page
            }

            // Check for Ubiquiti EdgeSwitch and EdgePower
            const edgeProduct = document.querySelector('.product');
            if (edgeProduct && (edgeProduct.textContent.includes('EdgeSwitch') || edgeProduct.textContent.includes('EdgePower'))) {
                const usernameField = document.querySelector('input[name="username"]');
                const passwordField = document.querySelector('input[name="password"]');
                const submitButton = document.querySelector('button[type="submit"]');

                if (usernameField && passwordField && submitButton) {
                    const deviceType = edgeProduct.textContent.includes('EdgePower') ? 'EdgePower' : 'EdgeSwitch';
                    debugLog(`✅ Ubiquiti ${deviceType} detected`);
                    return cacheAndReturn('UBNT_INFRA');
                }
            }

            // Check for Aviat radios (WTM series, Eclipse series, etc.)
            // Aviat radios have a very specific login page structure:
            // 1. Form with id="loginForm" and onsubmit="return window.login();"
            // 2. Banner div with id="login_banner" showing unit type
            // 3. Standard username/password fields
            // 4. Custom AJAX login to /wtmlogin endpoint
            const aviatLoginForm = document.getElementById('loginForm');
            const aviatLoginBanner = document.getElementById('login_banner');
            const aviatUsername = document.getElementById('username');
            const aviatPassword = document.getElementById('password');

            if (aviatLoginForm && aviatLoginBanner && aviatUsername && aviatPassword) {
                // Verify this is actually an Aviat device by checking form submission
                const formOnSubmit = aviatLoginForm.getAttribute('onsubmit');
                const hasLoginBanner = aviatLoginBanner.textContent.length > 0;

                if (formOnSubmit && formOnSubmit.includes('window.login') && hasLoginBanner) {
                    debugLog('✅ Aviat radio detected:', aviatLoginBanner.textContent);
                    return cacheAndReturn('Aviat');
                }
            }

            // Check for Schneider Electric APC Smart-UPS controllers
            // Both old and new firmware versions use the same field names but different paths
            // Old firmware: /logon.htm with action="/Forms/login1"
            // New firmware: /NMC/{random}/logon.htm with action="/NMC/{random}/Forms/login1"
            const apcUsernameField = document.querySelector('input[name="login_username"]');
            const apcPasswordField = document.querySelector('input[name="login_password"]');
            const apcLoginForm = document.querySelector('form[action*="/Forms/login1"]');
            const apcTitle = document.title;

            if (apcUsernameField && apcPasswordField && apcLoginForm) {
                // Additional verification: check for APC-specific elements
                const isOldFirmware = apcTitle && apcTitle.includes('APC | Log On');
                const isNewFirmware = path.includes('/logon.htm') && apcLoginForm.querySelector('select[name="prefLanguage"]');
                const hasAPCLink = document.querySelector('a[href*="apc.com"]');

                if ((isOldFirmware || isNewFirmware || hasAPCLink) && path.includes('logon.htm')) {
                    const firmwareType = isOldFirmware ? 'old' : 'new';
                    debugLog(`✅ Schneider Electric APC Smart-UPS detected (${firmwareType} firmware)`);
                    return cacheAndReturn('SchneiderUPS');
                }
            }

            // Check for Netonix switches
            const netonixProduct = document.querySelector('.product');
            if (netonixProduct && netonixProduct.textContent.includes('WISP Switch')) {
                return cacheAndReturn('Netonix');
            }

            // Check for Ubiquiti Fiber OLT (8-port and OLT4 models)
            // MUST also check for login form fields - the admin panel also shows .product='Fiber OLT'
            // without this check, detectLoginType() returns UBNT_INFRA on the admin panel causing an infinite loop
            const oltProduct = document.querySelector('.product');
            if (oltProduct) {
                const productText = oltProduct.textContent.trim();
                if (productText === 'Fiber OLT' || productText === 'Fiber OLT4') {
                    const oltUsernameField = document.querySelector('input[name="username"]') || document.getElementById('username');
                    const oltPasswordField = document.querySelector('input[name="password"]') || document.getElementById('password');
                    const oltSubmitButton = document.querySelector('button[type="submit"]');
                    if (oltUsernameField && oltPasswordField && oltSubmitButton) {
                        return cacheAndReturn('UBNT_INFRA');
                    }
                }
            }

            // Check for Ubiquiti Fiber ONUs
            const onuProductName = document.querySelector('#product_name');
            if (onuProductName && onuProductName.textContent.trim() === 'Fiber' && path.includes('/login.html')) {
                return cacheAndReturn('UBNT_CUSTOMER');
            }

            // Check for Ubiquiti M-series devices (older AirOS/airMAX) BEFORE Wave detection
            // These have /login.cgi path and AirOS logo, should not be detected as Wave
            if (path.includes('/login.cgi')) {
                const usernameField = document.getElementById('username');
                const passwordField = document.getElementById('password');
                const airosLogo = document.querySelector('img[src*="airos_logo"]');
                const loginTable = document.querySelector('.loginsubtable');

                if (usernameField && passwordField && (airosLogo || loginTable)) {
                    debugLog('✅ UBNT M-series (AirOS) login page detected - treating as UBNT_INFRA');
                    // Note: M-series infra and customer devices have identical login pages
                    // Cannot distinguish at login time, defaulting to UBNT_INFRA
                    return cacheAndReturn('UBNT_INFRA');
                }
            }

            // Check for Wave MLO5 and MLO6 devices - only on login pages
            if (path.includes('/login') || path.includes('/signin')) {
                const waveMloProduct = document.querySelector('.product');
                if (waveMloProduct && (waveMloProduct.textContent.includes('MLO5') || waveMloProduct.textContent.includes('MLO6'))) {
                    return cacheAndReturn('Wave');
                }

                // Additional check for Wave MLO5/MLO6 in the login page HTML
                const loginForm = document.querySelector('form');
                if (loginForm && (loginForm.innerHTML.includes('MLO5') || loginForm.innerHTML.includes('MLO6'))) {
                    return cacheAndReturn('Wave');
                }

                // Check for Wave MLO5/MLO6 in body or other elements
                if (document.body && (document.body.innerHTML.includes('MLO5') || document.body.innerHTML.includes('MLO6'))) {
                    return cacheAndReturn('Wave');
                }
            }

            // Check for VSol GPON OLT
            if (path.includes('/action/login.html') ||
                (document.title.includes('OLT Web Management Interface') &&
                    document.getElementById('user') &&
                    document.getElementById('pass'))) {
                return cacheAndReturn('VSOL_INFRA');
            }

            // Check for VSol ONUs - unique detection based on Chinese language selector
            // VSol ONUs have a distinctive language selector with English and Chinese characters
            // Only log debug info occasionally to reduce console spam (every 25th attempt or first attempt)
            const shouldLogVSolDebug = detectionAttempts === 1 || detectionAttempts % 25 === 0;

            const languageSelector = document.querySelector('select[name="selectLanguage"]');
            const englishOption = document.querySelector('option[value="0"]');
            const chineseOption = document.querySelector('option[value="1"]');

            if (languageSelector) {
                if (englishOption && chineseOption) {
                    // Verify the options have the expected text (English and Chinese characters)
                    const englishText = englishOption.textContent;
                    const chineseText = chineseOption.textContent;

                    // VSol ONUs have "English" and Chinese characters in the language selector
                    // The English option has " English" (with leading space) and the Chinese option has Chinese characters
                    const hasEnglish = englishText.includes('English'); // Check if it contains "English" (handles space variations)
                    const hasChinese = /[\u4e00-\u9fff]/.test(chineseText.trim()); // Check if Chinese characters exist

                    if (hasEnglish && hasChinese) {
                        // Additional verification: check for typical VSol ONU elements
                        const loginForm = document.querySelector('form[action*="login.cgi"]');
                        const captchaField = document.getElementById('validateCode');
                        const captchaImages = document.querySelectorAll('img[id^="img"]');

                        if (loginForm && captchaField && captchaImages.length === 5) {
                            debugLog('✅ VSOL_CUSTOMER: VSol XPON ONU with captcha detected');
                            return cacheAndReturn('VSOL_CUSTOMER');
                        }
                    }
                }
            }

            // Check for VSol D401 ONUs - English/Portuguese language toggle with client-side captcha
            // D401 ONUs have a distinctive language toggle between English and Portuguese (not Chinese)
            // and use a JavaScript-generated captcha displayed in a readonly input field
            const d401Title = document.title && document.title.includes('D401');
            const d401UsernameField = document.getElementById('Frm_Username');
            const d401PasswordField = document.getElementById('Frm_Password');
            const d401IdentCodeField = document.getElementById('Frm_IdentCode');
            const d401CheckCodeField = document.getElementById('checkCode');
            const portugueseToggle = document.getElementById('TestLang01');

            if (d401Title && d401UsernameField && d401PasswordField && d401IdentCodeField && d401CheckCodeField) {
                // Additional verification: check for Portuguese language toggle
                const hasPortuguese = portugueseToggle && portugueseToggle.textContent &&
                    portugueseToggle.textContent.includes('Portuguese');

                if (hasPortuguese || d401CheckCodeField.readOnly) {
                    debugLog('✅ VSOL_CUSTOMER: VSol D401 ONU detected');
                    return cacheAndReturn('VSOL_CUSTOMER');
                }
            }

            // Check for VSol Wifi Routers - canvas-based captcha
            // VSol Wifi Routers use Vue.js with a canvas captcha (id="s-canvas")
            const canvasCaptcha = document.getElementById('s-canvas');
            const vueApp = document.getElementById('app');

            if (canvasCaptcha && vueApp) {
                // Additional verification: check for typical VSol Wifi Router elements
                const captchaInput = document.querySelector('input[placeholder*="captcha"]') ||
                    document.querySelector('input[placeholder*="Captcha"]');
                const loginButton = document.querySelector('button.el-button--primary');

                if (captchaInput && loginButton) {
                    debugLog('✅ VSOL_WIFI_ROUTER: VSol Wifi Router with canvas captcha detected');
                    return cacheAndReturn('VSOL_WIFI_ROUTER');
                }
            }

            // Generic Wave detection - but exclude paths that are clearly not Wave
            // Check for Wave in document title OR in model text elements
            // MLO models have "Wave" in page title, 60GHz models have "Wave" in model text with "Ubiquiti" title

            // Use querySelectorAll to find all matching elements, then find the one with "wave" in it
            const waveModelTextElements = document.querySelectorAll('.modelText--235d2, .modelTextForm--5cf36');
            let waveModelText = null;

            // Loop through elements to find the one that contains "wave"
            for (const element of waveModelTextElements) {
                const textContent = element.textContent.toLowerCase();
                const dataLabel = element.getAttribute('data-label')?.toLowerCase() || '';
                const childWithDataLabel = element.querySelector('[data-label]');
                const childDataLabel = childWithDataLabel?.getAttribute('data-label')?.toLowerCase() || '';

                if (textContent.includes('wave') || dataLabel.includes('wave') || childDataLabel.includes('wave')) {
                    waveModelText = element;
                    break;
                }
            }

            // Check for Wave factory default setup pages (works even without username/password fields)
            // This check happens AFTER we confirm it's a Wave device but BEFORE checking for login fields
            if (path.includes('/login') && waveModelText) {
                // Factory default has TWO pages:
                // 1) Country selection page with "Please set up your device" (NO username/password fields)
                // 2) Account creation page with "Create your local account" (HAS username/password fields)
                const setupHeading = document.querySelector('[data-label="Please set up your device"]');
                const createAccountHeading = document.querySelector('[data-label="Create your local account"]');

                // Detect EITHER page of the factory default flow by checking for the distinctive headings
                if (setupHeading || createAccountHeading) {
                    // Only show notification and log ONCE
                    if (!waveFactoryDefaultDetected) {
                        debugLog('⚠️ Wave factory default setup page detected - no login will be attempted');
                        GM_notification({
                            text: 'Wave is on factory defaults, no login will be attempted',
                            title: 'Wave Factory Default Detected',
                            timeout: 5000
                        });
                        waveFactoryDefaultDetected = true;
                        scriptActive = false; // Stop the detection loop
                        detectionComplete = true; // Mark detection as complete
                    }
                    return null; // Return null to prevent login attempt
                }
            }

            // Check for Ubiquiti gen3 firmware - React-based login page (Wave 60GHz, AF60, AF60-LR, etc.)
            // Both Wave 60GHz and AirFiber 60 use body.gen3, so check model/image to distinguish
            if (document.body && document.body.classList.contains('gen3') &&
                document.getElementById('username') && document.getElementById('password') &&
                document.querySelector('button[type="submit"]')) {
                var gen3ModelContainer = document.querySelector('.deviceModelContainer--6a4ce');
                var gen3ModelName = gen3ModelContainer ? gen3ModelContainer.textContent.toLowerCase() : '';
                var gen3DeviceImg = document.querySelector('img.deviceImage--2d297');
                var gen3ImgSrc = gen3DeviceImg ? (gen3DeviceImg.getAttribute('src') || '').toLowerCase() : '';
                if (gen3ModelName.includes('wave') || gen3ModelName.includes('mlo') ||
                    gen3ImgSrc.includes('wave')) {
                    debugLog('✅ Wave gen3 login page detected (model: ' + gen3ModelName + ')');
                    return cacheAndReturn('Wave');
                }
                debugLog('✅ Ubiquiti gen3 firmware login page detected (UBNT_INFRA) - model: ' + gen3ModelName);
                return cacheAndReturn('UBNT_INFRA');
            }

            if (path.includes('/login') && !path.includes('/login.cgi') && !path.includes('/login.html') &&
                document.getElementById('username') && document.getElementById('password')) {

                // Check if title contains "wave" or "mlo" (MLO models)
                if (document.title.toLowerCase().includes('wave') || document.title.toLowerCase().includes('mlo')) {
                    debugLog('✅ Wave login page detected (via title)');
                    return cacheAndReturn('Wave');
                }

                // Check if we found a model text element with "wave" in it
                if (waveModelText) {
                    debugLog('✅ Wave login page detected (via model text)');
                    return cacheAndReturn('Wave');
                }
            }

            if (document.getElementById('log_button')) {
                return cacheAndReturn('BaiCells');
            }

            // Check for Sophos XG Firewall login page BEFORE generic UBNT check
            // Only check if we find the distinctive Sophos logo first (lightweight pre-check)
            const sophosLogo = document.querySelector('img[src*="/images/logo/group-small-on-dark.png"]');

            if (sophosLogo) {
                // Logo found - do full Sophos XG check
                const sophosCopyright = document.getElementById('copyrightyear') || document.getElementById('copyrightyear2');
                const hasSophosCopyright = sophosCopyright && sophosCopyright.textContent.includes('Sophos');
                const sophosLanguageSelect = document.getElementById('languageid');
                const sophosUsernameField = document.getElementById('username');
                const sophosPasswordField = document.getElementById('password');
                const sophosLoginButton = document.querySelector('input[name="loginbutton"]');

                // Check language selector has 8-12 options (range for firmware flexibility)
                const langOptionCount = sophosLanguageSelect && sophosLanguageSelect.options ? sophosLanguageSelect.options.length : 0;
                const hasCorrectLanguageOptions = langOptionCount >= 8 && langOptionCount <= 12;

                // Debug logging only if logo was found
                debugLog('🔍 Sophos XG check: logo=true, copyright=' + !!sophosCopyright +
                    ' (hasSophos=' + hasSophosCopyright + ')' +
                    ', langSelect=' + !!sophosLanguageSelect +
                    ' (opts=' + langOptionCount + ', valid=' + hasCorrectLanguageOptions + ')' +
                    ', user=' + !!sophosUsernameField +
                    ', pass=' + !!sophosPasswordField +
                    ', btn=' + !!sophosLoginButton);

                // Be lenient on first detection if page not fully loaded
                // If we have logo + form fields + language selector element, assume Sophos
                // even if copyright text or option count isn't ready yet
                if (sophosLanguageSelect && sophosUsernameField && sophosPasswordField && sophosLoginButton) {
                    // We have all the structural elements, check if content is loaded
                    if (hasSophosCopyright || hasCorrectLanguageOptions) {
                        // Content is loaded - strong detection
                        debugLog('✅ Sophos XG Firewall login page detected (strong match)');
                        return cacheAndReturn('SophosXG');
                    } else {
                        // Content not loaded yet, but structure matches - assume Sophos
                        debugLog('✅ Sophos XG Firewall login page detected (structure match - content loading)');
                        return cacheAndReturn('SophosXG');
                    }
                }
            }

            // Check for SonicWall SonicOS login page
            // IMPORTANT: Only detect if we have the actual login form, not post-login pages
            const sonicWallLoginContainer = document.querySelector('.sw-login');
            const sonicWallLoginTrigger = document.querySelector('.sw-login__trigger');
            const sonicWallUsernameInput = document.querySelector('input[name="username"]');
            const sonicWallPasswordInput = document.querySelector('input[name="password"]');

            // Check if we're NOT on the dashboard/post-login page
            const sonicWallDashboard = document.querySelector('.fw-app-main');
            const sonicWallAppNav = document.querySelector('.fw-app-nav');
            const isDashboard = sonicWallDashboard || sonicWallAppNav || document.title === 'Firewall Management';

            // Only detect login page if we have the form AND we're NOT on the dashboard
            if (!isDashboard && sonicWallLoginContainer && sonicWallLoginTrigger &&
                sonicWallUsernameInput && sonicWallPasswordInput) {
                // Additional verification with SonicWall-specific elements
                const hasNetworkSecurityAppliance = document.body && document.body.textContent &&
                    document.body.textContent.includes('Network Security Appliance');
                const hasSonicWallLogo = document.querySelector('a[href*="sonicwall.com"]');
                const isSonicWallURL = window.location.href.includes('/sonicui/');

                // Require at least one branding element for positive identification
                if (isSonicWallURL || hasNetworkSecurityAppliance || hasSonicWallLogo) {
                    debugLog('✅ SonicWall SonicOS login page detected');
                    return cacheAndReturn('SonicWallSonicOS');
                }
            }

            // Check for Ruckus SmartZone controller login page BEFORE generic UBNT check
            // Ruckus uses /cas/login (CAS SSO) with standard input[name="username/password"] fields
            // which would otherwise be caught by the broad isUBNTLoginForm() fallback below.
            // Primary identifier: body.rks-login class (unique to Ruckus CAS login pages)
            const ruckusBody = document.body && document.body.classList.contains('rks-login');
            const ruckusBrandDiv = document.querySelector('div.brand#brand');
            const ruckusBrandMatch = ruckusBrandDiv && ruckusBrandDiv.textContent.includes('Ruckus');
            const ruckusTitle = document.title && document.title.includes('Ruckus Wireless');
            const ruckusLoginForm = document.getElementById('fm1');
            const ruckusUsernameField = document.querySelector('form#fm1 input#username') || document.getElementById('username');
            const ruckusPasswordField = document.querySelector('form#fm1 input#password') || document.getElementById('password');
            const ruckusSubmitBtn = document.querySelector('form#fm1 input.btn-submit[type="submit"]') ||
                document.querySelector('input[type="submit"][name="submit"]');

            if ((ruckusBody || ruckusBrandMatch || ruckusTitle) && ruckusLoginForm && ruckusUsernameField && ruckusPasswordField && ruckusSubmitBtn) {
                debugLog('✅ Ruckus SmartZone controller login page detected');
                return cacheAndReturn('RuckusSmartZone');
            }

            if (isUBNTLoginForm()) {
                const productName = document.querySelector('.product_name, #product_name, span.product_name');
                if (productName) {
                    const productText = productName.textContent.trim();
                    if (await detectCustomerAC(productText)) {
                        debugLog('✅ UBNT_CUSTOMER: Customer AC model detected');
                        return cacheAndReturn('UBNT_CUSTOMER');
                    }
                }

                debugLog('✅ UBNT_INFRA: Infrastructure UBNT (AF11/AC) detected');
                return cacheAndReturn('UBNT_INFRA');
            }

            // SwOS detection moved earlier in function (before logged-in page check)
            // to avoid false positives from <main> and <header> elements

            // Check for ArubaOS CX Switch
            const arubaComment = document.documentElement.innerHTML.includes('Hewlett Packard Enterprise');
            const arubaLoginUsername = document.getElementById('login-username');
            const arubaLoginPassword = document.getElementById('login-password');
            const arubaLoginSubmit = document.getElementById('login-submit');
            const arubaDialogTitle = document.querySelector('.shared-dialog-title span')?.textContent?.includes('Pre-Login Banner');
            // Look for "AOS-CX" text in the login form container (as mentioned in the HTML)
            const aosCxElement = document.querySelector('div[title="AOS-CX"]');
            const hasAosCxText = document.body && document.body.textContent && document.body.textContent.includes('AOS-CX');

            if ((arubaComment || arubaDialogTitle || aosCxElement || hasAosCxText) && arubaLoginUsername && arubaLoginPassword && arubaLoginSubmit) {
                debugLog('✅ ArubaOS CX Switch login page detected');
                return cacheAndReturn('ArubaCX');
            }

            // Check for LANCOM LCOS (vRouter and hardware devices)
            const lancomTitle = document.title && document.title.includes('LANCOM');
            const lancomDeviceString = document.getElementById('outside_device_string_type');
            const lancomVendorImg = document.querySelector('img[alt*="LANCOM Systems"]');
            const lancomSlogan = document.getElementById('outside_slogan');
            const lancomUsernameInput = document.getElementById('outside_login_item_username_input');
            const lancomPasswordInput = document.getElementById('outside_login_item_password_input');
            const lancomSubmitButton = document.getElementById('outside_login_submit_button');

            if ((lancomTitle || (lancomDeviceString && lancomDeviceString.textContent && lancomDeviceString.textContent.includes('LANCOM')) || lancomVendorImg || (lancomSlogan && lancomSlogan.textContent && lancomSlogan.textContent.includes('secure'))) &&
                lancomUsernameInput && lancomPasswordInput && lancomSubmitButton) {
                debugLog('✅ LANCOM LCOS login page detected');
                return cacheAndReturn('LANCOM_LCOS');
            }

            // Check for DrayTek VigorOS login page (Routers, Switches, APs)
            const drayTekLogo = document.querySelector('img[src*="draytek_logo"]') || document.querySelector('img[alt*="raytek"]');
            const drayTekProductName = document.querySelector('.product_name') || document.getElementById('modelSeries');
            const hasVigorProduct = drayTekProductName && drayTekProductName.textContent && drayTekProductName.textContent.trim().startsWith('Vigor');
            const drayTekCopyright = document.body && document.body.textContent.includes('DrayTek');
            const drayTekUrl = window.location.href && (window.location.href.includes('/web/#/login') || window.location.hash.includes('/login') || window.location.href.includes('/html/login.html'));
            const drayTekTitle = document.title && document.title.includes('Vigor');

            // Support all four form field patterns (Angular-based, PQ series, G series, P series)
            const drayTekUsernameField = document.querySelector('input[name="username"]') || document.getElementById('username') || document.getElementById('loginusr') || document.getElementById('user');
            const drayTekPasswordField = document.querySelector('input[name="userpwd"]') || document.getElementById('userpwd') || document.getElementById('loginpwd') || document.getElementById('pwd');
            const drayTekLoginButton = document.querySelector('button.login-btn') || document.getElementById('loginBtn');

            if ((drayTekLogo || hasVigorProduct || drayTekCopyright || drayTekUrl || drayTekTitle) && drayTekUsernameField && drayTekPasswordField) {
                if (drayTekLoginButton) {
                    debugLog('✅ DrayTek VigorOS login page detected');
                    return cacheAndReturn('DrayTekVigorOS');
                }
            }

            // Check for Junos OS J-Web login page
            const jwebTitle = document.title && document.title.includes('J-Web');
            const jwebAuthDiv = document.querySelector('div.jwebAuthentication');
            const juniperLinks = document.querySelectorAll('a[href*="juniper.net"]');
            const hasJuniperCopyright = document.documentElement.innerHTML.includes('Juniper Networks');
            // Check for both native and slipstream login forms
            const junosUsernameField = document.getElementById('login_username') || document.getElementById('nativelogin_username');
            const junosPasswordField = document.getElementById('login_password') || document.getElementById('nativelogin_password');
            const junosLoginSubmit = document.getElementById('login_credentials') || document.querySelector('input.nativelogin_login_credentials[type="submit"]');

            if ((jwebTitle || jwebAuthDiv || hasJuniperCopyright || juniperLinks.length > 0) && junosUsernameField && junosPasswordField && junosLoginSubmit) {
                debugLog('✅ Junos OS J-Web login page detected');
                return cacheAndReturn('JunosJWeb');
            }

            // Check for Fortinet FortiGate login page
            const fortinetLogo = document.querySelector('f-icon.ftnt-fortinet-grid');
            const hasNeutrinoTheme = typeof window.NEUTRINO_THEME !== 'undefined';
            const fortiUsernameField = document.getElementById('username');
            const fortiPasswordField = document.getElementById('secretkey');
            const fortiLoginButton = document.getElementById('login_button');

            if ((fortinetLogo || hasNeutrinoTheme) && fortiUsernameField && fortiPasswordField && fortiLoginButton) {
                debugLog('✅ Fortinet FortiGate login page detected');
                return cacheAndReturn('FortiGate');
            }

            // Check for Check Point Gaia login page
            const gaiaTitle = document.title === 'Gaia';
            const gaiaUsernameField = document.getElementById('txtUserName');
            const gaiaPasswordField = document.getElementById('txtPwd');
            const gaiaLoginButton = document.getElementById('login_button');
            const gaiaPortalText = document.getElementById('version_toolbar_portal');

            if (gaiaTitle || (gaiaPortalText && gaiaPortalText.textContent.includes('Gaia Portal'))) {
                if (gaiaUsernameField && gaiaPasswordField) {
                    debugLog('✅ Check Point Gaia login page detected');
                    return cacheAndReturn('CheckPointGaia');
                }
            }

            // Check for Peplink FusionHub login page
            const peplinkUrl = window.location.href && window.location.href.includes('/cgi-bin/MANGA/index.cgi');
            const peplinkCopyright = document.body && document.body.textContent.includes('Copyright © Peplink');
            const peplinkMeta = document.querySelector('#meta-login-clean[data-company="Peplink"]');
            const peplinkTitle = document.title && document.title.includes('Web Admin');
            const peplinkScript = document.querySelector('script[src*="MANGA/global.js"]') || document.querySelector('script[src*="MANGA/jsonrequest.js"]');
            const peplinkForm = document.forms['login_form'];
            const peplinkUsernameField = document.querySelector('input[name="username"]');
            const peplinkPasswordField = document.querySelector('input[name="password"]');
            const peplinkLoginButton = document.querySelector('button.submit_action');

            if (peplinkUrl || peplinkCopyright || peplinkMeta || (peplinkTitle && peplinkScript)) {
                if (peplinkUsernameField && peplinkPasswordField && peplinkLoginButton) {
                    debugLog('✅ Peplink FusionHub login page detected');
                    return cacheAndReturn('PeplinkFusionHub');
                }
            }

            // Check for ONOS login page
            const onosTitle = document.title && document.title.includes('ONOS Login');
            const onosLogo = document.querySelector('img[src*="onos-logo"]');
            const onosFormAction = document.querySelector('form[action="j_security_check"]');
            const onosUsernameField = document.querySelector('input#username[name="j_username"]');
            const onosPasswordField = document.querySelector('input#password[name="j_password"]');
            const onosSubmitBtn = document.querySelector('input#submit[type="submit"]');

            if (onosTitle || (onosLogo && onosFormAction)) {
                if (onosUsernameField && onosPasswordField && onosSubmitBtn) {
                    debugLog('✅ ONOS login page detected');
                    return cacheAndReturn('ONOS');
                }
            }

            // Check for NextEPC / Open5gs login page
            const nextepcTitle = document.title && (document.title.includes('NextEPC') || document.title.includes('Open5gs'));
            const nextepcMeta = document.querySelector('meta[name="author"]');
            const nextepcMetaDesc = document.querySelector('meta[name="description"]');
            const isNextEPCAuthor = nextepcMeta && (nextepcMeta.content === 'NextEPC' || nextepcMeta.content === 'Open5GS');
            const is3GPPDescription = nextepcMetaDesc && nextepcMetaDesc.content && nextepcMetaDesc.content.includes('3GPP EPC');
            const nextepcBaseLogin = document.getElementById('nprogress-base-login');
            const nextepcNextData = document.body && document.body.textContent.includes('__NEXT_DATA__');
            const nextepcUsernameField = document.querySelector('input[name="username"][type="text"]');
            const nextepcPasswordField = document.querySelector('input[name="password"][type="password"]');
            const nextepcLoginButton = document.querySelector('button') && Array.from(document.querySelectorAll('button')).find(btn => btn.textContent.trim() === 'Login');

            if (nextepcTitle || (isNextEPCAuthor && is3GPPDescription) || (nextepcBaseLogin && nextepcNextData)) {
                if (nextepcUsernameField && nextepcPasswordField && nextepcLoginButton) {
                    debugLog('✅ NextEPC / Open5gs login page detected');
                    return cacheAndReturn('NextEPC');
                }
            }

            // Check for TP-Link Omada Controller login page
            const omadaTitle = document.title && document.title.includes('Omada Controller');
            const omadaLink = document.querySelector('a[href*="omadanetworks.com"]');
            const omadaUsernameField = document.querySelector('#username input.text');
            const omadaPasswordField = document.querySelector('#password input[type="password"]');
            const omadaLoginButton = document.getElementById('loginBtn');

            if (omadaTitle || omadaLink) {
                if (omadaUsernameField && omadaPasswordField && omadaLoginButton) {
                    debugLog('✅ TP-Link Omada Controller login page detected');
                    return cacheAndReturn('TPLinkOmada');
                }
            }

            // Check for TP-Link PharOS login page
            const pharosTitle = document.title && document.title.includes('PharOS Control');
            const pharosLogo = document.querySelector('.top-header-pharos.logo');
            const pharosCopyright = document.body && document.body.textContent.includes('TP-Link Technologies');
            const pharosUsernameField = document.querySelector('.login-user input[type="text"]');
            const pharosPasswordField = document.querySelector('.login-password input[type="password"]');
            const pharosLoginButton = document.querySelector('button.login-btn');

            if (pharosTitle || pharosLogo) {
                if (pharosUsernameField && pharosPasswordField && pharosLoginButton) {
                    debugLog('✅ TP-Link PharOS login page detected');
                    return cacheAndReturn('TPLinkPharOS');
                }
            }

            // Check for Proxmox VE login page
            const proxmoxTitle = document.title && document.title.includes('Proxmox Virtual Environment');
            const proxmoxLoginTitle = document.body && document.body.textContent.includes('Proxmox VE Login');
            const proxmoxLogo = document.querySelector('img[src*="proxmox_logo"]');
            const proxmoxLink = document.querySelector('a[href*="proxmox.com"]');
            const proxmoxScript = document.querySelector('script[src*="proxmoxlib.js"]');
            const proxmoxUsernameField = document.querySelector('input[name="username"]');
            const proxmoxPasswordField = document.querySelector('input[name="password"]');
            const proxmoxLoginButton = document.querySelector('a[role="button"]') && Array.from(document.querySelectorAll('a[role="button"]')).find(btn => btn.textContent.trim() === 'Login');

            if (proxmoxTitle || proxmoxLoginTitle || proxmoxLogo || proxmoxScript) {
                if (proxmoxUsernameField && proxmoxPasswordField && proxmoxLoginButton) {
                    debugLog('✅ Proxmox VE login page detected');
                    return cacheAndReturn('ProxmoxVE');
                }
            }

            // Check for VMware ESXi login page
            const esxiTitle = document.title && document.title.includes('VMware ESXi');
            const esxiVmwareLogo = document.querySelector('img[src*="vmware_logo"]');
            const esxiLogo = document.querySelector('img[src*="esxi.png"]');
            const esxiVmwareLink = document.querySelector('a[href*="vmware.com"]');
            const esxiAngularApp = document.querySelector('[ng-app="esxUiApp"]');
            const esxiUsernameField = document.getElementById('username') || document.querySelector('input[ng-model*="username"]');
            const esxiPasswordField = document.getElementById('password') || document.querySelector('input[ng-model*="password"]');
            const esxiSubmitButton = document.getElementById('submit') || document.querySelector('input[type="submit"][value*="Log in"]');

            if (esxiTitle || (esxiVmwareLogo && esxiLogo) || esxiAngularApp) {
                if (esxiUsernameField && esxiPasswordField && esxiSubmitButton) {
                    debugLog('✅ VMware ESXi login page detected');
                    return cacheAndReturn('VMwareESXi');
                }
            }

            // Check for openmediavault login page
            // Uses Angular Material framework with distinctive omv- prefixed classes
            // Hash-based routing (/#/login)
            const omvTitle = document.title && document.title.includes('openmediavault');
            const omvLogo = document.querySelector('img[src*="openmediavault_logo"]') ||
                document.querySelector('.logo[src*="logo"]');
            const omvLoginPage = document.querySelector('omv-login-page');
            const omvRoot = document.querySelector('omv-root');
            const omvFormPage = document.querySelector('omv-intuition-form-page');
            const omvClass = document.querySelector('[class*="omv-"]');
            const omvUsernameField = document.querySelector('input[autocomplete="username"]') ||
                document.querySelector('input.mat-input-element[type="text"]');
            const omvPasswordField = document.querySelector('input[autocomplete="current-password"]') ||
                document.querySelector('input.mat-input-element[type="password"]');
            const omvLoginForm = document.getElementById('login');
            const omvLoginButton = document.querySelector('button[type="submit"][form="login"]') ||
                document.querySelector('button.mat-flat-button[type="submit"]');
            const isOmvHashLogin = window.location.hash.includes('/login') || window.location.hash === '';

            if ((omvTitle || omvLogo || omvLoginPage || omvRoot || omvFormPage) &&
                (omvUsernameField || omvPasswordField || omvLoginForm)) {
                debugLog('✅ openmediavault login page detected (Angular Material framework)');
                return cacheAndReturn('OpenMediaVault');
            }

            // Check for TrueNAS (Community/SCALE) login page
            const truenasRoot = document.querySelector('ix-root');
            const truenasBaseHref = document.querySelector('base[href="/ui/"]');
            const truenasLogoPath = document.querySelector('svg path[d*="M61.03 19.16v13.01L33.19 48.25"]');
            const truenasBodyClass = document.body && document.body.classList.contains('ix-dark');
            const truenasFavicon = document.querySelector('link[href*="assets/favicons/"]');
            const isTruenasSigninPath = window.location.pathname.includes('/ui/signin') || window.location.pathname.includes('/ui/');

            if (truenasRoot || (truenasBaseHref && isTruenasSigninPath)) {
                // Wait for Angular app to load the login form (TrueNAS uses lazy loading)
                const truenasUsernameField = document.querySelector('input[type="text"]') || document.querySelector('input[name="username"]');
                const truenasPasswordField = document.querySelector('input[type="password"]') || document.querySelector('input[name="password"]');
                const truenasSignInBtn = document.querySelector('button[type="submit"]') || Array.from(document.querySelectorAll('button')).find(btn => btn.textContent && btn.textContent.toLowerCase().includes('sign in'));

                if ((truenasLogoPath || truenasFavicon || truenasBodyClass) && (truenasUsernameField || truenasPasswordField)) {
                    debugLog('✅ TrueNAS (Community/SCALE) login page detected');
                    return cacheAndReturn('TrueNAS');
                }
            }

            // Check for Synology/Xpenology DSM login page
            const synologyTitle = document.title && document.title.includes('Synology');
            const synologyMeta = document.querySelector('meta[name="description"]');
            const hasSynologyDescription = synologyMeta && synologyMeta.content && synologyMeta.content.includes('Synology NAS');
            const synologyLoginCSS = document.querySelector('link[href*="webman/login/dist/style.css"]');
            const synologySignInText = document.body && document.body.textContent.includes('Sign in to DSM');
            const synologyHashSignin = window.location.hash && window.location.hash.includes('/signin');
            const synologyUsernameField = document.querySelector('input[syno-id="username"]') || document.querySelector('input[name="username"][autocomplete="username"]');
            const synologyPasswordField = document.querySelector('input[syno-id="password"]') || document.querySelector('input[name="current-password"][autocomplete="current-password"]');
            const synologyArrowBtn = document.querySelector('div[syno-id="account-panel-next-btn"]') || document.querySelector('div[syno-id="password-panel-next-btn"]');

            if ((synologyTitle || hasSynologyDescription || synologySignInText) && synologyLoginCSS) {
                if ((synologyUsernameField || synologyPasswordField) && synologyArrowBtn) {
                    debugLog('✅ Synology DSM login page detected');
                    return cacheAndReturn('SynologyDSM');
                }
            }

            // Check for Unraid login page
            const unraidPasswordRecoveryLink = document.querySelector('a[href*="docs.unraid.net/go/lost-root-password"]');
            const unraidSSOButton = document.querySelector('unraid-sso-button');
            const unraidThemeVars = document.getElementById('unraid-theme-css-vars');
            const unraidComponents = document.querySelector('script[src*="/plugins/dynamix.my.servers/unraid-components/"]');
            const unraidWebGuiResources = document.querySelector('link[href*="/webGui/styles/"]') || document.querySelector('link[href*="/webGui/images/"]');
            const unraidLoginSection = document.getElementById('login');
            const unraidUsernameField = document.querySelector('input[name="username"]');
            const unraidPasswordField = document.querySelector('input[name="password"]');
            const unraidSubmitBtn = document.querySelector('button[type="submit"]');

            if ((unraidPasswordRecoveryLink || unraidSSOButton || unraidThemeVars || unraidComponents || unraidWebGuiResources) &&
                unraidLoginSection && (unraidUsernameField || unraidPasswordField) && unraidSubmitBtn) {
                debugLog('✅ Unraid login page detected');
                return cacheAndReturn('Unraid');
            }

            // Check for HP iLO login page (uses iframe for login form)
            const iloTitle = document.title && document.title.startsWith('iLO:');
            const iloScript = document.querySelector('script[src*="iLO.js"]');
            const iloCopyright = document.querySelector('meta[name="copyright"]');
            const hasHPECopyright = iloCopyright && iloCopyright.content.includes('Hewlett Packard');

            // Detect iLO by page indicators
            if (iloTitle || iloScript || hasHPECopyright) {
                // Check if we're already logged in (appFrame shows application.html instead of login.html)
                const appFrame = document.getElementById('appFrame');
                if (appFrame) {
                    const frameSrc = appFrame.getAttribute('src') || '';
                    if (frameSrc.includes('application.html')) {
                        debugLog('✅ HP iLO already logged in (application.html loaded) - skipping detection');
                        return null; // Already logged in, don't attempt login
                    }
                }

                debugLog('✅ HP iLO login page detected');
                return cacheAndReturn('HPiLO');
            }

            // Check for Dell iDRAC login page
            const idracTitle = document.title && document.title.toLowerCase().includes('idrac');
            const idracImage = document.querySelector('img[src*="iDRAC"]') || document.querySelector('img[id="headerImg_id"]');
            const idracCss = document.querySelector('link[href*="loginmaster.css"]');
            const idracUsernameField = document.getElementById('user');
            const idracPasswordField = document.getElementById('password');
            const idracSubmitBtn = document.getElementById('btnOK');

            if ((idracTitle || idracImage || idracCss) && idracUsernameField && idracPasswordField && idracSubmitBtn) {
                debugLog('✅ Dell iDRAC login page detected');
                return cacheAndReturn('DellIDRAC');
            }

            // Check for SuperMicro IPMI (ATEN-based BMC login page)
            // Uses multiple identifiers: ATEN International meta tag + IPMI-specific form action + form fields
            const atenMeta = document.querySelector('meta[name="ATEN International Co Ltd."]');
            const ipmiFormAction = document.querySelector('form[name="form1"][action="/cgi/login.cgi"]');
            const ipmiUsernameField = document.querySelector('input[name="name"][type="text"]');
            const ipmiPasswordField = document.querySelector('input[name="pwd"][type="password"]');
            const ipmiSubmitBtn = document.getElementById('login_word') || document.querySelector('input[name="Login"][type="button"]');

            if ((atenMeta || ipmiFormAction) && ipmiUsernameField && ipmiPasswordField && ipmiSubmitBtn) {
                debugLog('✅ SuperMicro IPMI login page detected');
                return cacheAndReturn('SuperMicroIPMI');
            }

            // Check for OpenWRT LuCI login page
            const luciTitle = document.title && document.title.includes('LuCI');
            const luciLoginForm = document.querySelector('form[method="post"].cbi-map');
            const luciUsernameField = document.getElementById('luci_username');
            const luciPasswordField = document.getElementById('luci_password');
            const luciLoginButton = document.querySelector('button.btn.cbi-button-positive.important');

            if (luciTitle && luciLoginForm && luciUsernameField && luciPasswordField && luciLoginButton) {
                debugLog('✅ OpenWRT LuCI login page detected');
                return cacheAndReturn('OpenWRT');
            }

            // Check for Mikrotik routers (newer firmware)
            const mikrotikTitle = document.title && document.title.includes('RouterOS');
            const mikrotikLinks = document.querySelectorAll('a[href*="mikrotik.com"]');
            const mikrotikLoginForm = document.getElementById('login');
            const mikrotikUsernameField = document.getElementById('name');
            const mikrotikPasswordField = document.getElementById('password');
            const mikrotikSubmitBtn = document.querySelector('input[type="submit"][value="Login"]');

            if (mikrotikTitle && mikrotikLinks.length > 0 && mikrotikLoginForm &&
                mikrotikUsernameField && mikrotikPasswordField && mikrotikSubmitBtn) {
                debugLog('✅ Mikrotik router (newer firmware) detected');
                return cacheAndReturn('Mikrotik');
            }

            // Check for Mikrotik routers (older firmware)
            const mikrotikOldTitle = document.title && document.title.includes('RouterOS router configuration page');
            const mikrotikOldLogo = document.querySelector('a[href*="mikrotik.com"]');
            const mikrotikOldNameField = document.getElementById('name');
            const mikrotikOldPasswordField = document.getElementById('password');
            const mikrotikOldLoginButton = document.querySelector('a[onclick*="dologin()"]');

            if (mikrotikOldTitle && mikrotikOldLogo && mikrotikOldNameField &&
                mikrotikOldPasswordField && mikrotikOldLoginButton) {
                debugLog('✅ Mikrotik router (older firmware) detected');
                return cacheAndReturn('Mikrotik');
            }

            if (shouldLogDebug) {
                debugLog('❌ No matching device type detected');
            }
            return null;
        }

        async function loadAttemptIndex() {
            // Create a session key based on the current URL, pathname, and device type
            // Include pathname to differentiate between multiple devices on same hostname (e.g., demo sites)
            const pathHash = window.location.pathname.replace(/[^a-zA-Z0-9]/g, '_'); // Sanitize pathname for key
            sessionKey = `${deviceType}_${window.location.hostname}_${pathHash}_attemptIndex`;

            const savedData = await GM_getValue(sessionKey, null);

            if (savedData) {
                const { index, timestamp, reloads, success } = savedData;
                const now = Date.now();
                const timeSinceLastAttempt = now - timestamp;

                // If previous session ended in success, ALWAYS reset to 0 (user logged out and returned)
                if (success === true) {
                    debugLog('🔄 Previous login succeeded - resetting attempt index for fresh session');
                    attemptIndex = 0;
                    reloadCount = 0;
                    await GM_setValue(sessionKey, null); // Clear old data
                    return true;
                }

                // If reload happened within AUTO_RELOAD_WINDOW (10 seconds), treat as automatic device reload
                if (timeSinceLastAttempt < AUTO_RELOAD_WINDOW) {
                    // Page reloaded after failed login - continue with saved index (already incremented before save)
                    debugLog(`⏱️ Reload within ${AUTO_RELOAD_WINDOW / 1000}s window (${timeSinceLastAttempt}ms ago) - continuing with saved index`);
                    attemptIndex = index;  // Use saved index as-is (it was incremented before save)
                    reloadCount = (reloads || 0) + 1; // Increment reload counter

                    // Check if we've reloaded too many times
                    if (reloadCount >= MAX_RELOADS) {
                        debugLog(`🛑 Too many reloads detected (${reloadCount}). Stopping to prevent lockout.`);
                        GM_notification({
                            title: '⚠️ AutoLogin Stopped',
                            text: `Too many failed attempts detected on ${deviceType}. Script stopped to prevent device lockout.`,
                            timeout: 10000
                        });
                        await clearAttemptIndex();
                        scriptActive = false;
                        return false;
                    }
                } else {
                    // Reload happened after AUTO_RELOAD_WINDOW - treat as fresh session (user manually returned, rebooted, etc.)
                    debugLog(`🔄 Reload after ${AUTO_RELOAD_WINDOW / 1000}s window (${timeSinceLastAttempt}ms ago) - starting from first password`);
                    attemptIndex = 0;
                    reloadCount = 0;
                    await GM_setValue(sessionKey, null); // Clear old data
                }
            } else {
                attemptIndex = 0;
                reloadCount = 0;
            }

            return true;
        }

        async function saveAttemptIndex(successFlag = false) {
            if (!sessionKey || !deviceType) return;

            // Debug: Log when success is being saved
            if (successFlag === true) {
                debugLog(`💾 saveAttemptIndex() called with SUCCESS=true for ${deviceType} at attemptIndex=${attemptIndex}`);
                debugLog(`   Current URL: ${window.location.href}`);
                debugLog(`   Stack trace: ${new Error().stack.split('\n').slice(2, 5).join('\n')}`);
            }

            const data = {
                index: attemptIndex,
                timestamp: Date.now(),
                reloads: reloadCount,
                success: successFlag
            };

            await GM_setValue(sessionKey, data);
            if (successFlag) {
                debugLog('💾 Saved attempt index with SUCCESS flag - will reset on next login page visit');
            }
        }

        async function clearAttemptIndex() {
            if (!sessionKey) return;

            await GM_setValue(sessionKey, null);
        }

        async function waitForLoginForm() {
            if (!scriptActive || loginSuccess || detectionComplete) {
                return;
            }

            // If SwOS was detected early by XHR interceptor, skip detection loop
            if (swosDetectedEarly) {
                debugLog('✅ SwOS already detected and handled by early interceptor, skipping detection loop');
                scriptActive = false;
                detectionComplete = true;
                return;
            }

            // Increment detection attempts
            detectionAttempts++;

            // Check if we've exceeded max detection attempts
            if (detectionAttempts >= MAX_DETECTION_ATTEMPTS) {
                debugLog(`⏱️ No login page detected after ${MAX_DETECTION_ATTEMPTS} attempts (${(MAX_DETECTION_ATTEMPTS * 400 / 1000).toFixed(1)}s). Script ending.`);
                scriptActive = false;
                return;
            }

            // Only log detection attempts occasionally to reduce console spam
            const shouldLog = detectionAttempts === 1 || detectionAttempts % 25 === 0;

            const currentType = await detectLoginType();
            if (currentType) {
                deviceType = currentType;
                detectionComplete = true;

                // Check if this device category is enabled
                const categoryConfig = await GM_getValue('device_categories_enabled', {});
                if (categoryConfig[deviceType]?.enabled === false) {
                    debugLog(`⏭️ ${deviceType} category is disabled - skipping login`);
                    scriptActive = false;
                    detectionComplete = true;
                    return;
                }

                debugLog(`✅ DETECTED ${deviceType} login page detected - starting login`);

                // Load the attempt index from storage before starting login
                const canContinue = await loadAttemptIndex();

                // If loadAttemptIndex returned false, we've hit the reload limit
                if (!canContinue) {
                    debugLog('🛑 Script stopped due to reload limit');
                    return;
                }

                // If this is a reload (reloadCount > 0), add extra delay to prevent rapid loops
                const baseDelay = 800;
                const reloadDelay = reloadCount > 0 ? RELOAD_COOLDOWN : baseDelay;

                // Create stop/pause button when login attempts start
                createStopButton();

                setTimeout(async () => await doLoginAttempt(), reloadDelay);
                return;
            }

            setTimeout(waitForLoginForm, 400);
        }

        function createStopButton() {
            if (stopButton) return; // Button already exists

            stopButton = document.createElement('div');
            stopButton.id = 'autologin-stop-button';
            stopButton.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 10000; background-color: #dc3545; color: white; padding: 12px 20px; border-radius: 6px; cursor: pointer; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif; font-size: 14px; font-weight: 600; box-shadow: 0 4px 12px rgba(0,0,0,0.3); transition: all 0.2s ease; user-select: none;';
            stopButton.innerHTML = '⏸️ Pause AutoLogin';

            stopButton.addEventListener('mouseenter', () => {
                stopButton.style.backgroundColor = '#c82333';
                stopButton.style.transform = 'scale(1.05)';
            });

            stopButton.addEventListener('mouseleave', () => {
                stopButton.style.backgroundColor = scriptPaused ? '#6c757d' : '#dc3545';
                stopButton.style.transform = 'scale(1)';
            });

            stopButton.addEventListener('click', () => {
                scriptPaused = !scriptPaused;

                if (scriptPaused) {
                    stopButton.innerHTML = '▶️ Resume AutoLogin';
                    stopButton.style.backgroundColor = '#6c757d';
                    GM_notification({
                        title: '⏸️ AutoLogin Paused',
                        text: 'Login attempts paused. Click the button again to resume.',
                        timeout: 3000
                    });
                } else {
                    stopButton.innerHTML = '⏸️ Pause AutoLogin';
                    stopButton.style.backgroundColor = '#dc3545';
                    GM_notification({
                        title: '▶️ AutoLogin Resumed',
                        text: 'Continuing login attempts...',
                        timeout: 3000
                    });
                    // Resume by triggering another attempt if we're still active
                    if (scriptActive && !loginSuccess) {
                        setTimeout(() => doLoginAttempt(), 1000);
                    }
                }
            });

            document.body.appendChild(stopButton);
        }

        function removeStopButton() {
            if (stopButton && stopButton.parentNode) {
                stopButton.parentNode.removeChild(stopButton);
                stopButton = null;
            }
        }

        // Wait for button to become enabled (handles login delays)
        async function waitForButtonEnabled(button, maxWaitMs = 60000) {
            const startTime = Date.now();
            const checkInterval = 500; // Check every 500ms

            return new Promise((resolve) => {
                function check() {
                    // Check if button is enabled (not disabled)
                    const isDisabled = button.disabled ||
                        button.hasAttribute('disabled') ||
                        button.getAttribute('aria-disabled') === 'true' ||
                        button.classList.contains('disabled');

                    if (!isDisabled) {
                        debugLog('✅ Login button is now enabled');
                        resolve(true);
                        return;
                    }

                    // Check if we've exceeded max wait time
                    const elapsed = Date.now() - startTime;
                    if (elapsed >= maxWaitMs) {
                        debugLog('⚠️ Timeout waiting for button to enable, proceeding anyway...');
                        resolve(false);
                        return;
                    }

                    // Log countdown message if present (for HP iLO login delays)
                    const delayMessage = document.querySelector('#ID_LOGIN_DELAY') ||
                        document.querySelector('[data-localize*="login.loginDelay"]') ||
                        document.querySelector('.login-delay');

                    if (delayMessage && delayMessage.textContent.trim()) {
                        debugLog('⏳ Waiting for login delay: ' + delayMessage.textContent.trim());
                    }

                    // Continue checking
                    setTimeout(check, checkInterval);
                }

                check();
            });
        }

        function forceField(field, value) {
            if (!field) return;

            // For React-based forms, we need to handle the value differently
            // React uses a property descriptor to track changes
            try {
                // Get the native input value setter
                const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                nativeInputValueSetter.call(field, value);
            } catch (e) {
                // Fallback to direct assignment
                field.value = value;
            }

            // Also set the value attribute for good measure
            field.setAttribute('value', value);

            // For React forms, we need to trigger events that React listens to
            // React primarily listens to 'input' events, but we'll trigger multiple to be safe
            const eventTypes = ['input', 'change'];
            eventTypes.forEach(type => {
                // Create event with proper settings for React
                const event = new Event(type, {
                    bubbles: true,
                    cancelable: true,
                    composed: true  // This allows the event to cross shadow DOM boundaries
                });

                // Some React versions also check for 'simulated' property
                Object.defineProperty(event, 'simulated', {
                    get: function () { return false; }
                });

                field.dispatchEvent(event);
            });

            // Focus the field to trigger React's focus handlers
            field.focus();

            // Trigger blur after a tiny delay to complete the interaction cycle
            setTimeout(() => {
                const blurEvent = new Event('blur', { bubbles: true, cancelable: true });
                field.dispatchEvent(blurEvent);
            }, 50);
        }

        // Function to solve VSol Wifi Router canvas captcha
        // This function intercepts canvas drawing operations to capture the captcha text
        function solveVSolWifiRouterCaptcha() {
            // Check if we've already captured the captcha from canvas drawing
            if (window.__vsolWifiCaptcha) {
                debugLog(`✅ VSol Wifi Router Captcha (from cache): ${window.__vsolWifiCaptcha}`);
                return window.__vsolWifiCaptcha;
            }

            // If not captured yet, we need to wait for the canvas to redraw
            // Return null to trigger a retry
            return null;
        }

        // Function to solve VSol ONU captcha (supports both XPON and D401 variants)
        function solveVSolCaptcha() {
            // Check for D401 ONU first - it uses a JavaScript-generated captcha in a readonly input field
            const d401CheckCodeField = document.getElementById('checkCode');
            if (d401CheckCodeField && d401CheckCodeField.value) {
                const captcha = d401CheckCodeField.value.trim();
                if (captcha.length === 4) {
                    debugLog(`✅ VSol D401 Captcha read: ${captcha}`);
                    return captcha;
                }
            }

            // XPON ONU: reverse engineer the image-based captcha
            // Function to reverse engineer the image name to get the original number
            function getImageNumber(imageName) {
                // Image name format: cha + (temp % 26) + (Math.floor(temp / 26)) + .jpg
                // Original algorithm:
                // temp = (valiNumber * 29) + 27;
                // str = str + temp%26;
                // temp = Math.floor(temp/26);
                // str = str + temp;

                const match = imageName.match(/cha(\d+)\.jpg/);
                if (!match) {
                    console.error(`Could not match image name pattern: ${imageName}`);
                    return null;
                }

                const numberPart = match[1];  // The digits after 'cha'

                // Need to split the number part into (temp % 26) and Math.floor(temp / 26)
                // Try different splits - the first part should be < 26 since it's temp % 26

                for (let i = 1; i < numberPart.length; i++) {
                    const firstPartStr = numberPart.substring(0, i);
                    const secondPartStr = numberPart.substring(i);

                    const firstPart = parseInt(firstPartStr);
                    const secondPart = parseInt(secondPartStr);

                    // The first part should be < 26 (since it's temp % 26)
                    if (firstPart < 26) {
                        // Reconstruct temp: temp = (secondPart * 26) + firstPart
                        const temp = (secondPart * 26) + firstPart;

                        // Reverse the original algorithm: valiNumber = (temp - 27) / 29
                        const valiNumber = (temp - 27) / 29;

                        // Check if valiNumber is a whole number and in range [0, 35]
                        if (Number.isInteger(valiNumber) && valiNumber >= 0 && valiNumber <= 35) {
                            return valiNumber;
                        }
                    }
                }

                console.error(`Could not parse image name: ${imageName}`);
                return null;
            }

            // Function to convert the validation number to the corresponding character
            function numberToCharacter(num) {
                if (num >= 0 && num <= 25) {
                    // Maps to A-Z (ASCII 65-90)
                    return String.fromCharCode(65 + num);
                } else if (num >= 26 && num <= 35) {
                    // Maps to ASCII (22 + num)
                    // For numbers 26-35, the character code is 22 + num
                    // 26 -> 48 ('0'), 27 -> 49 ('1'), ... 35 -> 57 ('9')
                    return String.fromCharCode(22 + num);
                }
                return null;
            }

            // Function to recognize captcha from image sources
            function recognizeCaptcha() {
                let captcha = '';

                // Get the 5 captcha images
                for (let i = 0; i < 5; i++) {
                    const imgElement = document.getElementById(`img${i}`);
                    if (imgElement) {
                        const imageName = imgElement.src.split('/').pop(); // Get just the filename
                        const number = getImageNumber(imageName);

                        if (number !== null) {
                            const character = numberToCharacter(number);
                            if (character) {
                                captcha += character;
                            } else {
                                console.error(`Could not convert number ${number} to character`);
                                return null;
                            }
                        } else {
                            console.error(`Could not extract number from image: ${imageName}`);
                            return null;
                        }
                    }
                }

                return captcha;
            }

            // Recognize the captcha
            const captcha = recognizeCaptcha();
            if (captcha) {
                debugLog(`VSol ONU Captcha recognized: ${captcha}`);
                return captcha;
            } else {
                console.error('Could not recognize VSol ONU captcha');
                return null;
            }
        }

        async function handleSwOSLogin() {
            // SwOS authentication is handled by the early XHR interceptor
            // This function is called after device detection, but the auth should already be in progress

            debugLog('✅ SwOS device detected - early XHR interceptor should be handling authentication');

            // Check if credentials are configured
            const creds = await GM_getValue('MikrotikSwOS');
            if (!creds || (!creds.passwords?.length && !creds.pairs?.length)) {
                debugLog('❌ No credentials configured for MikrotikSwOS');

                // Only show notification if security is ready (user has unlocked/skipped)
                if (SecurityState.isReady() && NotificationThrottle.canShow('no_creds_MikrotikSwOS', 30000)) {
                    GM_notification({
                        title: '⚠️ AutoLogin - No Credentials',
                        text: 'No passwords configured for MikroTik SwOS. Please configure credentials in settings.',
                        timeout: 8000,
                        onclick: function () {
                            window.focus();
                            if (window.autoLoginOpenSettings) {
                                window.autoLoginOpenSettings();
                            }
                        }
                    });
                }
                scriptActive = false;
                return;
            }

            // Mark as successful since early interceptor handles everything
            loginSuccess = true;
            scriptActive = false;

            debugLog('✅ SwOS authentication is being handled by XHR interceptor');
        }

        async function doLoginAttempt() {
            if (!scriptActive || loginSuccess || !deviceType) return;

            // Check if script is paused
            if (scriptPaused) {
                return;
            }

            // Safety check: verify device category is still enabled
            const categoryConfig = await GM_getValue('device_categories_enabled', {});
            if (categoryConfig[deviceType]?.enabled === false) {
                debugLog(`⏭️ ${deviceType} category is disabled - aborting login attempt`);
                scriptActive = false;
                detectionComplete = true;
                return;
            }

            let username, password;

            // VSol Wifi Routers use the same credentials as VSol Customer (ONUs)
            const credentialDeviceType = deviceType === 'VSOL_WIFI_ROUTER' ? 'VSOL_CUSTOMER' : deviceType;

            // Special handling: VSOL_WIFI_ROUTER uses VSOL_CUSTOMER category
            const effectiveCategory = deviceType === 'VSOL_WIFI_ROUTER' ? 'VSOL_CUSTOMER' : deviceType;
            if (categoryConfig[effectiveCategory]?.enabled === false) {
                debugLog(`⏭️ ${effectiveCategory} category is disabled (affects ${deviceType}) - skipping login`);
                scriptActive = false;
                detectionComplete = true;
                return;
            }

            const creds = await SecureStorage.get(credentialDeviceType);
            debugLog(`🔑 Loaded credentials for ${credentialDeviceType}: ` +
                (creds ? 'Found' : 'NOT FOUND') +
                (creds ? ` (passwords: ${creds.passwords ? creds.passwords.length : 0}, pairs: ${creds.pairs ? creds.pairs.length : 0})` : ''));

            // Defensive: Fix corrupted data (arrays saved as strings)
            if (creds) {
                if (!Array.isArray(creds.passwords)) {
                    if (typeof creds.passwords === 'string') {
                        try {
                            const parsed = JSON.parse(creds.passwords);
                            if (Array.isArray(parsed)) {
                                creds.passwords = parsed;
                                // Save fixed data back to storage
                                await SecureStorage.set(credentialDeviceType, creds);
                                console.warn('🔧 Fixed corrupted passwords array for ' + credentialDeviceType);
                            } else {
                                creds.passwords = [];
                            }
                        } catch (e) {
                            console.error('❌ Failed to parse corrupted passwords for ' + credentialDeviceType);
                            creds.passwords = [];
                        }
                    } else if (creds.passwords) {
                        console.error('❌ Invalid passwords type for ' + credentialDeviceType + ':', typeof creds.passwords);
                        creds.passwords = [];
                    }
                }
                if (!Array.isArray(creds.pairs)) {
                    if (typeof creds.pairs === 'string') {
                        try {
                            const parsed = JSON.parse(creds.pairs);
                            if (Array.isArray(parsed)) {
                                creds.pairs = parsed;
                                // Save fixed data back to storage
                                await SecureStorage.set(credentialDeviceType, creds);
                                console.warn('🔧 Fixed corrupted pairs array for ' + credentialDeviceType);
                            } else {
                                creds.pairs = [];
                            }
                        } catch (e) {
                            console.error('❌ Failed to parse corrupted pairs for ' + credentialDeviceType);
                            creds.pairs = [];
                        }
                    } else if (creds.pairs) {
                        console.error('❌ Invalid pairs type for ' + credentialDeviceType + ':', typeof creds.pairs);
                        creds.pairs = [];
                    }
                }
            }

            // Check if we have either passwords or pairs
            const hasPasswords = creds && creds.passwords && creds.passwords.length > 0;
            const hasPairs = creds && creds.pairs && creds.pairs.length > 0;

            if (!hasPasswords && !hasPairs) {
                // Only show notification if security is ready (user has unlocked/skipped)
                // This prevents spam before user has had a chance to unlock encrypted credentials
                if (SecurityState.isReady() && NotificationThrottle.canShow(`no_creds_${deviceType}`, 30000)) {
                    // Show notification with option to open settings
                    // Create a notification that attempts to call our global function when clicked
                    const notificationConfig = {
                        title: '❌ Configuration Needed',
                        text: `❌ No passwords or pairs found for ${deviceType}. Click here to configure.`,
                        timeout: 15000 // Show for 15 seconds to ensure visibility
                    };

                    // Try to add onclick handler for compatible userscript managers
                    try {
                        notificationConfig.onclick = function () {
                            // Try to focus the current window/tab
                            window.focus();

                            // Then open settings page
                            if (typeof openSettingsPage === 'function') {
                                openSettingsPage();
                            } else if (window.autoLoginOpenSettings) {
                                window.autoLoginOpenSettings();
                            } else {
                                // Fallback: show instructions
                                GM_notification({
                                    title: 'Settings Access',
                                    text: 'Click the script icon in your browser toolbar, then select "AutoLogin Settings" from the menu.',
                                    timeout: 8000
                                });
                            }
                        };
                    } catch (e) {
                        // If onclick isn't supported, just show the notification without it
                    }

                    GM_notification(notificationConfig);
                    configNeededNotificationShown = true; // Mark that we've shown the config needed notification
                    debugLog('🛑 Script stopped due to missing credentials');
                }

                // Always stop autologin when no credentials found (notification or not)
                scriptActive = false;
                detectionComplete = true;
                return;
            }

            // Calculate total attempts (passwords + pairs)
            const totalAttempts = (creds.passwords ? creds.passwords.length : 0) + (creds.pairs ? creds.pairs.length : 0);
            debugLog(`📊 Attempt tracking: attemptIndex=${attemptIndex}, totalAttempts=${totalAttempts}`);

            if (attemptIndex >= totalAttempts) {
                // Delay failure announcement to allow slow-loading pages (like iDRAC) to complete
                // This prevents premature "all passwords failed" notifications during initial page load
                debugLog(`⏳ [${deviceType}]: All attempts tried, waiting 5 seconds before declaring failure...`);

                // Wait and check success one more time
                await new Promise(resolve => setTimeout(resolve, 5000));

                // Re-check if login succeeded during the delay
                if (await isLoginSuccessful(deviceType)) {
                    debugLog(`✅ [${deviceType}]: Login succeeded during delay period!`);
                    await saveAttemptIndex(true); // Mark as successful (leave in storage for next login to detect)
                    stopScript(true);
                    return;
                }

                debugLog(`❌ [${deviceType}]: All passwords and pairs failed`);
                await clearAttemptIndex(); // Clear attempt index on failure
                stopScript(false);
                return;
            }

            // Special handling for Linksys Velop SmartWiFi mode
            if (deviceType === 'LinksysVelop') {
                const useSmartWiFi = await GM_getValue('LinksysVelop_useSmartWiFi', false);

                if (useSmartWiFi) {
                    // Using SmartWiFi cloud login - load SmartWiFi credentials
                    const smartWiFiData = await GM_getValue('LinksysVelop_smartwifi', { email: '', password: '' });

                    if (!smartWiFiData.email || !smartWiFiData.password) {
                        debugLog('❌ SmartWiFi mode enabled but credentials not configured');
                        GM_notification({
                            title: '❌ SmartWiFi Credentials Missing',
                            text: 'Please configure your Linksys SmartWiFi email and password in settings.',
                            timeout: 8000
                        });
                        scriptActive = false;
                        detectionComplete = true;
                        return;
                    }

                    // Use SmartWiFi credentials (only one attempt for cloud login)
                    username = smartWiFiData.email;
                    password = smartWiFiData.password;
                    debugLog(`🔑 [${deviceType}] SmartWiFi cloud login: ${username}`);

                    // Override totalAttempts to 1 for SmartWiFi mode
                    const smartWiFiAttemptIndex = 0;
                    if (attemptIndex > smartWiFiAttemptIndex) {
                        debugLog('❌ SmartWiFi cloud login failed');
                        await clearAttemptIndex();
                        stopScript(false);
                        return;
                    }
                } else {
                    // Using local account, Linksys Now password, LRT, LGS, LAPAC, or 5G Router
                    // Detect which model type by checking page content
                    const isLRTRouter = document.body && document.body.textContent.includes('Gigabit VPN Router');
                    const isLGSSwitch = document.body && document.body.textContent.includes('Smart Switch');
                    const isLAPACAccessPoint = document.body && document.body.textContent.includes('Access Point');
                    const is5GRouter = (document.body && (document.body.textContent.includes('5G WiFi') || document.body.textContent.includes('5G Router'))) ||
                        window.location.pathname.includes('5GRouter');
                    const isLinksysNow = document.getElementById('passwordInput') && document.getElementById('loginButton');

                    // LRT, LGS, LAPAC, and 5G Router always need username+password (never password-only)
                    if (isLRTRouter || isLGSSwitch || isLAPACAccessPoint || is5GRouter) {
                        // LRT/LGS/LAPAC/5G routers/switches/access points require username+password
                        const deviceTypeName = isLRTRouter ? 'LRT' : (isLGSSwitch ? 'LGS' : (isLAPACAccessPoint ? 'LAPAC' : '5G Router'));
                        if (attemptIndex < (creds.passwords ? creds.passwords.length : 0)) {
                            // Using default username with password
                            username = creds.username;
                            password = creds.passwords[attemptIndex];
                            debugLog(`
❌ [${deviceType}] ${attemptIndex + 1}/${totalAttempts}: ${username}:*** (${deviceTypeName} - default username)`);
                        } else {
                            // Using username:password pairs
                            const pairIndex = attemptIndex - (creds.passwords ? creds.passwords.length : 0);
                            username = creds.pairs[pairIndex].username;
                            password = creds.pairs[pairIndex].password;
                            debugLog(`
❌ [${deviceType}] ${attemptIndex + 1}/${totalAttempts}: ${username}:*** (${deviceTypeName} - custom pair)`);
                        }
                    } else {
                        // Linksys Now or SmartWiFi local - may be password-only
                        if (attemptIndex < (creds.passwords ? creds.passwords.length : 0)) {
                            // Using regular passwords (for Linksys Now password-only)
                            username = creds.username;
                            password = creds.passwords[attemptIndex];
                            debugLog(`
❌ [${deviceType}] ${attemptIndex + 1}/${totalAttempts}: Password only (Linksys Now)`);
                        } else {
                            // Using username:password pairs (for local account on SmartWiFi models)
                            const pairIndex = attemptIndex - (creds.passwords ? creds.passwords.length : 0);
                            username = creds.pairs[pairIndex].username;
                            password = creds.pairs[pairIndex].password;
                            debugLog(`
❌ [${deviceType}] ${attemptIndex + 1}/${totalAttempts}: ${username}:*** (local account)`);
                        }
                    }
                }
            } else {
                // Determine if we're trying passwords or pairs (for all other devices)
                if (attemptIndex < (creds.passwords ? creds.passwords.length : 0)) {
                    // Using regular passwords
                    username = creds.username;
                    password = creds.passwords[attemptIndex];
                    debugLog(`
❌ [${deviceType}] ${attemptIndex + 1}/${totalAttempts}: ${username}:*** (default username)`);
                } else {
                    // Using username:password pairs
                    const pairIndex = attemptIndex - (creds.passwords ? creds.passwords.length : 0);
                    username = creds.pairs[pairIndex].username;
                    password = creds.pairs[pairIndex].password;
                    debugLog(`
❌ [${deviceType}] ${attemptIndex + 1}/${totalAttempts}: ${username}:*** (custom pair)`);
                }
            }

            let userField, passField, submitBtn;
            switch (deviceType) {
                case 'UBNT_CUSTOMER':
                case 'UBNT_INFRA':
                    // Handle Ubiquiti devices: EdgeSwitch, Fiber OLT, AC/AF models, M-series (AirOS)
                    userField = document.getElementById('loginForm--username') ||
                        document.getElementById('loginform-username') ||
                        document.getElementById('Username') ||
                        document.getElementById('username') ||  // M-series
                        document.querySelector('input[name="username"]');  // EdgeSwitch
                    passField = document.getElementById('loginForm--password') ||
                        document.getElementById('loginform-password') ||
                        document.getElementById('Password') ||
                        document.getElementById('password') ||  // M-series
                        document.querySelector('input[name="password"]');  // EdgeSwitch
                    submitBtn = document.querySelector('button[type="submit"]') ||
                        document.querySelector('.loginform-submit, .submit-input, input[type="submit"]');
                    break;
                case 'Wave':
                    // Wave devices (including MLO5/MLO6) use dynamically generated IDs
                    userField = document.querySelector('input[name="username"]') ||
                        document.getElementById('username') ||
                        document.querySelector('input[type="text"]') ||
                        document.querySelector('input[id*="username"]') ||  // For dynamically generated IDs
                        document.querySelector('input[id*="user"]');        // Alternative ID patterns
                    passField = document.querySelector('input[name="password"]') ||
                        document.getElementById('password') ||
                        document.querySelector('input[type="password"]') ||
                        document.querySelector('input[id*="password"]') ||  // For dynamically generated IDs
                        document.querySelector('input[id*="pass"]');        // Alternative ID patterns
                    submitBtn = document.querySelector('button[type="submit"]') ||
                        document.querySelector('form button') ||
                        document.querySelector('input[type="submit"]') ||
                        document.querySelector('button[class*="primary"]');  // Wave primary button class
                    break;
                case 'MIMOSA_INFRA':
                case 'MIMOSA_CUSTOMER':
                    // Mimosa radios only have a password field, username is hardcoded as "configure" in hidden field
                    userField = null; // No username field to fill
                    // A5 uses id="password", B11/C5x use name="password", G2 uses id="passwordField"
                    passField = document.getElementById('password') ||
                        document.getElementById('passwordField') ||
                        document.querySelector('input[name="password"]');
                    // A5/G2 use id="login-button", B11/C5x use id="btn-login"
                    submitBtn = document.getElementById('login-button') ||
                        document.getElementById('btn-login');
                    break;
                case 'CAMBIUM_INFRA':
                case 'CAMBIUM_CUSTOMER':
                    userField = document.getElementById('CanopyUsername');
                    passField = document.getElementById('CanopyPassword');
                    submitBtn = document.getElementById('loginbutton');
                    break;
                case 'VSOL_INFRA':
                    userField = document.getElementById('user');
                    passField = document.getElementById('pass');
                    submitBtn = document.getElementById('loginBtn');
                    break;
                case 'VSOL_CUSTOMER':
                    // VSol ONUs have a captcha that needs to be solved
                    // Support both D401 (Frm_Username/Frm_Password/LoginId) and XPON (username/password/loginBtn)
                    userField = document.getElementById('Frm_Username') || document.getElementById('username');
                    passField = document.getElementById('Frm_Password') || document.getElementById('password');
                    submitBtn = document.getElementById('LoginId') || document.getElementById('loginBtn');
                    break;
                case 'VSOL_WIFI_ROUTER':
                    // VSol Wifi Routers use Vue.js with canvas captcha
                    // Password-only login (no username field)
                    userField = null;  // No username field to fill
                    passField = document.querySelector('input[type="password"]');
                    submitBtn = document.querySelector('button.el-button--primary');
                    break;
                case 'BaiCells':
                    userField = document.getElementById('username');
                    passField = document.getElementById('password');
                    submitBtn = document.getElementById('log_button');
                    break;
                case 'BaiCellsCPE':
                    // BaiCells CPE (LTE Router, etc.) - LuCI-based interface
                    userField = document.querySelector('input[name="luci_username"]');
                    passField = document.querySelector('input[name="luci_password"]');
                    submitBtn = document.querySelector('input[type="submit"]');
                    break;
                case 'BlinQ':
                    // BlinQ enodeB login page
                    userField = document.querySelector('input[name="username"]');
                    passField = document.getElementById('password');
                    submitBtn = document.querySelector('button[type="submit"]');
                    break;
                case 'Netonix':
                    userField = document.getElementById('username');
                    passField = document.getElementById('password');
                    submitBtn = document.getElementById('login');
                    break;
                case 'ExtremeEXOS':
                    // Extreme Networks EXOS switches (Chalet web UI)
                    userField = document.getElementById('loginName');
                    passField = document.getElementById('passwd');
                    submitBtn = document.querySelector('button[ng-click="login()"]');
                    break;
                case 'Aviat':
                    // Aviat radios (WTM series, Eclipse, etc.) use custom AJAX login
                    userField = document.getElementById('username');
                    passField = document.getElementById('password');
                    submitBtn = document.getElementById('button') ||
                        document.querySelector('input[type="submit"]');
                    break;
                case 'SchneiderUPS':
                    // Schneider Electric APC Smart-UPS controllers
                    // Works with both old and new firmware versions
                    userField = document.querySelector('input[name="login_username"]');
                    passField = document.querySelector('input[name="login_password"]');
                    submitBtn = document.querySelector('input[type="submit"][name="submit"]') ||
                        document.querySelector('input[type="submit"]');
                    break;
                case 'Tarana':
                    // Tarana wireless APs
                    userField = document.getElementById('login_email_input');
                    passField = document.getElementById('login_password_input');
                    submitBtn = document.getElementById('login_btn');
                    break;
                case 'Mikrotik': {
                    // Mikrotik routers (both old and new firmware)
                    userField = document.getElementById('name');
                    passField = document.getElementById('password');

                    // Check if this is the older firmware with the link-based login button
                    const mikrotikOldLoginButton = document.querySelector('a[onclick*="dologin()"]');
                    if (mikrotikOldLoginButton) {
                        // Older firmware uses a link with onclick="dologin()"
                        submitBtn = mikrotikOldLoginButton;
                    } else {
                        // Newer firmware uses traditional submit button
                        submitBtn = document.querySelector('input[type="submit"][value="Login"]') ||
                            document.querySelector('.btn.btn-dark-green') ||  // New firmware button class
                            document.querySelector('input[type="submit"]');   // Fallback
                    }
                    break;
                }
                case 'TRENDnet':
                    // TRENDnet Switch (TEG series - supports old and new firmware)
                    // New firmware (v1.5R+): Vue.js/Element UI with iframe
                    // Old firmware (v2.0R): Traditional HTML, direct page
                    const trendnetIframe = document.querySelector('iframe[src*="main.html"]');
                    let trendnetDoc = document;

                    // Try to access iframe document if it exists
                    if (trendnetIframe) {
                        try {
                            trendnetDoc = trendnetIframe.contentDocument || trendnetIframe.contentWindow.document;
                        } catch (e) {
                            debugLog('⚠️ TRENDnet: Cannot access iframe (cross-origin)');
                        }
                    }

                    // Try new firmware fields first (Vue.js/Element UI)
                    // TPE models use input#pwd instead of input#Password
                    userField = trendnetDoc.querySelector('input#Username[name="username"]') ||
                        trendnetDoc.querySelector('input#Username');
                    passField = trendnetDoc.querySelector('input#Password[name="password"]') ||
                        trendnetDoc.querySelector('input#pwd[name="password"]') ||
                        trendnetDoc.querySelector('input#Password');
                    submitBtn = trendnetDoc.querySelector('button#Login') ||
                        trendnetDoc.querySelector('button.el-button--primary');

                    // If not found, try Industrial (TI-PG) fields
                    if (!userField || !passField || !submitBtn) {
                        userField = userField || trendnetDoc.querySelector('input#username_tmp[name="username"]');
                        passField = passField || trendnetDoc.querySelector('input#password_tmp[name="password"]');
                        submitBtn = submitBtn || trendnetDoc.querySelector('button.login-button#Login');
                    }

                    // If not found, try React SPA fields (case-insensitive input types, placeholder detection)
                    if (!userField || !passField || !submitBtn) {
                        // React apps often use lowercase type attributes and placeholder text
                        userField = userField || trendnetDoc.querySelector('input[type="text"][placeholder*="username" i]') ||
                            trendnetDoc.querySelector('input[type="text"][placeholder*="user" i]') ||
                            trendnetDoc.querySelector('input[name="username"]') ||
                            trendnetDoc.querySelector('input[id*="username" i]');
                        passField = passField || trendnetDoc.querySelector('input[type="password"][placeholder*="password" i]') ||
                            trendnetDoc.querySelector('input[type="password"]') ||
                            trendnetDoc.querySelector('input[name="password"]') ||
                            trendnetDoc.querySelector('input[id*="password" i]');
                        submitBtn = submitBtn || trendnetDoc.querySelector('button[type="submit"]') ||
                            trendnetDoc.querySelector('button.login') ||
                            trendnetDoc.querySelector('button.btn-primary') ||
                            trendnetDoc.querySelector('button[class*="submit"]') ||
                            trendnetDoc.querySelector('button:not([type])'); // React buttons often don't have type
                    }

                    // If not found, try old firmware fields (traditional HTML)
                    // Two variants: TEG managed and TEG EdgeSmart
                    if (!userField || !passField || !submitBtn) {
                        userField = userField || trendnetDoc.querySelector('input[name="Login"]#Login') ||
                            trendnetDoc.querySelector('input#Login[name="username"]') ||
                            trendnetDoc.querySelector('input[name="Login"]');
                        passField = passField || trendnetDoc.querySelector('input[name="Password"]#Password') ||
                            trendnetDoc.querySelector('input#Password[name="password"]') ||
                            trendnetDoc.querySelector('input[name="Password"]');
                        submitBtn = submitBtn || trendnetDoc.querySelector('button#login_ok') ||
                            trendnetDoc.querySelector('button.button1') ||
                            trendnetDoc.querySelector('input[type="submit"]');
                    }

                    // If still not found, try very old firmware (password-only, no username)
                    if (!passField || !submitBtn) {
                        passField = passField || trendnetDoc.querySelector('input[name="passwd"][type="password"]');
                        submitBtn = submitBtn || trendnetDoc.querySelector('form[name="login"] input[type="submit"]');
                        // Very old firmware is password-only - no username field
                        if (passField && !userField && trendnetDoc.querySelector('input[name="passwd"]')) {
                            userField = null; // Explicitly set to null for password-only login
                            debugLog('🔍 TRENDnet: Very old firmware detected (password-only login)');
                        }
                    }

                    const hasReactRoot = document.querySelector('#app') || document.querySelector('[id="app"]');
                    const hasVueUI = trendnetDoc.querySelector('.el-input__inner');
                    const hasIndustrialUI = trendnetDoc.querySelector('input#username_tmp') || trendnetDoc.querySelector('input#password_tmp');
                    const hasPasswordOnly = trendnetDoc.querySelector('input[name="passwd"]');
                    const firmwareType = hasVueUI ? 'new (Vue.js)' :
                        (hasIndustrialUI ? 'Industrial (TI-PG)' :
                            (hasReactRoot ? 'React SPA' :
                                (hasPasswordOnly ? 'very old (password-only)' : 'old (traditional)')));
                    debugLog('📝 TRENDnet Form fields (' + firmwareType + ') - Username: ' + (userField ? 'Found' : 'NOT FOUND') +
                        ', Password: ' + (passField ? 'Found' : 'NOT FOUND') +
                        ', Submit: ' + (submitBtn ? 'Found' : 'NOT FOUND') +
                        ', In iframe: ' + (!!trendnetIframe));
                    break;
                case 'TendaSwitch':
                    // Tenda Switches (TEG series, G series managed switches)
                    // Vue.js framework with ReasyUI components
                    // Password-only login (username hardcoded to "admin")
                    // Form fields use Vue.js reactive data binding with data-name attributes
                    passField = document.querySelector('input[type="password"][data-name="password"]') ||
                        document.querySelector('input[type="password"][placeholder*="password" i]');
                    submitBtn = document.querySelector('button.v-button.v-button--primary') ||
                        document.querySelector('button.v-button') ||
                        document.querySelector('button[type="submit"]');

                    // Username is hardcoded to "admin" in the backend, no visible username field
                    userField = null;

                    debugLog('📝 Tenda Switch Form fields (Vue.js/ReasyUI) - Password: ' + (passField ? 'Found' : 'NOT FOUND') +
                        ', Submit: ' + (submitBtn ? 'Found' : 'NOT FOUND'));

                    if (!passField || !submitBtn) {
                        debugLog('❌ Tenda Switch: Form fields not found');
                        scriptActive = false;
                        detectionComplete = true;
                        return;
                    }
                    break;
                case 'OpenWRT':
                    // OpenWRT LuCI login page
                    userField = document.getElementById('luci_username');
                    passField = document.getElementById('luci_password');
                    submitBtn = document.querySelector('button.btn.cbi-button-positive.important');
                    break;
                case 'OPNsense':
                    // OPNsense firewall/router
                    userField = document.getElementById('usernamefld');
                    passField = document.getElementById('passwordfld');
                    submitBtn = document.querySelector('button[type="submit"][name="login"]');
                    break;
                case 'pfSense':
                    // pfSense firewall/router
                    userField = document.getElementById('usernamefld');
                    passField = document.getElementById('passwordfld');
                    submitBtn = document.querySelector('input[type="submit"][name="login"]');
                    break;
                case 'ArubaCX':
                    // ArubaOS CX Switch login page
                    userField = document.getElementById('login-username');
                    passField = document.getElementById('login-password');
                    submitBtn = document.getElementById('login-submit');
                    break;
                case 'LANCOM_LCOS':
                    // LANCOM LCOS (vRouter and hardware devices)
                    userField = document.getElementById('outside_login_item_username_input');
                    passField = document.getElementById('outside_login_item_password_input');
                    submitBtn = document.getElementById('outside_login_submit_button');
                    break;
                case 'DrayTekVigorOS':
                    // DrayTek VigorOS (Routers, Switches, APs)
                    // Support all four form field patterns (Angular-based, PQ series, G series, P series)
                    userField = document.querySelector('input[name="username"]') || document.getElementById('username') || document.getElementById('loginusr') || document.getElementById('user');
                    passField = document.querySelector('input[name="userpwd"]') || document.getElementById('userpwd') || document.getElementById('loginpwd') || document.getElementById('pwd');
                    submitBtn = document.querySelector('button.login-btn') || document.getElementById('loginBtn');

                    // DrayTek devices dynamically load login.html into #pageLoader
                    // Wait for the form to be fully loaded before proceeding
                    const pageLoader = document.getElementById('pageLoader');
                    const loginForm = document.getElementById('loginForm');

                    // If pageLoader exists but form isn't ready yet, wait and retry
                    if (pageLoader && !loginForm && (!userField || !passField || !submitBtn)) {
                        debugLog('⏳ DrayTek: Waiting for login form to load into pageLoader...');
                        setTimeout(doLoginAttempt, 300);
                        return;
                    }

                    // CRITICAL FIX: DrayTek demo/live pages run initPage() which REBUILDS the form HTML
                    // Use attemptIndex to track if this is first attempt (needs delay) or retry (already waited)
                    if (attemptIndex === 1 && !window._drayTekInitialDelayDone) {
                        // First password attempt - wait for initPage() to finish rebuilding form
                        window._drayTekInitialDelayDone = true;
                        debugLog('⏳ DrayTek: First attempt, waiting 1.5s for form initialization...');
                        setTimeout(doLoginAttempt, 1500);
                        return;
                    }
                    break;
                case 'LinksysVelop':
                    // Linksys Routers (Velop models, SmartWiFi, Linksys Now, and LRT Business Routers)

                    // Check if we're on the blocking/splash page first
                    const isOnBlockingPage = window.location.href.includes('blocking.html') ||
                        (document.body && document.body.textContent.includes('Keep your Wi-Fi handy'));

                    if (isOnBlockingPage) {
                        // On the app download splash page - click "Continue to Linksys Smart Wi-Fi"
                        const continueLink = document.querySelector('a[href*="SmartWiFi.html"]') ||
                            Array.from(document.querySelectorAll('a')).find(link =>
                                link.textContent.includes('Continue to Linksys Smart Wi-Fi')
                            );

                        if (continueLink) {
                            debugLog('🔗 Blocking page detected - clicking "Continue to Linksys Smart Wi-Fi" link...');
                            continueLink.click();
                            setTimeout(doLoginAttempt, 1000);
                            return;
                        } else {
                            debugLog('⚠️ Blocking page detected but could not find continue link');
                        }
                    }

                    // Detect which model/page type based on page structure
                    const isLinksysNow = document.getElementById('passwordInput') && document.getElementById('loginButton');
                    const isOnSmartWiFiPage = document.getElementById('submit-login') &&
                        document.querySelectorAll('input[type="password"]#adminPass').length >= 2 &&
                        (window.location.href.includes('SmartWiFi.html') ||
                            document.querySelector('h1') && document.querySelector('h1').textContent.includes('Linksys Smart Wi-Fi Sign In'));
                    const isOnLocalLoginPage = document.getElementById('submit-login') &&
                        (window.location.href.includes('Login.html') ||
                            !isOnSmartWiFiPage);

                    // LRT Business Router detection (LRT214, LRT224, etc.)
                    const isLRTRouter = document.querySelector('input[name="username"]') &&
                        document.querySelector('input[name="password"]') &&
                        (document.querySelector('input[name="Login"]') || document.querySelector('button#Login')) &&
                        (document.body && document.body.textContent.includes('Gigabit VPN Router'));

                    // LGS Smart Switch detection (LGS308, LGS326P, LGS352C, etc.)
                    // Note: Don't check "Smart Switch" text here because of &nbsp; (non-breaking space) issues
                    // We already confirmed it's LGS in early detection, just verify form fields exist
                    // Support both old (anchor tag) and new (button) LGS models
                    const lgsUsernameInput = document.querySelector('input#username[type="text"]');
                    const lgsPasswordInput = document.querySelector('input#password[type="password"]');
                    const lgsLoginButton = document.querySelector('a#btnLogin') || document.querySelector('button.btn-signin');
                    const isLGSSwitch = lgsUsernameInput && lgsPasswordInput && lgsLoginButton;

                    // LAPAC Access Point detection (LAPAC1200, LAPAC1750, LAPAC1750PRO, etc.)
                    // Two variants: older models (login_name/login_pwd) and newer models (i_username/i_password_1)
                    const lapacUsernameInputOld = document.querySelector('input[name="login_name"]');
                    const lapacPasswordInputOld = document.querySelector('input[name="login_pwd"]');
                    const lapacUsernameInputNew = document.querySelector('input[name="i_username"]');
                    const lapacPasswordInputNew = document.querySelector('input[name="i_password_1"]');
                    const lapacLoginButton = document.querySelector('input[name="login"]');
                    const isLAPACAccessPoint = lapacLoginButton &&
                        ((lapacUsernameInputOld && lapacPasswordInputOld) ||
                            (lapacUsernameInputNew && lapacPasswordInputNew));

                    // Linksys 5G Router detection (FGMM1000, FGW3000, etc.)
                    // Two variants: FGMM1000 (with field IDs) and FGW3000 (without field IDs, uses #Login_Form container)
                    const fgmm1000UsernameInput = document.querySelector('input#username[type="text"]');
                    const fgmm1000PasswordInput = document.querySelector('input#password[type="Password"]');
                    const fgw3000LoginForm = document.querySelector('#Login_Form');
                    const fgw3000UsernameInput = fgw3000LoginForm ? fgw3000LoginForm.querySelector('input[type="text"]') : null;
                    const fgw3000PasswordInput = fgw3000LoginForm ? fgw3000LoginForm.querySelector('input[type="password"]') : null;
                    const is5GRouter = (fgmm1000UsernameInput && fgmm1000PasswordInput) ||
                        (fgw3000UsernameInput && fgw3000PasswordInput);

                    debugLog('🔍 Checking Linksys model type - LRT: ' + (!!isLRTRouter) + ', LGS: ' + (!!isLGSSwitch) + ', LAPAC: ' + (!!isLAPACAccessPoint) + ', 5G Router: ' + (!!is5GRouter) + ', Linksys Now: ' + (!!isLinksysNow));

                    if (isLRTRouter) {
                        // Linksys LRT Business Router - standard username + password login
                        userField = document.querySelector('input[name="username"]');
                        passField = document.querySelector('input[name="password"]');
                        submitBtn = document.querySelector('input[name="Login"]') || document.querySelector('button#Login');

                        debugLog('🔍 Linksys LRT Business Router detected (standard login)');
                        debugLog('📝 LRT Form fields - Username: ' + (userField ? 'Found' : 'NOT FOUND') +
                            ', Password: ' + (passField ? 'Found' : 'NOT FOUND') +
                            ', Submit: ' + (submitBtn ? 'Found' : 'NOT FOUND'));

                        // If fields not found on first attempt, wait and retry (page might still be loading)
                        if ((!userField || !passField || !submitBtn) && attemptIndex === 0) {
                            debugLog('⏳ LRT: Form fields not ready on first attempt, waiting 800ms and retrying...');
                            setTimeout(doLoginAttempt, 800);
                            return;
                        }
                    } else if (isLGSSwitch) {
                        // Linksys LGS Smart Switch - username + password with button/anchor submit
                        // Support both old models (anchor tag) and new models (button)
                        userField = document.querySelector('input#username');
                        passField = document.querySelector('input#password');
                        submitBtn = document.querySelector('a#btnLogin') || document.querySelector('button.btn-signin');

                        const submitType = submitBtn && submitBtn.tagName === 'A' ? 'anchor link' : 'button';
                        debugLog('🔍 Linksys LGS Smart Switch detected (login with ' + submitType + ')');
                        debugLog('📝 LGS Form fields - Username: ' + (userField ? 'Found' : 'NOT FOUND') +
                            ', Password: ' + (passField ? 'Found' : 'NOT FOUND') +
                            ', Submit: ' + (submitBtn ? 'Found (' + submitType + ')' : 'NOT FOUND'));

                        // If fields not found on first attempt, wait and retry (page might still be loading)
                        if ((!userField || !passField || !submitBtn) && attemptIndex === 0) {
                            debugLog('⏳ LGS: Form fields not ready on first attempt, waiting 800ms and retrying...');
                            setTimeout(doLoginAttempt, 800);
                            return;
                        }
                    } else if (isLAPACAccessPoint) {
                        // Linksys LAPAC Access Point - username + password with standard button submit
                        // Two variants: older models (login_name/login_pwd) and newer models (i_username/i_password_1)
                        const hasOldFields = document.querySelector('input[name="login_name"]') &&
                            document.querySelector('input[name="login_pwd"]');
                        const hasNewFields = document.querySelector('input[name="i_username"]') &&
                            document.querySelector('input[name="i_password_1"]');

                        if (hasOldFields) {
                            // Older LAPAC models (LAPAC1200, LAPAC1750)
                            userField = document.querySelector('input[name="login_name"]');
                            passField = document.querySelector('input[name="login_pwd"]');
                            submitBtn = document.querySelector('input[name="login"]');
                            debugLog('🔍 Linksys LAPAC Access Point detected (older model - login_name fields)');
                        } else if (hasNewFields) {
                            // Newer LAPAC models (LAPAC1750PRO)
                            userField = document.querySelector('input[name="i_username"]');
                            passField = document.querySelector('input[name="i_password_1"]');
                            submitBtn = document.querySelector('input[name="login"]');
                            debugLog('🔍 Linksys LAPAC Access Point detected (newer model - i_username fields)');
                        }

                        debugLog('📝 LAPAC Form fields - Username: ' + (userField ? 'Found' : 'NOT FOUND') +
                            ', Password: ' + (passField ? 'Found' : 'NOT FOUND') +
                            ', Submit: ' + (submitBtn ? 'Found' : 'NOT FOUND'));

                        // If fields not found on first attempt, wait and retry (page might still be loading)
                        if ((!userField || !passField || !submitBtn) && attemptIndex === 0) {
                            debugLog('⏳ LAPAC: Form fields not ready on first attempt, waiting 800ms and retrying...');
                            setTimeout(doLoginAttempt, 800);
                            return;
                        }
                    } else if (is5GRouter) {
                        // Linksys 5G Router - username + password with button submit
                        // Two variants: FGMM1000 (with field IDs) and FGW3000 (without field IDs)
                        const hasFGMM1000Fields = document.querySelector('input#username[type="text"]') &&
                            document.querySelector('input#password[type="Password"]');
                        const fgw3000Form = document.querySelector('#Login_Form');
                        const hasFGW3000Fields = fgw3000Form &&
                            fgw3000Form.querySelector('input[type="text"]') &&
                            fgw3000Form.querySelector('input[type="password"]');

                        if (hasFGMM1000Fields) {
                            // FGMM1000 - has field IDs
                            userField = document.querySelector('input#username[type="text"]');
                            passField = document.querySelector('input#password[type="Password"]');
                            submitBtn = document.querySelector('.loginform button') || document.querySelector('button');
                            debugLog('🔍 Linksys 5G Router detected (FGMM1000 - with field IDs)');
                        } else if (hasFGW3000Fields) {
                            // FGW3000 - no field IDs, use container-based selectors
                            userField = fgw3000Form.querySelector('input[type="text"]');
                            passField = fgw3000Form.querySelector('input[type="password"]');
                            submitBtn = fgw3000Form.querySelector('button') || document.querySelector('.Login_Btn button');
                            debugLog('🔍 Linksys 5G Router detected (FGW3000 - without field IDs)');
                        }

                        debugLog('📝 5G Router Form fields - Username: ' + (userField ? 'Found' : 'NOT FOUND') +
                            ', Password: ' + (passField ? 'Found' : 'NOT FOUND') +
                            ', Submit: ' + (submitBtn ? 'Found' : 'NOT FOUND'));

                        // If fields not found on first attempt, wait and retry (page might still be loading)
                        if ((!userField || !passField || !submitBtn) && attemptIndex === 0) {
                            debugLog('⏳ 5G Router: Form fields not ready on first attempt, waiting 800ms and retrying...');
                            setTimeout(doLoginAttempt, 800);
                            return;
                        }
                    } else if (isLinksysNow) {
                        // Linksys Now - password-only login
                        userField = null; // No username field
                        passField = document.getElementById('passwordInput');
                        submitBtn = document.getElementById('loginButton');
                        debugLog('🔍 Linksys Now model detected (password-only)');
                    } else if (isOnSmartWiFiPage || isOnLocalLoginPage) {
                        // SmartWiFi models - check user preference for cloud vs local login
                        const useSmartWiFi = await GM_getValue('LinksysVelop_useSmartWiFi', false);

                        if (useSmartWiFi && isOnSmartWiFiPage) {
                            // User wants SmartWiFi cloud login AND we're on the SmartWiFi page
                            debugLog('🔍 SmartWiFi cloud login mode - on SmartWiFi.html page');
                            const inputFields = document.querySelectorAll('input[type="password"]#adminPass');
                            if (inputFields.length >= 2) {
                                userField = inputFields[0]; // Email field
                                passField = inputFields[1]; // Password field
                            }
                            submitBtn = document.getElementById('submit-login') || document.querySelector('button.blue');
                        } else if (!useSmartWiFi && isOnSmartWiFiPage) {
                            // User wants LOCAL login but we're still on SmartWiFi page - need to click "For local access"
                            const localAccessLink = Array.from(document.querySelectorAll('a')).find(link =>
                                link.textContent.includes('For local access') || link.textContent.includes('click here')
                            );

                            if (localAccessLink) {
                                debugLog('🔗 Local login mode selected - clicking "For local access" link...');
                                localAccessLink.click();
                                setTimeout(doLoginAttempt, 1000);
                                return;
                            } else {
                                debugLog('⚠️ Could not find "For local access" link');
                            }
                        } else if (!useSmartWiFi && isOnLocalLoginPage) {
                            // We're on Login.html for local access - password-only login
                            debugLog('🔍 Local login mode - on Login.html page (password-only)');
                            // Login.html has a single password field for local router password
                            const localPasswordFields = document.querySelectorAll('input[type="password"]');
                            if (localPasswordFields.length >= 1) {
                                userField = null; // Local login is password-only
                                passField = localPasswordFields[localPasswordFields.length - 1]; // Use the last password field
                            }
                            submitBtn = document.getElementById('submit-login') || document.querySelector('button.blue');
                        } else if (useSmartWiFi && isOnLocalLoginPage) {
                            // User wants SmartWiFi but we're on local page - navigate back to SmartWiFi page
                            debugLog('🔗 SmartWiFi mode but on local page - navigating to SmartWiFi.html...');
                            window.location.href = 'SmartWiFi.html';
                            setTimeout(doLoginAttempt, 1000);
                            return;
                        }
                    } else {
                        // None of the Linksys model types matched - this shouldn't happen if detection was correct
                        debugLog('⚠️ LinksysVelop detected but no matching form structure found!');
                        debugLog('  Checked: LRT=' + (!!isLRTRouter) + ', LGS=' + (!!isLGSSwitch) + ', LAPAC=' + (!!isLAPACAccessPoint) + ', 5G=' + (!!is5GRouter) + ', LinksysNow=' + (!!isLinksysNow) + ', SmartWiFi=' + (!!isOnSmartWiFiPage || !!isOnLocalLoginPage));

                        // This is likely a false positive detection - stop trying
                        debugLog('❌ No valid Linksys login form found - stopping to prevent infinite loop');
                        scriptActive = false;
                        detectionComplete = true;
                        return;
                    }
                    break;
                case 'NetComm3G4G':
                    // NetComm 3G/4G Routers (3G17WN, 3G18Wn, 3G Travel Router, 3G WiFi models, etc.)
                    // Supports multiple interface types:
                    // 1. Direct login form (platypus firmware)
                    // 2. Tab-based interface with Login tab (MyZone/NTC firmware)
                    // 3. Password-only login (wmqg4.css firmware with System Password)

                    // Check if we're on a status page that requires clicking the Login tab
                    const netcommLoginTabImageMap = Array.from(document.querySelectorAll('area')).find(area =>
                        area.href.includes('gui-login.html')
                    );
                    const netcommLoginTabRotated = document.querySelector('#tab-login a[href*="gui-login.html"]') ||
                        document.querySelector('.Rotate-90 a[href*="gui-login.html"]');
                    const isOnNetCommStatusPage = (window.location.href.includes('index.html') ||
                        window.location.href.includes('indexn.html') ||
                        window.location.href.includes('Start.html')) &&
                        (netcommLoginTabImageMap || netcommLoginTabRotated);

                    if (isOnNetCommStatusPage && !document.querySelector('input[name="username"]')) {
                        // We're on the status page - need to click the Login tab to show the login form
                        const loginTab = netcommLoginTabRotated || netcommLoginTabImageMap;
                        if (loginTab) {
                            debugLog('🔗 NetComm: On status page - clicking Login tab to show login form...');
                            loginTab.click();
                            setTimeout(doLoginAttempt, 1000);
                            return;
                        } else {
                            debugLog('⚠️ NetComm: Could not find Login tab to click');
                        }
                    }

                    // Now we should be on the login page - find the form fields
                    // Check if we're on a frameset page and need to look in the iframe (possibly nested)
                    let searchDoc = document;
                    const netcommFrameset = document.querySelector('frameset');
                    const netcommFrames = document.querySelectorAll('frame');

                    if (netcommFrameset || netcommFrames.length > 0) {
                        debugLog('🖼️ NetComm: Frameset detected, looking for main frame...');
                        // Priority order: statuso.htm (password-only) > bsc_login.htm (nested) > basic.htm (generic) > frame named 'main'
                        const mainFrame = Array.from(netcommFrames).find(f => {
                            const src = f.getAttribute('src') || '';
                            return src.includes('statuso.htm');
                        }) || Array.from(netcommFrames).find(f => {
                            const src = f.getAttribute('src') || '';
                            return src.includes('bsc_login.htm');
                        }) || Array.from(netcommFrames).find(f => {
                            const src = f.getAttribute('src') || '';
                            return src.includes('basic.htm');
                        }) || Array.from(netcommFrames).find(f => {
                            return f.name === 'main';
                        });

                        if (mainFrame) {
                            try {
                                const frameSrc = mainFrame.getAttribute('src') || mainFrame.name || 'unknown';
                                const frameDoc = mainFrame.contentDocument || mainFrame.contentWindow.document;
                                if (frameDoc && frameDoc.body) {
                                    debugLog('✅ NetComm: Accessing main frame document (' + frameSrc + ')');

                                    // Check for NESTED iframe (bsc_login.htm inside basic.htm)
                                    const nestedIframe = frameDoc.querySelector('iframe[src*="bsc_login.htm"]') ||
                                        frameDoc.querySelector('iframe[src*="login.htm"]') ||
                                        frameDoc.querySelector('iframe#ifm4');

                                    if (nestedIframe) {
                                        debugLog('🖼️🖼️ NetComm: Nested iframe detected, accessing bsc_login.htm...');
                                        try {
                                            const nestedDoc = nestedIframe.contentDocument || nestedIframe.contentWindow.document;
                                            if (nestedDoc && nestedDoc.body) {
                                                searchDoc = nestedDoc;
                                                debugLog('✅ NetComm: Accessing nested iframe document for form fields');
                                            }
                                        } catch (e) {
                                            debugLog('⚠️ NetComm: Cannot access nested iframe: ' + e.message);
                                            searchDoc = frameDoc; // Fallback to main frame
                                        }
                                    } else {
                                        searchDoc = frameDoc;
                                        debugLog('✅ NetComm: No nested iframe, using main frame document');
                                    }
                                }
                            } catch (e) {
                                debugLog('⚠️ NetComm: Cannot access main frame (cross-origin)');
                            }
                        }
                    }

                    // Try standard fields first (username/password), then generic fields (un/pw), then wmqg4 field (PS)
                    userField = searchDoc.querySelector('input[name="username"]') ||
                        searchDoc.querySelector('input[name="un"]');
                    passField = searchDoc.querySelector('input[name="password"]') ||
                        searchDoc.querySelector('input[name="pw"]') ||
                        searchDoc.querySelector('input[name="PS"]');

                    // Check for password-only form (wmqg4.css models with form[name="LOGIN"])
                    const isPasswordOnlyForm = searchDoc.querySelector('form[name="LOGIN"]') ||
                        (passField && !userField);

                    if (isPasswordOnlyForm && passField && !userField) {
                        debugLog('🔍 NetComm: Password-only form detected (no username field)');
                        userField = null; // Explicitly set to null for password-only authentication
                    }

                    // Support multiple button types and values across different firmware versions
                    submitBtn = searchDoc.querySelector('input[type="submit"][value="Submit"]') ||
                        searchDoc.querySelector('input[type="submit"]') ||
                        searchDoc.querySelector('input[type="button"][value="Submit"]') ||
                        searchDoc.querySelector('input[type="button"][value="Login"]') ||
                        searchDoc.querySelector('input[type="button"][name="submit"]') ||
                        ((userField || passField) && searchDoc.querySelector('input[type="button"]'));

                    const fieldType = isPasswordOnlyForm ? 'password-only' :
                        (userField && userField.name === 'un' ? 'un/pw' : 'username/password');
                    debugLog('📝 NetComm Form fields (' + fieldType + ') - Username: ' + (userField ? 'Found' : (isPasswordOnlyForm ? 'N/A' : 'NOT FOUND')) +
                        ', Password: ' + (passField ? 'Found' : 'NOT FOUND') +
                        ', Submit: ' + (submitBtn ? 'Found' : 'NOT FOUND'));
                    debugLog('🔍 NetComm Field details - passField.name: ' + (passField ? passField.name : 'null') +
                        ', submitBtn type: ' + (submitBtn ? submitBtn.type : 'null') +
                        ', isPasswordOnlyForm: ' + isPasswordOnlyForm);

                    // If fields not found on first attempt, wait and retry (page might still be loading)
                    // For password-only: userField can be null
                    if (((!passField || !submitBtn) || (!isPasswordOnlyForm && !userField)) && attemptIndex === 0) {
                        debugLog('⏳ NetComm: Form fields not ready on first attempt, waiting 800ms and retrying...');
                        setTimeout(doLoginAttempt, 800);
                        return;
                    }

                    // CRITICAL: If fields still not found after retry, this is a fatal error - stop trying
                    // For password-only: only require passField and submitBtn
                    if (!passField || !submitBtn || (!isPasswordOnlyForm && !userField)) {
                        debugLog('❌ NetComm: Form fields not found after retry - stopping to prevent infinite loop');
                        debugLog('   This is likely a post-login page (wizard/status) incorrectly detected as login page');
                        debugLog('   Username: ' + (!!userField) + ', Password: ' + (!!passField) + ', Submit: ' + (!!submitBtn) + ', Password-only: ' + isPasswordOnlyForm);
                        scriptActive = false;
                        detectionComplete = true;
                        return;
                    }
                    debugLog('✅ NetComm: All field checks passed, proceeding to fill credentials...');
                    break;
                case 'CudyRouter':
                    // Cudy Routers (WR series, LT series, AC series, etc.) - LuCI framework (OpenWrt-based)
                    // Two firmware variants:
                    // 1. Newer firmware (WR11000, etc.): luci_password2 field with SHA256 hashing via sysauth.js
                    // 2. Older firmware (WR1300E, etc.): luci_password field with direct submission (no hashing)
                    // Username is hardcoded to "admin" in hidden field for both variants
                    passField = document.getElementById('luci_password2') ||  // Newer firmware (hashed)
                        document.getElementById('luci_password');     // Older firmware (direct)
                    submitBtn = document.querySelector('button[type="submit"]') ||
                        document.querySelector('button.btn-primary') ||
                        document.querySelector('form[action*="cgi-bin/luci"] button');

                    // Username is hardcoded to "admin" in the form, so we don't need to fill it
                    // userField is left null intentionally since we can't override the hidden field
                    userField = null;

                    const cudyFirmwareType = document.getElementById('luci_password2') ? 'newer (SHA256 hashing)' : 'older (direct submission)';
                    debugLog('📝 Cudy Router Form fields (' + cudyFirmwareType + ') - Password: ' + (passField ? 'Found (' + passField.id + ')' : 'NOT FOUND') +
                        ', Submit: ' + (submitBtn ? 'Found' : 'NOT FOUND'));

                    if (!passField || !submitBtn) {
                        debugLog('❌ Cudy Router: Form fields not found');
                        scriptActive = false;
                        detectionComplete = true;
                        return;
                    }
                    break;
                case 'JunosJWeb':
                    // Junos OS J-Web login page (supports both slipstream and native forms)
                    userField = document.getElementById('login_username') || document.getElementById('nativelogin_username');
                    passField = document.getElementById('login_password') || document.getElementById('nativelogin_password');
                    submitBtn = document.getElementById('login_credentials') || document.querySelector('input.nativelogin_login_credentials[type="submit"]');
                    break;
                case 'FortiGate':
                    // Fortinet FortiGate login page
                    userField = document.getElementById('username');
                    passField = document.getElementById('secretkey');
                    submitBtn = document.getElementById('login_button');
                    break;
                case 'SophosXG':
                    // Sophos XG Firewall login page
                    userField = document.getElementById('username');
                    passField = document.getElementById('password');
                    submitBtn = document.querySelector('input[name="loginbutton"]');
                    break;
                case 'SonicWallSonicOS':
                    // SonicWall SonicOS login page
                    userField = document.querySelector('input[name="username"]');
                    passField = document.querySelector('input[name="password"]');
                    submitBtn = document.querySelector('.sw-login__trigger');
                    break;
                case 'CheckPointGaia':
                    // Check Point Gaia OS (Security Gateways, Firewalls)
                    userField = document.getElementById('txtUserName');
                    passField = document.getElementById('txtPwd');
                    submitBtn = document.getElementById('login_button');
                    break;
                case 'PeplinkFusionHub':
                    // Peplink FusionHub (and other Peplink devices using MANGA interface)
                    userField = document.querySelector('input[name="username"]');
                    passField = document.querySelector('input[name="password"]');
                    submitBtn = document.querySelector('button.submit_action');
                    break;
                case 'ONOS':
                    // ONOS (Open Network Operating System)
                    userField = document.querySelector('input#username[name="j_username"]');
                    passField = document.querySelector('input#password[name="j_password"]');
                    submitBtn = document.querySelector('input#submit[type="submit"]');
                    break;
                case 'NextEPC':
                    // NextEPC / Open5gs (5G/4G EPC core network)
                    userField = document.querySelector('input[name="username"][type="text"]');
                    passField = document.querySelector('input[name="password"][type="password"]');
                    submitBtn = document.querySelector('button') && Array.from(document.querySelectorAll('button')).find(btn => btn.textContent.trim() === 'Login');
                    break;
                case 'TPLinkOmada':
                    // TP-Link Omada Controller
                    userField = document.querySelector('#username input.text');
                    passField = document.querySelector('#password input[type="password"]');
                    submitBtn = document.getElementById('loginBtn');
                    break;
                case 'TPLinkPharOS':
                    // TP-Link PharOS Control
                    userField = document.querySelector('.login-user input[type="text"]');
                    passField = document.querySelector('.login-password input[type="password"]');
                    submitBtn = document.querySelector('button.login-btn');
                    break;
                case 'RuckusSmartZone':
                    // Ruckus SmartZone controller (CAS-based login at /cas/login)
                    // Two login forms exist (#fm1 main, #realmLoginForm CAC/PIV) - target main form
                    userField = document.querySelector('form#fm1 input#username') || document.getElementById('username');
                    passField = document.querySelector('form#fm1 input#password') || document.getElementById('password');
                    submitBtn = document.querySelector('form#fm1 input.btn-submit[type="submit"]') ||
                        document.querySelector('input[type="submit"][name="submit"]');
                    break;
                case 'ProxmoxVE':
                    // Proxmox Virtual Environment
                    userField = document.querySelector('input[name="username"]');
                    passField = document.querySelector('input[name="password"]');
                    submitBtn = Array.from(document.querySelectorAll('a[role="button"]')).find(btn => btn.textContent.trim() === 'Login');
                    break;
                case 'VMwareESXi':
                    // VMware ESXi hypervisor
                    userField = document.getElementById('username') || document.querySelector('input[ng-model*="username"]');
                    passField = document.getElementById('password') || document.querySelector('input[ng-model*="password"]');
                    submitBtn = document.getElementById('submit') || document.querySelector('input[type="submit"][value*="Log in"]');
                    break;
                case 'OpenMediaVault':
                    // openmediavault - Debian-based NAS solution with Angular Material UI
                    // Username field: Material input with autocomplete="username"
                    // Password field: Material input with autocomplete="current-password"
                    // Submit button: button[type="submit"][form="login"]
                    userField = document.querySelector('input[autocomplete="username"]') ||
                        document.querySelector('input.mat-input-element[type="text"]') ||
                        document.querySelector('mat-form-field input[type="text"]');
                    passField = document.querySelector('input[autocomplete="current-password"]') ||
                        document.querySelector('input.mat-input-element[type="password"]') ||
                        document.querySelector('mat-form-field input[type="password"]');
                    submitBtn = document.querySelector('button[type="submit"][form="login"]') ||
                        document.querySelector('button.mat-flat-button[type="submit"]') ||
                        document.querySelector('omv-submit-button button[type="submit"]');

                    debugLog('📝 openmediavault Form fields - Username: ' + (userField ? 'Found' : 'NOT FOUND') +
                        ', Password: ' + (passField ? 'Found' : 'NOT FOUND') +
                        ', Submit: ' + (submitBtn ? 'Found' : 'NOT FOUND'));
                    break;
                case 'TrueNAS':
                    // TrueNAS (Community/SCALE) - Angular-based NAS platform
                    userField = document.querySelector('input[type="text"]') || document.querySelector('input[name="username"]') || document.querySelector('input[placeholder*="Username"]');
                    passField = document.querySelector('input[type="password"]') || document.querySelector('input[name="password"]') || document.querySelector('input[placeholder*="Password"]');
                    submitBtn = document.querySelector('button[type="submit"]') || Array.from(document.querySelectorAll('button')).find(btn => btn.textContent && btn.textContent.toLowerCase().includes('sign in'));
                    break;
                case 'SynologyDSM':
                    // Synology/Xpenology DSM (DiskStation Manager)
                    // Multi-step login: 1) Enter username + click arrow, 2) Enter password + click arrow

                    // Detect which step we're on
                    const dsmUsernameField = document.querySelector('input[syno-id="username"]') || document.querySelector('input[name="username"][autocomplete="username"]');
                    const dsmPasswordField = document.querySelector('input[syno-id="password"]') || document.querySelector('input[name="current-password"][autocomplete="current-password"]');
                    const dsmUsernameButton = document.querySelector('div[syno-id="account-panel-next-btn"]');
                    const dsmPasswordButton = document.querySelector('div[syno-id="password-panel-next-btn"]');
                    const dsmBackButton = document.querySelector('div.back-btn') || document.querySelector('div[role="button"].back-btn-wrapper');

                    // Error detection is handled in the submission handler below
                    // Don't check for errors here - just determine which step we're on

                    if (dsmPasswordField && dsmPasswordButton) {
                        // Step 2: Password entry
                        debugLog('📝 Synology DSM: On password step');
                        window._dsmOnPasswordStep = true;
                        userField = null; // Don't fill username on password step
                        passField = dsmPasswordField;
                        submitBtn = dsmPasswordButton;
                    } else if (dsmUsernameField && dsmUsernameButton) {
                        // Step 1: Username entry
                        debugLog('📝 Synology DSM: On username step');
                        delete window._dsmOnPasswordStep;
                        userField = dsmUsernameField;
                        passField = null; // Don't fill password on username step
                        submitBtn = dsmUsernameButton;
                    } else {
                        debugLog('⚠️ Synology DSM: Could not determine login step, waiting...');
                        setTimeout(doLoginAttempt, 500);
                        return;
                    }
                    break;
                case 'Unraid':
                    // Unraid - NAS/server OS with simple login form
                    userField = document.querySelector('input[name="username"]');
                    passField = document.querySelector('input[name="password"]');
                    submitBtn = document.querySelector('button[type="submit"]');
                    break;
                case 'HPiLO':
                    // HP iLO (Integrated Lights-Out) management interface
                    // Login form is in an iframe, check both main page and iframe
                    // Support both iLO 4 and iLO 5 field IDs

                    // Try iLO 4 field IDs first
                    userField = document.getElementById('usernameInput');
                    passField = document.getElementById('passwordInput');
                    submitBtn = document.getElementById('ID_LOGON');

                    // If not found, try iLO 5 field IDs
                    if (!userField || !passField || !submitBtn) {
                        userField = userField || document.getElementById('username');
                        passField = passField || document.getElementById('password');
                        submitBtn = submitBtn || document.getElementById('login-form__submit');
                    }

                    // If still not found in main page, check the appFrame iframe
                    if (!userField || !passField || !submitBtn) {
                        const appFrame = document.getElementById('appFrame');
                        if (appFrame && appFrame.contentDocument) {
                            try {
                                // Try iLO 4 fields in iframe
                                userField = userField || appFrame.contentDocument.getElementById('usernameInput');
                                passField = passField || appFrame.contentDocument.getElementById('passwordInput');
                                submitBtn = submitBtn || appFrame.contentDocument.getElementById('ID_LOGON');

                                // Try iLO 5 fields in iframe
                                if (!userField || !passField || !submitBtn) {
                                    userField = userField || appFrame.contentDocument.getElementById('username');
                                    passField = passField || appFrame.contentDocument.getElementById('password');
                                    submitBtn = submitBtn || appFrame.contentDocument.getElementById('login-form__submit');
                                }
                            } catch (e) {
                                debugLog('⚠️ Cannot access iframe content (cross-origin?): ' + e.message);
                            }
                        }
                    }
                    break;
                case 'DellIDRAC':
                    // Dell iDRAC (Integrated Dell Remote Access Controller)
                    userField = document.getElementById('user');
                    passField = document.getElementById('password');
                    submitBtn = document.getElementById('btnOK');
                    break;
                case 'SuperMicroIPMI':
                    // SuperMicro IPMI (ATEN-based BMC login page)
                    // Submit is type="button" with onclick="checkform()" - .click() triggers form submission
                    userField = document.querySelector('input[name="name"][type="text"]');
                    passField = document.querySelector('input[name="pwd"][type="password"]');
                    submitBtn = document.getElementById('login_word') || document.querySelector('input[name="Login"][type="button"]');
                    break;
                case 'Cisco':
                    // Cisco devices (Catalyst IOS-XE, Business Switches, Routers, APs)
                    // Try Business Switch field IDs in order: Angular (user-name), Traditional (userName$query), Catalyst (username), WAP125 (login-name)
                    userField = document.getElementById('user-name') || document.getElementById('userName$query') ||
                        document.getElementById('username') || document.getElementById('login-name');
                    passField = document.getElementById('user-password') || document.getElementById('password') ||
                        document.getElementById('i_password_1');
                    submitBtn = document.getElementById('login-btn') || document.getElementById('btnLogin') ||
                        document.getElementById('login') || document.getElementById('login_button') ||
                        document.getElementById('login_botton'); // WAP150 has typo "botton"

                    // Try RV Router name-based fields if ID-based fields not found
                    if (!userField && document.forms['login']) {
                        userField = document.forms['login'].elements['user'];
                        passField = document.forms['login'].elements['pwd'];
                        submitBtn = submitBtn || document.getElementById('t1'); // RV router dynamic login button
                    }

                    // Try Wireless AP buttons if standard buttons not found
                    if (!submitBtn) {
                        submitBtn = document.querySelector('button[onclick*="loginAction"]') || // CBW Wireless AP
                            document.querySelector('button.k-button') ||                 // Kendo UI button
                            document.querySelector('button[onclick*="EncryptPassword"]'); // WAP125
                    }
                    break;
                case 'MikrotikSwOS':
                    // Mikrotik SwOS switches use HTTP Basic Auth on XHR requests (not on initial page load)
                    // We'll intercept XMLHttpRequest to inject credentials automatically
                    debugLog('✅ Mikrotik SwOS detected - attempting auto-login via XHR interception');

                    // Don't need form fields for SwOS - authentication happens via XHR
                    // Set dummy values to skip form field validation
                    userField = { value: '' };
                    passField = { value: '' };
                    submitBtn = { click: () => { } };

                    // Trigger the special SwOS login handler
                    await handleSwOSLogin();
                    return;
            }

            // For Mimosa, VSol Wifi Router, Cudy Router, Tenda Switch, Linksys Now, Linksys SmartWiFi local login, TRENDnet very old firmware, and NetComm password-only, userField is null (password-only login)
            // For Synology DSM, we have multi-step login (sometimes userField, sometimes passField)
            // All other devices require both username and password fields
            const isPasswordOnlyDevice = deviceType === 'MIMOSA_INFRA' || deviceType === 'MIMOSA_CUSTOMER' ||
                deviceType === 'VSOL_WIFI_ROUTER' ||
                deviceType === 'CudyRouter' ||
                deviceType === 'TendaSwitch' ||
                (deviceType === 'LinksysVelop' && !userField) ||
                (deviceType === 'TRENDnet' && !userField) ||
                (deviceType === 'NetComm3G4G' && !userField);

            if (deviceType !== 'SynologyDSM' && (!passField || !submitBtn || (!isPasswordOnlyDevice && !userField))) {
                // Safety net: if we've already submitted at least one attempt and the login form is now
                // gone, we're likely on the authenticated admin panel (e.g. OLT/EdgePower/EdgeSwitch
                // redirect to same URL after login). Declaring success prevents the infinite loop.
                if (attemptIndex > 0) {
                    // Force-clear the detection cache before checking - the 60s cache may return stale
                    // results (e.g. 'UBNT_INFRA' still cached from login page while we're on the dashboard).
                    // A fresh DOM check will correctly return null when no login form fields are present.
                    detectionCache = { type: null, timestamp: 0, path: '', hash: '' };
                    if (!await detectLoginType()) {
                        debugLog('✅ [' + deviceType + '] Login form gone after attempt ' + attemptIndex + ' and no login page detected - login succeeded');
                        await saveAttemptIndex(true);
                        stopScript(true);
                        return;
                    }
                }
                setTimeout(doLoginAttempt, 500);
                return;
            }

            // Handle Pre-Login Banner for ArubaOS CX switches
            if (deviceType === 'ArubaCX') {
                // Look for the Pre-Login Banner and dismiss it
                // The banner is shown/hidden using CSS left positioning (0px = visible, -10000px = hidden)
                const allDialogs = document.querySelectorAll('.shared-dialog');
                let visiblePreLoginBanner = null;
                let okButton = null;

                // Find the Pre-Login Banner that is actually visible (left: 0px)
                for (const dialog of allDialogs) {
                    const style = window.getComputedStyle(dialog);
                    const leftPos = parseInt(style.left);
                    const bannerTitle = dialog.querySelector('.shared-dialog-title span');

                    if (leftPos >= 0 && bannerTitle && bannerTitle.textContent.includes('Pre-Login Banner')) {
                        visiblePreLoginBanner = dialog;
                        okButton = dialog.querySelector('#dlg-ok');
                        break;
                    }
                }

                // Only dismiss if the Pre-Login Banner is actually visible
                if (visiblePreLoginBanner && okButton) {
                    debugLog('🔍 Pre-Login Banner detected (visible), dismissing...');

                    // Try multiple ways to click the OK button to ensure it works with React
                    // Method 1: Direct click
                    okButton.click();

                    // Method 2: MouseDown + MouseUp events (mimics real user click)
                    const mouseDownEvent = new MouseEvent('mousedown', {
                        bubbles: true,
                        cancelable: true
                    });
                    const mouseUpEvent = new MouseEvent('mouseup', {
                        bubbles: true,
                        cancelable: true
                    });
                    okButton.dispatchEvent(mouseDownEvent);
                    okButton.dispatchEvent(mouseUpEvent);

                    // Method 3: Click event with proper settings
                    const clickEvent = new MouseEvent('click', {
                        bubbles: true,
                        cancelable: true,
                        detail: 1
                    });
                    okButton.dispatchEvent(clickEvent);

                    // Method 4: Try clicking the nested elements
                    const buttonDiv = okButton.querySelector('div');
                    if (buttonDiv) {
                        buttonDiv.click();
                        buttonDiv.dispatchEvent(clickEvent);
                    }

                    const spanInsideButton = okButton.querySelector('span');
                    if (spanInsideButton) {
                        spanInsideButton.click();
                        spanInsideButton.dispatchEvent(clickEvent);
                    }

                    // Method 5: Try pressing Enter key (some dialogs respond to this)
                    okButton.focus();
                    const enterEvent = new KeyboardEvent('keydown', {
                        key: 'Enter',
                        code: 'Enter',
                        keyCode: 13,
                        which: 13,
                        bubbles: true,
                        cancelable: true
                    });
                    okButton.dispatchEvent(enterEvent);

                    // Method 6: Try clicking the actual button container parent
                    const buttonParent = okButton.parentElement;
                    if (buttonParent) {
                        buttonParent.click();
                    }

                    // Method 7: As a last resort, wait 2 seconds and if clicks didn't work,
                    // force-hide the dialog by modifying its style
                    setTimeout(() => {
                        const stillVisibleDialogs = document.querySelectorAll('.shared-dialog');
                        for (const dialog of stillVisibleDialogs) {
                            const style = window.getComputedStyle(dialog);
                            const leftPos = parseInt(style.left);
                            const bannerTitle = dialog.querySelector('.shared-dialog-title span');

                            if (leftPos >= 0 && bannerTitle && bannerTitle.textContent.includes('Pre-Login Banner')) {
                                debugLog('⚠️ Clicks did not dismiss banner, force-hiding it...');
                                dialog.style.left = '-10000px';
                                dialog.style.display = 'none';

                                // Also hide the overlay backdrop
                                const overlay = dialog.parentElement?.querySelector('[style*="background-color: rgba(0, 0, 0, 0.54)"]');
                                if (overlay) {
                                    overlay.style.left = '-100%';
                                    overlay.style.opacity = '0';
                                    overlay.style.display = 'none';
                                }
                            }
                        }
                    }, 2000);

                    // Wait for the banner to disappear before proceeding with login
                    // Check periodically if the banner is actually hidden (not just gone from DOM)
                    let dismissCheckCount = 0;
                    const maxDismissChecks = 20; // Max 10 seconds (20 * 500ms)

                    const checkBannerDismissed = () => {
                        dismissCheckCount++;

                        // Find all dialogs again and check if Pre-Login Banner is still visible
                        const allDialogsNow = document.querySelectorAll('.shared-dialog');
                        let bannerStillVisible = false;

                        for (const dialog of allDialogsNow) {
                            const style = window.getComputedStyle(dialog);
                            const leftPos = parseInt(style.left);
                            const bannerTitle = dialog.querySelector('.shared-dialog-title span');

                            if (leftPos >= 0 && bannerTitle && bannerTitle.textContent.includes('Pre-Login Banner')) {
                                bannerStillVisible = true;
                                break;
                            }
                        }

                        if (!bannerStillVisible) {
                            // Banner is hidden, proceed with login
                            debugLog('✅ Pre-Login Banner dismissed');
                            setTimeout(() => {
                                doLoginAttempt();
                            }, 500);
                        } else if (dismissCheckCount >= maxDismissChecks) {
                            // Timeout - banner won't dismiss, try to proceed anyway
                            debugLog('⚠️ Pre-Login Banner timeout, proceeding anyway');
                            setTimeout(() => {
                                doLoginAttempt();
                            }, 500);
                        } else {
                            // Banner still visible, check again in a moment
                            setTimeout(checkBannerDismissed, 250);
                        }
                    };

                    // Start checking if banner is dismissed
                    setTimeout(checkBannerDismissed, 250);
                    return;
                }
            }

            // Handle VSol ONU captcha solving
            if (deviceType === 'VSOL_CUSTOMER') {
                // Solve the captcha first
                const captcha = solveVSolCaptcha();
                if (!captcha) {
                    debugLog('❌ Could not solve VSol ONU captcha, retrying...');
                    setTimeout(doLoginAttempt, 1000);
                    return;
                }

                // Fill the fields
                forceField(userField, username);
                forceField(passField, password);

                // Fill the captcha field (D401 uses Frm_IdentCode, XPON uses validateCode)
                const captchaField = document.getElementById('Frm_IdentCode') || document.getElementById('validateCode');
                if (captchaField) {
                    forceField(captchaField, captcha);
                } else {
                    debugLog('❌ Captcha field not found');
                    setTimeout(doLoginAttempt, 1000);
                    return;
                }
            } else if (deviceType === 'VSOL_WIFI_ROUTER') {
                // Handle VSol Wifi Router canvas captcha solving
                const captcha = solveVSolWifiRouterCaptcha();
                if (!captcha) {
                    debugLog('❌ Could not solve VSol Wifi Router canvas captcha, retrying...');

                    // Clear the captcha cache to force a refresh
                    window.__vsolWifiCaptcha = null;
                    window.__vsolWifiCaptchaTexts = [];

                    // Try to trigger a captcha refresh by clicking the canvas or looking for a refresh button
                    const canvas = document.getElementById('s-canvas');
                    if (canvas) {
                        canvas.click(); // Some implementations refresh on click
                    }

                    setTimeout(doLoginAttempt, 1500);
                    return;
                }

                // Fill the fields (password-only, no username field)
                forceField(passField, password);

                // Fill the captcha field
                const captchaField = document.querySelector('input[placeholder*="captcha"]') ||
                    document.querySelector('input[placeholder*="Captcha"]');
                if (captchaField) {
                    forceField(captchaField, captcha);
                    debugLog(`✅ VSol Wifi Router captcha filled: ${captcha}`);
                } else {
                    debugLog('❌ Captcha field not found');
                    setTimeout(doLoginAttempt, 1000);
                    return;
                }
            } else if (deviceType === 'SophosXG') {
                // Handle Sophos XG Firewall captcha (if present)
                const captchaContainer = document.querySelector('.captcha-container');
                const captchaField = document.getElementById('captcha');

                if (captchaContainer || captchaField) {
                    // Captcha is present - fill credentials but pause for user to complete captcha
                    debugLog('🔒 Sophos XG captcha detected - filling credentials and waiting for user');

                    // Fill username and password fields
                    forceField(userField, username);
                    forceField(passField, password);

                    // Show notification explaining how to disable captcha
                    GM_notification({
                        title: '🔒 Sophos XG Captcha Required',
                        text: 'Credentials filled. Please complete the CAPTCHA to login.\n\nTo disable captcha (at your own risk), run this command in Sophos XG CLI:\nsystem captcha-authentication-global disable for webadminconsole',
                        timeout: 15000
                    });

                    // Set up monitoring for login outcome
                    debugLog('⏸️ Monitoring for login outcome (success/failure)...');

                    // Monitor for login success or failure
                    const monitorCaptchaLoginAttempt = () => {
                        // Check if login succeeded (form disappeared)
                        if (!document.getElementById('username') && !document.getElementById('password')) {
                            debugLog('✅ Sophos XG login successful!');
                            stopScript(true);
                            return;
                        }

                        // Check if login failed (error message appeared)
                        const errorMsg = document.getElementById('message');
                        const isErrorVisible = errorMsg && errorMsg.textContent.includes('Login failed') &&
                            (errorMsg.style.display !== 'none' && errorMsg.offsetHeight > 0);

                        if (isErrorVisible) {
                            debugLog('❌ Sophos XG login failed - waiting 3s before trying next password');

                            // Wait 3 seconds to give user chance to see error and manually retry if they want
                            setTimeout(() => {
                                // Check if we're still on login page (user didn't manually retry)
                                if (document.getElementById('username') && document.getElementById('password')) {
                                    debugLog('🔄 Resuming with next password...');
                                    attemptIndex++;
                                    saveAttemptIndex();

                                    // Resume script and try next password
                                    scriptPaused = false;
                                    setTimeout(doLoginAttempt, 1000);
                                } else {
                                    debugLog('✅ User manually retried or login succeeded');
                                }
                            }, 3000);
                            return;
                        }

                        // Neither success nor failure yet - keep monitoring
                        setTimeout(monitorCaptchaLoginAttempt, 500);
                    };

                    // Start monitoring after a brief delay (give user time to submit)
                    setTimeout(monitorCaptchaLoginAttempt, 2000);

                    // Pause automatic attempts while user completes captcha
                    scriptPaused = true;
                    return;
                }

                // No captcha - proceed with automatic login
                debugLog('✅ No captcha detected on Sophos XG - proceeding with automatic login');
                forceField(userField, username);
                forceField(passField, password);
            } else {
                // DEBUG: Confirm we reached field filling section
                debugLog(`🔧 Reached field filling section for ${deviceType}`);
                debugLog(`🔧 userField: ${!!userField}, passField: ${!!passField}, submitBtn: ${!!submitBtn}`);

                // CRITICAL FIX: DrayTek demo pages rebuild form, so re-query fields before filling
                if (deviceType === 'DrayTekVigorOS') {
                    debugLog('🔄 DrayTek: Re-querying form fields to ensure fresh references...');
                    userField = document.querySelector('input[name="username"]') || document.getElementById('username') || document.getElementById('loginusr') || document.getElementById('user');
                    passField = document.querySelector('input[name="userpwd"]') || document.getElementById('userpwd') || document.getElementById('loginpwd') || document.getElementById('pwd');
                    submitBtn = document.querySelector('button.login-btn') || document.getElementById('loginBtn');

                    if (!userField || !passField || !submitBtn) {
                        debugLog('❌ DrayTek: Form fields missing after re-query! Retrying...');
                        setTimeout(doLoginAttempt, 500);
                        return;
                    }
                    debugLog('✅ DrayTek: Fresh field references obtained');
                }

                // Only fill username field if it exists (not null for Mimosa)
                if (userField) {
                    debugLog(`🔧 Filling userField with: ${username}`);
                    forceField(userField, username);
                }
                if (passField) {
                    debugLog(`🔧 Filling passField`);
                    forceField(passField, password);
                }
            }

            // Special handling for DrayTek VigorOS - ensure form recognizes input with multiple methods
            if (deviceType === 'DrayTekVigorOS') {
                debugLog('🔧 DrayTek: Applying enhanced event triggering...');

                const triggerAllEvents = (field) => {
                    if (!field) return;

                    // Focus the field first
                    field.focus();

                    // Trigger comprehensive event set
                    const events = [
                        new Event('input', { bubbles: true, cancelable: true }),
                        new Event('change', { bubbles: true, cancelable: true }),
                        new KeyboardEvent('keyup', { bubbles: true, cancelable: true, key: 'Enter' }),
                        new KeyboardEvent('keypress', { bubbles: true, cancelable: true }),
                        new KeyboardEvent('keydown', { bubbles: true, cancelable: true }),
                        new Event('blur', { bubbles: true, cancelable: true })
                    ];

                    events.forEach(event => field.dispatchEvent(event));
                };

                // Apply to both fields with small delay between
                if (userField) {
                    triggerAllEvents(userField);
                }

                setTimeout(() => {
                    if (passField) {
                        triggerAllEvents(passField);
                    }
                    debugLog('✅ DrayTek: Enhanced events triggered on both fields');
                }, 100);
            }

            // Special handling for Synology DSM - Vue.js form with disabled button state
            if (deviceType === 'SynologyDSM') {
                debugLog('🔧 Synology DSM: Applying Vue.js-specific event triggering...');
                debugLog(`🔧 Fields present - userField: ${!!userField}, passField: ${!!passField}`);

                const triggerVueEvents = (field) => {
                    if (!field) return;

                    // Focus field first (important for Vue)
                    field.focus();

                    // Set value using native setter (for Vue reactivity)
                    try {
                        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                        nativeInputValueSetter.call(field, field.value);
                    } catch (e) {
                        debugLog('⚠️ Native setter failed:', e);
                    }

                    // Trigger Vue-compatible events
                    const events = [
                        new Event('input', { bubbles: true, cancelable: true, composed: true }),
                        new Event('change', { bubbles: true, cancelable: true }),
                        new KeyboardEvent('keyup', { bubbles: true, cancelable: true }),
                        new KeyboardEvent('keydown', { bubbles: true, cancelable: true }),
                        new Event('blur', { bubbles: true, cancelable: true })
                    ];

                    events.forEach(event => {
                        field.dispatchEvent(event);
                    });

                    // Re-focus to ensure Vue sees the change
                    field.focus();
                };

                // Apply events to the active field (username or password depending on step)
                if (userField) {
                    debugLog('🔧 Synology DSM: Triggering events on username field');
                    triggerVueEvents(userField);
                }
                if (passField) {
                    debugLog('🔧 Synology DSM: Triggering events on password field');
                    triggerVueEvents(passField);
                }

                // Wait for Vue to react and enable the button
                setTimeout(() => {
                    // Remove 'disable' class from button if present
                    if (submitBtn && submitBtn.classList.contains('disable')) {
                        debugLog('🔧 Synology DSM: Removing disable class from button');
                        submitBtn.classList.remove('disable');
                    }
                    debugLog('✅ Synology DSM: Vue event triggering complete');
                }, 200);
            }

            // Special handling for Extreme Networks EXOS - AngularJS ng-model requires scope update
            // forceField sets the DOM value and triggers input events, but Angular reads from its
            // internal scope, so we must update $scope.userName and $scope.password directly
            if (deviceType === 'ExtremeEXOS') {
                try {
                    const scope = angular.element(userField).scope();
                    scope.userName = username;
                    scope.password = password;
                    scope.$apply();
                    debugLog('✅ Angular scope updated for Extreme Networks EXOS login');
                } catch (e) {
                    debugLog('⚠️ Angular scope update failed, relying on input events:', e);
                }
            }

            // Special handling for VMware ESXi - AngularJS ng-model requires scope update
            // VMware ESXi uses ng-model="credentials.username" and ng-model="credentials.password"
            if (deviceType === 'VMwareESXi') {
                try {
                    const scope = angular.element(userField).scope();
                    if (!scope.credentials) {
                        scope.credentials = {};
                    }
                    scope.credentials.username = username;
                    scope.credentials.password = password;
                    scope.$apply();
                    debugLog('✅ Angular scope updated for VMware ESXi login');
                } catch (e) {
                    debugLog('⚠️ Angular scope update failed, relying on input events:', e);
                }
            }

            // Special handling for Synology DSM - delay submission for Vue.js to process
            if (deviceType === 'SynologyDSM') {
                debugLog('⏳ Synology DSM: Waiting for Vue.js to enable button...');
                setTimeout(() => {
                    continueWithSubmission();
                }, 800); // Give Vue 800ms to process events and enable button

                // Define the function to continue with submission
                async function continueWithSubmission() {
                    // Track which step we're on BEFORE submitting
                    const wasOnPasswordStep = !!passField;
                    const wasOnUsernameStep = !!userField;

                    setTimeout(() => {
                        debugLog('📤 SUBMITTING (Synology DSM)...');
                        debugLog('🔍 Before submit - wasOnPasswordStep: ' + wasOnPasswordStep + ', wasOnUsernameStep: ' + wasOnUsernameStep);

                        // Remove disable class if still present
                        if (submitBtn && submitBtn.classList.contains('disable')) {
                            submitBtn.classList.remove('disable');
                        }

                        // Click the arrow button
                        submitBtn.click();

                        // Also try dispatchEvent for Vue
                        const clickEvent = new MouseEvent('click', {
                            bubbles: true,
                            cancelable: true,
                            detail: 1
                        });
                        submitBtn.dispatchEvent(clickEvent);

                        // Wait 3500ms for error message to appear (Synology error messages are slow)
                        setTimeout(async () => {
                            if (!scriptActive || loginSuccess) return;

                            // Check for error message (login failed)
                            const dsmErrorMsg = document.querySelector('.login-msg-box.error') ||
                                Array.from(document.querySelectorAll('.login-msg-box')).find(el => el && el.textContent && el.textContent.includes('invalid'));

                            // Check current step
                            const nowOnPasswordStep = !!document.querySelector('input[syno-id="password"]');
                            const nowOnUsernameStep = !!document.querySelector('input[syno-id="username"]');

                            debugLog('🔍 After submit - nowOnPasswordStep: ' + nowOnPasswordStep + ', nowOnUsernameStep: ' + nowOnUsernameStep + ', hasError: ' + !!dsmErrorMsg);

                            // If we submitted password and we're STILL on password step
                            if (wasOnPasswordStep && nowOnPasswordStep) {
                                // Check for error message OR assume failure if still on password step after 3.5 seconds
                                const loginFailed = dsmErrorMsg && dsmErrorMsg.textContent.includes('invalid');

                                if (loginFailed) {
                                    debugLog('❌ Synology DSM: Login failed - error message detected');
                                } else {
                                    debugLog('❌ Synology DSM: Still on password step after 3.5s - assuming login failed');
                                }

                                // creds is already in scope from parent doLoginAttempt function
                                const totalAttempts = (creds.passwords ? creds.passwords.length : 0) + (creds.pairs ? creds.pairs.length : 0);

                                // Get current username
                                let currentUsername;
                                if (attemptIndex < (creds.passwords ? creds.passwords.length : 0)) {
                                    currentUsername = creds.username;
                                } else {
                                    const pairIndex = attemptIndex - (creds.passwords ? creds.passwords.length : 0);
                                    currentUsername = creds.pairs[pairIndex].username;
                                }

                                debugLog('📊 Current: attemptIndex=' + attemptIndex + ', currentUsername=' + currentUsername + ', totalAttempts=' + totalAttempts);

                                // Increment attempt index
                                attemptIndex++;
                                await saveAttemptIndex();

                                // Check if we have more credentials to try
                                if (attemptIndex >= totalAttempts) {
                                    debugLog('❌ Synology DSM: All credentials exhausted');
                                    stopScript(false);
                                    return;
                                }

                                // Get next username
                                let nextUsername;
                                if (attemptIndex < (creds.passwords ? creds.passwords.length : 0)) {
                                    nextUsername = creds.username;
                                } else {
                                    const pairIndex = attemptIndex - (creds.passwords ? creds.passwords.length : 0);
                                    nextUsername = creds.pairs[pairIndex].username;
                                }

                                debugLog('📊 Next: attemptIndex=' + attemptIndex + ', nextUsername=' + nextUsername);

                                // Check if we need to go back to username step
                                if (currentUsername !== nextUsername) {
                                    debugLog('🔙 Synology DSM: Next credential has different username (' + currentUsername + ' → ' + nextUsername + '), clicking back button...');
                                    const dsmBackButton = document.querySelector('div.back-btn') || document.querySelector('div[role="button"].back-btn-wrapper');
                                    if (dsmBackButton) {
                                        dsmBackButton.click();
                                        delete window._dsmOnPasswordStep;
                                        setTimeout(doLoginAttempt, 800);
                                        return;
                                    } else {
                                        debugLog('⚠️ Synology DSM: Back button not found, retrying...');
                                        setTimeout(doLoginAttempt, 800);
                                        return;
                                    }
                                } else {
                                    debugLog('➡️ Synology DSM: Trying next password (same username: ' + nextUsername + ')...');
                                    setTimeout(doLoginAttempt, 500);
                                    return;
                                }
                            }

                            // If we submitted username and now on password step - success!
                            if (wasOnUsernameStep && nowOnPasswordStep) {
                                debugLog('✅ Progressed from username to password step');
                                setTimeout(doLoginAttempt, 500);
                                return;
                            }

                            // If still on username step
                            if (nowOnUsernameStep) {
                                debugLog('⚠️ Still on username step - button might not have been clicked');
                                setTimeout(doLoginAttempt, 800);
                                return;
                            }

                            // Neither username nor password fields found - check for success
                            if (!nowOnUsernameStep && !nowOnPasswordStep) {
                                const isLoggedIn = await isLoginSuccessful();
                                if (isLoggedIn) {
                                    debugLog('✅ LOGIN SUCCESS!');
                                    loginSuccess = true;
                                    await saveAttemptIndex(true); // Mark as successful (leave in storage for next login to detect)
                                    stopScript(true);
                                } else {
                                    debugLog('⚠️ Synology DSM: Unknown state, retrying...');
                                    setTimeout(doLoginAttempt, 800);
                                }
                            }
                        }, 3500); // Increased to 3500ms to give error message plenty of time to appear
                    }, 200);
                }
                return; // Exit early for Synology - we handle submission specially
            }

            // Special handling for Linksys Velop (Now and SmartWiFi models)
            // LRT routers use standard forms and don't need this special handling
            const isVelopModel = deviceType === 'LinksysVelop' && passField && submitBtn &&
                (document.getElementById('passwordInput') || // Linksys Now
                    document.getElementById('submit-login') || // SmartWiFi
                    document.getElementById('adminPass')); // SmartWiFi fields

            if (isVelopModel) {
                const isLinksysNow = !userField; // Password-only = Linksys Now or SmartWiFi local
                const isSmartWiFiCloud = userField !== null; // Email + Password = SmartWiFi cloud

                if (isLinksysNow) {
                    debugLog('🔍 Linksys Velop (password-only): Filling password and triggering events');

                    // Fill the password field with events to enable the button
                    forceField(passField, password);

                    // Additional events to ensure button gets enabled
                    passField.focus();
                    passField.dispatchEvent(new Event('input', { bubbles: true }));
                    passField.dispatchEvent(new Event('change', { bubbles: true }));
                    passField.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
                    passField.blur();
                } else if (isSmartWiFiCloud) {
                    debugLog('🔍 SmartWiFi cloud: Filling email and password fields');

                    // Fill both email and password fields
                    forceField(userField, username);
                    forceField(passField, password);

                    // Trigger events on both fields
                    [userField, passField].forEach(field => {
                        field.focus();
                        field.dispatchEvent(new Event('input', { bubbles: true }));
                        field.dispatchEvent(new Event('change', { bubbles: true }));
                        field.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
                        field.blur();
                    });
                }

                // Wait a moment for the button to become enabled, then submit
                setTimeout(async () => {
                    // Increment attempt index before submission
                    attemptIndex++;
                    await saveAttemptIndex();

                    // Wait for button to be enabled
                    await waitForButtonEnabled(submitBtn);

                    debugLog('📤 SUBMITTING Linksys Velop...');
                    submitBtn.click();

                    // Monitor for success
                    setTimeout(async () => {
                        if (!scriptActive || loginSuccess) return;

                        // Check for success
                        const loginSuccessDetected = await isLoginSuccessful(deviceType);

                        if (loginSuccessDetected) {
                            debugLog('✅ LOGIN SUCCESS!');
                            loginSuccess = true;
                            await saveAttemptIndex(true); // Mark as successful (leave in storage for next login to detect)
                            stopScript(true);
                            return;
                        }

                        // Before retrying, check if we've exhausted all password attempts
                        const credentialDeviceType = 'LinksysVelop';
                        const creds = await SecureStorage.get(credentialDeviceType);
                        const totalAttempts = (creds.passwords ? creds.passwords.length : 0) + (creds.pairs ? creds.pairs.length : 0);

                        if (attemptIndex >= totalAttempts) {
                            debugLog('⚠️ All password attempts exhausted');
                            return;
                        }

                        // Retry with next password
                        const nextDelay = 2000;
                        debugLog(`⏳ Wait ${nextDelay / 1000}s for next attempt (${attemptIndex}/${totalAttempts})...`);
                        setTimeout(doLoginAttempt, nextDelay);
                    }, 2000);
                }, 500);

                return; // Exit early for Linksys Velop models - we handle submission specially
            }
            // Note: LRT routers use standard form submission (fall through to regular logic below)

            // Special handling for NextEPC / Open5gs - React/Next.js requires proper event triggering
            if (deviceType === 'NextEPC') {
                // Next.js/React forms need input events to update state
                const triggerReactEvents = (field) => {
                    if (!field) return;
                    field.focus();

                    // Set value using native setter for React
                    try {
                        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                        nativeInputValueSetter.call(field, field.value);
                    } catch (e) {
                        debugLog('⚠️ Native setter failed:', e);
                    }

                    // Trigger React-compatible events
                    const events = [
                        new Event('input', { bubbles: true, cancelable: true }),
                        new Event('change', { bubbles: true, cancelable: true }),
                        new KeyboardEvent('keyup', { bubbles: true, cancelable: true }),
                        new Event('blur', { bubbles: true, cancelable: true })
                    ];
                    events.forEach(event => field.dispatchEvent(event));
                };

                if (userField) {
                    triggerReactEvents(userField);
                }
                if (passField) {
                    triggerReactEvents(passField);
                }

                debugLog('✅ NextEPC / Open5gs: React events triggered');
            }

            // Special handling for ArubaOS CX switches to ensure React form state updates properly
            if (deviceType === 'ArubaCX') {
                // For React forms like ArubaOS CX, we need to ensure the submit button gets enabled
                // The login button is disabled until both fields have values
                if (userField && passField && submitBtn) {
                    // First, ensure the fields are focused to trigger React's focus handlers
                    if (userField) {
                        userField.focus();
                    }

                    // Trigger multiple events to ensure React recognizes the field changes
                    const triggerReactEvents = (field) => {
                        // Trigger input event (React listens to this)
                        const inputEvent = new Event('input', { bubbles: true, cancelable: true });
                        field.dispatchEvent(inputEvent);

                        // Trigger change event
                        const changeEvent = new Event('change', { bubbles: true, cancelable: true });
                        field.dispatchEvent(changeEvent);

                        // Trigger keyup event (some React forms check this)
                        const keyUpEvent = new KeyboardEvent('keyup', { bubbles: true, cancelable: true });
                        field.dispatchEvent(keyUpEvent);

                        // Blur event to finalize
                        const blurEvent = new Event('blur', { bubbles: true, cancelable: true });
                        field.dispatchEvent(blurEvent);
                    };

                    if (userField) {
                        triggerReactEvents(userField);
                    }

                    // Small delay between fields
                    setTimeout(() => {
                        if (passField) {
                            passField.focus();
                            triggerReactEvents(passField);
                        }
                    }, 100);

                    // Wait a bit for the React state to update and the submit button to become enabled
                    setTimeout(() => {
                        // Proceed with the actual submission
                        continueWithSubmission();
                    }, 1000);

                    // Define the function to continue with submission
                    async function continueWithSubmission() {
                        // Increment and save NEXT attempt index before submitting
                        // This ensures if the page reloads, we try the next password
                        attemptIndex++;
                        saveAttemptIndex(); // Note: not awaiting to avoid blocking

                        // Wait for button to be enabled (handles login delays)
                        await waitForButtonEnabled(submitBtn);

                        setTimeout(() => {
                            debugLog('📤 SUBMITTING...');

                            // DrayTek: Re-query submit button to ensure fresh reference
                            if (deviceType === 'DrayTekVigorOS') {
                                const freshSubmitBtn = document.querySelector('button.login-btn') || document.getElementById('loginBtn');
                                if (freshSubmitBtn && freshSubmitBtn !== submitBtn) {
                                    debugLog('🔄 DrayTek: Detected stale submit button, using fresh reference');
                                    submitBtn = freshSubmitBtn;
                                }
                            }

                            // If button is disabled, temporarily enable it to allow the click
                            const wasDisabled = submitBtn.disabled;
                            if (wasDisabled) {
                                submitBtn.removeAttribute('disabled');
                                submitBtn.disabled = false;
                            }

                            // Try multiple click methods to ensure it works
                            // Method 1: Direct click
                            submitBtn.click();

                            // Method 2: MouseDown + MouseUp + Click (mimics real user interaction)
                            const mouseDownEvent = new MouseEvent('mousedown', {
                                bubbles: true,
                                cancelable: true,
                                detail: 1
                            });
                            const mouseUpEvent = new MouseEvent('mouseup', {
                                bubbles: true,
                                cancelable: true,
                                detail: 1
                            });
                            const clickEvent = new MouseEvent('click', {
                                bubbles: true,
                                cancelable: true,
                                detail: 1
                            });

                            submitBtn.dispatchEvent(mouseDownEvent);
                            submitBtn.dispatchEvent(mouseUpEvent);
                            submitBtn.dispatchEvent(clickEvent);

                            // DrayTek: Additional click methods specific to their button structure
                            if (deviceType === 'DrayTekVigorOS') {
                                debugLog('🔧 DrayTek: Applying enhanced click methods...');

                                // Try clicking with different event phases
                                const captureClickEvent = new MouseEvent('click', {
                                    bubbles: true,
                                    cancelable: true,
                                    detail: 1,
                                    view: window
                                });
                                submitBtn.dispatchEvent(captureClickEvent);

                                // Try triggering the button's onclick handler directly if it exists
                                if (submitBtn.onclick) {
                                    try {
                                        submitBtn.onclick.call(submitBtn);
                                        debugLog('✅ DrayTek: Triggered onclick handler directly');
                                    } catch (e) {
                                        debugLog('⚠️ DrayTek: onclick handler failed:', e);
                                    }
                                }

                                // Try form submission if button is inside a form
                                const parentForm = submitBtn.closest('form');
                                if (parentForm) {
                                    debugLog('🔧 DrayTek: Attempting form.submit() fallback');
                                    try {
                                        parentForm.submit();
                                    } catch (e) {
                                        debugLog('⚠️ DrayTek: form.submit() failed:', e);
                                    }
                                }
                            }

                            // Method 3: Try clicking nested elements (React button structure)
                            const buttonDiv = submitBtn.querySelector('div');
                            if (buttonDiv) {
                                buttonDiv.click();
                                buttonDiv.dispatchEvent(clickEvent);
                            }

                            const spanInsideButton = submitBtn.querySelector('span');
                            if (spanInsideButton) {
                                spanInsideButton.click();
                                spanInsideButton.dispatchEvent(clickEvent);
                            }

                            setTimeout(async () => {
                                if (!scriptActive || loginSuccess) return;

                                // Check if we're no longer on a login page (successful login)
                                const isLoggedIn = isLoginSuccessful();

                                if (!await detectLoginType() || isLoggedIn) {
                                    debugLog('✅ LOGIN SUCCESS!');
                                    loginSuccess = true;

                                    // Mark session as successful (leave in storage for next login to detect)
                                    await saveAttemptIndex(true);

                                    // Schedule theme toggle for Wave and UBNT gen3 devices (with slow-page retry)
                                    scheduleThemeToggle(deviceType);

                                    stopScript(true);
                                    return;
                                }

                                // For VSol ONUs, check for the captcha error popup and handle it automatically
                                if (deviceType === 'VSOL_CUSTOMER') {
                                    // Check if there's an alert dialog or error message visible
                                    // Since this is likely a JavaScript alert, we need to handle it differently
                                    // The page might be stuck on the alert, so we'll try to continue anyway

                                    // Look for common elements that indicate we're still on the login page
                                    const stillOnLoginPage = document.getElementById('username') &&
                                        document.getElementById('password') &&
                                        document.getElementById('validateCode');

                                    if (stillOnLoginPage) {
                                        // If we're still on the login page, it means the login failed
                                        // The popup might be blocking, so we'll try to continue with next attempt
                                        const nextDelay = 2000; // Shorter delay for VSol ONUs
                                        debugLog(`⏳ Captcha failed, wait ${nextDelay / 1000}s for next attempt...`);

                                        // For VSol ONUs, we need to refresh the captcha after a failed attempt
                                        const refreshBtn = document.getElementById('btnRefresh');
                                        if (refreshBtn) {
                                            setTimeout(() => {
                                                refreshBtn.click();

                                                // Wait a bit for the captcha to refresh before trying again
                                                setTimeout(() => {
                                                    setTimeout(doLoginAttempt, 1500);
                                                }, 1500);
                                            }, 500);
                                        } else {
                                            setTimeout(doLoginAttempt, nextDelay);
                                        }
                                        return;
                                    }
                                }

                                // attemptIndex was already incremented before submission, so just retry
                                const nextDelay = deviceType === 'BaiCells' ? 5000 : 3000; // Increased delay for Wave API calls
                                debugLog(`⏳ Wait ${nextDelay / 1000}s for next attempt...`);
                                setTimeout(doLoginAttempt, nextDelay);
                            }, 2000); // Optimized delay for API call completion
                        }, 300);
                    }

                    return; // Return early to prevent the default submission flow
                }
            }

            // Special handling for Junos OS J-Web to work with native authentication
            if (deviceType === 'JunosJWeb') {
                debugLog(`🔧 JunosJWeb special handling - userField: ${!!userField}, passField: ${!!passField}, submitBtn: ${!!submitBtn}`);

                // Junos J-Web has two forms: Slipstream (modern) and Native (fallback)
                // The Slipstream form often fails with "submitCredentials is not a function"
                // So we prefer to use the native form which has a working Formauthenticate() function

                // Try to find the native form fields first
                const nativeUserField = document.getElementById('nativelogin_username');
                const nativePassField = document.getElementById('nativelogin_password');

                if (nativeUserField && nativePassField) {
                    debugLog(`🔧 Using native J-Web login form (more reliable than Slipstream)`);

                    // Set the values in the native form fields
                    nativeUserField.value = username;
                    nativePassField.value = password;

                    debugLog(`🔧 Set native form values - username: "${username}", password: ***`);

                    // Get credentials to calculate total attempts (needed for last-password detection)
                    const credentialDeviceType = deviceType === 'VSOL_WIFI_ROUTER' ? 'VSOL_CUSTOMER' : deviceType;
                    const creds = await SecureStorage.get(credentialDeviceType);
                    const totalAttempts = (creds.passwords ? creds.passwords.length : 0) + (creds.pairs ? creds.pairs.length : 0);

                    // Increment and save NEXT attempt index before submitting
                    attemptIndex++;
                    saveAttemptIndex(); // Note: not awaiting to avoid blocking

                    // Call the native authentication function directly
                    setTimeout(() => {
                        debugLog('📤 SUBMITTING Junos J-Web via native Formauthenticate() function...');

                        try {
                            // Check if Formauthenticate function exists and call it
                            if (typeof window.Formauthenticate === 'function') {
                                window.Formauthenticate();
                                debugLog('✅ Called Formauthenticate() successfully');
                            } else {
                                debugLog('⚠️ Formauthenticate not found, clicking native button instead');
                                const nativeButton = document.querySelector('.nativelogin_login_credentials');
                                if (nativeButton) {
                                    nativeButton.click();
                                }
                            }

                            // Monitor for successful authentication
                            // The native auth sets window.nativeauth = true on success
                            let checkCount = 0;
                            const maxChecks = 6;
                            const checkInterval = 2000;

                            const checkLoginSuccess = async () => {
                                if (!scriptActive || loginSuccess) return;

                                checkCount++;
                                debugLog(`🔍 Checking login status (attempt ${checkCount}/${maxChecks})...`);

                                // Check if native auth succeeded
                                if (window.nativeauth === true) {
                                    debugLog('✅ LOGIN SUCCESS! (nativeauth = true)');
                                    loginSuccess = true;

                                    await saveAttemptIndex(true); // Mark as successful (leave in storage for next login to detect)

                                    GM_notification({
                                        title: 'AutoLogin Success',
                                        text: `Logged in as ${username}`,
                                        timeout: 3000
                                    });

                                    stopScript(true);
                                    return;
                                }

                                // Also check if login form disappeared
                                const formStillExists = document.getElementById('nativelogin_username') ||
                                    document.getElementById('login_username');

                                if (!formStillExists) {
                                    debugLog('✅ LOGIN SUCCESS! (login form no longer present)');
                                    loginSuccess = true;

                                    await saveAttemptIndex(true); // Mark as successful (leave in storage for next login to detect)

                                    GM_notification({
                                        title: 'AutoLogin Success',
                                        text: `Logged in as ${username}`,
                                        timeout: 3000
                                    });

                                    stopScript(true);
                                    return;
                                }

                                // If we've checked enough times, determine if we should try next password
                                if (checkCount >= maxChecks) {
                                    // Check if we have more passwords to try (totalAttempts was calculated above)
                                    if (attemptIndex < totalAttempts) {
                                        debugLog('❌ Login detection timed out, trying next password...');
                                        const nextDelay = 3000;
                                        debugLog(`⏳ Wait ${nextDelay / 1000}s for next attempt...`);
                                        setTimeout(doLoginAttempt, nextDelay);
                                    } else {
                                        // This was our last password - don't trigger "all passwords failed"
                                        // Just stop quietly in case login actually succeeded but we couldn't detect it
                                        debugLog('⚠️ Login detection timed out on last password - login may have succeeded');
                                        debugLog('💡 If you see the dashboard loading, login was successful!');
                                        loginSuccess = true; // Assume success to prevent "all passwords failed"
                                        stopScript(true);
                                    }
                                    return;
                                }

                                // Check again after interval
                                setTimeout(checkLoginSuccess, checkInterval);
                            };

                            // Start checking after initial delay
                            setTimeout(checkLoginSuccess, checkInterval);

                        } catch (error) {
                            debugLog('❌ Error calling authentication:', error);
                            setTimeout(doLoginAttempt, 3000);
                        }
                    }, 500);

                    return; // Return early to prevent the default submission flow
                }

                // If native form not found, log and continue with normal flow
                debugLog('⚠️ Native J-Web form not found, will try default approach');
            }

            // Special handling for Fortinet FortiGate to work with try_login() function
            if (deviceType === 'FortiGate') {
                debugLog(`🔧 FortiGate special handling - userField: ${!!userField}, passField: ${!!passField}, submitBtn: ${!!submitBtn}`);

                if (userField && passField && submitBtn) {
                    debugLog(`🔧 Setting field values - username: "${username}", password: ***`);

                    // Use forceField to properly set values with all necessary events
                    forceField(userField, username);
                    forceField(passField, password);

                    // Wait a moment for any framework reactions to the field changes
                    setTimeout(async () => {
                        // Increment and save NEXT attempt index before submitting
                        attemptIndex++;
                        saveAttemptIndex(); // Note: not awaiting to avoid blocking

                        // Wait for button to be enabled (handles login delays)
                        await waitForButtonEnabled(submitBtn);

                        setTimeout(() => {
                            debugLog('📤 SUBMITTING FortiGate via button click (triggering try_login())...');
                            debugLog(`🔧 Triggering login button click to use page's native authentication`);

                            // Click the submit button to trigger the page's try_login() function
                            try {
                                submitBtn.click();
                                debugLog('✅ Login button clicked successfully');

                                // Wait for the authentication to complete
                                setTimeout(async () => {
                                    if (!scriptActive || loginSuccess) return;

                                    // Check if login was successful by seeing if we're still on login page
                                    if (!await detectLoginType()) {
                                        debugLog('✅ LOGIN SUCCESS!');
                                        loginSuccess = true;

                                        await saveAttemptIndex(true); // Mark as successful (leave in storage for next login to detect)

                                        GM_notification({
                                            title: 'AutoLogin Success',
                                            text: `Logged in as ${username}`,
                                            timeout: 3000
                                        });

                                        stopScript(true);
                                        return;
                                    }

                                    // If still on login page, try next password
                                    const nextDelay = 3000;
                                    debugLog(`⏳ Wait ${nextDelay / 1000}s for next attempt...`);
                                    setTimeout(doLoginAttempt, nextDelay);
                                }, 2000); // Wait for auth to complete
                            } catch (error) {
                                debugLog('❌ Error clicking login button:', error);
                                // On error, wait and retry with next password
                                setTimeout(doLoginAttempt, 3000);
                            }
                        }, 300);
                    }, 500);

                    return; // Return early to prevent the default submission flow
                }
            }

            // Increment and save NEXT attempt index before submitting
            // This ensures if the page reloads, we try the next password
            attemptIndex++;
            await saveAttemptIndex();

            // Wait for button to be enabled (handles login delays)
            await waitForButtonEnabled(submitBtn);

            setTimeout(() => {
                debugLog('📤 SUBMITTING...');

                // Cisco Business Switches with kubrick button system (SG200, CBS350, etc.)
                // The submit button is an <a> tag inside a table, and the onclick is on the table
                if (deviceType === 'Cisco' && submitBtn && submitBtn.tagName === 'A') {
                    debugLog('🔧 Cisco: Detected kubrick button (anchor inside table)');

                    // Try method 1: Call formSubmit() function directly if it exists
                    if (typeof window.formSubmit === 'function') {
                        debugLog('🔧 Cisco: Calling formSubmit() function directly');
                        try {
                            window.formSubmit();
                            debugLog('✅ Cisco: formSubmit() called successfully');
                        } catch (e) {
                            debugLog('⚠️ Cisco: formSubmit() failed:', e);
                        }
                    } else {
                        // Try method 2: Click the parent table (where the onclick handler is)
                        debugLog('🔧 Cisco: Clicking parent table element');
                        let parentTable = submitBtn.parentElement;
                        while (parentTable && parentTable.tagName !== 'TABLE') {
                            parentTable = parentTable.parentElement;
                        }
                        if (parentTable) {
                            debugLog('🔧 Cisco: Found parent table, clicking it');
                            parentTable.click();

                            // Also dispatch click event
                            const clickEvent = new MouseEvent('click', {
                                bubbles: true,
                                cancelable: true,
                                detail: 1
                            });
                            parentTable.dispatchEvent(clickEvent);
                        } else {
                            debugLog('⚠️ Cisco: No parent table found, trying direct anchor click');
                            submitBtn.click();
                        }
                    }
                }
                // TP-Link Omada requires multiple click methods due to single-spa framework
                else if (deviceType === 'TPLinkOmada') {
                    // Method 1: Direct click
                    submitBtn.click();

                    // Method 2: MouseDown + MouseUp + Click (mimics real user interaction)
                    const mouseDownEvent = new MouseEvent('mousedown', {
                        bubbles: true,
                        cancelable: true,
                        detail: 1
                    });
                    const mouseUpEvent = new MouseEvent('mouseup', {
                        bubbles: true,
                        cancelable: true,
                        detail: 1
                    });
                    const clickEvent = new MouseEvent('click', {
                        bubbles: true,
                        cancelable: true,
                        detail: 1
                    });

                    submitBtn.dispatchEvent(mouseDownEvent);
                    submitBtn.dispatchEvent(mouseUpEvent);
                    submitBtn.dispatchEvent(clickEvent);

                    // Method 3: Try clicking nested elements (React/single-spa button structure)
                    const buttonDiv = submitBtn.querySelector('div');
                    if (buttonDiv) {
                        buttonDiv.click();
                        buttonDiv.dispatchEvent(clickEvent);
                    }

                    const spanInsideButton = submitBtn.querySelector('span');
                    if (spanInsideButton) {
                        spanInsideButton.click();
                        spanInsideButton.dispatchEvent(clickEvent);
                    }

                    debugLog('✅ Dispatched multiple click events for TP-Link Omada');
                } else {
                    // Standard click for other devices
                    submitBtn.click();
                }

                setTimeout(async () => {
                    if (!scriptActive || loginSuccess) return;

                    // Dell iDRAC specific: Check for "Try Again" button after failed login
                    if (deviceType === 'DellIDRAC') {
                        const tryAgainButton = document.getElementById('try_again_button');
                        const loginFailedDiv = document.getElementById('login_failed');

                        if (tryAgainButton && loginFailedDiv && loginFailedDiv.style.display !== 'none') {
                            debugLog('🔄 Dell iDRAC login failed - waiting for "Try Again" button...');

                            // Wait for button to become enabled (blocking time to expire)
                            await waitForButtonEnabled(tryAgainButton, 120000); // Wait up to 2 minutes

                            // Click Try Again button
                            debugLog('🔘 Clicking "Try Again" button...');
                            tryAgainButton.click();

                            // Wait for form to reappear
                            await new Promise(resolve => setTimeout(resolve, 1000));

                            // Continue to next password
                            const nextDelay = 2000;
                            debugLog(`⏳ Wait ${nextDelay / 1000}s for next attempt...`);
                            setTimeout(doLoginAttempt, nextDelay);
                            return;
                        }
                    }

                    // Check if login was successful using device-specific detection
                    const loginSuccessDetected = await isLoginSuccessful(deviceType);

                    if (loginSuccessDetected) {
                        debugLog('✅ LOGIN SUCCESS! (detected by isLoginSuccessful)');
                        loginSuccess = true;

                        // Mark session as successful (leave in storage for next login to detect)
                        await saveAttemptIndex(true);

                        // Schedule theme toggle for Wave and UBNT gen3 devices (with slow-page retry)
                        scheduleThemeToggle(deviceType);

                        stopScript(true);
                        return;
                    }

                    // Fallback: Check if we're no longer on a login page (successful login)
                    // Look for specific elements that indicate we're on the main page after login
                    const hasLoggedInElements = document.querySelector('.appGlobalSideNav') ||  // Wave navigation after login
                        document.querySelector('main') ||               // Main content area after login
                        document.querySelector('.mainContent') ||       // Alternative main content
                        document.querySelector('.dashboard') ||         // Dashboard element after login
                        document.querySelector('.container--8eff7') ||  // Wave dashboard container
                        document.querySelector('.header--c92b6');      // Wave header element

                    const hasLoginFormElements = document.querySelector('input[name="username"]') ||
                        document.querySelector('input[name="password"]') ||
                        document.querySelector('#username') ||
                        document.querySelector('#password') ||
                        document.querySelector('#usernamefld') ||  // OPNsense login fields
                        document.querySelector('#passwordfld') ||  // OPNsense login fields
                        document.querySelector('form[action*="login"]');

                    const isLoggedIn = !hasLoginFormElements && hasLoggedInElements;

                    if (!await detectLoginType() || isLoggedIn) {
                        debugLog('✅ LOGIN SUCCESS! (generic detection)');
                        loginSuccess = true;

                        // Mark session as successful (leave in storage for next login to detect)
                        await saveAttemptIndex(true);

                        // Schedule theme toggle for Wave and UBNT gen3 devices (with slow-page retry)
                        scheduleThemeToggle(deviceType);

                        stopScript(true);
                        return;
                    }

                    // For VSol ONUs, check for the captcha error popup and handle it automatically
                    if (deviceType === 'VSOL_CUSTOMER') {
                        // Check if there's an alert dialog or error message visible
                        // Since this is likely a JavaScript alert, we need to handle it differently
                        // The page might be stuck on the alert, so we'll try to continue anyway

                        // Look for common elements that indicate we're still on the login page
                        const stillOnLoginPage = document.getElementById('username') &&
                            document.getElementById('password') &&
                            document.getElementById('validateCode');

                        if (stillOnLoginPage) {
                            // If we're still on the login page, it means the login failed
                            // The popup might be blocking, so we'll try to continue with next attempt
                            const nextDelay = 2000; // Shorter delay for VSol ONUs
                            debugLog(`⏳ Captcha failed, wait ${nextDelay / 1000}s for next attempt...`);

                            // For VSol ONUs, we need to refresh the captcha after a failed attempt
                            const refreshBtn = document.getElementById('btnRefresh');
                            if (refreshBtn) {
                                setTimeout(() => {
                                    refreshBtn.click();

                                    // Wait a bit for the captcha to refresh before trying again
                                    setTimeout(() => {
                                        setTimeout(doLoginAttempt, 1500);
                                    }, 1500);
                                }, 500);
                            } else {
                                setTimeout(doLoginAttempt, nextDelay);
                            }
                            return;
                        }
                    }

                    // Before retrying, check if we've exhausted all password attempts
                    // Get credentials to check if we have more attempts left
                    const credentialDeviceType = deviceType === 'VSOL_WIFI_ROUTER' ? 'VSOL_CUSTOMER' : deviceType;
                    const creds = await SecureStorage.get(credentialDeviceType);
                    const totalAttempts = (creds.passwords ? creds.passwords.length : 0) + (creds.pairs ? creds.pairs.length : 0);

                    if (attemptIndex >= totalAttempts) {
                        debugLog('⚠️ All password attempts exhausted - stopping retry loop');
                        // Don't call doLoginAttempt() again - let the main function handle exhaustion
                        return;
                    }

                    // attemptIndex was already incremented before submission, so just retry
                    const nextDelay = deviceType === 'BaiCells' ? 5000 : 3000; // Increased delay for Wave API calls
                    debugLog(`⏳ Wait ${nextDelay / 1000}s for next attempt (${attemptIndex}/${totalAttempts})...`);
                    setTimeout(doLoginAttempt, nextDelay);
                }, 2000); // Optimized delay for API call completion
            }, 300);
        }

        function toggleDarkModeIfNeeded() {
            // Check if dark mode toggle exists on Wave devices
            // Try multiple selectors for the dark mode toggle

            // Wave MLO devices: try to find the theme toggle button first
            let darkModeToggle = document.querySelector('button[data-uic-component="ActionMenu.Trigger"][title="Change theme"]');

            // Use the specific SVG structure to identify the theme toggle (works for both MLO and 60GHz)
            // The theme icon has a unique SVG structure: circle with r="7.5" and a half-filled path
            if (!darkModeToggle) {
                const themeIconSvg = document.querySelector('svg[width="20"][height="20"][viewBox="0 0 20 20"] circle[cx="10"][cy="10"][r="7.5"]');
                if (themeIconSvg) {
                    // Check if it also has the half-filled path (to ensure it's the theme icon, not something else)
                    const halfFillPath = themeIconSvg.parentElement.querySelector('path[d*="C6.68629 4 4 6.68629"]');
                    if (halfFillPath) {
                        // For MLO, find the button parent
                        darkModeToggle = themeIconSvg.closest('button');
                        if (!darkModeToggle) {
                            // For 60GHz, find the iconToggle parent
                            darkModeToggle = themeIconSvg.closest('.iconToggle--ea105');
                        }
                        if (!darkModeToggle) {
                            // Fallback to toggleWrap
                            darkModeToggle = themeIconSvg.closest('.toggleWrap__lyhuWO4y');
                        }
                    }
                }
            }

            // Additional fallback selectors
            if (!darkModeToggle) {
                const themeIcon = document.querySelector('svg[viewBox="0 0 20 20"] circle[cx="10"][cy="10"][r="8"]');
                if (themeIcon) {
                    darkModeToggle = themeIcon.closest('button') || themeIcon.closest('.iconToggle--ea105') || themeIcon.closest('.toggleWrap__lyhuWO4y');
                }
            }

            if (darkModeToggle) {
                // Check if we have dark mode preferences stored
                const darkModeSetting = GM_getValue('darkModeSetting', 'system'); // Default to system

                // Get current theme indicator - check for dark class or similar
                const bodyClass = document.body.className || document.body.classList?.toString() || '';
                const htmlClass = document.documentElement.className || document.documentElement.classList?.toString() || '';
                const motifTheme = document.documentElement.getAttribute('motif-theme') ||
                    document.querySelector('[motif-theme]')?.getAttribute('motif-theme') ||
                    '';

                // Check header element for theme classes (Wave devices indicate theme here)
                const headerElement = document.querySelector('header');
                const headerClass = headerElement ? (headerElement.className || headerElement.classList?.toString() || '') : '';

                // More accurate theme detection for Wave devices
                // Check for light/dark classes in the body, html, or header elements
                const bodyHasDarkClass = bodyClass.includes('dark');
                const htmlHasDarkClass = htmlClass.includes('dark');
                const motifThemeIsDark = motifTheme.includes('dark');
                const motifThemeIsLight = motifTheme.includes('light');

                // Wave devices use appHeader-dark__ or appHeader-light__ patterns in header classes
                const headerHasDarkClass = headerClass.includes('appHeader-dark__') || headerClass.includes('header__dark--');
                const headerHasLightClass = headerClass.includes('appHeader-light__') || headerClass.includes('header__light--');

                // For Wave devices, we need to check the actual theme state
                // If motif-theme attribute is explicitly set to 'light', it's definitely light mode
                // If motif-theme attribute is explicitly set to 'dark', it's definitely dark mode
                let isCurrentlyDark = false;

                if (motifThemeIsLight) {
                    isCurrentlyDark = false;  // Explicitly light theme
                } else if (motifThemeIsDark) {
                    isCurrentlyDark = true;   // Explicitly dark theme
                } else if (headerHasLightClass) {
                    // Header explicitly shows light theme (Wave devices)
                    isCurrentlyDark = false;
                } else if (headerHasDarkClass) {
                    // Header explicitly shows dark theme (Wave devices)
                    isCurrentlyDark = true;
                } else {
                    // If no explicit theme is set, determine based on other indicators
                    // Check for dark-related classes in body/html
                    isCurrentlyDark = bodyHasDarkClass || htmlHasDarkClass;

                    // Additional check: if body has 'gen3' class, it's usually dark theme for Wave
                    if (!isCurrentlyDark && (bodyClass.includes('gen3') || htmlClass.includes('gen3'))) {
                        isCurrentlyDark = true;
                    }
                }

                // Determine if we need to toggle based on the setting
                let shouldToggle = false;

                if (darkModeSetting === 'system') {
                    // For 'system' setting, match the OS preference
                    const osPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

                    // Toggle if OS preference doesn't match current theme
                    if (osPrefersDark && !isCurrentlyDark) {
                        shouldToggle = true;
                    } else if (!osPrefersDark && isCurrentlyDark) {
                        shouldToggle = true;
                    }
                } else if (darkModeSetting === 'dark' && !isCurrentlyDark) {
                    shouldToggle = true;
                } else if (darkModeSetting === 'light' && isCurrentlyDark) {
                    shouldToggle = true;
                }

                if (shouldToggle) {
                    const targetMode = darkModeSetting === 'system'
                        ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
                        : darkModeSetting;
                    debugLog(`🌙 Toggling theme to ${targetMode} mode`);

                    // Both MLO and 60GHz Wave devices use dropdown menus with the same structure
                    // MLO: button with data-uic-component="ActionMenu.Trigger"
                    // 60GHz: div with class "toggleWrap__lyhuWO4y" or "iconToggle--ea105"
                    const isDropdownMenu = (darkModeToggle.hasAttribute('data-uic-component') &&
                        darkModeToggle.getAttribute('data-uic-component') === 'ActionMenu.Trigger') ||
                        darkModeToggle.classList.contains('toggleWrap__lyhuWO4y') ||
                        darkModeToggle.classList.contains('iconToggle--ea105') ||
                        darkModeToggle.querySelector('.iconToggle--ea105');

                    if (isDropdownMenu) {
                        // MLO and 60GHz Wave devices: Click to open menu, then click the appropriate menu item

                        // For 60GHz Wave devices, try multiple elements in the hierarchy until one works
                        if (!darkModeToggle.hasAttribute('data-uic-component')) {
                            // 60GHz device - try clicking elements in order until dialog appears

                            const tryClick = (element, name) => {
                                if (!element) return false;
                                if (element.click) element.click();
                                element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
                                return true;
                            };

                            // Try elements from innermost to outermost
                            const svg = darkModeToggle.querySelector('svg') || darkModeToggle.closest('.noOutline')?.querySelector('svg');
                            const toggleWrap = darkModeToggle.closest('.toggleWrap__lyhuWO4y');
                            const noOutline = darkModeToggle.closest('.noOutline');

                            // Try all elements - one of them will open the dialog
                            tryClick(svg, 'SVG element');
                            tryClick(darkModeToggle, '.iconToggle--ea105');
                            tryClick(toggleWrap, '.toggleWrap__lyhuWO4y');
                            tryClick(noOutline, '.noOutline');
                        } else {
                            // MLO device - simple click works
                            darkModeToggle.click();
                            const openEvent = new MouseEvent('click', {
                                bubbles: true,
                                cancelable: true
                            });
                            darkModeToggle.dispatchEvent(openEvent);
                        }

                        // Wait for the dialog menu to appear, then click the appropriate option
                        setTimeout(() => {
                            let targetMenuItem = null;

                            // Look for the theme dialog - Wave devices use role="dialog" with card classes
                            const themeDialog = document.querySelector('[role="dialog"]');

                            if (!themeDialog) {
                                return;
                            }

                            // First try: Look for elements with data-label attribute within the dialog (Wave devices)
                            const dataLabelElements = themeDialog.querySelectorAll('[data-label]');

                            for (const item of dataLabelElements) {
                                const labelValue = item.getAttribute('data-label')?.toLowerCase() || '';

                                if ((targetMode === 'dark' && labelValue === 'dark') ||
                                    (targetMode === 'light' && labelValue === 'light') ||
                                    (targetMode === 'system' && labelValue === 'system')) {
                                    // Found the span, but we need to click its parent div (textContent container)
                                    targetMenuItem = item.closest('.textContent--3b706') || item.parentElement || item;
                                    break;
                                }
                            }

                            // Second try: Look for menu items with role attributes (alternate pattern)
                            if (!targetMenuItem) {
                                const menuItems = themeDialog.querySelectorAll('[role="menuitem"], [role="option"]');

                                for (const item of menuItems) {
                                    const itemText = item.textContent?.trim().toLowerCase() || '';

                                    if ((targetMode === 'dark' && itemText === 'dark') ||
                                        (targetMode === 'light' && itemText === 'light') ||
                                        (targetMode === 'system' && itemText === 'system')) {
                                        targetMenuItem = item;
                                        break;
                                    }
                                }
                            }

                            if (targetMenuItem) {
                                // Try multiple click methods for better compatibility
                                targetMenuItem.click();

                                // Also try dispatching a click event
                                const clickEvent = new MouseEvent('click', {
                                    bubbles: true,
                                    cancelable: true
                                });
                                targetMenuItem.dispatchEvent(clickEvent);

                                // Third try: if it has a child element, try clicking that too
                                const clickableChild = targetMenuItem.querySelector('span, button, a');
                                if (clickableChild) {
                                    clickableChild.click();
                                }
                            }
                        }, 800); // Wait 800ms for menu to appear and render
                    } else {
                        // 60GHz Wave devices: Direct toggle
                        // Try clicking the toggle itself and nested elements
                        try {
                            // First try: click the element we found
                            darkModeToggle.click();

                            // Second try: if it has a parent toggleWrap, try clicking that
                            const toggleWrap = darkModeToggle.closest('.toggleWrap__lyhuWO4y');
                            if (toggleWrap) {
                                toggleWrap.click();
                            }

                            // Third try: if there's an iconToggle child, click that
                            const iconToggle = darkModeToggle.querySelector('.iconToggle--ea105');
                            if (iconToggle) {
                                iconToggle.click();
                            }

                            // Fourth try: dispatch MouseEvent for better compatibility
                            const event = new MouseEvent('click', {
                                bubbles: true,
                                cancelable: true
                            });
                            darkModeToggle.dispatchEvent(event);

                            // Fifth try: If there's a tabindex, try focusing and triggering events
                            if (darkModeToggle.hasAttribute('tabindex') || toggleWrap?.hasAttribute('tabindex')) {
                                const focusTarget = toggleWrap?.hasAttribute('tabindex') ? toggleWrap : darkModeToggle;
                                focusTarget.focus();
                                // Try Enter key
                                const keyEvent = new KeyboardEvent('keydown', {
                                    key: 'Enter',
                                    code: 'Enter',
                                    keyCode: 13,
                                    bubbles: true,
                                    cancelable: true
                                });
                                focusTarget.dispatchEvent(keyEvent);
                            }
                        } catch (error) {
                            console.error('Error toggling dark mode:', error);
                        }
                    }
                } else {
                    debugLog(`🌙 Theme is already set correctly to ${isCurrentlyDark ? 'dark' : 'light'} mode`);
                }
                return true; // Toggle element was found (action taken or already correct)
            } else {
                debugLog('🌙 Dark mode toggle not found on this page');
                return false; // Toggle element not present yet
            }
        }

        // Retry-aware theme toggle scheduler for slow-loading pages (Wave and UBNT gen3 devices)
        // Tries at 3s, 7s, 12s, 18s after login success detection before giving up
        function scheduleThemeToggle(type) {
            if (type !== 'Wave' && type !== 'UBNT_INFRA') return;
            var retryDelays = [3000, 4000, 5000, 6000];
            var attempt = 0;
            function tryToggle() {
                var found = toggleDarkModeIfNeeded();
                if (!found && attempt < retryDelays.length) {
                    debugLog('🌙 Theme toggle not ready, retrying in ' + retryDelays[attempt] + 'ms (attempt ' + (attempt + 1) + ')');
                    setTimeout(tryToggle, retryDelays[attempt]);
                    attempt++;
                }
            }
            setTimeout(tryToggle, retryDelays[0]);
            attempt++;
        }


        // Cached login success detection - reused across multiple login attempts
        function isLoginSuccessful() {
            // HP iLO specific success detection (supports both iLO 4 and iLO 5)
            if (deviceType === 'HPiLO') {
                // Check if we're on the application page (post-login)
                const appFrame = document.getElementById('appFrame');
                if (appFrame) {
                    try {
                        const frameSrc = appFrame.getAttribute('src') || '';
                        // After successful login, appFrame loads application.html instead of login.html
                        if (frameSrc.includes('application.html')) {
                            return true;
                        }
                    } catch (e) {
                        debugLog('⚠️ Cannot check appFrame src: ' + e.message);
                    }
                }

                // Check if login form is gone (both main page and iframe)
                // Check for both iLO 4 and iLO 5 field IDs
                const loginFormPresent = document.getElementById('usernameInput') ||
                    document.getElementById('passwordInput') ||
                    document.getElementById('ID_LOGON') ||
                    document.getElementById('username') ||
                    document.getElementById('password') ||
                    document.getElementById('login-form__submit');

                let iframeLoginPresent = false;
                if (appFrame && appFrame.contentDocument) {
                    try {
                        // Check for both iLO 4 and iLO 5 field IDs in iframe
                        iframeLoginPresent = appFrame.contentDocument.getElementById('usernameInput') ||
                            appFrame.contentDocument.getElementById('passwordInput') ||
                            appFrame.contentDocument.getElementById('ID_LOGON') ||
                            appFrame.contentDocument.getElementById('username') ||
                            appFrame.contentDocument.getElementById('password') ||
                            appFrame.contentDocument.getElementById('login-form__submit');
                    } catch (e) {
                        // Cross-origin or not loaded yet
                    }
                }

                // Success if login form is gone
                if (!loginFormPresent && !iframeLoginPresent) {
                    return true;
                }

                return false;
            }

            // SonicWall SonicOS specific success detection
            if (deviceType === 'SonicWallSonicOS') {
                // Check if we're on the dashboard (post-login)
                const hasDashboard = document.querySelector('.fw-app-main') ||
                    document.querySelector('.fw-app-nav') ||
                    document.title === 'Firewall Management';

                // Check if login form is gone
                const loginFormGone = !document.querySelector('.sw-login') ||
                    !document.querySelector('.sw-login__trigger');

                // Success if we have dashboard OR login form disappeared
                if (hasDashboard || loginFormGone) {
                    return true;
                }

                return false;
            }

            // Proxmox VE specific success detection
            if (deviceType === 'ProxmoxVE') {
                // Check if login window/dialog is gone
                const loginWindow = document.querySelector('.x-window[role="dialog"]');
                const loginFormPresent = document.querySelector('input[name="username"]') &&
                    document.querySelector('input[name="password"]');

                // Check for main Proxmox interface elements (post-login)
                const hasProxmoxInterface = document.getElementById('pveResourceTree-1011') ||
                    document.querySelector('#view') ||
                    document.querySelector('.x-tree-view') ||
                    document.querySelector('a[href*="proxmox.com"][target="_blank"]');

                // Check if login dialog text is gone
                const hasLoginDialogText = document.body && document.body.textContent.includes('Proxmox VE Login');

                // Success if login window is hidden/gone OR main interface is visible without login form
                if (loginWindow && loginWindow.style.display === 'none') {
                    return true;
                }

                if (!loginFormPresent || (!hasLoginDialogText && hasProxmoxInterface)) {
                    return true;
                }

                return false;
            }

            // VMware ESXi specific success detection
            if (deviceType === 'VMwareESXi') {
                // Check if login form is gone
                const esxiLoginForm = document.querySelector('form[name="loginForm"]') ||
                    document.querySelector('#loginForm');
                const esxiUsernameField = document.getElementById('username');
                const esxiPasswordField = document.getElementById('password');

                // Check if URL changed away from login page
                const notOnLoginPage = window.location.hash && !window.location.hash.includes('/login');

                // Check for post-login interface elements
                const hasESXiInterface = document.querySelector('[ng-view]') ||
                    document.querySelector('.esxi-main') ||
                    document.querySelector('[ui-view]');

                // Success if login form is gone AND (not on login URL OR interface is visible)
                if (!esxiLoginForm || (!esxiUsernameField && !esxiPasswordField)) {
                    if (notOnLoginPage || hasESXiInterface) {
                        debugLog('✅ VMware ESXi: Login form disappeared - login successful');
                        return true;
                    }
                }

                // Also check if URL explicitly changed away from login
                if (notOnLoginPage && hasESXiInterface) {
                    debugLog('✅ VMware ESXi: Navigated away from login page - login successful');
                    return true;
                }

                return false;
            }

            // openmediavault specific success detection
            if (deviceType === 'OpenMediaVault') {
                // Check if login form is gone (Angular Material components)
                const omvUsernameField = document.querySelector('input[autocomplete="username"]');
                const omvPasswordField = document.querySelector('input[autocomplete="current-password"]');
                const omvLoginForm = document.getElementById('login');
                const omvLoginPage = document.querySelector('omv-login-page');

                // Check if URL hash changed away from login
                const notOnLoginHash = window.location.hash && !window.location.hash.includes('/login');

                // Check for post-login dashboard/interface elements
                const hasDashboard = document.querySelector('omv-dashboard') ||
                    document.querySelector('omv-navigation-bar') ||
                    document.querySelector('mat-sidenav-container') ||
                    document.querySelector('omv-navigation-page');

                // Success if login form/page is gone OR hash changed away from login with dashboard present
                if (!omvLoginPage || (!omvUsernameField && !omvPasswordField && !omvLoginForm)) {
                    if (notOnLoginHash || hasDashboard) {
                        debugLog('✅ openmediavault: Login form disappeared - login successful');
                        return true;
                    }
                }

                // Also check if hash explicitly changed away from login to dashboard
                if (notOnLoginHash && hasDashboard) {
                    debugLog('✅ openmediavault: Navigated to dashboard - login successful');
                    return true;
                }

                return false;
            }

            // OPNsense specific success detection
            if (deviceType === 'OPNsense') {
                debugLog(`🔍 isLoginSuccessful() checking OPNsense...`);

                // Check if URL changed away from root to /ui/ path (all logged-in pages use /ui/)
                const onDashboard = window.location.pathname.includes('/ui/');

                // Check if login form fields are gone
                const loginFormPresent = document.getElementById('usernamefld') ||
                    document.getElementById('passwordfld') ||
                    document.querySelector('button[type="submit"][name="login"]');

                // Check for navigation menu (only present after login)
                const hasNavigation = document.querySelector('aside#navigation.page-side') ||
                    document.querySelector('nav.page-side-nav');

                // Check for dashboard header (only present after login)
                const hasDashboardElements = document.querySelector('header.page-content-head') ||
                    document.querySelector('main.page-content');

                // Check if title changed away from "Login"
                const notOnLoginPage = document.title && !document.title.includes('Login');

                // Success if:
                // 1. URL is on /ui/ path (dashboard/admin pages)
                // 2. Login form is gone AND (navigation menu OR dashboard elements present)
                // 3. Title doesn't say "Login" anymore
                if (onDashboard && !loginFormPresent) {
                    debugLog('✅ OPNsense: Navigated to dashboard (/ui/) - login successful');
                    return true;
                }

                if (!loginFormPresent && (hasNavigation || hasDashboardElements) && notOnLoginPage) {
                    debugLog('✅ OPNsense: Login form disappeared, dashboard loaded - login successful');
                    return true;
                }

                debugLog(`❌ OPNsense: Still on login page (onDashboard=${onDashboard}, loginFormPresent=${!!loginFormPresent}, hasNav=${!!hasNavigation}, hasDash=${!!hasDashboardElements}, notLogin=${notOnLoginPage})`);
                return false;
            }

            // pfSense specific success detection
            if (deviceType === 'pfSense') {
                debugLog(`🔍 isLoginSuccessful() checking pfSense...`);

                // Check if URL changed away from root (pfSense redirects to various pages after login)
                const urlChanged = window.location.pathname !== '/' &&
                    !window.location.pathname.includes('index.php');

                // Check if login form fields are gone
                const loginFormPresent = document.getElementById('usernamefld') ||
                    document.getElementById('passwordfld') ||
                    document.querySelector('input[type="submit"][name="login"]');

                // Check if body ID changed from "login"
                const notLoginBody = document.body && document.body.id !== 'login';

                // Check for navigation/dashboard elements that appear after login
                const hasDashboardElements = document.querySelector('nav.navbar') ||
                    document.querySelector('#navigation') ||
                    document.querySelector('.content-box');

                // Check if title changed away from "Login"
                const notOnLoginPage = document.title && !document.title.includes('Login');

                // Success if:
                // 1. URL changed away from root/index
                // 2. Login form is gone AND (body ID changed OR dashboard elements present OR title changed)
                if (urlChanged && !loginFormPresent) {
                    debugLog('✅ pfSense: Navigated away from login page - login successful');
                    return true;
                }

                if (!loginFormPresent && (notLoginBody || hasDashboardElements || notOnLoginPage)) {
                    debugLog('✅ pfSense: Login form disappeared, dashboard loaded - login successful');
                    return true;
                }

                debugLog(`❌ pfSense: Still on login page (urlChanged=${urlChanged}, loginFormPresent=${!!loginFormPresent}, notLoginBody=${notLoginBody}, hasDash=${!!hasDashboardElements}, notLogin=${notOnLoginPage})`);
                return false;
            }

            // TrueNAS specific success detection
            if (deviceType === 'TrueNAS') {
                // Check if login form fields are gone
                const truenasUsernameField = document.querySelector('input[type="text"]');
                const truenasPasswordField = document.querySelector('input[type="password"]');
                const truenasSignInBtn = document.querySelector('button[type="submit"]');

                // Check if URL changed away from signin page
                const notOnSigninPage = !window.location.pathname.includes('/ui/signin');

                // Check for TrueNAS dashboard elements (post-login)
                const hasDashboard = document.querySelector('ix-dashboard') ||
                    document.querySelector('ix-topbar') ||
                    document.querySelector('mat-sidenav') ||
                    document.querySelector('[role="navigation"]');

                // Success if we navigated away from signin AND login fields are gone
                if (notOnSigninPage && !truenasUsernameField && !truenasPasswordField) {
                    debugLog('✅ TrueNAS: Left signin page - login successful');
                    return true;
                }

                // Success if dashboard is visible (regardless of URL)
                if (hasDashboard && !truenasSignInBtn) {
                    debugLog('✅ TrueNAS: Dashboard loaded - login successful');
                    return true;
                }

                return false;
            }

            // Cisco specific success detection (Business Switches, Catalyst IOS-XE, etc.)
            if (deviceType === 'Cisco') {
                // Check for Cisco Business Switch specific elements (Angular CBS220)
                const ciscoUserNameField = document.getElementById('user-name');
                const ciscoUserPasswordField = document.getElementById('user-password');
                const ciscoLoginBtnBusiness = document.getElementById('login-btn');
                const ciscoLoginForm = document.getElementById('login-form');
                const ciscoBodyConfigured = document.body && document.body.classList.contains('configBg');
                const ciscoBodyLogin = document.body && document.body.classList.contains('loginBg');

                // Check for CBS350 traditional interface elements
                const ciscoUserNameQuery = document.getElementById('userName$query');
                const ciscoMainPageForm = document.getElementById('mainPageForm');

                // Check for Catalyst IOS-XE fields
                const catalystUsername = document.getElementById('username');
                const catalystPassword = document.getElementById('password');

                // For Business Switches (Angular): check if body class changed from loginBg to configBg
                if (ciscoBodyConfigured && !ciscoBodyLogin) {
                    debugLog('✅ Cisco Business Switch: Body class changed to configBg - login successful');
                    return true;
                }

                // Success if ALL login forms and fields are completely gone
                if (!ciscoLoginForm && !ciscoMainPageForm &&
                    !ciscoUserNameField && !ciscoUserPasswordField &&
                    !ciscoUserNameQuery && !catalystUsername && !catalystPassword) {
                    debugLog('✅ Cisco: All login form elements disappeared - login successful');
                    return true;
                }

                return false;
            }

            // Synology DSM specific success detection
            if (deviceType === 'SynologyDSM') {
                // Check if login form is gone
                const dsmLoginContainer = document.querySelector('.login-container');
                const dsmLoginWrapper = document.querySelector('.login-wrapper');
                const dsmUsernameField = document.querySelector('input[syno-id="username"]');
                const dsmPasswordField = document.querySelector('input[syno-id="password"]');

                // Check if main DSM desktop/interface is loaded
                const dsmDesktop = document.getElementById('sds-desktop') || document.getElementById('framework-attach');
                const dsmTaskbar = document.querySelector('.taskbar') || document.querySelector('[class*="taskbar"]');
                const hasDSMApps = document.querySelector('.syno-app') || document.querySelector('[class*="syno-"]');

                // Check if URL changed from /signin
                const notOnSignIn = !window.location.hash.includes('/signin');

                // Success if login form is gone and desktop elements are present
                if (!dsmLoginContainer && !dsmLoginWrapper && (dsmDesktop || dsmTaskbar || hasDSMApps)) {
                    debugLog('✅ Synology DSM: Desktop loaded - login successful');
                    return true;
                }

                // Success if we're no longer on the signin page and no login fields
                if (notOnSignIn && !dsmUsernameField && !dsmPasswordField) {
                    debugLog('✅ Synology DSM: Left signin page - login successful');
                    return true;
                }

                // Still on login page
                return false;
            }

            // DrayTek VigorOS specific success detection
            if (deviceType === 'DrayTekVigorOS') {
                // CRITICAL: We MUST still be on a login page if the login form exists and is visible
                // Check if login form elements are present (all possible DrayTek login form IDs)
                const drayTekUserField = document.getElementById('user') || document.getElementById('loginusr');
                const drayTekPwdField = document.getElementById('pwd') || document.getElementById('loginpwd');
                const drayTekLoginBtn = document.getElementById('loginBtn') || document.querySelector('button.login-btn');
                const drayTekLoginForm = document.getElementById('loginForm');

                // If login form exists and is visible, we are definitely NOT logged in yet
                if (drayTekLoginForm && drayTekLoginForm.style.display !== 'none' && drayTekLoginForm.offsetParent) {
                    debugLog('❌ DrayTek: login form still visible - not logged in');
                    return false;
                }

                // If any login field is visible and enabled, we are definitely NOT logged in yet
                if ((drayTekUserField && !drayTekUserField.disabled) || (drayTekPwdField && !drayTekPwdField.disabled)) {
                    debugLog('❌ DrayTek: login fields still active - not logged in');
                    return false;
                }

                // Check if main.js has been loaded (strongest indicator of successful login)
                const hasMainScript = document.querySelector('script[src*="main.js"]');
                if (hasMainScript) {
                    debugLog('✅ DrayTek success: main.js loaded');
                    return true;
                }

                // Success if all login form elements are completely gone
                if (!drayTekUserField && !drayTekPwdField && !drayTekLoginBtn && !drayTekLoginForm) {
                    debugLog('✅ DrayTek success: login form elements completely removed');
                    return true;
                }

                // Check if loginForm exists but is hidden (display:none)
                if (drayTekLoginForm && drayTekLoginForm.style.display === 'none') {
                    debugLog('✅ DrayTek success: login form hidden');
                    return true;
                }

                // Check if fields are disabled (sometimes happens during transition)
                if ((drayTekUserField && drayTekUserField.disabled) || (drayTekPwdField && drayTekPwdField.disabled)) {
                    debugLog('⏳ DrayTek: form fields disabled, login in progress...');
                    // Don't declare failure yet, fields are disabled during login
                    return null; // null = indeterminate, keep waiting
                }

                // If we get here, state is unclear - return false (still on login page)
                return false;
            }

            // NextEPC / Open5gs specific success detection
            if (deviceType === 'NextEPC') {
                // Check if login form elements are gone
                const nextepcLoginDiv = document.getElementById('nprogress-base-login');
                const nextepcUsernameField = document.querySelector('input[name="username"][type="text"]');
                const nextepcPasswordField = document.querySelector('input[name="password"][type="password"]');
                const nextepcLoginButton = document.querySelector('button') && Array.from(document.querySelectorAll('button')).find(btn => btn.textContent.trim() === 'Login');

                // Check for post-login interface elements (subscriber list, dashboard, etc.)
                const hasNextEPCInterface = document.querySelector('[class*="sidebar"]') ||
                    document.querySelector('[class*="subscriber"]') ||
                    document.querySelector('[class*="dashboard"]') ||
                    document.querySelector('[class*="account"]') ||
                    document.querySelector('[class*="profile"]') ||
                    document.querySelector('table') ||
                    document.querySelector('[role="navigation"]') ||
                    document.querySelector('nav');

                // Check if title changed from "Login" or contains typical post-login keywords
                const titleLower = (document.title || '').toLowerCase();
                const notOnLoginPage = titleLower && !titleLower.includes('login') &&
                    (titleLower.includes('nextepc') || titleLower.includes('open5gs') ||
                        titleLower.includes('dashboard') || titleLower.includes('subscriber'));

                // Check page URL - if it's changed from login page, we're likely logged in
                const urlChanged = !window.location.href.includes('login') && !window.location.pathname.includes('login');

                // Success if ALL login form elements are gone (strong indicator of success)
                if (!nextepcUsernameField && !nextepcPasswordField && !nextepcLoginButton) {
                    debugLog('✅ NextEPC / Open5gs: All login form fields disappeared - login successful');
                    return true;
                }

                // Also check if login div is completely gone
                if (!nextepcLoginDiv && hasNextEPCInterface) {
                    debugLog('✅ NextEPC / Open5gs: Login container disappeared and interface loaded - login successful');
                    return true;
                }

                // Or if we have clear post-login interface elements with title/URL change
                if (hasNextEPCInterface && (notOnLoginPage || urlChanged)) {
                    debugLog('✅ NextEPC / Open5gs: Interface loaded and page changed - login successful');
                    return true;
                }

                // Additional check: if password field is gone but other elements exist, likely successful
                if (!nextepcPasswordField && hasNextEPCInterface) {
                    debugLog('✅ NextEPC / Open5gs: Password field gone and interface present - login successful');
                    return true;
                }

                // If detectLoginType no longer detects this as NextEPC login, we've moved past it
                const currentDetection = detectLoginType();
                if (currentDetection !== 'NextEPC' && hasNextEPCInterface) {
                    debugLog('✅ NextEPC / Open5gs: Page no longer detected as login page - login successful');
                    return true;
                }

                debugLog('⏳ NextEPC / Open5gs: Still on login page - waiting...');
                return false;
            }

            // Linksys Router specific success detection (Velop, SmartWiFi, Linksys Now, LRT Business Routers, LGS Smart Switches, LAPAC Access Points, and 5G Routers)
            if (deviceType === 'LinksysVelop') {
                // Check for Linksys Now/Velop model (redirects to dashboard.html after login)
                const isOnDashboard = window.location.href.includes('dashboard.html') ||
                    window.location.href.includes('Dashboard.html');

                // Check for LRT Business Router (redirects to home.htm after login)
                const isOnLRTHome = window.location.href.includes('home.htm');

                // Check for LAPAC Access Point (redirects to Menu_Status.htm or main.html after login)
                const isOnLAPACMenu = window.location.href.includes('Menu_Status.htm') ||
                    window.location.href.includes('main.html');

                // Check for 5G Router (FGW3000 redirects to Summary.html after login)
                const isOn5GSummary = window.location.href.includes('Summary.html');

                // Check for LGS Smart Switch (redirects away from index.html after login)
                const wasOnIndexPage = window.location.href.includes('index.html');
                const isNoLongerOnIndex = !window.location.href.includes('index.html') &&
                    (window.location.pathname.length > 1 && window.location.pathname !== '/');

                // CRITICAL: Check if we're still on a login page (URL-based)
                const isStillOnLoginPage = window.location.href.includes('logout.htm') ||
                    window.location.href.includes('login.html') ||
                    window.location.href.includes('Login.html') ||
                    window.location.href.includes('login.htm') ||  // LAPAC older models
                    window.location.href.includes('logon.html') ||  // LAPAC newer models
                    window.location.href.includes('blocking.html') ||
                    window.location.href.includes('SmartWiFi.html') ||
                    (window.location.href.includes('index.html') && document.querySelector('a#btnLogin')) || // LGS login page
                    (window.location.href.includes('index.html') && document.querySelector('.loginform')) || // 5G FGMM1000 login page
                    (window.location.href.includes('index.html') && document.querySelector('#Login_Page')); // 5G FGW3000 login page

                // Success if we're on the dashboard page (Velop), home page (LRT), menu page (LAPAC), summary page (5G), or navigated away from index.html (LGS)
                if (isOnDashboard || isOnLRTHome || isOnLAPACMenu || isOn5GSummary || (wasOnIndexPage && isNoLongerOnIndex)) {
                    debugLog('✅ Linksys Router: Redirected to dashboard/home/menu/main - login successful');
                    return true;
                }

                // If we're still on a known login page URL, we're definitely NOT logged in
                if (isStillOnLoginPage) {
                    debugLog('⏳ Linksys Router: Still on login page - not logged in yet');
                    return false;
                }

                // Only check form disappearance if we're NOT on a login page URL
                // This prevents false positives when form fields haven't loaded yet
                const linksysNowLoginGone = !document.getElementById('passwordInput') &&
                    !document.getElementById('loginButton');

                const linksysSmartWiFiLoginGone = !document.getElementById('submit-login') &&
                    document.querySelectorAll('input[type="password"]#adminPass').length === 0;

                const lrtLoginGone = !document.querySelector('input[name="username"]') &&
                    !document.querySelector('input[name="password"]') &&
                    !document.querySelector('input[name="Login"]');

                const lgsLoginGone = !document.querySelector('input#username') &&
                    !document.querySelector('input#password') &&
                    !document.querySelector('a#btnLogin') &&
                    !document.querySelector('.logIn'); // LGS-specific login wrapper class

                const lapacLoginGone = (!document.querySelector('input[name="login_name"]') &&
                    !document.querySelector('input[name="login_pwd"]') &&
                    !document.querySelector('input[name="i_username"]') &&
                    !document.querySelector('input[name="i_password_1"]') &&
                    !document.querySelector('input[name="login"]'));

                const fiveGLoginGone = (!document.querySelector('input#username[type="text"]') &&
                    !document.querySelector('input#password[type="Password"]') &&
                    !document.querySelector('#Login_Form') &&
                    !document.querySelector('.loginform'));

                // Check for post-login interface elements (excluding generic tables which exist on login page)
                const hasLinksysInterface = document.querySelector('header') ||
                    document.querySelector('.header') ||
                    document.querySelector('nav') ||
                    document.querySelector('.top-nav-header');

                // Only if login form is gone AND interface is present AND we're not on login page
                if ((linksysNowLoginGone || linksysSmartWiFiLoginGone || lrtLoginGone || lgsLoginGone || lapacLoginGone || fiveGLoginGone) && hasLinksysInterface) {
                    debugLog('✅ Linksys Router: Login form disappeared and interface loaded - login successful');
                    return true;
                }

                return false;
            }

            // NetComm 3G/4G Router specific success detection (platypus, MyZone, NTC, generic models)
            if (deviceType === 'NetComm3G4G') {
                // Check if URL changed to admin pages (adm/status.html, adm/index.html, index2.htm, etc.)
                const isOnAdminPage = window.location.href.includes('/adm/') ||
                    window.location.pathname.includes('/adm/') ||
                    window.location.href.includes('index2.htm') ||
                    window.location.href.includes('/uir/');

                // Check if we're back on status page (successful login redirects away from gui-login.html)
                const isOnStatusPage = (window.location.href.includes('index.html') ||
                    window.location.href.includes('indexn.html')) &&
                    !window.location.href.includes('gui-login.html') &&
                    !document.querySelector('input[name="username"]') &&
                    !document.querySelector('input[name="un"]');

                // Check if login form is gone (check all field names and button types)
                const netcommFormGone = !document.querySelector('form[name="form"]') &&
                    !document.querySelector('form[name="login"]');
                const netcommUsernameGone = !document.querySelector('input[name="username"]') &&
                    !document.querySelector('input[name="un"]');
                const netcommPasswordGone = !document.querySelector('input[name="password"]') &&
                    !document.querySelector('input[name="pw"]');
                const netcommSubmitGone = !document.querySelector('input[type="submit"]') &&
                    !document.querySelector('input[type="button"][value="Submit"]') &&
                    !document.querySelector('input[type="button"][value="Login"]') &&
                    !document.querySelector('input[type="button"][name="submit"]');

                // Check if error message is NOT displayed
                const errorElement = document.getElementById('ID0');
                const hasErrorMessage = errorElement && errorElement.style.display !== 'none';

                // Success if we're on admin page OR status page OR (login form is gone AND no error message)
                if (isOnAdminPage) {
                    debugLog('✅ NetComm Router: Redirected to admin page - login successful');
                    return true;
                }

                if (isOnStatusPage) {
                    debugLog('✅ NetComm Router: Returned to status page - login successful');
                    return true;
                }

                if ((netcommFormGone || (netcommUsernameGone && netcommPasswordGone && netcommSubmitGone)) && !hasErrorMessage) {
                    debugLog('✅ NetComm Router: Login form disappeared and no error - login successful');
                    return true;
                }

                // If error message is displayed, login definitely failed
                if (hasErrorMessage) {
                    debugLog('⏳ NetComm Router: Error message displayed - login failed');
                    return false;
                }

                return false;
            }

            // Cudy Router specific success detection (LuCI framework, OpenWrt-based)
            if (deviceType === 'CudyRouter') {
                // Check if login modal is gone (modal ID: cbi-modal-auth)
                const cudyModal = document.getElementById('cbi-modal-auth');
                const cudyModalGone = !cudyModal || cudyModal.style.display === 'none' ||
                    cudyModal.classList.contains('fade') && !cudyModal.classList.contains('in');

                // Check if login form is gone
                const cudyFormGone = !document.getElementById('luci_password2') &&
                    !document.querySelector('form[action*="cgi-bin/luci"]');

                // Check if URL changed to admin pages (typically redirects to cgi-bin/luci after login)
                const isOnAdminPage = window.location.pathname !== '/' &&
                    !window.location.pathname.endsWith('/cgi-bin/luci/') &&
                    window.location.href.includes('/cgi-bin/luci/');

                // Success if modal is gone OR form is gone OR we're on admin page
                if (cudyModalGone && cudyFormGone) {
                    debugLog('✅ Cudy Router: Login modal and form disappeared - login successful');
                    return true;
                }

                if (isOnAdminPage) {
                    debugLog('✅ Cudy Router: Redirected to admin page - login successful');
                    return true;
                }

                return false;
            }

            // TRENDnet Switch specific success detection (TEG series with Vue.js/Element UI)
            if (deviceType === 'TRENDnet') {
                // Check both main document and iframe for login form
                const trendnetIframe = document.querySelector('iframe[src*="main.html"]');
                let checkDoc = document;

                if (trendnetIframe) {
                    try {
                        checkDoc = trendnetIframe.contentDocument || trendnetIframe.contentWindow.document;
                    } catch (e) {
                        // Cross-origin, can't check
                    }
                }

                // Check if login form is gone (both new and old firmware)
                // New firmware fields
                const usernameGoneNew = !checkDoc.querySelector('input#Username[name="username"]') &&
                    !checkDoc.querySelector('input#Username');
                const passwordGoneNew = !checkDoc.querySelector('input#Password[name="password"]') &&
                    !checkDoc.querySelector('input#Password');
                const loginButtonGoneNew = !checkDoc.querySelector('button#Login');

                // Old firmware fields
                const usernameGoneOld = !checkDoc.querySelector('input[name="Login"]#Login') &&
                    !checkDoc.querySelector('input[name="Login"]');
                const passwordGoneOld = !checkDoc.querySelector('input[name="Password"]#Password') &&
                    !checkDoc.querySelector('input[name="Password"]');
                const loginButtonGoneOld = !checkDoc.querySelector('button#login_ok') &&
                    !checkDoc.querySelector('input[type="submit"]');

                // Very old firmware fields (password-only)
                const passwordGoneVeryOld = !checkDoc.querySelector('input[name="passwd"][type="password"]');
                const loginButtonGoneVeryOld = !checkDoc.querySelector('form[name="login"] input[type="submit"]');

                // React SPA fields (generic password input, any submit button)
                const passwordGoneReact = !checkDoc.querySelector('input[type="password"]');
                const usernameGoneReact = !checkDoc.querySelector('input[type="text"][placeholder*="user" i]') &&
                    !checkDoc.querySelector('input[name="username"]');
                const loginButtonGoneReact = !checkDoc.querySelector('button[type="submit"]') &&
                    !checkDoc.querySelector('button.login') &&
                    !checkDoc.querySelector('button.btn-primary');

                // Form is gone if either new, old, very old, or React fields are ALL gone
                const formGone = (usernameGoneNew && passwordGoneNew && loginButtonGoneNew) ||
                    (usernameGoneOld && passwordGoneOld && loginButtonGoneOld) ||
                    (passwordGoneVeryOld && loginButtonGoneVeryOld) ||
                    (passwordGoneReact && usernameGoneReact && loginButtonGoneReact); // Fixed: ALL must be gone

                // Check for post-login elements (Vue app for new firmware, specific navigation for others)
                const hasVueApp = checkDoc.querySelector('#app .el-menu'); // More specific - menu inside app
                const hasNavigation = checkDoc.querySelector('.el-aside') || checkDoc.querySelector('.el-header');

                // Traditional nav must NOT be on login page (avoid false positives with login page footers)
                const onLoginPage = window.location.href.includes('login.html') || window.location.href.includes('cgi_login');
                const hasTraditionalNav = !onLoginPage && (checkDoc.querySelector('.maintable') || checkDoc.querySelector('#navigation'));

                // React nav elements (but NOT generic ones that might be on login page)
                const hasReactNav = checkDoc.querySelector('nav[class*="sidebar"]') ||
                    checkDoc.querySelector('[id*="navigation"]') ||
                    checkDoc.querySelector('.app-navigation');

                const urlChanged = !window.location.href.includes('login.html') &&
                    !window.location.href.includes('cgi_login') &&
                    window.location.href.includes('/iss/');
                const hashChanged = window.location.hash && window.location.hash !== '#/' && window.location.hash !== '';

                // Success if login form is gone AND (specific interface present OR URL/hash changed away from login)
                if (formGone && (hasVueApp || hasNavigation || hasTraditionalNav || hasReactNav || urlChanged || hashChanged)) {
                    debugLog('✅ TRENDnet: Login form disappeared and interface loaded - login successful');
                    return true;
                }

                // Also check URL/hash change without checking form (for demo sites that navigate directly)
                if ((urlChanged || hashChanged) && !window.location.href.includes('login')) {
                    debugLog('✅ TRENDnet: URL changed away from login page - login successful');
                    return true;
                }

                return false;
            }

            // Tenda Switch specific success detection (Vue.js/ReasyUI framework)
            if (deviceType === 'TendaSwitch') {
                // Check if login form is gone (Vue.js reactive components)
                const tendaPasswordGone = !document.querySelector('input[type="password"][data-name="password"]') &&
                    !document.querySelector('input[type="password"][placeholder*="password" i]');
                const tendaLoginButtonGone = !document.querySelector('button.v-button.v-button--primary') &&
                    !document.querySelector('button.v-button');
                const tendaLoginFormGone = !document.querySelector('.v-form.login-form');
                const tendaLoginWrapGone = !document.querySelector('.wrap.tenda');

                // Check for post-login interface elements
                const hasMainInterface = document.querySelector('.el-menu') ||
                    document.querySelector('.el-aside') ||
                    document.querySelector('.main-container') ||
                    document.querySelector('nav.sidebar');

                // Check URL changed away from login/root
                const urlChanged = window.location.pathname !== '/' &&
                    !window.location.pathname.includes('login') &&
                    !window.location.pathname.includes('index.html');

                // Check if body class changed from "login"
                const bodyClassChanged = !document.body.classList.contains('login');

                // Success if login form is gone AND (interface present OR URL changed OR body class changed)
                if ((tendaPasswordGone && tendaLoginButtonGone) && (hasMainInterface || urlChanged || bodyClassChanged)) {
                    debugLog('✅ Tenda Switch: Login form disappeared and interface loaded - login successful');
                    return true;
                }

                // Also check for complete login wrapper disappearance
                if (tendaLoginWrapGone && hasMainInterface) {
                    debugLog('✅ Tenda Switch: Login wrapper disappeared and main interface loaded - login successful');
                    return true;
                }

                return false;
            }

            // UBNT_INFRA specific success detection (EdgeSwitch, EdgePower - React SPA at same URL)
            // The SPA removes the login form from the DOM immediately on successful login.
            // On login failure, the form stays visible with an error message.
            // This check MUST come before the generic fallback which requires positive logged-in elements
            // (the EdgeSwitch dashboard uses React components not recognized by the generic check).
            if (deviceType === 'UBNT_INFRA') {
                const loginFormGone = !document.querySelector('input[name="username"]') &&
                    !document.querySelector('input[name="password"]') &&
                    !document.querySelector('button[type="submit"]');
                if (loginFormGone) {
                    debugLog('✅ UBNT_INFRA: Login form removed from DOM - login successful');
                    return true;
                }
                return false;
            }

            // Generic success detection for other devices
            debugLog(`🔍 isLoginSuccessful() checking GENERIC fallback for ${deviceType}...`);

            const hasLoggedInElements = document.querySelector('.appGlobalSideNav') ||
                document.querySelector('main') ||
                document.querySelector('.mainContent') ||
                document.querySelector('.dashboard') ||
                document.querySelector('.container--8eff7') ||
                document.querySelector('.header--c92b6');

            const hasLoginFormElements = document.querySelector('input[name="username"]') ||
                document.querySelector('input[name="password"]') ||
                document.querySelector('#username') ||
                document.querySelector('#password') ||
                document.querySelector('#usernamefld') ||  // OPNsense login fields
                document.querySelector('#passwordfld') ||  // OPNsense login fields
                document.querySelector('form[action*="login"]');

            const genericResult = !hasLoginFormElements && hasLoggedInElements;
            debugLog(`   Generic: hasLoginForm=${!!hasLoginFormElements}, hasLoggedIn=${!!hasLoggedInElements}, result=${genericResult}`);

            return genericResult;
        }

        function stopScript(success) {
            scriptActive = false;
            loginSuccess = true;
            detectionComplete = true;
            scriptPaused = false; // Reset pause state
            configNeededNotificationShown = false; // Reset the flag when script stops
            // Clean up DrayTek delay flag
            if (window._drayTekInitialDelayDone) {
                delete window._drayTekInitialDelayDone;
            }
            removeStopButton(); // Remove the stop/pause button
            debugLog('🛑 Script stopped cleanly');
            if (success) {
                debugLog(`✅ LOGIN SUCCESS - ${deviceType} logged in with password #${attemptIndex}`);
            } else {
                // Only show failure notification if we didn't already show a config-needed notification
                // This prevents duplicate notifications when no credentials are configured
                if (!configNeededNotificationShown) {
                    // Create a notification that attempts to call our global function when clicked
                    const notificationConfig = {
                        title: '❌ LOGIN FAILED',
                        text: `${deviceType}: All passwords tried. Click here to configure.`,
                        timeout: 15000 // Show for 15 seconds to ensure visibility
                    };

                    // Try to add onclick handler for compatible userscript managers
                    try {
                        notificationConfig.onclick = function () {
                            // Try to focus the current window/tab
                            window.focus();

                            // Then open settings page
                            if (typeof openSettingsPage === 'function') {
                                openSettingsPage();
                            } else if (window.autoLoginOpenSettings) {
                                window.autoLoginOpenSettings();
                            } else {
                                // Fallback: show instructions
                                GM_notification({
                                    title: 'Settings Access',
                                    text: 'Click the script icon in your browser toolbar, then select "AutoLogin Settings" from the menu.',
                                    timeout: 8000
                                });
                            }
                        };
                    } catch (e) {
                        // If onclick isn't supported, just show the notification without it
                    }

                    GM_notification(notificationConfig);
                }
            }
        }

        setTimeout(waitForLoginForm, 2500);

    })(); // End startScript async function - waits for security initialization before running
})();
