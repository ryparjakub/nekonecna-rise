import{Bi as e,C as t,Do as n,Eo as r,Nl as i,So as a,Zi as o,_o as s,bo as c,ca as l,ls as u,ps as d,sa as f,w as p,wo as m,xo as h,yo as ee}from"./index-B-SJem1t.js";import"./CapIcon-DUmqehcM.js";import"./PlutoniumIcon-CYPEzJhm.js";function g(e,t=u()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function _(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?g(e,t):null;if(!e)return null;try{return g(BigInt(e),t)}catch{return null}}var v=class extends a{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=_(this.hard),t=_(this.soft);if(e===null&&t===null)return n``;let r=this.compact,i=r?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,a=r?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,o=r?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return n`
      <div class="${i}">
        ${e===null?``:n`<div
                class="flex items-center gap-1.5"
                title=${d(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${r?12:16}></plutonium-icon>
                <span class="${a}">${e}</span>
              </div>`}
        ${t===null?``:n`<div
                class="flex items-center gap-1.5"
                title=${d(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${r?14:20}
                  style=${r?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${o}">${t}</span>
              </div>`}
      </div>
    `}};s([c({attribute:!1})],v.prototype,`hard`,void 0),s([c({attribute:!1})],v.prototype,`soft`,void 0),s([c({type:Boolean})],v.prototype,`compact`,void 0),v=s([h(`currency-display`)],v);function y(t){let n=t.cosmetic;return n===null?t.type===`crown`||t.type===`flag`?d(`common.none`):d(`territory_patterns.pattern.default`):t.type===`flag`&&t.key===`country:xx`?d(`common.none`):t.type===`pattern`||t.type===`skin`?e(`territory_patterns.pattern`,n.name):t.type===`pack`||t.type===`cosmeticPack`?(n.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):t.type===`subscription`?e(`subscriptions`,n.name):t.type===`effect`?e(`effects`,n.name):t.type===`crown`?e(`crowns`,n.name):l(t.type)?f(t.type,n):e(`flags`,n.name)}function te(t){let n=y(t),r=t.colorPalette;return r===null||t.cosmetic===null?n:d(`inventory.selected_cosmetic_variant`,{name:n,variant:e(`territory_patterns.color_palette`,r.name)})}function ne(e){switch(e.type){case`pattern`:case`skin`:return d(`cosmetics.type_skin`);case`flag`:return d(`cosmetics.type_flag`);case`crown`:return d(`cosmetics.type_crown`);case`effect`:return d(`cosmetics.type_effect`,{type:d(`effects.type.${e.effectType}`)});default:return``}}function b(e){return e.cosmetic?.rarity??`common`}function re(e){switch(b(e)){case`uncommon`:return d(`cosmetics.uncommon`);case`rare`:return d(`cosmetics.rare`);case`epic`:return d(`cosmetics.epic`);case`legendary`:return d(`cosmetics.legendary`);case`oneofone`:return d(`cosmetics.oneofone`);default:return d(`cosmetics.common`)}}var x={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function ie(e){return x[b(e)]??x.common}function ae(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var S=p(`#4ade80`),C=S.toHex(),w=S.darken(.125).toHex(),oe=`#4785b5`,T=`#bedc8a`,se=.588,E=.588,D=`#ffffff`,ce=M(C,.65),le=M(C,.1),O=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],ue=O.map((e,t)=>N(e,O[(t+2)%4])),de=1.2,fe=.8,pe=6,me=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,he=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],ge=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],_e=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ve=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],ye=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],k=1,A=2,j=5;function M(e,t){let n=p(e).toHsv();return p({h:n.h,s:n.s,v:n.v*t}).toHex()}function N(e,t,n=.5){let r=p(e).toRgb(),i=p(t).toRgb();return p({r:r.r+(i.r-r.r)*n,g:r.g+(i.g-r.g)*n,b:r.b+(i.b-r.b)*n}).toHex()}function P(e){return e.filter(e=>p(e).isValid()).map(e=>p(e).toHex())}var F=e=>({fill:e,anim:m});function I(e,t,n,i){let a=n.length;if(a===1||t.type===`spiral`)return{paint:F(n[0]),defs:m};if(t.type===`transition`){let e=t.frequency>0?r`<animate
            attributeName="fill"
            values=${[...n,n[0]].join(`;`)}
            dur="${a/t.frequency}s"
            repeatCount="indefinite"
          ></animate>`:m;return{paint:{fill:n[0],anim:e},defs:m}}let o=Math.max(t.colorSize,.001)*a,[s,c,l,u]=i.space===`world`?[0,0,o/2,o/2]:[i.x,i.y,i.size,i.size],d=t.movementSpeed,f=d===0?m:r`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(d)*l} ${Math.sign(d)*u}"
          dur="${Math.min(Math.max(o/Math.abs(d),fe),pe)}s"
          repeatCount="indefinite"
        ></animateTransform>`,p=r`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${s}
    y1=${c}
    x2=${s+l}
    y2=${c+u}
  >
    ${n.map((e,t)=>r`<stop offset=${t/a} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${n[0]}></stop>
    ${f}
  </linearGradient>`;return{paint:F(`url(#${e})`),defs:p}}function be(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function L(e,t,n,i){let a=t-Math.floor(e[0].length/2),o=n-Math.floor(e.length/2);return r`<g shape-rendering="crispEdges">
    ${Object.keys(i).map(t=>{let n=i[t];return r`<path d=${be(e,t,a,o)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function R(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function z(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===k?s||=o===0||o===2:e===A?s||=a===0||a===2:e===j&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function xe(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function B(e,t,r){return n`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${r}
  </svg>`}var V=e=>r`<rect width=${e} height=${e} fill=${oe}></rect>`,H=e=>r`<rect width=${e} height=${e} fill=${T}></rect>
    <rect width=${e} height=${e} fill=${C} fill-opacity=${se}></rect>`;function Se(e,t,n){let i=[[1,21],[7,16],[12,13],[18,8]],{paint:a,defs:o}=n.length>0?I(e,t,n,{space:`world`}):{paint:F(C),defs:m};return B(24,o,r`${V(24)}
      <path data-trail d=${R(i)} fill=${a.fill} opacity=${E} shape-rendering="crispEdges">
        ${a.anim}
      </path>
      ${L(he,18,8,{L:F(C),D:F(w)})}`)}function Ce(e,t,n){let{paint:i,defs:a}=n.length>0?I(e,t,n,{space:`world`}):{paint:F(C),defs:m},o=m;if(t.type===`spiral`&&n.length>0){let e=Math.min(Math.max(Math.round(t.strands),1),8),i=Math.min(Math.max(t.radius,1),8),a=t.rotationSpeed>0?2*Math.PI/t.rotationSpeed:0;o=r`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(t,o)=>{let s=xe(0,17,12.5,i,10,8,o*2*Math.PI/e),c=n[o%n.length],l=-o*a/e,u=e=>a>0?r`<animate attributeName="opacity" values=${e} dur="${a}s" begin="${l}s" repeatCount="indefinite"></animate>`:m;return r`<g data-strand>
          ${u(`1;0.35;1`)}
          <path d=${s} stroke=${c} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${s} stroke=${c} stroke-width="0.9"></path>
          <path d=${s} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${u(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let s=e=>({fill:e[0],anim:r`<animate attributeName="fill" values=${e.join(`;`)} dur="${de}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return B(24,a,r`${V(24)}
      <path data-trail d=${R([[0,12],[17,12]])} fill=${i.fill} opacity=${E} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${o}
      ${L(ye,17,12,{L:s(O),M:s(ue)})}`)}function we(e,t,n){let{paint:i,defs:a}=n.length>0?I(e,t,n,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:F(ce),defs:m},o=.59;return B(1,r`${a}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,r`${H(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${le}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${i.fill}>${i.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${(1-o)/2} ${(1-o)/2}) scale(${o/24})"
        >
          <path data-glyph d=${me} fill="#fff"></path>
        </g>
      </g>`)}function Te(e,t,n){let{paint:i,defs:a}=n.length>0?I(e,t,n,{space:`icon`,x:2,y:2,size:11}):{paint:F(C),defs:m};return B(15,a,r`${V(15)}
      ${L(ge,7,7,{L:i,D:F(w)})}`)}function Ee(e,t,n){let i=n.length>0?I(e,t,n,{space:`world`}):{paint:F(C),defs:m},a=n.length>0?I(`${e}-dark`,t,n.map(e=>De(e,.6)),{space:`world`}):{paint:F(w),defs:m},o=``;for(let e=0;e<24;e++)o+=z(A,e,11);return B(24,r`${i.defs}${a.defs}`,r`${H(24)}
      <path data-rails d=${o} fill=${D}></path>
      ${[13,15,17].map(e=>L(ve,e,11,{L:i.paint,D:a.paint}))}
      ${L(_e,19,11,{D:a.paint})}`)}function De(e,t){let n=p(e).toRgb();return p({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Oe(e,t,n){let{paint:i,defs:a}=n.length>0?I(e,t,n,{space:`world`}):{paint:F(D),defs:m},o=``;for(let e=0;e<15;e++)o+=z(A,e,8);o+=z(j,15,8);for(let e=9;e<24;e++)o+=z(k,15,e);return B(24,a,r`${H(24)}
      <path data-rails d=${o} fill=${i.fill}>${i.anim}</path>`)}var ke=0,U=class extends a{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return n``;let t=P(e.attributes.colors),r;switch(e.effectType){case`transportShipTrail`:r=Se(this.uid,e.attributes,t);break;case`nukeTrail`:r=Ce(this.uid,e.attributes,t);break;case`structures`:r=we(this.uid,e.attributes,t);break;case`warship`:r=Te(this.uid,e.attributes,t);break;case`train`:r=Ee(this.uid,e.attributes,t);break;case`railroad`:r=Oe(this.uid,e.attributes,t);break}return n`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${r}
    </div>`}};s([c({attribute:!1})],U.prototype,`effect`,void 0),U=s([h(`effect-scene`)],U);var W=`#9919ff`,G=class extends a{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return n`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};s([c({attribute:!1})],G.prototype,`explosion`,void 0),G=s([h(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends a{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return n`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let r=K(t)*2*Math.PI,i=Math.sqrt(K(t+101))*42;return n`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(r)*i}%;top:${50+Math.sin(r)*i}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};s([c({attribute:!1})],q.prototype,`explosion`,void 0),q=s([h(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends a{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return n`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():m}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(l(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic;return t(e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():n`<img
        src=${e.url}
        alt=${y(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():i(e)?e.attributes.type===`sparkles`?n`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:n`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:n`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():n`<img
        src=${e.url}
        alt=${y(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,t=e.currency===`hard`,r=t?n`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:n`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,i=t?`text-green-400`:`text-amber-700`,a=t?`cosmetics.hard`:`cosmetics.soft`;return n`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${r}
        <span class="text-lg font-black leading-none ${i}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${d(a)}</span
        >
        ${e.product?.price&&!o()?n`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:m}
        ${e.bonusAmount>0?n`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${d(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:m}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,t=this.size===`detail`,r=t?36:24,i=t?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,a=t?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,o=`self-start text-left ${t?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,s=!e.requiresSteamLicence;return n`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${t?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${a}
              >${d(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${a}
              >${d(`cosmetics.per_day`)}</span
            >
          </div>
          ${s?n`<span
                  data-subscription-perk="verified_name"
                  class=${o}
                  ><span class="text-green-400">✓</span> ${d(`cosmetics.verified_name`)}</span
                >`:m}
          ${s&&e.canCreatePublicLobbies?n`<span
                  data-subscription-perk="public_lobbies"
                  class=${o}
                  ><span class="text-green-400">✓</span> ${d(`cosmetics.public_lobbies`)}</span
                >`:m}
        </div>
      </div>`}return n`<img
      src=${this.resolved.cosmetic.url}
      alt=${y(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){return e===`cardBackground`?n`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`:n`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${f(e,t)}
    </div>`}renderPackPreview(e){let t=e.slice(0,4),r=e.length-t.length;return n`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${t.map(e=>n`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${r>0?n`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${d(`cosmetics.pack_more_items`,{count:r})}</span
            >`:m}
    </div>`}renderDefaultPreview(){return n`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${d(`territory_patterns.pattern.default`)}
    </div>`}};s([c({attribute:!1})],$.prototype,`resolved`,void 0),s([c({type:String})],$.prototype,`size`,void 0),s([ee()],$.prototype,`near`,void 0),$=s([h(`cosmetic-preview`)],$);export{b as a,te as c,y as i,ne as l,Q as n,ie as o,ae as r,re as s,Ae as t,_ as u};