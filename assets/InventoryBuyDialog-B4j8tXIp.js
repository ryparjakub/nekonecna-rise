import{Ao as e,Co as t,Do as n,Eo as r,Ki as i,No as a,Oo as o,Xi as s,ys as c}from"./index-DWDyjfBm.js";import"./CapIcon-DhrAoU_b.js";import"./PlutoniumIcon-B_k7qIxO.js";import{a as l,c as u,i as d,l as f,o as p,r as m,s as h,u as g}from"./CosmeticPreview-w6S5LAk7.js";import{n as _}from"./PurchaseButton-FYCdlRTH.js";function v(e){let t=e.cosmetic?.unlockSource;return typeof t?.label==`string`&&t.label!==``?t.label:null}function y(e,t){return e.relationship===`owned`?t?`equipped`:`owned`:v(e)===null?e.relationship===`purchasable`?`forSale`:null:`earned`}var b={legendary:0,oneofone:0,epic:1,rare:2,uncommon:3,common:4},x={equipped:0,unsaved:0,owned:1,forSale:2,earned:2};function S(e,t){return x[e.state]-x[t.state]||(b[l(e.resolved)]??4)-(b[l(t.resolved)]??4)}var C=a`<svg
  aria-hidden="true"
  viewBox="0 0 16 16"
  class="h-3 w-3 shrink-0 fill-current"
>
  <path
    d="M4 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm2 0h4V5a2 2 0 1 0-4 0v2Z"
  />
</svg>`,w=0,T={common:`border-white/20`,uncommon:`border-green-400/50`,rare:`border-sky-400/50`,epic:`border-purple-400/60`,legendary:`border-orange-400/70`,oneofone:`border-orange-400/70`},E={common:`text-white/60`,uncommon:`text-green-300`,rare:`text-sky-300`,epic:`text-purple-300`,legendary:`text-orange-300`,oneofone:`text-orange-300`},D=class extends o{constructor(...e){super(...e),this.state=`owned`,this.variants=[],this.activeVariantKey=null,this.free=!1,this.priceEpoch=0,this.note=null,this.artwork=null,this.onPreview=null,this.footerAction=null,this.tileId=`inventory-tile-${++w}`}createRenderRoot(){return this}get active(){return this.variants.find(e=>e.key===this.activeVariantKey)??this.resolved}updated(){this.dataset.itemState=this.state}renderPrice(t,n){let r=t===`hard`;return a`<span
      data-tile-price=${t}
      class="flex min-h-7 items-center justify-center gap-1 rounded-md border px-1.5 text-xs font-bold ${r?`border-emerald-500/40 bg-emerald-500/10 text-emerald-300`:`border-orange-500/40 bg-orange-500/10 text-orange-300`}"
    >
      ${r?a`<plutonium-icon .size=${14}></plutonium-icon>`:a`<cap-icon .size=${14}></cap-icon>`}
      <span class="sr-only"
        >${c(r?`inventory.price_hard`:`inventory.price_soft`)}</span
      >
      <span>${g(n.price)??n.price}</span>
      ${n.listPrice===null?e:a`<s data-tile-list-price class="font-semibold opacity-60"
              ><span class="sr-only">${c(`store.sale_was`)} </span
              >${g(n.listPrice)??n.listPrice}</s
            >`}
    </span>`}renderFooter(t){if(this.note)return a`<span
        data-tile-footer
        class="flex min-h-7 items-center justify-center gap-1 rounded-md px-2 text-center text-xs font-bold ${this.state===`equipped`?`bg-blue-600 text-white`:this.state===`unsaved`?`border border-dashed border-white bg-black/30 text-white`:`bg-white/10 text-white/80`}"
        >${this.state===`equipped`?a`<span aria-hidden="true">✓</span>`:e}${this.note}</span
      >`;switch(this.state){case`equipped`:return a`<span
          data-tile-footer
          class="flex min-h-7 items-center justify-center gap-1 rounded-md bg-blue-600 px-2 text-xs font-bold text-white"
          ><span aria-hidden="true">✓</span>${c(`inventory.equipped`)}</span
        >`;case`unsaved`:return a`<span
          data-tile-footer
          class="flex min-h-7 items-center justify-center rounded-md border border-dashed border-white bg-black/30 px-2 text-xs font-bold text-white"
          >${c(`inventory.state_unsaved`)}</span
        >`;case`owned`:return a`<span
          data-tile-footer
          class="flex min-h-7 items-center justify-center rounded-md bg-white/10 px-2 text-xs font-bold text-white/70"
          >${c(this.free?`inventory.free`:`inventory.state_owned`)}</span
        >`;case`earned`:return a`<span
          data-tile-footer
          data-tile-unlock
          class="flex min-h-7 items-center justify-center gap-1 rounded-md border border-dashed border-white/40 px-2 text-center text-xs font-semibold text-white/80"
          >${C}<span class="sr-only"
            >${c(`inventory.earned_only`)} </span
          >${v(t)??``}</span
        >`;case`forSale`:{let n=t.cosmetic,r=n?s(n,`hard`):null,i=n?s(n,`soft`):null,o=r?.saleLabel??i?.saleLabel??null;return a`<span data-tile-footer class="flex flex-col gap-1">
          ${o?a`<span
                  data-tile-sale-label
                  class="truncate text-center text-xs font-bold uppercase tracking-wide text-white"
                  >${o}</span
                >`:e}
          <span class="flex flex-wrap justify-center gap-1">
            ${r?this.renderPrice(`hard`,r):e}
            ${i?this.renderPrice(`soft`,i):e}
          </span>
        </span>`}}}renderSwatches(){let t=this.variants.filter(e=>e.colorPalette!==null||e.type===`pattern`&&e.cosmetic!==null);if(t.length<2)return e;let n=this.active.key;return a`<div
      data-tile-swatches
      class="-mt-1 flex flex-wrap justify-center pb-1"
    >
      ${t.map(e=>{let t=e.colorPalette,r=t?i(`territory_patterns.color_palette`,t.name):c(`territory_patterns.pattern.default`),o=t?.primaryColor??`#ffffff`,s=t?.secondaryColor??`#000000`,l=e.key===n;return a`<button
          type="button"
          data-variant-key=${e.key}
          title=${r}
          aria-label=${r}
          aria-pressed=${l?`true`:`false`}
          class="flex h-11 w-11 items-center justify-center rounded-full"
          @click=${t=>{t.stopPropagation(),this.onVariantActivate?.(e)}}
        >
          <span
            aria-hidden="true"
            class="h-5 w-5 rounded-full border border-white/30 ${l?`ring-2 ring-white`:``}"
            style="background:${o};box-shadow:inset -6px -6px 0 ${s}"
          ></span>
        </button>`})}
    </div>`}renderExtras(t){if(this.onPreview){let e=this.onPreview;return a`<div
        data-tile-extras
        class="pointer-events-none absolute left-2.5 right-2.5 top-2.5 flex justify-end"
      >
        <button
          type="button"
          data-tile-preview
          aria-label=${c(`inventory_card.preview`,{name:d(t)})}
          title=${c(`inventory_card.preview`,{name:d(t)})}
          class="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white hover:bg-black/80 md:h-8 md:w-8"
          @click=${t=>{t.stopPropagation(),e()}}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            class="h-4 w-4 fill-current"
          >
            <path
              d="M2 2h5v2H4v3H2V2Zm7 0h5v5h-2V4H9V2ZM2 9h2v3h3v2H2V9Zm10 0h2v5H9v-2h3V9Z"
            />
          </svg>
        </button>
      </div>`}if(t.cosmetic===null||this.artwork!==null)return e;let n=t.cosmetic;return a`<div
      data-tile-extras
      class="pointer-events-none absolute left-2.5 right-2.5 top-2.5 aspect-[4/3]"
    >
      <cosmetic-info
        .artist=${n.artist}
        .aiDisclosed=${n.aiDisclosed}
        .rarity=${l(t)}
        .colorPalette=${t.colorPalette?.name}
      ></cosmetic-info>
      <cosmetic-preview-bubble
        class="pointer-events-auto"
        .resolved=${t}
      ></cosmetic-preview-bubble>
    </div>`}render(){if(!this.resolved)return e;let t=this.active,n=l(t),r=d(t),i=this.state===`equipped`;return a`<div
      data-tile-shell
      data-tile-rarity-tier=${n}
      class="relative flex h-full flex-col rounded-xl border-2 bg-white/[0.03] ${T[n]??T.common} ${this.state===`unsaved`?`outline-2 outline-dashed outline-white outline-offset-2`:``}"
    >
      ${i?a`<span
              data-tile-check
              aria-hidden="true"
              class="absolute -right-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-black text-white ring-2 ring-slate-950"
              >✓</span
            >`:e}
      <button
        type="button"
        data-tile-main
        aria-label=${r}
        aria-describedby="${this.tileId}-rarity ${this.tileId}-state"
        aria-pressed=${i?`true`:`false`}
        class="flex flex-1 flex-col gap-1.5 rounded-xl p-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        @click=${()=>this.onActivate?.(t)}
      >
        <div
          class="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-black/30 p-1"
        >
          ${this.artwork??a`<cosmetic-preview .resolved=${t}></cosmetic-preview>`}
        </div>
        <span
          data-tile-rarity
          id="${this.tileId}-rarity"
          class="truncate text-[11px] font-black uppercase tracking-wider ${E[n]??E.common}"
          >${h(t)}</span
        >
        <span
          data-tile-name
          class="line-clamp-2 text-sm font-bold capitalize leading-tight text-white"
          >${r}</span
        >
        <span id="${this.tileId}-state" class="mt-auto"
          >${this.renderFooter(t)}</span
        >
      </button>
      ${this.renderExtras(t)} ${this.renderSwatches()}
      ${this.footerAction??e}
    </div>`}};t([r({attribute:!1})],D.prototype,`resolved`,void 0),t([r({type:String})],D.prototype,`state`,void 0),t([r({attribute:!1})],D.prototype,`variants`,void 0),t([r({type:String})],D.prototype,`activeVariantKey`,void 0),t([r({type:Boolean})],D.prototype,`free`,void 0),t([r({type:Number})],D.prototype,`priceEpoch`,void 0),t([r({type:String})],D.prototype,`note`,void 0),t([r({attribute:!1})],D.prototype,`artwork`,void 0),t([r({attribute:!1})],D.prototype,`onPreview`,void 0),t([r({attribute:!1})],D.prototype,`footerAction`,void 0),t([r({attribute:!1})],D.prototype,`onActivate`,void 0),t([r({attribute:!1})],D.prototype,`onVariantActivate`,void 0),D=t([n(`inventory-item-tile`)],D);var O=class extends o{constructor(...e){super(...e),this.resolved=null,this.bought=!1,this.priceEpoch=0,this.returnFocusTo=null,this.onKeyDown=e=>{if(document.querySelector(`cosmetic-preview-modal`))return;let t=this.nestedConfirm();if(e.key===`Tab`&&t===null){let t=this.focusables();if(t.length===0)return;let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):!e.shiftKey&&(i===r||!a)&&(e.preventDefault(),n.focus());return}if(e.key===`Escape`){if(e.stopPropagation(),e.preventDefault(),t!==null){t.dispatchEvent(new CustomEvent(`cancel`));return}this.onClose?.()}}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null,window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.bought||this.querySelector(`[data-buy-close]`)?.focus()}updated(e){super.updated(e),e.has(`bought`)&&this.bought&&this.querySelector(`[data-buy-equip-now]`)?.focus()}nestedConfirm(){let e=document.querySelectorAll(`body > confirm-dialog`);if(e.length>0)return e[e.length-1];let t=this.querySelectorAll(`confirm-dialog`);return t.length>0?t[t.length-1]:null}focusables(){return[...this.querySelectorAll(`[data-buy-panel] button:not([disabled]), [data-buy-panel] [href], [data-buy-panel] input, [data-buy-panel] [tabindex]:not([tabindex='-1'])`)].filter(e=>!e.closest(`[hidden]`))}renderCredits(t){let n=t.cosmetic,r=n?.artist,i=m(n?.aiDisclosed,r);return!r&&!i?e:a`<div
      data-buy-credits
      class="flex flex-col text-xs text-white/60"
    >
      ${r?a`<span data-buy-artist
              >${c(`cosmetics.artist_label`)}
              <span class="font-medium text-white/90">${r}</span></span
            >`:e}
      ${i?a`<span data-buy-ai>${c(i)}</span>`:e}
    </div>`}renderAction(t){if(this.bought)return a`<div class="flex flex-col gap-2">
        <p data-buy-owned class="text-sm font-semibold text-white">
          ${c(`inventory.buy_owned_now`,{name:u(t)})}
        </p>
        <button
          type="button"
          data-buy-equip-now
          class="min-h-11 rounded-lg bg-blue-600 px-4 text-sm font-black uppercase tracking-wider text-white hover:bg-blue-500"
          @click=${()=>this.onEquip?.()}
        >
          ${c(`inventory.buy_equip_now`)}
        </button>
      </div>`;let n=v(t);if(n!==null)return a`<div
        data-buy-unlock
        class="flex items-center gap-2 rounded-lg border border-dashed border-white/40 px-3 py-2 text-sm text-white/80"
      >
        ${C}
        <span
          ><span class="font-bold text-white"
            >${c(`inventory.buy_how_to_unlock`)}</span
          >
          ${n}</span
        >
      </div>`;let r=t.cosmetic;if(r===null)return e;let i=s(r,`hard`),o=s(r,`soft`),l=i?.saleLabel??o?.saleLabel??null;return a`<div class="flex flex-col gap-2">
      ${l?a`<span
              data-buy-sale-label
              class="text-xs font-bold uppercase tracking-wide text-white"
              >${l}</span
            >`:e}
      <purchase-button
        .priceHard=${i?.price??null}
        .priceSoft=${o?.price??null}
        .listPriceHard=${i?.listPrice??null}
        .listPriceSoft=${o?.listPrice??null}
        .promotion=${r.promotion??null}
        .rarity=${t.cosmetic?.rarity??`common`}
        .itemName=${u(t)}
        .busyKey=${t.key}
        .onPurchaseHard=${i?e=>this.onPurchase(`hard`,e):void 0}
        .onPurchaseSoft=${o?e=>this.onPurchase(`soft`,e):void 0}
      ></purchase-button>
    </div>`}render(){let t=this.resolved;return t===null?e:a`<div
      data-inventory-buy
      role="dialog"
      aria-modal="true"
      aria-label=${d(t)}
      class="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
      @click=${e=>{e.target===e.currentTarget&&this.onClose?.()}}
    >
      <div
        data-buy-panel
        class="flex max-h-[90vh] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-t-2xl border border-white/15 bg-zinc-900 p-5 shadow-2xl sm:rounded-2xl"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex min-w-0 flex-col gap-1">
            <span class="text-xs font-semibold text-white/60"
              >${f(t)}</span
            >
            <h2 class="truncate text-lg font-bold capitalize text-white">
              ${u(t)}
            </h2>
            <span
              class="w-fit rounded-full border px-2.5 py-0.5 text-xs font-black uppercase tracking-wider ${p(t)}"
              >${h(t)}</span
            >
            ${this.renderCredits(t)}
          </div>
          <button
            type="button"
            data-buy-close
            aria-label=${c(`common.close`)}
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5 text-white/70 hover:bg-white/15 hover:text-white"
            @click=${()=>this.onClose?.()}
          >
            ✕
          </button>
        </div>
        <div
          class="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-black/40 p-3"
        >
          <cosmetic-preview
            .resolved=${t}
            size="detail"
          ></cosmetic-preview>
        </div>
        ${_(t)&&this.onPreview?a`<button
                type="button"
                data-buy-preview
                class="min-h-11 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold text-white hover:bg-white/10"
                @click=${()=>this.onPreview?.()}
              >
                ${c(`inventory.buy_preview`)}
              </button>`:e}
        ${this.renderAction(t)}
      </div>
    </div>`}};t([r({attribute:!1})],O.prototype,`resolved`,void 0),t([r({type:Boolean})],O.prototype,`bought`,void 0),t([r({type:Number})],O.prototype,`priceEpoch`,void 0),t([r({attribute:!1})],O.prototype,`onPurchase`,void 0),t([r({attribute:!1})],O.prototype,`onEquip`,void 0),t([r({attribute:!1})],O.prototype,`onPreview`,void 0),t([r({attribute:!1})],O.prototype,`onClose`,void 0),O=t([n(`inventory-buy-dialog`)],O);export{y as n,v as r,S as t};