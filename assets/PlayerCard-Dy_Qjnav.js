import{Ao as e,Co as t,D as n,Do as r,Eo as i,Gl as a,K as o,No as s,O as c,Oo as l,To as u,V as ee,Wl as d,er as f,tr as te,ya as p,ys as m}from"./index-DWDyjfBm.js";var ne=2*Math.PI;function h(e){return e-Math.floor(e)}function g(e,t){let n=t.period??d.period,r=t.min??d.min,i=t.max??d.max,a=t.strength??d.strength;return(r+(i-r)*(.5-.5*Math.cos(ne*e/n)))*a}var _=.18;function v(e,t){let n=Math.max(-80,Math.min(80,t.angle??d.angle)),r=Math.abs(n)*Math.PI/180,i=_/2*(1/Math.cos(r)-1),a=.5*Math.tan(r),o=h(e/(t.period??d.period)),s=-.21-i;return{centreW:s+o*(1.3900000000000001+i-s),centreH:-a+o*2*a,lengthW:1+_*Math.tan(r),lengthH:1/Math.cos(r),angle:n}}function re(e,t){return h(e/(t.period??d.driftPeriod))}var y={low:[4,8],medium:[2,4],high:[1,2]},b=.06,x=.12,S=.08,C=.2,w=3;function ie(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);let n=t>>>0;return()=>{n=n+1831565813>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ae(e,t,n){let r=ie(e),i=(e,t)=>e+(t-e)*r(),[a,o]=y[t],s=[],c=0;for(;;){c+=i(a,o);let e=1+Math.floor(r()*3),t=c;for(let r=0;r<e;r++){r>0&&(c+=i(S,C));let e=i(b,x);if(c+e>n)return s;let a=s[s.length-w];a!==void 0&&c-(a.start+a.duration)<1||s.push({start:c,duration:e}),c+=e,t=c}c=t}}function oe(e,t,n){let r=e-Math.floor(e/n)*n;for(let e of t){if(r<e.start)return!1;if(r<e.start+e.duration)return!0}return!1}var se=20,T=50,ce=2,le=125,E=4,D=2,O=2e3,k=100,A=600,j=`card`,M=new Set,N=new Set,P=new Set;function F(e){M.add(e);for(let t of[...N])t.surface===e&&t.destroy();for(let t of[...P])t(e)}function I(e){return e.closest(`[data-player-card]`)?.getAttribute(`data-player-card`)??j}function L(){return document.body.classList.contains(`in-game`)}function R(e){let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2==1?t[n]:(t[n-1]+t[n])/2}function z(e,t,n=j){if(!e||t==null||M.has(n)||te())return null;let r=a.safeParse(t);return r.success?r.data:null}var B=`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;`,V=7,H=`linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.85),rgba(255,255,255,0))`,U=class{constructor(e,t,n,r,i=j){this.host=e,this.container=t,this.animation=n,this.seed=r,this.surface=i,this.mounted=[],this.pending=0,this.ready=!1,this.destroyed=!1,this.onScreen=!0,this.observer=null,this.raf=null,this.last=null,this.t=0,this.windowMs=0,this.windowFrames=0,this.windowStutters=0,this.cadence=null,this.cadenceInGame=!1,this.intervals=[],this.flashes=null,this.onLayerLoad=()=>{this.destroyed||(this.pending--,!(this.pending>0)&&(this.ready=!0,this.apply(),this.container.style.visibility=``,this.update()))},this.onLayerError=()=>{this.destroy()},this.update=()=>{let e=this.ready&&!this.destroyed&&!M.has(this.surface)&&this.onScreen&&!document.hidden;e&&this.raf===null?this.raf=requestAnimationFrame(this.tick):!e&&this.raf!==null&&(cancelAnimationFrame(this.raf),this.raf=null,this.last=null,this.remeasure())},this.tick=e=>{if(this.raf=null,this.last!==null){let t=e-this.last;if(this.t+=t/1e3,this.tooSlow(t)){F(this.surface);return}}this.last=e,this.apply(),this.update()}}start(){if(!(this.destroyed||M.has(this.surface)||this.mounted.length>0)){N.add(this),this.container.style.visibility=`hidden`;for(let e of this.animation.layers)this.container.appendChild(this.mountLayer(e));typeof IntersectionObserver==`function`&&(this.onScreen=!1,this.observer=new IntersectionObserver(e=>{let t=e[e.length-1];t!==void 0&&(this.onScreen=t.isIntersecting),this.update()}),this.observer.observe(this.container)),document.addEventListener(`visibilitychange`,this.update)}}destroy(){this.destroyed||(this.destroyed=!0,N.delete(this),this.update(),this.observer?.disconnect(),this.observer=null,document.removeEventListener(`visibilitychange`,this.update),this.container.replaceChildren(),this.container.style.visibility=``,this.mounted=[])}image(e,t,n){let r=document.createElement(`img`);return n!==void 0&&(r.crossOrigin=n),r.dataset.cardFxImg=``,r.alt=``,r.decoding=`async`,r.setAttribute(`style`,t),this.pending++,r.addEventListener(`load`,this.onLayerLoad,{once:!0}),r.addEventListener(`error`,this.onLayerError,{once:!0}),r.src=p(e),r}mountLayer(e){let t=e.strength??d.strength,n=document.createElement(`div`);n.dataset.cardFxLayer=e.effect,n.setAttribute(`style`,`${B}overflow:hidden;`);let r=n;switch(e.effect){case`pulse`:case`flicker`:n.appendChild(this.image(e.src,`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;object-fit:cover;object-position:center;`)),n.style.opacity=`0`;break;case`drift`:{n.style.opacity=String(t),n.style.setProperty(`container-type`,`size`);let i=document.createElement(`div`);i.dataset.cardFxArt=``;let a=`max(100cqw, ${V*100}cqh)`,o=`max(100cqh, ${100/V}cqw)`;i.setAttribute(`style`,`position:absolute;width:${a};height:${o};left:calc((100cqw - ${a}) / 2);top:calc((100cqh - ${o}) / 2);`),r=document.createElement(`div`),r.setAttribute(`style`,`position:absolute;top:0;left:0;height:100%;width:200%;display:flex;will-change:transform;`);let s=`height:100%;width:50%;flex:none;`;r.append(this.image(e.src,s),this.image(e.src,s)),i.appendChild(r),n.appendChild(i);break}case`shimmer`:{let i=`url("${p(e.src)}")`;for(let e of[``,`-webkit-`])n.style.setProperty(`${e}mask-image`,i),n.style.setProperty(`${e}mask-size`,`cover`),n.style.setProperty(`${e}mask-position`,`center`),n.style.setProperty(`${e}mask-repeat`,`no-repeat`);let a=this.image(e.src,`display:none;`,`anonymous`);n.appendChild(a),n.style.setProperty(`container-type`,`size`);let{lengthW:o,lengthH:s}=v(0,e),c=`${(o*100).toFixed(2)}cqw + ${(s*100).toFixed(2)}cqh`;r=document.createElement(`div`),r.setAttribute(`style`,`position:absolute;left:0;top:calc(50cqh - (${c}) / 2);height:calc(${c});width:${_*100}cqw;opacity:${t};will-change:transform;background:${H};`),n.appendChild(r);break}}return r.dataset.cardFxMove=``,this.mounted.push({layer:e,move:r,flashes:e.effect===`flicker`?this.cardFlashes():[]}),n}cardFlashes(){if(this.flashes===null){let e=this.animation.layers.filter(e=>e.effect===`flicker`).map(e=>e.rate??d.rate),t=[`high`,`medium`,`low`].find(t=>e.includes(t));this.flashes=ae(this.seed,t,A)}return this.flashes}remeasure(){this.cadence=null,this.intervals=[],this.resetWindow()}resetWindow(){this.windowMs=0,this.windowFrames=0,this.windowStutters=0}tooSlow(e){let t=L();if(this.cadence!==null&&t!==this.cadenceInGame&&this.remeasure(),this.cadence===null)return this.intervals.push(Math.min(e,k)),this.intervals.length>=se&&(this.cadence=R(this.intervals),this.cadenceInGame=t,this.intervals=[]),!1;let n=t?Math.max(k,E*this.cadence):k;if(this.windowMs+=Math.min(e,n),this.windowFrames++,!t&&e>Math.max(E*this.cadence,k)&&this.windowStutters++,this.windowMs<O)return!1;let r=this.windowMs/this.windowFrames>(t?Math.min(Math.max(T,ce*this.cadence),le):T)||this.windowStutters>=D;return this.resetWindow(),r}apply(){let e=this.t;for(let{layer:t,move:n,flashes:r}of this.mounted){let i=t.strength??d.strength;switch(t.effect){case`pulse`:n.style.opacity=g(e,t).toFixed(3);break;case`flicker`:n.style.opacity=oe(e,r,A)?String(i):`0`;break;case`drift`:{let r=-re(e,t)*50;n.style.transform=`translateX(${r.toFixed(3)}%)`;break}case`shimmer`:{let r=v(e,t),i=((r.centreW-_/2)*100).toFixed(2),a=(r.centreH*100).toFixed(2);n.style.transform=`translateX(calc(${i}cqw + ${a}cqh)) rotate(${r.angle}deg)`;break}}}}},W=class extends l{constructor(...e){super(...e),this.background=null,this.animated=!1,this.failedUrl=null,this.loadedUrl=null,this.fx=null,this.fxKey=null,this.unsubscribeMotion=null,this.onError=()=>{this.failedUrl=this.background?.url??null},this.onLoad=()=>{this.loadedUrl=this.background?.url??null}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.unsubscribeMotion??=f(()=>this.syncFx()),this.hasUpdated&&this.syncFx()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeMotion?.(),this.unsubscribeMotion=null,this.stopFx()}updated(){this.syncFx()}stopFx(){this.fx?.destroy(),this.fx=null,this.fxKey=null}syncFx(){let e=this.background,t=e!==null&&this.isConnected?z(this.animated,e.animation,I(this)):null,n=e===null?null:`${e.name}\n${e.url}\n${JSON.stringify(e.animation)}`;if(t===null||e===null||e.url===this.failedUrl||e.url!==this.loadedUrl){this.stopFx();return}if(this.fx!==null&&this.fxKey===n)return;this.stopFx();let r=this.querySelector(`[data-card-fx]`);r!==null&&(this.fx=new U(this,r,t,e.name,I(this)),this.fxKey=n,this.fx.start())}render(){let t=this.background;return s`<div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        data-card-bg-default
        class="absolute inset-0 bg-gradient-to-br from-[#0b1424] to-[#132644]"
      ></div>
      ${t!==null&&t.url!==this.failedUrl?s`<img
              data-card-bg-base
              class="absolute inset-0 h-full w-full object-cover object-center"
              src=${p(t.url)}
              alt=""
              decoding="async"
              @load=${this.onLoad}
              @error=${this.onError}
            />`:e}
      <div data-card-fx class="absolute inset-0"></div>
      <div
        class="absolute inset-0"
        style="background: linear-gradient(90deg, rgba(8,15,30,0.92) 0%, rgba(8,15,30,0.7) 30%, rgba(8,15,30,0) 45%)"
      ></div>
    </div>`}};t([i({attribute:!1})],W.prototype,`background`,void 0),t([i({type:Boolean})],W.prototype,`animated`,void 0),t([u()],W.prototype,`failedUrl`,void 0),t([u()],W.prototype,`loadedUrl`,void 0),W=t([r(`card-background`)],W);function ue(e,t){let n=e.card??null,r=n?.background===void 0?void 0:t?.cardBackgrounds?.[n.background],i=n?.title===void 0?void 0:t?.cardTitles?.[n.title];return{username:e.username,clanTag:e.clanTag,badge:e.badge,background:r===void 0?null:{name:r.name,url:r.url,rarity:String(r.rarity),animation:r.animation},title:i===void 0?null:{name:i.name,text:i.text,accent:i.accent},trackers:(n?.trackers??[]).flatMap(e=>e.value===void 0?[]:[{stat:e.stat,value:e.value}])}}function G(e,t,n){return e===`win_rate`&&Number.isFinite(t)?`${Math.round(t)}%`:de(t,n)}function de(e,t){if(!Number.isFinite(e))return`—`;if(!t||Math.abs(e)<1e3)return e.toLocaleString();let[n,r]=Math.abs(e)>=1e6?[1e6,`M`]:[1e3,`k`],i=Math.floor(e/n*10)/10;return`${i%1==0?i.toFixed(0):i.toFixed(1)}${r}`}function K(t,n){let r=n?`text-sm tracking-wider`:`text-lg tracking-widest sm:text-xl`,i=o(t.prestige);return t.legend?s`<div
      data-profile-level-line
      class="bg-gradient-to-r from-yellow-300 via-fuchsia-300 to-yellow-300 bg-clip-text font-black uppercase text-transparent ${r}"
    >
      ${m(`progression.legend`)}
      <span class="text-white/40">·</span>
      ${m(`progression.prestige`,{prestige:i})}
    </div>`:s`<div
    data-profile-level-line
    class="font-black uppercase text-white ${r}"
  >
    ${i>0?s`<span class="text-yellow-300"
              >${m(`progression.prestige`,{prestige:i})}</span
            >
            <span class="text-white/30">·</span>`:e}
    ${m(`progression.level`,{level:t.level})}
  </div>`}var q=10;function J(e,t){return s`<div
    data-xp-bar
    class="relative w-full overflow-hidden rounded-sm bg-white/15 ${t?`h-2`:`h-3`}"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${Math.round(e*100)}
  >
    <div
      data-xp-bar-fill
      class="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.6)]"
      style="width: ${e*100}%"
    ></div>
    ${Array.from({length:q-1},(e,t)=>s`<span
          aria-hidden="true"
          class="absolute top-0 h-full w-[2px] -translate-x-1/2 bg-[#0b1424]"
          style="left: ${(t+1)*100/q}%"
        ></span>`)}
  </div>`}function Y(t,n){return t===null?e:s`<span
    data-profile-clan
    class="font-black tracking-wider text-aquarius ${n?`shrink-0 text-sm`:`block text-sm`}"
    >[${t}]</span
  >`}function X(e,t){let{base:r,discriminator:i}=n(e);return s`<span
    data-profile-name
    class="truncate font-black leading-tight ${t}"
    title=${i===null?r:`${r}#${i}`}
    >${c(e,``)}</span
  >`}function Z(t,n){return t.title===null?e:s`<div
    data-card-title
    class="truncate font-bold leading-tight ${n}"
    style="color: ${t.title.accent??`#fbbf24`}"
  >
    ${t.title.text}
  </div>`}var fe=400,Q=class extends l{constructor(...e){super(...e),this.view=null,this.size=`end`,this.narrow=!1,this.animated=!1,this.resizeObserver=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),pe(),typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(e=>{let t=e[0]?.contentRect.width??0;t>0&&(this.narrow=t<fe)}),this.resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),this.resizeObserver=null}renderBadge(t){let n=t.badge;if(n===null)return e;let r=this.size===`account`?96:64;return s`<div class="relative grid shrink-0 place-items-center">
      <div
        aria-hidden="true"
        class="absolute -inset-3 rounded-full"
        style="background: radial-gradient(circle, ${ee(n.prestige,n.legend)}55 0%, transparent 70%)"
      ></div>
      <level-badge
        class="relative"
        .level=${n.level}
        .prestige=${n.prestige}
        .legend=${n.legend}
        .size=${r}
      ></level-badge>
    </div>`}renderTrackers(t){return t.trackers.length===0?e:this.narrow?s`<div
        data-card-trackers-inline
        class="mt-0.5 flex flex-wrap gap-x-3 text-xs text-white/70"
      >
        ${t.trackers.map(e=>s`<span data-card-tracker=${e.stat}
              ><span class="font-black text-white tabular-nums"
                >${G(e.stat,e.value,!0)}</span
              >
              ${m(`player_card.tracker_${e.stat}`)}</span
            >`)}
      </div>`:s`<div data-card-trackers class="flex shrink-0 items-stretch">
      ${t.trackers.map((e,t)=>s`<div
            data-card-tracker=${e.stat}
            class="flex min-w-[4.5rem] flex-col items-center justify-center px-3 ${t>0?`border-l border-white/15`:``}"
          >
            <span
              class="font-black tabular-nums leading-none text-white ${this.size===`account`?`text-2xl`:`text-xl`}"
              >${G(e.stat,e.value,!1)}</span
            >
            <span
              class="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/55"
              >${m(`player_card.tracker_${e.stat}`)}</span
            >
          </div>`)}
    </div>`}renderPanel(t,n){let r=t.badge;return s`<section
      data-player-card="panel"
      data-card-rarity=${n}
      class="player-card relative w-full overflow-hidden rounded-xl border-2 text-white"
    >
      <card-background
        .background=${t.background}
        .animated=${!1}
      ></card-background>
      <div
        data-card-row
        class="relative flex min-h-[52px] items-center gap-1.5 px-3 py-2"
      >
        ${r===null?e:s`<level-badge
                class="shrink-0"
                .level=${r.level}
                .prestige=${r.prestige}
                .legend=${r.legend}
                .size=${28}
              ></level-badge>`}
        <div class="min-w-fit flex-1">
          <div class="flex w-0 min-w-full items-center gap-1.5">
            ${Y(t.clanTag,!0)}
            ${X(t.username,`min-w-0 text-base`)}
          </div>
          ${Z(t,`w-0 min-w-full text-xs`)}
          ${r===null?e:s`<div
                  class="whitespace-nowrap [&_[data-profile-level-line]]:text-[11px] [&_[data-profile-level-line]]:tracking-normal"
                >
                  ${K(r,!0)}
                </div>`}
        </div>
        ${t.trackers.length===0?e:s`<div
                data-card-trackers-inline
                class="flex min-w-0 items-stretch"
              >
                ${t.trackers.map((e,t)=>s`<div
                      data-card-tracker=${e.stat}
                      class="flex min-w-0 max-w-[4.5rem] flex-col items-center justify-center px-1 ${t>0?`border-l border-white/15`:``}"
                    >
                      <span
                        class="text-sm font-black leading-none text-white tabular-nums"
                        >${G(e.stat,e.value,!0)}</span
                      >
                      <span
                        class="mt-0.5 max-w-full truncate text-[11px] leading-tight text-white/60"
                        >${m(`player_card.tracker_${e.stat}`)}</span
                      >
                    </div>`)}
              </div>`}
      </div>
    </section>`}render(){let t=this.view;if(t===null)return e;let n=t.background?.rarity??`common`,r=this.size===`thumb`?`h-16 w-40`:this.size===`account`?`min-h-[140px] w-full`:`min-h-[92px] w-full`;return this.size===`panel`?this.renderPanel(t,n):this.size===`thumb`?s`<section
        data-player-card="thumb"
        data-card-rarity=${n}
        class="player-card relative overflow-hidden rounded-lg border-2 ${r}"
      >
        <card-background .background=${t.background}></card-background>
        ${t.title===null?e:s`<div
                class="absolute inset-x-0 bottom-0 bg-black/45 px-2 py-0.5 text-center"
              >
                ${Z(t,`text-xs`)}
              </div>`}
      </section>`:s`<section
      data-player-card=${this.size}
      data-card-rarity=${n}
      class="player-card relative overflow-hidden rounded-xl border-2 text-white ${r}"
    >
      <card-background
        .background=${t.background}
        .animated=${this.animated}
      ></card-background>
      <div
        class="relative flex h-full items-center gap-4 ${this.size===`account`?`px-6 py-5`:`px-4 py-3`}"
      >
        ${this.renderBadge(t)}
        <div class="min-w-0 flex-1">
          <div class="flex min-w-0 items-center gap-2">
            ${Y(t.clanTag,!0)}
            ${X(t.username,this.size===`account`?`text-3xl`:`text-2xl`)}
          </div>
          ${t.badge===null?e:K(t.badge,!0)}
          ${Z(t,`text-sm`)}
          ${this.narrow?this.renderTrackers(t):e}
        </div>
        ${this.narrow?e:this.renderTrackers(t)}
      </div>
    </section>`}};t([i({attribute:!1})],Q.prototype,`view`,void 0),t([i({type:String})],Q.prototype,`size`,void 0),t([i({type:Boolean})],Q.prototype,`narrow`,void 0),t([i({type:Boolean})],Q.prototype,`animated`,void 0),Q=t([r(`player-card`)],Q);var $=!1;function pe(){if($||typeof document>`u`)return;$=!0;let e=document.createElement(`style`);e.textContent=`
    /* A block, so the ResizeObserver sees its width (an inline host reads 0
       and the phone layout never turns on). */
    player-card { display: block; }
    .player-card[data-card-rarity="common"] { border-color: rgba(255,255,255,0.15); }
    .player-card[data-card-rarity="uncommon"] { border-color: rgba(74,222,128,0.45); }
    .player-card[data-card-rarity="rare"] { border-color: rgba(96,165,250,0.5); }
    .player-card[data-card-rarity="epic"] { border-color: rgba(192,132,252,0.6); }
    .player-card[data-card-rarity="legendary"] { border-color: rgba(251,146,60,0.65); }
    .player-card[data-card-rarity="oneofone"] {
      border-color: rgba(253,224,71,0.85);
      box-shadow: 0 0 0 1px rgba(232,121,249,0.5), 0 0 18px rgba(253,224,71,0.25);
    }
  `,document.head.appendChild(e)}export{ue as a,J as i,K as n,G as o,X as r,Y as t};