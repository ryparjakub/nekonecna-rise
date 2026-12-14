import{Ao as e,Co as t,Da as n,Do as r,Fo as i,Jr as a,Ms as o,No as s,Ps as c,To as l,Xn as u,Xr as d,Xs as f,Zn as p,qr as m,yo as h,ys as g}from"./index-DWDyjfBm.js";import{n as _}from"./FfaSeason-Bi6C5tRv.js";var v=class extends p{isRankedEligible(){return n(this.userMeResponse)||this.portalSignedIn}constructor(){super(),this.routerName=`ranked`,this.elo=`...`,this.elo2v2=`...`,this.userMeResponse=!1,this.errorMessage=null,this.loading=!0,this.showTrustRequired=!1,this.portalSignedIn=!1,this.casualHours=null,this.season=null,this.casualTimer=null,this.handleUserMeResponse=e=>{this.errorMessage=null,this.userMeResponse=e.detail,this.updateElo()},this.hoursRequest=0,this.id=`page-ranked`}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse)}disconnectedCallback(){this.stopCasualTimer(),document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}updateElo(){if(this.errorMessage){this.elo=g(`map_component.error`),this.elo2v2=g(`map_component.error`);return}if(this.isRankedEligible()){let e=this.userMeResponse?this.userMeResponse.player.leaderboard:void 0,t=g(`matchmaking_modal.no_elo`);this.elo=e?.oneVone?.elo??t,this.elo2v2=e?.twoVtwo?.elo??t}}onClose(){this.stopCasualTimer(),this.hoursRequest++}stopCasualTimer(){this.casualTimer!==null&&(clearInterval(this.casualTimer),this.casualTimer=null)}async loadCasualHours(){let e=++this.hoursRequest,t=await o();e===this.hoursRequest&&(this.casualHours=t)}async onOpen(){this.loadCasualHours(),c().then(e=>this.season=e),this.stopCasualTimer(),this.casualTimer=setInterval(()=>void this.loadCasualHours(),6e4),this.loading=!0,this.showTrustRequired=!1,this.elo=`...`,this.elo2v2=`...`,this.errorMessage=null;try{let e=await f();this.userMeResponse=e,this.portalSignedIn=i.isOnGamePortal()&&await i.getUserProfile()!==null}catch(e){console.warn(`Failed to fetch user profile for ranked modal`,e),this.userMeResponse=!1,this.errorMessage=g(`map_component.error`),this.elo=g(`map_component.error`),this.elo2v2=g(`map_component.error`)}finally{this.loading=!1,this.updateElo()}}createRenderRoot(){return this}renderHeaderSlot(){return u({title:g(`mode_selector.ranked_title`),onBack:()=>this.close(),ariaLabel:g(`common.back`)})}renderBody(){return s`
      <div class="custom-scrollbar p-6">
        ${this.renderSeasonLine()}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderCard(g(`mode_selector.ranked_1v1_title`),this.errorMessage??(this.isRankedEligible()?g(`matchmaking_modal.elo`,{elo:this.elo}):g(`mode_selector.ranked_title`)),()=>this.handleRanked(`1v1`))}
          ${this.renderCard(g(`mode_selector.ranked_2v2_title`),this.errorMessage??(this.isRankedEligible()?g(`matchmaking_modal.elo`,{elo:this.elo2v2}):g(`mode_selector.ranked_title`)),()=>this.handleRanked(`2v2`))}
          ${this.renderCard(g(`mode_selector.ranked_clanwars_title`),this.errorMessage??g(`mode_selector.ranked_clanwars_subtitle`),()=>this.handleRanked(`clanwars`),!0)}
        </div>
        <p class="mt-6 text-xs text-white/60 leading-relaxed text-center">
          ${g(`mode_selector.ranked_pairing_note`)}
        </p>
        ${this.renderCasual()}
        ${this.showTrustRequired?a(this.isRankedEligible(),()=>this.showTrustRequired=!1,`ranked`):``}
      </div>
    `}renderSeasonLine(){if(this.season===null)return e;let{number:t,startDate:n,endDate:r}=this.season;return s`<p
      data-season-line
      class="mb-4 text-center text-sm font-bold uppercase tracking-wider text-aquarius"
    >
      ${r===null?g(`ranked_modal.season_running`,{n:t}):g(`ranked_modal.season_days_left`,{n:t,days:_(n,r,new Date).daysLeft})}
    </p>`}renderCasual(){let e=this.casualHours,t=e?.open===!0,n=t?g(`ranked_modal.casual_open_until`,{time:b(e.closesAt)}):e?.opensAt?g(`ranked_modal.casual_opens_in`,{time:y(new Date(e.opensAt).getTime()-Date.now())}):g(`ranked_modal.casual_closed`);return s`
      <h3
        class="mt-8 mb-3 text-sm font-bold text-white/80 uppercase tracking-widest text-center"
      >
        ${g(`ranked_modal.casual_title`)}
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderCard(g(`ranked_modal.casual_1v1`),n,()=>this.handleRanked(`casual1v1`),!1,!t)}
        ${this.renderCard(g(`ranked_modal.casual_2v2`),n,()=>this.handleRanked(`casual2v2`),!1,!t)}
      </div>
    `}renderCard(t,n,r,i=!1,a){let o=this.trustKnown()?m(d(this.userMeResponse),{tooltipTitle:g(`mode_selector.ranked_trust_tooltip_title`)}):``;return s`
      <button
        @click=${r}
        ?disabled=${a===!0}
        data-casual=${a===void 0?e:``}
        class="${i?`sm:col-span-2 `:``}disabled:opacity-50 disabled:pointer-events-none relative flex flex-col w-full h-28 sm:h-32 rounded-2xl bg-malibu-blue border-0 transition-all duration-200 hover:bg-aquarius hover:scale-[1.03] hover:shadow-[var(--shadow-action-card-hover)] active:bg-malibu-blue/80 active:scale-[0.98] p-6 items-center justify-center gap-3"
      >
        <div class="flex flex-col items-center gap-1 text-center">
          <h3
            class="text-lg sm:text-xl font-bold text-white uppercase tracking-widest leading-tight"
          >
            ${t}
          </h3>
          <p
            class="text-xs text-white/80 uppercase tracking-wider whitespace-pre-line leading-tight"
          >
            ${n}
          </p>
        </div>
        ${o}
      </button>
    `}trustKnown(){return!this.loading&&this.errorMessage===null}async handleRanked(e){if(this.trustKnown()&&!d(this.userMeResponse)){this.showTrustRequired=!0;return}if(await h()===!1){this.close(),window.showPage?.(`page-account`);return}document.dispatchEvent(new CustomEvent(`open-matchmaking`,{detail:{mode:e}}))}};t([l()],v.prototype,`elo`,void 0),t([l()],v.prototype,`elo2v2`,void 0),t([l()],v.prototype,`userMeResponse`,void 0),t([l()],v.prototype,`errorMessage`,void 0),t([l()],v.prototype,`loading`,void 0),t([l()],v.prototype,`showTrustRequired`,void 0),t([l()],v.prototype,`portalSignedIn`,void 0),t([l()],v.prototype,`casualHours`,void 0),t([l()],v.prototype,`season`,void 0),v=t([r(`ranked-modal`)],v);function y(e){let t=Math.max(1,Math.ceil(e/6e4)),n=Math.floor(t/60),r=t%60;return n>0?g(`ranked_modal.wait_hours_minutes`,{h:n,m:r}):g(`ranked_modal.wait_minutes`,{m:r})}function b(e){return e===null?``:g(`ranked_modal.time_utc`,{time:e.slice(11,16)})}export{v as RankedModal,y as formatWait};