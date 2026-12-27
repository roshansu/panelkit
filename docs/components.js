(()=>{var Zv=Object.create;var Ur=Object.defineProperty;var Wv=Object.getOwnPropertyDescriptor;var Kv=Object.getOwnPropertyNames;var Jv=Object.getPrototypeOf,Fv=Object.prototype.hasOwnProperty;var Ze=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}},Pv=(t,e)=>{for(var n in e)Ur(t,n,{get:e[n],enumerable:!0})},$v=(t,e,n,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of Kv(e))!Fv.call(t,l)&&l!==n&&Ur(t,l,{get:()=>e[l],enumerable:!(a=Wv(e,l))||a.enumerable});return t};var Te=(t,e,n)=>(n=t!=null?Zv(Jv(t)):{},$v(e||!t||!t.__esModule?Ur(n,"default",{value:t,enumerable:!0}):n,t));var ed=Ze(k=>{"use strict";var Ar=Symbol.for("react.transitional.element"),tg=Symbol.for("react.portal"),eg=Symbol.for("react.fragment"),ng=Symbol.for("react.strict_mode"),ag=Symbol.for("react.profiler"),lg=Symbol.for("react.consumer"),ig=Symbol.for("react.context"),ug=Symbol.for("react.forward_ref"),cg=Symbol.for("react.suspense"),rg=Symbol.for("react.memo"),Zf=Symbol.for("react.lazy"),og=Symbol.for("react.activity"),sg=Symbol.for("react.view_transition"),Gf=Symbol.iterator;function fg(t){return t===null||typeof t!="object"?null:(t=Gf&&t[Gf]||t["@@iterator"],typeof t=="function"?t:null)}var Wf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Kf=Object.assign,Jf={};function Ja(t,e,n){this.props=t,this.context=e,this.refs=Jf,this.updater=n||Wf}Ja.prototype.isReactComponent={};Ja.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ja.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Ff(){}Ff.prototype=Ja.prototype;function Nr(t,e,n){this.props=t,this.context=e,this.refs=Jf,this.updater=n||Wf}var zr=Nr.prototype=new Ff;zr.constructor=Nr;Kf(zr,Ja.prototype);zr.isPureReactComponent=!0;var Vf=Array.isArray;function xr(){}var ut={H:null,A:null,T:null,S:null},Pf=Object.prototype.hasOwnProperty;function wr(t,e,n){var a=n.ref;return{$$typeof:Ar,type:t,key:e,ref:a!==void 0?a:null,props:n}}function dg(t,e){return wr(t.type,e,t.props)}function Er(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ar}function mg(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Xf=/\/+/g;function Tr(t,e){return typeof t=="object"&&t!==null&&t.key!=null?mg(""+t.key):e.toString(36)}function hg(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(xr,xr):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Ka(t,e,n,a,l){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var u=!1;if(t===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(t.$$typeof){case Ar:case tg:u=!0;break;case Zf:return u=t._init,Ka(u(t._payload),e,n,a,l)}}if(u)return l=l(t),u=a===""?"."+Tr(t,0):a,Vf(l)?(n="",u!=null&&(n=u.replace(Xf,"$&/")+"/"),Ka(l,e,n,"",function(o){return o})):l!=null&&(Er(l)&&(l=dg(l,n+(l.key==null||t&&t.key===l.key?"":(""+l.key).replace(Xf,"$&/")+"/")+u)),e.push(l)),1;u=0;var c=a===""?".":a+":";if(Vf(t))for(var r=0;r<t.length;r++)a=t[r],i=c+Tr(a,r),u+=Ka(a,e,n,i,l);else if(r=fg(t),typeof r=="function")for(t=r.call(t),r=0;!(a=t.next()).done;)a=a.value,i=c+Tr(a,r++),u+=Ka(a,e,n,i,l);else if(i==="object"){if(typeof t.then=="function")return Ka(hg(t),e,n,a,l);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return u}function Nu(t,e,n){if(t==null)return t;var a=[],l=0;return Ka(t,a,"","",function(i){return e.call(n,i,l++)}),a}function pg(t){if(t._status===-1){var e=t._result,n=e();n.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),t._status===-1&&(t._status=0,t._result=n)}if(t._status===1)return t._result.default;throw t._result}var Qf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function $f(t){var e=ut.T,n={};n.types=e!==null?e.types:null,ut.T=n;try{var a=t(),l=ut.S;l!==null&&l(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(xr,Qf)}catch(i){Qf(i)}finally{e!==null&&n.types!==null&&(e.types=n.types),ut.T=e}}function td(t){var e=ut.T;if(e!==null){var n=e.types;n===null?e.types=[t]:n.indexOf(t)===-1&&n.push(t)}else $f(td.bind(null,t))}var vg={map:Nu,forEach:function(t,e,n){Nu(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Nu(t,function(){e++}),e},toArray:function(t){return Nu(t,function(e){return e})||[]},only:function(t){if(!Er(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};k.Activity=og;k.Children=vg;k.Component=Ja;k.Fragment=eg;k.Profiler=ag;k.PureComponent=Nr;k.StrictMode=ng;k.Suspense=cg;k.ViewTransition=sg;k.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ut;k.__COMPILER_RUNTIME={__proto__:null,c:function(t){return ut.H.useMemoCache(t)}};k.addTransitionType=td;k.cache=function(t){return function(){return t.apply(null,arguments)}};k.cacheSignal=function(){return null};k.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var a=Kf({},t.props),l=t.key;if(e!=null)for(i in e.key!==void 0&&(l=""+e.key),e)!Pf.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(a[i]=e[i]);var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];a.children=u}return wr(t.type,l,a)};k.createContext=function(t){return t={$$typeof:ig,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:lg,_context:t},t};k.createElement=function(t,e,n){var a,l={},i=null;if(e!=null)for(a in e.key!==void 0&&(i=""+e.key),e)Pf.call(e,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=e[a]);var u=arguments.length-2;if(u===1)l.children=n;else if(1<u){for(var c=Array(u),r=0;r<u;r++)c[r]=arguments[r+2];l.children=c}if(t&&t.defaultProps)for(a in u=t.defaultProps,u)l[a]===void 0&&(l[a]=u[a]);return wr(t,i,l)};k.createRef=function(){return{current:null}};k.forwardRef=function(t){return{$$typeof:ug,render:t}};k.isValidElement=Er;k.lazy=function(t){return{$$typeof:Zf,_payload:{_status:-1,_result:t},_init:pg}};k.memo=function(t,e){return{$$typeof:rg,type:t,compare:e===void 0?null:e}};k.startTransition=$f;k.unstable_useCacheRefresh=function(){return ut.H.useCacheRefresh()};k.use=function(t){return ut.H.use(t)};k.useActionState=function(t,e,n){return ut.H.useActionState(t,e,n)};k.useCallback=function(t,e){return ut.H.useCallback(t,e)};k.useContext=function(t){return ut.H.useContext(t)};k.useDebugValue=function(){};k.useDeferredValue=function(t,e){return ut.H.useDeferredValue(t,e)};k.useEffect=function(t,e){return ut.H.useEffect(t,e)};k.useEffectEvent=function(t){return ut.H.useEffectEvent(t)};k.useId=function(){return ut.H.useId()};k.useImperativeHandle=function(t,e,n){return ut.H.useImperativeHandle(t,e,n)};k.useInsertionEffect=function(t,e){return ut.H.useInsertionEffect(t,e)};k.useLayoutEffect=function(t,e){return ut.H.useLayoutEffect(t,e)};k.useMemo=function(t,e){return ut.H.useMemo(t,e)};k.useOptimistic=function(t,e){return ut.H.useOptimistic(t,e)};k.useReducer=function(t,e,n){return ut.H.useReducer(t,e,n)};k.useRef=function(t){return ut.H.useRef(t)};k.useState=function(t){return ut.H.useState(t)};k.useSyncExternalStore=function(t,e,n){return ut.H.useSyncExternalStore(t,e,n)};k.useTransition=function(){return ut.H.useTransition()};k.version="19.3.1"});var Bn=Ze((Rb,nd)=>{"use strict";nd.exports=ed()});var ld=Ze(zu=>{"use strict";var gg=Symbol.for("react.transitional.element"),yg=Symbol.for("react.fragment");function ad(t,e,n){var a=null;if(n!==void 0&&(a=""+n),e.key!==void 0&&(a=""+e.key),"key"in e){n={};for(var l in e)l!=="key"&&(n[l]=e[l])}else n=e;return e=n.ref,{$$typeof:gg,type:t,key:a,ref:e!==void 0?e:null,props:n}}zu.Fragment=yg;zu.jsx=ad;zu.jsxs=ad});var ga=Ze((kb,id)=>{"use strict";id.exports=ld()});var yd=Ze(mt=>{"use strict";function Br(t,e){var n=t.length;t.push(e);t:for(;0<n;){var a=n-1>>>1,l=t[a];if(0<wu(l,e))t[a]=e,t[n]=l,n=a;else break t}}function Je(t){return t.length===0?null:t[0]}function Ou(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var a=0,l=t.length,i=l>>>1;a<i;){var u=2*(a+1)-1,c=t[u],r=u+1,o=t[r];if(0>wu(c,n))r<l&&0>wu(o,c)?(t[a]=o,t[r]=n,a=r):(t[a]=c,t[u]=n,a=u);else if(r<l&&0>wu(o,n))t[a]=o,t[r]=n,a=r;else break t}}return e}function wu(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}mt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(od=performance,mt.unstable_now=function(){return od.now()}):(Mr=Date,sd=Mr.now(),mt.unstable_now=function(){return Mr.now()-sd});var od,Mr,sd,gn=[],qn=[],Sg=1,Ae=null,Vt=3,kr=!1,yi=!1,bi=!1,Hr=!1,md=typeof setTimeout=="function"?setTimeout:null,hd=typeof clearTimeout=="function"?clearTimeout:null,fd=typeof setImmediate<"u"?setImmediate:null;function Eu(t){for(var e=Je(qn);e!==null;){if(e.callback===null)Ou(qn);else if(e.startTime<=t)Ou(qn),e.sortIndex=e.expirationTime,Br(gn,e);else break;e=Je(qn)}}function qr(t){if(bi=!1,Eu(t),!yi)if(Je(gn)!==null)yi=!0,nl||(nl=!0,el());else{var e=Je(qn);e!==null&&jr(qr,e.startTime-t)}}var nl=!1,Si=-1,pd=5,vd=-1;function gd(){return Hr?!0:!(mt.unstable_now()-vd<pd)}function Ir(){if(Hr=!1,nl){var t=mt.unstable_now();vd=t;var e=!0;try{t:{yi=!1,bi&&(bi=!1,hd(Si),Si=-1),kr=!0;var n=Vt;try{e:{for(Eu(t),Ae=Je(gn);Ae!==null&&!(Ae.expirationTime>t&&gd());){var a=Ae.callback;if(typeof a=="function"){Ae.callback=null,Vt=Ae.priorityLevel;var l=a(Ae.expirationTime<=t);if(t=mt.unstable_now(),typeof l=="function"){Ae.callback=l,Eu(t),e=!0;break e}Ae===Je(gn)&&Ou(gn),Eu(t)}else Ou(gn);Ae=Je(gn)}if(Ae!==null)e=!0;else{var i=Je(qn);i!==null&&jr(qr,i.startTime-t),e=!1}}break t}finally{Ae=null,Vt=n,kr=!1}e=void 0}}finally{e?el():nl=!1}}}var el;typeof fd=="function"?el=function(){fd(Ir)}:typeof MessageChannel<"u"?(Rr=new MessageChannel,dd=Rr.port2,Rr.port1.onmessage=Ir,el=function(){dd.postMessage(null)}):el=function(){md(Ir,0)};var Rr,dd;function jr(t,e){Si=md(function(){t(mt.unstable_now())},e)}mt.unstable_IdlePriority=5;mt.unstable_ImmediatePriority=1;mt.unstable_LowPriority=4;mt.unstable_NormalPriority=3;mt.unstable_Profiling=null;mt.unstable_UserBlockingPriority=2;mt.unstable_cancelCallback=function(t){t.callback=null};mt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):pd=0<t?Math.floor(1e3/t):5};mt.unstable_getCurrentPriorityLevel=function(){return Vt};mt.unstable_next=function(t){switch(Vt){case 1:case 2:case 3:var e=3;break;default:e=Vt}var n=Vt;Vt=e;try{return t()}finally{Vt=n}};mt.unstable_requestPaint=function(){Hr=!0};mt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Vt;Vt=t;try{return e()}finally{Vt=n}};mt.unstable_scheduleCallback=function(t,e,n){var a=mt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,t={id:Sg++,callback:e,priorityLevel:t,startTime:n,expirationTime:l,sortIndex:-1},n>a?(t.sortIndex=n,Br(qn,t),Je(gn)===null&&t===Je(qn)&&(bi?(hd(Si),Si=-1):bi=!0,jr(qr,n-a))):(t.sortIndex=l,Br(gn,t),yi||kr||(yi=!0,nl||(nl=!0,el()))),t};mt.unstable_shouldYield=gd;mt.unstable_wrapCallback=function(t){var e=Vt;return function(){var n=Vt;Vt=e;try{return t.apply(this,arguments)}finally{Vt=n}}}});var Sd=Ze((qb,bd)=>{"use strict";bd.exports=yd()});var xd=Ze(Xt=>{"use strict";var Ug=Bn();function Td(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function jn(){}var Wt={d:{f:jn,r:function(){throw Error(Td(522))},D:jn,C:jn,L:jn,m:jn,X:jn,S:jn,M:jn},p:0,findDOMNode:null},Tg=Symbol.for("react.portal"),xg=Symbol.for("react.recoverable"),Ud=Symbol.for("react.optimistic_key");function Ag(t,e,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Tg,key:a==null?null:a===Ud?Ud:""+a,children:t,containerInfo:e,implementation:n}}var Ui=Ug.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Cu(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Xt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Wt;Xt.browser=function(t){return{$$typeof:xg,_reason:t}};Xt.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Td(299));return Ag(t,e,null,n)};Xt.flushSync=function(t){var e=Ui.T,n=Wt.p;try{if(Ui.T=null,Wt.p=2,t)return t()}finally{Ui.T=e,Wt.p=n,Wt.d.f()}};Xt.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Wt.d.C(t,e))};Xt.prefetchDNS=function(t){typeof t=="string"&&Wt.d.D(t)};Xt.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,a=Cu(n,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?Wt.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:i}):n==="script"&&Wt.d.X(t,{crossOrigin:a,integrity:l,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Xt.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=Cu(e.as,e.crossOrigin);Wt.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Wt.d.M(t)};Xt.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,a=Cu(n,e.crossOrigin);Wt.d.L(t,n,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Xt.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=Cu(e.as,e.crossOrigin);Wt.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Wt.d.m(t)};Xt.requestFormReset=function(t){Wt.d.r(t)};Xt.unstable_batchedUpdates=function(t,e){return t(e)};Xt.useFormState=function(t,e,n){return Ui.H.useFormState(t,e,n)};Xt.useFormStatus=function(){return Ui.H.useHostTransitionStatus()};Xt.version="19.3.1"});var zd=Ze((Lb,Nd)=>{"use strict";function Ad(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ad)}catch(t){console.error(t)}}Ad(),Nd.exports=xd()});var dv=Ze(fr=>{"use strict";var Et=Sd(),f0=Bn(),Ng=zd();function S(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ru(t){for(var e=t,n=e;n&&!n.alternate;)e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function m0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h0(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function wd(t){if(ru(t)!==t)throw Error(S(188))}function zg(t){var e=t.alternate;if(!e){if(e=ru(t),e===null)throw Error(S(188));return e!==t?null:t}for(var n=t,a=e;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return wd(l),t;if(i===a)return wd(l),e;i=i.sibling}throw Error(S(188))}if(n.return!==a.return)n=l,a=i;else{for(var u=!1,c=l.child;c;){if(c===n){u=!0,n=l,a=i;break}if(c===a){u=!0,a=l,n=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===n){u=!0,n=i,a=l;break}if(c===a){u=!0,a=i,n=l;break}c=c.sibling}if(!u)throw Error(S(189))}}if(n.alternate!==a)throw Error(S(190))}if(n.tag!==3)throw Error(S(188));return n.stateNode.current===n?t:e}function p0(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=p0(t),e!==null)return e;t=t.sibling}return null}function ie(t,e,n,a,l,i){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&n(t,a,l,i)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&ie(t.child,e,n,a,l,i))return!0;t=t.sibling}return!1}function Ya(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function Ed(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function v0(t){var e=[null,null],n=Ya(t);return n===null||g0(e,t,n.child,{foundSelf:!1}),e}function g0(t,e,n,a){for(;n!==null;){if(n===e)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return t[1]=n,!0;t[0]=n}else if((n.tag!==22||n.memoizedState===null)&&g0(t,e,n.child,a))return!0;n=n.sibling}return!1}function wt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(S(559))}}var ol=null,bo=null;function wg(t,e,n){return t===n?!0:t===e?(ol=t,!0):!1}function Eg(t,e,n){return t===n?(bo=t,!1):t===e?(bo!==null&&(ol=t),!0):!1}function Od(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function So(t,e,n){for(var a=0,l=t;l;l=n(l))a++;l=0;for(var i=e;i;i=n(i))l++;for(;0<a-l;)t=n(t),a--;for(;0<l-a;)e=n(e),l--;for(;a--;){if(t===e||e!==null&&t===e.alternate)return t;t=n(t),e=n(e)}return null}var lt=Object.assign,Og=Symbol.for("react.element"),Du=Symbol.for("react.transitional.element"),Ei=Symbol.for("react.portal"),sl=Symbol.for("react.fragment"),y0=Symbol.for("react.strict_mode"),Uo=Symbol.for("react.profiler"),b0=Symbol.for("react.consumer"),nn=Symbol.for("react.context"),Cs=Symbol.for("react.forward_ref"),To=Symbol.for("react.suspense"),xo=Symbol.for("react.suspense_list"),Ds=Symbol.for("react.memo"),Vn=Symbol.for("react.lazy"),Ao=Symbol.for("react.activity"),Cg=Symbol.for("react.legacy_hidden"),Dg=Symbol.for("react.memo_cache_sentinel"),No=Symbol.for("react.view_transition"),_g=Symbol.for("react.recoverable"),Cd=Symbol.iterator;function Ti(t){return t===null||typeof t!="object"?null:(t=Cd&&t[Cd]||t["@@iterator"],typeof t=="function"?t:null)}var Mg=Symbol.for("react.client.reference");function zo(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mg?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case sl:return"Fragment";case Uo:return"Profiler";case y0:return"StrictMode";case To:return"Suspense";case xo:return"SuspenseList";case Ao:return"Activity";case No:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Ei:return"Portal";case nn:return t.displayName||"Context";case b0:return(t._context.displayName||"Context")+".Consumer";case Cs:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ds:return e=t.displayName||null,e!==null?e:zo(t.type)||"Memo";case Vn:e=t._payload,t=t._init;try{return zo(t(e))}catch{}}return null}var Oi=Array.isArray,I=f0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=Ng.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Oa={pending:!1,data:null,method:null,action:null},wo=[],fl=-1;function sn(t){return{current:t}}function kt(t){0>fl||(t.current=wo[fl],wo[fl]=null,fl--)}function st(t,e){fl++,wo[fl]=t.current,t.current=e}var cn=sn(null),Qi=sn(null),$n=sn(null),gc=sn(null);function yc(t,e){switch(st($n,e),st(Qi,t),st(cn,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Vm(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Vm(e),t=Lp(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}kt(cn),st(cn,t)}function Dl(){kt(cn),kt(Qi),kt($n)}function Eo(t){var e=t.memoizedState;e!==null&&(Ll._currentValue=e.memoizedState,st(gc,t)),e=cn.current;var n=Lp(e,t.type);e!==n&&(st(Qi,t),st(cn,n))}function bc(t){Qi.current===t&&(kt(cn),kt(Qi)),gc.current===t&&(kt(gc),Ll._currentValue=Oa)}var Lr,Dd;function Yn(t){if(Lr===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Lr=e&&e[1]||"",Dd=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Lr+t+Dd}var Yr=!1;function Gr(t,e){if(!t||Yr)return"";Yr=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(b){var f=b}Reflect.construct(t,[],p)}else{try{p.call()}catch(b){f=b}p=!1;try{var v=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new t}finally{p&&(v!==void 0?Object.defineProperty(t.prototype,"props",v):delete t.prototype.props)}}}else{try{throw Error()}catch(b){f=b}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(b){if(b&&f&&typeof b.stack=="string")return[b.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var r=u.split(`
`),o=c.split(`
`);for(l=a=0;a<r.length&&!r[a].includes("DetermineComponentFrameRoot");)a++;for(;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;if(a===r.length||l===o.length)for(a=r.length-1,l=o.length-1;1<=a&&0<=l&&r[a]!==o[l];)l--;for(;1<=a&&0<=l;a--,l--)if(r[a]!==o[l]){if(a!==1||l!==1)do if(a--,l--,0>l||r[a]!==o[l]){var s=`
`+r[a].replace(" at new "," at ");return t.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",t.displayName)),s}while(1<=a&&0<=l);break}}}finally{Yr=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Yn(n):""}function Ig(t,e){switch(t.tag){case 26:case 27:case 5:return Yn(t.type);case 16:return Yn("Lazy");case 13:return t.child!==e&&e!==null?Yn("Suspense Fallback"):Yn("Suspense");case 19:return Yn("SuspenseList");case 0:case 15:return Gr(t.type,!1);case 11:return Gr(t.type.render,!1);case 1:return Gr(t.type,!0);case 31:return Yn("Activity");case 30:return Yn("ViewTransition");default:return""}}function _d(t){try{var e="",n=null;do e+=Ig(t,n),n=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Oo=Object.prototype.hasOwnProperty,_s=Et.unstable_scheduleCallback,Vr=Et.unstable_cancelCallback,Rg=Et.unstable_shouldYield,Bg=Et.unstable_requestPaint,he=Et.unstable_now,kg=Et.unstable_getCurrentPriorityLevel,S0=Et.unstable_ImmediatePriority,U0=Et.unstable_UserBlockingPriority,Sc=Et.unstable_NormalPriority,Hg=Et.unstable_LowPriority,T0=Et.unstable_IdlePriority,qg=Et.log,jg=Et.unstable_setDisableYieldValue,ou=null,pe=null;function Zn(t){if(typeof qg=="function"&&jg(t),pe&&typeof pe.setStrictMode=="function")try{pe.setStrictMode(ou,t)}catch{}}var ve=Math.clz32?Math.clz32:Gg,Lg=Math.log,Yg=Math.LN2;function Gg(t){return t>>>=0,t===0?32:31-(Lg(t)/Yg|0)|0}var _u=256,Mu=262144,Iu=4194304;function Aa(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Qc(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var l=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?l=Aa(a):(u&=c,u!==0?l=Aa(u):n||(n=c&~t,n!==0&&(l=Aa(n))))):(c=a&~i,c!==0?l=Aa(c):u!==0?l=Aa(u):n||(n=a&~t,n!==0&&(l=Aa(n)))),l===0?0:e!==0&&e!==l&&(e&i)===0&&(i=l&-l,n=e&-e,i>=n||i===32&&(n&4194048)!==0)?e:l}function su(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function x0(t,e){(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var a=31-ve(n),l=1<<a;e|=t[a],n&=~l}return e}function Vg(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function A0(){var t=Iu;return Iu<<=1,(Iu&62914560)===0&&(Iu=4194304),t}function Xr(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function fu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Xg(t,e,n,a,l,i){var u=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var c=t.entanglements,r=t.expirationTimes,o=t.hiddenUpdates;for(n=u&~n;0<n;){var s=31-ve(n),p=1<<s;c[s]=0,r[s]=-1;var f=o[s];if(f!==null)for(o[s]=null,s=0;s<f.length;s++){var v=f[s];v!==null&&(v.lane&=-536870913)}n&=~p}a!==0&&N0(t,a,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~e))}function N0(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-ve(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&261930}function z0(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-ve(n),l=1<<a;l&e|t[a]&e&&(t[a]|=e),n&=~l}}function w0(t,e){var n=e&-e;return n=(n&42)!==0?1:Ms(n),(n&(t.suspendedLanes|e))!==0?0:n}function Ms(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Is(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function E0(){var t=W.p;return t!==0?t:(t=window.event,t===void 0?32:ov(t.type))}function Md(t,e){var n=W.p;try{return W.p=t,e()}finally{W.p=n}}var Cn=Math.random().toString(36).slice(2),Rt="__reactFiber$"+Cn,ue="__reactProps$"+Cn,Vl="__reactContainer$"+Cn,Id="__reactEvents$"+Cn,Qg="__reactListeners$"+Cn,Zg="__reactHandles$"+Cn,Rd="__reactResources$"+Cn,du="__reactMarker$"+Cn,Uc="__reactLoad$"+Cn;function Zc(t){delete t[Rt],delete t[ue],delete t[Qg],delete t[Zg]}function wa(t){var e;if(e=t[Rt])return e;for(var n=t.parentNode;n;){if(e=n[Vl]||n[Rt]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Pm(t);t!==null;){if(n=t[Rt])return n;t=Pm(t)}return e}t=n,n=t.parentNode}return null}function Xl(t){if(t=t[Rt]||t[Vl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Ci(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(S(33))}function Ul(t){var e=t[Rd];return e||(e=t[Rd]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function _t(t){t[du]=!0}function O0(t){t[Uc]=void 0}var C0=new Set,D0={};function Ga(t,e){_l(t,e),_l(t+"Capture",e)}function _l(t,e){for(D0[t]=e,t=0;t<e.length;t++)C0.add(e[t])}var Wg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bd={},kd={};function Kg(t){return Oo.call(kd,t)?!0:Oo.call(Bd,t)?!1:Wg.test(t)?kd[t]=!0:(Bd[t]=!0,!1)}var Q=!1;function Hd(){var t=Q;return Q=!1,t}function Pu(t,e,n){if(Kg(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,n)}}function Ru(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,n)}}function yn(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,a)}}function se(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function _0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Jg(t,e,n){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Co(t){if(!t._valueTracker){var e=_0(t)?"checked":"value";t._valueTracker=Jg(t,e,""+t[e])}}function M0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=_0(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}var Fg=/[\n"\\]/g;function Oe(t){return t.replace(Fg,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Do(t,e,n,a,l,i,u,c){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),e!=null?u==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+se(e)):t.value!==""+se(e)&&(t.value=""+se(e)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),e!=null?u==="number"&&t.value==e?Qr(t,se(t.value)):Qr(t,se(e)):n!=null?Qr(t,se(n)):a!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+se(c):t.removeAttribute("name")}function I0(t,e,n,a,l,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){Co(t);return}n=n!=null?""+se(n):"",e=e!=null?""+se(e):n,c||e===t.value||(t.value=e),t.defaultValue=e}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=c?t.checked:!!a,t.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),Co(t)}function Qr(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Tl(t,e,n,a){if(t=t.options,e){e={};for(var l=0;l<n.length;l++)e["$"+n[l]]=!0;for(n=0;n<t.length;n++)l=e.hasOwnProperty("$"+t[n].value),t[n].selected!==l&&(t[n].selected=l),l&&a&&(t[n].defaultSelected=!0)}else{for(n=""+se(n),e=null,l=0;l<t.length;l++){if(t[l].value===n){t[l].selected=!0,a&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function R0(t,e,n){if(e!=null&&(e=""+se(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+se(n):""}function B0(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(S(92));if(Oi(a)){if(1<a.length)throw Error(S(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=se(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a),Co(t)}function Ml(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Pg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function qd(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!="number"||n===0||Pg.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function k0(t,e,n){if(e!=null&&typeof e!="object")throw Error(S(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="",Q=!0);for(var l in e)a=e[l],e.hasOwnProperty(l)&&n[l]!==a&&(qd(t,l,a),Q=!0)}else for(var i in e)e.hasOwnProperty(i)&&qd(t,i,e[i])}function Rs(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $g=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),t1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $u(t){return t1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function an(){}var _o=null;function Bs(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var dl=null,xl=null;function jd(t){var e=Xl(t);if(e&&(t=e.stateNode)){var n=t[ue]||null;t:switch(t=e.stateNode,e.type){case"input":if(Do(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Oe(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var l=a[ue]||null;if(!l)throw Error(S(90));Do(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&M0(a)}break t;case"textarea":R0(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Tl(t,!!n.multiple,e,!1)}}}var Zr=!1;function H0(t,e,n){if(Zr)return t(e,n);Zr=!0;try{var a=t(e);return a}finally{if(Zr=!1,(dl!==null||xl!==null)&&(cr(),dl&&(e=dl,t=xl,xl=dl=null,jd(e),t)))for(e=0;e<t.length;e++)jd(t[e])}}function Zi(t,e){var n=t.stateNode;if(n===null)return null;var a=n[ue]||null;if(a===null)return null;n=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(S(231,e,typeof n));return n}var An=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mo=!1;if(An)try{al={},Object.defineProperty(al,"passive",{get:function(){Mo=!0}}),window.addEventListener("test",al,al),window.removeEventListener("test",al,al)}catch{Mo=!1}var al,Wn=null,ks=null,tc=null;function q0(){if(tc)return tc;var t,e=ks,n=e.length,a,l="value"in Wn?Wn.value:Wn.textContent,i=l.length;for(t=0;t<n&&e[t]===l[t];t++);var u=n-t;for(a=1;a<=u&&e[n-a]===l[i-a];a++);return tc=l.slice(t,1<a?1-a:void 0)}function ec(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Bu(){return!0}function Ld(){return!1}function Pt(t){function e(n,a,l,i,u){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(n=t[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Bu:Ld,this.isPropagationStopped=Ld,this}return lt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Bu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Bu)},persist:function(){},isPersistent:Bu}),e}var ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wc=Pt(ha),mu=lt({},ha,{view:0,detail:0}),e1=Pt(mu),Wr,Kr,xi,Kc=lt({},mu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hs,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xi&&(xi&&t.type==="mousemove"?(Wr=t.screenX-xi.screenX,Kr=t.screenY-xi.screenY):Kr=Wr=0,xi=t),Wr)},movementY:function(t){return"movementY"in t?t.movementY:Kr}}),Yd=Pt(Kc),n1=lt({},Kc,{dataTransfer:0}),a1=Pt(n1),l1=lt({},mu,{relatedTarget:0}),Jr=Pt(l1),i1=lt({},ha,{animationName:0,elapsedTime:0,pseudoElement:0}),u1=Pt(i1),c1=lt({},ha,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),r1=Pt(c1),o1=lt({},ha,{data:0}),Gd=Pt(o1),s1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},f1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},d1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function m1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=d1[t])?!!e[t]:!1}function Hs(){return m1}var h1=lt({},mu,{key:function(t){if(t.key){var e=s1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ec(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?f1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hs,charCode:function(t){return t.type==="keypress"?ec(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ec(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),p1=Pt(h1),v1=lt({},Kc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vd=Pt(v1),g1=lt({},ha,{submitter:0}),y1=Pt(g1),b1=lt({},mu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hs}),S1=Pt(b1),U1=lt({},ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),T1=Pt(U1),x1=lt({},Kc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),A1=Pt(x1),N1=lt({},ha,{newState:0,oldState:0,source:0}),z1=Pt(N1),w1=[9,13,27,32],qs=An&&"CompositionEvent"in window,Mi=null;An&&"documentMode"in document&&(Mi=document.documentMode);var E1=An&&"TextEvent"in window&&!Mi,j0=An&&(!qs||Mi&&8<Mi&&11>=Mi),Xd=" ",Qd=!1;function L0(t,e){switch(t){case"keyup":return w1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Y0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ml=!1;function O1(t,e){switch(t){case"compositionend":return Y0(e);case"keypress":return e.which!==32?null:(Qd=!0,Xd);case"textInput":return t=e.data,t===Xd&&Qd?null:t;default:return null}}function C1(t,e){if(ml)return t==="compositionend"||!qs&&L0(t,e)?(t=q0(),tc=ks=Wn=null,ml=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return j0&&e.locale!=="ko"?null:e.data;default:return null}}var D1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!D1[t.type]:e==="textarea"}function G0(t,e,n,a){dl?xl?xl.push(a):xl=[a]:dl=a,e=Gc(e,"onChange"),0<e.length&&(n=new Wc("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var Ii=null,Wi=null;function _1(t){Hp(t,0)}function Jc(t){var e=Ci(t);if(M0(e))return t}function Wd(t,e){if(t==="change")return e}var V0=!1;An&&(An?(Hu="oninput"in document,Hu||(Fr=document.createElement("div"),Fr.setAttribute("oninput","return;"),Hu=typeof Fr.oninput=="function"),ku=Hu):ku=!1,V0=ku&&(!document.documentMode||9<document.documentMode));var ku,Hu,Fr;function Kd(){Ii&&(Ii.detachEvent("onpropertychange",X0),Wi=Ii=null)}function X0(t){if(t.propertyName==="value"&&Jc(Wi)){var e=[];G0(e,Wi,t,Bs(t)),H0(_1,e)}}function M1(t,e,n){t==="focusin"?(Kd(),Ii=e,Wi=n,Ii.attachEvent("onpropertychange",X0)):t==="focusout"&&Kd()}function I1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Jc(Wi)}function R1(t,e){if(t==="click")return Jc(e)}function B1(t,e){if(t==="input"||t==="change")return Jc(e)}function k1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ye=typeof Object.is=="function"?Object.is:k1;function Ki(t,e){if(ye(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Oo.call(e,l)||!ye(t[l],e[l]))return!1}return!0}function Io(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Jd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Fd(t,e){var n=Jd(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Jd(n)}}function Q0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Q0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Z0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Io(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Io(t.document)}return e}function js(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var H1=An&&"documentMode"in document&&11>=document.documentMode,hl=null,Ro=null,Ri=null,Bo=!1;function Pd(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Bo||hl==null||hl!==Io(a)||(a=hl,"selectionStart"in a&&js(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ri&&Ki(Ri,a)||(Ri=a,a=Gc(Ro,"onSelect"),0<a.length&&(e=new Wc("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=hl)))}function Ta(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var pl={animationend:Ta("Animation","AnimationEnd"),animationiteration:Ta("Animation","AnimationIteration"),animationstart:Ta("Animation","AnimationStart"),transitionrun:Ta("Transition","TransitionRun"),transitionstart:Ta("Transition","TransitionStart"),transitioncancel:Ta("Transition","TransitionCancel"),transitionend:Ta("Transition","TransitionEnd")},Pr={},W0={};An&&(W0=document.createElement("div").style,"AnimationEvent"in window||(delete pl.animationend.animation,delete pl.animationiteration.animation,delete pl.animationstart.animation),"TransitionEvent"in window||delete pl.transitionend.transition);function Va(t){if(Pr[t])return Pr[t];if(!pl[t])return t;var e=pl[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in W0)return Pr[t]=e[n];return t}var K0=Va("animationend"),J0=Va("animationiteration"),F0=Va("animationstart"),q1=Va("transitionrun"),j1=Va("transitionstart"),L1=Va("transitioncancel"),P0=Va("transitionend"),$0=new Map,ko="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ko.push("scrollEnd");function Ve(t,e){$0.set(t,e),Ga(e,[t])}var Y1=0;function Nn(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ge.identifierPrefix;var n=Y1++;return t="_"+t+"t_"+n.toString(32)+"_",e.autoName=t}function $d(t){if(t==null||typeof t=="string")return t;var e=null,n=Cl;if(n!==null)for(var a=0;a<n.length;a++){var l=t[n[a]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function Dn(t,e){return t=$d(t),e=$d(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Tc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ze=[],vl=0,Ls=0;function Fc(){for(var t=vl,e=Ls=vl=0;e<t;){var n=ze[e];ze[e++]=null;var a=ze[e];ze[e++]=null;var l=ze[e];ze[e++]=null;var i=ze[e];if(ze[e++]=null,a!==null&&l!==null){var u=a.pending;u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l}i!==0&&th(n,l,i)}}function Pc(t,e,n,a){ze[vl++]=t,ze[vl++]=e,ze[vl++]=n,ze[vl++]=a,Ls|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Ys(t,e,n,a){return Pc(t,e,n,a),xc(t)}function Xa(t,e){return Pc(t,null,null,e),xc(t)}function th(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=t.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&e!==null&&(l=31-ve(n),t=i.hiddenUpdates,a=t[l],a===null?t[l]=[e]:a.push(e),e.lane=n|536870912),i):null}function xc(t){if(50<Xi)throw Xi=0,fc=null,Error(S(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var gl={};function G1(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ae(t,e,n,a){return new G1(t,e,n,a)}function Gs(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Tn(t,e){var n=t.alternate;return n===null?(n=ae(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&1206910976,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function eh(t,e){t.flags&=1206910978;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function nc(t,e,n,a,l,i){var u=0;if(a=t,typeof a=="function")Gs(a)&&(u=1);else if(typeof a=="string")u=p2(t,n,cn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(a){case Ao:return t=ae(31,n,e,l),t.elementType=Ao,t.lanes=i,t;case sl:return Ca(n.children,l,i,e);case y0:u=8,l|=24;break;case Uo:return t=ae(12,n,e,l|2),t.elementType=Uo,t.lanes=i,t;case To:return t=ae(13,n,e,l),t.elementType=To,t.lanes=i,t;case xo:return t=ae(19,n,e,l),t.elementType=xo,t.lanes=i,t;case Cg:case No:return t=l|32,t=ae(30,n,e,t),t.elementType=No,t.lanes=i,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case nn:u=10;break t;case b0:u=9;break t;case Cs:u=11;break t;case Ds:u=14;break t;case Vn:u=16,a=null;break t}u=29,n=Error(S(130,t===null?"null":typeof t,"")),a=null}return e=ae(u,n,e,l),e.elementType=t,e.type=a,e.lanes=i,e}function Ca(t,e,n,a){return t=ae(7,t,a,e),t.lanes=n,t}function $r(t,e,n){return t=ae(6,t,null,e),t.lanes=n,t}function nh(t){var e=ae(18,null,null,0);return e.stateNode=t,e}function to(t,e,n){return e=ae(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var tm=new WeakMap;function Ce(t,e){if(typeof t=="object"&&t!==null){var n=tm.get(t);return n!==void 0?n:(e={value:t,source:e,stack:_d(e)},tm.set(t,e),e)}return{value:t,source:e,stack:_d(e)}}var yl=[],bl=0,Ac=null,Ji=0,we=[],Ee=0,oa=null,ln=1,un="";function Sn(t,e){yl[bl++]=Ji,yl[bl++]=Ac,Ac=t,Ji=e}function ah(t,e,n){we[Ee++]=ln,we[Ee++]=un,we[Ee++]=oa,oa=t;var a=ln;t=un;var l=32-ve(a)-1;a&=~(1<<l),n+=1;var i=32-ve(e)+l;if(30<i){var u=l-l%5;i=(a&(1<<u)-1).toString(32),a>>=u,l-=u,ln=1<<32-ve(e)+l|n<<l|a,un=i+t}else ln=1<<i|n<<l|a,un=t}function $c(t){t.return!==null&&(Sn(t,1),ah(t,1,0))}function Vs(t){for(;t===Ac;)Ac=yl[--bl],yl[bl]=null,Ji=yl[--bl],yl[bl]=null;for(;t===oa;)oa=we[--Ee],we[Ee]=null,un=we[--Ee],we[Ee]=null,ln=we[--Ee],we[Ee]=null}function lh(t,e){we[Ee++]=ln,we[Ee++]=un,we[Ee++]=oa,ln=e.id,un=e.overflow,oa=t}var Mt=null,ot=null,L=!1,ta=null,De=!1,Ho=Error(S(519));function sa(t){var e=Error(S(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fi(Ce(e,t)),Ho}function em(t){var e=t.stateNode,n=t.type,a=t.memoizedProps;switch(e[Rt]=t,e[ue]=a,n){case"dialog":Y("cancel",e),Y("close",e);break;case"iframe":case"object":case"embed":Y("load",e);break;case"video":case"audio":for(n=0;n<eu.length;n++)Y(eu[n],e);break;case"source":Y("error",e);break;case"img":case"image":case"link":Y("error",e),Y("load",e);break;case"details":Y("toggle",e);break;case"input":Y("invalid",e),I0(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Y("invalid",e);break;case"textarea":Y("invalid",e),B0(e,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||a.suppressHydrationWarning===!0||jp(e.textContent,n)?(a.popover!=null&&(Y("beforetoggle",e),Y("toggle",e)),a.onScroll!=null&&Y("scroll",e),a.onScrollEnd!=null&&Y("scrollend",e),a.onClick!=null&&(e.onclick=an),e=!0):e=!1,e||sa(t,!0)}function Nc(t){for(Mt=t.return;Mt;)switch(Mt.tag){case 5:case 31:case 13:De=!1;return;case 27:case 3:De=!0;return;default:Mt=Mt.return}}function ll(t){if(t!==Mt)return!1;if(!L)return Nc(t),L=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Ts(t.type,t.memoizedProps)),n=!n),n&&ot&&sa(t),Nc(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));ot=Fm(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));ot=Fm(t)}else e===27?(e=ot,pa(t.type)?(t=zs,zs=null,ot=t):ot=e):ot=Mt?_e(t.stateNode.nextSibling):null;return!0}function Ia(){ot=Mt=null,L=!1}function eo(){var t=ta;return t!==null&&(ee===null?ee=t:ee.push.apply(ee,t),ta=null),t}function Fi(t){ta===null?ta=[t]:ta.push(t)}var qo=sn(null),Qa=null,Un=null;function Kn(t,e,n){st(qo,e._currentValue),e._currentValue=n}function xn(t){t._currentValue=qo.current,kt(qo)}function ac(t,e,n){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===n)break;t=t.return}}function jo(t,e,n,a){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=l;for(var r=0;r<e.length;r++)if(c.context===e[r]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),ac(i.return,n,t),a||(u=null);break t}i=c.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(S(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),ac(u,n,t),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,u=l.alternate,u!==null&&(u.lanes|=n),ac(l.return,n,t),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===t){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function Ra(t,e,n,a){t=null;for(var l=e,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(S(387));if(u=u.memoizedProps,u!==null){var c=l.type;ye(l.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(l===gc.current){if(u=l.alternate,u===null)throw Error(S(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ll):t=[Ll])}l=l.return}return t!==null&&jo(e,t,n,a),e.flags|=262144,t!==null}function zc(t){for(t=t.firstContext;t!==null;){if(!ye(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ba(t){Qa=t,Un=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Bt(t){return ih(Qa,t)}function qu(t,e){return Qa===null&&Ba(t),ih(t,e)}function ih(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Un===null){if(t===null)throw Error(S(308));Un=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Un=Un.next=e;return n}var V1=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},X1=Et.unstable_scheduleCallback,Q1=Et.unstable_NormalPriority,At={$$typeof:nn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xs(){return{controller:new V1,data:new Map,refCount:0}}function hu(t){t.refCount--,t.refCount===0&&X1(Q1,function(){t.controller.abort()})}function nm(t,e){if((t.pendingLanes&4194048)!==0){var n=t.transitionTypes;for(n===null&&(n=t.transitionTypes=[]),t=0;t<e.length;t++){var a=e[t];n.indexOf(a)===-1&&n.push(a)}}}var Di=null;function Z1(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Bi=null,Lo=0,ka=0,Al=null;function W1(t,e){if(Bi===null){var n=Bi=[];Lo=0,ka=Sf(),Al={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Lo++,e.then(am,am),e}function am(){if(--Lo===0&&(Di=null,Bi!==null)){Al!==null&&(Al.status="fulfilled");var t=Bi;Bi=null,ka=0,Al=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function K1(t,e){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<n.length;l++)(0,n[l])(e)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var lm=I.S;I.S=function(t,e){if(xp=he(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&W1(t,e),Di!==null)for(var n=Hl;n!==null;)nm(n,Di),n=n.next;if(n=t.types,n!==null){for(var a=Hl;a!==null;)nm(a,n),a=a.next;if(ka!==0){a=Di,a===null&&(a=Di=[]);for(var l=0;l<n.length;l++){var i=n[l];a.indexOf(i)===-1&&a.push(i)}}}lm!==null&&lm(t,e)};var Da=sn(null);function Qs(){var t=Da.current;return t!==null?t:at.pooledCache}function lc(t,e){e===null?st(Da,Da.current):st(Da,e.pool)}function uh(){var t=Qs();return t===null?null:{parent:At._currentValue,pool:t}}var Ql=Error(S(460)),Zs=Error(S(474)),tr=Error(S(542)),wc={then:function(){}};function im(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ch(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(an,an),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,cm(t),t===void 0&&!("reason"in e)?Error(S(600)):t;default:if(typeof e.status=="string")e.then(an,an);else{if(t=at,t!==null&&100<t.shellSuspendCounter)throw Error(S(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,cm(t),t}throw _a=e,Ql}}function Na(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(_a=n,Ql):n}}var _a=null;function um(){if(_a===null)throw Error(S(459));var t=_a;return _a=null,t}function cm(t){if(t===Ql||t===tr)throw Error(S(483))}var Nl=null,Pi=0;function ju(t){var e=Pi;return Pi+=1,Nl===null&&(Nl=[]),ch(Nl,t,e)}function Ln(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Lu(t,e){throw e.$$typeof===Og?Error(S(525)):(t=Object.prototype.toString.call(e),Error(S(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function rh(t){function e(g,m){if(t){var d=g.deletions;d===null?(g.deletions=[m],g.flags|=16):d.push(m)}}function n(g,m){if(!t)return null;for(;m!==null;)e(g,m),m=m.sibling;return null}function a(g){for(var m=new Map;g!==null;)g.key===null?m.set(g.index,g):m.set(g.key,g),g=g.sibling;return m}function l(g,m){return g=Tn(g,m),g.index=0,g.sibling=null,g}function i(g,m,d){return g.index=d,t?(d=g.alternate,d!==null?(d=d.index,d<m?(g.flags|=2,m):d):(g.flags|=134217730,m)):(g.flags|=1048576,m)}function u(g){return t&&g.alternate===null&&(g.flags|=134217730),g}function c(g,m,d,y){return m===null||m.tag!==6?(m=$r(d,g.mode,y),m.return=g,m):(m=l(m,d),m.return=g,m)}function r(g,m,d,y){var A=d.type;return A===sl?(g=s(g,m,d.props.children,y,d.key),Ln(g,d),g):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Vn&&Na(A)===m.type)?(m=l(m,d.props),Ln(m,d),m.return=g,m):(m=nc(d.type,d.key,d.props,null,g.mode,y),Ln(m,d),m.return=g,m)}function o(g,m,d,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==d.containerInfo||m.stateNode.implementation!==d.implementation?(m=to(d,g.mode,y),m.return=g,m):(m=l(m,d.children||[]),m.return=g,m)}function s(g,m,d,y,A){return m===null||m.tag!==7?(m=Ca(d,g.mode,y,A),m.return=g,m):(m=l(m,d),m.return=g,m)}function p(g,m,d){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=$r(""+m,g.mode,d),m.return=g,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Du:return d=nc(m.type,m.key,m.props,null,g.mode,d),Ln(d,m),d.return=g,d;case Ei:return m=to(m,g.mode,d),m.return=g,m;case Vn:return m=Na(m),p(g,m,d)}if(Oi(m)||Ti(m))return m=Ca(m,g.mode,d,null),m.return=g,m;if(typeof m.then=="function")return p(g,ju(m),d);if(m.$$typeof===nn)return p(g,qu(g,m),d);Lu(g,m)}return null}function f(g,m,d,y){var A=m!==null?m.key:null;if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return A!==null?null:c(g,m,""+d,y);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Du:return d.key===A?r(g,m,d,y):null;case Ei:return d.key===A?o(g,m,d,y):null;case Vn:return d=Na(d),f(g,m,d,y)}if(Oi(d)||Ti(d))return A!==null?null:s(g,m,d,y,null);if(typeof d.then=="function")return f(g,m,ju(d),y);if(d.$$typeof===nn)return f(g,m,qu(g,d),y);Lu(g,d)}return null}function v(g,m,d,y,A){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return g=g.get(d)||null,c(m,g,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Du:return g=g.get(y.key===null?d:y.key)||null,r(m,g,y,A);case Ei:return g=g.get(y.key===null?d:y.key)||null,o(m,g,y,A);case Vn:return y=Na(y),v(g,m,d,y,A)}if(Oi(y)||Ti(y))return g=g.get(d)||null,s(m,g,y,A,null);if(typeof y.then=="function")return v(g,m,d,ju(y),A);if(y.$$typeof===nn)return v(g,m,d,qu(m,y),A);Lu(m,y)}return null}function b(g,m,d,y){for(var A=null,O=null,N=m,z=m=0,_=null;N!==null&&z<d.length;z++){N.index>z?(_=N,N=null):_=N.sibling;var M=f(g,N,d[z],y);if(M===null){N===null&&(N=_);break}t&&N&&M.alternate===null&&e(g,N),m=i(M,m,z),O===null?A=M:O.sibling=M,O=M,N=_}if(z===d.length)return n(g,N),L&&Sn(g,z),A;if(N===null){for(;z<d.length;z++)N=p(g,d[z],y),N!==null&&(m=i(N,m,z),O===null?A=N:O.sibling=N,O=N);return L&&Sn(g,z),A}for(N=a(N);z<d.length;z++)_=v(N,g,z,d[z],y),_!==null&&(t&&(M=_.alternate,M!==null&&N.delete(M.key===null?z:M.key)),m=i(_,m,z),O===null?A=_:O.sibling=_,O=_);return t&&N.forEach(function(pt){return e(g,pt)}),L&&Sn(g,z),A}function T(g,m,d,y){if(d==null)throw Error(S(151));for(var A=null,O=null,N=m,z=m=0,_=null,M=d.next();N!==null&&!M.done;z++,M=d.next()){N.index>z?(_=N,N=null):_=N.sibling;var pt=f(g,N,M.value,y);if(pt===null){N===null&&(N=_);break}t&&N&&pt.alternate===null&&e(g,N),m=i(pt,m,z),O===null?A=pt:O.sibling=pt,O=pt,N=_}if(M.done)return n(g,N),L&&Sn(g,z),A;if(N===null){for(;!M.done;z++,M=d.next())M=p(g,M.value,y),M!==null&&(m=i(M,m,z),O===null?A=M:O.sibling=M,O=M);return L&&Sn(g,z),A}for(N=a(N);!M.done;z++,M=d.next())M=v(N,g,z,M.value,y),M!==null&&(t&&(_=M.alternate,_!==null&&N.delete(_.key===null?z:_.key)),m=i(M,m,z),O===null?A=M:O.sibling=M,O=M);return t&&N.forEach(function(ft){return e(g,ft)}),L&&Sn(g,z),A}function w(g,m,d,y){if(typeof d=="object"&&d!==null&&d.type===sl&&d.key===null&&d.props.ref===void 0&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case Du:t:{for(var A=d.key;m!==null;){if(m.key===A){if(A=d.type,A===sl){if(m.tag===7){n(g,m.sibling),y=l(m,d.props.children),Ln(y,d),y.return=g,g=y;break t}}else if(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Vn&&Na(A)===m.type){n(g,m.sibling),y=l(m,d.props),Ln(y,d),y.return=g,g=y;break t}n(g,m);break}else e(g,m);m=m.sibling}d.type===sl?(y=Ca(d.props.children,g.mode,y,d.key),Ln(y,d),y.return=g,g=y):(y=nc(d.type,d.key,d.props,null,g.mode,y),Ln(y,d),y.return=g,g=y)}return u(g);case Ei:t:{for(A=d.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===d.containerInfo&&m.stateNode.implementation===d.implementation){n(g,m.sibling),y=l(m,d.children||[]),y.return=g,g=y;break t}else{n(g,m);break}else e(g,m);m=m.sibling}y=to(d,g.mode,y),y.return=g,g=y}return u(g);case Vn:return d=Na(d),w(g,m,d,y)}if(Oi(d))return b(g,m,d,y);if(Ti(d)){if(A=Ti(d),typeof A!="function")throw Error(S(150));return d=A.call(d),T(g,m,d,y)}if(typeof d.then=="function")return w(g,m,ju(d),y);if(d.$$typeof===nn)return w(g,m,qu(g,d),y);Lu(g,d)}return typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint"?(d=""+d,m!==null&&m.tag===6?(n(g,m.sibling),y=l(m,d),y.return=g,g=y):(n(g,m),y=$r(d,g.mode,y),y.return=g,g=y),u(g)):n(g,m)}return function(g,m,d,y){try{Pi=0;var A=w(g,m,d,y);return Nl=null,A}catch(N){if(N===Ql||N===tr)throw N;var O=ae(29,N,null,g.mode);return O.lanes=y,O.return=g,O}}}var Ha=rh(!0),oh=rh(!1),Xn=!1;function Ws(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yo(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ea(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function na(t,e,n){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Z&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=xc(t),th(t,null,n),e}return Pc(t,a,e,n),xc(t)}function ki(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,z0(t,n)}}function no(t,e){var n=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?l=i=e:i=i.next=e}else l=i=e;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Go=!1;function Hi(){if(Go){var t=Al;if(t!==null)throw t}}function qi(t,e,n,a){Go=!1;var l=t.updateQueue;Xn=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var r=c,o=r.next;r.next=null,u===null?i=o:u.next=o,u=r;var s=t.alternate;s!==null&&(s=s.updateQueue,c=s.lastBaseUpdate,c!==u&&(c===null?s.firstBaseUpdate=o:c.next=o,s.lastBaseUpdate=r))}if(i!==null){var p=l.baseState;u=0,s=o=r=null,c=i;do{var f=c.lane&-536870913,v=f!==c.lane;if(v?(V&f)===f:(a&f)===f){f!==0&&f===ka&&(Go=!0),s!==null&&(s=s.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var b=t,T=c;f=e;var w=n;switch(T.tag){case 1:if(b=T.payload,typeof b=="function"){p=b.call(w,p,f);break t}p=b;break t;case 3:b.flags=b.flags&-65537|128;case 0:if(b=T.payload,f=typeof b=="function"?b.call(w,p,f):b,f==null)break t;p=lt({},p,f);break t;case 2:Xn=!0}}f=c.callback,f!==null&&(t.flags|=64,v&&(t.flags|=8192),v=l.callbacks,v===null?l.callbacks=[f]:v.push(f))}else v={lane:f,tag:c.tag,payload:c.payload,callback:c.callback,next:null},s===null?(o=s=v,r=p):s=s.next=v,u|=f;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;v=c,c=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);s===null&&(r=p),l.baseState=r,l.firstBaseUpdate=o,l.lastBaseUpdate=s,i===null&&(l.shared.lanes=0),ma|=u,t.lanes=u,t.memoizedState=p}}function sh(t,e){if(typeof t!="function")throw Error(S(191,t));t.call(e)}function fh(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)sh(n[t],e)}var fa=sn(null),Ec=sn(0);function rm(t,e){t=On,st(Ec,t),st(fa,e),On=t|e.baseLanes}function Vo(){st(Ec,On),st(fa,fa.current)}function Ks(){On=Ec.current,kt(fa),kt(Ec)}var jt=sn(null),Qt=null;function aa(t){var e=t.alternate;st(Ht,Ht.current&1),st(jt,t),Qt===null&&(e===null||fa.current!==null||e.memoizedState!==null)&&(Qt=t)}function Xo(t){st(Ht,Ht.current),st(jt,t),Qt===null&&(Qt=t)}function dh(t){t.tag===22?(st(Ht,Ht.current),st(jt,t),Qt===null&&(Qt=t)):la()}function la(){st(Ht,Ht.current),st(jt,jt.current)}function fe(t){kt(jt),Qt===t&&(Qt=null),kt(Ht)}var Ht=sn(0);function $i(t,e){st(jt,jt.current),st(Ht,e)}function Js(t){kt(Ht),kt(jt),Qt===t&&(Qt=null)}function Oc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Ns(n)||Af(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var zn=0,j=null,nt=null,xt=null,Cc=!1,zl=!1,qa=!1,Dc=0,tu=0,wl=null,J1=0;function yt(){throw Error(S(321))}function Fs(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ye(t[n],e[n]))return!1;return!0}function Ps(t,e,n,a,l,i){return zn=i,j=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,I.H=t===null||t.memoizedState===null?Gh:Vh,qa=!1,i=n(a,l),qa=!1,zl&&(i=hh(e,n,a,l)),mh(t),i}function mh(t){I.H=_c;var e=nt!==null&&nt.next!==null;if(zn=0,xt=nt=j=null,Cc=!1,tu=0,wl=null,e)throw Error(S(300));t===null||Nt||(t=t.dependencies,t!==null&&zc(t)&&(Nt=!0))}function hh(t,e,n,a){j=t;var l=0;do{if(zl&&(wl=null),tu=0,zl=!1,25<=l)throw Error(S(301));if(l+=1,xt=nt=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}I.H=ly,i=e(n,a)}while(zl);return i}function F1(){var t=I.H,e=t.useState()[0];return e=typeof e.then=="function"?pu(e):e,t=t.useState()[0],(nt!==null?nt.memoizedState:null)!==t&&(j.flags|=1024),e}function $s(){var t=Dc!==0;return Dc=0,t}function tf(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function ef(t){if(Cc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Cc=!1}zn=0,xt=nt=j=null,zl=!1,tu=Dc=0,wl=null}function Ft(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xt===null?j.memoizedState=xt=t:xt=xt.next=t,xt}function St(){if(nt===null){var t=j.alternate;t=t!==null?t.memoizedState:null}else t=nt.next;var e=xt===null?j.memoizedState:xt.next;if(e!==null)xt=e,nt=t;else{if(t===null)throw j.alternate===null?Error(S(467)):Error(S(310));nt=t,t={memoizedState:nt.memoizedState,baseState:nt.baseState,baseQueue:nt.baseQueue,queue:nt.queue,next:null},xt===null?j.memoizedState=xt=t:xt=xt.next=t}return xt}function er(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pu(t){var e=tu;return tu+=1,wl===null&&(wl=[]),t=ch(wl,t,e),e=j,(xt===null?e.memoizedState:xt.next)===null&&(e=e.alternate,I.H=e===null||e.memoizedState===null?Gh:Vh),t}function nr(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return pu(t);if(t.$$typeof===_g)return;if(t.$$typeof===nn)return Bt(t)}throw Error(S(438,String(t)))}function nf(t){var e=null,n=j.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var a=j.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=er(),j.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),a=0;a<t;a++)n[a]=Dg;return e.index++,n}function wn(t,e){return typeof e=="function"?e(t):e}function ic(t){var e=St();return af(e,nt,t)}function af(t,e,n){var a=t.queue;if(a===null)throw Error(S(311));a.lastRenderedReducer=n;var l=t.baseQueue,i=a.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}e.baseQueue=l=i,a.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{e=l.next;var c=u=null,r=null,o=e,s=!1;do{var p=o.lane&-536870913;if(p!==o.lane?(V&p)===p:(zn&p)===p){var f=o.revertLane;if(f===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),p===ka&&(s=!0);else if((zn&f)===f){o=o.next,f===ka&&(s=!0);continue}else p={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},r===null?(c=r=p,u=i):r=r.next=p,j.lanes|=f,ma|=f;p=o.action,qa&&n(i,p),i=o.hasEagerState?o.eagerState:n(i,p)}else f={lane:p,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},r===null?(c=r=f,u=i):r=r.next=f,j.lanes|=p,ma|=p;o=o.next}while(o!==null&&o!==e);if(r===null?u=i:r.next=c,!ye(i,t.memoizedState)&&(Nt=!0,s&&(n=Al,n!==null)))throw n;t.memoizedState=i,t.baseState=u,t.baseQueue=r,a.lastRenderedState=i}return l===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function ao(t){var e=St(),n=e.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=t;var a=n.dispatch,l=n.pending,i=e.memoizedState;if(l!==null){n.pending=null;var u=l=l.next;do i=t(i,u.action),u=u.next;while(u!==l);ye(i,e.memoizedState)||(Nt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,a]}function ph(t,e,n){var a=j,l=St(),i=L;if(i){if(n===void 0)throw Error(S(407));n=n()}else n=e();var u=!ye((nt||l).memoizedState,n);if(u&&(l.memoizedState=n,Nt=!0),l=l.queue,lf(yh.bind(null,a,l,t),[t]),t=l.getSnapshot!==e||u||xt!==null&&(xt.memoizedState.tag&1)!==0,Il(t?9:8,{destroy:void 0},gh.bind(null,a,l,n,e),null),t){if(a.flags|=2048,at===null)throw Error(S(349));i||(zn&127)!==0||vh(a,e,n)}return n}function vh(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=j.updateQueue,e===null?(e=er(),j.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function gh(t,e,n,a){e.value=n,e.getSnapshot=a,bh(e)&&Sh(t)}function yh(t,e,n){return n(function(){bh(e)&&Sh(t)})}function bh(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ye(t,n)}catch{return!0}}function Sh(t){var e=Xa(t,2);e!==null&&le(e,t,2)}function Qo(t){var e=Ft();if(typeof t=="function"){var n=t;if(t=n(),qa){Zn(!0);try{n()}finally{Zn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wn,lastRenderedState:t},e}function Uh(t,e,n,a){return t.baseState=n,af(t,nt,typeof a=="function"?a:wn)}function P1(t,e,n,a,l){if(lr(t))throw Error(S(485));if(t=e.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};I.T!==null?n(!0):i.isTransition=!1,a(i),n=e.pending,n===null?(i.next=e.pending=i,Th(e,i)):(i.next=n.next,e.pending=n.next=i)}}function Th(t,e){var n=e.action,a=e.payload,l=t.state;if(e.isTransition){var i=I.T,u={};u.types=i!==null?i.types:null,I.T=u;try{var c=n(l,a),r=I.S;r!==null&&r(u,c),om(t,e,c)}catch(o){Zo(t,e,o)}finally{i!==null&&u.types!==null&&(i.types=u.types),I.T=i}}else try{i=n(l,a),om(t,e,i)}catch(o){Zo(t,e,o)}}function om(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){sm(t,e,a)},function(a){return Zo(t,e,a)}):sm(t,e,n)}function sm(t,e,n){e.status="fulfilled",e.value=n,xh(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Th(t,n)))}function Zo(t,e,n){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=n,xh(e),e=e.next;while(e!==a)}t.action=null}function xh(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Ah(t,e){return e}function fm(t,e){if(L){var n=at.formState;if(n!==null){t:{var a=j;if(L){if(ot){e:{for(var l=ot,i=De;l.nodeType!==8;){if(!i){l=null;break e}if(l=_e(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){ot=_e(l.nextSibling),a=l.data==="F!";break t}}sa(a)}a=!1}a&&(e=n[0])}}return n=Ft(),n.memoizedState=n.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ah,lastRenderedState:e},n.queue=a,n=jh.bind(null,j,a),a.dispatch=n,a=Qo(!1),i=of.bind(null,j,!1,a.queue),a=Ft(),l={state:e,dispatch:null,action:t,pending:null},a.queue=l,n=P1.bind(null,j,l,i,n),l.dispatch=n,a.memoizedState=t,[e,n,!1]}function dm(t){var e=St();return Nh(e,nt,t)}function Nh(t,e,n){if(e=af(t,e,Ah)[0],t=ic(wn)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=pu(e)}catch(u){throw u===Ql?tr:u}else a=e;e=St();var l=e.queue,i=l.dispatch;return n!==e.memoizedState&&(j.flags|=2048,Il(9,{destroy:void 0},$1.bind(null,l,n),null)),[a,i,t]}function $1(t,e){t.action=e}function mm(t){var e=St(),n=nt;if(n!==null)return Nh(e,n,t);St(),e=e.memoizedState,n=St();var a=n.queue.dispatch;return n.memoizedState=t,[e,a,!1]}function Il(t,e,n,a){return t={tag:t,create:n,deps:a,inst:e,next:null},e=j.updateQueue,e===null&&(e=er(),j.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(a=n.next,n.next=t,t.next=a,e.lastEffect=t),t}function zh(){return St().memoizedState}function uc(t,e,n,a){var l=Ft();j.flags|=t,l.memoizedState=Il(1|e,{destroy:void 0},n,a===void 0?null:a)}function ar(t,e,n,a){var l=St();a=a===void 0?null:a;var i=l.memoizedState.inst;nt!==null&&a!==null&&Fs(a,nt.memoizedState.deps)?l.memoizedState=Il(e,i,n,a):(j.flags|=t,l.memoizedState=Il(1|e,i,n,a))}function hm(t,e){uc(8390656,8,t,e)}function lf(t,e){ar(2048,8,t,e)}function ty(t){j.flags|=4;var e=j.updateQueue;if(e===null)e=er(),j.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function wh(t){var e=St().memoizedState;return ty({ref:e,nextImpl:t}),function(){if((Z&2)!==0)throw Error(S(440));return e.impl.apply(void 0,arguments)}}function Eh(t,e){return ar(4,2,t,e)}function Oh(t,e){return ar(4,4,t,e)}function Ch(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Dh(t,e,n){n=n!=null?n.concat([t]):null,ar(4,4,Ch.bind(null,e,t),n)}function uf(){}function _h(t,e){var n=St();e=e===void 0?null:e;var a=n.memoizedState;return e!==null&&Fs(e,a[1])?a[0]:(n.memoizedState=[t,e],t)}function Mh(t,e){var n=St();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&Fs(e,a[1]))return a[0];if(a=t(),qa){Zn(!0);try{t()}finally{Zn(!1)}}return n.memoizedState=[a,e],a}function cf(t,e,n){return n===void 0||(zn&1073741824)!==0&&(V&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=Np(),j.lanes|=t,ma|=t,n)}function Ih(t,e,n,a){return ye(n,e)?n:fa.current!==null?(t=cf(t,n,a),ye(t,e)||(Nt=!0),t):(zn&106)===0||(zn&1073741824)!==0&&(V&261930)===0?(Nt=!0,t.memoizedState=n):(t=Np(),j.lanes|=t,ma|=t,e)}function Rh(t,e,n,a,l){var i=W.p;W.p=i!==0&&8>i?i:8;var u=I.T,c={};c.types=u!==null?u.types:null,I.T=c,of(t,!1,e,n);try{var r=l(),o=I.S;if(o!==null&&o(c,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var s=K1(r,a);ji(t,e,s,ge(t))}else ji(t,e,a,ge(t))}catch(p){ji(t,e,{then:function(){},status:"rejected",reason:p},ge())}finally{W.p=i,u!==null&&c.types!==null&&(u.types=c.types),I.T=u}}function ey(){}function Wo(t,e,n,a){if(t.tag!==5)throw Error(S(476));var l=Bh(t).queue;Rh(t,l,e,Oa,n===null?ey:function(){return kh(t),n(a)})}function Bh(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Oa,baseState:Oa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wn,lastRenderedState:Oa},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wn,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function kh(t){var e=Bh(t);e.next===null&&(e=t.alternate.memoizedState),ji(t,e.next.queue,{},ge())}function rf(){return Bt(Ll)}function Hh(){return St().memoizedState}function qh(){return St().memoizedState}function ny(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=ge();t=ea(n);var a=na(e,t,n);a!==null&&(le(a,e,n),ki(a,e,n)),e={cache:Xs()},t.payload=e;return}e=e.return}}function ay(t,e,n){var a=ge();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},lr(t)?Lh(e,n):(n=Ys(t,e,n,a),n!==null&&(le(n,t,a),Yh(n,e,a)))}function jh(t,e,n){var a=ge();ji(t,e,n,a)}function ji(t,e,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(lr(t))Lh(e,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var u=e.lastRenderedState,c=i(u,n);if(l.hasEagerState=!0,l.eagerState=c,ye(c,u))return Pc(t,e,l,0),at===null&&Fc(),!1}catch{}if(n=Ys(t,e,l,a),n!==null)return le(n,t,a),Yh(n,e,a),!0}return!1}function of(t,e,n,a){if(a={lane:2,revertLane:Sf(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lr(t)){if(e)throw Error(S(479))}else e=Ys(t,n,a,2),e!==null&&le(e,t,2)}function lr(t){var e=t.alternate;return t===j||e!==null&&e===j}function Lh(t,e){zl=Cc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Yh(t,e,n){if((n&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,z0(t,n)}}var _c={readContext:Bt,use:nr,useCallback:yt,useContext:yt,useEffect:yt,useImperativeHandle:yt,useLayoutEffect:yt,useInsertionEffect:yt,useMemo:yt,useReducer:yt,useRef:yt,useState:yt,useDebugValue:yt,useDeferredValue:yt,useTransition:yt,useSyncExternalStore:yt,useId:yt,useHostTransitionStatus:yt,useFormState:yt,useActionState:yt,useOptimistic:yt,useMemoCache:yt,useCacheRefresh:yt,useEffectEvent:yt},Gh={readContext:Bt,use:nr,useCallback:function(t,e){return Ft().memoizedState=[t,e===void 0?null:e],t},useContext:Bt,useEffect:hm,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,uc(4194308,4,Ch.bind(null,e,t),n)},useLayoutEffect:function(t,e){return uc(4194308,4,t,e)},useInsertionEffect:function(t,e){uc(4,2,t,e)},useMemo:function(t,e){var n=Ft();e=e===void 0?null:e;var a=t();if(qa){Zn(!0);try{t()}finally{Zn(!1)}}return n.memoizedState=[a,e],a},useReducer:function(t,e,n){var a=Ft();if(n!==void 0){var l=n(e);if(qa){Zn(!0);try{n(e)}finally{Zn(!1)}}}else l=e;return a.memoizedState=a.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},a.queue=t,t=t.dispatch=ay.bind(null,j,t),[a.memoizedState,t]},useRef:function(t){var e=Ft();return t={current:t},e.memoizedState=t},useState:function(t){t=Qo(t);var e=t.queue,n=jh.bind(null,j,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:uf,useDeferredValue:function(t,e){var n=Ft();return cf(n,t,e)},useTransition:function(){var t=Qo(!1);return t=Rh.bind(null,j,t.queue,!0,!1),Ft().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var a=j,l=Ft();if(L){if(n===void 0)throw Error(S(407));n=n()}else{if(n=e(),at===null)throw Error(S(349));(V&127)!==0||vh(a,e,n)}l.memoizedState=n;var i={value:n,getSnapshot:e};return l.queue=i,hm(yh.bind(null,a,i,t),[t]),a.flags|=2048,Il(9,{destroy:void 0},gh.bind(null,a,i,n,e),null),n},useId:function(){var t=Ft(),e=at.identifierPrefix;if(L){var n=un,a=ln;n=(a&~(1<<32-ve(a)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Dc++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=J1++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:rf,useFormState:fm,useActionState:fm,useOptimistic:function(t){var e=Ft();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=of.bind(null,j,!0,n),n.dispatch=e,[t,e]},useMemoCache:nf,useCacheRefresh:function(){return Ft().memoizedState=ny.bind(null,j)},useEffectEvent:function(t){var e=Ft(),n={impl:t};return e.memoizedState=n,function(){if((Z&2)!==0)throw Error(S(440));return n.impl.apply(void 0,arguments)}}},Vh={readContext:Bt,use:nr,useCallback:_h,useContext:Bt,useEffect:lf,useImperativeHandle:Dh,useInsertionEffect:Eh,useLayoutEffect:Oh,useMemo:Mh,useReducer:ic,useRef:zh,useState:function(){return ic(wn)},useDebugValue:uf,useDeferredValue:function(t,e){var n=St();return Ih(n,nt.memoizedState,t,e)},useTransition:function(){var t=ic(wn)[0],e=St().memoizedState;return[typeof t=="boolean"?t:pu(t),e]},useSyncExternalStore:ph,useId:Hh,useHostTransitionStatus:rf,useFormState:dm,useActionState:dm,useOptimistic:function(t,e){var n=St();return Uh(n,nt,t,e)},useMemoCache:nf,useCacheRefresh:qh,useEffectEvent:wh},ly={readContext:Bt,use:nr,useCallback:_h,useContext:Bt,useEffect:lf,useImperativeHandle:Dh,useInsertionEffect:Eh,useLayoutEffect:Oh,useMemo:Mh,useReducer:ao,useRef:zh,useState:function(){return ao(wn)},useDebugValue:uf,useDeferredValue:function(t,e){var n=St();return nt===null?cf(n,t,e):Ih(n,nt.memoizedState,t,e)},useTransition:function(){var t=ao(wn)[0],e=St().memoizedState;return[typeof t=="boolean"?t:pu(t),e]},useSyncExternalStore:ph,useId:Hh,useHostTransitionStatus:rf,useFormState:mm,useActionState:mm,useOptimistic:function(t,e){var n=St();return nt!==null?Uh(n,nt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:nf,useCacheRefresh:qh,useEffectEvent:wh};function lo(t,e,n,a){e=t.memoizedState,n=n(a,e),n=n==null?e:lt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ko={enqueueSetState:function(t,e,n){t=t._reactInternals;var a=ge(),l=ea(a);l.payload=e,n!=null&&(l.callback=n),e=na(t,l,a),e!==null&&(le(e,t,a),ki(e,t,a))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var a=ge(),l=ea(a);l.tag=1,l.payload=e,n!=null&&(l.callback=n),e=na(t,l,a),e!==null&&(le(e,t,a),ki(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=ge(),a=ea(n);a.tag=2,e!=null&&(a.callback=e),e=na(t,a,n),e!==null&&(le(e,t,n),ki(e,t,n))}};function pm(t,e,n,a,l,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,i,u):e.prototype&&e.prototype.isPureReactComponent?!Ki(n,a)||!Ki(l,i):!0}function vm(t,e,n,a){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,a),e.state!==t&&Ko.enqueueReplaceState(e,e.state,null)}function ja(t,e){var n=e;if("ref"in e){n={};for(var a in e)a!=="ref"&&(n[a]=e[a])}if(t=t.defaultProps){n===e&&(n=lt({},n));for(var l in t)n[l]===void 0&&(n[l]=t[l])}return n}function Xh(t){Tc(t)}function Qh(t){console.error(t)}function Zh(t){Tc(t)}function Mc(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function gm(t,e,n){try{var a=t.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Jo(t,e,n){return n=ea(n),n.tag=3,n.payload={element:null},n.callback=function(){Mc(t,e)},n}function Wh(t){return t=ea(t),t.tag=3,t}function Kh(t,e,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;t.payload=function(){return l(i)},t.callback=function(){gm(e,n,a)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){gm(e,n,a),typeof l!="function"&&(ia===null?ia=new Set([this]):ia.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function iy(t,e,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=n.alternate,e!==null&&Ra(e,n,l,!0),n=jt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Qt===null?Lc():n.alternate===null&&bt===0&&(bt=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===wc?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([a]):e.add(a),fo(t,a,l)),!1;case 22:return n.flags|=65536,a===wc?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([a]):n.add(a)),fo(t,a,l)),!1}throw Error(S(435,n.tag))}return fo(t,a,l),Lc(),!1}if(L)return e=jt.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==Ho&&(t=Error(S(422),{cause:a}),Fi(Ce(t,n)))):(a!==Ho&&(e=Error(S(423),{cause:a}),Fi(Ce(e,n))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,a=Ce(a,n),l=Jo(t.stateNode,a,l),no(t,l),bt!==4&&(bt=2)),!1;var i=Error(S(520),{cause:a});if(i=Ce(i,n),Vi===null?Vi=[i]:Vi.push(i),bt!==4&&(bt=2),e===null)return!0;a=Ce(a,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=l&-l,n.lanes|=t,t=Jo(n.stateNode,a,t),no(n,t),!1;case 1:if(e=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ia===null||!ia.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=Wh(l),Kh(l,t,n,a),no(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var sf=Error(S(461)),Nt=!1;function zt(t,e,n,a){e.child=t===null?oh(e,null,n,a):Ha(e,t.child,n,a)}function ym(t,e,n,a,l){n=n.render;var i=e.ref;if("ref"in a){var u={};for(var c in a)c!=="ref"&&(u[c]=a[c])}else u=a;return Ba(e),a=Ps(t,e,n,u,i,l),c=$s(),t!==null&&!Nt?(tf(t,e,l),En(t,e,l)):(L&&c&&$c(e),e.flags|=1,zt(t,e,a,l),e.child)}function bm(t,e,n,a,l){if(t===null){var i=n.type;return typeof i=="function"&&!Gs(i)&&i.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=i,Jh(t,e,i,a,l)):(t=nc(n.type,null,a,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!df(t,l)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:Ki,n(u,a)&&t.ref===e.ref)return En(t,e,l)}return e.flags|=1,t=Tn(i,a),t.ref=e.ref,t.return=e,e.child=t}function Jh(t,e,n,a,l){if(t!==null){var i=t.memoizedProps;if(Ki(i,a)&&t.ref===e.ref)if(Nt=!1,e.pendingProps=a=i,df(t,l))(t.flags&131072)!==0&&(Nt=!0);else return e.lanes=t.lanes,En(t,e,l)}return Fo(t,e,n,a,l)}function Fh(t,e,n,a){var l=a.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,t!==null){for(a=e.child=t.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,e.child=null;return Sm(t,e,i,n,a)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&lc(e,i!==null?i.cachePool:null),i!==null?rm(e,i):Vo(),dh(e);else return a=e.lanes=536870912,Sm(t,e,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(lc(e,i.cachePool),rm(e,i),la(),e.memoizedState=null):(t!==null&&lc(e,null),Vo(),la());return zt(t,e,l,n),e.child}function Li(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Sm(t,e,n,a,l){var i=Qs();return i=i===null?null:{parent:At._currentValue,pool:i},e.memoizedState={baseLanes:n,cachePool:i},t!==null&&lc(e,null),Vo(),dh(e),t!==null&&Ra(t,e,a,!0),e.childLanes=l,null}function cc(t,e){return e=ir({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Um(t,e,n){return Ha(e,t.child,null,n),t=cc(e,e.pendingProps),t.flags|=2,fe(e),e.memoizedState=null,t}function uy(t,e,n){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(L){if(a.mode==="hidden")return t=cc(e,a),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Li(null,t);if(Xo(e),(t=ot)?(t=Fp(t,De),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:oa!==null?{id:ln,overflow:un}:null,retryLane:536870912,hydrationErrors:null},n=nh(t),n.return=e,e.child=n,Mt=e,ot=null)):t=null,t===null)throw sa(e);return e.lanes=536870912,null}return cc(e,a)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(Xo(e),l)if(e.flags&256)e.flags&=-257,e=Um(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(S(558));else if(Nt||Ra(t,e,n,!1),l=(n&t.childLanes)!==0,Nt||l){if(fa.current===null){if(a=at,a!==null&&(u=w0(a,n),u!==0&&u!==i.retryLane))throw i.retryLane=u,Xa(t,u),le(a,t,u),sf;Lc()}e=Um(t,e,n)}else t=i.treeContext,ot=_e(u.nextSibling),Mt=e,L=!0,ta=null,De=!1,t!==null&&lh(e,t),e=cc(e,a),e.flags|=134221824;return e}return t=Tn(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ul(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(S(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Fo(t,e,n,a,l){return Ba(e),n=Ps(t,e,n,a,void 0,l),a=$s(),t!==null&&!Nt?(tf(t,e,l),En(t,e,l)):(L&&a&&$c(e),e.flags|=1,zt(t,e,n,l),e.child)}function Tm(t,e,n,a,l,i){return Ba(e),e.updateQueue=null,n=hh(e,a,n,l),mh(t),a=$s(),t!==null&&!Nt?(tf(t,e,i),En(t,e,i)):(L&&a&&$c(e),e.flags|=1,zt(t,e,n,i),e.child)}function xm(t,e,n,a,l){if(Ba(e),e.stateNode===null){var i=gl,u=n.contextType;typeof u=="object"&&u!==null&&(i=Bt(u)),i=new n(a,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ko,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=a,i.state=e.memoizedState,i.refs={},Ws(e),u=n.contextType,i.context=typeof u=="object"&&u!==null?Bt(u):gl,i.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(lo(e,n,u,a),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Ko.enqueueReplaceState(i,i.state,null),qi(e,a,i,l),Hi(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(t===null){i=e.stateNode;var c=e.memoizedProps,r=ja(n,c);i.props=r;var o=i.context,s=n.contextType;u=gl,typeof s=="object"&&s!==null&&(u=Bt(s));var p=n.getDerivedStateFromProps;s=typeof p=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,s||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||o!==u)&&vm(e,i,a,u),Xn=!1;var f=e.memoizedState;i.state=f,qi(e,a,i,l),Hi(),o=e.memoizedState,c||f!==o||Xn?(typeof p=="function"&&(lo(e,n,p,a),o=e.memoizedState),(r=Xn||pm(e,n,r,a,f,o,u))?(s||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=o),i.props=a,i.state=o,i.context=u,a=r):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{i=e.stateNode,Yo(t,e),u=e.memoizedProps,s=ja(n,u),i.props=s,p=e.pendingProps,f=i.context,o=n.contextType,r=gl,typeof o=="object"&&o!==null&&(r=Bt(o)),c=n.getDerivedStateFromProps,(o=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==p||f!==r)&&vm(e,i,a,r),Xn=!1,f=e.memoizedState,i.state=f,qi(e,a,i,l),Hi();var v=e.memoizedState;u!==p||f!==v||Xn||t!==null&&t.dependencies!==null&&zc(t.dependencies)?(typeof c=="function"&&(lo(e,n,c,a),v=e.memoizedState),(s=Xn||pm(e,n,s,a,f,v,r)||t!==null&&t.dependencies!==null&&zc(t.dependencies))?(o||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,v,r),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,v,r)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=v),i.props=a,i.state=v,i.context=r,a=s):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),a=!1)}return i=a,ul(t,e),a=(e.flags&128)!==0,i||a?(i=e.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&a?(e.child=Ha(e,t.child,null,l),e.child=Ha(e,null,n,l)):zt(t,e,n,l),e.memoizedState=i.state,t=e.child):t=En(t,e,l),t}function Am(t,e,n,a){return Ia(),e.flags|=256,zt(t,e,n,a),e.child}var Po={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $o(t){return{baseLanes:t,cachePool:uh()}}function ts(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=me),t}function Ph(t,e,n){var a=e.pendingProps,l=!1,i=(e.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(Ht.current&2)!==0),u&&(l=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,t===null){if(L){if(l?aa(e):la(),(t=ot)?(t=Fp(t,De),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:oa!==null?{id:ln,overflow:un}:null,retryLane:536870912,hydrationErrors:null},n=nh(t),n.return=e,e.child=n,Mt=e,ot=null)):t=null,t===null)throw sa(e);return Af(t)?e.lanes=32:e.lanes=536870912,null}return i=a.children,a=a.fallback,l?(la(),l=e.mode,i=ir({mode:"hidden",children:i},l),a=Ca(a,l,n,null),i.return=e,a.return=e,i.sibling=a,e.child=i,a=e.child,a.memoizedState=$o(n),a.childLanes=ts(t,u,n),e.memoizedState=Po,Li(null,a)):(aa(e),ff(e,i))}var c=t.memoizedState;if(c!==null){var r=c.dehydrated;if(r!==null)return cy(t,e,i,u,a,r,c,n)}return l?(la(),l=a.fallback,i=e.mode,c=t.child,r=c.sibling,a=Tn(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,r!==null?l=Tn(r,l):(l=Ca(l,i,n,null),l.flags|=2),l.return=e,a.return=e,a.sibling=l,e.child=a,Li(null,a),a=e.child,l=t.child.memoizedState,l===null?l=$o(n):(i=l.cachePool,i!==null?(c=At._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=uh(),l={baseLanes:l.baseLanes|n,cachePool:i}),a.memoizedState=l,a.childLanes=ts(t,u,n),e.memoizedState=Po,Li(t.child,a)):(aa(e),n=t.child,t=n.sibling,n=Tn(n,{mode:"visible",children:a.children}),n.return=e,n.sibling=null,t!==null&&(u=e.deletions,u===null?(e.deletions=[t],e.flags|=16):u.push(t)),e.child=n,e.memoizedState=null,n)}function ff(t,e){return e=ir({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function ir(t,e){return t=ae(22,t,null,e),t.lanes=0,t}function Yu(t,e,n){return Ha(e,t.child,null,n),t=ff(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function cy(t,e,n,a,l,i,u,c){if(n)return e.flags&256?(aa(e),e.flags&=-257,Yu(t,e,c)):e.memoizedState!==null?(la(),e.child=t.child,e.flags|=128,null):(la(),i=l.fallback,u=e.mode,l=ir({mode:"visible",children:l.children},u),i=Ca(i,u,c,null),i.flags|=2,l.return=e,i.return=e,l.sibling=i,e.child=l,Ha(e,t.child,null,c),l=e.child,l.memoizedState=$o(c),l.childLanes=ts(t,a,c),e.memoizedState=Po,Li(null,l));if(aa(e),Af(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var r=a.dgst;return a=r,a!==""&&(l=Error(S(419)),l.stack="",l.digest=a,Fi({value:l,source:null,stack:null})),Yu(t,e,c)}if(Nt||Ra(t,e,c,!1),a=(c&t.childLanes)!==0,Nt||a){if(fa.current!==null)return Yu(t,e,c);if(a=at,a!==null&&(l=w0(a,c),l!==0&&l!==u.retryLane))throw u.retryLane=l,Xa(t,l),le(a,t,l),sf;return Ns(i)||Lc(),Yu(t,e,c)}return Ns(i)?(e.flags|=192,e.child=t.child,null):(t=u.treeContext,ot=_e(i.nextSibling),Mt=e,L=!0,ta=null,De=!1,t!==null&&lh(e,t),e=ff(e,l.children),e.flags|=134221824,e)}function Nm(t,e,n){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),ac(t.return,e,n)}function zm(t){for(var e=null;t!==null;){var n=t.alternate;n!==null&&Oc(n)===null&&(e=t),t=t.sibling}return e}function Gu(t,e,n,a,l,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=n,u.tailMode=l,u.treeForkCount=i)}function io(t){var e=t.child;for(t.child=null;e!==null;){var n=e.sibling;e.sibling=t.child,t.child=e,e=n}}function es(t,e,n){var a=e.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var u=Ht.current;if(e.flags&128)return $i(e,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,e.flags|=128):u&=1,$i(e,u),l==="backwards"&&t!==null?(io(t),zt(t,e,a,n),io(t)):zt(t,e,a,n),a=L?Ji:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Nm(t,n,e);else if(t.tag===19)Nm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":n=zm(e.child),n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null,io(e)),Gu(e,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(n=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Oc(t)===null){e.child=l;break}t=l.sibling,l.sibling=n,n=l,l=t}Gu(e,!0,n,null,i,a);break;case"together":Gu(e,!1,null,null,void 0,a);break;case"independent":e.memoizedState=null;break;default:n=zm(e.child),n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null),Gu(e,!1,l,n,i,a)}return e.child}function wm(t,e,n){var a=e.pendingProps;return Kn(e,e.type,a.value),zt(t,e,a.children,n),e.child}function En(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ma|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Ra(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(S(153));if(e.child!==null){for(t=e.child,n=Tn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Tn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function df(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&zc(t)))}function ry(t,e,n){switch(e.tag){case 3:yc(e,e.stateNode.containerInfo),Kn(e,At,t.memoizedState.cache),Ia();break;case 27:case 5:Eo(e);break;case 4:yc(e,e.stateNode.containerInfo);break;case 10:Kn(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Xo(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return aa(e),e.flags|=128,null;a=Ra(t,e,n,!1);var l=e.child.childLanes;return a||(n&l)!==0?Ph(t,e,n):(aa(e),t=En(t,e,n),t!==null?t.sibling:null)}aa(e);break;case 19:if(e.flags&128)return es(t,e,n);if(l=(t.flags&128)!==0,a=(n&e.childLanes)!==0,a||(Ra(t,e,n,!1),a=(n&e.childLanes)!==0),l){if(a)return es(t,e,n);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),$i(e,Ht.current),a)break;return null;case 22:return e.lanes=0,Fh(t,e,n,e.pendingProps);case 24:Kn(e,At,t.memoizedState.cache)}return En(t,e,n)}function $h(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Nt=!0;else{if(!df(t,n)&&(e.flags&128)===0)return Nt=!1,ry(t,e,n);Nt=(t.flags&131072)!==0}else Nt=!1,L&&(e.flags&1048576)!==0&&ah(e,Ji,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=Na(e.elementType),e.type=t,typeof t=="function")Gs(t)?(a=ja(t,a),e.tag=1,e=xm(null,e,t,a,n)):(e.tag=0,e=Fo(null,e,t,a,n));else{if(t!=null){var l=t.$$typeof;if(l===Cs){e.tag=11,e=ym(null,e,t,a,n);break t}else if(l===Ds){e.tag=14,e=bm(null,e,t,a,n);break t}else if(l===nn){e.tag=10,e.type=t,e=wm(null,e,n);break t}}throw e=zo(t)||t,Error(S(306,e,""))}}return e;case 0:return Fo(t,e,e.type,e.pendingProps,n);case 1:return a=e.type,l=ja(a,e.pendingProps),xm(t,e,a,l,n);case 3:t:{if(yc(e,e.stateNode.containerInfo),t===null)throw Error(S(387));a=e.pendingProps;var i=e.memoizedState;l=i.element,Yo(t,e),qi(e,a,null,n);var u=e.memoizedState;if(a=u.cache,Kn(e,At,a),a!==i.cache&&jo(e,[At],n,!0),Hi(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Am(t,e,a,n);break t}else if(a!==l){l=Ce(Error(S(424)),e),Fi(l),e=Am(t,e,a,n);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,ot=_e(t.firstChild),Mt=e,L=!0,ta=null,De=!0,n=oh(e,null,a,n),e.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Ia(),a===l){e=En(t,e,n);break t}zt(t,e,a,n)}e=e.child}return e;case 26:return ul(t,e),t===null?(n=t0(e.type,null,e.pendingProps,null))?e.memoizedState=n:L||(e.stateNode=Yp(e.type,e.pendingProps,$n.current,e)):e.memoizedState=t0(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Eo(e),t===null&&L&&(a=e.stateNode=Pp(e.type,e.pendingProps,$n.current),Mt=e,De=!0,l=ot,pa(e.type)?(zs=l,ot=_e(a.firstChild)):ot=l),zt(t,e,e.pendingProps.children,n),ul(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&L&&((l=a=ot)&&(a=t2(a,e.type,e.pendingProps,De),a!==null?(e.stateNode=a,Mt=e,ot=_e(a.firstChild),De=!1,l=!0):l=!1),l||sa(e)),Eo(e),l=e.type,i=e.pendingProps,u=t!==null?t.memoizedProps:null,a=i.children,Ts(l,i)?a=null:u!==null&&Ts(l,u)&&(e.flags|=32),e.memoizedState!==null&&(l=Ps(t,e,F1,null,null,n),Ll._currentValue=l),ul(t,e),zt(t,e,a,n),e.child;case 6:return t===null&&L&&((t=n=ot)&&(n=e2(n,e.pendingProps,De),n!==null?(e.stateNode=n,Mt=e,ot=null,t=!0):t=!1),t||sa(e)),null;case 13:return Ph(t,e,n);case 4:return yc(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=Ha(e,null,a,n):zt(t,e,a,n),e.child;case 11:return ym(t,e,e.type,e.pendingProps,n);case 7:return a=e.pendingProps,ul(t,e),zt(t,e,a,n),e.child;case 8:return zt(t,e,e.pendingProps.children,n),e.child;case 12:return zt(t,e,e.pendingProps.children,n),e.child;case 10:return wm(t,e,n);case 9:return l=e.type._context,a=e.pendingProps.children,Ba(e),l=Bt(l),a=a(l),e.flags|=1,zt(t,e,a,n),e.child;case 14:return bm(t,e,e.type,e.pendingProps,n);case 15:return Jh(t,e,e.type,e.pendingProps,n);case 19:return es(t,e,n);case 31:return uy(t,e,n);case 22:return Fh(t,e,n,e.pendingProps);case 24:return Ba(e),a=Bt(At),t===null?(l=Qs(),l===null&&(l=at,i=Xs(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),e.memoizedState={parent:a,cache:l},Ws(e),Kn(e,At,l)):((t.lanes&n)!==0&&(Yo(t,e),qi(e,null,null,n),Hi()),l=t.memoizedState,i=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Kn(e,At,a)):(a=i.cache,Kn(e,At,a),a!==l.cache&&jo(e,[At],n,!0))),zt(t,e,e.pendingProps.children,n),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=e.pendingProps,a.name!=null&&a.name!=="auto"?e.flags|=t===null?18882560:18874368:L&&$c(e),t!==null&&t.memoizedProps.name!==a.name?e.flags|=4194816:ul(t,e),zt(t,e,a.children,n),e.child;case 29:throw e.pendingProps}throw Error(S(156,e.tag))}function bn(t){t.flags|=4}function uo(t,e,n,a,l){var i;if((i=(t.mode&32)!==0)&&(i=n===null?a0(e,a):a0(e,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),i){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Ep())t.flags|=8192;else throw _a=wc,Zs}else t.flags&=-16777217}function Em(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!nv(e))if(Ep())t.flags|=8192;else throw _a=wc,Zs}function Vu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?A0():536870912,t.lanes|=e,Rl|=e)}function Ai(t,e){if(!L)switch(t.tailMode){case"visible":break;case"collapsed":for(var n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null;break;default:for(e=t.tail,n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null}}function rt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,a=0;if(e)for(var l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=a,t.childLanes=n,e}function oy(t,e,n){var a=e.pendingProps;switch(Vs(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rt(e),null;case 1:return rt(e),null;case 3:return n=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),xn(At),Dl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(ll(e)?bn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,eo())),rt(e),null;case 26:var l=e.type,i=e.memoizedState;return t===null?(bn(e),i!==null?(rt(e),Em(e,i)):(rt(e),uo(e,l,null,a,n))):i?i!==t.memoizedState?(bn(e),rt(e),Em(e,i)):(rt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&bn(e),rt(e),uo(e,l,t,a,n)),null;case 27:if(bc(e),n=$n.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&bn(e);else{if(!a){if(e.stateNode===null)throw Error(S(166));return rt(e),e.subtreeFlags&=-33554433,null}t=cn.current,ll(e)?em(e,t):(t=Pp(l,a,n),e.stateNode=t,bn(e))}return rt(e),e.subtreeFlags&=-33554433,null;case 5:if(bc(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&bn(e);else{if(!a){if(e.stateNode===null)throw Error(S(166));return rt(e),e.subtreeFlags&=-33554433,null}if(i=cn.current,ll(e))em(e,i);else{var u=au($n.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(l,{is:a.is}):u.createElement(l)}}i[Rt]=e,i[ue]=a;t:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break t;for(;u.sibling===null;){if(u.return===null||u.return===e)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=i;t:switch(qt(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&bn(e)}}return rt(e),e.subtreeFlags&=-33554433,uo(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&bn(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(S(166));if(t=$n.current,ll(e)){if(t=e.stateNode,n=e.memoizedProps,a=null,l=Mt,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}t[Rt]=e,t=!!(t.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||jp(t.nodeValue,n)),t||sa(e,!0)}else t=au(t).createTextNode(a),t[Rt]=e,e.stateNode=t}return rt(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(a=ll(e),n!==null){if(t===null){if(!a)throw Error(S(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(557));t[Rt]=e}else Ia(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;rt(e),t=!1}else n=eo(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(fe(e),e):(fe(e),null);if((e.flags&128)!==0)throw Error(S(558))}return rt(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=ll(e),a!==null&&a.dehydrated!==null){if(t===null){if(!l)throw Error(S(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(S(317));l[Rt]=e}else Ia(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;rt(e),l=!1}else l=eo(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(fe(e),e):(fe(e),null)}return fe(e),(e.flags&128)!==0?(e.lanes=n,e):(n=a!==null,t=t!==null&&t.memoizedState!==null,n&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Vu(e,e.updateQueue),rt(e),null);case 4:return Dl(),t===null&&Uf(e.stateNode.containerInfo),e.flags|=67108864,rt(e),null;case 10:return xn(e.type),rt(e),null;case 19:if(Js(e),a=e.memoizedState,a===null)return rt(e),null;if(l=(e.flags&128)!==0,i=a.rendering,i===null)if(l)Ai(a,!1);else{if(bt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=Oc(t),i!==null){for(e.flags|=128,Ai(a,!1),t=i.updateQueue,e.updateQueue=t,Vu(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)eh(n,t),n=n.sibling;return $i(e,Ht.current&1|2),L&&Sn(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&he()>qc&&(e.flags|=128,l=!0,Ai(a,!1),e.lanes=4194304)}else{if(!l)if(t=Oc(i),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Vu(e,t),Ai(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!L)return rt(e),null}else 2*he()-a.renderingStartTime>qc&&n!==536870912&&(e.flags|=128,l=!0,Ai(a,!1),e.lanes=4194304);a.isBackwards?(i.sibling=e.child,e.child=i):(t=a.last,t!==null?t.sibling=i:e.child=i,a.last=i)}if(a.tail!==null){t=a.tail;t:{for(n=t;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return a.rendering=t,a.tail=t.sibling,a.renderingStartTime=he(),t.sibling=null,i=Ht.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||L?$i(e,i):(n=i,st(jt,e),st(Ht,n),Qt===null&&(Qt=e)),L&&Sn(e,a.treeForkCount),t}return rt(e),null;case 22:case 23:return fe(e),Ks(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(n&536870912)!==0&&(e.flags&128)===0&&(rt(e),e.subtreeFlags&6&&(e.flags|=8192)):rt(e),n=e.updateQueue,n!==null&&Vu(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(e.flags|=2048),t!==null&&kt(Da),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),xn(At),rt(e),null;case 25:return null;case 30:return e.flags|=33554432,rt(e),null}throw Error(S(156,e.tag))}function sy(t,e){switch(Vs(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return xn(At),Dl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return bc(e),null;case 31:if(e.memoizedState!==null){if(fe(e),e.alternate===null)throw Error(S(340));Ia()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(fe(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(S(340));Ia()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Js(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Dl(),null;case 10:return xn(e.type),null;case 22:case 23:return fe(e),Ks(),t!==null&&kt(Da),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return xn(At),null;case 25:return null;default:return null}}function tp(t,e){switch(Vs(e),e.tag){case 3:xn(At),Dl();break;case 26:case 27:case 5:bc(e);break;case 4:Dl();break;case 31:e.memoizedState!==null&&fe(e);break;case 13:fe(e);break;case 19:Js(e);break;case 10:xn(e.type);break;case 22:case 23:fe(e),Ks(),t!==null&&kt(Da);break;case 24:xn(At)}}function vu(t,e){try{var n=e.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&t)===t){a=void 0;var i=n.create,u=n.inst;a=i(),u.destroy=a}n=n.next}while(n!==l)}}catch(c){et(e,e.return,c)}}function da(t,e,n){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&t)===t){var u=a.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,l=e;var r=n,o=c;try{o()}catch(s){et(l,r,s)}}}a=a.next}while(a!==i)}}catch(s){et(e,e.return,s)}}function ep(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{fh(e,n)}catch(a){et(t,t.return,a)}}}function np(t,e,n){n.props=ja(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(a){et(t,e,a)}}function tn(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:var l=t.stateNode,i=Nn(t.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Qp(i)),a=l.ref;break;case 7:if(t.stateNode===null){var u=new be(t);ie(t.child,!1,Py,u,void 0,void 0),t.stateNode=u}a=t.stateNode;break;default:a=t.stateNode}typeof n=="function"?t.refCleanup=n(a):n.current=a}}catch(c){et(t,e,c)}}function It(t,e){var n=t.ref,a=t.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){et(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){et(t,e,l)}else n.current=null}function Ic(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var n=0;n<e.length;n++)Jp(t.stateNode,e[n])}function Om(t){for(var e=t.return;e!==null&&(hf(e)&&Jp(t.stateNode,e.stateNode),!mf(e));)e=e.return}function Yi(t){for(var e=t.return;e!==null&&(hf(e)&&$y(t.stateNode,e.stateNode),!mf(e));)e=e.return}function mf(t){return t.tag===5||t.tag===3||t.tag===27}function hf(t){return t&&t.tag===7&&t.stateNode!==null}function ns(t){var e=t.type,n=t.memoizedProps,a=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break t;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){et(t,t.return,l)}}function co(t,e,n){try{var a=t.stateNode;Iy(a,t.type,n,e),a[ue]=e}catch(l){et(t,t.return,l)}}function ap(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&pa(t.type)||t.tag===4}function ro(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||ap(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&pa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function as(t,e,n,a){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(l),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=an)),Ic(t,a),Q=!0;else if(l!==4&&(l===27&&(Ic(t,a),a=null,pa(t.type)&&(n=t.stateNode,e=null)),t=t.child,t!==null))for(as(t,e,n,a),t=t.sibling;t!==null;)as(t,e,n,a),t=t.sibling}function Rc(t,e,n,a){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?n.insertBefore(l,e):n.appendChild(l),Ic(t,a),Q=!0;else if(l!==4&&(l===27&&(Ic(t,a),a=null,pa(t.type)&&(n=t.stateNode)),t=t.child,t!==null))for(Rc(t,e,n,a),t=t.sibling;t!==null;)Rc(t,e,n,a),t=t.sibling}function lp(t){var e=t.stateNode,n=t.memoizedProps;try{for(var a=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);qt(e,a,n),e[Rt]=t,e[ue]=n}catch(i){et(t,t.return,i)}}var Bc=!1,de=null;function Cm(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Bc=!0)}var en=null;function Dm(){var t=en;return en=null,t}var ne=0;function Zl(t,e,n,a,l){return ne=0,ip(t.child,e,n,a,l)}function ip(t,e,n,a,l){for(var i=!1;t!==null;){if(t.tag===5){var u=t.stateNode;if(a!==null){var c=xs(u);a.push(c),c.view&&(i=!0)}else i||xs(u).view&&(i=!0);Bc=!0,Gp(u,ne===0?e:e+"_"+ne,n),ne++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||ip(t.child,e,n,a,l)&&(i=!0));t=t.sibling}return i}function on(t,e){for(;t!==null;)t.tag===5?Vp(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||on(t.child,e)),t=t.sibling}function rc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(rc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(S(544));var n=e.name;e=Dn(e.default,e.share),e!=="none"&&(Zl(t,n,e,null,!1)||on(t.child,!1))}t=t.sibling}}function ls(t,e){if(t.tag===30){var n=t.stateNode,a=t.memoizedProps,l=Nn(a,n),i=Dn(a.default,n.paired?a.share:a.enter);i!=="none"?Zl(t,l,i,null,!1)?(rc(t),n.paired||e||Bl(t,a.onEnter)):on(t.child,!1):rc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ls(t,e),t=t.sibling;else rc(t)}function is(t){if(de!==null&&de.size!==0){var e=de;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=e.get(a);if(l!==void 0){var i=Dn(n.default,n.share);if(i!=="none"&&(Zl(t,a,i,null,!1)?(i=t.stateNode,l.paired=i,i.paired=l,Bl(t,n.onShare)):on(t.child,!1)),e.delete(a),e.size===0)break}}}is(t)}t=t.sibling}}}function us(t){if(t.tag===30){var e=t.memoizedProps,n=Nn(e,t.stateNode),a=de!==null?de.get(n):void 0,l=Dn(e.default,a!==void 0?e.share:e.exit);l!=="none"&&(Zl(t,n,l,null,!1)?a!==void 0?(l=t.stateNode,a.paired=l,l.paired=a,de.delete(n),Bl(t,e.onShare)):Bl(t,e.onExit):on(t.child,!1)),de!==null&&is(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)us(t),t=t.sibling;else de!==null&&is(t)}function up(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,n=Nn(e,t.stateNode);e=Dn(e.default,e.update),t.flags&=-5,e!=="none"&&Zl(t,n,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&up(t);t=t.sibling}}function cs(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,on(t.child,!1))}cs(t)}t=t.sibling}}function oc(t){if(t.tag===30)t.stateNode.paired=null,on(t.child,!1),cs(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)oc(t),t=t.sibling;else cs(t)}function cp(t){for(t=t.child;t!==null;)t.tag===30?on(t.child,!1):(t.subtreeFlags&33554432)!==0&&cp(t),t=t.sibling}function pf(t,e,n,a,l,i,u){for(var c=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null&&ne<i.length){var o=i[ne],s=xs(r);(o.view||s.view)&&(c=!0);var p;if(p=(t.flags&4)===0)if(s.clip)p=!0;else{p=o.rect;var f=s.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(t.flags|=4),s.abs?s=!o.abs:(o=o.rect,s=s.rect,s=o.height!==s.height||o.width!==s.width),s&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Gp(r,ne===0?n:n+"_"+ne,l),c&&(t.flags&4)!==0||(en===null&&(en=[]),en.push(r,ne===0?a:a+"_"+ne,e.memoizedProps)),ne++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u?t.flags|=e.flags&32:pf(t,e.child,n,a,l,i,u)&&(c=!0));e=e.sibling}return c}function rp(t,e){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=t.stateNode,l=Nn(n,a),i=Dn(n.default,n.update);if(e){a=a.clones;var u=a===null?null:a.map(jy)}else u=t.memoizedState,t.memoizedState=null;a=t;var c=t.child;ne=0,l=pf(a,c,l,l,i,u,!1),(t.flags&4)!==0&&l&&(e||Bl(t,n.onUpdate))}else(t.subtreeFlags&33554432)!==0&&rp(t,e);t=t.sibling}}var Ct=!1,F=!1,Fe=!1,oo=!1,_m=typeof WeakSet=="function"?WeakSet:Set,Dt=null,Pe=!1,_i=!1,kc=!1,rs=!1;function fy(t,e,n){if(t=t.containerInfo,Ss=Yl,t=Z0(t),js(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break t}var c=0,r=-1,o=-1,s=0,p=0,f=t,v=null;e:for(;;){for(var b;f!==a||i!==0&&f.nodeType!==3||(r=c+i),f!==u||l!==0&&f.nodeType!==3||(o=c+l),f.nodeType===3&&(c+=f.nodeValue.length),(b=f.firstChild)!==null;)v=f,f=b;for(;;){if(f===t)break e;if(v===a&&++s===i&&(r=c),v===u&&++p===l&&(o=c),(b=f.nextSibling)!==null)break;f=v,v=f.parentNode}f=b}a=r===-1||o===-1?null:{start:r,end:o}}else a=null}a=a||{start:0,end:0}}else a=null;for(Us={focusedElem:t,selectionRange:a},Yl=!1,n=(n&335544064)===n,Dt=e,e=n?9270:1024;Dt!==null;){if(t=Dt,n&&(a=t.deletions,a!==null))for(i=0;i<a.length;i++)n&&us(a[i]);if(t.alternate===null&&(t.flags&2)!==0)n&&Cm(t),Xu(n);else{if(t.tag===22){if(a=t.alternate,t.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&us(a),Xu(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Cm(t),Xu(n);continue}}a=t.child,(t.subtreeFlags&e)!==0&&a!==null?(a.return=t,Dt=a):(n&&up(t),Xu(n))}}de=null}function Xu(t){for(;Dt!==null;){var e=Dt,n=t,a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var i=e.stateNode;try{var u=ja(e.type,l);n=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){et(e,e.return,c)}}break;case 3:if((l&1024)!==0){if(a=e.stateNode.containerInfo,n=a.nodeType,n===9)As(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":As(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Nn(a.memoizedProps,a.stateNode),l=e.memoizedProps,l=Dn(l.default,l.update),l!=="none"&&Zl(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(S(163))}if(a=e.sibling,a!==null){a.return=e.return,Dt=a;break}Dt=e.return}}function op(t,e,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:$e(t,n),a&4&&vu(5,n);break;case 1:if($e(t,n),a&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(u){et(n,n.return,u)}else{var l=ja(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(u){et(n,n.return,u)}}a&64&&ep(n),a&512&&tn(n,n.return);break;case 3:if($e(t,n),a&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{fh(t,e)}catch(u){et(n,n.return,u)}}break;case 27:e===null&&a&4&&lp(n);case 26:case 5:$e(t,n),e===null&&a&4&&ns(n),a&512&&tn(n,n.return);break;case 12:$e(t,n);break;case 31:$e(t,n),a&4&&mp(t,n);break;case 13:$e(t,n),a&4&&hp(t,n),a&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=xy.bind(null,n),n2(t,n))));break;case 22:if(a=n.memoizedState!==null||Ct,!a){var i=e!==null&&e.memoizedState!==null||F;e=Ct,l=F,Ct=a,(F=i)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),je(t,n,a)):$e(t,n),Ct=e,F=l}break;case 30:$e(t,n),a&512&&tn(n,n.return);break;case 7:a&512&&tn(n,n.return);default:$e(t,n)}}function os(t,e){for(t=t.child;t!==null;)sp(t,e),t=t.sibling}function sp(t,e){switch(t.tag){case 5:case 26:try{var n=t.stateNode;if(e){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=t.stateNode,i=t.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(r){et(t,t.return,r)}ss(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Q=!0}catch(r){et(t,t.return,r)}break;case 18:try{var c=t.stateNode;e?Wm(c,!0):Wm(t.stateNode,!1)}catch(r){et(t,t.return,r)}break;case 22:case 23:t.memoizedState===null&&os(t,e);break;default:os(t,e)}}function ss(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var n=t,a=e;switch(n.tag){case 4:sp(n,a);break t;case 22:n.memoizedState===null&&ss(n,a);break t;default:ss(n,a)}}t=t.sibling}}function fp(t){var e=t.alternate;e!==null&&(t.alternate=null,fp(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Zc(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var ht=null,te=!1;function qe(t,e,n){for(n=n.child;n!==null;)dp(t,e,n),n=n.sibling}function dp(t,e,n){if(pe&&typeof pe.onCommitFiberUnmount=="function")try{pe.onCommitFiberUnmount(ou,n)}catch{}switch(n.tag){case 26:F||It(n,e),qe(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!F&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:F||It(n,e),Yi(n);var a=ht,l=te;pa(n.type)&&(ht=n.stateNode,te=!1),qe(t,e,n),$p(n.stateNode,n.type,n.memoizedProps),ht=a,te=l;break;case 5:F||It(n,e),Yi(n);case 6:if(n.tag===6&&Yi(n),a=ht,l=te,ht=null,qe(t,e,n),ht=a,te=l,ht!==null)if(te)try{(ht.nodeType===9?ht.body:ht.nodeName==="HTML"?ht.ownerDocument.body:ht).removeChild(n.stateNode),Q=!0}catch(i){et(n,e,i)}else try{ht.removeChild(n.stateNode),Q=!0}catch(i){et(n,e,i)}break;case 18:ht!==null&&(te?(t=ht,Zm(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Gl(t)):Zm(ht,n.stateNode));break;case 4:a=ht,l=te,ht=n.stateNode.containerInfo,te=!0,qe(t,e,n),ht=a,te=l;break;case 0:case 11:case 14:case 15:da(2,n,e),F||da(4,n,e),qe(t,e,n);break;case 1:F||(It(n,e),a=n.stateNode,typeof a.componentWillUnmount=="function"&&np(n,e,a)),qe(t,e,n);break;case 21:qe(t,e,n);break;case 22:F=(a=F)||n.memoizedState!==null,qe(t,e,n),F=a;break;case 30:It(n,e),qe(t,e,n);break;case 7:F||It(n,e),qe(t,e,n);break;default:qe(t,e,n)}}function mp(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Gl(t)}catch(n){et(e,e.return,n)}}}function hp(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Gl(t)}catch(n){et(e,e.return,n)}}function dy(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new _m),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new _m),e;default:throw Error(S(435,t.tag))}}function Qu(t,e){var n=dy(t);e.forEach(function(a){if(!n.has(a)){n.add(a);var l=Ay.bind(null,t,a);a.then(l,l)}})}function Kt(t,e,n){var a=e.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],u=t,c=e,r=c;t:for(;r!==null;){switch(r.tag){case 27:if(pa(r.type)){ht=r.stateNode,te=!1;break t}break;case 5:ht=r.stateNode,te=!1;break t;case 3:case 4:ht=r.stateNode.containerInfo,te=!0;break t}r=r.return}if(ht===null)throw Error(S(160));dp(u,c,i),ht=null,te=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)pp(e,t,n),e=e.sibling}var Le=null;function pp(t,e,n){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=t.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}Kt(e,t,n),Jt(t),l&4&&(da(3,t,t.return),vu(3,t),da(5,t,t.return));break;case 1:Kt(e,t,n),Jt(t),l&512&&(F||a===null||It(a,a.return)),l&64&&Ct&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?e:n.concat(e))));break;case 26:if(i=Le,Kt(e,t,n),Jt(t),l&512&&(F||a===null||It(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null)if(Ct)t.stateNode=Yp(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,n=t.memoizedProps,l=i.ownerDocument||i;e:switch(e){case"title":a=l.getElementsByTagName("title")[0],(!a||a[du]||a[Rt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(e),l.head.insertBefore(a,l.querySelector("head > title"))),qt(a,e,n),a[Rt]=t,_t(a),e=a;break t;case"link":if(i=n0("link","href",l).get(e+(n.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(u,1);break e}}a=l.createElement(e),qt(a,e,n),l.head.appendChild(a);break;case"meta":if(i=n0("meta","content",l).get(e+(n.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(u,1);break e}}a=l.createElement(e),qt(a,e,n),l.head.appendChild(a);break;default:throw Error(S(468,e))}a[Rt]=t,_t(a),e=a}t.stateNode=e}else Ct||ws(i,t.type,t.stateNode);else t.stateNode=e0(i,n,t.memoizedProps);else l!==n?(l===null?(e=a.stateNode,e===null||F||e.parentNode.removeChild(e)):l.count--,n===null?Ct||ws(i,t.type,t.stateNode):e0(i,n,t.memoizedProps)):n===null&&t.stateNode!==null&&co(t,t.memoizedProps,a.memoizedProps);break;case 27:Kt(e,t,n),Jt(t),l&512&&(F||a===null||It(a,a.return)),a!==null&&l&4&&co(t,t.memoizedProps,a.memoizedProps);break;case 5:if(i=Fe,Fe=!1,Kt(e,t,n),Fe=i,Jt(t),l&512&&(F||a===null||It(a,a.return)),t.flags&32){e=t.stateNode;try{Ml(e,""),Q=!0}catch(s){et(t,t.return,s)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,co(t,e,a!==null?a.memoizedProps:e)),l&1024&&(oo=!0);break;case 6:if(Kt(e,t,n),Jt(t),l&4){if(t.stateNode===null)throw Error(S(162));e=t.memoizedProps,n=t.stateNode;try{n.nodeValue=e,Q=!0}catch(s){et(t,t.return,s)}}break;case 3:if(Q=!1,mc=null,i=Le,Le=lu(e.containerInfo),Kt(e,t,n),Le=i,Jt(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Gl(e.containerInfo)}catch(s){et(t,t.return,s)}oo&&(oo=!1,vp(t)),Q=!1;break;case 4:l=Fe,Fe=Ct,a=Hd(),i=Le,Le=lu(t.stateNode.containerInfo),Kt(e,t,n),Jt(t),Le=i,Q&&_i&&(kc=!0),Q=a,Fe=l;break;case 12:Kt(e,t,n),Jt(t);break;case 31:Kt(e,t,n),Jt(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Qu(t,e)));break;case 13:Kt(e,t,n),Jt(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ur=he()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Qu(t,e)));break;case 22:i=t.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var c=Ct,r=F,o=Fe;Ct=c||i,Fe=o||i,F=r||u,Kt(e,t,n),F=r,Fe=o,Ct=c,Jt(t),l&8192&&(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,!i||a===null||u||Ct||F||(e=u||F,n=Ct,a=F,Ct=i||Ct,F=e,Gn(t,2),Ct=n,F=a),!i&&Fe||os(t,i)),l&4&&(e=t.updateQueue,e!==null&&(n=e.retryQueue,n!==null&&(e.retryQueue=null,Qu(t,n))));break;case 19:Kt(e,t,n),Jt(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Qu(t,e)));break;case 30:l&512&&(F||a===null||It(a,a.return)),l=Hd(),i=_i,u=(n&335544064)===n,c=t.memoizedProps,_i=u&&Dn(c.default,c.update)!=="none",Kt(e,t,n),Jt(t),u&&a!==null&&Q&&(t.flags|=4),_i=i,Q=l;break;case 21:break;case 7:l&512&&(F||a===null||It(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=t);default:Kt(e,t,n),Jt(t)}}function Jt(t){var e=t.flags;if(e&2){try{for(var n,a=t.return;a!==null;){if(ap(a)){n=a;break}a=a.return}a=null;for(var l=t.return;l!==null;){if(hf(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(mf(l))break;l=l.return}var u=a;if(n==null)throw Error(S(160));switch(n.tag){case 27:var c=n.stateNode,r=ro(t);Rc(t,r,c,u);break;case 5:var o=n.stateNode;n.flags&32&&(Ml(o,""),n.flags&=-33);var s=ro(t);Rc(t,s,o,u);break;case 3:case 4:var p=n.stateNode.containerInfo,f=ro(t);as(t,f,p,u);break;default:throw Error(S(161))}}catch(v){et(t,t.return,v)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function vp(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;vp(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Yl=!0,e.reset(),Yl=!1),t=t.sibling}}function il(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)gp(e,t),e=e.sibling;else rp(e,!1)}function gp(t,e){var n=t.alternate;if(n===null)ls(t,!1);else switch(t.tag){case 3:if(rs=Pe=!1,Dm(),il(e,t),!Pe&&!kc){if(t=en,t!==null)for(var a=0;a<t.length;a+=3){n=t[a];var l=t[a+1];Vp(n,t[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),rs=!0}en=null;break;case 5:il(e,t);break;case 4:a=Pe,Pe=!1,il(e,t),Pe&&(kc=!0),Pe=a;break;case 22:t.memoizedState===null&&(n.memoizedState!==null?ls(t,!1):il(e,t));break;case 30:a=Pe,l=Dm(),Pe=!1,il(e,t),Pe&&(t.flags|=4);var i=t.memoizedProps,u=t.stateNode;e=Nn(i,u),u=Nn(n.memoizedProps,u);var c=Dn(i.default,i.update);c==="none"?e=!1:(i=n.memoizedState,n.memoizedState=null,n=t.child,ne=0,e=pf(t,n,e,u,c,i,!0),ne!==(i===null?0:i.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Bl(t,t.memoizedProps.onUpdate),en=l):l!==null&&(l.push.apply(l,en),en=l),Pe=(t.flags&32)!==0?!0:a;break;default:il(e,t)}}function $e(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)op(t,e.alternate,e),e=e.sibling}function Gn(t,e){for(t=t.child;t!==null;){var n=t,a=e;switch(n.tag){case 0:case 11:case 14:case 15:da(4,n,n.return),Gn(n,a);break;case 1:It(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&np(n,n.return,l),Gn(n,a);break;case 27:(a&2)!==0&&$p(n.stateNode,n.type,n.memoizedProps);case 5:It(n,n.return),n.tag!==5&&n.tag!==27||Yi(n),Gn(n,a);break;case 6:Yi(n);break;case 26:It(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||F||l.parentNode.removeChild(l),Gn(n,a);break;case 22:n.memoizedState===null&&Gn(n,a);break;case 30:It(n,n.return),Gn(n,a);break;case 7:It(n,n.return);default:Gn(n,a)}t=t.sibling}}function je(t,e,n){for(n=(e.subtreeFlags&8772)!==0?n:n&-2,e=e.child;e!==null;){var a=e.alternate,l=t,i=e,u=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:je(l,i,n),vu(4,i);break;case 1:if(je(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(s){et(a,a.return,s)}if(a=i,l=a.updateQueue,l!==null){var r=a.stateNode;try{var o=l.shared.hiddenCallbacks;if(o!==null)for(l.shared.hiddenCallbacks=null,l=0;l<o.length;l++)sh(o[l],r)}catch(s){et(a,a.return,s)}}c&&u&64&&ep(i),tn(i,i.return);break;case 27:(n&2)!==0&&lp(i);case 5:i.tag!==5&&i.tag!==27||Om(i),je(l,i,n),c&&a===null&&u&4&&ns(i),tn(i,i.return);break;case 6:Om(i);break;case 26:r=i.stateNode,i.memoizedState!==null||r===null||Ct||ws(lu(r.ownerDocument),i.type,r),je(l,i,n),c&&a===null&&u&4&&ns(i),tn(i,i.return);break;case 12:je(l,i,n);break;case 31:je(l,i,n),c&&u&4&&mp(l,i);break;case 13:je(l,i,n),c&&u&4&&hp(l,i);break;case 22:i.memoizedState===null&&je(l,i,n),tn(i,i.return);break;case 30:je(l,i,n),tn(i,i.return);break;case 7:tn(i,i.return);default:je(l,i,n)}e=e.sibling}}function vf(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&hu(n))}function gf(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&hu(t))}function Ne(t,e,n,a){var l=(n&335544064)===n;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)yp(t,e,n,a),e=e.sibling;else l&&cp(e)}function yp(t,e,n,a){var l=(n&335544064)===n;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&oc(e);var i=e.flags;switch(e.tag){case 0:case 11:case 15:Ne(t,e,n,a),i&2048&&vu(9,e);break;case 1:Ne(t,e,n,a);break;case 3:Ne(t,e,n,a),l&&rs&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),i&2048&&(i=null,e.alternate!==null&&(i=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==i&&(e.refCount++,i!=null&&hu(i)));break;case 12:if(i&2048){Ne(t,e,n,a),i=e.stateNode;try{var u=e.memoizedProps,c=u.id,r=u.onPostCommit;typeof r=="function"&&r(c,e.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(o){et(e,e.return,o)}}else Ne(t,e,n,a);break;case 31:Ne(t,e,n,a);break;case 13:Ne(t,e,n,a);break;case 23:break;case 22:u=e.stateNode,c=e.alternate,e.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&oc(c),u._visibility&2?Ne(t,e,n,a):Gi(t,e)):(l&&c!==null&&c.memoizedState!==null&&oc(e),u._visibility&2?Ne(t,e,n,a):(u._visibility|=2,cl(t,e,n,a,(e.subtreeFlags&10256)!==0||!1))),i&2048&&vf(c,e);break;case 24:Ne(t,e,n,a),i&2048&&gf(e.alternate,e);break;case 30:l&&(i=e.alternate,i!==null&&(on(i.child,!0),on(e.child,!0))),Ne(t,e,n,a);break;default:Ne(t,e,n,a)}}function cl(t,e,n,a,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,u=e,c=n,r=a,o=u.flags;switch(u.tag){case 0:case 11:case 15:cl(i,u,c,r,l),vu(8,u);break;case 23:break;case 22:var s=u.stateNode;u.memoizedState!==null?s._visibility&2?cl(i,u,c,r,l):Gi(i,u):(s._visibility|=2,cl(i,u,c,r,l)),l&&o&2048&&vf(u.alternate,u);break;case 24:cl(i,u,c,r,l),l&&o&2048&&gf(u.alternate,u);break;default:cl(i,u,c,r,l)}e=e.sibling}}function Gi(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,a=e,l=a.flags;switch(a.tag){case 22:Gi(n,a),l&2048&&vf(a.alternate,a);break;case 24:Gi(n,a),l&2048&&gf(a.alternate,a);break;default:Gi(n,a)}e=e.sibling}}var za=8192;function xa(t,e,n){if(t.subtreeFlags&za)for(t=t.child;t!==null;)bp(t,e,n),t=t.sibling}function bp(t,e,n){switch(t.tag){case 26:xa(t,e,n),t.flags&za&&(t.memoizedState!==null?v2(n,Le,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&l0(n,t)));break;case 5:xa(t,e,n),t.flags&za&&(t=t.stateNode,(e&335544128)===e&&l0(n,t));break;case 3:case 4:var a=Le;Le=lu(t.stateNode.containerInfo),xa(t,e,n),Le=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=za,za=16777216,xa(t,e,n),za=a):xa(t,e,n));break;case 30:if((t.flags&za)!==0&&(a=t.memoizedProps.name,a!=null&&a!=="auto")){var l=t.stateNode;l.paired=null,de===null&&(de=new Map),de.set(a,l)}xa(t,e,n);break;default:xa(t,e,n)}}function Sp(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ni(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];Dt=a,Tp(a,t)}Sp(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Up(t),t=t.sibling}function Up(t){switch(t.tag){case 0:case 11:case 15:Ni(t),t.flags&2048&&da(9,t,t.return);break;case 3:Ni(t);break;case 12:Ni(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,sc(t)):Ni(t);break;default:Ni(t)}}function sc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];Dt=a,Tp(a,t)}Sp(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:da(8,e,e.return),sc(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,sc(e));break;default:sc(e)}t=t.sibling}}function Tp(t,e){for(;Dt!==null;){var n=Dt;switch(n.tag){case 0:case 11:case 15:da(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:hu(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Dt=a;else t:for(n=t;Dt!==null;){a=Dt;var l=a.sibling,i=a.return;if(fp(a),a===n){Dt=null;break t}if(l!==null){l.return=i,Dt=l;break t}Dt=i}}}var my={getCacheForType:function(t){var e=Bt(At),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return Bt(At).controller.signal}},hy=typeof WeakMap=="function"?WeakMap:Map,Z=0,at=null,G=null,V=0,$=0,oe=null,Jn=!1,Wl=!1,yf=!1,On=0,bt=0,ma=0,Ma=0,Hc=0,me=0,Rl=0,Vi=null,ee=null,fs=!1,ur=0,xp=0,qc=1/0,jc=null,ia=null,vt=0,Ge=null,La=null,rn=0,ds=0,ms=null,Ap=null,El=null,Ol=null,Cl=null,Xi=0,fc=null;function ge(){return(Z&2)!==0&&V!==0?V&-V:I.T!==null?Sf():E0()}function Np(){if(me===0)if((V&536870912)===0||L){var t=Mu;Mu<<=1,(Mu&3932160)===0&&(Mu=262144),me=t}else me=536870912;return t=jt.current,t!==null&&(t.flags|=32),me}function Bl(t,e){if(e!=null){var n=t.stateNode,a=n.ref;a===null&&(a=n.ref=Qp(Nn(t.memoizedProps,n))),Ol===null&&(Ol=[]),Ol.push(e.bind(null,a))}}function le(t,e,n){(t===at&&($===2||$===9)||t.cancelPendingCommit!==null)&&(kl(t,0),Fn(t,V,me,!1)),fu(t,n),((Z&2)===0||t!==at)&&(t===at&&((Z&2)===0&&(Ma|=n),bt===4&&Fn(t,V,me,!1)),fn(t))}function zp(t,e,n){if((Z&6)!==0)throw Error(S(327));var a=!n&&(e&127)===0&&(e&t.expiredLanes)===0||su(t,e),l=a?gy(t,e):so(t,e,!0),i=a;do{if(l===0){Wl&&!a&&Fn(t,e,0,!1);break}else{if(n=t.current.alternate,i&&!py(n)){l=so(t,e,!1),i=!1;continue}if(l===2){if(i=e,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;t:{var c=t;l=Vi;var r=c.current.memoizedState.isDehydrated;if(r&&(kl(c,u).flags|=256),u=so(c,u,!1),u!==2&&u!==6){if(yf&&!r){c.errorRecoveryDisabledLanes|=i,Ma|=i,l=4;break t}i=ee,ee=l,i!==null&&(ee===null?ee=i:ee.push.apply(ee,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){kl(t,0),Fn(t,e,0,!0);break}t:{switch(a=t,i=l,i){case 0:case 1:throw Error(S(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Fn(a,e,me,!Jn);break t;case 2:ee=null;break;case 3:case 5:break;default:throw Error(S(329))}if((e&62914560)===e&&(l=ur+300-he(),10<l)){if(Fn(a,e,me,!Jn),Qc(a,0,!0)!==0)break t;rn=e,a.timeoutHandle=Tf(Mm.bind(null,a,n,ee,jc,fs,e,me,Ma,Rl,Jn,i,"Throttled",-0,0),l);break t}Mm(a,n,ee,jc,fs,e,me,Ma,Rl,Jn,i,null,-0,0)}}break}while(!0);fn(t)}function Mm(t,e,n,a,l,i,u,c,r,o,s,p,f,v){t.timeoutHandle=-1;var b=e.subtreeFlags,T=(i&335544064)===i;if(p=null,(T||b&8192||(b&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:an},de=null,bp(e,i,p),T&&(b=p,T=t.containerInfo,T=(T.nodeType===9?T:T.ownerDocument).__reactViewTransition,T!=null&&(b.count++,b.waitingForViewTransition=!0,b=iu.bind(b),T.finished.then(b,b))),b=(i&62914560)===i?ur-he():(i&4194048)===i?xp-he():0,b=g2(p,b),b!==null)){rn=i,t.cancelPendingCommit=b(Rm.bind(null,t,e,i,n,a,l,u,c,r,o,s,p,null,f,v)),Fn(t,i,u,!o);return}Rm(t,e,i,n,a,l,u,c,r,o,s,p)}function py(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!ye(i(),l))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Fn(t,e,n,a){e=x0(t,e),e&=~Hc,e&=~Ma,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var l=e;0<l;){var i=31-ve(l),u=1<<i;a[i]=-1,l&=~u}n!==0&&N0(t,n,e)}function cr(){return(Z&6)===0?(gu(0,!1),!1):!0}function bf(){if(G!==null){if($===0)var t=G.return;else t=G,Un=Qa=null,ef(t),Nl=null,Pi=0,t=G;for(;t!==null;)tp(t.alternate,t),t=t.return;G=null}}function kl(t,e){var n=t.timeoutHandle;return n!==-1&&(t.timeoutHandle=-1,ky(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),rn=0,bf(),at=t,G=n=Tn(t.current,null),V=e,$=0,oe=null,Jn=!1,Wl=su(t,e),yf=!1,Rl=me=Hc=Ma=ma=bt=0,ee=Vi=null,fs=!1,On=x0(t,e),Fc(),n}function wp(t,e){j=null,I.H=_c,e===Ql||e===tr?(e=um(),$=3):e===Zs?(e=um(),$=4):$=e===sf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,oe=e,G===null&&(bt=1,Mc(t,Ce(e,t.current)))}function Ep(){var t=jt.current;return t===null?!0:(V&4194048)===V?Qt===null:(V&62914560)===V||(V&536870912)!==0?t===Qt:!1}function Op(){var t=I.H;return I.H=_c,t===null?_c:t}function Cp(){var t=I.A;return I.A=my,t}function Lc(){bt=4,Jn||(V&4194048)!==V&&jt.current!==null||(Wl=!0),(ma&134217727)===0&&(Ma&134217727)===0||at===null||Fn(at,V,me,!1)}function so(t,e,n){var a=Z;Z|=2;var l=Op(),i=Cp();(at!==t||V!==e)&&(jc=null,kl(t,e)),e=!1;var u=bt;t:do try{if($!==0&&G!==null){var c=G,r=oe;switch($){case 8:bf(),u=6;break t;case 3:case 2:case 9:case 6:jt.current===null&&(e=!0);var o=$;if($=0,oe=null,Sl(t,c,r,o),n&&Wl){u=0;break t}break;default:o=$,$=0,oe=null,Sl(t,c,r,o)}}vy(),u=bt;break}catch(s){wp(t,s)}while(!0);return e&&t.shellSuspendCounter++,Un=Qa=null,Z=a,I.H=l,I.A=i,G===null&&(at=null,V=0,Fc()),u}function vy(){for(;G!==null;)Dp(G)}function gy(t,e){var n=Z;Z|=2;var a=Op(),l=Cp();at!==t||V!==e?(jc=null,qc=he()+500,kl(t,e)):Wl=su(t,e);t:do try{if($!==0&&G!==null){e=G;var i=oe;e:switch($){case 1:$=0,oe=null,Sl(t,e,i,1);break;case 2:case 9:if(im(i)){$=0,oe=null,Im(e);break}e=function(){$!==2&&$!==9||at!==t||($=7),fn(t)},i.then(e,e);break t;case 3:$=7;break t;case 4:$=5;break t;case 7:im(i)?($=0,oe=null,Im(e)):($=0,oe=null,Sl(t,e,i,7));break;case 5:var u=null;switch(G.tag){case 26:u=G.memoizedState;case 5:case 27:var c=G;if(u?nv(u):c.stateNode.complete){$=0,oe=null;var r=c.sibling;if(r!==null)G=r;else{var o=c.return;o!==null?(G=o,rr(o)):G=null}break e}}$=0,oe=null,Sl(t,e,i,5);break;case 6:$=0,oe=null,Sl(t,e,i,6);break;case 8:bf(),bt=6;break t;default:throw Error(S(462))}}yy();break}catch(s){wp(t,s)}while(!0);return Un=Qa=null,I.H=a,I.A=l,Z=n,G!==null?0:(at=null,V=0,Fc(),bt)}function yy(){for(;G!==null&&!Rg();)Dp(G)}function Dp(t){var e=$h(t.alternate,t,On);t.memoizedProps=t.pendingProps,e===null?rr(t):G=e}function Im(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Tm(n,e,e.pendingProps,e.type,void 0,V);break;case 11:e=Tm(n,e,e.pendingProps,e.type.render,e.ref,V);break;case 5:ef(e);var a=e;a===Mt&&(L?(Nc(a),a.tag===5&&a.stateNode!=null&&(ot=a.stateNode)):(Nc(a),L=!0));default:tp(n,e),e=G=eh(e,On),e=$h(n,e,On)}t.memoizedProps=t.pendingProps,e===null?rr(t):G=e}function Sl(t,e,n,a){Un=Qa=null,ef(e),Nl=null,Pi=0;var l=e.return;try{if(iy(t,l,e,n,V)){bt=1,Mc(t,Ce(n,t.current)),G=null;return}}catch(i){if(l!==null)throw G=l,i;bt=1,Mc(t,Ce(n,t.current)),G=null;return}e.flags&32768?(L||a===1?t=!0:Wl||(V&536870912)!==0?t=!1:(Jn=t=!0,(a===2||a===9||a===3||a===6)&&(a=jt.current,a!==null&&a.tag===13&&(a.flags|=16384))),_p(e,t)):rr(e)}function rr(t){var e=t;do{if((e.flags&32768)!==0){_p(e,Jn);return}t=e.return;var n=oy(e.alternate,e,On);if(n!==null){G=n;return}if(e=e.sibling,e!==null){G=e;return}G=e=t}while(e!==null);bt===0&&(bt=5)}function _p(t,e){do{var n=sy(t.alternate,t);if(n!==null){n.flags&=32767,G=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){G=t;return}G=t=n}while(t!==null);bt=6,G=null}function Rm(t,e,n,a,l,i,u,c,r,o,s,p){t.cancelPendingCommit=null;do or();while(vt!==0);if((Z&6)!==0)throw Error(S(327));if(e!==null){if(e===t.current)throw Error(S(177));t===at&&(G=at=null,V=0),La=e,Ge=t,rn=n,ms=l,Ap=a,by(t,e,n,u,c,r,p)}}function by(t,e,n,a,l,i,u){var c=e.lanes|e.childLanes;if(ds=c,c|=Ls,Xg(t,n,c,a,l,i),Ol=null,(n&335544064)===n?(Cl=Z1(t),a=10262):(Cl=null,a=10256),(e.subtreeFlags&a)!==0||(e.flags&a)!==0?(t.callbackNode=null,t.callbackPriority=0,Ny(Sc,function(){return gs(),null})):(t.callbackNode=null,t.callbackPriority=0),Bc=!1,a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=I.T,I.T=null,l=W.p,W.p=2,i=Z,Z|=4;try{fy(t,e,n)}finally{Z=i,W.p=l,I.T=a}}vt=1,Bc?El=Gy(u,t.containerInfo,Cl,hs,ps,Uy,vs,gs,Sy,null,null):(hs(),ps(),vs())}function Sy(t){if(vt!==0){var e=Ge.onRecoverableError;e(t,{componentStack:null})}}function Uy(){vt===3&&(vt=0,gp(La,Ge),vt=4)}function hs(){if(vt===1){vt=0;var t=Ge,e=La,n=rn,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var l=W.p;W.p=2;var i=Z;Z|=4;try{_i=kc=!1,pp(e,t,n),n=Us;var u=Z0(t.containerInfo),c=n.focusedElem,r=n.selectionRange;if(u!==c&&c&&c.ownerDocument&&Q0(c.ownerDocument.documentElement,c)){if(r!==null&&js(c)){var o=r.start,s=r.end;if(s===void 0&&(s=o),"selectionStart"in c)c.selectionStart=o,c.selectionEnd=Math.min(s,c.value.length);else{var p=c.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var v=f.getSelection(),b=c.textContent.length,T=Math.min(r.start,b),w=r.end===void 0?T:Math.min(r.end,b);!v.extend&&T>w&&(u=w,w=T,T=u);var g=Fd(c,T),m=Fd(c,w);if(g&&m&&(v.rangeCount!==1||v.anchorNode!==g.node||v.anchorOffset!==g.offset||v.focusNode!==m.node||v.focusOffset!==m.offset)){var d=p.createRange();d.setStart(g.node,g.offset),v.removeAllRanges(),T>w?(v.addRange(d),v.extend(m.node,m.offset)):(d.setEnd(m.node,m.offset),v.addRange(d))}}}}for(p=[],v=c;v=v.parentNode;)v.nodeType===1&&p.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<p.length;c++){var y=p[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Yl=!!Ss,Us=Ss=null}finally{Z=i,W.p=l,I.T=a}}t.current=e,vt=2}}function ps(){if(vt===2){vt=0;var t=Ge,e=La,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=I.T,I.T=null;var a=W.p;W.p=2;var l=Z;Z|=4;try{op(t,e.alternate,e)}finally{Z=l,W.p=a,I.T=n}}vt=3}}function vs(){if(vt===4||vt===3){vt=0;var t=El;El=null,Bg();var e=Ge,n=La,a=rn,l=Ap,i=(a&335544064)===a?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?vt=5:(vt=0,La=Ge=null,Mp(e,e.pendingLanes)),i=e.pendingLanes,i===0&&(ia=null),Is(a),n=n.stateNode,pe&&typeof pe.onCommitFiberRoot=="function")try{pe.onCommitFiberRoot(ou,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=I.T,i=W.p,W.p=2,I.T=null;try{for(var u=e.onRecoverableError,c=0;c<l.length;c++){var r=l[c];u(r.value,{componentStack:r.stack})}}finally{I.T=n,W.p=i}}if(l=Ol,u=Cl,Cl=null,l!==null&&(Ol=null,u===null&&(u=[]),t!==null))for(r=0;r<l.length;r++)n=(0,l[r])(u),n!==void 0&&t.finished.finally(n);(rn&3)!==0&&or(),fn(e),i=e.pendingLanes,(a&261930)!==0&&(i&42)!==0?e===fc?Xi++:(Xi=0,fc=e):(Xi=0,fc=null),gu(0,!1)}}function Mp(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,hu(e)))}function or(){return El!==null&&(El.skipTransition(),El=null),hs(),ps(),vs(),gs()}function gs(){if(vt!==5)return!1;var t=Ge,e=ds;ds=0;var n=Is(rn),a=I.T,l=W.p;try{W.p=32>n?32:n,I.T=null,n=ms,ms=null;var i=Ge,u=rn;if(vt=0,La=Ge=null,rn=0,(Z&6)!==0)throw Error(S(331));var c=Z;if(Z|=4,Up(i.current),yp(i,i.current,u,n),Z=c,gu(0,!1),pe&&typeof pe.onPostCommitFiberRoot=="function")try{pe.onPostCommitFiberRoot(ou,i)}catch{}return!0}finally{W.p=l,I.T=a,Mp(t,e)}}function Bm(t,e,n){e=Ce(n,e),e=Jo(t.stateNode,e,2),t=na(t,e,2),t!==null&&(fu(t,2),fn(t))}function et(t,e,n){if(t.tag===3)Bm(t,t,n);else for(;e!==null;){if(e.tag===3){Bm(e,t,n);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ia===null||!ia.has(a))){t=Ce(n,t),n=Wh(2),a=na(e,n,2),a!==null&&(Kh(n,a,e,t),fu(a,2),fn(a));break}}e=e.return}}function fo(t,e,n){var a=t.pingCache;if(a===null){a=t.pingCache=new hy;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(n)||(yf=!0,l.add(n),t=Ty.bind(null,t,e,n),e.then(t,t))}function Ty(t,e,n){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,at===t&&(V&n)===n&&((bt===4||bt===3&&(V&62914560)===V&&300>he()-ur)&&(Z&2)===0?kl(t,0):Hc|=n,Rl===V&&(Rl=0)),fn(t)}function Ip(t,e){e===0&&(e=A0()),t=Xa(t,e),t!==null&&(fu(t,e),fn(t))}function xy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Ip(t,n)}function Ay(t,e){var n=0;switch(t.tag){case 31:case 13:var a=t.stateNode,l=t.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(S(314))}a!==null&&a.delete(e),Ip(t,n)}function Ny(t,e){return _s(t,e)}var Hl=null,rl=null,ys=!1,Yc=!1,mo=!1,Pn=0;function fn(t){t!==rl&&t.next===null&&(rl===null?Hl=rl=t:rl=rl.next=t),Yc=!0,ys||(ys=!0,wy())}function gu(t,e){if(!mo&&Yc){mo=!0;do for(var n=!1,a=Hl;a!==null;){if(!e)if(t!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var u=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-ve(42|t)+1)-1,i&=l&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,km(a,i))}else i=V,i=Qc(a,a===at?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||su(a,i)||(n=!0,km(a,i));a=a.next}while(n);mo=!1}}function zy(){Rp()}function Rp(){Yc=ys=!1;var t=0;Pn!==0&&By()&&(t=Pn);for(var e=he(),n=null,a=Hl;a!==null;){var l=a.next,i=Bp(a,e);i===0?(a.next=null,n===null?Hl=l:n.next=l,l===null&&(rl=n)):(n=a,(t!==0||(i&3)!==0)&&(Yc=!0)),a=l}vt!==0&&vt!==5||gu(t,!1),Pn!==0&&(Pn=0)}function Bp(t,e){for(var n=t.suspendedLanes,a=t.pingedLanes,l=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-ve(i),c=1<<u,r=l[u];r===-1?((c&n)===0||(c&a)!==0)&&(l[u]=Vg(c,e)):r<=e&&(t.expiredLanes|=c),i&=~c}if(e=at,n=V,n=Qc(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,n===0||t===e&&($===2||$===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&Vr(a),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||su(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(a!==null&&Vr(a),Is(n)){case 2:case 8:n=U0;break;case 32:n=Sc;break;case 268435456:n=T0;break;default:n=Sc}return a=kp.bind(null,t),n=_s(n,a),t.callbackPriority=e,t.callbackNode=n,e}return a!==null&&a!==null&&Vr(a),t.callbackPriority=2,t.callbackNode=null,2}function kp(t,e){if(vt!==0&&vt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(or()&&t.callbackNode!==n)return null;var a=V;return a=Qc(t,t===at?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(zp(t,a,e),Bp(t,he()),t.callbackNode!=null&&t.callbackNode===n?kp.bind(null,t):null)}function km(t,e){if(or())return null;zp(t,e,!0)}function wy(){Hy(function(){(Z&6)!==0?_s(S0,zy):Rp()})}function Sf(){if(Pn===0){var t=ka;t===0&&(t=_u,_u<<=1,(_u&261888)===0&&(_u=256)),Pn=t}return Pn}function Hm(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:$u(t)}function Ey(t,e,n,a,l){if(e==="submit"&&n&&n.stateNode===l){var i=Hm((l[ue]||null).action),u=a.submitter;u&&(e=(e=u[ue]||null)?Hm(e.formAction):u.getAttribute("formAction"),e!==null&&(i=e,u=null));var c=new Wc("action","action",null,a,l);t.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Pn!==0){var r=new FormData(l,u);Wo(n,{pending:!0,data:r,method:l.method,action:i},null,r)}}else typeof i=="function"&&(c.preventDefault(),r=new FormData(l,u),Wo(n,{pending:!0,data:r,method:l.method,action:i},i,r))},currentTarget:l}]})}}for(Zu=0;Zu<ko.length;Zu++)Wu=ko[Zu],qm=Wu.toLowerCase(),jm=Wu[0].toUpperCase()+Wu.slice(1),Ve(qm,"on"+jm);var Wu,qm,jm,Zu;Ve(K0,"onAnimationEnd");Ve(J0,"onAnimationIteration");Ve(F0,"onAnimationStart");Ve("dblclick","onDoubleClick");Ve("focusin","onFocus");Ve("focusout","onBlur");Ve(q1,"onTransitionRun");Ve(j1,"onTransitionStart");Ve(L1,"onTransitionCancel");Ve(P0,"onTransitionEnd");_l("onMouseEnter",["mouseout","mouseover"]);_l("onMouseLeave",["mouseout","mouseover"]);_l("onPointerEnter",["pointerout","pointerover"]);_l("onPointerLeave",["pointerout","pointerover"]);Ga("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ga("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ga("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ga("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ga("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ga("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var eu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Oy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(eu));function Hp(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var a=t[n],l=a.event;a=a.listeners;t:{var i=void 0;if(e)for(var u=a.length-1;0<=u;u--){var c=a[u],r=c.instance,o=c.currentTarget;if(c=c.listener,r!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=o;try{i(l)}catch(s){Tc(s)}l.currentTarget=null,i=r}else for(u=0;u<a.length;u++){if(c=a[u],r=c.instance,o=c.currentTarget,c=c.listener,r!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=o;try{i(l)}catch(s){Tc(s)}l.currentTarget=null,i=r}}}}function Y(t,e){var n=e[Id];n===void 0&&(n=e[Id]=new Set);var a=t+"__bubble";n.has(a)||(qp(e,t,2,!1),n.add(a))}function ho(t,e,n){var a=0;e&&(a|=4),qp(n,t,a,e)}var Ku="_reactListening"+Math.random().toString(36).slice(2);function Uf(t){if(!t[Ku]){t[Ku]=!0,C0.forEach(function(n){n!=="selectionchange"&&(Oy.has(n)||ho(n,!1,t),ho(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ku]||(e[Ku]=!0,ho("selectionchange",!1,e))}}function qp(t,e,n,a){switch(ov(e)){case 2:var l=U2;break;case 8:l=T2;break;default:l=Ef}n=l.bind(null,e,n,t),l=void 0,!Mo||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?t.addEventListener(e,n,{capture:!0,passive:l}):t.addEventListener(e,n,!0):l!==void 0?t.addEventListener(e,n,{passive:l}):t.addEventListener(e,n,!1)}function po(t,e,n,a,l){var i=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var c=a.stateNode.containerInfo;if(c===l)break;if(u===4)for(u=a.return;u!==null;){var r=u.tag;if((r===3||r===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;c!==null;){if(u=wa(c),u===null)return;if(r=u.tag,r===5||r===6||r===26||r===27){a=i=u;continue t}c=c.parentNode}}a=a.return}H0(function(){var o=i,s=Bs(n),p=[];t:{var f=$0.get(t);if(f!==void 0){var v=Wc,b=t;switch(t){case"keypress":if(ec(n)===0)break t;case"keydown":case"keyup":v=p1;break;case"focusin":b="focus",v=Jr;break;case"focusout":b="blur",v=Jr;break;case"beforeblur":case"afterblur":v=Jr;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Yd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=a1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=S1;break;case K0:case J0:case F0:v=u1;break;case P0:v=T1;break;case"scroll":case"scrollend":v=e1;break;case"wheel":v=A1;break;case"copy":case"cut":case"paste":v=r1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Vd;break;case"submit":v=y1;break;case"toggle":case"beforetoggle":v=z1}var T=(e&4)!==0,w=!T&&(t==="scroll"||t==="scrollend"),g=T?f!==null?f+"Capture":null:f;T=[];for(var m=o,d;m!==null;){var y=m;if(d=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||d===null||g===null||(y=Zi(m,g),y!=null&&T.push(nu(m,y,d))),w)break;m=m.return}0<T.length&&(f=new v(f,b,null,n,s),p.push({event:f,listeners:T}))}}if((e&7)===0){t:{if(v=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",v&&n!==_o&&(b=n.relatedTarget||n.fromElement)&&(wa(b)||b[Vl]))break t;(f||v)&&(b=s.window===s?s:(v=s.ownerDocument)?v.defaultView||v.parentWindow:window,f?(v=n.relatedTarget||n.toElement,f=o,v=v?wa(v):null,v!==null&&(w=ru(v),T=v.tag,v!==w||T!==5&&T!==27&&T!==6)&&(v=null)):(f=null,v=o),f!==v&&(T=Yd,y="onMouseLeave",g="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(T=Vd,y="onPointerLeave",g="onPointerEnter",m="pointer"),w=f==null?b:Ci(f),d=v==null?b:Ci(v),b=new T(y,m+"leave",f,n,s),b.target=w,b.relatedTarget=d,y=null,wa(s)===o&&(T=new T(g,m+"enter",v,n,s),T.target=d,T.relatedTarget=w,y=T),w=y,T=f&&v?So(f,v,Cy):null,f!==null&&Lm(p,b,f,T,!1),v!==null&&w!==null&&Lm(p,w,v,T,!0)))}t:{if(f=o?Ci(o):window,v=f.nodeName&&f.nodeName.toLowerCase(),v==="select"||v==="input"&&f.type==="file")var A=Wd;else if(Zd(f))if(V0)A=B1;else{A=I1;var O=M1}else v=f.nodeName,!v||v.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?o&&Rs(o.elementType)&&(A=Wd):A=R1;if(A&&(A=A(t,o))){G0(p,A,n,s);break t}O&&O(t,f,o)}switch(O=o?Ci(o):window,t){case"focusin":(Zd(O)||O.contentEditable==="true")&&(hl=O,Ro=o,Ri=null);break;case"focusout":Ri=Ro=hl=null;break;case"mousedown":Bo=!0;break;case"contextmenu":case"mouseup":case"dragend":Bo=!1,Pd(p,n,s);break;case"selectionchange":if(H1)break;case"keydown":case"keyup":Pd(p,n,s)}var N;if(qs)t:{switch(t){case"compositionstart":var z="onCompositionStart";break t;case"compositionend":z="onCompositionEnd";break t;case"compositionupdate":z="onCompositionUpdate";break t}z=void 0}else ml?L0(t,n)&&(z="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(z="onCompositionStart");z&&(j0&&n.locale!=="ko"&&(ml||z!=="onCompositionStart"?z==="onCompositionEnd"&&ml&&(N=q0()):(Wn=s,ks="value"in Wn?Wn.value:Wn.textContent,ml=!0)),O=Gc(o,z),0<O.length&&(z=new Gd(z,t,null,n,s),p.push({event:z,listeners:O}),N?z.data=N:(N=Y0(n),N!==null&&(z.data=N)))),(N=E1?O1(t,n):C1(t,n))&&(z=Gc(o,"onBeforeInput"),0<z.length&&(O=new Gd("onBeforeInput","beforeinput",null,n,s),p.push({event:O,listeners:z}),O.data=N)),Ey(p,t,o,n,s)}Hp(p,e)})}function nu(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Gc(t,e){for(var n=e+"Capture",a=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Zi(t,n),l!=null&&a.unshift(nu(t,l,i)),l=Zi(t,e),l!=null&&a.push(nu(t,l,i))),t.tag===3)return a;t=t.return}return[]}function Cy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Lm(t,e,n,a,l){for(var i=e._reactName,u=[];n!==null&&n!==a;){var c=n,r=c.alternate,o=c.stateNode;if(c=c.tag,r!==null&&r===a)break;c!==5&&c!==26&&c!==27||o===null||(r=o,l?(o=Zi(n,i),o!=null&&u.unshift(nu(n,o,r))):l||(o=Zi(n,i),o!=null&&u.push(nu(n,o,r)))),n=n.return}u.length!==0&&t.push({event:e,listeners:u})}var Dy=/\r\n?/g,_y=/\u0000|\uFFFD/g;function Ym(t){return(typeof t=="string"?t:""+t).replace(Dy,`
`).replace(_y,"")}function jp(t,e){return e=Ym(e),Ym(t)===e}function tt(t,e,n,a,l,i){switch(n){case"children":if(typeof a=="string")e==="body"||e==="textarea"&&a===""||Ml(t,a);else if(typeof a=="number"||typeof a=="bigint")e!=="body"&&Ml(t,""+a);else return;break;case"className":Ru(t,"class",a);break;case"tabIndex":Ru(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Ru(t,n,a);break;case"style":k0(t,a,i);return;case"data":if(e!=="object"){Ru(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=$u(a),t.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(e!=="input"&&tt(t,e,"name",l.name,l,null),tt(t,e,"formEncType",l.formEncType,l,null),tt(t,e,"formMethod",l.formMethod,l,null),tt(t,e,"formTarget",l.formTarget,l,null)):(tt(t,e,"encType",l.encType,l,null),tt(t,e,"method",l.method,l,null),tt(t,e,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=$u(a),t.setAttribute(n,a);break;case"onClick":a!=null&&(t.onclick=an);return;case"onScroll":a!=null&&Y("scroll",t);return;case"onScrollEnd":a!=null&&Y("scrollend",t);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(S(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(S(60));i?.__html!==n&&(t.innerHTML=n)}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}n=$u(a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":a===!0?t.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(n,a):t.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(n):t.setAttribute(n,a);break;case"popover":Y("beforetoggle",t),Y("toggle",t),Pu(t,"popover",a);break;case"xlinkActuate":yn(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":yn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":yn(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":yn(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":yn(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":yn(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":yn(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":yn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":yn(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Pu(t,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=$g.get(n)||n,Pu(t,n,a);else return}Q=!0}function bs(t,e,n,a,l,i){switch(n){case"style":k0(t,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(S(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(S(60));i?.__html!==n&&(t.innerHTML=n)}}break;case"children":if(typeof a=="string")Ml(t,a);else if(typeof a=="number"||typeof a=="bigint")Ml(t,""+a);else return;break;case"onScroll":a!=null&&Y("scroll",t);return;case"onScrollEnd":a!=null&&Y("scrollend",t);return;case"onClick":a!=null&&(t.onclick=an);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!D0.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),i=n.slice(2,l?n.length-7:void 0),e=t[ue]||null,e=e!=null?e[n]:null,typeof e=="function"&&t.removeEventListener(i,e,l),typeof a=="function")){typeof e!="function"&&e!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(i,a,l);break t}Q=!0,n in t?t[n]=a:a===!0?t.setAttribute(n,""):Pu(t,n,a)}return}Q=!0}function qt(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Y("error",t),Y("load",t);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(S(137,e));default:tt(t,e,i,u,n,null)}}l&&tt(t,e,"srcSet",n.srcSet,n,null),a&&tt(t,e,"src",n.src,n,null);return;case"input":Y("invalid",t);var c=i=u=l=null,r=null,o=null;for(a in n)if(n.hasOwnProperty(a)){var s=n[a];if(s!=null)switch(a){case"name":l=s;break;case"type":u=s;break;case"checked":r=s;break;case"defaultChecked":o=s;break;case"value":i=s;break;case"defaultValue":c=s;break;case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(S(137,e));break;default:tt(t,e,a,s,n,null)}}I0(t,i,c,r,o,u,l,!1);return;case"select":Y("invalid",t),a=u=i=null;for(l in n)if(n.hasOwnProperty(l)&&(c=n[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":a=c;default:tt(t,e,l,c,n,null)}e=i,n=u,t.multiple=!!a,e!=null?Tl(t,!!a,e,!1):n!=null&&Tl(t,!!a,n,!0);return;case"textarea":Y("invalid",t),i=l=a=null;for(u in n)if(n.hasOwnProperty(u)&&(c=n[u],c!=null))switch(u){case"value":a=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(S(91));break;default:tt(t,e,u,c,n,null)}B0(t,a,l,i);return;case"option":for(r in n)n.hasOwnProperty(r)&&(a=n[r],a!=null)&&(r==="selected"?t.selected=a&&typeof a!="function"&&typeof a!="symbol":tt(t,e,r,a,n,null));return;case"dialog":Y("beforetoggle",t),Y("toggle",t),Y("cancel",t),Y("close",t);break;case"iframe":case"object":Y("load",t);break;case"video":case"audio":for(a=0;a<eu.length;a++)Y(eu[a],t);break;case"image":Y("error",t),Y("load",t);break;case"details":Y("toggle",t);break;case"embed":case"source":case"link":Y("error",t),Y("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(o in n)if(n.hasOwnProperty(o)&&(a=n[o],a!=null))switch(o){case"children":case"dangerouslySetInnerHTML":throw Error(S(137,e));default:tt(t,e,o,a,n,null)}return;default:if(Rs(e)){for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!==void 0&&bs(t,e,s,a,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!=null&&tt(t,e,c,a,n,null))}var My={};function Iy(t,e,n,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,c=null,r=null,o=null,s=null;for(v in n){var p=n[v];if(n.hasOwnProperty(v)&&p!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":r=p;default:a.hasOwnProperty(v)||tt(t,e,v,null,a,p)}}for(var f in a){var v=a[f];if(p=n[f],a.hasOwnProperty(f)&&(v!=null||p!=null))switch(f){case"type":v!==p&&(Q=!0),i=v;break;case"name":v!==p&&(Q=!0),l=v;break;case"checked":v!==p&&(Q=!0),o=v;break;case"defaultChecked":v!==p&&(Q=!0),s=v;break;case"value":v!==p&&(Q=!0),u=v;break;case"defaultValue":v!==p&&(Q=!0),c=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(S(137,e));break;default:v!==p&&tt(t,e,f,v,a,p)}}Do(t,u,c,r,o,s,i,l);return;case"select":v=u=c=f=null;for(i in n)if(r=n[i],n.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":v=r;default:a.hasOwnProperty(i)||tt(t,e,i,null,a,r)}for(l in a)if(i=a[l],r=n[l],a.hasOwnProperty(l)&&(i!=null||r!=null))switch(l){case"value":i!==r&&(Q=!0),f=i;break;case"defaultValue":i!==r&&(Q=!0),c=i;break;case"multiple":i!==r&&(Q=!0),u=i;default:i!==r&&tt(t,e,l,i,a,r)}e=c,n=u,a=v,f!=null?Tl(t,!!n,f,!1):!!a!=!!n&&(e!=null?Tl(t,!!n,e,!0):Tl(t,!!n,n?[]:"",!1));return;case"textarea":v=f=null;for(c in n)if(l=n[c],n.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:tt(t,e,c,null,a,l)}for(u in a)if(l=a[u],i=n[u],a.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(Q=!0),f=l;break;case"defaultValue":l!==i&&(Q=!0),v=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(S(91));break;default:l!==i&&tt(t,e,u,l,a,i)}R0(t,f,v);return;case"option":for(var b in n)f=n[b],n.hasOwnProperty(b)&&f!=null&&!a.hasOwnProperty(b)&&(b==="selected"?t.selected=!1:tt(t,e,b,null,a,f));for(r in a)f=a[r],v=n[r],a.hasOwnProperty(r)&&f!==v&&(f!=null||v!=null)&&(r==="selected"?(f!==v&&(Q=!0),t.selected=f&&typeof f!="function"&&typeof f!="symbol"):tt(t,e,r,f,a,v));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var T in n)f=n[T],n.hasOwnProperty(T)&&f!=null&&!a.hasOwnProperty(T)&&tt(t,e,T,null,a,f);for(o in a)if(f=a[o],v=n[o],a.hasOwnProperty(o)&&f!==v&&(f!=null||v!=null))switch(o){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(S(137,e));break;default:tt(t,e,o,f,a,v)}return;default:if(Rs(e)){for(var w in n)f=n[w],n.hasOwnProperty(w)&&f!==void 0&&!a.hasOwnProperty(w)&&bs(t,e,w,void 0,a,f);for(s in a)f=a[s],v=n[s],!a.hasOwnProperty(s)||f===v||f===void 0&&v===void 0||bs(t,e,s,f,a,v);return}}for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!=null&&!a.hasOwnProperty(g)&&tt(t,e,g,null,a,f);for(p in a)f=a[p],v=n[p],!a.hasOwnProperty(p)||f===v||f==null&&v==null||tt(t,e,p,f,a,v)}function Gm(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ry(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],i=l.transferSize,u=l.initiatorType,c=l.duration;if(i&&c&&Gm(u)){for(u=0,c=l.responseEnd,a+=1;a<n.length;a++){var r=n[a],o=r.startTime;if(o>c)break;var s=r.transferSize,p=r.initiatorType;s&&Gm(p)&&(r=r.responseEnd,u+=s*(r<c?1:(c-o)/(r-o)))}if(--a,e+=8*(i+u)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ss=null,Us=null;function au(t){return t.nodeType===9?t:t.ownerDocument}function Vm(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lp(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Yp(t,e,n,a){return n=au(n).createElement(t),n[Rt]=a,n[ue]=e,qt(n,t,e),_t(n),n}function Ts(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var vo=null;function By(){var t=window.event;return t&&t.type==="popstate"?t===vo?!1:(vo=t,!0):(vo=null,!1)}var Tf=typeof setTimeout=="function"?setTimeout:void 0,ky=typeof clearTimeout=="function"?clearTimeout:void 0,Xm=typeof Promise=="function"?Promise:void 0,Qm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Tf,Hy=typeof queueMicrotask=="function"?queueMicrotask:typeof Xm<"u"?function(t){return Xm.resolve(null).then(t).catch(qy)}:Tf;function qy(t){setTimeout(function(){throw t})}function pa(t){return t==="head"}function Zm(t,e){var n=e,a=0;do{var l=n.nextSibling;if(t.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){t.removeChild(l),Gl(e);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")yo(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,yo(n);for(var i=n.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[du]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=u}}else n==="body"&&yo(t.ownerDocument.body);n=l}while(n);Gl(e)}function Wm(t,e){var n=t;t=0;do{var a=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=a}while(n)}function Gp(t,e,n){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,n!=null&&(t.style.viewTransitionClass=n),n=getComputedStyle(t),n.display==="inline"){if(e=t.getClientRects(),e.length===1)var a=1;else for(var l=a=0;l<e.length;l++){var i=e[l];0<i.width&&0<i.height&&a++}a===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+n.paddingTop,t.marginBottom="-"+n.paddingBottom)}}function Vp(t,e){t=t.style,e=e.style;var n=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(n=e.display,t.display=n==null||typeof n=="boolean"?"":n,n=e.margin,n!=null?t.margin=n:(n=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=n==null||typeof n=="boolean"?"":n,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Xp(t,e,n){return n=n.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=n.innerHeight&&t.left<=n.innerWidth}}function xs(t){var e=t.getBoundingClientRect(),n=getComputedStyle(t);return Xp(e,n,t)}function jy(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var n=getComputedStyle(t);return Xp(e,n,t)}function Ly(t){return t.documentElement.clientHeight}function Yy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Gy(t,e,n,a,l,i,u,c,r){var o=e.nodeType===9?e:e.ownerDocument;try{var s=o.startViewTransition({update:function(){var f=o.defaultView,v=f.navigation&&f.navigation.transition,b=o.fonts.status;a();var T=[];if(b==="loaded"&&(Ly(o),o.fonts.status==="loading"&&T.push(o.fonts.ready)),b=T.length,t!==null)for(var w=t.suspenseyImages,g=0,m=0;m<w.length;m++){var d=w[m];if(!d.complete){var y=d.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(g+=av(d),g>hc){T.length=b;break}d=new Promise(Yy.bind(d)),T.push(d)}}}if(0<T.length)return f=Promise.race([Promise.all(T),new Promise(function(A){return setTimeout(A,500)})]).then(l,l),(v?Promise.allSettled([v.finished,f]):f).then(i,i);if(l(),v)return v.finished.then(i,i);i()},types:n});o.__reactViewTransition=s;var p=[];return s.ready.then(function(){for(var f=o.documentElement.getAnimations({subtree:!0}),v=0;v<f.length;v++){var b=f[v],T=b.effect,w=T.pseudoElement;if(w!=null&&w.startsWith("::view-transition")){p.push(b),b=T.getKeyframes();for(var g=w=void 0,m=!0,d=0;d<b.length;d++){var y=b[d],A=y.width;if(w===void 0)w=A;else if(w!==A){m=!1;break}if(A=y.height,g===void 0)g=A;else if(g!==A){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&w!==void 0&&g!==void 0&&(T.setKeyframes(b),m=getComputedStyle(T.target,T.pseudoElement),m.width!==w||m.height!==g)&&(m=b[0],m.width=w,m.height=g,m=b[b.length-1],m.width=w,m.height=g,T.setKeyframes(b))}}u()},function(f){o.__reactViewTransition===s&&(o.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&r(f)}finally{a(),l(),u()}}),s.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();o.__reactViewTransition===s&&(o.__reactViewTransition=null),c()}),s}catch{return a(),l(),u(),null}}function Ea(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Ea.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:lt({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Ea.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,n=t.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var i=n[l].effect;i!==null&&i.target===t&&i.pseudoElement===e&&a.push(n[l])}return a};Ea.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Qp(t){return{name:t,group:new Ea("group",t),imagePair:new Ea("image-pair",t),old:new Ea("old",t),new:new Ea("new",t)}}function be(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}be.prototype.addEventListener=function(t,e,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Zp(i,t,e,n)===-1){var u=this,c=e;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(r){u.removeEventListener(t,e,n),typeof e=="function"?e.call(this,r):e.handleEvent(r)}),a!==null&&(l=u.removeEventListener.bind(u,t,e,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=ql(n),i.push({type:t,listener:e,optionsOrUseCapture:n,attachedListener:c,cleanup:l}),ie(this._fragmentFiber.child,!1,Vy,t,c,a)}this._eventListeners=i}};function Vy(t,e,n,a){return wt(t).addEventListener(e,n,a),!1}be.prototype.removeEventListener=function(t,e,n){var a=this._eventListeners;if(a!==null&&(e=Zp(a,t,e,n),e!==-1)){var l=a[e];n=l.attachedListener;var i=l.cleanup;l=ql(l.optionsOrUseCapture),ie(this._fragmentFiber.child,!1,Xy,t,n,l),a.splice(e,1),i!==null&&i()}};function Xy(t,e,n,a){return wt(t).removeEventListener(e,n,a),!1}function ql(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Km(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Zp(t,e,n,a){if(t.length===0)return-1;a=Km(a);for(var l=0;l<t.length;l++){var i=t[l];if(i.type===e&&i.listener===n&&Km(i.optionsOrUseCapture)===a)return l}return-1}be.prototype.dispatchEvent=function(t){var e=Ya(this._fragmentFiber);if(e===null)return!0;e=wt(e);var n=this._eventListeners;if(n!==null&&0<n.length||!t.bubbles){var a=e.nodeType===9?e.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var i=n[l];a.addEventListener(i.type,i.attachedListener,ql(i.optionsOrUseCapture))}if(e.appendChild(a),t=a.dispatchEvent(t),n)for(l=0;l<n.length;l++)i=n[l],a.removeEventListener(i.type,i.attachedListener,ql(i.optionsOrUseCapture));return e.removeChild(a),t}return e.dispatchEvent(t)};be.prototype.focus=function(t){ie(this._fragmentFiber.child,!0,Wp,t,void 0,void 0)};function Wp(t,e){return t.tag===6?!1:(t=wt(t),a2(t,e))}be.prototype.focusLast=function(t){var e=[];ie(this._fragmentFiber.child,!0,xf,e,void 0,void 0);for(var n=e.length-1;0<=n&&!Wp(e[n],t);n--);};function xf(t,e){return e.push(t),!1}be.prototype.blur=function(){var t=Ya(this._fragmentFiber);t!==null&&(t=wt(t),t=au(t).activeElement,t!==null&&ie(this._fragmentFiber.child,!1,Qy,t,void 0,void 0))};function Qy(t,e){return t.tag===6?!1:(t=wt(t),t===e||t.contains(e)?(e.blur(),!0):!1)}be.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),ie(this._fragmentFiber.child,!1,Zy,t,void 0,void 0)};function Zy(t,e){return t.tag===6||(t=wt(t),e.observe(t)),!1}be.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),ie(this._fragmentFiber.child,!1,Wy,t,void 0,void 0);for(var n=e=0;n<Ye.length;n++){var a=Ye[n];a.fragmentInstance===this&&a.observer===t?t.unobserve(a.instance):Ye[e++]=a}Ye.length=e}};function Wy(t,e){return t.tag===6||(t=wt(t),e.unobserve(t)),!1}var Ye=[],go=!1;function Ky(t,e,n){Ye.push({fragmentInstance:t,observer:e,instance:n}),go||(go=!0,l2(function(){go=!1;var a=Ye;Ye=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}be.prototype.getClientRects=function(){var t=[];return ie(this._fragmentFiber.child,!1,Jy,t,void 0,void 0),t};function Jy(t,e){if(t.tag===6){t=t.stateNode;var n=t.ownerDocument.createRange();n.selectNodeContents(t),e.push.apply(e,n.getClientRects())}else t=wt(t),e.push.apply(e,t.getClientRects());return!1}be.prototype.getRootNode=function(t){var e=Ya(this._fragmentFiber);return e===null?this:wt(e).getRootNode(t)};be.prototype.compareDocumentPosition=function(t){var e=Ya(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ie(this._fragmentFiber.child,!1,xf,n,void 0,void 0);var a=wt(e);if(n.length===0){if(n=a,Ed(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(n=e)}e=this._fragmentFiber;var l=a=n.compareDocumentPosition(t);return n===t?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v0(e)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=wt(n).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=wt(n[0]),l=wt(n[n.length-1]);var i=Ed(this._fragmentFiber)?e.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=e.compareDocumentPosition(t),c=l.compareDocumentPosition(t),r=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,e=a&&e===t||i&&l===t||r||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&e===t||!i&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Fy(e,this._fragmentFiber,n[0],n[n.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Fy(t,e,n,a,l){var i=wa(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)t:{for(;i!==null;){if(i.tag===7&&(i===e||i.alternate===e)){n=!0;break t}i=i.return}n=!1}return n}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;t:{for(i=e,e=Ya(e);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==e&&i.alternate!==e)){i=!0;break t}i=i.return}i=!1}return i}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!i)&&!(e=i===n)&&(e=So(n,i,Od),e===null?e=!1:(ie(e,!0,wg,i,n),i=ol,ol=null,e=i!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!i)&&!(e=i===a)&&(e=So(a,i,Od),e===null?e=!1:(ie(e,!0,Eg,i,a),i=ol,bo=ol=null,e=i!==null)),e):!1}function Jm(t,e){var n=t.ownerDocument.createRange();n.selectNodeContents(t),t=n.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}be.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(S(566));var e=[];ie(this._fragmentFiber.child,!1,xf,e,void 0,void 0);var n=t!==!1;if(e.length===0){var a=v0(this._fragmentFiber);if(a=n?a[1]||a[0]||Ya(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){t=wt(a),Jm(t,n);return}if(a=wt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(t);return}a.scrollIntoView(t)}}for(a=n?e.length-1:0;a!==(n?-1:e.length);){var l=e[a];l.tag===6?(l=wt(l),Jm(l,n)):wt(l).scrollIntoView(t),a+=n?-1:1}};function Py(t,e){return t=wt(t),Kp(t,e),!1}function Kp(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function Jp(t,e){var n=e._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];t.addEventListener(l.type,l.attachedListener,ql(l.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(i){for(var u=0,c=0;c<Ye.length;c++){var r=Ye[c];(r.fragmentInstance!==e||r.observer!==i||r.instance!==t)&&(Ye[u++]=r)}Ye.length=u,i.observe(t)}),Kp(t,e))}function $y(t,e){var n=e._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];t.removeEventListener(l.type,l.attachedListener,ql(l.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?Ky(e,i,t):i.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function As(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":As(n),Zc(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function t2(t,e,n,a){for(;t.nodeType===1;){var l=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[du])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=_e(t.nextSibling),t===null)break}return null}function e2(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_e(t.nextSibling),t===null))return null;return t}function Fp(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=_e(t.nextSibling),t===null))return null;return t}function Ns(t){return t.data==="$?"||t.data==="$~"}function Af(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function n2(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var a=function(){e(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function _e(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var zs=null;function Fm(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return _e(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Pm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function a2(t,e){function n(){a=!0}if(t.ownerDocument.activeElement===t)return!0;var a=!1;try{t.ownerDocument.addEventListener("focus",n,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",n,!0)}return a}function l2(t){Qm(function(){Qm(function(e){return t(e)})})}function Pp(t,e,n){switch(e=au(n),t){case"html":if(t=e.documentElement,!t)throw Error(S(452));return t;case"head":if(t=e.head,!t)throw Error(S(453));return t;case"body":if(t=e.body,!t)throw Error(S(454));return t;default:throw Error(S(451))}}function $p(t,e,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&tt(t,e,a,null,My,l)}n.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===an&&(t.onclick=null),Zc(t)}function yo(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Zc(t)}var Me=new Map,$m=new Set;function lu(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var _n=W.d;W.d={f:i2,r:u2,D:c2,C:r2,L:o2,m:s2,X:d2,S:f2,M:m2};function i2(){var t=_n.f(),e=cr();return t||e}function u2(t){var e=Xl(t);e!==null&&e.tag===5&&e.type==="form"?kh(e):_n.r(t)}var Kl=typeof document>"u"?null:document;function tv(t,e,n){var a=Kl;if(a&&typeof e=="string"&&e){var l=Oe(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),$m.has(l)||($m.add(l),t={rel:t,crossOrigin:n,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),qt(e,"link",t),_t(e),a.head.appendChild(e)))}}function c2(t){_n.D(t),tv("dns-prefetch",t,null)}function r2(t,e){_n.C(t,e),tv("preconnect",t,e)}function o2(t,e,n){_n.L(t,e,n);var a=Kl;if(a&&t&&e){var l='link[rel="preload"][as="'+Oe(e)+'"]';e==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Oe(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Oe(n.imageSizes)+'"]')):l+='[href="'+Oe(t)+'"]';var i=l;switch(e){case"style":i=jl(t);break;case"script":i=Jl(t)}if(!(Me.has(i)||(t=lt({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Me.set(i,t),a.querySelector(l)!==null||e==="style"&&a.querySelector(yu(i))||e==="script"&&a.querySelector(bu(i))))){var u=a.createElement("link");qt(u,"link",t),e==="style"&&(u[Uc]=!0,u.onload=u.onerror=function(){O0(u)}),_t(u),a.head.appendChild(u)}}}function s2(t,e){_n.m(t,e);var n=Kl;if(n&&t){var a=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Oe(a)+'"][href="'+Oe(t)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Jl(t)}if(!Me.has(i)&&(t=lt({rel:"modulepreload",href:t},e),Me.set(i,t),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(bu(i)))return}a=n.createElement("link"),qt(a,"link",t),_t(a),n.head.appendChild(a)}}}function f2(t,e,n){_n.S(t,e,n);var a=Kl;if(a&&t){var l=Ul(a).hoistableStyles,i=jl(t);e=e||"default";var u=l.get(i);if(!u){var c={loading:0,preload:null};if(u=a.querySelector(yu(i)))c.loading=5;else{t=lt({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Me.get(i))&&Nf(t,n);var r=u=a.createElement("link");_t(r),qt(r,"link",t),r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),r.addEventListener("load",function(){c.loading|=1}),r.addEventListener("error",function(){c.loading|=2}),c.loading|=4,dc(u,e,a)}u={type:"stylesheet",instance:u,count:1,state:c},l.set(i,u)}}}function d2(t,e){_n.X(t,e);var n=Kl;if(n&&t){var a=Ul(n).hoistableScripts,l=Jl(t),i=a.get(l);i||(i=n.querySelector(bu(l)),i||(t=lt({src:t,async:!0},e),(e=Me.get(l))&&zf(t,e),i=n.createElement("script"),_t(i),qt(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function m2(t,e){_n.M(t,e);var n=Kl;if(n&&t){var a=Ul(n).hoistableScripts,l=Jl(t),i=a.get(l);i||(i=n.querySelector(bu(l)),i||(t=lt({src:t,async:!0,type:"module"},e),(e=Me.get(l))&&zf(t,e),i=n.createElement("script"),_t(i),qt(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function t0(t,e,n,a){var l=(l=$n.current)?lu(l):null;if(!l)throw Error(S(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=jl(n.href),e=Ul(l).hoistableStyles,a=e.get(n),a||(a={type:"style",instance:null,count:0,state:null},e.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=jl(n.href);var i=Ul(l).hoistableStyles,u=i.get(t);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=l.querySelector(yu(t)))?i._p||(u.instance=i,u.state.loading=5):(i=Me.get(t),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Me.set(t,i)),h2(l,t,i,u.state))),e&&a===null)throw Error(S(528,""));return u}if(e&&a!==null)throw Error(S(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(n=Jl(n),e=Ul(l).hoistableScripts,a=e.get(n),a||(a={type:"script",instance:null,count:0,state:null},e.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(S(444,t))}}function jl(t){return'href="'+Oe(t)+'"'}function yu(t){return'link[rel="stylesheet"]['+t+"]"}function ev(t){return lt({},t,{"data-precedence":t.precedence,precedence:null})}function h2(t,e,n,a){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Uc]!==!0){a.loading=1;return}}else e=t.createElement("link"),e[Uc]=!0,e.onload=e.onerror=O0.bind(null,e),qt(e,"link",n),_t(e),t.head.appendChild(e);a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function Jl(t){return'[src="'+Oe(t)+'"]'}function bu(t){return"script[async]"+t}function e0(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+Oe(n.href)+'"]');if(a)return e.instance=a,_t(a),a;var l=lt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),_t(a),qt(a,"style",l),dc(a,n.precedence,t),e.instance=a;case"stylesheet":l=jl(n.href);var i=t.querySelector(yu(l));if(i)return e.state.loading|=4,e.instance=i,_t(i),i;a=ev(n),(l=Me.get(l))&&Nf(a,l),i=(t.ownerDocument||t).createElement("link"),_t(i);var u=i;return u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),qt(i,"link",a),e.state.loading|=4,dc(i,n.precedence,t),e.instance=i;case"script":return i=Jl(n.src),(l=t.querySelector(bu(i)))?(e.instance=l,_t(l),l):(a=n,(l=Me.get(i))&&(a=lt({},n),zf(a,l)),t=t.ownerDocument||t,l=t.createElement("script"),_t(l),qt(l,"link",a),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(S(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,dc(a,n.precedence,t));return e.instance}function dc(t,e,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===e)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Nf(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function zf(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var mc=null;function n0(t,e,n){if(mc===null){var a=new Map,l=mc=new Map;l.set(n,a)}else l=mc,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(t))return a;for(a.set(t,null),n=n.getElementsByTagName(t),l=0;l<n.length;l++){var i=n[l];if(!(i[du]||i[Rt]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=t+u;var c=a.get(u);c?c.push(i):a.set(u,[i])}}return a}function ws(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function p2(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function a0(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function nv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function av(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function l0(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=av(e),t.suspenseyImages.push(e)),t=y2.bind(t),e.decode().then(t,t))}function v2(t,e,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=jl(a.href),i=e.querySelector(yu(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=iu.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=i,_t(i);return}i=e.ownerDocument||e,a=ev(a),(l=Me.get(l))&&Nf(a,l),i=i.createElement("link"),_t(i);var u=i;u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),qt(i,"link",a),n.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=iu.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var hc=0;function g2(t,e){return t.stylesheets&&t.count===0&&pc(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var a=setTimeout(function(){if(t.stylesheets&&pc(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&hc===0&&(hc=62500*Ry());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&pc(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>hc?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function lv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)pc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function iu(){this.count--,lv(this)}function y2(){this.imgCount--,lv(this)}var Vc=null;function pc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Vc=new Map,e.forEach(b2,t),Vc=null,iu.call(t))}function b2(t,e){if(!(e.state.loading&4)){var n=Vc.get(t);if(n)var a=n.get(null);else{n=new Map,Vc.set(t,n);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),a=u)}a&&n.set(null,a)}l=e.instance,u=l.getAttribute("data-precedence"),i=n.get(u)||a,i===a&&n.set(null,l),n.set(u,l),this.count++,a=iu.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Ll={$$typeof:nn,Provider:null,Consumer:null,_currentValue:Oa,_currentValue2:Oa,_threadCount:0};function S2(t,e,n,a,l,i,u,c,r){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xr(0),this.hiddenUpdates=Xr(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.transitionTypes=null,this.incompleteTransitions=new Map}function iv(t,e,n,a,l,i,u,c,r,o,s,p){return t=new S2(t,e,n,u,r,o,s,p,c),e=1,i===!0&&(e|=24),i=ae(3,null,null,e),t.current=i,i.stateNode=t,e=Xs(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:e},Ws(i),t}function uv(t){return t?(t=gl,t):gl}function cv(t,e,n,a,l,i){l=uv(l),a.context===null?a.context=l:a.pendingContext=l,a=ea(e),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=na(t,a,e),n!==null&&(le(n,t,e),ki(n,t,e))}function i0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function wf(t,e){i0(t,e),(t=t.alternate)&&i0(t,e)}function rv(t){if(t.tag===13||t.tag===31){var e=Xa(t,67108864);e!==null&&le(e,t,67108864),wf(t,67108864)}}function u0(t){if(t.tag===13||t.tag===31){var e=ge();e=Ms(e);var n=Xa(t,e);n!==null&&le(n,t,e),wf(t,e)}}var Yl=!0;function U2(t,e,n,a){var l=I.T;I.T=null;var i=W.p;try{W.p=2,Ef(t,e,n,a)}finally{W.p=i,I.T=l}}function T2(t,e,n,a){var l=I.T;I.T=null;var i=W.p;try{W.p=8,Ef(t,e,n,a)}finally{W.p=i,I.T=l}}function Ef(t,e,n,a){if(Yl){var l=Es(a);if(l===null)po(t,e,a,Xc,n),c0(t,a);else if(A2(l,t,e,n,a))a.stopPropagation();else if(c0(t,a),e&4&&-1<x2.indexOf(t)){for(;l!==null;){var i=Xl(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Aa(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var r=1<<31-ve(u);c.entanglements[1]|=r,u&=~r}fn(i),(Z&6)===0&&(qc=he()+500,gu(0,!1))}}break;case 31:case 13:c=Xa(i,2),c!==null&&le(c,i,2),cr(),wf(i,2)}if(i=Es(a),i===null&&po(t,e,a,Xc,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else po(t,e,a,null,n)}}function Es(t){return t=Bs(t),Of(t)}var Xc=null;function Of(t){if(Xc=null,t=wa(t),t!==null){var e=ru(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=m0(e),t!==null)return t;t=null}else if(n===31){if(t=h0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Xc=t,null}function ov(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(kg()){case S0:return 2;case U0:return 8;case Sc:case Hg:return 32;case T0:return 268435456;default:return 32}default:return 32}}var Os=!1,ua=null,ca=null,ra=null,uu=new Map,cu=new Map,Qn=[],x2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function c0(t,e){switch(t){case"focusin":case"focusout":ua=null;break;case"dragenter":case"dragleave":ca=null;break;case"mouseover":case"mouseout":ra=null;break;case"pointerover":case"pointerout":uu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":cu.delete(e.pointerId)}}function zi(t,e,n,a,l,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},e!==null&&(e=Xl(e),e!==null&&rv(e)),t):(t.eventSystemFlags|=a,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function A2(t,e,n,a,l){switch(e){case"focusin":return ua=zi(ua,t,e,n,a,l),!0;case"dragenter":return ca=zi(ca,t,e,n,a,l),!0;case"mouseover":return ra=zi(ra,t,e,n,a,l),!0;case"pointerover":var i=l.pointerId;return uu.set(i,zi(uu.get(i)||null,t,e,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,cu.set(i,zi(cu.get(i)||null,t,e,n,a,l)),!0}return!1}function sv(t){var e=wa(t.target);if(e!==null){var n=ru(e);if(n!==null){if(e=n.tag,e===13){if(e=m0(n),e!==null){t.blockedOn=e,Md(t.priority,function(){u0(n)});return}}else if(e===31){if(e=h0(n),e!==null){t.blockedOn=e,Md(t.priority,function(){u0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function vc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Es(t.nativeEvent);if(n===null){n=t.nativeEvent;var a=new n.constructor(n.type,n);_o=a,n.target.dispatchEvent(a),_o=null}else return e=Xl(n),e!==null&&rv(e),t.blockedOn=n,!1;e.shift()}return!0}function r0(t,e,n){vc(t)&&n.delete(e)}function N2(){Os=!1,ua!==null&&vc(ua)&&(ua=null),ca!==null&&vc(ca)&&(ca=null),ra!==null&&vc(ra)&&(ra=null),uu.forEach(r0),cu.forEach(r0)}function Ju(t,e){t.blockedOn===e&&(t.blockedOn=null,Os||(Os=!0,Et.unstable_scheduleCallback(Et.unstable_NormalPriority,N2)))}var Fu=null;function o0(t){Fu!==t&&(Fu=t,Et.unstable_scheduleCallback(Et.unstable_NormalPriority,function(){Fu===t&&(Fu=null);for(var e=0;e<t.length;e+=3){var n=t[e],a=t[e+1],l=t[e+2];if(typeof a!="function"){if(Of(a||n)===null)continue;break}var i=Xl(n);i!==null&&(t.splice(e,3),e-=3,Wo(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function Gl(t){function e(r){return Ju(r,t)}ua!==null&&Ju(ua,t),ca!==null&&Ju(ca,t),ra!==null&&Ju(ra,t),uu.forEach(e),cu.forEach(e);for(var n=0;n<Qn.length;n++){var a=Qn[n];a.blockedOn===t&&(a.blockedOn=null)}for(;0<Qn.length&&(n=Qn[0],n.blockedOn===null);)sv(n),n.blockedOn===null&&Qn.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],u=l[ue]||null;if(typeof i=="function")u||o0(n);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[ue]||null)c=u.formAction;else if(Of(l)!==null)continue}else c=u.action;typeof c=="function"?n[a+1]=c:(n.splice(a,3),a-=3),o0(n)}}}function fv(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Cf(t){this._internalRoot=t}sr.prototype.render=Cf.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(S(409));var n=e.current,a=ge();cv(n,a,t,e,null,null)};sr.prototype.unmount=Cf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;cv(t.current,2,null,t,null,null),cr(),e[Vl]=null}};function sr(t){this._internalRoot=t}sr.prototype.unstable_scheduleHydration=function(t){if(t){var e=E0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Qn.length&&e!==0&&e<Qn[n].priority;n++);Qn.splice(n,0,t),n===0&&sv(t)}};var s0=f0.version;if(s0!=="19.3.1")throw Error(S(527,s0,"19.3.1"));W.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(S(188)):(t=Object.keys(t).join(","),Error(S(268,t)));return t=zg(e),t=t!==null?p0(t):null,t=t===null?null:t.stateNode,t};var z2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(wi=__REACT_DEVTOOLS_GLOBAL_HOOK__,!wi.isDisabled&&wi.supportsFiber))try{ou=wi.inject(z2),pe=wi}catch{}var wi;fr.createRoot=function(t,e){if(!d0(t))throw Error(S(299));var n=!1,a="",l=Xh,i=Qh,u=Zh;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=iv(t,1,!1,null,null,n,a,null,l,i,u,fv),t[Vl]=e.current,Uf(t),new Cf(e)};fr.hydrateRoot=function(t,e,n){if(!d0(t))throw Error(S(299));var a=!1,l="",i=Xh,u=Qh,c=Zh,r=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(r=n.formState)),e=iv(t,1,!0,e,n??null,a,l,r,i,u,c,fv),e.context=uv(null),n=e.current,a=ge(),a=Ms(a),l=ea(a),l.callback=null,na(n,l,a),n=a,e.current.lanes=n,fu(e,n),fn(e),t[Vl]=e.current,Uf(t),new sr(e)};fr.version="19.3.1"});var pv=Ze((Gb,hv)=>{"use strict";function mv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mv)}catch(t){console.error(t)}}mv(),hv.exports=dv()});var J=Te(Bn());var tl={};Pv(tl,{AdminPanel:()=>q,Alert:()=>ii,Avatar:()=>fi,Badge:()=>vn,Breadcrumbs:()=>ni,Button:()=>B,Calendar:()=>hi,Card:()=>Ke,Chart:()=>si,Confirmation:()=>ci,Dashboard:()=>ei,DonutChart:()=>di,Drawer:()=>Cr,FileUpload:()=>Pa,Form:()=>Zt,FormBuilder:()=>gi,Icon:()=>We,Kanban:()=>pi,MediaManager:()=>vi,Modal:()=>li,Navbar:()=>ya,Notification:()=>ui,Pagination:()=>Fa,Repeater:()=>ri,RichTextEditor:()=>oi,SchemaFields:()=>Ua,Select:()=>kn,Sidebar:()=>ba,Spark:()=>$a,StatCard:()=>Sa,Table:()=>mi,Tabs:()=>ai,TextArea:()=>_r,TextInput:()=>re,VirtualList:()=>$l,Widget:()=>P,usePanel:()=>Hn,useResource:()=>Pl});var Tt=Te(Bn(),1),ct=Te(Bn(),1),U=Te(ga(),1),xe=Te(Bn(),1),C=Te(ga(),1);function Pl(t,{revision:e=0,delay:n=0}={}){let[a,l]=(0,Tt.useState)(0),[i,u]=(0,Tt.useState)({}),c=JSON.stringify([t,e,a]);(0,Tt.useEffect)(()=>{if(!t)return;let o=new AbortController,s=setTimeout(async()=>{try{let p=await fetch(t,{signal:o.signal});if(!p.ok)throw Error("Resource request failed ("+p.status+")");let f=await p.json();o.signal.aborted||u({key:c,data:f})}catch(p){o.signal.aborted||u({key:c,error:p})}},n);return()=>{clearTimeout(s),o.abort()}},[c,t,n]);let r=i.key===c;return{data:r?i.data:void 0,error:r?i.error:void 0,loading:!!t&&!r,refresh:()=>l(o=>o+1)}}function Fa({page:t,size:e,total:n,onChange:a,previous:l="Previous",next:i="Next",disabled:u=!1,compact:c=!1}){let r=Math.min(n,(t+1)*e);return c?(0,Tt.createElement)("div",{className:"pages"},(n?t*e+1:0)+"\u2013"+r+" of "+n+" ",(0,Tt.createElement)("button",{type:"button",className:"btn",title:"Previous page",disabled:t<=0,onClick:()=>a(t-1)},l),(0,Tt.createElement)("button",{type:"button",className:"btn",title:"Next page",disabled:u||r>=n,onClick:()=>a(t+1)},i)):(0,Tt.createElement)("nav",{"aria-label":"Pagination"},(0,Tt.createElement)("button",{type:"button",disabled:t<=0,onClick:()=>a(t-1)},l),(0,Tt.createElement)("span",{"aria-live":"polite"},(n?t*e+1:0)+"\u2013"+r+" of "+n),(0,Tt.createElement)("button",{type:"button",disabled:u||r>=n,onClick:()=>a(t+1)},i))}function $l({items:t,height:e,rowHeight:n,renderRow:a,overscan:l=4,label:i="Records"}){let u=(0,Tt.useRef)(null),[c,r]=(0,Tt.useState)(0);if((0,Tt.useEffect)(()=>{u.current&&r(u.current.scrollTop)},[t.length,e,n]),!(e>0&&n>0))throw Error("Positive dimensions required");let o=Math.max(0,Math.floor(Math.min(c,Math.max(0,t.length*n-e))/n)-l);return(0,Tt.createElement)("div",{ref:u,role:"list","aria-label":i,tabIndex:0,onScroll:s=>r(s.currentTarget.scrollTop),style:{height:e,overflow:"auto"}},(0,Tt.createElement)("div",{style:{height:t.length*n,position:"relative"}},t.slice(o,o+Math.ceil(e/n)+2*l+1).map((s,p)=>{let f=p+o;return(0,Tt.createElement)("div",{key:f,role:"listitem","aria-setsize":t.length,"aria-posinset":f+1,style:{position:"absolute",top:f*n,height:n,width:"100%"}},a(s,f))})))}var ud=(0,ct.createContext)({}),He=(...t)=>t.filter(Boolean).join(" ");function Hn(){return(0,ct.useContext)(ud)}function We({name:t,fallback:e=null,...n}){let a=Hn().icons?.[t];return a?(0,U.jsx)(a,{...n}):e}function q({brand:t,theme:e="light",tokens:n={},icons:a={},classes:l={},density:i,sidebar:u,navbar:c,children:r,className:o,style:s,...p}){let[f,v]=(0,ct.useState)(!1),b=()=>v(!1);return(0,ct.useEffect)(()=>{if(!f)return;let T=w=>{w.key==="Escape"&&b()};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[f]),(0,U.jsx)(ud.Provider,{value:{brand:t,theme:e,tokens:n,icons:a,classes:l,closeMenu:b},children:(0,U.jsxs)("div",{...p,"data-panelkit":"",className:He("pk app",f&&"menu",e==="dark"&&"dark",i,o),style:{...Object.fromEntries(Object.entries(n).map(([T,w])=>["--"+T,w])),...s},children:[u&&f&&(0,U.jsx)("button",{type:"button","aria-label":"Close navigation",className:"veil",onClick:b}),u,c||u?(0,U.jsxs)("div",{className:"workspace",style:u?void 0:{marginLeft:0},children:[u&&(0,U.jsx)("button",{type:"button",className:"mobile pk-menu btn","aria-label":"Open navigation","aria-expanded":f,onClick:()=>v(!0),children:(0,U.jsx)(We,{name:"menu",fallback:"\u2630"})}),c,(0,U.jsx)("main",{children:r})]}):r]})})}function ti(t,e,n){function a({className:l,...i}){let{classes:u}=Hn();return ct.default.createElement(t,{...i,className:He(e,u?.[n],l)})}return a.displayName=n,a}var Ke=ti("section","box","Card"),P=ti("section","box pk-pad","Widget"),ei=ti("div","metrics","Dashboard"),ya=ti("header","","Navbar"),B=ti("button","btn","Button");function ba({items:t=[],active:e,onSelect:n,children:a,className:l,...i}){let{brand:u,classes:c,closeMenu:r}=Hn();return(0,U.jsxs)("aside",{...i,className:He(c?.Sidebar,l),children:[t.length>0&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("div",{className:"pk-pad",children:(0,U.jsx)("b",{children:u})}),(0,U.jsx)("nav",{children:t.map(({id:o,label:s,icon:p,badge:f})=>(0,U.jsxs)("button",{type:"button","aria-current":e===o?"page":void 0,className:e===o?"selected":"",onClick:()=>{r?.(),n?.(o)},children:[(0,U.jsx)(We,{name:o,fallback:p}),s,f!=null&&(0,U.jsx)("em",{children:f})]},o))})]}),a]})}function ni({items:t,separator:e=(0,U.jsx)(We,{name:"separator",fallback:"\u203A"}),children:n,...a}){return(0,U.jsx)("div",{"aria-label":"Breadcrumb",...a,className:He("breadcrumb",a.className),children:t?t.map((l,i)=>(0,U.jsxs)(ct.default.Fragment,{children:[i>0&&e,i===t.length-1?(0,U.jsx)("b",{"aria-current":"page",children:l}):l]},i)):n})}function ai({items:t,value:e,onChange:n,label:a="Sections",className:l,...i}){let u=(0,ct.useId)(),[c,r]=(0,ct.useState)(0),o=Math.max(0,t.findIndex(p=>p.id===(e??t[c]?.id)));function s(p){r(p),n?.(t[p].id)}return(0,U.jsxs)("div",{...i,className:He("pk-tabs",l),children:[(0,U.jsx)("div",{role:"tablist","aria-label":a,children:t.map((p,f)=>(0,U.jsx)("button",{type:"button",role:"tab",tabIndex:o===f?0:-1,"aria-selected":f===o,id:u+f,"aria-controls":u+"p"+f,onClick:()=>s(f),onKeyDown:v=>{let b={ArrowLeft:f-1,ArrowRight:f+1,Home:0,End:t.length-1}[v.key];typeof b=="number"&&(v.preventDefault(),b=(b+t.length)%t.length,s(b),v.currentTarget.parentElement.children[b].focus())},children:p.label},p.id))}),t.map((p,f)=>(0,U.jsx)("div",{role:"tabpanel",id:u+"p"+f,"aria-labelledby":u+f,hidden:f!==o,children:f===o&&p.content},p.id))]})}function Sa({label:t,title:e,value:n,icon:a,color:l="var(--accent)",data:i,children:u,trend:c,className:r,...o}){return(0,U.jsxs)(Ke,{...o,className:He("kpi",r),children:[(0,U.jsxs)("div",{className:"kname",children:[a&&(0,U.jsx)("span",{style:{color:l,background:"color-mix(in srgb,"+l+" 11%,transparent)"},children:a}),t??e]}),(0,U.jsx)("strong",{children:n}),c&&(0,U.jsx)("div",{className:"trend",children:c}),u,i?.length>0&&(0,U.jsx)($a,{data:i,color:l})]})}function li({open:t=!0,onClose:e,children:n,center:a=!0,className:l,...i}){let u=(0,ct.useRef)(null);return(0,ct.useEffect)(()=>{let c=u.current;if(t&&c)return c.showModal(),()=>c.close()},[t]),t?(0,U.jsx)("dialog",{"aria-label":"Dialog",...i,ref:u,className:He(a&&"center",l),onCancel:c=>{c.preventDefault(),e?.()},onClick:c=>{c.target===u.current&&e?.()},children:n}):null}function Cr(t){return(0,U.jsx)(li,{...t,center:!1})}function ii({children:t,...e}){return(0,U.jsx)("div",{role:"alert",...e,children:t})}function ui({onClose:t,children:e,duration:n=0,className:a,...l}){return(0,ct.useEffect)(()=>{if(n>0&&t){let i=setTimeout(t,n);return()=>clearTimeout(i)}},[n,t]),(0,U.jsxs)("div",{role:"status",...l,className:He("toast",a),children:[e,t&&(0,U.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:t,children:(0,U.jsx)(We,{name:"close",fallback:"\xD7"})})]})}function ci({onConfirm:t,onClose:e,title:n="Confirm",confirmLabel:a="Confirm",cancelLabel:l="Cancel",children:i,...u}){return(0,U.jsx)(li,{...u,"aria-label":n,onClose:e,children:(0,U.jsxs)("div",{className:"pk-pad",children:[(0,U.jsx)("h2",{children:n}),i,(0,U.jsxs)("div",{className:"pk-row",children:[(0,U.jsx)(B,{type:"button",onClick:e,children:l}),(0,U.jsx)(B,{type:"button",className:"primary",onClick:t,children:a})]})]})})}function Zt({onValues:t,onSubmit:e,heading:n,description:a,actions:l,children:i,...u}){return(0,U.jsxs)("form",{...u,onSubmit:c=>{t?(c.preventDefault(),t(new FormData(c.currentTarget),c)):e||c.preventDefault(),e?.(c)},children:[n&&(0,U.jsxs)("div",{className:"pk-form-heading",children:[(0,U.jsx)("h2",{children:n}),a&&(0,U.jsx)("p",{children:a})]}),i,l&&(0,U.jsx)("div",{className:"pk-form-actions",children:l})]})}function Dr(t){return function({label:n,options:a,children:l,error:i,wrapperClass:u,...c}){let r=(0,ct.useId)(),o=ct.default.createElement(t,{...c,"aria-label":c["aria-label"]??(typeof n=="string"?n:void 0),"aria-invalid":i?!0:void 0,"aria-describedby":i?r:c["aria-describedby"]},a?a.map(s=>(0,U.jsx)("option",{value:s.value??s,children:s.label??s},s.value??s)):l);return n?(0,U.jsxs)("label",{className:u,children:[n,o,i&&(0,U.jsx)("small",{role:"alert",id:r,children:i})]}):o}}var re=Dr("input"),kn=Dr("select"),_r=Dr("textarea");function Pa({maxBytes:t=1/0,onFiles:e,onError:n,onChange:a,...l}){return(0,U.jsx)(re,{...l,type:"file",onChange:i=>{let u=[...i.target.files];if(u.some(c=>c.size>t)){i.target.value="",n?.("File too large");return}e?.(u),a?.(i)}})}function ri({items:t,onChange:e,renderItem:n,createItem:a=()=>"",addLabel:l="Add row",min:i=0,max:u=1/0,...c}){return(0,U.jsxs)("div",{...c,children:[t.map((r,o)=>(0,U.jsxs)("div",{className:"pk-row",children:[n(r,s=>e(t.map((p,f)=>f===o?s:p)),o),(0,U.jsx)(B,{type:"button",disabled:t.length<=i,"aria-label":"Remove row "+(o+1),onClick:()=>e(t.filter((s,p)=>o!==p)),children:"\xD7"})]},r?.id??o)),(0,U.jsx)(B,{type:"button",disabled:t.length>=u,onClick:()=>e([...t,a()]),children:l})]})}function oi({value:t,onChange:e,label:n="Content",name:a,children:l,...i}){let u=(0,ct.useRef)();function c(r){let o=u.current,s=o.selectionStart,p=o.selectionEnd;e(t.slice(0,s)+r+t.slice(s,p)+r+t.slice(p)),requestAnimationFrame(()=>{o.focus(),o.setSelectionRange(s+r.length,p+r.length)})}return(0,U.jsxs)("div",{...i,children:[(0,U.jsx)("div",{role:"toolbar","aria-label":"Formatting",className:"pk-row",children:[["Bold","**"],["Italic","_"],["Code","`"]].map(([r,o])=>(0,U.jsx)(B,{type:"button",onClick:()=>c(o),children:r},r))}),(0,U.jsx)("textarea",{"aria-label":n,name:a,ref:u,value:t,onChange:r=>e(r.target.value)}),(0,U.jsx)("div",{style:{whiteSpace:"pre-wrap"},children:t.split(/(\*\*.+?\*\*|_.+?_|\x60.+?\x60)/g).map((r,o)=>o%2?ct.default.createElement(r[0]==="*"?"strong":r[0]==="_"?"em":"code",{key:o},r.slice(r[0]==="*"?2:1,r[0]==="*"?-2:-1)):r)}),l]})}function Or(t,e,n,a){let l=t.map((i,u)=>[u*e/Math.max(1,t.length-1),n-i*n/a]);return l.map(([i,u],c)=>{if(!c)return"M0 "+u;let[r,o]=l[c-1],s=(r+i)/2;return"C"+s+" "+o+" "+s+" "+u+" "+i+" "+u}).join(" ")}function $a({data:t,color:e="var(--accent)"}){let n=(0,ct.useId)().replaceAll(":",""),a=Or(t,100,38,Math.max(1,...t));return(0,U.jsxs)("svg",{className:"spark",viewBox:"-2 -3 104 46",preserveAspectRatio:"none",children:[(0,U.jsx)("defs",{children:(0,U.jsxs)("linearGradient",{id:"spark"+n,x2:"0",y2:"1",children:[(0,U.jsx)("stop",{stopColor:e,stopOpacity:".21"}),(0,U.jsx)("stop",{offset:"1",stopColor:e,stopOpacity:"0"})]})}),(0,U.jsx)("path",{d:a+"V42H0Z",fill:"url(#spark"+n+")"}),(0,U.jsx)("path",{d:a,fill:"none",stroke:e,strokeWidth:"2.4",strokeLinecap:"round"})]})}function si({data:t,prior:e=[],labels:n=[],type:a="area",title:l="Overview",format:i=String,axis:u=i,compareLabel:c="Compare",currentLabel:r="Current period",previousLabel:o="Previous period",checkIcon:s,className:p="",...f}){let v=t.length,b=a.toLowerCase(),T=(0,ct.useId)().replaceAll(":",""),w=e.length===v&&v>0,g=H=>n[H]??H+1,[m,d]=(0,ct.useState)(null),[y,A]=(0,ct.useState)(!0),O=w&&y,N=Math.max(...t,...O?e:[],1),z=10**Math.floor(Math.log10(N/4)),_=Math.ceil(N/4/z)*z,M=_*4,pt=H=>100*H/Math.max(v-1,1),ft=H=>100-H*100/M,Ie=Or(t,640,200,M);return(0,U.jsxs)(Ke,{...f,className:"revenue "+p,children:[(0,U.jsxs)("div",{className:"boxhead",children:[(0,U.jsx)("h2",{children:l}),w&&(0,U.jsxs)("button",{type:"button","aria-pressed":O,className:"compare "+(O?"on":""),onClick:()=>A(!O),children:[(0,U.jsx)("span",{"aria-hidden":"true",children:O&&(s??"\u2713")}),c]})]}),(0,U.jsxs)("div",{className:"key",children:[(0,U.jsxs)("span",{children:[(0,U.jsx)("i",{}),r]}),O&&(0,U.jsxs)("span",{children:[(0,U.jsx)("i",{}),o]})]}),(0,U.jsxs)("div",{className:"plot",tabIndex:0,onBlur:()=>d(null),onKeyDown:H=>{(H.key==="ArrowRight"||H.key==="ArrowLeft")&&(H.preventDefault(),d(it=>Math.min(v-1,Math.max(0,(it??-1)+(H.key==="ArrowRight"?1:-1)))))},onMouseLeave:()=>d(null),onPointerMove:H=>{let it=H.currentTarget.getBoundingClientRect();d(Math.min(v-1,Math.max(0,Math.round((H.clientX-it.left)/it.width*Math.max(v-1,1)))))},children:[[0,1,2,3,4].map(H=>(0,U.jsx)("div",{className:"axis",style:{top:H*25+"%"},children:(0,U.jsx)("span",{children:u(_*(4-H))})},H)),(0,U.jsxs)("svg",{viewBox:"0 0 640 200",preserveAspectRatio:"none",role:"img","aria-label":typeof l=="string"?l:"Chart",children:[(0,U.jsx)("defs",{children:(0,U.jsxs)("linearGradient",{id:T,x2:"0",y2:"1",children:[(0,U.jsx)("stop",{stopColor:"var(--accent)",stopOpacity:".25"}),(0,U.jsx)("stop",{offset:"1",stopColor:"var(--accent)",stopOpacity:".01"})]})}),b==="area"&&v>0&&(0,U.jsx)("path",{d:Ie+"V200H0Z",fill:"url(#"+T+")"}),O&&(0,U.jsx)("path",{d:Or(e,640,200,M),fill:"none",stroke:"var(--prior,#b9bfd2)",strokeDasharray:"5 5",strokeWidth:"2"}),b==="bar"?t.map((H,it)=>{let Ut=420/v;return(0,U.jsx)("rect",{x:640*it/Math.max(v-1,1)-Ut/2,y:200*(1-H/M),width:Ut,height:200*H/M,rx:"3",fill:"var(--accent)"},it)}):(0,U.jsx)("path",{d:Ie,fill:"none",stroke:"var(--accent)",strokeWidth:"3",strokeLinejoin:"round"})]}),Array.from({length:Math.min(7,v)},(H,it)=>Math.round(it*Math.max(v-1,1)/Math.max(1,Math.min(7,v)-1))).map((H,it)=>(0,U.jsx)("span",{className:"tick t"+it,style:{left:pt(H)+"%"},children:g(H)},H)),m!==null&&m<v&&(0,U.jsxs)("div",{className:"guide",style:{left:pt(m)+"%"},children:[(0,U.jsx)("i",{style:{top:ft(t[m])+"%"}}),(0,U.jsxs)("div",{className:"tooltip",style:{[m<v/2?"left":"right"]:10},children:[g(m),(0,U.jsx)("b",{children:i(t[m])}),O&&(0,U.jsxs)(U.Fragment,{children:[o," ",i(e[m])]})]})]})]})]})}function fi({name:t="",palette:e,className:n,style:a,...l}){let u=(e?.length?e:["#7250ad","#09796d","#3566b9","#c35629","#bd4877"])[(t.charCodeAt(0)||0)%5];return(0,U.jsx)("span",{...l,className:He("avatar",n),style:{color:u,background:"color-mix(in srgb,"+u+" 10%,transparent)",...a},children:t.split(" ").slice(0,2).map(c=>c[0]).join("").toUpperCase()})}function vn({value:t,children:e,className:n,...a}){return(0,U.jsx)("span",{...a,className:He("pill",t&&"p"+t,n),children:e??t})}function di({data:t,label:e,title:n,action:a,onSelect:l,className:i,...u}){let c=t.reduce((o,s)=>o+s.n,0),r=0;return(0,U.jsxs)(Ke,{...u,className:He("breakdown",i),children:[(0,U.jsxs)("div",{className:"boxhead",children:[(0,U.jsx)("h2",{children:n}),a]}),(0,U.jsxs)("div",{className:"ring",children:[(0,U.jsxs)("svg",{viewBox:"0 0 160 160","aria-label":"Distribution",role:"img",children:[(0,U.jsx)("circle",{cx:"80",cy:"80",r:"68",fill:"none",stroke:"var(--line)",strokeWidth:"18"}),t.map(o=>{let s=c?100*o.n/c:0,p=r;return r+=s,s>0&&(0,U.jsx)("circle",{cx:"80",cy:"80",r:"68",pathLength:"100",fill:"none",stroke:o.color,strokeWidth:"18",strokeDasharray:Math.max(.15,s-.65)+" 100",strokeDashoffset:-p,transform:"rotate(-90 80 80)"},o.name)})]}),(0,U.jsxs)("div",{children:[(0,U.jsx)("strong",{children:c}),e]})]}),(0,U.jsx)("div",{className:"legend",children:t.map(o=>(0,U.jsxs)("button",{type:"button",onClick:()=>l?.(o),children:[(0,U.jsx)("i",{style:{background:o.color}}),o.name,(0,U.jsx)("b",{children:o.n})]},o.name))})]})}var bg=t=>t.id;function mi({rows:t,columns:e,rowKey:n=bg,onRowClick:a,onSort:l,sortable:i=!1,searchable:u=!1,filters:c=[],stacked:r=!1,viewKey:o,exportable:s=!1,exportFilename:p="records.csv",paginated:f=!1,pageSize:v=10,bulkActions:b=[],empty:T="No records found",sortIcon:w,className:g="",...m}){let[d,y]=(0,xe.useState)(""),[A,O]=(0,xe.useState)({}),[N,z]=(0,xe.useState)(null),[_,M]=(0,xe.useState)(0),[pt,ft]=(0,xe.useState)([]),[Ie,H]=(0,xe.useState)("");(0,xe.useEffect)(()=>{if(y(""),O({}),z(null),M(0),ft([]),H(""),!!o)try{let E=JSON.parse(localStorage.getItem("panelkit.table."+o));if(E?.version!==1)return;typeof E.search=="string"&&y(E.search.slice(0,256)),E.filters&&typeof E.filters=="object"&&!Array.isArray(E.filters)&&O(Object.fromEntries(Object.entries(E.filters).filter(([R,Qe])=>c.some(Rn=>Rn.key===R)&&typeof Qe=="string"))),E.sort&&e.some(R=>(typeof R=="string"?R:R.key)===E.sort.key)&&[1,-1].includes(E.sort.d)&&z(E.sort)}catch{H("Saved view unavailable")}},[o]);function it(E=!1){try{E?(localStorage.removeItem("panelkit.table."+o),y(""),O({}),z(null),Be()):localStorage.setItem("panelkit.table."+o,JSON.stringify({version:1,search:d,filters:A,sort:N})),H(E?"View reset":"View saved")}catch{H("Browser storage unavailable")}}let Ut=e.map(E=>typeof E=="string"?{key:E,label:E}:E),dt=(E,R)=>R.value?R.value(E):E[R.key],gt=u||c.length?t.filter(E=>(!d||Ut.some(R=>String(dt(E,R)??"").toLowerCase().includes(d.toLowerCase())))&&c.every(R=>!A[R.key]||String(E[R.key])===A[R.key])):t;if(N&&!l){let E=Ut.find(R=>R.key===N.key);E&&(gt=[...gt].sort((R,Qe)=>String(dt(R,E)??"").localeCompare(String(dt(Qe,E)??""),void 0,{numeric:!0})*N.d))}let Re=gt.length,hn=Math.max(1,v),$t=Math.min(_,Math.max(0,Math.ceil(Re/hn)-1)),va=gt;f&&(gt=gt.slice($t*hn,$t*hn+hn));let Xe=gt.map(n),Gt=gt.filter(E=>pt.includes(n(E)));function Ot(){let E=ke=>{let pn=ke==null?"":String(ke);return/^[\s]*[=+@\-\t\r]/.test(pn)&&(pn="'"+pn),'"'+pn.replaceAll('"','""')+'"'},R=[Ut.map(ke=>E(typeof ke.label=="string"?ke.label:ke.key)).join(","),...va.map(ke=>Ut.map(pn=>E(dt(ke,pn))).join(","))].join(`\r
`),Qe=URL.createObjectURL(new Blob(["\uFEFF",R],{type:"text/csv;charset=utf-8"})),Rn=document.createElement("a");Rn.href=Qe,Rn.download=p.endsWith(".csv")?p:p+".csv",Rn.click(),setTimeout(()=>URL.revokeObjectURL(Qe),0)}function Be(){M(0),ft([])}return(0,C.jsxs)("div",{...m,className:"scroll "+g,children:[(u||s||o||c.length>0||b.length>0&&Gt.length>0)&&(0,C.jsxs)("div",{className:"pk-row filters",children:[u&&(0,C.jsx)(re,{type:"search","aria-label":"Search rows",placeholder:"Search\u2026",value:d,onChange:E=>{y(E.target.value),Be()}}),o&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(B,{type:"button",onClick:()=>it(),children:"Save view"}),(0,C.jsx)(B,{type:"button",onClick:()=>it(!0),children:"Reset view"}),(0,C.jsx)("span",{role:"status",children:Ie})]}),s&&(0,C.jsx)(B,{type:"button",onClick:Ot,children:"Export CSV"}),c.map(E=>(0,C.jsx)(kn,{"aria-label":E.label,value:A[E.key]??"",onChange:R=>{O({...A,[E.key]:R.target.value}),Be()},options:[{value:"",label:E.label},...E.options]},E.key)),b.map(E=>(0,C.jsxs)(B,{type:"button",disabled:!Gt.length,onClick:()=>{E.run(Gt),ft([])},children:[E.label," (",Gt.length,")"]},E.label))]}),(0,C.jsxs)("table",{className:r?"pk-stacked":void 0,children:[(0,C.jsx)("thead",{children:(0,C.jsxs)("tr",{children:[b.length>0&&(0,C.jsx)("th",{children:(0,C.jsx)("input",{"aria-label":"Select page",type:"checkbox",checked:!!Xe.length&&Gt.length===Xe.length,onChange:E=>ft(E.target.checked?Xe:[])})}),Ut.map(E=>(0,C.jsx)("th",{"aria-sort":N?.key===E.key?N.d===1?"ascending":"descending":void 0,children:(i||l)&&E.sortable!==!1?(0,C.jsxs)("button",{type:"button",onClick:()=>{let R=N?.key===E.key?-N.d:1;z({key:E.key,d:R}),Be(),l?.(E.key,R)},children:[E.label??E.key,w??(0,C.jsx)(We,{name:"sort",fallback:"\u2195"})]}):E.label??E.key},E.key))]})}),(0,C.jsx)("tbody",{children:gt.map(E=>(0,C.jsxs)("tr",{tabIndex:a?0:void 0,onClick:R=>{R.target.closest("input,button,a,select,textarea,label")||a?.(E)},onKeyDown:R=>{R.target===R.currentTarget&&R.key==="Enter"&&a?.(E)},children:[b.length>0&&(0,C.jsx)("td",{children:(0,C.jsx)("input",{type:"checkbox","aria-label":"Select "+n(E),checked:pt.includes(n(E)),onChange:R=>ft(R.target.checked?[...pt,n(E)]:pt.filter(Qe=>Qe!==n(E)))})}),Ut.map(R=>(0,C.jsxs)("td",{children:[r&&(0,C.jsx)("span",{"aria-hidden":"true",className:"pk-cell-label",children:typeof R.label=="string"?R.label:R.key}),R.render?R.render(E,dt(E,R)):dt(E,R)]},R.key))]},n(E)))})]}),!gt.length&&(0,C.jsx)("p",{className:"empty",children:T}),f&&(0,C.jsx)(Fa,{page:$t,total:Re,size:hn,onChange:E=>{M(E),ft([])}})]})}function hi({value:t,onChange:e,events:n=[],locale:a,renderDay:l,...i}){let[u,c]=(0,xe.useState)(()=>new Date(t?t+"T12:00:00":Date.now())),r=u.getFullYear(),o=u.getMonth(),s=new Date(r,o,1).getDay(),p=(v,b)=>v.toLocaleDateString(a,b),f=v=>c(new Date(r,o+v,1));return(0,C.jsxs)("div",{...i,children:[(0,C.jsxs)("div",{className:"pk-row",children:[(0,C.jsx)(B,{type:"button","aria-label":"Previous month",onClick:()=>f(-1),children:"\u2039"}),(0,C.jsx)("b",{"aria-live":"polite",children:p(u,{year:"numeric",month:"long"})}),(0,C.jsx)(B,{type:"button","aria-label":"Next month",onClick:()=>f(1),children:"\u203A"})]}),(0,C.jsxs)("div",{className:"pk-month",children:[Array.from({length:7},(v,b)=>(0,C.jsx)("b",{children:p(new Date(2023,0,1+b),{weekday:"short"})},b)),Array.from({length:new Date(r,o+1,0).getDate()},(v,b)=>{let T=[r,String(o+1).padStart(2,"0"),String(b+1).padStart(2,"0")].join("-"),w=n.filter(g=>g.date===T);return(0,C.jsx)("button",{type:"button",style:{gridColumn:b===0?s+1:void 0},"aria-label":T,"aria-pressed":T===t,onClick:()=>e(T),children:l?l(T,w):(0,C.jsxs)(C.Fragment,{children:[b+1,w.map((g,m)=>(0,C.jsx)("small",{children:g.title},m))]})},T)})]})]})}function cd(t,e){t.dataTransfer.setData("application/x-panelkit-index",String(e))}function rd(t,e,n){t.preventDefault();let a=t.dataTransfer.getData("application/x-panelkit-index");/^\d+$/.test(a)&&+a<e.length&&n(+a)}function pi({columns:t,items:e,onChange:n,renderItem:a=i=>i.title,...l}){let i=(u,c)=>n(e.map((r,o)=>o===u?{...r,column:c}:r));return(0,C.jsx)("div",{...l,className:"pk-board "+(l.className||""),children:t.map(u=>(0,C.jsxs)("section",{onDragOver:c=>c.preventDefault(),onDrop:c=>rd(c,e,r=>i(r,u.id)),children:[(0,C.jsx)("h3",{children:u.label}),e.map((c,r)=>c.column===u.id&&(0,C.jsxs)("article",{draggable:!0,onDragStart:o=>cd(o,r),children:[a(c),(0,C.jsx)(kn,{"aria-label":"Move "+c.title,value:u.id,onChange:o=>i(r,o.target.value),options:t.map(o=>({value:o.id,label:o.label}))})]},c.id))]},u.id))})}function vi({items:t,onUpload:e,onRemove:n,onSelect:a,renderItem:l,...i}){return(0,C.jsxs)("div",{...i,children:[e&&(0,C.jsx)(Pa,{multiple:!0,accept:"image/*",label:"Upload media",onFiles:e}),(0,C.jsx)("div",{className:"pk-gallery",children:t.map(u=>(0,C.jsxs)("article",{children:[(0,C.jsx)("button",{type:"button",onClick:()=>a?.(u),children:l?l(u):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("img",{loading:"lazy",src:u.src,alt:u.name}),u.name]})}),n&&(0,C.jsx)(B,{type:"button","aria-label":"Remove "+u.name,onClick:()=>n(u),children:"Remove"})]},u.id))})]})}function gi({fields:t,onChange:e,types:n=["text","number","date","email","textarea","select"],...a}){function l(u,c){e(t.map((r,o)=>u===o?{...r,...c}:r))}function i(u,c){let r=t.slice();r.splice(c,0,...r.splice(u,1)),e(r)}return(0,C.jsxs)("div",{...a,children:[t.map((u,c)=>(0,C.jsxs)("div",{className:"pk-row",draggable:!0,onDragStart:r=>cd(r,c),onDragOver:r=>r.preventDefault(),onDrop:r=>rd(r,t,o=>i(o,c)),children:[(0,C.jsx)(re,{"aria-label":"Field label",value:u.label,onChange:r=>l(c,{label:r.target.value})}),(0,C.jsx)(kn,{"aria-label":"Field type",options:n,value:u.type,onChange:r=>l(c,{type:r.target.value})}),u.type==="select"&&(0,C.jsx)(re,{"aria-label":"Comma separated options",value:u.options?.join(",")??"",onChange:r=>l(c,{options:r.target.value.split(",")})}),(0,C.jsxs)("label",{children:[(0,C.jsx)("input",{type:"checkbox",checked:!!u.required,onChange:r=>l(c,{required:r.target.checked})}),"Required"]}),(0,C.jsx)(B,{type:"button",disabled:!c,"aria-label":"Move up",onClick:()=>i(c,c-1),children:"\u2191"}),(0,C.jsx)(B,{type:"button",disabled:c===t.length-1,"aria-label":"Move down",onClick:()=>i(c,c+1),children:"\u2193"}),(0,C.jsx)(B,{type:"button",onClick:()=>e(t.filter(r=>r!==u)),children:"Remove"})]},u.id)),(0,C.jsx)(B,{type:"button",className:"primary",onClick:()=>e([...t,{type:n[0],id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-"),label:"New field"}]),children:"Add field"})]})}function Ua({fields:t,renderField:e,...n}){return(0,C.jsx)("div",{...n,className:"fields "+(n.className||""),children:t.map(a=>{let l=a.type==="select"?kn:a.type==="textarea"?"textarea":re;return(0,C.jsx)(xe.default.Fragment,{children:e?.(a)??(0,C.jsxs)("label",{children:[a.label,(0,C.jsx)(l,{"aria-label":a.label,name:a.id,required:a.required,...l===kn?{options:a.options??[]}:l===re?{type:a.type}:{}})]})},a.id)})})}var qv=Te(pv());var dn=Te(Bn(),1);var x=Te(ga(),1);function Df(t){return typeof t=="string"&&t.startsWith("/")&&!t.startsWith("//")&&new URL(t,location.origin).origin===location.origin}function w2({p:t}){let[e,n]=(0,dn.useState)(!1),a=Df(t.url)?t.url:"data:application/json,"+encodeURIComponent(t.simulateError?"invalid":JSON.stringify(t.data??[])),{loading:l,error:i,data:u,refresh:c}=Pl(e?null:a,{delay:t.delay});return(0,x.jsxs)(P,{children:[(0,x.jsx)("output",{children:e?"Paused":l?"Loading\u2026":i?"Could not load resource":JSON.stringify(u)}),(0,x.jsxs)("div",{className:"pk-row",children:[(0,x.jsx)(B,{onClick:c,children:"Refresh"}),(0,x.jsx)(B,{onClick:()=>n(!e),children:e?"Resume":"Pause"})]})]})}function E2({kind:t,p:e}){let n=tl[t],[a,l]=(0,dn.useState)(e.initial??e.value??"");return(0,x.jsx)(n,{label:e.label,name:e.name,value:a,onChange:i=>l(i.target.value),type:t==="TextInput"?e.type:void 0,options:t==="Select"?e.options:void 0,rows:t==="TextArea"?e.rows:void 0,placeholder:e.placeholder,disabled:e.disabled,maxLength:e.maxLength,required:e.required})}function O2({p:t}){let[e,n]=(0,dn.useState)(t.items??[]),[a,l]=(0,dn.useState)("");function i(u){for(let c of u){if(!/^image\/(png|jpeg|webp)$/.test(c.type)||c.size>5e6){l("Choose a PNG, JPEG or WebP up to 5 MB");continue}let r=new FileReader;r.onload=()=>n(o=>[...o,{id:crypto.randomUUID(),name:c.name,src:r.result}]),r.readAsDataURL(c)}}return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(vi,{items:e,onSelect:u=>l(u.name),onRemove:t.allowRemove===!1?void 0:u=>{n(e.filter(c=>c.id!==u.id)),l("")},onUpload:t.allowUpload===!1?void 0:i}),(0,x.jsx)("output",{children:a})]})}function vv({node:t}){let{kind:e,props:n,children:a=[]}=t,l=a.map((d,y)=>(0,x.jsx)(vv,{node:d},y)),[i,u]=(0,dn.useState)(n.initial??null),[c,r]=(0,dn.useState)(""),o=Hn(),s=()=>u(!1),p=a.length?l:n.text,f=n.title??n.heading,v=n.symbol==="Star"?"\u2605":n.symbol==="Diamond"?"\u25C6":n.symbol==="Heart"?"\u2665":n.symbol,b={...n.style},T=(0,dn.useId)();function w(d,y){document.dispatchEvent(new CustomEvent("panelkit:action",{detail:{action:d,value:y,id:n.id??T}}))}let g=d=>{let y=Object.fromEntries(d);w(n.event??"submit",y),r("Submitted")};function m(){if(Df(n.href)){location.assign(n.href);return}w(n.event??"click",n.value),u(Number(i??0)+1)}switch(e){case"AdminPanel":return(0,x.jsx)(x.Fragment,{children:p});case"usePanel":return(0,x.jsxs)(P,{children:[(0,x.jsx)("h2",{children:o.brand}),n.showTheme&&(0,x.jsxs)("p",{children:["Theme: ",o.theme]})]});case"useResource":return(0,x.jsx)(w2,{p:n});case"Table":return(0,x.jsxs)(Ke,{children:[(0,x.jsx)(mi,{stacked:n.stacked,exportable:n.exportable,viewKey:n.viewKey,rows:n.rows??[],rowKey:d=>d[n.rowKey??"id"],columns:n.columns??Object.keys(n.rows?.[0]??{}),searchable:n.searchable,sortable:n.sortable,paginated:n.paginated??!!n.pageSize,pageSize:n.pageSize,filters:n.filters??[],bulkActions:(n.bulkActions??[]).map(d=>({label:d,run:y=>{w(d,y),r(y.length+" selected")}})),onRowClick:n.rowAction?d=>w(n.rowAction,d):void 0}),c&&(0,x.jsx)("output",{children:c})]});case"Pagination":{let d=i??0,y=n.pageSize??10,A=n.items??[];return(0,x.jsxs)(P,{children:[A.slice(d*y,(d+1)*y).map((O,N)=>(0,x.jsx)("p",{children:O},N)),(0,x.jsx)(Fa,{page:d,size:y,total:n.total??A.length,compact:n.compact,onChange:O=>{u(O),w("page",O)}})]})}case"VirtualList":return(0,x.jsx)($l,{items:n.items??Array.from({length:n.count??0},(d,y)=>(n.prefix??"")+(y+1)),height:n.height??240,rowHeight:n.rowHeight??44,overscan:n.overscan,renderRow:d=>(0,x.jsx)("div",{style:{padding:10,borderBottom:"1px solid var(--line)"},children:d})});case"Avatar":return(0,x.jsxs)("div",{className:"pk-row",children:[(0,x.jsx)(fi,{name:n.name,palette:n.palette,style:{width:n.size,height:n.size,...b}}),n.name]});case"Badge":return(0,x.jsx)(vn,{value:n.value,style:{textTransform:n.uppercase?"uppercase":"none",...b},children:p});case"Dashboard":return(0,x.jsx)(ei,{style:{gridTemplateColumns:n.columns?"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+n.columns+" - 18px))),1fr))":void 0,...b},children:l});case"Card":case"Widget":{let d=tl[e];return(0,x.jsxs)(d,{style:{padding:n.padding??20,...b},children:[f&&(0,x.jsx)("h2",{children:f}),p,n.progress!=null&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("progress",{style:{width:"100%",accentColor:"var(--accent)"},max:"100",value:n.progress}),n.progress,"%"]})]})}case"StatCard":return(0,x.jsx)(Sa,{title:f,value:n.value,data:n.data,color:n.color,icon:n.icon,trend:n.trend&&(0,x.jsx)("b",{children:n.trend}),style:b,children:p});case"Chart":return(0,x.jsx)(si,{data:n.data??[],type:n.type,title:f,labels:n.labels,prior:n.prior,format:d=>(n.currency??"")+d,style:b});case"DonutChart":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(di,{data:n.data??[],title:f,label:n.label,onSelect:d=>{r(d.name+" \xB7 "+d.n),w("select",d)}}),(0,x.jsx)("output",{children:c})]});case"Spark":return(0,x.jsx)("div",{style:{position:"relative",isolation:"isolate",width:"100%",height:100,maxWidth:n.width,...b},children:(0,x.jsx)($a,{data:n.data??[],color:n.color})});case"Form":return(0,x.jsxs)(Zt,{...Df(n.action)?{action:n.action,method:"post",onSubmit:()=>{}}:{onValues:g},style:b,children:[f&&(0,x.jsx)("h2",{children:f}),l,n.submitLabel&&(0,x.jsx)(B,{className:"primary",children:n.submitLabel}),(0,x.jsx)("output",{children:c})]});case"TextInput":case"TextArea":case"Select":return(0,x.jsx)(E2,{kind:e,p:n});case"FileUpload":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Pa,{name:n.name,label:n.label,multiple:n.multiple,accept:n.accept,maxBytes:(n.maxMB??5)*1048576,onFiles:d=>{r(d.map(y=>y.name).join(", ")),w("files",d)},onError:r}),(0,x.jsx)("output",{children:c})]});case"Repeater":return(0,x.jsx)(ri,{items:i??n.items??[],onChange:d=>{u(d),w("change",d)},min:n.min,max:n.max,addLabel:n.addLabel,renderItem:(d,y,A)=>(0,x.jsx)(re,{name:n.name,"aria-label":"Row "+(A+1),value:d,onChange:O=>y(O.target.value)})});case"RichTextEditor":return(0,x.jsx)(oi,{label:n.label,name:n.name,value:i??"",onChange:u});case"FormBuilder":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(gi,{fields:i??n.fields??[],types:n.types,onChange:d=>{u(d),w("schema",d)}}),n.preview&&(0,x.jsx)(Zt,{children:(0,x.jsx)(Ua,{fields:i??n.fields??[]})})]});case"SchemaFields":return(0,x.jsx)(Ua,{fields:n.fields??[]});case"Sidebar":return(0,x.jsx)(ba,{items:n.items,style:{position:"static",display:"flex",width:"100%",...b},active:i??n.items?.[0]?.id,onSelect:d=>{u(d),w("navigate",d)},children:p});case"Navbar":return(0,x.jsxs)(ya,{style:b,children:[f&&(0,x.jsx)("b",{children:f}),p]});case"Breadcrumbs":return(0,x.jsx)(ni,{items:n.items,separator:n.separator});case"Tabs":return(0,x.jsx)(ai,{items:(n.items??[]).map((d,y)=>({...d,content:l[y]??d.content})),value:i??void 0,onChange:u});case"Button":return(0,x.jsxs)(B,{type:n.type??"button",className:n.primary?"primary":"",disabled:n.disabled,style:b,onClick:m,children:[n.label??p,n.counter?" \xB7 "+(i??0):""]});case"Icon":return(0,x.jsx)(We,{name:n.name??"symbol",fallback:(0,x.jsx)("span",{style:{fontSize:n.size,color:"var(--accent)",...b},children:v})});case"Alert":return i?(0,x.jsx)(B,{onClick:s,children:"Show alert"}):(0,x.jsxs)(ii,{children:[n.message??p,n.dismissible&&(0,x.jsx)(B,{onClick:()=>u(!0),children:"Dismiss"})]});case"Notification":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(B,{onClick:()=>u(!0),children:n.label??"Show notification"}),i&&(0,x.jsx)(ui,{duration:n.duration,onClose:s,children:n.message??p})]});case"Drawer":case"Modal":case"Confirmation":{let d=tl[e];return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(B,{className:"primary",onClick:()=>u(!0),children:n.trigger??"Open "+e.toLowerCase()}),e==="Confirmation"?(0,x.jsx)(ci,{title:f,open:!!i,onClose:s,confirmLabel:n.confirmLabel,cancelLabel:n.cancelLabel,onConfirm:()=>{s(),w(n.event??"confirm",!0),r("Confirmed")},children:p}):(0,x.jsx)(d,{open:!!i,"aria-label":f,onClose:s,children:e==="Drawer"?(0,x.jsx)(Zt,{className:"drawerform",heading:f,description:p,actions:(0,x.jsx)(B,{type:"button",className:"primary",onClick:s,children:n.action??"Close"})}):(0,x.jsxs)("div",{style:{padding:24},children:[(0,x.jsx)("h2",{children:f}),p,(0,x.jsx)(B,{onClick:s,children:n.action??"Close"})]})}),(0,x.jsx)("output",{children:c})]})}case"Calendar":return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(hi,{value:i??void 0,onChange:d=>{u(d),w("date",d)},locale:n.locale,events:n.events}),(0,x.jsx)("output",{children:i})]});case"Kanban":return(0,x.jsx)(pi,{columns:n.columns,items:i??n.items??[],onChange:d=>{u(d),w("move",d)}});case"MediaManager":return(0,x.jsx)(O2,{p:n});default:throw Error("Unknown component "+e)}}function gv({nodes:t}){let[e,n]=(0,dn.useState)(null),a=t[0],l=a.props,i=a.kind==="AdminPanel",u=i?l.navigation:null,c=i?a.children:t,r=e??u?.[0]?.id,o=Object.fromEntries(Object.entries(l.icons??{}).map(([s,p])=>[s,()=>(0,x.jsx)("span",{children:p})]));return(0,x.jsxs)(q,{className:"native",theme:l.theme,brand:l.brand,density:l.density,icons:o,tokens:{accent:l.accent??"#635bff",link:l.accent??"#635bff",radius:(l.radius??15)+"px",...l.tokens},sidebar:u?.length?(0,x.jsx)(ba,{items:u,active:r,onSelect:n}):null,navbar:i?(0,x.jsxs)(ya,{children:[(0,x.jsx)("b",{children:l.brand}),r]}):null,children:[(0,x.jsx)("style",{children:".native .wrap{padding:clamp(12px,4vw,32px);display:grid;gap:16px;min-width:0;align-content:center;min-height:100vh}.native .wrap>*{min-width:0;overflow-wrap:anywhere}.native form>*{margin-block:10px}.native input[type=file]{display:block;width:100%;max-width:100%}.native .pk-gallery article{grid-template-columns:minmax(0,1fr)}.native .spark:only-child{display:block;width:100%;height:100%;inset:0}.native .kpi .spark{display:block}@media(max-width:450px){.native table :is(td,th){padding:10px 4px;font-size:12px}.native .filters input{width:100%}}"}),(0,x.jsx)("div",{className:i?void 0:"wrap",style:i?{display:"grid",gap:16}:void 0,children:c.map((s,p)=>!u||!s.props.section||s.props.section===r?(0,x.jsx)("div",{style:{minWidth:0},"data-component":s.kind,children:(0,x.jsx)(vv,{node:s})},p):null)})]})}var X=(t,e={},...n)=>({kind:t,props:e,children:n});function yv(t,e){let{theme:n,accent:a,radius:l,...i}=e,u=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],c=[{id:"name",label:"Product",type:"text",required:!0},{id:"size",label:"Size",type:"select",options:["S","M","L"]}],r=[{id:"Overview",label:"Overview"},{id:"Orders",label:"Orders"}],o=v=>X("Form",{},v),s=(v,b,T)=>X("StatCard",{title:v,value:b,...T?{section:T}:{},...e.showTrend?{trend:"+12%"}:{}});function p(){switch(t){case"Table":return X(t,{rows:u,columns:["name","status","price"],stacked:e.stacked,exportable:e.exportable,...e.rememberView?{viewKey:"demo.products"}:{},pageSize:e.pageSize,searchable:e.searchable,sortable:e.sortable,...e.filters?{filters:[{key:"status",label:"All statuses",options:["Active","Draft"]}]}:{},...e.bulkActions?{bulkActions:["Select"]}:{}});case"Pagination":return X(t,{...i,items:u.map(v=>v.name)});case"VirtualList":return X(t,{...i,count:1e4,prefix:"Shipment #"});case"Avatar":return X(t,{...i,palette:[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[e.palette]]});case"Dashboard":return X(t,{columns:e.columns},s("Revenue","$8,420"),s("Orders","240"),s("Customers","112"));case"Card":return X(t,{heading:e.heading,padding:e.padding},X("Badge",{value:"Active"}),...e.showAction?[X("Button",{label:"Save collection",primary:!0,counter:!0})]:[]);case"StatCard":return X(t,{title:e.title,value:e.value,...e.sparkline?{data:[5,7,6,10,8,11,9,15]}:{},...e.trend?{trend:"+18%"}:{}});case"Chart":return X(t,{title:e.title,type:e.type,currency:e.currency,data:[180,320,260,390,360,540,625],labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],...e.compare?{prior:[120,190,255,211,180,305,412]}:{}});case"DonutChart":return X(t,{label:e.label,title:e.title,data:[{name:"Delivered",n:84,color:a},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}].slice(0,e.includePending?3:2)});case"Spark":return X(t,{width:e.width,data:{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[e.pattern]});case"Form":return X(t,{heading:e.heading,submitLabel:e.submitLabel},X("TextInput",{label:"Product",name:"product",required:e.required,initial:"Trail mug"}));case"TextInput":case"TextArea":case"RichTextEditor":case"FileUpload":return o(X(t,{...i,name:"entry"}));case"Select":return o(X(t,{...i,name:"visibility",options:["Active","Draft","Archived"]}));case"Repeater":return X(t,{...i,items:["Small","Medium"],min:1});case"FormBuilder":return X(t,{preview:e.preview,fields:c,types:["text","number","select",...e.includeDate?["date"]:[]]});case"SchemaFields":return X("Form",{submitLabel:e.button},X(t,{fields:c.slice(0,e.includeSize?2:1)}));case"AdminPanel":return X(t,{brand:e.brand,density:e.compact?"Compact":"Comfortable",...e.navigation?{navigation:r}:{}},s("Revenue","$8,420","Overview"),s("Orders","240","Orders"));case"Sidebar":return X(t,{brand:e.brand,items:[r[0],{id:"Products",label:"Products",...e.showBadge?{badge:12}:{}},r[1]]});case"Navbar":return X(t,{title:e.title},X("Button",{label:e.action,counter:!0}));case"Breadcrumbs":return X(t,{items:[e.parent,e.current],separator:e.separator});case"Tabs":return X(t,{items:[{id:"details",label:e.firstTab,content:"Glazed stoneware mug"},{id:"stock",label:e.secondTab,content:"42 units available"},{id:"shipping",label:"Shipping",content:"Dispatch in 2 days"}].slice(0,e.thirdTab?3:2)});case"Button":return X(t,{...i,counter:!0});case"Modal":case"Drawer":return X(t,{...i,text:"2 items \xB7 $48.00"});case"Confirmation":return X(t,{...i,trigger:"Archive product",text:"Archive the sample record?"});case"Calendar":return X(t,{locale:e.locale,initial:"2028-02-18",events:e.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]});case"Kanban":return X(t,{columns:[{id:"a",label:e.firstColumn},...e.inProgress?[{id:"b",label:"In progress"}]:[],{id:"c",label:e.lastColumn}],items:[{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}]});case"MediaManager":return X(t,{...i,items:[{id:"first",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}]});case"useResource":return X(t,{...i,data:{name:"Trail mug",price:24}});default:return X(t,i)}}let f=p();return f.props={theme:n,accent:a,radius:l,...f.props},[f]}var _f=`<dependency>
  <groupId>io.github.roshansu</groupId>
  <artifactId>panelkit-spring</artifactId>
  <version>2.2.0</version>
</dependency>`,bv=`<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>3.5.16</version><relativePath/></parent>
  <groupId>demo</groupId><artifactId>playground</artifactId><version>1.0</version>
  <properties><java.version>17</java.version></properties>
  <dependencies>${_f}</dependencies>
  <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>`,Sv=`<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup><TargetFramework>net8.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings></PropertyGroup>
  <ItemGroup><PackageReference Include="PanelKit" Version="2.2.0" /></ItemGroup>
</Project>`,Uv="src/main/java/demo/Demo.java";function Tv(t,e){let n=t==="java",a=(u,c)=>{if(Array.isArray(u))return(n?"List.of(":"new object[] {")+u.map(r=>a(r,c+"  ")).join(`,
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
`}var Yt=Uint8Array,Se=Uint16Array,Hf=Int32Array,qf=new Yt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jf=new Yt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xv=new Yt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ov=function(t,e){for(var n=new Se(31),a=0;a<31;++a)n[a]=e+=1<<t[a-1];for(var l=new Hf(n[30]),a=1;a<30;++a)for(var i=n[a];i<n[a+1];++i)l[i]=i-n[a]<<5|a;return{b:n,r:l}},Cv=Ov(qf,2),C2=Cv.b,If=Cv.r;C2[28]=258,If[258]=28;var Dv=Ov(jf,0),Wb=Dv.b,Av=Dv.r,Rf=new Se(32768);for(K=0;K<32768;++K)Mn=(K&43690)>>1|(K&21845)<<1,Mn=(Mn&52428)>>2|(Mn&13107)<<2,Mn=(Mn&61680)>>4|(Mn&3855)<<4,Rf[K]=((Mn&65280)>>8|(Mn&255)<<8)>>1;var Mn,K,Tu=(function(t,e,n){for(var a=t.length,l=0,i=new Se(e);l<a;++l)t[l]&&++i[t[l]-1];var u=new Se(e);for(l=1;l<e;++l)u[l]=u[l-1]+i[l-1]<<1;var c;if(n){c=new Se(1<<e);var r=15-e;for(l=0;l<a;++l)if(t[l])for(var o=l<<4|t[l],s=e-t[l],p=u[t[l]-1]++<<s,f=p|(1<<s)-1;p<=f;++p)c[Rf[p]>>r]=o}else for(c=new Se(a),l=0;l<a;++l)t[l]&&(c[l]=Rf[u[t[l]-1]++]>>15-t[l]);return c}),Za=new Yt(288);for(K=0;K<144;++K)Za[K]=8;var K;for(K=144;K<256;++K)Za[K]=9;var K;for(K=256;K<280;++K)Za[K]=7;var K;for(K=280;K<288;++K)Za[K]=8;var K,dr=new Yt(32);for(K=0;K<32;++K)dr[K]=5;var K,D2=Tu(Za,9,0);var _2=Tu(dr,5,0);var _v=function(t){return(t+7)/8|0},Mv=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new Yt(t.subarray(e,n))};var M2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],hr=function(t,e,n){var a=new Error(e||M2[t]);if(a.code=t,Error.captureStackTrace&&Error.captureStackTrace(a,hr),!n)throw a;return a};var In=function(t,e,n){n<<=e&7;var a=e/8|0;t[a]|=n,t[a+1]|=n>>8},Su=function(t,e,n){n<<=e&7;var a=e/8|0;t[a]|=n,t[a+1]|=n>>8,t[a+2]|=n>>16},Mf=function(t,e){for(var n=[],a=0;a<t.length;++a)t[a]&&n.push({s:a,f:t[a]});var l=n.length,i=n.slice();if(!l)return{t:Rv,l:0};if(l==1){var u=new Yt(n[0].s+1);return u[n[0].s]=1,{t:u,l:1}}n.sort(function(A,O){return A.f-O.f}),n.push({s:-1,f:25001});var c=n[0],r=n[1],o=0,s=1,p=2;for(n[0]={s:-1,f:c.f+r.f,l:c,r};s!=l-1;)c=n[n[o].f<n[p].f?o++:p++],r=n[o!=s&&n[o].f<n[p].f?o++:p++],n[s++]={s:-1,f:c.f+r.f,l:c,r};for(var f=i[0].s,a=1;a<l;++a)i[a].s>f&&(f=i[a].s);var v=new Se(f+1),b=Bf(n[s-1],v,0);if(b>e){var a=0,T=0,w=b-e,g=1<<w;for(i.sort(function(O,N){return v[N.s]-v[O.s]||O.f-N.f});a<l;++a){var m=i[a].s;if(v[m]>e)T+=g-(1<<b-v[m]),v[m]=e;else break}for(T>>=w;T>0;){var d=i[a].s;v[d]<e?T-=1<<e-v[d]++-1:++a}for(;a>=0&&T;--a){var y=i[a].s;v[y]==e&&(--v[y],++T)}b=e}return{t:new Yt(v),l:b}},Bf=function(t,e,n){return t.s==-1?Math.max(Bf(t.l,e,n+1),Bf(t.r,e,n+1)):e[t.s]=n},Nv=function(t){for(var e=t.length;e&&!t[--e];);for(var n=new Se(++e),a=0,l=t[0],i=1,u=function(r){n[a++]=r},c=1;c<=e;++c)if(t[c]==l&&c!=e)++i;else{if(!l&&i>2){for(;i>138;i-=138)u(32754);i>2&&(u(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(u(l),--i;i>6;i-=6)u(8304);i>2&&(u(i-3<<5|8208),i=0)}for(;i--;)u(l);i=1,l=t[c]}return{c:n.subarray(0,a),n:e}},Uu=function(t,e){for(var n=0,a=0;a<e.length;++a)n+=t[a]*e[a];return n},Iv=function(t,e,n){var a=n.length,l=_v(e+2);t[l]=a&255,t[l+1]=a>>8,t[l+2]=t[l]^255,t[l+3]=t[l+1]^255;for(var i=0;i<a;++i)t[l+i+4]=n[i];return(l+4+a)*8},zv=function(t,e,n,a,l,i,u,c,r,o,s){In(e,s++,n),++l[256];for(var p=Mf(l,15),f=p.t,v=p.l,b=Mf(i,15),T=b.t,w=b.l,g=Nv(f),m=g.c,d=g.n,y=Nv(T),A=y.c,O=y.n,N=new Se(19),z=0;z<m.length;++z)++N[m[z]&31];for(var z=0;z<A.length;++z)++N[A[z]&31];for(var _=Mf(N,7),M=_.t,pt=_.l,ft=19;ft>4&&!M[xv[ft-1]];--ft);var Ie=o+5<<3,H=Uu(l,Za)+Uu(i,dr)+u,it=Uu(l,f)+Uu(i,T)+u+14+3*ft+Uu(N,M)+2*N[16]+3*N[17]+7*N[18];if(r>=0&&Ie<=H&&Ie<=it)return Iv(e,s,t.subarray(r,r+o));var Ut,dt,gt,Re;if(In(e,s,1+(it<H)),s+=2,it<H){Ut=Tu(f,v,0),dt=f,gt=Tu(T,w,0),Re=T;var hn=Tu(M,pt,0);In(e,s,d-257),In(e,s+5,O-1),In(e,s+10,ft-4),s+=14;for(var z=0;z<ft;++z)In(e,s+3*z,M[xv[z]]);s+=3*ft;for(var $t=[m,A],va=0;va<2;++va)for(var Xe=$t[va],z=0;z<Xe.length;++z){var Gt=Xe[z]&31;In(e,s,hn[Gt]),s+=M[Gt],Gt>15&&(In(e,s,Xe[z]>>5&127),s+=Xe[z]>>12)}}else Ut=D2,dt=Za,gt=_2,Re=dr;for(var z=0;z<c;++z){var Ot=a[z];if(Ot>255){var Gt=Ot>>18&31;Su(e,s,Ut[Gt+257]),s+=dt[Gt+257],Gt>7&&(In(e,s,Ot>>23&31),s+=qf[Gt]);var Be=Ot&31;Su(e,s,gt[Be]),s+=Re[Be],Be>3&&(Su(e,s,Ot>>5&8191),s+=jf[Be])}else Su(e,s,Ut[Ot]),s+=dt[Ot]}return Su(e,s,Ut[256]),s+dt[256]},I2=new Hf([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Rv=new Yt(0),R2=function(t,e,n,a,l,i){var u=i.z||t.length,c=new Yt(a+u+5*(1+Math.ceil(u/7e3))+l),r=c.subarray(a,c.length-l),o=i.l,s=(i.r||0)&7;if(e){s&&(r[0]=i.r>>3);for(var p=I2[e-1],f=p>>13,v=p&8191,b=(1<<n)-1,T=i.p||new Se(32768),w=i.h||new Se(b+1),g=Math.ceil(n/3),m=2*g,d=function(Sr){return(t[Sr]^t[Sr+1]<<g^t[Sr+2]<<m)&b},y=new Hf(25e3),A=new Se(288),O=new Se(32),N=0,z=0,_=i.i||0,M=0,pt=i.w||0,ft=0;_+2<u;++_){var Ie=d(_),H=_&32767,it=w[Ie];if(T[H]=it,w[Ie]=H,pt<=_){var Ut=u-_;if((N>7e3||M>24576)&&(Ut>423||!o)){s=zv(t,r,0,y,A,O,z,M,ft,_-ft,s),M=N=z=0,ft=_;for(var dt=0;dt<286;++dt)A[dt]=0;for(var dt=0;dt<30;++dt)O[dt]=0}var gt=2,Re=0,hn=v,$t=H-it&32767;if(Ut>2&&Ie==d(_-$t))for(var va=Math.min(f,Ut)-1,Xe=Math.min(32767,_),Gt=Math.min(258,Ut);$t<=Xe&&--hn&&H!=it;){if(t[_+gt]==t[_+gt-$t]){for(var Ot=0;Ot<Gt&&t[_+Ot]==t[_+Ot-$t];++Ot);if(Ot>gt){if(gt=Ot,Re=$t,Ot>va)break;for(var Be=Math.min($t,Ot-2),E=0,dt=0;dt<Be;++dt){var R=_-$t+dt&32767,Qe=T[R],Rn=R-Qe&32767;Rn>E&&(E=Rn,it=R)}}}H=it,it=T[H],$t+=H-it&32767}if(Re){y[M++]=268435456|If[gt]<<18|Av[Re];var ke=If[gt]&31,pn=Av[Re]&31;z+=qf[ke]+jf[pn],++A[257+ke],++O[pn],pt=_+gt,++N}else y[M++]=t[_],++A[t[_]]}}for(_=Math.max(_,pt);_<u;++_)y[M++]=t[_],++A[t[_]];s=zv(t,r,o,y,A,O,z,M,ft,_-ft,s),o||(i.r=s&7|r[s/8|0]<<3,s-=7,i.h=w,i.p=T,i.i=_,i.w=pt)}else{for(var _=i.w||0;_<u+o;_+=65535){var br=_+65535;br>=u&&(r[s/8|0]=o,br=u),s=Iv(r,s+1,t.subarray(_,br))}i.i=u}return Mv(c,0,a+_v(s)+l)},B2=(function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var n=e,a=9;--a;)n=(n&1&&-306674912)^n>>>1;t[e]=n}return t})(),k2=function(){var t=-1;return{p:function(e){for(var n=t,a=0;a<e.length;++a)n=B2[n&255^e[a]]^n>>>8;t=n},d:function(){return~t}}};var H2=function(t,e,n,a,l){if(!l&&(l={l:1},e.dictionary)){var i=e.dictionary.subarray(-32768),u=new Yt(i.length+t.length);u.set(i),u.set(t,i.length),t=u,l.w=i.length}return R2(t,e.level==null?6:e.level,e.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,n,a,l)},Bv=function(t,e){var n={};for(var a in t)n[a]=t[a];for(var a in e)n[a]=e[a];return n};var Lt=function(t,e,n){for(;n;++e)t[e]=n,n>>>=8};function q2(t,e){return H2(t,e||{},0,0)}var kv=function(t,e,n,a){for(var l in t){var i=t[l],u=e+l,c=a;Array.isArray(i)&&(c=Bv(a,i[1]),i=i[0]),i instanceof Yt?n[u]=[i,c]:(n[u+="/"]=[new Yt(0),c],kv(i,u,n,a))}},wv=typeof TextEncoder<"u"&&new TextEncoder,j2=typeof TextDecoder<"u"&&new TextDecoder,L2=0;try{j2.decode(Rv,{stream:!0}),L2=1}catch{}function mr(t,e){if(e){for(var n=new Yt(t.length),a=0;a<t.length;++a)n[a]=t.charCodeAt(a);return n}if(wv)return wv.encode(t);for(var l=t.length,i=new Yt(t.length+(t.length>>1)),u=0,c=function(s){i[u++]=s},a=0;a<l;++a){if(u+5>i.length){var r=new Yt(u+8+(l-a<<1));r.set(i),i=r}var o=t.charCodeAt(a);o<128||e?c(o):o<2048?(c(192|o>>6),c(128|o&63)):o>55295&&o<57344?(o=65536+(o&1047552)|t.charCodeAt(++a)&1023,c(240|o>>18),c(128|o>>12&63),c(128|o>>6&63),c(128|o&63)):(c(224|o>>12),c(128|o>>6&63),c(128|o&63))}return Mv(i,0,u)}var kf=function(t){var e=0;if(t)for(var n in t){var a=t[n].length;a>65535&&hr(9),e+=a+4}return e},Ev=function(t,e,n,a,l,i,u,c){var r=a.length,o=n.extra,s=c&&c.length,p=kf(o);Lt(t,e,u!=null?33639248:67324752),e+=4,u!=null&&(t[e++]=20,t[e++]=n.os),t[e]=20,e+=2,t[e++]=n.flag<<1|(i<0&&8),t[e++]=l&&8,t[e++]=n.compression&255,t[e++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),v=f.getFullYear()-1980;if((v<0||v>119)&&hr(10),Lt(t,e,v<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,i!=-1&&(Lt(t,e,n.crc),Lt(t,e+4,i<0?-i-2:i),Lt(t,e+8,n.size)),Lt(t,e+12,r),Lt(t,e+14,p),e+=16,u!=null&&(Lt(t,e,s),Lt(t,e+6,n.attrs),Lt(t,e+10,u),e+=14),t.set(a,e),e+=r,p)for(var b in o){var T=o[b],w=T.length;Lt(t,e,+b),Lt(t,e+2,w),t.set(T,e+4),e+=4+w}return s&&(t.set(c,e),e+=s),e},Y2=function(t,e,n,a,l){Lt(t,e,101010256),Lt(t,e+8,n),Lt(t,e+10,n),Lt(t,e+12,a),Lt(t,e+16,l)};function Hv(t,e){e||(e={});var n={},a=[];kv(t,"",n,e);var l=0,i=0;for(var u in n){var c=n[u],r=c[0],o=c[1],s=o.level==0?0:8,p=mr(u),f=p.length,v=o.comment,b=v&&mr(v),T=b&&b.length,w=kf(o.extra);f>65535&&hr(11);var g=s?q2(r,o):r,m=g.length,d=k2();d.p(r),a.push(Bv(o,{size:r.length,crc:d.d(),c:g,f:p,m:b,u:f!=u.length||b&&v.length!=T,o:l,compression:s})),l+=30+f+w+m,i+=76+2*(f+w)+(T||0)+m}for(var y=new Yt(i+22),A=l,O=i-l,N=0;N<a.length;++N){var p=a[N];Ev(y,p.o,p,p.f,p.u,p.c.length);var z=30+p.f.length+kf(p.extra);y.set(p.c,p.o+z),Ev(y,l,p,p.f,p.u,p.c.length,p.o,p.m),l+=16+z+(p.m?p.m.length:0)}return Y2(y,l,a.length,O,A),y}var h=Te(ga());function G2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},n=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[a,l]=(0,J.useState)("");return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(Ke,{children:[(0,h.jsx)("style",{children:"@media(max-width:450px){.sample table :is(td,th){padding:10px 4px;font-size:12px}.sample .filters input{width:100%}.sample table .pill{font-size:10px;padding:3px 6px}.sample td b{font-size:12px}.sample .filters{gap:6px}}"}),(0,h.jsx)(mi,{rows:n,stacked:t.stacked,exportable:t.exportable,viewKey:t.rememberView?"demo.products":void 0,searchable:t.searchable,sortable:t.sortable,paginated:!0,pageSize:t.pageSize,filters:t.filters?[{key:"status",label:"All statuses",options:["Active","Draft"]}]:[],bulkActions:t.bulkActions?[{label:"Select",run:i=>l(i.map(u=>u.name).join(", "))}]:[],columns:[{key:"name",label:"Product",render:i=>(0,h.jsx)("b",{children:i.name})},{key:"status",label:"Status",render:i=>(0,h.jsx)(vn,{value:i.status})},{key:"price",label:"Price",render:i=>"$"+i.price}]}),a&&(0,h.jsxs)("p",{style:{padding:16},children:["Selected: ",a]})]})})})}function V2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},n=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[a,l]=(0,J.useState)(0);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[n.slice(a*t.pageSize,(a+1)*t.pageSize).map(i=>(0,h.jsx)("p",{children:i.name},i.id)),(0,h.jsx)(Fa,{compact:t.compact,page:a,total:n.length,size:t.pageSize,onChange:l})]})})})}function X2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},n=Array.from({length:1e4},(a,l)=>"Shipment #"+(10001+l));return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(Ke,{children:(0,h.jsx)($l,{items:n,height:t.height,rowHeight:t.rowHeight,overscan:t.overscan,renderRow:(a,l)=>(0,h.jsxs)("div",{style:{padding:"0 16px",height:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--line)"},children:[a,(0,h.jsx)(vn,{value:l%3?"Paid":"Pending"})]})})})})})}function Q2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(fi,{name:t.name,palette:[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[t.palette]],style:{width:t.size,height:t.size,fontSize:t.size/3}}),(0,h.jsx)("b",{children:t.name})]})})})})}function Z2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)("div",{className:"pk-row",children:["Order #1042"," ",(0,h.jsx)(vn,{value:t.value,style:{textTransform:t.uppercase?"uppercase":"none"}})]})})})})}function W2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(ei,{style:{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+t.columns+" - 18px))),1fr))"},children:[["Revenue","$8,420"],["Orders","240"],["Customers","112"]].map(([n,a])=>(0,h.jsx)(Sa,{title:n,value:a,trend:t.showTrend?(0,h.jsx)("b",{children:"+12%"}):null},n))})})})}function K2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(Ke,{style:{padding:t.padding},children:[(0,h.jsx)("h2",{children:t.heading}),(0,h.jsx)("p",{children:"12 products \xB7 Updated today"}),t.showAction&&(0,h.jsx)(B,{className:"primary",style:{marginTop:18},onClick:()=>a(!n),children:n?"Saved \u2713":"Save collection"})]})})})}function J2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)("h2",{children:t.heading}),(0,h.jsx)("progress",{"aria-label":t.heading||"Target",value:t.progress,max:"100",style:{width:"100%",margin:"22px 0 8px",accentColor:t.accent}}),(0,h.jsxs)("b",{children:[t.progress,"% reached"]})]})})})}function F2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsxs)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:[(0,h.jsx)("style",{children:".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"}),(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(Sa,{title:t.title,value:t.value,icon:"\u2197",data:t.sparkline?[5,7,6,10,8,11,9,15]:void 0,trend:t.trend?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("b",{children:"+18%"})," vs last month"]}):null})})]})}function P2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(si,{title:t.title,type:t.type,data:[180,320,260,390,360,540,625],labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],prior:t.compare?[120,190,255,211,180,305,412]:[],format:n=>t.currency+n})})})}function $2({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("Choose a status"),l=[{name:"Delivered",n:84,color:t.accent},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}];return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(di,{title:t.title,label:t.label,data:l.slice(0,t.includePending?3:2),onSelect:i=>a(i.name+" \xB7 "+i.n)}),(0,h.jsx)("p",{"aria-live":"polite",children:n})]})})})}function tb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsxs)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:[(0,h.jsx)("style",{children:".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"}),(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsx)("div",{style:{isolation:"isolate",position:"relative",width:"100%",maxWidth:t.width,height:100},children:(0,h.jsx)($a,{data:{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[t.pattern],color:t.accent})})})})]})}function eb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("");return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)("h2",{children:t.heading}),(0,h.jsxs)(Zt,{onValues:l=>a(String(l.get("product"))),children:[(0,h.jsx)(re,{name:"product",label:"Product",required:t.required,defaultValue:"Trail mug"}),(0,h.jsx)(B,{className:"primary",style:{marginTop:12},children:t.submitLabel})]}),n&&(0,h.jsxs)("output",{children:["Saved ",n]})]})})})}function nb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)(Zt,{children:[(0,h.jsx)(re,{name:"entry",type:t.type,label:t.label,placeholder:t.placeholder,required:t.required,disabled:t.disabled}),(0,h.jsx)(B,{style:{marginTop:12},children:"Validate"})]})})})})}function ab({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("");return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)(Zt,{children:[(0,h.jsx)(_r,{label:t.label,rows:t.rows,maxLength:t.maxLength,value:n,onChange:l=>a(l.target.value)}),(0,h.jsxs)("output",{children:[n.length," / ",t.maxLength]})]})})})})}function lb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(t.initial);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(Zt,{children:(0,h.jsx)(kn,{label:t.label,options:["Active","Draft","Archived"],value:n,disabled:t.disabled,onChange:l=>a(l.target.value)})}),(0,h.jsx)(vn,{value:n})]})})})}function ib({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("");return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(Zt,{children:(0,h.jsx)(Pa,{label:t.label,multiple:t.multiple,maxBytes:t.maxMB*1024*1024,onFiles:l=>a(l.map(i=>i.name).join(", ")),onError:a})}),(0,h.jsx)("output",{children:n||"Up to "+t.maxMB+" MB per file"})]})})})}function ub({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(["Small","Medium"]);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsx)(ri,{items:n,min:1,max:t.max,addLabel:t.addLabel,onChange:a,renderItem:(l,i,u)=>(0,h.jsx)(re,{"aria-label":"Size "+(u+1),value:l,onChange:c=>i(c.target.value)})})})})})}function cb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(t.initial);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsx)(Zt,{children:(0,h.jsx)(oi,{name:"description",label:t.label,value:n,onChange:a})})})})})}function rb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)([{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}]);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(gi,{fields:n,onChange:a,types:["text","select","number",...t.includeDate?["date"]:[]]}),t.preview&&(0,h.jsx)(Zt,{style:{marginTop:18},children:(0,h.jsx)(Ua,{fields:n})})]})})})}function ob({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},n=[{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}],[a,l]=(0,J.useState)("");return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsxs)(Zt,{onValues:i=>l(JSON.stringify(Object.fromEntries(i))),children:[(0,h.jsx)(Ua,{fields:t.includeSize?n:n.slice(0,1)}),(0,h.jsx)(B,{style:{marginTop:14},children:t.button})]}),(0,h.jsx)("output",{children:a})]})})})}function sb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("Overview");return(0,h.jsx)(q,{theme:t.theme,tokens:e,density:t.compact?"Compact":"",brand:t.brand,sidebar:t.navigation?(0,h.jsx)(ba,{active:n,onSelect:a,items:["Overview","Orders"].map(l=>({id:l,label:l}))}):null,navbar:(0,h.jsxs)(ya,{children:[(0,h.jsx)("b",{children:t.brand})," / ",n]}),children:(0,h.jsx)(Sa,{title:n==="Overview"?"Revenue":"Orders",value:n==="Overview"?"$8,420":"240",data:[1,3,2,6,4,9]})})}function fb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("Products");return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,h.jsx)(ba,{style:{position:"static",display:"flex",width:"55%",minHeight:240},active:n,onSelect:a,items:[{id:"Home",label:t.brand},{id:"Products",label:"Products",badge:t.showBadge?12:null},{id:"Orders",label:"Orders"}]}),(0,h.jsx)("h2",{children:n})]})})})}function db({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(0);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(ya,{children:[(0,h.jsx)("b",{children:t.title}),(0,h.jsxs)(B,{style:{marginLeft:"auto"},onClick:()=>a(n+1),children:[t.action," \xB7 ",n]})]})})})}function mb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!0);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(ni,{items:n?[(0,h.jsx)("button",{onClick:()=>a(!1),children:t.parent}),t.current]:[t.parent],separator:t.separator}),!n&&(0,h.jsx)(B,{onClick:()=>a(!0),children:"Open details"})]})})})}function hb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsx)(ai,{items:[{id:"a",label:t.firstTab,content:(0,h.jsx)("p",{children:"Glazed stoneware mug"})},{id:"b",label:t.secondTab,content:(0,h.jsx)("p",{children:"42 units available"})},...t.thirdTab?[{id:"c",label:"Shipping",content:(0,h.jsx)("p",{children:"Dispatch in 2 days"})}]:[]]})})})})}function pb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(0);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(B,{className:t.primary?"primary":"",disabled:t.disabled,onClick:()=>a(n+1),children:t.label}),(0,h.jsxs)("output",{children:[n," items"]})]})})})})}function vb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};return(0,h.jsx)(q,{icons:{favorite:()=>(0,h.jsx)("span",{"aria-hidden":"true",style:{fontSize:t.size,color:t.accent},children:{Star:"\u2605",Heart:"\u2665",Diamond:"\u25C6"}[t.symbol]})},theme:t.theme,tokens:e,style:{padding:24,minHeight:0},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(We,{name:"favorite"})," Favorites"]})})}function gb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!0);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(P,{children:n?(0,h.jsxs)(ii,{children:[t.message,t.dismissible&&(0,h.jsx)(B,{onClick:()=>a(!1),children:"Dismiss"})]}):(0,h.jsx)(B,{onClick:()=>a(!0),children:"Show alert"})})})})}function yb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(B,{className:"primary",onClick:()=>a(!0),children:"Show notification"}),n&&(0,h.jsx)(ui,{duration:t.duration,onClose:()=>a(!1),children:t.message})]})})})}function bb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(B,{className:"primary",onClick:()=>a(!0),children:"Open drawer"}),(0,h.jsx)(Cr,{open:n,onClose:()=>a(!1),"aria-label":t.title,children:(0,h.jsx)(Zt,{className:"drawerform",heading:t.title,description:"2 items \xB7 $48.00",actions:(0,h.jsx)(B,{type:"button",className:"primary",onClick:()=>a(!1),children:t.action}),children:(0,h.jsx)(vn,{value:"Paid"})})})]})})})}function Sb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(B,{className:"primary",onClick:()=>a(!0),children:"Open modal"}),(0,h.jsx)(li,{open:n,onClose:()=>a(!1),"aria-label":t.title,children:(0,h.jsxs)("div",{style:{padding:24},children:[(0,h.jsx)("h2",{children:t.title}),(0,h.jsx)("p",{children:"2 items \xB7 $48.00"}),(0,h.jsx)(B,{onClick:()=>a(!1),children:t.action})]})})]})})})}function Ub({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1),[l,i]=(0,J.useState)(!1);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(B,{onClick:()=>l?i(!1):a(!0),children:l?"Restore product":"Archive product"}),(0,h.jsx)(ci,{open:n,title:t.title,confirmLabel:t.confirmLabel,cancelLabel:t.cancelLabel,onClose:()=>a(!1),onConfirm:()=>{i(!0),a(!1)},children:"You can restore this item later."})]})})})}function Tb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)("2028-02-18");return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)(hi,{locale:t.locale,value:n,onChange:a,events:t.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]}),(0,h.jsxs)("output",{children:["Selected: ",n]})]})})})}function xb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)([{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}]);return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(pi,{items:n,onChange:a,columns:[{id:"a",label:t.firstColumn},...t.inProgress?[{id:"b",label:"In progress"}]:[],{id:"c",label:t.lastColumn}]})})})}function Ab({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)([{id:"initial",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}]),[l,i]=(0,J.useState)("");function u(c){for(let r of c.filter(o=>/^image\/(png|jpeg|webp)$/.test(o.type)&&o.size<5e6)){let o=new FileReader;o.onload=()=>a(s=>[...s,{id:crypto.randomUUID(),name:r.name,src:o.result}]),o.readAsDataURL(r)}}return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)("style",{children:".sample input[type=file]{display:block;width:100%;max-width:100%;margin:10px 0}.sample .pk-gallery article{grid-template-columns:minmax(0,1fr)}"}),(0,h.jsx)("p",{children:"PNG, JPEG or WebP under 5 MB"}),(0,h.jsx)(vi,{items:n,onUpload:t.allowUpload?u:void 0,onRemove:t.allowRemove?c=>{a(n.filter(r=>r!==c)),i("")}:void 0,onSelect:c=>i(c.name)}),(0,h.jsx)("output",{children:l})]})})})}function Nb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"};function n(){let a=Hn();return(0,h.jsxs)(P,{children:[(0,h.jsx)("h2",{children:a.brand}),t.showTheme&&(0,h.jsxs)("p",{children:["Theme: ",a.theme]})]})}return(0,h.jsx)(q,{brand:t.brand,theme:t.theme,tokens:e,style:{minHeight:0,padding:20},children:(0,h.jsx)(n,{})})}function zb({p:t}){let e={accent:t.accent,link:t.accent,radius:t.radius+"px"},[n,a]=(0,J.useState)(!1),l="data:application/json,"+encodeURIComponent(t.simulateError?"bad json":JSON.stringify({name:"Trail mug",price:24})),{data:i,loading:u,error:c,refresh:r}=Pl(n?null:l,{delay:t.delay});return(0,h.jsx)(q,{className:"sample",theme:t.theme,tokens:e,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(P,{children:[(0,h.jsx)("p",{"aria-live":"polite",children:n?"Paused":u?"Loading\u2026":c?"Could not load product":i?.name+" \xB7 $"+i?.price}),(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(B,{onClick:r,children:"Refresh"}),(0,h.jsx)(B,{onClick:()=>a(!n),children:n?"Resume":"Pause"})]})]})})})}var wb={Table:G2,Pagination:V2,VirtualList:X2,Avatar:Q2,Badge:Z2,Dashboard:W2,Card:K2,Widget:J2,StatCard:F2,Chart:P2,DonutChart:$2,Spark:tb,Form:eb,TextInput:nb,TextArea:ab,Select:lb,FileUpload:ib,Repeater:ub,RichTextEditor:cb,FormBuilder:rb,SchemaFields:ob,AdminPanel:sb,Sidebar:fb,Navbar:db,Breadcrumbs:mb,Tabs:hb,Button:pb,Icon:vb,Alert:gb,Notification:yb,Drawer:bb,Modal:Sb,Confirmation:Ub,Calendar:Tb,Kanban:xb,MediaManager:Ab,usePanel:Nb,useResource:zb},xu=[{name:"Table",group:"Data display",info:"Search, sort and select products. Switch to phone preview to see labeled rows, then turn off Stacked to compare the compact table.",controls:{stacked:!0,exportable:!0,rememberView:!1,pageSize:[3,2,5],searchable:!0,sortable:!0,filters:!0,bulkActions:!0},source:`import React, { useState } from "react";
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
            stacked={p.stacked}
            exportable={p.exportable}
            viewKey={p.rememberView ? "demo.products" : undefined}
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
`},{name:"Drawer",group:"Feedback",info:"Open a responsive order summary. Try the phone preview to check the heading, spacing and footer actions.",controls:{title:"Order summary",action:"Done"},source:`import React, { useState } from "react";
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
            <UI.Form
              className="drawerform"
              heading={p.title}
              description="2 items \xB7 $48.00"
              actions={
                <UI.Button
                  type="button"
                  className="primary"
                  onClick={() => set(false)}
                >
                  {p.action}
                </UI.Button>
              }
            >
              <UI.Badge value="Paid" />
            </UI.Form>
          </UI.Drawer>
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
`}],D=t=>document.getElementById(t),Eb={"Data display":"Table2",Dashboards:"LayoutDashboard","Layout and navigation":"Layers",Feedback:"Zap",Forms:"FileText",Tools:"Blocks",Hooks:"Braces"},Ue="react",jv={react:{label:"React",file:"App.jsx",install:"npm install --install-links ./panelkit/sdk/react",heading:"Install from the PanelKit source folder",note:"In a React 18+ project, first run git clone --depth 1 https://github.com/roshansu/panelkit.git then run the install command above. The npm release predates these layouts."},java:{label:"Spring Boot",file:"Demo.java",install:_f,heading:"Add to pom.xml \u2192 dependencies",note:"Build SDK 2.2.0 from source using the Connected panels guide first. Extract the starter, then run mvn spring-boot:run."},dotnet:{label:"ASP.NET Core",file:"Program.cs",install:"dotnet add package PanelKit --version 2.2.0 --source ./packages-local",heading:"Install in a .NET 8 web project",note:"Build SDK 2.2.0 from source first. Restore the starter using your local package directory, then run dotnet run --urls http://localhost:5080."}},Lf=()=>Ue==="react"?"":"/"+Ue;function Lv(){let t=jv[Ue];D("install").textContent=t.install,D("setupLabel").textContent=t.heading,D("fileName").textContent=t.file,D("save").download=t.file,D("runNote").textContent=t.note,D("bundle").hidden=Ue==="react",D("guide").href=Ue==="react"?"./#react/javascript":"./#nativeui/"+Ue,D("sdkName").textContent=t.label,D("sdkName").href=D("guide").href;for(let e of document.querySelectorAll("[data-lang]"))e.setAttribute("aria-pressed",String(e.dataset.lang===Ue))}D("bundle").onclick=()=>{let t=Ue==="java"?{"pom.xml":bv,[Uv]:Fl,"src/main/resources/application.properties":`server.address=127.0.0.1
`}:{"Playground.csproj":Sv,"Program.cs":Fl},e=Hv(Object.fromEntries(Object.entries(t).map(([a,l])=>[a,mr(l)]))),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([e],{type:"application/zip"})),n.download="PanelKit-"+ce.name+"-"+Ue+".zip",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)};for(let t of document.querySelectorAll("[data-lang]"))t.onclick=()=>{Ue=t.dataset.lang,history.replaceState(null,"","#"+ce.name+Lf()),Lv(),Yf(),Qv(),yr()};var pr=xu.map(t=>t.name),ce,mn,gr,Ob=0,Fl,vr,Wa=!1;try{Wa=localStorage.getItem("pkDocsTheme")==="dark"}catch{}function Yv(){document.documentElement.classList.toggle("dark",Wa),D("theme").innerHTML=Wa?icons.Sun:icons.Moon}Yv();D("theme").onclick=()=>{Wa=!Wa,Yv();try{localStorage.setItem("pkDocsTheme",Wa?"dark":"light")}catch{}};for(let t of document.querySelectorAll("[data-icon]"))t.innerHTML=icons[t.dataset.icon];function Yf(){let t=D("find").value.trim().toLowerCase().replace(/\s/g,""),e="",n="";for(let a of xu)[a.name,a.group,a.info].join(" ").toLowerCase().replace(/\s/g,"").includes(t)&&(a.group!==e&&(e=a.group,n+="<strong>"+e+"</strong>"),n+='<a href="#'+a.name+Lf()+'" '+(a===ce?'aria-current="page"':"")+">"+icons[Eb[e]]+a.name+"</a>");D("entries").innerHTML=n||"<p>No results</p>"}/Mac|iPhone|iPad/.test(navigator.platform)&&(document.querySelector("kbd").textContent="\u2318 K");D("find").oninput=Yf;D("jump").onclick=()=>{D("code").scrollIntoView(),D("codeBox").focus({preventScroll:!0})};D("menu").onclick=()=>D("nav").classList.toggle("open");document.addEventListener("click",t=>{(!t.target.closest("#nav,#menu")||t.target.closest("#entries a"))&&D("nav").classList.remove("open")});document.addEventListener("keydown",t=>{t.key==="Escape"&&D("nav").classList.remove("open"),(t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="k"&&(t.preventDefault(),D("nav").classList.add("open"),D("find").focus(),D("find").select()),t.key==="Enter"&&t.target===D("find")&&D("entries").querySelector("a")?.click()});var Au=D("canvas");function Cb(t){let e=t.split(/("(?:[^"\\]|\\.)*"|\b(?:import|from|const|export|default|function|return|false|true|new)\b|\b[A-Z]\w*\b)/g),n=document.createDocumentFragment();e.forEach((a,l)=>{if(l%2){let i=document.createElement("span");i.className=a.startsWith('"')?"str":/^[A-Z]/.test(a)?"type":"key",i.textContent=a,n.append(i)}else n.append(document.createTextNode(a))}),D("jsx").replaceChildren(n)}function yr(){let t=JSON.stringify(mn,null,2).replaceAll(`
`,`
  `),e=Ue==="react"?null:yv(ce.name,mn);Fl=e?Tv(Ue,e):ce.source.replace("__OPTIONS__",()=>t),Cb(Fl),vr&&URL.revokeObjectURL(vr),vr=URL.createObjectURL(new Blob([Fl],{type:"text/plain"})),D("save").href=vr,D("copyLabel").textContent="Copy code",Au.style.background=mn.theme==="dark"?"#10121a":"#f7f8fc",gr&&gr.render(J.default.createElement(e?gv:wb[ce.name],{nodes:e,p:{...mn},key:++Ob}))}function Db(t,e){let n=document.createElement("label"),a=t==="maxMB"?"Max MB":t.replace(/[A-Z]/g,u=>" "+u.toLowerCase()).replace(/^./,u=>u.toUpperCase());n.textContent=a;let l=Array.isArray(e),i=document.createElement(l?"select":"input");if(i.name=t,l){for(let u of e)i.add(new Option(String(u),u));i.value=mn[t]}else typeof e=="boolean"?(i.type="checkbox",i.checked=mn[t]):(i.type=t==="accent"?"color":"text",i.value=mn[t],i.maxLength=80);return i.oninput=()=>{mn[t]=i.type==="checkbox"?i.checked:l?e[i.selectedIndex]:i.value,yr()},n.append(i),n}function Gv(){let t={...ce.controls,theme:["light","dark"],accent:"#635bff",radius:[15,0,8,24]};mn=Object.fromEntries(Object.entries(t).map(([e,n])=>[e,Array.isArray(n)?n[0]:n])),Wa&&(mn.theme="dark"),D("fields").replaceChildren(...Object.entries(t).map(([e,n])=>Db(e,n))),yr()}function Vv(){let[t,e]=location.hash.slice(1).split("/");Ue=Object.hasOwn(jv,e)?e:"react",Lv(),ce=xu.find(a=>a.name===t)||xu[0],D("find").value="",Yf(),D("nav").classList.remove("open");let n=D("entries").querySelector("[aria-current]");n&&n.scrollIntoView({block:"nearest"}),D("name").textContent=ce.name,D("category").textContent=ce.group,D("intro").textContent=ce.info,Au.title=ce.name+" live preview",document.title=ce.name+" \xB7 PanelKit UI",Qv(),D("stage").classList.remove("phone"),D("device").setAttribute("aria-pressed","false"),D("deviceText").textContent="Mobile",D("codeBox").scrollTo(0,0),Gv(),window.scrollTo(0,0)}function _b(){let t=Au.contentDocument;!t||!t.getElementById("mount")||gr||(gr=(0,qv.createRoot)(t.getElementById("mount")),yr())}D("reset").onclick=Gv;D("device").onclick=()=>{let t=D("stage").classList.toggle("phone");D("device").setAttribute("aria-pressed",String(t)),D("deviceText").textContent=t?"Full width":"Mobile"};D("expand").onclick=()=>{let t=D("workbench").classList.toggle("wide");D("expand").setAttribute("aria-pressed",String(t)),D("expand").title=t?"Restore controls":"Expand preview"};function Xv(t,e,n,a){D(t).onclick=async()=>{try{await navigator.clipboard.writeText(e()),D(a).textContent="Copied"}catch{let l=document.createRange();l.selectNodeContents(D(n));let i=window.getSelection();i.removeAllRanges(),i.addRange(l),D(a).textContent="Ctrl/Cmd+C"}setTimeout(()=>D(a).textContent=t==="copy"?"Copy code":"Copy",1600)}}Xv("copy",()=>Fl,"jsx","copyLabel");Xv("copyInstall",()=>D("install").textContent,"install","installLabel");window.addEventListener("hashchange",Vv);Vv();Au.onload=_b;Au.srcdoc='<!doctype html><html lang="en"><head><link rel="stylesheet" href="preview.css?v=2.0.2"><style>body{margin:0} ::-webkit-scrollbar{width:7px;height:7px}::-webkit-scrollbar-thumb{background:#959aad66;border-radius:8px}</style></head><body><div id="mount"></div></body></html>';function Qv(){let t=pr.indexOf(ce.name);for(let[e,n]of[["prev",-1],["next",1]]){let a=pr[(t+n+pr.length)%pr.length];D(e).href="#"+a+Lf(),D(e).textContent=(n<0?"\u2190 ":"")+a+(n>0?" \u2192":"")}D("position").textContent=t+1+" / "+xu.length}})();
