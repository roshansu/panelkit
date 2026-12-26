(()=>{var Zv=Object.create;var vr=Object.defineProperty;var Wv=Object.getOwnPropertyDescriptor;var Kv=Object.getOwnPropertyNames;var Jv=Object.getPrototypeOf,Fv=Object.prototype.hasOwnProperty;var je=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}},Pv=(t,e)=>{for(var n in e)vr(t,n,{get:e[n],enumerable:!0})},$v=(t,e,n,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of Kv(e))!Fv.call(t,l)&&l!==n&&vr(t,l,{get:()=>e[l],enumerable:!(a=Wv(e,l))||a.enumerable});return t};var Se=(t,e,n)=>(n=t!=null?Zv(Jv(t)):{},$v(e||!t||!t.__esModule?vr(n,"default",{value:t,enumerable:!0}):n,t));var td=je(R=>{"use strict";var br=Symbol.for("react.transitional.element"),tg=Symbol.for("react.portal"),eg=Symbol.for("react.fragment"),ng=Symbol.for("react.strict_mode"),ag=Symbol.for("react.profiler"),lg=Symbol.for("react.consumer"),ig=Symbol.for("react.context"),ug=Symbol.for("react.forward_ref"),cg=Symbol.for("react.suspense"),rg=Symbol.for("react.memo"),Qf=Symbol.for("react.lazy"),og=Symbol.for("react.activity"),sg=Symbol.for("react.view_transition"),Lf=Symbol.iterator;function fg(t){return t===null||typeof t!="object"?null:(t=Lf&&t[Lf]||t["@@iterator"],typeof t=="function"?t:null)}var Zf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wf=Object.assign,Kf={};function Ga(t,e,n){this.props=t,this.context=e,this.refs=Kf,this.updater=n||Zf}Ga.prototype.isReactComponent={};Ga.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ga.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Jf(){}Jf.prototype=Ga.prototype;function Sr(t,e,n){this.props=t,this.context=e,this.refs=Kf,this.updater=n||Zf}var Ur=Sr.prototype=new Jf;Ur.constructor=Sr;Wf(Ur,Ga.prototype);Ur.isPureReactComponent=!0;var Gf=Array.isArray;function yr(){}var ct={H:null,A:null,T:null,S:null},Ff=Object.prototype.hasOwnProperty;function Tr(t,e,n){var a=n.ref;return{$$typeof:br,type:t,key:e,ref:a!==void 0?a:null,props:n}}function dg(t,e){return Tr(t.type,e,t.props)}function xr(t){return typeof t=="object"&&t!==null&&t.$$typeof===br}function mg(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Vf=/\/+/g;function gr(t,e){return typeof t=="object"&&t!==null&&t.key!=null?mg(""+t.key):e.toString(36)}function hg(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(yr,yr):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function La(t,e,n,a,l){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var u=!1;if(t===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(t.$$typeof){case br:case tg:u=!0;break;case Qf:return u=t._init,La(u(t._payload),e,n,a,l)}}if(u)return l=l(t),u=a===""?"."+gr(t,0):a,Gf(l)?(n="",u!=null&&(n=u.replace(Vf,"$&/")+"/"),La(l,e,n,"",function(o){return o})):l!=null&&(xr(l)&&(l=dg(l,n+(l.key==null||t&&t.key===l.key?"":(""+l.key).replace(Vf,"$&/")+"/")+u)),e.push(l)),1;u=0;var c=a===""?".":a+":";if(Gf(t))for(var r=0;r<t.length;r++)a=t[r],i=c+gr(a,r),u+=La(a,e,n,i,l);else if(r=fg(t),typeof r=="function")for(t=r.call(t),r=0;!(a=t.next()).done;)a=a.value,i=c+gr(a,r++),u+=La(a,e,n,i,l);else if(i==="object"){if(typeof t.then=="function")return La(hg(t),e,n,a,l);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return u}function bu(t,e,n){if(t==null)return t;var a=[],l=0;return La(t,a,"","",function(i){return e.call(n,i,l++)}),a}function pg(t){if(t._status===-1){var e=t._result,n=e();n.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),t._status===-1&&(t._status=0,t._result=n)}if(t._status===1)return t._result.default;throw t._result}var Xf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function Pf(t){var e=ct.T,n={};n.types=e!==null?e.types:null,ct.T=n;try{var a=t(),l=ct.S;l!==null&&l(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(yr,Xf)}catch(i){Xf(i)}finally{e!==null&&n.types!==null&&(e.types=n.types),ct.T=e}}function $f(t){var e=ct.T;if(e!==null){var n=e.types;n===null?e.types=[t]:n.indexOf(t)===-1&&n.push(t)}else Pf($f.bind(null,t))}var vg={map:bu,forEach:function(t,e,n){bu(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return bu(t,function(){e++}),e},toArray:function(t){return bu(t,function(e){return e})||[]},only:function(t){if(!xr(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};R.Activity=og;R.Children=vg;R.Component=Ga;R.Fragment=eg;R.Profiler=ag;R.PureComponent=Sr;R.StrictMode=ng;R.Suspense=cg;R.ViewTransition=sg;R.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ct;R.__COMPILER_RUNTIME={__proto__:null,c:function(t){return ct.H.useMemoCache(t)}};R.addTransitionType=$f;R.cache=function(t){return function(){return t.apply(null,arguments)}};R.cacheSignal=function(){return null};R.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var a=Wf({},t.props),l=t.key;if(e!=null)for(i in e.key!==void 0&&(l=""+e.key),e)!Ff.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(a[i]=e[i]);var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];a.children=u}return Tr(t.type,l,a)};R.createContext=function(t){return t={$$typeof:ig,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:lg,_context:t},t};R.createElement=function(t,e,n){var a,l={},i=null;if(e!=null)for(a in e.key!==void 0&&(i=""+e.key),e)Ff.call(e,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=e[a]);var u=arguments.length-2;if(u===1)l.children=n;else if(1<u){for(var c=Array(u),r=0;r<u;r++)c[r]=arguments[r+2];l.children=c}if(t&&t.defaultProps)for(a in u=t.defaultProps,u)l[a]===void 0&&(l[a]=u[a]);return Tr(t,i,l)};R.createRef=function(){return{current:null}};R.forwardRef=function(t){return{$$typeof:ug,render:t}};R.isValidElement=xr;R.lazy=function(t){return{$$typeof:Qf,_payload:{_status:-1,_result:t},_init:pg}};R.memo=function(t,e){return{$$typeof:rg,type:t,compare:e===void 0?null:e}};R.startTransition=Pf;R.unstable_useCacheRefresh=function(){return ct.H.useCacheRefresh()};R.use=function(t){return ct.H.use(t)};R.useActionState=function(t,e,n){return ct.H.useActionState(t,e,n)};R.useCallback=function(t,e){return ct.H.useCallback(t,e)};R.useContext=function(t){return ct.H.useContext(t)};R.useDebugValue=function(){};R.useDeferredValue=function(t,e){return ct.H.useDeferredValue(t,e)};R.useEffect=function(t,e){return ct.H.useEffect(t,e)};R.useEffectEvent=function(t){return ct.H.useEffectEvent(t)};R.useId=function(){return ct.H.useId()};R.useImperativeHandle=function(t,e,n){return ct.H.useImperativeHandle(t,e,n)};R.useInsertionEffect=function(t,e){return ct.H.useInsertionEffect(t,e)};R.useLayoutEffect=function(t,e){return ct.H.useLayoutEffect(t,e)};R.useMemo=function(t,e){return ct.H.useMemo(t,e)};R.useOptimistic=function(t,e){return ct.H.useOptimistic(t,e)};R.useReducer=function(t,e,n){return ct.H.useReducer(t,e,n)};R.useRef=function(t){return ct.H.useRef(t)};R.useState=function(t){return ct.H.useState(t)};R.useSyncExternalStore=function(t,e,n){return ct.H.useSyncExternalStore(t,e,n)};R.useTransition=function(){return ct.H.useTransition()};R.version="19.3.1"});var Nn=je((Rb,ed)=>{"use strict";ed.exports=td()});var ad=je(Su=>{"use strict";var gg=Symbol.for("react.transitional.element"),yg=Symbol.for("react.fragment");function nd(t,e,n){var a=null;if(n!==void 0&&(a=""+n),e.key!==void 0&&(a=""+e.key),"key"in e){n={};for(var l in e)l!=="key"&&(n[l]=e[l])}else n=e;return e=n.ref,{$$typeof:gg,type:t,key:a,ref:e!==void 0?e:null,props:n}}Su.Fragment=yg;Su.jsx=nd;Su.jsxs=nd});var ra=je((kb,ld)=>{"use strict";ld.exports=ad()});var gd=je(dt=>{"use strict";function Dr(t,e){var n=t.length;t.push(e);t:for(;0<n;){var a=n-1>>>1,l=t[a];if(0<Uu(l,e))t[a]=e,t[n]=l,n=a;else break t}}function Ge(t){return t.length===0?null:t[0]}function xu(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var a=0,l=t.length,i=l>>>1;a<i;){var u=2*(a+1)-1,c=t[u],r=u+1,o=t[r];if(0>Uu(c,n))r<l&&0>Uu(o,c)?(t[a]=o,t[r]=n,a=r):(t[a]=c,t[u]=n,a=u);else if(r<l&&0>Uu(o,n))t[a]=o,t[r]=n,a=r;else break t}}return e}function Uu(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}dt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(rd=performance,dt.unstable_now=function(){return rd.now()}):(Er=Date,od=Er.now(),dt.unstable_now=function(){return Er.now()-od});var rd,Er,od,rn=[],Cn=[],Sg=1,Ue=null,Lt=3,_r=!1,di=!1,mi=!1,Mr=!1,dd=typeof setTimeout=="function"?setTimeout:null,md=typeof clearTimeout=="function"?clearTimeout:null,sd=typeof setImmediate<"u"?setImmediate:null;function Tu(t){for(var e=Ge(Cn);e!==null;){if(e.callback===null)xu(Cn);else if(e.startTime<=t)xu(Cn),e.sortIndex=e.expirationTime,Dr(rn,e);else break;e=Ge(Cn)}}function Ir(t){if(mi=!1,Tu(t),!di)if(Ge(rn)!==null)di=!0,Ka||(Ka=!0,Wa());else{var e=Ge(Cn);e!==null&&Rr(Ir,e.startTime-t)}}var Ka=!1,hi=-1,hd=5,pd=-1;function vd(){return Mr?!0:!(dt.unstable_now()-pd<hd)}function Or(){if(Mr=!1,Ka){var t=dt.unstable_now();pd=t;var e=!0;try{t:{di=!1,mi&&(mi=!1,md(hi),hi=-1),_r=!0;var n=Lt;try{e:{for(Tu(t),Ue=Ge(rn);Ue!==null&&!(Ue.expirationTime>t&&vd());){var a=Ue.callback;if(typeof a=="function"){Ue.callback=null,Lt=Ue.priorityLevel;var l=a(Ue.expirationTime<=t);if(t=dt.unstable_now(),typeof l=="function"){Ue.callback=l,Tu(t),e=!0;break e}Ue===Ge(rn)&&xu(rn),Tu(t)}else xu(rn);Ue=Ge(rn)}if(Ue!==null)e=!0;else{var i=Ge(Cn);i!==null&&Rr(Ir,i.startTime-t),e=!1}}break t}finally{Ue=null,Lt=n,_r=!1}e=void 0}}finally{e?Wa():Ka=!1}}}var Wa;typeof sd=="function"?Wa=function(){sd(Or)}:typeof MessageChannel<"u"?(Cr=new MessageChannel,fd=Cr.port2,Cr.port1.onmessage=Or,Wa=function(){fd.postMessage(null)}):Wa=function(){dd(Or,0)};var Cr,fd;function Rr(t,e){hi=dd(function(){t(dt.unstable_now())},e)}dt.unstable_IdlePriority=5;dt.unstable_ImmediatePriority=1;dt.unstable_LowPriority=4;dt.unstable_NormalPriority=3;dt.unstable_Profiling=null;dt.unstable_UserBlockingPriority=2;dt.unstable_cancelCallback=function(t){t.callback=null};dt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):hd=0<t?Math.floor(1e3/t):5};dt.unstable_getCurrentPriorityLevel=function(){return Lt};dt.unstable_next=function(t){switch(Lt){case 1:case 2:case 3:var e=3;break;default:e=Lt}var n=Lt;Lt=e;try{return t()}finally{Lt=n}};dt.unstable_requestPaint=function(){Mr=!0};dt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Lt;Lt=t;try{return e()}finally{Lt=n}};dt.unstable_scheduleCallback=function(t,e,n){var a=dt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,t={id:Sg++,callback:e,priorityLevel:t,startTime:n,expirationTime:l,sortIndex:-1},n>a?(t.sortIndex=n,Dr(Cn,t),Ge(rn)===null&&t===Ge(Cn)&&(mi?(md(hi),hi=-1):mi=!0,Rr(Ir,n-a))):(t.sortIndex=l,Dr(rn,t),di||_r||(di=!0,Ka||(Ka=!0,Wa()))),t};dt.unstable_shouldYield=vd;dt.unstable_wrapCallback=function(t){var e=Lt;return function(){var n=Lt;Lt=e;try{return t.apply(this,arguments)}finally{Lt=n}}}});var bd=je((qb,yd)=>{"use strict";yd.exports=gd()});var Td=je(Gt=>{"use strict";var Ug=Nn();function Ud(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Dn(){}var Qt={d:{f:Dn,r:function(){throw Error(Ud(522))},D:Dn,C:Dn,L:Dn,m:Dn,X:Dn,S:Dn,M:Dn},p:0,findDOMNode:null},Tg=Symbol.for("react.portal"),xg=Symbol.for("react.recoverable"),Sd=Symbol.for("react.optimistic_key");function Ag(t,e,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Tg,key:a==null?null:a===Sd?Sd:""+a,children:t,containerInfo:e,implementation:n}}var pi=Ug.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Au(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Qt;Gt.browser=function(t){return{$$typeof:xg,_reason:t}};Gt.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Ud(299));return Ag(t,e,null,n)};Gt.flushSync=function(t){var e=pi.T,n=Qt.p;try{if(pi.T=null,Qt.p=2,t)return t()}finally{pi.T=e,Qt.p=n,Qt.d.f()}};Gt.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Qt.d.C(t,e))};Gt.prefetchDNS=function(t){typeof t=="string"&&Qt.d.D(t)};Gt.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,a=Au(n,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?Qt.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:i}):n==="script"&&Qt.d.X(t,{crossOrigin:a,integrity:l,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Gt.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=Au(e.as,e.crossOrigin);Qt.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Qt.d.M(t)};Gt.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,a=Au(n,e.crossOrigin);Qt.d.L(t,n,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Gt.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=Au(e.as,e.crossOrigin);Qt.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Qt.d.m(t)};Gt.requestFormReset=function(t){Qt.d.r(t)};Gt.unstable_batchedUpdates=function(t,e){return t(e)};Gt.useFormState=function(t,e,n){return pi.H.useFormState(t,e,n)};Gt.useFormStatus=function(){return pi.H.useHostTransitionStatus()};Gt.version="19.3.1"});var zd=je((Yb,Ad)=>{"use strict";function xd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xd)}catch(t){console.error(t)}}xd(),Ad.exports=Td()});var fv=je(ir=>{"use strict";var wt=bd(),s0=Nn(),zg=zd();function S(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function nu(t){for(var e=t,n=e;n&&!n.alternate;)e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function m0(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Nd(t){if(nu(t)!==t)throw Error(S(188))}function Ng(t){var e=t.alternate;if(!e){if(e=nu(t),e===null)throw Error(S(188));return e!==t?null:t}for(var n=t,a=e;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Nd(l),t;if(i===a)return Nd(l),e;i=i.sibling}throw Error(S(188))}if(n.return!==a.return)n=l,a=i;else{for(var u=!1,c=l.child;c;){if(c===n){u=!0,n=l,a=i;break}if(c===a){u=!0,a=l,n=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===n){u=!0,n=i,a=l;break}if(c===a){u=!0,a=i,n=l;break}c=c.sibling}if(!u)throw Error(S(189))}}if(n.alternate!==a)throw Error(S(190))}if(n.tag!==3)throw Error(S(188));return n.stateNode.current===n?t:e}function h0(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=h0(t),e!==null)return e;t=t.sibling}return null}function ne(t,e,n,a,l,i){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&n(t,a,l,i)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&ne(t.child,e,n,a,l,i))return!0;t=t.sibling}return!1}function Ma(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function wd(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function p0(t){var e=[null,null],n=Ma(t);return n===null||v0(e,t,n.child,{foundSelf:!1}),e}function v0(t,e,n,a){for(;n!==null;){if(n===e)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return t[1]=n,!0;t[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v0(t,e,n.child,a))return!0;n=n.sibling}return!1}function Nt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(S(559))}}var nl=null,ho=null;function wg(t,e,n){return t===n?!0:t===e?(nl=t,!0):!1}function Eg(t,e,n){return t===n?(ho=t,!1):t===e?(ho!==null&&(nl=t),!0):!1}function Ed(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function po(t,e,n){for(var a=0,l=t;l;l=n(l))a++;l=0;for(var i=e;i;i=n(i))l++;for(;0<a-l;)t=n(t),a--;for(;0<l-a;)e=n(e),l--;for(;a--;){if(t===e||e!==null&&t===e.alternate)return t;t=n(t),e=n(e)}return null}var ut=Object.assign,Og=Symbol.for("react.element"),zu=Symbol.for("react.transitional.element"),Ti=Symbol.for("react.portal"),al=Symbol.for("react.fragment"),g0=Symbol.for("react.strict_mode"),vo=Symbol.for("react.profiler"),y0=Symbol.for("react.consumer"),Ke=Symbol.for("react.context"),zs=Symbol.for("react.forward_ref"),go=Symbol.for("react.suspense"),yo=Symbol.for("react.suspense_list"),Ns=Symbol.for("react.memo"),Rn=Symbol.for("react.lazy"),bo=Symbol.for("react.activity"),Cg=Symbol.for("react.legacy_hidden"),Dg=Symbol.for("react.memo_cache_sentinel"),So=Symbol.for("react.view_transition"),_g=Symbol.for("react.recoverable"),Od=Symbol.iterator;function vi(t){return t===null||typeof t!="object"?null:(t=Od&&t[Od]||t["@@iterator"],typeof t=="function"?t:null)}var Mg=Symbol.for("react.client.reference");function Uo(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mg?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case al:return"Fragment";case vo:return"Profiler";case g0:return"StrictMode";case go:return"Suspense";case yo:return"SuspenseList";case bo:return"Activity";case So:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Ti:return"Portal";case Ke:return t.displayName||"Context";case y0:return(t._context.displayName||"Context")+".Consumer";case zs:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ns:return e=t.displayName||null,e!==null?e:Uo(t.type)||"Memo";case Rn:e=t._payload,t=t._init;try{return Uo(t(e))}catch{}}return null}var xi=Array.isArray,I=s0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=zg.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Sa={pending:!1,data:null,method:null,action:null},To=[],ll=-1;function nn(t){return{current:t}}function Rt(t){0>ll||(t.current=To[ll],To[ll]=null,ll--)}function ft(t,e){ll++,To[ll]=t.current,t.current=e}var $e=nn(null),ji=nn(null),Vn=nn(null),fc=nn(null);function dc(t,e){switch(ft(Vn,e),ft(ji,t),ft($e,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Gm(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Gm(e),t=jp(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Rt($e),ft($e,t)}function Al(){Rt($e),Rt(ji),Rt(Vn)}function xo(t){var e=t.memoizedState;e!==null&&(Il._currentValue=e.memoizedState,ft(fc,t)),e=$e.current;var n=jp(e,t.type);e!==n&&(ft(ji,t),ft($e,n))}function mc(t){ji.current===t&&(Rt($e),Rt(ji)),fc.current===t&&(Rt(fc),Il._currentValue=Sa)}var Br,Cd;function Mn(t){if(Br===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Br=e&&e[1]||"",Cd=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Br+t+Cd}var kr=!1;function Hr(t,e){if(!t||kr)return"";kr=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(b){var f=b}Reflect.construct(t,[],p)}else{try{p.call()}catch(b){f=b}p=!1;try{var v=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new t}finally{p&&(v!==void 0?Object.defineProperty(t.prototype,"props",v):delete t.prototype.props)}}}else{try{throw Error()}catch(b){f=b}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(b){if(b&&f&&typeof b.stack=="string")return[b.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var r=u.split(`
`),o=c.split(`
`);for(l=a=0;a<r.length&&!r[a].includes("DetermineComponentFrameRoot");)a++;for(;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;if(a===r.length||l===o.length)for(a=r.length-1,l=o.length-1;1<=a&&0<=l&&r[a]!==o[l];)l--;for(;1<=a&&0<=l;a--,l--)if(r[a]!==o[l]){if(a!==1||l!==1)do if(a--,l--,0>l||r[a]!==o[l]){var s=`
`+r[a].replace(" at new "," at ");return t.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",t.displayName)),s}while(1<=a&&0<=l);break}}}finally{kr=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Mn(n):""}function Ig(t,e){switch(t.tag){case 26:case 27:case 5:return Mn(t.type);case 16:return Mn("Lazy");case 13:return t.child!==e&&e!==null?Mn("Suspense Fallback"):Mn("Suspense");case 19:return Mn("SuspenseList");case 0:case 15:return Hr(t.type,!1);case 11:return Hr(t.type.render,!1);case 1:return Hr(t.type,!0);case 31:return Mn("Activity");case 30:return Mn("ViewTransition");default:return""}}function Dd(t){try{var e="",n=null;do e+=Ig(t,n),n=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ao=Object.prototype.hasOwnProperty,ws=wt.unstable_scheduleCallback,qr=wt.unstable_cancelCallback,Rg=wt.unstable_shouldYield,Bg=wt.unstable_requestPaint,de=wt.unstable_now,kg=wt.unstable_getCurrentPriorityLevel,b0=wt.unstable_ImmediatePriority,S0=wt.unstable_UserBlockingPriority,hc=wt.unstable_NormalPriority,Hg=wt.unstable_LowPriority,U0=wt.unstable_IdlePriority,qg=wt.log,jg=wt.unstable_setDisableYieldValue,au=null,me=null;function Hn(t){if(typeof qg=="function"&&jg(t),me&&typeof me.setStrictMode=="function")try{me.setStrictMode(au,t)}catch{}}var he=Math.clz32?Math.clz32:Gg,Yg=Math.log,Lg=Math.LN2;function Gg(t){return t>>>=0,t===0?32:31-(Yg(t)/Lg|0)|0}var Nu=256,wu=262144,Eu=4194304;function pa(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function jc(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var l=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?l=pa(a):(u&=c,u!==0?l=pa(u):n||(n=c&~t,n!==0&&(l=pa(n))))):(c=a&~i,c!==0?l=pa(c):u!==0?l=pa(u):n||(n=a&~t,n!==0&&(l=pa(n)))),l===0?0:e!==0&&e!==l&&(e&i)===0&&(i=l&-l,n=e&-e,i>=n||i===32&&(n&4194048)!==0)?e:l}function lu(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function T0(t,e){(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var a=31-he(n),l=1<<a;e|=t[a],n&=~l}return e}function Vg(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function x0(){var t=Eu;return Eu<<=1,(Eu&62914560)===0&&(Eu=4194304),t}function jr(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function iu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Xg(t,e,n,a,l,i){var u=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var c=t.entanglements,r=t.expirationTimes,o=t.hiddenUpdates;for(n=u&~n;0<n;){var s=31-he(n),p=1<<s;c[s]=0,r[s]=-1;var f=o[s];if(f!==null)for(o[s]=null,s=0;s<f.length;s++){var v=f[s];v!==null&&(v.lane&=-536870913)}n&=~p}a!==0&&A0(t,a,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~e))}function A0(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-he(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&261930}function z0(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-he(n),l=1<<a;l&e|t[a]&e&&(t[a]|=e),n&=~l}}function N0(t,e){var n=e&-e;return n=(n&42)!==0?1:Es(n),(n&(t.suspendedLanes|e))!==0?0:n}function Es(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Os(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function w0(){var t=W.p;return t!==0?t:(t=window.event,t===void 0?32:rv(t.type))}function _d(t,e){var n=W.p;try{return W.p=t,e()}finally{W.p=n}}var Un=Math.random().toString(36).slice(2),Mt="__reactFiber$"+Un,ae="__reactProps$"+Un,kl="__reactContainer$"+Un,Md="__reactEvents$"+Un,Qg="__reactListeners$"+Un,Zg="__reactHandles$"+Un,Id="__reactResources$"+Un,uu="__reactMarker$"+Un,pc="__reactLoad$"+Un;function Yc(t){delete t[Mt],delete t[ae],delete t[Qg],delete t[Zg]}function ya(t){var e;if(e=t[Mt])return e;for(var n=t.parentNode;n;){if(e=n[kl]||n[Mt]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Fm(t);t!==null;){if(n=t[Mt])return n;t=Fm(t)}return e}t=n,n=t.parentNode}return null}function Hl(t){if(t=t[Mt]||t[kl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Ai(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(S(33))}function hl(t){var e=t[Id];return e||(e=t[Id]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ct(t){t[uu]=!0}function E0(t){t[pc]=void 0}var O0=new Set,C0={};function Ia(t,e){zl(t,e),zl(t+"Capture",e)}function zl(t,e){for(C0[t]=e,t=0;t<e.length;t++)O0.add(e[t])}var Wg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rd={},Bd={};function Kg(t){return Ao.call(Bd,t)?!0:Ao.call(Rd,t)?!1:Wg.test(t)?Bd[t]=!0:(Rd[t]=!0,!1)}var Q=!1;function kd(){var t=Q;return Q=!1,t}function Qu(t,e,n){if(Kg(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,n)}}function Ou(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,n)}}function on(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,a)}}function re(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function D0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Jg(t,e,n){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function zo(t){if(!t._valueTracker){var e=D0(t)?"checked":"value";t._valueTracker=Jg(t,e,""+t[e])}}function _0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=D0(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}var Fg=/[\n"\\]/g;function Ne(t){return t.replace(Fg,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function No(t,e,n,a,l,i,u,c){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),e!=null?u==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+re(e)):t.value!==""+re(e)&&(t.value=""+re(e)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),e!=null?u==="number"&&t.value==e?Yr(t,re(t.value)):Yr(t,re(e)):n!=null?Yr(t,re(n)):a!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+re(c):t.removeAttribute("name")}function M0(t,e,n,a,l,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){zo(t);return}n=n!=null?""+re(n):"",e=e!=null?""+re(e):n,c||e===t.value||(t.value=e),t.defaultValue=e}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=c?t.checked:!!a,t.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),zo(t)}function Yr(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function pl(t,e,n,a){if(t=t.options,e){e={};for(var l=0;l<n.length;l++)e["$"+n[l]]=!0;for(n=0;n<t.length;n++)l=e.hasOwnProperty("$"+t[n].value),t[n].selected!==l&&(t[n].selected=l),l&&a&&(t[n].defaultSelected=!0)}else{for(n=""+re(n),e=null,l=0;l<t.length;l++){if(t[l].value===n){t[l].selected=!0,a&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function I0(t,e,n){if(e!=null&&(e=""+re(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+re(n):""}function R0(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(S(92));if(xi(a)){if(1<a.length)throw Error(S(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=re(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a),zo(t)}function Nl(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Pg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Hd(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!="number"||n===0||Pg.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function B0(t,e,n){if(e!=null&&typeof e!="object")throw Error(S(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="",Q=!0);for(var l in e)a=e[l],e.hasOwnProperty(l)&&n[l]!==a&&(Hd(t,l,a),Q=!0)}else for(var i in e)e.hasOwnProperty(i)&&Hd(t,i,e[i])}function Cs(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $g=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),t1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zu(t){return t1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Je(){}var wo=null;function Ds(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var il=null,vl=null;function qd(t){var e=Hl(t);if(e&&(t=e.stateNode)){var n=t[ae]||null;t:switch(t=e.stateNode,e.type){case"input":if(No(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ne(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var l=a[ae]||null;if(!l)throw Error(S(90));No(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&_0(a)}break t;case"textarea":I0(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&pl(t,!!n.multiple,e,!1)}}}var Lr=!1;function k0(t,e,n){if(Lr)return t(e,n);Lr=!0;try{var a=t(e);return a}finally{if(Lr=!1,(il!==null||vl!==null)&&(er(),il&&(e=il,t=vl,vl=il=null,qd(e),t)))for(e=0;e<t.length;e++)qd(t[e])}}function Yi(t,e){var n=t.stateNode;if(n===null)return null;var a=n[ae]||null;if(a===null)return null;n=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(S(231,e,typeof n));return n}var pn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Eo=!1;if(pn)try{Ja={},Object.defineProperty(Ja,"passive",{get:function(){Eo=!0}}),window.addEventListener("test",Ja,Ja),window.removeEventListener("test",Ja,Ja)}catch{Eo=!1}var Ja,qn=null,_s=null,Wu=null;function H0(){if(Wu)return Wu;var t,e=_s,n=e.length,a,l="value"in qn?qn.value:qn.textContent,i=l.length;for(t=0;t<n&&e[t]===l[t];t++);var u=n-t;for(a=1;a<=u&&e[n-a]===l[i-a];a++);return Wu=l.slice(t,1<a?1-a:void 0)}function Ku(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Cu(){return!0}function jd(){return!1}function Jt(t){function e(n,a,l,i,u){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(n=t[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Cu:jd,this.isPropagationStopped=jd,this}return ut(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Cu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Cu)},persist:function(){},isPersistent:Cu}),e}var ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lc=Jt(ia),cu=ut({},ia,{view:0,detail:0}),e1=Jt(cu),Gr,Vr,gi,Gc=ut({},cu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ms,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==gi&&(gi&&t.type==="mousemove"?(Gr=t.screenX-gi.screenX,Vr=t.screenY-gi.screenY):Vr=Gr=0,gi=t),Gr)},movementY:function(t){return"movementY"in t?t.movementY:Vr}}),Yd=Jt(Gc),n1=ut({},Gc,{dataTransfer:0}),a1=Jt(n1),l1=ut({},cu,{relatedTarget:0}),Xr=Jt(l1),i1=ut({},ia,{animationName:0,elapsedTime:0,pseudoElement:0}),u1=Jt(i1),c1=ut({},ia,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),r1=Jt(c1),o1=ut({},ia,{data:0}),Ld=Jt(o1),s1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},f1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},d1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function m1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=d1[t])?!!e[t]:!1}function Ms(){return m1}var h1=ut({},cu,{key:function(t){if(t.key){var e=s1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ku(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?f1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ms,charCode:function(t){return t.type==="keypress"?Ku(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ku(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),p1=Jt(h1),v1=ut({},Gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gd=Jt(v1),g1=ut({},ia,{submitter:0}),y1=Jt(g1),b1=ut({},cu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ms}),S1=Jt(b1),U1=ut({},ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),T1=Jt(U1),x1=ut({},Gc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),A1=Jt(x1),z1=ut({},ia,{newState:0,oldState:0,source:0}),N1=Jt(z1),w1=[9,13,27,32],Is=pn&&"CompositionEvent"in window,wi=null;pn&&"documentMode"in document&&(wi=document.documentMode);var E1=pn&&"TextEvent"in window&&!wi,q0=pn&&(!Is||wi&&8<wi&&11>=wi),Vd=" ",Xd=!1;function j0(t,e){switch(t){case"keyup":return w1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Y0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ul=!1;function O1(t,e){switch(t){case"compositionend":return Y0(e);case"keypress":return e.which!==32?null:(Xd=!0,Vd);case"textInput":return t=e.data,t===Vd&&Xd?null:t;default:return null}}function C1(t,e){if(ul)return t==="compositionend"||!Is&&j0(t,e)?(t=H0(),Wu=_s=qn=null,ul=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return q0&&e.locale!=="ko"?null:e.data;default:return null}}var D1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!D1[t.type]:e==="textarea"}function L0(t,e,n,a){il?vl?vl.push(a):vl=[a]:il=a,e=kc(e,"onChange"),0<e.length&&(n=new Lc("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var Ei=null,Li=null;function _1(t){kp(t,0)}function Vc(t){var e=Ai(t);if(_0(e))return t}function Zd(t,e){if(t==="change")return e}var G0=!1;pn&&(pn?(_u="oninput"in document,_u||(Qr=document.createElement("div"),Qr.setAttribute("oninput","return;"),_u=typeof Qr.oninput=="function"),Du=_u):Du=!1,G0=Du&&(!document.documentMode||9<document.documentMode));var Du,_u,Qr;function Wd(){Ei&&(Ei.detachEvent("onpropertychange",V0),Li=Ei=null)}function V0(t){if(t.propertyName==="value"&&Vc(Li)){var e=[];L0(e,Li,t,Ds(t)),k0(_1,e)}}function M1(t,e,n){t==="focusin"?(Wd(),Ei=e,Li=n,Ei.attachEvent("onpropertychange",V0)):t==="focusout"&&Wd()}function I1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vc(Li)}function R1(t,e){if(t==="click")return Vc(e)}function B1(t,e){if(t==="input"||t==="change")return Vc(e)}function k1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ve=typeof Object.is=="function"?Object.is:k1;function Gi(t,e){if(ve(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Ao.call(e,l)||!ve(t[l],e[l]))return!1}return!0}function Oo(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Kd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Jd(t,e){var n=Kd(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Kd(n)}}function X0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?X0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Q0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Oo(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Oo(t.document)}return e}function Rs(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var H1=pn&&"documentMode"in document&&11>=document.documentMode,cl=null,Co=null,Oi=null,Do=!1;function Fd(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Do||cl==null||cl!==Oo(a)||(a=cl,"selectionStart"in a&&Rs(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Oi&&Gi(Oi,a)||(Oi=a,a=kc(Co,"onSelect"),0<a.length&&(e=new Lc("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=cl)))}function ma(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var rl={animationend:ma("Animation","AnimationEnd"),animationiteration:ma("Animation","AnimationIteration"),animationstart:ma("Animation","AnimationStart"),transitionrun:ma("Transition","TransitionRun"),transitionstart:ma("Transition","TransitionStart"),transitioncancel:ma("Transition","TransitionCancel"),transitionend:ma("Transition","TransitionEnd")},Zr={},Z0={};pn&&(Z0=document.createElement("div").style,"AnimationEvent"in window||(delete rl.animationend.animation,delete rl.animationiteration.animation,delete rl.animationstart.animation),"TransitionEvent"in window||delete rl.transitionend.transition);function Ra(t){if(Zr[t])return Zr[t];if(!rl[t])return t;var e=rl[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Z0)return Zr[t]=e[n];return t}var W0=Ra("animationend"),K0=Ra("animationiteration"),J0=Ra("animationstart"),q1=Ra("transitionrun"),j1=Ra("transitionstart"),Y1=Ra("transitioncancel"),F0=Ra("transitionend"),P0=new Map,_o="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_o.push("scrollEnd");function ke(t,e){P0.set(t,e),Ia(e,[t])}var L1=0;function vn(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Be.identifierPrefix;var n=L1++;return t="_"+t+"t_"+n.toString(32)+"_",e.autoName=t}function Pd(t){if(t==null||typeof t=="string")return t;var e=null,n=xl;if(n!==null)for(var a=0;a<n.length;a++){var l=t[n[a]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function Tn(t,e){return t=Pd(t),e=Pd(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var vc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},xe=[],ol=0,Bs=0;function Xc(){for(var t=ol,e=Bs=ol=0;e<t;){var n=xe[e];xe[e++]=null;var a=xe[e];xe[e++]=null;var l=xe[e];xe[e++]=null;var i=xe[e];if(xe[e++]=null,a!==null&&l!==null){var u=a.pending;u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l}i!==0&&$0(n,l,i)}}function Qc(t,e,n,a){xe[ol++]=t,xe[ol++]=e,xe[ol++]=n,xe[ol++]=a,Bs|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function ks(t,e,n,a){return Qc(t,e,n,a),gc(t)}function Ba(t,e){return Qc(t,null,null,e),gc(t)}function $0(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=t.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&e!==null&&(l=31-he(n),t=i.hiddenUpdates,a=t[l],a===null?t[l]=[e]:a.push(e),e.lane=n|536870912),i):null}function gc(t){if(50<qi)throw qi=0,ic=null,Error(S(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var sl={};function G1(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function te(t,e,n,a){return new G1(t,e,n,a)}function Hs(t){return t=t.prototype,!(!t||!t.isReactComponent)}function mn(t,e){var n=t.alternate;return n===null?(n=te(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&1206910976,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function th(t,e){t.flags&=1206910978;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Ju(t,e,n,a,l,i){var u=0;if(a=t,typeof a=="function")Hs(a)&&(u=1);else if(typeof a=="string")u=p2(t,n,$e.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(a){case bo:return t=te(31,n,e,l),t.elementType=bo,t.lanes=i,t;case al:return Ua(n.children,l,i,e);case g0:u=8,l|=24;break;case vo:return t=te(12,n,e,l|2),t.elementType=vo,t.lanes=i,t;case go:return t=te(13,n,e,l),t.elementType=go,t.lanes=i,t;case yo:return t=te(19,n,e,l),t.elementType=yo,t.lanes=i,t;case Cg:case So:return t=l|32,t=te(30,n,e,t),t.elementType=So,t.lanes=i,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Ke:u=10;break t;case y0:u=9;break t;case zs:u=11;break t;case Ns:u=14;break t;case Rn:u=16,a=null;break t}u=29,n=Error(S(130,t===null?"null":typeof t,"")),a=null}return e=te(u,n,e,l),e.elementType=t,e.type=a,e.lanes=i,e}function Ua(t,e,n,a){return t=te(7,t,a,e),t.lanes=n,t}function Wr(t,e,n){return t=te(6,t,null,e),t.lanes=n,t}function eh(t){var e=te(18,null,null,0);return e.stateNode=t,e}function Kr(t,e,n){return e=te(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var $d=new WeakMap;function we(t,e){if(typeof t=="object"&&t!==null){var n=$d.get(t);return n!==void 0?n:(e={value:t,source:e,stack:Dd(e)},$d.set(t,e),e)}return{value:t,source:e,stack:Dd(e)}}var fl=[],dl=0,yc=null,Vi=0,Ae=[],ze=0,ta=null,Fe=1,Pe="";function fn(t,e){fl[dl++]=Vi,fl[dl++]=yc,yc=t,Vi=e}function nh(t,e,n){Ae[ze++]=Fe,Ae[ze++]=Pe,Ae[ze++]=ta,ta=t;var a=Fe;t=Pe;var l=32-he(a)-1;a&=~(1<<l),n+=1;var i=32-he(e)+l;if(30<i){var u=l-l%5;i=(a&(1<<u)-1).toString(32),a>>=u,l-=u,Fe=1<<32-he(e)+l|n<<l|a,Pe=i+t}else Fe=1<<i|n<<l|a,Pe=t}function Zc(t){t.return!==null&&(fn(t,1),nh(t,1,0))}function qs(t){for(;t===yc;)yc=fl[--dl],fl[dl]=null,Vi=fl[--dl],fl[dl]=null;for(;t===ta;)ta=Ae[--ze],Ae[ze]=null,Pe=Ae[--ze],Ae[ze]=null,Fe=Ae[--ze],Ae[ze]=null}function ah(t,e){Ae[ze++]=Fe,Ae[ze++]=Pe,Ae[ze++]=ta,Fe=e.id,Pe=e.overflow,ta=t}var Dt=null,st=null,Y=!1,Xn=null,Ee=!1,Mo=Error(S(519));function ea(t){var e=Error(S(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xi(we(e,t)),Mo}function tm(t){var e=t.stateNode,n=t.type,a=t.memoizedProps;switch(e[Mt]=t,e[ae]=a,n){case"dialog":L("cancel",e),L("close",e);break;case"iframe":case"object":case"embed":L("load",e);break;case"video":case"audio":for(n=0;n<Ki.length;n++)L(Ki[n],e);break;case"source":L("error",e);break;case"img":case"image":case"link":L("error",e),L("load",e);break;case"details":L("toggle",e);break;case"input":L("invalid",e),M0(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":L("invalid",e);break;case"textarea":L("invalid",e),R0(e,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||a.suppressHydrationWarning===!0||qp(e.textContent,n)?(a.popover!=null&&(L("beforetoggle",e),L("toggle",e)),a.onScroll!=null&&L("scroll",e),a.onScrollEnd!=null&&L("scrollend",e),a.onClick!=null&&(e.onclick=Je),e=!0):e=!1,e||ea(t,!0)}function bc(t){for(Dt=t.return;Dt;)switch(Dt.tag){case 5:case 31:case 13:Ee=!1;return;case 27:case 3:Ee=!0;return;default:Dt=Dt.return}}function Fa(t){if(t!==Dt)return!1;if(!Y)return bc(t),Y=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||gs(t.type,t.memoizedProps)),n=!n),n&&st&&ea(t),bc(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));st=Jm(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));st=Jm(t)}else e===27?(e=st,ua(t.type)?(t=Us,Us=null,st=t):st=e):st=Dt?Oe(t.stateNode.nextSibling):null;return!0}function za(){st=Dt=null,Y=!1}function Jr(){var t=Xn;return t!==null&&(Pt===null?Pt=t:Pt.push.apply(Pt,t),Xn=null),t}function Xi(t){Xn===null?Xn=[t]:Xn.push(t)}var Io=nn(null),ka=null,dn=null;function jn(t,e,n){ft(Io,e._currentValue),e._currentValue=n}function hn(t){t._currentValue=Io.current,Rt(Io)}function Fu(t,e,n){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===n)break;t=t.return}}function Ro(t,e,n,a){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=l;for(var r=0;r<e.length;r++)if(c.context===e[r]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Fu(i.return,n,t),a||(u=null);break t}i=c.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(S(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),Fu(u,n,t),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,u=l.alternate,u!==null&&(u.lanes|=n),Fu(l.return,n,t),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===t){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function Na(t,e,n,a){t=null;for(var l=e,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(S(387));if(u=u.memoizedProps,u!==null){var c=l.type;ve(l.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(l===fc.current){if(u=l.alternate,u===null)throw Error(S(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Il):t=[Il])}l=l.return}return t!==null&&Ro(e,t,n,a),e.flags|=262144,t!==null}function Sc(t){for(t=t.firstContext;t!==null;){if(!ve(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function wa(t){ka=t,dn=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function It(t){return lh(ka,t)}function Mu(t,e){return ka===null&&wa(t),lh(t,e)}function lh(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},dn===null){if(t===null)throw Error(S(308));dn=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else dn=dn.next=e;return n}var V1=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},X1=wt.unstable_scheduleCallback,Q1=wt.unstable_NormalPriority,Tt={$$typeof:Ke,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function js(){return{controller:new V1,data:new Map,refCount:0}}function ru(t){t.refCount--,t.refCount===0&&X1(Q1,function(){t.controller.abort()})}function em(t,e){if((t.pendingLanes&4194048)!==0){var n=t.transitionTypes;for(n===null&&(n=t.transitionTypes=[]),t=0;t<e.length;t++){var a=e[t];n.indexOf(a)===-1&&n.push(a)}}}var zi=null;function Z1(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Ci=null,Bo=0,Ea=0,gl=null;function W1(t,e){if(Ci===null){var n=Ci=[];Bo=0,Ea=pf(),gl={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Bo++,e.then(nm,nm),e}function nm(){if(--Bo===0&&(zi=null,Ci!==null)){gl!==null&&(gl.status="fulfilled");var t=Ci;Ci=null,Ea=0,gl=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function K1(t,e){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<n.length;l++)(0,n[l])(e)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var am=I.S;I.S=function(t,e){if(Tp=de(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&W1(t,e),zi!==null)for(var n=Dl;n!==null;)em(n,zi),n=n.next;if(n=t.types,n!==null){for(var a=Dl;a!==null;)em(a,n),a=a.next;if(Ea!==0){a=zi,a===null&&(a=zi=[]);for(var l=0;l<n.length;l++){var i=n[l];a.indexOf(i)===-1&&a.push(i)}}}am!==null&&am(t,e)};var Ta=nn(null);function Ys(){var t=Ta.current;return t!==null?t:it.pooledCache}function Pu(t,e){e===null?ft(Ta,Ta.current):ft(Ta,e.pool)}function ih(){var t=Ys();return t===null?null:{parent:Tt._currentValue,pool:t}}var ql=Error(S(460)),Ls=Error(S(474)),Wc=Error(S(542)),Uc={then:function(){}};function lm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function uh(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Je,Je),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,um(t),t===void 0&&!("reason"in e)?Error(S(600)):t;default:if(typeof e.status=="string")e.then(Je,Je);else{if(t=it,t!==null&&100<t.shellSuspendCounter)throw Error(S(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,um(t),t}throw xa=e,ql}}function va(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(xa=n,ql):n}}var xa=null;function im(){if(xa===null)throw Error(S(459));var t=xa;return xa=null,t}function um(t){if(t===ql||t===Wc)throw Error(S(483))}var yl=null,Qi=0;function Iu(t){var e=Qi;return Qi+=1,yl===null&&(yl=[]),uh(yl,t,e)}function _n(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Ru(t,e){throw e.$$typeof===Og?Error(S(525)):(t=Object.prototype.toString.call(e),Error(S(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function ch(t){function e(g,m){if(t){var d=g.deletions;d===null?(g.deletions=[m],g.flags|=16):d.push(m)}}function n(g,m){if(!t)return null;for(;m!==null;)e(g,m),m=m.sibling;return null}function a(g){for(var m=new Map;g!==null;)g.key===null?m.set(g.index,g):m.set(g.key,g),g=g.sibling;return m}function l(g,m){return g=mn(g,m),g.index=0,g.sibling=null,g}function i(g,m,d){return g.index=d,t?(d=g.alternate,d!==null?(d=d.index,d<m?(g.flags|=2,m):d):(g.flags|=134217730,m)):(g.flags|=1048576,m)}function u(g){return t&&g.alternate===null&&(g.flags|=134217730),g}function c(g,m,d,y){return m===null||m.tag!==6?(m=Wr(d,g.mode,y),m.return=g,m):(m=l(m,d),m.return=g,m)}function r(g,m,d,y){var A=d.type;return A===al?(g=s(g,m,d.props.children,y,d.key),_n(g,d),g):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Rn&&va(A)===m.type)?(m=l(m,d.props),_n(m,d),m.return=g,m):(m=Ju(d.type,d.key,d.props,null,g.mode,y),_n(m,d),m.return=g,m)}function o(g,m,d,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==d.containerInfo||m.stateNode.implementation!==d.implementation?(m=Kr(d,g.mode,y),m.return=g,m):(m=l(m,d.children||[]),m.return=g,m)}function s(g,m,d,y,A){return m===null||m.tag!==7?(m=Ua(d,g.mode,y,A),m.return=g,m):(m=l(m,d),m.return=g,m)}function p(g,m,d){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Wr(""+m,g.mode,d),m.return=g,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case zu:return d=Ju(m.type,m.key,m.props,null,g.mode,d),_n(d,m),d.return=g,d;case Ti:return m=Kr(m,g.mode,d),m.return=g,m;case Rn:return m=va(m),p(g,m,d)}if(xi(m)||vi(m))return m=Ua(m,g.mode,d,null),m.return=g,m;if(typeof m.then=="function")return p(g,Iu(m),d);if(m.$$typeof===Ke)return p(g,Mu(g,m),d);Ru(g,m)}return null}function f(g,m,d,y){var A=m!==null?m.key:null;if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return A!==null?null:c(g,m,""+d,y);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case zu:return d.key===A?r(g,m,d,y):null;case Ti:return d.key===A?o(g,m,d,y):null;case Rn:return d=va(d),f(g,m,d,y)}if(xi(d)||vi(d))return A!==null?null:s(g,m,d,y,null);if(typeof d.then=="function")return f(g,m,Iu(d),y);if(d.$$typeof===Ke)return f(g,m,Mu(g,d),y);Ru(g,d)}return null}function v(g,m,d,y,A){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return g=g.get(d)||null,c(m,g,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case zu:return g=g.get(y.key===null?d:y.key)||null,r(m,g,y,A);case Ti:return g=g.get(y.key===null?d:y.key)||null,o(m,g,y,A);case Rn:return y=va(y),v(g,m,d,y,A)}if(xi(y)||vi(y))return g=g.get(d)||null,s(m,g,y,A,null);if(typeof y.then=="function")return v(g,m,d,Iu(y),A);if(y.$$typeof===Ke)return v(g,m,d,Mu(m,y),A);Ru(m,y)}return null}function b(g,m,d,y){for(var A=null,E=null,N=m,z=m=0,C=null;N!==null&&z<d.length;z++){N.index>z?(C=N,N=null):C=N.sibling;var M=f(g,N,d[z],y);if(M===null){N===null&&(N=C);break}t&&N&&M.alternate===null&&e(g,N),m=i(M,m,z),E===null?A=M:E.sibling=M,E=M,N=C}if(z===d.length)return n(g,N),Y&&fn(g,z),A;if(N===null){for(;z<d.length;z++)N=p(g,d[z],y),N!==null&&(m=i(N,m,z),E===null?A=N:E.sibling=N,E=N);return Y&&fn(g,z),A}for(N=a(N);z<d.length;z++)C=v(N,g,z,d[z],y),C!==null&&(t&&(M=C.alternate,M!==null&&N.delete(M.key===null?z:M.key)),m=i(C,m,z),E===null?A=C:E.sibling=C,E=C);return t&&N.forEach(function(nt){return e(g,nt)}),Y&&fn(g,z),A}function U(g,m,d,y){if(d==null)throw Error(S(151));for(var A=null,E=null,N=m,z=m=0,C=null,M=d.next();N!==null&&!M.done;z++,M=d.next()){N.index>z?(C=N,N=null):C=N.sibling;var nt=f(g,N,M.value,y);if(nt===null){N===null&&(N=C);break}t&&N&&nt.alternate===null&&e(g,N),m=i(nt,m,z),E===null?A=nt:E.sibling=nt,E=nt,N=C}if(M.done)return n(g,N),Y&&fn(g,z),A;if(N===null){for(;!M.done;z++,M=d.next())M=p(g,M.value,y),M!==null&&(m=i(M,m,z),E===null?A=M:E.sibling=M,E=M);return Y&&fn(g,z),A}for(N=a(N);!M.done;z++,M=d.next())M=v(N,g,z,M.value,y),M!==null&&(t&&(C=M.alternate,C!==null&&N.delete(C.key===null?z:C.key)),m=i(M,m,z),E===null?A=M:E.sibling=M,E=M);return t&&N.forEach(function(bt){return e(g,bt)}),Y&&fn(g,z),A}function w(g,m,d,y){if(typeof d=="object"&&d!==null&&d.type===al&&d.key===null&&d.props.ref===void 0&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case zu:t:{for(var A=d.key;m!==null;){if(m.key===A){if(A=d.type,A===al){if(m.tag===7){n(g,m.sibling),y=l(m,d.props.children),_n(y,d),y.return=g,g=y;break t}}else if(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Rn&&va(A)===m.type){n(g,m.sibling),y=l(m,d.props),_n(y,d),y.return=g,g=y;break t}n(g,m);break}else e(g,m);m=m.sibling}d.type===al?(y=Ua(d.props.children,g.mode,y,d.key),_n(y,d),y.return=g,g=y):(y=Ju(d.type,d.key,d.props,null,g.mode,y),_n(y,d),y.return=g,g=y)}return u(g);case Ti:t:{for(A=d.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===d.containerInfo&&m.stateNode.implementation===d.implementation){n(g,m.sibling),y=l(m,d.children||[]),y.return=g,g=y;break t}else{n(g,m);break}else e(g,m);m=m.sibling}y=Kr(d,g.mode,y),y.return=g,g=y}return u(g);case Rn:return d=va(d),w(g,m,d,y)}if(xi(d))return b(g,m,d,y);if(vi(d)){if(A=vi(d),typeof A!="function")throw Error(S(150));return d=A.call(d),U(g,m,d,y)}if(typeof d.then=="function")return w(g,m,Iu(d),y);if(d.$$typeof===Ke)return w(g,m,Mu(g,d),y);Ru(g,d)}return typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint"?(d=""+d,m!==null&&m.tag===6?(n(g,m.sibling),y=l(m,d),y.return=g,g=y):(n(g,m),y=Wr(d,g.mode,y),y.return=g,g=y),u(g)):n(g,m)}return function(g,m,d,y){try{Qi=0;var A=w(g,m,d,y);return yl=null,A}catch(N){if(N===ql||N===Wc)throw N;var E=te(29,N,null,g.mode);return E.lanes=y,E.return=g,E}}}var Oa=ch(!0),rh=ch(!1),Bn=!1;function Gs(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ko(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Qn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Zn(t,e,n){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Z&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=gc(t),$0(t,null,n),e}return Qc(t,a,e,n),gc(t)}function Di(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,z0(t,n)}}function Fr(t,e){var n=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?l=i=e:i=i.next=e}else l=i=e;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Ho=!1;function _i(){if(Ho){var t=gl;if(t!==null)throw t}}function Mi(t,e,n,a){Ho=!1;var l=t.updateQueue;Bn=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var r=c,o=r.next;r.next=null,u===null?i=o:u.next=o,u=r;var s=t.alternate;s!==null&&(s=s.updateQueue,c=s.lastBaseUpdate,c!==u&&(c===null?s.firstBaseUpdate=o:c.next=o,s.lastBaseUpdate=r))}if(i!==null){var p=l.baseState;u=0,s=o=r=null,c=i;do{var f=c.lane&-536870913,v=f!==c.lane;if(v?(V&f)===f:(a&f)===f){f!==0&&f===Ea&&(Ho=!0),s!==null&&(s=s.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var b=t,U=c;f=e;var w=n;switch(U.tag){case 1:if(b=U.payload,typeof b=="function"){p=b.call(w,p,f);break t}p=b;break t;case 3:b.flags=b.flags&-65537|128;case 0:if(b=U.payload,f=typeof b=="function"?b.call(w,p,f):b,f==null)break t;p=ut({},p,f);break t;case 2:Bn=!0}}f=c.callback,f!==null&&(t.flags|=64,v&&(t.flags|=8192),v=l.callbacks,v===null?l.callbacks=[f]:v.push(f))}else v={lane:f,tag:c.tag,payload:c.payload,callback:c.callback,next:null},s===null?(o=s=v,r=p):s=s.next=v,u|=f;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;v=c,c=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);s===null&&(r=p),l.baseState=r,l.firstBaseUpdate=o,l.lastBaseUpdate=s,i===null&&(l.shared.lanes=0),la|=u,t.lanes=u,t.memoizedState=p}}function oh(t,e){if(typeof t!="function")throw Error(S(191,t));t.call(e)}function sh(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)oh(n[t],e)}var na=nn(null),Tc=nn(0);function cm(t,e){t=Sn,ft(Tc,t),ft(na,e),Sn=t|e.baseLanes}function qo(){ft(Tc,Sn),ft(na,na.current)}function Vs(){Sn=Tc.current,Rt(na),Rt(Tc)}var Ht=nn(null),Vt=null;function Wn(t){var e=t.alternate;ft(Bt,Bt.current&1),ft(Ht,t),Vt===null&&(e===null||na.current!==null||e.memoizedState!==null)&&(Vt=t)}function jo(t){ft(Bt,Bt.current),ft(Ht,t),Vt===null&&(Vt=t)}function fh(t){t.tag===22?(ft(Bt,Bt.current),ft(Ht,t),Vt===null&&(Vt=t)):Kn()}function Kn(){ft(Bt,Bt.current),ft(Ht,Ht.current)}function oe(t){Rt(Ht),Vt===t&&(Vt=null),Rt(Bt)}var Bt=nn(0);function Zi(t,e){ft(Ht,Ht.current),ft(Bt,e)}function Xs(t){Rt(Bt),Rt(Ht),Vt===t&&(Vt=null)}function xc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Ss(n)||bf(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var gn=0,q=null,at=null,Ut=null,Ac=!1,bl=!1,Ca=!1,zc=0,Wi=0,Sl=null,J1=0;function pt(){throw Error(S(321))}function Qs(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ve(t[n],e[n]))return!1;return!0}function Zs(t,e,n,a,l,i){return gn=i,q=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,I.H=t===null||t.memoizedState===null?Lh:Gh,Ca=!1,i=n(a,l),Ca=!1,bl&&(i=mh(e,n,a,l)),dh(t),i}function dh(t){I.H=Nc;var e=at!==null&&at.next!==null;if(gn=0,Ut=at=q=null,Ac=!1,Wi=0,Sl=null,e)throw Error(S(300));t===null||xt||(t=t.dependencies,t!==null&&Sc(t)&&(xt=!0))}function mh(t,e,n,a){q=t;var l=0;do{if(bl&&(Sl=null),Wi=0,bl=!1,25<=l)throw Error(S(301));if(l+=1,Ut=at=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}I.H=ly,i=e(n,a)}while(bl);return i}function F1(){var t=I.H,e=t.useState()[0];return e=typeof e.then=="function"?ou(e):e,t=t.useState()[0],(at!==null?at.memoizedState:null)!==t&&(q.flags|=1024),e}function Ws(){var t=zc!==0;return zc=0,t}function Ks(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function Js(t){if(Ac){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Ac=!1}gn=0,Ut=at=q=null,bl=!1,Wi=zc=0,Sl=null}function Kt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ut===null?q.memoizedState=Ut=t:Ut=Ut.next=t,Ut}function yt(){if(at===null){var t=q.alternate;t=t!==null?t.memoizedState:null}else t=at.next;var e=Ut===null?q.memoizedState:Ut.next;if(e!==null)Ut=e,at=t;else{if(t===null)throw q.alternate===null?Error(S(467)):Error(S(310));at=t,t={memoizedState:at.memoizedState,baseState:at.baseState,baseQueue:at.baseQueue,queue:at.queue,next:null},Ut===null?q.memoizedState=Ut=t:Ut=Ut.next=t}return Ut}function Kc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ou(t){var e=Wi;return Wi+=1,Sl===null&&(Sl=[]),t=uh(Sl,t,e),e=q,(Ut===null?e.memoizedState:Ut.next)===null&&(e=e.alternate,I.H=e===null||e.memoizedState===null?Lh:Gh),t}function Jc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ou(t);if(t.$$typeof===_g)return;if(t.$$typeof===Ke)return It(t)}throw Error(S(438,String(t)))}function Fs(t){var e=null,n=q.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var a=q.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Kc(),q.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),a=0;a<t;a++)n[a]=Dg;return e.index++,n}function yn(t,e){return typeof e=="function"?e(t):e}function $u(t){var e=yt();return Ps(e,at,t)}function Ps(t,e,n){var a=t.queue;if(a===null)throw Error(S(311));a.lastRenderedReducer=n;var l=t.baseQueue,i=a.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}e.baseQueue=l=i,a.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{e=l.next;var c=u=null,r=null,o=e,s=!1;do{var p=o.lane&-536870913;if(p!==o.lane?(V&p)===p:(gn&p)===p){var f=o.revertLane;if(f===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),p===Ea&&(s=!0);else if((gn&f)===f){o=o.next,f===Ea&&(s=!0);continue}else p={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},r===null?(c=r=p,u=i):r=r.next=p,q.lanes|=f,la|=f;p=o.action,Ca&&n(i,p),i=o.hasEagerState?o.eagerState:n(i,p)}else f={lane:p,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},r===null?(c=r=f,u=i):r=r.next=f,q.lanes|=p,la|=p;o=o.next}while(o!==null&&o!==e);if(r===null?u=i:r.next=c,!ve(i,t.memoizedState)&&(xt=!0,s&&(n=gl,n!==null)))throw n;t.memoizedState=i,t.baseState=u,t.baseQueue=r,a.lastRenderedState=i}return l===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function Pr(t){var e=yt(),n=e.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=t;var a=n.dispatch,l=n.pending,i=e.memoizedState;if(l!==null){n.pending=null;var u=l=l.next;do i=t(i,u.action),u=u.next;while(u!==l);ve(i,e.memoizedState)||(xt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,a]}function hh(t,e,n){var a=q,l=yt(),i=Y;if(i){if(n===void 0)throw Error(S(407));n=n()}else n=e();var u=!ve((at||l).memoizedState,n);if(u&&(l.memoizedState=n,xt=!0),l=l.queue,$s(gh.bind(null,a,l,t),[t]),t=l.getSnapshot!==e||u||Ut!==null&&(Ut.memoizedState.tag&1)!==0,wl(t?9:8,{destroy:void 0},vh.bind(null,a,l,n,e),null),t){if(a.flags|=2048,it===null)throw Error(S(349));i||(gn&127)!==0||ph(a,e,n)}return n}function ph(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=q.updateQueue,e===null?(e=Kc(),q.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function vh(t,e,n,a){e.value=n,e.getSnapshot=a,yh(e)&&bh(t)}function gh(t,e,n){return n(function(){yh(e)&&bh(t)})}function yh(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ve(t,n)}catch{return!0}}function bh(t){var e=Ba(t,2);e!==null&&ee(e,t,2)}function Yo(t){var e=Kt();if(typeof t=="function"){var n=t;if(t=n(),Ca){Hn(!0);try{n()}finally{Hn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yn,lastRenderedState:t},e}function Sh(t,e,n,a){return t.baseState=n,Ps(t,at,typeof a=="function"?a:yn)}function P1(t,e,n,a,l){if(Pc(t))throw Error(S(485));if(t=e.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};I.T!==null?n(!0):i.isTransition=!1,a(i),n=e.pending,n===null?(i.next=e.pending=i,Uh(e,i)):(i.next=n.next,e.pending=n.next=i)}}function Uh(t,e){var n=e.action,a=e.payload,l=t.state;if(e.isTransition){var i=I.T,u={};u.types=i!==null?i.types:null,I.T=u;try{var c=n(l,a),r=I.S;r!==null&&r(u,c),rm(t,e,c)}catch(o){Lo(t,e,o)}finally{i!==null&&u.types!==null&&(i.types=u.types),I.T=i}}else try{i=n(l,a),rm(t,e,i)}catch(o){Lo(t,e,o)}}function rm(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){om(t,e,a)},function(a){return Lo(t,e,a)}):om(t,e,n)}function om(t,e,n){e.status="fulfilled",e.value=n,Th(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Uh(t,n)))}function Lo(t,e,n){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=n,Th(e),e=e.next;while(e!==a)}t.action=null}function Th(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function xh(t,e){return e}function sm(t,e){if(Y){var n=it.formState;if(n!==null){t:{var a=q;if(Y){if(st){e:{for(var l=st,i=Ee;l.nodeType!==8;){if(!i){l=null;break e}if(l=Oe(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){st=Oe(l.nextSibling),a=l.data==="F!";break t}}ea(a)}a=!1}a&&(e=n[0])}}return n=Kt(),n.memoizedState=n.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xh,lastRenderedState:e},n.queue=a,n=qh.bind(null,q,a),a.dispatch=n,a=Yo(!1),i=af.bind(null,q,!1,a.queue),a=Kt(),l={state:e,dispatch:null,action:t,pending:null},a.queue=l,n=P1.bind(null,q,l,i,n),l.dispatch=n,a.memoizedState=t,[e,n,!1]}function fm(t){var e=yt();return Ah(e,at,t)}function Ah(t,e,n){if(e=Ps(t,e,xh)[0],t=$u(yn)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=ou(e)}catch(u){throw u===ql?Wc:u}else a=e;e=yt();var l=e.queue,i=l.dispatch;return n!==e.memoizedState&&(q.flags|=2048,wl(9,{destroy:void 0},$1.bind(null,l,n),null)),[a,i,t]}function $1(t,e){t.action=e}function dm(t){var e=yt(),n=at;if(n!==null)return Ah(e,n,t);yt(),e=e.memoizedState,n=yt();var a=n.queue.dispatch;return n.memoizedState=t,[e,a,!1]}function wl(t,e,n,a){return t={tag:t,create:n,deps:a,inst:e,next:null},e=q.updateQueue,e===null&&(e=Kc(),q.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(a=n.next,n.next=t,t.next=a,e.lastEffect=t),t}function zh(){return yt().memoizedState}function tc(t,e,n,a){var l=Kt();q.flags|=t,l.memoizedState=wl(1|e,{destroy:void 0},n,a===void 0?null:a)}function Fc(t,e,n,a){var l=yt();a=a===void 0?null:a;var i=l.memoizedState.inst;at!==null&&a!==null&&Qs(a,at.memoizedState.deps)?l.memoizedState=wl(e,i,n,a):(q.flags|=t,l.memoizedState=wl(1|e,i,n,a))}function mm(t,e){tc(8390656,8,t,e)}function $s(t,e){Fc(2048,8,t,e)}function ty(t){q.flags|=4;var e=q.updateQueue;if(e===null)e=Kc(),q.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Nh(t){var e=yt().memoizedState;return ty({ref:e,nextImpl:t}),function(){if((Z&2)!==0)throw Error(S(440));return e.impl.apply(void 0,arguments)}}function wh(t,e){return Fc(4,2,t,e)}function Eh(t,e){return Fc(4,4,t,e)}function Oh(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Ch(t,e,n){n=n!=null?n.concat([t]):null,Fc(4,4,Oh.bind(null,e,t),n)}function tf(){}function Dh(t,e){var n=yt();e=e===void 0?null:e;var a=n.memoizedState;return e!==null&&Qs(e,a[1])?a[0]:(n.memoizedState=[t,e],t)}function _h(t,e){var n=yt();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&Qs(e,a[1]))return a[0];if(a=t(),Ca){Hn(!0);try{t()}finally{Hn(!1)}}return n.memoizedState=[a,e],a}function ef(t,e,n){return n===void 0||(gn&1073741824)!==0&&(V&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=Ap(),q.lanes|=t,la|=t,n)}function Mh(t,e,n,a){return ve(n,e)?n:na.current!==null?(t=ef(t,n,a),ve(t,e)||(xt=!0),t):(gn&106)===0||(gn&1073741824)!==0&&(V&261930)===0?(xt=!0,t.memoizedState=n):(t=Ap(),q.lanes|=t,la|=t,e)}function Ih(t,e,n,a,l){var i=W.p;W.p=i!==0&&8>i?i:8;var u=I.T,c={};c.types=u!==null?u.types:null,I.T=c,af(t,!1,e,n);try{var r=l(),o=I.S;if(o!==null&&o(c,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var s=K1(r,a);Ii(t,e,s,pe(t))}else Ii(t,e,a,pe(t))}catch(p){Ii(t,e,{then:function(){},status:"rejected",reason:p},pe())}finally{W.p=i,u!==null&&c.types!==null&&(u.types=c.types),I.T=u}}function ey(){}function Go(t,e,n,a){if(t.tag!==5)throw Error(S(476));var l=Rh(t).queue;Ih(t,l,e,Sa,n===null?ey:function(){return Bh(t),n(a)})}function Rh(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Sa,baseState:Sa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:yn,lastRenderedState:Sa},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:yn,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Bh(t){var e=Rh(t);e.next===null&&(e=t.alternate.memoizedState),Ii(t,e.next.queue,{},pe())}function nf(){return It(Il)}function kh(){return yt().memoizedState}function Hh(){return yt().memoizedState}function ny(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=pe();t=Qn(n);var a=Zn(e,t,n);a!==null&&(ee(a,e,n),Di(a,e,n)),e={cache:js()},t.payload=e;return}e=e.return}}function ay(t,e,n){var a=pe();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Pc(t)?jh(e,n):(n=ks(t,e,n,a),n!==null&&(ee(n,t,a),Yh(n,e,a)))}function qh(t,e,n){var a=pe();Ii(t,e,n,a)}function Ii(t,e,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Pc(t))jh(e,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var u=e.lastRenderedState,c=i(u,n);if(l.hasEagerState=!0,l.eagerState=c,ve(c,u))return Qc(t,e,l,0),it===null&&Xc(),!1}catch{}if(n=ks(t,e,l,a),n!==null)return ee(n,t,a),Yh(n,e,a),!0}return!1}function af(t,e,n,a){if(a={lane:2,revertLane:pf(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Pc(t)){if(e)throw Error(S(479))}else e=ks(t,n,a,2),e!==null&&ee(e,t,2)}function Pc(t){var e=t.alternate;return t===q||e!==null&&e===q}function jh(t,e){bl=Ac=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Yh(t,e,n){if((n&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,z0(t,n)}}var Nc={readContext:It,use:Jc,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useLayoutEffect:pt,useInsertionEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useSyncExternalStore:pt,useId:pt,useHostTransitionStatus:pt,useFormState:pt,useActionState:pt,useOptimistic:pt,useMemoCache:pt,useCacheRefresh:pt,useEffectEvent:pt},Lh={readContext:It,use:Jc,useCallback:function(t,e){return Kt().memoizedState=[t,e===void 0?null:e],t},useContext:It,useEffect:mm,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,tc(4194308,4,Oh.bind(null,e,t),n)},useLayoutEffect:function(t,e){return tc(4194308,4,t,e)},useInsertionEffect:function(t,e){tc(4,2,t,e)},useMemo:function(t,e){var n=Kt();e=e===void 0?null:e;var a=t();if(Ca){Hn(!0);try{t()}finally{Hn(!1)}}return n.memoizedState=[a,e],a},useReducer:function(t,e,n){var a=Kt();if(n!==void 0){var l=n(e);if(Ca){Hn(!0);try{n(e)}finally{Hn(!1)}}}else l=e;return a.memoizedState=a.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},a.queue=t,t=t.dispatch=ay.bind(null,q,t),[a.memoizedState,t]},useRef:function(t){var e=Kt();return t={current:t},e.memoizedState=t},useState:function(t){t=Yo(t);var e=t.queue,n=qh.bind(null,q,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:tf,useDeferredValue:function(t,e){var n=Kt();return ef(n,t,e)},useTransition:function(){var t=Yo(!1);return t=Ih.bind(null,q,t.queue,!0,!1),Kt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var a=q,l=Kt();if(Y){if(n===void 0)throw Error(S(407));n=n()}else{if(n=e(),it===null)throw Error(S(349));(V&127)!==0||ph(a,e,n)}l.memoizedState=n;var i={value:n,getSnapshot:e};return l.queue=i,mm(gh.bind(null,a,i,t),[t]),a.flags|=2048,wl(9,{destroy:void 0},vh.bind(null,a,i,n,e),null),n},useId:function(){var t=Kt(),e=it.identifierPrefix;if(Y){var n=Pe,a=Fe;n=(a&~(1<<32-he(a)-1)).toString(32)+n,e="_"+e+"R_"+n,n=zc++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=J1++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:nf,useFormState:sm,useActionState:sm,useOptimistic:function(t){var e=Kt();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=af.bind(null,q,!0,n),n.dispatch=e,[t,e]},useMemoCache:Fs,useCacheRefresh:function(){return Kt().memoizedState=ny.bind(null,q)},useEffectEvent:function(t){var e=Kt(),n={impl:t};return e.memoizedState=n,function(){if((Z&2)!==0)throw Error(S(440));return n.impl.apply(void 0,arguments)}}},Gh={readContext:It,use:Jc,useCallback:Dh,useContext:It,useEffect:$s,useImperativeHandle:Ch,useInsertionEffect:wh,useLayoutEffect:Eh,useMemo:_h,useReducer:$u,useRef:zh,useState:function(){return $u(yn)},useDebugValue:tf,useDeferredValue:function(t,e){var n=yt();return Mh(n,at.memoizedState,t,e)},useTransition:function(){var t=$u(yn)[0],e=yt().memoizedState;return[typeof t=="boolean"?t:ou(t),e]},useSyncExternalStore:hh,useId:kh,useHostTransitionStatus:nf,useFormState:fm,useActionState:fm,useOptimistic:function(t,e){var n=yt();return Sh(n,at,t,e)},useMemoCache:Fs,useCacheRefresh:Hh,useEffectEvent:Nh},ly={readContext:It,use:Jc,useCallback:Dh,useContext:It,useEffect:$s,useImperativeHandle:Ch,useInsertionEffect:wh,useLayoutEffect:Eh,useMemo:_h,useReducer:Pr,useRef:zh,useState:function(){return Pr(yn)},useDebugValue:tf,useDeferredValue:function(t,e){var n=yt();return at===null?ef(n,t,e):Mh(n,at.memoizedState,t,e)},useTransition:function(){var t=Pr(yn)[0],e=yt().memoizedState;return[typeof t=="boolean"?t:ou(t),e]},useSyncExternalStore:hh,useId:kh,useHostTransitionStatus:nf,useFormState:dm,useActionState:dm,useOptimistic:function(t,e){var n=yt();return at!==null?Sh(n,at,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:Fs,useCacheRefresh:Hh,useEffectEvent:Nh};function $r(t,e,n,a){e=t.memoizedState,n=n(a,e),n=n==null?e:ut({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Vo={enqueueSetState:function(t,e,n){t=t._reactInternals;var a=pe(),l=Qn(a);l.payload=e,n!=null&&(l.callback=n),e=Zn(t,l,a),e!==null&&(ee(e,t,a),Di(e,t,a))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var a=pe(),l=Qn(a);l.tag=1,l.payload=e,n!=null&&(l.callback=n),e=Zn(t,l,a),e!==null&&(ee(e,t,a),Di(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=pe(),a=Qn(n);a.tag=2,e!=null&&(a.callback=e),e=Zn(t,a,n),e!==null&&(ee(e,t,n),Di(e,t,n))}};function hm(t,e,n,a,l,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,i,u):e.prototype&&e.prototype.isPureReactComponent?!Gi(n,a)||!Gi(l,i):!0}function pm(t,e,n,a){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,a),e.state!==t&&Vo.enqueueReplaceState(e,e.state,null)}function Da(t,e){var n=e;if("ref"in e){n={};for(var a in e)a!=="ref"&&(n[a]=e[a])}if(t=t.defaultProps){n===e&&(n=ut({},n));for(var l in t)n[l]===void 0&&(n[l]=t[l])}return n}function Vh(t){vc(t)}function Xh(t){console.error(t)}function Qh(t){vc(t)}function wc(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function vm(t,e,n){try{var a=t.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Xo(t,e,n){return n=Qn(n),n.tag=3,n.payload={element:null},n.callback=function(){wc(t,e)},n}function Zh(t){return t=Qn(t),t.tag=3,t}function Wh(t,e,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;t.payload=function(){return l(i)},t.callback=function(){vm(e,n,a)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){vm(e,n,a),typeof l!="function"&&(Jn===null?Jn=new Set([this]):Jn.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function iy(t,e,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=n.alternate,e!==null&&Na(e,n,l,!0),n=Ht.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Vt===null?Rc():n.alternate===null&&vt===0&&(vt=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===Uc?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([a]):e.add(a),uo(t,a,l)),!1;case 22:return n.flags|=65536,a===Uc?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([a]):n.add(a)),uo(t,a,l)),!1}throw Error(S(435,n.tag))}return uo(t,a,l),Rc(),!1}if(Y)return e=Ht.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==Mo&&(t=Error(S(422),{cause:a}),Xi(we(t,n)))):(a!==Mo&&(e=Error(S(423),{cause:a}),Xi(we(e,n))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,a=we(a,n),l=Xo(t.stateNode,a,l),Fr(t,l),vt!==4&&(vt=2)),!1;var i=Error(S(520),{cause:a});if(i=we(i,n),Hi===null?Hi=[i]:Hi.push(i),vt!==4&&(vt=2),e===null)return!0;a=we(a,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=l&-l,n.lanes|=t,t=Xo(n.stateNode,a,t),Fr(n,t),!1;case 1:if(e=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Jn===null||!Jn.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=Zh(l),Wh(l,t,n,a),Fr(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var lf=Error(S(461)),xt=!1;function zt(t,e,n,a){e.child=t===null?rh(e,null,n,a):Oa(e,t.child,n,a)}function gm(t,e,n,a,l){n=n.render;var i=e.ref;if("ref"in a){var u={};for(var c in a)c!=="ref"&&(u[c]=a[c])}else u=a;return wa(e),a=Zs(t,e,n,u,i,l),c=Ws(),t!==null&&!xt?(Ks(t,e,l),bn(t,e,l)):(Y&&c&&Zc(e),e.flags|=1,zt(t,e,a,l),e.child)}function ym(t,e,n,a,l){if(t===null){var i=n.type;return typeof i=="function"&&!Hs(i)&&i.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=i,Kh(t,e,i,a,l)):(t=Ju(n.type,null,a,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!cf(t,l)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:Gi,n(u,a)&&t.ref===e.ref)return bn(t,e,l)}return e.flags|=1,t=mn(i,a),t.ref=e.ref,t.return=e,e.child=t}function Kh(t,e,n,a,l){if(t!==null){var i=t.memoizedProps;if(Gi(i,a)&&t.ref===e.ref)if(xt=!1,e.pendingProps=a=i,cf(t,l))(t.flags&131072)!==0&&(xt=!0);else return e.lanes=t.lanes,bn(t,e,l)}return Qo(t,e,n,a,l)}function Jh(t,e,n,a){var l=a.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,t!==null){for(a=e.child=t.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,e.child=null;return bm(t,e,i,n,a)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Pu(e,i!==null?i.cachePool:null),i!==null?cm(e,i):qo(),fh(e);else return a=e.lanes=536870912,bm(t,e,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(Pu(e,i.cachePool),cm(e,i),Kn(),e.memoizedState=null):(t!==null&&Pu(e,null),qo(),Kn());return zt(t,e,l,n),e.child}function Ri(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function bm(t,e,n,a,l){var i=Ys();return i=i===null?null:{parent:Tt._currentValue,pool:i},e.memoizedState={baseLanes:n,cachePool:i},t!==null&&Pu(e,null),qo(),fh(e),t!==null&&Na(t,e,a,!0),e.childLanes=l,null}function ec(t,e){return e=$c({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Sm(t,e,n){return Oa(e,t.child,null,n),t=ec(e,e.pendingProps),t.flags|=2,oe(e),e.memoizedState=null,t}function uy(t,e,n){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Y){if(a.mode==="hidden")return t=ec(e,a),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ri(null,t);if(jo(e),(t=st)?(t=Jp(t,Ee),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ta!==null?{id:Fe,overflow:Pe}:null,retryLane:536870912,hydrationErrors:null},n=eh(t),n.return=e,e.child=n,Dt=e,st=null)):t=null,t===null)throw ea(e);return e.lanes=536870912,null}return ec(e,a)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(jo(e),l)if(e.flags&256)e.flags&=-257,e=Sm(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(S(558));else if(xt||Na(t,e,n,!1),l=(n&t.childLanes)!==0,xt||l){if(na.current===null){if(a=it,a!==null&&(u=N0(a,n),u!==0&&u!==i.retryLane))throw i.retryLane=u,Ba(t,u),ee(a,t,u),lf;Rc()}e=Sm(t,e,n)}else t=i.treeContext,st=Oe(u.nextSibling),Dt=e,Y=!0,Xn=null,Ee=!1,t!==null&&ah(e,t),e=ec(e,a),e.flags|=134221824;return e}return t=mn(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function $a(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(S(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Qo(t,e,n,a,l){return wa(e),n=Zs(t,e,n,a,void 0,l),a=Ws(),t!==null&&!xt?(Ks(t,e,l),bn(t,e,l)):(Y&&a&&Zc(e),e.flags|=1,zt(t,e,n,l),e.child)}function Um(t,e,n,a,l,i){return wa(e),e.updateQueue=null,n=mh(e,a,n,l),dh(t),a=Ws(),t!==null&&!xt?(Ks(t,e,i),bn(t,e,i)):(Y&&a&&Zc(e),e.flags|=1,zt(t,e,n,i),e.child)}function Tm(t,e,n,a,l){if(wa(e),e.stateNode===null){var i=sl,u=n.contextType;typeof u=="object"&&u!==null&&(i=It(u)),i=new n(a,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Vo,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=a,i.state=e.memoizedState,i.refs={},Gs(e),u=n.contextType,i.context=typeof u=="object"&&u!==null?It(u):sl,i.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&($r(e,n,u,a),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Vo.enqueueReplaceState(i,i.state,null),Mi(e,a,i,l),_i(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(t===null){i=e.stateNode;var c=e.memoizedProps,r=Da(n,c);i.props=r;var o=i.context,s=n.contextType;u=sl,typeof s=="object"&&s!==null&&(u=It(s));var p=n.getDerivedStateFromProps;s=typeof p=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,s||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||o!==u)&&pm(e,i,a,u),Bn=!1;var f=e.memoizedState;i.state=f,Mi(e,a,i,l),_i(),o=e.memoizedState,c||f!==o||Bn?(typeof p=="function"&&($r(e,n,p,a),o=e.memoizedState),(r=Bn||hm(e,n,r,a,f,o,u))?(s||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=o),i.props=a,i.state=o,i.context=u,a=r):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{i=e.stateNode,ko(t,e),u=e.memoizedProps,s=Da(n,u),i.props=s,p=e.pendingProps,f=i.context,o=n.contextType,r=sl,typeof o=="object"&&o!==null&&(r=It(o)),c=n.getDerivedStateFromProps,(o=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==p||f!==r)&&pm(e,i,a,r),Bn=!1,f=e.memoizedState,i.state=f,Mi(e,a,i,l),_i();var v=e.memoizedState;u!==p||f!==v||Bn||t!==null&&t.dependencies!==null&&Sc(t.dependencies)?(typeof c=="function"&&($r(e,n,c,a),v=e.memoizedState),(s=Bn||hm(e,n,s,a,f,v,r)||t!==null&&t.dependencies!==null&&Sc(t.dependencies))?(o||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,v,r),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,v,r)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=v),i.props=a,i.state=v,i.context=r,a=s):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),a=!1)}return i=a,$a(t,e),a=(e.flags&128)!==0,i||a?(i=e.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&a?(e.child=Oa(e,t.child,null,l),e.child=Oa(e,null,n,l)):zt(t,e,n,l),e.memoizedState=i.state,t=e.child):t=bn(t,e,l),t}function xm(t,e,n,a){return za(),e.flags|=256,zt(t,e,n,a),e.child}var Zo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Wo(t){return{baseLanes:t,cachePool:ih()}}function Ko(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=fe),t}function Fh(t,e,n){var a=e.pendingProps,l=!1,i=(e.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(Bt.current&2)!==0),u&&(l=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,t===null){if(Y){if(l?Wn(e):Kn(),(t=st)?(t=Jp(t,Ee),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ta!==null?{id:Fe,overflow:Pe}:null,retryLane:536870912,hydrationErrors:null},n=eh(t),n.return=e,e.child=n,Dt=e,st=null)):t=null,t===null)throw ea(e);return bf(t)?e.lanes=32:e.lanes=536870912,null}return i=a.children,a=a.fallback,l?(Kn(),l=e.mode,i=$c({mode:"hidden",children:i},l),a=Ua(a,l,n,null),i.return=e,a.return=e,i.sibling=a,e.child=i,a=e.child,a.memoizedState=Wo(n),a.childLanes=Ko(t,u,n),e.memoizedState=Zo,Ri(null,a)):(Wn(e),uf(e,i))}var c=t.memoizedState;if(c!==null){var r=c.dehydrated;if(r!==null)return cy(t,e,i,u,a,r,c,n)}return l?(Kn(),l=a.fallback,i=e.mode,c=t.child,r=c.sibling,a=mn(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,r!==null?l=mn(r,l):(l=Ua(l,i,n,null),l.flags|=2),l.return=e,a.return=e,a.sibling=l,e.child=a,Ri(null,a),a=e.child,l=t.child.memoizedState,l===null?l=Wo(n):(i=l.cachePool,i!==null?(c=Tt._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=ih(),l={baseLanes:l.baseLanes|n,cachePool:i}),a.memoizedState=l,a.childLanes=Ko(t,u,n),e.memoizedState=Zo,Ri(t.child,a)):(Wn(e),n=t.child,t=n.sibling,n=mn(n,{mode:"visible",children:a.children}),n.return=e,n.sibling=null,t!==null&&(u=e.deletions,u===null?(e.deletions=[t],e.flags|=16):u.push(t)),e.child=n,e.memoizedState=null,n)}function uf(t,e){return e=$c({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function $c(t,e){return t=te(22,t,null,e),t.lanes=0,t}function Bu(t,e,n){return Oa(e,t.child,null,n),t=uf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function cy(t,e,n,a,l,i,u,c){if(n)return e.flags&256?(Wn(e),e.flags&=-257,Bu(t,e,c)):e.memoizedState!==null?(Kn(),e.child=t.child,e.flags|=128,null):(Kn(),i=l.fallback,u=e.mode,l=$c({mode:"visible",children:l.children},u),i=Ua(i,u,c,null),i.flags|=2,l.return=e,i.return=e,l.sibling=i,e.child=l,Oa(e,t.child,null,c),l=e.child,l.memoizedState=Wo(c),l.childLanes=Ko(t,a,c),e.memoizedState=Zo,Ri(null,l));if(Wn(e),bf(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var r=a.dgst;return a=r,a!==""&&(l=Error(S(419)),l.stack="",l.digest=a,Xi({value:l,source:null,stack:null})),Bu(t,e,c)}if(xt||Na(t,e,c,!1),a=(c&t.childLanes)!==0,xt||a){if(na.current!==null)return Bu(t,e,c);if(a=it,a!==null&&(l=N0(a,c),l!==0&&l!==u.retryLane))throw u.retryLane=l,Ba(t,l),ee(a,t,l),lf;return Ss(i)||Rc(),Bu(t,e,c)}return Ss(i)?(e.flags|=192,e.child=t.child,null):(t=u.treeContext,st=Oe(i.nextSibling),Dt=e,Y=!0,Xn=null,Ee=!1,t!==null&&ah(e,t),e=uf(e,l.children),e.flags|=134221824,e)}function Am(t,e,n){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),Fu(t.return,e,n)}function zm(t){for(var e=null;t!==null;){var n=t.alternate;n!==null&&xc(n)===null&&(e=t),t=t.sibling}return e}function ku(t,e,n,a,l,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=n,u.tailMode=l,u.treeForkCount=i)}function to(t){var e=t.child;for(t.child=null;e!==null;){var n=e.sibling;e.sibling=t.child,t.child=e,e=n}}function Jo(t,e,n){var a=e.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var u=Bt.current;if(e.flags&128)return Zi(e,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,e.flags|=128):u&=1,Zi(e,u),l==="backwards"&&t!==null?(to(t),zt(t,e,a,n),to(t)):zt(t,e,a,n),a=Y?Vi:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Am(t,n,e);else if(t.tag===19)Am(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":n=zm(e.child),n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null,to(e)),ku(e,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(n=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&xc(t)===null){e.child=l;break}t=l.sibling,l.sibling=n,n=l,l=t}ku(e,!0,n,null,i,a);break;case"together":ku(e,!1,null,null,void 0,a);break;case"independent":e.memoizedState=null;break;default:n=zm(e.child),n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null),ku(e,!1,l,n,i,a)}return e.child}function Nm(t,e,n){var a=e.pendingProps;return jn(e,e.type,a.value),zt(t,e,a.children,n),e.child}function bn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),la|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Na(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(S(153));if(e.child!==null){for(t=e.child,n=mn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=mn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function cf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Sc(t)))}function ry(t,e,n){switch(e.tag){case 3:dc(e,e.stateNode.containerInfo),jn(e,Tt,t.memoizedState.cache),za();break;case 27:case 5:xo(e);break;case 4:dc(e,e.stateNode.containerInfo);break;case 10:jn(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,jo(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return Wn(e),e.flags|=128,null;a=Na(t,e,n,!1);var l=e.child.childLanes;return a||(n&l)!==0?Fh(t,e,n):(Wn(e),t=bn(t,e,n),t!==null?t.sibling:null)}Wn(e);break;case 19:if(e.flags&128)return Jo(t,e,n);if(l=(t.flags&128)!==0,a=(n&e.childLanes)!==0,a||(Na(t,e,n,!1),a=(n&e.childLanes)!==0),l){if(a)return Jo(t,e,n);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Zi(e,Bt.current),a)break;return null;case 22:return e.lanes=0,Jh(t,e,n,e.pendingProps);case 24:jn(e,Tt,t.memoizedState.cache)}return bn(t,e,n)}function Ph(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)xt=!0;else{if(!cf(t,n)&&(e.flags&128)===0)return xt=!1,ry(t,e,n);xt=(t.flags&131072)!==0}else xt=!1,Y&&(e.flags&1048576)!==0&&nh(e,Vi,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=va(e.elementType),e.type=t,typeof t=="function")Hs(t)?(a=Da(t,a),e.tag=1,e=Tm(null,e,t,a,n)):(e.tag=0,e=Qo(null,e,t,a,n));else{if(t!=null){var l=t.$$typeof;if(l===zs){e.tag=11,e=gm(null,e,t,a,n);break t}else if(l===Ns){e.tag=14,e=ym(null,e,t,a,n);break t}else if(l===Ke){e.tag=10,e.type=t,e=Nm(null,e,n);break t}}throw e=Uo(t)||t,Error(S(306,e,""))}}return e;case 0:return Qo(t,e,e.type,e.pendingProps,n);case 1:return a=e.type,l=Da(a,e.pendingProps),Tm(t,e,a,l,n);case 3:t:{if(dc(e,e.stateNode.containerInfo),t===null)throw Error(S(387));a=e.pendingProps;var i=e.memoizedState;l=i.element,ko(t,e),Mi(e,a,null,n);var u=e.memoizedState;if(a=u.cache,jn(e,Tt,a),a!==i.cache&&Ro(e,[Tt],n,!0),_i(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=xm(t,e,a,n);break t}else if(a!==l){l=we(Error(S(424)),e),Xi(l),e=xm(t,e,a,n);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,st=Oe(t.firstChild),Dt=e,Y=!0,Xn=null,Ee=!0,n=rh(e,null,a,n),e.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(za(),a===l){e=bn(t,e,n);break t}zt(t,e,a,n)}e=e.child}return e;case 26:return $a(t,e),t===null?(n=$m(e.type,null,e.pendingProps,null))?e.memoizedState=n:Y||(e.stateNode=Yp(e.type,e.pendingProps,Vn.current,e)):e.memoizedState=$m(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return xo(e),t===null&&Y&&(a=e.stateNode=Fp(e.type,e.pendingProps,Vn.current),Dt=e,Ee=!0,l=st,ua(e.type)?(Us=l,st=Oe(a.firstChild)):st=l),zt(t,e,e.pendingProps.children,n),$a(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Y&&((l=a=st)&&(a=t2(a,e.type,e.pendingProps,Ee),a!==null?(e.stateNode=a,Dt=e,st=Oe(a.firstChild),Ee=!1,l=!0):l=!1),l||ea(e)),xo(e),l=e.type,i=e.pendingProps,u=t!==null?t.memoizedProps:null,a=i.children,gs(l,i)?a=null:u!==null&&gs(l,u)&&(e.flags|=32),e.memoizedState!==null&&(l=Zs(t,e,F1,null,null,n),Il._currentValue=l),$a(t,e),zt(t,e,a,n),e.child;case 6:return t===null&&Y&&((t=n=st)&&(n=e2(n,e.pendingProps,Ee),n!==null?(e.stateNode=n,Dt=e,st=null,t=!0):t=!1),t||ea(e)),null;case 13:return Fh(t,e,n);case 4:return dc(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=Oa(e,null,a,n):zt(t,e,a,n),e.child;case 11:return gm(t,e,e.type,e.pendingProps,n);case 7:return a=e.pendingProps,$a(t,e),zt(t,e,a,n),e.child;case 8:return zt(t,e,e.pendingProps.children,n),e.child;case 12:return zt(t,e,e.pendingProps.children,n),e.child;case 10:return Nm(t,e,n);case 9:return l=e.type._context,a=e.pendingProps.children,wa(e),l=It(l),a=a(l),e.flags|=1,zt(t,e,a,n),e.child;case 14:return ym(t,e,e.type,e.pendingProps,n);case 15:return Kh(t,e,e.type,e.pendingProps,n);case 19:return Jo(t,e,n);case 31:return uy(t,e,n);case 22:return Jh(t,e,n,e.pendingProps);case 24:return wa(e),a=It(Tt),t===null?(l=Ys(),l===null&&(l=it,i=js(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),e.memoizedState={parent:a,cache:l},Gs(e),jn(e,Tt,l)):((t.lanes&n)!==0&&(ko(t,e),Mi(e,null,null,n),_i()),l=t.memoizedState,i=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),jn(e,Tt,a)):(a=i.cache,jn(e,Tt,a),a!==l.cache&&Ro(e,[Tt],n,!0))),zt(t,e,e.pendingProps.children,n),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=e.pendingProps,a.name!=null&&a.name!=="auto"?e.flags|=t===null?18882560:18874368:Y&&Zc(e),t!==null&&t.memoizedProps.name!==a.name?e.flags|=4194816:$a(t,e),zt(t,e,a.children,n),e.child;case 29:throw e.pendingProps}throw Error(S(156,e.tag))}function sn(t){t.flags|=4}function eo(t,e,n,a,l){var i;if((i=(t.mode&32)!==0)&&(i=n===null?n0(e,a):n0(e,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),i){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(wp())t.flags|=8192;else throw xa=Uc,Ls}else t.flags&=-16777217}function wm(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!ev(e))if(wp())t.flags|=8192;else throw xa=Uc,Ls}function Hu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?x0():536870912,t.lanes|=e,El|=e)}function yi(t,e){if(!Y)switch(t.tailMode){case"visible":break;case"collapsed":for(var n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null;break;default:for(e=t.tail,n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null}}function ot(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,a=0;if(e)for(var l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=a,t.childLanes=n,e}function oy(t,e,n){var a=e.pendingProps;switch(qs(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ot(e),null;case 1:return ot(e),null;case 3:return n=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),hn(Tt),Al(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Fa(e)?sn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Jr())),ot(e),null;case 26:var l=e.type,i=e.memoizedState;return t===null?(sn(e),i!==null?(ot(e),wm(e,i)):(ot(e),eo(e,l,null,a,n))):i?i!==t.memoizedState?(sn(e),ot(e),wm(e,i)):(ot(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&sn(e),ot(e),eo(e,l,t,a,n)),null;case 27:if(mc(e),n=Vn.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&sn(e);else{if(!a){if(e.stateNode===null)throw Error(S(166));return ot(e),e.subtreeFlags&=-33554433,null}t=$e.current,Fa(e)?tm(e,t):(t=Fp(l,a,n),e.stateNode=t,sn(e))}return ot(e),e.subtreeFlags&=-33554433,null;case 5:if(mc(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&sn(e);else{if(!a){if(e.stateNode===null)throw Error(S(166));return ot(e),e.subtreeFlags&=-33554433,null}if(i=$e.current,Fa(e))tm(e,i);else{var u=Fi(Vn.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(l,{is:a.is}):u.createElement(l)}}i[Mt]=e,i[ae]=a;t:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break t;for(;u.sibling===null;){if(u.return===null||u.return===e)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=i;t:switch(kt(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&sn(e)}}return ot(e),e.subtreeFlags&=-33554433,eo(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&sn(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(S(166));if(t=Vn.current,Fa(e)){if(t=e.stateNode,n=e.memoizedProps,a=null,l=Dt,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}t[Mt]=e,t=!!(t.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||qp(t.nodeValue,n)),t||ea(e,!0)}else t=Fi(t).createTextNode(a),t[Mt]=e,e.stateNode=t}return ot(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(a=Fa(e),n!==null){if(t===null){if(!a)throw Error(S(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(557));t[Mt]=e}else za(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ot(e),t=!1}else n=Jr(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(oe(e),e):(oe(e),null);if((e.flags&128)!==0)throw Error(S(558))}return ot(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Fa(e),a!==null&&a.dehydrated!==null){if(t===null){if(!l)throw Error(S(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(S(317));l[Mt]=e}else za(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ot(e),l=!1}else l=Jr(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(oe(e),e):(oe(e),null)}return oe(e),(e.flags&128)!==0?(e.lanes=n,e):(n=a!==null,t=t!==null&&t.memoizedState!==null,n&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Hu(e,e.updateQueue),ot(e),null);case 4:return Al(),t===null&&vf(e.stateNode.containerInfo),e.flags|=67108864,ot(e),null;case 10:return hn(e.type),ot(e),null;case 19:if(Xs(e),a=e.memoizedState,a===null)return ot(e),null;if(l=(e.flags&128)!==0,i=a.rendering,i===null)if(l)yi(a,!1);else{if(vt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=xc(t),i!==null){for(e.flags|=128,yi(a,!1),t=i.updateQueue,e.updateQueue=t,Hu(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)th(n,t),n=n.sibling;return Zi(e,Bt.current&1|2),Y&&fn(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&de()>Mc&&(e.flags|=128,l=!0,yi(a,!1),e.lanes=4194304)}else{if(!l)if(t=xc(i),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Hu(e,t),yi(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!Y)return ot(e),null}else 2*de()-a.renderingStartTime>Mc&&n!==536870912&&(e.flags|=128,l=!0,yi(a,!1),e.lanes=4194304);a.isBackwards?(i.sibling=e.child,e.child=i):(t=a.last,t!==null?t.sibling=i:e.child=i,a.last=i)}if(a.tail!==null){t=a.tail;t:{for(n=t;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return a.rendering=t,a.tail=t.sibling,a.renderingStartTime=de(),t.sibling=null,i=Bt.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||Y?Zi(e,i):(n=i,ft(Ht,e),ft(Bt,n),Vt===null&&(Vt=e)),Y&&fn(e,a.treeForkCount),t}return ot(e),null;case 22:case 23:return oe(e),Vs(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(n&536870912)!==0&&(e.flags&128)===0&&(ot(e),e.subtreeFlags&6&&(e.flags|=8192)):ot(e),n=e.updateQueue,n!==null&&Hu(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(e.flags|=2048),t!==null&&Rt(Ta),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),hn(Tt),ot(e),null;case 25:return null;case 30:return e.flags|=33554432,ot(e),null}throw Error(S(156,e.tag))}function sy(t,e){switch(qs(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return hn(Tt),Al(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return mc(e),null;case 31:if(e.memoizedState!==null){if(oe(e),e.alternate===null)throw Error(S(340));za()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(oe(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(S(340));za()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Xs(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Al(),null;case 10:return hn(e.type),null;case 22:case 23:return oe(e),Vs(),t!==null&&Rt(Ta),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return hn(Tt),null;case 25:return null;default:return null}}function $h(t,e){switch(qs(e),e.tag){case 3:hn(Tt),Al();break;case 26:case 27:case 5:mc(e);break;case 4:Al();break;case 31:e.memoizedState!==null&&oe(e);break;case 13:oe(e);break;case 19:Xs(e);break;case 10:hn(e.type);break;case 22:case 23:oe(e),Vs(),t!==null&&Rt(Ta);break;case 24:hn(Tt)}}function su(t,e){try{var n=e.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&t)===t){a=void 0;var i=n.create,u=n.inst;a=i(),u.destroy=a}n=n.next}while(n!==l)}}catch(c){et(e,e.return,c)}}function aa(t,e,n){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&t)===t){var u=a.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,l=e;var r=n,o=c;try{o()}catch(s){et(l,r,s)}}}a=a.next}while(a!==i)}}catch(s){et(e,e.return,s)}}function tp(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{sh(e,n)}catch(a){et(t,t.return,a)}}}function ep(t,e,n){n.props=Da(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(a){et(t,e,a)}}function Ze(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:var l=t.stateNode,i=vn(t.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Xp(i)),a=l.ref;break;case 7:if(t.stateNode===null){var u=new ge(t);ne(t.child,!1,Py,u,void 0,void 0),t.stateNode=u}a=t.stateNode;break;default:a=t.stateNode}typeof n=="function"?t.refCleanup=n(a):n.current=a}}catch(c){et(t,e,c)}}function _t(t,e){var n=t.ref,a=t.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){et(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){et(t,e,l)}else n.current=null}function Ec(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var n=0;n<e.length;n++)Kp(t.stateNode,e[n])}function Em(t){for(var e=t.return;e!==null&&(of(e)&&Kp(t.stateNode,e.stateNode),!rf(e));)e=e.return}function Bi(t){for(var e=t.return;e!==null&&(of(e)&&$y(t.stateNode,e.stateNode),!rf(e));)e=e.return}function rf(t){return t.tag===5||t.tag===3||t.tag===27}function of(t){return t&&t.tag===7&&t.stateNode!==null}function Fo(t){var e=t.type,n=t.memoizedProps,a=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break t;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){et(t,t.return,l)}}function no(t,e,n){try{var a=t.stateNode;Iy(a,t.type,n,e),a[ae]=e}catch(l){et(t,t.return,l)}}function np(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ua(t.type)||t.tag===4}function ao(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||np(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ua(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Po(t,e,n,a){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(l),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Je)),Ec(t,a),Q=!0;else if(l!==4&&(l===27&&(Ec(t,a),a=null,ua(t.type)&&(n=t.stateNode,e=null)),t=t.child,t!==null))for(Po(t,e,n,a),t=t.sibling;t!==null;)Po(t,e,n,a),t=t.sibling}function Oc(t,e,n,a){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?n.insertBefore(l,e):n.appendChild(l),Ec(t,a),Q=!0;else if(l!==4&&(l===27&&(Ec(t,a),a=null,ua(t.type)&&(n=t.stateNode)),t=t.child,t!==null))for(Oc(t,e,n,a),t=t.sibling;t!==null;)Oc(t,e,n,a),t=t.sibling}function ap(t){var e=t.stateNode,n=t.memoizedProps;try{for(var a=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);kt(e,a,n),e[Mt]=t,e[ae]=n}catch(i){et(t,t.return,i)}}var Cc=!1,se=null;function Om(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Cc=!0)}var We=null;function Cm(){var t=We;return We=null,t}var $t=0;function jl(t,e,n,a,l){return $t=0,lp(t.child,e,n,a,l)}function lp(t,e,n,a,l){for(var i=!1;t!==null;){if(t.tag===5){var u=t.stateNode;if(a!==null){var c=ys(u);a.push(c),c.view&&(i=!0)}else i||ys(u).view&&(i=!0);Cc=!0,Lp(u,$t===0?e:e+"_"+$t,n),$t++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||lp(t.child,e,n,a,l)&&(i=!0));t=t.sibling}return i}function en(t,e){for(;t!==null;)t.tag===5?Gp(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||en(t.child,e)),t=t.sibling}function nc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(nc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(S(544));var n=e.name;e=Tn(e.default,e.share),e!=="none"&&(jl(t,n,e,null,!1)||en(t.child,!1))}t=t.sibling}}function $o(t,e){if(t.tag===30){var n=t.stateNode,a=t.memoizedProps,l=vn(a,n),i=Tn(a.default,n.paired?a.share:a.enter);i!=="none"?jl(t,l,i,null,!1)?(nc(t),n.paired||e||Ol(t,a.onEnter)):en(t.child,!1):nc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)$o(t,e),t=t.sibling;else nc(t)}function ts(t){if(se!==null&&se.size!==0){var e=se;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=e.get(a);if(l!==void 0){var i=Tn(n.default,n.share);if(i!=="none"&&(jl(t,a,i,null,!1)?(i=t.stateNode,l.paired=i,i.paired=l,Ol(t,n.onShare)):en(t.child,!1)),e.delete(a),e.size===0)break}}}ts(t)}t=t.sibling}}}function es(t){if(t.tag===30){var e=t.memoizedProps,n=vn(e,t.stateNode),a=se!==null?se.get(n):void 0,l=Tn(e.default,a!==void 0?e.share:e.exit);l!=="none"&&(jl(t,n,l,null,!1)?a!==void 0?(l=t.stateNode,a.paired=l,l.paired=a,se.delete(n),Ol(t,e.onShare)):Ol(t,e.onExit):en(t.child,!1)),se!==null&&ts(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)es(t),t=t.sibling;else se!==null&&ts(t)}function ip(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,n=vn(e,t.stateNode);e=Tn(e.default,e.update),t.flags&=-5,e!=="none"&&jl(t,n,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&ip(t);t=t.sibling}}function ns(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,en(t.child,!1))}ns(t)}t=t.sibling}}function ac(t){if(t.tag===30)t.stateNode.paired=null,en(t.child,!1),ns(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ac(t),t=t.sibling;else ns(t)}function up(t){for(t=t.child;t!==null;)t.tag===30?en(t.child,!1):(t.subtreeFlags&33554432)!==0&&up(t),t=t.sibling}function sf(t,e,n,a,l,i,u){for(var c=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null&&$t<i.length){var o=i[$t],s=ys(r);(o.view||s.view)&&(c=!0);var p;if(p=(t.flags&4)===0)if(s.clip)p=!0;else{p=o.rect;var f=s.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(t.flags|=4),s.abs?s=!o.abs:(o=o.rect,s=s.rect,s=o.height!==s.height||o.width!==s.width),s&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Lp(r,$t===0?n:n+"_"+$t,l),c&&(t.flags&4)!==0||(We===null&&(We=[]),We.push(r,$t===0?a:a+"_"+$t,e.memoizedProps)),$t++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u?t.flags|=e.flags&32:sf(t,e.child,n,a,l,i,u)&&(c=!0));e=e.sibling}return c}function cp(t,e){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=t.stateNode,l=vn(n,a),i=Tn(n.default,n.update);if(e){a=a.clones;var u=a===null?null:a.map(jy)}else u=t.memoizedState,t.memoizedState=null;a=t;var c=t.child;$t=0,l=sf(a,c,l,l,i,u,!1),(t.flags&4)!==0&&l&&(e||Ol(t,n.onUpdate))}else(t.subtreeFlags&33554432)!==0&&cp(t,e);t=t.sibling}}var Et=!1,F=!1,Ve=!1,lo=!1,Dm=typeof WeakSet=="function"?WeakSet:Set,Ot=null,Xe=!1,Ni=!1,Dc=!1,as=!1;function fy(t,e,n){if(t=t.containerInfo,ps=Rl,t=Q0(t),Rs(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break t}var c=0,r=-1,o=-1,s=0,p=0,f=t,v=null;e:for(;;){for(var b;f!==a||i!==0&&f.nodeType!==3||(r=c+i),f!==u||l!==0&&f.nodeType!==3||(o=c+l),f.nodeType===3&&(c+=f.nodeValue.length),(b=f.firstChild)!==null;)v=f,f=b;for(;;){if(f===t)break e;if(v===a&&++s===i&&(r=c),v===u&&++p===l&&(o=c),(b=f.nextSibling)!==null)break;f=v,v=f.parentNode}f=b}a=r===-1||o===-1?null:{start:r,end:o}}else a=null}a=a||{start:0,end:0}}else a=null;for(vs={focusedElem:t,selectionRange:a},Rl=!1,n=(n&335544064)===n,Ot=e,e=n?9270:1024;Ot!==null;){if(t=Ot,n&&(a=t.deletions,a!==null))for(i=0;i<a.length;i++)n&&es(a[i]);if(t.alternate===null&&(t.flags&2)!==0)n&&Om(t),qu(n);else{if(t.tag===22){if(a=t.alternate,t.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&es(a),qu(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Om(t),qu(n);continue}}a=t.child,(t.subtreeFlags&e)!==0&&a!==null?(a.return=t,Ot=a):(n&&ip(t),qu(n))}}se=null}function qu(t){for(;Ot!==null;){var e=Ot,n=t,a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var i=e.stateNode;try{var u=Da(e.type,l);n=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){et(e,e.return,c)}}break;case 3:if((l&1024)!==0){if(a=e.stateNode.containerInfo,n=a.nodeType,n===9)bs(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":bs(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=vn(a.memoizedProps,a.stateNode),l=e.memoizedProps,l=Tn(l.default,l.update),l!=="none"&&jl(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(S(163))}if(a=e.sibling,a!==null){a.return=e.return,Ot=a;break}Ot=e.return}}function rp(t,e,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Qe(t,n),a&4&&su(5,n);break;case 1:if(Qe(t,n),a&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(u){et(n,n.return,u)}else{var l=Da(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(u){et(n,n.return,u)}}a&64&&tp(n),a&512&&Ze(n,n.return);break;case 3:if(Qe(t,n),a&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{sh(t,e)}catch(u){et(n,n.return,u)}}break;case 27:e===null&&a&4&&ap(n);case 26:case 5:Qe(t,n),e===null&&a&4&&Fo(n),a&512&&Ze(n,n.return);break;case 12:Qe(t,n);break;case 31:Qe(t,n),a&4&&dp(t,n);break;case 13:Qe(t,n),a&4&&mp(t,n),a&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=xy.bind(null,n),n2(t,n))));break;case 22:if(a=n.memoizedState!==null||Et,!a){var i=e!==null&&e.memoizedState!==null||F;e=Et,l=F,Et=a,(F=i)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Me(t,n,a)):Qe(t,n),Et=e,F=l}break;case 30:Qe(t,n),a&512&&Ze(n,n.return);break;case 7:a&512&&Ze(n,n.return);default:Qe(t,n)}}function ls(t,e){for(t=t.child;t!==null;)op(t,e),t=t.sibling}function op(t,e){switch(t.tag){case 5:case 26:try{var n=t.stateNode;if(e){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=t.stateNode,i=t.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(r){et(t,t.return,r)}is(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Q=!0}catch(r){et(t,t.return,r)}break;case 18:try{var c=t.stateNode;e?Zm(c,!0):Zm(t.stateNode,!1)}catch(r){et(t,t.return,r)}break;case 22:case 23:t.memoizedState===null&&ls(t,e);break;default:ls(t,e)}}function is(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var n=t,a=e;switch(n.tag){case 4:op(n,a);break t;case 22:n.memoizedState===null&&is(n,a);break t;default:is(n,a)}}t=t.sibling}}function sp(t){var e=t.alternate;e!==null&&(t.alternate=null,sp(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Yc(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var mt=null,Ft=!1;function _e(t,e,n){for(n=n.child;n!==null;)fp(t,e,n),n=n.sibling}function fp(t,e,n){if(me&&typeof me.onCommitFiberUnmount=="function")try{me.onCommitFiberUnmount(au,n)}catch{}switch(n.tag){case 26:F||_t(n,e),_e(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!F&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:F||_t(n,e),Bi(n);var a=mt,l=Ft;ua(n.type)&&(mt=n.stateNode,Ft=!1),_e(t,e,n),Pp(n.stateNode,n.type,n.memoizedProps),mt=a,Ft=l;break;case 5:F||_t(n,e),Bi(n);case 6:if(n.tag===6&&Bi(n),a=mt,l=Ft,mt=null,_e(t,e,n),mt=a,Ft=l,mt!==null)if(Ft)try{(mt.nodeType===9?mt.body:mt.nodeName==="HTML"?mt.ownerDocument.body:mt).removeChild(n.stateNode),Q=!0}catch(i){et(n,e,i)}else try{mt.removeChild(n.stateNode),Q=!0}catch(i){et(n,e,i)}break;case 18:mt!==null&&(Ft?(t=mt,Qm(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Bl(t)):Qm(mt,n.stateNode));break;case 4:a=mt,l=Ft,mt=n.stateNode.containerInfo,Ft=!0,_e(t,e,n),mt=a,Ft=l;break;case 0:case 11:case 14:case 15:aa(2,n,e),F||aa(4,n,e),_e(t,e,n);break;case 1:F||(_t(n,e),a=n.stateNode,typeof a.componentWillUnmount=="function"&&ep(n,e,a)),_e(t,e,n);break;case 21:_e(t,e,n);break;case 22:F=(a=F)||n.memoizedState!==null,_e(t,e,n),F=a;break;case 30:_t(n,e),_e(t,e,n);break;case 7:F||_t(n,e),_e(t,e,n);break;default:_e(t,e,n)}}function dp(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Bl(t)}catch(n){et(e,e.return,n)}}}function mp(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Bl(t)}catch(n){et(e,e.return,n)}}function dy(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Dm),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Dm),e;default:throw Error(S(435,t.tag))}}function ju(t,e){var n=dy(t);e.forEach(function(a){if(!n.has(a)){n.add(a);var l=Ay.bind(null,t,a);a.then(l,l)}})}function Zt(t,e,n){var a=e.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],u=t,c=e,r=c;t:for(;r!==null;){switch(r.tag){case 27:if(ua(r.type)){mt=r.stateNode,Ft=!1;break t}break;case 5:mt=r.stateNode,Ft=!1;break t;case 3:case 4:mt=r.stateNode.containerInfo,Ft=!0;break t}r=r.return}if(mt===null)throw Error(S(160));fp(u,c,i),mt=null,Ft=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)hp(e,t,n),e=e.sibling}var Ie=null;function hp(t,e,n){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=t.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}Zt(e,t,n),Wt(t),l&4&&(aa(3,t,t.return),su(3,t),aa(5,t,t.return));break;case 1:Zt(e,t,n),Wt(t),l&512&&(F||a===null||_t(a,a.return)),l&64&&Et&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?e:n.concat(e))));break;case 26:if(i=Ie,Zt(e,t,n),Wt(t),l&512&&(F||a===null||_t(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null)if(Et)t.stateNode=Yp(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,n=t.memoizedProps,l=i.ownerDocument||i;e:switch(e){case"title":a=l.getElementsByTagName("title")[0],(!a||a[uu]||a[Mt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(e),l.head.insertBefore(a,l.querySelector("head > title"))),kt(a,e,n),a[Mt]=t,Ct(a),e=a;break t;case"link":if(i=e0("link","href",l).get(e+(n.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(u,1);break e}}a=l.createElement(e),kt(a,e,n),l.head.appendChild(a);break;case"meta":if(i=e0("meta","content",l).get(e+(n.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(u,1);break e}}a=l.createElement(e),kt(a,e,n),l.head.appendChild(a);break;default:throw Error(S(468,e))}a[Mt]=t,Ct(a),e=a}t.stateNode=e}else Et||Ts(i,t.type,t.stateNode);else t.stateNode=t0(i,n,t.memoizedProps);else l!==n?(l===null?(e=a.stateNode,e===null||F||e.parentNode.removeChild(e)):l.count--,n===null?Et||Ts(i,t.type,t.stateNode):t0(i,n,t.memoizedProps)):n===null&&t.stateNode!==null&&no(t,t.memoizedProps,a.memoizedProps);break;case 27:Zt(e,t,n),Wt(t),l&512&&(F||a===null||_t(a,a.return)),a!==null&&l&4&&no(t,t.memoizedProps,a.memoizedProps);break;case 5:if(i=Ve,Ve=!1,Zt(e,t,n),Ve=i,Wt(t),l&512&&(F||a===null||_t(a,a.return)),t.flags&32){e=t.stateNode;try{Nl(e,""),Q=!0}catch(s){et(t,t.return,s)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,no(t,e,a!==null?a.memoizedProps:e)),l&1024&&(lo=!0);break;case 6:if(Zt(e,t,n),Wt(t),l&4){if(t.stateNode===null)throw Error(S(162));e=t.memoizedProps,n=t.stateNode;try{n.nodeValue=e,Q=!0}catch(s){et(t,t.return,s)}}break;case 3:if(Q=!1,cc=null,i=Ie,Ie=Pi(e.containerInfo),Zt(e,t,n),Ie=i,Wt(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Bl(e.containerInfo)}catch(s){et(t,t.return,s)}lo&&(lo=!1,pp(t)),Q=!1;break;case 4:l=Ve,Ve=Et,a=kd(),i=Ie,Ie=Pi(t.stateNode.containerInfo),Zt(e,t,n),Wt(t),Ie=i,Q&&Ni&&(Dc=!0),Q=a,Ve=l;break;case 12:Zt(e,t,n),Wt(t);break;case 31:Zt(e,t,n),Wt(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,ju(t,e)));break;case 13:Zt(e,t,n),Wt(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(tr=de()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,ju(t,e)));break;case 22:i=t.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var c=Et,r=F,o=Ve;Et=c||i,Ve=o||i,F=r||u,Zt(e,t,n),F=r,Ve=o,Et=c,Wt(t),l&8192&&(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,!i||a===null||u||Et||F||(e=u||F,n=Et,a=F,Et=i||Et,F=e,In(t,2),Et=n,F=a),!i&&Ve||ls(t,i)),l&4&&(e=t.updateQueue,e!==null&&(n=e.retryQueue,n!==null&&(e.retryQueue=null,ju(t,n))));break;case 19:Zt(e,t,n),Wt(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,ju(t,e)));break;case 30:l&512&&(F||a===null||_t(a,a.return)),l=kd(),i=Ni,u=(n&335544064)===n,c=t.memoizedProps,Ni=u&&Tn(c.default,c.update)!=="none",Zt(e,t,n),Wt(t),u&&a!==null&&Q&&(t.flags|=4),Ni=i,Q=l;break;case 21:break;case 7:l&512&&(F||a===null||_t(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=t);default:Zt(e,t,n),Wt(t)}}function Wt(t){var e=t.flags;if(e&2){try{for(var n,a=t.return;a!==null;){if(np(a)){n=a;break}a=a.return}a=null;for(var l=t.return;l!==null;){if(of(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(rf(l))break;l=l.return}var u=a;if(n==null)throw Error(S(160));switch(n.tag){case 27:var c=n.stateNode,r=ao(t);Oc(t,r,c,u);break;case 5:var o=n.stateNode;n.flags&32&&(Nl(o,""),n.flags&=-33);var s=ao(t);Oc(t,s,o,u);break;case 3:case 4:var p=n.stateNode.containerInfo,f=ao(t);Po(t,f,p,u);break;default:throw Error(S(161))}}catch(v){et(t,t.return,v)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function pp(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;pp(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Rl=!0,e.reset(),Rl=!1),t=t.sibling}}function Pa(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)vp(e,t),e=e.sibling;else cp(e,!1)}function vp(t,e){var n=t.alternate;if(n===null)$o(t,!1);else switch(t.tag){case 3:if(as=Xe=!1,Cm(),Pa(e,t),!Xe&&!Dc){if(t=We,t!==null)for(var a=0;a<t.length;a+=3){n=t[a];var l=t[a+1];Gp(n,t[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),as=!0}We=null;break;case 5:Pa(e,t);break;case 4:a=Xe,Xe=!1,Pa(e,t),Xe&&(Dc=!0),Xe=a;break;case 22:t.memoizedState===null&&(n.memoizedState!==null?$o(t,!1):Pa(e,t));break;case 30:a=Xe,l=Cm(),Xe=!1,Pa(e,t),Xe&&(t.flags|=4);var i=t.memoizedProps,u=t.stateNode;e=vn(i,u),u=vn(n.memoizedProps,u);var c=Tn(i.default,i.update);c==="none"?e=!1:(i=n.memoizedState,n.memoizedState=null,n=t.child,$t=0,e=sf(t,n,e,u,c,i,!0),$t!==(i===null?0:i.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Ol(t,t.memoizedProps.onUpdate),We=l):l!==null&&(l.push.apply(l,We),We=l),Xe=(t.flags&32)!==0?!0:a;break;default:Pa(e,t)}}function Qe(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)rp(t,e.alternate,e),e=e.sibling}function In(t,e){for(t=t.child;t!==null;){var n=t,a=e;switch(n.tag){case 0:case 11:case 14:case 15:aa(4,n,n.return),In(n,a);break;case 1:_t(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&ep(n,n.return,l),In(n,a);break;case 27:(a&2)!==0&&Pp(n.stateNode,n.type,n.memoizedProps);case 5:_t(n,n.return),n.tag!==5&&n.tag!==27||Bi(n),In(n,a);break;case 6:Bi(n);break;case 26:_t(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||F||l.parentNode.removeChild(l),In(n,a);break;case 22:n.memoizedState===null&&In(n,a);break;case 30:_t(n,n.return),In(n,a);break;case 7:_t(n,n.return);default:In(n,a)}t=t.sibling}}function Me(t,e,n){for(n=(e.subtreeFlags&8772)!==0?n:n&-2,e=e.child;e!==null;){var a=e.alternate,l=t,i=e,u=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:Me(l,i,n),su(4,i);break;case 1:if(Me(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(s){et(a,a.return,s)}if(a=i,l=a.updateQueue,l!==null){var r=a.stateNode;try{var o=l.shared.hiddenCallbacks;if(o!==null)for(l.shared.hiddenCallbacks=null,l=0;l<o.length;l++)oh(o[l],r)}catch(s){et(a,a.return,s)}}c&&u&64&&tp(i),Ze(i,i.return);break;case 27:(n&2)!==0&&ap(i);case 5:i.tag!==5&&i.tag!==27||Em(i),Me(l,i,n),c&&a===null&&u&4&&Fo(i),Ze(i,i.return);break;case 6:Em(i);break;case 26:r=i.stateNode,i.memoizedState!==null||r===null||Et||Ts(Pi(r.ownerDocument),i.type,r),Me(l,i,n),c&&a===null&&u&4&&Fo(i),Ze(i,i.return);break;case 12:Me(l,i,n);break;case 31:Me(l,i,n),c&&u&4&&dp(l,i);break;case 13:Me(l,i,n),c&&u&4&&mp(l,i);break;case 22:i.memoizedState===null&&Me(l,i,n),Ze(i,i.return);break;case 30:Me(l,i,n),Ze(i,i.return);break;case 7:Ze(i,i.return);default:Me(l,i,n)}e=e.sibling}}function ff(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&ru(n))}function df(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&ru(t))}function Te(t,e,n,a){var l=(n&335544064)===n;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)gp(t,e,n,a),e=e.sibling;else l&&up(e)}function gp(t,e,n,a){var l=(n&335544064)===n;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&ac(e);var i=e.flags;switch(e.tag){case 0:case 11:case 15:Te(t,e,n,a),i&2048&&su(9,e);break;case 1:Te(t,e,n,a);break;case 3:Te(t,e,n,a),l&&as&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),i&2048&&(i=null,e.alternate!==null&&(i=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==i&&(e.refCount++,i!=null&&ru(i)));break;case 12:if(i&2048){Te(t,e,n,a),i=e.stateNode;try{var u=e.memoizedProps,c=u.id,r=u.onPostCommit;typeof r=="function"&&r(c,e.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(o){et(e,e.return,o)}}else Te(t,e,n,a);break;case 31:Te(t,e,n,a);break;case 13:Te(t,e,n,a);break;case 23:break;case 22:u=e.stateNode,c=e.alternate,e.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&ac(c),u._visibility&2?Te(t,e,n,a):ki(t,e)):(l&&c!==null&&c.memoizedState!==null&&ac(e),u._visibility&2?Te(t,e,n,a):(u._visibility|=2,tl(t,e,n,a,(e.subtreeFlags&10256)!==0||!1))),i&2048&&ff(c,e);break;case 24:Te(t,e,n,a),i&2048&&df(e.alternate,e);break;case 30:l&&(i=e.alternate,i!==null&&(en(i.child,!0),en(e.child,!0))),Te(t,e,n,a);break;default:Te(t,e,n,a)}}function tl(t,e,n,a,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,u=e,c=n,r=a,o=u.flags;switch(u.tag){case 0:case 11:case 15:tl(i,u,c,r,l),su(8,u);break;case 23:break;case 22:var s=u.stateNode;u.memoizedState!==null?s._visibility&2?tl(i,u,c,r,l):ki(i,u):(s._visibility|=2,tl(i,u,c,r,l)),l&&o&2048&&ff(u.alternate,u);break;case 24:tl(i,u,c,r,l),l&&o&2048&&df(u.alternate,u);break;default:tl(i,u,c,r,l)}e=e.sibling}}function ki(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,a=e,l=a.flags;switch(a.tag){case 22:ki(n,a),l&2048&&ff(a.alternate,a);break;case 24:ki(n,a),l&2048&&df(a.alternate,a);break;default:ki(n,a)}e=e.sibling}}var ga=8192;function ha(t,e,n){if(t.subtreeFlags&ga)for(t=t.child;t!==null;)yp(t,e,n),t=t.sibling}function yp(t,e,n){switch(t.tag){case 26:ha(t,e,n),t.flags&ga&&(t.memoizedState!==null?v2(n,Ie,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&a0(n,t)));break;case 5:ha(t,e,n),t.flags&ga&&(t=t.stateNode,(e&335544128)===e&&a0(n,t));break;case 3:case 4:var a=Ie;Ie=Pi(t.stateNode.containerInfo),ha(t,e,n),Ie=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=ga,ga=16777216,ha(t,e,n),ga=a):ha(t,e,n));break;case 30:if((t.flags&ga)!==0&&(a=t.memoizedProps.name,a!=null&&a!=="auto")){var l=t.stateNode;l.paired=null,se===null&&(se=new Map),se.set(a,l)}ha(t,e,n);break;default:ha(t,e,n)}}function bp(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function bi(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];Ot=a,Up(a,t)}bp(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Sp(t),t=t.sibling}function Sp(t){switch(t.tag){case 0:case 11:case 15:bi(t),t.flags&2048&&aa(9,t,t.return);break;case 3:bi(t);break;case 12:bi(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,lc(t)):bi(t);break;default:bi(t)}}function lc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];Ot=a,Up(a,t)}bp(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:aa(8,e,e.return),lc(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,lc(e));break;default:lc(e)}t=t.sibling}}function Up(t,e){for(;Ot!==null;){var n=Ot;switch(n.tag){case 0:case 11:case 15:aa(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:ru(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Ot=a;else t:for(n=t;Ot!==null;){a=Ot;var l=a.sibling,i=a.return;if(sp(a),a===n){Ot=null;break t}if(l!==null){l.return=i,Ot=l;break t}Ot=i}}}var my={getCacheForType:function(t){var e=It(Tt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return It(Tt).controller.signal}},hy=typeof WeakMap=="function"?WeakMap:Map,Z=0,it=null,G=null,V=0,$=0,ce=null,Yn=!1,Yl=!1,mf=!1,Sn=0,vt=0,la=0,Aa=0,_c=0,fe=0,El=0,Hi=null,Pt=null,us=!1,tr=0,Tp=0,Mc=1/0,Ic=null,Jn=null,ht=0,Be=null,_a=null,tn=0,cs=0,rs=null,xp=null,Ul=null,Tl=null,xl=null,qi=0,ic=null;function pe(){return(Z&2)!==0&&V!==0?V&-V:I.T!==null?pf():w0()}function Ap(){if(fe===0)if((V&536870912)===0||Y){var t=wu;wu<<=1,(wu&3932160)===0&&(wu=262144),fe=t}else fe=536870912;return t=Ht.current,t!==null&&(t.flags|=32),fe}function Ol(t,e){if(e!=null){var n=t.stateNode,a=n.ref;a===null&&(a=n.ref=Xp(vn(t.memoizedProps,n))),Tl===null&&(Tl=[]),Tl.push(e.bind(null,a))}}function ee(t,e,n){(t===it&&($===2||$===9)||t.cancelPendingCommit!==null)&&(Cl(t,0),Ln(t,V,fe,!1)),iu(t,n),((Z&2)===0||t!==it)&&(t===it&&((Z&2)===0&&(Aa|=n),vt===4&&Ln(t,V,fe,!1)),an(t))}function zp(t,e,n){if((Z&6)!==0)throw Error(S(327));var a=!n&&(e&127)===0&&(e&t.expiredLanes)===0||lu(t,e),l=a?gy(t,e):io(t,e,!0),i=a;do{if(l===0){Yl&&!a&&Ln(t,e,0,!1);break}else{if(n=t.current.alternate,i&&!py(n)){l=io(t,e,!1),i=!1;continue}if(l===2){if(i=e,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;t:{var c=t;l=Hi;var r=c.current.memoizedState.isDehydrated;if(r&&(Cl(c,u).flags|=256),u=io(c,u,!1),u!==2&&u!==6){if(mf&&!r){c.errorRecoveryDisabledLanes|=i,Aa|=i,l=4;break t}i=Pt,Pt=l,i!==null&&(Pt===null?Pt=i:Pt.push.apply(Pt,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){Cl(t,0),Ln(t,e,0,!0);break}t:{switch(a=t,i=l,i){case 0:case 1:throw Error(S(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Ln(a,e,fe,!Yn);break t;case 2:Pt=null;break;case 3:case 5:break;default:throw Error(S(329))}if((e&62914560)===e&&(l=tr+300-de(),10<l)){if(Ln(a,e,fe,!Yn),jc(a,0,!0)!==0)break t;tn=e,a.timeoutHandle=gf(_m.bind(null,a,n,Pt,Ic,us,e,fe,Aa,El,Yn,i,"Throttled",-0,0),l);break t}_m(a,n,Pt,Ic,us,e,fe,Aa,El,Yn,i,null,-0,0)}}break}while(!0);an(t)}function _m(t,e,n,a,l,i,u,c,r,o,s,p,f,v){t.timeoutHandle=-1;var b=e.subtreeFlags,U=(i&335544064)===i;if(p=null,(U||b&8192||(b&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Je},se=null,yp(e,i,p),U&&(b=p,U=t.containerInfo,U=(U.nodeType===9?U:U.ownerDocument).__reactViewTransition,U!=null&&(b.count++,b.waitingForViewTransition=!0,b=$i.bind(b),U.finished.then(b,b))),b=(i&62914560)===i?tr-de():(i&4194048)===i?Tp-de():0,b=g2(p,b),b!==null)){tn=i,t.cancelPendingCommit=b(Im.bind(null,t,e,i,n,a,l,u,c,r,o,s,p,null,f,v)),Ln(t,i,u,!o);return}Im(t,e,i,n,a,l,u,c,r,o,s,p)}function py(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!ve(i(),l))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ln(t,e,n,a){e=T0(t,e),e&=~_c,e&=~Aa,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var l=e;0<l;){var i=31-he(l),u=1<<i;a[i]=-1,l&=~u}n!==0&&A0(t,n,e)}function er(){return(Z&6)===0?(fu(0,!1),!1):!0}function hf(){if(G!==null){if($===0)var t=G.return;else t=G,dn=ka=null,Js(t),yl=null,Qi=0,t=G;for(;t!==null;)$h(t.alternate,t),t=t.return;G=null}}function Cl(t,e){var n=t.timeoutHandle;return n!==-1&&(t.timeoutHandle=-1,ky(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),tn=0,hf(),it=t,G=n=mn(t.current,null),V=e,$=0,ce=null,Yn=!1,Yl=lu(t,e),mf=!1,El=fe=_c=Aa=la=vt=0,Pt=Hi=null,us=!1,Sn=T0(t,e),Xc(),n}function Np(t,e){q=null,I.H=Nc,e===ql||e===Wc?(e=im(),$=3):e===Ls?(e=im(),$=4):$=e===lf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ce=e,G===null&&(vt=1,wc(t,we(e,t.current)))}function wp(){var t=Ht.current;return t===null?!0:(V&4194048)===V?Vt===null:(V&62914560)===V||(V&536870912)!==0?t===Vt:!1}function Ep(){var t=I.H;return I.H=Nc,t===null?Nc:t}function Op(){var t=I.A;return I.A=my,t}function Rc(){vt=4,Yn||(V&4194048)!==V&&Ht.current!==null||(Yl=!0),(la&134217727)===0&&(Aa&134217727)===0||it===null||Ln(it,V,fe,!1)}function io(t,e,n){var a=Z;Z|=2;var l=Ep(),i=Op();(it!==t||V!==e)&&(Ic=null,Cl(t,e)),e=!1;var u=vt;t:do try{if($!==0&&G!==null){var c=G,r=ce;switch($){case 8:hf(),u=6;break t;case 3:case 2:case 9:case 6:Ht.current===null&&(e=!0);var o=$;if($=0,ce=null,ml(t,c,r,o),n&&Yl){u=0;break t}break;default:o=$,$=0,ce=null,ml(t,c,r,o)}}vy(),u=vt;break}catch(s){Np(t,s)}while(!0);return e&&t.shellSuspendCounter++,dn=ka=null,Z=a,I.H=l,I.A=i,G===null&&(it=null,V=0,Xc()),u}function vy(){for(;G!==null;)Cp(G)}function gy(t,e){var n=Z;Z|=2;var a=Ep(),l=Op();it!==t||V!==e?(Ic=null,Mc=de()+500,Cl(t,e)):Yl=lu(t,e);t:do try{if($!==0&&G!==null){e=G;var i=ce;e:switch($){case 1:$=0,ce=null,ml(t,e,i,1);break;case 2:case 9:if(lm(i)){$=0,ce=null,Mm(e);break}e=function(){$!==2&&$!==9||it!==t||($=7),an(t)},i.then(e,e);break t;case 3:$=7;break t;case 4:$=5;break t;case 7:lm(i)?($=0,ce=null,Mm(e)):($=0,ce=null,ml(t,e,i,7));break;case 5:var u=null;switch(G.tag){case 26:u=G.memoizedState;case 5:case 27:var c=G;if(u?ev(u):c.stateNode.complete){$=0,ce=null;var r=c.sibling;if(r!==null)G=r;else{var o=c.return;o!==null?(G=o,nr(o)):G=null}break e}}$=0,ce=null,ml(t,e,i,5);break;case 6:$=0,ce=null,ml(t,e,i,6);break;case 8:hf(),vt=6;break t;default:throw Error(S(462))}}yy();break}catch(s){Np(t,s)}while(!0);return dn=ka=null,I.H=a,I.A=l,Z=n,G!==null?0:(it=null,V=0,Xc(),vt)}function yy(){for(;G!==null&&!Rg();)Cp(G)}function Cp(t){var e=Ph(t.alternate,t,Sn);t.memoizedProps=t.pendingProps,e===null?nr(t):G=e}function Mm(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Um(n,e,e.pendingProps,e.type,void 0,V);break;case 11:e=Um(n,e,e.pendingProps,e.type.render,e.ref,V);break;case 5:Js(e);var a=e;a===Dt&&(Y?(bc(a),a.tag===5&&a.stateNode!=null&&(st=a.stateNode)):(bc(a),Y=!0));default:$h(n,e),e=G=th(e,Sn),e=Ph(n,e,Sn)}t.memoizedProps=t.pendingProps,e===null?nr(t):G=e}function ml(t,e,n,a){dn=ka=null,Js(e),yl=null,Qi=0;var l=e.return;try{if(iy(t,l,e,n,V)){vt=1,wc(t,we(n,t.current)),G=null;return}}catch(i){if(l!==null)throw G=l,i;vt=1,wc(t,we(n,t.current)),G=null;return}e.flags&32768?(Y||a===1?t=!0:Yl||(V&536870912)!==0?t=!1:(Yn=t=!0,(a===2||a===9||a===3||a===6)&&(a=Ht.current,a!==null&&a.tag===13&&(a.flags|=16384))),Dp(e,t)):nr(e)}function nr(t){var e=t;do{if((e.flags&32768)!==0){Dp(e,Yn);return}t=e.return;var n=oy(e.alternate,e,Sn);if(n!==null){G=n;return}if(e=e.sibling,e!==null){G=e;return}G=e=t}while(e!==null);vt===0&&(vt=5)}function Dp(t,e){do{var n=sy(t.alternate,t);if(n!==null){n.flags&=32767,G=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){G=t;return}G=t=n}while(t!==null);vt=6,G=null}function Im(t,e,n,a,l,i,u,c,r,o,s,p){t.cancelPendingCommit=null;do ar();while(ht!==0);if((Z&6)!==0)throw Error(S(327));if(e!==null){if(e===t.current)throw Error(S(177));t===it&&(G=it=null,V=0),_a=e,Be=t,tn=n,rs=l,xp=a,by(t,e,n,u,c,r,p)}}function by(t,e,n,a,l,i,u){var c=e.lanes|e.childLanes;if(cs=c,c|=Bs,Xg(t,n,c,a,l,i),Tl=null,(n&335544064)===n?(xl=Z1(t),a=10262):(xl=null,a=10256),(e.subtreeFlags&a)!==0||(e.flags&a)!==0?(t.callbackNode=null,t.callbackPriority=0,zy(hc,function(){return ds(),null})):(t.callbackNode=null,t.callbackPriority=0),Cc=!1,a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=I.T,I.T=null,l=W.p,W.p=2,i=Z,Z|=4;try{fy(t,e,n)}finally{Z=i,W.p=l,I.T=a}}ht=1,Cc?Ul=Gy(u,t.containerInfo,xl,os,ss,Uy,fs,ds,Sy,null,null):(os(),ss(),fs())}function Sy(t){if(ht!==0){var e=Be.onRecoverableError;e(t,{componentStack:null})}}function Uy(){ht===3&&(ht=0,vp(_a,Be),ht=4)}function os(){if(ht===1){ht=0;var t=Be,e=_a,n=tn,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var l=W.p;W.p=2;var i=Z;Z|=4;try{Ni=Dc=!1,hp(e,t,n),n=vs;var u=Q0(t.containerInfo),c=n.focusedElem,r=n.selectionRange;if(u!==c&&c&&c.ownerDocument&&X0(c.ownerDocument.documentElement,c)){if(r!==null&&Rs(c)){var o=r.start,s=r.end;if(s===void 0&&(s=o),"selectionStart"in c)c.selectionStart=o,c.selectionEnd=Math.min(s,c.value.length);else{var p=c.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var v=f.getSelection(),b=c.textContent.length,U=Math.min(r.start,b),w=r.end===void 0?U:Math.min(r.end,b);!v.extend&&U>w&&(u=w,w=U,U=u);var g=Jd(c,U),m=Jd(c,w);if(g&&m&&(v.rangeCount!==1||v.anchorNode!==g.node||v.anchorOffset!==g.offset||v.focusNode!==m.node||v.focusOffset!==m.offset)){var d=p.createRange();d.setStart(g.node,g.offset),v.removeAllRanges(),U>w?(v.addRange(d),v.extend(m.node,m.offset)):(d.setEnd(m.node,m.offset),v.addRange(d))}}}}for(p=[],v=c;v=v.parentNode;)v.nodeType===1&&p.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<p.length;c++){var y=p[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Rl=!!ps,vs=ps=null}finally{Z=i,W.p=l,I.T=a}}t.current=e,ht=2}}function ss(){if(ht===2){ht=0;var t=Be,e=_a,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=I.T,I.T=null;var a=W.p;W.p=2;var l=Z;Z|=4;try{rp(t,e.alternate,e)}finally{Z=l,W.p=a,I.T=n}}ht=3}}function fs(){if(ht===4||ht===3){ht=0;var t=Ul;Ul=null,Bg();var e=Be,n=_a,a=tn,l=xp,i=(a&335544064)===a?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?ht=5:(ht=0,_a=Be=null,_p(e,e.pendingLanes)),i=e.pendingLanes,i===0&&(Jn=null),Os(a),n=n.stateNode,me&&typeof me.onCommitFiberRoot=="function")try{me.onCommitFiberRoot(au,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=I.T,i=W.p,W.p=2,I.T=null;try{for(var u=e.onRecoverableError,c=0;c<l.length;c++){var r=l[c];u(r.value,{componentStack:r.stack})}}finally{I.T=n,W.p=i}}if(l=Tl,u=xl,xl=null,l!==null&&(Tl=null,u===null&&(u=[]),t!==null))for(r=0;r<l.length;r++)n=(0,l[r])(u),n!==void 0&&t.finished.finally(n);(tn&3)!==0&&ar(),an(e),i=e.pendingLanes,(a&261930)!==0&&(i&42)!==0?e===ic?qi++:(qi=0,ic=e):(qi=0,ic=null),fu(0,!1)}}function _p(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,ru(e)))}function ar(){return Ul!==null&&(Ul.skipTransition(),Ul=null),os(),ss(),fs(),ds()}function ds(){if(ht!==5)return!1;var t=Be,e=cs;cs=0;var n=Os(tn),a=I.T,l=W.p;try{W.p=32>n?32:n,I.T=null,n=rs,rs=null;var i=Be,u=tn;if(ht=0,_a=Be=null,tn=0,(Z&6)!==0)throw Error(S(331));var c=Z;if(Z|=4,Sp(i.current),gp(i,i.current,u,n),Z=c,fu(0,!1),me&&typeof me.onPostCommitFiberRoot=="function")try{me.onPostCommitFiberRoot(au,i)}catch{}return!0}finally{W.p=l,I.T=a,_p(t,e)}}function Rm(t,e,n){e=we(n,e),e=Xo(t.stateNode,e,2),t=Zn(t,e,2),t!==null&&(iu(t,2),an(t))}function et(t,e,n){if(t.tag===3)Rm(t,t,n);else for(;e!==null;){if(e.tag===3){Rm(e,t,n);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Jn===null||!Jn.has(a))){t=we(n,t),n=Zh(2),a=Zn(e,n,2),a!==null&&(Wh(n,a,e,t),iu(a,2),an(a));break}}e=e.return}}function uo(t,e,n){var a=t.pingCache;if(a===null){a=t.pingCache=new hy;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(n)||(mf=!0,l.add(n),t=Ty.bind(null,t,e,n),e.then(t,t))}function Ty(t,e,n){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,it===t&&(V&n)===n&&((vt===4||vt===3&&(V&62914560)===V&&300>de()-tr)&&(Z&2)===0?Cl(t,0):_c|=n,El===V&&(El=0)),an(t)}function Mp(t,e){e===0&&(e=x0()),t=Ba(t,e),t!==null&&(iu(t,e),an(t))}function xy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Mp(t,n)}function Ay(t,e){var n=0;switch(t.tag){case 31:case 13:var a=t.stateNode,l=t.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(S(314))}a!==null&&a.delete(e),Mp(t,n)}function zy(t,e){return ws(t,e)}var Dl=null,el=null,ms=!1,Bc=!1,co=!1,Gn=0;function an(t){t!==el&&t.next===null&&(el===null?Dl=el=t:el=el.next=t),Bc=!0,ms||(ms=!0,wy())}function fu(t,e){if(!co&&Bc){co=!0;do for(var n=!1,a=Dl;a!==null;){if(!e)if(t!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var u=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-he(42|t)+1)-1,i&=l&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Bm(a,i))}else i=V,i=jc(a,a===it?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||lu(a,i)||(n=!0,Bm(a,i));a=a.next}while(n);co=!1}}function Ny(){Ip()}function Ip(){Bc=ms=!1;var t=0;Gn!==0&&By()&&(t=Gn);for(var e=de(),n=null,a=Dl;a!==null;){var l=a.next,i=Rp(a,e);i===0?(a.next=null,n===null?Dl=l:n.next=l,l===null&&(el=n)):(n=a,(t!==0||(i&3)!==0)&&(Bc=!0)),a=l}ht!==0&&ht!==5||fu(t,!1),Gn!==0&&(Gn=0)}function Rp(t,e){for(var n=t.suspendedLanes,a=t.pingedLanes,l=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-he(i),c=1<<u,r=l[u];r===-1?((c&n)===0||(c&a)!==0)&&(l[u]=Vg(c,e)):r<=e&&(t.expiredLanes|=c),i&=~c}if(e=it,n=V,n=jc(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,n===0||t===e&&($===2||$===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&qr(a),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||lu(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(a!==null&&qr(a),Os(n)){case 2:case 8:n=S0;break;case 32:n=hc;break;case 268435456:n=U0;break;default:n=hc}return a=Bp.bind(null,t),n=ws(n,a),t.callbackPriority=e,t.callbackNode=n,e}return a!==null&&a!==null&&qr(a),t.callbackPriority=2,t.callbackNode=null,2}function Bp(t,e){if(ht!==0&&ht!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(ar()&&t.callbackNode!==n)return null;var a=V;return a=jc(t,t===it?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(zp(t,a,e),Rp(t,de()),t.callbackNode!=null&&t.callbackNode===n?Bp.bind(null,t):null)}function Bm(t,e){if(ar())return null;zp(t,e,!0)}function wy(){Hy(function(){(Z&6)!==0?ws(b0,Ny):Ip()})}function pf(){if(Gn===0){var t=Ea;t===0&&(t=Nu,Nu<<=1,(Nu&261888)===0&&(Nu=256)),Gn=t}return Gn}function km(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Zu(t)}function Ey(t,e,n,a,l){if(e==="submit"&&n&&n.stateNode===l){var i=km((l[ae]||null).action),u=a.submitter;u&&(e=(e=u[ae]||null)?km(e.formAction):u.getAttribute("formAction"),e!==null&&(i=e,u=null));var c=new Lc("action","action",null,a,l);t.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Gn!==0){var r=new FormData(l,u);Go(n,{pending:!0,data:r,method:l.method,action:i},null,r)}}else typeof i=="function"&&(c.preventDefault(),r=new FormData(l,u),Go(n,{pending:!0,data:r,method:l.method,action:i},i,r))},currentTarget:l}]})}}for(Yu=0;Yu<_o.length;Yu++)Lu=_o[Yu],Hm=Lu.toLowerCase(),qm=Lu[0].toUpperCase()+Lu.slice(1),ke(Hm,"on"+qm);var Lu,Hm,qm,Yu;ke(W0,"onAnimationEnd");ke(K0,"onAnimationIteration");ke(J0,"onAnimationStart");ke("dblclick","onDoubleClick");ke("focusin","onFocus");ke("focusout","onBlur");ke(q1,"onTransitionRun");ke(j1,"onTransitionStart");ke(Y1,"onTransitionCancel");ke(F0,"onTransitionEnd");zl("onMouseEnter",["mouseout","mouseover"]);zl("onMouseLeave",["mouseout","mouseover"]);zl("onPointerEnter",["pointerout","pointerover"]);zl("onPointerLeave",["pointerout","pointerover"]);Ia("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ia("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ia("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ia("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ia("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ia("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ki="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Oy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ki));function kp(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var a=t[n],l=a.event;a=a.listeners;t:{var i=void 0;if(e)for(var u=a.length-1;0<=u;u--){var c=a[u],r=c.instance,o=c.currentTarget;if(c=c.listener,r!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=o;try{i(l)}catch(s){vc(s)}l.currentTarget=null,i=r}else for(u=0;u<a.length;u++){if(c=a[u],r=c.instance,o=c.currentTarget,c=c.listener,r!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=o;try{i(l)}catch(s){vc(s)}l.currentTarget=null,i=r}}}}function L(t,e){var n=e[Md];n===void 0&&(n=e[Md]=new Set);var a=t+"__bubble";n.has(a)||(Hp(e,t,2,!1),n.add(a))}function ro(t,e,n){var a=0;e&&(a|=4),Hp(n,t,a,e)}var Gu="_reactListening"+Math.random().toString(36).slice(2);function vf(t){if(!t[Gu]){t[Gu]=!0,O0.forEach(function(n){n!=="selectionchange"&&(Oy.has(n)||ro(n,!1,t),ro(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Gu]||(e[Gu]=!0,ro("selectionchange",!1,e))}}function Hp(t,e,n,a){switch(rv(e)){case 2:var l=U2;break;case 8:l=T2;break;default:l=xf}n=l.bind(null,e,n,t),l=void 0,!Eo||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?t.addEventListener(e,n,{capture:!0,passive:l}):t.addEventListener(e,n,!0):l!==void 0?t.addEventListener(e,n,{passive:l}):t.addEventListener(e,n,!1)}function oo(t,e,n,a,l){var i=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var c=a.stateNode.containerInfo;if(c===l)break;if(u===4)for(u=a.return;u!==null;){var r=u.tag;if((r===3||r===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;c!==null;){if(u=ya(c),u===null)return;if(r=u.tag,r===5||r===6||r===26||r===27){a=i=u;continue t}c=c.parentNode}}a=a.return}k0(function(){var o=i,s=Ds(n),p=[];t:{var f=P0.get(t);if(f!==void 0){var v=Lc,b=t;switch(t){case"keypress":if(Ku(n)===0)break t;case"keydown":case"keyup":v=p1;break;case"focusin":b="focus",v=Xr;break;case"focusout":b="blur",v=Xr;break;case"beforeblur":case"afterblur":v=Xr;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Yd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=a1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=S1;break;case W0:case K0:case J0:v=u1;break;case F0:v=T1;break;case"scroll":case"scrollend":v=e1;break;case"wheel":v=A1;break;case"copy":case"cut":case"paste":v=r1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Gd;break;case"submit":v=y1;break;case"toggle":case"beforetoggle":v=N1}var U=(e&4)!==0,w=!U&&(t==="scroll"||t==="scrollend"),g=U?f!==null?f+"Capture":null:f;U=[];for(var m=o,d;m!==null;){var y=m;if(d=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||d===null||g===null||(y=Yi(m,g),y!=null&&U.push(Ji(m,y,d))),w)break;m=m.return}0<U.length&&(f=new v(f,b,null,n,s),p.push({event:f,listeners:U}))}}if((e&7)===0){t:{if(v=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",v&&n!==wo&&(b=n.relatedTarget||n.fromElement)&&(ya(b)||b[kl]))break t;(f||v)&&(b=s.window===s?s:(v=s.ownerDocument)?v.defaultView||v.parentWindow:window,f?(v=n.relatedTarget||n.toElement,f=o,v=v?ya(v):null,v!==null&&(w=nu(v),U=v.tag,v!==w||U!==5&&U!==27&&U!==6)&&(v=null)):(f=null,v=o),f!==v&&(U=Yd,y="onMouseLeave",g="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(U=Gd,y="onPointerLeave",g="onPointerEnter",m="pointer"),w=f==null?b:Ai(f),d=v==null?b:Ai(v),b=new U(y,m+"leave",f,n,s),b.target=w,b.relatedTarget=d,y=null,ya(s)===o&&(U=new U(g,m+"enter",v,n,s),U.target=d,U.relatedTarget=w,y=U),w=y,U=f&&v?po(f,v,Cy):null,f!==null&&jm(p,b,f,U,!1),v!==null&&w!==null&&jm(p,w,v,U,!0)))}t:{if(f=o?Ai(o):window,v=f.nodeName&&f.nodeName.toLowerCase(),v==="select"||v==="input"&&f.type==="file")var A=Zd;else if(Qd(f))if(G0)A=B1;else{A=I1;var E=M1}else v=f.nodeName,!v||v.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?o&&Cs(o.elementType)&&(A=Zd):A=R1;if(A&&(A=A(t,o))){L0(p,A,n,s);break t}E&&E(t,f,o)}switch(E=o?Ai(o):window,t){case"focusin":(Qd(E)||E.contentEditable==="true")&&(cl=E,Co=o,Oi=null);break;case"focusout":Oi=Co=cl=null;break;case"mousedown":Do=!0;break;case"contextmenu":case"mouseup":case"dragend":Do=!1,Fd(p,n,s);break;case"selectionchange":if(H1)break;case"keydown":case"keyup":Fd(p,n,s)}var N;if(Is)t:{switch(t){case"compositionstart":var z="onCompositionStart";break t;case"compositionend":z="onCompositionEnd";break t;case"compositionupdate":z="onCompositionUpdate";break t}z=void 0}else ul?j0(t,n)&&(z="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(z="onCompositionStart");z&&(q0&&n.locale!=="ko"&&(ul||z!=="onCompositionStart"?z==="onCompositionEnd"&&ul&&(N=H0()):(qn=s,_s="value"in qn?qn.value:qn.textContent,ul=!0)),E=kc(o,z),0<E.length&&(z=new Ld(z,t,null,n,s),p.push({event:z,listeners:E}),N?z.data=N:(N=Y0(n),N!==null&&(z.data=N)))),(N=E1?O1(t,n):C1(t,n))&&(z=kc(o,"onBeforeInput"),0<z.length&&(E=new Ld("onBeforeInput","beforeinput",null,n,s),p.push({event:E,listeners:z}),E.data=N)),Ey(p,t,o,n,s)}kp(p,e)})}function Ji(t,e,n){return{instance:t,listener:e,currentTarget:n}}function kc(t,e){for(var n=e+"Capture",a=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Yi(t,n),l!=null&&a.unshift(Ji(t,l,i)),l=Yi(t,e),l!=null&&a.push(Ji(t,l,i))),t.tag===3)return a;t=t.return}return[]}function Cy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function jm(t,e,n,a,l){for(var i=e._reactName,u=[];n!==null&&n!==a;){var c=n,r=c.alternate,o=c.stateNode;if(c=c.tag,r!==null&&r===a)break;c!==5&&c!==26&&c!==27||o===null||(r=o,l?(o=Yi(n,i),o!=null&&u.unshift(Ji(n,o,r))):l||(o=Yi(n,i),o!=null&&u.push(Ji(n,o,r)))),n=n.return}u.length!==0&&t.push({event:e,listeners:u})}var Dy=/\r\n?/g,_y=/\u0000|\uFFFD/g;function Ym(t){return(typeof t=="string"?t:""+t).replace(Dy,`
`).replace(_y,"")}function qp(t,e){return e=Ym(e),Ym(t)===e}function tt(t,e,n,a,l,i){switch(n){case"children":if(typeof a=="string")e==="body"||e==="textarea"&&a===""||Nl(t,a);else if(typeof a=="number"||typeof a=="bigint")e!=="body"&&Nl(t,""+a);else return;break;case"className":Ou(t,"class",a);break;case"tabIndex":Ou(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Ou(t,n,a);break;case"style":B0(t,a,i);return;case"data":if(e!=="object"){Ou(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=Zu(a),t.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(e!=="input"&&tt(t,e,"name",l.name,l,null),tt(t,e,"formEncType",l.formEncType,l,null),tt(t,e,"formMethod",l.formMethod,l,null),tt(t,e,"formTarget",l.formTarget,l,null)):(tt(t,e,"encType",l.encType,l,null),tt(t,e,"method",l.method,l,null),tt(t,e,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=Zu(a),t.setAttribute(n,a);break;case"onClick":a!=null&&(t.onclick=Je);return;case"onScroll":a!=null&&L("scroll",t);return;case"onScrollEnd":a!=null&&L("scrollend",t);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(S(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(S(60));i?.__html!==n&&(t.innerHTML=n)}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}n=Zu(a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":a===!0?t.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(n,a):t.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(n):t.setAttribute(n,a);break;case"popover":L("beforetoggle",t),L("toggle",t),Qu(t,"popover",a);break;case"xlinkActuate":on(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":on(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":on(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":on(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":on(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":on(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":on(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":on(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":on(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Qu(t,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=$g.get(n)||n,Qu(t,n,a);else return}Q=!0}function hs(t,e,n,a,l,i){switch(n){case"style":B0(t,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(S(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(S(60));i?.__html!==n&&(t.innerHTML=n)}}break;case"children":if(typeof a=="string")Nl(t,a);else if(typeof a=="number"||typeof a=="bigint")Nl(t,""+a);else return;break;case"onScroll":a!=null&&L("scroll",t);return;case"onScrollEnd":a!=null&&L("scrollend",t);return;case"onClick":a!=null&&(t.onclick=Je);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!C0.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),i=n.slice(2,l?n.length-7:void 0),e=t[ae]||null,e=e!=null?e[n]:null,typeof e=="function"&&t.removeEventListener(i,e,l),typeof a=="function")){typeof e!="function"&&e!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(i,a,l);break t}Q=!0,n in t?t[n]=a:a===!0?t.setAttribute(n,""):Qu(t,n,a)}return}Q=!0}function kt(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":L("error",t),L("load",t);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(S(137,e));default:tt(t,e,i,u,n,null)}}l&&tt(t,e,"srcSet",n.srcSet,n,null),a&&tt(t,e,"src",n.src,n,null);return;case"input":L("invalid",t);var c=i=u=l=null,r=null,o=null;for(a in n)if(n.hasOwnProperty(a)){var s=n[a];if(s!=null)switch(a){case"name":l=s;break;case"type":u=s;break;case"checked":r=s;break;case"defaultChecked":o=s;break;case"value":i=s;break;case"defaultValue":c=s;break;case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(S(137,e));break;default:tt(t,e,a,s,n,null)}}M0(t,i,c,r,o,u,l,!1);return;case"select":L("invalid",t),a=u=i=null;for(l in n)if(n.hasOwnProperty(l)&&(c=n[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":a=c;default:tt(t,e,l,c,n,null)}e=i,n=u,t.multiple=!!a,e!=null?pl(t,!!a,e,!1):n!=null&&pl(t,!!a,n,!0);return;case"textarea":L("invalid",t),i=l=a=null;for(u in n)if(n.hasOwnProperty(u)&&(c=n[u],c!=null))switch(u){case"value":a=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(S(91));break;default:tt(t,e,u,c,n,null)}R0(t,a,l,i);return;case"option":for(r in n)n.hasOwnProperty(r)&&(a=n[r],a!=null)&&(r==="selected"?t.selected=a&&typeof a!="function"&&typeof a!="symbol":tt(t,e,r,a,n,null));return;case"dialog":L("beforetoggle",t),L("toggle",t),L("cancel",t),L("close",t);break;case"iframe":case"object":L("load",t);break;case"video":case"audio":for(a=0;a<Ki.length;a++)L(Ki[a],t);break;case"image":L("error",t),L("load",t);break;case"details":L("toggle",t);break;case"embed":case"source":case"link":L("error",t),L("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(o in n)if(n.hasOwnProperty(o)&&(a=n[o],a!=null))switch(o){case"children":case"dangerouslySetInnerHTML":throw Error(S(137,e));default:tt(t,e,o,a,n,null)}return;default:if(Cs(e)){for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!==void 0&&hs(t,e,s,a,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!=null&&tt(t,e,c,a,n,null))}var My={};function Iy(t,e,n,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,c=null,r=null,o=null,s=null;for(v in n){var p=n[v];if(n.hasOwnProperty(v)&&p!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":r=p;default:a.hasOwnProperty(v)||tt(t,e,v,null,a,p)}}for(var f in a){var v=a[f];if(p=n[f],a.hasOwnProperty(f)&&(v!=null||p!=null))switch(f){case"type":v!==p&&(Q=!0),i=v;break;case"name":v!==p&&(Q=!0),l=v;break;case"checked":v!==p&&(Q=!0),o=v;break;case"defaultChecked":v!==p&&(Q=!0),s=v;break;case"value":v!==p&&(Q=!0),u=v;break;case"defaultValue":v!==p&&(Q=!0),c=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(S(137,e));break;default:v!==p&&tt(t,e,f,v,a,p)}}No(t,u,c,r,o,s,i,l);return;case"select":v=u=c=f=null;for(i in n)if(r=n[i],n.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":v=r;default:a.hasOwnProperty(i)||tt(t,e,i,null,a,r)}for(l in a)if(i=a[l],r=n[l],a.hasOwnProperty(l)&&(i!=null||r!=null))switch(l){case"value":i!==r&&(Q=!0),f=i;break;case"defaultValue":i!==r&&(Q=!0),c=i;break;case"multiple":i!==r&&(Q=!0),u=i;default:i!==r&&tt(t,e,l,i,a,r)}e=c,n=u,a=v,f!=null?pl(t,!!n,f,!1):!!a!=!!n&&(e!=null?pl(t,!!n,e,!0):pl(t,!!n,n?[]:"",!1));return;case"textarea":v=f=null;for(c in n)if(l=n[c],n.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:tt(t,e,c,null,a,l)}for(u in a)if(l=a[u],i=n[u],a.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(Q=!0),f=l;break;case"defaultValue":l!==i&&(Q=!0),v=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(S(91));break;default:l!==i&&tt(t,e,u,l,a,i)}I0(t,f,v);return;case"option":for(var b in n)f=n[b],n.hasOwnProperty(b)&&f!=null&&!a.hasOwnProperty(b)&&(b==="selected"?t.selected=!1:tt(t,e,b,null,a,f));for(r in a)f=a[r],v=n[r],a.hasOwnProperty(r)&&f!==v&&(f!=null||v!=null)&&(r==="selected"?(f!==v&&(Q=!0),t.selected=f&&typeof f!="function"&&typeof f!="symbol"):tt(t,e,r,f,a,v));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var U in n)f=n[U],n.hasOwnProperty(U)&&f!=null&&!a.hasOwnProperty(U)&&tt(t,e,U,null,a,f);for(o in a)if(f=a[o],v=n[o],a.hasOwnProperty(o)&&f!==v&&(f!=null||v!=null))switch(o){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(S(137,e));break;default:tt(t,e,o,f,a,v)}return;default:if(Cs(e)){for(var w in n)f=n[w],n.hasOwnProperty(w)&&f!==void 0&&!a.hasOwnProperty(w)&&hs(t,e,w,void 0,a,f);for(s in a)f=a[s],v=n[s],!a.hasOwnProperty(s)||f===v||f===void 0&&v===void 0||hs(t,e,s,f,a,v);return}}for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!=null&&!a.hasOwnProperty(g)&&tt(t,e,g,null,a,f);for(p in a)f=a[p],v=n[p],!a.hasOwnProperty(p)||f===v||f==null&&v==null||tt(t,e,p,f,a,v)}function Lm(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ry(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],i=l.transferSize,u=l.initiatorType,c=l.duration;if(i&&c&&Lm(u)){for(u=0,c=l.responseEnd,a+=1;a<n.length;a++){var r=n[a],o=r.startTime;if(o>c)break;var s=r.transferSize,p=r.initiatorType;s&&Lm(p)&&(r=r.responseEnd,u+=s*(r<c?1:(c-o)/(r-o)))}if(--a,e+=8*(i+u)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ps=null,vs=null;function Fi(t){return t.nodeType===9?t:t.ownerDocument}function Gm(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function jp(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Yp(t,e,n,a){return n=Fi(n).createElement(t),n[Mt]=a,n[ae]=e,kt(n,t,e),Ct(n),n}function gs(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var so=null;function By(){var t=window.event;return t&&t.type==="popstate"?t===so?!1:(so=t,!0):(so=null,!1)}var gf=typeof setTimeout=="function"?setTimeout:void 0,ky=typeof clearTimeout=="function"?clearTimeout:void 0,Vm=typeof Promise=="function"?Promise:void 0,Xm=typeof requestAnimationFrame=="function"?requestAnimationFrame:gf,Hy=typeof queueMicrotask=="function"?queueMicrotask:typeof Vm<"u"?function(t){return Vm.resolve(null).then(t).catch(qy)}:gf;function qy(t){setTimeout(function(){throw t})}function ua(t){return t==="head"}function Qm(t,e){var n=e,a=0;do{var l=n.nextSibling;if(t.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){t.removeChild(l),Bl(e);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")mo(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,mo(n);for(var i=n.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[uu]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=u}}else n==="body"&&mo(t.ownerDocument.body);n=l}while(n);Bl(e)}function Zm(t,e){var n=t;t=0;do{var a=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=a}while(n)}function Lp(t,e,n){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,n!=null&&(t.style.viewTransitionClass=n),n=getComputedStyle(t),n.display==="inline"){if(e=t.getClientRects(),e.length===1)var a=1;else for(var l=a=0;l<e.length;l++){var i=e[l];0<i.width&&0<i.height&&a++}a===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+n.paddingTop,t.marginBottom="-"+n.paddingBottom)}}function Gp(t,e){t=t.style,e=e.style;var n=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(n=e.display,t.display=n==null||typeof n=="boolean"?"":n,n=e.margin,n!=null?t.margin=n:(n=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=n==null||typeof n=="boolean"?"":n,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Vp(t,e,n){return n=n.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=n.innerHeight&&t.left<=n.innerWidth}}function ys(t){var e=t.getBoundingClientRect(),n=getComputedStyle(t);return Vp(e,n,t)}function jy(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var n=getComputedStyle(t);return Vp(e,n,t)}function Yy(t){return t.documentElement.clientHeight}function Ly(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Gy(t,e,n,a,l,i,u,c,r){var o=e.nodeType===9?e:e.ownerDocument;try{var s=o.startViewTransition({update:function(){var f=o.defaultView,v=f.navigation&&f.navigation.transition,b=o.fonts.status;a();var U=[];if(b==="loaded"&&(Yy(o),o.fonts.status==="loading"&&U.push(o.fonts.ready)),b=U.length,t!==null)for(var w=t.suspenseyImages,g=0,m=0;m<w.length;m++){var d=w[m];if(!d.complete){var y=d.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(g+=nv(d),g>rc){U.length=b;break}d=new Promise(Ly.bind(d)),U.push(d)}}}if(0<U.length)return f=Promise.race([Promise.all(U),new Promise(function(A){return setTimeout(A,500)})]).then(l,l),(v?Promise.allSettled([v.finished,f]):f).then(i,i);if(l(),v)return v.finished.then(i,i);i()},types:n});o.__reactViewTransition=s;var p=[];return s.ready.then(function(){for(var f=o.documentElement.getAnimations({subtree:!0}),v=0;v<f.length;v++){var b=f[v],U=b.effect,w=U.pseudoElement;if(w!=null&&w.startsWith("::view-transition")){p.push(b),b=U.getKeyframes();for(var g=w=void 0,m=!0,d=0;d<b.length;d++){var y=b[d],A=y.width;if(w===void 0)w=A;else if(w!==A){m=!1;break}if(A=y.height,g===void 0)g=A;else if(g!==A){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&w!==void 0&&g!==void 0&&(U.setKeyframes(b),m=getComputedStyle(U.target,U.pseudoElement),m.width!==w||m.height!==g)&&(m=b[0],m.width=w,m.height=g,m=b[b.length-1],m.width=w,m.height=g,U.setKeyframes(b))}}u()},function(f){o.__reactViewTransition===s&&(o.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&r(f)}finally{a(),l(),u()}}),s.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();o.__reactViewTransition===s&&(o.__reactViewTransition=null),c()}),s}catch{return a(),l(),u(),null}}function ba(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}ba.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:ut({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};ba.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,n=t.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var i=n[l].effect;i!==null&&i.target===t&&i.pseudoElement===e&&a.push(n[l])}return a};ba.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Xp(t){return{name:t,group:new ba("group",t),imagePair:new ba("image-pair",t),old:new ba("old",t),new:new ba("new",t)}}function ge(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ge.prototype.addEventListener=function(t,e,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Qp(i,t,e,n)===-1){var u=this,c=e;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(r){u.removeEventListener(t,e,n),typeof e=="function"?e.call(this,r):e.handleEvent(r)}),a!==null&&(l=u.removeEventListener.bind(u,t,e,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=_l(n),i.push({type:t,listener:e,optionsOrUseCapture:n,attachedListener:c,cleanup:l}),ne(this._fragmentFiber.child,!1,Vy,t,c,a)}this._eventListeners=i}};function Vy(t,e,n,a){return Nt(t).addEventListener(e,n,a),!1}ge.prototype.removeEventListener=function(t,e,n){var a=this._eventListeners;if(a!==null&&(e=Qp(a,t,e,n),e!==-1)){var l=a[e];n=l.attachedListener;var i=l.cleanup;l=_l(l.optionsOrUseCapture),ne(this._fragmentFiber.child,!1,Xy,t,n,l),a.splice(e,1),i!==null&&i()}};function Xy(t,e,n,a){return Nt(t).removeEventListener(e,n,a),!1}function _l(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Wm(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Qp(t,e,n,a){if(t.length===0)return-1;a=Wm(a);for(var l=0;l<t.length;l++){var i=t[l];if(i.type===e&&i.listener===n&&Wm(i.optionsOrUseCapture)===a)return l}return-1}ge.prototype.dispatchEvent=function(t){var e=Ma(this._fragmentFiber);if(e===null)return!0;e=Nt(e);var n=this._eventListeners;if(n!==null&&0<n.length||!t.bubbles){var a=e.nodeType===9?e.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var i=n[l];a.addEventListener(i.type,i.attachedListener,_l(i.optionsOrUseCapture))}if(e.appendChild(a),t=a.dispatchEvent(t),n)for(l=0;l<n.length;l++)i=n[l],a.removeEventListener(i.type,i.attachedListener,_l(i.optionsOrUseCapture));return e.removeChild(a),t}return e.dispatchEvent(t)};ge.prototype.focus=function(t){ne(this._fragmentFiber.child,!0,Zp,t,void 0,void 0)};function Zp(t,e){return t.tag===6?!1:(t=Nt(t),a2(t,e))}ge.prototype.focusLast=function(t){var e=[];ne(this._fragmentFiber.child,!0,yf,e,void 0,void 0);for(var n=e.length-1;0<=n&&!Zp(e[n],t);n--);};function yf(t,e){return e.push(t),!1}ge.prototype.blur=function(){var t=Ma(this._fragmentFiber);t!==null&&(t=Nt(t),t=Fi(t).activeElement,t!==null&&ne(this._fragmentFiber.child,!1,Qy,t,void 0,void 0))};function Qy(t,e){return t.tag===6?!1:(t=Nt(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ge.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),ne(this._fragmentFiber.child,!1,Zy,t,void 0,void 0)};function Zy(t,e){return t.tag===6||(t=Nt(t),e.observe(t)),!1}ge.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),ne(this._fragmentFiber.child,!1,Wy,t,void 0,void 0);for(var n=e=0;n<Re.length;n++){var a=Re[n];a.fragmentInstance===this&&a.observer===t?t.unobserve(a.instance):Re[e++]=a}Re.length=e}};function Wy(t,e){return t.tag===6||(t=Nt(t),e.unobserve(t)),!1}var Re=[],fo=!1;function Ky(t,e,n){Re.push({fragmentInstance:t,observer:e,instance:n}),fo||(fo=!0,l2(function(){fo=!1;var a=Re;Re=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}ge.prototype.getClientRects=function(){var t=[];return ne(this._fragmentFiber.child,!1,Jy,t,void 0,void 0),t};function Jy(t,e){if(t.tag===6){t=t.stateNode;var n=t.ownerDocument.createRange();n.selectNodeContents(t),e.push.apply(e,n.getClientRects())}else t=Nt(t),e.push.apply(e,t.getClientRects());return!1}ge.prototype.getRootNode=function(t){var e=Ma(this._fragmentFiber);return e===null?this:Nt(e).getRootNode(t)};ge.prototype.compareDocumentPosition=function(t){var e=Ma(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ne(this._fragmentFiber.child,!1,yf,n,void 0,void 0);var a=Nt(e);if(n.length===0){if(n=a,wd(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(n=e)}e=this._fragmentFiber;var l=a=n.compareDocumentPosition(t);return n===t?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=p0(e)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=Nt(n).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=Nt(n[0]),l=Nt(n[n.length-1]);var i=wd(this._fragmentFiber)?e.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=e.compareDocumentPosition(t),c=l.compareDocumentPosition(t),r=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,e=a&&e===t||i&&l===t||r||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&e===t||!i&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Fy(e,this._fragmentFiber,n[0],n[n.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Fy(t,e,n,a,l){var i=ya(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)t:{for(;i!==null;){if(i.tag===7&&(i===e||i.alternate===e)){n=!0;break t}i=i.return}n=!1}return n}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;t:{for(i=e,e=Ma(e);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==e&&i.alternate!==e)){i=!0;break t}i=i.return}i=!1}return i}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!i)&&!(e=i===n)&&(e=po(n,i,Ed),e===null?e=!1:(ne(e,!0,wg,i,n),i=nl,nl=null,e=i!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!i)&&!(e=i===a)&&(e=po(a,i,Ed),e===null?e=!1:(ne(e,!0,Eg,i,a),i=nl,ho=nl=null,e=i!==null)),e):!1}function Km(t,e){var n=t.ownerDocument.createRange();n.selectNodeContents(t),t=n.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ge.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(S(566));var e=[];ne(this._fragmentFiber.child,!1,yf,e,void 0,void 0);var n=t!==!1;if(e.length===0){var a=p0(this._fragmentFiber);if(a=n?a[1]||a[0]||Ma(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){t=Nt(a),Km(t,n);return}if(a=Nt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(t);return}a.scrollIntoView(t)}}for(a=n?e.length-1:0;a!==(n?-1:e.length);){var l=e[a];l.tag===6?(l=Nt(l),Km(l,n)):Nt(l).scrollIntoView(t),a+=n?-1:1}};function Py(t,e){return t=Nt(t),Wp(t,e),!1}function Wp(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function Kp(t,e){var n=e._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];t.addEventListener(l.type,l.attachedListener,_l(l.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(i){for(var u=0,c=0;c<Re.length;c++){var r=Re[c];(r.fragmentInstance!==e||r.observer!==i||r.instance!==t)&&(Re[u++]=r)}Re.length=u,i.observe(t)}),Wp(t,e))}function $y(t,e){var n=e._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];t.removeEventListener(l.type,l.attachedListener,_l(l.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?Ky(e,i,t):i.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function bs(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":bs(n),Yc(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function t2(t,e,n,a){for(;t.nodeType===1;){var l=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[uu])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=Oe(t.nextSibling),t===null)break}return null}function e2(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Oe(t.nextSibling),t===null))return null;return t}function Jp(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Oe(t.nextSibling),t===null))return null;return t}function Ss(t){return t.data==="$?"||t.data==="$~"}function bf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function n2(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var a=function(){e(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function Oe(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Us=null;function Jm(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Oe(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Fm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function a2(t,e){function n(){a=!0}if(t.ownerDocument.activeElement===t)return!0;var a=!1;try{t.ownerDocument.addEventListener("focus",n,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",n,!0)}return a}function l2(t){Xm(function(){Xm(function(e){return t(e)})})}function Fp(t,e,n){switch(e=Fi(n),t){case"html":if(t=e.documentElement,!t)throw Error(S(452));return t;case"head":if(t=e.head,!t)throw Error(S(453));return t;case"body":if(t=e.body,!t)throw Error(S(454));return t;default:throw Error(S(451))}}function Pp(t,e,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&tt(t,e,a,null,My,l)}n.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Je&&(t.onclick=null),Yc(t)}function mo(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Yc(t)}var Ce=new Map,Pm=new Set;function Pi(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var xn=W.d;W.d={f:i2,r:u2,D:c2,C:r2,L:o2,m:s2,X:d2,S:f2,M:m2};function i2(){var t=xn.f(),e=er();return t||e}function u2(t){var e=Hl(t);e!==null&&e.tag===5&&e.type==="form"?Bh(e):xn.r(t)}var Ll=typeof document>"u"?null:document;function $p(t,e,n){var a=Ll;if(a&&typeof e=="string"&&e){var l=Ne(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),Pm.has(l)||(Pm.add(l),t={rel:t,crossOrigin:n,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),kt(e,"link",t),Ct(e),a.head.appendChild(e)))}}function c2(t){xn.D(t),$p("dns-prefetch",t,null)}function r2(t,e){xn.C(t,e),$p("preconnect",t,e)}function o2(t,e,n){xn.L(t,e,n);var a=Ll;if(a&&t&&e){var l='link[rel="preload"][as="'+Ne(e)+'"]';e==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Ne(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Ne(n.imageSizes)+'"]')):l+='[href="'+Ne(t)+'"]';var i=l;switch(e){case"style":i=Ml(t);break;case"script":i=Gl(t)}if(!(Ce.has(i)||(t=ut({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Ce.set(i,t),a.querySelector(l)!==null||e==="style"&&a.querySelector(du(i))||e==="script"&&a.querySelector(mu(i))))){var u=a.createElement("link");kt(u,"link",t),e==="style"&&(u[pc]=!0,u.onload=u.onerror=function(){E0(u)}),Ct(u),a.head.appendChild(u)}}}function s2(t,e){xn.m(t,e);var n=Ll;if(n&&t){var a=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Ne(a)+'"][href="'+Ne(t)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Gl(t)}if(!Ce.has(i)&&(t=ut({rel:"modulepreload",href:t},e),Ce.set(i,t),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(mu(i)))return}a=n.createElement("link"),kt(a,"link",t),Ct(a),n.head.appendChild(a)}}}function f2(t,e,n){xn.S(t,e,n);var a=Ll;if(a&&t){var l=hl(a).hoistableStyles,i=Ml(t);e=e||"default";var u=l.get(i);if(!u){var c={loading:0,preload:null};if(u=a.querySelector(du(i)))c.loading=5;else{t=ut({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Ce.get(i))&&Sf(t,n);var r=u=a.createElement("link");Ct(r),kt(r,"link",t),r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),r.addEventListener("load",function(){c.loading|=1}),r.addEventListener("error",function(){c.loading|=2}),c.loading|=4,uc(u,e,a)}u={type:"stylesheet",instance:u,count:1,state:c},l.set(i,u)}}}function d2(t,e){xn.X(t,e);var n=Ll;if(n&&t){var a=hl(n).hoistableScripts,l=Gl(t),i=a.get(l);i||(i=n.querySelector(mu(l)),i||(t=ut({src:t,async:!0},e),(e=Ce.get(l))&&Uf(t,e),i=n.createElement("script"),Ct(i),kt(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function m2(t,e){xn.M(t,e);var n=Ll;if(n&&t){var a=hl(n).hoistableScripts,l=Gl(t),i=a.get(l);i||(i=n.querySelector(mu(l)),i||(t=ut({src:t,async:!0,type:"module"},e),(e=Ce.get(l))&&Uf(t,e),i=n.createElement("script"),Ct(i),kt(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function $m(t,e,n,a){var l=(l=Vn.current)?Pi(l):null;if(!l)throw Error(S(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ml(n.href),e=hl(l).hoistableStyles,a=e.get(n),a||(a={type:"style",instance:null,count:0,state:null},e.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=Ml(n.href);var i=hl(l).hoistableStyles,u=i.get(t);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=l.querySelector(du(t)))?i._p||(u.instance=i,u.state.loading=5):(i=Ce.get(t),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ce.set(t,i)),h2(l,t,i,u.state))),e&&a===null)throw Error(S(528,""));return u}if(e&&a!==null)throw Error(S(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(n=Gl(n),e=hl(l).hoistableScripts,a=e.get(n),a||(a={type:"script",instance:null,count:0,state:null},e.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(S(444,t))}}function Ml(t){return'href="'+Ne(t)+'"'}function du(t){return'link[rel="stylesheet"]['+t+"]"}function tv(t){return ut({},t,{"data-precedence":t.precedence,precedence:null})}function h2(t,e,n,a){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[pc]!==!0){a.loading=1;return}}else e=t.createElement("link"),e[pc]=!0,e.onload=e.onerror=E0.bind(null,e),kt(e,"link",n),Ct(e),t.head.appendChild(e);a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function Gl(t){return'[src="'+Ne(t)+'"]'}function mu(t){return"script[async]"+t}function t0(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+Ne(n.href)+'"]');if(a)return e.instance=a,Ct(a),a;var l=ut({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),Ct(a),kt(a,"style",l),uc(a,n.precedence,t),e.instance=a;case"stylesheet":l=Ml(n.href);var i=t.querySelector(du(l));if(i)return e.state.loading|=4,e.instance=i,Ct(i),i;a=tv(n),(l=Ce.get(l))&&Sf(a,l),i=(t.ownerDocument||t).createElement("link"),Ct(i);var u=i;return u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),kt(i,"link",a),e.state.loading|=4,uc(i,n.precedence,t),e.instance=i;case"script":return i=Gl(n.src),(l=t.querySelector(mu(i)))?(e.instance=l,Ct(l),l):(a=n,(l=Ce.get(i))&&(a=ut({},n),Uf(a,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ct(l),kt(l,"link",a),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(S(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,uc(a,n.precedence,t));return e.instance}function uc(t,e,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===e)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Sf(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Uf(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var cc=null;function e0(t,e,n){if(cc===null){var a=new Map,l=cc=new Map;l.set(n,a)}else l=cc,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(t))return a;for(a.set(t,null),n=n.getElementsByTagName(t),l=0;l<n.length;l++){var i=n[l];if(!(i[uu]||i[Mt]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=t+u;var c=a.get(u);c?c.push(i):a.set(u,[i])}}return a}function Ts(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function p2(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function n0(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function ev(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function nv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function a0(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=nv(e),t.suspenseyImages.push(e)),t=y2.bind(t),e.decode().then(t,t))}function v2(t,e,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=Ml(a.href),i=e.querySelector(du(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=$i.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=i,Ct(i);return}i=e.ownerDocument||e,a=tv(a),(l=Ce.get(l))&&Sf(a,l),i=i.createElement("link"),Ct(i);var u=i;u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),kt(i,"link",a),n.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=$i.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var rc=0;function g2(t,e){return t.stylesheets&&t.count===0&&oc(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var a=setTimeout(function(){if(t.stylesheets&&oc(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&rc===0&&(rc=62500*Ry());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&oc(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>rc?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function av(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)oc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function $i(){this.count--,av(this)}function y2(){this.imgCount--,av(this)}var Hc=null;function oc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hc=new Map,e.forEach(b2,t),Hc=null,$i.call(t))}function b2(t,e){if(!(e.state.loading&4)){var n=Hc.get(t);if(n)var a=n.get(null);else{n=new Map,Hc.set(t,n);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),a=u)}a&&n.set(null,a)}l=e.instance,u=l.getAttribute("data-precedence"),i=n.get(u)||a,i===a&&n.set(null,l),n.set(u,l),this.count++,a=$i.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Il={$$typeof:Ke,Provider:null,Consumer:null,_currentValue:Sa,_currentValue2:Sa,_threadCount:0};function S2(t,e,n,a,l,i,u,c,r){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jr(0),this.hiddenUpdates=jr(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.transitionTypes=null,this.incompleteTransitions=new Map}function lv(t,e,n,a,l,i,u,c,r,o,s,p){return t=new S2(t,e,n,u,r,o,s,p,c),e=1,i===!0&&(e|=24),i=te(3,null,null,e),t.current=i,i.stateNode=t,e=js(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:e},Gs(i),t}function iv(t){return t?(t=sl,t):sl}function uv(t,e,n,a,l,i){l=iv(l),a.context===null?a.context=l:a.pendingContext=l,a=Qn(e),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=Zn(t,a,e),n!==null&&(ee(n,t,e),Di(n,t,e))}function l0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Tf(t,e){l0(t,e),(t=t.alternate)&&l0(t,e)}function cv(t){if(t.tag===13||t.tag===31){var e=Ba(t,67108864);e!==null&&ee(e,t,67108864),Tf(t,67108864)}}function i0(t){if(t.tag===13||t.tag===31){var e=pe();e=Es(e);var n=Ba(t,e);n!==null&&ee(n,t,e),Tf(t,e)}}var Rl=!0;function U2(t,e,n,a){var l=I.T;I.T=null;var i=W.p;try{W.p=2,xf(t,e,n,a)}finally{W.p=i,I.T=l}}function T2(t,e,n,a){var l=I.T;I.T=null;var i=W.p;try{W.p=8,xf(t,e,n,a)}finally{W.p=i,I.T=l}}function xf(t,e,n,a){if(Rl){var l=xs(a);if(l===null)oo(t,e,a,qc,n),u0(t,a);else if(A2(l,t,e,n,a))a.stopPropagation();else if(u0(t,a),e&4&&-1<x2.indexOf(t)){for(;l!==null;){var i=Hl(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=pa(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var r=1<<31-he(u);c.entanglements[1]|=r,u&=~r}an(i),(Z&6)===0&&(Mc=de()+500,fu(0,!1))}}break;case 31:case 13:c=Ba(i,2),c!==null&&ee(c,i,2),er(),Tf(i,2)}if(i=xs(a),i===null&&oo(t,e,a,qc,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else oo(t,e,a,null,n)}}function xs(t){return t=Ds(t),Af(t)}var qc=null;function Af(t){if(qc=null,t=ya(t),t!==null){var e=nu(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=d0(e),t!==null)return t;t=null}else if(n===31){if(t=m0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return qc=t,null}function rv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(kg()){case b0:return 2;case S0:return 8;case hc:case Hg:return 32;case U0:return 268435456;default:return 32}default:return 32}}var As=!1,Fn=null,Pn=null,$n=null,tu=new Map,eu=new Map,kn=[],x2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function u0(t,e){switch(t){case"focusin":case"focusout":Fn=null;break;case"dragenter":case"dragleave":Pn=null;break;case"mouseover":case"mouseout":$n=null;break;case"pointerover":case"pointerout":tu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":eu.delete(e.pointerId)}}function Si(t,e,n,a,l,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},e!==null&&(e=Hl(e),e!==null&&cv(e)),t):(t.eventSystemFlags|=a,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function A2(t,e,n,a,l){switch(e){case"focusin":return Fn=Si(Fn,t,e,n,a,l),!0;case"dragenter":return Pn=Si(Pn,t,e,n,a,l),!0;case"mouseover":return $n=Si($n,t,e,n,a,l),!0;case"pointerover":var i=l.pointerId;return tu.set(i,Si(tu.get(i)||null,t,e,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,eu.set(i,Si(eu.get(i)||null,t,e,n,a,l)),!0}return!1}function ov(t){var e=ya(t.target);if(e!==null){var n=nu(e);if(n!==null){if(e=n.tag,e===13){if(e=d0(n),e!==null){t.blockedOn=e,_d(t.priority,function(){i0(n)});return}}else if(e===31){if(e=m0(n),e!==null){t.blockedOn=e,_d(t.priority,function(){i0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function sc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=xs(t.nativeEvent);if(n===null){n=t.nativeEvent;var a=new n.constructor(n.type,n);wo=a,n.target.dispatchEvent(a),wo=null}else return e=Hl(n),e!==null&&cv(e),t.blockedOn=n,!1;e.shift()}return!0}function c0(t,e,n){sc(t)&&n.delete(e)}function z2(){As=!1,Fn!==null&&sc(Fn)&&(Fn=null),Pn!==null&&sc(Pn)&&(Pn=null),$n!==null&&sc($n)&&($n=null),tu.forEach(c0),eu.forEach(c0)}function Vu(t,e){t.blockedOn===e&&(t.blockedOn=null,As||(As=!0,wt.unstable_scheduleCallback(wt.unstable_NormalPriority,z2)))}var Xu=null;function r0(t){Xu!==t&&(Xu=t,wt.unstable_scheduleCallback(wt.unstable_NormalPriority,function(){Xu===t&&(Xu=null);for(var e=0;e<t.length;e+=3){var n=t[e],a=t[e+1],l=t[e+2];if(typeof a!="function"){if(Af(a||n)===null)continue;break}var i=Hl(n);i!==null&&(t.splice(e,3),e-=3,Go(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function Bl(t){function e(r){return Vu(r,t)}Fn!==null&&Vu(Fn,t),Pn!==null&&Vu(Pn,t),$n!==null&&Vu($n,t),tu.forEach(e),eu.forEach(e);for(var n=0;n<kn.length;n++){var a=kn[n];a.blockedOn===t&&(a.blockedOn=null)}for(;0<kn.length&&(n=kn[0],n.blockedOn===null);)ov(n),n.blockedOn===null&&kn.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],u=l[ae]||null;if(typeof i=="function")u||r0(n);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[ae]||null)c=u.formAction;else if(Af(l)!==null)continue}else c=u.action;typeof c=="function"?n[a+1]=c:(n.splice(a,3),a-=3),r0(n)}}}function sv(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function zf(t){this._internalRoot=t}lr.prototype.render=zf.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(S(409));var n=e.current,a=pe();uv(n,a,t,e,null,null)};lr.prototype.unmount=zf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;uv(t.current,2,null,t,null,null),er(),e[kl]=null}};function lr(t){this._internalRoot=t}lr.prototype.unstable_scheduleHydration=function(t){if(t){var e=w0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<kn.length&&e!==0&&e<kn[n].priority;n++);kn.splice(n,0,t),n===0&&ov(t)}};var o0=s0.version;if(o0!=="19.3.1")throw Error(S(527,o0,"19.3.1"));W.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(S(188)):(t=Object.keys(t).join(","),Error(S(268,t)));return t=Ng(e),t=t!==null?h0(t):null,t=t===null?null:t.stateNode,t};var N2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ui=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ui.isDisabled&&Ui.supportsFiber))try{au=Ui.inject(N2),me=Ui}catch{}var Ui;ir.createRoot=function(t,e){if(!f0(t))throw Error(S(299));var n=!1,a="",l=Vh,i=Xh,u=Qh;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=lv(t,1,!1,null,null,n,a,null,l,i,u,sv),t[kl]=e.current,vf(t),new zf(e)};ir.hydrateRoot=function(t,e,n){if(!f0(t))throw Error(S(299));var a=!1,l="",i=Vh,u=Xh,c=Qh,r=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(r=n.formState)),e=lv(t,1,!0,e,n??null,a,l,r,i,u,c,sv),e.context=iv(null),n=e.current,a=pe(),a=Es(a),l=Qn(a),l.callback=null,Zn(n,l,a),n=a,e.current.lanes=n,iu(e,n),an(e),t[kl]=e.current,vf(t),new lr(e)};ir.version="19.3.1"});var hv=je((Gb,mv)=>{"use strict";function dv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dv)}catch(t){console.error(t)}}dv(),mv.exports=fv()});var J=Se(Nn());var Za={};Pv(Za,{AdminPanel:()=>H,Alert:()=>$l,Avatar:()=>ii,Badge:()=>On,Breadcrumbs:()=>Jl,Button:()=>k,Calendar:()=>ri,Card:()=>Le,Chart:()=>li,Confirmation:()=>ei,Dashboard:()=>Kl,DonutChart:()=>ui,Drawer:()=>zr,FileUpload:()=>Xa,Form:()=>ue,FormBuilder:()=>fi,Icon:()=>Ye,Kanban:()=>oi,MediaManager:()=>si,Modal:()=>Pl,Navbar:()=>oa,Notification:()=>ti,Pagination:()=>Va,Repeater:()=>ni,RichTextEditor:()=>ai,SchemaFields:()=>da,Select:()=>wn,Sidebar:()=>sa,Spark:()=>Qa,StatCard:()=>fa,Table:()=>ci,Tabs:()=>Fl,TextArea:()=>wr,TextInput:()=>ie,VirtualList:()=>Zl,Widget:()=>P,usePanel:()=>En,useResource:()=>Ql});var St=Se(Nn(),1),rt=Se(Nn(),1),T=Se(ra(),1),cn=Se(Nn(),1),D=Se(ra(),1);function Ql(t,{revision:e=0,delay:n=0}={}){let[a,l]=(0,St.useState)(0),[i,u]=(0,St.useState)({}),c=JSON.stringify([t,e,a]);(0,St.useEffect)(()=>{if(!t)return;let o=new AbortController,s=setTimeout(async()=>{try{let p=await fetch(t,{signal:o.signal});if(!p.ok)throw Error("Resource request failed ("+p.status+")");let f=await p.json();o.signal.aborted||u({key:c,data:f})}catch(p){o.signal.aborted||u({key:c,error:p})}},n);return()=>{clearTimeout(s),o.abort()}},[c,t,n]);let r=i.key===c;return{data:r?i.data:void 0,error:r?i.error:void 0,loading:!!t&&!r,refresh:()=>l(o=>o+1)}}function Va({page:t,size:e,total:n,onChange:a,previous:l="Previous",next:i="Next",disabled:u=!1,compact:c=!1}){let r=Math.min(n,(t+1)*e);return c?(0,St.createElement)("div",{className:"pages"},(n?t*e+1:0)+"\u2013"+r+" of "+n+" ",(0,St.createElement)("button",{type:"button",className:"btn",title:"Previous page",disabled:t<=0,onClick:()=>a(t-1)},l),(0,St.createElement)("button",{type:"button",className:"btn",title:"Next page",disabled:u||r>=n,onClick:()=>a(t+1)},i)):(0,St.createElement)("nav",{"aria-label":"Pagination"},(0,St.createElement)("button",{type:"button",disabled:t<=0,onClick:()=>a(t-1)},l),(0,St.createElement)("span",{"aria-live":"polite"},(n?t*e+1:0)+"\u2013"+r+" of "+n),(0,St.createElement)("button",{type:"button",disabled:u||r>=n,onClick:()=>a(t+1)},i))}function Zl({items:t,height:e,rowHeight:n,renderRow:a,overscan:l=4,label:i="Records"}){let u=(0,St.useRef)(null),[c,r]=(0,St.useState)(0);if((0,St.useEffect)(()=>{u.current&&r(u.current.scrollTop)},[t.length,e,n]),!(e>0&&n>0))throw Error("Positive dimensions required");let o=Math.max(0,Math.floor(Math.min(c,Math.max(0,t.length*n-e))/n)-l);return(0,St.createElement)("div",{ref:u,role:"list","aria-label":i,tabIndex:0,onScroll:s=>r(s.currentTarget.scrollTop),style:{height:e,overflow:"auto"}},(0,St.createElement)("div",{style:{height:t.length*n,position:"relative"}},t.slice(o,o+Math.ceil(e/n)+2*l+1).map((s,p)=>{let f=p+o;return(0,St.createElement)("div",{key:f,role:"listitem","aria-setsize":t.length,"aria-posinset":f+1,style:{position:"absolute",top:f*n,height:n,width:"100%"}},a(s,f))})))}var id=(0,rt.createContext)({}),De=(...t)=>t.filter(Boolean).join(" ");function En(){return(0,rt.useContext)(id)}function Ye({name:t,fallback:e=null,...n}){let a=En().icons?.[t];return a?(0,T.jsx)(a,{...n}):e}function H({brand:t,theme:e="light",tokens:n={},icons:a={},classes:l={},density:i,sidebar:u,navbar:c,children:r,className:o,style:s,...p}){let[f,v]=(0,rt.useState)(!1),b=()=>v(!1);return(0,rt.useEffect)(()=>{if(!f)return;let U=w=>{w.key==="Escape"&&b()};return window.addEventListener("keydown",U),()=>window.removeEventListener("keydown",U)},[f]),(0,T.jsx)(id.Provider,{value:{brand:t,theme:e,tokens:n,icons:a,classes:l,closeMenu:b},children:(0,T.jsxs)("div",{...p,"data-panelkit":"",className:De("pk app",f&&"menu",e==="dark"&&"dark",i,o),style:{...Object.fromEntries(Object.entries(n).map(([U,w])=>["--"+U,w])),...s},children:[u&&f&&(0,T.jsx)("button",{type:"button","aria-label":"Close navigation",className:"veil",onClick:b}),u,c||u?(0,T.jsxs)("div",{className:"workspace",style:u?void 0:{marginLeft:0},children:[u&&(0,T.jsx)("button",{type:"button",className:"mobile pk-menu btn","aria-label":"Open navigation","aria-expanded":f,onClick:()=>v(!0),children:(0,T.jsx)(Ye,{name:"menu",fallback:"\u2630"})}),c,(0,T.jsx)("main",{children:r})]}):r]})})}function Wl(t,e,n){function a({className:l,...i}){let{classes:u}=En();return rt.default.createElement(t,{...i,className:De(e,u?.[n],l)})}return a.displayName=n,a}var Le=Wl("section","box","Card"),P=Wl("section","box pk-pad","Widget"),Kl=Wl("div","metrics","Dashboard"),oa=Wl("header","","Navbar"),k=Wl("button","btn","Button");function sa({items:t=[],active:e,onSelect:n,children:a,className:l,...i}){let{brand:u,classes:c,closeMenu:r}=En();return(0,T.jsxs)("aside",{...i,className:De(c?.Sidebar,l),children:[t.length>0&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("div",{className:"pk-pad",children:(0,T.jsx)("b",{children:u})}),(0,T.jsx)("nav",{children:t.map(({id:o,label:s,icon:p,badge:f})=>(0,T.jsxs)("button",{type:"button","aria-current":e===o?"page":void 0,className:e===o?"selected":"",onClick:()=>{r?.(),n?.(o)},children:[(0,T.jsx)(Ye,{name:o,fallback:p}),s,f!=null&&(0,T.jsx)("em",{children:f})]},o))})]}),a]})}function Jl({items:t,separator:e=(0,T.jsx)(Ye,{name:"separator",fallback:"\u203A"}),children:n,...a}){return(0,T.jsx)("div",{"aria-label":"Breadcrumb",...a,className:De("breadcrumb",a.className),children:t?t.map((l,i)=>(0,T.jsxs)(rt.default.Fragment,{children:[i>0&&e,i===t.length-1?(0,T.jsx)("b",{"aria-current":"page",children:l}):l]},i)):n})}function Fl({items:t,value:e,onChange:n,label:a="Sections",className:l,...i}){let u=(0,rt.useId)(),[c,r]=(0,rt.useState)(0),o=Math.max(0,t.findIndex(p=>p.id===(e??t[c]?.id)));function s(p){r(p),n?.(t[p].id)}return(0,T.jsxs)("div",{...i,className:De("pk-tabs",l),children:[(0,T.jsx)("div",{role:"tablist","aria-label":a,children:t.map((p,f)=>(0,T.jsx)("button",{type:"button",role:"tab",tabIndex:o===f?0:-1,"aria-selected":f===o,id:u+f,"aria-controls":u+"p"+f,onClick:()=>s(f),onKeyDown:v=>{let b={ArrowLeft:f-1,ArrowRight:f+1,Home:0,End:t.length-1}[v.key];typeof b=="number"&&(v.preventDefault(),b=(b+t.length)%t.length,s(b),v.currentTarget.parentElement.children[b].focus())},children:p.label},p.id))}),t.map((p,f)=>(0,T.jsx)("div",{role:"tabpanel",id:u+"p"+f,"aria-labelledby":u+f,hidden:f!==o,children:f===o&&p.content},p.id))]})}function fa({label:t,title:e,value:n,icon:a,color:l="var(--accent)",data:i,children:u,trend:c,className:r,...o}){return(0,T.jsxs)(Le,{...o,className:De("kpi",r),children:[(0,T.jsxs)("div",{className:"kname",children:[a&&(0,T.jsx)("span",{style:{color:l,background:"color-mix(in srgb,"+l+" 11%,transparent)"},children:a}),t??e]}),(0,T.jsx)("strong",{children:n}),c&&(0,T.jsx)("div",{className:"trend",children:c}),u,i?.length>0&&(0,T.jsx)(Qa,{data:i,color:l})]})}function Pl({open:t=!0,onClose:e,children:n,center:a=!0,className:l,...i}){let u=(0,rt.useRef)(null);return(0,rt.useEffect)(()=>{let c=u.current;if(t&&c)return c.showModal(),()=>c.close()},[t]),t?(0,T.jsx)("dialog",{"aria-label":"Dialog",...i,ref:u,className:De(a&&"center",l),onCancel:c=>{c.preventDefault(),e?.()},onClick:c=>{c.target===u.current&&e?.()},children:n}):null}function zr(t){return(0,T.jsx)(Pl,{...t,center:!1})}function $l({children:t,...e}){return(0,T.jsx)("div",{role:"alert",...e,children:t})}function ti({onClose:t,children:e,duration:n=0,className:a,...l}){return(0,rt.useEffect)(()=>{if(n>0&&t){let i=setTimeout(t,n);return()=>clearTimeout(i)}},[n,t]),(0,T.jsxs)("div",{role:"status",...l,className:De("toast",a),children:[e,t&&(0,T.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:t,children:(0,T.jsx)(Ye,{name:"close",fallback:"\xD7"})})]})}function ei({onConfirm:t,onClose:e,title:n="Confirm",confirmLabel:a="Confirm",cancelLabel:l="Cancel",children:i,...u}){return(0,T.jsx)(Pl,{...u,"aria-label":n,onClose:e,children:(0,T.jsxs)("div",{className:"pk-pad",children:[(0,T.jsx)("h2",{children:n}),i,(0,T.jsxs)("div",{className:"pk-row",children:[(0,T.jsx)(k,{type:"button",onClick:e,children:l}),(0,T.jsx)(k,{type:"button",className:"primary",onClick:t,children:a})]})]})})}function ue({onValues:t,onSubmit:e,children:n,...a}){return(0,T.jsx)("form",{...a,onSubmit:l=>{t?(l.preventDefault(),t(new FormData(l.currentTarget),l)):e||l.preventDefault(),e?.(l)},children:n})}function Nr(t){return function({label:n,options:a,children:l,error:i,wrapperClass:u,...c}){let r=(0,rt.useId)(),o=rt.default.createElement(t,{...c,"aria-label":c["aria-label"]??(typeof n=="string"?n:void 0),"aria-invalid":i?!0:void 0,"aria-describedby":i?r:c["aria-describedby"]},a?a.map(s=>(0,T.jsx)("option",{value:s.value??s,children:s.label??s},s.value??s)):l);return n?(0,T.jsxs)("label",{className:u,children:[n,o,i&&(0,T.jsx)("small",{role:"alert",id:r,children:i})]}):o}}var ie=Nr("input"),wn=Nr("select"),wr=Nr("textarea");function Xa({maxBytes:t=1/0,onFiles:e,onError:n,onChange:a,...l}){return(0,T.jsx)(ie,{...l,type:"file",onChange:i=>{let u=[...i.target.files];if(u.some(c=>c.size>t)){i.target.value="",n?.("File too large");return}e?.(u),a?.(i)}})}function ni({items:t,onChange:e,renderItem:n,createItem:a=()=>"",addLabel:l="Add row",min:i=0,max:u=1/0,...c}){return(0,T.jsxs)("div",{...c,children:[t.map((r,o)=>(0,T.jsxs)("div",{className:"pk-row",children:[n(r,s=>e(t.map((p,f)=>f===o?s:p)),o),(0,T.jsx)(k,{type:"button",disabled:t.length<=i,"aria-label":"Remove row "+(o+1),onClick:()=>e(t.filter((s,p)=>o!==p)),children:"\xD7"})]},r?.id??o)),(0,T.jsx)(k,{type:"button",disabled:t.length>=u,onClick:()=>e([...t,a()]),children:l})]})}function ai({value:t,onChange:e,label:n="Content",name:a,children:l,...i}){let u=(0,rt.useRef)();function c(r){let o=u.current,s=o.selectionStart,p=o.selectionEnd;e(t.slice(0,s)+r+t.slice(s,p)+r+t.slice(p)),requestAnimationFrame(()=>{o.focus(),o.setSelectionRange(s+r.length,p+r.length)})}return(0,T.jsxs)("div",{...i,children:[(0,T.jsx)("div",{role:"toolbar","aria-label":"Formatting",className:"pk-row",children:[["Bold","**"],["Italic","_"],["Code","`"]].map(([r,o])=>(0,T.jsx)(k,{type:"button",onClick:()=>c(o),children:r},r))}),(0,T.jsx)("textarea",{"aria-label":n,name:a,ref:u,value:t,onChange:r=>e(r.target.value)}),(0,T.jsx)("div",{style:{whiteSpace:"pre-wrap"},children:t.split(/(\*\*.+?\*\*|_.+?_|\x60.+?\x60)/g).map((r,o)=>o%2?rt.default.createElement(r[0]==="*"?"strong":r[0]==="_"?"em":"code",{key:o},r.slice(r[0]==="*"?2:1,r[0]==="*"?-2:-1)):r)}),l]})}function Ar(t,e,n,a){let l=t.map((i,u)=>[u*e/Math.max(1,t.length-1),n-i*n/a]);return l.map(([i,u],c)=>{if(!c)return"M0 "+u;let[r,o]=l[c-1],s=(r+i)/2;return"C"+s+" "+o+" "+s+" "+u+" "+i+" "+u}).join(" ")}function Qa({data:t,color:e="var(--accent)"}){let n=(0,rt.useId)().replaceAll(":",""),a=Ar(t,100,38,Math.max(1,...t));return(0,T.jsxs)("svg",{className:"spark",viewBox:"-2 -3 104 46",preserveAspectRatio:"none",children:[(0,T.jsx)("defs",{children:(0,T.jsxs)("linearGradient",{id:"spark"+n,x2:"0",y2:"1",children:[(0,T.jsx)("stop",{stopColor:e,stopOpacity:".21"}),(0,T.jsx)("stop",{offset:"1",stopColor:e,stopOpacity:"0"})]})}),(0,T.jsx)("path",{d:a+"V42H0Z",fill:"url(#spark"+n+")"}),(0,T.jsx)("path",{d:a,fill:"none",stroke:e,strokeWidth:"2.4",strokeLinecap:"round"})]})}function li({data:t,prior:e=[],labels:n=[],type:a="area",title:l="Overview",format:i=String,axis:u=i,compareLabel:c="Compare",currentLabel:r="Current period",previousLabel:o="Previous period",checkIcon:s,className:p="",...f}){let v=t.length,b=a.toLowerCase(),U=(0,rt.useId)().replaceAll(":",""),w=e.length===v&&v>0,g=B=>n[B]??B+1,[m,d]=(0,rt.useState)(null),[y,A]=(0,rt.useState)(!0),E=w&&y,N=Math.max(...t,...E?e:[],1),z=10**Math.floor(Math.log10(N/4)),C=Math.ceil(N/4/z)*z,M=C*4,nt=B=>100*B/Math.max(v-1,1),bt=B=>100-B*100/M,Xt=Ar(t,640,200,M);return(0,T.jsxs)(Le,{...f,className:"revenue "+p,children:[(0,T.jsxs)("div",{className:"boxhead",children:[(0,T.jsx)("h2",{children:l}),w&&(0,T.jsxs)("button",{type:"button","aria-pressed":E,className:"compare "+(E?"on":""),onClick:()=>A(!E),children:[(0,T.jsx)("span",{"aria-hidden":"true",children:E&&(s??"\u2713")}),c]})]}),(0,T.jsxs)("div",{className:"key",children:[(0,T.jsxs)("span",{children:[(0,T.jsx)("i",{}),r]}),E&&(0,T.jsxs)("span",{children:[(0,T.jsx)("i",{}),o]})]}),(0,T.jsxs)("div",{className:"plot",tabIndex:0,onBlur:()=>d(null),onKeyDown:B=>{(B.key==="ArrowRight"||B.key==="ArrowLeft")&&(B.preventDefault(),d(lt=>Math.min(v-1,Math.max(0,(lt??-1)+(B.key==="ArrowRight"?1:-1)))))},onMouseLeave:()=>d(null),onPointerMove:B=>{let lt=B.currentTarget.getBoundingClientRect();d(Math.min(v-1,Math.max(0,Math.round((B.clientX-lt.left)/lt.width*Math.max(v-1,1)))))},children:[[0,1,2,3,4].map(B=>(0,T.jsx)("div",{className:"axis",style:{top:B*25+"%"},children:(0,T.jsx)("span",{children:u(C*(4-B))})},B)),(0,T.jsxs)("svg",{viewBox:"0 0 640 200",preserveAspectRatio:"none",role:"img","aria-label":typeof l=="string"?l:"Chart",children:[(0,T.jsx)("defs",{children:(0,T.jsxs)("linearGradient",{id:U,x2:"0",y2:"1",children:[(0,T.jsx)("stop",{stopColor:"var(--accent)",stopOpacity:".25"}),(0,T.jsx)("stop",{offset:"1",stopColor:"var(--accent)",stopOpacity:".01"})]})}),b==="area"&&v>0&&(0,T.jsx)("path",{d:Xt+"V200H0Z",fill:"url(#"+U+")"}),E&&(0,T.jsx)("path",{d:Ar(e,640,200,M),fill:"none",stroke:"var(--prior,#b9bfd2)",strokeDasharray:"5 5",strokeWidth:"2"}),b==="bar"?t.map((B,lt)=>{let At=420/v;return(0,T.jsx)("rect",{x:640*lt/Math.max(v-1,1)-At/2,y:200*(1-B/M),width:At,height:200*B/M,rx:"3",fill:"var(--accent)"},lt)}):(0,T.jsx)("path",{d:Xt,fill:"none",stroke:"var(--accent)",strokeWidth:"3",strokeLinejoin:"round"})]}),Array.from({length:Math.min(7,v)},(B,lt)=>Math.round(lt*Math.max(v-1,1)/Math.max(1,Math.min(7,v)-1))).map((B,lt)=>(0,T.jsx)("span",{className:"tick t"+lt,style:{left:nt(B)+"%"},children:g(B)},B)),m!==null&&m<v&&(0,T.jsxs)("div",{className:"guide",style:{left:nt(m)+"%"},children:[(0,T.jsx)("i",{style:{top:bt(t[m])+"%"}}),(0,T.jsxs)("div",{className:"tooltip",style:{[m<v/2?"left":"right"]:10},children:[g(m),(0,T.jsx)("b",{children:i(t[m])}),E&&(0,T.jsxs)(T.Fragment,{children:[o," ",i(e[m])]})]})]})]})]})}function ii({name:t="",palette:e,className:n,style:a,...l}){let u=(e?.length?e:["#7250ad","#09796d","#3566b9","#c35629","#bd4877"])[(t.charCodeAt(0)||0)%5];return(0,T.jsx)("span",{...l,className:De("avatar",n),style:{color:u,background:"color-mix(in srgb,"+u+" 10%,transparent)",...a},children:t.split(" ").slice(0,2).map(c=>c[0]).join("").toUpperCase()})}function On({value:t,children:e,className:n,...a}){return(0,T.jsx)("span",{...a,className:De("pill",t&&"p"+t,n),children:e??t})}function ui({data:t,label:e,title:n,action:a,onSelect:l,className:i,...u}){let c=t.reduce((o,s)=>o+s.n,0),r=0;return(0,T.jsxs)(Le,{...u,className:De("breakdown",i),children:[(0,T.jsxs)("div",{className:"boxhead",children:[(0,T.jsx)("h2",{children:n}),a]}),(0,T.jsxs)("div",{className:"ring",children:[(0,T.jsxs)("svg",{viewBox:"0 0 160 160","aria-label":"Distribution",role:"img",children:[(0,T.jsx)("circle",{cx:"80",cy:"80",r:"68",fill:"none",stroke:"var(--line)",strokeWidth:"18"}),t.map(o=>{let s=c?100*o.n/c:0,p=r;return r+=s,s>0&&(0,T.jsx)("circle",{cx:"80",cy:"80",r:"68",pathLength:"100",fill:"none",stroke:o.color,strokeWidth:"18",strokeDasharray:Math.max(.15,s-.65)+" 100",strokeDashoffset:-p,transform:"rotate(-90 80 80)"},o.name)})]}),(0,T.jsxs)("div",{children:[(0,T.jsx)("strong",{children:c}),e]})]}),(0,T.jsx)("div",{className:"legend",children:t.map(o=>(0,T.jsxs)("button",{type:"button",onClick:()=>l?.(o),children:[(0,T.jsx)("i",{style:{background:o.color}}),o.name,(0,T.jsx)("b",{children:o.n})]},o.name))})]})}var bg=t=>t.id;function ci({rows:t,columns:e,rowKey:n=bg,onRowClick:a,onSort:l,sortable:i=!1,searchable:u=!1,filters:c=[],paginated:r=!1,pageSize:o=10,bulkActions:s=[],empty:p="No records found",sortIcon:f,className:v="",...b}){let[U,w]=(0,cn.useState)(""),[g,m]=(0,cn.useState)({}),[d,y]=(0,cn.useState)(null),[A,E]=(0,cn.useState)(0),[N,z]=(0,cn.useState)([]),C=e.map(O=>typeof O=="string"?{key:O,label:O}:O),M=(O,j)=>j.value?j.value(O):O[j.key],nt=u||c.length?t.filter(O=>(!U||C.some(j=>String(M(O,j)??"").toLowerCase().includes(U.toLowerCase())))&&c.every(j=>!g[j.key]||String(O[j.key])===g[j.key])):t;if(d&&!l){let O=C.find(j=>j.key===d.key);O&&(nt=[...nt].sort((j,ca)=>String(M(j,O)??"").localeCompare(String(M(ca,O)??""),void 0,{numeric:!0})*d.d))}let bt=nt.length,Xt=Math.max(1,o),B=Math.min(A,Math.max(0,Math.ceil(bt/Xt)-1));r&&(nt=nt.slice(B*Xt,B*Xt+Xt));let lt=nt.map(n),At=nt.filter(O=>N.includes(n(O)));function gt(){E(0),z([])}return(0,D.jsxs)("div",{...b,className:"scroll "+v,children:[(u||c.length>0||s.length>0&&At.length>0)&&(0,D.jsxs)("div",{className:"pk-row filters",children:[u&&(0,D.jsx)(ie,{type:"search","aria-label":"Search rows",placeholder:"Search\u2026",value:U,onChange:O=>{w(O.target.value),gt()}}),c.map(O=>(0,D.jsx)(wn,{"aria-label":O.label,value:g[O.key]??"",onChange:j=>{m({...g,[O.key]:j.target.value}),gt()},options:[{value:"",label:O.label},...O.options]},O.key)),s.map(O=>(0,D.jsxs)(k,{type:"button",disabled:!At.length,onClick:()=>{O.run(At),z([])},children:[O.label," (",At.length,")"]},O.label))]}),(0,D.jsxs)("table",{children:[(0,D.jsx)("thead",{children:(0,D.jsxs)("tr",{children:[s.length>0&&(0,D.jsx)("th",{children:(0,D.jsx)("input",{"aria-label":"Select page",type:"checkbox",checked:!!lt.length&&At.length===lt.length,onChange:O=>z(O.target.checked?lt:[])})}),C.map(O=>(0,D.jsx)("th",{"aria-sort":d?.key===O.key?d.d===1?"ascending":"descending":void 0,children:(i||l)&&O.sortable!==!1?(0,D.jsxs)("button",{type:"button",onClick:()=>{let j=d?.key===O.key?-d.d:1;y({key:O.key,d:j}),gt(),l?.(O.key,j)},children:[O.label??O.key,f??(0,D.jsx)(Ye,{name:"sort",fallback:"\u2195"})]}):O.label??O.key},O.key))]})}),(0,D.jsx)("tbody",{children:nt.map(O=>(0,D.jsxs)("tr",{tabIndex:a?0:void 0,onClick:j=>{j.target.closest("input,button,a,select,textarea,label")||a?.(O)},onKeyDown:j=>{j.target===j.currentTarget&&j.key==="Enter"&&a?.(O)},children:[s.length>0&&(0,D.jsx)("td",{children:(0,D.jsx)("input",{type:"checkbox","aria-label":"Select "+n(O),checked:N.includes(n(O)),onChange:j=>z(j.target.checked?[...N,n(O)]:N.filter(ca=>ca!==n(O)))})}),C.map(j=>(0,D.jsx)("td",{children:j.render?j.render(O,M(O,j)):M(O,j)},j.key))]},n(O)))})]}),!nt.length&&(0,D.jsx)("p",{className:"empty",children:p}),r&&(0,D.jsx)(Va,{page:B,total:bt,size:Xt,onChange:O=>{E(O),z([])}})]})}function ri({value:t,onChange:e,events:n=[],locale:a,renderDay:l,...i}){let[u,c]=(0,cn.useState)(()=>new Date(t?t+"T12:00:00":Date.now())),r=u.getFullYear(),o=u.getMonth(),s=new Date(r,o,1).getDay(),p=(v,b)=>v.toLocaleDateString(a,b),f=v=>c(new Date(r,o+v,1));return(0,D.jsxs)("div",{...i,children:[(0,D.jsxs)("div",{className:"pk-row",children:[(0,D.jsx)(k,{type:"button","aria-label":"Previous month",onClick:()=>f(-1),children:"\u2039"}),(0,D.jsx)("b",{"aria-live":"polite",children:p(u,{year:"numeric",month:"long"})}),(0,D.jsx)(k,{type:"button","aria-label":"Next month",onClick:()=>f(1),children:"\u203A"})]}),(0,D.jsxs)("div",{className:"pk-month",children:[Array.from({length:7},(v,b)=>(0,D.jsx)("b",{children:p(new Date(2023,0,1+b),{weekday:"short"})},b)),Array.from({length:new Date(r,o+1,0).getDate()},(v,b)=>{let U=[r,String(o+1).padStart(2,"0"),String(b+1).padStart(2,"0")].join("-"),w=n.filter(g=>g.date===U);return(0,D.jsx)("button",{type:"button",style:{gridColumn:b===0?s+1:void 0},"aria-label":U,"aria-pressed":U===t,onClick:()=>e(U),children:l?l(U,w):(0,D.jsxs)(D.Fragment,{children:[b+1,w.map((g,m)=>(0,D.jsx)("small",{children:g.title},m))]})},U)})]})]})}function ud(t,e){t.dataTransfer.setData("application/x-panelkit-index",String(e))}function cd(t,e,n){t.preventDefault();let a=t.dataTransfer.getData("application/x-panelkit-index");/^\d+$/.test(a)&&+a<e.length&&n(+a)}function oi({columns:t,items:e,onChange:n,renderItem:a=i=>i.title,...l}){let i=(u,c)=>n(e.map((r,o)=>o===u?{...r,column:c}:r));return(0,D.jsx)("div",{...l,className:"pk-board "+(l.className||""),children:t.map(u=>(0,D.jsxs)("section",{onDragOver:c=>c.preventDefault(),onDrop:c=>cd(c,e,r=>i(r,u.id)),children:[(0,D.jsx)("h3",{children:u.label}),e.map((c,r)=>c.column===u.id&&(0,D.jsxs)("article",{draggable:!0,onDragStart:o=>ud(o,r),children:[a(c),(0,D.jsx)(wn,{"aria-label":"Move "+c.title,value:u.id,onChange:o=>i(r,o.target.value),options:t.map(o=>({value:o.id,label:o.label}))})]},c.id))]},u.id))})}function si({items:t,onUpload:e,onRemove:n,onSelect:a,renderItem:l,...i}){return(0,D.jsxs)("div",{...i,children:[e&&(0,D.jsx)(Xa,{multiple:!0,accept:"image/*",label:"Upload media",onFiles:e}),(0,D.jsx)("div",{className:"pk-gallery",children:t.map(u=>(0,D.jsxs)("article",{children:[(0,D.jsx)("button",{type:"button",onClick:()=>a?.(u),children:l?l(u):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("img",{loading:"lazy",src:u.src,alt:u.name}),u.name]})}),n&&(0,D.jsx)(k,{type:"button","aria-label":"Remove "+u.name,onClick:()=>n(u),children:"Remove"})]},u.id))})]})}function fi({fields:t,onChange:e,types:n=["text","number","date","email","textarea","select"],...a}){function l(u,c){e(t.map((r,o)=>u===o?{...r,...c}:r))}function i(u,c){let r=t.slice();r.splice(c,0,...r.splice(u,1)),e(r)}return(0,D.jsxs)("div",{...a,children:[t.map((u,c)=>(0,D.jsxs)("div",{className:"pk-row",draggable:!0,onDragStart:r=>ud(r,c),onDragOver:r=>r.preventDefault(),onDrop:r=>cd(r,t,o=>i(o,c)),children:[(0,D.jsx)(ie,{"aria-label":"Field label",value:u.label,onChange:r=>l(c,{label:r.target.value})}),(0,D.jsx)(wn,{"aria-label":"Field type",options:n,value:u.type,onChange:r=>l(c,{type:r.target.value})}),u.type==="select"&&(0,D.jsx)(ie,{"aria-label":"Comma separated options",value:u.options?.join(",")??"",onChange:r=>l(c,{options:r.target.value.split(",")})}),(0,D.jsxs)("label",{children:[(0,D.jsx)("input",{type:"checkbox",checked:!!u.required,onChange:r=>l(c,{required:r.target.checked})}),"Required"]}),(0,D.jsx)(k,{type:"button",disabled:!c,"aria-label":"Move up",onClick:()=>i(c,c-1),children:"\u2191"}),(0,D.jsx)(k,{type:"button",disabled:c===t.length-1,"aria-label":"Move down",onClick:()=>i(c,c+1),children:"\u2193"}),(0,D.jsx)(k,{type:"button",onClick:()=>e(t.filter(r=>r!==u)),children:"Remove"})]},u.id)),(0,D.jsx)(k,{type:"button",className:"primary",onClick:()=>e([...t,{type:n[0],id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-"),label:"New field"}]),children:"Add field"})]})}function da({fields:t,renderField:e,...n}){return(0,D.jsx)("div",{...n,className:"fields "+(n.className||""),children:t.map(a=>{let l=a.type==="select"?wn:a.type==="textarea"?"textarea":ie;return(0,D.jsx)(cn.default.Fragment,{children:e?.(a)??(0,D.jsxs)("label",{children:[a.label,(0,D.jsx)(l,{"aria-label":a.label,name:a.id,required:a.required,...l===wn?{options:a.options??[]}:l===ie?{type:a.type}:{}})]})},a.id)})})}var Hv=Se(hv());var ln=Se(Nn(),1);var x=Se(ra(),1);function Nf(t){return typeof t=="string"&&t.startsWith("/")&&!t.startsWith("//")&&new URL(t,location.origin).origin===location.origin}function w2({p:t}){let[e,n]=(0,ln.useState)(!1),a=Nf(t.url)?t.url:"data:application/json,"+encodeURIComponent(t.simulateError?"invalid":JSON.stringify(t.data??[])),{loading:l,error:i,data:u,refresh:c}=Ql(e?null:a,{delay:t.delay});return(0,x.jsxs)(P,{children:[(0,x.jsx)("output",{children:e?"Paused":l?"Loading\u2026":i?"Could not load resource":JSON.stringify(u)}),(0,x.jsxs)("div",{className:"pk-row",children:[(0,x.jsx)(k,{onClick:c,children:"Refresh"}),(0,x.jsx)(k,{onClick:()=>n(!e),children:e?"Resume":"Pause"})]})]})}function E2({kind:t,p:e}){let n=Za[t],[a,l]=(0,ln.useState)(e.initial??e.value??"");return(0,x.jsx)(n,{label:e.label,name:e.name,value:a,onChange:i=>l(i.target.value),type:t==="TextInput"?e.type:void 0,options:t==="Select"?e.options:void 0,rows:t==="TextArea"?e.rows:void 0,placeholder:e.placeholder,disabled:e.disabled,maxLength:e.maxLength,required:e.required})}function O2({p:t}){let[e,n]=(0,ln.useState)(t.items??[]),[a,l]=(0,ln.useState)("");function i(u){for(let c of u){if(!/^image\/(png|jpeg|webp)$/.test(c.type)||c.size>5e6){l("Choose a PNG, JPEG or WebP up to 5 MB");continue}let r=new FileReader;r.onload=()=>n(o=>[...o,{id:crypto.randomUUID(),name:c.name,src:r.result}]),r.readAsDataURL(c)}}return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(si,{items:e,onSelect:u=>l(u.name),onRemove:t.allowRemove===!1?void 0:u=>{n(e.filter(c=>c.id!==u.id)),l("")},onUpload:t.allowUpload===!1?void 0:i}),(0,x.jsx)("output",{children:a})]})}function pv({node:t}){let{kind:e,props:n,children:a=[]}=t,l=a.map((d,y)=>(0,x.jsx)(pv,{node:d},y)),[i,u]=(0,ln.useState)(n.initial??null),[c,r]=(0,ln.useState)(""),o=En(),s=()=>u(!1),p=a.length?l:n.text,f=n.title??n.heading,v=n.symbol==="Star"?"\u2605":n.symbol==="Diamond"?"\u25C6":n.symbol==="Heart"?"\u2665":n.symbol,b={...n.style},U=(0,ln.useId)();function w(d,y){document.dispatchEvent(new CustomEvent("panelkit:action",{detail:{action:d,value:y,id:n.id??U}}))}let g=d=>{let y=Object.fromEntries(d);w(n.event??"submit",y),r("Submitted")};function m(){if(Nf(n.href)){location.assign(n.href);return}w(n.event??"click",n.value),u(Number(i??0)+1)}switch(e){case"AdminPanel":return(0,x.jsx)(x.Fragment,{children:p});case"usePanel":return(0,x.jsxs)(P,{children:[(0,x.jsx)("h2",{children:o.brand}),n.showTheme&&(0,x.jsxs)("p",{children:["Theme: ",o.theme]})]});case"useResource":return(0,x.jsx)(w2,{p:n});case"Table":return(0,x.jsxs)(Le,{children:[(0,x.jsx)(ci,{rows:n.rows??[],rowKey:d=>d[n.rowKey??"id"],columns:n.columns??Object.keys(n.rows?.[0]??{}),searchable:n.searchable,sortable:n.sortable,paginated:n.paginated??!!n.pageSize,pageSize:n.pageSize,filters:n.filters??[],bulkActions:(n.bulkActions??[]).map(d=>({label:d,run:y=>{w(d,y),r(y.length+" selected")}})),onRowClick:n.rowAction?d=>w(n.rowAction,d):void 0}),c&&(0,x.jsx)("output",{children:c})]});case"Pagination":{let d=i??0,y=n.pageSize??10,A=n.items??[];return(0,x.jsxs)(P,{children:[A.slice(d*y,(d+1)*y).map((E,N)=>(0,x.jsx)("p",{children:E},N)),(0,x.jsx)(Va,{page:d,size:y,total:n.total??A.length,compact:n.compact,onChange:E=>{u(E),w("page",E)}})]})}case"VirtualList":return(0,x.jsx)(Zl,{items:n.items??Array.from({length:n.count??0},(d,y)=>(n.prefix??"")+(y+1)),height:n.height??240,rowHeight:n.rowHeight??44,overscan:n.overscan,renderRow:d=>(0,x.jsx)("div",{style:{padding:10,borderBottom:"1px solid var(--line)"},children:d})});case"Avatar":return(0,x.jsxs)("div",{className:"pk-row",children:[(0,x.jsx)(ii,{name:n.name,palette:n.palette,style:{width:n.size,height:n.size,...b}}),n.name]});case"Badge":return(0,x.jsx)(On,{value:n.value,style:{textTransform:n.uppercase?"uppercase":"none",...b},children:p});case"Dashboard":return(0,x.jsx)(Kl,{style:{gridTemplateColumns:n.columns?"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+n.columns+" - 18px))),1fr))":void 0,...b},children:l});case"Card":case"Widget":{let d=Za[e];return(0,x.jsxs)(d,{style:{padding:n.padding??20,...b},children:[f&&(0,x.jsx)("h2",{children:f}),p,n.progress!=null&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("progress",{style:{width:"100%",accentColor:"var(--accent)"},max:"100",value:n.progress}),n.progress,"%"]})]})}case"StatCard":return(0,x.jsx)(fa,{title:f,value:n.value,data:n.data,color:n.color,icon:n.icon,trend:n.trend&&(0,x.jsx)("b",{children:n.trend}),style:b,children:p});case"Chart":return(0,x.jsx)(li,{data:n.data??[],type:n.type,title:f,labels:n.labels,prior:n.prior,format:d=>(n.currency??"")+d,style:b});case"DonutChart":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(ui,{data:n.data??[],title:f,label:n.label,onSelect:d=>{r(d.name+" \xB7 "+d.n),w("select",d)}}),(0,x.jsx)("output",{children:c})]});case"Spark":return(0,x.jsx)("div",{style:{position:"relative",isolation:"isolate",width:"100%",height:100,maxWidth:n.width,...b},children:(0,x.jsx)(Qa,{data:n.data??[],color:n.color})});case"Form":return(0,x.jsxs)(ue,{...Nf(n.action)?{action:n.action,method:"post",onSubmit:()=>{}}:{onValues:g},style:b,children:[f&&(0,x.jsx)("h2",{children:f}),l,n.submitLabel&&(0,x.jsx)(k,{className:"primary",children:n.submitLabel}),(0,x.jsx)("output",{children:c})]});case"TextInput":case"TextArea":case"Select":return(0,x.jsx)(E2,{kind:e,p:n});case"FileUpload":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Xa,{name:n.name,label:n.label,multiple:n.multiple,accept:n.accept,maxBytes:(n.maxMB??5)*1048576,onFiles:d=>{r(d.map(y=>y.name).join(", ")),w("files",d)},onError:r}),(0,x.jsx)("output",{children:c})]});case"Repeater":return(0,x.jsx)(ni,{items:i??n.items??[],onChange:d=>{u(d),w("change",d)},min:n.min,max:n.max,addLabel:n.addLabel,renderItem:(d,y,A)=>(0,x.jsx)(ie,{name:n.name,"aria-label":"Row "+(A+1),value:d,onChange:E=>y(E.target.value)})});case"RichTextEditor":return(0,x.jsx)(ai,{label:n.label,name:n.name,value:i??"",onChange:u});case"FormBuilder":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(fi,{fields:i??n.fields??[],types:n.types,onChange:d=>{u(d),w("schema",d)}}),n.preview&&(0,x.jsx)(ue,{children:(0,x.jsx)(da,{fields:i??n.fields??[]})})]});case"SchemaFields":return(0,x.jsx)(da,{fields:n.fields??[]});case"Sidebar":return(0,x.jsx)(sa,{items:n.items,style:{position:"static",display:"flex",width:"100%",...b},active:i??n.items?.[0]?.id,onSelect:d=>{u(d),w("navigate",d)},children:p});case"Navbar":return(0,x.jsxs)(oa,{style:b,children:[f&&(0,x.jsx)("b",{children:f}),p]});case"Breadcrumbs":return(0,x.jsx)(Jl,{items:n.items,separator:n.separator});case"Tabs":return(0,x.jsx)(Fl,{items:(n.items??[]).map((d,y)=>({...d,content:l[y]??d.content})),value:i??void 0,onChange:u});case"Button":return(0,x.jsxs)(k,{type:n.type??"button",className:n.primary?"primary":"",disabled:n.disabled,style:b,onClick:m,children:[n.label??p,n.counter?" \xB7 "+(i??0):""]});case"Icon":return(0,x.jsx)(Ye,{name:n.name??"symbol",fallback:(0,x.jsx)("span",{style:{fontSize:n.size,color:"var(--accent)",...b},children:v})});case"Alert":return i?(0,x.jsx)(k,{onClick:s,children:"Show alert"}):(0,x.jsxs)($l,{children:[n.message??p,n.dismissible&&(0,x.jsx)(k,{onClick:()=>u(!0),children:"Dismiss"})]});case"Notification":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(k,{onClick:()=>u(!0),children:n.label??"Show notification"}),i&&(0,x.jsx)(ti,{duration:n.duration,onClose:s,children:n.message??p})]});case"Drawer":case"Modal":case"Confirmation":{let d=Za[e];return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(k,{className:"primary",onClick:()=>u(!0),children:n.trigger??"Open "+e.toLowerCase()}),e==="Confirmation"?(0,x.jsx)(ei,{title:f,open:!!i,onClose:s,confirmLabel:n.confirmLabel,cancelLabel:n.cancelLabel,onConfirm:()=>{s(),w(n.event??"confirm",!0),r("Confirmed")},children:p}):(0,x.jsx)(d,{open:!!i,"aria-label":f,onClose:s,children:(0,x.jsxs)("div",{style:{padding:24},children:[(0,x.jsx)("h2",{children:f}),p,(0,x.jsx)(k,{onClick:s,children:n.action??"Close"})]})}),(0,x.jsx)("output",{children:c})]})}case"Calendar":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(ri,{value:i??void 0,onChange:d=>{u(d),w("date",d)},locale:n.locale,events:n.events}),(0,x.jsx)("output",{children:i})]});case"Kanban":return(0,x.jsx)(oi,{columns:n.columns,items:i??n.items??[],onChange:d=>{u(d),w("move",d)}});case"MediaManager":return(0,x.jsx)(O2,{p:n});default:throw Error("Unknown component "+e)}}function vv({nodes:t}){let[e,n]=(0,ln.useState)(null),a=t[0],l=a.props,i=a.kind==="AdminPanel",u=i?l.navigation:null,c=i?a.children:t,r=e??u?.[0]?.id,o=Object.fromEntries(Object.entries(l.icons??{}).map(([s,p])=>[s,()=>(0,x.jsx)("span",{children:p})]));return(0,x.jsxs)(H,{className:"native",theme:l.theme,brand:l.brand,density:l.density,icons:o,tokens:{accent:l.accent??"#635bff",link:l.accent??"#635bff",radius:(l.radius??15)+"px",...l.tokens},sidebar:u?.length?(0,x.jsx)(sa,{items:u,active:r,onSelect:n}):null,navbar:i?(0,x.jsxs)(oa,{children:[(0,x.jsx)("b",{children:l.brand}),r]}):null,children:[(0,x.jsx)("style",{children:".native .wrap{padding:clamp(12px,4vw,32px);display:grid;gap:16px;min-width:0;align-content:center;min-height:100vh}.native .wrap>*{min-width:0;overflow-wrap:anywhere}.native form>*{margin-block:10px}.native input[type=file]{display:block;width:100%;max-width:100%}.native .pk-gallery article{grid-template-columns:minmax(0,1fr)}.native .spark:only-child{display:block;width:100%;height:100%;inset:0}.native .kpi .spark{display:block}@media(max-width:450px){.native table :is(td,th){padding:10px 4px;font-size:12px}.native .filters input{width:100%}}"}),(0,x.jsx)("div",{className:i?void 0:"wrap",style:i?{display:"grid",gap:16}:void 0,children:c.map((s,p)=>!u||!s.props.section||s.props.section===r?(0,x.jsx)("div",{style:{minWidth:0},"data-component":s.kind,children:(0,x.jsx)(pv,{node:s})},p):null)})]})}var X=(t,e={},...n)=>({kind:t,props:e,children:n});function gv(t,e){let{theme:n,accent:a,radius:l,...i}=e,u=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],c=[{id:"name",label:"Product",type:"text",required:!0},{id:"size",label:"Size",type:"select",options:["S","M","L"]}],r=[{id:"Overview",label:"Overview"},{id:"Orders",label:"Orders"}],o=v=>X("Form",{},v),s=(v,b,U)=>X("StatCard",{title:v,value:b,...U?{section:U}:{},...e.showTrend?{trend:"+12%"}:{}});function p(){switch(t){case"Table":return X(t,{rows:u,columns:["name","status","price"],pageSize:e.pageSize,searchable:e.searchable,sortable:e.sortable,...e.filters?{filters:[{key:"status",label:"All statuses",options:["Active","Draft"]}]}:{},...e.bulkActions?{bulkActions:["Select"]}:{}});case"Pagination":return X(t,{...i,items:u.map(v=>v.name)});case"VirtualList":return X(t,{...i,count:1e4,prefix:"Shipment #"});case"Avatar":return X(t,{...i,palette:[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[e.palette]]});case"Dashboard":return X(t,{columns:e.columns},s("Revenue","$8,420"),s("Orders","240"),s("Customers","112"));case"Card":return X(t,{heading:e.heading,padding:e.padding},X("Badge",{value:"Active"}),...e.showAction?[X("Button",{label:"Save collection",primary:!0,counter:!0})]:[]);case"StatCard":return X(t,{title:e.title,value:e.value,...e.sparkline?{data:[5,7,6,10,8,11,9,15]}:{},...e.trend?{trend:"+18%"}:{}});case"Chart":return X(t,{title:e.title,type:e.type,currency:e.currency,data:[180,320,260,390,360,540,625],labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],...e.compare?{prior:[120,190,255,211,180,305,412]}:{}});case"DonutChart":return X(t,{label:e.label,title:e.title,data:[{name:"Delivered",n:84,color:a},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}].slice(0,e.includePending?3:2)});case"Spark":return X(t,{width:e.width,data:{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[e.pattern]});case"Form":return X(t,{heading:e.heading,submitLabel:e.submitLabel},X("TextInput",{label:"Product",name:"product",required:e.required,initial:"Trail mug"}));case"TextInput":case"TextArea":case"RichTextEditor":case"FileUpload":return o(X(t,{...i,name:"entry"}));case"Select":return o(X(t,{...i,name:"visibility",options:["Active","Draft","Archived"]}));case"Repeater":return X(t,{...i,items:["Small","Medium"],min:1});case"FormBuilder":return X(t,{preview:e.preview,fields:c,types:["text","number","select",...e.includeDate?["date"]:[]]});case"SchemaFields":return X("Form",{submitLabel:e.button},X(t,{fields:c.slice(0,e.includeSize?2:1)}));case"AdminPanel":return X(t,{brand:e.brand,density:e.compact?"Compact":"Comfortable",...e.navigation?{navigation:r}:{}},s("Revenue","$8,420","Overview"),s("Orders","240","Orders"));case"Sidebar":return X(t,{brand:e.brand,items:[r[0],{id:"Products",label:"Products",...e.showBadge?{badge:12}:{}},r[1]]});case"Navbar":return X(t,{title:e.title},X("Button",{label:e.action,counter:!0}));case"Breadcrumbs":return X(t,{items:[e.parent,e.current],separator:e.separator});case"Tabs":return X(t,{items:[{id:"details",label:e.firstTab,content:"Glazed stoneware mug"},{id:"stock",label:e.secondTab,content:"42 units available"},{id:"shipping",label:"Shipping",content:"Dispatch in 2 days"}].slice(0,e.thirdTab?3:2)});case"Button":return X(t,{...i,counter:!0});case"Modal":case"Drawer":return X(t,{...i,text:"2 items \xB7 $48.00"});case"Confirmation":return X(t,{...i,trigger:"Archive product",text:"Archive the sample record?"});case"Calendar":return X(t,{locale:e.locale,initial:"2028-02-18",events:e.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]});case"Kanban":return X(t,{columns:[{id:"a",label:e.firstColumn},...e.inProgress?[{id:"b",label:"In progress"}]:[],{id:"c",label:e.lastColumn}],items:[{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}]});case"MediaManager":return X(t,{...i,items:[{id:"first",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}]});case"useResource":return X(t,{...i,data:{name:"Trail mug",price:24}});default:return X(t,i)}}let f=p();return f.props={theme:n,accent:a,radius:l,...f.props},[f]}var wf=`<dependency>
  <groupId>io.github.roshansu</groupId>
  <artifactId>panelkit-spring</artifactId>
  <version>1.9.0</version>
</dependency>`,yv=`<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>3.5.16</version><relativePath/></parent>
  <groupId>demo</groupId><artifactId>playground</artifactId><version>1.0</version>
  <properties><java.version>17</java.version></properties>
  <dependencies>${wf}</dependencies>
  <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>`,bv=`<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup><TargetFramework>net8.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings></PropertyGroup>
  <ItemGroup><PackageReference Include="PanelKit" Version="1.9.0" /></ItemGroup>
</Project>`,Sv="src/main/java/demo/Demo.java";function Uv(t,e){let n=t==="java",a=(u,c)=>{if(Array.isArray(u))return(n?"List.of(":"new object[] {")+u.map(r=>a(r,c+"  ")).join(`,
`+c+"  ")+(n?")":"}");if(u&&typeof u=="object"){let r=Object.entries(u).map(([o,s])=>(n?JSON.stringify(o)+", ":o+" = ")+a(s,c+"  "));return(n?"Map.of(":"new { ")+r.join(", ")+(n?")":" }")}return JSON.stringify(u)};function l({kind:u,props:c,children:r},o){return"Ui."+((n?u[0].toLowerCase():u[0].toUpperCase())+u.slice(1))+"()"+Object.entries(c).map(([p,f])=>`
`+o+"  ."+(n?"set":"Set")+"("+JSON.stringify(p)+", "+a(f,o+"  ")+")").join("")+(r.length?`
`+o+"  ."+(n?"add":"Add")+`(
`+r.map(p=>o+"    "+l(p,o+"    ")).join(`,
`)+")":"")}let i=l(e[0],"        ");return n?`package demo;

import dev.panelkit.Ui;
import java.util.List;
import java.util.Map;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)
@RestController
public class Demo {
  public static void main(String[] args) {
    SpringApplication.run(Demo.class, args);
  }

  @GetMapping("/")
  public ResponseEntity<String> index() {
    return Ui.page(
        ${i});
  }
}
`:`using PanelKit;

var app = WebApplication.CreateBuilder(args).Build();

app.MapGet("/", () =>
    Ui.Page(
        ${i}));

app.Run();
`}var jt=Uint8Array,ye=Uint16Array,Mf=Int32Array,If=new jt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Rf=new jt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Tv=new jt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ev=function(t,e){for(var n=new ye(31),a=0;a<31;++a)n[a]=e+=1<<t[a-1];for(var l=new Mf(n[30]),a=1;a<30;++a)for(var i=n[a];i<n[a+1];++i)l[i]=i-n[a]<<5|a;return{b:n,r:l}},Ov=Ev(If,2),C2=Ov.b,Of=Ov.r;C2[28]=258,Of[258]=28;var Cv=Ev(Rf,0),Wb=Cv.b,xv=Cv.r,Cf=new ye(32768);for(K=0;K<32768;++K)An=(K&43690)>>1|(K&21845)<<1,An=(An&52428)>>2|(An&13107)<<2,An=(An&61680)>>4|(An&3855)<<4,Cf[K]=((An&65280)>>8|(An&255)<<8)>>1;var An,K,vu=(function(t,e,n){for(var a=t.length,l=0,i=new ye(e);l<a;++l)t[l]&&++i[t[l]-1];var u=new ye(e);for(l=1;l<e;++l)u[l]=u[l-1]+i[l-1]<<1;var c;if(n){c=new ye(1<<e);var r=15-e;for(l=0;l<a;++l)if(t[l])for(var o=l<<4|t[l],s=e-t[l],p=u[t[l]-1]++<<s,f=p|(1<<s)-1;p<=f;++p)c[Cf[p]>>r]=o}else for(c=new ye(a),l=0;l<a;++l)t[l]&&(c[l]=Cf[u[t[l]-1]++]>>15-t[l]);return c}),Ha=new jt(288);for(K=0;K<144;++K)Ha[K]=8;var K;for(K=144;K<256;++K)Ha[K]=9;var K;for(K=256;K<280;++K)Ha[K]=7;var K;for(K=280;K<288;++K)Ha[K]=8;var K,ur=new jt(32);for(K=0;K<32;++K)ur[K]=5;var K,D2=vu(Ha,9,0);var _2=vu(ur,5,0);var Dv=function(t){return(t+7)/8|0},_v=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new jt(t.subarray(e,n))};var M2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],rr=function(t,e,n){var a=new Error(e||M2[t]);if(a.code=t,Error.captureStackTrace&&Error.captureStackTrace(a,rr),!n)throw a;return a};var zn=function(t,e,n){n<<=e&7;var a=e/8|0;t[a]|=n,t[a+1]|=n>>8},hu=function(t,e,n){n<<=e&7;var a=e/8|0;t[a]|=n,t[a+1]|=n>>8,t[a+2]|=n>>16},Ef=function(t,e){for(var n=[],a=0;a<t.length;++a)t[a]&&n.push({s:a,f:t[a]});var l=n.length,i=n.slice();if(!l)return{t:Iv,l:0};if(l==1){var u=new jt(n[0].s+1);return u[n[0].s]=1,{t:u,l:1}}n.sort(function(A,E){return A.f-E.f}),n.push({s:-1,f:25001});var c=n[0],r=n[1],o=0,s=1,p=2;for(n[0]={s:-1,f:c.f+r.f,l:c,r};s!=l-1;)c=n[n[o].f<n[p].f?o++:p++],r=n[o!=s&&n[o].f<n[p].f?o++:p++],n[s++]={s:-1,f:c.f+r.f,l:c,r};for(var f=i[0].s,a=1;a<l;++a)i[a].s>f&&(f=i[a].s);var v=new ye(f+1),b=Df(n[s-1],v,0);if(b>e){var a=0,U=0,w=b-e,g=1<<w;for(i.sort(function(E,N){return v[N.s]-v[E.s]||E.f-N.f});a<l;++a){var m=i[a].s;if(v[m]>e)U+=g-(1<<b-v[m]),v[m]=e;else break}for(U>>=w;U>0;){var d=i[a].s;v[d]<e?U-=1<<e-v[d]++-1:++a}for(;a>=0&&U;--a){var y=i[a].s;v[y]==e&&(--v[y],++U)}b=e}return{t:new jt(v),l:b}},Df=function(t,e,n){return t.s==-1?Math.max(Df(t.l,e,n+1),Df(t.r,e,n+1)):e[t.s]=n},Av=function(t){for(var e=t.length;e&&!t[--e];);for(var n=new ye(++e),a=0,l=t[0],i=1,u=function(r){n[a++]=r},c=1;c<=e;++c)if(t[c]==l&&c!=e)++i;else{if(!l&&i>2){for(;i>138;i-=138)u(32754);i>2&&(u(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(u(l),--i;i>6;i-=6)u(8304);i>2&&(u(i-3<<5|8208),i=0)}for(;i--;)u(l);i=1,l=t[c]}return{c:n.subarray(0,a),n:e}},pu=function(t,e){for(var n=0,a=0;a<e.length;++a)n+=t[a]*e[a];return n},Mv=function(t,e,n){var a=n.length,l=Dv(e+2);t[l]=a&255,t[l+1]=a>>8,t[l+2]=t[l]^255,t[l+3]=t[l+1]^255;for(var i=0;i<a;++i)t[l+i+4]=n[i];return(l+4+a)*8},zv=function(t,e,n,a,l,i,u,c,r,o,s){zn(e,s++,n),++l[256];for(var p=Ef(l,15),f=p.t,v=p.l,b=Ef(i,15),U=b.t,w=b.l,g=Av(f),m=g.c,d=g.n,y=Av(U),A=y.c,E=y.n,N=new ye(19),z=0;z<m.length;++z)++N[m[z]&31];for(var z=0;z<A.length;++z)++N[A[z]&31];for(var C=Ef(N,7),M=C.t,nt=C.l,bt=19;bt>4&&!M[Tv[bt-1]];--bt);var Xt=o+5<<3,B=pu(l,Ha)+pu(i,ur)+u,lt=pu(l,f)+pu(i,U)+u+14+3*bt+pu(N,M)+2*N[16]+3*N[17]+7*N[18];if(r>=0&&Xt<=B&&Xt<=lt)return Mv(e,s,t.subarray(r,r+o));var At,gt,O,j;if(zn(e,s,1+(lt<B)),s+=2,lt<B){At=vu(f,v,0),gt=f,O=vu(U,w,0),j=U;var ca=vu(M,nt,0);zn(e,s,d-257),zn(e,s+5,E-1),zn(e,s+10,bt-4),s+=14;for(var z=0;z<bt;++z)zn(e,s+3*z,M[Tv[z]]);s+=3*bt;for(var He=[m,A],Xl=0;Xl<2;++Xl)for(var ja=He[Xl],z=0;z<ja.length;++z){var qe=ja[z]&31;zn(e,s,ca[qe]),s+=M[qe],qe>15&&(zn(e,s,ja[z]>>5&127),s+=ja[z]>>12)}}else At=D2,gt=Ha,O=_2,j=ur;for(var z=0;z<c;++z){var Yt=a[z];if(Yt>255){var qe=Yt>>18&31;hu(e,s,At[qe+257]),s+=gt[qe+257],qe>7&&(zn(e,s,Yt>>23&31),s+=If[qe]);var Ya=Yt&31;hu(e,s,O[Ya]),s+=j[Ya],Ya>3&&(hu(e,s,Yt>>5&8191),s+=Rf[Ya])}else hu(e,s,At[Yt]),s+=gt[Yt]}return hu(e,s,At[256]),s+gt[256]},I2=new Mf([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Iv=new jt(0),R2=function(t,e,n,a,l,i){var u=i.z||t.length,c=new jt(a+u+5*(1+Math.ceil(u/7e3))+l),r=c.subarray(a,c.length-l),o=i.l,s=(i.r||0)&7;if(e){s&&(r[0]=i.r>>3);for(var p=I2[e-1],f=p>>13,v=p&8191,b=(1<<n)-1,U=i.p||new ye(32768),w=i.h||new ye(b+1),g=Math.ceil(n/3),m=2*g,d=function(pr){return(t[pr]^t[pr+1]<<g^t[pr+2]<<m)&b},y=new Mf(25e3),A=new ye(288),E=new ye(32),N=0,z=0,C=i.i||0,M=0,nt=i.w||0,bt=0;C+2<u;++C){var Xt=d(C),B=C&32767,lt=w[Xt];if(U[B]=lt,w[Xt]=B,nt<=C){var At=u-C;if((N>7e3||M>24576)&&(At>423||!o)){s=zv(t,r,0,y,A,E,z,M,bt,C-bt,s),M=N=z=0,bt=C;for(var gt=0;gt<286;++gt)A[gt]=0;for(var gt=0;gt<30;++gt)E[gt]=0}var O=2,j=0,ca=v,He=B-lt&32767;if(At>2&&Xt==d(C-He))for(var Xl=Math.min(f,At)-1,ja=Math.min(32767,C),qe=Math.min(258,At);He<=ja&&--ca&&B!=lt;){if(t[C+O]==t[C+O-He]){for(var Yt=0;Yt<qe&&t[C+Yt]==t[C+Yt-He];++Yt);if(Yt>O){if(O=Yt,j=He,Yt>Xl)break;for(var Ya=Math.min(He,Yt-2),Hf=0,gt=0;gt<Ya;++gt){var mr=C-He+gt&32767,Qv=U[mr],qf=mr-Qv&32767;qf>Hf&&(Hf=qf,lt=mr)}}}B=lt,lt=U[B],He+=B-lt&32767}if(j){y[M++]=268435456|Of[O]<<18|xv[j];var jf=Of[O]&31,Yf=xv[j]&31;z+=If[jf]+Rf[Yf],++A[257+jf],++E[Yf],nt=C+O,++N}else y[M++]=t[C],++A[t[C]]}}for(C=Math.max(C,nt);C<u;++C)y[M++]=t[C],++A[t[C]];s=zv(t,r,o,y,A,E,z,M,bt,C-bt,s),o||(i.r=s&7|r[s/8|0]<<3,s-=7,i.h=w,i.p=U,i.i=C,i.w=nt)}else{for(var C=i.w||0;C<u+o;C+=65535){var hr=C+65535;hr>=u&&(r[s/8|0]=o,hr=u),s=Mv(r,s+1,t.subarray(C,hr))}i.i=u}return _v(c,0,a+Dv(s)+l)},B2=(function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var n=e,a=9;--a;)n=(n&1&&-306674912)^n>>>1;t[e]=n}return t})(),k2=function(){var t=-1;return{p:function(e){for(var n=t,a=0;a<e.length;++a)n=B2[n&255^e[a]]^n>>>8;t=n},d:function(){return~t}}};var H2=function(t,e,n,a,l){if(!l&&(l={l:1},e.dictionary)){var i=e.dictionary.subarray(-32768),u=new jt(i.length+t.length);u.set(i),u.set(t,i.length),t=u,l.w=i.length}return R2(t,e.level==null?6:e.level,e.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,n,a,l)},Rv=function(t,e){var n={};for(var a in t)n[a]=t[a];for(var a in e)n[a]=e[a];return n};var qt=function(t,e,n){for(;n;++e)t[e]=n,n>>>=8};function q2(t,e){return H2(t,e||{},0,0)}var Bv=function(t,e,n,a){for(var l in t){var i=t[l],u=e+l,c=a;Array.isArray(i)&&(c=Rv(a,i[1]),i=i[0]),i instanceof jt?n[u]=[i,c]:(n[u+="/"]=[new jt(0),c],Bv(i,u,n,a))}},Nv=typeof TextEncoder<"u"&&new TextEncoder,j2=typeof TextDecoder<"u"&&new TextDecoder,Y2=0;try{j2.decode(Iv,{stream:!0}),Y2=1}catch{}function cr(t,e){if(e){for(var n=new jt(t.length),a=0;a<t.length;++a)n[a]=t.charCodeAt(a);return n}if(Nv)return Nv.encode(t);for(var l=t.length,i=new jt(t.length+(t.length>>1)),u=0,c=function(s){i[u++]=s},a=0;a<l;++a){if(u+5>i.length){var r=new jt(u+8+(l-a<<1));r.set(i),i=r}var o=t.charCodeAt(a);o<128||e?c(o):o<2048?(c(192|o>>6),c(128|o&63)):o>55295&&o<57344?(o=65536+(o&1047552)|t.charCodeAt(++a)&1023,c(240|o>>18),c(128|o>>12&63),c(128|o>>6&63),c(128|o&63)):(c(224|o>>12),c(128|o>>6&63),c(128|o&63))}return _v(i,0,u)}var _f=function(t){var e=0;if(t)for(var n in t){var a=t[n].length;a>65535&&rr(9),e+=a+4}return e},wv=function(t,e,n,a,l,i,u,c){var r=a.length,o=n.extra,s=c&&c.length,p=_f(o);qt(t,e,u!=null?33639248:67324752),e+=4,u!=null&&(t[e++]=20,t[e++]=n.os),t[e]=20,e+=2,t[e++]=n.flag<<1|(i<0&&8),t[e++]=l&&8,t[e++]=n.compression&255,t[e++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),v=f.getFullYear()-1980;if((v<0||v>119)&&rr(10),qt(t,e,v<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,i!=-1&&(qt(t,e,n.crc),qt(t,e+4,i<0?-i-2:i),qt(t,e+8,n.size)),qt(t,e+12,r),qt(t,e+14,p),e+=16,u!=null&&(qt(t,e,s),qt(t,e+6,n.attrs),qt(t,e+10,u),e+=14),t.set(a,e),e+=r,p)for(var b in o){var U=o[b],w=U.length;qt(t,e,+b),qt(t,e+2,w),t.set(U,e+4),e+=4+w}return s&&(t.set(c,e),e+=s),e},L2=function(t,e,n,a,l){qt(t,e,101010256),qt(t,e+8,n),qt(t,e+10,n),qt(t,e+12,a),qt(t,e+16,l)};function kv(t,e){e||(e={});var n={},a=[];Bv(t,"",n,e);var l=0,i=0;for(var u in n){var c=n[u],r=c[0],o=c[1],s=o.level==0?0:8,p=cr(u),f=p.length,v=o.comment,b=v&&cr(v),U=b&&b.length,w=_f(o.extra);f>65535&&rr(11);var g=s?q2(r,o):r,m=g.length,d=k2();d.p(r),a.push(Rv(o,{size:r.length,crc:d.d(),c:g,f:p,m:b,u:f!=u.length||b&&v.length!=U,o:l,compression:s})),l+=30+f+w+m,i+=76+2*(f+w)+(U||0)+m}for(var y=new jt(i+22),A=l,E=i-l,N=0;N<a.length;++N){var p=a[N];wv(y,p.o,p,p.f,p.u,p.c.length);var z=30+p.f.length+_f(p.extra);y.set(p.c,p.o+z),wv(y,l,p,p.f,p.u,p.c.length,p.o,p.m),l+=16+z+(p.m?p.m.length:0)}return L2(y,l,a.length,E,A),y}var h=Se(ra());function G2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},n=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[a,l]=(0,J.useState)("");return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(Le,{children:[(0,h.jsx)("style",{children:"@media(max-width:450px){.sample table :is(td,th){padding:10px 4px;font-size:12px}.sample .filters input{width:100%}.sample table .pill{font-size:10px;padding:3px 6px}.sample td b{font-size:12px}.sample .filters{gap:6px}}"}),(0,h.jsx)(ci,{rows:n,searchable:t.searchable,sortable:t.sortable,paginated:!0,pageSize:t.pageSize,filters:t.filters?[{key:"status",label:"All statuses",options:["Active","Draft"]}]:[],bulkActions:t.bulkActions?[{label:"Select",run:i=>l(i.map(u=>u.name).join(", "))}]:[],columns:[{key:"name",label:"Product",render:i=>(0,h.jsx)("b",{children:i.name})},{key:"status",label:"Status",render:i=>(0,h.jsx)(On,{value:i.status})},{key:"price",label:"Price",render:i=>"$"+i.price}]}),a&&(0,h.jsxs)("p",{style:{padding:16},children:["Selected: ",a]})]})})})}function V2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},n=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[a,l]=(0,J.useState)(0);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[n.slice(a*t.pageSize,(a+1)*t.pageSize).map(i=>(0,h.jsx)("p",{children:i.name},i.id)),(0,h.jsx)(Va,{compact:t.compact,page:a,total:n.length,size:t.pageSize,onChange:l})]})})})}function X2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},n=Array.from({length:1e4},(a,l)=>"Shipment #"+(10001+l));return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(Le,{children:(0,h.jsx)(Zl,{items:n,height:t.height,rowHeight:t.rowHeight,overscan:t.overscan,renderRow:(a,l)=>(0,h.jsxs)("div",{style:{padding:"0 16px",height:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--line)"},children:[a,(0,h.jsx)(On,{value:l%3?"Paid":"Pending"})]})})})})})}function Q2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(ii,{name:t.name,palette:[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[t.palette]],style:{width:t.size,height:t.size,fontSize:t.size/3}}),(0,h.jsx)("b",{children:t.name})]})})})})}function Z2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)("div",{className:"pk-row",children:["Order #1042"," ",(0,h.jsx)(On,{value:t.value,style:{textTransform:t.uppercase?"uppercase":"none"}})]})})})})}function W2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(Kl,{style:{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+t.columns+" - 18px))),1fr))"},children:[["Revenue","$8,420"],["Orders","240"],["Customers","112"]].map(([n,a])=>(0,h.jsx)(fa,{title:n,value:a,trend:t.showTrend?(0,h.jsx)("b",{children:"+12%"}):null},n))})})})}function K2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(Le,{style:{padding:t.padding},children:[(0,h.jsx)("h2",{children:t.heading}),(0,h.jsx)("p",{children:"12 products \xB7 Updated today"}),t.showAction&&(0,h.jsx)(k,{className:"primary",style:{marginTop:18},onClick:()=>a(!n),children:n?"Saved \u2713":"Save collection"})]})})})}function J2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)("h2",{children:t.heading}),(0,h.jsx)("progress",{"aria-label":t.heading||"Target",value:t.progress,max:"100",style:{width:"100%",margin:"22px 0 8px",accentColor:t.accent}}),(0,h.jsxs)("b",{children:[t.progress,"% reached"]})]})})})}function F2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsxs)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:[(0,h.jsx)("style",{children:".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"}),(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(fa,{title:t.title,value:t.value,icon:"\u2197",data:t.sparkline?[5,7,6,10,8,11,9,15]:void 0,trend:t.trend?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("b",{children:"+18%"})," vs last month"]}):null})})]})}function P2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(li,{title:t.title,type:t.type,data:[180,320,260,390,360,540,625],labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],prior:t.compare?[120,190,255,211,180,305,412]:[],format:n=>t.currency+n})})})}function $2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("Choose a status"),l=[{name:"Delivered",n:84,color:t.accent},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}];return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(ui,{title:t.title,label:t.label,data:l.slice(0,t.includePending?3:2),onSelect:i=>a(i.name+" \xB7 "+i.n)}),(0,h.jsx)("p",{"aria-live":"polite",children:n})]})})})}function tb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsxs)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:[(0,h.jsx)("style",{children:".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"}),(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsx)("div",{style:{isolation:"isolate",position:"relative",width:"100%",maxWidth:t.width,height:100},children:(0,h.jsx)(Qa,{data:{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[t.pattern],color:t.accent})})})})]})}function eb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("");return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)("h2",{children:t.heading}),(0,h.jsxs)(ue,{onValues:l=>a(String(l.get("product"))),children:[(0,h.jsx)(ie,{name:"product",label:"Product",required:t.required,defaultValue:"Trail mug"}),(0,h.jsx)(k,{className:"primary",style:{marginTop:12},children:t.submitLabel})]}),n&&(0,h.jsxs)("output",{children:["Saved ",n]})]})})})}function nb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)(ue,{children:[(0,h.jsx)(ie,{name:"entry",type:t.type,label:t.label,placeholder:t.placeholder,required:t.required,disabled:t.disabled}),(0,h.jsx)(k,{style:{marginTop:12},children:"Validate"})]})})})})}function ab({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("");return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)(ue,{children:[(0,h.jsx)(wr,{label:t.label,rows:t.rows,maxLength:t.maxLength,value:n,onChange:l=>a(l.target.value)}),(0,h.jsxs)("output",{children:[n.length," / ",t.maxLength]})]})})})})}function lb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(t.initial);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(ue,{children:(0,h.jsx)(wn,{label:t.label,options:["Active","Draft","Archived"],value:n,disabled:t.disabled,onChange:l=>a(l.target.value)})}),(0,h.jsx)(On,{value:n})]})})})}function ib({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("");return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(ue,{children:(0,h.jsx)(Xa,{label:t.label,multiple:t.multiple,maxBytes:t.maxMB*1024*1024,onFiles:l=>a(l.map(i=>i.name).join(", ")),onError:a})}),(0,h.jsx)("output",{children:n||"Up to "+t.maxMB+" MB per file"})]})})})}function ub({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(["Small","Medium"]);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsx)(ni,{items:n,min:1,max:t.max,addLabel:t.addLabel,onChange:a,renderItem:(l,i,u)=>(0,h.jsx)(ie,{"aria-label":"Size "+(u+1),value:l,onChange:c=>i(c.target.value)})})})})})}function cb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(t.initial);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsx)(ue,{children:(0,h.jsx)(ai,{name:"description",label:t.label,value:n,onChange:a})})})})})}function rb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)([{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}]);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(fi,{fields:n,onChange:a,types:["text","select","number",...t.includeDate?["date"]:[]]}),t.preview&&(0,h.jsx)(ue,{style:{marginTop:18},children:(0,h.jsx)(da,{fields:n})})]})})})}function ob({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},n=[{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}],[a,l]=(0,J.useState)("");return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsxs)(ue,{onValues:i=>l(JSON.stringify(Object.fromEntries(i))),children:[(0,h.jsx)(da,{fields:t.includeSize?n:n.slice(0,1)}),(0,h.jsx)(k,{style:{marginTop:14},children:t.button})]}),(0,h.jsx)("output",{children:a})]})})})}function sb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("Overview");return(0,h.jsx)(H,{theme:t.theme,tokens:e,density:t.compact?"Compact":"",brand:t.brand,sidebar:t.navigation?(0,h.jsx)(sa,{active:n,onSelect:a,items:["Overview","Orders"].map(l=>({id:l,label:l}))}):null,navbar:(0,h.jsxs)(oa,{children:[(0,h.jsx)("b",{children:t.brand})," / ",n]}),children:(0,h.jsx)(fa,{title:n==="Overview"?"Revenue":"Orders",value:n==="Overview"?"$8,420":"240",data:[1,3,2,6,4,9]})})}function fb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("Products");return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,h.jsx)(sa,{style:{position:"static",display:"flex",width:"55%",minHeight:240},active:n,onSelect:a,items:[{id:"Home",label:t.brand},{id:"Products",label:"Products",badge:t.showBadge?12:null},{id:"Orders",label:"Orders"}]}),(0,h.jsx)("h2",{children:n})]})})})}function db({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(0);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(oa,{children:[(0,h.jsx)("b",{children:t.title}),(0,h.jsxs)(k,{style:{marginLeft:"auto"},onClick:()=>a(n+1),children:[t.action," \xB7 ",n]})]})})})}function mb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!0);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(Jl,{items:n?[(0,h.jsx)("button",{onClick:()=>a(!1),children:t.parent}),t.current]:[t.parent],separator:t.separator}),!n&&(0,h.jsx)(k,{onClick:()=>a(!0),children:"Open details"})]})})})}function hb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsx)(Fl,{items:[{id:"a",label:t.firstTab,content:(0,h.jsx)("p",{children:"Glazed stoneware mug"})},{id:"b",label:t.secondTab,content:(0,h.jsx)("p",{children:"42 units available"})},...t.thirdTab?[{id:"c",label:"Shipping",content:(0,h.jsx)("p",{children:"Dispatch in 2 days"})}]:[]]})})})})}function pb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(0);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(k,{className:t.primary?"primary":"",disabled:t.disabled,onClick:()=>a(n+1),children:t.label}),(0,h.jsxs)("output",{children:[n," items"]})]})})})})}function vb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(H,{icons:{favorite:()=>(0,h.jsx)("span",{"aria-hidden":"true",style:{fontSize:t.size,color:t.accent},children:{Star:"\u2605",Heart:"\u2665",Diamond:"\u25C6"}[t.symbol]})},theme:t.theme,tokens:e,style:{padding:24,minHeight:0},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(Ye,{name:"favorite"})," Favorites"]})})}function gb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!0);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:n?(0,h.jsxs)($l,{children:[t.message,t.dismissible&&(0,h.jsx)(k,{onClick:()=>a(!1),children:"Dismiss"})]}):(0,h.jsx)(k,{onClick:()=>a(!0),children:"Show alert"})})})})}function yb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(k,{className:"primary",onClick:()=>a(!0),children:"Show notification"}),n&&(0,h.jsx)(ti,{duration:t.duration,onClose:()=>a(!1),children:t.message})]})})})}function bb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(k,{className:"primary",onClick:()=>a(!0),children:"Open modal"}),(0,h.jsx)(Pl,{open:n,onClose:()=>a(!1),"aria-label":t.title,children:(0,h.jsxs)("div",{style:{padding:24},children:[(0,h.jsx)("h2",{children:t.title}),(0,h.jsx)("p",{children:"2 items \xB7 $48.00"}),(0,h.jsx)(k,{onClick:()=>a(!1),children:t.action})]})})]})})})}function Sb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(k,{className:"primary",onClick:()=>a(!0),children:"Open drawer"}),(0,h.jsx)(zr,{open:n,onClose:()=>a(!1),"aria-label":t.title,children:(0,h.jsxs)("div",{style:{padding:24},children:[(0,h.jsx)("h2",{children:t.title}),(0,h.jsx)("p",{children:"2 items \xB7 $48.00"}),(0,h.jsx)(k,{onClick:()=>a(!1),children:t.action})]})})]})})})}function Ub({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1),[l,i]=(0,J.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(k,{onClick:()=>l?i(!1):a(!0),children:l?"Restore product":"Archive product"}),(0,h.jsx)(ei,{open:n,title:t.title,confirmLabel:t.confirmLabel,cancelLabel:t.cancelLabel,onClose:()=>a(!1),onConfirm:()=>{i(!0),a(!1)},children:"You can restore this item later."})]})})})}function Tb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("2028-02-18");return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(ri,{locale:t.locale,value:n,onChange:a,events:t.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]}),(0,h.jsxs)("output",{children:["Selected: ",n]})]})})})}function xb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)([{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}]);return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(oi,{items:n,onChange:a,columns:[{id:"a",label:t.firstColumn},...t.inProgress?[{id:"b",label:"In progress"}]:[],{id:"c",label:t.lastColumn}]})})})}function Ab({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)([{id:"initial",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}]),[l,i]=(0,J.useState)("");function u(c){for(let r of c.filter(o=>/^image\/(png|jpeg|webp)$/.test(o.type)&&o.size<5e6)){let o=new FileReader;o.onload=()=>a(s=>[...s,{id:crypto.randomUUID(),name:r.name,src:o.result}]),o.readAsDataURL(r)}}return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)("style",{children:".sample input[type=file]{display:block;width:100%;max-width:100%;margin:10px 0}.sample .pk-gallery article{grid-template-columns:minmax(0,1fr)}"}),(0,h.jsx)("p",{children:"PNG, JPEG or WebP under 5 MB"}),(0,h.jsx)(si,{items:n,onUpload:t.allowUpload?u:void 0,onRemove:t.allowRemove?c=>{a(n.filter(r=>r!==c)),i("")}:void 0,onSelect:c=>i(c.name)}),(0,h.jsx)("output",{children:l})]})})})}function zb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};function n(){let a=En();return(0,h.jsxs)(P,{children:[(0,h.jsx)("h2",{children:a.brand}),t.showTheme&&(0,h.jsxs)("p",{children:["Theme: ",a.theme]})]})}return(0,h.jsx)(H,{brand:t.brand,theme:t.theme,tokens:e,style:{minHeight:0,padding:20},children:(0,h.jsx)(n,{})})}function Nb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1),l="data:application/json,"+encodeURIComponent(t.simulateError?"bad json":JSON.stringify({name:"Trail mug",price:24})),{data:i,loading:u,error:c,refresh:r}=Ql(n?null:l,{delay:t.delay});return(0,h.jsx)(H,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)("p",{"aria-live":"polite",children:n?"Paused":u?"Loading\u2026":c?"Could not load product":i?.name+" \xB7 $"+i?.price}),(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(k,{onClick:r,children:"Refresh"}),(0,h.jsx)(k,{onClick:()=>a(!n),children:n?"Resume":"Pause"})]})]})})})}var wb={Table:G2,Pagination:V2,VirtualList:X2,Avatar:Q2,Badge:Z2,Dashboard:W2,Card:K2,Widget:J2,StatCard:F2,Chart:P2,DonutChart:$2,Spark:tb,Form:eb,TextInput:nb,TextArea:ab,Select:lb,FileUpload:ib,Repeater:ub,RichTextEditor:cb,FormBuilder:rb,SchemaFields:ob,AdminPanel:sb,Sidebar:fb,Navbar:db,Breadcrumbs:mb,Tabs:hb,Button:pb,Icon:vb,Alert:gb,Notification:yb,Modal:bb,Drawer:Sb,Confirmation:Ub,Calendar:Tb,Kanban:xb,MediaManager:Ab,usePanel:zb,useResource:Nb},gu=[{name:"Table",group:"Data display",info:"Search the catalog, sort a column or select products to run a bulk action.",controls:{pageSize:[3,2,5],searchable:!0,sortable:!0,filters:!0,bulkActions:!0},source:`import React, { useState } from "react";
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
`}],_=t=>document.getElementById(t),Eb={"Data display":"Table2",Dashboards:"LayoutDashboard","Layout and navigation":"Layers",Feedback:"Zap",Forms:"FileText",Tools:"Blocks",Hooks:"Braces"},be="react",qv={react:{label:"React",file:"App.jsx",install:"npm install @panelkiit/react@1.7.0",heading:"Install in a React project",note:"Use React 18 or newer with CSS imports."},java:{label:"Spring Boot",file:"Demo.java",install:wf,heading:"Add to pom.xml \u2192 dependencies",note:"JDK 17 and Maven. Extract the project, run mvn spring-boot:run, then open http://localhost:8080."},dotnet:{label:"ASP.NET Core",file:"Program.cs",install:"dotnet add package PanelKit --version 1.9.0",heading:"Install in a .NET 8 web project",note:"Use the .NET 8 SDK. Extract the project, run dotnet run --urls http://localhost:5080, then open that address."}},Bf=()=>be==="react"?"":"/"+be;function jv(){let t=qv[be];_("install").textContent=t.install,_("setupLabel").textContent=t.heading,_("fileName").textContent=t.file,_("save").download=t.file,_("runNote").textContent=t.note,_("bundle").hidden=be==="react",_("guide").href=be==="react"?"./#react/javascript":"./#nativeui/"+be,_("sdkName").textContent=t.label,_("sdkName").href=_("guide").href;for(let e of document.querySelectorAll("[data-lang]"))e.setAttribute("aria-pressed",String(e.dataset.lang===be))}_("bundle").onclick=()=>{let t=be==="java"?{"pom.xml":yv,[Sv]:Vl,"src/main/resources/application.properties":`server.address=127.0.0.1
`}:{"Playground.csproj":bv,"Program.cs":Vl},e=kv(Object.fromEntries(Object.entries(t).map(([a,l])=>[a,cr(l)]))),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([e],{type:"application/zip"})),n.download="PanelKit-"+le.name+"-"+be+".zip",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)};for(let t of document.querySelectorAll("[data-lang]"))t.onclick=()=>{be=t.dataset.lang,history.replaceState(null,"","#"+le.name+Bf()),jv(),kf(),Xv(),dr()};var or=gu.map(t=>t.name),le,un,fr,Ob=0,Vl,sr,qa=!1;try{qa=localStorage.getItem("pkDocsTheme")==="dark"}catch{}function Yv(){document.documentElement.classList.toggle("dark",qa),_("theme").innerHTML=qa?icons.Sun:icons.Moon}Yv();_("theme").onclick=()=>{qa=!qa,Yv();try{localStorage.setItem("pkDocsTheme",qa?"dark":"light")}catch{}};for(let t of document.querySelectorAll("[data-icon]"))t.innerHTML=icons[t.dataset.icon];function kf(){let t=_("find").value.trim().toLowerCase().replace(/\s/g,""),e="",n="";for(let a of gu)[a.name,a.group,a.info].join(" ").toLowerCase().replace(/\s/g,"").includes(t)&&(a.group!==e&&(e=a.group,n+="<strong>"+e+"</strong>"),n+='<a href="#'+a.name+Bf()+'" '+(a===le?'aria-current="page"':"")+">"+icons[Eb[e]]+a.name+"</a>");_("entries").innerHTML=n||"<p>No results</p>"}/Mac|iPhone|iPad/.test(navigator.platform)&&(document.querySelector("kbd").textContent="\u2318 K");_("find").oninput=kf;_("jump").onclick=()=>{_("code").scrollIntoView(),_("codeBox").focus({preventScroll:!0})};_("menu").onclick=()=>_("nav").classList.toggle("open");document.addEventListener("click",t=>{(!t.target.closest("#nav,#menu")||t.target.closest("#entries a"))&&_("nav").classList.remove("open")});document.addEventListener("keydown",t=>{t.key==="Escape"&&_("nav").classList.remove("open"),(t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="k"&&(t.preventDefault(),_("nav").classList.add("open"),_("find").focus(),_("find").select()),t.key==="Enter"&&t.target===_("find")&&_("entries").querySelector("a")?.click()});var yu=_("canvas");function Cb(t){let e=t.split(/("(?:[^"\\]|\\.)*"|\b(?:import|from|const|export|default|function|return|false|true|new)\b|\b[A-Z]\w*\b)/g),n=document.createDocumentFragment();e.forEach((a,l)=>{if(l%2){let i=document.createElement("span");i.className=a.startsWith('"')?"str":/^[A-Z]/.test(a)?"type":"key",i.textContent=a,n.append(i)}else n.append(document.createTextNode(a))}),_("jsx").replaceChildren(n)}function dr(){let t=JSON.stringify(un,null,2).replaceAll(`
`,`
  `),e=be==="react"?null:gv(le.name,un);Vl=e?Uv(be,e):le.source.replace("__OPTIONS__",()=>t),Cb(Vl),sr&&URL.revokeObjectURL(sr),sr=URL.createObjectURL(new Blob([Vl],{type:"text/plain"})),_("save").href=sr,_("copyLabel").textContent="Copy code",yu.style.background=un.theme==="dark"?"#10121a":"#f7f8fc",fr&&fr.render(J.default.createElement(e?vv:wb[le.name],{nodes:e,p:{...un},key:++Ob}))}function Db(t,e){let n=document.createElement("label"),a=t==="maxMB"?"Max MB":t.replace(/[A-Z]/g,u=>" "+u.toLowerCase()).replace(/^./,u=>u.toUpperCase());n.textContent=a;let l=Array.isArray(e),i=document.createElement(l?"select":"input");if(i.name=t,l){for(let u of e)i.add(new Option(String(u),u));i.value=un[t]}else typeof e=="boolean"?(i.type="checkbox",i.checked=un[t]):(i.type=t==="accent"?"color":"text",i.value=un[t],i.maxLength=80);return i.oninput=()=>{un[t]=i.type==="checkbox"?i.checked:l?e[i.selectedIndex]:i.value,dr()},n.append(i),n}function Lv(){let t={...le.controls,theme:["light","dark"],accent:"#635bff",radius:[15,0,8,24]};un=Object.fromEntries(Object.entries(t).map(([e,n])=>[e,Array.isArray(n)?n[0]:n])),qa&&(un.theme="dark"),_("fields").replaceChildren(...Object.entries(t).map(([e,n])=>Db(e,n))),dr()}function Gv(){let[t,e]=location.hash.slice(1).split("/");be=Object.hasOwn(qv,e)?e:"react",jv(),le=gu.find(a=>a.name===t)||gu[0],_("find").value="",kf(),_("nav").classList.remove("open");let n=_("entries").querySelector("[aria-current]");n&&n.scrollIntoView({block:"nearest"}),_("name").textContent=le.name,_("category").textContent=le.group,_("intro").textContent=le.info,yu.title=le.name+" live preview",document.title=le.name+" \xB7 PanelKit UI",Xv(),_("stage").classList.remove("phone"),_("device").setAttribute("aria-pressed","false"),_("deviceText").textContent="Mobile",_("codeBox").scrollTo(0,0),Lv(),window.scrollTo(0,0)}function _b(){let t=yu.contentDocument;!t||!t.getElementById("mount")||fr||(fr=(0,Hv.createRoot)(t.getElementById("mount")),dr())}_("reset").onclick=Lv;_("device").onclick=()=>{let t=_("stage").classList.toggle("phone");_("device").setAttribute("aria-pressed",String(t)),_("deviceText").textContent=t?"Full width":"Mobile"};_("expand").onclick=()=>{let t=_("workbench").classList.toggle("wide");_("expand").setAttribute("aria-pressed",String(t)),_("expand").title=t?"Restore controls":"Expand preview"};function Vv(t,e,n,a){_(t).onclick=async()=>{try{await navigator.clipboard.writeText(e()),_(a).textContent="Copied"}catch{let l=document.createRange();l.selectNodeContents(_(n));let i=window.getSelection();i.removeAllRanges(),i.addRange(l),_(a).textContent="Ctrl/Cmd+C"}setTimeout(()=>_(a).textContent=t==="copy"?"Copy code":"Copy",1600)}}Vv("copy",()=>Vl,"jsx","copyLabel");Vv("copyInstall",()=>_("install").textContent,"install","installLabel");window.addEventListener("hashchange",Gv);Gv();yu.onload=_b;yu.srcdoc='<!doctype html><html lang="en"><head><link rel="stylesheet" href="preview.css?v=1.8"><style>body{margin:0} ::-webkit-scrollbar{width:7px;height:7px}::-webkit-scrollbar-thumb{background:#959aad66;border-radius:8px}</style></head><body><div id="mount"></div></body></html>';function Xv(){let t=or.indexOf(le.name);for(let[e,n]of[["prev",-1],["next",1]]){let a=or[(t+n+or.length)%or.length];_(e).href="#"+a+Bf(),_(e).textContent=(n<0?"\u2190 ":"")+a+(n>0?" \u2192":"")}_("position").textContent=t+1+" / "+gu.length}})();
