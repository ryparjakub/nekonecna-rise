import{Bc as e,Bi as t,Do as n,Gs as r,Ks as i,Si as a,Sl as o,So as s,Zi as c,_o as l,bo as u,gl as d,go as f,hl as p,ho as m,ps as h,vl as g,vs as _,wo as v,xl as y,xo as b,yo as x,zc as S,zi as C}from"./index-TXiCjxtU.js";import"./PlutoniumIcon-BKxHdyaE.js";import{t as w}from"./ProfileMenuModal-YvnQe4QT.js";var T=[`free_play.full_game`,`free_play.ranked`,`free_play.custom_lobbies`,`free_play.account`];function E(t,r=!1){let i=[...T,...r?[`free_play.licence_public_lobbies`,`free_play.licence_verified_name`]:[],...e()?[`free_play.ad_free_steam`]:[]];return n`
    <div class="flex flex-col gap-1.5">
      <div class="text-[10px] uppercase tracking-wider text-white/50">
        ${h(t)}
      </div>
      <ul class="flex flex-col gap-1 text-sm text-white/70">
        ${i.map(e=>n`
            <li class="flex gap-2 leading-snug">
              <span class="text-emerald-400 shrink-0" aria-hidden="true"
                >✓</span
              >
              <span>${h(e)}</span>
            </li>
          `)}
      </ul>
    </div>
  `}var D=new Set([`canceled`,`expired`,`incomplete`,`incomplete_expired`,`past_due`,`paused`,`unpaid`]),O=class extends s{constructor(...e){super(...e),this.cosmetic=null,this.steamLicence=!1,this.stacked=null,this.handleManage=async()=>{let e=await i();if(e===!1){await m(h(`account_modal.subscription_portal_failed`));return}window.open(e,`_blank`,`noopener,noreferrer`)},this.handleChangeTier=()=>{this.dispatchEvent(new CustomEvent(`request-close`,{bubbles:!0,composed:!0})),window.location.hash=`modal=store&tab=subscriptions&from=subscription`},this.handleCancel=async()=>{if(await f(this.isSteam()?this.steamText(`account_modal.cancel_subscription_confirm_steam`,`account_modal.cancel_subscription_confirm_steam_no_date`):h(`account_modal.cancel_subscription_confirm`),{heading:h(`account_modal.cancel_subscription`)})){if(!await _()){await m(h(`account_modal.cancel_subscription_failed`));return}await m(this.isSteam()?this.steamText(`account_modal.cancel_subscription_success_steam`,`account_modal.cancel_subscription_success_steam_no_date`):h(`account_modal.cancel_subscription_success`)),r(),this.reloadPage()}},this.reloadPage=()=>{window.location.reload()}}createRenderRoot(){return this}steamText(e,t){let n=this.periodEnd();return n?h(e,{date:n}):h(t)}periodEnd(){return this.sub.currentPeriodEnd?this.sub.currentPeriodEnd.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`}):null}isGranted(){return d(this.sub)}isSteam(){return this.sub.provider===`steam`}renderStatusPill(){let e=`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border`;if(this.sub.cancelAtPeriodEnd)return n`<span
        class="${e} bg-amber-500/10 border-amber-500/30 text-amber-300"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        ${h(`account_modal.sub_status_canceling`)}
      </span>`;let t=!D.has(this.sub.status),r=h(`account_modal.sub_status_${this.sub.status}`),i=r.startsWith(`account_modal.sub_status_`)?this.sub.status:r;return n`<span
      class="${e} ${t?`bg-green-500/10 border-green-500/30 text-green-300`:`bg-white/5 border-white/15 text-white/60`}"
    >
      <span
        class="w-1.5 h-1.5 rounded-full ${t?`bg-green-400`:`bg-white/40`}"
      ></span>
      ${i}
    </span>`}renderPeriodLine(e){let t=this.periodEnd();if(!t)return v;if(this.isGranted())return this.renderDateLine(h(`account_modal.sub_granted_perks_end_on`,{tier:e,date:t}),!1);if(!this.sub.cancelAtPeriodEnd){let e=this.pushedLine(t);if(e!==null)return this.renderDateLine(e,!1)}let n=this.sub.cancelAtPeriodEnd?`account_modal.sub_status_canceling_on`:`account_modal.sub_renews_on`;return this.renderDateLine(h(n,{date:t}),this.sub.cancelAtPeriodEnd)}pushedLine(e){switch(o(this.sub)){case`dlc`:return h(`account_modal.sub_next_payment_pushed_dlc`,{date:e});case`base`:return h(`account_modal.sub_next_payment_pushed_base`,{date:e});case`gift`:return h(`account_modal.sub_next_payment_pushed_gift`,{date:e});case null:return null}}renderDateLine(e,t){return n`<div
      class="flex items-center gap-2 text-sm ${t?`text-amber-200/80`:`text-white/50`}"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="w-4 h-4 shrink-0"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="3" x2="8" y2="7" />
        <line x1="16" y1="3" x2="16" y2="7" />
      </svg>
      <span>${e}</span>
    </div>`}renderPerk(e,t){return n`
      <div
        class="flex items-center gap-3 rounded-lg bg-white/5 border border-white/10 px-3 py-2.5"
      >
        <plutonium-icon .size=${24}></plutonium-icon>
        <div class="flex flex-col min-w-0">
          <span class="text-sm font-bold text-white leading-tight"
            >${e.toLocaleString()}</span
          >
          <span
            class="text-[10px] uppercase tracking-wider text-white/50 leading-tight"
            >${h(t)}</span
          >
        </div>
      </div>
    `}renderManageOnWeb(){return n`
      <p class="text-[11px] text-center text-white/40 leading-snug">
        ${h(`account_modal.manage_subscription_on_web`)}
      </p>
    `}renderGrantedNote(e){return g(this.sub)?n`
      <div class="flex flex-col gap-3">
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${h(`account_modal.sub_granted_from_purchase`,{tier:e})}
        </p>
        ${E(`free_play.after_grant_heading`,this.steamLicence)}
      </div>
    `:n`
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${h(`account_modal.sub_granted_indefinite`)}
        </p>
      `}renderSteamActions(){let e=n`<o-button
      class="flex-1 min-w-[8rem]"
      variant="secondary"
      width="block"
      size="md"
      translationKey="account_modal.manage_subscription"
      @click=${this.handleManage}
    ></o-button>`;return this.sub.cancelAtPeriodEnd?n`<div class="flex flex-col gap-2">
        ${e}
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${this.steamText(`account_modal.manage_subscription_on_steam_ending`,`account_modal.manage_subscription_on_steam_ending_no_date`)}
        </p>
      </div>`:n`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          ${v}
          ${e}
        </div>
        ${n`<p
      class="text-[11px] text-center text-white/40 leading-snug"
    >
      ${h(`account_modal.manage_subscription_on_steam_no_tier_change`)}
    </p>`}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${h(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}billingHidden(){return!this.isGranted()&&c()}renderActions(e){if(this.isGranted())return this.renderGrantedNote(e);if(this.isSteam())return this.renderSteamActions();let t=S();return this.sub.status===`past_due`?n`
        <div class="flex flex-col gap-2">
          <p class="text-sm text-amber-200/80 leading-snug">
            ${h(`account_modal.sub_past_due_note`,{tier:e})}
          </p>
          ${t?this.renderManageOnWeb():n`<o-button
                  variant="primary"
                  width="block"
                  size="md"
                  translationKey="store.manage_billing"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
      `:this.sub.cancelAtPeriodEnd?t?this.renderManageOnWeb():n`
        <o-button
          variant="primary"
          width="block"
          size="md"
          translationKey="account_modal.reactivate_subscription"
          @click=${this.handleManage}
        ></o-button>
      `:n`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          <o-button
            class="flex-1 min-w-[8rem]"
            variant="primary"
            width="block"
            size="md"
            translationKey="account_modal.change_tier"
            @click=${this.handleChangeTier}
          ></o-button>
          ${t?v:n`<o-button
                  class="flex-1 min-w-[8rem]"
                  variant="secondary"
                  width="block"
                  size="md"
                  translationKey="account_modal.manage_subscription"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
        ${t?this.renderManageOnWeb():v}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${h(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}paidSummary(e){let t=this.periodEnd();if(t===null||this.sub.cancelAtPeriodEnd||D.has(this.sub.status)||o(this.sub)!==null)return null;let n=c()?void 0:this.cosmetic?.product?.price;return[e,h(`account_modal.sub_next_payment`,{date:t}),...n?[h(`account_modal.sub_price_monthly`,{price:n})]:[]].join(` · `)}giftSummary(e){let t=this.periodEnd(),n=this.cosmetic?.dailyHardCurrency??0;return[g(this.sub)?h(`account_modal.sub_gift_from_steam`,{tier:e}):h(`account_modal.sub_gift_free`,{tier:e}),...t?[h(`account_modal.sub_gift_ends`,{date:t})]:[],...n>0?[h(`account_modal.sub_gift_daily`,{amount:n.toLocaleString()})]:[]].join(` · `)}renderStacked(e){let t=this.stacked===`paid`?this.paidSummary(e):this.giftSummary(e);return n`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <div class="text-base font-bold text-white leading-snug min-w-0">
            ${t??e}
          </div>
          ${this.renderStatusPill()}
        </div>
        ${t===null?this.renderPeriodLine(e):v}
        ${this.stacked===`paid`&&!this.billingHidden()?n`<div class="border-t border-white/10 pt-4">
                ${this.renderActions(e)}
              </div>`:v}
      </div>
    `}render(){let{sub:e,cosmetic:r}=this,i=t(`subscriptions`,r?.name??e.tier);return this.stacked===null?n`
      <div class="flex flex-col gap-4">
        <div
          class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
        >
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex flex-col gap-1 min-w-0">
              <div class="text-xl font-bold text-white leading-tight">
                ${i}
              </div>
              ${r?.product?.price&&!c()?n`<div class="text-sm text-white/50">
                      ${h(`account_modal.sub_price_monthly`,{price:r.product.price})}
                    </div>`:``}
            </div>
            ${this.renderStatusPill()}
          </div>

          ${r?.description?n`<p class="text-sm text-white/70 leading-relaxed">
                  ${r.description}
                </p>`:``}
          ${r?n`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${this.renderPerk(r.hardCurrencySignupBonus,`cosmetics.per_month`)}
                  ${this.renderPerk(r.dailyHardCurrency,`cosmetics.per_day`)}
                </div>`:``}
          ${this.renderPeriodLine(i)}
          ${this.billingHidden()?v:n`<div class="border-t border-white/10 pt-4">
                  ${this.renderActions(i)}
                </div>`}
        </div>
      </div>
    `:this.renderStacked(i)}};l([u({type:Object})],O.prototype,`sub`,void 0),l([u({type:Object})],O.prototype,`cosmetic`,void 0),l([u({type:Boolean})],O.prototype,`steamLicence`,void 0),l([u({type:String})],O.prototype,`stacked`,void 0),O=l([b(`subscription-panel`)],O);var k=class extends w{constructor(...e){super(...e),this.routerName=`subscription`,this.titleKey=`subscription_modal.title`,this.cosmetics=null}renderSignedIn(e){let t=e.player.pastDueSubscription,r=y(e.player)??(t?{tier:t.tier,status:`past_due`,currentPeriodEnd:null,cancelAtPeriodEnd:!1,provider:`stripe`}:null),i=p(e.player);if(!r&&!i)return n`
        <div class="p-6">
          <div
            class="bg-white/5 rounded-xl border border-white/10 p-8 text-center flex flex-col items-center gap-4"
          >
            <p class="text-white/60 text-sm">
              ${h(`subscription_modal.none`)}
            </p>
            <div class="w-full text-left rounded-lg bg-white/5 px-4 py-3">
              ${e.steamLicence?E(`free_play.licence_heading`,!0):E(`free_play.free_heading`)}
            </div>
            ${c()?v:n`<o-button
                    variant="primary"
                    size="md"
                    translationKey="subscription_modal.browse"
                    @click=${()=>{this.close(),window.location.hash=`modal=store&tab=subscriptions&from=subscription`}}
                  ></o-button>`}
          </div>
        </div>
      `;let a=r!==null&&i!==null,o=(t,r)=>n`
      <subscription-panel
        .sub=${t}
        .cosmetic=${C(this.cosmetics,t.tier)}
        .steamLicence=${e.steamLicence}
        .stacked=${a?r:null}
        @request-close=${()=>this.close()}
      ></subscription-panel>
    `;return n`
      <div class="custom-scrollbar mr-1">
        <div class="p-6 flex flex-col gap-4">
          ${r?o(r,`paid`):``} ${i?o(i,`gift`):``}
        </div>
      </div>
    `}onOpenExtra(){a().then(e=>{this.cosmetics=e})}};l([x()],k.prototype,`cosmetics`,void 0),k=l([b(`subscription-modal`)],k);export{k as SubscriptionModal};