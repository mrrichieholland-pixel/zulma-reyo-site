import{r as i,j as r,u as be,q as J,s as M,t as st,v as it,w as B,x as lt,y as te,z as me,A as dt,B as ut,D as ft,C as mt,E as ht,R as Re,F as gt,G as pt,n as p,l as A,m as R,O as vt,T as xe,U as _,W as I,g as z,a as bt,d as ce,c as C,b as we,e as re,f as xt,h as U,i as ue,k as wt,P as yt,o as zt,p as jt}from"../chunks/chunk-B8HWYgIB.js";import{f as kt}from"../chunks/chunk-BFfvENuP.js";import{h as Ct,j as qt,g as Et}from"../chunks/chunk-Dj1M8s9_.js";/* empty css                      */const Te=i.forwardRef(({type:e="submit",children:t,...c},n)=>r.jsx("button",{type:e,...c,ref:n,children:t}));Te.displayName="Button";function St(){return new Promise(e=>{setTimeout(e,100),requestAnimationFrame(()=>{setTimeout(e,0)})})}var ne="focusScope.autoFocusOnMount",ae="focusScope.autoFocusOnUnmount",ye={bubbles:!1,cancelable:!0},Nt="FocusScope",Me=i.forwardRef((e,t)=>{const{loop:c=!1,trapped:n=!1,onMountAutoFocus:a,onUnmountAutoFocus:o,...d}=e,[s,x]=i.useState(null),v=be(a),h=be(o),f=i.useRef(null),g=J(t,l=>x(l)),b=i.useRef({paused:!1,pause(){this.paused=!0},resume(){this.paused=!1}}).current;i.useEffect(()=>{if(n){let l=function(w){if(b.paused||!s)return;const y=w.target;s.contains(y)?f.current=y:N(f.current,{select:!0})},u=function(w){if(b.paused||!s)return;const y=w.relatedTarget;y!==null&&(s.contains(y)||N(f.current,{select:!0}))},m=function(w){if(document.activeElement===document.body)for(const j of w)j.removedNodes.length>0&&N(s)};document.addEventListener("focusin",l),document.addEventListener("focusout",u);const k=new MutationObserver(m);return s&&k.observe(s,{childList:!0,subtree:!0}),()=>{document.removeEventListener("focusin",l),document.removeEventListener("focusout",u),k.disconnect()}}},[n,s,b.paused]),i.useEffect(()=>{if(s){je.add(b);const l=document.activeElement;if(!s.contains(l)){const m=new CustomEvent(ne,ye);s.addEventListener(ne,v),s.dispatchEvent(m),m.defaultPrevented||(At(_t(Pe(s)),{select:!0}),document.activeElement===l&&N(s))}return()=>{s.removeEventListener(ne,v),setTimeout(()=>{const m=new CustomEvent(ae,ye);s.addEventListener(ae,h),s.dispatchEvent(m),m.defaultPrevented||N(l??document.body,{select:!0}),s.removeEventListener(ae,h),je.remove(b)},0)}}},[s,v,h,b]);const q=i.useCallback(l=>{if(!c&&!n||b.paused)return;const u=l.key==="Tab"&&!l.altKey&&!l.ctrlKey&&!l.metaKey,m=document.activeElement;if(u&&m){const k=l.currentTarget,[w,y]=Rt(k);w&&y?!l.shiftKey&&m===y?(l.preventDefault(),c&&N(w,{select:!0})):l.shiftKey&&m===w&&(l.preventDefault(),c&&N(y,{select:!0})):m===k&&l.preventDefault()}},[c,n,b.paused]);return r.jsx(M.div,{tabIndex:-1,...d,ref:g,onKeyDown:q})});Me.displayName=Nt;function At(e,{select:t=!1}={}){const c=document.activeElement;for(const n of e)if(N(n,{select:t}),document.activeElement!==c)return}function Rt(e){const t=Pe(e),c=ze(t,e),n=ze(t.reverse(),e);return[c,n]}function Pe(e){const t=[],c=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode:n=>{const a=n.tagName==="INPUT"&&n.type==="hidden";return n.disabled||n.hidden||a?NodeFilter.FILTER_SKIP:n.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});for(;c.nextNode();)t.push(c.currentNode);return t}function ze(e,t){for(const c of e)if(!Tt(c,{upTo:t}))return c}function Tt(e,{upTo:t}){if(getComputedStyle(e).visibility==="hidden")return!0;for(;e;){if(t!==void 0&&e===t)return!1;if(getComputedStyle(e).display==="none")return!0;e=e.parentElement}return!1}function Mt(e){return e instanceof HTMLInputElement&&"select"in e}function N(e,{select:t=!1}={}){if(e&&e.focus){const c=document.activeElement;e.focus({preventScroll:!0}),e!==c&&Mt(e)&&t&&e.select()}}var je=Pt();function Pt(){let e=[];return{add(t){const c=e[0];t!==c&&c?.pause(),e=ke(e,t),e.unshift(t)},remove(t){e=ke(e,t),e[0]?.resume()}}}function ke(e,t){const c=[...e],n=c.indexOf(t);return n!==-1&&c.splice(n,1),c}function _t(e){return e.filter(t=>t.tagName!=="A")}var It="Portal",_e=i.forwardRef((e,t)=>{const{container:c,...n}=e,[a,o]=i.useState(!1);st(()=>o(!0),[]);const d=c||a&&globalThis?.document?.body;return d?it.createPortal(r.jsx(M.div,{...n,ref:t}),d):null});_e.displayName=It;var oe=0;function Dt(){i.useEffect(()=>{const e=document.querySelectorAll("[data-radix-focus-guard]");return document.body.insertAdjacentElement("afterbegin",e[0]??Ce()),document.body.insertAdjacentElement("beforeend",e[1]??Ce()),oe++,()=>{oe===1&&document.querySelectorAll("[data-radix-focus-guard]").forEach(t=>t.remove()),oe--}},[])}function Ce(){const e=document.createElement("span");return e.setAttribute("data-radix-focus-guard",""),e.tabIndex=0,e.style.outline="none",e.style.opacity="0",e.style.position="fixed",e.style.pointerEvents="none",e}var S=function(){return S=Object.assign||function(t){for(var c,n=1,a=arguments.length;n<a;n++){c=arguments[n];for(var o in c)Object.prototype.hasOwnProperty.call(c,o)&&(t[o]=c[o])}return t},S.apply(this,arguments)};function Ie(e,t){var c={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.indexOf(n)<0&&(c[n]=e[n]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var a=0,n=Object.getOwnPropertySymbols(e);a<n.length;a++)t.indexOf(n[a])<0&&Object.prototype.propertyIsEnumerable.call(e,n[a])&&(c[n[a]]=e[n[a]]);return c}function Ot(e,t,c){if(c||arguments.length===2)for(var n=0,a=t.length,o;n<a;n++)(o||!(n in t))&&(o||(o=Array.prototype.slice.call(t,0,n)),o[n]=t[n]);return e.concat(o||Array.prototype.slice.call(t))}var $="right-scroll-bar-position",G="width-before-scroll-bar",Lt="with-scroll-bars-hidden",Ft="--removed-body-scroll-bar-size";function se(e,t){return typeof e=="function"?e(t):e&&(e.current=t),e}function Wt(e,t){var c=i.useState(function(){return{value:e,callback:t,facade:{get current(){return c.value},set current(n){var a=c.value;a!==n&&(c.value=n,c.callback(n,a))}}}})[0];return c.callback=t,c.facade}var Bt=typeof window<"u"?i.useLayoutEffect:i.useEffect,qe=new WeakMap;function Ut(e,t){var c=Wt(null,function(n){return e.forEach(function(a){return se(a,n)})});return Bt(function(){var n=qe.get(c);if(n){var a=new Set(n),o=new Set(e),d=c.current;a.forEach(function(s){o.has(s)||se(s,null)}),o.forEach(function(s){a.has(s)||se(s,d)})}qe.set(c,e)},[e]),c}function Ht(e){return e}function Zt(e,t){t===void 0&&(t=Ht);var c=[],n=!1,a={read:function(){if(n)throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");return c.length?c[c.length-1]:e},useMedium:function(o){var d=t(o,n);return c.push(d),function(){c=c.filter(function(s){return s!==d})}},assignSyncMedium:function(o){for(n=!0;c.length;){var d=c;c=[],d.forEach(o)}c={push:function(s){return o(s)},filter:function(){return c}}},assignMedium:function(o){n=!0;var d=[];if(c.length){var s=c;c=[],s.forEach(o),d=c}var x=function(){var h=d;d=[],h.forEach(o)},v=function(){return Promise.resolve().then(x)};v(),c={push:function(h){d.push(h),v()},filter:function(h){return d=d.filter(h),c}}}};return a}function Yt(e){e===void 0&&(e={});var t=Zt(null);return t.options=S({async:!0,ssr:!1},e),t}var De=function(e){var t=e.sideCar,c=Ie(e,["sideCar"]);if(!t)throw new Error("Sidecar: please provide `sideCar` property to import the right car");var n=t.read();if(!n)throw new Error("Sidecar medium not found");return i.createElement(n,S({},c))};De.isSideCarExport=!0;function Vt(e,t){return e.useMedium(t),De}var Oe=Yt(),ie=function(){},Q=i.forwardRef(function(e,t){var c=i.useRef(null),n=i.useState({onScrollCapture:ie,onWheelCapture:ie,onTouchMoveCapture:ie}),a=n[0],o=n[1],d=e.forwardProps,s=e.children,x=e.className,v=e.removeScrollBar,h=e.enabled,f=e.shards,g=e.sideCar,b=e.noIsolation,q=e.inert,l=e.allowPinchZoom,u=e.as,m=u===void 0?"div":u,k=e.gapMode,w=Ie(e,["forwardProps","children","className","removeScrollBar","enabled","shards","sideCar","noIsolation","inert","allowPinchZoom","as","gapMode"]),y=g,j=Ut([c,t]),P=S(S({},w),a);return i.createElement(i.Fragment,null,h&&i.createElement(y,{sideCar:Oe,removeScrollBar:v,shards:f,noIsolation:b,inert:q,setCallbacks:o,allowPinchZoom:!!l,lockRef:c,gapMode:k}),d?i.cloneElement(i.Children.only(s),S(S({},P),{ref:j})):i.createElement(m,S({},P,{className:x,ref:j}),s))});Q.defaultProps={enabled:!0,removeScrollBar:!0,inert:!1};Q.classNames={fullWidth:G,zeroRight:$};var Kt=function(){if(typeof __webpack_nonce__<"u")return __webpack_nonce__};function $t(){if(!document)return null;var e=document.createElement("style");e.type="text/css";var t=Kt();return t&&e.setAttribute("nonce",t),e}function Gt(e,t){e.styleSheet?e.styleSheet.cssText=t:e.appendChild(document.createTextNode(t))}function Xt(e){var t=document.head||document.getElementsByTagName("head")[0];t.appendChild(e)}var Jt=function(){var e=0,t=null;return{add:function(c){e==0&&(t=$t())&&(Gt(t,c),Xt(t)),e++},remove:function(){e--,!e&&t&&(t.parentNode&&t.parentNode.removeChild(t),t=null)}}},Qt=function(){var e=Jt();return function(t,c){i.useEffect(function(){return e.add(t),function(){e.remove()}},[t&&c])}},Le=function(){var e=Qt(),t=function(c){var n=c.styles,a=c.dynamic;return e(n,a),null};return t},ec={left:0,top:0,right:0,gap:0},le=function(e){return parseInt(e||"",10)||0},tc=function(e){var t=window.getComputedStyle(document.body),c=t[e==="padding"?"paddingLeft":"marginLeft"],n=t[e==="padding"?"paddingTop":"marginTop"],a=t[e==="padding"?"paddingRight":"marginRight"];return[le(c),le(n),le(a)]},cc=function(e){if(e===void 0&&(e="margin"),typeof window>"u")return ec;var t=tc(e),c=document.documentElement.clientWidth,n=window.innerWidth;return{left:t[0],top:t[1],right:t[2],gap:Math.max(0,n-c+t[2]-t[0])}},rc=Le(),F="data-scroll-locked",nc=function(e,t,c,n){var a=e.left,o=e.top,d=e.right,s=e.gap;return c===void 0&&(c="margin"),`
  .`.concat(Lt,` {
   overflow: hidden `).concat(n,`;
   padding-right: `).concat(s,"px ").concat(n,`;
  }
  body[`).concat(F,`] {
    overflow: hidden `).concat(n,`;
    overscroll-behavior: contain;
    `).concat([t&&"position: relative ".concat(n,";"),c==="margin"&&`
    padding-left: `.concat(a,`px;
    padding-top: `).concat(o,`px;
    padding-right: `).concat(d,`px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(s,"px ").concat(n,`;
    `),c==="padding"&&"padding-right: ".concat(s,"px ").concat(n,";")].filter(Boolean).join(""),`
  }
  
  .`).concat($,` {
    right: `).concat(s,"px ").concat(n,`;
  }
  
  .`).concat(G,` {
    margin-right: `).concat(s,"px ").concat(n,`;
  }
  
  .`).concat($," .").concat($,` {
    right: 0 `).concat(n,`;
  }
  
  .`).concat(G," .").concat(G,` {
    margin-right: 0 `).concat(n,`;
  }
  
  body[`).concat(F,`] {
    `).concat(Ft,": ").concat(s,`px;
  }
`)},Ee=function(){var e=parseInt(document.body.getAttribute(F)||"0",10);return isFinite(e)?e:0},ac=function(){i.useEffect(function(){return document.body.setAttribute(F,(Ee()+1).toString()),function(){var e=Ee()-1;e<=0?document.body.removeAttribute(F):document.body.setAttribute(F,e.toString())}},[])},oc=function(e){var t=e.noRelative,c=e.noImportant,n=e.gapMode,a=n===void 0?"margin":n;ac();var o=i.useMemo(function(){return cc(a)},[a]);return i.createElement(rc,{styles:nc(o,!t,a,c?"":"!important")})},fe=!1;if(typeof window<"u")try{var Z=Object.defineProperty({},"passive",{get:function(){return fe=!0,!0}});window.addEventListener("test",Z,Z),window.removeEventListener("test",Z,Z)}catch{fe=!1}var D=fe?{passive:!1}:!1,sc=function(e){return e.tagName==="TEXTAREA"},Fe=function(e,t){if(!(e instanceof Element))return!1;var c=window.getComputedStyle(e);return c[t]!=="hidden"&&!(c.overflowY===c.overflowX&&!sc(e)&&c[t]==="visible")},ic=function(e){return Fe(e,"overflowY")},lc=function(e){return Fe(e,"overflowX")},Se=function(e,t){var c=t.ownerDocument,n=t;do{typeof ShadowRoot<"u"&&n instanceof ShadowRoot&&(n=n.host);var a=We(e,n);if(a){var o=Be(e,n),d=o[1],s=o[2];if(d>s)return!0}n=n.parentNode}while(n&&n!==c.body);return!1},dc=function(e){var t=e.scrollTop,c=e.scrollHeight,n=e.clientHeight;return[t,c,n]},uc=function(e){var t=e.scrollLeft,c=e.scrollWidth,n=e.clientWidth;return[t,c,n]},We=function(e,t){return e==="v"?ic(t):lc(t)},Be=function(e,t){return e==="v"?dc(t):uc(t)},fc=function(e,t){return e==="h"&&t==="rtl"?-1:1},mc=function(e,t,c,n,a){var o=fc(e,window.getComputedStyle(t).direction),d=o*n,s=c.target,x=t.contains(s),v=!1,h=d>0,f=0,g=0;do{var b=Be(e,s),q=b[0],l=b[1],u=b[2],m=l-u-o*q;(q||m)&&We(e,s)&&(f+=m,g+=q),s instanceof ShadowRoot?s=s.host:s=s.parentNode}while(!x&&s!==document.body||x&&(t.contains(s)||t===s));return(h&&Math.abs(f)<1||!h&&Math.abs(g)<1)&&(v=!0),v},Y=function(e){return"changedTouches"in e?[e.changedTouches[0].clientX,e.changedTouches[0].clientY]:[0,0]},Ne=function(e){return[e.deltaX,e.deltaY]},Ae=function(e){return e&&"current"in e?e.current:e},hc=function(e,t){return e[0]===t[0]&&e[1]===t[1]},gc=function(e){return`
  .block-interactivity-`.concat(e,` {pointer-events: none;}
  .allow-interactivity-`).concat(e,` {pointer-events: all;}
`)},pc=0,O=[];function vc(e){var t=i.useRef([]),c=i.useRef([0,0]),n=i.useRef(),a=i.useState(pc++)[0],o=i.useState(Le)[0],d=i.useRef(e);i.useEffect(function(){d.current=e},[e]),i.useEffect(function(){if(e.inert){document.body.classList.add("block-interactivity-".concat(a));var l=Ot([e.lockRef.current],(e.shards||[]).map(Ae),!0).filter(Boolean);return l.forEach(function(u){return u.classList.add("allow-interactivity-".concat(a))}),function(){document.body.classList.remove("block-interactivity-".concat(a)),l.forEach(function(u){return u.classList.remove("allow-interactivity-".concat(a))})}}},[e.inert,e.lockRef.current,e.shards]);var s=i.useCallback(function(l,u){if("touches"in l&&l.touches.length===2||l.type==="wheel"&&l.ctrlKey)return!d.current.allowPinchZoom;var m=Y(l),k=c.current,w="deltaX"in l?l.deltaX:k[0]-m[0],y="deltaY"in l?l.deltaY:k[1]-m[1],j,P=l.target,W=Math.abs(w)>Math.abs(y)?"h":"v";if("touches"in l&&W==="h"&&P.type==="range")return!1;var H=Se(W,P);if(!H)return!0;if(H?j=W:(j=W==="v"?"h":"v",H=Se(W,P)),!H)return!1;if(!n.current&&"changedTouches"in l&&(w||y)&&(n.current=j),!j)return!0;var ve=n.current||j;return mc(ve,u,l,ve==="h"?w:y)},[]),x=i.useCallback(function(l){var u=l;if(!(!O.length||O[O.length-1]!==o)){var m="deltaY"in u?Ne(u):Y(u),k=t.current.filter(function(j){return j.name===u.type&&(j.target===u.target||u.target===j.shadowParent)&&hc(j.delta,m)})[0];if(k&&k.should){u.cancelable&&u.preventDefault();return}if(!k){var w=(d.current.shards||[]).map(Ae).filter(Boolean).filter(function(j){return j.contains(u.target)}),y=w.length>0?s(u,w[0]):!d.current.noIsolation;y&&u.cancelable&&u.preventDefault()}}},[]),v=i.useCallback(function(l,u,m,k){var w={name:l,delta:u,target:m,should:k,shadowParent:bc(m)};t.current.push(w),setTimeout(function(){t.current=t.current.filter(function(y){return y!==w})},1)},[]),h=i.useCallback(function(l){c.current=Y(l),n.current=void 0},[]),f=i.useCallback(function(l){v(l.type,Ne(l),l.target,s(l,e.lockRef.current))},[]),g=i.useCallback(function(l){v(l.type,Y(l),l.target,s(l,e.lockRef.current))},[]);i.useEffect(function(){return O.push(o),e.setCallbacks({onScrollCapture:f,onWheelCapture:f,onTouchMoveCapture:g}),document.addEventListener("wheel",x,D),document.addEventListener("touchmove",x,D),document.addEventListener("touchstart",h,D),function(){O=O.filter(function(l){return l!==o}),document.removeEventListener("wheel",x,D),document.removeEventListener("touchmove",x,D),document.removeEventListener("touchstart",h,D)}},[]);var b=e.removeScrollBar,q=e.inert;return i.createElement(i.Fragment,null,q?i.createElement(o,{styles:gc(a)}):null,b?i.createElement(oc,{gapMode:e.gapMode}):null)}function bc(e){for(var t=null;e!==null;)e instanceof ShadowRoot&&(t=e.host,e=e.host),e=e.parentNode;return t}const xc=Vt(Oe,vc);var Ue=i.forwardRef(function(e,t){return i.createElement(Q,S({},e,{ref:t,sideCar:xc}))});Ue.classNames=Q.classNames;var wc=function(e){if(typeof document>"u")return null;var t=Array.isArray(e)?e[0]:e;return t.ownerDocument.body},L=new WeakMap,V=new WeakMap,K={},de=0,He=function(e){return e&&(e.host||He(e.parentNode))},yc=function(e,t){return t.map(function(c){if(e.contains(c))return c;var n=He(c);return n&&e.contains(n)?n:(console.error("aria-hidden",c,"in not contained inside",e,". Doing nothing"),null)}).filter(function(c){return!!c})},zc=function(e,t,c,n){var a=yc(t,Array.isArray(e)?e:[e]);K[c]||(K[c]=new WeakMap);var o=K[c],d=[],s=new Set,x=new Set(a),v=function(f){!f||s.has(f)||(s.add(f),v(f.parentNode))};a.forEach(v);var h=function(f){!f||x.has(f)||Array.prototype.forEach.call(f.children,function(g){if(s.has(g))h(g);else try{var b=g.getAttribute(n),q=b!==null&&b!=="false",l=(L.get(g)||0)+1,u=(o.get(g)||0)+1;L.set(g,l),o.set(g,u),d.push(g),l===1&&q&&V.set(g,!0),u===1&&g.setAttribute(c,"true"),q||g.setAttribute(n,"true")}catch(m){console.error("aria-hidden: cannot operate on ",g,m)}})};return h(t),s.clear(),de++,function(){d.forEach(function(f){var g=L.get(f)-1,b=o.get(f)-1;L.set(f,g),o.set(f,b),g||(V.has(f)||f.removeAttribute(n),V.delete(f)),b||f.removeAttribute(c)}),de--,de||(L=new WeakMap,L=new WeakMap,V=new WeakMap,K={})}},jc=function(e,t,c){c===void 0&&(c="data-aria-hidden");var n=Array.from(Array.isArray(e)?e:[e]),a=wc(e);return a?(n.push.apply(n,Array.from(a.querySelectorAll("[aria-live]"))),zc(n,a,c,"aria-hidden")):function(){return null}},ee="Dialog",[Ze]=dt(ee),[kc,E]=Ze(ee),Ye=e=>{const{__scopeDialog:t,children:c,open:n,defaultOpen:a,onOpenChange:o,modal:d=!0}=e,s=i.useRef(null),x=i.useRef(null),[v,h]=lt({prop:n,defaultProp:a??!1,onChange:o,caller:ee});return r.jsx(kc,{scope:t,triggerRef:s,contentRef:x,contentId:te(),titleId:te(),descriptionId:te(),open:v,onOpenChange:h,onOpenToggle:i.useCallback(()=>h(f=>!f),[h]),modal:d,children:c})};Ye.displayName=ee;var Ve="DialogTrigger",Ke=i.forwardRef((e,t)=>{const{__scopeDialog:c,...n}=e,a=E(Ve,c),o=J(t,a.triggerRef);return r.jsx(M.button,{type:"button","aria-haspopup":"dialog","aria-expanded":a.open,"aria-controls":a.contentId,"data-state":pe(a.open),...n,ref:o,onClick:B(e.onClick,a.onOpenToggle)})});Ke.displayName=Ve;var he="DialogPortal",[Cc,$e]=Ze(he,{forceMount:void 0}),Ge=e=>{const{__scopeDialog:t,forceMount:c,children:n,container:a}=e,o=E(he,t);return r.jsx(Cc,{scope:t,forceMount:c,children:i.Children.map(n,d=>r.jsx(me,{present:c||o.open,children:r.jsx(_e,{asChild:!0,container:a,children:d})}))})};Ge.displayName=he;var X="DialogOverlay",Xe=i.forwardRef((e,t)=>{const c=$e(X,e.__scopeDialog),{forceMount:n=c.forceMount,...a}=e,o=E(X,e.__scopeDialog);return o.modal?r.jsx(me,{present:n||o.open,children:r.jsx(Ec,{...a,ref:t})}):null});Xe.displayName=X;var qc=ut("DialogOverlay.RemoveScroll"),Ec=i.forwardRef((e,t)=>{const{__scopeDialog:c,...n}=e,a=E(X,c);return r.jsx(Ue,{as:qc,allowPinchZoom:!0,shards:[a.contentRef],children:r.jsx(M.div,{"data-state":pe(a.open),...n,ref:t,style:{pointerEvents:"auto",...n.style}})})}),T="DialogContent",Je=i.forwardRef((e,t)=>{const c=$e(T,e.__scopeDialog),{forceMount:n=c.forceMount,...a}=e,o=E(T,e.__scopeDialog);return r.jsx(me,{present:n||o.open,children:o.modal?r.jsx(Sc,{...a,ref:t}):r.jsx(Nc,{...a,ref:t})})});Je.displayName=T;var Sc=i.forwardRef((e,t)=>{const c=E(T,e.__scopeDialog),n=i.useRef(null),a=J(t,c.contentRef,n);return i.useEffect(()=>{const o=n.current;if(o)return jc(o)},[]),r.jsx(Qe,{...e,ref:a,trapFocus:c.open,disableOutsidePointerEvents:!0,onCloseAutoFocus:B(e.onCloseAutoFocus,o=>{o.preventDefault(),c.triggerRef.current?.focus()}),onPointerDownOutside:B(e.onPointerDownOutside,o=>{const d=o.detail.originalEvent,s=d.button===0&&d.ctrlKey===!0;(d.button===2||s)&&o.preventDefault()}),onFocusOutside:B(e.onFocusOutside,o=>o.preventDefault())})}),Nc=i.forwardRef((e,t)=>{const c=E(T,e.__scopeDialog),n=i.useRef(!1),a=i.useRef(!1);return r.jsx(Qe,{...e,ref:t,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:o=>{e.onCloseAutoFocus?.(o),o.defaultPrevented||(n.current||c.triggerRef.current?.focus(),o.preventDefault()),n.current=!1,a.current=!1},onInteractOutside:o=>{e.onInteractOutside?.(o),o.defaultPrevented||(n.current=!0,o.detail.originalEvent.type==="pointerdown"&&(a.current=!0));const d=o.target;c.triggerRef.current?.contains(d)&&o.preventDefault(),o.detail.originalEvent.type==="focusin"&&a.current&&o.preventDefault()}})}),Qe=i.forwardRef((e,t)=>{const{__scopeDialog:c,trapFocus:n,onOpenAutoFocus:a,onCloseAutoFocus:o,...d}=e,s=E(T,c),x=i.useRef(null),v=J(t,x);return Dt(),r.jsxs(r.Fragment,{children:[r.jsx(Me,{asChild:!0,loop:!0,trapped:n,onMountAutoFocus:a,onUnmountAutoFocus:o,children:r.jsx(ft,{role:"dialog",id:s.contentId,"aria-describedby":s.descriptionId,"aria-labelledby":s.titleId,"data-state":pe(s.open),...d,ref:v,onDismiss:()=>s.onOpenChange(!1)})}),r.jsxs(r.Fragment,{children:[r.jsx(Rc,{titleId:s.titleId}),r.jsx(Mc,{contentRef:x,descriptionId:s.descriptionId})]})]})}),ge="DialogTitle",et=i.forwardRef((e,t)=>{const{__scopeDialog:c,...n}=e,a=E(ge,c);return r.jsx(M.h2,{id:a.titleId,...n,ref:t})});et.displayName=ge;var tt="DialogDescription",Ac=i.forwardRef((e,t)=>{const{__scopeDialog:c,...n}=e,a=E(tt,c);return r.jsx(M.p,{id:a.descriptionId,...n,ref:t})});Ac.displayName=tt;var ct="DialogClose",rt=i.forwardRef((e,t)=>{const{__scopeDialog:c,...n}=e,a=E(ct,c);return r.jsx(M.button,{type:"button",...n,ref:t,onClick:B(e.onClick,()=>a.onOpenChange(!1))})});rt.displayName=ct;function pe(e){return e?"open":"closed"}var nt="DialogTitleWarning",[or,at]=mt(nt,{contentName:T,titleName:ge,docsSlug:"dialog"}),Rc=({titleId:e})=>{const t=at(nt),c=`\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;return i.useEffect(()=>{e&&(document.getElementById(e)||console.error(c))},[c,e]),null},Tc="DialogDescriptionWarning",Mc=({contentRef:e,descriptionId:t})=>{const n=`Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${at(Tc).contentName}}.`;return i.useEffect(()=>{const a=e.current?.getAttribute("aria-describedby");t&&a&&(document.getElementById(t)||console.warn(n))},[n,e,t]),null},Pc=Ye,_c=Ke,Ic=Xe,Dc=Je,Oc=rt;const Lc=i.forwardRef((e,t)=>{const c=e.open??!1,[n,a]=i.useState(c);i.useEffect(()=>a(c),[c]);const o=i.useCallback(async s=>{await St(),a(s)},[]),d=i.useCallback(()=>{o(!1)},[o]);return r.jsx(ht.Provider,{value:d,children:r.jsx(Pc,{...e,onOpenChange:o,open:n})})}),Fc=i.forwardRef(({children:e,...t},c)=>{const n=i.Children.toArray(e)[0];return r.jsx(_c,{ref:c,asChild:!0,...t,children:n??r.jsx("button",{children:"Add button or link"})})}),Wc=i.forwardRef((e,t)=>r.jsx(Ge,{children:r.jsx(Ic,{ref:t,...e})})),Bc=i.forwardRef(({onClickCapture:e,onCloseAutoFocus:t,...c},n)=>{const a=i.useRef(!1),{renderer:o}=i.useContext(Re),d=gt();return r.jsx(Dc,{ref:n,...c,onClickCapture:s=>{e?.(s),o!=="canvas"&&pt(s)&&(a.current=!0,d?.())},onCloseAutoFocus:s=>{t?.(s),a.current&&s.preventDefault()}})}),Uc=Oc,Hc="h1";i.forwardRef(({tag:e=Hc,children:t,...c},n)=>r.jsx(et,{asChild:!0,children:r.jsx(e,{ref:n,...c,children:t})}));Ct({languages:[qt],themes:[Et]});const ot="Zulma-Reyo",Zc=[{id:"xw6hO9rQtorXwPgVq3mL8"},{id:"5pj2YqO1vL_vAsDBtIsXj",maxWidth:991},{id:"bfCyNFPy2ONvIk8YrfofX",maxWidth:767},{id:"SmiL0fhh5CGtNufKJpUNl",maxWidth:479}],Yc="Zulma_reyo_favicon_II63x2VI67ZAmVqLFKRyE.png",Vc=["Futura-Light_zBlCoiWiKDdurWD1J9Eq3.ttf","DMSans-VariableFont_opsz_wght_024TU8xKTl_JWSQ8iEN-W.ttf"],Kc=[],$c=e=>r.jsxs(kt,{className:"w-body c1xpwixa",children:[r.jsxs(p,{className:"w-box c11hxzxw c1qgqhj9 c9tupt1 cbpw6yu cs2qkmi c1xpwixa c864stt c15cozji c1ky6vfu c15xco6s c1a875x6",children:[r.jsx(A,{children:r.jsx(R,{children:r.jsxs(vt,{className:"w-navigation-menu c19z14fw ctt146z c1bxyvvd c1eo19qr csx0jln cnzen2g cxmhbr c1hu1a8p c1ejoauv c4fsfp7 c1gfldl c1c8jemz c864stt cqyhjm6 c9wdc4s c1earkax c55zyem c1guh0f7 cuiwifj cq9fqtg c1usqucz c1x5zywv",children:[r.jsxs(xe,{className:"w-menu-list c1c8jemz c7x3k4p crym241 c1m4xek csz5k0d cwe8ben c1gfldl c907s1f c1o9xod8 c10wgu2x cp9hjd4",children:[r.jsx(_,{"data-ws-index":"0",className:"w-menu-item",children:r.jsx(I,{children:r.jsx(z,{href:"/",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5 c1a2xgq0",children:"Home"})})}),r.jsx(_,{"data-ws-index":"1",className:"w-menu-item",children:r.jsx(I,{children:r.jsx(z,{href:"/about",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"About"})})}),r.jsx(_,{"data-ws-index":"2",className:"w-menu-item",children:r.jsx(I,{children:r.jsx(z,{href:"/books",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Books"})})})]}),r.jsxs(xe,{className:"w-menu-list c1c8jemz c7x3k4p crym241 c1m4xek csz5k0d cwe8ben c1gfldl c907s1f c1o9xod8 c10wgu2x cp9hjd4",children:[r.jsx(_,{"data-ws-index":"3",className:"w-menu-item",children:r.jsx(I,{children:r.jsx(z,{href:"/blog",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Blog"})})}),r.jsx(_,{"data-ws-index":"4",className:"w-menu-item",children:r.jsx(I,{children:r.jsx(z,{href:"/resources",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Resources"})})}),r.jsx(_,{"data-ws-index":"5",className:"w-menu-item",children:r.jsx(I,{children:r.jsx(z,{href:"/interpersonal",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Interpersonal"})})})]}),r.jsx(p,{className:"w-box cyqle8x c1jov44x c7iykfg c1c8jemz c1gfldl",children:r.jsx(bt,{className:"w-menu-viewport cqqbnux c1xkdypv czrghi7 c177z8tr csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 crd64mg cpy0xxn c77snrf c17arhin c1dschd3 cq93c5h"})}),r.jsx(ce,{src:"/assets/ZULMA_REYO_C25QfvIr1WMr5WzHLjcZ7.svg",width:170,height:150,alt:"Zulma Reyo",className:"w-image c1fmkmp8"})]})})}),r.jsxs(p,{className:"w-box c1c8jemz c13c1rcz c1mzgjak cwe8ben c1qdfmtn c1g4u53s c147qggd cirll9i c864stt cgskxtz ca9hc13 c60gkp5 c12ikpuo czzq3na cxalba6 c1s1uk2t c1eky94u czrghi7 c177z8tr cqwqphp cegil12 c3lj6oc chzsc2m cqhq8ir c15xco6s c117ke06 c15wtob7 c31nlmj cb5vz91 cdqcrvl co2wldx",children:[r.jsx(A,{children:r.jsx(R,{children:r.jsxs(Lc,{open:!1,children:[r.jsx(Fc,{children:r.jsx(Te,{className:"w-button c14wtrye cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1cxw4op cgs0l91 c10f0p4t c1rnhgoy cubz4ox c8n9ojo c15dfnil crv252l c1wfx7um c1oov28v c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5 cnvljrq cegxs68 c1lnmrz8 c9fwngg cu1slbj c1ruogpn cu2u2bu c1oyer99",children:r.jsx(C,{code:'<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" width="100%" height="100%" style="display: block;"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M2.667 8h10.666M2.667 4h10.666M2.667 12h10.666"/></svg>',className:"w-html-embed c14losoq c864stt cfneo0d cxy3w7u"})})}),r.jsx(Wc,{className:"w-dialog-overlay c19z14fw c153yu94 c1dbn4dn c101xdyk c1jov44x c1t7nora cg69n77 cxdvzt5 c1c8jemz c13c1rcz cuui6fg c5hnq5h c1ky6vfu c1mk0np9",children:r.jsxs(Bc,{className:"w-dialog-content c864stt c1t7nora c1c8jemz c13c1rcz c1sw5vaj c3pil9t crd64mg c77snrf cqqbnux c9wdc4s c13sm8n9 c7x3k4p cq93c5h cz576fg c1ky6vfu",children:[r.jsx(Uc,{className:"w-close-button cyqle8x c3jt4ca c1perb8d c1qpms3v c11w65dr c1xfbc79 c99lfe1 czu176 c1c8jemz cwe8ben c1gfldl c1k6g2u9 czsxqbg cxcaddt c3yr7hl c1h5hd78 c137inj5 cs6qmqu",children:r.jsx(C,{code:'<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" width="100%" height="100%" style="display: block;"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M12.5 3 3 12.5M3 3l9.5 9.5"/></svg>',className:"w-html-embed c14losoq c864stt cfneo0d cxy3w7u"})}),r.jsx(z,{href:"/",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Home"}),r.jsx(z,{href:"/about",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"About"}),r.jsx(z,{href:"/books",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Books"}),r.jsx(z,{href:"/blog",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Blog"}),r.jsx(z,{href:"/resources",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Resources"}),r.jsx(z,{href:"/interpersonal",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Interpersonal"})]})})]})})}),r.jsx(p,{className:"w-box c1c8jemz c13c1rcz cgskxtz c60gkp5 cqqbnux c5883k2 c17y9rm9 c864stt c1jv4rw7 ctbi92i c9329xx c1ilkjht cegil12 c3lj6oc c15xco6s cge42w9 c31nlmj cohin46",children:r.jsxs(we,{tag:"h1",className:"w-heading c1mgpq5k ci1d6oe ciqugh c1js0rsg c172q1ta ctbi92i c1qs7zuc ct260ro c1q4qaxe c5aft4v c13kqbd cv7l7n7 crbrvla cohin46 cdqcrvl",children:[r.jsxs("span",{className:"w-element c1yc1vyo cjfbxoh c1rw52oo cxrcw74 c1vpil63 c1s1uk2t ctbi92i c1js0rsg c10kborm ca24ei4 c14losoq c1szdtbg coocrc9 c15p87p c13kqbd crbrvla c1vca3ly cohin46",children:[r.jsx("b",{className:"w-element c1eo9jjs c15p87p c15wtob7 cnvljrq cbk2il0 cvghe9z cv7l7n7 c1vpil63 cjfbxoh cxrcw74 c1rw52oo c1s1uk2t c1mgpq5k",children:"ZULMA "}),"REYO"]}),r.jsx(ce,{src:"/assets/White_Circle_Outline_best_Ee4MV3l7TOq0D7X2-SCr7.png",width:250,height:1719,alt:"",className:"w-image c1a17xnr c55zyem c9wdc4s c5ilbu3"}),r.jsx(C,{code:`<a href="#next-section" style="display: inline-block; cursor: pointer; color: inherit;">
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4
    " stroke-linecap="butt" stroke-linejoin="mitre">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
</a>`,className:"w-html-embed cg86m9t"})]})})]}),r.jsxs(p,{className:"w-box cqqbnux clxzb2o chzsc2m c15xco6s c142rapw",children:[r.jsxs(p,{className:"w-box c1r8ilwd c55zyem c9wdc4s cqqbnux coaxbf5 c15xco6s ceomq7g",children:[r.jsx(p,{className:"w-box c1c8jemz c13c1rcz c9wo6r0 c169sxda c1izev8b chsy39 c1aehv93 c1ibyvfl cnwhrjb c15xco6s cegil12 c12rulp9",children:r.jsxs(p,{className:"w-box c1c8jemz c6uff3h cijb2yq c1t92kx1 c1j7lrw3 cgccjc c2vzo9i c1sig0cj c197ny5i cawp2kf c15xco6s chzsc2m",children:[r.jsx(p,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj",children:r.jsxs(re,{tag:"span",className:"w-text cw99ja1 c12wvsak c11hxzxw c1vkuqfl c15e96u4 chzsc2m ctxi0pm c1q4qaxe",children:["Welcome to my personal website.","",r.jsx("br",{}),"","",r.jsx("br",{}),"","Now that I have officially retired and am no longer teaching, I have decided to offer a space filled with Inner Alchemy material that was formerly available exclusively to students, for those who wish either to continue or to begin learning on their own.","",r.jsx("br",{}),"","",r.jsx("br",{}),"","It is important to me that this legacy be carried into the future and applied individually to all facets of life. With this in mind, the selection of texts is large and varied. I am sure you will find your niche in one or other of the articles, manuals, digital books or downloadable materials that I provide here, with more to be added gradually.","",r.jsx("br",{}),"","",r.jsx("br",{}),"","If you have a special interest or a subject you would like to know more about, please submit your request through the form ",r.jsx(z,{href:"/interpersonal",className:"w-element c4ektvn",children:"here"}),". Please ensure that all questions relate to the practice of Inner Alchemy.","",r.jsx("br",{}),"","",r.jsx("br",{}),"","As promised so many times, I am here and will continue to be here for you, in person and through the legacy I leave for the future.","",r.jsx("br",{}),"","",r.jsx("br",{}),"","Fondly,","",r.jsx("br",{}),"","",r.jsx("br",{}),"",r.jsx("b",{className:"w-element c1rw52oo c1rzf2jo c9mtwn1",children:"ZULMA"})]})}),r.jsx(ce,{src:"/assets/ZULMA_REYO_tvslVzmMXNMriw5Lsa4HH.jpg",width:300,height:711,alt:"",className:"w-image c16vztz0 cfneo0d c1xt35ts cpoom58 c1khumt c1dwlvcn cbdx740 cje0x8s c1rp09w9 cgccjc c1xzuxcd cruimc3 c1dbmfxl c1aib0ed czrkar4 cbwecc9 c1lqydv7 c13qe1ve cs59mr3 ccmd3gs cyra2g2 c1upapoh c1lwp717 c1mjucxh c15wtob7 cnvljrq c18n02pp c1nb2t5c chrxrzr c1r2dguj c1g3u7cr c1em9mzd c9gz42p"})]})}),r.jsx(p,{className:"w-box c1c8jemz c13c1rcz c9wo6r0 c169sxda c1izev8b chsy39 cirll9i cbpwzq3 cnwhrjb c15xco6s cegil12 c12rulp9",children:r.jsx(C,{code:`<video controls playsinline preload="metadata" poster="https://dawn-hill-a622.mrrichieholland.workers.dev/Video1.jpg" style="width: 100%; height: auto; border-radius: 8px; display: block; background: #000;">
  <source src="https://gitlab.com/mrrichieholland/zulma-reyo-media/-/raw/main/Who_is_Zulma_Reyo_1.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>`,className:"w-html-embed"})}),r.jsx(p,{className:"w-box c1c8jemz c1oe27b5 c9wo6r0 c169sxda c1izev8b chsy39 c1aehv93 c1ibyvfl cnwhrjb c15xco6s c1q4qaxe c12rulp9 c1x5ympu c178zv89",children:r.jsx(p,{className:"w-box c1c8jemz c6uff3h cijb2yq c1t92kx1 c17246yy c13c1rcz c1woik25 clne366 c15odfkt c1sig0cj c197ny5i cawp2kf",children:r.jsx(C,{code:`<!-- Books section for the Home page: paste into a Webstudio HTML Embed.
     BEFORE PUBLISHING:
       1. Replace the three PASTE-...-COVER-URL values with the cover image addresses (right-click the cover on the live site > Copy image address).
       2. Check the three href paths against the Path of each book page in Webstudio (Pages panel). -->
<style>
  .zb { max-width: 1100px; margin: 3rem auto; padding: 0 1rem; box-sizing: border-box; }
  .zb-heading { margin: 0 0 .4rem; font-size: 2rem; font-weight: 300; letter-spacing: .04em; text-transform: uppercase; color: #fff; }
  .zb-sub { margin: 0 0 1.8rem; font-size: 1.05rem; color: rgba(255,255,255,.75); }

  .zb-card {
    position: relative;
    display: flex;
    text-decoration: none;
    color: #fff;
    background: linear-gradient(145deg, rgba(255,255,255,.13), rgba(255,255,255,.05));
    border: 1px solid rgba(255,255,255,.22);
    border-radius: 14px;
    box-shadow: 0 10px 34px rgba(0,0,0,.28);
    overflow: hidden;
    transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
  }
  .zb-card:hover { transform: translateY(-4px); box-shadow: 0 16px 42px rgba(0,0,0,.36); border-color: rgba(200,148,10,.8); }
  .zb-card:focus-visible { outline: 3px solid #c8940a; outline-offset: 3px; }

  .zb-cover { display: flex; align-items: center; justify-content: center; padding: 2rem; }
  .zb-cover img {
    width: 100%; height: auto; display: block;
    filter: drop-shadow(0 14px 18px rgba(0,0,0,.45));
    transition: transform .35s ease;
  }
  .zb-card:hover .zb-cover img { transform: scale(1.04) rotate(-1.5deg); }

  .zb-body { display: flex; flex-direction: column; gap: .8rem; padding: 2rem 2rem 2rem 0; justify-content: center; flex: 1; }
  .zb-badge {
    align-self: flex-start;
    padding: .3rem .8rem;
    font-size: .78rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
    color: #fff; background: #0b5a94; border-radius: 999px;
  }
  .zb-badge-soft { color: #fff; background: rgba(255,255,255,.16); border: 1px solid rgba(255,255,255,.3); }
  .zb-title { margin: 0; font-size: 1.9rem; line-height: 1.15; font-weight: 300; letter-spacing: .03em; text-transform: uppercase; }
  .zb-text { margin: 0; font-size: 1.02rem; line-height: 1.6; color: rgba(255,255,255,.88); }
  .zb-note { margin: 0; font-size: .88rem; line-height: 1.5; font-style: italic; color: rgba(255,255,255,.7); }
  .zb-cta {
    align-self: flex-start; margin-top: .5rem;
    padding: .75rem 1.5rem; font-size: 1rem; font-weight: 600;
    color: #fff; background: #0b5a94; border-radius: 4px;
    transition: filter .2s ease;
  }
  .zb-card:hover .zb-cta { filter: brightness(1.1); }

  /* Featured (new book) */
  .zb-feature .zb-cover { flex: 0 0 38%; }
  .zb-feature .zb-cover img { max-width: 300px; }
  .zb-feature .zb-title { font-size: 2.4rem; }

  /* Two smaller cards */
  .zb-row { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; margin-top: 1.5rem; }
  .zb-small .zb-cover { flex: 0 0 34%; padding: 1.6rem; }
  .zb-small .zb-cover img { max-width: 170px; }
  .zb-small .zb-body { padding: 1.6rem 1.6rem 1.6rem 0; }
  .zb-small .zb-title { font-size: 1.5rem; }
  .zb-small .zb-text { font-size: .96rem; }

  @media (max-width: 991px) {
    .zb-feature .zb-title { font-size: 2rem; }
    .zb-row { grid-template-columns: 1fr; }
  }
  @media (max-width: 599px) {
    .zb-card, .zb-small { flex-direction: column; }
    .zb-cover, .zb-feature .zb-cover, .zb-small .zb-cover { flex: none; padding: 1.8rem 1.8rem 0; }
    .zb-feature .zb-cover img { max-width: 220px; }
    .zb-small .zb-cover img { max-width: 160px; }
    .zb-body, .zb-small .zb-body { padding: 1.4rem 1.6rem 1.8rem; }
    .zb-feature .zb-title { font-size: 1.7rem; }
  }
</style>

<section class="zb">
  <h2 class="zb-heading">The Books</h2>
  <p class="zb-sub">Three ways into Inner Alchemy.</p>

  <!-- NEW BOOK (featured) -->
  <a class="zb-card zb-feature" href="/a-souls-journey">
    <div class="zb-cover"><img loading="lazy" src="https://zulma-reyo-site.pages.dev/assets/Zulma_Reyo_-_A_Soul_s_Journey_SXMPq80qLdTzL72GY1pGw.png" alt="A Soul's Journey by Zulma Reyo"></div>
    <div class="zb-body">
      <span class="zb-badge">New &middot; Publishing 26 October 2027 (UK)</span>
      <h3 class="zb-title">A Soul&rsquo;s Journey</h3>
      <p class="zb-text">The story of a life lived between worlds: the outer life of the woman, teacher and seeker, and the inner life of memory, revelation and spiritual recognition. Through the voices of Zulma, Ameliah and Sa&rsquo;arah, the book moves beyond personal testament into a profound exploration of personality, soul and Spirit.</p>
      <p class="zb-note">UK publication first, and after Christmas in the U.S. Pre-order on Amazon UK/US, Indiebound, Barnes &amp; Noble and Waterstones will be available.</p>
      <span class="zb-cta">Discover A Soul&rsquo;s Journey</span>
    </div>
  </a>

  <div class="zb-row">
    <!-- INNER ALCHEMY -->
    <a class="zb-card zb-small" href="/inner-alchemy">
      <div class="zb-cover"><img loading="lazy" src="https://zulma-reyo-site.pages.dev/assets/Untitled_design_(25)_nH5fLEgdPnAJPPNd-vN4g.png" alt="Inner Alchemy: The Path of Mastery"></div>
      <div class="zb-body">
        <span class="zb-badge zb-badge-soft">Award-winning</span>
        <h3 class="zb-title">Inner Alchemy</h3>
        <p class="zb-text">A practical manual that leads you to the truth about who and what you really are, and enables you to understand that real change begins with self.</p>
        <p class="zb-note">Winner, Mind, Body, Spirit &mdash; Independent Press Awards 2022. Gold, Body, Mind &amp; Spirit Practices &mdash; Nautilus Book Awards 2022.</p>
        <span class="zb-cta">Discover Inner Alchemy</span>
      </div>
    </a>

    <!-- EMERGENCE OF CONSCIOUSNESS -->
    <a class="zb-card zb-small" href="/emergence-of-consciousness">
      <div class="zb-cover"><img loading="lazy" src="https://zulma-reyo-site.pages.dev/assets/Untitled_design_(26)__X5LrkCYt4zLF0ZJgJ53F.png" alt="Emergence of Consciousness: Death of the Ego"></div>
      <div class="zb-body">
        <span class="zb-badge zb-badge-soft">A guide to conscious dying</span>
        <h3 class="zb-title">Emergence of Consciousness</h3>
        <p class="zb-text">A practical guide to conscious dying. Prepare to explore the true extent of your being and emerge transformed, ready to live fully and authentically.</p>
        <p class="zb-note">Death of the Ego combines ancient wisdom with practical exercises, inviting readers to embrace a profound journey of self-discovery and service.</p>
        <span class="zb-cta">Discover</span>
      </div>
    </a>
  </div>
</section>`,className:"w-html-embed"})})}),r.jsx(p,{className:"w-box c1c8jemz c1oe27b5 c9wo6r0 c169sxda c1izev8b chsy39 c1aehv93 c1ibyvfl cnwhrjb c15xco6s c1q4qaxe c12rulp9 c1x5ympu c178zv89",children:r.jsxs(p,{className:"w-box c1c8jemz c6uff3h cijb2yq c1t92kx1 c17246yy c13c1rcz c1woik25 clne366 c15odfkt c1sig0cj c197ny5i cawp2kf",children:[r.jsx(p,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj c1upvl0y",children:r.jsx(C,{code:`<!-- Large featured card for the Home page: paste into a Webstudio HTML Embed. -->
<style>
  .zr-feature {
    display: flex;
    width: 100%;
    max-width: 1100px;
    min-height: 380px;
    margin: 3rem auto;
    text-decoration: none;
    color: #2a2a2a;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 24px rgba(0,0,0,.22);
  }
  .zr-feature-img { flex: 0 0 48%; background: #e8e4dc; overflow: hidden; }
  .zr-feature-img img {
    width: 100%; height: 100%; object-fit: cover; display: block;
    transition: transform .4s ease;
  }
  .zr-feature:hover .zr-feature-img img { transform: scale(1.04); }
  .zr-feature-body { display: flex; flex-direction: column; gap: .9rem; padding: 2.5rem 2.5rem; justify-content: center; }
  .zr-feature-label { font-size: .9rem; letter-spacing: .1em; text-transform: uppercase; opacity: .65; }
  .zr-feature-title { font-size: 2.3rem; line-height: 1.2; font-weight: 600; color: #2a2a2a; text-transform: uppercase; letter-spacing: .02em; }
  .zr-feature-text { font-size: 1.2rem; line-height: 1.55; }
  .zr-feature-cta {
    align-self: flex-start;
    margin-top: .6rem;
    padding: .7rem 1.4rem;
    font-size: 1rem;
    font-weight: 600;
    color: #fff;
    background: #0b5a94;
    border-radius: 4px;
  }
  .zr-feature:hover .zr-feature-cta { filter: brightness(1.08); }
  .zr-feature:focus-visible { outline: 3px solid #c8940a; outline-offset: 3px; }
  @media (max-width: 991px) {
    .zr-feature-title { font-size: 1.9rem; }
    .zr-feature-body { padding: 1.8rem; }
  }
  @media (max-width: 767px) {
    .zr-feature { flex-direction: column; min-height: 0; }
    .zr-feature-img { flex: none; aspect-ratio: 4 / 3; }
    .zr-feature-title { font-size: 1.6rem; }
    .zr-feature-text { font-size: 1.05rem; }
  }
</style>

<a class="zr-feature" href="/inneralchemycannotbetaught">
  <div class="zr-feature-img"><img loading="lazy" src="https://raw.githubusercontent.com/mrrichieholland-pixel/zulma-reyo-images/main/images/Zulma%20Reyo%20-%20Inner%20Alchemy%20cannot%20be%20taught.jpg" alt="Zulma Reyo"></div>
  <div class="zr-feature-body">
    <div class="zr-feature-label">A message from Zulma</div>
    <div class="zr-feature-title">Inner Alchemy Cannot Be Taught</div>
    <div class="zr-feature-text">I can only point you to the Source, and that is within you. It is your birthright to access it, and also your choice.</div>
    <div class="zr-feature-cta">Read Zulma's message</div>
  </div>
</a>`,className:"w-html-embed"})}),r.jsx(p,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj c1upvl0y",children:r.jsx(C,{code:`<!-- "Ask Zulma" card for the Home page: paste into a Webstudio HTML Embed.
     CHECK the href below matches the Ask Zulma page path in Webstudio (Pages panel). -->
<style>
  .zr-ask {
    display: flex;
    width: 100%;
    max-width: 1100px;
    min-height: 260px;
    margin: 3rem auto;
    box-sizing: border-box;
    text-decoration: none;
    color: #2a2a2a;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 24px rgba(0,0,0,.22);
  }
  .zr-ask-text { display: flex; flex-direction: column; justify-content: center; gap: .8rem; flex: 1; padding: 2.5rem 2.8rem; }
  .zr-ask-label { font-size: .9rem; letter-spacing: .1em; text-transform: uppercase; opacity: .65; }
  .zr-ask-title { font-size: 2.1rem; line-height: 1.2; font-weight: 600; color: #2a2a2a; text-transform: uppercase; letter-spacing: .02em; }
  .zr-ask-line { font-size: 1.2rem; line-height: 1.5; }
  .zr-ask-cta {
    align-self: flex-start;
    margin-top: .6rem;
    padding: .8rem 1.6rem;
    font-size: 1.05rem;
    font-weight: 600;
    color: #fff;
    background: #0b5a94;
    border-radius: 4px;
  }
  .zr-ask:hover .zr-ask-cta { filter: brightness(1.08); }
  .zr-ask-img {
    flex: 0 0 34%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    background: #0b5a94;
  }
  .zr-ask-img img { width: 100%; max-width: 220px; height: auto; display: block; transition: transform .4s ease; }
  .zr-ask:hover .zr-ask-img img { transform: scale(1.05); }
  .zr-ask:focus-visible { outline: 3px solid #0b5a94; outline-offset: 3px; }
  @media (max-width: 767px) {
    .zr-ask { flex-direction: column-reverse; min-height: 0; }
    .zr-ask-text { padding: 1.8rem; }
    .zr-ask-title { font-size: 1.6rem; }
    .zr-ask-line { font-size: 1.05rem; }
    .zr-ask-img { flex: none; padding: 1.5rem; }
    .zr-ask-img img { max-width: 140px; }
  }
</style>

<a class="zr-ask" href="/askzulma">
  <div class="zr-ask-text">
    <div class="zr-ask-label">Ask Zulma</div>
    <div class="zr-ask-title">Have a question about Inner Alchemy?</div>
    <div class="zr-ask-line">Send Zulma your question about the Alchemical Alignment, or about anything in her teaching.</div>
    <div class="zr-ask-cta">Ask Zulma</div>
  </div>
  <div class="zr-ask-img"><img loading="lazy" src="https://zulma-reyo-site.pages.dev/assets/White_Circle_Outline_best_Ee4MV3l7TOq0D7X2-SCr7.png" alt="Zulma Reyo symbol"></div>
</a>`,className:"w-html-embed"})}),r.jsx(p,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj c1upvl0y",children:r.jsx(C,{code:`<!-- "From the blog" row for the Home page: paste into a Webstudio HTML Embed.
     To refresh it when a new post is added: replace the first card's link, image and title (copy them from the blog grid embed). -->
<style>
  .zr-fb { max-width: 1200px; margin: 3rem auto; padding: 0 1rem; }
  .zr-fb-head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; }
  .zr-fb-heading { margin: 0; font-size: 2rem; font-weight: 300; letter-spacing: .02em; text-transform: uppercase; color: #fff; }
  .zr-fb-all { font-size: 1rem; font-weight: 600; color: #fff; text-decoration: underline; }
  .zr-fb-all:hover { opacity: .8; }

  .zr-fb-grid { --zr-gap: 1.5rem; display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--zr-gap); }
  @media (max-width: 991px) { .zr-fb-grid { grid-template-columns: repeat(2, 1fr); } .zr-fb-grid > a:nth-child(3) { display: none; } }
  @media (max-width: 599px) { .zr-fb-grid { grid-template-columns: 1fr; } .zr-fb-grid > a:nth-child(3) { display: flex; } }

  .zr-card {
    display: flex; flex-direction: column;
    text-decoration: none; color: #2a2a2a; background: #fff;
    border-radius: 6px; overflow: hidden;
    box-shadow: 0 2px 12px rgba(0,0,0,.08);
  }
  .zr-img { aspect-ratio: 4 / 3; background: #e8e4dc; overflow: hidden; }
  .zr-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .4s ease; }
  .zr-card:hover .zr-img img { transform: scale(1.04); }
  .zr-body { display: flex; flex-direction: column; gap: .4rem; padding: 1rem 1.1rem 1.2rem; flex: 1; }
  .zr-title { font-size: 1.15rem; line-height: 1.3; font-weight: 600; color: #2a2a2a; }
  .zr-cta { margin-top: auto; padding-top: .6rem; font-size: .9rem; font-weight: 600; color: #c8940a; }
  .zr-card:hover .zr-cta { text-decoration: underline; }
  .zr-card:focus-visible, .zr-fb-all:focus-visible { outline: 3px solid #c8940a; outline-offset: 2px; }
</style>

<section class="zr-fb">
  <div class="zr-fb-head">
    <h2 class="zr-fb-heading">From the blog</h2>
    <a class="zr-fb-all" href="/blog">See all posts</a>
  </div>
  <div class="zr-fb-grid">
    <a class="zr-card" href="/beingreal">
      <div class="zr-img"><img loading="lazy" src="/assets/Being_Real_In_An_Unreal_World__EvJWXX4uqjxdO20pPo6W.jpeg" alt="Being Real In An Unreal World"></div>
      <div class="zr-body">
        <div class="zr-title">Being Real In An Unreal World</div>
        <div class="zr-cta">Read More</div>
      </div>
    </a>
    <a class="zr-card" href="/attachment">
      <div class="zr-img"><img loading="lazy" src="/assets/ATTACHMENT_wBbLrgc7KWz8BDw3RdM8a.jpeg" alt="Attachment"></div>
      <div class="zr-body">
        <div class="zr-title">Attachment</div>
        <div class="zr-cta">Read More</div>
      </div>
    </a>
    <a class="zr-card" href="/apprenticeshipmyths">
      <div class="zr-img"><img loading="lazy" src="/assets/APPRENTICESHIP_MYTHS_GAx0w8r58pL1KnbtrlHoI.jpeg" alt="Apprenticeship Myths"></div>
      <div class="zr-body">
        <div class="zr-title">Apprenticeship Myths</div>
        <div class="zr-cta">Read More</div>
      </div>
    </a>
  </div>
</section>`,className:"w-html-embed"})})]})})]}),r.jsx(p,{id:"next-section",className:"w-box cyqle8x c5efymf c1x8rwk7 c1ykavy9 c1afzyjo c1onpbgg clxzb2o"})]}),r.jsx(p,{className:"w-box c16zyaz9 cqqbnux cg86m9t",children:r.jsx(A,{children:r.jsxs(R,{children:[r.jsx(p,{className:"w-box c55zyem c9wdc4s c1r8ilwd c1aehv93 c1ibyvfl c9wo6r0 c169sxda c121g7ia c1c8jemz c13c1rcz c1izev8b chsy39 cegil12 c3lj6oc c1x5ympu c178zv89 c15xco6s",children:r.jsxs(p,{className:"w-box cnmhoxx c1c8jemz c13c1rcz c3pil9t c1sw5vaj c55zyem c9wdc4s c9wo6r0 c169sxda c1rf2ypd cc0svuf",children:[r.jsx(we,{tag:"h2",className:"w-heading c1mgpq5k ci1d6oe c185in4y c1p0zjl ctbi92i c1vpil63 c143yy7c c1ea200w cvfobc9",children:"SUBSCRIBE TO ZULMA REYO"}),r.jsx(C,{code:`<style>
  .subscribe-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 2em 1em;
    box-sizing: border-box;
    width: 100%;
    max-width: 100%;
  }

  .subscribe-form {
    display: flex;
    gap: 0.75em;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 1em;
    width: 100%;
    max-width: 480px;
  }

  .subscribe-form input {
    box-sizing: border-box;
    flex: 1 1 220px;
    width: 100%;
    min-width: 0;
    padding: 0.9em 1.2em;
    border-radius: 8px;
    border: 1px solid rgba(0, 0, 0, 0.15);
    font-size: 1em;
    outline: none;
    font-family: inherit;
  }

  .subscribe-form input::placeholder {
    color: rgba(0, 0, 0, 0.45);
  }

  .subscribe-form button {
    padding: 0.9em 1.8em;
    border-radius: 8px;
    border: none;
    background-color: #f07b30; /* orange, matches existing Subscribe button */
    color: #fff;
    font-weight: 700;
    font-size: 1em;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .subscribe-form button:hover {
    background-color: #d8681f;
  }

  .subscribe-success {
    margin-top: 1em;
    font-size: 1em;
    color: inherit;
    display: none;
  }
</style>

<div class="subscribe-wrap">
  <form id="subscribe-form" class="subscribe-form">
    <input type="text" name="Name" placeholder="Your name" required />
    <input type="email" name="Email" placeholder="Type your email..." required />
    <button type="submit">Subscribe</button>
  </form>
  <p id="subscribe-success" class="subscribe-success">Thanks for subscribing!</p>
</div>

<script>
  const form = document.getElementById('subscribe-form');
  const successMsg = document.getElementById('subscribe-success');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(form);

    fetch('https://script.google.com/macros/s/AKfycbx40k0JUMClT_Lq9LHe_t6qwow4i-UUVeu0eBla9ImMgnKbgSzMTQVm0lfh2IBKMv4Ljg/exec', {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    }).then(function () {
      form.style.display = 'none';
      successMsg.style.display = 'block';
    }).catch(function () {
      alert('Something went wrong — please try again.');
    });
  });
<\/script>`,clientOnly:!0,className:"w-html-embed"})]})}),r.jsx(p,{className:"w-box c1onpbgg cqqbnux",children:r.jsxs(p,{className:"w-box c55zyem c9wdc4s c1r8ilwd c121g7ia c1c8jemz c13c1rcz cwe8ben c3pil9t c1sw5vaj ccdmp9m",children:[r.jsxs(p,{className:"w-box c1c8jemz c3pil9t c1sw5vaj c1revvy5 c1gfldl",children:[r.jsx(A,{children:r.jsx(R,{children:r.jsx(z,{target:"_blank",href:"https://www.instagram.com/zulmareyo",className:"w-link c1qgqhj9 cy5k50n ce1wqkj cl3pvvv",children:r.jsx(C,{code:`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M16 9.32426C12.313 9.32426 9.32426 12.313 9.32426 16C9.32426 19.6868 12.313 22.6756 16 22.6756C19.6868 22.6756 22.6756 19.6868 22.6756 16C22.6756 12.313 19.6868 9.32426 16 9.32426ZM16 20.3333C13.6067 20.3333 11.6666 18.3932 11.6666 16C11.6666 13.6067 13.6067 11.6666 16 11.6666C18.3932 11.6666 20.3333 13.6067 20.3333 16C20.3333 18.3932 18.3932 20.3333 16 20.3333Z" fill="currentcolor"></path>
  <path d="M22.9422 10.6203C23.8038 10.6203 24.5023 9.92187 24.5023 9.06029C24.5023 8.19872 23.8038 7.50032 22.9422 7.50032C22.0807 7.50032 21.3822 8.19872 21.3822 9.06029C21.3822 9.92187 22.0807 10.6203 22.9422 10.6203Z" fill="currentcolor"></path>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M16 3C12.4694 3 12.0267 3.01497 10.6401 3.07823C9.25642 3.14139 8.3114 3.36112 7.48445 3.68251C6.62959 4.01473 5.90461 4.45925 5.1819 5.18195C4.45919 5.90466 4.01468 6.62964 3.68246 7.48451C3.36107 8.3114 3.14134 9.25642 3.07818 10.6401C3.01491 12.0267 3 12.4694 3 16C3 19.5306 3.01491 19.9733 3.07818 21.3599C3.14134 22.7436 3.36107 23.6886 3.68246 24.5155C4.01468 25.3704 4.45919 26.0953 5.1819 26.8181C5.90461 27.5408 6.62959 27.9853 7.48445 28.3175C8.3114 28.6389 9.25642 28.8587 10.6401 28.9218C12.0267 28.985 12.4694 29 16 29C19.5306 29 19.9733 28.985 21.3599 28.9218C22.7436 28.8587 23.6886 28.6389 24.5155 28.3175C25.3704 27.9853 26.0953 27.5408 26.8181 26.8181C27.5408 26.0953 27.9853 25.3704 28.3175 24.5155C28.6389 23.6886 28.8587 22.7436 28.9218 21.3599C28.985 19.9733 29 19.5306 29 16C29 12.4694 28.985 12.0267 28.9218 10.6401C28.8587 9.25642 28.6389 8.3114 28.3175 7.48451C27.9853 6.62964 27.5408 5.90466 26.8181 5.18195C26.0953 4.45925 25.3704 4.01473 24.5155 3.68251C23.6886 3.36112 22.7436 3.14139 21.3599 3.07823C19.9733 3.01497 19.5306 3 16 3ZM16 5.34239C19.4711 5.34239 19.8823 5.3556 21.2531 5.41814C22.5206 5.47599 23.2089 5.68777 23.667 5.86575C24.2738 6.10158 24.7069 6.38334 25.1618 6.83822C25.6167 7.29311 25.8984 7.72622 26.1342 8.33297C26.3123 8.79106 26.5241 9.4794 26.5819 10.7469C26.6444 12.1177 26.6577 12.5289 26.6577 16C26.6577 19.4711 26.6444 19.8823 26.5819 21.2531C26.5241 22.5206 26.3123 23.2089 26.1342 23.667C25.8984 24.2738 25.6167 24.7069 25.1618 25.1618C24.7069 25.6167 24.2738 25.8984 23.667 26.1342C23.2089 26.3123 22.5206 26.5241 21.2531 26.5819C19.8825 26.6444 19.4714 26.6577 16 26.6577C12.5286 26.6577 12.1175 26.6444 10.7469 26.5819C9.4794 26.5241 8.79106 26.3123 8.33297 26.1342C7.72617 25.8984 7.29311 25.6167 6.83817 25.1618C6.38329 24.7069 6.10153 24.2738 5.86575 23.667C5.68772 23.2089 5.47594 22.5206 5.41809 21.2531C5.35555 19.8823 5.34234 19.4711 5.34234 16C5.34234 12.5289 5.35555 12.1177 5.41809 10.7469C5.47594 9.4794 5.68772 8.79106 5.86575 8.33297C6.10153 7.72622 6.38329 7.29311 6.83817 6.83822C7.29311 6.38334 7.72617 6.10158 8.33297 5.86575C8.79106 5.68777 9.4794 5.47599 10.7469 5.41814C12.1177 5.3556 12.5289 5.34239 16 5.34239Z" fill="currentcolor"></path>
</svg>
`,className:"w-html-embed"})})})}),r.jsx(A,{children:r.jsx(R,{})}),r.jsx(A,{children:r.jsx(R,{children:r.jsx(z,{target:"_blank",href:"https://www.facebook.com/ZulmaReyo",className:"w-link c1qgqhj9 cy5k50n ce1wqkj cl3pvvv",children:r.jsx(C,{code:`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
  <path d="M13.0755 28H17.8395V15.9551H21.1654L21.5249 11.9101H17.8395C17.8395 11.9101 17.8395 10.382 17.8395 9.57303C17.8395 8.58427 18.0193 8.22472 18.9182 8.22472C19.6373 8.22472 21.5249 8.22472 21.5249 8.22472V4C21.5249 4 18.7384 4 18.1991 4C14.6036 4 12.9856 5.61798 12.9856 8.58427C12.9856 11.191 12.9856 11.8202 12.9856 11.8202H10.4688V15.8652H12.9856V28H13.0755Z" fill="currentcolor"></path>
</svg>`,className:"w-html-embed"})})})}),r.jsx(A,{children:r.jsx(R,{children:r.jsx(z,{target:"_blank",href:"https://www.youtube.com/@Zulma-Reyo",className:"w-link c1qgqhj9 cy5k50n ce1wqkj cl3pvvv",children:r.jsx(C,{code:`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
  <path d="M31.281 8.28904C31.9488 10.7806 31.9488 15.979 31.9488 15.979C31.9488 15.979 31.9488 21.1774 31.281 23.6687C30.9136 25.0433 29.8311 26.126 28.4565 26.4934C25.9648 27.1608 15.9743 27.1608 15.9743 27.1608C15.9743 27.1608 5.98369 27.1608 3.49191 26.4934C2.11755 26.126 1.03486 25.0433 0.667456 23.6687C0 21.1774 0 15.979 0 15.979C0 15.979 0 10.7806 0.667456 8.28904C1.03486 6.91443 2.11755 5.83198 3.49191 5.46458C5.98369 4.79688 15.9743 4.79688 15.9743 4.79688C15.9743 4.79688 25.9648 4.79688 28.4565 5.46458C29.8311 5.83198 30.9136 6.91443 31.281 8.28904ZM12.7792 20.7714L21.0795 15.979L12.7792 11.1867V20.7714Z" fill="currentcolor
"></path>
</svg>`,className:"w-html-embed"})})})})]}),r.jsxs(re,{className:"w-text ctbi92i c1ycqi1j ctuvkzm c14pf4we c1hv3ejz cwc5pnf",children:[r.jsx(z,{href:"/terms-and-conditions",className:"w-element c16gupz2 c1d38r3s cptdb8j c5bfwmr cg86m9t c1k4dzvw c179mceq c122lzqi c1rontuu c19eb01u",children:"Terms & Conditions "}),"| ",r.jsx(z,{href:"/privacy-policy",className:"w-element cg86m9t c19eb01u",children:"Privacy Policy"})," | ",r.jsx(z,{href:"/disclaimer",className:"w-element cg86m9t c19eb01u c11hxzxw c1ycqi1j c1hv3ejz cbpw6yu ctbi92i c10kborm ca24ei4 c1szdtbg coocrc9",children:"Disclaimer"})]}),r.jsx(re,{className:"w-text ctbi92i c1ycqi1j ctuvkzm c14pf4we c1hv3ejz ctbw9sp",children:"©2026 ZULMA REYO"})]})})]})})})]}),r.jsx(C,{code:`<script>
(function () {
  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function animatedScrollTo(targetY, duration) {
    var startY = window.scrollY;
    var distance = targetY - startY;
    var startTime = null;

    function step(currentTime) {
      if (startTime === null) startTime = currentTime;
      var elapsed = currentTime - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var eased = easeInOutQuad(progress);
      window.scrollTo(0, startY + distance * eased);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  function scrollToHash(hash) {
    if (!hash) return;
    var el = document.getElementById(hash.slice(1));
    if (!el) return;
    requestAnimationFrame(function () {
      var rect = el.getBoundingClientRect();
      var targetY = rect.top + window.scrollY;
      animatedScrollTo(targetY, 700); // 700ms duration, tweak as you like
    });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href*="#"]');
    if (!link) return;

    var url;
    try {
      url = new URL(link.getAttribute('href'), window.location.href);
    } catch (err) {
      return;
    }

    if (url.pathname === window.location.pathname && url.hash) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (window.location.hash !== url.hash) {
        history.pushState(null, '', url.hash);
      }
      scrollToHash(url.hash);
    }
  }, true);

  window.addEventListener('load', function () {
    if (window.location.hash) scrollToHash(window.location.hash);
  });

  window.addEventListener('popstate', function () {
    if (window.location.hash) scrollToHash(window.location.hash);
  });
})();
<\/script>`,className:"w-html-embed"})]}),Gc=e=>{const{origin:t,pathname:c,search:n}=new URL(e);return`${t}${c}${n}`},Xc=i.memo(({pageKey:e,system:t})=>r.jsx($c,{system:t},e),(e,t)=>e.pageKey===t.pageKey),Jc=({data:e})=>{const{system:t,resources:c,url:n,pageMeta:a}=e,o=Gc(n),d=i.useMemo(()=>({imageLoader:ue,assetBaseUrl:U,assetUrlsByPath:xt,resources:c,breakpoints:Zc,onError:console.error}),[c]);return r.jsxs(Re.Provider,{value:d,children:[r.jsx(wt,{serverUrl:n,children:r.jsx(Xc,{pageKey:o,system:t})}),r.jsx(yt,{url:n,pageMeta:a,siteName:ot,imageLoader:ue,assetBaseUrl:U}),r.jsx(zt,{children:a.title})]})},Qc=Object.freeze(Object.defineProperty({__proto__:null,default:Jc},Symbol.toStringTag,{value:"Module"})),er=({})=>{const e={"@context":"https://schema.org","@type":"WebSite",name:ot};return r.jsxs(r.Fragment,{children:[r.jsx("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(e,null,2)}}),r.jsx("link",{rel:"icon",href:ue({src:`${U}${Yc}`})}),Vc.map(t=>r.jsx("link",{rel:"preload",href:`${U}${t}`,as:"font",crossOrigin:"anonymous"},t)),Kc.map(t=>r.jsx("link",{rel:"preload",href:`${U}${t}`,as:"image"},t))]})},tr=Object.freeze(Object.defineProperty({__proto__:null,Head:er},Symbol.toStringTag,{value:"Module"})),sr={hasServerOnlyHook:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:!0}},isClientRuntimeLoaded:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:!0}},onBeforeRenderEnv:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:null}},dataEnv:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:{server:!0}}},guardEnv:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:null}},onRenderClient:{type:"standard",definedAtData:{filePathToShowToUser:"/renderer/+onRenderClient.tsx",fileExportPathToShowToUser:[]},valueSerialized:{type:"plus-file",exportValues:jt}},Page:{type:"standard",definedAtData:{filePathToShowToUser:"/pages/index/+Page.tsx",fileExportPathToShowToUser:[]},valueSerialized:{type:"plus-file",exportValues:Qc}},Head:{type:"standard",definedAtData:{filePathToShowToUser:"/pages/index/+Head.tsx",fileExportPathToShowToUser:[]},valueSerialized:{type:"plus-file",exportValues:tr}}};export{sr as configValuesSerialized};
