(()=>{var fg=Object.create;var Cr=Object.defineProperty;var dg=Object.getOwnPropertyDescriptor;var mg=Object.getOwnPropertyNames;var pg=Object.getPrototypeOf,hg=Object.prototype.hasOwnProperty;var tn=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},vg=(e,t)=>{for(var n in t)Cr(e,n,{get:t[n],enumerable:!0})},gg=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of mg(t))!hg.call(e,l)&&l!==n&&Cr(e,l,{get:()=>t[l],enumerable:!(a=dg(t,l))||a.enumerable});return e};var rt=(e,t,n)=>(n=e!=null?fg(pg(e)):{},gg(t||!e||!e.__esModule?Cr(n,"default",{value:e,enumerable:!0}):n,e));var hd=tn(G=>{"use strict";var Or=Symbol.for("react.transitional.element"),yg=Symbol.for("react.portal"),bg=Symbol.for("react.fragment"),Sg=Symbol.for("react.strict_mode"),Ug=Symbol.for("react.profiler"),wg=Symbol.for("react.consumer"),xg=Symbol.for("react.context"),Ag=Symbol.for("react.forward_ref"),Tg=Symbol.for("react.suspense"),Ng=Symbol.for("react.memo"),cd=Symbol.for("react.lazy"),Cg=Symbol.for("react.activity"),Eg=Symbol.for("react.view_transition"),ad=Symbol.iterator;function zg(e){return e===null||typeof e!="object"?null:(e=ad&&e[ad]||e["@@iterator"],typeof e=="function"?e:null)}var rd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},od=Object.assign,sd={};function tl(e,t,n){this.props=e,this.context=t,this.refs=sd,this.updater=n||rd}tl.prototype.isReactComponent={};tl.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};tl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function fd(){}fd.prototype=tl.prototype;function kr(e,t,n){this.props=e,this.context=t,this.refs=sd,this.updater=n||rd}var Ir=kr.prototype=new fd;Ir.constructor=kr;od(Ir,tl.prototype);Ir.isPureReactComponent=!0;var ld=Array.isArray;function zr(){}var me={H:null,A:null,T:null,S:null},dd=Object.prototype.hasOwnProperty;function Dr(e,t,n){var a=n.ref;return{$$typeof:Or,type:e,key:t,ref:a!==void 0?a:null,props:n}}function Og(e,t){return Dr(e.type,t,e.props)}function _r(e){return typeof e=="object"&&e!==null&&e.$$typeof===Or}function kg(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var id=/\/+/g;function Er(e,t){return typeof e=="object"&&e!==null&&e.key!=null?kg(""+e.key):t.toString(36)}function Ig(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(zr,zr):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function el(e,t,n,a,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case Or:case yg:u=!0;break;case cd:return u=e._init,el(u(e._payload),t,n,a,l)}}if(u)return l=l(e),u=a===""?"."+Er(e,0):a,ld(l)?(n="",u!=null&&(n=u.replace(id,"$&/")+"/"),el(l,t,n,"",function(o){return o})):l!=null&&(_r(l)&&(l=Og(l,n+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(id,"$&/")+"/")+u)),t.push(l)),1;u=0;var c=a===""?".":a+":";if(ld(e))for(var r=0;r<e.length;r++)a=e[r],i=c+Er(a,r),u+=el(a,t,n,i,l);else if(r=zg(e),typeof r=="function")for(e=r.call(e),r=0;!(a=e.next()).done;)a=a.value,i=c+Er(a,r++),u+=el(a,t,n,i,l);else if(i==="object"){if(typeof e.then=="function")return el(Ig(e),t,n,a,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return u}function Ou(e,t,n){if(e==null)return e;var a=[],l=0;return el(e,a,"","",function(i){return t.call(n,i,l++)}),a}function Dg(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ud=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function md(e){var t=me.T,n={};n.types=t!==null?t.types:null,me.T=n;try{var a=e(),l=me.S;l!==null&&l(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(zr,ud)}catch(i){ud(i)}finally{t!==null&&n.types!==null&&(t.types=n.types),me.T=t}}function pd(e){var t=me.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else md(pd.bind(null,e))}var _g={map:Ou,forEach:function(e,t,n){Ou(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ou(e,function(){t++}),t},toArray:function(e){return Ou(e,function(t){return t})||[]},only:function(e){if(!_r(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};G.Activity=Cg;G.Children=_g;G.Component=tl;G.Fragment=bg;G.Profiler=Ug;G.PureComponent=kr;G.StrictMode=Sg;G.Suspense=Tg;G.ViewTransition=Eg;G.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=me;G.__COMPILER_RUNTIME={__proto__:null,c:function(e){return me.H.useMemoCache(e)}};G.addTransitionType=pd;G.cache=function(e){return function(){return e.apply(null,arguments)}};G.cacheSignal=function(){return null};G.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=od({},e.props),l=e.key;if(t!=null)for(i in t.key!==void 0&&(l=""+t.key),t)!dd.call(t,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&t.ref===void 0||(a[i]=t[i]);var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];a.children=u}return Dr(e.type,l,a)};G.createContext=function(e){return e={$$typeof:xg,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:wg,_context:e},e};G.createElement=function(e,t,n){var a,l={},i=null;if(t!=null)for(a in t.key!==void 0&&(i=""+t.key),t)dd.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=t[a]);var u=arguments.length-2;if(u===1)l.children=n;else if(1<u){for(var c=Array(u),r=0;r<u;r++)c[r]=arguments[r+2];l.children=c}if(e&&e.defaultProps)for(a in u=e.defaultProps,u)l[a]===void 0&&(l[a]=u[a]);return Dr(e,i,l)};G.createRef=function(){return{current:null}};G.forwardRef=function(e){return{$$typeof:Ag,render:e}};G.isValidElement=_r;G.lazy=function(e){return{$$typeof:cd,_payload:{_status:-1,_result:e},_init:Dg}};G.memo=function(e,t){return{$$typeof:Ng,type:e,compare:t===void 0?null:t}};G.startTransition=md;G.unstable_useCacheRefresh=function(){return me.H.useCacheRefresh()};G.use=function(e){return me.H.use(e)};G.useActionState=function(e,t,n){return me.H.useActionState(e,t,n)};G.useCallback=function(e,t){return me.H.useCallback(e,t)};G.useContext=function(e){return me.H.useContext(e)};G.useDebugValue=function(){};G.useDeferredValue=function(e,t){return me.H.useDeferredValue(e,t)};G.useEffect=function(e,t){return me.H.useEffect(e,t)};G.useEffectEvent=function(e){return me.H.useEffectEvent(e)};G.useId=function(){return me.H.useId()};G.useImperativeHandle=function(e,t,n){return me.H.useImperativeHandle(e,t,n)};G.useInsertionEffect=function(e,t){return me.H.useInsertionEffect(e,t)};G.useLayoutEffect=function(e,t){return me.H.useLayoutEffect(e,t)};G.useMemo=function(e,t){return me.H.useMemo(e,t)};G.useOptimistic=function(e,t){return me.H.useOptimistic(e,t)};G.useReducer=function(e,t,n){return me.H.useReducer(e,t,n)};G.useRef=function(e){return me.H.useRef(e)};G.useState=function(e){return me.H.useState(e)};G.useSyncExternalStore=function(e,t,n){return me.H.useSyncExternalStore(e,t,n)};G.useTransition=function(){return me.H.useTransition()};G.version="19.3.1"});var wn=tn((US,vd)=>{"use strict";vd.exports=hd()});var yd=tn(ku=>{"use strict";var Mg=Symbol.for("react.transitional.element"),Rg=Symbol.for("react.fragment");function gd(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var l in t)l!=="key"&&(n[l]=t[l])}else n=t;return t=n.ref,{$$typeof:Mg,type:e,key:a,ref:t!==void 0?t:null,props:n}}ku.Fragment=Rg;ku.jsx=gd;ku.jsxs=gd});var Gn=tn((xS,bd)=>{"use strict";bd.exports=yd()});var Rd=tn(be=>{"use strict";function Jr(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,l=e[a];if(0<Du(l,t))e[a]=t,e[n]=l,n=a;else break e}}function an(e){return e.length===0?null:e[0]}function Mu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,l=e.length,i=l>>>1;a<i;){var u=2*(a+1)-1,c=e[u],r=u+1,o=e[r];if(0>Du(c,n))r<l&&0>Du(o,c)?(e[a]=o,e[r]=n,a=r):(e[a]=c,e[u]=n,a=u);else if(r<l&&0>Du(o,n))e[a]=o,e[r]=n,a=r;else break e}}return t}function Du(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}be.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Cd=performance,be.unstable_now=function(){return Cd.now()}):(Xr=Date,Ed=Xr.now(),be.unstable_now=function(){return Xr.now()-Ed});var Cd,Xr,Ed,An=[],Wn=[],Kg=1,It=null,Fe=3,Fr=!1,xi=!1,Ai=!1,Pr=!1,kd=typeof setTimeout=="function"?setTimeout:null,Id=typeof clearTimeout=="function"?clearTimeout:null,zd=typeof setImmediate<"u"?setImmediate:null;function _u(e){for(var t=an(Wn);t!==null;){if(t.callback===null)Mu(Wn);else if(t.startTime<=e)Mu(Wn),t.sortIndex=t.expirationTime,Jr(An,t);else break;t=an(Wn)}}function $r(e){if(Ai=!1,_u(e),!xi)if(an(An)!==null)xi=!0,cl||(cl=!0,ul());else{var t=an(Wn);t!==null&&eo($r,t.startTime-e)}}var cl=!1,Ti=-1,Dd=5,_d=-1;function Md(){return Pr?!0:!(be.unstable_now()-_d<Dd)}function Zr(){if(Pr=!1,cl){var e=be.unstable_now();_d=e;var t=!0;try{e:{xi=!1,Ai&&(Ai=!1,Id(Ti),Ti=-1),Fr=!0;var n=Fe;try{t:{for(_u(e),It=an(An);It!==null&&!(It.expirationTime>e&&Md());){var a=It.callback;if(typeof a=="function"){It.callback=null,Fe=It.priorityLevel;var l=a(It.expirationTime<=e);if(e=be.unstable_now(),typeof l=="function"){It.callback=l,_u(e),t=!0;break t}It===an(An)&&Mu(An),_u(e)}else Mu(An);It=an(An)}if(It!==null)t=!0;else{var i=an(Wn);i!==null&&eo($r,i.startTime-e),t=!1}}break e}finally{It=null,Fe=n,Fr=!1}t=void 0}}finally{t?ul():cl=!1}}}var ul;typeof zd=="function"?ul=function(){zd(Zr)}:typeof MessageChannel<"u"?(Kr=new MessageChannel,Od=Kr.port2,Kr.port1.onmessage=Zr,ul=function(){Od.postMessage(null)}):ul=function(){kd(Zr,0)};var Kr,Od;function eo(e,t){Ti=kd(function(){e(be.unstable_now())},t)}be.unstable_IdlePriority=5;be.unstable_ImmediatePriority=1;be.unstable_LowPriority=4;be.unstable_NormalPriority=3;be.unstable_Profiling=null;be.unstable_UserBlockingPriority=2;be.unstable_cancelCallback=function(e){e.callback=null};be.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Dd=0<e?Math.floor(1e3/e):5};be.unstable_getCurrentPriorityLevel=function(){return Fe};be.unstable_next=function(e){switch(Fe){case 1:case 2:case 3:var t=3;break;default:t=Fe}var n=Fe;Fe=t;try{return e()}finally{Fe=n}};be.unstable_requestPaint=function(){Pr=!0};be.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Fe;Fe=e;try{return t()}finally{Fe=n}};be.unstable_scheduleCallback=function(e,t,n){var a=be.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:Kg++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>a?(e.sortIndex=n,Jr(Wn,e),an(An)===null&&e===an(Wn)&&(Ai?(Id(Ti),Ti=-1):Ai=!0,eo($r,n-a))):(e.sortIndex=l,Jr(An,e),xi||Fr||(xi=!0,cl||(cl=!0,ul()))),e};be.unstable_shouldYield=Md;be.unstable_wrapCallback=function(e){var t=Fe;return function(){var n=Fe;Fe=t;try{return e.apply(this,arguments)}finally{Fe=n}}}});var Hd=tn((NS,Bd)=>{"use strict";Bd.exports=Rd()});var Ld=tn(Pe=>{"use strict";var Jg=wn();function jd(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Vn(){}var at={d:{f:Vn,r:function(){throw Error(jd(522))},D:Vn,C:Vn,L:Vn,m:Vn,X:Vn,S:Vn,M:Vn},p:0,findDOMNode:null},Fg=Symbol.for("react.portal"),Pg=Symbol.for("react.recoverable"),qd=Symbol.for("react.optimistic_key");function $g(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Fg,key:a==null?null:a===qd?qd:""+a,children:e,containerInfo:t,implementation:n}}var Ni=Jg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ru(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Pe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=at;Pe.browser=function(e){return{$$typeof:Pg,_reason:e}};Pe.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(jd(299));return $g(e,t,null,n)};Pe.flushSync=function(e){var t=Ni.T,n=at.p;try{if(Ni.T=null,at.p=2,e)return e()}finally{Ni.T=t,at.p=n,at.d.f()}};Pe.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,at.d.C(e,t))};Pe.prefetchDNS=function(e){typeof e=="string"&&at.d.D(e)};Pe.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Ru(n,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,i=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?at.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:i}):n==="script"&&at.d.X(e,{crossOrigin:a,integrity:l,fetchPriority:i,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Pe.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Ru(t.as,t.crossOrigin);at.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&at.d.M(e)};Pe.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Ru(n,t.crossOrigin);at.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Pe.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Ru(t.as,t.crossOrigin);at.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else at.d.m(e)};Pe.requestFormReset=function(e){at.d.r(e)};Pe.unstable_batchedUpdates=function(e,t){return e(t)};Pe.useFormState=function(e,t,n){return Ni.H.useFormState(e,t,n)};Pe.useFormStatus=function(){return Ni.H.useHostTransitionStatus()};Pe.version="19.3.1"});var Wd=tn((ES,Gd)=>{"use strict";function Yd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Yd)}catch(e){console.error(e)}}Yd(),Gd.exports=Ld()});var Ov=tn(gr=>{"use strict";var De=Hd(),zp=wn(),ey=Wd();function T(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Op(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function mu(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function kp(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ip(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Vd(e){if(mu(e)!==e)throw Error(T(188))}function ty(e){var t=e.alternate;if(!t){if(t=mu(e),t===null)throw Error(T(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Vd(l),e;if(i===a)return Vd(l),t;i=i.sibling}throw Error(T(188))}if(n.return!==a.return)n=l,a=i;else{for(var u=!1,c=l.child;c;){if(c===n){u=!0,n=l,a=i;break}if(c===a){u=!0,a=l,n=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===n){u=!0,n=i,a=l;break}if(c===a){u=!0,a=i,n=l;break}c=c.sibling}if(!u)throw Error(T(189))}}if(n.alternate!==a)throw Error(T(190))}if(n.tag!==3)throw Error(T(188));return n.stateNode.current===n?e:t}function Dp(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Dp(e),t!==null)return t;e=e.sibling}return null}function ht(e,t,n,a,l,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&ht(e.child,t,n,a,l,i))return!0;e=e.sibling}return!1}function Xa(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Qd(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function _p(e){var t=[null,null],n=Xa(e);return n===null||Mp(t,e,n.child,{foundSelf:!1}),t}function Mp(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Mp(e,t,n.child,a))return!0;n=n.sibling}return!1}function Ie(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(T(559))}}var pl=null,Do=null;function ny(e,t,n){return e===n?!0:e===t?(pl=e,!0):!1}function ay(e,t,n){return e===n?(Do=e,!1):e===t?(Do!==null&&(pl=e),!0):!1}function Xd(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function _o(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var i=t;i;i=n(i))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var fe=Object.assign,ly=Symbol.for("react.element"),Bu=Symbol.for("react.transitional.element"),Di=Symbol.for("react.portal"),hl=Symbol.for("react.fragment"),Rp=Symbol.for("react.strict_mode"),Mo=Symbol.for("react.profiler"),Bp=Symbol.for("react.consumer"),sn=Symbol.for("react.context"),Ws=Symbol.for("react.forward_ref"),Ro=Symbol.for("react.suspense"),Bo=Symbol.for("react.suspense_list"),Vs=Symbol.for("react.memo"),Kn=Symbol.for("react.lazy"),Ho=Symbol.for("react.activity"),iy=Symbol.for("react.legacy_hidden"),uy=Symbol.for("react.memo_cache_sentinel"),qo=Symbol.for("react.view_transition"),cy=Symbol.for("react.recoverable"),Zd=Symbol.iterator;function Ci(e){return e===null||typeof e!="object"?null:(e=Zd&&e[Zd]||e["@@iterator"],typeof e=="function"?e:null)}var ry=Symbol.for("react.client.reference");function jo(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ry?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case hl:return"Fragment";case Mo:return"Profiler";case Rp:return"StrictMode";case Ro:return"Suspense";case Bo:return"SuspenseList";case Ho:return"Activity";case qo:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Di:return"Portal";case sn:return e.displayName||"Context";case Bp:return(e._context.displayName||"Context")+".Consumer";case Ws:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vs:return t=e.displayName||null,t!==null?t:jo(e.type)||"Memo";case Kn:t=e._payload,e=e._init;try{return jo(e(t))}catch{}}return null}var _i=Array.isArray,L=zp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te=ey.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_a={pending:!1,data:null,method:null,action:null},Lo=[],vl=-1;function gn(e){return{current:e}}function We(e){0>vl||(e.current=Lo[vl],Lo[vl]=null,vl--)}function ge(e,t){vl++,Lo[vl]=e.current,e.current=t}var pn=gn(null),Fi=gn(null),la=gn(null),xc=gn(null);function Ac(e,t){switch(ge(la,t),ge(Fi,e),ge(pn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?rp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=rp(t),e=iv(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}We(pn),ge(pn,e)}function Rl(){We(pn),We(Fi),We(la)}function Yo(e){var t=e.memoizedState;t!==null&&(Ql._currentValue=t.memoizedState,ge(xc,e)),t=pn.current;var n=iv(t,e.type);t!==n&&(ge(Fi,e),ge(pn,n))}function Tc(e){Fi.current===e&&(We(pn),We(Fi)),xc.current===e&&(We(xc),Ql._currentValue=_a)}var to,Kd;function Xn(e){if(to===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);to=t&&t[1]||"",Kd=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+to+e+Kd}var no=!1;function ao(e,t){if(!e||no)return"";no=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var m=function(){throw Error()};if(Object.defineProperty(m.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(m,[])}catch(b){var f=b}Reflect.construct(e,[],m)}else{try{m.call()}catch(b){f=b}m=!1;try{var v=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),m=!0,new e}finally{m&&(v!==void 0?Object.defineProperty(e.prototype,"props",v):delete e.prototype.props)}}}else{try{throw Error()}catch(b){f=b}(m=e())&&typeof m.catch=="function"&&m.catch(function(){})}}catch(b){if(b&&f&&typeof b.stack=="string")return[b.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var r=u.split(`
`),o=c.split(`
`);for(l=a=0;a<r.length&&!r[a].includes("DetermineComponentFrameRoot");)a++;for(;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;if(a===r.length||l===o.length)for(a=r.length-1,l=o.length-1;1<=a&&0<=l&&r[a]!==o[l];)l--;for(;1<=a&&0<=l;a--,l--)if(r[a]!==o[l]){if(a!==1||l!==1)do if(a--,l--,0>l||r[a]!==o[l]){var s=`
`+r[a].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=a&&0<=l);break}}}finally{no=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Xn(n):""}function oy(e,t){switch(e.tag){case 26:case 27:case 5:return Xn(e.type);case 16:return Xn("Lazy");case 13:return e.child!==t&&t!==null?Xn("Suspense Fallback"):Xn("Suspense");case 19:return Xn("SuspenseList");case 0:case 15:return ao(e.type,!1);case 11:return ao(e.type.render,!1);case 1:return ao(e.type,!0);case 31:return Xn("Activity");case 30:return Xn("ViewTransition");default:return""}}function Jd(e){try{var t="",n=null;do t+=oy(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Go=Object.prototype.hasOwnProperty,Qs=De.unstable_scheduleCallback,lo=De.unstable_cancelCallback,sy=De.unstable_shouldYield,fy=De.unstable_requestPaint,xt=De.unstable_now,dy=De.unstable_getCurrentPriorityLevel,Hp=De.unstable_ImmediatePriority,qp=De.unstable_UserBlockingPriority,Nc=De.unstable_NormalPriority,my=De.unstable_LowPriority,jp=De.unstable_IdlePriority,py=De.log,hy=De.unstable_setDisableYieldValue,pu=null,At=null;function Pn(e){if(typeof py=="function"&&hy(e),At&&typeof At.setStrictMode=="function")try{At.setStrictMode(pu,e)}catch{}}var Tt=Math.clz32?Math.clz32:yy,vy=Math.log,gy=Math.LN2;function yy(e){return e>>>=0,e===0?32:31-(vy(e)/gy|0)|0}var Hu=256,qu=262144,ju=4194304;function za(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Pc(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?l=za(a):(u&=c,u!==0?l=za(u):n||(n=c&~e,n!==0&&(l=za(n))))):(c=a&~i,c!==0?l=za(c):u!==0?l=za(u):n||(n=a&~e,n!==0&&(l=za(n)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:l}function hu(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Lp(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Tt(n),l=1<<a;t|=e[a],n&=~l}return t}function by(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Yp(){var e=ju;return ju<<=1,(ju&62914560)===0&&(ju=4194304),e}function io(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vu(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Sy(e,t,n,a,l,i){var u=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var c=e.entanglements,r=e.expirationTimes,o=e.hiddenUpdates;for(n=u&~n;0<n;){var s=31-Tt(n),m=1<<s;c[s]=0,r[s]=-1;var f=o[s];if(f!==null)for(o[s]=null,s=0;s<f.length;s++){var v=f[s];v!==null&&(v.lane&=-536870913)}n&=~m}a!==0&&Gp(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function Gp(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Tt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Wp(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Tt(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function Vp(e,t){var n=t&-t;return n=(n&42)!==0?1:Xs(n),(n&(e.suspendedLanes|t))!==0?0:n}function Xs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Zs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Qp(){var e=te.p;return e!==0?e:(e=window.event,e===void 0?32:Cv(e.type))}function Fd(e,t){var n=te.p;try{return te.p=e,t()}finally{te.p=n}}var Bn=Math.random().toString(36).slice(2),Ye="__reactFiber$"+Bn,vt="__reactProps$"+Bn,Kl="__reactContainer$"+Bn,Pd="__reactEvents$"+Bn,Uy="__reactListeners$"+Bn,wy="__reactHandles$"+Bn,$d="__reactResources$"+Bn,gu="__reactMarker$"+Bn,Cc="__reactLoad$"+Bn;function $c(e){delete e[Ye],delete e[vt],delete e[Uy],delete e[wy]}function Ia(e){var t;if(t=e[Ye])return t;for(var n=e.parentNode;n;){if(t=n[Kl]||n[Ye]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=vp(e);e!==null;){if(n=e[Ye])return n;e=vp(e)}return t}e=n,n=e.parentNode}return null}function Jl(e){if(e=e[Ye]||e[Kl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Mi(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(T(33))}function Nl(e){var t=e[$d];return t||(t=e[$d]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Be(e){e[gu]=!0}function Xp(e){e[Cc]=void 0}var Zp=new Set,Kp={};function Za(e,t){Bl(e,t),Bl(e+"Capture",t)}function Bl(e,t){for(Kp[e]=t,e=0;e<t.length;e++)Zp.add(t[e])}var xy=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),em={},tm={};function Ay(e){return Go.call(tm,e)?!0:Go.call(em,e)?!1:xy.test(e)?tm[e]=!0:(em[e]=!0,!1)}var P=!1;function nm(){var e=P;return P=!1,e}function lc(e,t,n){if(Ay(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Lu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Tn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function bt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Jp(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ty(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wo(e){if(!e._valueTracker){var t=Jp(e)?"checked":"value";e._valueTracker=Ty(e,t,""+e[t])}}function Fp(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Jp(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var Ny=/[\n"\\]/g;function Bt(e){return e.replace(Ny,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Vo(e,t,n,a,l,i,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+bt(t)):e.value!==""+bt(t)&&(e.value=""+bt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?uo(e,bt(e.value)):uo(e,bt(t)):n!=null?uo(e,bt(n)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+bt(c):e.removeAttribute("name")}function Pp(e,t,n,a,l,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Wo(e);return}n=n!=null?""+bt(n):"",t=t!=null?""+bt(t):n,c||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),Wo(e)}function uo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Cl(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+bt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function $p(e,t,n){if(t!=null&&(t=""+bt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+bt(n):""}function eh(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(T(92));if(_i(a)){if(1<a.length)throw Error(T(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=bt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Wo(e)}function Hl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Cy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function am(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Cy.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function th(e,t,n){if(t!=null&&typeof t!="object")throw Error(T(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",P=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(am(e,l,a),P=!0)}else for(var i in t)t.hasOwnProperty(i)&&am(e,i,t[i])}function Ks(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ey=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ic(e){return zy.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function fn(){}var Qo=null;function Js(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gl=null,El=null;function lm(e){var t=Jl(e);if(t&&(e=t.stateNode)){var n=e[vt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Vo(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Bt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[vt]||null;if(!l)throw Error(T(90));Vo(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Fp(a)}break e;case"textarea":$p(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Cl(e,!!n.multiple,t,!1)}}}var co=!1;function nh(e,t,n){if(co)return e(t,n);co=!0;try{var a=e(t);return a}finally{if(co=!1,(gl!==null||El!==null)&&(mr(),gl&&(t=gl,e=El,El=gl=null,lm(t),e)))for(t=0;t<e.length;t++)lm(e[t])}}function Pi(e,t){var n=e.stateNode;if(n===null)return null;var a=n[vt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(T(231,t,typeof n));return n}var kn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xo=!1;if(kn)try{rl={},Object.defineProperty(rl,"passive",{get:function(){Xo=!0}}),window.addEventListener("test",rl,rl),window.removeEventListener("test",rl,rl)}catch{Xo=!1}var rl,$n=null,Fs=null,uc=null;function ah(){if(uc)return uc;var e,t=Fs,n=t.length,a,l="value"in $n?$n.value:$n.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var u=n-e;for(a=1;a<=u&&t[n-a]===l[i-a];a++);return uc=l.slice(e,1<a?1-a:void 0)}function cc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Yu(){return!0}function im(){return!1}function ct(e){function t(n,a,l,i,u){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Yu:im,this.isPropagationStopped=im,this}return fe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Yu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Yu)},persist:function(){},isPersistent:Yu}),t}var ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},er=ct(ba),yu=fe({},ba,{view:0,detail:0}),Oy=ct(yu),ro,oo,Ei,tr=fe({},yu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ps,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ei&&(Ei&&e.type==="mousemove"?(ro=e.screenX-Ei.screenX,oo=e.screenY-Ei.screenY):oo=ro=0,Ei=e),ro)},movementY:function(e){return"movementY"in e?e.movementY:oo}}),um=ct(tr),ky=fe({},tr,{dataTransfer:0}),Iy=ct(ky),Dy=fe({},yu,{relatedTarget:0}),so=ct(Dy),_y=fe({},ba,{animationName:0,elapsedTime:0,pseudoElement:0}),My=ct(_y),Ry=fe({},ba,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),By=ct(Ry),Hy=fe({},ba,{data:0}),cm=ct(Hy),qy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ly={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yy(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ly[e])?!!t[e]:!1}function Ps(){return Yy}var Gy=fe({},yu,{key:function(e){if(e.key){var t=qy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=cc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?jy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ps,charCode:function(e){return e.type==="keypress"?cc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?cc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Wy=ct(Gy),Vy=fe({},tr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rm=ct(Vy),Qy=fe({},ba,{submitter:0}),Xy=ct(Qy),Zy=fe({},yu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ps}),Ky=ct(Zy),Jy=fe({},ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fy=ct(Jy),Py=fe({},tr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),$y=ct(Py),e1=fe({},ba,{newState:0,oldState:0,source:0}),t1=ct(e1),n1=[9,13,27,32],$s=kn&&"CompositionEvent"in window,Hi=null;kn&&"documentMode"in document&&(Hi=document.documentMode);var a1=kn&&"TextEvent"in window&&!Hi,lh=kn&&(!$s||Hi&&8<Hi&&11>=Hi),om=" ",sm=!1;function ih(e,t){switch(e){case"keyup":return n1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function uh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yl=!1;function l1(e,t){switch(e){case"compositionend":return uh(t);case"keypress":return t.which!==32?null:(sm=!0,om);case"textInput":return e=t.data,e===om&&sm?null:e;default:return null}}function i1(e,t){if(yl)return e==="compositionend"||!$s&&ih(e,t)?(e=ah(),uc=Fs=$n=null,yl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return lh&&t.locale!=="ko"?null:t.data;default:return null}}var u1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!u1[e.type]:t==="textarea"}function ch(e,t,n,a){gl?El?El.push(a):El=[a]:gl=a,t=Kc(t,"onChange"),0<t.length&&(n=new er("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var qi=null,$i=null;function c1(e){nv(e,0)}function nr(e){var t=Mi(e);if(Fp(t))return e}function dm(e,t){if(e==="change")return t}var rh=!1;kn&&(kn?(Wu="oninput"in document,Wu||(fo=document.createElement("div"),fo.setAttribute("oninput","return;"),Wu=typeof fo.oninput=="function"),Gu=Wu):Gu=!1,rh=Gu&&(!document.documentMode||9<document.documentMode));var Gu,Wu,fo;function mm(){qi&&(qi.detachEvent("onpropertychange",oh),$i=qi=null)}function oh(e){if(e.propertyName==="value"&&nr($i)){var t=[];ch(t,$i,e,Js(e)),nh(c1,t)}}function r1(e,t,n){e==="focusin"?(mm(),qi=t,$i=n,qi.attachEvent("onpropertychange",oh)):e==="focusout"&&mm()}function o1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return nr($i)}function s1(e,t){if(e==="click")return nr(t)}function f1(e,t){if(e==="input"||e==="change")return nr(t)}function d1(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ct=typeof Object.is=="function"?Object.is:d1;function eu(e,t){if(Ct(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Go.call(t,l)||!Ct(e[l],t[l]))return!1}return!0}function Zo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function pm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function hm(e,t){var n=pm(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=pm(n)}}function sh(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?sh(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function fh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zo(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zo(e.document)}return t}function ef(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var m1=kn&&"documentMode"in document&&11>=document.documentMode,bl=null,Ko=null,ji=null,Jo=!1;function vm(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jo||bl==null||bl!==Zo(a)||(a=bl,"selectionStart"in a&&ef(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ji&&eu(ji,a)||(ji=a,a=Kc(Ko,"onSelect"),0<a.length&&(t=new er("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=bl)))}function Ca(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Sl={animationend:Ca("Animation","AnimationEnd"),animationiteration:Ca("Animation","AnimationIteration"),animationstart:Ca("Animation","AnimationStart"),transitionrun:Ca("Transition","TransitionRun"),transitionstart:Ca("Transition","TransitionStart"),transitioncancel:Ca("Transition","TransitionCancel"),transitionend:Ca("Transition","TransitionEnd")},mo={},dh={};kn&&(dh=document.createElement("div").style,"AnimationEvent"in window||(delete Sl.animationend.animation,delete Sl.animationiteration.animation,delete Sl.animationstart.animation),"TransitionEvent"in window||delete Sl.transitionend.transition);function Ka(e){if(mo[e])return mo[e];if(!Sl[e])return e;var t=Sl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in dh)return mo[e]=t[n];return e}var mh=Ka("animationend"),ph=Ka("animationiteration"),hh=Ka("animationstart"),p1=Ka("transitionrun"),h1=Ka("transitionstart"),v1=Ka("transitioncancel"),vh=Ka("transitionend"),gh=new Map,Fo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Fo.push("scrollEnd");function $t(e,t){gh.set(e,t),Za(t,[e])}var g1=0;function In(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Pt.identifierPrefix;var n=g1++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function gm(e){if(e==null||typeof e=="string")return e;var t=null,n=Ml;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function Hn(e,t){return e=gm(e),t=gm(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ec=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},_t=[],Ul=0,tf=0;function ar(){for(var e=Ul,t=tf=Ul=0;t<e;){var n=_t[t];_t[t++]=null;var a=_t[t];_t[t++]=null;var l=_t[t];_t[t++]=null;var i=_t[t];if(_t[t++]=null,a!==null&&l!==null){var u=a.pending;u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l}i!==0&&yh(n,l,i)}}function lr(e,t,n,a){_t[Ul++]=e,_t[Ul++]=t,_t[Ul++]=n,_t[Ul++]=a,tf|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function nf(e,t,n,a){return lr(e,t,n,a),zc(e)}function Ja(e,t){return lr(e,null,null,t),zc(e)}function yh(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-Tt(n),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),i):null}function zc(e){if(50<Ji)throw Ji=0,gc=null,Error(T(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var wl={};function y1(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mt(e,t,n,a){return new y1(e,t,n,a)}function af(e){return e=e.prototype,!(!e||!e.isReactComponent)}function zn(e,t){var n=e.alternate;return n===null?(n=mt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function bh(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function rc(e,t,n,a,l,i){var u=0;if(a=e,typeof a=="function")af(a)&&(u=1);else if(typeof a=="string")u=Wb(e,n,pn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Ho:return e=mt(31,n,t,l),e.elementType=Ho,e.lanes=i,e;case hl:return Ma(n.children,l,i,t);case Rp:u=8,l|=24;break;case Mo:return e=mt(12,n,t,l|2),e.elementType=Mo,e.lanes=i,e;case Ro:return e=mt(13,n,t,l),e.elementType=Ro,e.lanes=i,e;case Bo:return e=mt(19,n,t,l),e.elementType=Bo,e.lanes=i,e;case iy:case qo:return e=l|32,e=mt(30,n,t,e),e.elementType=qo,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case sn:u=10;break e;case Bp:u=9;break e;case Ws:u=11;break e;case Vs:u=14;break e;case Kn:u=16,a=null;break e}u=29,n=Error(T(130,e===null?"null":typeof e,"")),a=null}return t=mt(u,n,t,l),t.elementType=e,t.type=a,t.lanes=i,t}function Ma(e,t,n,a){return e=mt(7,e,a,t),e.lanes=n,e}function po(e,t,n){return e=mt(6,e,null,t),e.lanes=n,e}function Sh(e){var t=mt(18,null,null,0);return t.stateNode=e,t}function ho(e,t,n){return t=mt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ym=new WeakMap;function Ht(e,t){if(typeof e=="object"&&e!==null){var n=ym.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Jd(t)},ym.set(e,t),t)}return{value:e,source:t,stack:Jd(t)}}var xl=[],Al=0,Oc=null,tu=0,Mt=[],Rt=0,pa=null,dn=1,mn="";function Cn(e,t){xl[Al++]=tu,xl[Al++]=Oc,Oc=e,tu=t}function Uh(e,t,n){Mt[Rt++]=dn,Mt[Rt++]=mn,Mt[Rt++]=pa,pa=e;var a=dn;e=mn;var l=32-Tt(a)-1;a&=~(1<<l),n+=1;var i=32-Tt(t)+l;if(30<i){var u=l-l%5;i=(a&(1<<u)-1).toString(32),a>>=u,l-=u,dn=1<<32-Tt(t)+l|n<<l|a,mn=i+e}else dn=1<<i|n<<l|a,mn=e}function ir(e){e.return!==null&&(Cn(e,1),Uh(e,1,0))}function lf(e){for(;e===Oc;)Oc=xl[--Al],xl[Al]=null,tu=xl[--Al],xl[Al]=null;for(;e===pa;)pa=Mt[--Rt],Mt[Rt]=null,mn=Mt[--Rt],Mt[Rt]=null,dn=Mt[--Rt],Mt[Rt]=null}function wh(e,t){Mt[Rt++]=dn,Mt[Rt++]=mn,Mt[Rt++]=pa,dn=t.id,mn=t.overflow,pa=e}var He=null,ve=null,V=!1,ia=null,qt=!1,Po=Error(T(519));function ha(e){var t=Error(T(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw nu(Ht(t,e)),Po}function bm(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Ye]=e,t[vt]=a,n){case"dialog":Z("cancel",t),Z("close",t);break;case"iframe":case"object":case"embed":Z("load",t);break;case"video":case"audio":for(n=0;n<uu.length;n++)Z(uu[n],t);break;case"source":Z("error",t);break;case"img":case"image":case"link":Z("error",t),Z("load",t);break;case"details":Z("toggle",t);break;case"input":Z("invalid",t),Pp(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Z("invalid",t);break;case"textarea":Z("invalid",t),eh(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||lv(t.textContent,n)?(a.popover!=null&&(Z("beforetoggle",t),Z("toggle",t)),a.onScroll!=null&&Z("scroll",t),a.onScrollEnd!=null&&Z("scrollend",t),a.onClick!=null&&(t.onclick=fn),t=!0):t=!1,t||ha(e,!0)}function kc(e){for(He=e.return;He;)switch(He.tag){case 5:case 31:case 13:qt=!1;return;case 27:case 3:qt=!0;return;default:He=He.return}}function ol(e){if(e!==He)return!1;if(!V)return kc(e),V=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Rs(e.type,e.memoizedProps)),n=!n),n&&ve&&ha(e),kc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));ve=hp(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));ve=hp(e)}else t===27?(t=ve,Sa(e.type)?(e=js,js=null,ve=e):ve=t):ve=He?jt(e.stateNode.nextSibling):null;return!0}function qa(){ve=He=null,V=!1}function vo(){var e=ia;return e!==null&&(ft===null?ft=e:ft.push.apply(ft,e),ia=null),e}function nu(e){ia===null?ia=[e]:ia.push(e)}var $o=gn(null),Fa=null,En=null;function ea(e,t,n){ge($o,t._currentValue),t._currentValue=n}function On(e){e._currentValue=$o.current,We($o)}function oc(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function es(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=l;for(var r=0;r<t.length;r++)if(c.context===t[r]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),oc(i.return,n,e),a||(u=null);break e}i=c.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(T(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),oc(u,n,e),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,u=l.alternate,u!==null&&(u.lanes|=n),oc(l.return,n,e),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===e){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function ja(e,t,n,a){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(T(387));if(u=u.memoizedProps,u!==null){var c=l.type;Ct(l.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(l===xc.current){if(u=l.alternate,u===null)throw Error(T(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Ql):e=[Ql])}l=l.return}return e!==null&&es(t,e,n,a),t.flags|=262144,e!==null}function Ic(e){for(e=e.firstContext;e!==null;){if(!Ct(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function La(e){Fa=e,En=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ge(e){return xh(Fa,e)}function Vu(e,t){return Fa===null&&La(e),xh(e,t)}function xh(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},En===null){if(e===null)throw Error(T(308));En=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else En=En.next=t;return n}var b1=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},S1=De.unstable_scheduleCallback,U1=De.unstable_NormalPriority,Ee={$$typeof:sn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function uf(){return{controller:new b1,data:new Map,refCount:0}}function bu(e){e.refCount--,e.refCount===0&&S1(U1,function(){e.controller.abort()})}function Sm(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var Ri=null;function w1(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Li=null,ts=0,Ya=0,zl=null;function x1(e,t){if(Li===null){var n=Li=[];ts=0,Ya=_f(),zl={status:"pending",value:void 0,then:function(a){n.push(a)}}}return ts++,t.then(Um,Um),t}function Um(){if(--ts===0&&(Ri=null,Li!==null)){zl!==null&&(zl.status="fulfilled");var e=Li;Li=null,Ya=0,zl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function A1(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var wm=L.S;L.S=function(e,t){if(L0=xt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&x1(e,t),Ri!==null)for(var n=Gl;n!==null;)Sm(n,Ri),n=n.next;if(n=e.types,n!==null){for(var a=Gl;a!==null;)Sm(a,n),a=a.next;if(Ya!==0){a=Ri,a===null&&(a=Ri=[]);for(var l=0;l<n.length;l++){var i=n[l];a.indexOf(i)===-1&&a.push(i)}}}wm!==null&&wm(e,t)};var Ra=gn(null);function cf(){var e=Ra.current;return e!==null?e:se.pooledCache}function sc(e,t){t===null?ge(Ra,Ra.current):ge(Ra,t.pool)}function Ah(){var e=cf();return e===null?null:{parent:Ee._currentValue,pool:e}}var Fl=Error(T(460)),rf=Error(T(474)),ur=Error(T(542)),Dc={then:function(){}};function xm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Th(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(fn,fn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Tm(e),e===void 0&&!("reason"in t)?Error(T(600)):e;default:if(typeof t.status=="string")t.then(fn,fn);else{if(e=se,e!==null&&100<e.shellSuspendCounter)throw Error(T(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Tm(e),e}throw Ba=t,Fl}}function Oa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ba=n,Fl):n}}var Ba=null;function Am(){if(Ba===null)throw Error(T(459));var e=Ba;return Ba=null,e}function Tm(e){if(e===Fl||e===ur)throw Error(T(483))}var Ol=null,au=0;function Qu(e){var t=au;return au+=1,Ol===null&&(Ol=[]),Th(Ol,e,t)}function Qn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Xu(e,t){throw t.$$typeof===ly?Error(T(525)):(e=Object.prototype.toString.call(t),Error(T(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Nh(e){function t(g,p){if(e){var d=g.deletions;d===null?(g.deletions=[p],g.flags|=16):d.push(p)}}function n(g,p){if(!e)return null;for(;p!==null;)t(g,p),p=p.sibling;return null}function a(g){for(var p=new Map;g!==null;)g.key===null?p.set(g.index,g):p.set(g.key,g),g=g.sibling;return p}function l(g,p){return g=zn(g,p),g.index=0,g.sibling=null,g}function i(g,p,d){return g.index=d,e?(d=g.alternate,d!==null?(d=d.index,d<p?(g.flags|=2,p):d):(g.flags|=134217730,p)):(g.flags|=1048576,p)}function u(g){return e&&g.alternate===null&&(g.flags|=134217730),g}function c(g,p,d,y){return p===null||p.tag!==6?(p=po(d,g.mode,y),p.return=g,p):(p=l(p,d),p.return=g,p)}function r(g,p,d,y){var A=d.type;return A===hl?(g=s(g,p,d.props.children,y,d.key),Qn(g,d),g):p!==null&&(p.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Kn&&Oa(A)===p.type)?(p=l(p,d.props),Qn(p,d),p.return=g,p):(p=rc(d.type,d.key,d.props,null,g.mode,y),Qn(p,d),p.return=g,p)}function o(g,p,d,y){return p===null||p.tag!==4||p.stateNode.containerInfo!==d.containerInfo||p.stateNode.implementation!==d.implementation?(p=ho(d,g.mode,y),p.return=g,p):(p=l(p,d.children||[]),p.return=g,p)}function s(g,p,d,y,A){return p===null||p.tag!==7?(p=Ma(d,g.mode,y,A),p.return=g,p):(p=l(p,d),p.return=g,p)}function m(g,p,d){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=po(""+p,g.mode,d),p.return=g,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Bu:return d=rc(p.type,p.key,p.props,null,g.mode,d),Qn(d,p),d.return=g,d;case Di:return p=ho(p,g.mode,d),p.return=g,p;case Kn:return p=Oa(p),m(g,p,d)}if(_i(p)||Ci(p))return p=Ma(p,g.mode,d,null),p.return=g,p;if(typeof p.then=="function")return m(g,Qu(p),d);if(p.$$typeof===sn)return m(g,Vu(g,p),d);Xu(g,p)}return null}function f(g,p,d,y){var A=p!==null?p.key:null;if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return A!==null?null:c(g,p,""+d,y);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Bu:return d.key===A?r(g,p,d,y):null;case Di:return d.key===A?o(g,p,d,y):null;case Kn:return d=Oa(d),f(g,p,d,y)}if(_i(d)||Ci(d))return A!==null?null:s(g,p,d,y,null);if(typeof d.then=="function")return f(g,p,Qu(d),y);if(d.$$typeof===sn)return f(g,p,Vu(g,d),y);Xu(g,d)}return null}function v(g,p,d,y,A){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return g=g.get(d)||null,c(p,g,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Bu:return g=g.get(y.key===null?d:y.key)||null,r(p,g,y,A);case Di:return g=g.get(y.key===null?d:y.key)||null,o(p,g,y,A);case Kn:return y=Oa(y),v(g,p,d,y,A)}if(_i(y)||Ci(y))return g=g.get(d)||null,s(p,g,y,A,null);if(typeof y.then=="function")return v(g,p,d,Qu(y),A);if(y.$$typeof===sn)return v(g,p,d,Vu(p,y),A);Xu(p,y)}return null}function b(g,p,d,y){for(var A=null,z=null,w=p,x=p=0,D=null;w!==null&&x<d.length;x++){w.index>x?(D=w,w=null):D=w.sibling;var _=f(g,w,d[x],y);if(_===null){w===null&&(w=D);break}e&&w&&_.alternate===null&&t(g,w),p=i(_,p,x),z===null?A=_:z.sibling=_,z=_,w=D}if(x===d.length)return n(g,w),V&&Cn(g,x),A;if(w===null){for(;x<d.length;x++)w=m(g,d[x],y),w!==null&&(p=i(w,p,x),z===null?A=w:z.sibling=w,z=w);return V&&Cn(g,x),A}for(w=a(w);x<d.length;x++)D=v(w,g,x,d[x],y),D!==null&&(e&&(_=D.alternate,_!==null&&w.delete(_.key===null?x:_.key)),p=i(D,p,x),z===null?A=D:z.sibling=D,z=D);return e&&w.forEach(function(re){return t(g,re)}),V&&Cn(g,x),A}function S(g,p,d,y){if(d==null)throw Error(T(151));for(var A=null,z=null,w=p,x=p=0,D=null,_=d.next();w!==null&&!_.done;x++,_=d.next()){w.index>x?(D=w,w=null):D=w.sibling;var re=f(g,w,_.value,y);if(re===null){w===null&&(w=D);break}e&&w&&re.alternate===null&&t(g,w),p=i(re,p,x),z===null?A=re:z.sibling=re,z=re,w=D}if(_.done)return n(g,w),V&&Cn(g,x),A;if(w===null){for(;!_.done;x++,_=d.next())_=m(g,_.value,y),_!==null&&(p=i(_,p,x),z===null?A=_:z.sibling=_,z=_);return V&&Cn(g,x),A}for(w=a(w);!_.done;x++,_=d.next())_=v(w,g,x,_.value,y),_!==null&&(e&&(D=_.alternate,D!==null&&w.delete(D.key===null?x:D.key)),p=i(_,p,x),z===null?A=_:z.sibling=_,z=_);return e&&w.forEach(function(ae){return t(g,ae)}),V&&Cn(g,x),A}function U(g,p,d,y){if(typeof d=="object"&&d!==null&&d.type===hl&&d.key===null&&d.props.ref===void 0&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case Bu:e:{for(var A=d.key;p!==null;){if(p.key===A){if(A=d.type,A===hl){if(p.tag===7){n(g,p.sibling),y=l(p,d.props.children),Qn(y,d),y.return=g,g=y;break e}}else if(p.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Kn&&Oa(A)===p.type){n(g,p.sibling),y=l(p,d.props),Qn(y,d),y.return=g,g=y;break e}n(g,p);break}else t(g,p);p=p.sibling}d.type===hl?(y=Ma(d.props.children,g.mode,y,d.key),Qn(y,d),y.return=g,g=y):(y=rc(d.type,d.key,d.props,null,g.mode,y),Qn(y,d),y.return=g,g=y)}return u(g);case Di:e:{for(A=d.key;p!==null;){if(p.key===A)if(p.tag===4&&p.stateNode.containerInfo===d.containerInfo&&p.stateNode.implementation===d.implementation){n(g,p.sibling),y=l(p,d.children||[]),y.return=g,g=y;break e}else{n(g,p);break}else t(g,p);p=p.sibling}y=ho(d,g.mode,y),y.return=g,g=y}return u(g);case Kn:return d=Oa(d),U(g,p,d,y)}if(_i(d))return b(g,p,d,y);if(Ci(d)){if(A=Ci(d),typeof A!="function")throw Error(T(150));return d=A.call(d),S(g,p,d,y)}if(typeof d.then=="function")return U(g,p,Qu(d),y);if(d.$$typeof===sn)return U(g,p,Vu(g,d),y);Xu(g,d)}return typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint"?(d=""+d,p!==null&&p.tag===6?(n(g,p.sibling),y=l(p,d),y.return=g,g=y):(n(g,p),y=po(d,g.mode,y),y.return=g,g=y),u(g)):n(g,p)}return function(g,p,d,y){try{au=0;var A=U(g,p,d,y);return Ol=null,A}catch(w){if(w===Fl||w===ur)throw w;var z=mt(29,w,null,g.mode);return z.lanes=y,z.return=g,z}}}var Ga=Nh(!0),Ch=Nh(!1),Jn=!1;function of(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ns(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ua(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ca(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(ee&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=zc(e),yh(e,null,n),t}return lr(e,a,t,n),zc(e)}function Yi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Wp(e,n)}}function go(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var as=!1;function Gi(){if(as){var e=zl;if(e!==null)throw e}}function Wi(e,t,n,a){as=!1;var l=e.updateQueue;Jn=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var r=c,o=r.next;r.next=null,u===null?i=o:u.next=o,u=r;var s=e.alternate;s!==null&&(s=s.updateQueue,c=s.lastBaseUpdate,c!==u&&(c===null?s.firstBaseUpdate=o:c.next=o,s.lastBaseUpdate=r))}if(i!==null){var m=l.baseState;u=0,s=o=r=null,c=i;do{var f=c.lane&-536870913,v=f!==c.lane;if(v?(F&f)===f:(a&f)===f){f!==0&&f===Ya&&(as=!0),s!==null&&(s=s.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var b=e,S=c;f=t;var U=n;switch(S.tag){case 1:if(b=S.payload,typeof b=="function"){m=b.call(U,m,f);break e}m=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=S.payload,f=typeof b=="function"?b.call(U,m,f):b,f==null)break e;m=fe({},m,f);break e;case 2:Jn=!0}}f=c.callback,f!==null&&(e.flags|=64,v&&(e.flags|=8192),v=l.callbacks,v===null?l.callbacks=[f]:v.push(f))}else v={lane:f,tag:c.tag,payload:c.payload,callback:c.callback,next:null},s===null?(o=s=v,r=m):s=s.next=v,u|=f;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;v=c,c=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);s===null&&(r=m),l.baseState=r,l.firstBaseUpdate=o,l.lastBaseUpdate=s,i===null&&(l.shared.lanes=0),ya|=u,e.lanes=u,e.memoizedState=m}}function Eh(e,t){if(typeof e!="function")throw Error(T(191,e));e.call(t)}function zh(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Eh(n[e],t)}var va=gn(null),_c=gn(0);function Nm(e,t){e=Rn,ge(_c,e),ge(va,t),Rn=e|t.baseLanes}function ls(){ge(_c,Rn),ge(va,va.current)}function sf(){Rn=_c.current,We(va),We(_c)}var Xe=gn(null),$e=null;function ra(e){var t=e.alternate;ge(Ve,Ve.current&1),ge(Xe,e),$e===null&&(t===null||va.current!==null||t.memoizedState!==null)&&($e=e)}function is(e){ge(Ve,Ve.current),ge(Xe,e),$e===null&&($e=e)}function Oh(e){e.tag===22?(ge(Ve,Ve.current),ge(Xe,e),$e===null&&($e=e)):oa()}function oa(){ge(Ve,Ve.current),ge(Xe,Xe.current)}function St(e){We(Xe),$e===e&&($e=null),We(Ve)}var Ve=gn(0);function lu(e,t){ge(Xe,Xe.current),ge(Ve,t)}function ff(e){We(Ve),We(Xe),$e===e&&($e=null)}function Mc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||qs(n)||Hf(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Dn=0,W=null,oe=null,Ce=null,Rc=!1,kl=!1,Wa=!1,Bc=0,iu=0,Il=null,T1=0;function xe(){throw Error(T(321))}function df(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ct(e[n],t[n]))return!1;return!0}function mf(e,t,n,a,l,i){return Dn=i,W=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,L.H=e===null||e.memoizedState===null?c0:r0,Wa=!1,i=n(a,l),Wa=!1,kl&&(i=Ih(t,n,a,l)),kh(e),i}function kh(e){L.H=Hc;var t=oe!==null&&oe.next!==null;if(Dn=0,Ce=oe=W=null,Rc=!1,iu=0,Il=null,t)throw Error(T(300));e===null||ze||(e=e.dependencies,e!==null&&Ic(e)&&(ze=!0))}function Ih(e,t,n,a){W=e;var l=0;do{if(kl&&(Il=null),iu=0,kl=!1,25<=l)throw Error(T(301));if(l+=1,Ce=oe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}L.H=D1,i=t(n,a)}while(kl);return i}function N1(){var e=L.H,t=e.useState()[0];return t=typeof t.then=="function"?Su(t):t,e=e.useState()[0],(oe!==null?oe.memoizedState:null)!==e&&(W.flags|=1024),t}function pf(){var e=Bc!==0;return Bc=0,e}function hf(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function vf(e){if(Rc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Rc=!1}Dn=0,Ce=oe=W=null,kl=!1,iu=Bc=0,Il=null}function ut(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ce===null?W.memoizedState=Ce=e:Ce=Ce.next=e,Ce}function Te(){if(oe===null){var e=W.alternate;e=e!==null?e.memoizedState:null}else e=oe.next;var t=Ce===null?W.memoizedState:Ce.next;if(t!==null)Ce=t,oe=e;else{if(e===null)throw W.alternate===null?Error(T(467)):Error(T(310));oe=e,e={memoizedState:oe.memoizedState,baseState:oe.baseState,baseQueue:oe.baseQueue,queue:oe.queue,next:null},Ce===null?W.memoizedState=Ce=e:Ce=Ce.next=e}return Ce}function cr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Su(e){var t=iu;return iu+=1,Il===null&&(Il=[]),e=Th(Il,e,t),t=W,(Ce===null?t.memoizedState:Ce.next)===null&&(t=t.alternate,L.H=t===null||t.memoizedState===null?c0:r0),e}function rr(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Su(e);if(e.$$typeof===cy)return;if(e.$$typeof===sn)return Ge(e)}throw Error(T(438,String(e)))}function gf(e){var t=null,n=W.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=W.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=cr(),W.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=uy;return t.index++,n}function _n(e,t){return typeof t=="function"?t(e):t}function fc(e){var t=Te();return yf(t,oe,e)}function yf(e,t,n){var a=e.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=n;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}t.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var c=u=null,r=null,o=t,s=!1;do{var m=o.lane&-536870913;if(m!==o.lane?(F&m)===m:(Dn&m)===m){var f=o.revertLane;if(f===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),m===Ya&&(s=!0);else if((Dn&f)===f){o=o.next,f===Ya&&(s=!0);continue}else m={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},r===null?(c=r=m,u=i):r=r.next=m,W.lanes|=f,ya|=f;m=o.action,Wa&&n(i,m),i=o.hasEagerState?o.eagerState:n(i,m)}else f={lane:m,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},r===null?(c=r=f,u=i):r=r.next=f,W.lanes|=m,ya|=m;o=o.next}while(o!==null&&o!==t);if(r===null?u=i:r.next=c,!Ct(i,e.memoizedState)&&(ze=!0,s&&(n=zl,n!==null)))throw n;e.memoizedState=i,e.baseState=u,e.baseQueue=r,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function yo(e){var t=Te(),n=t.queue;if(n===null)throw Error(T(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var u=l=l.next;do i=e(i,u.action),u=u.next;while(u!==l);Ct(i,t.memoizedState)||(ze=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function Dh(e,t,n){var a=W,l=Te(),i=V;if(i){if(n===void 0)throw Error(T(407));n=n()}else n=t();var u=!Ct((oe||l).memoizedState,n);if(u&&(l.memoizedState=n,ze=!0),l=l.queue,bf(Rh.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||u||Ce!==null&&(Ce.memoizedState.tag&1)!==0,ql(e?9:8,{destroy:void 0},Mh.bind(null,a,l,n,t),null),e){if(a.flags|=2048,se===null)throw Error(T(349));i||(Dn&127)!==0||_h(a,t,n)}return n}function _h(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=W.updateQueue,t===null?(t=cr(),W.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Mh(e,t,n,a){t.value=n,t.getSnapshot=a,Bh(t)&&Hh(e)}function Rh(e,t,n){return n(function(){Bh(t)&&Hh(e)})}function Bh(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ct(e,n)}catch{return!0}}function Hh(e){var t=Ja(e,2);t!==null&&pt(t,e,2)}function us(e){var t=ut();if(typeof e=="function"){var n=e;if(e=n(),Wa){Pn(!0);try{n()}finally{Pn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_n,lastRenderedState:e},t}function qh(e,t,n,a){return e.baseState=n,yf(e,oe,typeof a=="function"?a:_n)}function C1(e,t,n,a,l){if(sr(e))throw Error(T(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};L.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,jh(t,i)):(i.next=n.next,t.pending=n.next=i)}}function jh(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var i=L.T,u={};u.types=i!==null?i.types:null,L.T=u;try{var c=n(l,a),r=L.S;r!==null&&r(u,c),Cm(e,t,c)}catch(o){cs(e,t,o)}finally{i!==null&&u.types!==null&&(i.types=u.types),L.T=i}}else try{i=n(l,a),Cm(e,t,i)}catch(o){cs(e,t,o)}}function Cm(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Em(e,t,a)},function(a){return cs(e,t,a)}):Em(e,t,n)}function Em(e,t,n){t.status="fulfilled",t.value=n,Lh(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,jh(e,n)))}function cs(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Lh(t),t=t.next;while(t!==a)}e.action=null}function Lh(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Yh(e,t){return t}function zm(e,t){if(V){var n=se.formState;if(n!==null){e:{var a=W;if(V){if(ve){t:{for(var l=ve,i=qt;l.nodeType!==8;){if(!i){l=null;break t}if(l=jt(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){ve=jt(l.nextSibling),a=l.data==="F!";break e}}ha(a)}a=!1}a&&(t=n[0])}}return n=ut(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yh,lastRenderedState:t},n.queue=a,n=l0.bind(null,W,a),a.dispatch=n,a=us(!1),i=xf.bind(null,W,!1,a.queue),a=ut(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=C1.bind(null,W,l,i,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Om(e){var t=Te();return Gh(t,oe,e)}function Gh(e,t,n){if(t=yf(e,t,Yh)[0],e=fc(_n)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Su(t)}catch(u){throw u===Fl?ur:u}else a=t;t=Te();var l=t.queue,i=l.dispatch;return n!==t.memoizedState&&(W.flags|=2048,ql(9,{destroy:void 0},E1.bind(null,l,n),null)),[a,i,e]}function E1(e,t){e.action=t}function km(e){var t=Te(),n=oe;if(n!==null)return Gh(t,n,e);Te(),t=t.memoizedState,n=Te();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ql(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=W.updateQueue,t===null&&(t=cr(),W.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Wh(){return Te().memoizedState}function dc(e,t,n,a){var l=ut();W.flags|=e,l.memoizedState=ql(1|t,{destroy:void 0},n,a===void 0?null:a)}function or(e,t,n,a){var l=Te();a=a===void 0?null:a;var i=l.memoizedState.inst;oe!==null&&a!==null&&df(a,oe.memoizedState.deps)?l.memoizedState=ql(t,i,n,a):(W.flags|=e,l.memoizedState=ql(1|t,i,n,a))}function Im(e,t){dc(8390656,8,e,t)}function bf(e,t){or(2048,8,e,t)}function z1(e){W.flags|=4;var t=W.updateQueue;if(t===null)t=cr(),W.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Vh(e){var t=Te().memoizedState;return z1({ref:t,nextImpl:e}),function(){if((ee&2)!==0)throw Error(T(440));return t.impl.apply(void 0,arguments)}}function Qh(e,t){return or(4,2,e,t)}function Xh(e,t){return or(4,4,e,t)}function Zh(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Kh(e,t,n){n=n!=null?n.concat([e]):null,or(4,4,Zh.bind(null,t,e),n)}function Sf(){}function Jh(e,t){var n=Te();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&df(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Fh(e,t){var n=Te();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&df(t,a[1]))return a[0];if(a=e(),Wa){Pn(!0);try{e()}finally{Pn(!1)}}return n.memoizedState=[a,t],a}function Uf(e,t,n){return n===void 0||(Dn&1073741824)!==0&&(F&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=G0(),W.lanes|=e,ya|=e,n)}function Ph(e,t,n,a){return Ct(n,t)?n:va.current!==null?(e=Uf(e,n,a),Ct(e,t)||(ze=!0),e):(Dn&106)===0||(Dn&1073741824)!==0&&(F&261930)===0?(ze=!0,e.memoizedState=n):(e=G0(),W.lanes|=e,ya|=e,t)}function $h(e,t,n,a,l){var i=te.p;te.p=i!==0&&8>i?i:8;var u=L.T,c={};c.types=u!==null?u.types:null,L.T=c,xf(e,!1,t,n);try{var r=l(),o=L.S;if(o!==null&&o(c,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var s=A1(r,a);Vi(e,t,s,Nt(e))}else Vi(e,t,a,Nt(e))}catch(m){Vi(e,t,{then:function(){},status:"rejected",reason:m},Nt())}finally{te.p=i,u!==null&&c.types!==null&&(u.types=c.types),L.T=u}}function O1(){}function rs(e,t,n,a){if(e.tag!==5)throw Error(T(476));var l=e0(e).queue;$h(e,l,t,_a,n===null?O1:function(){return t0(e),n(a)})}function e0(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:_a,baseState:_a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_n,lastRenderedState:_a},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_n,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function t0(e){var t=e0(e);t.next===null&&(t=e.alternate.memoizedState),Vi(e,t.next.queue,{},Nt())}function wf(){return Ge(Ql)}function n0(){return Te().memoizedState}function a0(){return Te().memoizedState}function k1(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Nt();e=ua(n);var a=ca(t,e,n);a!==null&&(pt(a,t,n),Yi(a,t,n)),t={cache:uf()},e.payload=t;return}t=t.return}}function I1(e,t,n){var a=Nt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},sr(e)?i0(t,n):(n=nf(e,t,n,a),n!==null&&(pt(n,e,a),u0(n,t,a)))}function l0(e,t,n){var a=Nt();Vi(e,t,n,a)}function Vi(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(sr(e))i0(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,c=i(u,n);if(l.hasEagerState=!0,l.eagerState=c,Ct(c,u))return lr(e,t,l,0),se===null&&ar(),!1}catch{}if(n=nf(e,t,l,a),n!==null)return pt(n,e,a),u0(n,t,a),!0}return!1}function xf(e,t,n,a){if(a={lane:2,revertLane:_f(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},sr(e)){if(t)throw Error(T(479))}else t=nf(e,n,a,2),t!==null&&pt(t,e,2)}function sr(e){var t=e.alternate;return e===W||t!==null&&t===W}function i0(e,t){kl=Rc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function u0(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Wp(e,n)}}var Hc={readContext:Ge,use:rr,useCallback:xe,useContext:xe,useEffect:xe,useImperativeHandle:xe,useLayoutEffect:xe,useInsertionEffect:xe,useMemo:xe,useReducer:xe,useRef:xe,useState:xe,useDebugValue:xe,useDeferredValue:xe,useTransition:xe,useSyncExternalStore:xe,useId:xe,useHostTransitionStatus:xe,useFormState:xe,useActionState:xe,useOptimistic:xe,useMemoCache:xe,useCacheRefresh:xe,useEffectEvent:xe},c0={readContext:Ge,use:rr,useCallback:function(e,t){return ut().memoizedState=[e,t===void 0?null:t],e},useContext:Ge,useEffect:Im,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,dc(4194308,4,Zh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return dc(4194308,4,e,t)},useInsertionEffect:function(e,t){dc(4,2,e,t)},useMemo:function(e,t){var n=ut();t=t===void 0?null:t;var a=e();if(Wa){Pn(!0);try{e()}finally{Pn(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=ut();if(n!==void 0){var l=n(t);if(Wa){Pn(!0);try{n(t)}finally{Pn(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=I1.bind(null,W,e),[a.memoizedState,e]},useRef:function(e){var t=ut();return e={current:e},t.memoizedState=e},useState:function(e){e=us(e);var t=e.queue,n=l0.bind(null,W,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Sf,useDeferredValue:function(e,t){var n=ut();return Uf(n,e,t)},useTransition:function(){var e=us(!1);return e=$h.bind(null,W,e.queue,!0,!1),ut().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=W,l=ut();if(V){if(n===void 0)throw Error(T(407));n=n()}else{if(n=t(),se===null)throw Error(T(349));(F&127)!==0||_h(a,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,Im(Rh.bind(null,a,i,e),[e]),a.flags|=2048,ql(9,{destroy:void 0},Mh.bind(null,a,i,n,t),null),n},useId:function(){var e=ut(),t=se.identifierPrefix;if(V){var n=mn,a=dn;n=(a&~(1<<32-Tt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Bc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=T1++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:wf,useFormState:zm,useActionState:zm,useOptimistic:function(e){var t=ut();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=xf.bind(null,W,!0,n),n.dispatch=t,[e,t]},useMemoCache:gf,useCacheRefresh:function(){return ut().memoizedState=k1.bind(null,W)},useEffectEvent:function(e){var t=ut(),n={impl:e};return t.memoizedState=n,function(){if((ee&2)!==0)throw Error(T(440));return n.impl.apply(void 0,arguments)}}},r0={readContext:Ge,use:rr,useCallback:Jh,useContext:Ge,useEffect:bf,useImperativeHandle:Kh,useInsertionEffect:Qh,useLayoutEffect:Xh,useMemo:Fh,useReducer:fc,useRef:Wh,useState:function(){return fc(_n)},useDebugValue:Sf,useDeferredValue:function(e,t){var n=Te();return Ph(n,oe.memoizedState,e,t)},useTransition:function(){var e=fc(_n)[0],t=Te().memoizedState;return[typeof e=="boolean"?e:Su(e),t]},useSyncExternalStore:Dh,useId:n0,useHostTransitionStatus:wf,useFormState:Om,useActionState:Om,useOptimistic:function(e,t){var n=Te();return qh(n,oe,e,t)},useMemoCache:gf,useCacheRefresh:a0,useEffectEvent:Vh},D1={readContext:Ge,use:rr,useCallback:Jh,useContext:Ge,useEffect:bf,useImperativeHandle:Kh,useInsertionEffect:Qh,useLayoutEffect:Xh,useMemo:Fh,useReducer:yo,useRef:Wh,useState:function(){return yo(_n)},useDebugValue:Sf,useDeferredValue:function(e,t){var n=Te();return oe===null?Uf(n,e,t):Ph(n,oe.memoizedState,e,t)},useTransition:function(){var e=yo(_n)[0],t=Te().memoizedState;return[typeof e=="boolean"?e:Su(e),t]},useSyncExternalStore:Dh,useId:n0,useHostTransitionStatus:wf,useFormState:km,useActionState:km,useOptimistic:function(e,t){var n=Te();return oe!==null?qh(n,oe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:gf,useCacheRefresh:a0,useEffectEvent:Vh};function bo(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:fe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var os={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Nt(),l=ua(a);l.payload=t,n!=null&&(l.callback=n),t=ca(e,l,a),t!==null&&(pt(t,e,a),Yi(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Nt(),l=ua(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=ca(e,l,a),t!==null&&(pt(t,e,a),Yi(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Nt(),a=ua(n);a.tag=2,t!=null&&(a.callback=t),t=ca(e,a,n),t!==null&&(pt(t,e,n),Yi(t,e,n))}};function Dm(e,t,n,a,l,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,u):t.prototype&&t.prototype.isPureReactComponent?!eu(n,a)||!eu(l,i):!0}function _m(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&os.enqueueReplaceState(t,t.state,null)}function Va(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=fe({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function o0(e){Ec(e)}function s0(e){console.error(e)}function f0(e){Ec(e)}function qc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Mm(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function ss(e,t,n){return n=ua(n),n.tag=3,n.payload={element:null},n.callback=function(){qc(e,t)},n}function d0(e){return e=ua(e),e.tag=3,e}function m0(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){Mm(t,n,a)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Mm(t,n,a),typeof l!="function"&&(sa===null?sa=new Set([this]):sa.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function _1(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&ja(t,n,l,!0),n=Xe.current,n!==null){switch(n.tag){case 31:case 13:case 19:return $e===null?Xc():n.alternate===null&&Ae===0&&(Ae=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===Dc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),No(e,a,l)),!1;case 22:return n.flags|=65536,a===Dc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),No(e,a,l)),!1}throw Error(T(435,n.tag))}return No(e,a,l),Xc(),!1}if(V)return t=Xe.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Po&&(e=Error(T(422),{cause:a}),nu(Ht(e,n)))):(a!==Po&&(t=Error(T(423),{cause:a}),nu(Ht(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=Ht(a,n),l=ss(e.stateNode,a,l),go(e,l),Ae!==4&&(Ae=2)),!1;var i=Error(T(520),{cause:a});if(i=Ht(i,n),Ki===null?Ki=[i]:Ki.push(i),Ae!==4&&(Ae=2),t===null)return!0;a=Ht(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=ss(n.stateNode,a,e),go(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(sa===null||!sa.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=d0(l),m0(l,e,n,a),go(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Af=Error(T(461)),ze=!1;function ke(e,t,n,a){t.child=e===null?Ch(t,null,n,a):Ga(t,e.child,n,a)}function Rm(e,t,n,a,l){n=n.render;var i=t.ref;if("ref"in a){var u={};for(var c in a)c!=="ref"&&(u[c]=a[c])}else u=a;return La(t),a=mf(e,t,n,u,i,l),c=pf(),e!==null&&!ze?(hf(e,t,l),Mn(e,t,l)):(V&&c&&ir(t),t.flags|=1,ke(e,t,a,l),t.child)}function Bm(e,t,n,a,l){if(e===null){var i=n.type;return typeof i=="function"&&!af(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,p0(e,t,i,a,l)):(e=rc(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Nf(e,l)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:eu,n(u,a)&&e.ref===t.ref)return Mn(e,t,l)}return t.flags|=1,e=zn(i,a),e.ref=t.ref,e.return=t,t.child=e}function p0(e,t,n,a,l){if(e!==null){var i=e.memoizedProps;if(eu(i,a)&&e.ref===t.ref)if(ze=!1,t.pendingProps=a=i,Nf(e,l))(e.flags&131072)!==0&&(ze=!0);else return t.lanes=e.lanes,Mn(e,t,l)}return fs(e,t,n,a,l)}function h0(e,t,n,a){var l=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,t.child=null;return Hm(e,t,i,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&sc(t,i!==null?i.cachePool:null),i!==null?Nm(t,i):ls(),Oh(t);else return a=t.lanes=536870912,Hm(e,t,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(sc(t,i.cachePool),Nm(t,i),oa(),t.memoizedState=null):(e!==null&&sc(t,null),ls(),oa());return ke(e,t,l,n),t.child}function Qi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hm(e,t,n,a,l){var i=cf();return i=i===null?null:{parent:Ee._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&sc(t,null),ls(),Oh(t),e!==null&&ja(e,t,a,!0),t.childLanes=l,null}function mc(e,t){return t=fr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function qm(e,t,n){return Ga(t,e.child,null,n),e=mc(t,t.pendingProps),e.flags|=2,St(t),t.memoizedState=null,e}function M1(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(V){if(a.mode==="hidden")return e=mc(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Qi(null,e);if(is(t),(e=ve)?(e=hv(e,qt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:pa!==null?{id:dn,overflow:mn}:null,retryLane:536870912,hydrationErrors:null},n=Sh(e),n.return=t,t.child=n,He=t,ve=null)):e=null,e===null)throw ha(t);return t.lanes=536870912,null}return mc(t,a)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(is(t),l)if(t.flags&256)t.flags&=-257,t=qm(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(T(558));else if(ze||ja(e,t,n,!1),l=(n&e.childLanes)!==0,ze||l){if(va.current===null){if(a=se,a!==null&&(u=Vp(a,n),u!==0&&u!==i.retryLane))throw i.retryLane=u,Ja(e,u),pt(a,e,u),Af;Xc()}t=qm(e,t,n)}else e=i.treeContext,ve=jt(u.nextSibling),He=t,V=!0,ia=null,qt=!1,e!==null&&wh(t,e),t=mc(t,a),t.flags|=134221824;return t}return e=zn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function fl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(T(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function fs(e,t,n,a,l){return La(t),n=mf(e,t,n,a,void 0,l),a=pf(),e!==null&&!ze?(hf(e,t,l),Mn(e,t,l)):(V&&a&&ir(t),t.flags|=1,ke(e,t,n,l),t.child)}function jm(e,t,n,a,l,i){return La(t),t.updateQueue=null,n=Ih(t,a,n,l),kh(e),a=pf(),e!==null&&!ze?(hf(e,t,i),Mn(e,t,i)):(V&&a&&ir(t),t.flags|=1,ke(e,t,n,i),t.child)}function Lm(e,t,n,a,l){if(La(t),t.stateNode===null){var i=wl,u=n.contextType;typeof u=="object"&&u!==null&&(i=Ge(u)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=os,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},of(t),u=n.contextType,i.context=typeof u=="object"&&u!==null?Ge(u):wl,i.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(bo(t,n,u,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&os.enqueueReplaceState(i,i.state,null),Wi(t,a,i,l),Gi(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,r=Va(n,c);i.props=r;var o=i.context,s=n.contextType;u=wl,typeof s=="object"&&s!==null&&(u=Ge(s));var m=n.getDerivedStateFromProps;s=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,s||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||o!==u)&&_m(t,i,a,u),Jn=!1;var f=t.memoizedState;i.state=f,Wi(t,a,i,l),Gi(),o=t.memoizedState,c||f!==o||Jn?(typeof m=="function"&&(bo(t,n,m,a),o=t.memoizedState),(r=Jn||Dm(t,n,r,a,f,o,u))?(s||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=o),i.props=a,i.state=o,i.context=u,a=r):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,ns(e,t),u=t.memoizedProps,s=Va(n,u),i.props=s,m=t.pendingProps,f=i.context,o=n.contextType,r=wl,typeof o=="object"&&o!==null&&(r=Ge(o)),c=n.getDerivedStateFromProps,(o=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==m||f!==r)&&_m(t,i,a,r),Jn=!1,f=t.memoizedState,i.state=f,Wi(t,a,i,l),Gi();var v=t.memoizedState;u!==m||f!==v||Jn||e!==null&&e.dependencies!==null&&Ic(e.dependencies)?(typeof c=="function"&&(bo(t,n,c,a),v=t.memoizedState),(s=Jn||Dm(t,n,s,a,f,v,r)||e!==null&&e.dependencies!==null&&Ic(e.dependencies))?(o||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,v,r),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,v,r)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=v),i.props=a,i.state=v,i.context=r,a=s):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,fl(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=Ga(t,e.child,null,l),t.child=Ga(t,null,n,l)):ke(e,t,n,l),t.memoizedState=i.state,e=t.child):e=Mn(e,t,l),e}function Ym(e,t,n,a){return qa(),t.flags|=256,ke(e,t,n,a),t.child}var ds={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ms(e){return{baseLanes:e,cachePool:Ah()}}function ps(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=wt),e}function v0(e,t,n){var a=t.pendingProps,l=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(Ve.current&2)!==0),u&&(l=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(V){if(l?ra(t):oa(),(e=ve)?(e=hv(e,qt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:pa!==null?{id:dn,overflow:mn}:null,retryLane:536870912,hydrationErrors:null},n=Sh(e),n.return=t,t.child=n,He=t,ve=null)):e=null,e===null)throw ha(t);return Hf(e)?t.lanes=32:t.lanes=536870912,null}return i=a.children,a=a.fallback,l?(oa(),l=t.mode,i=fr({mode:"hidden",children:i},l),a=Ma(a,l,n,null),i.return=t,a.return=t,i.sibling=a,t.child=i,a=t.child,a.memoizedState=ms(n),a.childLanes=ps(e,u,n),t.memoizedState=ds,Qi(null,a)):(ra(t),Tf(t,i))}var c=e.memoizedState;if(c!==null){var r=c.dehydrated;if(r!==null)return R1(e,t,i,u,a,r,c,n)}return l?(oa(),l=a.fallback,i=t.mode,c=e.child,r=c.sibling,a=zn(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,r!==null?l=zn(r,l):(l=Ma(l,i,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,Qi(null,a),a=t.child,l=e.child.memoizedState,l===null?l=ms(n):(i=l.cachePool,i!==null?(c=Ee._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=Ah(),l={baseLanes:l.baseLanes|n,cachePool:i}),a.memoizedState=l,a.childLanes=ps(e,u,n),t.memoizedState=ds,Qi(e.child,a)):(ra(t),n=e.child,e=n.sibling,n=zn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=n,t.memoizedState=null,n)}function Tf(e,t){return t=fr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function fr(e,t){return e=mt(22,e,null,t),e.lanes=0,e}function Zu(e,t,n){return Ga(t,e.child,null,n),e=Tf(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function R1(e,t,n,a,l,i,u,c){if(n)return t.flags&256?(ra(t),t.flags&=-257,Zu(e,t,c)):t.memoizedState!==null?(oa(),t.child=e.child,t.flags|=128,null):(oa(),i=l.fallback,u=t.mode,l=fr({mode:"visible",children:l.children},u),i=Ma(i,u,c,null),i.flags|=2,l.return=t,i.return=t,l.sibling=i,t.child=l,Ga(t,e.child,null,c),l=t.child,l.memoizedState=ms(c),l.childLanes=ps(e,a,c),t.memoizedState=ds,Qi(null,l));if(ra(t),Hf(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var r=a.dgst;return a=r,a!==""&&(l=Error(T(419)),l.stack="",l.digest=a,nu({value:l,source:null,stack:null})),Zu(e,t,c)}if(ze||ja(e,t,c,!1),a=(c&e.childLanes)!==0,ze||a){if(va.current!==null)return Zu(e,t,c);if(a=se,a!==null&&(l=Vp(a,c),l!==0&&l!==u.retryLane))throw u.retryLane=l,Ja(e,l),pt(a,e,l),Af;return qs(i)||Xc(),Zu(e,t,c)}return qs(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,ve=jt(i.nextSibling),He=t,V=!0,ia=null,qt=!1,e!==null&&wh(t,e),t=Tf(t,l.children),t.flags|=134221824,t)}function Gm(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),oc(e.return,t,n)}function Wm(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Mc(n)===null&&(t=e),e=e.sibling}return t}function Ku(e,t,n,a,l,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=n,u.tailMode=l,u.treeForkCount=i)}function So(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function hs(e,t,n){var a=t.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var u=Ve.current;if(t.flags&128)return lu(t,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,lu(t,u),l==="backwards"&&e!==null?(So(e),ke(e,t,a,n),So(e)):ke(e,t,a,n),a=V?tu:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Gm(e,n,t);else if(e.tag===19)Gm(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=Wm(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,So(t)),Ku(t,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Mc(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Ku(t,!0,n,null,i,a);break;case"together":Ku(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Wm(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Ku(t,!1,l,n,i,a)}return t.child}function Vm(e,t,n){var a=t.pendingProps;return ea(t,t.type,a.value),ke(e,t,a.children,n),t.child}function Mn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ya|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ja(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(T(153));if(t.child!==null){for(e=t.child,n=zn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=zn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nf(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ic(e)))}function B1(e,t,n){switch(t.tag){case 3:Ac(t,t.stateNode.containerInfo),ea(t,Ee,e.memoizedState.cache),qa();break;case 27:case 5:Yo(t);break;case 4:Ac(t,t.stateNode.containerInfo);break;case 10:ea(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,is(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return ra(t),t.flags|=128,null;a=ja(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?v0(e,t,n):(ra(t),e=Mn(e,t,n),e!==null?e.sibling:null)}ra(t);break;case 19:if(t.flags&128)return hs(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(ja(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return hs(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),lu(t,Ve.current),a)break;return null;case 22:return t.lanes=0,h0(e,t,n,t.pendingProps);case 24:ea(t,Ee,e.memoizedState.cache)}return Mn(e,t,n)}function g0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ze=!0;else{if(!Nf(e,n)&&(t.flags&128)===0)return ze=!1,B1(e,t,n);ze=(e.flags&131072)!==0}else ze=!1,V&&(t.flags&1048576)!==0&&Uh(t,tu,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Oa(t.elementType),t.type=e,typeof e=="function")af(e)?(a=Va(e,a),t.tag=1,t=Lm(null,t,e,a,n)):(t.tag=0,t=fs(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===Ws){t.tag=11,t=Rm(null,t,e,a,n);break e}else if(l===Vs){t.tag=14,t=Bm(null,t,e,a,n);break e}else if(l===sn){t.tag=10,t.type=e,t=Vm(null,t,n);break e}}throw t=jo(e)||e,Error(T(306,t,""))}}return t;case 0:return fs(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Va(a,t.pendingProps),Lm(e,t,a,l,n);case 3:e:{if(Ac(t,t.stateNode.containerInfo),e===null)throw Error(T(387));a=t.pendingProps;var i=t.memoizedState;l=i.element,ns(e,t),Wi(t,a,null,n);var u=t.memoizedState;if(a=u.cache,ea(t,Ee,a),a!==i.cache&&es(t,[Ee],n,!0),Gi(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Ym(e,t,a,n);break e}else if(a!==l){l=Ht(Error(T(424)),t),nu(l),t=Ym(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,ve=jt(e.firstChild),He=t,V=!0,ia=null,qt=!0,n=Ch(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(qa(),a===l){t=Mn(e,t,n);break e}ke(e,t,a,n)}t=t.child}return t;case 26:return fl(e,t),e===null?(n=yp(t.type,null,t.pendingProps,null))?t.memoizedState=n:V||(t.stateNode=uv(t.type,t.pendingProps,la.current,t)):t.memoizedState=yp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Yo(t),e===null&&V&&(a=t.stateNode=vv(t.type,t.pendingProps,la.current),He=t,qt=!0,l=ve,Sa(t.type)?(js=l,ve=jt(a.firstChild)):ve=l),ke(e,t,t.pendingProps.children,n),fl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&V&&((l=a=ve)&&(a=zb(a,t.type,t.pendingProps,qt),a!==null?(t.stateNode=a,He=t,ve=jt(a.firstChild),qt=!1,l=!0):l=!1),l||ha(t)),Yo(t),l=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,a=i.children,Rs(l,i)?a=null:u!==null&&Rs(l,u)&&(t.flags|=32),t.memoizedState!==null&&(l=mf(e,t,N1,null,null,n),Ql._currentValue=l),fl(e,t),ke(e,t,a,n),t.child;case 6:return e===null&&V&&((e=n=ve)&&(n=Ob(n,t.pendingProps,qt),n!==null?(t.stateNode=n,He=t,ve=null,e=!0):e=!1),e||ha(t)),null;case 13:return v0(e,t,n);case 4:return Ac(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Ga(t,null,a,n):ke(e,t,a,n),t.child;case 11:return Rm(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,fl(e,t),ke(e,t,a,n),t.child;case 8:return ke(e,t,t.pendingProps.children,n),t.child;case 12:return ke(e,t,t.pendingProps.children,n),t.child;case 10:return Vm(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,La(t),l=Ge(l),a=a(l),t.flags|=1,ke(e,t,a,n),t.child;case 14:return Bm(e,t,t.type,t.pendingProps,n);case 15:return p0(e,t,t.type,t.pendingProps,n);case 19:return hs(e,t,n);case 31:return M1(e,t,n);case 22:return h0(e,t,n,t.pendingProps);case 24:return La(t),a=Ge(Ee),e===null?(l=cf(),l===null&&(l=se,i=uf(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:a,cache:l},of(t),ea(t,Ee,l)):((e.lanes&n)!==0&&(ns(e,t),Wi(t,null,null,n),Gi()),l=e.memoizedState,i=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),ea(t,Ee,a)):(a=i.cache,ea(t,Ee,a),a!==l.cache&&es(t,[Ee],n,!0))),ke(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:V&&ir(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:fl(e,t),ke(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(T(156,t.tag))}function Nn(e){e.flags|=4}function Uo(e,t,n,a,l){var i;if((i=(e.mode&32)!==0)&&(i=n===null?Up(t,a):Up(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),i){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Q0())e.flags|=8192;else throw Ba=Dc,rf}else e.flags&=-16777217}function Qm(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Sv(t))if(Q0())e.flags|=8192;else throw Ba=Dc,rf}function Ju(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Yp():536870912,e.lanes|=t,jl|=t)}function zi(e,t){if(!V)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function he(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function H1(e,t,n){var a=t.pendingProps;switch(lf(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return he(t),null;case 1:return he(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),On(Ee),Rl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ol(t)?Nn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vo())),he(t),null;case 26:var l=t.type,i=t.memoizedState;return e===null?(Nn(t),i!==null?(he(t),Qm(t,i)):(he(t),Uo(t,l,null,a,n))):i?i!==e.memoizedState?(Nn(t),he(t),Qm(t,i)):(he(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Nn(t),he(t),Uo(t,l,e,a,n)),null;case 27:if(Tc(t),n=la.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Nn(t);else{if(!a){if(t.stateNode===null)throw Error(T(166));return he(t),t.subtreeFlags&=-33554433,null}e=pn.current,ol(t)?bm(t,e):(e=vv(l,a,n),t.stateNode=e,Nn(t))}return he(t),t.subtreeFlags&=-33554433,null;case 5:if(Tc(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Nn(t);else{if(!a){if(t.stateNode===null)throw Error(T(166));return he(t),t.subtreeFlags&=-33554433,null}if(i=pn.current,ol(t))bm(t,i);else{var u=ru(la.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(l,{is:a.is}):u.createElement(l)}}i[Ye]=t,i[vt]=a;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(Qe(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Nn(t)}}return he(t),t.subtreeFlags&=-33554433,Uo(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Nn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(T(166));if(e=la.current,ol(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=He,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Ye]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||lv(e.nodeValue,n)),e||ha(t,!0)}else e=ru(e).createTextNode(a),e[Ye]=t,t.stateNode=e}return he(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=ol(t),n!==null){if(e===null){if(!a)throw Error(T(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(557));e[Ye]=t}else qa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;he(t),e=!1}else n=vo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(St(t),t):(St(t),null);if((t.flags&128)!==0)throw Error(T(558))}return he(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=ol(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(T(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(T(317));l[Ye]=t}else qa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;he(t),l=!1}else l=vo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(St(t),t):(St(t),null)}return St(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ju(t,t.updateQueue),he(t),null);case 4:return Rl(),e===null&&Mf(t.stateNode.containerInfo),t.flags|=67108864,he(t),null;case 10:return On(t.type),he(t),null;case 19:if(ff(t),a=t.memoizedState,a===null)return he(t),null;if(l=(t.flags&128)!==0,i=a.rendering,i===null)if(l)zi(a,!1);else{if(Ae!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Mc(e),i!==null){for(t.flags|=128,zi(a,!1),e=i.updateQueue,t.updateQueue=e,Ju(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)bh(n,e),n=n.sibling;return lu(t,Ve.current&1|2),V&&Cn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&xt()>Vc&&(t.flags|=128,l=!0,zi(a,!1),t.lanes=4194304)}else{if(!l)if(e=Mc(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Ju(t,e),zi(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!V)return he(t),null}else 2*xt()-a.renderingStartTime>Vc&&n!==536870912&&(t.flags|=128,l=!0,zi(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=xt(),e.sibling=null,i=Ve.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||V?lu(t,i):(n=i,ge(Xe,t),ge(Ve,n),$e===null&&($e=t)),V&&Cn(t,a.treeForkCount),e}return he(t),null;case 22:case 23:return St(t),sf(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(he(t),t.subtreeFlags&6&&(t.flags|=8192)):he(t),n=t.updateQueue,n!==null&&Ju(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&We(Ra),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),On(Ee),he(t),null;case 25:return null;case 30:return t.flags|=33554432,he(t),null}throw Error(T(156,t.tag))}function q1(e,t){switch(lf(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return On(Ee),Rl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Tc(t),null;case 31:if(t.memoizedState!==null){if(St(t),t.alternate===null)throw Error(T(340));qa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(St(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(T(340));qa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ff(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Rl(),null;case 10:return On(t.type),null;case 22:case 23:return St(t),sf(),e!==null&&We(Ra),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return On(Ee),null;case 25:return null;default:return null}}function y0(e,t){switch(lf(t),t.tag){case 3:On(Ee),Rl();break;case 26:case 27:case 5:Tc(t);break;case 4:Rl();break;case 31:t.memoizedState!==null&&St(t);break;case 13:St(t);break;case 19:ff(t);break;case 10:On(t.type);break;case 22:case 23:St(t),sf(),e!==null&&We(Ra);break;case 24:On(Ee)}}function Uu(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var i=n.create,u=n.inst;a=i(),u.destroy=a}n=n.next}while(n!==l)}}catch(c){ce(t,t.return,c)}}function ga(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var u=a.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,l=t;var r=n,o=c;try{o()}catch(s){ce(l,r,s)}}}a=a.next}while(a!==i)}}catch(s){ce(t,t.return,s)}}function b0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{zh(t,n)}catch(a){ce(e,e.return,a)}}}function S0(e,t,n){n.props=Va(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){ce(e,t,a)}}function rn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,i=In(e.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=sv(i)),a=l.ref;break;case 7:if(e.stateNode===null){var u=new Et(e);ht(e.child,!1,Cb,u,void 0,void 0),e.stateNode=u}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(c){ce(e,t,c)}}function Le(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){ce(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){ce(e,t,l)}else n.current=null}function jc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)pv(e.stateNode,t[n])}function Xm(e){for(var t=e.return;t!==null&&(Ef(t)&&pv(e.stateNode,t.stateNode),!Cf(t));)t=t.return}function Xi(e){for(var t=e.return;t!==null&&(Ef(t)&&Eb(e.stateNode,t.stateNode),!Cf(t));)t=t.return}function Cf(e){return e.tag===5||e.tag===3||e.tag===27}function Ef(e){return e&&e.tag===7&&e.stateNode!==null}function vs(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){ce(e,e.return,l)}}function wo(e,t,n){try{var a=e.stateNode;ob(a,e.type,n,t),a[vt]=t}catch(l){ce(e,e.return,l)}}function U0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sa(e.type)||e.tag===4}function xo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||U0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gs(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=fn)),jc(e,a),P=!0;else if(l!==4&&(l===27&&(jc(e,a),a=null,Sa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(gs(e,t,n,a),e=e.sibling;e!==null;)gs(e,t,n,a),e=e.sibling}function Lc(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),jc(e,a),P=!0;else if(l!==4&&(l===27&&(jc(e,a),a=null,Sa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Lc(e,t,n,a),e=e.sibling;e!==null;)Lc(e,t,n,a),e=e.sibling}function w0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Qe(t,a,n),t[Ye]=e,t[vt]=n}catch(i){ce(e,e.return,i)}}var Yc=!1,Ut=null;function Zm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Yc=!0)}var on=null;function Km(){var e=on;return on=null,e}var dt=0;function Pl(e,t,n,a,l){return dt=0,x0(e.child,t,n,a,l)}function x0(e,t,n,a,l){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(a!==null){var c=Bs(u);a.push(c),c.view&&(i=!0)}else i||Bs(u).view&&(i=!0);Yc=!0,cv(u,dt===0?t:t+"_"+dt,n),dt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||x0(e.child,t,n,a,l)&&(i=!0));e=e.sibling}return i}function vn(e,t){for(;e!==null;)e.tag===5?rv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||vn(e.child,t)),e=e.sibling}function pc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(pc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(T(544));var n=t.name;t=Hn(t.default,t.share),t!=="none"&&(Pl(e,n,t,null,!1)||vn(e.child,!1))}e=e.sibling}}function ys(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=In(a,n),i=Hn(a.default,n.paired?a.share:a.enter);i!=="none"?Pl(e,l,i,null,!1)?(pc(e),n.paired||t||Ll(e,a.onEnter)):vn(e.child,!1):pc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ys(e,t),e=e.sibling;else pc(e)}function bs(e){if(Ut!==null&&Ut.size!==0){var t=Ut;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var i=Hn(n.default,n.share);if(i!=="none"&&(Pl(e,a,i,null,!1)?(i=e.stateNode,l.paired=i,i.paired=l,Ll(e,n.onShare)):vn(e.child,!1)),t.delete(a),t.size===0)break}}}bs(e)}e=e.sibling}}}function Ss(e){if(e.tag===30){var t=e.memoizedProps,n=In(t,e.stateNode),a=Ut!==null?Ut.get(n):void 0,l=Hn(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(Pl(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,Ut.delete(n),Ll(e,t.onShare)):Ll(e,t.onExit):vn(e.child,!1)),Ut!==null&&bs(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ss(e),e=e.sibling;else Ut!==null&&bs(e)}function A0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=In(t,e.stateNode);t=Hn(t.default,t.update),e.flags&=-5,t!=="none"&&Pl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&A0(e);e=e.sibling}}function Us(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,vn(e.child,!1))}Us(e)}e=e.sibling}}function hc(e){if(e.tag===30)e.stateNode.paired=null,vn(e.child,!1),Us(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)hc(e),e=e.sibling;else Us(e)}function T0(e){for(e=e.child;e!==null;)e.tag===30?vn(e.child,!1):(e.subtreeFlags&33554432)!==0&&T0(e),e=e.sibling}function zf(e,t,n,a,l,i,u){for(var c=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(i!==null&&dt<i.length){var o=i[dt],s=Bs(r);(o.view||s.view)&&(c=!0);var m;if(m=(e.flags&4)===0)if(s.clip)m=!0;else{m=o.rect;var f=s.rect;m=m.y!==f.y||m.x!==f.x||m.height!==f.height||m.width!==f.width}m&&(e.flags|=4),s.abs?s=!o.abs:(o=o.rect,s=s.rect,s=o.height!==s.height||o.width!==s.width),s&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&cv(r,dt===0?n:n+"_"+dt,l),c&&(e.flags&4)!==0||(on===null&&(on=[]),on.push(r,dt===0?a:a+"_"+dt,t.memoizedProps)),dt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:zf(e,t.child,n,a,l,i,u)&&(c=!0));t=t.sibling}return c}function N0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=In(n,a),i=Hn(n.default,n.update);if(t){a=a.clones;var u=a===null?null:a.map(hb)}else u=e.memoizedState,e.memoizedState=null;a=e;var c=e.child;dt=0,l=zf(a,c,l,l,i,u,!1),(e.flags&4)!==0&&l&&(t||Ll(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&N0(e,t);e=e.sibling}}var Me=!1,le=!1,ln=!1,Ao=!1,Jm=typeof WeakSet=="function"?WeakSet:Set,Re=null,un=!1,Bi=!1,Gc=!1,ws=!1;function j1(e,t,n){if(e=e.containerInfo,_s=Xl,e=fh(e),ef(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break e}var c=0,r=-1,o=-1,s=0,m=0,f=e,v=null;t:for(;;){for(var b;f!==a||i!==0&&f.nodeType!==3||(r=c+i),f!==u||l!==0&&f.nodeType!==3||(o=c+l),f.nodeType===3&&(c+=f.nodeValue.length),(b=f.firstChild)!==null;)v=f,f=b;for(;;){if(f===e)break t;if(v===a&&++s===i&&(r=c),v===u&&++m===l&&(o=c),(b=f.nextSibling)!==null)break;f=v,v=f.parentNode}f=b}a=r===-1||o===-1?null:{start:r,end:o}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ms={focusedElem:e,selectionRange:a},Xl=!1,n=(n&335544064)===n,Re=t,t=n?9270:1024;Re!==null;){if(e=Re,n&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)n&&Ss(a[i]);if(e.alternate===null&&(e.flags&2)!==0)n&&Zm(e),Fu(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Ss(a),Fu(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Zm(e),Fu(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,Re=a):(n&&A0(e),Fu(n))}}Ut=null}function Fu(e){for(;Re!==null;){var t=Re,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var i=t.stateNode;try{var u=Va(t.type,l);n=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){ce(t,t.return,c)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Hs(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Hs(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=In(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=Hn(l.default,l.update),l!=="none"&&Pl(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(T(163))}if(a=t.sibling,a!==null){a.return=t.return,Re=a;break}Re=t.return}}function C0(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:cn(e,n),a&4&&Uu(5,n);break;case 1:if(cn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(u){ce(n,n.return,u)}else{var l=Va(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){ce(n,n.return,u)}}a&64&&b0(n),a&512&&rn(n,n.return);break;case 3:if(cn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{zh(e,t)}catch(u){ce(n,n.return,u)}}break;case 27:t===null&&a&4&&w0(n);case 26:case 5:cn(e,n),t===null&&a&4&&vs(n),a&512&&rn(n,n.return);break;case 12:cn(e,n);break;case 31:cn(e,n),a&4&&k0(e,n);break;case 13:cn(e,n),a&4&&I0(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=P1.bind(null,n),kb(e,n))));break;case 22:if(a=n.memoizedState!==null||Me,!a){var i=t!==null&&t.memoizedState!==null||le;t=Me,l=le,Me=a,(le=i)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Kt(e,n,a)):cn(e,n),Me=t,le=l}break;case 30:cn(e,n),a&512&&rn(n,n.return);break;case 7:a&512&&rn(n,n.return);default:cn(e,n)}}function xs(e,t){for(e=e.child;e!==null;)E0(e,t),e=e.sibling}function E0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(r){ce(e,e.return,r)}As(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,P=!0}catch(r){ce(e,e.return,r)}break;case 18:try{var c=e.stateNode;t?dp(c,!0):dp(e.stateNode,!1)}catch(r){ce(e,e.return,r)}break;case 22:case 23:e.memoizedState===null&&xs(e,t);break;default:xs(e,t)}}function As(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:E0(n,a);break e;case 22:n.memoizedState===null&&As(n,a);break e;default:As(n,a)}}e=e.sibling}}function z0(e){var t=e.alternate;t!==null&&(e.alternate=null,z0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&$c(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Se=null,st=!1;function Zt(e,t,n){for(n=n.child;n!==null;)O0(e,t,n),n=n.sibling}function O0(e,t,n){if(At&&typeof At.onCommitFiberUnmount=="function")try{At.onCommitFiberUnmount(pu,n)}catch{}switch(n.tag){case 26:le||Le(n,t),Zt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!le&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:le||Le(n,t),Xi(n);var a=Se,l=st;Sa(n.type)&&(Se=n.stateNode,st=!1),Zt(e,t,n),gv(n.stateNode,n.type,n.memoizedProps),Se=a,st=l;break;case 5:le||Le(n,t),Xi(n);case 6:if(n.tag===6&&Xi(n),a=Se,l=st,Se=null,Zt(e,t,n),Se=a,st=l,Se!==null)if(st)try{(Se.nodeType===9?Se.body:Se.nodeName==="HTML"?Se.ownerDocument.body:Se).removeChild(n.stateNode),P=!0}catch(i){ce(n,t,i)}else try{Se.removeChild(n.stateNode),P=!0}catch(i){ce(n,t,i)}break;case 18:Se!==null&&(st?(e=Se,fp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Zl(e)):fp(Se,n.stateNode));break;case 4:a=Se,l=st,Se=n.stateNode.containerInfo,st=!0,Zt(e,t,n),Se=a,st=l;break;case 0:case 11:case 14:case 15:ga(2,n,t),le||ga(4,n,t),Zt(e,t,n);break;case 1:le||(Le(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&S0(n,t,a)),Zt(e,t,n);break;case 21:Zt(e,t,n);break;case 22:le=(a=le)||n.memoizedState!==null,Zt(e,t,n),le=a;break;case 30:Le(n,t),Zt(e,t,n);break;case 7:le||Le(n,t),Zt(e,t,n);break;default:Zt(e,t,n)}}function k0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Zl(e)}catch(n){ce(t,t.return,n)}}}function I0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Zl(e)}catch(n){ce(t,t.return,n)}}function L1(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Jm),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Jm),t;default:throw Error(T(435,e.tag))}}function Pu(e,t){var n=L1(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=$1.bind(null,e,a);a.then(l,l)}})}function lt(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],u=e,c=t,r=c;e:for(;r!==null;){switch(r.tag){case 27:if(Sa(r.type)){Se=r.stateNode,st=!1;break e}break;case 5:Se=r.stateNode,st=!1;break e;case 3:case 4:Se=r.stateNode.containerInfo,st=!0;break e}r=r.return}if(Se===null)throw Error(T(160));O0(u,c,i),Se=null,st=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)D0(t,e,n),t=t.sibling}var Jt=null;function D0(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}lt(t,e,n),it(e),l&4&&(ga(3,e,e.return),Uu(3,e),ga(5,e,e.return));break;case 1:lt(t,e,n),it(e),l&512&&(le||a===null||Le(a,a.return)),l&64&&Me&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(i=Jt,lt(t,e,n),it(e),l&512&&(le||a===null||Le(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(Me)e.stateNode=uv(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=i.ownerDocument||i;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[gu]||a[Ye]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),Qe(a,t,n),a[Ye]=e,Be(a),t=a;break e;case"link":if(i=Sp("link","href",l).get(t+(n.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(u,1);break t}}a=l.createElement(t),Qe(a,t,n),l.head.appendChild(a);break;case"meta":if(i=Sp("meta","content",l).get(t+(n.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(u,1);break t}}a=l.createElement(t),Qe(a,t,n),l.head.appendChild(a);break;default:throw Error(T(468,t))}a[Ye]=e,Be(a),t=a}e.stateNode=t}else Me||Ls(i,e.type,e.stateNode);else e.stateNode=bp(i,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||le||t.parentNode.removeChild(t)):l.count--,n===null?Me||Ls(i,e.type,e.stateNode):bp(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&wo(e,e.memoizedProps,a.memoizedProps);break;case 27:lt(t,e,n),it(e),l&512&&(le||a===null||Le(a,a.return)),a!==null&&l&4&&wo(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=ln,ln=!1,lt(t,e,n),ln=i,it(e),l&512&&(le||a===null||Le(a,a.return)),e.flags&32){t=e.stateNode;try{Hl(t,""),P=!0}catch(s){ce(e,e.return,s)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,wo(e,t,a!==null?a.memoizedProps:t)),l&1024&&(Ao=!0);break;case 6:if(lt(t,e,n),it(e),l&4){if(e.stateNode===null)throw Error(T(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,P=!0}catch(s){ce(e,e.return,s)}}break;case 3:if(P=!1,bc=null,i=Jt,Jt=ou(t.containerInfo),lt(t,e,n),Jt=i,it(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Zl(t.containerInfo)}catch(s){ce(e,e.return,s)}Ao&&(Ao=!1,_0(e)),P=!1;break;case 4:l=ln,ln=Me,a=nm(),i=Jt,Jt=ou(e.stateNode.containerInfo),lt(t,e,n),it(e),Jt=i,P&&Bi&&(Gc=!0),P=a,ln=l;break;case 12:lt(t,e,n),it(e);break;case 31:lt(t,e,n),it(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Pu(e,t)));break;case 13:lt(t,e,n),it(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(dr=xt()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Pu(e,t)));break;case 22:i=e.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var c=Me,r=le,o=ln;Me=c||i,ln=o||i,le=r||u,lt(t,e,n),le=r,ln=o,Me=c,it(e),l&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||a===null||u||Me||le||(t=u||le,n=Me,a=le,Me=i||Me,le=t,Zn(e,2),Me=n,le=a),!i&&ln||xs(e,i)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Pu(e,n))));break;case 19:lt(t,e,n),it(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Pu(e,t)));break;case 30:l&512&&(le||a===null||Le(a,a.return)),l=nm(),i=Bi,u=(n&335544064)===n,c=e.memoizedProps,Bi=u&&Hn(c.default,c.update)!=="none",lt(t,e,n),it(e),u&&a!==null&&P&&(e.flags|=4),Bi=i,P=l;break;case 21:break;case 7:l&512&&(le||a===null||Le(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:lt(t,e,n),it(e)}}function it(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(U0(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(Ef(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(Cf(l))break;l=l.return}var u=a;if(n==null)throw Error(T(160));switch(n.tag){case 27:var c=n.stateNode,r=xo(e);Lc(e,r,c,u);break;case 5:var o=n.stateNode;n.flags&32&&(Hl(o,""),n.flags&=-33);var s=xo(e);Lc(e,s,o,u);break;case 3:case 4:var m=n.stateNode.containerInfo,f=xo(e);gs(e,f,m,u);break;default:throw Error(T(161))}}catch(v){ce(e,e.return,v)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function _0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;_0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Xl=!0,t.reset(),Xl=!1),e=e.sibling}}function sl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)M0(t,e),t=t.sibling;else N0(t,!1)}function M0(e,t){var n=e.alternate;if(n===null)ys(e,!1);else switch(e.tag){case 3:if(ws=un=!1,Km(),sl(t,e),!un&&!Gc){if(e=on,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];rv(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ws=!0}on=null;break;case 5:sl(t,e);break;case 4:a=un,un=!1,sl(t,e),un&&(Gc=!0),un=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?ys(e,!1):sl(t,e));break;case 30:a=un,l=Km(),un=!1,sl(t,e),un&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=In(i,u),u=In(n.memoizedProps,u);var c=Hn(i.default,i.update);c==="none"?t=!1:(i=n.memoizedState,n.memoizedState=null,n=e.child,dt=0,t=zf(e,n,t,u,c,i,!0),dt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Ll(e,e.memoizedProps.onUpdate),on=l):l!==null&&(l.push.apply(l,on),on=l),un=(e.flags&32)!==0?!0:a;break;default:sl(t,e)}}function cn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)C0(e,t.alternate,t),t=t.sibling}function Zn(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:ga(4,n,n.return),Zn(n,a);break;case 1:Le(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&S0(n,n.return,l),Zn(n,a);break;case 27:(a&2)!==0&&gv(n.stateNode,n.type,n.memoizedProps);case 5:Le(n,n.return),n.tag!==5&&n.tag!==27||Xi(n),Zn(n,a);break;case 6:Xi(n);break;case 26:Le(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||le||l.parentNode.removeChild(l),Zn(n,a);break;case 22:n.memoizedState===null&&Zn(n,a);break;case 30:Le(n,n.return),Zn(n,a);break;case 7:Le(n,n.return);default:Zn(n,a)}e=e.sibling}}function Kt(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,i=t,u=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:Kt(l,i,n),Uu(4,i);break;case 1:if(Kt(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(s){ce(a,a.return,s)}if(a=i,l=a.updateQueue,l!==null){var r=a.stateNode;try{var o=l.shared.hiddenCallbacks;if(o!==null)for(l.shared.hiddenCallbacks=null,l=0;l<o.length;l++)Eh(o[l],r)}catch(s){ce(a,a.return,s)}}c&&u&64&&b0(i),rn(i,i.return);break;case 27:(n&2)!==0&&w0(i);case 5:i.tag!==5&&i.tag!==27||Xm(i),Kt(l,i,n),c&&a===null&&u&4&&vs(i),rn(i,i.return);break;case 6:Xm(i);break;case 26:r=i.stateNode,i.memoizedState!==null||r===null||Me||Ls(ou(r.ownerDocument),i.type,r),Kt(l,i,n),c&&a===null&&u&4&&vs(i),rn(i,i.return);break;case 12:Kt(l,i,n);break;case 31:Kt(l,i,n),c&&u&4&&k0(l,i);break;case 13:Kt(l,i,n),c&&u&4&&I0(l,i);break;case 22:i.memoizedState===null&&Kt(l,i,n),rn(i,i.return);break;case 30:Kt(l,i,n),rn(i,i.return);break;case 7:rn(i,i.return);default:Kt(l,i,n)}t=t.sibling}}function Of(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&bu(n))}function kf(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&bu(e))}function Dt(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)R0(e,t,n,a),t=t.sibling;else l&&T0(t)}function R0(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&hc(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Dt(e,t,n,a),i&2048&&Uu(9,t);break;case 1:Dt(e,t,n,a);break;case 3:Dt(e,t,n,a),l&&ws&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&bu(i)));break;case 12:if(i&2048){Dt(e,t,n,a),i=t.stateNode;try{var u=t.memoizedProps,c=u.id,r=u.onPostCommit;typeof r=="function"&&r(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(o){ce(t,t.return,o)}}else Dt(e,t,n,a);break;case 31:Dt(e,t,n,a);break;case 13:Dt(e,t,n,a);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&hc(c),u._visibility&2?Dt(e,t,n,a):Zi(e,t)):(l&&c!==null&&c.memoizedState!==null&&hc(t),u._visibility&2?Dt(e,t,n,a):(u._visibility|=2,dl(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Of(c,t);break;case 24:Dt(e,t,n,a),i&2048&&kf(t.alternate,t);break;case 30:l&&(i=t.alternate,i!==null&&(vn(i.child,!0),vn(t.child,!0))),Dt(e,t,n,a);break;default:Dt(e,t,n,a)}}function dl(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,c=n,r=a,o=u.flags;switch(u.tag){case 0:case 11:case 15:dl(i,u,c,r,l),Uu(8,u);break;case 23:break;case 22:var s=u.stateNode;u.memoizedState!==null?s._visibility&2?dl(i,u,c,r,l):Zi(i,u):(s._visibility|=2,dl(i,u,c,r,l)),l&&o&2048&&Of(u.alternate,u);break;case 24:dl(i,u,c,r,l),l&&o&2048&&kf(u.alternate,u);break;default:dl(i,u,c,r,l)}t=t.sibling}}function Zi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:Zi(n,a),l&2048&&Of(a.alternate,a);break;case 24:Zi(n,a),l&2048&&kf(a.alternate,a);break;default:Zi(n,a)}t=t.sibling}}var ka=8192;function Ea(e,t,n){if(e.subtreeFlags&ka)for(e=e.child;e!==null;)B0(e,t,n),e=e.sibling}function B0(e,t,n){switch(e.tag){case 26:Ea(e,t,n),e.flags&ka&&(e.memoizedState!==null?Vb(n,Jt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&wp(n,e)));break;case 5:Ea(e,t,n),e.flags&ka&&(e=e.stateNode,(t&335544128)===t&&wp(n,e));break;case 3:case 4:var a=Jt;Jt=ou(e.stateNode.containerInfo),Ea(e,t,n),Jt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=ka,ka=16777216,Ea(e,t,n),ka=a):Ea(e,t,n));break;case 30:if((e.flags&ka)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,Ut===null&&(Ut=new Map),Ut.set(a,l)}Ea(e,t,n);break;default:Ea(e,t,n)}}function H0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Oi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Re=a,j0(a,e)}H0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)q0(e),e=e.sibling}function q0(e){switch(e.tag){case 0:case 11:case 15:Oi(e),e.flags&2048&&ga(9,e,e.return);break;case 3:Oi(e);break;case 12:Oi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,vc(e)):Oi(e);break;default:Oi(e)}}function vc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Re=a,j0(a,e)}H0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ga(8,t,t.return),vc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,vc(t));break;default:vc(t)}e=e.sibling}}function j0(e,t){for(;Re!==null;){var n=Re;switch(n.tag){case 0:case 11:case 15:ga(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:bu(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Re=a;else e:for(n=e;Re!==null;){a=Re;var l=a.sibling,i=a.return;if(z0(a),a===n){Re=null;break e}if(l!==null){l.return=i,Re=l;break e}Re=i}}}var Y1={getCacheForType:function(e){var t=Ge(Ee),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ge(Ee).controller.signal}},G1=typeof WeakMap=="function"?WeakMap:Map,ee=0,se=null,K=null,F=0,ie=0,yt=null,ta=!1,$l=!1,If=!1,Rn=0,Ae=0,ya=0,Ha=0,Wc=0,wt=0,jl=0,Ki=null,ft=null,Ts=!1,dr=0,L0=0,Vc=1/0,Qc=null,sa=null,we=0,Pt=null,Qa=null,hn=0,Ns=0,Cs=null,Y0=null,Dl=null,_l=null,Ml=null,Ji=0,gc=null;function Nt(){return(ee&2)!==0&&F!==0?F&-F:L.T!==null?_f():Qp()}function G0(){if(wt===0)if((F&536870912)===0||V){var e=qu;qu<<=1,(qu&3932160)===0&&(qu=262144),wt=e}else wt=536870912;return e=Xe.current,e!==null&&(e.flags|=32),wt}function Ll(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=sv(In(e.memoizedProps,n))),_l===null&&(_l=[]),_l.push(t.bind(null,a))}}function pt(e,t,n){(e===se&&(ie===2||ie===9)||e.cancelPendingCommit!==null)&&(Yl(e,0),na(e,F,wt,!1)),vu(e,n),((ee&2)===0||e!==se)&&(e===se&&((ee&2)===0&&(Ha|=n),Ae===4&&na(e,F,wt,!1)),yn(e))}function W0(e,t,n){if((ee&6)!==0)throw Error(T(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||hu(e,t),l=a?Q1(e,t):To(e,t,!0),i=a;do{if(l===0){$l&&!a&&na(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!W1(n)){l=To(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;l=Ki;var r=c.current.memoizedState.isDehydrated;if(r&&(Yl(c,u).flags|=256),u=To(c,u,!1),u!==2&&u!==6){if(If&&!r){c.errorRecoveryDisabledLanes|=i,Ha|=i,l=4;break e}i=ft,ft=l,i!==null&&(ft===null?ft=i:ft.push.apply(ft,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){Yl(e,0),na(e,t,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(T(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:na(a,t,wt,!ta);break e;case 2:ft=null;break;case 3:case 5:break;default:throw Error(T(329))}if((t&62914560)===t&&(l=dr+300-xt(),10<l)){if(na(a,t,wt,!ta),Pc(a,0,!0)!==0)break e;hn=t,a.timeoutHandle=Rf(Fm.bind(null,a,n,ft,Qc,Ts,t,wt,Ha,jl,ta,i,"Throttled",-0,0),l);break e}Fm(a,n,ft,Qc,Ts,t,wt,Ha,jl,ta,i,null,-0,0)}}break}while(!0);yn(e)}function Fm(e,t,n,a,l,i,u,c,r,o,s,m,f,v){e.timeoutHandle=-1;var b=t.subtreeFlags,S=(i&335544064)===i;if(m=null,(S||b&8192||(b&16785408)===16785408)&&(m={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:fn},Ut=null,B0(t,i,m),S&&(b=m,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(b.count++,b.waitingForViewTransition=!0,b=su.bind(b),S.finished.then(b,b))),b=(i&62914560)===i?dr-xt():(i&4194048)===i?L0-xt():0,b=Qb(m,b),b!==null)){hn=i,e.cancelPendingCommit=b($m.bind(null,e,t,i,n,a,l,u,c,r,o,s,m,null,f,v)),na(e,i,u,!o);return}$m(e,t,i,n,a,l,u,c,r,o,s,m)}function W1(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!Ct(i(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function na(e,t,n,a){t=Lp(e,t),t&=~Wc,t&=~Ha,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var i=31-Tt(l),u=1<<i;a[i]=-1,l&=~u}n!==0&&Gp(e,n,t)}function mr(){return(ee&6)===0?(wu(0,!1),!1):!0}function Df(){if(K!==null){if(ie===0)var e=K.return;else e=K,En=Fa=null,vf(e),Ol=null,au=0,e=K;for(;e!==null;)y0(e.alternate,e),e=e.return;K=null}}function Yl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,db(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),hn=0,Df(),se=e,K=n=zn(e.current,null),F=t,ie=0,yt=null,ta=!1,$l=hu(e,t),If=!1,jl=wt=Wc=Ha=ya=Ae=0,ft=Ki=null,Ts=!1,Rn=Lp(e,t),ar(),n}function V0(e,t){W=null,L.H=Hc,t===Fl||t===ur?(t=Am(),ie=3):t===rf?(t=Am(),ie=4):ie=t===Af?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,yt=t,K===null&&(Ae=1,qc(e,Ht(t,e.current)))}function Q0(){var e=Xe.current;return e===null?!0:(F&4194048)===F?$e===null:(F&62914560)===F||(F&536870912)!==0?e===$e:!1}function X0(){var e=L.H;return L.H=Hc,e===null?Hc:e}function Z0(){var e=L.A;return L.A=Y1,e}function Xc(){Ae=4,ta||(F&4194048)!==F&&Xe.current!==null||($l=!0),(ya&134217727)===0&&(Ha&134217727)===0||se===null||na(se,F,wt,!1)}function To(e,t,n){var a=ee;ee|=2;var l=X0(),i=Z0();(se!==e||F!==t)&&(Qc=null,Yl(e,t)),t=!1;var u=Ae;e:do try{if(ie!==0&&K!==null){var c=K,r=yt;switch(ie){case 8:Df(),u=6;break e;case 3:case 2:case 9:case 6:Xe.current===null&&(t=!0);var o=ie;if(ie=0,yt=null,Tl(e,c,r,o),n&&$l){u=0;break e}break;default:o=ie,ie=0,yt=null,Tl(e,c,r,o)}}V1(),u=Ae;break}catch(s){V0(e,s)}while(!0);return t&&e.shellSuspendCounter++,En=Fa=null,ee=a,L.H=l,L.A=i,K===null&&(se=null,F=0,ar()),u}function V1(){for(;K!==null;)K0(K)}function Q1(e,t){var n=ee;ee|=2;var a=X0(),l=Z0();se!==e||F!==t?(Qc=null,Vc=xt()+500,Yl(e,t)):$l=hu(e,t);e:do try{if(ie!==0&&K!==null){t=K;var i=yt;t:switch(ie){case 1:ie=0,yt=null,Tl(e,t,i,1);break;case 2:case 9:if(xm(i)){ie=0,yt=null,Pm(t);break}t=function(){ie!==2&&ie!==9||se!==e||(ie=7),yn(e)},i.then(t,t);break e;case 3:ie=7;break e;case 4:ie=5;break e;case 7:xm(i)?(ie=0,yt=null,Pm(t)):(ie=0,yt=null,Tl(e,t,i,7));break;case 5:var u=null;switch(K.tag){case 26:u=K.memoizedState;case 5:case 27:var c=K;if(u?Sv(u):c.stateNode.complete){ie=0,yt=null;var r=c.sibling;if(r!==null)K=r;else{var o=c.return;o!==null?(K=o,pr(o)):K=null}break t}}ie=0,yt=null,Tl(e,t,i,5);break;case 6:ie=0,yt=null,Tl(e,t,i,6);break;case 8:Df(),Ae=6;break e;default:throw Error(T(462))}}X1();break}catch(s){V0(e,s)}while(!0);return En=Fa=null,L.H=a,L.A=l,ee=n,K!==null?0:(se=null,F=0,ar(),Ae)}function X1(){for(;K!==null&&!sy();)K0(K)}function K0(e){var t=g0(e.alternate,e,Rn);e.memoizedProps=e.pendingProps,t===null?pr(e):K=t}function Pm(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=jm(n,t,t.pendingProps,t.type,void 0,F);break;case 11:t=jm(n,t,t.pendingProps,t.type.render,t.ref,F);break;case 5:vf(t);var a=t;a===He&&(V?(kc(a),a.tag===5&&a.stateNode!=null&&(ve=a.stateNode)):(kc(a),V=!0));default:y0(n,t),t=K=bh(t,Rn),t=g0(n,t,Rn)}e.memoizedProps=e.pendingProps,t===null?pr(e):K=t}function Tl(e,t,n,a){En=Fa=null,vf(t),Ol=null,au=0;var l=t.return;try{if(_1(e,l,t,n,F)){Ae=1,qc(e,Ht(n,e.current)),K=null;return}}catch(i){if(l!==null)throw K=l,i;Ae=1,qc(e,Ht(n,e.current)),K=null;return}t.flags&32768?(V||a===1?e=!0:$l||(F&536870912)!==0?e=!1:(ta=e=!0,(a===2||a===9||a===3||a===6)&&(a=Xe.current,a!==null&&a.tag===13&&(a.flags|=16384))),J0(t,e)):pr(t)}function pr(e){var t=e;do{if((t.flags&32768)!==0){J0(t,ta);return}e=t.return;var n=H1(t.alternate,t,Rn);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Ae===0&&(Ae=5)}function J0(e,t){do{var n=q1(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Ae=6,K=null}function $m(e,t,n,a,l,i,u,c,r,o,s,m){e.cancelPendingCommit=null;do hr();while(we!==0);if((ee&6)!==0)throw Error(T(327));if(t!==null){if(t===e.current)throw Error(T(177));e===se&&(K=se=null,F=0),Qa=t,Pt=e,hn=n,Cs=l,Y0=a,Z1(e,t,n,u,c,r,m)}}function Z1(e,t,n,a,l,i,u){var c=t.lanes|t.childLanes;if(Ns=c,c|=tf,Sy(e,n,c,a,l,i),_l=null,(n&335544064)===n?(Ml=w1(e),a=10262):(Ml=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,eb(Nc,function(){return ks(),null})):(e.callbackNode=null,e.callbackPriority=0),Yc=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=L.T,L.T=null,l=te.p,te.p=2,i=ee,ee|=4;try{j1(e,t,n)}finally{ee=i,te.p=l,L.T=a}}we=1,Yc?Dl=yb(u,e.containerInfo,Ml,Es,zs,J1,Os,ks,K1,null,null):(Es(),zs(),Os())}function K1(e){if(we!==0){var t=Pt.onRecoverableError;t(e,{componentStack:null})}}function J1(){we===3&&(we=0,M0(Qa,Pt),we=4)}function Es(){if(we===1){we=0;var e=Pt,t=Qa,n=hn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=L.T,L.T=null;var l=te.p;te.p=2;var i=ee;ee|=4;try{Bi=Gc=!1,D0(t,e,n),n=Ms;var u=fh(e.containerInfo),c=n.focusedElem,r=n.selectionRange;if(u!==c&&c&&c.ownerDocument&&sh(c.ownerDocument.documentElement,c)){if(r!==null&&ef(c)){var o=r.start,s=r.end;if(s===void 0&&(s=o),"selectionStart"in c)c.selectionStart=o,c.selectionEnd=Math.min(s,c.value.length);else{var m=c.ownerDocument||document,f=m&&m.defaultView||window;if(f.getSelection){var v=f.getSelection(),b=c.textContent.length,S=Math.min(r.start,b),U=r.end===void 0?S:Math.min(r.end,b);!v.extend&&S>U&&(u=U,U=S,S=u);var g=hm(c,S),p=hm(c,U);if(g&&p&&(v.rangeCount!==1||v.anchorNode!==g.node||v.anchorOffset!==g.offset||v.focusNode!==p.node||v.focusOffset!==p.offset)){var d=m.createRange();d.setStart(g.node,g.offset),v.removeAllRanges(),S>U?(v.addRange(d),v.extend(p.node,p.offset)):(d.setEnd(p.node,p.offset),v.addRange(d))}}}}for(m=[],v=c;v=v.parentNode;)v.nodeType===1&&m.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<m.length;c++){var y=m[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Xl=!!_s,Ms=_s=null}finally{ee=i,te.p=l,L.T=a}}e.current=t,we=2}}function zs(){if(we===2){we=0;var e=Pt,t=Qa,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=L.T,L.T=null;var a=te.p;te.p=2;var l=ee;ee|=4;try{C0(e,t.alternate,t)}finally{ee=l,te.p=a,L.T=n}}we=3}}function Os(){if(we===4||we===3){we=0;var e=Dl;Dl=null,fy();var t=Pt,n=Qa,a=hn,l=Y0,i=(a&335544064)===a?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?we=5:(we=0,Qa=Pt=null,F0(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(sa=null),Zs(a),n=n.stateNode,At&&typeof At.onCommitFiberRoot=="function")try{At.onCommitFiberRoot(pu,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=L.T,i=te.p,te.p=2,L.T=null;try{for(var u=t.onRecoverableError,c=0;c<l.length;c++){var r=l[c];u(r.value,{componentStack:r.stack})}}finally{L.T=n,te.p=i}}if(l=_l,u=Ml,Ml=null,l!==null&&(_l=null,u===null&&(u=[]),e!==null))for(r=0;r<l.length;r++)n=(0,l[r])(u),n!==void 0&&e.finished.finally(n);(hn&3)!==0&&hr(),yn(t),i=t.pendingLanes,(a&261930)!==0&&(i&42)!==0?t===gc?Ji++:(Ji=0,gc=t):(Ji=0,gc=null),wu(0,!1)}}function F0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,bu(t)))}function hr(){return Dl!==null&&(Dl.skipTransition(),Dl=null),Es(),zs(),Os(),ks()}function ks(){if(we!==5)return!1;var e=Pt,t=Ns;Ns=0;var n=Zs(hn),a=L.T,l=te.p;try{te.p=32>n?32:n,L.T=null,n=Cs,Cs=null;var i=Pt,u=hn;if(we=0,Qa=Pt=null,hn=0,(ee&6)!==0)throw Error(T(331));var c=ee;if(ee|=4,q0(i.current),R0(i,i.current,u,n),ee=c,wu(0,!1),At&&typeof At.onPostCommitFiberRoot=="function")try{At.onPostCommitFiberRoot(pu,i)}catch{}return!0}finally{te.p=l,L.T=a,F0(e,t)}}function ep(e,t,n){t=Ht(n,t),t=ss(e.stateNode,t,2),e=ca(e,t,2),e!==null&&(vu(e,2),yn(e))}function ce(e,t,n){if(e.tag===3)ep(e,e,n);else for(;t!==null;){if(t.tag===3){ep(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(sa===null||!sa.has(a))){e=Ht(n,e),n=d0(2),a=ca(t,n,2),a!==null&&(m0(n,a,t,e),vu(a,2),yn(a));break}}t=t.return}}function No(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new G1;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(If=!0,l.add(n),e=F1.bind(null,e,t,n),t.then(e,e))}function F1(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,se===e&&(F&n)===n&&((Ae===4||Ae===3&&(F&62914560)===F&&300>xt()-dr)&&(ee&2)===0?Yl(e,0):Wc|=n,jl===F&&(jl=0)),yn(e)}function P0(e,t){t===0&&(t=Yp()),e=Ja(e,t),e!==null&&(vu(e,t),yn(e))}function P1(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),P0(e,n)}function $1(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(T(314))}a!==null&&a.delete(t),P0(e,n)}function eb(e,t){return Qs(e,t)}var Gl=null,ml=null,Is=!1,Zc=!1,Co=!1,aa=0;function yn(e){e!==ml&&e.next===null&&(ml===null?Gl=ml=e:ml=ml.next=e),Zc=!0,Is||(Is=!0,nb())}function wu(e,t){if(!Co&&Zc){Co=!0;do for(var n=!1,a=Gl;a!==null;){if(!t)if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var u=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-Tt(42|e)+1)-1,i&=l&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,tp(a,i))}else i=F,i=Pc(a,a===se?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||hu(a,i)||(n=!0,tp(a,i));a=a.next}while(n);Co=!1}}function tb(){$0()}function $0(){Zc=Is=!1;var e=0;aa!==0&&fb()&&(e=aa);for(var t=xt(),n=null,a=Gl;a!==null;){var l=a.next,i=ev(a,t);i===0?(a.next=null,n===null?Gl=l:n.next=l,l===null&&(ml=n)):(n=a,(e!==0||(i&3)!==0)&&(Zc=!0)),a=l}we!==0&&we!==5||wu(e,!1),aa!==0&&(aa=0)}function ev(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-Tt(i),c=1<<u,r=l[u];r===-1?((c&n)===0||(c&a)!==0)&&(l[u]=by(c,t)):r<=t&&(e.expiredLanes|=c),i&=~c}if(t=se,n=F,n=Pc(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(ie===2||ie===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&lo(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||hu(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&lo(a),Zs(n)){case 2:case 8:n=qp;break;case 32:n=Nc;break;case 268435456:n=jp;break;default:n=Nc}return a=tv.bind(null,e),n=Qs(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&lo(a),e.callbackPriority=2,e.callbackNode=null,2}function tv(e,t){if(we!==0&&we!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(hr()&&e.callbackNode!==n)return null;var a=F;return a=Pc(e,e===se?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(W0(e,a,t),ev(e,xt()),e.callbackNode!=null&&e.callbackNode===n?tv.bind(null,e):null)}function tp(e,t){if(hr())return null;W0(e,t,!0)}function nb(){mb(function(){(ee&6)!==0?Qs(Hp,tb):$0()})}function _f(){if(aa===0){var e=Ya;e===0&&(e=Hu,Hu<<=1,(Hu&261888)===0&&(Hu=256)),aa=e}return aa}function np(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ic(e)}function ab(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var i=np((l[vt]||null).action),u=a.submitter;u&&(t=(t=u[vt]||null)?np(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var c=new er("action","action",null,a,l);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(aa!==0){var r=new FormData(l,u);rs(n,{pending:!0,data:r,method:l.method,action:i},null,r)}}else typeof i=="function"&&(c.preventDefault(),r=new FormData(l,u),rs(n,{pending:!0,data:r,method:l.method,action:i},i,r))},currentTarget:l}]})}}for($u=0;$u<Fo.length;$u++)ec=Fo[$u],ap=ec.toLowerCase(),lp=ec[0].toUpperCase()+ec.slice(1),$t(ap,"on"+lp);var ec,ap,lp,$u;$t(mh,"onAnimationEnd");$t(ph,"onAnimationIteration");$t(hh,"onAnimationStart");$t("dblclick","onDoubleClick");$t("focusin","onFocus");$t("focusout","onBlur");$t(p1,"onTransitionRun");$t(h1,"onTransitionStart");$t(v1,"onTransitionCancel");$t(vh,"onTransitionEnd");Bl("onMouseEnter",["mouseout","mouseover"]);Bl("onMouseLeave",["mouseout","mouseover"]);Bl("onPointerEnter",["pointerout","pointerover"]);Bl("onPointerLeave",["pointerout","pointerover"]);Za("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Za("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Za("onBeforeInput",["compositionend","keypress","textInput","paste"]);Za("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Za("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Za("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var uu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(uu));function nv(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var u=a.length-1;0<=u;u--){var c=a[u],r=c.instance,o=c.currentTarget;if(c=c.listener,r!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=o;try{i(l)}catch(s){Ec(s)}l.currentTarget=null,i=r}else for(u=0;u<a.length;u++){if(c=a[u],r=c.instance,o=c.currentTarget,c=c.listener,r!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=o;try{i(l)}catch(s){Ec(s)}l.currentTarget=null,i=r}}}}function Z(e,t){var n=t[Pd];n===void 0&&(n=t[Pd]=new Set);var a=e+"__bubble";n.has(a)||(av(t,e,2,!1),n.add(a))}function Eo(e,t,n){var a=0;t&&(a|=4),av(n,e,a,t)}var tc="_reactListening"+Math.random().toString(36).slice(2);function Mf(e){if(!e[tc]){e[tc]=!0,Zp.forEach(function(n){n!=="selectionchange"&&(lb.has(n)||Eo(n,!1,e),Eo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[tc]||(t[tc]=!0,Eo("selectionchange",!1,t))}}function av(e,t,n,a){switch(Cv(t)){case 2:var l=Jb;break;case 8:l=Fb;break;default:l=Yf}n=l.bind(null,t,n,e),l=void 0,!Xo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function zo(e,t,n,a,l){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var c=a.stateNode.containerInfo;if(c===l)break;if(u===4)for(u=a.return;u!==null;){var r=u.tag;if((r===3||r===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;c!==null;){if(u=Ia(c),u===null)return;if(r=u.tag,r===5||r===6||r===26||r===27){a=i=u;continue e}c=c.parentNode}}a=a.return}nh(function(){var o=i,s=Js(n),m=[];e:{var f=gh.get(e);if(f!==void 0){var v=er,b=e;switch(e){case"keypress":if(cc(n)===0)break e;case"keydown":case"keyup":v=Wy;break;case"focusin":b="focus",v=so;break;case"focusout":b="blur",v=so;break;case"beforeblur":case"afterblur":v=so;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=Iy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Ky;break;case mh:case ph:case hh:v=My;break;case vh:v=Fy;break;case"scroll":case"scrollend":v=Oy;break;case"wheel":v=$y;break;case"copy":case"cut":case"paste":v=By;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=rm;break;case"submit":v=Xy;break;case"toggle":case"beforetoggle":v=t1}var S=(t&4)!==0,U=!S&&(e==="scroll"||e==="scrollend"),g=S?f!==null?f+"Capture":null:f;S=[];for(var p=o,d;p!==null;){var y=p;if(d=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||d===null||g===null||(y=Pi(p,g),y!=null&&S.push(cu(p,y,d))),U)break;p=p.return}0<S.length&&(f=new v(f,b,null,n,s),m.push({event:f,listeners:S}))}}if((t&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",v&&n!==Qo&&(b=n.relatedTarget||n.fromElement)&&(Ia(b)||b[Kl]))break e;(f||v)&&(b=s.window===s?s:(v=s.ownerDocument)?v.defaultView||v.parentWindow:window,f?(v=n.relatedTarget||n.toElement,f=o,v=v?Ia(v):null,v!==null&&(U=mu(v),S=v.tag,v!==U||S!==5&&S!==27&&S!==6)&&(v=null)):(f=null,v=o),f!==v&&(S=um,y="onMouseLeave",g="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(S=rm,y="onPointerLeave",g="onPointerEnter",p="pointer"),U=f==null?b:Mi(f),d=v==null?b:Mi(v),b=new S(y,p+"leave",f,n,s),b.target=U,b.relatedTarget=d,y=null,Ia(s)===o&&(S=new S(g,p+"enter",v,n,s),S.target=d,S.relatedTarget=U,y=S),U=y,S=f&&v?_o(f,v,ib):null,f!==null&&ip(m,b,f,S,!1),v!==null&&U!==null&&ip(m,U,v,S,!0)))}e:{if(f=o?Mi(o):window,v=f.nodeName&&f.nodeName.toLowerCase(),v==="select"||v==="input"&&f.type==="file")var A=dm;else if(fm(f))if(rh)A=f1;else{A=o1;var z=r1}else v=f.nodeName,!v||v.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?o&&Ks(o.elementType)&&(A=dm):A=s1;if(A&&(A=A(e,o))){ch(m,A,n,s);break e}z&&z(e,f,o)}switch(z=o?Mi(o):window,e){case"focusin":(fm(z)||z.contentEditable==="true")&&(bl=z,Ko=o,ji=null);break;case"focusout":ji=Ko=bl=null;break;case"mousedown":Jo=!0;break;case"contextmenu":case"mouseup":case"dragend":Jo=!1,vm(m,n,s);break;case"selectionchange":if(m1)break;case"keydown":case"keyup":vm(m,n,s)}var w;if($s)e:{switch(e){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else yl?ih(e,n)&&(x="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(x="onCompositionStart");x&&(lh&&n.locale!=="ko"&&(yl||x!=="onCompositionStart"?x==="onCompositionEnd"&&yl&&(w=ah()):($n=s,Fs="value"in $n?$n.value:$n.textContent,yl=!0)),z=Kc(o,x),0<z.length&&(x=new cm(x,e,null,n,s),m.push({event:x,listeners:z}),w?x.data=w:(w=uh(n),w!==null&&(x.data=w)))),(w=a1?l1(e,n):i1(e,n))&&(x=Kc(o,"onBeforeInput"),0<x.length&&(z=new cm("onBeforeInput","beforeinput",null,n,s),m.push({event:z,listeners:x}),z.data=w)),ab(m,e,o,n,s)}nv(m,t)})}function cu(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Kc(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Pi(e,n),l!=null&&a.unshift(cu(e,l,i)),l=Pi(e,t),l!=null&&a.push(cu(e,l,i))),e.tag===3)return a;e=e.return}return[]}function ib(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ip(e,t,n,a,l){for(var i=t._reactName,u=[];n!==null&&n!==a;){var c=n,r=c.alternate,o=c.stateNode;if(c=c.tag,r!==null&&r===a)break;c!==5&&c!==26&&c!==27||o===null||(r=o,l?(o=Pi(n,i),o!=null&&u.unshift(cu(n,o,r))):l||(o=Pi(n,i),o!=null&&u.push(cu(n,o,r)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var ub=/\r\n?/g,cb=/\u0000|\uFFFD/g;function up(e){return(typeof e=="string"?e:""+e).replace(ub,`
`).replace(cb,"")}function lv(e,t){return t=up(t),up(e)===t}function ue(e,t,n,a,l,i){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Hl(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Hl(e,""+a);else return;break;case"className":Lu(e,"class",a);break;case"tabIndex":Lu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Lu(e,n,a);break;case"style":th(e,a,i);return;case"data":if(t!=="object"){Lu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ic(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&ue(e,t,"name",l.name,l,null),ue(e,t,"formEncType",l.formEncType,l,null),ue(e,t,"formMethod",l.formMethod,l,null),ue(e,t,"formTarget",l.formTarget,l,null)):(ue(e,t,"encType",l.encType,l,null),ue(e,t,"method",l.method,l,null),ue(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ic(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=fn);return;case"onScroll":a!=null&&Z("scroll",e);return;case"onScrollEnd":a!=null&&Z("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(T(60));i?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=ic(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":Z("beforetoggle",e),Z("toggle",e),lc(e,"popover",a);break;case"xlinkActuate":Tn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Tn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Tn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Tn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Tn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Tn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":lc(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Ey.get(n)||n,lc(e,n,a);else return}P=!0}function Ds(e,t,n,a,l,i){switch(n){case"style":th(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(T(60));i?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Hl(e,a);else if(typeof a=="number"||typeof a=="bigint")Hl(e,""+a);else return;break;case"onScroll":a!=null&&Z("scroll",e);return;case"onScrollEnd":a!=null&&Z("scrollend",e);return;case"onClick":a!=null&&(e.onclick=fn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Kp.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),i=n.slice(2,l?n.length-7:void 0),t=e[vt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(i,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,a,l);break e}P=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):lc(e,n,a)}return}P=!0}function Qe(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Z("error",e),Z("load",e);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(T(137,t));default:ue(e,t,i,u,n,null)}}l&&ue(e,t,"srcSet",n.srcSet,n,null),a&&ue(e,t,"src",n.src,n,null);return;case"input":Z("invalid",e);var c=i=u=l=null,r=null,o=null;for(a in n)if(n.hasOwnProperty(a)){var s=n[a];if(s!=null)switch(a){case"name":l=s;break;case"type":u=s;break;case"checked":r=s;break;case"defaultChecked":o=s;break;case"value":i=s;break;case"defaultValue":c=s;break;case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(T(137,t));break;default:ue(e,t,a,s,n,null)}}Pp(e,i,c,r,o,u,l,!1);return;case"select":Z("invalid",e),a=u=i=null;for(l in n)if(n.hasOwnProperty(l)&&(c=n[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":a=c;default:ue(e,t,l,c,n,null)}t=i,n=u,e.multiple=!!a,t!=null?Cl(e,!!a,t,!1):n!=null&&Cl(e,!!a,n,!0);return;case"textarea":Z("invalid",e),i=l=a=null;for(u in n)if(n.hasOwnProperty(u)&&(c=n[u],c!=null))switch(u){case"value":a=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(T(91));break;default:ue(e,t,u,c,n,null)}eh(e,a,l,i);return;case"option":for(r in n)n.hasOwnProperty(r)&&(a=n[r],a!=null)&&(r==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":ue(e,t,r,a,n,null));return;case"dialog":Z("beforetoggle",e),Z("toggle",e),Z("cancel",e),Z("close",e);break;case"iframe":case"object":Z("load",e);break;case"video":case"audio":for(a=0;a<uu.length;a++)Z(uu[a],e);break;case"image":Z("error",e),Z("load",e);break;case"details":Z("toggle",e);break;case"embed":case"source":case"link":Z("error",e),Z("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(o in n)if(n.hasOwnProperty(o)&&(a=n[o],a!=null))switch(o){case"children":case"dangerouslySetInnerHTML":throw Error(T(137,t));default:ue(e,t,o,a,n,null)}return;default:if(Ks(t)){for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!==void 0&&Ds(e,t,s,a,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!=null&&ue(e,t,c,a,n,null))}var rb={};function ob(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,c=null,r=null,o=null,s=null;for(v in n){var m=n[v];if(n.hasOwnProperty(v)&&m!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":r=m;default:a.hasOwnProperty(v)||ue(e,t,v,null,a,m)}}for(var f in a){var v=a[f];if(m=n[f],a.hasOwnProperty(f)&&(v!=null||m!=null))switch(f){case"type":v!==m&&(P=!0),i=v;break;case"name":v!==m&&(P=!0),l=v;break;case"checked":v!==m&&(P=!0),o=v;break;case"defaultChecked":v!==m&&(P=!0),s=v;break;case"value":v!==m&&(P=!0),u=v;break;case"defaultValue":v!==m&&(P=!0),c=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(T(137,t));break;default:v!==m&&ue(e,t,f,v,a,m)}}Vo(e,u,c,r,o,s,i,l);return;case"select":v=u=c=f=null;for(i in n)if(r=n[i],n.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":v=r;default:a.hasOwnProperty(i)||ue(e,t,i,null,a,r)}for(l in a)if(i=a[l],r=n[l],a.hasOwnProperty(l)&&(i!=null||r!=null))switch(l){case"value":i!==r&&(P=!0),f=i;break;case"defaultValue":i!==r&&(P=!0),c=i;break;case"multiple":i!==r&&(P=!0),u=i;default:i!==r&&ue(e,t,l,i,a,r)}t=c,n=u,a=v,f!=null?Cl(e,!!n,f,!1):!!a!=!!n&&(t!=null?Cl(e,!!n,t,!0):Cl(e,!!n,n?[]:"",!1));return;case"textarea":v=f=null;for(c in n)if(l=n[c],n.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:ue(e,t,c,null,a,l)}for(u in a)if(l=a[u],i=n[u],a.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(P=!0),f=l;break;case"defaultValue":l!==i&&(P=!0),v=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(T(91));break;default:l!==i&&ue(e,t,u,l,a,i)}$p(e,f,v);return;case"option":for(var b in n)f=n[b],n.hasOwnProperty(b)&&f!=null&&!a.hasOwnProperty(b)&&(b==="selected"?e.selected=!1:ue(e,t,b,null,a,f));for(r in a)f=a[r],v=n[r],a.hasOwnProperty(r)&&f!==v&&(f!=null||v!=null)&&(r==="selected"?(f!==v&&(P=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):ue(e,t,r,f,a,v));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)f=n[S],n.hasOwnProperty(S)&&f!=null&&!a.hasOwnProperty(S)&&ue(e,t,S,null,a,f);for(o in a)if(f=a[o],v=n[o],a.hasOwnProperty(o)&&f!==v&&(f!=null||v!=null))switch(o){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(T(137,t));break;default:ue(e,t,o,f,a,v)}return;default:if(Ks(t)){for(var U in n)f=n[U],n.hasOwnProperty(U)&&f!==void 0&&!a.hasOwnProperty(U)&&Ds(e,t,U,void 0,a,f);for(s in a)f=a[s],v=n[s],!a.hasOwnProperty(s)||f===v||f===void 0&&v===void 0||Ds(e,t,s,f,a,v);return}}for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!=null&&!a.hasOwnProperty(g)&&ue(e,t,g,null,a,f);for(m in a)f=a[m],v=n[m],!a.hasOwnProperty(m)||f===v||f==null&&v==null||ue(e,t,m,f,a,v)}function cp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function sb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],i=l.transferSize,u=l.initiatorType,c=l.duration;if(i&&c&&cp(u)){for(u=0,c=l.responseEnd,a+=1;a<n.length;a++){var r=n[a],o=r.startTime;if(o>c)break;var s=r.transferSize,m=r.initiatorType;s&&cp(m)&&(r=r.responseEnd,u+=s*(r<c?1:(c-o)/(r-o)))}if(--a,t+=8*(i+u)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var _s=null,Ms=null;function ru(e){return e.nodeType===9?e:e.ownerDocument}function rp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function iv(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function uv(e,t,n,a){return n=ru(n).createElement(e),n[Ye]=a,n[vt]=t,Qe(n,e,t),Be(n),n}function Rs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Oo=null;function fb(){var e=window.event;return e&&e.type==="popstate"?e===Oo?!1:(Oo=e,!0):(Oo=null,!1)}var Rf=typeof setTimeout=="function"?setTimeout:void 0,db=typeof clearTimeout=="function"?clearTimeout:void 0,op=typeof Promise=="function"?Promise:void 0,sp=typeof requestAnimationFrame=="function"?requestAnimationFrame:Rf,mb=typeof queueMicrotask=="function"?queueMicrotask:typeof op<"u"?function(e){return op.resolve(null).then(e).catch(pb)}:Rf;function pb(e){setTimeout(function(){throw e})}function Sa(e){return e==="head"}function fp(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),Zl(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Io(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Io(n);for(var i=n.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[gu]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=u}}else n==="body"&&Io(e.ownerDocument.body);n=l}while(n);Zl(t)}function dp(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function cv(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var i=t[l];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function rv(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function ov(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Bs(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return ov(t,n,e)}function hb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ov(t,n,e)}function vb(e){return e.documentElement.clientHeight}function gb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function yb(e,t,n,a,l,i,u,c,r){var o=t.nodeType===9?t:t.ownerDocument;try{var s=o.startViewTransition({update:function(){var f=o.defaultView,v=f.navigation&&f.navigation.transition,b=o.fonts.status;a();var S=[];if(b==="loaded"&&(vb(o),o.fonts.status==="loading"&&S.push(o.fonts.ready)),b=S.length,e!==null)for(var U=e.suspenseyImages,g=0,p=0;p<U.length;p++){var d=U[p];if(!d.complete){var y=d.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(g+=Uv(d),g>Sc){S.length=b;break}d=new Promise(gb.bind(d)),S.push(d)}}}if(0<S.length)return f=Promise.race([Promise.all(S),new Promise(function(A){return setTimeout(A,500)})]).then(l,l),(v?Promise.allSettled([v.finished,f]):f).then(i,i);if(l(),v)return v.finished.then(i,i);i()},types:n});o.__reactViewTransition=s;var m=[];return s.ready.then(function(){for(var f=o.documentElement.getAnimations({subtree:!0}),v=0;v<f.length;v++){var b=f[v],S=b.effect,U=S.pseudoElement;if(U!=null&&U.startsWith("::view-transition")){m.push(b),b=S.getKeyframes();for(var g=U=void 0,p=!0,d=0;d<b.length;d++){var y=b[d],A=y.width;if(U===void 0)U=A;else if(U!==A){p=!1;break}if(A=y.height,g===void 0)g=A;else if(g!==A){p=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}p&&U!==void 0&&g!==void 0&&(S.setKeyframes(b),p=getComputedStyle(S.target,S.pseudoElement),p.width!==U||p.height!==g)&&(p=b[0],p.width=U,p.height=g,p=b[b.length-1],p.width=U,p.height=g,S.setKeyframes(b))}}u()},function(f){o.__reactViewTransition===s&&(o.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&r(f)}finally{a(),l(),u()}}),s.finished.finally(function(){for(var f=0;f<m.length;f++)m[f].cancel();o.__reactViewTransition===s&&(o.__reactViewTransition=null),c()}),s}catch{return a(),l(),u(),null}}function Da(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Da.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:fe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Da.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var i=n[l].effect;i!==null&&i.target===e&&i.pseudoElement===t&&a.push(n[l])}return a};Da.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function sv(e){return{name:e,group:new Da("group",e),imagePair:new Da("image-pair",e),old:new Da("old",e),new:new Da("new",e)}}function Et(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Et.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(fv(i,e,t,n)===-1){var u=this,c=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(r){u.removeEventListener(e,t,n),typeof t=="function"?t.call(this,r):t.handleEvent(r)}),a!==null&&(l=u.removeEventListener.bind(u,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=Wl(n),i.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:c,cleanup:l}),ht(this._fragmentFiber.child,!1,bb,e,c,a)}this._eventListeners=i}};function bb(e,t,n,a){return Ie(e).addEventListener(t,n,a),!1}Et.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=fv(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var i=l.cleanup;l=Wl(l.optionsOrUseCapture),ht(this._fragmentFiber.child,!1,Sb,e,n,l),a.splice(t,1),i!==null&&i()}};function Sb(e,t,n,a){return Ie(e).removeEventListener(t,n,a),!1}function Wl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function mp(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function fv(e,t,n,a){if(e.length===0)return-1;a=mp(a);for(var l=0;l<e.length;l++){var i=e[l];if(i.type===t&&i.listener===n&&mp(i.optionsOrUseCapture)===a)return l}return-1}Et.prototype.dispatchEvent=function(e){var t=Xa(this._fragmentFiber);if(t===null)return!0;t=Ie(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var i=n[l];a.addEventListener(i.type,i.attachedListener,Wl(i.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)i=n[l],a.removeEventListener(i.type,i.attachedListener,Wl(i.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Et.prototype.focus=function(e){ht(this._fragmentFiber.child,!0,dv,e,void 0,void 0)};function dv(e,t){return e.tag===6?!1:(e=Ie(e),Ib(e,t))}Et.prototype.focusLast=function(e){var t=[];ht(this._fragmentFiber.child,!0,Bf,t,void 0,void 0);for(var n=t.length-1;0<=n&&!dv(t[n],e);n--);};function Bf(e,t){return t.push(e),!1}Et.prototype.blur=function(){var e=Xa(this._fragmentFiber);e!==null&&(e=Ie(e),e=ru(e).activeElement,e!==null&&ht(this._fragmentFiber.child,!1,Ub,e,void 0,void 0))};function Ub(e,t){return e.tag===6?!1:(e=Ie(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Et.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ht(this._fragmentFiber.child,!1,wb,e,void 0,void 0)};function wb(e,t){return e.tag===6||(e=Ie(e),t.observe(e)),!1}Et.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),ht(this._fragmentFiber.child,!1,xb,e,void 0,void 0);for(var n=t=0;n<Ft.length;n++){var a=Ft[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Ft[t++]=a}Ft.length=t}};function xb(e,t){return e.tag===6||(e=Ie(e),t.unobserve(e)),!1}var Ft=[],ko=!1;function Ab(e,t,n){Ft.push({fragmentInstance:e,observer:t,instance:n}),ko||(ko=!0,Db(function(){ko=!1;var a=Ft;Ft=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}Et.prototype.getClientRects=function(){var e=[];return ht(this._fragmentFiber.child,!1,Tb,e,void 0,void 0),e};function Tb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Ie(e),t.push.apply(t,e.getClientRects());return!1}Et.prototype.getRootNode=function(e){var t=Xa(this._fragmentFiber);return t===null?this:Ie(t).getRootNode(e)};Et.prototype.compareDocumentPosition=function(e){var t=Xa(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ht(this._fragmentFiber.child,!1,Bf,n,void 0,void 0);var a=Ie(t);if(n.length===0){if(n=a,Qd(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=_p(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=Ie(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Ie(n[0]),l=Ie(n[n.length-1]);var i=Qd(this._fragmentFiber)?t.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),c=l.compareDocumentPosition(e),r=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||i&&l===e||r||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!i&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Nb(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Nb(e,t,n,a,l){var i=Ia(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){n=!0;break e}i=i.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;e:{for(i=t,t=Xa(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===n)&&(t=_o(n,i,Xd),t===null?t=!1:(ht(t,!0,ny,i,n),i=pl,pl=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===a)&&(t=_o(a,i,Xd),t===null?t=!1:(ht(t,!0,ay,i,a),i=pl,Do=pl=null,t=i!==null)),t):!1}function pp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Et.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(T(566));var t=[];ht(this._fragmentFiber.child,!1,Bf,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=_p(this._fragmentFiber);if(a=n?a[1]||a[0]||Xa(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Ie(a),pp(e,n);return}if(a=Ie(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=Ie(l),pp(l,n)):Ie(l).scrollIntoView(e),a+=n?-1:1}};function Cb(e,t){return e=Ie(e),mv(e,t),!1}function mv(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function pv(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,Wl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){for(var u=0,c=0;c<Ft.length;c++){var r=Ft[c];(r.fragmentInstance!==t||r.observer!==i||r.instance!==e)&&(Ft[u++]=r)}Ft.length=u,i.observe(e)}),mv(e,t))}function Eb(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,Wl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?Ab(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Hs(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Hs(n),$c(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function zb(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[gu])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=jt(e.nextSibling),e===null)break}return null}function Ob(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=jt(e.nextSibling),e===null))return null;return e}function hv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=jt(e.nextSibling),e===null))return null;return e}function qs(e){return e.data==="$?"||e.data==="$~"}function Hf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function kb(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function jt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var js=null;function hp(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return jt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function vp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Ib(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function Db(e){sp(function(){sp(function(t){return e(t)})})}function vv(e,t,n){switch(t=ru(n),e){case"html":if(e=t.documentElement,!e)throw Error(T(452));return e;case"head":if(e=t.head,!e)throw Error(T(453));return e;case"body":if(e=t.body,!e)throw Error(T(454));return e;default:throw Error(T(451))}}function gv(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&ue(e,t,a,null,rb,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===fn&&(e.onclick=null),$c(e)}function Io(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);$c(e)}var Lt=new Map,gp=new Set;function ou(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var qn=te.d;te.d={f:_b,r:Mb,D:Rb,C:Bb,L:Hb,m:qb,X:Lb,S:jb,M:Yb};function _b(){var e=qn.f(),t=mr();return e||t}function Mb(e){var t=Jl(e);t!==null&&t.tag===5&&t.type==="form"?t0(t):qn.r(e)}var ei=typeof document>"u"?null:document;function yv(e,t,n){var a=ei;if(a&&typeof t=="string"&&t){var l=Bt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),gp.has(l)||(gp.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),Qe(t,"link",e),Be(t),a.head.appendChild(t)))}}function Rb(e){qn.D(e),yv("dns-prefetch",e,null)}function Bb(e,t){qn.C(e,t),yv("preconnect",e,t)}function Hb(e,t,n){qn.L(e,t,n);var a=ei;if(a&&e&&t){var l='link[rel="preload"][as="'+Bt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Bt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Bt(n.imageSizes)+'"]')):l+='[href="'+Bt(e)+'"]';var i=l;switch(t){case"style":i=Vl(e);break;case"script":i=ti(e)}if(!(Lt.has(i)||(e=fe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Lt.set(i,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(xu(i))||t==="script"&&a.querySelector(Au(i))))){var u=a.createElement("link");Qe(u,"link",e),t==="style"&&(u[Cc]=!0,u.onload=u.onerror=function(){Xp(u)}),Be(u),a.head.appendChild(u)}}}function qb(e,t){qn.m(e,t);var n=ei;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+Bt(a)+'"][href="'+Bt(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ti(e)}if(!Lt.has(i)&&(e=fe({rel:"modulepreload",href:e},t),Lt.set(i,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Au(i)))return}a=n.createElement("link"),Qe(a,"link",e),Be(a),n.head.appendChild(a)}}}function jb(e,t,n){qn.S(e,t,n);var a=ei;if(a&&e){var l=Nl(a).hoistableStyles,i=Vl(e);t=t||"default";var u=l.get(i);if(!u){var c={loading:0,preload:null};if(u=a.querySelector(xu(i)))c.loading=5;else{e=fe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Lt.get(i))&&qf(e,n);var r=u=a.createElement("link");Be(r),Qe(r,"link",e),r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),r.addEventListener("load",function(){c.loading|=1}),r.addEventListener("error",function(){c.loading|=2}),c.loading|=4,yc(u,t,a)}u={type:"stylesheet",instance:u,count:1,state:c},l.set(i,u)}}}function Lb(e,t){qn.X(e,t);var n=ei;if(n&&e){var a=Nl(n).hoistableScripts,l=ti(e),i=a.get(l);i||(i=n.querySelector(Au(l)),i||(e=fe({src:e,async:!0},t),(t=Lt.get(l))&&jf(e,t),i=n.createElement("script"),Be(i),Qe(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Yb(e,t){qn.M(e,t);var n=ei;if(n&&e){var a=Nl(n).hoistableScripts,l=ti(e),i=a.get(l);i||(i=n.querySelector(Au(l)),i||(e=fe({src:e,async:!0,type:"module"},t),(t=Lt.get(l))&&jf(e,t),i=n.createElement("script"),Be(i),Qe(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function yp(e,t,n,a){var l=(l=la.current)?ou(l):null;if(!l)throw Error(T(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Vl(n.href),t=Nl(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Vl(n.href);var i=Nl(l).hoistableStyles,u=i.get(e);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=l.querySelector(xu(e)))?i._p||(u.instance=i,u.state.loading=5):(i=Lt.get(e),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Lt.set(e,i)),Gb(l,e,i,u.state))),t&&a===null)throw Error(T(528,""));return u}if(t&&a!==null)throw Error(T(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=ti(n),t=Nl(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(T(444,e))}}function Vl(e){return'href="'+Bt(e)+'"'}function xu(e){return'link[rel="stylesheet"]['+e+"]"}function bv(e){return fe({},e,{"data-precedence":e.precedence,precedence:null})}function Gb(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Cc]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Cc]=!0,t.onload=t.onerror=Xp.bind(null,t),Qe(t,"link",n),Be(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function ti(e){return'[src="'+Bt(e)+'"]'}function Au(e){return"script[async]"+e}function bp(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Bt(n.href)+'"]');if(a)return t.instance=a,Be(a),a;var l=fe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Be(a),Qe(a,"style",l),yc(a,n.precedence,e),t.instance=a;case"stylesheet":l=Vl(n.href);var i=e.querySelector(xu(l));if(i)return t.state.loading|=4,t.instance=i,Be(i),i;a=bv(n),(l=Lt.get(l))&&qf(a,l),i=(e.ownerDocument||e).createElement("link"),Be(i);var u=i;return u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),Qe(i,"link",a),t.state.loading|=4,yc(i,n.precedence,e),t.instance=i;case"script":return i=ti(n.src),(l=e.querySelector(Au(i)))?(t.instance=l,Be(l),l):(a=n,(l=Lt.get(i))&&(a=fe({},n),jf(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),Be(l),Qe(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(T(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,yc(a,n.precedence,e));return t.instance}function yc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===t)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function qf(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function jf(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var bc=null;function Sp(e,t,n){if(bc===null){var a=new Map,l=bc=new Map;l.set(n,a)}else l=bc,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[gu]||i[Ye]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var c=a.get(u);c?c.push(i):a.set(u,[i])}}return a}function Ls(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Wb(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Up(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Sv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Uv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function wp(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Uv(t),e.suspenseyImages.push(t)),e=Xb.bind(e),t.decode().then(e,e))}function Vb(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=Vl(a.href),i=t.querySelector(xu(l));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=su.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,Be(i);return}i=t.ownerDocument||t,a=bv(a),(l=Lt.get(l))&&qf(a,l),i=i.createElement("link"),Be(i);var u=i;u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),Qe(i,"link",a),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=su.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Sc=0;function Qb(e,t){return e.stylesheets&&e.count===0&&Uc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Uc(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Sc===0&&(Sc=62500*sb());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Uc(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Sc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function wv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Uc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function su(){this.count--,wv(this)}function Xb(){this.imgCount--,wv(this)}var Jc=null;function Uc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Jc=new Map,t.forEach(Zb,e),Jc=null,su.call(e))}function Zb(e,t){if(!(t.state.loading&4)){var n=Jc.get(e);if(n)var a=n.get(null);else{n=new Map,Jc.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),a=u)}a&&n.set(null,a)}l=t.instance,u=l.getAttribute("data-precedence"),i=n.get(u)||a,i===a&&n.set(null,l),n.set(u,l),this.count++,a=su.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Ql={$$typeof:sn,Provider:null,Consumer:null,_currentValue:_a,_currentValue2:_a,_threadCount:0};function Kb(e,t,n,a,l,i,u,c,r){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=io(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=io(0),this.hiddenUpdates=io(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.transitionTypes=null,this.incompleteTransitions=new Map}function xv(e,t,n,a,l,i,u,c,r,o,s,m){return e=new Kb(e,t,n,u,r,o,s,m,c),t=1,i===!0&&(t|=24),i=mt(3,null,null,t),e.current=i,i.stateNode=e,t=uf(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},of(i),e}function Av(e){return e?(e=wl,e):wl}function Tv(e,t,n,a,l,i){l=Av(l),a.context===null?a.context=l:a.pendingContext=l,a=ua(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=ca(e,a,t),n!==null&&(pt(n,e,t),Yi(n,e,t))}function xp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Lf(e,t){xp(e,t),(e=e.alternate)&&xp(e,t)}function Nv(e){if(e.tag===13||e.tag===31){var t=Ja(e,67108864);t!==null&&pt(t,e,67108864),Lf(e,67108864)}}function Ap(e){if(e.tag===13||e.tag===31){var t=Nt();t=Xs(t);var n=Ja(e,t);n!==null&&pt(n,e,t),Lf(e,t)}}var Xl=!0;function Jb(e,t,n,a){var l=L.T;L.T=null;var i=te.p;try{te.p=2,Yf(e,t,n,a)}finally{te.p=i,L.T=l}}function Fb(e,t,n,a){var l=L.T;L.T=null;var i=te.p;try{te.p=8,Yf(e,t,n,a)}finally{te.p=i,L.T=l}}function Yf(e,t,n,a){if(Xl){var l=Ys(a);if(l===null)zo(e,t,a,Fc,n),Tp(e,a);else if($b(l,e,t,n,a))a.stopPropagation();else if(Tp(e,a),t&4&&-1<Pb.indexOf(e)){for(;l!==null;){var i=Jl(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=za(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var r=1<<31-Tt(u);c.entanglements[1]|=r,u&=~r}yn(i),(ee&6)===0&&(Vc=xt()+500,wu(0,!1))}}break;case 31:case 13:c=Ja(i,2),c!==null&&pt(c,i,2),mr(),Lf(i,2)}if(i=Ys(a),i===null&&zo(e,t,a,Fc,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else zo(e,t,a,null,n)}}function Ys(e){return e=Js(e),Gf(e)}var Fc=null;function Gf(e){if(Fc=null,e=Ia(e),e!==null){var t=mu(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=kp(t),e!==null)return e;e=null}else if(n===31){if(e=Ip(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Fc=e,null}function Cv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(dy()){case Hp:return 2;case qp:return 8;case Nc:case my:return 32;case jp:return 268435456;default:return 32}default:return 32}}var Gs=!1,fa=null,da=null,ma=null,fu=new Map,du=new Map,Fn=[],Pb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Tp(e,t){switch(e){case"focusin":case"focusout":fa=null;break;case"dragenter":case"dragleave":da=null;break;case"mouseover":case"mouseout":ma=null;break;case"pointerover":case"pointerout":fu.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":du.delete(t.pointerId)}}function ki(e,t,n,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Jl(t),t!==null&&Nv(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function $b(e,t,n,a,l){switch(t){case"focusin":return fa=ki(fa,e,t,n,a,l),!0;case"dragenter":return da=ki(da,e,t,n,a,l),!0;case"mouseover":return ma=ki(ma,e,t,n,a,l),!0;case"pointerover":var i=l.pointerId;return fu.set(i,ki(fu.get(i)||null,e,t,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,du.set(i,ki(du.get(i)||null,e,t,n,a,l)),!0}return!1}function Ev(e){var t=Ia(e.target);if(t!==null){var n=mu(t);if(n!==null){if(t=n.tag,t===13){if(t=kp(n),t!==null){e.blockedOn=t,Fd(e.priority,function(){Ap(n)});return}}else if(t===31){if(t=Ip(n),t!==null){e.blockedOn=t,Fd(e.priority,function(){Ap(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ys(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Qo=a,n.target.dispatchEvent(a),Qo=null}else return t=Jl(n),t!==null&&Nv(t),e.blockedOn=n,!1;t.shift()}return!0}function Np(e,t,n){wc(e)&&n.delete(t)}function e2(){Gs=!1,fa!==null&&wc(fa)&&(fa=null),da!==null&&wc(da)&&(da=null),ma!==null&&wc(ma)&&(ma=null),fu.forEach(Np),du.forEach(Np)}function nc(e,t){e.blockedOn===t&&(e.blockedOn=null,Gs||(Gs=!0,De.unstable_scheduleCallback(De.unstable_NormalPriority,e2)))}var ac=null;function Cp(e){ac!==e&&(ac=e,De.unstable_scheduleCallback(De.unstable_NormalPriority,function(){ac===e&&(ac=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Gf(a||n)===null)continue;break}var i=Jl(n);i!==null&&(e.splice(t,3),t-=3,rs(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function Zl(e){function t(r){return nc(r,e)}fa!==null&&nc(fa,e),da!==null&&nc(da,e),ma!==null&&nc(ma,e),fu.forEach(t),du.forEach(t);for(var n=0;n<Fn.length;n++){var a=Fn[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Fn.length&&(n=Fn[0],n.blockedOn===null);)Ev(n),n.blockedOn===null&&Fn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],u=l[vt]||null;if(typeof i=="function")u||Cp(n);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[vt]||null)c=u.formAction;else if(Gf(l)!==null)continue}else c=u.action;typeof c=="function"?n[a+1]=c:(n.splice(a,3),a-=3),Cp(n)}}}function zv(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Wf(e){this._internalRoot=e}vr.prototype.render=Wf.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(T(409));var n=t.current,a=Nt();Tv(n,a,e,t,null,null)};vr.prototype.unmount=Wf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tv(e.current,2,null,e,null,null),mr(),t[Kl]=null}};function vr(e){this._internalRoot=e}vr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Qp();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Fn.length&&t!==0&&t<Fn[n].priority;n++);Fn.splice(n,0,e),n===0&&Ev(e)}};var Ep=zp.version;if(Ep!=="19.3.1")throw Error(T(527,Ep,"19.3.1"));te.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(T(188)):(e=Object.keys(e).join(","),Error(T(268,e)));return e=ty(t),e=e!==null?Dp(e):null,e=e===null?null:e.stateNode,e};var t2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ii=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ii.isDisabled&&Ii.supportsFiber))try{pu=Ii.inject(t2),At=Ii}catch{}var Ii;gr.createRoot=function(e,t){if(!Op(e))throw Error(T(299));var n=!1,a="",l=o0,i=s0,u=f0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=xv(e,1,!1,null,null,n,a,null,l,i,u,zv),e[Kl]=t.current,Mf(e),new Wf(t)};gr.hydrateRoot=function(e,t,n){if(!Op(e))throw Error(T(299));var a=!1,l="",i=o0,u=s0,c=f0,r=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(r=n.formState)),t=xv(e,1,!0,t,n??null,a,l,r,i,u,c,zv),t.context=Av(null),n=t.current,a=Nt(),a=Xs(a),l=ua(a),l.callback=null,ca(n,l,a),n=a,t.current.lanes=n,vu(t,n),yn(t),e[Kl]=t.current,Mf(e),new vr(t)};gr.version="19.3.1"});var Dv=tn((OS,Iv)=>{"use strict";function kv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kv)}catch(e){console.error(e)}}kv(),Iv.exports=Ov()});var Q=rt(wn());var il={};vg(il,{AdminLoginPage:()=>Vr,AdminPanel:()=>H,Alert:()=>ci,AuditLog:()=>Qg,Avatar:()=>mi,Badge:()=>nn,Breadcrumbs:()=>ii,Button:()=>R,Calendar:()=>yi,Card:()=>Qt,Chart:()=>di,CommandPalette:()=>Wr,Confirmation:()=>oi,CsvExportButton:()=>Qr,CsvImportButton:()=>Zg,Dashboard:()=>li,DonutChart:()=>pi,Drawer:()=>Rr,FileUpload:()=>al,Form:()=>nt,FormBuilder:()=>Ui,Icon:()=>Vt,Kanban:()=>bi,MediaManager:()=>Si,Modal:()=>nl,Money:()=>jr,Navbar:()=>Ua,Notification:()=>ri,Pagination:()=>Aa,PeriodSelector:()=>Yr,ProductImage:()=>qr,RelationshipManager:()=>gi,Repeater:()=>si,RichTextEditor:()=>fi,SchemaFields:()=>Na,Select:()=>xn,SelectionToolbar:()=>Gr,Sidebar:()=>wa,SignInPanel:()=>Iu,Spark:()=>ll,StatCard:()=>xa,StatusBadge:()=>Lr,StoreBrand:()=>wi,Table:()=>Ta,Tabs:()=>ui,TextArea:()=>Hr,TextInput:()=>ot,VirtualList:()=>vi,Widget:()=>J,connectInvalidation:()=>Gg,createDataProvider:()=>Bg,createGraphQLProvider:()=>Hg,createRelationshipProvider:()=>Lg,parseCsv:()=>Nd,resilientProvider:()=>Yg,serializeCsv:()=>Td,subscribeToEvents:()=>jg,usePanel:()=>je,useResource:()=>hi,withQueryCache:()=>qg});var Ne=rt(wn(),1),pe=rt(wn(),1),C=rt(Gn(),1),Oe=rt(wn(),1),N=rt(Gn(),1),qe=rt(wn(),1),I=rt(Gn(),1),Ud=(0,pe.createContext)({}),Wt=(...e)=>e.filter(Boolean).join(" ");function je(){return(0,pe.useContext)(Ud)}function Vt({name:e,fallback:t=null,...n}){let a=je().icons?.[e];return a?(0,C.jsx)(a,{...n}):t}function H({brand:e,theme:t="light",locale:n="en-US",messages:a={},tokens:l={},icons:i={},classes:u={},density:c,sidebar:r,navbar:o,children:s,className:m,style:f,...v}){let[b,S]=(0,pe.useState)(!1),U=()=>S(!1);return(0,pe.useEffect)(()=>{if(!b)return;let g=p=>{p.key==="Escape"&&U()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[b]),(0,C.jsx)(Ud.Provider,{value:{brand:e,theme:t,locale:n,messages:a,t:(g,p)=>typeof a[g]=="string"?a[g]:p,tokens:l,icons:i,classes:u,closeMenu:U},children:(0,C.jsxs)("div",{...v,lang:n,dir:v.dir??(/^(ar|fa|he|ur)(-|$)/i.test(n)?"rtl":"ltr"),"data-panelkit":"",className:Wt("pk app",b&&"menu",t==="dark"&&"dark",c,m),style:{...Object.fromEntries(Object.entries(l).map(([g,p])=>["--"+g,p])),...f},children:[r&&b&&(0,C.jsx)("button",{type:"button","aria-label":"Close navigation",className:"veil",onClick:U}),r,o||r?(0,C.jsxs)("div",{className:"workspace",style:r?void 0:{marginLeft:0},children:[r&&(0,C.jsx)("button",{type:"button",className:"mobile pk-menu btn","aria-label":"Open navigation","aria-expanded":b,onClick:()=>S(!0),children:(0,C.jsx)(Vt,{name:"menu",fallback:"\u2630"})}),o,(0,C.jsx)("main",{children:s})]}):s]})})}function ai(e,t,n){function a({className:l,...i}){let{classes:u}=je();return pe.default.createElement(e,{...i,className:Wt(t,u?.[n],l)})}return a.displayName=n,a}var Qt=ai("section","box","Card"),J=ai("section","box pk-pad","Widget"),li=ai("div","metrics","Dashboard"),Ua=ai("header","","Navbar"),R=ai("button","btn","Button");function wa({items:e=[],active:t,onSelect:n,children:a,className:l,...i}){let{brand:u,classes:c,closeMenu:r}=je();return(0,C.jsxs)("aside",{...i,className:Wt(c?.Sidebar,l),children:[e.length>0&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"pk-pad",children:(0,C.jsx)("b",{children:u})}),(0,C.jsx)("nav",{children:e.map(({id:o,label:s,icon:m,badge:f})=>(0,C.jsxs)("button",{type:"button","aria-current":t===o?"page":void 0,className:t===o?"selected":"",onClick:()=>{r?.(),n?.(o)},children:[(0,C.jsx)(Vt,{name:o,fallback:m}),s,f!=null&&(0,C.jsx)("em",{children:f})]},o))})]}),a]})}function ii({items:e,separator:t=(0,C.jsx)(Vt,{name:"separator",fallback:"\u203A"}),children:n,...a}){return(0,C.jsx)("div",{"aria-label":"Breadcrumb",...a,className:Wt("breadcrumb",a.className),children:e?e.map((l,i)=>(0,C.jsxs)(pe.default.Fragment,{children:[i>0&&t,i===e.length-1?(0,C.jsx)("b",{"aria-current":"page",children:l}):l]},i)):n})}function ui({items:e,value:t,onChange:n,label:a="Sections",className:l,...i}){let u=(0,pe.useId)(),[c,r]=(0,pe.useState)(0),o=Math.max(0,e.findIndex(m=>m.id===(t??e[c]?.id)));function s(m){r(m),n?.(e[m].id)}return(0,C.jsxs)("div",{...i,className:Wt("pk-tabs",l),children:[(0,C.jsx)("div",{role:"tablist","aria-label":a,children:e.map((m,f)=>(0,C.jsx)("button",{type:"button",role:"tab",tabIndex:o===f?0:-1,"aria-selected":f===o,id:u+f,"aria-controls":u+"p"+f,onClick:()=>s(f),onKeyDown:v=>{let b={ArrowLeft:f-1,ArrowRight:f+1,Home:0,End:e.length-1}[v.key];typeof b=="number"&&(v.preventDefault(),b=(b+e.length)%e.length,s(b),v.currentTarget.parentElement.children[b].focus())},children:m.label},m.id))}),e.map((m,f)=>(0,C.jsx)("div",{role:"tabpanel",id:u+"p"+f,"aria-labelledby":u+f,hidden:f!==o,children:f===o&&m.content},m.id))]})}function xa({label:e,title:t,value:n,icon:a,color:l="var(--accent)",data:i,children:u,trend:c,className:r,...o}){return(0,C.jsxs)(Qt,{...o,className:Wt("kpi",r),children:[(0,C.jsxs)("div",{className:"kname",children:[a&&(0,C.jsx)("span",{style:{color:l,background:"color-mix(in srgb,"+l+" 11%,transparent)"},children:a}),e??t]}),(0,C.jsx)("strong",{children:n}),c&&(0,C.jsx)("div",{className:"trend",children:c}),u,i?.length>0&&(0,C.jsx)(ll,{data:i,color:l})]})}function nl({open:e=!0,onClose:t,children:n,center:a=!0,className:l,...i}){let u=(0,pe.useRef)(null);return(0,pe.useEffect)(()=>{let c=u.current;if(e&&c)return c.showModal(),()=>c.close()},[e]),e?(0,C.jsx)("dialog",{"aria-label":"Dialog",...i,ref:u,className:Wt(a&&"center",l),onCancel:c=>{c.preventDefault(),t?.()},onClick:c=>{c.target===u.current&&t?.()},children:n}):null}function Rr(e){return(0,C.jsx)(nl,{...e,center:!1})}function ci({children:e,...t}){return(0,C.jsx)("div",{role:"alert",...t,children:e})}function ri({onClose:e,children:t,duration:n=0,className:a,...l}){return(0,pe.useEffect)(()=>{if(n>0&&e){let i=setTimeout(e,n);return()=>clearTimeout(i)}},[n,e]),(0,C.jsxs)("div",{role:"status",...l,className:Wt("toast",a),children:[t,e&&(0,C.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:e,children:(0,C.jsx)(Vt,{name:"close",fallback:"\xD7"})})]})}function oi({onConfirm:e,onClose:t,title:n="Confirm",confirmLabel:a="Confirm",cancelLabel:l="Cancel",children:i,...u}){return(0,C.jsx)(nl,{...u,"aria-label":n,onClose:t,children:(0,C.jsxs)("div",{className:"pk-pad",children:[(0,C.jsx)("h2",{children:n}),i,(0,C.jsxs)("div",{className:"pk-row",children:[(0,C.jsx)(R,{type:"button",onClick:t,children:l}),(0,C.jsx)(R,{type:"button",className:"primary",onClick:e,children:a})]})]})})}function nt({onValues:e,onSubmit:t,heading:n,description:a,actions:l,children:i,...u}){return(0,C.jsxs)("form",{...u,onSubmit:c=>{e?(c.preventDefault(),e(new FormData(c.currentTarget),c)):t||c.preventDefault(),t?.(c)},children:[n&&(0,C.jsxs)("div",{className:"pk-form-heading",children:[(0,C.jsx)("h2",{children:n}),a&&(0,C.jsx)("p",{children:a})]}),i,l&&(0,C.jsx)("div",{className:"pk-form-actions",children:l})]})}function Br(e){return function({label:n,options:a,children:l,error:i,wrapperClass:u,...c}){let r=(0,pe.useId)(),o=pe.default.createElement(e,{...c,"aria-label":c["aria-label"]??(typeof n=="string"?n:void 0),"aria-invalid":i?!0:void 0,"aria-describedby":i?r:c["aria-describedby"]},a?a.map(s=>(0,C.jsx)("option",{value:s.value??s,children:s.label??s},s.value??s)):l);return n?(0,C.jsxs)("label",{className:u,children:[n,o,i&&(0,C.jsx)("small",{role:"alert",id:r,children:i})]}):o}}var ot=Br("input"),xn=Br("select"),Hr=Br("textarea");function al({maxBytes:e=1/0,onFiles:t,onError:n,onChange:a,...l}){return(0,C.jsx)(ot,{...l,type:"file",onChange:i=>{let u=[...i.target.files];if(u.some(c=>c.size>e)){i.target.value="",n?.("File too large");return}t?.(u),a?.(i)}})}function si({items:e,onChange:t,renderItem:n,createItem:a=()=>"",addLabel:l="Add row",min:i=0,max:u=1/0,...c}){return(0,C.jsxs)("div",{...c,children:[e.map((r,o)=>(0,C.jsxs)("div",{className:"pk-row",children:[n(r,s=>t(e.map((m,f)=>f===o?s:m)),o),(0,C.jsx)(R,{type:"button",disabled:e.length<=i,"aria-label":"Remove row "+(o+1),onClick:()=>t(e.filter((s,m)=>o!==m)),children:"\xD7"})]},r?.id??o)),(0,C.jsx)(R,{type:"button",disabled:e.length>=u,onClick:()=>t([...e,a()]),children:l})]})}function fi({value:e,onChange:t,label:n="Content",name:a,children:l,...i}){let u=(0,pe.useRef)();function c(r){let o=u.current,s=o.selectionStart,m=o.selectionEnd;t(e.slice(0,s)+r+e.slice(s,m)+r+e.slice(m)),requestAnimationFrame(()=>{o.focus(),o.setSelectionRange(s+r.length,m+r.length)})}return(0,C.jsxs)("div",{...i,children:[(0,C.jsx)("div",{role:"toolbar","aria-label":"Formatting",className:"pk-row",children:[["Bold","**"],["Italic","_"],["Code","`"]].map(([r,o])=>(0,C.jsx)(R,{type:"button",onClick:()=>c(o),children:r},r))}),(0,C.jsx)("textarea",{"aria-label":n,name:a,ref:u,value:e,onChange:r=>t(r.target.value)}),(0,C.jsx)("div",{style:{whiteSpace:"pre-wrap"},children:e.split(/(\*\*.+?\*\*|_.+?_|\x60.+?\x60)/g).map((r,o)=>o%2?pe.default.createElement(r[0]==="*"?"strong":r[0]==="_"?"em":"code",{key:o},r.slice(r[0]==="*"?2:1,r[0]==="*"?-2:-1)):r)}),l]})}function Mr(e,t,n,a){let l=e.map((i,u)=>[u*t/Math.max(1,e.length-1),n-i*n/a]);return l.map(([i,u],c)=>{if(!c)return"M0 "+u;let[r,o]=l[c-1],s=(r+i)/2;return"C"+s+" "+o+" "+s+" "+u+" "+i+" "+u}).join(" ")}function ll({data:e,color:t="var(--accent)"}){let n=(0,pe.useId)().replaceAll(":",""),a=Mr(e,100,38,Math.max(1,...e));return(0,C.jsxs)("svg",{className:"spark",viewBox:"-2 -3 104 46",preserveAspectRatio:"none",children:[(0,C.jsx)("defs",{children:(0,C.jsxs)("linearGradient",{id:"spark"+n,x2:"0",y2:"1",children:[(0,C.jsx)("stop",{stopColor:t,stopOpacity:".21"}),(0,C.jsx)("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),(0,C.jsx)("path",{d:a+"V42H0Z",fill:"url(#spark"+n+")"}),(0,C.jsx)("path",{className:"pk-spark-line",d:a,pathLength:"1",fill:"none",stroke:t,strokeWidth:"2.4",strokeLinecap:"round"})]})}function di({data:e,prior:t=[],labels:n=[],type:a="area",title:l="Overview",format:i=String,axis:u=i,compareLabel:c="Compare",currentLabel:r="Current period",previousLabel:o="Previous period",checkIcon:s,className:m="",...f}){let v=e.length,b=a.toLowerCase(),S=(0,pe.useId)().replaceAll(":",""),U=t.length===v&&v>0,g=j=>n[j]??j+1,[p,d]=(0,pe.useState)(null),[y,A]=(0,pe.useState)(!0),z=U&&y,w=Math.max(...e,...z?t:[],1),x=10**Math.floor(Math.log10(w/4)),D=Math.ceil(w/4/x)*x,_=D*4,re=j=>100*j/Math.max(v-1,1),ae=j=>100-j*100/_,Je=Mr(e,640,200,_);return(0,C.jsxs)(Qt,{...f,className:"revenue "+m,children:[(0,C.jsxs)("div",{className:"boxhead",children:[(0,C.jsx)("h2",{children:l}),U&&(0,C.jsxs)("button",{type:"button","aria-pressed":z,className:"compare "+(z?"on":""),onClick:()=>A(!z),children:[(0,C.jsx)("span",{"aria-hidden":"true",children:z&&(s??"\u2713")}),c]})]}),(0,C.jsxs)("div",{className:"key",children:[(0,C.jsxs)("span",{children:[(0,C.jsx)("i",{}),r]}),z&&(0,C.jsxs)("span",{children:[(0,C.jsx)("i",{}),o]})]}),(0,C.jsxs)("div",{className:"plot",tabIndex:0,onBlur:()=>d(null),onKeyDown:j=>{(j.key==="ArrowRight"||j.key==="ArrowLeft")&&(j.preventDefault(),d(X=>Math.min(v-1,Math.max(0,(X??-1)+(j.key==="ArrowRight"?1:-1)))))},onMouseLeave:()=>d(null),onPointerMove:j=>{let X=j.currentTarget.getBoundingClientRect();d(Math.min(v-1,Math.max(0,Math.round((j.clientX-X.left)/X.width*Math.max(v-1,1)))))},children:[[0,1,2,3,4].map(j=>(0,C.jsx)("div",{className:"axis",style:{top:j*25+"%"},children:(0,C.jsx)("span",{children:u(D*(4-j))})},j)),(0,C.jsxs)("svg",{viewBox:"0 0 640 200",preserveAspectRatio:"none",role:"img","aria-label":typeof l=="string"?l:"Chart",children:[(0,C.jsx)("defs",{children:(0,C.jsxs)("linearGradient",{id:S,x2:"0",y2:"1",children:[(0,C.jsx)("stop",{stopColor:"var(--accent)",stopOpacity:".25"}),(0,C.jsx)("stop",{offset:"1",stopColor:"var(--accent)",stopOpacity:".01"})]})}),b==="area"&&v>0&&(0,C.jsx)("path",{d:Je+"V200H0Z",fill:"url(#"+S+")"}),z&&(0,C.jsx)("path",{className:"pk-chart-prior",d:Mr(t,640,200,_),fill:"none",stroke:"var(--prior,#b9bfd2)",strokeDasharray:"5 5",strokeWidth:"2"}),b==="bar"?e.map((j,X)=>{let Ue=420/v;return(0,C.jsx)("rect",{className:"pk-chart-bar",style:{animationDelay:Math.min(X*24,300)+"ms"},x:640*X/Math.max(v-1,1)-Ue/2,y:200*(1-j/_),width:Ue,height:200*j/_,rx:"3",fill:"var(--accent)"},X+":"+j)}):(0,C.jsx)("path",{className:"pk-chart-line",d:Je,pathLength:"1",fill:"none",stroke:"var(--accent)",strokeWidth:"3",strokeLinejoin:"round"})]}),Array.from({length:Math.min(7,v)},(j,X)=>Math.round(X*Math.max(v-1,1)/Math.max(1,Math.min(7,v)-1))).map((j,X)=>(0,C.jsx)("span",{className:"tick t"+X,style:{left:re(j)+"%"},children:g(j)},j)),p!==null&&p<v&&(0,C.jsxs)("div",{className:"guide",style:{left:re(p)+"%"},children:[(0,C.jsx)("i",{style:{top:ae(e[p])+"%"}}),(0,C.jsxs)("div",{className:"tooltip",style:{[p<v/2?"left":"right"]:10},children:[g(p),(0,C.jsx)("b",{children:i(e[p])}),z&&(0,C.jsxs)(C.Fragment,{children:[o," ",i(t[p])]})]})]})]})]})}function mi({name:e="",palette:t,className:n,style:a,...l}){let u=(t?.length?t:["#7250ad","#09796d","#3566b9","#c35629","#bd4877"])[(e.charCodeAt(0)||0)%5];return(0,C.jsx)("span",{...l,className:Wt("avatar",n),style:{color:u,background:"color-mix(in srgb,"+u+" 10%,transparent)",...a},children:e.split(" ").slice(0,2).map(c=>c[0]).join("").toUpperCase()})}function nn({value:e,children:t,className:n,...a}){return(0,C.jsx)("span",{...a,className:Wt("pill",e&&"p"+e,n),children:t??e})}function pi({data:e,label:t,title:n,action:a,onSelect:l,className:i,...u}){let c=e.reduce((o,s)=>o+s.n,0),r=0;return(0,C.jsxs)(Qt,{...u,className:Wt("breakdown",i),children:[(0,C.jsxs)("div",{className:"boxhead",children:[(0,C.jsx)("h2",{children:n}),a]}),(0,C.jsxs)("div",{className:"ring",children:[(0,C.jsxs)("svg",{viewBox:"0 0 160 160","aria-label":"Distribution",role:"img",children:[(0,C.jsx)("circle",{cx:"80",cy:"80",r:"68",fill:"none",stroke:"var(--line)",strokeWidth:"18"}),e.map(o=>{let s=c?100*o.n/c:0,m=r;return r+=s,s>0&&(0,C.jsx)("circle",{className:"pk-donut-segment",cx:"80",cy:"80",r:"68",pathLength:"100",fill:"none",stroke:o.color,strokeWidth:"18",strokeDasharray:Math.max(.15,s-.65)+" 100",strokeDashoffset:-m,transform:"rotate(-90 80 80)"},o.name)})]}),(0,C.jsxs)("div",{children:[(0,C.jsx)("strong",{children:c}),t]})]}),(0,C.jsx)("div",{className:"legend",children:e.map(o=>(0,C.jsxs)("button",{type:"button",onClick:()=>l?.(o),children:[(0,C.jsx)("i",{style:{background:o.color}}),o.name,(0,C.jsx)("b",{children:o.n})]},o.name))})]})}function Bg({baseUrl:e="",fetcher:t=(...l)=>fetch(...l),credentials:n="same-origin",headers:a={}}={}){if(typeof t!="function")throw Error("A fetch implementation is required");let l=String(e).replace(/\/$/,""),i=o=>({Accept:"application/json",...typeof a=="function"?a():a,...o===void 0?{}:{"Content-Type":"application/json"}});async function u(o,{method:s="GET",body:m,signal:f}={}){let v=await t(l+o,{method:s,credentials:n,headers:i(m),...m===void 0?{}:{body:JSON.stringify(m)},...f?{signal:f}:{}});if(!v.ok){let S=Error(`PanelKit request failed (${v.status})`);throw S.status=v.status,S}return v.status===204?void 0:(v.headers?.get?.("content-type")??"").includes("json")?v.json():v.text()}function c(o){if(typeof o!="string"||!o.trim())throw Error("Resource is required");return`/api/${encodeURIComponent(o)}`}function r(o,s,m,f={},{signal:v}={}){if(typeof s!="string"||!s.trim())throw Error("Action callback is required");return u(`${c(o)}/actions/${encodeURIComponent(s)}`,{method:"POST",body:{...f,id:String(m)},signal:v})}return Object.freeze({request:u,list(o,{search:s="",filters:m={},sort:f=null,page:v=0,pageSize:b=25,signal:S}={}){if(!Number.isSafeInteger(v)||v<0||!Number.isInteger(b)||b<1||b>100)throw Error("Invalid page or page size");let U=new URLSearchParams({meta:"1",offset:String(v*b),limit:String(b)});s&&U.set("search",String(s)),f&&(U.set("sort",String(f.field)),U.set("order",f.order==="desc"?"desc":"asc"));for(let[g,p]of Object.entries(m))p!=null&&String(p)!==""&&U.set(`filter.${g}`,String(p));return u(`${c(o)}?${U}`,{signal:S})},async get(o,s,{signal:m}={}){let f=await u(c(o)+"?"+new URLSearchParams({recordId:String(s),limit:"1"}),{signal:m}),v=(f.rows??f)[0];if(!v||String(v.id)!==String(s))throw Object.assign(Error("Record not found"),{status:404});return v},create(o,s,{signal:m}={}){return u(c(o),{method:"POST",body:{values:s},signal:m})},update(o,s,m,{signal:f}={}){return u(c(o),{method:"PUT",body:{id:String(s),values:m},signal:f})},remove(o,s,{signal:m}={}){return u(c(o),{method:"DELETE",body:{id:String(s)},signal:m})},action:r,resourceAction(o,s,m={},{signal:f}={}){if(typeof s!="string"||!s.trim())throw Error("Action callback is required");return u(`${c(o)}/actions/${encodeURIComponent(s)}/resource`,{method:"POST",body:{payload:m},signal:f})},async bulkAction(o,s,m,f={},{signal:v,onProgress:b,atomic:S=!1}={}){let U=[...new Set(m.map(String))];if(S){U.length&&await u(`${c(o)}/actions/${encodeURIComponent(s)}/bulk`,{method:"POST",body:{ids:U,payload:f},signal:v});for(let d=0;d<U.length;d++)b?.({completed:d+1,total:U.length,id:U[d],succeeded:d+1,failed:0});return{succeeded:U,failed:[]}}let g=[],p=[];for(let d=0;d<U.length;d++){let y=U[d];try{await r(o,s,y,f,{signal:v}),g.push(y)}catch(A){p.push({id:y,error:A})}b?.({completed:d+1,total:U.length,id:y,succeeded:g.length,failed:p.length})}return{succeeded:g,failed:p}}})}function Hg({endpoint:e,operations:t,fetcher:n=(...i)=>fetch(...i),credentials:a="same-origin",headers:l={}}={}){if(typeof e!="string"||!e.trim()||typeof n!="function")throw Error("A GraphQL endpoint and fetch implementation are required");async function i(c,{variables:r={},signal:o}={}){if(typeof c!="string"||!c.trim())throw Error("A GraphQL document is required");let s=await n(e,{method:"POST",credentials:a,headers:{Accept:"application/json","Content-Type":"application/json",...typeof l=="function"?l():l},body:JSON.stringify({query:c,variables:r}),...o?{signal:o}:{}}),m;try{m=await s.json()}catch{throw Error(`GraphQL response was not JSON (${s.status})`)}if(!s.ok||m.errors?.length){let f=Error(m.errors?.map(v=>v.message).join("; ")||`GraphQL request failed (${s.status})`);throw f.status=s.status,f.errors=m.errors??[],f}return m.data}async function u(c,r,o){let s=t?.[c];if(typeof s!="function")throw Error(`GraphQL operation '${c}' is not configured`);let m=s(r),f=await i(m.document,{variables:m.variables??{},signal:o});return m.select?m.select(f):f}return Object.freeze({request:i,list(c,r={}){return u("list",{resource:c,query:r},r.signal)},get(c,r,{signal:o}={}){return u("get",{resource:c,id:String(r)},o)},create(c,r,{signal:o}={}){return u("create",{resource:c,values:r},o)},update(c,r,o,{signal:s}={}){return u("update",{resource:c,id:String(r),values:o},s)},remove(c,r,{signal:o}={}){return u("remove",{resource:c,id:String(r)},o)},action(c,r,o,s={},{signal:m}={}){return u("action",{resource:c,callback:r,id:String(o),payload:s},m)},resourceAction(c,r,o={},{signal:s}={}){return u("resourceAction",{resource:c,callback:r,payload:o},s)},async bulkAction(c,r,o,s={},{signal:m,onProgress:f,atomic:v=!1}={}){let b=[...new Set(o.map(String))],S=[],U=[];if(v){let g=await u("bulkAction",{resource:c,callback:r,ids:b,payload:s,atomic:!0},m);for(let p=0;p<b.length;p++)f?.({completed:p+1,total:b.length,id:b[p],succeeded:p+1,failed:0});return g??{succeeded:b,failed:[]}}for(let g=0;g<b.length;g++){let p=b[g];try{await u("action",{resource:c,callback:r,id:p,payload:s},m),S.push(p)}catch(d){U.push({id:p,error:d})}f?.({completed:g+1,total:b.length,id:p,succeeded:S.length,failed:U.length})}return{succeeded:S,failed:U}}})}function qg(e,{ttlMs:t=15e3,now:n=()=>Date.now()}={}){if(!e||typeof e.list!="function"||!Number.isFinite(t)||t<0)throw Error("A provider and non-negative cache TTL are required");let a=new Map,l=0,i=(r,o)=>JSON.stringify([r,o.search??"",o.filters??{},o.sort??null,o.page??0,o.pageSize??25]);function u(r){if(l++,r===void 0)a.clear();else for(let o of a.keys())JSON.parse(o)[0]===r&&a.delete(o)}async function c(r,o,...s){let m=await e[o](r,...s);return u(r),m}return Object.freeze({...e,async list(r,o={}){if(o.signal||t===0)return e.list(r,o);let s=i(r,o),m=a.get(s);if(m&&m.expires>n())return structuredClone(m.value);let f=l,v=await e.list(r,o);return f!==l||(a.size>=256&&a.delete(a.keys().next().value),a.set(s,{value:structuredClone(v),expires:n()+t})),v},seed(r,o,s){a.set(i(r,o??{}),{value:structuredClone(s),expires:n()+t})},invalidate:u,create(r,...o){return c(r,"create",...o)},update(r,...o){return c(r,"update",...o)},remove(r,...o){return c(r,"remove",...o)},action(r,...o){return c(r,"action",...o)},resourceAction(r,...o){return c(r,"resourceAction",...o)},async bulkAction(r,...o){let s=await e.bulkAction(r,...o);return s.succeeded.length&&u(r),s}})}function jg(e,{onEvent:t,onError:n,EventSourceType:a=globalThis.EventSource,withCredentials:l=!0}={}){if(typeof e!="string"||!e.trim()||typeof t!="function"||typeof a!="function")throw Error("An event URL, EventSource implementation and onEvent callback are required");let i=new a(e,{withCredentials:l});return i.onmessage=u=>{try{t(JSON.parse(u.data))}catch(c){n?.(c)}},i.onerror=u=>n?.(u),()=>i.close()}function Lg({provider:e,parentResource:t,parentId:n,relatedResource:a,foreignKey:l,attachAction:i,detachAction:u,deleteAction:c}){if(!e||typeof e.list!="function"||typeof e.action!="function")throw Error("A PanelKit data provider is required");if(![t,a,l,i,u].every(o=>typeof o=="string"&&o.trim()))throw Error("Parent, related resource, foreign key and action names are required");if(i===u)throw Error("Distinct relationship actions required");function r(o){if(Array.isArray(o)&&o.length&&o.every(s=>typeof s=="string"&&s.trim()))return JSON.stringify(o);if(typeof o=="string"&&o.trim()||Number.isSafeInteger(o))return String(o);throw Error("Invalid relationship key")}return n=r(n),Object.freeze({list(o={}){return e.list(a,{...o,filters:{...o.filters,[l]:String(n)}})},attach(o,s={},m){return e.action(t,i,n,{...s,relatedId:r(o)},m)},async deleteRelated(o,s={},m){if(!c||[i,u].includes(c))throw Error("Distinct delete action required");return e.action(t,c,n,{...s,relatedId:r(o)},m)},detach(o,s={},m){return e.action(t,u,n,{...s,relatedId:r(o)},m)}})}function hi(e,{revision:t=0,delay:n=0}={}){let[a,l]=(0,Ne.useState)(0),[i,u]=(0,Ne.useState)({}),c=JSON.stringify([e,t,a]);(0,Ne.useEffect)(()=>{if(!e)return;let o=new AbortController,s=setTimeout(async()=>{try{let m=await fetch(e,{signal:o.signal});if(!m.ok)throw Error("Resource request failed ("+m.status+")");let f=await m.json();o.signal.aborted||u({key:c,data:f})}catch(m){o.signal.aborted||u({key:c,error:m})}},n);return()=>{clearTimeout(s),o.abort()}},[c,e,n]);let r=i.key===c;return{data:r?i.data:void 0,error:r?i.error:void 0,loading:!!e&&!r,refresh:()=>l(o=>o+1)}}function Aa({page:e,size:t,total:n,onChange:a,previous:l,next:i,disabled:u=!1,compact:c=!1}){let{t:r}=je();l??=r?.("pagination.previous","Previous")??"Previous",i??=r?.("pagination.next","Next")??"Next";let o=Math.min(n,(e+1)*t);return c?(0,Ne.createElement)("div",{className:"pages"},(n?e*t+1:0)+"\u2013"+o+" of "+n+" ",(0,Ne.createElement)("button",{type:"button",className:"btn",title:"Previous page",disabled:e<=0,onClick:()=>a(e-1)},l),(0,Ne.createElement)("button",{type:"button",className:"btn",title:"Next page",disabled:u||o>=n,onClick:()=>a(e+1)},i)):(0,Ne.createElement)("nav",{"aria-label":"Pagination"},(0,Ne.createElement)("button",{type:"button",disabled:e<=0,onClick:()=>a(e-1)},l),(0,Ne.createElement)("span",{"aria-live":"polite"},(n?e*t+1:0)+"\u2013"+o+" of "+n),(0,Ne.createElement)("button",{type:"button",disabled:u||o>=n,onClick:()=>a(e+1)},i))}function vi({items:e,height:t,rowHeight:n,renderRow:a,overscan:l=4,label:i}){let{t:u}=je();i??=u?.("list.records","Records")??"Records";let c=(0,Ne.useRef)(null),[r,o]=(0,Ne.useState)(0);if((0,Ne.useEffect)(()=>{c.current&&o(c.current.scrollTop)},[e.length,t,n]),!(t>0&&n>0))throw Error("Positive dimensions required");let s=Math.max(0,Math.floor(Math.min(r,Math.max(0,e.length*n-t))/n)-l);return(0,Ne.createElement)("div",{ref:c,role:"list","aria-label":i,tabIndex:0,onScroll:m=>o(m.currentTarget.scrollTop),style:{height:t,overflow:"auto"}},(0,Ne.createElement)("div",{style:{height:e.length*n,position:"relative"}},e.slice(s,s+Math.ceil(t/n)+2*l+1).map((m,f)=>{let v=f+s;return(0,Ne.createElement)("div",{key:v,role:"listitem","aria-setsize":e.length,"aria-posinset":v+1,style:{position:"absolute",top:v*n,height:n,width:"100%"}},a(m,v))})))}function Yg(e,{retries:t=1,delay:n=150}={}){if(!Number.isInteger(t)||t<0||t>5)throw Error("Invalid retry limit");let a=new Map;async function l(u,c,r={}){a.get(u)?.abort();let o=new AbortController;a.set(u,o);let s=r.signal?AbortSignal.any([r.signal,o.signal]):o.signal;try{for(let m=0;;m++){s.throwIfAborted();try{let f=await e.list(c,{...r,signal:s});return s.throwIfAborted(),f}catch(f){if(s.throwIfAborted(),m>=t||![429,502,503,504].includes(f.status))throw f;await new Promise((v,b)=>{let S=()=>{clearTimeout(U),b(s.reason)},U=setTimeout(()=>{s.removeEventListener("abort",S),v()},n*2**m);s.addEventListener("abort",S,{once:!0})})}}}finally{a.get(u)===o&&a.delete(u)}}let i=new Set;return{...e,latest:l,cancel:u=>a.get(u)?.abort(),async optimistic(u,c,r){if(i.has(u))throw Error("Mutation in progress");i.add(u);try{let o=c();try{return await r()}catch(s){throw o(),s}}finally{i.delete(u)}}}}function Gg(e,t){let n=a=>{typeof a.data?.resource=="string"&&e.invalidate(a.data.resource)};return t.addEventListener("message",n),{invalidate(a){e.invalidate(a),t.postMessage({resource:a})},close(){t.removeEventListener("message",n)}}}var wd=e=>e.id;function Ta(e){return!e.server&&(e.exportable||e.viewKey)?(0,N.jsx)(Wg,{...e}):(0,N.jsx)(Vg,{...e})}function Wg({rows:e,columns:t,rowKey:n=wd,onRowClick:a,onSort:l,sortable:i=!1,searchable:u=!1,filters:c=[],stacked:r=!1,viewKey:o,exportable:s=!1,exportFilename:m="records.csv",paginated:f=!1,pageSize:v=10,bulkActions:b=[],empty:S="No records found",sortIcon:U,className:g="",...p}){let[d,y]=(0,Oe.useState)(""),[A,z]=(0,Oe.useState)({}),[w,x]=(0,Oe.useState)(null),[D,_]=(0,Oe.useState)(0),[re,ae]=(0,Oe.useState)([]),[Je,j]=(0,Oe.useState)("");(0,Oe.useEffect)(()=>{if(y(""),z({}),x(null),_(0),ae([]),j(""),!!o)try{let O=JSON.parse(localStorage.getItem("panelkit.table."+o));if(O?.version!==1)return;typeof O.search=="string"&&y(O.search.slice(0,256)),O.filters&&typeof O.filters=="object"&&!Array.isArray(O.filters)&&z(Object.fromEntries(Object.entries(O.filters).filter(([Y,en])=>c.some(Yn=>Yn.key===Y)&&typeof en=="string"))),O.sort&&t.some(Y=>(typeof Y=="string"?Y:Y.key)===O.sort.key)&&[1,-1].includes(O.sort.d)&&x(O.sort)}catch{j("Saved view unavailable")}},[o]);function X(O=!1){try{O?(localStorage.removeItem("panelkit.table."+o),y(""),z({}),x(null),Yt()):localStorage.setItem("panelkit.table."+o,JSON.stringify({version:1,search:d,filters:A,sort:w})),j(O?"View reset":"View saved")}catch{j("Browser storage unavailable")}}let Ue=t.map(O=>typeof O=="string"?{key:O,label:O}:O),$=(O,Y)=>Y.value?Y.value(O):O[Y.key],de=u||c.length?e.filter(O=>(!d||Ue.some(Y=>String($(O,Y)??"").toLowerCase().includes(d.toLowerCase())))&&c.every(Y=>!A[Y.key]||String(O[Y.key])===A[Y.key])):e;if(w&&!l){let O=Ue.find(Y=>Y.key===w.key);O&&(de=[...de].sort((Y,en)=>String($(Y,O)??"").localeCompare(String($(en,O)??""),void 0,{numeric:!0})*w.d))}let et=de.length,tt=Math.max(1,v),_e=Math.min(D,Math.max(0,Math.ceil(et/tt)-1)),kt=de;f&&(de=de.slice(_e*tt,_e*tt+tt));let k=de.map(n),B=de.filter(O=>re.includes(n(O)));function ye(){let O=Gt=>{let Un=Gt==null?"":String(Gt);return/^[\s]*[=+@\-\t\r]/.test(Un)&&(Un="'"+Un),'"'+Un.replaceAll('"','""')+'"'},Y=[Ue.map(Gt=>O(typeof Gt.label=="string"?Gt.label:Gt.key)).join(","),...kt.map(Gt=>Ue.map(Un=>O($(Gt,Un))).join(","))].join(`\r
`),en=URL.createObjectURL(new Blob(["\uFEFF",Y],{type:"text/csv;charset=utf-8"})),Yn=document.createElement("a");Yn.href=en,Yn.download=m.endsWith(".csv")?m:m+".csv",Yn.click(),setTimeout(()=>URL.revokeObjectURL(en),0)}function Yt(){_(0),ae([])}return(0,N.jsxs)("div",{...p,className:"scroll "+g,children:[(u||s||o||c.length>0||b.length>0&&B.length>0)&&(0,N.jsxs)("div",{className:"pk-row filters",children:[u&&(0,N.jsx)(ot,{type:"search","aria-label":"Search rows",placeholder:"Search\u2026",value:d,onChange:O=>{y(O.target.value),Yt()}}),o&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(R,{type:"button",onClick:()=>X(),children:"Save view"}),(0,N.jsx)(R,{type:"button",onClick:()=>X(!0),children:"Reset view"}),(0,N.jsx)("span",{role:"status",children:Je})]}),s&&(0,N.jsx)(R,{type:"button",onClick:ye,children:"Export CSV"}),c.map(O=>(0,N.jsx)(xn,{"aria-label":O.label,value:A[O.key]??"",onChange:Y=>{z({...A,[O.key]:Y.target.value}),Yt()},options:[{value:"",label:O.label},...O.options]},O.key)),b.map(O=>(0,N.jsxs)(R,{type:"button",disabled:!B.length,onClick:()=>{O.run(B),ae([])},children:[O.label," (",B.length,")"]},O.label))]}),(0,N.jsxs)("table",{className:r?"pk-stacked":void 0,children:[(0,N.jsx)("thead",{children:(0,N.jsxs)("tr",{children:[b.length>0&&(0,N.jsx)("th",{children:(0,N.jsx)("input",{"aria-label":"Select page",type:"checkbox",checked:!!k.length&&B.length===k.length,onChange:O=>ae(O.target.checked?k:[])})}),Ue.map(O=>(0,N.jsx)("th",{"aria-sort":w?.key===O.key?w.d===1?"ascending":"descending":void 0,children:(i||l)&&O.sortable!==!1?(0,N.jsxs)("button",{type:"button",onClick:()=>{let Y=w?.key===O.key?-w.d:1;x({key:O.key,d:Y}),Yt(),l?.(O.key,Y)},children:[O.label??O.key,U??(0,N.jsx)(Vt,{name:"sort",fallback:"\u2195"})]}):O.label??O.key},O.key))]})}),(0,N.jsx)("tbody",{children:de.map(O=>(0,N.jsxs)("tr",{tabIndex:a?0:void 0,onClick:Y=>{Y.target.closest("input,button,a,select,textarea,label")||a?.(O)},onKeyDown:Y=>{Y.target===Y.currentTarget&&Y.key==="Enter"&&a?.(O)},children:[b.length>0&&(0,N.jsx)("td",{children:(0,N.jsx)("input",{type:"checkbox","aria-label":"Select "+n(O),checked:re.includes(n(O)),onChange:Y=>ae(Y.target.checked?[...re,n(O)]:re.filter(en=>en!==n(O)))})}),Ue.map(Y=>(0,N.jsxs)("td",{children:[r&&(0,N.jsx)("span",{"aria-hidden":"true",className:"pk-cell-label",children:typeof Y.label=="string"?Y.label:Y.key}),Y.render?Y.render(O,$(O,Y)):$(O,Y)]},Y.key))]},n(O)))})]}),!de.length&&(0,N.jsx)("p",{className:"empty",children:S}),f&&(0,N.jsx)(Aa,{page:_e,total:et,size:tt,onChange:O=>{_(O),ae([])}})]})}function Vg({rows:e,columns:t,rowKey:n=wd,onRowClick:a,onSort:l,server:i,onQueryChange:u,sortable:c=!1,searchable:r=!1,filters:o=[],stacked:s=!1,paginated:m=!1,pageSize:f=10,bulkActions:v=[],empty:b,sortIcon:S,className:U="",...g}){let{t:p}=je();b??=p?.("table.empty","No records found")??"No records found";let[d,y]=(0,Oe.useState)(""),[A,z]=(0,Oe.useState)({}),[w,x]=(0,Oe.useState)(null),[D,_]=(0,Oe.useState)(0),[re,ae]=(0,Oe.useState)([]),Je=t.map(k=>typeof k=="string"?{key:k,label:k}:k),j=(k,B)=>B.value?B.value(k):k[B.key],X=i?e:r||o.length?e.filter(k=>(!d||Je.some(B=>String(j(k,B)??"").toLowerCase().includes(d.toLowerCase())))&&o.every(B=>!A[B.key]||String(k[B.key])===A[B.key])):e;if(w&&!l&&!i){let k=Je.find(B=>B.key===w.key);k&&(X=[...X].sort((B,ye)=>String(j(B,k)??"").localeCompare(String(j(ye,k)??""),void 0,{numeric:!0})*w.d))}let Ue=i?.total??X.length,$=Math.max(1,i?.pageSize??f),de=i?.page??Math.min(D,Math.max(0,Math.ceil(Ue/$)-1));m&&!i&&(X=X.slice(de*$,de*$+$));let et=X.map(n),tt=X.filter(k=>re.includes(n(k)));function _e(){_(0),ae([])}function kt(k={}){if(!i)return;let B=k.sort??w;u?.({search:k.search??d,filters:k.filters??A,sort:B?{field:String(B.key),order:B.d===1?"asc":"desc"}:null,page:k.page??0,pageSize:$})}return(0,N.jsxs)("div",{...g,className:"scroll "+U,children:[(r||o.length>0||v.length>0&&tt.length>0)&&(0,N.jsxs)("div",{className:"pk-row filters",children:[r&&(0,N.jsx)(ot,{type:"search","aria-label":p?.("table.searchLabel","Search rows")??"Search rows",placeholder:p?.("table.search","Search\u2026")??"Search\u2026",value:d,onChange:k=>{y(k.target.value),_e(),kt({search:k.target.value})}}),o.map(k=>(0,N.jsx)(xn,{"aria-label":k.label,value:A[k.key]??"",onChange:B=>{let ye={...A,[k.key]:B.target.value};z(ye),_e(),kt({filters:ye})},options:[{value:"",label:k.label},...k.options]},k.key)),v.map(k=>(0,N.jsxs)(R,{type:"button",disabled:!tt.length,onClick:()=>{k.run(tt),ae([])},children:[k.label," (",tt.length,")"]},k.label))]}),(0,N.jsxs)("table",{className:s?"pk-stacked":void 0,children:[(0,N.jsx)("thead",{children:(0,N.jsxs)("tr",{children:[v.length>0&&(0,N.jsx)("th",{children:(0,N.jsx)("input",{"aria-label":"Select page",type:"checkbox",checked:!!et.length&&tt.length===et.length,onChange:k=>ae(k.target.checked?et:[])})}),Je.map(k=>(0,N.jsx)("th",{"aria-sort":w?.key===k.key?w.d===1?"ascending":"descending":void 0,children:(c||l||i&&u)&&k.sortable!==!1?(0,N.jsxs)("button",{type:"button",onClick:()=>{let B=w?.key===k.key?-w.d:1;x({key:k.key,d:B}),_e(),l?.(k.key,B),kt({sort:{key:k.key,d:B}})},children:[k.label??k.key,S??(0,N.jsx)(Vt,{name:"sort",fallback:"\u2195"})]}):k.label??k.key},k.key))]})}),(0,N.jsx)("tbody",{children:X.map(k=>(0,N.jsxs)("tr",{tabIndex:a?0:void 0,onClick:B=>{B.target.closest("input,button,a,select,textarea,label")||a?.(k)},onKeyDown:B=>{B.target===B.currentTarget&&B.key==="Enter"&&a?.(k)},children:[v.length>0&&(0,N.jsx)("td",{children:(0,N.jsx)("input",{type:"checkbox","aria-label":"Select "+n(k),checked:re.includes(n(k)),onChange:B=>ae(B.target.checked?[...re,n(k)]:re.filter(ye=>ye!==n(k)))})}),Je.map(B=>(0,N.jsxs)("td",{children:[s&&(0,N.jsx)("span",{"aria-hidden":"true",className:"pk-cell-label",children:typeof B.label=="string"?B.label:B.key}),B.render?B.render(k,j(k,B)):j(k,B)]},B.key))]},n(k)))})]}),!X.length&&(0,N.jsx)("p",{className:"empty",children:b}),m&&(0,N.jsx)(Aa,{page:de,total:Ue,size:$,onChange:k=>{_(k),ae([]),kt({page:k})}})]})}function gi({title:e,rows:t=[],columns:n=[],total:a=t.length,page:l=0,pageSize:i=10,filters:u=[],onQueryChange:c,onAttach:r,onCreate:o,onEdit:s,onDetach:m,onDelete:f,empty:v,className:b=""}){let{t:S}=je();e??=S?.("relationship.title","Related records")??"Related records",v??=S?.("relationship.empty","No related records found")??"No related records found";let[U,g]=(0,Oe.useState)(!1),[p,d]=(0,Oe.useState)(""),y=async(z,w)=>{if(!(!z||U)){g(!0),d("");try{await z(w)}catch(x){d(x instanceof Error?x.message:"Relationship action failed")}finally{g(!1)}}},A={key:"__panelkit_actions",label:S?.("actions.label","Actions")??"Actions",sortable:!1,render:z=>(0,N.jsxs)("div",{className:"pk-row",children:[s&&(0,N.jsx)(R,{type:"button",disabled:U,onClick:()=>y(s,z),children:S?.("actions.edit","Edit")??"Edit"}),m&&(0,N.jsx)(R,{type:"button",disabled:U,onClick:()=>y(m,z),children:S?.("relationship.detach","Detach")??"Detach"}),f&&(0,N.jsx)(R,{type:"button",className:"danger",disabled:U,onClick:()=>y(f,z),children:S?.("actions.delete","Delete")??"Delete"})]})};return(0,N.jsxs)("section",{className:`pk-relationship-manager ${b}`,"aria-label":e,children:[(0,N.jsxs)("div",{className:"pk-row pk-relation-actions",children:[(0,N.jsx)("h2",{children:e}),r&&(0,N.jsx)(R,{type:"button",disabled:U,onClick:()=>y(r),children:S?.("relationship.attach","Attach existing")??"Attach existing"}),o&&(0,N.jsx)(R,{type:"button",disabled:U,onClick:()=>y(o),children:S?.("relationship.create","Create related")??"Create related"})]}),p&&(0,N.jsx)("p",{role:"alert",children:p}),(0,N.jsx)(Ta,{rows:t,stacked:!0,columns:s||m||f?[...n,A]:n,sortable:!!c,searchable:!!c,filters:u,paginated:!!c,server:c?{total:a,page:l,pageSize:i}:void 0,onQueryChange:c,empty:v})]})}function Qg({events:e=[],empty:t,className:n="",...a}){let{t:l}=je(),i=(r,o)=>l?.(`audit.${r}`,o)??o,u=[{key:"occurredAt",label:i("time","Time"),value:r=>r.occurredAt??r.time??""},{key:"actor",label:i("actor","Actor")},{key:"operation",label:i("operation","Operation")},{key:"resource",label:i("resource","Resource")},{key:"recordId",label:i("record","Record"),value:r=>r.recordId??r.id??""},{key:"changes",label:i("changes","Changes"),sortable:!1,render:r=>r.before===void 0&&r.after===void 0?"\u2014":(0,N.jsxs)("details",{className:"pk-audit-details",children:[(0,N.jsx)("summary",{children:i("viewChanges","View changes")}),(0,N.jsxs)("div",{className:"pk-audit-diff",children:[r.before!==void 0&&(0,N.jsxs)("div",{children:[(0,N.jsx)("strong",{children:i("before","Before")}),(0,N.jsx)("pre",{children:JSON.stringify(r.before,null,2)})]},"before"),r.after!==void 0&&(0,N.jsxs)("div",{children:[(0,N.jsx)("strong",{children:i("after","After")}),(0,N.jsx)("pre",{children:JSON.stringify(r.after,null,2)})]},"after")]})]})}],c=e.map((r,o)=>({...r,id:r.id??`${r.occurredAt??r.time??"event"}:${r.resource??""}:${r.recordId??r.id??o}:${o}`}));return(0,N.jsx)("section",{...a,className:`pk-audit-log ${n}`,"aria-label":i("title","Audit history"),children:(0,N.jsx)(Ta,{rows:c,columns:u,empty:t??i("empty","No audit events")})})}function yi({value:e,onChange:t,events:n=[],locale:a,renderDay:l,...i}){let{locale:u}=je();a??=u??"en-US";let[c,r]=(0,Oe.useState)(()=>new Date(e?e+"T12:00:00":Date.now())),o=c.getFullYear(),s=c.getMonth(),m=new Date(o,s,1).getDay(),f=(b,S)=>b.toLocaleDateString(a,S),v=b=>r(new Date(o,s+b,1));return(0,N.jsxs)("div",{...i,children:[(0,N.jsxs)("div",{className:"pk-row",children:[(0,N.jsx)(R,{type:"button","aria-label":"Previous month",onClick:()=>v(-1),children:"\u2039"}),(0,N.jsx)("b",{"aria-live":"polite",children:f(c,{year:"numeric",month:"long"})}),(0,N.jsx)(R,{type:"button","aria-label":"Next month",onClick:()=>v(1),children:"\u203A"})]}),(0,N.jsxs)("div",{className:"pk-month",children:[Array.from({length:7},(b,S)=>(0,N.jsx)("b",{children:f(new Date(2023,0,1+S),{weekday:"short"})},S)),Array.from({length:new Date(o,s+1,0).getDate()},(b,S)=>{let U=[o,String(s+1).padStart(2,"0"),String(S+1).padStart(2,"0")].join("-"),g=n.filter(p=>p.date===U);return(0,N.jsx)("button",{type:"button",style:{gridColumn:S===0?m+1:void 0},"aria-label":U,"aria-pressed":U===e,onClick:()=>t(U),children:l?l(U,g):(0,N.jsxs)(N.Fragment,{children:[S+1,g.map((p,d)=>(0,N.jsx)("small",{children:p.title},d))]})},U)})]})]})}function xd(e,t){e.dataTransfer.setData("application/x-panelkit-index",String(t))}function Ad(e,t,n){e.preventDefault();let a=e.dataTransfer.getData("application/x-panelkit-index");/^\d+$/.test(a)&&+a<t.length&&n(+a)}function bi({columns:e,items:t,onChange:n,renderItem:a=i=>i.title,...l}){let i=(u,c)=>n(t.map((r,o)=>o===u?{...r,column:c}:r));return(0,N.jsx)("div",{...l,className:"pk-board "+(l.className||""),children:e.map(u=>(0,N.jsxs)("section",{onDragOver:c=>c.preventDefault(),onDrop:c=>Ad(c,t,r=>i(r,u.id)),children:[(0,N.jsx)("h3",{children:u.label}),t.map((c,r)=>c.column===u.id&&(0,N.jsxs)("article",{draggable:!0,onDragStart:o=>xd(o,r),children:[a(c),(0,N.jsx)(xn,{"aria-label":"Move "+c.title,value:u.id,onChange:o=>i(r,o.target.value),options:e.map(o=>({value:o.id,label:o.label}))})]},c.id))]},u.id))})}function Si({items:e,onUpload:t,onRemove:n,onSelect:a,renderItem:l,...i}){return(0,N.jsxs)("div",{...i,children:[t&&(0,N.jsx)(al,{multiple:!0,accept:"image/*",label:"Upload media",onFiles:t}),(0,N.jsx)("div",{className:"pk-gallery",children:e.map(u=>(0,N.jsxs)("article",{children:[(0,N.jsx)("button",{type:"button",onClick:()=>a?.(u),children:l?l(u):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("img",{loading:"lazy",src:u.src,alt:u.name}),u.name]})}),n&&(0,N.jsx)(R,{type:"button","aria-label":"Remove "+u.name,onClick:()=>n(u),children:"Remove"})]},u.id))})]})}function Ui({fields:e,onChange:t,types:n=["text","number","date","email","textarea","select"],...a}){function l(u,c){t(e.map((r,o)=>u===o?{...r,...c}:r))}function i(u,c){let r=e.slice();r.splice(c,0,...r.splice(u,1)),t(r)}return(0,N.jsxs)("div",{...a,children:[e.map((u,c)=>(0,N.jsxs)("div",{className:"pk-row",draggable:!0,onDragStart:r=>xd(r,c),onDragOver:r=>r.preventDefault(),onDrop:r=>Ad(r,e,o=>i(o,c)),children:[(0,N.jsx)(ot,{"aria-label":"Field label",value:u.label,onChange:r=>l(c,{label:r.target.value})}),(0,N.jsx)(xn,{"aria-label":"Field type",options:n,value:u.type,onChange:r=>l(c,{type:r.target.value})}),u.type==="select"&&(0,N.jsx)(ot,{"aria-label":"Comma separated options",value:u.options?.join(",")??"",onChange:r=>l(c,{options:r.target.value.split(",")})}),(0,N.jsxs)("label",{children:[(0,N.jsx)("input",{type:"checkbox",checked:!!u.required,onChange:r=>l(c,{required:r.target.checked})}),"Required"]}),(0,N.jsx)(R,{type:"button",disabled:!c,"aria-label":"Move up",onClick:()=>i(c,c-1),children:"\u2191"}),(0,N.jsx)(R,{type:"button",disabled:c===e.length-1,"aria-label":"Move down",onClick:()=>i(c,c+1),children:"\u2193"}),(0,N.jsx)(R,{type:"button",onClick:()=>t(e.filter(r=>r!==u)),children:"Remove"})]},u.id)),(0,N.jsx)(R,{type:"button",className:"primary",onClick:()=>t([...e,{type:n[0],id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-"),label:"New field"}]),children:"Add field"})]})}function Na({fields:e,renderField:t,view:n,role:a,...l}){let i=n==="list"||n==="detail"?"read":n==="create"?"create":n==="edit"?"update":n==="filter"?"filter":void 0,u=n?e.filter(c=>c.views?.[n]!==!1&&(!a||!i||!c.access?.[i]||c.access[i].includes(a))):e;return(0,N.jsx)("div",{...l,className:"fields "+(l.className||""),children:u.map(c=>{let r=c.type==="select"?xn:c.type==="textarea"?"textarea":ot;return(0,N.jsx)(Oe.default.Fragment,{children:t?.(c)??(0,N.jsxs)("label",{children:[c.label,(0,N.jsx)(r,{"aria-label":c.label,name:c.id,required:c.required,...r===xn?{options:c.options??[]}:r===ot?{type:c.type}:{}})]})},c.id)})})}var Xt=(...e)=>e.filter(Boolean).join(" ");function wi({brand:e,mark:t,caption:n,className:a,...l}){let i=String(e??"Store").trim().slice(0,1).toUpperCase();return(0,I.jsxs)("div",{...l,className:Xt("pk-brand",a),children:[(0,I.jsx)("span",{className:"pk-brand-mark","aria-hidden":"true",children:t??i}),(0,I.jsxs)("span",{className:"pk-brand-copy",children:[(0,I.jsx)("strong",{children:e}),n&&(0,I.jsx)("small",{children:n})]})]})}function qr({src:e,alt:t="Product image",fallback:n,aspectRatio:a="1 / 1",fit:l="cover",className:i,onError:u,...c}){let[r,o]=(0,qe.useState)(!1);return(0,qe.useEffect)(()=>o(!1),[e]),(0,I.jsx)("span",{...c,className:Xt("pk-product-image",i),style:{aspectRatio:a,...c.style},role:r||!e?"img":void 0,"aria-label":r||!e?t:void 0,children:e&&!r?(0,I.jsx)("img",{src:e,alt:t,loading:"lazy",style:{objectFit:l},onError:s=>{o(!0),u?.(s)}}):(0,I.jsx)("span",{className:"pk-product-fallback","aria-hidden":"true",children:n??"\u25C7"})})}function jr({value:e,currency:t="USD",locale:n,compact:a=!1,...l}){let i=je();n??=i.locale??"en-US";let u=Number(e),c=Number.isFinite(u)?new Intl.NumberFormat(n,{style:"currency",currency:t,notation:a?"compact":"standard",maximumFractionDigits:2}).format(u):"\u2014";return(0,I.jsx)("span",{...l,className:Xt("pk-money",l.className),children:c})}var Xg=e=>{let t=String(e??"").trim().toLowerCase();return["cancelled","canceled","refund","refunded","failed","inactive","sold out","expired","rejected","error","unavailable"].includes(t)?"danger":["paid","complete","completed","delivered","active","available","in stock","ready","approved","success","fulfilled","shipped"].includes(t)?"success":["pending","processing","low stock","review","scheduled","draft","awaiting payment"].includes(t)?"warning":"neutral"};function Lr({value:e,tone:t,className:n,...a}){return(0,I.jsx)(nn,{...a,value:e,className:Xt("pk-status",`pk-status-${t??Xg(e)}`,n)})}function Yr({value:e,options:t=[],onChange:n,label:a="Reporting period",icon:l,className:i,...u}){return(0,I.jsxs)("label",{className:Xt("pk-period",i),children:[l&&(0,I.jsx)("span",{"aria-hidden":"true",children:l}),(0,I.jsx)("select",{...u,"aria-label":a,value:e,onChange:c=>n?.(c.target.value,c),children:t.map(c=>{let r=typeof c=="object"?c:{value:c,label:c};return(0,I.jsx)("option",{value:r.value,disabled:r.disabled,children:r.label},String(r.value))})})]})}function Gr({count:e=0,actions:t=[],onClear:n,label:a="selected",className:l}){return e?(0,I.jsxs)("div",{className:Xt("pk-selection-toolbar",l),role:"toolbar","aria-label":"Selected record actions",children:[(0,I.jsxs)("span",{className:"pk-selection-count",children:[(0,I.jsx)("strong",{children:e})," ",a]}),t.map((i,u)=>(0,I.jsxs)(R,{type:"button",disabled:i.disabled,className:i.tone==="primary"?"primary":void 0,onClick:()=>i.run?.(),children:[i.icon,i.label]},i.key??i.label??u)),n&&(0,I.jsx)(R,{type:"button",className:"pk-selection-clear",onClick:n,children:"Clear selection"})]}):null}function Wr({open:e=!1,items:t=[],loading:n=!1,onSelect:a,onClose:l,title:i="Quick search",placeholder:u="Search orders, products, customers\u2026",empty:c="No matching records",className:r}){let[o,s]=(0,qe.useState)(""),[m,f]=(0,qe.useState)(0),v=(0,qe.useRef)(null),b=t.filter(d=>[d.label,d.description,d.group,d.keywords].filter(A=>typeof A=="string").join(" ").toLocaleLowerCase().includes(o.trim().toLocaleLowerCase())),S=b.map(d=>String(d.id)).join("|"),U=b.filter(d=>!d.disabled);(0,qe.useEffect)(()=>{if(!e){s(""),f(0);return}let d=requestAnimationFrame(()=>v.current?.focus());return()=>cancelAnimationFrame(d)},[e]),(0,qe.useEffect)(()=>f(0),[o,S]);function g(d){!d||d.disabled||(a?.(d),l?.())}function p(d){if(d.key==="ArrowDown"||d.key==="ArrowUp"){if(d.preventDefault(),!U.length)return;let y=d.key==="ArrowDown"?1:-1,z=(U.findIndex(w=>w.id===b[m]?.id)+y+U.length)%U.length;f(b.indexOf(U[z]))}else d.key==="Enter"&&(d.preventDefault(),g(b[m]))}return(0,I.jsx)(nl,{open:e,onClose:l,"aria-label":i,className:Xt("pk-command-dialog",r),children:(0,I.jsxs)("div",{className:"pk-command",children:[(0,I.jsxs)("div",{className:"pk-command-input",children:[(0,I.jsx)("span",{"aria-hidden":"true",children:"\u2315"}),(0,I.jsx)("input",{ref:v,type:"search",value:o,placeholder:u,"aria-label":u,role:"combobox","aria-expanded":b.length>0,"aria-controls":"pk-command-options","aria-activedescendant":b[m]?`pk-command-${b[m].id}`:void 0,onChange:d=>s(d.target.value),onKeyDown:p}),(0,I.jsx)(R,{type:"button","aria-label":"Close search",onClick:l,children:"Esc"})]}),(0,I.jsx)("div",{id:"pk-command-options",className:"pk-command-results",role:"listbox","aria-label":i,children:n?(0,I.jsx)("p",{className:"pk-command-empty",role:"status",children:"Searching\u2026"}):b.length?b.map((d,y)=>(0,I.jsxs)("button",{id:`pk-command-${d.id}`,type:"button",role:"option","aria-selected":y===m,disabled:d.disabled,className:"pk-command-option",onMouseEnter:()=>f(y),onClick:()=>g(d),children:[d.icon&&(0,I.jsx)("span",{className:"pk-command-icon","aria-hidden":"true",children:d.icon}),(0,I.jsxs)("span",{className:"pk-command-copy",children:[(0,I.jsx)("strong",{children:d.label}),d.description&&(0,I.jsx)("small",{children:d.description})]}),d.group&&(0,I.jsx)("small",{className:"pk-command-group",children:d.group})]},d.id)):(0,I.jsx)("p",{className:"pk-command-empty",children:c})})]})})}function Iu({brand:e,mark:t,title:n="Sign in to your store",description:a,usernameLabel:l="Username",passwordLabel:i="Password",submitLabel:u="Sign in",pendingLabel:c="Signing in\u2026",usernameType:r="text",rememberLabel:o,forgotPasswordLabel:s="Forgot password?",onForgotPassword:m,error:f,footer:v,onSubmit:b,className:S}){let[U,g]=(0,qe.useState)(!1),[p,d]=(0,qe.useState)(""),y=(0,qe.useRef)(!0);(0,qe.useEffect)(()=>(y.current=!0,()=>{y.current=!1}),[]);async function A(z){if(z.preventDefault(),U)return;let w=new FormData(z.currentTarget);g(!0),d("");try{await b?.({username:String(w.get("username")??""),password:String(w.get("password")??""),remember:w.get("remember")==="on"})}catch(x){y.current&&d(x instanceof Error?x.message:"Unable to sign in")}finally{y.current&&g(!1)}}return(0,I.jsxs)(Qt,{className:Xt("pk-signin",S),children:[e&&(0,I.jsx)(wi,{brand:e,mark:t}),(0,I.jsxs)("div",{className:"pk-signin-heading",children:[(0,I.jsx)("h1",{children:n}),a&&(0,I.jsx)("p",{children:a})]}),(0,I.jsxs)("form",{onSubmit:A,children:[(0,I.jsxs)("label",{children:[l,(0,I.jsx)("input",{name:"username",type:r,autoComplete:"username",required:!0,disabled:U})]}),(0,I.jsxs)("label",{children:[i,(0,I.jsx)("input",{name:"password",type:"password",autoComplete:"current-password",required:!0,disabled:U})]}),(f||p)&&(0,I.jsx)("div",{className:"pk-signin-error",role:"alert",children:f||p}),(o||m)&&(0,I.jsxs)("div",{className:"pk-signin-options",children:[o&&(0,I.jsxs)("label",{className:"pk-remember",children:[(0,I.jsx)("input",{type:"checkbox",name:"remember",disabled:U}),o]}),m&&(0,I.jsx)("button",{type:"button",className:"pk-link",disabled:U,onClick:m,children:s})]}),(0,I.jsx)(R,{type:"submit",className:"primary",disabled:U,children:U?c:u})]}),v&&(0,I.jsx)("div",{className:"pk-signin-footer",children:v})]})}function Vr({brand:e="PanelKit",mark:t,theme:n="light",tokens:a,className:l,eyebrow:i="ADMIN WORKSPACE",welcomeTitle:u="Your workspace, ready when you are.",welcomeDescription:c="Sign in to manage your team, records and daily operations.",sideContent:r,sideFooter:o="Secure access for your organization",title:s="Sign in to your account",description:m="Enter your account details to continue.",usernameLabel:f="Email or username",usernameType:v="text",passwordLabel:b="Password",submitLabel:S="Sign in",pendingLabel:U="Signing in\u2026",rememberLabel:g="Remember me",forgotPasswordLabel:p="Forgot password?",onForgotPassword:d,error:y,footer:A,onSubmit:z}){return(0,I.jsx)(H,{brand:e,theme:n,tokens:a,className:Xt("pk-admin-login",l),children:(0,I.jsxs)("div",{className:"pk-admin-login-layout",children:[(0,I.jsxs)("section",{className:"pk-login-story","aria-label":`${e} workspace`,children:[(0,I.jsx)(wi,{brand:e,mark:t}),(0,I.jsxs)("div",{className:"pk-login-story-copy",children:[(0,I.jsx)("span",{className:"pk-login-eyebrow",children:i}),(0,I.jsx)("h1",{children:u}),(0,I.jsx)("p",{children:c})]}),r&&(0,I.jsx)("div",{className:"pk-login-side-content",children:r}),(0,I.jsx)("small",{className:"pk-login-side-footer",children:o})]}),(0,I.jsx)("main",{className:"pk-login-main",children:(0,I.jsx)(Iu,{className:"pk-admin-login-card",title:s,description:m,usernameLabel:f,usernameType:v,passwordLabel:b,submitLabel:S,pendingLabel:U,rememberLabel:g,forgotPasswordLabel:p,onForgotPassword:d,error:y,footer:A,onSubmit:z})})]})})}function Sd(e){let t=e==null?"":typeof e=="object"?JSON.stringify(e):String(e);return/^[\s]*[=+@-]/.test(t)&&(t=`'${t}`),`"${t.replaceAll('"','""')}"`}function Td(e=[],t){if(!Array.isArray(e))throw Error("CSV rows must be an array");let n=t?.length?t:Object.keys(e[0]??{}).map(l=>({key:l,label:l}));return"\uFEFF"+[n.map(l=>Sd(l.label??l.key)).join(","),...e.map(l=>n.map(i=>{let u=i.value?i.value(l):l[i.key];return Sd(u)}).join(","))].join(`\r
`)}function Qr({rows:e=[],columns:t,filename:n="export",label:a="Export CSV",className:l,...i}){let{t:u}=je();function c(){let r=new Blob([Td(e,t)],{type:"text/csv;charset=utf-8"}),o=URL.createObjectURL(r),s=document.createElement("a");s.href=o,s.download=`${String(n).replace(/[^a-z0-9._-]+/gi,"-")}.csv`,s.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}return(0,I.jsx)(R,{...i,type:"button",className:Xt(l),disabled:!e.length||i.disabled,onClick:c,children:a??u?.("export.csv","Export CSV")??"Export CSV"})}function Nd(e){if(typeof e!="string")throw Error("CSV content must be text");let t=e.replace(/^\uFEFF/,""),n=[],a=[],l="",i=!1,u=!1,c=!1;for(let o=0;o<t.length;o++){let s=t[o];if(i){s==='"'?t[o+1]==='"'?(l+='"',o++):(i=!1,u=!0):l+=s;continue}if(u&&s!==","&&s!=="\r"&&s!==`
`&&s!==" "&&s!=="	")throw Error("Unexpected text after a quoted CSV value");if(s==='"'){if(l.length||u)throw Error("Unexpected quote in CSV value");i=!0,c=!0;continue}if(s===","){a.push(c?l:l.trim()),l="",u=!1,c=!1;continue}if(s==="\r"||s===`
`){s==="\r"&&t[o+1]===`
`&&o++,a.push(c?l:l.trim()),a.some(m=>m!=="")&&n.push(a),a=[],l="",u=!1,c=!1;continue}u||(l+=s)}if(i)throw Error("Unclosed quoted CSV value");if(a.push(c?l:l.trim()),a.some(o=>o!=="")&&n.push(a),!n.length)return[];let r=n.shift().map(o=>o.trim());if(r.some(o=>!o)||new Set(r).size!==r.length)throw Error("CSV headers must be non-empty and unique");return n.map((o,s)=>{if(o.length!==r.length)throw Error(`CSV row ${s+2} has ${o.length} cells; expected ${r.length}`);return Object.fromEntries(r.map((m,f)=>[m,o[f]]))})}function Zg({columns:e,onImport:t,filename:n="CSV file",label:a,maxBytes:l=5*1024*1024,maxRows:i=1e4,strict:u=!0,className:c,...r}){let{t:o}=je(),s=(0,qe.useRef)(null),[m,f]=(0,qe.useState)(!1),[v,b]=(0,qe.useState)("");async function S(U){let g=U.currentTarget.files?.[0];if(U.currentTarget.value="",!!g){f(!0),b("");try{if(g.size>l)throw Error(`File is larger than ${l} bytes`);if(!/\.csv$/i.test(g.name)&&g.type!=="text/csv")throw Error("Choose a CSV file");if(typeof t!="function")throw Error("Provide an onImport handler");let p=Nd(await g.text());if(p.length>i)throw Error(`CSV has more than ${i} data rows`);if(e?.length){let d=e.map(x=>typeof x=="string"?{key:x,label:x}:x),y=new Map;for(let x of d)y.set(String(x.key),String(x.key)),x.label!=null&&y.set(String(x.label),String(x.key));let A=Object.keys(p[0]??{}),z=A.filter(x=>!y.has(x)),w=d.filter(x=>x.required&&!A.some(D=>y.get(D)===String(x.key)));if(u&&z.length||w.length)throw Error(w.length?`Missing required columns: ${w.map(x=>x.label??x.key).join(", ")}`:`Unknown columns: ${z.join(", ")}`);p=p.map(x=>Object.fromEntries(Object.entries(x).filter(([D])=>y.has(D)).map(([D,_])=>[y.get(D),_])))}await t(p,g),b(`${p.length} rows ready`)}catch(p){b(p instanceof Error?p.message:"Could not read CSV")}finally{f(!1)}}}return(0,I.jsxs)("span",{className:Xt("pk-import",c),children:[(0,I.jsx)("input",{ref:s,type:"file",accept:".csv,text/csv","aria-label":n,onChange:S,hidden:!0}),(0,I.jsx)(R,{...r,type:"button",disabled:m||r.disabled,onClick:()=>s.current?.click(),children:m?o?.("import.reading","Reading\u2026")??"Reading\u2026":a??o?.("import.button","Import CSV")??"Import CSV"}),v&&(0,I.jsx)("span",{className:"pk-import-message",role:v.includes("ready")?"status":"alert",children:v})]})}var ag=rt(Dv());var bn=rt(wn(),1);var E=rt(Gn(),1);function Vf(e){return typeof e=="string"&&e.startsWith("/")&&!e.startsWith("//")&&new URL(e,location.origin).origin===location.origin}function n2({p:e}){let[t,n]=(0,bn.useState)(!1),a=Vf(e.url)?e.url:"data:application/json,"+encodeURIComponent(e.simulateError?"invalid":JSON.stringify(e.data??[])),{loading:l,error:i,data:u,refresh:c}=hi(t?null:a,{delay:e.delay});return(0,E.jsxs)(J,{children:[(0,E.jsx)("output",{children:t?"Paused":l?"Loading\u2026":i?"Could not load resource":JSON.stringify(u)}),(0,E.jsxs)("div",{className:"pk-row",children:[(0,E.jsx)(R,{onClick:c,children:"Refresh"}),(0,E.jsx)(R,{onClick:()=>n(!t),children:t?"Resume":"Pause"})]})]})}function a2({kind:e,p:t}){let n=il[e],[a,l]=(0,bn.useState)(t.initial??t.value??"");return(0,E.jsx)(n,{label:t.label,name:t.name,value:a,onChange:i=>l(i.target.value),type:e==="TextInput"?t.type:void 0,options:e==="Select"?t.options:void 0,rows:e==="TextArea"?t.rows:void 0,placeholder:t.placeholder,disabled:t.disabled,maxLength:t.maxLength,required:t.required})}function l2({p:e}){let[t,n]=(0,bn.useState)(e.items??[]),[a,l]=(0,bn.useState)("");function i(u){for(let c of u){if(!/^image\/(png|jpeg|webp)$/.test(c.type)||c.size>5e6){l("Choose a PNG, JPEG or WebP up to 5 MB");continue}let r=new FileReader;r.onload=()=>n(o=>[...o,{id:crypto.randomUUID(),name:c.name,src:r.result}]),r.readAsDataURL(c)}}return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Si,{items:t,onSelect:u=>l(u.name),onRemove:e.allowRemove===!1?void 0:u=>{n(t.filter(c=>c.id!==u.id)),l("")},onUpload:e.allowUpload===!1?void 0:i}),(0,E.jsx)("output",{children:a})]})}function _v({node:e}){let{kind:t,props:n,children:a=[]}=e,l=a.map((d,y)=>(0,E.jsx)(_v,{node:d},y)),[i,u]=(0,bn.useState)(n.initial??null),[c,r]=(0,bn.useState)(""),o=je(),s=()=>u(!1),m=a.length?l:n.text,f=n.title??n.heading,v=n.symbol==="Star"?"\u2605":n.symbol==="Diamond"?"\u25C6":n.symbol==="Heart"?"\u2665":n.symbol,b={...n.style},S=(0,bn.useId)();function U(d,y){document.dispatchEvent(new CustomEvent("panelkit:action",{detail:{action:d,value:y,id:n.id??S}}))}let g=d=>{let y=Object.fromEntries(d);U(n.event??"submit",y),r("Submitted")};function p(){if(Vf(n.href)){location.assign(n.href);return}U(n.event??"click",n.value),u(Number(i??0)+1)}switch(t){case"AdminPanel":return(0,E.jsx)(E.Fragment,{children:m});case"usePanel":return(0,E.jsxs)(J,{children:[(0,E.jsx)("h2",{children:o.brand}),n.showTheme&&(0,E.jsxs)("p",{children:["Theme: ",o.theme]})]});case"useResource":return(0,E.jsx)(n2,{p:n});case"RelationshipManager":{let d=i??{page:0,pageSize:n.pageSize??10,search:""},y=n.columns.map(w=>({key:w,label:w})),A=n.rows.filter(w=>n.columns.some(x=>String(w[x]).toLowerCase().includes(d.search.toLowerCase())));d.sort&&A.sort((w,x)=>String(w[d.sort.field]).localeCompare(String(x[d.sort.field]),void 0,{numeric:!0})*(d.sort.order==="desc"?-1:1));let z=d.page*d.pageSize;return(0,E.jsx)(gi,{title:f,columns:y,rows:A.slice(z,z+d.pageSize),total:A.length,page:d.page,pageSize:d.pageSize,onQueryChange:u,onEdit:w=>U("edit",w.id),onAttach:n.allowAttach?()=>U("attach",null):void 0,onCreate:n.allowCreate?()=>U("create",null):void 0,onDetach:n.allowDetach?w=>U("detach",w.id):void 0,onDelete:n.allowDelete?w=>U("delete",w.id):void 0})}case"Table":return(0,E.jsxs)(Qt,{children:[(0,E.jsx)(Ta,{stacked:n.stacked,rows:n.rows??[],rowKey:d=>d[n.rowKey??"id"],columns:n.columns??Object.keys(n.rows?.[0]??{}),searchable:n.searchable,sortable:n.sortable,paginated:n.paginated??!!n.pageSize,pageSize:n.pageSize,filters:n.filters??[],bulkActions:(n.bulkActions??[]).map(d=>({label:d,run:y=>{U(d,y),r(y.length+" selected")}})),onRowClick:n.rowAction?d=>U(n.rowAction,d):void 0}),c&&(0,E.jsx)("output",{children:c})]});case"Pagination":{let d=i??0,y=n.pageSize??10,A=n.items??[];return(0,E.jsxs)(J,{children:[A.slice(d*y,(d+1)*y).map((z,w)=>(0,E.jsx)("p",{children:z},w)),(0,E.jsx)(Aa,{page:d,size:y,total:n.total??A.length,compact:n.compact,onChange:z=>{u(z),U("page",z)}})]})}case"VirtualList":return(0,E.jsx)(vi,{items:n.items??Array.from({length:n.count??0},(d,y)=>(n.prefix??"")+(y+1)),height:n.height??240,rowHeight:n.rowHeight??44,overscan:n.overscan,renderRow:d=>(0,E.jsx)("div",{style:{padding:10,borderBottom:"1px solid var(--line)"},children:d})});case"Avatar":return(0,E.jsxs)("div",{className:"pk-row",children:[(0,E.jsx)(mi,{name:n.name,palette:n.palette,style:{width:n.size,height:n.size,...b}}),n.name]});case"Badge":return(0,E.jsx)(nn,{value:n.value,style:{textTransform:n.uppercase?"uppercase":"none",...b},children:m});case"Dashboard":return(0,E.jsx)(li,{style:{gridTemplateColumns:n.columns?"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+n.columns+" - 18px))),1fr))":void 0,...b},children:l});case"Card":case"Widget":{let d=il[t];return(0,E.jsxs)(d,{style:{padding:n.padding??20,...b},children:[f&&(0,E.jsx)("h2",{children:f}),m,n.progress!=null&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("progress",{style:{width:"100%",accentColor:"var(--accent)"},max:"100",value:n.progress}),n.progress,"%"]})]})}case"StatCard":return(0,E.jsx)(xa,{title:f,value:n.value,data:n.data,color:n.color,icon:n.icon,trend:n.trend&&(0,E.jsx)("b",{children:n.trend}),style:b,children:m});case"Chart":return(0,E.jsx)(di,{data:n.data??[],type:n.type,title:f,labels:n.labels,prior:n.prior,format:d=>(n.currency??"")+d,style:b});case"DonutChart":return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(pi,{data:n.data??[],title:f,label:n.label,onSelect:d=>{r(d.name+" \xB7 "+d.n),U("select",d)}}),(0,E.jsx)("output",{children:c})]});case"Spark":return(0,E.jsx)("div",{style:{position:"relative",isolation:"isolate",width:"100%",height:100,maxWidth:n.width,...b},children:(0,E.jsx)(ll,{data:n.data??[],color:n.color})});case"Form":return(0,E.jsxs)(nt,{...Vf(n.action)?{action:n.action,method:"post",onSubmit:()=>{}}:{onValues:g},style:b,children:[f&&(0,E.jsx)("h2",{children:f}),l,n.submitLabel&&(0,E.jsx)(R,{className:"primary",children:n.submitLabel}),(0,E.jsx)("output",{children:c})]});case"TextInput":case"TextArea":case"Select":return(0,E.jsx)(a2,{kind:t,p:n});case"FileUpload":return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(al,{name:n.name,label:n.label,multiple:n.multiple,accept:n.accept,maxBytes:(n.maxMB??5)*1048576,onFiles:d=>{r(d.map(y=>y.name).join(", ")),U("files",d)},onError:r}),(0,E.jsx)("output",{children:c})]});case"Repeater":return(0,E.jsx)(si,{items:i??n.items??[],onChange:d=>{u(d),U("change",d)},min:n.min,max:n.max,addLabel:n.addLabel,renderItem:(d,y,A)=>(0,E.jsx)(ot,{name:n.name,"aria-label":"Row "+(A+1),value:d,onChange:z=>y(z.target.value)})});case"RichTextEditor":return(0,E.jsx)(fi,{label:n.label,name:n.name,value:i??"",onChange:u});case"FormBuilder":return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Ui,{fields:i??n.fields??[],types:n.types,onChange:d=>{u(d),U("schema",d)}}),n.preview&&(0,E.jsx)(nt,{children:(0,E.jsx)(Na,{fields:i??n.fields??[]})})]});case"SchemaFields":return(0,E.jsx)(Na,{fields:n.fields??[]});case"Sidebar":return(0,E.jsx)(wa,{items:n.items,style:{position:"static",display:"flex",width:"100%",...b},active:i??n.items?.[0]?.id,onSelect:d=>{u(d),U("navigate",d)},children:m});case"Navbar":return(0,E.jsxs)(Ua,{style:b,children:[f&&(0,E.jsx)("b",{children:f}),m]});case"Breadcrumbs":return(0,E.jsx)(ii,{items:n.items,separator:n.separator});case"Tabs":return(0,E.jsx)(ui,{items:(n.items??[]).map((d,y)=>({...d,content:l[y]??d.content})),value:i??void 0,onChange:u});case"Button":return(0,E.jsxs)(R,{type:n.type??"button",className:n.primary?"primary":"",disabled:n.disabled,style:b,onClick:p,children:[n.label??m,n.counter?" \xB7 "+(i??0):""]});case"Icon":return(0,E.jsx)(Vt,{name:n.name??"symbol",fallback:(0,E.jsx)("span",{style:{fontSize:n.size,color:"var(--accent)",...b},children:v})});case"Alert":return i?(0,E.jsx)(R,{onClick:s,children:"Show alert"}):(0,E.jsxs)(ci,{children:[n.message??m,n.dismissible&&(0,E.jsx)(R,{onClick:()=>u(!0),children:"Dismiss"})]});case"Notification":return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(R,{onClick:()=>u(!0),children:n.label??"Show notification"}),i&&(0,E.jsx)(ri,{duration:n.duration,onClose:s,children:n.message??m})]});case"Drawer":case"Modal":case"Confirmation":{let d=il[t];return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(R,{className:"primary",onClick:()=>u(!0),children:n.trigger??"Open "+t.toLowerCase()}),t==="Confirmation"?(0,E.jsx)(oi,{title:f,open:!!i,onClose:s,confirmLabel:n.confirmLabel,cancelLabel:n.cancelLabel,onConfirm:()=>{s(),U(n.event??"confirm",!0),r("Confirmed")},children:m}):(0,E.jsx)(d,{open:!!i,"aria-label":f,onClose:s,children:t==="Drawer"?(0,E.jsx)(nt,{className:"drawerform",heading:f,description:m,actions:(0,E.jsx)(R,{type:"button",className:"primary",onClick:s,children:n.action??"Close"})}):(0,E.jsxs)("div",{style:{padding:24},children:[(0,E.jsx)("h2",{children:f}),m,(0,E.jsx)(R,{onClick:s,children:n.action??"Close"})]})}),(0,E.jsx)("output",{children:c})]})}case"Calendar":return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(yi,{value:i??void 0,onChange:d=>{u(d),U("date",d)},locale:n.locale,events:n.events}),(0,E.jsx)("output",{children:i})]});case"Kanban":return(0,E.jsx)(bi,{columns:n.columns,items:i??n.items??[],onChange:d=>{u(d),U("move",d)}});case"MediaManager":return(0,E.jsx)(l2,{p:n});default:throw Error("Unknown component "+t)}}function Mv({nodes:e}){let[t,n]=(0,bn.useState)(null),a=e[0],l=a.props,i=a.kind==="AdminPanel",u=i?l.navigation:null,c=i?a.children:e,r=t??u?.[0]?.id,o=Object.fromEntries(Object.entries(l.icons??{}).map(([s,m])=>[s,()=>(0,E.jsx)("span",{children:m})]));return(0,E.jsxs)(H,{className:"native",theme:l.theme,brand:l.brand,density:l.density,icons:o,tokens:{accent:l.accent??"#635bff",link:l.accent??"#635bff",radius:(l.radius??15)+"px",...l.tokens},sidebar:u?.length?(0,E.jsx)(wa,{items:u,active:r,onSelect:n}):null,navbar:i?(0,E.jsxs)(Ua,{children:[(0,E.jsx)("b",{children:l.brand}),r]}):null,children:[(0,E.jsx)("style",{children:".native .wrap{padding:clamp(12px,4vw,32px);display:grid;gap:16px;min-width:0;align-content:center;min-height:100vh}.native .wrap>*{min-width:0;overflow-wrap:anywhere}.native form>*{margin-block:10px}.native input[type=file]{display:block;width:100%;max-width:100%}.native .pk-gallery article{grid-template-columns:minmax(0,1fr)}.native .spark:only-child{display:block;width:100%;height:100%;inset:0}.native .kpi .spark{display:block}@media(max-width:450px){.native table :is(td,th){padding:10px 4px;font-size:12px}.native .filters input{width:100%}}"}),(0,E.jsx)("div",{className:i?void 0:"wrap",style:i?{display:"grid",gap:16}:void 0,children:c.map((s,m)=>!u||!s.props.section||s.props.section===r?(0,E.jsx)("div",{style:{minWidth:0},"data-component":s.kind,children:(0,E.jsx)(_v,{node:s})},m):null)})]})}var q=(e,t={},...n)=>({kind:e,props:t,children:n});function Rv(e,t){let{theme:n,accent:a,radius:l,...i}=t,u=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],c=[{id:"name",label:"Product",type:"text",required:!0},{id:"size",label:"Size",type:"select",options:["S","M","L"]}],r=[{id:"Overview",label:"Overview"},{id:"Orders",label:"Orders"}],o=v=>q("Form",{},v),s=(v,b,S)=>q("StatCard",{title:v,value:b,...S?{section:S}:{},...t.showTrend?{trend:"+12%"}:{}});function m(){switch(e){case"RelationshipManager":return q(e,{...i,rows:u,columns:["name","status","price"],title:"Order items"});case"Table":return q(e,{rows:u,columns:["name","status","price"],stacked:t.stacked,pageSize:t.pageSize,searchable:t.searchable,sortable:t.sortable,...t.filters?{filters:[{key:"status",label:"All statuses",options:["Active","Draft"]}]}:{},...t.bulkActions?{bulkActions:["Select"]}:{}});case"Pagination":return q(e,{...i,items:u.map(v=>v.name)});case"VirtualList":return q(e,{...i,count:1e4,prefix:"Shipment #"});case"Avatar":return q(e,{...i,palette:[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[t.palette]]});case"Dashboard":return q(e,{columns:t.columns},s("Revenue","$8,420"),s("Orders","240"),s("Customers","112"));case"Card":return q(e,{heading:t.heading,padding:t.padding},q("Badge",{value:"Active"}),...t.showAction?[q("Button",{label:"Save collection",primary:!0,counter:!0})]:[]);case"StatCard":return q(e,{title:t.title,value:t.value,...t.sparkline?{data:[5,7,6,10,8,11,9,15]}:{},...t.trend?{trend:"+18%"}:{}});case"Chart":return q(e,{title:t.title,type:t.type,currency:t.currency,data:[180,320,260,390,360,540,625],labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],...t.compare?{prior:[120,190,255,211,180,305,412]}:{}});case"DonutChart":return q(e,{label:t.label,title:t.title,data:[{name:"Delivered",n:84,color:a},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}].slice(0,t.includePending?3:2)});case"Spark":return q(e,{width:t.width,data:{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[t.pattern]});case"Form":return q(e,{heading:t.heading,submitLabel:t.submitLabel},q("TextInput",{label:"Product",name:"product",required:t.required,initial:"Trail mug"}));case"TextInput":case"TextArea":case"RichTextEditor":case"FileUpload":return o(q(e,{...i,name:"entry"}));case"Select":return o(q(e,{...i,name:"visibility",options:["Active","Draft","Archived"]}));case"Repeater":return q(e,{...i,items:["Small","Medium"],min:1});case"FormBuilder":return q(e,{preview:t.preview,fields:c,types:["text","number","select",...t.includeDate?["date"]:[]]});case"SchemaFields":return q("Form",{submitLabel:t.button},q(e,{fields:c.slice(0,t.includeSize?2:1)}));case"AdminPanel":return q(e,{brand:t.brand,density:t.compact?"Compact":"Comfortable",...t.navigation?{navigation:r}:{}},s("Revenue","$8,420","Overview"),s("Orders","240","Orders"));case"Sidebar":return q(e,{brand:t.brand,items:[r[0],{id:"Products",label:"Products",...t.showBadge?{badge:12}:{}},r[1]]});case"Navbar":return q(e,{title:t.title},q("Button",{label:t.action,counter:!0}));case"Breadcrumbs":return q(e,{items:[t.parent,t.current],separator:t.separator});case"Tabs":return q(e,{items:[{id:"details",label:t.firstTab,content:"Glazed stoneware mug"},{id:"stock",label:t.secondTab,content:"42 units available"},{id:"shipping",label:"Shipping",content:"Dispatch in 2 days"}].slice(0,t.thirdTab?3:2)});case"Button":return q(e,{...i,counter:!0});case"Modal":case"Drawer":return q(e,{...i,text:"2 items \xB7 $48.00"});case"Confirmation":return q(e,{...i,trigger:"Archive product",text:"Archive the sample record?"});case"Calendar":return q(e,{locale:t.locale,initial:"2028-02-18",events:t.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]});case"Kanban":return q(e,{columns:[{id:"a",label:t.firstColumn},...t.inProgress?[{id:"b",label:"In progress"}]:[],{id:"c",label:t.lastColumn}],items:[{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}]});case"MediaManager":return q(e,{...i,items:[{id:"first",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}]});case"StoreBrand":return q("Navbar",{title:t.brand,caption:t.caption});case"ProductImage":return q("MediaManager",{items:[{id:"product",name:t.alt,src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140"><rect width="180" height="140" rx="16" fill="#edf2ff"/><path d="M55 37h60v52a21 21 0 0 1-21 21H76a21 21 0 0 1-21-21z" fill="#5b66d6"/></svg>')}]});case"Money":return q("StatCard",{title:"Revenue",value:new Intl.NumberFormat(t.locale,{style:"currency",currency:t.currency,notation:t.compact?"compact":"standard",maximumFractionDigits:2}).format(t.value)});case"StatusBadge":return q("Badge",{value:t.value});case"PeriodSelector":return q("Select",{label:t.label,options:["7","14","30"],initial:String(t.value)});case"SelectionToolbar":return q("Table",{rows:u,columns:["name","status","price"],bulkActions:["Export selected","Archive"].slice(0,t.showArchive===!1?1:2)});case"CsvExportButton":return q("Button",{label:t.label,event:"export-csv",value:{filename:t.filename,rows:t.rowCount}});case"CommandPalette":return q("Modal",{title:t.title,trigger:"Open quick search",text:"Orders \xB7 Products \xB7 Customers"});case"SignInPanel":return q("Form",{heading:t.title,submitLabel:"Sign in"},q("TextInput",{name:"username",label:"Username"}),q("TextInput",{name:"password",label:"Password",type:"password"}));case"AdminLoginPage":return q("AdminPanel",{brand:t.brand},q("Form",{heading:t.title,submitLabel:"Sign in"},q("TextInput",{name:"username",label:"Email or username"}),q("TextInput",{name:"password",label:"Password",type:"password"})));case"useResource":return q(e,{...i,data:{name:"Trail mug",price:24}});default:return q(e,i)}}let f=m();return f.props={theme:n,accent:a,radius:l,...f.props},[f]}var Qf=`<dependency>
  <groupId>io.github.roshansu</groupId>
  <artifactId>panelkit-spring</artifactId>
  <version>1.9.0</version>
</dependency>`,Bv=`<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>3.5.16</version><relativePath/></parent>
  <groupId>demo</groupId><artifactId>playground</artifactId><version>1.0</version>
  <properties><java.version>17</java.version></properties>
  <dependencies>${Qf}</dependencies>
  <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>`,Hv=`<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup><TargetFramework>net8.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings></PropertyGroup>
  <ItemGroup><PackageReference Include="PanelKit" Version="1.9.0" /></ItemGroup>
</Project>`,qv="src/main/java/demo/Demo.java";function jv(e,t){let n=e==="java",a=(u,c)=>{if(Array.isArray(u))return(n?"List.of(":"new object[] {")+u.map(r=>a(r,c+"  ")).join(`,
`+c+"  ")+(n?")":"}");if(u&&typeof u=="object"){let r=Object.entries(u).map(([o,s])=>(n?JSON.stringify(o)+", ":o+" = ")+a(s,c+"  "));return(n?"Map.of(":"new { ")+r.join(", ")+(n?")":" }")}return JSON.stringify(u)};function l({kind:u,props:c,children:r},o){return"Ui."+((n?u[0].toLowerCase():u[0].toUpperCase())+u.slice(1))+"()"+Object.entries(c).map(([m,f])=>`
`+o+"  ."+(n?"set":"Set")+"("+JSON.stringify(m)+", "+a(f,o+"  ")+")").join("")+(r.length?`
`+o+"  ."+(n?"add":"Add")+`(
`+r.map(m=>o+"    "+l(m,o+"    ")).join(`,
`)+")":"")}let i=l(t[0],"        ");return n?`package demo;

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
`}var Ke=Uint8Array,zt=Uint16Array,Pf=Int32Array,$f=new Ke([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ed=new Ke([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Lv=new Ke([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Xv=function(e,t){for(var n=new zt(31),a=0;a<31;++a)n[a]=t+=1<<e[a-1];for(var l=new Pf(n[30]),a=1;a<30;++a)for(var i=n[a];i<n[a+1];++i)l[i]=i-n[a]<<5|a;return{b:n,r:l}},Zv=Xv($f,2),i2=Zv.b,Zf=Zv.r;i2[28]=258,Zf[258]=28;var Kv=Xv(ed,0),MS=Kv.b,Yv=Kv.r,Kf=new zt(32768);for(ne=0;ne<32768;++ne)jn=(ne&43690)>>1|(ne&21845)<<1,jn=(jn&52428)>>2|(jn&13107)<<2,jn=(jn&61680)>>4|(jn&3855)<<4,Kf[ne]=((jn&65280)>>8|(jn&255)<<8)>>1;var jn,ne,Cu=(function(e,t,n){for(var a=e.length,l=0,i=new zt(t);l<a;++l)e[l]&&++i[e[l]-1];var u=new zt(t);for(l=1;l<t;++l)u[l]=u[l-1]+i[l-1]<<1;var c;if(n){c=new zt(1<<t);var r=15-t;for(l=0;l<a;++l)if(e[l])for(var o=l<<4|e[l],s=t-e[l],m=u[e[l]-1]++<<s,f=m|(1<<s)-1;m<=f;++m)c[Kf[m]>>r]=o}else for(c=new zt(a),l=0;l<a;++l)e[l]&&(c[l]=Kf[u[e[l]-1]++]>>15-e[l]);return c}),Pa=new Ke(288);for(ne=0;ne<144;++ne)Pa[ne]=8;var ne;for(ne=144;ne<256;++ne)Pa[ne]=9;var ne;for(ne=256;ne<280;++ne)Pa[ne]=7;var ne;for(ne=280;ne<288;++ne)Pa[ne]=8;var ne,yr=new Ke(32);for(ne=0;ne<32;++ne)yr[ne]=5;var ne,u2=Cu(Pa,9,0);var c2=Cu(yr,5,0);var Jv=function(e){return(e+7)/8|0},Fv=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new Ke(e.subarray(t,n))};var r2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Sr=function(e,t,n){var a=new Error(t||r2[e]);if(a.code=e,Error.captureStackTrace&&Error.captureStackTrace(a,Sr),!n)throw a;return a};var Ln=function(e,t,n){n<<=t&7;var a=t/8|0;e[a]|=n,e[a+1]|=n>>8},Tu=function(e,t,n){n<<=t&7;var a=t/8|0;e[a]|=n,e[a+1]|=n>>8,e[a+2]|=n>>16},Xf=function(e,t){for(var n=[],a=0;a<e.length;++a)e[a]&&n.push({s:a,f:e[a]});var l=n.length,i=n.slice();if(!l)return{t:$v,l:0};if(l==1){var u=new Ke(n[0].s+1);return u[n[0].s]=1,{t:u,l:1}}n.sort(function(A,z){return A.f-z.f}),n.push({s:-1,f:25001});var c=n[0],r=n[1],o=0,s=1,m=2;for(n[0]={s:-1,f:c.f+r.f,l:c,r};s!=l-1;)c=n[n[o].f<n[m].f?o++:m++],r=n[o!=s&&n[o].f<n[m].f?o++:m++],n[s++]={s:-1,f:c.f+r.f,l:c,r};for(var f=i[0].s,a=1;a<l;++a)i[a].s>f&&(f=i[a].s);var v=new zt(f+1),b=Jf(n[s-1],v,0);if(b>t){var a=0,S=0,U=b-t,g=1<<U;for(i.sort(function(z,w){return v[w.s]-v[z.s]||z.f-w.f});a<l;++a){var p=i[a].s;if(v[p]>t)S+=g-(1<<b-v[p]),v[p]=t;else break}for(S>>=U;S>0;){var d=i[a].s;v[d]<t?S-=1<<t-v[d]++-1:++a}for(;a>=0&&S;--a){var y=i[a].s;v[y]==t&&(--v[y],++S)}b=t}return{t:new Ke(v),l:b}},Jf=function(e,t,n){return e.s==-1?Math.max(Jf(e.l,t,n+1),Jf(e.r,t,n+1)):t[e.s]=n},Gv=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new zt(++t),a=0,l=e[0],i=1,u=function(r){n[a++]=r},c=1;c<=t;++c)if(e[c]==l&&c!=t)++i;else{if(!l&&i>2){for(;i>138;i-=138)u(32754);i>2&&(u(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(u(l),--i;i>6;i-=6)u(8304);i>2&&(u(i-3<<5|8208),i=0)}for(;i--;)u(l);i=1,l=e[c]}return{c:n.subarray(0,a),n:t}},Nu=function(e,t){for(var n=0,a=0;a<t.length;++a)n+=e[a]*t[a];return n},Pv=function(e,t,n){var a=n.length,l=Jv(t+2);e[l]=a&255,e[l+1]=a>>8,e[l+2]=e[l]^255,e[l+3]=e[l+1]^255;for(var i=0;i<a;++i)e[l+i+4]=n[i];return(l+4+a)*8},Wv=function(e,t,n,a,l,i,u,c,r,o,s){Ln(t,s++,n),++l[256];for(var m=Xf(l,15),f=m.t,v=m.l,b=Xf(i,15),S=b.t,U=b.l,g=Gv(f),p=g.c,d=g.n,y=Gv(S),A=y.c,z=y.n,w=new zt(19),x=0;x<p.length;++x)++w[p[x]&31];for(var x=0;x<A.length;++x)++w[A[x]&31];for(var D=Xf(w,7),_=D.t,re=D.l,ae=19;ae>4&&!_[Lv[ae-1]];--ae);var Je=o+5<<3,j=Nu(l,Pa)+Nu(i,yr)+u,X=Nu(l,f)+Nu(i,S)+u+14+3*ae+Nu(w,_)+2*w[16]+3*w[17]+7*w[18];if(r>=0&&Je<=j&&Je<=X)return Pv(t,s,e.subarray(r,r+o));var Ue,$,de,et;if(Ln(t,s,1+(X<j)),s+=2,X<j){Ue=Cu(f,v,0),$=f,de=Cu(S,U,0),et=S;var tt=Cu(_,re,0);Ln(t,s,d-257),Ln(t,s+5,z-1),Ln(t,s+10,ae-4),s+=14;for(var x=0;x<ae;++x)Ln(t,s+3*x,_[Lv[x]]);s+=3*ae;for(var _e=[p,A],kt=0;kt<2;++kt)for(var k=_e[kt],x=0;x<k.length;++x){var B=k[x]&31;Ln(t,s,tt[B]),s+=_[B],B>15&&(Ln(t,s,k[x]>>5&127),s+=k[x]>>12)}}else Ue=u2,$=Pa,de=c2,et=yr;for(var x=0;x<c;++x){var ye=a[x];if(ye>255){var B=ye>>18&31;Tu(t,s,Ue[B+257]),s+=$[B+257],B>7&&(Ln(t,s,ye>>23&31),s+=$f[B]);var Yt=ye&31;Tu(t,s,de[Yt]),s+=et[Yt],Yt>3&&(Tu(t,s,ye>>5&8191),s+=ed[Yt])}else Tu(t,s,Ue[ye]),s+=$[ye]}return Tu(t,s,Ue[256]),s+$[256]},o2=new Pf([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),$v=new Ke(0),s2=function(e,t,n,a,l,i){var u=i.z||e.length,c=new Ke(a+u+5*(1+Math.ceil(u/7e3))+l),r=c.subarray(a,c.length-l),o=i.l,s=(i.r||0)&7;if(t){s&&(r[0]=i.r>>3);for(var m=o2[t-1],f=m>>13,v=m&8191,b=(1<<n)-1,S=i.p||new zt(32768),U=i.h||new zt(b+1),g=Math.ceil(n/3),p=2*g,d=function(Nr){return(e[Nr]^e[Nr+1]<<g^e[Nr+2]<<p)&b},y=new Pf(25e3),A=new zt(288),z=new zt(32),w=0,x=0,D=i.i||0,_=0,re=i.w||0,ae=0;D+2<u;++D){var Je=d(D),j=D&32767,X=U[Je];if(S[j]=X,U[Je]=j,re<=D){var Ue=u-D;if((w>7e3||_>24576)&&(Ue>423||!o)){s=Wv(e,r,0,y,A,z,x,_,ae,D-ae,s),_=w=x=0,ae=D;for(var $=0;$<286;++$)A[$]=0;for(var $=0;$<30;++$)z[$]=0}var de=2,et=0,tt=v,_e=j-X&32767;if(Ue>2&&Je==d(D-_e))for(var kt=Math.min(f,Ue)-1,k=Math.min(32767,D),B=Math.min(258,Ue);_e<=k&&--tt&&j!=X;){if(e[D+de]==e[D+de-_e]){for(var ye=0;ye<B&&e[D+ye]==e[D+ye-_e];++ye);if(ye>de){if(de=ye,et=_e,ye>kt)break;for(var Yt=Math.min(_e,ye-2),O=0,$=0;$<Yt;++$){var Y=D-_e+$&32767,en=S[Y],Yn=Y-en&32767;Yn>O&&(O=Yn,X=Y)}}}j=X,X=S[j],_e+=j-X&32767}if(et){y[_++]=268435456|Zf[de]<<18|Yv[et];var Gt=Zf[de]&31,Un=Yv[et]&31;x+=$f[Gt]+ed[Un],++A[257+Gt],++z[Un],re=D+de,++w}else y[_++]=e[D],++A[e[D]]}}for(D=Math.max(D,re);D<u;++D)y[_++]=e[D],++A[e[D]];s=Wv(e,r,o,y,A,z,x,_,ae,D-ae,s),o||(i.r=s&7|r[s/8|0]<<3,s-=7,i.h=U,i.p=S,i.i=D,i.w=re)}else{for(var D=i.w||0;D<u+o;D+=65535){var Tr=D+65535;Tr>=u&&(r[s/8|0]=o,Tr=u),s=Pv(r,s+1,e.subarray(D,Tr))}i.i=u}return Fv(c,0,a+Jv(s)+l)},f2=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,a=9;--a;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),d2=function(){var e=-1;return{p:function(t){for(var n=e,a=0;a<t.length;++a)n=f2[n&255^t[a]]^n>>>8;e=n},d:function(){return~e}}};var m2=function(e,t,n,a,l){if(!l&&(l={l:1},t.dictionary)){var i=t.dictionary.subarray(-32768),u=new Ke(i.length+e.length);u.set(i),u.set(e,i.length),e=u,l.w=i.length}return s2(e,t.level==null?6:t.level,t.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,a,l)},eg=function(e,t){var n={};for(var a in e)n[a]=e[a];for(var a in t)n[a]=t[a];return n};var Ze=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function p2(e,t){return m2(e,t||{},0,0)}var tg=function(e,t,n,a){for(var l in e){var i=e[l],u=t+l,c=a;Array.isArray(i)&&(c=eg(a,i[1]),i=i[0]),i instanceof Ke?n[u]=[i,c]:(n[u+="/"]=[new Ke(0),c],tg(i,u,n,a))}},Vv=typeof TextEncoder<"u"&&new TextEncoder,h2=typeof TextDecoder<"u"&&new TextDecoder,v2=0;try{h2.decode($v,{stream:!0}),v2=1}catch{}function br(e,t){if(t){for(var n=new Ke(e.length),a=0;a<e.length;++a)n[a]=e.charCodeAt(a);return n}if(Vv)return Vv.encode(e);for(var l=e.length,i=new Ke(e.length+(e.length>>1)),u=0,c=function(s){i[u++]=s},a=0;a<l;++a){if(u+5>i.length){var r=new Ke(u+8+(l-a<<1));r.set(i),i=r}var o=e.charCodeAt(a);o<128||t?c(o):o<2048?(c(192|o>>6),c(128|o&63)):o>55295&&o<57344?(o=65536+(o&1047552)|e.charCodeAt(++a)&1023,c(240|o>>18),c(128|o>>12&63),c(128|o>>6&63),c(128|o&63)):(c(224|o>>12),c(128|o>>6&63),c(128|o&63))}return Fv(i,0,u)}var Ff=function(e){var t=0;if(e)for(var n in e){var a=e[n].length;a>65535&&Sr(9),t+=a+4}return t},Qv=function(e,t,n,a,l,i,u,c){var r=a.length,o=n.extra,s=c&&c.length,m=Ff(o);Ze(e,t,u!=null?33639248:67324752),t+=4,u!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(i<0&&8),e[t++]=l&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),v=f.getFullYear()-1980;if((v<0||v>119)&&Sr(10),Ze(e,t,v<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,i!=-1&&(Ze(e,t,n.crc),Ze(e,t+4,i<0?-i-2:i),Ze(e,t+8,n.size)),Ze(e,t+12,r),Ze(e,t+14,m),t+=16,u!=null&&(Ze(e,t,s),Ze(e,t+6,n.attrs),Ze(e,t+10,u),t+=14),e.set(a,t),t+=r,m)for(var b in o){var S=o[b],U=S.length;Ze(e,t,+b),Ze(e,t+2,U),e.set(S,t+4),t+=4+U}return s&&(e.set(c,t),t+=s),t},g2=function(e,t,n,a,l){Ze(e,t,101010256),Ze(e,t+8,n),Ze(e,t+10,n),Ze(e,t+12,a),Ze(e,t+16,l)};function ng(e,t){t||(t={});var n={},a=[];tg(e,"",n,t);var l=0,i=0;for(var u in n){var c=n[u],r=c[0],o=c[1],s=o.level==0?0:8,m=br(u),f=m.length,v=o.comment,b=v&&br(v),S=b&&b.length,U=Ff(o.extra);f>65535&&Sr(11);var g=s?p2(r,o):r,p=g.length,d=d2();d.p(r),a.push(eg(o,{size:r.length,crc:d.d(),c:g,f:m,m:b,u:f!=u.length||b&&v.length!=S,o:l,compression:s})),l+=30+f+U+p,i+=76+2*(f+U)+(S||0)+p}for(var y=new Ke(i+22),A=l,z=i-l,w=0;w<a.length;++w){var m=a[w];Qv(y,m.o,m,m.f,m.u,m.c.length);var x=30+m.f.length+Ff(m.extra);y.set(m.c,m.o+x),Qv(y,l,m,m.f,m.u,m.c.length,m.o,m.m),l+=16+x+(m.m?m.m.length:0)}return g2(y,l,a.length,z,A),y}var h=rt(Gn());function y2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},n=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[a,l]=(0,Q.useState)("");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(Qt,{children:[(0,h.jsx)("style",{children:"@media(max-width:450px){.sample table :is(td,th){padding:10px 4px;font-size:12px}.sample .filters input{width:100%}.sample table .pill{font-size:10px;padding:3px 6px}.sample td b{font-size:12px}.sample .filters{gap:6px}}"}),(0,h.jsx)(Ta,{rows:n,stacked:e.stacked,searchable:e.searchable,sortable:e.sortable,paginated:!0,pageSize:e.pageSize,filters:e.filters?[{key:"status",label:"All statuses",options:["Active","Draft"]}]:[],bulkActions:e.bulkActions?[{label:"Select",run:i=>l(i.map(u=>u.name).join(", "))}]:[],columns:[{key:"name",label:"Product",render:i=>(0,h.jsx)("b",{children:i.name})},{key:"status",label:"Status",render:i=>(0,h.jsx)(nn,{value:i.status})},{key:"price",label:"Price",render:i=>"$"+i.price}]}),a&&(0,h.jsxs)("p",{style:{padding:16},children:["Selected: ",a]})]})})})}function b2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},n=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}],[a,l]=(0,Q.useState)(0);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[n.slice(a*e.pageSize,(a+1)*e.pageSize).map(i=>(0,h.jsx)("p",{children:i.name},i.id)),(0,h.jsx)(Aa,{compact:e.compact,page:a,total:n.length,size:e.pageSize,onChange:l})]})})})}function S2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)([{id:1,name:"Notebook",quantity:2},{id:2,name:"Pencil set",quantity:1},{id:3,name:"Canvas tote",quantity:1}]),[l,i]=(0,Q.useState)({search:"",filters:{},sort:null,page:0,pageSize:e.pageSize}),[u,c]=(0,Q.useState)(""),r=n.filter(m=>m.name.toLowerCase().includes(l.search.toLowerCase())),s=(l.sort?[...r].sort((m,f)=>String(m[l.sort.field]).localeCompare(String(f[l.sort.field]),void 0,{numeric:!0})*(l.sort.order==="asc"?1:-1)):r).slice(l.page*l.pageSize,(l.page+1)*l.pageSize);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsxs)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:[(0,h.jsx)(gi,{title:"Items \xB7 Order #1042",rows:s,columns:[{key:"name",label:"Item"},{key:"quantity",label:"Quantity"}],total:r.length,page:l.page,pageSize:l.pageSize,onQueryChange:i,onAttach:e.allowAttach?()=>c("Choose an existing product to attach."):void 0,onCreate:e.allowCreate?()=>a(m=>[...m,{id:Date.now(),name:"New item",quantity:1}]):void 0,onEdit:m=>c("Edit "+m.name),onDetach:e.allowDetach?m=>a(f=>f.filter(v=>v.id!==m.id)):void 0}),u&&(0,h.jsx)("p",{role:"status",children:u})]})})}function U2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},n=Array.from({length:1e4},(a,l)=>"Shipment #"+(10001+l));return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(Qt,{children:(0,h.jsx)(vi,{items:n,height:e.height,rowHeight:e.rowHeight,overscan:e.overscan,renderRow:(a,l)=>(0,h.jsxs)("div",{style:{padding:"0 16px",height:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--line)"},children:[a,(0,h.jsx)(nn,{value:l%3?"Paid":"Pending"})]})})})})})}function w2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(mi,{name:e.name,palette:[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[e.palette]],style:{width:e.size,height:e.size,fontSize:e.size/3}}),(0,h.jsx)("b",{children:e.name})]})})})})}function x2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsxs)("div",{className:"pk-row",children:["Order #1042"," ",(0,h.jsx)(nn,{value:e.value,style:{textTransform:e.uppercase?"uppercase":"none"}})]})})})})}function A2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(li,{style:{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+e.columns+" - 18px))),1fr))"},children:[["Revenue","$8,420"],["Orders","240"],["Customers","112"]].map(([n,a])=>(0,h.jsx)(xa,{title:n,value:a,trend:e.showTrend?(0,h.jsx)("b",{children:"+12%"}):null},n))})})})}function T2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(Qt,{style:{padding:e.padding},children:[(0,h.jsx)("h2",{children:e.heading}),(0,h.jsx)("p",{children:"12 products \xB7 Updated today"}),e.showAction&&(0,h.jsx)(R,{className:"primary",style:{marginTop:18},onClick:()=>a(!n),children:n?"Saved \u2713":"Save collection"})]})})})}function N2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)("h2",{children:e.heading}),(0,h.jsx)("progress",{"aria-label":e.heading||"Target",value:e.progress,max:"100",style:{width:"100%",margin:"22px 0 8px",accentColor:e.accent}}),(0,h.jsxs)("b",{children:[e.progress,"% reached"]})]})})})}function C2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsxs)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:[(0,h.jsx)("style",{children:".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"}),(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(xa,{title:e.title,value:e.value,icon:"\u2197",data:e.sparkline?[5,7,6,10,8,11,9,15]:void 0,trend:e.trend?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("b",{children:"+18%"})," vs last month"]}):null})})]})}function E2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(di,{title:e.title,type:e.type,data:[180,320,260,390,360,540,625],labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],prior:e.compare?[120,190,255,211,180,305,412]:[],format:n=>e.currency+n})})})}function z2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("Choose a status"),l=[{name:"Delivered",n:84,color:e.accent},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}];return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(pi,{title:e.title,label:e.label,data:l.slice(0,e.includePending?3:2),onSelect:i=>a(i.name+" \xB7 "+i.n)}),(0,h.jsx)("p",{"aria-live":"polite",children:n})]})})})}function O2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsxs)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:[(0,h.jsx)("style",{children:".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"}),(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:400,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsx)("div",{style:{isolation:"isolate",position:"relative",width:"100%",maxWidth:e.width,height:100},children:(0,h.jsx)(ll,{data:{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[e.pattern],color:e.accent})})})})]})}function k2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)("h2",{children:e.heading}),(0,h.jsxs)(nt,{onValues:l=>a(String(l.get("product"))),children:[(0,h.jsx)(ot,{name:"product",label:"Product",required:e.required,defaultValue:"Trail mug"}),(0,h.jsx)(R,{className:"primary",style:{marginTop:12},children:e.submitLabel})]}),n&&(0,h.jsxs)("output",{children:["Saved ",n]})]})})})}function I2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsxs)(nt,{children:[(0,h.jsx)(ot,{name:"entry",type:e.type,label:e.label,placeholder:e.placeholder,required:e.required,disabled:e.disabled}),(0,h.jsx)(R,{style:{marginTop:12},children:"Validate"})]})})})})}function D2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsxs)(nt,{children:[(0,h.jsx)(Hr,{label:e.label,rows:e.rows,maxLength:e.maxLength,value:n,onChange:l=>a(l.target.value)}),(0,h.jsxs)("output",{children:[n.length," / ",e.maxLength]})]})})})})}function _2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(e.initial);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)(nt,{children:(0,h.jsx)(xn,{label:e.label,options:["Active","Draft","Archived"],value:n,disabled:e.disabled,onChange:l=>a(l.target.value)})}),(0,h.jsx)(nn,{value:n})]})})})}function M2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)(nt,{children:(0,h.jsx)(al,{label:e.label,multiple:e.multiple,maxBytes:e.maxMB*1024*1024,onFiles:l=>a(l.map(i=>i.name).join(", ")),onError:a})}),(0,h.jsx)("output",{children:n||"Up to "+e.maxMB+" MB per file"})]})})})}function R2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(["Small","Medium"]);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsx)(si,{items:n,min:1,max:e.max,addLabel:e.addLabel,onChange:a,renderItem:(l,i,u)=>(0,h.jsx)(ot,{"aria-label":"Size "+(u+1),value:l,onChange:c=>i(c.target.value)})})})})})}function B2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(e.initial);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsx)(nt,{children:(0,h.jsx)(fi,{name:"description",label:e.label,value:n,onChange:a})})})})})}function H2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)([{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}]);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)(Ui,{fields:n,onChange:a,types:["text","select","number",...e.includeDate?["date"]:[]]}),e.preview&&(0,h.jsx)(nt,{style:{marginTop:18},children:(0,h.jsx)(Na,{fields:n})})]})})})}function q2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},n=[{id:"name",type:"text",label:"Product",required:!0},{id:"size",type:"select",label:"Size",options:["S","M","L"]}],[a,l]=(0,Q.useState)("");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsxs)(nt,{onValues:i=>l(JSON.stringify(Object.fromEntries(i))),children:[(0,h.jsx)(Na,{fields:e.includeSize?n:n.slice(0,1)}),(0,h.jsx)(R,{style:{marginTop:14},children:e.button})]}),(0,h.jsx)("output",{children:a})]})})})}function j2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("Overview");return(0,h.jsx)(H,{theme:e.theme,tokens:t,density:e.compact?"Compact":"",brand:e.brand,sidebar:e.navigation?(0,h.jsx)(wa,{active:n,onSelect:a,items:["Overview","Orders"].map(l=>({id:l,label:l}))}):null,navbar:(0,h.jsxs)(Ua,{children:[(0,h.jsx)("b",{children:e.brand})," / ",n]}),children:(0,h.jsx)(xa,{title:n==="Overview"?"Revenue":"Orders",value:n==="Overview"?"$8,420":"240",data:[1,3,2,6,4,9]})})}function L2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("Products");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,h.jsx)(wa,{style:{position:"static",display:"flex",width:"55%",minHeight:240},active:n,onSelect:a,items:[{id:"Home",label:e.brand},{id:"Products",label:"Products",badge:e.showBadge?12:null},{id:"Orders",label:"Orders"}]}),(0,h.jsx)("h2",{children:n})]})})})}function Y2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(0);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(Ua,{children:[(0,h.jsx)("b",{children:e.title}),(0,h.jsxs)(R,{style:{marginLeft:"auto"},onClick:()=>a(n+1),children:[e.action," \xB7 ",n]})]})})})}function G2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(!0);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)(ii,{items:n?[(0,h.jsx)("button",{onClick:()=>a(!1),children:e.parent}),e.current]:[e.parent],separator:e.separator}),!n&&(0,h.jsx)(R,{onClick:()=>a(!0),children:"Open details"})]})})})}function W2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsx)(ui,{items:[{id:"a",label:e.firstTab,content:(0,h.jsx)("p",{children:"Glazed stoneware mug"})},{id:"b",label:e.secondTab,content:(0,h.jsx)("p",{children:"42 units available"})},...e.thirdTab?[{id:"c",label:"Shipping",content:(0,h.jsx)("p",{children:"Dispatch in 2 days"})}]:[]]})})})})}function V2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(0);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(R,{className:e.primary?"primary":"",disabled:e.disabled,onClick:()=>a(n+1),children:e.label}),(0,h.jsxs)("output",{children:[n," items"]})]})})})})}function Q2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{icons:{favorite:()=>(0,h.jsx)("span",{"aria-hidden":"true",style:{fontSize:e.size,color:e.accent},children:{Star:"\u2605",Heart:"\u2665",Diamond:"\u25C6"}[e.symbol]})},theme:e.theme,tokens:t,style:{padding:24,minHeight:0},children:(0,h.jsxs)(J,{children:[(0,h.jsx)(Vt,{name:"favorite"})," Favorites"]})})}function X2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(!0);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:n?(0,h.jsxs)(ci,{children:[e.message,e.dismissible&&(0,h.jsx)(R,{onClick:()=>a(!1),children:"Dismiss"})]}):(0,h.jsx)(R,{onClick:()=>a(!0),children:"Show alert"})})})})}function Z2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(R,{className:"primary",onClick:()=>a(!0),children:"Show notification"}),n&&(0,h.jsx)(ri,{duration:e.duration,onClose:()=>a(!1),children:e.message})]})})})}function K2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(R,{className:"primary",onClick:()=>a(!0),children:"Open drawer"}),(0,h.jsx)(Rr,{open:n,onClose:()=>a(!1),"aria-label":e.title,children:(0,h.jsx)(nt,{className:"drawerform",heading:e.title,description:"2 items \xB7 $48.00",actions:(0,h.jsx)(R,{type:"button",className:"primary",onClick:()=>a(!1),children:e.action}),children:(0,h.jsx)(nn,{value:"Paid"})})})]})})})}function J2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(R,{className:"primary",onClick:()=>a(!0),children:"Open modal"}),(0,h.jsx)(nl,{open:n,onClose:()=>a(!1),"aria-label":e.title,children:(0,h.jsxs)("div",{style:{padding:24},children:[(0,h.jsx)("h2",{children:e.title}),(0,h.jsx)("p",{children:"2 items \xB7 $48.00"}),(0,h.jsx)(R,{onClick:()=>a(!1),children:e.action})]})})]})})})}function F2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(!1),[l,i]=(0,Q.useState)(!1);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(R,{onClick:()=>l?i(!1):a(!0),children:l?"Restore product":"Archive product"}),(0,h.jsx)(oi,{open:n,title:e.title,confirmLabel:e.confirmLabel,cancelLabel:e.cancelLabel,onClose:()=>a(!1),onConfirm:()=>{i(!0),a(!1)},children:"You can restore this item later."})]})})})}function P2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("2028-02-18");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)(yi,{locale:e.locale,value:n,onChange:a,events:e.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]}),(0,h.jsxs)("output",{children:["Selected: ",n]})]})})})}function $2({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)([{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}]);return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:980,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(bi,{items:n,onChange:a,columns:[{id:"a",label:e.firstColumn},...e.inProgress?[{id:"b",label:"In progress"}]:[],{id:"c",label:e.lastColumn}]})})})}function eS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)([{id:"initial",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}]),[l,i]=(0,Q.useState)("");function u(c){for(let r of c.filter(o=>/^image\/(png|jpeg|webp)$/.test(o.type)&&o.size<5e6)){let o=new FileReader;o.onload=()=>a(s=>[...s,{id:crypto.randomUUID(),name:r.name,src:o.result}]),o.readAsDataURL(r)}}return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)("style",{children:".sample input[type=file]{display:block;width:100%;max-width:100%;margin:10px 0}.sample .pk-gallery article{grid-template-columns:minmax(0,1fr)}"}),(0,h.jsx)("p",{children:"PNG, JPEG or WebP under 5 MB"}),(0,h.jsx)(Si,{items:n,onUpload:e.allowUpload?u:void 0,onRemove:e.allowRemove?c=>{a(n.filter(r=>r!==c)),i("")}:void 0,onSelect:c=>i(c.name)}),(0,h.jsx)("output",{children:l})]})})})}function tS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsx)(wi,{brand:e.brand,caption:e.caption,mark:e.mark})})})})}function nS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsx)(qr,{alt:e.alt,aspectRatio:e.ratio,fit:e.fit,src:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='140'%3E%3Crect width='180' height='140' rx='16' fill='%23edf2ff'/%3E%3Cpath d='M55 37h60v52a21 21 0 0 1-21 21H76a21 21 0 0 1-21-21z' fill='%235b66d6'/%3E%3Cpath d='M115 50h8a15 15 0 0 1 0 30h-8' fill='none' stroke='%235b66d6' stroke-width='9'/%3E%3C/svg%3E",style:{width:"min(100%,260px)"}})})})})}function aS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)("h2",{children:"Revenue"}),(0,h.jsx)(jr,{value:e.value,currency:e.currency,locale:e.locale,compact:e.compact,style:{fontSize:32,fontWeight:700}})]})})})}function lS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(Lr,{value:e.value,tone:e.tone==="auto"?void 0:e.tone}),(0,h.jsx)("span",{children:"Order #1042"})]})})})})}function iS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsx)(J,{children:(0,h.jsx)(Yr,{value:e.value,label:e.label,icon:e.showIcon?"\u25F7":void 0,onChange:()=>{},options:[{value:"7",label:"Last 7 days"},{value:"14",label:"Last 14 days"},{value:"30",label:"Last 30 days"}]})})})})}function uS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)(Gr,{count:e.count,actions:[{label:"Export selected",tone:"primary",run:()=>a("Export queued")},...e.showArchive?[{label:"Archive",run:()=>a("Archive queued")}]:[]],onClear:()=>a("Selection cleared")}),(0,h.jsx)("output",{children:n})]})})})}function cS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},n=[{id:301,name:"Alpine jacket",status:"Active",price:148},{id:302,name:"Field notebook",status:"Draft",price:18},{id:303,name:"Canvas tote",status:"Active",price:42},{id:304,name:"Trail mug",status:"Draft",price:24},{id:305,name:"Day pack",status:"Active",price:89}];return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)(Qr,{rows:n.slice(0,e.rowCount),columns:[{key:"name",label:"Product"},{key:"price",label:"Price",value:a=>"$"+a.price},{key:"status",label:"Status"}],filename:e.filename,label:e.label}),(0,h.jsx)("p",{children:"Exports the selected sample rows only."})]})})})}function rS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(!1),[l,i]=(0,Q.useState)("");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(R,{className:"primary",onClick:()=>a(!0),children:"Open quick search"}),l&&(0,h.jsxs)("p",{children:["Selected: ",l]}),(0,h.jsx)(Wr,{open:n,title:e.title,placeholder:e.placeholder,onClose:()=>a(!1),onSelect:u=>i(u.label),items:[{id:"orders",label:"Orders",description:e.showDescription?"Review recent sales":void 0,group:"Commerce",keywords:"sales payments"},{id:"products",label:"Products",description:e.showDescription?"Manage catalog and stock":void 0,group:"Commerce",keywords:"inventory sku"},{id:"customers",label:"Customers",group:"People"}]})]})})})}function oS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("");return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(Iu,{brand:e.brand,title:e.title,description:e.description?"Authentication is handled by your application backend.":void 0,onSubmit:async({username:l})=>{await new Promise(i=>setTimeout(i,180)),a("Local callback received for "+l)}}),(0,h.jsx)("output",{children:n})]})})})}function sS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)("");return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(Vr,{brand:e.brand,theme:e.theme,tokens:t,title:e.title,rememberLabel:e.showRemember?"Remember me":void 0,onForgotPassword:e.showForgot?()=>a("Password recovery is handled by your application."):void 0,onSubmit:async({username:l})=>{await new Promise(i=>setTimeout(i,180)),a("Local sign-in callback received for "+l)}}),(0,h.jsx)("output",{children:n})]})}function fS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"};function n(){let a=je();return(0,h.jsxs)(J,{children:[(0,h.jsx)("h2",{children:a.brand}),e.showTheme&&(0,h.jsxs)("p",{children:["Theme: ",a.theme]})]})}return(0,h.jsx)(H,{brand:e.brand,theme:e.theme,tokens:t,style:{minHeight:0,padding:20},children:(0,h.jsx)(n,{})})}function dS({p:e}){let t={accent:e.accent,link:e.accent,radius:e.radius+"px"},[n,a]=(0,Q.useState)(!1),l="data:application/json,"+encodeURIComponent(e.simulateError?"bad json":JSON.stringify({name:"Trail mug",price:24})),{data:i,loading:u,error:c,refresh:r}=hi(n?null:l,{delay:e.delay});return(0,h.jsx)(H,{className:"sample",theme:e.theme,tokens:t,style:{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"},children:(0,h.jsx)("div",{style:{minWidth:0,width:"100%",maxWidth:560,margin:"auto",overflowWrap:"anywhere"},children:(0,h.jsxs)(J,{children:[(0,h.jsx)("p",{"aria-live":"polite",children:n?"Paused":u?"Loading\u2026":c?"Could not load product":i?.name+" \xB7 $"+i?.price}),(0,h.jsxs)("div",{className:"pk-row",children:[(0,h.jsx)(R,{onClick:r,children:"Refresh"}),(0,h.jsx)(R,{onClick:()=>a(!n),children:n?"Resume":"Pause"})]})]})})})}var mS={Table:y2,Pagination:b2,RelationshipManager:S2,VirtualList:U2,Avatar:w2,Badge:x2,Dashboard:A2,Card:T2,Widget:N2,StatCard:C2,Chart:E2,DonutChart:z2,Spark:O2,Form:k2,TextInput:I2,TextArea:D2,Select:_2,FileUpload:M2,Repeater:R2,RichTextEditor:B2,FormBuilder:H2,SchemaFields:q2,AdminPanel:j2,Sidebar:L2,Navbar:Y2,Breadcrumbs:G2,Tabs:W2,Button:V2,Icon:Q2,Alert:X2,Notification:Z2,Drawer:K2,Modal:J2,Confirmation:F2,Calendar:P2,Kanban:$2,MediaManager:eS,StoreBrand:tS,ProductImage:nS,Money:aS,StatusBadge:lS,PeriodSelector:iS,SelectionToolbar:uS,CsvExportButton:cS,CommandPalette:rS,SignInPanel:oS,AdminLoginPage:sS,usePanel:fS,useResource:dS},Eu=[{name:"Table",group:"Data display",info:"Search, sort and select products. Switch to phone preview to see labeled rows, then turn off Stacked to compare the compact table.",controls:{stacked:!0,pageSize:[3,2,5],searchable:!0,sortable:!0,filters:!0,bulkActions:!0},source:`import React, { useState } from "react";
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
`},{name:"RelationshipManager",group:"Data display",info:"Manage related order items with separate attach, create, edit and detach callbacks. Search and paging changes stay in the query state.",controls:{pageSize:[2,1,3],allowAttach:!0,allowCreate:!0,allowDetach:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [items, setItems] = useState([
    { id: 1, name: "Notebook", quantity: 2 },
    { id: 2, name: "Pencil set", quantity: 1 },
    { id: 3, name: "Canvas tote", quantity: 1 },
  ]);
  const [query, setQuery] = useState({
    search: "",
    filters: {},
    sort: null,
    page: 0,
    pageSize: p.pageSize,
  });
  const [message, setMessage] = useState("");
  const matched = items.filter((item) =>
    item.name.toLowerCase().includes(query.search.toLowerCase()),
  );
  const ordered = query.sort
    ? [...matched].sort(
        (a, b) =>
          String(a[query.sort.field]).localeCompare(
            String(b[query.sort.field]),
            undefined,
            { numeric: true },
          ) * (query.sort.order === "asc" ? 1 : -1),
      )
    : matched;
  const pageRows = ordered.slice(
    query.page * query.pageSize,
    (query.page + 1) * query.pageSize,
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
        <UI.RelationshipManager
          title="Items \xB7 Order #1042"
          rows={pageRows}
          columns={[
            { key: "name", label: "Item" },
            { key: "quantity", label: "Quantity" },
          ]}
          total={matched.length}
          page={query.page}
          pageSize={query.pageSize}
          onQueryChange={setQuery}
          onAttach={
            p.allowAttach
              ? () => setMessage("Choose an existing product to attach.")
              : undefined
          }
          onCreate={
            p.allowCreate
              ? () =>
                  setItems((old) => [
                    ...old,
                    { id: Date.now(), name: "New item", quantity: 1 },
                  ])
              : undefined
          }
          onEdit={(item) => setMessage("Edit " + item.name)}
          onDetach={
            p.allowDetach
              ? (item) =>
                  setItems((old) => old.filter((row) => row.id !== item.id))
              : undefined
          }
        />
        {message && <p role="status">{message}</p>}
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
`},{name:"StoreBrand",group:"Commerce UI",info:"Show a compact store mark, brand name and optional workspace caption.",controls:{brand:"Orbit Supply",caption:"Commerce workspace",mark:"\u25C7"},source:`import React, { useState } from "react";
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
          <UI.StoreBrand brand={p.brand} caption={p.caption} mark={p.mark} />
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"ProductImage",group:"Commerce UI",info:"Display a product photo with a safe fallback when the image is missing or unavailable.",controls:{alt:"Blue ceramic mug",ratio:["1 / 1","4 / 3","3 / 2"],fit:["cover","contain"]},source:`import React, { useState } from "react";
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
          <UI.ProductImage
            alt={p.alt}
            aspectRatio={p.ratio}
            fit={p.fit}
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='140'%3E%3Crect width='180' height='140' rx='16' fill='%23edf2ff'/%3E%3Cpath d='M55 37h60v52a21 21 0 0 1-21 21H76a21 21 0 0 1-21-21z' fill='%235b66d6'/%3E%3Cpath d='M115 50h8a15 15 0 0 1 0 30h-8' fill='none' stroke='%235b66d6' stroke-width='9'/%3E%3C/svg%3E"
            style={{ width: "min(100%,260px)" }}
          />
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"Money",group:"Commerce UI",info:"Format an amount with locale-aware currency placement and optional compact notation.",controls:{value:[24580,49.95,12e5],currency:["USD","EUR","INR"],locale:["en-US","de-DE","en-IN"],compact:!1},source:`import React, { useState } from "react";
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
          <h2>Revenue</h2>
          <UI.Money
            value={p.value}
            currency={p.currency}
            locale={p.locale}
            compact={p.compact}
            style={{ fontSize: 32, fontWeight: 700 }}
          />
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"StatusBadge",group:"Commerce UI",info:"Use familiar commerce status colors or override the inferred tone.",controls:{value:["In stock","Pending","Shipped","Refunded"],tone:["auto","success","warning","danger","neutral"]},source:`import React, { useState } from "react";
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
          <div className="pk-row">
            <UI.StatusBadge
              value={p.value}
              tone={p.tone === "auto" ? undefined : p.tone}
            />
            <span>Order #1042</span>
          </div>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"PeriodSelector",group:"Commerce UI",info:"Offer a compact accessible reporting-period control with custom options.",controls:{value:["30","7","14"],label:"Reporting period",showIcon:!0},source:`import React, { useState } from "react";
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
          <UI.PeriodSelector
            value={p.value}
            label={p.label}
            icon={p.showIcon ? "\u25F7" : undefined}
            onChange={() => {}}
            options={[
              { value: "7", label: "Last 7 days" },
              { value: "14", label: "Last 14 days" },
              { value: "30", label: "Last 30 days" },
            ]}
          />
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"SelectionToolbar",group:"Commerce UI",info:"Place bulk actions beside a selected-row count and a clear-selection control.",controls:{count:[3,1,12],showArchive:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [message, set] = useState("");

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
          <UI.SelectionToolbar
            count={p.count}
            actions={[
              {
                label: "Export selected",
                tone: "primary",
                run: () => set("Export queued"),
              },
              ...(p.showArchive
                ? [{ label: "Archive", run: () => set("Archive queued") }]
                : []),
            ]}
            onClear={() => set("Selection cleared")}
          />
          <output>{message}</output>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"CsvExportButton",group:"Commerce UI",info:"Export visible rows in the browser with spreadsheet-safe cell escaping.",controls:{filename:"products",label:"Export products",rowCount:[3,1,5]},source:`import React, { useState } from "react";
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
          <UI.CsvExportButton
            rows={rows.slice(0, p.rowCount)}
            columns={[
              { key: "name", label: "Product" },
              { key: "price", label: "Price", value: (r) => "$" + r.price },
              { key: "status", label: "Status" },
            ]}
            filename={p.filename}
            label={p.label}
          />
          <p>Exports the selected sample rows only.</p>
        </UI.Widget>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"CommandPalette",group:"Commerce UI",info:"Search quick links and commands with arrow keys and Enter.",controls:{title:"Quick search",placeholder:"Search store\u2026",showDescription:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [open, set] = useState(false);
  const [selected, choose] = useState("");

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
            Open quick search
          </UI.Button>
          {selected && <p>Selected: {selected}</p>}
          <UI.CommandPalette
            open={open}
            title={p.title}
            placeholder={p.placeholder}
            onClose={() => set(false)}
            onSelect={(item) => choose(item.label)}
            items={[
              {
                id: "orders",
                label: "Orders",
                description: p.showDescription
                  ? "Review recent sales"
                  : undefined,
                group: "Commerce",
                keywords: "sales payments",
              },
              {
                id: "products",
                label: "Products",
                description: p.showDescription
                  ? "Manage catalog and stock"
                  : undefined,
                group: "Commerce",
                keywords: "inventory sku",
              },
              { id: "customers", label: "Customers", group: "People" },
            ]}
          />
        </>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"SignInPanel",group:"Commerce UI",info:"Compose an accessible pending-aware sign-in screen. This preview uses a local callback and sends no credentials.",controls:{brand:"Orbit Supply",title:"Sign in to your store",description:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [message, set] = useState("");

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
          <UI.SignInPanel
            brand={p.brand}
            title={p.title}
            description={
              p.description
                ? "Authentication is handled by your application backend."
                : undefined
            }
            onSubmit={async ({ username }) => {
              await new Promise((resolve) => setTimeout(resolve, 180));
              set("Local callback received for " + username);
            }}
          />
          <output>{message}</output>
        </>
      </div>
    </UI.AdminPanel>
  );
}
`},{name:"AdminLoginPage",group:"Commerce UI",info:"Show a complete responsive admin sign-in page with customizable branding and async form states.",controls:{brand:"Orbit Supply",title:"Sign in to your account",showRemember:!0,showForgot:!0},source:`import React, { useState } from "react";
import * as UI from "@panelkiit/react";
import "@panelkiit/react/styles.css";

export default function App() {
  const p = __OPTIONS__;
  const tokens = { accent: p.accent, link: p.accent, radius: p.radius + "px" };

  const [message, set] = useState("");

  return (
    <>
      <UI.AdminLoginPage
        brand={p.brand}
        theme={p.theme}
        tokens={tokens}
        title={p.title}
        rememberLabel={p.showRemember ? "Remember me" : undefined}
        onForgotPassword={
          p.showForgot
            ? () => set("Password recovery is handled by your application.")
            : undefined
        }
        onSubmit={async ({ username }) => {
          await new Promise((resolve) => setTimeout(resolve, 180));
          set("Local sign-in callback received for " + username);
        }}
      />
      <output>{message}</output>
    </>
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
`}],M=e=>document.getElementById(e),pS={"Data display":"Table2",Dashboards:"LayoutDashboard","Layout and navigation":"Layers",Feedback:"Zap",Forms:"FileText",Tools:"Blocks","Commerce UI":"Package",Hooks:"Braces"},Ot="react",lg={react:{label:"React",file:"App.jsx",install:"npm install --install-links ./panelkit/sdk/react",heading:"Install from the PanelKit source folder",note:"In a React 18+ project, first run git clone --depth 1 https://github.com/roshansu/panelkit.git then run the install command above. The npm release predates these layouts."},java:{label:"Spring Boot",file:"Demo.java",install:Qf,heading:"Add to pom.xml \u2192 dependencies",note:"Use JDK 17. For RelationshipManager, build the checkout with mvn -f sdk/java/pom.xml install using an isolated Maven repository and change the sample dependency to 2.2.0 there. Run mvn spring-boot:run and open http://localhost:8080."},dotnet:{label:"ASP.NET Core",file:"Program.cs",install:"dotnet add package PanelKit --version 1.9.0",heading:"Install in a .NET 8 web project",note:"Use .NET 8. For RelationshipManager, remove the package reference and run dotnet add reference /path/to/panelkit/sdk/dotnet/PanelKit.csproj. Run dotnet run --urls http://localhost:5080."}},td=()=>Ot==="react"?"":"/"+Ot;function ig(){let e=lg[Ot];M("install").textContent=e.install,M("setupLabel").textContent=e.heading,M("fileName").textContent=e.file,M("save").download=e.file,M("runNote").textContent=e.note,M("bundle").hidden=Ot==="react",M("guide").href=Ot==="react"?"./#react/javascript":"./#nativeui/"+Ot,M("sdkName").textContent=e.label,M("sdkName").href=M("guide").href;for(let t of document.querySelectorAll("[data-lang]"))t.setAttribute("aria-pressed",String(t.dataset.lang===Ot))}M("bundle").onclick=()=>{let e=Ot==="java"?{"pom.xml":Bv,[qv]:ni,"src/main/resources/application.properties":`server.address=127.0.0.1
`}:{"Playground.csproj":Hv,"Program.cs":ni},t=ng(Object.fromEntries(Object.entries(e).map(([a,l])=>[a,br(l)]))),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([t],{type:"application/zip"})),n.download="PanelKit-"+gt.name+"-"+Ot+".zip",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)};for(let e of document.querySelectorAll("[data-lang]"))e.onclick=()=>{Ot=e.dataset.lang,history.replaceState(null,"","#"+gt.name+td()),ig(),nd(),sg(),Ar()};var Ur=Eu.map(e=>e.name),gt,Sn,xr,hS=0,ni,wr,$a=!1;try{$a=localStorage.getItem("pkDocsTheme")==="dark"}catch{}function ug(){document.documentElement.classList.toggle("dark",$a),M("theme").innerHTML=$a?icons.Sun:icons.Moon}ug();M("theme").onclick=()=>{$a=!$a,ug();try{localStorage.setItem("pkDocsTheme",$a?"dark":"light")}catch{}};for(let e of document.querySelectorAll("[data-icon]"))e.innerHTML=icons[e.dataset.icon];function nd(){let e=M("find").value.trim().toLowerCase().replace(/\s/g,""),t="",n="";for(let a of Eu)[a.name,a.group,a.info].join(" ").toLowerCase().replace(/\s/g,"").includes(e)&&(a.group!==t&&(t=a.group,n+="<strong>"+t+"</strong>"),n+='<a href="#'+a.name+td()+'" '+(a===gt?'aria-current="page"':"")+">"+icons[pS[t]]+a.name+"</a>");M("entries").innerHTML=n||"<p>No results</p>"}/Mac|iPhone|iPad/.test(navigator.platform)&&(document.querySelector("kbd").textContent="\u2318 K");M("find").oninput=nd;M("jump").onclick=()=>{M("code").scrollIntoView(),M("codeBox").focus({preventScroll:!0})};M("menu").onclick=()=>M("nav").classList.toggle("open");document.addEventListener("click",e=>{(!e.target.closest("#nav,#menu")||e.target.closest("#entries a"))&&M("nav").classList.remove("open")});document.addEventListener("keydown",e=>{e.key==="Escape"&&M("nav").classList.remove("open"),(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"&&(e.preventDefault(),M("nav").classList.add("open"),M("find").focus(),M("find").select()),e.key==="Enter"&&e.target===M("find")&&M("entries").querySelector("a")?.click()});var zu=M("canvas");function vS(e){let t=e.split(/("(?:[^"\\]|\\.)*"|\b(?:import|from|const|export|default|function|return|false|true|new)\b|\b[A-Z]\w*\b)/g),n=document.createDocumentFragment();t.forEach((a,l)=>{if(l%2){let i=document.createElement("span");i.className=a.startsWith('"')?"str":/^[A-Z]/.test(a)?"type":"key",i.textContent=a,n.append(i)}else n.append(document.createTextNode(a))}),M("jsx").replaceChildren(n)}function Ar(){let e=JSON.stringify(Sn,null,2).replaceAll(`
`,`
  `),t=Ot==="react"?null:Rv(gt.name,Sn);ni=t?jv(Ot,t):gt.source.replace("__OPTIONS__",()=>e),vS(ni),wr&&URL.revokeObjectURL(wr),wr=URL.createObjectURL(new Blob([ni],{type:"text/plain"})),M("save").href=wr,M("copyLabel").textContent="Copy code",zu.style.background=Sn.theme==="dark"?"#10121a":"#f7f8fc",xr&&xr.render(Q.default.createElement(t?Mv:mS[gt.name],{nodes:t,p:{...Sn},key:++hS}))}function gS(e,t){let n=document.createElement("label"),a=e==="maxMB"?"Max MB":e.replace(/[A-Z]/g,u=>" "+u.toLowerCase()).replace(/^./,u=>u.toUpperCase());n.textContent=a;let l=Array.isArray(t),i=document.createElement(l?"select":"input");if(i.name=e,l){for(let u of t)i.add(new Option(String(u),u));i.value=Sn[e]}else typeof t=="boolean"?(i.type="checkbox",i.checked=Sn[e]):(i.type=e==="accent"?"color":"text",i.value=Sn[e],i.maxLength=80);return i.oninput=()=>{Sn[e]=i.type==="checkbox"?i.checked:l?t[i.selectedIndex]:i.value,Ar()},n.append(i),n}function cg(){let e={...gt.controls,theme:["light","dark"],accent:"#635bff",radius:[15,0,8,24]};Sn=Object.fromEntries(Object.entries(e).map(([t,n])=>[t,Array.isArray(n)?n[0]:n])),$a&&(Sn.theme="dark"),M("fields").replaceChildren(...Object.entries(e).map(([t,n])=>gS(t,n))),Ar()}function rg(){let[e,t]=location.hash.slice(1).split("/");Ot=Object.hasOwn(lg,t)?t:"react",ig(),gt=Eu.find(a=>a.name===e)||Eu[0],M("find").value="",nd(),M("nav").classList.remove("open");let n=M("entries").querySelector("[aria-current]");n&&n.scrollIntoView({block:"nearest"}),M("name").textContent=gt.name,M("category").textContent=gt.group,M("intro").textContent=gt.info,zu.title=gt.name+" live preview",document.title=gt.name+" \xB7 PanelKit UI",sg(),M("stage").classList.remove("phone"),M("device").setAttribute("aria-pressed","false"),M("deviceText").textContent="Mobile",M("codeBox").scrollTo(0,0),cg(),window.scrollTo(0,0)}function yS(){let e=zu.contentDocument;!e||!e.getElementById("mount")||xr||(xr=(0,ag.createRoot)(e.getElementById("mount")),Ar())}M("reset").onclick=cg;M("device").onclick=()=>{let e=M("stage").classList.toggle("phone");M("device").setAttribute("aria-pressed",String(e)),M("deviceText").textContent=e?"Full width":"Mobile"};M("expand").onclick=()=>{let e=M("workbench").classList.toggle("wide");M("expand").setAttribute("aria-pressed",String(e)),M("expand").title=e?"Restore controls":"Expand preview"};function og(e,t,n,a){M(e).onclick=async()=>{try{await navigator.clipboard.writeText(t()),M(a).textContent="Copied"}catch{let l=document.createRange();l.selectNodeContents(M(n));let i=window.getSelection();i.removeAllRanges(),i.addRange(l),M(a).textContent="Ctrl/Cmd+C"}setTimeout(()=>M(a).textContent=e==="copy"?"Copy code":"Copy",1600)}}og("copy",()=>ni,"jsx","copyLabel");og("copyInstall",()=>M("install").textContent,"install","installLabel");window.addEventListener("hashchange",rg);rg();zu.onload=yS;zu.srcdoc='<!doctype html><html lang="en"><head><link rel="stylesheet" href="preview.css?v=2.0.2"><style>body{margin:0} ::-webkit-scrollbar{width:7px;height:7px}::-webkit-scrollbar-thumb{background:#959aad66;border-radius:8px}</style></head><body><div id="mount"></div></body></html>';function sg(){let e=Ur.indexOf(gt.name);for(let[t,n]of[["prev",-1],["next",1]]){let a=Ur[(e+n+Ur.length)%Ur.length];M(t).href="#"+a+td(),M(t).textContent=(n<0?"\u2190 ":"")+a+(n>0?" \u2192":"")}M("position").textContent=e+1+" / "+Eu.length}})();
