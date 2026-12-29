"use strict";(()=>{var am=Object.create;var Dd=Object.defineProperty;var im=Object.getOwnPropertyDescriptor;var lm=Object.getOwnPropertyNames;var sm=Object.getPrototypeOf,dm=Object.prototype.hasOwnProperty;var Xt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var um=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of lm(t))!dm.call(e,o)&&o!==n&&Dd(e,o,{get:()=>t[o],enumerable:!(r=im(t,o))||r.enumerable});return e};var Hn=(e,t,n)=>(n=e!=null?am(sm(e)):{},um(t||!e||!e.__esModule?Dd(n,"default",{value:e,enumerable:!0}):n,e));var Od=Xt(Q=>{"use strict";var Yr=Symbol.for("react.element"),cm=Symbol.for("react.portal"),pm=Symbol.for("react.fragment"),fm=Symbol.for("react.strict_mode"),mm=Symbol.for("react.profiler"),gm=Symbol.for("react.provider"),hm=Symbol.for("react.context"),vm=Symbol.for("react.forward_ref"),ym=Symbol.for("react.suspense"),_m=Symbol.for("react.memo"),bm=Symbol.for("react.lazy"),Td=Symbol.iterator;function wm(e){return e===null||typeof e!="object"?null:(e=Td&&e[Td]||e["@@iterator"],typeof e=="function"?e:null)}var Ld={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Pd=Object.assign,zd={};function cr(e,t,n){this.props=e,this.context=t,this.refs=zd,this.updater=n||Ld}cr.prototype.isReactComponent={};cr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};cr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Rd(){}Rd.prototype=cr.prototype;function Ii(e,t,n){this.props=e,this.context=t,this.refs=zd,this.updater=n||Ld}var Bi=Ii.prototype=new Rd;Bi.constructor=Ii;Pd(Bi,cr.prototype);Bi.isPureReactComponent=!0;var Md=Array.isArray,Id=Object.prototype.hasOwnProperty,$i={current:null},Bd={key:!0,ref:!0,__self:!0,__source:!0};function $d(e,t,n){var r,o={},a=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(a=""+t.key),t)Id.call(t,r)&&!Bd.hasOwnProperty(r)&&(o[r]=t[r]);var l=arguments.length-2;if(l===1)o.children=n;else if(1<l){for(var s=Array(l),c=0;c<l;c++)s[c]=arguments[c+2];o.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)o[r]===void 0&&(o[r]=l[r]);return{$$typeof:Yr,type:e,key:a,ref:i,props:o,_owner:$i.current}}function xm(e,t){return{$$typeof:Yr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Fi(e){return typeof e=="object"&&e!==null&&e.$$typeof===Yr}function km(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ad=/\/+/g;function Ri(e,t){return typeof e=="object"&&e!==null&&e.key!=null?km(""+e.key):t.toString(36)}function Xo(e,t,n,r,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Yr:case cm:i=!0}}if(i)return i=e,o=o(i),e=r===""?"."+Ri(i,0):r,Md(o)?(n="",e!=null&&(n=e.replace(Ad,"$&/")+"/"),Xo(o,t,n,"",function(c){return c})):o!=null&&(Fi(o)&&(o=xm(o,n+(!o.key||i&&i.key===o.key?"":(""+o.key).replace(Ad,"$&/")+"/")+e)),t.push(o)),1;if(i=0,r=r===""?".":r+":",Md(e))for(var l=0;l<e.length;l++){a=e[l];var s=r+Ri(a,l);i+=Xo(a,t,n,s,o)}else if(s=wm(e),typeof s=="function")for(e=s.call(e),l=0;!(a=e.next()).done;)a=a.value,s=r+Ri(a,l++),i+=Xo(a,t,n,s,o);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Jo(e,t,n){if(e==null)return e;var r=[],o=0;return Xo(e,r,"","",function(a){return t.call(n,a,o++)}),r}function Sm(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var et={current:null},ea={transition:null},Cm={ReactCurrentDispatcher:et,ReactCurrentBatchConfig:ea,ReactCurrentOwner:$i};function Fd(){throw Error("act(...) is not supported in production builds of React.")}Q.Children={map:Jo,forEach:function(e,t,n){Jo(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Jo(e,function(){t++}),t},toArray:function(e){return Jo(e,function(t){return t})||[]},only:function(e){if(!Fi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Q.Component=cr;Q.Fragment=pm;Q.Profiler=mm;Q.PureComponent=Ii;Q.StrictMode=fm;Q.Suspense=ym;Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Cm;Q.act=Fd;Q.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Pd({},e.props),o=e.key,a=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,i=$i.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)Id.call(t,s)&&!Bd.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var c=0;c<s;c++)l[c]=arguments[c+2];r.children=l}return{$$typeof:Yr,type:e.type,key:o,ref:a,props:r,_owner:i}};Q.createContext=function(e){return e={$$typeof:hm,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:gm,_context:e},e.Consumer=e};Q.createElement=$d;Q.createFactory=function(e){var t=$d.bind(null,e);return t.type=e,t};Q.createRef=function(){return{current:null}};Q.forwardRef=function(e){return{$$typeof:vm,render:e}};Q.isValidElement=Fi;Q.lazy=function(e){return{$$typeof:bm,_payload:{_status:-1,_result:e},_init:Sm}};Q.memo=function(e,t){return{$$typeof:_m,type:e,compare:t===void 0?null:t}};Q.startTransition=function(e){var t=ea.transition;ea.transition={};try{e()}finally{ea.transition=t}};Q.unstable_act=Fd;Q.useCallback=function(e,t){return et.current.useCallback(e,t)};Q.useContext=function(e){return et.current.useContext(e)};Q.useDebugValue=function(){};Q.useDeferredValue=function(e){return et.current.useDeferredValue(e)};Q.useEffect=function(e,t){return et.current.useEffect(e,t)};Q.useId=function(){return et.current.useId()};Q.useImperativeHandle=function(e,t,n){return et.current.useImperativeHandle(e,t,n)};Q.useInsertionEffect=function(e,t){return et.current.useInsertionEffect(e,t)};Q.useLayoutEffect=function(e,t){return et.current.useLayoutEffect(e,t)};Q.useMemo=function(e,t){return et.current.useMemo(e,t)};Q.useReducer=function(e,t,n){return et.current.useReducer(e,t,n)};Q.useRef=function(e){return et.current.useRef(e)};Q.useState=function(e){return et.current.useState(e)};Q.useSyncExternalStore=function(e,t,n){return et.current.useSyncExternalStore(e,t,n)};Q.useTransition=function(){return et.current.useTransition()};Q.version="18.3.1"});var Zr=Xt((q0,Hd)=>{"use strict";Hd.exports=Od()});var Zd=Xt(se=>{"use strict";function ji(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<ta(o,t))e[r]=t,e[n]=o,n=r;else break e}}function It(e){return e.length===0?null:e[0]}function ra(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,a=o>>>1;r<a;){var i=2*(r+1)-1,l=e[i],s=i+1,c=e[s];if(0>ta(l,n))s<o&&0>ta(c,l)?(e[r]=c,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<o&&0>ta(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function ta(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Ud=performance,se.unstable_now=function(){return Ud.now()}):(Oi=Date,jd=Oi.now(),se.unstable_now=function(){return Oi.now()-jd});var Ud,Oi,jd,Wt=[],gn=[],Em=1,kt=null,We=3,oa=!1,Un=!1,Xr=!1,Wd=typeof setTimeout=="function"?setTimeout:null,Gd=typeof clearTimeout=="function"?clearTimeout:null,Vd=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Vi(e){for(var t=It(gn);t!==null;){if(t.callback===null)ra(gn);else if(t.startTime<=e)ra(gn),t.sortIndex=t.expirationTime,ji(Wt,t);else break;t=It(gn)}}function qi(e){if(Xr=!1,Vi(e),!Un)if(It(Wt)!==null)Un=!0,Gi(Wi);else{var t=It(gn);t!==null&&Ki(qi,t.startTime-e)}}function Wi(e,t){Un=!1,Xr&&(Xr=!1,Gd(eo),eo=-1),oa=!0;var n=We;try{for(Vi(t),kt=It(Wt);kt!==null&&(!(kt.expirationTime>t)||e&&!Yd());){var r=kt.callback;if(typeof r=="function"){kt.callback=null,We=kt.priorityLevel;var o=r(kt.expirationTime<=t);t=se.unstable_now(),typeof o=="function"?kt.callback=o:kt===It(Wt)&&ra(Wt),Vi(t)}else ra(Wt);kt=It(Wt)}if(kt!==null)var a=!0;else{var i=It(gn);i!==null&&Ki(qi,i.startTime-t),a=!1}return a}finally{kt=null,We=n,oa=!1}}var aa=!1,na=null,eo=-1,Kd=5,Qd=-1;function Yd(){return!(se.unstable_now()-Qd<Kd)}function Hi(){if(na!==null){var e=se.unstable_now();Qd=e;var t=!0;try{t=na(!0,e)}finally{t?Jr():(aa=!1,na=null)}}else aa=!1}var Jr;typeof Vd=="function"?Jr=function(){Vd(Hi)}:typeof MessageChannel<"u"?(Ui=new MessageChannel,qd=Ui.port2,Ui.port1.onmessage=Hi,Jr=function(){qd.postMessage(null)}):Jr=function(){Wd(Hi,0)};var Ui,qd;function Gi(e){na=e,aa||(aa=!0,Jr())}function Ki(e,t){eo=Wd(function(){e(se.unstable_now())},t)}se.unstable_IdlePriority=5;se.unstable_ImmediatePriority=1;se.unstable_LowPriority=4;se.unstable_NormalPriority=3;se.unstable_Profiling=null;se.unstable_UserBlockingPriority=2;se.unstable_cancelCallback=function(e){e.callback=null};se.unstable_continueExecution=function(){Un||oa||(Un=!0,Gi(Wi))};se.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Kd=0<e?Math.floor(1e3/e):5};se.unstable_getCurrentPriorityLevel=function(){return We};se.unstable_getFirstCallbackNode=function(){return It(Wt)};se.unstable_next=function(e){switch(We){case 1:case 2:case 3:var t=3;break;default:t=We}var n=We;We=t;try{return e()}finally{We=n}};se.unstable_pauseExecution=function(){};se.unstable_requestPaint=function(){};se.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=We;We=e;try{return t()}finally{We=n}};se.unstable_scheduleCallback=function(e,t,n){var r=se.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:Em++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,ji(gn,e),It(Wt)===null&&e===It(gn)&&(Xr?(Gd(eo),eo=-1):Xr=!0,Ki(qi,n-r))):(e.sortIndex=o,ji(Wt,e),Un||oa||(Un=!0,Gi(Wi))),e};se.unstable_shouldYield=Yd;se.unstable_wrapCallback=function(e){var t=We;return function(){var n=We;We=t;try{return e.apply(this,arguments)}finally{We=n}}}});var Xd=Xt((G0,Jd)=>{"use strict";Jd.exports=Zd()});var rf=Xt(bt=>{"use strict";var Nm=Zr(),yt=Xd();function E(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ic=new Set,ko={};function tr(e,t){Lr(e,t),Lr(e+"Capture",t)}function Lr(e,t){for(ko[e]=t,e=0;e<t.length;e++)ic.add(t[e])}var an=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vl=Object.prototype.hasOwnProperty,Dm=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,eu={},tu={};function Tm(e){return vl.call(tu,e)?!0:vl.call(eu,e)?!1:Dm.test(e)?tu[e]=!0:(eu[e]=!0,!1)}function Mm(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Am(e,t,n,r){if(t===null||typeof t>"u"||Mm(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function rt(e,t,n,r,o,a,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=i}var je={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){je[e]=new rt(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];je[t]=new rt(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){je[e]=new rt(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){je[e]=new rt(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){je[e]=new rt(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){je[e]=new rt(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){je[e]=new rt(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){je[e]=new rt(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){je[e]=new rt(e,5,!1,e.toLowerCase(),null,!1,!1)});var ds=/[\-:]([a-z])/g;function us(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ds,us);je[t]=new rt(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ds,us);je[t]=new rt(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ds,us);je[t]=new rt(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){je[e]=new rt(e,1,!1,e.toLowerCase(),null,!1,!1)});je.xlinkHref=new rt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){je[e]=new rt(e,1,!1,e.toLowerCase(),null,!0,!0)});function cs(e,t,n,r){var o=je.hasOwnProperty(t)?je[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Am(t,n,o,r)&&(n=null),r||o===null?Tm(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var un=Nm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ia=Symbol.for("react.element"),mr=Symbol.for("react.portal"),gr=Symbol.for("react.fragment"),ps=Symbol.for("react.strict_mode"),yl=Symbol.for("react.profiler"),lc=Symbol.for("react.provider"),sc=Symbol.for("react.context"),fs=Symbol.for("react.forward_ref"),_l=Symbol.for("react.suspense"),bl=Symbol.for("react.suspense_list"),ms=Symbol.for("react.memo"),vn=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var dc=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var nu=Symbol.iterator;function to(e){return e===null||typeof e!="object"?null:(e=nu&&e[nu]||e["@@iterator"],typeof e=="function"?e:null)}var _e=Object.assign,Qi;function uo(e){if(Qi===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Qi=t&&t[1]||""}return`
`+Qi+e}var Yi=!1;function Zi(e,t){if(!e||Yi)return"";Yi=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var o=c.stack.split(`
`),a=r.stack.split(`
`),i=o.length-1,l=a.length-1;1<=i&&0<=l&&o[i]!==a[l];)l--;for(;1<=i&&0<=l;i--,l--)if(o[i]!==a[l]){if(i!==1||l!==1)do if(i--,l--,0>l||o[i]!==a[l]){var s=`
`+o[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=l);break}}}finally{Yi=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?uo(e):""}function Lm(e){switch(e.tag){case 5:return uo(e.type);case 16:return uo("Lazy");case 13:return uo("Suspense");case 19:return uo("SuspenseList");case 0:case 2:case 15:return e=Zi(e.type,!1),e;case 11:return e=Zi(e.type.render,!1),e;case 1:return e=Zi(e.type,!0),e;default:return""}}function wl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case gr:return"Fragment";case mr:return"Portal";case yl:return"Profiler";case ps:return"StrictMode";case _l:return"Suspense";case bl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case sc:return(e.displayName||"Context")+".Consumer";case lc:return(e._context.displayName||"Context")+".Provider";case fs:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ms:return t=e.displayName||null,t!==null?t:wl(e.type)||"Memo";case vn:t=e._payload,e=e._init;try{return wl(e(t))}catch{}}return null}function Pm(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return wl(t);case 8:return t===ps?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function An(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function uc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function zm(e){var t=uc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function la(e){e._valueTracker||(e._valueTracker=zm(e))}function cc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=uc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ra(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function xl(e,t){var n=t.checked;return _e({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ru(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=An(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function pc(e,t){t=t.checked,t!=null&&cs(e,"checked",t,!1)}function kl(e,t){pc(e,t);var n=An(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Sl(e,t.type,n):t.hasOwnProperty("defaultValue")&&Sl(e,t.type,An(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ou(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Sl(e,t,n){(t!=="number"||Ra(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var co=Array.isArray;function Er(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+An(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Cl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(E(91));return _e({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function au(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(E(92));if(co(n)){if(1<n.length)throw Error(E(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:An(n)}}function fc(e,t){var n=An(t.value),r=An(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function iu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function mc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function El(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?mc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var sa,gc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(sa=sa||document.createElement("div"),sa.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=sa.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function So(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var mo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Rm=["Webkit","ms","Moz","O"];Object.keys(mo).forEach(function(e){Rm.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),mo[t]=mo[e]})});function hc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||mo.hasOwnProperty(e)&&mo[e]?(""+t).trim():t+"px"}function vc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=hc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Im=_e({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Nl(e,t){if(t){if(Im[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(E(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(E(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(E(61))}if(t.style!=null&&typeof t.style!="object")throw Error(E(62))}}function Dl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tl=null;function gs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ml=null,Nr=null,Dr=null;function lu(e){if(e=Uo(e)){if(typeof Ml!="function")throw Error(E(280));var t=e.stateNode;t&&(t=di(t),Ml(e.stateNode,e.type,t))}}function yc(e){Nr?Dr?Dr.push(e):Dr=[e]:Nr=e}function _c(){if(Nr){var e=Nr,t=Dr;if(Dr=Nr=null,lu(e),t)for(e=0;e<t.length;e++)lu(t[e])}}function bc(e,t){return e(t)}function wc(){}var Ji=!1;function xc(e,t,n){if(Ji)return e(t,n);Ji=!0;try{return bc(e,t,n)}finally{Ji=!1,(Nr!==null||Dr!==null)&&(wc(),_c())}}function Co(e,t){var n=e.stateNode;if(n===null)return null;var r=di(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(E(231,t,typeof n));return n}var Al=!1;if(an)try{pr={},Object.defineProperty(pr,"passive",{get:function(){Al=!0}}),window.addEventListener("test",pr,pr),window.removeEventListener("test",pr,pr)}catch{Al=!1}var pr;function Bm(e,t,n,r,o,a,i,l,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(h){this.onError(h)}}var go=!1,Ia=null,Ba=!1,Ll=null,$m={onError:function(e){go=!0,Ia=e}};function Fm(e,t,n,r,o,a,i,l,s){go=!1,Ia=null,Bm.apply($m,arguments)}function Om(e,t,n,r,o,a,i,l,s){if(Fm.apply(this,arguments),go){if(go){var c=Ia;go=!1,Ia=null}else throw Error(E(198));Ba||(Ba=!0,Ll=c)}}function nr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function kc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function su(e){if(nr(e)!==e)throw Error(E(188))}function Hm(e){var t=e.alternate;if(!t){if(t=nr(e),t===null)throw Error(E(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return su(o),e;if(a===r)return su(o),t;a=a.sibling}throw Error(E(188))}if(n.return!==r.return)n=o,r=a;else{for(var i=!1,l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i){for(l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i)throw Error(E(189))}}if(n.alternate!==r)throw Error(E(190))}if(n.tag!==3)throw Error(E(188));return n.stateNode.current===n?e:t}function Sc(e){return e=Hm(e),e!==null?Cc(e):null}function Cc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Cc(e);if(t!==null)return t;e=e.sibling}return null}var Ec=yt.unstable_scheduleCallback,du=yt.unstable_cancelCallback,Um=yt.unstable_shouldYield,jm=yt.unstable_requestPaint,ke=yt.unstable_now,Vm=yt.unstable_getCurrentPriorityLevel,hs=yt.unstable_ImmediatePriority,Nc=yt.unstable_UserBlockingPriority,$a=yt.unstable_NormalPriority,qm=yt.unstable_LowPriority,Dc=yt.unstable_IdlePriority,ai=null,Yt=null;function Wm(e){if(Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot(ai,e,void 0,(e.current.flags&128)===128)}catch{}}var Ht=Math.clz32?Math.clz32:Qm,Gm=Math.log,Km=Math.LN2;function Qm(e){return e>>>=0,e===0?32:31-(Gm(e)/Km|0)|0}var da=64,ua=4194304;function po(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Fa(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~o;l!==0?r=po(l):(a&=i,a!==0&&(r=po(a)))}else i=n&~o,i!==0?r=po(i):a!==0&&(r=po(a));if(r===0)return 0;if(t!==0&&t!==r&&!(t&o)&&(o=r&-r,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ht(t),o=1<<n,r|=e[n],t&=~o;return r}function Ym(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zm(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-Ht(a),l=1<<i,s=o[i];s===-1?(!(l&n)||l&r)&&(o[i]=Ym(l,t)):s<=t&&(e.expiredLanes|=l),a&=~l}}function Pl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Tc(){var e=da;return da<<=1,!(da&4194240)&&(da=64),e}function Xi(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Oo(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ht(t),e[t]=n}function Jm(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Ht(n),a=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~a}}function vs(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ht(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var re=0;function Mc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ac,ys,Lc,Pc,zc,zl=!1,ca=[],kn=null,Sn=null,Cn=null,Eo=new Map,No=new Map,_n=[],Xm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function uu(e,t){switch(e){case"focusin":case"focusout":kn=null;break;case"dragenter":case"dragleave":Sn=null;break;case"mouseover":case"mouseout":Cn=null;break;case"pointerover":case"pointerout":Eo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":No.delete(t.pointerId)}}function no(e,t,n,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},t!==null&&(t=Uo(t),t!==null&&ys(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function eg(e,t,n,r,o){switch(t){case"focusin":return kn=no(kn,e,t,n,r,o),!0;case"dragenter":return Sn=no(Sn,e,t,n,r,o),!0;case"mouseover":return Cn=no(Cn,e,t,n,r,o),!0;case"pointerover":var a=o.pointerId;return Eo.set(a,no(Eo.get(a)||null,e,t,n,r,o)),!0;case"gotpointercapture":return a=o.pointerId,No.set(a,no(No.get(a)||null,e,t,n,r,o)),!0}return!1}function Rc(e){var t=qn(e.target);if(t!==null){var n=nr(t);if(n!==null){if(t=n.tag,t===13){if(t=kc(n),t!==null){e.blockedOn=t,zc(e.priority,function(){Lc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ca(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Rl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Tl=r,n.target.dispatchEvent(r),Tl=null}else return t=Uo(n),t!==null&&ys(t),e.blockedOn=n,!1;t.shift()}return!0}function cu(e,t,n){Ca(e)&&n.delete(t)}function tg(){zl=!1,kn!==null&&Ca(kn)&&(kn=null),Sn!==null&&Ca(Sn)&&(Sn=null),Cn!==null&&Ca(Cn)&&(Cn=null),Eo.forEach(cu),No.forEach(cu)}function ro(e,t){e.blockedOn===t&&(e.blockedOn=null,zl||(zl=!0,yt.unstable_scheduleCallback(yt.unstable_NormalPriority,tg)))}function Do(e){function t(o){return ro(o,e)}if(0<ca.length){ro(ca[0],e);for(var n=1;n<ca.length;n++){var r=ca[n];r.blockedOn===e&&(r.blockedOn=null)}}for(kn!==null&&ro(kn,e),Sn!==null&&ro(Sn,e),Cn!==null&&ro(Cn,e),Eo.forEach(t),No.forEach(t),n=0;n<_n.length;n++)r=_n[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<_n.length&&(n=_n[0],n.blockedOn===null);)Rc(n),n.blockedOn===null&&_n.shift()}var Tr=un.ReactCurrentBatchConfig,Oa=!0;function ng(e,t,n,r){var o=re,a=Tr.transition;Tr.transition=null;try{re=1,_s(e,t,n,r)}finally{re=o,Tr.transition=a}}function rg(e,t,n,r){var o=re,a=Tr.transition;Tr.transition=null;try{re=4,_s(e,t,n,r)}finally{re=o,Tr.transition=a}}function _s(e,t,n,r){if(Oa){var o=Rl(e,t,n,r);if(o===null)il(e,t,r,Ha,n),uu(e,r);else if(eg(o,e,t,n,r))r.stopPropagation();else if(uu(e,r),t&4&&-1<Xm.indexOf(e)){for(;o!==null;){var a=Uo(o);if(a!==null&&Ac(a),a=Rl(e,t,n,r),a===null&&il(e,t,r,Ha,n),a===o)break;o=a}o!==null&&r.stopPropagation()}else il(e,t,r,null,n)}}var Ha=null;function Rl(e,t,n,r){if(Ha=null,e=gs(r),e=qn(e),e!==null)if(t=nr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=kc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Ha=e,null}function Ic(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Vm()){case hs:return 1;case Nc:return 4;case $a:case qm:return 16;case Dc:return 536870912;default:return 16}default:return 16}}var wn=null,bs=null,Ea=null;function Bc(){if(Ea)return Ea;var e,t=bs,n=t.length,r,o="value"in wn?wn.value:wn.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[a-r];r++);return Ea=o.slice(e,1<r?1-r:void 0)}function Na(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function pa(){return!0}function pu(){return!1}function _t(e){function t(n,r,o,a,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?pa:pu,this.isPropagationStopped=pu,this}return _e(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=pa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=pa)},persist:function(){},isPersistent:pa}),t}var Fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ws=_t(Fr),Ho=_e({},Fr,{view:0,detail:0}),og=_t(Ho),el,tl,oo,ii=_e({},Ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==oo&&(oo&&e.type==="mousemove"?(el=e.screenX-oo.screenX,tl=e.screenY-oo.screenY):tl=el=0,oo=e),el)},movementY:function(e){return"movementY"in e?e.movementY:tl}}),fu=_t(ii),ag=_e({},ii,{dataTransfer:0}),ig=_t(ag),lg=_e({},Ho,{relatedTarget:0}),nl=_t(lg),sg=_e({},Fr,{animationName:0,elapsedTime:0,pseudoElement:0}),dg=_t(sg),ug=_e({},Fr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cg=_t(ug),pg=_e({},Fr,{data:0}),mu=_t(pg),fg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=gg[e])?!!t[e]:!1}function xs(){return hg}var vg=_e({},Ho,{key:function(e){if(e.key){var t=fg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Na(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?mg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xs,charCode:function(e){return e.type==="keypress"?Na(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Na(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),yg=_t(vg),_g=_e({},ii,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gu=_t(_g),bg=_e({},Ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xs}),wg=_t(bg),xg=_e({},Fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),kg=_t(xg),Sg=_e({},ii,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Cg=_t(Sg),Eg=[9,13,27,32],ks=an&&"CompositionEvent"in window,ho=null;an&&"documentMode"in document&&(ho=document.documentMode);var Ng=an&&"TextEvent"in window&&!ho,$c=an&&(!ks||ho&&8<ho&&11>=ho),hu=" ",vu=!1;function Fc(e,t){switch(e){case"keyup":return Eg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Oc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var hr=!1;function Dg(e,t){switch(e){case"compositionend":return Oc(t);case"keypress":return t.which!==32?null:(vu=!0,hu);case"textInput":return e=t.data,e===hu&&vu?null:e;default:return null}}function Tg(e,t){if(hr)return e==="compositionend"||!ks&&Fc(e,t)?(e=Bc(),Ea=bs=wn=null,hr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $c&&t.locale!=="ko"?null:t.data;default:return null}}var Mg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Mg[e.type]:t==="textarea"}function Hc(e,t,n,r){yc(r),t=Ua(t,"onChange"),0<t.length&&(n=new ws("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var vo=null,To=null;function Ag(e){Jc(e,0)}function li(e){var t=_r(e);if(cc(t))return e}function Lg(e,t){if(e==="change")return t}var Uc=!1;an&&(an?(ma="oninput"in document,ma||(rl=document.createElement("div"),rl.setAttribute("oninput","return;"),ma=typeof rl.oninput=="function"),fa=ma):fa=!1,Uc=fa&&(!document.documentMode||9<document.documentMode));var fa,ma,rl;function _u(){vo&&(vo.detachEvent("onpropertychange",jc),To=vo=null)}function jc(e){if(e.propertyName==="value"&&li(To)){var t=[];Hc(t,To,e,gs(e)),xc(Ag,t)}}function Pg(e,t,n){e==="focusin"?(_u(),vo=t,To=n,vo.attachEvent("onpropertychange",jc)):e==="focusout"&&_u()}function zg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return li(To)}function Rg(e,t){if(e==="click")return li(t)}function Ig(e,t){if(e==="input"||e==="change")return li(t)}function Bg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var jt=typeof Object.is=="function"?Object.is:Bg;function Mo(e,t){if(jt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!vl.call(t,o)||!jt(e[o],t[o]))return!1}return!0}function bu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function wu(e,t){var n=bu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=bu(n)}}function Vc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function qc(){for(var e=window,t=Ra();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ra(e.document)}return t}function Ss(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function $g(e){var t=qc(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Vc(n.ownerDocument.documentElement,n)){if(r!==null&&Ss(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=wu(n,a);var i=wu(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Fg=an&&"documentMode"in document&&11>=document.documentMode,vr=null,Il=null,yo=null,Bl=!1;function xu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Bl||vr==null||vr!==Ra(r)||(r=vr,"selectionStart"in r&&Ss(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),yo&&Mo(yo,r)||(yo=r,r=Ua(Il,"onSelect"),0<r.length&&(t=new ws("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=vr)))}function ga(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var yr={animationend:ga("Animation","AnimationEnd"),animationiteration:ga("Animation","AnimationIteration"),animationstart:ga("Animation","AnimationStart"),transitionend:ga("Transition","TransitionEnd")},ol={},Wc={};an&&(Wc=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function si(e){if(ol[e])return ol[e];if(!yr[e])return e;var t=yr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Wc)return ol[e]=t[n];return e}var Gc=si("animationend"),Kc=si("animationiteration"),Qc=si("animationstart"),Yc=si("transitionend"),Zc=new Map,ku="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Pn(e,t){Zc.set(e,t),tr(t,[e])}for(ha=0;ha<ku.length;ha++)va=ku[ha],Su=va.toLowerCase(),Cu=va[0].toUpperCase()+va.slice(1),Pn(Su,"on"+Cu);var va,Su,Cu,ha;Pn(Gc,"onAnimationEnd");Pn(Kc,"onAnimationIteration");Pn(Qc,"onAnimationStart");Pn("dblclick","onDoubleClick");Pn("focusin","onFocus");Pn("focusout","onBlur");Pn(Yc,"onTransitionEnd");Lr("onMouseEnter",["mouseout","mouseover"]);Lr("onMouseLeave",["mouseout","mouseover"]);Lr("onPointerEnter",["pointerout","pointerover"]);Lr("onPointerLeave",["pointerout","pointerover"]);tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Og=new Set("cancel close invalid load scroll toggle".split(" ").concat(fo));function Eu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Om(r,t,void 0,e),e.currentTarget=null}function Jc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==a&&o.isPropagationStopped())break e;Eu(o,l,c),a=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,c=l.currentTarget,l=l.listener,s!==a&&o.isPropagationStopped())break e;Eu(o,l,c),a=s}}}if(Ba)throw e=Ll,Ba=!1,Ll=null,e}function ue(e,t){var n=t[Ul];n===void 0&&(n=t[Ul]=new Set);var r=e+"__bubble";n.has(r)||(Xc(t,e,2,!1),n.add(r))}function al(e,t,n){var r=0;t&&(r|=4),Xc(n,e,r,t)}var ya="_reactListening"+Math.random().toString(36).slice(2);function Ao(e){if(!e[ya]){e[ya]=!0,ic.forEach(function(n){n!=="selectionchange"&&(Og.has(n)||al(n,!1,e),al(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ya]||(t[ya]=!0,al("selectionchange",!1,t))}}function Xc(e,t,n,r){switch(Ic(t)){case 1:var o=ng;break;case 4:o=rg;break;default:o=_s}n=o.bind(null,t,n,e),o=void 0,!Al||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function il(e,t,n,r,o){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===o||l.nodeType===8&&l.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===o||s.nodeType===8&&s.parentNode===o))return;i=i.return}for(;l!==null;){if(i=qn(l),i===null)return;if(s=i.tag,s===5||s===6){r=a=i;continue e}l=l.parentNode}}r=r.return}xc(function(){var c=a,h=gs(n),m=[];e:{var y=Zc.get(e);if(y!==void 0){var b=ws,w=e;switch(e){case"keypress":if(Na(n)===0)break e;case"keydown":case"keyup":b=yg;break;case"focusin":w="focus",b=nl;break;case"focusout":w="blur",b=nl;break;case"beforeblur":case"afterblur":b=nl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=fu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=ig;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=wg;break;case Gc:case Kc:case Qc:b=dg;break;case Yc:b=kg;break;case"scroll":b=og;break;case"wheel":b=Cg;break;case"copy":case"cut":case"paste":b=cg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=gu}var k=(t&4)!==0,$=!k&&e==="scroll",g=k?y!==null?y+"Capture":null:y;k=[];for(var f=c,v;f!==null;){v=f;var x=v.stateNode;if(v.tag===5&&x!==null&&(v=x,g!==null&&(x=Co(f,g),x!=null&&k.push(Lo(f,x,v)))),$)break;f=f.return}0<k.length&&(y=new b(y,w,null,n,h),m.push({event:y,listeners:k}))}}if(!(t&7)){e:{if(y=e==="mouseover"||e==="pointerover",b=e==="mouseout"||e==="pointerout",y&&n!==Tl&&(w=n.relatedTarget||n.fromElement)&&(qn(w)||w[ln]))break e;if((b||y)&&(y=h.window===h?h:(y=h.ownerDocument)?y.defaultView||y.parentWindow:window,b?(w=n.relatedTarget||n.toElement,b=c,w=w?qn(w):null,w!==null&&($=nr(w),w!==$||w.tag!==5&&w.tag!==6)&&(w=null)):(b=null,w=c),b!==w)){if(k=fu,x="onMouseLeave",g="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(k=gu,x="onPointerLeave",g="onPointerEnter",f="pointer"),$=b==null?y:_r(b),v=w==null?y:_r(w),y=new k(x,f+"leave",b,n,h),y.target=$,y.relatedTarget=v,x=null,qn(h)===c&&(k=new k(g,f+"enter",w,n,h),k.target=v,k.relatedTarget=$,x=k),$=x,b&&w)t:{for(k=b,g=w,f=0,v=k;v;v=fr(v))f++;for(v=0,x=g;x;x=fr(x))v++;for(;0<f-v;)k=fr(k),f--;for(;0<v-f;)g=fr(g),v--;for(;f--;){if(k===g||g!==null&&k===g.alternate)break t;k=fr(k),g=fr(g)}k=null}else k=null;b!==null&&Nu(m,y,b,k,!1),w!==null&&$!==null&&Nu(m,$,w,k,!0)}}e:{if(y=c?_r(c):window,b=y.nodeName&&y.nodeName.toLowerCase(),b==="select"||b==="input"&&y.type==="file")var N=Lg;else if(yu(y))if(Uc)N=Ig;else{N=zg;var A=Pg}else(b=y.nodeName)&&b.toLowerCase()==="input"&&(y.type==="checkbox"||y.type==="radio")&&(N=Rg);if(N&&(N=N(e,c))){Hc(m,N,n,h);break e}A&&A(e,y,c),e==="focusout"&&(A=y._wrapperState)&&A.controlled&&y.type==="number"&&Sl(y,"number",y.value)}switch(A=c?_r(c):window,e){case"focusin":(yu(A)||A.contentEditable==="true")&&(vr=A,Il=c,yo=null);break;case"focusout":yo=Il=vr=null;break;case"mousedown":Bl=!0;break;case"contextmenu":case"mouseup":case"dragend":Bl=!1,xu(m,n,h);break;case"selectionchange":if(Fg)break;case"keydown":case"keyup":xu(m,n,h)}var M;if(ks)e:{switch(e){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else hr?Fc(e,n)&&(R="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&($c&&n.locale!=="ko"&&(hr||R!=="onCompositionStart"?R==="onCompositionEnd"&&hr&&(M=Bc()):(wn=h,bs="value"in wn?wn.value:wn.textContent,hr=!0)),A=Ua(c,R),0<A.length&&(R=new mu(R,e,null,n,h),m.push({event:R,listeners:A}),M?R.data=M:(M=Oc(n),M!==null&&(R.data=M)))),(M=Ng?Dg(e,n):Tg(e,n))&&(c=Ua(c,"onBeforeInput"),0<c.length&&(h=new mu("onBeforeInput","beforeinput",null,n,h),m.push({event:h,listeners:c}),h.data=M))}Jc(m,t)})}function Lo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ua(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=Co(e,n),a!=null&&r.unshift(Lo(e,a,o)),a=Co(e,t),a!=null&&r.push(Lo(e,a,o))),e=e.return}return r}function fr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Nu(e,t,n,r,o){for(var a=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,c=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&c!==null&&(l=c,o?(s=Co(n,a),s!=null&&i.unshift(Lo(n,s,l))):o||(s=Co(n,a),s!=null&&i.push(Lo(n,s,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Hg=/\r\n?/g,Ug=/\u0000|\uFFFD/g;function Du(e){return(typeof e=="string"?e:""+e).replace(Hg,`
`).replace(Ug,"")}function _a(e,t,n){if(t=Du(t),Du(e)!==t&&n)throw Error(E(425))}function ja(){}var $l=null,Fl=null;function Ol(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Hl=typeof setTimeout=="function"?setTimeout:void 0,jg=typeof clearTimeout=="function"?clearTimeout:void 0,Tu=typeof Promise=="function"?Promise:void 0,Vg=typeof queueMicrotask=="function"?queueMicrotask:typeof Tu<"u"?function(e){return Tu.resolve(null).then(e).catch(qg)}:Hl;function qg(e){setTimeout(function(){throw e})}function ll(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Do(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Do(t)}function En(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Mu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Or=Math.random().toString(36).slice(2),Qt="__reactFiber$"+Or,Po="__reactProps$"+Or,ln="__reactContainer$"+Or,Ul="__reactEvents$"+Or,Wg="__reactListeners$"+Or,Gg="__reactHandles$"+Or;function qn(e){var t=e[Qt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ln]||n[Qt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Mu(e);e!==null;){if(n=e[Qt])return n;e=Mu(e)}return t}e=n,n=e.parentNode}return null}function Uo(e){return e=e[Qt]||e[ln],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function _r(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(E(33))}function di(e){return e[Po]||null}var jl=[],br=-1;function zn(e){return{current:e}}function ce(e){0>br||(e.current=jl[br],jl[br]=null,br--)}function de(e,t){br++,jl[br]=e.current,e.current=t}var Ln={},Ye=zn(Ln),st=zn(!1),Yn=Ln;function Pr(e,t){var n=e.type.contextTypes;if(!n)return Ln;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in n)o[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function dt(e){return e=e.childContextTypes,e!=null}function Va(){ce(st),ce(Ye)}function Au(e,t,n){if(Ye.current!==Ln)throw Error(E(168));de(Ye,t),de(st,n)}function ep(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(E(108,Pm(e)||"Unknown",o));return _e({},n,r)}function qa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ln,Yn=Ye.current,de(Ye,e),de(st,st.current),!0}function Lu(e,t,n){var r=e.stateNode;if(!r)throw Error(E(169));n?(e=ep(e,t,Yn),r.__reactInternalMemoizedMergedChildContext=e,ce(st),ce(Ye),de(Ye,e)):ce(st),de(st,n)}var tn=null,ui=!1,sl=!1;function tp(e){tn===null?tn=[e]:tn.push(e)}function Kg(e){ui=!0,tp(e)}function Rn(){if(!sl&&tn!==null){sl=!0;var e=0,t=re;try{var n=tn;for(re=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}tn=null,ui=!1}catch(o){throw tn!==null&&(tn=tn.slice(e+1)),Ec(hs,Rn),o}finally{re=t,sl=!1}}return null}var wr=[],xr=0,Wa=null,Ga=0,St=[],Ct=0,Zn=null,nn=1,rn="";function jn(e,t){wr[xr++]=Ga,wr[xr++]=Wa,Wa=e,Ga=t}function np(e,t,n){St[Ct++]=nn,St[Ct++]=rn,St[Ct++]=Zn,Zn=e;var r=nn;e=rn;var o=32-Ht(r)-1;r&=~(1<<o),n+=1;var a=32-Ht(t)+o;if(30<a){var i=o-o%5;a=(r&(1<<i)-1).toString(32),r>>=i,o-=i,nn=1<<32-Ht(t)+o|n<<o|r,rn=a+e}else nn=1<<a|n<<o|r,rn=e}function Cs(e){e.return!==null&&(jn(e,1),np(e,1,0))}function Es(e){for(;e===Wa;)Wa=wr[--xr],wr[xr]=null,Ga=wr[--xr],wr[xr]=null;for(;e===Zn;)Zn=St[--Ct],St[Ct]=null,rn=St[--Ct],St[Ct]=null,nn=St[--Ct],St[Ct]=null}var vt=null,ht=null,me=!1,Ot=null;function rp(e,t){var n=Et(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Pu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,vt=e,ht=En(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,vt=e,ht=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Zn!==null?{id:nn,overflow:rn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Et(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,vt=e,ht=null,!0):!1;default:return!1}}function Vl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ql(e){if(me){var t=ht;if(t){var n=t;if(!Pu(e,t)){if(Vl(e))throw Error(E(418));t=En(n.nextSibling);var r=vt;t&&Pu(e,t)?rp(r,n):(e.flags=e.flags&-4097|2,me=!1,vt=e)}}else{if(Vl(e))throw Error(E(418));e.flags=e.flags&-4097|2,me=!1,vt=e}}}function zu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;vt=e}function ba(e){if(e!==vt)return!1;if(!me)return zu(e),me=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ol(e.type,e.memoizedProps)),t&&(t=ht)){if(Vl(e))throw op(),Error(E(418));for(;t;)rp(e,t),t=En(t.nextSibling)}if(zu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ht=En(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ht=null}}else ht=vt?En(e.stateNode.nextSibling):null;return!0}function op(){for(var e=ht;e;)e=En(e.nextSibling)}function zr(){ht=vt=null,me=!1}function Ns(e){Ot===null?Ot=[e]:Ot.push(e)}var Qg=un.ReactCurrentBatchConfig;function ao(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(E(309));var r=n.stateNode}if(!r)throw Error(E(147,e));var o=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(i){var l=o.refs;i===null?delete l[a]:l[a]=i},t._stringRef=a,t)}if(typeof e!="string")throw Error(E(284));if(!n._owner)throw Error(E(290,e))}return e}function wa(e,t){throw e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ru(e){var t=e._init;return t(e._payload)}function ap(e){function t(g,f){if(e){var v=g.deletions;v===null?(g.deletions=[f],g.flags|=16):v.push(f)}}function n(g,f){if(!e)return null;for(;f!==null;)t(g,f),f=f.sibling;return null}function r(g,f){for(g=new Map;f!==null;)f.key!==null?g.set(f.key,f):g.set(f.index,f),f=f.sibling;return g}function o(g,f){return g=Mn(g,f),g.index=0,g.sibling=null,g}function a(g,f,v){return g.index=v,e?(v=g.alternate,v!==null?(v=v.index,v<f?(g.flags|=2,f):v):(g.flags|=2,f)):(g.flags|=1048576,f)}function i(g){return e&&g.alternate===null&&(g.flags|=2),g}function l(g,f,v,x){return f===null||f.tag!==6?(f=gl(v,g.mode,x),f.return=g,f):(f=o(f,v),f.return=g,f)}function s(g,f,v,x){var N=v.type;return N===gr?h(g,f,v.props.children,x,v.key):f!==null&&(f.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===vn&&Ru(N)===f.type)?(x=o(f,v.props),x.ref=ao(g,f,v),x.return=g,x):(x=za(v.type,v.key,v.props,null,g.mode,x),x.ref=ao(g,f,v),x.return=g,x)}function c(g,f,v,x){return f===null||f.tag!==4||f.stateNode.containerInfo!==v.containerInfo||f.stateNode.implementation!==v.implementation?(f=hl(v,g.mode,x),f.return=g,f):(f=o(f,v.children||[]),f.return=g,f)}function h(g,f,v,x,N){return f===null||f.tag!==7?(f=Qn(v,g.mode,x,N),f.return=g,f):(f=o(f,v),f.return=g,f)}function m(g,f,v){if(typeof f=="string"&&f!==""||typeof f=="number")return f=gl(""+f,g.mode,v),f.return=g,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case ia:return v=za(f.type,f.key,f.props,null,g.mode,v),v.ref=ao(g,null,f),v.return=g,v;case mr:return f=hl(f,g.mode,v),f.return=g,f;case vn:var x=f._init;return m(g,x(f._payload),v)}if(co(f)||to(f))return f=Qn(f,g.mode,v,null),f.return=g,f;wa(g,f)}return null}function y(g,f,v,x){var N=f!==null?f.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return N!==null?null:l(g,f,""+v,x);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ia:return v.key===N?s(g,f,v,x):null;case mr:return v.key===N?c(g,f,v,x):null;case vn:return N=v._init,y(g,f,N(v._payload),x)}if(co(v)||to(v))return N!==null?null:h(g,f,v,x,null);wa(g,v)}return null}function b(g,f,v,x,N){if(typeof x=="string"&&x!==""||typeof x=="number")return g=g.get(v)||null,l(f,g,""+x,N);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ia:return g=g.get(x.key===null?v:x.key)||null,s(f,g,x,N);case mr:return g=g.get(x.key===null?v:x.key)||null,c(f,g,x,N);case vn:var A=x._init;return b(g,f,v,A(x._payload),N)}if(co(x)||to(x))return g=g.get(v)||null,h(f,g,x,N,null);wa(f,x)}return null}function w(g,f,v,x){for(var N=null,A=null,M=f,R=f=0,L=null;M!==null&&R<v.length;R++){M.index>R?(L=M,M=null):L=M.sibling;var T=y(g,M,v[R],x);if(T===null){M===null&&(M=L);break}e&&M&&T.alternate===null&&t(g,M),f=a(T,f,R),A===null?N=T:A.sibling=T,A=T,M=L}if(R===v.length)return n(g,M),me&&jn(g,R),N;if(M===null){for(;R<v.length;R++)M=m(g,v[R],x),M!==null&&(f=a(M,f,R),A===null?N=M:A.sibling=M,A=M);return me&&jn(g,R),N}for(M=r(g,M);R<v.length;R++)L=b(M,g,R,v[R],x),L!==null&&(e&&L.alternate!==null&&M.delete(L.key===null?R:L.key),f=a(L,f,R),A===null?N=L:A.sibling=L,A=L);return e&&M.forEach(function(B){return t(g,B)}),me&&jn(g,R),N}function k(g,f,v,x){var N=to(v);if(typeof N!="function")throw Error(E(150));if(v=N.call(v),v==null)throw Error(E(151));for(var A=N=null,M=f,R=f=0,L=null,T=v.next();M!==null&&!T.done;R++,T=v.next()){M.index>R?(L=M,M=null):L=M.sibling;var B=y(g,M,T.value,x);if(B===null){M===null&&(M=L);break}e&&M&&B.alternate===null&&t(g,M),f=a(B,f,R),A===null?N=B:A.sibling=B,A=B,M=L}if(T.done)return n(g,M),me&&jn(g,R),N;if(M===null){for(;!T.done;R++,T=v.next())T=m(g,T.value,x),T!==null&&(f=a(T,f,R),A===null?N=T:A.sibling=T,A=T);return me&&jn(g,R),N}for(M=r(g,M);!T.done;R++,T=v.next())T=b(M,g,R,T.value,x),T!==null&&(e&&T.alternate!==null&&M.delete(T.key===null?R:T.key),f=a(T,f,R),A===null?N=T:A.sibling=T,A=T);return e&&M.forEach(function(ne){return t(g,ne)}),me&&jn(g,R),N}function $(g,f,v,x){if(typeof v=="object"&&v!==null&&v.type===gr&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ia:e:{for(var N=v.key,A=f;A!==null;){if(A.key===N){if(N=v.type,N===gr){if(A.tag===7){n(g,A.sibling),f=o(A,v.props.children),f.return=g,g=f;break e}}else if(A.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===vn&&Ru(N)===A.type){n(g,A.sibling),f=o(A,v.props),f.ref=ao(g,A,v),f.return=g,g=f;break e}n(g,A);break}else t(g,A);A=A.sibling}v.type===gr?(f=Qn(v.props.children,g.mode,x,v.key),f.return=g,g=f):(x=za(v.type,v.key,v.props,null,g.mode,x),x.ref=ao(g,f,v),x.return=g,g=x)}return i(g);case mr:e:{for(A=v.key;f!==null;){if(f.key===A)if(f.tag===4&&f.stateNode.containerInfo===v.containerInfo&&f.stateNode.implementation===v.implementation){n(g,f.sibling),f=o(f,v.children||[]),f.return=g,g=f;break e}else{n(g,f);break}else t(g,f);f=f.sibling}f=hl(v,g.mode,x),f.return=g,g=f}return i(g);case vn:return A=v._init,$(g,f,A(v._payload),x)}if(co(v))return w(g,f,v,x);if(to(v))return k(g,f,v,x);wa(g,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,f!==null&&f.tag===6?(n(g,f.sibling),f=o(f,v),f.return=g,g=f):(n(g,f),f=gl(v,g.mode,x),f.return=g,g=f),i(g)):n(g,f)}return $}var Rr=ap(!0),ip=ap(!1),Ka=zn(null),Qa=null,kr=null,Ds=null;function Ts(){Ds=kr=Qa=null}function Ms(e){var t=Ka.current;ce(Ka),e._currentValue=t}function Wl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Mr(e,t){Qa=e,Ds=kr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(lt=!0),e.firstContext=null)}function Dt(e){var t=e._currentValue;if(Ds!==e)if(e={context:e,memoizedValue:t,next:null},kr===null){if(Qa===null)throw Error(E(308));kr=e,Qa.dependencies={lanes:0,firstContext:e}}else kr=kr.next=e;return t}var Wn=null;function As(e){Wn===null?Wn=[e]:Wn.push(e)}function lp(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,As(t)):(n.next=o.next,o.next=n),t.interleaved=n,sn(e,r)}function sn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var yn=!1;function Ls(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function sp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function on(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Nn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,sn(e,n)}return o=r.interleaved,o===null?(t.next=t,As(r)):(t.next=o.next,o.next=t),r.interleaved=t,sn(e,n)}function Da(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,vs(e,n)}}function Iu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?o=a=i:a=a.next=i,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ya(e,t,n,r){var o=e.updateQueue;yn=!1;var a=o.firstBaseUpdate,i=o.lastBaseUpdate,l=o.shared.pending;if(l!==null){o.shared.pending=null;var s=l,c=s.next;s.next=null,i===null?a=c:i.next=c,i=s;var h=e.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==i&&(l===null?h.firstBaseUpdate=c:l.next=c,h.lastBaseUpdate=s))}if(a!==null){var m=o.baseState;i=0,h=c=s=null,l=a;do{var y=l.lane,b=l.eventTime;if((r&y)===y){h!==null&&(h=h.next={eventTime:b,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var w=e,k=l;switch(y=t,b=n,k.tag){case 1:if(w=k.payload,typeof w=="function"){m=w.call(b,m,y);break e}m=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=k.payload,y=typeof w=="function"?w.call(b,m,y):w,y==null)break e;m=_e({},m,y);break e;case 2:yn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,y=o.effects,y===null?o.effects=[l]:y.push(l))}else b={eventTime:b,lane:y,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(c=h=b,s=m):h=h.next=b,i|=y;if(l=l.next,l===null){if(l=o.shared.pending,l===null)break;y=l,l=y.next,y.next=null,o.lastBaseUpdate=y,o.shared.pending=null}}while(!0);if(h===null&&(s=m),o.baseState=s,o.firstBaseUpdate=c,o.lastBaseUpdate=h,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);Xn|=i,e.lanes=i,e.memoizedState=m}}function Bu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(E(191,o));o.call(r)}}}var jo={},Zt=zn(jo),zo=zn(jo),Ro=zn(jo);function Gn(e){if(e===jo)throw Error(E(174));return e}function Ps(e,t){switch(de(Ro,t),de(zo,e),de(Zt,jo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:El(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=El(t,e)}ce(Zt),de(Zt,t)}function Ir(){ce(Zt),ce(zo),ce(Ro)}function dp(e){Gn(Ro.current);var t=Gn(Zt.current),n=El(t,e.type);t!==n&&(de(zo,e),de(Zt,n))}function zs(e){zo.current===e&&(ce(Zt),ce(zo))}var ve=zn(0);function Za(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var dl=[];function Rs(){for(var e=0;e<dl.length;e++)dl[e]._workInProgressVersionPrimary=null;dl.length=0}var Ta=un.ReactCurrentDispatcher,ul=un.ReactCurrentBatchConfig,Jn=0,ye=null,Te=null,ze=null,Ja=!1,_o=!1,Io=0,Yg=0;function Ge(){throw Error(E(321))}function Is(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!jt(e[n],t[n]))return!1;return!0}function Bs(e,t,n,r,o,a){if(Jn=a,ye=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ta.current=e===null||e.memoizedState===null?eh:th,e=n(r,o),_o){a=0;do{if(_o=!1,Io=0,25<=a)throw Error(E(301));a+=1,ze=Te=null,t.updateQueue=null,Ta.current=nh,e=n(r,o)}while(_o)}if(Ta.current=Xa,t=Te!==null&&Te.next!==null,Jn=0,ze=Te=ye=null,Ja=!1,t)throw Error(E(300));return e}function $s(){var e=Io!==0;return Io=0,e}function Kt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ze===null?ye.memoizedState=ze=e:ze=ze.next=e,ze}function Tt(){if(Te===null){var e=ye.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=ze===null?ye.memoizedState:ze.next;if(t!==null)ze=t,Te=e;else{if(e===null)throw Error(E(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},ze===null?ye.memoizedState=ze=e:ze=ze.next=e}return ze}function Bo(e,t){return typeof t=="function"?t(e):t}function cl(e){var t=Tt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=Te,o=r.baseQueue,a=n.pending;if(a!==null){if(o!==null){var i=o.next;o.next=a.next,a.next=i}r.baseQueue=o=a,n.pending=null}if(o!==null){a=o.next,r=r.baseState;var l=i=null,s=null,c=a;do{var h=c.lane;if((Jn&h)===h)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var m={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(l=s=m,i=r):s=s.next=m,ye.lanes|=h,Xn|=h}c=c.next}while(c!==null&&c!==a);s===null?i=r:s.next=l,jt(r,t.memoizedState)||(lt=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do a=o.lane,ye.lanes|=a,Xn|=a,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function pl(e){var t=Tt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do a=e(a,i.action),i=i.next;while(i!==o);jt(a,t.memoizedState)||(lt=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function up(){}function cp(e,t){var n=ye,r=Tt(),o=t(),a=!jt(r.memoizedState,o);if(a&&(r.memoizedState=o,lt=!0),r=r.queue,Fs(mp.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||ze!==null&&ze.memoizedState.tag&1){if(n.flags|=2048,$o(9,fp.bind(null,n,r,o,t),void 0,null),Re===null)throw Error(E(349));Jn&30||pp(n,t,o)}return o}function pp(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function fp(e,t,n,r){t.value=n,t.getSnapshot=r,gp(t)&&hp(e)}function mp(e,t,n){return n(function(){gp(t)&&hp(e)})}function gp(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!jt(e,n)}catch{return!0}}function hp(e){var t=sn(e,1);t!==null&&Ut(t,e,1,-1)}function $u(e){var t=Kt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Bo,lastRenderedState:e},t.queue=e,e=e.dispatch=Xg.bind(null,ye,e),[t.memoizedState,e]}function $o(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function vp(){return Tt().memoizedState}function Ma(e,t,n,r){var o=Kt();ye.flags|=e,o.memoizedState=$o(1|t,n,void 0,r===void 0?null:r)}function ci(e,t,n,r){var o=Tt();r=r===void 0?null:r;var a=void 0;if(Te!==null){var i=Te.memoizedState;if(a=i.destroy,r!==null&&Is(r,i.deps)){o.memoizedState=$o(t,n,a,r);return}}ye.flags|=e,o.memoizedState=$o(1|t,n,a,r)}function Fu(e,t){return Ma(8390656,8,e,t)}function Fs(e,t){return ci(2048,8,e,t)}function yp(e,t){return ci(4,2,e,t)}function _p(e,t){return ci(4,4,e,t)}function bp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function wp(e,t,n){return n=n!=null?n.concat([e]):null,ci(4,4,bp.bind(null,t,e),n)}function Os(){}function xp(e,t){var n=Tt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Is(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function kp(e,t){var n=Tt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Is(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Sp(e,t,n){return Jn&21?(jt(n,t)||(n=Tc(),ye.lanes|=n,Xn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,lt=!0),e.memoizedState=n)}function Zg(e,t){var n=re;re=n!==0&&4>n?n:4,e(!0);var r=ul.transition;ul.transition={};try{e(!1),t()}finally{re=n,ul.transition=r}}function Cp(){return Tt().memoizedState}function Jg(e,t,n){var r=Tn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ep(e))Np(t,n);else if(n=lp(e,t,n,r),n!==null){var o=nt();Ut(n,e,r,o),Dp(n,t,r)}}function Xg(e,t,n){var r=Tn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ep(e))Np(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var i=t.lastRenderedState,l=a(i,n);if(o.hasEagerState=!0,o.eagerState=l,jt(l,i)){var s=t.interleaved;s===null?(o.next=o,As(t)):(o.next=s.next,s.next=o),t.interleaved=o;return}}catch{}finally{}n=lp(e,t,o,r),n!==null&&(o=nt(),Ut(n,e,r,o),Dp(n,t,r))}}function Ep(e){var t=e.alternate;return e===ye||t!==null&&t===ye}function Np(e,t){_o=Ja=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Dp(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,vs(e,n)}}var Xa={readContext:Dt,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useInsertionEffect:Ge,useLayoutEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useMutableSource:Ge,useSyncExternalStore:Ge,useId:Ge,unstable_isNewReconciler:!1},eh={readContext:Dt,useCallback:function(e,t){return Kt().memoizedState=[e,t===void 0?null:t],e},useContext:Dt,useEffect:Fu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ma(4194308,4,bp.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ma(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ma(4,2,e,t)},useMemo:function(e,t){var n=Kt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Kt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Jg.bind(null,ye,e),[r.memoizedState,e]},useRef:function(e){var t=Kt();return e={current:e},t.memoizedState=e},useState:$u,useDebugValue:Os,useDeferredValue:function(e){return Kt().memoizedState=e},useTransition:function(){var e=$u(!1),t=e[0];return e=Zg.bind(null,e[1]),Kt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ye,o=Kt();if(me){if(n===void 0)throw Error(E(407));n=n()}else{if(n=t(),Re===null)throw Error(E(349));Jn&30||pp(r,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,Fu(mp.bind(null,r,a,e),[e]),r.flags|=2048,$o(9,fp.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Kt(),t=Re.identifierPrefix;if(me){var n=rn,r=nn;n=(r&~(1<<32-Ht(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Io++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Yg++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},th={readContext:Dt,useCallback:xp,useContext:Dt,useEffect:Fs,useImperativeHandle:wp,useInsertionEffect:yp,useLayoutEffect:_p,useMemo:kp,useReducer:cl,useRef:vp,useState:function(){return cl(Bo)},useDebugValue:Os,useDeferredValue:function(e){var t=Tt();return Sp(t,Te.memoizedState,e)},useTransition:function(){var e=cl(Bo)[0],t=Tt().memoizedState;return[e,t]},useMutableSource:up,useSyncExternalStore:cp,useId:Cp,unstable_isNewReconciler:!1},nh={readContext:Dt,useCallback:xp,useContext:Dt,useEffect:Fs,useImperativeHandle:wp,useInsertionEffect:yp,useLayoutEffect:_p,useMemo:kp,useReducer:pl,useRef:vp,useState:function(){return pl(Bo)},useDebugValue:Os,useDeferredValue:function(e){var t=Tt();return Te===null?t.memoizedState=e:Sp(t,Te.memoizedState,e)},useTransition:function(){var e=pl(Bo)[0],t=Tt().memoizedState;return[e,t]},useMutableSource:up,useSyncExternalStore:cp,useId:Cp,unstable_isNewReconciler:!1};function $t(e,t){if(e&&e.defaultProps){t=_e({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Gl(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:_e({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var pi={isMounted:function(e){return(e=e._reactInternals)?nr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=nt(),o=Tn(e),a=on(r,o);a.payload=t,n!=null&&(a.callback=n),t=Nn(e,a,o),t!==null&&(Ut(t,e,o,r),Da(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=nt(),o=Tn(e),a=on(r,o);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Nn(e,a,o),t!==null&&(Ut(t,e,o,r),Da(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=nt(),r=Tn(e),o=on(n,r);o.tag=2,t!=null&&(o.callback=t),t=Nn(e,o,r),t!==null&&(Ut(t,e,r,n),Da(t,e,r))}};function Ou(e,t,n,r,o,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):t.prototype&&t.prototype.isPureReactComponent?!Mo(n,r)||!Mo(o,a):!0}function Tp(e,t,n){var r=!1,o=Ln,a=t.contextType;return typeof a=="object"&&a!==null?a=Dt(a):(o=dt(t)?Yn:Ye.current,r=t.contextTypes,a=(r=r!=null)?Pr(e,o):Ln),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=pi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function Hu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&pi.enqueueReplaceState(t,t.state,null)}function Kl(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Ls(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=Dt(a):(a=dt(t)?Yn:Ye.current,o.context=Pr(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Gl(e,t,a,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&pi.enqueueReplaceState(o,o.state,null),Ya(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Br(e,t){try{var n="",r=t;do n+=Lm(r),r=r.return;while(r);var o=n}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function fl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ql(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var rh=typeof WeakMap=="function"?WeakMap:Map;function Mp(e,t,n){n=on(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ti||(ti=!0,as=r),Ql(e,t)},n}function Ap(e,t,n){n=on(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Ql(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){Ql(e,t),typeof r!="function"&&(Dn===null?Dn=new Set([this]):Dn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Uu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new rh;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=vh.bind(null,e,t,n),t.then(e,e))}function ju(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Vu(e,t,n,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=on(-1,1),t.tag=2,Nn(n,t,1))),n.lanes|=1),e)}var oh=un.ReactCurrentOwner,lt=!1;function tt(e,t,n,r){t.child=e===null?ip(t,null,n,r):Rr(t,e.child,n,r)}function qu(e,t,n,r,o){n=n.render;var a=t.ref;return Mr(t,o),r=Bs(e,t,n,r,a,o),n=$s(),e!==null&&!lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,dn(e,t,o)):(me&&n&&Cs(t),t.flags|=1,tt(e,t,r,o),t.child)}function Wu(e,t,n,r,o){if(e===null){var a=n.type;return typeof a=="function"&&!Ks(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Lp(e,t,a,r,o)):(e=za(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&o)){var i=a.memoizedProps;if(n=n.compare,n=n!==null?n:Mo,n(i,r)&&e.ref===t.ref)return dn(e,t,o)}return t.flags|=1,e=Mn(a,r),e.ref=t.ref,e.return=t,t.child=e}function Lp(e,t,n,r,o){if(e!==null){var a=e.memoizedProps;if(Mo(a,r)&&e.ref===t.ref)if(lt=!1,t.pendingProps=r=a,(e.lanes&o)!==0)e.flags&131072&&(lt=!0);else return t.lanes=e.lanes,dn(e,t,o)}return Yl(e,t,n,r,o)}function Pp(e,t,n){var r=t.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},de(Cr,gt),gt|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,de(Cr,gt),gt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,de(Cr,gt),gt|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,de(Cr,gt),gt|=r;return tt(e,t,o,n),t.child}function zp(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Yl(e,t,n,r,o){var a=dt(n)?Yn:Ye.current;return a=Pr(t,a),Mr(t,o),n=Bs(e,t,n,r,a,o),r=$s(),e!==null&&!lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,dn(e,t,o)):(me&&r&&Cs(t),t.flags|=1,tt(e,t,n,o),t.child)}function Gu(e,t,n,r,o){if(dt(n)){var a=!0;qa(t)}else a=!1;if(Mr(t,o),t.stateNode===null)Aa(e,t),Tp(t,n,r),Kl(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var s=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=Dt(c):(c=dt(n)?Yn:Ye.current,c=Pr(t,c));var h=n.getDerivedStateFromProps,m=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function";m||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||s!==c)&&Hu(t,i,r,c),yn=!1;var y=t.memoizedState;i.state=y,Ya(t,r,i,o),s=t.memoizedState,l!==r||y!==s||st.current||yn?(typeof h=="function"&&(Gl(t,n,h,r),s=t.memoizedState),(l=yn||Ou(t,n,l,r,y,s,c))?(m||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=c,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,sp(e,t),l=t.memoizedProps,c=t.type===t.elementType?l:$t(t.type,l),i.props=c,m=t.pendingProps,y=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=Dt(s):(s=dt(n)?Yn:Ye.current,s=Pr(t,s));var b=n.getDerivedStateFromProps;(h=typeof b=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==m||y!==s)&&Hu(t,i,r,s),yn=!1,y=t.memoizedState,i.state=y,Ya(t,r,i,o);var w=t.memoizedState;l!==m||y!==w||st.current||yn?(typeof b=="function"&&(Gl(t,n,b,r),w=t.memoizedState),(c=yn||Ou(t,n,c,r,y,w,s)||!1)?(h||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,w,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,w,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),i.props=r,i.state=w,i.context=s,r=c):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),r=!1)}return Zl(e,t,n,r,a,o)}function Zl(e,t,n,r,o,a){zp(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Lu(t,n,!1),dn(e,t,a);r=t.stateNode,oh.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Rr(t,e.child,null,a),t.child=Rr(t,null,l,a)):tt(e,t,l,a),t.memoizedState=r.state,o&&Lu(t,n,!0),t.child}function Rp(e){var t=e.stateNode;t.pendingContext?Au(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Au(e,t.context,!1),Ps(e,t.containerInfo)}function Ku(e,t,n,r,o){return zr(),Ns(o),t.flags|=256,tt(e,t,n,r),t.child}var Jl={dehydrated:null,treeContext:null,retryLane:0};function Xl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ip(e,t,n){var r=t.pendingProps,o=ve.current,a=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(o&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),de(ve,o&1),e===null)return ql(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,a?(r=t.mode,a=t.child,i={mode:"hidden",children:i},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=i):a=gi(i,r,0,null),e=Qn(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Xl(n),t.memoizedState=Jl,e):Hs(t,i));if(o=e.memoizedState,o!==null&&(l=o.dehydrated,l!==null))return ah(e,t,i,r,l,o,n);if(a){a=r.fallback,i=t.mode,o=e.child,l=o.sibling;var s={mode:"hidden",children:r.children};return!(i&1)&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=Mn(o,s),r.subtreeFlags=o.subtreeFlags&14680064),l!==null?a=Mn(l,a):(a=Qn(a,i,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,i=e.child.memoizedState,i=i===null?Xl(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~n,t.memoizedState=Jl,r}return a=e.child,e=a.sibling,r=Mn(a,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Hs(e,t){return t=gi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function xa(e,t,n,r){return r!==null&&Ns(r),Rr(t,e.child,null,n),e=Hs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ah(e,t,n,r,o,a,i){if(n)return t.flags&256?(t.flags&=-257,r=fl(Error(E(422))),xa(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,o=t.mode,r=gi({mode:"visible",children:r.children},o,0,null),a=Qn(a,o,i,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,t.mode&1&&Rr(t,e.child,null,i),t.child.memoizedState=Xl(i),t.memoizedState=Jl,a);if(!(t.mode&1))return xa(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,a=Error(E(419)),r=fl(a,r,void 0),xa(e,t,i,r)}if(l=(i&e.childLanes)!==0,lt||l){if(r=Re,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|i)?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,sn(e,o),Ut(r,e,o,-1))}return Gs(),r=fl(Error(E(421))),xa(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=yh.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,ht=En(o.nextSibling),vt=t,me=!0,Ot=null,e!==null&&(St[Ct++]=nn,St[Ct++]=rn,St[Ct++]=Zn,nn=e.id,rn=e.overflow,Zn=t),t=Hs(t,r.children),t.flags|=4096,t)}function Qu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Wl(e.return,t,n)}function ml(e,t,n,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=o)}function Bp(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail;if(tt(e,t,r.children,n),r=ve.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qu(e,n,t);else if(e.tag===19)Qu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(de(ve,r),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Za(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),ml(t,!1,o,n,a);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Za(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}ml(t,!0,n,null,a);break;case"together":ml(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Aa(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function dn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Xn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,n=Mn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Mn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ih(e,t,n){switch(t.tag){case 3:Rp(t),zr();break;case 5:dp(t);break;case 1:dt(t.type)&&qa(t);break;case 4:Ps(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;de(Ka,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(de(ve,ve.current&1),t.flags|=128,null):n&t.child.childLanes?Ip(e,t,n):(de(ve,ve.current&1),e=dn(e,t,n),e!==null?e.sibling:null);de(ve,ve.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Bp(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),de(ve,ve.current),r)break;return null;case 22:case 23:return t.lanes=0,Pp(e,t,n)}return dn(e,t,n)}var $p,es,Fp,Op;$p=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};es=function(){};Fp=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Gn(Zt.current);var a=null;switch(n){case"input":o=xl(e,o),r=xl(e,r),a=[];break;case"select":o=_e({},o,{value:void 0}),r=_e({},r,{value:void 0}),a=[];break;case"textarea":o=Cl(e,o),r=Cl(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ja)}Nl(n,r);var i;n=null;for(c in o)if(!r.hasOwnProperty(c)&&o.hasOwnProperty(c)&&o[c]!=null)if(c==="style"){var l=o[c];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ko.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in r){var s=r[c];if(l=o?.[c],r.hasOwnProperty(c)&&s!==l&&(s!=null||l!=null))if(c==="style")if(l){for(i in l)!l.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&l[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(a||(a=[]),a.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(a=a||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(a=a||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ko.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&ue("scroll",e),a||l===s||(a=[])):(a=a||[]).push(c,s))}n&&(a=a||[]).push("style",n);var c=a;(t.updateQueue=c)&&(t.flags|=4)}};Op=function(e,t,n,r){n!==r&&(t.flags|=4)};function io(e,t){if(!me)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ke(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function lh(e,t,n){var r=t.pendingProps;switch(Es(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(t),null;case 1:return dt(t.type)&&Va(),Ke(t),null;case 3:return r=t.stateNode,Ir(),ce(st),ce(Ye),Rs(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ba(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ot!==null&&(ss(Ot),Ot=null))),es(e,t),Ke(t),null;case 5:zs(t);var o=Gn(Ro.current);if(n=t.type,e!==null&&t.stateNode!=null)Fp(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(E(166));return Ke(t),null}if(e=Gn(Zt.current),ba(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Qt]=t,r[Po]=a,e=(t.mode&1)!==0,n){case"dialog":ue("cancel",r),ue("close",r);break;case"iframe":case"object":case"embed":ue("load",r);break;case"video":case"audio":for(o=0;o<fo.length;o++)ue(fo[o],r);break;case"source":ue("error",r);break;case"img":case"image":case"link":ue("error",r),ue("load",r);break;case"details":ue("toggle",r);break;case"input":ru(r,a),ue("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},ue("invalid",r);break;case"textarea":au(r,a),ue("invalid",r)}Nl(n,a),o=null;for(var i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="children"?typeof l=="string"?r.textContent!==l&&(a.suppressHydrationWarning!==!0&&_a(r.textContent,l,e),o=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&_a(r.textContent,l,e),o=["children",""+l]):ko.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&ue("scroll",r)}switch(n){case"input":la(r),ou(r,a,!0);break;case"textarea":la(r),iu(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=ja)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=mc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Qt]=t,e[Po]=r,$p(e,t,!1,!1),t.stateNode=e;e:{switch(i=Dl(n,r),n){case"dialog":ue("cancel",e),ue("close",e),o=r;break;case"iframe":case"object":case"embed":ue("load",e),o=r;break;case"video":case"audio":for(o=0;o<fo.length;o++)ue(fo[o],e);o=r;break;case"source":ue("error",e),o=r;break;case"img":case"image":case"link":ue("error",e),ue("load",e),o=r;break;case"details":ue("toggle",e),o=r;break;case"input":ru(e,r),o=xl(e,r),ue("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=_e({},r,{value:void 0}),ue("invalid",e);break;case"textarea":au(e,r),o=Cl(e,r),ue("invalid",e);break;default:o=r}Nl(n,o),l=o;for(a in l)if(l.hasOwnProperty(a)){var s=l[a];a==="style"?vc(e,s):a==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&gc(e,s)):a==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&So(e,s):typeof s=="number"&&So(e,""+s):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(ko.hasOwnProperty(a)?s!=null&&a==="onScroll"&&ue("scroll",e):s!=null&&cs(e,a,s,i))}switch(n){case"input":la(e),ou(e,r,!1);break;case"textarea":la(e),iu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+An(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Er(e,!!r.multiple,a,!1):r.defaultValue!=null&&Er(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=ja)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ke(t),null;case 6:if(e&&t.stateNode!=null)Op(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(E(166));if(n=Gn(Ro.current),Gn(Zt.current),ba(t)){if(r=t.stateNode,n=t.memoizedProps,r[Qt]=t,(a=r.nodeValue!==n)&&(e=vt,e!==null))switch(e.tag){case 3:_a(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&_a(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Qt]=t,t.stateNode=r}return Ke(t),null;case 13:if(ce(ve),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(me&&ht!==null&&t.mode&1&&!(t.flags&128))op(),zr(),t.flags|=98560,a=!1;else if(a=ba(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(E(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(E(317));a[Qt]=t}else zr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ke(t),a=!1}else Ot!==null&&(ss(Ot),Ot=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ve.current&1?Me===0&&(Me=3):Gs())),t.updateQueue!==null&&(t.flags|=4),Ke(t),null);case 4:return Ir(),es(e,t),e===null&&Ao(t.stateNode.containerInfo),Ke(t),null;case 10:return Ms(t.type._context),Ke(t),null;case 17:return dt(t.type)&&Va(),Ke(t),null;case 19:if(ce(ve),a=t.memoizedState,a===null)return Ke(t),null;if(r=(t.flags&128)!==0,i=a.rendering,i===null)if(r)io(a,!1);else{if(Me!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Za(e),i!==null){for(t.flags|=128,io(a,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return de(ve,ve.current&1|2),t.child}e=e.sibling}a.tail!==null&&ke()>$r&&(t.flags|=128,r=!0,io(a,!1),t.lanes=4194304)}else{if(!r)if(e=Za(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),io(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!me)return Ke(t),null}else 2*ke()-a.renderingStartTime>$r&&n!==1073741824&&(t.flags|=128,r=!0,io(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(n=a.last,n!==null?n.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ke(),t.sibling=null,n=ve.current,de(ve,r?n&1|2:n&1),t):(Ke(t),null);case 22:case 23:return Ws(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?gt&1073741824&&(Ke(t),t.subtreeFlags&6&&(t.flags|=8192)):Ke(t),null;case 24:return null;case 25:return null}throw Error(E(156,t.tag))}function sh(e,t){switch(Es(t),t.tag){case 1:return dt(t.type)&&Va(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ir(),ce(st),ce(Ye),Rs(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return zs(t),null;case 13:if(ce(ve),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));zr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ce(ve),null;case 4:return Ir(),null;case 10:return Ms(t.type._context),null;case 22:case 23:return Ws(),null;case 24:return null;default:return null}}var ka=!1,Qe=!1,dh=typeof WeakSet=="function"?WeakSet:Set,z=null;function Sr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){xe(e,t,r)}else n.current=null}function ts(e,t,n){try{n()}catch(r){xe(e,t,r)}}var Yu=!1;function uh(e,t){if($l=Oa,e=qc(),Ss(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var i=0,l=-1,s=-1,c=0,h=0,m=e,y=null;t:for(;;){for(var b;m!==n||o!==0&&m.nodeType!==3||(l=i+o),m!==a||r!==0&&m.nodeType!==3||(s=i+r),m.nodeType===3&&(i+=m.nodeValue.length),(b=m.firstChild)!==null;)y=m,m=b;for(;;){if(m===e)break t;if(y===n&&++c===o&&(l=i),y===a&&++h===r&&(s=i),(b=m.nextSibling)!==null)break;m=y,y=m.parentNode}m=b}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Fl={focusedElem:e,selectionRange:n},Oa=!1,z=t;z!==null;)if(t=z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,z=e;else for(;z!==null;){t=z;try{var w=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var k=w.memoizedProps,$=w.memoizedState,g=t.stateNode,f=g.getSnapshotBeforeUpdate(t.elementType===t.type?k:$t(t.type,k),$);g.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var v=t.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(E(163))}}catch(x){xe(t,t.return,x)}if(e=t.sibling,e!==null){e.return=t.return,z=e;break}z=t.return}return w=Yu,Yu=!1,w}function bo(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&ts(t,n,a)}o=o.next}while(o!==r)}}function fi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ns(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Hp(e){var t=e.alternate;t!==null&&(e.alternate=null,Hp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Qt],delete t[Po],delete t[Ul],delete t[Wg],delete t[Gg])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Up(e){return e.tag===5||e.tag===3||e.tag===4}function Zu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Up(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function rs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ja));else if(r!==4&&(e=e.child,e!==null))for(rs(e,t,n),e=e.sibling;e!==null;)rs(e,t,n),e=e.sibling}function os(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(os(e,t,n),e=e.sibling;e!==null;)os(e,t,n),e=e.sibling}var He=null,Ft=!1;function hn(e,t,n){for(n=n.child;n!==null;)jp(e,t,n),n=n.sibling}function jp(e,t,n){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount(ai,n)}catch{}switch(n.tag){case 5:Qe||Sr(n,t);case 6:var r=He,o=Ft;He=null,hn(e,t,n),He=r,Ft=o,He!==null&&(Ft?(e=He,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):He.removeChild(n.stateNode));break;case 18:He!==null&&(Ft?(e=He,n=n.stateNode,e.nodeType===8?ll(e.parentNode,n):e.nodeType===1&&ll(e,n),Do(e)):ll(He,n.stateNode));break;case 4:r=He,o=Ft,He=n.stateNode.containerInfo,Ft=!0,hn(e,t,n),He=r,Ft=o;break;case 0:case 11:case 14:case 15:if(!Qe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,i=a.destroy;a=a.tag,i!==void 0&&(a&2||a&4)&&ts(n,t,i),o=o.next}while(o!==r)}hn(e,t,n);break;case 1:if(!Qe&&(Sr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){xe(n,t,l)}hn(e,t,n);break;case 21:hn(e,t,n);break;case 22:n.mode&1?(Qe=(r=Qe)||n.memoizedState!==null,hn(e,t,n),Qe=r):hn(e,t,n);break;default:hn(e,t,n)}}function Ju(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new dh),t.forEach(function(r){var o=_h.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Bt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var a=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:He=l.stateNode,Ft=!1;break e;case 3:He=l.stateNode.containerInfo,Ft=!0;break e;case 4:He=l.stateNode.containerInfo,Ft=!0;break e}l=l.return}if(He===null)throw Error(E(160));jp(a,i,o),He=null,Ft=!1;var s=o.alternate;s!==null&&(s.return=null),o.return=null}catch(c){xe(o,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Vp(t,e),t=t.sibling}function Vp(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Bt(t,e),Gt(e),r&4){try{bo(3,e,e.return),fi(3,e)}catch(k){xe(e,e.return,k)}try{bo(5,e,e.return)}catch(k){xe(e,e.return,k)}}break;case 1:Bt(t,e),Gt(e),r&512&&n!==null&&Sr(n,n.return);break;case 5:if(Bt(t,e),Gt(e),r&512&&n!==null&&Sr(n,n.return),e.flags&32){var o=e.stateNode;try{So(o,"")}catch(k){xe(e,e.return,k)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,i=n!==null?n.memoizedProps:a,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&pc(o,a),Dl(l,i);var c=Dl(l,a);for(i=0;i<s.length;i+=2){var h=s[i],m=s[i+1];h==="style"?vc(o,m):h==="dangerouslySetInnerHTML"?gc(o,m):h==="children"?So(o,m):cs(o,h,m,c)}switch(l){case"input":kl(o,a);break;case"textarea":fc(o,a);break;case"select":var y=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var b=a.value;b!=null?Er(o,!!a.multiple,b,!1):y!==!!a.multiple&&(a.defaultValue!=null?Er(o,!!a.multiple,a.defaultValue,!0):Er(o,!!a.multiple,a.multiple?[]:"",!1))}o[Po]=a}catch(k){xe(e,e.return,k)}}break;case 6:if(Bt(t,e),Gt(e),r&4){if(e.stateNode===null)throw Error(E(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(k){xe(e,e.return,k)}}break;case 3:if(Bt(t,e),Gt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Do(t.containerInfo)}catch(k){xe(e,e.return,k)}break;case 4:Bt(t,e),Gt(e);break;case 13:Bt(t,e),Gt(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(Vs=ke())),r&4&&Ju(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(Qe=(c=Qe)||h,Bt(t,e),Qe=c):Bt(t,e),Gt(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!h&&e.mode&1)for(z=e,h=e.child;h!==null;){for(m=z=h;z!==null;){switch(y=z,b=y.child,y.tag){case 0:case 11:case 14:case 15:bo(4,y,y.return);break;case 1:Sr(y,y.return);var w=y.stateNode;if(typeof w.componentWillUnmount=="function"){r=y,n=y.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(k){xe(r,n,k)}}break;case 5:Sr(y,y.return);break;case 22:if(y.memoizedState!==null){ec(m);continue}}b!==null?(b.return=y,z=b):ec(m)}h=h.sibling}e:for(h=null,m=e;;){if(m.tag===5){if(h===null){h=m;try{o=m.stateNode,c?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=m.stateNode,s=m.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=hc("display",i))}catch(k){xe(e,e.return,k)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=c?"":m.memoizedProps}catch(k){xe(e,e.return,k)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:Bt(t,e),Gt(e),r&4&&Ju(e);break;case 21:break;default:Bt(t,e),Gt(e)}}function Gt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Up(n)){var r=n;break e}n=n.return}throw Error(E(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(So(o,""),r.flags&=-33);var a=Zu(e);os(e,a,o);break;case 3:case 4:var i=r.stateNode.containerInfo,l=Zu(e);rs(e,l,i);break;default:throw Error(E(161))}}catch(s){xe(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ch(e,t,n){z=e,qp(e,t,n)}function qp(e,t,n){for(var r=(e.mode&1)!==0;z!==null;){var o=z,a=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||ka;if(!i){var l=o.alternate,s=l!==null&&l.memoizedState!==null||Qe;l=ka;var c=Qe;if(ka=i,(Qe=s)&&!c)for(z=o;z!==null;)i=z,s=i.child,i.tag===22&&i.memoizedState!==null?tc(o):s!==null?(s.return=i,z=s):tc(o);for(;a!==null;)z=a,qp(a,t,n),a=a.sibling;z=o,ka=l,Qe=c}Xu(e,t,n)}else o.subtreeFlags&8772&&a!==null?(a.return=o,z=a):Xu(e,t,n)}}function Xu(e){for(;z!==null;){var t=z;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Qe||fi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Qe)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:$t(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Bu(t,a,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Bu(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&Do(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(E(163))}Qe||t.flags&512&&ns(t)}catch(y){xe(t,t.return,y)}}if(t===e){z=null;break}if(n=t.sibling,n!==null){n.return=t.return,z=n;break}z=t.return}}function ec(e){for(;z!==null;){var t=z;if(t===e){z=null;break}var n=t.sibling;if(n!==null){n.return=t.return,z=n;break}z=t.return}}function tc(e){for(;z!==null;){var t=z;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{fi(4,t)}catch(s){xe(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(s){xe(t,o,s)}}var a=t.return;try{ns(t)}catch(s){xe(t,a,s)}break;case 5:var i=t.return;try{ns(t)}catch(s){xe(t,i,s)}}}catch(s){xe(t,t.return,s)}if(t===e){z=null;break}var l=t.sibling;if(l!==null){l.return=t.return,z=l;break}z=t.return}}var ph=Math.ceil,ei=un.ReactCurrentDispatcher,Us=un.ReactCurrentOwner,Nt=un.ReactCurrentBatchConfig,J=0,Re=null,Ee=null,Ue=0,gt=0,Cr=zn(0),Me=0,Fo=null,Xn=0,mi=0,js=0,wo=null,it=null,Vs=0,$r=1/0,en=null,ti=!1,as=null,Dn=null,Sa=!1,xn=null,ni=0,xo=0,is=null,La=-1,Pa=0;function nt(){return J&6?ke():La!==-1?La:La=ke()}function Tn(e){return e.mode&1?J&2&&Ue!==0?Ue&-Ue:Qg.transition!==null?(Pa===0&&(Pa=Tc()),Pa):(e=re,e!==0||(e=window.event,e=e===void 0?16:Ic(e.type)),e):1}function Ut(e,t,n,r){if(50<xo)throw xo=0,is=null,Error(E(185));Oo(e,n,r),(!(J&2)||e!==Re)&&(e===Re&&(!(J&2)&&(mi|=n),Me===4&&bn(e,Ue)),ut(e,r),n===1&&J===0&&!(t.mode&1)&&($r=ke()+500,ui&&Rn()))}function ut(e,t){var n=e.callbackNode;Zm(e,t);var r=Fa(e,e===Re?Ue:0);if(r===0)n!==null&&du(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&du(n),t===1)e.tag===0?Kg(nc.bind(null,e)):tp(nc.bind(null,e)),Vg(function(){!(J&6)&&Rn()}),n=null;else{switch(Mc(r)){case 1:n=hs;break;case 4:n=Nc;break;case 16:n=$a;break;case 536870912:n=Dc;break;default:n=$a}n=Xp(n,Wp.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Wp(e,t){if(La=-1,Pa=0,J&6)throw Error(E(327));var n=e.callbackNode;if(Ar()&&e.callbackNode!==n)return null;var r=Fa(e,e===Re?Ue:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=ri(e,r);else{t=r;var o=J;J|=2;var a=Kp();(Re!==e||Ue!==t)&&(en=null,$r=ke()+500,Kn(e,t));do try{gh();break}catch(l){Gp(e,l)}while(!0);Ts(),ei.current=a,J=o,Ee!==null?t=0:(Re=null,Ue=0,t=Me)}if(t!==0){if(t===2&&(o=Pl(e),o!==0&&(r=o,t=ls(e,o))),t===1)throw n=Fo,Kn(e,0),bn(e,r),ut(e,ke()),n;if(t===6)bn(e,r);else{if(o=e.current.alternate,!(r&30)&&!fh(o)&&(t=ri(e,r),t===2&&(a=Pl(e),a!==0&&(r=a,t=ls(e,a))),t===1))throw n=Fo,Kn(e,0),bn(e,r),ut(e,ke()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(E(345));case 2:Vn(e,it,en);break;case 3:if(bn(e,r),(r&130023424)===r&&(t=Vs+500-ke(),10<t)){if(Fa(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){nt(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Hl(Vn.bind(null,e,it,en),t);break}Vn(e,it,en);break;case 4:if(bn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-Ht(r);a=1<<i,i=t[i],i>o&&(o=i),r&=~a}if(r=o,r=ke()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*ph(r/1960))-r,10<r){e.timeoutHandle=Hl(Vn.bind(null,e,it,en),r);break}Vn(e,it,en);break;case 5:Vn(e,it,en);break;default:throw Error(E(329))}}}return ut(e,ke()),e.callbackNode===n?Wp.bind(null,e):null}function ls(e,t){var n=wo;return e.current.memoizedState.isDehydrated&&(Kn(e,t).flags|=256),e=ri(e,t),e!==2&&(t=it,it=n,t!==null&&ss(t)),e}function ss(e){it===null?it=e:it.push.apply(it,e)}function fh(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],a=o.getSnapshot;o=o.value;try{if(!jt(a(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bn(e,t){for(t&=~js,t&=~mi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ht(t),r=1<<n;e[n]=-1,t&=~r}}function nc(e){if(J&6)throw Error(E(327));Ar();var t=Fa(e,0);if(!(t&1))return ut(e,ke()),null;var n=ri(e,t);if(e.tag!==0&&n===2){var r=Pl(e);r!==0&&(t=r,n=ls(e,r))}if(n===1)throw n=Fo,Kn(e,0),bn(e,t),ut(e,ke()),n;if(n===6)throw Error(E(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Vn(e,it,en),ut(e,ke()),null}function qs(e,t){var n=J;J|=1;try{return e(t)}finally{J=n,J===0&&($r=ke()+500,ui&&Rn())}}function er(e){xn!==null&&xn.tag===0&&!(J&6)&&Ar();var t=J;J|=1;var n=Nt.transition,r=re;try{if(Nt.transition=null,re=1,e)return e()}finally{re=r,Nt.transition=n,J=t,!(J&6)&&Rn()}}function Ws(){gt=Cr.current,ce(Cr)}function Kn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,jg(n)),Ee!==null)for(n=Ee.return;n!==null;){var r=n;switch(Es(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Va();break;case 3:Ir(),ce(st),ce(Ye),Rs();break;case 5:zs(r);break;case 4:Ir();break;case 13:ce(ve);break;case 19:ce(ve);break;case 10:Ms(r.type._context);break;case 22:case 23:Ws()}n=n.return}if(Re=e,Ee=e=Mn(e.current,null),Ue=gt=t,Me=0,Fo=null,js=mi=Xn=0,it=wo=null,Wn!==null){for(t=0;t<Wn.length;t++)if(n=Wn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,a=n.pending;if(a!==null){var i=a.next;a.next=o,r.next=i}n.pending=r}Wn=null}return e}function Gp(e,t){do{var n=Ee;try{if(Ts(),Ta.current=Xa,Ja){for(var r=ye.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Ja=!1}if(Jn=0,ze=Te=ye=null,_o=!1,Io=0,Us.current=null,n===null||n.return===null){Me=1,Fo=t,Ee=null;break}e:{var a=e,i=n.return,l=n,s=t;if(t=Ue,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,h=l,m=h.tag;if(!(h.mode&1)&&(m===0||m===11||m===15)){var y=h.alternate;y?(h.updateQueue=y.updateQueue,h.memoizedState=y.memoizedState,h.lanes=y.lanes):(h.updateQueue=null,h.memoizedState=null)}var b=ju(i);if(b!==null){b.flags&=-257,Vu(b,i,l,a,t),b.mode&1&&Uu(a,c,t),t=b,s=c;var w=t.updateQueue;if(w===null){var k=new Set;k.add(s),t.updateQueue=k}else w.add(s);break e}else{if(!(t&1)){Uu(a,c,t),Gs();break e}s=Error(E(426))}}else if(me&&l.mode&1){var $=ju(i);if($!==null){!($.flags&65536)&&($.flags|=256),Vu($,i,l,a,t),Ns(Br(s,l));break e}}a=s=Br(s,l),Me!==4&&(Me=2),wo===null?wo=[a]:wo.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var g=Mp(a,s,t);Iu(a,g);break e;case 1:l=s;var f=a.type,v=a.stateNode;if(!(a.flags&128)&&(typeof f.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Dn===null||!Dn.has(v)))){a.flags|=65536,t&=-t,a.lanes|=t;var x=Ap(a,l,t);Iu(a,x);break e}}a=a.return}while(a!==null)}Yp(n)}catch(N){t=N,Ee===n&&n!==null&&(Ee=n=n.return);continue}break}while(!0)}function Kp(){var e=ei.current;return ei.current=Xa,e===null?Xa:e}function Gs(){(Me===0||Me===3||Me===2)&&(Me=4),Re===null||!(Xn&268435455)&&!(mi&268435455)||bn(Re,Ue)}function ri(e,t){var n=J;J|=2;var r=Kp();(Re!==e||Ue!==t)&&(en=null,Kn(e,t));do try{mh();break}catch(o){Gp(e,o)}while(!0);if(Ts(),J=n,ei.current=r,Ee!==null)throw Error(E(261));return Re=null,Ue=0,Me}function mh(){for(;Ee!==null;)Qp(Ee)}function gh(){for(;Ee!==null&&!Um();)Qp(Ee)}function Qp(e){var t=Jp(e.alternate,e,gt);e.memoizedProps=e.pendingProps,t===null?Yp(e):Ee=t,Us.current=null}function Yp(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=sh(n,t),n!==null){n.flags&=32767,Ee=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Me=6,Ee=null;return}}else if(n=lh(n,t,gt),n!==null){Ee=n;return}if(t=t.sibling,t!==null){Ee=t;return}Ee=t=e}while(t!==null);Me===0&&(Me=5)}function Vn(e,t,n){var r=re,o=Nt.transition;try{Nt.transition=null,re=1,hh(e,t,n,r)}finally{Nt.transition=o,re=r}return null}function hh(e,t,n,r){do Ar();while(xn!==null);if(J&6)throw Error(E(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(E(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(Jm(e,a),e===Re&&(Ee=Re=null,Ue=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Sa||(Sa=!0,Xp($a,function(){return Ar(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=Nt.transition,Nt.transition=null;var i=re;re=1;var l=J;J|=4,Us.current=null,uh(e,n),Vp(n,e),$g(Fl),Oa=!!$l,Fl=$l=null,e.current=n,ch(n,e,o),jm(),J=l,re=i,Nt.transition=a}else e.current=n;if(Sa&&(Sa=!1,xn=e,ni=o),a=e.pendingLanes,a===0&&(Dn=null),Wm(n.stateNode,r),ut(e,ke()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(ti)throw ti=!1,e=as,as=null,e;return ni&1&&e.tag!==0&&Ar(),a=e.pendingLanes,a&1?e===is?xo++:(xo=0,is=e):xo=0,Rn(),null}function Ar(){if(xn!==null){var e=Mc(ni),t=Nt.transition,n=re;try{if(Nt.transition=null,re=16>e?16:e,xn===null)var r=!1;else{if(e=xn,xn=null,ni=0,J&6)throw Error(E(331));var o=J;for(J|=4,z=e.current;z!==null;){var a=z,i=a.child;if(z.flags&16){var l=a.deletions;if(l!==null){for(var s=0;s<l.length;s++){var c=l[s];for(z=c;z!==null;){var h=z;switch(h.tag){case 0:case 11:case 15:bo(8,h,a)}var m=h.child;if(m!==null)m.return=h,z=m;else for(;z!==null;){h=z;var y=h.sibling,b=h.return;if(Hp(h),h===c){z=null;break}if(y!==null){y.return=b,z=y;break}z=b}}}var w=a.alternate;if(w!==null){var k=w.child;if(k!==null){w.child=null;do{var $=k.sibling;k.sibling=null,k=$}while(k!==null)}}z=a}}if(a.subtreeFlags&2064&&i!==null)i.return=a,z=i;else e:for(;z!==null;){if(a=z,a.flags&2048)switch(a.tag){case 0:case 11:case 15:bo(9,a,a.return)}var g=a.sibling;if(g!==null){g.return=a.return,z=g;break e}z=a.return}}var f=e.current;for(z=f;z!==null;){i=z;var v=i.child;if(i.subtreeFlags&2064&&v!==null)v.return=i,z=v;else e:for(i=f;z!==null;){if(l=z,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:fi(9,l)}}catch(N){xe(l,l.return,N)}if(l===i){z=null;break e}var x=l.sibling;if(x!==null){x.return=l.return,z=x;break e}z=l.return}}if(J=o,Rn(),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot(ai,e)}catch{}r=!0}return r}finally{re=n,Nt.transition=t}}return!1}function rc(e,t,n){t=Br(n,t),t=Mp(e,t,1),e=Nn(e,t,1),t=nt(),e!==null&&(Oo(e,1,t),ut(e,t))}function xe(e,t,n){if(e.tag===3)rc(e,e,n);else for(;t!==null;){if(t.tag===3){rc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Dn===null||!Dn.has(r))){e=Br(n,e),e=Ap(t,e,1),t=Nn(t,e,1),e=nt(),t!==null&&(Oo(t,1,e),ut(t,e));break}}t=t.return}}function vh(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=nt(),e.pingedLanes|=e.suspendedLanes&n,Re===e&&(Ue&n)===n&&(Me===4||Me===3&&(Ue&130023424)===Ue&&500>ke()-Vs?Kn(e,0):js|=n),ut(e,t)}function Zp(e,t){t===0&&(e.mode&1?(t=ua,ua<<=1,!(ua&130023424)&&(ua=4194304)):t=1);var n=nt();e=sn(e,t),e!==null&&(Oo(e,t,n),ut(e,n))}function yh(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Zp(e,n)}function _h(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(E(314))}r!==null&&r.delete(t),Zp(e,n)}var Jp;Jp=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||st.current)lt=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return lt=!1,ih(e,t,n);lt=!!(e.flags&131072)}else lt=!1,me&&t.flags&1048576&&np(t,Ga,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Aa(e,t),e=t.pendingProps;var o=Pr(t,Ye.current);Mr(t,n),o=Bs(null,t,r,e,o,n);var a=$s();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,dt(r)?(a=!0,qa(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Ls(t),o.updater=pi,t.stateNode=o,o._reactInternals=t,Kl(t,r,e,n),t=Zl(null,t,r,!0,a,n)):(t.tag=0,me&&a&&Cs(t),tt(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Aa(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=wh(r),e=$t(r,e),o){case 0:t=Yl(null,t,r,e,n);break e;case 1:t=Gu(null,t,r,e,n);break e;case 11:t=qu(null,t,r,e,n);break e;case 14:t=Wu(null,t,r,$t(r.type,e),n);break e}throw Error(E(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),Yl(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),Gu(e,t,r,o,n);case 3:e:{if(Rp(t),e===null)throw Error(E(387));r=t.pendingProps,a=t.memoizedState,o=a.element,sp(e,t),Ya(t,r,null,n);var i=t.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=Br(Error(E(423)),t),t=Ku(e,t,r,n,o);break e}else if(r!==o){o=Br(Error(E(424)),t),t=Ku(e,t,r,n,o);break e}else for(ht=En(t.stateNode.containerInfo.firstChild),vt=t,me=!0,Ot=null,n=ip(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(zr(),r===o){t=dn(e,t,n);break e}tt(e,t,r,n)}t=t.child}return t;case 5:return dp(t),e===null&&ql(t),r=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,i=o.children,Ol(r,o)?i=null:a!==null&&Ol(r,a)&&(t.flags|=32),zp(e,t),tt(e,t,i,n),t.child;case 6:return e===null&&ql(t),null;case 13:return Ip(e,t,n);case 4:return Ps(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Rr(t,null,r,n):tt(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),qu(e,t,r,o,n);case 7:return tt(e,t,t.pendingProps,n),t.child;case 8:return tt(e,t,t.pendingProps.children,n),t.child;case 12:return tt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,a=t.memoizedProps,i=o.value,de(Ka,r._currentValue),r._currentValue=i,a!==null)if(jt(a.value,i)){if(a.children===o.children&&!st.current){t=dn(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){i=a.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(a.tag===1){s=on(-1,n&-n),s.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?s.next=s:(s.next=h.next,h.next=s),c.pending=s}}a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Wl(a.return,n,t),l.lanes|=n;break}s=s.next}}else if(a.tag===10)i=a.type===t.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(E(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),Wl(i,n,t),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===t){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}tt(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Mr(t,n),o=Dt(o),r=r(o),t.flags|=1,tt(e,t,r,n),t.child;case 14:return r=t.type,o=$t(r,t.pendingProps),o=$t(r.type,o),Wu(e,t,r,o,n);case 15:return Lp(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),Aa(e,t),t.tag=1,dt(r)?(e=!0,qa(t)):e=!1,Mr(t,n),Tp(t,r,o),Kl(t,r,o,n),Zl(null,t,r,!0,e,n);case 19:return Bp(e,t,n);case 22:return Pp(e,t,n)}throw Error(E(156,t.tag))};function Xp(e,t){return Ec(e,t)}function bh(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Et(e,t,n,r){return new bh(e,t,n,r)}function Ks(e){return e=e.prototype,!(!e||!e.isReactComponent)}function wh(e){if(typeof e=="function")return Ks(e)?1:0;if(e!=null){if(e=e.$$typeof,e===fs)return 11;if(e===ms)return 14}return 2}function Mn(e,t){var n=e.alternate;return n===null?(n=Et(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function za(e,t,n,r,o,a){var i=2;if(r=e,typeof e=="function")Ks(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case gr:return Qn(n.children,o,a,t);case ps:i=8,o|=8;break;case yl:return e=Et(12,n,t,o|2),e.elementType=yl,e.lanes=a,e;case _l:return e=Et(13,n,t,o),e.elementType=_l,e.lanes=a,e;case bl:return e=Et(19,n,t,o),e.elementType=bl,e.lanes=a,e;case dc:return gi(n,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case lc:i=10;break e;case sc:i=9;break e;case fs:i=11;break e;case ms:i=14;break e;case vn:i=16,r=null;break e}throw Error(E(130,e==null?e:typeof e,""))}return t=Et(i,n,t,o),t.elementType=e,t.type=r,t.lanes=a,t}function Qn(e,t,n,r){return e=Et(7,e,r,t),e.lanes=n,e}function gi(e,t,n,r){return e=Et(22,e,r,t),e.elementType=dc,e.lanes=n,e.stateNode={isHidden:!1},e}function gl(e,t,n){return e=Et(6,e,null,t),e.lanes=n,e}function hl(e,t,n){return t=Et(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function xh(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xi(0),this.expirationTimes=Xi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xi(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Qs(e,t,n,r,o,a,i,l,s){return e=new xh(e,t,n,l,s),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Et(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ls(a),e}function kh(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function ef(e){if(!e)return Ln;e=e._reactInternals;e:{if(nr(e)!==e||e.tag!==1)throw Error(E(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(dt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(E(171))}if(e.tag===1){var n=e.type;if(dt(n))return ep(e,n,t)}return t}function tf(e,t,n,r,o,a,i,l,s){return e=Qs(n,r,!0,e,o,a,i,l,s),e.context=ef(null),n=e.current,r=nt(),o=Tn(n),a=on(r,o),a.callback=t??null,Nn(n,a,o),e.current.lanes=o,Oo(e,o,r),ut(e,r),e}function hi(e,t,n,r){var o=t.current,a=nt(),i=Tn(o);return n=ef(n),t.context===null?t.context=n:t.pendingContext=n,t=on(a,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Nn(o,t,i),e!==null&&(Ut(e,o,i,a),Da(e,o,i)),i}function oi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function oc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ys(e,t){oc(e,t),(e=e.alternate)&&oc(e,t)}function Sh(){return null}var nf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Zs(e){this._internalRoot=e}vi.prototype.render=Zs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));hi(e,t,null,null)};vi.prototype.unmount=Zs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;er(function(){hi(null,e,null,null)}),t[ln]=null}};function vi(e){this._internalRoot=e}vi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Pc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_n.length&&t!==0&&t<_n[n].priority;n++);_n.splice(n,0,e),n===0&&Rc(e)}};function Js(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function yi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ac(){}function Ch(e,t,n,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var c=oi(i);a.call(c)}}var i=tf(t,r,e,0,null,!1,!1,"",ac);return e._reactRootContainer=i,e[ln]=i.current,Ao(e.nodeType===8?e.parentNode:e),er(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var l=r;r=function(){var c=oi(s);l.call(c)}}var s=Qs(e,0,!1,null,null,!1,!1,"",ac);return e._reactRootContainer=s,e[ln]=s.current,Ao(e.nodeType===8?e.parentNode:e),er(function(){hi(t,s,n,r)}),s}function _i(e,t,n,r,o){var a=n._reactRootContainer;if(a){var i=a;if(typeof o=="function"){var l=o;o=function(){var s=oi(i);l.call(s)}}hi(t,i,e,o)}else i=Ch(n,t,e,o,r);return oi(i)}Ac=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=po(t.pendingLanes);n!==0&&(vs(t,n|1),ut(t,ke()),!(J&6)&&($r=ke()+500,Rn()))}break;case 13:er(function(){var r=sn(e,1);if(r!==null){var o=nt();Ut(r,e,1,o)}}),Ys(e,1)}};ys=function(e){if(e.tag===13){var t=sn(e,134217728);if(t!==null){var n=nt();Ut(t,e,134217728,n)}Ys(e,134217728)}};Lc=function(e){if(e.tag===13){var t=Tn(e),n=sn(e,t);if(n!==null){var r=nt();Ut(n,e,t,r)}Ys(e,t)}};Pc=function(){return re};zc=function(e,t){var n=re;try{return re=e,t()}finally{re=n}};Ml=function(e,t,n){switch(t){case"input":if(kl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=di(r);if(!o)throw Error(E(90));cc(r),kl(r,o)}}}break;case"textarea":fc(e,n);break;case"select":t=n.value,t!=null&&Er(e,!!n.multiple,t,!1)}};bc=qs;wc=er;var Eh={usingClientEntryPoint:!1,Events:[Uo,_r,di,yc,_c,qs]},lo={findFiberByHostInstance:qn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Nh={bundleType:lo.bundleType,version:lo.version,rendererPackageName:lo.rendererPackageName,rendererConfig:lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:un.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Sc(e),e===null?null:e.stateNode},findFiberByHostInstance:lo.findFiberByHostInstance||Sh,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(so=__REACT_DEVTOOLS_GLOBAL_HOOK__,!so.isDisabled&&so.supportsFiber))try{ai=so.inject(Nh),Yt=so}catch{}var so;bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Eh;bt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Js(t))throw Error(E(200));return kh(e,t,null,n)};bt.createRoot=function(e,t){if(!Js(e))throw Error(E(299));var n=!1,r="",o=nf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Qs(e,1,!1,null,null,n,!1,r,o),e[ln]=t.current,Ao(e.nodeType===8?e.parentNode:e),new Zs(t)};bt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=Sc(t),e=e===null?null:e.stateNode,e};bt.flushSync=function(e){return er(e)};bt.hydrate=function(e,t,n){if(!yi(t))throw Error(E(200));return _i(null,e,t,!0,n)};bt.hydrateRoot=function(e,t,n){if(!Js(e))throw Error(E(405));var r=n!=null&&n.hydratedSources||null,o=!1,a="",i=nf;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=tf(t,null,e,1,n??null,o,!1,a,i),e[ln]=t.current,Ao(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new vi(t)};bt.render=function(e,t,n){if(!yi(t))throw Error(E(200));return _i(null,e,t,!1,n)};bt.unmountComponentAtNode=function(e){if(!yi(e))throw Error(E(40));return e._reactRootContainer?(er(function(){_i(null,null,e,!1,function(){e._reactRootContainer=null,e[ln]=null})}),!0):!1};bt.unstable_batchedUpdates=qs;bt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!yi(n))throw Error(E(200));if(e==null||e._reactInternals===void 0)throw Error(E(38));return _i(e,t,n,!1,r)};bt.version="18.3.1-next-f1338f8080-20240426"});var lf=Xt((Q0,af)=>{"use strict";function of(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(of)}catch(e){console.error(e)}}of(),af.exports=rf()});var df=Xt(Xs=>{"use strict";var sf=lf();Xs.createRoot=sf.createRoot,Xs.hydrateRoot=sf.hydrateRoot;var Y0});var Qf=Xt(Ni=>{"use strict";var g0=Zr(),h0=Symbol.for("react.element"),v0=Symbol.for("react.fragment"),y0=Object.prototype.hasOwnProperty,_0=g0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,b0={key:!0,ref:!0,__self:!0,__source:!0};function Kf(e,t,n){var r,o={},a=null,i=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)y0.call(t,r)&&!b0.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:h0,type:e,key:a,ref:i,props:o,_owner:_0.current}}Ni.Fragment=v0;Ni.jsx=Kf;Ni.jsxs=Kf});var Go=Xt((pv,Yf)=>{"use strict";Yf.exports=Qf()});var V=Hn(Zr(),1),Jf=Hn(df(),1);var ed=e=>e;function bi(e){if(typeof e!="string")return!1;let t=e.trim().toLowerCase();return t==="tr"||t==="turkish"||t.startsWith("tr-")||t.startsWith("tr_")}function Dh(){try{let t=Reflect.get(globalThis,"g_PopupManager")?.GetExistingPopup?.("SP Desktop_uid0")?.window;if(t&&!t.closed&&t.document)return t.document}catch{}return null}function wi(e){try{let t=Reflect.get(globalThis,"g_strLanguage");if(typeof t=="string"&&t.trim())return bi(t)?"tr":"en";let n=e||(typeof document<"u"?document:null);if(n&&typeof n.cookie=="string"&&n.cookie){let s=n.cookie.match(/(?:^|;\s*)Steam_Language=([^;]+)/i);if(s&&s[1])return bi(decodeURIComponent(s[1]))?"tr":"en"}let r=Reflect.get(globalThis,"LocalizationManager"),o=r?.GetPreferredLocales?.()||r?.m_rgLocalesToUse;if(Array.isArray(o)&&o.length>0)return bi(o[0])?"tr":"en";let a=Dh(),i=n?.documentElement?.lang||a?.documentElement?.lang||"";if(i)return bi(i)?"tr":"en";let l=a||n;if(l?.body){let s=(l.body.textContent||"").slice(0,1200);if(s.includes("MA\u011EAZA")||s.includes("K\xDCT\xDCPHANE")||s.includes("TOPLULUK")||s.includes("\u0130ndirmeleri Y\xF6net"))return"tr"}}catch{}return"en"}var uf={en:{card_title:"Download {game} (External)",tab_direct:"Direct",tab_torrents:"Torrents",choose_link:"Choose link ({count}):",all_links:"All Links ({count})",save_to:"Save to:",browse:"Browse...",browsing:"Browsing...",select_download_source:"Select a download source",select_torrent_source:"Select a torrent source",checking_sources:"Checking external sources...",no_direct_links:"No direct links found",no_torrents_found:"No torrents found",no_external_sources:"No external sources found.",open_plugin_settings:"Open Plugin Settings",plugin_settings:"Plugin Settings",configure_settings:"Configure Settings",debrid_settings:"Debrid Settings",setup_debrid:"Setup Debrid (TorBox / RD / AD)",direct_option_one:"{count} direct option",direct_option_many:"{count} direct options",torrent_option_one:"{count} torrent option",torrent_option_many:"{count} torrent options",btn_download:"Download",btn_aria2_queue:"aria2c (Steam Queue)",btn_open_browser:"Open in Browser",btn_send_to_provider:"Send to {provider}",btn_queueing:"Queueing...",btn_sending:"Sending...",btn_sending_to:"Sending to {provider}...",btn_opening:"Opening...",tip_send_magnet_dm:"Send magnet directly to {manager} instead of {provider}",tip_send_dm:"Send link directly to {manager}",badge_torrent:"Torrent",badge_cached:"\u26A1 Cached",badge_uncached:"Uncached",lbl_only_if_cached:"Only add cached torrents on TorBox",hint_only_if_cached:"Passes add_only_if_cached=true to TorBox so uncached torrents are rejected instead of queued.",badge_direct_link:"Direct link",badge_links_count:"{count} links",status_label:"Status:",status_checking:"Checking...",status_ready_direct:"Ready for direct download",status_seeders:"{count} seeders",tracker_zipping:"Zipping...",tracker_zip_download:"Zip & Download ({count} files)",tracker_download_via:"Download via {target}",tracker_refresh_tip:"Refresh Debrid status",tracker_dismiss_tip:"Dismiss tracker",msg_queued_aria2:"Queued in aria2c \u2014 track progress in Steam's bottom bar & Downloads page.",msg_queued_aria2_multi:"Queued {ok}/{total} links in aria2c (Steam Queue).",msg_queueing_aria2:"Queueing download in aria2c (Steam Queue)...",msg_queueing_aria2_multi:"Queueing {count} links in aria2c (Steam Queue)...",msg_save_folder_set:"Save folder set to {dir}",msg_sending_magnet:"Sending magnet to {provider}...",msg_added_torrent:"Added torrent to {provider}. Tracking progress below...",msg_zipping_torbox:"Zipping {count} files on TorBox & requesting download link...",msg_requesting_debrid:"Requesting download link from {provider}...",msg_sent_debrid:"Sent {provider} download link to {target}.",msg_opening_browser:"Opening in default browser...",msg_checking_link:"Checking link & sending to {manager}...",msg_sending_links:"Sending {count} links to {manager}...",msg_webpage_detected:"Web page detected (HTTP {status}) \u2014 opened in default browser.",msg_sent_to_manager:"Download sent to {manager}.",msg_sent_multi_manager:"Sent {count} links to {manager}.",msg_no_valid_links:"Selected entry has no valid download links.",ov_downloading:"DOWNLOADING",ov_extracting:"UNPACKING (HATCHZIP)",ov_paused:"PAUSED",ov_completed:"COMPLETED",ov_error:"DOWNLOAD ERROR",ov_queued:"QUEUED",ov_network:"NETWORK",ov_disk:"UNPACKING",ov_peak:"PEAK",ov_time_left:"TIME LEFT",ov_done:"Done",ov_downloaded:"DOWNLOADED",ov_unpacked:"UNPACKED",ov_complete:"COMPLETE",ov_paused_label:"Paused",ov_extracting_label:"Unpacking",ov_completed_label:"Completed",ov_direct_download:"Direct Download",ov_pause:"Pause",ov_resume:"Resume",ov_retry:"Retry",ov_retry_tip:"Refresh link and resume download",ov_schedule:"Schedule",ov_schedule_tip:"Schedule download start time",ov_scheduled_in:"Scheduled \xB7 starts in {eta}",ov_schedule_pick:"Start download in:",ov_schedule_at:"or at",ov_schedule_set:"Set Timer",ov_schedule_clear:"Cancel Timer",ov_open_folder:"Open Folder",ov_pause_tip:"Pause download",ov_resume_tip:"Resume download",ov_cancel_tip:"Cancel download",ov_remove_tip:"Remove from queue",ov_up_next:"Up Next",sec_hatchzip:"Auto-Extract Archives (HatchZip)",hint_hatchzip:"Automatically unpacks .zip / .7z / .rar downloads in-place with HatchZip as soon as aria2c finishes (progressively frees disk space so you don't need 2x storage).",lbl_hz_enable:"Auto-extract completed downloads with HatchZip",hint_hz_enable:"Runs HatchZip silently in the background right after a download hits 100% and tracks unpacking progress in Steam's Downloads page.",lbl_hz_keep:"Keep original archive (--keep-archive)",hint_hz_keep:"Off by default so HatchZip shrinks and removes the archive in-place while unpacking (saves disk space).",lbl_hz_path:"HatchZip Executable (hz.exe / hatchzip.exe)",btn_save_hz:"Save HatchZip Settings",badge_hz_found:"\u25CF HatchZip Ready",badge_hz_missing:"\u25CF Not Found",rv_free:"Free",rv_coming_soon:"Coming Soon",rv_coming_date:"Coming {date}",rv_loading:"Loading...",settings_title:"Steam External DL \u2014 Plugin Settings",settings_subtitle:"Manage Hydra JSON sources, choose your download manager (aria2c, FDM, IDM, JDownloader, etc.), and customize card styling.",btn_close:"Close",tab_sources:"Download Sources",tab_manager:"Download Manager",tab_debrid:"Debrid / Torrents",tab_appearance:"Appearance",badge_ready:"Ready",badge_setup:"Setup",badge_on:"On",badge_active:"Active",badge_local:"Local",badge_remote:"Remote",sec_add_sources:"Add Hydra JSON Download Sources",btn_browse_json:"Browse .json File(s)...",btn_selecting:"Selecting...",btn_open_sources_dir:"Open sources/ Folder",btn_rescan_folder:"Rescan Local Folder",btn_scanning:"Scanning...",ph_add_source:"Paste a .json file path, a folder of .json files, or a remote https://... URL",btn_add_source:"Add URL / Path",btn_adding:"Adding...",hint_drop_folder:"Local drop folder:",sec_registered_sources:"Registered Sources ({count})",btn_refresh_all:"Refresh All",btn_refreshing:"Refreshing...",ph_filter_sources:"Filter registered sources by name or path...",empty_loading_sources:"Loading configured sources...",empty_no_sources:"No download sources added yet. Click Browse .json File(s)... above to pick Hydra JSON files from your PC, paste a remote source URL, or drop files into sources/ and click Rescan Local Folder.",empty_no_filter_match:'No sources match "{query}".',meta_entries:"{count} entries",meta_updated:"Updated: {time}",meta_never:"Never",sec_open_mode:"How Links Open When Clicking Download",hint_open_mode:"Use Download Manager (FDM, IDM, etc.) or aria2c (Steam Queue) for direct downloads tracked right inside Steam's bottom bar and Downloads page, or Default Browser for web landing pages.",opt_download_manager:"Download Manager",opt_aria2_queue:"aria2c (Steam Queue)",opt_default_browser:"Default Browser",sec_download_location:"Download Location (aria2c / Steam Queue)",hint_download_location:"Choose the folder where aria2c (Steam Queue) saves downloaded files (you can also switch drives per-game directly on the Steam Store card).",btn_save:"Save",btn_saving:"Saving...",sec_search_dm:"Search PC for Download Managers",badge_dm_active:"\u25CF Active: {name}",badge_dm_missing:"\u25CF Not Configured",hint_search_dm:"Automatically scans Windows install folders, Registry, and PATH for FDM, Internet Download Manager (IDM), JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet, qBittorrent, and aria2c.",btn_search_dm:"Search for Download Managers",btn_searching_pc:"Searching PC...",btn_browse_exe:"Browse for .exe...",empty_no_dm:"No known download managers were automatically found on this PC. Click Browse for .exe... above to select any custom download manager executable.",btn_selected:"Selected",btn_use_this:"Use This",sec_active_dm_cfg:"Active Download Manager Configuration",lbl_display_name:"Display Name",lbl_exe_path:"Executable Path (.exe)",lbl_launch_args:"Launch Arguments (use {url} as placeholder)",btn_save_dm:"Save Download Manager",sec_debrid:"Cloud Debrid Service (for Torrents & Magnets)",badge_local_torrent:"Local Torrent Mode",hint_debrid:"Connect your own TorBox, Real-Debrid, or AllDebrid API key to cache/download magnets in the cloud, track live progress directly on the Steam Store page, and automatically send the finished direct link to your Download Manager.",lbl_debrid_provider:"Debrid Provider",opt_none_local:"None (Local)",lbl_api_key:"API Key ({provider})",ph_api_key:"Paste your API key here...",btn_show:"Show",btn_hide:"Hide",lbl_auto_send:"Auto-send to Download Manager when ready",hint_auto_send:"Automatically starts downloading the finished Debrid CDN link as soon as cloud progress reaches 100%.",btn_save_debrid:"Save Debrid Settings",btn_test_connection:"Test Connection",btn_testing:"Testing...",sec_card_theme:"Steam Store Card Theme",hint_auto_detected:"Auto-detected: {theme}",opt_theme_auto:"Auto",opt_theme_vanilla:"Vanilla Steam",opt_theme_space:"SpaceTheme",preview_title:"Download Example Game (External)",preview_vanilla_desc:"Vanilla Steam \u2014 Classic blue-slate gradient",preview_space_desc:"SpaceTheme \u2014 Matte dark charcoal & rounded controls",banner_open_mode_saved:'Primary button action set to "{label}".',banner_theme_saved:'Card theme set to "{theme}".',banner_dl_dir_saved:"Download folder set to {dir}",banner_removed_source:'Removed source "{name}".',upd_available_title:"Update Available: v{version}",upd_available_sub:"Current v{current} -> v{latest} on GitHub",upd_up_to_date:"Up to date (v{version})",upd_btn_check:"Check Updates",upd_btn_checking:"Checking...",upd_btn_update:"Update Now",upd_btn_updating:"Updating...",upd_btn_github:"GitHub",upd_btn_dismiss:"Dismiss",upd_done_restart:"Updated to v{version}! Restart Steam or reload plugins to apply.",upd_badge_pill:"\u2191 Update v{version}"},tr:{card_title:"{game} \u0130ndir (Harici)",tab_direct:"Do\u011Frudan",tab_torrents:"Torrentler",choose_link:"Ba\u011Flant\u0131 se\xE7 ({count}):",all_links:"T\xFCm Ba\u011Flant\u0131lar ({count})",save_to:"Kaydet:",browse:"G\xF6zat...",browsing:"Se\xE7iliyor...",select_download_source:"\u0130ndirme kayna\u011F\u0131 se\xE7in",select_torrent_source:"Torrent kayna\u011F\u0131 se\xE7in",checking_sources:"Harici kaynaklar kontrol ediliyor...",no_direct_links:"Do\u011Frudan ba\u011Flant\u0131 bulunamad\u0131",no_torrents_found:"Torrent bulunamad\u0131",no_external_sources:"Harici kaynak bulunamad\u0131.",open_plugin_settings:"Eklenti Ayarlar\u0131n\u0131 A\xE7",plugin_settings:"Eklenti Ayarlar\u0131",configure_settings:"Ayarlar\u0131 Yap\u0131land\u0131r",debrid_settings:"Debrid Ayarlar\u0131",setup_debrid:"Debrid Kur (TorBox / RD / AD)",direct_option_one:"{count} do\u011Frudan kaynak",direct_option_many:"{count} do\u011Frudan kaynak",torrent_option_one:"{count} torrent kayna\u011F\u0131",torrent_option_many:"{count} torrent kayna\u011F\u0131",btn_download:"\u0130ndir",btn_aria2_queue:"aria2c (Steam Kuyru\u011Fu)",btn_open_browser:"Taray\u0131c\u0131da A\xE7",btn_send_to_provider:"{provider} ile \u0130ndir",btn_queueing:"Ekleniyor...",btn_sending:"G\xF6nderiliyor...",btn_sending_to:"{provider} servisine g\xF6nderiliyor...",btn_opening:"A\xE7\u0131l\u0131yor...",tip_send_magnet_dm:"Magnet ba\u011Flant\u0131s\u0131n\u0131 {provider} yerine do\u011Frudan {manager} uygulamas\u0131na g\xF6nder",tip_send_dm:"Ba\u011Flant\u0131y\u0131 do\u011Frudan {manager} uygulamas\u0131na g\xF6nder",badge_torrent:"Torrent",badge_cached:"\u26A1 \xD6nbellekte",badge_uncached:"\xD6nbelleksiz",lbl_only_if_cached:"TorBox'ta yaln\u0131zca \xF6nbellekteki torrentleri ekle",hint_only_if_cached:"TorBox'a add_only_if_cached=true g\xF6nderir; b\xF6ylece \xF6nbellekte olmayan torrentler yanl\u0131\u015Fl\u0131kla kuyru\u011Fa eklenmez.",badge_direct_link:"Do\u011Frudan ba\u011Flant\u0131",badge_links_count:"{count} ba\u011Flant\u0131",status_label:"Durum:",status_checking:"Kontrol ediliyor...",status_ready_direct:"Do\u011Frudan indirmeye haz\u0131r",status_seeders:"{count} kaynak",tracker_zipping:"S\u0131k\u0131\u015Ft\u0131r\u0131l\u0131yor...",tracker_zip_download:"S\u0131k\u0131\u015Ft\u0131r ve \u0130ndir ({count} dosya)",tracker_download_via:"{target} ile \u0130ndir",tracker_refresh_tip:"Debrid durumunu yenile",tracker_dismiss_tip:"Takibi kapat",msg_queued_aria2:"aria2c kuyru\u011Funa eklendi \u2014 ilerlemeyi Steam alt \xE7ubu\u011Fundan ve \u0130ndirmeler sayfas\u0131ndan takip edebilirsiniz.",msg_queued_aria2_multi:"{ok}/{total} ba\u011Flant\u0131 aria2c (Steam Kuyru\u011Fu) i\xE7ine eklendi.",msg_queueing_aria2:"aria2c (Steam Kuyru\u011Fu) i\xE7ine ekleniyor...",msg_queueing_aria2_multi:"{count} ba\u011Flant\u0131 aria2c kuyru\u011Funa ekleniyor...",msg_save_folder_set:"\u0130ndirme klas\xF6r\xFC ayarland\u0131: {dir}",msg_sending_magnet:"Magnet {provider} servisine g\xF6nderiliyor...",msg_added_torrent:"Torrent {provider} servisine eklendi. \u0130lerleme a\u015Fa\u011F\u0131da takip ediliyor...",msg_zipping_torbox:"TorBox \xFCzerinde {count} dosya s\u0131k\u0131\u015Ft\u0131r\u0131l\u0131yor ve indirme ba\u011Flant\u0131s\u0131 al\u0131n\u0131yor...",msg_requesting_debrid:"{provider} \xFCzerinden indirme ba\u011Flant\u0131s\u0131 isteniyor...",msg_sent_debrid:"{provider} indirme ba\u011Flant\u0131s\u0131 {target} hedefine g\xF6nderildi.",msg_opening_browser:"Varsay\u0131lan taray\u0131c\u0131da a\xE7\u0131l\u0131yor...",msg_checking_link:"Ba\u011Flant\u0131 kontrol ediliyor ve {manager} uygulamas\u0131na g\xF6nderiliyor...",msg_sending_links:"{count} ba\u011Flant\u0131 {manager} uygulamas\u0131na g\xF6nderiliyor...",msg_webpage_detected:"Web sayfas\u0131 alg\u0131land\u0131 (HTTP {status}) \u2014 varsay\u0131lan taray\u0131c\u0131da a\xE7\u0131ld\u0131.",msg_sent_to_manager:"\u0130ndirme {manager} uygulamas\u0131na g\xF6nderildi.",msg_sent_multi_manager:"{count} ba\u011Flant\u0131 {manager} uygulamas\u0131na g\xF6nderildi.",msg_no_valid_links:"Se\xE7ilen \xF6\u011Fede ge\xE7erli indirme ba\u011Flant\u0131s\u0131 yok.",ov_downloading:"\u0130ND\u0130R\u0130L\u0130YOR",ov_extracting:"AYIKLANIYOR (HATCHZIP)",ov_paused:"DURAKLATILDI",ov_completed:"TAMAMLANDI",ov_error:"\u0130ND\u0130RME HATASI",ov_queued:"KUYRUKTA",ov_network:"A\u011E",ov_disk:"AYIKLAMA",ov_peak:"EN Y\xDCKSEK",ov_time_left:"KALAN S\xDCRE",ov_done:"Bitti",ov_downloaded:"\u0130ND\u0130R\u0130LD\u0130",ov_unpacked:"AYIKLANDI",ov_complete:"TAMAMLANDI",ov_paused_label:"Duraklat\u0131ld\u0131",ov_extracting_label:"Ay\u0131klan\u0131yor",ov_completed_label:"Tamamland\u0131",ov_direct_download:"Do\u011Frudan \u0130ndirme",ov_pause:"Duraklat",ov_resume:"Devam Et",ov_retry:"Tekrar Dene",ov_retry_tip:"Ba\u011Flant\u0131y\u0131 yenile ve kald\u0131\u011F\u0131 yerden devam et",ov_schedule:"Zamanla",ov_schedule_tip:"\u0130ndirme ba\u015Flang\u0131\xE7 zaman\u0131n\u0131 ayarla",ov_scheduled_in:"Zamanland\u0131 \xB7 {eta} sonra ba\u015Flayacak",ov_schedule_pick:"\u0130ndirmeyi ba\u015Flat:",ov_schedule_at:"veya saat",ov_schedule_set:"Ayarla",ov_schedule_clear:"Zamanlay\u0131c\u0131y\u0131 \u0130ptal Et",ov_open_folder:"Klas\xF6r\xFC A\xE7",ov_pause_tip:"\u0130ndirmeyi duraklat",ov_resume_tip:"\u0130ndirmeye devam et",ov_cancel_tip:"\u0130ndirmeyi iptal et",ov_remove_tip:"Kuyruktan kald\u0131r",ov_up_next:"S\u0131radaki",sec_hatchzip:"Ar\u015Fivleri Otomatik Ay\u0131kla (HatchZip)",hint_hatchzip:"aria2c indirmesi bitti\u011Fi anda .zip / .7z / .rar dosyalar\u0131n\u0131 HatchZip ile yerinde otomatik ay\u0131klar (ar\u015Fivi kademeli silerek 2 kat disk alan\u0131 gerektirmez).",lbl_hz_enable:"Tamamlanan indirmeleri HatchZip ile otomatik ay\u0131kla",hint_hz_enable:"\u0130ndirme %100'e ula\u015Ft\u0131\u011F\u0131nda HatchZip'i arka planda sessizce ba\u015Flat\u0131r ve ay\u0131klama ilerlemesini Steam \u0130ndirmeler sayfas\u0131nda g\xF6sterir.",lbl_hz_keep:"Orijinal ar\u015Fivi koru (--keep-archive)",hint_hz_keep:"Varsay\u0131lan olarak kapal\u0131d\u0131r; b\xF6ylece HatchZip ay\u0131klarken ar\u015Fivi yerinde k\xFC\xE7\xFClt\xFCp silerek disk alan\u0131ndan tasarruf eder.",lbl_hz_path:"HatchZip Uygulamas\u0131 (hz.exe / hatchzip.exe)",btn_save_hz:"HatchZip Ayarlar\u0131n\u0131 Kaydet",badge_hz_found:"\u25CF HatchZip Haz\u0131r",badge_hz_missing:"\u25CF Bulunamad\u0131",rv_free:"\xDCcretsiz",rv_coming_soon:"\xC7ok Yak\u0131nda",rv_coming_date:"\xC7\u0131k\u0131\u015F: {date}",rv_loading:"Y\xFCkleniyor...",settings_title:"Steam External DL \u2014 Eklenti Ayarlar\u0131",settings_subtitle:"Hydra JSON kaynaklar\u0131n\u0131 y\xF6netin, indirme y\xF6neticinizi (aria2c, FDM, IDM, JDownloader vb.) se\xE7in ve kart g\xF6r\xFCn\xFCm\xFCn\xFC \xF6zelle\u015Ftirin.",btn_close:"Kapat",tab_sources:"\u0130ndirme Kaynaklar\u0131",tab_manager:"\u0130ndirme Y\xF6neticisi",tab_debrid:"Debrid / Torrentler",tab_appearance:"G\xF6r\xFCn\xFCm",badge_ready:"Haz\u0131r",badge_setup:"Kurulum",badge_on:"A\xE7\u0131k",badge_active:"Aktif",badge_local:"Yerel",badge_remote:"Uzak",sec_add_sources:"Hydra JSON \u0130ndirme Kayna\u011F\u0131 Ekle",btn_browse_json:".json Dosyas\u0131 Se\xE7...",btn_selecting:"Se\xE7iliyor...",btn_open_sources_dir:"sources/ Klas\xF6r\xFCn\xFC A\xE7",btn_rescan_folder:"Yerel Klas\xF6r\xFC Tara",btn_scanning:"Taran\u0131yor...",ph_add_source:"Yerel .json dosya yolu, klas\xF6r yolu veya uzak https://... ba\u011Flant\u0131s\u0131 yap\u0131\u015Ft\u0131r\u0131n",btn_add_source:"URL / Yol Ekle",btn_adding:"Ekleniyor...",hint_drop_folder:"Yerel kaynak klas\xF6r\xFC:",sec_registered_sources:"Kay\u0131tl\u0131 Kaynaklar ({count})",btn_refresh_all:"T\xFCm\xFCn\xFC Yenile",btn_refreshing:"Yenileniyor...",ph_filter_sources:"Kay\u0131tl\u0131 kaynaklar\u0131 ada veya yola g\xF6re filtrele...",empty_loading_sources:"Yap\u0131land\u0131r\u0131lm\u0131\u015F kaynaklar y\xFCkleniyor...",empty_no_sources:"Hen\xFCz indirme kayna\u011F\u0131 eklenmedi. Bilgisayar\u0131n\u0131zdan Hydra JSON dosyalar\u0131 se\xE7mek i\xE7in yukar\u0131daki .json Dosyas\u0131 Se\xE7... d\xFC\u011Fmesine t\u0131klay\u0131n, uzak URL yap\u0131\u015Ft\u0131r\u0131n veya sources/ klas\xF6r\xFCne b\u0131rak\u0131p Yerel Klas\xF6r\xFC Tara deyin.",empty_no_filter_match:'"{query}" ile e\u015Fle\u015Fen kaynak yok.',meta_entries:"{count} kay\u0131t",meta_updated:"G\xFCncellendi: {time}",meta_never:"Hi\xE7",sec_open_mode:"\u0130ndir'e T\u0131kland\u0131\u011F\u0131nda Ba\u011Flant\u0131 Nas\u0131l A\xE7\u0131ls\u0131n",hint_open_mode:"Steam i\xE7inde canl\u0131 takip edilen indirmeler i\xE7in aria2c (Steam Kuyru\u011Fu), harici uygulamalar i\xE7in \u0130ndirme Y\xF6neticisi (FDM, IDM vb.) veya web sayfalar\u0131 i\xE7in Varsay\u0131lan Taray\u0131c\u0131 se\xE7in.",opt_download_manager:"\u0130ndirme Y\xF6neticisi",opt_aria2_queue:"aria2c (Steam Kuyru\u011Fu)",opt_default_browser:"Varsay\u0131lan Taray\u0131c\u0131",sec_download_location:"\u0130ndirme Konumu (aria2c / Steam Kuyru\u011Fu)",hint_download_location:"aria2c (Steam Kuyru\u011Fu) indirmelerinin kaydedilece\u011Fi klas\xF6r\xFC se\xE7in (oyun baz\u0131nda Steam Ma\u011Faza kart\u0131ndan da de\u011Fi\u015Ftirebilirsiniz).",btn_save:"Kaydet",btn_saving:"Kaydediliyor...",sec_search_dm:"Bilgisayarda \u0130ndirme Y\xF6neticisi Ara",badge_dm_active:"\u25CF Aktif: {name}",badge_dm_missing:"\u25CF Yap\u0131land\u0131r\u0131lmad\u0131",hint_search_dm:"Windows kurulum klas\xF6rlerini, Kay\u0131t Defteri'ni ve PATH'i FDM, IDM, JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet, qBittorrent ve aria2c i\xE7in otomatik tarar.",btn_search_dm:"\u0130ndirme Y\xF6neticilerini Ara",btn_searching_pc:"PC Taran\u0131yor...",btn_browse_exe:".exe Se\xE7...",empty_no_dm:"Bilgisayarda bilinen bir indirme y\xF6neticisi otomatik bulunamad\u0131. \xD6zel bir uygulama se\xE7mek i\xE7in yukar\u0131daki .exe Se\xE7... d\xFC\u011Fmesini kullan\u0131n.",btn_selected:"Se\xE7ili",btn_use_this:"Bunu Kullan",sec_active_dm_cfg:"Aktif \u0130ndirme Y\xF6neticisi Yap\u0131land\u0131rmas\u0131",lbl_display_name:"G\xF6r\xFCnen Ad",lbl_exe_path:"Uygulama Yolu (.exe)",lbl_launch_args:"Ba\u015Flatma Arg\xFCmanlar\u0131 (yer tutucu olarak {url} kullan\u0131n)",btn_save_dm:"\u0130ndirme Y\xF6neticisini Kaydet",sec_debrid:"Bulut Debrid Servisi (Torrent ve Magnetler \u0130\xE7in)",badge_local_torrent:"Yerel Torrent Modu",hint_debrid:"Magnet ba\u011Flant\u0131lar\u0131n\u0131 bulutta \xF6nbelle\u011Fe almak/indirmek, ilerlemeyi do\u011Frudan Steam Ma\u011Faza sayfas\u0131nda takip etmek ve bitince otomatik indirmek i\xE7in kendi TorBox, Real-Debrid veya AllDebrid API anahtar\u0131n\u0131z\u0131 ba\u011Flay\u0131n.",lbl_debrid_provider:"Debrid Sa\u011Flay\u0131c\u0131",opt_none_local:"Yok (Yerel)",lbl_api_key:"API Anahtar\u0131 ({provider})",ph_api_key:"API anahtar\u0131n\u0131z\u0131 buraya yap\u0131\u015Ft\u0131r\u0131n...",btn_show:"G\xF6ster",btn_hide:"Gizle",lbl_auto_send:"Haz\u0131r oldu\u011Funda otomatik indir",hint_auto_send:"Bulut ilerlemesi %100'e ula\u015Ft\u0131\u011F\u0131nda tamamlanan Debrid CDN ba\u011Flant\u0131s\u0131n\u0131 otomatik olarak indirmeye ba\u015Flar.",btn_save_debrid:"Debrid Ayarlar\u0131n\u0131 Kaydet",btn_test_connection:"Ba\u011Flant\u0131y\u0131 Test Et",btn_testing:"Test Ediliyor...",sec_card_theme:"Steam Ma\u011Faza Kart Temas\u0131",hint_auto_detected:"Otomatik alg\u0131lanan: {theme}",opt_theme_auto:"Otomatik",opt_theme_vanilla:"Vanilla Steam",opt_theme_space:"SpaceTheme",preview_title:"\xD6rnek Oyun \u0130ndir (Harici)",preview_vanilla_desc:"Vanilla Steam \u2014 Klasik mavi-gri gradyan",preview_space_desc:"SpaceTheme \u2014 Mat koyu k\xF6m\xFCr ve yuvarlat\u0131lm\u0131\u015F kontroller",banner_open_mode_saved:'Birincil indirme y\xF6ntemi "{label}" olarak ayarland\u0131.',banner_theme_saved:'Kart temas\u0131 "{theme}" olarak ayarland\u0131.',banner_dl_dir_saved:"\u0130ndirme klas\xF6r\xFC ayarland\u0131: {dir}",banner_removed_source:'"{name}" kayna\u011F\u0131 kald\u0131r\u0131ld\u0131.',upd_available_title:"G\xFCncelleme Mevcut: v{version}",upd_available_sub:"Mevcut v{current} -> GitHub'da v{latest}",upd_up_to_date:"G\xFCncel (v{version})",upd_btn_check:"G\xFCncellemeleri Denetle",upd_btn_checking:"Denetleniyor...",upd_btn_update:"\u015Eimdi G\xFCncelle",upd_btn_updating:"G\xFCncelleniyor...",upd_btn_github:"GitHub",upd_btn_dismiss:"Kapat",upd_done_restart:"v{version} s\xFCr\xFCm\xFCne g\xFCncellendi! Uygulamak i\xE7in Steam'i yeniden ba\u015Flat\u0131n.",upd_badge_pill:"\u2191 G\xFCncelle v{version}"}};function d(e,t,n){let r=wi(n),o=uf[r][e]??uf.en[e]??e;if(t)for(let[a,i]of Object.entries(t))o=o.replace(new RegExp(`\\{${a}\\}`,"g"),String(i));return o}var Ie="aria2-steam-bottom-bar",In="aria2-steam-downloads-card",cf="aria2-steam-overlay-styles",pn="data-aria2-hide-native-top",Jt="data-aria2-hide-native-status",vf="sedl_aria2_schedules_v1",Th=1e3,Vo=36,ot=new Map,rr=null,Hr=[];function Mh(){try{let e=window.localStorage?.getItem(vf);if(!e)return;let t=JSON.parse(e);if(!t||typeof t!="object")return;let n=Date.now();for(let[r,o]of Object.entries(t))typeof o=="number"&&o>n-6e4&&ot.set(r,o)}catch{}}function or(){try{let e={};ot.forEach((t,n)=>{e[n]=t}),window.localStorage?.setItem(vf,JSON.stringify(e))}catch{}}function Ah(e){let t=Math.max(0,Math.ceil(e/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60,a=i=>String(i).padStart(2,"0");return n>0?`${a(n)}:${a(r)}:${a(o)}`:`${a(r)}:${a(o)}`}var xi={DownloadsPage:"_1bq4x9pa4-9RLY-dXWUZTp",TopSection:"_373v1eWNyaPKhgnea9FZSt"},td=null,nd=null,Ur=new Map;function Lh(e){let t=Ur.get(e.gid);t||(t={peakBps:0,history:new Array(Vo).fill(0)},Ur.set(e.gid,t));let n=e.status==="active"||e.status==="extracting"?Math.max(0,e.speed_bps):0;return n>t.peakBps&&(t.peakBps=n),t.history.push(n),t.history.length>Vo&&t.history.splice(0,t.history.length-Vo),t}function Ph(e){Ur.forEach((t,n)=>{e.has(n)||Ur.delete(n)})}function zh(){if(td)return td;try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.DownloadsPage=="string"&&typeof t.TopSection=="string"));if(e?.DownloadsPage)return td=e,e}}catch{}return xi}function Rh(){if(nd)return nd;let e={};try{if(typeof void 0=="function"){let t=(void 0)(n=>!!(n&&(typeof n.DownloadStatusContent=="string"||typeof n.DetailedDownloadProgress=="string"||typeof n.BottomBar=="string"&&(typeof n.DownloadStatus=="string"||typeof n.AddGameButton=="string"||typeof n.FriendsButton=="string"||typeof n.Queue=="string"))));if(t)return Object.assign(e,t),nd=e,e}}catch{}return e}function ct(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"0 B";let n=["B","KB","MB","GB","TB"],r=t,o=0;for(;r>=1024&&o<n.length-1;)r/=1024,o++;if(o===0)return`${Math.round(r)} B`;let a=r>=100?0:r>=10?1:2;return`${r.toFixed(a)} ${n[o]}`}function rd(e,t){if(t)return"100%";let n=Math.max(0,Math.min(99.9,e));return n<10?`${n.toFixed(1)}%`:`${Math.floor(n)}%`}function Ih(e,t,n){if(e<=0||t>=e||n<=0)return"--";let r=Math.ceil((e-t)/n);if(!Number.isFinite(r)||r<=0)return"--";let o=Math.floor(r/3600),a=Math.floor(r%3600/60),i=r%60;return o>0?`${o}h ${a}m`:a>0?`${a}m ${i}s`:`${i}s`}function ki(e){return e.game_title&&e.game_title.trim()?e.game_title.trim():e.name}function yf(e){let t=[],n=r=>{let o=(r||"").trim();o&&!t.includes(o)&&t.push(o)};return n(e.image_url),e.app_id&&(n(`https://cdn.akamai.steamstatic.com/steam/apps/${e.app_id}/header.jpg`),n(`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${e.app_id}/header.jpg`),n(`https://cdn.cloudflare.steamstatic.com/steam/apps/${e.app_id}/capsule_616x353.jpg`)),t}function Bh(e){let t=(e.dir||"").replace(/\//g,"\\").trim();return t&&e.game_title?t:e.total_bytes>0?ct(e.total_bytes):t||e.name}var pf=`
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
#${In} {
  margin: 14px 24px 16px 24px;
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

#${In} * {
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
`;function ff(){let e=[],t=n=>{n&&!e.includes(n)&&e.push(n)};try{let n=Reflect.get(globalThis,"g_PopupManager");if(n){let r=n.GetExistingPopup?.("SP Desktop_uid0")?.window;r&&!r.closed&&t(r.document);let o=n.GetExistingPopup?.("SP BPM_uid0")?.window;o&&!o.closed&&t(o.document);let a=n.GetPopups?.();if(Array.isArray(a))for(let l of a)l?.window&&!l.window.closed&&t(l.window.document);let i=n.m_mapPopups;i&&typeof i.forEach=="function"&&i.forEach(l=>{l?.window&&!l.window.closed&&t(l.window.document)})}}catch{}return typeof document<"u"&&document&&t(document),e}function _f(e){if(!e||!e.head)return;let t=e.getElementById(cf);t||(t=e.createElement("style"),t.id=cf,e.head.appendChild(t)),t.textContent!==pf&&(t.textContent=pf)}function $h(e){for(let t of e)t.querySelectorAll(`[${pn}="1"]`).forEach(n=>{n.removeAttribute(pn)}),t.querySelectorAll(`[${Jt}="1"]`).forEach(n=>{n.removeAttribute(Jt)})}function mf(e){for(let t of e)t.querySelectorAll(`[${pn}="1"]`).forEach(r=>r.removeAttribute(pn))}function gf(e){for(let t of e)t.querySelectorAll(`[${Jt}="1"]`).forEach(r=>r.removeAttribute(Jt))}function jr(e,t){for(let n of e){let r=n.getElementById(t);r?.parentNode&&r.parentNode.removeChild(r)}}function Si(e){try{let t=e.ownerDocument?.defaultView,n=e.getBoundingClientRect();if(n.width<40||n.height<14)return!1;if(t){if(n.right<=0||n.bottom<=0||n.left>=t.innerWidth||n.top>=t.innerHeight)return!1;let a=t.getComputedStyle(e);if(a&&(a.display==="none"||a.visibility==="hidden"||Number(a.opacity)<=.05))return!1}let r=e.checkVisibility;if(typeof r=="function"&&!r.call(e,{checkOpacity:!0,checkVisibilityCSS:!0}))return!1;let o=e.ownerDocument;if(o&&typeof o.elementFromPoint=="function"){let a=Math.max(1,Math.min((t?.innerWidth||1e3)-1,n.left+n.width/2)),i=Math.max(1,Math.min((t?.innerHeight||800)-1,n.top+n.height/2)),l=o.elementFromPoint(a,i);if(l&&l!==e&&!e.contains(l)&&!l.contains(e))return!1}return!0}catch{return!1}}function Fh(){try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.AccountMenu=="string"&&(typeof t.NotificationsButton=="string"||typeof t.AnnouncementButton=="string"||typeof t.TitleBarControls=="string"||typeof t.Avatar=="string")));if(e?.AccountMenu)return e.AccountMenu}}catch{}return""}function Oh(e){let t=Fh();if(t)for(let n of e){let r=n.defaultView;if(!r)continue;let o=n.querySelector(`.${t}`);if(!o||!Si(o))continue;let a=o.getBoundingClientRect();if(a.left<r.innerWidth*.35&&a.bottom>=r.innerHeight-220&&a.height>=24&&a.height<=80)return{doc:n,profileEl:o}}for(let n of e){let r=n.defaultView;if(!r)continue;let o=n.querySelectorAll("img");for(let a=0;a<o.length;a++){let i=o[a],l=(i.currentSrc||i.src||"").toLowerCase(),s=i.getBoundingClientRect();if(s.width<20||s.width>56||s.height<20||s.height>56||Math.abs(s.width-s.height)>8||s.left>120||s.bottom<r.innerHeight-200||s.bottom>r.innerHeight-24||l&&!l.includes("avatar")&&!l.includes("steamcommunity")&&!l.includes("steamstatic"))continue;let c=i,h=i.parentElement;for(let y=0;y<6&&h&&h!==n.body;y++){let b=h.getBoundingClientRect();if(b.width<=360&&b.height<=76&&b.left<140)c=h,h=h.parentElement;else break}let m=c.getBoundingClientRect();if(m.width>=120&&m.height>=26&&Si(c))return{doc:n,profileEl:c}}}return null}function Hh(e){for(let o of e){let a=o.querySelector(".userpanel-buttoncontainer");if(a&&a.parentElement&&Si(a))return{doc:o,container:a.parentElement,insertBefore:a,stacked:!0}}let t=Oh(e);if(t){let{doc:o,profileEl:a}=t,i=o.defaultView,l=a.parentElement;if(l&&i){let s=i.getComputedStyle(a),c=i.getComputedStyle(l),h=s.position==="fixed"||s.position==="absolute",m=c.display.includes("flex")&&c.flexDirection==="row"&&c.flexWrap==="nowrap";if(!h&&!m)return{doc:o,container:l,insertAfter:a,flexOrder:s.order&&s.order!=="0"?s.order:"",stacked:!0};let y=a.getBoundingClientRect();return{doc:o,container:o.body,stacked:!0,floating:!0,floatRect:{left:Math.max(6,Math.round(y.left)),top:Math.round(y.bottom+4),width:Math.max(180,Math.round(y.width))}}}}let n=Rh(),r=[n.BottomBar?`.${n.BottomBar}`:"",n.BottomBarContainer?`.${n.BottomBarContainer}`:"",'[class*="bottombar_BottomBar_"]'].filter(Boolean);for(let o of e){let a=o.defaultView?.innerHeight||0;for(let i of r){let l=o.querySelector(i);if(l&&Si(l)){let s=l.getBoundingClientRect();if(a>0&&s.bottom<a-260)continue;let c=s.width>0&&s.width<380,h=null;if(!c&&(n.DownloadStatus&&(h=l.querySelector(`.${n.DownloadStatus}`)),h||(h=l.querySelector('[class*="DownloadStatus"]')),!h)){let m=Array.from(l.children);for(let y of m){if(y.id===Ie)continue;let b=(y.textContent||"").trim();if(/manage downloads|downloading|starting download/i.test(b)){h=y;break}}}return{doc:o,container:l,hideCenterEl:h,stacked:c,centered:!c}}}}for(let o of e)if(o.body&&o.defaultView&&o.defaultView.innerWidth>=400&&o.defaultView.innerHeight>=300)return{doc:o,container:o.body,stacked:!0,floating:!0};return null}function Uh(e){let t=zh(),n=[t.DownloadsPage?`.${t.DownloadsPage}`:"",`.${xi.DownloadsPage}`,'[class*="downloads_DownloadsPage_"]','[class*="downloadgraph_"]'].filter(Boolean),r=[t.TopSection?`:scope > .${t.TopSection}`:"",`:scope > .${xi.TopSection}`,t.TopSection?`.${t.TopSection}`:"",`.${xi.TopSection}`].filter(Boolean);for(let o of e)for(let a of n){let i=o.querySelector(a);if(i){let l=null;for(let s of r)if(l=i.querySelector(s),l)break;return{doc:o,container:i,topSection:l}}}return null}function jh(e){let t=(e.textContent||"").replace(/\s+/g," ").trim();if(!t)return!0;let n=/NETWORK\s*0\s*B\/s/i.test(t),r=/DISK USAGE\s*0\s*B\/s/i.test(t),o=/\b\d+%\b/.test(t)&&/DOWNLOADING|VERIFYING|INSTALLING|PATCHING/i.test(t);return n&&r&&!o}function Vh(e){let t=e;if(typeof e=="string")try{t=JSON.parse(e)}catch{return[]}return Array.isArray(t)?t.filter(n=>!!(n&&typeof n=="object")).map(n=>({gid:String(n.gid??""),name:String(n.name??"Download"),dir:n.dir?String(n.dir):"",extract_dir:n.extract_dir?String(n.extract_dir):"",extracted:!!n.extracted,game_title:n.game_title?String(n.game_title):"",app_id:n.app_id?String(n.app_id):"",image_url:n.image_url?String(n.image_url):"",status:String(n.status??"waiting").toLowerCase(),total_bytes:Number(n.total_bytes??0)||0,completed_bytes:Number(n.completed_bytes??0)||0,speed_bps:Math.max(0,Number(n.speed_bps??0)||0),progress:Math.max(0,Math.min(100,Number(n.progress??0)||0))})).filter(n=>n.gid.length>0&&n.status!=="removed"):[]}function cn(e,t){let n="http://www.w3.org/2000/svg",r=e.createElementNS(n,"svg");if(r.setAttribute("width","15"),r.setAttribute("height","15"),r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("fill","none"),r.setAttribute("stroke","currentColor"),r.setAttribute("stroke-width","2.2"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),t==="clock"){let o=e.createElementNS(n,"circle");o.setAttribute("cx","12"),o.setAttribute("cy","12"),o.setAttribute("r","9");let a=e.createElementNS(n,"polyline");return a.setAttribute("points","12 7 12 12 15.5 14"),r.appendChild(o),r.appendChild(a),r}if(t==="pause"){let o=e.createElementNS(n,"rect");o.setAttribute("x","6"),o.setAttribute("y","4"),o.setAttribute("width","4"),o.setAttribute("height","16"),o.setAttribute("fill","currentColor");let a=e.createElementNS(n,"rect");a.setAttribute("x","14"),a.setAttribute("y","4"),a.setAttribute("width","4"),a.setAttribute("height","16"),a.setAttribute("fill","currentColor"),r.appendChild(o),r.appendChild(a)}else if(t==="play"){let o=e.createElementNS(n,"polygon");o.setAttribute("points","6 4 20 12 6 20 6 4"),o.setAttribute("fill","currentColor"),r.appendChild(o)}else if(t==="cancel"){let o=e.createElementNS(n,"line");o.setAttribute("x1","18"),o.setAttribute("y1","6"),o.setAttribute("x2","6"),o.setAttribute("y2","18");let a=e.createElementNS(n,"line");a.setAttribute("x1","6"),a.setAttribute("y1","6"),a.setAttribute("x2","18"),a.setAttribute("y2","18"),r.appendChild(o),r.appendChild(a)}else{let o=e.createElementNS(n,"path");o.setAttribute("d","M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4");let a=e.createElementNS(n,"polyline");a.setAttribute("points","7 10 12 15 17 10");let i=e.createElementNS(n,"line");i.setAttribute("x1","12"),i.setAttribute("y1","15"),i.setAttribute("x2","12"),i.setAttribute("y2","3"),r.appendChild(o),r.appendChild(a),r.appendChild(i)}return r}function qh(e,t,n,r){let o="http://www.w3.org/2000/svg",a=e.createElementNS(o,"svg");a.setAttribute("class","aria2-graph-svg"),a.setAttribute("viewBox",`0 0 ${Vo*4} 36`),a.setAttribute("preserveAspectRatio","none");let i=Math.max(n,...t,1),l=r?"#d9a441":"#1a9fff";for(let s=0;s<t.length;s++){let c=Math.max(0,Math.min(1,t[s]/i)),h=t[s]>0?Math.max(2,Math.round(c*34)):1,m=e.createElementNS(o,"rect");m.setAttribute("x",String(s*4)),m.setAttribute("y",String(36-h)),m.setAttribute("width","2.6"),m.setAttribute("height",String(h)),m.setAttribute("rx","1"),m.setAttribute("fill",l),m.setAttribute("opacity",t[s]>0?String(.45+.55*c):"0.14"),a.appendChild(m)}return a}function hf(e,t,n,r){let o=e.createElement("div");o.className=n?"aria2-thumb-wrap":"aria2-cover-wrap";let a=yf(t),i=0,l=()=>{o.textContent="";let c=e.createElement("div");c.className="aria2-cover-placeholder",c.appendChild(cn(e,"download")),o.appendChild(c)};if(a.length===0)return l(),o;let s=e.createElement("img");return s.className="aria2-cover-img",s.alt=ki(t),s.src=a[0],s.addEventListener("load",()=>{r&&s.src&&r(s.src)}),s.addEventListener("error",()=>{i+=1,i<a.length?s.src=a[i]:l()}),o.appendChild(s),o}var Mt=null;function Wh(e,t,n,r){let o=t.filter(B=>B.status==="active"||B.status==="extracting"||B.status==="waiting"||B.status==="paused");if(o.length===0){Mt=null,gf(e),jr(e,Ie);return}let a=Hh(e);if(!a){Mt=null,gf(e),jr(e,Ie);return}let{doc:i,container:l,insertAfter:s,insertBefore:c,hideCenterEl:h,flexOrder:m,stacked:y,centered:b,floating:w,floatRect:k}=a;_f(i);for(let B of e)if(B!==i){let ne=B.getElementById(Ie);ne?.parentNode&&ne.parentNode.removeChild(ne),B.querySelectorAll(`[${Jt}="1"]`).forEach(X=>{X.removeAttribute(Jt)})}if(i.querySelectorAll(`[${Jt}="1"]`).forEach(B=>{B!==h&&B.removeAttribute(Jt)}),b){let B=i.defaultView;B&&B.getComputedStyle(l).position==="static"&&(l.style.position="relative"),h&&h.setAttribute(Jt,"1")}let $=o.find(B=>B.status==="active"||B.status==="extracting")||o[0],g=ki($),f=$.status==="paused",v=$.status==="extracting",x=o.reduce((B,ne)=>B+(ne.status==="active"||ne.status==="extracting"?ne.speed_bps:0),0),N=wi(i),A=rd($.progress,!1),M=f?d("ov_paused_label",void 0,i):v?x>0?`${ct(x)}/s`:d("ov_extracting_label",void 0,i):`${ct(x)}/s`,R=`${N}|${$.gid}|${$.status}|${y?"S":"H"}|${b?"C":"N"}|${w?"F":"I"}`,L=B=>{c&&c.parentNode===l?B.nextSibling!==c&&c.insertAdjacentElement("beforebegin",B):s&&s.parentNode===l?s.nextSibling!==B&&s.insertAdjacentElement("afterend",B):B.parentNode!==l&&l.appendChild(B),B.style.order=m||"",w&&k?(B.style.setProperty("left",`${k.left}px`,"important"),B.style.setProperty("top",`${k.top}px`,"important"),B.style.setProperty("bottom","auto","important"),B.style.setProperty("width",`${k.width}px`,"important")):(B.style.removeProperty("left"),B.style.removeProperty("top"),B.style.removeProperty("bottom"),B.style.removeProperty("width"))},T=i.getElementById(Ie);if(!T||T.parentNode!==l||!Mt||Mt.sig!==R){T||(T=i.createElement("div"),T.id=Ie,T.setAttribute("role","status"),T.addEventListener("click",()=>{try{Reflect.get(globalThis,"SteamClient")?.URL?.ExecuteSteamURL?.("steam://open/downloads")}catch{}})),L(T),T.className=y?w?"aria2-pill-stacked aria2-pill-floating":"aria2-pill-stacked":b?"aria2-pill-centered":"",T.textContent="";let B=i.createElement("span");B.className="aria2-pill-name";let ne=i.createElement("span");ne.className="aria2-pill-track";let X=i.createElement("span");X.className=`aria2-pill-fill${v?" aria2-fill-extracting":f?" aria2-fill-paused":""}`,ne.appendChild(X);let Se=i.createElement("span");Se.className="aria2-pill-pct";let ee=i.createElement("span");ee.className=`aria2-pill-speed${v?" aria2-speed-extracting":f?" aria2-speed-paused":""}`;let Le=i.createElement("button");Le.type="button",Le.className="aria2-pill-toggle",Le.title=f?d("ov_resume_tip",void 0,i):d("ov_pause_tip",void 0,i),Le.setAttribute("aria-label",Le.title),Le.textContent=f?"\u25B6":"\u275A\u275A",Le.addEventListener("click",pe=>{pe.stopPropagation(),pe.preventDefault(),(f?n.resume($.gid):n.pause($.gid)).finally(r)});let Ze=i.createElement("span");if(Ze.className="aria2-pill-extra",y){let pe=i.createElement("div");pe.className="aria2-stacked-top";let le=i.createElement("div");le.className="aria2-stacked-right",le.appendChild(ee),le.appendChild(Se),le.appendChild(Ze),le.appendChild(Le),pe.appendChild(B),pe.appendChild(le),T.appendChild(pe),T.appendChild(ne)}else{let pe=i.createElement("span");pe.className="aria2-badge",pe.textContent="aria2",T.appendChild(pe),T.appendChild(B),T.appendChild(ne),T.appendChild(Se),T.appendChild(ee),T.appendChild(Le),T.appendChild(Ze)}Mt={sig:R,nameEl:B,fillEl:X,pctEl:Se,speedEl:ee,extraEl:Ze}}else L(T);T.title=`${g} \u2014 ${ct($.completed_bytes)}${$.total_bytes>0?` / ${ct($.total_bytes)}`:""} (${A} \xB7 ${M})`,Mt.nameEl.textContent=g,Mt.fillEl.style.width=`${$.progress}%`,Mt.pctEl.textContent=A,Mt.speedEl.textContent=M,Mt.extraEl.textContent=o.length>1?`+${o.length-1}`:"",Mt.extraEl.style.display=o.length>1?"":"none"}var Ve=null;function Gh(e,t,n,r){if(t.length===0){Ve=null,mf(e),jr(e,In);return}let o=Uh(e);if(!o){Ve=null,mf(e),jr(e,In);return}let{doc:a,container:i,topSection:l}=o;_f(a);for(let L of e)if(L!==a){let T=L.getElementById(In);T?.parentNode&&T.parentNode.removeChild(T),L.querySelectorAll(`[${pn}="1"]`).forEach(ne=>ne.removeAttribute(pn))}l&&(jh(l)?l.setAttribute(pn,"1"):l.removeAttribute(pn));let s=a.getElementById(In);s?(s.parentNode!==i||i.firstElementChild!==s)&&i.prepend(s):(s=a.createElement("section"),s.id=In,s.setAttribute("aria-label","Active Download"),i.prepend(s));let c=L=>L==="active"?0:L==="extracting"?1:L==="paused"?2:L==="waiting"?3:L==="complete"?4:5,h=[...t].sort((L,T)=>c(L.status)-c(T.status)),m=h[0],y=h.slice(1),b=wi(a),w=ot.has(m.gid),k=rr===m.gid,$=b+"|"+(w?"S1":"S0")+"|"+(k?"P1":"P0")+"|"+h.map(L=>`${L.gid}:${L.status}:${L.extracted?"1":"0"}:${L.image_url||""}:${L.game_title||L.name}`).join("|"),g=m.status==="active",f=m.status==="extracting",v=m.status==="paused",x=m.status==="complete",N=m.status==="error",A=Ur.get(m.gid)||{peakBps:m.speed_bps,history:new Array(Vo).fill(0)};if(!Ve||Ve.sig!==$||s.childElementCount===0){s.textContent="";let L=a.createElement("div");L.className="aria2-hero";let T=a.createElement("div");T.className="aria2-hero-bg";let B=yf(m)[0];B&&(T.style.backgroundImage=`url("${B}")`),L.appendChild(T);let ne=a.createElement("div");ne.className="aria2-hero-top";let X=a.createElement("div");X.className="aria2-hero-left",X.appendChild(hf(a,m,!1,I=>{T.style.backgroundImage=`url("${I}")`}));let Se=a.createElement("div");Se.className="aria2-hero-info";let ee=a.createElement("div");ee.className=`aria2-hero-kicker${f?" aria2-kicker-extracting":v?" aria2-kicker-paused":x?" aria2-kicker-complete":N?" aria2-kicker-error":""}`,ee.textContent=g?d("ov_downloading",void 0,a):f?d("ov_extracting",void 0,a):v?d("ov_paused",void 0,a):x?d("ov_completed",void 0,a):N?d("ov_error",void 0,a):d("ov_queued",void 0,a);let Le=a.createElement("h2");Le.className="aria2-hero-title";let Ze=ki(m);Le.textContent=Ze,Le.title=`${Ze}
${m.name}`;let pe=a.createElement("div");pe.className="aria2-hero-sub",pe.textContent=Bh(m),pe.title=m.name,Se.appendChild(ee),Se.appendChild(Le),Se.appendChild(pe),X.appendChild(Se);let le=a.createElement("div");le.className="aria2-telemetry";let At=a.createElement("div");At.className="aria2-stat-group";let te=(I,Ne)=>{let oe=a.createElement("div");oe.className="aria2-stat";let ae=a.createElement("div");ae.className="aria2-stat-label";let ie=a.createElement("span");ie.className=Ne,ae.appendChild(ie),ae.appendChild(a.createTextNode(I));let he=a.createElement("div");return he.className="aria2-stat-value",oe.appendChild(ae),oe.appendChild(he),{box:oe,val:he}},Lt=te(f?d("ov_disk",void 0,a):d("ov_network",void 0,a),f?"aria2-stat-dot-eta":"aria2-stat-dot-net"),fe=te(d("ov_peak",void 0,a),"aria2-stat-dot-peak"),at=te(d("ov_time_left",void 0,a),"aria2-stat-dot-eta");At.appendChild(Lt.box),At.appendChild(fe.box),At.appendChild(at.box);let qt=a.createElement("div");qt.className="aria2-graph-wrap",le.appendChild(At),le.appendChild(qt),ne.appendChild(X),ne.appendChild(le),L.appendChild(ne);let Pt=a.createElement("div");Pt.className="aria2-hero-bottom";let Je=a.createElement("div");Je.className="aria2-hero-progress-col";let wt=a.createElement("div");wt.className="aria2-bar-track";let xt=a.createElement("div");xt.className=`aria2-bar-fill${f?" aria2-bar-extracting":x?" aria2-bar-complete":v?" aria2-bar-paused":N?" aria2-bar-error":""}`,wt.appendChild(xt);let G=a.createElement("div");G.className="aria2-hero-progress-meta";let fn=a.createElement("span");fn.className="aria2-dl-bytes";let Be=a.createElement("span");Be.className=`aria2-dl-pct${v?" aria2-pct-paused":x?" aria2-pct-complete":N?" aria2-pct-error":""}`,G.appendChild(fn),G.appendChild(Be),Je.appendChild(wt),Je.appendChild(G);let pt=a.createElement("div");if(pt.className="aria2-hero-actions",g||m.status==="waiting"){let I=a.createElement("button");I.type="button",I.className="aria2-steam-btn",I.title=d("ov_pause_tip",void 0,a),I.appendChild(cn(a,"pause")),I.appendChild(a.createTextNode(d("ov_pause",void 0,a))),I.addEventListener("click",()=>{n.pause(m.gid).finally(r)}),pt.appendChild(I)}else if(v){let I=a.createElement("button");I.type="button",I.className="aria2-steam-btn aria2-steam-btn-primary",I.title=d("ov_resume_tip",void 0,a),I.appendChild(cn(a,"play")),I.appendChild(a.createTextNode(d("ov_resume",void 0,a))),I.addEventListener("click",()=>{ot.delete(m.gid),or(),n.resume(m.gid).finally(r)}),pt.appendChild(I)}else if(N&&n.retry){let I=a.createElement("button");I.type="button",I.className="aria2-steam-btn aria2-steam-btn-primary",I.title=d("ov_retry_tip",void 0,a),I.appendChild(cn(a,"play")),I.appendChild(a.createTextNode(d("ov_retry",void 0,a))),I.addEventListener("click",()=>{n.retry?.(m.gid).finally(r)}),pt.appendChild(I)}else if(x&&n.openFolder&&(m.extract_dir||m.dir)){let I=a.createElement("button");I.type="button",I.className="aria2-steam-btn aria2-steam-btn-primary",I.title=m.extract_dir||m.dir||"",I.textContent=d("ov_open_folder",void 0,a),I.addEventListener("click",()=>{n.openFolder?.(m.extract_dir||m.dir||"")}),pt.appendChild(I)}if(g||v||m.status==="waiting"){let I=a.createElement("button");I.type="button",I.className=`aria2-steam-btn aria2-steam-btn-icon${w||k?" aria2-steam-btn-scheduled":""}`,I.title=d("ov_schedule_tip",void 0,a),I.setAttribute("aria-label",I.title),I.appendChild(cn(a,"clock")),I.addEventListener("click",()=>{rr=rr===m.gid?null:m.gid,r()}),pt.appendChild(I)}let Ce=a.createElement("button");Ce.type="button",Ce.className="aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-danger",Ce.title=x||N?d("ov_remove_tip",void 0,a):d("ov_cancel_tip",void 0,a),Ce.setAttribute("aria-label",Ce.title),Ce.appendChild(cn(a,"cancel")),Ce.addEventListener("click",()=>{ot.delete(m.gid),rr===m.gid&&(rr=null),or(),n.remove(m.gid).finally(r)}),pt.appendChild(Ce),Pt.appendChild(Je),Pt.appendChild(pt),L.appendChild(Pt);let zt=null;if(w||k){let I=a.createElement("div");I.className="aria2-schedule-bar";let Ne=oe=>{ot.set(m.gid,oe),rr=null,or(),m.status==="active"||m.status==="waiting"?n.pause(m.gid).finally(r):r()};if(k){let oe=a.createElement("div");oe.className="aria2-schedule-group";let ae=a.createElement("span");ae.textContent=d("ov_schedule_pick",void 0,a),oe.appendChild(ae);for(let[D,Fe]of[["15m",15],["30m",30],["1h",60],["2h",120],["4h",240]]){let be=a.createElement("button");be.type="button",be.className="aria2-schedule-chip",be.textContent=D,be.addEventListener("click",()=>Ne(Date.now()+Fe*60*1e3)),oe.appendChild(be)}let ie=a.createElement("div");ie.className="aria2-schedule-group";let he=a.createElement("span");he.textContent=d("ov_schedule_at",void 0,a);let F=a.createElement("input");F.type="time",F.className="aria2-schedule-time-input";let O=new Date(Date.now()+60*60*1e3);F.value=`${String(O.getHours()).padStart(2,"0")}:${String(O.getMinutes()).padStart(2,"0")}`;let $e=a.createElement("button");$e.type="button",$e.className="aria2-schedule-chip",$e.textContent=d("ov_schedule_set",void 0,a),$e.addEventListener("click",()=>{let[D,Fe]=(F.value||"").split(":").map(De=>Number.parseInt(De,10));if(Number.isNaN(D)||Number.isNaN(Fe))return;let be=new Date;be.setHours(D,Fe,0,0),be.getTime()<=Date.now()+5e3&&be.setDate(be.getDate()+1),Ne(be.getTime())}),ie.appendChild(he),ie.appendChild(F),ie.appendChild($e),I.appendChild(oe),I.appendChild(ie)}else if(w){zt=a.createElement("span"),zt.className="aria2-schedule-countdown";let oe=a.createElement("button");oe.type="button",oe.className="aria2-schedule-chip",oe.textContent=d("ov_schedule_clear",void 0,a),oe.addEventListener("click",()=>{ot.delete(m.gid),or(),r()}),I.appendChild(zt),I.appendChild(oe)}L.appendChild(I)}s.appendChild(L);let Rt=new Map;if(y.length>0){let I=a.createElement("div");I.className="aria2-queue-section";let Ne=a.createElement("div");Ne.className="aria2-queue-heading",Ne.appendChild(a.createTextNode(`${d("ov_up_next",void 0,a)} `));let oe=a.createElement("span");oe.className="aria2-queue-count",oe.textContent=`(${y.length})`,Ne.appendChild(oe),I.appendChild(Ne);for(let ae of y){let ie=ae.status==="active",he=ae.status==="paused",F=ae.status==="complete",O=ae.status==="error",$e=a.createElement("div");$e.className="aria2-queue-row",$e.appendChild(hf(a,ae,!0));let D=a.createElement("div");D.className="aria2-queue-info";let Fe=a.createElement("div");Fe.className="aria2-queue-title",Fe.textContent=ki(ae),Fe.title=ae.name;let be=a.createElement("div");be.className="aria2-queue-sub";let De=a.createElement("div");De.className="aria2-bar-track",De.style.height="5px";let ft=a.createElement("div");ft.className=`aria2-bar-fill${F?" aria2-bar-complete":he?" aria2-bar-paused":O?" aria2-bar-error":""}`,De.appendChild(ft),D.appendChild(Fe),D.appendChild(be),D.appendChild(De);let Pe=a.createElement("div");Pe.className="aria2-queue-right";let Fn=a.createElement("span");if(Fn.className="aria2-queue-pct",Pe.appendChild(Fn),ie||ae.status==="waiting"){let we=a.createElement("button");we.type="button",we.className="aria2-steam-btn aria2-steam-btn-icon",we.title=d("ov_pause_tip",void 0,a),we.appendChild(cn(a,"pause")),we.addEventListener("click",()=>{n.pause(ae.gid).finally(r)}),Pe.appendChild(we)}else if(he){let we=a.createElement("button");we.type="button",we.className="aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-primary",we.title=d("ov_resume_tip",void 0,a),we.appendChild(cn(a,"play")),we.addEventListener("click",()=>{n.resume(ae.gid).finally(r)}),Pe.appendChild(we)}let mt=a.createElement("button");mt.type="button",mt.className="aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-danger",mt.title=F||O?d("ov_remove_tip",void 0,a):d("ov_cancel_tip",void 0,a),mt.appendChild(cn(a,"cancel")),mt.addEventListener("click",()=>{n.remove(ae.gid).finally(r)}),Pe.appendChild(mt),$e.appendChild(D),$e.appendChild(Pe),I.appendChild($e),Rt.set(ae.gid,{gid:ae.gid,subEl:be,fillEl:ft,pctEl:Fn})}s.appendChild(I)}Ve={sig:$,netVal:Lt.val,peakVal:fe.val,etaVal:at.val,graphWrap:qt,barFill:xt,bytesSpan:fn,pctSpan:Be,schedCountdownEl:zt,queueRows:Rt}}if(Ve.schedCountdownEl){let L=ot.get(m.gid);if(L){let T=Ah(L-Date.now());Ve.schedCountdownEl.textContent=d("ov_scheduled_in",{eta:T},a)}}Ve.netVal.textContent=g||f?`${ct(m.speed_bps)}/s`:"0 B/s",Ve.peakVal.textContent=`${ct(A.peakBps)}/s`,Ve.etaVal.textContent=x?d("ov_done",void 0,a):g||f?Ih(m.total_bytes,m.completed_bytes,m.speed_bps):"--",Ve.graphWrap.textContent="",Ve.graphWrap.appendChild(qh(a,A.history,A.peakBps,v)),Ve.barFill.style.width=`${x?100:m.progress}%`;let M=f?d("ov_unpacked",void 0,a):d("ov_downloaded",void 0,a),R=d("ov_complete",void 0,a);Ve.bytesSpan.textContent=m.total_bytes>0?`${ct(m.completed_bytes)} / ${ct(m.total_bytes)} ${M}`:`${ct(m.completed_bytes)} ${M}`,Ve.pctSpan.textContent=`${rd(m.progress,x)} ${R}`;for(let L of y){let T=Ve.queueRows.get(L.gid);if(!T)continue;let B=L.status==="active",ne=L.status==="paused",X=L.status==="complete",Se=L.total_bytes>0?`${ct(L.completed_bytes)} / ${ct(L.total_bytes)}`:ct(L.completed_bytes);T.subEl.textContent=B?`${Se} \xB7 ${ct(L.speed_bps)}/s`:X?`${Se} \xB7 ${d("ov_completed_label",void 0,a)}`:ne?`${Se} \xB7 ${d("ov_paused_label",void 0,a)}`:Se,T.fillEl.style.width=`${X?100:L.progress}%`,T.pctEl.textContent=`${rd(L.progress,X)} ${R}`}}function Kh(e,t){try{let r=Reflect.get(globalThis,"SteamClient")?.Downloads;if(!r)return()=>{};let o=r.EnableAllDownloads,a=r.ResumeAppUpdate,i=r.PauseAppUpdate;return typeof o=="function"&&(r.EnableAllDownloads=function(l,s){let c=o.apply(this,arguments);try{if(l===!0){let h=Hr.filter(m=>m.status==="paused");for(let m of h)ot.delete(m.gid),e.resume(m.gid).finally(t);h.length>0&&or()}else if(l===!1){let h=Hr.filter(m=>m.status==="active");for(let m of h)e.pause(m.gid).finally(t)}}catch{}return c}),typeof a=="function"&&(r.ResumeAppUpdate=function(l,s){let c=a.apply(this,arguments);try{let h=String(l||"");for(let m of Hr)m.status==="paused"&&m.app_id&&m.app_id===h&&(ot.delete(m.gid),or(),e.resume(m.gid).finally(t))}catch{}return c}),typeof i=="function"&&(r.PauseAppUpdate=function(l,s){let c=i.apply(this,arguments);try{let h=String(l||"");for(let m of Hr)m.status==="active"&&m.app_id&&m.app_id===h&&e.pause(m.gid).finally(t)}catch{}return c}),()=>{try{o&&(r.EnableAllDownloads=o),a&&(r.ResumeAppUpdate=a),i&&(r.PauseAppUpdate=i)}catch{}}}catch{return()=>{}}}function bf(e){let t=!1,n=!1;Mh();let r=()=>{window.setTimeout(()=>{a()},120)},o=Kh(e,r),a=async()=>{if(!(t||n)){n=!0;try{let l=await e.getDownloads();if(t)return;let s=Vh(l);Hr=s;let c=new Set,h=Date.now(),m=!1;for(let b of s){c.add(b.gid),Lh(b);let w=ot.get(b.gid);w!==void 0&&(b.status==="complete"||b.status==="extracting"||b.status==="error"?(ot.delete(b.gid),m=!0):h>=w&&(ot.delete(b.gid),m=!0,b.status==="paused"&&e.resume(b.gid).finally(r)))}ot.forEach((b,w)=>{c.has(w)||(ot.delete(w),m=!0)}),m&&or(),Ph(c);let y=ff();Wh(y,s,e,r),Gh(y,s,e,r)}catch{}finally{n=!1}}};a();let i=window.setInterval(()=>{a()},Th);return()=>{t=!0,window.clearInterval(i),o(),Ur.clear(),Hr=[],rr=null,Mt=null,Ve=null;let l=ff();$h(l),jr(l,Ie),jr(l,In)}}var Bn="fdm-steam-bottom-bar",$n="fdm-steam-downloads-card",wf="fdm-steam-overlay-styles",Qh=1e3,Ci={DownloadsPage:"_1bq4x9pa4-9RLY-dXWUZTp",TopSection:"_373v1eWNyaPKhgnea9FZSt",SectionList:"OINnOU8K5HzPe2nzczpZi",ItemLists:"_1ugNiylO2vKXhirsGocAxa"},od=null,ad=null;function Yh(){if(od)return od;try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.DownloadsPage=="string"&&typeof t.TopSection=="string"));if(e?.DownloadsPage)return od=e,e}}catch{}return Ci}function Zh(){if(ad)return ad;try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.BottomBar=="string"&&(typeof t.DownloadStatus=="string"||typeof t.DownloadStatusContent=="string"||typeof t.AddGameButton=="string")));if(e?.BottomBar)return ad=e,e}}catch{}return{}}function ar(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"0 B";let n=["B","KB","MB","GB","TB"],r=t,o=0;for(;r>=1024&&o<n.length-1;)r/=1024,o++;if(o===0)return`${Math.round(r)} B`;let a=r>=100?0:r>=10?1:2;return`${r.toFixed(a)} ${n[o]}`}var xf=`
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
#${$n} {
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

#${$n} * {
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
`;function kf(){let e=[],t=n=>{n&&!e.includes(n)&&e.push(n)};try{let n=Reflect.get(globalThis,"g_PopupManager");if(n){let r=n.GetExistingPopup?.("SP Desktop_uid0")?.window;r&&!r.closed&&t(r.document);let o=n.GetExistingPopup?.("SP BPM_uid0")?.window;o&&!o.closed&&t(o.document);let a=n.GetPopups?.();if(Array.isArray(a))for(let l of a)l?.window&&!l.window.closed&&t(l.window.document);let i=n.m_mapPopups;i&&typeof i.forEach=="function"&&i.forEach(l=>{l?.window&&!l.window.closed&&t(l.window.document)})}}catch{}return typeof document<"u"&&document&&t(document),e}function Sf(e){if(!e||!e.head)return;let t=e.getElementById(wf);t||(t=e.createElement("style"),t.id=wf,e.head.appendChild(t)),t.textContent!==xf&&(t.textContent=xf)}function Vr(e,t){for(let n of e){let r=n.getElementById(t);r&&r.parentNode&&r.parentNode.removeChild(r)}}function Jh(e){let t=Zh(),n=[t.BottomBar?`.${t.BottomBar}`:"",'[class*="bottombar_BottomBar_"]','[class*="footer_"]'].filter(Boolean);for(let r of e)for(let o of n){let a=r.querySelector(o);if(a)return{doc:r,container:a}}return null}function Xh(e){let t=Yh(),n=[t.DownloadsPage?`.${t.DownloadsPage}`:"",`.${Ci.DownloadsPage}`,'[class*="downloads_DownloadsPage_"]','[class*="downloadgraph_"]'].filter(Boolean),r=[t.TopSection?`:scope > .${t.TopSection}`:"",`:scope > .${Ci.TopSection}`,t.TopSection?`.${t.TopSection}`:"",`.${Ci.TopSection}`].filter(Boolean);for(let o of e)for(let a of n){let i=o.querySelector(a);if(i){let l=null;for(let s of r)if(l=i.querySelector(s),l)break;return{doc:o,container:i,topSection:l}}}return null}function e0(e){let t=e;if(typeof e=="string")try{t=JSON.parse(e)}catch{return[]}return Array.isArray(t)?t.filter(n=>!!(n&&typeof n=="object")).map(n=>({dl_id:String(n.dl_id??""),name:String(n.name??"Download"),file_path:typeof n.file_path=="string"?n.file_path:"",url:typeof n.url=="string"?n.url:"",total_bytes:Number(n.total_bytes??0)||0,downloaded_bytes:Number(n.downloaded_bytes??0)||0,progress:Math.max(0,Math.min(100,Number(n.progress??0)||0)),speed_bps:Math.max(0,Number(n.speed_bps??0)||0),status:String(n.status??"queued"),started_at:Number(n.started_at??0)||0,updated_at:Number(n.updated_at??0)||0})):[]}function t0(e,t){let n=t.filter(g=>g.status==="downloading");if(n.length===0){Vr(e,Bn);return}let r=Jh(e);if(!r){Vr(e,Bn);return}let{doc:o,container:a}=r;Sf(o);for(let g of e)if(g!==o){let f=g.getElementById(Bn);f?.parentNode&&f.parentNode.removeChild(f)}let i=n[0],l=n.reduce((g,f)=>g+(f.speed_bps||0),0),s=`${i.progress.toFixed(1)}%`,c=`${ar(l)}/s`,h=o.getElementById(Bn);h?h.parentNode!==a&&a.appendChild(h):(h=o.createElement("div"),h.id=Bn,h.setAttribute("role","status"),a.appendChild(h)),h.title=`${i.name} \u2014 ${ar(i.downloaded_bytes)}${i.total_bytes>0?` / ${ar(i.total_bytes)}`:""} (${s} \xB7 ${c})`,h.textContent="";let m=o.createElement("span");m.className="fdm-pill-badge",m.textContent="FDM";let y=o.createElement("span");y.className="fdm-pill-name",y.textContent=i.name;let b=o.createElement("span");b.className="fdm-pill-track";let w=o.createElement("span");w.className="fdm-pill-fill",w.style.width=`${i.progress}%`,b.appendChild(w);let k=o.createElement("span");k.className="fdm-pill-pct",k.textContent=s;let $=o.createElement("span");if($.className="fdm-pill-speed",$.textContent=c,h.appendChild(m),h.appendChild(y),h.appendChild(b),h.appendChild(k),h.appendChild($),n.length>1){let g=o.createElement("span");g.className="fdm-pill-extra",g.textContent=`+${n.length-1}`,h.appendChild(g)}}function n0(e,t){if(t.length===0){Vr(e,$n);return}let n=Xh(e);if(!n){Vr(e,$n);return}let{doc:r,container:o,topSection:a}=n;Sf(r);for(let w of e)if(w!==r){let k=w.getElementById($n);k?.parentNode&&k.parentNode.removeChild(k)}let i=r.getElementById($n);i?i.parentNode!==o&&(a&&a.parentNode===o?a.insertAdjacentElement("afterend",i):o.prepend(i)):(i=r.createElement("section"),i.id=$n,i.setAttribute("aria-label","Free Download Manager Queue"),a&&a.parentNode===o?a.insertAdjacentElement("afterend",i):o.prepend(i)),i.textContent="";let l=r.createElement("div");l.className="fdm-card-header";let s=r.createElement("div");s.className="fdm-card-title-group";let c=r.createElement("span");c.className="fdm-pill-badge",c.textContent="FDM";let h=r.createElement("h3");h.className="fdm-card-title",h.textContent="Free Download Manager Queue",s.appendChild(c),s.appendChild(h);let m=r.createElement("span");m.className="fdm-card-count";let y=t.filter(w=>w.status==="downloading").length;m.textContent=y>0?`${y} active \xB7 ${t.length} total`:`${t.length} ${t.length===1?"item":"items"}`,l.appendChild(s),l.appendChild(m),i.appendChild(l);let b=r.createElement("div");b.className="fdm-queue-list";for(let w of t){let k=w.status==="completed",$=w.status==="downloading",g=r.createElement("div");g.className="fdm-queue-row";let f=r.createElement("div");f.className="fdm-queue-row-top";let v=r.createElement("div");v.className="fdm-queue-name",v.textContent=w.name,w.file_path&&(v.title=w.file_path);let x=r.createElement("div");x.className="fdm-queue-meta";let N=r.createElement("span");N.className="fdm-queue-bytes",N.textContent=w.total_bytes>0?`${ar(w.downloaded_bytes)} / ${ar(w.total_bytes)}`:ar(w.downloaded_bytes);let A=r.createElement("span");k?(A.className="fdm-queue-completed",A.textContent="Completed"):$?(A.className="fdm-queue-speed",A.textContent=`${w.progress.toFixed(1)}% \xB7 ${ar(w.speed_bps)}/s`):(A.className="fdm-queue-queued",A.textContent="Queued"),x.appendChild(N),x.appendChild(A),f.appendChild(v),f.appendChild(x);let M=r.createElement("div");M.className="fdm-queue-bar-track";let R=r.createElement("div");R.className=`fdm-queue-bar-fill${k?" fdm-bar-complete":""}`,R.style.width=`${k?100:w.progress}%`,M.appendChild(R),g.appendChild(f),g.appendChild(M),b.appendChild(g)}i.appendChild(b)}function Cf(e){let t=!1,n=!1,r=async()=>{if(!(t||n)){n=!0;try{let a=await e();if(t)return;let i=e0(a),l=kf();t0(l,i),n0(l,i)}catch{}finally{n=!1}}};r();let o=window.setInterval(()=>{r()},Qh);return()=>{t=!0,window.clearInterval(o);let a=kf();Vr(a,Bn),Vr(a,$n)}}var Ef="sedl-recently-viewed-styles",Lf="sedl_rv_app_cache_v1",dd=30*60*1e3,Pf=/\/app\/(\d+)(?:\/|$|\?)/i,ir=new Map,id=new Map,Nf=!1,Df=`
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
`;function ud(){if(!Nf){Nf=!0;try{let e=window.localStorage?.getItem(Lf);if(!e)return;let t=JSON.parse(e);if(!t||typeof t!="object")return;let n=Date.now();for(let[r,o]of Object.entries(t))o&&typeof o=="object"&&n-(o.fetchedAt||0)<dd&&ir.set(r,o)}catch{}}}function sd(){try{let e=Array.from(ir.entries()).sort((n,r)=>(r[1].fetchedAt||0)-(n[1].fetchedAt||0)).slice(0,60),t={};for(let[n,r]of e)t[n]=r;window.localStorage?.setItem(Lf,JSON.stringify(t))}catch{}}function zf(e){if(!e||!e.head)return;let t=e.getElementById(Ef);t||(t=e.createElement("style"),t.id=Ef,e.head.appendChild(t)),t.textContent!==Df&&(t.textContent=Df)}function Tf(e){let t=(window.location.pathname||"").match(Pf);if(!t)return;let n=t[1],r=e.querySelector(".apphub_AppName")||e.querySelector("#appHubAppName"),o=e.querySelector("img.game_header_image_full")||e.querySelector(".game_header_image_ctn img"),a=e.querySelector('meta[property="og:image"]')?.content||"",i=r?.textContent?.trim()||"",l=o?.currentSrc||o?.src||a||"";if(!i&&!l)return;let s=e.querySelector("#game_area_purchase .game_area_purchase_game_wrapper, #game_area_purchase .game_area_purchase_game"),c=s?.querySelector(".discount_pct")?.textContent?.trim()||"",h=Math.abs(Number.parseInt(c.replace(/[^0-9-]/g,""),10))||0,m=s?.querySelector(".discount_original_price")?.textContent?.trim()||"",y=s?.querySelector(".discount_final_price")?.textContent?.trim()||s?.querySelector(".game_purchase_price")?.textContent?.trim()||"",b=/^free(\s+to\s+play)?$/i.test(y),k=!!e.querySelector(".game_area_comingsoon")&&!y,$=e.querySelector(".release_date .date")?.textContent?.trim()||"",g=ir.get(n);if(g&&!y&&!b&&!k&&g.finalFormatted){l&&!g.image&&(g.image=l,sd());return}ir.set(n,{appId:n,name:i||g?.name||"",image:l||g?.image||"",isFree:b,comingSoon:k,releaseDate:$,discountPercent:h,initialFormatted:m,finalFormatted:b?"":y,fetchedAt:Date.now()}),sd()}async function r0(e,t){ud();let n=ir.get(e);if(n&&Date.now()-n.fetchedAt<dd&&n.image)return n;let r=id.get(e);if(r)return r;let o=(async()=>{try{let a=await fetch(`/api/appdetails?appids=${encodeURIComponent(e)}&filters=basic,price_overview,release_date`,{credentials:"same-origin"});if(!a.ok)return n||null;let l=(await a.json())?.[e];if(!l?.success||!l.data)return n||null;let s=l.data,c=s.price_overview,h={appId:e,name:(s.name||t||"").trim(),image:(s.header_image||s.capsule_image||n?.image||"").trim(),isFree:!!s.is_free,comingSoon:!!s.release_date?.coming_soon,releaseDate:String(s.release_date?.date||"").trim(),discountPercent:Number(c?.discount_percent||0)||0,initialFormatted:String(c?.initial_formatted||"").trim(),finalFormatted:String(c?.final_formatted||"").trim(),fetchedAt:Date.now()};return ir.set(e,h),sd(),h}catch{return n||null}finally{id.delete(e)}})();return id.set(e,o),o}function o0(e,t,n){if(t.textContent="",!n){let r=e.createElement("span");r.className="sedl-rv-muted",r.textContent=d("rv_loading",void 0,e),t.appendChild(r);return}if(n.discountPercent>0&&n.finalFormatted){let r=e.createElement("span");if(r.className="sedl-rv-discount",r.textContent=`-${n.discountPercent}%`,t.appendChild(r),n.initialFormatted){let a=e.createElement("span");a.className="sedl-rv-orig",a.textContent=n.initialFormatted,t.appendChild(a)}let o=e.createElement("span");o.className="sedl-rv-final",o.textContent=n.finalFormatted,t.appendChild(o);return}if(n.isFree){let r=e.createElement("span");r.className="sedl-rv-free",r.textContent=d("rv_free",void 0,e),t.appendChild(r);return}if(n.finalFormatted){let r=e.createElement("span");r.className="sedl-rv-final",r.textContent=n.finalFormatted,t.appendChild(r);return}if(n.comingSoon){let r=e.createElement("span");r.className="sedl-rv-muted",r.textContent=n.releaseDate?d("rv_coming_date",{date:n.releaseDate},e):d("rv_coming_soon",void 0,e),t.appendChild(r)}}function Mf(e,t,n,r,o){let a=t.querySelector(".sedl-rv-thumb"),i=t.querySelector(".sedl-rv-title"),l=t.querySelector(".sedl-rv-price-row");if(i&&(i.textContent=o?.name||r),a){let s=o?.image||`https://cdn.akamai.steamstatic.com/steam/apps/${n}/header.jpg`;a.getAttribute("data-sedl-src")!==s&&(a.setAttribute("data-sedl-src",s),a.src=s)}l&&o0(e,l,o)}function a0(e,t,n){if(t.dataset.sedlRvEnhanced==="1")return;let r=(t.textContent||"").trim()||`App ${n}`;t.dataset.sedlRvEnhanced="1",t.dataset.sedlRvTitle=r,t.classList.add("sedl-rv-item"),t.textContent="";let o=e.createElement("div");o.className="sedl-rv-thumb-wrap";let a=e.createElement("img");a.className="sedl-rv-thumb",a.alt=r,a.loading="eager";let i=[`https://cdn.akamai.steamstatic.com/steam/apps/${n}/header.jpg`,`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${n}/header.jpg`],l=0;a.addEventListener("error",()=>{if(l<i.length){let y=i[l++];a.src!==y&&(a.src=y)}}),o.appendChild(a);let s=e.createElement("div");s.className="sedl-rv-info";let c=e.createElement("div");c.className="sedl-rv-title",c.textContent=r;let h=e.createElement("div");h.className="sedl-rv-price-row",s.appendChild(c),s.appendChild(h),t.appendChild(o),t.appendChild(s),ud();let m=ir.get(n)||null;Mf(e,t,n,r,m),(!m||!m.image||Date.now()-m.fetchedAt>=dd)&&r0(n,r).then(y=>{y&&t.isConnected&&Mf(e,t,n,r,y)})}function i0(e){let t=e;for(let n=0;n<8&&t&&t!==document.body;n++){let r=typeof t.className=="string"?t.className.toLowerCase():"",o=(t.id||"").toLowerCase(),a=(t.getAttribute("role")||"").toLowerCase();if(r.includes("search")||r.includes("suggest")||r.includes("popup")||r.includes("popover")||r.includes("dropdown")||o.includes("search")||a==="dialog"||a==="listbox"||a==="menu")return!0;let i=window.getComputedStyle(t);if((i.position==="fixed"||i.position==="absolute")&&t.querySelector('a[href*="/search"]'))return!0;t=t.parentElement}return!1}function Af(e){if(!e||!e.body)return;let t=e.querySelectorAll("div, span, h1, h2, h3, h4, p, label");for(let n=0;n<t.length;n++){let r=t[n];if(r.childElementCount>1)continue;let o=(r.textContent||"").trim();if(!/^(recently viewed|son g[oö]r[uü]nt[uü]lenenler|son bak[ıi]lanlar)$/i.test(o))continue;let a=r.parentElement;if(!a||!i0(a))continue;let i=null,l=r.nextElementSibling;for(;l;){if(l.querySelector('a[href*="/app/"]')){i=l;break}l=l.nextElementSibling}if(!i){let c=a.querySelectorAll('a[href*="/app/"]');c.length>0&&(i=c[0].parentElement)}if(!i)continue;let s=Array.from(i.querySelectorAll('a[href*="/app/"]'));if(s.length!==0){zf(e),i.classList.add("sedl-rv-list");for(let c of s){let m=(c.getAttribute("href")||c.href||"").match(Pf);m&&a0(e,c,m[1])}}}}var ld=!1;function cd(){if(typeof window>"u"||typeof document>"u")return()=>{};if(!(window.location.hostname||"").toLowerCase().includes("steampowered.com"))return()=>{};if(ld)return Tf(document),Af(document),()=>{};ld=!0,ud(),zf(document);let t=!1,n=()=>{t=!1,Tf(document),Af(document)},r=()=>{t||(t=!0,window.requestAnimationFrame(n))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r,{once:!0}):r();let o=new MutationObserver(r);return document.body?o.observe(document.body,{childList:!0,subtree:!0}):document.addEventListener("DOMContentLoaded",()=>{document.body&&o.observe(document.body,{childList:!0,subtree:!0})},{once:!0}),()=>{ld=!1,o.disconnect()}}var Ae="sedl-update-toast",Rf="sedl-update-toast-style",$f="sedl_dismissed_update_ver",If="sedl_github_update_cache_v1",l0=30*60*1e3,Wr="Syz0th-42/steam-external-dl",qr=`https://github.com/${Wr}`,s0=`https://api.github.com/repos/${Wr}/releases/latest`,Wo="3.0.3";function pd(e,t){let n=i=>(i||"").trim().replace(/^[vV]/,"").split("-")[0].split(".").map(l=>Number.parseInt(l,10)||0),r=n(e),o=n(t),a=Math.max(r.length,o.length,3);for(let i=0;i<a;i++){let l=r[i]??0,s=o[i]??0;if(l>s)return 1;if(l<s)return-1}return 0}var qo=null;async function Gr(e=Wo,t=!1){let n=(e||Wo).trim().replace(/^[vV]/,"")||Wo,r=Date.now();if(!t){if(qo&&qo.expiresAt>r){let o={...qo.result};return o.current_version=n,o.update_available=pd(o.latest_version||n,n)>0,o}try{let o=window.localStorage.getItem(If);if(o){let a=JSON.parse(o);if(a&&typeof a.expiresAt=="number"&&a.expiresAt>r&&a.result?.ok){let i={...a.result};return i.current_version=n,i.update_available=pd(i.latest_version||n,n)>0,qo={expiresAt:a.expiresAt,result:i},i}}}catch{}}try{let o=typeof AbortController<"u"?new AbortController:null,a=o?window.setTimeout(()=>o.abort(),8e3):null,i=await fetch(s0,{method:"GET",headers:{Accept:"application/vnd.github+json"},signal:o?.signal});if(a!==null&&window.clearTimeout(a),i.status===404)return{ok:!0,repo:Wr,repo_url:qr,current_version:n,latest_version:n,update_available:!1,release_url:`${qr}/releases`,message:"No GitHub releases published yet."};if(!i.ok)return{ok:!1,repo:Wr,repo_url:qr,current_version:n,update_available:!1,error:`GitHub HTTP ${i.status}`};let l=await i.json(),s=(l.tag_name||"").trim(),c=s.replace(/^[vV]/,"")||n,h="",m="",y=0;if(Array.isArray(l.assets))for(let g of l.assets){let f=(g?.name||"").trim(),v=(g?.browser_download_url||"").trim();if(v&&f.toLowerCase().endsWith(".zip")){h=v,m=f,y=Number(g.size||0);break}}!h&&l.zipball_url&&(h=l.zipball_url.trim(),m="source.zip");let b=(l.body||"").trim(),w=b.length>1200?`${b.slice(0,1200)}...`:b,k={ok:!0,repo:Wr,repo_url:qr,current_version:n,latest_version:c,tag_name:s,update_available:pd(c,n)>0,release_name:(l.name||s||`v${c}`).trim(),release_notes:w,release_url:(l.html_url||`${qr}/releases`).trim(),download_url:h,asset_name:m,asset_size:y,published_at:(l.published_at||"").trim()},$={expiresAt:r+l0,result:k};qo=$;try{window.localStorage.setItem(If,JSON.stringify($))}catch{}return k}catch(o){return{ok:!1,repo:Wr,repo_url:qr,current_version:n,update_available:!1,error:o instanceof Error?o.message:"Could not reach GitHub Releases."}}}var d0=`
#${Ae} {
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
#${Ae} * {
  box-sizing: border-box;
}
#${Ae} .sedl-ut-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
#${Ae} .sedl-ut-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: #f8fafc;
  font-size: 13px;
}
#${Ae} .sedl-ut-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.75);
  flex-shrink: 0;
}
#${Ae} .sedl-ut-close {
  border: none;
  background: transparent;
  color: #94a3b8;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 2px 5px;
  border-radius: 4px;
}
#${Ae} .sedl-ut-close:hover {
  color: #f8fafc;
  background: rgba(255, 255, 255, 0.08);
}
#${Ae} .sedl-ut-sub {
  color: #94a3b8;
  font-size: 11.5px;
  margin-bottom: 10px;
}
#${Ae} .sedl-ut-status {
  font-size: 11.5px;
  margin-bottom: 8px;
  color: #66c0f4;
}
#${Ae} .sedl-ut-status.ok {
  color: #4ade80;
}
#${Ae} .sedl-ut-status.err {
  color: #f87171;
}
#${Ae} .sedl-ut-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
#${Ae} .sedl-ut-btn {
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
#${Ae} .sedl-ut-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.13);
}
#${Ae} .sedl-ut-btn-primary {
  background: #1a9fff;
  border-color: #38bdf8;
  color: #ffffff;
}
#${Ae} .sedl-ut-btn-primary:hover:not(:disabled) {
  background: #0d8ce8;
}
#${Ae} .sedl-ut-btn:disabled {
  opacity: 0.6;
  cursor: wait;
}
`;function Ff(e){if(typeof e=="string")try{return JSON.parse(e)}catch{return null}return e&&typeof e=="object"?e:null}function u0(){try{let e=Reflect.get(globalThis,"g_PopupManager");if(e?.m_mapPopups&&typeof e.m_mapPopups.forEach=="function"){let t=null;if(e.m_mapPopups.forEach((n,r)=>{let o=n?.m_popup?.document;!o||!o.body||(String(r).includes("SP Desktop_uid0")||!t)&&(t=o)}),t)return t}}catch{}return typeof document<"u"&&document.body?document:null}function c0(){try{return window.localStorage.getItem($f)||""}catch{return""}}function Bf(e){try{window.localStorage.setItem($f,e)}catch{}}function fd(e){if(!e)return;let t=e.getElementById(Ae);t?.parentNode&&t.parentNode.removeChild(t)}function p0(e,t,n){if(!e.head||!e.body)return;if(!e.getElementById(Rf)){let k=e.createElement("style");k.id=Rf,k.textContent=d0,e.head.appendChild(k)}fd(e);let r=t.latest_version||"",o=t.current_version||"",a=e.createElement("div");a.id=Ae,a.setAttribute("role","status");let i=e.createElement("div");i.className="sedl-ut-head";let l=e.createElement("div");l.className="sedl-ut-title";let s=e.createElement("span");s.className="sedl-ut-dot";let c=e.createElement("span");c.textContent=d("upd_available_title",{version:r},e),l.appendChild(s),l.appendChild(c);let h=e.createElement("button");h.type="button",h.className="sedl-ut-close",h.title=d("upd_btn_dismiss",void 0,e),h.textContent="\xD7",h.addEventListener("click",()=>{r&&Bf(r),fd(e)}),i.appendChild(l),i.appendChild(h);let m=e.createElement("div");m.className="sedl-ut-sub",m.textContent=d("upd_available_sub",{current:o,latest:r},e);let y=e.createElement("div");y.className="sedl-ut-status",y.style.display="none";let b=e.createElement("div");b.className="sedl-ut-actions";let w=e.createElement("button");if(w.type="button",w.className="sedl-ut-btn sedl-ut-btn-primary",w.textContent=d("upd_btn_update",void 0,e),w.addEventListener("click",async()=>{w.disabled=!0,w.textContent=d("upd_btn_updating",void 0,e),y.style.display="block",y.className="sedl-ut-status",y.textContent=d("upd_btn_updating",void 0,e);try{let k=await n.installUpdate(t.download_url),$=Ff(k);$?.ok?(y.className="sedl-ut-status ok",y.textContent=d("upd_done_restart",{version:$.new_version||r},e),w.style.display="none",r&&Bf(r)):(y.className="sedl-ut-status err",y.textContent=$?.error||"Update failed.",w.disabled=!1,w.textContent=d("upd_btn_update",void 0,e))}catch(k){y.className="sedl-ut-status err",y.textContent=k instanceof Error?k.message:"Update failed.",w.disabled=!1,w.textContent=d("upd_btn_update",void 0,e)}}),b.appendChild(w),t.release_url){let k=e.createElement("button");k.type="button",k.className="sedl-ut-btn",k.textContent=d("upd_btn_github",void 0,e),k.addEventListener("click",()=>{t.release_url&&n.openUrl(t.release_url)}),b.appendChild(k)}a.appendChild(i),a.appendChild(m),a.appendChild(y),a.appendChild(b),e.body.appendChild(a)}function Of(e){let t=!1,n=null,r=async()=>{if(!t)try{let i=await e.checkUpdate(!1);if(t)return;let l=Ff(i);if(!l?.ok||!l.update_available||!l.latest_version||c0()===l.latest_version)return;let s=u0();if(!s)return;n=s,p0(s,l,e)}catch{}},o=window.setTimeout(()=>{r()},4500),a=window.setInterval(()=>{r()},6*60*60*1e3);return()=>{t=!0,window.clearTimeout(o),window.clearInterval(a),fd(n)}}function f0(e){if(!e)return"";let t=e.trim(),n=t.match(/^(\d{4}-\d{2}-\d{2})/);if(n)return n[1];let r=Date.parse(t);return Number.isNaN(r)?t:new Date(r).toISOString().slice(0,10)}function md(e){let t=e.source_name||"External",n=e.fileSize?.trim()||"",r=f0(e.uploadDate),o=[n,r?`(${r})`:""].filter(Boolean).join(" "),a=o?`${t} - ${o}`:`${t} - ${e.title}`,i=o?`${t} - ${o}`:`${t} - ${e.title}`,l=e.uris.length>1?`${e.uris.length} links`:"Direct link";return{headline:a,selectorLabel:i,releaseTitle:e.title,meta:l}}function jf(e,t){let n=(e||"").trim();if(n.toLowerCase().startsWith("magnet:")){let o=n.match(/[?&]dn=([^&]+)/i),a="";if(o&&o[1])try{a=decodeURIComponent(o[1].replace(/\+/g," "))}catch{a=o[1]}return{label:`Link ${t+1} \xB7 Magnet`,badge:"Magnet",detail:a||n}}try{let o=new URL(n),a=o.hostname.replace(/^www\./i,""),l=(o.pathname&&o.pathname!=="/"?o.pathname:"").split("/").filter(Boolean).pop()||"",s=l.length>28?`${l.slice(0,25)}...`:l;return{label:s?`Link ${t+1} \xB7 ${a} (${s})`:`Link ${t+1} \xB7 ${a}`,badge:a,detail:n}}catch{let o=n.length>42?`${n.slice(0,39)}...`:n;return{label:`Link ${t+1} \xB7 ${o||"Unknown"}`,badge:"Link",detail:n}}}function Hf(e){let t=(e||"").trim().toLowerCase();return t.startsWith("magnet:")||/\.torrent(?:[?#].*)?$/i.test(t)}var m0="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";function Uf(e){let t=e.toUpperCase();if(t.length!==32)return null;let n=0,r=0,o="";for(let a=0;a<32;a++){let i=m0.indexOf(t[a]);if(i<0)return null;for(n=n<<5|i,r+=5;r>=8;){r-=8;let l=n>>r&255;o+=l.toString(16).padStart(2,"0")}}return o.length===40?o:null}function Ei(e){let t=(e||"").trim();if(!t)return null;if(/^[0-9a-fA-F]{40}$/.test(t))return t.toLowerCase();if(/^[A-Za-z2-7]{32}$/.test(t))return Uf(t);let n=t;if(n.includes("%"))try{n=decodeURIComponent(n)}catch{}let r=n.match(/urn:btih:([0-9a-fA-F]{40}|[A-Za-z2-7]{32})/i);if(!r||!r[1])return null;let o=r[1];return o.length===40?o.toLowerCase():Uf(o)}function gd(e){let t=[],n=[];for(let r of e){let o=(r.uris||[]).filter(l=>!!(l&&l.trim())),a=o.filter(Hf),i=o.filter(l=>!Hf(l));i.length>0&&t.push({...r,uris:i}),a.length>0&&n.push({...r,uris:a})}return{directMatches:t,torrentMatches:n}}function hd(e){let t=Number(e||0);if(!t||t<=0)return"";let n=["B","KB","MB","GB","TB"],r=t,o=0;for(;r>=1024&&o<n.length-1;)r/=1024,o++;return`${r>=10?r.toFixed(1):r.toFixed(2)} ${n[o]}`}function Vf(e){let t=hd(e);return t?`${t}/s`:"0 B/s"}function lr(e){switch(e){case"torbox":return"TorBox";case"realdebrid":return"Real-Debrid";case"alldebrid":return"AllDebrid";default:return"Debrid"}}var vd="sedl-injected-styles";function qf(e){let t=e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);return t?{r:Number(t[1]),g:Number(t[2]),b:Number(t[3])}:null}function yd(e=document){try{let t=e.documentElement,n=e.body,r=e.defaultView||window,o=`${t?.className||""} ${n?.className||""}`.toLowerCase(),a=(t?.getAttribute("data-theme")||n?.getAttribute("data-theme")||t?.getAttribute("data-millennium-theme")||"").toLowerCase();if(o.includes("spacetheme")||o.includes("space-theme")||a.includes("space"))return"spacetheme";let i=e.querySelectorAll('link[rel="stylesheet"], style');for(let l=0;l<i.length;l++){let s=i[l],c=(s.getAttribute("href")||"").toLowerCase(),h=(s.getAttribute("id")||"").toLowerCase(),m=(s.getAttribute("data-theme")||"").toLowerCase();if(c.includes("spacetheme")||c.includes("space-theme")||h.includes("spacetheme")||h.includes("space-theme")||m.includes("space"))return"spacetheme";if(s.tagName==="STYLE"&&s.id!==vd){let y=(s.textContent||"").slice(0,600).toLowerCase();if(y.includes("spacetheme")||y.includes("--spacetheme"))return"spacetheme"}}if(t&&r?.getComputedStyle){let l=r.getComputedStyle(t),s=["--spacetheme-bg","--spacetheme-accent","--space-bg","--space-surface","--millennium-theme-name"];for(let h of s){let m=l.getPropertyValue(h).trim().toLowerCase();if(m)return h==="--millennium-theme-name"?m.includes("space")?"spacetheme":"vanilla":"spacetheme"}let c=e.querySelector(".game_area_purchase_game");if(c){let h=r.getComputedStyle(c),m=parseFloat(h.borderRadius||"0"),y=qf(h.backgroundColor||""),b=y!==null&&y.r<=36&&y.g<=36&&y.b<=36&&Math.abs(y.b-y.r)<=10;if(m>=8&&b)return"spacetheme"}if(n){let h=qf(r.getComputedStyle(n).backgroundColor||"");if(h&&h.r<=24&&h.g<=24&&h.b<=26&&Math.abs(h.b-h.r)<=6)return"spacetheme"}}}catch{}return"vanilla"}function Kr(e,t=document){return e==="vanilla"||e==="spacetheme"?e:yd(t)}function Gf(e){return e==="spacetheme"?"sedl-theme-spacetheme":"sedl-theme-vanilla"}var Wf=`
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
`;function sr(e=document){if(!e||!e.head)return;let t=e.getElementById(vd);t||(t=e.createElement("style"),t.id=vd,e.head.appendChild(t)),t.textContent!==Wf&&(t.textContent=Wf)}var U=Hn(Zr(),1);var p=Hn(Go(),1),_d="steam-external-dl";async function W(e,t){let n=typeof window<"u"?window:null,o=!!(t&&Object.keys(t).length>0)?{payload:JSON.stringify(t)}:void 0,a;if(typeof void 0=="function")o?a=await(void 0)(e)(o):a=await(void 0)(e)();else if(n?.MILLENNIUM_API&&typeof n.MILLENNIUM_API.callable=="function"){let i=n.MILLENNIUM_API.callable(_d,e);a=o?await i(o):await i()}else if(n?.MILLENNIUM_API?.Millennium&&typeof n.MILLENNIUM_API.Millennium.callServerMethod=="function")a=await n.MILLENNIUM_API.Millennium.callServerMethod(_d,e,o??{});else if(n?.Millennium&&typeof n.Millennium.callServerMethod=="function")a=await n.Millennium.callServerMethod(_d,e,o??{});else throw new Error("Millennium backend bridge is unavailable in this context.");if(typeof a=="string")try{return JSON.parse(a)}catch{return{ok:!1,error:`Invalid JSON response from backend method '${e}'.`}}return a??{ok:!1,error:"Empty response from backend."}}var q={getConfig:()=>W("get_config"),setTheme:e=>W("set_theme",{theme:e}),setOpenMode:e=>W("set_open_mode",{open_mode:e}),openUrlInBrowser:(e,t)=>W("open_url_in_browser",{url:e,mode:t}),detectFdm:()=>W("detect_fdm"),setFdmPath:e=>W("set_fdm_path",{fdm_path:e}),searchDownloadManagers:()=>W("search_download_managers"),setDownloadManager:e=>W("set_download_manager",{exe_path:e.exe_path,name:e.name??"",args_template:e.args_template??"{url}",manager_id:e.manager_id??""}),browseSourceFiles:()=>W("browse_source_files"),browseDownloadManagerExe:()=>W("browse_download_manager_exe"),openSourcesFolder:()=>W("open_sources_folder"),addSource:e=>W("add_source",{path_or_url:e}),removeSource:e=>W("remove_source",{id:e}),toggleSource:(e,t)=>W("toggle_source",{id:e,enabled:t}),refreshSources:e=>W("refresh_sources",e?{id:e}:{}),rescanLocalSources:()=>W("rescan_local_sources"),getSourcesForGame:(e,t)=>W("get_sources_for_game",t?{game_title:e,app_id:t}:{game_title:e}),setDebridConfig:e=>W("set_debrid_config",{provider:e.provider,api_key:e.api_key,auto_download:e.auto_download,add_only_if_cached:!!e.add_only_if_cached}),checkTorboxCache:e=>W("check_torbox_cache",{items:JSON.stringify(e)}),debridTestConnection:()=>W("debrid_test_connection"),debridAddTorrent:e=>W("debrid_add_torrent",{magnet:e.magnet,app_id:e.app_id??"",title:e.title??""}),debridGetStatus:e=>W("debrid_get_status",{job_id:e.job_id,provider:e.provider??"",app_id:e.app_id??""}),debridDownloadReady:e=>W("debrid_download_ready",{job_id:e.job_id,provider:e.provider??"",app_id:e.app_id??"",dir:e.dir??"",game_title:e.game_title??"",image_url:e.image_url??""}),setDownloadDir:e=>W("set_download_dir",{download_dir:e}),browseDownloadFolder:()=>W("browse_download_folder"),setHatchZipConfig:e=>W("set_hatchzip_config",e),browseHatchZipExe:()=>W("browse_hatchzip_exe"),openDownloadFolder:e=>W("open_download_folder",{dir:e}),debridClearJob:e=>W("debrid_clear_job",{app_id:e}),resolveAndDownload:(e,t)=>W("resolve_and_download",t?{url:e,referer:t}:{url:e}),sendToFdm:e=>W("send_to_fdm",{url:e}),sendBatchToFdm:e=>W("send_batch_to_fdm",{urls:JSON.stringify(e)}),aria2AddDownload:(e,t,n,r)=>{let o={url:e};return t&&(o.filename=t),n&&(o.dir=n),r?.app_id&&(o.app_id=r.app_id),r?.game_title&&(o.game_title=r.game_title),r?.image_url&&(o.image_url=r.image_url),W("aria2_add_download",o)},aria2GetDownloads:()=>W("aria2_get_downloads"),aria2Pause:e=>W("aria2_pause",{gid:e}),aria2Resume:e=>W("aria2_resume",{gid:e}),aria2Remove:e=>W("aria2_remove",{gid:e}),checkPluginUpdate:(e=!1)=>W("check_plugin_update",{force:e}),installPluginUpdate:e=>W("install_plugin_update",e?{download_url:e}:{})},w0=[{label:"Standard ({url})",value:"{url}"},{label:"IDM Prompt (/d {url} /n)",value:"/d {url} /n"},{label:"IDM Queue (/d {url} /a /n)",value:"/d {url} /a /n"}];function x0(e){if(!e)return d("meta_never");let t=Date.parse(e);return Number.isNaN(t)?e:new Date(t).toLocaleString(void 0,{year:"numeric",month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function k0(e){switch(e){case"common_path":return"Standard install";case"registry_app_paths":return"Windows Registry";case"registry_uninstall":return"Installed Apps";case"system_path":return"System PATH";default:return"Detected"}}var bd=()=>(0,p.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,p.jsx)("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),(0,p.jsx)("polyline",{points:"21 3 21 9 15 9"})]}),S0=()=>(0,p.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,p.jsx)("polyline",{points:"3 6 5 6 21 6"}),(0,p.jsx)("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),(0,p.jsx)("path",{d:"M10 11v6"}),(0,p.jsx)("path",{d:"M14 11v6"}),(0,p.jsx)("path",{d:"M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"})]}),Di=()=>(0,p.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,p.jsx)("path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"})}),C0=()=>(0,p.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,p.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,p.jsx)("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),E0=()=>(0,p.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,p.jsx)("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),(0,p.jsx)("polyline",{points:"14 2 14 8 20 8"}),(0,p.jsx)("line",{x1:"12",y1:"18",x2:"12",y2:"12"}),(0,p.jsx)("line",{x1:"9",y1:"15",x2:"15",y2:"15"})]}),wd=({initialTab:e="sources",onClose:t,onConfigChanged:n})=>{let[r,o]=(0,U.useState)(e),[a,i]=(0,U.useState)(!0),[l,s]=(0,U.useState)("auto"),[c,h]=(0,U.useState)("manager"),[m,y]=(0,U.useState)("vanilla"),[b,w]=(0,U.useState)(""),[k,$]=(0,U.useState)(""),[g,f]=(0,U.useState)([]),[v,x]=(0,U.useState)([]),[N,A]=(0,U.useState)("fdm"),[M,R]=(0,U.useState)("Free Download Manager (FDM)"),[L,T]=(0,U.useState)(""),[B,ne]=(0,U.useState)("{url}"),[X,Se]=(0,U.useState)(!1),[ee,Le]=(0,U.useState)([]),[Ze,pe]=(0,U.useState)(!1),[le,At]=(0,U.useState)("none"),[te,Lt]=(0,U.useState)(""),[fe,at]=(0,U.useState)(!0),[qt,Pt]=(0,U.useState)(!1),[Je,wt]=(0,U.useState)(!1),[xt,G]=(0,U.useState)(!1),[fn,Be]=(0,U.useState)(!0),[pt,Ce]=(0,U.useState)(""),[zt,Rt]=(0,U.useState)(!1),[I,Ne]=(0,U.useState)(!1),[oe,ae]=(0,U.useState)(""),[ie,he]=(0,U.useState)(""),[F,O]=(0,U.useState)(null),[$e,D]=(0,U.useState)(null),[Fe,be]=(0,U.useState)("3.0.3"),[De,ft]=(0,U.useState)(null),[Pe,Fn]=(0,U.useState)(null),mt=(0,U.useRef)(null),we=(0,U.useCallback)((u,_,P)=>{u?(A(u.id||"custom"),R(u.name||"Download Manager"),T(u.exe_path||""),ne(u.args_template||"{url}"),Se(!!u.found)):_!==void 0&&(T(_),Se(!!P))},[]),Qr=(0,U.useCallback)(async()=>{i(!0);let u=null;try{let _=new Promise((mn,Zo)=>{u=window.setTimeout(()=>Zo(new Error("Backend did not respond within 12s. Try restarting Steam or checking plugin logs.")),12e3)}),P=await Promise.race([q.getConfig(),_]);if(P.ok){P.plugin_version&&be(P.plugin_version),s(P.theme||"auto");let mn=P.open_mode;h(mn==="steam_browser"?"aria2":P.open_mode||"manager"),we(P.download_manager,P.fdm_path,P.fdm_found),P.debrid&&(At(P.debrid.provider||"none"),Lt(P.debrid.api_key||""),at(P.debrid.auto_download!==!1),Pt(!!P.debrid.add_only_if_cached),wt(!!P.debrid.configured)),P.hatchzip&&(Be(!!P.hatchzip.enabled),Ce(P.hatchzip.exe_path||P.hatchzip.resolved_exe||""),Rt(!!P.hatchzip.found),Ne(!!P.hatchzip.keep_archive)),w(P.sources_dir||""),$(P.download_dir||""),f(Array.isArray(P.download_dirs)?P.download_dirs:[]),x(Array.isArray(P.sources)?P.sources:[])}else D({kind:"error",text:P.error||"Failed to load plugin configuration."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Failed to connect to backend."})}finally{u!==null&&window.clearTimeout(u),i(!1)}},[we]);(0,U.useEffect)(()=>{let u=mt.current?.ownerDocument||document;sr(u),u!==document&&sr(document),y(yd(u)),Qr().then(()=>{Gr(Wo,!1).then(_=>{_&&_.ok&&(ft(_),_.current_version&&be(_.current_version))}).catch(()=>{})})},[Qr]);let Mi=async()=>{O("check-update");try{let u=await Gr(Fe,!0);u.ok||(u=await q.checkPluginUpdate(!0)),ft(u),u.ok?(u.current_version&&be(u.current_version),u.update_available&&u.latest_version?D({kind:"info",text:d("upd_available_title",{version:u.latest_version})}):D({kind:"success",text:d("upd_up_to_date",{version:u.current_version||Fe})})):D({kind:"error",text:u.error||"Could not check GitHub for updates."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Update check failed."})}finally{O(null)}},Ai=async()=>{O("install-update");try{let u=await q.installPluginUpdate(De?.download_url);if(u.ok){let _=u.new_version||De?.latest_version||Fe;Fn(_),be(_),ft(P=>P&&{...P,current_version:_,update_available:!1}),D({kind:"success",text:d("upd_done_restart",{version:_})})}else D({kind:"error",text:u.error||"Failed to install update."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Failed to install update."})}finally{O(null)}},Qo=(0,U.useMemo)(()=>{let u=ie.trim().toLowerCase();return u?v.filter(_=>_.name.toLowerCase().includes(u)||_.path_or_url.toLowerCase().includes(u)||_.type.toLowerCase().includes(u)):v},[v,ie]),Yo=async()=>{O("browse-sources");try{let u=await q.browseSourceFiles();if(u.cancelled)return;if(u.sources&&x(u.sources),u.ok){let _=u.added??0,P=u.errors&&u.errors.length>0?` (${u.errors.join("; ")})`:"";D({kind:_>0?"success":"info",text:`Imported ${_} Hydra JSON source file(s).${P}`}),n?.()}else D({kind:"error",text:u.error||"Could not import selected JSON file(s)."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"File picker failed."})}finally{O(null)}},C=async()=>{O("open-folder");try{let u=await q.openSourcesFolder();u.ok?D({kind:"info",text:"Opened sources folder in File Explorer. Drop .json files there and click Rescan Local Folder."}):D({kind:"error",text:u.error||"Could not open sources folder."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Failed to open folder."})}finally{O(null)}},H=async u=>{u&&u.preventDefault();let _=oe.trim();if(!_){D({kind:"error",text:"Paste a local .json file path or remote URL first."});return}O("add-source");try{let P=await q.addSource(_);if(P.ok){x(P.sources||[]),ae("");let mn=P.added_count&&P.added_count>1?`Added ${P.added_count} Hydra JSON sources from folder.`:`Added source "${P.source?.name||"Source"}" (${P.source?.entry_count??0} entries).`;D({kind:"success",text:mn}),n?.()}else D({kind:"error",text:P.error||"Failed to add source."})}catch(P){D({kind:"error",text:P instanceof Error?P.message:"Failed to add source."})}finally{O(null)}},Y=async()=>{O("rescan");try{let u=await q.rescanLocalSources();if(u.ok){x(u.sources||[]);let _=u.added??0,P=u.updated??0,mn=u.errors?.length??0,Zo=`Folder rescan complete: ${_} added, ${P} updated.`;mn>0&&(Zo+=` Skipped ${mn} invalid JSON file(s).`),D({kind:mn>0?"info":"success",text:Zo}),n?.()}else D({kind:"error",text:u.error||"Local folder rescan failed."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Rescan failed."})}finally{O(null)}},Z=async u=>{O(`toggle:${u.id}`);try{let _=await q.toggleSource(u.id,!u.enabled);_.ok&&_.sources?(x(_.sources),n?.()):D({kind:"error",text:_.error||"Failed to toggle source."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Toggle failed."})}finally{O(null)}},j=async u=>{O(u?`refresh:${u}`:"refresh-all");try{let _=await q.refreshSources(u);if(_.ok){_.sources&&x(_.sources);let P=_.errors?.length??0;D({kind:P>0?"error":"success",text:P>0?`Refreshed with ${P} error(s): ${_.errors?.[0]?.error||""}`:`Refreshed ${_.refreshed??0} source(s) successfully.`}),n?.()}else D({kind:"error",text:_.error||"Refresh failed."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Refresh failed."})}finally{O(null)}},qe=async u=>{O(`remove:${u.id}`);try{let _=await q.removeSource(u.id);_.ok?(x(_.sources||[]),D({kind:"info",text:`Removed source "${u.name}".`}),n?.()):D({kind:"error",text:_.error||"Failed to remove source."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Remove failed."})}finally{O(null)}},K=async()=>{O("search-dm");try{let u=await q.searchDownloadManagers();u.ok?(Le(Array.isArray(u.managers)?u.managers:[]),pe(!0),D({kind:u.managers&&u.managers.length>0?"success":"info",text:u.message||`Found ${u.managers?.length??0} download manager(s).`})):D({kind:"error",text:u.error||"Download manager search failed."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Failed to search for download managers."})}finally{O(null)}},Oe=async u=>{O(`select-dm:${u.id}`);try{let _=await q.setDownloadManager({exe_path:u.exe_path,name:u.name,args_template:u.args_template,manager_id:u.id});_.ok?(we(_.download_manager,_.fdm_path,_.fdm_found),D({kind:_.download_manager?.found?"success":"error",text:_.message||`Selected ${u.name}.`}),n?.()):D({kind:"error",text:_.error||"Failed to select download manager."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Selection failed."})}finally{O(null)}},Xe=async()=>{O("browse-dm");try{let u=await q.browseDownloadManagerExe();if(u.cancelled)return;if(u.ok&&u.exe_path){let _=await q.setDownloadManager({exe_path:u.exe_path,name:u.name||"",args_template:u.args_template||"{url}",manager_id:u.id||"custom"});_.ok?(we(_.download_manager,_.fdm_path,_.fdm_found),D({kind:_.download_manager?.found?"success":"error",text:_.message||`Selected ${u.name||u.exe_path}.`}),n?.()):D({kind:"error",text:_.error||"Could not save selected executable."})}else D({kind:"error",text:u.error||"Could not pick executable."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Browse failed."})}finally{O(null)}},On=async u=>{u&&u.preventDefault(),O("save-dm");try{let _=await q.setDownloadManager({exe_path:L,name:M,args_template:B,manager_id:N});_.ok?(we(_.download_manager,_.fdm_path,_.fdm_found),D({kind:_.download_manager?.found?"success":"error",text:_.message||"Download manager settings saved."}),n?.()):D({kind:"error",text:_.error||"Failed to save download manager settings."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{O(null)}},Li=async()=>{O("browse-dl-dir");try{let u=await q.browseDownloadFolder();if(u.cancelled)return;u.ok&&u.download_dir?($(u.download_dir),Array.isArray(u.download_dirs)&&f(u.download_dirs),D({kind:"success",text:u.message||`Download folder set to ${u.download_dir}`}),n?.()):D({kind:"error",text:u.error||"Could not select download folder."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Folder picker failed."})}finally{O(null)}},ur=async u=>{let _=(u??k).trim();if(!_){D({kind:"error",text:"Enter or browse for a download folder path first."});return}O("save-dl-dir");try{let P=await q.setDownloadDir(_);P.ok?(P.download_dir&&$(P.download_dir),Array.isArray(P.download_dirs)&&f(P.download_dirs),D({kind:"success",text:P.message||`Download folder set to ${_}`}),n?.()):D({kind:"error",text:P.error||"Failed to save download folder."})}catch(P){D({kind:"error",text:P instanceof Error?P.message:"Save failed."})}finally{O(null)}},Pi=async u=>{O("save-hz");try{let _=await q.setHatchZipConfig({enabled:u?.enabled??fn,exe_path:(u?.exe_path??pt).trim(),keep_archive:u?.keep_archive??I});_.ok&&_.hatchzip?(Be(_.hatchzip.enabled),Ce(_.hatchzip.exe_path||_.hatchzip.resolved_exe||""),Rt(_.hatchzip.found),Ne(_.hatchzip.keep_archive),D({kind:_.hatchzip.found||!_.hatchzip.enabled?"success":"info",text:_.message||"HatchZip settings saved."}),n?.()):D({kind:"error",text:_.error||"Failed to save HatchZip settings."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{O(null)}},tm=async()=>{O("browse-hz");try{let u=await q.browseHatchZipExe();if(u.cancelled)return;u.ok&&u.hatchzip?(Be(u.hatchzip.enabled),Ce(u.hatchzip.exe_path||u.hatchzip.resolved_exe||""),Rt(u.hatchzip.found),Ne(u.hatchzip.keep_archive),D({kind:"success",text:u.message||"HatchZip executable configured."}),n?.()):D({kind:"error",text:u.error||"Could not pick HatchZip executable."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Browse failed."})}finally{O(null)}},nm=async u=>{h(u),O("open-mode");try{let _=await q.setOpenMode(u);if(_.ok){let P={manager:d("opt_download_manager"),aria2:d("opt_aria2_queue"),external_browser:d("opt_default_browser")};D({kind:"success",text:d("banner_open_mode_saved",{label:P[u]})}),n?.()}else D({kind:"error",text:_.error||"Could not save open mode."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{O(null)}},rm=async u=>{u&&u.preventDefault(),O("save-debrid");try{let _=await q.setDebridConfig({provider:le,api_key:te.trim(),auto_download:fe,add_only_if_cached:qt});_.ok?(_.debrid&&(At(_.debrid.provider),Lt(_.debrid.api_key),at(_.debrid.auto_download),Pt(!!_.debrid.add_only_if_cached),wt(_.debrid.configured)),D({kind:"success",text:_.message||"Debrid settings saved."}),n?.()):D({kind:"error",text:_.error||"Failed to save Debrid settings."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{O(null)}},om=async()=>{O("test-debrid");try{let u=await q.setDebridConfig({provider:le,api_key:te.trim(),auto_download:fe,add_only_if_cached:qt});u.ok&&u.debrid&&(wt(u.debrid.configured),n?.());let _=await q.debridTestConnection();_.ok?D({kind:"success",text:_.message||"Debrid connection verified!"}):D({kind:"error",text:_.error||"Debrid connection failed."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Connection test failed."})}finally{O(null)}},zi=async u=>{s(u),O("theme");try{let _=await q.setTheme(u);_.ok?(D({kind:"success",text:d("banner_theme_saved",{theme:u})}),n?.(u)):D({kind:"error",text:_.error||"Could not update theme."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Theme update failed."})}finally{O(null)}};return(0,p.jsxs)("div",{className:"sedl-settings-root",ref:mt,children:[(0,p.jsxs)("div",{className:"sedl-settings-header",children:[(0,p.jsxs)("div",{children:[(0,p.jsxs)("h2",{className:"sedl-settings-title",children:[d("settings_title")," ",(0,p.jsxs)("span",{style:{fontSize:"12px",fontWeight:500,color:"#94a3b8"},children:["v",Fe]})]}),(0,p.jsx)("p",{className:"sedl-settings-subtitle",children:d("settings_subtitle")})]}),(0,p.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[(0,p.jsx)("button",{type:"button",className:"sedl-btn",disabled:F==="check-update"||F==="install-update",onClick:Mi,children:F==="check-update"?d("upd_btn_checking"):d("upd_btn_check")}),t&&(0,p.jsx)("button",{type:"button",className:"sedl-btn",onClick:t,children:d("btn_close")})]})]}),(De?.update_available||Pe)&&(0,p.jsxs)("div",{className:`sedl-update-bar${Pe?" sedl-update-ready":""}`,children:[(0,p.jsxs)("div",{className:"sedl-update-bar-info",children:[(0,p.jsx)("span",{className:"sedl-update-bar-title",children:Pe?d("upd_done_restart",{version:Pe}):d("upd_available_title",{version:De?.latest_version||""})}),!Pe&&De?.latest_version&&(0,p.jsx)("span",{className:"sedl-update-bar-sub",children:d("upd_available_sub",{current:De.current_version||Fe,latest:De.latest_version})})]}),(0,p.jsxs)("div",{className:"sedl-update-bar-actions",children:[!Pe&&(0,p.jsx)("button",{type:"button",className:"sedl-btn sedl-btn-primary",disabled:F==="install-update",onClick:Ai,children:F==="install-update"?d("upd_btn_updating"):d("upd_btn_update")}),De?.release_url&&(0,p.jsx)("button",{type:"button",className:"sedl-btn",onClick:()=>void q.openUrlInBrowser(De.release_url,"external_browser"),children:d("upd_btn_github")})]})]}),(0,p.jsxs)("div",{className:"sedl-tabs",role:"tablist","aria-label":d("settings_title"),children:[(0,p.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="sources",className:`sedl-tab-btn${r==="sources"?" sedl-tab-active":""}`,onClick:()=>o("sources"),children:[(0,p.jsx)("span",{children:d("tab_sources")}),(0,p.jsx)("span",{className:"sedl-tab-count",children:v.length})]}),(0,p.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="manager",className:`sedl-tab-btn${r==="manager"?" sedl-tab-active":""}`,onClick:()=>o("manager"),children:[(0,p.jsx)("span",{children:d("tab_manager")}),(0,p.jsx)("span",{className:`sedl-badge ${X?"sedl-badge-found":"sedl-badge-missing"}`,children:X?d("badge_ready"):d("badge_setup")})]}),(0,p.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="debrid",className:`sedl-tab-btn${r==="debrid"?" sedl-tab-active":""}`,onClick:()=>o("debrid"),children:[(0,p.jsx)("span",{children:d("tab_debrid")}),Je&&(0,p.jsx)("span",{className:"sedl-badge sedl-badge-found",children:d("badge_on")})]}),(0,p.jsx)("button",{type:"button",role:"tab","aria-selected":r==="appearance",className:`sedl-tab-btn${r==="appearance"?" sedl-tab-active":""}`,onClick:()=>o("appearance"),children:(0,p.jsx)("span",{children:d("tab_appearance")})})]}),$e&&(0,p.jsx)("div",{className:`sedl-banner sedl-banner-${$e.kind}`,role:"status",children:$e.text}),r==="sources"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("section",{className:"sedl-panel-section",children:[(0,p.jsx)("div",{className:"sedl-section-heading",children:(0,p.jsx)("span",{children:d("sec_add_sources")})}),(0,p.jsxs)("div",{className:"sedl-quick-actions",children:[(0,p.jsxs)("button",{type:"button",className:"sedl-btn sedl-btn-primary",disabled:F!==null,onClick:Yo,children:[(0,p.jsx)(E0,{}),(0,p.jsx)("span",{children:F==="browse-sources"?d("btn_selecting"):d("btn_browse_json")})]}),(0,p.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:C,children:[(0,p.jsx)(Di,{}),(0,p.jsx)("span",{children:d("btn_open_sources_dir")})]}),(0,p.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:Y,children:[(0,p.jsx)(bd,{}),(0,p.jsx)("span",{children:F==="rescan"?d("btn_scanning"):d("btn_rescan_folder")})]})]}),(0,p.jsxs)("form",{className:"sedl-input-row",onSubmit:H,children:[(0,p.jsx)("input",{type:"text",className:"sedl-text-input",value:oe,onChange:u=>ae(u.target.value),placeholder:d("ph_add_source"),"aria-label":d("ph_add_source")}),(0,p.jsx)("button",{type:"submit",className:"sedl-btn",disabled:F!==null,children:F==="add-source"?d("btn_adding"):d("btn_add_source")})]}),b&&(0,p.jsxs)("div",{className:"sedl-muted-hint",children:[d("hint_drop_folder")," ",(0,p.jsx)("code",{children:b})]})]}),(0,p.jsxs)("section",{className:"sedl-panel-section",children:[(0,p.jsxs)("div",{className:"sedl-section-heading",children:[(0,p.jsx)("span",{children:d("sec_registered_sources",{count:v.length})}),v.length>0&&(0,p.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:()=>j(),children:[(0,p.jsx)(bd,{}),(0,p.jsx)("span",{children:F==="refresh-all"?d("btn_refreshing"):d("btn_refresh_all")})]})]}),v.length>3&&(0,p.jsx)("input",{type:"text",className:"sedl-text-input",value:ie,onChange:u=>he(u.target.value),placeholder:d("ph_filter_sources"),"aria-label":d("ph_filter_sources")}),a?(0,p.jsx)("div",{className:"sedl-empty-state",children:d("empty_loading_sources")}):v.length===0?(0,p.jsx)("div",{className:"sedl-empty-state",children:d("empty_no_sources")}):Qo.length===0?(0,p.jsx)("div",{className:"sedl-empty-state",children:d("empty_no_filter_match",{query:ie})}):(0,p.jsx)("div",{className:"sedl-source-list",children:Qo.map(u=>{let _=F===`refresh:${u.id}`||F==="refresh-all";return(0,p.jsxs)("div",{className:`sedl-source-card${u.enabled?"":" sedl-source-disabled"}`,children:[(0,p.jsxs)("div",{className:"sedl-source-info",children:[(0,p.jsxs)("div",{className:"sedl-source-top",children:[(0,p.jsx)("span",{className:"sedl-source-name",children:u.name}),(0,p.jsx)("span",{className:`sedl-badge ${u.type==="remote"?"sedl-badge-remote":"sedl-badge-local"}`,children:u.type==="remote"?d("badge_remote"):d("badge_local")})]}),(0,p.jsx)("div",{className:"sedl-source-path",title:u.path_or_url,children:u.path_or_url}),(0,p.jsxs)("div",{className:"sedl-source-meta",children:[(0,p.jsx)("span",{children:d("meta_entries",{count:u.entry_count.toLocaleString()})}),(0,p.jsx)("span",{children:d("meta_updated",{time:x0(u.last_updated)})})]}),u.error&&(0,p.jsxs)("div",{className:"sedl-source-error",children:["Error: ",u.error]})]}),(0,p.jsxs)("div",{className:"sedl-source-controls",children:[(0,p.jsxs)("label",{className:"sedl-toggle",title:u.enabled?"Disable":"Enable",children:[(0,p.jsx)("input",{type:"checkbox",checked:u.enabled,disabled:F!==null,onChange:()=>Z(u)}),(0,p.jsx)("span",{className:"sedl-toggle-slider"})]}),(0,p.jsx)("button",{type:"button",className:`sedl-btn sedl-btn-icon${_?" sedl-spinning":""}`,title:d("btn_refresh_all"),"aria-label":u.name,disabled:F!==null,onClick:()=>j(u.id),children:(0,p.jsx)(bd,{})}),(0,p.jsx)("button",{type:"button",className:"sedl-btn sedl-btn-danger sedl-btn-icon",title:d("ov_remove_tip"),"aria-label":u.name,disabled:F!==null,onClick:()=>qe(u),children:(0,p.jsx)(S0,{})})]})]},u.id)})})]})]}),r==="manager"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("section",{className:"sedl-panel-section",children:[(0,p.jsx)("div",{className:"sedl-section-heading",children:(0,p.jsx)("span",{children:d("sec_open_mode")})}),(0,p.jsx)("div",{className:"sedl-muted-hint",children:d("hint_open_mode")}),(0,p.jsx)("div",{className:"sedl-theme-switcher",role:"radiogroup","aria-label":d("sec_open_mode"),children:[{value:"manager",label:d("opt_download_manager")},{value:"aria2",label:d("opt_aria2_queue")},{value:"external_browser",label:d("opt_default_browser")}].map(u=>(0,p.jsx)("button",{type:"button",role:"radio","aria-checked":c===u.value,disabled:F==="open-mode",className:`sedl-theme-pill${c===u.value?" sedl-active":""}`,onClick:()=>nm(u.value),children:u.label},u.value))})]}),(0,p.jsxs)("section",{className:"sedl-panel-section",children:[(0,p.jsxs)("div",{className:"sedl-section-heading",children:[(0,p.jsx)("span",{children:d("sec_download_location")}),k&&(0,p.jsx)("span",{className:"sedl-badge sedl-badge-found",title:k,children:d("badge_active")})]}),(0,p.jsx)("div",{className:"sedl-muted-hint",children:d("hint_download_location")}),(0,p.jsxs)("form",{className:"sedl-input-row",onSubmit:u=>{u.preventDefault(),ur()},children:[(0,p.jsx)("input",{type:"text",className:"sedl-text-input",value:k,onChange:u=>$(u.target.value),placeholder:"D:\\Games","aria-label":d("sec_download_location")}),(0,p.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:Li,children:[(0,p.jsx)(Di,{}),(0,p.jsx)("span",{children:F==="browse-dl-dir"?d("browsing"):d("browse")})]}),(0,p.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:F!==null,children:F==="save-dl-dir"?d("btn_saving"):d("btn_save")})]}),g.length>0&&(0,p.jsx)("div",{className:"sedl-preset-row",children:g.map(u=>{let _=u.trim().toLowerCase()===k.trim().toLowerCase();return(0,p.jsx)("button",{type:"button",className:"sedl-preset-chip",style:_?{borderColor:"#2ea043",background:"rgba(46, 160, 67, 0.22)",color:"#ffffff"}:void 0,disabled:F!==null,onClick:()=>void ur(u),children:u},u)})})]}),(0,p.jsxs)("section",{className:"sedl-panel-section",children:[(0,p.jsxs)("div",{className:"sedl-section-heading",children:[(0,p.jsx)("span",{children:d("sec_hatchzip")}),(0,p.jsx)("span",{className:`sedl-badge ${zt?"sedl-badge-found":"sedl-badge-missing"}`,children:zt?d("badge_hz_found"):d("badge_hz_missing")})]}),(0,p.jsx)("div",{className:"sedl-muted-hint",children:d("hint_hatchzip")}),(0,p.jsxs)("div",{className:"sedl-source-list",children:[(0,p.jsxs)("div",{className:"sedl-source-card",children:[(0,p.jsxs)("div",{className:"sedl-source-info",children:[(0,p.jsx)("span",{className:"sedl-source-name",children:d("lbl_hz_enable")}),(0,p.jsx)("span",{className:"sedl-muted-hint",children:d("hint_hz_enable")})]}),(0,p.jsxs)("label",{className:"sedl-toggle",children:[(0,p.jsx)("input",{type:"checkbox",checked:fn,disabled:F!==null,onChange:u=>{let _=u.target.checked;Be(_),Pi({enabled:_})}}),(0,p.jsx)("span",{className:"sedl-toggle-slider"})]})]}),(0,p.jsxs)("div",{className:"sedl-source-card",children:[(0,p.jsxs)("div",{className:"sedl-source-info",children:[(0,p.jsx)("span",{className:"sedl-source-name",children:d("lbl_hz_keep")}),(0,p.jsx)("span",{className:"sedl-muted-hint",children:d("hint_hz_keep")})]}),(0,p.jsxs)("label",{className:"sedl-toggle",children:[(0,p.jsx)("input",{type:"checkbox",checked:I,disabled:F!==null,onChange:u=>{let _=u.target.checked;Ne(_),Pi({keep_archive:_})}}),(0,p.jsx)("span",{className:"sedl-toggle-slider"})]})]}),(0,p.jsxs)("form",{className:"sedl-field-group",onSubmit:u=>{u.preventDefault(),Pi()},children:[(0,p.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-hz-path",children:d("lbl_hz_path")}),(0,p.jsxs)("div",{className:"sedl-input-row",children:[(0,p.jsx)("input",{id:"sedl-hz-path",type:"text",className:"sedl-text-input",value:pt,onChange:u=>Ce(u.target.value),placeholder:"C:\\Users\\...\\AppData\\Local\\Programs\\HatchZip\\hz.exe"}),(0,p.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:tm,children:[(0,p.jsx)(Di,{}),(0,p.jsx)("span",{children:F==="browse-hz"?d("browsing"):d("browse")})]}),(0,p.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:F!==null,children:F==="save-hz"?d("btn_saving"):d("btn_save")})]})]})]})]}),(0,p.jsxs)("section",{className:"sedl-panel-section",children:[(0,p.jsxs)("div",{className:"sedl-section-heading",children:[(0,p.jsx)("span",{children:d("sec_search_dm")}),(0,p.jsx)("span",{className:`sedl-badge ${X?"sedl-badge-found":"sedl-badge-missing"}`,children:X?d("badge_dm_active",{name:M}):d("badge_dm_missing")})]}),(0,p.jsx)("div",{className:"sedl-muted-hint",children:d("hint_search_dm")}),(0,p.jsxs)("div",{className:"sedl-quick-actions",children:[(0,p.jsxs)("button",{type:"button",className:"sedl-btn sedl-btn-primary",disabled:F!==null,onClick:K,children:[(0,p.jsx)(C0,{}),(0,p.jsx)("span",{children:F==="search-dm"?d("btn_searching_pc"):d("btn_search_dm")})]}),(0,p.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:Xe,children:[(0,p.jsx)(Di,{}),(0,p.jsx)("span",{children:F==="browse-dm"?d("browsing"):d("btn_browse_exe")})]})]}),Ze&&(ee.length===0?(0,p.jsx)("div",{className:"sedl-empty-state",children:d("empty_no_dm")}):(0,p.jsx)("div",{className:"sedl-dm-grid",children:ee.map(u=>{let _=L.trim().toLowerCase()===u.exe_path.trim().toLowerCase();return(0,p.jsxs)("div",{className:`sedl-dm-card${_?" sedl-dm-active":""}`,children:[(0,p.jsxs)("div",{className:"sedl-dm-info",children:[(0,p.jsxs)("div",{className:"sedl-dm-name",children:[(0,p.jsx)("span",{children:u.name}),(0,p.jsx)("span",{className:"sedl-badge sedl-badge-local",children:k0(u.source)})]}),(0,p.jsx)("div",{className:"sedl-dm-path",children:u.exe_path}),(0,p.jsxs)("div",{className:"sedl-dm-args",children:["Args: ",(0,p.jsx)("code",{children:u.args_template})]})]}),(0,p.jsx)("button",{type:"button",className:`sedl-btn ${_?"":"sedl-btn-primary"}`,disabled:F!==null||_,onClick:()=>Oe(u),children:_?d("btn_selected"):d("btn_use_this")})]},`${u.id}-${u.exe_path}`)})}))]}),(0,p.jsxs)("section",{className:"sedl-panel-section",children:[(0,p.jsx)("div",{className:"sedl-section-heading",children:(0,p.jsx)("span",{children:d("sec_active_dm_cfg")})}),(0,p.jsxs)("form",{className:"sedl-source-list",onSubmit:On,children:[(0,p.jsxs)("div",{className:"sedl-field-group",children:[(0,p.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-dm-name",children:d("lbl_display_name")}),(0,p.jsx)("input",{id:"sedl-dm-name",type:"text",className:"sedl-text-input",value:M,onChange:u=>R(u.target.value),placeholder:"Free Download Manager (FDM) / Internet Download Manager (IDM)"})]}),(0,p.jsxs)("div",{className:"sedl-field-group",children:[(0,p.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-dm-path",children:d("lbl_exe_path")}),(0,p.jsxs)("div",{className:"sedl-input-row",children:[(0,p.jsx)("input",{id:"sedl-dm-path",type:"text",className:"sedl-text-input",value:L,onChange:u=>T(u.target.value),placeholder:"C:\\Program Files\\Softdeluxe\\Free Download Manager\\fdm.exe"}),(0,p.jsx)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:Xe,children:d("browse")})]})]}),(0,p.jsxs)("div",{className:"sedl-field-group",children:[(0,p.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-dm-args",children:d("lbl_launch_args")}),(0,p.jsx)("input",{id:"sedl-dm-args",type:"text",className:"sedl-text-input",value:B,onChange:u=>ne(u.target.value),placeholder:"{url}"}),(0,p.jsx)("div",{className:"sedl-preset-row",children:w0.map(u=>(0,p.jsx)("button",{type:"button",className:"sedl-preset-chip",onClick:()=>ne(u.value),children:u.label},u.value))})]}),(0,p.jsx)("div",{className:"sedl-quick-actions",children:(0,p.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:F!==null,children:F==="save-dm"?d("btn_saving"):d("btn_save_dm")})})]})]})]}),r==="debrid"&&(0,p.jsxs)("section",{className:"sedl-panel-section",children:[(0,p.jsxs)("div",{className:"sedl-section-heading",children:[(0,p.jsx)("span",{children:d("sec_debrid")}),(0,p.jsx)("span",{className:`sedl-badge ${Je?"sedl-badge-found":"sedl-badge-local"}`,children:Je?`\u25CF ${le.toUpperCase()}`:d("badge_local_torrent")})]}),(0,p.jsx)("div",{className:"sedl-muted-hint",children:d("hint_debrid")}),(0,p.jsxs)("form",{className:"sedl-source-list",onSubmit:rm,children:[(0,p.jsxs)("div",{className:"sedl-field-group",children:[(0,p.jsx)("span",{className:"sedl-field-label",children:d("lbl_debrid_provider")}),(0,p.jsx)("div",{className:"sedl-theme-switcher",style:{gridTemplateColumns:"repeat(4, minmax(0, 1fr))"},role:"radiogroup","aria-label":d("lbl_debrid_provider"),children:[{value:"none",label:d("opt_none_local")},{value:"torbox",label:"TorBox"},{value:"realdebrid",label:"Real-Debrid"},{value:"alldebrid",label:"AllDebrid"}].map(u=>(0,p.jsx)("button",{type:"button",role:"radio","aria-checked":le===u.value,className:`sedl-theme-pill${le===u.value?" sedl-active":""}`,onClick:()=>At(u.value),children:u.label},u.value))})]}),le!=="none"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"sedl-field-group",children:[(0,p.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-debrid-key",children:d("lbl_api_key",{provider:le==="torbox"?"TorBox":le==="realdebrid"?"Real-Debrid":"AllDebrid"})}),(0,p.jsxs)("div",{className:"sedl-input-row",children:[(0,p.jsx)("input",{id:"sedl-debrid-key",type:xt?"text":"password",className:"sedl-text-input",value:te,onChange:u=>Lt(u.target.value),placeholder:d("ph_api_key"),autoComplete:"off"}),(0,p.jsx)("button",{type:"button",className:"sedl-btn",onClick:()=>G(u=>!u),children:xt?d("btn_hide"):d("btn_show")})]})]}),(0,p.jsxs)("div",{className:"sedl-source-card",children:[(0,p.jsxs)("div",{className:"sedl-source-info",children:[(0,p.jsx)("span",{className:"sedl-source-name",children:d("lbl_auto_send")}),(0,p.jsx)("span",{className:"sedl-muted-hint",children:d("hint_auto_send")})]}),(0,p.jsxs)("label",{className:"sedl-toggle",children:[(0,p.jsx)("input",{type:"checkbox",checked:fe,onChange:u=>at(u.target.checked)}),(0,p.jsx)("span",{className:"sedl-toggle-slider"})]})]}),le==="torbox"&&(0,p.jsxs)("div",{className:"sedl-source-card",children:[(0,p.jsxs)("div",{className:"sedl-source-info",children:[(0,p.jsx)("span",{className:"sedl-source-name",children:d("lbl_only_if_cached")}),(0,p.jsx)("span",{className:"sedl-muted-hint",children:d("hint_only_if_cached")})]}),(0,p.jsxs)("label",{className:"sedl-toggle",children:[(0,p.jsx)("input",{type:"checkbox",checked:qt,onChange:u=>Pt(u.target.checked)}),(0,p.jsx)("span",{className:"sedl-toggle-slider"})]})]})]}),(0,p.jsxs)("div",{className:"sedl-quick-actions",children:[(0,p.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:F!==null,children:F==="save-debrid"?d("btn_saving"):d("btn_save_debrid")}),le!=="none"&&(0,p.jsx)("button",{type:"button",className:"sedl-btn",disabled:F!==null||!te.trim(),onClick:om,children:F==="test-debrid"?d("btn_testing"):d("btn_test_connection")})]})]})]}),r==="appearance"&&(0,p.jsxs)("section",{className:"sedl-panel-section",children:[(0,p.jsxs)("div",{className:"sedl-section-heading",children:[(0,p.jsx)("span",{children:d("sec_card_theme")}),(0,p.jsx)("span",{className:"sedl-muted-hint",children:d("hint_auto_detected",{theme:m==="spacetheme"?d("opt_theme_space"):d("opt_theme_vanilla")})})]}),(0,p.jsx)("div",{className:"sedl-theme-switcher",role:"radiogroup","aria-label":d("sec_card_theme"),children:[{value:"auto",label:d("opt_theme_auto")},{value:"vanilla",label:d("opt_theme_vanilla")},{value:"spacetheme",label:d("opt_theme_space")}].map(u=>(0,p.jsx)("button",{type:"button",role:"radio","aria-checked":l===u.value,disabled:F==="theme",className:`sedl-theme-pill${l===u.value?" sedl-active":""}`,onClick:()=>zi(u.value),children:u.label},u.value))}),(0,p.jsxs)("div",{className:"sedl-preview-grid",children:[(0,p.jsxs)("button",{type:"button",className:"sedl-preview-tile sedl-preview-vanilla",onClick:()=>zi("vanilla"),children:[(0,p.jsx)("div",{style:{fontSize:13,fontWeight:500},children:d("preview_title")}),(0,p.jsx)("div",{className:"sedl-muted-hint",style:{color:"#8f98a0"},children:d("preview_vanilla_desc")}),(0,p.jsxs)("div",{className:"sedl-preview-bar",children:[(0,p.jsxs)("span",{className:"sedl-preview-select",children:[d("select_download_source")," \u25BE"]}),(0,p.jsx)("span",{className:"sedl-preview-btn-vanilla",children:d("btn_download")})]})]}),(0,p.jsxs)("button",{type:"button",className:"sedl-preview-tile sedl-preview-space",onClick:()=>zi("spacetheme"),children:[(0,p.jsx)("div",{style:{fontSize:13,fontWeight:600},children:d("preview_title")}),(0,p.jsx)("div",{className:"sedl-muted-hint",children:d("preview_space_desc")}),(0,p.jsxs)("div",{className:"sedl-preview-bar",children:[(0,p.jsxs)("span",{className:"sedl-preview-select",children:[d("select_download_source")," \u25BE"]}),(0,p.jsx)("span",{className:"sedl-preview-btn-space",children:d("btn_download")})]})]})]})]})]})};var S=Hn(Go(),1),Sd="sedl-purchase-card-root",N0=/^\/app\/(\d+)(?:\/|$)/i,D0=()=>(0,S.jsx)("span",{className:"sedl-win-icon",title:"Windows",children:(0,S.jsx)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:(0,S.jsx)("path",{d:"M2 3.75 10.75 2.5v8.5H2V3.75Zm9.75-1.39L22 1v10h-10.25V2.36ZM2 12h8.75v8.5L2 19.25V12Zm9.75 0H22v10l-10.25-1.36V12Z"})})}),T0=()=>(0,S.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,S.jsx)("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),(0,S.jsx)("polyline",{points:"7 10 12 15 17 10"}),(0,S.jsx)("line",{x1:"12",y1:"15",x2:"12",y2:"3"})]}),M0=()=>(0,S.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,S.jsx)("line",{x1:"4",y1:"6",x2:"14",y2:"6"}),(0,S.jsx)("line",{x1:"4",y1:"12",x2:"11",y2:"12"}),(0,S.jsx)("line",{x1:"4",y1:"18",x2:"11",y2:"18"}),(0,S.jsx)("polyline",{points:"15 14 18 17 21 14"}),(0,S.jsx)("line",{x1:"18",y1:"9",x2:"18",y2:"17"})]}),A0=()=>(0,S.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,S.jsx)("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),(0,S.jsx)("polyline",{points:"7 10 12 15 17 10"}),(0,S.jsx)("line",{x1:"12",y1:"15",x2:"12",y2:"3"})]}),L0=({gameTitle:e,appId:t,headerImageUrl:n})=>{let[r,o]=(0,V.useState)(!0),[a,i]=(0,V.useState)([]),[l,s]=(0,V.useState)("direct"),[c,h]=(0,V.useState)(null),[m,y]=(0,V.useState)("0"),[b,w]=(0,V.useState)(!1),[k,$]=(0,V.useState)("auto"),[g,f]=(0,V.useState)(()=>Kr("auto",document)),[v,x]=(0,V.useState)(!1),[N,A]=(0,V.useState)("manager"),[M,R]=(0,V.useState)(""),[L,T]=(0,V.useState)([]),[B,ne]=(0,V.useState)(!1),[X,Se]=(0,V.useState)("Free Download Manager"),[ee,Le]=(0,V.useState)({provider:"none",api_key:"",configured:!1,auto_download:!0,add_only_if_cached:!1}),[Ze,pe]=(0,V.useState)({}),[le,At]=(0,V.useState)(null),[te,Lt]=(0,V.useState)(null),[fe,at]=(0,V.useState)(null),[qt,Pt]=(0,V.useState)(!1),Je=(0,V.useRef)(null),wt=(0,V.useRef)(null),[xt,G]=(0,V.useState)({kind:"idle",text:""}),[fn,Be]=(0,V.useState)(!1),[pt,Ce]=(0,V.useState)("sources"),zt=(0,V.useRef)(null),{directMatches:Rt,torrentMatches:I}=(0,V.useMemo)(()=>gd(a),[a]),Ne=l==="torrents"?I:Rt,oe=(0,V.useCallback)(async()=>{o(!0),G({kind:"idle",text:""});try{let C=await q.getSourcesForGame(e,t);if(C.ok){let H=C.theme||"auto";$(H),f(Kr(H,document));let Y=C.open_mode;A(Y==="steam_browser"?"aria2":C.open_mode||"manager"),C.download_dir&&R(C.download_dir),Array.isArray(C.download_dirs)&&T(C.download_dirs),C.download_manager?.name&&Se(C.download_manager.name),C.debrid&&Le(C.debrid),Lt(null),at(null),wt.current=null,Je.current=null;let Z=Array.isArray(C.matches)?C.matches:[];i(Z);let j=gd(Z);j.directMatches.length===0&&j.torrentMatches.length>0?s("torrents"):s("direct"),h(null),y("0")}else i([]),G({kind:"error",text:C.error||"Failed to query external sources."})}catch(C){i([]),G({kind:"error",text:C instanceof Error?C.message:"Backend unavailable."})}finally{o(!1)}},[e,t]);(0,V.useEffect)(()=>{sr(document),Je.current=null,pe({}),oe()},[oe,t]),(0,V.useEffect)(()=>{let C=!1;return Gr(void 0,!1).then(H=>{!C&&H?.ok&&H.update_available&&H.latest_version&&At(H.latest_version)}).catch(()=>{}),()=>{C=!0}},[]),(0,V.useEffect)(()=>{if(ee.provider!=="torbox"||!ee.configured){pe({});return}let C=[],H=new Set;for(let Z of I)for(let j of Z.uris||[]){let qe=Ei(j);qe&&!H.has(qe)&&(H.add(qe),C.push(qe))}if(C.length===0){pe({});return}let Y=!1;return q.checkTorboxCache(C).then(Z=>{if(Y||!Z||typeof Z!="object")return;let j={};for(let[qe,K]of Object.entries(Z))typeof K=="boolean"&&(j[qe.toLowerCase()]=K);pe(j)}).catch(()=>{}),()=>{Y=!0}},[I,ee.provider,ee.configured]);let ae=(0,V.useCallback)(async(C,H)=>{Pt(!0);let Y=C.provider==="torbox"&&(H??0)>1;G({kind:"idle",text:Y?d("msg_zipping_torbox",{count:H??0}):d("msg_requesting_debrid",{provider:lr(C.provider)})});try{let Z=await q.debridDownloadReady({job_id:C.job_id,provider:C.provider,app_id:t,dir:M||void 0,game_title:e,image_url:n||Cd(document)}),j=Z.manager_name||(N==="aria2"?d("btn_aria2_queue"):X);Z.ok?(Lt(null),at(null),wt.current=null,G({kind:"success",text:d("msg_sent_debrid",{provider:lr(C.provider),target:j})})):G({kind:"error",text:Z.error||`Failed to hand off ${lr(C.provider)} link.`})}catch(Z){G({kind:"error",text:Z instanceof Error?Z.message:"Debrid download handoff failed."})}finally{Pt(!1)}},[X,N,t,M,e,n]);(0,V.useEffect)(()=>{if(!te||!te.job_id||!ee.configured)return;let C=!1,H=null,Y=0,Z=async()=>{try{let j=await q.debridGetStatus({job_id:te.job_id,provider:te.provider,app_id:t});if(C)return;if(Y=0,at(j),j.ok&&j.ready){ee.auto_download&&wt.current===te.job_id&&Je.current!==te.job_id&&(Je.current=te.job_id,ae(te,j.file_count));return}}catch(j){if(Y+=1,!C&&Y>=2){let qe=j instanceof Error?j.message:"Status poll failed";at(K=>K&&K.ok?K:{ok:!1,provider:te.provider,job_id:te.job_id,error:qe})}}C||(H=window.setTimeout(Z,3500))};return Z(),()=>{C=!0,H!==null&&window.clearTimeout(H)}},[te,t,ee.configured,ee.auto_download,ae]),(0,V.useEffect)(()=>{if(k!=="auto"){f(Kr(k,document));return}let C=()=>f(Kr("auto",document));C();let H=window.setTimeout(C,600),Y=new MutationObserver(C);return document.head&&Y.observe(document.head,{childList:!0,subtree:!1}),()=>{window.clearTimeout(H),Y.disconnect()}},[k]),(0,V.useEffect)(()=>{if(!b)return;let C=Y=>{zt.current&&!zt.current.contains(Y.target)&&w(!1)},H=Y=>{Y.key==="Escape"&&w(!1)};return document.addEventListener("mousedown",C),document.addEventListener("keydown",H),()=>{document.removeEventListener("mousedown",C),document.removeEventListener("keydown",H)}},[b]);let ie=c!==null&&c>=0&&c<Ne.length?Ne[c]:null,he=ie?ie.uris.filter(C=>!!(C&&C.trim())):[],F=Ne.length>0,O=a.length>0,$e=Gf(g),D=C=>{s(C),h(null),y("0"),w(!1),G({kind:"idle",text:""})},Fe=async()=>{Lt(null),at(null),Je.current=null;try{await q.debridClearJob(t)}catch{}},be=async()=>{if(te)try{let C=await q.debridGetStatus({job_id:te.job_id,provider:te.provider,app_id:t});at(C)}catch{}},De=async C=>{if(!ie||v)return;if(he.length===0){G({kind:"error",text:d("msg_no_valid_links")});return}let H=m==="all"&&he.length>1,Y=Number.parseInt(m,10),Z=!Number.isNaN(Y)&&Y>=0&&Y<he.length?Y:0,j=H?he:[he[Z]],qe=C||(l==="torrents"&&ee.configured?"debrid":N);if(qe==="debrid"){if(!ee.configured){Ce("debrid"),Be(!0);return}let K=lr(ee.provider);x(!0),G({kind:"idle",text:d("msg_sending_magnet",{provider:K})});try{let Oe=await q.debridAddTorrent({magnet:j[0],app_id:t,title:ie.title});if(Oe.ok&&Oe.job_id){let Xe=Oe.job||{provider:Oe.provider||ee.provider,job_id:Oe.job_id,title:ie.title,magnet:j[0],created_at:new Date().toISOString()};Je.current=null,wt.current=Xe.job_id,at(null),Lt(Xe),G({kind:"success",text:d("msg_added_torrent",{provider:K})})}else G({kind:"error",text:Oe.error||`Failed to add torrent to ${K}.`})}catch(Oe){G({kind:"error",text:Oe instanceof Error?Oe.message:`Failed to contact ${K}.`})}finally{x(!1)}return}if(qe==="aria2"){x(!0),G({kind:"idle",text:j.length===1?d("msg_queueing_aria2"):d("msg_queueing_aria2_multi",{count:j.length})});try{let K=0,Oe="";for(let Xe of j){let On=await q.aria2AddDownload(Xe,void 0,M||void 0,{app_id:t,game_title:e,image_url:n||Cd(document)});On.ok?K++:Oe=On.error||"aria2c rejected the download URL."}K>0?G({kind:"success",text:K===1?d("msg_queued_aria2"):d("msg_queued_aria2_multi",{ok:K,total:j.length})}):G({kind:"error",text:Oe||"Could not queue download in aria2c."})}catch(K){G({kind:"error",text:K instanceof Error?K.message:"Failed to contact aria2c backend."})}finally{x(!1)}return}if(qe==="external_browser"){x(!0),G({kind:"idle",text:d("msg_opening_browser")});try{let K=await q.openUrlInBrowser(j[0],"external_browser");G({kind:K.ok?"success":"error",text:K.ok?K.message||"Opened link in default browser.":K.error||"Could not open link in default browser."})}catch(K){G({kind:"error",text:K instanceof Error?K.message:"Failed to open link in default browser."})}finally{x(!1)}return}x(!0),G({kind:"idle",text:j.length===1?d("msg_checking_link",{manager:X}):d("msg_sending_links",{count:j.length,manager:X})});try{if(j.length===1){let Xe=await q.resolveAndDownload(j[0]);if(Xe.requires_browser){let Li=Xe.resolved_url||j[0],ur=await q.openUrlInBrowser(Li,"external_browser");G({kind:ur.ok?"success":"error",text:ur.ok?d("msg_webpage_detected",{status:Xe.status_code||200}):ur.error||"HTML page detected, but browser window could not be opened."});return}let On=Xe.manager_name||(N==="aria2"?"aria2c (Steam Queue)":X);Xe.ok?G({kind:"success",text:Xe.message||`Download sent to ${On}.`}):G({kind:"error",text:Xe.error||`Failed to launch ${On}.`});return}let K=await q.sendBatchToFdm(j),Oe=K.manager_name||X;K.ok?G({kind:"success",text:K.message||`Sent ${j.length} links to ${Oe}.`}):G({kind:"error",text:K.error||`Failed to launch ${Oe}.`})}catch(K){G({kind:"error",text:K instanceof Error?K.message:`Failed to send download to ${X}.`})}finally{x(!1)}},ft=l==="torrents"&&ee.configured,Pe=lr(ee.provider),Fn=v?ft?d("btn_sending_to",{provider:Pe}):N==="aria2"?d("btn_queueing"):N==="manager"?d("btn_sending"):d("btn_opening"):ft?d("btn_send_to_provider",{provider:Pe}):N==="aria2"?d("btn_aria2_queue"):N==="external_browser"?d("btn_open_browser"):d("btn_download"),mt=ft?"manager":N==="manager"?"aria2":"manager",we=ft?d("tip_send_magnet_dm",{manager:X,provider:Pe}):mt==="aria2"?d("btn_aria2_queue"):d("tip_send_dm",{manager:X}),Qr=r?d("checking_sources"):F?ie?md(ie).selectorLabel:l==="torrents"?d("select_torrent_source"):d("select_download_source"):l==="torrents"?d("no_torrents_found"):d("no_direct_links"),Mi=async C=>{R(C);try{let H=await q.setDownloadDir(C);H.ok&&(H.download_dir&&R(H.download_dir),Array.isArray(H.download_dirs)&&T(H.download_dirs))}catch{}},Ai=async()=>{if(!B){ne(!0);try{let C=await q.browseDownloadFolder();C.ok&&!C.cancelled&&C.download_dir&&(R(C.download_dir),Array.isArray(C.download_dirs)&&T(C.download_dirs),G({kind:"success",text:d("msg_save_folder_set",{dir:C.download_dir})}))}catch(C){G({kind:"error",text:C instanceof Error?C.message:"Could not open folder picker."})}finally{ne(!1)}}},Qo=(0,V.useCallback)(C=>{if(ee.provider!=="torbox"||!ee.configured)return null;let H=!1;for(let Y of C.uris||[]){let Z=Ei(Y);if(Z&&Object.prototype.hasOwnProperty.call(Ze,Z)){if(Ze[Z]===!0)return!0;H=!0}}return H?!1:null},[Ze,ee.provider,ee.configured]),Yo=Math.max(0,Math.min(100,Number(fe?.progress??0)));return(0,S.jsxs)("div",{className:"sedl-purchase-wrapper","data-sedl-appid":t,children:[(0,S.jsxs)("div",{className:`sedl-card ${$e}`,children:[(0,S.jsxs)("div",{className:"sedl-card-header",children:[(0,S.jsx)("h1",{className:"sedl-card-title",children:d("card_title",{game:e})}),(0,S.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[le&&(0,S.jsx)("button",{type:"button",className:"sedl-update-pill",title:d("upd_available_title",{version:le}),onClick:()=>{Ce("sources"),Be(!0)},children:d("upd_badge_pill",{version:le})}),!r&&O&&(0,S.jsxs)("div",{className:"sedl-kind-switcher",role:"tablist","aria-label":"Download type",children:[(0,S.jsxs)("button",{type:"button",role:"tab","aria-selected":l==="direct",className:`sedl-kind-pill${l==="direct"?" sedl-kind-active":""}`,onClick:()=>D("direct"),children:[(0,S.jsx)("span",{children:d("tab_direct")}),(0,S.jsx)("span",{className:"sedl-kind-count",children:Rt.length})]}),(0,S.jsxs)("button",{type:"button",role:"tab","aria-selected":l==="torrents",className:`sedl-kind-pill${l==="torrents"?" sedl-kind-active":""}`,onClick:()=>D("torrents"),children:[(0,S.jsx)("span",{children:d("tab_torrents")}),(0,S.jsx)("span",{className:"sedl-kind-count",children:I.length})]})]})]})]}),ie&&he.length>1&&(0,S.jsxs)("div",{className:"sedl-link-picker-row",children:[(0,S.jsx)("label",{className:"sedl-link-picker-label",htmlFor:`sedl-link-select-${t}`,children:d("choose_link",{count:he.length})}),(0,S.jsxs)("select",{id:`sedl-link-select-${t}`,className:"sedl-link-select",value:m,title:m==="all"?d("all_links",{count:he.length}):he[Number.parseInt(m,10)||0]||"",onChange:C=>{y(C.target.value),G({kind:"idle",text:""})},children:[he.map((C,H)=>{let Y=jf(C,H),Z=l==="torrents"?Ei(C):null,j=Z&&Object.prototype.hasOwnProperty.call(Ze,Z)?Ze[Z]:null,qe=j===!0?` \xB7 ${d("badge_cached")}`:j===!1?` \xB7 ${d("badge_uncached")}`:"";return(0,S.jsxs)("option",{value:String(H),title:Y.detail,children:[Y.label,qe]},`${H}-${C.slice(0,32)}`)}),!ft&&(0,S.jsx)("option",{value:"all",children:d("all_links",{count:he.length})})]})]}),N==="aria2"&&!r&&O&&(0,S.jsxs)("div",{className:"sedl-link-picker-row",children:[(0,S.jsx)("label",{className:"sedl-link-picker-label",htmlFor:`sedl-dir-select-${t}`,children:d("save_to")}),(0,S.jsx)("select",{id:`sedl-dir-select-${t}`,className:"sedl-link-select",value:M,title:M||d("save_to"),onChange:C=>void Mi(C.target.value),children:(L.length>0?L:M?[M]:[]).map(C=>(0,S.jsx)("option",{value:C,children:C},C))}),(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn",disabled:B,title:d("browse"),onClick:Ai,children:B?d("browsing"):d("browse")})]}),te&&(0,S.jsxs)("div",{className:"sedl-debrid-tracker",children:[(0,S.jsxs)("div",{className:"sedl-tracker-top",children:[(0,S.jsxs)("div",{className:"sedl-tracker-title",children:[(0,S.jsx)("span",{className:"sedl-badge sedl-badge-found",children:fe?.provider_label||lr(te.provider)}),(0,S.jsx)("span",{className:"sedl-tracker-name",title:fe?.name||te.title,children:fe?.name||te.title||`Job #${te.job_id}`})]}),(0,S.jsxs)("div",{className:"sedl-tracker-actions",children:[fe?.ready&&(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn sedl-tracker-btn-ready",disabled:qt,onClick:()=>ae(te,fe.file_count),children:qt?te.provider==="torbox"&&(fe.file_count??0)>1?d("tracker_zipping"):d("btn_sending"):te.provider==="torbox"&&(fe.file_count??0)>1?d("tracker_zip_download",{count:fe.file_count??0}):d("tracker_download_via",{target:N==="aria2"?d("btn_aria2_queue"):X})}),(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn",title:d("tracker_refresh_tip"),onClick:be,children:"\u21BB"}),(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn",title:d("tracker_dismiss_tip"),onClick:Fe,children:"\xD7"})]})]}),(0,S.jsx)("div",{className:"sedl-progress-track",children:(0,S.jsx)("div",{className:"sedl-progress-fill",style:{width:`${Yo}%`}})}),(0,S.jsxs)("div",{className:"sedl-tracker-stats",children:[(0,S.jsxs)("span",{children:[d("status_label")," ",(0,S.jsx)("strong",{children:fe?.error?`Error: ${fe.error}`:fe?.status||d("status_checking")})," \xB7 ",Yo.toFixed(1),"%"]}),(0,S.jsxs)("span",{children:[fe?.ready?d("status_ready_direct"):`${Vf(fe?.speed_bps)} \xB7 ${d("status_seeders",{count:fe?.seeders??0})}`,fe?.size_bytes?` \xB7 ${hd(fe.size_bytes)}`:""]})]})]}),(0,S.jsxs)("div",{className:"sedl-card-footer-left",children:[(0,S.jsx)(D0,{}),xt.text?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("span",{className:`sedl-status-text${xt.kind==="success"?" sedl-status-success":xt.kind==="error"?" sedl-status-error":""}`,children:xt.text}),xt.kind==="error"&&(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Ce(l==="torrents"?"debrid":"manager"),Be(!0)},children:d("configure_settings")})]}):!r&&!O?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("span",{className:"sedl-status-text",children:d("no_external_sources")}),(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Ce("sources"),Be(!0)},children:d("open_plugin_settings")})]}):!r&&l==="torrents"?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("span",{className:"sedl-status-text",children:[I.length===1?d("torrent_option_one",{count:1}):d("torrent_option_many",{count:I.length})," \xB7 ",ee.configured?`${Pe}`:X]}),(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Ce("debrid"),Be(!0)},children:ee.configured?d("debrid_settings"):d("setup_debrid")})]}):!r&&O?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("span",{className:"sedl-status-text",children:[Rt.length===1?d("direct_option_one",{count:1}):d("direct_option_many",{count:Rt.length})," ","\xB7 ",N==="aria2"?d("btn_aria2_queue"):X]}),(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Ce("sources"),Be(!0)},children:d("plugin_settings")})]}):null]}),(0,S.jsxs)("div",{className:"sedl-action-bar",children:[(0,S.jsxs)("div",{className:"sedl-dropdown-anchor",ref:zt,children:[(0,S.jsxs)("button",{type:"button",className:"sedl-dropdown-trigger",disabled:r||!F,"aria-haspopup":"listbox","aria-expanded":b,title:ie?ie.title:Qr,onClick:()=>w(C=>!C),children:[(0,S.jsx)("span",{className:"sedl-dropdown-label",children:Qr}),(0,S.jsx)("span",{className:"sedl-dropdown-caret","aria-hidden":"true",children:"\u25BE"})]}),b&&F&&(0,S.jsx)("div",{className:"sedl-dropdown-menu",role:"listbox","aria-label":l==="torrents"?"External torrent sources":"External download sources",children:Ne.map((C,H)=>{let Y=md(C),Z=c===H,j=l==="torrents"?Qo(C):null;return(0,S.jsxs)("button",{type:"button",role:"option","aria-selected":Z,title:`${C.source_name} \u2014 ${C.title}`,className:`sedl-dropdown-option${Z?" sedl-selected":""}`,onClick:()=>{h(H),y("0"),w(!1),G({kind:"idle",text:""})},children:[(0,S.jsxs)("span",{className:"sedl-option-primary",children:[(0,S.jsx)("span",{children:Y.headline}),(0,S.jsxs)("span",{className:"sedl-option-badges",children:[j===!0?(0,S.jsx)("span",{className:"sedl-cache-pill sedl-cache-pill-cached",children:d("badge_cached")}):j===!1?(0,S.jsx)("span",{className:"sedl-cache-pill sedl-cache-pill-uncached",children:d("badge_uncached")}):null,l==="torrents"?(0,S.jsx)("span",{className:"sedl-option-links-badge",children:d("badge_torrent")}):C.uris.length>1?(0,S.jsx)("span",{className:"sedl-option-links-badge",children:Y.meta}):null]})]}),(0,S.jsx)("span",{className:"sedl-option-secondary",children:Y.releaseTitle})]},`${l}-${C.source_id}-${H}`)})})]}),(0,S.jsx)("button",{type:"button",className:"sedl-download-btn",disabled:r||!ie||v,onClick:()=>De(),children:Fn}),(0,S.jsx)("button",{type:"button",className:"sedl-secondary-action-btn",disabled:r||!ie||v,title:we,"aria-label":we,onClick:()=>De(mt),children:mt==="aria2"?(0,S.jsx)(M0,{}):(0,S.jsx)(A0,{})})]})]}),fn&&(0,S.jsx)("div",{className:"sedl-modal-backdrop",role:"dialog","aria-modal":"true","aria-label":"Steam External DL Settings",onClick:C=>{C.target===C.currentTarget&&Be(!1)},children:(0,S.jsx)("div",{className:"sedl-modal-container",children:(0,S.jsx)(wd,{initialTab:pt,onClose:()=>Be(!1),onConfigChanged:C=>{C&&($(C),f(Kr(C,document))),oe()}})})})]})},Ko=null,Ti=null,dr=null,xd=!1;function Xf(e=window.location){let t=(e.hostname||"").toLowerCase(),n=(e.pathname||"").match(N0);return!n||t&&!t.includes("steampowered.com")&&t!=="localhost"&&t!=="127.0.0.1"?null:n[1]}function P0(e=document){let n=(e.querySelector(".apphub_AppName")||e.querySelector("#appHubAppName"))?.textContent?.trim();return n||(e.title||"").replace(/\s+on\s+Steam\s*$/i,"").trim()||"This Game"}function Cd(e=document){let t=e.querySelector("img.game_header_image_full")||e.querySelector(".game_header_image_ctn img"),n=t?.currentSrc||t?.src||"";if(n&&/^https?:\/\//i.test(n))return n;let r=e.querySelector('meta[property="og:image"]')?.content||"";return r&&/^https?:\/\//i.test(r)?r:""}function Ed(){if(Ko){try{Ko.unmount()}catch{}Ko=null}let e=document.getElementById(Sd);e&&e.parentNode&&e.parentNode.removeChild(e),Ti=null}function Zf(){if(typeof document>"u"||typeof window>"u")return;let e=Xf(window.location);if(!e){Ti!==null&&Ed();return}let t=document.getElementById("game_area_purchase");if(!t||document.readyState==="loading"&&!document.querySelector(".apphub_AppName"))return;let n=document.getElementById(Sd);if(n&&Ti===e&&t.contains(n))return;Ed(),sr(document);let r=P0(document),o=Cd(document),a=document.createElement("div");a.id=Sd;let i=t.querySelectorAll(":scope > .game_area_purchase_game_wrapper, :scope > .game_area_purchase_game");i.length>0?i[i.length-1].insertAdjacentElement("afterend",a):t.appendChild(a),Ko=(0,Jf.createRoot)(a),Ti=e,Ko.render((0,S.jsx)(L0,{gameTitle:r,appId:e,headerImageUrl:o}))}function em(){if(typeof window>"u"||typeof document>"u")return()=>{};if(xd)return Zf(),()=>{};xd=!0;let e=!1,t=()=>{e||(e=!0,window.requestAnimationFrame(()=>{e=!1,Zf()}))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t(),dr=new MutationObserver(t),document.body?dr.observe(document.body,{childList:!0,subtree:!0}):document.addEventListener("DOMContentLoaded",()=>{document.body&&dr&&dr.observe(document.body,{childList:!0,subtree:!0})},{once:!0});let n=window.history.pushState,r=window.history.replaceState;return window.history.pushState=function(...o){let a=n.apply(this,o);return t(),a},window.history.replaceState=function(...o){let a=r.apply(this,o);return t(),a},window.addEventListener("popstate",t),()=>{xd=!1,window.removeEventListener("popstate",t),window.history.pushState=n,window.history.replaceState=r,dr&&(dr.disconnect(),dr=null),Ed()}}typeof window<"u"&&(Xf(window.location)!==null&&em(),(window.location.hostname||"").toLowerCase().includes("steampowered.com")&&cd());var z0=typeof void 0=="function"?(void 0)("get_fdm_downloads"):async()=>"[]",R0=typeof void 0=="function"?(void 0)("aria2_get_downloads"):async()=>"[]",I0=typeof void 0=="function"?(void 0)("aria2_pause"):async()=>'{"ok":false}',B0=typeof void 0=="function"?(void 0)("aria2_resume"):async()=>'{"ok":false}',$0=typeof void 0=="function"?(void 0)("aria2_remove"):async()=>'{"ok":false}',F0=typeof void 0=="function"?(void 0)("aria2_retry"):async()=>'{"ok":false}',O0=typeof void 0=="function"?(void 0)("open_download_folder"):async()=>'{"ok":false}',Tv=typeof void 0=="function"?(void 0)("check_plugin_update"):async()=>'{"ok":false}',H0=typeof void 0=="function"?(void 0)("install_plugin_update"):async()=>'{"ok":false}',U0=typeof void 0=="function"?(void 0)("open_url_in_browser"):async()=>'{"ok":false}',kd=()=>{sr(document);let e=em(),t=cd(),n=Cf(()=>z0()),r=bf({getDownloads:()=>R0(),pause:l=>I0({payload:JSON.stringify({gid:l})}),resume:l=>B0({payload:JSON.stringify({gid:l})}),remove:l=>$0({payload:JSON.stringify({gid:l})}),retry:l=>F0({payload:JSON.stringify({gid:l})}),openFolder:l=>O0({payload:JSON.stringify({dir:l})})}),o=Of({checkUpdate:l=>Gr(void 0,!!l),installUpdate:l=>H0({payload:JSON.stringify(l?{download_url:l}:{})}),openUrl:l=>U0({payload:JSON.stringify({url:l,mode:"external_browser"})})}),a=()=>{o(),r(),n(),t(),e()};return{title:"Steam External DL",titleView:(0,S.jsx)("div",{children:"Steam External DL"}),icon:(0,S.jsx)(T0,{}),content:(0,S.jsx)(wd,{}),onDismount:a,onUnload:a}},Nd;try{Nd=typeof ed=="function"?ed(kd):kd}catch{Nd=kd}var Mv=Nd;})();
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
