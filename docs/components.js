(()=>{var Qv=Object.create;var pr=Object.defineProperty;var Zv=Object.getOwnPropertyDescriptor;var Wv=Object.getOwnPropertyNames;var Kv=Object.getPrototypeOf,Jv=Object.prototype.hasOwnProperty;var jn=(t,n)=>()=>{try{return n||t((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}},Fv=(t,n)=>{for(var e in n)pr(t,e,{get:n[e],enumerable:!0})},Pv=(t,n,e,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let l of Wv(n))!Jv.call(t,l)&&l!==e&&pr(t,l,{get:()=>n[l],enumerable:!(a=Zv(n,l))||a.enumerable});return t};var Yn=(t,n,e)=>(e=t!=null?Qv(Kv(t)):{},Pv(n||!t||!t.__esModule?pr(e,"default",{value:t,enumerable:!0}):e,t));var $f=jn(B=>{"use strict";var yr=Symbol.for("react.transitional.element"),$v=Symbol.for("react.portal"),tg=Symbol.for("react.fragment"),ng=Symbol.for("react.strict_mode"),eg=Symbol.for("react.profiler"),ag=Symbol.for("react.consumer"),lg=Symbol.for("react.context"),ig=Symbol.for("react.forward_ref"),ug=Symbol.for("react.suspense"),cg=Symbol.for("react.memo"),Xf=Symbol.for("react.lazy"),rg=Symbol.for("react.activity"),og=Symbol.for("react.view_transition"),Lf=Symbol.iterator;function sg(t){return t===null||typeof t!="object"?null:(t=Lf&&t[Lf]||t["@@iterator"],typeof t=="function"?t:null)}var Qf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Zf=Object.assign,Wf={};function La(t,n,e){this.props=t,this.context=n,this.refs=Wf,this.updater=e||Qf}La.prototype.isReactComponent={};La.prototype.setState=function(t,n){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,n,"setState")};La.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Kf(){}Kf.prototype=La.prototype;function br(t,n,e){this.props=t,this.context=n,this.refs=Wf,this.updater=e||Qf}var Sr=br.prototype=new Kf;Sr.constructor=br;Zf(Sr,La.prototype);Sr.isPureReactComponent=!0;var Gf=Array.isArray;function gr(){}var ut={H:null,A:null,T:null,S:null},Jf=Object.prototype.hasOwnProperty;function Ur(t,n,e){var a=e.ref;return{$$typeof:yr,type:t,key:n,ref:a!==void 0?a:null,props:e}}function fg(t,n){return Ur(t.type,n,t.props)}function Tr(t){return typeof t=="object"&&t!==null&&t.$$typeof===yr}function dg(t){var n={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(e){return n[e]})}var Rf=/\/+/g;function vr(t,n){return typeof t=="object"&&t!==null&&t.key!=null?dg(""+t.key):n.toString(36)}function mg(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(gr,gr):(t.status="pending",t.then(function(n){t.status==="pending"&&(t.status="fulfilled",t.value=n)},function(n){t.status==="pending"&&(t.status="rejected",t.reason=n)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Ya(t,n,e,a,l){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var u=!1;if(t===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(t.$$typeof){case yr:case $v:u=!0;break;case Xf:return u=t._init,Ya(u(t._payload),n,e,a,l)}}if(u)return l=l(t),u=a===""?"."+vr(t,0):a,Gf(l)?(e="",u!=null&&(e=u.replace(Rf,"$&/")+"/"),Ya(l,n,e,"",function(o){return o})):l!=null&&(Tr(l)&&(l=fg(l,e+(l.key==null||t&&t.key===l.key?"":(""+l.key).replace(Rf,"$&/")+"/")+u)),n.push(l)),1;u=0;var c=a===""?".":a+":";if(Gf(t))for(var r=0;r<t.length;r++)a=t[r],i=c+vr(a,r),u+=Ya(a,n,e,i,l);else if(r=sg(t),typeof r=="function")for(t=r.call(t),r=0;!(a=t.next()).done;)a=a.value,i=c+vr(a,r++),u+=Ya(a,n,e,i,l);else if(i==="object"){if(typeof t.then=="function")return Ya(mg(t),n,e,a,l);throw n=String(t),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return u}function yu(t,n,e){if(t==null)return t;var a=[],l=0;return Ya(t,a,"","",function(i){return n.call(e,i,l++)}),a}function hg(t){if(t._status===-1){var n=t._result,e=n();e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a,e.status===void 0&&(e.status="fulfilled",e.value=a))},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a,e.status===void 0&&(e.status="rejected",e.reason=a))}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Vf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function Ff(t){var n=ut.T,e={};e.types=n!==null?n.types:null,ut.T=e;try{var a=t(),l=ut.S;l!==null&&l(e,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(gr,Vf)}catch(i){Vf(i)}finally{n!==null&&e.types!==null&&(n.types=e.types),ut.T=n}}function Pf(t){var n=ut.T;if(n!==null){var e=n.types;e===null?n.types=[t]:e.indexOf(t)===-1&&e.push(t)}else Ff(Pf.bind(null,t))}var pg={map:yu,forEach:function(t,n,e){yu(t,function(){n.apply(this,arguments)},e)},count:function(t){var n=0;return yu(t,function(){n++}),n},toArray:function(t){return yu(t,function(n){return n})||[]},only:function(t){if(!Tr(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};B.Activity=rg;B.Children=pg;B.Component=La;B.Fragment=tg;B.Profiler=eg;B.PureComponent=br;B.StrictMode=ng;B.Suspense=ug;B.ViewTransition=og;B.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ut;B.__COMPILER_RUNTIME={__proto__:null,c:function(t){return ut.H.useMemoCache(t)}};B.addTransitionType=Pf;B.cache=function(t){return function(){return t.apply(null,arguments)}};B.cacheSignal=function(){return null};B.cloneElement=function(t,n,e){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var a=Zf({},t.props),l=t.key;if(n!=null)for(i in n.key!==void 0&&(l=""+n.key),n)!Jf.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=e;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];a.children=u}return Ur(t.type,l,a)};B.createContext=function(t){return t={$$typeof:lg,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:ag,_context:t},t};B.createElement=function(t,n,e){var a,l={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)Jf.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=n[a]);var u=arguments.length-2;if(u===1)l.children=e;else if(1<u){for(var c=Array(u),r=0;r<u;r++)c[r]=arguments[r+2];l.children=c}if(t&&t.defaultProps)for(a in u=t.defaultProps,u)l[a]===void 0&&(l[a]=u[a]);return Ur(t,i,l)};B.createRef=function(){return{current:null}};B.forwardRef=function(t){return{$$typeof:ig,render:t}};B.isValidElement=Tr;B.lazy=function(t){return{$$typeof:Xf,_payload:{_status:-1,_result:t},_init:hg}};B.memo=function(t,n){return{$$typeof:cg,type:t,compare:n===void 0?null:n}};B.startTransition=Ff;B.unstable_useCacheRefresh=function(){return ut.H.useCacheRefresh()};B.use=function(t){return ut.H.use(t)};B.useActionState=function(t,n,e){return ut.H.useActionState(t,n,e)};B.useCallback=function(t,n){return ut.H.useCallback(t,n)};B.useContext=function(t){return ut.H.useContext(t)};B.useDebugValue=function(){};B.useDeferredValue=function(t,n){return ut.H.useDeferredValue(t,n)};B.useEffect=function(t,n){return ut.H.useEffect(t,n)};B.useEffectEvent=function(t){return ut.H.useEffectEvent(t)};B.useId=function(){return ut.H.useId()};B.useImperativeHandle=function(t,n,e){return ut.H.useImperativeHandle(t,n,e)};B.useInsertionEffect=function(t,n){return ut.H.useInsertionEffect(t,n)};B.useLayoutEffect=function(t,n){return ut.H.useLayoutEffect(t,n)};B.useMemo=function(t,n){return ut.H.useMemo(t,n)};B.useOptimistic=function(t,n){return ut.H.useOptimistic(t,n)};B.useReducer=function(t,n,e){return ut.H.useReducer(t,n,e)};B.useRef=function(t){return ut.H.useRef(t)};B.useState=function(t){return ut.H.useState(t)};B.useSyncExternalStore=function(t,n,e){return ut.H.useSyncExternalStore(t,n,e)};B.useTransition=function(){return ut.H.useTransition()};B.version="19.3.1"});var ze=jn((Ib,td)=>{"use strict";td.exports=$f()});var ed=jn(bu=>{"use strict";var vg=Symbol.for("react.transitional.element"),gg=Symbol.for("react.fragment");function nd(t,n,e){var a=null;if(e!==void 0&&(a=""+e),n.key!==void 0&&(a=""+n.key),"key"in n){e={};for(var l in n)l!=="key"&&(e[l]=n[l])}else e=n;return n=e.ref,{$$typeof:vg,type:t,key:a,ref:n!==void 0?n:null,props:e}}bu.Fragment=gg;bu.jsx=nd;bu.jsxs=nd});var Vl=jn((kb,ad)=>{"use strict";ad.exports=ed()});var vd=jn(ft=>{"use strict";function Cr(t,n){var e=t.length;t.push(n);t:for(;0<e;){var a=e-1>>>1,l=t[a];if(0<Su(l,n))t[a]=n,t[e]=l,e=a;else break t}}function Rn(t){return t.length===0?null:t[0]}function Tu(t){if(t.length===0)return null;var n=t[0],e=t.pop();if(e!==n){t[0]=e;t:for(var a=0,l=t.length,i=l>>>1;a<i;){var u=2*(a+1)-1,c=t[u],r=u+1,o=t[r];if(0>Su(c,e))r<l&&0>Su(o,c)?(t[a]=o,t[r]=e,a=r):(t[a]=c,t[u]=e,a=u);else if(r<l&&0>Su(o,e))t[a]=o,t[r]=e,a=r;else break t}}return n}function Su(t,n){var e=t.sortIndex-n.sortIndex;return e!==0?e:t.id-n.id}ft.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(cd=performance,ft.unstable_now=function(){return cd.now()}):(wr=Date,rd=wr.now(),ft.unstable_now=function(){return wr.now()-rd});var cd,wr,rd,ce=[],Oe=[],bg=1,Sn=null,Lt=3,Dr=!1,fi=!1,di=!1,_r=!1,fd=typeof setTimeout=="function"?setTimeout:null,dd=typeof clearTimeout=="function"?clearTimeout:null,od=typeof setImmediate<"u"?setImmediate:null;function Uu(t){for(var n=Rn(Oe);n!==null;){if(n.callback===null)Tu(Oe);else if(n.startTime<=t)Tu(Oe),n.sortIndex=n.expirationTime,Cr(ce,n);else break;n=Rn(Oe)}}function Mr(t){if(di=!1,Uu(t),!fi)if(Rn(ce)!==null)fi=!0,Za||(Za=!0,Qa());else{var n=Rn(Oe);n!==null&&Ir(Mr,n.startTime-t)}}var Za=!1,mi=-1,md=5,hd=-1;function pd(){return _r?!0:!(ft.unstable_now()-hd<md)}function Er(){if(_r=!1,Za){var t=ft.unstable_now();hd=t;var n=!0;try{t:{fi=!1,di&&(di=!1,dd(mi),mi=-1),Dr=!0;var e=Lt;try{n:{for(Uu(t),Sn=Rn(ce);Sn!==null&&!(Sn.expirationTime>t&&pd());){var a=Sn.callback;if(typeof a=="function"){Sn.callback=null,Lt=Sn.priorityLevel;var l=a(Sn.expirationTime<=t);if(t=ft.unstable_now(),typeof l=="function"){Sn.callback=l,Uu(t),n=!0;break n}Sn===Rn(ce)&&Tu(ce),Uu(t)}else Tu(ce);Sn=Rn(ce)}if(Sn!==null)n=!0;else{var i=Rn(Oe);i!==null&&Ir(Mr,i.startTime-t),n=!1}}break t}finally{Sn=null,Lt=e,Dr=!1}n=void 0}}finally{n?Qa():Za=!1}}}var Qa;typeof od=="function"?Qa=function(){od(Er)}:typeof MessageChannel<"u"?(Or=new MessageChannel,sd=Or.port2,Or.port1.onmessage=Er,Qa=function(){sd.postMessage(null)}):Qa=function(){fd(Er,0)};var Or,sd;function Ir(t,n){mi=fd(function(){t(ft.unstable_now())},n)}ft.unstable_IdlePriority=5;ft.unstable_ImmediatePriority=1;ft.unstable_LowPriority=4;ft.unstable_NormalPriority=3;ft.unstable_Profiling=null;ft.unstable_UserBlockingPriority=2;ft.unstable_cancelCallback=function(t){t.callback=null};ft.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):md=0<t?Math.floor(1e3/t):5};ft.unstable_getCurrentPriorityLevel=function(){return Lt};ft.unstable_next=function(t){switch(Lt){case 1:case 2:case 3:var n=3;break;default:n=Lt}var e=Lt;Lt=n;try{return t()}finally{Lt=e}};ft.unstable_requestPaint=function(){_r=!0};ft.unstable_runWithPriority=function(t,n){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var e=Lt;Lt=t;try{return n()}finally{Lt=e}};ft.unstable_scheduleCallback=function(t,n,e){var a=ft.unstable_now();switch(typeof e=="object"&&e!==null?(e=e.delay,e=typeof e=="number"&&0<e?a+e:a):e=a,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=e+l,t={id:bg++,callback:n,priorityLevel:t,startTime:e,expirationTime:l,sortIndex:-1},e>a?(t.sortIndex=e,Cr(Oe,t),Rn(ce)===null&&t===Rn(Oe)&&(di?(dd(mi),mi=-1):di=!0,Ir(Mr,e-a))):(t.sortIndex=l,Cr(ce,t),fi||Dr||(fi=!0,Za||(Za=!0,Qa()))),t};ft.unstable_shouldYield=pd;ft.unstable_wrapCallback=function(t){var n=Lt;return function(){var e=Lt;Lt=n;try{return t.apply(this,arguments)}finally{Lt=e}}}});var yd=jn((qb,gd)=>{"use strict";gd.exports=vd()});var Ud=jn(Gt=>{"use strict";var Sg=ze();function Sd(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)n+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ce(){}var Xt={d:{f:Ce,r:function(){throw Error(Sd(522))},D:Ce,C:Ce,L:Ce,m:Ce,X:Ce,S:Ce,M:Ce},p:0,findDOMNode:null},Ug=Symbol.for("react.portal"),Tg=Symbol.for("react.recoverable"),bd=Symbol.for("react.optimistic_key");function xg(t,n,e){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ug,key:a==null?null:a===bd?bd:""+a,children:t,containerInfo:n,implementation:e}}var hi=Sg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function xu(t,n){if(t==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Xt;Gt.browser=function(t){return{$$typeof:Tg,_reason:t}};Gt.createPortal=function(t,n){var e=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Sd(299));return xg(t,n,null,e)};Gt.flushSync=function(t){var n=hi.T,e=Xt.p;try{if(hi.T=null,Xt.p=2,t)return t()}finally{hi.T=n,Xt.p=e,Xt.d.f()}};Gt.preconnect=function(t,n){typeof t=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,Xt.d.C(t,n))};Gt.prefetchDNS=function(t){typeof t=="string"&&Xt.d.D(t)};Gt.preinit=function(t,n){if(typeof t=="string"&&n&&typeof n.as=="string"){var e=n.as,a=xu(e,n.crossOrigin),l=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;e==="style"?Xt.d.S(t,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:i}):e==="script"&&Xt.d.X(t,{crossOrigin:a,integrity:l,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Gt.preinitModule=function(t,n){if(typeof t=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var e=xu(n.as,n.crossOrigin);Xt.d.M(t,{crossOrigin:e,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&Xt.d.M(t)};Gt.preload=function(t,n){if(typeof t=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var e=n.as,a=xu(e,n.crossOrigin);Xt.d.L(t,e,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Gt.preloadModule=function(t,n){if(typeof t=="string")if(n){var e=xu(n.as,n.crossOrigin);Xt.d.m(t,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:e,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else Xt.d.m(t)};Gt.requestFormReset=function(t){Xt.d.r(t)};Gt.unstable_batchedUpdates=function(t,n){return t(n)};Gt.useFormState=function(t,n,e){return hi.H.useFormState(t,n,e)};Gt.useFormStatus=function(){return hi.H.useHostTransitionStatus()};Gt.version="19.3.1"});var Ad=jn((Yb,xd)=>{"use strict";function Td(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Td)}catch(t){console.error(t)}}Td(),xd.exports=Ud()});var sv=jn(lr=>{"use strict";var Nt=yd(),o0=ze(),Ag=Ad();function S(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)n+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function nu(t){for(var n=t,e=n;e&&!e.alternate;)n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function f0(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d0(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function zd(t){if(nu(t)!==t)throw Error(S(188))}function zg(t){var n=t.alternate;if(!n){if(n=nu(t),n===null)throw Error(S(188));return n!==t?null:t}for(var e=t,a=n;;){var l=e.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){e=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===e)return zd(l),t;if(i===a)return zd(l),n;i=i.sibling}throw Error(S(188))}if(e.return!==a.return)e=l,a=i;else{for(var u=!1,c=l.child;c;){if(c===e){u=!0,e=l,a=i;break}if(c===a){u=!0,a=l,e=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===e){u=!0,e=i,a=l;break}if(c===a){u=!0,a=i,e=l;break}c=c.sibling}if(!u)throw Error(S(189))}}if(e.alternate!==a)throw Error(S(190))}if(e.tag!==3)throw Error(S(188));return e.stateNode.current===e?t:n}function m0(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=m0(t),n!==null)return n;t=t.sibling}return null}function nn(t,n,e,a,l,i){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&e(t,a,l,i)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&nn(t.child,n,e,a,l,i))return!0;t=t.sibling}return!1}function Da(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function Nd(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function h0(t){var n=[null,null],e=Da(t);return e===null||p0(n,t,e.child,{foundSelf:!1}),n}function p0(t,n,e,a){for(;e!==null;){if(e===n)a.foundSelf=!0;else if(e.tag===5||e.tag===27||e.tag===6){if(a.foundSelf)return t[1]=e,!0;t[0]=e}else if((e.tag!==22||e.memoizedState===null)&&p0(t,n,e.child,a))return!0;e=e.sibling}return!1}function zt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(S(559))}}var tl=null,mo=null;function Ng(t,n,e){return t===e?!0:t===n?(tl=t,!0):!1}function wg(t,n,e){return t===e?(mo=t,!1):t===n?(mo!==null&&(tl=t),!0):!1}function wd(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function ho(t,n,e){for(var a=0,l=t;l;l=e(l))a++;l=0;for(var i=n;i;i=e(i))l++;for(;0<a-l;)t=e(t),a--;for(;0<l-a;)n=e(n),l--;for(;a--;){if(t===n||n!==null&&t===n.alternate)return t;t=e(t),n=e(n)}return null}var it=Object.assign,Eg=Symbol.for("react.element"),Au=Symbol.for("react.transitional.element"),Ui=Symbol.for("react.portal"),nl=Symbol.for("react.fragment"),v0=Symbol.for("react.strict_mode"),po=Symbol.for("react.profiler"),g0=Symbol.for("react.consumer"),Kn=Symbol.for("react.context"),As=Symbol.for("react.forward_ref"),vo=Symbol.for("react.suspense"),go=Symbol.for("react.suspense_list"),zs=Symbol.for("react.memo"),Ie=Symbol.for("react.lazy"),yo=Symbol.for("react.activity"),Og=Symbol.for("react.legacy_hidden"),Cg=Symbol.for("react.memo_cache_sentinel"),bo=Symbol.for("react.view_transition"),Dg=Symbol.for("react.recoverable"),Ed=Symbol.iterator;function pi(t){return t===null||typeof t!="object"?null:(t=Ed&&t[Ed]||t["@@iterator"],typeof t=="function"?t:null)}var _g=Symbol.for("react.client.reference");function So(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===_g?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case nl:return"Fragment";case po:return"Profiler";case v0:return"StrictMode";case vo:return"Suspense";case go:return"SuspenseList";case yo:return"Activity";case bo:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Ui:return"Portal";case Kn:return t.displayName||"Context";case g0:return(t._context.displayName||"Context")+".Consumer";case As:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case zs:return n=t.displayName||null,n!==null?n:So(t.type)||"Memo";case Ie:n=t._payload,t=t._init;try{return So(t(n))}catch{}}return null}var Ti=Array.isArray,I=o0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=Ag.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ya={pending:!1,data:null,method:null,action:null},Uo=[],el=-1;function ee(t){return{current:t}}function It(t){0>el||(t.current=Uo[el],Uo[el]=null,el--)}function st(t,n){el++,Uo[el]=t.current,t.current=n}var $n=ee(null),ji=ee(null),Re=ee(null),sc=ee(null);function fc(t,n){switch(st(Re,n),st(ji,t),st($n,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Gm(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Gm(n),t=jp(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}It($n),st($n,t)}function Tl(){It($n),It(ji),It(Re)}function To(t){var n=t.memoizedState;n!==null&&(_l._currentValue=n.memoizedState,st(sc,t)),n=$n.current;var e=jp(n,t.type);n!==e&&(st(ji,t),st($n,e))}function dc(t){ji.current===t&&(It($n),It(ji)),sc.current===t&&(It(sc),_l._currentValue=ya)}var Br,Od;function _e(t){if(Br===void 0)try{throw Error()}catch(e){var n=e.stack.trim().match(/\n( *(at )?)/);Br=n&&n[1]||"",Od=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Br+t+Od}var kr=!1;function Hr(t,n){if(!t||kr)return"";kr=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(b){var f=b}Reflect.construct(t,[],p)}else{try{p.call()}catch(b){f=b}p=!1;try{var v=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new t}finally{p&&(v!==void 0?Object.defineProperty(t.prototype,"props",v):delete t.prototype.props)}}}else{try{throw Error()}catch(b){f=b}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(b){if(b&&f&&typeof b.stack=="string")return[b.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var r=u.split(`
`),o=c.split(`
`);for(l=a=0;a<r.length&&!r[a].includes("DetermineComponentFrameRoot");)a++;for(;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;if(a===r.length||l===o.length)for(a=r.length-1,l=o.length-1;1<=a&&0<=l&&r[a]!==o[l];)l--;for(;1<=a&&0<=l;a--,l--)if(r[a]!==o[l]){if(a!==1||l!==1)do if(a--,l--,0>l||r[a]!==o[l]){var s=`
`+r[a].replace(" at new "," at ");return t.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",t.displayName)),s}while(1<=a&&0<=l);break}}}finally{kr=!1,Error.prepareStackTrace=e}return(e=t?t.displayName||t.name:"")?_e(e):""}function Mg(t,n){switch(t.tag){case 26:case 27:case 5:return _e(t.type);case 16:return _e("Lazy");case 13:return t.child!==n&&n!==null?_e("Suspense Fallback"):_e("Suspense");case 19:return _e("SuspenseList");case 0:case 15:return Hr(t.type,!1);case 11:return Hr(t.type.render,!1);case 1:return Hr(t.type,!0);case 31:return _e("Activity");case 30:return _e("ViewTransition");default:return""}}function Cd(t){try{var n="",e=null;do n+=Mg(t,e),e=t,t=t.return;while(t);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var xo=Object.prototype.hasOwnProperty,Ns=Nt.unstable_scheduleCallback,qr=Nt.unstable_cancelCallback,Ig=Nt.unstable_shouldYield,Bg=Nt.unstable_requestPaint,dn=Nt.unstable_now,kg=Nt.unstable_getCurrentPriorityLevel,y0=Nt.unstable_ImmediatePriority,b0=Nt.unstable_UserBlockingPriority,mc=Nt.unstable_NormalPriority,Hg=Nt.unstable_LowPriority,S0=Nt.unstable_IdlePriority,qg=Nt.log,jg=Nt.unstable_setDisableYieldValue,eu=null,mn=null;function He(t){if(typeof qg=="function"&&jg(t),mn&&typeof mn.setStrictMode=="function")try{mn.setStrictMode(eu,t)}catch{}}var hn=Math.clz32?Math.clz32:Gg,Yg=Math.log,Lg=Math.LN2;function Gg(t){return t>>>=0,t===0?32:31-(Yg(t)/Lg|0)|0}var zu=256,Nu=262144,wu=4194304;function ma(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function jc(t,n,e){var a=t.pendingLanes;if(a===0)return 0;var l=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?l=ma(a):(u&=c,u!==0?l=ma(u):e||(e=c&~t,e!==0&&(l=ma(e))))):(c=a&~i,c!==0?l=ma(c):u!==0?l=ma(u):e||(e=a&~t,e!==0&&(l=ma(e)))),l===0?0:n!==0&&n!==l&&(n&i)===0&&(i=l&-l,e=n&-n,i>=e||i===32&&(e&4194048)!==0)?n:l}function au(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function U0(t,n){(n&8)!==0&&(n|=n&32);var e=t.entangledLanes;if(e!==0)for(t=t.entanglements,e&=n;0<e;){var a=31-hn(e),l=1<<a;n|=t[a],e&=~l}return n}function Rg(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function T0(){var t=wu;return wu<<=1,(wu&62914560)===0&&(wu=4194304),t}function jr(t){for(var n=[],e=0;31>e;e++)n.push(t);return n}function lu(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Vg(t,n,e,a,l,i){var u=t.pendingLanes;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=e,t.entangledLanes&=e,t.errorRecoveryDisabledLanes&=e,t.shellSuspendCounter=0;var c=t.entanglements,r=t.expirationTimes,o=t.hiddenUpdates;for(e=u&~e;0<e;){var s=31-hn(e),p=1<<s;c[s]=0,r[s]=-1;var f=o[s];if(f!==null)for(o[s]=null,s=0;s<f.length;s++){var v=f[s];v!==null&&(v.lane&=-536870913)}e&=~p}a!==0&&x0(t,a,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~n))}function x0(t,n,e){t.pendingLanes|=n,t.suspendedLanes&=~n;var a=31-hn(n);t.entangledLanes|=n,t.entanglements[a]=t.entanglements[a]|1073741824|e&261930}function A0(t,n){var e=t.entangledLanes|=n;for(t=t.entanglements;e;){var a=31-hn(e),l=1<<a;l&n|t[a]&n&&(t[a]|=n),e&=~l}}function z0(t,n){var e=n&-n;return e=(e&42)!==0?1:ws(e),(e&(t.suspendedLanes|n))!==0?0:e}function ws(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Es(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function N0(){var t=W.p;return t!==0?t:(t=window.event,t===void 0?32:cv(t.type))}function Dd(t,n){var e=W.p;try{return W.p=t,n()}finally{W.p=e}}var Se=Math.random().toString(36).slice(2),_t="__reactFiber$"+Se,en="__reactProps$"+Se,Bl="__reactContainer$"+Se,_d="__reactEvents$"+Se,Xg="__reactListeners$"+Se,Qg="__reactHandles$"+Se,Md="__reactResources$"+Se,iu="__reactMarker$"+Se,hc="__reactLoad$"+Se;function Yc(t){delete t[_t],delete t[en],delete t[Xg],delete t[Qg]}function va(t){var n;if(n=t[_t])return n;for(var e=t.parentNode;e;){if(n=e[Bl]||e[_t]){if(e=n.alternate,n.child!==null||e!==null&&e.child!==null)for(t=Jm(t);t!==null;){if(e=t[_t])return e;t=Jm(t)}return n}t=e,e=t.parentNode}return null}function kl(t){if(t=t[_t]||t[Bl]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function xi(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(S(33))}function dl(t){var n=t[Md];return n||(n=t[Md]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ot(t){t[iu]=!0}function w0(t){t[hc]=void 0}var E0=new Set,O0={};function _a(t,n){xl(t,n),xl(t+"Capture",n)}function xl(t,n){for(O0[t]=n,t=0;t<n.length;t++)E0.add(n[t])}var Zg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Id={},Bd={};function Wg(t){return xo.call(Bd,t)?!0:xo.call(Id,t)?!1:Zg.test(t)?Bd[t]=!0:(Id[t]=!0,!1)}var Q=!1;function kd(){var t=Q;return Q=!1,t}function Xu(t,n,e){if(Wg(n))if(e===null)t.removeAttribute(n);else{switch(typeof e){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,e)}}function Eu(t,n,e){if(e===null)t.removeAttribute(n);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,e)}}function re(t,n,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttributeNS(n,e,a)}}function rn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function C0(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Kg(t,n,e){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(u){e=""+u,i.call(this,u)}}),Object.defineProperty(t,n,{enumerable:a.enumerable}),{getValue:function(){return e},setValue:function(u){e=""+u},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ao(t){if(!t._valueTracker){var n=C0(t)?"checked":"value";t._valueTracker=Kg(t,n,""+t[n])}}function D0(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var e=n.getValue(),a="";return t&&(a=C0(t)?t.checked?"true":"false":t.value),t=a,t!==e?(n.setValue(t),!0):!1}var Jg=/[\n"\\]/g;function zn(t){return t.replace(Jg,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function zo(t,n,e,a,l,i,u,c){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),n!=null?u==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+rn(n)):t.value!==""+rn(n)&&(t.value=""+rn(n)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),n!=null?u==="number"&&t.value==n?Yr(t,rn(t.value)):Yr(t,rn(n)):e!=null?Yr(t,rn(e)):a!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+rn(c):t.removeAttribute("name")}function _0(t,n,e,a,l,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),n!=null||e!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){Ao(t);return}e=e!=null?""+rn(e):"",n=n!=null?""+rn(n):e,c||n===t.value||(t.value=n),t.defaultValue=n}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=c?t.checked:!!a,t.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),Ao(t)}function Yr(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ml(t,n,e,a){if(t=t.options,n){n={};for(var l=0;l<e.length;l++)n["$"+e[l]]=!0;for(e=0;e<t.length;e++)l=n.hasOwnProperty("$"+t[e].value),t[e].selected!==l&&(t[e].selected=l),l&&a&&(t[e].defaultSelected=!0)}else{for(e=""+rn(e),n=null,l=0;l<t.length;l++){if(t[l].value===e){t[l].selected=!0,a&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function M0(t,n,e){if(n!=null&&(n=""+rn(n),n!==t.value&&(t.value=n),e==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=e!=null?""+rn(e):""}function I0(t,n,e,a){if(n==null){if(a!=null){if(e!=null)throw Error(S(92));if(Ti(a)){if(1<a.length)throw Error(S(93));a=a[0]}e=a}e==null&&(e=""),n=e}e=rn(n),t.defaultValue=e,a=t.textContent,a===e&&a!==""&&a!==null&&(t.value=a),Ao(t)}function Al(t,n){if(n){var e=t.firstChild;if(e&&e===t.lastChild&&e.nodeType===3){e.nodeValue=n;return}}t.textContent=n}var Fg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Hd(t,n,e){var a=n.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?a?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":a?t.setProperty(n,e):typeof e!="number"||e===0||Fg.has(n)?n==="float"?t.cssFloat=e:t[n]=(""+e).trim():t[n]=e+"px"}function B0(t,n,e){if(n!=null&&typeof n!="object")throw Error(S(62));if(t=t.style,e!=null){for(var a in e)!e.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="",Q=!0);for(var l in n)a=n[l],n.hasOwnProperty(l)&&e[l]!==a&&(Hd(t,l,a),Q=!0)}else for(var i in n)n.hasOwnProperty(i)&&Hd(t,i,n[i])}function Os(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$g=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qu(t){return $g.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Jn(){}var No=null;function Cs(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var al=null,hl=null;function qd(t){var n=kl(t);if(n&&(t=n.stateNode)){var e=t[en]||null;t:switch(t=n.stateNode,n.type){case"input":if(zo(t,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),n=e.name,e.type==="radio"&&n!=null){for(e=t;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+zn(""+n)+'"][type="radio"]'),n=0;n<e.length;n++){var a=e[n];if(a!==t&&a.form===t.form){var l=a[en]||null;if(!l)throw Error(S(90));zo(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<e.length;n++)a=e[n],a.form===t.form&&D0(a)}break t;case"textarea":M0(t,e.value,e.defaultValue);break t;case"select":n=e.value,n!=null&&ml(t,!!e.multiple,n,!1)}}}var Lr=!1;function k0(t,n,e){if(Lr)return t(n,e);Lr=!0;try{var a=t(n);return a}finally{if(Lr=!1,(al!==null||hl!==null)&&(tr(),al&&(n=al,t=hl,hl=al=null,qd(n),t)))for(n=0;n<t.length;n++)qd(t[n])}}function Yi(t,n){var e=t.stateNode;if(e===null)return null;var a=e[en]||null;if(a===null)return null;e=a[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(e&&typeof e!="function")throw Error(S(231,n,typeof e));return e}var he=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wo=!1;if(he)try{Wa={},Object.defineProperty(Wa,"passive",{get:function(){wo=!0}}),window.addEventListener("test",Wa,Wa),window.removeEventListener("test",Wa,Wa)}catch{wo=!1}var Wa,qe=null,Ds=null,Zu=null;function H0(){if(Zu)return Zu;var t,n=Ds,e=n.length,a,l="value"in qe?qe.value:qe.textContent,i=l.length;for(t=0;t<e&&n[t]===l[t];t++);var u=e-t;for(a=1;a<=u&&n[e-a]===l[i-a];a++);return Zu=l.slice(t,1<a?1-a:void 0)}function Wu(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ou(){return!0}function jd(){return!1}function Kt(t){function n(e,a,l,i,u){this._reactName=e,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(e=t[c],this[c]=e?e(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ou:jd,this.isPropagationStopped=jd,this}return it(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=Ou)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=Ou)},persist:function(){},isPersistent:Ou}),n}var la={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lc=Kt(la),uu=it({},la,{view:0,detail:0}),t1=Kt(uu),Gr,Rr,vi,Gc=it({},uu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_s,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vi&&(vi&&t.type==="mousemove"?(Gr=t.screenX-vi.screenX,Rr=t.screenY-vi.screenY):Rr=Gr=0,vi=t),Gr)},movementY:function(t){return"movementY"in t?t.movementY:Rr}}),Yd=Kt(Gc),n1=it({},Gc,{dataTransfer:0}),e1=Kt(n1),a1=it({},uu,{relatedTarget:0}),Vr=Kt(a1),l1=it({},la,{animationName:0,elapsedTime:0,pseudoElement:0}),i1=Kt(l1),u1=it({},la,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),c1=Kt(u1),r1=it({},la,{data:0}),Ld=Kt(r1),o1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},s1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},f1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function d1(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=f1[t])?!!n[t]:!1}function _s(){return d1}var m1=it({},uu,{key:function(t){if(t.key){var n=o1[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Wu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?s1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_s,charCode:function(t){return t.type==="keypress"?Wu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Wu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),h1=Kt(m1),p1=it({},Gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gd=Kt(p1),v1=it({},la,{submitter:0}),g1=Kt(v1),y1=it({},uu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_s}),b1=Kt(y1),S1=it({},la,{propertyName:0,elapsedTime:0,pseudoElement:0}),U1=Kt(S1),T1=it({},Gc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),x1=Kt(T1),A1=it({},la,{newState:0,oldState:0,source:0}),z1=Kt(A1),N1=[9,13,27,32],Ms=he&&"CompositionEvent"in window,Ni=null;he&&"documentMode"in document&&(Ni=document.documentMode);var w1=he&&"TextEvent"in window&&!Ni,q0=he&&(!Ms||Ni&&8<Ni&&11>=Ni),Rd=" ",Vd=!1;function j0(t,n){switch(t){case"keyup":return N1.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Y0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ll=!1;function E1(t,n){switch(t){case"compositionend":return Y0(n);case"keypress":return n.which!==32?null:(Vd=!0,Rd);case"textInput":return t=n.data,t===Rd&&Vd?null:t;default:return null}}function O1(t,n){if(ll)return t==="compositionend"||!Ms&&j0(t,n)?(t=H0(),Zu=Ds=qe=null,ll=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return q0&&n.locale!=="ko"?null:n.data;default:return null}}var C1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!C1[t.type]:n==="textarea"}function L0(t,n,e,a){al?hl?hl.push(a):hl=[a]:al=a,n=kc(n,"onChange"),0<n.length&&(e=new Lc("onChange","change",null,e,a),t.push({event:e,listeners:n}))}var wi=null,Li=null;function D1(t){kp(t,0)}function Rc(t){var n=xi(t);if(D0(n))return t}function Qd(t,n){if(t==="change")return n}var G0=!1;he&&(he?(Du="oninput"in document,Du||(Xr=document.createElement("div"),Xr.setAttribute("oninput","return;"),Du=typeof Xr.oninput=="function"),Cu=Du):Cu=!1,G0=Cu&&(!document.documentMode||9<document.documentMode));var Cu,Du,Xr;function Zd(){wi&&(wi.detachEvent("onpropertychange",R0),Li=wi=null)}function R0(t){if(t.propertyName==="value"&&Rc(Li)){var n=[];L0(n,Li,t,Cs(t)),k0(D1,n)}}function _1(t,n,e){t==="focusin"?(Zd(),wi=n,Li=e,wi.attachEvent("onpropertychange",R0)):t==="focusout"&&Zd()}function M1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Rc(Li)}function I1(t,n){if(t==="click")return Rc(n)}function B1(t,n){if(t==="input"||t==="change")return Rc(n)}function k1(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var vn=typeof Object.is=="function"?Object.is:k1;function Gi(t,n){if(vn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var e=Object.keys(t),a=Object.keys(n);if(e.length!==a.length)return!1;for(a=0;a<e.length;a++){var l=e[a];if(!xo.call(n,l)||!vn(t[l],n[l]))return!1}return!0}function Eo(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Wd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Kd(t,n){var e=Wd(t);t=0;for(var a;e;){if(e.nodeType===3){if(a=t+e.textContent.length,t<=n&&a>=n)return{node:e,offset:n-t};t=a}t:{for(;e;){if(e.nextSibling){e=e.nextSibling;break t}e=e.parentNode}e=void 0}e=Wd(e)}}function V0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?V0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function X0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Eo(t.document);n instanceof t.HTMLIFrameElement;){try{var e=typeof n.contentWindow.location.href=="string"}catch{e=!1}if(e)t=n.contentWindow;else break;n=Eo(t.document)}return n}function Is(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var H1=he&&"documentMode"in document&&11>=document.documentMode,il=null,Oo=null,Ei=null,Co=!1;function Jd(t,n,e){var a=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;Co||il==null||il!==Eo(a)||(a=il,"selectionStart"in a&&Is(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ei&&Gi(Ei,a)||(Ei=a,a=kc(Oo,"onSelect"),0<a.length&&(n=new Lc("onSelect","select",null,n,e),t.push({event:n,listeners:a}),n.target=il)))}function fa(t,n){var e={};return e[t.toLowerCase()]=n.toLowerCase(),e["Webkit"+t]="webkit"+n,e["Moz"+t]="moz"+n,e}var ul={animationend:fa("Animation","AnimationEnd"),animationiteration:fa("Animation","AnimationIteration"),animationstart:fa("Animation","AnimationStart"),transitionrun:fa("Transition","TransitionRun"),transitionstart:fa("Transition","TransitionStart"),transitioncancel:fa("Transition","TransitionCancel"),transitionend:fa("Transition","TransitionEnd")},Qr={},Q0={};he&&(Q0=document.createElement("div").style,"AnimationEvent"in window||(delete ul.animationend.animation,delete ul.animationiteration.animation,delete ul.animationstart.animation),"TransitionEvent"in window||delete ul.transitionend.transition);function Ma(t){if(Qr[t])return Qr[t];if(!ul[t])return t;var n=ul[t],e;for(e in n)if(n.hasOwnProperty(e)&&e in Q0)return Qr[t]=n[e];return t}var Z0=Ma("animationend"),W0=Ma("animationiteration"),K0=Ma("animationstart"),q1=Ma("transitionrun"),j1=Ma("transitionstart"),Y1=Ma("transitioncancel"),J0=Ma("transitionend"),F0=new Map,Do="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Do.push("scrollEnd");function kn(t,n){F0.set(t,n),_a(n,[t])}var L1=0;function pe(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Bn.identifierPrefix;var e=L1++;return t="_"+t+"t_"+e.toString(32)+"_",n.autoName=t}function Fd(t){if(t==null||typeof t=="string")return t;var n=null,e=Ul;if(e!==null)for(var a=0;a<e.length;a++){var l=t[e[a]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function Ue(t,n){return t=Fd(t),n=Fd(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var pc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Tn=[],cl=0,Bs=0;function Vc(){for(var t=cl,n=Bs=cl=0;n<t;){var e=Tn[n];Tn[n++]=null;var a=Tn[n];Tn[n++]=null;var l=Tn[n];Tn[n++]=null;var i=Tn[n];if(Tn[n++]=null,a!==null&&l!==null){var u=a.pending;u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l}i!==0&&P0(e,l,i)}}function Xc(t,n,e,a){Tn[cl++]=t,Tn[cl++]=n,Tn[cl++]=e,Tn[cl++]=a,Bs|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function ks(t,n,e,a){return Xc(t,n,e,a),vc(t)}function Ia(t,n){return Xc(t,null,null,n),vc(t)}function P0(t,n,e){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e);for(var l=!1,i=t.return;i!==null;)i.childLanes|=e,a=i.alternate,a!==null&&(a.childLanes|=e),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&n!==null&&(l=31-hn(e),t=i.hiddenUpdates,a=t[l],a===null?t[l]=[n]:a.push(n),n.lane=e|536870912),i):null}function vc(t){if(50<qi)throw qi=0,lc=null,Error(S(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var rl={};function G1(t,n,e,a){this.tag=t,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $t(t,n,e,a){return new G1(t,n,e,a)}function Hs(t){return t=t.prototype,!(!t||!t.isReactComponent)}function de(t,n){var e=t.alternate;return e===null?(e=$t(t.tag,n,t.key,t.mode),e.elementType=t.elementType,e.type=t.type,e.stateNode=t.stateNode,e.alternate=t,t.alternate=e):(e.pendingProps=n,e.type=t.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=t.flags&1206910976,e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},e.sibling=t.sibling,e.index=t.index,e.ref=t.ref,e.refCleanup=t.refCleanup,e}function $0(t,n){t.flags&=1206910978;var e=t.alternate;return e===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,t.type=e.type,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ku(t,n,e,a,l,i){var u=0;if(a=t,typeof a=="function")Hs(a)&&(u=1);else if(typeof a=="string")u=h2(t,e,$n.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(a){case yo:return t=$t(31,e,n,l),t.elementType=yo,t.lanes=i,t;case nl:return ba(e.children,l,i,n);case v0:u=8,l|=24;break;case po:return t=$t(12,e,n,l|2),t.elementType=po,t.lanes=i,t;case vo:return t=$t(13,e,n,l),t.elementType=vo,t.lanes=i,t;case go:return t=$t(19,e,n,l),t.elementType=go,t.lanes=i,t;case Og:case bo:return t=l|32,t=$t(30,e,n,t),t.elementType=bo,t.lanes=i,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Kn:u=10;break t;case g0:u=9;break t;case As:u=11;break t;case zs:u=14;break t;case Ie:u=16,a=null;break t}u=29,e=Error(S(130,t===null?"null":typeof t,"")),a=null}return n=$t(u,e,n,l),n.elementType=t,n.type=a,n.lanes=i,n}function ba(t,n,e,a){return t=$t(7,t,a,n),t.lanes=e,t}function Zr(t,n,e){return t=$t(6,t,null,n),t.lanes=e,t}function th(t){var n=$t(18,null,null,0);return n.stateNode=t,n}function Wr(t,n,e){return n=$t(4,t.children!==null?t.children:[],t.key,n),n.lanes=e,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Pd=new WeakMap;function Nn(t,n){if(typeof t=="object"&&t!==null){var e=Pd.get(t);return e!==void 0?e:(n={value:t,source:n,stack:Cd(n)},Pd.set(t,n),n)}return{value:t,source:n,stack:Cd(n)}}var ol=[],sl=0,gc=null,Ri=0,xn=[],An=0,$e=null,Fn=1,Pn="";function se(t,n){ol[sl++]=Ri,ol[sl++]=gc,gc=t,Ri=n}function nh(t,n,e){xn[An++]=Fn,xn[An++]=Pn,xn[An++]=$e,$e=t;var a=Fn;t=Pn;var l=32-hn(a)-1;a&=~(1<<l),e+=1;var i=32-hn(n)+l;if(30<i){var u=l-l%5;i=(a&(1<<u)-1).toString(32),a>>=u,l-=u,Fn=1<<32-hn(n)+l|e<<l|a,Pn=i+t}else Fn=1<<i|e<<l|a,Pn=t}function Qc(t){t.return!==null&&(se(t,1),nh(t,1,0))}function qs(t){for(;t===gc;)gc=ol[--sl],ol[sl]=null,Ri=ol[--sl],ol[sl]=null;for(;t===$e;)$e=xn[--An],xn[An]=null,Pn=xn[--An],xn[An]=null,Fn=xn[--An],xn[An]=null}function eh(t,n){xn[An++]=Fn,xn[An++]=Pn,xn[An++]=$e,Fn=n.id,Pn=n.overflow,$e=t}var Ct=null,ot=null,L=!1,Ve=null,wn=!1,_o=Error(S(519));function ta(t){var n=Error(S(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vi(Nn(n,t)),_o}function $d(t){var n=t.stateNode,e=t.type,a=t.memoizedProps;switch(n[_t]=t,n[en]=a,e){case"dialog":G("cancel",n),G("close",n);break;case"iframe":case"object":case"embed":G("load",n);break;case"video":case"audio":for(e=0;e<Wi.length;e++)G(Wi[e],n);break;case"source":G("error",n);break;case"img":case"image":case"link":G("error",n),G("load",n);break;case"details":G("toggle",n);break;case"input":G("invalid",n),_0(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":G("invalid",n);break;case"textarea":G("invalid",n),I0(n,a.value,a.defaultValue,a.children)}e=a.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||n.textContent===""+e||a.suppressHydrationWarning===!0||qp(n.textContent,e)?(a.popover!=null&&(G("beforetoggle",n),G("toggle",n)),a.onScroll!=null&&G("scroll",n),a.onScrollEnd!=null&&G("scrollend",n),a.onClick!=null&&(n.onclick=Jn),n=!0):n=!1,n||ta(t,!0)}function yc(t){for(Ct=t.return;Ct;)switch(Ct.tag){case 5:case 31:case 13:wn=!1;return;case 27:case 3:wn=!0;return;default:Ct=Ct.return}}function Ka(t){if(t!==Ct)return!1;if(!L)return yc(t),L=!0,!1;var n=t.tag,e;if((e=n!==3&&n!==27)&&((e=n===5)&&(e=t.type,e=!(e!=="form"&&e!=="button")||vs(t.type,t.memoizedProps)),e=!e),e&&ot&&ta(t),yc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));ot=Km(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));ot=Km(t)}else n===27?(n=ot,ia(t.type)?(t=Ss,Ss=null,ot=t):ot=n):ot=Ct?En(t.stateNode.nextSibling):null;return!0}function xa(){ot=Ct=null,L=!1}function Kr(){var t=Ve;return t!==null&&(Ft===null?Ft=t:Ft.push.apply(Ft,t),Ve=null),t}function Vi(t){Ve===null?Ve=[t]:Ve.push(t)}var Mo=ee(null),Ba=null,fe=null;function je(t,n,e){st(Mo,n._currentValue),n._currentValue=e}function me(t){t._currentValue=Mo.current,It(Mo)}function Ju(t,n,e){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===e)break;t=t.return}}function Io(t,n,e,a){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=l;for(var r=0;r<n.length;r++)if(c.context===n[r]){i.lanes|=e,c=i.alternate,c!==null&&(c.lanes|=e),Ju(i.return,e,t),a||(u=null);break t}i=c.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(S(341));u.lanes|=e,i=u.alternate,i!==null&&(i.lanes|=e),Ju(u,e,t),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=e,u=l.alternate,u!==null&&(u.lanes|=e),Ju(l.return,e,t),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===t){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function Aa(t,n,e,a){t=null;for(var l=n,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(S(387));if(u=u.memoizedProps,u!==null){var c=l.type;vn(l.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(l===sc.current){if(u=l.alternate,u===null)throw Error(S(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(_l):t=[_l])}l=l.return}return t!==null&&Io(n,t,e,a),n.flags|=262144,t!==null}function bc(t){for(t=t.firstContext;t!==null;){if(!vn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function za(t){Ba=t,fe=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Mt(t){return ah(Ba,t)}function _u(t,n){return Ba===null&&za(t),ah(t,n)}function ah(t,n){var e=n._currentValue;if(n={context:n,memoizedValue:e,next:null},fe===null){if(t===null)throw Error(S(308));fe=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fe=fe.next=n;return e}var R1=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(e,a){t.push(a)}};this.abort=function(){n.aborted=!0,t.forEach(function(e){return e()})}},V1=Nt.unstable_scheduleCallback,X1=Nt.unstable_NormalPriority,Ut={$$typeof:Kn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function js(){return{controller:new R1,data:new Map,refCount:0}}function cu(t){t.refCount--,t.refCount===0&&V1(X1,function(){t.controller.abort()})}function tm(t,n){if((t.pendingLanes&4194048)!==0){var e=t.transitionTypes;for(e===null&&(e=t.transitionTypes=[]),t=0;t<n.length;t++){var a=n[t];e.indexOf(a)===-1&&e.push(a)}}}var Ai=null;function Q1(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oi=null,Bo=0,Na=0,pl=null;function Z1(t,n){if(Oi===null){var e=Oi=[];Bo=0,Na=hf(),pl={status:"pending",value:void 0,then:function(a){e.push(a)}}}return Bo++,n.then(nm,nm),n}function nm(){if(--Bo===0&&(Ai=null,Oi!==null)){pl!==null&&(pl.status="fulfilled");var t=Oi;Oi=null,Na=0,pl=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function W1(t,n){var e=[],a={status:"pending",value:null,reason:null,then:function(l){e.push(l)}};return t.then(function(){a.status="fulfilled",a.value=n;for(var l=0;l<e.length;l++)(0,e[l])(n)},function(l){for(a.status="rejected",a.reason=l,l=0;l<e.length;l++)(0,e[l])(void 0)}),a}var em=I.S;I.S=function(t,n){if(Up=dn(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Z1(t,n),Ai!==null)for(var e=Ol;e!==null;)tm(e,Ai),e=e.next;if(e=t.types,e!==null){for(var a=Ol;a!==null;)tm(a,e),a=a.next;if(Na!==0){a=Ai,a===null&&(a=Ai=[]);for(var l=0;l<e.length;l++){var i=e[l];a.indexOf(i)===-1&&a.push(i)}}}em!==null&&em(t,n)};var Sa=ee(null);function Ys(){var t=Sa.current;return t!==null?t:lt.pooledCache}function Fu(t,n){n===null?st(Sa,Sa.current):st(Sa,n.pool)}function lh(){var t=Ys();return t===null?null:{parent:Ut._currentValue,pool:t}}var Hl=Error(S(460)),Ls=Error(S(474)),Zc=Error(S(542)),Sc={then:function(){}};function am(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ih(t,n,e){switch(e=t[e],e===void 0?t.push(n):e!==n&&(n.then(Jn,Jn),n=e),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,im(t),t===void 0&&!("reason"in n)?Error(S(600)):t;default:if(typeof n.status=="string")n.then(Jn,Jn);else{if(t=lt,t!==null&&100<t.shellSuspendCounter)throw Error(S(482));t=n,t.status="pending",t.then(function(a){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=a}},function(a){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,im(t),t}throw Ua=n,Hl}}function ha(t){try{var n=t._init;return n(t._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?(Ua=e,Hl):e}}var Ua=null;function lm(){if(Ua===null)throw Error(S(459));var t=Ua;return Ua=null,t}function im(t){if(t===Hl||t===Zc)throw Error(S(483))}var vl=null,Xi=0;function Mu(t){var n=Xi;return Xi+=1,vl===null&&(vl=[]),ih(vl,t,n)}function De(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Iu(t,n){throw n.$$typeof===Eg?Error(S(525)):(t=Object.prototype.toString.call(n),Error(S(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function uh(t){function n(g,h){if(t){var m=g.deletions;m===null?(g.deletions=[h],g.flags|=16):m.push(h)}}function e(g,h){if(!t)return null;for(;h!==null;)n(g,h),h=h.sibling;return null}function a(g){for(var h=new Map;g!==null;)g.key===null?h.set(g.index,g):h.set(g.key,g),g=g.sibling;return h}function l(g,h){return g=de(g,h),g.index=0,g.sibling=null,g}function i(g,h,m){return g.index=m,t?(m=g.alternate,m!==null?(m=m.index,m<h?(g.flags|=2,h):m):(g.flags|=134217730,h)):(g.flags|=1048576,h)}function u(g){return t&&g.alternate===null&&(g.flags|=134217730),g}function c(g,h,m,y){return h===null||h.tag!==6?(h=Zr(m,g.mode,y),h.return=g,h):(h=l(h,m),h.return=g,h)}function r(g,h,m,y){var A=m.type;return A===nl?(g=s(g,h,m.props.children,y,m.key),De(g,m),g):h!==null&&(h.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Ie&&ha(A)===h.type)?(h=l(h,m.props),De(h,m),h.return=g,h):(h=Ku(m.type,m.key,m.props,null,g.mode,y),De(h,m),h.return=g,h)}function o(g,h,m,y){return h===null||h.tag!==4||h.stateNode.containerInfo!==m.containerInfo||h.stateNode.implementation!==m.implementation?(h=Wr(m,g.mode,y),h.return=g,h):(h=l(h,m.children||[]),h.return=g,h)}function s(g,h,m,y,A){return h===null||h.tag!==7?(h=ba(m,g.mode,y,A),h.return=g,h):(h=l(h,m),h.return=g,h)}function p(g,h,m){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return h=Zr(""+h,g.mode,m),h.return=g,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Au:return m=Ku(h.type,h.key,h.props,null,g.mode,m),De(m,h),m.return=g,m;case Ui:return h=Wr(h,g.mode,m),h.return=g,h;case Ie:return h=ha(h),p(g,h,m)}if(Ti(h)||pi(h))return h=ba(h,g.mode,m,null),h.return=g,h;if(typeof h.then=="function")return p(g,Mu(h),m);if(h.$$typeof===Kn)return p(g,_u(g,h),m);Iu(g,h)}return null}function f(g,h,m,y){var A=h!==null?h.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return A!==null?null:c(g,h,""+m,y);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Au:return m.key===A?r(g,h,m,y):null;case Ui:return m.key===A?o(g,h,m,y):null;case Ie:return m=ha(m),f(g,h,m,y)}if(Ti(m)||pi(m))return A!==null?null:s(g,h,m,y,null);if(typeof m.then=="function")return f(g,h,Mu(m),y);if(m.$$typeof===Kn)return f(g,h,_u(g,m),y);Iu(g,m)}return null}function v(g,h,m,y,A){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return g=g.get(m)||null,c(h,g,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Au:return g=g.get(y.key===null?m:y.key)||null,r(h,g,y,A);case Ui:return g=g.get(y.key===null?m:y.key)||null,o(h,g,y,A);case Ie:return y=ha(y),v(g,h,m,y,A)}if(Ti(y)||pi(y))return g=g.get(m)||null,s(h,g,y,A,null);if(typeof y.then=="function")return v(g,h,m,Mu(y),A);if(y.$$typeof===Kn)return v(g,h,m,_u(h,y),A);Iu(h,y)}return null}function b(g,h,m,y){for(var A=null,E=null,N=h,z=h=0,C=null;N!==null&&z<m.length;z++){N.index>z?(C=N,N=null):C=N.sibling;var M=f(g,N,m[z],y);if(M===null){N===null&&(N=C);break}t&&N&&M.alternate===null&&n(g,N),h=i(M,h,z),E===null?A=M:E.sibling=M,E=M,N=C}if(z===m.length)return e(g,N),L&&se(g,z),A;if(N===null){for(;z<m.length;z++)N=p(g,m[z],y),N!==null&&(h=i(N,h,z),E===null?A=N:E.sibling=N,E=N);return L&&se(g,z),A}for(N=a(N);z<m.length;z++)C=v(N,g,z,m[z],y),C!==null&&(t&&(M=C.alternate,M!==null&&N.delete(M.key===null?z:M.key)),h=i(C,h,z),E===null?A=C:E.sibling=C,E=C);return t&&N.forEach(function(nt){return n(g,nt)}),L&&se(g,z),A}function U(g,h,m,y){if(m==null)throw Error(S(151));for(var A=null,E=null,N=h,z=h=0,C=null,M=m.next();N!==null&&!M.done;z++,M=m.next()){N.index>z?(C=N,N=null):C=N.sibling;var nt=f(g,N,M.value,y);if(nt===null){N===null&&(N=C);break}t&&N&&nt.alternate===null&&n(g,N),h=i(nt,h,z),E===null?A=nt:E.sibling=nt,E=nt,N=C}if(M.done)return e(g,N),L&&se(g,z),A;if(N===null){for(;!M.done;z++,M=m.next())M=p(g,M.value,y),M!==null&&(h=i(M,h,z),E===null?A=M:E.sibling=M,E=M);return L&&se(g,z),A}for(N=a(N);!M.done;z++,M=m.next())M=v(N,g,z,M.value,y),M!==null&&(t&&(C=M.alternate,C!==null&&N.delete(C.key===null?z:C.key)),h=i(M,h,z),E===null?A=M:E.sibling=M,E=M);return t&&N.forEach(function(yt){return n(g,yt)}),L&&se(g,z),A}function w(g,h,m,y){if(typeof m=="object"&&m!==null&&m.type===nl&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Au:t:{for(var A=m.key;h!==null;){if(h.key===A){if(A=m.type,A===nl){if(h.tag===7){e(g,h.sibling),y=l(h,m.props.children),De(y,m),y.return=g,g=y;break t}}else if(h.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Ie&&ha(A)===h.type){e(g,h.sibling),y=l(h,m.props),De(y,m),y.return=g,g=y;break t}e(g,h);break}else n(g,h);h=h.sibling}m.type===nl?(y=ba(m.props.children,g.mode,y,m.key),De(y,m),y.return=g,g=y):(y=Ku(m.type,m.key,m.props,null,g.mode,y),De(y,m),y.return=g,g=y)}return u(g);case Ui:t:{for(A=m.key;h!==null;){if(h.key===A)if(h.tag===4&&h.stateNode.containerInfo===m.containerInfo&&h.stateNode.implementation===m.implementation){e(g,h.sibling),y=l(h,m.children||[]),y.return=g,g=y;break t}else{e(g,h);break}else n(g,h);h=h.sibling}y=Wr(m,g.mode,y),y.return=g,g=y}return u(g);case Ie:return m=ha(m),w(g,h,m,y)}if(Ti(m))return b(g,h,m,y);if(pi(m)){if(A=pi(m),typeof A!="function")throw Error(S(150));return m=A.call(m),U(g,h,m,y)}if(typeof m.then=="function")return w(g,h,Mu(m),y);if(m.$$typeof===Kn)return w(g,h,_u(g,m),y);Iu(g,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,h!==null&&h.tag===6?(e(g,h.sibling),y=l(h,m),y.return=g,g=y):(e(g,h),y=Zr(m,g.mode,y),y.return=g,g=y),u(g)):e(g,h)}return function(g,h,m,y){try{Xi=0;var A=w(g,h,m,y);return vl=null,A}catch(N){if(N===Hl||N===Zc)throw N;var E=$t(29,N,null,g.mode);return E.lanes=y,E.return=g,E}}}var wa=uh(!0),ch=uh(!1),Be=!1;function Gs(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ko(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Xe(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Qe(t,n,e){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Z&2)!==0){var l=a.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),a.pending=n,n=vc(t),P0(t,null,e),n}return Xc(t,a,n,e),vc(t)}function Ci(t,n,e){if(n=n.updateQueue,n!==null&&(n=n.shared,(e&4194048)!==0)){var a=n.lanes;a&=t.pendingLanes,e|=a,n.lanes=e,A0(t,e)}}function Jr(t,n){var e=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,e===a)){var l=null,i=null;if(e=e.firstBaseUpdate,e!==null){do{var u={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,e=e.next}while(e!==null);i===null?l=i=n:i=i.next=n}else l=i=n;e={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},t.updateQueue=e;return}t=e.lastBaseUpdate,t===null?e.firstBaseUpdate=n:t.next=n,e.lastBaseUpdate=n}var Ho=!1;function Di(){if(Ho){var t=pl;if(t!==null)throw t}}function _i(t,n,e,a){Ho=!1;var l=t.updateQueue;Be=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var r=c,o=r.next;r.next=null,u===null?i=o:u.next=o,u=r;var s=t.alternate;s!==null&&(s=s.updateQueue,c=s.lastBaseUpdate,c!==u&&(c===null?s.firstBaseUpdate=o:c.next=o,s.lastBaseUpdate=r))}if(i!==null){var p=l.baseState;u=0,s=o=r=null,c=i;do{var f=c.lane&-536870913,v=f!==c.lane;if(v?(V&f)===f:(a&f)===f){f!==0&&f===Na&&(Ho=!0),s!==null&&(s=s.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var b=t,U=c;f=n;var w=e;switch(U.tag){case 1:if(b=U.payload,typeof b=="function"){p=b.call(w,p,f);break t}p=b;break t;case 3:b.flags=b.flags&-65537|128;case 0:if(b=U.payload,f=typeof b=="function"?b.call(w,p,f):b,f==null)break t;p=it({},p,f);break t;case 2:Be=!0}}f=c.callback,f!==null&&(t.flags|=64,v&&(t.flags|=8192),v=l.callbacks,v===null?l.callbacks=[f]:v.push(f))}else v={lane:f,tag:c.tag,payload:c.payload,callback:c.callback,next:null},s===null?(o=s=v,r=p):s=s.next=v,u|=f;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;v=c,c=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);s===null&&(r=p),l.baseState=r,l.firstBaseUpdate=o,l.lastBaseUpdate=s,i===null&&(l.shared.lanes=0),aa|=u,t.lanes=u,t.memoizedState=p}}function rh(t,n){if(typeof t!="function")throw Error(S(191,t));t.call(n)}function oh(t,n){var e=t.callbacks;if(e!==null)for(t.callbacks=null,t=0;t<e.length;t++)rh(e[t],n)}var na=ee(null),Uc=ee(0);function um(t,n){t=be,st(Uc,t),st(na,n),be=t|n.baseLanes}function qo(){st(Uc,be),st(na,na.current)}function Rs(){be=Uc.current,It(na),It(Uc)}var Ht=ee(null),Rt=null;function Ze(t){var n=t.alternate;st(Bt,Bt.current&1),st(Ht,t),Rt===null&&(n===null||na.current!==null||n.memoizedState!==null)&&(Rt=t)}function jo(t){st(Bt,Bt.current),st(Ht,t),Rt===null&&(Rt=t)}function sh(t){t.tag===22?(st(Bt,Bt.current),st(Ht,t),Rt===null&&(Rt=t)):We()}function We(){st(Bt,Bt.current),st(Ht,Ht.current)}function on(t){It(Ht),Rt===t&&(Rt=null),It(Bt)}var Bt=ee(0);function Qi(t,n){st(Ht,Ht.current),st(Bt,n)}function Vs(t){It(Bt),It(Ht),Rt===t&&(Rt=null)}function Tc(t){for(var n=t;n!==null;){if(n.tag===13){var e=n.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||bs(e)||yf(e)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ve=0,j=null,et=null,St=null,xc=!1,gl=!1,Ea=!1,Ac=0,Zi=0,yl=null,K1=0;function ht(){throw Error(S(321))}function Xs(t,n){if(n===null)return!1;for(var e=0;e<n.length&&e<t.length;e++)if(!vn(t[e],n[e]))return!1;return!0}function Qs(t,n,e,a,l,i){return ve=i,j=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,I.H=t===null||t.memoizedState===null?Lh:Gh,Ea=!1,i=e(a,l),Ea=!1,gl&&(i=dh(n,e,a,l)),fh(t),i}function fh(t){I.H=zc;var n=et!==null&&et.next!==null;if(ve=0,St=et=j=null,xc=!1,Zi=0,yl=null,n)throw Error(S(300));t===null||Tt||(t=t.dependencies,t!==null&&bc(t)&&(Tt=!0))}function dh(t,n,e,a){j=t;var l=0;do{if(gl&&(yl=null),Zi=0,gl=!1,25<=l)throw Error(S(301));if(l+=1,St=et=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}I.H=ay,i=n(e,a)}while(gl);return i}function J1(){var t=I.H,n=t.useState()[0];return n=typeof n.then=="function"?ru(n):n,t=t.useState()[0],(et!==null?et.memoizedState:null)!==t&&(j.flags|=1024),n}function Zs(){var t=Ac!==0;return Ac=0,t}function Ws(t,n,e){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~e}function Ks(t){if(xc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}xc=!1}ve=0,St=et=j=null,gl=!1,Zi=Ac=0,yl=null}function Wt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return St===null?j.memoizedState=St=t:St=St.next=t,St}function gt(){if(et===null){var t=j.alternate;t=t!==null?t.memoizedState:null}else t=et.next;var n=St===null?j.memoizedState:St.next;if(n!==null)St=n,et=t;else{if(t===null)throw j.alternate===null?Error(S(467)):Error(S(310));et=t,t={memoizedState:et.memoizedState,baseState:et.baseState,baseQueue:et.baseQueue,queue:et.queue,next:null},St===null?j.memoizedState=St=t:St=St.next=t}return St}function Wc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ru(t){var n=Zi;return Zi+=1,yl===null&&(yl=[]),t=ih(yl,t,n),n=j,(St===null?n.memoizedState:St.next)===null&&(n=n.alternate,I.H=n===null||n.memoizedState===null?Lh:Gh),t}function Kc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ru(t);if(t.$$typeof===Dg)return;if(t.$$typeof===Kn)return Mt(t)}throw Error(S(438,String(t)))}function Js(t){var n=null,e=j.updateQueue;if(e!==null&&(n=e.memoCache),n==null){var a=j.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),e===null&&(e=Wc(),j.updateQueue=e),e.memoCache=n,e=n.data[n.index],e===void 0)for(e=n.data[n.index]=Array(t),a=0;a<t;a++)e[a]=Cg;return n.index++,e}function ge(t,n){return typeof n=="function"?n(t):n}function Pu(t){var n=gt();return Fs(n,et,t)}function Fs(t,n,e){var a=t.queue;if(a===null)throw Error(S(311));a.lastRenderedReducer=e;var l=t.baseQueue,i=a.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}n.baseQueue=l=i,a.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{n=l.next;var c=u=null,r=null,o=n,s=!1;do{var p=o.lane&-536870913;if(p!==o.lane?(V&p)===p:(ve&p)===p){var f=o.revertLane;if(f===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),p===Na&&(s=!0);else if((ve&f)===f){o=o.next,f===Na&&(s=!0);continue}else p={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},r===null?(c=r=p,u=i):r=r.next=p,j.lanes|=f,aa|=f;p=o.action,Ea&&e(i,p),i=o.hasEagerState?o.eagerState:e(i,p)}else f={lane:p,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},r===null?(c=r=f,u=i):r=r.next=f,j.lanes|=p,aa|=p;o=o.next}while(o!==null&&o!==n);if(r===null?u=i:r.next=c,!vn(i,t.memoizedState)&&(Tt=!0,s&&(e=pl,e!==null)))throw e;t.memoizedState=i,t.baseState=u,t.baseQueue=r,a.lastRenderedState=i}return l===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function Fr(t){var n=gt(),e=n.queue;if(e===null)throw Error(S(311));e.lastRenderedReducer=t;var a=e.dispatch,l=e.pending,i=n.memoizedState;if(l!==null){e.pending=null;var u=l=l.next;do i=t(i,u.action),u=u.next;while(u!==l);vn(i,n.memoizedState)||(Tt=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),e.lastRenderedState=i}return[i,a]}function mh(t,n,e){var a=j,l=gt(),i=L;if(i){if(e===void 0)throw Error(S(407));e=e()}else e=n();var u=!vn((et||l).memoizedState,e);if(u&&(l.memoizedState=e,Tt=!0),l=l.queue,Ps(vh.bind(null,a,l,t),[t]),t=l.getSnapshot!==n||u||St!==null&&(St.memoizedState.tag&1)!==0,zl(t?9:8,{destroy:void 0},ph.bind(null,a,l,e,n),null),t){if(a.flags|=2048,lt===null)throw Error(S(349));i||(ve&127)!==0||hh(a,n,e)}return e}function hh(t,n,e){t.flags|=16384,t={getSnapshot:n,value:e},n=j.updateQueue,n===null?(n=Wc(),j.updateQueue=n,n.stores=[t]):(e=n.stores,e===null?n.stores=[t]:e.push(t))}function ph(t,n,e,a){n.value=e,n.getSnapshot=a,gh(n)&&yh(t)}function vh(t,n,e){return e(function(){gh(n)&&yh(t)})}function gh(t){var n=t.getSnapshot;t=t.value;try{var e=n();return!vn(t,e)}catch{return!0}}function yh(t){var n=Ia(t,2);n!==null&&tn(n,t,2)}function Yo(t){var n=Wt();if(typeof t=="function"){var e=t;if(t=e(),Ea){He(!0);try{e()}finally{He(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ge,lastRenderedState:t},n}function bh(t,n,e,a){return t.baseState=e,Fs(t,et,typeof a=="function"?a:ge)}function F1(t,n,e,a,l){if(Fc(t))throw Error(S(485));if(t=n.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};I.T!==null?e(!0):i.isTransition=!1,a(i),e=n.pending,e===null?(i.next=n.pending=i,Sh(n,i)):(i.next=e.next,n.pending=e.next=i)}}function Sh(t,n){var e=n.action,a=n.payload,l=t.state;if(n.isTransition){var i=I.T,u={};u.types=i!==null?i.types:null,I.T=u;try{var c=e(l,a),r=I.S;r!==null&&r(u,c),cm(t,n,c)}catch(o){Lo(t,n,o)}finally{i!==null&&u.types!==null&&(i.types=u.types),I.T=i}}else try{i=e(l,a),cm(t,n,i)}catch(o){Lo(t,n,o)}}function cm(t,n,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(a){rm(t,n,a)},function(a){return Lo(t,n,a)}):rm(t,n,e)}function rm(t,n,e){n.status="fulfilled",n.value=e,Uh(n),t.state=e,n=t.pending,n!==null&&(e=n.next,e===n?t.pending=null:(e=e.next,n.next=e,Sh(t,e)))}function Lo(t,n,e){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=e,Uh(n),n=n.next;while(n!==a)}t.action=null}function Uh(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Th(t,n){return n}function om(t,n){if(L){var e=lt.formState;if(e!==null){t:{var a=j;if(L){if(ot){n:{for(var l=ot,i=wn;l.nodeType!==8;){if(!i){l=null;break n}if(l=En(l.nextSibling),l===null){l=null;break n}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){ot=En(l.nextSibling),a=l.data==="F!";break t}}ta(a)}a=!1}a&&(n=e[0])}}return e=Wt(),e.memoizedState=e.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Th,lastRenderedState:n},e.queue=a,e=qh.bind(null,j,a),a.dispatch=e,a=Yo(!1),i=ef.bind(null,j,!1,a.queue),a=Wt(),l={state:n,dispatch:null,action:t,pending:null},a.queue=l,e=F1.bind(null,j,l,i,e),l.dispatch=e,a.memoizedState=t,[n,e,!1]}function sm(t){var n=gt();return xh(n,et,t)}function xh(t,n,e){if(n=Fs(t,n,Th)[0],t=Pu(ge)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=ru(n)}catch(u){throw u===Hl?Zc:u}else a=n;n=gt();var l=n.queue,i=l.dispatch;return e!==n.memoizedState&&(j.flags|=2048,zl(9,{destroy:void 0},P1.bind(null,l,e),null)),[a,i,t]}function P1(t,n){t.action=n}function fm(t){var n=gt(),e=et;if(e!==null)return xh(n,e,t);gt(),n=n.memoizedState,e=gt();var a=e.queue.dispatch;return e.memoizedState=t,[n,a,!1]}function zl(t,n,e,a){return t={tag:t,create:e,deps:a,inst:n,next:null},n=j.updateQueue,n===null&&(n=Wc(),j.updateQueue=n),e=n.lastEffect,e===null?n.lastEffect=t.next=t:(a=e.next,e.next=t,t.next=a,n.lastEffect=t),t}function Ah(){return gt().memoizedState}function $u(t,n,e,a){var l=Wt();j.flags|=t,l.memoizedState=zl(1|n,{destroy:void 0},e,a===void 0?null:a)}function Jc(t,n,e,a){var l=gt();a=a===void 0?null:a;var i=l.memoizedState.inst;et!==null&&a!==null&&Xs(a,et.memoizedState.deps)?l.memoizedState=zl(n,i,e,a):(j.flags|=t,l.memoizedState=zl(1|n,i,e,a))}function dm(t,n){$u(8390656,8,t,n)}function Ps(t,n){Jc(2048,8,t,n)}function $1(t){j.flags|=4;var n=j.updateQueue;if(n===null)n=Wc(),j.updateQueue=n,n.events=[t];else{var e=n.events;e===null?n.events=[t]:e.push(t)}}function zh(t){var n=gt().memoizedState;return $1({ref:n,nextImpl:t}),function(){if((Z&2)!==0)throw Error(S(440));return n.impl.apply(void 0,arguments)}}function Nh(t,n){return Jc(4,2,t,n)}function wh(t,n){return Jc(4,4,t,n)}function Eh(t,n){if(typeof n=="function"){t=t();var e=n(t);return function(){typeof e=="function"?e():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Oh(t,n,e){e=e!=null?e.concat([t]):null,Jc(4,4,Eh.bind(null,n,t),e)}function $s(){}function Ch(t,n){var e=gt();n=n===void 0?null:n;var a=e.memoizedState;return n!==null&&Xs(n,a[1])?a[0]:(e.memoizedState=[t,n],t)}function Dh(t,n){var e=gt();n=n===void 0?null:n;var a=e.memoizedState;if(n!==null&&Xs(n,a[1]))return a[0];if(a=t(),Ea){He(!0);try{t()}finally{He(!1)}}return e.memoizedState=[a,n],a}function tf(t,n,e){return e===void 0||(ve&1073741824)!==0&&(V&261930)===0?t.memoizedState=n:(t.memoizedState=e,t=xp(),j.lanes|=t,aa|=t,e)}function _h(t,n,e,a){return vn(e,n)?e:na.current!==null?(t=tf(t,e,a),vn(t,n)||(Tt=!0),t):(ve&106)===0||(ve&1073741824)!==0&&(V&261930)===0?(Tt=!0,t.memoizedState=e):(t=xp(),j.lanes|=t,aa|=t,n)}function Mh(t,n,e,a,l){var i=W.p;W.p=i!==0&&8>i?i:8;var u=I.T,c={};c.types=u!==null?u.types:null,I.T=c,ef(t,!1,n,e);try{var r=l(),o=I.S;if(o!==null&&o(c,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var s=W1(r,a);Mi(t,n,s,pn(t))}else Mi(t,n,a,pn(t))}catch(p){Mi(t,n,{then:function(){},status:"rejected",reason:p},pn())}finally{W.p=i,u!==null&&c.types!==null&&(u.types=c.types),I.T=u}}function ty(){}function Go(t,n,e,a){if(t.tag!==5)throw Error(S(476));var l=Ih(t).queue;Mh(t,l,n,ya,e===null?ty:function(){return Bh(t),e(a)})}function Ih(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ya,baseState:ya,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ge,lastRenderedState:ya},next:null};var e={};return n.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ge,lastRenderedState:e},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Bh(t){var n=Ih(t);n.next===null&&(n=t.alternate.memoizedState),Mi(t,n.next.queue,{},pn())}function nf(){return Mt(_l)}function kh(){return gt().memoizedState}function Hh(){return gt().memoizedState}function ny(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var e=pn();t=Xe(e);var a=Qe(n,t,e);a!==null&&(tn(a,n,e),Ci(a,n,e)),n={cache:js()},t.payload=n;return}n=n.return}}function ey(t,n,e){var a=pn();e={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},Fc(t)?jh(n,e):(e=ks(t,n,e,a),e!==null&&(tn(e,t,a),Yh(e,n,a)))}function qh(t,n,e){var a=pn();Mi(t,n,e,a)}function Mi(t,n,e,a){var l={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(Fc(t))jh(n,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var u=n.lastRenderedState,c=i(u,e);if(l.hasEagerState=!0,l.eagerState=c,vn(c,u))return Xc(t,n,l,0),lt===null&&Vc(),!1}catch{}if(e=ks(t,n,l,a),e!==null)return tn(e,t,a),Yh(e,n,a),!0}return!1}function ef(t,n,e,a){if(a={lane:2,revertLane:hf(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Fc(t)){if(n)throw Error(S(479))}else n=ks(t,e,a,2),n!==null&&tn(n,t,2)}function Fc(t){var n=t.alternate;return t===j||n!==null&&n===j}function jh(t,n){gl=xc=!0;var e=t.pending;e===null?n.next=n:(n.next=e.next,e.next=n),t.pending=n}function Yh(t,n,e){if((e&4194048)!==0){var a=n.lanes;a&=t.pendingLanes,e|=a,n.lanes=e,A0(t,e)}}var zc={readContext:Mt,use:Kc,useCallback:ht,useContext:ht,useEffect:ht,useImperativeHandle:ht,useLayoutEffect:ht,useInsertionEffect:ht,useMemo:ht,useReducer:ht,useRef:ht,useState:ht,useDebugValue:ht,useDeferredValue:ht,useTransition:ht,useSyncExternalStore:ht,useId:ht,useHostTransitionStatus:ht,useFormState:ht,useActionState:ht,useOptimistic:ht,useMemoCache:ht,useCacheRefresh:ht,useEffectEvent:ht},Lh={readContext:Mt,use:Kc,useCallback:function(t,n){return Wt().memoizedState=[t,n===void 0?null:n],t},useContext:Mt,useEffect:dm,useImperativeHandle:function(t,n,e){e=e!=null?e.concat([t]):null,$u(4194308,4,Eh.bind(null,n,t),e)},useLayoutEffect:function(t,n){return $u(4194308,4,t,n)},useInsertionEffect:function(t,n){$u(4,2,t,n)},useMemo:function(t,n){var e=Wt();n=n===void 0?null:n;var a=t();if(Ea){He(!0);try{t()}finally{He(!1)}}return e.memoizedState=[a,n],a},useReducer:function(t,n,e){var a=Wt();if(e!==void 0){var l=e(n);if(Ea){He(!0);try{e(n)}finally{He(!1)}}}else l=n;return a.memoizedState=a.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},a.queue=t,t=t.dispatch=ey.bind(null,j,t),[a.memoizedState,t]},useRef:function(t){var n=Wt();return t={current:t},n.memoizedState=t},useState:function(t){t=Yo(t);var n=t.queue,e=qh.bind(null,j,n);return n.dispatch=e,[t.memoizedState,e]},useDebugValue:$s,useDeferredValue:function(t,n){var e=Wt();return tf(e,t,n)},useTransition:function(){var t=Yo(!1);return t=Mh.bind(null,j,t.queue,!0,!1),Wt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,e){var a=j,l=Wt();if(L){if(e===void 0)throw Error(S(407));e=e()}else{if(e=n(),lt===null)throw Error(S(349));(V&127)!==0||hh(a,n,e)}l.memoizedState=e;var i={value:e,getSnapshot:n};return l.queue=i,dm(vh.bind(null,a,i,t),[t]),a.flags|=2048,zl(9,{destroy:void 0},ph.bind(null,a,i,e,n),null),e},useId:function(){var t=Wt(),n=lt.identifierPrefix;if(L){var e=Pn,a=Fn;e=(a&~(1<<32-hn(a)-1)).toString(32)+e,n="_"+n+"R_"+e,e=Ac++,0<e&&(n+="H"+e.toString(32)),n+="_"}else e=K1++,n="_"+n+"r_"+e.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:nf,useFormState:om,useActionState:om,useOptimistic:function(t){var n=Wt();n.memoizedState=n.baseState=t;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=e,n=ef.bind(null,j,!0,e),e.dispatch=n,[t,n]},useMemoCache:Js,useCacheRefresh:function(){return Wt().memoizedState=ny.bind(null,j)},useEffectEvent:function(t){var n=Wt(),e={impl:t};return n.memoizedState=e,function(){if((Z&2)!==0)throw Error(S(440));return e.impl.apply(void 0,arguments)}}},Gh={readContext:Mt,use:Kc,useCallback:Ch,useContext:Mt,useEffect:Ps,useImperativeHandle:Oh,useInsertionEffect:Nh,useLayoutEffect:wh,useMemo:Dh,useReducer:Pu,useRef:Ah,useState:function(){return Pu(ge)},useDebugValue:$s,useDeferredValue:function(t,n){var e=gt();return _h(e,et.memoizedState,t,n)},useTransition:function(){var t=Pu(ge)[0],n=gt().memoizedState;return[typeof t=="boolean"?t:ru(t),n]},useSyncExternalStore:mh,useId:kh,useHostTransitionStatus:nf,useFormState:sm,useActionState:sm,useOptimistic:function(t,n){var e=gt();return bh(e,et,t,n)},useMemoCache:Js,useCacheRefresh:Hh,useEffectEvent:zh},ay={readContext:Mt,use:Kc,useCallback:Ch,useContext:Mt,useEffect:Ps,useImperativeHandle:Oh,useInsertionEffect:Nh,useLayoutEffect:wh,useMemo:Dh,useReducer:Fr,useRef:Ah,useState:function(){return Fr(ge)},useDebugValue:$s,useDeferredValue:function(t,n){var e=gt();return et===null?tf(e,t,n):_h(e,et.memoizedState,t,n)},useTransition:function(){var t=Fr(ge)[0],n=gt().memoizedState;return[typeof t=="boolean"?t:ru(t),n]},useSyncExternalStore:mh,useId:kh,useHostTransitionStatus:nf,useFormState:fm,useActionState:fm,useOptimistic:function(t,n){var e=gt();return et!==null?bh(e,et,t,n):(e.baseState=t,[t,e.queue.dispatch])},useMemoCache:Js,useCacheRefresh:Hh,useEffectEvent:zh};function Pr(t,n,e,a){n=t.memoizedState,e=e(a,n),e=e==null?n:it({},n,e),t.memoizedState=e,t.lanes===0&&(t.updateQueue.baseState=e)}var Ro={enqueueSetState:function(t,n,e){t=t._reactInternals;var a=pn(),l=Xe(a);l.payload=n,e!=null&&(l.callback=e),n=Qe(t,l,a),n!==null&&(tn(n,t,a),Ci(n,t,a))},enqueueReplaceState:function(t,n,e){t=t._reactInternals;var a=pn(),l=Xe(a);l.tag=1,l.payload=n,e!=null&&(l.callback=e),n=Qe(t,l,a),n!==null&&(tn(n,t,a),Ci(n,t,a))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var e=pn(),a=Xe(e);a.tag=2,n!=null&&(a.callback=n),n=Qe(t,a,e),n!==null&&(tn(n,t,e),Ci(n,t,e))}};function mm(t,n,e,a,l,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,i,u):n.prototype&&n.prototype.isPureReactComponent?!Gi(e,a)||!Gi(l,i):!0}function hm(t,n,e,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(e,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(e,a),n.state!==t&&Ro.enqueueReplaceState(n,n.state,null)}function Oa(t,n){var e=n;if("ref"in n){e={};for(var a in n)a!=="ref"&&(e[a]=n[a])}if(t=t.defaultProps){e===n&&(e=it({},e));for(var l in t)e[l]===void 0&&(e[l]=t[l])}return e}function Rh(t){pc(t)}function Vh(t){console.error(t)}function Xh(t){pc(t)}function Nc(t,n){try{var e=t.onUncaughtError;e(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function pm(t,n,e){try{var a=t.onCaughtError;a(e.value,{componentStack:e.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Vo(t,n,e){return e=Xe(e),e.tag=3,e.payload={element:null},e.callback=function(){Nc(t,n)},e}function Qh(t){return t=Xe(t),t.tag=3,t}function Zh(t,n,e,a){var l=e.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;t.payload=function(){return l(i)},t.callback=function(){pm(n,e,a)}}var u=e.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){pm(n,e,a),typeof l!="function"&&(Ke===null?Ke=new Set([this]):Ke.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function ly(t,n,e,a,l){if(e.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=e.alternate,n!==null&&Aa(n,e,l,!0),e=Ht.current,e!==null){switch(e.tag){case 31:case 13:case 19:return Rt===null?Ic():e.alternate===null&&pt===0&&(pt=3),e.flags&=-257,e.flags|=65536,e.lanes=l,a===Sc?e.flags|=16384:(n=e.updateQueue,n===null?e.updateQueue=new Set([a]):n.add(a),io(t,a,l)),!1;case 22:return e.flags|=65536,a===Sc?e.flags|=16384:(n=e.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},e.updateQueue=n):(e=n.retryQueue,e===null?n.retryQueue=new Set([a]):e.add(a)),io(t,a,l)),!1}throw Error(S(435,e.tag))}return io(t,a,l),Ic(),!1}if(L)return n=Ht.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,a!==_o&&(t=Error(S(422),{cause:a}),Vi(Nn(t,e)))):(a!==_o&&(n=Error(S(423),{cause:a}),Vi(Nn(n,e))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,a=Nn(a,e),l=Vo(t.stateNode,a,l),Jr(t,l),pt!==4&&(pt=2)),!1;var i=Error(S(520),{cause:a});if(i=Nn(i,e),Hi===null?Hi=[i]:Hi.push(i),pt!==4&&(pt=2),n===null)return!0;a=Nn(a,e),e=n;do{switch(e.tag){case 3:return e.flags|=65536,t=l&-l,e.lanes|=t,t=Vo(e.stateNode,a,t),Jr(e,t),!1;case 1:if(n=e.type,i=e.stateNode,(e.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Ke===null||!Ke.has(i))))return e.flags|=65536,l&=-l,e.lanes|=l,l=Qh(l),Zh(l,t,e,a),Jr(e,l),!1;break;case 22:if(e.memoizedState!==null)return e.flags|=65536,!1}e=e.return}while(e!==null);return!1}var af=Error(S(461)),Tt=!1;function At(t,n,e,a){n.child=t===null?ch(n,null,e,a):wa(n,t.child,e,a)}function vm(t,n,e,a,l){e=e.render;var i=n.ref;if("ref"in a){var u={};for(var c in a)c!=="ref"&&(u[c]=a[c])}else u=a;return za(n),a=Qs(t,n,e,u,i,l),c=Zs(),t!==null&&!Tt?(Ws(t,n,l),ye(t,n,l)):(L&&c&&Qc(n),n.flags|=1,At(t,n,a,l),n.child)}function gm(t,n,e,a,l){if(t===null){var i=e.type;return typeof i=="function"&&!Hs(i)&&i.defaultProps===void 0&&e.compare===null?(n.tag=15,n.type=i,Wh(t,n,i,a,l)):(t=Ku(e.type,null,a,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(i=t.child,!uf(t,l)){var u=i.memoizedProps;if(e=e.compare,e=e!==null?e:Gi,e(u,a)&&t.ref===n.ref)return ye(t,n,l)}return n.flags|=1,t=de(i,a),t.ref=n.ref,t.return=n,n.child=t}function Wh(t,n,e,a,l){if(t!==null){var i=t.memoizedProps;if(Gi(i,a)&&t.ref===n.ref)if(Tt=!1,n.pendingProps=a=i,uf(t,l))(t.flags&131072)!==0&&(Tt=!0);else return n.lanes=t.lanes,ye(t,n,l)}return Xo(t,n,e,a,l)}function Kh(t,n,e,a){var l=a.children,i=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(i=i!==null?i.baseLanes|e:e,t!==null){for(a=n.child=t.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,n.child=null;return ym(t,n,i,e,a)}if((e&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Fu(n,i!==null?i.cachePool:null),i!==null?um(n,i):qo(),sh(n);else return a=n.lanes=536870912,ym(t,n,i!==null?i.baseLanes|e:e,e,a)}else i!==null?(Fu(n,i.cachePool),um(n,i),We(),n.memoizedState=null):(t!==null&&Fu(n,null),qo(),We());return At(t,n,l,e),n.child}function Ii(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function ym(t,n,e,a,l){var i=Ys();return i=i===null?null:{parent:Ut._currentValue,pool:i},n.memoizedState={baseLanes:e,cachePool:i},t!==null&&Fu(n,null),qo(),sh(n),t!==null&&Aa(t,n,a,!0),n.childLanes=l,null}function tc(t,n){return n=Pc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function bm(t,n,e){return wa(n,t.child,null,e),t=tc(n,n.pendingProps),t.flags|=2,on(n),n.memoizedState=null,t}function iy(t,n,e){var a=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(L){if(a.mode==="hidden")return t=tc(n,a),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ii(null,t);if(jo(n),(t=ot)?(t=Kp(t,wn),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:$e!==null?{id:Fn,overflow:Pn}:null,retryLane:536870912,hydrationErrors:null},e=th(t),e.return=n,n.child=e,Ct=n,ot=null)):t=null,t===null)throw ta(n);return n.lanes=536870912,null}return tc(n,a)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(jo(n),l)if(n.flags&256)n.flags&=-257,n=bm(t,n,e);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(S(558));else if(Tt||Aa(t,n,e,!1),l=(e&t.childLanes)!==0,Tt||l){if(na.current===null){if(a=lt,a!==null&&(u=z0(a,e),u!==0&&u!==i.retryLane))throw i.retryLane=u,Ia(t,u),tn(a,t,u),af;Ic()}n=bm(t,n,e)}else t=i.treeContext,ot=En(u.nextSibling),Ct=n,L=!0,Ve=null,wn=!1,t!==null&&eh(n,t),n=tc(n,a),n.flags|=134221824;return n}return t=de(t.child,{mode:a.mode,children:a.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Fa(t,n){var e=n.ref;if(e===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error(S(284));(t===null||t.ref!==e)&&(n.flags|=4194816)}}function Xo(t,n,e,a,l){return za(n),e=Qs(t,n,e,a,void 0,l),a=Zs(),t!==null&&!Tt?(Ws(t,n,l),ye(t,n,l)):(L&&a&&Qc(n),n.flags|=1,At(t,n,e,l),n.child)}function Sm(t,n,e,a,l,i){return za(n),n.updateQueue=null,e=dh(n,a,e,l),fh(t),a=Zs(),t!==null&&!Tt?(Ws(t,n,i),ye(t,n,i)):(L&&a&&Qc(n),n.flags|=1,At(t,n,e,i),n.child)}function Um(t,n,e,a,l){if(za(n),n.stateNode===null){var i=rl,u=e.contextType;typeof u=="object"&&u!==null&&(i=Mt(u)),i=new e(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ro,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},Gs(n),u=e.contextType,i.context=typeof u=="object"&&u!==null?Mt(u):rl,i.state=n.memoizedState,u=e.getDerivedStateFromProps,typeof u=="function"&&(Pr(n,e,u,a),i.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Ro.enqueueReplaceState(i,i.state,null),_i(n,a,i,l),Di(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(t===null){i=n.stateNode;var c=n.memoizedProps,r=Oa(e,c);i.props=r;var o=i.context,s=e.contextType;u=rl,typeof s=="object"&&s!==null&&(u=Mt(s));var p=e.getDerivedStateFromProps;s=typeof p=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=n.pendingProps!==c,s||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||o!==u)&&hm(n,i,a,u),Be=!1;var f=n.memoizedState;i.state=f,_i(n,a,i,l),Di(),o=n.memoizedState,c||f!==o||Be?(typeof p=="function"&&(Pr(n,e,p,a),o=n.memoizedState),(r=Be||mm(n,e,r,a,f,o,u))?(s||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=o),i.props=a,i.state=o,i.context=u,a=r):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,ko(t,n),u=n.memoizedProps,s=Oa(e,u),i.props=s,p=n.pendingProps,f=i.context,o=e.contextType,r=rl,typeof o=="object"&&o!==null&&(r=Mt(o)),c=e.getDerivedStateFromProps,(o=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==p||f!==r)&&hm(n,i,a,r),Be=!1,f=n.memoizedState,i.state=f,_i(n,a,i,l),Di();var v=n.memoizedState;u!==p||f!==v||Be||t!==null&&t.dependencies!==null&&bc(t.dependencies)?(typeof c=="function"&&(Pr(n,e,c,a),v=n.memoizedState),(s=Be||mm(n,e,s,a,f,v,r)||t!==null&&t.dependencies!==null&&bc(t.dependencies))?(o||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,v,r),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,v,r)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=v),i.props=a,i.state=v,i.context=r,a=s):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(n.flags|=1024),a=!1)}return i=a,Fa(t,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,e=a&&typeof e.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,t!==null&&a?(n.child=wa(n,t.child,null,l),n.child=wa(n,null,e,l)):At(t,n,e,l),n.memoizedState=i.state,t=n.child):t=ye(t,n,l),t}function Tm(t,n,e,a){return xa(),n.flags|=256,At(t,n,e,a),n.child}var Qo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zo(t){return{baseLanes:t,cachePool:lh()}}function Wo(t,n,e){return t=t!==null?t.childLanes&~e:0,n&&(t|=fn),t}function Jh(t,n,e){var a=n.pendingProps,l=!1,i=(n.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(Bt.current&2)!==0),u&&(l=!0,n.flags&=-129),u=(n.flags&32)!==0,n.flags&=-33,t===null){if(L){if(l?Ze(n):We(),(t=ot)?(t=Kp(t,wn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:$e!==null?{id:Fn,overflow:Pn}:null,retryLane:536870912,hydrationErrors:null},e=th(t),e.return=n,n.child=e,Ct=n,ot=null)):t=null,t===null)throw ta(n);return yf(t)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,l?(We(),l=n.mode,i=Pc({mode:"hidden",children:i},l),a=ba(a,l,e,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=Zo(e),a.childLanes=Wo(t,u,e),n.memoizedState=Qo,Ii(null,a)):(Ze(n),lf(n,i))}var c=t.memoizedState;if(c!==null){var r=c.dehydrated;if(r!==null)return uy(t,n,i,u,a,r,c,e)}return l?(We(),l=a.fallback,i=n.mode,c=t.child,r=c.sibling,a=de(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,r!==null?l=de(r,l):(l=ba(l,i,e,null),l.flags|=2),l.return=n,a.return=n,a.sibling=l,n.child=a,Ii(null,a),a=n.child,l=t.child.memoizedState,l===null?l=Zo(e):(i=l.cachePool,i!==null?(c=Ut._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=lh(),l={baseLanes:l.baseLanes|e,cachePool:i}),a.memoizedState=l,a.childLanes=Wo(t,u,e),n.memoizedState=Qo,Ii(t.child,a)):(Ze(n),e=t.child,t=e.sibling,e=de(e,{mode:"visible",children:a.children}),e.return=n,e.sibling=null,t!==null&&(u=n.deletions,u===null?(n.deletions=[t],n.flags|=16):u.push(t)),n.child=e,n.memoizedState=null,e)}function lf(t,n){return n=Pc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Pc(t,n){return t=$t(22,t,null,n),t.lanes=0,t}function Bu(t,n,e){return wa(n,t.child,null,e),t=lf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function uy(t,n,e,a,l,i,u,c){if(e)return n.flags&256?(Ze(n),n.flags&=-257,Bu(t,n,c)):n.memoizedState!==null?(We(),n.child=t.child,n.flags|=128,null):(We(),i=l.fallback,u=n.mode,l=Pc({mode:"visible",children:l.children},u),i=ba(i,u,c,null),i.flags|=2,l.return=n,i.return=n,l.sibling=i,n.child=l,wa(n,t.child,null,c),l=n.child,l.memoizedState=Zo(c),l.childLanes=Wo(t,a,c),n.memoizedState=Qo,Ii(null,l));if(Ze(n),yf(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var r=a.dgst;return a=r,a!==""&&(l=Error(S(419)),l.stack="",l.digest=a,Vi({value:l,source:null,stack:null})),Bu(t,n,c)}if(Tt||Aa(t,n,c,!1),a=(c&t.childLanes)!==0,Tt||a){if(na.current!==null)return Bu(t,n,c);if(a=lt,a!==null&&(l=z0(a,c),l!==0&&l!==u.retryLane))throw u.retryLane=l,Ia(t,l),tn(a,t,l),af;return bs(i)||Ic(),Bu(t,n,c)}return bs(i)?(n.flags|=192,n.child=t.child,null):(t=u.treeContext,ot=En(i.nextSibling),Ct=n,L=!0,Ve=null,wn=!1,t!==null&&eh(n,t),n=lf(n,l.children),n.flags|=134221824,n)}function xm(t,n,e){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),Ju(t.return,n,e)}function Am(t){for(var n=null;t!==null;){var e=t.alternate;e!==null&&Tc(e)===null&&(n=t),t=t.sibling}return n}function ku(t,n,e,a,l,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:e,tailMode:l,treeForkCount:i}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=e,u.tailMode=l,u.treeForkCount=i)}function $r(t){var n=t.child;for(t.child=null;n!==null;){var e=n.sibling;n.sibling=t.child,t.child=n,n=e}}function Ko(t,n,e){var a=n.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var u=Bt.current;if(n.flags&128)return Qi(n,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,n.flags|=128):u&=1,Qi(n,u),l==="backwards"&&t!==null?($r(t),At(t,n,a,e),$r(t)):At(t,n,a,e),a=L?Ri:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&xm(t,e,n);else if(t.tag===19)xm(t,e,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":e=Am(n.child),e===null?(l=n.child,n.child=null):(l=e.sibling,e.sibling=null,$r(n)),ku(n,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(e=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Tc(t)===null){n.child=l;break}t=l.sibling,l.sibling=e,e=l,l=t}ku(n,!0,e,null,i,a);break;case"together":ku(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:e=Am(n.child),e===null?(l=n.child,n.child=null):(l=e.sibling,e.sibling=null),ku(n,!1,l,e,i,a)}return n.child}function zm(t,n,e){var a=n.pendingProps;return je(n,n.type,a.value),At(t,n,a.children,e),n.child}function ye(t,n,e){if(t!==null&&(n.dependencies=t.dependencies),aa|=n.lanes,(e&n.childLanes)===0)if(t!==null){if(Aa(t,n,e,!1),(e&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(S(153));if(n.child!==null){for(t=n.child,e=de(t,t.pendingProps),n.child=e,e.return=n;t.sibling!==null;)t=t.sibling,e=e.sibling=de(t,t.pendingProps),e.return=n;e.sibling=null}return n.child}function uf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&bc(t)))}function cy(t,n,e){switch(n.tag){case 3:fc(n,n.stateNode.containerInfo),je(n,Ut,t.memoizedState.cache),xa();break;case 27:case 5:To(n);break;case 4:fc(n,n.stateNode.containerInfo);break;case 10:je(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,jo(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ze(n),n.flags|=128,null;a=Aa(t,n,e,!1);var l=n.child.childLanes;return a||(e&l)!==0?Jh(t,n,e):(Ze(n),t=ye(t,n,e),t!==null?t.sibling:null)}Ze(n);break;case 19:if(n.flags&128)return Ko(t,n,e);if(l=(t.flags&128)!==0,a=(e&n.childLanes)!==0,a||(Aa(t,n,e,!1),a=(e&n.childLanes)!==0),l){if(a)return Ko(t,n,e);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Qi(n,Bt.current),a)break;return null;case 22:return n.lanes=0,Kh(t,n,e,n.pendingProps);case 24:je(n,Ut,t.memoizedState.cache)}return ye(t,n,e)}function Fh(t,n,e){if(t!==null)if(t.memoizedProps!==n.pendingProps)Tt=!0;else{if(!uf(t,e)&&(n.flags&128)===0)return Tt=!1,cy(t,n,e);Tt=(t.flags&131072)!==0}else Tt=!1,L&&(n.flags&1048576)!==0&&nh(n,Ri,n.index);switch(n.lanes=0,n.tag){case 16:t:{var a=n.pendingProps;if(t=ha(n.elementType),n.type=t,typeof t=="function")Hs(t)?(a=Oa(t,a),n.tag=1,n=Um(null,n,t,a,e)):(n.tag=0,n=Xo(null,n,t,a,e));else{if(t!=null){var l=t.$$typeof;if(l===As){n.tag=11,n=vm(null,n,t,a,e);break t}else if(l===zs){n.tag=14,n=gm(null,n,t,a,e);break t}else if(l===Kn){n.tag=10,n.type=t,n=zm(null,n,e);break t}}throw n=So(t)||t,Error(S(306,n,""))}}return n;case 0:return Xo(t,n,n.type,n.pendingProps,e);case 1:return a=n.type,l=Oa(a,n.pendingProps),Um(t,n,a,l,e);case 3:t:{if(fc(n,n.stateNode.containerInfo),t===null)throw Error(S(387));a=n.pendingProps;var i=n.memoizedState;l=i.element,ko(t,n),_i(n,a,null,e);var u=n.memoizedState;if(a=u.cache,je(n,Ut,a),a!==i.cache&&Io(n,[Ut],e,!0),Di(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=Tm(t,n,a,e);break t}else if(a!==l){l=Nn(Error(S(424)),n),Vi(l),n=Tm(t,n,a,e);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,ot=En(t.firstChild),Ct=n,L=!0,Ve=null,wn=!0,e=ch(n,null,a,e),n.child=e;e;)e.flags=e.flags&-3|134221824,e=e.sibling;else{if(xa(),a===l){n=ye(t,n,e);break t}At(t,n,a,e)}n=n.child}return n;case 26:return Fa(t,n),t===null?(e=Pm(n.type,null,n.pendingProps,null))?n.memoizedState=e:L||(n.stateNode=Yp(n.type,n.pendingProps,Re.current,n)):n.memoizedState=Pm(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return To(n),t===null&&L&&(a=n.stateNode=Jp(n.type,n.pendingProps,Re.current),Ct=n,wn=!0,l=ot,ia(n.type)?(Ss=l,ot=En(a.firstChild)):ot=l),At(t,n,n.pendingProps.children,e),Fa(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&L&&((l=a=ot)&&(a=$y(a,n.type,n.pendingProps,wn),a!==null?(n.stateNode=a,Ct=n,ot=En(a.firstChild),wn=!1,l=!0):l=!1),l||ta(n)),To(n),l=n.type,i=n.pendingProps,u=t!==null?t.memoizedProps:null,a=i.children,vs(l,i)?a=null:u!==null&&vs(l,u)&&(n.flags|=32),n.memoizedState!==null&&(l=Qs(t,n,J1,null,null,e),_l._currentValue=l),Fa(t,n),At(t,n,a,e),n.child;case 6:return t===null&&L&&((t=e=ot)&&(e=t2(e,n.pendingProps,wn),e!==null?(n.stateNode=e,Ct=n,ot=null,t=!0):t=!1),t||ta(n)),null;case 13:return Jh(t,n,e);case 4:return fc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=wa(n,null,a,e):At(t,n,a,e),n.child;case 11:return vm(t,n,n.type,n.pendingProps,e);case 7:return a=n.pendingProps,Fa(t,n),At(t,n,a,e),n.child;case 8:return At(t,n,n.pendingProps.children,e),n.child;case 12:return At(t,n,n.pendingProps.children,e),n.child;case 10:return zm(t,n,e);case 9:return l=n.type._context,a=n.pendingProps.children,za(n),l=Mt(l),a=a(l),n.flags|=1,At(t,n,a,e),n.child;case 14:return gm(t,n,n.type,n.pendingProps,e);case 15:return Wh(t,n,n.type,n.pendingProps,e);case 19:return Ko(t,n,e);case 31:return iy(t,n,e);case 22:return Kh(t,n,e,n.pendingProps);case 24:return za(n),a=Mt(Ut),t===null?(l=Ys(),l===null&&(l=lt,i=js(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=e),l=i),n.memoizedState={parent:a,cache:l},Gs(n),je(n,Ut,l)):((t.lanes&e)!==0&&(ko(t,n),_i(n,null,null,e),Di()),l=t.memoizedState,i=n.memoizedState,l.parent!==a?(l={parent:a,cache:a},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),je(n,Ut,a)):(a=i.cache,je(n,Ut,a),a!==l.cache&&Io(n,[Ut],e,!0))),At(t,n,n.pendingProps.children,e),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=t===null?18882560:18874368:L&&Qc(n),t!==null&&t.memoizedProps.name!==a.name?n.flags|=4194816:Fa(t,n),At(t,n,a.children,e),n.child;case 29:throw n.pendingProps}throw Error(S(156,n.tag))}function oe(t){t.flags|=4}function to(t,n,e,a,l){var i;if((i=(t.mode&32)!==0)&&(i=e===null?n0(n,a):n0(n,a)&&(a.src!==e.src||a.srcSet!==e.srcSet)),i){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Np())t.flags|=8192;else throw Ua=Sc,Ls}else t.flags&=-16777217}function Nm(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!tv(n))if(Np())t.flags|=8192;else throw Ua=Sc,Ls}function Hu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?T0():536870912,t.lanes|=n,Nl|=n)}function gi(t,n){if(!L)switch(t.tailMode){case"visible":break;case"collapsed":for(var e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null;break;default:for(n=t.tail,e=null;n!==null;)n.alternate!==null&&(e=n),n=n.sibling;e===null?t.tail=null:e.sibling=null}}function rt(t){var n=t.alternate!==null&&t.alternate.child===t.child,e=0,a=0;if(n)for(var l=t.child;l!==null;)e|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)e|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=a,t.childLanes=e,n}function ry(t,n,e){var a=n.pendingProps;switch(qs(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rt(n),null;case 1:return rt(n),null;case 3:return e=n.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),me(Ut),Tl(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(t===null||t.child===null)&&(Ka(n)?oe(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Kr())),rt(n),null;case 26:var l=n.type,i=n.memoizedState;return t===null?(oe(n),i!==null?(rt(n),Nm(n,i)):(rt(n),to(n,l,null,a,e))):i?i!==t.memoizedState?(oe(n),rt(n),Nm(n,i)):(rt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==a&&oe(n),rt(n),to(n,l,t,a,e)),null;case 27:if(dc(n),e=Re.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==a&&oe(n);else{if(!a){if(n.stateNode===null)throw Error(S(166));return rt(n),n.subtreeFlags&=-33554433,null}t=$n.current,Ka(n)?$d(n,t):(t=Jp(l,a,e),n.stateNode=t,oe(n))}return rt(n),n.subtreeFlags&=-33554433,null;case 5:if(dc(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==a&&oe(n);else{if(!a){if(n.stateNode===null)throw Error(S(166));return rt(n),n.subtreeFlags&=-33554433,null}if(i=$n.current,Ka(n))$d(n,i);else{var u=Ji(Re.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(l,{is:a.is}):u.createElement(l)}}i[_t]=n,i[en]=a;t:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break t;for(;u.sibling===null;){if(u.return===null||u.return===n)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=i;t:switch(kt(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&oe(n)}}return rt(n),n.subtreeFlags&=-33554433,to(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,e),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==a&&oe(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(S(166));if(t=Re.current,Ka(n)){if(t=n.stateNode,e=n.memoizedProps,a=null,l=Ct,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}t[_t]=n,t=!!(t.nodeValue===e||a!==null&&a.suppressHydrationWarning===!0||qp(t.nodeValue,e)),t||ta(n,!0)}else t=Ji(t).createTextNode(a),t[_t]=n,n.stateNode=t}return rt(n),null;case 31:if(e=n.memoizedState,t===null||t.memoizedState!==null){if(a=Ka(n),e!==null){if(t===null){if(!a)throw Error(S(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(557));t[_t]=n}else xa(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;rt(n),t=!1}else e=Kr(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=e),t=!0;if(!t)return n.flags&256?(on(n),n):(on(n),null);if((n.flags&128)!==0)throw Error(S(558))}return rt(n),null;case 13:if(a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Ka(n),a!==null&&a.dehydrated!==null){if(t===null){if(!l)throw Error(S(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(S(317));l[_t]=n}else xa(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;rt(n),l=!1}else l=Kr(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(on(n),n):(on(n),null)}return on(n),(n.flags&128)!==0?(n.lanes=e,n):(e=a!==null,t=t!==null&&t.memoizedState!==null,e&&(a=n.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),e!==t&&e&&(n.child.flags|=8192),Hu(n,n.updateQueue),rt(n),null);case 4:return Tl(),t===null&&pf(n.stateNode.containerInfo),n.flags|=67108864,rt(n),null;case 10:return me(n.type),rt(n),null;case 19:if(Vs(n),a=n.memoizedState,a===null)return rt(n),null;if(l=(n.flags&128)!==0,i=a.rendering,i===null)if(l)gi(a,!1);else{if(pt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(i=Tc(t),i!==null){for(n.flags|=128,gi(a,!1),t=i.updateQueue,n.updateQueue=t,Hu(n,t),n.subtreeFlags=0,t=e,e=n.child;e!==null;)$0(e,t),e=e.sibling;return Qi(n,Bt.current&1|2),L&&se(n,a.treeForkCount),n.child}t=t.sibling}a.tail!==null&&dn()>_c&&(n.flags|=128,l=!0,gi(a,!1),n.lanes=4194304)}else{if(!l)if(t=Tc(i),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Hu(n,t),gi(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!L)return rt(n),null}else 2*dn()-a.renderingStartTime>_c&&e!==536870912&&(n.flags|=128,l=!0,gi(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(t=a.last,t!==null?t.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){t=a.tail;t:{for(e=t;e!==null;){if(e.alternate!==null){e=!1;break t}e=e.sibling}e=!0}return a.rendering=t,a.tail=t.sibling,a.renderingStartTime=dn(),t.sibling=null,i=Bt.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!e||L?Qi(n,i):(e=i,st(Ht,n),st(Bt,e),Rt===null&&(Rt=n)),L&&se(n,a.treeForkCount),t}return rt(n),null;case 22:case 23:return on(n),Rs(),a=n.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(e&536870912)!==0&&(n.flags&128)===0&&(rt(n),n.subtreeFlags&6&&(n.flags|=8192)):rt(n),e=n.updateQueue,e!==null&&Hu(n,e.retryQueue),e=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==e&&(n.flags|=2048),t!==null&&It(Sa),null;case 24:return e=null,t!==null&&(e=t.memoizedState.cache),n.memoizedState.cache!==e&&(n.flags|=2048),me(Ut),rt(n),null;case 25:return null;case 30:return n.flags|=33554432,rt(n),null}throw Error(S(156,n.tag))}function oy(t,n){switch(qs(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return me(Ut),Tl(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return dc(n),null;case 31:if(n.memoizedState!==null){if(on(n),n.alternate===null)throw Error(S(340));xa()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(on(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(S(340));xa()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Vs(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return Tl(),null;case 10:return me(n.type),null;case 22:case 23:return on(n),Rs(),t!==null&&It(Sa),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return me(Ut),null;case 25:return null;default:return null}}function Ph(t,n){switch(qs(n),n.tag){case 3:me(Ut),Tl();break;case 26:case 27:case 5:dc(n);break;case 4:Tl();break;case 31:n.memoizedState!==null&&on(n);break;case 13:on(n);break;case 19:Vs(n);break;case 10:me(n.type);break;case 22:case 23:on(n),Rs(),t!==null&&It(Sa);break;case 24:me(Ut)}}function ou(t,n){try{var e=n.updateQueue,a=e!==null?e.lastEffect:null;if(a!==null){var l=a.next;e=l;do{if((e.tag&t)===t){a=void 0;var i=e.create,u=e.inst;a=i(),u.destroy=a}e=e.next}while(e!==l)}}catch(c){tt(n,n.return,c)}}function ea(t,n,e){try{var a=n.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&t)===t){var u=a.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,l=n;var r=e,o=c;try{o()}catch(s){tt(l,r,s)}}}a=a.next}while(a!==i)}}catch(s){tt(n,n.return,s)}}function $h(t){var n=t.updateQueue;if(n!==null){var e=t.stateNode;try{oh(n,e)}catch(a){tt(t,t.return,a)}}}function tp(t,n,e){e.props=Oa(t.type,t.memoizedProps),e.state=t.memoizedState;try{e.componentWillUnmount()}catch(a){tt(t,n,a)}}function Zn(t,n){try{var e=t.ref;if(e!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:var l=t.stateNode,i=pe(t.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Vp(i)),a=l.ref;break;case 7:if(t.stateNode===null){var u=new gn(t);nn(t.child,!1,Fy,u,void 0,void 0),t.stateNode=u}a=t.stateNode;break;default:a=t.stateNode}typeof e=="function"?t.refCleanup=e(a):e.current=a}}catch(c){tt(t,n,c)}}function Dt(t,n){var e=t.ref,a=t.refCleanup;if(e!==null)if(typeof a=="function")try{a()}catch(l){tt(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(l){tt(t,n,l)}else e.current=null}function wc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var e=0;e<n.length;e++)Wp(t.stateNode,n[e])}function wm(t){for(var n=t.return;n!==null&&(rf(n)&&Wp(t.stateNode,n.stateNode),!cf(n));)n=n.return}function Bi(t){for(var n=t.return;n!==null&&(rf(n)&&Py(t.stateNode,n.stateNode),!cf(n));)n=n.return}function cf(t){return t.tag===5||t.tag===3||t.tag===27}function rf(t){return t&&t.tag===7&&t.stateNode!==null}function Jo(t){var n=t.type,e=t.memoizedProps,a=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":e.autoFocus&&a.focus();break t;case"img":e.src?a.src=e.src:e.srcSet&&(a.srcset=e.srcSet)}}catch(l){tt(t,t.return,l)}}function no(t,n,e){try{var a=t.stateNode;My(a,t.type,e,n),a[en]=n}catch(l){tt(t,t.return,l)}}function np(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ia(t.type)||t.tag===4}function eo(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||np(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ia(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Fo(t,n,e,a){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(l,n):(n=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.appendChild(l),e=e._reactRootContainer,e!=null||n.onclick!==null||(n.onclick=Jn)),wc(t,a),Q=!0;else if(l!==4&&(l===27&&(wc(t,a),a=null,ia(t.type)&&(e=t.stateNode,n=null)),t=t.child,t!==null))for(Fo(t,n,e,a),t=t.sibling;t!==null;)Fo(t,n,e,a),t=t.sibling}function Ec(t,n,e,a){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?e.insertBefore(l,n):e.appendChild(l),wc(t,a),Q=!0;else if(l!==4&&(l===27&&(wc(t,a),a=null,ia(t.type)&&(e=t.stateNode)),t=t.child,t!==null))for(Ec(t,n,e,a),t=t.sibling;t!==null;)Ec(t,n,e,a),t=t.sibling}function ep(t){var n=t.stateNode,e=t.memoizedProps;try{for(var a=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);kt(n,a,e),n[_t]=t,n[en]=e}catch(i){tt(t,t.return,i)}}var Oc=!1,sn=null;function Em(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Oc=!0)}var Wn=null;function Om(){var t=Wn;return Wn=null,t}var Pt=0;function ql(t,n,e,a,l){return Pt=0,ap(t.child,n,e,a,l)}function ap(t,n,e,a,l){for(var i=!1;t!==null;){if(t.tag===5){var u=t.stateNode;if(a!==null){var c=gs(u);a.push(c),c.view&&(i=!0)}else i||gs(u).view&&(i=!0);Oc=!0,Lp(u,Pt===0?n:n+"_"+Pt,e),Pt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||ap(t.child,n,e,a,l)&&(i=!0));t=t.sibling}return i}function ne(t,n){for(;t!==null;)t.tag===5?Gp(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ne(t.child,n)),t=t.sibling}function nc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(nc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(S(544));var e=n.name;n=Ue(n.default,n.share),n!=="none"&&(ql(t,e,n,null,!1)||ne(t.child,!1))}t=t.sibling}}function Po(t,n){if(t.tag===30){var e=t.stateNode,a=t.memoizedProps,l=pe(a,e),i=Ue(a.default,e.paired?a.share:a.enter);i!=="none"?ql(t,l,i,null,!1)?(nc(t),e.paired||n||wl(t,a.onEnter)):ne(t.child,!1):nc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Po(t,n),t=t.sibling;else nc(t)}function $o(t){if(sn!==null&&sn.size!==0){var n=sn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.memoizedProps,a=e.name;if(a!=null&&a!=="auto"){var l=n.get(a);if(l!==void 0){var i=Ue(e.default,e.share);if(i!=="none"&&(ql(t,a,i,null,!1)?(i=t.stateNode,l.paired=i,i.paired=l,wl(t,e.onShare)):ne(t.child,!1)),n.delete(a),n.size===0)break}}}$o(t)}t=t.sibling}}}function ts(t){if(t.tag===30){var n=t.memoizedProps,e=pe(n,t.stateNode),a=sn!==null?sn.get(e):void 0,l=Ue(n.default,a!==void 0?n.share:n.exit);l!=="none"&&(ql(t,e,l,null,!1)?a!==void 0?(l=t.stateNode,a.paired=l,l.paired=a,sn.delete(e),wl(t,n.onShare)):wl(t,n.onExit):ne(t.child,!1)),sn!==null&&$o(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ts(t),t=t.sibling;else sn!==null&&$o(t)}function lp(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,e=pe(n,t.stateNode);n=Ue(n.default,n.update),t.flags&=-5,n!=="none"&&ql(t,e,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&lp(t);t=t.sibling}}function ns(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ne(t.child,!1))}ns(t)}t=t.sibling}}function ec(t){if(t.tag===30)t.stateNode.paired=null,ne(t.child,!1),ns(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ec(t),t=t.sibling;else ns(t)}function ip(t){for(t=t.child;t!==null;)t.tag===30?ne(t.child,!1):(t.subtreeFlags&33554432)!==0&&ip(t),t=t.sibling}function of(t,n,e,a,l,i,u){for(var c=!1;n!==null;){if(n.tag===5){var r=n.stateNode;if(i!==null&&Pt<i.length){var o=i[Pt],s=gs(r);(o.view||s.view)&&(c=!0);var p;if(p=(t.flags&4)===0)if(s.clip)p=!0;else{p=o.rect;var f=s.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(t.flags|=4),s.abs?s=!o.abs:(o=o.rect,s=s.rect,s=o.height!==s.height||o.width!==s.width),s&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Lp(r,Pt===0?e:e+"_"+Pt,l),c&&(t.flags&4)!==0||(Wn===null&&(Wn=[]),Wn.push(r,Pt===0?a:a+"_"+Pt,n.memoizedProps)),Pt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&u?t.flags|=n.flags&32:of(t,n.child,e,a,l,i,u)&&(c=!0));n=n.sibling}return c}function up(t,n){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=t.stateNode,l=pe(e,a),i=Ue(e.default,e.update);if(n){a=a.clones;var u=a===null?null:a.map(jy)}else u=t.memoizedState,t.memoizedState=null;a=t;var c=t.child;Pt=0,l=of(a,c,l,l,i,u,!1),(t.flags&4)!==0&&l&&(n||wl(t,e.onUpdate))}else(t.subtreeFlags&33554432)!==0&&up(t,n);t=t.sibling}}var wt=!1,J=!1,Vn=!1,ao=!1,Cm=typeof WeakSet=="function"?WeakSet:Set,Et=null,Xn=!1,zi=!1,Cc=!1,es=!1;function sy(t,n,e){if(t=t.containerInfo,hs=Ml,t=X0(t),Is(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break t}var c=0,r=-1,o=-1,s=0,p=0,f=t,v=null;n:for(;;){for(var b;f!==a||i!==0&&f.nodeType!==3||(r=c+i),f!==u||l!==0&&f.nodeType!==3||(o=c+l),f.nodeType===3&&(c+=f.nodeValue.length),(b=f.firstChild)!==null;)v=f,f=b;for(;;){if(f===t)break n;if(v===a&&++s===i&&(r=c),v===u&&++p===l&&(o=c),(b=f.nextSibling)!==null)break;f=v,v=f.parentNode}f=b}a=r===-1||o===-1?null:{start:r,end:o}}else a=null}a=a||{start:0,end:0}}else a=null;for(ps={focusedElem:t,selectionRange:a},Ml=!1,e=(e&335544064)===e,Et=n,n=e?9270:1024;Et!==null;){if(t=Et,e&&(a=t.deletions,a!==null))for(i=0;i<a.length;i++)e&&ts(a[i]);if(t.alternate===null&&(t.flags&2)!==0)e&&Em(t),qu(e);else{if(t.tag===22){if(a=t.alternate,t.memoizedState!==null){a!==null&&a.memoizedState===null&&e&&ts(a),qu(e);continue}else if(a!==null&&a.memoizedState!==null){e&&Em(t),qu(e);continue}}a=t.child,(t.subtreeFlags&n)!==0&&a!==null?(a.return=t,Et=a):(e&&lp(t),qu(e))}}sn=null}function qu(t){for(;Et!==null;){var n=Et,e=t,a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){e=void 0,l=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var u=Oa(n.type,l);e=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(c){tt(n,n.return,c)}}break;case 3:if((l&1024)!==0){if(a=n.stateNode.containerInfo,e=a.nodeType,e===9)ys(a);else if(e===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":ys(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:e&&a!==null&&(e=pe(a.memoizedProps,a.stateNode),l=n.memoizedProps,l=Ue(l.default,l.update),l!=="none"&&ql(a,e,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(S(163))}if(a=n.sibling,a!==null){a.return=n.return,Et=a;break}Et=n.return}}function cp(t,n,e){var a=e.flags;switch(e.tag){case 0:case 11:case 15:Qn(t,e),a&4&&ou(5,e);break;case 1:if(Qn(t,e),a&4)if(t=e.stateNode,n===null)try{t.componentDidMount()}catch(u){tt(e,e.return,u)}else{var l=Oa(e.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(u){tt(e,e.return,u)}}a&64&&$h(e),a&512&&Zn(e,e.return);break;case 3:if(Qn(t,e),a&64&&(t=e.updateQueue,t!==null)){if(n=null,e.child!==null)switch(e.child.tag){case 27:case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}try{oh(t,n)}catch(u){tt(e,e.return,u)}}break;case 27:n===null&&a&4&&ep(e);case 26:case 5:Qn(t,e),n===null&&a&4&&Jo(e),a&512&&Zn(e,e.return);break;case 12:Qn(t,e);break;case 31:Qn(t,e),a&4&&fp(t,e);break;case 13:Qn(t,e),a&4&&dp(t,e),a&64&&(t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(e=Ty.bind(null,e),n2(t,e))));break;case 22:if(a=e.memoizedState!==null||wt,!a){var i=n!==null&&n.memoizedState!==null||J;n=wt,l=J,wt=a,(J=i)&&!l?(a=2,(e.subtreeFlags&8772)!==0&&(a|=1),_n(t,e,a)):Qn(t,e),wt=n,J=l}break;case 30:Qn(t,e),a&512&&Zn(e,e.return);break;case 7:a&512&&Zn(e,e.return);default:Qn(t,e)}}function as(t,n){for(t=t.child;t!==null;)rp(t,n),t=t.sibling}function rp(t,n){switch(t.tag){case 5:case 26:try{var e=t.stateNode;if(n){var a=e.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=t.stateNode,i=t.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(r){tt(t,t.return,r)}ls(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Q=!0}catch(r){tt(t,t.return,r)}break;case 18:try{var c=t.stateNode;n?Qm(c,!0):Qm(t.stateNode,!1)}catch(r){tt(t,t.return,r)}break;case 22:case 23:t.memoizedState===null&&as(t,n);break;default:as(t,n)}}function ls(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var e=t,a=n;switch(e.tag){case 4:rp(e,a);break t;case 22:e.memoizedState===null&&ls(e,a);break t;default:ls(e,a)}}t=t.sibling}}function op(t){var n=t.alternate;n!==null&&(t.alternate=null,op(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Yc(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var dt=null,Jt=!1;function Dn(t,n,e){for(e=e.child;e!==null;)sp(t,n,e),e=e.sibling}function sp(t,n,e){if(mn&&typeof mn.onCommitFiberUnmount=="function")try{mn.onCommitFiberUnmount(eu,e)}catch{}switch(e.tag){case 26:J||Dt(e,n),Dn(t,n,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&!J&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:J||Dt(e,n),Bi(e);var a=dt,l=Jt;ia(e.type)&&(dt=e.stateNode,Jt=!1),Dn(t,n,e),Fp(e.stateNode,e.type,e.memoizedProps),dt=a,Jt=l;break;case 5:J||Dt(e,n),Bi(e);case 6:if(e.tag===6&&Bi(e),a=dt,l=Jt,dt=null,Dn(t,n,e),dt=a,Jt=l,dt!==null)if(Jt)try{(dt.nodeType===9?dt.body:dt.nodeName==="HTML"?dt.ownerDocument.body:dt).removeChild(e.stateNode),Q=!0}catch(i){tt(e,n,i)}else try{dt.removeChild(e.stateNode),Q=!0}catch(i){tt(e,n,i)}break;case 18:dt!==null&&(Jt?(t=dt,Xm(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.stateNode),Il(t)):Xm(dt,e.stateNode));break;case 4:a=dt,l=Jt,dt=e.stateNode.containerInfo,Jt=!0,Dn(t,n,e),dt=a,Jt=l;break;case 0:case 11:case 14:case 15:ea(2,e,n),J||ea(4,e,n),Dn(t,n,e);break;case 1:J||(Dt(e,n),a=e.stateNode,typeof a.componentWillUnmount=="function"&&tp(e,n,a)),Dn(t,n,e);break;case 21:Dn(t,n,e);break;case 22:J=(a=J)||e.memoizedState!==null,Dn(t,n,e),J=a;break;case 30:Dt(e,n),Dn(t,n,e);break;case 7:J||Dt(e,n),Dn(t,n,e);break;default:Dn(t,n,e)}}function fp(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Il(t)}catch(e){tt(n,n.return,e)}}}function dp(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Il(t)}catch(e){tt(n,n.return,e)}}function fy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Cm),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Cm),n;default:throw Error(S(435,t.tag))}}function ju(t,n){var e=fy(t);n.forEach(function(a){if(!e.has(a)){e.add(a);var l=xy.bind(null,t,a);a.then(l,l)}})}function Qt(t,n,e){var a=n.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],u=t,c=n,r=c;t:for(;r!==null;){switch(r.tag){case 27:if(ia(r.type)){dt=r.stateNode,Jt=!1;break t}break;case 5:dt=r.stateNode,Jt=!1;break t;case 3:case 4:dt=r.stateNode.containerInfo,Jt=!0;break t}r=r.return}if(dt===null)throw Error(S(160));sp(u,c,i),dt=null,Jt=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)mp(n,t,e),n=n.sibling}var Mn=null;function mp(t,n,e){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=t.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}Qt(n,t,e),Zt(t),l&4&&(ea(3,t,t.return),ou(3,t),ea(5,t,t.return));break;case 1:Qt(n,t,e),Zt(t),l&512&&(J||a===null||Dt(a,a.return)),l&64&&wt&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(e=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=e===null?n:e.concat(n))));break;case 26:if(i=Mn,Qt(n,t,e),Zt(t),l&512&&(J||a===null||Dt(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,e=t.memoizedState,a===null)if(e===null)if(t.stateNode===null)if(wt)t.stateNode=Yp(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,e=t.memoizedProps,l=i.ownerDocument||i;n:switch(n){case"title":a=l.getElementsByTagName("title")[0],(!a||a[iu]||a[_t]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(n),l.head.insertBefore(a,l.querySelector("head > title"))),kt(a,n,e),a[_t]=t,Ot(a),n=a;break t;case"link":if(i=t0("link","href",l).get(n+(e.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&a.getAttribute("rel")===(e.rel==null?null:e.rel)&&a.getAttribute("title")===(e.title==null?null:e.title)&&a.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){i.splice(u,1);break n}}a=l.createElement(n),kt(a,n,e),l.head.appendChild(a);break;case"meta":if(i=t0("meta","content",l).get(n+(e.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(e.content==null?null:""+e.content)&&a.getAttribute("name")===(e.name==null?null:e.name)&&a.getAttribute("property")===(e.property==null?null:e.property)&&a.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&a.getAttribute("charset")===(e.charSet==null?null:e.charSet)){i.splice(u,1);break n}}a=l.createElement(n),kt(a,n,e),l.head.appendChild(a);break;default:throw Error(S(468,n))}a[_t]=t,Ot(a),n=a}t.stateNode=n}else wt||Us(i,t.type,t.stateNode);else t.stateNode=$m(i,e,t.memoizedProps);else l!==e?(l===null?(n=a.stateNode,n===null||J||n.parentNode.removeChild(n)):l.count--,e===null?wt||Us(i,t.type,t.stateNode):$m(i,e,t.memoizedProps)):e===null&&t.stateNode!==null&&no(t,t.memoizedProps,a.memoizedProps);break;case 27:Qt(n,t,e),Zt(t),l&512&&(J||a===null||Dt(a,a.return)),a!==null&&l&4&&no(t,t.memoizedProps,a.memoizedProps);break;case 5:if(i=Vn,Vn=!1,Qt(n,t,e),Vn=i,Zt(t),l&512&&(J||a===null||Dt(a,a.return)),t.flags&32){n=t.stateNode;try{Al(n,""),Q=!0}catch(s){tt(t,t.return,s)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,no(t,n,a!==null?a.memoizedProps:n)),l&1024&&(ao=!0);break;case 6:if(Qt(n,t,e),Zt(t),l&4){if(t.stateNode===null)throw Error(S(162));n=t.memoizedProps,e=t.stateNode;try{e.nodeValue=n,Q=!0}catch(s){tt(t,t.return,s)}}break;case 3:if(Q=!1,uc=null,i=Mn,Mn=Fi(n.containerInfo),Qt(n,t,e),Mn=i,Zt(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Il(n.containerInfo)}catch(s){tt(t,t.return,s)}ao&&(ao=!1,hp(t)),Q=!1;break;case 4:l=Vn,Vn=wt,a=kd(),i=Mn,Mn=Fi(t.stateNode.containerInfo),Qt(n,t,e),Zt(t),Mn=i,Q&&zi&&(Cc=!0),Q=a,Vn=l;break;case 12:Qt(n,t,e),Zt(t);break;case 31:Qt(n,t,e),Zt(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ju(t,n)));break;case 13:Qt(n,t,e),Zt(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&($c=dn()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ju(t,n)));break;case 22:i=t.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var c=wt,r=J,o=Vn;wt=c||i,Vn=o||i,J=r||u,Qt(n,t,e),J=r,Vn=o,wt=c,Zt(t),l&8192&&(n=t.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||u||wt||J||(n=u||J,e=wt,a=J,wt=i||wt,J=n,Me(t,2),wt=e,J=a),!i&&Vn||as(t,i)),l&4&&(n=t.updateQueue,n!==null&&(e=n.retryQueue,e!==null&&(n.retryQueue=null,ju(t,e))));break;case 19:Qt(n,t,e),Zt(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ju(t,n)));break;case 30:l&512&&(J||a===null||Dt(a,a.return)),l=kd(),i=zi,u=(e&335544064)===e,c=t.memoizedProps,zi=u&&Ue(c.default,c.update)!=="none",Qt(n,t,e),Zt(t),u&&a!==null&&Q&&(t.flags|=4),zi=i,Q=l;break;case 21:break;case 7:l&512&&(J||a===null||Dt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=t);default:Qt(n,t,e),Zt(t)}}function Zt(t){var n=t.flags;if(n&2){try{for(var e,a=t.return;a!==null;){if(np(a)){e=a;break}a=a.return}a=null;for(var l=t.return;l!==null;){if(rf(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(cf(l))break;l=l.return}var u=a;if(e==null)throw Error(S(160));switch(e.tag){case 27:var c=e.stateNode,r=eo(t);Ec(t,r,c,u);break;case 5:var o=e.stateNode;e.flags&32&&(Al(o,""),e.flags&=-33);var s=eo(t);Ec(t,s,o,u);break;case 3:case 4:var p=e.stateNode.containerInfo,f=eo(t);Fo(t,f,p,u);break;default:throw Error(S(161))}}catch(v){tt(t,t.return,v)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function hp(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;hp(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ml=!0,n.reset(),Ml=!1),t=t.sibling}}function Ja(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)pp(n,t),n=n.sibling;else up(n,!1)}function pp(t,n){var e=t.alternate;if(e===null)Po(t,!1);else switch(t.tag){case 3:if(es=Xn=!1,Om(),Ja(n,t),!Xn&&!Cc){if(t=Wn,t!==null)for(var a=0;a<t.length;a+=3){e=t[a];var l=t[a+1];Gp(e,t[a+2]),e=e.ownerDocument.documentElement,e!==null&&e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),es=!0}Wn=null;break;case 5:Ja(n,t);break;case 4:a=Xn,Xn=!1,Ja(n,t),Xn&&(Cc=!0),Xn=a;break;case 22:t.memoizedState===null&&(e.memoizedState!==null?Po(t,!1):Ja(n,t));break;case 30:a=Xn,l=Om(),Xn=!1,Ja(n,t),Xn&&(t.flags|=4);var i=t.memoizedProps,u=t.stateNode;n=pe(i,u),u=pe(e.memoizedProps,u);var c=Ue(i.default,i.update);c==="none"?n=!1:(i=e.memoizedState,e.memoizedState=null,e=t.child,Pt=0,n=of(t,e,n,u,c,i,!0),Pt!==(i===null?0:i.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(wl(t,t.memoizedProps.onUpdate),Wn=l):l!==null&&(l.push.apply(l,Wn),Wn=l),Xn=(t.flags&32)!==0?!0:a;break;default:Ja(n,t)}}function Qn(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)cp(t,n.alternate,n),n=n.sibling}function Me(t,n){for(t=t.child;t!==null;){var e=t,a=n;switch(e.tag){case 0:case 11:case 14:case 15:ea(4,e,e.return),Me(e,a);break;case 1:Dt(e,e.return);var l=e.stateNode;typeof l.componentWillUnmount=="function"&&tp(e,e.return,l),Me(e,a);break;case 27:(a&2)!==0&&Fp(e.stateNode,e.type,e.memoizedProps);case 5:Dt(e,e.return),e.tag!==5&&e.tag!==27||Bi(e),Me(e,a);break;case 6:Bi(e);break;case 26:Dt(e,e.return),l=e.stateNode,e.memoizedState!==null||l===null||J||l.parentNode.removeChild(l),Me(e,a);break;case 22:e.memoizedState===null&&Me(e,a);break;case 30:Dt(e,e.return),Me(e,a);break;case 7:Dt(e,e.return);default:Me(e,a)}t=t.sibling}}function _n(t,n,e){for(e=(n.subtreeFlags&8772)!==0?e:e&-2,n=n.child;n!==null;){var a=n.alternate,l=t,i=n,u=i.flags,c=(e&1)!==0;switch(i.tag){case 0:case 11:case 15:_n(l,i,e),ou(4,i);break;case 1:if(_n(l,i,e),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(s){tt(a,a.return,s)}if(a=i,l=a.updateQueue,l!==null){var r=a.stateNode;try{var o=l.shared.hiddenCallbacks;if(o!==null)for(l.shared.hiddenCallbacks=null,l=0;l<o.length;l++)rh(o[l],r)}catch(s){tt(a,a.return,s)}}c&&u&64&&$h(i),Zn(i,i.return);break;case 27:(e&2)!==0&&ep(i);case 5:i.tag!==5&&i.tag!==27||wm(i),_n(l,i,e),c&&a===null&&u&4&&Jo(i),Zn(i,i.return);break;case 6:wm(i);break;case 26:r=i.stateNode,i.memoizedState!==null||r===null||wt||Us(Fi(r.ownerDocument),i.type,r),_n(l,i,e),c&&a===null&&u&4&&Jo(i),Zn(i,i.return);break;case 12:_n(l,i,e);break;case 31:_n(l,i,e),c&&u&4&&fp(l,i);break;case 13:_n(l,i,e),c&&u&4&&dp(l,i);break;case 22:i.memoizedState===null&&_n(l,i,e),Zn(i,i.return);break;case 30:_n(l,i,e),Zn(i,i.return);break;case 7:Zn(i,i.return);default:_n(l,i,e)}n=n.sibling}}function sf(t,n){var e=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==e&&(t!=null&&t.refCount++,e!=null&&cu(e))}function ff(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&cu(t))}function Un(t,n,e,a){var l=(e&335544064)===e;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)vp(t,n,e,a),n=n.sibling;else l&&ip(n)}function vp(t,n,e,a){var l=(e&335544064)===e;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&ec(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:Un(t,n,e,a),i&2048&&ou(9,n);break;case 1:Un(t,n,e,a);break;case 3:Un(t,n,e,a),l&&es&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&cu(i)));break;case 12:if(i&2048){Un(t,n,e,a),i=n.stateNode;try{var u=n.memoizedProps,c=u.id,r=u.onPostCommit;typeof r=="function"&&r(c,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(o){tt(n,n.return,o)}}else Un(t,n,e,a);break;case 31:Un(t,n,e,a);break;case 13:Un(t,n,e,a);break;case 23:break;case 22:u=n.stateNode,c=n.alternate,n.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&ec(c),u._visibility&2?Un(t,n,e,a):ki(t,n)):(l&&c!==null&&c.memoizedState!==null&&ec(n),u._visibility&2?Un(t,n,e,a):(u._visibility|=2,Pa(t,n,e,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&sf(c,n);break;case 24:Un(t,n,e,a),i&2048&&ff(n.alternate,n);break;case 30:l&&(i=n.alternate,i!==null&&(ne(i.child,!0),ne(n.child,!0))),Un(t,n,e,a);break;default:Un(t,n,e,a)}}function Pa(t,n,e,a,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=t,u=n,c=e,r=a,o=u.flags;switch(u.tag){case 0:case 11:case 15:Pa(i,u,c,r,l),ou(8,u);break;case 23:break;case 22:var s=u.stateNode;u.memoizedState!==null?s._visibility&2?Pa(i,u,c,r,l):ki(i,u):(s._visibility|=2,Pa(i,u,c,r,l)),l&&o&2048&&sf(u.alternate,u);break;case 24:Pa(i,u,c,r,l),l&&o&2048&&ff(u.alternate,u);break;default:Pa(i,u,c,r,l)}n=n.sibling}}function ki(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var e=t,a=n,l=a.flags;switch(a.tag){case 22:ki(e,a),l&2048&&sf(a.alternate,a);break;case 24:ki(e,a),l&2048&&ff(a.alternate,a);break;default:ki(e,a)}n=n.sibling}}var pa=8192;function da(t,n,e){if(t.subtreeFlags&pa)for(t=t.child;t!==null;)gp(t,n,e),t=t.sibling}function gp(t,n,e){switch(t.tag){case 26:da(t,n,e),t.flags&pa&&(t.memoizedState!==null?p2(e,Mn,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&e0(e,t)));break;case 5:da(t,n,e),t.flags&pa&&(t=t.stateNode,(n&335544128)===n&&e0(e,t));break;case 3:case 4:var a=Mn;Mn=Fi(t.stateNode.containerInfo),da(t,n,e),Mn=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=pa,pa=16777216,da(t,n,e),pa=a):da(t,n,e));break;case 30:if((t.flags&pa)!==0&&(a=t.memoizedProps.name,a!=null&&a!=="auto")){var l=t.stateNode;l.paired=null,sn===null&&(sn=new Map),sn.set(a,l)}da(t,n,e);break;default:da(t,n,e)}}function yp(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function yi(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var e=0;e<n.length;e++){var a=n[e];Et=a,Sp(a,t)}yp(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)bp(t),t=t.sibling}function bp(t){switch(t.tag){case 0:case 11:case 15:yi(t),t.flags&2048&&ea(9,t,t.return);break;case 3:yi(t);break;case 12:yi(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,ac(t)):yi(t);break;default:yi(t)}}function ac(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var e=0;e<n.length;e++){var a=n[e];Et=a,Sp(a,t)}yp(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ea(8,n,n.return),ac(n);break;case 22:e=n.stateNode,e._visibility&2&&(e._visibility&=-3,ac(n));break;default:ac(n)}t=t.sibling}}function Sp(t,n){for(;Et!==null;){var e=Et;switch(e.tag){case 0:case 11:case 15:ea(8,e,n);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var a=e.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:cu(e.memoizedState.cache)}if(a=e.child,a!==null)a.return=e,Et=a;else t:for(e=t;Et!==null;){a=Et;var l=a.sibling,i=a.return;if(op(a),a===e){Et=null;break t}if(l!==null){l.return=i,Et=l;break t}Et=i}}}var dy={getCacheForType:function(t){var n=Mt(Ut),e=n.data.get(t);return e===void 0&&(e=t(),n.data.set(t,e)),e},cacheSignal:function(){return Mt(Ut).controller.signal}},my=typeof WeakMap=="function"?WeakMap:Map,Z=0,lt=null,R=null,V=0,P=0,cn=null,Ye=!1,jl=!1,df=!1,be=0,pt=0,aa=0,Ta=0,Dc=0,fn=0,Nl=0,Hi=null,Ft=null,is=!1,$c=0,Up=0,_c=1/0,Mc=null,Ke=null,mt=0,Bn=null,Ca=null,te=0,us=0,cs=null,Tp=null,bl=null,Sl=null,Ul=null,qi=0,lc=null;function pn(){return(Z&2)!==0&&V!==0?V&-V:I.T!==null?hf():N0()}function xp(){if(fn===0)if((V&536870912)===0||L){var t=Nu;Nu<<=1,(Nu&3932160)===0&&(Nu=262144),fn=t}else fn=536870912;return t=Ht.current,t!==null&&(t.flags|=32),fn}function wl(t,n){if(n!=null){var e=t.stateNode,a=e.ref;a===null&&(a=e.ref=Vp(pe(t.memoizedProps,e))),Sl===null&&(Sl=[]),Sl.push(n.bind(null,a))}}function tn(t,n,e){(t===lt&&(P===2||P===9)||t.cancelPendingCommit!==null)&&(El(t,0),Le(t,V,fn,!1)),lu(t,e),((Z&2)===0||t!==lt)&&(t===lt&&((Z&2)===0&&(Ta|=e),pt===4&&Le(t,V,fn,!1)),ae(t))}function Ap(t,n,e){if((Z&6)!==0)throw Error(S(327));var a=!e&&(n&127)===0&&(n&t.expiredLanes)===0||au(t,n),l=a?vy(t,n):lo(t,n,!0),i=a;do{if(l===0){jl&&!a&&Le(t,n,0,!1);break}else{if(e=t.current.alternate,i&&!hy(e)){l=lo(t,n,!1),i=!1;continue}if(l===2){if(i=n,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){n=u;t:{var c=t;l=Hi;var r=c.current.memoizedState.isDehydrated;if(r&&(El(c,u).flags|=256),u=lo(c,u,!1),u!==2&&u!==6){if(df&&!r){c.errorRecoveryDisabledLanes|=i,Ta|=i,l=4;break t}i=Ft,Ft=l,i!==null&&(Ft===null?Ft=i:Ft.push.apply(Ft,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){El(t,0),Le(t,n,0,!0);break}t:{switch(a=t,i=l,i){case 0:case 1:throw Error(S(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Le(a,n,fn,!Ye);break t;case 2:Ft=null;break;case 3:case 5:break;default:throw Error(S(329))}if((n&62914560)===n&&(l=$c+300-dn(),10<l)){if(Le(a,n,fn,!Ye),jc(a,0,!0)!==0)break t;te=n,a.timeoutHandle=vf(Dm.bind(null,a,e,Ft,Mc,is,n,fn,Ta,Nl,Ye,i,"Throttled",-0,0),l);break t}Dm(a,e,Ft,Mc,is,n,fn,Ta,Nl,Ye,i,null,-0,0)}}break}while(!0);ae(t)}function Dm(t,n,e,a,l,i,u,c,r,o,s,p,f,v){t.timeoutHandle=-1;var b=n.subtreeFlags,U=(i&335544064)===i;if(p=null,(U||b&8192||(b&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Jn},sn=null,gp(n,i,p),U&&(b=p,U=t.containerInfo,U=(U.nodeType===9?U:U.ownerDocument).__reactViewTransition,U!=null&&(b.count++,b.waitingForViewTransition=!0,b=Pi.bind(b),U.finished.then(b,b))),b=(i&62914560)===i?$c-dn():(i&4194048)===i?Up-dn():0,b=v2(p,b),b!==null)){te=i,t.cancelPendingCommit=b(Mm.bind(null,t,n,i,e,a,l,u,c,r,o,s,p,null,f,v)),Le(t,i,u,!o);return}Mm(t,n,i,e,a,l,u,c,r,o,s,p)}function hy(t){for(var n=t;;){var e=n.tag;if((e===0||e===11||e===15)&&n.flags&16384&&(e=n.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var a=0;a<e.length;a++){var l=e[a],i=l.getSnapshot;l=l.value;try{if(!vn(i(),l))return!1}catch{return!1}}if(e=n.child,n.subtreeFlags&16384&&e!==null)e.return=n,n=e;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Le(t,n,e,a){n=U0(t,n),n&=~Dc,n&=~Ta,t.suspendedLanes|=n,t.pingedLanes&=~n,a&&(t.warmLanes|=n),a=t.expirationTimes;for(var l=n;0<l;){var i=31-hn(l),u=1<<i;a[i]=-1,l&=~u}e!==0&&x0(t,e,n)}function tr(){return(Z&6)===0?(su(0,!1),!1):!0}function mf(){if(R!==null){if(P===0)var t=R.return;else t=R,fe=Ba=null,Ks(t),vl=null,Xi=0,t=R;for(;t!==null;)Ph(t.alternate,t),t=t.return;R=null}}function El(t,n){var e=t.timeoutHandle;return e!==-1&&(t.timeoutHandle=-1,ky(e)),e=t.cancelPendingCommit,e!==null&&(t.cancelPendingCommit=null,e()),te=0,mf(),lt=t,R=e=de(t.current,null),V=n,P=0,cn=null,Ye=!1,jl=au(t,n),df=!1,Nl=fn=Dc=Ta=aa=pt=0,Ft=Hi=null,is=!1,be=U0(t,n),Vc(),e}function zp(t,n){j=null,I.H=zc,n===Hl||n===Zc?(n=lm(),P=3):n===Ls?(n=lm(),P=4):P=n===af?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,cn=n,R===null&&(pt=1,Nc(t,Nn(n,t.current)))}function Np(){var t=Ht.current;return t===null?!0:(V&4194048)===V?Rt===null:(V&62914560)===V||(V&536870912)!==0?t===Rt:!1}function wp(){var t=I.H;return I.H=zc,t===null?zc:t}function Ep(){var t=I.A;return I.A=dy,t}function Ic(){pt=4,Ye||(V&4194048)!==V&&Ht.current!==null||(jl=!0),(aa&134217727)===0&&(Ta&134217727)===0||lt===null||Le(lt,V,fn,!1)}function lo(t,n,e){var a=Z;Z|=2;var l=wp(),i=Ep();(lt!==t||V!==n)&&(Mc=null,El(t,n)),n=!1;var u=pt;t:do try{if(P!==0&&R!==null){var c=R,r=cn;switch(P){case 8:mf(),u=6;break t;case 3:case 2:case 9:case 6:Ht.current===null&&(n=!0);var o=P;if(P=0,cn=null,fl(t,c,r,o),e&&jl){u=0;break t}break;default:o=P,P=0,cn=null,fl(t,c,r,o)}}py(),u=pt;break}catch(s){zp(t,s)}while(!0);return n&&t.shellSuspendCounter++,fe=Ba=null,Z=a,I.H=l,I.A=i,R===null&&(lt=null,V=0,Vc()),u}function py(){for(;R!==null;)Op(R)}function vy(t,n){var e=Z;Z|=2;var a=wp(),l=Ep();lt!==t||V!==n?(Mc=null,_c=dn()+500,El(t,n)):jl=au(t,n);t:do try{if(P!==0&&R!==null){n=R;var i=cn;n:switch(P){case 1:P=0,cn=null,fl(t,n,i,1);break;case 2:case 9:if(am(i)){P=0,cn=null,_m(n);break}n=function(){P!==2&&P!==9||lt!==t||(P=7),ae(t)},i.then(n,n);break t;case 3:P=7;break t;case 4:P=5;break t;case 7:am(i)?(P=0,cn=null,_m(n)):(P=0,cn=null,fl(t,n,i,7));break;case 5:var u=null;switch(R.tag){case 26:u=R.memoizedState;case 5:case 27:var c=R;if(u?tv(u):c.stateNode.complete){P=0,cn=null;var r=c.sibling;if(r!==null)R=r;else{var o=c.return;o!==null?(R=o,nr(o)):R=null}break n}}P=0,cn=null,fl(t,n,i,5);break;case 6:P=0,cn=null,fl(t,n,i,6);break;case 8:mf(),pt=6;break t;default:throw Error(S(462))}}gy();break}catch(s){zp(t,s)}while(!0);return fe=Ba=null,I.H=a,I.A=l,Z=e,R!==null?0:(lt=null,V=0,Vc(),pt)}function gy(){for(;R!==null&&!Ig();)Op(R)}function Op(t){var n=Fh(t.alternate,t,be);t.memoizedProps=t.pendingProps,n===null?nr(t):R=n}function _m(t){var n=t,e=n.alternate;switch(n.tag){case 15:case 0:n=Sm(e,n,n.pendingProps,n.type,void 0,V);break;case 11:n=Sm(e,n,n.pendingProps,n.type.render,n.ref,V);break;case 5:Ks(n);var a=n;a===Ct&&(L?(yc(a),a.tag===5&&a.stateNode!=null&&(ot=a.stateNode)):(yc(a),L=!0));default:Ph(e,n),n=R=$0(n,be),n=Fh(e,n,be)}t.memoizedProps=t.pendingProps,n===null?nr(t):R=n}function fl(t,n,e,a){fe=Ba=null,Ks(n),vl=null,Xi=0;var l=n.return;try{if(ly(t,l,n,e,V)){pt=1,Nc(t,Nn(e,t.current)),R=null;return}}catch(i){if(l!==null)throw R=l,i;pt=1,Nc(t,Nn(e,t.current)),R=null;return}n.flags&32768?(L||a===1?t=!0:jl||(V&536870912)!==0?t=!1:(Ye=t=!0,(a===2||a===9||a===3||a===6)&&(a=Ht.current,a!==null&&a.tag===13&&(a.flags|=16384))),Cp(n,t)):nr(n)}function nr(t){var n=t;do{if((n.flags&32768)!==0){Cp(n,Ye);return}t=n.return;var e=ry(n.alternate,n,be);if(e!==null){R=e;return}if(n=n.sibling,n!==null){R=n;return}R=n=t}while(n!==null);pt===0&&(pt=5)}function Cp(t,n){do{var e=oy(t.alternate,t);if(e!==null){e.flags&=32767,R=e;return}if(e=t.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!n&&(t=t.sibling,t!==null)){R=t;return}R=t=e}while(t!==null);pt=6,R=null}function Mm(t,n,e,a,l,i,u,c,r,o,s,p){t.cancelPendingCommit=null;do er();while(mt!==0);if((Z&6)!==0)throw Error(S(327));if(n!==null){if(n===t.current)throw Error(S(177));t===lt&&(R=lt=null,V=0),Ca=n,Bn=t,te=e,cs=l,Tp=a,yy(t,n,e,u,c,r,p)}}function yy(t,n,e,a,l,i,u){var c=n.lanes|n.childLanes;if(us=c,c|=Bs,Vg(t,e,c,a,l,i),Sl=null,(e&335544064)===e?(Ul=Q1(t),a=10262):(Ul=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(t.callbackNode=null,t.callbackPriority=0,Ay(mc,function(){return fs(),null})):(t.callbackNode=null,t.callbackPriority=0),Oc=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=I.T,I.T=null,l=W.p,W.p=2,i=Z,Z|=4;try{sy(t,n,e)}finally{Z=i,W.p=l,I.T=a}}mt=1,Oc?bl=Gy(u,t.containerInfo,Ul,rs,os,Sy,ss,fs,by,null,null):(rs(),os(),ss())}function by(t){if(mt!==0){var n=Bn.onRecoverableError;n(t,{componentStack:null})}}function Sy(){mt===3&&(mt=0,pp(Ca,Bn),mt=4)}function rs(){if(mt===1){mt=0;var t=Bn,n=Ca,e=te,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var l=W.p;W.p=2;var i=Z;Z|=4;try{zi=Cc=!1,mp(n,t,e),e=ps;var u=X0(t.containerInfo),c=e.focusedElem,r=e.selectionRange;if(u!==c&&c&&c.ownerDocument&&V0(c.ownerDocument.documentElement,c)){if(r!==null&&Is(c)){var o=r.start,s=r.end;if(s===void 0&&(s=o),"selectionStart"in c)c.selectionStart=o,c.selectionEnd=Math.min(s,c.value.length);else{var p=c.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var v=f.getSelection(),b=c.textContent.length,U=Math.min(r.start,b),w=r.end===void 0?U:Math.min(r.end,b);!v.extend&&U>w&&(u=w,w=U,U=u);var g=Kd(c,U),h=Kd(c,w);if(g&&h&&(v.rangeCount!==1||v.anchorNode!==g.node||v.anchorOffset!==g.offset||v.focusNode!==h.node||v.focusOffset!==h.offset)){var m=p.createRange();m.setStart(g.node,g.offset),v.removeAllRanges(),U>w?(v.addRange(m),v.extend(h.node,h.offset)):(m.setEnd(h.node,h.offset),v.addRange(m))}}}}for(p=[],v=c;v=v.parentNode;)v.nodeType===1&&p.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<p.length;c++){var y=p[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Ml=!!hs,ps=hs=null}finally{Z=i,W.p=l,I.T=a}}t.current=n,mt=2}}function os(){if(mt===2){mt=0;var t=Bn,n=Ca,e=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||e){e=I.T,I.T=null;var a=W.p;W.p=2;var l=Z;Z|=4;try{cp(t,n.alternate,n)}finally{Z=l,W.p=a,I.T=e}}mt=3}}function ss(){if(mt===4||mt===3){mt=0;var t=bl;bl=null,Bg();var n=Bn,e=Ca,a=te,l=Tp,i=(a&335544064)===a?10262:10256;if((e.subtreeFlags&i)!==0||(e.flags&i)!==0?mt=5:(mt=0,Ca=Bn=null,Dp(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(Ke=null),Es(a),e=e.stateNode,mn&&typeof mn.onCommitFiberRoot=="function")try{mn.onCommitFiberRoot(eu,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=I.T,i=W.p,W.p=2,I.T=null;try{for(var u=n.onRecoverableError,c=0;c<l.length;c++){var r=l[c];u(r.value,{componentStack:r.stack})}}finally{I.T=e,W.p=i}}if(l=Sl,u=Ul,Ul=null,l!==null&&(Sl=null,u===null&&(u=[]),t!==null))for(r=0;r<l.length;r++)e=(0,l[r])(u),e!==void 0&&t.finished.finally(e);(te&3)!==0&&er(),ae(n),i=n.pendingLanes,(a&261930)!==0&&(i&42)!==0?n===lc?qi++:(qi=0,lc=n):(qi=0,lc=null),su(0,!1)}}function Dp(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,cu(n)))}function er(){return bl!==null&&(bl.skipTransition(),bl=null),rs(),os(),ss(),fs()}function fs(){if(mt!==5)return!1;var t=Bn,n=us;us=0;var e=Es(te),a=I.T,l=W.p;try{W.p=32>e?32:e,I.T=null,e=cs,cs=null;var i=Bn,u=te;if(mt=0,Ca=Bn=null,te=0,(Z&6)!==0)throw Error(S(331));var c=Z;if(Z|=4,bp(i.current),vp(i,i.current,u,e),Z=c,su(0,!1),mn&&typeof mn.onPostCommitFiberRoot=="function")try{mn.onPostCommitFiberRoot(eu,i)}catch{}return!0}finally{W.p=l,I.T=a,Dp(t,n)}}function Im(t,n,e){n=Nn(e,n),n=Vo(t.stateNode,n,2),t=Qe(t,n,2),t!==null&&(lu(t,2),ae(t))}function tt(t,n,e){if(t.tag===3)Im(t,t,e);else for(;n!==null;){if(n.tag===3){Im(n,t,e);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ke===null||!Ke.has(a))){t=Nn(e,t),e=Qh(2),a=Qe(n,e,2),a!==null&&(Zh(e,a,n,t),lu(a,2),ae(a));break}}n=n.return}}function io(t,n,e){var a=t.pingCache;if(a===null){a=t.pingCache=new my;var l=new Set;a.set(n,l)}else l=a.get(n),l===void 0&&(l=new Set,a.set(n,l));l.has(e)||(df=!0,l.add(e),t=Uy.bind(null,t,n,e),n.then(t,t))}function Uy(t,n,e){var a=t.pingCache;a!==null&&a.delete(n),t.pingedLanes|=t.suspendedLanes&e,t.warmLanes&=~e,lt===t&&(V&e)===e&&((pt===4||pt===3&&(V&62914560)===V&&300>dn()-$c)&&(Z&2)===0?El(t,0):Dc|=e,Nl===V&&(Nl=0)),ae(t)}function _p(t,n){n===0&&(n=T0()),t=Ia(t,n),t!==null&&(lu(t,n),ae(t))}function Ty(t){var n=t.memoizedState,e=0;n!==null&&(e=n.retryLane),_p(t,e)}function xy(t,n){var e=0;switch(t.tag){case 31:case 13:var a=t.stateNode,l=t.memoizedState;l!==null&&(e=l.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(S(314))}a!==null&&a.delete(n),_p(t,e)}function Ay(t,n){return Ns(t,n)}var Ol=null,$a=null,ds=!1,Bc=!1,uo=!1,Ge=0;function ae(t){t!==$a&&t.next===null&&($a===null?Ol=$a=t:$a=$a.next=t),Bc=!0,ds||(ds=!0,Ny())}function su(t,n){if(!uo&&Bc){uo=!0;do for(var e=!1,a=Ol;a!==null;){if(!n)if(t!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var u=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-hn(42|t)+1)-1,i&=l&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(e=!0,Bm(a,i))}else i=V,i=jc(a,a===lt?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||au(a,i)||(e=!0,Bm(a,i));a=a.next}while(e);uo=!1}}function zy(){Mp()}function Mp(){Bc=ds=!1;var t=0;Ge!==0&&By()&&(t=Ge);for(var n=dn(),e=null,a=Ol;a!==null;){var l=a.next,i=Ip(a,n);i===0?(a.next=null,e===null?Ol=l:e.next=l,l===null&&($a=e)):(e=a,(t!==0||(i&3)!==0)&&(Bc=!0)),a=l}mt!==0&&mt!==5||su(t,!1),Ge!==0&&(Ge=0)}function Ip(t,n){for(var e=t.suspendedLanes,a=t.pingedLanes,l=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-hn(i),c=1<<u,r=l[u];r===-1?((c&e)===0||(c&a)!==0)&&(l[u]=Rg(c,n)):r<=n&&(t.expiredLanes|=c),i&=~c}if(n=lt,e=V,e=jc(t,t===n?e:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,e===0||t===n&&(P===2||P===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&qr(a),t.callbackNode=null,t.callbackPriority=0;if((e&3)===0||au(t,e)){if(n=e&-e,n===t.callbackPriority)return n;switch(a!==null&&qr(a),Es(e)){case 2:case 8:e=b0;break;case 32:e=mc;break;case 268435456:e=S0;break;default:e=mc}return a=Bp.bind(null,t),e=Ns(e,a),t.callbackPriority=n,t.callbackNode=e,n}return a!==null&&a!==null&&qr(a),t.callbackPriority=2,t.callbackNode=null,2}function Bp(t,n){if(mt!==0&&mt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var e=t.callbackNode;if(er()&&t.callbackNode!==e)return null;var a=V;return a=jc(t,t===lt?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(Ap(t,a,n),Ip(t,dn()),t.callbackNode!=null&&t.callbackNode===e?Bp.bind(null,t):null)}function Bm(t,n){if(er())return null;Ap(t,n,!0)}function Ny(){Hy(function(){(Z&6)!==0?Ns(y0,zy):Mp()})}function hf(){if(Ge===0){var t=Na;t===0&&(t=zu,zu<<=1,(zu&261888)===0&&(zu=256)),Ge=t}return Ge}function km(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Qu(t)}function wy(t,n,e,a,l){if(n==="submit"&&e&&e.stateNode===l){var i=km((l[en]||null).action),u=a.submitter;u&&(n=(n=u[en]||null)?km(n.formAction):u.getAttribute("formAction"),n!==null&&(i=n,u=null));var c=new Lc("action","action",null,a,l);t.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ge!==0){var r=new FormData(l,u);Go(e,{pending:!0,data:r,method:l.method,action:i},null,r)}}else typeof i=="function"&&(c.preventDefault(),r=new FormData(l,u),Go(e,{pending:!0,data:r,method:l.method,action:i},i,r))},currentTarget:l}]})}}for(Yu=0;Yu<Do.length;Yu++)Lu=Do[Yu],Hm=Lu.toLowerCase(),qm=Lu[0].toUpperCase()+Lu.slice(1),kn(Hm,"on"+qm);var Lu,Hm,qm,Yu;kn(Z0,"onAnimationEnd");kn(W0,"onAnimationIteration");kn(K0,"onAnimationStart");kn("dblclick","onDoubleClick");kn("focusin","onFocus");kn("focusout","onBlur");kn(q1,"onTransitionRun");kn(j1,"onTransitionStart");kn(Y1,"onTransitionCancel");kn(J0,"onTransitionEnd");xl("onMouseEnter",["mouseout","mouseover"]);xl("onMouseLeave",["mouseout","mouseover"]);xl("onPointerEnter",["pointerout","pointerover"]);xl("onPointerLeave",["pointerout","pointerover"]);_a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_a("onBeforeInput",["compositionend","keypress","textInput","paste"]);_a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ey=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wi));function kp(t,n){n=(n&4)!==0;for(var e=0;e<t.length;e++){var a=t[e],l=a.event;a=a.listeners;t:{var i=void 0;if(n)for(var u=a.length-1;0<=u;u--){var c=a[u],r=c.instance,o=c.currentTarget;if(c=c.listener,r!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=o;try{i(l)}catch(s){pc(s)}l.currentTarget=null,i=r}else for(u=0;u<a.length;u++){if(c=a[u],r=c.instance,o=c.currentTarget,c=c.listener,r!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=o;try{i(l)}catch(s){pc(s)}l.currentTarget=null,i=r}}}}function G(t,n){var e=n[_d];e===void 0&&(e=n[_d]=new Set);var a=t+"__bubble";e.has(a)||(Hp(n,t,2,!1),e.add(a))}function co(t,n,e){var a=0;n&&(a|=4),Hp(e,t,a,n)}var Gu="_reactListening"+Math.random().toString(36).slice(2);function pf(t){if(!t[Gu]){t[Gu]=!0,E0.forEach(function(e){e!=="selectionchange"&&(Ey.has(e)||co(e,!1,t),co(e,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Gu]||(n[Gu]=!0,co("selectionchange",!1,n))}}function Hp(t,n,e,a){switch(cv(n)){case 2:var l=S2;break;case 8:l=U2;break;default:l=Tf}e=l.bind(null,n,e,t),l=void 0,!wo||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),a?l!==void 0?t.addEventListener(n,e,{capture:!0,passive:l}):t.addEventListener(n,e,!0):l!==void 0?t.addEventListener(n,e,{passive:l}):t.addEventListener(n,e,!1)}function ro(t,n,e,a,l){var i=a;if((n&1)===0&&(n&2)===0&&a!==null)t:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var c=a.stateNode.containerInfo;if(c===l)break;if(u===4)for(u=a.return;u!==null;){var r=u.tag;if((r===3||r===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;c!==null;){if(u=va(c),u===null)return;if(r=u.tag,r===5||r===6||r===26||r===27){a=i=u;continue t}c=c.parentNode}}a=a.return}k0(function(){var o=i,s=Cs(e),p=[];t:{var f=F0.get(t);if(f!==void 0){var v=Lc,b=t;switch(t){case"keypress":if(Wu(e)===0)break t;case"keydown":case"keyup":v=h1;break;case"focusin":b="focus",v=Vr;break;case"focusout":b="blur",v=Vr;break;case"beforeblur":case"afterblur":v=Vr;break;case"click":if(e.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Yd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=e1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=b1;break;case Z0:case W0:case K0:v=i1;break;case J0:v=U1;break;case"scroll":case"scrollend":v=t1;break;case"wheel":v=x1;break;case"copy":case"cut":case"paste":v=c1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Gd;break;case"submit":v=g1;break;case"toggle":case"beforetoggle":v=z1}var U=(n&4)!==0,w=!U&&(t==="scroll"||t==="scrollend"),g=U?f!==null?f+"Capture":null:f;U=[];for(var h=o,m;h!==null;){var y=h;if(m=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||m===null||g===null||(y=Yi(h,g),y!=null&&U.push(Ki(h,y,m))),w)break;h=h.return}0<U.length&&(f=new v(f,b,null,e,s),p.push({event:f,listeners:U}))}}if((n&7)===0){t:{if(v=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",v&&e!==No&&(b=e.relatedTarget||e.fromElement)&&(va(b)||b[Bl]))break t;(f||v)&&(b=s.window===s?s:(v=s.ownerDocument)?v.defaultView||v.parentWindow:window,f?(v=e.relatedTarget||e.toElement,f=o,v=v?va(v):null,v!==null&&(w=nu(v),U=v.tag,v!==w||U!==5&&U!==27&&U!==6)&&(v=null)):(f=null,v=o),f!==v&&(U=Yd,y="onMouseLeave",g="onMouseEnter",h="mouse",(t==="pointerout"||t==="pointerover")&&(U=Gd,y="onPointerLeave",g="onPointerEnter",h="pointer"),w=f==null?b:xi(f),m=v==null?b:xi(v),b=new U(y,h+"leave",f,e,s),b.target=w,b.relatedTarget=m,y=null,va(s)===o&&(U=new U(g,h+"enter",v,e,s),U.target=m,U.relatedTarget=w,y=U),w=y,U=f&&v?ho(f,v,Oy):null,f!==null&&jm(p,b,f,U,!1),v!==null&&w!==null&&jm(p,w,v,U,!0)))}t:{if(f=o?xi(o):window,v=f.nodeName&&f.nodeName.toLowerCase(),v==="select"||v==="input"&&f.type==="file")var A=Qd;else if(Xd(f))if(G0)A=B1;else{A=M1;var E=_1}else v=f.nodeName,!v||v.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?o&&Os(o.elementType)&&(A=Qd):A=I1;if(A&&(A=A(t,o))){L0(p,A,e,s);break t}E&&E(t,f,o)}switch(E=o?xi(o):window,t){case"focusin":(Xd(E)||E.contentEditable==="true")&&(il=E,Oo=o,Ei=null);break;case"focusout":Ei=Oo=il=null;break;case"mousedown":Co=!0;break;case"contextmenu":case"mouseup":case"dragend":Co=!1,Jd(p,e,s);break;case"selectionchange":if(H1)break;case"keydown":case"keyup":Jd(p,e,s)}var N;if(Ms)t:{switch(t){case"compositionstart":var z="onCompositionStart";break t;case"compositionend":z="onCompositionEnd";break t;case"compositionupdate":z="onCompositionUpdate";break t}z=void 0}else ll?j0(t,e)&&(z="onCompositionEnd"):t==="keydown"&&e.keyCode===229&&(z="onCompositionStart");z&&(q0&&e.locale!=="ko"&&(ll||z!=="onCompositionStart"?z==="onCompositionEnd"&&ll&&(N=H0()):(qe=s,Ds="value"in qe?qe.value:qe.textContent,ll=!0)),E=kc(o,z),0<E.length&&(z=new Ld(z,t,null,e,s),p.push({event:z,listeners:E}),N?z.data=N:(N=Y0(e),N!==null&&(z.data=N)))),(N=w1?E1(t,e):O1(t,e))&&(z=kc(o,"onBeforeInput"),0<z.length&&(E=new Ld("onBeforeInput","beforeinput",null,e,s),p.push({event:E,listeners:z}),E.data=N)),wy(p,t,o,e,s)}kp(p,n)})}function Ki(t,n,e){return{instance:t,listener:n,currentTarget:e}}function kc(t,n){for(var e=n+"Capture",a=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Yi(t,e),l!=null&&a.unshift(Ki(t,l,i)),l=Yi(t,n),l!=null&&a.push(Ki(t,l,i))),t.tag===3)return a;t=t.return}return[]}function Oy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function jm(t,n,e,a,l){for(var i=n._reactName,u=[];e!==null&&e!==a;){var c=e,r=c.alternate,o=c.stateNode;if(c=c.tag,r!==null&&r===a)break;c!==5&&c!==26&&c!==27||o===null||(r=o,l?(o=Yi(e,i),o!=null&&u.unshift(Ki(e,o,r))):l||(o=Yi(e,i),o!=null&&u.push(Ki(e,o,r)))),e=e.return}u.length!==0&&t.push({event:n,listeners:u})}var Cy=/\r\n?/g,Dy=/\u0000|\uFFFD/g;function Ym(t){return(typeof t=="string"?t:""+t).replace(Cy,`
`).replace(Dy,"")}function qp(t,n){return n=Ym(n),Ym(t)===n}function $(t,n,e,a,l,i){switch(e){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Al(t,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Al(t,""+a);else return;break;case"className":Eu(t,"class",a);break;case"tabIndex":Eu(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Eu(t,e,a);break;case"style":B0(t,a,i);return;case"data":if(n!=="object"){Eu(t,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||e!=="href")){t.removeAttribute(e);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=Qu(a),t.setAttribute(e,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(e==="formAction"?(n!=="input"&&$(t,n,"name",l.name,l,null),$(t,n,"formEncType",l.formEncType,l,null),$(t,n,"formMethod",l.formMethod,l,null),$(t,n,"formTarget",l.formTarget,l,null)):($(t,n,"encType",l.encType,l,null),$(t,n,"method",l.method,l,null),$(t,n,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=Qu(a),t.setAttribute(e,a);break;case"onClick":a!=null&&(t.onclick=Jn);return;case"onScroll":a!=null&&G("scroll",t);return;case"onScrollEnd":a!=null&&G("scrollend",t);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(S(61));if(e=a.__html,e!=null){if(l.children!=null)throw Error(S(60));i?.__html!==e&&(t.innerHTML=e)}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}e=Qu(a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,a):t.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,""):t.removeAttribute(e);break;case"capture":case"download":a===!0?t.setAttribute(e,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,a):t.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(e,a):t.removeAttribute(e);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(e):t.setAttribute(e,a);break;case"popover":G("beforetoggle",t),G("toggle",t),Xu(t,"popover",a);break;case"xlinkActuate":re(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":re(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":re(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":re(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":re(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":re(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":re(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":re(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":re(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Xu(t,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")e=Pg.get(e)||e,Xu(t,e,a);else return}Q=!0}function ms(t,n,e,a,l,i){switch(e){case"style":B0(t,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(S(61));if(e=a.__html,e!=null){if(l.children!=null)throw Error(S(60));i?.__html!==e&&(t.innerHTML=e)}}break;case"children":if(typeof a=="string")Al(t,a);else if(typeof a=="number"||typeof a=="bigint")Al(t,""+a);else return;break;case"onScroll":a!=null&&G("scroll",t);return;case"onScrollEnd":a!=null&&G("scrollend",t);return;case"onClick":a!=null&&(t.onclick=Jn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!O0.hasOwnProperty(e))t:{if(e[0]==="o"&&e[1]==="n"&&(l=e.endsWith("Capture"),i=e.slice(2,l?e.length-7:void 0),n=t[en]||null,n=n!=null?n[e]:null,typeof n=="function"&&t.removeEventListener(i,n,l),typeof a=="function")){typeof n!="function"&&n!==null&&(e in t?t[e]=null:t.hasAttribute(e)&&t.removeAttribute(e)),t.addEventListener(i,a,l);break t}Q=!0,e in t?t[e]=a:a===!0?t.setAttribute(e,""):Xu(t,e,a)}return}Q=!0}function kt(t,n,e){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":G("error",t),G("load",t);var a=!1,l=!1,i;for(i in e)if(e.hasOwnProperty(i)){var u=e[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(S(137,n));default:$(t,n,i,u,e,null)}}l&&$(t,n,"srcSet",e.srcSet,e,null),a&&$(t,n,"src",e.src,e,null);return;case"input":G("invalid",t);var c=i=u=l=null,r=null,o=null;for(a in e)if(e.hasOwnProperty(a)){var s=e[a];if(s!=null)switch(a){case"name":l=s;break;case"type":u=s;break;case"checked":r=s;break;case"defaultChecked":o=s;break;case"value":i=s;break;case"defaultValue":c=s;break;case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(S(137,n));break;default:$(t,n,a,s,e,null)}}_0(t,i,c,r,o,u,l,!1);return;case"select":G("invalid",t),a=u=i=null;for(l in e)if(e.hasOwnProperty(l)&&(c=e[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":a=c;default:$(t,n,l,c,e,null)}n=i,e=u,t.multiple=!!a,n!=null?ml(t,!!a,n,!1):e!=null&&ml(t,!!a,e,!0);return;case"textarea":G("invalid",t),i=l=a=null;for(u in e)if(e.hasOwnProperty(u)&&(c=e[u],c!=null))switch(u){case"value":a=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(S(91));break;default:$(t,n,u,c,e,null)}I0(t,a,l,i);return;case"option":for(r in e)e.hasOwnProperty(r)&&(a=e[r],a!=null)&&(r==="selected"?t.selected=a&&typeof a!="function"&&typeof a!="symbol":$(t,n,r,a,e,null));return;case"dialog":G("beforetoggle",t),G("toggle",t),G("cancel",t),G("close",t);break;case"iframe":case"object":G("load",t);break;case"video":case"audio":for(a=0;a<Wi.length;a++)G(Wi[a],t);break;case"image":G("error",t),G("load",t);break;case"details":G("toggle",t);break;case"embed":case"source":case"link":G("error",t),G("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(o in e)if(e.hasOwnProperty(o)&&(a=e[o],a!=null))switch(o){case"children":case"dangerouslySetInnerHTML":throw Error(S(137,n));default:$(t,n,o,a,e,null)}return;default:if(Os(n)){for(s in e)e.hasOwnProperty(s)&&(a=e[s],a!==void 0&&ms(t,n,s,a,e,void 0));return}}for(c in e)e.hasOwnProperty(c)&&(a=e[c],a!=null&&$(t,n,c,a,e,null))}var _y={};function My(t,n,e,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,c=null,r=null,o=null,s=null;for(v in e){var p=e[v];if(e.hasOwnProperty(v)&&p!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":r=p;default:a.hasOwnProperty(v)||$(t,n,v,null,a,p)}}for(var f in a){var v=a[f];if(p=e[f],a.hasOwnProperty(f)&&(v!=null||p!=null))switch(f){case"type":v!==p&&(Q=!0),i=v;break;case"name":v!==p&&(Q=!0),l=v;break;case"checked":v!==p&&(Q=!0),o=v;break;case"defaultChecked":v!==p&&(Q=!0),s=v;break;case"value":v!==p&&(Q=!0),u=v;break;case"defaultValue":v!==p&&(Q=!0),c=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(S(137,n));break;default:v!==p&&$(t,n,f,v,a,p)}}zo(t,u,c,r,o,s,i,l);return;case"select":v=u=c=f=null;for(i in e)if(r=e[i],e.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":v=r;default:a.hasOwnProperty(i)||$(t,n,i,null,a,r)}for(l in a)if(i=a[l],r=e[l],a.hasOwnProperty(l)&&(i!=null||r!=null))switch(l){case"value":i!==r&&(Q=!0),f=i;break;case"defaultValue":i!==r&&(Q=!0),c=i;break;case"multiple":i!==r&&(Q=!0),u=i;default:i!==r&&$(t,n,l,i,a,r)}n=c,e=u,a=v,f!=null?ml(t,!!e,f,!1):!!a!=!!e&&(n!=null?ml(t,!!e,n,!0):ml(t,!!e,e?[]:"",!1));return;case"textarea":v=f=null;for(c in e)if(l=e[c],e.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:$(t,n,c,null,a,l)}for(u in a)if(l=a[u],i=e[u],a.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(Q=!0),f=l;break;case"defaultValue":l!==i&&(Q=!0),v=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(S(91));break;default:l!==i&&$(t,n,u,l,a,i)}M0(t,f,v);return;case"option":for(var b in e)f=e[b],e.hasOwnProperty(b)&&f!=null&&!a.hasOwnProperty(b)&&(b==="selected"?t.selected=!1:$(t,n,b,null,a,f));for(r in a)f=a[r],v=e[r],a.hasOwnProperty(r)&&f!==v&&(f!=null||v!=null)&&(r==="selected"?(f!==v&&(Q=!0),t.selected=f&&typeof f!="function"&&typeof f!="symbol"):$(t,n,r,f,a,v));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var U in e)f=e[U],e.hasOwnProperty(U)&&f!=null&&!a.hasOwnProperty(U)&&$(t,n,U,null,a,f);for(o in a)if(f=a[o],v=e[o],a.hasOwnProperty(o)&&f!==v&&(f!=null||v!=null))switch(o){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(S(137,n));break;default:$(t,n,o,f,a,v)}return;default:if(Os(n)){for(var w in e)f=e[w],e.hasOwnProperty(w)&&f!==void 0&&!a.hasOwnProperty(w)&&ms(t,n,w,void 0,a,f);for(s in a)f=a[s],v=e[s],!a.hasOwnProperty(s)||f===v||f===void 0&&v===void 0||ms(t,n,s,f,a,v);return}}for(var g in e)f=e[g],e.hasOwnProperty(g)&&f!=null&&!a.hasOwnProperty(g)&&$(t,n,g,null,a,f);for(p in a)f=a[p],v=e[p],!a.hasOwnProperty(p)||f===v||f==null&&v==null||$(t,n,p,f,a,v)}function Lm(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Iy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,e=performance.getEntriesByType("resource"),a=0;a<e.length;a++){var l=e[a],i=l.transferSize,u=l.initiatorType,c=l.duration;if(i&&c&&Lm(u)){for(u=0,c=l.responseEnd,a+=1;a<e.length;a++){var r=e[a],o=r.startTime;if(o>c)break;var s=r.transferSize,p=r.initiatorType;s&&Lm(p)&&(r=r.responseEnd,u+=s*(r<c?1:(c-o)/(r-o)))}if(--a,n+=8*(i+u)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var hs=null,ps=null;function Ji(t){return t.nodeType===9?t:t.ownerDocument}function Gm(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function jp(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Yp(t,n,e,a){return e=Ji(e).createElement(t),e[_t]=a,e[en]=n,kt(e,t,n),Ot(e),e}function vs(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var oo=null;function By(){var t=window.event;return t&&t.type==="popstate"?t===oo?!1:(oo=t,!0):(oo=null,!1)}var vf=typeof setTimeout=="function"?setTimeout:void 0,ky=typeof clearTimeout=="function"?clearTimeout:void 0,Rm=typeof Promise=="function"?Promise:void 0,Vm=typeof requestAnimationFrame=="function"?requestAnimationFrame:vf,Hy=typeof queueMicrotask=="function"?queueMicrotask:typeof Rm<"u"?function(t){return Rm.resolve(null).then(t).catch(qy)}:vf;function qy(t){setTimeout(function(){throw t})}function ia(t){return t==="head"}function Xm(t,n){var e=n,a=0;do{var l=e.nextSibling;if(t.removeChild(e),l&&l.nodeType===8)if(e=l.data,e==="/$"||e==="/&"){if(a===0){t.removeChild(l),Il(n);return}a--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")a++;else if(e==="html")fo(t.ownerDocument.documentElement);else if(e==="head"){e=t.ownerDocument.head,fo(e);for(var i=e.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[iu]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||e.removeChild(i),i=u}}else e==="body"&&fo(t.ownerDocument.body);e=l}while(e);Il(n)}function Qm(t,n){var e=t;t=0;do{var a=e.nextSibling;if(e.nodeType===1?n?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(n?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),a&&a.nodeType===8)if(e=a.data,e==="/$"){if(t===0)break;t--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||t++;e=a}while(e)}function Lp(t,n,e){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,e!=null&&(t.style.viewTransitionClass=e),e=getComputedStyle(t),e.display==="inline"){if(n=t.getClientRects(),n.length===1)var a=1;else for(var l=a=0;l<n.length;l++){var i=n[l];0<i.width&&0<i.height&&a++}a===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+e.paddingTop,t.marginBottom="-"+e.paddingBottom)}}function Gp(t,n){t=t.style,n=n.style;var e=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=e==null||typeof e=="boolean"?"":(""+e).trim(),e=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=e==null||typeof e=="boolean"?"":(""+e).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(e=n.display,t.display=e==null||typeof e=="boolean"?"":e,e=n.margin,e!=null?t.margin=e:(e=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=e==null||typeof e=="boolean"?"":e,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Rp(t,n,e){return e=e.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=e.innerHeight&&t.left<=e.innerWidth}}function gs(t){var n=t.getBoundingClientRect(),e=getComputedStyle(t);return Rp(n,e,t)}function jy(t){var n=t.getBoundingClientRect();n=new DOMRect(n.x+2e4,n.y+2e4,n.width,n.height);var e=getComputedStyle(t);return Rp(n,e,t)}function Yy(t){return t.documentElement.clientHeight}function Ly(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Gy(t,n,e,a,l,i,u,c,r){var o=n.nodeType===9?n:n.ownerDocument;try{var s=o.startViewTransition({update:function(){var f=o.defaultView,v=f.navigation&&f.navigation.transition,b=o.fonts.status;a();var U=[];if(b==="loaded"&&(Yy(o),o.fonts.status==="loading"&&U.push(o.fonts.ready)),b=U.length,t!==null)for(var w=t.suspenseyImages,g=0,h=0;h<w.length;h++){var m=w[h];if(!m.complete){var y=m.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(g+=nv(m),g>cc){U.length=b;break}m=new Promise(Ly.bind(m)),U.push(m)}}}if(0<U.length)return f=Promise.race([Promise.all(U),new Promise(function(A){return setTimeout(A,500)})]).then(l,l),(v?Promise.allSettled([v.finished,f]):f).then(i,i);if(l(),v)return v.finished.then(i,i);i()},types:e});o.__reactViewTransition=s;var p=[];return s.ready.then(function(){for(var f=o.documentElement.getAnimations({subtree:!0}),v=0;v<f.length;v++){var b=f[v],U=b.effect,w=U.pseudoElement;if(w!=null&&w.startsWith("::view-transition")){p.push(b),b=U.getKeyframes();for(var g=w=void 0,h=!0,m=0;m<b.length;m++){var y=b[m],A=y.width;if(w===void 0)w=A;else if(w!==A){h=!1;break}if(A=y.height,g===void 0)g=A;else if(g!==A){h=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}h&&w!==void 0&&g!==void 0&&(U.setKeyframes(b),h=getComputedStyle(U.target,U.pseudoElement),h.width!==w||h.height!==g)&&(h=b[0],h.width=w,h.height=g,h=b[b.length-1],h.width=w,h.height=g,U.setKeyframes(b))}}u()},function(f){o.__reactViewTransition===s&&(o.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&r(f)}finally{a(),l(),u()}}),s.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();o.__reactViewTransition===s&&(o.__reactViewTransition=null),c()}),s}catch{return a(),l(),u(),null}}function ga(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}ga.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:it({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)};ga.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,e=t.getAnimations({subtree:!0}),a=[],l=0;l<e.length;l++){var i=e[l].effect;i!==null&&i.target===t&&i.pseudoElement===n&&a.push(e[l])}return a};ga.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Vp(t){return{name:t,group:new ga("group",t),imagePair:new ga("image-pair",t),old:new ga("old",t),new:new ga("new",t)}}function gn(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gn.prototype.addEventListener=function(t,n,e){var a=null,l=null;if(!(e!=null&&typeof e!="boolean"&&(a=e.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Xp(i,t,n,e)===-1){var u=this,c=n;e!=null&&typeof e!="boolean"&&e.once===!0&&(c=function(r){u.removeEventListener(t,n,e),typeof n=="function"?n.call(this,r):n.handleEvent(r)}),a!==null&&(l=u.removeEventListener.bind(u,t,n,e),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=Cl(e),i.push({type:t,listener:n,optionsOrUseCapture:e,attachedListener:c,cleanup:l}),nn(this._fragmentFiber.child,!1,Ry,t,c,a)}this._eventListeners=i}};function Ry(t,n,e,a){return zt(t).addEventListener(n,e,a),!1}gn.prototype.removeEventListener=function(t,n,e){var a=this._eventListeners;if(a!==null&&(n=Xp(a,t,n,e),n!==-1)){var l=a[n];e=l.attachedListener;var i=l.cleanup;l=Cl(l.optionsOrUseCapture),nn(this._fragmentFiber.child,!1,Vy,t,e,l),a.splice(n,1),i!==null&&i()}};function Vy(t,n,e,a){return zt(t).removeEventListener(n,e,a),!1}function Cl(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Zm(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Xp(t,n,e,a){if(t.length===0)return-1;a=Zm(a);for(var l=0;l<t.length;l++){var i=t[l];if(i.type===n&&i.listener===e&&Zm(i.optionsOrUseCapture)===a)return l}return-1}gn.prototype.dispatchEvent=function(t){var n=Da(this._fragmentFiber);if(n===null)return!0;n=zt(n);var e=this._eventListeners;if(e!==null&&0<e.length||!t.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(e)for(var l=0;l<e.length;l++){var i=e[l];a.addEventListener(i.type,i.attachedListener,Cl(i.optionsOrUseCapture))}if(n.appendChild(a),t=a.dispatchEvent(t),e)for(l=0;l<e.length;l++)i=e[l],a.removeEventListener(i.type,i.attachedListener,Cl(i.optionsOrUseCapture));return n.removeChild(a),t}return n.dispatchEvent(t)};gn.prototype.focus=function(t){nn(this._fragmentFiber.child,!0,Qp,t,void 0,void 0)};function Qp(t,n){return t.tag===6?!1:(t=zt(t),e2(t,n))}gn.prototype.focusLast=function(t){var n=[];nn(this._fragmentFiber.child,!0,gf,n,void 0,void 0);for(var e=n.length-1;0<=e&&!Qp(n[e],t);e--);};function gf(t,n){return n.push(t),!1}gn.prototype.blur=function(){var t=Da(this._fragmentFiber);t!==null&&(t=zt(t),t=Ji(t).activeElement,t!==null&&nn(this._fragmentFiber.child,!1,Xy,t,void 0,void 0))};function Xy(t,n){return t.tag===6?!1:(t=zt(t),t===n||t.contains(n)?(n.blur(),!0):!1)}gn.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),nn(this._fragmentFiber.child,!1,Qy,t,void 0,void 0)};function Qy(t,n){return t.tag===6||(t=zt(t),n.observe(t)),!1}gn.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),nn(this._fragmentFiber.child,!1,Zy,t,void 0,void 0);for(var e=n=0;e<In.length;e++){var a=In[e];a.fragmentInstance===this&&a.observer===t?t.unobserve(a.instance):In[n++]=a}In.length=n}};function Zy(t,n){return t.tag===6||(t=zt(t),n.unobserve(t)),!1}var In=[],so=!1;function Wy(t,n,e){In.push({fragmentInstance:t,observer:n,instance:e}),so||(so=!0,a2(function(){so=!1;var a=In;In=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}gn.prototype.getClientRects=function(){var t=[];return nn(this._fragmentFiber.child,!1,Ky,t,void 0,void 0),t};function Ky(t,n){if(t.tag===6){t=t.stateNode;var e=t.ownerDocument.createRange();e.selectNodeContents(t),n.push.apply(n,e.getClientRects())}else t=zt(t),n.push.apply(n,t.getClientRects());return!1}gn.prototype.getRootNode=function(t){var n=Da(this._fragmentFiber);return n===null?this:zt(n).getRootNode(t)};gn.prototype.compareDocumentPosition=function(t){var n=Da(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var e=[];nn(this._fragmentFiber.child,!1,gf,e,void 0,void 0);var a=zt(n);if(e.length===0){if(e=a,Nd(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(e=n)}n=this._fragmentFiber;var l=a=e.compareDocumentPosition(t);return e===t?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(e=h0(n)[1],e===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=zt(e).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=zt(e[0]),l=zt(e[e.length-1]);var i=Nd(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=n.compareDocumentPosition(t),c=l.compareDocumentPosition(t),r=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===t||i&&l===t||r||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===t||!i&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Jy(n,this._fragmentFiber,e[0],e[e.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Jy(t,n,e,a,l){var i=va(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(e=!!i)t:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){e=!0;break t}i=i.return}e=!1}return e}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;t:{for(i=n,n=Da(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break t}i=i.return}i=!1}return i}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===e)&&(n=ho(e,i,wd),n===null?n=!1:(nn(n,!0,Ng,i,e),i=tl,tl=null,n=i!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=ho(a,i,wd),n===null?n=!1:(nn(n,!0,wg,i,a),i=tl,mo=tl=null,n=i!==null)),n):!1}function Wm(t,n){var e=t.ownerDocument.createRange();e.selectNodeContents(t),t=e.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gn.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(S(566));var n=[];nn(this._fragmentFiber.child,!1,gf,n,void 0,void 0);var e=t!==!1;if(n.length===0){var a=h0(this._fragmentFiber);if(a=e?a[1]||a[0]||Da(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){t=zt(a),Wm(t,e);return}if(a=zt(a),a.nodeType!==9){if(a.nodeType===11){e="host"in a?a.host:null,e!==null&&e.scrollIntoView(t);return}a.scrollIntoView(t)}}for(a=e?n.length-1:0;a!==(e?-1:n.length);){var l=n[a];l.tag===6?(l=zt(l),Wm(l,e)):zt(l).scrollIntoView(t),a+=e?-1:1}};function Fy(t,n){return t=zt(t),Zp(t,n),!1}function Zp(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Wp(t,n){var e=n._eventListeners;if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];t.addEventListener(l.type,l.attachedListener,Cl(l.optionsOrUseCapture))}t.nodeType!==3&&(e=n._observers,e!==null&&e.forEach(function(i){for(var u=0,c=0;c<In.length;c++){var r=In[c];(r.fragmentInstance!==n||r.observer!==i||r.instance!==t)&&(In[u++]=r)}In.length=u,i.observe(t)}),Zp(t,n))}function Py(t,n){var e=n._eventListeners;if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];t.removeEventListener(l.type,l.attachedListener,Cl(l.optionsOrUseCapture))}t.nodeType!==3&&(e=n._observers,e!==null&&e.forEach(function(i){typeof i.rootMargin=="string"?Wy(n,i,t):i.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ys(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var e=n;switch(n=n.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":ys(e),Yc(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}t.removeChild(e)}}function $y(t,n,e,a){for(;t.nodeType===1;){var l=e;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[iu])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=En(t.nextSibling),t===null)break}return null}function t2(t,n,e){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=En(t.nextSibling),t===null))return null;return t}function Kp(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=En(t.nextSibling),t===null))return null;return t}function bs(t){return t.data==="$?"||t.data==="$~"}function yf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function n2(t,n){var e=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||e.readyState!=="loading")n();else{var a=function(){n(),e.removeEventListener("DOMContentLoaded",a)};e.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function En(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Ss=null;function Km(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var e=t.data;if(e==="/$"||e==="/&"){if(n===0)return En(t.nextSibling);n--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||n++}t=t.nextSibling}return null}function Jm(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var e=t.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(n===0)return t;n--}else e!=="/$"&&e!=="/&"||n++}t=t.previousSibling}return null}function e2(t,n){function e(){a=!0}if(t.ownerDocument.activeElement===t)return!0;var a=!1;try{t.ownerDocument.addEventListener("focus",e,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",e,!0)}return a}function a2(t){Vm(function(){Vm(function(n){return t(n)})})}function Jp(t,n,e){switch(n=Ji(e),t){case"html":if(t=n.documentElement,!t)throw Error(S(452));return t;case"head":if(t=n.head,!t)throw Error(S(453));return t;case"body":if(t=n.body,!t)throw Error(S(454));return t;default:throw Error(S(451))}}function Fp(t,n,e){for(var a in e){var l=e[a];e.hasOwnProperty(a)&&l!=null&&$(t,n,a,null,_y,l)}e.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Jn&&(t.onclick=null),Yc(t)}function fo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Yc(t)}var On=new Map,Fm=new Set;function Fi(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Te=W.d;W.d={f:l2,r:i2,D:u2,C:c2,L:r2,m:o2,X:f2,S:s2,M:d2};function l2(){var t=Te.f(),n=tr();return t||n}function i2(t){var n=kl(t);n!==null&&n.tag===5&&n.type==="form"?Bh(n):Te.r(t)}var Yl=typeof document>"u"?null:document;function Pp(t,n,e){var a=Yl;if(a&&typeof n=="string"&&n){var l=zn(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof e=="string"&&(l+='[crossorigin="'+e+'"]'),Fm.has(l)||(Fm.add(l),t={rel:t,crossOrigin:e,href:n},a.querySelector(l)===null&&(n=a.createElement("link"),kt(n,"link",t),Ot(n),a.head.appendChild(n)))}}function u2(t){Te.D(t),Pp("dns-prefetch",t,null)}function c2(t,n){Te.C(t,n),Pp("preconnect",t,n)}function r2(t,n,e){Te.L(t,n,e);var a=Yl;if(a&&t&&n){var l='link[rel="preload"][as="'+zn(n)+'"]';n==="image"&&e&&e.imageSrcSet?(l+='[imagesrcset="'+zn(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(l+='[imagesizes="'+zn(e.imageSizes)+'"]')):l+='[href="'+zn(t)+'"]';var i=l;switch(n){case"style":i=Dl(t);break;case"script":i=Ll(t)}if(!(On.has(i)||(t=it({rel:"preload",href:n==="image"&&e&&e.imageSrcSet?void 0:t,as:n},e),On.set(i,t),a.querySelector(l)!==null||n==="style"&&a.querySelector(fu(i))||n==="script"&&a.querySelector(du(i))))){var u=a.createElement("link");kt(u,"link",t),n==="style"&&(u[hc]=!0,u.onload=u.onerror=function(){w0(u)}),Ot(u),a.head.appendChild(u)}}}function o2(t,n){Te.m(t,n);var e=Yl;if(e&&t){var a=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+zn(a)+'"][href="'+zn(t)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Ll(t)}if(!On.has(i)&&(t=it({rel:"modulepreload",href:t},n),On.set(i,t),e.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector(du(i)))return}a=e.createElement("link"),kt(a,"link",t),Ot(a),e.head.appendChild(a)}}}function s2(t,n,e){Te.S(t,n,e);var a=Yl;if(a&&t){var l=dl(a).hoistableStyles,i=Dl(t);n=n||"default";var u=l.get(i);if(!u){var c={loading:0,preload:null};if(u=a.querySelector(fu(i)))c.loading=5;else{t=it({rel:"stylesheet",href:t,"data-precedence":n},e),(e=On.get(i))&&bf(t,e);var r=u=a.createElement("link");Ot(r),kt(r,"link",t),r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),r.addEventListener("load",function(){c.loading|=1}),r.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ic(u,n,a)}u={type:"stylesheet",instance:u,count:1,state:c},l.set(i,u)}}}function f2(t,n){Te.X(t,n);var e=Yl;if(e&&t){var a=dl(e).hoistableScripts,l=Ll(t),i=a.get(l);i||(i=e.querySelector(du(l)),i||(t=it({src:t,async:!0},n),(n=On.get(l))&&Sf(t,n),i=e.createElement("script"),Ot(i),kt(i,"link",t),e.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function d2(t,n){Te.M(t,n);var e=Yl;if(e&&t){var a=dl(e).hoistableScripts,l=Ll(t),i=a.get(l);i||(i=e.querySelector(du(l)),i||(t=it({src:t,async:!0,type:"module"},n),(n=On.get(l))&&Sf(t,n),i=e.createElement("script"),Ot(i),kt(i,"link",t),e.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Pm(t,n,e,a){var l=(l=Re.current)?Fi(l):null;if(!l)throw Error(S(446));switch(t){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(e=Dl(e.href),n=dl(l).hoistableStyles,a=n.get(e),a||(a={type:"style",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){t=Dl(e.href);var i=dl(l).hoistableStyles,u=i.get(t);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=l.querySelector(fu(t)))?i._p||(u.instance=i,u.state.loading=5):(i=On.get(t),i||(i={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},On.set(t,i)),m2(l,t,i,u.state))),n&&a===null)throw Error(S(528,""));return u}if(n&&a!==null)throw Error(S(529,""));return null;case"script":return n=e.async,e=e.src,typeof e=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(e=Ll(e),n=dl(l).hoistableScripts,a=n.get(e),a||(a={type:"script",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(S(444,t))}}function Dl(t){return'href="'+zn(t)+'"'}function fu(t){return'link[rel="stylesheet"]['+t+"]"}function $p(t){return it({},t,{"data-precedence":t.precedence,precedence:null})}function m2(t,n,e,a){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[hc]!==!0){a.loading=1;return}}else n=t.createElement("link"),n[hc]=!0,n.onload=n.onerror=w0.bind(null,n),kt(n,"link",e),Ot(n),t.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Ll(t){return'[src="'+zn(t)+'"]'}function du(t){return"script[async]"+t}function $m(t,n,e){if(n.count++,n.instance===null)switch(n.type){case"style":var a=t.querySelector('style[data-href~="'+zn(e.href)+'"]');if(a)return n.instance=a,Ot(a),a;var l=it({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),Ot(a),kt(a,"style",l),ic(a,e.precedence,t),n.instance=a;case"stylesheet":l=Dl(e.href);var i=t.querySelector(fu(l));if(i)return n.state.loading|=4,n.instance=i,Ot(i),i;a=$p(e),(l=On.get(l))&&bf(a,l),i=(t.ownerDocument||t).createElement("link"),Ot(i);var u=i;return u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),kt(i,"link",a),n.state.loading|=4,ic(i,e.precedence,t),n.instance=i;case"script":return i=Ll(e.src),(l=t.querySelector(du(i)))?(n.instance=l,Ot(l),l):(a=e,(l=On.get(i))&&(a=it({},e),Sf(a,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ot(l),kt(l,"link",a),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(S(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,ic(a,e.precedence,t));return n.instance}function ic(t,n,e){for(var a=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===n)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(n=e.nodeType===9?e.head:e,n.insertBefore(t,n.firstChild))}function bf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Sf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var uc=null;function t0(t,n,e){if(uc===null){var a=new Map,l=uc=new Map;l.set(e,a)}else l=uc,a=l.get(e),a||(a=new Map,l.set(e,a));if(a.has(t))return a;for(a.set(t,null),e=e.getElementsByTagName(t),l=0;l<e.length;l++){var i=e[l];if(!(i[iu]||i[_t]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(n)||"";u=t+u;var c=a.get(u);c?c.push(i):a.set(u,[i])}}return a}function Us(t,n,e){t=t.ownerDocument||t,t.head.insertBefore(e,n==="title"?t.querySelector("head > title"):null)}function h2(t,n,e){if(e===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function n0(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function tv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function nv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function e0(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=nv(n),t.suspenseyImages.push(n)),t=g2.bind(t),n.decode().then(t,t))}function p2(t,n,e,a){if(e.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var l=Dl(a.href),i=n.querySelector(fu(l));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Pi.bind(t),n.then(t,t)),e.state.loading|=4,e.instance=i,Ot(i);return}i=n.ownerDocument||n,a=$p(a),(l=On.get(l))&&bf(a,l),i=i.createElement("link"),Ot(i);var u=i;u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),kt(i,"link",a),e.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(e,n),(n=e.state.preload)&&(e.state.loading&3)===0&&(t.count++,e=Pi.bind(t),n.addEventListener("load",e),n.addEventListener("error",e))}}var cc=0;function v2(t,n){return t.stylesheets&&t.count===0&&rc(t,t.stylesheets),0<t.count||0<t.imgCount?function(e){var a=setTimeout(function(){if(t.stylesheets&&rc(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+n);0<t.imgBytes&&cc===0&&(cc=62500*Iy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&rc(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>cc?50:800)+n);return t.unsuspend=e,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function ev(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)rc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Pi(){this.count--,ev(this)}function g2(){this.imgCount--,ev(this)}var Hc=null;function rc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hc=new Map,n.forEach(y2,t),Hc=null,Pi.call(t))}function y2(t,n){if(!(n.state.loading&4)){var e=Hc.get(t);if(e)var a=e.get(null);else{e=new Map,Hc.set(t,e);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(e.set(u.dataset.precedence,u),a=u)}a&&e.set(null,a)}l=n.instance,u=l.getAttribute("data-precedence"),i=e.get(u)||a,i===a&&e.set(null,l),e.set(u,l),this.count++,a=Pi.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var _l={$$typeof:Kn,Provider:null,Consumer:null,_currentValue:ya,_currentValue2:ya,_threadCount:0};function b2(t,n,e,a,l,i,u,c,r){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jr(0),this.hiddenUpdates=jr(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.transitionTypes=null,this.incompleteTransitions=new Map}function av(t,n,e,a,l,i,u,c,r,o,s,p){return t=new b2(t,n,e,u,r,o,s,p,c),n=1,i===!0&&(n|=24),i=$t(3,null,null,n),t.current=i,i.stateNode=t,n=js(),n.refCount++,t.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:e,cache:n},Gs(i),t}function lv(t){return t?(t=rl,t):rl}function iv(t,n,e,a,l,i){l=lv(l),a.context===null?a.context=l:a.pendingContext=l,a=Xe(n),a.payload={element:e},i=i===void 0?null:i,i!==null&&(a.callback=i),e=Qe(t,a,n),e!==null&&(tn(e,t,n),Ci(e,t,n))}function a0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var e=t.retryLane;t.retryLane=e!==0&&e<n?e:n}}function Uf(t,n){a0(t,n),(t=t.alternate)&&a0(t,n)}function uv(t){if(t.tag===13||t.tag===31){var n=Ia(t,67108864);n!==null&&tn(n,t,67108864),Uf(t,67108864)}}function l0(t){if(t.tag===13||t.tag===31){var n=pn();n=ws(n);var e=Ia(t,n);e!==null&&tn(e,t,n),Uf(t,n)}}var Ml=!0;function S2(t,n,e,a){var l=I.T;I.T=null;var i=W.p;try{W.p=2,Tf(t,n,e,a)}finally{W.p=i,I.T=l}}function U2(t,n,e,a){var l=I.T;I.T=null;var i=W.p;try{W.p=8,Tf(t,n,e,a)}finally{W.p=i,I.T=l}}function Tf(t,n,e,a){if(Ml){var l=Ts(a);if(l===null)ro(t,n,a,qc,e),i0(t,a);else if(x2(l,t,n,e,a))a.stopPropagation();else if(i0(t,a),n&4&&-1<T2.indexOf(t)){for(;l!==null;){var i=kl(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=ma(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var r=1<<31-hn(u);c.entanglements[1]|=r,u&=~r}ae(i),(Z&6)===0&&(_c=dn()+500,su(0,!1))}}break;case 31:case 13:c=Ia(i,2),c!==null&&tn(c,i,2),tr(),Uf(i,2)}if(i=Ts(a),i===null&&ro(t,n,a,qc,e),i===l)break;l=i}l!==null&&a.stopPropagation()}else ro(t,n,a,null,e)}}function Ts(t){return t=Cs(t),xf(t)}var qc=null;function xf(t){if(qc=null,t=va(t),t!==null){var n=nu(t);if(n===null)t=null;else{var e=n.tag;if(e===13){if(t=f0(n),t!==null)return t;t=null}else if(e===31){if(t=d0(n),t!==null)return t;t=null}else if(e===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return qc=t,null}function cv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(kg()){case y0:return 2;case b0:return 8;case mc:case Hg:return 32;case S0:return 268435456;default:return 32}default:return 32}}var xs=!1,Je=null,Fe=null,Pe=null,$i=new Map,tu=new Map,ke=[],T2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function i0(t,n){switch(t){case"focusin":case"focusout":Je=null;break;case"dragenter":case"dragleave":Fe=null;break;case"mouseover":case"mouseout":Pe=null;break;case"pointerover":case"pointerout":$i.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":tu.delete(n.pointerId)}}function bi(t,n,e,a,l,i){return t===null||t.nativeEvent!==i?(t={blockedOn:n,domEventName:e,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},n!==null&&(n=kl(n),n!==null&&uv(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function x2(t,n,e,a,l){switch(n){case"focusin":return Je=bi(Je,t,n,e,a,l),!0;case"dragenter":return Fe=bi(Fe,t,n,e,a,l),!0;case"mouseover":return Pe=bi(Pe,t,n,e,a,l),!0;case"pointerover":var i=l.pointerId;return $i.set(i,bi($i.get(i)||null,t,n,e,a,l)),!0;case"gotpointercapture":return i=l.pointerId,tu.set(i,bi(tu.get(i)||null,t,n,e,a,l)),!0}return!1}function rv(t){var n=va(t.target);if(n!==null){var e=nu(n);if(e!==null){if(n=e.tag,n===13){if(n=f0(e),n!==null){t.blockedOn=n,Dd(t.priority,function(){l0(e)});return}}else if(n===31){if(n=d0(e),n!==null){t.blockedOn=n,Dd(t.priority,function(){l0(e)});return}}else if(n===3&&e.stateNode.current.memoizedState.isDehydrated){t.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}t.blockedOn=null}function oc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var e=Ts(t.nativeEvent);if(e===null){e=t.nativeEvent;var a=new e.constructor(e.type,e);No=a,e.target.dispatchEvent(a),No=null}else return n=kl(e),n!==null&&uv(n),t.blockedOn=e,!1;n.shift()}return!0}function u0(t,n,e){oc(t)&&e.delete(n)}function A2(){xs=!1,Je!==null&&oc(Je)&&(Je=null),Fe!==null&&oc(Fe)&&(Fe=null),Pe!==null&&oc(Pe)&&(Pe=null),$i.forEach(u0),tu.forEach(u0)}function Ru(t,n){t.blockedOn===n&&(t.blockedOn=null,xs||(xs=!0,Nt.unstable_scheduleCallback(Nt.unstable_NormalPriority,A2)))}var Vu=null;function c0(t){Vu!==t&&(Vu=t,Nt.unstable_scheduleCallback(Nt.unstable_NormalPriority,function(){Vu===t&&(Vu=null);for(var n=0;n<t.length;n+=3){var e=t[n],a=t[n+1],l=t[n+2];if(typeof a!="function"){if(xf(a||e)===null)continue;break}var i=kl(e);i!==null&&(t.splice(n,3),n-=3,Go(i,{pending:!0,data:l,method:e.method,action:a},a,l))}}))}function Il(t){function n(r){return Ru(r,t)}Je!==null&&Ru(Je,t),Fe!==null&&Ru(Fe,t),Pe!==null&&Ru(Pe,t),$i.forEach(n),tu.forEach(n);for(var e=0;e<ke.length;e++){var a=ke[e];a.blockedOn===t&&(a.blockedOn=null)}for(;0<ke.length&&(e=ke[0],e.blockedOn===null);)rv(e),e.blockedOn===null&&ke.shift();if(e=(t.ownerDocument||t).$$reactFormReplay,e!=null)for(a=0;a<e.length;a+=3){var l=e[a],i=e[a+1],u=l[en]||null;if(typeof i=="function")u||c0(e);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[en]||null)c=u.formAction;else if(xf(l)!==null)continue}else c=u.action;typeof c=="function"?e[a+1]=c:(e.splice(a,3),a-=3),c0(e)}}}function ov(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),a||setTimeout(e,20)}function e(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(e,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function Af(t){this._internalRoot=t}ar.prototype.render=Af.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(S(409));var e=n.current,a=pn();iv(e,a,t,n,null,null)};ar.prototype.unmount=Af.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;iv(t.current,2,null,t,null,null),tr(),n[Bl]=null}};function ar(t){this._internalRoot=t}ar.prototype.unstable_scheduleHydration=function(t){if(t){var n=N0();t={blockedOn:null,target:t,priority:n};for(var e=0;e<ke.length&&n!==0&&n<ke[e].priority;e++);ke.splice(e,0,t),e===0&&rv(t)}};var r0=o0.version;if(r0!=="19.3.1")throw Error(S(527,r0,"19.3.1"));W.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(S(188)):(t=Object.keys(t).join(","),Error(S(268,t)));return t=zg(n),t=t!==null?m0(t):null,t=t===null?null:t.stateNode,t};var z2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Si=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Si.isDisabled&&Si.supportsFiber))try{eu=Si.inject(z2),mn=Si}catch{}var Si;lr.createRoot=function(t,n){if(!s0(t))throw Error(S(299));var e=!1,a="",l=Rh,i=Vh,u=Xh;return n!=null&&(n.unstable_strictMode===!0&&(e=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=av(t,1,!1,null,null,e,a,null,l,i,u,ov),t[Bl]=n.current,pf(t),new Af(n)};lr.hydrateRoot=function(t,n,e){if(!s0(t))throw Error(S(299));var a=!1,l="",i=Rh,u=Vh,c=Xh,r=null;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError),e.formState!==void 0&&(r=e.formState)),n=av(t,1,!0,n,e??null,a,l,r,i,u,c,ov),n.context=lv(null),e=n.current,a=pn(),a=ws(a),l=Xe(a),l.callback=null,Qe(e,l,a),e=a,n.current.lanes=e,lu(n,e),ae(n),t[Bl]=n.current,pf(t),new ar(n)};lr.version="19.3.1"});var mv=jn((Gb,dv)=>{"use strict";function fv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fv)}catch(t){console.error(t)}}fv(),dv.exports=sv()});var d=Yn(ze());var Xa={};Fv(Xa,{AdminPanel:()=>q,Alert:()=>Pl,Avatar:()=>li,Badge:()=>Ee,Breadcrumbs:()=>Kl,Button:()=>H,Calendar:()=>ci,Card:()=>Gn,Chart:()=>ai,Confirmation:()=>ti,Dashboard:()=>Wl,DonutChart:()=>ii,Drawer:()=>Ar,FileUpload:()=>Ra,Form:()=>un,FormBuilder:()=>si,Icon:()=>Ln,Kanban:()=>ri,MediaManager:()=>oi,Modal:()=>Fl,Navbar:()=>ca,Notification:()=>$l,Pagination:()=>Ga,Repeater:()=>ni,RichTextEditor:()=>ei,SchemaFields:()=>sa,Select:()=>Ne,Sidebar:()=>ra,Spark:()=>Va,StatCard:()=>oa,Table:()=>ui,Tabs:()=>Jl,TextArea:()=>Nr,TextInput:()=>ln,VirtualList:()=>Ql,Widget:()=>F,usePanel:()=>we,useResource:()=>Xl});var bt=Yn(ze(),1),ct=Yn(ze(),1),T=Yn(Vl(),1),ue=Yn(ze(),1),D=Yn(Vl(),1);function Xl(t,{revision:n=0,delay:e=0}={}){let[a,l]=(0,bt.useState)(0),[i,u]=(0,bt.useState)({}),c=JSON.stringify([t,n,a]);(0,bt.useEffect)(()=>{if(!t)return;let o=new AbortController,s=setTimeout(async()=>{try{let p=await fetch(t,{signal:o.signal});if(!p.ok)throw Error("Resource request failed ("+p.status+")");let f=await p.json();o.signal.aborted||u({key:c,data:f})}catch(p){o.signal.aborted||u({key:c,error:p})}},e);return()=>{clearTimeout(s),o.abort()}},[c,t,e]);let r=i.key===c;return{data:r?i.data:void 0,error:r?i.error:void 0,loading:!!t&&!r,refresh:()=>l(o=>o+1)}}function Ga({page:t,size:n,total:e,onChange:a,previous:l="Previous",next:i="Next",disabled:u=!1,compact:c=!1}){let r=Math.min(e,(t+1)*n);return c?(0,bt.createElement)("div",{className:"pages"},(e?t*n+1:0)+"\u2013"+r+" of "+e+" ",(0,bt.createElement)("button",{type:"button",className:"btn",title:"Previous page",disabled:t<=0,onClick:()=>a(t-1)},l),(0,bt.createElement)("button",{type:"button",className:"btn",title:"Next page",disabled:u||r>=e,onClick:()=>a(t+1)},i)):(0,bt.createElement)("nav",{"aria-label":"Pagination"},(0,bt.createElement)("button",{type:"button",disabled:t<=0,onClick:()=>a(t-1)},l),(0,bt.createElement)("span",{"aria-live":"polite"},(e?t*n+1:0)+"\u2013"+r+" of "+e),(0,bt.createElement)("button",{type:"button",disabled:u||r>=e,onClick:()=>a(t+1)},i))}function Ql({items:t,height:n,rowHeight:e,renderRow:a,overscan:l=4,label:i="Records"}){let u=(0,bt.useRef)(null),[c,r]=(0,bt.useState)(0);if((0,bt.useEffect)(()=>{u.current&&r(u.current.scrollTop)},[t.length,n,e]),!(n>0&&e>0))throw Error("Positive dimensions required");let o=Math.max(0,Math.floor(Math.min(c,Math.max(0,t.length*e-n))/e)-l);return(0,bt.createElement)("div",{ref:u,role:"list","aria-label":i,tabIndex:0,onScroll:s=>r(s.currentTarget.scrollTop),style:{height:n,overflow:"auto"}},(0,bt.createElement)("div",{style:{height:t.length*e,position:"relative"}},t.slice(o,o+Math.ceil(n/e)+2*l+1).map((s,p)=>{let f=p+o;return(0,bt.createElement)("div",{key:f,role:"listitem","aria-setsize":t.length,"aria-posinset":f+1,style:{position:"absolute",top:f*e,height:e,width:"100%"}},a(s,f))})))}var ld=(0,ct.createContext)({}),Cn=(...t)=>t.filter(Boolean).join(" ");function we(){return(0,ct.useContext)(ld)}function Ln({name:t,fallback:n=null,...e}){let a=we().icons?.[t];return a?(0,T.jsx)(a,{...e}):n}function q({brand:t,theme:n="light",tokens:e={},icons:a={},classes:l={},density:i,sidebar:u,navbar:c,children:r,className:o,style:s,...p}){let[f,v]=(0,ct.useState)(!1),b=()=>v(!1);return(0,ct.useEffect)(()=>{if(!f)return;let U=w=>{w.key==="Escape"&&b()};return window.addEventListener("keydown",U),()=>window.removeEventListener("keydown",U)},[f]),(0,T.jsx)(ld.Provider,{value:{brand:t,theme:n,tokens:e,icons:a,classes:l,closeMenu:b},children:(0,T.jsxs)("div",{...p,"data-panelkit":"",className:Cn("pk app",f&&"menu",n==="dark"&&"dark",i,o),style:{...Object.fromEntries(Object.entries(e).map(([U,w])=>["--"+U,w])),...s},children:[u&&f&&(0,T.jsx)("button",{type:"button","aria-label":"Close navigation",className:"veil",onClick:b}),u,c||u?(0,T.jsxs)("div",{className:"workspace",style:u?void 0:{marginLeft:0},children:[u&&(0,T.jsx)("button",{type:"button",className:"mobile pk-menu btn","aria-label":"Open navigation","aria-expanded":f,onClick:()=>v(!0),children:(0,T.jsx)(Ln,{name:"menu",fallback:"\u2630"})}),c,(0,T.jsx)("main",{children:r})]}):r]})})}function Zl(t,n,e){function a({className:l,...i}){let{classes:u}=we();return ct.default.createElement(t,{...i,className:Cn(n,u?.[e],l)})}return a.displayName=e,a}var Gn=Zl("section","box","Card"),F=Zl("section","box pk-pad","Widget"),Wl=Zl("div","metrics","Dashboard"),ca=Zl("header","","Navbar"),H=Zl("button","btn","Button");function ra({items:t=[],active:n,onSelect:e,children:a,className:l,...i}){let{brand:u,classes:c,closeMenu:r}=we();return(0,T.jsxs)("aside",{...i,className:Cn(c?.Sidebar,l),children:[t.length>0&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("div",{className:"pk-pad",children:(0,T.jsx)("b",{children:u})}),(0,T.jsx)("nav",{children:t.map(({id:o,label:s,icon:p,badge:f})=>(0,T.jsxs)("button",{type:"button","aria-current":n===o?"page":void 0,className:n===o?"selected":"",onClick:()=>{r?.(),e?.(o)},children:[(0,T.jsx)(Ln,{name:o,fallback:p}),s,f!=null&&(0,T.jsx)("em",{children:f})]},o))})]}),a]})}function Kl({items:t,separator:n=(0,T.jsx)(Ln,{name:"separator",fallback:"\u203A"}),children:e,...a}){return(0,T.jsx)("div",{"aria-label":"Breadcrumb",...a,className:Cn("breadcrumb",a.className),children:t?t.map((l,i)=>(0,T.jsxs)(ct.default.Fragment,{children:[i>0&&n,i===t.length-1?(0,T.jsx)("b",{"aria-current":"page",children:l}):l]},i)):e})}function Jl({items:t,value:n,onChange:e,label:a="Sections",className:l,...i}){let u=(0,ct.useId)(),[c,r]=(0,ct.useState)(0),o=Math.max(0,t.findIndex(p=>p.id===(n??t[c]?.id)));function s(p){r(p),e?.(t[p].id)}return(0,T.jsxs)("div",{...i,className:Cn("pk-tabs",l),children:[(0,T.jsx)("div",{role:"tablist","aria-label":a,children:t.map((p,f)=>(0,T.jsx)("button",{type:"button",role:"tab",tabIndex:o===f?0:-1,"aria-selected":f===o,id:u+f,"aria-controls":u+"p"+f,onClick:()=>s(f),onKeyDown:v=>{let b={ArrowLeft:f-1,ArrowRight:f+1,Home:0,End:t.length-1}[v.key];typeof b=="number"&&(v.preventDefault(),b=(b+t.length)%t.length,s(b),v.currentTarget.parentElement.children[b].focus())},children:p.label},p.id))}),t.map((p,f)=>(0,T.jsx)("div",{role:"tabpanel",id:u+"p"+f,"aria-labelledby":u+f,hidden:f!==o,children:f===o&&p.content},p.id))]})}function oa({label:t,title:n,value:e,icon:a,color:l="var(--accent)",data:i,children:u,trend:c,className:r,...o}){return(0,T.jsxs)(Gn,{...o,className:Cn("kpi",r),children:[(0,T.jsxs)("div",{className:"kname",children:[a&&(0,T.jsx)("span",{style:{color:l,background:"color-mix(in srgb,"+l+" 11%,transparent)"},children:a}),t??n]}),(0,T.jsx)("strong",{children:e}),c&&(0,T.jsx)("div",{className:"trend",children:c}),u,i?.length>0&&(0,T.jsx)(Va,{data:i,color:l})]})}function Fl({open:t=!0,onClose:n,children:e,center:a=!0,className:l,...i}){let u=(0,ct.useRef)(null);return(0,ct.useEffect)(()=>{let c=u.current;if(t&&c)return c.showModal(),()=>c.close()},[t]),t?(0,T.jsx)("dialog",{"aria-label":"Dialog",...i,ref:u,className:Cn(a&&"center",l),onCancel:c=>{c.preventDefault(),n?.()},onClick:c=>{c.target===u.current&&n?.()},children:e}):null}function Ar(t){return(0,T.jsx)(Fl,{...t,center:!1})}function Pl({children:t,...n}){return(0,T.jsx)("div",{role:"alert",...n,children:t})}function $l({onClose:t,children:n,duration:e=0,className:a,...l}){return(0,ct.useEffect)(()=>{if(e>0&&t){let i=setTimeout(t,e);return()=>clearTimeout(i)}},[e,t]),(0,T.jsxs)("div",{role:"status",...l,className:Cn("toast",a),children:[n,t&&(0,T.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:t,children:(0,T.jsx)(Ln,{name:"close",fallback:"\xD7"})})]})}function ti({onConfirm:t,onClose:n,title:e="Confirm",confirmLabel:a="Confirm",cancelLabel:l="Cancel",children:i,...u}){return(0,T.jsx)(Fl,{...u,"aria-label":e,onClose:n,children:(0,T.jsxs)("div",{className:"pk-pad",children:[(0,T.jsx)("h2",{children:e}),i,(0,T.jsxs)("div",{className:"pk-row",children:[(0,T.jsx)(H,{type:"button",onClick:n,children:l}),(0,T.jsx)(H,{type:"button",className:"primary",onClick:t,children:a})]})]})})}function un({onValues:t,onSubmit:n,children:e,...a}){return(0,T.jsx)("form",{...a,onSubmit:l=>{t?(l.preventDefault(),t(new FormData(l.currentTarget),l)):n||l.preventDefault(),n?.(l)},children:e})}function zr(t){return function({label:e,options:a,children:l,error:i,wrapperClass:u,...c}){let r=(0,ct.useId)(),o=ct.default.createElement(t,{...c,"aria-label":c["aria-label"]??(typeof e=="string"?e:void 0),"aria-invalid":i?!0:void 0,"aria-describedby":i?r:c["aria-describedby"]},a?a.map(s=>(0,T.jsx)("option",{value:s.value??s,children:s.label??s},s.value??s)):l);return e?(0,T.jsxs)("label",{className:u,children:[e,o,i&&(0,T.jsx)("small",{role:"alert",id:r,children:i})]}):o}}var ln=zr("input"),Ne=zr("select"),Nr=zr("textarea");function Ra({maxBytes:t=1/0,onFiles:n,onError:e,onChange:a,...l}){return(0,T.jsx)(ln,{...l,type:"file",onChange:i=>{let u=[...i.target.files];if(u.some(c=>c.size>t)){i.target.value="",e?.("File too large");return}n?.(u),a?.(i)}})}function ni({items:t,onChange:n,renderItem:e,createItem:a=()=>"",addLabel:l="Add row",min:i=0,max:u=1/0,...c}){return(0,T.jsxs)("div",{...c,children:[t.map((r,o)=>(0,T.jsxs)("div",{className:"pk-row",children:[e(r,s=>n(t.map((p,f)=>f===o?s:p)),o),(0,T.jsx)(H,{type:"button",disabled:t.length<=i,"aria-label":"Remove row "+(o+1),onClick:()=>n(t.filter((s,p)=>o!==p)),children:"\xD7"})]},r?.id??o)),(0,T.jsx)(H,{type:"button",disabled:t.length>=u,onClick:()=>n([...t,a()]),children:l})]})}function ei({value:t,onChange:n,label:e="Content",name:a,children:l,...i}){let u=(0,ct.useRef)();function c(r){let o=u.current,s=o.selectionStart,p=o.selectionEnd;n(t.slice(0,s)+r+t.slice(s,p)+r+t.slice(p)),requestAnimationFrame(()=>{o.focus(),o.setSelectionRange(s+r.length,p+r.length)})}return(0,T.jsxs)("div",{...i,children:[(0,T.jsx)("div",{role:"toolbar","aria-label":"Formatting",className:"pk-row",children:[["Bold","**"],["Italic","_"],["Code","`"]].map(([r,o])=>(0,T.jsx)(H,{type:"button",onClick:()=>c(o),children:r},r))}),(0,T.jsx)("textarea",{"aria-label":e,name:a,ref:u,value:t,onChange:r=>n(r.target.value)}),(0,T.jsx)("div",{style:{whiteSpace:"pre-wrap"},children:t.split(/(\*\*.+?\*\*|_.+?_|\x60.+?\x60)/g).map((r,o)=>o%2?ct.default.createElement(r[0]==="*"?"strong":r[0]==="_"?"em":"code",{key:o},r.slice(r[0]==="*"?2:1,r[0]==="*"?-2:-1)):r)}),l]})}function xr(t,n,e,a){let l=t.map((i,u)=>[u*n/Math.max(1,t.length-1),e-i*e/a]);return l.map(([i,u],c)=>{if(!c)return"M0 "+u;let[r,o]=l[c-1],s=(r+i)/2;return"C"+s+" "+o+" "+s+" "+u+" "+i+" "+u}).join(" ")}function Va({data:t,color:n="var(--accent)"}){let e=(0,ct.useId)().replaceAll(":",""),a=xr(t,100,38,Math.max(1,...t));return(0,T.jsxs)("svg",{className:"spark",viewBox:"-2 -3 104 46",preserveAspectRatio:"none",children:[(0,T.jsx)("defs",{children:(0,T.jsxs)("linearGradient",{id:"spark"+e,x2:"0",y2:"1",children:[(0,T.jsx)("stop",{stopColor:n,stopOpacity:".21"}),(0,T.jsx)("stop",{offset:"1",stopColor:n,stopOpacity:"0"})]})}),(0,T.jsx)("path",{d:a+"V42H0Z",fill:"url(#spark"+e+")"}),(0,T.jsx)("path",{d:a,fill:"none",stroke:n,strokeWidth:"2.4",strokeLinecap:"round"})]})}function ai({data:t,prior:n=[],labels:e=[],type:a="area",title:l="Overview",format:i=String,axis:u=i,compareLabel:c="Compare",currentLabel:r="Current period",previousLabel:o="Previous period",checkIcon:s,className:p="",...f}){let v=t.length,b=a.toLowerCase(),U=(0,ct.useId)().replaceAll(":",""),w=n.length===v&&v>0,g=k=>e[k]??k+1,[h,m]=(0,ct.useState)(null),[y,A]=(0,ct.useState)(!0),E=w&&y,N=Math.max(...t,...E?n:[],1),z=10**Math.floor(Math.log10(N/4)),C=Math.ceil(N/4/z)*z,M=C*4,nt=k=>100*k/Math.max(v-1,1),yt=k=>100-k*100/M,Vt=xr(t,640,200,M);return(0,T.jsxs)(Gn,{...f,className:"revenue "+p,children:[(0,T.jsxs)("div",{className:"boxhead",children:[(0,T.jsx)("h2",{children:l}),w&&(0,T.jsxs)("button",{type:"button","aria-pressed":E,className:"compare "+(E?"on":""),onClick:()=>A(!E),children:[(0,T.jsx)("span",{"aria-hidden":"true",children:E&&(s??"\u2713")}),c]})]}),(0,T.jsxs)("div",{className:"key",children:[(0,T.jsxs)("span",{children:[(0,T.jsx)("i",{}),r]}),E&&(0,T.jsxs)("span",{children:[(0,T.jsx)("i",{}),o]})]}),(0,T.jsxs)("div",{className:"plot",tabIndex:0,onBlur:()=>m(null),onKeyDown:k=>{(k.key==="ArrowRight"||k.key==="ArrowLeft")&&(k.preventDefault(),m(at=>Math.min(v-1,Math.max(0,(at??-1)+(k.key==="ArrowRight"?1:-1)))))},onMouseLeave:()=>m(null),onPointerMove:k=>{let at=k.currentTarget.getBoundingClientRect();m(Math.min(v-1,Math.max(0,Math.round((k.clientX-at.left)/at.width*Math.max(v-1,1)))))},children:[[0,1,2,3,4].map(k=>(0,T.jsx)("div",{className:"axis",style:{top:k*25+"%"},children:(0,T.jsx)("span",{children:u(C*(4-k))})},k)),(0,T.jsxs)("svg",{viewBox:"0 0 640 200",preserveAspectRatio:"none",role:"img","aria-label":typeof l=="string"?l:"Chart",children:[(0,T.jsx)("defs",{children:(0,T.jsxs)("linearGradient",{id:U,x2:"0",y2:"1",children:[(0,T.jsx)("stop",{stopColor:"var(--accent)",stopOpacity:".25"}),(0,T.jsx)("stop",{offset:"1",stopColor:"var(--accent)",stopOpacity:".01"})]})}),b==="area"&&v>0&&(0,T.jsx)("path",{d:Vt+"V200H0Z",fill:"url(#"+U+")"}),E&&(0,T.jsx)("path",{d:xr(n,640,200,M),fill:"none",stroke:"var(--prior,#b9bfd2)",strokeDasharray:"5 5",strokeWidth:"2"}),b==="bar"?t.map((k,at)=>{let xt=420/v;return(0,T.jsx)("rect",{x:640*at/Math.max(v-1,1)-xt/2,y:200*(1-k/M),width:xt,height:200*k/M,rx:"3",fill:"var(--accent)"},at)}):(0,T.jsx)("path",{d:Vt,fill:"none",stroke:"var(--accent)",strokeWidth:"3",strokeLinejoin:"round"})]}),Array.from({length:Math.min(7,v)},(k,at)=>Math.round(at*Math.max(v-1,1)/Math.max(1,Math.min(7,v)-1))).map((k,at)=>(0,T.jsx)("span",{className:"tick t"+at,style:{left:nt(k)+"%"},children:g(k)},k)),h!==null&&h<v&&(0,T.jsxs)("div",{className:"guide",style:{left:nt(h)+"%"},children:[(0,T.jsx)("i",{style:{top:yt(t[h])+"%"}}),(0,T.jsxs)("div",{className:"tooltip",style:{[h<v/2?"left":"right"]:10},children:[g(h),(0,T.jsx)("b",{children:i(t[h])}),E&&(0,T.jsxs)(T.Fragment,{children:[o," ",i(n[h])]})]})]})]})]})}function li({name:t="",palette:n,className:e,style:a,...l}){let u=(n?.length?n:["#7250ad","#09796d","#3566b9","#c35629","#bd4877"])[(t.charCodeAt(0)||0)%5];return(0,T.jsx)("span",{...l,className:Cn("avatar",e),style:{color:u,background:"color-mix(in srgb,"+u+" 10%,transparent)",...a},children:t.split(" ").slice(0,2).map(c=>c[0]).join("").toUpperCase()})}function Ee({value:t,children:n,className:e,...a}){return(0,T.jsx)("span",{...a,className:Cn("pill",t&&"p"+t,e),children:n??t})}function ii({data:t,label:n,title:e,action:a,onSelect:l,className:i,...u}){let c=t.reduce((o,s)=>o+s.n,0),r=0;return(0,T.jsxs)(Gn,{...u,className:Cn("breakdown",i),children:[(0,T.jsxs)("div",{className:"boxhead",children:[(0,T.jsx)("h2",{children:e}),a]}),(0,T.jsxs)("div",{className:"ring",children:[(0,T.jsxs)("svg",{viewBox:"0 0 160 160","aria-label":"Distribution",role:"img",children:[(0,T.jsx)("circle",{cx:"80",cy:"80",r:"68",fill:"none",stroke:"var(--line)",strokeWidth:"18"}),t.map(o=>{let s=c?100*o.n/c:0,p=r;return r+=s,s>0&&(0,T.jsx)("circle",{cx:"80",cy:"80",r:"68",pathLength:"100",fill:"none",stroke:o.color,strokeWidth:"18",strokeDasharray:Math.max(.15,s-.65)+" 100",strokeDashoffset:-p,transform:"rotate(-90 80 80)"},o.name)})]}),(0,T.jsxs)("div",{children:[(0,T.jsx)("strong",{children:c}),n]})]}),(0,T.jsx)("div",{className:"legend",children:t.map(o=>(0,T.jsxs)("button",{type:"button",onClick:()=>l?.(o),children:[(0,T.jsx)("i",{style:{background:o.color}}),o.name,(0,T.jsx)("b",{children:o.n})]},o.name))})]})}var yg=t=>t.id;function ui({rows:t,columns:n,rowKey:e=yg,onRowClick:a,onSort:l,sortable:i=!1,searchable:u=!1,filters:c=[],paginated:r=!1,pageSize:o=10,bulkActions:s=[],empty:p="No records found",sortIcon:f,className:v="",...b}){let[U,w]=(0,ue.useState)(""),[g,h]=(0,ue.useState)({}),[m,y]=(0,ue.useState)(null),[A,E]=(0,ue.useState)(0),[N,z]=(0,ue.useState)([]),C=n.map(O=>typeof O=="string"?{key:O,label:O}:O),M=(O,Y)=>Y.value?Y.value(O):O[Y.key],nt=u||c.length?t.filter(O=>(!U||C.some(Y=>String(M(O,Y)??"").toLowerCase().includes(U.toLowerCase())))&&c.every(Y=>!g[Y.key]||String(O[Y.key])===g[Y.key])):t;if(m&&!l){let O=C.find(Y=>Y.key===m.key);O&&(nt=[...nt].sort((Y,ua)=>String(M(Y,O)??"").localeCompare(String(M(ua,O)??""),void 0,{numeric:!0})*m.d))}let yt=nt.length,Vt=Math.max(1,o),k=Math.min(A,Math.max(0,Math.ceil(yt/Vt)-1));r&&(nt=nt.slice(k*Vt,k*Vt+Vt));let at=nt.map(e),xt=nt.filter(O=>N.includes(e(O)));function vt(){E(0),z([])}return(0,D.jsxs)("div",{...b,className:"scroll "+v,children:[(u||c.length>0||s.length>0&&xt.length>0)&&(0,D.jsxs)("div",{className:"pk-row filters",children:[u&&(0,D.jsx)(ln,{type:"search","aria-label":"Search rows",placeholder:"Search\u2026",value:U,onChange:O=>{w(O.target.value),vt()}}),c.map(O=>(0,D.jsx)(Ne,{"aria-label":O.label,value:g[O.key]??"",onChange:Y=>{h({...g,[O.key]:Y.target.value}),vt()},options:[{value:"",label:O.label},...O.options]},O.key)),s.map(O=>(0,D.jsxs)(H,{type:"button",disabled:!xt.length,onClick:()=>{O.run(xt),z([])},children:[O.label," (",xt.length,")"]},O.label))]}),(0,D.jsxs)("table",{children:[(0,D.jsx)("thead",{children:(0,D.jsxs)("tr",{children:[s.length>0&&(0,D.jsx)("th",{children:(0,D.jsx)("input",{"aria-label":"Select page",type:"checkbox",checked:!!at.length&&xt.length===at.length,onChange:O=>z(O.target.checked?at:[])})}),C.map(O=>(0,D.jsx)("th",{"aria-sort":m?.key===O.key?m.d===1?"ascending":"descending":void 0,children:(i||l)&&O.sortable!==!1?(0,D.jsxs)("button",{type:"button",onClick:()=>{let Y=m?.key===O.key?-m.d:1;y({key:O.key,d:Y}),vt(),l?.(O.key,Y)},children:[O.label??O.key,f??(0,D.jsx)(Ln,{name:"sort",fallback:"\u2195"})]}):O.label??O.key},O.key))]})}),(0,D.jsx)("tbody",{children:nt.map(O=>(0,D.jsxs)("tr",{tabIndex:a?0:void 0,onClick:Y=>{Y.target.closest("input,button,a,select,textarea,label")||a?.(O)},onKeyDown:Y=>{Y.target===Y.currentTarget&&Y.key==="Enter"&&a?.(O)},children:[s.length>0&&(0,D.jsx)("td",{children:(0,D.jsx)("input",{type:"checkbox","aria-label":"Select "+e(O),checked:N.includes(e(O)),onChange:Y=>z(Y.target.checked?[...N,e(O)]:N.filter(ua=>ua!==e(O)))})}),C.map(Y=>(0,D.jsx)("td",{children:Y.render?Y.render(O,M(O,Y)):M(O,Y)},Y.key))]},e(O)))})]}),!nt.length&&(0,D.jsx)("p",{className:"empty",children:p}),r&&(0,D.jsx)(Ga,{page:k,total:yt,size:Vt,onChange:O=>{E(O),z([])}})]})}function ci({value:t,onChange:n,events:e=[],locale:a,renderDay:l,...i}){let[u,c]=(0,ue.useState)(()=>new Date(t?t+"T12:00:00":Date.now())),r=u.getFullYear(),o=u.getMonth(),s=new Date(r,o,1).getDay(),p=(v,b)=>v.toLocaleDateString(a,b),f=v=>c(new Date(r,o+v,1));return(0,D.jsxs)("div",{...i,children:[(0,D.jsxs)("div",{className:"pk-row",children:[(0,D.jsx)(H,{type:"button","aria-label":"Previous month",onClick:()=>f(-1),children:"\u2039"}),(0,D.jsx)("b",{"aria-live":"polite",children:p(u,{year:"numeric",month:"long"})}),(0,D.jsx)(H,{type:"button","aria-label":"Next month",onClick:()=>f(1),children:"\u203A"})]}),(0,D.jsxs)("div",{className:"pk-month",children:[Array.from({length:7},(v,b)=>(0,D.jsx)("b",{children:p(new Date(2023,0,1+b),{weekday:"short"})},b)),Array.from({length:new Date(r,o+1,0).getDate()},(v,b)=>{let U=[r,String(o+1).padStart(2,"0"),String(b+1).padStart(2,"0")].join("-"),w=e.filter(g=>g.date===U);return(0,D.jsx)("button",{type:"button",style:{gridColumn:b===0?s+1:void 0},"aria-label":U,"aria-pressed":U===t,onClick:()=>n(U),children:l?l(U,w):(0,D.jsxs)(D.Fragment,{children:[b+1,w.map((g,h)=>(0,D.jsx)("small",{children:g.title},h))]})},U)})]})]})}function id(t,n){t.dataTransfer.setData("application/x-panelkit-index",String(n))}function ud(t,n,e){t.preventDefault();let a=t.dataTransfer.getData("application/x-panelkit-index");/^\d+$/.test(a)&&+a<n.length&&e(+a)}function ri({columns:t,items:n,onChange:e,renderItem:a=i=>i.title,...l}){let i=(u,c)=>e(n.map((r,o)=>o===u?{...r,column:c}:r));return(0,D.jsx)("div",{...l,className:"pk-board "+(l.className||""),children:t.map(u=>(0,D.jsxs)("section",{onDragOver:c=>c.preventDefault(),onDrop:c=>ud(c,n,r=>i(r,u.id)),children:[(0,D.jsx)("h3",{children:u.label}),n.map((c,r)=>c.column===u.id&&(0,D.jsxs)("article",{draggable:!0,onDragStart:o=>id(o,r),children:[a(c),(0,D.jsx)(Ne,{"aria-label":"Move "+c.title,value:u.id,onChange:o=>i(r,o.target.value),options:t.map(o=>({value:o.id,label:o.label}))})]},c.id))]},u.id))})}function oi({items:t,onUpload:n,onRemove:e,onSelect:a,renderItem:l,...i}){return(0,D.jsxs)("div",{...i,children:[n&&(0,D.jsx)(Ra,{multiple:!0,accept:"image/*",label:"Upload media",onFiles:n}),(0,D.jsx)("div",{className:"pk-gallery",children:t.map(u=>(0,D.jsxs)("article",{children:[(0,D.jsx)("button",{type:"button",onClick:()=>a?.(u),children:l?l(u):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("img",{loading:"lazy",src:u.src,alt:u.name}),u.name]})}),e&&(0,D.jsx)(H,{type:"button","aria-label":"Remove "+u.name,onClick:()=>e(u),children:"Remove"})]},u.id))})]})}function si({fields:t,onChange:n,types:e=["text","number","date","email","textarea","select"],...a}){function l(u,c){n(t.map((r,o)=>u===o?{...r,...c}:r))}function i(u,c){let r=t.slice();r.splice(c,0,...r.splice(u,1)),n(r)}return(0,D.jsxs)("div",{...a,children:[t.map((u,c)=>(0,D.jsxs)("div",{className:"pk-row",draggable:!0,onDragStart:r=>id(r,c),onDragOver:r=>r.preventDefault(),onDrop:r=>ud(r,t,o=>i(o,c)),children:[(0,D.jsx)(ln,{"aria-label":"Field label",value:u.label,onChange:r=>l(c,{label:r.target.value})}),(0,D.jsx)(Ne,{"aria-label":"Field type",options:e,value:u.type,onChange:r=>l(c,{type:r.target.value})}),u.type==="select"&&(0,D.jsx)(ln,{"aria-label":"Comma separated options",value:u.options?.join(",")??"",onChange:r=>l(c,{options:r.target.value.split(",")})}),(0,D.jsxs)("label",{children:[(0,D.jsx)("input",{type:"checkbox",checked:!!u.required,onChange:r=>l(c,{required:r.target.checked})}),"Required"]}),(0,D.jsx)(H,{type:"button",disabled:!c,"aria-label":"Move up",onClick:()=>i(c,c-1),children:"\u2191"}),(0,D.jsx)(H,{type:"button",disabled:c===t.length-1,"aria-label":"Move down",onClick:()=>i(c,c+1),children:"\u2193"}),(0,D.jsx)(H,{type:"button",onClick:()=>n(t.filter(r=>r!==u)),children:"Remove"})]},u.id)),(0,D.jsx)(H,{type:"button",className:"primary",onClick:()=>n([...t,{type:e[0],id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-"),label:"New field"}]),children:"Add field"})]})}function sa({fields:t,renderField:n,...e}){return(0,D.jsx)("div",{...e,className:"fields "+(e.className||""),children:t.map(a=>{let l=a.type==="select"?Ne:a.type==="textarea"?"textarea":ln;return(0,D.jsx)(ue.default.Fragment,{children:n?.(a)??(0,D.jsxs)("label",{children:[a.label,(0,D.jsx)(l,{"aria-label":a.label,name:a.id,required:a.required,...l===Ne?{options:a.options??[]}:l===ln?{type:a.type}:{}})]})},a.id)})})}var Hv=Yn(mv());var le=Yn(ze(),1);var x=Yn(Vl(),1);function zf(t){return typeof t=="string"&&t.startsWith("/")&&!t.startsWith("//")&&new URL(t,location.origin).origin===location.origin}function N2({p:t}){let[n,e]=(0,le.useState)(!1),a=zf(t.url)?t.url:"data:application/json,"+encodeURIComponent(t.simulateError?"invalid":JSON.stringify(t.data??[])),{loading:l,error:i,data:u,refresh:c}=Xl(n?null:a,{delay:t.delay});return(0,x.jsxs)(F,{children:[(0,x.jsx)("output",{children:n?"Paused":l?"Loading\u2026":i?"Could not load resource":JSON.stringify(u)}),(0,x.jsxs)("div",{className:"pk-row",children:[(0,x.jsx)(H,{onClick:c,children:"Refresh"}),(0,x.jsx)(H,{onClick:()=>e(!n),children:n?"Resume":"Pause"})]})]})}function w2({kind:t,p:n}){let e=Xa[t],[a,l]=(0,le.useState)(n.initial??n.value??"");return(0,x.jsx)(e,{label:n.label,name:n.name,value:a,onChange:i=>l(i.target.value),type:t==="TextInput"?n.type:void 0,options:t==="Select"?n.options:void 0,rows:t==="TextArea"?n.rows:void 0,placeholder:n.placeholder,disabled:n.disabled,maxLength:n.maxLength,required:n.required})}function E2({p:t}){let[n,e]=(0,le.useState)(t.items??[]),[a,l]=(0,le.useState)("");function i(u){for(let c of u){if(!/^image\/(png|jpeg|webp)$/.test(c.type)||c.size>5e6){l("Choose a PNG, JPEG or WebP up to 5 MB");continue}let r=new FileReader;r.onload=()=>e(o=>[...o,{id:crypto.randomUUID(),name:c.name,src:r.result}]),r.readAsDataURL(c)}}return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(oi,{items:n,onSelect:u=>l(u.name),onRemove:t.allowRemove===!1?void 0:u=>{e(n.filter(c=>c.id!==u.id)),l("")},onUpload:t.allowUpload===!1?void 0:i}),(0,x.jsx)("output",{children:a})]})}function hv({node:t}){let{kind:n,props:e,children:a=[]}=t,l=a.map((m,y)=>(0,x.jsx)(hv,{node:m},y)),[i,u]=(0,le.useState)(e.initial??null),[c,r]=(0,le.useState)(""),o=we(),s=()=>u(!1),p=a.length?l:e.text,f=e.title??e.heading,v=e.symbol==="Star"?"\u2605":e.symbol==="Diamond"?"\u25C6":e.symbol==="Heart"?"\u2665":e.symbol,b={...e.style},U=(0,le.useId)();function w(m,y){document.dispatchEvent(new CustomEvent("panelkit:action",{detail:{action:m,value:y,id:e.id??U}}))}let g=m=>{let y=Object.fromEntries(m);w(e.event??"submit",y),r("Submitted")};function h(){if(zf(e.href)){location.assign(e.href);return}w(e.event??"click",e.value),u(Number(i??0)+1)}switch(n){case"AdminPanel":return(0,x.jsx)(x.Fragment,{children:p});case"usePanel":return(0,x.jsxs)(F,{children:[(0,x.jsx)("h2",{children:o.brand}),e.showTheme&&(0,x.jsxs)("p",{children:["Theme: ",o.theme]})]});case"useResource":return(0,x.jsx)(N2,{p:e});case"Table":return(0,x.jsxs)(Gn,{children:[(0,x.jsx)(ui,{rows:e.rows??[],rowKey:m=>m[e.rowKey??"id"],columns:e.columns??Object.keys(e.rows?.[0]??{}),searchable:e.searchable,sortable:e.sortable,paginated:e.paginated??!!e.pageSize,pageSize:e.pageSize,filters:e.filters??[],bulkActions:(e.bulkActions??[]).map(m=>({label:m,run:y=>{w(m,y),r(y.length+" selected")}})),onRowClick:e.rowAction?m=>w(e.rowAction,m):void 0}),c&&(0,x.jsx)("output",{children:c})]});case"Pagination":{let m=i??0,y=e.pageSize??10,A=e.items??[];return(0,x.jsxs)(F,{children:[A.slice(m*y,(m+1)*y).map((E,N)=>(0,x.jsx)("p",{children:E},N)),(0,x.jsx)(Ga,{page:m,size:y,total:e.total??A.length,compact:e.compact,onChange:E=>{u(E),w("page",E)}})]})}case"VirtualList":return(0,x.jsx)(Ql,{items:e.items??Array.from({length:e.count??0},(m,y)=>(e.prefix??"")+(y+1)),height:e.height??240,rowHeight:e.rowHeight??44,overscan:e.overscan,renderRow:m=>(0,x.jsx)("div",{style:{padding:10,borderBottom:"1px solid var(--line)"},children:m})});case"Avatar":return(0,x.jsxs)("div",{className:"pk-row",children:[(0,x.jsx)(li,{name:e.name,palette:e.palette,style:{width:e.size,height:e.size,...b}}),e.name]});case"Badge":return(0,x.jsx)(Ee,{value:e.value,style:{textTransform:e.uppercase?"uppercase":"none",...b},children:p});case"Dashboard":return(0,x.jsx)(Wl,{style:{gridTemplateColumns:e.columns?"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+e.columns+" - 18px))),1fr))":void 0,...b},children:l});case"Card":case"Widget":{let m=Xa[n];return(0,x.jsxs)(m,{style:{padding:e.padding??20,...b},children:[f&&(0,x.jsx)("h2",{children:f}),p,e.progress!=null&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("progress",{style:{width:"100%",accentColor:"var(--accent)"},max:"100",value:e.progress}),e.progress,"%"]})]})}case"StatCard":return(0,x.jsx)(oa,{title:f,value:e.value,data:e.data,color:e.color,icon:e.icon,trend:e.trend&&(0,x.jsx)("b",{children:e.trend}),style:b,children:p});case"Chart":return(0,x.jsx)(ai,{data:e.data??[],type:e.type,title:f,labels:e.labels,prior:e.prior,format:m=>(e.currency??"")+m,style:b});case"DonutChart":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(ii,{data:e.data??[],title:f,label:e.label,onSelect:m=>{r(m.name+" \xB7 "+m.n),w("select",m)}}),(0,x.jsx)("output",{children:c})]});case"Spark":return(0,x.jsx)("div",{style:{position:"relative",isolation:"isolate",width:"100%",height:100,maxWidth:e.width,...b},children:(0,x.jsx)(Va,{data:e.data??[],color:e.color})});case"Form":return(0,x.jsxs)(un,{...zf(e.action)?{action:e.action,method:"post",onSubmit:()=>{}}:{onValues:g},style:b,children:[f&&(0,x.jsx)("h2",{children:f}),l,e.submitLabel&&(0,x.jsx)(H,{className:"primary",children:e.submitLabel}),(0,x.jsx)("output",{children:c})]});case"TextInput":case"TextArea":case"Select":return(0,x.jsx)(w2,{kind:n,p:e});case"FileUpload":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Ra,{name:e.name,label:e.label,multiple:e.multiple,accept:e.accept,maxBytes:(e.maxMB??5)*1048576,onFiles:m=>{r(m.map(y=>y.name).join(", ")),w("files",m)},onError:r}),(0,x.jsx)("output",{children:c})]});case"Repeater":return(0,x.jsx)(ni,{items:i??e.items??[],onChange:m=>{u(m),w("change",m)},min:e.min,max:e.max,addLabel:e.addLabel,renderItem:(m,y,A)=>(0,x.jsx)(ln,{name:e.name,"aria-label":"Row "+(A+1),value:m,onChange:E=>y(E.target.value)})});case"RichTextEditor":return(0,x.jsx)(ei,{label:e.label,name:e.name,value:i??"",onChange:u});case"FormBuilder":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(si,{fields:i??e.fields??[],types:e.types,onChange:m=>{u(m),w("schema",m)}}),e.preview&&(0,x.jsx)(un,{children:(0,x.jsx)(sa,{fields:i??e.fields??[]})})]});case"SchemaFields":return(0,x.jsx)(sa,{fields:e.fields??[]});case"Sidebar":return(0,x.jsx)(ra,{items:e.items,style:{position:"static",display:"flex",width:"100%",...b},active:i??e.items?.[0]?.id,onSelect:m=>{u(m),w("navigate",m)},children:p});case"Navbar":return(0,x.jsxs)(ca,{style:b,children:[f&&(0,x.jsx)("b",{children:f}),p]});case"Breadcrumbs":return(0,x.jsx)(Kl,{items:e.items,separator:e.separator});case"Tabs":return(0,x.jsx)(Jl,{items:(e.items??[]).map((m,y)=>({...m,content:l[y]??m.content})),value:i??void 0,onChange:u});case"Button":return(0,x.jsxs)(H,{type:e.type??"button",className:e.primary?"primary":"",disabled:e.disabled,style:b,onClick:h,children:[e.label??p,e.counter?" \xB7 "+(i??0):""]});case"Icon":return(0,x.jsx)(Ln,{name:e.name??"symbol",fallback:(0,x.jsx)("span",{style:{fontSize:e.size,color:"var(--accent)",...b},children:v})});case"Alert":return i?(0,x.jsx)(H,{onClick:s,children:"Show alert"}):(0,x.jsxs)(Pl,{children:[e.message??p,e.dismissible&&(0,x.jsx)(H,{onClick:()=>u(!0),children:"Dismiss"})]});case"Notification":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(H,{onClick:()=>u(!0),children:e.label??"Show notification"}),i&&(0,x.jsx)($l,{duration:e.duration,onClose:s,children:e.message??p})]});case"Drawer":case"Modal":case"Confirmation":{let m=Xa[n];return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(H,{className:"primary",onClick:()=>u(!0),children:e.trigger??"Open "+n.toLowerCase()}),n==="Confirmation"?(0,x.jsx)(ti,{title:f,open:!!i,onClose:s,confirmLabel:e.confirmLabel,cancelLabel:e.cancelLabel,onConfirm:()=>{s(),w(e.event??"confirm",!0),r("Confirmed")},children:p}):(0,x.jsx)(m,{open:!!i,"aria-label":f,onClose:s,children:(0,x.jsxs)("div",{style:{padding:24},children:[(0,x.jsx)("h2",{children:f}),p,(0,x.jsx)(H,{onClick:s,children:e.action??"Close"})]})}),(0,x.jsx)("output",{children:c})]})}case"Calendar":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(ci,{value:i??void 0,onChange:m=>{u(m),w("date",m)},locale:e.locale,events:e.events}),(0,x.jsx)("output",{children:i})]});case"Kanban":return(0,x.jsx)(ri,{columns:e.columns,items:i??e.items??[],onChange:m=>{u(m),w("move",m)}});case"MediaManager":return(0,x.jsx)(E2,{p:e});default:throw Error("Unknown component "+n)}}function pv({nodes:t}){let[n,e]=(0,le.useState)(null),a=t[0],l=a.props,i=a.kind==="AdminPanel",u=i?l.navigation:null,c=i?a.children:t,r=n??u?.[0]?.id,o=Object.fromEntries(Object.entries(l.icons??{}).map(([s,p])=>[s,()=>(0,x.jsx)("span",{children:p})]));return(0,x.jsxs)(q,{className:"native",theme:l.theme,brand:l.brand,density:l.density,icons:o,tokens:{accent:l.accent??"#635bff",link:l.accent??"#635bff",radius:(l.radius??15)+"px",...l.tokens},sidebar:u?.length?(0,x.jsx)(ra,{items:u,active:r,onSelect:e}):null,navbar:i?(0,x.jsxs)(ca,{children:[(0,x.jsx)("b",{children:l.brand}),r]}):null,children:[(0,x.jsx)("style",{children:".native .wrap{padding:clamp(12px,4vw,32px);display:grid;gap:16px;min-width:0;align-content:center;min-height:100vh}.native .wrap>*{min-width:0;overflow-wrap:anywhere}.native form>*{margin-block:10px}.native input[type=file]{display:block;width:100%;max-width:100%}.native .pk-gallery article{grid-template-columns:minmax(0,1fr)}.native .spark:only-child{display:block;width:100%;height:100%;inset:0}.native .kpi .spark{display:block}@media(max-width:450px){.native table :is(td,th){padding:10px 4px;font-size:12px}.native .filters input{width:100%}}"}),(0,x.jsx)("div",{className:i?void 0:"wrap",style:i?{display:"grid",gap:16}:void 0,children:c.map((s,p)=>!u||!s.props.section||s.props.section===r?(0,x.jsx)("div",{style:{minWidth:0},"data-component":s.kind,children:(0,x.jsx)(hv,{node:s})},p):null)})]})}var X=(t,n={},...e)=>({kind:t,props:n,children:e});function vv(t,n){let{theme:e,accent:a,radius:l,...i}=n,u=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],c=[{id:"name",label:"Product",type:"text",required:!0},{id:"size",label:"Size",type:"select",options:["S","M","L"]}],r=[{id:"Overview",label:"Overview"},{id:"Orders",label:"Orders"}],o=v=>X("Form",{},v),s=(v,b,U)=>X("StatCard",{title:v,value:b,...U?{section:U}:{},...n.showTrend?{trend:"+12%"}:{}});function p(){switch(t){case"Table":return X(t,{rows:u,columns:["name","status","price"],pageSize:n.pageSize,searchable:n.searchable,sortable:n.sortable,...n.filters?{filters:[{key:"status",label:"All statuses",options:["Active","Draft"]}]}:{},...n.bulkActions?{bulkActions:["Select"]}:{}});case"Pagination":return X(t,{...i,items:u.map(v=>v.name)});case"VirtualList":return X(t,{...i,count:1e4,prefix:"Shipment #"});case"Avatar":return X(t,{...i,palette:[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[n.palette]]});case"Dashboard":return X(t,{columns:n.columns},s("Revenue","$8,420"),s("Orders","240"),s("Customers","112"));case"Card":return X(t,{heading:n.heading,padding:n.padding},X("Badge",{value:"Active"}),...n.showAction?[X("Button",{label:"Save collection",primary:!0,counter:!0})]:[]);case"StatCard":return X(t,{title:n.title,value:n.value,...n.sparkline?{data:[5,7,6,10,8,11,9,15]}:{},...n.trend?{trend:"+18%"}:{}});case"Chart":return X(t,{title:n.title,type:n.type,currency:n.currency,data:[180,320,260,390,360,540,625],labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],...n.compare?{prior:[120,190,255,211,180,305,412]}:{}});case"DonutChart":return X(t,{label:n.label,title:n.title,data:[{name:"Delivered",n:84,color:a},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}].slice(0,n.includePending?3:2)});case"Spark":return X(t,{width:n.width,data:{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[n.pattern]});case"Form":return X(t,{heading:n.heading,submitLabel:n.submitLabel},X("TextInput",{label:"Product",name:"product",required:n.required,initial:"Trail mug"}));case"TextInput":case"TextArea":case"RichTextEditor":case"FileUpload":return o(X(t,{...i,name:"entry"}));case"Select":return o(X(t,{...i,name:"visibility",options:["Active","Draft","Archived"]}));case"Repeater":return X(t,{...i,items:["Small","Medium"],min:1});case"FormBuilder":return X(t,{preview:n.preview,fields:c,types:["text","number","select",...n.includeDate?["date"]:[]]});case"SchemaFields":return X("Form",{submitLabel:n.button},X(t,{fields:c.slice(0,n.includeSize?2:1)}));case"AdminPanel":return X(t,{brand:n.brand,density:n.compact?"Compact":"Comfortable",...n.navigation?{navigation:r}:{}},s("Revenue","$8,420","Overview"),s("Orders","240","Orders"));case"Sidebar":return X(t,{brand:n.brand,items:[r[0],{id:"Products",label:"Products",...n.showBadge?{badge:12}:{}},r[1]]});case"Navbar":return X(t,{title:n.title},X("Button",{label:n.action,counter:!0}));case"Breadcrumbs":return X(t,{items:[n.parent,n.current],separator:n.separator});case"Tabs":return X(t,{items:[{id:"details",label:n.firstTab,content:"Glazed stoneware mug"},{id:"stock",label:n.secondTab,content:"42 units available"},{id:"shipping",label:"Shipping",content:"Dispatch in 2 days"}].slice(0,n.thirdTab?3:2)});case"Button":return X(t,{...i,counter:!0});case"Modal":case"Drawer":return X(t,{...i,text:"2 items \xB7 $48.00"});case"Confirmation":return X(t,{...i,trigger:"Archive product",text:"Archive the sample record?"});case"Calendar":return X(t,{locale:n.locale,initial:"2028-02-18",events:n.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]});case"Kanban":return X(t,{columns:[{id:"a",label:n.firstColumn},...n.inProgress?[{id:"b",label:"In progress"}]:[],{id:"c",label:n.lastColumn}],items:[{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}]});case"MediaManager":return X(t,{...i,items:[{id:"first",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}]});case"useResource":return X(t,{...i,data:{name:"Trail mug",price:24}});default:return X(t,i)}}let f=p();return f.props={theme:e,accent:a,radius:l,...f.props},[f]}var Nf=`<dependency>
  <groupId>io.github.roshansu</groupId>
  <artifactId>panelkit-spring</artifactId>
  <version>1.9.0</version>
</dependency>`,gv=`<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>3.5.16</version><relativePath/></parent>
  <groupId>demo</groupId><artifactId>playground</artifactId><version>1.0</version>
  <properties><java.version>17</java.version></properties>
  <dependencies>${Nf}</dependencies>
  <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>`,yv=`<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup><TargetFramework>net8.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings></PropertyGroup>
  <ItemGroup><PackageReference Include="PanelKit" Version="1.9.0" /></ItemGroup>
</Project>`,bv="src/main/java/demo/Demo.java";function Sv(t,n){let e=t==="java",a=(u,c)=>{if(Array.isArray(u))return(e?"List.of(":"new object[] {")+u.map(r=>a(r,c+"  ")).join(`,
`+c+"  ")+(e?")":"}");if(u&&typeof u=="object"){let r=Object.entries(u).map(([o,s])=>(e?JSON.stringify(o)+", ":o+" = ")+a(s,c+"  "));return(e?"Map.of(":"new { ")+r.join(", ")+(e?")":" }")}return JSON.stringify(u)};function l({kind:u,props:c,children:r},o){return"Ui."+((e?u[0].toLowerCase():u[0].toUpperCase())+u.slice(1))+"()"+Object.entries(c).map(([p,f])=>`
`+o+"  ."+(e?"set":"Set")+"("+JSON.stringify(p)+", "+a(f,o+"  ")+")").join("")+(r.length?`
`+o+"  ."+(e?"add":"Add")+`(
`+r.map(p=>o+"    "+l(p,o+"    ")).join(`,
`)+")":"")}let i=l(n[0],"        ");return e?`package demo;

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
`}var jt=Uint8Array,yn=Uint16Array,_f=Int32Array,Mf=new jt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),If=new jt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Uv=new jt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wv=function(t,n){for(var e=new yn(31),a=0;a<31;++a)e[a]=n+=1<<t[a-1];for(var l=new _f(e[30]),a=1;a<30;++a)for(var i=e[a];i<e[a+1];++i)l[i]=i-e[a]<<5|a;return{b:e,r:l}},Ev=wv(Mf,2),O2=Ev.b,Ef=Ev.r;O2[28]=258,Ef[258]=28;var Ov=wv(If,0),Zb=Ov.b,Tv=Ov.r,Of=new yn(32768);for(K=0;K<32768;++K)xe=(K&43690)>>1|(K&21845)<<1,xe=(xe&52428)>>2|(xe&13107)<<2,xe=(xe&61680)>>4|(xe&3855)<<4,Of[K]=((xe&65280)>>8|(xe&255)<<8)>>1;var xe,K,pu=(function(t,n,e){for(var a=t.length,l=0,i=new yn(n);l<a;++l)t[l]&&++i[t[l]-1];var u=new yn(n);for(l=1;l<n;++l)u[l]=u[l-1]+i[l-1]<<1;var c;if(e){c=new yn(1<<n);var r=15-n;for(l=0;l<a;++l)if(t[l])for(var o=l<<4|t[l],s=n-t[l],p=u[t[l]-1]++<<s,f=p|(1<<s)-1;p<=f;++p)c[Of[p]>>r]=o}else for(c=new yn(a),l=0;l<a;++l)t[l]&&(c[l]=Of[u[t[l]-1]++]>>15-t[l]);return c}),ka=new jt(288);for(K=0;K<144;++K)ka[K]=8;var K;for(K=144;K<256;++K)ka[K]=9;var K;for(K=256;K<280;++K)ka[K]=7;var K;for(K=280;K<288;++K)ka[K]=8;var K,ir=new jt(32);for(K=0;K<32;++K)ir[K]=5;var K,C2=pu(ka,9,0);var D2=pu(ir,5,0);var Cv=function(t){return(t+7)/8|0},Dv=function(t,n,e){return(n==null||n<0)&&(n=0),(e==null||e>t.length)&&(e=t.length),new jt(t.subarray(n,e))};var _2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],cr=function(t,n,e){var a=new Error(n||_2[t]);if(a.code=t,Error.captureStackTrace&&Error.captureStackTrace(a,cr),!e)throw a;return a};var Ae=function(t,n,e){e<<=n&7;var a=n/8|0;t[a]|=e,t[a+1]|=e>>8},mu=function(t,n,e){e<<=n&7;var a=n/8|0;t[a]|=e,t[a+1]|=e>>8,t[a+2]|=e>>16},wf=function(t,n){for(var e=[],a=0;a<t.length;++a)t[a]&&e.push({s:a,f:t[a]});var l=e.length,i=e.slice();if(!l)return{t:Mv,l:0};if(l==1){var u=new jt(e[0].s+1);return u[e[0].s]=1,{t:u,l:1}}e.sort(function(A,E){return A.f-E.f}),e.push({s:-1,f:25001});var c=e[0],r=e[1],o=0,s=1,p=2;for(e[0]={s:-1,f:c.f+r.f,l:c,r};s!=l-1;)c=e[e[o].f<e[p].f?o++:p++],r=e[o!=s&&e[o].f<e[p].f?o++:p++],e[s++]={s:-1,f:c.f+r.f,l:c,r};for(var f=i[0].s,a=1;a<l;++a)i[a].s>f&&(f=i[a].s);var v=new yn(f+1),b=Cf(e[s-1],v,0);if(b>n){var a=0,U=0,w=b-n,g=1<<w;for(i.sort(function(E,N){return v[N.s]-v[E.s]||E.f-N.f});a<l;++a){var h=i[a].s;if(v[h]>n)U+=g-(1<<b-v[h]),v[h]=n;else break}for(U>>=w;U>0;){var m=i[a].s;v[m]<n?U-=1<<n-v[m]++-1:++a}for(;a>=0&&U;--a){var y=i[a].s;v[y]==n&&(--v[y],++U)}b=n}return{t:new jt(v),l:b}},Cf=function(t,n,e){return t.s==-1?Math.max(Cf(t.l,n,e+1),Cf(t.r,n,e+1)):n[t.s]=e},xv=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new yn(++n),a=0,l=t[0],i=1,u=function(r){e[a++]=r},c=1;c<=n;++c)if(t[c]==l&&c!=n)++i;else{if(!l&&i>2){for(;i>138;i-=138)u(32754);i>2&&(u(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(u(l),--i;i>6;i-=6)u(8304);i>2&&(u(i-3<<5|8208),i=0)}for(;i--;)u(l);i=1,l=t[c]}return{c:e.subarray(0,a),n}},hu=function(t,n){for(var e=0,a=0;a<n.length;++a)e+=t[a]*n[a];return e},_v=function(t,n,e){var a=e.length,l=Cv(n+2);t[l]=a&255,t[l+1]=a>>8,t[l+2]=t[l]^255,t[l+3]=t[l+1]^255;for(var i=0;i<a;++i)t[l+i+4]=e[i];return(l+4+a)*8},Av=function(t,n,e,a,l,i,u,c,r,o,s){Ae(n,s++,e),++l[256];for(var p=wf(l,15),f=p.t,v=p.l,b=wf(i,15),U=b.t,w=b.l,g=xv(f),h=g.c,m=g.n,y=xv(U),A=y.c,E=y.n,N=new yn(19),z=0;z<h.length;++z)++N[h[z]&31];for(var z=0;z<A.length;++z)++N[A[z]&31];for(var C=wf(N,7),M=C.t,nt=C.l,yt=19;yt>4&&!M[Uv[yt-1]];--yt);var Vt=o+5<<3,k=hu(l,ka)+hu(i,ir)+u,at=hu(l,f)+hu(i,U)+u+14+3*yt+hu(N,M)+2*N[16]+3*N[17]+7*N[18];if(r>=0&&Vt<=k&&Vt<=at)return _v(n,s,t.subarray(r,r+o));var xt,vt,O,Y;if(Ae(n,s,1+(at<k)),s+=2,at<k){xt=pu(f,v,0),vt=f,O=pu(U,w,0),Y=U;var ua=pu(M,nt,0);Ae(n,s,m-257),Ae(n,s+5,E-1),Ae(n,s+10,yt-4),s+=14;for(var z=0;z<yt;++z)Ae(n,s+3*z,M[Uv[z]]);s+=3*yt;for(var Hn=[h,A],Rl=0;Rl<2;++Rl)for(var qa=Hn[Rl],z=0;z<qa.length;++z){var qn=qa[z]&31;Ae(n,s,ua[qn]),s+=M[qn],qn>15&&(Ae(n,s,qa[z]>>5&127),s+=qa[z]>>12)}}else xt=C2,vt=ka,O=D2,Y=ir;for(var z=0;z<c;++z){var Yt=a[z];if(Yt>255){var qn=Yt>>18&31;mu(n,s,xt[qn+257]),s+=vt[qn+257],qn>7&&(Ae(n,s,Yt>>23&31),s+=Mf[qn]);var ja=Yt&31;mu(n,s,O[ja]),s+=Y[ja],ja>3&&(mu(n,s,Yt>>5&8191),s+=If[ja])}else mu(n,s,xt[Yt]),s+=vt[Yt]}return mu(n,s,xt[256]),s+vt[256]},M2=new _f([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Mv=new jt(0),I2=function(t,n,e,a,l,i){var u=i.z||t.length,c=new jt(a+u+5*(1+Math.ceil(u/7e3))+l),r=c.subarray(a,c.length-l),o=i.l,s=(i.r||0)&7;if(n){s&&(r[0]=i.r>>3);for(var p=M2[n-1],f=p>>13,v=p&8191,b=(1<<e)-1,U=i.p||new yn(32768),w=i.h||new yn(b+1),g=Math.ceil(e/3),h=2*g,m=function(hr){return(t[hr]^t[hr+1]<<g^t[hr+2]<<h)&b},y=new _f(25e3),A=new yn(288),E=new yn(32),N=0,z=0,C=i.i||0,M=0,nt=i.w||0,yt=0;C+2<u;++C){var Vt=m(C),k=C&32767,at=w[Vt];if(U[k]=at,w[Vt]=k,nt<=C){var xt=u-C;if((N>7e3||M>24576)&&(xt>423||!o)){s=Av(t,r,0,y,A,E,z,M,yt,C-yt,s),M=N=z=0,yt=C;for(var vt=0;vt<286;++vt)A[vt]=0;for(var vt=0;vt<30;++vt)E[vt]=0}var O=2,Y=0,ua=v,Hn=k-at&32767;if(xt>2&&Vt==m(C-Hn))for(var Rl=Math.min(f,xt)-1,qa=Math.min(32767,C),qn=Math.min(258,xt);Hn<=qa&&--ua&&k!=at;){if(t[C+O]==t[C+O-Hn]){for(var Yt=0;Yt<qn&&t[C+Yt]==t[C+Yt-Hn];++Yt);if(Yt>O){if(O=Yt,Y=Hn,Yt>Rl)break;for(var ja=Math.min(Hn,Yt-2),Hf=0,vt=0;vt<ja;++vt){var dr=C-Hn+vt&32767,Xv=U[dr],qf=dr-Xv&32767;qf>Hf&&(Hf=qf,at=dr)}}}k=at,at=U[k],Hn+=k-at&32767}if(Y){y[M++]=268435456|Ef[O]<<18|Tv[Y];var jf=Ef[O]&31,Yf=Tv[Y]&31;z+=Mf[jf]+If[Yf],++A[257+jf],++E[Yf],nt=C+O,++N}else y[M++]=t[C],++A[t[C]]}}for(C=Math.max(C,nt);C<u;++C)y[M++]=t[C],++A[t[C]];s=Av(t,r,o,y,A,E,z,M,yt,C-yt,s),o||(i.r=s&7|r[s/8|0]<<3,s-=7,i.h=w,i.p=U,i.i=C,i.w=nt)}else{for(var C=i.w||0;C<u+o;C+=65535){var mr=C+65535;mr>=u&&(r[s/8|0]=o,mr=u),s=_v(r,s+1,t.subarray(C,mr))}i.i=u}return Dv(c,0,a+Cv(s)+l)},B2=(function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var e=n,a=9;--a;)e=(e&1&&-306674912)^e>>>1;t[n]=e}return t})(),k2=function(){var t=-1;return{p:function(n){for(var e=t,a=0;a<n.length;++a)e=B2[e&255^n[a]]^e>>>8;t=e},d:function(){return~t}}};var H2=function(t,n,e,a,l){if(!l&&(l={l:1},n.dictionary)){var i=n.dictionary.subarray(-32768),u=new jt(i.length+t.length);u.set(i),u.set(t,i.length),t=u,l.w=i.length}return I2(t,n.level==null?6:n.level,n.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+n.mem,e,a,l)},Iv=function(t,n){var e={};for(var a in t)e[a]=t[a];for(var a in n)e[a]=n[a];return e};var qt=function(t,n,e){for(;e;++n)t[n]=e,e>>>=8};function q2(t,n){return H2(t,n||{},0,0)}var Bv=function(t,n,e,a){for(var l in t){var i=t[l],u=n+l,c=a;Array.isArray(i)&&(c=Iv(a,i[1]),i=i[0]),i instanceof jt?e[u]=[i,c]:(e[u+="/"]=[new jt(0),c],Bv(i,u,e,a))}},zv=typeof TextEncoder<"u"&&new TextEncoder,j2=typeof TextDecoder<"u"&&new TextDecoder,Y2=0;try{j2.decode(Mv,{stream:!0}),Y2=1}catch{}function ur(t,n){if(n){for(var e=new jt(t.length),a=0;a<t.length;++a)e[a]=t.charCodeAt(a);return e}if(zv)return zv.encode(t);for(var l=t.length,i=new jt(t.length+(t.length>>1)),u=0,c=function(s){i[u++]=s},a=0;a<l;++a){if(u+5>i.length){var r=new jt(u+8+(l-a<<1));r.set(i),i=r}var o=t.charCodeAt(a);o<128||n?c(o):o<2048?(c(192|o>>6),c(128|o&63)):o>55295&&o<57344?(o=65536+(o&1047552)|t.charCodeAt(++a)&1023,c(240|o>>18),c(128|o>>12&63),c(128|o>>6&63),c(128|o&63)):(c(224|o>>12),c(128|o>>6&63),c(128|o&63))}return Dv(i,0,u)}var Df=function(t){var n=0;if(t)for(var e in t){var a=t[e].length;a>65535&&cr(9),n+=a+4}return n},Nv=function(t,n,e,a,l,i,u,c){var r=a.length,o=e.extra,s=c&&c.length,p=Df(o);qt(t,n,u!=null?33639248:67324752),n+=4,u!=null&&(t[n++]=20,t[n++]=e.os),t[n]=20,n+=2,t[n++]=e.flag<<1|(i<0&&8),t[n++]=l&&8,t[n++]=e.compression&255,t[n++]=e.compression>>8;var f=new Date(e.mtime==null?Date.now():e.mtime),v=f.getFullYear()-1980;if((v<0||v>119)&&cr(10),qt(t,n,v<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),n+=4,i!=-1&&(qt(t,n,e.crc),qt(t,n+4,i<0?-i-2:i),qt(t,n+8,e.size)),qt(t,n+12,r),qt(t,n+14,p),n+=16,u!=null&&(qt(t,n,s),qt(t,n+6,e.attrs),qt(t,n+10,u),n+=14),t.set(a,n),n+=r,p)for(var b in o){var U=o[b],w=U.length;qt(t,n,+b),qt(t,n+2,w),t.set(U,n+4),n+=4+w}return s&&(t.set(c,n),n+=s),n},L2=function(t,n,e,a,l){qt(t,n,101010256),qt(t,n+8,e),qt(t,n+10,e),qt(t,n+12,a),qt(t,n+16,l)};function kv(t,n){n||(n={});var e={},a=[];Bv(t,"",e,n);var l=0,i=0;for(var u in e){var c=e[u],r=c[0],o=c[1],s=o.level==0?0:8,p=ur(u),f=p.length,v=o.comment,b=v&&ur(v),U=b&&b.length,w=Df(o.extra);f>65535&&cr(11);var g=s?q2(r,o):r,h=g.length,m=k2();m.p(r),a.push(Iv(o,{size:r.length,crc:m.d(),c:g,f:p,m:b,u:f!=u.length||b&&v.length!=U,o:l,compression:s})),l+=30+f+w+h,i+=76+2*(f+w)+(U||0)+h}for(var y=new jt(i+22),A=l,E=i-l,N=0;N<a.length;++N){var p=a[N];Nv(y,p.o,p,p.f,p.u,p.c.length);var z=30+p.f.length+Df(p.extra);y.set(p.c,p.o+z),Nv(y,l,p,p.f,p.u,p.c.length,p.o,p.m),l+=16+z+(p.m?p.m.length:0)}return L2(y,l,a.length,E,A),y}function G2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},e=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[a,l]=(0,d.useState)("");return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(Gn,null,d.default.createElement("style",null,"@media(max-width:450px){.sample table :is(td,th){padding:10px 4px;font-size:12px}.sample .filters input{width:100%}.sample table .pill{font-size:10px;padding:3px 6px}.sample td b{font-size:12px}.sample .filters{gap:6px}}"),d.default.createElement(ui,{rows:e,searchable:t.searchable,sortable:t.sortable,paginated:!0,pageSize:t.pageSize,filters:t.filters?[{key:"status",label:"All statuses",options:["Active","Draft"]}]:[],bulkActions:t.bulkActions?[{label:"Select",run:i=>l(i.map(u=>u.name).join(", "))}]:[],columns:[{key:"name",label:"Product",render:i=>d.default.createElement("b",null,i.name)},{key:"status",label:"Status",render:i=>d.default.createElement(Ee,{value:i.status})},{key:"price",label:"Price",render:i=>"$"+i.price}]}),a&&d.default.createElement("p",{style:{padding:16}},"Selected: ",a))))}function R2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},e=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[a,l]=(0,d.useState)(0);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,e.slice(a*t.pageSize,(a+1)*t.pageSize).map(i=>d.default.createElement("p",{key:i.id},i.name)),d.default.createElement(Ga,{compact:t.compact,page:a,total:e.length,size:t.pageSize,onChange:l}))))}function V2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},e=Array.from({length:1e4},(a,l)=>"Shipment #"+(10001+l));return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(Gn,null,d.default.createElement(Ql,{items:e,height:t.height,rowHeight:t.rowHeight,overscan:t.overscan,renderRow:(a,l)=>d.default.createElement("div",{style:{padding:"0 16px",height:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--line)"}},a,d.default.createElement(Ee,{value:l%3?"Paid":"Pending"}))}))))}function X2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement("div",{className:"pk-row"},d.default.createElement(li,{name:t.name,palette:[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[t.palette]],style:{width:t.size,height:t.size,fontSize:t.size/3}}),d.default.createElement("b",null,t.name)))))}function Q2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement("div",{className:"pk-row"},"Order #1042"," ",d.default.createElement(Ee,{value:t.value,style:{textTransform:t.uppercase?"uppercase":"none"}})))))}function Z2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(Wl,{style:{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+t.columns+" - 18px))),1fr))"}},[["Revenue","$8,420"],["Orders","240"],["Customers","112"]].map(([e,a])=>d.default.createElement(oa,{key:e,title:e,value:a,trend:t.showTrend?d.default.createElement("b",null,"+12%"):null})))))}function W2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(!1);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(Gn,{style:{padding:t.padding}},d.default.createElement("h2",null,t.heading),d.default.createElement("p",null,"12 products \xB7 Updated today"),t.showAction&&d.default.createElement(H,{className:"primary",style:{marginTop:18},onClick:()=>a(!e)},e?"Saved \u2713":"Save collection"))))}function K2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement("h2",null,t.heading),d.default.createElement("progress",{"aria-label":t.heading||"Target",value:t.progress,max:"100",style:{width:"100%",margin:"22px 0 8px",accentColor:t.accent}}),d.default.createElement("b",null,t.progress,"% reached"))))}function J2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("style",null,".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"),d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(oa,{title:t.title,value:t.value,icon:"\u2197",data:t.sparkline?[5,7,6,10,8,11,9,15]:void 0,trend:t.trend?d.default.createElement(d.default.Fragment,null,d.default.createElement("b",null,"+18%")," vs last month"):null})))}function F2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(ai,{title:t.title,type:t.type,data:[180,320,260,390,360,540,625],labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],prior:t.compare?[120,190,255,211,180,305,412]:[],format:e=>t.currency+e})))}function P2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)("Choose a status"),l=[{name:"Delivered",n:84,color:t.accent},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}];return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(d.default.Fragment,null,d.default.createElement(ii,{title:t.title,label:t.label,data:l.slice(0,t.includePending?3:2),onSelect:i=>a(i.name+" \xB7 "+i.n)}),d.default.createElement("p",{"aria-live":"polite"},e))))}function $2({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("style",null,".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"),d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement("div",{style:{isolation:"isolate",position:"relative",width:"100%",maxWidth:t.width,height:100}},d.default.createElement(Va,{data:{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[t.pattern],color:t.accent})))))}function tb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)("");return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement("h2",null,t.heading),d.default.createElement(un,{onValues:l=>a(String(l.get("product")))},d.default.createElement(ln,{name:"product",label:"Product",required:t.required,defaultValue:"Trail mug"}),d.default.createElement(H,{className:"primary",style:{marginTop:12}},t.submitLabel)),e&&d.default.createElement("output",null,"Saved ",e))))}function nb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(un,null,d.default.createElement(ln,{name:"entry",type:t.type,label:t.label,placeholder:t.placeholder,required:t.required,disabled:t.disabled}),d.default.createElement(H,{style:{marginTop:12}},"Validate")))))}function eb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)("");return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(un,null,d.default.createElement(Nr,{label:t.label,rows:t.rows,maxLength:t.maxLength,value:e,onChange:l=>a(l.target.value)}),d.default.createElement("output",null,e.length," / ",t.maxLength)))))}function ab({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(t.initial);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(un,null,d.default.createElement(Ne,{label:t.label,options:["Active","Draft","Archived"],value:e,disabled:t.disabled,onChange:l=>a(l.target.value)})),d.default.createElement(Ee,{value:e}))))}function lb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)("");return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(un,null,d.default.createElement(Ra,{label:t.label,multiple:t.multiple,maxBytes:t.maxMB*1024*1024,onFiles:l=>a(l.map(i=>i.name).join(", ")),onError:a})),d.default.createElement("output",null,e||"Up to "+t.maxMB+" MB per file"))))}function ib({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(["Small","Medium"]);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(ni,{items:e,min:1,max:t.max,addLabel:t.addLabel,onChange:a,renderItem:(l,i,u)=>d.default.createElement(ln,{"aria-label":"Size "+(u+1),value:l,onChange:c=>i(c.target.value)})}))))}function ub({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(t.initial);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(un,null,d.default.createElement(ei,{name:"description",label:t.label,value:e,onChange:a})))))}function cb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)([{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}]);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(si,{fields:e,onChange:a,types:["text","select","number",...t.includeDate?["date"]:[]]}),t.preview&&d.default.createElement(un,{style:{marginTop:18}},d.default.createElement(sa,{fields:e})))))}function rb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},e=[{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}],[a,l]=(0,d.useState)("");return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(un,{onValues:i=>l(JSON.stringify(Object.fromEntries(i)))},d.default.createElement(sa,{fields:t.includeSize?e:e.slice(0,1)}),d.default.createElement(H,{style:{marginTop:14}},t.button)),d.default.createElement("output",null,a))))}function ob({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)("Overview");return d.default.createElement(q,{theme:t.theme,tokens:n,density:t.compact?"Compact":"",brand:t.brand,sidebar:t.navigation?d.default.createElement(ra,{active:e,onSelect:a,items:["Overview","Orders"].map(l=>({id:l,label:l}))}):null,navbar:d.default.createElement(ca,null,d.default.createElement("b",null,t.brand)," / ",e)},d.default.createElement(oa,{title:e==="Overview"?"Revenue":"Orders",value:e==="Overview"?"$8,420":"240",data:[1,3,2,6,4,9]}))}function sb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)("Products");return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement("div",{style:{display:"flex",gap:16}},d.default.createElement(ra,{style:{position:"static",display:"flex",width:"55%",minHeight:240},active:e,onSelect:a,items:[{id:"Home",label:t.brand},{id:"Products",label:"Products",badge:t.showBadge?12:null},{id:"Orders",label:"Orders"}]}),d.default.createElement("h2",null,e))))}function fb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(0);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(ca,null,d.default.createElement("b",null,t.title),d.default.createElement(H,{style:{marginLeft:"auto"},onClick:()=>a(e+1)},t.action," \xB7 ",e))))}function db({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(!0);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(Kl,{items:e?[d.default.createElement("button",{onClick:()=>a(!1)},t.parent),t.current]:[t.parent],separator:t.separator}),!e&&d.default.createElement(H,{onClick:()=>a(!0)},"Open details"))))}function mb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(Jl,{items:[{id:"a",label:t.firstTab,content:d.default.createElement("p",null,"Glazed stoneware mug")},{id:"b",label:t.secondTab,content:d.default.createElement("p",null,"42 units available")},...t.thirdTab?[{id:"c",label:"Shipping",content:d.default.createElement("p",null,"Dispatch in 2 days")}]:[]]}))))}function hb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(0);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement("div",{className:"pk-row"},d.default.createElement(H,{className:t.primary?"primary":"",disabled:t.disabled,onClick:()=>a(e+1)},t.label),d.default.createElement("output",null,e," items")))))}function pb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};return d.default.createElement(q,{icons:{favorite:()=>d.default.createElement("span",{"aria-hidden":"true",style:{fontSize:t.size,color:t.accent}},{Star:"\u2605",Heart:"\u2665",Diamond:"\u25C6"}[t.symbol])},theme:t.theme,tokens:n,style:{padding:24,minHeight:0}},d.default.createElement(F,null,d.default.createElement(Ln,{name:"favorite"})," Favorites"))}function vb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(!0);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,e?d.default.createElement(Pl,null,t.message,t.dismissible&&d.default.createElement(H,{onClick:()=>a(!1)},"Dismiss")):d.default.createElement(H,{onClick:()=>a(!0)},"Show alert"))))}function gb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(!1);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(d.default.Fragment,null,d.default.createElement(H,{className:"primary",onClick:()=>a(!0)},"Show notification"),e&&d.default.createElement($l,{duration:t.duration,onClose:()=>a(!1)},t.message))))}function yb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(!1);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(d.default.Fragment,null,d.default.createElement(H,{className:"primary",onClick:()=>a(!0)},"Open modal"),d.default.createElement(Fl,{open:e,onClose:()=>a(!1),"aria-label":t.title},d.default.createElement("div",{style:{padding:24}},d.default.createElement("h2",null,t.title),d.default.createElement("p",null,"2 items \xB7 $48.00"),d.default.createElement(H,{onClick:()=>a(!1)},t.action))))))}function bb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(!1);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(d.default.Fragment,null,d.default.createElement(H,{className:"primary",onClick:()=>a(!0)},"Open drawer"),d.default.createElement(Ar,{open:e,onClose:()=>a(!1),"aria-label":t.title},d.default.createElement("div",{style:{padding:24}},d.default.createElement("h2",null,t.title),d.default.createElement("p",null,"2 items \xB7 $48.00"),d.default.createElement(H,{onClick:()=>a(!1)},t.action))))))}function Sb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(!1),[l,i]=(0,d.useState)(!1);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(d.default.Fragment,null,d.default.createElement(H,{onClick:()=>l?i(!1):a(!0)},l?"Restore product":"Archive product"),d.default.createElement(ti,{open:e,title:t.title,confirmLabel:t.confirmLabel,cancelLabel:t.cancelLabel,onClose:()=>a(!1),onConfirm:()=>{i(!0),a(!1)}},"You can restore this item later."))))}function Ub({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)("2028-02-18");return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement(ci,{locale:t.locale,value:e,onChange:a,events:t.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]}),d.default.createElement("output",null,"Selected: ",e))))}function Tb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)([{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}]);return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(ri,{items:e,onChange:a,columns:[{id:"a",label:t.firstColumn},...t.inProgress?[{id:"b",label:"In progress"}]:[],{id:"c",label:t.lastColumn}]})))}function xb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)([{id:"initial",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}]),[l,i]=(0,d.useState)("");function u(c){for(let r of c.filter(o=>/^image\/(png|jpeg|webp)$/.test(o.type)&&o.size<5e6)){let o=new FileReader;o.onload=()=>a(s=>[...s,{id:crypto.randomUUID(),name:r.name,src:o.result}]),o.readAsDataURL(r)}}return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement("style",null,".sample input[type=file]{display:block;width:100%;max-width:100%;margin:10px 0}.sample .pk-gallery article{grid-template-columns:minmax(0,1fr)}"),d.default.createElement("p",null,"PNG, JPEG or WebP under 5 MB"),d.default.createElement(oi,{items:e,onUpload:t.allowUpload?u:void 0,onRemove:t.allowRemove?c=>{a(e.filter(r=>r!==c)),i("")}:void 0,onSelect:c=>i(c.name)}),d.default.createElement("output",null,l))))}function Ab({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"};function e(){let a=we();return d.default.createElement(F,null,d.default.createElement("h2",null,a.brand),t.showTheme&&d.default.createElement("p",null,"Theme: ",a.theme))}return d.default.createElement(q,{brand:t.brand,theme:t.theme,tokens:n,style:{minHeight:0,padding:20}},d.default.createElement(e,null))}function zb({p:t}){let n={accent:t.accent,link:t.accent,radius:t.radius+"px"},[e,a]=(0,d.useState)(!1),l="data:application/json,"+encodeURIComponent(t.simulateError?"bad json":JSON.stringify({name:"Trail mug",price:24})),{data:i,loading:u,error:c,refresh:r}=Xl(e?null:l,{delay:t.delay});return d.default.createElement(q,{className:"sample",theme:t.theme,tokens:n,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}},d.default.createElement("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"}},d.default.createElement(F,null,d.default.createElement("p",{"aria-live":"polite"},e?"Paused":u?"Loading\u2026":c?"Could not load product":i?.name+" \xB7 $"+i?.price),d.default.createElement("div",{className:"pk-row"},d.default.createElement(H,{onClick:r},"Refresh"),d.default.createElement(H,{onClick:()=>a(!e)},e?"Resume":"Pause")))))}var Nb={Table:G2,Pagination:R2,VirtualList:V2,Avatar:X2,Badge:Q2,Dashboard:Z2,Card:W2,Widget:K2,StatCard:J2,Chart:F2,DonutChart:P2,Spark:$2,Form:tb,TextInput:nb,TextArea:eb,Select:ab,FileUpload:lb,Repeater:ib,RichTextEditor:ub,FormBuilder:cb,SchemaFields:rb,AdminPanel:ob,Sidebar:sb,Navbar:fb,Breadcrumbs:db,Tabs:mb,Button:hb,Icon:pb,Alert:vb,Notification:gb,Modal:yb,Drawer:bb,Confirmation:Sb,Calendar:Ub,Kanban:Tb,MediaManager:xb,usePanel:Ab,useResource:zb},vu=[{name:"Table",group:"Data display",info:"Search the catalog, sort a column or select products to run a bulk action.",controls:{pageSize:[3,2,5],searchable:!0,sortable:!0,filters:!0,bulkActions:!0},source:`import React, { useState } from "react";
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
`}],_=t=>document.getElementById(t),wb={"Data display":"Table2",Dashboards:"LayoutDashboard","Layout and navigation":"Layers",Feedback:"Zap",Forms:"FileText",Tools:"Blocks",Hooks:"Braces"},bn="react",qv={react:{label:"React",file:"App.jsx",install:"npm install @panelkiit/react@1.7.0",heading:"Install in a React project",note:"Use React 18 or newer with CSS imports."},java:{label:"Spring Boot",file:"Demo.java",install:Nf,heading:"Add to pom.xml \u2192 dependencies",note:"JDK 17 and Maven. Extract the project, run mvn spring-boot:run, then open http://localhost:8080."},dotnet:{label:"ASP.NET Core",file:"Program.cs",install:"dotnet add package PanelKit --version 1.9.0",heading:"Install in a .NET 8 web project",note:"Use the .NET 8 SDK. Extract the project, run dotnet run --urls http://localhost:5080, then open that address."}},Bf=()=>bn==="react"?"":"/"+bn;function jv(){let t=qv[bn];_("install").textContent=t.install,_("setupLabel").textContent=t.heading,_("fileName").textContent=t.file,_("save").download=t.file,_("runNote").textContent=t.note,_("bundle").hidden=bn==="react",_("guide").href=bn==="react"?"./#react/javascript":"./#nativeui/"+bn,_("sdkName").textContent=t.label,_("sdkName").href=_("guide").href;for(let n of document.querySelectorAll("[data-lang]"))n.setAttribute("aria-pressed",String(n.dataset.lang===bn))}_("bundle").onclick=()=>{let t=bn==="java"?{"pom.xml":gv,[bv]:Gl,"src/main/resources/application.properties":`server.address=127.0.0.1
`}:{"Playground.csproj":yv,"Program.cs":Gl},n=kv(Object.fromEntries(Object.entries(t).map(([a,l])=>[a,ur(l)]))),e=document.createElement("a");e.href=URL.createObjectURL(new Blob([n],{type:"application/zip"})),e.download="PanelKit-"+an.name+"-"+bn+".zip",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)};for(let t of document.querySelectorAll("[data-lang]"))t.onclick=()=>{bn=t.dataset.lang,history.replaceState(null,"","#"+an.name+Bf()),jv(),kf(),Vv(),fr()};var rr=vu.map(t=>t.name),an,ie,sr,Eb=0,Gl,or,Ha=!1;try{Ha=localStorage.getItem("pkDocsTheme")==="dark"}catch{}function Yv(){document.documentElement.classList.toggle("dark",Ha),_("theme").innerHTML=Ha?icons.Sun:icons.Moon}Yv();_("theme").onclick=()=>{Ha=!Ha,Yv();try{localStorage.setItem("pkDocsTheme",Ha?"dark":"light")}catch{}};for(let t of document.querySelectorAll("[data-icon]"))t.innerHTML=icons[t.dataset.icon];function kf(){let t=_("find").value.trim().toLowerCase().replace(/\s/g,""),n="",e="";for(let a of vu)[a.name,a.group,a.info].join(" ").toLowerCase().replace(/\s/g,"").includes(t)&&(a.group!==n&&(n=a.group,e+="<strong>"+n+"</strong>"),e+='<a href="#'+a.name+Bf()+'" '+(a===an?'aria-current="page"':"")+">"+icons[wb[n]]+a.name+"</a>");_("entries").innerHTML=e||"<p>No results</p>"}/Mac|iPhone|iPad/.test(navigator.platform)&&(document.querySelector("kbd").textContent="\u2318 K");_("find").oninput=kf;_("jump").onclick=()=>{_("code").scrollIntoView(),_("codeBox").focus({preventScroll:!0})};_("menu").onclick=()=>_("nav").classList.toggle("open");document.addEventListener("click",t=>{(!t.target.closest("#nav,#menu")||t.target.closest("#entries a"))&&_("nav").classList.remove("open")});document.addEventListener("keydown",t=>{t.key==="Escape"&&_("nav").classList.remove("open"),(t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="k"&&(t.preventDefault(),_("nav").classList.add("open"),_("find").focus(),_("find").select()),t.key==="Enter"&&t.target===_("find")&&_("entries").querySelector("a")?.click()});var gu=_("canvas");function Ob(t){let n=t.split(/("(?:[^"\\]|\\.)*"|\b(?:import|from|const|export|default|function|return|false|true|new)\b|\b[A-Z]\w*\b)/g),e=document.createDocumentFragment();n.forEach((a,l)=>{if(l%2){let i=document.createElement("span");i.className=a.startsWith('"')?"str":/^[A-Z]/.test(a)?"type":"key",i.textContent=a,e.append(i)}else e.append(document.createTextNode(a))}),_("jsx").replaceChildren(e)}function fr(){let t=JSON.stringify(ie,null,2).replaceAll(`
`,`
  `),n=bn==="react"?null:vv(an.name,ie);Gl=n?Sv(bn,n):an.source.replace("__OPTIONS__",()=>t),Ob(Gl),or&&URL.revokeObjectURL(or),or=URL.createObjectURL(new Blob([Gl],{type:"text/plain"})),_("save").href=or,_("copyLabel").textContent="Copy code",gu.style.background=ie.theme==="dark"?"#10121a":"#f7f8fc",sr&&sr.render(d.default.createElement(n?pv:Nb[an.name],{nodes:n,p:{...ie},key:++Eb}))}function Cb(t,n){let e=document.createElement("label"),a=t==="maxMB"?"Max MB":t.replace(/[A-Z]/g,u=>" "+u.toLowerCase()).replace(/^./,u=>u.toUpperCase());e.textContent=a;let l=Array.isArray(n),i=document.createElement(l?"select":"input");if(i.name=t,l){for(let u of n)i.add(new Option(String(u),u));i.value=ie[t]}else typeof n=="boolean"?(i.type="checkbox",i.checked=ie[t]):(i.type=t==="accent"?"color":"text",i.value=ie[t],i.maxLength=80);return i.oninput=()=>{ie[t]=i.type==="checkbox"?i.checked:l?n[i.selectedIndex]:i.value,fr()},e.append(i),e}function Lv(){let t={...an.controls,theme:["light","dark"],accent:"#635bff",radius:[15,0,8,24]};ie=Object.fromEntries(Object.entries(t).map(([n,e])=>[n,Array.isArray(e)?e[0]:e])),Ha&&(ie.theme="dark"),_("fields").replaceChildren(...Object.entries(t).map(([n,e])=>Cb(n,e))),fr()}function Gv(){let[t,n]=location.hash.slice(1).split("/");bn=Object.hasOwn(qv,n)?n:"react",jv(),an=vu.find(a=>a.name===t)||vu[0],_("find").value="",kf(),_("nav").classList.remove("open");let e=_("entries").querySelector("[aria-current]");e&&e.scrollIntoView({block:"nearest"}),_("name").textContent=an.name,_("category").textContent=an.group,_("intro").textContent=an.info,gu.title=an.name+" live preview",document.title=an.name+" \xB7 PanelKit UI",Vv(),_("stage").classList.remove("phone"),_("device").setAttribute("aria-pressed","false"),_("deviceText").textContent="Mobile",_("codeBox").scrollTo(0,0),Lv(),window.scrollTo(0,0)}function Db(){let t=gu.contentDocument;!t||!t.getElementById("mount")||sr||(sr=(0,Hv.createRoot)(t.getElementById("mount")),fr())}_("reset").onclick=Lv;_("device").onclick=()=>{let t=_("stage").classList.toggle("phone");_("device").setAttribute("aria-pressed",String(t)),_("deviceText").textContent=t?"Full width":"Mobile"};_("expand").onclick=()=>{let t=_("workbench").classList.toggle("wide");_("expand").setAttribute("aria-pressed",String(t)),_("expand").title=t?"Restore controls":"Expand preview"};function Rv(t,n,e,a){_(t).onclick=async()=>{try{await navigator.clipboard.writeText(n()),_(a).textContent="Copied"}catch{let l=document.createRange();l.selectNodeContents(_(e));let i=window.getSelection();i.removeAllRanges(),i.addRange(l),_(a).textContent="Ctrl/Cmd+C"}setTimeout(()=>_(a).textContent=t==="copy"?"Copy code":"Copy",1600)}}Rv("copy",()=>Gl,"jsx","copyLabel");Rv("copyInstall",()=>_("install").textContent,"install","installLabel");window.addEventListener("hashchange",Gv);Gv();gu.onload=Db;gu.srcdoc='<!doctype html><html lang="en"><head><link rel="stylesheet" href="preview.css?v=1.8"><style>body{margin:0} ::-webkit-scrollbar{width:7px;height:7px}::-webkit-scrollbar-thumb{background:#959aad66;border-radius:8px}</style></head><body><div id="mount"></div></body></html>';function Vv(){let t=rr.indexOf(an.name);for(let[n,e]of[["prev",-1],["next",1]]){let a=rr[(t+e+rr.length)%rr.length];_(n).href="#"+a+Bf(),_(n).textContent=(e<0?"\u2190 ":"")+a+(e>0?" \u2192":"")}_("position").textContent=t+1+" / "+vu.length}})();
