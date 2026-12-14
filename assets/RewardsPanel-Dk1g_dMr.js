import{Cl as e,Co as t,Do as n,Eo as r,Es as i,Fo as a,No as o,Oo as s,To as c,Ts as l,X as u,Xs as d,Zs as f,xo as p,ys as m}from"./index-DWDyjfBm.js";import"./CapIcon-DhrAoU_b.js";import"./PlutoniumIcon-B_k7qIxO.js";var h=class extends s{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(t){if(!this.claiming){this.claiming=!0;try{let n=await i(t.id);if(n===!1){await p(m(`account_modal.claim_failed`));return}if(f(),n!==`not_found`&&`held`in n){let r=await d(),i=r===!1?this.rewards:r.player.rewards??[];this.emitChanged({currency:r===!1?null:r.player.currency??null,rewards:i.map(r=>r.id===t.id&&e(r)?{...r,held:n.held}:r)});return}if(n===`not_found`){let e=await d();this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:e===!1?this.rewards.filter(e=>e.id!==t.id):e.player.rewards??[]});return}this.emitChanged({currency:n.currency,rewards:this.rewards.filter(e=>e.id!==t.id)})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let e=await l();if(e===!1){await p(m(`account_modal.claim_failed`));return}f(),this.emitChanged({currency:e.currency,rewards:e.held})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(e){let t=u(e.reason);return t===void 0?e.note?e.note:e.reason===`subscription_signup_bonus`?m(`account_modal.reward_signup_bonus`):e.reason===`subscription_monthly_bonus`?m(`account_modal.reward_monthly_bonus`):e.reason===`subscription_daily`?m(`account_modal.reward_daily`):e.reason:m(t)}renderReward(t){let n=t.currencyType===`hard`;return o`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${n?o`<plutonium-icon .size=${20}></plutonium-icon>`:o`<cap-icon .size=${20}></cap-icon>`}
          <div class="flex flex-col min-w-0">
            <span
              class="text-sm font-bold ${n?`text-green-400`:`text-amber-700`}"
              >+${this.formatAmount(t.amount)}</span
            >
            <span class="text-xs text-white/60 truncate"
              >${this.rewardLabel(t)}</span
            >
          </div>
        </div>
        ${e(t)?o`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(t)}
              ></o-button>`:o`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${t.held===`trust`?m(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=a.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let t=this.rewards.filter(t=>!e(t)),n=new Set;return t.some(e=>e.held===`trust`)&&n.add(this.trustNoteKey()),t.some(e=>e.held!==`trust`)&&n.add(this.otherHoldNoteKey()),[...n].map(e=>o`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${m(e)}
        </p>`)}render(){if(this.rewards.length===0)return o``;let t=this.rewards.filter(e);return o`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${m(`account_modal.unclaimed_rewards`)}
          </h3>
          ${t.length>1?o`<o-button
                  variant="primary"
                  size="xs"
                  translationKey="account_modal.claim_all"
                  .disable=${this.claiming}
                  @click=${this.handleClaimAll}
                ></o-button>`:``}
        </div>
        <div class="flex flex-col gap-2">
          ${this.rewards.map(e=>this.renderReward(e))}
        </div>
        ${this.renderHeldNotes()}
      </div>
    `}};t([r({type:Array})],h.prototype,`rewards`,void 0),t([r({type:Boolean})],h.prototype,`signedIn`,void 0),t([c()],h.prototype,`claiming`,void 0),h=t([n(`rewards-panel`)],h);