import{Bl as e,C as t,Do as n,Eo as r,No as i,Oo as a,Po as o,bs as s,gs as c,ha as l,ia as u,jo as d,ko as f,ma as p,qi as m,w as h,wo as g}from"./index-BxJKHqB3.js";import"./CapIcon-CGOOh-NL.js";import"./PlutoniumIcon-CF6btv3i.js";function _(e,t=c()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function v(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?_(e,t):null;if(!e)return null;try{return _(BigInt(e),t)}catch{return null}}var y=class extends f{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=v(this.hard),t=v(this.soft);if(e===null&&t===null)return o``;let n=this.compact,r=n?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,i=n?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,a=n?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return o`
      <div class="${r}">
        ${e===null?``:o`<div
                class="flex items-center gap-1.5"
                title=${s(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${n?12:16}></plutonium-icon>
                <span class="${i}">${e}</span>
              </div>`}
        ${t===null?``:o`<div
                class="flex items-center gap-1.5"
                title=${s(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${n?14:20}
                  style=${n?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${a}">${t}</span>
              </div>`}
      </div>
    `}};g([n({attribute:!1})],y.prototype,`hard`,void 0),g([n({attribute:!1})],y.prototype,`soft`,void 0),g([n({type:Boolean})],y.prototype,`compact`,void 0),y=g([a(`currency-display`)],y);function b(e){let t=e.cosmetic;return t===null?e.type===`crown`||e.type===`flag`?s(`common.none`):s(`territory_patterns.pattern.default`):e.type===`flag`&&e.key===`country:xx`?s(`common.none`):e.type===`pattern`||e.type===`skin`?m(`territory_patterns.pattern`,t.name):e.type===`pack`||e.type===`cosmeticPack`?(t.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):e.type===`subscription`?m(`subscriptions`,t.name):e.type===`effect`?m(`effects`,t.name):e.type===`crown`?m(`crowns`,t.name):l(e.type)?p(e.type,t):m(`flags`,t.name)}function ee(e){let t=b(e),n=e.colorPalette;return n===null||e.cosmetic===null?t:s(`inventory.selected_cosmetic_variant`,{name:t,variant:m(`territory_patterns.color_palette`,n.name)})}function te(e){switch(e.type){case`pattern`:case`skin`:return s(`cosmetics.type_skin`);case`flag`:return s(`cosmetics.type_flag`);case`crown`:return s(`cosmetics.type_crown`);case`effect`:return s(`cosmetics.type_effect`,{type:s(`effects.type.${e.effectType}`)});default:return``}}function x(e){return e.cosmetic?.rarity??`common`}function ne(e){switch(x(e)){case`uncommon`:return s(`cosmetics.uncommon`);case`rare`:return s(`cosmetics.rare`);case`epic`:return s(`cosmetics.epic`);case`legendary`:return s(`cosmetics.legendary`);case`oneofone`:return s(`cosmetics.oneofone`);default:return s(`cosmetics.common`)}}var S={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function re(e){return S[x(e)]??S.common}function ie(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var C=h(`#4ade80`),w=C.toHex(),T=C.darken(.125).toHex(),ae=`#4785b5`,oe=`#bedc8a`,se=.588,E=.588,D=`#ffffff`,ce=M(w,.65),le=M(w,.1),O=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],ue=O.map((e,t)=>N(e,O[(t+2)%4])),de=1.2,fe=.8,pe=6,me=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,he=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],ge=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],_e=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ve=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],ye=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],k=1,A=2,j=5;function M(e,t){let n=h(e).toHsv();return h({h:n.h,s:n.s,v:n.v*t}).toHex()}function N(e,t,n=.5){let r=h(e).toRgb(),i=h(t).toRgb();return h({r:r.r+(i.r-r.r)*n,g:r.g+(i.g-r.g)*n,b:r.b+(i.b-r.b)*n}).toHex()}function be(e){return e.filter(e=>h(e).isValid()).map(e=>h(e).toHex())}var P=e=>({fill:e,anim:d});function F(e,t,n,r){let a=n.length;if(a===1||t.type===`spiral`)return{paint:P(n[0]),defs:d};if(t.type===`transition`){let e=t.frequency>0?i`<animate
            attributeName="fill"
            values=${[...n,n[0]].join(`;`)}
            dur="${a/t.frequency}s"
            repeatCount="indefinite"
          ></animate>`:d;return{paint:{fill:n[0],anim:e},defs:d}}let o=Math.max(t.colorSize,.001)*a,[s,c,l,u]=r.space===`world`?[0,0,o/2,o/2]:[r.x,r.y,r.size,r.size],f=t.movementSpeed,p=f===0?d:i`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(f)*l} ${Math.sign(f)*u}"
          dur="${Math.min(Math.max(o/Math.abs(f),fe),pe)}s"
          repeatCount="indefinite"
        ></animateTransform>`,m=i`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${s}
    y1=${c}
    x2=${s+l}
    y2=${c+u}
  >
    ${n.map((e,t)=>i`<stop offset=${t/a} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${n[0]}></stop>
    ${p}
  </linearGradient>`;return{paint:P(`url(#${e})`),defs:m}}function xe(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function I(e,t,n,r){let a=t-Math.floor(e[0].length/2),o=n-Math.floor(e.length/2);return i`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return i`<path d=${xe(e,t,a,o)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function L(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function R(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===k?s||=o===0||o===2:e===A?s||=a===0||a===2:e===j&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function Se(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function z(e,t,n){return o`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var B=e=>i`<rect width=${e} height=${e} fill=${ae}></rect>`,V=e=>i`<rect width=${e} height=${e} fill=${oe}></rect>
    <rect width=${e} height=${e} fill=${w} fill-opacity=${se}></rect>`;function Ce(e,t,n){let r=[[1,21],[7,16],[12,13],[18,8]],{paint:a,defs:o}=n.length>0?F(e,t,n,{space:`world`}):{paint:P(w),defs:d};return z(24,o,i`${B(24)}
      <path data-trail d=${L(r)} fill=${a.fill} opacity=${E} shape-rendering="crispEdges">
        ${a.anim}
      </path>
      ${I(he,18,8,{L:P(w),D:P(T)})}`)}function we(e,t,n){let{paint:r,defs:a}=n.length>0?F(e,t,n,{space:`world`}):{paint:P(w),defs:d},o=d;if(t.type===`spiral`&&n.length>0){let e=Math.min(Math.max(Math.round(t.strands),1),8),r=Math.min(Math.max(t.radius,1),8),a=t.rotationSpeed>0?2*Math.PI/t.rotationSpeed:0;o=i`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(t,o)=>{let s=Se(0,17,12.5,r,10,8,o*2*Math.PI/e),c=n[o%n.length],l=-o*a/e,u=e=>a>0?i`<animate attributeName="opacity" values=${e} dur="${a}s" begin="${l}s" repeatCount="indefinite"></animate>`:d;return i`<g data-strand>
          ${u(`1;0.35;1`)}
          <path d=${s} stroke=${c} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${s} stroke=${c} stroke-width="0.9"></path>
          <path d=${s} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${u(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let s=e=>({fill:e[0],anim:i`<animate attributeName="fill" values=${e.join(`;`)} dur="${de}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return z(24,a,i`${B(24)}
      <path data-trail d=${L([[0,12],[17,12]])} fill=${r.fill} opacity=${E} shape-rendering="crispEdges">
        ${r.anim}
      </path>
      ${o}
      ${I(ye,17,12,{L:s(O),M:s(ue)})}`)}function Te(e,t,n){let{paint:r,defs:a}=n.length>0?F(e,t,n,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:P(ce),defs:d},o=.59;return z(1,i`${a}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,i`${V(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${le}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${r.fill}>${r.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${(1-o)/2} ${(1-o)/2}) scale(${o/24})"
        >
          <path data-glyph d=${me} fill="#fff"></path>
        </g>
      </g>`)}function H(e,t,n){let{paint:r,defs:a}=n.length>0?F(e,t,n,{space:`icon`,x:2,y:2,size:11}):{paint:P(w),defs:d};return z(15,a,i`${B(15)}
      ${I(ge,7,7,{L:r,D:P(T)})}`)}function Ee(e,t,n){let r=n.length>0?F(e,t,n,{space:`world`}):{paint:P(w),defs:d},a=n.length>0?F(`${e}-dark`,t,n.map(e=>De(e,.6)),{space:`world`}):{paint:P(T),defs:d},o=``;for(let e=0;e<24;e++)o+=R(A,e,11);return z(24,i`${r.defs}${a.defs}`,i`${V(24)}
      <path data-rails d=${o} fill=${D}></path>
      ${[13,15,17].map(e=>I(ve,e,11,{L:r.paint,D:a.paint}))}
      ${I(_e,19,11,{D:a.paint})}`)}function De(e,t){let n=h(e).toRgb();return h({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Oe(e,t,n){let{paint:r,defs:a}=n.length>0?F(e,t,n,{space:`world`}):{paint:P(D),defs:d},o=``;for(let e=0;e<15;e++)o+=R(A,e,8);o+=R(j,15,8);for(let e=9;e<24;e++)o+=R(k,15,e);return z(24,a,i`${V(24)}
      <path data-rails d=${o} fill=${r.fill}>${r.anim}</path>`)}var ke=0,U=class extends f{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return o``;let t=be(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=Ce(this.uid,e.attributes,t);break;case`nukeTrail`:n=we(this.uid,e.attributes,t);break;case`structures`:n=Te(this.uid,e.attributes,t);break;case`warship`:n=H(this.uid,e.attributes,t);break;case`train`:n=Ee(this.uid,e.attributes,t);break;case`railroad`:n=Oe(this.uid,e.attributes,t);break}return o`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};g([n({attribute:!1})],U.prototype,`effect`,void 0),U=g([a(`effect-scene`)],U);var W=`#9919ff`,G=class extends f{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return o`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};g([n({attribute:!1})],G.prototype,`explosion`,void 0),G=g([a(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends f{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return o`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,r=Math.sqrt(K(t+101))*42;return o`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(n)*r}%;top:${50+Math.sin(n)*r}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};g([n({attribute:!1})],q.prototype,`explosion`,void 0),q=g([a(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends f{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return o`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():d}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(l(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic;return t(e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():o`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let t=this.resolved.cosmetic;return t===null?this.renderDefaultPreview():e(t)?t.attributes.type===`sparkles`?o`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${t.attributes}
          ></sparkles-swatch>`:o`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${t.attributes}
        ></shockwave-swatch>`:o`<effect-scene
        class="block w-full h-full"
        .effect=${t}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():o`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,t=e.currency===`hard`,n=t?o`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:o`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,r=t?`text-green-400`:`text-amber-700`,i=t?`cosmetics.hard`:`cosmetics.soft`;return o`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${n}
        <span class="text-lg font-black leading-none ${r}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${s(i)}</span
        >
        ${e.product?.price&&!u()?o`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:d}
        ${e.bonusAmount>0?o`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${s(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:d}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,t=this.size===`detail`,n=t?36:24,r=t?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,i=t?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,a=`self-start text-left ${t?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,c=!e.requiresSteamLicence;return o`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${t?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${n}></plutonium-icon>
            <span class=${r}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${i}
              >${s(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${n}></plutonium-icon>
            <span class=${r}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${i}
              >${s(`cosmetics.per_day`)}</span
            >
          </div>
          ${c?o`<span
                  data-subscription-perk="verified_name"
                  class=${a}
                  ><span class="text-green-400">✓</span> ${s(`cosmetics.verified_name`)}</span
                >`:d}
          ${c&&e.canCreatePublicLobbies?o`<span
                  data-subscription-perk="public_lobbies"
                  class=${a}
                  ><span class="text-green-400">✓</span> ${s(`cosmetics.public_lobbies`)}</span
                >`:d}
        </div>
      </div>`}return o`<img
      src=${this.resolved.cosmetic.url}
      alt=${b(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){return e===`cardBackground`?o`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`:o`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${p(e,t)}
    </div>`}renderPackPreview(e){let t=e.slice(0,4),n=e.length-t.length;return o`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${t.map(e=>o`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${n>0?o`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${s(`cosmetics.pack_more_items`,{count:n})}</span
            >`:d}
    </div>`}renderDefaultPreview(){return o`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${s(`territory_patterns.pattern.default`)}
    </div>`}};g([n({attribute:!1})],$.prototype,`resolved`,void 0),g([n({type:String})],$.prototype,`size`,void 0),g([r()],$.prototype,`near`,void 0),$=g([a(`cosmetic-preview`)],$);export{x as a,ee as c,b as i,te as l,Q as n,re as o,ie as r,ne as s,Ae as t,v as u};