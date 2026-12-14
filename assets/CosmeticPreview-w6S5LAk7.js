import{Ao as e,C as t,Co as n,Do as r,Eo as i,Ki as a,Mo as o,No as s,Oo as c,To as l,hs as u,ma as d,pa as f,ra as p,w as m,ys as h,zl as ee}from"./index-DWDyjfBm.js";import"./CapIcon-DhrAoU_b.js";import"./PlutoniumIcon-B_k7qIxO.js";function g(e,t=u()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function _(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?g(e,t):null;if(!e)return null;try{return g(BigInt(e),t)}catch{return null}}var v=class extends c{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=_(this.hard),t=_(this.soft);if(e===null&&t===null)return s``;let n=this.compact,r=n?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,i=n?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,a=n?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return s`
      <div class="${r}">
        ${e===null?``:s`<div
                class="flex items-center gap-1.5"
                title=${h(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${n?12:16}></plutonium-icon>
                <span class="${i}">${e}</span>
              </div>`}
        ${t===null?``:s`<div
                class="flex items-center gap-1.5"
                title=${h(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${n?14:20}
                  style=${n?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${a}">${t}</span>
              </div>`}
      </div>
    `}};n([i({attribute:!1})],v.prototype,`hard`,void 0),n([i({attribute:!1})],v.prototype,`soft`,void 0),n([i({type:Boolean})],v.prototype,`compact`,void 0),v=n([r(`currency-display`)],v);function y(e){let t=e.cosmetic;return t===null?e.type===`crown`||e.type===`flag`?h(`common.none`):h(`territory_patterns.pattern.default`):e.type===`flag`&&e.key===`country:xx`?h(`common.none`):e.type===`pattern`||e.type===`skin`?a(`territory_patterns.pattern`,t.name):e.type===`pack`||e.type===`cosmeticPack`?(t.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):e.type===`subscription`?a(`subscriptions`,t.name):e.type===`effect`?a(`effects`,t.name):e.type===`crown`?a(`crowns`,t.name):d(e.type)?f(e.type,t):a(`flags`,t.name)}function te(e){let t=y(e),n=e.colorPalette;return n===null||e.cosmetic===null?t:h(`inventory.selected_cosmetic_variant`,{name:t,variant:a(`territory_patterns.color_palette`,n.name)})}function ne(e){switch(e.type){case`pattern`:case`skin`:return h(`cosmetics.type_skin`);case`flag`:return h(`cosmetics.type_flag`);case`crown`:return h(`cosmetics.type_crown`);case`effect`:return h(`cosmetics.type_effect`,{type:h(`effects.type.${e.effectType}`)});default:return``}}function b(e){return e.cosmetic?.rarity??`common`}function re(e){switch(b(e)){case`uncommon`:return h(`cosmetics.uncommon`);case`rare`:return h(`cosmetics.rare`);case`epic`:return h(`cosmetics.epic`);case`legendary`:return h(`cosmetics.legendary`);case`oneofone`:return h(`cosmetics.oneofone`);default:return h(`cosmetics.common`)}}var x={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function ie(e){return x[b(e)]??x.common}function ae(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var S=m(`#4ade80`),C=S.toHex(),w=S.darken(.125).toHex(),oe=`#4785b5`,se=`#bedc8a`,ce=.588,T=.588,E=`#ffffff`,le=j(C,.65),ue=j(C,.1),D=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],de=D.map((e,t)=>M(e,D[(t+2)%4])),fe=1.2,pe=.8,me=6,he=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,ge=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],_e=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],ve=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ye=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],be=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],O=1,k=2,A=5;function j(e,t){let n=m(e).toHsv();return m({h:n.h,s:n.s,v:n.v*t}).toHex()}function M(e,t,n=.5){let r=m(e).toRgb(),i=m(t).toRgb();return m({r:r.r+(i.r-r.r)*n,g:r.g+(i.g-r.g)*n,b:r.b+(i.b-r.b)*n}).toHex()}function N(e){return e.filter(e=>m(e).isValid()).map(e=>m(e).toHex())}var P=t=>({fill:t,anim:e});function F(t,n,r,i){let a=r.length;if(a===1||n.type===`spiral`)return{paint:P(r[0]),defs:e};if(n.type===`transition`){let t=n.frequency>0?o`<animate
            attributeName="fill"
            values=${[...r,r[0]].join(`;`)}
            dur="${a/n.frequency}s"
            repeatCount="indefinite"
          ></animate>`:e;return{paint:{fill:r[0],anim:t},defs:e}}let s=Math.max(n.colorSize,.001)*a,[c,l,u,d]=i.space===`world`?[0,0,s/2,s/2]:[i.x,i.y,i.size,i.size],f=n.movementSpeed,p=f===0?e:o`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(f)*u} ${Math.sign(f)*d}"
          dur="${Math.min(Math.max(s/Math.abs(f),pe),me)}s"
          repeatCount="indefinite"
        ></animateTransform>`,m=o`<linearGradient
    id=${t}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${c}
    y1=${l}
    x2=${c+u}
    y2=${l+d}
  >
    ${r.map((e,t)=>o`<stop offset=${t/a} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${r[0]}></stop>
    ${p}
  </linearGradient>`;return{paint:P(`url(#${t})`),defs:m}}function xe(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function I(e,t,n,r){let i=t-Math.floor(e[0].length/2),a=n-Math.floor(e.length/2);return o`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return o`<path d=${xe(e,t,i,a)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function L(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function R(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===O?s||=o===0||o===2:e===k?s||=a===0||a===2:e===A&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function Se(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function z(e,t,n){return s`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var B=e=>o`<rect width=${e} height=${e} fill=${oe}></rect>`,V=e=>o`<rect width=${e} height=${e} fill=${se}></rect>
    <rect width=${e} height=${e} fill=${C} fill-opacity=${ce}></rect>`;function Ce(t,n,r){let i=[[1,21],[7,16],[12,13],[18,8]],{paint:a,defs:s}=r.length>0?F(t,n,r,{space:`world`}):{paint:P(C),defs:e};return z(24,s,o`${B(24)}
      <path data-trail d=${L(i)} fill=${a.fill} opacity=${T} shape-rendering="crispEdges">
        ${a.anim}
      </path>
      ${I(ge,18,8,{L:P(C),D:P(w)})}`)}function we(t,n,r){let{paint:i,defs:a}=r.length>0?F(t,n,r,{space:`world`}):{paint:P(C),defs:e},s=e;if(n.type===`spiral`&&r.length>0){let t=Math.min(Math.max(Math.round(n.strands),1),8),i=Math.min(Math.max(n.radius,1),8),a=n.rotationSpeed>0?2*Math.PI/n.rotationSpeed:0;s=o`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:t},(n,s)=>{let c=Se(0,17,12.5,i,10,8,s*2*Math.PI/t),l=r[s%r.length],u=-s*a/t,d=t=>a>0?o`<animate attributeName="opacity" values=${t} dur="${a}s" begin="${u}s" repeatCount="indefinite"></animate>`:e;return o`<g data-strand>
          ${d(`1;0.35;1`)}
          <path d=${c} stroke=${l} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${c} stroke=${l} stroke-width="0.9"></path>
          <path d=${c} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${d(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let c=e=>({fill:e[0],anim:o`<animate attributeName="fill" values=${e.join(`;`)} dur="${fe}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return z(24,a,o`${B(24)}
      <path data-trail d=${L([[0,12],[17,12]])} fill=${i.fill} opacity=${T} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${s}
      ${I(be,17,12,{L:c(D),M:c(de)})}`)}function H(t,n,r){let{paint:i,defs:a}=r.length>0?F(t,n,r,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:P(le),defs:e},s=.59;return z(1,o`${a}
      <clipPath id="${t}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,o`${V(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${ue}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${i.fill}>${i.anim}</circle>
      <g clip-path="url(#${t}-fill)">
        <g
          transform="translate(${(1-s)/2} ${(1-s)/2}) scale(${s/24})"
        >
          <path data-glyph d=${he} fill="#fff"></path>
        </g>
      </g>`)}function Te(t,n,r){let{paint:i,defs:a}=r.length>0?F(t,n,r,{space:`icon`,x:2,y:2,size:11}):{paint:P(C),defs:e};return z(15,a,o`${B(15)}
      ${I(_e,7,7,{L:i,D:P(w)})}`)}function Ee(t,n,r){let i=r.length>0?F(t,n,r,{space:`world`}):{paint:P(C),defs:e},a=r.length>0?F(`${t}-dark`,n,r.map(e=>De(e,.6)),{space:`world`}):{paint:P(w),defs:e},s=``;for(let e=0;e<24;e++)s+=R(k,e,11);return z(24,o`${i.defs}${a.defs}`,o`${V(24)}
      <path data-rails d=${s} fill=${E}></path>
      ${[13,15,17].map(e=>I(ye,e,11,{L:i.paint,D:a.paint}))}
      ${I(ve,19,11,{D:a.paint})}`)}function De(e,t){let n=m(e).toRgb();return m({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Oe(t,n,r){let{paint:i,defs:a}=r.length>0?F(t,n,r,{space:`world`}):{paint:P(E),defs:e},s=``;for(let e=0;e<15;e++)s+=R(k,e,8);s+=R(A,15,8);for(let e=9;e<24;e++)s+=R(O,15,e);return z(24,a,o`${V(24)}
      <path data-rails d=${s} fill=${i.fill}>${i.anim}</path>`)}var ke=0,U=class extends c{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return s``;let t=N(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=Ce(this.uid,e.attributes,t);break;case`nukeTrail`:n=we(this.uid,e.attributes,t);break;case`structures`:n=H(this.uid,e.attributes,t);break;case`warship`:n=Te(this.uid,e.attributes,t);break;case`train`:n=Ee(this.uid,e.attributes,t);break;case`railroad`:n=Oe(this.uid,e.attributes,t);break}return s`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};n([i({attribute:!1})],U.prototype,`effect`,void 0),U=n([r(`effect-scene`)],U);var W=`#9919ff`,G=class extends c{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return s`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};n([i({attribute:!1})],G.prototype,`explosion`,void 0),G=n([r(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends c{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return s`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,r=Math.sqrt(K(t+101))*42;return s`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(n)*r}%;top:${50+Math.sin(n)*r}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};n([i({attribute:!1})],q.prototype,`explosion`,void 0),q=n([r(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends c{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return s`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():e}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(d(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic;return t(e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():s`<img
        src=${e.url}
        alt=${y(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():ee(e)?e.attributes.type===`sparkles`?s`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:s`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:s`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():s`<img
        src=${e.url}
        alt=${y(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let t=this.resolved.cosmetic,n=t.currency===`hard`,r=n?s`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:s`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,i=n?`text-green-400`:`text-amber-700`,a=n?`cosmetics.hard`:`cosmetics.soft`;return s`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${r}
        <span class="text-lg font-black leading-none ${i}"
          >${t.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${h(a)}</span
        >
        ${t.product?.price&&!p()?s`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${t.product.price}</span
              >`:e}
        ${t.bonusAmount>0?s`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${h(`cosmetics.free`,{numFree:t.bonusAmount.toLocaleString()})}
              </div>`:e}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let t=this.resolved.cosmetic,n=this.size===`detail`,r=n?36:24,i=n?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,a=n?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,o=`self-start text-left ${n?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,c=!t.requiresSteamLicence;return s`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${n?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${t.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${a}
              >${h(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${t.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${a}
              >${h(`cosmetics.per_day`)}</span
            >
          </div>
          ${c?s`<span
                  data-subscription-perk="verified_name"
                  class=${o}
                  ><span class="text-green-400">✓</span> ${h(`cosmetics.verified_name`)}</span
                >`:e}
          ${c&&t.canCreatePublicLobbies?s`<span
                  data-subscription-perk="public_lobbies"
                  class=${o}
                  ><span class="text-green-400">✓</span> ${h(`cosmetics.public_lobbies`)}</span
                >`:e}
        </div>
      </div>`}return s`<img
      src=${this.resolved.cosmetic.url}
      alt=${y(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){return e===`cardBackground`?s`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`:s`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${f(e,t)}
    </div>`}renderPackPreview(t){let n=t.slice(0,4),r=t.length-n.length;return s`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${n.map(e=>s`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${r>0?s`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${h(`cosmetics.pack_more_items`,{count:r})}</span
            >`:e}
    </div>`}renderDefaultPreview(){return s`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${h(`territory_patterns.pattern.default`)}
    </div>`}};n([i({attribute:!1})],$.prototype,`resolved`,void 0),n([i({type:String})],$.prototype,`size`,void 0),n([l()],$.prototype,`near`,void 0),$=n([r(`cosmetic-preview`)],$);export{b as a,te as c,y as i,ne as l,Q as n,ie as o,ae as r,re as s,Ae as t,_ as u};