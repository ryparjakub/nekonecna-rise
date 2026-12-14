import{Do as e,So as t,_o as n,bo as r,pa as i,xo as a}from"./index-TXiCjxtU.js";var o=`plutonium-icon-styles`;if(!document.getElementById(o)){let e=document.createElement(`style`);e.id=o,e.textContent=`
    @keyframes plutonium-pulse {
      0%, 100% { opacity: 0.45; transform: scale(1); }
      50%      { opacity: 1;    transform: scale(1.12); }
    }
    @keyframes plutonium-rotate {
      0%   { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .plutonium-glow { animation: plutonium-pulse 2s ease-in-out infinite; }
    .plutonium-spin { animation: plutonium-rotate 7s linear infinite; }
    /* Reduce motion: the icon holds still. */
    :where(:root.reduce-motion) :is(.plutonium-glow, .plutonium-spin) {
      animation: none;
    }
  `,document.head.appendChild(e)}var s=class extends t{constructor(...e){super(...e),this.size=48}createRenderRoot(){return this}render(){return e`
      <div
        class="relative inline-flex items-center justify-center"
        style="width:${this.size}px; height:${this.size}px;"
      >
        <div
          class="plutonium-glow"
          style="position:absolute; inset:-25%; pointer-events:none; background:radial-gradient(circle, rgba(34,197,94,0.5) 0%, rgba(34,197,94,0.22) 40%, transparent 68%); will-change: transform, opacity;"
        ></div>
        <img
          class="plutonium-spin"
          src=${i(`images/PlutoniumIcon.svg`)}
          alt="Plutonium"
          style="position:relative; width:${this.size}px; height:${this.size}px; filter: drop-shadow(0 0 4px rgba(34,197,94,0.6)); will-change: transform;"
          draggable="false"
        />
      </div>
    `}};n([r({type:Number})],s.prototype,`size`,void 0),s=n([a(`plutonium-icon`)],s);