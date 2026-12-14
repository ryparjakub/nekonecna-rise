import{Ar as e,Eo as t,Gc as n,Gr as r,Ho as i,Hr as a,Io as o,Jr as s,Kc as c,Kr as ee,Lc as l,Mu as u,Oo as te,Po as d,Ru as f,Sr as ne,Su as re,Uu as p,Wr as ie,Xn as ae,Xr as oe,Yr as se,Zn as ce,Zo as le,_r as ue,bs as m,io as de,jo as h,ls as fe,qc as pe,tr as me,ts as he,vr as ge,wo as g,wu as _e,xr as ve,yr as ye}from"./index-ikRtzqIa.js";import{t as _}from"./StyledSelect-BVTYQyLE.js";import{t as be}from"./repeat-DKh1UKsO.js";var v=[`ffa`,`teams`,`hvn`],y=[`public`,`hosted`],b=[re,f,u],x=[`2`,`3`,`4`,`5`,`6`,`7`,`8`],xe=[...b,...x],Se=p.map(e=>e.type),S={modes:[],sources:[],maps:[],teamConfigs:[],hideEmpty:!1,minJoined:null,maxJoined:null,minCapacity:null,maxCapacity:null,minTeamSize:null,maxTeamSize:null},Ce={[re]:2,[f]:3,[u]:4};function we(e){let t=e.gameConfig,n=t?.maxPlayers??null,r=t?.playerTeams,i=e.publicGameType===`hosted`?`hosted`:`public`,a=e.numClients??0;if(t?.gameMode!==_e.Team)return{mode:`ffa`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};if(r===`Humans Vs Nations`)return{mode:`hvn`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};let o=null,s=null,c=null;if(typeof r==`number`)o=String(r),s=r,c=n!==null&&r>0?Math.floor(n/r):null;else if(typeof r==`string`){let e=Ce[r];e!==void 0&&(o=r,c=e,s=n===null?null:Math.floor(n/e))}return{mode:`teams`,source:i,joined:a,capacity:n,teamConfig:o,teamCount:s,teamSize:c}}function C(e){return e?Object.values(e).flat().filter(e=>e!==void 0):[]}function w(e,t,n){return t===null&&n===null?!0:!(e===null||t!==null&&e<t||n!==null&&e>n)}function Te(e,t){let n=we(e);return!(t.modes.length>0&&!t.modes.includes(n.mode)||t.sources.length>0&&!t.sources.includes(n.source)||t.maps.length>0&&!t.maps.includes(e.gameConfig?.gameMap??``)||t.teamConfigs.length>0&&(n.teamConfig===null||!t.teamConfigs.includes(n.teamConfig))||t.hideEmpty&&n.joined===0||!w(n.joined,t.minJoined,t.maxJoined)||!w(n.capacity,t.minCapacity,t.maxCapacity)||!w(n.teamSize,t.minTeamSize,t.maxTeamSize))}function Ee(e,t){return e.startsAt===void 0&&t.startsAt===void 0?0:e.startsAt===void 0?1:t.startsAt===void 0?-1:e.startsAt-t.startsAt}function De(e,t){return e.filter(e=>Te(e,t)).sort(Ee)}function T(e){let t=l.currentPlayerId();return t===null?e:`${e}:${t}`}function E(){if(l.currentPlayerId()===null)return;let e=T(D);if(localStorage.getItem(e)!==null)return;let t=localStorage.getItem(D);if(t===null)return;let n=localStorage.getItem(O),r=T(O);try{localStorage.setItem(e,t),n!==null&&localStorage.setItem(r,n)}catch(t){throw localStorage.removeItem(e),n!==null&&localStorage.removeItem(r),t}localStorage.removeItem(D),n!==null&&localStorage.removeItem(O)}var D=`detailed-view-filter-profiles`,O=`detailed-view-default-filter-profile`,Oe=32;function k(e,t){return Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))].filter(e=>t.includes(e)).sort((e,n)=>t.indexOf(e)-t.indexOf(n)):[]}function A(e){if(typeof e!=`number`||!Number.isFinite(e))return null;let t=Math.floor(e);return t<0?null:t}function j(e){if(typeof e!=`object`||!e)return{...S};let t=e;return{modes:k(t.modes,v),sources:k(t.sources,y),maps:k(t.maps,Se),teamConfigs:k(t.teamConfigs,xe),hideEmpty:t.hideEmpty===!0,minJoined:A(t.minJoined),maxJoined:A(t.maxJoined),minCapacity:A(t.minCapacity),maxCapacity:A(t.maxCapacity),minTeamSize:A(t.minTeamSize),maxTeamSize:A(t.maxTeamSize)}}function M(){return Object.create(null)}function N(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function P(){let e;try{E();let t=localStorage.getItem(T(D));if(t===null)return M();e=JSON.parse(t)}catch(e){return console.warn(`Failed to read saved lobby filter profiles`,e),M()}if(typeof e!=`object`||!e||Array.isArray(e))return M();let t=M();for(let[n,r]of Object.entries(e))t[n]=j(r);return t}function F(e){try{localStorage.setItem(T(D),JSON.stringify(e))}catch(e){console.warn(`Failed to save lobby filter profiles`,e)}}function ke(e,t){let n=e.trim().slice(0,Oe),r=P();return n===``||!N(r,n)&&Object.keys(r).length>=20?r:(r[n]=j(t),F(r),r)}function Ae(e){let t=P();return N(t,e)?(delete t[e],F(t),I()===e&&R(``),t):t}function I(){try{return E(),localStorage.getItem(T(`detailed-view-default-filter-profile`))??``}catch(e){return console.warn(`Failed to read default lobby filter profile`,e),``}}function L(e){let t=I();return N(e,t)?t:``}function R(e){try{e===``?localStorage.removeItem(T(O)):localStorage.setItem(T(O),e)}catch(e){console.warn(`Failed to save default lobby filter profile`,e)}}var z=[`ffa`,`team`,`special`],B=12,V=`all`,H=`h-40`,je=160,U=20,W=`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors`,G=`bg-malibu-blue text-white border-malibu-blue`,K=`bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white`,Me=`block text-sm font-bold uppercase tracking-widest text-white`,q=`block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5`,J=`px-2 py-1.5 rounded-lg bg-black/30 border border-white/10 text-white text-xs focus:outline-none focus:border-malibu-blue`,Y=`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition-colors`,X=class extends ce{constructor(){super(),this.routerName=`detailed-view`,this.lobbies=null,this.filters={...S},this.showFilters=!1,this.mapQuery=``,this.profiles={},this.selectedProfile=``,this.defaultProfile=``,this.profileName=``,this.desktopUpdateState=null,this.viewerTrusted=!1,this.viewerSignedIn=!1,this.showTrustRequired=!1,this.desktopSessionState=null,this.serverTimeOffset=0,this.countdownTimer=null,this.lobbySocket=new e(e=>{this.lobbies=e,this.serverTimeOffset=i(e.serverTime);for(let t of C(e.games))ee.ensure(t.gameConfig?.gameMap,()=>this.requestUpdate())}),this.appliedForAccount=void 0,this.onDesktopUpdateState=e=>{this.desktopUpdateState=e.detail},this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onDesktopSessionState=e=>{this.desktopSessionState=e.detail},this.slotTops=new Map,this.id=`page-detailed-view`,this.activeTab=V}modalConfig(){return{tabs:[...z.map(e=>({key:e,label:m(`detailed_view.pane_${e}`)})),{key:V,label:m(`detailed_view.tab_all`)}]}}loadAccountProfiles(){this.profiles=P(),this.defaultProfile=L(this.profiles);let e=l.currentPlayerId();this.appliedForAccount!==e&&(this.appliedForAccount=e,this.filters={...S},this.selectedProfile=``,this.profileName=``,this.applyProfile(this.defaultProfile))}onOpen(){this.loadAccountProfiles(),this.lobbySocket.start(),this.countdownTimer??=window.setInterval(()=>this.requestUpdate(),1e3)}onClose(){this.lobbySocket.stop(),this.lobbies=null,this.countdownTimer!==null&&(clearInterval(this.countdownTimer),this.countdownTimer=null)}connectedCallback(){super.connectedCallback(),document.addEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.addEventListener(`userMeResponse`,this.onUserMe);let e=ye();e!==null&&this.applyUserMe(e.response),c()&&(this.desktopUpdateState=n()),pe()&&(this.desktopSessionState=de()),document.addEventListener(`desktop-session-state`,this.onDesktopSessionState)}disconnectedCallback(){document.removeEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.removeEventListener(`userMeResponse`,this.onUserMe),document.removeEventListener(`desktop-session-state`,this.onDesktopSessionState),this.onClose(),super.disconnectedCallback()}applyUserMe(e){this.viewerSignedIn=se(e),this.viewerTrusted=oe(e),this.loadAccountProfiles(),o.isOnGamePortal()&&o.getUserProfile().then(e=>{e!==null&&(this.viewerSignedIn=!0)})}slotElements(){return Array.from(this.querySelectorAll(`[data-lobby-slot]`))}willUpdate(e){super.willUpdate(e),this.slotTops=new Map(this.slotElements().map(e=>[e.dataset.lobbySlot??``,e.getBoundingClientRect().top]))}updated(){if(!me())for(let e of this.slotElements()){let t=this.slotTops.get(e.dataset.lobbySlot??``);if(t===void 0)continue;let n=t-e.getBoundingClientRect().top;Math.abs(n)<1||(e.style.transition=`none`,e.style.transform=`translateY(${n}px)`,requestAnimationFrame(()=>{e.style.transition=`transform ${je}ms ease-out`,e.style.transform=``}))}}createRenderRoot(){return this}renderHeaderSlot(){let e=this.activeFilterCount();return ae({title:m(`detailed_view.title`),onBack:()=>this.close(),ariaLabel:m(`common.back`),rightContent:d`<o-button
        variant=${this.showFilters?`primary`:`secondary`}
        size="sm"
        title=${e>0?m(`detailed_view.filters_with_count`,{count:e}):m(`detailed_view.filters`)}
        @click=${()=>this.showFilters=!this.showFilters}
      ></o-button>`})}renderBody(e){if(this.lobbies===null)return this.renderLoadingSpinner();let t=C(this.lobbies.games),n=De(t,this.filters),r=(e,t)=>e.filter(e=>e.publicGameType===t);return d`
      <div class="custom-scrollbar p-4 lg:p-6 flex flex-col gap-4">
        ${this.showTrustRequired?s(this.viewerSignedIn,()=>this.showTrustRequired=!1):h}
        ${this.showFilters?this.renderFilterPanel():h}
        ${n.length===0?d`<p class="py-12 text-center text-sm text-white/50">
                ${m(`detailed_view.no_lobbies`)}
              </p>`:e===V?d`
                  <!-- One pane per scheduled bucket, cards stacked within it. -->
                  <div
                    class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start"
                  >
                    ${z.map(e=>this.renderPane(m(`detailed_view.pane_${e}`),r(n,e),r(t,e).length))}
                  </div>
                  ${this.renderHostedPane(r(n,`hosted`))}
                `:this.renderTypeTab(r(n,e),r(t,e).length)}
      </div>
    `}renderTypeTab(e,t){let n=Math.max(0,B-t);return e.length===0&&n===0?d`<p class="py-12 text-center text-sm text-white/50">
        ${m(`detailed_view.pane_empty`)}
      </p>`:d`
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderSlots(e,n)}
      </div>
    `}paneHeading(e,t){return m(`detailed_view.pane_heading`,{name:e,count:t})}renderPane(e,t,n){let r=Math.max(0,B-n);return d`
      <section class="flex flex-col gap-2 min-w-0">
        <h3 class="${Me}">
          ${this.paneHeading(e,t.length)}
        </h3>
        <div class="flex flex-col gap-4">
          ${t.length===0&&r===0?d`<p
                  class="py-6 text-center text-xs text-white/30 rounded-xl border border-dashed border-white/10"
                >
                  ${m(`detailed_view.pane_empty`)}
                </p>`:h}
          ${this.renderSlots(t,r)}
        </div>
      </section>
    `}renderSlots(e,t){return d`
      ${be(e,e=>e.gameID,e=>d`<div class="${H}" data-lobby-slot=${e.gameID}>
            ${this.renderCard(e)}
          </div>`)}
      ${Array.from({length:t},()=>this.renderSpawningSlot())}
    `}renderSpawningSlot(){return d`
      <div
        class="${H} flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface border border-white/10"
      >
        <span
          class="w-8 h-8 border-[3px] border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
        ></span>
        <span class="text-xs uppercase tracking-widest text-white/50">
          ${m(`detailed_view.spawning`)}
        </span>
      </div>
    `}renderHostedPane(e){return e.length===0?h:d`
      <section class="flex flex-col gap-2">
        <h3 class="${Me}">
          ${this.paneHeading(m(`detailed_view.pane_hosted`),e.length)}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderSlots(e,0)}
        </div>
      </section>
    `}renderCard(e){let t=e.gameConfig;if(!t)return h;let n=e.startsAt??e.autoStartAt;return r({lobby:e,subtitle:le(t),timeDisplay:this.timeDisplay(e,n),timeDisplayUppercase:n===void 0,heightClass:`h-full`,blocked:ge(this.desktopUpdateState,this.desktopSessionState),viewerTrusted:this.viewerTrusted,onClick:()=>this.join(e),scenario:e.scenario&&{name:ve(e.scenario.id,()=>this.requestUpdate())??m(`scenario_picker.lobby_label`),thumbnailUrl:ne(e.scenario.id,e.scenario.version)},customMap:e.gameConfig?.customMap&&{name:ve(e.gameConfig.customMap.id,()=>this.requestUpdate())??m(`custom_maps.lobby_label`),thumbnailUrl:ne(e.gameConfig.customMap.id,e.gameConfig.customMap.version)}})}timeDisplay(e,t){if(t===void 0)return e.publicGameType===`hosted`?m(`public_lobby.waiting_for_players`):m(`detailed_view.queue_position`,{position:((this.lobbies?.games[e.publicGameType]?.filter(e=>e.startsAt===void 0))?.findIndex(t=>t.gameID===e.gameID)??-1)+1});let n=he(t,this.serverTimeOffset);return n>0?fe(n):m(`public_lobby.starting_game`)}renderFilterPanel(){return d`
      <div
        class="flex flex-col gap-4 p-4 rounded-2xl bg-black/20 border border-white/10"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(m(`detailed_view.mode`),v.map(e=>({value:e,label:m(`detailed_view.mode_${e}`),active:this.filters.modes.includes(e)})),e=>this.patchFilters({modes:Z(this.filters.modes,e)}))}
          ${this.renderChipGroup(m(`detailed_view.source`),y.map(e=>({value:e,label:m(`detailed_view.source_${e}`),active:this.filters.sources.includes(e)})),e=>this.patchFilters({sources:Z(this.filters.sources,e)}))}
        </div>

        ${this.renderMapFilter()}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(m(`detailed_view.per_team`),b.map(e=>({value:e,label:m(`detailed_view.layout_${e.toLowerCase()}`),active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
          ${this.renderChipGroup(m(`detailed_view.team_count`),x.map(e=>({value:e,label:e,active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderRange(m(`detailed_view.joined_players`),`minJoined`,`maxJoined`)}
          ${this.renderRange(m(`detailed_view.capacity`),`minCapacity`,`maxCapacity`)}
          ${this.renderRange(m(`detailed_view.team_size`),`minTeamSize`,`maxTeamSize`)}
        </div>

        <div class="flex items-center justify-between gap-3 flex-wrap">
          <label
            class="flex items-center gap-2 text-xs text-white/70 cursor-pointer"
          >
            <input
              type="checkbox"
              class="w-4 h-4 accent-malibu-blue"
              .checked=${this.filters.hideEmpty}
              @change=${e=>this.patchFilters({hideEmpty:e.target.checked})}
            />
            ${m(`detailed_view.hide_empty`)}
          </label>
          <button @click=${()=>this.resetFilters()} class="${Y}">
            ${m(`detailed_view.reset`)}
          </button>
        </div>

        ${this.renderProfiles()}
      </div>
    `}renderChipGroup(e,t,n){return d`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex flex-wrap gap-1.5">
          ${t.map(e=>d`<button
                @click=${()=>n(e.value)}
                aria-pressed=${e.active?`true`:`false`}
                class="${W} ${e.active?G:K}"
              >
                ${e.label}
              </button>`)}
        </div>
      </div>
    `}renderMapFilter(){let e=this.filters.maps.map(e=>p.find(t=>t.type===e)).filter(e=>e!==void 0).sort((e,t)=>Q(e).localeCompare(Q(t))),t=this.mapQuery.trim().toLowerCase(),n=t===``?[]:Ne(t),r=m(`detailed_view.maps`);return d`
      <div>
        <span class="${q}">${r}</span>
        <div class="flex flex-col gap-2">
          ${e.length>0?d`<div class="flex flex-wrap gap-1.5">
                  ${e.map(e=>this.renderMapChip(e,!0))}
                </div>`:h}
          <input
            type="text"
            class="${J} w-full sm:w-64"
            placeholder=${m(`map_component.search_maps`)}
            aria-label=${r}
            .value=${this.mapQuery}
            @input=${e=>this.mapQuery=e.target.value}
          />
          ${t===``?h:n.length===0?d`<p class="text-xs text-white/40">
                    ${m(`map_component.no_results`)}
                  </p>`:d`<div class="flex flex-wrap items-center gap-1.5">
                    ${n.slice(0,U).map(e=>this.renderMapChip(e,!1))}
                    ${n.length>U?d`<span class="text-xs text-white/40">
                            ${m(`detailed_view.more_maps`,{count:n.length-U})}
                          </span>`:h}
                  </div>`}
        </div>
      </div>
    `}renderMapChip(e,t){let n=this.filters.maps.includes(e.type);return d`<button
      @click=${()=>this.patchFilters({maps:Z(this.filters.maps,e.type)})}
      aria-pressed=${n?`true`:`false`}
      class="${W} ${n?G:K}"
    >
      ${Q(e)}${t?d`<span class="ml-1.5" aria-hidden="true">×</span>`:h}
    </button>`}renderRange(e,t,n){return d`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex items-center gap-2">
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${m(`detailed_view.min`)}"
            placeholder=${m(`detailed_view.min`)}
            .value=${$(this.filters[t])}
            @change=${e=>this.setBound(t,e)}
          />
          <span class="text-xs text-white/30">–</span>
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${m(`detailed_view.max`)}"
            placeholder=${m(`detailed_view.max`)}
            .value=${$(this.filters[n])}
            @change=${e=>this.setBound(n,e)}
          />
        </div>
      </div>
    `}renderProfiles(){let e=Object.keys(this.profiles).sort((e,t)=>e.localeCompare(t));return d`
      <div class="pt-3 border-t border-white/10">
        <span class="${q}"
          >${m(`detailed_view.profiles`)}</span
        >
        <div class="flex flex-wrap items-center gap-2">
          ${_({options:[{value:``,label:m(`detailed_view.no_profile`)},...e.map(e=>({value:e,label:e}))],value:this.selectedProfile,onChange:e=>this.applyProfile(e),ariaLabel:m(`detailed_view.profiles`),className:`flex-1 min-w-[8rem]`})}
          <input
            type="text"
            maxlength="32"
            class="${J} flex-1 min-w-[8rem]"
            placeholder=${m(`detailed_view.profile_name`)}
            aria-label=${m(`detailed_view.profile_name`)}
            .value=${this.profileName}
            @input=${e=>this.profileName=e.target.value}
          />
          <button @click=${()=>this.saveProfile()} class="${Y}">
            ${m(`detailed_view.save_profile`)}
          </button>
          <button
            @click=${()=>this.deleteProfile()}
            ?disabled=${this.selectedProfile===``}
            class="${Y} ${this.selectedProfile===``?`opacity-40 cursor-not-allowed`:``}"
          >
            ${m(`detailed_view.delete_profile`)}
          </button>
        </div>
        <span class="${q} mt-3"
          >${m(`detailed_view.default_profile`)}</span
        >
        ${_({options:[{value:``,label:m(`detailed_view.no_default_profile`)},...e.map(e=>({value:e,label:e}))],value:this.defaultProfile,onChange:e=>this.setDefaultProfile(e),ariaLabel:m(`detailed_view.default_profile`),className:`w-full sm:w-1/2`})}
      </div>
    `}activeFilterCount(){let e=this.filters,t=[e.minJoined,e.maxJoined,e.minCapacity,e.maxCapacity,e.minTeamSize,e.maxTeamSize];return+(e.modes.length>0)+ +(e.sources.length>0)+ +(e.maps.length>0)+ +(e.teamConfigs.length>0)+ +!!e.hideEmpty+t.filter(e=>e!==null).length}toggleTeamConfig(e){this.patchFilters({teamConfigs:Z(this.filters.teamConfigs,e)})}patchFilters(e){this.filters={...this.filters,...e}}setBound(e,t){let n=t.target.value.trim();if(n===``){this.patchFilters({[e]:null});return}let r=Number(n);this.patchFilters({[e]:Number.isFinite(r)&&r>=0?Math.floor(r):null})}resetFilters(){this.filters={...S},this.selectedProfile=``,this.mapQuery=``}applyProfile(e){if(this.selectedProfile=e,e===``)return;let t=N(this.profiles,e)?this.profiles[e]:void 0;t&&(this.filters={...t},this.profileName=e)}saveProfile(){let e=this.profileName.trim();e!==``&&(this.profiles=ke(e,this.filters),this.selectedProfile=N(this.profiles,e)?e:this.selectedProfile)}deleteProfile(){this.selectedProfile!==``&&(this.profiles=Ae(this.selectedProfile),this.selectedProfile=``,this.defaultProfile=L(this.profiles))}setDefaultProfile(e){R(e),this.defaultProfile=L(this.profiles)}canPlay(){let e=document.querySelector(`username-input`);return e?e.canPlay():!0}blockedFromLobbyJoin(){return ge(this.desktopUpdateState,this.desktopSessionState)?(ue(!1),!0):!1}join(e){if(this.canPlay()&&!this.blockedFromLobbyJoin()){if(!ie(e,this.viewerTrusted)){this.showTrustRequired=!0;return}if(this.close(),e.publicGameType===`hosted`){a(`join-lobby-modal`,()=>document.querySelector(`join-lobby-modal`)?.open({lobbyId:e.gameID}));return}this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e.gameID,source:`public`,publicLobbyInfo:e},bubbles:!0,composed:!0,cancelable:!0}))}}};g([t()],X.prototype,`lobbies`,void 0),g([t()],X.prototype,`filters`,void 0),g([t()],X.prototype,`showFilters`,void 0),g([t()],X.prototype,`mapQuery`,void 0),g([t()],X.prototype,`profiles`,void 0),g([t()],X.prototype,`selectedProfile`,void 0),g([t()],X.prototype,`defaultProfile`,void 0),g([t()],X.prototype,`profileName`,void 0),g([t()],X.prototype,`desktopUpdateState`,void 0),g([t()],X.prototype,`viewerTrusted`,void 0),g([t()],X.prototype,`viewerSignedIn`,void 0),g([t()],X.prototype,`showTrustRequired`,void 0),g([t()],X.prototype,`desktopSessionState`,void 0),X=g([te(`detailed-view-modal`)],X);function Z(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function Q(e){return m(e.translationKey)}function Ne(e){return p.map(e=>({map:e,name:Q(e)})).filter(({map:t,name:n})=>n.toLowerCase().includes(e)||t.id.toLowerCase().includes(e)).sort((t,n)=>Number(!t.name.toLowerCase().startsWith(e))-Number(!n.name.toLowerCase().startsWith(e))||t.name.localeCompare(n.name)).map(({map:e})=>e)}function $(e){return e===null?``:String(e)}export{X as DetailedGameViewModal};