import{Co as e,Do as t,So as n,_o as r,bo as i,ia as a,ps as o,wo as s,xo as c,yo as l}from"./index-TXiCjxtU.js";var u=class extends n{constructor(...e){super(...e),this.info=null,this.returnFocus=null,this.leaving=!1,this.portal=null,this.onKeydown=e=>{if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),this.close();return}if(e.key!==`Tab`)return;let t=this.buttons();if(t.length===0)return;let n=t.indexOf(document.activeElement),r=e.shiftKey?n<=0?t.length-1:n-1:n===-1||n===t.length-1?0:n+1;e.preventDefault(),t[r].focus()}}createRenderRoot(){return this}disconnectedCallback(){super.disconnectedCallback(),this.dropPortal()}updated(t){t.has(`info`)&&(this.leaving=!1);let n=this.info;n?.leavesGame?(this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal)),e(this.renderBox(n),this.portal),(t.has(`info`)||t.has(`leaving`))&&this.focusFirst()):this.dropPortal()}dropPortal(){this.portal!==null&&(e(t``,this.portal),this.portal.remove(),this.portal=null,this.returnFocus?.isConnected&&this.returnFocus.focus())}buttons(){return[...this.portal?.querySelectorAll(`[data-shortfall-box] button`)??[]]}focusFirst(){(this.buttons().find(e=>e.dataset.shortfallAction)??this.buttons()[0])?.focus()}close(){this.dispatchEvent(new CustomEvent(`close`))}leaveForTopUp(e){this.close();let t=()=>{e.player&&e.itemKey&&a(e.player,e.itemKey)},n=()=>{t(),window.location.href=`/#modal=store&tab=packs&from=insufficient_currency`},r=new CustomEvent(`top-up`,{detail:{go:n,remember:t},bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(r)&&n()}button(e,n,r,i){return t`<button
      type="button"
      data-shortfall-action=${e}
      class="min-h-11 flex-1 rounded-xl px-4 py-2 text-sm font-bold transition-all ${i?`bg-amber-600 text-white hover:bg-amber-700`:`border border-white/10 bg-white/5 text-white/80 hover:bg-white/10`}"
      @click=${r}
    >
      ${n}
    </button>`}renderBox(e){let n=this.leaving,r=n?o(`store.top_up_leaves_game_title`):o(`store.insufficient_currency_title`,{currency:e.currency}),i=n?o(`store.top_up_leaves_game`,{item:e.item}):o(`store.insufficient_currency_body`,{amount:e.shortfall,currency:e.currency,item:e.item}),a=n?[this.button(`stay`,o(`store.top_up_stay`),()=>this.close(),!1),this.button(`leave`,o(`store.get_plutonium`),()=>this.leaveForTopUp(e),!0)]:e.canTopUp?[e.capsPrice===void 0?s:this.button(`caps`,o(`store.buy_for_caps`,{amount:e.capsPrice}),()=>this.dispatchEvent(new CustomEvent(`buy-caps`)),!1),this.button(`top-up`,o(`store.get_plutonium`),()=>this.leaving=!0,!0)]:[this.button(`close`,o(`common.close`),()=>this.close(),!0)];return t`<div
      class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
      @click=${e=>{e.target===e.currentTarget&&this.close()}}
      @keydown=${this.onKeydown}
    >
      <div
        data-shortfall-box
        role="dialog"
        aria-modal="true"
        class="relative mx-4 w-full max-w-md rounded-2xl border border-amber-500/50 bg-surface p-6 shadow-2xl"
      >
        <button
          type="button"
          aria-label=${o(`common.close`)}
          class="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-lg text-xl leading-none text-white/50 transition-all hover:bg-white/10 hover:text-white"
          @click=${()=>this.close()}
        >
          ×
        </button>
        <h2 class="mb-2 pr-10 text-lg font-bold text-white">${r}</h2>
        <p class="mb-2 text-sm font-medium text-amber-300">${i}</p>
        ${!n&&!e.canTopUp?t`<p class="mb-2 text-sm text-white/70">
                ${o(`store.earn_caps_hint`)}
              </p>`:s}
        <div class="mt-4 flex flex-col gap-2 sm:flex-row">${a}</div>
      </div>
    </div>`}render(){let e=this.info;return!e||e.leavesGame?s:t`<confirm-dialog
      .heading=${o(`store.insufficient_currency_title`,{currency:e.currency})}
      .message=${o(`store.insufficient_currency_body`,{amount:e.shortfall,currency:e.currency,item:e.item})}
      variant="warning"
      .wide=${!0}
      .showClose=${!0}
      .buttons=${e.canTopUp?`confirmOnly`:`none`}
      .confirmText=${e.canTopUp?o(`store.purchase_currency`,{currency:e.currency}):``}
      @cancel=${()=>this.close()}
      @confirm=${()=>this.leaveForTopUp(e)}
    ></confirm-dialog>`}};r([i({attribute:!1})],u.prototype,`info`,void 0),r([i({attribute:!1})],u.prototype,`returnFocus`,void 0),r([l()],u.prototype,`leaving`,void 0),u=r([c(`insufficient-currency-dialog`)],u);