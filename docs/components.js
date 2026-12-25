(()=>{var Dh=Object.create;var Ds=Object.defineProperty;var wh=Object.getOwnPropertyDescriptor;var Mh=Object.getOwnPropertyNames;var Bh=Object.getPrototypeOf,Ih=Object.prototype.hasOwnProperty;var An=(t,n)=>()=>{try{return n||t((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}};var Hh=(t,n,e,l)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of Mh(n))!Ih.call(t,a)&&a!==e&&Ds(t,a,{get:()=>n[a],enumerable:!(l=wh(n,a))||l.enumerable});return t};var qe=(t,n,e)=>(e=t!=null?Dh(Bh(t)):{},Hh(n||!t||!t.__esModule?Ds(e,"default",{value:t,enumerable:!0}):e,t));var Xs=An(M=>{"use strict";var gc=Symbol.for("react.transitional.element"),kh=Symbol.for("react.portal"),qh=Symbol.for("react.fragment"),Yh=Symbol.for("react.strict_mode"),jh=Symbol.for("react.profiler"),Gh=Symbol.for("react.consumer"),Lh=Symbol.for("react.context"),Rh=Symbol.for("react.forward_ref"),Xh=Symbol.for("react.suspense"),Qh=Symbol.for("react.memo"),Hs=Symbol.for("react.lazy"),Vh=Symbol.for("react.activity"),Zh=Symbol.for("react.view_transition"),ws=Symbol.iterator;function Wh(t){return t===null||typeof t!="object"?null:(t=ws&&t[ws]||t["@@iterator"],typeof t=="function"?t:null)}var ks={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qs=Object.assign,Ys={};function yl(t,n,e){this.props=t,this.context=n,this.refs=Ys,this.updater=e||ks}yl.prototype.isReactComponent={};yl.prototype.setState=function(t,n){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,n,"setState")};yl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function js(){}js.prototype=yl.prototype;function bc(t,n,e){this.props=t,this.context=n,this.refs=Ys,this.updater=e||ks}var Sc=bc.prototype=new js;Sc.constructor=bc;qs(Sc,yl.prototype);Sc.isPureReactComponent=!0;var Ms=Array.isArray;function yc(){}var tt={H:null,A:null,T:null,S:null},Gs=Object.prototype.hasOwnProperty;function Uc(t,n,e){var l=e.ref;return{$$typeof:gc,type:t,key:n,ref:l!==void 0?l:null,props:e}}function Kh(t,n){return Uc(t.type,n,t.props)}function Tc(t){return typeof t=="object"&&t!==null&&t.$$typeof===gc}function Jh(t){var n={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(e){return n[e]})}var Bs=/\/+/g;function vc(t,n){return typeof t=="object"&&t!==null&&t.key!=null?Jh(""+t.key):n.toString(36)}function Fh(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(yc,yc):(t.status="pending",t.then(function(n){t.status==="pending"&&(t.status="fulfilled",t.value=n)},function(n){t.status==="pending"&&(t.status="rejected",t.reason=n)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function vl(t,n,e,l,a){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var u=!1;if(t===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(t.$$typeof){case gc:case kh:u=!0;break;case Hs:return u=t._init,vl(u(t._payload),n,e,l,a)}}if(u)return a=a(t),u=l===""?"."+vc(t,0):l,Ms(a)?(e="",u!=null&&(e=u.replace(Bs,"$&/")+"/"),vl(a,n,e,"",function(f){return f})):a!=null&&(Tc(a)&&(a=Kh(a,e+(a.key==null||t&&t.key===a.key?"":(""+a.key).replace(Bs,"$&/")+"/")+u)),n.push(a)),1;u=0;var c=l===""?".":l+":";if(Ms(t))for(var o=0;o<t.length;o++)l=t[o],i=c+vc(l,o),u+=vl(l,n,e,i,a);else if(o=Wh(t),typeof o=="function")for(t=o.call(t),o=0;!(l=t.next()).done;)l=l.value,i=c+vc(l,o++),u+=vl(l,n,e,i,a);else if(i==="object"){if(typeof t.then=="function")return vl(Fh(t),n,e,l,a);throw n=String(t),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return u}function Ui(t,n,e){if(t==null)return t;var l=[],a=0;return vl(t,l,"","",function(i){return n.call(e,i,a++)}),l}function Ph(t){if(t._status===-1){var n=t._result,e=n();e.then(function(l){(t._status===0||t._status===-1)&&(t._status=1,t._result=l,e.status===void 0&&(e.status="fulfilled",e.value=l))},function(l){(t._status===0||t._status===-1)&&(t._status=2,t._result=l,e.status===void 0&&(e.status="rejected",e.reason=l))}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Is=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function Ls(t){var n=tt.T,e={};e.types=n!==null?n.types:null,tt.T=e;try{var l=t(),a=tt.S;a!==null&&a(e,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(yc,Is)}catch(i){Is(i)}finally{n!==null&&e.types!==null&&(n.types=e.types),tt.T=n}}function Rs(t){var n=tt.T;if(n!==null){var e=n.types;e===null?n.types=[t]:e.indexOf(t)===-1&&e.push(t)}else Ls(Rs.bind(null,t))}var $h={map:Ui,forEach:function(t,n,e){Ui(t,function(){n.apply(this,arguments)},e)},count:function(t){var n=0;return Ui(t,function(){n++}),n},toArray:function(t){return Ui(t,function(n){return n})||[]},only:function(t){if(!Tc(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};M.Activity=Vh;M.Children=$h;M.Component=yl;M.Fragment=qh;M.Profiler=jh;M.PureComponent=bc;M.StrictMode=Yh;M.Suspense=Xh;M.ViewTransition=Zh;M.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=tt;M.__COMPILER_RUNTIME={__proto__:null,c:function(t){return tt.H.useMemoCache(t)}};M.addTransitionType=Rs;M.cache=function(t){return function(){return t.apply(null,arguments)}};M.cacheSignal=function(){return null};M.cloneElement=function(t,n,e){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var l=qs({},t.props),a=t.key;if(n!=null)for(i in n.key!==void 0&&(a=""+n.key),n)!Gs.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(l[i]=n[i]);var i=arguments.length-2;if(i===1)l.children=e;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];l.children=u}return Uc(t.type,a,l)};M.createContext=function(t){return t={$$typeof:Lh,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:Gh,_context:t},t};M.createElement=function(t,n,e){var l,a={},i=null;if(n!=null)for(l in n.key!==void 0&&(i=""+n.key),n)Gs.call(n,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(a[l]=n[l]);var u=arguments.length-2;if(u===1)a.children=e;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];a.children=c}if(t&&t.defaultProps)for(l in u=t.defaultProps,u)a[l]===void 0&&(a[l]=u[l]);return Uc(t,i,a)};M.createRef=function(){return{current:null}};M.forwardRef=function(t){return{$$typeof:Rh,render:t}};M.isValidElement=Tc;M.lazy=function(t){return{$$typeof:Hs,_payload:{_status:-1,_result:t},_init:Ph}};M.memo=function(t,n){return{$$typeof:Qh,type:t,compare:n===void 0?null:n}};M.startTransition=Ls;M.unstable_useCacheRefresh=function(){return tt.H.useCacheRefresh()};M.use=function(t){return tt.H.use(t)};M.useActionState=function(t,n,e){return tt.H.useActionState(t,n,e)};M.useCallback=function(t,n){return tt.H.useCallback(t,n)};M.useContext=function(t){return tt.H.useContext(t)};M.useDebugValue=function(){};M.useDeferredValue=function(t,n){return tt.H.useDeferredValue(t,n)};M.useEffect=function(t,n){return tt.H.useEffect(t,n)};M.useEffectEvent=function(t){return tt.H.useEffectEvent(t)};M.useId=function(){return tt.H.useId()};M.useImperativeHandle=function(t,n,e){return tt.H.useImperativeHandle(t,n,e)};M.useInsertionEffect=function(t,n){return tt.H.useInsertionEffect(t,n)};M.useLayoutEffect=function(t,n){return tt.H.useLayoutEffect(t,n)};M.useMemo=function(t,n){return tt.H.useMemo(t,n)};M.useOptimistic=function(t,n){return tt.H.useOptimistic(t,n)};M.useReducer=function(t,n,e){return tt.H.useReducer(t,n,e)};M.useRef=function(t){return tt.H.useRef(t)};M.useState=function(t){return tt.H.useState(t)};M.useSyncExternalStore=function(t,n,e){return tt.H.useSyncExternalStore(t,n,e)};M.useTransition=function(){return tt.H.useTransition()};M.version="19.3.1"});var Ye=An((l2,Qs)=>{"use strict";Qs.exports=Xs()});var Zs=An(Ti=>{"use strict";var tv=Symbol.for("react.transitional.element"),nv=Symbol.for("react.fragment");function Vs(t,n,e){var l=null;if(e!==void 0&&(l=""+e),n.key!==void 0&&(l=""+n.key),"key"in n){e={};for(var a in n)a!=="key"&&(e[a]=n[a])}else e=n;return n=e.ref,{$$typeof:tv,type:t,key:l,ref:n!==void 0?n:null,props:e}}Ti.Fragment=nv;Ti.jsx=Vs;Ti.jsxs=Vs});var Ac=An((i2,Ws)=>{"use strict";Ws.exports=Zs()});var _r=An(ut=>{"use strict";function Ic(t,n){var e=t.length;t.push(n);t:for(;0<e;){var l=e-1>>>1,a=t[l];if(0<Ni(a,n))t[l]=n,t[e]=a,e=l;else break t}}function Nn(t){return t.length===0?null:t[0]}function _i(t){if(t.length===0)return null;var n=t[0],e=t.pop();if(e!==n){t[0]=e;t:for(var l=0,a=t.length,i=a>>>1;l<i;){var u=2*(l+1)-1,c=t[u],o=u+1,f=t[o];if(0>Ni(c,e))o<a&&0>Ni(f,c)?(t[l]=f,t[o]=e,l=o):(t[l]=c,t[u]=e,l=u);else if(o<a&&0>Ni(f,e))t[l]=f,t[o]=e,l=o;else break t}}return n}function Ni(t,n){var e=t.sortIndex-n.sortIndex;return e!==0?e:t.id-n.id}ut.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(gr=performance,ut.unstable_now=function(){return gr.now()}):(wc=Date,br=wc.now(),ut.unstable_now=function(){return wc.now()-br});var gr,wc,br,Ln=[],ce=[],av=1,an=null,Dt=3,Hc=!1,ya=!1,ga=!1,kc=!1,Tr=typeof setTimeout=="function"?setTimeout:null,Ar=typeof clearTimeout=="function"?clearTimeout:null,Sr=typeof setImmediate<"u"?setImmediate:null;function Ei(t){for(var n=Nn(ce);n!==null;){if(n.callback===null)_i(ce);else if(n.startTime<=t)_i(ce),n.sortIndex=n.expirationTime,Ic(Ln,n);else break;n=Nn(ce)}}function qc(t){if(ga=!1,Ei(t),!ya)if(Nn(Ln)!==null)ya=!0,bl||(bl=!0,gl());else{var n=Nn(ce);n!==null&&Yc(qc,n.startTime-t)}}var bl=!1,ba=-1,xr=5,Nr=-1;function Er(){return kc?!0:!(ut.unstable_now()-Nr<xr)}function Mc(){if(kc=!1,bl){var t=ut.unstable_now();Nr=t;var n=!0;try{t:{ya=!1,ga&&(ga=!1,Ar(ba),ba=-1),Hc=!0;var e=Dt;try{n:{for(Ei(t),an=Nn(Ln);an!==null&&!(an.expirationTime>t&&Er());){var l=an.callback;if(typeof l=="function"){an.callback=null,Dt=an.priorityLevel;var a=l(an.expirationTime<=t);if(t=ut.unstable_now(),typeof a=="function"){an.callback=a,Ei(t),n=!0;break n}an===Nn(Ln)&&_i(Ln),Ei(t)}else _i(Ln);an=Nn(Ln)}if(an!==null)n=!0;else{var i=Nn(ce);i!==null&&Yc(qc,i.startTime-t),n=!1}}break t}finally{an=null,Dt=e,Hc=!1}n=void 0}}finally{n?gl():bl=!1}}}var gl;typeof Sr=="function"?gl=function(){Sr(Mc)}:typeof MessageChannel<"u"?(Bc=new MessageChannel,Ur=Bc.port2,Bc.port1.onmessage=Mc,gl=function(){Ur.postMessage(null)}):gl=function(){Tr(Mc,0)};var Bc,Ur;function Yc(t,n){ba=Tr(function(){t(ut.unstable_now())},n)}ut.unstable_IdlePriority=5;ut.unstable_ImmediatePriority=1;ut.unstable_LowPriority=4;ut.unstable_NormalPriority=3;ut.unstable_Profiling=null;ut.unstable_UserBlockingPriority=2;ut.unstable_cancelCallback=function(t){t.callback=null};ut.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):xr=0<t?Math.floor(1e3/t):5};ut.unstable_getCurrentPriorityLevel=function(){return Dt};ut.unstable_next=function(t){switch(Dt){case 1:case 2:case 3:var n=3;break;default:n=Dt}var e=Dt;Dt=n;try{return t()}finally{Dt=e}};ut.unstable_requestPaint=function(){kc=!0};ut.unstable_runWithPriority=function(t,n){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var e=Dt;Dt=t;try{return n()}finally{Dt=e}};ut.unstable_scheduleCallback=function(t,n,e){var l=ut.unstable_now();switch(typeof e=="object"&&e!==null?(e=e.delay,e=typeof e=="number"&&0<e?l+e:l):e=l,t){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=e+a,t={id:av++,callback:n,priorityLevel:t,startTime:e,expirationTime:a,sortIndex:-1},e>l?(t.sortIndex=e,Ic(ce,t),Nn(Ln)===null&&t===Nn(ce)&&(ga?(Ar(ba),ba=-1):ga=!0,Yc(qc,e-l))):(t.sortIndex=a,Ic(Ln,t),ya||Hc||(ya=!0,bl||(bl=!0,gl()))),t};ut.unstable_shouldYield=Er;ut.unstable_wrapCallback=function(t){var n=Dt;return function(){var e=Dt;Dt=n;try{return t.apply(this,arguments)}finally{Dt=e}}}});var zr=An((c2,Or)=>{"use strict";Or.exports=_r()});var wr=An(wt=>{"use strict";var iv=Ye();function Dr(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)n+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function oe(){}var It={d:{f:oe,r:function(){throw Error(Dr(522))},D:oe,C:oe,L:oe,m:oe,X:oe,S:oe,M:oe},p:0,findDOMNode:null},uv=Symbol.for("react.portal"),cv=Symbol.for("react.recoverable"),Cr=Symbol.for("react.optimistic_key");function ov(t,n,e){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:uv,key:l==null?null:l===Cr?Cr:""+l,children:t,containerInfo:n,implementation:e}}var Sa=iv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Oi(t,n){if(t==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=It;wt.browser=function(t){return{$$typeof:cv,_reason:t}};wt.createPortal=function(t,n){var e=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Dr(299));return ov(t,n,null,e)};wt.flushSync=function(t){var n=Sa.T,e=It.p;try{if(Sa.T=null,It.p=2,t)return t()}finally{Sa.T=n,It.p=e,It.d.f()}};wt.preconnect=function(t,n){typeof t=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,It.d.C(t,n))};wt.prefetchDNS=function(t){typeof t=="string"&&It.d.D(t)};wt.preinit=function(t,n){if(typeof t=="string"&&n&&typeof n.as=="string"){var e=n.as,l=Oi(e,n.crossOrigin),a=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;e==="style"?It.d.S(t,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:l,integrity:a,fetchPriority:i}):e==="script"&&It.d.X(t,{crossOrigin:l,integrity:a,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};wt.preinitModule=function(t,n){if(typeof t=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var e=Oi(n.as,n.crossOrigin);It.d.M(t,{crossOrigin:e,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&It.d.M(t)};wt.preload=function(t,n){if(typeof t=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var e=n.as,l=Oi(e,n.crossOrigin);It.d.L(t,e,{crossOrigin:l,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};wt.preloadModule=function(t,n){if(typeof t=="string")if(n){var e=Oi(n.as,n.crossOrigin);It.d.m(t,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:e,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else It.d.m(t)};wt.requestFormReset=function(t){It.d.r(t)};wt.unstable_batchedUpdates=function(t,n){return t(n)};wt.useFormState=function(t,n,e){return Sa.H.useFormState(t,n,e)};wt.useFormStatus=function(){return Sa.H.useHostTransitionStatus()};wt.version="19.3.1"});var Ir=An((f2,Br)=>{"use strict";function Mr(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Mr)}catch(t){console.error(t)}}Mr(),Br.exports=wr()});var Uh=An(fc=>{"use strict";var bt=zr(),Sm=Ye(),fv=Ir();function b(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)n+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Um(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ci(t){for(var n=t,e=n;e&&!e.alternate;)n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function Tm(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Am(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Hr(t){if(ci(t)!==t)throw Error(b(188))}function sv(t){var n=t.alternate;if(!n){if(n=ci(t),n===null)throw Error(b(188));return n!==t?null:t}for(var e=t,l=n;;){var a=e.return;if(a===null)break;var i=a.alternate;if(i===null){if(l=a.return,l!==null){e=l;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===e)return Hr(a),t;if(i===l)return Hr(a),n;i=i.sibling}throw Error(b(188))}if(e.return!==l.return)e=a,l=i;else{for(var u=!1,c=a.child;c;){if(c===e){u=!0,e=a,l=i;break}if(c===l){u=!0,l=a,e=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===e){u=!0,e=i,l=a;break}if(c===l){u=!0,l=i,e=a;break}c=c.sibling}if(!u)throw Error(b(189))}}if(e.alternate!==l)throw Error(b(190))}if(e.tag!==3)throw Error(b(188));return e.stateNode.current===e?t:n}function xm(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=xm(t),n!==null)return n;t=t.sibling}return null}function Qt(t,n,e,l,a,i){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&e(t,l,a,i)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&Qt(t.child,n,e,l,a,i))return!0;t=t.sibling}return!1}function fl(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function kr(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function Nm(t){var n=[null,null],e=fl(t);return e===null||Em(n,t,e.child,{foundSelf:!1}),n}function Em(t,n,e,l){for(;e!==null;){if(e===n)l.foundSelf=!0;else if(e.tag===5||e.tag===27||e.tag===6){if(l.foundSelf)return t[1]=e,!0;t[0]=e}else if((e.tag!==22||e.memoizedState===null)&&Em(t,n,e.child,l))return!0;e=e.sibling}return!1}function gt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(b(559))}}var El=null,go=null;function rv(t,n,e){return t===e?!0:t===n?(El=t,!0):!1}function dv(t,n,e){return t===e?(go=t,!1):t===n?(go!==null&&(El=t),!0):!1}function qr(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function bo(t,n,e){for(var l=0,a=t;a;a=e(a))l++;a=0;for(var i=n;i;i=e(i))a++;for(;0<l-a;)t=e(t),l--;for(;0<a-l;)n=e(n),a--;for(;l--;){if(t===n||n!==null&&t===n.alternate)return t;t=e(t),n=e(n)}return null}var $=Object.assign,mv=Symbol.for("react.element"),zi=Symbol.for("react.transitional.element"),_a=Symbol.for("react.portal"),_l=Symbol.for("react.fragment"),_m=Symbol.for("react.strict_mode"),So=Symbol.for("react.profiler"),Om=Symbol.for("react.consumer"),Dn=Symbol.for("react.context"),Cf=Symbol.for("react.forward_ref"),Uo=Symbol.for("react.suspense"),To=Symbol.for("react.suspense_list"),Df=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),Ao=Symbol.for("react.activity"),pv=Symbol.for("react.legacy_hidden"),hv=Symbol.for("react.memo_cache_sentinel"),xo=Symbol.for("react.view_transition"),vv=Symbol.for("react.recoverable"),Yr=Symbol.iterator;function Ua(t){return t===null||typeof t!="object"?null:(t=Yr&&t[Yr]||t["@@iterator"],typeof t=="function"?t:null)}var yv=Symbol.for("react.client.reference");function No(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yv?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case _l:return"Fragment";case So:return"Profiler";case _m:return"StrictMode";case Uo:return"Suspense";case To:return"SuspenseList";case Ao:return"Activity";case xo:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case _a:return"Portal";case Dn:return t.displayName||"Context";case Om:return(t._context.displayName||"Context")+".Consumer";case Cf:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Df:return n=t.displayName||null,n!==null?n:No(t.type)||"Memo";case de:n=t._payload,t=t._init;try{return No(t(n))}catch{}}return null}var Oa=Array.isArray,D=Sm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=fv.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Je={pending:!1,data:null,method:null,action:null},Eo=[],Ol=-1;function qn(t){return{current:t}}function _t(t){0>Ol||(t.current=Eo[Ol],Eo[Ol]=null,Ol--)}function at(t,n){Ol++,Eo[Ol]=t.current,t.current=n}var In=qn(null),Qa=qn(null),Ue=qn(null),hu=qn(null);function vu(t,n){switch(at(Ue,n),at(Qa,t),at(In,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?$d(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=$d(n),t=Jp(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}_t(In),at(In,t)}function Wl(){_t(In),_t(Qa),_t(Ue)}function _o(t){var n=t.memoizedState;n!==null&&(aa._currentValue=n.memoizedState,at(hu,t)),n=In.current;var e=Jp(n,t.type);n!==e&&(at(Qa,t),at(In,e))}function yu(t){Qa.current===t&&(_t(In),_t(Qa)),hu.current===t&&(_t(hu),aa._currentValue=Je)}var jc,jr;function se(t){if(jc===void 0)try{throw Error()}catch(e){var n=e.stack.trim().match(/\n( *(at )?)/);jc=n&&n[1]||"",jr=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jc+t+jr}var Gc=!1;function Lc(t,n){if(!t||Gc)return"";Gc=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(n){var y=function(){throw Error()};if(Object.defineProperty(y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(y,[])}catch(U){var r=U}Reflect.construct(t,[],y)}else{try{y.call()}catch(U){r=U}y=!1;try{var h=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),y=!0,new t}finally{y&&(h!==void 0?Object.defineProperty(t.prototype,"props",h):delete t.prototype.props)}}}else{try{throw Error()}catch(U){r=U}(y=t())&&typeof y.catch=="function"&&y.catch(function(){})}}catch(U){if(U&&r&&typeof U.stack=="string")return[U.stack,r.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var o=u.split(`
`),f=c.split(`
`);for(a=l=0;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;for(;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;if(l===o.length||a===f.length)for(l=o.length-1,a=f.length-1;1<=l&&0<=a&&o[l]!==f[a];)a--;for(;1<=l&&0<=a;l--,a--)if(o[l]!==f[a]){if(l!==1||a!==1)do if(l--,a--,0>a||o[l]!==f[a]){var m=`
`+o[l].replace(" at new "," at ");return t.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",t.displayName)),m}while(1<=l&&0<=a);break}}}finally{Gc=!1,Error.prepareStackTrace=e}return(e=t?t.displayName||t.name:"")?se(e):""}function gv(t,n){switch(t.tag){case 26:case 27:case 5:return se(t.type);case 16:return se("Lazy");case 13:return t.child!==n&&n!==null?se("Suspense Fallback"):se("Suspense");case 19:return se("SuspenseList");case 0:case 15:return Lc(t.type,!1);case 11:return Lc(t.type.render,!1);case 1:return Lc(t.type,!0);case 31:return se("Activity");case 30:return se("ViewTransition");default:return""}}function Gr(t){try{var n="",e=null;do n+=gv(t,e),e=t,t=t.return;while(t);return n}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Oo=Object.prototype.hasOwnProperty,wf=bt.unstable_scheduleCallback,Rc=bt.unstable_cancelCallback,bv=bt.unstable_shouldYield,Sv=bt.unstable_requestPaint,Pt=bt.unstable_now,Uv=bt.unstable_getCurrentPriorityLevel,zm=bt.unstable_ImmediatePriority,Cm=bt.unstable_UserBlockingPriority,gu=bt.unstable_NormalPriority,Tv=bt.unstable_LowPriority,Dm=bt.unstable_IdlePriority,Av=bt.log,xv=bt.unstable_setDisableYieldValue,oi=null,$t=null;function he(t){if(typeof Av=="function"&&xv(t),$t&&typeof $t.setStrictMode=="function")try{$t.setStrictMode(oi,t)}catch{}}var tn=Math.clz32?Math.clz32:_v,Nv=Math.log,Ev=Math.LN2;function _v(t){return t>>>=0,t===0?32:31-(Nv(t)/Ev|0)|0}var Ci=256,Di=262144,wi=4194304;function Qe(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Xu(t,n,e){var l=t.pendingLanes;if(l===0)return 0;var a=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=l&134217727;return c!==0?(l=c&~i,l!==0?a=Qe(l):(u&=c,u!==0?a=Qe(u):e||(e=c&~t,e!==0&&(a=Qe(e))))):(c=l&~i,c!==0?a=Qe(c):u!==0?a=Qe(u):e||(e=l&~t,e!==0&&(a=Qe(e)))),a===0?0:n!==0&&n!==a&&(n&i)===0&&(i=a&-a,e=n&-n,i>=e||i===32&&(e&4194048)!==0)?n:a}function fi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function wm(t,n){(n&8)!==0&&(n|=n&32);var e=t.entangledLanes;if(e!==0)for(t=t.entanglements,e&=n;0<e;){var l=31-tn(e),a=1<<l;n|=t[l],e&=~a}return n}function Ov(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mm(){var t=wi;return wi<<=1,(wi&62914560)===0&&(wi=4194304),t}function Xc(t){for(var n=[],e=0;31>e;e++)n.push(t);return n}function si(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function zv(t,n,e,l,a,i){var u=t.pendingLanes;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=e,t.entangledLanes&=e,t.errorRecoveryDisabledLanes&=e,t.shellSuspendCounter=0;var c=t.entanglements,o=t.expirationTimes,f=t.hiddenUpdates;for(e=u&~e;0<e;){var m=31-tn(e),y=1<<m;c[m]=0,o[m]=-1;var r=f[m];if(r!==null)for(f[m]=null,m=0;m<r.length;m++){var h=r[m];h!==null&&(h.lane&=-536870913)}e&=~y}l!==0&&Bm(t,l,0),i!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~n))}function Bm(t,n,e){t.pendingLanes|=n,t.suspendedLanes&=~n;var l=31-tn(n);t.entangledLanes|=n,t.entanglements[l]=t.entanglements[l]|1073741824|e&261930}function Im(t,n){var e=t.entangledLanes|=n;for(t=t.entanglements;e;){var l=31-tn(e),a=1<<l;a&n|t[l]&n&&(t[l]|=n),e&=~a}}function Hm(t,n){var e=n&-n;return e=(e&42)!==0?1:Mf(e),(e&(t.suspendedLanes|n))!==0?0:e}function Mf(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Bf(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function km(){var t=X.p;return t!==0?t:(t=window.event,t===void 0?32:gh(t.type))}function Lr(t,n){var e=X.p;try{return X.p=t,n()}finally{X.p=e}}var ne=Math.random().toString(36).slice(2),Nt="__reactFiber$"+ne,Vt="__reactProps$"+ne,ca="__reactContainer$"+ne,Rr="__reactEvents$"+ne,Cv="__reactListeners$"+ne,Dv="__reactHandles$"+ne,Xr="__reactResources$"+ne,ri="__reactMarker$"+ne,bu="__reactLoad$"+ne;function Qu(t){delete t[Nt],delete t[Vt],delete t[Cv],delete t[Dv]}function We(t){var n;if(n=t[Nt])return n;for(var e=t.parentNode;e;){if(n=e[ca]||e[Nt]){if(e=n.alternate,n.child!==null||e!==null&&e.child!==null)for(t=cm(t);t!==null;){if(e=t[Nt])return e;t=cm(t)}return n}t=e,e=t.parentNode}return null}function oa(t){if(t=t[Nt]||t[ca]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function za(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(b(33))}function ql(t){var n=t[Xr];return n||(n=t[Xr]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Tt(t){t[ri]=!0}function qm(t){t[bu]=void 0}var Ym=new Set,jm={};function sl(t,n){Kl(t,n),Kl(t+"Capture",n)}function Kl(t,n){for(jm[t]=n,t=0;t<n.length;t++)Ym.add(n[t])}var wv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qr={},Vr={};function Mv(t){return Oo.call(Vr,t)?!0:Oo.call(Qr,t)?!1:wv.test(t)?Vr[t]=!0:(Qr[t]=!0,!1)}var G=!1;function Zr(){var t=G;return G=!1,t}function Ji(t,n,e){if(Mv(n))if(e===null)t.removeAttribute(n);else{switch(typeof e){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var l=n.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,e)}}function Mi(t,n,e){if(e===null)t.removeAttribute(n);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,e)}}function Rn(t,n,e,l){if(l===null)t.removeAttribute(e);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttributeNS(n,e,l)}}function Wt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Gm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Bv(t,n,e){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,i=l.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return a.call(this)},set:function(u){e=""+u,i.call(this,u)}}),Object.defineProperty(t,n,{enumerable:l.enumerable}),{getValue:function(){return e},setValue:function(u){e=""+u},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function zo(t){if(!t._valueTracker){var n=Gm(t)?"checked":"value";t._valueTracker=Bv(t,n,""+t[n])}}function Lm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var e=n.getValue(),l="";return t&&(l=Gm(t)?t.checked?"true":"false":t.value),t=l,t!==e?(n.setValue(t),!0):!1}var Iv=/[\n"\\]/g;function sn(t){return t.replace(Iv,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Co(t,n,e,l,a,i,u,c){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),n!=null?u==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Wt(n)):t.value!==""+Wt(n)&&(t.value=""+Wt(n)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),n!=null?u==="number"&&t.value==n?Qc(t,Wt(t.value)):Qc(t,Wt(n)):e!=null?Qc(t,Wt(e)):l!=null&&t.removeAttribute("value"),a==null&&i!=null&&(t.defaultChecked=!!i),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+Wt(c):t.removeAttribute("name")}function Rm(t,n,e,l,a,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),n!=null||e!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){zo(t);return}e=e!=null?""+Wt(e):"",n=n!=null?""+Wt(n):e,c||n===t.value||(t.value=n),t.defaultValue=n}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=c?t.checked:!!l,t.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),zo(t)}function Qc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Yl(t,n,e,l){if(t=t.options,n){n={};for(var a=0;a<e.length;a++)n["$"+e[a]]=!0;for(e=0;e<t.length;e++)a=n.hasOwnProperty("$"+t[e].value),t[e].selected!==a&&(t[e].selected=a),a&&l&&(t[e].defaultSelected=!0)}else{for(e=""+Wt(e),n=null,a=0;a<t.length;a++){if(t[a].value===e){t[a].selected=!0,l&&(t[a].defaultSelected=!0);return}n!==null||t[a].disabled||(n=t[a])}n!==null&&(n.selected=!0)}}function Xm(t,n,e){if(n!=null&&(n=""+Wt(n),n!==t.value&&(t.value=n),e==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=e!=null?""+Wt(e):""}function Qm(t,n,e,l){if(n==null){if(l!=null){if(e!=null)throw Error(b(92));if(Oa(l)){if(1<l.length)throw Error(b(93));l=l[0]}e=l}e==null&&(e=""),n=e}e=Wt(n),t.defaultValue=e,l=t.textContent,l===e&&l!==""&&l!==null&&(t.value=l),zo(t)}function Jl(t,n){if(n){var e=t.firstChild;if(e&&e===t.lastChild&&e.nodeType===3){e.nodeValue=n;return}}t.textContent=n}var Hv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Wr(t,n,e){var l=n.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?l?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":l?t.setProperty(n,e):typeof e!="number"||e===0||Hv.has(n)?n==="float"?t.cssFloat=e:t[n]=(""+e).trim():t[n]=e+"px"}function Vm(t,n,e){if(n!=null&&typeof n!="object")throw Error(b(62));if(t=t.style,e!=null){for(var l in e)!e.hasOwnProperty(l)||n!=null&&n.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",G=!0);for(var a in n)l=n[a],n.hasOwnProperty(a)&&e[a]!==l&&(Wr(t,a,l),G=!0)}else for(var i in n)n.hasOwnProperty(i)&&Wr(t,i,n[i])}function If(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),qv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fi(t){return qv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function wn(){}var Do=null;function Hf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var zl=null,jl=null;function Kr(t){var n=oa(t);if(n&&(t=n.stateNode)){var e=t[Vt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Co(t,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),n=e.name,e.type==="radio"&&n!=null){for(e=t;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+sn(""+n)+'"][type="radio"]'),n=0;n<e.length;n++){var l=e[n];if(l!==t&&l.form===t.form){var a=l[Vt]||null;if(!a)throw Error(b(90));Co(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(n=0;n<e.length;n++)l=e[n],l.form===t.form&&Lm(l)}break t;case"textarea":Xm(t,e.value,e.defaultValue);break t;case"select":n=e.value,n!=null&&Yl(t,!!e.multiple,n,!1)}}}var Vc=!1;function Zm(t,n,e){if(Vc)return t(n,e);Vc=!0;try{var l=t(n);return l}finally{if(Vc=!1,(zl!==null||jl!==null)&&(ic(),zl&&(n=zl,t=jl,jl=zl=null,Kr(n),t)))for(n=0;n<t.length;n++)Kr(t[n])}}function Va(t,n){var e=t.stateNode;if(e===null)return null;var l=e[Vt]||null;if(l===null)return null;e=l[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(e&&typeof e!="function")throw Error(b(231,n,typeof e));return e}var Kn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wo=!1;if(Kn)try{Sl={},Object.defineProperty(Sl,"passive",{get:function(){wo=!0}}),window.addEventListener("test",Sl,Sl),window.removeEventListener("test",Sl,Sl)}catch{wo=!1}var Sl,ve=null,kf=null,Pi=null;function Wm(){if(Pi)return Pi;var t,n=kf,e=n.length,l,a="value"in ve?ve.value:ve.textContent,i=a.length;for(t=0;t<e&&n[t]===a[t];t++);var u=e-t;for(l=1;l<=u&&n[e-l]===a[i-l];l++);return Pi=a.slice(t,1<l?1-l:void 0)}function $i(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Bi(){return!0}function Jr(){return!1}function Yt(t){function n(e,l,a,i,u){this._reactName=e,this._targetInst=a,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(e=t[c],this[c]=e?e(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Bi:Jr,this.isPropagationStopped=Jr,this}return $(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=Bi)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=Bi)},persist:function(){},isPersistent:Bi}),n}var He={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vu=Yt(He),di=$({},He,{view:0,detail:0}),Yv=Yt(di),Zc,Wc,Ta,Zu=$({},di,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ta&&(Ta&&t.type==="mousemove"?(Zc=t.screenX-Ta.screenX,Wc=t.screenY-Ta.screenY):Wc=Zc=0,Ta=t),Zc)},movementY:function(t){return"movementY"in t?t.movementY:Wc}}),Fr=Yt(Zu),jv=$({},Zu,{dataTransfer:0}),Gv=Yt(jv),Lv=$({},di,{relatedTarget:0}),Kc=Yt(Lv),Rv=$({},He,{animationName:0,elapsedTime:0,pseudoElement:0}),Xv=Yt(Rv),Qv=$({},He,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Vv=Yt(Qv),Zv=$({},He,{data:0}),Pr=Yt(Zv),Wv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Kv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Fv(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Jv[t])?!!n[t]:!1}function qf(){return Fv}var Pv=$({},di,{key:function(t){if(t.key){var n=Wv[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=$i(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Kv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qf,charCode:function(t){return t.type==="keypress"?$i(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?$i(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),$v=Yt(Pv),ty=$({},Zu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$r=Yt(ty),ny=$({},He,{submitter:0}),ey=Yt(ny),ly=$({},di,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qf}),ay=Yt(ly),iy=$({},He,{propertyName:0,elapsedTime:0,pseudoElement:0}),uy=Yt(iy),cy=$({},Zu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),oy=Yt(cy),fy=$({},He,{newState:0,oldState:0,source:0}),sy=Yt(fy),ry=[9,13,27,32],Yf=Kn&&"CompositionEvent"in window,wa=null;Kn&&"documentMode"in document&&(wa=document.documentMode);var dy=Kn&&"TextEvent"in window&&!wa,Km=Kn&&(!Yf||wa&&8<wa&&11>=wa),td=" ",nd=!1;function Jm(t,n){switch(t){case"keyup":return ry.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Cl=!1;function my(t,n){switch(t){case"compositionend":return Fm(n);case"keypress":return n.which!==32?null:(nd=!0,td);case"textInput":return t=n.data,t===td&&nd?null:t;default:return null}}function py(t,n){if(Cl)return t==="compositionend"||!Yf&&Jm(t,n)?(t=Wm(),Pi=kf=ve=null,Cl=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Km&&n.locale!=="ko"?null:n.data;default:return null}}var hy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ed(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!hy[t.type]:n==="textarea"}function Pm(t,n,e,l){zl?jl?jl.push(l):jl=[l]:zl=l,n=Gu(n,"onChange"),0<n.length&&(e=new Vu("onChange","change",null,e,l),t.push({event:e,listeners:n}))}var Ma=null,Za=null;function vy(t){Zp(t,0)}function Wu(t){var n=za(t);if(Lm(n))return t}function ld(t,n){if(t==="change")return n}var $m=!1;Kn&&(Kn?(Hi="oninput"in document,Hi||(Jc=document.createElement("div"),Jc.setAttribute("oninput","return;"),Hi=typeof Jc.oninput=="function"),Ii=Hi):Ii=!1,$m=Ii&&(!document.documentMode||9<document.documentMode));var Ii,Hi,Jc;function ad(){Ma&&(Ma.detachEvent("onpropertychange",t0),Za=Ma=null)}function t0(t){if(t.propertyName==="value"&&Wu(Za)){var n=[];Pm(n,Za,t,Hf(t)),Zm(vy,n)}}function yy(t,n,e){t==="focusin"?(ad(),Ma=n,Za=e,Ma.attachEvent("onpropertychange",t0)):t==="focusout"&&ad()}function gy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wu(Za)}function by(t,n){if(t==="click")return Wu(n)}function Sy(t,n){if(t==="input"||t==="change")return Wu(n)}function Uy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var en=typeof Object.is=="function"?Object.is:Uy;function Wa(t,n){if(en(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var e=Object.keys(t),l=Object.keys(n);if(e.length!==l.length)return!1;for(l=0;l<e.length;l++){var a=e[l];if(!Oo.call(n,a)||!en(t[a],n[a]))return!1}return!0}function Mo(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function id(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ud(t,n){var e=id(t);t=0;for(var l;e;){if(e.nodeType===3){if(l=t+e.textContent.length,t<=n&&l>=n)return{node:e,offset:n-t};t=l}t:{for(;e;){if(e.nextSibling){e=e.nextSibling;break t}e=e.parentNode}e=void 0}e=id(e)}}function n0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?n0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function e0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Mo(t.document);n instanceof t.HTMLIFrameElement;){try{var e=typeof n.contentWindow.location.href=="string"}catch{e=!1}if(e)t=n.contentWindow;else break;n=Mo(t.document)}return n}function jf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ty=Kn&&"documentMode"in document&&11>=document.documentMode,Dl=null,Bo=null,Ba=null,Io=!1;function cd(t,n,e){var l=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;Io||Dl==null||Dl!==Mo(l)||(l=Dl,"selectionStart"in l&&jf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ba&&Wa(Ba,l)||(Ba=l,l=Gu(Bo,"onSelect"),0<l.length&&(n=new Vu("onSelect","select",null,n,e),t.push({event:n,listeners:l}),n.target=Dl)))}function Re(t,n){var e={};return e[t.toLowerCase()]=n.toLowerCase(),e["Webkit"+t]="webkit"+n,e["Moz"+t]="moz"+n,e}var wl={animationend:Re("Animation","AnimationEnd"),animationiteration:Re("Animation","AnimationIteration"),animationstart:Re("Animation","AnimationStart"),transitionrun:Re("Transition","TransitionRun"),transitionstart:Re("Transition","TransitionStart"),transitioncancel:Re("Transition","TransitionCancel"),transitionend:Re("Transition","TransitionEnd")},Fc={},l0={};Kn&&(l0=document.createElement("div").style,"AnimationEvent"in window||(delete wl.animationend.animation,delete wl.animationiteration.animation,delete wl.animationstart.animation),"TransitionEvent"in window||delete wl.transitionend.transition);function rl(t){if(Fc[t])return Fc[t];if(!wl[t])return t;var n=wl[t],e;for(e in n)if(n.hasOwnProperty(e)&&e in l0)return Fc[t]=n[e];return t}var a0=rl("animationend"),i0=rl("animationiteration"),u0=rl("animationstart"),Ay=rl("transitionrun"),xy=rl("transitionstart"),Ny=rl("transitioncancel"),c0=rl("transitionend"),o0=new Map,Ho="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ho.push("scrollEnd");function Un(t,n){o0.set(t,n),sl(n,[t])}var Ey=0;function Jn(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Sn.identifierPrefix;var e=Ey++;return t="_"+t+"t_"+e.toString(32)+"_",n.autoName=t}function od(t){if(t==null||typeof t=="string")return t;var n=null,e=Zl;if(e!==null)for(var l=0;l<e.length;l++){var a=t[e[l]];if(a!=null){if(a==="none")return"none";n=n==null?a:n+(" "+a)}}return n??t.default}function ee(t,n){return t=od(t),n=od(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Su=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},cn=[],Ml=0,Gf=0;function Ku(){for(var t=Ml,n=Gf=Ml=0;n<t;){var e=cn[n];cn[n++]=null;var l=cn[n];cn[n++]=null;var a=cn[n];cn[n++]=null;var i=cn[n];if(cn[n++]=null,l!==null&&a!==null){var u=l.pending;u===null?a.next=a:(a.next=u.next,u.next=a),l.pending=a}i!==0&&f0(e,a,i)}}function Ju(t,n,e,l){cn[Ml++]=t,cn[Ml++]=n,cn[Ml++]=e,cn[Ml++]=l,Gf|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function Lf(t,n,e,l){return Ju(t,n,e,l),Uu(t)}function dl(t,n){return Ju(t,null,null,n),Uu(t)}function f0(t,n,e){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e);for(var a=!1,i=t.return;i!==null;)i.childLanes|=e,l=i.alternate,l!==null&&(l.childLanes|=e),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(a=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,a&&n!==null&&(a=31-tn(e),t=i.hiddenUpdates,l=t[a],l===null?t[a]=[n]:l.push(n),n.lane=e|536870912),i):null}function Uu(t){if(50<Xa)throw Xa=0,fu=null,Error(b(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Bl={};function _y(t,n,e,l){this.tag=t,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Rt(t,n,e,l){return new _y(t,n,e,l)}function Rf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Zn(t,n){var e=t.alternate;return e===null?(e=Rt(t.tag,n,t.key,t.mode),e.elementType=t.elementType,e.type=t.type,e.stateNode=t.stateNode,e.alternate=t,t.alternate=e):(e.pendingProps=n,e.type=t.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=t.flags&1206910976,e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},e.sibling=t.sibling,e.index=t.index,e.ref=t.ref,e.refCleanup=t.refCleanup,e}function s0(t,n){t.flags&=1206910978;var e=t.alternate;return e===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,t.type=e.type,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function tu(t,n,e,l,a,i){var u=0;if(l=t,typeof l=="function")Rf(l)&&(u=1);else if(typeof l=="string")u=$g(t,e,In.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(l){case Ao:return t=Rt(31,e,n,a),t.elementType=Ao,t.lanes=i,t;case _l:return Fe(e.children,a,i,n);case _m:u=8,a|=24;break;case So:return t=Rt(12,e,n,a|2),t.elementType=So,t.lanes=i,t;case Uo:return t=Rt(13,e,n,a),t.elementType=Uo,t.lanes=i,t;case To:return t=Rt(19,e,n,a),t.elementType=To,t.lanes=i,t;case pv:case xo:return t=a|32,t=Rt(30,e,n,t),t.elementType=xo,t.lanes=i,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Dn:u=10;break t;case Om:u=9;break t;case Cf:u=11;break t;case Df:u=14;break t;case de:u=16,l=null;break t}u=29,e=Error(b(130,t===null?"null":typeof t,"")),l=null}return n=Rt(u,e,n,a),n.elementType=t,n.type=l,n.lanes=i,n}function Fe(t,n,e,l){return t=Rt(7,t,l,n),t.lanes=e,t}function Pc(t,n,e){return t=Rt(6,t,null,n),t.lanes=e,t}function r0(t){var n=Rt(18,null,null,0);return n.stateNode=t,n}function $c(t,n,e){return n=Rt(4,t.children!==null?t.children:[],t.key,n),n.lanes=e,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var fd=new WeakMap;function rn(t,n){if(typeof t=="object"&&t!==null){var e=fd.get(t);return e!==void 0?e:(n={value:t,source:n,stack:Gr(n)},fd.set(t,n),n)}return{value:t,source:n,stack:Gr(n)}}var Il=[],Hl=0,Tu=null,Ka=0,on=[],fn=0,De=null,Mn=1,Bn="";function Qn(t,n){Il[Hl++]=Ka,Il[Hl++]=Tu,Tu=t,Ka=n}function d0(t,n,e){on[fn++]=Mn,on[fn++]=Bn,on[fn++]=De,De=t;var l=Mn;t=Bn;var a=32-tn(l)-1;l&=~(1<<a),e+=1;var i=32-tn(n)+a;if(30<i){var u=a-a%5;i=(l&(1<<u)-1).toString(32),l>>=u,a-=u,Mn=1<<32-tn(n)+a|e<<a|l,Bn=i+t}else Mn=1<<i|e<<a|l,Bn=t}function Fu(t){t.return!==null&&(Qn(t,1),d0(t,1,0))}function Xf(t){for(;t===Tu;)Tu=Il[--Hl],Il[Hl]=null,Ka=Il[--Hl],Il[Hl]=null;for(;t===De;)De=on[--fn],on[fn]=null,Bn=on[--fn],on[fn]=null,Mn=on[--fn],on[fn]=null}function m0(t,n){on[fn++]=Mn,on[fn++]=Bn,on[fn++]=De,Mn=n.id,Bn=n.overflow,De=t}var At=null,lt=null,H=!1,Te=null,dn=!1,ko=Error(b(519));function we(t){var n=Error(b(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ja(rn(n,t)),ko}function sd(t){var n=t.stateNode,e=t.type,l=t.memoizedProps;switch(n[Nt]=t,n[Vt]=l,e){case"dialog":k("cancel",n),k("close",n);break;case"iframe":case"object":case"embed":k("load",n);break;case"video":case"audio":for(e=0;e<ti.length;e++)k(ti[e],n);break;case"source":k("error",n);break;case"img":case"image":case"link":k("error",n),k("load",n);break;case"details":k("toggle",n);break;case"input":k("invalid",n),Rm(n,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":k("invalid",n);break;case"textarea":k("invalid",n),Qm(n,l.value,l.defaultValue,l.children)}e=l.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||n.textContent===""+e||l.suppressHydrationWarning===!0||Kp(n.textContent,e)?(l.popover!=null&&(k("beforetoggle",n),k("toggle",n)),l.onScroll!=null&&k("scroll",n),l.onScrollEnd!=null&&k("scrollend",n),l.onClick!=null&&(n.onclick=wn),n=!0):n=!1,n||we(t,!0)}function Au(t){for(At=t.return;At;)switch(At.tag){case 5:case 31:case 13:dn=!1;return;case 27:case 3:dn=!0;return;default:At=At.return}}function Ul(t){if(t!==At)return!1;if(!H)return Au(t),H=!0,!1;var n=t.tag,e;if((e=n!==3&&n!==27)&&((e=n===5)&&(e=t.type,e=!(e!=="form"&&e!=="button")||Tf(t.type,t.memoizedProps)),e=!e),e&&lt&&we(t),Au(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(b(317));lt=um(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(b(317));lt=um(t)}else n===27?(n=lt,ke(t.type)?(t=Ef,Ef=null,lt=t):lt=n):lt=At?mn(t.stateNode.nextSibling):null;return!0}function nl(){lt=At=null,H=!1}function to(){var t=Te;return t!==null&&(Gt===null?Gt=t:Gt.push.apply(Gt,t),Te=null),t}function Ja(t){Te===null?Te=[t]:Te.push(t)}var qo=qn(null),ml=null,Vn=null;function ye(t,n,e){at(qo,n._currentValue),n._currentValue=e}function Wn(t){t._currentValue=qo.current,_t(qo)}function nu(t,n,e){for(;t!==null;){var l=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,l!==null&&(l.childLanes|=n)):l!==null&&(l.childLanes&n)!==n&&(l.childLanes|=n),t===e)break;t=t.return}}function Yo(t,n,e,l){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var i=a.dependencies;if(i!==null){var u=a.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=a;for(var o=0;o<n.length;o++)if(c.context===n[o]){i.lanes|=e,c=i.alternate,c!==null&&(c.lanes|=e),nu(i.return,e,t),l||(u=null);break t}i=c.next}}else if(a.tag===18){if(u=a.return,u===null)throw Error(b(341));u.lanes|=e,i=u.alternate,i!==null&&(i.lanes|=e),nu(u,e,t),u=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=e,u=a.alternate,u!==null&&(u.lanes|=e),nu(a.return,e,t),u=a.child,u=u!==null?u.sibling:null):u=a.child;if(u!==null)u.return=a;else for(u=a;u!==null;){if(u===t){u=null;break}if(a=u.sibling,a!==null){a.return=u.return,u=a;break}u=u.return}a=u}}function el(t,n,e,l){t=null;for(var a=n,i=!1;a!==null;){if(!i){if((a.flags&524288)!==0)i=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var u=a.alternate;if(u===null)throw Error(b(387));if(u=u.memoizedProps,u!==null){var c=a.type;en(a.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(a===hu.current){if(u=a.alternate,u===null)throw Error(b(387));u.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(aa):t=[aa])}a=a.return}return t!==null&&Yo(n,t,e,l),n.flags|=262144,t!==null}function xu(t){for(t=t.firstContext;t!==null;){if(!en(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ll(t){ml=t,Vn=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Et(t){return p0(ml,t)}function ki(t,n){return ml===null&&ll(t),p0(t,n)}function p0(t,n){var e=n._currentValue;if(n={context:n,memoizedValue:e,next:null},Vn===null){if(t===null)throw Error(b(308));Vn=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Vn=Vn.next=n;return e}var Oy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(e,l){t.push(l)}};this.abort=function(){n.aborted=!0,t.forEach(function(e){return e()})}},zy=bt.unstable_scheduleCallback,Cy=bt.unstable_NormalPriority,ht={$$typeof:Dn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Qf(){return{controller:new Oy,data:new Map,refCount:0}}function mi(t){t.refCount--,t.refCount===0&&zy(Cy,function(){t.controller.abort()})}function rd(t,n){if((t.pendingLanes&4194048)!==0){var e=t.transitionTypes;for(e===null&&(e=t.transitionTypes=[]),t=0;t<n.length;t++){var l=n[t];e.indexOf(l)===-1&&e.push(l)}}}var Ca=null;function Dy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ia=null,jo=0,al=0,Gl=null;function wy(t,n){if(Ia===null){var e=Ia=[];jo=0,al=bs(),Gl={status:"pending",value:void 0,then:function(l){e.push(l)}}}return jo++,n.then(dd,dd),n}function dd(){if(--jo===0&&(Ca=null,Ia!==null)){Gl!==null&&(Gl.status="fulfilled");var t=Ia;Ia=null,al=0,Gl=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function My(t,n){var e=[],l={status:"pending",value:null,reason:null,then:function(a){e.push(a)}};return t.then(function(){l.status="fulfilled",l.value=n;for(var a=0;a<e.length;a++)(0,e[a])(n)},function(a){for(l.status="rejected",l.reason=a,a=0;a<e.length;a++)(0,e[a])(void 0)}),l}var md=D.S;D.S=function(t,n){if(wp=Pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&wy(t,n),Ca!==null)for(var e=na;e!==null;)rd(e,Ca),e=e.next;if(e=t.types,e!==null){for(var l=na;l!==null;)rd(l,e),l=l.next;if(al!==0){l=Ca,l===null&&(l=Ca=[]);for(var a=0;a<e.length;a++){var i=e[a];l.indexOf(i)===-1&&l.push(i)}}}md!==null&&md(t,n)};var Pe=qn(null);function Vf(){var t=Pe.current;return t!==null?t:P.pooledCache}function eu(t,n){n===null?at(Pe,Pe.current):at(Pe,n.pool)}function h0(){var t=Vf();return t===null?null:{parent:ht._currentValue,pool:t}}var fa=Error(b(460)),Zf=Error(b(474)),Pu=Error(b(542)),Nu={then:function(){}};function pd(t){return t=t.status,t==="fulfilled"||t==="rejected"}function v0(t,n,e){switch(e=t[e],e===void 0?t.push(n):e!==n&&(n.then(wn,wn),n=e),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,vd(t),t===void 0&&!("reason"in n)?Error(b(600)):t;default:if(typeof n.status=="string")n.then(wn,wn);else{if(t=P,t!==null&&100<t.shellSuspendCounter)throw Error(b(482));t=n,t.status="pending",t.then(function(l){if(n.status==="pending"){var a=n;a.status="fulfilled",a.value=l}},function(l){if(n.status==="pending"){var a=n;a.status="rejected",a.reason=l}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,vd(t),t}throw $e=n,fa}}function Ve(t){try{var n=t._init;return n(t._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?($e=e,fa):e}}var $e=null;function hd(){if($e===null)throw Error(b(459));var t=$e;return $e=null,t}function vd(t){if(t===fa||t===Pu)throw Error(b(483))}var Ll=null,Fa=0;function qi(t){var n=Fa;return Fa+=1,Ll===null&&(Ll=[]),v0(Ll,t,n)}function fe(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Yi(t,n){throw n.$$typeof===mv?Error(b(525)):(t=Object.prototype.toString.call(n),Error(b(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function y0(t){function n(p,d){if(t){var v=p.deletions;v===null?(p.deletions=[d],p.flags|=16):v.push(d)}}function e(p,d){if(!t)return null;for(;d!==null;)n(p,d),d=d.sibling;return null}function l(p){for(var d=new Map;p!==null;)p.key===null?d.set(p.index,p):d.set(p.key,p),p=p.sibling;return d}function a(p,d){return p=Zn(p,d),p.index=0,p.sibling=null,p}function i(p,d,v){return p.index=v,t?(v=p.alternate,v!==null?(v=v.index,v<d?(p.flags|=2,d):v):(p.flags|=134217730,d)):(p.flags|=1048576,d)}function u(p){return t&&p.alternate===null&&(p.flags|=134217730),p}function c(p,d,v,g){return d===null||d.tag!==6?(d=Pc(v,p.mode,g),d.return=p,d):(d=a(d,v),d.return=p,d)}function o(p,d,v,g){var A=v.type;return A===_l?(p=m(p,d,v.props.children,g,v.key),fe(p,v),p):d!==null&&(d.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===de&&Ve(A)===d.type)?(d=a(d,v.props),fe(d,v),d.return=p,d):(d=tu(v.type,v.key,v.props,null,p.mode,g),fe(d,v),d.return=p,d)}function f(p,d,v,g){return d===null||d.tag!==4||d.stateNode.containerInfo!==v.containerInfo||d.stateNode.implementation!==v.implementation?(d=$c(v,p.mode,g),d.return=p,d):(d=a(d,v.children||[]),d.return=p,d)}function m(p,d,v,g,A){return d===null||d.tag!==7?(d=Fe(v,p.mode,g,A),d.return=p,d):(d=a(d,v),d.return=p,d)}function y(p,d,v){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=Pc(""+d,p.mode,v),d.return=p,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case zi:return v=tu(d.type,d.key,d.props,null,p.mode,v),fe(v,d),v.return=p,v;case _a:return d=$c(d,p.mode,v),d.return=p,d;case de:return d=Ve(d),y(p,d,v)}if(Oa(d)||Ua(d))return d=Fe(d,p.mode,v,null),d.return=p,d;if(typeof d.then=="function")return y(p,qi(d),v);if(d.$$typeof===Dn)return y(p,ki(p,d),v);Yi(p,d)}return null}function r(p,d,v,g){var A=d!==null?d.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return A!==null?null:c(p,d,""+v,g);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case zi:return v.key===A?o(p,d,v,g):null;case _a:return v.key===A?f(p,d,v,g):null;case de:return v=Ve(v),r(p,d,v,g)}if(Oa(v)||Ua(v))return A!==null?null:m(p,d,v,g,null);if(typeof v.then=="function")return r(p,d,qi(v),g);if(v.$$typeof===Dn)return r(p,d,ki(p,v),g);Yi(p,v)}return null}function h(p,d,v,g,A){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return p=p.get(v)||null,c(d,p,""+g,A);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case zi:return p=p.get(g.key===null?v:g.key)||null,o(d,p,g,A);case _a:return p=p.get(g.key===null?v:g.key)||null,f(d,p,g,A);case de:return g=Ve(g),h(p,d,v,g,A)}if(Oa(g)||Ua(g))return p=p.get(v)||null,m(d,p,g,A,null);if(typeof g.then=="function")return h(p,d,v,qi(g),A);if(g.$$typeof===Dn)return h(p,d,v,ki(d,g),A);Yi(d,g)}return null}function U(p,d,v,g){for(var A=null,C=null,x=d,E=d=0,J=null;x!==null&&E<v.length;E++){x.index>E?(J=x,x=null):J=x.sibling;var w=r(p,x,v[E],g);if(w===null){x===null&&(x=J);break}t&&x&&w.alternate===null&&n(p,x),d=i(w,d,E),C===null?A=w:C.sibling=w,C=w,x=J}if(E===v.length)return e(p,x),H&&Qn(p,E),A;if(x===null){for(;E<v.length;E++)x=y(p,v[E],g),x!==null&&(d=i(x,d,E),C===null?A=x:C.sibling=x,C=x);return H&&Qn(p,E),A}for(x=l(x);E<v.length;E++)J=h(x,p,E,v[E],g),J!==null&&(t&&(w=J.alternate,w!==null&&x.delete(w.key===null?E:w.key)),d=i(J,d,E),C===null?A=J:C.sibling=J,C=J);return t&&x.forEach(function(rt){return n(p,rt)}),H&&Qn(p,E),A}function T(p,d,v,g){if(v==null)throw Error(b(151));for(var A=null,C=null,x=d,E=d=0,J=null,w=v.next();x!==null&&!w.done;E++,w=v.next()){x.index>E?(J=x,x=null):J=x.sibling;var rt=r(p,x,w.value,g);if(rt===null){x===null&&(x=J);break}t&&x&&rt.alternate===null&&n(p,x),d=i(rt,d,E),C===null?A=rt:C.sibling=rt,C=rt,x=J}if(w.done)return e(p,x),H&&Qn(p,E),A;if(x===null){for(;!w.done;E++,w=v.next())w=y(p,w.value,g),w!==null&&(d=i(w,d,E),C===null?A=w:C.sibling=w,C=w);return H&&Qn(p,E),A}for(x=l(x);!w.done;E++,w=v.next())w=h(x,p,E,w.value,g),w!==null&&(t&&(J=w.alternate,J!==null&&x.delete(J.key===null?E:J.key)),d=i(w,d,E),C===null?A=w:C.sibling=w,C=w);return t&&x.forEach(function(hl){return n(p,hl)}),H&&Qn(p,E),A}function O(p,d,v,g){if(typeof v=="object"&&v!==null&&v.type===_l&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case zi:t:{for(var A=v.key;d!==null;){if(d.key===A){if(A=v.type,A===_l){if(d.tag===7){e(p,d.sibling),g=a(d,v.props.children),fe(g,v),g.return=p,p=g;break t}}else if(d.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===de&&Ve(A)===d.type){e(p,d.sibling),g=a(d,v.props),fe(g,v),g.return=p,p=g;break t}e(p,d);break}else n(p,d);d=d.sibling}v.type===_l?(g=Fe(v.props.children,p.mode,g,v.key),fe(g,v),g.return=p,p=g):(g=tu(v.type,v.key,v.props,null,p.mode,g),fe(g,v),g.return=p,p=g)}return u(p);case _a:t:{for(A=v.key;d!==null;){if(d.key===A)if(d.tag===4&&d.stateNode.containerInfo===v.containerInfo&&d.stateNode.implementation===v.implementation){e(p,d.sibling),g=a(d,v.children||[]),g.return=p,p=g;break t}else{e(p,d);break}else n(p,d);d=d.sibling}g=$c(v,p.mode,g),g.return=p,p=g}return u(p);case de:return v=Ve(v),O(p,d,v,g)}if(Oa(v))return U(p,d,v,g);if(Ua(v)){if(A=Ua(v),typeof A!="function")throw Error(b(150));return v=A.call(v),T(p,d,v,g)}if(typeof v.then=="function")return O(p,d,qi(v),g);if(v.$$typeof===Dn)return O(p,d,ki(p,v),g);Yi(p,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,d!==null&&d.tag===6?(e(p,d.sibling),g=a(d,v),g.return=p,p=g):(e(p,d),g=Pc(v,p.mode,g),g.return=p,p=g),u(p)):e(p,d)}return function(p,d,v,g){try{Fa=0;var A=O(p,d,v,g);return Ll=null,A}catch(x){if(x===fa||x===Pu)throw x;var C=Rt(29,x,null,p.mode);return C.lanes=g,C.return=p,C}}}var il=y0(!0),g0=y0(!1),me=!1;function Wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Go(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ae(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function xe(t,n,e){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(R&2)!==0){var a=l.pending;return a===null?n.next=n:(n.next=a.next,a.next=n),l.pending=n,n=Uu(t),f0(t,null,e),n}return Ju(t,l,n,e),Uu(t)}function Ha(t,n,e){if(n=n.updateQueue,n!==null&&(n=n.shared,(e&4194048)!==0)){var l=n.lanes;l&=t.pendingLanes,e|=l,n.lanes=e,Im(t,e)}}function no(t,n){var e=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,e===l)){var a=null,i=null;if(e=e.firstBaseUpdate,e!==null){do{var u={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};i===null?a=i=u:i=i.next=u,e=e.next}while(e!==null);i===null?a=i=n:i=i.next=n}else a=i=n;e={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},t.updateQueue=e;return}t=e.lastBaseUpdate,t===null?e.firstBaseUpdate=n:t.next=n,e.lastBaseUpdate=n}var Lo=!1;function ka(){if(Lo){var t=Gl;if(t!==null)throw t}}function qa(t,n,e,l){Lo=!1;var a=t.updateQueue;me=!1;var i=a.firstBaseUpdate,u=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var o=c,f=o.next;o.next=null,u===null?i=f:u.next=f,u=o;var m=t.alternate;m!==null&&(m=m.updateQueue,c=m.lastBaseUpdate,c!==u&&(c===null?m.firstBaseUpdate=f:c.next=f,m.lastBaseUpdate=o))}if(i!==null){var y=a.baseState;u=0,m=f=o=null,c=i;do{var r=c.lane&-536870913,h=r!==c.lane;if(h?(Y&r)===r:(l&r)===r){r!==0&&r===al&&(Lo=!0),m!==null&&(m=m.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var U=t,T=c;r=n;var O=e;switch(T.tag){case 1:if(U=T.payload,typeof U=="function"){y=U.call(O,y,r);break t}y=U;break t;case 3:U.flags=U.flags&-65537|128;case 0:if(U=T.payload,r=typeof U=="function"?U.call(O,y,r):U,r==null)break t;y=$({},y,r);break t;case 2:me=!0}}r=c.callback,r!==null&&(t.flags|=64,h&&(t.flags|=8192),h=a.callbacks,h===null?a.callbacks=[r]:h.push(r))}else h={lane:r,tag:c.tag,payload:c.payload,callback:c.callback,next:null},m===null?(f=m=h,o=y):m=m.next=h,u|=r;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;h=c,c=h.next,h.next=null,a.lastBaseUpdate=h,a.shared.pending=null}}while(!0);m===null&&(o=y),a.baseState=o,a.firstBaseUpdate=f,a.lastBaseUpdate=m,i===null&&(a.shared.lanes=0),Ie|=u,t.lanes=u,t.memoizedState=y}}function b0(t,n){if(typeof t!="function")throw Error(b(191,t));t.call(n)}function S0(t,n){var e=t.callbacks;if(e!==null)for(t.callbacks=null,t=0;t<e.length;t++)b0(e[t],n)}var Me=qn(null),Eu=qn(0);function yd(t,n){t=te,at(Eu,t),at(Me,n),te=t|n.baseLanes}function Ro(){at(Eu,te),at(Me,Me.current)}function Kf(){te=Eu.current,_t(Me),_t(Eu)}var Ct=qn(null),Mt=null;function Ne(t){var n=t.alternate;at(Ot,Ot.current&1),at(Ct,t),Mt===null&&(n===null||Me.current!==null||n.memoizedState!==null)&&(Mt=t)}function Xo(t){at(Ot,Ot.current),at(Ct,t),Mt===null&&(Mt=t)}function U0(t){t.tag===22?(at(Ot,Ot.current),at(Ct,t),Mt===null&&(Mt=t)):Ee()}function Ee(){at(Ot,Ot.current),at(Ct,Ct.current)}function Kt(t){_t(Ct),Mt===t&&(Mt=null),_t(Ot)}var Ot=qn(0);function Pa(t,n){at(Ct,Ct.current),at(Ot,n)}function Jf(t){_t(Ot),_t(Ct),Mt===t&&(Mt=null)}function _u(t){for(var n=t;n!==null;){if(n.tag===13){var e=n.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||Nf(e)||As(e)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Fn=0,B=null,F=null,pt=null,Ou=!1,Rl=!1,ul=!1,zu=0,$a=0,Xl=null,By=0;function ft(){throw Error(b(321))}function Ff(t,n){if(n===null)return!1;for(var e=0;e<n.length&&e<t.length;e++)if(!en(t[e],n[e]))return!1;return!0}function Pf(t,n,e,l,a,i){return Fn=i,B=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,D.H=t===null||t.memoizedState===null?P0:$0,ul=!1,i=e(l,a),ul=!1,Rl&&(i=A0(n,e,l,a)),T0(t),i}function T0(t){D.H=Cu;var n=F!==null&&F.next!==null;if(Fn=0,pt=F=B=null,Ou=!1,$a=0,Xl=null,n)throw Error(b(300));t===null||vt||(t=t.dependencies,t!==null&&xu(t)&&(vt=!0))}function A0(t,n,e,l){B=t;var a=0;do{if(Rl&&(Xl=null),$a=0,Rl=!1,25<=a)throw Error(b(301));if(a+=1,pt=F=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}D.H=Ly,i=n(e,l)}while(Rl);return i}function Iy(){var t=D.H,n=t.useState()[0];return n=typeof n.then=="function"?pi(n):n,t=t.useState()[0],(F!==null?F.memoizedState:null)!==t&&(B.flags|=1024),n}function $f(){var t=zu!==0;return zu=0,t}function ts(t,n,e){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~e}function ns(t){if(Ou){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ou=!1}Fn=0,pt=F=B=null,Rl=!1,$a=zu=0,Xl=null}function qt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pt===null?B.memoizedState=pt=t:pt=pt.next=t,pt}function dt(){if(F===null){var t=B.alternate;t=t!==null?t.memoizedState:null}else t=F.next;var n=pt===null?B.memoizedState:pt.next;if(n!==null)pt=n,F=t;else{if(t===null)throw B.alternate===null?Error(b(467)):Error(b(310));F=t,t={memoizedState:F.memoizedState,baseState:F.baseState,baseQueue:F.baseQueue,queue:F.queue,next:null},pt===null?B.memoizedState=pt=t:pt=pt.next=t}return pt}function $u(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pi(t){var n=$a;return $a+=1,Xl===null&&(Xl=[]),t=v0(Xl,t,n),n=B,(pt===null?n.memoizedState:pt.next)===null&&(n=n.alternate,D.H=n===null||n.memoizedState===null?P0:$0),t}function tc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return pi(t);if(t.$$typeof===vv)return;if(t.$$typeof===Dn)return Et(t)}throw Error(b(438,String(t)))}function es(t){var n=null,e=B.updateQueue;if(e!==null&&(n=e.memoCache),n==null){var l=B.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(n={data:l.data.map(function(a){return a.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),e===null&&(e=$u(),B.updateQueue=e),e.memoCache=n,e=n.data[n.index],e===void 0)for(e=n.data[n.index]=Array(t),l=0;l<t;l++)e[l]=hv;return n.index++,e}function Pn(t,n){return typeof n=="function"?n(t):n}function lu(t){var n=dt();return ls(n,F,t)}function ls(t,n,e){var l=t.queue;if(l===null)throw Error(b(311));l.lastRenderedReducer=e;var a=t.baseQueue,i=l.pending;if(i!==null){if(a!==null){var u=a.next;a.next=i.next,i.next=u}n.baseQueue=a=i,l.pending=null}if(i=t.baseState,a===null)t.memoizedState=i;else{n=a.next;var c=u=null,o=null,f=n,m=!1;do{var y=f.lane&-536870913;if(y!==f.lane?(Y&y)===y:(Fn&y)===y){var r=f.revertLane;if(r===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),y===al&&(m=!0);else if((Fn&r)===r){f=f.next,r===al&&(m=!0);continue}else y={lane:0,revertLane:f.revertLane,gesture:null,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null},o===null?(c=o=y,u=i):o=o.next=y,B.lanes|=r,Ie|=r;y=f.action,ul&&e(i,y),i=f.hasEagerState?f.eagerState:e(i,y)}else r={lane:y,revertLane:f.revertLane,gesture:f.gesture,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null},o===null?(c=o=r,u=i):o=o.next=r,B.lanes|=y,Ie|=y;f=f.next}while(f!==null&&f!==n);if(o===null?u=i:o.next=c,!en(i,t.memoizedState)&&(vt=!0,m&&(e=Gl,e!==null)))throw e;t.memoizedState=i,t.baseState=u,t.baseQueue=o,l.lastRenderedState=i}return a===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function eo(t){var n=dt(),e=n.queue;if(e===null)throw Error(b(311));e.lastRenderedReducer=t;var l=e.dispatch,a=e.pending,i=n.memoizedState;if(a!==null){e.pending=null;var u=a=a.next;do i=t(i,u.action),u=u.next;while(u!==a);en(i,n.memoizedState)||(vt=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),e.lastRenderedState=i}return[i,l]}function x0(t,n,e){var l=B,a=dt(),i=H;if(i){if(e===void 0)throw Error(b(407));e=e()}else e=n();var u=!en((F||a).memoizedState,e);if(u&&(a.memoizedState=e,vt=!0),a=a.queue,as(_0.bind(null,l,a,t),[t]),t=a.getSnapshot!==n||u||pt!==null&&(pt.memoizedState.tag&1)!==0,Fl(t?9:8,{destroy:void 0},E0.bind(null,l,a,e,n),null),t){if(l.flags|=2048,P===null)throw Error(b(349));i||(Fn&127)!==0||N0(l,n,e)}return e}function N0(t,n,e){t.flags|=16384,t={getSnapshot:n,value:e},n=B.updateQueue,n===null?(n=$u(),B.updateQueue=n,n.stores=[t]):(e=n.stores,e===null?n.stores=[t]:e.push(t))}function E0(t,n,e,l){n.value=e,n.getSnapshot=l,O0(n)&&z0(t)}function _0(t,n,e){return e(function(){O0(n)&&z0(t)})}function O0(t){var n=t.getSnapshot;t=t.value;try{var e=n();return!en(t,e)}catch{return!0}}function z0(t){var n=dl(t,2);n!==null&&Xt(n,t,2)}function Qo(t){var n=qt();if(typeof t=="function"){var e=t;if(t=e(),ul){he(!0);try{e()}finally{he(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pn,lastRenderedState:t},n}function C0(t,n,e,l){return t.baseState=e,ls(t,F,typeof l=="function"?l:Pn)}function Hy(t,n,e,l,a){if(ec(t))throw Error(b(485));if(t=n.action,t!==null){var i={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};D.T!==null?e(!0):i.isTransition=!1,l(i),e=n.pending,e===null?(i.next=n.pending=i,D0(n,i)):(i.next=e.next,n.pending=e.next=i)}}function D0(t,n){var e=n.action,l=n.payload,a=t.state;if(n.isTransition){var i=D.T,u={};u.types=i!==null?i.types:null,D.T=u;try{var c=e(a,l),o=D.S;o!==null&&o(u,c),gd(t,n,c)}catch(f){Vo(t,n,f)}finally{i!==null&&u.types!==null&&(i.types=u.types),D.T=i}}else try{i=e(a,l),gd(t,n,i)}catch(f){Vo(t,n,f)}}function gd(t,n,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(l){bd(t,n,l)},function(l){return Vo(t,n,l)}):bd(t,n,e)}function bd(t,n,e){n.status="fulfilled",n.value=e,w0(n),t.state=e,n=t.pending,n!==null&&(e=n.next,e===n?t.pending=null:(e=e.next,n.next=e,D0(t,e)))}function Vo(t,n,e){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do n.status="rejected",n.reason=e,w0(n),n=n.next;while(n!==l)}t.action=null}function w0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function M0(t,n){return n}function Sd(t,n){if(H){var e=P.formState;if(e!==null){t:{var l=B;if(H){if(lt){n:{for(var a=lt,i=dn;a.nodeType!==8;){if(!i){a=null;break n}if(a=mn(a.nextSibling),a===null){a=null;break n}}i=a.data,a=i==="F!"||i==="F"?a:null}if(a){lt=mn(a.nextSibling),l=a.data==="F!";break t}}we(l)}l=!1}l&&(n=e[0])}}return e=qt(),e.memoizedState=e.baseState=n,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:M0,lastRenderedState:n},e.queue=l,e=K0.bind(null,B,l),l.dispatch=e,l=Qo(!1),i=os.bind(null,B,!1,l.queue),l=qt(),a={state:n,dispatch:null,action:t,pending:null},l.queue=a,e=Hy.bind(null,B,a,i,e),a.dispatch=e,l.memoizedState=t,[n,e,!1]}function Ud(t){var n=dt();return B0(n,F,t)}function B0(t,n,e){if(n=ls(t,n,M0)[0],t=lu(Pn)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var l=pi(n)}catch(u){throw u===fa?Pu:u}else l=n;n=dt();var a=n.queue,i=a.dispatch;return e!==n.memoizedState&&(B.flags|=2048,Fl(9,{destroy:void 0},ky.bind(null,a,e),null)),[l,i,t]}function ky(t,n){t.action=n}function Td(t){var n=dt(),e=F;if(e!==null)return B0(n,e,t);dt(),n=n.memoizedState,e=dt();var l=e.queue.dispatch;return e.memoizedState=t,[n,l,!1]}function Fl(t,n,e,l){return t={tag:t,create:e,deps:l,inst:n,next:null},n=B.updateQueue,n===null&&(n=$u(),B.updateQueue=n),e=n.lastEffect,e===null?n.lastEffect=t.next=t:(l=e.next,e.next=t,t.next=l,n.lastEffect=t),t}function I0(){return dt().memoizedState}function au(t,n,e,l){var a=qt();B.flags|=t,a.memoizedState=Fl(1|n,{destroy:void 0},e,l===void 0?null:l)}function nc(t,n,e,l){var a=dt();l=l===void 0?null:l;var i=a.memoizedState.inst;F!==null&&l!==null&&Ff(l,F.memoizedState.deps)?a.memoizedState=Fl(n,i,e,l):(B.flags|=t,a.memoizedState=Fl(1|n,i,e,l))}function Ad(t,n){au(8390656,8,t,n)}function as(t,n){nc(2048,8,t,n)}function qy(t){B.flags|=4;var n=B.updateQueue;if(n===null)n=$u(),B.updateQueue=n,n.events=[t];else{var e=n.events;e===null?n.events=[t]:e.push(t)}}function H0(t){var n=dt().memoizedState;return qy({ref:n,nextImpl:t}),function(){if((R&2)!==0)throw Error(b(440));return n.impl.apply(void 0,arguments)}}function k0(t,n){return nc(4,2,t,n)}function q0(t,n){return nc(4,4,t,n)}function Y0(t,n){if(typeof n=="function"){t=t();var e=n(t);return function(){typeof e=="function"?e():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function j0(t,n,e){e=e!=null?e.concat([t]):null,nc(4,4,Y0.bind(null,n,t),e)}function is(){}function G0(t,n){var e=dt();n=n===void 0?null:n;var l=e.memoizedState;return n!==null&&Ff(n,l[1])?l[0]:(e.memoizedState=[t,n],t)}function L0(t,n){var e=dt();n=n===void 0?null:n;var l=e.memoizedState;if(n!==null&&Ff(n,l[1]))return l[0];if(l=t(),ul){he(!0);try{t()}finally{he(!1)}}return e.memoizedState=[l,n],l}function us(t,n,e){return e===void 0||(Fn&1073741824)!==0&&(Y&261930)===0?t.memoizedState=n:(t.memoizedState=e,t=Bp(),B.lanes|=t,Ie|=t,e)}function R0(t,n,e,l){return en(e,n)?e:Me.current!==null?(t=us(t,e,l),en(t,n)||(vt=!0),t):(Fn&106)===0||(Fn&1073741824)!==0&&(Y&261930)===0?(vt=!0,t.memoizedState=e):(t=Bp(),B.lanes|=t,Ie|=t,n)}function X0(t,n,e,l,a){var i=X.p;X.p=i!==0&&8>i?i:8;var u=D.T,c={};c.types=u!==null?u.types:null,D.T=c,os(t,!1,n,e);try{var o=a(),f=D.S;if(f!==null&&f(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var m=My(o,l);Ya(t,n,m,nn(t))}else Ya(t,n,l,nn(t))}catch(y){Ya(t,n,{then:function(){},status:"rejected",reason:y},nn())}finally{X.p=i,u!==null&&c.types!==null&&(u.types=c.types),D.T=u}}function Yy(){}function Zo(t,n,e,l){if(t.tag!==5)throw Error(b(476));var a=Q0(t).queue;X0(t,a,n,Je,e===null?Yy:function(){return V0(t),e(l)})}function Q0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Je,baseState:Je,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pn,lastRenderedState:Je},next:null};var e={};return n.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pn,lastRenderedState:e},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function V0(t){var n=Q0(t);n.next===null&&(n=t.alternate.memoizedState),Ya(t,n.next.queue,{},nn())}function cs(){return Et(aa)}function Z0(){return dt().memoizedState}function W0(){return dt().memoizedState}function jy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var e=nn();t=Ae(e);var l=xe(n,t,e);l!==null&&(Xt(l,n,e),Ha(l,n,e)),n={cache:Qf()},t.payload=n;return}n=n.return}}function Gy(t,n,e){var l=nn();e={lane:l,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},ec(t)?J0(n,e):(e=Lf(t,n,e,l),e!==null&&(Xt(e,t,l),F0(e,n,l)))}function K0(t,n,e){var l=nn();Ya(t,n,e,l)}function Ya(t,n,e,l){var a={lane:l,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(ec(t))J0(n,a);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var u=n.lastRenderedState,c=i(u,e);if(a.hasEagerState=!0,a.eagerState=c,en(c,u))return Ju(t,n,a,0),P===null&&Ku(),!1}catch{}if(e=Lf(t,n,a,l),e!==null)return Xt(e,t,l),F0(e,n,l),!0}return!1}function os(t,n,e,l){if(l={lane:2,revertLane:bs(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},ec(t)){if(n)throw Error(b(479))}else n=Lf(t,e,l,2),n!==null&&Xt(n,t,2)}function ec(t){var n=t.alternate;return t===B||n!==null&&n===B}function J0(t,n){Rl=Ou=!0;var e=t.pending;e===null?n.next=n:(n.next=e.next,e.next=n),t.pending=n}function F0(t,n,e){if((e&4194048)!==0){var l=n.lanes;l&=t.pendingLanes,e|=l,n.lanes=e,Im(t,e)}}var Cu={readContext:Et,use:tc,useCallback:ft,useContext:ft,useEffect:ft,useImperativeHandle:ft,useLayoutEffect:ft,useInsertionEffect:ft,useMemo:ft,useReducer:ft,useRef:ft,useState:ft,useDebugValue:ft,useDeferredValue:ft,useTransition:ft,useSyncExternalStore:ft,useId:ft,useHostTransitionStatus:ft,useFormState:ft,useActionState:ft,useOptimistic:ft,useMemoCache:ft,useCacheRefresh:ft,useEffectEvent:ft},P0={readContext:Et,use:tc,useCallback:function(t,n){return qt().memoizedState=[t,n===void 0?null:n],t},useContext:Et,useEffect:Ad,useImperativeHandle:function(t,n,e){e=e!=null?e.concat([t]):null,au(4194308,4,Y0.bind(null,n,t),e)},useLayoutEffect:function(t,n){return au(4194308,4,t,n)},useInsertionEffect:function(t,n){au(4,2,t,n)},useMemo:function(t,n){var e=qt();n=n===void 0?null:n;var l=t();if(ul){he(!0);try{t()}finally{he(!1)}}return e.memoizedState=[l,n],l},useReducer:function(t,n,e){var l=qt();if(e!==void 0){var a=e(n);if(ul){he(!0);try{e(n)}finally{he(!1)}}}else a=n;return l.memoizedState=l.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},l.queue=t,t=t.dispatch=Gy.bind(null,B,t),[l.memoizedState,t]},useRef:function(t){var n=qt();return t={current:t},n.memoizedState=t},useState:function(t){t=Qo(t);var n=t.queue,e=K0.bind(null,B,n);return n.dispatch=e,[t.memoizedState,e]},useDebugValue:is,useDeferredValue:function(t,n){var e=qt();return us(e,t,n)},useTransition:function(){var t=Qo(!1);return t=X0.bind(null,B,t.queue,!0,!1),qt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,e){var l=B,a=qt();if(H){if(e===void 0)throw Error(b(407));e=e()}else{if(e=n(),P===null)throw Error(b(349));(Y&127)!==0||N0(l,n,e)}a.memoizedState=e;var i={value:e,getSnapshot:n};return a.queue=i,Ad(_0.bind(null,l,i,t),[t]),l.flags|=2048,Fl(9,{destroy:void 0},E0.bind(null,l,i,e,n),null),e},useId:function(){var t=qt(),n=P.identifierPrefix;if(H){var e=Bn,l=Mn;e=(l&~(1<<32-tn(l)-1)).toString(32)+e,n="_"+n+"R_"+e,e=zu++,0<e&&(n+="H"+e.toString(32)),n+="_"}else e=By++,n="_"+n+"r_"+e.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:cs,useFormState:Sd,useActionState:Sd,useOptimistic:function(t){var n=qt();n.memoizedState=n.baseState=t;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=e,n=os.bind(null,B,!0,e),e.dispatch=n,[t,n]},useMemoCache:es,useCacheRefresh:function(){return qt().memoizedState=jy.bind(null,B)},useEffectEvent:function(t){var n=qt(),e={impl:t};return n.memoizedState=e,function(){if((R&2)!==0)throw Error(b(440));return e.impl.apply(void 0,arguments)}}},$0={readContext:Et,use:tc,useCallback:G0,useContext:Et,useEffect:as,useImperativeHandle:j0,useInsertionEffect:k0,useLayoutEffect:q0,useMemo:L0,useReducer:lu,useRef:I0,useState:function(){return lu(Pn)},useDebugValue:is,useDeferredValue:function(t,n){var e=dt();return R0(e,F.memoizedState,t,n)},useTransition:function(){var t=lu(Pn)[0],n=dt().memoizedState;return[typeof t=="boolean"?t:pi(t),n]},useSyncExternalStore:x0,useId:Z0,useHostTransitionStatus:cs,useFormState:Ud,useActionState:Ud,useOptimistic:function(t,n){var e=dt();return C0(e,F,t,n)},useMemoCache:es,useCacheRefresh:W0,useEffectEvent:H0},Ly={readContext:Et,use:tc,useCallback:G0,useContext:Et,useEffect:as,useImperativeHandle:j0,useInsertionEffect:k0,useLayoutEffect:q0,useMemo:L0,useReducer:eo,useRef:I0,useState:function(){return eo(Pn)},useDebugValue:is,useDeferredValue:function(t,n){var e=dt();return F===null?us(e,t,n):R0(e,F.memoizedState,t,n)},useTransition:function(){var t=eo(Pn)[0],n=dt().memoizedState;return[typeof t=="boolean"?t:pi(t),n]},useSyncExternalStore:x0,useId:Z0,useHostTransitionStatus:cs,useFormState:Td,useActionState:Td,useOptimistic:function(t,n){var e=dt();return F!==null?C0(e,F,t,n):(e.baseState=t,[t,e.queue.dispatch])},useMemoCache:es,useCacheRefresh:W0,useEffectEvent:H0};function lo(t,n,e,l){n=t.memoizedState,e=e(l,n),e=e==null?n:$({},n,e),t.memoizedState=e,t.lanes===0&&(t.updateQueue.baseState=e)}var Wo={enqueueSetState:function(t,n,e){t=t._reactInternals;var l=nn(),a=Ae(l);a.payload=n,e!=null&&(a.callback=e),n=xe(t,a,l),n!==null&&(Xt(n,t,l),Ha(n,t,l))},enqueueReplaceState:function(t,n,e){t=t._reactInternals;var l=nn(),a=Ae(l);a.tag=1,a.payload=n,e!=null&&(a.callback=e),n=xe(t,a,l),n!==null&&(Xt(n,t,l),Ha(n,t,l))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var e=nn(),l=Ae(e);l.tag=2,n!=null&&(l.callback=n),n=xe(t,l,e),n!==null&&(Xt(n,t,e),Ha(n,t,e))}};function xd(t,n,e,l,a,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,i,u):n.prototype&&n.prototype.isPureReactComponent?!Wa(e,l)||!Wa(a,i):!0}function Nd(t,n,e,l){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(e,l),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(e,l),n.state!==t&&Wo.enqueueReplaceState(n,n.state,null)}function cl(t,n){var e=n;if("ref"in n){e={};for(var l in n)l!=="ref"&&(e[l]=n[l])}if(t=t.defaultProps){e===n&&(e=$({},e));for(var a in t)e[a]===void 0&&(e[a]=t[a])}return e}function tp(t){Su(t)}function np(t){console.error(t)}function ep(t){Su(t)}function Du(t,n){try{var e=t.onUncaughtError;e(n.value,{componentStack:n.stack})}catch(l){setTimeout(function(){throw l})}}function Ed(t,n,e){try{var l=t.onCaughtError;l(e.value,{componentStack:e.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Ko(t,n,e){return e=Ae(e),e.tag=3,e.payload={element:null},e.callback=function(){Du(t,n)},e}function lp(t){return t=Ae(t),t.tag=3,t}function ap(t,n,e,l){var a=e.type.getDerivedStateFromError;if(typeof a=="function"){var i=l.value;t.payload=function(){return a(i)},t.callback=function(){Ed(n,e,l)}}var u=e.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){Ed(n,e,l),typeof a!="function"&&(_e===null?_e=new Set([this]):_e.add(this));var c=l.stack;this.componentDidCatch(l.value,{componentStack:c!==null?c:""})})}function Ry(t,n,e,l,a){if(e.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(n=e.alternate,n!==null&&el(n,e,a,!0),e=Ct.current,e!==null){switch(e.tag){case 31:case 13:case 19:return Mt===null?Yu():e.alternate===null&&st===0&&(st=3),e.flags&=-257,e.flags|=65536,e.lanes=a,l===Nu?e.flags|=16384:(n=e.updateQueue,n===null?e.updateQueue=new Set([l]):n.add(l),so(t,l,a)),!1;case 22:return e.flags|=65536,l===Nu?e.flags|=16384:(n=e.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([l])},e.updateQueue=n):(e=n.retryQueue,e===null?n.retryQueue=new Set([l]):e.add(l)),so(t,l,a)),!1}throw Error(b(435,e.tag))}return so(t,l,a),Yu(),!1}if(H)return n=Ct.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=a,l!==ko&&(t=Error(b(422),{cause:l}),Ja(rn(t,e)))):(l!==ko&&(n=Error(b(423),{cause:l}),Ja(rn(n,e))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,l=rn(l,e),a=Ko(t.stateNode,l,a),no(t,a),st!==4&&(st=2)),!1;var i=Error(b(520),{cause:l});if(i=rn(i,e),Ra===null?Ra=[i]:Ra.push(i),st!==4&&(st=2),n===null)return!0;l=rn(l,e),e=n;do{switch(e.tag){case 3:return e.flags|=65536,t=a&-a,e.lanes|=t,t=Ko(e.stateNode,l,t),no(e,t),!1;case 1:if(n=e.type,i=e.stateNode,(e.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(_e===null||!_e.has(i))))return e.flags|=65536,a&=-a,e.lanes|=a,a=lp(a),ap(a,t,e,l),no(e,a),!1;break;case 22:if(e.memoizedState!==null)return e.flags|=65536,!1}e=e.return}while(e!==null);return!1}var fs=Error(b(461)),vt=!1;function yt(t,n,e,l){n.child=t===null?g0(n,null,e,l):il(n,t.child,e,l)}function _d(t,n,e,l,a){e=e.render;var i=n.ref;if("ref"in l){var u={};for(var c in l)c!=="ref"&&(u[c]=l[c])}else u=l;return ll(n),l=Pf(t,n,e,u,i,a),c=$f(),t!==null&&!vt?(ts(t,n,a),$n(t,n,a)):(H&&c&&Fu(n),n.flags|=1,yt(t,n,l,a),n.child)}function Od(t,n,e,l,a){if(t===null){var i=e.type;return typeof i=="function"&&!Rf(i)&&i.defaultProps===void 0&&e.compare===null?(n.tag=15,n.type=i,ip(t,n,i,l,a)):(t=tu(e.type,null,l,n,n.mode,a),t.ref=n.ref,t.return=n,n.child=t)}if(i=t.child,!rs(t,a)){var u=i.memoizedProps;if(e=e.compare,e=e!==null?e:Wa,e(u,l)&&t.ref===n.ref)return $n(t,n,a)}return n.flags|=1,t=Zn(i,l),t.ref=n.ref,t.return=n,n.child=t}function ip(t,n,e,l,a){if(t!==null){var i=t.memoizedProps;if(Wa(i,l)&&t.ref===n.ref)if(vt=!1,n.pendingProps=l=i,rs(t,a))(t.flags&131072)!==0&&(vt=!0);else return n.lanes=t.lanes,$n(t,n,a)}return Jo(t,n,e,l,a)}function up(t,n,e,l){var a=l.children,i=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((n.flags&128)!==0){if(i=i!==null?i.baseLanes|e:e,t!==null){for(l=n.child=t.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~i}else l=0,n.child=null;return zd(t,n,i,e,l)}if((e&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&eu(n,i!==null?i.cachePool:null),i!==null?yd(n,i):Ro(),U0(n);else return l=n.lanes=536870912,zd(t,n,i!==null?i.baseLanes|e:e,e,l)}else i!==null?(eu(n,i.cachePool),yd(n,i),Ee(),n.memoizedState=null):(t!==null&&eu(n,null),Ro(),Ee());return yt(t,n,a,e),n.child}function ja(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function zd(t,n,e,l,a){var i=Vf();return i=i===null?null:{parent:ht._currentValue,pool:i},n.memoizedState={baseLanes:e,cachePool:i},t!==null&&eu(n,null),Ro(),U0(n),t!==null&&el(t,n,l,!0),n.childLanes=a,null}function iu(t,n){return n=lc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Cd(t,n,e){return il(n,t.child,null,e),t=iu(n,n.pendingProps),t.flags|=2,Kt(n),n.memoizedState=null,t}function Xy(t,n,e){var l=n.pendingProps,a=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(H){if(l.mode==="hidden")return t=iu(n,l),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ja(null,t);if(Xo(n),(t=lt)?(t=uh(t,dn),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:De!==null?{id:Mn,overflow:Bn}:null,retryLane:536870912,hydrationErrors:null},e=r0(t),e.return=n,n.child=e,At=n,lt=null)):t=null,t===null)throw we(n);return n.lanes=536870912,null}return iu(n,l)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(Xo(n),a)if(n.flags&256)n.flags&=-257,n=Cd(t,n,e);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(b(558));else if(vt||el(t,n,e,!1),a=(e&t.childLanes)!==0,vt||a){if(Me.current===null){if(l=P,l!==null&&(u=Hm(l,e),u!==0&&u!==i.retryLane))throw i.retryLane=u,dl(t,u),Xt(l,t,u),fs;Yu()}n=Cd(t,n,e)}else t=i.treeContext,lt=mn(u.nextSibling),At=n,H=!0,Te=null,dn=!1,t!==null&&m0(n,t),n=iu(n,l),n.flags|=134221824;return n}return t=Zn(t.child,{mode:l.mode,children:l.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Al(t,n){var e=n.ref;if(e===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error(b(284));(t===null||t.ref!==e)&&(n.flags|=4194816)}}function Jo(t,n,e,l,a){return ll(n),e=Pf(t,n,e,l,void 0,a),l=$f(),t!==null&&!vt?(ts(t,n,a),$n(t,n,a)):(H&&l&&Fu(n),n.flags|=1,yt(t,n,e,a),n.child)}function Dd(t,n,e,l,a,i){return ll(n),n.updateQueue=null,e=A0(n,l,e,a),T0(t),l=$f(),t!==null&&!vt?(ts(t,n,i),$n(t,n,i)):(H&&l&&Fu(n),n.flags|=1,yt(t,n,e,i),n.child)}function wd(t,n,e,l,a){if(ll(n),n.stateNode===null){var i=Bl,u=e.contextType;typeof u=="object"&&u!==null&&(i=Et(u)),i=new e(l,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Wo,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=l,i.state=n.memoizedState,i.refs={},Wf(n),u=e.contextType,i.context=typeof u=="object"&&u!==null?Et(u):Bl,i.state=n.memoizedState,u=e.getDerivedStateFromProps,typeof u=="function"&&(lo(n,e,u,l),i.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Wo.enqueueReplaceState(i,i.state,null),qa(n,l,i,a),ka(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),l=!0}else if(t===null){i=n.stateNode;var c=n.memoizedProps,o=cl(e,c);i.props=o;var f=i.context,m=e.contextType;u=Bl,typeof m=="object"&&m!==null&&(u=Et(m));var y=e.getDerivedStateFromProps;m=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=n.pendingProps!==c,m||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||f!==u)&&Nd(n,i,l,u),me=!1;var r=n.memoizedState;i.state=r,qa(n,l,i,a),ka(),f=n.memoizedState,c||r!==f||me?(typeof y=="function"&&(lo(n,e,y,l),f=n.memoizedState),(o=me||xd(n,e,o,l,r,f,u))?(m||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=l,n.memoizedState=f),i.props=l,i.state=f,i.context=u,l=o):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),l=!1)}else{i=n.stateNode,Go(t,n),u=n.memoizedProps,m=cl(e,u),i.props=m,y=n.pendingProps,r=i.context,f=e.contextType,o=Bl,typeof f=="object"&&f!==null&&(o=Et(f)),c=e.getDerivedStateFromProps,(f=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==y||r!==o)&&Nd(n,i,l,o),me=!1,r=n.memoizedState,i.state=r,qa(n,l,i,a),ka();var h=n.memoizedState;u!==y||r!==h||me||t!==null&&t.dependencies!==null&&xu(t.dependencies)?(typeof c=="function"&&(lo(n,e,c,l),h=n.memoizedState),(m=me||xd(n,e,m,l,r,h,o)||t!==null&&t.dependencies!==null&&xu(t.dependencies))?(f||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,h,o),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,h,o)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&r===t.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&r===t.memoizedState||(n.flags|=1024),n.memoizedProps=l,n.memoizedState=h),i.props=l,i.state=h,i.context=o,l=m):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&r===t.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&r===t.memoizedState||(n.flags|=1024),l=!1)}return i=l,Al(t,n),l=(n.flags&128)!==0,i||l?(i=n.stateNode,e=l&&typeof e.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,t!==null&&l?(n.child=il(n,t.child,null,a),n.child=il(n,null,e,a)):yt(t,n,e,a),n.memoizedState=i.state,t=n.child):t=$n(t,n,a),t}function Md(t,n,e,l){return nl(),n.flags|=256,yt(t,n,e,l),n.child}var Fo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Po(t){return{baseLanes:t,cachePool:h0()}}function $o(t,n,e){return t=t!==null?t.childLanes&~e:0,n&&(t|=Ft),t}function cp(t,n,e){var l=n.pendingProps,a=!1,i=(n.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(Ot.current&2)!==0),u&&(a=!0,n.flags&=-129),u=(n.flags&32)!==0,n.flags&=-33,t===null){if(H){if(a?Ne(n):Ee(),(t=lt)?(t=uh(t,dn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:De!==null?{id:Mn,overflow:Bn}:null,retryLane:536870912,hydrationErrors:null},e=r0(t),e.return=n,n.child=e,At=n,lt=null)):t=null,t===null)throw we(n);return As(t)?n.lanes=32:n.lanes=536870912,null}return i=l.children,l=l.fallback,a?(Ee(),a=n.mode,i=lc({mode:"hidden",children:i},a),l=Fe(l,a,e,null),i.return=n,l.return=n,i.sibling=l,n.child=i,l=n.child,l.memoizedState=Po(e),l.childLanes=$o(t,u,e),n.memoizedState=Fo,ja(null,l)):(Ne(n),ss(n,i))}var c=t.memoizedState;if(c!==null){var o=c.dehydrated;if(o!==null)return Qy(t,n,i,u,l,o,c,e)}return a?(Ee(),a=l.fallback,i=n.mode,c=t.child,o=c.sibling,l=Zn(c,{mode:"hidden",children:l.children}),l.subtreeFlags=c.subtreeFlags&1206910976,o!==null?a=Zn(o,a):(a=Fe(a,i,e,null),a.flags|=2),a.return=n,l.return=n,l.sibling=a,n.child=l,ja(null,l),l=n.child,a=t.child.memoizedState,a===null?a=Po(e):(i=a.cachePool,i!==null?(c=ht._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=h0(),a={baseLanes:a.baseLanes|e,cachePool:i}),l.memoizedState=a,l.childLanes=$o(t,u,e),n.memoizedState=Fo,ja(t.child,l)):(Ne(n),e=t.child,t=e.sibling,e=Zn(e,{mode:"visible",children:l.children}),e.return=n,e.sibling=null,t!==null&&(u=n.deletions,u===null?(n.deletions=[t],n.flags|=16):u.push(t)),n.child=e,n.memoizedState=null,e)}function ss(t,n){return n=lc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function lc(t,n){return t=Rt(22,t,null,n),t.lanes=0,t}function ji(t,n,e){return il(n,t.child,null,e),t=ss(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Qy(t,n,e,l,a,i,u,c){if(e)return n.flags&256?(Ne(n),n.flags&=-257,ji(t,n,c)):n.memoizedState!==null?(Ee(),n.child=t.child,n.flags|=128,null):(Ee(),i=a.fallback,u=n.mode,a=lc({mode:"visible",children:a.children},u),i=Fe(i,u,c,null),i.flags|=2,a.return=n,i.return=n,a.sibling=i,n.child=a,il(n,t.child,null,c),a=n.child,a.memoizedState=Po(c),a.childLanes=$o(t,l,c),n.memoizedState=Fo,ja(null,a));if(Ne(n),As(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var o=l.dgst;return l=o,l!==""&&(a=Error(b(419)),a.stack="",a.digest=l,Ja({value:a,source:null,stack:null})),ji(t,n,c)}if(vt||el(t,n,c,!1),l=(c&t.childLanes)!==0,vt||l){if(Me.current!==null)return ji(t,n,c);if(l=P,l!==null&&(a=Hm(l,c),a!==0&&a!==u.retryLane))throw u.retryLane=a,dl(t,a),Xt(l,t,a),fs;return Nf(i)||Yu(),ji(t,n,c)}return Nf(i)?(n.flags|=192,n.child=t.child,null):(t=u.treeContext,lt=mn(i.nextSibling),At=n,H=!0,Te=null,dn=!1,t!==null&&m0(n,t),n=ss(n,a.children),n.flags|=134221824,n)}function Bd(t,n,e){t.lanes|=n;var l=t.alternate;l!==null&&(l.lanes|=n),nu(t.return,n,e)}function Id(t){for(var n=null;t!==null;){var e=t.alternate;e!==null&&_u(e)===null&&(n=t),t=t.sibling}return n}function Gi(t,n,e,l,a,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:l,tail:e,tailMode:a,treeForkCount:i}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=e,u.tailMode=a,u.treeForkCount=i)}function ao(t){var n=t.child;for(t.child=null;n!==null;){var e=n.sibling;n.sibling=t.child,t.child=n,n=e}}function tf(t,n,e){var l=n.pendingProps,a=l.revealOrder,i=l.tail;l=l.children;var u=Ot.current;if(n.flags&128)return Pa(n,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,n.flags|=128):u&=1,Pa(n,u),a==="backwards"&&t!==null?(ao(t),yt(t,n,l,e),ao(t)):yt(t,n,l,e),l=H?Ka:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bd(t,e,n);else if(t.tag===19)Bd(t,e,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(a){case"backwards":e=Id(n.child),e===null?(a=n.child,n.child=null):(a=e.sibling,e.sibling=null,ao(n)),Gi(n,!0,a,null,i,l);break;case"unstable_legacy-backwards":for(e=null,a=n.child,n.child=null;a!==null;){if(t=a.alternate,t!==null&&_u(t)===null){n.child=a;break}t=a.sibling,a.sibling=e,e=a,a=t}Gi(n,!0,e,null,i,l);break;case"together":Gi(n,!1,null,null,void 0,l);break;case"independent":n.memoizedState=null;break;default:e=Id(n.child),e===null?(a=n.child,n.child=null):(a=e.sibling,e.sibling=null),Gi(n,!1,a,e,i,l)}return n.child}function Hd(t,n,e){var l=n.pendingProps;return ye(n,n.type,l.value),yt(t,n,l.children,e),n.child}function $n(t,n,e){if(t!==null&&(n.dependencies=t.dependencies),Ie|=n.lanes,(e&n.childLanes)===0)if(t!==null){if(el(t,n,e,!1),(e&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(b(153));if(n.child!==null){for(t=n.child,e=Zn(t,t.pendingProps),n.child=e,e.return=n;t.sibling!==null;)t=t.sibling,e=e.sibling=Zn(t,t.pendingProps),e.return=n;e.sibling=null}return n.child}function rs(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&xu(t)))}function Vy(t,n,e){switch(n.tag){case 3:vu(n,n.stateNode.containerInfo),ye(n,ht,t.memoizedState.cache),nl();break;case 27:case 5:_o(n);break;case 4:vu(n,n.stateNode.containerInfo);break;case 10:ye(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Xo(n),null;break;case 13:var l=n.memoizedState;if(l!==null){if(l.dehydrated!==null)return Ne(n),n.flags|=128,null;l=el(t,n,e,!1);var a=n.child.childLanes;return l||(e&a)!==0?cp(t,n,e):(Ne(n),t=$n(t,n,e),t!==null?t.sibling:null)}Ne(n);break;case 19:if(n.flags&128)return tf(t,n,e);if(a=(t.flags&128)!==0,l=(e&n.childLanes)!==0,l||(el(t,n,e,!1),l=(e&n.childLanes)!==0),a){if(l)return tf(t,n,e);n.flags|=128}if(a=n.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Pa(n,Ot.current),l)break;return null;case 22:return n.lanes=0,up(t,n,e,n.pendingProps);case 24:ye(n,ht,t.memoizedState.cache)}return $n(t,n,e)}function op(t,n,e){if(t!==null)if(t.memoizedProps!==n.pendingProps)vt=!0;else{if(!rs(t,e)&&(n.flags&128)===0)return vt=!1,Vy(t,n,e);vt=(t.flags&131072)!==0}else vt=!1,H&&(n.flags&1048576)!==0&&d0(n,Ka,n.index);switch(n.lanes=0,n.tag){case 16:t:{var l=n.pendingProps;if(t=Ve(n.elementType),n.type=t,typeof t=="function")Rf(t)?(l=cl(t,l),n.tag=1,n=wd(null,n,t,l,e)):(n.tag=0,n=Jo(null,n,t,l,e));else{if(t!=null){var a=t.$$typeof;if(a===Cf){n.tag=11,n=_d(null,n,t,l,e);break t}else if(a===Df){n.tag=14,n=Od(null,n,t,l,e);break t}else if(a===Dn){n.tag=10,n.type=t,n=Hd(null,n,e);break t}}throw n=No(t)||t,Error(b(306,n,""))}}return n;case 0:return Jo(t,n,n.type,n.pendingProps,e);case 1:return l=n.type,a=cl(l,n.pendingProps),wd(t,n,l,a,e);case 3:t:{if(vu(n,n.stateNode.containerInfo),t===null)throw Error(b(387));l=n.pendingProps;var i=n.memoizedState;a=i.element,Go(t,n),qa(n,l,null,e);var u=n.memoizedState;if(l=u.cache,ye(n,ht,l),l!==i.cache&&Yo(n,[ht],e,!0),ka(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=Md(t,n,l,e);break t}else if(l!==a){a=rn(Error(b(424)),n),Ja(a),n=Md(t,n,l,e);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,lt=mn(t.firstChild),At=n,H=!0,Te=null,dn=!0,e=g0(n,null,l,e),n.child=e;e;)e.flags=e.flags&-3|134221824,e=e.sibling;else{if(nl(),l===a){n=$n(t,n,e);break t}yt(t,n,l,e)}n=n.child}return n;case 26:return Al(t,n),t===null?(e=fm(n.type,null,n.pendingProps,null))?n.memoizedState=e:H||(n.stateNode=Fp(n.type,n.pendingProps,Ue.current,n)):n.memoizedState=fm(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return _o(n),t===null&&H&&(l=n.stateNode=ch(n.type,n.pendingProps,Ue.current),At=n,dn=!0,a=lt,ke(n.type)?(Ef=a,lt=mn(l.firstChild)):lt=a),yt(t,n,n.pendingProps.children,e),Al(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&H&&((a=l=lt)&&(l=qg(l,n.type,n.pendingProps,dn),l!==null?(n.stateNode=l,At=n,lt=mn(l.firstChild),dn=!1,a=!0):a=!1),a||we(n)),_o(n),a=n.type,i=n.pendingProps,u=t!==null?t.memoizedProps:null,l=i.children,Tf(a,i)?l=null:u!==null&&Tf(a,u)&&(n.flags|=32),n.memoizedState!==null&&(a=Pf(t,n,Iy,null,null,e),aa._currentValue=a),Al(t,n),yt(t,n,l,e),n.child;case 6:return t===null&&H&&((t=e=lt)&&(e=Yg(e,n.pendingProps,dn),e!==null?(n.stateNode=e,At=n,lt=null,t=!0):t=!1),t||we(n)),null;case 13:return cp(t,n,e);case 4:return vu(n,n.stateNode.containerInfo),l=n.pendingProps,t===null?n.child=il(n,null,l,e):yt(t,n,l,e),n.child;case 11:return _d(t,n,n.type,n.pendingProps,e);case 7:return l=n.pendingProps,Al(t,n),yt(t,n,l,e),n.child;case 8:return yt(t,n,n.pendingProps.children,e),n.child;case 12:return yt(t,n,n.pendingProps.children,e),n.child;case 10:return Hd(t,n,e);case 9:return a=n.type._context,l=n.pendingProps.children,ll(n),a=Et(a),l=l(a),n.flags|=1,yt(t,n,l,e),n.child;case 14:return Od(t,n,n.type,n.pendingProps,e);case 15:return ip(t,n,n.type,n.pendingProps,e);case 19:return tf(t,n,e);case 31:return Xy(t,n,e);case 22:return up(t,n,e,n.pendingProps);case 24:return ll(n),l=Et(ht),t===null?(a=Vf(),a===null&&(a=P,i=Qf(),a.pooledCache=i,i.refCount++,i!==null&&(a.pooledCacheLanes|=e),a=i),n.memoizedState={parent:l,cache:a},Wf(n),ye(n,ht,a)):((t.lanes&e)!==0&&(Go(t,n),qa(n,null,null,e),ka()),a=t.memoizedState,i=n.memoizedState,a.parent!==l?(a={parent:l,cache:l},n.memoizedState=a,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=a),ye(n,ht,l)):(l=i.cache,ye(n,ht,l),l!==a.cache&&Yo(n,[ht],e,!0))),yt(t,n,n.pendingProps.children,e),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=n.pendingProps,l.name!=null&&l.name!=="auto"?n.flags|=t===null?18882560:18874368:H&&Fu(n),t!==null&&t.memoizedProps.name!==l.name?n.flags|=4194816:Al(t,n),yt(t,n,l.children,e),n.child;case 29:throw n.pendingProps}throw Error(b(156,n.tag))}function Xn(t){t.flags|=4}function io(t,n,e,l,a){var i;if((i=(t.mode&32)!==0)&&(i=e===null?dm(n,l):dm(n,l)&&(l.src!==e.src||l.srcSet!==e.srcSet)),i){if(t.flags|=16777216,(a&335544128)===a)if(t.stateNode.complete)t.flags|=8192;else if(kp())t.flags|=8192;else throw $e=Nu,Zf}else t.flags&=-16777217}function kd(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!rh(n))if(kp())t.flags|=8192;else throw $e=Nu,Zf}function Li(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Mm():536870912,t.lanes|=n,Pl|=n)}function Aa(t,n){if(!H)switch(t.tailMode){case"visible":break;case"collapsed":for(var e=t.tail,l=null;e!==null;)e.alternate!==null&&(l=e),e=e.sibling;l===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(n=t.tail,e=null;n!==null;)n.alternate!==null&&(e=n),n=n.sibling;e===null?t.tail=null:e.sibling=null}}function et(t){var n=t.alternate!==null&&t.alternate.child===t.child,e=0,l=0;if(n)for(var a=t.child;a!==null;)e|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)e|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=l,t.childLanes=e,n}function Zy(t,n,e){var l=n.pendingProps;switch(Xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return et(n),null;case 1:return et(n),null;case 3:return e=n.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),n.memoizedState.cache!==l&&(n.flags|=2048),Wn(ht),Wl(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(t===null||t.child===null)&&(Ul(n)?Xn(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,to())),et(n),null;case 26:var a=n.type,i=n.memoizedState;return t===null?(Xn(n),i!==null?(et(n),kd(n,i)):(et(n),io(n,a,null,l,e))):i?i!==t.memoizedState?(Xn(n),et(n),kd(n,i)):(et(n),n.flags&=-16777217):(t=t.memoizedProps,t!==l&&Xn(n),et(n),io(n,a,t,l,e)),null;case 27:if(yu(n),e=Ue.current,a=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==l&&Xn(n);else{if(!l){if(n.stateNode===null)throw Error(b(166));return et(n),n.subtreeFlags&=-33554433,null}t=In.current,Ul(n)?sd(n,t):(t=ch(a,l,e),n.stateNode=t,Xn(n))}return et(n),n.subtreeFlags&=-33554433,null;case 5:if(yu(n),a=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==l&&Xn(n);else{if(!l){if(n.stateNode===null)throw Error(b(166));return et(n),n.subtreeFlags&=-33554433,null}if(i=In.current,Ul(n))sd(n,i);else{var u=ei(Ue.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(a,{is:l.is}):u.createElement(a)}}i[Nt]=n,i[Vt]=l;t:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break t;for(;u.sibling===null;){if(u.return===null||u.return===n)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=i;t:switch(zt(i,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&Xn(n)}}return et(n),n.subtreeFlags&=-33554433,io(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,e),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==l&&Xn(n);else{if(typeof l!="string"&&n.stateNode===null)throw Error(b(166));if(t=Ue.current,Ul(n)){if(t=n.stateNode,e=n.memoizedProps,l=null,a=At,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===e||l!==null&&l.suppressHydrationWarning===!0||Kp(t.nodeValue,e)),t||we(n,!0)}else t=ei(t).createTextNode(l),t[Nt]=n,n.stateNode=t}return et(n),null;case 31:if(e=n.memoizedState,t===null||t.memoizedState!==null){if(l=Ul(n),e!==null){if(t===null){if(!l)throw Error(b(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(b(557));t[Nt]=n}else nl(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;et(n),t=!1}else e=to(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=e),t=!0;if(!t)return n.flags&256?(Kt(n),n):(Kt(n),null);if((n.flags&128)!==0)throw Error(b(558))}return et(n),null;case 13:if(l=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Ul(n),l!==null&&l.dehydrated!==null){if(t===null){if(!a)throw Error(b(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(b(317));a[Nt]=n}else nl(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;et(n),a=!1}else a=to(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),a=!0;if(!a)return n.flags&256?(Kt(n),n):(Kt(n),null)}return Kt(n),(n.flags&128)!==0?(n.lanes=e,n):(e=l!==null,t=t!==null&&t.memoizedState!==null,e&&(l=n.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==a&&(l.flags|=2048)),e!==t&&e&&(n.child.flags|=8192),Li(n,n.updateQueue),et(n),null);case 4:return Wl(),t===null&&Ss(n.stateNode.containerInfo),n.flags|=67108864,et(n),null;case 10:return Wn(n.type),et(n),null;case 19:if(Jf(n),l=n.memoizedState,l===null)return et(n),null;if(a=(n.flags&128)!==0,i=l.rendering,i===null)if(a)Aa(l,!1);else{if(st!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(i=_u(t),i!==null){for(n.flags|=128,Aa(l,!1),t=i.updateQueue,n.updateQueue=t,Li(n,t),n.subtreeFlags=0,t=e,e=n.child;e!==null;)s0(e,t),e=e.sibling;return Pa(n,Ot.current&1|2),H&&Qn(n,l.treeForkCount),n.child}t=t.sibling}l.tail!==null&&Pt()>ku&&(n.flags|=128,a=!0,Aa(l,!1),n.lanes=4194304)}else{if(!a)if(t=_u(i),t!==null){if(n.flags|=128,a=!0,t=t.updateQueue,n.updateQueue=t,Li(n,t),Aa(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!H)return et(n),null}else 2*Pt()-l.renderingStartTime>ku&&e!==536870912&&(n.flags|=128,a=!0,Aa(l,!1),n.lanes=4194304);l.isBackwards?(i.sibling=n.child,n.child=i):(t=l.last,t!==null?t.sibling=i:n.child=i,l.last=i)}if(l.tail!==null){t=l.tail;t:{for(e=t;e!==null;){if(e.alternate!==null){e=!1;break t}e=e.sibling}e=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Pt(),t.sibling=null,i=Ot.current,i=a?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!e||H?Pa(n,i):(e=i,at(Ct,n),at(Ot,e),Mt===null&&(Mt=n)),H&&Qn(n,l.treeForkCount),t}return et(n),null;case 22:case 23:return Kt(n),Kf(),l=n.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(n.flags|=8192):l&&(n.flags|=8192),l?(e&536870912)!==0&&(n.flags&128)===0&&(et(n),n.subtreeFlags&6&&(n.flags|=8192)):et(n),e=n.updateQueue,e!==null&&Li(n,e.retryQueue),e=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==e&&(n.flags|=2048),t!==null&&_t(Pe),null;case 24:return e=null,t!==null&&(e=t.memoizedState.cache),n.memoizedState.cache!==e&&(n.flags|=2048),Wn(ht),et(n),null;case 25:return null;case 30:return n.flags|=33554432,et(n),null}throw Error(b(156,n.tag))}function Wy(t,n){switch(Xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Wn(ht),Wl(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return yu(n),null;case 31:if(n.memoizedState!==null){if(Kt(n),n.alternate===null)throw Error(b(340));nl()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Kt(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(b(340));nl()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Jf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return Wl(),null;case 10:return Wn(n.type),null;case 22:case 23:return Kt(n),Kf(),t!==null&&_t(Pe),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Wn(ht),null;case 25:return null;default:return null}}function fp(t,n){switch(Xf(n),n.tag){case 3:Wn(ht),Wl();break;case 26:case 27:case 5:yu(n);break;case 4:Wl();break;case 31:n.memoizedState!==null&&Kt(n);break;case 13:Kt(n);break;case 19:Jf(n);break;case 10:Wn(n.type);break;case 22:case 23:Kt(n),Kf(),t!==null&&_t(Pe);break;case 24:Wn(ht)}}function hi(t,n){try{var e=n.updateQueue,l=e!==null?e.lastEffect:null;if(l!==null){var a=l.next;e=a;do{if((e.tag&t)===t){l=void 0;var i=e.create,u=e.inst;l=i(),u.destroy=l}e=e.next}while(e!==a)}}catch(c){K(n,n.return,c)}}function Be(t,n,e){try{var l=n.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var i=a.next;l=i;do{if((l.tag&t)===t){var u=l.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,a=n;var o=e,f=c;try{f()}catch(m){K(a,o,m)}}}l=l.next}while(l!==i)}}catch(m){K(n,n.return,m)}}function sp(t){var n=t.updateQueue;if(n!==null){var e=t.stateNode;try{S0(n,e)}catch(l){K(t,t.return,l)}}}function rp(t,n,e){e.props=cl(t.type,t.memoizedProps),e.state=t.memoizedState;try{e.componentWillUnmount()}catch(l){K(t,n,l)}}function zn(t,n){try{var e=t.ref;if(e!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var a=t.stateNode,i=Jn(t.memoizedProps,a);(a.ref===null||a.ref.name!==i)&&(a.ref=nh(i)),l=a.ref;break;case 7:if(t.stateNode===null){var u=new ln(t);Qt(t.child,!1,Hg,u,void 0,void 0),t.stateNode=u}l=t.stateNode;break;default:l=t.stateNode}typeof e=="function"?t.refCleanup=e(l):e.current=l}}catch(c){K(t,n,c)}}function xt(t,n){var e=t.ref,l=t.refCleanup;if(e!==null)if(typeof l=="function")try{l()}catch(a){K(t,n,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(a){K(t,n,a)}else e.current=null}function wu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var e=0;e<n.length;e++)ih(t.stateNode,n[e])}function qd(t){for(var n=t.return;n!==null&&(ms(n)&&ih(t.stateNode,n.stateNode),!ds(n));)n=n.return}function Ga(t){for(var n=t.return;n!==null&&(ms(n)&&kg(t.stateNode,n.stateNode),!ds(n));)n=n.return}function ds(t){return t.tag===5||t.tag===3||t.tag===27}function ms(t){return t&&t.tag===7&&t.stateNode!==null}function nf(t){var n=t.type,e=t.memoizedProps,l=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":e.autoFocus&&l.focus();break t;case"img":e.src?l.src=e.src:e.srcSet&&(l.srcset=e.srcSet)}}catch(a){K(t,t.return,a)}}function uo(t,n,e){try{var l=t.stateNode;gg(l,t.type,e,n),l[Vt]=n}catch(a){K(t,t.return,a)}}function dp(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ke(t.type)||t.tag===4}function co(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||dp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ke(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ef(t,n,e,l){var a=t.tag;if(a===5||a===6)a=t.stateNode,n?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(a,n):(n=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.appendChild(a),e=e._reactRootContainer,e!=null||n.onclick!==null||(n.onclick=wn)),wu(t,l),G=!0;else if(a!==4&&(a===27&&(wu(t,l),l=null,ke(t.type)&&(e=t.stateNode,n=null)),t=t.child,t!==null))for(ef(t,n,e,l),t=t.sibling;t!==null;)ef(t,n,e,l),t=t.sibling}function Mu(t,n,e,l){var a=t.tag;if(a===5||a===6)a=t.stateNode,n?e.insertBefore(a,n):e.appendChild(a),wu(t,l),G=!0;else if(a!==4&&(a===27&&(wu(t,l),l=null,ke(t.type)&&(e=t.stateNode)),t=t.child,t!==null))for(Mu(t,n,e,l),t=t.sibling;t!==null;)Mu(t,n,e,l),t=t.sibling}function mp(t){var n=t.stateNode,e=t.memoizedProps;try{for(var l=t.type,a=n.attributes;a.length;)n.removeAttributeNode(a[0]);zt(n,l,e),n[Nt]=t,n[Vt]=e}catch(i){K(t,t.return,i)}}var Bu=!1,Jt=null;function Yd(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Bu=!0)}var Cn=null;function jd(){var t=Cn;return Cn=null,t}var Lt=0;function sa(t,n,e,l,a){return Lt=0,pp(t.child,n,e,l,a)}function pp(t,n,e,l,a){for(var i=!1;t!==null;){if(t.tag===5){var u=t.stateNode;if(l!==null){var c=Af(u);l.push(c),c.view&&(i=!0)}else i||Af(u).view&&(i=!0);Bu=!0,Pp(u,Lt===0?n:n+"_"+Lt,e),Lt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&a||pp(t.child,n,e,l,a)&&(i=!0));t=t.sibling}return i}function kn(t,n){for(;t!==null;)t.tag===5?$p(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||kn(t.child,n)),t=t.sibling}function uu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(uu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(b(544));var e=n.name;n=ee(n.default,n.share),n!=="none"&&(sa(t,e,n,null,!1)||kn(t.child,!1))}t=t.sibling}}function lf(t,n){if(t.tag===30){var e=t.stateNode,l=t.memoizedProps,a=Jn(l,e),i=ee(l.default,e.paired?l.share:l.enter);i!=="none"?sa(t,a,i,null,!1)?(uu(t),e.paired||n||$l(t,l.onEnter)):kn(t.child,!1):uu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)lf(t,n),t=t.sibling;else uu(t)}function af(t){if(Jt!==null&&Jt.size!==0){var n=Jt;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.memoizedProps,l=e.name;if(l!=null&&l!=="auto"){var a=n.get(l);if(a!==void 0){var i=ee(e.default,e.share);if(i!=="none"&&(sa(t,l,i,null,!1)?(i=t.stateNode,a.paired=i,i.paired=a,$l(t,e.onShare)):kn(t.child,!1)),n.delete(l),n.size===0)break}}}af(t)}t=t.sibling}}}function uf(t){if(t.tag===30){var n=t.memoizedProps,e=Jn(n,t.stateNode),l=Jt!==null?Jt.get(e):void 0,a=ee(n.default,l!==void 0?n.share:n.exit);a!=="none"&&(sa(t,e,a,null,!1)?l!==void 0?(a=t.stateNode,l.paired=a,a.paired=l,Jt.delete(e),$l(t,n.onShare)):$l(t,n.onExit):kn(t.child,!1)),Jt!==null&&af(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)uf(t),t=t.sibling;else Jt!==null&&af(t)}function hp(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,e=Jn(n,t.stateNode);n=ee(n.default,n.update),t.flags&=-5,n!=="none"&&sa(t,e,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&hp(t);t=t.sibling}}function cf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,kn(t.child,!1))}cf(t)}t=t.sibling}}function cu(t){if(t.tag===30)t.stateNode.paired=null,kn(t.child,!1),cf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)cu(t),t=t.sibling;else cf(t)}function vp(t){for(t=t.child;t!==null;)t.tag===30?kn(t.child,!1):(t.subtreeFlags&33554432)!==0&&vp(t),t=t.sibling}function ps(t,n,e,l,a,i,u){for(var c=!1;n!==null;){if(n.tag===5){var o=n.stateNode;if(i!==null&&Lt<i.length){var f=i[Lt],m=Af(o);(f.view||m.view)&&(c=!0);var y;if(y=(t.flags&4)===0)if(m.clip)y=!0;else{y=f.rect;var r=m.rect;y=y.y!==r.y||y.x!==r.x||y.height!==r.height||y.width!==r.width}y&&(t.flags|=4),m.abs?m=!f.abs:(f=f.rect,m=m.rect,m=f.height!==m.height||f.width!==m.width),m&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Pp(o,Lt===0?e:e+"_"+Lt,a),c&&(t.flags&4)!==0||(Cn===null&&(Cn=[]),Cn.push(o,Lt===0?l:l+"_"+Lt,n.memoizedProps)),Lt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&u?t.flags|=n.flags&32:ps(t,n.child,e,l,a,i,u)&&(c=!0));n=n.sibling}return c}function yp(t,n){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,l=t.stateNode,a=Jn(e,l),i=ee(e.default,e.update);if(n){l=l.clones;var u=l===null?null:l.map(xg)}else u=t.memoizedState,t.memoizedState=null;l=t;var c=t.child;Lt=0,a=ps(l,c,a,a,i,u,!1),(t.flags&4)!==0&&a&&(n||$l(t,e.onUpdate))}else(t.subtreeFlags&33554432)!==0&&yp(t,n);t=t.sibling}}var St=!1,V=!1,En=!1,oo=!1,Gd=typeof WeakSet=="function"?WeakSet:Set,Ut=null,_n=!1,Da=!1,Iu=!1,of=!1;function Ky(t,n,e){if(t=t.containerInfo,Sf=ia,t=e0(t),jf(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var i=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{l.nodeType,u.nodeType}catch{l=null;break t}var c=0,o=-1,f=-1,m=0,y=0,r=t,h=null;n:for(;;){for(var U;r!==l||i!==0&&r.nodeType!==3||(o=c+i),r!==u||a!==0&&r.nodeType!==3||(f=c+a),r.nodeType===3&&(c+=r.nodeValue.length),(U=r.firstChild)!==null;)h=r,r=U;for(;;){if(r===t)break n;if(h===l&&++m===i&&(o=c),h===u&&++y===a&&(f=c),(U=r.nextSibling)!==null)break;r=h,h=r.parentNode}r=U}l=o===-1||f===-1?null:{start:o,end:f}}else l=null}l=l||{start:0,end:0}}else l=null;for(Uf={focusedElem:t,selectionRange:l},ia=!1,e=(e&335544064)===e,Ut=n,n=e?9270:1024;Ut!==null;){if(t=Ut,e&&(l=t.deletions,l!==null))for(i=0;i<l.length;i++)e&&uf(l[i]);if(t.alternate===null&&(t.flags&2)!==0)e&&Yd(t),Ri(e);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&e&&uf(l),Ri(e);continue}else if(l!==null&&l.memoizedState!==null){e&&Yd(t),Ri(e);continue}}l=t.child,(t.subtreeFlags&n)!==0&&l!==null?(l.return=t,Ut=l):(e&&hp(t),Ri(e))}}Jt=null}function Ri(t){for(;Ut!==null;){var n=Ut,e=t,l=n.alternate,a=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){e=void 0,a=l.memoizedProps,l=l.memoizedState;var i=n.stateNode;try{var u=cl(n.type,a);e=i.getSnapshotBeforeUpdate(u,l),i.__reactInternalSnapshotBeforeUpdate=e}catch(c){K(n,n.return,c)}}break;case 3:if((a&1024)!==0){if(l=n.stateNode.containerInfo,e=l.nodeType,e===9)xf(l);else if(e===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":xf(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:e&&l!==null&&(e=Jn(l.memoizedProps,l.stateNode),a=n.memoizedProps,a=ee(a.default,a.update),a!=="none"&&sa(l,e,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(b(163))}if(l=n.sibling,l!==null){l.return=n.return,Ut=l;break}Ut=n.return}}function gp(t,n,e){var l=e.flags;switch(e.tag){case 0:case 11:case 15:On(t,e),l&4&&hi(5,e);break;case 1:if(On(t,e),l&4)if(t=e.stateNode,n===null)try{t.componentDidMount()}catch(u){K(e,e.return,u)}else{var a=cl(e.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(a,n,t.__reactInternalSnapshotBeforeUpdate)}catch(u){K(e,e.return,u)}}l&64&&sp(e),l&512&&zn(e,e.return);break;case 3:if(On(t,e),l&64&&(t=e.updateQueue,t!==null)){if(n=null,e.child!==null)switch(e.child.tag){case 27:case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}try{S0(t,n)}catch(u){K(e,e.return,u)}}break;case 27:n===null&&l&4&&mp(e);case 26:case 5:On(t,e),n===null&&l&4&&nf(e),l&512&&zn(e,e.return);break;case 12:On(t,e);break;case 31:On(t,e),l&4&&Tp(t,e);break;case 13:On(t,e),l&4&&Ap(t,e),l&64&&(t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(e=cg.bind(null,e),jg(t,e))));break;case 22:if(l=e.memoizedState!==null||St,!l){var i=n!==null&&n.memoizedState!==null||V;n=St,a=V,St=l,(V=i)&&!a?(l=2,(e.subtreeFlags&8772)!==0&&(l|=1),yn(t,e,l)):On(t,e),St=n,V=a}break;case 30:On(t,e),l&512&&zn(e,e.return);break;case 7:l&512&&zn(e,e.return);default:On(t,e)}}function ff(t,n){for(t=t.child;t!==null;)bp(t,n),t=t.sibling}function bp(t,n){switch(t.tag){case 5:case 26:try{var e=t.stateNode;if(n){var l=e.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=t.stateNode,i=t.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;a.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(o){K(t,t.return,o)}sf(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,G=!0}catch(o){K(t,t.return,o)}break;case 18:try{var c=t.stateNode;n?lm(c,!0):lm(t.stateNode,!1)}catch(o){K(t,t.return,o)}break;case 22:case 23:t.memoizedState===null&&ff(t,n);break;default:ff(t,n)}}function sf(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var e=t,l=n;switch(e.tag){case 4:bp(e,l);break t;case 22:e.memoizedState===null&&sf(e,l);break t;default:sf(e,l)}}t=t.sibling}}function Sp(t){var n=t.alternate;n!==null&&(t.alternate=null,Sp(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Qu(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var ct=null,jt=!1;function vn(t,n,e){for(e=e.child;e!==null;)Up(t,n,e),e=e.sibling}function Up(t,n,e){if($t&&typeof $t.onCommitFiberUnmount=="function")try{$t.onCommitFiberUnmount(oi,e)}catch{}switch(e.tag){case 26:V||xt(e,n),vn(t,n,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&!V&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:V||xt(e,n),Ga(e);var l=ct,a=jt;ke(e.type)&&(ct=e.stateNode,jt=!1),vn(t,n,e),oh(e.stateNode,e.type,e.memoizedProps),ct=l,jt=a;break;case 5:V||xt(e,n),Ga(e);case 6:if(e.tag===6&&Ga(e),l=ct,a=jt,ct=null,vn(t,n,e),ct=l,jt=a,ct!==null)if(jt)try{(ct.nodeType===9?ct.body:ct.nodeName==="HTML"?ct.ownerDocument.body:ct).removeChild(e.stateNode),G=!0}catch(i){K(e,n,i)}else try{ct.removeChild(e.stateNode),G=!0}catch(i){K(e,n,i)}break;case 18:ct!==null&&(jt?(t=ct,em(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.stateNode),ua(t)):em(ct,e.stateNode));break;case 4:l=ct,a=jt,ct=e.stateNode.containerInfo,jt=!0,vn(t,n,e),ct=l,jt=a;break;case 0:case 11:case 14:case 15:Be(2,e,n),V||Be(4,e,n),vn(t,n,e);break;case 1:V||(xt(e,n),l=e.stateNode,typeof l.componentWillUnmount=="function"&&rp(e,n,l)),vn(t,n,e);break;case 21:vn(t,n,e);break;case 22:V=(l=V)||e.memoizedState!==null,vn(t,n,e),V=l;break;case 30:xt(e,n),vn(t,n,e);break;case 7:V||xt(e,n),vn(t,n,e);break;default:vn(t,n,e)}}function Tp(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ua(t)}catch(e){K(n,n.return,e)}}}function Ap(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ua(t)}catch(e){K(n,n.return,e)}}function Jy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Gd),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Gd),n;default:throw Error(b(435,t.tag))}}function Xi(t,n){var e=Jy(t);n.forEach(function(l){if(!e.has(l)){e.add(l);var a=og.bind(null,t,l);l.then(a,a)}})}function Ht(t,n,e){var l=n.deletions;if(l!==null)for(var a=0;a<l.length;a++){var i=l[a],u=t,c=n,o=c;t:for(;o!==null;){switch(o.tag){case 27:if(ke(o.type)){ct=o.stateNode,jt=!1;break t}break;case 5:ct=o.stateNode,jt=!1;break t;case 3:case 4:ct=o.stateNode.containerInfo,jt=!0;break t}o=o.return}if(ct===null)throw Error(b(160));Up(u,c,i),ct=null,jt=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)xp(n,t,e),n=n.sibling}var gn=null;function xp(t,n,e){var l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var u=l[i];u.ref.impl=u.nextImpl}Ht(n,t,e),kt(t),a&4&&(Be(3,t,t.return),hi(3,t),Be(5,t,t.return));break;case 1:Ht(n,t,e),kt(t),a&512&&(V||l===null||xt(l,l.return)),a&64&&St&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(e=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=e===null?n:e.concat(n))));break;case 26:if(i=gn,Ht(n,t,e),kt(t),a&512&&(V||l===null||xt(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,e=t.memoizedState,l===null)if(e===null)if(t.stateNode===null)if(St)t.stateNode=Fp(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,e=t.memoizedProps,a=i.ownerDocument||i;n:switch(n){case"title":l=a.getElementsByTagName("title")[0],(!l||l[ri]||l[Nt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(n),a.head.insertBefore(l,a.querySelector("head > title"))),zt(l,n,e),l[Nt]=t,Tt(l),n=l;break t;case"link":if(i=rm("link","href",a).get(n+(e.href||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&l.getAttribute("rel")===(e.rel==null?null:e.rel)&&l.getAttribute("title")===(e.title==null?null:e.title)&&l.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){i.splice(u,1);break n}}l=a.createElement(n),zt(l,n,e),a.head.appendChild(l);break;case"meta":if(i=rm("meta","content",a).get(n+(e.content||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("content")===(e.content==null?null:""+e.content)&&l.getAttribute("name")===(e.name==null?null:e.name)&&l.getAttribute("property")===(e.property==null?null:e.property)&&l.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&l.getAttribute("charset")===(e.charSet==null?null:e.charSet)){i.splice(u,1);break n}}l=a.createElement(n),zt(l,n,e),a.head.appendChild(l);break;default:throw Error(b(468,n))}l[Nt]=t,Tt(l),n=l}t.stateNode=n}else St||_f(i,t.type,t.stateNode);else t.stateNode=sm(i,e,t.memoizedProps);else a!==e?(a===null?(n=l.stateNode,n===null||V||n.parentNode.removeChild(n)):a.count--,e===null?St||_f(i,t.type,t.stateNode):sm(i,e,t.memoizedProps)):e===null&&t.stateNode!==null&&uo(t,t.memoizedProps,l.memoizedProps);break;case 27:Ht(n,t,e),kt(t),a&512&&(V||l===null||xt(l,l.return)),l!==null&&a&4&&uo(t,t.memoizedProps,l.memoizedProps);break;case 5:if(i=En,En=!1,Ht(n,t,e),En=i,kt(t),a&512&&(V||l===null||xt(l,l.return)),t.flags&32){n=t.stateNode;try{Jl(n,""),G=!0}catch(m){K(t,t.return,m)}}a&4&&t.stateNode!=null&&(n=t.memoizedProps,uo(t,n,l!==null?l.memoizedProps:n)),a&1024&&(oo=!0);break;case 6:if(Ht(n,t,e),kt(t),a&4){if(t.stateNode===null)throw Error(b(162));n=t.memoizedProps,e=t.stateNode;try{e.nodeValue=n,G=!0}catch(m){K(t,t.return,m)}}break;case 3:if(G=!1,ru=null,i=gn,gn=li(n.containerInfo),Ht(n,t,e),gn=i,kt(t),a&4&&l!==null&&l.memoizedState.isDehydrated)try{ua(n.containerInfo)}catch(m){K(t,t.return,m)}oo&&(oo=!1,Np(t)),G=!1;break;case 4:a=En,En=St,l=Zr(),i=gn,gn=li(t.stateNode.containerInfo),Ht(n,t,e),kt(t),gn=i,G&&Da&&(Iu=!0),G=l,En=a;break;case 12:Ht(n,t,e),kt(t);break;case 31:Ht(n,t,e),kt(t),a&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Xi(t,n)));break;case 13:Ht(n,t,e),kt(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(ac=Pt()),a&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Xi(t,n)));break;case 22:i=t.memoizedState!==null,u=l!==null&&l.memoizedState!==null;var c=St,o=V,f=En;St=c||i,En=f||i,V=o||u,Ht(n,t,e),V=o,En=f,St=c,kt(t),a&8192&&(n=t.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||l===null||u||St||V||(n=u||V,e=St,l=V,St=i||St,V=n,re(t,2),St=e,V=l),!i&&En||ff(t,i)),a&4&&(n=t.updateQueue,n!==null&&(e=n.retryQueue,e!==null&&(n.retryQueue=null,Xi(t,e))));break;case 19:Ht(n,t,e),kt(t),a&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Xi(t,n)));break;case 30:a&512&&(V||l===null||xt(l,l.return)),a=Zr(),i=Da,u=(e&335544064)===e,c=t.memoizedProps,Da=u&&ee(c.default,c.update)!=="none",Ht(n,t,e),kt(t),u&&l!==null&&G&&(t.flags|=4),Da=i,G=a;break;case 21:break;case 7:a&512&&(V||l===null||xt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:Ht(n,t,e),kt(t)}}function kt(t){var n=t.flags;if(n&2){try{for(var e,l=t.return;l!==null;){if(dp(l)){e=l;break}l=l.return}l=null;for(var a=t.return;a!==null;){if(ms(a)){var i=a.stateNode;l===null?l=[i]:l.push(i)}if(ds(a))break;a=a.return}var u=l;if(e==null)throw Error(b(160));switch(e.tag){case 27:var c=e.stateNode,o=co(t);Mu(t,o,c,u);break;case 5:var f=e.stateNode;e.flags&32&&(Jl(f,""),e.flags&=-33);var m=co(t);Mu(t,m,f,u);break;case 3:case 4:var y=e.stateNode.containerInfo,r=co(t);ef(t,r,y,u);break;default:throw Error(b(161))}}catch(h){K(t,t.return,h)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Np(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Np(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ia=!0,n.reset(),ia=!1),t=t.sibling}}function Tl(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ep(n,t),n=n.sibling;else yp(n,!1)}function Ep(t,n){var e=t.alternate;if(e===null)lf(t,!1);else switch(t.tag){case 3:if(of=_n=!1,jd(),Tl(n,t),!_n&&!Iu){if(t=Cn,t!==null)for(var l=0;l<t.length;l+=3){e=t[l];var a=t[l+1];$p(e,t[l+2]),e=e.ownerDocument.documentElement,e!==null&&e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),of=!0}Cn=null;break;case 5:Tl(n,t);break;case 4:l=_n,_n=!1,Tl(n,t),_n&&(Iu=!0),_n=l;break;case 22:t.memoizedState===null&&(e.memoizedState!==null?lf(t,!1):Tl(n,t));break;case 30:l=_n,a=jd(),_n=!1,Tl(n,t),_n&&(t.flags|=4);var i=t.memoizedProps,u=t.stateNode;n=Jn(i,u),u=Jn(e.memoizedProps,u);var c=ee(i.default,i.update);c==="none"?n=!1:(i=e.memoizedState,e.memoizedState=null,e=t.child,Lt=0,n=ps(t,e,n,u,c,i,!0),Lt!==(i===null?0:i.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?($l(t,t.memoizedProps.onUpdate),Cn=a):a!==null&&(a.push.apply(a,Cn),Cn=a),_n=(t.flags&32)!==0?!0:l;break;default:Tl(n,t)}}function On(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)gp(t,n.alternate,n),n=n.sibling}function re(t,n){for(t=t.child;t!==null;){var e=t,l=n;switch(e.tag){case 0:case 11:case 14:case 15:Be(4,e,e.return),re(e,l);break;case 1:xt(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&rp(e,e.return,a),re(e,l);break;case 27:(l&2)!==0&&oh(e.stateNode,e.type,e.memoizedProps);case 5:xt(e,e.return),e.tag!==5&&e.tag!==27||Ga(e),re(e,l);break;case 6:Ga(e);break;case 26:xt(e,e.return),a=e.stateNode,e.memoizedState!==null||a===null||V||a.parentNode.removeChild(a),re(e,l);break;case 22:e.memoizedState===null&&re(e,l);break;case 30:xt(e,e.return),re(e,l);break;case 7:xt(e,e.return);default:re(e,l)}t=t.sibling}}function yn(t,n,e){for(e=(n.subtreeFlags&8772)!==0?e:e&-2,n=n.child;n!==null;){var l=n.alternate,a=t,i=n,u=i.flags,c=(e&1)!==0;switch(i.tag){case 0:case 11:case 15:yn(a,i,e),hi(4,i);break;case 1:if(yn(a,i,e),l=i,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(m){K(l,l.return,m)}if(l=i,a=l.updateQueue,a!==null){var o=l.stateNode;try{var f=a.shared.hiddenCallbacks;if(f!==null)for(a.shared.hiddenCallbacks=null,a=0;a<f.length;a++)b0(f[a],o)}catch(m){K(l,l.return,m)}}c&&u&64&&sp(i),zn(i,i.return);break;case 27:(e&2)!==0&&mp(i);case 5:i.tag!==5&&i.tag!==27||qd(i),yn(a,i,e),c&&l===null&&u&4&&nf(i),zn(i,i.return);break;case 6:qd(i);break;case 26:o=i.stateNode,i.memoizedState!==null||o===null||St||_f(li(o.ownerDocument),i.type,o),yn(a,i,e),c&&l===null&&u&4&&nf(i),zn(i,i.return);break;case 12:yn(a,i,e);break;case 31:yn(a,i,e),c&&u&4&&Tp(a,i);break;case 13:yn(a,i,e),c&&u&4&&Ap(a,i);break;case 22:i.memoizedState===null&&yn(a,i,e),zn(i,i.return);break;case 30:yn(a,i,e),zn(i,i.return);break;case 7:zn(i,i.return);default:yn(a,i,e)}n=n.sibling}}function hs(t,n){var e=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==e&&(t!=null&&t.refCount++,e!=null&&mi(e))}function vs(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&mi(t))}function un(t,n,e,l){var a=(e&335544064)===e;if(n.subtreeFlags&(a?10262:10256))for(n=n.child;n!==null;)_p(t,n,e,l),n=n.sibling;else a&&vp(n)}function _p(t,n,e,l){var a=(e&335544064)===e;a&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&cu(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:un(t,n,e,l),i&2048&&hi(9,n);break;case 1:un(t,n,e,l);break;case 3:un(t,n,e,l),a&&of&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&mi(i)));break;case 12:if(i&2048){un(t,n,e,l),i=n.stateNode;try{var u=n.memoizedProps,c=u.id,o=u.onPostCommit;typeof o=="function"&&o(c,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(f){K(n,n.return,f)}}else un(t,n,e,l);break;case 31:un(t,n,e,l);break;case 13:un(t,n,e,l);break;case 23:break;case 22:u=n.stateNode,c=n.alternate,n.memoizedState!==null?(a&&c!==null&&c.memoizedState===null&&cu(c),u._visibility&2?un(t,n,e,l):La(t,n)):(a&&c!==null&&c.memoizedState!==null&&cu(n),u._visibility&2?un(t,n,e,l):(u._visibility|=2,xl(t,n,e,l,(n.subtreeFlags&10256)!==0||!1))),i&2048&&hs(c,n);break;case 24:un(t,n,e,l),i&2048&&vs(n.alternate,n);break;case 30:a&&(i=n.alternate,i!==null&&(kn(i.child,!0),kn(n.child,!0))),un(t,n,e,l);break;default:un(t,n,e,l)}}function xl(t,n,e,l,a){for(a=a&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=t,u=n,c=e,o=l,f=u.flags;switch(u.tag){case 0:case 11:case 15:xl(i,u,c,o,a),hi(8,u);break;case 23:break;case 22:var m=u.stateNode;u.memoizedState!==null?m._visibility&2?xl(i,u,c,o,a):La(i,u):(m._visibility|=2,xl(i,u,c,o,a)),a&&f&2048&&hs(u.alternate,u);break;case 24:xl(i,u,c,o,a),a&&f&2048&&vs(u.alternate,u);break;default:xl(i,u,c,o,a)}n=n.sibling}}function La(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var e=t,l=n,a=l.flags;switch(l.tag){case 22:La(e,l),a&2048&&hs(l.alternate,l);break;case 24:La(e,l),a&2048&&vs(l.alternate,l);break;default:La(e,l)}n=n.sibling}}var Ze=8192;function Xe(t,n,e){if(t.subtreeFlags&Ze)for(t=t.child;t!==null;)Op(t,n,e),t=t.sibling}function Op(t,n,e){switch(t.tag){case 26:Xe(t,n,e),t.flags&Ze&&(t.memoizedState!==null?t1(e,gn,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&mm(e,t)));break;case 5:Xe(t,n,e),t.flags&Ze&&(t=t.stateNode,(n&335544128)===n&&mm(e,t));break;case 3:case 4:var l=gn;gn=li(t.stateNode.containerInfo),Xe(t,n,e),gn=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Ze,Ze=16777216,Xe(t,n,e),Ze=l):Xe(t,n,e));break;case 30:if((t.flags&Ze)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var a=t.stateNode;a.paired=null,Jt===null&&(Jt=new Map),Jt.set(l,a)}Xe(t,n,e);break;default:Xe(t,n,e)}}function zp(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function xa(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var e=0;e<n.length;e++){var l=n[e];Ut=l,Dp(l,t)}zp(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Cp(t),t=t.sibling}function Cp(t){switch(t.tag){case 0:case 11:case 15:xa(t),t.flags&2048&&Be(9,t,t.return);break;case 3:xa(t);break;case 12:xa(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,ou(t)):xa(t);break;default:xa(t)}}function ou(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var e=0;e<n.length;e++){var l=n[e];Ut=l,Dp(l,t)}zp(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Be(8,n,n.return),ou(n);break;case 22:e=n.stateNode,e._visibility&2&&(e._visibility&=-3,ou(n));break;default:ou(n)}t=t.sibling}}function Dp(t,n){for(;Ut!==null;){var e=Ut;switch(e.tag){case 0:case 11:case 15:Be(8,e,n);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var l=e.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:mi(e.memoizedState.cache)}if(l=e.child,l!==null)l.return=e,Ut=l;else t:for(e=t;Ut!==null;){l=Ut;var a=l.sibling,i=l.return;if(Sp(l),l===e){Ut=null;break t}if(a!==null){a.return=i,Ut=a;break t}Ut=i}}}var Fy={getCacheForType:function(t){var n=Et(ht),e=n.data.get(t);return e===void 0&&(e=t(),n.data.set(t,e)),e},cacheSignal:function(){return Et(ht).controller.signal}},Py=typeof WeakMap=="function"?WeakMap:Map,R=0,P=null,q=null,Y=0,Z=0,Zt=null,ge=!1,ra=!1,ys=!1,te=0,st=0,Ie=0,tl=0,Hu=0,Ft=0,Pl=0,Ra=null,Gt=null,rf=!1,ac=0,wp=0,ku=1/0,qu=null,_e=null,ot=0,Sn=null,ol=null,Hn=0,df=0,mf=null,Mp=null,Ql=null,Vl=null,Zl=null,Xa=0,fu=null;function nn(){return(R&2)!==0&&Y!==0?Y&-Y:D.T!==null?bs():km()}function Bp(){if(Ft===0)if((Y&536870912)===0||H){var t=Di;Di<<=1,(Di&3932160)===0&&(Di=262144),Ft=t}else Ft=536870912;return t=Ct.current,t!==null&&(t.flags|=32),Ft}function $l(t,n){if(n!=null){var e=t.stateNode,l=e.ref;l===null&&(l=e.ref=nh(Jn(t.memoizedProps,e))),Vl===null&&(Vl=[]),Vl.push(n.bind(null,l))}}function Xt(t,n,e){(t===P&&(Z===2||Z===9)||t.cancelPendingCommit!==null)&&(ta(t,0),be(t,Y,Ft,!1)),si(t,e),((R&2)===0||t!==P)&&(t===P&&((R&2)===0&&(tl|=e),st===4&&be(t,Y,Ft,!1)),Yn(t))}function Ip(t,n,e){if((R&6)!==0)throw Error(b(327));var l=!e&&(n&127)===0&&(n&t.expiredLanes)===0||fi(t,n),a=l?ng(t,n):fo(t,n,!0),i=l;do{if(a===0){ra&&!l&&be(t,n,0,!1);break}else{if(e=t.current.alternate,i&&!$y(e)){a=fo(t,n,!1),i=!1;continue}if(a===2){if(i=n,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){n=u;t:{var c=t;a=Ra;var o=c.current.memoizedState.isDehydrated;if(o&&(ta(c,u).flags|=256),u=fo(c,u,!1),u!==2&&u!==6){if(ys&&!o){c.errorRecoveryDisabledLanes|=i,tl|=i,a=4;break t}i=Gt,Gt=a,i!==null&&(Gt===null?Gt=i:Gt.push.apply(Gt,i))}a=u}if(i=!1,a!==2)continue}}if(a===1){ta(t,0),be(t,n,0,!0);break}t:{switch(l=t,i=a,i){case 0:case 1:throw Error(b(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:be(l,n,Ft,!ge);break t;case 2:Gt=null;break;case 3:case 5:break;default:throw Error(b(329))}if((n&62914560)===n&&(a=ac+300-Pt(),10<a)){if(be(l,n,Ft,!ge),Xu(l,0,!0)!==0)break t;Hn=n,l.timeoutHandle=Us(Ld.bind(null,l,e,Gt,qu,rf,n,Ft,tl,Pl,ge,i,"Throttled",-0,0),a);break t}Ld(l,e,Gt,qu,rf,n,Ft,tl,Pl,ge,i,null,-0,0)}}break}while(!0);Yn(t)}function Ld(t,n,e,l,a,i,u,c,o,f,m,y,r,h){t.timeoutHandle=-1;var U=n.subtreeFlags,T=(i&335544064)===i;if(y=null,(T||U&8192||(U&16785408)===16785408)&&(y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wn},Jt=null,Op(n,i,y),T&&(U=y,T=t.containerInfo,T=(T.nodeType===9?T:T.ownerDocument).__reactViewTransition,T!=null&&(U.count++,U.waitingForViewTransition=!0,U=ai.bind(U),T.finished.then(U,U))),U=(i&62914560)===i?ac-Pt():(i&4194048)===i?wp-Pt():0,U=n1(y,U),U!==null)){Hn=i,t.cancelPendingCommit=U(Xd.bind(null,t,n,i,e,l,a,u,c,o,f,m,y,null,r,h)),be(t,i,u,!f);return}Xd(t,n,i,e,l,a,u,c,o,f,m,y)}function $y(t){for(var n=t;;){var e=n.tag;if((e===0||e===11||e===15)&&n.flags&16384&&(e=n.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var l=0;l<e.length;l++){var a=e[l],i=a.getSnapshot;a=a.value;try{if(!en(i(),a))return!1}catch{return!1}}if(e=n.child,n.subtreeFlags&16384&&e!==null)e.return=n,n=e;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function be(t,n,e,l){n=wm(t,n),n&=~Hu,n&=~tl,t.suspendedLanes|=n,t.pingedLanes&=~n,l&&(t.warmLanes|=n),l=t.expirationTimes;for(var a=n;0<a;){var i=31-tn(a),u=1<<i;l[i]=-1,a&=~u}e!==0&&Bm(t,e,n)}function ic(){return(R&6)===0?(vi(0,!1),!1):!0}function gs(){if(q!==null){if(Z===0)var t=q.return;else t=q,Vn=ml=null,ns(t),Ll=null,Fa=0,t=q;for(;t!==null;)fp(t.alternate,t),t=t.return;q=null}}function ta(t,n){var e=t.timeoutHandle;return e!==-1&&(t.timeoutHandle=-1,Ug(e)),e=t.cancelPendingCommit,e!==null&&(t.cancelPendingCommit=null,e()),Hn=0,gs(),P=t,q=e=Zn(t.current,null),Y=n,Z=0,Zt=null,ge=!1,ra=fi(t,n),ys=!1,Pl=Ft=Hu=tl=Ie=st=0,Gt=Ra=null,rf=!1,te=wm(t,n),Ku(),e}function Hp(t,n){B=null,D.H=Cu,n===fa||n===Pu?(n=hd(),Z=3):n===Zf?(n=hd(),Z=4):Z=n===fs?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Zt=n,q===null&&(st=1,Du(t,rn(n,t.current)))}function kp(){var t=Ct.current;return t===null?!0:(Y&4194048)===Y?Mt===null:(Y&62914560)===Y||(Y&536870912)!==0?t===Mt:!1}function qp(){var t=D.H;return D.H=Cu,t===null?Cu:t}function Yp(){var t=D.A;return D.A=Fy,t}function Yu(){st=4,ge||(Y&4194048)!==Y&&Ct.current!==null||(ra=!0),(Ie&134217727)===0&&(tl&134217727)===0||P===null||be(P,Y,Ft,!1)}function fo(t,n,e){var l=R;R|=2;var a=qp(),i=Yp();(P!==t||Y!==n)&&(qu=null,ta(t,n)),n=!1;var u=st;t:do try{if(Z!==0&&q!==null){var c=q,o=Zt;switch(Z){case 8:gs(),u=6;break t;case 3:case 2:case 9:case 6:Ct.current===null&&(n=!0);var f=Z;if(Z=0,Zt=null,kl(t,c,o,f),e&&ra){u=0;break t}break;default:f=Z,Z=0,Zt=null,kl(t,c,o,f)}}tg(),u=st;break}catch(m){Hp(t,m)}while(!0);return n&&t.shellSuspendCounter++,Vn=ml=null,R=l,D.H=a,D.A=i,q===null&&(P=null,Y=0,Ku()),u}function tg(){for(;q!==null;)jp(q)}function ng(t,n){var e=R;R|=2;var l=qp(),a=Yp();P!==t||Y!==n?(qu=null,ku=Pt()+500,ta(t,n)):ra=fi(t,n);t:do try{if(Z!==0&&q!==null){n=q;var i=Zt;n:switch(Z){case 1:Z=0,Zt=null,kl(t,n,i,1);break;case 2:case 9:if(pd(i)){Z=0,Zt=null,Rd(n);break}n=function(){Z!==2&&Z!==9||P!==t||(Z=7),Yn(t)},i.then(n,n);break t;case 3:Z=7;break t;case 4:Z=5;break t;case 7:pd(i)?(Z=0,Zt=null,Rd(n)):(Z=0,Zt=null,kl(t,n,i,7));break;case 5:var u=null;switch(q.tag){case 26:u=q.memoizedState;case 5:case 27:var c=q;if(u?rh(u):c.stateNode.complete){Z=0,Zt=null;var o=c.sibling;if(o!==null)q=o;else{var f=c.return;f!==null?(q=f,uc(f)):q=null}break n}}Z=0,Zt=null,kl(t,n,i,5);break;case 6:Z=0,Zt=null,kl(t,n,i,6);break;case 8:gs(),st=6;break t;default:throw Error(b(462))}}eg();break}catch(m){Hp(t,m)}while(!0);return Vn=ml=null,D.H=l,D.A=a,R=e,q!==null?0:(P=null,Y=0,Ku(),st)}function eg(){for(;q!==null&&!bv();)jp(q)}function jp(t){var n=op(t.alternate,t,te);t.memoizedProps=t.pendingProps,n===null?uc(t):q=n}function Rd(t){var n=t,e=n.alternate;switch(n.tag){case 15:case 0:n=Dd(e,n,n.pendingProps,n.type,void 0,Y);break;case 11:n=Dd(e,n,n.pendingProps,n.type.render,n.ref,Y);break;case 5:ns(n);var l=n;l===At&&(H?(Au(l),l.tag===5&&l.stateNode!=null&&(lt=l.stateNode)):(Au(l),H=!0));default:fp(e,n),n=q=s0(n,te),n=op(e,n,te)}t.memoizedProps=t.pendingProps,n===null?uc(t):q=n}function kl(t,n,e,l){Vn=ml=null,ns(n),Ll=null,Fa=0;var a=n.return;try{if(Ry(t,a,n,e,Y)){st=1,Du(t,rn(e,t.current)),q=null;return}}catch(i){if(a!==null)throw q=a,i;st=1,Du(t,rn(e,t.current)),q=null;return}n.flags&32768?(H||l===1?t=!0:ra||(Y&536870912)!==0?t=!1:(ge=t=!0,(l===2||l===9||l===3||l===6)&&(l=Ct.current,l!==null&&l.tag===13&&(l.flags|=16384))),Gp(n,t)):uc(n)}function uc(t){var n=t;do{if((n.flags&32768)!==0){Gp(n,ge);return}t=n.return;var e=Zy(n.alternate,n,te);if(e!==null){q=e;return}if(n=n.sibling,n!==null){q=n;return}q=n=t}while(n!==null);st===0&&(st=5)}function Gp(t,n){do{var e=Wy(t.alternate,t);if(e!==null){e.flags&=32767,q=e;return}if(e=t.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!n&&(t=t.sibling,t!==null)){q=t;return}q=t=e}while(t!==null);st=6,q=null}function Xd(t,n,e,l,a,i,u,c,o,f,m,y){t.cancelPendingCommit=null;do cc();while(ot!==0);if((R&6)!==0)throw Error(b(327));if(n!==null){if(n===t.current)throw Error(b(177));t===P&&(q=P=null,Y=0),ol=n,Sn=t,Hn=e,mf=a,Mp=l,lg(t,n,e,u,c,o,y)}}function lg(t,n,e,l,a,i,u){var c=n.lanes|n.childLanes;if(df=c,c|=Gf,zv(t,e,c,l,a,i),Vl=null,(e&335544064)===e?(Zl=Dy(t),l=10262):(Zl=null,l=10256),(n.subtreeFlags&l)!==0||(n.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,fg(gu,function(){return yf(),null})):(t.callbackNode=null,t.callbackPriority=0),Bu=!1,l=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||l){l=D.T,D.T=null,a=X.p,X.p=2,i=R,R|=4;try{Ky(t,n,e)}finally{R=i,X.p=a,D.T=l}}ot=1,Bu?Ql=_g(u,t.containerInfo,Zl,pf,hf,ig,vf,yf,ag,null,null):(pf(),hf(),vf())}function ag(t){if(ot!==0){var n=Sn.onRecoverableError;n(t,{componentStack:null})}}function ig(){ot===3&&(ot=0,Ep(ol,Sn),ot=4)}function pf(){if(ot===1){ot=0;var t=Sn,n=ol,e=Hn,l=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||l){l=D.T,D.T=null;var a=X.p;X.p=2;var i=R;R|=4;try{Da=Iu=!1,xp(n,t,e),e=Uf;var u=e0(t.containerInfo),c=e.focusedElem,o=e.selectionRange;if(u!==c&&c&&c.ownerDocument&&n0(c.ownerDocument.documentElement,c)){if(o!==null&&jf(c)){var f=o.start,m=o.end;if(m===void 0&&(m=f),"selectionStart"in c)c.selectionStart=f,c.selectionEnd=Math.min(m,c.value.length);else{var y=c.ownerDocument||document,r=y&&y.defaultView||window;if(r.getSelection){var h=r.getSelection(),U=c.textContent.length,T=Math.min(o.start,U),O=o.end===void 0?T:Math.min(o.end,U);!h.extend&&T>O&&(u=O,O=T,T=u);var p=ud(c,T),d=ud(c,O);if(p&&d&&(h.rangeCount!==1||h.anchorNode!==p.node||h.anchorOffset!==p.offset||h.focusNode!==d.node||h.focusOffset!==d.offset)){var v=y.createRange();v.setStart(p.node,p.offset),h.removeAllRanges(),T>O?(h.addRange(v),h.extend(d.node,d.offset)):(v.setEnd(d.node,d.offset),h.addRange(v))}}}}for(y=[],h=c;h=h.parentNode;)h.nodeType===1&&y.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<y.length;c++){var g=y[c];g.element.scrollLeft=g.left,g.element.scrollTop=g.top}}ia=!!Sf,Uf=Sf=null}finally{R=i,X.p=a,D.T=l}}t.current=n,ot=2}}function hf(){if(ot===2){ot=0;var t=Sn,n=ol,e=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||e){e=D.T,D.T=null;var l=X.p;X.p=2;var a=R;R|=4;try{gp(t,n.alternate,n)}finally{R=a,X.p=l,D.T=e}}ot=3}}function vf(){if(ot===4||ot===3){ot=0;var t=Ql;Ql=null,Sv();var n=Sn,e=ol,l=Hn,a=Mp,i=(l&335544064)===l?10262:10256;if((e.subtreeFlags&i)!==0||(e.flags&i)!==0?ot=5:(ot=0,ol=Sn=null,Lp(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(_e=null),Bf(l),e=e.stateNode,$t&&typeof $t.onCommitFiberRoot=="function")try{$t.onCommitFiberRoot(oi,e,void 0,(e.current.flags&128)===128)}catch{}if(a!==null){e=D.T,i=X.p,X.p=2,D.T=null;try{for(var u=n.onRecoverableError,c=0;c<a.length;c++){var o=a[c];u(o.value,{componentStack:o.stack})}}finally{D.T=e,X.p=i}}if(a=Vl,u=Zl,Zl=null,a!==null&&(Vl=null,u===null&&(u=[]),t!==null))for(o=0;o<a.length;o++)e=(0,a[o])(u),e!==void 0&&t.finished.finally(e);(Hn&3)!==0&&cc(),Yn(n),i=n.pendingLanes,(l&261930)!==0&&(i&42)!==0?n===fu?Xa++:(Xa=0,fu=n):(Xa=0,fu=null),vi(0,!1)}}function Lp(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,mi(n)))}function cc(){return Ql!==null&&(Ql.skipTransition(),Ql=null),pf(),hf(),vf(),yf()}function yf(){if(ot!==5)return!1;var t=Sn,n=df;df=0;var e=Bf(Hn),l=D.T,a=X.p;try{X.p=32>e?32:e,D.T=null,e=mf,mf=null;var i=Sn,u=Hn;if(ot=0,ol=Sn=null,Hn=0,(R&6)!==0)throw Error(b(331));var c=R;if(R|=4,Cp(i.current),_p(i,i.current,u,e),R=c,vi(0,!1),$t&&typeof $t.onPostCommitFiberRoot=="function")try{$t.onPostCommitFiberRoot(oi,i)}catch{}return!0}finally{X.p=a,D.T=l,Lp(t,n)}}function Qd(t,n,e){n=rn(e,n),n=Ko(t.stateNode,n,2),t=xe(t,n,2),t!==null&&(si(t,2),Yn(t))}function K(t,n,e){if(t.tag===3)Qd(t,t,e);else for(;n!==null;){if(n.tag===3){Qd(n,t,e);break}else if(n.tag===1){var l=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(_e===null||!_e.has(l))){t=rn(e,t),e=lp(2),l=xe(n,e,2),l!==null&&(ap(e,l,n,t),si(l,2),Yn(l));break}}n=n.return}}function so(t,n,e){var l=t.pingCache;if(l===null){l=t.pingCache=new Py;var a=new Set;l.set(n,a)}else a=l.get(n),a===void 0&&(a=new Set,l.set(n,a));a.has(e)||(ys=!0,a.add(e),t=ug.bind(null,t,n,e),n.then(t,t))}function ug(t,n,e){var l=t.pingCache;l!==null&&l.delete(n),t.pingedLanes|=t.suspendedLanes&e,t.warmLanes&=~e,P===t&&(Y&e)===e&&((st===4||st===3&&(Y&62914560)===Y&&300>Pt()-ac)&&(R&2)===0?ta(t,0):Hu|=e,Pl===Y&&(Pl=0)),Yn(t)}function Rp(t,n){n===0&&(n=Mm()),t=dl(t,n),t!==null&&(si(t,n),Yn(t))}function cg(t){var n=t.memoizedState,e=0;n!==null&&(e=n.retryLane),Rp(t,e)}function og(t,n){var e=0;switch(t.tag){case 31:case 13:var l=t.stateNode,a=t.memoizedState;a!==null&&(e=a.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(b(314))}l!==null&&l.delete(n),Rp(t,e)}function fg(t,n){return wf(t,n)}var na=null,Nl=null,gf=!1,ju=!1,ro=!1,Se=0;function Yn(t){t!==Nl&&t.next===null&&(Nl===null?na=Nl=t:Nl=Nl.next=t),ju=!0,gf||(gf=!0,rg())}function vi(t,n){if(!ro&&ju){ro=!0;do for(var e=!1,l=na;l!==null;){if(!n)if(t!==0){var a=l.pendingLanes;if(a===0)var i=0;else{var u=l.suspendedLanes,c=l.pingedLanes;i=(1<<31-tn(42|t)+1)-1,i&=a&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(e=!0,Vd(l,i))}else i=Y,i=Xu(l,l===P?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||fi(l,i)||(e=!0,Vd(l,i));l=l.next}while(e);ro=!1}}function sg(){Xp()}function Xp(){ju=gf=!1;var t=0;Se!==0&&Sg()&&(t=Se);for(var n=Pt(),e=null,l=na;l!==null;){var a=l.next,i=Qp(l,n);i===0?(l.next=null,e===null?na=a:e.next=a,a===null&&(Nl=e)):(e=l,(t!==0||(i&3)!==0)&&(ju=!0)),l=a}ot!==0&&ot!==5||vi(t,!1),Se!==0&&(Se=0)}function Qp(t,n){for(var e=t.suspendedLanes,l=t.pingedLanes,a=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-tn(i),c=1<<u,o=a[u];o===-1?((c&e)===0||(c&l)!==0)&&(a[u]=Ov(c,n)):o<=n&&(t.expiredLanes|=c),i&=~c}if(n=P,e=Y,e=Xu(t,t===n?e:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,e===0||t===n&&(Z===2||Z===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Rc(l),t.callbackNode=null,t.callbackPriority=0;if((e&3)===0||fi(t,e)){if(n=e&-e,n===t.callbackPriority)return n;switch(l!==null&&Rc(l),Bf(e)){case 2:case 8:e=Cm;break;case 32:e=gu;break;case 268435456:e=Dm;break;default:e=gu}return l=Vp.bind(null,t),e=wf(e,l),t.callbackPriority=n,t.callbackNode=e,n}return l!==null&&l!==null&&Rc(l),t.callbackPriority=2,t.callbackNode=null,2}function Vp(t,n){if(ot!==0&&ot!==5)return t.callbackNode=null,t.callbackPriority=0,null;var e=t.callbackNode;if(cc()&&t.callbackNode!==e)return null;var l=Y;return l=Xu(t,t===P?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(Ip(t,l,n),Qp(t,Pt()),t.callbackNode!=null&&t.callbackNode===e?Vp.bind(null,t):null)}function Vd(t,n){if(cc())return null;Ip(t,n,!0)}function rg(){Tg(function(){(R&6)!==0?wf(zm,sg):Xp()})}function bs(){if(Se===0){var t=al;t===0&&(t=Ci,Ci<<=1,(Ci&261888)===0&&(Ci=256)),Se=t}return Se}function Zd(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Fi(t)}function dg(t,n,e,l,a){if(n==="submit"&&e&&e.stateNode===a){var i=Zd((a[Vt]||null).action),u=l.submitter;u&&(n=(n=u[Vt]||null)?Zd(n.formAction):u.getAttribute("formAction"),n!==null&&(i=n,u=null));var c=new Vu("action","action",null,l,a);t.push({event:c,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Se!==0){var o=new FormData(a,u);Zo(e,{pending:!0,data:o,method:a.method,action:i},null,o)}}else typeof i=="function"&&(c.preventDefault(),o=new FormData(a,u),Zo(e,{pending:!0,data:o,method:a.method,action:i},i,o))},currentTarget:a}]})}}for(Qi=0;Qi<Ho.length;Qi++)Vi=Ho[Qi],Wd=Vi.toLowerCase(),Kd=Vi[0].toUpperCase()+Vi.slice(1),Un(Wd,"on"+Kd);var Vi,Wd,Kd,Qi;Un(a0,"onAnimationEnd");Un(i0,"onAnimationIteration");Un(u0,"onAnimationStart");Un("dblclick","onDoubleClick");Un("focusin","onFocus");Un("focusout","onBlur");Un(Ay,"onTransitionRun");Un(xy,"onTransitionStart");Un(Ny,"onTransitionCancel");Un(c0,"onTransitionEnd");Kl("onMouseEnter",["mouseout","mouseover"]);Kl("onMouseLeave",["mouseout","mouseover"]);Kl("onPointerEnter",["pointerout","pointerover"]);Kl("onPointerLeave",["pointerout","pointerover"]);sl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));sl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));sl("onBeforeInput",["compositionend","keypress","textInput","paste"]);sl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));sl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));sl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ti="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ti));function Zp(t,n){n=(n&4)!==0;for(var e=0;e<t.length;e++){var l=t[e],a=l.event;l=l.listeners;t:{var i=void 0;if(n)for(var u=l.length-1;0<=u;u--){var c=l[u],o=c.instance,f=c.currentTarget;if(c=c.listener,o!==i&&a.isPropagationStopped())break t;i=c,a.currentTarget=f;try{i(a)}catch(m){Su(m)}a.currentTarget=null,i=o}else for(u=0;u<l.length;u++){if(c=l[u],o=c.instance,f=c.currentTarget,c=c.listener,o!==i&&a.isPropagationStopped())break t;i=c,a.currentTarget=f;try{i(a)}catch(m){Su(m)}a.currentTarget=null,i=o}}}}function k(t,n){var e=n[Rr];e===void 0&&(e=n[Rr]=new Set);var l=t+"__bubble";e.has(l)||(Wp(n,t,2,!1),e.add(l))}function mo(t,n,e){var l=0;n&&(l|=4),Wp(e,t,l,n)}var Zi="_reactListening"+Math.random().toString(36).slice(2);function Ss(t){if(!t[Zi]){t[Zi]=!0,Ym.forEach(function(e){e!=="selectionchange"&&(mg.has(e)||mo(e,!1,t),mo(e,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Zi]||(n[Zi]=!0,mo("selectionchange",!1,n))}}function Wp(t,n,e,l){switch(gh(n)){case 2:var a=i1;break;case 8:a=u1;break;default:a=_s}e=a.bind(null,n,e,t),a=void 0,!wo||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(a=!0),l?a!==void 0?t.addEventListener(n,e,{capture:!0,passive:a}):t.addEventListener(n,e,!0):a!==void 0?t.addEventListener(n,e,{passive:a}):t.addEventListener(n,e,!1)}function po(t,n,e,l,a){var i=l;if((n&1)===0&&(n&2)===0&&l!==null)t:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var c=l.stateNode.containerInfo;if(c===a)break;if(u===4)for(u=l.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===a)return;u=u.return}for(;c!==null;){if(u=We(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){l=i=u;continue t}c=c.parentNode}}l=l.return}Zm(function(){var f=i,m=Hf(e),y=[];t:{var r=o0.get(t);if(r!==void 0){var h=Vu,U=t;switch(t){case"keypress":if($i(e)===0)break t;case"keydown":case"keyup":h=$v;break;case"focusin":U="focus",h=Kc;break;case"focusout":U="blur",h=Kc;break;case"beforeblur":case"afterblur":h=Kc;break;case"click":if(e.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Fr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Gv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=ay;break;case a0:case i0:case u0:h=Xv;break;case c0:h=uy;break;case"scroll":case"scrollend":h=Yv;break;case"wheel":h=oy;break;case"copy":case"cut":case"paste":h=Vv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=$r;break;case"submit":h=ey;break;case"toggle":case"beforetoggle":h=sy}var T=(n&4)!==0,O=!T&&(t==="scroll"||t==="scrollend"),p=T?r!==null?r+"Capture":null:r;T=[];for(var d=f,v;d!==null;){var g=d;if(v=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||v===null||p===null||(g=Va(d,p),g!=null&&T.push(ni(d,g,v))),O)break;d=d.return}0<T.length&&(r=new h(r,U,null,e,m),y.push({event:r,listeners:T}))}}if((n&7)===0){t:{if(h=t==="mouseover"||t==="pointerover",r=t==="mouseout"||t==="pointerout",h&&e!==Do&&(U=e.relatedTarget||e.fromElement)&&(We(U)||U[ca]))break t;(r||h)&&(U=m.window===m?m:(h=m.ownerDocument)?h.defaultView||h.parentWindow:window,r?(h=e.relatedTarget||e.toElement,r=f,h=h?We(h):null,h!==null&&(O=ci(h),T=h.tag,h!==O||T!==5&&T!==27&&T!==6)&&(h=null)):(r=null,h=f),r!==h&&(T=Fr,g="onMouseLeave",p="onMouseEnter",d="mouse",(t==="pointerout"||t==="pointerover")&&(T=$r,g="onPointerLeave",p="onPointerEnter",d="pointer"),O=r==null?U:za(r),v=h==null?U:za(h),U=new T(g,d+"leave",r,e,m),U.target=O,U.relatedTarget=v,g=null,We(m)===f&&(T=new T(p,d+"enter",h,e,m),T.target=v,T.relatedTarget=O,g=T),O=g,T=r&&h?bo(r,h,pg):null,r!==null&&Jd(y,U,r,T,!1),h!==null&&O!==null&&Jd(y,O,h,T,!0)))}t:{if(r=f?za(f):window,h=r.nodeName&&r.nodeName.toLowerCase(),h==="select"||h==="input"&&r.type==="file")var A=ld;else if(ed(r))if($m)A=Sy;else{A=gy;var C=yy}else h=r.nodeName,!h||h.toLowerCase()!=="input"||r.type!=="checkbox"&&r.type!=="radio"?f&&If(f.elementType)&&(A=ld):A=by;if(A&&(A=A(t,f))){Pm(y,A,e,m);break t}C&&C(t,r,f)}switch(C=f?za(f):window,t){case"focusin":(ed(C)||C.contentEditable==="true")&&(Dl=C,Bo=f,Ba=null);break;case"focusout":Ba=Bo=Dl=null;break;case"mousedown":Io=!0;break;case"contextmenu":case"mouseup":case"dragend":Io=!1,cd(y,e,m);break;case"selectionchange":if(Ty)break;case"keydown":case"keyup":cd(y,e,m)}var x;if(Yf)t:{switch(t){case"compositionstart":var E="onCompositionStart";break t;case"compositionend":E="onCompositionEnd";break t;case"compositionupdate":E="onCompositionUpdate";break t}E=void 0}else Cl?Jm(t,e)&&(E="onCompositionEnd"):t==="keydown"&&e.keyCode===229&&(E="onCompositionStart");E&&(Km&&e.locale!=="ko"&&(Cl||E!=="onCompositionStart"?E==="onCompositionEnd"&&Cl&&(x=Wm()):(ve=m,kf="value"in ve?ve.value:ve.textContent,Cl=!0)),C=Gu(f,E),0<C.length&&(E=new Pr(E,t,null,e,m),y.push({event:E,listeners:C}),x?E.data=x:(x=Fm(e),x!==null&&(E.data=x)))),(x=dy?my(t,e):py(t,e))&&(E=Gu(f,"onBeforeInput"),0<E.length&&(C=new Pr("onBeforeInput","beforeinput",null,e,m),y.push({event:C,listeners:E}),C.data=x)),dg(y,t,f,e,m)}Zp(y,n)})}function ni(t,n,e){return{instance:t,listener:n,currentTarget:e}}function Gu(t,n){for(var e=n+"Capture",l=[];t!==null;){var a=t,i=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||i===null||(a=Va(t,e),a!=null&&l.unshift(ni(t,a,i)),a=Va(t,n),a!=null&&l.push(ni(t,a,i))),t.tag===3)return l;t=t.return}return[]}function pg(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Jd(t,n,e,l,a){for(var i=n._reactName,u=[];e!==null&&e!==l;){var c=e,o=c.alternate,f=c.stateNode;if(c=c.tag,o!==null&&o===l)break;c!==5&&c!==26&&c!==27||f===null||(o=f,a?(f=Va(e,i),f!=null&&u.unshift(ni(e,f,o))):a||(f=Va(e,i),f!=null&&u.push(ni(e,f,o)))),e=e.return}u.length!==0&&t.push({event:n,listeners:u})}var hg=/\r\n?/g,vg=/\u0000|\uFFFD/g;function Fd(t){return(typeof t=="string"?t:""+t).replace(hg,`
`).replace(vg,"")}function Kp(t,n){return n=Fd(n),Fd(t)===n}function W(t,n,e,l,a,i){switch(e){case"children":if(typeof l=="string")n==="body"||n==="textarea"&&l===""||Jl(t,l);else if(typeof l=="number"||typeof l=="bigint")n!=="body"&&Jl(t,""+l);else return;break;case"className":Mi(t,"class",l);break;case"tabIndex":Mi(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Mi(t,e,l);break;case"style":Vm(t,l,i);return;case"data":if(n!=="object"){Mi(t,"data",l);break}case"src":case"href":if(l===""&&(n!=="a"||e!=="href")){t.removeAttribute(e);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(e);break}l=Fi(l),t.setAttribute(e,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(e==="formAction"?(n!=="input"&&W(t,n,"name",a.name,a,null),W(t,n,"formEncType",a.formEncType,a,null),W(t,n,"formMethod",a.formMethod,a,null),W(t,n,"formTarget",a.formTarget,a,null)):(W(t,n,"encType",a.encType,a,null),W(t,n,"method",a.method,a,null),W(t,n,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(e);break}l=Fi(l),t.setAttribute(e,l);break;case"onClick":l!=null&&(t.onclick=wn);return;case"onScroll":l!=null&&k("scroll",t);return;case"onScrollEnd":l!=null&&k("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(b(61));if(e=l.__html,e!=null){if(a.children!=null)throw Error(b(60));i?.__html!==e&&(t.innerHTML=e)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}e=Fi(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(e,l):t.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(e,""):t.removeAttribute(e);break;case"capture":case"download":l===!0?t.setAttribute(e,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(e,l):t.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(e,l):t.removeAttribute(e);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(e):t.setAttribute(e,l);break;case"popover":k("beforetoggle",t),k("toggle",t),Ji(t,"popover",l);break;case"xlinkActuate":Rn(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Rn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Rn(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Rn(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Rn(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Rn(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Rn(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Rn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Rn(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ji(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")e=kv.get(e)||e,Ji(t,e,l);else return}G=!0}function bf(t,n,e,l,a,i){switch(e){case"style":Vm(t,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(b(61));if(e=l.__html,e!=null){if(a.children!=null)throw Error(b(60));i?.__html!==e&&(t.innerHTML=e)}}break;case"children":if(typeof l=="string")Jl(t,l);else if(typeof l=="number"||typeof l=="bigint")Jl(t,""+l);else return;break;case"onScroll":l!=null&&k("scroll",t);return;case"onScrollEnd":l!=null&&k("scrollend",t);return;case"onClick":l!=null&&(t.onclick=wn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!jm.hasOwnProperty(e))t:{if(e[0]==="o"&&e[1]==="n"&&(a=e.endsWith("Capture"),i=e.slice(2,a?e.length-7:void 0),n=t[Vt]||null,n=n!=null?n[e]:null,typeof n=="function"&&t.removeEventListener(i,n,a),typeof l=="function")){typeof n!="function"&&n!==null&&(e in t?t[e]=null:t.hasAttribute(e)&&t.removeAttribute(e)),t.addEventListener(i,l,a);break t}G=!0,e in t?t[e]=l:l===!0?t.setAttribute(e,""):Ji(t,e,l)}return}G=!0}function zt(t,n,e){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":k("error",t),k("load",t);var l=!1,a=!1,i;for(i in e)if(e.hasOwnProperty(i)){var u=e[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,n));default:W(t,n,i,u,e,null)}}a&&W(t,n,"srcSet",e.srcSet,e,null),l&&W(t,n,"src",e.src,e,null);return;case"input":k("invalid",t);var c=i=u=a=null,o=null,f=null;for(l in e)if(e.hasOwnProperty(l)){var m=e[l];if(m!=null)switch(l){case"name":a=m;break;case"type":u=m;break;case"checked":o=m;break;case"defaultChecked":f=m;break;case"value":i=m;break;case"defaultValue":c=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(b(137,n));break;default:W(t,n,l,m,e,null)}}Rm(t,i,c,o,f,u,a,!1);return;case"select":k("invalid",t),l=u=i=null;for(a in e)if(e.hasOwnProperty(a)&&(c=e[a],c!=null))switch(a){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":l=c;default:W(t,n,a,c,e,null)}n=i,e=u,t.multiple=!!l,n!=null?Yl(t,!!l,n,!1):e!=null&&Yl(t,!!l,e,!0);return;case"textarea":k("invalid",t),i=a=l=null;for(u in e)if(e.hasOwnProperty(u)&&(c=e[u],c!=null))switch(u){case"value":l=c;break;case"defaultValue":a=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(b(91));break;default:W(t,n,u,c,e,null)}Qm(t,l,a,i);return;case"option":for(o in e)e.hasOwnProperty(o)&&(l=e[o],l!=null)&&(o==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":W(t,n,o,l,e,null));return;case"dialog":k("beforetoggle",t),k("toggle",t),k("cancel",t),k("close",t);break;case"iframe":case"object":k("load",t);break;case"video":case"audio":for(l=0;l<ti.length;l++)k(ti[l],t);break;case"image":k("error",t),k("load",t);break;case"details":k("toggle",t);break;case"embed":case"source":case"link":k("error",t),k("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(f in e)if(e.hasOwnProperty(f)&&(l=e[f],l!=null))switch(f){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,n));default:W(t,n,f,l,e,null)}return;default:if(If(n)){for(m in e)e.hasOwnProperty(m)&&(l=e[m],l!==void 0&&bf(t,n,m,l,e,void 0));return}}for(c in e)e.hasOwnProperty(c)&&(l=e[c],l!=null&&W(t,n,c,l,e,null))}var yg={};function gg(t,n,e,l){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,u=null,c=null,o=null,f=null,m=null;for(h in e){var y=e[h];if(e.hasOwnProperty(h)&&y!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":o=y;default:l.hasOwnProperty(h)||W(t,n,h,null,l,y)}}for(var r in l){var h=l[r];if(y=e[r],l.hasOwnProperty(r)&&(h!=null||y!=null))switch(r){case"type":h!==y&&(G=!0),i=h;break;case"name":h!==y&&(G=!0),a=h;break;case"checked":h!==y&&(G=!0),f=h;break;case"defaultChecked":h!==y&&(G=!0),m=h;break;case"value":h!==y&&(G=!0),u=h;break;case"defaultValue":h!==y&&(G=!0),c=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(b(137,n));break;default:h!==y&&W(t,n,r,h,l,y)}}Co(t,u,c,o,f,m,i,a);return;case"select":h=u=c=r=null;for(i in e)if(o=e[i],e.hasOwnProperty(i)&&o!=null)switch(i){case"value":break;case"multiple":h=o;default:l.hasOwnProperty(i)||W(t,n,i,null,l,o)}for(a in l)if(i=l[a],o=e[a],l.hasOwnProperty(a)&&(i!=null||o!=null))switch(a){case"value":i!==o&&(G=!0),r=i;break;case"defaultValue":i!==o&&(G=!0),c=i;break;case"multiple":i!==o&&(G=!0),u=i;default:i!==o&&W(t,n,a,i,l,o)}n=c,e=u,l=h,r!=null?Yl(t,!!e,r,!1):!!l!=!!e&&(n!=null?Yl(t,!!e,n,!0):Yl(t,!!e,e?[]:"",!1));return;case"textarea":h=r=null;for(c in e)if(a=e[c],e.hasOwnProperty(c)&&a!=null&&!l.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:W(t,n,c,null,l,a)}for(u in l)if(a=l[u],i=e[u],l.hasOwnProperty(u)&&(a!=null||i!=null))switch(u){case"value":a!==i&&(G=!0),r=a;break;case"defaultValue":a!==i&&(G=!0),h=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(b(91));break;default:a!==i&&W(t,n,u,a,l,i)}Xm(t,r,h);return;case"option":for(var U in e)r=e[U],e.hasOwnProperty(U)&&r!=null&&!l.hasOwnProperty(U)&&(U==="selected"?t.selected=!1:W(t,n,U,null,l,r));for(o in l)r=l[o],h=e[o],l.hasOwnProperty(o)&&r!==h&&(r!=null||h!=null)&&(o==="selected"?(r!==h&&(G=!0),t.selected=r&&typeof r!="function"&&typeof r!="symbol"):W(t,n,o,r,l,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var T in e)r=e[T],e.hasOwnProperty(T)&&r!=null&&!l.hasOwnProperty(T)&&W(t,n,T,null,l,r);for(f in l)if(r=l[f],h=e[f],l.hasOwnProperty(f)&&r!==h&&(r!=null||h!=null))switch(f){case"children":case"dangerouslySetInnerHTML":if(r!=null)throw Error(b(137,n));break;default:W(t,n,f,r,l,h)}return;default:if(If(n)){for(var O in e)r=e[O],e.hasOwnProperty(O)&&r!==void 0&&!l.hasOwnProperty(O)&&bf(t,n,O,void 0,l,r);for(m in l)r=l[m],h=e[m],!l.hasOwnProperty(m)||r===h||r===void 0&&h===void 0||bf(t,n,m,r,l,h);return}}for(var p in e)r=e[p],e.hasOwnProperty(p)&&r!=null&&!l.hasOwnProperty(p)&&W(t,n,p,null,l,r);for(y in l)r=l[y],h=e[y],!l.hasOwnProperty(y)||r===h||r==null&&h==null||W(t,n,y,r,l,h)}function Pd(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function bg(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,e=performance.getEntriesByType("resource"),l=0;l<e.length;l++){var a=e[l],i=a.transferSize,u=a.initiatorType,c=a.duration;if(i&&c&&Pd(u)){for(u=0,c=a.responseEnd,l+=1;l<e.length;l++){var o=e[l],f=o.startTime;if(f>c)break;var m=o.transferSize,y=o.initiatorType;m&&Pd(y)&&(o=o.responseEnd,u+=m*(o<c?1:(c-f)/(o-f)))}if(--l,n+=8*(i+u)/(a.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Sf=null,Uf=null;function ei(t){return t.nodeType===9?t:t.ownerDocument}function $d(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Jp(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Fp(t,n,e,l){return e=ei(e).createElement(t),e[Nt]=l,e[Vt]=n,zt(e,t,n),Tt(e),e}function Tf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ho=null;function Sg(){var t=window.event;return t&&t.type==="popstate"?t===ho?!1:(ho=t,!0):(ho=null,!1)}var Us=typeof setTimeout=="function"?setTimeout:void 0,Ug=typeof clearTimeout=="function"?clearTimeout:void 0,tm=typeof Promise=="function"?Promise:void 0,nm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Us,Tg=typeof queueMicrotask=="function"?queueMicrotask:typeof tm<"u"?function(t){return tm.resolve(null).then(t).catch(Ag)}:Us;function Ag(t){setTimeout(function(){throw t})}function ke(t){return t==="head"}function em(t,n){var e=n,l=0;do{var a=e.nextSibling;if(t.removeChild(e),a&&a.nodeType===8)if(e=a.data,e==="/$"||e==="/&"){if(l===0){t.removeChild(a),ua(n);return}l--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")l++;else if(e==="html")yo(t.ownerDocument.documentElement);else if(e==="head"){e=t.ownerDocument.head,yo(e);for(var i=e.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[ri]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||e.removeChild(i),i=u}}else e==="body"&&yo(t.ownerDocument.body);e=a}while(e);ua(n)}function lm(t,n){var e=t;t=0;do{var l=e.nextSibling;if(e.nodeType===1?n?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(n?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),l&&l.nodeType===8)if(e=l.data,e==="/$"){if(t===0)break;t--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||t++;e=l}while(e)}function Pp(t,n,e){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,e!=null&&(t.style.viewTransitionClass=e),e=getComputedStyle(t),e.display==="inline"){if(n=t.getClientRects(),n.length===1)var l=1;else for(var a=l=0;a<n.length;a++){var i=n[a];0<i.width&&0<i.height&&l++}l===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+e.paddingTop,t.marginBottom="-"+e.paddingBottom)}}function $p(t,n){t=t.style,n=n.style;var e=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=e==null||typeof e=="boolean"?"":(""+e).trim(),e=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=e==null||typeof e=="boolean"?"":(""+e).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(e=n.display,t.display=e==null||typeof e=="boolean"?"":e,e=n.margin,e!=null?t.margin=e:(e=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=e==null||typeof e=="boolean"?"":e,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function th(t,n,e){return e=e.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=e.innerHeight&&t.left<=e.innerWidth}}function Af(t){var n=t.getBoundingClientRect(),e=getComputedStyle(t);return th(n,e,t)}function xg(t){var n=t.getBoundingClientRect();n=new DOMRect(n.x+2e4,n.y+2e4,n.width,n.height);var e=getComputedStyle(t);return th(n,e,t)}function Ng(t){return t.documentElement.clientHeight}function Eg(t){this.addEventListener("load",t),this.addEventListener("error",t)}function _g(t,n,e,l,a,i,u,c,o){var f=n.nodeType===9?n:n.ownerDocument;try{var m=f.startViewTransition({update:function(){var r=f.defaultView,h=r.navigation&&r.navigation.transition,U=f.fonts.status;l();var T=[];if(U==="loaded"&&(Ng(f),f.fonts.status==="loading"&&T.push(f.fonts.ready)),U=T.length,t!==null)for(var O=t.suspenseyImages,p=0,d=0;d<O.length;d++){var v=O[d];if(!v.complete){var g=v.getBoundingClientRect();if(0<g.bottom&&0<g.right&&g.top<r.innerHeight&&g.left<r.innerWidth){if(p+=dh(v),p>du){T.length=U;break}v=new Promise(Eg.bind(v)),T.push(v)}}}if(0<T.length)return r=Promise.race([Promise.all(T),new Promise(function(A){return setTimeout(A,500)})]).then(a,a),(h?Promise.allSettled([h.finished,r]):r).then(i,i);if(a(),h)return h.finished.then(i,i);i()},types:e});f.__reactViewTransition=m;var y=[];return m.ready.then(function(){for(var r=f.documentElement.getAnimations({subtree:!0}),h=0;h<r.length;h++){var U=r[h],T=U.effect,O=T.pseudoElement;if(O!=null&&O.startsWith("::view-transition")){y.push(U),U=T.getKeyframes();for(var p=O=void 0,d=!0,v=0;v<U.length;v++){var g=U[v],A=g.width;if(O===void 0)O=A;else if(O!==A){d=!1;break}if(A=g.height,p===void 0)p=A;else if(p!==A){d=!1;break}delete g.width,delete g.height,g.transform==="none"&&delete g.transform}d&&O!==void 0&&p!==void 0&&(T.setKeyframes(U),d=getComputedStyle(T.target,T.pseudoElement),d.width!==O||d.height!==p)&&(d=U[0],d.width=O,d.height=p,d=U[U.length-1],d.width=O,d.height=p,T.setKeyframes(U))}}u()},function(r){f.__reactViewTransition===m&&(f.__reactViewTransition=null);try{typeof r=="object"&&r!==null&&r.name==="InvalidStateError"&&(r.message==="View transition was skipped because document visibility state is hidden."||r.message==="Skipping view transition because document visibility state has become hidden."||r.message==="Skipping view transition because viewport size changed."||r.message==="Transition was aborted because of invalid state")&&(r=null),r!==null&&o(r)}finally{l(),a(),u()}}),m.finished.finally(function(){for(var r=0;r<y.length;r++)y[r].cancel();f.__reactViewTransition===m&&(f.__reactViewTransition=null),c()}),m}catch{return l(),a(),u(),null}}function Ke(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ke.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:$({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)};Ke.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,e=t.getAnimations({subtree:!0}),l=[],a=0;a<e.length;a++){var i=e[a].effect;i!==null&&i.target===t&&i.pseudoElement===n&&l.push(e[a])}return l};Ke.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function nh(t){return{name:t,group:new Ke("group",t),imagePair:new Ke("image-pair",t),old:new Ke("old",t),new:new Ke("new",t)}}function ln(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ln.prototype.addEventListener=function(t,n,e){var l=null,a=null;if(!(e!=null&&typeof e!="boolean"&&(l=e.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(eh(i,t,n,e)===-1){var u=this,c=n;e!=null&&typeof e!="boolean"&&e.once===!0&&(c=function(o){u.removeEventListener(t,n,e),typeof n=="function"?n.call(this,o):n.handleEvent(o)}),l!==null&&(a=u.removeEventListener.bind(u,t,n,e),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=ea(e),i.push({type:t,listener:n,optionsOrUseCapture:e,attachedListener:c,cleanup:a}),Qt(this._fragmentFiber.child,!1,Og,t,c,l)}this._eventListeners=i}};function Og(t,n,e,l){return gt(t).addEventListener(n,e,l),!1}ln.prototype.removeEventListener=function(t,n,e){var l=this._eventListeners;if(l!==null&&(n=eh(l,t,n,e),n!==-1)){var a=l[n];e=a.attachedListener;var i=a.cleanup;a=ea(a.optionsOrUseCapture),Qt(this._fragmentFiber.child,!1,zg,t,e,a),l.splice(n,1),i!==null&&i()}};function zg(t,n,e,l){return gt(t).removeEventListener(n,e,l),!1}function ea(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function am(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function eh(t,n,e,l){if(t.length===0)return-1;l=am(l);for(var a=0;a<t.length;a++){var i=t[a];if(i.type===n&&i.listener===e&&am(i.optionsOrUseCapture)===l)return a}return-1}ln.prototype.dispatchEvent=function(t){var n=fl(this._fragmentFiber);if(n===null)return!0;n=gt(n);var e=this._eventListeners;if(e!==null&&0<e.length||!t.bubbles){var l=n.nodeType===9?n.createComment(""):document.createTextNode("");if(e)for(var a=0;a<e.length;a++){var i=e[a];l.addEventListener(i.type,i.attachedListener,ea(i.optionsOrUseCapture))}if(n.appendChild(l),t=l.dispatchEvent(t),e)for(a=0;a<e.length;a++)i=e[a],l.removeEventListener(i.type,i.attachedListener,ea(i.optionsOrUseCapture));return n.removeChild(l),t}return n.dispatchEvent(t)};ln.prototype.focus=function(t){Qt(this._fragmentFiber.child,!0,lh,t,void 0,void 0)};function lh(t,n){return t.tag===6?!1:(t=gt(t),Gg(t,n))}ln.prototype.focusLast=function(t){var n=[];Qt(this._fragmentFiber.child,!0,Ts,n,void 0,void 0);for(var e=n.length-1;0<=e&&!lh(n[e],t);e--);};function Ts(t,n){return n.push(t),!1}ln.prototype.blur=function(){var t=fl(this._fragmentFiber);t!==null&&(t=gt(t),t=ei(t).activeElement,t!==null&&Qt(this._fragmentFiber.child,!1,Cg,t,void 0,void 0))};function Cg(t,n){return t.tag===6?!1:(t=gt(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ln.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),Qt(this._fragmentFiber.child,!1,Dg,t,void 0,void 0)};function Dg(t,n){return t.tag===6||(t=gt(t),n.observe(t)),!1}ln.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),Qt(this._fragmentFiber.child,!1,wg,t,void 0,void 0);for(var e=n=0;e<bn.length;e++){var l=bn[e];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):bn[n++]=l}bn.length=n}};function wg(t,n){return t.tag===6||(t=gt(t),n.unobserve(t)),!1}var bn=[],vo=!1;function Mg(t,n,e){bn.push({fragmentInstance:t,observer:n,instance:e}),vo||(vo=!0,Lg(function(){vo=!1;var l=bn;bn=[];for(var a=0;a<l.length;a++){var i=l[a];i.observer.unobserve(i.instance)}}))}ln.prototype.getClientRects=function(){var t=[];return Qt(this._fragmentFiber.child,!1,Bg,t,void 0,void 0),t};function Bg(t,n){if(t.tag===6){t=t.stateNode;var e=t.ownerDocument.createRange();e.selectNodeContents(t),n.push.apply(n,e.getClientRects())}else t=gt(t),n.push.apply(n,t.getClientRects());return!1}ln.prototype.getRootNode=function(t){var n=fl(this._fragmentFiber);return n===null?this:gt(n).getRootNode(t)};ln.prototype.compareDocumentPosition=function(t){var n=fl(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var e=[];Qt(this._fragmentFiber.child,!1,Ts,e,void 0,void 0);var l=gt(n);if(e.length===0){if(e=l,kr(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(e=n)}n=this._fragmentFiber;var a=l=e.compareDocumentPosition(t);return e===t?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(e=Nm(n)[1],e===null?a=Node.DOCUMENT_POSITION_PRECEDING:(t=gt(e).compareDocumentPosition(t),a=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=gt(e[0]),a=gt(e[e.length-1]);var i=kr(this._fragmentFiber)?n.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=n.compareDocumentPosition(t),c=a.compareDocumentPosition(t),o=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=l&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,n=l&&n===t||i&&a===t||o||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&n===t||!i&&a===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ig(n,this._fragmentFiber,e[0],e[e.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ig(t,n,e,l,a){var i=We(a);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(e=!!i)t:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){e=!0;break t}i=i.return}e=!1}return e}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=a.ownerDocument,a===i||a===i.documentElement||a===i.body;t:{for(i=n,n=fl(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break t}i=i.return}i=!1}return i}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===e)&&(n=bo(e,i,qr),n===null?n=!1:(Qt(n,!0,rv,i,e),i=El,El=null,n=i!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===l)&&(n=bo(l,i,qr),n===null?n=!1:(Qt(n,!0,dv,i,l),i=El,go=El=null,n=i!==null)),n):!1}function im(t,n){var e=t.ownerDocument.createRange();e.selectNodeContents(t),t=e.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ln.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(b(566));var n=[];Qt(this._fragmentFiber.child,!1,Ts,n,void 0,void 0);var e=t!==!1;if(n.length===0){var l=Nm(this._fragmentFiber);if(l=e?l[1]||l[0]||fl(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=gt(l),im(t,e);return}if(l=gt(l),l.nodeType!==9){if(l.nodeType===11){e="host"in l?l.host:null,e!==null&&e.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=e?n.length-1:0;l!==(e?-1:n.length);){var a=n[l];a.tag===6?(a=gt(a),im(a,e)):gt(a).scrollIntoView(t),l+=e?-1:1}};function Hg(t,n){return t=gt(t),ah(t,n),!1}function ah(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function ih(t,n){var e=n._eventListeners;if(e!==null)for(var l=0;l<e.length;l++){var a=e[l];t.addEventListener(a.type,a.attachedListener,ea(a.optionsOrUseCapture))}t.nodeType!==3&&(e=n._observers,e!==null&&e.forEach(function(i){for(var u=0,c=0;c<bn.length;c++){var o=bn[c];(o.fragmentInstance!==n||o.observer!==i||o.instance!==t)&&(bn[u++]=o)}bn.length=u,i.observe(t)}),ah(t,n))}function kg(t,n){var e=n._eventListeners;if(e!==null)for(var l=0;l<e.length;l++){var a=e[l];t.removeEventListener(a.type,a.attachedListener,ea(a.optionsOrUseCapture))}t.nodeType!==3&&(e=n._observers,e!==null&&e.forEach(function(i){typeof i.rootMargin=="string"?Mg(n,i,t):i.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function xf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var e=n;switch(n=n.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":xf(e),Qu(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}t.removeChild(e)}}function qg(t,n,e,l){for(;t.nodeType===1;){var a=e;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[ri])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==a.rel||t.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var i=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=mn(t.nextSibling),t===null)break}return null}function Yg(t,n,e){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=mn(t.nextSibling),t===null))return null;return t}function uh(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=mn(t.nextSibling),t===null))return null;return t}function Nf(t){return t.data==="$?"||t.data==="$~"}function As(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function jg(t,n){var e=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||e.readyState!=="loading")n();else{var l=function(){n(),e.removeEventListener("DOMContentLoaded",l)};e.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function mn(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Ef=null;function um(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var e=t.data;if(e==="/$"||e==="/&"){if(n===0)return mn(t.nextSibling);n--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||n++}t=t.nextSibling}return null}function cm(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var e=t.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(n===0)return t;n--}else e!=="/$"&&e!=="/&"||n++}t=t.previousSibling}return null}function Gg(t,n){function e(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",e,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",e,!0)}return l}function Lg(t){nm(function(){nm(function(n){return t(n)})})}function ch(t,n,e){switch(n=ei(e),t){case"html":if(t=n.documentElement,!t)throw Error(b(452));return t;case"head":if(t=n.head,!t)throw Error(b(453));return t;case"body":if(t=n.body,!t)throw Error(b(454));return t;default:throw Error(b(451))}}function oh(t,n,e){for(var l in e){var a=e[l];e.hasOwnProperty(l)&&a!=null&&W(t,n,l,null,yg,a)}e.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===wn&&(t.onclick=null),Qu(t)}function yo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Qu(t)}var pn=new Map,om=new Set;function li(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var le=X.d;X.d={f:Rg,r:Xg,D:Qg,C:Vg,L:Zg,m:Wg,X:Jg,S:Kg,M:Fg};function Rg(){var t=le.f(),n=ic();return t||n}function Xg(t){var n=oa(t);n!==null&&n.tag===5&&n.type==="form"?V0(n):le.r(t)}var da=typeof document>"u"?null:document;function fh(t,n,e){var l=da;if(l&&typeof n=="string"&&n){var a=sn(n);a='link[rel="'+t+'"][href="'+a+'"]',typeof e=="string"&&(a+='[crossorigin="'+e+'"]'),om.has(a)||(om.add(a),t={rel:t,crossOrigin:e,href:n},l.querySelector(a)===null&&(n=l.createElement("link"),zt(n,"link",t),Tt(n),l.head.appendChild(n)))}}function Qg(t){le.D(t),fh("dns-prefetch",t,null)}function Vg(t,n){le.C(t,n),fh("preconnect",t,n)}function Zg(t,n,e){le.L(t,n,e);var l=da;if(l&&t&&n){var a='link[rel="preload"][as="'+sn(n)+'"]';n==="image"&&e&&e.imageSrcSet?(a+='[imagesrcset="'+sn(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(a+='[imagesizes="'+sn(e.imageSizes)+'"]')):a+='[href="'+sn(t)+'"]';var i=a;switch(n){case"style":i=la(t);break;case"script":i=ma(t)}if(!(pn.has(i)||(t=$({rel:"preload",href:n==="image"&&e&&e.imageSrcSet?void 0:t,as:n},e),pn.set(i,t),l.querySelector(a)!==null||n==="style"&&l.querySelector(yi(i))||n==="script"&&l.querySelector(gi(i))))){var u=l.createElement("link");zt(u,"link",t),n==="style"&&(u[bu]=!0,u.onload=u.onerror=function(){qm(u)}),Tt(u),l.head.appendChild(u)}}}function Wg(t,n){le.m(t,n);var e=da;if(e&&t){var l=n&&typeof n.as=="string"?n.as:"script",a='link[rel="modulepreload"][as="'+sn(l)+'"][href="'+sn(t)+'"]',i=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ma(t)}if(!pn.has(i)&&(t=$({rel:"modulepreload",href:t},n),pn.set(i,t),e.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector(gi(i)))return}l=e.createElement("link"),zt(l,"link",t),Tt(l),e.head.appendChild(l)}}}function Kg(t,n,e){le.S(t,n,e);var l=da;if(l&&t){var a=ql(l).hoistableStyles,i=la(t);n=n||"default";var u=a.get(i);if(!u){var c={loading:0,preload:null};if(u=l.querySelector(yi(i)))c.loading=5;else{t=$({rel:"stylesheet",href:t,"data-precedence":n},e),(e=pn.get(i))&&xs(t,e);var o=u=l.createElement("link");Tt(o),zt(o,"link",t),o._p=new Promise(function(f,m){o.onload=f,o.onerror=m}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,su(u,n,l)}u={type:"stylesheet",instance:u,count:1,state:c},a.set(i,u)}}}function Jg(t,n){le.X(t,n);var e=da;if(e&&t){var l=ql(e).hoistableScripts,a=ma(t),i=l.get(a);i||(i=e.querySelector(gi(a)),i||(t=$({src:t,async:!0},n),(n=pn.get(a))&&Ns(t,n),i=e.createElement("script"),Tt(i),zt(i,"link",t),e.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function Fg(t,n){le.M(t,n);var e=da;if(e&&t){var l=ql(e).hoistableScripts,a=ma(t),i=l.get(a);i||(i=e.querySelector(gi(a)),i||(t=$({src:t,async:!0,type:"module"},n),(n=pn.get(a))&&Ns(t,n),i=e.createElement("script"),Tt(i),zt(i,"link",t),e.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function fm(t,n,e,l){var a=(a=Ue.current)?li(a):null;if(!a)throw Error(b(446));switch(t){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(e=la(e.href),n=ql(a).hoistableStyles,l=n.get(e),l||(l={type:"style",instance:null,count:0,state:null},n.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){t=la(e.href);var i=ql(a).hoistableStyles,u=i.get(t);if(u||(a=a.ownerDocument||a,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=a.querySelector(yi(t)))?i._p||(u.instance=i,u.state.loading=5):(i=pn.get(t),i||(i={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},pn.set(t,i)),Pg(a,t,i,u.state))),n&&l===null)throw Error(b(528,""));return u}if(n&&l!==null)throw Error(b(529,""));return null;case"script":return n=e.async,e=e.src,typeof e=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(e=ma(e),n=ql(a).hoistableScripts,l=n.get(e),l||(l={type:"script",instance:null,count:0,state:null},n.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,t))}}function la(t){return'href="'+sn(t)+'"'}function yi(t){return'link[rel="stylesheet"]['+t+"]"}function sh(t){return $({},t,{"data-precedence":t.precedence,precedence:null})}function Pg(t,n,e,l){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[bu]!==!0){l.loading=1;return}}else n=t.createElement("link"),n[bu]=!0,n.onload=n.onerror=qm.bind(null,n),zt(n,"link",e),Tt(n),t.head.appendChild(n);l.preload=n,n.addEventListener("load",function(){return l.loading|=1}),n.addEventListener("error",function(){return l.loading|=2})}function ma(t){return'[src="'+sn(t)+'"]'}function gi(t){return"script[async]"+t}function sm(t,n,e){if(n.count++,n.instance===null)switch(n.type){case"style":var l=t.querySelector('style[data-href~="'+sn(e.href)+'"]');if(l)return n.instance=l,Tt(l),l;var a=$({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),Tt(l),zt(l,"style",a),su(l,e.precedence,t),n.instance=l;case"stylesheet":a=la(e.href);var i=t.querySelector(yi(a));if(i)return n.state.loading|=4,n.instance=i,Tt(i),i;l=sh(e),(a=pn.get(a))&&xs(l,a),i=(t.ownerDocument||t).createElement("link"),Tt(i);var u=i;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),zt(i,"link",l),n.state.loading|=4,su(i,e.precedence,t),n.instance=i;case"script":return i=ma(e.src),(a=t.querySelector(gi(i)))?(n.instance=a,Tt(a),a):(l=e,(a=pn.get(i))&&(l=$({},e),Ns(l,a)),t=t.ownerDocument||t,a=t.createElement("script"),Tt(a),zt(a,"link",l),t.head.appendChild(a),n.instance=a);case"void":return null;default:throw Error(b(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(l=n.instance,n.state.loading|=4,su(l,e.precedence,t));return n.instance}function su(t,n,e){for(var l=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,i=a,u=0;u<l.length;u++){var c=l[u];if(c.dataset.precedence===n)i=c;else if(i!==a)break}i?i.parentNode.insertBefore(t,i.nextSibling):(n=e.nodeType===9?e.head:e,n.insertBefore(t,n.firstChild))}function xs(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Ns(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ru=null;function rm(t,n,e){if(ru===null){var l=new Map,a=ru=new Map;a.set(e,l)}else a=ru,l=a.get(e),l||(l=new Map,a.set(e,l));if(l.has(t))return l;for(l.set(t,null),e=e.getElementsByTagName(t),a=0;a<e.length;a++){var i=e[a];if(!(i[ri]||i[Nt]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(n)||"";u=t+u;var c=l.get(u);c?c.push(i):l.set(u,[i])}}return l}function _f(t,n,e){t=t.ownerDocument||t,t.head.insertBefore(e,n==="title"?t.querySelector("head > title"):null)}function $g(t,n,e){if(e===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function dm(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function rh(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function dh(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function mm(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=dh(n),t.suspenseyImages.push(n)),t=e1.bind(t),n.decode().then(t,t))}function t1(t,n,e,l){if(e.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var a=la(l.href),i=n.querySelector(yi(a));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ai.bind(t),n.then(t,t)),e.state.loading|=4,e.instance=i,Tt(i);return}i=n.ownerDocument||n,l=sh(l),(a=pn.get(a))&&xs(l,a),i=i.createElement("link"),Tt(i);var u=i;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),zt(i,"link",l),e.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(e,n),(n=e.state.preload)&&(e.state.loading&3)===0&&(t.count++,e=ai.bind(t),n.addEventListener("load",e),n.addEventListener("error",e))}}var du=0;function n1(t,n){return t.stylesheets&&t.count===0&&mu(t,t.stylesheets),0<t.count||0<t.imgCount?function(e){var l=setTimeout(function(){if(t.stylesheets&&mu(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+n);0<t.imgBytes&&du===0&&(du=62500*bg());var a=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&mu(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>du?50:800)+n);return t.unsuspend=e,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function mh(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)mu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ai(){this.count--,mh(this)}function e1(){this.imgCount--,mh(this)}var Lu=null;function mu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Lu=new Map,n.forEach(l1,t),Lu=null,ai.call(t))}function l1(t,n){if(!(n.state.loading&4)){var e=Lu.get(t);if(e)var l=e.get(null);else{e=new Map,Lu.set(t,e);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var u=a[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(e.set(u.dataset.precedence,u),l=u)}l&&e.set(null,l)}a=n.instance,u=a.getAttribute("data-precedence"),i=e.get(u)||l,i===l&&e.set(null,a),e.set(u,a),this.count++,l=ai.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),i?i.parentNode.insertBefore(a,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),n.state.loading|=4}}var aa={$$typeof:Dn,Provider:null,Consumer:null,_currentValue:Je,_currentValue2:Je,_threadCount:0};function a1(t,n,e,l,a,i,u,c,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xc(0),this.hiddenUpdates=Xc(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function ph(t,n,e,l,a,i,u,c,o,f,m,y){return t=new a1(t,n,e,u,o,f,m,y,c),n=1,i===!0&&(n|=24),i=Rt(3,null,null,n),t.current=i,i.stateNode=t,n=Qf(),n.refCount++,t.pooledCache=n,n.refCount++,i.memoizedState={element:l,isDehydrated:e,cache:n},Wf(i),t}function hh(t){return t?(t=Bl,t):Bl}function vh(t,n,e,l,a,i){a=hh(a),l.context===null?l.context=a:l.pendingContext=a,l=Ae(n),l.payload={element:e},i=i===void 0?null:i,i!==null&&(l.callback=i),e=xe(t,l,n),e!==null&&(Xt(e,t,n),Ha(e,t,n))}function pm(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var e=t.retryLane;t.retryLane=e!==0&&e<n?e:n}}function Es(t,n){pm(t,n),(t=t.alternate)&&pm(t,n)}function yh(t){if(t.tag===13||t.tag===31){var n=dl(t,67108864);n!==null&&Xt(n,t,67108864),Es(t,67108864)}}function hm(t){if(t.tag===13||t.tag===31){var n=nn();n=Mf(n);var e=dl(t,n);e!==null&&Xt(e,t,n),Es(t,n)}}var ia=!0;function i1(t,n,e,l){var a=D.T;D.T=null;var i=X.p;try{X.p=2,_s(t,n,e,l)}finally{X.p=i,D.T=a}}function u1(t,n,e,l){var a=D.T;D.T=null;var i=X.p;try{X.p=8,_s(t,n,e,l)}finally{X.p=i,D.T=a}}function _s(t,n,e,l){if(ia){var a=Of(l);if(a===null)po(t,n,l,Ru,e),vm(t,l);else if(o1(a,t,n,e,l))l.stopPropagation();else if(vm(t,l),n&4&&-1<c1.indexOf(t)){for(;a!==null;){var i=oa(a);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Qe(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-tn(u);c.entanglements[1]|=o,u&=~o}Yn(i),(R&6)===0&&(ku=Pt()+500,vi(0,!1))}}break;case 31:case 13:c=dl(i,2),c!==null&&Xt(c,i,2),ic(),Es(i,2)}if(i=Of(l),i===null&&po(t,n,l,Ru,e),i===a)break;a=i}a!==null&&l.stopPropagation()}else po(t,n,l,null,e)}}function Of(t){return t=Hf(t),Os(t)}var Ru=null;function Os(t){if(Ru=null,t=We(t),t!==null){var n=ci(t);if(n===null)t=null;else{var e=n.tag;if(e===13){if(t=Tm(n),t!==null)return t;t=null}else if(e===31){if(t=Am(n),t!==null)return t;t=null}else if(e===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Ru=t,null}function gh(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Uv()){case zm:return 2;case Cm:return 8;case gu:case Tv:return 32;case Dm:return 268435456;default:return 32}default:return 32}}var zf=!1,Oe=null,ze=null,Ce=null,ii=new Map,ui=new Map,pe=[],c1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function vm(t,n){switch(t){case"focusin":case"focusout":Oe=null;break;case"dragenter":case"dragleave":ze=null;break;case"mouseover":case"mouseout":Ce=null;break;case"pointerover":case"pointerout":ii.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ui.delete(n.pointerId)}}function Na(t,n,e,l,a,i){return t===null||t.nativeEvent!==i?(t={blockedOn:n,domEventName:e,eventSystemFlags:l,nativeEvent:i,targetContainers:[a]},n!==null&&(n=oa(n),n!==null&&yh(n)),t):(t.eventSystemFlags|=l,n=t.targetContainers,a!==null&&n.indexOf(a)===-1&&n.push(a),t)}function o1(t,n,e,l,a){switch(n){case"focusin":return Oe=Na(Oe,t,n,e,l,a),!0;case"dragenter":return ze=Na(ze,t,n,e,l,a),!0;case"mouseover":return Ce=Na(Ce,t,n,e,l,a),!0;case"pointerover":var i=a.pointerId;return ii.set(i,Na(ii.get(i)||null,t,n,e,l,a)),!0;case"gotpointercapture":return i=a.pointerId,ui.set(i,Na(ui.get(i)||null,t,n,e,l,a)),!0}return!1}function bh(t){var n=We(t.target);if(n!==null){var e=ci(n);if(e!==null){if(n=e.tag,n===13){if(n=Tm(e),n!==null){t.blockedOn=n,Lr(t.priority,function(){hm(e)});return}}else if(n===31){if(n=Am(e),n!==null){t.blockedOn=n,Lr(t.priority,function(){hm(e)});return}}else if(n===3&&e.stateNode.current.memoizedState.isDehydrated){t.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}t.blockedOn=null}function pu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var e=Of(t.nativeEvent);if(e===null){e=t.nativeEvent;var l=new e.constructor(e.type,e);Do=l,e.target.dispatchEvent(l),Do=null}else return n=oa(e),n!==null&&yh(n),t.blockedOn=e,!1;n.shift()}return!0}function ym(t,n,e){pu(t)&&e.delete(n)}function f1(){zf=!1,Oe!==null&&pu(Oe)&&(Oe=null),ze!==null&&pu(ze)&&(ze=null),Ce!==null&&pu(Ce)&&(Ce=null),ii.forEach(ym),ui.forEach(ym)}function Wi(t,n){t.blockedOn===n&&(t.blockedOn=null,zf||(zf=!0,bt.unstable_scheduleCallback(bt.unstable_NormalPriority,f1)))}var Ki=null;function gm(t){Ki!==t&&(Ki=t,bt.unstable_scheduleCallback(bt.unstable_NormalPriority,function(){Ki===t&&(Ki=null);for(var n=0;n<t.length;n+=3){var e=t[n],l=t[n+1],a=t[n+2];if(typeof l!="function"){if(Os(l||e)===null)continue;break}var i=oa(e);i!==null&&(t.splice(n,3),n-=3,Zo(i,{pending:!0,data:a,method:e.method,action:l},l,a))}}))}function ua(t){function n(o){return Wi(o,t)}Oe!==null&&Wi(Oe,t),ze!==null&&Wi(ze,t),Ce!==null&&Wi(Ce,t),ii.forEach(n),ui.forEach(n);for(var e=0;e<pe.length;e++){var l=pe[e];l.blockedOn===t&&(l.blockedOn=null)}for(;0<pe.length&&(e=pe[0],e.blockedOn===null);)bh(e),e.blockedOn===null&&pe.shift();if(e=(t.ownerDocument||t).$$reactFormReplay,e!=null)for(l=0;l<e.length;l+=3){var a=e[l],i=e[l+1],u=a[Vt]||null;if(typeof i=="function")u||gm(e);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(a=i,u=i[Vt]||null)c=u.formAction;else if(Os(a)!==null)continue}else c=u.action;typeof c=="function"?e[l+1]=c:(e.splice(l,3),l-=3),gm(e)}}}function Sh(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return a=u})},focusReset:"manual",scroll:"manual"})}function n(){a!==null&&(a(),a=null),l||setTimeout(e,20)}function e(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(e,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),a!==null&&(a(),a=null)}}}function zs(t){this._internalRoot=t}oc.prototype.render=zs.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(b(409));var e=n.current,l=nn();vh(e,l,t,n,null,null)};oc.prototype.unmount=zs.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;vh(t.current,2,null,t,null,null),ic(),n[ca]=null}};function oc(t){this._internalRoot=t}oc.prototype.unstable_scheduleHydration=function(t){if(t){var n=km();t={blockedOn:null,target:t,priority:n};for(var e=0;e<pe.length&&n!==0&&n<pe[e].priority;e++);pe.splice(e,0,t),e===0&&bh(t)}};var bm=Sm.version;if(bm!=="19.3.1")throw Error(b(527,bm,"19.3.1"));X.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(b(188)):(t=Object.keys(t).join(","),Error(b(268,t)));return t=sv(n),t=t!==null?xm(t):null,t=t===null?null:t.stateNode,t};var s1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:D,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ea=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ea.isDisabled&&Ea.supportsFiber))try{oi=Ea.inject(s1),$t=Ea}catch{}var Ea;fc.createRoot=function(t,n){if(!Um(t))throw Error(b(299));var e=!1,l="",a=tp,i=np,u=ep;return n!=null&&(n.unstable_strictMode===!0&&(e=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=ph(t,1,!1,null,null,e,l,null,a,i,u,Sh),t[ca]=n.current,Ss(t),new zs(n)};fc.hydrateRoot=function(t,n,e){if(!Um(t))throw Error(b(299));var l=!1,a="",i=tp,u=np,c=ep,o=null;return e!=null&&(e.unstable_strictMode===!0&&(l=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError),e.formState!==void 0&&(o=e.formState)),n=ph(t,1,!0,n,e??null,l,a,o,i,u,c,Sh),n.context=hh(null),e=n.current,l=nn(),l=Mf(l),a=Ae(l),a.callback=null,xe(e,a,l),e=l,n.current.lanes=e,si(n,e),Yn(n),t[ca]=n.current,Ss(t),new oc(n)};fc.version="19.3.1"});var xh=An((r2,Ah)=>{"use strict";function Th(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Th)}catch(t){console.error(t)}}Th(),Ah.exports=Uh()});var s=qe(Ye());var mt=qe(Ye(),1),nt=qe(Ye(),1),S=qe(Ac(),1),jn=qe(Ye(),1),N=qe(Ac(),1);function Ks(t,{revision:n=0,delay:e=0}={}){let[l,a]=(0,mt.useState)(0),[i,u]=(0,mt.useState)({}),c=JSON.stringify([t,n,l]);(0,mt.useEffect)(()=>{if(!t)return;let f=new AbortController,m=setTimeout(async()=>{try{let y=await fetch(t,{signal:f.signal});if(!y.ok)throw Error("Resource request failed ("+y.status+")");let r=await y.json();f.signal.aborted||u({key:c,data:r})}catch(y){f.signal.aborted||u({key:c,error:y})}},e);return()=>{clearTimeout(m),f.abort()}},[c,t,e]);let o=i.key===c;return{data:o?i.data:void 0,error:o?i.error:void 0,loading:!!t&&!o,refresh:()=>a(f=>f+1)}}function Nc({page:t,size:n,total:e,onChange:l,previous:a="Previous",next:i="Next",disabled:u=!1,compact:c=!1}){let o=Math.min(e,(t+1)*n);return c?(0,mt.createElement)("div",{className:"pages"},(e?t*n+1:0)+"\u2013"+o+" of "+e+" ",(0,mt.createElement)("button",{type:"button",className:"btn",title:"Previous page",disabled:t<=0,onClick:()=>l(t-1)},a),(0,mt.createElement)("button",{type:"button",className:"btn",title:"Next page",disabled:u||o>=e,onClick:()=>l(t+1)},i)):(0,mt.createElement)("nav",{"aria-label":"Pagination"},(0,mt.createElement)("button",{type:"button",disabled:t<=0,onClick:()=>l(t-1)},a),(0,mt.createElement)("span",{"aria-live":"polite"},(e?t*n+1:0)+"\u2013"+o+" of "+e),(0,mt.createElement)("button",{type:"button",disabled:u||o>=e,onClick:()=>l(t+1)},i))}function Js({items:t,height:n,rowHeight:e,renderRow:l,overscan:a=4,label:i="Records"}){let u=(0,mt.useRef)(null),[c,o]=(0,mt.useState)(0);if((0,mt.useEffect)(()=>{u.current&&o(u.current.scrollTop)},[t.length,n,e]),!(n>0&&e>0))throw Error("Positive dimensions required");let f=Math.max(0,Math.floor(Math.min(c,Math.max(0,t.length*e-n))/e)-a);return(0,mt.createElement)("div",{ref:u,role:"list","aria-label":i,tabIndex:0,onScroll:m=>o(m.currentTarget.scrollTop),style:{height:n,overflow:"auto"}},(0,mt.createElement)("div",{style:{height:t.length*e,position:"relative"}},t.slice(f,f+Math.ceil(n/e)+2*a+1).map((m,y)=>{let r=y+f;return(0,mt.createElement)("div",{key:r,role:"listitem","aria-setsize":t.length,"aria-posinset":r+1,style:{position:"absolute",top:r*e,height:e,width:"100%"}},l(m,r))})))}var Fs=(0,nt.createContext)({}),hn=(...t)=>t.filter(Boolean).join(" ");function pa(){return(0,nt.useContext)(Fs)}function Ge({name:t,fallback:n=null,...e}){let l=pa().icons?.[t];return l?(0,S.jsx)(l,{...e}):n}function I({brand:t,theme:n="light",tokens:e={},icons:l={},classes:a={},density:i,sidebar:u,navbar:c,children:o,className:f,style:m,...y}){let[r,h]=(0,nt.useState)(!1),U=()=>h(!1);return(0,nt.useEffect)(()=>{if(!r)return;let T=O=>{O.key==="Escape"&&U()};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[r]),(0,S.jsx)(Fs.Provider,{value:{brand:t,theme:n,tokens:e,icons:l,classes:a,closeMenu:U},children:(0,S.jsxs)("div",{...y,"data-panelkit":"",className:hn("pk app",r&&"menu",n==="dark"&&"dark",i,f),style:{...Object.fromEntries(Object.entries(e).map(([T,O])=>["--"+T,O])),...m},children:[u&&r&&(0,S.jsx)("button",{type:"button","aria-label":"Close navigation",className:"veil",onClick:U}),u,c||u?(0,S.jsxs)("div",{className:"workspace",style:u?void 0:{marginLeft:0},children:[u&&(0,S.jsx)("button",{type:"button",className:"mobile pk-menu btn","aria-label":"Open navigation","aria-expanded":r,onClick:()=>h(!0),children:(0,S.jsx)(Ge,{name:"menu",fallback:"\u2630"})}),c,(0,S.jsx)("main",{children:o})]}):o]})})}function ha(t,n,e){function l({className:a,...i}){let{classes:u}=pa();return nt.default.createElement(t,{...i,className:hn(n,u?.[e],a)})}return l.displayName=e,l}var Le=ha("section","box","Card"),it=ha("section","box pk-pad","Widget"),Ps=ha("div","metrics","Dashboard"),Ec=ha("header","","Navbar"),L=ha("button","btn","Button");function _c({items:t=[],active:n,onSelect:e,children:l,className:a,...i}){let{brand:u,classes:c,closeMenu:o}=pa();return(0,S.jsxs)("aside",{...i,className:hn(c?.Sidebar,a),children:[t.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("div",{className:"pk-pad",children:(0,S.jsx)("b",{children:u})}),(0,S.jsx)("nav",{children:t.map(({id:f,label:m,icon:y,badge:r})=>(0,S.jsxs)("button",{type:"button","aria-current":n===f?"page":void 0,className:n===f?"selected":"",onClick:()=>{o?.(),e?.(f)},children:[(0,S.jsx)(Ge,{name:f,fallback:y}),m,r!=null&&(0,S.jsx)("em",{children:r})]},f))})]}),l]})}function $s({items:t,separator:n=(0,S.jsx)(Ge,{name:"separator",fallback:"\u203A"}),children:e,...l}){return(0,S.jsx)("div",{"aria-label":"Breadcrumb",...l,className:hn("breadcrumb",l.className),children:t?t.map((a,i)=>(0,S.jsxs)(nt.default.Fragment,{children:[i>0&&n,i===t.length-1?(0,S.jsx)("b",{"aria-current":"page",children:a}):a]},i)):e})}function tr({items:t,value:n,onChange:e,label:l="Sections",className:a,...i}){let u=(0,nt.useId)(),[c,o]=(0,nt.useState)(0),f=Math.max(0,t.findIndex(y=>y.id===(n??t[c]?.id)));function m(y){o(y),e?.(t[y].id)}return(0,S.jsxs)("div",{...i,className:hn("pk-tabs",a),children:[(0,S.jsx)("div",{role:"tablist","aria-label":l,children:t.map((y,r)=>(0,S.jsx)("button",{type:"button",role:"tab",tabIndex:f===r?0:-1,"aria-selected":r===f,id:u+r,"aria-controls":u+"p"+r,onClick:()=>m(r),onKeyDown:h=>{let U={ArrowLeft:r-1,ArrowRight:r+1,Home:0,End:t.length-1}[h.key];typeof U=="number"&&(h.preventDefault(),U=(U+t.length)%t.length,m(U),h.currentTarget.parentElement.children[U].focus())},children:y.label},y.id))}),t.map((y,r)=>(0,S.jsx)("div",{role:"tabpanel",id:u+"p"+r,"aria-labelledby":u+r,hidden:r!==f,children:r===f&&y.content},y.id))]})}function Ai({label:t,title:n,value:e,icon:l,color:a="var(--accent)",data:i,children:u,trend:c,className:o,...f}){return(0,S.jsxs)(Le,{...f,className:hn("kpi",o),children:[(0,S.jsxs)("div",{className:"kname",children:[l&&(0,S.jsx)("span",{style:{color:a,background:"color-mix(in srgb,"+a+" 11%,transparent)"},children:l}),t??n]}),(0,S.jsx)("strong",{children:e}),c&&(0,S.jsx)("div",{className:"trend",children:c}),u,i?.length>0&&(0,S.jsx)(Cc,{data:i,color:a})]})}function xi({open:t=!0,onClose:n,children:e,center:l=!0,className:a,...i}){let u=(0,nt.useRef)(null);return(0,nt.useEffect)(()=>{let c=u.current;if(t&&c)return c.showModal(),()=>c.close()},[t]),t?(0,S.jsx)("dialog",{"aria-label":"Dialog",...i,ref:u,className:hn(l&&"center",a),onCancel:c=>{c.preventDefault(),n?.()},onClick:c=>{c.target===u.current&&n?.()},children:e}):null}function nr(t){return(0,S.jsx)(xi,{...t,center:!1})}function er({children:t,...n}){return(0,S.jsx)("div",{role:"alert",...n,children:t})}function lr({onClose:t,children:n,duration:e=0,className:l,...a}){return(0,nt.useEffect)(()=>{if(e>0&&t){let i=setTimeout(t,e);return()=>clearTimeout(i)}},[e,t]),(0,S.jsxs)("div",{role:"status",...a,className:hn("toast",l),children:[n,t&&(0,S.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:t,children:(0,S.jsx)(Ge,{name:"close",fallback:"\xD7"})})]})}function ar({onConfirm:t,onClose:n,title:e="Confirm",confirmLabel:l="Confirm",cancelLabel:a="Cancel",children:i,...u}){return(0,S.jsx)(xi,{...u,"aria-label":e,onClose:n,children:(0,S.jsxs)("div",{className:"pk-pad",children:[(0,S.jsx)("h2",{children:e}),i,(0,S.jsxs)("div",{className:"pk-row",children:[(0,S.jsx)(L,{type:"button",onClick:n,children:a}),(0,S.jsx)(L,{type:"button",className:"primary",onClick:t,children:l})]})]})})}function Gn({onValues:t,onSubmit:n,children:e,...l}){return(0,S.jsx)("form",{...l,onSubmit:a=>{t?(a.preventDefault(),t(new FormData(a.currentTarget),a)):n||a.preventDefault(),n?.(a)},children:e})}function Oc(t){return function({label:e,options:l,children:a,error:i,wrapperClass:u,...c}){let o=(0,nt.useId)(),f=nt.default.createElement(t,{...c,"aria-label":c["aria-label"]??(typeof e=="string"?e:void 0),"aria-invalid":i?!0:void 0,"aria-describedby":i?o:c["aria-describedby"]},l?l.map(m=>(0,S.jsx)("option",{value:m.value??m,children:m.label??m},m.value??m)):a);return e?(0,S.jsxs)("label",{className:u,children:[e,f,i&&(0,S.jsx)("small",{role:"alert",id:o,children:i})]}):f}}var xn=Oc("input"),je=Oc("select"),ir=Oc("textarea");function zc({maxBytes:t=1/0,onFiles:n,onError:e,onChange:l,...a}){return(0,S.jsx)(xn,{...a,type:"file",onChange:i=>{let u=[...i.target.files];if(u.some(c=>c.size>t)){i.target.value="",e?.("File too large");return}n?.(u),l?.(i)}})}function ur({items:t,onChange:n,renderItem:e,createItem:l=()=>"",addLabel:a="Add row",min:i=0,max:u=1/0,...c}){return(0,S.jsxs)("div",{...c,children:[t.map((o,f)=>(0,S.jsxs)("div",{className:"pk-row",children:[e(o,m=>n(t.map((y,r)=>r===f?m:y)),f),(0,S.jsx)(L,{type:"button",disabled:t.length<=i,"aria-label":"Remove row "+(f+1),onClick:()=>n(t.filter((m,y)=>f!==y)),children:"\xD7"})]},o?.id??f)),(0,S.jsx)(L,{type:"button",disabled:t.length>=u,onClick:()=>n([...t,l()]),children:a})]})}function cr({value:t,onChange:n,label:e="Content",name:l,children:a,...i}){let u=(0,nt.useRef)();function c(o){let f=u.current,m=f.selectionStart,y=f.selectionEnd;n(t.slice(0,m)+o+t.slice(m,y)+o+t.slice(y)),requestAnimationFrame(()=>{f.focus(),f.setSelectionRange(m+o.length,y+o.length)})}return(0,S.jsxs)("div",{...i,children:[(0,S.jsx)("div",{role:"toolbar","aria-label":"Formatting",className:"pk-row",children:[["Bold","**"],["Italic","_"],["Code","`"]].map(([o,f])=>(0,S.jsx)(L,{type:"button",onClick:()=>c(f),children:o},o))}),(0,S.jsx)("textarea",{"aria-label":e,name:l,ref:u,value:t,onChange:o=>n(o.target.value)}),(0,S.jsx)("div",{style:{whiteSpace:"pre-wrap"},children:t.split(/(\*\*.+?\*\*|_.+?_|\x60.+?\x60)/g).map((o,f)=>f%2?nt.default.createElement(o[0]==="*"?"strong":o[0]==="_"?"em":"code",{key:f},o.slice(o[0]==="*"?2:1,o[0]==="*"?-2:-1)):o)}),a]})}function xc(t,n,e,l){let a=t.map((i,u)=>[u*n/Math.max(1,t.length-1),e-i*e/l]);return a.map(([i,u],c)=>{if(!c)return"M0 "+u;let[o,f]=a[c-1],m=(o+i)/2;return"C"+m+" "+f+" "+m+" "+u+" "+i+" "+u}).join(" ")}function Cc({data:t,color:n="var(--accent)"}){let e=(0,nt.useId)().replaceAll(":",""),l=xc(t,100,38,Math.max(1,...t));return(0,S.jsxs)("svg",{className:"spark",viewBox:"-2 -3 104 46",preserveAspectRatio:"none",children:[(0,S.jsx)("defs",{children:(0,S.jsxs)("linearGradient",{id:"spark"+e,x2:"0",y2:"1",children:[(0,S.jsx)("stop",{stopColor:n,stopOpacity:".21"}),(0,S.jsx)("stop",{offset:"1",stopColor:n,stopOpacity:"0"})]})}),(0,S.jsx)("path",{d:l+"V42H0Z",fill:"url(#spark"+e+")"}),(0,S.jsx)("path",{d:l,fill:"none",stroke:n,strokeWidth:"2.4",strokeLinecap:"round"})]})}function or({data:t,prior:n=[],labels:e=[],type:l="area",title:a="Overview",format:i=String,axis:u=i,compareLabel:c="Compare",currentLabel:o="Current period",previousLabel:f="Previous period",checkIcon:m,className:y="",...r}){let h=t.length,U=l.toLowerCase(),T=(0,nt.useId)().replaceAll(":",""),O=n.length===h&&h>0,p=Q=>e[Q]??Q+1,[d,v]=(0,nt.useState)(null),[g,A]=(0,nt.useState)(!0),C=O&&g,x=Math.max(...t,...C?n:[],1),E=10**Math.floor(Math.log10(x/4)),J=Math.ceil(x/4/E)*E,w=J*4,rt=Q=>100*Q/Math.max(h-1,1),hl=Q=>100-Q*100/w,ie=xc(t,640,200,w);return(0,S.jsxs)(Le,{...r,className:"revenue "+y,children:[(0,S.jsxs)("div",{className:"boxhead",children:[(0,S.jsx)("h2",{children:a}),O&&(0,S.jsxs)("button",{type:"button","aria-pressed":C,className:"compare "+(C?"on":""),onClick:()=>A(!C),children:[(0,S.jsx)("span",{"aria-hidden":"true",children:C&&(m??"\u2713")}),c]})]}),(0,S.jsxs)("div",{className:"key",children:[(0,S.jsxs)("span",{children:[(0,S.jsx)("i",{}),o]}),C&&(0,S.jsxs)("span",{children:[(0,S.jsx)("i",{}),f]})]}),(0,S.jsxs)("div",{className:"plot",tabIndex:0,onBlur:()=>v(null),onKeyDown:Q=>{(Q.key==="ArrowRight"||Q.key==="ArrowLeft")&&(Q.preventDefault(),v(Bt=>Math.min(h-1,Math.max(0,(Bt??-1)+(Q.key==="ArrowRight"?1:-1)))))},onMouseLeave:()=>v(null),onPointerMove:Q=>{let Bt=Q.currentTarget.getBoundingClientRect();v(Math.min(h-1,Math.max(0,Math.round((Q.clientX-Bt.left)/Bt.width*Math.max(h-1,1)))))},children:[[0,1,2,3,4].map(Q=>(0,S.jsx)("div",{className:"axis",style:{top:Q*25+"%"},children:(0,S.jsx)("span",{children:u(J*(4-Q))})},Q)),(0,S.jsxs)("svg",{viewBox:"0 0 640 200",preserveAspectRatio:"none",role:"img","aria-label":typeof a=="string"?a:"Chart",children:[(0,S.jsx)("defs",{children:(0,S.jsxs)("linearGradient",{id:T,x2:"0",y2:"1",children:[(0,S.jsx)("stop",{stopColor:"var(--accent)",stopOpacity:".25"}),(0,S.jsx)("stop",{offset:"1",stopColor:"var(--accent)",stopOpacity:".01"})]})}),U==="area"&&h>0&&(0,S.jsx)("path",{d:ie+"V200H0Z",fill:"url(#"+T+")"}),C&&(0,S.jsx)("path",{d:xc(n,640,200,w),fill:"none",stroke:"var(--prior,#b9bfd2)",strokeDasharray:"5 5",strokeWidth:"2"}),U==="bar"?t.map((Q,Bt)=>{let ue=420/h;return(0,S.jsx)("rect",{x:640*Bt/Math.max(h-1,1)-ue/2,y:200*(1-Q/w),width:ue,height:200*Q/w,rx:"3",fill:"var(--accent)"},Bt)}):(0,S.jsx)("path",{d:ie,fill:"none",stroke:"var(--accent)",strokeWidth:"3",strokeLinejoin:"round"})]}),Array.from({length:Math.min(7,h)},(Q,Bt)=>Math.round(Bt*Math.max(h-1,1)/Math.max(1,Math.min(7,h)-1))).map((Q,Bt)=>(0,S.jsx)("span",{className:"tick t"+Bt,style:{left:rt(Q)+"%"},children:p(Q)},Q)),d!==null&&d<h&&(0,S.jsxs)("div",{className:"guide",style:{left:rt(d)+"%"},children:[(0,S.jsx)("i",{style:{top:hl(t[d])+"%"}}),(0,S.jsxs)("div",{className:"tooltip",style:{[d<h/2?"left":"right"]:10},children:[p(d),(0,S.jsx)("b",{children:i(t[d])}),C&&(0,S.jsxs)(S.Fragment,{children:[f," ",i(n[d])]})]})]})]})]})}function fr({name:t="",palette:n,className:e,style:l,...a}){let u=(n?.length?n:["#7250ad","#09796d","#3566b9","#c35629","#bd4877"])[(t.charCodeAt(0)||0)%5];return(0,S.jsx)("span",{...a,className:hn("avatar",e),style:{color:u,background:"color-mix(in srgb,"+u+" 10%,transparent)",...l},children:t.split(" ").slice(0,2).map(c=>c[0]).join("").toUpperCase()})}function va({value:t,children:n,className:e,...l}){return(0,S.jsx)("span",{...l,className:hn("pill",t&&"p"+t,e),children:n??t})}function sr({data:t,label:n,title:e,action:l,onSelect:a,className:i,...u}){let c=t.reduce((f,m)=>f+m.n,0),o=0;return(0,S.jsxs)(Le,{...u,className:hn("breakdown",i),children:[(0,S.jsxs)("div",{className:"boxhead",children:[(0,S.jsx)("h2",{children:e}),l]}),(0,S.jsxs)("div",{className:"ring",children:[(0,S.jsxs)("svg",{viewBox:"0 0 160 160","aria-label":"Distribution",role:"img",children:[(0,S.jsx)("circle",{cx:"80",cy:"80",r:"68",fill:"none",stroke:"var(--line)",strokeWidth:"18"}),t.map(f=>{let m=c?100*f.n/c:0,y=o;return o+=m,m>0&&(0,S.jsx)("circle",{cx:"80",cy:"80",r:"68",pathLength:"100",fill:"none",stroke:f.color,strokeWidth:"18",strokeDasharray:Math.max(.15,m-.65)+" 100",strokeDashoffset:-y,transform:"rotate(-90 80 80)"},f.name)})]}),(0,S.jsxs)("div",{children:[(0,S.jsx)("strong",{children:c}),n]})]}),(0,S.jsx)("div",{className:"legend",children:t.map(f=>(0,S.jsxs)("button",{type:"button",onClick:()=>a?.(f),children:[(0,S.jsx)("i",{style:{background:f.color}}),f.name,(0,S.jsx)("b",{children:f.n})]},f.name))})]})}var ev=t=>t.id;function rr({rows:t,columns:n,rowKey:e=ev,onRowClick:l,onSort:a,sortable:i=!1,searchable:u=!1,filters:c=[],paginated:o=!1,pageSize:f=10,bulkActions:m=[],empty:y="No records found",sortIcon:r,className:h="",...U}){let[T,O]=(0,jn.useState)(""),[p,d]=(0,jn.useState)({}),[v,g]=(0,jn.useState)(null),[A,C]=(0,jn.useState)(0),[x,E]=(0,jn.useState)([]),J=n.map(_=>typeof _=="string"?{key:_,label:_}:_),w=(_,j)=>j.value?j.value(_):_[j.key],rt=u||c.length?t.filter(_=>(!T||J.some(j=>String(w(_,j)??"").toLowerCase().includes(T.toLowerCase())))&&c.every(j=>!p[j.key]||String(_[j.key])===p[j.key])):t;if(v&&!a){let _=J.find(j=>j.key===v.key);_&&(rt=[...rt].sort((j,hc)=>String(w(j,_)??"").localeCompare(String(w(hc,_)??""),void 0,{numeric:!0})*v.d))}let hl=rt.length,ie=Math.max(1,f),Q=Math.min(A,Math.max(0,Math.ceil(hl/ie)-1));o&&(rt=rt.slice(Q*ie,Q*ie+ie));let Bt=rt.map(e),ue=rt.filter(_=>x.includes(e(_)));function pc(){C(0),E([])}return(0,N.jsxs)("div",{...U,className:"scroll "+h,children:[(u||c.length>0||m.length>0&&ue.length>0)&&(0,N.jsxs)("div",{className:"pk-row filters",children:[u&&(0,N.jsx)(xn,{type:"search","aria-label":"Search rows",placeholder:"Search\u2026",value:T,onChange:_=>{O(_.target.value),pc()}}),c.map(_=>(0,N.jsx)(je,{"aria-label":_.label,value:p[_.key]??"",onChange:j=>{d({...p,[_.key]:j.target.value}),pc()},options:[{value:"",label:_.label},..._.options]},_.key)),m.map(_=>(0,N.jsxs)(L,{type:"button",disabled:!ue.length,onClick:()=>{_.run(ue),E([])},children:[_.label," (",ue.length,")"]},_.label))]}),(0,N.jsxs)("table",{children:[(0,N.jsx)("thead",{children:(0,N.jsxs)("tr",{children:[m.length>0&&(0,N.jsx)("th",{children:(0,N.jsx)("input",{"aria-label":"Select page",type:"checkbox",checked:!!Bt.length&&ue.length===Bt.length,onChange:_=>E(_.target.checked?Bt:[])})}),J.map(_=>(0,N.jsx)("th",{"aria-sort":v?.key===_.key?v.d===1?"ascending":"descending":void 0,children:(i||a)&&_.sortable!==!1?(0,N.jsxs)("button",{type:"button",onClick:()=>{let j=v?.key===_.key?-v.d:1;g({key:_.key,d:j}),pc(),a?.(_.key,j)},children:[_.label??_.key,r??(0,N.jsx)(Ge,{name:"sort",fallback:"\u2195"})]}):_.label??_.key},_.key))]})}),(0,N.jsx)("tbody",{children:rt.map(_=>(0,N.jsxs)("tr",{tabIndex:l?0:void 0,onClick:j=>{j.target.closest("input,button,a,select,textarea,label")||l?.(_)},onKeyDown:j=>{j.target===j.currentTarget&&j.key==="Enter"&&l?.(_)},children:[m.length>0&&(0,N.jsx)("td",{children:(0,N.jsx)("input",{type:"checkbox","aria-label":"Select "+e(_),checked:x.includes(e(_)),onChange:j=>E(j.target.checked?[...x,e(_)]:x.filter(hc=>hc!==e(_)))})}),J.map(j=>(0,N.jsx)("td",{children:j.render?j.render(_,w(_,j)):w(_,j)},j.key))]},e(_)))})]}),!rt.length&&(0,N.jsx)("p",{className:"empty",children:y}),o&&(0,N.jsx)(Nc,{page:Q,total:hl,size:ie,onChange:_=>{C(_),E([])}})]})}function dr({value:t,onChange:n,events:e=[],locale:l,renderDay:a,...i}){let[u,c]=(0,jn.useState)(()=>new Date(t?t+"T12:00:00":Date.now())),o=u.getFullYear(),f=u.getMonth(),m=new Date(o,f,1).getDay(),y=(h,U)=>h.toLocaleDateString(l,U),r=h=>c(new Date(o,f+h,1));return(0,N.jsxs)("div",{...i,children:[(0,N.jsxs)("div",{className:"pk-row",children:[(0,N.jsx)(L,{type:"button","aria-label":"Previous month",onClick:()=>r(-1),children:"\u2039"}),(0,N.jsx)("b",{"aria-live":"polite",children:y(u,{year:"numeric",month:"long"})}),(0,N.jsx)(L,{type:"button","aria-label":"Next month",onClick:()=>r(1),children:"\u203A"})]}),(0,N.jsxs)("div",{className:"pk-month",children:[Array.from({length:7},(h,U)=>(0,N.jsx)("b",{children:y(new Date(2023,0,1+U),{weekday:"short"})},U)),Array.from({length:new Date(o,f+1,0).getDate()},(h,U)=>{let T=[o,String(f+1).padStart(2,"0"),String(U+1).padStart(2,"0")].join("-"),O=e.filter(p=>p.date===T);return(0,N.jsx)("button",{type:"button",style:{gridColumn:U===0?m+1:void 0},"aria-label":T,"aria-pressed":T===t,onClick:()=>n(T),children:a?a(T,O):(0,N.jsxs)(N.Fragment,{children:[U+1,O.map((p,d)=>(0,N.jsx)("small",{children:p.title},d))]})},T)})]})]})}function mr(t,n){t.dataTransfer.setData("application/x-panelkit-index",String(n))}function pr(t,n,e){t.preventDefault();let l=t.dataTransfer.getData("application/x-panelkit-index");/^\d+$/.test(l)&&+l<n.length&&e(+l)}function hr({columns:t,items:n,onChange:e,renderItem:l=i=>i.title,...a}){let i=(u,c)=>e(n.map((o,f)=>f===u?{...o,column:c}:o));return(0,N.jsx)("div",{...a,className:"pk-board "+(a.className||""),children:t.map(u=>(0,N.jsxs)("section",{onDragOver:c=>c.preventDefault(),onDrop:c=>pr(c,n,o=>i(o,u.id)),children:[(0,N.jsx)("h3",{children:u.label}),n.map((c,o)=>c.column===u.id&&(0,N.jsxs)("article",{draggable:!0,onDragStart:f=>mr(f,o),children:[l(c),(0,N.jsx)(je,{"aria-label":"Move "+c.title,value:u.id,onChange:f=>i(o,f.target.value),options:t.map(f=>({value:f.id,label:f.label}))})]},c.id))]},u.id))})}function vr({items:t,onUpload:n,onRemove:e,onSelect:l,renderItem:a,...i}){return(0,N.jsxs)("div",{...i,children:[n&&(0,N.jsx)(zc,{multiple:!0,accept:"image/*",label:"Upload media",onFiles:n}),(0,N.jsx)("div",{className:"pk-gallery",children:t.map(u=>(0,N.jsxs)("article",{children:[(0,N.jsx)("button",{type:"button",onClick:()=>l?.(u),children:a?a(u):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("img",{loading:"lazy",src:u.src,alt:u.name}),u.name]})}),e&&(0,N.jsx)(L,{type:"button","aria-label":"Remove "+u.name,onClick:()=>e(u),children:"Remove"})]},u.id))})]})}function yr({fields:t,onChange:n,types:e=["text","number","date","email","textarea","select"],...l}){function a(u,c){n(t.map((o,f)=>u===f?{...o,...c}:o))}function i(u,c){let o=t.slice();o.splice(c,0,...o.splice(u,1)),n(o)}return(0,N.jsxs)("div",{...l,children:[t.map((u,c)=>(0,N.jsxs)("div",{className:"pk-row",draggable:!0,onDragStart:o=>mr(o,c),onDragOver:o=>o.preventDefault(),onDrop:o=>pr(o,t,f=>i(f,c)),children:[(0,N.jsx)(xn,{"aria-label":"Field label",value:u.label,onChange:o=>a(c,{label:o.target.value})}),(0,N.jsx)(je,{"aria-label":"Field type",options:e,value:u.type,onChange:o=>a(c,{type:o.target.value})}),u.type==="select"&&(0,N.jsx)(xn,{"aria-label":"Comma separated options",value:u.options?.join(",")??"",onChange:o=>a(c,{options:o.target.value.split(",")})}),(0,N.jsxs)("label",{children:[(0,N.jsx)("input",{type:"checkbox",checked:!!u.required,onChange:o=>a(c,{required:o.target.checked})}),"Required"]}),(0,N.jsx)(L,{type:"button",disabled:!c,"aria-label":"Move up",onClick:()=>i(c,c-1),children:"\u2191"}),(0,N.jsx)(L,{type:"button",disabled:c===t.length-1,"aria-label":"Move down",onClick:()=>i(c,c+1),children:"\u2193"}),(0,N.jsx)(L,{type:"button",onClick:()=>n(t.filter(o=>o!==u)),children:"Remove"})]},u.id)),(0,N.jsx)(L,{type:"button",className:"primary",onClick:()=>n([...t,{type:e[0],id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-"),label:"New field"}]),children:"Add field"})]})}function Dc({fields:t,renderField:n,...e}){return(0,N.jsx)("div",{...e,className:"fields "+(e.className||""),children:t.map(l=>{let a=l.type==="select"?je:l.type==="textarea"?"textarea":xn;return(0,N.jsx)(jn.default.Fragment,{children:n?.(l)??(0,N.jsxs)("label",{children:[l.label,(0,N.jsx)(a,{"aria-label":l.label,name:l.id,required:l.required,...a===je?{options:l.options??[]}:a===xn?{type:l.type}:{}})]})},l.id)})})}var Nh=qe(xh());function r1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},e=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[l,a]=(0,s.useState)("");return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(Le,null,s.default.createElement("style",null,"@media(max-width:450px){.sample table :is(td,th){padding:10px 4px;font-size:12px}.sample .filters input{width:100%}.sample table .pill{font-size:10px;padding:3px 6px}.sample td b{font-size:12px}.sample .filters{gap:6px}}"),s.default.createElement(rr,{rows:e,searchable:t.searchable,sortable:t.sortable,paginated:!0,pageSize:t.pageSize,filters:t.filters?[{key:"status",label:"All statuses",options:["Active","Draft"]}]:[],bulkActions:t.bulkActions?[{label:"Select",run:i=>a(i.map(u=>u.name).join(", "))}]:[],columns:[{key:"name",label:"Product",render:i=>s.default.createElement("b",null,i.name)},{key:"status",label:"Status",render:i=>s.default.createElement(va,{value:i.status})},{key:"price",label:"Price",render:i=>"$"+i.price}]}),l&&s.default.createElement("p",{style:{padding:16}},"Selected: ",l))))}function d1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},e=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[l,a]=(0,s.useState)(0);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,e.slice(l*t.pageSize,(l+1)*t.pageSize).map(i=>s.default.createElement("p",{key:i.id},i.name)),s.default.createElement(Nc,{compact:t.compact,page:l,total:e.length,size:t.pageSize,onChange:a}))))}function m1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},e=Array.from({length:1e4},(l,a)=>"Shipment #"+(10001+a));return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(Le,null,s.default.createElement(Js,{items:e,height:t.height,rowHeight:t.rowHeight,overscan:t.overscan,renderRow:(l,a)=>s.default.createElement("div",{style:{padding:"0 16px",height:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--line)"}},l,s.default.createElement(va,{value:a%3?"Paid":"Pending"}))}))))}function p1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement("div",{className:"pk-row"},s.default.createElement(fr,{name:t.name,palette:[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[t.palette]],style:{width:t.size,height:t.size,fontSize:t.size/3}}),s.default.createElement("b",null,t.name)))))}function h1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement("div",{className:"pk-row"},"Order #1042"," ",s.default.createElement(va,{value:t.value,style:{textTransform:t.uppercase?"uppercase":"none"}})))))}function v1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(Ps,{style:{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+t.columns+" - 18px))),1fr))"}},[["Revenue","$8,420"],["Orders","240"],["Customers","112"]].map(([e,l])=>s.default.createElement(Ai,{key:e,title:e,value:l,trend:t.showTrend?s.default.createElement("b",null,"+12%"):null})))))}function y1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(!1);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(Le,{style:{padding:t.padding}},s.default.createElement("h2",null,t.heading),s.default.createElement("p",null,"12 products \xB7 Updated today"),t.showAction&&s.default.createElement(L,{className:"primary",style:{marginTop:18},onClick:()=>l(!e)},e?"Saved \u2713":"Save collection"))))}function g1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement("h2",null,t.heading),s.default.createElement("progress",{"aria-label":t.heading||"Target",value:t.progress,max:"100",style:{width:"100%",margin:"22px 0 8px",accentColor:t.accent}}),s.default.createElement("b",null,t.progress,"% reached"))))}function b1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("style",null,".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"),s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(Ai,{title:t.title,value:t.value,icon:"\u2197",data:t.sparkline?[5,7,6,10,8,11,9,15]:void 0,trend:t.trend?s.default.createElement(s.default.Fragment,null,s.default.createElement("b",null,"+18%")," vs last month"):null})))}function S1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(or,{title:t.title,type:t.type,data:[180,320,260,390,360,540,625],labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],prior:t.compare?[120,190,255,211,180,305,412]:[],format:e=>t.currency+e})))}function U1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)("Choose a status"),a=[{name:"Delivered",n:84,color:t.accent},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}];return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(s.default.Fragment,null,s.default.createElement(sr,{title:t.title,label:t.label,data:a.slice(0,t.includePending?3:2),onSelect:i=>l(i.name+" \xB7 "+i.n)}),s.default.createElement("p",{"aria-live":"polite"},e))))}function T1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("style",null,".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"),s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement("div",{style:{isolation:"isolate",position:"relative",width:"100%",maxWidth:t.width,height:100}},s.default.createElement(Cc,{data:{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[t.pattern],color:t.accent})))))}function A1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)("");return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement("h2",null,t.heading),s.default.createElement(Gn,{onValues:a=>l(String(a.get("product")))},s.default.createElement(xn,{name:"product",label:"Product",required:t.required,defaultValue:"Trail mug"}),s.default.createElement(L,{className:"primary",style:{marginTop:12}},t.submitLabel)),e&&s.default.createElement("output",null,"Saved ",e))))}function x1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(Gn,null,s.default.createElement(xn,{name:"entry",type:t.type,label:t.label,placeholder:t.placeholder,required:t.required,disabled:t.disabled}),s.default.createElement(L,{style:{marginTop:12}},"Validate")))))}function N1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)("");return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(Gn,null,s.default.createElement(ir,{label:t.label,rows:t.rows,maxLength:t.maxLength,value:e,onChange:a=>l(a.target.value)}),s.default.createElement("output",null,e.length," / ",t.maxLength)))))}function E1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(t.initial);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(Gn,null,s.default.createElement(je,{label:t.label,options:["Active","Draft","Archived"],value:e,disabled:t.disabled,onChange:a=>l(a.target.value)})),s.default.createElement(va,{value:e}))))}function _1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)("");return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(Gn,null,s.default.createElement(zc,{label:t.label,multiple:t.multiple,maxBytes:t.maxMB*1024*1024,onFiles:a=>l(a.map(i=>i.name).join(", ")),onError:l})),s.default.createElement("output",null,e||"Up to "+t.maxMB+" MB per file"))))}function O1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(["Small","Medium"]);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(ur,{items:e,min:1,max:t.max,addLabel:t.addLabel,onChange:l,renderItem:(a,i,u)=>s.default.createElement(xn,{"aria-label":"Size "+(u+1),value:a,onChange:c=>i(c.target.value)})}))))}function z1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(t.initial);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(Gn,null,s.default.createElement(cr,{name:"description",label:t.label,value:e,onChange:l})))))}function C1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)([{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}]);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(yr,{fields:e,onChange:l,types:["text","select","number",...t.includeDate?["date"]:[]]}),t.preview&&s.default.createElement(Gn,{style:{marginTop:18}},s.default.createElement(Dc,{fields:e})))))}function D1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},e=[{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}],[l,a]=(0,s.useState)("");return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(Gn,{onValues:i=>a(JSON.stringify(Object.fromEntries(i)))},s.default.createElement(Dc,{fields:t.includeSize?e:e.slice(0,1)}),s.default.createElement(L,{style:{marginTop:14}},t.button)),s.default.createElement("output",null,l))))}function w1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)("Overview");return s.default.createElement(I,{theme:t.theme,tokens:n,density:t.compact?"Compact":"",brand:t.brand,sidebar:t.navigation?s.default.createElement(_c,{active:e,onSelect:l,items:["Overview","Orders"].map(a=>({id:a,label:a}))}):null,navbar:s.default.createElement(Ec,null,s.default.createElement("b",null,t.brand)," / ",e)},s.default.createElement(Ai,{title:e==="Overview"?"Revenue":"Orders",value:e==="Overview"?"$8,420":"240",data:[1,3,2,6,4,9]}))}function M1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)("Products");return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement("div",{style:{display:"flex",gap:16}},s.default.createElement(_c,{style:{position:"static",display:"flex",width:"55%",minHeight:240},active:e,onSelect:l,items:[{id:"Home",label:t.brand},{id:"Products",label:"Products",badge:t.showBadge?12:null},{id:"Orders",label:"Orders"}]}),s.default.createElement("h2",null,e))))}function B1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(0);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(Ec,null,s.default.createElement("b",null,t.title),s.default.createElement(L,{style:{marginLeft:"auto"},onClick:()=>l(e+1)},t.action," \xB7 ",e))))}function I1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(!0);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement($s,{items:e?[s.default.createElement("button",{onClick:()=>l(!1)},t.parent),t.current]:[t.parent],separator:t.separator}),!e&&s.default.createElement(L,{onClick:()=>l(!0)},"Open details"))))}function H1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(tr,{items:[{id:"a",label:t.firstTab,content:s.default.createElement("p",null,"Glazed stoneware mug")},{id:"b",label:t.secondTab,content:s.default.createElement("p",null,"42 units available")},...t.thirdTab?[{id:"c",label:"Shipping",content:s.default.createElement("p",null,"Dispatch in 2 days")}]:[]]}))))}function k1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(0);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement("div",{className:"pk-row"},s.default.createElement(L,{className:t.primary?"primary":"",disabled:t.disabled,onClick:()=>l(e+1)},t.label),s.default.createElement("output",null,e," items")))))}function q1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return s.default.createElement(I,{icons:{favorite:()=>s.default.createElement("span",{"aria-hidden":"true",style:{fontSize:t.size,color:t.accent}},{Star:"\u2605",Heart:"\u2665",Diamond:"\u25C6"}[t.symbol])},theme:t.theme,tokens:n,style:{padding:24,minHeight:0}},s.default.createElement(it,null,s.default.createElement(Ge,{name:"favorite"})," Favorites"))}function Y1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(!0);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,e?s.default.createElement(er,null,t.message,t.dismissible&&s.default.createElement(L,{onClick:()=>l(!1)},"Dismiss")):s.default.createElement(L,{onClick:()=>l(!0)},"Show alert"))))}function j1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(!1);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(s.default.Fragment,null,s.default.createElement(L,{className:"primary",onClick:()=>l(!0)},"Show notification"),e&&s.default.createElement(lr,{duration:t.duration,onClose:()=>l(!1)},t.message))))}function G1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(!1);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(s.default.Fragment,null,s.default.createElement(L,{className:"primary",onClick:()=>l(!0)},"Open modal"),s.default.createElement(xi,{open:e,onClose:()=>l(!1),"aria-label":t.title},s.default.createElement("div",{style:{padding:24}},s.default.createElement("h2",null,t.title),s.default.createElement("p",null,"2 items \xB7 $48.00"),s.default.createElement(L,{onClick:()=>l(!1)},t.action))))))}function L1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(!1);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(s.default.Fragment,null,s.default.createElement(L,{className:"primary",onClick:()=>l(!0)},"Open drawer"),s.default.createElement(nr,{open:e,onClose:()=>l(!1),"aria-label":t.title},s.default.createElement("div",{style:{padding:24}},s.default.createElement("h2",null,t.title),s.default.createElement("p",null,"2 items \xB7 $48.00"),s.default.createElement(L,{onClick:()=>l(!1)},t.action))))))}function R1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(!1),[a,i]=(0,s.useState)(!1);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(s.default.Fragment,null,s.default.createElement(L,{onClick:()=>a?i(!1):l(!0)},a?"Restore product":"Archive product"),s.default.createElement(ar,{open:e,title:t.title,confirmLabel:t.confirmLabel,cancelLabel:t.cancelLabel,onClose:()=>l(!1),onConfirm:()=>{i(!0),l(!1)}},"You can restore this item later."))))}function X1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)("2028-02-18");return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement(dr,{locale:t.locale,value:e,onChange:l,events:t.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]}),s.default.createElement("output",null,"Selected: ",e))))}function Q1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)([{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}]);return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(hr,{items:e,onChange:l,columns:[{id:"a",label:t.firstColumn},...t.inProgress?[{id:"b",label:"In progress"}]:[],{id:"c",label:t.lastColumn}]})))}function V1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)([{id:"initial",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}]),[a,i]=(0,s.useState)("");function u(c){for(let o of c.filter(f=>/^image\/(png|jpeg|webp)$/.test(f.type)&&f.size<5e6)){let f=new FileReader;f.onload=()=>l(m=>[...m,{id:crypto.randomUUID(),name:o.name,src:f.result}]),f.readAsDataURL(o)}}return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement("style",null,".sample input[type=file]{display:block;width:100%;max-width:100%;margin:10px 0}.sample .pk-gallery article{grid-template-columns:minmax(0,1fr)}"),s.default.createElement("p",null,"PNG, JPEG or WebP under 5 MB"),s.default.createElement(vr,{items:e,onUpload:t.allowUpload?u:void 0,onRemove:t.allowRemove?c=>{l(e.filter(o=>o!==c)),i("")}:void 0,onSelect:c=>i(c.name)}),s.default.createElement("output",null,a))))}function Z1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};function e(){let l=pa();return s.default.createElement(it,null,s.default.createElement("h2",null,l.brand),t.showTheme&&s.default.createElement("p",null,"Theme: ",l.theme))}return s.default.createElement(I,{brand:t.brand,theme:t.theme,tokens:n,style:{minHeight:0,padding:20}},s.default.createElement(e,null))}function W1({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,l]=(0,s.useState)(!1),a="data:application/json,"+encodeURIComponent(t.simulateError?"bad json":JSON.stringify({name:"Trail mug",price:24})),{data:i,loading:u,error:c,refresh:o}=Ks(e?null:a,{delay:t.delay});return s.default.createElement(I,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},s.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},s.default.createElement(it,null,s.default.createElement("p",{"aria-live":"polite"},e?"Paused":u?"Loading\u2026":c?"Could not load product":i?.name+" \xB7 $"+i?.price),s.default.createElement("div",{className:"pk-row"},s.default.createElement(L,{onClick:o},"Refresh"),s.default.createElement(L,{onClick:()=>l(!e)},e?"Resume":"Pause")))))}var K1={Table:r1,Pagination:d1,VirtualList:m1,Avatar:p1,Badge:h1,Dashboard:v1,Card:y1,Widget:g1,StatCard:b1,Chart:S1,DonutChart:U1,Spark:T1,Form:A1,TextInput:x1,TextArea:N1,Select:E1,FileUpload:_1,Repeater:O1,RichTextEditor:z1,FormBuilder:C1,SchemaFields:D1,AdminPanel:w1,Sidebar:M1,Navbar:B1,Breadcrumbs:I1,Tabs:H1,Button:k1,Icon:q1,Alert:Y1,Notification:j1,Modal:G1,Drawer:L1,Confirmation:R1,Calendar:X1,Kanban:Q1,MediaManager:V1,usePanel:Z1,useResource:W1},bi=[{name:"Table",group:"Data display",info:"Search the catalog, sort a column or select products to run a bulk action.",controls:{pageSize:[3,2,5],searchable:!0,sortable:!0,filters:!0,bulkActions:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const rows = [
    { id: 301, name: "Alpine jacket", status: "Active", price: 148 },
    { id: 302, name: "Field notebook", status: "Draft", price: 18 },
    { id: 303, name: "Canvas tote", status: "Active", price: 42 },
    { id: 304, name: "Trail mug", status: "Draft", price: 24 },
    { id: 305, name: "Day pack", status: "Active", price: 89 },
  ];
  const [message, setMessage] = useState("");

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 980,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Card>
          <style>
            {
              "@media(max-width:450px){.sample table :is(td,th){padding:10px 4px;font-size:12px}.sample .filters input{width:100%}.sample table .pill{font-size:10px;padding:3px 6px}.sample td b{font-size:12px}.sample .filters{gap:6px}}"
            }
          </style>
          <UI.Table
            rows={rows}
            searchable={p.searchable}
            sortable={p.sortable}
            paginated
            pageSize={p.pageSize}
            filters={
              p.filters
                ? [
                    {
                      key: "status",
                      label: "All statuses",
                      options: ["Active", "Draft"],
                    },
                  ]
                : []
            }
            bulkActions={
              p.bulkActions
                ? [
                    {
                      label: "Select",
                      run: (items) =>
                        setMessage(items.map((r) => r.name).join(", ")),
                    },
                  ]
                : []
            }
            columns={[
              { key: "name", label: "Product", render: (r) => <b>{r.name}</b> },
              {
                key: "status",
                label: "Status",
                render: (r) => <UI.Badge value={r.status} />,
              },
              { key: "price", label: "Price", render: (r) => "$" + r.price },
            ]}
          />
          {message && <p style={{ padding: 16 }}>Selected: {message}</p>}
        </UI.Card>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Pagination",group:"Data display",info:"Move between pages of products. Page numbers in the API start at zero.",controls:{pageSize:[2,1,3],compact:!1},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const rows = [
    { id: 301, name: "Alpine jacket", status: "Active", price: 148 },
    { id: 302, name: "Field notebook", status: "Draft", price: 18 },
    { id: 303, name: "Canvas tote", status: "Active", price: 42 },
    { id: 304, name: "Trail mug", status: "Draft", price: 24 },
    { id: 305, name: "Day pack", status: "Active", price: 89 },
  ];
  const [page, setPage] = useState(0);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          {rows.slice(page * p.pageSize, (page + 1) * p.pageSize).map((r) => (
            <p key={r.id}>{r.name}</p>
          ))}
          <UI.Pagination
            compact={p.compact}
            page={page}
            total={rows.length}
            size={p.pageSize}
            onChange={setPage}
          />
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"VirtualList",group:"Data display",info:"Scroll through 10,000 rows. Only the visible window and a small buffer mount.",controls:{rowHeight:[44,36,56],height:[220,160,300],overscan:[4,0,8]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const items = Array.from(
    { length: 10000 },
    (_, i) => "Shipment #" + (10001 + i),
  );

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Card>
          <UI.VirtualList
            items={items}
            height={p.height}
            rowHeight={p.rowHeight}
            overscan={p.overscan}
            renderRow={(name, i) => (
              <div
                style={{
                  padding: "0 16px",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                {name}
                <UI.Badge value={i % 3 ? "Paid" : "Pending"} />
              </div>
            )}
          />
        </UI.Card>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Avatar",group:"Data display",info:"Generate initials from a display name and choose a color palette.",controls:{name:"Avery Morgan",palette:["Indigo","Rose","Forest"],size:[52,36,72]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 400,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <div className="pk-row">
            <UI.Avatar
              name={p.name}
              palette={[
                { Indigo: "#5745bd", Rose: "#bd3965", Forest: "#08765a" }[
                  p.palette
                ],
              ]}
              style={{ width: p.size, height: p.size, fontSize: p.size / 3 }}
            />
            <b>{p.name}</b>
          </div>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Badge",group:"Data display",info:"Choose the status used to style a compact label.",controls:{value:["Active","Pending","Draft","Cancelled","Shipped"],uppercase:!1},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 400,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <div className="pk-row">
            Order #1042{" "}
            <UI.Badge
              value={p.value}
              style={{ textTransform: p.uppercase ? "uppercase" : "none" }}
            />
          </div>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Dashboard",group:"Dashboards",info:"Arrange metrics in a responsive grid. Use a single column for compact layouts.",controls:{columns:[2,1,3],showTrend:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 980,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Dashboard
          style={{
            gridTemplateColumns:
              "repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / " +
              p.columns +
              " - 18px))),1fr))",
          }}
        >
          {[
            ["Revenue", "$8,420"],
            ["Orders", "240"],
            ["Customers", "112"],
          ].map(([title, value]) => (
            <UI.StatCard
              key={title}
              title={title}
              value={value}
              trend={p.showTrend ? <b>+12%</b> : null}
            />
          ))}
        </UI.Dashboard>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Card",group:"Dashboards",info:"Group content and actions in a bordered surface. Try the save action.",controls:{heading:"Spring collection",padding:[24,16,36],showAction:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [saved, save] = useState(false);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Card style={{ padding: p.padding }}>
          <h2>{p.heading}</h2>
          <p>12 products \xB7 Updated today</p>
          {p.showAction && (
            <UI.Button
              className="primary"
              style={{ marginTop: 18 }}
              onClick={() => save(!saved)}
            >
              {saved ? "Saved \u2713" : "Save collection"}
            </UI.Button>
          )}
        </UI.Card>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Widget",group:"Dashboards",info:"Compose a custom dashboard widget with a progress indicator.",controls:{heading:"Monthly target",progress:[68,25,50,92,100]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <h2>{p.heading}</h2>
          <progress
            aria-label={p.heading || "Target"}
            value={p.progress}
            max="100"
            style={{
              width: "100%",
              margin: "22px 0 8px",
              accentColor: p.accent,
            }}
          />
          <b>{p.progress}% reached</b>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"StatCard",group:"Dashboards",info:"Combine a formatted metric, change indicator and optional sparkline.",controls:{title:"Total revenue",value:"$24,580",sparkline:!0,trend:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <style>
        {
          ".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"
        }
      </style>
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 400,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.StatCard
          title={p.title}
          value={p.value}
          icon="\u2197"
          data={p.sparkline ? [5, 7, 6, 10, 8, 11, 9, 15] : undefined}
          trend={
            p.trend ? (
              <>
                <b>+18%</b> vs last month
              </>
            ) : null
          }
        />
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Chart",group:"Dashboards",info:"Hover or use the arrow keys to inspect values. Toggle the previous series with Compare.",controls:{type:["area","line","bar"],title:"Weekly sales",compare:!0,currency:["$","\u20AC","\u20B9"]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 980,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Chart
          title={p.title}
          type={p.type}
          data={[180, 320, 260, 390, 360, 540, 625]}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          prior={p.compare ? [120, 190, 255, 211, 180, 305, 412] : []}
          format={(v) => p.currency + v}
        />
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"DonutChart",group:"Dashboards",info:"Select a segment in the legend to inspect its count.",controls:{title:"Order status",label:"Orders",includePending:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [selection, setSelection] = useState("Choose a status");
  const parts = [
    { name: "Delivered", n: 84, color: p.accent },
    { name: "Shipped", n: 27, color: "#27b38a" },
    { name: "Pending", n: 12, color: "#f3ab43" },
  ];

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <>
          <UI.DonutChart
            title={p.title}
            label={p.label}
            data={parts.slice(0, p.includePending ? 3 : 2)}
            onSelect={(s) => setSelection(s.name + " \xB7 " + s.n)}
          />
          <p aria-live="polite">{selection}</p>
        </>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Spark",group:"Dashboards",info:"Embed a miniature chart in a positioned container. Change the series and its width.",controls:{pattern:["Growing","Steady","Falling"],width:[260,180,330]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <style>
        {
          ".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"
        }
      </style>
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 400,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <div
            style={{
              isolation: "isolate",
              position: "relative",
              width: "100%",
              maxWidth: p.width,
              height: 100,
            }}
          >
            <UI.Spark
              data={
                {
                  Growing: [1, 4, 2, 6, 4, 9],
                  Steady: [5, 6, 5, 6, 5, 6],
                  Falling: [9, 8, 5, 6, 3, 2],
                }[p.pattern]
              }
              color={p.accent}
            />
          </div>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Form",group:"Forms",info:"Submit the form to read the values with FormData. Changes stay in this page.",controls:{heading:"New product",required:!0,submitLabel:"Save product"},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [result, save] = useState("");

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <h2>{p.heading}</h2>
          <UI.Form onValues={(values) => save(String(values.get("product")))}>
            <UI.TextInput
              name="product"
              label="Product"
              required={p.required}
              defaultValue="Trail mug"
            />
            <UI.Button className="primary" style={{ marginTop: 12 }}>
              {p.submitLabel}
            </UI.Button>
          </UI.Form>
          {result && <output>Saved {result}</output>}
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"TextInput",group:"Forms",info:"Enter a value and try the required or disabled states.",controls:{label:"Email address",type:["email","text","password","number"],placeholder:"Type here\u2026",required:!0,disabled:!1},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Form>
            <UI.TextInput
              name="entry"
              type={p.type}
              label={p.label}
              placeholder={p.placeholder}
              required={p.required}
              disabled={p.disabled}
            />
            <UI.Button style={{ marginTop: 12 }}>Validate</UI.Button>
          </UI.Form>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"TextArea",group:"Forms",info:"Write a note and watch the live character count.",controls:{label:"Delivery notes",rows:[4,2,6],maxLength:[120,60,240]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [text, set] = useState("");

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Form>
            <UI.TextArea
              label={p.label}
              rows={p.rows}
              maxLength={p.maxLength}
              value={text}
              onChange={(e) => set(e.target.value)}
            />
            <output>
              {text.length} / {p.maxLength}
            </output>
          </UI.Form>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Select",group:"Forms",info:"Change the initial value or pick a different option from the menu.",controls:{label:"Visibility",initial:["Active","Draft","Archived"],disabled:!1},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [status, set] = useState(p.initial);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Form>
            <UI.Select
              label={p.label}
              options={["Active", "Draft", "Archived"]}
              value={status}
              disabled={p.disabled}
              onChange={(e) => set(e.target.value)}
            />
          </UI.Form>
          <UI.Badge value={status} />
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"FileUpload",group:"Forms",info:"Choose local files to check size limits. No files leave your device.",controls:{label:"Choose files",maxMB:[2,1,5,10],multiple:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [notice, set] = useState("");

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Form>
            <UI.FileUpload
              label={p.label}
              multiple={p.multiple}
              maxBytes={p.maxMB * 1024 * 1024}
              onFiles={(files) => set(files.map((f) => f.name).join(", "))}
              onError={set}
            />
          </UI.Form>
          <output>{notice || "Up to " + p.maxMB + " MB per file"}</output>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Repeater",group:"Forms",info:"Add, edit and remove rows in a controlled list.",controls:{addLabel:"Add size",max:[4,2,6]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [sizes, set] = useState(["Small", "Medium"]);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Repeater
            items={sizes}
            min={1}
            max={p.max}
            addLabel={p.addLabel}
            onChange={set}
            renderItem={(size, edit, i) => (
              <UI.TextInput
                aria-label={"Size " + (i + 1)}
                value={size}
                onChange={(e) => edit(e.target.value)}
              />
            )}
          />
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"RichTextEditor",group:"Forms",info:"Select text, then apply bold, italic or inline code. The preview renders a limited Markdown subset.",controls:{label:"Description",initial:"Our **best** travel mug."},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [value, set] = useState(p.initial);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Form>
            <UI.RichTextEditor
              name="description"
              label={p.label}
              value={value}
              onChange={set}
            />
          </UI.Form>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"FormBuilder",group:"Forms",info:"Drag a field or use its arrow controls to reorder it. The form below updates immediately.",controls:{preview:!0,includeDate:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [fields, set] = useState([
    { id: "name", type: "text", label: "Product", required: true },
    { id: "size", type: "select", label: "Size", options: ["S", "M", "L"] },
  ]);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 980,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.FormBuilder
            fields={fields}
            onChange={set}
            types={[
              "text",
              "select",
              "number",
              ...(p.includeDate ? ["date"] : []),
            ]}
          />
          {p.preview && (
            <UI.Form style={{ marginTop: 18 }}>
              <UI.SchemaFields fields={fields} />
            </UI.Form>
          )}
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"SchemaFields",group:"Forms",info:"Generate inputs from field definitions and inspect the submitted JSON.",controls:{includeSize:!0,button:"Read values"},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const fields = [
    { id: "name", type: "text", label: "Product", required: true },
    { id: "size", type: "select", label: "Size", options: ["S", "M", "L"] },
  ];
  const [result, set] = useState("");

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Form
            onValues={(data) => set(JSON.stringify(Object.fromEntries(data)))}
          >
            <UI.SchemaFields
              fields={p.includeSize ? fields : fields.slice(0, 1)}
            />
            <UI.Button style={{ marginTop: 14 }}>{p.button}</UI.Button>
          </UI.Form>
          <output>{result}</output>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"AdminPanel",group:"Layout and navigation",info:"Set up a complete workspace with navigation, branding and metrics. Open the menu on small screens.",controls:{brand:"Studio",navigation:!0,compact:!1},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [section, set] = useState("Overview");

  return (
    <UI.AdminPanel
      theme={p.theme}
      tokens={tokens}
      density={p.compact ? "Compact" : ""}
      brand={p.brand}
      sidebar={
        p.navigation ? (
          <UI.Sidebar
            active={section}
            onSelect={set}
            items={["Overview", "Orders"].map((id) => ({ id, label: id }))}
          />
        ) : null
      }
      navbar={
        <UI.Navbar>
          <b>{p.brand}</b> / {section}
        </UI.Navbar>
      }
    >
      <UI.StatCard
        title={section === "Overview" ? "Revenue" : "Orders"}
        value={section === "Overview" ? "$8,420" : "240"}
        data={[1, 3, 2, 6, 4, 9]}
      />
    </UI.AdminPanel>
  );
}
`},{name:"Sidebar",group:"Layout and navigation",info:"Select a destination to change the active item and the content beside it.",controls:{brand:"Studio Supply",showBadge:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [active, set] = useState("Products");

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <div style={{ display: "flex", gap: 16 }}>
          <UI.Sidebar
            style={{
              position: "static",
              display: "flex",
              width: "55%",
              minHeight: 240,
            }}
            active={active}
            onSelect={set}
            items={[
              { id: "Home", label: p.brand },
              {
                id: "Products",
                label: "Products",
                badge: p.showBadge ? 12 : null,
              },
              { id: "Orders", label: "Orders" },
            ]}
          />
          <h2>{active}</h2>
        </div>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Navbar",group:"Layout and navigation",info:"Add navigation actions to a sticky header.",controls:{title:"Workspace",action:"Refresh"},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [count, set] = useState(0);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Navbar>
          <b>{p.title}</b>
          <UI.Button
            style={{ marginLeft: "auto" }}
            onClick={() => set(count + 1)}
          >
            {p.action} \xB7 {count}
          </UI.Button>
        </UI.Navbar>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Breadcrumbs",group:"Layout and navigation",info:"Follow the first breadcrumb to switch to the parent section.",controls:{parent:"Catalog",current:"Product details",separator:["\u203A","/","\u2192"]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [detail, set] = useState(true);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Breadcrumbs
            items={
              detail
                ? [
                    <button onClick={() => set(false)}>{p.parent}</button>,
                    p.current,
                  ]
                : [p.parent]
            }
            separator={p.separator}
          />
          {!detail && (
            <UI.Button onClick={() => set(true)}>Open details</UI.Button>
          )}
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Tabs",group:"Layout and navigation",info:"Switch sections by clicking a tab or using the left and right arrow keys.",controls:{firstTab:"Details",secondTab:"Inventory",thirdTab:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 980,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Tabs
            items={[
              {
                id: "a",
                label: p.firstTab,
                content: <p>Glazed stoneware mug</p>,
              },
              {
                id: "b",
                label: p.secondTab,
                content: <p>42 units available</p>,
              },
              ...(p.thirdTab
                ? [
                    {
                      id: "c",
                      label: "Shipping",
                      content: <p>Dispatch in 2 days</p>,
                    },
                  ]
                : []),
            ]}
          />
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Button",group:"Layout and navigation",info:"Trigger an action and inspect its disabled and primary states.",controls:{label:"Add to cart",primary:!0,disabled:!1},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [count, set] = useState(0);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <div className="pk-row">
            <UI.Button
              className={p.primary ? "primary" : ""}
              disabled={p.disabled}
              onClick={() => set(count + 1)}
            >
              {p.label}
            </UI.Button>
            <output>{count} items</output>
          </div>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Icon",group:"Layout and navigation",info:"Register your own icon component in the panel icon map. Change the symbol or its size.",controls:{symbol:["Star","Heart","Diamond"],size:[40,24,56]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const Shape = () => (
    <span aria-hidden="true" style={{ fontSize: p.size, color: p.accent }}>
      {{ Star: "\u2605", Heart: "\u2665", Diamond: "\u25C6" }[p.symbol]}
    </span>
  );

  return (
    <UI.AdminPanel
      icons={{ favorite: Shape }}
      theme={p.theme}
      tokens={tokens}
      style={{ padding: 24, minHeight: 0 }}
    >
      <UI.Widget>
        <UI.Icon name="favorite" /> Favorites
      </UI.Widget>
    </UI.AdminPanel>
  );
}
`},{name:"Alert",group:"Feedback",info:"Present a validation message and dismiss it after correction.",controls:{message:"Please enter a product name.",dismissible:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [open, set] = useState(true);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          {open ? (
            <UI.Alert>
              {p.message}
              {p.dismissible && (
                <UI.Button onClick={() => set(false)}>Dismiss</UI.Button>
              )}
            </UI.Alert>
          ) : (
            <UI.Button onClick={() => set(true)}>Show alert</UI.Button>
          )}
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Notification",group:"Feedback",info:"Show a toast and close it manually or with a timer.",controls:{message:"Product saved",duration:[3e3,1500,0]},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [open, set] = useState(false);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <>
          <UI.Button className="primary" onClick={() => set(true)}>
            Show notification
          </UI.Button>
          {open && (
            <UI.Notification duration={p.duration} onClose={() => set(false)}>
              {p.message}
            </UI.Notification>
          )}
        </>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Modal",group:"Feedback",info:"Open the modal and close it with the button or Escape.",controls:{title:"Order summary",action:"Done"},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [open, set] = useState(false);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <>
          <UI.Button className="primary" onClick={() => set(true)}>
            Open modal
          </UI.Button>
          <UI.Modal open={open} onClose={() => set(false)} aria-label={p.title}>
            <div style={{ padding: 24 }}>
              <h2>{p.title}</h2>
              <p>2 items \xB7 $48.00</p>
              <UI.Button onClick={() => set(false)}>{p.action}</UI.Button>
            </div>
          </UI.Modal>
        </>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Drawer",group:"Feedback",info:"Open the drawer and close it with the button or Escape.",controls:{title:"Order summary",action:"Done"},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [open, set] = useState(false);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <>
          <UI.Button className="primary" onClick={() => set(true)}>
            Open drawer
          </UI.Button>
          <UI.Drawer
            open={open}
            onClose={() => set(false)}
            aria-label={p.title}
          >
            <div style={{ padding: 24 }}>
              <h2>{p.title}</h2>
              <p>2 items \xB7 $48.00</p>
              <UI.Button onClick={() => set(false)}>{p.action}</UI.Button>
            </div>
          </UI.Drawer>
        </>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Confirmation",group:"Feedback",info:"Request confirmation before archiving a sample record. The change only affects this preview.",controls:{title:"Archive product?",confirmLabel:"Archive",cancelLabel:"Keep"},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [open, set] = useState(false);
  const [archived, archive] = useState(false);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <>
          <UI.Button onClick={() => (archived ? archive(false) : set(true))}>
            {archived ? "Restore product" : "Archive product"}
          </UI.Button>
          <UI.Confirmation
            open={open}
            title={p.title}
            confirmLabel={p.confirmLabel}
            cancelLabel={p.cancelLabel}
            onClose={() => set(false)}
            onConfirm={() => {
              archive(true);
              set(false);
            }}
          >
            You can restore this item later.
          </UI.Confirmation>
        </>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Calendar",group:"Tools",info:"Select a date or move between months. The sample starts in a leap year.",controls:{locale:["en-US","fr-FR","de-DE","ja-JP"],showEvents:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [day, set] = useState("2028-02-18");

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <UI.Calendar
            locale={p.locale}
            value={day}
            onChange={set}
            events={p.showEvents ? [{ date: "2028-02-29", title: "Sale" }] : []}
          />
          <output>Selected: {day}</output>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Kanban",group:"Tools",info:"Drag a card between columns or choose its destination from the menu.",controls:{firstColumn:"To do",lastColumn:"Done",inProgress:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [items, set] = useState([
    { id: 1, title: "Pack order #301", column: "a" },
    { id: 2, title: "Print label", column: "c" },
  ]);

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 980,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Kanban
          items={items}
          onChange={set}
          columns={[
            { id: "a", label: p.firstColumn },
            ...(p.inProgress ? [{ id: "b", label: "In progress" }] : []),
            { id: "c", label: p.lastColumn },
          ]}
        />
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"MediaManager",group:"Tools",info:"Preview, select and remove images in memory. Your files are never uploaded.",controls:{allowUpload:!0,allowRemove:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [items, set] = useState([
    {
      id: "initial",
      name: "Sample artwork",
      src:
        "data:image/svg+xml," +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>',
        ),
    },
  ]);
  const [selected, pick] = useState("");
  function upload(files) {
    for (const file of files.filter(
      (f) => /^image\\/(png|jpeg|webp)$/.test(f.type) && f.size < 5000000,
    )) {
      const reader = new FileReader();
      reader.onload = () =>
        set((old) => [
          ...old,
          { id: crypto.randomUUID(), name: file.name, src: reader.result },
        ]);
      reader.readAsDataURL(file);
    }
  }

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <style>
            {
              ".sample input[type=file]{display:block;width:100%;max-width:100%;margin:10px 0}.sample .pk-gallery article{grid-template-columns:minmax(0,1fr)}"
            }
          </style>
          <p>PNG, JPEG or WebP under 5 MB</p>
          <UI.MediaManager
            items={items}
            onUpload={p.allowUpload ? upload : undefined}
            onRemove={
              p.allowRemove
                ? (item) => {
                    set(items.filter((x) => x !== item));
                    pick("");
                  }
                : undefined
            }
            onSelect={(item) => pick(item.name)}
          />
          <output>{selected}</output>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"usePanel",group:"Hooks",info:"Read the current brand and theme from a child inside the panel provider.",controls:{brand:"North Studio",showTheme:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  function Details() {
    const panel = UI.usePanel();
    return (
      <UI.Widget>
        <h2>{panel.brand}</h2>
        {p.showTheme && <p>Theme: {panel.theme}</p>}
      </UI.Widget>
    );
  }

  return (
    <UI.AdminPanel
      brand={p.brand}
      theme={p.theme}
      tokens={tokens}
      style={{ minHeight: 0, padding: 20 }}
    >
      <Details />
    </UI.AdminPanel>
  );
}
`},{name:"useResource",group:"Hooks",info:"Fetch an inline JSON fixture. Try refreshing, pausing or simulating an error. Replace the data URL with your API in an app.",controls:{delay:[500,0,1500],simulateError:!1},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [paused, pause] = useState(false);
  const url =
    "data:application/json," +
    encodeURIComponent(
      p.simulateError
        ? "bad json"
        : JSON.stringify({ name: "Trail mug", price: 24 }),
    );
  const { data, loading, error, refresh } = UI.useResource(
    paused ? null : url,
    { delay: p.delay },
  );

  return (
    <UI.AdminPanel
      className="sample"
      theme={p.theme}
      tokens={tokens}
      style={{
        display: "grid",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 32px)",
      }}
    >
      <div
        style={{
          minWidth: 0,
          width: "100%",
          maxWidth: 560,
          margin: "auto",
          overflowWrap: "anywhere",
        }}
      >
        <UI.Widget>
          <p aria-live="polite">
            {paused
              ? "Paused"
              : loading
                ? "Loading\u2026"
                : error
                  ? "Could not load product"
                  : data?.name + " \xB7 $" + data?.price}
          </p>
          <div className="pk-row">
            <UI.Button onClick={refresh}>Refresh</UI.Button>
            <UI.Button onClick={() => pause(!paused)}>
              {paused ? "Resume" : "Pause"}
            </UI.Button>
          </div>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`}],z=t=>document.getElementById(t),J1={"Data display":"Table2",Dashboards:"LayoutDashboard","Layout and navigation":"Layers",Feedback:"Zap",Forms:"FileText",Tools:"Blocks",Hooks:"Braces"},sc=bi.map(t=>t.name),Tn,ae,mc,F1=0,dc,rc,pl=!1;try{pl=localStorage.getItem("pkDocsTheme")==="dark"}catch{}function Eh(){document.documentElement.classList.toggle("dark",pl),z("theme").innerHTML=pl?icons.Sun:icons.Moon}Eh();z("theme").onclick=()=>{pl=!pl,Eh();try{localStorage.setItem("pkDocsTheme",pl?"dark":"light")}catch{}};for(let t of document.querySelectorAll("[data-icon]"))t.innerHTML=icons[t.dataset.icon];function _h(){let t=z("find").value.trim().toLowerCase().replace(/\s/g,""),n="",e="";for(let l of bi)[l.name,l.group,l.info].join(" ").toLowerCase().replace(/\s/g,"").includes(t)&&(l.group!==n&&(n=l.group,e+="<strong>"+n+"</strong>"),e+='<a href="#'+l.name+'" '+(l===Tn?'aria-current="page"':"")+">"+icons[J1[n]]+l.name+"</a>");z("entries").innerHTML=e||"<p>No results</p>"}/Mac|iPhone|iPad/.test(navigator.platform)&&(document.querySelector("kbd").textContent="\u2318 K");z("find").oninput=_h;z("jump").onclick=()=>{z("code").scrollIntoView(),z("codeBox").focus({preventScroll:!0})};z("menu").onclick=()=>z("nav").classList.toggle("open");document.addEventListener("click",t=>{(!t.target.closest("#nav,#menu")||t.target.closest("#entries a"))&&z("nav").classList.remove("open")});document.addEventListener("keydown",t=>{t.key==="Escape"&&z("nav").classList.remove("open"),(t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="k"&&(t.preventDefault(),z("nav").classList.add("open"),z("find").focus(),z("find").select()),t.key==="Enter"&&t.target===z("find")&&z("entries").querySelector("a")?.click()});var Si=z("canvas");function P1(t){let n=t.split(/("(?:[^"\\]|\\.)*"|\b(?:import|from|const|export|default|function|return|false|true|new)\b|\b[A-Z]\w*\b)/g),e=document.createDocumentFragment();n.forEach((l,a)=>{if(a%2){let i=document.createElement("span");i.className=l.startsWith('"')?"str":/^[A-Z]/.test(l)?"type":"key",i.textContent=l,e.append(i)}else e.append(document.createTextNode(l))}),z("jsx").replaceChildren(e)}function Cs(){let t=JSON.stringify(ae,null,2).replaceAll(`
`,`
  `);dc=Tn.source.replace("__OPTIONS__",()=>t),P1(dc),rc&&URL.revokeObjectURL(rc),rc=URL.createObjectURL(new Blob([dc],{type:"text/plain"})),z("save").href=rc,z("copyLabel").textContent="Copy code",Si.style.background=ae.theme==="dark"?"#10121a":"#f7f8fc",mc&&mc.render(s.default.createElement(K1[Tn.name],{p:{...ae},key:++F1}))}function $1(t,n){let e=document.createElement("label"),l=t==="maxMB"?"Max MB":t.replace(/[A-Z]/g,u=>" "+u.toLowerCase()).replace(/^./,u=>u.toUpperCase());e.textContent=l;let a=Array.isArray(n),i=document.createElement(a?"select":"input");if(i.name=t,a){for(let u of n)i.add(new Option(String(u),u));i.value=ae[t]}else typeof n=="boolean"?(i.type="checkbox",i.checked=ae[t]):(i.type=t==="accent"?"color":"text",i.value=ae[t],i.maxLength=80);return i.oninput=()=>{ae[t]=i.type==="checkbox"?i.checked:a?n[i.selectedIndex]:i.value,Cs()},e.append(i),e}function Oh(){let t={...Tn.controls,theme:["light","dark"],accent:"#635bff",radius:[15,0,8,24]};ae=Object.fromEntries(Object.entries(t).map(([n,e])=>[n,Array.isArray(e)?e[0]:e])),pl&&(ae.theme="dark"),z("fields").replaceChildren(...Object.entries(t).map(([n,e])=>$1(n,e))),Cs()}function zh(){Tn=bi.find(e=>e.name===location.hash.slice(1))||bi[0],z("find").value="",_h(),z("nav").classList.remove("open");let t=z("entries").querySelector("[aria-current]");t&&t.scrollIntoView({block:"nearest"}),z("name").textContent=Tn.name,z("category").textContent=Tn.group,z("intro").textContent=Tn.info,Si.title=Tn.name+" live preview",document.title=Tn.name+" \xB7 PanelKit UI";let n=sc.indexOf(Tn.name);for(let[e,l]of[["prev",-1],["next",1]]){let a=sc[(n+l+sc.length)%sc.length];z(e).href="#"+a,z(e).textContent=(l<0?"\u2190 ":"")+a+(l>0?" \u2192":"")}z("position").textContent=n+1+" / "+bi.length,z("stage").classList.remove("phone"),z("device").setAttribute("aria-pressed","false"),z("deviceText").textContent="Mobile",z("codeBox").scrollTo(0,0),Oh(),window.scrollTo(0,0)}function t2(){let t=Si.contentDocument;!t||!t.getElementById("mount")||mc||(mc=(0,Nh.createRoot)(t.getElementById("mount")),Cs())}z("reset").onclick=Oh;z("device").onclick=()=>{let t=z("stage").classList.toggle("phone");z("device").setAttribute("aria-pressed",String(t)),z("deviceText").textContent=t?"Full width":"Mobile"};z("expand").onclick=()=>{let t=z("workbench").classList.toggle("wide");z("expand").setAttribute("aria-pressed",String(t)),z("expand").title=t?"Restore controls":"Expand preview"};function Ch(t,n,e,l){z(t).onclick=async()=>{try{await navigator.clipboard.writeText(n()),z(l).textContent="Copied"}catch{let a=document.createRange();a.selectNodeContents(z(e));let i=window.getSelection();i.removeAllRanges(),i.addRange(a),z(l).textContent="Ctrl/Cmd+C"}setTimeout(()=>z(l).textContent=t==="copy"?"Copy code":"Copy",1600)}}Ch("copy",()=>dc,"jsx","copyLabel");Ch("copyInstall",()=>z("install").textContent,"install","installLabel");window.addEventListener("hashchange",zh);zh();Si.onload=t2;Si.srcdoc='<!doctype html><html lang="en"><head><link rel="stylesheet" href="preview.css?v=1.8"><style>body{margin:0} ::-webkit-scrollbar{width:7px;height:7px}::-webkit-scrollbar-thumb{background:#959aad66;border-radius:8px}</style></head><body><div id="mount"></div></body></html>';})();
