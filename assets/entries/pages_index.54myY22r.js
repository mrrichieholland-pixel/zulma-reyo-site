import{r as i,j as c,u as be,q as ce,s as M,t as oc,v as ic,w as Z,x as lc,y as ne,z as he,A as dc,B as uc,D as fc,C as mc,E as hc,R as Re,F as gc,G as pc,n as m,l as A,m as R,O as vc,T as we,U as P,W as I,g as b,a as xc,d as D,c as q,b as H,e as O,f as bc,h as V,i as fe,k as wc,P as yc,o as jc,p as zc}from"../chunks/chunk-B8HWYgIB.js";import{f as kc}from"../chunks/chunk-BFfvENuP.js";import{h as Cc,j as qc,g as Nc}from"../chunks/chunk-Dj1M8s9_.js";/* empty css                      */const Te=i.forwardRef(({type:e="submit",children:t,...r},n)=>c.jsx("button",{type:e,...r,ref:n,children:t}));Te.displayName="Button";function Ec(){return new Promise(e=>{setTimeout(e,100),requestAnimationFrame(()=>{setTimeout(e,0)})})}var ae="focusScope.autoFocusOnMount",se="focusScope.autoFocusOnUnmount",ye={bubbles:!1,cancelable:!0},Sc="FocusScope",Me=i.forwardRef((e,t)=>{const{loop:r=!1,trapped:n=!1,onMountAutoFocus:a,onUnmountAutoFocus:s,...d}=e,[o,w]=i.useState(null),v=be(a),g=be(s),f=i.useRef(null),p=ce(t,l=>w(l)),x=i.useRef({paused:!1,pause(){this.paused=!0},resume(){this.paused=!1}}).current;i.useEffect(()=>{if(n){let l=function(y){if(x.paused||!o)return;const j=y.target;o.contains(j)?f.current=j:S(f.current,{select:!0})},u=function(y){if(x.paused||!o)return;const j=y.relatedTarget;j!==null&&(o.contains(j)||S(f.current,{select:!0}))},h=function(y){if(document.activeElement===document.body)for(const z of y)z.removedNodes.length>0&&S(o)};document.addEventListener("focusin",l),document.addEventListener("focusout",u);const k=new MutationObserver(h);return o&&k.observe(o,{childList:!0,subtree:!0}),()=>{document.removeEventListener("focusin",l),document.removeEventListener("focusout",u),k.disconnect()}}},[n,o,x.paused]),i.useEffect(()=>{if(o){ze.add(x);const l=document.activeElement;if(!o.contains(l)){const h=new CustomEvent(ae,ye);o.addEventListener(ae,v),o.dispatchEvent(h),h.defaultPrevented||(Ac(Pc(_e(o)),{select:!0}),document.activeElement===l&&S(o))}return()=>{o.removeEventListener(ae,v),setTimeout(()=>{const h=new CustomEvent(se,ye);o.addEventListener(se,g),o.dispatchEvent(h),h.defaultPrevented||S(l??document.body,{select:!0}),o.removeEventListener(se,g),ze.remove(x)},0)}}},[o,v,g,x]);const C=i.useCallback(l=>{if(!r&&!n||x.paused)return;const u=l.key==="Tab"&&!l.altKey&&!l.ctrlKey&&!l.metaKey,h=document.activeElement;if(u&&h){const k=l.currentTarget,[y,j]=Rc(k);y&&j?!l.shiftKey&&h===j?(l.preventDefault(),r&&S(y,{select:!0})):l.shiftKey&&h===y&&(l.preventDefault(),r&&S(j,{select:!0})):h===k&&l.preventDefault()}},[r,n,x.paused]);return c.jsx(M.div,{tabIndex:-1,...d,ref:p,onKeyDown:C})});Me.displayName=Sc;function Ac(e,{select:t=!1}={}){const r=document.activeElement;for(const n of e)if(S(n,{select:t}),document.activeElement!==r)return}function Rc(e){const t=_e(e),r=je(t,e),n=je(t.reverse(),e);return[r,n]}function _e(e){const t=[],r=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode:n=>{const a=n.tagName==="INPUT"&&n.type==="hidden";return n.disabled||n.hidden||a?NodeFilter.FILTER_SKIP:n.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});for(;r.nextNode();)t.push(r.currentNode);return t}function je(e,t){for(const r of e)if(!Tc(r,{upTo:t}))return r}function Tc(e,{upTo:t}){if(getComputedStyle(e).visibility==="hidden")return!0;for(;e;){if(t!==void 0&&e===t)return!1;if(getComputedStyle(e).display==="none")return!0;e=e.parentElement}return!1}function Mc(e){return e instanceof HTMLInputElement&&"select"in e}function S(e,{select:t=!1}={}){if(e&&e.focus){const r=document.activeElement;e.focus({preventScroll:!0}),e!==r&&Mc(e)&&t&&e.select()}}var ze=_c();function _c(){let e=[];return{add(t){const r=e[0];t!==r&&r?.pause(),e=ke(e,t),e.unshift(t)},remove(t){e=ke(e,t),e[0]?.resume()}}}function ke(e,t){const r=[...e],n=r.indexOf(t);return n!==-1&&r.splice(n,1),r}function Pc(e){return e.filter(t=>t.tagName!=="A")}var Ic="Portal",Pe=i.forwardRef((e,t)=>{const{container:r,...n}=e,[a,s]=i.useState(!1);oc(()=>s(!0),[]);const d=r||a&&globalThis?.document?.body;return d?ic.createPortal(c.jsx(M.div,{...n,ref:t}),d):null});Pe.displayName=Ic;var oe=0;function Dc(){i.useEffect(()=>{const e=document.querySelectorAll("[data-radix-focus-guard]");return document.body.insertAdjacentElement("afterbegin",e[0]??Ce()),document.body.insertAdjacentElement("beforeend",e[1]??Ce()),oe++,()=>{oe===1&&document.querySelectorAll("[data-radix-focus-guard]").forEach(t=>t.remove()),oe--}},[])}function Ce(){const e=document.createElement("span");return e.setAttribute("data-radix-focus-guard",""),e.tabIndex=0,e.style.outline="none",e.style.opacity="0",e.style.position="fixed",e.style.pointerEvents="none",e}var E=function(){return E=Object.assign||function(t){for(var r,n=1,a=arguments.length;n<a;n++){r=arguments[n];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(t[s]=r[s])}return t},E.apply(this,arguments)};function Ie(e,t){var r={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.indexOf(n)<0&&(r[n]=e[n]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var a=0,n=Object.getOwnPropertySymbols(e);a<n.length;a++)t.indexOf(n[a])<0&&Object.prototype.propertyIsEnumerable.call(e,n[a])&&(r[n[a]]=e[n[a]]);return r}function Oc(e,t,r){if(r||arguments.length===2)for(var n=0,a=t.length,s;n<a;n++)(s||!(n in t))&&(s||(s=Array.prototype.slice.call(t,0,n)),s[n]=t[n]);return e.concat(s||Array.prototype.slice.call(t))}var J="right-scroll-bar-position",Q="width-before-scroll-bar",Lc="with-scroll-bars-hidden",Fc="--removed-body-scroll-bar-size";function ie(e,t){return typeof e=="function"?e(t):e&&(e.current=t),e}function Wc(e,t){var r=i.useState(function(){return{value:e,callback:t,facade:{get current(){return r.value},set current(n){var a=r.value;a!==n&&(r.value=n,r.callback(n,a))}}}})[0];return r.callback=t,r.facade}var Bc=typeof window<"u"?i.useLayoutEffect:i.useEffect,qe=new WeakMap;function Uc(e,t){var r=Wc(null,function(n){return e.forEach(function(a){return ie(a,n)})});return Bc(function(){var n=qe.get(r);if(n){var a=new Set(n),s=new Set(e),d=r.current;a.forEach(function(o){s.has(o)||ie(o,null)}),s.forEach(function(o){a.has(o)||ie(o,d)})}qe.set(r,e)},[e]),r}function Hc(e){return e}function Zc(e,t){t===void 0&&(t=Hc);var r=[],n=!1,a={read:function(){if(n)throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");return r.length?r[r.length-1]:e},useMedium:function(s){var d=t(s,n);return r.push(d),function(){r=r.filter(function(o){return o!==d})}},assignSyncMedium:function(s){for(n=!0;r.length;){var d=r;r=[],d.forEach(s)}r={push:function(o){return s(o)},filter:function(){return r}}},assignMedium:function(s){n=!0;var d=[];if(r.length){var o=r;r=[],o.forEach(s),d=r}var w=function(){var g=d;d=[],g.forEach(s)},v=function(){return Promise.resolve().then(w)};v(),r={push:function(g){d.push(g),v()},filter:function(g){return d=d.filter(g),r}}}};return a}function Vc(e){e===void 0&&(e={});var t=Zc(null);return t.options=E({async:!0,ssr:!1},e),t}var De=function(e){var t=e.sideCar,r=Ie(e,["sideCar"]);if(!t)throw new Error("Sidecar: please provide `sideCar` property to import the right car");var n=t.read();if(!n)throw new Error("Sidecar medium not found");return i.createElement(n,E({},r))};De.isSideCarExport=!0;function Yc(e,t){return e.useMedium(t),De}var Oe=Vc(),le=function(){},te=i.forwardRef(function(e,t){var r=i.useRef(null),n=i.useState({onScrollCapture:le,onWheelCapture:le,onTouchMoveCapture:le}),a=n[0],s=n[1],d=e.forwardProps,o=e.children,w=e.className,v=e.removeScrollBar,g=e.enabled,f=e.shards,p=e.sideCar,x=e.noIsolation,C=e.inert,l=e.allowPinchZoom,u=e.as,h=u===void 0?"div":u,k=e.gapMode,y=Ie(e,["forwardProps","children","className","removeScrollBar","enabled","shards","sideCar","noIsolation","inert","allowPinchZoom","as","gapMode"]),j=p,z=Uc([r,t]),_=E(E({},y),a);return i.createElement(i.Fragment,null,g&&i.createElement(j,{sideCar:Oe,removeScrollBar:v,shards:f,noIsolation:x,inert:C,setCallbacks:s,allowPinchZoom:!!l,lockRef:r,gapMode:k}),d?i.cloneElement(i.Children.only(o),E(E({},_),{ref:z})):i.createElement(h,E({},_,{className:w,ref:z}),o))});te.defaultProps={enabled:!0,removeScrollBar:!0,inert:!1};te.classNames={fullWidth:Q,zeroRight:J};var Kc=function(){if(typeof __webpack_nonce__<"u")return __webpack_nonce__};function $c(){if(!document)return null;var e=document.createElement("style");e.type="text/css";var t=Kc();return t&&e.setAttribute("nonce",t),e}function Gc(e,t){e.styleSheet?e.styleSheet.cssText=t:e.appendChild(document.createTextNode(t))}function Xc(e){var t=document.head||document.getElementsByTagName("head")[0];t.appendChild(e)}var Jc=function(){var e=0,t=null;return{add:function(r){e==0&&(t=$c())&&(Gc(t,r),Xc(t)),e++},remove:function(){e--,!e&&t&&(t.parentNode&&t.parentNode.removeChild(t),t=null)}}},Qc=function(){var e=Jc();return function(t,r){i.useEffect(function(){return e.add(t),function(){e.remove()}},[t&&r])}},Le=function(){var e=Qc(),t=function(r){var n=r.styles,a=r.dynamic;return e(n,a),null};return t},et={left:0,top:0,right:0,gap:0},de=function(e){return parseInt(e||"",10)||0},ct=function(e){var t=window.getComputedStyle(document.body),r=t[e==="padding"?"paddingLeft":"marginLeft"],n=t[e==="padding"?"paddingTop":"marginTop"],a=t[e==="padding"?"paddingRight":"marginRight"];return[de(r),de(n),de(a)]},tt=function(e){if(e===void 0&&(e="margin"),typeof window>"u")return et;var t=ct(e),r=document.documentElement.clientWidth,n=window.innerWidth;return{left:t[0],top:t[1],right:t[2],gap:Math.max(0,n-r+t[2]-t[0])}},rt=Le(),B="data-scroll-locked",nt=function(e,t,r,n){var a=e.left,s=e.top,d=e.right,o=e.gap;return r===void 0&&(r="margin"),`
  .`.concat(Lc,` {
   overflow: hidden `).concat(n,`;
   padding-right: `).concat(o,"px ").concat(n,`;
  }
  body[`).concat(B,`] {
    overflow: hidden `).concat(n,`;
    overscroll-behavior: contain;
    `).concat([t&&"position: relative ".concat(n,";"),r==="margin"&&`
    padding-left: `.concat(a,`px;
    padding-top: `).concat(s,`px;
    padding-right: `).concat(d,`px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(o,"px ").concat(n,`;
    `),r==="padding"&&"padding-right: ".concat(o,"px ").concat(n,";")].filter(Boolean).join(""),`
  }
  
  .`).concat(J,` {
    right: `).concat(o,"px ").concat(n,`;
  }
  
  .`).concat(Q,` {
    margin-right: `).concat(o,"px ").concat(n,`;
  }
  
  .`).concat(J," .").concat(J,` {
    right: 0 `).concat(n,`;
  }
  
  .`).concat(Q," .").concat(Q,` {
    margin-right: 0 `).concat(n,`;
  }
  
  body[`).concat(B,`] {
    `).concat(Fc,": ").concat(o,`px;
  }
`)},Ne=function(){var e=parseInt(document.body.getAttribute(B)||"0",10);return isFinite(e)?e:0},at=function(){i.useEffect(function(){return document.body.setAttribute(B,(Ne()+1).toString()),function(){var e=Ne()-1;e<=0?document.body.removeAttribute(B):document.body.setAttribute(B,e.toString())}},[])},st=function(e){var t=e.noRelative,r=e.noImportant,n=e.gapMode,a=n===void 0?"margin":n;at();var s=i.useMemo(function(){return tt(a)},[a]);return i.createElement(rt,{styles:nt(s,!t,a,r?"":"!important")})},me=!1;if(typeof window<"u")try{var K=Object.defineProperty({},"passive",{get:function(){return me=!0,!0}});window.addEventListener("test",K,K),window.removeEventListener("test",K,K)}catch{me=!1}var L=me?{passive:!1}:!1,ot=function(e){return e.tagName==="TEXTAREA"},Fe=function(e,t){if(!(e instanceof Element))return!1;var r=window.getComputedStyle(e);return r[t]!=="hidden"&&!(r.overflowY===r.overflowX&&!ot(e)&&r[t]==="visible")},it=function(e){return Fe(e,"overflowY")},lt=function(e){return Fe(e,"overflowX")},Ee=function(e,t){var r=t.ownerDocument,n=t;do{typeof ShadowRoot<"u"&&n instanceof ShadowRoot&&(n=n.host);var a=We(e,n);if(a){var s=Be(e,n),d=s[1],o=s[2];if(d>o)return!0}n=n.parentNode}while(n&&n!==r.body);return!1},dt=function(e){var t=e.scrollTop,r=e.scrollHeight,n=e.clientHeight;return[t,r,n]},ut=function(e){var t=e.scrollLeft,r=e.scrollWidth,n=e.clientWidth;return[t,r,n]},We=function(e,t){return e==="v"?it(t):lt(t)},Be=function(e,t){return e==="v"?dt(t):ut(t)},ft=function(e,t){return e==="h"&&t==="rtl"?-1:1},mt=function(e,t,r,n,a){var s=ft(e,window.getComputedStyle(t).direction),d=s*n,o=r.target,w=t.contains(o),v=!1,g=d>0,f=0,p=0;do{var x=Be(e,o),C=x[0],l=x[1],u=x[2],h=l-u-s*C;(C||h)&&We(e,o)&&(f+=h,p+=C),o instanceof ShadowRoot?o=o.host:o=o.parentNode}while(!w&&o!==document.body||w&&(t.contains(o)||t===o));return(g&&Math.abs(f)<1||!g&&Math.abs(p)<1)&&(v=!0),v},$=function(e){return"changedTouches"in e?[e.changedTouches[0].clientX,e.changedTouches[0].clientY]:[0,0]},Se=function(e){return[e.deltaX,e.deltaY]},Ae=function(e){return e&&"current"in e?e.current:e},ht=function(e,t){return e[0]===t[0]&&e[1]===t[1]},gt=function(e){return`
  .block-interactivity-`.concat(e,` {pointer-events: none;}
  .allow-interactivity-`).concat(e,` {pointer-events: all;}
`)},pt=0,F=[];function vt(e){var t=i.useRef([]),r=i.useRef([0,0]),n=i.useRef(),a=i.useState(pt++)[0],s=i.useState(Le)[0],d=i.useRef(e);i.useEffect(function(){d.current=e},[e]),i.useEffect(function(){if(e.inert){document.body.classList.add("block-interactivity-".concat(a));var l=Oc([e.lockRef.current],(e.shards||[]).map(Ae),!0).filter(Boolean);return l.forEach(function(u){return u.classList.add("allow-interactivity-".concat(a))}),function(){document.body.classList.remove("block-interactivity-".concat(a)),l.forEach(function(u){return u.classList.remove("allow-interactivity-".concat(a))})}}},[e.inert,e.lockRef.current,e.shards]);var o=i.useCallback(function(l,u){if("touches"in l&&l.touches.length===2||l.type==="wheel"&&l.ctrlKey)return!d.current.allowPinchZoom;var h=$(l),k=r.current,y="deltaX"in l?l.deltaX:k[0]-h[0],j="deltaY"in l?l.deltaY:k[1]-h[1],z,_=l.target,U=Math.abs(y)>Math.abs(j)?"h":"v";if("touches"in l&&U==="h"&&_.type==="range")return!1;var Y=Ee(U,_);if(!Y)return!0;if(Y?z=U:(z=U==="v"?"h":"v",Y=Ee(U,_)),!Y)return!1;if(!n.current&&"changedTouches"in l&&(y||j)&&(n.current=z),!z)return!0;var xe=n.current||z;return mt(xe,u,l,xe==="h"?y:j)},[]),w=i.useCallback(function(l){var u=l;if(!(!F.length||F[F.length-1]!==s)){var h="deltaY"in u?Se(u):$(u),k=t.current.filter(function(z){return z.name===u.type&&(z.target===u.target||u.target===z.shadowParent)&&ht(z.delta,h)})[0];if(k&&k.should){u.cancelable&&u.preventDefault();return}if(!k){var y=(d.current.shards||[]).map(Ae).filter(Boolean).filter(function(z){return z.contains(u.target)}),j=y.length>0?o(u,y[0]):!d.current.noIsolation;j&&u.cancelable&&u.preventDefault()}}},[]),v=i.useCallback(function(l,u,h,k){var y={name:l,delta:u,target:h,should:k,shadowParent:xt(h)};t.current.push(y),setTimeout(function(){t.current=t.current.filter(function(j){return j!==y})},1)},[]),g=i.useCallback(function(l){r.current=$(l),n.current=void 0},[]),f=i.useCallback(function(l){v(l.type,Se(l),l.target,o(l,e.lockRef.current))},[]),p=i.useCallback(function(l){v(l.type,$(l),l.target,o(l,e.lockRef.current))},[]);i.useEffect(function(){return F.push(s),e.setCallbacks({onScrollCapture:f,onWheelCapture:f,onTouchMoveCapture:p}),document.addEventListener("wheel",w,L),document.addEventListener("touchmove",w,L),document.addEventListener("touchstart",g,L),function(){F=F.filter(function(l){return l!==s}),document.removeEventListener("wheel",w,L),document.removeEventListener("touchmove",w,L),document.removeEventListener("touchstart",g,L)}},[]);var x=e.removeScrollBar,C=e.inert;return i.createElement(i.Fragment,null,C?i.createElement(s,{styles:gt(a)}):null,x?i.createElement(st,{gapMode:e.gapMode}):null)}function xt(e){for(var t=null;e!==null;)e instanceof ShadowRoot&&(t=e.host,e=e.host),e=e.parentNode;return t}const bt=Yc(Oe,vt);var Ue=i.forwardRef(function(e,t){return i.createElement(te,E({},e,{ref:t,sideCar:bt}))});Ue.classNames=te.classNames;var wt=function(e){if(typeof document>"u")return null;var t=Array.isArray(e)?e[0]:e;return t.ownerDocument.body},W=new WeakMap,G=new WeakMap,X={},ue=0,He=function(e){return e&&(e.host||He(e.parentNode))},yt=function(e,t){return t.map(function(r){if(e.contains(r))return r;var n=He(r);return n&&e.contains(n)?n:(console.error("aria-hidden",r,"in not contained inside",e,". Doing nothing"),null)}).filter(function(r){return!!r})},jt=function(e,t,r,n){var a=yt(t,Array.isArray(e)?e:[e]);X[r]||(X[r]=new WeakMap);var s=X[r],d=[],o=new Set,w=new Set(a),v=function(f){!f||o.has(f)||(o.add(f),v(f.parentNode))};a.forEach(v);var g=function(f){!f||w.has(f)||Array.prototype.forEach.call(f.children,function(p){if(o.has(p))g(p);else try{var x=p.getAttribute(n),C=x!==null&&x!=="false",l=(W.get(p)||0)+1,u=(s.get(p)||0)+1;W.set(p,l),s.set(p,u),d.push(p),l===1&&C&&G.set(p,!0),u===1&&p.setAttribute(r,"true"),C||p.setAttribute(n,"true")}catch(h){console.error("aria-hidden: cannot operate on ",p,h)}})};return g(t),o.clear(),ue++,function(){d.forEach(function(f){var p=W.get(f)-1,x=s.get(f)-1;W.set(f,p),s.set(f,x),p||(G.has(f)||f.removeAttribute(n),G.delete(f)),x||f.removeAttribute(r)}),ue--,ue||(W=new WeakMap,W=new WeakMap,G=new WeakMap,X={})}},zt=function(e,t,r){r===void 0&&(r="data-aria-hidden");var n=Array.from(Array.isArray(e)?e:[e]),a=wt(e);return a?(n.push.apply(n,Array.from(a.querySelectorAll("[aria-live]"))),jt(n,a,r,"aria-hidden")):function(){return null}},re="Dialog",[Ze]=dc(re),[kt,N]=Ze(re),Ve=e=>{const{__scopeDialog:t,children:r,open:n,defaultOpen:a,onOpenChange:s,modal:d=!0}=e,o=i.useRef(null),w=i.useRef(null),[v,g]=lc({prop:n,defaultProp:a??!1,onChange:s,caller:re});return c.jsx(kt,{scope:t,triggerRef:o,contentRef:w,contentId:ne(),titleId:ne(),descriptionId:ne(),open:v,onOpenChange:g,onOpenToggle:i.useCallback(()=>g(f=>!f),[g]),modal:d,children:r})};Ve.displayName=re;var Ye="DialogTrigger",Ke=i.forwardRef((e,t)=>{const{__scopeDialog:r,...n}=e,a=N(Ye,r),s=ce(t,a.triggerRef);return c.jsx(M.button,{type:"button","aria-haspopup":"dialog","aria-expanded":a.open,"aria-controls":a.contentId,"data-state":ve(a.open),...n,ref:s,onClick:Z(e.onClick,a.onOpenToggle)})});Ke.displayName=Ye;var ge="DialogPortal",[Ct,$e]=Ze(ge,{forceMount:void 0}),Ge=e=>{const{__scopeDialog:t,forceMount:r,children:n,container:a}=e,s=N(ge,t);return c.jsx(Ct,{scope:t,forceMount:r,children:i.Children.map(n,d=>c.jsx(he,{present:r||s.open,children:c.jsx(Pe,{asChild:!0,container:a,children:d})}))})};Ge.displayName=ge;var ee="DialogOverlay",Xe=i.forwardRef((e,t)=>{const r=$e(ee,e.__scopeDialog),{forceMount:n=r.forceMount,...a}=e,s=N(ee,e.__scopeDialog);return s.modal?c.jsx(he,{present:n||s.open,children:c.jsx(Nt,{...a,ref:t})}):null});Xe.displayName=ee;var qt=uc("DialogOverlay.RemoveScroll"),Nt=i.forwardRef((e,t)=>{const{__scopeDialog:r,...n}=e,a=N(ee,r);return c.jsx(Ue,{as:qt,allowPinchZoom:!0,shards:[a.contentRef],children:c.jsx(M.div,{"data-state":ve(a.open),...n,ref:t,style:{pointerEvents:"auto",...n.style}})})}),T="DialogContent",Je=i.forwardRef((e,t)=>{const r=$e(T,e.__scopeDialog),{forceMount:n=r.forceMount,...a}=e,s=N(T,e.__scopeDialog);return c.jsx(he,{present:n||s.open,children:s.modal?c.jsx(Et,{...a,ref:t}):c.jsx(St,{...a,ref:t})})});Je.displayName=T;var Et=i.forwardRef((e,t)=>{const r=N(T,e.__scopeDialog),n=i.useRef(null),a=ce(t,r.contentRef,n);return i.useEffect(()=>{const s=n.current;if(s)return zt(s)},[]),c.jsx(Qe,{...e,ref:a,trapFocus:r.open,disableOutsidePointerEvents:!0,onCloseAutoFocus:Z(e.onCloseAutoFocus,s=>{s.preventDefault(),r.triggerRef.current?.focus()}),onPointerDownOutside:Z(e.onPointerDownOutside,s=>{const d=s.detail.originalEvent,o=d.button===0&&d.ctrlKey===!0;(d.button===2||o)&&s.preventDefault()}),onFocusOutside:Z(e.onFocusOutside,s=>s.preventDefault())})}),St=i.forwardRef((e,t)=>{const r=N(T,e.__scopeDialog),n=i.useRef(!1),a=i.useRef(!1);return c.jsx(Qe,{...e,ref:t,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:s=>{e.onCloseAutoFocus?.(s),s.defaultPrevented||(n.current||r.triggerRef.current?.focus(),s.preventDefault()),n.current=!1,a.current=!1},onInteractOutside:s=>{e.onInteractOutside?.(s),s.defaultPrevented||(n.current=!0,s.detail.originalEvent.type==="pointerdown"&&(a.current=!0));const d=s.target;r.triggerRef.current?.contains(d)&&s.preventDefault(),s.detail.originalEvent.type==="focusin"&&a.current&&s.preventDefault()}})}),Qe=i.forwardRef((e,t)=>{const{__scopeDialog:r,trapFocus:n,onOpenAutoFocus:a,onCloseAutoFocus:s,...d}=e,o=N(T,r),w=i.useRef(null),v=ce(t,w);return Dc(),c.jsxs(c.Fragment,{children:[c.jsx(Me,{asChild:!0,loop:!0,trapped:n,onMountAutoFocus:a,onUnmountAutoFocus:s,children:c.jsx(fc,{role:"dialog",id:o.contentId,"aria-describedby":o.descriptionId,"aria-labelledby":o.titleId,"data-state":ve(o.open),...d,ref:v,onDismiss:()=>o.onOpenChange(!1)})}),c.jsxs(c.Fragment,{children:[c.jsx(Rt,{titleId:o.titleId}),c.jsx(Mt,{contentRef:w,descriptionId:o.descriptionId})]})]})}),pe="DialogTitle",ec=i.forwardRef((e,t)=>{const{__scopeDialog:r,...n}=e,a=N(pe,r);return c.jsx(M.h2,{id:a.titleId,...n,ref:t})});ec.displayName=pe;var cc="DialogDescription",At=i.forwardRef((e,t)=>{const{__scopeDialog:r,...n}=e,a=N(cc,r);return c.jsx(M.p,{id:a.descriptionId,...n,ref:t})});At.displayName=cc;var tc="DialogClose",rc=i.forwardRef((e,t)=>{const{__scopeDialog:r,...n}=e,a=N(tc,r);return c.jsx(M.button,{type:"button",...n,ref:t,onClick:Z(e.onClick,()=>a.onOpenChange(!1))})});rc.displayName=tc;function ve(e){return e?"open":"closed"}var nc="DialogTitleWarning",[sr,ac]=mc(nc,{contentName:T,titleName:pe,docsSlug:"dialog"}),Rt=({titleId:e})=>{const t=ac(nc),r=`\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;return i.useEffect(()=>{e&&(document.getElementById(e)||console.error(r))},[r,e]),null},Tt="DialogDescriptionWarning",Mt=({contentRef:e,descriptionId:t})=>{const n=`Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${ac(Tt).contentName}}.`;return i.useEffect(()=>{const a=e.current?.getAttribute("aria-describedby");t&&a&&(document.getElementById(t)||console.warn(n))},[n,e,t]),null},_t=Ve,Pt=Ke,It=Xe,Dt=Je,Ot=rc;const Lt=i.forwardRef((e,t)=>{const r=e.open??!1,[n,a]=i.useState(r);i.useEffect(()=>a(r),[r]);const s=i.useCallback(async o=>{await Ec(),a(o)},[]),d=i.useCallback(()=>{s(!1)},[s]);return c.jsx(hc.Provider,{value:d,children:c.jsx(_t,{...e,onOpenChange:s,open:n})})}),Ft=i.forwardRef(({children:e,...t},r)=>{const n=i.Children.toArray(e)[0];return c.jsx(Pt,{ref:r,asChild:!0,...t,children:n??c.jsx("button",{children:"Add button or link"})})}),Wt=i.forwardRef((e,t)=>c.jsx(Ge,{children:c.jsx(It,{ref:t,...e})})),Bt=i.forwardRef(({onClickCapture:e,onCloseAutoFocus:t,...r},n)=>{const a=i.useRef(!1),{renderer:s}=i.useContext(Re),d=gc();return c.jsx(Dt,{ref:n,...r,onClickCapture:o=>{e?.(o),s!=="canvas"&&pc(o)&&(a.current=!0,d?.())},onCloseAutoFocus:o=>{t?.(o),a.current&&o.preventDefault()}})}),Ut=Ot,Ht="h1";i.forwardRef(({tag:e=Ht,children:t,...r},n)=>c.jsx(ec,{asChild:!0,children:c.jsx(e,{ref:n,...r,children:t})}));Cc({languages:[qc],themes:[Nc]});const sc="Zulma-Reyo",Zt=[{id:"xw6hO9rQtorXwPgVq3mL8"},{id:"5pj2YqO1vL_vAsDBtIsXj",maxWidth:991},{id:"bfCyNFPy2ONvIk8YrfofX",maxWidth:767},{id:"SmiL0fhh5CGtNufKJpUNl",maxWidth:479}],Vt="Zulma_reyo_favicon_II63x2VI67ZAmVqLFKRyE.png",Yt=["Futura-Light_zBlCoiWiKDdurWD1J9Eq3.ttf","DMSans-VariableFont_opsz_wght_024TU8xKTl_JWSQ8iEN-W.ttf"],Kt=[],$t=e=>c.jsxs(kc,{className:"w-body c1xpwixa",children:[c.jsxs(m,{className:"w-box c11hxzxw c1qgqhj9 c9tupt1 cbpw6yu cs2qkmi c1xpwixa c864stt c15cozji c1ky6vfu c15xco6s c1a875x6",children:[c.jsx(A,{children:c.jsx(R,{children:c.jsxs(vc,{className:"w-navigation-menu c19z14fw ctt146z c1bxyvvd c1eo19qr csx0jln cnzen2g cxmhbr c1hu1a8p c1ejoauv c4fsfp7 c1gfldl c1c8jemz c864stt cqyhjm6 c9wdc4s c1earkax c55zyem c1guh0f7 cuiwifj cq9fqtg c1usqucz c1x5zywv",children:[c.jsxs(we,{className:"w-menu-list c1c8jemz c7x3k4p crym241 c1m4xek csz5k0d cwe8ben c1gfldl c907s1f c1o9xod8 c10wgu2x cp9hjd4",children:[c.jsx(P,{"data-ws-index":"0",className:"w-menu-item",children:c.jsx(I,{children:c.jsx(b,{href:"/",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5 c1a2xgq0",children:"Home"})})}),c.jsx(P,{"data-ws-index":"1",className:"w-menu-item",children:c.jsx(I,{children:c.jsx(b,{href:"/about",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"About"})})}),c.jsx(P,{"data-ws-index":"2",className:"w-menu-item",children:c.jsx(I,{children:c.jsx(b,{href:"/books",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Books"})})})]}),c.jsxs(we,{className:"w-menu-list c1c8jemz c7x3k4p crym241 c1m4xek csz5k0d cwe8ben c1gfldl c907s1f c1o9xod8 c10wgu2x cp9hjd4",children:[c.jsx(P,{"data-ws-index":"3",className:"w-menu-item",children:c.jsx(I,{children:c.jsx(b,{href:"/blog",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Blog"})})}),c.jsx(P,{"data-ws-index":"4",className:"w-menu-item",children:c.jsx(I,{children:c.jsx(b,{href:"/resources",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Resources"})})}),c.jsx(P,{"data-ws-index":"5",className:"w-menu-item",children:c.jsx(I,{children:c.jsx(b,{href:"/interpersonal",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Interpersonal"})})})]}),c.jsx(m,{className:"w-box cyqle8x c1jov44x c7iykfg c1c8jemz c1gfldl",children:c.jsx(xc,{className:"w-menu-viewport cqqbnux c1xkdypv czrghi7 c177z8tr csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 crd64mg cpy0xxn c77snrf c17arhin c1dschd3 cq93c5h"})}),c.jsx(D,{src:"/assets/ZULMA_REYO_C25QfvIr1WMr5WzHLjcZ7.svg",width:170,height:150,alt:"Zulma Reyo",className:"w-image c1fmkmp8"})]})})}),c.jsxs(m,{className:"w-box c1c8jemz c13c1rcz c1mzgjak cwe8ben c1qdfmtn c1g4u53s c147qggd cirll9i c864stt cgskxtz ca9hc13 c60gkp5 c12ikpuo czzq3na cxalba6 c1s1uk2t c1eky94u czrghi7 c177z8tr cqwqphp cegil12 c3lj6oc chzsc2m cqhq8ir c15xco6s c117ke06 c15wtob7 c31nlmj cb5vz91 cdqcrvl co2wldx",children:[c.jsx(A,{children:c.jsx(R,{children:c.jsxs(Lt,{open:!1,children:[c.jsx(Ft,{children:c.jsx(Te,{className:"w-button c14wtrye cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1cxw4op cgs0l91 c10f0p4t c1rnhgoy cubz4ox c8n9ojo c15dfnil crv252l c1wfx7um c1oov28v c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5 cnvljrq cegxs68 c1lnmrz8 c9fwngg cu1slbj c1ruogpn cu2u2bu c1oyer99",children:c.jsx(q,{code:'<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" width="100%" height="100%" style="display: block;"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M2.667 8h10.666M2.667 4h10.666M2.667 12h10.666"/></svg>',className:"w-html-embed c14losoq c864stt cfneo0d cxy3w7u"})})}),c.jsx(Wt,{className:"w-dialog-overlay c19z14fw c153yu94 c1dbn4dn c101xdyk c1jov44x c1t7nora cg69n77 cxdvzt5 c1c8jemz c13c1rcz cuui6fg c5hnq5h c1ky6vfu c1mk0np9",children:c.jsxs(Bt,{className:"w-dialog-content c864stt c1t7nora c1c8jemz c13c1rcz c1sw5vaj c3pil9t crd64mg c77snrf cqqbnux c9wdc4s c13sm8n9 c7x3k4p cq93c5h cz576fg c1ky6vfu",children:[c.jsx(Ut,{className:"w-close-button cyqle8x c3jt4ca c1perb8d c1qpms3v c11w65dr c1xfbc79 c99lfe1 czu176 c1c8jemz cwe8ben c1gfldl c1k6g2u9 czsxqbg cxcaddt c3yr7hl c1h5hd78 c137inj5 cs6qmqu",children:c.jsx(q,{code:'<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" width="100%" height="100%" style="display: block;"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M12.5 3 3 12.5M3 3l9.5 9.5"/></svg>',className:"w-html-embed c14losoq c864stt cfneo0d cxy3w7u"})}),c.jsx(b,{href:"/",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Home"}),c.jsx(b,{href:"/about",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"About"}),c.jsx(b,{href:"/books",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Books"}),c.jsx(b,{href:"/blog",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Blog"}),c.jsx(b,{href:"/resources",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Resources"}),c.jsx(b,{href:"/interpersonal",className:"w-link cztsp8m cwe8ben c1gfldl cxcaddt csl90q0 c1rmvnkk c1tgkfl0 csq1ft1 c1wxafn cgs0l91 c1lwvz1s c1837j95 cb1z2na c1u7pnj7 cxrls5u c1k2g03l c19eb01u cg86m9t cdgcegq cdsjjcx c14cfjdu cvpfyif c1cc90tq cs6qmqu c671vlt c1qkiczx c1df8957 c1fn2hvc c1rd4rg5",children:"Interpersonal"})]})})]})})}),c.jsx(m,{className:"w-box c1c8jemz c13c1rcz cgskxtz c60gkp5 cqqbnux c5883k2 c17y9rm9 c864stt c1jv4rw7 ctbi92i c9329xx c1ilkjht cegil12 c3lj6oc c15xco6s cge42w9 c31nlmj cohin46",children:c.jsxs(H,{tag:"h1",className:"w-heading c1mgpq5k ci1d6oe ciqugh c1js0rsg c172q1ta ctbi92i c1qs7zuc ct260ro c1q4qaxe c5aft4v c13kqbd cv7l7n7 crbrvla cohin46 cdqcrvl",children:[c.jsxs("span",{className:"w-element c1yc1vyo cjfbxoh c1rw52oo cxrcw74 c1vpil63 c1s1uk2t ctbi92i c1js0rsg c10kborm ca24ei4 c14losoq c1szdtbg coocrc9 c15p87p c13kqbd crbrvla c1vca3ly cohin46",children:[c.jsx("b",{className:"w-element c1eo9jjs c15p87p c15wtob7 cnvljrq cbk2il0 cvghe9z cv7l7n7 c1vpil63 cjfbxoh cxrcw74 c1rw52oo c1s1uk2t c1mgpq5k",children:"ZULMA "}),"REYO"]}),c.jsx(D,{src:"/assets/White_Circle_Outline_best_Ee4MV3l7TOq0D7X2-SCr7.png",width:250,height:1719,alt:"",className:"w-image c1a17xnr c55zyem c9wdc4s c5ilbu3"}),c.jsx(q,{code:`<a href="#next-section" style="display: inline-block; cursor: pointer; color: inherit;">
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4
    " stroke-linecap="butt" stroke-linejoin="mitre">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
</a>`,className:"w-html-embed cg86m9t"})]})})]}),c.jsxs(m,{className:"w-box cqqbnux clxzb2o chzsc2m c15xco6s c142rapw",children:[c.jsxs(m,{className:"w-box c1r8ilwd c55zyem c9wdc4s cqqbnux coaxbf5 c15xco6s ceomq7g",children:[c.jsxs(m,{className:"w-box c1c8jemz c13c1rcz c9wo6r0 c169sxda c1izev8b chsy39 c1aehv93 c1ibyvfl cnwhrjb c15xco6s cegil12 c12rulp9",children:[c.jsxs(m,{className:"w-box c1c8jemz c6uff3h cijb2yq c1t92kx1 c1j7lrw3 cgccjc c2vzo9i c1sig0cj c197ny5i cawp2kf c15xco6s chzsc2m",children:[c.jsx(m,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj",children:c.jsxs(O,{tag:"span",className:"w-text cw99ja1 c12wvsak c11hxzxw c1vkuqfl c15e96u4 chzsc2m ctxi0pm c1q4qaxe",children:["Welcome to my personal website.","",c.jsx("br",{}),"","",c.jsx("br",{}),"","Now that I have officially retired and am no longer teaching, I have decided to offer a space filled with Inner Alchemy material that was formerly available exclusively to students, for those who wish either to continue or to begin learning on their own.","",c.jsx("br",{}),"","",c.jsx("br",{}),"","It is important to me that this legacy be carried into the future and applied individually to all facets of life. With this in mind, the selection of texts is large and varied. I am sure you will find your niche in one or other of the articles, manuals, digital books or downloadable materials that I provide here, with more to be added gradually.","",c.jsx("br",{}),"","",c.jsx("br",{}),"","If you have a special interest or a subject you would like to know more about, please submit your request through the form ",c.jsx(b,{href:"/interpersonal",className:"w-element c4ektvn",children:"here"}),". Please ensure that all questions relate to the practice of Inner Alchemy.","",c.jsx("br",{}),"","",c.jsx("br",{}),"","As promised so many times, I am here and will continue to be here for you, in person and through the legacy I leave for the future.","",c.jsx("br",{}),"","",c.jsx("br",{}),"","Fondly,","",c.jsx("br",{}),"","",c.jsx("br",{}),"",c.jsx("b",{className:"w-element c1rw52oo c1rzf2jo c9mtwn1",children:"ZULMA"})]})}),c.jsx(D,{src:"/assets/ZULMA_REYO_tvslVzmMXNMriw5Lsa4HH.jpg",width:300,height:711,alt:"",className:"w-image c16vztz0 cfneo0d c1xt35ts cpoom58 c1khumt c1dwlvcn cbdx740 cje0x8s c1rp09w9 cgccjc c1xzuxcd cruimc3 c1dbmfxl c1aib0ed czrkar4 cbwecc9 c1lqydv7 c13qe1ve cs59mr3 ccmd3gs cyra2g2 c1upapoh c1lwp717 c1mjucxh c15wtob7 cnvljrq c18n02pp c1nb2t5c chrxrzr c1r2dguj c1g3u7cr c1em9mzd c9gz42p"})]}),c.jsxs(m,{className:"w-box c1c8jemz cwe8ben cijb2yq c1t92kx1 c1sig0cj c197ny5i cawp2kf ct260ro c1q4qaxe c1hhafn4 c829dn8",children:[c.jsx(D,{src:"/assets/Zulma_Reyo_-_A_Soul_s_Journey_SXMPq80qLdTzL72GY1pGw.png",width:1568,height:2352,alt:"",className:"w-image c13snfvj cfneo0d cnwhrjb cwv9yaq c6tlyj7 c6b7l3e csp2qzy csudadn c16oazkr cguxcg3 ce9qljv c15wtob7 c1s7jfqo ctxi0pm"}),c.jsxs(m,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj",children:[c.jsx(H,{tag:"h2",className:"w-heading c1mgpq5k ci1d6oe cw99ja1 c12wvsak c185in4y c1p0zjl cisrg5r c1vkuqfl c15e96u4",children:c.jsx("b",{className:"w-element c1vpil63",children:"A SOUL'S JOURNEY"})}),c.jsxs(O,{tag:"span",className:"w-text cw99ja1 c12wvsak c1vkuqfl c15e96u4 c19hsr2f",children:[c.jsxs("span",{className:"w-element",children:["In ",c.jsx("b",{className:"w-element c1rzf2jo cws6kj6",children:"A Soul’s Journey"}),", Zulma Reyo shares the story of a life lived between worlds: the outer life of the woman, teacher and seeker, and the inner life of memory, revelation and spiritual recognition. ","",c.jsx("br",{}),"","",c.jsx("br",{}),"","Through the voices of Zulma, Ameliah, and Sa’arah, the book moves beyond personal testament into a profound exploration of personality, soul, and Spirit.","",c.jsx("br",{}),"","",c.jsx("br",{}),"",c.jsx("i",{className:"w-element",children:"The publication date for this book is set for 2027-10-26 in the U.K., and thence after Christmas in the U.S. Pre-order on Amazon UK/US, Indiebound, Barnes & Noble, and Waterstones will be available."}),"",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),""]}),c.jsx("button",{className:`w-element c1qn71sl c1ixfzsm c1m6u07l c1l7tztx coyp8mn cejlizh c1h5efyf c5907qc cxcaddt ccv9o0c c1hdsazw c9uctjo c1eb2pxv c7g7h6k c13go5cg c1juh4bu cbm9ggb cs60e93 c1bquc6r c1tcb3w8 c1o218ir c6clo0d c9flkc7 cqc3pke c13ngod3 c18zjwwj c1xbpm9c ctbi92i c131oo4y cnfx6oq c1w8nwtg 
`,children:c.jsx(b,{href:"/a-souls-journey",className:"w-element c4ektvn cm2swa9 cjnl4a c1g3dnae",children:"Discover A Soul's Journey"})})]})]})]})]}),c.jsx(m,{className:"w-box c1c8jemz c1oe27b5 c9wo6r0 c169sxda c1izev8b chsy39 c1aehv93 c1ibyvfl cnwhrjb ct260ro c1q4qaxe cp83mkj c1x5ympu c178zv89 c153u212 cpb9o5o",children:c.jsxs(m,{className:"w-box c1c8jemz c6uff3h cijb2yq c1t92kx1 c17246yy c13c1rcz c1woik25 clne366 c15odfkt cegil12 c1sig0cj c197ny5i cawp2kf",children:[c.jsx(D,{src:"/assets/Untitled_design_(25)_nH5fLEgdPnAJPPNd-vN4g.png",width:658,height:880,alt:"",className:"w-image c16vztz0 crai61n cnwhrjb csp2qzy c1xzuxcd c16oazkr c18drase cr3o2vp c1pjd2s7 c1neirwp"}),c.jsxs(m,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj c1upvl0y",children:[c.jsx(H,{tag:"h2",className:"w-heading c1mgpq5k ci1d6oe cw99ja1 c12wvsak c17yz6a2 c1p0zjl c1vpil63 c11hxzxw cisrg5r c1vkuqfl c15e96u4",children:"INNER ALCHEMY"}),c.jsxs(O,{tag:"span",className:"w-text cw99ja1 c12wvsak c1vkuqfl c15e96u4 ctxi0pm",children:[c.jsxs("span",{className:"w-element",children:["A practical manual that leads you to the truth about who and what you really are, and enables you to understand that real change begins with self.","",c.jsx("br",{}),"","",c.jsx("br",{}),"","Winner of the Mind, Body, Spirit category at the Independent Press Awards 2022 and winner of Gold in the Body, Mind & Spirit Practices category at the Nautilus Book Awards 2022.","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),""]}),c.jsx("button",{className:`w-element c1qn71sl c1ixfzsm c1m6u07l c1l7tztx coyp8mn cejlizh c1h5efyf c5907qc cxcaddt ccv9o0c c1hdsazw c9uctjo c1eb2pxv c7g7h6k c13go5cg c1juh4bu cbm9ggb cs60e93 c1bquc6r c1tcb3w8 c1o218ir c6clo0d c9flkc7 cqc3pke c13ngod3 c18zjwwj c1xbpm9c ctbi92i c1m1rwze c131oo4y c1w8nwtg 
`,children:c.jsx(b,{href:"/inner-alchemy",className:"w-element cg86m9t c19eb01u",children:"Discover Inner Alchemy"})})]})]})]})}),c.jsx(m,{className:"w-box c1c8jemz c1oe27b5 c9wo6r0 c169sxda c1izev8b chsy39 c1aehv93 c1ibyvfl cnwhrjb c15xco6s c1q4qaxe c12rulp9 c1x5ympu c178zv89",children:c.jsxs(m,{className:"w-box c1c8jemz c6uff3h cijb2yq c1t92kx1 c17246yy c13c1rcz c1woik25 clne366 c15odfkt c1sig0cj c197ny5i cawp2kf",children:[c.jsx(D,{src:"/assets/Zulma_Reyo_-_Emergence_of_Consciousness_id8NV2e-hL2VwF9s3pyB5.png",width:1237,height:1661,alt:"",className:"w-image c16vztz0 crai61n cnwhrjb csp2qzy c1xzuxcd c16oazkr c18drase cr3o2vp c1pjd2s7 c1neirwp"}),c.jsxs(m,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj c1upvl0y",children:[c.jsx(H,{tag:"h2",className:"w-heading c1mgpq5k ci1d6oe cw99ja1 c12wvsak c17yz6a2 c1p0zjl c1vpil63 c11hxzxw cisrg5r c1vkuqfl c15e96u4",children:"EMERGENCE OF CONSCIOUSNESS"}),c.jsxs(O,{tag:"span",className:"w-text cw99ja1 c12wvsak c1vkuqfl c15e96u4 ctxi0pm",children:[c.jsxs("span",{className:"w-element",children:["A practical guide to conscious dying.  Prepare to explore the true extent of your being and emerge transformed, ready to live fully and authentically.","",c.jsx("br",{}),"","",c.jsx("br",{}),"","‍",c.jsx("i",{className:"w-element",children:"Emergence of Consciousness: Death of the Ego"})," combines ancient wisdom with practical exercises, inviting readers to embrace a profound journey of self-discovery and service.","",c.jsx("br",{}),"","",c.jsx("br",{}),"","",c.jsx("br",{}),""]}),c.jsx("button",{className:`w-element c1qn71sl c1ixfzsm c1m6u07l c1l7tztx coyp8mn cejlizh c1h5efyf c5907qc cxcaddt ccv9o0c c1hdsazw c9uctjo c1eb2pxv c7g7h6k c13go5cg c1juh4bu cbm9ggb cs60e93 c1bquc6r c1tcb3w8 c1o218ir c6clo0d c9flkc7 cqc3pke c13ngod3 c18zjwwj c1xbpm9c ctbi92i c1m1rwze c131oo4y c1w8nwtg 
`,children:c.jsx(b,{href:"/emergence-of-consciousness",className:"w-element cg86m9t c19eb01u",children:"Discover "})})]})]})]})}),c.jsx(m,{className:"w-box c1c8jemz c1oe27b5 c9wo6r0 c169sxda c1izev8b chsy39 c1aehv93 c1ibyvfl cnwhrjb c15xco6s c1q4qaxe c12rulp9 c1x5ympu c178zv89",children:c.jsxs(m,{className:"w-box c1c8jemz c6uff3h cijb2yq c1t92kx1 c17246yy c13c1rcz c1woik25 clne366 c15odfkt c1sig0cj c197ny5i cawp2kf",children:[c.jsx(m,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj c1upvl0y",children:c.jsx(q,{code:`<!-- Large featured card for the Home page: paste into a Webstudio HTML Embed. -->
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
    background: #c8940a;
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
</a>`,className:"w-html-embed"})}),c.jsx(m,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj c1upvl0y",children:c.jsx(q,{code:`<!-- "Ask Zulma" card for the Home page: paste into a Webstudio HTML Embed.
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
    background: #c8940a;
    border-radius: 4px;
  }
  .zr-ask:hover .zr-ask-cta { filter: brightness(1.08); }
  .zr-ask-img {
    flex: 0 0 34%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    background: #c8940a;
  }
  .zr-ask-img img { width: 100%; max-width: 220px; height: auto; display: block; transition: transform .4s ease; }
  .zr-ask:hover .zr-ask-img img { transform: scale(1.05); }
  .zr-ask:focus-visible { outline: 3px solid #c8940a; outline-offset: 3px; }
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
</a>`,className:"w-html-embed"})}),c.jsx(m,{className:"w-box c864stt c1c8jemz c13c1rcz c3pil9t c1sw5vaj c1upvl0y",children:c.jsx(q,{code:`<!-- "From the blog" row for the Home page: paste into a Webstudio HTML Embed.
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
</section>`,className:"w-html-embed"})})]})})]}),c.jsx(m,{id:"next-section",className:"w-box cyqle8x c5efymf c1x8rwk7 c1ykavy9 c1afzyjo c1onpbgg clxzb2o"})]}),c.jsx(m,{className:"w-box c16zyaz9 cqqbnux cg86m9t",children:c.jsx(A,{children:c.jsxs(R,{children:[c.jsx(m,{className:"w-box c55zyem c9wdc4s c1r8ilwd c1aehv93 c1ibyvfl c9wo6r0 c169sxda c121g7ia c1c8jemz c13c1rcz c1izev8b chsy39 cegil12 c3lj6oc c1x5ympu c178zv89 c15xco6s",children:c.jsxs(m,{className:"w-box cnmhoxx c1c8jemz c13c1rcz c3pil9t c1sw5vaj c55zyem c9wdc4s c9wo6r0 c169sxda c1rf2ypd cc0svuf",children:[c.jsx(H,{tag:"h2",className:"w-heading c1mgpq5k ci1d6oe c185in4y c1p0zjl ctbi92i c1vpil63 c143yy7c c1ea200w cvfobc9",children:"SUBSCRIBE TO ZULMA REYO"}),c.jsx(q,{code:`<style>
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
<\/script>`,clientOnly:!0,className:"w-html-embed"})]})}),c.jsx(m,{className:"w-box c1onpbgg cqqbnux",children:c.jsxs(m,{className:"w-box c55zyem c9wdc4s c1r8ilwd c121g7ia c1c8jemz c13c1rcz cwe8ben c3pil9t c1sw5vaj ccdmp9m",children:[c.jsxs(m,{className:"w-box c1c8jemz c3pil9t c1sw5vaj c1revvy5 c1gfldl",children:[c.jsx(A,{children:c.jsx(R,{children:c.jsx(b,{target:"_blank",href:"https://www.instagram.com/zulmareyo",className:"w-link c1qgqhj9 cy5k50n ce1wqkj cl3pvvv",children:c.jsx(q,{code:`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M16 9.32426C12.313 9.32426 9.32426 12.313 9.32426 16C9.32426 19.6868 12.313 22.6756 16 22.6756C19.6868 22.6756 22.6756 19.6868 22.6756 16C22.6756 12.313 19.6868 9.32426 16 9.32426ZM16 20.3333C13.6067 20.3333 11.6666 18.3932 11.6666 16C11.6666 13.6067 13.6067 11.6666 16 11.6666C18.3932 11.6666 20.3333 13.6067 20.3333 16C20.3333 18.3932 18.3932 20.3333 16 20.3333Z" fill="currentcolor"></path>
  <path d="M22.9422 10.6203C23.8038 10.6203 24.5023 9.92187 24.5023 9.06029C24.5023 8.19872 23.8038 7.50032 22.9422 7.50032C22.0807 7.50032 21.3822 8.19872 21.3822 9.06029C21.3822 9.92187 22.0807 10.6203 22.9422 10.6203Z" fill="currentcolor"></path>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M16 3C12.4694 3 12.0267 3.01497 10.6401 3.07823C9.25642 3.14139 8.3114 3.36112 7.48445 3.68251C6.62959 4.01473 5.90461 4.45925 5.1819 5.18195C4.45919 5.90466 4.01468 6.62964 3.68246 7.48451C3.36107 8.3114 3.14134 9.25642 3.07818 10.6401C3.01491 12.0267 3 12.4694 3 16C3 19.5306 3.01491 19.9733 3.07818 21.3599C3.14134 22.7436 3.36107 23.6886 3.68246 24.5155C4.01468 25.3704 4.45919 26.0953 5.1819 26.8181C5.90461 27.5408 6.62959 27.9853 7.48445 28.3175C8.3114 28.6389 9.25642 28.8587 10.6401 28.9218C12.0267 28.985 12.4694 29 16 29C19.5306 29 19.9733 28.985 21.3599 28.9218C22.7436 28.8587 23.6886 28.6389 24.5155 28.3175C25.3704 27.9853 26.0953 27.5408 26.8181 26.8181C27.5408 26.0953 27.9853 25.3704 28.3175 24.5155C28.6389 23.6886 28.8587 22.7436 28.9218 21.3599C28.985 19.9733 29 19.5306 29 16C29 12.4694 28.985 12.0267 28.9218 10.6401C28.8587 9.25642 28.6389 8.3114 28.3175 7.48451C27.9853 6.62964 27.5408 5.90466 26.8181 5.18195C26.0953 4.45925 25.3704 4.01473 24.5155 3.68251C23.6886 3.36112 22.7436 3.14139 21.3599 3.07823C19.9733 3.01497 19.5306 3 16 3ZM16 5.34239C19.4711 5.34239 19.8823 5.3556 21.2531 5.41814C22.5206 5.47599 23.2089 5.68777 23.667 5.86575C24.2738 6.10158 24.7069 6.38334 25.1618 6.83822C25.6167 7.29311 25.8984 7.72622 26.1342 8.33297C26.3123 8.79106 26.5241 9.4794 26.5819 10.7469C26.6444 12.1177 26.6577 12.5289 26.6577 16C26.6577 19.4711 26.6444 19.8823 26.5819 21.2531C26.5241 22.5206 26.3123 23.2089 26.1342 23.667C25.8984 24.2738 25.6167 24.7069 25.1618 25.1618C24.7069 25.6167 24.2738 25.8984 23.667 26.1342C23.2089 26.3123 22.5206 26.5241 21.2531 26.5819C19.8825 26.6444 19.4714 26.6577 16 26.6577C12.5286 26.6577 12.1175 26.6444 10.7469 26.5819C9.4794 26.5241 8.79106 26.3123 8.33297 26.1342C7.72617 25.8984 7.29311 25.6167 6.83817 25.1618C6.38329 24.7069 6.10153 24.2738 5.86575 23.667C5.68772 23.2089 5.47594 22.5206 5.41809 21.2531C5.35555 19.8823 5.34234 19.4711 5.34234 16C5.34234 12.5289 5.35555 12.1177 5.41809 10.7469C5.47594 9.4794 5.68772 8.79106 5.86575 8.33297C6.10153 7.72622 6.38329 7.29311 6.83817 6.83822C7.29311 6.38334 7.72617 6.10158 8.33297 5.86575C8.79106 5.68777 9.4794 5.47599 10.7469 5.41814C12.1177 5.3556 12.5289 5.34239 16 5.34239Z" fill="currentcolor"></path>
</svg>
`,className:"w-html-embed"})})})}),c.jsx(A,{children:c.jsx(R,{})}),c.jsx(A,{children:c.jsx(R,{children:c.jsx(b,{target:"_blank",href:"https://www.facebook.com/ZulmaReyo",className:"w-link c1qgqhj9 cy5k50n ce1wqkj cl3pvvv",children:c.jsx(q,{code:`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
  <path d="M13.0755 28H17.8395V15.9551H21.1654L21.5249 11.9101H17.8395C17.8395 11.9101 17.8395 10.382 17.8395 9.57303C17.8395 8.58427 18.0193 8.22472 18.9182 8.22472C19.6373 8.22472 21.5249 8.22472 21.5249 8.22472V4C21.5249 4 18.7384 4 18.1991 4C14.6036 4 12.9856 5.61798 12.9856 8.58427C12.9856 11.191 12.9856 11.8202 12.9856 11.8202H10.4688V15.8652H12.9856V28H13.0755Z" fill="currentcolor"></path>
</svg>`,className:"w-html-embed"})})})}),c.jsx(A,{children:c.jsx(R,{children:c.jsx(b,{target:"_blank",href:"https://www.youtube.com/@Zulma-Reyo",className:"w-link c1qgqhj9 cy5k50n ce1wqkj cl3pvvv",children:c.jsx(q,{code:`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
  <path d="M31.281 8.28904C31.9488 10.7806 31.9488 15.979 31.9488 15.979C31.9488 15.979 31.9488 21.1774 31.281 23.6687C30.9136 25.0433 29.8311 26.126 28.4565 26.4934C25.9648 27.1608 15.9743 27.1608 15.9743 27.1608C15.9743 27.1608 5.98369 27.1608 3.49191 26.4934C2.11755 26.126 1.03486 25.0433 0.667456 23.6687C0 21.1774 0 15.979 0 15.979C0 15.979 0 10.7806 0.667456 8.28904C1.03486 6.91443 2.11755 5.83198 3.49191 5.46458C5.98369 4.79688 15.9743 4.79688 15.9743 4.79688C15.9743 4.79688 25.9648 4.79688 28.4565 5.46458C29.8311 5.83198 30.9136 6.91443 31.281 8.28904ZM12.7792 20.7714L21.0795 15.979L12.7792 11.1867V20.7714Z" fill="currentcolor
"></path>
</svg>`,className:"w-html-embed"})})})})]}),c.jsxs(O,{className:"w-text ctbi92i c1ycqi1j ctuvkzm c14pf4we c1hv3ejz cwc5pnf",children:[c.jsx(b,{href:"/terms-and-conditions",className:"w-element c16gupz2 c1d38r3s cptdb8j c5bfwmr cg86m9t c1k4dzvw c179mceq c122lzqi c1rontuu c19eb01u",children:"Terms & Conditions "}),"| ",c.jsx(b,{href:"/privacy-policy",className:"w-element cg86m9t c19eb01u",children:"Privacy Policy"})," | ",c.jsx(b,{href:"/disclaimer",className:"w-element cg86m9t c19eb01u c11hxzxw c1ycqi1j c1hv3ejz cbpw6yu ctbi92i c10kborm ca24ei4 c1szdtbg coocrc9",children:"Disclaimer"})]}),c.jsx(O,{className:"w-text ctbi92i c1ycqi1j ctuvkzm c14pf4we c1hv3ejz ctbw9sp",children:"©2026 ZULMA REYO"})]})})]})})})]}),c.jsx(q,{code:`<script>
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
<\/script>`,className:"w-html-embed"})]}),Gt=e=>{const{origin:t,pathname:r,search:n}=new URL(e);return`${t}${r}${n}`},Xt=i.memo(({pageKey:e,system:t})=>c.jsx($t,{system:t},e),(e,t)=>e.pageKey===t.pageKey),Jt=({data:e})=>{const{system:t,resources:r,url:n,pageMeta:a}=e,s=Gt(n),d=i.useMemo(()=>({imageLoader:fe,assetBaseUrl:V,assetUrlsByPath:bc,resources:r,breakpoints:Zt,onError:console.error}),[r]);return c.jsxs(Re.Provider,{value:d,children:[c.jsx(wc,{serverUrl:n,children:c.jsx(Xt,{pageKey:s,system:t})}),c.jsx(yc,{url:n,pageMeta:a,siteName:sc,imageLoader:fe,assetBaseUrl:V}),c.jsx(jc,{children:a.title})]})},Qt=Object.freeze(Object.defineProperty({__proto__:null,default:Jt},Symbol.toStringTag,{value:"Module"})),er=({})=>{const e={"@context":"https://schema.org","@type":"WebSite",name:sc};return c.jsxs(c.Fragment,{children:[c.jsx("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(e,null,2)}}),c.jsx("link",{rel:"icon",href:fe({src:`${V}${Vt}`})}),Yt.map(t=>c.jsx("link",{rel:"preload",href:`${V}${t}`,as:"font",crossOrigin:"anonymous"},t)),Kt.map(t=>c.jsx("link",{rel:"preload",href:`${V}${t}`,as:"image"},t))]})},cr=Object.freeze(Object.defineProperty({__proto__:null,Head:er},Symbol.toStringTag,{value:"Module"})),or={hasServerOnlyHook:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:!0}},isClientRuntimeLoaded:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:!0}},onBeforeRenderEnv:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:null}},dataEnv:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:{server:!0}}},guardEnv:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:null}},onRenderClient:{type:"standard",definedAtData:{filePathToShowToUser:"/renderer/+onRenderClient.tsx",fileExportPathToShowToUser:[]},valueSerialized:{type:"plus-file",exportValues:zc}},Page:{type:"standard",definedAtData:{filePathToShowToUser:"/pages/index/+Page.tsx",fileExportPathToShowToUser:[]},valueSerialized:{type:"plus-file",exportValues:Qt}},Head:{type:"standard",definedAtData:{filePathToShowToUser:"/pages/index/+Head.tsx",fileExportPathToShowToUser:[]},valueSerialized:{type:"plus-file",exportValues:cr}}};export{or as configValuesSerialized};
