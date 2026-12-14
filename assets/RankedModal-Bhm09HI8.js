import{Eo as e,Fs as t,Io as n,Jr as r,Ns as i,Oa as a,Oo as o,Po as s,Xn as c,Xr as l,Zn as u,Zs as d,bo as f,bs as p,jo as m,qr as h,wo as g}from"./index-ikRtzqIa.js";import{n as _}from"./FfaSeason-Bi6C5tRv.js";var v=class extends u{isRankedEligible(){return a(this.userMeResponse)||this.portalSignedIn}constructor(){super(),this.routerName=`ranked`,this.elo=`...`,this.elo2v2=`...`,this.userMeResponse=!1,this.errorMessage=null,this.loading=!0,this.showTrustRequired=!1,this.portalSignedIn=!1,this.casualHours=null,this.season=null,this.casualTimer=null,this.handleUserMeResponse=e=>{this.errorMessage=null,this.userMeResponse=e.detail,this.updateElo()},this.hoursRequest=0,this.id=`page-ranked`}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse)}disconnectedCallback(){this.stopCasualTimer(),document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}updateElo(){if(this.errorMessage){this.elo=p(`map_component.error`),this.elo2v2=p(`map_component.error`);return}if(this.isRankedEligible()){let e=this.userMeResponse?this.userMeResponse.player.leaderboard:void 0,t=p(`matchmaking_modal.no_elo`);this.elo=e?.oneVone?.elo??t,this.elo2v2=e?.twoVtwo?.elo??t}}onClose(){this.stopCasualTimer(),this.hoursRequest++}stopCasualTimer(){this.casualTimer!==null&&(clearInterval(this.casualTimer),this.casualTimer=null)}async loadCasualHours(){let e=++this.hoursRequest,t=await i();e===this.hoursRequest&&(this.casualHours=t)}async onOpen(){this.loadCasualHours(),t().then(e=>this.season=e),this.stopCasualTimer(),this.casualTimer=setInterval(()=>void this.loadCasualHours(),6e4),this.loading=!0,this.showTrustRequired=!1,this.elo=`...`,this.elo2v2=`...`,this.errorMessage=null;try{let e=await d();this.userMeResponse=e,this.portalSignedIn=n.isOnGamePortal()&&await n.getUserProfile()!==null}catch(e){console.warn(`Failed to fetch user profile for ranked modal`,e),this.userMeResponse=!1,this.errorMessage=p(`map_component.error`),this.elo=p(`map_component.error`),this.elo2v2=p(`map_component.error`)}finally{this.loading=!1,this.updateElo()}}createRenderRoot(){return this}renderHeaderSlot(){return c({title:p(`mode_selector.ranked_title`),onBack:()=>this.close(),ariaLabel:p(`common.back`)})}renderBody(){return s`
      <div class="custom-scrollbar p-6">
        ${this.renderSeasonLine()}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderCard(p(`mode_selector.ranked_1v1_title`),this.errorMessage??(this.isRankedEligible()?p(`matchmaking_modal.elo`,{elo:this.elo}):p(`mode_selector.ranked_title`)),()=>this.handleRanked(`1v1`))}
          ${this.renderCard(p(`mode_selector.ranked_2v2_title`),this.errorMessage??(this.isRankedEligible()?p(`matchmaking_modal.elo`,{elo:this.elo2v2}):p(`mode_selector.ranked_title`)),()=>this.handleRanked(`2v2`))}
          ${this.renderCard(p(`mode_selector.ranked_clanwars_title`),this.errorMessage??p(`mode_selector.ranked_clanwars_subtitle`),()=>this.handleRanked(`clanwars`),!0)}
        </div>
        <p class="mt-6 text-xs text-white/60 leading-relaxed text-center">
          ${p(`mode_selector.ranked_pairing_note`)}
        </p>
        ${this.renderCasual()}
        ${this.showTrustRequired?r(this.isRankedEligible(),()=>this.showTrustRequired=!1,`ranked`):``}
      </div>
    `}renderSeasonLine(){if(this.season===null)return m;let{number:e,startDate:t,endDate:n}=this.season;return s`<p
      data-season-line
      class="mb-4 text-center text-sm font-bold uppercase tracking-wider text-aquarius"
    >
      ${n===null?p(`ranked_modal.season_running`,{n:e}):p(`ranked_modal.season_days_left`,{n:e,days:_(t,n,new Date).daysLeft})}
    </p>`}renderCasual(){let e=this.casualHours,t=e?.open===!0,n=t?p(`ranked_modal.casual_open_until`,{time:b(e.closesAt)}):e?.opensAt?p(`ranked_modal.casual_opens_in`,{time:y(new Date(e.opensAt).getTime()-Date.now())}):p(`ranked_modal.casual_closed`);return s`
      <h3
        class="mt-8 mb-3 text-sm font-bold text-white/80 uppercase tracking-widest text-center"
      >
        ${p(`ranked_modal.casual_title`)}
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderCard(p(`ranked_modal.casual_1v1`),n,()=>this.handleRanked(`casual1v1`),!1,!t)}
        ${this.renderCard(p(`ranked_modal.casual_2v2`),n,()=>this.handleRanked(`casual2v2`),!1,!t)}
      </div>
    `}renderCard(e,t,n,r=!1,i){let a=this.trustKnown()?h(l(this.userMeResponse),{tooltipTitle:p(`mode_selector.ranked_trust_tooltip_title`)}):``;return s`
      <button
        @click=${n}
        ?disabled=${i===!0}
        data-casual=${i===void 0?m:``}
        class="${r?`sm:col-span-2 `:``}disabled:opacity-50 disabled:pointer-events-none relative flex flex-col w-full h-28 sm:h-32 rounded-2xl bg-malibu-blue border-0 transition-all duration-200 hover:bg-aquarius hover:scale-[1.03] hover:shadow-[var(--shadow-action-card-hover)] active:bg-malibu-blue/80 active:scale-[0.98] p-6 items-center justify-center gap-3"
      >
        <div class="flex flex-col items-center gap-1 text-center">
          <h3
            class="text-lg sm:text-xl font-bold text-white uppercase tracking-widest leading-tight"
          >
            ${e}
          </h3>
          <p
            class="text-xs text-white/80 uppercase tracking-wider whitespace-pre-line leading-tight"
          >
            ${t}
          </p>
        </div>
        ${a}
      </button>
    `}trustKnown(){return!this.loading&&this.errorMessage===null}async handleRanked(e){if(this.trustKnown()&&!l(this.userMeResponse)){this.showTrustRequired=!0;return}if(await f()===!1){this.close(),window.showPage?.(`page-account`);return}document.dispatchEvent(new CustomEvent(`open-matchmaking`,{detail:{mode:e}}))}};g([e()],v.prototype,`elo`,void 0),g([e()],v.prototype,`elo2v2`,void 0),g([e()],v.prototype,`userMeResponse`,void 0),g([e()],v.prototype,`errorMessage`,void 0),g([e()],v.prototype,`loading`,void 0),g([e()],v.prototype,`showTrustRequired`,void 0),g([e()],v.prototype,`portalSignedIn`,void 0),g([e()],v.prototype,`casualHours`,void 0),g([e()],v.prototype,`season`,void 0),v=g([o(`ranked-modal`)],v);function y(e){let t=Math.max(1,Math.ceil(e/6e4)),n=Math.floor(t/60),r=t%60;return n>0?p(`ranked_modal.wait_hours_minutes`,{h:n,m:r}):p(`ranked_modal.wait_minutes`,{m:r})}function b(e){return e===null?``:p(`ranked_modal.time_utc`,{time:e.slice(11,16)})}export{v as RankedModal,y as formatWait};