"use strict";(()=>{var Jf=Object.create;var xd=Object.defineProperty;var Xf=Object.getOwnPropertyDescriptor;var em=Object.getOwnPropertyNames;var tm=Object.getPrototypeOf,nm=Object.prototype.hasOwnProperty;var Xt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var rm=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of em(t))!nm.call(e,o)&&o!==n&&xd(e,o,{get:()=>t[o],enumerable:!(r=Xf(t,o))||r.enumerable});return e};var Hn=(e,t,n)=>(n=e!=null?Jf(tm(e)):{},rm(t||!e||!e.__esModule?xd(n,"default",{value:e,enumerable:!0}):n,e));var zd=Xt(Q=>{"use strict";var Kr=Symbol.for("react.element"),om=Symbol.for("react.portal"),am=Symbol.for("react.fragment"),im=Symbol.for("react.strict_mode"),lm=Symbol.for("react.profiler"),sm=Symbol.for("react.provider"),dm=Symbol.for("react.context"),um=Symbol.for("react.forward_ref"),cm=Symbol.for("react.suspense"),pm=Symbol.for("react.memo"),fm=Symbol.for("react.lazy"),kd=Symbol.iterator;function mm(e){return e===null||typeof e!="object"?null:(e=kd&&e[kd]||e["@@iterator"],typeof e=="function"?e:null)}var Ed={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Nd=Object.assign,Dd={};function cr(e,t,n){this.props=e,this.context=t,this.refs=Dd,this.updater=n||Ed}cr.prototype.isReactComponent={};cr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};cr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Md(){}Md.prototype=cr.prototype;function Li(e,t,n){this.props=e,this.context=t,this.refs=Dd,this.updater=n||Ed}var Pi=Li.prototype=new Md;Pi.constructor=Li;Nd(Pi,cr.prototype);Pi.isPureReactComponent=!0;var Sd=Array.isArray,Td=Object.prototype.hasOwnProperty,Ai={current:null},Ld={key:!0,ref:!0,__self:!0,__source:!0};function Pd(e,t,n){var r,o={},a=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(a=""+t.key),t)Td.call(t,r)&&!Ld.hasOwnProperty(r)&&(o[r]=t[r]);var l=arguments.length-2;if(l===1)o.children=n;else if(1<l){for(var s=Array(l),p=0;p<l;p++)s[p]=arguments[p+2];o.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)o[r]===void 0&&(o[r]=l[r]);return{$$typeof:Kr,type:e,key:a,ref:i,props:o,_owner:Ai.current}}function gm(e,t){return{$$typeof:Kr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function zi(e){return typeof e=="object"&&e!==null&&e.$$typeof===Kr}function hm(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Cd=/\/+/g;function Ti(e,t){return typeof e=="object"&&e!==null&&e.key!=null?hm(""+e.key):t.toString(36)}function Go(e,t,n,r,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Kr:case om:i=!0}}if(i)return i=e,o=o(i),e=r===""?"."+Ti(i,0):r,Sd(o)?(n="",e!=null&&(n=e.replace(Cd,"$&/")+"/"),Go(o,t,n,"",function(p){return p})):o!=null&&(zi(o)&&(o=gm(o,n+(!o.key||i&&i.key===o.key?"":(""+o.key).replace(Cd,"$&/")+"/")+e)),t.push(o)),1;if(i=0,r=r===""?".":r+":",Sd(e))for(var l=0;l<e.length;l++){a=e[l];var s=r+Ti(a,l);i+=Go(a,t,n,s,o)}else if(s=mm(e),typeof s=="function")for(e=s.call(e),l=0;!(a=e.next()).done;)a=a.value,s=r+Ti(a,l++),i+=Go(a,t,n,s,o);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Ko(e,t,n){if(e==null)return e;var r=[],o=0;return Go(e,r,"","",function(a){return t.call(n,a,o++)}),r}function vm(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var et={current:null},Qo={transition:null},ym={ReactCurrentDispatcher:et,ReactCurrentBatchConfig:Qo,ReactCurrentOwner:Ai};function Ad(){throw Error("act(...) is not supported in production builds of React.")}Q.Children={map:Ko,forEach:function(e,t,n){Ko(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ko(e,function(){t++}),t},toArray:function(e){return Ko(e,function(t){return t})||[]},only:function(e){if(!zi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Q.Component=cr;Q.Fragment=am;Q.Profiler=lm;Q.PureComponent=Li;Q.StrictMode=im;Q.Suspense=cm;Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ym;Q.act=Ad;Q.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Nd({},e.props),o=e.key,a=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,i=Ai.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)Td.call(t,s)&&!Ld.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var p=0;p<s;p++)l[p]=arguments[p+2];r.children=l}return{$$typeof:Kr,type:e.type,key:o,ref:a,props:r,_owner:i}};Q.createContext=function(e){return e={$$typeof:dm,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:sm,_context:e},e.Consumer=e};Q.createElement=Pd;Q.createFactory=function(e){var t=Pd.bind(null,e);return t.type=e,t};Q.createRef=function(){return{current:null}};Q.forwardRef=function(e){return{$$typeof:um,render:e}};Q.isValidElement=zi;Q.lazy=function(e){return{$$typeof:fm,_payload:{_status:-1,_result:e},_init:vm}};Q.memo=function(e,t){return{$$typeof:pm,type:e,compare:t===void 0?null:t}};Q.startTransition=function(e){var t=Qo.transition;Qo.transition={};try{e()}finally{Qo.transition=t}};Q.unstable_act=Ad;Q.useCallback=function(e,t){return et.current.useCallback(e,t)};Q.useContext=function(e){return et.current.useContext(e)};Q.useDebugValue=function(){};Q.useDeferredValue=function(e){return et.current.useDeferredValue(e)};Q.useEffect=function(e,t){return et.current.useEffect(e,t)};Q.useId=function(){return et.current.useId()};Q.useImperativeHandle=function(e,t,n){return et.current.useImperativeHandle(e,t,n)};Q.useInsertionEffect=function(e,t){return et.current.useInsertionEffect(e,t)};Q.useLayoutEffect=function(e,t){return et.current.useLayoutEffect(e,t)};Q.useMemo=function(e,t){return et.current.useMemo(e,t)};Q.useReducer=function(e,t,n){return et.current.useReducer(e,t,n)};Q.useRef=function(e){return et.current.useRef(e)};Q.useState=function(e){return et.current.useState(e)};Q.useSyncExternalStore=function(e,t,n){return et.current.useSyncExternalStore(e,t,n)};Q.useTransition=function(){return et.current.useTransition()};Q.version="18.3.1"});var Gr=Xt((I0,Rd)=>{"use strict";Rd.exports=zd()});var qd=Xt(se=>{"use strict";function $i(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<Yo(o,t))e[r]=t,e[n]=o,n=r;else break e}}function Bt(e){return e.length===0?null:e[0]}function Jo(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,a=o>>>1;r<a;){var i=2*(r+1)-1,l=e[i],s=i+1,p=e[s];if(0>Yo(l,n))s<o&&0>Yo(p,l)?(e[r]=p,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<o&&0>Yo(p,n))e[r]=p,e[s]=n,r=s;else break e}}return t}function Yo(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Bd=performance,se.unstable_now=function(){return Bd.now()}):(Ri=Date,Id=Ri.now(),se.unstable_now=function(){return Ri.now()-Id});var Bd,Ri,Id,Wt=[],gn=[],_m=1,kt=null,We=3,Xo=!1,Un=!1,Yr=!1,Od=typeof setTimeout=="function"?setTimeout:null,Hd=typeof clearTimeout=="function"?clearTimeout:null,$d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Fi(e){for(var t=Bt(gn);t!==null;){if(t.callback===null)Jo(gn);else if(t.startTime<=e)Jo(gn),t.sortIndex=t.expirationTime,$i(Wt,t);else break;t=Bt(gn)}}function Oi(e){if(Yr=!1,Fi(e),!Un)if(Bt(Wt)!==null)Un=!0,Ui(Hi);else{var t=Bt(gn);t!==null&&ji(Oi,t.startTime-e)}}function Hi(e,t){Un=!1,Yr&&(Yr=!1,Hd(Zr),Zr=-1),Xo=!0;var n=We;try{for(Fi(t),kt=Bt(Wt);kt!==null&&(!(kt.expirationTime>t)||e&&!Vd());){var r=kt.callback;if(typeof r=="function"){kt.callback=null,We=kt.priorityLevel;var o=r(kt.expirationTime<=t);t=se.unstable_now(),typeof o=="function"?kt.callback=o:kt===Bt(Wt)&&Jo(Wt),Fi(t)}else Jo(Wt);kt=Bt(Wt)}if(kt!==null)var a=!0;else{var i=Bt(gn);i!==null&&ji(Oi,i.startTime-t),a=!1}return a}finally{kt=null,We=n,Xo=!1}}var ea=!1,Zo=null,Zr=-1,Ud=5,jd=-1;function Vd(){return!(se.unstable_now()-jd<Ud)}function Bi(){if(Zo!==null){var e=se.unstable_now();jd=e;var t=!0;try{t=Zo(!0,e)}finally{t?Qr():(ea=!1,Zo=null)}}else ea=!1}var Qr;typeof $d=="function"?Qr=function(){$d(Bi)}:typeof MessageChannel<"u"?(Ii=new MessageChannel,Fd=Ii.port2,Ii.port1.onmessage=Bi,Qr=function(){Fd.postMessage(null)}):Qr=function(){Od(Bi,0)};var Ii,Fd;function Ui(e){Zo=e,ea||(ea=!0,Qr())}function ji(e,t){Zr=Od(function(){e(se.unstable_now())},t)}se.unstable_IdlePriority=5;se.unstable_ImmediatePriority=1;se.unstable_LowPriority=4;se.unstable_NormalPriority=3;se.unstable_Profiling=null;se.unstable_UserBlockingPriority=2;se.unstable_cancelCallback=function(e){e.callback=null};se.unstable_continueExecution=function(){Un||Xo||(Un=!0,Ui(Hi))};se.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ud=0<e?Math.floor(1e3/e):5};se.unstable_getCurrentPriorityLevel=function(){return We};se.unstable_getFirstCallbackNode=function(){return Bt(Wt)};se.unstable_next=function(e){switch(We){case 1:case 2:case 3:var t=3;break;default:t=We}var n=We;We=t;try{return e()}finally{We=n}};se.unstable_pauseExecution=function(){};se.unstable_requestPaint=function(){};se.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=We;We=e;try{return t()}finally{We=n}};se.unstable_scheduleCallback=function(e,t,n){var r=se.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:_m++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,$i(gn,e),Bt(Wt)===null&&e===Bt(gn)&&(Yr?(Hd(Zr),Zr=-1):Yr=!0,ji(Oi,n-r))):(e.sortIndex=o,$i(Wt,e),Un||Xo||(Un=!0,Ui(Hi))),e};se.unstable_shouldYield=Vd;se.unstable_wrapCallback=function(e){var t=We;return function(){var n=We;We=t;try{return e.apply(this,arguments)}finally{We=n}}}});var Kd=Xt((F0,Wd)=>{"use strict";Wd.exports=qd()});var Zp=Xt(bt=>{"use strict";var bm=Gr(),yt=Kd();function E(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ec=new Set,bo={};function tr(e,t){Pr(e,t),Pr(e+"Capture",t)}function Pr(e,t){for(bo[e]=t,e=0;e<t.length;e++)ec.add(t[e])}var an=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pl=Object.prototype.hasOwnProperty,wm=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Gd={},Qd={};function xm(e){return pl.call(Qd,e)?!0:pl.call(Gd,e)?!1:wm.test(e)?Qd[e]=!0:(Gd[e]=!0,!1)}function km(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Sm(e,t,n,r){if(t===null||typeof t>"u"||km(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function rt(e,t,n,r,o,a,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=i}var Ue={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ue[e]=new rt(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ue[t]=new rt(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ue[e]=new rt(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ue[e]=new rt(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ue[e]=new rt(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ue[e]=new rt(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ue[e]=new rt(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ue[e]=new rt(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ue[e]=new rt(e,5,!1,e.toLowerCase(),null,!1,!1)});var os=/[\-:]([a-z])/g;function as(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(os,as);Ue[t]=new rt(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(os,as);Ue[t]=new rt(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(os,as);Ue[t]=new rt(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ue[e]=new rt(e,1,!1,e.toLowerCase(),null,!1,!1)});Ue.xlinkHref=new rt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ue[e]=new rt(e,1,!1,e.toLowerCase(),null,!0,!0)});function is(e,t,n,r){var o=Ue.hasOwnProperty(t)?Ue[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Sm(t,n,o,r)&&(n=null),r||o===null?xm(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var un=bm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ta=Symbol.for("react.element"),mr=Symbol.for("react.portal"),gr=Symbol.for("react.fragment"),ls=Symbol.for("react.strict_mode"),fl=Symbol.for("react.profiler"),tc=Symbol.for("react.provider"),nc=Symbol.for("react.context"),ss=Symbol.for("react.forward_ref"),ml=Symbol.for("react.suspense"),gl=Symbol.for("react.suspense_list"),ds=Symbol.for("react.memo"),vn=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var rc=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Yd=Symbol.iterator;function Jr(e){return e===null||typeof e!="object"?null:(e=Yd&&e[Yd]||e["@@iterator"],typeof e=="function"?e:null)}var _e=Object.assign,Vi;function io(e){if(Vi===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Vi=t&&t[1]||""}return`
`+Vi+e}var qi=!1;function Wi(e,t){if(!e||qi)return"";qi=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var r=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){r=p}e.call(t.prototype)}else{try{throw Error()}catch(p){r=p}e()}}catch(p){if(p&&r&&typeof p.stack=="string"){for(var o=p.stack.split(`
`),a=r.stack.split(`
`),i=o.length-1,l=a.length-1;1<=i&&0<=l&&o[i]!==a[l];)l--;for(;1<=i&&0<=l;i--,l--)if(o[i]!==a[l]){if(i!==1||l!==1)do if(i--,l--,0>l||o[i]!==a[l]){var s=`
`+o[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=l);break}}}finally{qi=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?io(e):""}function Cm(e){switch(e.tag){case 5:return io(e.type);case 16:return io("Lazy");case 13:return io("Suspense");case 19:return io("SuspenseList");case 0:case 2:case 15:return e=Wi(e.type,!1),e;case 11:return e=Wi(e.type.render,!1),e;case 1:return e=Wi(e.type,!0),e;default:return""}}function hl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case gr:return"Fragment";case mr:return"Portal";case fl:return"Profiler";case ls:return"StrictMode";case ml:return"Suspense";case gl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case nc:return(e.displayName||"Context")+".Consumer";case tc:return(e._context.displayName||"Context")+".Provider";case ss:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ds:return t=e.displayName||null,t!==null?t:hl(e.type)||"Memo";case vn:t=e._payload,e=e._init;try{return hl(e(t))}catch{}}return null}function Em(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return hl(t);case 8:return t===ls?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Ln(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function oc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Nm(e){var t=oc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function na(e){e._valueTracker||(e._valueTracker=Nm(e))}function ac(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=oc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ta(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function vl(e,t){var n=t.checked;return _e({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Zd(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Ln(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ic(e,t){t=t.checked,t!=null&&is(e,"checked",t,!1)}function yl(e,t){ic(e,t);var n=Ln(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?_l(e,t.type,n):t.hasOwnProperty("defaultValue")&&_l(e,t.type,Ln(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Jd(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function _l(e,t,n){(t!=="number"||Ta(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var lo=Array.isArray;function Er(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Ln(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function bl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(E(91));return _e({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Xd(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(E(92));if(lo(n)){if(1<n.length)throw Error(E(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Ln(n)}}function lc(e,t){var n=Ln(t.value),r=Ln(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function eu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function sc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function wl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?sc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ra,dc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ra=ra||document.createElement("div"),ra.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ra.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function wo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var co={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Dm=["Webkit","ms","Moz","O"];Object.keys(co).forEach(function(e){Dm.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),co[t]=co[e]})});function uc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||co.hasOwnProperty(e)&&co[e]?(""+t).trim():t+"px"}function cc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=uc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Mm=_e({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xl(e,t){if(t){if(Mm[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(E(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(E(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(E(61))}if(t.style!=null&&typeof t.style!="object")throw Error(E(62))}}function kl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sl=null;function us(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Cl=null,Nr=null,Dr=null;function tu(e){if(e=Fo(e)){if(typeof Cl!="function")throw Error(E(280));var t=e.stateNode;t&&(t=oi(t),Cl(e.stateNode,e.type,t))}}function pc(e){Nr?Dr?Dr.push(e):Dr=[e]:Nr=e}function fc(){if(Nr){var e=Nr,t=Dr;if(Dr=Nr=null,tu(e),t)for(e=0;e<t.length;e++)tu(t[e])}}function mc(e,t){return e(t)}function gc(){}var Ki=!1;function hc(e,t,n){if(Ki)return e(t,n);Ki=!0;try{return mc(e,t,n)}finally{Ki=!1,(Nr!==null||Dr!==null)&&(gc(),fc())}}function xo(e,t){var n=e.stateNode;if(n===null)return null;var r=oi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(E(231,t,typeof n));return n}var El=!1;if(an)try{pr={},Object.defineProperty(pr,"passive",{get:function(){El=!0}}),window.addEventListener("test",pr,pr),window.removeEventListener("test",pr,pr)}catch{El=!1}var pr;function Tm(e,t,n,r,o,a,i,l,s){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(h){this.onError(h)}}var po=!1,La=null,Pa=!1,Nl=null,Lm={onError:function(e){po=!0,La=e}};function Pm(e,t,n,r,o,a,i,l,s){po=!1,La=null,Tm.apply(Lm,arguments)}function Am(e,t,n,r,o,a,i,l,s){if(Pm.apply(this,arguments),po){if(po){var p=La;po=!1,La=null}else throw Error(E(198));Pa||(Pa=!0,Nl=p)}}function nr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function vc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function nu(e){if(nr(e)!==e)throw Error(E(188))}function zm(e){var t=e.alternate;if(!t){if(t=nr(e),t===null)throw Error(E(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return nu(o),e;if(a===r)return nu(o),t;a=a.sibling}throw Error(E(188))}if(n.return!==r.return)n=o,r=a;else{for(var i=!1,l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i){for(l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i)throw Error(E(189))}}if(n.alternate!==r)throw Error(E(190))}if(n.tag!==3)throw Error(E(188));return n.stateNode.current===n?e:t}function yc(e){return e=zm(e),e!==null?_c(e):null}function _c(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=_c(e);if(t!==null)return t;e=e.sibling}return null}var bc=yt.unstable_scheduleCallback,ru=yt.unstable_cancelCallback,Rm=yt.unstable_shouldYield,Bm=yt.unstable_requestPaint,ke=yt.unstable_now,Im=yt.unstable_getCurrentPriorityLevel,cs=yt.unstable_ImmediatePriority,wc=yt.unstable_UserBlockingPriority,Aa=yt.unstable_NormalPriority,$m=yt.unstable_LowPriority,xc=yt.unstable_IdlePriority,ei=null,Yt=null;function Fm(e){if(Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot(ei,e,void 0,(e.current.flags&128)===128)}catch{}}var Ht=Math.clz32?Math.clz32:Um,Om=Math.log,Hm=Math.LN2;function Um(e){return e>>>=0,e===0?32:31-(Om(e)/Hm|0)|0}var oa=64,aa=4194304;function so(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function za(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~o;l!==0?r=so(l):(a&=i,a!==0&&(r=so(a)))}else i=n&~o,i!==0?r=so(i):a!==0&&(r=so(a));if(r===0)return 0;if(t!==0&&t!==r&&!(t&o)&&(o=r&-r,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ht(t),o=1<<n,r|=e[n],t&=~o;return r}function jm(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vm(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-Ht(a),l=1<<i,s=o[i];s===-1?(!(l&n)||l&r)&&(o[i]=jm(l,t)):s<=t&&(e.expiredLanes|=l),a&=~l}}function Dl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function kc(){var e=oa;return oa<<=1,!(oa&4194240)&&(oa=64),e}function Gi(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Io(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ht(t),e[t]=n}function qm(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Ht(n),a=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~a}}function ps(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ht(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var re=0;function Sc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Cc,fs,Ec,Nc,Dc,Ml=!1,ia=[],kn=null,Sn=null,Cn=null,ko=new Map,So=new Map,_n=[],Wm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ou(e,t){switch(e){case"focusin":case"focusout":kn=null;break;case"dragenter":case"dragleave":Sn=null;break;case"mouseover":case"mouseout":Cn=null;break;case"pointerover":case"pointerout":ko.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(t.pointerId)}}function Xr(e,t,n,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},t!==null&&(t=Fo(t),t!==null&&fs(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Km(e,t,n,r,o){switch(t){case"focusin":return kn=Xr(kn,e,t,n,r,o),!0;case"dragenter":return Sn=Xr(Sn,e,t,n,r,o),!0;case"mouseover":return Cn=Xr(Cn,e,t,n,r,o),!0;case"pointerover":var a=o.pointerId;return ko.set(a,Xr(ko.get(a)||null,e,t,n,r,o)),!0;case"gotpointercapture":return a=o.pointerId,So.set(a,Xr(So.get(a)||null,e,t,n,r,o)),!0}return!1}function Mc(e){var t=qn(e.target);if(t!==null){var n=nr(t);if(n!==null){if(t=n.tag,t===13){if(t=vc(n),t!==null){e.blockedOn=t,Dc(e.priority,function(){Ec(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ba(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Tl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Sl=r,n.target.dispatchEvent(r),Sl=null}else return t=Fo(n),t!==null&&fs(t),e.blockedOn=n,!1;t.shift()}return!0}function au(e,t,n){ba(e)&&n.delete(t)}function Gm(){Ml=!1,kn!==null&&ba(kn)&&(kn=null),Sn!==null&&ba(Sn)&&(Sn=null),Cn!==null&&ba(Cn)&&(Cn=null),ko.forEach(au),So.forEach(au)}function eo(e,t){e.blockedOn===t&&(e.blockedOn=null,Ml||(Ml=!0,yt.unstable_scheduleCallback(yt.unstable_NormalPriority,Gm)))}function Co(e){function t(o){return eo(o,e)}if(0<ia.length){eo(ia[0],e);for(var n=1;n<ia.length;n++){var r=ia[n];r.blockedOn===e&&(r.blockedOn=null)}}for(kn!==null&&eo(kn,e),Sn!==null&&eo(Sn,e),Cn!==null&&eo(Cn,e),ko.forEach(t),So.forEach(t),n=0;n<_n.length;n++)r=_n[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<_n.length&&(n=_n[0],n.blockedOn===null);)Mc(n),n.blockedOn===null&&_n.shift()}var Mr=un.ReactCurrentBatchConfig,Ra=!0;function Qm(e,t,n,r){var o=re,a=Mr.transition;Mr.transition=null;try{re=1,ms(e,t,n,r)}finally{re=o,Mr.transition=a}}function Ym(e,t,n,r){var o=re,a=Mr.transition;Mr.transition=null;try{re=4,ms(e,t,n,r)}finally{re=o,Mr.transition=a}}function ms(e,t,n,r){if(Ra){var o=Tl(e,t,n,r);if(o===null)tl(e,t,r,Ba,n),ou(e,r);else if(Km(o,e,t,n,r))r.stopPropagation();else if(ou(e,r),t&4&&-1<Wm.indexOf(e)){for(;o!==null;){var a=Fo(o);if(a!==null&&Cc(a),a=Tl(e,t,n,r),a===null&&tl(e,t,r,Ba,n),a===o)break;o=a}o!==null&&r.stopPropagation()}else tl(e,t,r,null,n)}}var Ba=null;function Tl(e,t,n,r){if(Ba=null,e=us(r),e=qn(e),e!==null)if(t=nr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=vc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Ba=e,null}function Tc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Im()){case cs:return 1;case wc:return 4;case Aa:case $m:return 16;case xc:return 536870912;default:return 16}default:return 16}}var wn=null,gs=null,wa=null;function Lc(){if(wa)return wa;var e,t=gs,n=t.length,r,o="value"in wn?wn.value:wn.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[a-r];r++);return wa=o.slice(e,1<r?1-r:void 0)}function xa(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function la(){return!0}function iu(){return!1}function _t(e){function t(n,r,o,a,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?la:iu,this.isPropagationStopped=iu,this}return _e(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=la)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=la)},persist:function(){},isPersistent:la}),t}var Fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hs=_t(Fr),$o=_e({},Fr,{view:0,detail:0}),Zm=_t($o),Qi,Yi,to,ti=_e({},$o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==to&&(to&&e.type==="mousemove"?(Qi=e.screenX-to.screenX,Yi=e.screenY-to.screenY):Yi=Qi=0,to=e),Qi)},movementY:function(e){return"movementY"in e?e.movementY:Yi}}),lu=_t(ti),Jm=_e({},ti,{dataTransfer:0}),Xm=_t(Jm),eg=_e({},$o,{relatedTarget:0}),Zi=_t(eg),tg=_e({},Fr,{animationName:0,elapsedTime:0,pseudoElement:0}),ng=_t(tg),rg=_e({},Fr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),og=_t(rg),ag=_e({},Fr,{data:0}),su=_t(ag),ig={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function dg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=sg[e])?!!t[e]:!1}function vs(){return dg}var ug=_e({},$o,{key:function(e){if(e.key){var t=ig[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=xa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?lg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vs,charCode:function(e){return e.type==="keypress"?xa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cg=_t(ug),pg=_e({},ti,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),du=_t(pg),fg=_e({},$o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vs}),mg=_t(fg),gg=_e({},Fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),hg=_t(gg),vg=_e({},ti,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yg=_t(vg),_g=[9,13,27,32],ys=an&&"CompositionEvent"in window,fo=null;an&&"documentMode"in document&&(fo=document.documentMode);var bg=an&&"TextEvent"in window&&!fo,Pc=an&&(!ys||fo&&8<fo&&11>=fo),uu=" ",cu=!1;function Ac(e,t){switch(e){case"keyup":return _g.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var hr=!1;function wg(e,t){switch(e){case"compositionend":return zc(t);case"keypress":return t.which!==32?null:(cu=!0,uu);case"textInput":return e=t.data,e===uu&&cu?null:e;default:return null}}function xg(e,t){if(hr)return e==="compositionend"||!ys&&Ac(e,t)?(e=Lc(),wa=gs=wn=null,hr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Pc&&t.locale!=="ko"?null:t.data;default:return null}}var kg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!kg[e.type]:t==="textarea"}function Rc(e,t,n,r){pc(r),t=Ia(t,"onChange"),0<t.length&&(n=new hs("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var mo=null,Eo=null;function Sg(e){Wc(e,0)}function ni(e){var t=_r(e);if(ac(t))return e}function Cg(e,t){if(e==="change")return t}var Bc=!1;an&&(an?(da="oninput"in document,da||(Ji=document.createElement("div"),Ji.setAttribute("oninput","return;"),da=typeof Ji.oninput=="function"),sa=da):sa=!1,Bc=sa&&(!document.documentMode||9<document.documentMode));var sa,da,Ji;function fu(){mo&&(mo.detachEvent("onpropertychange",Ic),Eo=mo=null)}function Ic(e){if(e.propertyName==="value"&&ni(Eo)){var t=[];Rc(t,Eo,e,us(e)),hc(Sg,t)}}function Eg(e,t,n){e==="focusin"?(fu(),mo=t,Eo=n,mo.attachEvent("onpropertychange",Ic)):e==="focusout"&&fu()}function Ng(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ni(Eo)}function Dg(e,t){if(e==="click")return ni(t)}function Mg(e,t){if(e==="input"||e==="change")return ni(t)}function Tg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var jt=typeof Object.is=="function"?Object.is:Tg;function No(e,t){if(jt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!pl.call(t,o)||!jt(e[o],t[o]))return!1}return!0}function mu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function gu(e,t){var n=mu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=mu(n)}}function $c(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?$c(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Fc(){for(var e=window,t=Ta();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ta(e.document)}return t}function _s(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Lg(e){var t=Fc(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&$c(n.ownerDocument.documentElement,n)){if(r!==null&&_s(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=gu(n,a);var i=gu(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Pg=an&&"documentMode"in document&&11>=document.documentMode,vr=null,Ll=null,go=null,Pl=!1;function hu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Pl||vr==null||vr!==Ta(r)||(r=vr,"selectionStart"in r&&_s(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),go&&No(go,r)||(go=r,r=Ia(Ll,"onSelect"),0<r.length&&(t=new hs("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=vr)))}function ua(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var yr={animationend:ua("Animation","AnimationEnd"),animationiteration:ua("Animation","AnimationIteration"),animationstart:ua("Animation","AnimationStart"),transitionend:ua("Transition","TransitionEnd")},Xi={},Oc={};an&&(Oc=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function ri(e){if(Xi[e])return Xi[e];if(!yr[e])return e;var t=yr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Oc)return Xi[e]=t[n];return e}var Hc=ri("animationend"),Uc=ri("animationiteration"),jc=ri("animationstart"),Vc=ri("transitionend"),qc=new Map,vu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function An(e,t){qc.set(e,t),tr(t,[e])}for(ca=0;ca<vu.length;ca++)pa=vu[ca],yu=pa.toLowerCase(),_u=pa[0].toUpperCase()+pa.slice(1),An(yu,"on"+_u);var pa,yu,_u,ca;An(Hc,"onAnimationEnd");An(Uc,"onAnimationIteration");An(jc,"onAnimationStart");An("dblclick","onDoubleClick");An("focusin","onFocus");An("focusout","onBlur");An(Vc,"onTransitionEnd");Pr("onMouseEnter",["mouseout","mouseover"]);Pr("onMouseLeave",["mouseout","mouseover"]);Pr("onPointerEnter",["pointerout","pointerover"]);Pr("onPointerLeave",["pointerout","pointerover"]);tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ag=new Set("cancel close invalid load scroll toggle".split(" ").concat(uo));function bu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Am(r,t,void 0,e),e.currentTarget=null}function Wc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,p=l.currentTarget;if(l=l.listener,s!==a&&o.isPropagationStopped())break e;bu(o,l,p),a=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,p=l.currentTarget,l=l.listener,s!==a&&o.isPropagationStopped())break e;bu(o,l,p),a=s}}}if(Pa)throw e=Nl,Pa=!1,Nl=null,e}function ue(e,t){var n=t[Il];n===void 0&&(n=t[Il]=new Set);var r=e+"__bubble";n.has(r)||(Kc(t,e,2,!1),n.add(r))}function el(e,t,n){var r=0;t&&(r|=4),Kc(n,e,r,t)}var fa="_reactListening"+Math.random().toString(36).slice(2);function Do(e){if(!e[fa]){e[fa]=!0,ec.forEach(function(n){n!=="selectionchange"&&(Ag.has(n)||el(n,!1,e),el(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fa]||(t[fa]=!0,el("selectionchange",!1,t))}}function Kc(e,t,n,r){switch(Tc(t)){case 1:var o=Qm;break;case 4:o=Ym;break;default:o=ms}n=o.bind(null,t,n,e),o=void 0,!El||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function tl(e,t,n,r,o){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===o||l.nodeType===8&&l.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===o||s.nodeType===8&&s.parentNode===o))return;i=i.return}for(;l!==null;){if(i=qn(l),i===null)return;if(s=i.tag,s===5||s===6){r=a=i;continue e}l=l.parentNode}}r=r.return}hc(function(){var p=a,h=us(n),m=[];e:{var y=qc.get(e);if(y!==void 0){var x=hs,w=e;switch(e){case"keypress":if(xa(n)===0)break e;case"keydown":case"keyup":x=cg;break;case"focusin":w="focus",x=Zi;break;case"focusout":w="blur",x=Zi;break;case"beforeblur":case"afterblur":x=Zi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=lu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Xm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=mg;break;case Hc:case Uc:case jc:x=ng;break;case Vc:x=hg;break;case"scroll":x=Zm;break;case"wheel":x=yg;break;case"copy":case"cut":case"paste":x=og;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=du}var k=(t&4)!==0,$=!k&&e==="scroll",g=k?y!==null?y+"Capture":null:y;k=[];for(var f=p,v;f!==null;){v=f;var b=v.stateNode;if(v.tag===5&&b!==null&&(v=b,g!==null&&(b=xo(f,g),b!=null&&k.push(Mo(f,b,v)))),$)break;f=f.return}0<k.length&&(y=new x(y,w,null,n,h),m.push({event:y,listeners:k}))}}if(!(t&7)){e:{if(y=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",y&&n!==Sl&&(w=n.relatedTarget||n.fromElement)&&(qn(w)||w[ln]))break e;if((x||y)&&(y=h.window===h?h:(y=h.ownerDocument)?y.defaultView||y.parentWindow:window,x?(w=n.relatedTarget||n.toElement,x=p,w=w?qn(w):null,w!==null&&($=nr(w),w!==$||w.tag!==5&&w.tag!==6)&&(w=null)):(x=null,w=p),x!==w)){if(k=lu,b="onMouseLeave",g="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(k=du,b="onPointerLeave",g="onPointerEnter",f="pointer"),$=x==null?y:_r(x),v=w==null?y:_r(w),y=new k(b,f+"leave",x,n,h),y.target=$,y.relatedTarget=v,b=null,qn(h)===p&&(k=new k(g,f+"enter",w,n,h),k.target=v,k.relatedTarget=$,b=k),$=b,x&&w)t:{for(k=x,g=w,f=0,v=k;v;v=fr(v))f++;for(v=0,b=g;b;b=fr(b))v++;for(;0<f-v;)k=fr(k),f--;for(;0<v-f;)g=fr(g),v--;for(;f--;){if(k===g||g!==null&&k===g.alternate)break t;k=fr(k),g=fr(g)}k=null}else k=null;x!==null&&wu(m,y,x,k,!1),w!==null&&$!==null&&wu(m,$,w,k,!0)}}e:{if(y=p?_r(p):window,x=y.nodeName&&y.nodeName.toLowerCase(),x==="select"||x==="input"&&y.type==="file")var N=Cg;else if(pu(y))if(Bc)N=Mg;else{N=Ng;var L=Eg}else(x=y.nodeName)&&x.toLowerCase()==="input"&&(y.type==="checkbox"||y.type==="radio")&&(N=Dg);if(N&&(N=N(e,p))){Rc(m,N,n,h);break e}L&&L(e,y,p),e==="focusout"&&(L=y._wrapperState)&&L.controlled&&y.type==="number"&&_l(y,"number",y.value)}switch(L=p?_r(p):window,e){case"focusin":(pu(L)||L.contentEditable==="true")&&(vr=L,Ll=p,go=null);break;case"focusout":go=Ll=vr=null;break;case"mousedown":Pl=!0;break;case"contextmenu":case"mouseup":case"dragend":Pl=!1,hu(m,n,h);break;case"selectionchange":if(Pg)break;case"keydown":case"keyup":hu(m,n,h)}var T;if(ys)e:{switch(e){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else hr?Ac(e,n)&&(R="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(Pc&&n.locale!=="ko"&&(hr||R!=="onCompositionStart"?R==="onCompositionEnd"&&hr&&(T=Lc()):(wn=h,gs="value"in wn?wn.value:wn.textContent,hr=!0)),L=Ia(p,R),0<L.length&&(R=new su(R,e,null,n,h),m.push({event:R,listeners:L}),T?R.data=T:(T=zc(n),T!==null&&(R.data=T)))),(T=bg?wg(e,n):xg(e,n))&&(p=Ia(p,"onBeforeInput"),0<p.length&&(h=new su("onBeforeInput","beforeinput",null,n,h),m.push({event:h,listeners:p}),h.data=T))}Wc(m,t)})}function Mo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ia(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=xo(e,n),a!=null&&r.unshift(Mo(e,a,o)),a=xo(e,t),a!=null&&r.push(Mo(e,a,o))),e=e.return}return r}function fr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function wu(e,t,n,r,o){for(var a=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,p=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&p!==null&&(l=p,o?(s=xo(n,a),s!=null&&i.unshift(Mo(n,s,l))):o||(s=xo(n,a),s!=null&&i.push(Mo(n,s,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var zg=/\r\n?/g,Rg=/\u0000|\uFFFD/g;function xu(e){return(typeof e=="string"?e:""+e).replace(zg,`
`).replace(Rg,"")}function ma(e,t,n){if(t=xu(t),xu(e)!==t&&n)throw Error(E(425))}function $a(){}var Al=null,zl=null;function Rl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Bl=typeof setTimeout=="function"?setTimeout:void 0,Bg=typeof clearTimeout=="function"?clearTimeout:void 0,ku=typeof Promise=="function"?Promise:void 0,Ig=typeof queueMicrotask=="function"?queueMicrotask:typeof ku<"u"?function(e){return ku.resolve(null).then(e).catch($g)}:Bl;function $g(e){setTimeout(function(){throw e})}function nl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Co(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Co(t)}function En(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Su(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Or=Math.random().toString(36).slice(2),Qt="__reactFiber$"+Or,To="__reactProps$"+Or,ln="__reactContainer$"+Or,Il="__reactEvents$"+Or,Fg="__reactListeners$"+Or,Og="__reactHandles$"+Or;function qn(e){var t=e[Qt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ln]||n[Qt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Su(e);e!==null;){if(n=e[Qt])return n;e=Su(e)}return t}e=n,n=e.parentNode}return null}function Fo(e){return e=e[Qt]||e[ln],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function _r(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(E(33))}function oi(e){return e[To]||null}var $l=[],br=-1;function zn(e){return{current:e}}function ce(e){0>br||(e.current=$l[br],$l[br]=null,br--)}function de(e,t){br++,$l[br]=e.current,e.current=t}var Pn={},Ye=zn(Pn),st=zn(!1),Yn=Pn;function Ar(e,t){var n=e.type.contextTypes;if(!n)return Pn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in n)o[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function dt(e){return e=e.childContextTypes,e!=null}function Fa(){ce(st),ce(Ye)}function Cu(e,t,n){if(Ye.current!==Pn)throw Error(E(168));de(Ye,t),de(st,n)}function Gc(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(E(108,Em(e)||"Unknown",o));return _e({},n,r)}function Oa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Pn,Yn=Ye.current,de(Ye,e),de(st,st.current),!0}function Eu(e,t,n){var r=e.stateNode;if(!r)throw Error(E(169));n?(e=Gc(e,t,Yn),r.__reactInternalMemoizedMergedChildContext=e,ce(st),ce(Ye),de(Ye,e)):ce(st),de(st,n)}var tn=null,ai=!1,rl=!1;function Qc(e){tn===null?tn=[e]:tn.push(e)}function Hg(e){ai=!0,Qc(e)}function Rn(){if(!rl&&tn!==null){rl=!0;var e=0,t=re;try{var n=tn;for(re=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}tn=null,ai=!1}catch(o){throw tn!==null&&(tn=tn.slice(e+1)),bc(cs,Rn),o}finally{re=t,rl=!1}}return null}var wr=[],xr=0,Ha=null,Ua=0,St=[],Ct=0,Zn=null,nn=1,rn="";function jn(e,t){wr[xr++]=Ua,wr[xr++]=Ha,Ha=e,Ua=t}function Yc(e,t,n){St[Ct++]=nn,St[Ct++]=rn,St[Ct++]=Zn,Zn=e;var r=nn;e=rn;var o=32-Ht(r)-1;r&=~(1<<o),n+=1;var a=32-Ht(t)+o;if(30<a){var i=o-o%5;a=(r&(1<<i)-1).toString(32),r>>=i,o-=i,nn=1<<32-Ht(t)+o|n<<o|r,rn=a+e}else nn=1<<a|n<<o|r,rn=e}function bs(e){e.return!==null&&(jn(e,1),Yc(e,1,0))}function ws(e){for(;e===Ha;)Ha=wr[--xr],wr[xr]=null,Ua=wr[--xr],wr[xr]=null;for(;e===Zn;)Zn=St[--Ct],St[Ct]=null,rn=St[--Ct],St[Ct]=null,nn=St[--Ct],St[Ct]=null}var vt=null,ht=null,me=!1,Ot=null;function Zc(e,t){var n=Et(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Nu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,vt=e,ht=En(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,vt=e,ht=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Zn!==null?{id:nn,overflow:rn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Et(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,vt=e,ht=null,!0):!1;default:return!1}}function Fl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ol(e){if(me){var t=ht;if(t){var n=t;if(!Nu(e,t)){if(Fl(e))throw Error(E(418));t=En(n.nextSibling);var r=vt;t&&Nu(e,t)?Zc(r,n):(e.flags=e.flags&-4097|2,me=!1,vt=e)}}else{if(Fl(e))throw Error(E(418));e.flags=e.flags&-4097|2,me=!1,vt=e}}}function Du(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;vt=e}function ga(e){if(e!==vt)return!1;if(!me)return Du(e),me=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Rl(e.type,e.memoizedProps)),t&&(t=ht)){if(Fl(e))throw Jc(),Error(E(418));for(;t;)Zc(e,t),t=En(t.nextSibling)}if(Du(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ht=En(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ht=null}}else ht=vt?En(e.stateNode.nextSibling):null;return!0}function Jc(){for(var e=ht;e;)e=En(e.nextSibling)}function zr(){ht=vt=null,me=!1}function xs(e){Ot===null?Ot=[e]:Ot.push(e)}var Ug=un.ReactCurrentBatchConfig;function no(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(E(309));var r=n.stateNode}if(!r)throw Error(E(147,e));var o=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(i){var l=o.refs;i===null?delete l[a]:l[a]=i},t._stringRef=a,t)}if(typeof e!="string")throw Error(E(284));if(!n._owner)throw Error(E(290,e))}return e}function ha(e,t){throw e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Mu(e){var t=e._init;return t(e._payload)}function Xc(e){function t(g,f){if(e){var v=g.deletions;v===null?(g.deletions=[f],g.flags|=16):v.push(f)}}function n(g,f){if(!e)return null;for(;f!==null;)t(g,f),f=f.sibling;return null}function r(g,f){for(g=new Map;f!==null;)f.key!==null?g.set(f.key,f):g.set(f.index,f),f=f.sibling;return g}function o(g,f){return g=Tn(g,f),g.index=0,g.sibling=null,g}function a(g,f,v){return g.index=v,e?(v=g.alternate,v!==null?(v=v.index,v<f?(g.flags|=2,f):v):(g.flags|=2,f)):(g.flags|=1048576,f)}function i(g){return e&&g.alternate===null&&(g.flags|=2),g}function l(g,f,v,b){return f===null||f.tag!==6?(f=ul(v,g.mode,b),f.return=g,f):(f=o(f,v),f.return=g,f)}function s(g,f,v,b){var N=v.type;return N===gr?h(g,f,v.props.children,b,v.key):f!==null&&(f.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===vn&&Mu(N)===f.type)?(b=o(f,v.props),b.ref=no(g,f,v),b.return=g,b):(b=Ma(v.type,v.key,v.props,null,g.mode,b),b.ref=no(g,f,v),b.return=g,b)}function p(g,f,v,b){return f===null||f.tag!==4||f.stateNode.containerInfo!==v.containerInfo||f.stateNode.implementation!==v.implementation?(f=cl(v,g.mode,b),f.return=g,f):(f=o(f,v.children||[]),f.return=g,f)}function h(g,f,v,b,N){return f===null||f.tag!==7?(f=Qn(v,g.mode,b,N),f.return=g,f):(f=o(f,v),f.return=g,f)}function m(g,f,v){if(typeof f=="string"&&f!==""||typeof f=="number")return f=ul(""+f,g.mode,v),f.return=g,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case ta:return v=Ma(f.type,f.key,f.props,null,g.mode,v),v.ref=no(g,null,f),v.return=g,v;case mr:return f=cl(f,g.mode,v),f.return=g,f;case vn:var b=f._init;return m(g,b(f._payload),v)}if(lo(f)||Jr(f))return f=Qn(f,g.mode,v,null),f.return=g,f;ha(g,f)}return null}function y(g,f,v,b){var N=f!==null?f.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return N!==null?null:l(g,f,""+v,b);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ta:return v.key===N?s(g,f,v,b):null;case mr:return v.key===N?p(g,f,v,b):null;case vn:return N=v._init,y(g,f,N(v._payload),b)}if(lo(v)||Jr(v))return N!==null?null:h(g,f,v,b,null);ha(g,v)}return null}function x(g,f,v,b,N){if(typeof b=="string"&&b!==""||typeof b=="number")return g=g.get(v)||null,l(f,g,""+b,N);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ta:return g=g.get(b.key===null?v:b.key)||null,s(f,g,b,N);case mr:return g=g.get(b.key===null?v:b.key)||null,p(f,g,b,N);case vn:var L=b._init;return x(g,f,v,L(b._payload),N)}if(lo(b)||Jr(b))return g=g.get(v)||null,h(f,g,b,N,null);ha(f,b)}return null}function w(g,f,v,b){for(var N=null,L=null,T=f,R=f=0,P=null;T!==null&&R<v.length;R++){T.index>R?(P=T,T=null):P=T.sibling;var M=y(g,T,v[R],b);if(M===null){T===null&&(T=P);break}e&&T&&M.alternate===null&&t(g,T),f=a(M,f,R),L===null?N=M:L.sibling=M,L=M,T=P}if(R===v.length)return n(g,T),me&&jn(g,R),N;if(T===null){for(;R<v.length;R++)T=m(g,v[R],b),T!==null&&(f=a(T,f,R),L===null?N=T:L.sibling=T,L=T);return me&&jn(g,R),N}for(T=r(g,T);R<v.length;R++)P=x(T,g,R,v[R],b),P!==null&&(e&&P.alternate!==null&&T.delete(P.key===null?R:P.key),f=a(P,f,R),L===null?N=P:L.sibling=P,L=P);return e&&T.forEach(function(I){return t(g,I)}),me&&jn(g,R),N}function k(g,f,v,b){var N=Jr(v);if(typeof N!="function")throw Error(E(150));if(v=N.call(v),v==null)throw Error(E(151));for(var L=N=null,T=f,R=f=0,P=null,M=v.next();T!==null&&!M.done;R++,M=v.next()){T.index>R?(P=T,T=null):P=T.sibling;var I=y(g,T,M.value,b);if(I===null){T===null&&(T=P);break}e&&T&&I.alternate===null&&t(g,T),f=a(I,f,R),L===null?N=I:L.sibling=I,L=I,T=P}if(M.done)return n(g,T),me&&jn(g,R),N;if(T===null){for(;!M.done;R++,M=v.next())M=m(g,M.value,b),M!==null&&(f=a(M,f,R),L===null?N=M:L.sibling=M,L=M);return me&&jn(g,R),N}for(T=r(g,T);!M.done;R++,M=v.next())M=x(T,g,R,M.value,b),M!==null&&(e&&M.alternate!==null&&T.delete(M.key===null?R:M.key),f=a(M,f,R),L===null?N=M:L.sibling=M,L=M);return e&&T.forEach(function(ne){return t(g,ne)}),me&&jn(g,R),N}function $(g,f,v,b){if(typeof v=="object"&&v!==null&&v.type===gr&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ta:e:{for(var N=v.key,L=f;L!==null;){if(L.key===N){if(N=v.type,N===gr){if(L.tag===7){n(g,L.sibling),f=o(L,v.props.children),f.return=g,g=f;break e}}else if(L.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===vn&&Mu(N)===L.type){n(g,L.sibling),f=o(L,v.props),f.ref=no(g,L,v),f.return=g,g=f;break e}n(g,L);break}else t(g,L);L=L.sibling}v.type===gr?(f=Qn(v.props.children,g.mode,b,v.key),f.return=g,g=f):(b=Ma(v.type,v.key,v.props,null,g.mode,b),b.ref=no(g,f,v),b.return=g,g=b)}return i(g);case mr:e:{for(L=v.key;f!==null;){if(f.key===L)if(f.tag===4&&f.stateNode.containerInfo===v.containerInfo&&f.stateNode.implementation===v.implementation){n(g,f.sibling),f=o(f,v.children||[]),f.return=g,g=f;break e}else{n(g,f);break}else t(g,f);f=f.sibling}f=cl(v,g.mode,b),f.return=g,g=f}return i(g);case vn:return L=v._init,$(g,f,L(v._payload),b)}if(lo(v))return w(g,f,v,b);if(Jr(v))return k(g,f,v,b);ha(g,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,f!==null&&f.tag===6?(n(g,f.sibling),f=o(f,v),f.return=g,g=f):(n(g,f),f=ul(v,g.mode,b),f.return=g,g=f),i(g)):n(g,f)}return $}var Rr=Xc(!0),ep=Xc(!1),ja=zn(null),Va=null,kr=null,ks=null;function Ss(){ks=kr=Va=null}function Cs(e){var t=ja.current;ce(ja),e._currentValue=t}function Hl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Tr(e,t){Va=e,ks=kr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(lt=!0),e.firstContext=null)}function Dt(e){var t=e._currentValue;if(ks!==e)if(e={context:e,memoizedValue:t,next:null},kr===null){if(Va===null)throw Error(E(308));kr=e,Va.dependencies={lanes:0,firstContext:e}}else kr=kr.next=e;return t}var Wn=null;function Es(e){Wn===null?Wn=[e]:Wn.push(e)}function tp(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Es(t)):(n.next=o.next,o.next=n),t.interleaved=n,sn(e,r)}function sn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var yn=!1;function Ns(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function np(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function on(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Nn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,sn(e,n)}return o=r.interleaved,o===null?(t.next=t,Es(r)):(t.next=o.next,o.next=t),r.interleaved=t,sn(e,n)}function ka(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ps(e,n)}}function Tu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?o=a=i:a=a.next=i,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function qa(e,t,n,r){var o=e.updateQueue;yn=!1;var a=o.firstBaseUpdate,i=o.lastBaseUpdate,l=o.shared.pending;if(l!==null){o.shared.pending=null;var s=l,p=s.next;s.next=null,i===null?a=p:i.next=p,i=s;var h=e.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==i&&(l===null?h.firstBaseUpdate=p:l.next=p,h.lastBaseUpdate=s))}if(a!==null){var m=o.baseState;i=0,h=p=s=null,l=a;do{var y=l.lane,x=l.eventTime;if((r&y)===y){h!==null&&(h=h.next={eventTime:x,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var w=e,k=l;switch(y=t,x=n,k.tag){case 1:if(w=k.payload,typeof w=="function"){m=w.call(x,m,y);break e}m=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=k.payload,y=typeof w=="function"?w.call(x,m,y):w,y==null)break e;m=_e({},m,y);break e;case 2:yn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,y=o.effects,y===null?o.effects=[l]:y.push(l))}else x={eventTime:x,lane:y,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(p=h=x,s=m):h=h.next=x,i|=y;if(l=l.next,l===null){if(l=o.shared.pending,l===null)break;y=l,l=y.next,y.next=null,o.lastBaseUpdate=y,o.shared.pending=null}}while(!0);if(h===null&&(s=m),o.baseState=s,o.firstBaseUpdate=p,o.lastBaseUpdate=h,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);Xn|=i,e.lanes=i,e.memoizedState=m}}function Lu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(E(191,o));o.call(r)}}}var Oo={},Zt=zn(Oo),Lo=zn(Oo),Po=zn(Oo);function Kn(e){if(e===Oo)throw Error(E(174));return e}function Ds(e,t){switch(de(Po,t),de(Lo,e),de(Zt,Oo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:wl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=wl(t,e)}ce(Zt),de(Zt,t)}function Br(){ce(Zt),ce(Lo),ce(Po)}function rp(e){Kn(Po.current);var t=Kn(Zt.current),n=wl(t,e.type);t!==n&&(de(Lo,e),de(Zt,n))}function Ms(e){Lo.current===e&&(ce(Zt),ce(Lo))}var ve=zn(0);function Wa(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ol=[];function Ts(){for(var e=0;e<ol.length;e++)ol[e]._workInProgressVersionPrimary=null;ol.length=0}var Sa=un.ReactCurrentDispatcher,al=un.ReactCurrentBatchConfig,Jn=0,ye=null,Me=null,ze=null,Ka=!1,ho=!1,Ao=0,jg=0;function Ke(){throw Error(E(321))}function Ls(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!jt(e[n],t[n]))return!1;return!0}function Ps(e,t,n,r,o,a){if(Jn=a,ye=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Sa.current=e===null||e.memoizedState===null?Kg:Gg,e=n(r,o),ho){a=0;do{if(ho=!1,Ao=0,25<=a)throw Error(E(301));a+=1,ze=Me=null,t.updateQueue=null,Sa.current=Qg,e=n(r,o)}while(ho)}if(Sa.current=Ga,t=Me!==null&&Me.next!==null,Jn=0,ze=Me=ye=null,Ka=!1,t)throw Error(E(300));return e}function As(){var e=Ao!==0;return Ao=0,e}function Gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ze===null?ye.memoizedState=ze=e:ze=ze.next=e,ze}function Mt(){if(Me===null){var e=ye.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=ze===null?ye.memoizedState:ze.next;if(t!==null)ze=t,Me=e;else{if(e===null)throw Error(E(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},ze===null?ye.memoizedState=ze=e:ze=ze.next=e}return ze}function zo(e,t){return typeof t=="function"?t(e):t}function il(e){var t=Mt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=Me,o=r.baseQueue,a=n.pending;if(a!==null){if(o!==null){var i=o.next;o.next=a.next,a.next=i}r.baseQueue=o=a,n.pending=null}if(o!==null){a=o.next,r=r.baseState;var l=i=null,s=null,p=a;do{var h=p.lane;if((Jn&h)===h)s!==null&&(s=s.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),r=p.hasEagerState?p.eagerState:e(r,p.action);else{var m={lane:h,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};s===null?(l=s=m,i=r):s=s.next=m,ye.lanes|=h,Xn|=h}p=p.next}while(p!==null&&p!==a);s===null?i=r:s.next=l,jt(r,t.memoizedState)||(lt=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do a=o.lane,ye.lanes|=a,Xn|=a,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ll(e){var t=Mt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do a=e(a,i.action),i=i.next;while(i!==o);jt(a,t.memoizedState)||(lt=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function op(){}function ap(e,t){var n=ye,r=Mt(),o=t(),a=!jt(r.memoizedState,o);if(a&&(r.memoizedState=o,lt=!0),r=r.queue,zs(sp.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||ze!==null&&ze.memoizedState.tag&1){if(n.flags|=2048,Ro(9,lp.bind(null,n,r,o,t),void 0,null),Re===null)throw Error(E(349));Jn&30||ip(n,t,o)}return o}function ip(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function lp(e,t,n,r){t.value=n,t.getSnapshot=r,dp(t)&&up(e)}function sp(e,t,n){return n(function(){dp(t)&&up(e)})}function dp(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!jt(e,n)}catch{return!0}}function up(e){var t=sn(e,1);t!==null&&Ut(t,e,1,-1)}function Pu(e){var t=Gt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zo,lastRenderedState:e},t.queue=e,e=e.dispatch=Wg.bind(null,ye,e),[t.memoizedState,e]}function Ro(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function cp(){return Mt().memoizedState}function Ca(e,t,n,r){var o=Gt();ye.flags|=e,o.memoizedState=Ro(1|t,n,void 0,r===void 0?null:r)}function ii(e,t,n,r){var o=Mt();r=r===void 0?null:r;var a=void 0;if(Me!==null){var i=Me.memoizedState;if(a=i.destroy,r!==null&&Ls(r,i.deps)){o.memoizedState=Ro(t,n,a,r);return}}ye.flags|=e,o.memoizedState=Ro(1|t,n,a,r)}function Au(e,t){return Ca(8390656,8,e,t)}function zs(e,t){return ii(2048,8,e,t)}function pp(e,t){return ii(4,2,e,t)}function fp(e,t){return ii(4,4,e,t)}function mp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gp(e,t,n){return n=n!=null?n.concat([e]):null,ii(4,4,mp.bind(null,t,e),n)}function Rs(){}function hp(e,t){var n=Mt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ls(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function vp(e,t){var n=Mt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ls(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function yp(e,t,n){return Jn&21?(jt(n,t)||(n=kc(),ye.lanes|=n,Xn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,lt=!0),e.memoizedState=n)}function Vg(e,t){var n=re;re=n!==0&&4>n?n:4,e(!0);var r=al.transition;al.transition={};try{e(!1),t()}finally{re=n,al.transition=r}}function _p(){return Mt().memoizedState}function qg(e,t,n){var r=Mn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},bp(e))wp(t,n);else if(n=tp(e,t,n,r),n!==null){var o=nt();Ut(n,e,r,o),xp(n,t,r)}}function Wg(e,t,n){var r=Mn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(bp(e))wp(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var i=t.lastRenderedState,l=a(i,n);if(o.hasEagerState=!0,o.eagerState=l,jt(l,i)){var s=t.interleaved;s===null?(o.next=o,Es(t)):(o.next=s.next,s.next=o),t.interleaved=o;return}}catch{}finally{}n=tp(e,t,o,r),n!==null&&(o=nt(),Ut(n,e,r,o),xp(n,t,r))}}function bp(e){var t=e.alternate;return e===ye||t!==null&&t===ye}function wp(e,t){ho=Ka=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function xp(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ps(e,n)}}var Ga={readContext:Dt,useCallback:Ke,useContext:Ke,useEffect:Ke,useImperativeHandle:Ke,useInsertionEffect:Ke,useLayoutEffect:Ke,useMemo:Ke,useReducer:Ke,useRef:Ke,useState:Ke,useDebugValue:Ke,useDeferredValue:Ke,useTransition:Ke,useMutableSource:Ke,useSyncExternalStore:Ke,useId:Ke,unstable_isNewReconciler:!1},Kg={readContext:Dt,useCallback:function(e,t){return Gt().memoizedState=[e,t===void 0?null:t],e},useContext:Dt,useEffect:Au,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ca(4194308,4,mp.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ca(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ca(4,2,e,t)},useMemo:function(e,t){var n=Gt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Gt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=qg.bind(null,ye,e),[r.memoizedState,e]},useRef:function(e){var t=Gt();return e={current:e},t.memoizedState=e},useState:Pu,useDebugValue:Rs,useDeferredValue:function(e){return Gt().memoizedState=e},useTransition:function(){var e=Pu(!1),t=e[0];return e=Vg.bind(null,e[1]),Gt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ye,o=Gt();if(me){if(n===void 0)throw Error(E(407));n=n()}else{if(n=t(),Re===null)throw Error(E(349));Jn&30||ip(r,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,Au(sp.bind(null,r,a,e),[e]),r.flags|=2048,Ro(9,lp.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Gt(),t=Re.identifierPrefix;if(me){var n=rn,r=nn;n=(r&~(1<<32-Ht(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ao++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=jg++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Gg={readContext:Dt,useCallback:hp,useContext:Dt,useEffect:zs,useImperativeHandle:gp,useInsertionEffect:pp,useLayoutEffect:fp,useMemo:vp,useReducer:il,useRef:cp,useState:function(){return il(zo)},useDebugValue:Rs,useDeferredValue:function(e){var t=Mt();return yp(t,Me.memoizedState,e)},useTransition:function(){var e=il(zo)[0],t=Mt().memoizedState;return[e,t]},useMutableSource:op,useSyncExternalStore:ap,useId:_p,unstable_isNewReconciler:!1},Qg={readContext:Dt,useCallback:hp,useContext:Dt,useEffect:zs,useImperativeHandle:gp,useInsertionEffect:pp,useLayoutEffect:fp,useMemo:vp,useReducer:ll,useRef:cp,useState:function(){return ll(zo)},useDebugValue:Rs,useDeferredValue:function(e){var t=Mt();return Me===null?t.memoizedState=e:yp(t,Me.memoizedState,e)},useTransition:function(){var e=ll(zo)[0],t=Mt().memoizedState;return[e,t]},useMutableSource:op,useSyncExternalStore:ap,useId:_p,unstable_isNewReconciler:!1};function $t(e,t){if(e&&e.defaultProps){t=_e({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ul(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:_e({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var li={isMounted:function(e){return(e=e._reactInternals)?nr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=nt(),o=Mn(e),a=on(r,o);a.payload=t,n!=null&&(a.callback=n),t=Nn(e,a,o),t!==null&&(Ut(t,e,o,r),ka(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=nt(),o=Mn(e),a=on(r,o);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Nn(e,a,o),t!==null&&(Ut(t,e,o,r),ka(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=nt(),r=Mn(e),o=on(n,r);o.tag=2,t!=null&&(o.callback=t),t=Nn(e,o,r),t!==null&&(Ut(t,e,r,n),ka(t,e,r))}};function zu(e,t,n,r,o,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):t.prototype&&t.prototype.isPureReactComponent?!No(n,r)||!No(o,a):!0}function kp(e,t,n){var r=!1,o=Pn,a=t.contextType;return typeof a=="object"&&a!==null?a=Dt(a):(o=dt(t)?Yn:Ye.current,r=t.contextTypes,a=(r=r!=null)?Ar(e,o):Pn),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=li,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function Ru(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&li.enqueueReplaceState(t,t.state,null)}function jl(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Ns(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=Dt(a):(a=dt(t)?Yn:Ye.current,o.context=Ar(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Ul(e,t,a,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&li.enqueueReplaceState(o,o.state,null),qa(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Ir(e,t){try{var n="",r=t;do n+=Cm(r),r=r.return;while(r);var o=n}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function sl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Vl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Yg=typeof WeakMap=="function"?WeakMap:Map;function Sp(e,t,n){n=on(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Ya||(Ya=!0,es=r),Vl(e,t)},n}function Cp(e,t,n){n=on(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Vl(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){Vl(e,t),typeof r!="function"&&(Dn===null?Dn=new Set([this]):Dn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Bu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Yg;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=uh.bind(null,e,t,n),t.then(e,e))}function Iu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function $u(e,t,n,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=on(-1,1),t.tag=2,Nn(n,t,1))),n.lanes|=1),e)}var Zg=un.ReactCurrentOwner,lt=!1;function tt(e,t,n,r){t.child=e===null?ep(t,null,n,r):Rr(t,e.child,n,r)}function Fu(e,t,n,r,o){n=n.render;var a=t.ref;return Tr(t,o),r=Ps(e,t,n,r,a,o),n=As(),e!==null&&!lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,dn(e,t,o)):(me&&n&&bs(t),t.flags|=1,tt(e,t,r,o),t.child)}function Ou(e,t,n,r,o){if(e===null){var a=n.type;return typeof a=="function"&&!js(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Ep(e,t,a,r,o)):(e=Ma(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&o)){var i=a.memoizedProps;if(n=n.compare,n=n!==null?n:No,n(i,r)&&e.ref===t.ref)return dn(e,t,o)}return t.flags|=1,e=Tn(a,r),e.ref=t.ref,e.return=t,t.child=e}function Ep(e,t,n,r,o){if(e!==null){var a=e.memoizedProps;if(No(a,r)&&e.ref===t.ref)if(lt=!1,t.pendingProps=r=a,(e.lanes&o)!==0)e.flags&131072&&(lt=!0);else return t.lanes=e.lanes,dn(e,t,o)}return ql(e,t,n,r,o)}function Np(e,t,n){var r=t.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},de(Cr,gt),gt|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,de(Cr,gt),gt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,de(Cr,gt),gt|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,de(Cr,gt),gt|=r;return tt(e,t,o,n),t.child}function Dp(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ql(e,t,n,r,o){var a=dt(n)?Yn:Ye.current;return a=Ar(t,a),Tr(t,o),n=Ps(e,t,n,r,a,o),r=As(),e!==null&&!lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,dn(e,t,o)):(me&&r&&bs(t),t.flags|=1,tt(e,t,n,o),t.child)}function Hu(e,t,n,r,o){if(dt(n)){var a=!0;Oa(t)}else a=!1;if(Tr(t,o),t.stateNode===null)Ea(e,t),kp(t,n,r),jl(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var s=i.context,p=n.contextType;typeof p=="object"&&p!==null?p=Dt(p):(p=dt(n)?Yn:Ye.current,p=Ar(t,p));var h=n.getDerivedStateFromProps,m=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function";m||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||s!==p)&&Ru(t,i,r,p),yn=!1;var y=t.memoizedState;i.state=y,qa(t,r,i,o),s=t.memoizedState,l!==r||y!==s||st.current||yn?(typeof h=="function"&&(Ul(t,n,h,r),s=t.memoizedState),(l=yn||zu(t,n,l,r,y,s,p))?(m||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=p,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,np(e,t),l=t.memoizedProps,p=t.type===t.elementType?l:$t(t.type,l),i.props=p,m=t.pendingProps,y=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=Dt(s):(s=dt(n)?Yn:Ye.current,s=Ar(t,s));var x=n.getDerivedStateFromProps;(h=typeof x=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==m||y!==s)&&Ru(t,i,r,s),yn=!1,y=t.memoizedState,i.state=y,qa(t,r,i,o);var w=t.memoizedState;l!==m||y!==w||st.current||yn?(typeof x=="function"&&(Ul(t,n,x,r),w=t.memoizedState),(p=yn||zu(t,n,p,r,y,w,s)||!1)?(h||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,w,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,w,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),i.props=r,i.state=w,i.context=s,r=p):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),r=!1)}return Wl(e,t,n,r,a,o)}function Wl(e,t,n,r,o,a){Dp(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Eu(t,n,!1),dn(e,t,a);r=t.stateNode,Zg.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Rr(t,e.child,null,a),t.child=Rr(t,null,l,a)):tt(e,t,l,a),t.memoizedState=r.state,o&&Eu(t,n,!0),t.child}function Mp(e){var t=e.stateNode;t.pendingContext?Cu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Cu(e,t.context,!1),Ds(e,t.containerInfo)}function Uu(e,t,n,r,o){return zr(),xs(o),t.flags|=256,tt(e,t,n,r),t.child}var Kl={dehydrated:null,treeContext:null,retryLane:0};function Gl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Tp(e,t,n){var r=t.pendingProps,o=ve.current,a=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(o&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),de(ve,o&1),e===null)return Ol(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,a?(r=t.mode,a=t.child,i={mode:"hidden",children:i},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=i):a=ui(i,r,0,null),e=Qn(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Gl(n),t.memoizedState=Kl,e):Bs(t,i));if(o=e.memoizedState,o!==null&&(l=o.dehydrated,l!==null))return Jg(e,t,i,r,l,o,n);if(a){a=r.fallback,i=t.mode,o=e.child,l=o.sibling;var s={mode:"hidden",children:r.children};return!(i&1)&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=Tn(o,s),r.subtreeFlags=o.subtreeFlags&14680064),l!==null?a=Tn(l,a):(a=Qn(a,i,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,i=e.child.memoizedState,i=i===null?Gl(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~n,t.memoizedState=Kl,r}return a=e.child,e=a.sibling,r=Tn(a,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Bs(e,t){return t=ui({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function va(e,t,n,r){return r!==null&&xs(r),Rr(t,e.child,null,n),e=Bs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Jg(e,t,n,r,o,a,i){if(n)return t.flags&256?(t.flags&=-257,r=sl(Error(E(422))),va(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,o=t.mode,r=ui({mode:"visible",children:r.children},o,0,null),a=Qn(a,o,i,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,t.mode&1&&Rr(t,e.child,null,i),t.child.memoizedState=Gl(i),t.memoizedState=Kl,a);if(!(t.mode&1))return va(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,a=Error(E(419)),r=sl(a,r,void 0),va(e,t,i,r)}if(l=(i&e.childLanes)!==0,lt||l){if(r=Re,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|i)?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,sn(e,o),Ut(r,e,o,-1))}return Us(),r=sl(Error(E(421))),va(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=ch.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,ht=En(o.nextSibling),vt=t,me=!0,Ot=null,e!==null&&(St[Ct++]=nn,St[Ct++]=rn,St[Ct++]=Zn,nn=e.id,rn=e.overflow,Zn=t),t=Bs(t,r.children),t.flags|=4096,t)}function ju(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Hl(e.return,t,n)}function dl(e,t,n,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=o)}function Lp(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail;if(tt(e,t,r.children,n),r=ve.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ju(e,n,t);else if(e.tag===19)ju(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(de(ve,r),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Wa(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),dl(t,!1,o,n,a);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Wa(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}dl(t,!0,n,null,a);break;case"together":dl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ea(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function dn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Xn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,n=Tn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Tn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Xg(e,t,n){switch(t.tag){case 3:Mp(t),zr();break;case 5:rp(t);break;case 1:dt(t.type)&&Oa(t);break;case 4:Ds(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;de(ja,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(de(ve,ve.current&1),t.flags|=128,null):n&t.child.childLanes?Tp(e,t,n):(de(ve,ve.current&1),e=dn(e,t,n),e!==null?e.sibling:null);de(ve,ve.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Lp(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),de(ve,ve.current),r)break;return null;case 22:case 23:return t.lanes=0,Np(e,t,n)}return dn(e,t,n)}var Pp,Ql,Ap,zp;Pp=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ql=function(){};Ap=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Kn(Zt.current);var a=null;switch(n){case"input":o=vl(e,o),r=vl(e,r),a=[];break;case"select":o=_e({},o,{value:void 0}),r=_e({},r,{value:void 0}),a=[];break;case"textarea":o=bl(e,o),r=bl(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=$a)}xl(n,r);var i;n=null;for(p in o)if(!r.hasOwnProperty(p)&&o.hasOwnProperty(p)&&o[p]!=null)if(p==="style"){var l=o[p];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(bo.hasOwnProperty(p)?a||(a=[]):(a=a||[]).push(p,null));for(p in r){var s=r[p];if(l=o?.[p],r.hasOwnProperty(p)&&s!==l&&(s!=null||l!=null))if(p==="style")if(l){for(i in l)!l.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&l[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(a||(a=[]),a.push(p,n)),n=s;else p==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(a=a||[]).push(p,s)):p==="children"?typeof s!="string"&&typeof s!="number"||(a=a||[]).push(p,""+s):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(bo.hasOwnProperty(p)?(s!=null&&p==="onScroll"&&ue("scroll",e),a||l===s||(a=[])):(a=a||[]).push(p,s))}n&&(a=a||[]).push("style",n);var p=a;(t.updateQueue=p)&&(t.flags|=4)}};zp=function(e,t,n,r){n!==r&&(t.flags|=4)};function ro(e,t){if(!me)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ge(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function eh(e,t,n){var r=t.pendingProps;switch(ws(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(t),null;case 1:return dt(t.type)&&Fa(),Ge(t),null;case 3:return r=t.stateNode,Br(),ce(st),ce(Ye),Ts(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ga(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ot!==null&&(rs(Ot),Ot=null))),Ql(e,t),Ge(t),null;case 5:Ms(t);var o=Kn(Po.current);if(n=t.type,e!==null&&t.stateNode!=null)Ap(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(E(166));return Ge(t),null}if(e=Kn(Zt.current),ga(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Qt]=t,r[To]=a,e=(t.mode&1)!==0,n){case"dialog":ue("cancel",r),ue("close",r);break;case"iframe":case"object":case"embed":ue("load",r);break;case"video":case"audio":for(o=0;o<uo.length;o++)ue(uo[o],r);break;case"source":ue("error",r);break;case"img":case"image":case"link":ue("error",r),ue("load",r);break;case"details":ue("toggle",r);break;case"input":Zd(r,a),ue("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},ue("invalid",r);break;case"textarea":Xd(r,a),ue("invalid",r)}xl(n,a),o=null;for(var i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="children"?typeof l=="string"?r.textContent!==l&&(a.suppressHydrationWarning!==!0&&ma(r.textContent,l,e),o=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&ma(r.textContent,l,e),o=["children",""+l]):bo.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&ue("scroll",r)}switch(n){case"input":na(r),Jd(r,a,!0);break;case"textarea":na(r),eu(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=$a)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=sc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Qt]=t,e[To]=r,Pp(e,t,!1,!1),t.stateNode=e;e:{switch(i=kl(n,r),n){case"dialog":ue("cancel",e),ue("close",e),o=r;break;case"iframe":case"object":case"embed":ue("load",e),o=r;break;case"video":case"audio":for(o=0;o<uo.length;o++)ue(uo[o],e);o=r;break;case"source":ue("error",e),o=r;break;case"img":case"image":case"link":ue("error",e),ue("load",e),o=r;break;case"details":ue("toggle",e),o=r;break;case"input":Zd(e,r),o=vl(e,r),ue("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=_e({},r,{value:void 0}),ue("invalid",e);break;case"textarea":Xd(e,r),o=bl(e,r),ue("invalid",e);break;default:o=r}xl(n,o),l=o;for(a in l)if(l.hasOwnProperty(a)){var s=l[a];a==="style"?cc(e,s):a==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&dc(e,s)):a==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&wo(e,s):typeof s=="number"&&wo(e,""+s):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(bo.hasOwnProperty(a)?s!=null&&a==="onScroll"&&ue("scroll",e):s!=null&&is(e,a,s,i))}switch(n){case"input":na(e),Jd(e,r,!1);break;case"textarea":na(e),eu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Ln(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Er(e,!!r.multiple,a,!1):r.defaultValue!=null&&Er(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=$a)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ge(t),null;case 6:if(e&&t.stateNode!=null)zp(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(E(166));if(n=Kn(Po.current),Kn(Zt.current),ga(t)){if(r=t.stateNode,n=t.memoizedProps,r[Qt]=t,(a=r.nodeValue!==n)&&(e=vt,e!==null))switch(e.tag){case 3:ma(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ma(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Qt]=t,t.stateNode=r}return Ge(t),null;case 13:if(ce(ve),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(me&&ht!==null&&t.mode&1&&!(t.flags&128))Jc(),zr(),t.flags|=98560,a=!1;else if(a=ga(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(E(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(E(317));a[Qt]=t}else zr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ge(t),a=!1}else Ot!==null&&(rs(Ot),Ot=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ve.current&1?Te===0&&(Te=3):Us())),t.updateQueue!==null&&(t.flags|=4),Ge(t),null);case 4:return Br(),Ql(e,t),e===null&&Do(t.stateNode.containerInfo),Ge(t),null;case 10:return Cs(t.type._context),Ge(t),null;case 17:return dt(t.type)&&Fa(),Ge(t),null;case 19:if(ce(ve),a=t.memoizedState,a===null)return Ge(t),null;if(r=(t.flags&128)!==0,i=a.rendering,i===null)if(r)ro(a,!1);else{if(Te!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Wa(e),i!==null){for(t.flags|=128,ro(a,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return de(ve,ve.current&1|2),t.child}e=e.sibling}a.tail!==null&&ke()>$r&&(t.flags|=128,r=!0,ro(a,!1),t.lanes=4194304)}else{if(!r)if(e=Wa(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),ro(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!me)return Ge(t),null}else 2*ke()-a.renderingStartTime>$r&&n!==1073741824&&(t.flags|=128,r=!0,ro(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(n=a.last,n!==null?n.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ke(),t.sibling=null,n=ve.current,de(ve,r?n&1|2:n&1),t):(Ge(t),null);case 22:case 23:return Hs(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?gt&1073741824&&(Ge(t),t.subtreeFlags&6&&(t.flags|=8192)):Ge(t),null;case 24:return null;case 25:return null}throw Error(E(156,t.tag))}function th(e,t){switch(ws(t),t.tag){case 1:return dt(t.type)&&Fa(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Br(),ce(st),ce(Ye),Ts(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ms(t),null;case 13:if(ce(ve),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));zr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ce(ve),null;case 4:return Br(),null;case 10:return Cs(t.type._context),null;case 22:case 23:return Hs(),null;case 24:return null;default:return null}}var ya=!1,Qe=!1,nh=typeof WeakSet=="function"?WeakSet:Set,z=null;function Sr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){xe(e,t,r)}else n.current=null}function Yl(e,t,n){try{n()}catch(r){xe(e,t,r)}}var Vu=!1;function rh(e,t){if(Al=Ra,e=Fc(),_s(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var i=0,l=-1,s=-1,p=0,h=0,m=e,y=null;t:for(;;){for(var x;m!==n||o!==0&&m.nodeType!==3||(l=i+o),m!==a||r!==0&&m.nodeType!==3||(s=i+r),m.nodeType===3&&(i+=m.nodeValue.length),(x=m.firstChild)!==null;)y=m,m=x;for(;;){if(m===e)break t;if(y===n&&++p===o&&(l=i),y===a&&++h===r&&(s=i),(x=m.nextSibling)!==null)break;m=y,y=m.parentNode}m=x}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(zl={focusedElem:e,selectionRange:n},Ra=!1,z=t;z!==null;)if(t=z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,z=e;else for(;z!==null;){t=z;try{var w=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var k=w.memoizedProps,$=w.memoizedState,g=t.stateNode,f=g.getSnapshotBeforeUpdate(t.elementType===t.type?k:$t(t.type,k),$);g.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var v=t.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(E(163))}}catch(b){xe(t,t.return,b)}if(e=t.sibling,e!==null){e.return=t.return,z=e;break}z=t.return}return w=Vu,Vu=!1,w}function vo(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&Yl(t,n,a)}o=o.next}while(o!==r)}}function si(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Zl(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Rp(e){var t=e.alternate;t!==null&&(e.alternate=null,Rp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Qt],delete t[To],delete t[Il],delete t[Fg],delete t[Og])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Bp(e){return e.tag===5||e.tag===3||e.tag===4}function qu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Bp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Jl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=$a));else if(r!==4&&(e=e.child,e!==null))for(Jl(e,t,n),e=e.sibling;e!==null;)Jl(e,t,n),e=e.sibling}function Xl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Xl(e,t,n),e=e.sibling;e!==null;)Xl(e,t,n),e=e.sibling}var Oe=null,Ft=!1;function hn(e,t,n){for(n=n.child;n!==null;)Ip(e,t,n),n=n.sibling}function Ip(e,t,n){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount(ei,n)}catch{}switch(n.tag){case 5:Qe||Sr(n,t);case 6:var r=Oe,o=Ft;Oe=null,hn(e,t,n),Oe=r,Ft=o,Oe!==null&&(Ft?(e=Oe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Oe.removeChild(n.stateNode));break;case 18:Oe!==null&&(Ft?(e=Oe,n=n.stateNode,e.nodeType===8?nl(e.parentNode,n):e.nodeType===1&&nl(e,n),Co(e)):nl(Oe,n.stateNode));break;case 4:r=Oe,o=Ft,Oe=n.stateNode.containerInfo,Ft=!0,hn(e,t,n),Oe=r,Ft=o;break;case 0:case 11:case 14:case 15:if(!Qe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,i=a.destroy;a=a.tag,i!==void 0&&(a&2||a&4)&&Yl(n,t,i),o=o.next}while(o!==r)}hn(e,t,n);break;case 1:if(!Qe&&(Sr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){xe(n,t,l)}hn(e,t,n);break;case 21:hn(e,t,n);break;case 22:n.mode&1?(Qe=(r=Qe)||n.memoizedState!==null,hn(e,t,n),Qe=r):hn(e,t,n);break;default:hn(e,t,n)}}function Wu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new nh),t.forEach(function(r){var o=ph.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function It(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var a=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:Oe=l.stateNode,Ft=!1;break e;case 3:Oe=l.stateNode.containerInfo,Ft=!0;break e;case 4:Oe=l.stateNode.containerInfo,Ft=!0;break e}l=l.return}if(Oe===null)throw Error(E(160));Ip(a,i,o),Oe=null,Ft=!1;var s=o.alternate;s!==null&&(s.return=null),o.return=null}catch(p){xe(o,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)$p(t,e),t=t.sibling}function $p(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(It(t,e),Kt(e),r&4){try{vo(3,e,e.return),si(3,e)}catch(k){xe(e,e.return,k)}try{vo(5,e,e.return)}catch(k){xe(e,e.return,k)}}break;case 1:It(t,e),Kt(e),r&512&&n!==null&&Sr(n,n.return);break;case 5:if(It(t,e),Kt(e),r&512&&n!==null&&Sr(n,n.return),e.flags&32){var o=e.stateNode;try{wo(o,"")}catch(k){xe(e,e.return,k)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,i=n!==null?n.memoizedProps:a,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&ic(o,a),kl(l,i);var p=kl(l,a);for(i=0;i<s.length;i+=2){var h=s[i],m=s[i+1];h==="style"?cc(o,m):h==="dangerouslySetInnerHTML"?dc(o,m):h==="children"?wo(o,m):is(o,h,m,p)}switch(l){case"input":yl(o,a);break;case"textarea":lc(o,a);break;case"select":var y=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var x=a.value;x!=null?Er(o,!!a.multiple,x,!1):y!==!!a.multiple&&(a.defaultValue!=null?Er(o,!!a.multiple,a.defaultValue,!0):Er(o,!!a.multiple,a.multiple?[]:"",!1))}o[To]=a}catch(k){xe(e,e.return,k)}}break;case 6:if(It(t,e),Kt(e),r&4){if(e.stateNode===null)throw Error(E(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(k){xe(e,e.return,k)}}break;case 3:if(It(t,e),Kt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Co(t.containerInfo)}catch(k){xe(e,e.return,k)}break;case 4:It(t,e),Kt(e);break;case 13:It(t,e),Kt(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(Fs=ke())),r&4&&Wu(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(Qe=(p=Qe)||h,It(t,e),Qe=p):It(t,e),Kt(e),r&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!h&&e.mode&1)for(z=e,h=e.child;h!==null;){for(m=z=h;z!==null;){switch(y=z,x=y.child,y.tag){case 0:case 11:case 14:case 15:vo(4,y,y.return);break;case 1:Sr(y,y.return);var w=y.stateNode;if(typeof w.componentWillUnmount=="function"){r=y,n=y.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(k){xe(r,n,k)}}break;case 5:Sr(y,y.return);break;case 22:if(y.memoizedState!==null){Gu(m);continue}}x!==null?(x.return=y,z=x):Gu(m)}h=h.sibling}e:for(h=null,m=e;;){if(m.tag===5){if(h===null){h=m;try{o=m.stateNode,p?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=m.stateNode,s=m.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=uc("display",i))}catch(k){xe(e,e.return,k)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=p?"":m.memoizedProps}catch(k){xe(e,e.return,k)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:It(t,e),Kt(e),r&4&&Wu(e);break;case 21:break;default:It(t,e),Kt(e)}}function Kt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Bp(n)){var r=n;break e}n=n.return}throw Error(E(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(wo(o,""),r.flags&=-33);var a=qu(e);Xl(e,a,o);break;case 3:case 4:var i=r.stateNode.containerInfo,l=qu(e);Jl(e,l,i);break;default:throw Error(E(161))}}catch(s){xe(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function oh(e,t,n){z=e,Fp(e,t,n)}function Fp(e,t,n){for(var r=(e.mode&1)!==0;z!==null;){var o=z,a=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||ya;if(!i){var l=o.alternate,s=l!==null&&l.memoizedState!==null||Qe;l=ya;var p=Qe;if(ya=i,(Qe=s)&&!p)for(z=o;z!==null;)i=z,s=i.child,i.tag===22&&i.memoizedState!==null?Qu(o):s!==null?(s.return=i,z=s):Qu(o);for(;a!==null;)z=a,Fp(a,t,n),a=a.sibling;z=o,ya=l,Qe=p}Ku(e,t,n)}else o.subtreeFlags&8772&&a!==null?(a.return=o,z=a):Ku(e,t,n)}}function Ku(e){for(;z!==null;){var t=z;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Qe||si(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Qe)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:$t(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Lu(t,a,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Lu(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var h=p.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&Co(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(E(163))}Qe||t.flags&512&&Zl(t)}catch(y){xe(t,t.return,y)}}if(t===e){z=null;break}if(n=t.sibling,n!==null){n.return=t.return,z=n;break}z=t.return}}function Gu(e){for(;z!==null;){var t=z;if(t===e){z=null;break}var n=t.sibling;if(n!==null){n.return=t.return,z=n;break}z=t.return}}function Qu(e){for(;z!==null;){var t=z;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{si(4,t)}catch(s){xe(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(s){xe(t,o,s)}}var a=t.return;try{Zl(t)}catch(s){xe(t,a,s)}break;case 5:var i=t.return;try{Zl(t)}catch(s){xe(t,i,s)}}}catch(s){xe(t,t.return,s)}if(t===e){z=null;break}var l=t.sibling;if(l!==null){l.return=t.return,z=l;break}z=t.return}}var ah=Math.ceil,Qa=un.ReactCurrentDispatcher,Is=un.ReactCurrentOwner,Nt=un.ReactCurrentBatchConfig,J=0,Re=null,Ee=null,He=0,gt=0,Cr=zn(0),Te=0,Bo=null,Xn=0,di=0,$s=0,yo=null,it=null,Fs=0,$r=1/0,en=null,Ya=!1,es=null,Dn=null,_a=!1,xn=null,Za=0,_o=0,ts=null,Na=-1,Da=0;function nt(){return J&6?ke():Na!==-1?Na:Na=ke()}function Mn(e){return e.mode&1?J&2&&He!==0?He&-He:Ug.transition!==null?(Da===0&&(Da=kc()),Da):(e=re,e!==0||(e=window.event,e=e===void 0?16:Tc(e.type)),e):1}function Ut(e,t,n,r){if(50<_o)throw _o=0,ts=null,Error(E(185));Io(e,n,r),(!(J&2)||e!==Re)&&(e===Re&&(!(J&2)&&(di|=n),Te===4&&bn(e,He)),ut(e,r),n===1&&J===0&&!(t.mode&1)&&($r=ke()+500,ai&&Rn()))}function ut(e,t){var n=e.callbackNode;Vm(e,t);var r=za(e,e===Re?He:0);if(r===0)n!==null&&ru(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ru(n),t===1)e.tag===0?Hg(Yu.bind(null,e)):Qc(Yu.bind(null,e)),Ig(function(){!(J&6)&&Rn()}),n=null;else{switch(Sc(r)){case 1:n=cs;break;case 4:n=wc;break;case 16:n=Aa;break;case 536870912:n=xc;break;default:n=Aa}n=Kp(n,Op.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Op(e,t){if(Na=-1,Da=0,J&6)throw Error(E(327));var n=e.callbackNode;if(Lr()&&e.callbackNode!==n)return null;var r=za(e,e===Re?He:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Ja(e,r);else{t=r;var o=J;J|=2;var a=Up();(Re!==e||He!==t)&&(en=null,$r=ke()+500,Gn(e,t));do try{sh();break}catch(l){Hp(e,l)}while(!0);Ss(),Qa.current=a,J=o,Ee!==null?t=0:(Re=null,He=0,t=Te)}if(t!==0){if(t===2&&(o=Dl(e),o!==0&&(r=o,t=ns(e,o))),t===1)throw n=Bo,Gn(e,0),bn(e,r),ut(e,ke()),n;if(t===6)bn(e,r);else{if(o=e.current.alternate,!(r&30)&&!ih(o)&&(t=Ja(e,r),t===2&&(a=Dl(e),a!==0&&(r=a,t=ns(e,a))),t===1))throw n=Bo,Gn(e,0),bn(e,r),ut(e,ke()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(E(345));case 2:Vn(e,it,en);break;case 3:if(bn(e,r),(r&130023424)===r&&(t=Fs+500-ke(),10<t)){if(za(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){nt(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Bl(Vn.bind(null,e,it,en),t);break}Vn(e,it,en);break;case 4:if(bn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-Ht(r);a=1<<i,i=t[i],i>o&&(o=i),r&=~a}if(r=o,r=ke()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*ah(r/1960))-r,10<r){e.timeoutHandle=Bl(Vn.bind(null,e,it,en),r);break}Vn(e,it,en);break;case 5:Vn(e,it,en);break;default:throw Error(E(329))}}}return ut(e,ke()),e.callbackNode===n?Op.bind(null,e):null}function ns(e,t){var n=yo;return e.current.memoizedState.isDehydrated&&(Gn(e,t).flags|=256),e=Ja(e,t),e!==2&&(t=it,it=n,t!==null&&rs(t)),e}function rs(e){it===null?it=e:it.push.apply(it,e)}function ih(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],a=o.getSnapshot;o=o.value;try{if(!jt(a(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bn(e,t){for(t&=~$s,t&=~di,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ht(t),r=1<<n;e[n]=-1,t&=~r}}function Yu(e){if(J&6)throw Error(E(327));Lr();var t=za(e,0);if(!(t&1))return ut(e,ke()),null;var n=Ja(e,t);if(e.tag!==0&&n===2){var r=Dl(e);r!==0&&(t=r,n=ns(e,r))}if(n===1)throw n=Bo,Gn(e,0),bn(e,t),ut(e,ke()),n;if(n===6)throw Error(E(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Vn(e,it,en),ut(e,ke()),null}function Os(e,t){var n=J;J|=1;try{return e(t)}finally{J=n,J===0&&($r=ke()+500,ai&&Rn())}}function er(e){xn!==null&&xn.tag===0&&!(J&6)&&Lr();var t=J;J|=1;var n=Nt.transition,r=re;try{if(Nt.transition=null,re=1,e)return e()}finally{re=r,Nt.transition=n,J=t,!(J&6)&&Rn()}}function Hs(){gt=Cr.current,ce(Cr)}function Gn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Bg(n)),Ee!==null)for(n=Ee.return;n!==null;){var r=n;switch(ws(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Fa();break;case 3:Br(),ce(st),ce(Ye),Ts();break;case 5:Ms(r);break;case 4:Br();break;case 13:ce(ve);break;case 19:ce(ve);break;case 10:Cs(r.type._context);break;case 22:case 23:Hs()}n=n.return}if(Re=e,Ee=e=Tn(e.current,null),He=gt=t,Te=0,Bo=null,$s=di=Xn=0,it=yo=null,Wn!==null){for(t=0;t<Wn.length;t++)if(n=Wn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,a=n.pending;if(a!==null){var i=a.next;a.next=o,r.next=i}n.pending=r}Wn=null}return e}function Hp(e,t){do{var n=Ee;try{if(Ss(),Sa.current=Ga,Ka){for(var r=ye.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Ka=!1}if(Jn=0,ze=Me=ye=null,ho=!1,Ao=0,Is.current=null,n===null||n.return===null){Te=1,Bo=t,Ee=null;break}e:{var a=e,i=n.return,l=n,s=t;if(t=He,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var p=s,h=l,m=h.tag;if(!(h.mode&1)&&(m===0||m===11||m===15)){var y=h.alternate;y?(h.updateQueue=y.updateQueue,h.memoizedState=y.memoizedState,h.lanes=y.lanes):(h.updateQueue=null,h.memoizedState=null)}var x=Iu(i);if(x!==null){x.flags&=-257,$u(x,i,l,a,t),x.mode&1&&Bu(a,p,t),t=x,s=p;var w=t.updateQueue;if(w===null){var k=new Set;k.add(s),t.updateQueue=k}else w.add(s);break e}else{if(!(t&1)){Bu(a,p,t),Us();break e}s=Error(E(426))}}else if(me&&l.mode&1){var $=Iu(i);if($!==null){!($.flags&65536)&&($.flags|=256),$u($,i,l,a,t),xs(Ir(s,l));break e}}a=s=Ir(s,l),Te!==4&&(Te=2),yo===null?yo=[a]:yo.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var g=Sp(a,s,t);Tu(a,g);break e;case 1:l=s;var f=a.type,v=a.stateNode;if(!(a.flags&128)&&(typeof f.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Dn===null||!Dn.has(v)))){a.flags|=65536,t&=-t,a.lanes|=t;var b=Cp(a,l,t);Tu(a,b);break e}}a=a.return}while(a!==null)}Vp(n)}catch(N){t=N,Ee===n&&n!==null&&(Ee=n=n.return);continue}break}while(!0)}function Up(){var e=Qa.current;return Qa.current=Ga,e===null?Ga:e}function Us(){(Te===0||Te===3||Te===2)&&(Te=4),Re===null||!(Xn&268435455)&&!(di&268435455)||bn(Re,He)}function Ja(e,t){var n=J;J|=2;var r=Up();(Re!==e||He!==t)&&(en=null,Gn(e,t));do try{lh();break}catch(o){Hp(e,o)}while(!0);if(Ss(),J=n,Qa.current=r,Ee!==null)throw Error(E(261));return Re=null,He=0,Te}function lh(){for(;Ee!==null;)jp(Ee)}function sh(){for(;Ee!==null&&!Rm();)jp(Ee)}function jp(e){var t=Wp(e.alternate,e,gt);e.memoizedProps=e.pendingProps,t===null?Vp(e):Ee=t,Is.current=null}function Vp(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=th(n,t),n!==null){n.flags&=32767,Ee=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Te=6,Ee=null;return}}else if(n=eh(n,t,gt),n!==null){Ee=n;return}if(t=t.sibling,t!==null){Ee=t;return}Ee=t=e}while(t!==null);Te===0&&(Te=5)}function Vn(e,t,n){var r=re,o=Nt.transition;try{Nt.transition=null,re=1,dh(e,t,n,r)}finally{Nt.transition=o,re=r}return null}function dh(e,t,n,r){do Lr();while(xn!==null);if(J&6)throw Error(E(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(E(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(qm(e,a),e===Re&&(Ee=Re=null,He=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||_a||(_a=!0,Kp(Aa,function(){return Lr(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=Nt.transition,Nt.transition=null;var i=re;re=1;var l=J;J|=4,Is.current=null,rh(e,n),$p(n,e),Lg(zl),Ra=!!Al,zl=Al=null,e.current=n,oh(n,e,o),Bm(),J=l,re=i,Nt.transition=a}else e.current=n;if(_a&&(_a=!1,xn=e,Za=o),a=e.pendingLanes,a===0&&(Dn=null),Fm(n.stateNode,r),ut(e,ke()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Ya)throw Ya=!1,e=es,es=null,e;return Za&1&&e.tag!==0&&Lr(),a=e.pendingLanes,a&1?e===ts?_o++:(_o=0,ts=e):_o=0,Rn(),null}function Lr(){if(xn!==null){var e=Sc(Za),t=Nt.transition,n=re;try{if(Nt.transition=null,re=16>e?16:e,xn===null)var r=!1;else{if(e=xn,xn=null,Za=0,J&6)throw Error(E(331));var o=J;for(J|=4,z=e.current;z!==null;){var a=z,i=a.child;if(z.flags&16){var l=a.deletions;if(l!==null){for(var s=0;s<l.length;s++){var p=l[s];for(z=p;z!==null;){var h=z;switch(h.tag){case 0:case 11:case 15:vo(8,h,a)}var m=h.child;if(m!==null)m.return=h,z=m;else for(;z!==null;){h=z;var y=h.sibling,x=h.return;if(Rp(h),h===p){z=null;break}if(y!==null){y.return=x,z=y;break}z=x}}}var w=a.alternate;if(w!==null){var k=w.child;if(k!==null){w.child=null;do{var $=k.sibling;k.sibling=null,k=$}while(k!==null)}}z=a}}if(a.subtreeFlags&2064&&i!==null)i.return=a,z=i;else e:for(;z!==null;){if(a=z,a.flags&2048)switch(a.tag){case 0:case 11:case 15:vo(9,a,a.return)}var g=a.sibling;if(g!==null){g.return=a.return,z=g;break e}z=a.return}}var f=e.current;for(z=f;z!==null;){i=z;var v=i.child;if(i.subtreeFlags&2064&&v!==null)v.return=i,z=v;else e:for(i=f;z!==null;){if(l=z,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:si(9,l)}}catch(N){xe(l,l.return,N)}if(l===i){z=null;break e}var b=l.sibling;if(b!==null){b.return=l.return,z=b;break e}z=l.return}}if(J=o,Rn(),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot(ei,e)}catch{}r=!0}return r}finally{re=n,Nt.transition=t}}return!1}function Zu(e,t,n){t=Ir(n,t),t=Sp(e,t,1),e=Nn(e,t,1),t=nt(),e!==null&&(Io(e,1,t),ut(e,t))}function xe(e,t,n){if(e.tag===3)Zu(e,e,n);else for(;t!==null;){if(t.tag===3){Zu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Dn===null||!Dn.has(r))){e=Ir(n,e),e=Cp(t,e,1),t=Nn(t,e,1),e=nt(),t!==null&&(Io(t,1,e),ut(t,e));break}}t=t.return}}function uh(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=nt(),e.pingedLanes|=e.suspendedLanes&n,Re===e&&(He&n)===n&&(Te===4||Te===3&&(He&130023424)===He&&500>ke()-Fs?Gn(e,0):$s|=n),ut(e,t)}function qp(e,t){t===0&&(e.mode&1?(t=aa,aa<<=1,!(aa&130023424)&&(aa=4194304)):t=1);var n=nt();e=sn(e,t),e!==null&&(Io(e,t,n),ut(e,n))}function ch(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qp(e,n)}function ph(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(E(314))}r!==null&&r.delete(t),qp(e,n)}var Wp;Wp=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||st.current)lt=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return lt=!1,Xg(e,t,n);lt=!!(e.flags&131072)}else lt=!1,me&&t.flags&1048576&&Yc(t,Ua,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ea(e,t),e=t.pendingProps;var o=Ar(t,Ye.current);Tr(t,n),o=Ps(null,t,r,e,o,n);var a=As();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,dt(r)?(a=!0,Oa(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Ns(t),o.updater=li,t.stateNode=o,o._reactInternals=t,jl(t,r,e,n),t=Wl(null,t,r,!0,a,n)):(t.tag=0,me&&a&&bs(t),tt(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ea(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=mh(r),e=$t(r,e),o){case 0:t=ql(null,t,r,e,n);break e;case 1:t=Hu(null,t,r,e,n);break e;case 11:t=Fu(null,t,r,e,n);break e;case 14:t=Ou(null,t,r,$t(r.type,e),n);break e}throw Error(E(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),ql(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),Hu(e,t,r,o,n);case 3:e:{if(Mp(t),e===null)throw Error(E(387));r=t.pendingProps,a=t.memoizedState,o=a.element,np(e,t),qa(t,r,null,n);var i=t.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=Ir(Error(E(423)),t),t=Uu(e,t,r,n,o);break e}else if(r!==o){o=Ir(Error(E(424)),t),t=Uu(e,t,r,n,o);break e}else for(ht=En(t.stateNode.containerInfo.firstChild),vt=t,me=!0,Ot=null,n=ep(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(zr(),r===o){t=dn(e,t,n);break e}tt(e,t,r,n)}t=t.child}return t;case 5:return rp(t),e===null&&Ol(t),r=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,i=o.children,Rl(r,o)?i=null:a!==null&&Rl(r,a)&&(t.flags|=32),Dp(e,t),tt(e,t,i,n),t.child;case 6:return e===null&&Ol(t),null;case 13:return Tp(e,t,n);case 4:return Ds(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Rr(t,null,r,n):tt(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),Fu(e,t,r,o,n);case 7:return tt(e,t,t.pendingProps,n),t.child;case 8:return tt(e,t,t.pendingProps.children,n),t.child;case 12:return tt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,a=t.memoizedProps,i=o.value,de(ja,r._currentValue),r._currentValue=i,a!==null)if(jt(a.value,i)){if(a.children===o.children&&!st.current){t=dn(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){i=a.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(a.tag===1){s=on(-1,n&-n),s.tag=2;var p=a.updateQueue;if(p!==null){p=p.shared;var h=p.pending;h===null?s.next=s:(s.next=h.next,h.next=s),p.pending=s}}a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Hl(a.return,n,t),l.lanes|=n;break}s=s.next}}else if(a.tag===10)i=a.type===t.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(E(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),Hl(i,n,t),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===t){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}tt(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Tr(t,n),o=Dt(o),r=r(o),t.flags|=1,tt(e,t,r,n),t.child;case 14:return r=t.type,o=$t(r,t.pendingProps),o=$t(r.type,o),Ou(e,t,r,o,n);case 15:return Ep(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:$t(r,o),Ea(e,t),t.tag=1,dt(r)?(e=!0,Oa(t)):e=!1,Tr(t,n),kp(t,r,o),jl(t,r,o,n),Wl(null,t,r,!0,e,n);case 19:return Lp(e,t,n);case 22:return Np(e,t,n)}throw Error(E(156,t.tag))};function Kp(e,t){return bc(e,t)}function fh(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Et(e,t,n,r){return new fh(e,t,n,r)}function js(e){return e=e.prototype,!(!e||!e.isReactComponent)}function mh(e){if(typeof e=="function")return js(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ss)return 11;if(e===ds)return 14}return 2}function Tn(e,t){var n=e.alternate;return n===null?(n=Et(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ma(e,t,n,r,o,a){var i=2;if(r=e,typeof e=="function")js(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case gr:return Qn(n.children,o,a,t);case ls:i=8,o|=8;break;case fl:return e=Et(12,n,t,o|2),e.elementType=fl,e.lanes=a,e;case ml:return e=Et(13,n,t,o),e.elementType=ml,e.lanes=a,e;case gl:return e=Et(19,n,t,o),e.elementType=gl,e.lanes=a,e;case rc:return ui(n,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case tc:i=10;break e;case nc:i=9;break e;case ss:i=11;break e;case ds:i=14;break e;case vn:i=16,r=null;break e}throw Error(E(130,e==null?e:typeof e,""))}return t=Et(i,n,t,o),t.elementType=e,t.type=r,t.lanes=a,t}function Qn(e,t,n,r){return e=Et(7,e,r,t),e.lanes=n,e}function ui(e,t,n,r){return e=Et(22,e,r,t),e.elementType=rc,e.lanes=n,e.stateNode={isHidden:!1},e}function ul(e,t,n){return e=Et(6,e,null,t),e.lanes=n,e}function cl(e,t,n){return t=Et(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function gh(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Gi(0),this.expirationTimes=Gi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gi(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Vs(e,t,n,r,o,a,i,l,s){return e=new gh(e,t,n,l,s),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Et(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ns(a),e}function hh(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Gp(e){if(!e)return Pn;e=e._reactInternals;e:{if(nr(e)!==e||e.tag!==1)throw Error(E(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(dt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(E(171))}if(e.tag===1){var n=e.type;if(dt(n))return Gc(e,n,t)}return t}function Qp(e,t,n,r,o,a,i,l,s){return e=Vs(n,r,!0,e,o,a,i,l,s),e.context=Gp(null),n=e.current,r=nt(),o=Mn(n),a=on(r,o),a.callback=t??null,Nn(n,a,o),e.current.lanes=o,Io(e,o,r),ut(e,r),e}function ci(e,t,n,r){var o=t.current,a=nt(),i=Mn(o);return n=Gp(n),t.context===null?t.context=n:t.pendingContext=n,t=on(a,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Nn(o,t,i),e!==null&&(Ut(e,o,i,a),ka(e,o,i)),i}function Xa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ju(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function qs(e,t){Ju(e,t),(e=e.alternate)&&Ju(e,t)}function vh(){return null}var Yp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ws(e){this._internalRoot=e}pi.prototype.render=Ws.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));ci(e,t,null,null)};pi.prototype.unmount=Ws.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;er(function(){ci(null,e,null,null)}),t[ln]=null}};function pi(e){this._internalRoot=e}pi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Nc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_n.length&&t!==0&&t<_n[n].priority;n++);_n.splice(n,0,e),n===0&&Mc(e)}};function Ks(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function fi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Xu(){}function yh(e,t,n,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var p=Xa(i);a.call(p)}}var i=Qp(t,r,e,0,null,!1,!1,"",Xu);return e._reactRootContainer=i,e[ln]=i.current,Do(e.nodeType===8?e.parentNode:e),er(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var l=r;r=function(){var p=Xa(s);l.call(p)}}var s=Vs(e,0,!1,null,null,!1,!1,"",Xu);return e._reactRootContainer=s,e[ln]=s.current,Do(e.nodeType===8?e.parentNode:e),er(function(){ci(t,s,n,r)}),s}function mi(e,t,n,r,o){var a=n._reactRootContainer;if(a){var i=a;if(typeof o=="function"){var l=o;o=function(){var s=Xa(i);l.call(s)}}ci(t,i,e,o)}else i=yh(n,t,e,o,r);return Xa(i)}Cc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=so(t.pendingLanes);n!==0&&(ps(t,n|1),ut(t,ke()),!(J&6)&&($r=ke()+500,Rn()))}break;case 13:er(function(){var r=sn(e,1);if(r!==null){var o=nt();Ut(r,e,1,o)}}),qs(e,1)}};fs=function(e){if(e.tag===13){var t=sn(e,134217728);if(t!==null){var n=nt();Ut(t,e,134217728,n)}qs(e,134217728)}};Ec=function(e){if(e.tag===13){var t=Mn(e),n=sn(e,t);if(n!==null){var r=nt();Ut(n,e,t,r)}qs(e,t)}};Nc=function(){return re};Dc=function(e,t){var n=re;try{return re=e,t()}finally{re=n}};Cl=function(e,t,n){switch(t){case"input":if(yl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=oi(r);if(!o)throw Error(E(90));ac(r),yl(r,o)}}}break;case"textarea":lc(e,n);break;case"select":t=n.value,t!=null&&Er(e,!!n.multiple,t,!1)}};mc=Os;gc=er;var _h={usingClientEntryPoint:!1,Events:[Fo,_r,oi,pc,fc,Os]},oo={findFiberByHostInstance:qn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},bh={bundleType:oo.bundleType,version:oo.version,rendererPackageName:oo.rendererPackageName,rendererConfig:oo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:un.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=yc(e),e===null?null:e.stateNode},findFiberByHostInstance:oo.findFiberByHostInstance||vh,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ao=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ao.isDisabled&&ao.supportsFiber))try{ei=ao.inject(bh),Yt=ao}catch{}var ao;bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_h;bt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ks(t))throw Error(E(200));return hh(e,t,null,n)};bt.createRoot=function(e,t){if(!Ks(e))throw Error(E(299));var n=!1,r="",o=Yp;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Vs(e,1,!1,null,null,n,!1,r,o),e[ln]=t.current,Do(e.nodeType===8?e.parentNode:e),new Ws(t)};bt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=yc(t),e=e===null?null:e.stateNode,e};bt.flushSync=function(e){return er(e)};bt.hydrate=function(e,t,n){if(!fi(t))throw Error(E(200));return mi(null,e,t,!0,n)};bt.hydrateRoot=function(e,t,n){if(!Ks(e))throw Error(E(405));var r=n!=null&&n.hydratedSources||null,o=!1,a="",i=Yp;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Qp(t,null,e,1,n??null,o,!1,a,i),e[ln]=t.current,Do(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new pi(t)};bt.render=function(e,t,n){if(!fi(t))throw Error(E(200));return mi(null,e,t,!1,n)};bt.unmountComponentAtNode=function(e){if(!fi(e))throw Error(E(40));return e._reactRootContainer?(er(function(){mi(null,null,e,!1,function(){e._reactRootContainer=null,e[ln]=null})}),!0):!1};bt.unstable_batchedUpdates=Os;bt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!fi(n))throw Error(E(200));if(e==null||e._reactInternals===void 0)throw Error(E(38));return mi(e,t,n,!1,r)};bt.version="18.3.1-next-f1338f8080-20240426"});var ef=Xt((H0,Xp)=>{"use strict";function Jp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jp)}catch(e){console.error(e)}}Jp(),Xp.exports=Zp()});var nf=Xt(Gs=>{"use strict";var tf=ef();Gs.createRoot=tf.createRoot,Gs.hydrateRoot=tf.hydrateRoot;var U0});var Uf=Xt(xi=>{"use strict";var i0=Gr(),l0=Symbol.for("react.element"),s0=Symbol.for("react.fragment"),d0=Object.prototype.hasOwnProperty,u0=i0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c0={key:!0,ref:!0,__self:!0,__source:!0};function Hf(e,t,n){var r,o={},a=null,i=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)d0.call(t,r)&&!c0.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:l0,type:e,key:a,ref:i,props:o,_owner:u0.current}}xi.Fragment=s0;xi.jsx=Hf;xi.jsxs=Hf});var Uo=Xt((ov,jf)=>{"use strict";jf.exports=Uf()});var q=Hn(Gr(),1),qf=Hn(nf(),1);var Qs=e=>e;function gi(e){if(typeof e!="string")return!1;let t=e.trim().toLowerCase();return t==="tr"||t==="turkish"||t.startsWith("tr-")||t.startsWith("tr_")}function wh(){try{let t=Reflect.get(globalThis,"g_PopupManager")?.GetExistingPopup?.("SP Desktop_uid0")?.window;if(t&&!t.closed&&t.document)return t.document}catch{}return null}function hi(e){try{let t=Reflect.get(globalThis,"g_strLanguage");if(typeof t=="string"&&t.trim())return gi(t)?"tr":"en";let n=e||(typeof document<"u"?document:null);if(n&&typeof n.cookie=="string"&&n.cookie){let s=n.cookie.match(/(?:^|;\s*)Steam_Language=([^;]+)/i);if(s&&s[1])return gi(decodeURIComponent(s[1]))?"tr":"en"}let r=Reflect.get(globalThis,"LocalizationManager"),o=r?.GetPreferredLocales?.()||r?.m_rgLocalesToUse;if(Array.isArray(o)&&o.length>0)return gi(o[0])?"tr":"en";let a=wh(),i=n?.documentElement?.lang||a?.documentElement?.lang||"";if(i)return gi(i)?"tr":"en";let l=a||n;if(l?.body){let s=(l.body.textContent||"").slice(0,1200);if(s.includes("MA\u011EAZA")||s.includes("K\xDCT\xDCPHANE")||s.includes("TOPLULUK")||s.includes("\u0130ndirmeleri Y\xF6net"))return"tr"}}catch{}return"en"}var rf={en:{card_title:"Download {game} (External)",tab_direct:"Direct",tab_torrents:"Torrents",choose_link:"Choose link ({count}):",all_links:"All Links ({count})",save_to:"Save to:",browse:"Browse...",browsing:"Browsing...",select_download_source:"Select a download source",select_torrent_source:"Select a torrent source",checking_sources:"Checking external sources...",no_direct_links:"No direct links found",no_torrents_found:"No torrents found",no_external_sources:"No external sources found.",open_plugin_settings:"Open Plugin Settings",plugin_settings:"Plugin Settings",configure_settings:"Configure Settings",debrid_settings:"Debrid Settings",setup_debrid:"Setup Debrid (TorBox / RD / AD)",direct_option_one:"{count} direct option",direct_option_many:"{count} direct options",torrent_option_one:"{count} torrent option",torrent_option_many:"{count} torrent options",btn_download:"Download",btn_aria2_queue:"aria2c (Steam Queue)",btn_open_browser:"Open in Browser",btn_send_to_provider:"Send to {provider}",btn_queueing:"Queueing...",btn_sending:"Sending...",btn_sending_to:"Sending to {provider}...",btn_opening:"Opening...",tip_send_magnet_dm:"Send magnet directly to {manager} instead of {provider}",tip_send_dm:"Send link directly to {manager}",badge_torrent:"Torrent",badge_cached:"\u26A1 Cached",badge_uncached:"Uncached",lbl_only_if_cached:"Only add cached torrents on TorBox",hint_only_if_cached:"Passes add_only_if_cached=true to TorBox so uncached torrents are rejected instead of queued.",badge_direct_link:"Direct link",badge_links_count:"{count} links",status_label:"Status:",status_checking:"Checking...",status_ready_direct:"Ready for direct download",status_seeders:"{count} seeders",tracker_zipping:"Zipping...",tracker_zip_download:"Zip & Download ({count} files)",tracker_download_via:"Download via {target}",tracker_refresh_tip:"Refresh Debrid status",tracker_dismiss_tip:"Dismiss tracker",msg_queued_aria2:"Queued in aria2c \u2014 track progress in Steam's bottom bar & Downloads page.",msg_queued_aria2_multi:"Queued {ok}/{total} links in aria2c (Steam Queue).",msg_queueing_aria2:"Queueing download in aria2c (Steam Queue)...",msg_queueing_aria2_multi:"Queueing {count} links in aria2c (Steam Queue)...",msg_save_folder_set:"Save folder set to {dir}",msg_sending_magnet:"Sending magnet to {provider}...",msg_added_torrent:"Added torrent to {provider}. Tracking progress below...",msg_zipping_torbox:"Zipping {count} files on TorBox & requesting download link...",msg_requesting_debrid:"Requesting download link from {provider}...",msg_sent_debrid:"Sent {provider} download link to {target}.",msg_opening_browser:"Opening in default browser...",msg_checking_link:"Checking link & sending to {manager}...",msg_sending_links:"Sending {count} links to {manager}...",msg_webpage_detected:"Web page detected (HTTP {status}) \u2014 opened in default browser.",msg_sent_to_manager:"Download sent to {manager}.",msg_sent_multi_manager:"Sent {count} links to {manager}.",msg_no_valid_links:"Selected entry has no valid download links.",ov_downloading:"DOWNLOADING",ov_extracting:"UNPACKING (HATCHZIP)",ov_paused:"PAUSED",ov_completed:"COMPLETED",ov_error:"DOWNLOAD ERROR",ov_queued:"QUEUED",ov_network:"NETWORK",ov_disk:"UNPACKING",ov_peak:"PEAK",ov_time_left:"TIME LEFT",ov_done:"Done",ov_downloaded:"DOWNLOADED",ov_unpacked:"UNPACKED",ov_complete:"COMPLETE",ov_paused_label:"Paused",ov_extracting_label:"Unpacking",ov_completed_label:"Completed",ov_direct_download:"Direct Download",ov_pause:"Pause",ov_resume:"Resume",ov_retry:"Retry",ov_retry_tip:"Refresh link and resume download",ov_schedule:"Schedule",ov_schedule_tip:"Schedule download start time",ov_scheduled_in:"Scheduled \xB7 starts in {eta}",ov_schedule_pick:"Start download in:",ov_schedule_at:"or at",ov_schedule_set:"Set Timer",ov_schedule_clear:"Cancel Timer",ov_open_folder:"Open Folder",ov_pause_tip:"Pause download",ov_resume_tip:"Resume download",ov_cancel_tip:"Cancel download",ov_remove_tip:"Remove from queue",ov_up_next:"Up Next",sec_hatchzip:"Auto-Extract Archives (HatchZip)",hint_hatchzip:"Automatically unpacks .zip / .7z / .rar downloads in-place with HatchZip as soon as aria2c finishes (progressively frees disk space so you don't need 2x storage).",lbl_hz_enable:"Auto-extract completed downloads with HatchZip",hint_hz_enable:"Runs HatchZip silently in the background right after a download hits 100% and tracks unpacking progress in Steam's Downloads page.",lbl_hz_keep:"Keep original archive (--keep-archive)",hint_hz_keep:"Off by default so HatchZip shrinks and removes the archive in-place while unpacking (saves disk space).",lbl_hz_path:"HatchZip Executable (hz.exe / hatchzip.exe)",btn_save_hz:"Save HatchZip Settings",badge_hz_found:"\u25CF HatchZip Ready",badge_hz_missing:"\u25CF Not Found",rv_free:"Free",rv_coming_soon:"Coming Soon",rv_coming_date:"Coming {date}",rv_loading:"Loading...",settings_title:"Steam External DL \u2014 Plugin Settings",settings_subtitle:"Manage Hydra JSON sources, choose your download manager (aria2c, FDM, IDM, JDownloader, etc.), and customize card styling.",btn_close:"Close",tab_sources:"Download Sources",tab_manager:"Download Manager",tab_debrid:"Debrid / Torrents",tab_appearance:"Appearance",badge_ready:"Ready",badge_setup:"Setup",badge_on:"On",badge_active:"Active",badge_local:"Local",badge_remote:"Remote",sec_add_sources:"Add Hydra JSON Download Sources",btn_browse_json:"Browse .json File(s)...",btn_selecting:"Selecting...",btn_open_sources_dir:"Open sources/ Folder",btn_rescan_folder:"Rescan Local Folder",btn_scanning:"Scanning...",ph_add_source:"Paste a .json file path, a folder of .json files, or a remote https://... URL",btn_add_source:"Add URL / Path",btn_adding:"Adding...",hint_drop_folder:"Local drop folder:",sec_registered_sources:"Registered Sources ({count})",btn_refresh_all:"Refresh All",btn_refreshing:"Refreshing...",ph_filter_sources:"Filter registered sources by name or path...",empty_loading_sources:"Loading configured sources...",empty_no_sources:"No download sources added yet. Click Browse .json File(s)... above to pick Hydra JSON files from your PC, paste a remote source URL, or drop files into sources/ and click Rescan Local Folder.",empty_no_filter_match:'No sources match "{query}".',meta_entries:"{count} entries",meta_updated:"Updated: {time}",meta_never:"Never",sec_open_mode:"How Links Open When Clicking Download",hint_open_mode:"Use Download Manager (FDM, IDM, etc.) or aria2c (Steam Queue) for direct downloads tracked right inside Steam's bottom bar and Downloads page, or Default Browser for web landing pages.",opt_download_manager:"Download Manager",opt_aria2_queue:"aria2c (Steam Queue)",opt_default_browser:"Default Browser",sec_download_location:"Download Location (aria2c / Steam Queue)",hint_download_location:"Choose the folder where aria2c (Steam Queue) saves downloaded files (you can also switch drives per-game directly on the Steam Store card).",btn_save:"Save",btn_saving:"Saving...",sec_search_dm:"Search PC for Download Managers",badge_dm_active:"\u25CF Active: {name}",badge_dm_missing:"\u25CF Not Configured",hint_search_dm:"Automatically scans Windows install folders, Registry, and PATH for FDM, Internet Download Manager (IDM), JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet, qBittorrent, and aria2c.",btn_search_dm:"Search for Download Managers",btn_searching_pc:"Searching PC...",btn_browse_exe:"Browse for .exe...",empty_no_dm:"No known download managers were automatically found on this PC. Click Browse for .exe... above to select any custom download manager executable.",btn_selected:"Selected",btn_use_this:"Use This",sec_active_dm_cfg:"Active Download Manager Configuration",lbl_display_name:"Display Name",lbl_exe_path:"Executable Path (.exe)",lbl_launch_args:"Launch Arguments (use {url} as placeholder)",btn_save_dm:"Save Download Manager",sec_debrid:"Cloud Debrid Service (for Torrents & Magnets)",badge_local_torrent:"Local Torrent Mode",hint_debrid:"Connect your own TorBox, Real-Debrid, or AllDebrid API key to cache/download magnets in the cloud, track live progress directly on the Steam Store page, and automatically send the finished direct link to your Download Manager.",lbl_debrid_provider:"Debrid Provider",opt_none_local:"None (Local)",lbl_api_key:"API Key ({provider})",ph_api_key:"Paste your API key here...",btn_show:"Show",btn_hide:"Hide",lbl_auto_send:"Auto-send to Download Manager when ready",hint_auto_send:"Automatically starts downloading the finished Debrid CDN link as soon as cloud progress reaches 100%.",btn_save_debrid:"Save Debrid Settings",btn_test_connection:"Test Connection",btn_testing:"Testing...",sec_card_theme:"Steam Store Card Theme",hint_auto_detected:"Auto-detected: {theme}",opt_theme_auto:"Auto",opt_theme_vanilla:"Vanilla Steam",opt_theme_space:"SpaceTheme",preview_title:"Download Example Game (External)",preview_vanilla_desc:"Vanilla Steam \u2014 Classic blue-slate gradient",preview_space_desc:"SpaceTheme \u2014 Matte dark charcoal & rounded controls",banner_open_mode_saved:'Primary button action set to "{label}".',banner_theme_saved:'Card theme set to "{theme}".',banner_dl_dir_saved:"Download folder set to {dir}",banner_removed_source:'Removed source "{name}".',upd_available_title:"Update Available: v{version}",upd_available_sub:"Current v{current} -> v{latest} on GitHub",upd_up_to_date:"Up to date (v{version})",upd_btn_check:"Check Updates",upd_btn_checking:"Checking...",upd_btn_update:"Update Now",upd_btn_updating:"Updating...",upd_btn_github:"GitHub",upd_btn_dismiss:"Dismiss",upd_done_restart:"Updated to v{version}! Restart Steam or reload plugins to apply.",upd_badge_pill:"\u2191 Update v{version}"},tr:{card_title:"{game} \u0130ndir (Harici)",tab_direct:"Do\u011Frudan",tab_torrents:"Torrentler",choose_link:"Ba\u011Flant\u0131 se\xE7 ({count}):",all_links:"T\xFCm Ba\u011Flant\u0131lar ({count})",save_to:"Kaydet:",browse:"G\xF6zat...",browsing:"Se\xE7iliyor...",select_download_source:"\u0130ndirme kayna\u011F\u0131 se\xE7in",select_torrent_source:"Torrent kayna\u011F\u0131 se\xE7in",checking_sources:"Harici kaynaklar kontrol ediliyor...",no_direct_links:"Do\u011Frudan ba\u011Flant\u0131 bulunamad\u0131",no_torrents_found:"Torrent bulunamad\u0131",no_external_sources:"Harici kaynak bulunamad\u0131.",open_plugin_settings:"Eklenti Ayarlar\u0131n\u0131 A\xE7",plugin_settings:"Eklenti Ayarlar\u0131",configure_settings:"Ayarlar\u0131 Yap\u0131land\u0131r",debrid_settings:"Debrid Ayarlar\u0131",setup_debrid:"Debrid Kur (TorBox / RD / AD)",direct_option_one:"{count} do\u011Frudan kaynak",direct_option_many:"{count} do\u011Frudan kaynak",torrent_option_one:"{count} torrent kayna\u011F\u0131",torrent_option_many:"{count} torrent kayna\u011F\u0131",btn_download:"\u0130ndir",btn_aria2_queue:"aria2c (Steam Kuyru\u011Fu)",btn_open_browser:"Taray\u0131c\u0131da A\xE7",btn_send_to_provider:"{provider} ile \u0130ndir",btn_queueing:"Ekleniyor...",btn_sending:"G\xF6nderiliyor...",btn_sending_to:"{provider} servisine g\xF6nderiliyor...",btn_opening:"A\xE7\u0131l\u0131yor...",tip_send_magnet_dm:"Magnet ba\u011Flant\u0131s\u0131n\u0131 {provider} yerine do\u011Frudan {manager} uygulamas\u0131na g\xF6nder",tip_send_dm:"Ba\u011Flant\u0131y\u0131 do\u011Frudan {manager} uygulamas\u0131na g\xF6nder",badge_torrent:"Torrent",badge_cached:"\u26A1 \xD6nbellekte",badge_uncached:"\xD6nbelleksiz",lbl_only_if_cached:"TorBox'ta yaln\u0131zca \xF6nbellekteki torrentleri ekle",hint_only_if_cached:"TorBox'a add_only_if_cached=true g\xF6nderir; b\xF6ylece \xF6nbellekte olmayan torrentler yanl\u0131\u015Fl\u0131kla kuyru\u011Fa eklenmez.",badge_direct_link:"Do\u011Frudan ba\u011Flant\u0131",badge_links_count:"{count} ba\u011Flant\u0131",status_label:"Durum:",status_checking:"Kontrol ediliyor...",status_ready_direct:"Do\u011Frudan indirmeye haz\u0131r",status_seeders:"{count} kaynak",tracker_zipping:"S\u0131k\u0131\u015Ft\u0131r\u0131l\u0131yor...",tracker_zip_download:"S\u0131k\u0131\u015Ft\u0131r ve \u0130ndir ({count} dosya)",tracker_download_via:"{target} ile \u0130ndir",tracker_refresh_tip:"Debrid durumunu yenile",tracker_dismiss_tip:"Takibi kapat",msg_queued_aria2:"aria2c kuyru\u011Funa eklendi \u2014 ilerlemeyi Steam alt \xE7ubu\u011Fundan ve \u0130ndirmeler sayfas\u0131ndan takip edebilirsiniz.",msg_queued_aria2_multi:"{ok}/{total} ba\u011Flant\u0131 aria2c (Steam Kuyru\u011Fu) i\xE7ine eklendi.",msg_queueing_aria2:"aria2c (Steam Kuyru\u011Fu) i\xE7ine ekleniyor...",msg_queueing_aria2_multi:"{count} ba\u011Flant\u0131 aria2c kuyru\u011Funa ekleniyor...",msg_save_folder_set:"\u0130ndirme klas\xF6r\xFC ayarland\u0131: {dir}",msg_sending_magnet:"Magnet {provider} servisine g\xF6nderiliyor...",msg_added_torrent:"Torrent {provider} servisine eklendi. \u0130lerleme a\u015Fa\u011F\u0131da takip ediliyor...",msg_zipping_torbox:"TorBox \xFCzerinde {count} dosya s\u0131k\u0131\u015Ft\u0131r\u0131l\u0131yor ve indirme ba\u011Flant\u0131s\u0131 al\u0131n\u0131yor...",msg_requesting_debrid:"{provider} \xFCzerinden indirme ba\u011Flant\u0131s\u0131 isteniyor...",msg_sent_debrid:"{provider} indirme ba\u011Flant\u0131s\u0131 {target} hedefine g\xF6nderildi.",msg_opening_browser:"Varsay\u0131lan taray\u0131c\u0131da a\xE7\u0131l\u0131yor...",msg_checking_link:"Ba\u011Flant\u0131 kontrol ediliyor ve {manager} uygulamas\u0131na g\xF6nderiliyor...",msg_sending_links:"{count} ba\u011Flant\u0131 {manager} uygulamas\u0131na g\xF6nderiliyor...",msg_webpage_detected:"Web sayfas\u0131 alg\u0131land\u0131 (HTTP {status}) \u2014 varsay\u0131lan taray\u0131c\u0131da a\xE7\u0131ld\u0131.",msg_sent_to_manager:"\u0130ndirme {manager} uygulamas\u0131na g\xF6nderildi.",msg_sent_multi_manager:"{count} ba\u011Flant\u0131 {manager} uygulamas\u0131na g\xF6nderildi.",msg_no_valid_links:"Se\xE7ilen \xF6\u011Fede ge\xE7erli indirme ba\u011Flant\u0131s\u0131 yok.",ov_downloading:"\u0130ND\u0130R\u0130L\u0130YOR",ov_extracting:"AYIKLANIYOR (HATCHZIP)",ov_paused:"DURAKLATILDI",ov_completed:"TAMAMLANDI",ov_error:"\u0130ND\u0130RME HATASI",ov_queued:"KUYRUKTA",ov_network:"A\u011E",ov_disk:"AYIKLAMA",ov_peak:"EN Y\xDCKSEK",ov_time_left:"KALAN S\xDCRE",ov_done:"Bitti",ov_downloaded:"\u0130ND\u0130R\u0130LD\u0130",ov_unpacked:"AYIKLANDI",ov_complete:"TAMAMLANDI",ov_paused_label:"Duraklat\u0131ld\u0131",ov_extracting_label:"Ay\u0131klan\u0131yor",ov_completed_label:"Tamamland\u0131",ov_direct_download:"Do\u011Frudan \u0130ndirme",ov_pause:"Duraklat",ov_resume:"Devam Et",ov_retry:"Tekrar Dene",ov_retry_tip:"Ba\u011Flant\u0131y\u0131 yenile ve kald\u0131\u011F\u0131 yerden devam et",ov_schedule:"Zamanla",ov_schedule_tip:"\u0130ndirme ba\u015Flang\u0131\xE7 zaman\u0131n\u0131 ayarla",ov_scheduled_in:"Zamanland\u0131 \xB7 {eta} sonra ba\u015Flayacak",ov_schedule_pick:"\u0130ndirmeyi ba\u015Flat:",ov_schedule_at:"veya saat",ov_schedule_set:"Ayarla",ov_schedule_clear:"Zamanlay\u0131c\u0131y\u0131 \u0130ptal Et",ov_open_folder:"Klas\xF6r\xFC A\xE7",ov_pause_tip:"\u0130ndirmeyi duraklat",ov_resume_tip:"\u0130ndirmeye devam et",ov_cancel_tip:"\u0130ndirmeyi iptal et",ov_remove_tip:"Kuyruktan kald\u0131r",ov_up_next:"S\u0131radaki",sec_hatchzip:"Ar\u015Fivleri Otomatik Ay\u0131kla (HatchZip)",hint_hatchzip:"aria2c indirmesi bitti\u011Fi anda .zip / .7z / .rar dosyalar\u0131n\u0131 HatchZip ile yerinde otomatik ay\u0131klar (ar\u015Fivi kademeli silerek 2 kat disk alan\u0131 gerektirmez).",lbl_hz_enable:"Tamamlanan indirmeleri HatchZip ile otomatik ay\u0131kla",hint_hz_enable:"\u0130ndirme %100'e ula\u015Ft\u0131\u011F\u0131nda HatchZip'i arka planda sessizce ba\u015Flat\u0131r ve ay\u0131klama ilerlemesini Steam \u0130ndirmeler sayfas\u0131nda g\xF6sterir.",lbl_hz_keep:"Orijinal ar\u015Fivi koru (--keep-archive)",hint_hz_keep:"Varsay\u0131lan olarak kapal\u0131d\u0131r; b\xF6ylece HatchZip ay\u0131klarken ar\u015Fivi yerinde k\xFC\xE7\xFClt\xFCp silerek disk alan\u0131ndan tasarruf eder.",lbl_hz_path:"HatchZip Uygulamas\u0131 (hz.exe / hatchzip.exe)",btn_save_hz:"HatchZip Ayarlar\u0131n\u0131 Kaydet",badge_hz_found:"\u25CF HatchZip Haz\u0131r",badge_hz_missing:"\u25CF Bulunamad\u0131",rv_free:"\xDCcretsiz",rv_coming_soon:"\xC7ok Yak\u0131nda",rv_coming_date:"\xC7\u0131k\u0131\u015F: {date}",rv_loading:"Y\xFCkleniyor...",settings_title:"Steam External DL \u2014 Eklenti Ayarlar\u0131",settings_subtitle:"Hydra JSON kaynaklar\u0131n\u0131 y\xF6netin, indirme y\xF6neticinizi (aria2c, FDM, IDM, JDownloader vb.) se\xE7in ve kart g\xF6r\xFCn\xFCm\xFCn\xFC \xF6zelle\u015Ftirin.",btn_close:"Kapat",tab_sources:"\u0130ndirme Kaynaklar\u0131",tab_manager:"\u0130ndirme Y\xF6neticisi",tab_debrid:"Debrid / Torrentler",tab_appearance:"G\xF6r\xFCn\xFCm",badge_ready:"Haz\u0131r",badge_setup:"Kurulum",badge_on:"A\xE7\u0131k",badge_active:"Aktif",badge_local:"Yerel",badge_remote:"Uzak",sec_add_sources:"Hydra JSON \u0130ndirme Kayna\u011F\u0131 Ekle",btn_browse_json:".json Dosyas\u0131 Se\xE7...",btn_selecting:"Se\xE7iliyor...",btn_open_sources_dir:"sources/ Klas\xF6r\xFCn\xFC A\xE7",btn_rescan_folder:"Yerel Klas\xF6r\xFC Tara",btn_scanning:"Taran\u0131yor...",ph_add_source:"Yerel .json dosya yolu, klas\xF6r yolu veya uzak https://... ba\u011Flant\u0131s\u0131 yap\u0131\u015Ft\u0131r\u0131n",btn_add_source:"URL / Yol Ekle",btn_adding:"Ekleniyor...",hint_drop_folder:"Yerel kaynak klas\xF6r\xFC:",sec_registered_sources:"Kay\u0131tl\u0131 Kaynaklar ({count})",btn_refresh_all:"T\xFCm\xFCn\xFC Yenile",btn_refreshing:"Yenileniyor...",ph_filter_sources:"Kay\u0131tl\u0131 kaynaklar\u0131 ada veya yola g\xF6re filtrele...",empty_loading_sources:"Yap\u0131land\u0131r\u0131lm\u0131\u015F kaynaklar y\xFCkleniyor...",empty_no_sources:"Hen\xFCz indirme kayna\u011F\u0131 eklenmedi. Bilgisayar\u0131n\u0131zdan Hydra JSON dosyalar\u0131 se\xE7mek i\xE7in yukar\u0131daki .json Dosyas\u0131 Se\xE7... d\xFC\u011Fmesine t\u0131klay\u0131n, uzak URL yap\u0131\u015Ft\u0131r\u0131n veya sources/ klas\xF6r\xFCne b\u0131rak\u0131p Yerel Klas\xF6r\xFC Tara deyin.",empty_no_filter_match:'"{query}" ile e\u015Fle\u015Fen kaynak yok.',meta_entries:"{count} kay\u0131t",meta_updated:"G\xFCncellendi: {time}",meta_never:"Hi\xE7",sec_open_mode:"\u0130ndir'e T\u0131kland\u0131\u011F\u0131nda Ba\u011Flant\u0131 Nas\u0131l A\xE7\u0131ls\u0131n",hint_open_mode:"Steam i\xE7inde canl\u0131 takip edilen indirmeler i\xE7in aria2c (Steam Kuyru\u011Fu), harici uygulamalar i\xE7in \u0130ndirme Y\xF6neticisi (FDM, IDM vb.) veya web sayfalar\u0131 i\xE7in Varsay\u0131lan Taray\u0131c\u0131 se\xE7in.",opt_download_manager:"\u0130ndirme Y\xF6neticisi",opt_aria2_queue:"aria2c (Steam Kuyru\u011Fu)",opt_default_browser:"Varsay\u0131lan Taray\u0131c\u0131",sec_download_location:"\u0130ndirme Konumu (aria2c / Steam Kuyru\u011Fu)",hint_download_location:"aria2c (Steam Kuyru\u011Fu) indirmelerinin kaydedilece\u011Fi klas\xF6r\xFC se\xE7in (oyun baz\u0131nda Steam Ma\u011Faza kart\u0131ndan da de\u011Fi\u015Ftirebilirsiniz).",btn_save:"Kaydet",btn_saving:"Kaydediliyor...",sec_search_dm:"Bilgisayarda \u0130ndirme Y\xF6neticisi Ara",badge_dm_active:"\u25CF Aktif: {name}",badge_dm_missing:"\u25CF Yap\u0131land\u0131r\u0131lmad\u0131",hint_search_dm:"Windows kurulum klas\xF6rlerini, Kay\u0131t Defteri'ni ve PATH'i FDM, IDM, JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet, qBittorrent ve aria2c i\xE7in otomatik tarar.",btn_search_dm:"\u0130ndirme Y\xF6neticilerini Ara",btn_searching_pc:"PC Taran\u0131yor...",btn_browse_exe:".exe Se\xE7...",empty_no_dm:"Bilgisayarda bilinen bir indirme y\xF6neticisi otomatik bulunamad\u0131. \xD6zel bir uygulama se\xE7mek i\xE7in yukar\u0131daki .exe Se\xE7... d\xFC\u011Fmesini kullan\u0131n.",btn_selected:"Se\xE7ili",btn_use_this:"Bunu Kullan",sec_active_dm_cfg:"Aktif \u0130ndirme Y\xF6neticisi Yap\u0131land\u0131rmas\u0131",lbl_display_name:"G\xF6r\xFCnen Ad",lbl_exe_path:"Uygulama Yolu (.exe)",lbl_launch_args:"Ba\u015Flatma Arg\xFCmanlar\u0131 (yer tutucu olarak {url} kullan\u0131n)",btn_save_dm:"\u0130ndirme Y\xF6neticisini Kaydet",sec_debrid:"Bulut Debrid Servisi (Torrent ve Magnetler \u0130\xE7in)",badge_local_torrent:"Yerel Torrent Modu",hint_debrid:"Magnet ba\u011Flant\u0131lar\u0131n\u0131 bulutta \xF6nbelle\u011Fe almak/indirmek, ilerlemeyi do\u011Frudan Steam Ma\u011Faza sayfas\u0131nda takip etmek ve bitince otomatik indirmek i\xE7in kendi TorBox, Real-Debrid veya AllDebrid API anahtar\u0131n\u0131z\u0131 ba\u011Flay\u0131n.",lbl_debrid_provider:"Debrid Sa\u011Flay\u0131c\u0131",opt_none_local:"Yok (Yerel)",lbl_api_key:"API Anahtar\u0131 ({provider})",ph_api_key:"API anahtar\u0131n\u0131z\u0131 buraya yap\u0131\u015Ft\u0131r\u0131n...",btn_show:"G\xF6ster",btn_hide:"Gizle",lbl_auto_send:"Haz\u0131r oldu\u011Funda otomatik indir",hint_auto_send:"Bulut ilerlemesi %100'e ula\u015Ft\u0131\u011F\u0131nda tamamlanan Debrid CDN ba\u011Flant\u0131s\u0131n\u0131 otomatik olarak indirmeye ba\u015Flar.",btn_save_debrid:"Debrid Ayarlar\u0131n\u0131 Kaydet",btn_test_connection:"Ba\u011Flant\u0131y\u0131 Test Et",btn_testing:"Test Ediliyor...",sec_card_theme:"Steam Ma\u011Faza Kart Temas\u0131",hint_auto_detected:"Otomatik alg\u0131lanan: {theme}",opt_theme_auto:"Otomatik",opt_theme_vanilla:"Vanilla Steam",opt_theme_space:"SpaceTheme",preview_title:"\xD6rnek Oyun \u0130ndir (Harici)",preview_vanilla_desc:"Vanilla Steam \u2014 Klasik mavi-gri gradyan",preview_space_desc:"SpaceTheme \u2014 Mat koyu k\xF6m\xFCr ve yuvarlat\u0131lm\u0131\u015F kontroller",banner_open_mode_saved:'Birincil indirme y\xF6ntemi "{label}" olarak ayarland\u0131.',banner_theme_saved:'Kart temas\u0131 "{theme}" olarak ayarland\u0131.',banner_dl_dir_saved:"\u0130ndirme klas\xF6r\xFC ayarland\u0131: {dir}",banner_removed_source:'"{name}" kayna\u011F\u0131 kald\u0131r\u0131ld\u0131.',upd_available_title:"G\xFCncelleme Mevcut: v{version}",upd_available_sub:"Mevcut v{current} -> GitHub'da v{latest}",upd_up_to_date:"G\xFCncel (v{version})",upd_btn_check:"G\xFCncellemeleri Denetle",upd_btn_checking:"Denetleniyor...",upd_btn_update:"\u015Eimdi G\xFCncelle",upd_btn_updating:"G\xFCncelleniyor...",upd_btn_github:"GitHub",upd_btn_dismiss:"Kapat",upd_done_restart:"v{version} s\xFCr\xFCm\xFCne g\xFCncellendi! Uygulamak i\xE7in Steam'i yeniden ba\u015Flat\u0131n.",upd_badge_pill:"\u2191 G\xFCncelle v{version}"}};function d(e,t,n){let r=hi(n),o=rf[r][e]??rf.en[e]??e;if(t)for(let[a,i]of Object.entries(t))o=o.replace(new RegExp(`\\{${a}\\}`,"g"),String(i));return o}var Be="aria2-steam-bottom-bar",Bn="aria2-steam-downloads-card",of="aria2-steam-overlay-styles",pn="data-aria2-hide-native-top",Jt="data-aria2-hide-native-status",cf="sedl_aria2_schedules_v1",xh=1e3,Ho=36,ot=new Map,rr=null,Hr=[];function kh(){try{let e=window.localStorage?.getItem(cf);if(!e)return;let t=JSON.parse(e);if(!t||typeof t!="object")return;let n=Date.now();for(let[r,o]of Object.entries(t))typeof o=="number"&&o>n-6e4&&ot.set(r,o)}catch{}}function or(){try{let e={};ot.forEach((t,n)=>{e[n]=t}),window.localStorage?.setItem(cf,JSON.stringify(e))}catch{}}function Sh(e){let t=Math.max(0,Math.ceil(e/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60,a=i=>String(i).padStart(2,"0");return n>0?`${a(n)}:${a(r)}:${a(o)}`:`${a(r)}:${a(o)}`}var vi={DownloadsPage:"_1bq4x9pa4-9RLY-dXWUZTp",TopSection:"_373v1eWNyaPKhgnea9FZSt"},Ys=null,Zs=null,Ur=new Map;function Ch(e){let t=Ur.get(e.gid);t||(t={peakBps:0,history:new Array(Ho).fill(0)},Ur.set(e.gid,t));let n=e.status==="active"||e.status==="extracting"?Math.max(0,e.speed_bps):0;return n>t.peakBps&&(t.peakBps=n),t.history.push(n),t.history.length>Ho&&t.history.splice(0,t.history.length-Ho),t}function Eh(e){Ur.forEach((t,n)=>{e.has(n)||Ur.delete(n)})}function Nh(){if(Ys)return Ys;try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.DownloadsPage=="string"&&typeof t.TopSection=="string"));if(e?.DownloadsPage)return Ys=e,e}}catch{}return vi}function Dh(){if(Zs)return Zs;let e={};try{if(typeof void 0=="function"){let t=(void 0)(n=>!!(n&&(typeof n.DownloadStatusContent=="string"||typeof n.DetailedDownloadProgress=="string"||typeof n.BottomBar=="string"&&(typeof n.DownloadStatus=="string"||typeof n.AddGameButton=="string"||typeof n.FriendsButton=="string"||typeof n.Queue=="string"))));if(t)return Object.assign(e,t),Zs=e,e}}catch{}return e}function ct(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"0 B";let n=["B","KB","MB","GB","TB"],r=t,o=0;for(;r>=1024&&o<n.length-1;)r/=1024,o++;if(o===0)return`${Math.round(r)} B`;let a=r>=100?0:r>=10?1:2;return`${r.toFixed(a)} ${n[o]}`}function Js(e,t){if(t)return"100%";let n=Math.max(0,Math.min(99.9,e));return n<10?`${n.toFixed(1)}%`:`${Math.floor(n)}%`}function Mh(e,t,n){if(e<=0||t>=e||n<=0)return"--";let r=Math.ceil((e-t)/n);if(!Number.isFinite(r)||r<=0)return"--";let o=Math.floor(r/3600),a=Math.floor(r%3600/60),i=r%60;return o>0?`${o}h ${a}m`:a>0?`${a}m ${i}s`:`${i}s`}function yi(e){return e.game_title&&e.game_title.trim()?e.game_title.trim():e.name}function pf(e){let t=[],n=r=>{let o=(r||"").trim();o&&!t.includes(o)&&t.push(o)};return n(e.image_url),e.app_id&&(n(`https://cdn.akamai.steamstatic.com/steam/apps/${e.app_id}/header.jpg`),n(`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${e.app_id}/header.jpg`),n(`https://cdn.cloudflare.steamstatic.com/steam/apps/${e.app_id}/capsule_616x353.jpg`)),t}function Th(e){let t=(e.dir||"").replace(/\//g,"\\").trim();return t&&e.game_title?t:e.total_bytes>0?ct(e.total_bytes):t||e.name}var af=`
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
#${Be} {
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

#${Be}.aria2-pill-centered {
  position: absolute !important;
  left: 50% !important;
  top: 50% !important;
  transform: translate(-50%, -50%) !important;
  margin: 0 !important;
  z-index: 30 !important;
}

/* Custom bar inserted directly inside SpaceTheme's Userpanel (between User Profile & Notifications row) */
#${Be}.aria2-pill-stacked {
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

#${Be}.aria2-pill-stacked:hover {
  background: rgb(var(--st-color-1, 34, 40, 52)) !important;
  border-color: rgba(26, 159, 255, 0.38) !important;
}

/* Give SpaceTheme's game list extra bottom breathing room while our bar is expanded inside Userpanel */
body:has(.userpanel-buttoncontainer):has(#${Be}.aria2-pill-stacked) ._1ijTaXJJA5YWl_fW2IxcaT {
  margin-bottom: calc(90px + 6px + 52px + 16px) !important;
}

#${Be}.aria2-pill-floating {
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

#${Be}.aria2-pill-stacked .aria2-pill-name {
  max-width: none;
  flex: 1;
  min-width: 0;
  font-size: 12px;
  font-weight: 500;
  color: #d8dee9;
}

#${Be}.aria2-pill-stacked .aria2-pill-track {
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
}

#${Be}.aria2-pill-stacked .aria2-pill-speed {
  font-size: 11px;
}

#${Be}.aria2-pill-stacked .aria2-pill-pct {
  font-size: 11.5px;
}

#${Be} * {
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
#${Bn} {
  margin: 14px 24px 16px 24px;
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

#${Bn} * {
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
`;function lf(){let e=[],t=n=>{n&&!e.includes(n)&&e.push(n)};try{let n=Reflect.get(globalThis,"g_PopupManager");if(n){let r=n.GetExistingPopup?.("SP Desktop_uid0")?.window;r&&!r.closed&&t(r.document);let o=n.GetExistingPopup?.("SP BPM_uid0")?.window;o&&!o.closed&&t(o.document);let a=n.GetPopups?.();if(Array.isArray(a))for(let l of a)l?.window&&!l.window.closed&&t(l.window.document);let i=n.m_mapPopups;i&&typeof i.forEach=="function"&&i.forEach(l=>{l?.window&&!l.window.closed&&t(l.window.document)})}}catch{}return typeof document<"u"&&document&&t(document),e}function ff(e){if(!e||!e.head)return;let t=e.getElementById(of);t||(t=e.createElement("style"),t.id=of,e.head.appendChild(t)),t.textContent!==af&&(t.textContent=af)}function Lh(e){for(let t of e)t.querySelectorAll(`[${pn}="1"]`).forEach(n=>{n.removeAttribute(pn)}),t.querySelectorAll(`[${Jt}="1"]`).forEach(n=>{n.removeAttribute(Jt)})}function sf(e){for(let t of e)t.querySelectorAll(`[${pn}="1"]`).forEach(r=>r.removeAttribute(pn))}function df(e){for(let t of e)t.querySelectorAll(`[${Jt}="1"]`).forEach(r=>r.removeAttribute(Jt))}function jr(e,t){for(let n of e){let r=n.getElementById(t);r?.parentNode&&r.parentNode.removeChild(r)}}function _i(e){try{let t=e.ownerDocument?.defaultView,n=e.getBoundingClientRect();if(n.width<40||n.height<14)return!1;if(t){if(n.right<=0||n.bottom<=0||n.left>=t.innerWidth||n.top>=t.innerHeight)return!1;let a=t.getComputedStyle(e);if(a&&(a.display==="none"||a.visibility==="hidden"||Number(a.opacity)<=.05))return!1}let r=e.checkVisibility;if(typeof r=="function"&&!r.call(e,{checkOpacity:!0,checkVisibilityCSS:!0}))return!1;let o=e.ownerDocument;if(o&&typeof o.elementFromPoint=="function"){let a=Math.max(1,Math.min((t?.innerWidth||1e3)-1,n.left+n.width/2)),i=Math.max(1,Math.min((t?.innerHeight||800)-1,n.top+n.height/2)),l=o.elementFromPoint(a,i);if(l&&l!==e&&!e.contains(l)&&!l.contains(e))return!1}return!0}catch{return!1}}function Ph(){try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.AccountMenu=="string"&&(typeof t.NotificationsButton=="string"||typeof t.AnnouncementButton=="string"||typeof t.TitleBarControls=="string"||typeof t.Avatar=="string")));if(e?.AccountMenu)return e.AccountMenu}}catch{}return""}function Ah(e){let t=Ph();if(t)for(let n of e){let r=n.defaultView;if(!r)continue;let o=n.querySelector(`.${t}`);if(!o||!_i(o))continue;let a=o.getBoundingClientRect();if(a.left<r.innerWidth*.35&&a.bottom>=r.innerHeight-220&&a.height>=24&&a.height<=80)return{doc:n,profileEl:o}}for(let n of e){let r=n.defaultView;if(!r)continue;let o=n.querySelectorAll("img");for(let a=0;a<o.length;a++){let i=o[a],l=(i.currentSrc||i.src||"").toLowerCase(),s=i.getBoundingClientRect();if(s.width<20||s.width>56||s.height<20||s.height>56||Math.abs(s.width-s.height)>8||s.left>120||s.bottom<r.innerHeight-200||s.bottom>r.innerHeight-24||l&&!l.includes("avatar")&&!l.includes("steamcommunity")&&!l.includes("steamstatic"))continue;let p=i,h=i.parentElement;for(let y=0;y<6&&h&&h!==n.body;y++){let x=h.getBoundingClientRect();if(x.width<=360&&x.height<=76&&x.left<140)p=h,h=h.parentElement;else break}let m=p.getBoundingClientRect();if(m.width>=120&&m.height>=26&&_i(p))return{doc:n,profileEl:p}}}return null}function zh(e){for(let o of e){let a=o.querySelector(".userpanel-buttoncontainer");if(a&&a.parentElement&&_i(a))return{doc:o,container:a.parentElement,insertBefore:a,stacked:!0}}let t=Ah(e);if(t){let{doc:o,profileEl:a}=t,i=o.defaultView,l=a.parentElement;if(l&&i){let s=i.getComputedStyle(a),p=i.getComputedStyle(l),h=s.position==="fixed"||s.position==="absolute",m=p.display.includes("flex")&&p.flexDirection==="row"&&p.flexWrap==="nowrap";if(!h&&!m)return{doc:o,container:l,insertAfter:a,flexOrder:s.order&&s.order!=="0"?s.order:"",stacked:!0};let y=a.getBoundingClientRect();return{doc:o,container:o.body,stacked:!0,floating:!0,floatRect:{left:Math.max(6,Math.round(y.left)),top:Math.round(y.bottom+4),width:Math.max(180,Math.round(y.width))}}}}let n=Dh(),r=[n.BottomBar?`.${n.BottomBar}`:"",n.BottomBarContainer?`.${n.BottomBarContainer}`:"",'[class*="bottombar_BottomBar_"]'].filter(Boolean);for(let o of e){let a=o.defaultView?.innerHeight||0;for(let i of r){let l=o.querySelector(i);if(l&&_i(l)){let s=l.getBoundingClientRect();if(a>0&&s.bottom<a-260)continue;let p=s.width>0&&s.width<380,h=null;if(!p&&(n.DownloadStatus&&(h=l.querySelector(`.${n.DownloadStatus}`)),h||(h=l.querySelector('[class*="DownloadStatus"]')),!h)){let m=Array.from(l.children);for(let y of m){if(y.id===Be)continue;let x=(y.textContent||"").trim();if(/manage downloads|downloading|starting download/i.test(x)){h=y;break}}}return{doc:o,container:l,hideCenterEl:h,stacked:p,centered:!p}}}}for(let o of e)if(o.body&&o.defaultView&&o.defaultView.innerWidth>=400&&o.defaultView.innerHeight>=300)return{doc:o,container:o.body,stacked:!0,floating:!0};return null}function Rh(e){let t=Nh(),n=[t.DownloadsPage?`.${t.DownloadsPage}`:"",`.${vi.DownloadsPage}`,'[class*="downloads_DownloadsPage_"]','[class*="downloadgraph_"]'].filter(Boolean),r=[t.TopSection?`:scope > .${t.TopSection}`:"",`:scope > .${vi.TopSection}`,t.TopSection?`.${t.TopSection}`:"",`.${vi.TopSection}`].filter(Boolean);for(let o of e)for(let a of n){let i=o.querySelector(a);if(i){let l=null;for(let s of r)if(l=i.querySelector(s),l)break;return{doc:o,container:i,topSection:l}}}return null}function Bh(e){let t=(e.textContent||"").replace(/\s+/g," ").trim();if(!t)return!0;let n=/NETWORK\s*0\s*B\/s/i.test(t),r=/DISK USAGE\s*0\s*B\/s/i.test(t),o=/\b\d+%\b/.test(t)&&/DOWNLOADING|VERIFYING|INSTALLING|PATCHING/i.test(t);return n&&r&&!o}function Ih(e){let t=e;if(typeof e=="string")try{t=JSON.parse(e)}catch{return[]}return Array.isArray(t)?t.filter(n=>!!(n&&typeof n=="object")).map(n=>({gid:String(n.gid??""),name:String(n.name??"Download"),dir:n.dir?String(n.dir):"",extract_dir:n.extract_dir?String(n.extract_dir):"",extracted:!!n.extracted,game_title:n.game_title?String(n.game_title):"",app_id:n.app_id?String(n.app_id):"",image_url:n.image_url?String(n.image_url):"",status:String(n.status??"waiting").toLowerCase(),total_bytes:Number(n.total_bytes??0)||0,completed_bytes:Number(n.completed_bytes??0)||0,speed_bps:Math.max(0,Number(n.speed_bps??0)||0),progress:Math.max(0,Math.min(100,Number(n.progress??0)||0))})).filter(n=>n.gid.length>0&&n.status!=="removed"):[]}function cn(e,t){let n="http://www.w3.org/2000/svg",r=e.createElementNS(n,"svg");if(r.setAttribute("width","15"),r.setAttribute("height","15"),r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("fill","none"),r.setAttribute("stroke","currentColor"),r.setAttribute("stroke-width","2.2"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),t==="clock"){let o=e.createElementNS(n,"circle");o.setAttribute("cx","12"),o.setAttribute("cy","12"),o.setAttribute("r","9");let a=e.createElementNS(n,"polyline");return a.setAttribute("points","12 7 12 12 15.5 14"),r.appendChild(o),r.appendChild(a),r}if(t==="pause"){let o=e.createElementNS(n,"rect");o.setAttribute("x","6"),o.setAttribute("y","4"),o.setAttribute("width","4"),o.setAttribute("height","16"),o.setAttribute("fill","currentColor");let a=e.createElementNS(n,"rect");a.setAttribute("x","14"),a.setAttribute("y","4"),a.setAttribute("width","4"),a.setAttribute("height","16"),a.setAttribute("fill","currentColor"),r.appendChild(o),r.appendChild(a)}else if(t==="play"){let o=e.createElementNS(n,"polygon");o.setAttribute("points","6 4 20 12 6 20 6 4"),o.setAttribute("fill","currentColor"),r.appendChild(o)}else if(t==="cancel"){let o=e.createElementNS(n,"line");o.setAttribute("x1","18"),o.setAttribute("y1","6"),o.setAttribute("x2","6"),o.setAttribute("y2","18");let a=e.createElementNS(n,"line");a.setAttribute("x1","6"),a.setAttribute("y1","6"),a.setAttribute("x2","18"),a.setAttribute("y2","18"),r.appendChild(o),r.appendChild(a)}else{let o=e.createElementNS(n,"path");o.setAttribute("d","M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4");let a=e.createElementNS(n,"polyline");a.setAttribute("points","7 10 12 15 17 10");let i=e.createElementNS(n,"line");i.setAttribute("x1","12"),i.setAttribute("y1","15"),i.setAttribute("x2","12"),i.setAttribute("y2","3"),r.appendChild(o),r.appendChild(a),r.appendChild(i)}return r}function $h(e,t,n,r){let o="http://www.w3.org/2000/svg",a=e.createElementNS(o,"svg");a.setAttribute("class","aria2-graph-svg"),a.setAttribute("viewBox",`0 0 ${Ho*4} 36`),a.setAttribute("preserveAspectRatio","none");let i=Math.max(n,...t,1),l=r?"#d9a441":"#1a9fff";for(let s=0;s<t.length;s++){let p=Math.max(0,Math.min(1,t[s]/i)),h=t[s]>0?Math.max(2,Math.round(p*34)):1,m=e.createElementNS(o,"rect");m.setAttribute("x",String(s*4)),m.setAttribute("y",String(36-h)),m.setAttribute("width","2.6"),m.setAttribute("height",String(h)),m.setAttribute("rx","1"),m.setAttribute("fill",l),m.setAttribute("opacity",t[s]>0?String(.45+.55*p):"0.14"),a.appendChild(m)}return a}function uf(e,t,n,r){let o=e.createElement("div");o.className=n?"aria2-thumb-wrap":"aria2-cover-wrap";let a=pf(t),i=0,l=()=>{o.textContent="";let p=e.createElement("div");p.className="aria2-cover-placeholder",p.appendChild(cn(e,"download")),o.appendChild(p)};if(a.length===0)return l(),o;let s=e.createElement("img");return s.className="aria2-cover-img",s.alt=yi(t),s.src=a[0],s.addEventListener("load",()=>{r&&s.src&&r(s.src)}),s.addEventListener("error",()=>{i+=1,i<a.length?s.src=a[i]:l()}),o.appendChild(s),o}var Tt=null;function Fh(e,t,n,r){let o=t.filter(I=>I.status==="active"||I.status==="extracting"||I.status==="waiting"||I.status==="paused");if(o.length===0){Tt=null,df(e),jr(e,Be);return}let a=zh(e);if(!a){Tt=null,df(e),jr(e,Be);return}let{doc:i,container:l,insertAfter:s,insertBefore:p,hideCenterEl:h,flexOrder:m,stacked:y,centered:x,floating:w,floatRect:k}=a;ff(i);for(let I of e)if(I!==i){let ne=I.getElementById(Be);ne?.parentNode&&ne.parentNode.removeChild(ne),I.querySelectorAll(`[${Jt}="1"]`).forEach(X=>{X.removeAttribute(Jt)})}if(i.querySelectorAll(`[${Jt}="1"]`).forEach(I=>{I!==h&&I.removeAttribute(Jt)}),x){let I=i.defaultView;I&&I.getComputedStyle(l).position==="static"&&(l.style.position="relative"),h&&h.setAttribute(Jt,"1")}let $=o.find(I=>I.status==="active"||I.status==="extracting")||o[0],g=yi($),f=$.status==="paused",v=$.status==="extracting",b=o.reduce((I,ne)=>I+(ne.status==="active"||ne.status==="extracting"?ne.speed_bps:0),0),N=hi(i),L=Js($.progress,!1),T=f?d("ov_paused_label",void 0,i):v?b>0?`${ct(b)}/s`:d("ov_extracting_label",void 0,i):`${ct(b)}/s`,R=`${N}|${$.gid}|${$.status}|${y?"S":"H"}|${x?"C":"N"}|${w?"F":"I"}`,P=I=>{p&&p.parentNode===l?I.nextSibling!==p&&p.insertAdjacentElement("beforebegin",I):s&&s.parentNode===l?s.nextSibling!==I&&s.insertAdjacentElement("afterend",I):I.parentNode!==l&&l.appendChild(I),I.style.order=m||"",w&&k?(I.style.setProperty("left",`${k.left}px`,"important"),I.style.setProperty("top",`${k.top}px`,"important"),I.style.setProperty("bottom","auto","important"),I.style.setProperty("width",`${k.width}px`,"important")):(I.style.removeProperty("left"),I.style.removeProperty("top"),I.style.removeProperty("bottom"),I.style.removeProperty("width"))},M=i.getElementById(Be);if(!M||M.parentNode!==l||!Tt||Tt.sig!==R){M||(M=i.createElement("div"),M.id=Be,M.setAttribute("role","status"),M.addEventListener("click",()=>{try{Reflect.get(globalThis,"SteamClient")?.URL?.ExecuteSteamURL?.("steam://open/downloads")}catch{}})),P(M),M.className=y?w?"aria2-pill-stacked aria2-pill-floating":"aria2-pill-stacked":x?"aria2-pill-centered":"",M.textContent="";let I=i.createElement("span");I.className="aria2-pill-name";let ne=i.createElement("span");ne.className="aria2-pill-track";let X=i.createElement("span");X.className=`aria2-pill-fill${v?" aria2-fill-extracting":f?" aria2-fill-paused":""}`,ne.appendChild(X);let Se=i.createElement("span");Se.className="aria2-pill-pct";let ee=i.createElement("span");ee.className=`aria2-pill-speed${v?" aria2-speed-extracting":f?" aria2-speed-paused":""}`;let Pe=i.createElement("button");Pe.type="button",Pe.className="aria2-pill-toggle",Pe.title=f?d("ov_resume_tip",void 0,i):d("ov_pause_tip",void 0,i),Pe.setAttribute("aria-label",Pe.title),Pe.textContent=f?"\u25B6":"\u275A\u275A",Pe.addEventListener("click",pe=>{pe.stopPropagation(),pe.preventDefault(),(f?n.resume($.gid):n.pause($.gid)).finally(r)});let Ze=i.createElement("span");if(Ze.className="aria2-pill-extra",y){let pe=i.createElement("div");pe.className="aria2-stacked-top";let le=i.createElement("div");le.className="aria2-stacked-right",le.appendChild(ee),le.appendChild(Se),le.appendChild(Ze),le.appendChild(Pe),pe.appendChild(I),pe.appendChild(le),M.appendChild(pe),M.appendChild(ne)}else{let pe=i.createElement("span");pe.className="aria2-badge",pe.textContent="aria2",M.appendChild(pe),M.appendChild(I),M.appendChild(ne),M.appendChild(Se),M.appendChild(ee),M.appendChild(Pe),M.appendChild(Ze)}Tt={sig:R,nameEl:I,fillEl:X,pctEl:Se,speedEl:ee,extraEl:Ze}}else P(M);M.title=`${g} \u2014 ${ct($.completed_bytes)}${$.total_bytes>0?` / ${ct($.total_bytes)}`:""} (${L} \xB7 ${T})`,Tt.nameEl.textContent=g,Tt.fillEl.style.width=`${$.progress}%`,Tt.pctEl.textContent=L,Tt.speedEl.textContent=T,Tt.extraEl.textContent=o.length>1?`+${o.length-1}`:"",Tt.extraEl.style.display=o.length>1?"":"none"}var je=null;function Oh(e,t,n,r){if(t.length===0){je=null,sf(e),jr(e,Bn);return}let o=Rh(e);if(!o){je=null,sf(e),jr(e,Bn);return}let{doc:a,container:i,topSection:l}=o;ff(a);for(let P of e)if(P!==a){let M=P.getElementById(Bn);M?.parentNode&&M.parentNode.removeChild(M),P.querySelectorAll(`[${pn}="1"]`).forEach(ne=>ne.removeAttribute(pn))}l&&(Bh(l)?l.setAttribute(pn,"1"):l.removeAttribute(pn));let s=a.getElementById(Bn);s?(s.parentNode!==i||i.firstElementChild!==s)&&i.prepend(s):(s=a.createElement("section"),s.id=Bn,s.setAttribute("aria-label","Active Download"),i.prepend(s));let p=P=>P==="active"?0:P==="extracting"?1:P==="paused"?2:P==="waiting"?3:P==="complete"?4:5,h=[...t].sort((P,M)=>p(P.status)-p(M.status)),m=h[0],y=h.slice(1),x=hi(a),w=ot.has(m.gid),k=rr===m.gid,$=x+"|"+(w?"S1":"S0")+"|"+(k?"P1":"P0")+"|"+h.map(P=>`${P.gid}:${P.status}:${P.extracted?"1":"0"}:${P.image_url||""}:${P.game_title||P.name}`).join("|"),g=m.status==="active",f=m.status==="extracting",v=m.status==="paused",b=m.status==="complete",N=m.status==="error",L=Ur.get(m.gid)||{peakBps:m.speed_bps,history:new Array(Ho).fill(0)};if(!je||je.sig!==$||s.childElementCount===0){s.textContent="";let P=a.createElement("div");P.className="aria2-hero";let M=a.createElement("div");M.className="aria2-hero-bg";let I=pf(m)[0];I&&(M.style.backgroundImage=`url("${I}")`),P.appendChild(M);let ne=a.createElement("div");ne.className="aria2-hero-top";let X=a.createElement("div");X.className="aria2-hero-left",X.appendChild(uf(a,m,!1,B=>{M.style.backgroundImage=`url("${B}")`}));let Se=a.createElement("div");Se.className="aria2-hero-info";let ee=a.createElement("div");ee.className=`aria2-hero-kicker${f?" aria2-kicker-extracting":v?" aria2-kicker-paused":b?" aria2-kicker-complete":N?" aria2-kicker-error":""}`,ee.textContent=g?d("ov_downloading",void 0,a):f?d("ov_extracting",void 0,a):v?d("ov_paused",void 0,a):b?d("ov_completed",void 0,a):N?d("ov_error",void 0,a):d("ov_queued",void 0,a);let Pe=a.createElement("h2");Pe.className="aria2-hero-title";let Ze=yi(m);Pe.textContent=Ze,Pe.title=`${Ze}
${m.name}`;let pe=a.createElement("div");pe.className="aria2-hero-sub",pe.textContent=Th(m),pe.title=m.name,Se.appendChild(ee),Se.appendChild(Pe),Se.appendChild(pe),X.appendChild(Se);let le=a.createElement("div");le.className="aria2-telemetry";let Lt=a.createElement("div");Lt.className="aria2-stat-group";let te=(B,Ne)=>{let oe=a.createElement("div");oe.className="aria2-stat";let ae=a.createElement("div");ae.className="aria2-stat-label";let ie=a.createElement("span");ie.className=Ne,ae.appendChild(ie),ae.appendChild(a.createTextNode(B));let he=a.createElement("div");return he.className="aria2-stat-value",oe.appendChild(ae),oe.appendChild(he),{box:oe,val:he}},Pt=te(f?d("ov_disk",void 0,a):d("ov_network",void 0,a),f?"aria2-stat-dot-eta":"aria2-stat-dot-net"),fe=te(d("ov_peak",void 0,a),"aria2-stat-dot-peak"),at=te(d("ov_time_left",void 0,a),"aria2-stat-dot-eta");Lt.appendChild(Pt.box),Lt.appendChild(fe.box),Lt.appendChild(at.box);let qt=a.createElement("div");qt.className="aria2-graph-wrap",le.appendChild(Lt),le.appendChild(qt),ne.appendChild(X),ne.appendChild(le),P.appendChild(ne);let At=a.createElement("div");At.className="aria2-hero-bottom";let Je=a.createElement("div");Je.className="aria2-hero-progress-col";let wt=a.createElement("div");wt.className="aria2-bar-track";let xt=a.createElement("div");xt.className=`aria2-bar-fill${f?" aria2-bar-extracting":b?" aria2-bar-complete":v?" aria2-bar-paused":N?" aria2-bar-error":""}`,wt.appendChild(xt);let K=a.createElement("div");K.className="aria2-hero-progress-meta";let fn=a.createElement("span");fn.className="aria2-dl-bytes";let Ie=a.createElement("span");Ie.className=`aria2-dl-pct${v?" aria2-pct-paused":b?" aria2-pct-complete":N?" aria2-pct-error":""}`,K.appendChild(fn),K.appendChild(Ie),Je.appendChild(wt),Je.appendChild(K);let pt=a.createElement("div");if(pt.className="aria2-hero-actions",g||m.status==="waiting"){let B=a.createElement("button");B.type="button",B.className="aria2-steam-btn",B.title=d("ov_pause_tip",void 0,a),B.appendChild(cn(a,"pause")),B.appendChild(a.createTextNode(d("ov_pause",void 0,a))),B.addEventListener("click",()=>{n.pause(m.gid).finally(r)}),pt.appendChild(B)}else if(v){let B=a.createElement("button");B.type="button",B.className="aria2-steam-btn aria2-steam-btn-primary",B.title=d("ov_resume_tip",void 0,a),B.appendChild(cn(a,"play")),B.appendChild(a.createTextNode(d("ov_resume",void 0,a))),B.addEventListener("click",()=>{ot.delete(m.gid),or(),n.resume(m.gid).finally(r)}),pt.appendChild(B)}else if(N&&n.retry){let B=a.createElement("button");B.type="button",B.className="aria2-steam-btn aria2-steam-btn-primary",B.title=d("ov_retry_tip",void 0,a),B.appendChild(cn(a,"play")),B.appendChild(a.createTextNode(d("ov_retry",void 0,a))),B.addEventListener("click",()=>{n.retry?.(m.gid).finally(r)}),pt.appendChild(B)}else if(b&&n.openFolder&&(m.extract_dir||m.dir)){let B=a.createElement("button");B.type="button",B.className="aria2-steam-btn aria2-steam-btn-primary",B.title=m.extract_dir||m.dir||"",B.textContent=d("ov_open_folder",void 0,a),B.addEventListener("click",()=>{n.openFolder?.(m.extract_dir||m.dir||"")}),pt.appendChild(B)}if(g||v||m.status==="waiting"){let B=a.createElement("button");B.type="button",B.className=`aria2-steam-btn aria2-steam-btn-icon${w||k?" aria2-steam-btn-scheduled":""}`,B.title=d("ov_schedule_tip",void 0,a),B.setAttribute("aria-label",B.title),B.appendChild(cn(a,"clock")),B.addEventListener("click",()=>{rr=rr===m.gid?null:m.gid,r()}),pt.appendChild(B)}let Ce=a.createElement("button");Ce.type="button",Ce.className="aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-danger",Ce.title=b||N?d("ov_remove_tip",void 0,a):d("ov_cancel_tip",void 0,a),Ce.setAttribute("aria-label",Ce.title),Ce.appendChild(cn(a,"cancel")),Ce.addEventListener("click",()=>{ot.delete(m.gid),rr===m.gid&&(rr=null),or(),n.remove(m.gid).finally(r)}),pt.appendChild(Ce),At.appendChild(Je),At.appendChild(pt),P.appendChild(At);let zt=null;if(w||k){let B=a.createElement("div");B.className="aria2-schedule-bar";let Ne=oe=>{ot.set(m.gid,oe),rr=null,or(),m.status==="active"||m.status==="waiting"?n.pause(m.gid).finally(r):r()};if(k){let oe=a.createElement("div");oe.className="aria2-schedule-group";let ae=a.createElement("span");ae.textContent=d("ov_schedule_pick",void 0,a),oe.appendChild(ae);for(let[D,Ve]of[["15m",15],["30m",30],["1h",60],["2h",120],["4h",240]]){let be=a.createElement("button");be.type="button",be.className="aria2-schedule-chip",be.textContent=D,be.addEventListener("click",()=>Ne(Date.now()+Ve*60*1e3)),oe.appendChild(be)}let ie=a.createElement("div");ie.className="aria2-schedule-group";let he=a.createElement("span");he.textContent=d("ov_schedule_at",void 0,a);let F=a.createElement("input");F.type="time",F.className="aria2-schedule-time-input";let O=new Date(Date.now()+60*60*1e3);F.value=`${String(O.getHours()).padStart(2,"0")}:${String(O.getMinutes()).padStart(2,"0")}`;let $e=a.createElement("button");$e.type="button",$e.className="aria2-schedule-chip",$e.textContent=d("ov_schedule_set",void 0,a),$e.addEventListener("click",()=>{let[D,Ve]=(F.value||"").split(":").map(De=>Number.parseInt(De,10));if(Number.isNaN(D)||Number.isNaN(Ve))return;let be=new Date;be.setHours(D,Ve,0,0),be.getTime()<=Date.now()+5e3&&be.setDate(be.getDate()+1),Ne(be.getTime())}),ie.appendChild(he),ie.appendChild(F),ie.appendChild($e),B.appendChild(oe),B.appendChild(ie)}else if(w){zt=a.createElement("span"),zt.className="aria2-schedule-countdown";let oe=a.createElement("button");oe.type="button",oe.className="aria2-schedule-chip",oe.textContent=d("ov_schedule_clear",void 0,a),oe.addEventListener("click",()=>{ot.delete(m.gid),or(),r()}),B.appendChild(zt),B.appendChild(oe)}P.appendChild(B)}s.appendChild(P);let Rt=new Map;if(y.length>0){let B=a.createElement("div");B.className="aria2-queue-section";let Ne=a.createElement("div");Ne.className="aria2-queue-heading",Ne.appendChild(a.createTextNode(`${d("ov_up_next",void 0,a)} `));let oe=a.createElement("span");oe.className="aria2-queue-count",oe.textContent=`(${y.length})`,Ne.appendChild(oe),B.appendChild(Ne);for(let ae of y){let ie=ae.status==="active",he=ae.status==="paused",F=ae.status==="complete",O=ae.status==="error",$e=a.createElement("div");$e.className="aria2-queue-row",$e.appendChild(uf(a,ae,!0));let D=a.createElement("div");D.className="aria2-queue-info";let Ve=a.createElement("div");Ve.className="aria2-queue-title",Ve.textContent=yi(ae),Ve.title=ae.name;let be=a.createElement("div");be.className="aria2-queue-sub";let De=a.createElement("div");De.className="aria2-bar-track",De.style.height="5px";let ft=a.createElement("div");ft.className=`aria2-bar-fill${F?" aria2-bar-complete":he?" aria2-bar-paused":O?" aria2-bar-error":""}`,De.appendChild(ft),D.appendChild(Ve),D.appendChild(be),D.appendChild(De);let Ae=a.createElement("div");Ae.className="aria2-queue-right";let Fn=a.createElement("span");if(Fn.className="aria2-queue-pct",Ae.appendChild(Fn),ie||ae.status==="waiting"){let we=a.createElement("button");we.type="button",we.className="aria2-steam-btn aria2-steam-btn-icon",we.title=d("ov_pause_tip",void 0,a),we.appendChild(cn(a,"pause")),we.addEventListener("click",()=>{n.pause(ae.gid).finally(r)}),Ae.appendChild(we)}else if(he){let we=a.createElement("button");we.type="button",we.className="aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-primary",we.title=d("ov_resume_tip",void 0,a),we.appendChild(cn(a,"play")),we.addEventListener("click",()=>{n.resume(ae.gid).finally(r)}),Ae.appendChild(we)}let mt=a.createElement("button");mt.type="button",mt.className="aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-danger",mt.title=F||O?d("ov_remove_tip",void 0,a):d("ov_cancel_tip",void 0,a),mt.appendChild(cn(a,"cancel")),mt.addEventListener("click",()=>{n.remove(ae.gid).finally(r)}),Ae.appendChild(mt),$e.appendChild(D),$e.appendChild(Ae),B.appendChild($e),Rt.set(ae.gid,{gid:ae.gid,subEl:be,fillEl:ft,pctEl:Fn})}s.appendChild(B)}je={sig:$,netVal:Pt.val,peakVal:fe.val,etaVal:at.val,graphWrap:qt,barFill:xt,bytesSpan:fn,pctSpan:Ie,schedCountdownEl:zt,queueRows:Rt}}if(je.schedCountdownEl){let P=ot.get(m.gid);if(P){let M=Sh(P-Date.now());je.schedCountdownEl.textContent=d("ov_scheduled_in",{eta:M},a)}}je.netVal.textContent=g||f?`${ct(m.speed_bps)}/s`:"0 B/s",je.peakVal.textContent=`${ct(L.peakBps)}/s`,je.etaVal.textContent=b?d("ov_done",void 0,a):g||f?Mh(m.total_bytes,m.completed_bytes,m.speed_bps):"--",je.graphWrap.textContent="",je.graphWrap.appendChild($h(a,L.history,L.peakBps,v)),je.barFill.style.width=`${b?100:m.progress}%`;let T=f?d("ov_unpacked",void 0,a):d("ov_downloaded",void 0,a),R=d("ov_complete",void 0,a);je.bytesSpan.textContent=m.total_bytes>0?`${ct(m.completed_bytes)} / ${ct(m.total_bytes)} ${T}`:`${ct(m.completed_bytes)} ${T}`,je.pctSpan.textContent=`${Js(m.progress,b)} ${R}`;for(let P of y){let M=je.queueRows.get(P.gid);if(!M)continue;let I=P.status==="active",ne=P.status==="paused",X=P.status==="complete",Se=P.total_bytes>0?`${ct(P.completed_bytes)} / ${ct(P.total_bytes)}`:ct(P.completed_bytes);M.subEl.textContent=I?`${Se} \xB7 ${ct(P.speed_bps)}/s`:X?`${Se} \xB7 ${d("ov_completed_label",void 0,a)}`:ne?`${Se} \xB7 ${d("ov_paused_label",void 0,a)}`:Se,M.fillEl.style.width=`${X?100:P.progress}%`,M.pctEl.textContent=`${Js(P.progress,X)} ${R}`}}function Hh(e,t){try{let r=Reflect.get(globalThis,"SteamClient")?.Downloads;if(!r)return()=>{};let o=r.EnableAllDownloads,a=r.ResumeAppUpdate,i=r.PauseAppUpdate;return typeof o=="function"&&(r.EnableAllDownloads=function(l,s){let p=o.apply(this,arguments);try{if(l===!0){let h=Hr.filter(m=>m.status==="paused");for(let m of h)ot.delete(m.gid),e.resume(m.gid).finally(t);h.length>0&&or()}else if(l===!1){let h=Hr.filter(m=>m.status==="active");for(let m of h)e.pause(m.gid).finally(t)}}catch{}return p}),typeof a=="function"&&(r.ResumeAppUpdate=function(l,s){let p=a.apply(this,arguments);try{let h=String(l||"");for(let m of Hr)m.status==="paused"&&m.app_id&&m.app_id===h&&(ot.delete(m.gid),or(),e.resume(m.gid).finally(t))}catch{}return p}),typeof i=="function"&&(r.PauseAppUpdate=function(l,s){let p=i.apply(this,arguments);try{let h=String(l||"");for(let m of Hr)m.status==="active"&&m.app_id&&m.app_id===h&&e.pause(m.gid).finally(t)}catch{}return p}),()=>{try{o&&(r.EnableAllDownloads=o),a&&(r.ResumeAppUpdate=a),i&&(r.PauseAppUpdate=i)}catch{}}}catch{return()=>{}}}function mf(e){let t=!1,n=!1;kh();let r=()=>{window.setTimeout(()=>{a()},120)},o=Hh(e,r),a=async()=>{if(!(t||n)){n=!0;try{let l=await e.getDownloads();if(t)return;let s=Ih(l);Hr=s;let p=new Set,h=Date.now(),m=!1;for(let x of s){p.add(x.gid),Ch(x);let w=ot.get(x.gid);w!==void 0&&(x.status==="complete"||x.status==="extracting"||x.status==="error"?(ot.delete(x.gid),m=!0):h>=w&&(ot.delete(x.gid),m=!0,x.status==="paused"&&e.resume(x.gid).finally(r)))}ot.forEach((x,w)=>{p.has(w)||(ot.delete(w),m=!0)}),m&&or(),Eh(p);let y=lf();Fh(y,s,e,r),Oh(y,s,e,r)}catch{}finally{n=!1}}};a();let i=window.setInterval(()=>{a()},xh);return()=>{t=!0,window.clearInterval(i),o(),Ur.clear(),Hr=[],rr=null,Tt=null,je=null;let l=lf();Lh(l),jr(l,Be),jr(l,Bn)}}var In="fdm-steam-bottom-bar",$n="fdm-steam-downloads-card",gf="fdm-steam-overlay-styles",Uh=1e3,bi={DownloadsPage:"_1bq4x9pa4-9RLY-dXWUZTp",TopSection:"_373v1eWNyaPKhgnea9FZSt",SectionList:"OINnOU8K5HzPe2nzczpZi",ItemLists:"_1ugNiylO2vKXhirsGocAxa"},Xs=null,ed=null;function jh(){if(Xs)return Xs;try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.DownloadsPage=="string"&&typeof t.TopSection=="string"));if(e?.DownloadsPage)return Xs=e,e}}catch{}return bi}function Vh(){if(ed)return ed;try{if(typeof void 0=="function"){let e=(void 0)(t=>!!(t&&typeof t.BottomBar=="string"&&(typeof t.DownloadStatus=="string"||typeof t.DownloadStatusContent=="string"||typeof t.AddGameButton=="string")));if(e?.BottomBar)return ed=e,e}}catch{}return{}}function ar(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"0 B";let n=["B","KB","MB","GB","TB"],r=t,o=0;for(;r>=1024&&o<n.length-1;)r/=1024,o++;if(o===0)return`${Math.round(r)} B`;let a=r>=100?0:r>=10?1:2;return`${r.toFixed(a)} ${n[o]}`}var hf=`
/* ==========================================================================
   Steam External DL - FDM Live Progress Overlay (Vanilla Steam & SpaceTheme)
   ========================================================================== */
#${In} {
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

#${In} * {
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
`;function vf(){let e=[],t=n=>{n&&!e.includes(n)&&e.push(n)};try{let n=Reflect.get(globalThis,"g_PopupManager");if(n){let r=n.GetExistingPopup?.("SP Desktop_uid0")?.window;r&&!r.closed&&t(r.document);let o=n.GetExistingPopup?.("SP BPM_uid0")?.window;o&&!o.closed&&t(o.document);let a=n.GetPopups?.();if(Array.isArray(a))for(let l of a)l?.window&&!l.window.closed&&t(l.window.document);let i=n.m_mapPopups;i&&typeof i.forEach=="function"&&i.forEach(l=>{l?.window&&!l.window.closed&&t(l.window.document)})}}catch{}return typeof document<"u"&&document&&t(document),e}function yf(e){if(!e||!e.head)return;let t=e.getElementById(gf);t||(t=e.createElement("style"),t.id=gf,e.head.appendChild(t)),t.textContent!==hf&&(t.textContent=hf)}function Vr(e,t){for(let n of e){let r=n.getElementById(t);r&&r.parentNode&&r.parentNode.removeChild(r)}}function qh(e){let t=Vh(),n=[t.BottomBar?`.${t.BottomBar}`:"",'[class*="bottombar_BottomBar_"]','[class*="footer_"]'].filter(Boolean);for(let r of e)for(let o of n){let a=r.querySelector(o);if(a)return{doc:r,container:a}}return null}function Wh(e){let t=jh(),n=[t.DownloadsPage?`.${t.DownloadsPage}`:"",`.${bi.DownloadsPage}`,'[class*="downloads_DownloadsPage_"]','[class*="downloadgraph_"]'].filter(Boolean),r=[t.TopSection?`:scope > .${t.TopSection}`:"",`:scope > .${bi.TopSection}`,t.TopSection?`.${t.TopSection}`:"",`.${bi.TopSection}`].filter(Boolean);for(let o of e)for(let a of n){let i=o.querySelector(a);if(i){let l=null;for(let s of r)if(l=i.querySelector(s),l)break;return{doc:o,container:i,topSection:l}}}return null}function Kh(e){let t=e;if(typeof e=="string")try{t=JSON.parse(e)}catch{return[]}return Array.isArray(t)?t.filter(n=>!!(n&&typeof n=="object")).map(n=>({dl_id:String(n.dl_id??""),name:String(n.name??"Download"),file_path:typeof n.file_path=="string"?n.file_path:"",url:typeof n.url=="string"?n.url:"",total_bytes:Number(n.total_bytes??0)||0,downloaded_bytes:Number(n.downloaded_bytes??0)||0,progress:Math.max(0,Math.min(100,Number(n.progress??0)||0)),speed_bps:Math.max(0,Number(n.speed_bps??0)||0),status:String(n.status??"queued"),started_at:Number(n.started_at??0)||0,updated_at:Number(n.updated_at??0)||0})):[]}function Gh(e,t){let n=t.filter(g=>g.status==="downloading");if(n.length===0){Vr(e,In);return}let r=qh(e);if(!r){Vr(e,In);return}let{doc:o,container:a}=r;yf(o);for(let g of e)if(g!==o){let f=g.getElementById(In);f?.parentNode&&f.parentNode.removeChild(f)}let i=n[0],l=n.reduce((g,f)=>g+(f.speed_bps||0),0),s=`${i.progress.toFixed(1)}%`,p=`${ar(l)}/s`,h=o.getElementById(In);h?h.parentNode!==a&&a.appendChild(h):(h=o.createElement("div"),h.id=In,h.setAttribute("role","status"),a.appendChild(h)),h.title=`${i.name} \u2014 ${ar(i.downloaded_bytes)}${i.total_bytes>0?` / ${ar(i.total_bytes)}`:""} (${s} \xB7 ${p})`,h.textContent="";let m=o.createElement("span");m.className="fdm-pill-badge",m.textContent="FDM";let y=o.createElement("span");y.className="fdm-pill-name",y.textContent=i.name;let x=o.createElement("span");x.className="fdm-pill-track";let w=o.createElement("span");w.className="fdm-pill-fill",w.style.width=`${i.progress}%`,x.appendChild(w);let k=o.createElement("span");k.className="fdm-pill-pct",k.textContent=s;let $=o.createElement("span");if($.className="fdm-pill-speed",$.textContent=p,h.appendChild(m),h.appendChild(y),h.appendChild(x),h.appendChild(k),h.appendChild($),n.length>1){let g=o.createElement("span");g.className="fdm-pill-extra",g.textContent=`+${n.length-1}`,h.appendChild(g)}}function Qh(e,t){if(t.length===0){Vr(e,$n);return}let n=Wh(e);if(!n){Vr(e,$n);return}let{doc:r,container:o,topSection:a}=n;yf(r);for(let w of e)if(w!==r){let k=w.getElementById($n);k?.parentNode&&k.parentNode.removeChild(k)}let i=r.getElementById($n);i?i.parentNode!==o&&(a&&a.parentNode===o?a.insertAdjacentElement("afterend",i):o.prepend(i)):(i=r.createElement("section"),i.id=$n,i.setAttribute("aria-label","Free Download Manager Queue"),a&&a.parentNode===o?a.insertAdjacentElement("afterend",i):o.prepend(i)),i.textContent="";let l=r.createElement("div");l.className="fdm-card-header";let s=r.createElement("div");s.className="fdm-card-title-group";let p=r.createElement("span");p.className="fdm-pill-badge",p.textContent="FDM";let h=r.createElement("h3");h.className="fdm-card-title",h.textContent="Free Download Manager Queue",s.appendChild(p),s.appendChild(h);let m=r.createElement("span");m.className="fdm-card-count";let y=t.filter(w=>w.status==="downloading").length;m.textContent=y>0?`${y} active \xB7 ${t.length} total`:`${t.length} ${t.length===1?"item":"items"}`,l.appendChild(s),l.appendChild(m),i.appendChild(l);let x=r.createElement("div");x.className="fdm-queue-list";for(let w of t){let k=w.status==="completed",$=w.status==="downloading",g=r.createElement("div");g.className="fdm-queue-row";let f=r.createElement("div");f.className="fdm-queue-row-top";let v=r.createElement("div");v.className="fdm-queue-name",v.textContent=w.name,w.file_path&&(v.title=w.file_path);let b=r.createElement("div");b.className="fdm-queue-meta";let N=r.createElement("span");N.className="fdm-queue-bytes",N.textContent=w.total_bytes>0?`${ar(w.downloaded_bytes)} / ${ar(w.total_bytes)}`:ar(w.downloaded_bytes);let L=r.createElement("span");k?(L.className="fdm-queue-completed",L.textContent="Completed"):$?(L.className="fdm-queue-speed",L.textContent=`${w.progress.toFixed(1)}% \xB7 ${ar(w.speed_bps)}/s`):(L.className="fdm-queue-queued",L.textContent="Queued"),b.appendChild(N),b.appendChild(L),f.appendChild(v),f.appendChild(b);let T=r.createElement("div");T.className="fdm-queue-bar-track";let R=r.createElement("div");R.className=`fdm-queue-bar-fill${k?" fdm-bar-complete":""}`,R.style.width=`${k?100:w.progress}%`,T.appendChild(R),g.appendChild(f),g.appendChild(T),x.appendChild(g)}i.appendChild(x)}function _f(e){let t=!1,n=!1,r=async()=>{if(!(t||n)){n=!0;try{let a=await e();if(t)return;let i=Kh(a),l=vf();Gh(l,i),Qh(l,i)}catch{}finally{n=!1}}};r();let o=window.setInterval(()=>{r()},Uh);return()=>{t=!0,window.clearInterval(o);let a=vf();Vr(a,In),Vr(a,$n)}}var bf="sedl-recently-viewed-styles",Ef="sedl_rv_app_cache_v1",od=30*60*1e3,Nf=/\/app\/(\d+)(?:\/|$|\?)/i,ir=new Map,td=new Map,wf=!1,xf=`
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
`;function ad(){if(!wf){wf=!0;try{let e=window.localStorage?.getItem(Ef);if(!e)return;let t=JSON.parse(e);if(!t||typeof t!="object")return;let n=Date.now();for(let[r,o]of Object.entries(t))o&&typeof o=="object"&&n-(o.fetchedAt||0)<od&&ir.set(r,o)}catch{}}}function rd(){try{let e=Array.from(ir.entries()).sort((n,r)=>(r[1].fetchedAt||0)-(n[1].fetchedAt||0)).slice(0,60),t={};for(let[n,r]of e)t[n]=r;window.localStorage?.setItem(Ef,JSON.stringify(t))}catch{}}function Df(e){if(!e||!e.head)return;let t=e.getElementById(bf);t||(t=e.createElement("style"),t.id=bf,e.head.appendChild(t)),t.textContent!==xf&&(t.textContent=xf)}function kf(e){let t=(window.location.pathname||"").match(Nf);if(!t)return;let n=t[1],r=e.querySelector(".apphub_AppName")||e.querySelector("#appHubAppName"),o=e.querySelector("img.game_header_image_full")||e.querySelector(".game_header_image_ctn img"),a=e.querySelector('meta[property="og:image"]')?.content||"",i=r?.textContent?.trim()||"",l=o?.currentSrc||o?.src||a||"";if(!i&&!l)return;let s=e.querySelector("#game_area_purchase .game_area_purchase_game_wrapper, #game_area_purchase .game_area_purchase_game"),p=s?.querySelector(".discount_pct")?.textContent?.trim()||"",h=Math.abs(Number.parseInt(p.replace(/[^0-9-]/g,""),10))||0,m=s?.querySelector(".discount_original_price")?.textContent?.trim()||"",y=s?.querySelector(".discount_final_price")?.textContent?.trim()||s?.querySelector(".game_purchase_price")?.textContent?.trim()||"",x=/^free(\s+to\s+play)?$/i.test(y),k=!!e.querySelector(".game_area_comingsoon")&&!y,$=e.querySelector(".release_date .date")?.textContent?.trim()||"",g=ir.get(n);if(g&&!y&&!x&&!k&&g.finalFormatted){l&&!g.image&&(g.image=l,rd());return}ir.set(n,{appId:n,name:i||g?.name||"",image:l||g?.image||"",isFree:x,comingSoon:k,releaseDate:$,discountPercent:h,initialFormatted:m,finalFormatted:x?"":y,fetchedAt:Date.now()}),rd()}async function Yh(e,t){ad();let n=ir.get(e);if(n&&Date.now()-n.fetchedAt<od&&n.image)return n;let r=td.get(e);if(r)return r;let o=(async()=>{try{let a=await fetch(`/api/appdetails?appids=${encodeURIComponent(e)}&filters=basic,price_overview,release_date`,{credentials:"same-origin"});if(!a.ok)return n||null;let l=(await a.json())?.[e];if(!l?.success||!l.data)return n||null;let s=l.data,p=s.price_overview,h={appId:e,name:(s.name||t||"").trim(),image:(s.header_image||s.capsule_image||n?.image||"").trim(),isFree:!!s.is_free,comingSoon:!!s.release_date?.coming_soon,releaseDate:String(s.release_date?.date||"").trim(),discountPercent:Number(p?.discount_percent||0)||0,initialFormatted:String(p?.initial_formatted||"").trim(),finalFormatted:String(p?.final_formatted||"").trim(),fetchedAt:Date.now()};return ir.set(e,h),rd(),h}catch{return n||null}finally{td.delete(e)}})();return td.set(e,o),o}function Zh(e,t,n){if(t.textContent="",!n){let r=e.createElement("span");r.className="sedl-rv-muted",r.textContent=d("rv_loading",void 0,e),t.appendChild(r);return}if(n.discountPercent>0&&n.finalFormatted){let r=e.createElement("span");if(r.className="sedl-rv-discount",r.textContent=`-${n.discountPercent}%`,t.appendChild(r),n.initialFormatted){let a=e.createElement("span");a.className="sedl-rv-orig",a.textContent=n.initialFormatted,t.appendChild(a)}let o=e.createElement("span");o.className="sedl-rv-final",o.textContent=n.finalFormatted,t.appendChild(o);return}if(n.isFree){let r=e.createElement("span");r.className="sedl-rv-free",r.textContent=d("rv_free",void 0,e),t.appendChild(r);return}if(n.finalFormatted){let r=e.createElement("span");r.className="sedl-rv-final",r.textContent=n.finalFormatted,t.appendChild(r);return}if(n.comingSoon){let r=e.createElement("span");r.className="sedl-rv-muted",r.textContent=n.releaseDate?d("rv_coming_date",{date:n.releaseDate},e):d("rv_coming_soon",void 0,e),t.appendChild(r)}}function Sf(e,t,n,r,o){let a=t.querySelector(".sedl-rv-thumb"),i=t.querySelector(".sedl-rv-title"),l=t.querySelector(".sedl-rv-price-row");if(i&&(i.textContent=o?.name||r),a){let s=o?.image||`https://cdn.akamai.steamstatic.com/steam/apps/${n}/header.jpg`;a.getAttribute("data-sedl-src")!==s&&(a.setAttribute("data-sedl-src",s),a.src=s)}l&&Zh(e,l,o)}function Jh(e,t,n){if(t.dataset.sedlRvEnhanced==="1")return;let r=(t.textContent||"").trim()||`App ${n}`;t.dataset.sedlRvEnhanced="1",t.dataset.sedlRvTitle=r,t.classList.add("sedl-rv-item"),t.textContent="";let o=e.createElement("div");o.className="sedl-rv-thumb-wrap";let a=e.createElement("img");a.className="sedl-rv-thumb",a.alt=r,a.loading="eager";let i=[`https://cdn.akamai.steamstatic.com/steam/apps/${n}/header.jpg`,`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${n}/header.jpg`],l=0;a.addEventListener("error",()=>{if(l<i.length){let y=i[l++];a.src!==y&&(a.src=y)}}),o.appendChild(a);let s=e.createElement("div");s.className="sedl-rv-info";let p=e.createElement("div");p.className="sedl-rv-title",p.textContent=r;let h=e.createElement("div");h.className="sedl-rv-price-row",s.appendChild(p),s.appendChild(h),t.appendChild(o),t.appendChild(s),ad();let m=ir.get(n)||null;Sf(e,t,n,r,m),(!m||!m.image||Date.now()-m.fetchedAt>=od)&&Yh(n,r).then(y=>{y&&t.isConnected&&Sf(e,t,n,r,y)})}function Xh(e){let t=e;for(let n=0;n<8&&t&&t!==document.body;n++){let r=typeof t.className=="string"?t.className.toLowerCase():"",o=(t.id||"").toLowerCase(),a=(t.getAttribute("role")||"").toLowerCase();if(r.includes("search")||r.includes("suggest")||r.includes("popup")||r.includes("popover")||r.includes("dropdown")||o.includes("search")||a==="dialog"||a==="listbox"||a==="menu")return!0;let i=window.getComputedStyle(t);if((i.position==="fixed"||i.position==="absolute")&&t.querySelector('a[href*="/search"]'))return!0;t=t.parentElement}return!1}function Cf(e){if(!e||!e.body)return;let t=e.querySelectorAll("div, span, h1, h2, h3, h4, p, label");for(let n=0;n<t.length;n++){let r=t[n];if(r.childElementCount>1)continue;let o=(r.textContent||"").trim();if(!/^(recently viewed|son g[oö]r[uü]nt[uü]lenenler|son bak[ıi]lanlar)$/i.test(o))continue;let a=r.parentElement;if(!a||!Xh(a))continue;let i=null,l=r.nextElementSibling;for(;l;){if(l.querySelector('a[href*="/app/"]')){i=l;break}l=l.nextElementSibling}if(!i){let p=a.querySelectorAll('a[href*="/app/"]');p.length>0&&(i=p[0].parentElement)}if(!i)continue;let s=Array.from(i.querySelectorAll('a[href*="/app/"]'));if(s.length!==0){Df(e),i.classList.add("sedl-rv-list");for(let p of s){let m=(p.getAttribute("href")||p.href||"").match(Nf);m&&Jh(e,p,m[1])}}}}var nd=!1;function id(){if(typeof window>"u"||typeof document>"u")return()=>{};if(!(window.location.hostname||"").toLowerCase().includes("steampowered.com"))return()=>{};if(nd)return kf(document),Cf(document),()=>{};nd=!0,ad(),Df(document);let t=!1,n=()=>{t=!1,kf(document),Cf(document)},r=()=>{t||(t=!0,window.requestAnimationFrame(n))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r,{once:!0}):r();let o=new MutationObserver(r);return document.body?o.observe(document.body,{childList:!0,subtree:!0}):document.addEventListener("DOMContentLoaded",()=>{document.body&&o.observe(document.body,{childList:!0,subtree:!0})},{once:!0}),()=>{nd=!1,o.disconnect()}}var Le="sedl-update-toast",Mf="sedl-update-toast-style",Lf="sedl_dismissed_update_ver",e0=`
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
`;function Pf(e){if(typeof e=="string")try{return JSON.parse(e)}catch{return null}return e&&typeof e=="object"?e:null}function t0(){try{let e=Reflect.get(globalThis,"g_PopupManager");if(e?.m_mapPopups&&typeof e.m_mapPopups.forEach=="function"){let t=null;if(e.m_mapPopups.forEach((n,r)=>{let o=n?.m_popup?.document;!o||!o.body||(String(r).includes("SP Desktop_uid0")||!t)&&(t=o)}),t)return t}}catch{}return typeof document<"u"&&document.body?document:null}function n0(){try{return window.localStorage.getItem(Lf)||""}catch{return""}}function Tf(e){try{window.localStorage.setItem(Lf,e)}catch{}}function ld(e){if(!e)return;let t=e.getElementById(Le);t?.parentNode&&t.parentNode.removeChild(t)}function r0(e,t,n){if(!e.head||!e.body)return;if(!e.getElementById(Mf)){let k=e.createElement("style");k.id=Mf,k.textContent=e0,e.head.appendChild(k)}ld(e);let r=t.latest_version||"",o=t.current_version||"",a=e.createElement("div");a.id=Le,a.setAttribute("role","status");let i=e.createElement("div");i.className="sedl-ut-head";let l=e.createElement("div");l.className="sedl-ut-title";let s=e.createElement("span");s.className="sedl-ut-dot";let p=e.createElement("span");p.textContent=d("upd_available_title",{version:r},e),l.appendChild(s),l.appendChild(p);let h=e.createElement("button");h.type="button",h.className="sedl-ut-close",h.title=d("upd_btn_dismiss",void 0,e),h.textContent="\xD7",h.addEventListener("click",()=>{r&&Tf(r),ld(e)}),i.appendChild(l),i.appendChild(h);let m=e.createElement("div");m.className="sedl-ut-sub",m.textContent=d("upd_available_sub",{current:o,latest:r},e);let y=e.createElement("div");y.className="sedl-ut-status",y.style.display="none";let x=e.createElement("div");x.className="sedl-ut-actions";let w=e.createElement("button");if(w.type="button",w.className="sedl-ut-btn sedl-ut-btn-primary",w.textContent=d("upd_btn_update",void 0,e),w.addEventListener("click",async()=>{w.disabled=!0,w.textContent=d("upd_btn_updating",void 0,e),y.style.display="block",y.className="sedl-ut-status",y.textContent=d("upd_btn_updating",void 0,e);try{let k=await n.installUpdate(t.download_url),$=Pf(k);$?.ok?(y.className="sedl-ut-status ok",y.textContent=d("upd_done_restart",{version:$.new_version||r},e),w.style.display="none",r&&Tf(r)):(y.className="sedl-ut-status err",y.textContent=$?.error||"Update failed.",w.disabled=!1,w.textContent=d("upd_btn_update",void 0,e))}catch(k){y.className="sedl-ut-status err",y.textContent=k instanceof Error?k.message:"Update failed.",w.disabled=!1,w.textContent=d("upd_btn_update",void 0,e)}}),x.appendChild(w),t.release_url){let k=e.createElement("button");k.type="button",k.className="sedl-ut-btn",k.textContent=d("upd_btn_github",void 0,e),k.addEventListener("click",()=>{t.release_url&&n.openUrl(t.release_url)}),x.appendChild(k)}a.appendChild(i),a.appendChild(m),a.appendChild(y),a.appendChild(x),e.body.appendChild(a)}function Af(e){let t=!1,n=null,r=async()=>{if(!t)try{let i=await e.checkUpdate(!1);if(t)return;let l=Pf(i);if(!l?.ok||!l.update_available||!l.latest_version||n0()===l.latest_version)return;let s=t0();if(!s)return;n=s,r0(s,l,e)}catch{}},o=window.setTimeout(()=>{r()},4500),a=window.setInterval(()=>{r()},6*60*60*1e3);return()=>{t=!0,window.clearTimeout(o),window.clearInterval(a),ld(n)}}function o0(e){if(!e)return"";let t=e.trim(),n=t.match(/^(\d{4}-\d{2}-\d{2})/);if(n)return n[1];let r=Date.parse(t);return Number.isNaN(r)?t:new Date(r).toISOString().slice(0,10)}function sd(e){let t=e.source_name||"External",n=e.fileSize?.trim()||"",r=o0(e.uploadDate),o=[n,r?`(${r})`:""].filter(Boolean).join(" "),a=o?`${t} - ${o}`:`${t} - ${e.title}`,i=o?`${t} - ${o}`:`${t} - ${e.title}`,l=e.uris.length>1?`${e.uris.length} links`:"Direct link";return{headline:a,selectorLabel:i,releaseTitle:e.title,meta:l}}function Bf(e,t){let n=(e||"").trim();if(n.toLowerCase().startsWith("magnet:")){let o=n.match(/[?&]dn=([^&]+)/i),a="";if(o&&o[1])try{a=decodeURIComponent(o[1].replace(/\+/g," "))}catch{a=o[1]}return{label:`Link ${t+1} \xB7 Magnet`,badge:"Magnet",detail:a||n}}try{let o=new URL(n),a=o.hostname.replace(/^www\./i,""),l=(o.pathname&&o.pathname!=="/"?o.pathname:"").split("/").filter(Boolean).pop()||"",s=l.length>28?`${l.slice(0,25)}...`:l;return{label:s?`Link ${t+1} \xB7 ${a} (${s})`:`Link ${t+1} \xB7 ${a}`,badge:a,detail:n}}catch{let o=n.length>42?`${n.slice(0,39)}...`:n;return{label:`Link ${t+1} \xB7 ${o||"Unknown"}`,badge:"Link",detail:n}}}function zf(e){let t=(e||"").trim().toLowerCase();return t.startsWith("magnet:")||/\.torrent(?:[?#].*)?$/i.test(t)}var a0="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";function Rf(e){let t=e.toUpperCase();if(t.length!==32)return null;let n=0,r=0,o="";for(let a=0;a<32;a++){let i=a0.indexOf(t[a]);if(i<0)return null;for(n=n<<5|i,r+=5;r>=8;){r-=8;let l=n>>r&255;o+=l.toString(16).padStart(2,"0")}}return o.length===40?o:null}function wi(e){let t=(e||"").trim();if(!t)return null;if(/^[0-9a-fA-F]{40}$/.test(t))return t.toLowerCase();if(/^[A-Za-z2-7]{32}$/.test(t))return Rf(t);let n=t;if(n.includes("%"))try{n=decodeURIComponent(n)}catch{}let r=n.match(/urn:btih:([0-9a-fA-F]{40}|[A-Za-z2-7]{32})/i);if(!r||!r[1])return null;let o=r[1];return o.length===40?o.toLowerCase():Rf(o)}function dd(e){let t=[],n=[];for(let r of e){let o=(r.uris||[]).filter(l=>!!(l&&l.trim())),a=o.filter(zf),i=o.filter(l=>!zf(l));i.length>0&&t.push({...r,uris:i}),a.length>0&&n.push({...r,uris:a})}return{directMatches:t,torrentMatches:n}}function ud(e){let t=Number(e||0);if(!t||t<=0)return"";let n=["B","KB","MB","GB","TB"],r=t,o=0;for(;r>=1024&&o<n.length-1;)r/=1024,o++;return`${r>=10?r.toFixed(1):r.toFixed(2)} ${n[o]}`}function If(e){let t=ud(e);return t?`${t}/s`:"0 B/s"}function lr(e){switch(e){case"torbox":return"TorBox";case"realdebrid":return"Real-Debrid";case"alldebrid":return"AllDebrid";default:return"Debrid"}}var cd="sedl-injected-styles";function $f(e){let t=e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);return t?{r:Number(t[1]),g:Number(t[2]),b:Number(t[3])}:null}function pd(e=document){try{let t=e.documentElement,n=e.body,r=e.defaultView||window,o=`${t?.className||""} ${n?.className||""}`.toLowerCase(),a=(t?.getAttribute("data-theme")||n?.getAttribute("data-theme")||t?.getAttribute("data-millennium-theme")||"").toLowerCase();if(o.includes("spacetheme")||o.includes("space-theme")||a.includes("space"))return"spacetheme";let i=e.querySelectorAll('link[rel="stylesheet"], style');for(let l=0;l<i.length;l++){let s=i[l],p=(s.getAttribute("href")||"").toLowerCase(),h=(s.getAttribute("id")||"").toLowerCase(),m=(s.getAttribute("data-theme")||"").toLowerCase();if(p.includes("spacetheme")||p.includes("space-theme")||h.includes("spacetheme")||h.includes("space-theme")||m.includes("space"))return"spacetheme";if(s.tagName==="STYLE"&&s.id!==cd){let y=(s.textContent||"").slice(0,600).toLowerCase();if(y.includes("spacetheme")||y.includes("--spacetheme"))return"spacetheme"}}if(t&&r?.getComputedStyle){let l=r.getComputedStyle(t),s=["--spacetheme-bg","--spacetheme-accent","--space-bg","--space-surface","--millennium-theme-name"];for(let h of s){let m=l.getPropertyValue(h).trim().toLowerCase();if(m)return h==="--millennium-theme-name"?m.includes("space")?"spacetheme":"vanilla":"spacetheme"}let p=e.querySelector(".game_area_purchase_game");if(p){let h=r.getComputedStyle(p),m=parseFloat(h.borderRadius||"0"),y=$f(h.backgroundColor||""),x=y!==null&&y.r<=36&&y.g<=36&&y.b<=36&&Math.abs(y.b-y.r)<=10;if(m>=8&&x)return"spacetheme"}if(n){let h=$f(r.getComputedStyle(n).backgroundColor||"");if(h&&h.r<=24&&h.g<=24&&h.b<=26&&Math.abs(h.b-h.r)<=6)return"spacetheme"}}}catch{}return"vanilla"}function qr(e,t=document){return e==="vanilla"||e==="spacetheme"?e:pd(t)}function Of(e){return e==="spacetheme"?"sedl-theme-spacetheme":"sedl-theme-vanilla"}var Ff=`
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
`;function sr(e=document){if(!e||!e.head)return;let t=e.getElementById(cd);t||(t=e.createElement("style"),t.id=cd,e.head.appendChild(t)),t.textContent!==Ff&&(t.textContent=Ff)}var U=Hn(Gr(),1);var c=Hn(Uo(),1),fd="steam-external-dl";async function W(e,t){let n=typeof window<"u"?window:null,o=!!(t&&Object.keys(t).length>0)?{payload:JSON.stringify(t)}:void 0,a;if(typeof void 0=="function")o?a=await(void 0)(e)(o):a=await(void 0)(e)();else if(n?.MILLENNIUM_API&&typeof n.MILLENNIUM_API.callable=="function"){let i=n.MILLENNIUM_API.callable(fd,e);a=o?await i(o):await i()}else if(n?.MILLENNIUM_API?.Millennium&&typeof n.MILLENNIUM_API.Millennium.callServerMethod=="function")a=await n.MILLENNIUM_API.Millennium.callServerMethod(fd,e,o??{});else if(n?.Millennium&&typeof n.Millennium.callServerMethod=="function")a=await n.Millennium.callServerMethod(fd,e,o??{});else throw new Error("Millennium backend bridge is unavailable in this context.");if(typeof a=="string")try{return JSON.parse(a)}catch{return{ok:!1,error:`Invalid JSON response from backend method '${e}'.`}}return a??{ok:!1,error:"Empty response from backend."}}var j={getConfig:()=>W("get_config"),setTheme:e=>W("set_theme",{theme:e}),setOpenMode:e=>W("set_open_mode",{open_mode:e}),openUrlInBrowser:(e,t)=>W("open_url_in_browser",{url:e,mode:t}),detectFdm:()=>W("detect_fdm"),setFdmPath:e=>W("set_fdm_path",{fdm_path:e}),searchDownloadManagers:()=>W("search_download_managers"),setDownloadManager:e=>W("set_download_manager",{exe_path:e.exe_path,name:e.name??"",args_template:e.args_template??"{url}",manager_id:e.manager_id??""}),browseSourceFiles:()=>W("browse_source_files"),browseDownloadManagerExe:()=>W("browse_download_manager_exe"),openSourcesFolder:()=>W("open_sources_folder"),addSource:e=>W("add_source",{path_or_url:e}),removeSource:e=>W("remove_source",{id:e}),toggleSource:(e,t)=>W("toggle_source",{id:e,enabled:t}),refreshSources:e=>W("refresh_sources",e?{id:e}:{}),rescanLocalSources:()=>W("rescan_local_sources"),getSourcesForGame:(e,t)=>W("get_sources_for_game",t?{game_title:e,app_id:t}:{game_title:e}),setDebridConfig:e=>W("set_debrid_config",{provider:e.provider,api_key:e.api_key,auto_download:e.auto_download,add_only_if_cached:!!e.add_only_if_cached}),checkTorboxCache:e=>W("check_torbox_cache",{items:JSON.stringify(e)}),debridTestConnection:()=>W("debrid_test_connection"),debridAddTorrent:e=>W("debrid_add_torrent",{magnet:e.magnet,app_id:e.app_id??"",title:e.title??""}),debridGetStatus:e=>W("debrid_get_status",{job_id:e.job_id,provider:e.provider??"",app_id:e.app_id??""}),debridDownloadReady:e=>W("debrid_download_ready",{job_id:e.job_id,provider:e.provider??"",app_id:e.app_id??"",dir:e.dir??"",game_title:e.game_title??"",image_url:e.image_url??""}),setDownloadDir:e=>W("set_download_dir",{download_dir:e}),browseDownloadFolder:()=>W("browse_download_folder"),setHatchZipConfig:e=>W("set_hatchzip_config",e),browseHatchZipExe:()=>W("browse_hatchzip_exe"),openDownloadFolder:e=>W("open_download_folder",{dir:e}),debridClearJob:e=>W("debrid_clear_job",{app_id:e}),resolveAndDownload:(e,t)=>W("resolve_and_download",t?{url:e,referer:t}:{url:e}),sendToFdm:e=>W("send_to_fdm",{url:e}),sendBatchToFdm:e=>W("send_batch_to_fdm",{urls:JSON.stringify(e)}),aria2AddDownload:(e,t,n,r)=>{let o={url:e};return t&&(o.filename=t),n&&(o.dir=n),r?.app_id&&(o.app_id=r.app_id),r?.game_title&&(o.game_title=r.game_title),r?.image_url&&(o.image_url=r.image_url),W("aria2_add_download",o)},aria2GetDownloads:()=>W("aria2_get_downloads"),aria2Pause:e=>W("aria2_pause",{gid:e}),aria2Resume:e=>W("aria2_resume",{gid:e}),aria2Remove:e=>W("aria2_remove",{gid:e}),checkPluginUpdate:(e=!1)=>W("check_plugin_update",{force:e}),installPluginUpdate:e=>W("install_plugin_update",e?{download_url:e}:{})},p0=[{label:"Standard ({url})",value:"{url}"},{label:"IDM Prompt (/d {url} /n)",value:"/d {url} /n"},{label:"IDM Queue (/d {url} /a /n)",value:"/d {url} /a /n"}];function f0(e){if(!e)return d("meta_never");let t=Date.parse(e);return Number.isNaN(t)?e:new Date(t).toLocaleString(void 0,{year:"numeric",month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function m0(e){switch(e){case"common_path":return"Standard install";case"registry_app_paths":return"Windows Registry";case"registry_uninstall":return"Installed Apps";case"system_path":return"System PATH";default:return"Detected"}}var md=()=>(0,c.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,c.jsx)("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),(0,c.jsx)("polyline",{points:"21 3 21 9 15 9"})]}),g0=()=>(0,c.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,c.jsx)("polyline",{points:"3 6 5 6 21 6"}),(0,c.jsx)("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),(0,c.jsx)("path",{d:"M10 11v6"}),(0,c.jsx)("path",{d:"M14 11v6"}),(0,c.jsx)("path",{d:"M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"})]}),ki=()=>(0,c.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,c.jsx)("path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"})}),h0=()=>(0,c.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,c.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,c.jsx)("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),v0=()=>(0,c.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,c.jsx)("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),(0,c.jsx)("polyline",{points:"14 2 14 8 20 8"}),(0,c.jsx)("line",{x1:"12",y1:"18",x2:"12",y2:"12"}),(0,c.jsx)("line",{x1:"9",y1:"15",x2:"15",y2:"15"})]}),gd=({initialTab:e="sources",onClose:t,onConfigChanged:n})=>{let[r,o]=(0,U.useState)(e),[a,i]=(0,U.useState)(!0),[l,s]=(0,U.useState)("auto"),[p,h]=(0,U.useState)("manager"),[m,y]=(0,U.useState)("vanilla"),[x,w]=(0,U.useState)(""),[k,$]=(0,U.useState)(""),[g,f]=(0,U.useState)([]),[v,b]=(0,U.useState)([]),[N,L]=(0,U.useState)("fdm"),[T,R]=(0,U.useState)("Free Download Manager (FDM)"),[P,M]=(0,U.useState)(""),[I,ne]=(0,U.useState)("{url}"),[X,Se]=(0,U.useState)(!1),[ee,Pe]=(0,U.useState)([]),[Ze,pe]=(0,U.useState)(!1),[le,Lt]=(0,U.useState)("none"),[te,Pt]=(0,U.useState)(""),[fe,at]=(0,U.useState)(!0),[qt,At]=(0,U.useState)(!1),[Je,wt]=(0,U.useState)(!1),[xt,K]=(0,U.useState)(!1),[fn,Ie]=(0,U.useState)(!0),[pt,Ce]=(0,U.useState)(""),[zt,Rt]=(0,U.useState)(!1),[B,Ne]=(0,U.useState)(!1),[oe,ae]=(0,U.useState)(""),[ie,he]=(0,U.useState)(""),[F,O]=(0,U.useState)(null),[$e,D]=(0,U.useState)(null),[Ve,be]=(0,U.useState)("3.0.2"),[De,ft]=(0,U.useState)(null),[Ae,Fn]=(0,U.useState)(null),mt=(0,U.useRef)(null),we=(0,U.useCallback)((u,_,A)=>{u?(L(u.id||"custom"),R(u.name||"Download Manager"),M(u.exe_path||""),ne(u.args_template||"{url}"),Se(!!u.found)):_!==void 0&&(M(_),Se(!!A))},[]),Wr=(0,U.useCallback)(async()=>{i(!0);let u=null;try{let _=new Promise((mn,Wo)=>{u=window.setTimeout(()=>Wo(new Error("Backend did not respond within 12s. Try restarting Steam or checking plugin logs.")),12e3)}),A=await Promise.race([j.getConfig(),_]);if(A.ok){A.plugin_version&&be(A.plugin_version),s(A.theme||"auto");let mn=A.open_mode;h(mn==="steam_browser"?"aria2":A.open_mode||"manager"),we(A.download_manager,A.fdm_path,A.fdm_found),A.debrid&&(Lt(A.debrid.provider||"none"),Pt(A.debrid.api_key||""),at(A.debrid.auto_download!==!1),At(!!A.debrid.add_only_if_cached),wt(!!A.debrid.configured)),A.hatchzip&&(Ie(!!A.hatchzip.enabled),Ce(A.hatchzip.exe_path||A.hatchzip.resolved_exe||""),Rt(!!A.hatchzip.found),Ne(!!A.hatchzip.keep_archive)),w(A.sources_dir||""),$(A.download_dir||""),f(Array.isArray(A.download_dirs)?A.download_dirs:[]),b(Array.isArray(A.sources)?A.sources:[])}else D({kind:"error",text:A.error||"Failed to load plugin configuration."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Failed to connect to backend."})}finally{u!==null&&window.clearTimeout(u),i(!1)}},[we]);(0,U.useEffect)(()=>{let u=mt.current?.ownerDocument||document;sr(u),u!==document&&sr(document),y(pd(u)),Wr().then(()=>{j.checkPluginUpdate(!1).then(_=>{_&&_.ok&&(ft(_),_.current_version&&be(_.current_version))}).catch(()=>{})})},[Wr]);let Ci=async()=>{O("check-update");try{let u=await j.checkPluginUpdate(!0);ft(u),u.ok?(u.current_version&&be(u.current_version),u.update_available&&u.latest_version?D({kind:"info",text:d("upd_available_title",{version:u.latest_version})}):D({kind:"success",text:d("upd_up_to_date",{version:u.current_version||Ve})})):D({kind:"error",text:u.error||"Could not check GitHub for updates."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Update check failed."})}finally{O(null)}},Ei=async()=>{O("install-update");try{let u=await j.installPluginUpdate(De?.download_url);if(u.ok){let _=u.new_version||De?.latest_version||Ve;Fn(_),be(_),ft(A=>A&&{...A,current_version:_,update_available:!1}),D({kind:"success",text:d("upd_done_restart",{version:_})})}else D({kind:"error",text:u.error||"Failed to install update."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Failed to install update."})}finally{O(null)}},Vo=(0,U.useMemo)(()=>{let u=ie.trim().toLowerCase();return u?v.filter(_=>_.name.toLowerCase().includes(u)||_.path_or_url.toLowerCase().includes(u)||_.type.toLowerCase().includes(u)):v},[v,ie]),qo=async()=>{O("browse-sources");try{let u=await j.browseSourceFiles();if(u.cancelled)return;if(u.sources&&b(u.sources),u.ok){let _=u.added??0,A=u.errors&&u.errors.length>0?` (${u.errors.join("; ")})`:"";D({kind:_>0?"success":"info",text:`Imported ${_} Hydra JSON source file(s).${A}`}),n?.()}else D({kind:"error",text:u.error||"Could not import selected JSON file(s)."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"File picker failed."})}finally{O(null)}},C=async()=>{O("open-folder");try{let u=await j.openSourcesFolder();u.ok?D({kind:"info",text:"Opened sources folder in File Explorer. Drop .json files there and click Rescan Local Folder."}):D({kind:"error",text:u.error||"Could not open sources folder."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Failed to open folder."})}finally{O(null)}},H=async u=>{u&&u.preventDefault();let _=oe.trim();if(!_){D({kind:"error",text:"Paste a local .json file path or remote URL first."});return}O("add-source");try{let A=await j.addSource(_);if(A.ok){b(A.sources||[]),ae("");let mn=A.added_count&&A.added_count>1?`Added ${A.added_count} Hydra JSON sources from folder.`:`Added source "${A.source?.name||"Source"}" (${A.source?.entry_count??0} entries).`;D({kind:"success",text:mn}),n?.()}else D({kind:"error",text:A.error||"Failed to add source."})}catch(A){D({kind:"error",text:A instanceof Error?A.message:"Failed to add source."})}finally{O(null)}},Y=async()=>{O("rescan");try{let u=await j.rescanLocalSources();if(u.ok){b(u.sources||[]);let _=u.added??0,A=u.updated??0,mn=u.errors?.length??0,Wo=`Folder rescan complete: ${_} added, ${A} updated.`;mn>0&&(Wo+=` Skipped ${mn} invalid JSON file(s).`),D({kind:mn>0?"info":"success",text:Wo}),n?.()}else D({kind:"error",text:u.error||"Local folder rescan failed."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Rescan failed."})}finally{O(null)}},Z=async u=>{O(`toggle:${u.id}`);try{let _=await j.toggleSource(u.id,!u.enabled);_.ok&&_.sources?(b(_.sources),n?.()):D({kind:"error",text:_.error||"Failed to toggle source."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Toggle failed."})}finally{O(null)}},V=async u=>{O(u?`refresh:${u}`:"refresh-all");try{let _=await j.refreshSources(u);if(_.ok){_.sources&&b(_.sources);let A=_.errors?.length??0;D({kind:A>0?"error":"success",text:A>0?`Refreshed with ${A} error(s): ${_.errors?.[0]?.error||""}`:`Refreshed ${_.refreshed??0} source(s) successfully.`}),n?.()}else D({kind:"error",text:_.error||"Refresh failed."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Refresh failed."})}finally{O(null)}},qe=async u=>{O(`remove:${u.id}`);try{let _=await j.removeSource(u.id);_.ok?(b(_.sources||[]),D({kind:"info",text:`Removed source "${u.name}".`}),n?.()):D({kind:"error",text:_.error||"Failed to remove source."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Remove failed."})}finally{O(null)}},G=async()=>{O("search-dm");try{let u=await j.searchDownloadManagers();u.ok?(Pe(Array.isArray(u.managers)?u.managers:[]),pe(!0),D({kind:u.managers&&u.managers.length>0?"success":"info",text:u.message||`Found ${u.managers?.length??0} download manager(s).`})):D({kind:"error",text:u.error||"Download manager search failed."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Failed to search for download managers."})}finally{O(null)}},Fe=async u=>{O(`select-dm:${u.id}`);try{let _=await j.setDownloadManager({exe_path:u.exe_path,name:u.name,args_template:u.args_template,manager_id:u.id});_.ok?(we(_.download_manager,_.fdm_path,_.fdm_found),D({kind:_.download_manager?.found?"success":"error",text:_.message||`Selected ${u.name}.`}),n?.()):D({kind:"error",text:_.error||"Failed to select download manager."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Selection failed."})}finally{O(null)}},Xe=async()=>{O("browse-dm");try{let u=await j.browseDownloadManagerExe();if(u.cancelled)return;if(u.ok&&u.exe_path){let _=await j.setDownloadManager({exe_path:u.exe_path,name:u.name||"",args_template:u.args_template||"{url}",manager_id:u.id||"custom"});_.ok?(we(_.download_manager,_.fdm_path,_.fdm_found),D({kind:_.download_manager?.found?"success":"error",text:_.message||`Selected ${u.name||u.exe_path}.`}),n?.()):D({kind:"error",text:_.error||"Could not save selected executable."})}else D({kind:"error",text:u.error||"Could not pick executable."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Browse failed."})}finally{O(null)}},On=async u=>{u&&u.preventDefault(),O("save-dm");try{let _=await j.setDownloadManager({exe_path:P,name:T,args_template:I,manager_id:N});_.ok?(we(_.download_manager,_.fdm_path,_.fdm_found),D({kind:_.download_manager?.found?"success":"error",text:_.message||"Download manager settings saved."}),n?.()):D({kind:"error",text:_.error||"Failed to save download manager settings."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{O(null)}},Ni=async()=>{O("browse-dl-dir");try{let u=await j.browseDownloadFolder();if(u.cancelled)return;u.ok&&u.download_dir?($(u.download_dir),Array.isArray(u.download_dirs)&&f(u.download_dirs),D({kind:"success",text:u.message||`Download folder set to ${u.download_dir}`}),n?.()):D({kind:"error",text:u.error||"Could not select download folder."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Folder picker failed."})}finally{O(null)}},ur=async u=>{let _=(u??k).trim();if(!_){D({kind:"error",text:"Enter or browse for a download folder path first."});return}O("save-dl-dir");try{let A=await j.setDownloadDir(_);A.ok?(A.download_dir&&$(A.download_dir),Array.isArray(A.download_dirs)&&f(A.download_dirs),D({kind:"success",text:A.message||`Download folder set to ${_}`}),n?.()):D({kind:"error",text:A.error||"Failed to save download folder."})}catch(A){D({kind:"error",text:A instanceof Error?A.message:"Save failed."})}finally{O(null)}},Di=async u=>{O("save-hz");try{let _=await j.setHatchZipConfig({enabled:u?.enabled??fn,exe_path:(u?.exe_path??pt).trim(),keep_archive:u?.keep_archive??B});_.ok&&_.hatchzip?(Ie(_.hatchzip.enabled),Ce(_.hatchzip.exe_path||_.hatchzip.resolved_exe||""),Rt(_.hatchzip.found),Ne(_.hatchzip.keep_archive),D({kind:_.hatchzip.found||!_.hatchzip.enabled?"success":"info",text:_.message||"HatchZip settings saved."}),n?.()):D({kind:"error",text:_.error||"Failed to save HatchZip settings."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{O(null)}},Gf=async()=>{O("browse-hz");try{let u=await j.browseHatchZipExe();if(u.cancelled)return;u.ok&&u.hatchzip?(Ie(u.hatchzip.enabled),Ce(u.hatchzip.exe_path||u.hatchzip.resolved_exe||""),Rt(u.hatchzip.found),Ne(u.hatchzip.keep_archive),D({kind:"success",text:u.message||"HatchZip executable configured."}),n?.()):D({kind:"error",text:u.error||"Could not pick HatchZip executable."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Browse failed."})}finally{O(null)}},Qf=async u=>{h(u),O("open-mode");try{let _=await j.setOpenMode(u);if(_.ok){let A={manager:d("opt_download_manager"),aria2:d("opt_aria2_queue"),external_browser:d("opt_default_browser")};D({kind:"success",text:d("banner_open_mode_saved",{label:A[u]})}),n?.()}else D({kind:"error",text:_.error||"Could not save open mode."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{O(null)}},Yf=async u=>{u&&u.preventDefault(),O("save-debrid");try{let _=await j.setDebridConfig({provider:le,api_key:te.trim(),auto_download:fe,add_only_if_cached:qt});_.ok?(_.debrid&&(Lt(_.debrid.provider),Pt(_.debrid.api_key),at(_.debrid.auto_download),At(!!_.debrid.add_only_if_cached),wt(_.debrid.configured)),D({kind:"success",text:_.message||"Debrid settings saved."}),n?.()):D({kind:"error",text:_.error||"Failed to save Debrid settings."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Save failed."})}finally{O(null)}},Zf=async()=>{O("test-debrid");try{let u=await j.setDebridConfig({provider:le,api_key:te.trim(),auto_download:fe,add_only_if_cached:qt});u.ok&&u.debrid&&(wt(u.debrid.configured),n?.());let _=await j.debridTestConnection();_.ok?D({kind:"success",text:_.message||"Debrid connection verified!"}):D({kind:"error",text:_.error||"Debrid connection failed."})}catch(u){D({kind:"error",text:u instanceof Error?u.message:"Connection test failed."})}finally{O(null)}},Mi=async u=>{s(u),O("theme");try{let _=await j.setTheme(u);_.ok?(D({kind:"success",text:d("banner_theme_saved",{theme:u})}),n?.(u)):D({kind:"error",text:_.error||"Could not update theme."})}catch(_){D({kind:"error",text:_ instanceof Error?_.message:"Theme update failed."})}finally{O(null)}};return(0,c.jsxs)("div",{className:"sedl-settings-root",ref:mt,children:[(0,c.jsxs)("div",{className:"sedl-settings-header",children:[(0,c.jsxs)("div",{children:[(0,c.jsxs)("h2",{className:"sedl-settings-title",children:[d("settings_title")," ",(0,c.jsxs)("span",{style:{fontSize:"12px",fontWeight:500,color:"#94a3b8"},children:["v",Ve]})]}),(0,c.jsx)("p",{className:"sedl-settings-subtitle",children:d("settings_subtitle")})]}),(0,c.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[(0,c.jsx)("button",{type:"button",className:"sedl-btn",disabled:F==="check-update"||F==="install-update",onClick:Ci,children:F==="check-update"?d("upd_btn_checking"):d("upd_btn_check")}),t&&(0,c.jsx)("button",{type:"button",className:"sedl-btn",onClick:t,children:d("btn_close")})]})]}),(De?.update_available||Ae)&&(0,c.jsxs)("div",{className:`sedl-update-bar${Ae?" sedl-update-ready":""}`,children:[(0,c.jsxs)("div",{className:"sedl-update-bar-info",children:[(0,c.jsx)("span",{className:"sedl-update-bar-title",children:Ae?d("upd_done_restart",{version:Ae}):d("upd_available_title",{version:De?.latest_version||""})}),!Ae&&De?.latest_version&&(0,c.jsx)("span",{className:"sedl-update-bar-sub",children:d("upd_available_sub",{current:De.current_version||Ve,latest:De.latest_version})})]}),(0,c.jsxs)("div",{className:"sedl-update-bar-actions",children:[!Ae&&(0,c.jsx)("button",{type:"button",className:"sedl-btn sedl-btn-primary",disabled:F==="install-update",onClick:Ei,children:F==="install-update"?d("upd_btn_updating"):d("upd_btn_update")}),De?.release_url&&(0,c.jsx)("button",{type:"button",className:"sedl-btn",onClick:()=>void j.openUrlInBrowser(De.release_url,"external_browser"),children:d("upd_btn_github")})]})]}),(0,c.jsxs)("div",{className:"sedl-tabs",role:"tablist","aria-label":d("settings_title"),children:[(0,c.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="sources",className:`sedl-tab-btn${r==="sources"?" sedl-tab-active":""}`,onClick:()=>o("sources"),children:[(0,c.jsx)("span",{children:d("tab_sources")}),(0,c.jsx)("span",{className:"sedl-tab-count",children:v.length})]}),(0,c.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="manager",className:`sedl-tab-btn${r==="manager"?" sedl-tab-active":""}`,onClick:()=>o("manager"),children:[(0,c.jsx)("span",{children:d("tab_manager")}),(0,c.jsx)("span",{className:`sedl-badge ${X?"sedl-badge-found":"sedl-badge-missing"}`,children:X?d("badge_ready"):d("badge_setup")})]}),(0,c.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="debrid",className:`sedl-tab-btn${r==="debrid"?" sedl-tab-active":""}`,onClick:()=>o("debrid"),children:[(0,c.jsx)("span",{children:d("tab_debrid")}),Je&&(0,c.jsx)("span",{className:"sedl-badge sedl-badge-found",children:d("badge_on")})]}),(0,c.jsx)("button",{type:"button",role:"tab","aria-selected":r==="appearance",className:`sedl-tab-btn${r==="appearance"?" sedl-tab-active":""}`,onClick:()=>o("appearance"),children:(0,c.jsx)("span",{children:d("tab_appearance")})})]}),$e&&(0,c.jsx)("div",{className:`sedl-banner sedl-banner-${$e.kind}`,role:"status",children:$e.text}),r==="sources"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsx)("div",{className:"sedl-section-heading",children:(0,c.jsx)("span",{children:d("sec_add_sources")})}),(0,c.jsxs)("div",{className:"sedl-quick-actions",children:[(0,c.jsxs)("button",{type:"button",className:"sedl-btn sedl-btn-primary",disabled:F!==null,onClick:qo,children:[(0,c.jsx)(v0,{}),(0,c.jsx)("span",{children:F==="browse-sources"?d("btn_selecting"):d("btn_browse_json")})]}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:C,children:[(0,c.jsx)(ki,{}),(0,c.jsx)("span",{children:d("btn_open_sources_dir")})]}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:Y,children:[(0,c.jsx)(md,{}),(0,c.jsx)("span",{children:F==="rescan"?d("btn_scanning"):d("btn_rescan_folder")})]})]}),(0,c.jsxs)("form",{className:"sedl-input-row",onSubmit:H,children:[(0,c.jsx)("input",{type:"text",className:"sedl-text-input",value:oe,onChange:u=>ae(u.target.value),placeholder:d("ph_add_source"),"aria-label":d("ph_add_source")}),(0,c.jsx)("button",{type:"submit",className:"sedl-btn",disabled:F!==null,children:F==="add-source"?d("btn_adding"):d("btn_add_source")})]}),x&&(0,c.jsxs)("div",{className:"sedl-muted-hint",children:[d("hint_drop_folder")," ",(0,c.jsx)("code",{children:x})]})]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:d("sec_registered_sources",{count:v.length})}),v.length>0&&(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:()=>V(),children:[(0,c.jsx)(md,{}),(0,c.jsx)("span",{children:F==="refresh-all"?d("btn_refreshing"):d("btn_refresh_all")})]})]}),v.length>3&&(0,c.jsx)("input",{type:"text",className:"sedl-text-input",value:ie,onChange:u=>he(u.target.value),placeholder:d("ph_filter_sources"),"aria-label":d("ph_filter_sources")}),a?(0,c.jsx)("div",{className:"sedl-empty-state",children:d("empty_loading_sources")}):v.length===0?(0,c.jsx)("div",{className:"sedl-empty-state",children:d("empty_no_sources")}):Vo.length===0?(0,c.jsx)("div",{className:"sedl-empty-state",children:d("empty_no_filter_match",{query:ie})}):(0,c.jsx)("div",{className:"sedl-source-list",children:Vo.map(u=>{let _=F===`refresh:${u.id}`||F==="refresh-all";return(0,c.jsxs)("div",{className:`sedl-source-card${u.enabled?"":" sedl-source-disabled"}`,children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsxs)("div",{className:"sedl-source-top",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:u.name}),(0,c.jsx)("span",{className:`sedl-badge ${u.type==="remote"?"sedl-badge-remote":"sedl-badge-local"}`,children:u.type==="remote"?d("badge_remote"):d("badge_local")})]}),(0,c.jsx)("div",{className:"sedl-source-path",title:u.path_or_url,children:u.path_or_url}),(0,c.jsxs)("div",{className:"sedl-source-meta",children:[(0,c.jsx)("span",{children:d("meta_entries",{count:u.entry_count.toLocaleString()})}),(0,c.jsx)("span",{children:d("meta_updated",{time:f0(u.last_updated)})})]}),u.error&&(0,c.jsxs)("div",{className:"sedl-source-error",children:["Error: ",u.error]})]}),(0,c.jsxs)("div",{className:"sedl-source-controls",children:[(0,c.jsxs)("label",{className:"sedl-toggle",title:u.enabled?"Disable":"Enable",children:[(0,c.jsx)("input",{type:"checkbox",checked:u.enabled,disabled:F!==null,onChange:()=>Z(u)}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]}),(0,c.jsx)("button",{type:"button",className:`sedl-btn sedl-btn-icon${_?" sedl-spinning":""}`,title:d("btn_refresh_all"),"aria-label":u.name,disabled:F!==null,onClick:()=>V(u.id),children:(0,c.jsx)(md,{})}),(0,c.jsx)("button",{type:"button",className:"sedl-btn sedl-btn-danger sedl-btn-icon",title:d("ov_remove_tip"),"aria-label":u.name,disabled:F!==null,onClick:()=>qe(u),children:(0,c.jsx)(g0,{})})]})]},u.id)})})]})]}),r==="manager"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsx)("div",{className:"sedl-section-heading",children:(0,c.jsx)("span",{children:d("sec_open_mode")})}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:d("hint_open_mode")}),(0,c.jsx)("div",{className:"sedl-theme-switcher",role:"radiogroup","aria-label":d("sec_open_mode"),children:[{value:"manager",label:d("opt_download_manager")},{value:"aria2",label:d("opt_aria2_queue")},{value:"external_browser",label:d("opt_default_browser")}].map(u=>(0,c.jsx)("button",{type:"button",role:"radio","aria-checked":p===u.value,disabled:F==="open-mode",className:`sedl-theme-pill${p===u.value?" sedl-active":""}`,onClick:()=>Qf(u.value),children:u.label},u.value))})]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:d("sec_download_location")}),k&&(0,c.jsx)("span",{className:"sedl-badge sedl-badge-found",title:k,children:d("badge_active")})]}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:d("hint_download_location")}),(0,c.jsxs)("form",{className:"sedl-input-row",onSubmit:u=>{u.preventDefault(),ur()},children:[(0,c.jsx)("input",{type:"text",className:"sedl-text-input",value:k,onChange:u=>$(u.target.value),placeholder:"D:\\Games","aria-label":d("sec_download_location")}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:Ni,children:[(0,c.jsx)(ki,{}),(0,c.jsx)("span",{children:F==="browse-dl-dir"?d("browsing"):d("browse")})]}),(0,c.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:F!==null,children:F==="save-dl-dir"?d("btn_saving"):d("btn_save")})]}),g.length>0&&(0,c.jsx)("div",{className:"sedl-preset-row",children:g.map(u=>{let _=u.trim().toLowerCase()===k.trim().toLowerCase();return(0,c.jsx)("button",{type:"button",className:"sedl-preset-chip",style:_?{borderColor:"#2ea043",background:"rgba(46, 160, 67, 0.22)",color:"#ffffff"}:void 0,disabled:F!==null,onClick:()=>void ur(u),children:u},u)})})]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:d("sec_hatchzip")}),(0,c.jsx)("span",{className:`sedl-badge ${zt?"sedl-badge-found":"sedl-badge-missing"}`,children:zt?d("badge_hz_found"):d("badge_hz_missing")})]}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:d("hint_hatchzip")}),(0,c.jsxs)("div",{className:"sedl-source-list",children:[(0,c.jsxs)("div",{className:"sedl-source-card",children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:d("lbl_hz_enable")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:d("hint_hz_enable")})]}),(0,c.jsxs)("label",{className:"sedl-toggle",children:[(0,c.jsx)("input",{type:"checkbox",checked:fn,disabled:F!==null,onChange:u=>{let _=u.target.checked;Ie(_),Di({enabled:_})}}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]})]}),(0,c.jsxs)("div",{className:"sedl-source-card",children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:d("lbl_hz_keep")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:d("hint_hz_keep")})]}),(0,c.jsxs)("label",{className:"sedl-toggle",children:[(0,c.jsx)("input",{type:"checkbox",checked:B,disabled:F!==null,onChange:u=>{let _=u.target.checked;Ne(_),Di({keep_archive:_})}}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]})]}),(0,c.jsxs)("form",{className:"sedl-field-group",onSubmit:u=>{u.preventDefault(),Di()},children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-hz-path",children:d("lbl_hz_path")}),(0,c.jsxs)("div",{className:"sedl-input-row",children:[(0,c.jsx)("input",{id:"sedl-hz-path",type:"text",className:"sedl-text-input",value:pt,onChange:u=>Ce(u.target.value),placeholder:"C:\\Users\\...\\AppData\\Local\\Programs\\HatchZip\\hz.exe"}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:Gf,children:[(0,c.jsx)(ki,{}),(0,c.jsx)("span",{children:F==="browse-hz"?d("browsing"):d("browse")})]}),(0,c.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:F!==null,children:F==="save-hz"?d("btn_saving"):d("btn_save")})]})]})]})]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:d("sec_search_dm")}),(0,c.jsx)("span",{className:`sedl-badge ${X?"sedl-badge-found":"sedl-badge-missing"}`,children:X?d("badge_dm_active",{name:T}):d("badge_dm_missing")})]}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:d("hint_search_dm")}),(0,c.jsxs)("div",{className:"sedl-quick-actions",children:[(0,c.jsxs)("button",{type:"button",className:"sedl-btn sedl-btn-primary",disabled:F!==null,onClick:G,children:[(0,c.jsx)(h0,{}),(0,c.jsx)("span",{children:F==="search-dm"?d("btn_searching_pc"):d("btn_search_dm")})]}),(0,c.jsxs)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:Xe,children:[(0,c.jsx)(ki,{}),(0,c.jsx)("span",{children:F==="browse-dm"?d("browsing"):d("btn_browse_exe")})]})]}),Ze&&(ee.length===0?(0,c.jsx)("div",{className:"sedl-empty-state",children:d("empty_no_dm")}):(0,c.jsx)("div",{className:"sedl-dm-grid",children:ee.map(u=>{let _=P.trim().toLowerCase()===u.exe_path.trim().toLowerCase();return(0,c.jsxs)("div",{className:`sedl-dm-card${_?" sedl-dm-active":""}`,children:[(0,c.jsxs)("div",{className:"sedl-dm-info",children:[(0,c.jsxs)("div",{className:"sedl-dm-name",children:[(0,c.jsx)("span",{children:u.name}),(0,c.jsx)("span",{className:"sedl-badge sedl-badge-local",children:m0(u.source)})]}),(0,c.jsx)("div",{className:"sedl-dm-path",children:u.exe_path}),(0,c.jsxs)("div",{className:"sedl-dm-args",children:["Args: ",(0,c.jsx)("code",{children:u.args_template})]})]}),(0,c.jsx)("button",{type:"button",className:`sedl-btn ${_?"":"sedl-btn-primary"}`,disabled:F!==null||_,onClick:()=>Fe(u),children:_?d("btn_selected"):d("btn_use_this")})]},`${u.id}-${u.exe_path}`)})}))]}),(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsx)("div",{className:"sedl-section-heading",children:(0,c.jsx)("span",{children:d("sec_active_dm_cfg")})}),(0,c.jsxs)("form",{className:"sedl-source-list",onSubmit:On,children:[(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-dm-name",children:d("lbl_display_name")}),(0,c.jsx)("input",{id:"sedl-dm-name",type:"text",className:"sedl-text-input",value:T,onChange:u=>R(u.target.value),placeholder:"Free Download Manager (FDM) / Internet Download Manager (IDM)"})]}),(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-dm-path",children:d("lbl_exe_path")}),(0,c.jsxs)("div",{className:"sedl-input-row",children:[(0,c.jsx)("input",{id:"sedl-dm-path",type:"text",className:"sedl-text-input",value:P,onChange:u=>M(u.target.value),placeholder:"C:\\Program Files\\Softdeluxe\\Free Download Manager\\fdm.exe"}),(0,c.jsx)("button",{type:"button",className:"sedl-btn",disabled:F!==null,onClick:Xe,children:d("browse")})]})]}),(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-dm-args",children:d("lbl_launch_args")}),(0,c.jsx)("input",{id:"sedl-dm-args",type:"text",className:"sedl-text-input",value:I,onChange:u=>ne(u.target.value),placeholder:"{url}"}),(0,c.jsx)("div",{className:"sedl-preset-row",children:p0.map(u=>(0,c.jsx)("button",{type:"button",className:"sedl-preset-chip",onClick:()=>ne(u.value),children:u.label},u.value))})]}),(0,c.jsx)("div",{className:"sedl-quick-actions",children:(0,c.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:F!==null,children:F==="save-dm"?d("btn_saving"):d("btn_save_dm")})})]})]})]}),r==="debrid"&&(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:d("sec_debrid")}),(0,c.jsx)("span",{className:`sedl-badge ${Je?"sedl-badge-found":"sedl-badge-local"}`,children:Je?`\u25CF ${le.toUpperCase()}`:d("badge_local_torrent")})]}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:d("hint_debrid")}),(0,c.jsxs)("form",{className:"sedl-source-list",onSubmit:Yf,children:[(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("span",{className:"sedl-field-label",children:d("lbl_debrid_provider")}),(0,c.jsx)("div",{className:"sedl-theme-switcher",style:{gridTemplateColumns:"repeat(4, minmax(0, 1fr))"},role:"radiogroup","aria-label":d("lbl_debrid_provider"),children:[{value:"none",label:d("opt_none_local")},{value:"torbox",label:"TorBox"},{value:"realdebrid",label:"Real-Debrid"},{value:"alldebrid",label:"AllDebrid"}].map(u=>(0,c.jsx)("button",{type:"button",role:"radio","aria-checked":le===u.value,className:`sedl-theme-pill${le===u.value?" sedl-active":""}`,onClick:()=>Lt(u.value),children:u.label},u.value))})]}),le!=="none"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("div",{className:"sedl-field-group",children:[(0,c.jsx)("label",{className:"sedl-field-label",htmlFor:"sedl-debrid-key",children:d("lbl_api_key",{provider:le==="torbox"?"TorBox":le==="realdebrid"?"Real-Debrid":"AllDebrid"})}),(0,c.jsxs)("div",{className:"sedl-input-row",children:[(0,c.jsx)("input",{id:"sedl-debrid-key",type:xt?"text":"password",className:"sedl-text-input",value:te,onChange:u=>Pt(u.target.value),placeholder:d("ph_api_key"),autoComplete:"off"}),(0,c.jsx)("button",{type:"button",className:"sedl-btn",onClick:()=>K(u=>!u),children:xt?d("btn_hide"):d("btn_show")})]})]}),(0,c.jsxs)("div",{className:"sedl-source-card",children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:d("lbl_auto_send")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:d("hint_auto_send")})]}),(0,c.jsxs)("label",{className:"sedl-toggle",children:[(0,c.jsx)("input",{type:"checkbox",checked:fe,onChange:u=>at(u.target.checked)}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]})]}),le==="torbox"&&(0,c.jsxs)("div",{className:"sedl-source-card",children:[(0,c.jsxs)("div",{className:"sedl-source-info",children:[(0,c.jsx)("span",{className:"sedl-source-name",children:d("lbl_only_if_cached")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:d("hint_only_if_cached")})]}),(0,c.jsxs)("label",{className:"sedl-toggle",children:[(0,c.jsx)("input",{type:"checkbox",checked:qt,onChange:u=>At(u.target.checked)}),(0,c.jsx)("span",{className:"sedl-toggle-slider"})]})]})]}),(0,c.jsxs)("div",{className:"sedl-quick-actions",children:[(0,c.jsx)("button",{type:"submit",className:"sedl-btn sedl-btn-primary",disabled:F!==null,children:F==="save-debrid"?d("btn_saving"):d("btn_save_debrid")}),le!=="none"&&(0,c.jsx)("button",{type:"button",className:"sedl-btn",disabled:F!==null||!te.trim(),onClick:Zf,children:F==="test-debrid"?d("btn_testing"):d("btn_test_connection")})]})]})]}),r==="appearance"&&(0,c.jsxs)("section",{className:"sedl-panel-section",children:[(0,c.jsxs)("div",{className:"sedl-section-heading",children:[(0,c.jsx)("span",{children:d("sec_card_theme")}),(0,c.jsx)("span",{className:"sedl-muted-hint",children:d("hint_auto_detected",{theme:m==="spacetheme"?d("opt_theme_space"):d("opt_theme_vanilla")})})]}),(0,c.jsx)("div",{className:"sedl-theme-switcher",role:"radiogroup","aria-label":d("sec_card_theme"),children:[{value:"auto",label:d("opt_theme_auto")},{value:"vanilla",label:d("opt_theme_vanilla")},{value:"spacetheme",label:d("opt_theme_space")}].map(u=>(0,c.jsx)("button",{type:"button",role:"radio","aria-checked":l===u.value,disabled:F==="theme",className:`sedl-theme-pill${l===u.value?" sedl-active":""}`,onClick:()=>Mi(u.value),children:u.label},u.value))}),(0,c.jsxs)("div",{className:"sedl-preview-grid",children:[(0,c.jsxs)("button",{type:"button",className:"sedl-preview-tile sedl-preview-vanilla",onClick:()=>Mi("vanilla"),children:[(0,c.jsx)("div",{style:{fontSize:13,fontWeight:500},children:d("preview_title")}),(0,c.jsx)("div",{className:"sedl-muted-hint",style:{color:"#8f98a0"},children:d("preview_vanilla_desc")}),(0,c.jsxs)("div",{className:"sedl-preview-bar",children:[(0,c.jsxs)("span",{className:"sedl-preview-select",children:[d("select_download_source")," \u25BE"]}),(0,c.jsx)("span",{className:"sedl-preview-btn-vanilla",children:d("btn_download")})]})]}),(0,c.jsxs)("button",{type:"button",className:"sedl-preview-tile sedl-preview-space",onClick:()=>Mi("spacetheme"),children:[(0,c.jsx)("div",{style:{fontSize:13,fontWeight:600},children:d("preview_title")}),(0,c.jsx)("div",{className:"sedl-muted-hint",children:d("preview_space_desc")}),(0,c.jsxs)("div",{className:"sedl-preview-bar",children:[(0,c.jsxs)("span",{className:"sedl-preview-select",children:[d("select_download_source")," \u25BE"]}),(0,c.jsx)("span",{className:"sedl-preview-btn-space",children:d("btn_download")})]})]})]})]})]})};var S=Hn(Uo(),1),yd="sedl-purchase-card-root",y0=/^\/app\/(\d+)(?:\/|$)/i,_0=()=>(0,S.jsx)("span",{className:"sedl-win-icon",title:"Windows",children:(0,S.jsx)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:(0,S.jsx)("path",{d:"M2 3.75 10.75 2.5v8.5H2V3.75Zm9.75-1.39L22 1v10h-10.25V2.36ZM2 12h8.75v8.5L2 19.25V12Zm9.75 0H22v10l-10.25-1.36V12Z"})})}),b0=()=>(0,S.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,S.jsx)("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),(0,S.jsx)("polyline",{points:"7 10 12 15 17 10"}),(0,S.jsx)("line",{x1:"12",y1:"15",x2:"12",y2:"3"})]}),w0=()=>(0,S.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,S.jsx)("line",{x1:"4",y1:"6",x2:"14",y2:"6"}),(0,S.jsx)("line",{x1:"4",y1:"12",x2:"11",y2:"12"}),(0,S.jsx)("line",{x1:"4",y1:"18",x2:"11",y2:"18"}),(0,S.jsx)("polyline",{points:"15 14 18 17 21 14"}),(0,S.jsx)("line",{x1:"18",y1:"9",x2:"18",y2:"17"})]}),x0=()=>(0,S.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,S.jsx)("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),(0,S.jsx)("polyline",{points:"7 10 12 15 17 10"}),(0,S.jsx)("line",{x1:"12",y1:"15",x2:"12",y2:"3"})]}),k0=({gameTitle:e,appId:t,headerImageUrl:n})=>{let[r,o]=(0,q.useState)(!0),[a,i]=(0,q.useState)([]),[l,s]=(0,q.useState)("direct"),[p,h]=(0,q.useState)(null),[m,y]=(0,q.useState)("0"),[x,w]=(0,q.useState)(!1),[k,$]=(0,q.useState)("auto"),[g,f]=(0,q.useState)(()=>qr("auto",document)),[v,b]=(0,q.useState)(!1),[N,L]=(0,q.useState)("manager"),[T,R]=(0,q.useState)(""),[P,M]=(0,q.useState)([]),[I,ne]=(0,q.useState)(!1),[X,Se]=(0,q.useState)("Free Download Manager"),[ee,Pe]=(0,q.useState)({provider:"none",api_key:"",configured:!1,auto_download:!0,add_only_if_cached:!1}),[Ze,pe]=(0,q.useState)({}),[le,Lt]=(0,q.useState)(null),[te,Pt]=(0,q.useState)(null),[fe,at]=(0,q.useState)(null),[qt,At]=(0,q.useState)(!1),Je=(0,q.useRef)(null),wt=(0,q.useRef)(null),[xt,K]=(0,q.useState)({kind:"idle",text:""}),[fn,Ie]=(0,q.useState)(!1),[pt,Ce]=(0,q.useState)("sources"),zt=(0,q.useRef)(null),{directMatches:Rt,torrentMatches:B}=(0,q.useMemo)(()=>dd(a),[a]),Ne=l==="torrents"?B:Rt,oe=(0,q.useCallback)(async()=>{o(!0),K({kind:"idle",text:""});try{let C=await j.getSourcesForGame(e,t);if(C.ok){let H=C.theme||"auto";$(H),f(qr(H,document));let Y=C.open_mode;L(Y==="steam_browser"?"aria2":C.open_mode||"manager"),C.download_dir&&R(C.download_dir),Array.isArray(C.download_dirs)&&M(C.download_dirs),C.download_manager?.name&&Se(C.download_manager.name),C.debrid&&Pe(C.debrid),Pt(null),at(null),wt.current=null,Je.current=null;let Z=Array.isArray(C.matches)?C.matches:[];i(Z);let V=dd(Z);V.directMatches.length===0&&V.torrentMatches.length>0?s("torrents"):s("direct"),h(null),y("0")}else i([]),K({kind:"error",text:C.error||"Failed to query external sources."})}catch(C){i([]),K({kind:"error",text:C instanceof Error?C.message:"Backend unavailable."})}finally{o(!1)}},[e,t]);(0,q.useEffect)(()=>{sr(document),Je.current=null,pe({}),oe()},[oe,t]),(0,q.useEffect)(()=>{let C=!1;return j.checkPluginUpdate(!1).then(H=>{!C&&H?.ok&&H.update_available&&H.latest_version&&Lt(H.latest_version)}).catch(()=>{}),()=>{C=!0}},[]),(0,q.useEffect)(()=>{if(ee.provider!=="torbox"||!ee.configured){pe({});return}let C=[],H=new Set;for(let Z of B)for(let V of Z.uris||[]){let qe=wi(V);qe&&!H.has(qe)&&(H.add(qe),C.push(qe))}if(C.length===0){pe({});return}let Y=!1;return j.checkTorboxCache(C).then(Z=>{if(Y||!Z||typeof Z!="object")return;let V={};for(let[qe,G]of Object.entries(Z))typeof G=="boolean"&&(V[qe.toLowerCase()]=G);pe(V)}).catch(()=>{}),()=>{Y=!0}},[B,ee.provider,ee.configured]);let ae=(0,q.useCallback)(async(C,H)=>{At(!0);let Y=C.provider==="torbox"&&(H??0)>1;K({kind:"idle",text:Y?d("msg_zipping_torbox",{count:H??0}):d("msg_requesting_debrid",{provider:lr(C.provider)})});try{let Z=await j.debridDownloadReady({job_id:C.job_id,provider:C.provider,app_id:t,dir:T||void 0,game_title:e,image_url:n||_d(document)}),V=Z.manager_name||(N==="aria2"?d("btn_aria2_queue"):X);Z.ok?(Pt(null),at(null),wt.current=null,K({kind:"success",text:d("msg_sent_debrid",{provider:lr(C.provider),target:V})})):K({kind:"error",text:Z.error||`Failed to hand off ${lr(C.provider)} link.`})}catch(Z){K({kind:"error",text:Z instanceof Error?Z.message:"Debrid download handoff failed."})}finally{At(!1)}},[X,N,t,T,e,n]);(0,q.useEffect)(()=>{if(!te||!te.job_id||!ee.configured)return;let C=!1,H=null,Y=0,Z=async()=>{try{let V=await j.debridGetStatus({job_id:te.job_id,provider:te.provider,app_id:t});if(C)return;if(Y=0,at(V),V.ok&&V.ready){ee.auto_download&&wt.current===te.job_id&&Je.current!==te.job_id&&(Je.current=te.job_id,ae(te,V.file_count));return}}catch(V){if(Y+=1,!C&&Y>=2){let qe=V instanceof Error?V.message:"Status poll failed";at(G=>G&&G.ok?G:{ok:!1,provider:te.provider,job_id:te.job_id,error:qe})}}C||(H=window.setTimeout(Z,3500))};return Z(),()=>{C=!0,H!==null&&window.clearTimeout(H)}},[te,t,ee.configured,ee.auto_download,ae]),(0,q.useEffect)(()=>{if(k!=="auto"){f(qr(k,document));return}let C=()=>f(qr("auto",document));C();let H=window.setTimeout(C,600),Y=new MutationObserver(C);return document.head&&Y.observe(document.head,{childList:!0,subtree:!1}),()=>{window.clearTimeout(H),Y.disconnect()}},[k]),(0,q.useEffect)(()=>{if(!x)return;let C=Y=>{zt.current&&!zt.current.contains(Y.target)&&w(!1)},H=Y=>{Y.key==="Escape"&&w(!1)};return document.addEventListener("mousedown",C),document.addEventListener("keydown",H),()=>{document.removeEventListener("mousedown",C),document.removeEventListener("keydown",H)}},[x]);let ie=p!==null&&p>=0&&p<Ne.length?Ne[p]:null,he=ie?ie.uris.filter(C=>!!(C&&C.trim())):[],F=Ne.length>0,O=a.length>0,$e=Of(g),D=C=>{s(C),h(null),y("0"),w(!1),K({kind:"idle",text:""})},Ve=async()=>{Pt(null),at(null),Je.current=null;try{await j.debridClearJob(t)}catch{}},be=async()=>{if(te)try{let C=await j.debridGetStatus({job_id:te.job_id,provider:te.provider,app_id:t});at(C)}catch{}},De=async C=>{if(!ie||v)return;if(he.length===0){K({kind:"error",text:d("msg_no_valid_links")});return}let H=m==="all"&&he.length>1,Y=Number.parseInt(m,10),Z=!Number.isNaN(Y)&&Y>=0&&Y<he.length?Y:0,V=H?he:[he[Z]],qe=C||(l==="torrents"&&ee.configured?"debrid":N);if(qe==="debrid"){if(!ee.configured){Ce("debrid"),Ie(!0);return}let G=lr(ee.provider);b(!0),K({kind:"idle",text:d("msg_sending_magnet",{provider:G})});try{let Fe=await j.debridAddTorrent({magnet:V[0],app_id:t,title:ie.title});if(Fe.ok&&Fe.job_id){let Xe=Fe.job||{provider:Fe.provider||ee.provider,job_id:Fe.job_id,title:ie.title,magnet:V[0],created_at:new Date().toISOString()};Je.current=null,wt.current=Xe.job_id,at(null),Pt(Xe),K({kind:"success",text:d("msg_added_torrent",{provider:G})})}else K({kind:"error",text:Fe.error||`Failed to add torrent to ${G}.`})}catch(Fe){K({kind:"error",text:Fe instanceof Error?Fe.message:`Failed to contact ${G}.`})}finally{b(!1)}return}if(qe==="aria2"){b(!0),K({kind:"idle",text:V.length===1?d("msg_queueing_aria2"):d("msg_queueing_aria2_multi",{count:V.length})});try{let G=0,Fe="";for(let Xe of V){let On=await j.aria2AddDownload(Xe,void 0,T||void 0,{app_id:t,game_title:e,image_url:n||_d(document)});On.ok?G++:Fe=On.error||"aria2c rejected the download URL."}G>0?K({kind:"success",text:G===1?d("msg_queued_aria2"):d("msg_queued_aria2_multi",{ok:G,total:V.length})}):K({kind:"error",text:Fe||"Could not queue download in aria2c."})}catch(G){K({kind:"error",text:G instanceof Error?G.message:"Failed to contact aria2c backend."})}finally{b(!1)}return}if(qe==="external_browser"){b(!0),K({kind:"idle",text:d("msg_opening_browser")});try{let G=await j.openUrlInBrowser(V[0],"external_browser");K({kind:G.ok?"success":"error",text:G.ok?G.message||"Opened link in default browser.":G.error||"Could not open link in default browser."})}catch(G){K({kind:"error",text:G instanceof Error?G.message:"Failed to open link in default browser."})}finally{b(!1)}return}b(!0),K({kind:"idle",text:V.length===1?d("msg_checking_link",{manager:X}):d("msg_sending_links",{count:V.length,manager:X})});try{if(V.length===1){let Xe=await j.resolveAndDownload(V[0]);if(Xe.requires_browser){let Ni=Xe.resolved_url||V[0],ur=await j.openUrlInBrowser(Ni,"external_browser");K({kind:ur.ok?"success":"error",text:ur.ok?d("msg_webpage_detected",{status:Xe.status_code||200}):ur.error||"HTML page detected, but browser window could not be opened."});return}let On=Xe.manager_name||(N==="aria2"?"aria2c (Steam Queue)":X);Xe.ok?K({kind:"success",text:Xe.message||`Download sent to ${On}.`}):K({kind:"error",text:Xe.error||`Failed to launch ${On}.`});return}let G=await j.sendBatchToFdm(V),Fe=G.manager_name||X;G.ok?K({kind:"success",text:G.message||`Sent ${V.length} links to ${Fe}.`}):K({kind:"error",text:G.error||`Failed to launch ${Fe}.`})}catch(G){K({kind:"error",text:G instanceof Error?G.message:`Failed to send download to ${X}.`})}finally{b(!1)}},ft=l==="torrents"&&ee.configured,Ae=lr(ee.provider),Fn=v?ft?d("btn_sending_to",{provider:Ae}):N==="aria2"?d("btn_queueing"):N==="manager"?d("btn_sending"):d("btn_opening"):ft?d("btn_send_to_provider",{provider:Ae}):N==="aria2"?d("btn_aria2_queue"):N==="external_browser"?d("btn_open_browser"):d("btn_download"),mt=ft?"manager":N==="manager"?"aria2":"manager",we=ft?d("tip_send_magnet_dm",{manager:X,provider:Ae}):mt==="aria2"?d("btn_aria2_queue"):d("tip_send_dm",{manager:X}),Wr=r?d("checking_sources"):F?ie?sd(ie).selectorLabel:l==="torrents"?d("select_torrent_source"):d("select_download_source"):l==="torrents"?d("no_torrents_found"):d("no_direct_links"),Ci=async C=>{R(C);try{let H=await j.setDownloadDir(C);H.ok&&(H.download_dir&&R(H.download_dir),Array.isArray(H.download_dirs)&&M(H.download_dirs))}catch{}},Ei=async()=>{if(!I){ne(!0);try{let C=await j.browseDownloadFolder();C.ok&&!C.cancelled&&C.download_dir&&(R(C.download_dir),Array.isArray(C.download_dirs)&&M(C.download_dirs),K({kind:"success",text:d("msg_save_folder_set",{dir:C.download_dir})}))}catch(C){K({kind:"error",text:C instanceof Error?C.message:"Could not open folder picker."})}finally{ne(!1)}}},Vo=(0,q.useCallback)(C=>{if(ee.provider!=="torbox"||!ee.configured)return null;let H=!1;for(let Y of C.uris||[]){let Z=wi(Y);if(Z&&Object.prototype.hasOwnProperty.call(Ze,Z)){if(Ze[Z]===!0)return!0;H=!0}}return H?!1:null},[Ze,ee.provider,ee.configured]),qo=Math.max(0,Math.min(100,Number(fe?.progress??0)));return(0,S.jsxs)("div",{className:"sedl-purchase-wrapper","data-sedl-appid":t,children:[(0,S.jsxs)("div",{className:`sedl-card ${$e}`,children:[(0,S.jsxs)("div",{className:"sedl-card-header",children:[(0,S.jsx)("h1",{className:"sedl-card-title",children:d("card_title",{game:e})}),(0,S.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[le&&(0,S.jsx)("button",{type:"button",className:"sedl-update-pill",title:d("upd_available_title",{version:le}),onClick:()=>{Ce("sources"),Ie(!0)},children:d("upd_badge_pill",{version:le})}),!r&&O&&(0,S.jsxs)("div",{className:"sedl-kind-switcher",role:"tablist","aria-label":"Download type",children:[(0,S.jsxs)("button",{type:"button",role:"tab","aria-selected":l==="direct",className:`sedl-kind-pill${l==="direct"?" sedl-kind-active":""}`,onClick:()=>D("direct"),children:[(0,S.jsx)("span",{children:d("tab_direct")}),(0,S.jsx)("span",{className:"sedl-kind-count",children:Rt.length})]}),(0,S.jsxs)("button",{type:"button",role:"tab","aria-selected":l==="torrents",className:`sedl-kind-pill${l==="torrents"?" sedl-kind-active":""}`,onClick:()=>D("torrents"),children:[(0,S.jsx)("span",{children:d("tab_torrents")}),(0,S.jsx)("span",{className:"sedl-kind-count",children:B.length})]})]})]})]}),ie&&he.length>1&&(0,S.jsxs)("div",{className:"sedl-link-picker-row",children:[(0,S.jsx)("label",{className:"sedl-link-picker-label",htmlFor:`sedl-link-select-${t}`,children:d("choose_link",{count:he.length})}),(0,S.jsxs)("select",{id:`sedl-link-select-${t}`,className:"sedl-link-select",value:m,title:m==="all"?d("all_links",{count:he.length}):he[Number.parseInt(m,10)||0]||"",onChange:C=>{y(C.target.value),K({kind:"idle",text:""})},children:[he.map((C,H)=>{let Y=Bf(C,H),Z=l==="torrents"?wi(C):null,V=Z&&Object.prototype.hasOwnProperty.call(Ze,Z)?Ze[Z]:null,qe=V===!0?` \xB7 ${d("badge_cached")}`:V===!1?` \xB7 ${d("badge_uncached")}`:"";return(0,S.jsxs)("option",{value:String(H),title:Y.detail,children:[Y.label,qe]},`${H}-${C.slice(0,32)}`)}),!ft&&(0,S.jsx)("option",{value:"all",children:d("all_links",{count:he.length})})]})]}),N==="aria2"&&!r&&O&&(0,S.jsxs)("div",{className:"sedl-link-picker-row",children:[(0,S.jsx)("label",{className:"sedl-link-picker-label",htmlFor:`sedl-dir-select-${t}`,children:d("save_to")}),(0,S.jsx)("select",{id:`sedl-dir-select-${t}`,className:"sedl-link-select",value:T,title:T||d("save_to"),onChange:C=>void Ci(C.target.value),children:(P.length>0?P:T?[T]:[]).map(C=>(0,S.jsx)("option",{value:C,children:C},C))}),(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn",disabled:I,title:d("browse"),onClick:Ei,children:I?d("browsing"):d("browse")})]}),te&&(0,S.jsxs)("div",{className:"sedl-debrid-tracker",children:[(0,S.jsxs)("div",{className:"sedl-tracker-top",children:[(0,S.jsxs)("div",{className:"sedl-tracker-title",children:[(0,S.jsx)("span",{className:"sedl-badge sedl-badge-found",children:fe?.provider_label||lr(te.provider)}),(0,S.jsx)("span",{className:"sedl-tracker-name",title:fe?.name||te.title,children:fe?.name||te.title||`Job #${te.job_id}`})]}),(0,S.jsxs)("div",{className:"sedl-tracker-actions",children:[fe?.ready&&(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn sedl-tracker-btn-ready",disabled:qt,onClick:()=>ae(te,fe.file_count),children:qt?te.provider==="torbox"&&(fe.file_count??0)>1?d("tracker_zipping"):d("btn_sending"):te.provider==="torbox"&&(fe.file_count??0)>1?d("tracker_zip_download",{count:fe.file_count??0}):d("tracker_download_via",{target:N==="aria2"?d("btn_aria2_queue"):X})}),(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn",title:d("tracker_refresh_tip"),onClick:be,children:"\u21BB"}),(0,S.jsx)("button",{type:"button",className:"sedl-tracker-btn",title:d("tracker_dismiss_tip"),onClick:Ve,children:"\xD7"})]})]}),(0,S.jsx)("div",{className:"sedl-progress-track",children:(0,S.jsx)("div",{className:"sedl-progress-fill",style:{width:`${qo}%`}})}),(0,S.jsxs)("div",{className:"sedl-tracker-stats",children:[(0,S.jsxs)("span",{children:[d("status_label")," ",(0,S.jsx)("strong",{children:fe?.error?`Error: ${fe.error}`:fe?.status||d("status_checking")})," \xB7 ",qo.toFixed(1),"%"]}),(0,S.jsxs)("span",{children:[fe?.ready?d("status_ready_direct"):`${If(fe?.speed_bps)} \xB7 ${d("status_seeders",{count:fe?.seeders??0})}`,fe?.size_bytes?` \xB7 ${ud(fe.size_bytes)}`:""]})]})]}),(0,S.jsxs)("div",{className:"sedl-card-footer-left",children:[(0,S.jsx)(_0,{}),xt.text?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("span",{className:`sedl-status-text${xt.kind==="success"?" sedl-status-success":xt.kind==="error"?" sedl-status-error":""}`,children:xt.text}),xt.kind==="error"&&(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Ce(l==="torrents"?"debrid":"manager"),Ie(!0)},children:d("configure_settings")})]}):!r&&!O?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("span",{className:"sedl-status-text",children:d("no_external_sources")}),(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Ce("sources"),Ie(!0)},children:d("open_plugin_settings")})]}):!r&&l==="torrents"?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("span",{className:"sedl-status-text",children:[B.length===1?d("torrent_option_one",{count:1}):d("torrent_option_many",{count:B.length})," \xB7 ",ee.configured?`${Ae}`:X]}),(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Ce("debrid"),Ie(!0)},children:ee.configured?d("debrid_settings"):d("setup_debrid")})]}):!r&&O?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("span",{className:"sedl-status-text",children:[Rt.length===1?d("direct_option_one",{count:1}):d("direct_option_many",{count:Rt.length})," ","\xB7 ",N==="aria2"?d("btn_aria2_queue"):X]}),(0,S.jsx)("button",{type:"button",className:"sedl-settings-link",onClick:()=>{Ce("sources"),Ie(!0)},children:d("plugin_settings")})]}):null]}),(0,S.jsxs)("div",{className:"sedl-action-bar",children:[(0,S.jsxs)("div",{className:"sedl-dropdown-anchor",ref:zt,children:[(0,S.jsxs)("button",{type:"button",className:"sedl-dropdown-trigger",disabled:r||!F,"aria-haspopup":"listbox","aria-expanded":x,title:ie?ie.title:Wr,onClick:()=>w(C=>!C),children:[(0,S.jsx)("span",{className:"sedl-dropdown-label",children:Wr}),(0,S.jsx)("span",{className:"sedl-dropdown-caret","aria-hidden":"true",children:"\u25BE"})]}),x&&F&&(0,S.jsx)("div",{className:"sedl-dropdown-menu",role:"listbox","aria-label":l==="torrents"?"External torrent sources":"External download sources",children:Ne.map((C,H)=>{let Y=sd(C),Z=p===H,V=l==="torrents"?Vo(C):null;return(0,S.jsxs)("button",{type:"button",role:"option","aria-selected":Z,title:`${C.source_name} \u2014 ${C.title}`,className:`sedl-dropdown-option${Z?" sedl-selected":""}`,onClick:()=>{h(H),y("0"),w(!1),K({kind:"idle",text:""})},children:[(0,S.jsxs)("span",{className:"sedl-option-primary",children:[(0,S.jsx)("span",{children:Y.headline}),(0,S.jsxs)("span",{className:"sedl-option-badges",children:[V===!0?(0,S.jsx)("span",{className:"sedl-cache-pill sedl-cache-pill-cached",children:d("badge_cached")}):V===!1?(0,S.jsx)("span",{className:"sedl-cache-pill sedl-cache-pill-uncached",children:d("badge_uncached")}):null,l==="torrents"?(0,S.jsx)("span",{className:"sedl-option-links-badge",children:d("badge_torrent")}):C.uris.length>1?(0,S.jsx)("span",{className:"sedl-option-links-badge",children:Y.meta}):null]})]}),(0,S.jsx)("span",{className:"sedl-option-secondary",children:Y.releaseTitle})]},`${l}-${C.source_id}-${H}`)})})]}),(0,S.jsx)("button",{type:"button",className:"sedl-download-btn",disabled:r||!ie||v,onClick:()=>De(),children:Fn}),(0,S.jsx)("button",{type:"button",className:"sedl-secondary-action-btn",disabled:r||!ie||v,title:we,"aria-label":we,onClick:()=>De(mt),children:mt==="aria2"?(0,S.jsx)(w0,{}):(0,S.jsx)(x0,{})})]})]}),fn&&(0,S.jsx)("div",{className:"sedl-modal-backdrop",role:"dialog","aria-modal":"true","aria-label":"Steam External DL Settings",onClick:C=>{C.target===C.currentTarget&&Ie(!1)},children:(0,S.jsx)("div",{className:"sedl-modal-container",children:(0,S.jsx)(gd,{initialTab:pt,onClose:()=>Ie(!1),onConfigChanged:C=>{C&&($(C),f(qr(C,document))),oe()}})})})]})},jo=null,Si=null,dr=null,hd=!1;function Wf(e=window.location){let t=(e.hostname||"").toLowerCase(),n=(e.pathname||"").match(y0);return!n||t&&!t.includes("steampowered.com")&&t!=="localhost"&&t!=="127.0.0.1"?null:n[1]}function S0(e=document){let n=(e.querySelector(".apphub_AppName")||e.querySelector("#appHubAppName"))?.textContent?.trim();return n||(e.title||"").replace(/\s+on\s+Steam\s*$/i,"").trim()||"This Game"}function _d(e=document){let t=e.querySelector("img.game_header_image_full")||e.querySelector(".game_header_image_ctn img"),n=t?.currentSrc||t?.src||"";if(n&&/^https?:\/\//i.test(n))return n;let r=e.querySelector('meta[property="og:image"]')?.content||"";return r&&/^https?:\/\//i.test(r)?r:""}function bd(){if(jo){try{jo.unmount()}catch{}jo=null}let e=document.getElementById(yd);e&&e.parentNode&&e.parentNode.removeChild(e),Si=null}function Vf(){if(typeof document>"u"||typeof window>"u")return;let e=Wf(window.location);if(!e){Si!==null&&bd();return}let t=document.getElementById("game_area_purchase");if(!t||document.readyState==="loading"&&!document.querySelector(".apphub_AppName"))return;let n=document.getElementById(yd);if(n&&Si===e&&t.contains(n))return;bd(),sr(document);let r=S0(document),o=_d(document),a=document.createElement("div");a.id=yd;let i=t.querySelectorAll(":scope > .game_area_purchase_game_wrapper, :scope > .game_area_purchase_game");i.length>0?i[i.length-1].insertAdjacentElement("afterend",a):t.appendChild(a),jo=(0,qf.createRoot)(a),Si=e,jo.render((0,S.jsx)(k0,{gameTitle:r,appId:e,headerImageUrl:o}))}function Kf(){if(typeof window>"u"||typeof document>"u")return()=>{};if(hd)return Vf(),()=>{};hd=!0;let e=!1,t=()=>{e||(e=!0,window.requestAnimationFrame(()=>{e=!1,Vf()}))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t(),dr=new MutationObserver(t),document.body?dr.observe(document.body,{childList:!0,subtree:!0}):document.addEventListener("DOMContentLoaded",()=>{document.body&&dr&&dr.observe(document.body,{childList:!0,subtree:!0})},{once:!0});let n=window.history.pushState,r=window.history.replaceState;return window.history.pushState=function(...o){let a=n.apply(this,o);return t(),a},window.history.replaceState=function(...o){let a=r.apply(this,o);return t(),a},window.addEventListener("popstate",t),()=>{hd=!1,window.removeEventListener("popstate",t),window.history.pushState=n,window.history.replaceState=r,dr&&(dr.disconnect(),dr=null),bd()}}typeof window<"u"&&(Wf(window.location)!==null&&Kf(),(window.location.hostname||"").toLowerCase().includes("steampowered.com")&&id());var C0=typeof void 0=="function"?(void 0)("get_fdm_downloads"):async()=>"[]",E0=typeof void 0=="function"?(void 0)("aria2_get_downloads"):async()=>"[]",N0=typeof void 0=="function"?(void 0)("aria2_pause"):async()=>'{"ok":false}',D0=typeof void 0=="function"?(void 0)("aria2_resume"):async()=>'{"ok":false}',M0=typeof void 0=="function"?(void 0)("aria2_remove"):async()=>'{"ok":false}',T0=typeof void 0=="function"?(void 0)("aria2_retry"):async()=>'{"ok":false}',L0=typeof void 0=="function"?(void 0)("open_download_folder"):async()=>'{"ok":false}',P0=typeof void 0=="function"?(void 0)("check_plugin_update"):async()=>'{"ok":false}',A0=typeof void 0=="function"?(void 0)("install_plugin_update"):async()=>'{"ok":false}',z0=typeof void 0=="function"?(void 0)("open_url_in_browser"):async()=>'{"ok":false}',vd=()=>{sr(document);let e=Kf(),t=id(),n=_f(()=>C0()),r=mf({getDownloads:()=>E0(),pause:l=>N0({payload:JSON.stringify({gid:l})}),resume:l=>D0({payload:JSON.stringify({gid:l})}),remove:l=>M0({payload:JSON.stringify({gid:l})}),retry:l=>T0({payload:JSON.stringify({gid:l})}),openFolder:l=>L0({payload:JSON.stringify({dir:l})})}),o=Af({checkUpdate:l=>P0({payload:JSON.stringify({force:!!l})}),installUpdate:l=>A0({payload:JSON.stringify(l?{download_url:l}:{})}),openUrl:l=>z0({payload:JSON.stringify({url:l,mode:"external_browser"})})}),a=()=>{o(),r(),n(),t(),e()};return{title:"Steam External DL",titleView:(0,S.jsx)("div",{children:"Steam External DL"}),icon:(0,S.jsx)(b0,{}),content:(0,S.jsx)(gd,{}),onDismount:a,onUnload:a}},wd;try{wd=typeof Qs=="function"?Qs(vd):vd}catch{wd=vd}var bv=wd;})();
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
