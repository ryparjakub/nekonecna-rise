import{$a as e,$s as t,C as n,Co as r,Do as i,Eo as a,Ki as o,No as s,Ns as c,Oo as l,Ti as u,To as d,Vi as f,Xi as p,Ya as m,ga as h,va as g,xo as _,ys as v}from"./index-DWDyjfBm.js";import"./CapIcon-DhrAoU_b.js";import"./PlutoniumIcon-B_k7qIxO.js";var y=class extends l{constructor(...e){super(...e),this.palettes={},this.selected=new Set,this.busy=!1,this.quoted=null,this.shownAmount=0,this.onDone=()=>{},this.inFlight=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.selected=new Set(this.offer.remaining)}get currency(){return this.offer.currencyType}selectionKey(){return[...this.selected].sort().join(`,`)}price(){let e=p(this.pattern,this.currency),t=e?.price??0,n=e?.listPrice??t,r=this.offer.remaining.every(e=>this.selected.has(e)),i=h(n,t,this.selected.size,r);return this.quoted!==null&&this.quoted.key===this.selectionKey()?{...i,amount:this.quoted.amount}:i}toggle(e){if(this.busy)return;let t=new Set(this.selected);t.has(e)?t.delete(e):t.add(e),this.selected=t}finish(e){this.remove(),this.onDone(e)}dismiss(){this.busy||this.finish(`closed`)}async buy(){this.busy||this.selected.size===0||(this.busy=!0,this.inFlight=this.purchase().finally(()=>{this.busy=!1,this.inFlight=null}),await this.inFlight)}async repriceFromCatalog(){let e=(await f())?.patterns[this.pattern.name];e!==void 0&&(this.pattern=e)}async purchase(){let n=this.offer.remaining.filter(e=>this.selected.has(e)),r=this.selectionKey(),i=this.boughtAs,a=await t(this.pattern.name,n,this.currency,{expectedAmount:this.shownAmount,platform:m()},()=>e()===i);if(a.ok){await _(v(`store.colour_set.success`,{count:n.length,name:o(`territory_patterns.pattern`,this.pattern.name)})),this.finish(`bought`);return}switch(a.code){case`price_changed`:{this.quoted=a.amount===void 0?null:{key:r,amount:a.amount};let e=this.repriceFromCatalog();await _(v(`store.price_changed`)),await e;return}case`offer_unavailable`:await _(v(`store.colour_set.expired`)),this.finish(`closed`);return;case`insufficient_balance`:await _(v(`store.colour_set.insufficient`)),this.finish(`closed`);return;case`debt`:await _(v(`store.pack_debt`,{debt:a.debt})),this.finish(`closed`);return;case`cancelled`:{let e=await u(i);await _(v(e)),e===`store.account_changed`?this.finish(`bought`):e===`store.login_required`&&this.finish(`closed`);return}case`unconfirmed`:await _(v(`store.colour_set.unconfirmed`)),this.finish(`bought`);return;case`already_owned`:await _(v(`store.already_owned`)),this.finish(`bought`);return;default:await _(v(`store.purchase_failed`));return}}render(){let{amount:e,listAmount:t,percentOff:r}=this.price();this.shownAmount=e;let i=this.selected.size,a=this.offer.remaining.every(e=>this.selected.has(e)),c=o(`territory_patterns.pattern`,this.pattern.name),l=this.currency===`hard`?s`<plutonium-icon .size=${20}></plutonium-icon>`:s`<cap-icon .size=${20}></cap-icon>`;return s`
      <div
        class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
        @click=${e=>{e.target===e.currentTarget&&this.dismiss()}}
      >
        <div
          role="dialog"
          aria-modal="true"
          class="relative mx-4 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-amber-500/50 bg-surface p-6 shadow-2xl"
        >
          <h2 class="mb-1 text-lg font-bold text-white">
            ${v(`store.colour_set.title`,{name:c})}
          </h2>
          <p class="mb-4 text-sm text-white/70">
            ${v(`store.colour_set.subtitle`)}
          </p>
          <div class="mb-4 grid grid-cols-3 gap-2">
            ${this.offer.remaining.map(e=>s`<label
                  class="flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 ${this.selected.has(e)?`border-amber-400 bg-amber-400/10`:`border-white/10 bg-white/5`}"
                >
                  ${n({name:this.pattern.name,patternData:this.pattern.pattern,colorPalette:this.palettes[e]},64,64)}
                  <span class="flex items-center gap-1 text-xs text-white">
                    <input
                      type="checkbox"
                      data-offer-colour=${e}
                      .checked=${this.selected.has(e)}
                      ?disabled=${this.busy}
                      @change=${()=>this.toggle(e)}
                    />
                    ${o(`territory_patterns.color_palette`,e)}
                  </span>
                </label>`)}
          </div>
          <p data-offer-label class="mb-1 text-sm font-bold text-amber-300">
            ${a?v(`store.colour_set.all_off`,{count:i,percent:r}):v(`store.colour_set.each_off`,{percent:r})}
          </p>
          <p
            data-offer-price
            class="mb-5 flex items-center gap-2 text-lg font-black text-white"
          >
            ${l}<span>${e.toLocaleString()}</span>
            ${i>0&&t>e?s`<s
                    class="text-sm font-semibold text-white/55 decoration-aquarius decoration-2"
                    ><span class="sr-only"
                      >${v(`store.sale_was`)} </span
                    >${t.toLocaleString()}</s
                  >`:``}
          </p>
          <div class="flex gap-3">
            <button
              data-offer-dismiss
              ?disabled=${this.busy}
              @click=${()=>this.dismiss()}
              class="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white/60 transition-all hover:bg-white/10 hover:text-white/80 disabled:pointer-events-none disabled:opacity-50"
            >
              ${v(`store.colour_set.no_thanks`)}
            </button>
            <button
              data-offer-buy
              ?disabled=${i===0||this.busy}
              @click=${()=>void this.buy()}
              class="flex-1 rounded-xl border-0 bg-amber-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-700 disabled:pointer-events-none disabled:opacity-50"
            >
              ${v(`store.colour_set.buy`,{count:i})}
            </button>
          </div>
        </div>
      </div>
    `}};r([a({attribute:!1})],y.prototype,`offer`,void 0),r([a({attribute:!1})],y.prototype,`pattern`,void 0),r([a({attribute:!1})],y.prototype,`palettes`,void 0),r([a({attribute:!1})],y.prototype,`boughtAs`,void 0),r([d()],y.prototype,`selected`,void 0),r([d()],y.prototype,`busy`,void 0),r([d()],y.prototype,`quoted`,void 0),y=r([i(`colour-set-offer-dialog`)],y);var b=()=>document.querySelector(`colour-set-offer-dialog`);async function x(){for(let e=b();e?.inFlight;e=b())await e.inFlight}async function S(){return await x(),`closed`}async function C(e,t,n,r){await x(),b()?.dismiss();let i=document.createElement(`colour-set-offer-dialog`);return i.offer=e,i.pattern=t,i.palettes=n,i.boughtAs=r,new Promise(e=>{i.onDone=e,document.body.appendChild(i)})}async function w(e,t,n,r,i){let a=await c();if(a===!1)return S();let o=g(a,e.name,r);return o===null||o.currencyType!==t?S():C(o,e,n,i)}export{y as ColourSetOfferDialog,w as offerColourSetAfterPurchase,C as showColourSetOffer};