import{Do as e,Oo as t,Po as n,Zi as r,bs as i,jo as a,ko as o,qi as s,wo as c}from"./index-BxJKHqB3.js";import"./CapIcon-CGOOh-NL.js";import"./PlutoniumIcon-CF6btv3i.js";import{a as l,c as u,i as d,l as f,o as p,r as m,s as h,u as g}from"./CosmeticPreview-DV77CMsV.js";import{n as _}from"./PurchaseButton-Bkblc7gI.js";function v(e){let t=e.cosmetic?.unlockSource;return typeof t?.label==`string`&&t.label!==``?t.label:null}function y(e,t){return e.relationship===`owned`?t?`equipped`:`owned`:v(e)===null?e.relationship===`purchasable`?`forSale`:null:`earned`}var b={legendary:0,oneofone:0,epic:1,rare:2,uncommon:3,common:4},x={equipped:0,unsaved:0,owned:1,forSale:2,earned:2};function S(e,t){return x[e.state]-x[t.state]||(b[l(e.resolved)]??4)-(b[l(t.resolved)]??4)}var C=n`<svg
  aria-hidden="true"
  viewBox="0 0 16 16"
  class="h-3 w-3 shrink-0 fill-current"
>
  <path
    d="M4 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm2 0h4V5a2 2 0 1 0-4 0v2Z"
  />
</svg>`,w=0,T={common:`border-white/20`,uncommon:`border-green-400/50`,rare:`border-sky-400/50`,epic:`border-purple-400/60`,legendary:`border-orange-400/70`,oneofone:`border-orange-400/70`},E={common:`text-white/60`,uncommon:`text-green-300`,rare:`text-sky-300`,epic:`text-purple-300`,legendary:`text-orange-300`,oneofone:`text-orange-300`},D=class extends o{constructor(...e){super(...e),this.state=`owned`,this.variants=[],this.activeVariantKey=null,this.free=!1,this.priceEpoch=0,this.note=null,this.artwork=null,this.onPreview=null,this.footerAction=null,this.tileId=`inventory-tile-${++w}`}createRenderRoot(){return this}get active(){return this.variants.find(e=>e.key===this.activeVariantKey)??this.resolved}updated(){this.dataset.itemState=this.state}renderPrice(e,t){let r=e===`hard`;return n`<span
      data-tile-price=${e}
      class="flex min-h-7 items-center justify-center gap-1 rounded-md border px-1.5 text-xs font-bold ${r?`border-emerald-500/40 bg-emerald-500/10 text-emerald-300`:`border-orange-500/40 bg-orange-500/10 text-orange-300`}"
    >
      ${r?n`<plutonium-icon .size=${14}></plutonium-icon>`:n`<cap-icon .size=${14}></cap-icon>`}
      <span class="sr-only"
        >${i(r?`inventory.price_hard`:`inventory.price_soft`)}</span
      >
      <span>${g(t.price)??t.price}</span>
      ${t.listPrice===null?a:n`<s data-tile-list-price class="font-semibold opacity-60"
              ><span class="sr-only">${i(`store.sale_was`)} </span
              >${g(t.listPrice)??t.listPrice}</s
            >`}
    </span>`}renderFooter(e){if(this.note)return n`<span
        data-tile-footer
        class="flex min-h-7 items-center justify-center gap-1 rounded-md px-2 text-center text-xs font-bold ${this.state===`equipped`?`bg-blue-600 text-white`:this.state===`unsaved`?`border border-dashed border-white bg-black/30 text-white`:`bg-white/10 text-white/80`}"
        >${this.state===`equipped`?n`<span aria-hidden="true">✓</span>`:a}${this.note}</span
      >`;switch(this.state){case`equipped`:return n`<span
          data-tile-footer
          class="flex min-h-7 items-center justify-center gap-1 rounded-md bg-blue-600 px-2 text-xs font-bold text-white"
          ><span aria-hidden="true">✓</span>${i(`inventory.equipped`)}</span
        >`;case`unsaved`:return n`<span
          data-tile-footer
          class="flex min-h-7 items-center justify-center rounded-md border border-dashed border-white bg-black/30 px-2 text-xs font-bold text-white"
          >${i(`inventory.state_unsaved`)}</span
        >`;case`owned`:return n`<span
          data-tile-footer
          class="flex min-h-7 items-center justify-center rounded-md bg-white/10 px-2 text-xs font-bold text-white/70"
          >${i(this.free?`inventory.free`:`inventory.state_owned`)}</span
        >`;case`earned`:return n`<span
          data-tile-footer
          data-tile-unlock
          class="flex min-h-7 items-center justify-center gap-1 rounded-md border border-dashed border-white/40 px-2 text-center text-xs font-semibold text-white/80"
          >${C}<span class="sr-only"
            >${i(`inventory.earned_only`)} </span
          >${v(e)??``}</span
        >`;case`forSale`:{let t=e.cosmetic,i=t?r(t,`hard`):null,o=t?r(t,`soft`):null,s=i?.saleLabel??o?.saleLabel??null;return n`<span data-tile-footer class="flex flex-col gap-1">
          ${s?n`<span
                  data-tile-sale-label
                  class="truncate text-center text-xs font-bold uppercase tracking-wide text-white"
                  >${s}</span
                >`:a}
          <span class="flex flex-wrap justify-center gap-1">
            ${i?this.renderPrice(`hard`,i):a}
            ${o?this.renderPrice(`soft`,o):a}
          </span>
        </span>`}}}renderSwatches(){let e=this.variants.filter(e=>e.colorPalette!==null||e.type===`pattern`&&e.cosmetic!==null);if(e.length<2)return a;let t=this.active.key;return n`<div
      data-tile-swatches
      class="-mt-1 flex flex-wrap justify-center pb-1"
    >
      ${e.map(e=>{let r=e.colorPalette,a=r?s(`territory_patterns.color_palette`,r.name):i(`territory_patterns.pattern.default`),o=r?.primaryColor??`#ffffff`,c=r?.secondaryColor??`#000000`,l=e.key===t;return n`<button
          type="button"
          data-variant-key=${e.key}
          title=${a}
          aria-label=${a}
          aria-pressed=${l?`true`:`false`}
          class="flex h-11 w-11 items-center justify-center rounded-full"
          @click=${t=>{t.stopPropagation(),this.onVariantActivate?.(e)}}
        >
          <span
            aria-hidden="true"
            class="h-5 w-5 rounded-full border border-white/30 ${l?`ring-2 ring-white`:``}"
            style="background:${o};box-shadow:inset -6px -6px 0 ${c}"
          ></span>
        </button>`})}
    </div>`}renderExtras(e){if(this.onPreview){let t=this.onPreview;return n`<div
        data-tile-extras
        class="pointer-events-none absolute left-2.5 right-2.5 top-2.5 flex justify-end"
      >
        <button
          type="button"
          data-tile-preview
          aria-label=${i(`inventory_card.preview`,{name:d(e)})}
          title=${i(`inventory_card.preview`,{name:d(e)})}
          class="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white hover:bg-black/80 md:h-8 md:w-8"
          @click=${e=>{e.stopPropagation(),t()}}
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
      </div>`}if(e.cosmetic===null||this.artwork!==null)return a;let t=e.cosmetic;return n`<div
      data-tile-extras
      class="pointer-events-none absolute left-2.5 right-2.5 top-2.5 aspect-[4/3]"
    >
      <cosmetic-info
        .artist=${t.artist}
        .aiDisclosed=${t.aiDisclosed}
        .rarity=${l(e)}
        .colorPalette=${e.colorPalette?.name}
      ></cosmetic-info>
      <cosmetic-preview-bubble
        class="pointer-events-auto"
        .resolved=${e}
      ></cosmetic-preview-bubble>
    </div>`}render(){if(!this.resolved)return a;let e=this.active,t=l(e),r=d(e),i=this.state===`equipped`;return n`<div
      data-tile-shell
      data-tile-rarity-tier=${t}
      class="relative flex h-full flex-col rounded-xl border-2 bg-white/[0.03] ${T[t]??T.common} ${this.state===`unsaved`?`outline-2 outline-dashed outline-white outline-offset-2`:``}"
    >
      ${i?n`<span
              data-tile-check
              aria-hidden="true"
              class="absolute -right-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-black text-white ring-2 ring-slate-950"
              >✓</span
            >`:a}
      <button
        type="button"
        data-tile-main
        aria-label=${r}
        aria-describedby="${this.tileId}-rarity ${this.tileId}-state"
        aria-pressed=${i?`true`:`false`}
        class="flex flex-1 flex-col gap-1.5 rounded-xl p-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        @click=${()=>this.onActivate?.(e)}
      >
        <div
          class="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-black/30 p-1"
        >
          ${this.artwork??n`<cosmetic-preview .resolved=${e}></cosmetic-preview>`}
        </div>
        <span
          data-tile-rarity
          id="${this.tileId}-rarity"
          class="truncate text-[11px] font-black uppercase tracking-wider ${E[t]??E.common}"
          >${h(e)}</span
        >
        <span
          data-tile-name
          class="line-clamp-2 text-sm font-bold capitalize leading-tight text-white"
          >${r}</span
        >
        <span id="${this.tileId}-state" class="mt-auto"
          >${this.renderFooter(e)}</span
        >
      </button>
      ${this.renderExtras(e)} ${this.renderSwatches()}
      ${this.footerAction??a}
    </div>`}};c([e({attribute:!1})],D.prototype,`resolved`,void 0),c([e({type:String})],D.prototype,`state`,void 0),c([e({attribute:!1})],D.prototype,`variants`,void 0),c([e({type:String})],D.prototype,`activeVariantKey`,void 0),c([e({type:Boolean})],D.prototype,`free`,void 0),c([e({type:Number})],D.prototype,`priceEpoch`,void 0),c([e({type:String})],D.prototype,`note`,void 0),c([e({attribute:!1})],D.prototype,`artwork`,void 0),c([e({attribute:!1})],D.prototype,`onPreview`,void 0),c([e({attribute:!1})],D.prototype,`footerAction`,void 0),c([e({attribute:!1})],D.prototype,`onActivate`,void 0),c([e({attribute:!1})],D.prototype,`onVariantActivate`,void 0),D=c([t(`inventory-item-tile`)],D);var O=class extends o{constructor(...e){super(...e),this.resolved=null,this.bought=!1,this.priceEpoch=0,this.returnFocusTo=null,this.onKeyDown=e=>{if(document.querySelector(`cosmetic-preview-modal`))return;let t=this.nestedConfirm();if(e.key===`Tab`&&t===null){let t=this.focusables();if(t.length===0)return;let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):!e.shiftKey&&(i===r||!a)&&(e.preventDefault(),n.focus());return}if(e.key===`Escape`){if(e.stopPropagation(),e.preventDefault(),t!==null){t.dispatchEvent(new CustomEvent(`cancel`));return}this.onClose?.()}}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null,window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.bought||this.querySelector(`[data-buy-close]`)?.focus()}updated(e){super.updated(e),e.has(`bought`)&&this.bought&&this.querySelector(`[data-buy-equip-now]`)?.focus()}nestedConfirm(){let e=document.querySelectorAll(`body > confirm-dialog`);if(e.length>0)return e[e.length-1];let t=this.querySelectorAll(`confirm-dialog`);return t.length>0?t[t.length-1]:null}focusables(){return[...this.querySelectorAll(`[data-buy-panel] button:not([disabled]), [data-buy-panel] [href], [data-buy-panel] input, [data-buy-panel] [tabindex]:not([tabindex='-1'])`)].filter(e=>!e.closest(`[hidden]`))}renderCredits(e){let t=e.cosmetic,r=t?.artist,o=m(t?.aiDisclosed,r);return!r&&!o?a:n`<div
      data-buy-credits
      class="flex flex-col text-xs text-white/60"
    >
      ${r?n`<span data-buy-artist
              >${i(`cosmetics.artist_label`)}
              <span class="font-medium text-white/90">${r}</span></span
            >`:a}
      ${o?n`<span data-buy-ai>${i(o)}</span>`:a}
    </div>`}renderAction(e){if(this.bought)return n`<div class="flex flex-col gap-2">
        <p data-buy-owned class="text-sm font-semibold text-white">
          ${i(`inventory.buy_owned_now`,{name:u(e)})}
        </p>
        <button
          type="button"
          data-buy-equip-now
          class="min-h-11 rounded-lg bg-blue-600 px-4 text-sm font-black uppercase tracking-wider text-white hover:bg-blue-500"
          @click=${()=>this.onEquip?.()}
        >
          ${i(`inventory.buy_equip_now`)}
        </button>
      </div>`;let t=v(e);if(t!==null)return n`<div
        data-buy-unlock
        class="flex items-center gap-2 rounded-lg border border-dashed border-white/40 px-3 py-2 text-sm text-white/80"
      >
        ${C}
        <span
          ><span class="font-bold text-white"
            >${i(`inventory.buy_how_to_unlock`)}</span
          >
          ${t}</span
        >
      </div>`;let o=e.cosmetic;if(o===null)return a;let s=r(o,`hard`),c=r(o,`soft`),l=s?.saleLabel??c?.saleLabel??null;return n`<div class="flex flex-col gap-2">
      ${l?n`<span
              data-buy-sale-label
              class="text-xs font-bold uppercase tracking-wide text-white"
              >${l}</span
            >`:a}
      <purchase-button
        .priceHard=${s?.price??null}
        .priceSoft=${c?.price??null}
        .listPriceHard=${s?.listPrice??null}
        .listPriceSoft=${c?.listPrice??null}
        .promotion=${o.promotion??null}
        .rarity=${e.cosmetic?.rarity??`common`}
        .itemName=${u(e)}
        .busyKey=${e.key}
        .onPurchaseHard=${s?e=>this.onPurchase(`hard`,e):void 0}
        .onPurchaseSoft=${c?e=>this.onPurchase(`soft`,e):void 0}
      ></purchase-button>
    </div>`}render(){let e=this.resolved;return e===null?a:n`<div
      data-inventory-buy
      role="dialog"
      aria-modal="true"
      aria-label=${d(e)}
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
              >${f(e)}</span
            >
            <h2 class="truncate text-lg font-bold capitalize text-white">
              ${u(e)}
            </h2>
            <span
              class="w-fit rounded-full border px-2.5 py-0.5 text-xs font-black uppercase tracking-wider ${p(e)}"
              >${h(e)}</span
            >
            ${this.renderCredits(e)}
          </div>
          <button
            type="button"
            data-buy-close
            aria-label=${i(`common.close`)}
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
            .resolved=${e}
            size="detail"
          ></cosmetic-preview>
        </div>
        ${_(e)&&this.onPreview?n`<button
                type="button"
                data-buy-preview
                class="min-h-11 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold text-white hover:bg-white/10"
                @click=${()=>this.onPreview?.()}
              >
                ${i(`inventory.buy_preview`)}
              </button>`:a}
        ${this.renderAction(e)}
      </div>
    </div>`}};c([e({attribute:!1})],O.prototype,`resolved`,void 0),c([e({type:Boolean})],O.prototype,`bought`,void 0),c([e({type:Number})],O.prototype,`priceEpoch`,void 0),c([e({attribute:!1})],O.prototype,`onPurchase`,void 0),c([e({attribute:!1})],O.prototype,`onEquip`,void 0),c([e({attribute:!1})],O.prototype,`onPreview`,void 0),c([e({attribute:!1})],O.prototype,`onClose`,void 0),O=c([t(`inventory-buy-dialog`)],O);export{y as n,v as r,S as t};