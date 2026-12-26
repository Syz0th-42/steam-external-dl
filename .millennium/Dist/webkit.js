"use strict";(()=>{var Zf=Object.create;var wd=Object.defineProperty;var Jf=Object.getOwnPropertyDescriptor;var Xf=Object.getOwnPropertyNames;var em=Object.getPrototypeOf,tm=Object.prototype.hasOwnProperty;var Xt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var nm=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Xf(t))!tm.call(e,o)&&o!==n&&wd(e,o,{get:()=>t[o],enumerable:!(r=Jf(t,o))||r.enumerable});return e};var Hn=(e,t,n)=>(n=e!=null?Zf(em(e)):{},nm(t||!e||!e.__esModule?wd(n,"default",{value:e,enumerable:!0}):n,e));var Pd=Xt(Q=>{"use strict";var Wr=Symbol.for("react.element"),rm=Symbol.for("react.portal"),om=Symbol.for("react.fragment"),am=Symbol.for("react.strict_mode"),im=Symbol.for("react.profiler"),lm=Symbol.for("react.provider"),sm=Symbol.for("react.context"),dm=Symbol.for("react.forward_ref"),um=Symbol.for("react.suspense"),cm=Symbol.for("react.memo"),pm=Symbol.for("react.lazy"),xd=Symbol.iterator;function fm(e){return e===null||typeof e!="object"?null:(e=xd&&e[xd]||e["@@iterator"],typeof e=="function"?e:null)}var Cd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ed=Object.assign,Nd={};function dr(e,t,n){this.props=e,this.context=t,this.refs=Nd,this.updater=n||Cd}dr.prototype.isReactComponent={};dr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};dr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Dd(){}Dd.prototype=dr.prototype;function Mi(e,t,n){this.props=e,this.context=t,this.refs=Nd,this.updater=n||Cd}var Ti=Mi.prototype=new Dd;Ti.constructor=Mi;Ed(Ti,dr.prototype);Ti.isPureReactComponent=!0;var kd=Array.isArray,Md=Object.prototype.hasOwnProperty,Li={current:null},Td={key:!0,ref:!0,__self:!0,__source:!0};function Ld(e,t,n){var r,o={},a=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(a=""+t.key),t)Md.call(t,r)&&!Td.hasOwnProperty(r)&&(o[r]=t[r]);var l=arguments.length-2;if(l===1)o.children=n;else if(1<l){for(var s=Array(l),p=0;p<l;p++)s[p]=arguments[p+2];o.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)o[r]===void 0&&(o[r]=l[r]);return{$$typeof:Wr,type:e,key:a,ref:i,props:o,_owner:Li.current}}function mm(e,t){return{$$typeof:Wr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ai(e){return typeof e=="object"&&e!==null&&e.$$typeof===Wr}function gm(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Sd=/\/+/g;function Di(e,t){return typeof e=="object"&&e!==null&&e.key!=null?gm(""+e.key):t.toString(36)}function Go(e,t,n,r,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Wr:case rm:i=!0}}if(i)return i=e,o=o(i),e=r===""?"."+Di(i,0):r,kd(o)?(n="",e!=null&&(n=e.replace(Sd,"$&/")+"/"),Go(o,t,n,"",function(p){return p})):o!=null&&(Ai(o)&&(o=mm(o,n+(!o.key||i&&i.key===o.key?"":(""+o.key).replace(Sd,"$&/")+"/")+e)),t.push(o)),1;if(i=0,r=r===""?".":r+":",kd(e))for(var l=0;l<e.length;l++){a=e[l];var s=r+Di(a,l);i+=Go(a,t,n,s,o)}else if(s=fm(e),typeof s=="function")for(e=s.call(e),l=0;!(a=e.next()).done;)a=a.value,s=r+Di(a,l++),i+=Go(a,t,n,s,o);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Ko(e,t,n){if(e==null)return e;var r=[],o=0;return Go(e,r,"","",function(a){return t.call(n,a,o++)}),r}function hm(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var et={current:null},Qo={transition:null},vm={ReactCurrentDispatcher:et,ReactCurrentBatchConfig:Qo,ReactCurrentOwner:Li};function Ad(){throw Error("act(...) is not supported in production builds of React.")}Q.Children={map:Ko,forEach:function(e,t,n){Ko(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ko(e,function(){t++}),t},toArray:function(e){return Ko(e,function(t){return t})||[]},only:function(e){if(!Ai(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Q.Component=dr;Q.Fragment=om;Q.Profiler=im;Q.PureComponent=Mi;Q.StrictMode=am;Q.Suspense=um;Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vm;Q.act=Ad;Q.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Ed({},e.props),o=e.key,a=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,i=Li.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)Md.call(t,s)&&!Td.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var p=0;p<s;p++)l[p]=arguments[p+2];r.children=l}return{$$typeof:Wr,type:e.type,key:o,ref:a,props:r,_owner:i}};Q.createContext=function(e){return e={$$typeof:sm,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:lm,_context:e},e.Consumer=e};Q.createElement=Ld;Q.createFactory=function(e){var t=Ld.bind(null,e);return t.type=e,t};Q.createRef=function(){return{current:null}};Q.forwardRef=function(e){return{$$typeof:dm,render:e}};Q.isValidElement=Ai;Q.lazy=function(e){return{$$typeof:pm,_payload:{_status:-1,_result:e},_init:hm}};Q.memo=function(e,t){return{$$typeof:cm,type:e,compare:t===void 0?null:t}};Q.startTransition=function(e){var t=Qo.transition;Qo.transition={};try{e()}finally{Qo.transition=t}};Q.unstable_act=Ad;Q.useCallback=function(e,t){return et.current.useCallback(e,t)};Q.useContext=function(e){return et.current.useContext(e)};Q.useDebugValue=function(){};Q.useDeferredValue=function(e){return et.current.useDeferredValue(e)};Q.useEffect=function(e,t){return et.current.useEffect(e,t)};Q.useId=function(){return et.current.useId()};Q.useImperativeHandle=function(e,t,n){return et.current.useImperativeHandle(e,t,n)};Q.useInsertionEffect=function(e,t){return et.current.useInsertionEffect(e,t)};Q.useLayoutEffect=function(e,t){return et.current.useLayoutEffect(e,t)};Q.useMemo=function(e,t){return et.current.useMemo(e,t)};Q.useReducer=function(e,t,n){return et.current.useReducer(e,t,n)};Q.useRef=function(e){return et.current.useRef(e)};Q.useState=function(e){return et.current.useState(e)};Q.useSyncExternalStore=function(e,t,n){return et.current.useSyncExternalStore(e,t,n)};Q.useTransition=function(){return et.current.useTransition()};Q.version="18.3.1"});var Kr=Xt((B0,zd)=>{"use strict";zd.exports=Pd()});var Vd=Xt(se=>{"use strict";function Bi(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<Yo(o,t))e[r]=t,e[n]=o,n=r;else break e}}function Bt(e){return e.length===0?null:e[0]}function Jo(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,a=o>>>1;r<a;){var i=2*(r+1)-1,l=e[i],s=i+1,p=e[s];if(0>Yo(l,n))s<o&&0>Yo(p,l)?(e[r]=p,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<o&&0>Yo(p,n))e[r]=p,e[s]=n,r=s;else break e}}return t}function Yo(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Rd=performance,se.unstable_now=function(){return Rd.now()}):(Pi=Date,Bd=Pi.now(),se.unstable_now=function(){return Pi.now()-Bd});var Rd,Pi,Bd,Wt=[],mn=[],ym=1,kt=null,Ke=3,Xo=!1,Un=!1,Qr=!1,Fd=typeof setTimeout=="function"?setTimeout:null,Od=typeof clearTimeout=="function"?clearTimeout:null,Id=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ii(e){for(var t=Bt(mn);t!==null;){if(t.callback===null)Jo(mn);else if(t.startTime<=e)Jo(mn),t.sortIndex=t.expirationTime,Bi(Wt,t);else break;t=Bt(mn)}}function $i(e){if(Qr=!1,Ii(e),!Un)if(Bt(Wt)!==null)Un=!0,Oi(Fi);else{var t=Bt(mn);t!==null&&Hi($i,t.startTime-e)}}function Fi(e,t){Un=!1,Qr&&(Qr=!1,Od(Yr),Yr=-1),Xo=!0;var n=Ke;try{for(Ii(t),kt=Bt(Wt);kt!==null&&(!(kt.expirationTime>t)||e&&!jd());){var r=kt.callback;if(typeof r=="function"){kt.callback=null,Ke=kt.priorityLevel;var o=r(kt.expirationTime<=t);t=se.unstable_now(),typeof o=="function"?kt.callback=o:kt===Bt(Wt)&&Jo(Wt),Ii(t)}else Jo(Wt);kt=Bt(Wt)}if(kt!==null)var a=!0;else{var i=Bt(mn);i!==null&&Hi($i,i.startTime-t),a=!1}return a}finally{kt=null,Ke=n,Xo=!1}}var ea=!1,Zo=null,Yr=-1,Hd=5,Ud=-1;function jd(){return!(se.unstable_now()-Ud<Hd)}function zi(){if(Zo!==null){var e=se.unstable_now();Ud=e;var t=!0;try{t=Zo(!0,e)}finally{t?Gr():(ea=!1,Zo=null)}}else ea=!1}var Gr;typeof Id=="function"?Gr=function(){Id(zi)}:typeof MessageChannel<"u"?(Ri=new MessageChannel,$d=Ri.port2,Ri.port1.onmessage=zi,Gr=function(){$d.postMessage(null)}):Gr=function(){Fd(zi,0)};var Ri,$d;function Oi(e){Zo=e,ea||(ea=!0,Gr())}function Hi(e,t){Yr=Fd(function(){e(se.unstable_now())},t)}se.unstable_IdlePriority=5;se.unstable_ImmediatePriority=1;se.unstable_LowPriority=4;se.unstable_NormalPriority=3;se.unstable_Profiling=null;se.unstable_UserBlockingPriority=2;se.unstable_cancelCallback=function(e){e.callback=null};se.unstable_continueExecution=function(){Un||Xo||(Un=!0,Oi(Fi))};se.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Hd=0<e?Math.floor(1e3/e):5};se.unstable_getCurrentPriorityLevel=function(){return Ke};se.unstable_getFirstCallbackNode=function(){return Bt(Wt)};se.unstable_next=function(e){switch(Ke){case 1:case 2:case 3:var t=3;break;default:t=Ke}var n=Ke;Ke=t;try{return e()}finally{Ke=n}};se.unstable_pauseExecution=function(){};se.unstable_requestPaint=function(){};se.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Ke;Ke=e;try{return t()}finally{Ke=n}};se.unstable_scheduleCallback=function(e,t,n){var r=se.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:ym++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,Bi(mn,e),Bt(Wt)===null&&e===Bt(mn)&&(Qr?(Od(Yr),Yr=-1):Qr=!0,Hi($i,n-r))):(e.sortIndex=o,Bi(Wt,e),Un||Xo||(Un=!0,Oi(Fi))),e};se.unstable_shouldYield=jd;se.unstable_wrapCallback=function(e){var t=Ke;return function(){var n=Ke;Ke=t;try{return e.apply(this,arguments)}finally{Ke=n}}}});var Wd=Xt(($0,qd)=>{"use strict";qd.exports=Vd()});var Yp=Xt(bt=>{"use strict";var _m=Kr(),yt=Wd();function E(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Xu=new Set,_o={};function tr(e,t){Tr(e,t),Tr(e+"Capture",t)}function Tr(e,t){for(_o[e]=t,e=0;e<t.length;e++)Xu.add(t[e])}var an=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ul=Object.prototype.hasOwnProperty,bm=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Kd={},Gd={};function wm(e){return ul.call(Gd,e)?!0:ul.call(Kd,e)?!1:bm.test(e)?Gd[e]=!0:(Kd[e]=!0,!1)}function xm(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function km(e,t,n,r){if(t===null||typeof t>"u"||xm(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function rt(e,t,n,r,o,a,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=i}var Ue={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ue[e]=new rt(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ue[t]=new rt(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ue[e]=new rt(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ue[e]=new rt(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ue[e]=new rt(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ue[e]=new rt(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ue[e]=new rt(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ue[e]=new rt(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ue[e]=new rt(e,5,!1,e.toLowerCase(),null,!1,!1)});var ns=/[\-:]([a-z])/g;function rs(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ns,rs);Ue[t]=new rt(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ns,rs);Ue[t]=new rt(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ns,rs);Ue[t]=new rt(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ue[e]=new rt(e,1,!1,e.toLowerCase(),null,!1,!1)});Ue.xlinkHref=new rt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ue[e]=new rt(e,1,!1,e.toLowerCase(),null,!0,!0)});function os(e,t,n,r){var o=Ue.hasOwnProperty(t)?Ue[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(km(t,n,o,r)&&(n=null),r||o===null?wm(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var un=_m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ta=Symbol.for("react.element"),pr=Symbol.for("react.portal"),fr=Symbol.for("react.fragment"),as=Symbol.for("react.strict_mode"),cl=Symbol.for("react.profiler"),ec=Symbol.for("react.provider"),tc=Symbol.for("react.context"),is=Symbol.for("react.forward_ref"),pl=Symbol.for("react.suspense"),fl=Symbol.for("react.suspense_list"),ls=Symbol.for("react.memo"),hn=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var nc=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Qd=Symbol.iterator;function Zr(e){return e===null||typeof e!="object"?null:(e=Qd&&e[Qd]||e["@@iterator"],typeof e=="function"?e:null)}var _e=Object.assign,Ui;function ao(e){if(Ui===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ui=t&&t[1]||""}return`
`+Ui+e}var ji=!1;function Vi(e,t){if(!e||ji)return"";ji=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var r=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){r=p}e.call(t.prototype)}else{try{throw Error()}catch(p){r=p}e()}}catch(p){if(p&&r&&typeof p.stack=="string"){for(var o=p.stack.split(`
`),a=r.stack.split(`
`),i=o.length-1,l=a.length-1;1<=i&&0<=l&&o[i]!==a[l];)l--;for(;1<=i&&0<=l;i--,l--)if(o[i]!==a[l]){if(i!==1||l!==1)do if(i--,l--,0>l||o[i]!==a[l]){var s=`
`+o[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=l);break}}}finally{ji=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?ao(e):""}function Sm(e){switch(e.tag){case 5:return ao(e.type);case 16:return ao("Lazy");case 13:return ao("Suspense");case 19:return ao("SuspenseList");case 0:case 2:case 15:return e=Vi(e.type,!1),e;case 11:return e=Vi(e.type.render,!1),e;case 1:return e=Vi(e.type,!0),e;default:return""}}function ml(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case fr:return"Fragment";case pr:return"Portal";case cl:return"Profiler";case as:return"StrictMode";case pl:return"Suspense";case fl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case tc:return(e.displayName||"Context")+".Consumer";case ec:return(e._context.displayName||"Context")+".Provider";case is:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ls:return t=e.displayName||null,t!==null?t:ml(e.type)||"Memo";case hn:t=e._payload,e=e._init;try{return ml(e(t))}catch{}}return null}function Cm(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ml(t);case 8:return t===as?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Tn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function rc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Em(e){var t=rc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function na(e){e._valueTracker||(e._valueTracker=Em(e))}function oc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=rc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ta(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gl(e,t){var n=t.checked;return _e({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Yd(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Tn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ac(e,t){t=t.checked,t!=null&&os(e,"checked",t,!1)}function hl(e,t){ac(e,t);var n=Tn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?vl(e,t.type,n):t.hasOwnProperty("defaultValue")&&vl(e,t.type,Tn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Zd(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function vl(e,t,n){(t!=="number"||Ta(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var io=Array.isArray;function Sr(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Tn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function yl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(E(91));return _e({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Jd(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(E(92));if(io(n)){if(1<n.length)throw Error(E(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Tn(n)}}function ic(e,t){var n=Tn(t.value),r=Tn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Xd(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function lc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _l(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?lc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ra,sc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ra=ra||document.createElement("div"),ra.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ra.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function bo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var uo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Nm=["Webkit","ms","Moz","O"];Object.keys(uo).forEach(function(e){Nm.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),uo[t]=uo[e]})});function dc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||uo.hasOwnProperty(e)&&uo[e]?(""+t).trim():t+"px"}function uc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=dc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Dm=_e({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function bl(e,t){if(t){if(Dm[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(E(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(E(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(E(61))}if(t.style!=null&&typeof t.style!="object")throw Error(E(62))}}function wl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xl=null;function ss(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var kl=null,Cr=null,Er=null;function eu(e){if(e=$o(e)){if(typeof kl!="function")throw Error(E(280));var t=e.stateNode;t&&(t=oi(t),kl(e.stateNode,e.type,t))}}function cc(e){Cr?Er?Er.push(e):Er=[e]:Cr=e}function pc(){if(Cr){var e=Cr,t=Er;if(Er=Cr=null,eu(e),t)for(e=0;e<t.length;e++)eu(t[e])}}function fc(e,t){return e(t)}function mc(){}var qi=!1;function gc(e,t,n){if(qi)return e(t,n);qi=!0;try{return fc(e,t,n)}finally{qi=!1,(Cr!==null||Er!==null)&&(mc(),pc())}}function wo(e,t){var n=e.stateNode;if(n===null)return null;var r=oi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(E(231,t,typeof n));return n}var Sl=!1;if(an)try{ur={},Object.defineProperty(ur,"passive",{get:function(){Sl=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{Sl=!1}var ur;function Mm(e,t,n,r,o,a,i,l,s){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(h){this.onError(h)}}var co=!1,La=null,Aa=!1,Cl=null,Tm={onError:function(e){co=!0,La=e}};function Lm(e,t,n,r,o,a,i,l,s){co=!1,La=null,Mm.apply(Tm,arguments)}function Am(e,t,n,r,o,a,i,l,s){if(Lm.apply(this,arguments),co){if(co){var p=La;co=!1,La=null}else throw Error(E(198));Aa||(Aa=!0,Cl=p)}}function nr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function hc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function tu(e){if(nr(e)!==e)throw Error(E(188))}function Pm(e){var t=e.alternate;if(!t){if(t=nr(e),t===null)throw Error(E(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return tu(o),e;if(a===r)return tu(o),t;a=a.sibling}throw Error(E(188))}if(n.return!==r.return)n=o,r=a;else{for(var i=!1,l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i){for(l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i)throw Error(E(189))}}if(n.alternate!==r)throw Error(E(190))}if(n.tag!==3)throw Error(E(188));return n.stateNode.current===n?e:t}function vc(e){return e=Pm(e),e!==null?yc(e):null}function yc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=yc(e);if(t!==null)return t;e=e.sibling}return null}var _c=yt.unstable_scheduleCallback,nu=yt.unstable_cancelCallback,zm=yt.unstable_shouldYield,Rm=yt.unstable_requestPaint,xe=yt.unstable_now,Bm=yt.unstable_getCurrentPriorityLevel,ds=yt.unstable_ImmediatePriority,bc=yt.unstable_UserBlockingPriority,Pa=yt.unstable_NormalPriority,Im=yt.unstable_LowPriority,wc=yt.unstable_IdlePriority,ei=null,Yt=null;function $m(e){if(Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot(ei,e,void 0,(e.current.flags&128)===128)}catch{}}var Ht=Math.clz32?Math.clz32:Hm,Fm=Math.log,Om=Math.LN2;function Hm(e){return e>>>=0,e===0?32:31-(Fm(e)/Om|0)|0}var oa=64,aa=4194304;function lo(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function za(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~o;l!==0?r=lo(l):(a&=i,a!==0&&(r=lo(a)))}else i=n&~o,i!==0?r=lo(i):a!==0&&(r=lo(a));if(r===0)return 0;if(t!==0&&t!==r&&!(t&o)&&(o=r&-r,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ht(t),o=1<<n,r|=e[n],t&=~o;return r}function Um(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jm(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-Ht(a),l=1<<i,s=o[i];s===-1?(!(l&n)||l&r)&&(o[i]=Um(l,t)):s<=t&&(e.expiredLanes|=l),a&=~l}}function El(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function xc(){var e=oa;return oa<<=1,!(oa&4194240)&&(oa=64),e}function Wi(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Bo(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ht(t),e[t]=n}function Vm(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Ht(n),a=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~a}}function us(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ht(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var re=0;function kc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Sc,cs,Cc,Ec,Nc,Nl=!1,ia=[],xn=null,kn=null,Sn=null,xo=new Map,ko=new Map,yn=[],qm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ru(e,t){switch(e){case"focusin":case"focusout":xn=null;break;case"dragenter":case"dragleave":kn=null;break;case"mouseover":case"mouseout":Sn=null;break;case"pointerover":case"pointerout":xo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ko.delete(t.pointerId)}}function Jr(e,t,n,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},t!==null&&(t=$o(t),t!==null&&cs(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Wm(e,t,n,r,o){switch(t){case"focusin":return xn=Jr(xn,e,t,n,r,o),!0;case"dragenter":return kn=Jr(kn,e,t,n,r,o),!0;case"mouseover":return Sn=Jr(Sn,e,t,n,r,o),!0;case"pointerover":var a=o.pointerId;return xo.set(a,Jr(xo.get(a)||null,e,t,n,r,o)),!0;case"gotpointercapture":return a=o.pointerId,ko.set(a,Jr(ko.get(a)||null,e,t,n,r,o)),!0}return!1}function Dc(e){var t=qn(e.target);if(t!==null){var n=nr(t);if(n!==null){if(t=n.tag,t===13){if(t=hc(n),t!==null){e.blockedOn=t,Nc(e.priority,function(){Cc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ba(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Dl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);xl=r,n.target.dispatchEvent(r),xl=null}else return t=$o(n),t!==null&&cs(t),e.blockedOn=n,!1;t.shift()}return!0}function ou(e,t,n){ba(e)&&n.delete(t)}function Km(){Nl=!1,xn!==null&&ba(xn)&&(xn=null),kn!==null&&ba(kn)&&(kn=null),Sn!==null&&ba(Sn)&&(Sn=null),xo.forEach(ou),ko.forEach(ou)}function Xr(e,t){e.blockedOn===t&&(e.blockedOn=null,Nl||(Nl=!0,yt.unstable_scheduleCallback(yt.unstable_NormalPriority,Km)))}function So(e){function t(o){return Xr(o,e)}if(0<ia.length){Xr(ia[0],e);for(var n=1;n<ia.length;n++){var r=ia[n];r.blockedOn===e&&(r.blockedOn=null)}}for(xn!==null&&Xr(xn,e),kn!==null&&Xr(kn,e),Sn!==null&&Xr(Sn,e),xo.forEach(t),ko.forEach(t),n=0;n<yn.length;n++)r=yn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<yn.length&&(n=yn[0],n.blockedOn===null);)Dc(n),n.blockedOn===null&&yn.shift()}var Nr=un.ReactCurrentBatchConfig,Ra=!0;function Gm(e,t,n,r){var o=re,a=Nr.transition;Nr.transition=null;try{re=1,ps(e,t,n,r)}finally{re=o,Nr.transition=a}}function Qm(e,t,n,r){var o=re,a=Nr.transition;Nr.transition=null;try{re=4,ps(e,t,n,r)}finally{re=o,Nr.transition=a}}function ps(e,t,n,r){if(Ra){var o=Dl(e,t,n,r);if(o===null)Xi(e,t,r,Ba,n),ru(e,r);else if(Wm(o,e,t,n,r))r.stopPropagation();else if(ru(e,r),t&4&&-1<qm.indexOf(e)){for(;o!==null;){var a=$o(o);if(a!==null&&Sc(a),a=Dl(e,t,n,r),a===null&&Xi(e,t,r,Ba,n),a===o)break;o=a}o!==null&&r.stopPropagation()}else Xi(e,t,r,null,n)}}var Ba=null;function Dl(e,t,n,r){if(Ba=null,e=ss(r),e=qn(e),e!==null)if(t=nr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=hc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Ba=e,null}function Mc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Bm()){case ds:return 1;case bc:return 4;case Pa:case Im:return 16;case wc:return 536870912;default:return 16}default:return 16}}var bn=null,fs=null,wa=null;function Tc(){if(wa)return wa;var e,t=fs,n=t.length,r,o="value"in bn?bn.value:bn.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[a-r];r++);return wa=o.slice(e,1<r?1-r:void 0)}function xa(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function la(){return!0}function au(){return!1}function _t(e){function t(n,r,o,a,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?la:au,this.isPropagationStopped=au,this}return _e(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=la)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=la)},persist:function(){},isPersistent:la}),t}var Ir={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ms=_t(Ir),Io=_e({},Ir,{view:0,detail:0}),Ym=_t(Io),Ki,Gi,eo,ti=_e({},Io,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==eo&&(eo&&e.type==="mousemove"?(Ki=e.screenX-eo.screenX,Gi=e.screenY-eo.screenY):Gi=Ki=0,eo=e),Ki)},movementY:function(e){return"movementY"in e?e.movementY:Gi}}),iu=_t(ti),Zm=_e({},ti,{dataTransfer:0}),Jm=_t(Zm),Xm=_e({},Io,{relatedTarget:0}),Qi=_t(Xm),eg=_e({},Ir,{animationName:0,elapsedTime:0,pseudoElement:0}),tg=_t(eg),ng=_e({},Ir,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),rg=_t(ng),og=_e({},Ir,{data:0}),lu=_t(og),ag={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ig={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=lg[e])?!!t[e]:!1}function gs(){return sg}var dg=_e({},Io,{key:function(e){if(e.key){var t=ag[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=xa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ig[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gs,charCode:function(e){return e.type==="keypress"?xa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ug=_t(dg),cg=_e({},ti,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),su=_t(cg),pg=_e({},Io,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gs}),fg=_t(pg),mg=_e({},Ir,{propertyName:0,elapsedTime:0,pseudoElement:0}),gg=_t(mg),hg=_e({},ti,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),vg=_t(hg),yg=[9,13,27,32],hs=an&&"CompositionEvent"in window,po=null;an&&"documentMode"in document&&(po=document.documentMode);var _g=an&&"TextEvent"in window&&!po,Lc=an&&(!hs||po&&8<po&&11>=po),du=" ",uu=!1;function Ac(e,t){switch(e){case"keyup":return yg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var mr=!1;function bg(e,t){switch(e){case"compositionend":return Pc(t);case"keypress":return t.which!==32?null:(uu=!0,du);case"textInput":return e=t.data,e===du&&uu?null:e;default:return null}}function wg(e,t){if(mr)return e==="compositionend"||!hs&&Ac(e,t)?(e=Tc(),wa=fs=bn=null,mr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Lc&&t.locale!=="ko"?null:t.data;default:return null}}var xg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!xg[e.type]:t==="textarea"}function zc(e,t,n,r){cc(r),t=Ia(t,"onChange"),0<t.length&&(n=new ms("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var fo=null,Co=null;function kg(e){qc(e,0)}function ni(e){var t=vr(e);if(oc(t))return e}function Sg(e,t){if(e==="change")return t}var Rc=!1;an&&(an?(da="oninput"in document,da||(Yi=document.createElement("div"),Yi.setAttribute("oninput","return;"),da=typeof Yi.oninput=="function"),sa=da):sa=!1,Rc=sa&&(!document.documentMode||9<document.documentMode));var sa,da,Yi;function pu(){fo&&(fo.detachEvent("onpropertychange",Bc),Co=fo=null)}function Bc(e){if(e.propertyName==="value"&&ni(Co)){var t=[];zc(t,Co,e,ss(e)),gc(kg,t)}}function Cg(e,t,n){e==="focusin"?(pu(),fo=t,Co=n,fo.attachEvent("onpropertychange",Bc)):e==="focusout"&&pu()}function Eg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ni(Co)}function Ng(e,t){if(e==="click")return ni(t)}function Dg(e,t){if(e==="input"||e==="change")return ni(t)}function Mg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var jt=typeof Object.is=="function"?Object.is:Mg;function Eo(e,t){if(jt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!ul.call(t,o)||!jt(e[o],t[o]))return!1}return!0}function fu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function mu(e,t){var n=fu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=fu(n)}}function Ic(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ic(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $c(){for(var e=window,t=Ta();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ta(e.document)}return t}function vs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Tg(e){var t=$c(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ic(n.ownerDocument.documentElement,n)){if(r!==null&&vs(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=mu(n,a);var i=mu(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Lg=an&&"documentMode"in document&&11>=document.documentMode,gr=null,Ml=null,mo=null,Tl=!1;function gu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Tl||gr==null||gr!==Ta(r)||(r=gr,"selectionStart"in r&&vs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),mo&&Eo(mo,r)||(mo=r,r=Ia(Ml,"onSelect"),0<r.length&&(t=new ms("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=gr)))}function ua(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var hr={animationend:ua("Animation","AnimationEnd"),animationiteration:ua("Animation","AnimationIteration"),animationstart:ua("Animation","AnimationStart"),transitionend:ua("Transition","TransitionEnd")},Zi={},Fc={};an&&(Fc=document.createElement("div").style,"AnimationEvent"in window||(delete hr.animationend.animation,delete hr.animationiteration.animation,delete hr.animationstart.animation),"TransitionEvent"in window||delete hr.transitionend.transition);function ri(e){if(Zi[e])return Zi[e];if(!hr[e])return e;var t=hr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Fc)return Zi[e]=t[n];return e}var Oc=ri("animationend"),Hc=ri("animationiteration"),Uc=ri("animationstart"),jc=ri("transitionend"),Vc=new Map,hu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function An(e,t){Vc.set(e,t),tr(t,[e])}for(ca=0;ca<hu.length;ca++)pa=hu[ca],vu=pa.toLowerCase(),yu=pa[0].toUpperCase()+pa.slice(1),An(vu,"on"+yu);var pa,vu,yu,ca;An(Oc,"onAnimationEnd");An(Hc,"onAnimationIteration");An(Uc,"onAnimationStart");An("dblclick","onDoubleClick");An("focusin","onFocus");An("focusout","onBlur");An(jc,"onTransitionEnd");Tr("onMouseEnter",["mouseout","mouseover"]);Tr("onMouseLeave",["mouseout","mouseover"]);Tr("onPointerEnter",["pointerout","pointerover"]);Tr("onPointerLeave",["pointerout","pointerover"]);tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var so="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ag=new Set("cancel close invalid load scroll toggle".split(" ").concat(so));function _u(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Am(r,t,void 0,e),e.currentTarget=null}function qc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,p=l.currentTarget;if(l=l.listener,s!==a&&o.isPropagationStopped())break e;_u(o,l,p),a=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,p=l.currentTarget,l=l.listener,s!==a&&o.isPropagationStopped())break e;_u(o,l,p),a=s}}}if(Aa)throw e=Cl,Aa=!1,Cl=null,e}function ue(e,t){var n=t[Rl];n===void 0&&(n=t[Rl]=new Set);var r=e+"__bubble";n.has(r)||(Wc(t,e,2,!1),n.add(r))}function Ji(e,t,n){var r=0;t&&(r|=4),Wc(n,e,r,t)}var fa="_reactListening"+Math.random().toString(36).slice(2);function No(e){if(!e[fa]){e[fa]=!0,Xu.forEach(function(n){n!=="selectionchange"&&(Ag.has(n)||Ji(n,!1,e),Ji(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fa]||(t[fa]=!0,Ji("selectionchange",!1,t))}}function Wc(e,t,n,r){switch(Mc(t)){case 1:var o=Gm;break;case 4:o=Qm;break;default:o=ps}n=o.bind(null,t,n,e),o=void 0,!Sl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Xi(e,t,n,r,o){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===o||l.nodeType===8&&l.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===o||s.nodeType===8&&s.parentNode===o))return;i=i.return}for(;l!==null;){if(i=qn(l),i===null)return;if(s=i.tag,s===5||s===6){r=a=i;continue e}l=l.parentNode}}r=r.return}gc(function(){var p=a,h=ss(n),m=[];e:{var y=Vc.get(e);if(y!==void 0){var x=ms,w=e;switch(e){case"keypress":if(xa(n)===0)break e;case"keydown":case"keyup":x=ug;break;case"focusin":w="focus",x=Qi;break;case"focusout":w="blur",x=Qi;break;case"beforeblur":case"afterblur":x=Qi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=iu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Jm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=fg;break;case Oc:case Hc:case Uc:x=tg;break;case jc:x=gg;break;case"scroll":x=Ym;break;case"wheel":x=vg;break;case"copy":case"cut":case"paste":x=rg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=su}var k=(t&4)!==0,I=!k&&e==="scroll",g=k?y!==null?y+"Capture":null:y;k=[];for(var f=p,v;f!==null;){v=f;var b=v.stateNode;if(v.tag===5&&b!==null&&(v=b,g!==null&&(b=wo(f,g),b!=null&&k.push(Do(f,b,v)))),I)break;f=f.return}0<k.length&&(y=new x(y,w,null,n,h),m.push({event:y,listeners:k}))}}if(!(t&7)){e:{if(y=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",y&&n!==xl&&(w=n.relatedTarget||n.fromElement)&&(qn(w)||w[ln]))break e;if((x||y)&&(y=h.window===h?h:(y=h.ownerDocument)?y.defaultView||y.parentWindow:window,x?(w=n.relatedTarget||n.toElement,x=p,w=w?qn(w):null,w!==null&&(I=nr(w),w!==I||w.tag!==5&&w.tag!==6)&&(w=null)):(x=null,w=p),x!==w)){if(k=iu,b="onMouseLeave",g="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(k=su,b="onPointerLeave",g="onPointerEnter",f="pointer"),I=x==null?y:vr(x),v=w==null?y:vr(w),y=new k(b,f+"leave",x,n,h),y.target=I,y.relatedTarget=v,b=null,qn(h)===p&&(k=new k(g,f+"enter",w,n,h),k.target=v,k.relatedTarget=I,b=k),I=b,x&&w)t:{for(k=x,g=w,f=0,v=k;v;v=cr(v))f++;for(v=0,b=g;b;b=cr(b))v++;for(;0<f-v;)k=cr(k),f--;for(;0<v-f;)g=cr(g),v--;for(;f--;){if(k===g||g!==null&&k===g.alternate)break t;k=cr(k),g=cr(g)}k=null}else k=null;x!==null&&bu(m,y,x,k,!1),w!==null&&I!==null&&bu(m,I,w,k,!0)}}e:{if(y=p?vr(p):window,x=y.nodeName&&y.nodeName.toLowerCase(),x==="select"||x==="input"&&y.type==="file")var N=Sg;else if(cu(y))if(Rc)N=Dg;else{N=Eg;var L=Cg}else(x=y.nodeName)&&x.toLowerCase()==="input"&&(y.type==="checkbox"||y.type==="radio")&&(N=Ng);if(N&&(N=N(e,p))){zc(m,N,n,h);break e}L&&L(e,y,p),e==="focusout"&&(L=y._wrapperState)&&L.controlled&&y.type==="number"&&vl(y,"number",y.value)}switch(L=p?vr(p):window,e){case"focusin":(cu(L)||L.contentEditable==="true")&&(gr=L,Ml=p,mo=null);break;case"focusout":mo=Ml=gr=null;break;case"mousedown":Tl=!0;break;case"contextmenu":case"mouseup":case"dragend":Tl=!1,gu(m,n,h);break;case"selectionchange":if(Lg)break;case"keydown":case"keyup":gu(m,n,h)}var T;if(hs)e:{switch(e){case"compositionstart":var z="onCompositionStart";break e;case"compositionend":z="onCompositionEnd";break e;case"compositionupdate":z="onCompositionUpdate";break e}z=void 0}else mr?Ac(e,n)&&(z="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(z="onCompositionStart");z&&(Lc&&n.locale!=="ko"&&(mr||z!=="onCompositionStart"?z==="onCompositionEnd"&&mr&&(T=Tc()):(bn=h,fs="value"in bn?bn.value:bn.textContent,mr=!0)),L=Ia(p,z),0<L.length&&(z=new lu(z,e,null,n,h),m.push({event:z,listeners:L}),T?z.data=T:(T=Pc(n),T!==null&&(z.data=T)))),(T=_g?bg(e,n):wg(e,n))&&(p=Ia(p,"onBeforeInput"),0<p.length&&(h=new lu("onBeforeInput","beforeinput",null,n,h),m.push({event:h,listeners:p}),h.data=T))}qc(m,t)})}function Do(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ia(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=wo(e,n),a!=null&&r.unshift(Do(e,a,o)),a=wo(e,t),a!=null&&r.push(Do(e,a,o))),e=e.return}return r}function cr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function bu(e,t,n,r,o){for(var a=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,p=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&p!==null&&(l=p,o?(s=wo(n,a),s!=null&&i.unshift(Do(n,s,l))):o||(s=wo(n,a),s!=null&&i.push(Do(n,s,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Pg=/\r\n?/g,zg=/\u0000|\uFFFD/g;function wu(e){return(typeof e=="string"?e:""+e).replace(Pg,`
`).replace(zg,"")}function ma(e,t,n){if(t=wu(t),wu(e)!==t&&n)throw Error(E(425))}function $a(){}var Ll=null,Al=null;function Pl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zl=typeof setTimeout=="function"?setTimeout:void 0,Rg=typeof clearTimeout=="function"?clearTimeout:void 0,xu=typeof Promise=="function"?Promise:void 0,Bg=typeof queueMicrotask=="function"?queueMicrotask:typeof xu<"u"?function(e){return xu.resolve(null).then(e).catch(Ig)}:zl;function Ig(e){setTimeout(function(){throw e})}function el(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),So(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);So(t)}function Cn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ku(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var $r=Math.random().toString(36).slice(2),Qt="__reactFiber$"+$r,Mo="__reactProps$"+$r,ln="__reactContainer$"+$r,Rl="__reactEvents$"+$r,$g="__reactListeners$"+$r,Fg="__reactHandles$"+$r;function qn(e){var t=e[Qt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ln]||n[Qt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ku(e);e!==null;){if(n=e[Qt])return n;e=ku(e)}return t}e=n,n=e.parentNode}return null}function $o(e){return e=e[Qt]||e[ln],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function vr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(E(33))}function oi(e){return e[Mo]||null}var Bl=[],yr=-1;function Pn(e){return{current:e}}function ce(e){0>yr||(e.current=Bl[yr],Bl[yr]=null,yr--)}function de(e,t){yr++,Bl[yr]=e.current,e.current=t}var Ln={},Ze=Pn(Ln),dt=Pn(!1),Yn=Ln;function Lr(e,t){var n=e.type.contextTypes;if(!n)return Ln;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in n)o[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function ut(e){return e=e.childContextTypes,e!=null}function Fa(){ce(dt),ce(Ze)}function Su(e,t,n){if(Ze.current!==Ln)throw Error(E(168));de(Ze,t),de(dt,n)}function Kc(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(E(108,Cm(e)||"Unknown",o));return _e({},n,r)}function Oa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ln,Yn=Ze.current,de(Ze,e),de(dt,dt.current),!0}function Cu(e,t,n){var r=e.stateNode;if(!r)throw Error(E(169));n?(e=Kc(e,t,Yn),r.__reactInternalMemoizedMergedChildContext=e,ce(dt),ce(Ze),de(Ze,e)):ce(dt),de(dt,n)}var tn=null,ai=!1,tl=!1;function Gc(e){tn===null?tn=[e]:tn.push(e)}function Og(e){ai=!0,Gc(e)}function zn(){if(!tl&&tn!==null){tl=!0;var e=0,t=re;try{var n=tn;for(re=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}tn=null,ai=!1}catch(o){throw tn!==null&&(tn=tn.slice(e+1)),_c(ds,zn),o}finally{re=t,tl=!1}}return null}var _r=[],br=0,Ha=null,Ua=0,St=[],Ct=0,Zn=null,nn=1,rn="";function jn(e,t){_r[br++]=Ua,_r[br++]=Ha,Ha=e,Ua=t}function Qc(e,t,n){St[Ct++]=nn,St[Ct++]=rn,St[Ct++]=Zn,Zn=e;var r=nn;e=rn;var o=32-Ht(r)-1;r&=~(1<<o),n+=1;var a=32-Ht(t)+o;if(30<a){var i=o-o%5;a=(r&(1<<i)-1).toString(32),r>>=i,o-=i,nn=1<<32-Ht(t)+o|n<<o|r,rn=a+e}else nn=1<<a|n<<o|r,rn=e}function ys(e){e.return!==null&&(jn(e,1),Qc(e,1,0))}function _s(e){for(;e===Ha;)Ha=_r[--br],_r[br]=null,Ua=_r[--br],_r[br]=null;for(;e===Zn;)Zn=St[--Ct],St[Ct]=null,rn=St[--Ct],St[Ct]=null,nn=St[--Ct],St[Ct]=null}var vt=null,ht=null,me=!1,Ot=null;function Yc(e,t){var n=Et(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Eu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,vt=e,ht=Cn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,vt=e,ht=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Zn!==null?{id:nn,overflow:rn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Et(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,vt=e,ht=null,!0):!1;default:return!1}}function Il(e){return(e.mode&1)!==0&&(e.flags&128)===0}function $l(e){if(me){var t=ht;if(t){var n=t;if(!Eu(e,t)){if(Il(e))throw Error(E(418));t=Cn(n.nextSibling);var r=vt;t&&Eu(e,t)?Yc(r,n):(e.flags=e.flags&-4097|2,me=!1,vt=e)}}else{if(Il(e))throw Error(E(418));e.flags=e.flags&-4097|2,me=!1,vt=e}}}function Nu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;vt=e}function ga(e){if(e!==vt)return!1;if(!me)return Nu(e),me=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Pl(e.type,e.memoizedProps)),t&&(t=ht)){if(Il(e))throw Zc(),Error(E(418));for(;t;)Yc(e,t),t=Cn(t.nextSibling)}if(Nu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ht=Cn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ht=null}}else ht=vt?Cn(e.stateNode.nextSibling):null;return!0}function Zc(){for(var e=ht;e;)e=Cn(e.nextSibling)}function Ar(){ht=vt=null,me=!1}function bs(e){Ot===null?Ot=[e]:Ot.push(e)}var Hg=un.ReactCurrentBatchConfig;function to(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(E(309));var r=n.stateNode}if(!r)throw Error(E(147,e));var o=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(i){var l=o.refs;i===null?delete l[a]:l[a]=i},t._stringRef=a,t)}if(typeof e!="string")throw Error(E(284));if(!n._owner)throw Error(E(290,e))}return e}function ha(e,t){throw e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Du(e){var t=e._init;return t(e._payload)}function Jc(e){function t(g,f){if(e){var v=g.deletions;v===null?(g.deletions=[f],g.flags|=16):v.push(f)}}function n(g,f){if(!e)return null;for(;f!==null;)t(g,f),f=f.sibling;return null}function r(g,f){for(g=new Map;f!==null;)f.key!==null?g.set(f.key,f):g.set(f.index,f),f=f.sibling;return g}function o(g,f){return g=Mn(g,f),g.index=0,g.sibling=null,g}function a(g,f,v){return g.index=v,e?(v=g.alternate,v!==null?(v=v.index,v<f?(g.flags|=2,f):v):(g.flags|=2,f)):(g.flags|=1048576,f)}function i(g){return e&&g.alternate===null&&(g.flags|=2),g}function l(g,f,v,b){return f===null||f.tag!==6?(f=sl(v,g.mode,b),f.return=g,f):(f=o(f,v),f.return=g,f)}function s(g,f,v,b){var N=v.type;return N===fr?h(g,f,v.props.children,b,v.key):f!==null&&(f.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===hn&&Du(N)===f.type)?(b=o(f,v.props),b.ref=to(g,f,v),b.return=g,b):(b=Ma(v.type,v.key,v.props,null,g.mode,b),b.ref=to(g,f,v),b.return=g,b)}function p(g,f,v,b){return f===null||f.tag!==4||f.stateNode.containerInfo!==v.containerInfo||f.stateNode.implementation!==v.implementation?(f=dl(v,g.mode,b),f.return=g,f):(f=o(f,v.children||[]),f.return=g,f)}function h(g,f,v,b,N){return f===null||f.tag!==7?(f=Qn(v,g.mode,b,N),f.return=g,f):(f=o(f,v),f.return=g,f)}function m(g,f,v){if(typeof f=="string"&&f!==""||typeof f=="number")return f=sl(""+f,g.mode,v),f.return=g,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case ta:return v=Ma(f.type,f.key,f.props,null,g.mode,v),v.ref=to(g,null,f),v.return=g,v;case pr:return f=dl(f,g.mode,v),f.return=g,f;case hn:var b=f._init;return m(g,b(f._payload),v)}if(io(f)||Zr(f))return f=Qn(f,g.mode,v,null),f.return=g,f;ha(g,f)}return null}function y(g,f,v,b){var N=f!==null?f.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return N!==null?null:l(g,f,""+v,b);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ta:return v.key===N?s(g,f,v,b):null;case pr:return v.key===N?p(g,f,v,b):null;case hn:return N=v._init,y(g,f,N(v._payload),b)}if(io(v)||Zr(v))return N!==null?null:h(g,f,v,b,null);ha(g,v)}return null}function x(g,f,v,b,N){if(typeof b=="string"&&b!==""||typeof b=="number")return g=g.get(v)||null,l(f,g,""+b,N);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ta:return g=g.get(b.key===null?v:b.key)||null,s(f,g,b,N);case pr:return g=g.get(b.key===null?v:b.key)||null,p(f,g,b,N);case hn:var L=b._init;return x(g,f,v,L(b._payload),N)}if(io(b)||Zr(b))return g=g.get(v)||null,h(f,g,b,N,null);ha(f,b)}return null}function w(g,f,v,b){for(var N=null,L=null,T=f,z=f=0,A=null;T!==null&&z<v.length;z++){T.index>z?(A=T,T=null):A=T.sibling;var M=y(g,T,v[z],b);if(M===null){T===null&&(T=A);break}e&&T&&M.alternate===null&&t(g,T),f=a(M,f,z),L===null?N=M:L.sibling=M,L=M,T=A}if(z===v.length)return n(g,T),me&&jn(g,z),N;if(T===null){for(;z<v.length;z++)T=m(g,v[z],b),T!==null&&(f=a(T,f,z),L===null?N=T:L.sibling=T,L=T);return me&&jn(g,z),N}for(T=r(g,T);z<v.length;z++)A=x(T,g,z,v[z],b),A!==null&&(e&&A.alternate!==null&&T.delete(A.key===null?z:A.key),f=a(A,f,z),L===null?N=A:L.sibling=A,L=A);return e&&T.forEach(function(B){return t(g,B)}),me&&jn(g,z),N}function k(g,f,v,b){var N=Zr(v);if(typeof N!="function")throw Error(E(150));if(v=N.call(v),v==null)throw Error(E(151));for(var L=N=null,T=f,z=f=0,A=null,M=v.next();T!==null&&!M.done;z++,M=v.next()){T.index>z?(A=T,T=null):A=T.sibling;var B=y(g,T,M.value,b);if(B===null){T===null&&(T=A);break}e&&T&&B.alternate===null&&t(g,T),f=a(B,f,z),L===null?N=B:L.sibling=B,L=B,T=A}if(M.done)return n(g,T),me&&jn(g,z),N;if(T===null){for(;!M.done;z++,M=v.next())M=m(g,M.value,b),M!==null&&(f=a(M,f,z),L===null?N=M:L.sibling=M,L=M);return me&&jn(g,z),N}for(T=r(g,T);!M.done;z++,M=v.next())M=x(T,g,z,M.value,b),M!==null&&(e&&M.alternate!==null&&T.delete(M.key===null?z:M.key),f=a(M,f,z),L===null?N=M:L.sibling=M,L=M);return e&&T.forEach(function(ne){return t(g,ne)}),me&&jn(g,z),N}function I(g,f,v,b){if(typeof v=="object"&&v!==null&&v.type===fr&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ta:e:{for(var N=v.key,L=f;L!==null;){if(L.key===N){if(N=v.type,N===fr){if(L.tag===7){n(g,L.sibling),f=o(L,v.props.children),f.return=g,g=f;break e}}else if(L.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===hn&&Du(N)===L.type){n(g,L.sibling),f=o(L,v.props),f.ref=to(g,L,v),f.return=g,g=f;break e}n(g,L);break}else t(g,L);L=L.sibling}v.type===fr?(f=Qn(v.props.children,g.mode,b,v.key),f.return=g,g=f):(b=Ma(v.type,v.key,v.props,null,g.mode,b),b.ref=to(g,f,v),b.return=g,g=b)}return i(g);case pr:e:{for(L=v.key;f!==null;){if(f.key===L)if(f.tag===4&&f.stateNode.containerInfo===v.containerInfo&&f.stateNode.implementation===v.implementation){n(g,f.sibling),f=o(f,v.children||[]),f.return=g,g=f;break e}else{n(g,f);break}else t(g,f);f=f.sibling}f=dl(v,g.mode,b),f.return=g,g=f}return i(g);case hn:return L=v._init,I(g,f,L(v._payload),b)}if(io(v))return w(g,f,v,b);if(Zr(v))return k(g,f,v,b);ha(g,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,f!==null&&f.tag===6?(n(g,f.sibling),f=o(f,v),f.return=g,g=f):(n(g,f),f=sl(v,g.mode,b),f.return=g,g=f),i(g)):n(g,f)}return I}var Pr=Jc(!0),Xc=Jc(!1),ja=Pn(null),Va=null,wr=null,ws=null;function xs(){ws=wr=Va=null}function ks(e){var t=ja.current;ce(ja),e._currentValue=t}function Fl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Dr(e,t){Va=e,ws=wr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(st=!0),e.firstContext=null)}function Dt(e){var t=e._currentValue;if(ws!==e)if(e={context:e,memoizedValue:t,next:null},wr===null){if(Va===null)throw Error(E(308));wr=e,Va.dependencies={lanes:0,firstContext:e}}else wr=wr.next=e;return t}var Wn=null;function Ss(e){Wn===null?Wn=[e]:Wn.push(e)}function ep(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Ss(t)):(n.next=o.next,o.next=n),t.interleaved=n,sn(e,r)}function sn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var vn=!1;function Cs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function tp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function on(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function En(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,sn(e,n)}return o=r.interleaved,o===null?(t.next=t,Ss(r)):(t.next=o.next,o.next=t),r.interleaved=t,sn(e,n)}function ka(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,us(e,n)}}function Mu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?o=a=i:a=a.next=i,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function qa(e,t,n,r){var o=e.updateQueue;vn=!1;var a=o.firstBaseUpdate,i=o.lastBaseUpdate,l=o.shared.pending;if(l!==null){o.shared.pending=null;var s=l,p=s.next;s.next=null,i===null?a=p:i.next=p,i=s;var h=e.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==i&&(l===null?h.firstBaseUpdate=p:l.next=p,h.lastBaseUpdate=s))}if(a!==null){var m=o.baseState;i=0,h=p=s=null,l=a;do{var y=l.lane,x=l.eventTime;if((r&y)===y){h!==null&&(h=h.next={eventTime:x,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var w=e,k=l;switch(y=t,x=n,k.tag){case 1:if(w=k.payload,typeof w=="function"){m=w.call(x,m,y);break e}m=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=k.payload,y=typeof w=="function"?w.call(x,m,y):w,y==null)break e;m=_e({},m,y);break e;case 2:vn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,y=o.effects,y===null?o.effects=[l]:y.push(l))}else x={eventTime:x,lane:y,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(p=h=x,s=m):h=h.next=x,i|=y;if(l=l.next,l===null){if(l=o.shared.pending,l===null)break;y=l,l=y.next,y.next=null,o.lastBaseUpdate=y,o.shared.pending=null}}while(!0);if(h===null&&(s=m),o.baseState=s,o.firstBaseUpdate=p,o.lastBaseUpdate=h,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);Xn|=i,e.lanes=i,e.memoizedState=m}}function Tu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(E(191,o));o.call(r)}}}var Fo={},Zt=Pn(Fo),To=Pn(Fo),Lo=Pn(Fo);function Kn(e){if(e===Fo)throw Error(E(174));return e}function Es(e,t){switch(de(Lo,t),de(To,e),de(Zt,Fo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:_l(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=_l(t,e)}ce(Zt),de(Zt,t)}function zr(){ce(Zt),ce(To),ce(Lo)}function np(e){Kn(Lo.current);var t=Kn(Zt.current),n=_l(t,e.type);t!==n&&(de(To,e),de(Zt,n))}function Ns(e){To.current===e&&(ce(Zt),ce(To))}var ve=Pn(0);function Wa(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var nl=[];function Ds(){for(var e=0;e<nl.length;e++)nl[e]._workInProgressVersionPrimary=null;nl.length=0}var Sa=un.ReactCurrentDispatcher,rl=un.ReactCurrentBatchConfig,Jn=0,ye=null,Me=null,Re=null,Ka=!1,go=!1,Ao=0,Ug=0;function Ge(){throw Error(E(321))}function Ms(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!jt(e[n],t[n]))return!1;return!0}function Ts(e,t,n,r,o,a){if(Jn=a,ye=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Sa.current=e===null||e.memoizedState===null?Wg:Kg,e=n(r,o),go){a=0;do{if(go=!1,Ao=0,25<=a)throw Error(E(301));a+=1,Re=Me=null,t.updateQueue=null,Sa.current=Gg,e=n(r,o)}while(go)}if(Sa.current=Ga,t=Me!==null&&Me.next!==null,Jn=0,Re=Me=ye=null,Ka=!1,t)throw Error(E(300));return e}function Ls(){var e=Ao!==0;return Ao=0,e}function Gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Re===null?ye.memoizedState=Re=e:Re=Re.next=e,Re}function Mt(){if(Me===null){var e=ye.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=Re===null?ye.memoizedState:Re.next;if(t!==null)Re=t,Me=e;else{if(e===null)throw Error(E(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},Re===null?ye.memoizedState=Re=e:Re=Re.next=e}return Re}function Po(e,t){return typeof t=="function"?t(e):t}function ol(e){var t=Mt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=Me,o=r.baseQueue,a=n.pending;if(a!==null){if(o!==null){var i=o.next;o.next=a.next,a.next=i}r.baseQueue=o=a,n.pending=null}if(o!==null){a=o.next,r=r.baseState;var l=i=null,s=null,p=a;do{var h=p.lane;if((Jn&h)===h)s!==null&&(s=s.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),r=p.hasEagerState?p.eagerState:e(r,p.action);else{var m={lane:h,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};s===null?(l=s=m,i=r):s=s.next=m,ye.lanes|=h,Xn|=h}p=p.next}while(p!==null&&p!==a);s===null?i=r:s.next=l,jt(r,t.memoizedState)||(st=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do a=o.lane,ye.lanes|=a,Xn|=a,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function al(e){var t=Mt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do a=e(a,i.action),i=i.next;while(i!==o);jt(a,t.memoizedState)||(st=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function rp(){}function op(e,t){var n=ye,r=Mt(),o=t(),a=!jt(r.memoizedState,o);if(a&&(r.memoizedState=o,st=!0),r=r.queue,As(lp.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||Re!==null&&Re.memoizedState.tag&1){if(n.flags|=2048,zo(9,ip.bind(null,n,r,o,t),void 0,null),Be===null)throw Error(E(349));Jn&30||ap(n,t,o)}return o}function ap(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ip(e,t,n,r){t.value=n,t.getSnapshot=r,sp(t)&&dp(e)}function lp(e,t,n){return n(function(){sp(t)&&dp(e)})}function sp(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!jt(e,n)}catch{return!0}}function dp(e){var t=sn(e,1);t!==null&&Ut(t,e,1,-1)}function Lu(e){var t=Gt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:e},t.queue=e,e=e.dispatch=qg.bind(null,ye,e),[t.memoizedState,e]}function zo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function up(){return Mt().memoizedState}function Ca(e,t,n,r){var o=Gt();ye.flags|=e,o.memoizedState=zo(1|t,n,void 0,r===void 0?null:r)}function ii(e,t,n,r){var o=Mt();r=r===void 0?null:r;var a=void 0;if(Me!==null){var i=Me.memoizedState;if(a=i.destroy,r!==null&&Ms(r,i.deps)){o.memoizedState=zo(t,n,a,r);return}}ye.flags|=e,o.memoizedState=zo(1|t,n,a,r)}function Au(e,t){return Ca(8390656,8,e,t)}function As(e,t){return ii(2048,8,e,t)}function cp(e,t){return ii(4,2,e,t)}function pp(e,t){return ii(4,4,e,t)}function fp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function mp(e,t,n){return n=n!=null?n.concat([e]):null,ii(4,4,fp.bind(null,t,e),n)}function Ps(){}function gp(e,t){var n=Mt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ms(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function hp(e,t){var n=Mt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ms(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function vp(e,t,n){return Jn&21?(jt(n,t)||(n=xc(),ye.lanes|=n,Xn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,st=!0),e.memoizedState=n)}function jg(e,t){var n=re;re=n!==0&&4>n?n:4,e(!0);var r=rl.transition;rl.transition={};try{e(!1),t()}finally{re=n,rl.transition=r}}function yp(){return Mt().memoizedState}function Vg(e,t,n){var r=Dn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},_p(e))bp(t,n);else if(n=ep(e,t,n,r),n!==null){var o=nt();Ut(n,e,r,o),wp(n,t,r)}}function qg(e,t,n){var r=Dn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(_p(e))bp(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var i=t.lastRenderedState,l=a(i,n);if(o.hasEagerState=!0,o.eagerState=l,jt(l,i)){var s=t.interleaved;s===null?(o.next=o,Ss(t)):(o.next=s.next,s.next=o),t.interleaved=o;return}}catch{}finally{}n=ep(e,t,o,r),n!==null&&(o=nt(),Ut(n,e,r,o),wp(n,t,r))}}function _p(e){var t=e.alternate;return e===ye||t!==null&&t===ye}function bp(e,t){go=Ka=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function wp(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,us(e,n)}}var Ga={readContext:Dt,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useInsertionEffect:Ge,useLayoutEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useMutableSource:Ge,useSyncExternalStore:Ge,useId:Ge,unstable_isNewReconciler:!1},Wg={readContext:Dt,useCallback:function(e,t){return Gt().memoizedState=[e,t===void 0?null:t],e},useContext:Dt,useEffect:Au,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ca(4194308,4,fp.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ca(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ca(4,2,e,t)},useMemo:function(e,t){var n=Gt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Gt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Vg.bind(null,ye,e),[r.memoizedState,e]},useRef:function(e){var t=Gt();return e={current:e},t.memoizedState=e},useState:Lu,useDebugValue:Ps,useDeferredValue:function(e){return Gt().memoizedState=e},useTransition:function(){var e=Lu(!1),t=e[0];return e=jg.bind(null,e[1]),Gt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ye,o=Gt();if(me){if(n===void 0)throw Error(E(407));n=n()}else{if(n=t(),Be===null)throw Error(E(349));Jn&30||ap(r,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,Au(lp.bind(null,r,a,e),[e]),r.flags|=2048,zo(9,ip.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Gt(),t=Be.identifierPrefix;if(me){var n=rn,r=nn;n=(r&~(1<<32-Ht(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ao++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Ug++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Kg={readContext:Dt,useCallback:gp,useContext:Dt,useEffect:As,useImperativeHandle:mp,useInsertionEffect:cp,useLayoutEffect:pp,useMemo:hp,useReducer:ol,useRef:up,useState:function(){return ol(Po)},useDebugValue:Ps,useDeferredValue:function(e){var t=Mt();return vp(t,Me.memoizedState,e)},useTransition:function(){var e=ol(Po)[0],t=Mt().memoizedState;return[e,t]},useMutableSource:rp,useSyncExternalStore:op,useId:yp,unstable_isNewReconciler:!1},Gg={readContext:Dt,useCallback:gp,useContext:Dt,useEffect:As,useImperativeHandle:mp,useInsertionEffect:cp,useLayoutEffect:pp,useMemo:hp,useReducer:al,useRef:up,useState:function(){return al(Po)},useDebugValue:Ps,useDeferredValue:function(e){var t=Mt();return Me===null?t.memoizedState=e:vp(t,Me.memoizedState,e)},useTransition:function(){var e=al(Po)[0],t=Mt().memoizedState;return[e,t]},useMutableSource:rp,useSyncExternalStore:op,useId:yp,unstable_isNewReconciler:!1};function $t(e,t){if(e&&e.defaultProps){t=_e({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ol(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:_e({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var li={isMounted:function(e){return(e=e._reactInternals)?nr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=nt(),o=Dn(e),a=on(r,o);a.payload=t,n!=null&&(a.callback=n),t=En(e,a,o),t!==null&&(Ut(t,e,o,r),ka(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=nt(),o=Dn(e),a=on(r,o);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=En(e,a,o),t!==null&&(Ut(t,e,o,r),ka(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=nt(),r=Dn(e),o=on(n,r);o.tag=2,t!=null&&(o.callback=t),t=En(e,o,r),t!==null&&(Ut(t,e,r,n),ka(t,e,r))}};function Pu(e,t,n,r,o,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):t.prototype&&t.prototype.isPureReactComponent?!Eo(n,r)||!Eo(o,a):!0}function xp(e,t,n){var r=!1,o=Ln,a=t.contextType;return typeof a=="object"&&a!==null?a=Dt(a):(o=ut(t)?Yn:Ze.current,r=t.contextTypes,a=(r=r!=null)?Lr(e,o):Ln),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=li,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function zu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&li.enqueueReplaceState(t,t.state,null)}function Hl(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Cs(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=Dt(a):(a=ut(t)?Yn:Ze.current,o.context=Lr(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Ol(e,t,a,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&li.enqueueReplaceState(o,o.state,null),qa(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Rr(e,t){try{var n="",r=t;do n+=Sm(r),r=r.return;while(r);var o=n}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function il(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ul(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Qg=typeof WeakMap=="function"?WeakMap:Map;function kp(e,t,n){n=on(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Ya||(Ya=!0,Jl=r),Ul(e,t)},n}function Sp(e,t,n){n=on(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Ul(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){Ul(e,t),typeof r!="function"&&(Nn===null?Nn=new Set([this]):Nn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Ru(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Qg;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=dh.bind(null,e,t,n),t.then(e,e))}function Bu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Iu(e,t,n,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=on(-1,1),t.tag=2,En(n,t,1))),n.lanes|=1),e)}var Yg=un.ReactCurrentOwner,st=!1;function tt(e,t,n,r){t.child=e===null?Xc(t,null,n,r):Pr(t,e.child,n,r)}function $u(e,t,n,r,o){n=n.render;var a=t.ref;return Dr(t,o),r=Ts(e,t,n,r,a,o),n=Ls(),e!==null&&!st?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,dn(e,t,o)):(me&&n&&ys(t),t.flags|=1,tt(e,t,r,o),t.child)}function Fu(e,t,n,r,o){if(e===null){var a=n.type;return typeof a=="function"&&!Hs(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Cp(e,t,a,r,o)):(e=Ma(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&o)){var i=a.memoizedProps;if(n=n.compare,n=n!==null?n:Eo,n(i,r)&&e.ref===t.ref)return dn(e,t,o)}return t.flags|=1,e=Mn(a,r),e.ref=t.ref,e.return=t,t.child=e}function Cp(e,t,n,r,o){if(e!==null){var a=e.memoizedProps;if(Eo(a,r)&&e.ref===t.ref)if(st=!1,t.pendingProps=r=a,(e.lanes&o)!==0)e.flags&131072&&(st=!0);else return t.lanes=e.lanes,dn(e,t,o)}return jl(e,t,n,r,o)}function Ep(e,t,n){var r=t.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},de(kr,gt),gt|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,de(kr,gt),gt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,de(kr,gt),gt|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,de(kr,gt),gt|=r;return tt(e,t,o,n),t.child}function Np(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function jl(e,t,n,r,o){var a=ut(n)?Yn:Ze.current;return a=Lr(t,a),Dr(t,o),n=Ts(e,t,n,r,a,o),r=Ls(),e!==null&&!st?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,dn(e,t,o)):(me&&r&&ys(t),t.flags|=1,tt(e,t,n,o),t.child)}function Ou(e,t,n,r,o){if(ut(n)){var a=!0;Oa(t)}else a=!1;if(Dr(t,o),t.stateNode===null)Ea(e,t),xp(t,n,r),Hl(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var s=i.context,p=n.contextType;typeof p=="object"&&p!==null?p=Dt(p):(p=ut(n)?Yn:Ze.current,p=Lr(t,p));var h=n.getDerivedStateFromProps,m=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function";m||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||s!==p)&&zu(t,i,r,p),vn=!1;var y=t.memoizedState;i.state=y,qa(t,r,i,o),s=t.memoizedState,l!==r||y!==s||dt.current||vn?(typeof h=="function"&&(Ol(t,n,h,r),s=t.memoizedState),(l=vn||Pu(t,n,l,r,y,s,p))?(m||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=p,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,tp(e,t),l=t.memoizedProps,p=t.type===t.elementType?l:$t(t.type,l),i.props=p,m=t.pendingProps,y=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=Dt(s):(s=ut(n)?Yn:Ze.current,s=Lr(t,s));var x=n.getDerivedStateFromProps;(h=typeof x=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==m||y!==s)&&zu(t,i,r,s),vn=!1,y=t.memoizedState,i.state=y,qa(t,r,i,o);var w=t.memoizedState;l!==m||y!==w||dt.current||vn?(typeof x=="function"&&(Ol(t,n,x,r),w=t.memoizedState),(p=vn||Pu(t,n,p,r,y,w,s)||!1)?(h||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,w,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,w,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),i.props=r,i.state=w,i.context=s,r=p):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),r=!1)}return Vl(e,t,n,r,a,o)}function Vl(e,t,n,r,o,a){Np(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Cu(t,n,!1),dn(e,t,a);r=t.stateNode,Yg.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Pr(t,e.child,null,a),t.child=Pr(t,null,l,a)):tt(e,t,l,a),t.memoizedState=r.state,o&&Cu(t,n,!0),t.child}function Dp(e){var t=e.stateNode;t.pendingContext?Su(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Su(e,t.context,!1),Es(e,t.containerInfo)}function Hu(e,t,n,r,o){return Ar(),bs(o),t.flags|=256,tt(e,t,n,r),t.child}var ql={dehydrated:null,treeContext:null,retryLane:0};function Wl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Mp(e,t,n){var r=t.pendingProps,o=ve.current,a=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(o&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),de(ve,o&1),e===null)return $l(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,a?(r=t.mode,a=t.child,i={mode:"hidden",children:i},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=i):a=ui(i,r,0,null),e=Qn(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Wl(n),t.memoizedState=ql,e):zs(t,i));if(o=e.memoizedState,o!==null&&(l=o.dehydrated,l!==null))return Zg(e,t,i,r,l,o,n);if(a){a=r.fallback,i=t.mode,o=e.child,l=o.sibling;var s={mode:"hidden",children:r.children};return!(i&1)&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=Mn(o,s),r.subtreeFlags=o.subtreeFlags&14680064),l!==null?a=Mn(l,a):(a=Qn(a,i,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,i=e.child.memoizedState,i=i===null?Wl(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~n,t.memoizedState=ql,r}return a=e.child,e=a.sibling,r=Mn(a,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function zs(e,t){return t=ui({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function va(e,t,n,r){return r!==null&&bs(r),Pr(t,e.child,null,n),e=zs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Zg(e,t,n,r,o,a,i){if(n)return t.flags&256?(t.flags&=-257,r=il(Error(E(422))),va(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,o=t.mode,r=ui({mode:"visible",children:r.children},o,0,null),a=Qn(a,o,i,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,t.mode&1&&Pr(t,e.child,null,i),t.child.memoizedState=Wl(i),t.memoizedState=ql,a);if(!(t.mode&1))return va(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,a=Error(E(419)),r=il(a,r,void 0),va(e,t,i,r)}if(l=(i&e.childLanes)!==0,st||l){if(r=Be,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|i)?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,sn(e,o),Ut(r,e,o,-1))}return Os(),r=il(Error(E(421))),va(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=uh.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,ht=Cn(o.nextSibling),vt=t,me=!0,Ot=null,e!==null&&(St[Ct++]=nn,St[Ct++]=rn,St[Ct++]=Zn,nn=e.id,rn=e.overflow,Zn=t),t=zs(t,r.children),t.flags|=4096,t)}function Uu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Fl(e.return,t,n)}function ll(e,t,n,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=o)}function Tp(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail;if(tt(e,t,r.children,n),r=ve.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Uu(e,n,t);else if(e.tag===19)Uu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(de(ve,r),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Wa(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),ll(t,!1,o,n,a);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Wa(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}ll(t,!0,n,null,a);break;case"together":ll(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ea(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function dn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Xn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,n=Mn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Mn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Jg(e,t,n){switch(t.tag){case 3:Dp(t),Ar();break;case 5:np(t);break;case 1:ut(t.type)&&Oa(t);break;case 4:Es(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;de(ja,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(de(ve,ve.current&1),t.flags|=128,null):n&t.child.childLanes?Mp(e,t,n):(de(ve,ve.current&1),e=dn(e,t,n),e!==null?e.sibling:null);de(ve,ve.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Tp(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),de(ve,ve.current),r)break;return null;case 22:case 23:return t.lanes=0,Ep(e,t,n)}return dn(e,t,n)}var Lp,Kl,Ap,Pp;Lp=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Kl=function(){};Ap=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Kn(Zt.current);var a=null;switch(n){case"input":o=gl(e,o),r=gl(e,r),a=[];break;case"select":o=_e({},o,{value:void 0}),r=_e({},r,{value:void 0}),a=[];break;case"textarea":o=yl(e,o),r=yl(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=$a)}bl(n,r);var i;n=null;for(p in o)if(!r.hasOwnProperty(p)&&o.hasOwnProperty(p)&&o[p]!=null)if(p==="style"){var l=o[p];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(_o.hasOwnProperty(p)?a||(a=[]):(a=a||[]).push(p,null));for(p in r){var s=r[p];if(l=o?.[p],r.hasOwnProperty(p)&&s!==l&&(s!=null||l!=null))if(p==="style")if(l){for(i in l)!l.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&l[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(a||(a=[]),a.push(p,n)),n=s;else p==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(a=a||[]).push(p,s)):p==="children"?typeof s!="string"&&typeof s!="number"||(a=a||[]).push(p,""+s):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(_o.hasOwnProperty(p)?(s!=null&&p==="onScroll"&&ue("scroll",e),a||l===s||(a=[])):(a=a||[]).push(p,s))}n&&(a=a||[]).push("style",n);var p=a;(t.updateQueue=p)&&(t.flags|=4)}};Pp=function(e,t,n,r){n!==r&&(t.flags|=4)};function no(e,t){if(!me)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Xg(e,t,n){var r=t.pendingProps;switch(_s(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(t),null;case 1:return ut(t.type)&&Fa(),Qe(t),null;case 3:return r=t.stateNode,zr(),ce(dt),ce(Ze),Ds(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ga(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ot!==null&&(ts(Ot),Ot=null))),Kl(e,t),Qe(t),null;case 5:Ns(t);var o=Kn(Lo.current);if(n=t.type,e!==null&&t.stateNode!=null)Ap(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(E(166));return Qe(t),null}if(e=Kn(Zt.current),ga(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Qt]=t,r[Mo]=a,e=(t.mode&1)!==0,n){case"dialog":ue("cancel",r),ue("close",r);break;case"iframe":case"object":case"embed":ue("load",r);break;case"video":case"audio":for(o=0;o<so.length;o++)ue(so[o],r);break;case"source":ue("error",r);break;case"img":case"image":case"link":ue("error",r),ue("load",r);break;case"details":ue("toggle",r);break;case"input":Yd(r,a),ue("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},ue("invalid",r);break;case"textarea":Jd(r,a),ue("invalid",r)}bl(n,a),o=null;for(var i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="children"?typeof l=="string"?r.textContent!==l&&(a.suppressHydrationWarning!==!0&&ma(r.textContent,l,e),o=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&ma(r.textContent,l,e),o=["children",""+l]):_o.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&ue("scroll",r)}switch(n){case"input":na(r),Zd(r,a,!0);break;case"textarea":na(r),Xd(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=$a)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=lc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Qt]=t,e[Mo]=r,Lp(e,t,!1,!1),t.stateNode=e;e:{switch(i=wl(n,r),n){case"dialog":ue("cancel",e),ue("close",e),o=r;break;case"iframe":case"object":case"embed":ue("load",e),o=r;break;case"video":case"audio":for(o=0;o<so.length;o++)ue(so[o],e);o=r;break;case"source":ue("error",e),o=r;break;case"img":case"image":case"link":ue("error",e),ue("load",e),o=r;break;case"details":ue("toggle",e),o=r;break;case"input":Yd(e,r),o=gl(e,r),ue("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=_e({},r,{value:void 0}),ue("invalid",e);break;case"textarea":Jd(e,r),o=yl(e,r),ue("invalid",e);break;default:o=r}bl(n,o),l=o;for(a in l)if(l.hasOwnProperty(a)){var s=l[a];a==="style"?uc(e,s):a==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&sc(e,s)):a==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&bo(e,s):typeof s=="number"&&bo(e,""+s):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(_o.hasOwnProperty(a)?s!=null&&a==="onScroll"&&ue("scroll",e):s!=null&&os(e,a,s,i))}switch(n){case"input":na(e),Zd(e,r,!1);break;case"textarea":na(e),Xd(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Tn(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Sr(e,!!r.multiple,a,!1):r.defaultValue!=null&&Sr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=$a)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Qe(t),null;case 6:if(e&&t.stateNode!=null)Pp(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(E(166));if(n=Kn(Lo.current),Kn(Zt.current),ga(t)){if(r=t.stateNode,n=t.memoizedProps,r[Qt]=t,(a=r.nodeValue!==n)&&(e=vt,e!==null))switch(e.tag){case 3:ma(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ma(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Qt]=t,t.stateNode=r}return Qe(t),null;case 13:if(ce(ve),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(me&&ht!==null&&t.mode&1&&!(t.flags&128))Zc(),Ar(),t.flags|=98560,a=!1;else if(a=ga(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(E(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(E(317));a[Qt]=t}else Ar(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Qe(t),a=!1}else Ot!==null&&(ts(Ot),Ot=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ve.current&1?Te===0&&(Te=3):Os())),t.updateQueue!==null&&(t.flags|=4),Qe(t),null);case 4:return zr(),Kl(e,t),e===null&&No(t.stateNode.containerInfo),Qe(t),null;case 10:return ks(t.type._context),Qe(t),null;case 17:return ut(t.type)&&Fa(),Qe(t),null;case 19:if(ce(ve),a=t.memoizedState,a===null)return Qe(t),null;if(r=(t.flags&128)!==0,i=a.rendering,i===null)if(r)no(a,!1);else{if(Te!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Wa(e),i!==null){for(t.flags|=128,no(a,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return de(ve,ve.current&1|2),t.child}e=e.sibling}a.tail!==null&&xe()>Br&&(t.flags|=128,r=!0,no(a,!1),t.lanes=4194304)}else{if(!r)if(e=Wa(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),no(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!me)return Qe(t),null}else 2*xe()-a.renderingStartTime>Br&&n!==1073741824&&(t.flags|=128,r=!0,no(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(n=a.last,n!==null?n.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=xe(),t.sibling=null,n=ve.current,de(ve,r?n&1|2:n&1),t):(Qe(t),null);case 22:case 23:return Fs(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?gt&1073741824&&(Qe(t),t.subtreeFlags&6&&(t.flags|=8192)):Qe(t),null;case 24:return null;case 25:return null}throw Error(E(156,t.tag))}function eh(e,t){switch(_s(t),t.tag){case 1:return ut(t.type)&&Fa(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return zr(),ce(dt),ce(Ze),Ds(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ns(t),null;case 13:if(ce(ve),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));Ar()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ce(ve),null;case 4:return zr(),null;case 10:return ks(t.type._context),null;case 22:case 23:return Fs(),null;case 24:return null;default:return null}}var ya=!1,Ye=!1,th=typeof WeakSet=="function"?WeakSet:Set,P=null;function xr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){we(e,t,r)}else n.current=null}function Gl(e,t,n){try{n()}catch(r){we(e,t,r)}}var ju=!1;function nh(e,t){if(Ll=Ra,e=$c(),vs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var i=0,l=-1,s=-1,p=0,h=0,m=e,y=null;t:for(;;){for(var x;m!==n||o!==0&&m.nodeType!==3||(l=i+o),m!==a||r!==0&&m.nodeType!==3||(s=i+r),m.nodeType===3&&(i+=m.nodeValue.length),(x=m.firstChild)!==null;)y=m,m=x;for(;;){if(m===e)break t;if(y===n&&++p===o&&(l=i),y===a&&++h===r&&(s=i),(x=m.nextSibling)!==null)break;m=y,y=m.parentNode}m=x}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Al={focusedElem:e,selectionRange:n},Ra=!1,P=t;P!==null;)if(t=P,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,P=e;else for(;P!==null;){t=P;try{var w=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var k=w.memoizedProps,I=w.memoizedState,g=t.stateNode,f=g.getSnapshotBeforeUpdate(t.elementType===t.type?k:$t(t.type,k),I);g.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var v=t.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(E(163))}}catch(b){we(t,t.return,b)}if(e=t.sibling,e!==null){e.return=t.return,P=e;break}P=t.return}return w=ju,ju=!1,w}function ho(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&Gl(t,n,a)}o=o.next}while(o!==r)}}function si(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ql(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function zp(e){var t=e.alternate;t!==null&&(e.alternate=null,zp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Qt],delete t[Mo],delete t[Rl],delete t[$g],delete t[Fg])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Rp(e){return e.tag===5||e.tag===3||e.tag===4}function Vu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Rp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Yl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=$a));else if(r!==4&&(e=e.child,e!==null))for(Yl(e,t,n),e=e.sibling;e!==null;)Yl(e,t,n),e=e.sibling}function Zl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Zl(e,t,n),e=e.sibling;e!==null;)Zl(e,t,n),e=e.sibling}var Oe=null,Ft=!1;function gn(e,t,n){for(n=n.child;n!==null;)Bp(e,t,n),n=n.sibling}function Bp(e,t,n){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount(ei,n)}catch{}switch(n.tag){case 5:Ye||xr(n,t);case 6:var r=Oe,o=Ft;Oe=null,gn(e,t,n),Oe=r,Ft=o,Oe!==null&&(Ft?(e=Oe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Oe.removeChild(n.stateNode));break;case 18:Oe!==null&&(Ft?(e=Oe,n=n.stateNode,e.nodeType===8?el(e.parentNode,n):e.nodeType===1&&el(e,n),So(e)):el(Oe,n.stateNode));break;case 4:r=Oe,o=Ft,Oe=n.stateNode.containerInfo,Ft=!0,gn(e,t,n),Oe=r,Ft=o;break;case 0:case 11:case 14:case 15:if(!Ye&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,i=a.destroy;a=a.tag,i!==void 0&&(a&2||a&4)&&Gl(n,t,i),o=o.next}while(o!==r)}gn(e,t,n);break;case 1:if(!Ye&&(xr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){we(n,t,l)}gn(e,t,n);break;case 21:gn(e,t,n);break;case 22:n.mode&1?(Ye=(r=Ye)||n.memoizedState!==null,gn(e,t,n),Ye=r):gn(e,t,n);break;default:gn(e,t,n)}}function qu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new th),t.forEach(function(r){var o=ch.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function It(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var a=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:Oe=l.stateNode,Ft=!1;break e;case 3:Oe=l.stateNode.containerInfo,Ft=!0;break e;case 4:Oe=l.stateNode.containerInfo,Ft=!0;break e}l=l.return}if(Oe===null)throw Error(E(160));Bp(a,i,o),Oe=null,Ft=!1;var s=o.alternate;s!==null&&(s.return=null),o.return=null}catch(p){we(o,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Ip(t,e),t=t.sibling}function Ip(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(It(t,e),Kt(e),r&4){try{ho(3,e,e.return),si(3,e)}catch(k){we(e,e.return,k)}try{ho(5,e,e.return)}catch(k){we(e,e.return,k)}}break;case 1:It(t,e),Kt(e),r&512&&n!==null&&xr(n,n.return);break;case 5:if(It(t,e),Kt(e),r&512&&n!==null&&xr(n,n.return),e.flags&32){var o=e.stateNode;try{bo(o,"")}catch(k){we(e,e.return,k)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,i=n!==null?n.memoizedProps:a,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&ac(o,a),wl(l,i);var p=wl(l,a);for(i=0;i<s.length;i+=2){var h=s[i],m=s[i+1];h==="style"?uc(o,m):h==="dangerouslySetInnerHTML"?sc(o,m):h==="children"?bo(o,m):os(o,h,m,p)}switch(l){case"input":hl(o,a);break;case"textarea":ic(o,a);break;case"select":var y=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var x=a.value;x!=null?Sr(o,!!a.multiple,x,!1):y!==!!a.multiple&&(a.defaultValue!=null?Sr(o,!!a.multiple,a.defaultValue,!0):Sr(o,!!a.multiple,a.multiple?[]:"",!1))}o[Mo]=a}catch(k){we(e,e.return,k)}}break;case 6:if(It(t,e),Kt(e),r&4){if(e.stateNode===null)throw Error(E(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(k){we(e,e.return,k)}}break;case 3:if(It(t,e),Kt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{So(t.containerInfo)}catch(k){we(e,e.return,k)}break;case 4:It(t,e),Kt(e);break;case 13:It(t,e),Kt(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(Is=xe())),r&4&&qu(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(Ye=(p=Ye)||h,It(t,e),Ye=p):It(t,e),Kt(e),r&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!h&&e.mode&1)for(P=e,h=e.child;h!==null;){for(m=P=h;P!==null;){switch(y=P,x=y.child,y.tag){case 0:case 11:case 14:case 15:ho(4,y,y.return);break;case 1:xr(y,y.return);var w=y.stateNode;if(typeof w.componentWillUnmount=="function"){r=y,n=y.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(k){we(r,n,k)}}break;case 5:xr(y,y.return);break;case 22:if(y.memoizedState!==null){Ku(m);continue}}x!==null?(x.return=y,P=x):Ku(m)}h=h.sibling}e:for(h=null,m=e;;){if(m.tag===5){if(h===null){h=m;try{o=m.stateNode,p?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=m.stateNode,s=m.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=dc("display",i))}catch(k){we(e,e.return,k)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=p?"":m.memoizedProps}catch(k){we(e,e.return,k)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:It(t,e),Kt(e),r&4&&qu(e);break;case 21:break;default:It(t,e),Kt(e)}}function Kt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Rp(n)){var r=n;break e}n=n.return}throw Error(E(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(bo(o,""),r.flags&=-33);var a=Vu(e);Zl(e,a,o);break;case 3:case 4:var i=r.stateNode.containerInfo,l=Vu(e);Yl(e,l,i);break;default:throw Error(E(161))}}catch(s){we(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function rh(e,t,n){P=e,$p(e,t,n)}function $p(e,t,n){for(var r=(e.mode&1)!==0;P!==null;){var o=P,a=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||ya;if(!i){var l=o.alternate,s=l!==null&&l.memoizedState!==null||Ye;l=ya;var p=Ye;if(ya=i,(Ye=s)&&!p)for(P=o;P!==null;)i=P,s=i.child,i.tag===22&&i.memoizedState!==null?Gu(o):s!==null?(s.return=i,P=s):Gu(o);for(;a!==null;)P=a,$p(a,t,n),a=a.sibling;P=o,ya=l,Ye=p}Wu(e,t,n)}else o.subtreeFlags&8772&&a!==null?(a.return=o,P=a):Wu(e,t,n)}}function Wu(e){for(;P!==null;){var t=P;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ye||si(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ye)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:$t(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Tu(t,a,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Tu(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var h=p.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&So(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(E(163))}Ye||t.flags&512&&Ql(t)}catch(y){we(t,t.return,y)}}if(t===e){P=null;break}if(n=t.sibling,n!==null){n.return=t.return,P=n;break}P=t.return}}function Ku(e){for(;P!==null;){var t=P;if(t===e){P=null;break}var n=t.sibling;if(n!==null){n.return=t.return,P=n;break}P=t.return}}function Gu(e){for(;P!==null;){var t=P;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{si(4,t)}catch(s){we(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(s){we(t,o,s)}}var a=t.return;try{Ql(t)}catch(s){we(t,a,s)}break;case 5:var i=t.return;try{Ql(t)}catch(s){we(t,i,s)}}}catch(s){we(t,t.return,s)}if(t===e){P=null;break}var l=t.sibling;if(l!==null){l.return=t.return,P=l;break}P=t.return}}var oh=Math.ceil,Qa=un.ReactCurrentDispatcher,Rs=un.ReactCurrentOwner,Nt=un.ReactCurrentBatchConfig,J=0,Be=null,Ce=null,He=0,gt=0,kr=Pn(0),Te=0,Ro=null,Xn=0,di=0,Bs=0,vo=null,lt=null,Is=0,Br=1/0,en=null,Ya=!1,Jl=null,Nn=null,_a=!1,wn=null,Za=0,yo=0,Xl=null,Na=-1,Da=0;function nt(){return J&6?xe():Na!==-1?Na:Na=xe()}function Dn(e){return e.mode&1?J&2&&He!==0?He&-He:Hg.transition!==null?(Da===0&&(Da=xc()),Da):(e=re,e!==0||(e=window.event,e=e===void 0?16:Mc(e.type)),e):1}function Ut(e,t,n,r){if(50<yo)throw yo=0,Xl=null,Error(E(185));Bo(e,n,r),(!(J&2)||e!==Be)&&(e===Be&&(!(J&2)&&(di|=n),Te===4&&_n(e,He)),ct(e,r),n===1&&J===0&&!(t.mode&1)&&(Br=xe()+500,ai&&zn()))}function ct(e,t){var n=e.callbackNode;jm(e,t);var r=za(e,e===Be?He:0);if(r===0)n!==null&&nu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&nu(n),t===1)e.tag===0?Og(Qu.bind(null,e)):Gc(Qu.bind(null,e)),Bg(function(){!(J&6)&&zn()}),n=null;else{switch(kc(r)){case 1:n=ds;break;case 4:n=bc;break;case 16:n=Pa;break;case 536870912:n=wc;break;default:n=Pa}n=Wp(n,Fp.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Fp(e,t){if(Na=-1,Da=0,J&6)throw Error(E(327));var n=e.callbackNode;if(Mr()&&e.callbackNode!==n)return null;var r=za(e,e===Be?He:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Ja(e,r);else{t=r;var o=J;J|=2;var a=Hp();(Be!==e||He!==t)&&(en=null,Br=xe()+500,Gn(e,t));do try{lh();break}catch(l){Op(e,l)}while(!0);xs(),Qa.current=a,J=o,Ce!==null?t=0:(Be=null,He=0,t=Te)}if(t!==0){if(t===2&&(o=El(e),o!==0&&(r=o,t=es(e,o))),t===1)throw n=Ro,Gn(e,0),_n(e,r),ct(e,xe()),n;if(t===6)_n(e,r);else{if(o=e.current.alternate,!(r&30)&&!ah(o)&&(t=Ja(e,r),t===2&&(a=El(e),a!==0&&(r=a,t=es(e,a))),t===1))throw n=Ro,Gn(e,0),_n(e,r),ct(e,xe()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(E(345));case 2:Vn(e,lt,en);break;case 3:if(_n(e,r),(r&130023424)===r&&(t=Is+500-xe(),10<t)){if(za(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){nt(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=zl(Vn.bind(null,e,lt,en),t);break}Vn(e,lt,en);break;case 4:if(_n(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-Ht(r);a=1<<i,i=t[i],i>o&&(o=i),r&=~a}if(r=o,r=xe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*oh(r/1960))-r,10<r){e.timeoutHandle=zl(Vn.bind(null,e,lt,en),r);break}Vn(e,lt,en);break;case 5:Vn(e,lt,en);break;default:throw Error(E(329))}}}return ct(e,xe()),e.callbackNode===n?Fp.bind(null,e):null}function es(e,t){var n=vo;return e.current.memoizedState.isDehydrated&&(Gn(e,t).flags|=256),e=Ja(e,t),e!==2&&(t=lt,lt=n,t!==null&&ts(t)),e}function ts(e){lt===null?lt=e:lt.push.apply(lt,e)}function ah(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],a=o.getSnapshot;o=o.value;try{if(!jt(a(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function _n(e,t){for(t&=~Bs,t&=~di,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ht(t),r=1<<n;e[n]=-1,t&=~r}}function Qu(e){if(J&6)throw Error(E(327));Mr();var t=za(e,0);if(!(t&1))return ct(e,xe()),null;var n=Ja(e,t);if(e.tag!==0&&n===2){var r=El(e);r!==0&&(t=r,n=es(e,r))}if(n===1)throw n=Ro,Gn(e,0),_n(e,t),ct(e,xe()),n;if(n===6)throw Error(E(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Vn(e,lt,en),ct(e,xe()),null}function $s(e,t){var n=J;J|=1;try{return e(t)}finally{J=n,J===0&&(Br=xe()+500,ai&&zn())}}function er(e){wn!==null&&wn.tag===0&&!(J&6)&&Mr();var t=J;J|=1;var n=Nt.transition,r=re;try{if(Nt.transition=null,re=1,e)return e()}finally{re=r,Nt.transition=n,J=t,!(J&6)&&zn()}}function Fs(){gt=kr.current,ce(kr)}function Gn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Rg(n)),Ce!==null)for(n=Ce.return;n!==null;){var r=n;switch(_s(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Fa();break;case 3:zr(),ce(dt),ce(Ze),Ds();break;case 5:Ns(r);break;case 4:zr();break;case 13:ce(ve);break;case 19:ce(ve);break;case 10:ks(r.type._context);break;case 22:case 23:Fs()}n=n.return}if(Be=e,Ce=e=Mn(e.current,null),He=gt=t,Te=0,Ro=null,Bs=di=Xn=0,lt=vo=null,Wn!==null){for(t=0;t<Wn.length;t++)if(n=Wn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,a=n.pending;if(a!==null){var i=a.next;a.next=o,r.next=i}n.pending=r}Wn=null}return e}function Op(e,t){do{var n=Ce;try{if(xs(),Sa.current=Ga,Ka){for(var r=ye.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Ka=!1}if(Jn=0,Re=Me=ye=null,go=!1,Ao=0,Rs.current=null,n===null||n.return===null){Te=1,Ro=t,Ce=null;break}e:{var a=e,i=n.return,l=n,s=t;if(t=He,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var p=s,h=l,m=h.tag;if(!(h.mode&1)&&(m===0||m===11||m===15)){var y=h.alternate;y?(h.updateQueue=y.updateQueue,h.memoizedState=y.memoizedState,h.lanes=y.lanes):(h.updateQueue=null,h.memoizedState=null)}var x=Bu(i);if(x!==null){x.flags&=-257,Iu(x,i,l,a,t),x.mode&1&&Ru(a,p,t),t=x,s=p;var w=t.updateQueue;if(w===null){var k=new Set;k.add(s),t.updateQueue=k}else w.add(s);break e}else{if(!(t&1)){Ru(a,p,t),Os();break e}s=Error(E(426))}}else if(me&&l.mode&1){var I=Bu(i);if(I!==null){!(I.flags&65536)&&(I.flags|=256),Iu(I,i,l,a,t),bs(Rr(s,l));break e}}a=s=Rr(s,l),Te!==4&&(Te=2),vo===null?vo=[a]:vo.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var g=kp(a,s,t);Mu(a,g);break e;case 1:l=s;var f=a.type,v=a.stateNode;if(!(a.flags&128)&&(typeof f.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Nn===null||!Nn.has(v)))){a.flags|=65536,t&=-t,a.lanes|=t;var b=Sp(a,l,t);Mu(a,b);break e}}a=a.return}while(a!==null)}jp(n)}catch(N){t=N,Ce===n&&n!==null&&(Ce=n=n.return);continue}break}while(!0)}function Hp(){var e=Qa.current;return Qa.current=Ga,e===null?Ga:e}function Os(){(Te===0||Te===3||Te===2)&&(Te=4),Be===null||!(Xn&268435455)&&!(di&268435455)||_n(Be,He)}function Ja(e,t){var n=J;J|=2;var r=Hp();(Be!==e||He!==t)&&(en=null,Gn(e,t));do try{ih();break}catch(o){Op(e,o)}while(!0);if(xs(),J=n,Qa.current=r,Ce!==null)throw Error(E(261));return Be=null,He=0,Te}function ih(){for(;Ce!==null;)Up(Ce)}function lh(){for(;Ce!==null&&!zm();)Up(Ce)}function Up(e){var t=qp(e.alternate,e,gt);e.memoizedProps=e.pendingProps,t===null?jp(e):Ce=t,Rs.current=null}function jp(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=eh(n,t),n!==null){n.flags&=32767,Ce=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Te=6,Ce=null;return}}else if(n=Xg(n,t,gt),n!==null){Ce=n;return}if(t=t.sibling,t!==null){Ce=t;return}Ce=t=e}while(t!==null);Te===0&&(Te=5)}function Vn(e,t,n){var r=re,o=Nt.transition;try{Nt.transition=null,re=1,sh(e,t,n,r)}finally{Nt.transition=o,re=r}return null}function sh(e,t,n,r){do Mr();while(wn!==null);if(J&6)throw Error(E(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(E(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(Vm(e,a),e===Be&&(Ce=Be=null,He=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||_a||(_a=!0,Wp(Pa,function(){return Mr(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=Nt.transition,Nt.transition=null;var i=re;re=1;var l=J;J|=4,Rs.current=null,nh(e,n),Ip(n,e),Tg(Al),Ra=!!Ll,Al=Ll=null,e.current=n,rh(n,e,o),Rm(),J=l,re=i,Nt.transition=a}else e.current=n;if(_a&&(_a=!1,wn=e,Za=o),a=e.pendingLanes,a===0&&(Nn=null),$m(n.stateNode,r),ct(e,xe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Ya)throw Ya=!1,e=Jl,Jl=null,e;return Za&1&&e.tag!==0&&Mr(),a=e.pendingLanes,a&1?e===Xl?yo++:(yo=0,Xl=e):yo=0,zn(),null}function Mr(){if(wn!==null){var e=kc(Za),t=Nt.transition,n=re;try{if(Nt.transition=null,re=16>e?16:e,wn===null)var r=!1;else{if(e=wn,wn=null,Za=0,J&6)throw Error(E(331));var o=J;for(J|=4,P=e.current;P!==null;){var a=P,i=a.child;if(P.flags&16){var l=a.deletions;if(l!==null){for(var s=0;s<l.length;s++){var p=l[s];for(P=p;P!==null;){var h=P;switch(h.tag){case 0:case 11:case 15:ho(8,h,a)}var m=h.child;if(m!==null)m.return=h,P=m;else for(;P!==null;){h=P;var y=h.sibling,x=h.return;if(zp(h),h===p){P=null;break}if(y!==null){y.return=x,P=y;break}P=x}}}var w=a.alternate;if(w!==null){var k=w.child;if(k!==null){w.child=null;do{var I=k.sibling;k.sibling=null,k=I}while(k!==null)}}P=a}}if(a.subtreeFlags&2064&&i!==null)i.return=a,P=i;else e:for(;P!==null;){if(a=P,a.flags&2048)switch(a.tag){case 0:case 11:case 15:ho(9,a,a.return)}var g=a.sibling;if(g!==null){g.return=a.return,P=g;break e}P=a.return}}var f=e.current;for(P=f;P!==null;){i=P;var v=i.child;if(i.subtreeFlags&2064&&v!==null)v.return=i,P=v;else e:for(i=f;P!==null;){if(l=P,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:si(9,l)}}catch(N){we(l,l.return,N)}if(l===i){P=null;break e}var b=l.sibling;if(b!==null){b.return=l.return,P=b;break e}P=l.return}}if(J=o,zn(),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot(ei,e)}catch{}r=!0}return r}finally{re=n,Nt.transition=t}}return!1}function Yu(e,t,n){t=Rr(n,t),t=kp(e,t,1),e=En(e,t,1),t=nt(),e!==null&&(Bo(e,1,t),ct(e,t))}function we(e,t,n){if(e.tag===3)Yu(e,e,n);else for(;t!==null;){if(t.tag===3){Yu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Nn===null||!Nn.has(r))){e=Rr(n,e),e=Sp(t,e,1),t=En(t,e,1),e=nt(),t!==null&&(Bo(t,1,e),ct(t,e));break}}t=t.return}}function dh(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=nt(),e.pingedLanes|=e.suspendedLanes&n,Be===e&&(He&n)===n&&(Te===4||Te===3&&(He&130023424)===He&&500>xe()-Is?Gn(e,0):Bs|=n),ct(e,t)}function Vp(e,t){t===0&&(e.mode&1?(t=aa,aa<<=1,!(aa&130023424)&&(aa=4194304)):t=1);var n=nt();e=sn(e,t),e!==null&&(Bo(e,t,n),ct(e,n))}function uh(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Vp(e,n)}function ch(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(E(314))}r!==null&&r.delete(t),Vp(e,n)}var qp;qp=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||dt.current)st=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return st=!1,Jg(e,t,n);st=!!(e.flags&131072)}else st=!1,me&&t.flags&1048576&&Qc(t,Ua,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ea(e,t),e=t.pendingProps;var o=Lr(t,Ze.current);Dr(t,n),o=Ts(null,t,r,e,o,n);var a=Ls();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ut(r)?(a=!0,Oa(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Cs(t),o.updater=li,t.stateNode=o,o._reactInternals=t,Hl(t,r,e,n),t=Vl(null,t,r,!0,a,n)):(t.tag=0,me&&a&&ys(t),tt(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ea(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=fh(r),e=$t(r,e),o){case 0:t=jl(null,t,r,e,n);break e;case 1:t=Ou(null,t,r,e,n);break e;case 11:t=$u(null,t,r,e,n);break e;case 14:t=Fu(null,t,r,$t(r.type,e),n);break e}throw Error(E(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),jl(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),Ou(e,t,r,o,n);case 3:e:{if(Dp(t),e===null)throw Error(E(387));r=t.pendingProps,a=t.memoizedState,o=a.element,tp(e,t),qa(t,r,null,n);var i=t.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=Rr(Error(E(423)),t),t=Hu(e,t,r,n,o);break e}else if(r!==o){o=Rr(Error(E(424)),t),t=Hu(e,t,r,n,o);break e}else for(ht=Cn(t.stateNode.containerInfo.firstChild),vt=t,me=!0,Ot=null,n=Xc(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ar(),r===o){t=dn(e,t,n);break e}tt(e,t,r,n)}t=t.child}return t;case 5:return np(t),e===null&&$l(t),r=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,i=o.children,Pl(r,o)?i=null:a!==null&&Pl(r,a)&&(t.flags|=32),Np(e,t),tt(e,t,i,n),t.child;case 6:return e===null&&$l(t),null;case 13:return Mp(e,t,n);case 4:return Es(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Pr(t,null,r,n):tt(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),$u(e,t,r,o,n);case 7:return tt(e,t,t.pendingProps,n),t.child;case 8:return tt(e,t,t.pendingProps.children,n),t.child;case 12:return tt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,a=t.memoizedProps,i=o.value,de(ja,r._currentValue),r._currentValue=i,a!==null)if(jt(a.value,i)){if(a.children===o.children&&!dt.current){t=dn(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){i=a.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(a.tag===1){s=on(-1,n&-n),s.tag=2;var p=a.updateQueue;if(p!==null){p=p.shared;var h=p.pending;h===null?s.next=s:(s.next=h.next,h.next=s),p.pending=s}}a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Fl(a.return,n,t),l.lanes|=n;break}s=s.next}}else if(a.tag===10)i=a.type===t.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(E(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),Fl(i,n,t),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===t){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}tt(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Dr(t,n),o=Dt(o),r=r(o),t.flags|=1,tt(e,t,r,n),t.child;case 14:return r=t.type,o=$t(r,t.pendingProps),o=$t(r.type,o),Fu(e,t,r,o,n);case 15:return Cp(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),Ea(e,t),t.tag=1,ut(r)?(e=!0,Oa(t)):e=!1,Dr(t,n),xp(t,r,o),Hl(t,r,o,n),Vl(null,t,r,!0,e,n);case 19:return Tp(e,t,n);case 22:return Ep(e,t,n)}throw Error(E(156,t.tag))};function Wp(e,t){return _c(e,t)}function ph(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Et(e,t,n,r){return new ph(e,t,n,r)}function Hs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fh(e){if(typeof e=="function")return Hs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===is)return 11;if(e===ls)return 14}return 2}function Mn(e,t){var n=e.alternate;return n===null?(n=Et(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ma(e,t,n,r,o,a){var i=2;if(r=e,typeof e=="function")Hs(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case fr:return Qn(n.children,o,a,t);case as:i=8,o|=8;break;case cl:return e=Et(12,n,t,o|2),e.elementType=cl,e.lanes=a,e;case pl:return e=Et(13,n,t,o),e.elementType=pl,e.lanes=a,e;case fl:return e=Et(19,n,t,o),e.elementType=fl,e.lanes=a,e;case nc:return ui(n,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ec:i=10;break e;case tc:i=9;break e;case is:i=11;break e;case ls:i=14;break e;case hn:i=16,r=null;break e}throw Error(E(130,e==null?e:typeof e,""))}return t=Et(i,n,t,o),t.elementType=e,t.type=r,t.lanes=a,t}function Qn(e,t,n,r){return e=Et(7,e,r,t),e.lanes=n,e}function ui(e,t,n,r){return e=Et(22,e,r,t),e.elementType=nc,e.lanes=n,e.stateNode={isHidden:!1},e}function sl(e,t,n){return e=Et(6,e,null,t),e.lanes=n,e}function dl(e,t,n){return t=Et(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function mh(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wi(0),this.expirationTimes=Wi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wi(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Us(e,t,n,r,o,a,i,l,s){return e=new mh(e,t,n,l,s),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Et(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cs(a),e}function gh(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:pr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Kp(e){if(!e)return Ln;e=e._reactInternals;e:{if(nr(e)!==e||e.tag!==1)throw Error(E(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ut(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(E(171))}if(e.tag===1){var n=e.type;if(ut(n))return Kc(e,n,t)}return t}function Gp(e,t,n,r,o,a,i,l,s){return e=Us(n,r,!0,e,o,a,i,l,s),e.context=Kp(null),n=e.current,r=nt(),o=Dn(n),a=on(r,o),a.callback=t??null,En(n,a,o),e.current.lanes=o,Bo(e,o,r),ct(e,r),e}function ci(e,t,n,r){var o=t.current,a=nt(),i=Dn(o);return n=Kp(n),t.context===null?t.context=n:t.pendingContext=n,t=on(a,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=En(o,t,i),e!==null&&(Ut(e,o,i,a),ka(e,o,i)),i}function Xa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Zu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function js(e,t){Zu(e,t),(e=e.alternate)&&Zu(e,t)}function hh(){return null}var Qp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Vs(e){this._internalRoot=e}pi.prototype.render=Vs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));ci(e,t,null,null)};pi.prototype.unmount=Vs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;er(function(){ci(null,e,null,null)}),t[ln]=null}};function pi(e){this._internalRoot=e}pi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ec();e={blockedOn:null,target:e,priority:t};for(var n=0;n<yn.length&&t!==0&&t<yn[n].priority;n++);yn.splice(n,0,e),n===0&&Dc(e)}};function qs(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function fi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ju(){}function vh(e,t,n,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var p=Xa(i);a.call(p)}}var i=Gp(t,r,e,0,null,!1,!1,"",Ju);return e._reactRootContainer=i,e[ln]=i.current,No(e.nodeType===8?e.parentNode:e),er(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var l=r;r=function(){var p=Xa(s);l.call(p)}}var s=Us(e,0,!1,null,null,!1,!1,"",Ju);return e._reactRootContainer=s,e[ln]=s.current,No(e.nodeType===8?e.parentNode:e),er(function(){ci(t,s,n,r)}),s}function mi(e,t,n,r,o){var a=n._reactRootContainer;if(a){var i=a;if(typeof o=="function"){var l=o;o=function(){var s=Xa(i);l.call(s)}}ci(t,i,e,o)}else i=vh(n,t,e,o,r);return Xa(i)}Sc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=lo(t.pendingLanes);n!==0&&(us(t,n|1),ct(t,xe()),!(J&6)&&(Br=xe()+500,zn()))}break;case 13:er(function(){var r=sn(e,1);if(r!==null){var o=nt();Ut(r,e,1,o)}}),js(e,1)}};cs=function(e){if(e.tag===13){var t=sn(e,134217728);if(t!==null){var n=nt();Ut(t,e,134217728,n)}js(e,134217728)}};Cc=function(e){if(e.tag===13){var t=Dn(e),n=sn(e,t);if(n!==null){var r=nt();Ut(n,e,t,r)}js(e,t)}};Ec=function(){return re};Nc=function(e,t){var n=re;try{return re=e,t()}finally{re=n}};kl=function(e,t,n){switch(t){case"input":if(hl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=oi(r);if(!o)throw Error(E(90));oc(r),hl(r,o)}}}break;case"textarea":ic(e,n);break;case"select":t=n.value,t!=null&&Sr(e,!!n.multiple,t,!1)}};fc=$s;mc=er;var yh={usingClientEntryPoint:!1,Events:[$o,vr,oi,cc,pc,$s]},ro={findFiberByHostInstance:qn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},_h={bundleType:ro.bundleType,version:ro.version,rendererPackageName:ro.rendererPackageName,rendererConfig:ro.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:un.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=vc(e),e===null?null:e.stateNode},findFiberByHostInstance:ro.findFiberByHostInstance||hh,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(oo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!oo.isDisabled&&oo.supportsFiber))try{ei=oo.inject(_h),Yt=oo}catch{}var oo;bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yh;bt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qs(t))throw Error(E(200));return gh(e,t,null,n)};bt.createRoot=function(e,t){if(!qs(e))throw Error(E(299));var n=!1,r="",o=Qp;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Us(e,1,!1,null,null,n,!1,r,o),e[ln]=t.current,No(e.nodeType===8?e.parentNode:e),new Vs(t)};bt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=vc(t),e=e===null?null:e.stateNode,e};bt.flushSync=function(e){return er(e)};bt.hydrate=function(e,t,n){if(!fi(t))throw Error(E(200));return mi(null,e,t,!0,n)};bt.hydrateRoot=function(e,t,n){if(!qs(e))throw Error(E(405));var r=n!=null&&n.hydratedSources||null,o=!1,a="",i=Qp;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Gp(t,null,e,1,n??null,o,!1,a,i),e[ln]=t.current,No(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new pi(t)};bt.render=function(e,t,n){if(!fi(t))throw Error(E(200));return mi(null,e,t,!1,n)};bt.unmountComponentAtNode=function(e){if(!fi(e))throw Error(E(40));return e._reactRootContainer?(er(function(){mi(null,null,e,!1,function(){e._reactRootContainer=null,e[ln]=null})}),!0):!1};bt.unstable_batchedUpdates=$s;bt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!fi(n))throw Error(E(200));if(e==null||e._reactInternals===void 0)throw Error(E(38));return mi(e,t,n,!1,r)};bt.version="18.3.1-next-f1338f8080-20240426"});var Xp=Xt((O0,Jp)=>{"use strict";function Zp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zp)}catch(e){console.error(e)}}Zp(),Jp.exports=Yp()});var tf=Xt(Ws=>{"use strict";var ef=Xp();Ws.createRoot=ef.createRoot,Ws.hydrateRoot=ef.hydrateRoot;var H0});var Hf=Xt(xi=>{"use strict";var a0=Kr(),i0=Symbol.for("react.element"),l0=Symbol.for("react.fragment"),s0=Object.prototype.hasOwnProperty,d0=a0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u0={key:!0,ref:!0,__self:!0,__source:!0};function Of(e,t,n){var r,o={},a=null,i=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)s0.call(t,r)&&!u0.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:i0,type:e,key:a,ref:i,props:o,_owner:d0.current}}xi.Fragment=l0;xi.jsx=Of;xi.jsxs=Of});var Ho=Xt((rv,Uf)=>{"use strict";Uf.exports=Hf()});var j=Hn(Kr(),1),Vf=Hn(tf(),1);var Ks=e=>e;function gi(e){if(typeof e!="string")return!1;let t=e.trim().toLowerCase();return t==="tr"||t==="turkish"||t.startsWith("tr-")||t.startsWith("tr_")}function bh(){try{let t=Reflect.get(globalThis,"g_PopupManager")?.GetExistingPopup?.("SP Desktop_uid0")?.window;if(t&&!t.closed&&t.document)return t.document}catch{}return null}function hi(e){try{let t=Reflect.get(globalThis,"g_strLanguage");if(typeof t=="string"&&t.trim())return gi(t)?"tr":"en";let n=e||(typeof document<"u"?document:null);if(n&&typeof n.cookie=="string"&&n.cookie){let s=n.cookie.match(/(?:^|;\s*)Steam_Language=([^;]+)/i);if(s&&s[1])return gi(decodeURIComponent(s[1]))?"tr":"en"}let r=Reflect.get(globalThis,"LocalizationManager"),o=r?.GetPreferredLocales?.()||r?.m_rgLocalesToUse;if(Array.isArray(o)&&o.length>0)return gi(o[0])?"tr":"en";let a=bh(),i=n?.documentElement?.lang||a?.documentElement?.lang||"";if(i)return gi(i)?"tr":"en";let l=a||n;if(l?.body){let s=(l.body.textContent||"").slice(0,1200);if(s.includes("MA\u011EAZA")||s.includes("K\xDCT\xDCPHANE")||s.includes("TOPLULUK")||s.includes("\u0130ndirmeleri Y\xF6net"))return"tr"}}catch{}return"en"}var nf={en:{card_title:"Download {game} (External)",tab_direct:"Direct",tab_torrents:"Torrents",choose_link:"Choose link ({count}):",all_links:"All Links ({count})",save_to:"Save to:",browse:"Browse...",browsing:"Browsing...",select_download_source:"Select a download source",select_torrent_source:"Select a torrent source",checking_sources:"Checking external sources...",no_direct_links:"No direct links found",no_torrents_found:"No torrents found",no_external_sources:"No external sources found.",open_plugin_settings:"Open Plugin Settings",plugin_settings:"Plugin Settings",configure_settings:"Configure Settings",debrid_settings:"Debrid Settings",setup_debrid:"Setup Debrid (TorBox / RD / AD)",direct_option_one:"{count} direct option",direct_option_many:"{count} direct options",torrent_option_one:"{count} torrent option",torrent_option_many:"{count} torrent options",btn_download:"Download",btn_aria2_queue:"aria2c (Steam Queue)",btn_open_browser:"Open in Browser",btn_send_to_provider:"Send to {provider}",btn_queueing:"Queueing...",btn_sending:"Sending...",btn_sending_to:"Sending to {provider}...",btn_opening:"Opening...",tip_send_magnet_dm:"Send magnet directly to {manager} instead of {provider}",tip_send_dm:"Send link directly to {manager}",badge_torrent:"Torrent",badge_cached:"\u26A1 Cached",badge_uncached:"Uncached",lbl_only_if_cached:"Only add cached torrents on TorBox",hint_only_if_cached:"Passes add_only_if_cached=true to TorBox so uncached torrents are rejected instead of queued.",badge_direct_link:"Direct link",badge_links_count:"{count} links",status_label:"Status:",status_checking:"Checking...",status_ready_direct:"Ready for direct download",status_seeders:"{count} seeders",tracker_zipping:"Zipping...",tracker_zip_download:"Zip & Download ({count} files)",tracker_download_via:"Download via {target}",tracker_refresh_tip:"Refresh Debrid status",tracker_dismiss_tip:"Dismiss tracker",msg_queued_aria2:"Queued in aria2c \u2014 track progress in Steam's bottom bar & Downloads page.",msg_queued_aria2_multi:"Queued {ok}/{total} links in aria2c (Steam Queue).",msg_queueing_aria2:"Queueing download in aria2c (Steam Queue)...",msg_queueing_aria2_multi:"Queueing {count} links in aria2c (Steam Queue)...",msg_save_folder_set:"Save folder set to {dir}",msg_sending_magnet:"Sending magnet to {provider}...",msg_added_torrent:"Added torrent to {provider}. Tracking progress below...",msg_zipping_torbox:"Zipping {count} files on TorBox & requesting download link...",msg_requesting_debrid:"Requesting download link from {provider}...",msg_sent_debrid:"Sent {provider} download link to {target}.",msg_opening_browser:"Opening in default browser...",msg_checking_link:"Checking link & sending to {manager}...",msg_sending_links:"Sending {count} links to {manager}...",msg_webpage_detected:"Web page detected (HTTP {status}) \u2014 opened in default browser.",msg_sent_to_manager:"Download sent to {manager}.",msg_sent_multi_manager:"Sent {count} links to {manager}.",msg_no_valid_links:"Selected entry has no valid download links.",ov_downloading:"DOWNLOADING",ov_extracting:"UNPACKING (HATCHZIP)",ov_paused:"PAUSED",ov_completed:"COMPLETED",ov_error:"DOWNLOAD ERROR",ov_queued:"QUEUED",ov_network:"NETWORK",ov_disk:"UNPACKING",ov_peak:"PEAK",ov_time_left:"TIME LEFT",ov_done:"Done",ov_downloaded:"DOWNLOADED",ov_unpacked:"UNPACKED",ov_complete:"COMPLETE",ov_paused_label:"Paused",ov_extracting_label:"Unpacking",ov_completed_label:"Completed",ov_direct_download:"Direct Download",ov_pause:"Pause",ov_resume:"Resume",ov_retry:"Retry",ov_retry_tip:"Refresh link and resume download",ov_schedule:"Schedule",ov_schedule_tip:"Schedule download start time",ov_scheduled_in:"Scheduled \xB7 starts in {eta}",ov_schedule_pick:"Start download in:",ov_schedule_at:"or at",ov_schedule_set:"Set Timer",ov_schedule_clear:"Cancel Timer",ov_open_folder:"Open Folder",ov_pause_tip:"Pause download",ov_resume_tip:"Resume download",ov_cancel_tip:"Cancel download",ov_remove_tip:"Remove from queue",ov_up_next:"Up Next",sec_hatchzip:"Auto-Extract Archives (HatchZip)",hint_hatchzip:"Automatically unpacks .zip / .7z / .rar downloads in-place with HatchZip as soon as aria2c finishes (progressively frees disk space so you don't need 2x storage).",lbl_hz_enable:"Auto-extract completed downloads with HatchZip",hint_hz_enable:"Runs HatchZip silently in the background right after a download hits 100% and tracks unpacking progress in Steam's Downloads page.",lbl_hz_keep:"Keep original archive (--keep-archive)",hint_hz_keep:"Off by default so HatchZip shrinks and removes the archive in-place while unpacking (saves disk space).",lbl_hz_path:"HatchZip Executable (hz.exe / hatchzip.exe)",btn_save_hz:"Save HatchZip Settings",badge_hz_found:"\u25CF HatchZip Ready",badge_hz_missing:"\u25CF Not Found",rv_free:"Free",rv_coming_soon:"Coming Soon",rv_coming_date:"Coming {date}",rv_loading:"Loading...",settings_title:"Steam External DL \u2014 Plugin Settings",settings_subtitle:"Manage Hydra JSON sources, choose your download manager (aria2c, FDM, IDM, JDownloader, etc.), and customize card styling.",btn_close:"Close",tab_sources:"Download Sources",tab_manager:"Download Manager",tab_debrid:"Debrid / Torrents",tab_appearance:"Appearance",badge_ready:"Ready",badge_setup:"Setup",badge_on:"On",badge_active:"Active",badge_local:"Local",badge_remote:"Remote",sec_add_sources:"Add Hydra JSON Download Sources",btn_browse_json:"Browse .json File(s)...",btn_selecting:"Selecting...",btn_open_sources_dir:"Open sources/ Folder",btn_rescan_folder:"Rescan Local Folder",btn_scanning:"Scanning...",ph_add_source:"Paste a .json file path, a folder of .json files, or a remote https://... URL",btn_add_source:"Add URL / Path",btn_adding:"Adding...",hint_drop_folder:"Local drop folder:",sec_registered_sources:"Registered Sources ({count})",btn_refresh_all:"Refresh All",btn_refreshing:"Refreshing...",ph_filter_sources:"Filter registered sources by name or path...",empty_loading_sources:"Loading configured sources...",empty_no_sources:"No download sources added yet. Click Browse .json File(s)... above to pick Hydra JSON files from your PC, paste a remote source URL, or drop files into sources/ and click Rescan Local Folder.",empty_no_filter_match:'No sources match "{query}".',meta_entries:"{count} entries",meta_updated:"Updated: {time}",meta_never:"Never",sec_open_mode:"How Links Open When Clicking Download",hint_open_mode:"Use Download Manager (FDM, IDM, etc.) or aria2c (Steam Queue) for direct downloads tracked right inside Steam's bottom bar and Downloads page, or Default Browser for web landing pages.",opt_download_manager:"Download Manager",opt_aria2_queue:"aria2c (Steam Queue)",opt_default_browser:"Default Browser",sec_download_location:"Download Location (aria2c / Steam Queue)",hint_download_location:"Choose the folder where aria2c (Steam Queue) saves downloaded files (you can also switch drives per-game directly on the Steam Store card).",btn_save:"Save",btn_saving:"Saving...",sec_search_dm:"Search PC for Download Managers",badge_dm_active:"\u25CF Active: {name}",badge_dm_missing:"\u25CF Not Configured",hint_search_dm:"Automatically scans Windows install folders, Registry, and PATH for FDM, Internet Download Manager (IDM), JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet, qBittorrent, and aria2c.",btn_search_dm:"Search for Download Managers",btn_searching_pc:"Searching PC...",btn_browse_exe:"Browse for .exe...",empty_no_dm:"No known download managers were automatically found on this PC. Click Browse for .exe... above to select any custom download manager executable.",btn_selected:"Selected",btn_use_this:"Use This",sec_active_dm_cfg:"Active Download Manager Configuration",lbl_display_name:"Display Name",lbl_exe_path:"Executable Path (.exe)",lbl_launch_args:"Launch Arguments (use {url} as placeholder)",btn_save_dm:"Save Download Manager",sec_debrid:"Cloud Debrid Service (for Torrents & Magnets)",badge_local_torrent:"Local Torrent Mode",hint_debrid:"Connect your own TorBox, Real-Debrid, or AllDebrid API key to cache/download magnets in the cloud, track live progress directly on the Steam Store page, and automatically send the finished direct link to your Download Manager.",lbl_debrid_provider:"Debrid Provider",opt_none_local:"None (Local)",lbl_api_key:"API Key ({provider})",ph_api_key:"Paste your API key here...",btn_show:"Show",btn_hide:"Hide",lbl_auto_send:"Auto-send to Download Manager when ready",hint_auto_send:"Automatically starts downloading the finished Debrid CDN link as soon as cloud progress reaches 100%.",btn_save_debrid:"Save Debrid Settings",btn_test_connection:"Test Connection",btn_testing:"Testing...",sec_card_theme:"Steam Store Card Theme",hint_auto_detected:"Auto-detected: {theme}",opt_theme_auto:"Auto",opt_theme_vanilla:"Vanilla Steam",opt_theme_space:"SpaceTheme",preview_title:"Download Example Game (External)",preview_vanilla_desc:"Vanilla Steam \u2014 Classic blue-slate gradient",preview_space_desc:"SpaceTheme \u2014 Matte dark charcoal & rounded controls",banner_open_mode_saved:'Primary button action set to "{label}".',banner_theme_saved:'Card theme set to "{theme}".',banner_dl_dir_saved:"Download folder set to {dir}",banner_removed_source:'Removed source "{name}".',upd_available_title:"Update Available: v{version}",upd_available_sub:"Current v{current} -> v{latest} on GitHub",upd_up_to_date:"Up to date (v{version})",upd_btn_check:"Check Updates",upd_btn_checking:"Checking...",upd_btn_update:"Update Now",upd_btn_updating:"Updating...",upd_btn_github:"GitHub",upd_btn_dismiss:"Dismiss",upd_done_restart:"Updated to v{version}! Restart Steam or reload plugins to apply.",upd_badge_pill:"\u2191 Update v{version}"},tr:{card_title:"{game} \u0130ndir (Harici)",tab_direct:"Do\u011Frudan",tab_torrents:"Torrentler",choose_link:"Ba\u011Flant\u0131 se\xE7 ({count}):",all_links:"T\xFCm Ba\u011Flant\u0131lar ({count})",save_to:"Kaydet:",browse:"G\xF6zat...",browsing:"Se\xE7iliyor...",select_download_source:"\u0130ndirme kayna\u011F\u0131 se\xE7in",select_torrent_source:"Torrent kayna\u011F\u0131 se\xE7in",checking_sources:"Harici kaynaklar kontrol ediliyor...",no_direct_links:"Do\u011Frudan ba\u011Flant\u0131 bulunamad\u0131",no_torrents_found:"Torrent bulunamad\u0131",no_external_sources:"Harici kaynak bulunamad\u0131.",open_plugin_settings:"Eklenti Ayarlar\u0131n\u0131 A\xE7",plugin_settings:"Eklenti Ayarlar\u0131",configure_settings:"Ayarlar\u0131 Yap\u0131land\u0131r",debrid_settings:"Debrid Ayarlar\u0131",setup_debrid:"Debrid Kur (TorBox / RD / AD)",direct_option_one:"{count} do\u011Frudan kaynak",direct_option_many:"{count} do\u011Frudan kaynak",torrent_option_one:"{count} torrent kayna\u011F\u0131",torrent_option_many:"{count} torrent kayna\u011F\u0131",btn_download:"\u0130ndir",btn_aria2_queue:"aria2c (Steam Kuyru\u011Fu)",btn_open_browser:"Taray\u0131c\u0131da A\xE7",btn_send_to_provider:"{provider} ile \u0130ndir",btn_queueing:"Ekleniyor...",btn_sending:"G\xF6nderiliyor...",btn_sending_to:"{provider} servisine g\xF6nderiliyor...",btn_opening:"A\xE7\u0131l\u0131yor...",tip_send_magnet_dm:"Magnet ba\u011Flant\u0131s\u0131n\u0131 {provider} yerine do\u011Frudan {manager} uygulamas\u0131na g\xF6nder",tip_send_dm:"Ba\u011Flant\u0131y\u0131 do\u011Frudan {manager} uygulamas\u0131na g\xF6nder",badge_torrent:"Torrent",badge_cached:"\u26A1 \xD6nbellekte",badge_uncached:"\xD6nbelleksiz",lbl_only_if_cached:"TorBox'ta yaln\u0131zca \xF6nbellekteki torrentleri ekle",hint_only_if_cached:"TorBox'a add_only_if_cached=true g\xF6nderir; b\xF6ylece \xF6nbellekte olmayan torrentler yanl\u0131\u015Fl\u0131kla kuyru\u011Fa eklenmez.",badge_direct_link:"Do\u011Frudan ba\u011Flant\u0131",badge_links_count:"{count} ba\u011Flant\u0131",status_label:"Durum:",status_checking:"Kontrol ediliyor...",status_ready_direct:"Do\u011Frudan indirmeye haz\u0131r",status_seeders:"{count} kaynak",tracker_zipping:"S\u0131k\u0131\u015Ft\u0131r\u0131l\u0131yor...",tracker_zip_download:"S\u0131k\u0131\u015Ft\u0131r ve \u0130ndir ({count} dosya)",tracker_download_via:"{target} ile \u0130ndir",tracker_refresh_tip:"Debrid durumunu yenile",tracker_dismiss_tip:"Takibi kapat",msg_queued_aria2:"aria2c kuyru\u011Funa eklendi \u2014 ilerlemeyi Steam alt \xE7ubu\u011Fundan ve \u0130ndirmeler sayfas\u0131ndan takip edebilirsiniz.",msg_queued_aria2_multi:"{ok}/{total} ba\u011Flant\u0131 aria2c (Steam Kuyru\u011Fu) i\xE7ine eklendi.",msg_queueing_aria2:"aria2c (Steam Kuyru\u011Fu) i\xE7ine ekleniyor...",msg_queueing_aria2_multi:"{count} ba\u011Flant\u0131 aria2c kuyru\u011Funa ekleniyor...",msg_save_folder_set:"\u0130ndirme klas\xF6r\xFC ayarland\u0131: {dir}",msg_sending_magnet:"Magnet {provider} servisine g\xF6nderiliyor...",msg_added_torrent:"Torrent {provider} servisine eklendi. \u0130lerleme a\u015Fa\u011F\u0131da takip ediliyor...",msg_zipping_torbox:"TorBox \xFCzerinde {count} dosya s\u0131k\u0131\u015Ft\u0131r\u0131l\u0131yor ve indirme ba\u011Flant\u0131s\u0131 al\u0131n\u0131yor...",msg_requesting_debrid:"{provider} \xFCzerinden indirme ba\u011Flant\u0131s\u0131 isteniyor...",msg_sent_debrid:"{provider} indirme ba\u011Flant\u0131s\u0131 {target} hedefine g\xF6nderildi.",msg_opening_browser:"Varsay\u0131lan taray\u0131c\u0131da a\xE7\u0131l\u0131yor...",msg_checking_link:"Ba\u011Flant\u0131 kontrol ediliyor ve {manager} uygulamas\u0131na g\xF6nderiliyor...",msg_sending_links:"{count} ba\u011Flant\u0131 {manager} uygulamas\u0131na g\xF6nderiliyor...",msg_webpage_detected:"Web sayfas\u0131 alg\u0131land\u0131 (HTTP {status}) \u2014 varsay\u0131lan taray\u0131c\u0131da a\xE7\u0131ld\u0131.",msg_sent_to_manager:"\u0130ndirme {manager} uygulamas\u0131na g\xF6nderildi.",msg_sent_multi_manager:"{count} ba\u011Flant\u0131 {manager} uygulamas\u0131na g\xF6nderildi.",msg_no_valid_links:"Se\xE7ilen \xF6\u011Fede ge\xE7erli indirme ba\u011Flant\u0131s\u0131 yok.",ov_downloading:"\u0130ND\u0130R\u0130L\u0130YOR",ov_extracting:"AYIKLANIYOR (HATCHZIP)",ov_paused:"DURAKLATILDI",ov_completed:"TAMAMLANDI",ov_error:"\u0130ND\u0130RME HATASI",ov_queued:"KUYRUKTA",ov_network:"A\u011E",ov_disk:"AYIKLAMA",ov_peak:"EN Y\xDCKSEK",ov_time_left:"KALAN S\xDCRE",ov_done:"Bitti",ov_downloaded:"\u0130ND\u0130R\u0130LD\u0130",ov_unpacked:"AYIKLANDI",ov_complete:"TAMAMLANDI",ov_paused_label:"Duraklat\u0131ld\u0131",ov_extracting_label:"Ay\u0131klan\u0131yor",ov_completed_label:"Tamamland\u0131",ov_direct_download:"Do\u011Frudan \u0130ndirme",ov_pause:"Duraklat",ov_resume:"Devam Et",ov_retry:"Tekrar Dene",ov_retry_tip:"Ba\u011Flant\u0131y\u0131 yenile ve kald\u0131\u011F\u0131 yerden devam et",ov_schedule:"Zamanla",ov_schedule_tip:"\u0130ndirme ba\u015Flang\u0131\xE7 zaman\u0131n\u0131 ayarla",ov_scheduled_in:"Zamanland\u0131 \xB7 {eta} sonra ba\u015Flayacak",ov_schedule_pick:"\u0130ndirmeyi ba\u015Flat:",ov_schedule_at:"veya saat",ov_schedule_set:"Ayarla",ov_schedule_clear:"Zamanlay\u0131c\u0131y\u0131 \u0130ptal Et",ov_open_folder:"Klas\xF6r\xFC A\xE7",ov_pause_tip:"\u0130ndirmeyi duraklat",ov_resume_tip:"\u0130ndirmeye devam et",ov_cancel_tip:"\u0130ndirmeyi iptal et",ov_remove_tip:"Kuyruktan kald\u0131r",ov_up_next:"S\u0131radaki",sec_hatchzip:"Ar\u015Fivleri Otomatik Ay\u0131kla (HatchZip)",hint_hatchzip:"aria2c indirmesi bitti\u011Fi anda .zip / .7z / .rar dosyalar\u0131n\u0131 HatchZip ile yerinde otomatik ay\u0131klar (ar\u015Fivi kademeli silerek 2 kat disk alan\u0131 gerektirmez).",lbl_hz_enable:"Tamamlanan indirmeleri HatchZip ile otomatik ay\u0131kla",hint_hz_enable:"\u0130ndirme %100'e ula\u015Ft\u0131\u011F\u0131nda HatchZip'i arka planda sessizce ba\u015Flat\u0131r ve ay\u0131klama ilerlemesini Steam \u0130ndirmeler sayfas\u0131nda g\xF6sterir.",lbl_hz_keep:"Orijinal ar\u015Fivi koru (--keep-archive)",hint_hz_keep:"Varsay\u0131lan olarak kapal\u0131d\u0131r; b\xF6ylece HatchZip ay\u0131klarken ar\u015Fivi yerinde k\xFC\xE7\xFClt\xFCp silerek disk alan\u0131ndan tasarruf eder.",lbl_hz_path:"HatchZip Uygulamas\u0131 (hz.exe / hatchzip.exe)",btn_save_hz:"HatchZip Ayarlar\u0131n\u0131 Kaydet",badge_hz_found:"\u25CF HatchZip Haz\u0131r",badge_hz_missing:"\u25CF Bulunamad\u0131",rv_free:"\xDCcretsiz",rv_coming_soon:"\xC7ok Yak\u0131nda",rv_coming_date:"\xC7\u0131k\u0131\u015F: {date}",rv_loading:"Y\xFCkleniyor...",settings_title:"Steam External DL \u2014 Eklenti Ayarlar\u0131",settings_subtitle:"Hydra JSON kaynaklar\u0131n\u0131 y\xF6netin, indirme y\xF6neticinizi (aria2c, FDM, IDM, JDownloader vb.) se\xE7in ve kart g\xF6r\xFCn\xFCm\xFCn\xFC \xF6zelle\u015Ftirin.",btn_close:"Kapat",tab_sources:"\u0130ndirme Kaynaklar\u0131",tab_manager:"\u0130ndirme Y\xF6neticisi",tab_debrid:"Debrid / Torrentler",tab_appearance:"G\xF6r\xFCn\xFCm",badge_ready:"Haz\u0131r",badge_setup:"Kurulum",badge_on:"A\xE7\u0131k",badge_active:"Aktif",badge_local:"Yerel",badge_remote:"Uzak",sec_add_sources:"Hydra JSON \u0130ndirme Kayna\u011F\u0131 Ekle",btn_browse_json:".json Dosyas\u0131 Se\xE7...",btn_selecting:"Se\xE7iliyor...",btn_open_sources_dir:"sources/ Klas\xF6r\xFCn\xFC A\xE7",btn_rescan_folder:"Yerel Klas\xF6r\xFC Tara",btn_scanning:"Taran\u0131yor...",ph_add_source:"Yerel .json dosya yolu, klas\xF6r yolu veya uzak https://... ba\u011Flant\u0131s\u0131 yap\u0131\u015Ft\u0131r\u0131n",btn_add_source:"URL / Yol Ekle",btn_adding:"Ekleniyor...",hint_drop_folder:"Yerel kaynak klas\xF6r\xFC:",sec_registered_sources:"Kay\u0131tl\u0131 Kaynaklar ({count})",btn_refresh_all:"T\xFCm\xFCn\xFC Yenile",btn_refreshing:"Yenileniyor...",ph_filter_sources:"Kay\u0131tl\u0131 kaynaklar\u0131 ada veya yola g\xF6re filtrele...",empty_loading_sources:"Yap\u0131land\u0131r\u0131lm\u0131\u015F kaynaklar y\xFCkleniyor...",empty_no_sources:"Hen\xFCz indirme kayna\u011F\u0131 eklenmedi. Bilgisayar\u0131n\u0131zdan Hydra JSON dosyalar\u0131 se\xE7mek i\xE7in yukar\u0131daki .json Dosyas\u0131 Se\xE7... d\xFC\u011Fmesine t\u0131klay\u0131n, uzak URL yap\u0131\u015Ft\u0131r\u0131n veya sources/ klas\xF6r\xFCne b\u0131rak\u0131p Yerel Klas\xF6r\xFC Tara deyin.",empty_no_filter_match:'"{query}" ile e\u015Fle\u015Fen kaynak yok.',meta_entries:"{count} kay\u0131t",meta_updated:"G\xFCncellendi: {time}",meta_never:"Hi\xE7",sec_open_mode:"\u0130ndir'e T\u0131kland\u0131\u011F\u0131nda Ba\u011Flant\u0131 Nas\u0131l A\xE7\u0131ls\u0131n",hint_open_mode:"Steam i\xE7inde canl\u0131 takip edilen indirmeler i\xE7in aria2c (Steam Kuyru\u011Fu), harici uygulamalar i\xE7in \u0130ndirme Y\xF6neticisi (FDM, IDM vb.) veya web sayfalar\u0131 i\xE7in Varsay\u0131lan Taray\u0131c\u0131 se\xE7in.",opt_download_manager:"\u0130ndirme Y\xF6neticisi",opt_aria2_queue:"aria2c (Steam Kuyru\u011Fu)",opt_default_browser:"Varsay\u0131lan Taray\u0131c\u0131",sec_download_location:"\u0130ndirme Konumu (aria2c / Steam Kuyru\u011Fu)",hint_download_location:"aria2c (Steam Kuyru\u011Fu) indirmelerinin kaydedilece\u011Fi klas\xF6r\xFC se\xE7in (oyun baz\u0131nda Steam Ma\u011Faza kart\u0131ndan da de\u011Fi\u015Ftirebilirsiniz).",btn_save:"Kaydet",btn_saving:"Kaydediliyor...",sec_search_dm:"Bilgisayarda \u0130ndirme Y\xF6neticisi Ara",badge_dm_active:"\u25CF Aktif: {name}",badge_dm_missing:"\u25CF Yap\u0131land\u0131r\u0131lmad\u0131",hint_search_dm:"Windows kurulum klas\xF6rlerini, Kay\u0131t Defteri'ni ve PATH'i FDM, IDM, JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet, qBittorrent ve aria2c i\xE7in otomatik tarar.",btn_search_dm:"\u0130ndirme Y\xF6neticilerini Ara",btn_searching_pc:"PC Taran\u0131yor...",btn_browse_exe:".exe Se\xE7...",empty_no_dm:"Bilgisayarda bilinen bir indirme y\xF6neticisi otomatik bulunamad\u0131. \xD6zel bir uygulama se\xE7mek i\xE7in yukar\u0131daki .exe Se\xE7... d\xFC\u011Fmesini kullan\u0131n.",btn_selected:"Se\xE7ili",btn_use_this:"Bunu Kullan",sec_active_dm_cfg:"Aktif \u0130ndirme Y\xF6neticisi Yap\u0131land\u0131rmas\u0131",lbl_display_name:"G\xF6r\xFCnen Ad",lbl_exe_path:"Uygulama Yolu (.exe)",lbl_launch_args:"Ba\u015Flatma Arg\xFCmanlar\u0131 (yer tutucu olarak {url} kullan\u0131n)",btn_save_dm:"\u0130ndirme Y\xF6neticisini Kaydet",sec_debrid:"Bulut Debrid Servisi (Torrent ve Magnetler \u0130\xE7in)",badge_local_torrent:"Yerel Torrent Modu",hint_debrid:"Magnet ba\u011Flant\u0131lar\u0131n\u0131 bulutta \xF6nbelle\u011Fe almak/indirmek, ilerlemeyi do\u011Frudan Steam Ma\u011Faza sayfas\u0131nda takip etmek ve bitince otomatik indirmek i\xE7in kendi TorBox, Real-Debrid veya AllDebrid API anahtar\u0131n\u0131z\u0131 ba\u011Flay\u0131n.",lbl_debrid_provider:"Debrid Sa\u011Flay\u0131c\u0131",opt_none_local:"Yok (Yerel)",lbl_api_key:"API Anahtar\u0131 ({provider})",ph_api_key:"API anahtar\u0131n\u0131z\u0131 buraya yap\u0131\u015Ft\u0131r\u0131n...",btn_show:"G\xF6ster",btn_hide:"Gizle",lbl_auto_send:"Haz\u0131r oldu\u011Funda otomatik indir",hint_auto_send:"Bulut ilerlemesi %100'e ula\u015Ft\u0131\u011F\u0131nda tamamlanan Debrid CDN ba\u011Flant\u0131s\u0131n\u0131 otomatik olarak indirmeye ba\u015Flar.",btn_save_debrid:"Debrid Ayarlar\u0131n\u0131 Kaydet",btn_test_connection:"Ba\u011Flant\u0131y\u0131 Test Et",btn_testing:"Test Ediliyor...",sec_card_theme:"Steam Ma\u011Faza Kart Temas\u0131",hint_auto_detected:"Otomatik alg\u0131lanan: {theme}",opt_theme_auto:"Otomatik",opt_theme_vanilla:"Vanilla Steam",opt_theme_space:"SpaceTheme",preview_title:"\xD6rnek Oyun \u0130ndir (Harici)",preview_vanilla_desc:"Vanilla Steam \u2014 Klasik mavi-gri gradyan",preview_space_desc:"SpaceTheme \u2014 Mat koyu k\xF6m\xFCr ve yuvarlat\u0131lm\u0131\u015F kontroller",banner_open_mode_saved:'Birincil indirme y\xF6ntemi "{label}" olarak ayarland\u0131.',banner_theme_saved:'Kart temas\u0131 "{theme}" olarak ayarland\u0131.',banner_dl_dir_saved:"\u0130ndirme klas\xF6r\xFC ayarland\u0131: {dir}",banner_removed_source:'"{name}" kayna\u011F\u0131 kald\u0131r\u0131ld\u0131.',upd_available_title:"G\xFCncelleme Mevcut: v{version}",upd_available_sub:"Mevcut v{current} -> GitHub'da v{latest}",upd_up_to_date:"G\xFCncel (v{version})",upd_btn_check:"G\xFCncellemeleri Denetle",upd_btn_checking:"Denetleniyor...",upd_btn_update:"\u015Eimdi G\xFCncelle",upd_btn_updating:"G\xFCncelleniyor...",upd_btn_github:"GitHub",upd_btn_dismiss:"Kapat",upd_done_restart:"v{version} s\xFCr\xFCm\xFCne g\xFCncellendi! Uygulamak i\xE7in Steam'i yeniden ba\u015Flat\u0131n.",upd_badge_pill:"\u2191 G\xFCncelle v{version}"}};function u(e,t,n){let r=hi(n),o=nf[r][e]??nf.en[e]??e;if(t)for(let[a,i]of Object.entries(t))o=o.replace(new RegExp(`\\{${a}\\}`,"g"),String(i));return o}var Ie="aria2-steam-bottom-bar",Rn="aria2-steam-downloads-card",rf="aria2-steam-overlay-styles",pn="data-aria2-hide-native-top",Jt="data-aria2-hide-native-status",uf="sedl_aria2_schedules_v1",wh=1e3,Oo=36,ot=new Map,rr=null,Fr=[];function xh(){try{let e=window.localStorage?.getItem(uf);if(!e)return;let t=JSON.parse(e);if(!t||typeof t!="object")return;let n=Date.now();for(let[r,o]of Object.entries(t))typeof o=="number"&&o>n-6e4&&ot.set(r,o)}catch{}}function or(){try{let e={};ot.forEach((t,n)=>{e[n]=t}),window.localStorage?.setItem(uf,JSON.stringify(e))}catch{}}function kh(e){let t=Math.max(0,Math.ceil(e/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60,a=i=>String(i).padStart(2,"0");return n>0?`${a(n)}:${a(r)}:${a(o)}`:`${a(r)}:${a(o)}`}var vi={DownloadsPage:"_1bq4x9pa4-9RLY-dXWUZTp",TopSection:"_373v1eWNyaPKhgnea9FZSt"},Gs=null,Qs=null,Or=new Map;function Sh(e){let t=Or.get(e.gid);t||(t={peakBps:0,history:new Array(Oo).fill(0)},Or.set(e.gid,t));let n=e.status==="active"||e.status==="extracting"?Math.max(0,e.speed_bps):0;return n>t.peakBps&&(t.peakBps=n),t.history.push(n),t.history.length>Oo&&t.history.splice(0,t.history.length-Oo),t}function Ch(e){Or.forEach((t,n)=>{e.has(n)||Or.delete(n)})}function Eh(){if(Gs)return Gs;try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.DownloadsPage=="string"&&typeof t.TopSection=="string"));if(e?.DownloadsPage)return Gs=e,e}}catch{}return vi}function Nh(){if(Qs)return Qs;let e={};try{if(typeof void 0=="function"){let t=(void 0)(n=>!!(n&&(typeof n.DownloadStatusContent=="string"||typeof n.DetailedDownloadProgress=="string"||typeof n.BottomBar=="string"&&(typeof n.DownloadStatus=="string"||typeof n.AddGameButton=="string"||typeof n.FriendsButton=="string"||typeof n.Queue=="string"))));if(t)return Object.assign(e,t),Qs=e,e}}catch{}return e}function pt(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"0 B";let n=["B","KB","MB","GB","TB"],r=t,o=0;for(;r>=1024&&o<n.length-1;)r/=1024,o++;if(o===0)return`${Math.round(r)} B`;let a=r>=100?0:r>=10?1:2;return`${r.toFixed(a)} ${n[o]}`}function Ys(e,t){if(t)return"100%";let n=Math.max(0,Math.min(99.9,e));return n<10?`${n.toFixed(1)}%`:`${Math.floor(n)}%`}function Dh(e,t,n){if(e<=0||t>=e||n<=0)return"--";let r=Math.ceil((e-t)/n);if(!Number.isFinite(r)||r<=0)return"--";let o=Math.floor(r/3600),a=Math.floor(r%3600/60),i=r%60;return o>0?`${o}h ${a}m`:a>0?`${a}m ${i}s`:`${i}s`}function yi(e){return e.game_title&&e.game_title.trim()?e.game_title.trim():e.name}function cf(e){let t=[],n=r=>{let o=(r||"").trim();o&&!t.includes(o)&&t.push(o)};return n(e.image_url),e.app_id&&(n(`https://cdn.akamai.steamstatic.com/steam/apps/${e.app_id}/header.jpg`),n(`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${e.app_id}/header.jpg`),n(`https://cdn.cloudflare.steamstatic.com/steam/apps/${e.app_id}/capsule_616x353.jpg`)),t}function Mh(e){let t=(e.dir||"").replace(/\//g,"\\").trim();return t&&e.game_title?t:e.total_bytes>0?pt(e.total_bytes):t||e.name}var of=`
/* ==========================================================================
   Steam External DL - Native Steam-Style aria2c Downloads Hero & Bottom Pill
   ========================================================================== */
[${pn}="1"] {
  display: none !important;
}

/* Keep layout footprint intact so Add a Game (left) and Friends & Chat (right) stay perfectly aligned */
[${Jt}="1"] {
  visibility: hidden !important;
  pointer-events: none !important;
}

/* Horizontal pill mode (Vanilla Steam bottom bar) */
#${Ie} {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 26px;
  max-width: 420px;
  padding: 0 10px 0 10px;
  margin: 0 8px;
  border-radius: 999px;
  background: #171a21;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  font-size: 11.5px;
  line-height: 1;
  flex-shrink: 1;
  min-width: 0;
  box-sizing: border-box;
  z-index: 25;
  cursor: pointer;
}

#${Ie}.aria2-pill-centered {
  position: absolute !important;
  left: 50% !important;
  top: 50% !important;
  transform: translate(-50%, -50%) !important;
  margin: 0 !important;
  z-index: 30 !important;
}

/* Custom bar inserted directly inside SpaceTheme's Userpanel (between User Profile & Notifications row) */
#${Ie}.aria2-pill-stacked {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  justify-content: center !important;
  gap: 5px !important;
  flex: 0 0 auto !important;
  width: 100% !important;
  max-width: 100% !important;
  height: auto !important;
  min-height: 42px !important;
  margin: 0 !important;
  padding: 7px 9px !important;
  border-radius: var(--st-border-radius, 8px) !important;
  background: rgb(var(--st-color-3, 26, 30, 38)) !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
  box-shadow: none !important;
  position: relative !important;
  visibility: visible !important;
  opacity: 1 !important;
  z-index: 2 !important;
  box-sizing: border-box !important;
  transition: background-color 0.15s ease, border-color 0.15s ease !important;
}

#${Ie}.aria2-pill-stacked:hover {
  background: rgb(var(--st-color-1, 34, 40, 52)) !important;
  border-color: rgba(26, 159, 255, 0.38) !important;
}

/* Give SpaceTheme's game list extra bottom breathing room while our bar is expanded inside Userpanel */
body:has(.userpanel-buttoncontainer):has(#${Ie}.aria2-pill-stacked) ._1ijTaXJJA5YWl_fW2IxcaT {
  margin-bottom: calc(90px + 6px + 52px + 16px) !important;
}

#${Ie}.aria2-pill-floating {
  position: fixed !important;
  left: 10px !important;
  bottom: 56px !important;
  width: 230px !important;
  max-width: calc(100vw - 24px) !important;
  padding: 8px 10px !important;
  border-radius: 8px !important;
  background: #14171e !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55) !important;
  z-index: 99999 !important;
}

.aria2-stacked-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  min-width: 0;
}

.aria2-stacked-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

#${Ie}.aria2-pill-stacked .aria2-pill-name {
  max-width: none;
  flex: 1;
  min-width: 0;
  font-size: 12px;
  font-weight: 500;
  color: #d8dee9;
}

#${Ie}.aria2-pill-stacked .aria2-pill-track {
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
}

#${Ie}.aria2-pill-stacked .aria2-pill-speed {
  font-size: 11px;
}

#${Ie}.aria2-pill-stacked .aria2-pill-pct {
  font-size: 11.5px;
}

#${Ie} * {
  box-sizing: border-box;
}

.aria2-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(26, 159, 255, 0.16);
  border: 1px solid rgba(26, 159, 255, 0.42);
  color: #66c0f4;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  flex-shrink: 0;
}

.aria2-pill-name {
  max-width: 135px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #f1f5f9;
  font-weight: 500;
}

.aria2-pill-track {
  display: block;
  width: 56px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
  flex-shrink: 0;
}

.aria2-pill-fill {
  display: block;
  height: 100%;
  min-width: 0;
  border-radius: 999px;
  background: #1a9fff;
  transition: width 0.3s ease;
}

.aria2-pill-fill.aria2-fill-paused {
  background: #d9a441;
}

.aria2-pill-fill.aria2-fill-extracting {
  background: #22c55e;
}

.aria2-pill-pct {
  color: #cbd5e1;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.aria2-pill-speed {
  color: #1a9fff;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.aria2-pill-speed.aria2-speed-paused {
  color: #d9a441;
}

.aria2-pill-speed.aria2-speed-extracting {
  color: #4ade80;
}

.aria2-pill-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: #f1f5f9;
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.14s ease, border-color 0.14s ease;
}

.aria2-pill-toggle:hover {
  background: rgba(26, 159, 255, 0.28);
  border-color: rgba(26, 159, 255, 0.6);
}

.aria2-pill-extra {
  color: #94a3b8;
  font-size: 10.5px;
  flex-shrink: 0;
}

/* ==========================================================================
   Steam Downloads Page - Native Active Game Download Hero + Queue
   ========================================================================== */
#${Rn} {
  margin: 14px 24px 16px 24px;
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

#${Rn} * {
  box-sizing: border-box;
}

.aria2-hero {
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  background: linear-gradient(115deg, #0d2542 0%, #101722 46%, #0f131b 100%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.aria2-hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: left center;
  filter: blur(28px) saturate(1.25);
  opacity: 0.34;
  transform: scale(1.14);
  pointer-events: none;
  mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.35) 55%, rgba(0, 0, 0, 0) 100%);
  -webkit-mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.35) 55%, rgba(0, 0, 0, 0) 100%);
}

.aria2-hero-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.aria2-hero-left {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
  flex: 1 1 320px;
}

.aria2-cover-wrap {
  width: 214px;
  height: 100px;
  border-radius: 7px;
  overflow: hidden;
  flex-shrink: 0;
  background: linear-gradient(135deg, #1b2838 0%, #0f1722 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.52);
  display: flex;
  align-items: center;
  justify-content: center;
}

.aria2-cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.aria2-cover-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: #66c0f4;
  opacity: 0.85;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.aria2-hero-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.aria2-hero-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #1a9fff;
}

.aria2-hero-kicker.aria2-kicker-paused {
  color: #f5c96b;
}

.aria2-hero-kicker.aria2-kicker-complete {
  color: #8ee052;
}

.aria2-hero-kicker.aria2-kicker-extracting {
  color: #4ade80;
}

.aria2-hero-kicker.aria2-kicker-error {
  color: #fca5a5;
}

.aria2-hero-title {
  margin: 0;
  font-size: 21px;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.aria2-hero-sub {
  font-size: 12px;
  color: #8f98a0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Native Steam NETWORK / PEAK / TIME LEFT telemetry + live graph */
.aria2-telemetry {
  display: flex;
  align-items: center;
  gap: 22px;
  flex-shrink: 0;
}

.aria2-stat-group {
  display: flex;
  align-items: center;
  gap: 22px;
}

.aria2-stat {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.aria2-stat-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #8f98a0;
}

.aria2-stat-dot-net {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: #1a9fff;
  display: inline-block;
}

.aria2-stat-dot-peak {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: #66c0f4;
  display: inline-block;
}

.aria2-stat-dot-eta {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: #5ba32b;
  display: inline-block;
}

.aria2-stat-value {
  font-size: 15px;
  font-weight: 600;
  color: #f8fafc;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.aria2-graph-wrap {
  width: 156px;
  height: 46px;
  padding: 5px 7px;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: flex-end;
}

.aria2-graph-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.aria2-hero-bottom {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 16px;
}

.aria2-hero-progress-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.aria2-bar-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.11);
  overflow: hidden;
}

.aria2-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #1a9fff 0%, #3fb5ff 100%);
  box-shadow: 0 0 10px rgba(26, 159, 255, 0.45);
  transition: width 0.35s ease;
}

.aria2-bar-fill.aria2-bar-paused {
  background: linear-gradient(90deg, #c9922c 0%, #e5b755 100%);
  box-shadow: none;
}

.aria2-bar-fill.aria2-bar-complete {
  background: linear-gradient(90deg, #5ba32b 0%, #75c93b 100%);
  box-shadow: 0 0 10px rgba(91, 163, 43, 0.4);
}

.aria2-bar-fill.aria2-bar-extracting {
  background: linear-gradient(90deg, #16a34a 0%, #4ade80 100%);
  box-shadow: 0 0 10px rgba(34, 197, 94, 0.45);
}

.aria2-bar-fill.aria2-bar-error {
  background: #ef4444;
  box-shadow: none;
}

.aria2-hero-progress-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-variant-numeric: tabular-nums;
}

.aria2-dl-bytes {
  color: #aeb8c4;
}

.aria2-dl-pct {
  color: #1a9fff;
}

.aria2-dl-pct.aria2-pct-paused {
  color: #f5c96b;
}

.aria2-dl-pct.aria2-pct-complete {
  color: #8ee052;
}

.aria2-dl-pct.aria2-pct-error {
  color: #fca5a5;
}

.aria2-hero-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.aria2-steam-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 36px;
  padding: 0 14px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.08);
  color: #eef3f8;
  font-size: 12.5px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.aria2-steam-btn:hover {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.aria2-steam-btn-primary {
  background: rgba(26, 159, 255, 0.22);
  border-color: rgba(26, 159, 255, 0.55);
  color: #8ed2ff;
}

.aria2-steam-btn-primary:hover {
  background: rgba(26, 159, 255, 0.36);
  color: #ffffff;
}

.aria2-steam-btn-icon {
  width: 36px;
  padding: 0;
}

.aria2-steam-btn-danger:hover {
  background: rgba(239, 68, 68, 0.28);
  border-color: rgba(239, 68, 68, 0.55);
  color: #fecaca;
}

.aria2-steam-btn-scheduled {
  background: rgba(124, 92, 255, 0.22);
  border-color: rgba(124, 92, 255, 0.55);
  color: #c4b5fd;
}

.aria2-steam-btn-scheduled:hover {
  background: rgba(124, 92, 255, 0.34);
  color: #ffffff;
}

.aria2-schedule-bar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 9px 12px;
  border-radius: 7px;
  background: rgba(124, 92, 255, 0.12);
  border: 1px solid rgba(124, 92, 255, 0.32);
  font-size: 12px;
  color: #e2e8f0;
}

.aria2-schedule-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.aria2-schedule-chip {
  height: 26px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.08);
  color: #f1f5f9;
  font-size: 11.5px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.aria2-schedule-chip:hover {
  background: rgba(124, 92, 255, 0.38);
  border-color: rgba(124, 92, 255, 0.7);
  color: #ffffff;
}

.aria2-schedule-time-input {
  height: 26px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(0, 0, 0, 0.35);
  color: #ffffff;
  font-size: 12px;
  font-family: inherit;
  color-scheme: dark;
}

.aria2-schedule-countdown {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: #c4b5fd;
  font-variant-numeric: tabular-nums;
}

/* Additional Queue Rows (styled like Steam's Scheduled / Up Next game rows) */
.aria2-queue-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.aria2-queue-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #e2e8f0;
  padding: 0 2px;
}

.aria2-queue-count {
  color: #8f98a0;
  font-weight: 500;
}

.aria2-queue-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 14px;
  border-radius: 8px;
  background: #171a21;
  border: 1px solid rgba(255, 255, 255, 0.07);
  transition: background 0.15s ease, border-color 0.15s ease;
}

.aria2-queue-row:hover {
  background: #1c212b;
  border-color: rgba(255, 255, 255, 0.13);
}

.aria2-thumb-wrap {
  width: 118px;
  height: 55px;
  border-radius: 5px;
  overflow: hidden;
  flex-shrink: 0;
  background: #0f141c;
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
}

.aria2-queue-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.aria2-queue-title {
  font-size: 14px;
  font-weight: 600;
  color: #f8fafc;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.aria2-queue-sub {
  font-size: 11.5px;
  color: #8f98a0;
  font-variant-numeric: tabular-nums;
}

.aria2-queue-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.aria2-queue-pct {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #cbd5e1;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
`;function af(){let e=[],t=n=>{n&&!e.includes(n)&&e.push(n)};try{let n=Reflect.get(globalThis,"g_PopupManager");if(n){let r=n.GetExistingPopup?.("SP Desktop_uid0")?.window;r&&!r.closed&&t(r.document);let o=n.GetExistingPopup?.("SP BPM_uid0")?.window;o&&!o.closed&&t(o.document);let a=n.GetPopups?.();if(Array.isArray(a))for(let l of a)l?.window&&!l.window.closed&&t(l.window.document);let i=n.m_mapPopups;i&&typeof i.forEach=="function"&&i.forEach(l=>{l?.window&&!l.window.closed&&t(l.window.document)})}}catch{}return typeof document<"u"&&document&&t(document),e}function pf(e){if(!e||!e.head)return;let t=e.getElementById(rf);t||(t=e.createElement("style"),t.id=rf,e.head.appendChild(t)),t.textContent!==of&&(t.textContent=of)}function Th(e){for(let t of e)t.querySelectorAll(`[${pn}="1"]`).forEach(n=>{n.removeAttribute(pn)}),t.querySelectorAll(`[${Jt}="1"]`).forEach(n=>{n.removeAttribute(Jt)})}function lf(e){for(let t of e)t.querySelectorAll(`[${pn}="1"]`).forEach(r=>r.removeAttribute(pn))}function sf(e){for(let t of e)t.querySelectorAll(`[${Jt}="1"]`).forEach(r=>r.removeAttribute(Jt))}function Hr(e,t){for(let n of e){let r=n.getElementById(t);r?.parentNode&&r.parentNode.removeChild(r)}}function _i(e){try{let t=e.ownerDocument?.defaultView,n=e.getBoundingClientRect();if(n.width<40||n.height<14)return!1;if(t){if(n.right<=0||n.bottom<=0||n.left>=t.innerWidth||n.top>=t.innerHeight)return!1;let a=t.getComputedStyle(e);if(a&&(a.display==="none"||a.visibility==="hidden"||Number(a.opacity)<=.05))return!1}let r=e.checkVisibility;if(typeof r=="function"&&!r.call(e,{checkOpacity:!0,checkVisibilityCSS:!0}))return!1;let o=e.ownerDocument;if(o&&typeof o.elementFromPoint=="function"){let a=Math.max(1,Math.min((t?.innerWidth||1e3)-1,n.left+n.width/2)),i=Math.max(1,Math.min((t?.innerHeight||800)-1,n.top+n.height/2)),l=o.elementFromPoint(a,i);if(l&&l!==e&&!e.contains(l)&&!l.contains(e))return!1}return!0}catch{return!1}}function Lh(){try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.AccountMenu=="string"&&(typeof t.NotificationsButton=="string"||typeof t.AnnouncementButton=="string"||typeof t.TitleBarControls=="string"||typeof t.Avatar=="string")));if(e?.AccountMenu)return e.AccountMenu}}catch{}return""}function Ah(e){let t=Lh();if(t)for(let n of e){let r=n.defaultView;if(!r)continue;let o=n.querySelector(`.${t}`);if(!o||!_i(o))continue;let a=o.getBoundingClientRect();if(a.left<r.innerWidth*.35&&a.bottom>=r.innerHeight-220&&a.height>=24&&a.height<=80)return{doc:n,profileEl:o}}for(let n of e){let r=n.defaultView;if(!r)continue;let o=n.querySelectorAll("img");for(let a=0;a<o.length;a++){let i=o[a],l=(i.currentSrc||i.src||"").toLowerCase(),s=i.getBoundingClientRect();if(s.width<20||s.width>56||s.height<20||s.height>56||Math.abs(s.width-s.height)>8||s.left>120||s.bottom<r.innerHeight-200||s.bottom>r.innerHeight-24||l&&!l.includes("avatar")&&!l.includes("steamcommunity")&&!l.includes("steamstatic"))continue;let p=i,h=i.parentElement;for(let y=0;y<6&&h&&h!==n.body;y++){let x=h.getBoundingClientRect();if(x.width<=360&&x.height<=76&&x.left<140)p=h,h=h.parentElement;else break}let m=p.getBoundingClientRect();if(m.width>=120&&m.height>=26&&_i(p))return{doc:n,profileEl:p}}}return null}function Ph(e){for(let o of e){let a=o.querySelector(".userpanel-buttoncontainer");if(a&&a.parentElement&&_i(a))return{doc:o,container:a.parentElement,insertBefore:a,stacked:!0}}let t=Ah(e);if(t){let{doc:o,profileEl:a}=t,i=o.defaultView,l=a.parentElement;if(l&&i){let s=i.getComputedStyle(a),p=i.getComputedStyle(l),h=s.position==="fixed"||s.position==="absolute",m=p.display.includes("flex")&&p.flexDirection==="row"&&p.flexWrap==="nowrap";if(!h&&!m)return{doc:o,container:l,insertAfter:a,flexOrder:s.order&&s.order!=="0"?s.order:"",stacked:!0};let y=a.getBoundingClientRect();return{doc:o,container:o.body,stacked:!0,floating:!0,floatRect:{left:Math.max(6,Math.round(y.left)),top:Math.round(y.bottom+4),width:Math.max(180,Math.round(y.width))}}}}let n=Nh(),r=[n.BottomBar?`.${n.BottomBar}`:"",n.BottomBarContainer?`.${n.BottomBarContainer}`:"",'[class*="bottombar_BottomBar_"]'].filter(Boolean);for(let o of e){let a=o.defaultView?.innerHeight||0;for(let i of r){let l=o.querySelector(i);if(l&&_i(l)){let s=l.getBoundingClientRect();if(a>0&&s.bottom<a-260)continue;let p=s.width>0&&s.width<380,h=null;if(!p&&(n.DownloadStatus&&(h=l.querySelector(`.${n.DownloadStatus}`)),h||(h=l.querySelector('[class*="DownloadStatus"]')),!h)){let m=Array.from(l.children);for(let y of m){if(y.id===Ie)continue;let x=(y.textContent||"").trim();if(/manage downloads|downloading|starting download/i.test(x)){h=y;break}}}return{doc:o,container:l,hideCenterEl:h,stacked:p,centered:!p}}}}for(let o of e)if(o.body&&o.defaultView&&o.defaultView.innerWidth>=400&&o.defaultView.innerHeight>=300)return{doc:o,container:o.body,stacked:!0,floating:!0};return null}function zh(e){let t=Eh(),n=[t.DownloadsPage?`.${t.DownloadsPage}`:"",`.${vi.DownloadsPage}`,'[class*="downloads_DownloadsPage_"]','[class*="downloadgraph_"]'].filter(Boolean),r=[t.TopSection?`:scope > .${t.TopSection}`:"",`:scope > .${vi.TopSection}`,t.TopSection?`.${t.TopSection}`:"",`.${vi.TopSection}`].filter(Boolean);for(let o of e)for(let a of n){let i=o.querySelector(a);if(i){let l=null;for(let s of r)if(l=i.querySelector(s),l)break;return{doc:o,container:i,topSection:l}}}return null}function Rh(e){let t=(e.textContent||"").replace(/\s+/g," ").trim();if(!t)return!0;let n=/NETWORK\s*0\s*B\/s/i.test(t),r=/DISK USAGE\s*0\s*B\/s/i.test(t),o=/\b\d+%\b/.test(t)&&/DOWNLOADING|VERIFYING|INSTALLING|PATCHING/i.test(t);return n&&r&&!o}function Bh(e){let t=e;if(typeof e=="string")try{t=JSON.parse(e)}catch{return[]}return Array.isArray(t)?t.filter(n=>!!(n&&typeof n=="object")).map(n=>({gid:String(n.gid??""),name:String(n.name??"Download"),dir:n.dir?String(n.dir):"",extract_dir:n.extract_dir?String(n.extract_dir):"",extracted:!!n.extracted,game_title:n.game_title?String(n.game_title):"",app_id:n.app_id?String(n.app_id):"",image_url:n.image_url?String(n.image_url):"",status:String(n.status??"waiting").toLowerCase(),total_bytes:Number(n.total_bytes??0)||0,completed_bytes:Number(n.completed_bytes??0)||0,speed_bps:Math.max(0,Number(n.speed_bps??0)||0),progress:Math.max(0,Math.min(100,Number(n.progress??0)||0))})).filter(n=>n.gid.length>0&&n.status!=="removed"):[]}function cn(e,t){let n="http://www.w3.org/2000/svg",r=e.createElementNS(n,"svg");if(r.setAttribute("width","15"),r.setAttribute("height","15"),r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("fill","none"),r.setAttribute("stroke","currentColor"),r.setAttribute("stroke-width","2.2"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),t==="clock"){let o=e.createElementNS(n,"circle");o.setAttribute("cx","12"),o.setAttribute("cy","12"),o.setAttribute("r","9");let a=e.createElementNS(n,"polyline");return a.setAttribute("points","12 7 12 12 15.5 14"),r.appendChild(o),r.appendChild(a),r}if(t==="pause"){let o=e.createElementNS(n,"rect");o.setAttribute("x","6"),o.setAttribute("y","4"),o.setAttribute("width","4"),o.setAttribute("height","16"),o.setAttribute("fill","currentColor");let a=e.createElementNS(n,"rect");a.setAttribute("x","14"),a.setAttribute("y","4"),a.setAttribute("width","4"),a.setAttribute("height","16"),a.setAttribute("fill","currentColor"),r.appendChild(o),r.appendChild(a)}else if(t==="play"){let o=e.createElementNS(n,"polygon");o.setAttribute("points","6 4 20 12 6 20 6 4"),o.setAttribute("fill","currentColor"),r.appendChild(o)}else if(t==="cancel"){let o=e.createElementNS(n,"line");o.setAttribute("x1","18"),o.setAttribute("y1","6"),o.setAttribute("x2","6"),o.setAttribute("y2","18");let a=e.createElementNS(n,"line");a.setAttribute("x1","6"),a.setAttribute("y1","6"),a.setAttribute("x2","18"),a.setAttribute("y2","18"),r.appendChild(o),r.appendChild(a)}else{let o=e.createElementNS(n,"path");o.setAttribute("d","M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4");let a=e.createElementNS(n,"polyline");a.setAttribute("points","7 10 12 15 17 10");let i=e.createElementNS(n,"line");i.setAttribute("x1","12"),i.setAttribute("y1","15"),i.setAttribute("x2","12"),i.setAttribute("y2","3"),r.appendChild(o),r.appendChild(a),r.appendChild(i)}return r}function Ih(e,t,n,r){let o="http://www.w3.org/2000/svg",a=e.createElementNS(o,"svg");a.setAttribute("class","aria2-graph-svg"),a.setAttribute("viewBox",`0 0 ${Oo*4} 36`),a.setAttribute("preserveAspectRatio","none");let i=Math.max(n,...t,1),l=r?"#d9a441":"#1a9fff";for(let s=0;s<t.length;s++){let p=Math.max(0,Math.min(1,t[s]/i)),h=t[s]>0?Math.max(2,Math.round(p*34)):1,m=e.createElementNS(o,"rect");m.setAttribute("x",String(s*4)),m.setAttribute("y",String(36-h)),m.setAttribute("width","2.6"),m.setAttribute("height",String(h)),m.setAttribute("rx","1"),m.setAttribute("fill",l),m.setAttribute("opacity",t[s]>0?String(.45+.55*p):"0.14"),a.appendChild(m)}return a}function df(e,t,n,r){let o=e.createElement("div");o.className=n?"aria2-thumb-wrap":"aria2-cover-wrap";let a=cf(t),i=0,l=()=>{o.textContent="";let p=e.createElement("div");p.className="aria2-cover-placeholder",p.appendChild(cn(e,"download")),o.appendChild(p)};if(a.length===0)return l(),o;let s=e.createElement("img");return s.className="aria2-cover-img",s.alt=yi(t),s.src=a[0],s.addEventListener("load",()=>{r&&s.src&&r(s.src)}),s.addEventListener("error",()=>{i+=1,i<a.length?s.src=a[i]:l()}),o.appendChild(s),o}var Tt=null;function $h(e,t,n,r){let o=t.filter(B=>B.status==="active"||B.status==="extracting"||B.status==="waiting"||B.status==="paused");if(o.length===0){Tt=null,sf(e),Hr(e,Ie);return}let a=Ph(e);if(!a){Tt=null,sf(e),Hr(e,Ie);return}let{doc:i,container:l,insertAfter:s,insertBefore:p,hideCenterEl:h,flexOrder:m,stacked:y,centered:x,floating:w,floatRect:k}=a;pf(i);for(let B of e)if(B!==i){let ne=B.getElementById(Ie);ne?.parentNode&&ne.parentNode.removeChild(ne),B.querySelectorAll(`[${Jt}="1"]`).forEach(X=>{X.removeAttribute(Jt)})}if(i.querySelectorAll(`[${Jt}="1"]`).forEach(B=>{B!==h&&B.removeAttribute(Jt)}),x){let B=i.defaultView;B&&B.getComputedStyle(l).position==="static"&&(l.style.position="relative"),h&&h.setAttribute(Jt,"1")}let I=o.find(B=>B.status==="active"||B.status==="extracting")||o[0],g=yi(I),f=I.status==="paused",v=I.status==="extracting",b=o.reduce((B,ne)=>B+(ne.status==="active"||ne.status==="extracting"?ne.speed_bps:0),0),N=hi(i),L=Ys(I.progress,!1),T=f?u("ov_paused_label",void 0,i):v?b>0?`${pt(b)}/s`:u("ov_extracting_label",void 0,i):`${pt(b)}/s`,z=`${N}|${I.gid}|${I.status}|${y?"S":"H"}|${x?"C":"N"}|${w?"F":"I"}`,A=B=>{p&&p.parentNode===l?B.nextSibling!==p&&p.insertAdjacentElement("beforebegin",B):s&&s.parentNode===l?s.nextSibling!==B&&s.insertAdjacentElement("afterend",B):B.parentNode!==l&&l.appendChild(B),B.style.order=m||"",w&&k?(B.style.setProperty("left",`${k.left}px`,"important"),B.style.setProperty("top",`${k.top}px`,"important"),B.style.setProperty("bottom","auto","important"),B.style.setProperty("width",`${k.width}px`,"important")):(B.style.removeProperty("left"),B.style.removeProperty("top"),B.style.removeProperty("bottom"),B.style.removeProperty("width"))},M=i.getElementById(Ie);if(!M||M.parentNode!==l||!Tt||Tt.sig!==z){M||(M=i.createElement("div"),M.id=Ie,M.setAttribute("role","status"),M.addEventListener("click",()=>{try{Reflect.get(globalThis,"SteamClient")?.URL?.ExecuteSteamURL?.("steam://open/downloads")}catch{}})),A(M),M.className=y?w?"aria2-pill-stacked aria2-pill-floating":"aria2-pill-stacked":x?"aria2-pill-centered":"",M.textContent="";let B=i.createElement("span");B.className="aria2-pill-name";let ne=i.createElement("span");ne.className="aria2-pill-track";let X=i.createElement("span");X.className=`aria2-pill-fill${v?" aria2-fill-extracting":f?" aria2-fill-paused":""}`,ne.appendChild(X);let ke=i.createElement("span");ke.className="aria2-pill-pct";let ee=i.createElement("span");ee.className=`aria2-pill-speed${v?" aria2-speed-extracting":f?" aria2-speed-paused":""}`;let Ae=i.createElement("button");Ae.type="button",Ae.className="aria2-pill-toggle",Ae.title=f?u("ov_resume_tip",void 0,i):u("ov_pause_tip",void 0,i),Ae.setAttribute("aria-label",Ae.title),Ae.textContent=f?"\u25B6":"\u275A\u275A",Ae.addEventListener("click",pe=>{pe.stopPropagation(),pe.preventDefault(),(f?n.resume(I.gid):n.pause(I.gid)).finally(r)});let Je=i.createElement("span");if(Je.className="aria2-pill-extra",y){let pe=i.createElement("div");pe.className="aria2-stacked-top";let le=i.createElement("div");le.className="aria2-stacked-right",le.appendChild(ee),le.appendChild(ke),le.appendChild(Je),le.appendChild(Ae),pe.appendChild(B),pe.appendChild(le),M.appendChild(pe),M.appendChild(ne)}else{let pe=i.createElement("span");pe.className="aria2-badge",pe.textContent="aria2",M.appendChild(pe),M.appendChild(B),M.appendChild(ne),M.appendChild(ke),M.appendChild(ee),M.appendChild(Ae),M.appendChild(Je)}Tt={sig:z,nameEl:B,fillEl:X,pctEl:ke,speedEl:ee,extraEl:Je}}else A(M);M.title=`${g} \u2014 ${pt(I.completed_bytes)}${I.total_bytes>0?` / ${pt(I.total_bytes)}`:""} (${L} \xB7 ${T})`,Tt.nameEl.textContent=g,Tt.fillEl.style.width=`${I.progress}%`,Tt.pctEl.textContent=L,Tt.speedEl.textContent=T,Tt.extraEl.textContent=o.length>1?`+${o.length-1}`:"",Tt.extraEl.style.display=o.length>1?"":"none"}var je=null;function Fh(e,t,n,r){if(t.length===0){je=null,lf(e),Hr(e,Rn);return}let o=zh(e);if(!o){je=null,lf(e),Hr(e,Rn);return}let{doc:a,container:i,topSection:l}=o;pf(a);for(let A of e)if(A!==a){let M=A.getElementById(Rn);M?.parentNode&&M.parentNode.removeChild(M),A.querySelectorAll(`[${pn}="1"]`).forEach(ne=>ne.removeAttribute(pn))}l&&(Rh(l)?l.setAttribute(pn,"1"):l.removeAttribute(pn));let s=a.getElementById(Rn);s?(s.parentNode!==i||i.firstElementChild!==s)&&i.prepend(s):(s=a.createElement("section"),s.id=Rn,s.setAttribute("aria-label","Active Download"),i.prepend(s));let p=A=>A==="active"?0:A==="extracting"?1:A==="paused"?2:A==="waiting"?3:A==="complete"?4:5,h=[...t].sort((A,M)=>p(A.status)-p(M.status)),m=h[0],y=h.slice(1),x=hi(a),w=ot.has(m.gid),k=rr===m.gid,I=x+"|"+(w?"S1":"S0")+"|"+(k?"P1":"P0")+"|"+h.map(A=>`${A.gid}:${A.status}:${A.extracted?"1":"0"}:${A.image_url||""}:${A.game_title||A.name}`).join("|"),g=m.status==="active",f=m.status==="extracting",v=m.status==="paused",b=m.status==="complete",N=m.status==="error",L=Or.get(m.gid)||{peakBps:m.speed_bps,history:new Array(Oo).fill(0)};if(!je||je.sig!==I||s.childElementCount===0){s.textContent="";let A=a.createElement("div");A.className="aria2-hero";let M=a.createElement("div");M.className="aria2-hero-bg";let B=cf(m)[0];B&&(M.style.backgroundImage=`url("${B}")`),A.appendChild(M);let ne=a.createElement("div");ne.className="aria2-hero-top";let X=a.createElement("div");X.className="aria2-hero-left",X.appendChild(df(a,m,!1,R=>{M.style.backgroundImage=`url("${R}")`}));let ke=a.createElement("div");ke.className="aria2-hero-info";let ee=a.createElement("div");ee.className=`aria2-hero-kicker${f?" aria2-kicker-extracting":v?" aria2-kicker-paused":b?" aria2-kicker-complete":N?" aria2-kicker-error":""}`,ee.textContent=g?u("ov_downloading",void 0,a):f?u("ov_extracting",void 0,a):v?u("ov_paused",void 0,a):b?u("ov_completed",void 0,a):N?u("ov_error",void 0,a):u("ov_queued",void 0,a);let Ae=a.createElement("h2");Ae.className="aria2-hero-title";let Je=yi(m);Ae.textContent=Je,Ae.title=`${Je}
${m.name}`;let pe=a.createElement("div");pe.className="aria2-hero-sub",pe.textContent=Mh(m),pe.title=m.name,ke.appendChild(ee),ke.appendChild(Ae),ke.appendChild(pe),X.appendChild(ke);let le=a.createElement("div");le.className="aria2-telemetry";let Lt=a.createElement("div");Lt.className="aria2-stat-group";let te=(R,Ee)=>{let oe=a.createElement("div");oe.className="aria2-stat";let ae=a.createElement("div");ae.className="aria2-stat-label";let ie=a.createElement("span");ie.className=Ee,ae.appendChild(ie),ae.appendChild(a.createTextNode(R));let he=a.createElement("div");return he.className="aria2-stat-value",oe.appendChild(ae),oe.appendChild(he),{box:oe,val:he}},At=te(f?u("ov_disk",void 0,a):u("ov_network",void 0,a),f?"aria2-stat-dot-eta":"aria2-stat-dot-net"),fe=te(u("ov_peak",void 0,a),"aria2-stat-dot-peak"),at=te(u("ov_time_left",void 0,a),"aria2-stat-dot-eta");Lt.appendChild(At.box),Lt.appendChild(fe.box),Lt.appendChild(at.box);let qt=a.createElement("div");qt.className="aria2-graph-wrap",le.appendChild(Lt),le.appendChild(qt),ne.appendChild(X),ne.appendChild(le),A.appendChild(ne);let Pt=a.createElement("div");Pt.className="aria2-hero-bottom";let Xe=a.createElement("div");Xe.className="aria2-hero-progress-col";let wt=a.createElement("div");wt.className="aria2-bar-track";let xt=a.createElement("div");xt.className=`aria2-bar-fill${f?" aria2-bar-extracting":b?" aria2-bar-complete":v?" aria2-bar-paused":N?" aria2-bar-error":""}`,wt.appendChild(xt);let W=a.createElement("div");W.className="aria2-hero-progress-meta";let fn=a.createElement("span");fn.className="aria2-dl-bytes";let $e=a.createElement("span");$e.className=`aria2-dl-pct${v?" aria2-pct-paused":b?" aria2-pct-complete":N?" aria2-pct-error":""}`,W.appendChild(fn),W.appendChild($e),Xe.appendChild(wt),Xe.appendChild(W);let ft=a.createElement("div");if(ft.className="aria2-hero-actions",g||m.status==="waiting"){let R=a.createElement("button");R.type="button",R.className="aria2-steam-btn",R.title=u("ov_pause_tip",void 0,a),R.appendChild(cn(a,"pause")),R.appendChild(a.createTextNode(u("ov_pause",void 0,a))),R.addEventListener("click",()=>{n.pause(m.gid).finally(r)}),ft.appendChild(R)}else if(v){let R=a.createElement("button");R.type="button",R.className="aria2-steam-btn aria2-steam-btn-primary",R.title=u("ov_resume_tip",void 0,a),R.appendChild(cn(a,"play")),R.appendChild(a.createTextNode(u("ov_resume",void 0,a))),R.addEventListener("click",()=>{ot.delete(m.gid),or(),n.resume(m.gid).finally(r)}),ft.appendChild(R)}else if(N&&n.retry){let R=a.createElement("button");R.type="button",R.className="aria2-steam-btn aria2-steam-btn-primary",R.title=u("ov_retry_tip",void 0,a),R.appendChild(cn(a,"play")),R.appendChild(a.createTextNode(u("ov_retry",void 0,a))),R.addEventListener("click",()=>{n.retry?.(m.gid).finally(r)}),ft.appendChild(R)}else if(b&&n.openFolder&&(m.extract_dir||m.dir)){let R=a.createElement("button");R.type="button",R.className="aria2-steam-btn aria2-steam-btn-primary",R.title=m.extract_dir||m.dir||"",R.textContent=u("ov_open_folder",void 0,a),R.addEventListener("click",()=>{n.openFolder?.(m.extract_dir||m.dir||"")}),ft.appendChild(R)}if(g||v||m.status==="waiting"){let R=a.createElement("button");R.type="button",R.className=`aria2-steam-btn aria2-steam-btn-icon${w||k?" aria2-steam-btn-scheduled":""}`,R.title=u("ov_schedule_tip",void 0,a),R.setAttribute("aria-label",R.title),R.appendChild(cn(a,"clock")),R.addEventListener("click",()=>{rr=rr===m.gid?null:m.gid,r()}),ft.appendChild(R)}let Se=a.createElement("button");Se.type="button",Se.className="aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-danger",Se.title=b||N?u("ov_remove_tip",void 0,a):u("ov_cancel_tip",void 0,a),Se.setAttribute("aria-label",Se.title),Se.appendChild(cn(a,"cancel")),Se.addEventListener("click",()=>{ot.delete(m.gid),rr===m.gid&&(rr=null),or(),n.remove(m.gid).finally(r)}),ft.appendChild(Se),Pt.appendChild(Xe),Pt.appendChild(ft),A.appendChild(Pt);let zt=null;if(w||k){let R=a.createElement("div");R.className="aria2-schedule-bar";let Ee=oe=>{ot.set(m.gid,oe),rr=null,or(),m.status==="active"||m.status==="waiting"?n.pause(m.gid).finally(r):r()};if(k){let oe=a.createElement("div");oe.className="aria2-schedule-group";let ae=a.createElement("span");ae.textContent=u("ov_schedule_pick",void 0,a),oe.appendChild(ae);for(let[D,Ve]of[["15m",15],["30m",30],["1h",60],["2h",120],["4h",240]]){let be=a.createElement("button");be.type="button",be.className="aria2-schedule-chip",be.textContent=D,be.addEventListener("click",()=>Ee(Date.now()+Ve*60*1e3)),oe.appendChild(be)}let ie=a.createElement("div");ie.className="aria2-schedule-group";let he=a.createElement("span");he.textContent=u("ov_schedule_at",void 0,a);let $=a.createElement("input");$.type="time",$.className="aria2-schedule-time-input";let F=new Date(Date.now()+60*60*1e3);$.value=`${String(F.getHours()).padStart(2,"0")}:${String(F.getMinutes()).padStart(2,"0")}`;let Fe=a.createElement("button");Fe.type="button",Fe.className="aria2-schedule-chip",Fe.textContent=u("ov_schedule_set",void 0,a),Fe.addEventListener("click",()=>{let[D,Ve]=($.value||"").split(":").map(Ne=>Number.parseInt(Ne,10));if(Number.isNaN(D)||Number.isNaN(Ve))return;let be=new Date;be.setHours(D,Ve,0,0),be.getTime()<=Date.now()+5e3&&be.setDate(be.getDate()+1),Ee(be.getTime())}),ie.appendChild(he),ie.appendChild($),ie.appendChild(Fe),R.appendChild(oe),R.appendChild(ie)}else if(w){zt=a.createElement("span"),zt.className="aria2-schedule-countdown";let oe=a.createElement("button");oe.type="button",oe.className="aria2-schedule-chip",oe.textContent=u("ov_schedule_clear",void 0,a),oe.addEventListener("click",()=>{ot.delete(m.gid),or(),r()}),R.appendChild(zt),R.appendChild(oe)}A.appendChild(R)}s.appendChild(A);let Rt=new Map;if(y.length>0){let R=a.createElement("div");R.className="aria2-queue-section";let Ee=a.createElement("div");Ee.className="aria2-queue-heading",Ee.appendChild(a.createTextNode(`${u("ov_up_next",void 0,a)} `));let oe=a.createElement("span");oe.className="aria2-queue-count",oe.textContent=`(${y.length})`,Ee.appendChild(oe),R.appendChild(Ee);for(let ae of y){let ie=ae.status==="active",he=ae.status==="paused",$=ae.status==="complete",F=ae.status==="error",Fe=a.createElement("div");Fe.className="aria2-queue-row",Fe.appendChild(df(a,ae,!0));let D=a.createElement("div");D.className="aria2-queue-info";let Ve=a.createElement("div");Ve.className="aria2-queue-title",Ve.textContent=yi(ae),Ve.title=ae.name;let be=a.createElement("div");be.className="aria2-queue-sub";let Ne=a.createElement("div");Ne.className="aria2-bar-track",Ne.style.height="5px";let mt=a.createElement("div");mt.className=`aria2-bar-fill${$?" aria2-bar-complete":he?" aria2-bar-paused":F?" aria2-bar-error":""}`,Ne.appendChild(mt),D.appendChild(Ve),D.appendChild(be),D.appendChild(Ne);let Pe=a.createElement("div");Pe.className="aria2-queue-right";let $n=a.createElement("span");if($n.className="aria2-queue-pct",Pe.appendChild($n),ie||ae.status==="waiting"){let De=a.createElement("button");De.type="button",De.className="aria2-steam-btn aria2-steam-btn-icon",De.title=u("ov_pause_tip",void 0,a),De.appendChild(cn(a,"pause")),De.addEventListener("click",()=>{n.pause(ae.gid).finally(r)}),Pe.appendChild(De)}else if(he){let De=a.createElement("button");De.type="button",De.className="aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-primary",De.title=u("ov_resume_tip",void 0,a),De.appendChild(cn(a,"play")),De.addEventListener("click",()=>{n.resume(ae.gid).finally(r)}),Pe.appendChild(De)}let qe=a.createElement("button");qe.type="button",qe.className="aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-danger",qe.title=$||F?u("ov_remove_tip",void 0,a):u("ov_cancel_tip",void 0,a),qe.appendChild(cn(a,"cancel")),qe.addEventListener("click",()=>{n.remove(ae.gid).finally(r)}),Pe.appendChild(qe),Fe.appendChild(D),Fe.appendChild(Pe),R.appendChild(Fe),Rt.set(ae.gid,{gid:ae.gid,subEl:be,fillEl:mt,pctEl:$n})}s.appendChild(R)}je={sig:I,netVal:At.val,peakVal:fe.val,etaVal:at.val,graphWrap:qt,barFill:xt,bytesSpan:fn,pctSpan:$e,schedCountdownEl:zt,queueRows:Rt}}if(je.schedCountdownEl){let A=ot.get(m.gid);if(A){let M=kh(A-Date.now());je.schedCountdownEl.textContent=u("ov_scheduled_in",{eta:M},a)}}je.netVal.textContent=g||f?`${pt(m.speed_bps)}/s`:"0 B/s",je.peakVal.textContent=`${pt(L.peakBps)}/s`,je.etaVal.textContent=b?u("ov_done",void 0,a):g||f?Dh(m.total_bytes,m.completed_bytes,m.speed_bps):"--",je.graphWrap.textContent="",je.graphWrap.appendChild(Ih(a,L.history,L.peakBps,v)),je.barFill.style.width=`${b?100:m.progress}%`;let T=f?u("ov_unpacked",void 0,a):u("ov_downloaded",void 0,a),z=u("ov_complete",void 0,a);je.bytesSpan.textContent=m.total_bytes>0?`${pt(m.completed_bytes)} / ${pt(m.total_bytes)} ${T}`:`${pt(m.completed_bytes)} ${T}`,je.pctSpan.textContent=`${Ys(m.progress,b)} ${z}`;for(let A of y){let M=je.queueRows.get(A.gid);if(!M)continue;let B=A.status==="active",ne=A.status==="paused",X=A.status==="complete",ke=A.total_bytes>0?`${pt(A.completed_bytes)} / ${pt(A.total_bytes)}`:pt(A.completed_bytes);M.subEl.textContent=B?`${ke} \xB7 ${pt(A.speed_bps)}/s`:X?`${ke} \xB7 ${u("ov_completed_label",void 0,a)}`:ne?`${ke} \xB7 ${u("ov_paused_label",void 0,a)}`:ke,M.fillEl.style.width=`${X?100:A.progress}%`,M.pctEl.textContent=`${Ys(A.progress,X)} ${z}`}}function Oh(e,t){try{let r=Reflect.get(globalThis,"SteamClient")?.Downloads;if(!r)return()=>{};let o=r.EnableAllDownloads,a=r.ResumeAppUpdate,i=r.PauseAppUpdate;return typeof o=="function"&&(r.EnableAllDownloads=function(l,s){let p=o.apply(this,arguments);try{if(l===!0){let h=Fr.filter(m=>m.status==="paused");for(let m of h)ot.delete(m.gid),e.resume(m.gid).finally(t);h.length>0&&or()}else if(l===!1){let h=Fr.filter(m=>m.status==="active");for(let m of h)e.pause(m.gid).finally(t)}}catch{}return p}),typeof a=="function"&&(r.ResumeAppUpdate=function(l,s){let p=a.apply(this,arguments);try{let h=String(l||"");for(let m of Fr)m.status==="paused"&&m.app_id&&m.app_id===h&&(ot.delete(m.gid),or(),e.resume(m.gid).finally(t))}catch{}return p}),typeof i=="function"&&(r.PauseAppUpdate=function(l,s){let p=i.apply(this,arguments);try{let h=String(l||"");for(let m of Fr)m.status==="active"&&m.app_id&&m.app_id===h&&e.pause(m.gid).finally(t)}catch{}return p}),()=>{try{o&&(r.EnableAllDownloads=o),a&&(r.ResumeAppUpdate=a),i&&(r.PauseAppUpdate=i)}catch{}}}catch{return()=>{}}}function ff(e){let t=!1,n=!1;xh();let r=()=>{window.setTimeout(()=>{a()},120)},o=Oh(e,r),a=async()=>{if(!(t||n)){n=!0;try{let l=await e.getDownloads();if(t)return;let s=Bh(l);Fr=s;let p=new Set,h=Date.now(),m=!1;for(let x of s){p.add(x.gid),Sh(x);let w=ot.get(x.gid);w!==void 0&&(x.status==="complete"||x.status==="extracting"||x.status==="error"?(ot.delete(x.gid),m=!0):h>=w&&(ot.delete(x.gid),m=!0,x.status==="paused"&&e.resume(x.gid).finally(r)))}ot.forEach((x,w)=>{p.has(w)||(ot.delete(w),m=!0)}),m&&or(),Ch(p);let y=af();$h(y,s,e,r),Fh(y,s,e,r)}catch{}finally{n=!1}}};a();let i=window.setInterval(()=>{a()},wh);return()=>{t=!0,window.clearInterval(i),o(),Or.clear(),Fr=[],rr=null,Tt=null,je=null;let l=af();Th(l),Hr(l,Ie),Hr(l,Rn)}}var Bn="fdm-steam-bottom-bar",In="fdm-steam-downloads-card",mf="fdm-steam-overlay-styles",Hh=1e3,bi={DownloadsPage:"_1bq4x9pa4-9RLY-dXWUZTp",TopSection:"_373v1eWNyaPKhgnea9FZSt",SectionList:"OINnOU8K5HzPe2nzczpZi",ItemLists:"_1ugNiylO2vKXhirsGocAxa"},Zs=null,Js=null;function Uh(){if(Zs)return Zs;try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.DownloadsPage=="string"&&typeof t.TopSection=="string"));if(e?.DownloadsPage)return Zs=e,e}}catch{}return bi}function jh(){if(Js)return Js;try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.BottomBar=="string"&&(typeof t.DownloadStatus=="string"||typeof t.DownloadStatusContent=="string"||typeof t.AddGameButton=="string")));if(e?.BottomBar)return Js=e,e}}catch{}return{}}function ar(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"0 B";let n=["B","KB","MB","GB","TB"],r=t,o=0;for(;r>=1024&&o<n.length-1;)r/=1024,o++;if(o===0)return`${Math.round(r)} B`;let a=r>=100?0:r>=10?1:2;return`${r.toFixed(a)} ${n[o]}`}var gf=`
/* ==========================================================================
   Steam External DL - FDM Live Progress Overlay (Vanilla Steam & SpaceTheme)
   ========================================================================== */
#${Bn} {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 24px;
  max-width: 340px;
  padding: 0 10px;
  margin: 0 8px;
  border-radius: 999px;
  background: rgba(18, 22, 29, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  font-size: 11.5px;
  line-height: 1;
  flex-shrink: 1;
  min-width: 0;
  box-sizing: border-box;
  z-index: 20;
}

#${Bn} * {
  box-sizing: border-box;
}

.fdm-pill-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 6px;
  border-radius: 999px;
  background: rgba(26, 159, 255, 0.18);
  border: 1px solid rgba(26, 159, 255, 0.45);
  color: #66c0f4;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  flex-shrink: 0;
}

.fdm-pill-name {
  max-width: 115px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #f1f5f9;
  font-weight: 500;
}

.fdm-pill-track {
  width: 58px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
  flex-shrink: 0;
}

.fdm-pill-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #1a9fff 0%, #58c2ff 100%);
  transition: width 0.35s ease;
}

.fdm-pill-pct {
  color: #cbd5e1;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.fdm-pill-speed {
  color: #1a9fff;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.fdm-pill-extra {
  color: #94a3b8;
  font-size: 10.5px;
  flex-shrink: 0;
}

/* Downloads Page Queue Card */
#${In} {
  margin: 12px 24px 16px 24px;
  padding: 16px 18px;
  border-radius: 8px;
  background: rgba(18, 22, 29, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  box-sizing: border-box;
}

#${In} * {
  box-sizing: border-box;
}

.fdm-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.fdm-card-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fdm-card-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #f8fafc;
  letter-spacing: 0.02em;
}

.fdm-card-count {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
}

.fdm-queue-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fdm-queue-row {
  padding: 10px 12px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.fdm-queue-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.fdm-queue-name {
  font-size: 13px;
  font-weight: 600;
  color: #f8fafc;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1;
}

.fdm-queue-meta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.fdm-queue-bytes {
  color: #94a3b8;
}

.fdm-queue-speed {
  color: #1a9fff;
  font-weight: 600;
}

.fdm-queue-completed {
  color: #5ba32b;
  font-weight: 600;
}

.fdm-queue-queued {
  color: #94a3b8;
  font-weight: 500;
}

.fdm-queue-bar-track {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.fdm-queue-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: #1a9fff;
  transition: width 0.35s ease;
}

.fdm-queue-bar-fill.fdm-bar-complete {
  background: #5ba32b;
}
`;function hf(){let e=[],t=n=>{n&&!e.includes(n)&&e.push(n)};try{let n=Reflect.get(globalThis,"g_PopupManager");if(n){let r=n.GetExistingPopup?.("SP Desktop_uid0")?.window;r&&!r.closed&&t(r.document);let o=n.GetExistingPopup?.("SP BPM_uid0")?.window;o&&!o.closed&&t(o.document);let a=n.GetPopups?.();if(Array.isArray(a))for(let l of a)l?.window&&!l.window.closed&&t(l.window.document);let i=n.m_mapPopups;i&&typeof i.forEach=="function"&&i.forEach(l=>{l?.window&&!l.window.closed&&t(l.window.document)})}}catch{}return typeof document<"u"&&document&&t(document),e}function vf(e){if(!e||!e.head)return;let t=e.getElementById(mf);t||(t=e.createElement("style"),t.id=mf,e.head.appendChild(t)),t.textContent!==gf&&(t.textContent=gf)}function Ur(e,t){for(let n of e){let r=n.getElementById(t);r&&r.parentNode&&r.parentNode.removeChild(r)}}function Vh(e){let t=jh(),n=[t.BottomBar?`.${t.BottomBar}`:"",'[class*="bottombar_BottomBar_"]','[class*="footer_"]'].filter(Boolean);for(let r of e)for(let o of n){let a=r.querySelector(o);if(a)return{doc:r,container:a}}return null}function qh(e){let t=Uh(),n=[t.DownloadsPage?`.${t.DownloadsPage}`:"",`.${bi.DownloadsPage}`,'[class*="downloads_DownloadsPage_"]','[class*="downloadgraph_"]'].filter(Boolean),r=[t.TopSection?`:scope > .${t.TopSection}`:"",`:scope > .${bi.TopSection}`,t.TopSection?`.${t.TopSection}`:"",`.${bi.TopSection}`].filter(Boolean);for(let o of e)for(let a of n){let i=o.querySelector(a);if(i){let l=null;for(let s of r)if(l=i.querySelector(s),l)break;return{doc:o,container:i,topSection:l}}}return null}function Wh(e){let t=e;if(typeof e=="string")try{t=JSON.parse(e)}catch{return[]}return Array.isArray(t)?t.filter(n=>!!(n&&typeof n=="object")).map(n=>({dl_id:String(n.dl_id??""),name:String(n.name??"Download"),file_path:typeof n.file_path=="string"?n.file_path:"",url:typeof n.url=="string"?n.url:"",total_bytes:Number(n.total_bytes??0)||0,downloaded_bytes:Number(n.downloaded_bytes??0)||0,progress:Math.max(0,Math.min(100,Number(n.progress??0)||0)),speed_bps:Math.max(0,Number(n.speed_bps??0)||0),status:String(n.status??"queued"),started_at:Number(n.started_at??0)||0,updated_at:Number(n.updated_at??0)||0})):[]}function Kh(e,t){let n=t.filter(g=>g.status==="downloading");if(n.length===0){Ur(e,Bn);return}let r=Vh(e);if(!r){Ur(e,Bn);return}let{doc:o,container:a}=r;vf(o);for(let g of e)if(g!==o){let f=g.getElementById(Bn);f?.parentNode&&f.parentNode.removeChild(f)}let i=n[0],l=n.reduce((g,f)=>g+(f.speed_bps||0),0),s=`${i.progress.toFixed(1)}%`,p=`${ar(l)}/s`,h=o.getElementById(Bn);h?h.parentNode!==a&&a.appendChild(h):(h=o.createElement("div"),h.id=Bn,h.setAttribute("role","status"),a.appendChild(h)),h.title=`${i.name} \u2014 ${ar(i.downloaded_bytes)}${i.total_bytes>0?` / ${ar(i.total_bytes)}`:""} (${s} \xB7 ${p})`,h.textContent="";let m=o.createElement("span");m.className="fdm-pill-badge",m.textContent="FDM";let y=o.createElement("span");y.className="fdm-pill-name",y.textContent=i.name;let x=o.createElement("span");x.className="fdm-pill-track";let w=o.createElement("span");w.className="fdm-pill-fill",w.style.width=`${i.progress}%`,x.appendChild(w);let k=o.createElement("span");k.className="fdm-pill-pct",k.textContent=s;let I=o.createElement("span");if(I.className="fdm-pill-speed",I.textContent=p,h.appendChild(m),h.appendChild(y),h.appendChild(x),h.appendChild(k),h.appendChild(I),n.length>1){let g=o.createElement("span");g.className="fdm-pill-extra",g.textContent=`+${n.length-1}`,h.appendChild(g)}}function Gh(e,t){if(t.length===0){Ur(e,In);return}let n=qh(e);if(!n){Ur(e,In);return}let{doc:r,container:o,topSection:a}=n;vf(r);for(let w of e)if(w!==r){let k=w.getElementById(In);k?.parentNode&&k.parentNode.removeChild(k)}let i=r.getElementById(In);i?i.parentNode!==o&&(a&&a.parentNode===o?a.insertAdjacentElement("afterend",i):o.prepend(i)):(i=r.createElement("section"),i.id=In,i.setAttribute("aria-label","Free Download Manager Queue"),a&&a.parentNode===o?a.insertAdjacentElement("afterend",i):o.prepend(i)),i.textContent="";let l=r.createElement("div");l.className="fdm-card-header";let s=r.createElement("div");s.className="fdm-card-title-group";let p=r.createElement("span");p.className="fdm-pill-badge",p.textContent="FDM";let h=r.createElement("h3");h.className="fdm-card-title",h.textContent="Free Download Manager Queue",s.appendChild(p),s.appendChild(h);let m=r.createElement("span");m.className="fdm-card-count";let y=t.filter(w=>w.status==="downloading").length;m.textContent=y>0?`${y} active \xB7 ${t.length} total`:`${t.length} ${t.length===1?"item":"items"}`,l.appendChild(s),l.appendChild(m),i.appendChild(l);let x=r.createElement("div");x.className="fdm-queue-list";for(let w of t){let k=w.status==="completed",I=w.status==="downloading",g=r.createElement("div");g.className="fdm-queue-row";let f=r.createElement("div");f.className="fdm-queue-row-top";let v=r.createElement("div");v.className="fdm-queue-name",v.textContent=w.name,w.file_path&&(v.title=w.file_path);let b=r.createElement("div");b.className="fdm-queue-meta";let N=r.createElement("span");N.className="fdm-queue-bytes",N.textContent=w.total_bytes>0?`${ar(w.downloaded_bytes)} / ${ar(w.total_bytes)}`:ar(w.downloaded_bytes);let L=r.createElement("span");k?(L.className="fdm-queue-completed",L.textContent="Completed"):I?(L.className="fdm-queue-speed",L.textContent=`${w.progress.toFixed(1)}% \xB7 ${ar(w.speed_bps)}/s`):(L.className="fdm-queue-queued",L.textContent="Queued"),b.appendChild(N),b.appendChild(L),f.appendChild(v),f.appendChild(b);let T=r.createElement("div");T.className="fdm-queue-bar-track";let z=r.createElement("div");z.className=`fdm-queue-bar-fill${k?" fdm-bar-complete":""}`,z.style.width=`${k?100:w.progress}%`,T.appendChild(z),g.appendChild(f),g.appendChild(T),x.appendChild(g)}i.appendChild(x)}function yf(e){let t=!1,n=!1,r=async()=>{if(!(t||n)){n=!0;try{let a=await e();if(t)return;let i=Wh(a),l=hf();Kh(l,i),Gh(l,i)}catch{}finally{n=!1}}};r();let o=window.setInterval(()=>{r()},Hh);return()=>{t=!0,window.clearInterval(o);let a=hf();Ur(a,Bn),Ur(a,In)}}var _f="sedl-recently-viewed-styles",Cf="sedl_rv_app_cache_v1",nd=30*60*1e3,Ef=/\/app\/(\d+)(?:\/|$|\?)/i,ir=new Map,Xs=new Map,bf=!1,wf=`
.sedl-rv-list {
  display: flex !important;
  flex-direction: column !important;
  gap: 6px !important;
  margin-top: 6px !important;
  padding: 0 !important;
  font-size: 0 !important; /* cleanly collapses raw ", " separator text nodes */
  line-height: 0 !important;
}

.sedl-rv-item {
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
  width: 100% !important;
  padding: 4px 6px !important;
  margin: 0 !important;
  border-radius: 6px !important;
  text-decoration: none !important;
  color: #ffffff !important;
  background: transparent !important;
  box-sizing: border-box !important;
  transition: background 0.14s ease !important;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif !important;
  line-height: normal !important;
}

.sedl-rv-item:hover {
  background: rgba(255, 255, 255, 0.08) !important;
  text-decoration: none !important;
}

.sedl-rv-thumb-wrap {
  width: 120px !important;
  height: 56px !important;
  border-radius: 6px !important;
  overflow: hidden !important;
  flex-shrink: 0 !important;
  background: linear-gradient(135deg, #1b2838 0%, #121822 100%) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

.sedl-rv-thumb {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  display: block !important;
}

.sedl-rv-info {
  display: flex !important;
  flex-direction: column !important;
  justify-content: center !important;
  gap: 4px !important;
  min-width: 0 !important;
  flex: 1 !important;
}

.sedl-rv-title {
  font-size: 14px !important;
  font-weight: 600 !important;
  color: #ffffff !important;
  line-height: 1.25 !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
}

.sedl-rv-price-row {
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
  font-size: 13px !important;
  line-height: 1.2 !important;
  min-height: 18px !important;
}

.sedl-rv-discount {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 2px 6px !important;
  border-radius: 3px !important;
  background: #4c6b22 !important;
  color: #beee11 !important;
  font-size: 12.5px !important;
  font-weight: 700 !important;
  letter-spacing: 0.01em !important;
}

.sedl-rv-orig {
  color: #738895 !important;
  text-decoration: line-through !important;
  font-size: 12px !important;
}

.sedl-rv-final {
  color: #e5ecf4 !important;
  font-size: 13px !important;
  font-weight: 600 !important;
}

.sedl-rv-free {
  color: #c6d4df !important;
  font-size: 13px !important;
  font-weight: 500 !important;
}

.sedl-rv-muted {
  color: #8f98a0 !important;
  font-size: 12px !important;
  font-weight: 500 !important;
}
`;function rd(){if(!bf){bf=!0;try{let e=window.localStorage?.getItem(Cf);if(!e)return;let t=JSON.parse(e);if(!t||typeof t!="object")return;let n=Date.now();for(let[r,o]of Object.entries(t))o&&typeof o=="object"&&n-(o.fetchedAt||0)<nd&&ir.set(r,o)}catch{}}}function td(){try{let e=Array.from(ir.entries()).sort((n,r)=>(r[1].fetchedAt||0)-(n[1].fetchedAt||0)).slice(0,60),t={};for(let[n,r]of e)t[n]=r;window.localStorage?.setItem(Cf,JSON.stringify(t))}catch{}}function Nf(e){if(!e||!e.head)return;let t=e.getElementById(_f);t||(t=e.createElement("style"),t.id=_f,e.head.appendChild(t)),t.textContent!==wf&&(t.textContent=wf)}function xf(e){let t=(window.location.pathname||"").match(Ef);if(!t)return;let n=t[1],r=e.querySelector(".apphub_AppName")||e.querySelector("#appHubAppName"),o=e.querySelector("img.game_header_image_full")||e.querySelector(".game_header_image_ctn img"),a=e.querySelector('meta[property="og:image"]')?.content||"",i=r?.textContent?.trim()||"",l=o?.currentSrc||o?.src||a||"";if(!i&&!l)return;let s=e.querySelector("#game_area_purchase .game_area_purchase_game_wrapper, #game_area_purchase .game_area_purchase_game"),p=s?.querySelector(".discount_pct")?.textContent?.trim()||"",h=Math.abs(Number.parseInt(p.replace(/[^0-9-]/g,""),10))||0,m=s?.querySelector(".discount_original_price")?.textContent?.trim()||"",y=s?.querySelector(".discount_final_price")?.textContent?.trim()||s?.querySelector(".game_purchase_price")?.textContent?.trim()||"",x=/^free(\s+to\s+play)?$/i.test(y),k=!!e.querySelector(".game_area_comingsoon")&&!y,I=e.querySelector(".release_date .date")?.textContent?.trim()||"",g=ir.get(n);if(g&&!y&&!x&&!k&&g.finalFormatted){l&&!g.image&&(g.image=l,td());return}ir.set(n,{appId:n,name:i||g?.name||"",image:l||g?.image||"",isFree:x,comingSoon:k,releaseDate:I,discountPercent:h,initialFormatted:m,finalFormatted:x?"":y,fetchedAt:Date.now()}),td()}async function Qh(e,t){rd();let n=ir.get(e);if(n&&Date.now()-n.fetchedAt<nd&&n.image)return n;let r=Xs.get(e);if(r)return r;let o=(async()=>{try{let a=await fetch(`/api/appdetails?appids=${encodeURIComponent(e)}&filters=basic,price_overview,release_date`,{credentials:"same-origin"});if(!a.ok)return n||null;let l=(await a.json())?.[e];if(!l?.success||!l.data)return n||null;let s=l.data,p=s.price_overview,h={appId:e,name:(s.name||t||"").trim(),image:(s.header_image||s.capsule_image||n?.image||"").trim(),isFree:!!s.is_free,comingSoon:!!s.release_date?.coming_soon,releaseDate:String(s.release_date?.date||"").trim(),discountPercent:Number(p?.discount_percent||0)||0,initialFormatted:String(p?.initial_formatted||"").trim(),finalFormatted:String(p?.final_formatted||"").trim(),fetchedAt:Date.now()};return ir.set(e,h),td(),h}catch{return n||null}finally{Xs.delete(e)}})();return Xs.set(e,o),o}function Yh(e,t,n){if(t.textContent="",!n){let r=e.createElement("span");r.className="sedl-rv-muted",r.textContent=u("rv_loading",void 0,e),t.appendChild(r);return}if(n.discountPercent>0&&n.finalFormatted){let r=e.createElement("span");if(r.className="sedl-rv-discount",r.textContent=`-${n.discountPercent}%`,t.appendChild(r),n.initialFormatted){let a=e.createElement("span");a.className="sedl-rv-orig",a.textContent=n.initialFormatted,t.appendChild(a)}let o=e.createElement("span");o.className="sedl-rv-final",o.textContent=n.finalFormatted,t.appendChild(o);return}if(n.isFree){let r=e.createElement("span");r.className="sedl-rv-free",r.textContent=u("rv_free",void 0,e),t.appendChild(r);return}if(n.finalFormatted){let r=e.createElement("span");r.className="sedl-rv-final",r.textContent=n.finalFormatted,t.appendChild(r);return}if(n.comingSoon){let r=e.createElement("span");r.className="sedl-rv-muted",r.textContent=n.releaseDate?u("rv_coming_date",{date:n.releaseDate},e):u("rv_coming_soon",void 0,e),t.appendChild(r)}}function kf(e,t,n,r,o){let a=t.querySelector(".sedl-rv-thumb"),i=t.querySelector(".sedl-rv-title"),l=t.querySelector(".sedl-rv-price-row");if(i&&(i.textContent=o?.name||r),a){let s=o?.image||`https://cdn.akamai.steamstatic.com/steam/apps/${n}/header.jpg`;a.getAttribute("data-sedl-src")!==s&&(a.setAttribute("data-sedl-src",s),a.src=s)}l&&Yh(e,l,o)}function Zh(e,t,n){if(t.dataset.sedlRvEnhanced==="1")return;let r=(t.textContent||"").trim()||`App ${n}`;t.dataset.sedlRvEnhanced="1",t.dataset.sedlRvTitle=r,t.classList.add("sedl-rv-item"),t.textContent="";let o=e.createElement("div");o.className="sedl-rv-thumb-wrap";let a=e.createElement("img");a.className="sedl-rv-thumb",a.alt=r,a.loading="eager";let i=[`https://cdn.akamai.steamstatic.com/steam/apps/${n}/header.jpg`,`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${n}/header.jpg`],l=0;a.addEventListener("error",()=>{if(l<i.length){let y=i[l++];a.src!==y&&(a.src=y)}}),o.appendChild(a);let s=e.createElement("div");s.className="sedl-rv-info";let p=e.createElement("div");p.className="sedl-rv-title",p.textContent=r;let h=e.createElement("div");h.className="sedl-rv-price-row",s.appendChild(p),s.appendChild(h),t.appendChild(o),t.appendChild(s),rd();let m=ir.get(n)||null;kf(e,t,n,r,m),(!m||!m.image||Date.now()-m.fetchedAt>=nd)&&Qh(n,r).then(y=>{y&&t.isConnected&&kf(e,t,n,r,y)})}function Jh(e){let t=e;for(let n=0;n<8&&t&&t!==document.body;n++){let r=typeof t.className=="string"?t.className.toLowerCase():"",o=(t.id||"").toLowerCase(),a=(t.getAttribute("role")||"").toLowerCase();if(r.includes("search")||r.includes("suggest")||r.includes("popup")||r.includes("popover")||r.includes("dropdown")||o.includes("search")||a==="dialog"||a==="listbox"||a==="menu")return!0;let i=window.getComputedStyle(t);if((i.position==="fixed"||i.position==="absolute")&&t.querySelector('a[href*="/search"]'))return!0;t=t.parentElement}return!1}function Sf(e){if(!e||!e.body)return;let t=e.querySelectorAll("div, span, h1, h2, h3, h4, p, label");for(let n=0;n<t.length;n++){let r=t[n];if(r.childElementCount>1)continue;let o=(r.textContent||"").trim();if(!/^(recently viewed|son g[oö]r[uü]nt[uü]lenenler|son bak[ıi]lanlar)$/i.test(o))continue;let a=r.parentElement;if(!a||!Jh(a))continue;let i=null,l=r.nextElementSibling;for(;l;){if(l.querySelector('a[href*="/app/"]')){i=l;break}l=l.nextElementSibling}if(!i){let p=a.querySelectorAll('a[href*="/app/"]');p.length>0&&(i=p[0].parentElement)}if(!i)continue;let s=Array.from(i.querySelectorAll('a[href*="/app/"]'));if(s.length!==0){Nf(e),i.classList.add("sedl-rv-list");for(let p of s){let m=(p.getAttribute("href")||p.href||"").match(Ef);m&&Zh(e,p,m[1])}}}}var ed=!1;function od(){if(typeof window>"u"||typeof document>"u")return()=>{};if(!(window.location.hostname||"").toLowerCase().includes("steampowered.com"))return()=>{};if(ed)return xf(document),Sf(document),()=>{};ed=!0,rd(),Nf(document);let t=!1,n=()=>{t=!1,xf(document),Sf(document)},r=()=>{t||(t=!0,window.requestAnimationFrame(n))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r,{once:!0}):r();let o=new MutationObserver(r);return document.body?o.observe(document.body,{childList:!0,subtree:!0}):document.addEventListener("DOMContentLoaded",()=>{document.body&&o.observe(document.body,{childList:!0,subtree:!0})},{once:!0}),()=>{ed=!1,o.disconnect()}}var Le="sedl-update-toast",Df="sedl-update-toast-style",Tf="sedl_dismissed_update_ver",Xh=`
#${Le} {
  position: fixed !important;
  right: 18px !important;
  bottom: 58px !important;
  z-index: 99998 !important;
  width: 336px !important;
  max-width: calc(100vw - 36px) !important;
  padding: 12px 14px !important;
  border-radius: 10px !important;
  background: rgba(18, 22, 30, 0.96) !important;
  border: 1px solid rgba(26, 159, 255, 0.42) !important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.58) !important;
  color: #e5e7eb !important;
  font-family: "Motiva Sans", "Segoe UI", system-ui, sans-serif !important;
  font-size: 12.5px !important;
  line-height: 1.4 !important;
  box-sizing: border-box !important;
  backdrop-filter: blur(10px) !important;
}
#${Le} * {
  box-sizing: border-box;
}
#${Le} .sedl-ut-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
#${Le} .sedl-ut-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: #f8fafc;
  font-size: 13px;
}
#${Le} .sedl-ut-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.75);
  flex-shrink: 0;
}
#${Le} .sedl-ut-close {
  border: none;
  background: transparent;
  color: #94a3b8;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 2px 5px;
  border-radius: 4px;
}
#${Le} .sedl-ut-close:hover {
  color: #f8fafc;
  background: rgba(255, 255, 255, 0.08);
}
#${Le} .sedl-ut-sub {
  color: #94a3b8;
  font-size: 11.5px;
  margin-bottom: 10px;
}
#${Le} .sedl-ut-status {
  font-size: 11.5px;
  margin-bottom: 8px;
  color: #66c0f4;
}
#${Le} .sedl-ut-status.ok {
  color: #4ade80;
}
#${Le} .sedl-ut-status.err {
  color: #f87171;
}
#${Le} .sedl-ut-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
#${Le} .sedl-ut-btn {
  padding: 6px 11px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.07);
  color: #e2e8f0;
  transition: background 0.15s ease, border-color 0.15s ease;
}
#${Le} .sedl-ut-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.13);
}
#${Le} .sedl-ut-btn-primary {
  background: #1a9fff;
  border-color: #38bdf8;
  color: #ffffff;
}
#${Le} .sedl-ut-btn-primary:hover:not(:disabled) {
  background: #0d8ce8;
}
#${Le} .sedl-ut-btn:disabled {
  opacity: 0.6;
  cursor: wait;
}
`;function Lf(e){if(typeof e=="string")try{return JSON.parse(e)}catch{return null}return e&&typeof e=="object"?e:null}function e0(){try{let e=Reflect.get(globalThis,"g_PopupManager");if(e?.m_mapPopups&&typeof e.m_mapPopups.forEach=="function"){let t=null;if(e.m_mapPopups.forEach((n,r)=>{let o=n?.m_popup?.document;!o||!o.body||(String(r).includes("SP Desktop_uid0")||!t)&&(t=o)}),t)return t}}catch{}return typeof document<"u"&&document.body?document:null}function t0(){try{return window.localStorage.getItem(Tf)||""}catch{return""}}function Mf(e){try{window.localStorage.setItem(Tf,e)}catch{}}function ad(e){if(!e)return;let t=e.getElementById(Le);t?.parentNode&&t.parentNode.removeChild(t)}function n0(e,t,n){if(!e.head||!e.body)return;if(!e.getElementById(Df)){let k=e.createElement("style");k.id=Df,k.textContent=Xh,e.head.appendChild(k)}ad(e);let r=t.latest_version||"",o=t.current_version||"",a=e.createElement("div");a.id=Le,a.setAttribute("role","status");let i=e.createElement("div");i.className="sedl-ut-head";let l=e.createElement("div");l.className="sedl-ut-title";let s=e.createElement("span");s.className="sedl-ut-dot";let p=e.createElement("span");p.textContent=u("upd_available_title",{version:r},e),l.appendChild(s),l.appendChild(p);let h=e.createElement("button");h.type="button",h.className="sedl-ut-close",h.title=u("upd_btn_dismiss",void 0,e),h.textContent="\xD7",h.addEventListener("click",()=>{r&&Mf(r),ad(e)}),i.appendChild(l),i.appendChild(h);let m=e.createElement("div");m.className="sedl-ut-sub",m.textContent=u("upd_available_sub",{current:o,latest:r},e);let y=e.createElement("div");y.className="sedl-ut-status",y.style.display="none";let x=e.createElement("div");x.className="sedl-ut-actions";let w=e.createElement("button");if(w.type="button",w.className="sedl-ut-btn sedl-ut-btn-primary",w.textContent=u("upd_btn_update",void 0,e),w.addEventListener("click",async()=>{w.disabled=!0,w.textContent=u("upd_btn_updating",void 0,e),y.style.display="block",y.className="sedl-ut-status",y.textContent=u("upd_btn_updating",void 0,e);try{let k=await n.installUpdate(t.download_url),I=Lf(k);I?.ok?(y.className="sedl-ut-status ok",y.textContent=u("upd_done_restart",{version:I.new_version||r},e),w.style.display="none",r&&Mf(r)):(y.className="sedl-ut-status err",y.textContent=I?.error||"Update failed.",w.disabled=!1,w.textContent=u("upd_btn_update",void 0,e))}catch(k){y.className="sedl-ut-status err",y.textContent=k instanceof Error?k.message:"Update failed.",w.disabled=!1,w.textContent=u("upd_btn_update",void 0,e)}}),x.appendChild(w),t.release_url){let k=e.createElement("button");k.type="button",k.className="sedl-ut-btn",k.textContent=u("upd_btn_github",void 0,e),k.addEventListener("click",()=>{t.release_url&&n.openUrl(t.release_url)}),x.appendChild(k)}a.appendChild(i),a.appendChild(m),a.appendChild(y),a.appendChild(x),e.body.appendChild(a)}function Af(e){let t=!1,n=null,r=async()=>{if(!t)try{let i=await e.checkUpdate(!1);if(t)return;let l=Lf(i);if(!l?.ok||!l.update_available||!l.latest_version||t0()===l.latest_version)return;let s=e0();if(!s)return;n=s,n0(s,l,e)}catch{}},o=window.setTimeout(()=>{r()},4500),a=window.setInterval(()=>{r()},6*60*60*1e3);return()=>{t=!0,window.clearTimeout(o),window.clearInterval(a),ad(n)}}function r0(e){if(!e)return"";let t=e.trim(),n=t.match(/^(\d{4}-\d{2}-\d{2})/);if(n)return n[1];let r=Date.parse(t);return Number.isNaN(r)?t:new Date(r).toISOString().slice(0,10)}function id(e){let t=e.source_name||"External",n=e.fileSize?.trim()||"",r=r0(e.uploadDate),o=[n,r?`(${r})`:""].filter(Boolean).join(" "),a=o?`${t} - ${o}`:`${t} - ${e.title}`,i=o?`${t} - ${o}`:`${t} - ${e.title}`,l=e.uris.length>1?`${e.uris.length} links`:"Direct link";return{headline:a,selectorLabel:i,releaseTitle:e.title,meta:l}}function Rf(e,t){let n=(e||"").trim();if(n.toLowerCase().startsWith("magnet:")){let o=n.match(/[?&]dn=([^&]+)/i),a="";if(o&&o[1])try{a=decodeURIComponent(o[1].replace(/\+/g," "))}catch{a=o[1]}return{label:`Link ${t+1} \xB7 Magnet`,badge:"Magnet",detail:a||n}}try{let o=new URL(n),a=o.hostname.replace(/^www\./i,""),l=(o.pathname&&o.pathname!=="/"?o.pathname:"").split("/").filter(Boolean).pop()||"",s=l.length>28?`${l.slice(0,25)}...`:l;return{label:s?`Link ${t+1} \xB7 ${a} (${s})`:`Link ${t+1} \xB7 ${a}`,badge:a,detail:n}}catch{let o=n.length>42?`${n.slice(0,39)}...`:n;return{label:`Link ${t+1} \xB7 ${o||"Unknown"}`,badge:"Link",detail:n}}}function Pf(e){let t=(e||"").trim().toLowerCase();return t.startsWith("magnet:")||/\.torrent(?:[?#].*)?$/i.test(t)}var o0="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";function zf(e){let t=e.toUpperCase();if(t.length!==32)return null;let n=0,r=0,o="";for(let a=0;a<32;a++){let i=o0.indexOf(t[a]);if(i<0)return null;for(n=n<<5|i,r+=5;r>=8;){r-=8;let l=n>>r&255;o+=l.toString(16).padStart(2,"0")}}return o.length===40?o:null}function wi(e){let t=(e||"").trim();if(!t)return null;if(/^[0-9a-fA-F]{40}$/.test(t))return t.toLowerCase();if(/^[A-Za-z2-7]{32}$/.test(t))return zf(t);let n=t;if(n.includes("%"))try{n=decodeURIComponent(n)}catch{}let r=n.match(/urn:btih:([0-9a-fA-F]{40}|[A-Za-z2-7]{32})/i);if(!r||!r[1])return null;let o=r[1];return o.length===40?o.toLowerCase():zf(o)}function ld(e){let t=[],n=[];for(let r of e){let o=(r.uris||[]).filter(l=>!!(l&&l.trim())),a=o.filter(Pf),i=o.filter(l=>!Pf(l));i.length>0&&t.push({...r,uris:i}),a.length>0&&n.push({...r,uris:a})}return{directMatches:t,torrentMatches:n}}function sd(e){let t=Number(e||0);if(!t||t<=0)return"";let n=["B","KB","MB","GB","TB"],r=t,o=0;for(;r>=1024&&o<n.length-1;)r/=1024,o++;return`${r>=10?r.toFixed(1):r.toFixed(2)} ${n[o]}`}function Bf(e){let t=sd(e);return t?`${t}/s`:"0 B/s"}function lr(e){switch(e){case"torbox":return"TorBox";case"realdebrid":return"Real-Debrid";case"alldebrid":return"AllDebrid";default:return"Debrid"}}var dd="sedl-injected-styles";function If(e){let t=e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);return t?{r:Number(t[1]),g:Number(t[2]),b:Number(t[3])}:null}function ud(e=document){try{let t=e.documentElement,n=e.body,r=e.defaultView||window,o=`${t?.className||""} ${n?.className||""}`.toLowerCase(),a=(t?.getAttribute("data-theme")||n?.getAttribute("data-theme")||t?.getAttribute("data-millennium-theme")||"").toLowerCase();if(o.includes("spacetheme")||o.includes("space-theme")||a.includes("space"))return"spacetheme";let i=e.querySelectorAll('link[rel="stylesheet"], style');for(let l=0;l<i.length;l++){let s=i[l],p=(s.getAttribute("href")||"").toLowerCase(),h=(s.getAttribute("id")||"").toLowerCase(),m=(s.getAttribute("data-theme")||"").toLowerCase();if(p.includes("spacetheme")||p.includes("space-theme")||h.includes("spacetheme")||h.includes("space-theme")||m.includes("space"))return"spacetheme";if(s.tagName==="STYLE"&&s.id!==dd){let y=(s.textContent||"").slice(0,600).toLowerCase();if(y.includes("spacetheme")||y.includes("--spacetheme"))return"spacetheme"}}if(t&&r?.getComputedStyle){let l=r.getComputedStyle(t),s=["--spacetheme-bg","--spacetheme-accent","--space-bg","--space-surface","--millennium-theme-name"];for(let h of s){let m=l.getPropertyValue(h).trim().toLowerCase();if(m)return h==="--millennium-theme-name"?m.includes("space")?"spacetheme":"vanilla":"spacetheme"}let p=e.querySelector(".game_area_purchase_game");if(p){let h=r.getComputedStyle(p),m=parseFloat(h.borderRadius||"0"),y=If(h.backgroundColor||""),x=y!==null&&y.r<=36&&y.g<=36&&y.b<=36&&Math.abs(y.b-y.r)<=10;if(m>=8&&x)return"spacetheme"}if(n){let h=If(r.getComputedStyle(n).backgroundColor||"");if(h&&h.r<=24&&h.g<=24&&h.b<=26&&Math.abs(h.b-h.r)<=6)return"spacetheme"}}}catch{}return"vanilla"}function jr(e,t=document){return e==="vanilla"||e==="spacetheme"?e:ud(t)}function Ff(e){return e==="spacetheme"?"sedl-theme-spacetheme":"sedl-theme-vanilla"}var $f=`
/* ==========================================================================
   Steam External DL - Shared Purchase Card Layout
   ========================================================================== */
.sedl-purchase-wrapper {
  position: relative;
  margin-top: 16px;
  margin-bottom: 28px;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  box-sizing: border-box;
  z-index: 25;
}

.sedl-purchase-wrapper *,
.sedl-purchase-wrapper *::before,
.sedl-purchase-wrapper *::after {
  box-sizing: border-box;
}

.sedl-card {
  position: relative;
  padding: 16px 16px 26px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}

.sedl-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

/* Direct vs Torrents segmented switcher inside the Store card */
.sedl-kind-switcher {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.sedl-kind-pill {
  border: 1px solid transparent;
  background: transparent;
  color: #9fb0bf;
  font-size: 11.5px;
  font-weight: 500;
  font-family: inherit;
  padding: 4px 10px;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}

.sedl-kind-pill:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.06);
}

.sedl-kind-pill.sedl-kind-active {
  color: #ffffff;
  font-weight: 600;
}

.sedl-kind-count {
  font-size: 10px;
  padding: 0 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
}

/* Live Debrid Cloud Download Progress Tracker on Store Card */
.sedl-debrid-tracker {
  margin-top: 4px;
  padding: 10px 12px;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.sedl-tracker-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.sedl-tracker-title {
  font-size: 12.5px;
  font-weight: 600;
  color: #f3f4f6;
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.sedl-tracker-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sedl-tracker-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.sedl-tracker-btn {
  height: 24px;
  padding: 0 9px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.08);
  color: #e5e7eb;
  font-size: 11px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.sedl-tracker-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.sedl-tracker-btn-ready {
  background: #2ea043;
  border-color: #2ea043;
  color: #ffffff;
}

.sedl-tracker-btn-ready:hover:not(:disabled) {
  background: #16a34a;
}

.sedl-progress-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.45);
  overflow: hidden;
}

.sedl-progress-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.35s ease;
}

.sedl-tracker-stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11px;
  color: #94a3b8;
  flex-wrap: wrap;
}

.sedl-card-title {
  margin: 0;
  font-size: 21px;
  font-weight: 400;
  line-height: 1.25;
  color: #ffffff;
  letter-spacing: 0.01em;
}

.sedl-card-footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 22px;
  flex-wrap: wrap;
}

.sedl-link-picker-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 2px;
}

.sedl-link-picker-label {
  font-size: 12px;
  color: #9fb0bf;
  white-space: nowrap;
}

.sedl-link-select {
  height: 28px;
  min-width: 210px;
  max-width: 420px;
  padding: 0 10px;
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
  outline: none;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.sedl-win-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  opacity: 0.72;
  color: #c6d4df;
  flex-shrink: 0;
}

.sedl-status-text {
  font-size: 12px;
  line-height: 1.3;
  color: #8f98a0;
}

.sedl-status-text.sedl-status-success {
  color: #a4d007;
}

.sedl-status-text.sedl-status-error {
  color: #f87171;
}

.sedl-settings-link {
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  font-size: 12px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
  font-family: inherit;
}

/* Action bar anchored to bottom-right like Steam's .game_purchase_action */
.sedl-action-bar {
  position: absolute;
  right: 16px;
  bottom: -17px;
  display: inline-flex;
  align-items: center;
  z-index: 40;
}

.sedl-dropdown-anchor {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.sedl-dropdown-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  height: 32px;
  min-width: 225px;
  max-width: 340px;
  padding: 0 12px;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.sedl-dropdown-trigger:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.sedl-dropdown-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
  flex: 1;
}

.sedl-dropdown-caret {
  font-size: 11px;
  line-height: 1;
  opacity: 0.85;
  flex-shrink: 0;
  transition: transform 0.15s ease;
}

.sedl-dropdown-trigger[aria-expanded="true"] .sedl-dropdown-caret {
  transform: rotate(180deg);
}

.sedl-download-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 18px;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  border: none;
  white-space: nowrap;
  transition: background 0.15s ease, box-shadow 0.15s ease, transform 0.08s ease, opacity 0.15s ease;
}

.sedl-download-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
  filter: grayscale(0.35);
}

.sedl-download-btn:not(:disabled):active {
  transform: translateY(1px);
}

.sedl-secondary-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  width: 32px;
  padding: 0;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;
}

.sedl-secondary-action-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Stacked Dropdown Menu directly beneath selector */
.sedl-dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  min-width: 100%;
  width: 360px;
  max-width: min(440px, 85vw);
  max-height: 290px;
  overflow-y: auto;
  z-index: 9999;
  display: flex;
  flex-direction: column;
}

.sedl-dropdown-option {
  width: 100%;
  text-align: left;
  background: transparent;
  border: 1px solid transparent;
  padding: 9px 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-family: inherit;
  transition: background 0.12s ease, border-color 0.12s ease;
}

.sedl-option-primary {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sedl-option-secondary {
  font-size: 11px;
  line-height: 1.25;
  opacity: 0.72;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sedl-option-links-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  flex-shrink: 0;
}

.sedl-option-badges {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}

.sedl-cache-pill {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  line-height: 1.35;
  white-space: nowrap;
  flex-shrink: 0;
}

.sedl-cache-pill-cached {
  background: rgba(91, 163, 43, 0.22);
  color: #9be85e;
  border: 1px solid rgba(91, 163, 43, 0.58);
}

.sedl-cache-pill-uncached {
  background: rgba(148, 163, 184, 0.14);
  color: #94a3b8;
  border: 1px solid rgba(148, 163, 184, 0.28);
}

/* ==========================================================================
   THEME 1: Vanilla Steam (sedl-theme-vanilla)
   Matches Steam Store .game_area_purchase_game aesthetic
   ========================================================================== */
.sedl-theme-vanilla.sedl-card {
  border-radius: 4px;
  background: linear-gradient(
      135deg,
      rgba(97, 100, 101, 0.30) 0%,
      rgba(226, 244, 255, 0.22) 100%
    ),
    linear-gradient(to right, #2a475e 0%, #1b2838 100%);
  border: 1px solid rgba(103, 193, 245, 0.15);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
}

.sedl-theme-vanilla .sedl-settings-link {
  color: #66c0f4;
}

.sedl-theme-vanilla .sedl-settings-link:hover {
  color: #ffffff;
}

.sedl-theme-vanilla .sedl-action-bar {
  background: #000000;
  padding: 2px;
  border-radius: 2px;
  gap: 2px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
}

.sedl-theme-vanilla .sedl-dropdown-trigger {
  background: #16202d;
  color: #c6d4df;
  border: 1px solid #2a475e;
  border-radius: 2px;
}

.sedl-theme-vanilla .sedl-dropdown-trigger:not(:disabled):hover,
.sedl-theme-vanilla .sedl-dropdown-trigger[aria-expanded="true"] {
  background: #22364a;
  border-color: #66c0f4;
  color: #ffffff;
}

.sedl-theme-vanilla .sedl-download-btn {
  border-radius: 2px;
  color: #d2efa9;
  background: linear-gradient(to right, #75b022 5%, #588a1b 95%);
  text-shadow: 1px 1px 0px rgba(0, 0, 0, 0.3);
}

.sedl-theme-vanilla .sedl-download-btn:not(:disabled):hover {
  color: #ffffff;
  background: linear-gradient(to right, #8ed629 5%, #6aa621 95%);
}

.sedl-theme-vanilla .sedl-secondary-action-btn {
  border-radius: 2px;
  background: #16202d;
  color: #66c0f4;
  border-color: #2a475e;
}

.sedl-theme-vanilla .sedl-secondary-action-btn:not(:disabled):hover {
  background: #22364a;
  color: #ffffff;
  border-color: #66c0f4;
}

.sedl-theme-vanilla .sedl-dropdown-menu {
  background: #1b2838;
  border: 1px solid #2a475e;
  border-radius: 2px;
  padding: 4px 0;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.72);
}

.sedl-theme-vanilla .sedl-dropdown-option {
  color: #c6d4df;
  border-bottom: 1px solid rgba(103, 193, 245, 0.08);
}

.sedl-theme-vanilla .sedl-dropdown-option:last-child {
  border-bottom: none;
}

.sedl-theme-vanilla .sedl-dropdown-option:hover,
.sedl-theme-vanilla .sedl-dropdown-option.sedl-selected {
  background: #2a475e;
  color: #ffffff;
}

.sedl-theme-vanilla .sedl-dropdown-option.sedl-selected {
  border-left: 3px solid #75b022;
  padding-left: 9px;
}

.sedl-theme-vanilla .sedl-option-links-badge {
  background: rgba(102, 192, 244, 0.16);
  color: #66c0f4;
}

.sedl-theme-vanilla .sedl-link-select {
  background: #16202d;
  color: #c6d4df;
  border: 1px solid #2a475e;
  border-radius: 2px;
}

.sedl-theme-vanilla .sedl-link-select:hover,
.sedl-theme-vanilla .sedl-link-select:focus {
  background: #22364a;
  border-color: #66c0f4;
  color: #ffffff;
}

.sedl-theme-vanilla .sedl-kind-pill.sedl-kind-active {
  background: #2a475e;
  border-color: rgba(102, 192, 244, 0.45);
}

.sedl-theme-vanilla .sedl-debrid-tracker {
  background: rgba(14, 20, 27, 0.65);
  border: 1px solid rgba(103, 193, 245, 0.2);
}

.sedl-theme-vanilla .sedl-progress-fill {
  background: linear-gradient(to right, #75b022, #8ed629);
}

/* ==========================================================================
   THEME 2: SpaceTheme (sedl-theme-spacetheme)
   Modern rounded dark matte charcoal aesthetic
   ========================================================================== */
.sedl-theme-spacetheme.sedl-card {
  border-radius: 12px;
  background: linear-gradient(180deg, #1a1a1a 0%, #121212 100%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow:
    0 10px 28px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.03),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  padding: 18px 20px 30px 20px;
}

.sedl-theme-spacetheme .sedl-card-title {
  font-weight: 600;
  color: #f3f4f6;
}

.sedl-theme-spacetheme .sedl-win-icon {
  color: #9ca3af;
}

.sedl-theme-spacetheme .sedl-settings-link {
  color: #4ade80;
}

.sedl-theme-spacetheme .sedl-settings-link:hover {
  color: #86efac;
}

.sedl-theme-spacetheme .sedl-action-bar {
  background: #0d0d0d;
  padding: 4px;
  border-radius: 10px;
  gap: 6px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.65);
  bottom: -20px;
}

.sedl-theme-spacetheme .sedl-dropdown-trigger {
  background: #181818;
  color: #e5e7eb;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  height: 34px;
}

.sedl-theme-spacetheme .sedl-dropdown-trigger:not(:disabled):hover,
.sedl-theme-spacetheme .sedl-dropdown-trigger[aria-expanded="true"] {
  background: #202020;
  border-color: rgba(46, 160, 67, 0.65);
  color: #ffffff;
}

.sedl-theme-spacetheme .sedl-download-btn {
  height: 34px;
  padding: 0 20px;
  border-radius: 8px;
  font-weight: 600;
  color: #ffffff;
  background: #2ea043;
  box-shadow: 0 2px 10px rgba(46, 160, 67, 0.28);
}

.sedl-theme-spacetheme .sedl-download-btn:not(:disabled):hover {
  background: #16a34a;
  box-shadow: 0 4px 16px rgba(22, 163, 74, 0.42);
}

.sedl-theme-spacetheme .sedl-secondary-action-btn {
  height: 34px;
  width: 34px;
  border-radius: 8px;
  background: #181818;
  color: #d1d5db;
  border-color: rgba(255, 255, 255, 0.1);
}

.sedl-theme-spacetheme .sedl-secondary-action-btn:not(:disabled):hover {
  background: #222222;
  color: #ffffff;
  border-color: rgba(46, 160, 67, 0.65);
}

.sedl-theme-spacetheme .sedl-dropdown-menu {
  background: #141414;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 10px;
  padding: 6px;
  gap: 4px;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.8);
}

.sedl-theme-spacetheme .sedl-dropdown-option {
  color: #e5e7eb;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, 0.04);
  background: #191919;
}

.sedl-theme-spacetheme .sedl-dropdown-option:hover {
  background: linear-gradient(90deg, #1a241d 0%, rgba(46, 160, 67, 0.18) 100%);
  border-color: rgba(46, 160, 67, 0.65);
  color: #ffffff;
}

.sedl-theme-spacetheme .sedl-dropdown-option.sedl-selected {
  background: rgba(46, 160, 67, 0.16);
  border-color: #2ea043;
  color: #ffffff;
}

.sedl-theme-spacetheme .sedl-option-links-badge {
  background: rgba(46, 160, 67, 0.2);
  color: #4ade80;
}

.sedl-theme-spacetheme .sedl-link-picker-label {
  color: #9ca3af;
}

.sedl-theme-spacetheme .sedl-link-select {
  background: #181818;
  color: #e5e7eb;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 7px;
}

.sedl-theme-spacetheme .sedl-link-select:hover,
.sedl-theme-spacetheme .sedl-link-select:focus {
  background: #202020;
  border-color: rgba(46, 160, 67, 0.65);
  color: #ffffff;
}

.sedl-theme-spacetheme .sedl-kind-switcher {
  border-radius: 9px;
  background: #0d0d0d;
}

.sedl-theme-spacetheme .sedl-kind-pill {
  border-radius: 7px;
}

.sedl-theme-spacetheme .sedl-kind-pill.sedl-kind-active {
  background: rgba(46, 160, 67, 0.22);
  border-color: rgba(46, 160, 67, 0.6);
}

.sedl-theme-spacetheme .sedl-debrid-tracker {
  background: rgba(10, 10, 10, 0.72);
  border: 1px solid rgba(46, 160, 67, 0.35);
  border-radius: 9px;
}

.sedl-theme-spacetheme .sedl-progress-fill {
  background: linear-gradient(to right, #2ea043, #4ade80);
}

/* ==========================================================================
   Hydra-Style Download Sources Settings Panel & Modal Overlay
   ========================================================================== */
.sedl-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(4px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.sedl-modal-container {
  width: 100%;
  max-width: 720px;
  max-height: 86vh;
  overflow-y: auto;
  border-radius: 12px;
  background: #14181f;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8);
}

.sedl-settings-root {
  color: #e2e8f0;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 13px;
}

.sedl-settings-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding-bottom: 12px;
}

.sedl-settings-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
}

.sedl-settings-subtitle {
  margin: 3px 0 0 0;
  font-size: 12px;
  color: #94a3b8;
}

.sedl-panel-section {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sedl-section-heading {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sedl-theme-switcher {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.sedl-theme-pill {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(15, 23, 42, 0.55);
  color: #cbd5e1;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  text-align: center;
  font-family: inherit;
  transition: all 0.15s ease;
}

.sedl-theme-pill:hover {
  border-color: rgba(102, 192, 244, 0.5);
  color: #ffffff;
}

.sedl-theme-pill.sedl-active {
  background: rgba(46, 160, 67, 0.18);
  border-color: #2ea043;
  color: #ffffff;
  font-weight: 600;
}

.sedl-input-row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.sedl-text-input {
  flex: 1;
  min-width: 200px;
  height: 34px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #0d1117;
  color: #f1f5f9;
  font-size: 12.5px;
  font-family: inherit;
  outline: none;
}

.sedl-text-input:focus {
  border-color: #66c0f4;
}

.sedl-btn {
  height: 34px;
  padding: 0 13px;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #1f2937;
  color: #f1f5f9;
  font-size: 12.5px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background 0.14s ease, border-color 0.14s ease, opacity 0.14s ease;
}

.sedl-btn:hover:not(:disabled) {
  background: #2b384c;
  border-color: rgba(255, 255, 255, 0.22);
}

.sedl-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.sedl-btn-primary {
  background: #2ea043;
  border-color: #2ea043;
  color: #ffffff;
}

.sedl-btn-primary:hover:not(:disabled) {
  background: #16a34a;
  border-color: #16a34a;
}

.sedl-btn-danger {
  background: rgba(239, 68, 68, 0.14);
  border-color: rgba(239, 68, 68, 0.35);
  color: #fca5a5;
}

.sedl-btn-danger:hover:not(:disabled) {
  background: rgba(239, 68, 68, 0.26);
  color: #ffffff;
}

.sedl-btn-icon {
  height: 30px;
  width: 30px;
  padding: 0;
}

.sedl-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
}

.sedl-badge-found {
  background: rgba(34, 197, 94, 0.16);
  color: #4ade80;
  border: 1px solid rgba(34, 197, 94, 0.35);
}

.sedl-badge-missing {
  background: rgba(239, 68, 68, 0.16);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.35);
}

.sedl-badge-local {
  background: rgba(56, 189, 248, 0.15);
  color: #7dd3fc;
  border: 1px solid rgba(56, 189, 248, 0.3);
}

.sedl-badge-remote {
  background: rgba(168, 85, 247, 0.16);
  color: #d8b4fe;
  border: 1px solid rgba(168, 85, 247, 0.32);
}

.sedl-source-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sedl-source-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 13px;
  border-radius: 8px;
  background: rgba(13, 17, 23, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: border-color 0.15s ease, opacity 0.15s ease;
}

.sedl-source-card.sedl-source-disabled {
  opacity: 0.6;
}

.sedl-source-info {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sedl-source-top {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.sedl-source-name {
  font-size: 13.5px;
  font-weight: 600;
  color: #f8fafc;
}

.sedl-source-path {
  font-size: 11px;
  color: #94a3b8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sedl-source-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  color: #94a3b8;
  flex-wrap: wrap;
}

.sedl-source-error {
  font-size: 11px;
  color: #f87171;
}

.sedl-source-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

/* Toggle Switch */
.sedl-toggle {
  position: relative;
  display: inline-block;
  width: 38px;
  height: 20px;
  flex-shrink: 0;
}

.sedl-toggle input {
  opacity: 0;
  width: 0;
  height: 0;
}

.sedl-toggle-slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background: #334155;
  border-radius: 999px;
  transition: background 0.18s ease;
}

.sedl-toggle-slider::before {
  content: "";
  position: absolute;
  height: 14px;
  width: 14px;
  left: 3px;
  bottom: 3px;
  background: #ffffff;
  border-radius: 50%;
  transition: transform 0.18s ease;
}

.sedl-toggle input:checked + .sedl-toggle-slider {
  background: #2ea043;
}

.sedl-toggle input:checked + .sedl-toggle-slider::before {
  transform: translateX(18px);
}

.sedl-banner {
  padding: 9px 12px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.35;
}

.sedl-banner-info {
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: #bae6fd;
}

.sedl-banner-success {
  background: rgba(34, 197, 94, 0.12);
  border: 1px solid rgba(34, 197, 94, 0.35);
  color: #bbf7d0;
}

.sedl-banner-error {
  background: rgba(239, 68, 68, 0.14);
  border: 1px solid rgba(239, 68, 68, 0.35);
  color: #fecaca;
}

.sedl-muted-hint {
  font-size: 11px;
  color: #94a3b8;
  word-break: break-all;
}

.sedl-empty-state {
  padding: 20px 14px;
  text-align: center;
  border-radius: 8px;
  border: 1px dashed rgba(255, 255, 255, 0.12);
  color: #94a3b8;
  font-size: 12.5px;
  line-height: 1.5;
}

@keyframes sedl-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.sedl-spinning svg {
  animation: sedl-spin 0.85s linear infinite;
}

/* Settings Tab Navigation */
.sedl-tabs {
  display: flex;
  gap: 6px;
  background: rgba(13, 17, 23, 0.72);
  padding: 5px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.sedl-tab-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 36px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: #94a3b8;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}

.sedl-tab-btn:hover {
  color: #f1f5f9;
  background: rgba(255, 255, 255, 0.05);
}

.sedl-tab-btn.sedl-tab-active {
  background: rgba(46, 160, 67, 0.18);
  border-color: rgba(46, 160, 67, 0.65);
  color: #ffffff;
  font-weight: 600;
}

.sedl-tab-count {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: #e2e8f0;
}

.sedl-quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sedl-field-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.sedl-field-label {
  font-size: 11.5px;
  font-weight: 600;
  color: #cbd5e1;
}

.sedl-preset-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

.sedl-preset-chip {
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(15, 23, 42, 0.65);
  color: #cbd5e1;
  font-size: 11px;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;
}

.sedl-preset-chip:hover {
  border-color: #66c0f4;
  color: #ffffff;
  background: rgba(56, 189, 248, 0.12);
}

/* Download Manager Discovery Grid */
.sedl-dm-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sedl-dm-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 13px;
  border-radius: 8px;
  background: rgba(13, 17, 23, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.09);
  transition: border-color 0.15s ease, background 0.15s ease;
}

.sedl-dm-card.sedl-dm-active {
  border-color: rgba(46, 160, 67, 0.7);
  background: rgba(46, 160, 67, 0.08);
}

.sedl-dm-info {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sedl-dm-name {
  font-size: 13.5px;
  font-weight: 600;
  color: #f8fafc;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.sedl-dm-path {
  font-size: 11px;
  color: #94a3b8;
  word-break: break-all;
}

.sedl-dm-args {
  font-size: 11px;
  color: #7dd3fc;
}

/* Live Theme Preview Cards */
.sedl-preview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 10px;
}

.sedl-preview-tile {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: transform 0.12s ease, box-shadow 0.15s ease;
}

.sedl-preview-tile:hover {
  transform: translateY(-1px);
}

.sedl-preview-vanilla {
  border-radius: 4px;
  background: linear-gradient(to right, #2a475e 0%, #1b2838 100%);
  border: 1px solid rgba(103, 193, 245, 0.25);
  color: #ffffff;
}

.sedl-preview-space {
  border-radius: 12px;
  background: linear-gradient(180deg, #1a1a1a 0%, #121212 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f3f4f6;
}

.sedl-preview-bar {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}

.sedl-preview-select {
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.45);
  color: #cbd5e1;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.sedl-preview-btn-vanilla {
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 2px;
  background: linear-gradient(to right, #75b022 5%, #588a1b 95%);
  color: #d2efa9;
  font-weight: 600;
}

.sedl-preview-btn-space {
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 7px;
  background: #2ea043;
  color: #ffffff;
  font-weight: 600;
}

.sedl-update-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 12px;
  border-radius: 8px;
  background: rgba(26, 159, 255, 0.08);
  border: 1px solid rgba(26, 159, 255, 0.28);
}

.sedl-update-bar.sedl-update-ready {
  background: rgba(34, 197, 94, 0.12);
  border-color: rgba(34, 197, 94, 0.42);
}

.sedl-update-bar-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.sedl-update-bar-title {
  font-size: 12.5px;
  font-weight: 600;
  color: #f8fafc;
}

.sedl-update-bar-sub {
  font-size: 11.5px;
  color: #94a3b8;
}

.sedl-update-bar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.sedl-update-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(34, 197, 94, 0.18);
  border: 1px solid rgba(74, 222, 128, 0.45);
  color: #86efac;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.sedl-update-pill:hover {
  background: rgba(34, 197, 94, 0.28);
  border-color: rgba(74, 222, 128, 0.72);
}
`;function Vr(e=document){if(!e||!e.head)return;let t=e.getElementById(dd);t||(t=e.createElement("style"),t.id=dd,e.head.appendChild(t)),t.textContent!==$f&&(t.textContent=$f)}var U=Hn(Kr(),1);var c=Hn(Ho(),1),cd="steam-external-dl";async function q(e,t){let n=typeof window<"u"?window:null,o=!!(t&&Object.keys(t).length>0)?{payload:JSON.stringify(t)}:void 0,a;if(typeof void 0=="function")o?a=await(void 0)(e)(o):a=await(void 0)(e)();else if(n?.MILLENNIUM_API&&typeof n.MILLENNIUM_API.callable=="function"){let i=n.MILLENNIUM_API.callable(cd,e);a=o?await i(o):await i()}else if(n?.MILLENNIUM_API?.Millennium&&typeof n.MILLENNIUM_API.Millennium.callServerMethod=="function")a=await n.MILLENNIUM_API.Millennium.callServerMethod(cd,e,o??{});else if(n?.Millennium&&typeof n.Millennium.callServerMethod=="function")a=await n.Millennium.callServerMethod(cd,e,o??{});else throw new Error("Millennium backend bridge is unavailable in this context.");if(typeof a=="string")try{return JSON.parse(a)}catch{return{ok:!1,error:`Invalid JSON response from backend method '${e}'.`}}return a??{ok:!1,error:"Empty response from backend."}}var H={getConfig:()=>q("get_config"),setTheme:e=>q("set_theme",{theme:e}),setOpenMode:e=>q("set_open_mode",{open_mode:e}),openUrlInBrowser:(e,t)=>q("open_url_in_browser",{url:e,mode:t}),detectFdm:()=>q("detect_fdm"),setFdmPath:e=>q("set_fdm_path",{fdm_path:e}),searchDownloadManagers:()=>q("search_download_managers"),setDownloadManager:e=>q("set_download_manager",{exe_path:e.exe_path,name:e.name??"",args_template:e.args_template??"{url}",manager_id:e.manager_id??""}),browseSourceFiles:()=>q("browse_source_files"),browseDownloadManagerExe:()=>q("browse_download_manager_exe"),openSourcesFolder:()=>q("open_sources_folder"),addSource:e=>q("add_source",{path_or_url:e}),removeSource:e=>q("remove_source",{id:e}),toggleSource:(e,t)=>q("toggle_source",{id:e,enabled:t}),refreshSources:e=>q("refresh_sources",e?{id:e}:{}),rescanLocalSources:()=>q("rescan_local_sources"),getSourcesForGame:(e,t)=>q("get_sources_for_game",t?{game_title:e,app_id:t}:{game_title:e}),setDebridConfig:e=>q("set_debrid_config",{provider:e.provider,api_key:e.api_key,auto_download:e.auto_download,add_only_if_cached:!!e.add_only_if_cached}),checkTorboxCache:e=>q("check_torbox_cache",{items:JSON.stringify(e)}),debridTestConnection:()=>q("debrid_test_connection"),debridAddTorrent:e=>q("debrid_add_torrent",{magnet:e.magnet,app_id:e.app_id??"",title:e.title??""}),debridGetStatus:e=>q("debrid_get_status",{job_id:e.job_id,provider:e.provider??"",app_id:e.app_id??""}),debridDownloadReady:e=>q("debrid_download_ready",{job_id:e.job_id,provider:e.provider??"",app_id:e.app_id??"",dir:e.dir??"",game_title:e.game_title??"",image_url:e.image_url??""}),setDownloadDir:e=>q("set_download_dir",{download_dir:e}),browseDownloadFolder:()=>q("browse_download_folder"),setHatchZipConfig:e=>q("set_hatchzip_config",e),browseHatchZipExe:()=>q("browse_hatchzip_exe"),openDownloadFolder:e=>q("open_download_folder",{dir:e}),debridClearJob:e=>q("debrid_clear_job",{app_id:e}),resolveAndDownload:(e,t)=>q("resolve_and_download",t?{url:e,referer:t}:{url:e}),sendToFdm:e=>q("send_to_fdm",{url:e}),sendBatchToFdm:e=>q("send_batch_to_fdm",{urls:JSON.stringify(e)}),aria2AddDownload:(e,t,n,r)=>{let o={url:e};return t&&(o.filename=t),n&&(o.dir=n),r?.app_id&&(o.app_id=r.app_id),r?.game_title&&(o.game_title=r.game_title),r?.image_url&&(o.image_url=r.image_url),q("aria2_add_download",o)},aria2GetDownloads:()=>q("aria2_get_downloads"),aria2Pause:e=>q("aria2_pause",{gid:e}),aria2Resume:e=>q("aria2_resume",{gid:e}),aria2Remove:e=>q("aria2_remove",{gid:e}),checkPluginUpdate:(e=!1)=>q("check_plugin_update",{force:e}),installPluginUpdate:e=>q("install_plugin_update",e?{download_url:e}:{})},c0=[{label:"Standard ({url})",value:"{url}"},{label:"IDM Prompt (/d {url} /n)",value:"/d {url} /n"},{label:"IDM Queue (/d {url} /a /n)",value:"/d {url} /a /n"}];function p0(e){if(!e)return u("meta_never");let t=Date.parse(e);return Number.isNaN(t)?e:new Date(t).toLocaleString(void 0,{year:"numeric",month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function f0(e){switch(e){case"common_path":return"Standard install";case"registry_app_paths":return"Windows Registry";case"registry_uninstall":return"Installed Apps";case"system_path":return"System PATH";default:return"Detected"}}var pd=()=>(0,c.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,c.jsx)("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),(0,c.jsx)("polyline",{points:"21 3 21 9 15 9"})]}),m0=()=>(0,c.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,c.jsx)("polyline",{points:"3 6 5 6 21 6"}),(0,c.jsx)("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),(0,c.jsx)("path",{d:"M10 11v6"}),(0,c.jsx)("path",{d:"M14 11v6"}),(0,c.jsx)("path",{d:"M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"})]}),ki=()=>(0,c.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,c.jsx)("path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"})}),g0=()=>(0,c.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,c.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,c.jsx)("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),h0=()=>(0,c.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,c.jsx)("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),(0,c.jsx)("polyline",{points:"14 2 14 8 20 8"}),(0,c.jsx)("line",{x1:"12",y1:"18",x2:"12",y2:"12"}),(0,c.jsx)("line",{x1:"9",y1:"15",x2:"15",y2:"15"})]}),fd=({initialTab:e="sources",onClose:t,onConfigChanged:n})=>{let[r,o]=(0,U.useState)(e),[a,i]=(0,U.useState)(!0),[l,s]=(0,U.useState)("auto"),[p,h]=(0,U.useState)("manager"),[m,y]=(0,U.useState)("vanilla"),[x,w]=(0,U.useState)(""),[k,I]=(0,U.useState)(""),[g,f]=(0,U.useState)([]),[v,b]=(0,U.useState)([]),[N,L]=(0,U.useState)("fdm"),[T,z]=(0,U.useState)("Free Download Manager (FDM)"),[A,M]=(0,U.useState)(""),[B,ne]=(0,U.useState)("{url}"),[X,ke]=(0,U.useState)(!1),[ee,Ae]=(0,U.useState)([]),[Je,pe]=(0,U.useState)(!1),[le,Lt]=(0,U.useState)("none"),[te,At]=(0,U.useState)(""),[fe,at]=(0,U.useState)(!0),[qt,Pt]=(0,U.useState)(!1),[Xe,wt]=(0,U.useState)(!1),[xt,W]=(0,U.useState)(!1),[fn,$e]=(0,U.useState)(!0),[ft,Se]=(0,U.useState)(""),[zt,Rt]=(0,U.useState)(!1),[R,Ee]=(0,U.useState)(!1),[oe,ae]=(0,U.useState)(""),[ie,he]=(0,U.useState)(""),[$,F]=(0,U.useState)(null),[Fe,D]=(0,U.useState)(null),[Ve,be]=(0,U.useState)("3.0.0"),[Ne,mt]=(0,U.useState)(null),[Pe,$n]=(0,U.useState)(null),qe=(0,U.useCallback)((d,_,K)=>{d?(L(d.id||"custom"),z(d.name||"Download Manager"),M(d.exe_path||""),ne(d.args_template||"{url}"),ke(!!d.found)):_!==void 0&&(M(_),ke(!!K))},[]),De=(0,U.useCallback)(async()=>{i(!0);try{let d=await H.getConfig();if(d.ok){d.plugin_version&&be(d.plugin_version),s(d.theme||"auto");let _=d.open_mode;h(_==="steam_browser"?"aria2":d.open_mode||"manager"),qe(d.download_manager,d.fdm_path,d.fdm_found),d.debrid&&(Lt(d.debrid.provider||"none"),At(d.debrid.api_key||""),at(d.debrid.auto_download!==!1),Pt(!!d.debrid.add_only_if_cached),wt(!!d.debrid.configured)),d.hatchzip&&($e(!!d.hatchzip.enabled),Se(d.hatchzip.exe_path||d.hatchzip.resolved_exe||""),Rt(!!d.hatchzip.found),Ee(!!d.hatchzip.keep_archive)),w(d.sources_dir||""),I(d.download_dir||""),f(Array.isArray(d.download_dirs)?d.download_dirs:[]),b(Array.isArray(d.sources)?d.sources:[])}else D({kind:"error",text:d.error||"Failed to load plugin configuration."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Failed to connect to backend."})}finally{i(!1)}},[qe]);(0,U.useEffect)(()=>{Vr(document),y(ud(document)),De(),H.checkPluginUpdate(!1).then(d=>{d&&d.ok&&(mt(d),d.current_version&&be(d.current_version))}).catch(()=>{})},[De]);let jo=async()=>{F("check-update");try{let d=await H.checkPluginUpdate(!0);mt(d),d.ok?(d.current_version&&be(d.current_version),d.update_available&&d.latest_version?D({kind:"info",text:u("upd_available_title",{version:d.latest_version})}):D({kind:"success",text:u("upd_up_to_date",{version:d.current_version||Ve})})):D({kind:"error",text:d.error||"Could not check GitHub for updates."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Update check failed."})}finally{F(null)}},Ci=async()=>{F("install-update");try{let d=await H.installPluginUpdate(Ne?.download_url);if(d.ok){let _=d.new_version||Ne?.latest_version||Ve;$n(_),be(_),mt(K=>K&&{...K,current_version:_,update_available:!1}),D({kind:"success",text:u("upd_done_restart",{version:_})})}else D({kind:"error",text:d.error||"Failed to install update."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Failed to install update."})}finally{F(null)}},Vo=(0,U.useMemo)(()=>{let d=ie.trim().toLowerCase();return d?v.filter(_=>_.name.toLowerCase().includes(d)||_.path_or_url.toLowerCase().includes(d)||_.type.toLowerCase().includes(d)):v},[v,ie]),Ei=async()=>{F("browse-sources");try{let d=await H.browseSourceFiles();if(d.cancelled)return;if(d.sources&&b(d.sources),d.ok){let _=d.added??0,K=d.errors&&d.errors.length>0?` (${d.errors.join("; ")})`:"";D({kind:_>0?"success":"info",text:`Imported ${_} Hydra JSON source file(s).${K}`}),n?.()}else D({kind:"error",text:d.error||"Could not import selected JSON file(s)."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"File picker failed."})}finally{F(null)}},qo=async()=>{F("open-folder");try{let d=await H.openSourcesFolder();d.ok?D({kind:"info",text:"Opened sources folder in File Explorer. Drop .json files there and click Rescan Local Folder."}):D({kind:"error",text:d.error||"Could not open sources folder."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Failed to open folder."})}finally{F(null)}},C=async d=>{d&&d.preventDefault();let _=oe.trim();if(!_){D({kind:"error",text:"Paste a local .json file path or remote URL first."});return}F("add-source");try{let K=await H.addSource(_);if(K.ok){b(K.sources||[]),ae("");let qr=K.added_count&&K.added_count>1?`Added ${K.added_count} Hydra JSON sources from folder.`:`Added source "${K.source?.name||"Source"}" (${K.source?.entry_count??0} entries).`;D({kind:"success",text:qr}),n?.()}else D({kind:"error",text:K.error||"Failed to add source."})}catch(K){D({kind:"error",text:K instanceof Error?K.message:"Failed to add source."})}finally{F(null)}},O=async()=>{F("rescan");try{let d=await H.rescanLocalSources();if(d.ok){b(d.sources||[]);let _=d.added??0,K=d.updated??0,qr=d.errors?.length??0,bd=`Folder rescan complete: ${_} added, ${K} updated.`;qr>0&&(bd+=` Skipped ${qr} invalid JSON file(s).`),D({kind:qr>0?"info":"success",text:bd}),n?.()}else D({kind:"error",text:d.error||"Local folder rescan failed."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Rescan failed."})}finally{F(null)}},Z=async d=>{F(`toggle:${d.id}`);try{let _=await H.toggleSource(d.id,!d.enabled);_.ok&&_.sources?(b(_.sources),n?.()):D({kind:"error",text:_.error||"Failed to toggle source."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Toggle failed."})}finally{F(null)}},Y=async d=>{F(d?`refresh:${d}`:"refresh-all");try{let _=await H.refreshSources(d);if(_.ok){_.sources&&b(_.sources);let K=_.errors?.length??0;D({kind:K>0?"error":"success",text:K>0?`Refreshed with ${K} error(s): ${_.errors?.[0]?.error||""}`:`Refreshed ${_.refreshed??0} source(s) successfully.`}),n?.()}else D({kind:"error",text:_.error||"Refresh failed."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Refresh failed."})}finally{F(null)}},V=async d=>{F(`remove:${d.id}`);try{let _=await H.removeSource(d.id);_.ok?(b(_.sources||[]),D({kind:"info",text:`Removed source "${d.name}".`}),n?.()):D({kind:"error",text:_.error||"Failed to remove source."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Remove failed."})}finally{F(null)}},We=async()=>{F("search-dm");try{let d=await H.searchDownloadManagers();d.ok?(Ae(Array.isArray(d.managers)?d.managers:[]),pe(!0),D({kind:d.managers&&d.managers.length>0?"success":"info",text:d.message||`Found ${d.managers?.length??0} download manager(s).`})):D({kind:"error",text:d.error||"Download manager search failed."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Failed to search for download managers."})}finally{F(null)}},G=async d=>{F(`select-dm:${d.id}`);try{let _=await H.setDownloadManager({exe_path:d.exe_path,name:d.name,args_template:d.args_template,manager_id:d.id});_.ok?(qe(_.download_manager,_.fdm_path,_.fdm_found),D({kind:_.download_manager?.found?"success":"error",text:_.message||`Selected ${d.name}.`}),n?.()):D({kind:"error",text:_.error||"Failed to select download manager."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Selection failed."})}finally{F(null)}},ze=async()=>{F("browse-dm");try{let d=await H.browseDownloadManagerExe();if(d.cancelled)return;if(d.ok&&d.exe_path){let _=await H.setDownloadManager({exe_path:d.exe_path,name:d.name||"",args_template:d.args_template||"{url}",manager_id:d.id||"custom"});_.ok?(qe(_.download_manager,_.fdm_path,_.fdm_found),D({kind:_.download_manager?.found?"success":"error",text:_.message||`Selected ${d.name||d.exe_path}.`}),n?.()):D({kind:"error",text:_.error||"Could not save selected executable."})}else D({kind:"error",text:d.error||"Could not pick executable."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Browse failed."})}finally{F(null)}},it=async d=>{d&&d.preventDefault(),F("save-dm");try{let _=await H.setDownloadManager({exe_path:A,name:T,args_template:B,manager_id:N});_.ok?(qe(_.download_manager,_.fdm_path,_.fdm_found),D({kind:_.download_manager?.found?"success":"error",text:_.message||"Download manager settings saved."}),n?.()):D({kind:"error",text:_.error||"Failed to save download manager settings."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{F(null)}},Fn=async()=>{F("browse-dl-dir");try{let d=await H.browseDownloadFolder();if(d.cancelled)return;d.ok&&d.download_dir?(I(d.download_dir),Array.isArray(d.download_dirs)&&f(d.download_dirs),D({kind:"success",text:d.message||`Download folder set to ${d.download_dir}`}),n?.()):D({kind:"error",text:d.error||"Could not select download folder."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Folder picker failed."})}finally{F(null)}},Wo=async d=>{let _=(d??k).trim();if(!_){D({kind:"error",text:"Enter or browse for a download folder path first."});return}F("save-dl-dir");try{let K=await H.setDownloadDir(_);K.ok?(K.download_dir&&I(K.download_dir),Array.isArray(K.download_dirs)&&f(K.download_dirs),D({kind:"success",text:K.message||`Download folder set to ${_}`}),n?.()):D({kind:"error",text:K.error||"Failed to save download folder."})}catch(K){D({kind:"error",text:K instanceof Error?K.message:"Save failed."})}finally{F(null)}},On=async d=>{F("save-hz");try{let _=await H.setHatchZipConfig({enabled:d?.enabled??fn,exe_path:(d?.exe_path??ft).trim(),keep_archive:d?.keep_archive??R});_.ok&&_.hatchzip?($e(_.hatchzip.enabled),Se(_.hatchzip.exe_path||_.hatchzip.resolved_exe||""),Rt(_.hatchzip.found),Ee(_.hatchzip.keep_archive),D({kind:_.hatchzip.found||!_.hatchzip.enabled?"success":"info",text:_.message||"HatchZip settings saved."}),n?.()):D({kind:"error",text:_.error||"Failed to save HatchZip settings."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{F(null)}},Kf=async()=>{F("browse-hz");try{let d=await H.browseHatchZipExe();if(d.cancelled)return;d.ok&&d.hatchzip?($e(d.hatchzip.enabled),Se(d.hatchzip.exe_path||d.hatchzip.resolved_exe||""),Rt(d.hatchzip.found),Ee(d.hatchzip.keep_archive),D({kind:"success",text:d.message||"HatchZip executable configured."}),n?.()):D({kind:"error",text:d.error||"Could not pick HatchZip executable."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Browse failed."})}finally{F(null)}},Gf=async d=>{h(d),F("open-mode");try{let _=await H.setOpenMode(d);if(_.ok){let K={manager:u("opt_download_manager"),aria2:u("opt_aria2_queue"),external_browser:u("opt_default_browser")};D({kind:"success",text:u("banner_open_mode_saved",{label:K[d]})}),n?.()}else D({kind:"error",text:_.error||"Could not save open mode."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{F(null)}},Qf=async d=>{d&&d.preventDefault(),F("save-debrid");try{let _=await H.setDebridConfig({provider:le,api_key:te.trim(),auto_download:fe,add_only_if_cached:qt});_.ok?(_.debrid&&(Lt(_.debrid.provider),At(_.debrid.api_key),at(_.debrid.auto_download),Pt(!!_.debrid.add_only_if_cached),wt(_.debrid.configured)),D({kind:"success",text:_.message||"Debrid settings saved."}),n?.()):D({kind:"error",text:_.error||"Failed to save Debrid settings."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{F(null)}},Yf=async()=>{F("test-debrid");try{let d=await H.setDebridConfig({provider:le,api_key:te.trim(),auto_download:fe,add_only_if_cached:qt});d.ok&&d.debrid&&(wt(d.debrid.configured),n?.());let _=await H.debridTestConnection();_.ok?D({kind:"success",text:_.message||"Debrid connection verified!"}):D({kind:"error",text:_.error||"Debrid connection failed."})}catch(d){D({kind:"error",text:d instanceof Error?d.message:"Connection test failed."})}finally{F(null)}},Ni=async d=>{s(d),F("theme");try{let _=await H.setTheme(d);_.ok?(D({kind:"success",text:u("banner_theme_saved",{theme:d})}),n?.(d)):D({kind:"error",text:_.error||"Could not update theme."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Theme update failed."})}finally{F(null)}};return(0,c.jsxs)("div",{className:"sedl-settings-root",children:[(0,c.jsxs)("div",{className:"sedl-settings-header",children:[(0,c.jsxs)("div",{children:[(0,c.jsxs)("h2",{className:"sedl-settings-title",children:[u("settings_title")," ",(0,c.jsxs)("span",{style:{fontSize:"12px",fontWeight:500,color:"#94a3b8"},children:["v",Ve]})]}),(0,c.jsx)("p",{className:"sedl-settings-subtitle",children:u("settings_subtitle")})]}),(0,c.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[(0,c.jsx)("button",{type:"button",className:"sedl-btn",disabled:$==="check-update"||$==="install-update",onClick:jo,children:$==="check-update"?u("upd_btn_checking"):u("upd_btn_check")}),t&&(0,c.jsx)("button",{type:"button",className:"sedl-btn",onClick:t,children:u("btn_close")})]})]}),(Ne?.update_available||Pe)&&(0,c.jsxs)("div",{className:`sedl-update-bar${Pe?" sedl-update-ready":""}`,children:[(0,c.jsxs)("div",{className:"sedl-update-bar-info",children:[(0,c.jsx)("span",{className:"sedl-update-bar-title",children:Pe?u("upd_done_restart",{version:Pe}):u("upd_available_title",{version:Ne?.latest_version||""})}),!Pe&&Ne?.latest_version&&(0,c.jsx)("span",{className:"sedl-update-bar-sub",children:u("upd_available_sub",{current:Ne.current_version||Ve,latest:Ne.latest_version})})]}),(0,c.jsxs)("div",{className:"sedl-update-bar-actions",children:[!Pe&&(0,c.jsx)("button",{type:"button",className:"sedl-btn sedl-btn-primary",disabled:$==="install-update",onClick:Ci,children:$==="install-update"?u("upd_btn_updating"):u("upd_btn_update")}),Ne?.release_url&&(0,c.jsx)("button",{type:"button",className:"sedl-btn",onClick:()=>void H.openUrlInBrowser(Ne.release_url,"external_browser"),children:u("upd_btn_github")})]})]}),(0,c.jsxs)("div",{className:"sedl-tabs",role:"tablist","aria-label":u("settings_title"),children:[(0,c.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="sources",className:`sedl-tab-btn${r==="sources"?" sedl-tab-active":""}`,onClick:()=>o("sources"),children:[(0,c.jsx)("span",{children:u("tab_sources")}),(0,c.jsx)("span",{className:"sedl-tab-count",children:v.length})]}),(0,c.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="manager",className:`sedl-tab-btn${r==="manager"?" sedl-tab-active":""}`,onClick:()=>o("manager"),children:[(0,c.jsx)("span",{children:u("tab_manager")}),(0,c.jsx)("span",{className:`sedl-badge ${X?"sedl-badge-found":"sedl-badge-missing"}`,children:X?u("badge_ready"):u("badge_setup")})]}),(0,c.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="debrid",className:`sedl-tab-btn${r==="debrid"?" sedl-tab-active":""}`,onClick:()=>o("debrid"),children:[(0,c.jsx)("span",{children:u("tab_debrid")}),Xe&&(0,c.jsx)("span",{className:"sedl-badge sedl-badge-found",children:u("badge_on")})]}),(0,c.jsx)("button",{type:"button",role:"tab","aria-selected":r==="appearance",className:`sedl-tab-btn${r==="appearance"?" sedl-tab-active":""}`,onClick:()=>o("appearance"),children:(0,c.jsx)("span",{children:u("tab_appearance")})})]}),Fe&&(0,c.jsx)("div",{className:`sedl-banner sedl-banner-${Fe.kind}`,role:"status",children:Fe.text}),r==="sources"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsx)("div",{className:"sedl-section-heading",children:(0,c.jsx)("span",{children:u("sec_add_sources")})}),(0,c.jsxs)("div",{className:"sedl-quick-actions",children:[(0,c.jsxs)("button",{type:"button",className:"sedl-btn sedl-btn-primary",disabled:$!==null,onClick:Ei,children:[(0,c.jsx)(h0,{}),(0,c.jsx)("span",{children:$==="browse-sources"?u("btn_selecting"):u("btn_browse_json")})]}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:$!==null,onClick:qo,children:[(0,c.jsx)(ki,{}),(0,c.jsx)("span",{children:u("btn_open_sources_dir")})]}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:$!==null,onClick:O,children:[(0,c.jsx)(pd,{}),(0,c.jsx)("span",{children:$==="rescan"?u("btn_scanning"):u("btn_rescan_folder")})]})]}),(0,c.jsxs)("form",{className:"sedl-input-row",onSubmit:C,children:[(0,c.jsx)("input",{type:"text",className:"sedl-text-input",value:oe,onChange:d=>ae(d.target.value),placeholder:u("ph_add_source"),"aria-label":u("ph_add_source")}),(0,c.jsx)("button",{type:"submit",className:"sedl-btn",disabled:$!==null,children:$==="add-source"?u("btn_adding"):u("btn_add_source")})]}),x&&(0,c.jsxs)("div",{className:"sedl-muted-hint",children:[u("hint_drop_folder")," ",(0,c.jsx)("code",{children:x})]})]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:u("sec_registered_sources",{count:v.length})}),v.length>0&&(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:$!==null,onClick:()=>Y(),children:[(0,c.jsx)(pd,{}),(0,c.jsx)("span",{children:$==="refresh-all"?u("btn_refreshing"):u("btn_refresh_all")})]})]}),v.length>3&&(0,c.jsx)("input",{type:"text",className:"sedl-text-input",value:ie,onChange:d=>he(d.target.value),placeholder:u("ph_filter_sources"),"aria-label":u("ph_filter_sources")}),a?(0,c.jsx)("div",{className:"sedl-empty-state",children:u("empty_loading_sources")}):v.length===0?(0,c.jsx)("div",{className:"sedl-empty-state",children:u("empty_no_sources")}):Vo.length===0?(0,c.jsx)("div",{className:"sedl-empty-state",children:u("empty_no_filter_match",{query:ie})}):(0,c.jsx)("div",{className:"sedl-source-list",children:Vo.map(d=>{let _=$===`refresh:${d.id}`||$==="refresh-all";return(0,c.jsxs)("div",{className:`sedl-source-card${d.enabled?"":" sedl-source-disabled"}`,children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsxs)("div",{className:"sedl-source-top",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:d.name}),(0,c.jsx)("span",{className:`sedl-badge ${d.type==="remote"?"sedl-badge-remote":"sedl-badge-local"}`,children:d.type==="remote"?u("badge_remote"):u("badge_local")})]}),(0,c.jsx)("div",{className:"sedl-source-path",title:d.path_or_url,children:d.path_or_url}),(0,c.jsxs)("div",{className:"sedl-source-meta",children:[(0,c.jsx)("span",{children:u("meta_entries",{count:d.entry_count.toLocaleString()})}),(0,c.jsx)("span",{children:u("meta_updated",{time:p0(d.last_updated)})})]}),d.error&&(0,c.jsxs)("div",{className:"sedl-source-error",children:["Error: ",d.error]})]}),(0,c.jsxs)("div",{className:"sedl-source-controls",children:[(0,c.jsxs)("label",{className:"sedl-toggle",title:d.enabled?"Disable":"Enable",children:[(0,c.jsx)("input",{type:"checkbox",checked:d.enabled,disabled:$!==null,onChange:()=>Z(d)}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]}),(0,c.jsx)("button",{type:"button",className:`sedl-btn sedl-btn-icon${_?" sedl-spinning":""}`,title:u("btn_refresh_all"),"aria-label":d.name,disabled:$!==null,onClick:()=>Y(d.id),children:(0,c.jsx)(pd,{})}),(0,c.jsx)("button",{type:"button",className:"sedl-btn sedl-btn-danger sedl-btn-icon",title:u("ov_remove_tip"),"aria-label":d.name,disabled:$!==null,onClick:()=>V(d),children:(0,c.jsx)(m0,{})})]})]},d.id)})})]})]}),r==="manager"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsx)("div",{className:"sedl-section-heading",children:(0,c.jsx)("span",{children:u("sec_open_mode")})}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:u("hint_open_mode")}),(0,c.jsx)("div",{className:"sedl-theme-switcher",role:"radiogroup","aria-label":u("sec_open_mode"),children:[{value:"manager",label:u("opt_download_manager")},{value:"aria2",label:u("opt_aria2_queue")},{value:"external_browser",label:u("opt_default_browser")}].map(d=>(0,c.jsx)("button",{type:"button",role:"radio","aria-checked":p===d.value,disabled:$==="open-mode",className:`sedl-theme-pill${p===d.value?" sedl-active":""}`,onClick:()=>Gf(d.value),children:d.label},d.value))})]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:u("sec_download_location")}),k&&(0,c.jsx)("span",{className:"sedl-badge sedl-badge-found",title:k,children:u("badge_active")})]}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:u("hint_download_location")}),(0,c.jsxs)("form",{className:"sedl-input-row",onSubmit:d=>{d.preventDefault(),Wo()},children:[(0,c.jsx)("input",{type:"text",className:"sedl-text-input",value:k,onChange:d=>I(d.target.value),placeholder:"D:\\Games","aria-label":u("sec_download_location")}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:$!==null,onClick:Fn,children:[(0,c.jsx)(ki,{}),(0,c.jsx)("span",{children:$==="browse-dl-dir"?u("browsing"):u("browse")})]}),(0,c.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:$!==null,children:$==="save-dl-dir"?u("btn_saving"):u("btn_save")})]}),g.length>0&&(0,c.jsx)("div",{className:"sedl-preset-row",children:g.map(d=>{let _=d.trim().toLowerCase()===k.trim().toLowerCase();return(0,c.jsx)("button",{type:"button",className:"sedl-preset-chip",style:_?{borderColor:"#2ea043",background:"rgba(46, 160, 67, 0.22)",color:"#ffffff"}:void 0,disabled:$!==null,onClick:()=>void Wo(d),children:d},d)})})]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:u("sec_hatchzip")}),(0,c.jsx)("span",{className:`sedl-badge ${zt?"sedl-badge-found":"sedl-badge-missing"}`,children:zt?u("badge_hz_found"):u("badge_hz_missing")})]}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:u("hint_hatchzip")}),(0,c.jsxs)("div",{className:"sedl-source-list",children:[(0,c.jsxs)("div",{className:"sedl-source-card",children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:u("lbl_hz_enable")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:u("hint_hz_enable")})]}),(0,c.jsxs)("label",{className:"sedl-toggle",children:[(0,c.jsx)("input",{type:"checkbox",checked:fn,disabled:$!==null,onChange:d=>{let _=d.target.checked;$e(_),On({enabled:_})}}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]})]}),(0,c.jsxs)("div",{className:"sedl-source-card",children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:u("lbl_hz_keep")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:u("hint_hz_keep")})]}),(0,c.jsxs)("label",{className:"sedl-toggle",children:[(0,c.jsx)("input",{type:"checkbox",checked:R,disabled:$!==null,onChange:d=>{let _=d.target.checked;Ee(_),On({keep_archive:_})}}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]})]}),(0,c.jsxs)("form",{className:"sedl-field-group",onSubmit:d=>{d.preventDefault(),On()},children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-hz-path",children:u("lbl_hz_path")}),(0,c.jsxs)("div",{className:"sedl-input-row",children:[(0,c.jsx)("input",{id:"sedl-hz-path",type:"text",className:"sedl-text-input",value:ft,onChange:d=>Se(d.target.value),placeholder:"C:\\Users\\...\\AppData\\Local\\Programs\\HatchZip\\hz.exe"}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:$!==null,onClick:Kf,children:[(0,c.jsx)(ki,{}),(0,c.jsx)("span",{children:$==="browse-hz"?u("browsing"):u("browse")})]}),(0,c.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:$!==null,children:$==="save-hz"?u("btn_saving"):u("btn_save")})]})]})]})]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:u("sec_search_dm")}),(0,c.jsx)("span",{className:`sedl-badge ${X?"sedl-badge-found":"sedl-badge-missing"}`,children:X?u("badge_dm_active",{name:T}):u("badge_dm_missing")})]}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:u("hint_search_dm")}),(0,c.jsxs)("div",{className:"sedl-quick-actions",children:[(0,c.jsxs)("button",{type:"button",className:"sedl-btn sedl-btn-primary",disabled:$!==null,onClick:We,children:[(0,c.jsx)(g0,{}),(0,c.jsx)("span",{children:$==="search-dm"?u("btn_searching_pc"):u("btn_search_dm")})]}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:$!==null,onClick:ze,children:[(0,c.jsx)(ki,{}),(0,c.jsx)("span",{children:$==="browse-dm"?u("browsing"):u("btn_browse_exe")})]})]}),Je&&(ee.length===0?(0,c.jsx)("div",{className:"sedl-empty-state",children:u("empty_no_dm")}):(0,c.jsx)("div",{className:"sedl-dm-grid",children:ee.map(d=>{let _=A.trim().toLowerCase()===d.exe_path.trim().toLowerCase();return(0,c.jsxs)("div",{className:`sedl-dm-card${_?" sedl-dm-active":""}`,children:[(0,c.jsxs)("div",{className:"sedl-dm-info",children:[(0,c.jsxs)("div",{className:"sedl-dm-name",children:[(0,c.jsx)("span",{children:d.name}),(0,c.jsx)("span",{className:"sedl-badge sedl-badge-local",children:f0(d.source)})]}),(0,c.jsx)("div",{className:"sedl-dm-path",children:d.exe_path}),(0,c.jsxs)("div",{className:"sedl-dm-args",children:["Args: ",(0,c.jsx)("code",{children:d.args_template})]})]}),(0,c.jsx)("button",{type:"button",className:`sedl-btn ${_?"":"sedl-btn-primary"}`,disabled:$!==null||_,onClick:()=>G(d),children:_?u("btn_selected"):u("btn_use_this")})]},`${d.id}-${d.exe_path}`)})}))]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsx)("div",{className:"sedl-section-heading",children:(0,c.jsx)("span",{children:u("sec_active_dm_cfg")})}),(0,c.jsxs)("form",{className:"sedl-source-list",onSubmit:it,children:[(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-dm-name",children:u("lbl_display_name")}),(0,c.jsx)("input",{id:"sedl-dm-name",type:"text",className:"sedl-text-input",value:T,onChange:d=>z(d.target.value),placeholder:"Free Download Manager (FDM) / Internet Download Manager (IDM)"})]}),(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-dm-path",children:u("lbl_exe_path")}),(0,c.jsxs)("div",{className:"sedl-input-row",children:[(0,c.jsx)("input",{id:"sedl-dm-path",type:"text",className:"sedl-text-input",value:A,onChange:d=>M(d.target.value),placeholder:"C:\\Program Files\\Softdeluxe\\Free Download Manager\\fdm.exe"}),(0,c.jsx)("button",{type:"button",className:"sedl-btn",disabled:$!==null,onClick:ze,children:u("browse")})]})]}),(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-dm-args",children:u("lbl_launch_args")}),(0,c.jsx)("input",{id:"sedl-dm-args",type:"text",className:"sedl-text-input",value:B,onChange:d=>ne(d.target.value),placeholder:"{url}"}),(0,c.jsx)("div",{className:"sedl-preset-row",children:c0.map(d=>(0,c.jsx)("button",{type:"button",className:"sedl-preset-chip",onClick:()=>ne(d.value),children:d.label},d.value))})]}),(0,c.jsx)("div",{className:"sedl-quick-actions",children:(0,c.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:$!==null,children:$==="save-dm"?u("btn_saving"):u("btn_save_dm")})})]})]})]}),r==="debrid"&&(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:u("sec_debrid")}),(0,c.jsx)("span",{className:`sedl-badge ${Xe?"sedl-badge-found":"sedl-badge-local"}`,children:Xe?`\u25CF ${le.toUpperCase()}`:u("badge_local_torrent")})]}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:u("hint_debrid")}),(0,c.jsxs)("form",{className:"sedl-source-list",onSubmit:Qf,children:[(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("span",{className:"sedl-field-label",children:u("lbl_debrid_provider")}),(0,c.jsx)("div",{className:"sedl-theme-switcher",style:{gridTemplateColumns:"repeat(4, minmax(0, 1fr))"},role:"radiogroup","aria-label":u("lbl_debrid_provider"),children:[{value:"none",label:u("opt_none_local")},{value:"torbox",label:"TorBox"},{value:"realdebrid",label:"Real-Debrid"},{value:"alldebrid",label:"AllDebrid"}].map(d=>(0,c.jsx)("button",{type:"button",role:"radio","aria-checked":le===d.value,className:`sedl-theme-pill${le===d.value?" sedl-active":""}`,onClick:()=>Lt(d.value),children:d.label},d.value))})]}),le!=="none"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-debrid-key",children:u("lbl_api_key",{provider:le==="torbox"?"TorBox":le==="realdebrid"?"Real-Debrid":"AllDebrid"})}),(0,c.jsxs)("div",{className:"sedl-input-row",children:[(0,c.jsx)("input",{id:"sedl-debrid-key",type:xt?"text":"password",className:"sedl-text-input",value:te,onChange:d=>At(d.target.value),placeholder:u("ph_api_key"),autoComplete:"off"}),(0,c.jsx)("button",{type:"button",className:"sedl-btn",onClick:()=>W(d=>!d),children:xt?u("btn_hide"):u("btn_show")})]})]}),(0,c.jsxs)("div",{className:"sedl-source-card",children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:u("lbl_auto_send")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:u("hint_auto_send")})]}),(0,c.jsxs)("label",{className:"sedl-toggle",children:[(0,c.jsx)("input",{type:"checkbox",checked:fe,onChange:d=>at(d.target.checked)}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]})]}),le==="torbox"&&(0,c.jsxs)("div",{className:"sedl-source-card",children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:u("lbl_only_if_cached")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:u("hint_only_if_cached")})]}),(0,c.jsxs)("label",{className:"sedl-toggle",children:[(0,c.jsx)("input",{type:"checkbox",checked:qt,onChange:d=>Pt(d.target.checked)}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]})]})]}),(0,c.jsxs)("div",{className:"sedl-quick-actions",children:[(0,c.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:$!==null,children:$==="save-debrid"?u("btn_saving"):u("btn_save_debrid")}),le!=="none"&&(0,c.jsx)("button",{type:"button",className:"sedl-btn",disabled:$!==null||!te.trim(),onClick:Yf,children:$==="test-debrid"?u("btn_testing"):u("btn_test_connection")})]})]})]}),r==="appearance"&&(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:u("sec_card_theme")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:u("hint_auto_detected",{theme:m==="spacetheme"?u("opt_theme_space"):u("opt_theme_vanilla")})})]}),(0,c.jsx)("div",{className:"sedl-theme-switcher",role:"radiogroup","aria-label":u("sec_card_theme"),children:[{value:"auto",label:u("opt_theme_auto")},{value:"vanilla",label:u("opt_theme_vanilla")},{value:"spacetheme",label:u("opt_theme_space")}].map(d=>(0,c.jsx)("button",{type:"button",role:"radio","aria-checked":l===d.value,disabled:$==="theme",className:`sedl-theme-pill${l===d.value?" sedl-active":""}`,onClick:()=>Ni(d.value),children:d.label},d.value))}),(0,c.jsxs)("div",{className:"sedl-preview-grid",children:[(0,c.jsxs)("button",{type:"button",className:"sedl-preview-tile sedl-preview-vanilla",onClick:()=>Ni("vanilla"),children:[(0,c.jsx)("div",{style:{fontSize:13,fontWeight:500},children:u("preview_title")}),(0,c.jsx)("div",{className:"sedl-muted-hint",style:{color:"#8f98a0"},children:u("preview_vanilla_desc")}),(0,c.jsxs)("div",{className:"sedl-preview-bar",children:[(0,c.jsxs)("span",{className:"sedl-preview-select",children:[u("select_download_source")," \u25BE"]}),(0,c.jsx)("span",{className:"sedl-preview-btn-vanilla",children:u("btn_download")})]})]}),(0,c.jsxs)("button",{type:"button",className:"sedl-preview-tile sedl-preview-space",onClick:()=>Ni("spacetheme"),children:[(0,c.jsx)("div",{style:{fontSize:13,fontWeight:600},children:u("preview_title")}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:u("preview_space_desc")}),(0,c.jsxs)("div",{className:"sedl-preview-bar",children:[(0,c.jsxs)("span",{className:"sedl-preview-select",children:[u("select_download_source")," \u25BE"]}),(0,c.jsx)("span",{className:"sedl-preview-btn-space",children:u("btn_download")})]})]})]})]})]})};var S=Hn(Ho(),1),hd="sedl-purchase-card-root",v0=/^\/app\/(\d+)(?:\/|$)/i,y0=()=>(0,S.jsx)("span",{className:"sedl-win-icon",title:"Windows",children:(0,S.jsx)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:(0,S.jsx)("path",{d:"M2 3.75 10.75 2.5v8.5H2V3.75Zm9.75-1.39L22 1v10h-10.25V2.36ZM2 12h8.75v8.5L2 19.25V12Zm9.75 0H22v10l-10.25-1.36V12Z"})})}),_0=()=>(0,S.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,S.jsx)("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),(0,S.jsx)("polyline",{points:"7 10 12 15 17 10"}),(0,S.jsx)("line",{x1:"12",y1:"15",x2:"12",y2:"3"})]}),b0=()=>(0,S.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,S.jsx)("line",{x1:"4",y1:"6",x2:"14",y2:"6"}),(0,S.jsx)("line",{x1:"4",y1:"12",x2:"11",y2:"12"}),(0,S.jsx)("line",{x1:"4",y1:"18",x2:"11",y2:"18"}),(0,S.jsx)("polyline",{points:"15 14 18 17 21 14"}),(0,S.jsx)("line",{x1:"18",y1:"9",x2:"18",y2:"17"})]}),w0=()=>(0,S.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,S.jsx)("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),(0,S.jsx)("polyline",{points:"7 10 12 15 17 10"}),(0,S.jsx)("line",{x1:"12",y1:"15",x2:"12",y2:"3"})]}),x0=({gameTitle:e,appId:t,headerImageUrl:n})=>{let[r,o]=(0,j.useState)(!0),[a,i]=(0,j.useState)([]),[l,s]=(0,j.useState)("direct"),[p,h]=(0,j.useState)(null),[m,y]=(0,j.useState)("0"),[x,w]=(0,j.useState)(!1),[k,I]=(0,j.useState)("auto"),[g,f]=(0,j.useState)(()=>jr("auto",document)),[v,b]=(0,j.useState)(!1),[N,L]=(0,j.useState)("manager"),[T,z]=(0,j.useState)(""),[A,M]=(0,j.useState)([]),[B,ne]=(0,j.useState)(!1),[X,ke]=(0,j.useState)("Free Download Manager"),[ee,Ae]=(0,j.useState)({provider:"none",api_key:"",configured:!1,auto_download:!0,add_only_if_cached:!1}),[Je,pe]=(0,j.useState)({}),[le,Lt]=(0,j.useState)(null),[te,At]=(0,j.useState)(null),[fe,at]=(0,j.useState)(null),[qt,Pt]=(0,j.useState)(!1),Xe=(0,j.useRef)(null),wt=(0,j.useRef)(null),[xt,W]=(0,j.useState)({kind:"idle",text:""}),[fn,$e]=(0,j.useState)(!1),[ft,Se]=(0,j.useState)("sources"),zt=(0,j.useRef)(null),{directMatches:Rt,torrentMatches:R}=(0,j.useMemo)(()=>ld(a),[a]),Ee=l==="torrents"?R:Rt,oe=(0,j.useCallback)(async()=>{o(!0),W({kind:"idle",text:""});try{let C=await H.getSourcesForGame(e,t);if(C.ok){let O=C.theme||"auto";I(O),f(jr(O,document));let Z=C.open_mode;L(Z==="steam_browser"?"aria2":C.open_mode||"manager"),C.download_dir&&z(C.download_dir),Array.isArray(C.download_dirs)&&M(C.download_dirs),C.download_manager?.name&&ke(C.download_manager.name),C.debrid&&Ae(C.debrid),At(null),at(null),wt.current=null,Xe.current=null;let Y=Array.isArray(C.matches)?C.matches:[];i(Y);let V=ld(Y);V.directMatches.length===0&&V.torrentMatches.length>0?s("torrents"):s("direct"),h(null),y("0")}else i([]),W({kind:"error",text:C.error||"Failed to query external sources."})}catch(C){i([]),W({kind:"error",text:C instanceof Error?C.message:"Backend unavailable."})}finally{o(!1)}},[e,t]);(0,j.useEffect)(()=>{Vr(document),Xe.current=null,pe({}),oe()},[oe,t]),(0,j.useEffect)(()=>{let C=!1;return H.checkPluginUpdate(!1).then(O=>{!C&&O?.ok&&O.update_available&&O.latest_version&&Lt(O.latest_version)}).catch(()=>{}),()=>{C=!0}},[]),(0,j.useEffect)(()=>{if(ee.provider!=="torbox"||!ee.configured){pe({});return}let C=[],O=new Set;for(let Y of R)for(let V of Y.uris||[]){let We=wi(V);We&&!O.has(We)&&(O.add(We),C.push(We))}if(C.length===0){pe({});return}let Z=!1;return H.checkTorboxCache(C).then(Y=>{if(Z||!Y||typeof Y!="object")return;let V={};for(let[We,G]of Object.entries(Y))typeof G=="boolean"&&(V[We.toLowerCase()]=G);pe(V)}).catch(()=>{}),()=>{Z=!0}},[R,ee.provider,ee.configured]);let ae=(0,j.useCallback)(async(C,O)=>{Pt(!0);let Z=C.provider==="torbox"&&(O??0)>1;W({kind:"idle",text:Z?u("msg_zipping_torbox",{count:O??0}):u("msg_requesting_debrid",{provider:lr(C.provider)})});try{let Y=await H.debridDownloadReady({job_id:C.job_id,provider:C.provider,app_id:t,dir:T||void 0,game_title:e,image_url:n||vd(document)}),V=Y.manager_name||(N==="aria2"?u("btn_aria2_queue"):X);Y.ok?(At(null),at(null),wt.current=null,W({kind:"success",text:u("msg_sent_debrid",{provider:lr(C.provider),target:V})})):W({kind:"error",text:Y.error||`Failed to hand off ${lr(C.provider)} link.`})}catch(Y){W({kind:"error",text:Y instanceof Error?Y.message:"Debrid download handoff failed."})}finally{Pt(!1)}},[X,N,t,T,e,n]);(0,j.useEffect)(()=>{if(!te||!te.job_id||!ee.configured)return;let C=!1,O=null,Z=0,Y=async()=>{try{let V=await H.debridGetStatus({job_id:te.job_id,provider:te.provider,app_id:t});if(C)return;if(Z=0,at(V),V.ok&&V.ready){ee.auto_download&&wt.current===te.job_id&&Xe.current!==te.job_id&&(Xe.current=te.job_id,ae(te,V.file_count));return}}catch(V){if(Z+=1,!C&&Z>=2){let We=V instanceof Error?V.message:"Status poll failed";at(G=>G&&G.ok?G:{ok:!1,provider:te.provider,job_id:te.job_id,error:We})}}C||(O=window.setTimeout(Y,3500))};return Y(),()=>{C=!0,O!==null&&window.clearTimeout(O)}},[te,t,ee.configured,ee.auto_download,ae]),(0,j.useEffect)(()=>{if(k!=="auto"){f(jr(k,document));return}let C=()=>f(jr("auto",document));C();let O=window.setTimeout(C,600),Z=new MutationObserver(C);return document.head&&Z.observe(document.head,{childList:!0,subtree:!1}),()=>{window.clearTimeout(O),Z.disconnect()}},[k]),(0,j.useEffect)(()=>{if(!x)return;let C=Z=>{zt.current&&!zt.current.contains(Z.target)&&w(!1)},O=Z=>{Z.key==="Escape"&&w(!1)};return document.addEventListener("mousedown",C),document.addEventListener("keydown",O),()=>{document.removeEventListener("mousedown",C),document.removeEventListener("keydown",O)}},[x]);let ie=p!==null&&p>=0&&p<Ee.length?Ee[p]:null,he=ie?ie.uris.filter(C=>!!(C&&C.trim())):[],$=Ee.length>0,F=a.length>0,Fe=Ff(g),D=C=>{s(C),h(null),y("0"),w(!1),W({kind:"idle",text:""})},Ve=async()=>{At(null),at(null),Xe.current=null;try{await H.debridClearJob(t)}catch{}},be=async()=>{if(te)try{let C=await H.debridGetStatus({job_id:te.job_id,provider:te.provider,app_id:t});at(C)}catch{}},Ne=async C=>{if(!ie||v)return;if(he.length===0){W({kind:"error",text:u("msg_no_valid_links")});return}let O=m==="all"&&he.length>1,Z=Number.parseInt(m,10),Y=!Number.isNaN(Z)&&Z>=0&&Z<he.length?Z:0,V=O?he:[he[Y]],We=C||(l==="torrents"&&ee.configured?"debrid":N);if(We==="debrid"){if(!ee.configured){Se("debrid"),$e(!0);return}let G=lr(ee.provider);b(!0),W({kind:"idle",text:u("msg_sending_magnet",{provider:G})});try{let ze=await H.debridAddTorrent({magnet:V[0],app_id:t,title:ie.title});if(ze.ok&&ze.job_id){let it=ze.job||{provider:ze.provider||ee.provider,job_id:ze.job_id,title:ie.title,magnet:V[0],created_at:new Date().toISOString()};Xe.current=null,wt.current=it.job_id,at(null),At(it),W({kind:"success",text:u("msg_added_torrent",{provider:G})})}else W({kind:"error",text:ze.error||`Failed to add torrent to ${G}.`})}catch(ze){W({kind:"error",text:ze instanceof Error?ze.message:`Failed to contact ${G}.`})}finally{b(!1)}return}if(We==="aria2"){b(!0),W({kind:"idle",text:V.length===1?u("msg_queueing_aria2"):u("msg_queueing_aria2_multi",{count:V.length})});try{let G=0,ze="";for(let it of V){let Fn=await H.aria2AddDownload(it,void 0,T||void 0,{app_id:t,game_title:e,image_url:n||vd(document)});Fn.ok?G++:ze=Fn.error||"aria2c rejected the download URL."}G>0?W({kind:"success",text:G===1?u("msg_queued_aria2"):u("msg_queued_aria2_multi",{ok:G,total:V.length})}):W({kind:"error",text:ze||"Could not queue download in aria2c."})}catch(G){W({kind:"error",text:G instanceof Error?G.message:"Failed to contact aria2c backend."})}finally{b(!1)}return}if(We==="external_browser"){b(!0),W({kind:"idle",text:u("msg_opening_browser")});try{let G=await H.openUrlInBrowser(V[0],"external_browser");W({kind:G.ok?"success":"error",text:G.ok?G.message||"Opened link in default browser.":G.error||"Could not open link in default browser."})}catch(G){W({kind:"error",text:G instanceof Error?G.message:"Failed to open link in default browser."})}finally{b(!1)}return}b(!0),W({kind:"idle",text:V.length===1?u("msg_checking_link",{manager:X}):u("msg_sending_links",{count:V.length,manager:X})});try{if(V.length===1){let it=await H.resolveAndDownload(V[0]);if(it.requires_browser){let Wo=it.resolved_url||V[0],On=await H.openUrlInBrowser(Wo,"external_browser");W({kind:On.ok?"success":"error",text:On.ok?u("msg_webpage_detected",{status:it.status_code||200}):On.error||"HTML page detected, but browser window could not be opened."});return}let Fn=it.manager_name||(N==="aria2"?"aria2c (Steam Queue)":X);it.ok?W({kind:"success",text:it.message||`Download sent to ${Fn}.`}):W({kind:"error",text:it.error||`Failed to launch ${Fn}.`});return}let G=await H.sendBatchToFdm(V),ze=G.manager_name||X;G.ok?W({kind:"success",text:G.message||`Sent ${V.length} links to ${ze}.`}):W({kind:"error",text:G.error||`Failed to launch ${ze}.`})}catch(G){W({kind:"error",text:G instanceof Error?G.message:`Failed to send download to ${X}.`})}finally{b(!1)}},mt=l==="torrents"&&ee.configured,Pe=lr(ee.provider),$n=v?mt?u("btn_sending_to",{provider:Pe}):N==="aria2"?u("btn_queueing"):N==="manager"?u("btn_sending"):u("btn_opening"):mt?u("btn_send_to_provider",{provider:Pe}):N==="aria2"?u("btn_aria2_queue"):N==="external_browser"?u("btn_open_browser"):u("btn_download"),qe=mt?"manager":N==="manager"?"aria2":"manager",De=mt?u("tip_send_magnet_dm",{manager:X,provider:Pe}):qe==="aria2"?u("btn_aria2_queue"):u("tip_send_dm",{manager:X}),jo=r?u("checking_sources"):$?ie?id(ie).selectorLabel:l==="torrents"?u("select_torrent_source"):u("select_download_source"):l==="torrents"?u("no_torrents_found"):u("no_direct_links"),Ci=async C=>{z(C);try{let O=await H.setDownloadDir(C);O.ok&&(O.download_dir&&z(O.download_dir),Array.isArray(O.download_dirs)&&M(O.download_dirs))}catch{}},Vo=async()=>{if(!B){ne(!0);try{let C=await H.browseDownloadFolder();C.ok&&!C.cancelled&&C.download_dir&&(z(C.download_dir),Array.isArray(C.download_dirs)&&M(C.download_dirs),W({kind:"success",text:u("msg_save_folder_set",{dir:C.download_dir})}))}catch(C){W({kind:"error",text:C instanceof Error?C.message:"Could not open folder picker."})}finally{ne(!1)}}},Ei=(0,j.useCallback)(C=>{if(ee.provider!=="torbox"||!ee.configured)return null;let O=!1;for(let Z of C.uris||[]){let Y=wi(Z);if(Y&&Object.prototype.hasOwnProperty.call(Je,Y)){if(Je[Y]===!0)return!0;O=!0}}return O?!1:null},[Je,ee.provider,ee.configured]),qo=Math.max(0,Math.min(100,Number(fe?.progress??0)));return(0,S.jsxs)("div",{className:"sedl-purchase-wrapper","data-sedl-appid":t,children:[(0,S.jsxs)("div",{className:`sedl-card ${Fe}`,children:[(0,S.jsxs)("div",{className:"sedl-card-header",children:[(0,S.jsx)("h1",{className:"sedl-card-title",children:u("card_title",{game:e})}),(0,S.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[le&&(0,S.jsx)("button",{type:"button",className:"sedl-update-pill",title:u("upd_available_title",{version:le}),onClick:()=>{Se("sources"),$e(!0)},children:u("upd_badge_pill",{version:le})}),!r&&F&&(0,S.jsxs)("div",{className:"sedl-kind-switcher",role:"tablist","aria-label":"Download type",children:[(0,S.jsxs)("button",{type:"button",role:"tab","aria-selected":l==="direct",className:`sedl-kind-pill${l==="direct"?" sedl-kind-active":""}`,onClick:()=>D("direct"),children:[(0,S.jsx)("span",{children:u("tab_direct")}),(0,S.jsx)("span",{className:"sedl-kind-count",children:Rt.length})]}),(0,S.jsxs)("button",{type:"button",role:"tab","aria-selected":l==="torrents",className:`sedl-kind-pill${l==="torrents"?" sedl-kind-active":""}`,onClick:()=>D("torrents"),children:[(0,S.jsx)("span",{children:u("tab_torrents")}),(0,S.jsx)("span",{className:"sedl-kind-count",children:R.length})]})]})]})]}),ie&&he.length>1&&(0,S.jsxs)("div",{className:"sedl-link-picker-row",children:[(0,S.jsx)("label",{className:"sedl-link-picker-label",htmlFor:`sedl-link-select-${t}`,children:u("choose_link",{count:he.length})}),(0,S.jsxs)("select",{id:`sedl-link-select-${t}`,className:"sedl-link-select",value:m,title:m==="all"?u("all_links",{count:he.length}):he[Number.parseInt(m,10)||0]||"",onChange:C=>{y(C.target.value),W({kind:"idle",text:""})},children:[he.map((C,O)=>{let Z=Rf(C,O),Y=l==="torrents"?wi(C):null,V=Y&&Object.prototype.hasOwnProperty.call(Je,Y)?Je[Y]:null,We=V===!0?` \xB7 ${u("badge_cached")}`:V===!1?` \xB7 ${u("badge_uncached")}`:"";return(0,S.jsxs)("option",{value:String(O),title:Z.detail,children:[Z.label,We]},`${O}-${C.slice(0,32)}`)}),!mt&&(0,S.jsx)("option",{value:"all",children:u("all_links",{count:he.length})})]})]}),N==="aria2"&&!r&&F&&(0,S.jsxs)("div",{className:"sedl-link-picker-row",children:[(0,S.jsx)("label",{className:"sedl-link-picker-label",htmlFor:`sedl-dir-select-${t}`,children:u("save_to")}),(0,S.jsx)("select",{id:`sedl-dir-select-${t}`,className:"sedl-link-select",value:T,title:T||u("save_to"),onChange:C=>void Ci(C.target.value),children:(A.length>0?A:T?[T]:[]).map(C=>(0,S.jsx)("option",{value:C,children:C},C))}),(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn",disabled:B,title:u("browse"),onClick:Vo,children:B?u("browsing"):u("browse")})]}),te&&(0,S.jsxs)("div",{className:"sedl-debrid-tracker",children:[(0,S.jsxs)("div",{className:"sedl-tracker-top",children:[(0,S.jsxs)("div",{className:"sedl-tracker-title",children:[(0,S.jsx)("span",{className:"sedl-badge sedl-badge-found",children:fe?.provider_label||lr(te.provider)}),(0,S.jsx)("span",{className:"sedl-tracker-name",title:fe?.name||te.title,children:fe?.name||te.title||`Job #${te.job_id}`})]}),(0,S.jsxs)("div",{className:"sedl-tracker-actions",children:[fe?.ready&&(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn sedl-tracker-btn-ready",disabled:qt,onClick:()=>ae(te,fe.file_count),children:qt?te.provider==="torbox"&&(fe.file_count??0)>1?u("tracker_zipping"):u("btn_sending"):te.provider==="torbox"&&(fe.file_count??0)>1?u("tracker_zip_download",{count:fe.file_count??0}):u("tracker_download_via",{target:N==="aria2"?u("btn_aria2_queue"):X})}),(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn",title:u("tracker_refresh_tip"),onClick:be,children:"\u21BB"}),(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn",title:u("tracker_dismiss_tip"),onClick:Ve,children:"\xD7"})]})]}),(0,S.jsx)("div",{className:"sedl-progress-track",children:(0,S.jsx)("div",{className:"sedl-progress-fill",style:{width:`${qo}%`}})}),(0,S.jsxs)("div",{className:"sedl-tracker-stats",children:[(0,S.jsxs)("span",{children:[u("status_label")," ",(0,S.jsx)("strong",{children:fe?.error?`Error: ${fe.error}`:fe?.status||u("status_checking")})," \xB7 ",qo.toFixed(1),"%"]}),(0,S.jsxs)("span",{children:[fe?.ready?u("status_ready_direct"):`${Bf(fe?.speed_bps)} \xB7 ${u("status_seeders",{count:fe?.seeders??0})}`,fe?.size_bytes?` \xB7 ${sd(fe.size_bytes)}`:""]})]})]}),(0,S.jsxs)("div",{className:"sedl-card-footer-left",children:[(0,S.jsx)(y0,{}),xt.text?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("span",{className:`sedl-status-text${xt.kind==="success"?" sedl-status-success":xt.kind==="error"?" sedl-status-error":""}`,children:xt.text}),xt.kind==="error"&&(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Se(l==="torrents"?"debrid":"manager"),$e(!0)},children:u("configure_settings")})]}):!r&&!F?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("span",{className:"sedl-status-text",children:u("no_external_sources")}),(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Se("sources"),$e(!0)},children:u("open_plugin_settings")})]}):!r&&l==="torrents"?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("span",{className:"sedl-status-text",children:[R.length===1?u("torrent_option_one",{count:1}):u("torrent_option_many",{count:R.length})," \xB7 ",ee.configured?`${Pe}`:X]}),(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Se("debrid"),$e(!0)},children:ee.configured?u("debrid_settings"):u("setup_debrid")})]}):!r&&F?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("span",{className:"sedl-status-text",children:[Rt.length===1?u("direct_option_one",{count:1}):u("direct_option_many",{count:Rt.length})," ","\xB7 ",N==="aria2"?u("btn_aria2_queue"):X]}),(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Se("sources"),$e(!0)},children:u("plugin_settings")})]}):null]}),(0,S.jsxs)("div",{className:"sedl-action-bar",children:[(0,S.jsxs)("div",{className:"sedl-dropdown-anchor",ref:zt,children:[(0,S.jsxs)("button",{type:"button",className:"sedl-dropdown-trigger",disabled:r||!$,"aria-haspopup":"listbox","aria-expanded":x,title:ie?ie.title:jo,onClick:()=>w(C=>!C),children:[(0,S.jsx)("span",{className:"sedl-dropdown-label",children:jo}),(0,S.jsx)("span",{className:"sedl-dropdown-caret","aria-hidden":"true",children:"\u25BE"})]}),x&&$&&(0,S.jsx)("div",{className:"sedl-dropdown-menu",role:"listbox","aria-label":l==="torrents"?"External torrent sources":"External download sources",children:Ee.map((C,O)=>{let Z=id(C),Y=p===O,V=l==="torrents"?Ei(C):null;return(0,S.jsxs)("button",{type:"button",role:"option","aria-selected":Y,title:`${C.source_name} \u2014 ${C.title}`,className:`sedl-dropdown-option${Y?" sedl-selected":""}`,onClick:()=>{h(O),y("0"),w(!1),W({kind:"idle",text:""})},children:[(0,S.jsxs)("span",{className:"sedl-option-primary",children:[(0,S.jsx)("span",{children:Z.headline}),(0,S.jsxs)("span",{className:"sedl-option-badges",children:[V===!0?(0,S.jsx)("span",{className:"sedl-cache-pill sedl-cache-pill-cached",children:u("badge_cached")}):V===!1?(0,S.jsx)("span",{className:"sedl-cache-pill sedl-cache-pill-uncached",children:u("badge_uncached")}):null,l==="torrents"?(0,S.jsx)("span",{className:"sedl-option-links-badge",children:u("badge_torrent")}):C.uris.length>1?(0,S.jsx)("span",{className:"sedl-option-links-badge",children:Z.meta}):null]})]}),(0,S.jsx)("span",{className:"sedl-option-secondary",children:Z.releaseTitle})]},`${l}-${C.source_id}-${O}`)})})]}),(0,S.jsx)("button",{type:"button",className:"sedl-download-btn",disabled:r||!ie||v,onClick:()=>Ne(),children:$n}),(0,S.jsx)("button",{type:"button",className:"sedl-secondary-action-btn",disabled:r||!ie||v,title:De,"aria-label":De,onClick:()=>Ne(qe),children:qe==="aria2"?(0,S.jsx)(b0,{}):(0,S.jsx)(w0,{})})]})]}),fn&&(0,S.jsx)("div",{className:"sedl-modal-backdrop",role:"dialog","aria-modal":"true","aria-label":"Steam External DL Settings",onClick:C=>{C.target===C.currentTarget&&$e(!1)},children:(0,S.jsx)("div",{className:"sedl-modal-container",children:(0,S.jsx)(fd,{initialTab:ft,onClose:()=>$e(!1),onConfigChanged:C=>{C&&(I(C),f(jr(C,document))),oe()}})})})]})},Uo=null,Si=null,sr=null,md=!1;function qf(e=window.location){let t=(e.hostname||"").toLowerCase(),n=(e.pathname||"").match(v0);return!n||t&&!t.includes("steampowered.com")&&t!=="localhost"&&t!=="127.0.0.1"?null:n[1]}function k0(e=document){let n=(e.querySelector(".apphub_AppName")||e.querySelector("#appHubAppName"))?.textContent?.trim();return n||(e.title||"").replace(/\s+on\s+Steam\s*$/i,"").trim()||"This Game"}function vd(e=document){let t=e.querySelector("img.game_header_image_full")||e.querySelector(".game_header_image_ctn img"),n=t?.currentSrc||t?.src||"";if(n&&/^https?:\/\//i.test(n))return n;let r=e.querySelector('meta[property="og:image"]')?.content||"";return r&&/^https?:\/\//i.test(r)?r:""}function yd(){if(Uo){try{Uo.unmount()}catch{}Uo=null}let e=document.getElementById(hd);e&&e.parentNode&&e.parentNode.removeChild(e),Si=null}function jf(){if(typeof document>"u"||typeof window>"u")return;let e=qf(window.location);if(!e){Si!==null&&yd();return}let t=document.getElementById("game_area_purchase");if(!t||document.readyState==="loading"&&!document.querySelector(".apphub_AppName"))return;let n=document.getElementById(hd);if(n&&Si===e&&t.contains(n))return;yd(),Vr(document);let r=k0(document),o=vd(document),a=document.createElement("div");a.id=hd;let i=t.querySelectorAll(":scope > .game_area_purchase_game_wrapper, :scope > .game_area_purchase_game");i.length>0?i[i.length-1].insertAdjacentElement("afterend",a):t.appendChild(a),Uo=(0,Vf.createRoot)(a),Si=e,Uo.render((0,S.jsx)(x0,{gameTitle:r,appId:e,headerImageUrl:o}))}function Wf(){if(typeof window>"u"||typeof document>"u")return()=>{};if(md)return jf(),()=>{};md=!0;let e=!1,t=()=>{e||(e=!0,window.requestAnimationFrame(()=>{e=!1,jf()}))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t(),sr=new MutationObserver(t),document.body?sr.observe(document.body,{childList:!0,subtree:!0}):document.addEventListener("DOMContentLoaded",()=>{document.body&&sr&&sr.observe(document.body,{childList:!0,subtree:!0})},{once:!0});let n=window.history.pushState,r=window.history.replaceState;return window.history.pushState=function(...o){let a=n.apply(this,o);return t(),a},window.history.replaceState=function(...o){let a=r.apply(this,o);return t(),a},window.addEventListener("popstate",t),()=>{md=!1,window.removeEventListener("popstate",t),window.history.pushState=n,window.history.replaceState=r,sr&&(sr.disconnect(),sr=null),yd()}}typeof window<"u"&&(qf(window.location)!==null&&Wf(),(window.location.hostname||"").toLowerCase().includes("steampowered.com")&&od());var S0=typeof void 0=="function"?(void 0)("get_fdm_downloads"):async()=>"[]",C0=typeof void 0=="function"?(void 0)("aria2_get_downloads"):async()=>"[]",E0=typeof void 0=="function"?(void 0)("aria2_pause"):async()=>'{"ok":false}',N0=typeof void 0=="function"?(void 0)("aria2_resume"):async()=>'{"ok":false}',D0=typeof void 0=="function"?(void 0)("aria2_remove"):async()=>'{"ok":false}',M0=typeof void 0=="function"?(void 0)("aria2_retry"):async()=>'{"ok":false}',T0=typeof void 0=="function"?(void 0)("open_download_folder"):async()=>'{"ok":false}',L0=typeof void 0=="function"?(void 0)("check_plugin_update"):async()=>'{"ok":false}',A0=typeof void 0=="function"?(void 0)("install_plugin_update"):async()=>'{"ok":false}',P0=typeof void 0=="function"?(void 0)("open_url_in_browser"):async()=>'{"ok":false}',gd=()=>{Vr(document);let e=Wf(),t=od(),n=yf(()=>S0()),r=ff({getDownloads:()=>C0(),pause:l=>E0({payload:JSON.stringify({gid:l})}),resume:l=>N0({payload:JSON.stringify({gid:l})}),remove:l=>D0({payload:JSON.stringify({gid:l})}),retry:l=>M0({payload:JSON.stringify({gid:l})}),openFolder:l=>T0({payload:JSON.stringify({dir:l})})}),o=Af({checkUpdate:l=>L0({payload:JSON.stringify({force:!!l})}),installUpdate:l=>A0({payload:JSON.stringify(l?{download_url:l}:{})}),openUrl:l=>P0({payload:JSON.stringify({url:l,mode:"external_browser"})})}),a=()=>{o(),r(),n(),t(),e()};return{title:"Steam External DL",titleView:(0,S.jsx)("div",{children:"Steam External DL"}),icon:(0,S.jsx)(_0,{}),content:(0,S.jsx)(fd,{}),onDismount:a,onUnload:a}},_d;try{_d=typeof Ks=="function"?Ks(gd):gd}catch{_d=gd}var _v=_d;})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
