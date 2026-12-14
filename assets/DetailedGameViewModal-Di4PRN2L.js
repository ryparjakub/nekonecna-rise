import{Ao as e,Ar as t,Co as n,Cu as r,Do as i,Fo as a,Gc as o,Gr as s,Hr as c,Hu as l,Ic as u,Jr as ee,Kc as te,Kr as ne,Lu as d,No as f,Sr as p,To as m,Vo as re,Wc as ie,Wr as ae,Xn as oe,Xo as se,Xr as ce,Yr as le,Zn as ue,_r as de,cs as fe,es as pe,ju as h,ro as me,tr as he,vr as ge,xr as g,xu as _e,yr as ve,ys as _}from"./index-DWDyjfBm.js";import{t as ye}from"./StyledSelect-De-toJIR.js";import{t as be}from"./repeat-CTDF2WBz.js";var v=[`ffa`,`teams`,`hvn`],y=[`public`,`hosted`],b=[_e,d,h],x=[`2`,`3`,`4`,`5`,`6`,`7`,`8`],xe=[...b,...x],Se=l.map(e=>e.type),S={modes:[],sources:[],maps:[],teamConfigs:[],hideEmpty:!1,minJoined:null,maxJoined:null,minCapacity:null,maxCapacity:null,minTeamSize:null,maxTeamSize:null},Ce={[_e]:2,[d]:3,[h]:4};function we(e){let t=e.gameConfig,n=t?.maxPlayers??null,i=t?.playerTeams,a=e.publicGameType===`hosted`?`hosted`:`public`,o=e.numClients??0;if(t?.gameMode!==r.Team)return{mode:`ffa`,source:a,joined:o,capacity:n,teamConfig:null,teamCount:null,teamSize:null};if(i===`Humans Vs Nations`)return{mode:`hvn`,source:a,joined:o,capacity:n,teamConfig:null,teamCount:null,teamSize:null};let s=null,c=null,l=null;if(typeof i==`number`)s=String(i),c=i,l=n!==null&&i>0?Math.floor(n/i):null;else if(typeof i==`string`){let e=Ce[i];e!==void 0&&(s=i,l=e,c=n===null?null:Math.floor(n/e))}return{mode:`teams`,source:a,joined:o,capacity:n,teamConfig:s,teamCount:c,teamSize:l}}function C(e){return e?Object.values(e).flat().filter(e=>e!==void 0):[]}function w(e,t,n){return t===null&&n===null?!0:!(e===null||t!==null&&e<t||n!==null&&e>n)}function Te(e,t){let n=we(e);return!(t.modes.length>0&&!t.modes.includes(n.mode)||t.sources.length>0&&!t.sources.includes(n.source)||t.maps.length>0&&!t.maps.includes(e.gameConfig?.gameMap??``)||t.teamConfigs.length>0&&(n.teamConfig===null||!t.teamConfigs.includes(n.teamConfig))||t.hideEmpty&&n.joined===0||!w(n.joined,t.minJoined,t.maxJoined)||!w(n.capacity,t.minCapacity,t.maxCapacity)||!w(n.teamSize,t.minTeamSize,t.maxTeamSize))}function Ee(e,t){return e.startsAt===void 0&&t.startsAt===void 0?0:e.startsAt===void 0?1:t.startsAt===void 0?-1:e.startsAt-t.startsAt}function De(e,t){return e.filter(e=>Te(e,t)).sort(Ee)}function T(e){let t=u.currentPlayerId();return t===null?e:`${e}:${t}`}function Oe(){if(u.currentPlayerId()===null)return;let e=T(E);if(localStorage.getItem(e)!==null)return;let t=localStorage.getItem(E);if(t===null)return;let n=localStorage.getItem(D),r=T(D);try{localStorage.setItem(e,t),n!==null&&localStorage.setItem(r,n)}catch(t){throw localStorage.removeItem(e),n!==null&&localStorage.removeItem(r),t}localStorage.removeItem(E),n!==null&&localStorage.removeItem(D)}var E=`detailed-view-filter-profiles`,D=`detailed-view-default-filter-profile`,ke=32;function O(e,t){return Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))].filter(e=>t.includes(e)).sort((e,n)=>t.indexOf(e)-t.indexOf(n)):[]}function k(e){if(typeof e!=`number`||!Number.isFinite(e))return null;let t=Math.floor(e);return t<0?null:t}function A(e){if(typeof e!=`object`||!e)return{...S};let t=e;return{modes:O(t.modes,v),sources:O(t.sources,y),maps:O(t.maps,Se),teamConfigs:O(t.teamConfigs,xe),hideEmpty:t.hideEmpty===!0,minJoined:k(t.minJoined),maxJoined:k(t.maxJoined),minCapacity:k(t.minCapacity),maxCapacity:k(t.maxCapacity),minTeamSize:k(t.minTeamSize),maxTeamSize:k(t.maxTeamSize)}}function j(){return Object.create(null)}function M(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function N(){let e;try{Oe();let t=localStorage.getItem(T(E));if(t===null)return j();e=JSON.parse(t)}catch(e){return console.warn(`Failed to read saved lobby filter profiles`,e),j()}if(typeof e!=`object`||!e||Array.isArray(e))return j();let t=j();for(let[n,r]of Object.entries(e))t[n]=A(r);return t}function P(e){try{localStorage.setItem(T(E),JSON.stringify(e))}catch(e){console.warn(`Failed to save lobby filter profiles`,e)}}function Ae(e,t){let n=e.trim().slice(0,ke),r=N();return n===``||!M(r,n)&&Object.keys(r).length>=20?r:(r[n]=A(t),P(r),r)}function je(e){let t=N();return M(t,e)?(delete t[e],P(t),F()===e&&L(``),t):t}function F(){try{return Oe(),localStorage.getItem(T(`detailed-view-default-filter-profile`))??``}catch(e){return console.warn(`Failed to read default lobby filter profile`,e),``}}function I(e){let t=F();return M(e,t)?t:``}function L(e){try{e===``?localStorage.removeItem(T(D)):localStorage.setItem(T(D),e)}catch(e){console.warn(`Failed to save default lobby filter profile`,e)}}var R=[`ffa`,`team`,`special`],z=12,B=`all`,V=`h-40`,Me=160,H=20,U=`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors`,W=`bg-malibu-blue text-white border-malibu-blue`,G=`bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white`,K=`block text-sm font-bold uppercase tracking-widest text-white`,q=`block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5`,J=`px-2 py-1.5 rounded-lg bg-black/30 border border-white/10 text-white text-xs focus:outline-none focus:border-malibu-blue`,Y=`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition-colors`,X=class extends ue{constructor(){super(),this.routerName=`detailed-view`,this.lobbies=null,this.filters={...S},this.showFilters=!1,this.mapQuery=``,this.profiles={},this.selectedProfile=``,this.defaultProfile=``,this.profileName=``,this.desktopUpdateState=null,this.viewerTrusted=!1,this.viewerSignedIn=!1,this.showTrustRequired=!1,this.desktopSessionState=null,this.serverTimeOffset=0,this.countdownTimer=null,this.lobbySocket=new t(e=>{this.lobbies=e,this.serverTimeOffset=re(e.serverTime);for(let t of C(e.games))ne.ensure(t.gameConfig?.gameMap,()=>this.requestUpdate())}),this.appliedForAccount=void 0,this.onDesktopUpdateState=e=>{this.desktopUpdateState=e.detail},this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onDesktopSessionState=e=>{this.desktopSessionState=e.detail},this.slotTops=new Map,this.id=`page-detailed-view`,this.activeTab=B}modalConfig(){return{tabs:[...R.map(e=>({key:e,label:_(`detailed_view.pane_${e}`)})),{key:B,label:_(`detailed_view.tab_all`)}]}}loadAccountProfiles(){this.profiles=N(),this.defaultProfile=I(this.profiles);let e=u.currentPlayerId();this.appliedForAccount!==e&&(this.appliedForAccount=e,this.filters={...S},this.selectedProfile=``,this.profileName=``,this.applyProfile(this.defaultProfile))}onOpen(){this.loadAccountProfiles(),this.lobbySocket.start(),this.countdownTimer??=window.setInterval(()=>this.requestUpdate(),1e3)}onClose(){this.lobbySocket.stop(),this.lobbies=null,this.countdownTimer!==null&&(clearInterval(this.countdownTimer),this.countdownTimer=null)}connectedCallback(){super.connectedCallback(),document.addEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.addEventListener(`userMeResponse`,this.onUserMe);let e=ve();e!==null&&this.applyUserMe(e.response),o()&&(this.desktopUpdateState=ie()),te()&&(this.desktopSessionState=me()),document.addEventListener(`desktop-session-state`,this.onDesktopSessionState)}disconnectedCallback(){document.removeEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.removeEventListener(`userMeResponse`,this.onUserMe),document.removeEventListener(`desktop-session-state`,this.onDesktopSessionState),this.onClose(),super.disconnectedCallback()}applyUserMe(e){this.viewerSignedIn=le(e),this.viewerTrusted=ce(e),this.loadAccountProfiles(),a.isOnGamePortal()&&a.getUserProfile().then(e=>{e!==null&&(this.viewerSignedIn=!0)})}slotElements(){return Array.from(this.querySelectorAll(`[data-lobby-slot]`))}willUpdate(e){super.willUpdate(e),this.slotTops=new Map(this.slotElements().map(e=>[e.dataset.lobbySlot??``,e.getBoundingClientRect().top]))}updated(){if(!he())for(let e of this.slotElements()){let t=this.slotTops.get(e.dataset.lobbySlot??``);if(t===void 0)continue;let n=t-e.getBoundingClientRect().top;Math.abs(n)<1||(e.style.transition=`none`,e.style.transform=`translateY(${n}px)`,requestAnimationFrame(()=>{e.style.transition=`transform ${Me}ms ease-out`,e.style.transform=``}))}}createRenderRoot(){return this}renderHeaderSlot(){let e=this.activeFilterCount();return oe({title:_(`detailed_view.title`),onBack:()=>this.close(),ariaLabel:_(`common.back`),rightContent:f`<o-button
        variant=${this.showFilters?`primary`:`secondary`}
        size="sm"
        title=${e>0?_(`detailed_view.filters_with_count`,{count:e}):_(`detailed_view.filters`)}
        @click=${()=>this.showFilters=!this.showFilters}
      ></o-button>`})}renderBody(t){if(this.lobbies===null)return this.renderLoadingSpinner();let n=C(this.lobbies.games),r=De(n,this.filters),i=(e,t)=>e.filter(e=>e.publicGameType===t);return f`
      <div class="custom-scrollbar p-4 lg:p-6 flex flex-col gap-4">
        ${this.showTrustRequired?ee(this.viewerSignedIn,()=>this.showTrustRequired=!1):e}
        ${this.showFilters?this.renderFilterPanel():e}
        ${r.length===0?f`<p class="py-12 text-center text-sm text-white/50">
                ${_(`detailed_view.no_lobbies`)}
              </p>`:t===B?f`
                  <!-- One pane per scheduled bucket, cards stacked within it. -->
                  <div
                    class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start"
                  >
                    ${R.map(e=>this.renderPane(_(`detailed_view.pane_${e}`),i(r,e),i(n,e).length))}
                  </div>
                  ${this.renderHostedPane(i(r,`hosted`))}
                `:this.renderTypeTab(i(r,t),i(n,t).length)}
      </div>
    `}renderTypeTab(e,t){let n=Math.max(0,z-t);return e.length===0&&n===0?f`<p class="py-12 text-center text-sm text-white/50">
        ${_(`detailed_view.pane_empty`)}
      </p>`:f`
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderSlots(e,n)}
      </div>
    `}paneHeading(e,t){return _(`detailed_view.pane_heading`,{name:e,count:t})}renderPane(t,n,r){let i=Math.max(0,z-r);return f`
      <section class="flex flex-col gap-2 min-w-0">
        <h3 class="${K}">
          ${this.paneHeading(t,n.length)}
        </h3>
        <div class="flex flex-col gap-4">
          ${n.length===0&&i===0?f`<p
                  class="py-6 text-center text-xs text-white/30 rounded-xl border border-dashed border-white/10"
                >
                  ${_(`detailed_view.pane_empty`)}
                </p>`:e}
          ${this.renderSlots(n,i)}
        </div>
      </section>
    `}renderSlots(e,t){return f`
      ${be(e,e=>e.gameID,e=>f`<div class="${V}" data-lobby-slot=${e.gameID}>
            ${this.renderCard(e)}
          </div>`)}
      ${Array.from({length:t},()=>this.renderSpawningSlot())}
    `}renderSpawningSlot(){return f`
      <div
        class="${V} flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface border border-white/10"
      >
        <span
          class="w-8 h-8 border-[3px] border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
        ></span>
        <span class="text-xs uppercase tracking-widest text-white/50">
          ${_(`detailed_view.spawning`)}
        </span>
      </div>
    `}renderHostedPane(t){return t.length===0?e:f`
      <section class="flex flex-col gap-2">
        <h3 class="${K}">
          ${this.paneHeading(_(`detailed_view.pane_hosted`),t.length)}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderSlots(t,0)}
        </div>
      </section>
    `}renderCard(t){let n=t.gameConfig;if(!n)return e;let r=t.startsAt??t.autoStartAt;return s({lobby:t,subtitle:se(n),timeDisplay:this.timeDisplay(t,r),timeDisplayUppercase:r===void 0,heightClass:`h-full`,blocked:ge(this.desktopUpdateState,this.desktopSessionState),viewerTrusted:this.viewerTrusted,onClick:()=>this.join(t),scenario:t.scenario&&{name:g(t.scenario.id,()=>this.requestUpdate())??_(`scenario_picker.lobby_label`),thumbnailUrl:p(t.scenario.id,t.scenario.version)},customMap:t.gameConfig?.customMap&&{name:g(t.gameConfig.customMap.id,()=>this.requestUpdate())??_(`custom_maps.lobby_label`),thumbnailUrl:p(t.gameConfig.customMap.id,t.gameConfig.customMap.version)}})}timeDisplay(e,t){if(t===void 0)return e.publicGameType===`hosted`?_(`public_lobby.waiting_for_players`):_(`detailed_view.queue_position`,{position:((this.lobbies?.games[e.publicGameType]?.filter(e=>e.startsAt===void 0))?.findIndex(t=>t.gameID===e.gameID)??-1)+1});let n=pe(t,this.serverTimeOffset);return n>0?fe(n):_(`public_lobby.starting_game`)}renderFilterPanel(){return f`
      <div
        class="flex flex-col gap-4 p-4 rounded-2xl bg-black/20 border border-white/10"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(_(`detailed_view.mode`),v.map(e=>({value:e,label:_(`detailed_view.mode_${e}`),active:this.filters.modes.includes(e)})),e=>this.patchFilters({modes:Z(this.filters.modes,e)}))}
          ${this.renderChipGroup(_(`detailed_view.source`),y.map(e=>({value:e,label:_(`detailed_view.source_${e}`),active:this.filters.sources.includes(e)})),e=>this.patchFilters({sources:Z(this.filters.sources,e)}))}
        </div>

        ${this.renderMapFilter()}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(_(`detailed_view.per_team`),b.map(e=>({value:e,label:_(`detailed_view.layout_${e.toLowerCase()}`),active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
          ${this.renderChipGroup(_(`detailed_view.team_count`),x.map(e=>({value:e,label:e,active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderRange(_(`detailed_view.joined_players`),`minJoined`,`maxJoined`)}
          ${this.renderRange(_(`detailed_view.capacity`),`minCapacity`,`maxCapacity`)}
          ${this.renderRange(_(`detailed_view.team_size`),`minTeamSize`,`maxTeamSize`)}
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
            ${_(`detailed_view.hide_empty`)}
          </label>
          <button @click=${()=>this.resetFilters()} class="${Y}">
            ${_(`detailed_view.reset`)}
          </button>
        </div>

        ${this.renderProfiles()}
      </div>
    `}renderChipGroup(e,t,n){return f`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex flex-wrap gap-1.5">
          ${t.map(e=>f`<button
                @click=${()=>n(e.value)}
                aria-pressed=${e.active?`true`:`false`}
                class="${U} ${e.active?W:G}"
              >
                ${e.label}
              </button>`)}
        </div>
      </div>
    `}renderMapFilter(){let t=this.filters.maps.map(e=>l.find(t=>t.type===e)).filter(e=>e!==void 0).sort((e,t)=>Q(e).localeCompare(Q(t))),n=this.mapQuery.trim().toLowerCase(),r=n===``?[]:Ne(n),i=_(`detailed_view.maps`);return f`
      <div>
        <span class="${q}">${i}</span>
        <div class="flex flex-col gap-2">
          ${t.length>0?f`<div class="flex flex-wrap gap-1.5">
                  ${t.map(e=>this.renderMapChip(e,!0))}
                </div>`:e}
          <input
            type="text"
            class="${J} w-full sm:w-64"
            placeholder=${_(`map_component.search_maps`)}
            aria-label=${i}
            .value=${this.mapQuery}
            @input=${e=>this.mapQuery=e.target.value}
          />
          ${n===``?e:r.length===0?f`<p class="text-xs text-white/40">
                    ${_(`map_component.no_results`)}
                  </p>`:f`<div class="flex flex-wrap items-center gap-1.5">
                    ${r.slice(0,H).map(e=>this.renderMapChip(e,!1))}
                    ${r.length>H?f`<span class="text-xs text-white/40">
                            ${_(`detailed_view.more_maps`,{count:r.length-H})}
                          </span>`:e}
                  </div>`}
        </div>
      </div>
    `}renderMapChip(t,n){let r=this.filters.maps.includes(t.type);return f`<button
      @click=${()=>this.patchFilters({maps:Z(this.filters.maps,t.type)})}
      aria-pressed=${r?`true`:`false`}
      class="${U} ${r?W:G}"
    >
      ${Q(t)}${n?f`<span class="ml-1.5" aria-hidden="true">×</span>`:e}
    </button>`}renderRange(e,t,n){return f`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex items-center gap-2">
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${_(`detailed_view.min`)}"
            placeholder=${_(`detailed_view.min`)}
            .value=${$(this.filters[t])}
            @change=${e=>this.setBound(t,e)}
          />
          <span class="text-xs text-white/30">–</span>
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${_(`detailed_view.max`)}"
            placeholder=${_(`detailed_view.max`)}
            .value=${$(this.filters[n])}
            @change=${e=>this.setBound(n,e)}
          />
        </div>
      </div>
    `}renderProfiles(){let e=Object.keys(this.profiles).sort((e,t)=>e.localeCompare(t));return f`
      <div class="pt-3 border-t border-white/10">
        <span class="${q}"
          >${_(`detailed_view.profiles`)}</span
        >
        <div class="flex flex-wrap items-center gap-2">
          ${ye({options:[{value:``,label:_(`detailed_view.no_profile`)},...e.map(e=>({value:e,label:e}))],value:this.selectedProfile,onChange:e=>this.applyProfile(e),ariaLabel:_(`detailed_view.profiles`),className:`flex-1 min-w-[8rem]`})}
          <input
            type="text"
            maxlength="32"
            class="${J} flex-1 min-w-[8rem]"
            placeholder=${_(`detailed_view.profile_name`)}
            aria-label=${_(`detailed_view.profile_name`)}
            .value=${this.profileName}
            @input=${e=>this.profileName=e.target.value}
          />
          <button @click=${()=>this.saveProfile()} class="${Y}">
            ${_(`detailed_view.save_profile`)}
          </button>
          <button
            @click=${()=>this.deleteProfile()}
            ?disabled=${this.selectedProfile===``}
            class="${Y} ${this.selectedProfile===``?`opacity-40 cursor-not-allowed`:``}"
          >
            ${_(`detailed_view.delete_profile`)}
          </button>
        </div>
        <span class="${q} mt-3"
          >${_(`detailed_view.default_profile`)}</span
        >
        ${ye({options:[{value:``,label:_(`detailed_view.no_default_profile`)},...e.map(e=>({value:e,label:e}))],value:this.defaultProfile,onChange:e=>this.setDefaultProfile(e),ariaLabel:_(`detailed_view.default_profile`),className:`w-full sm:w-1/2`})}
      </div>
    `}activeFilterCount(){let e=this.filters,t=[e.minJoined,e.maxJoined,e.minCapacity,e.maxCapacity,e.minTeamSize,e.maxTeamSize];return+(e.modes.length>0)+ +(e.sources.length>0)+ +(e.maps.length>0)+ +(e.teamConfigs.length>0)+ +!!e.hideEmpty+t.filter(e=>e!==null).length}toggleTeamConfig(e){this.patchFilters({teamConfigs:Z(this.filters.teamConfigs,e)})}patchFilters(e){this.filters={...this.filters,...e}}setBound(e,t){let n=t.target.value.trim();if(n===``){this.patchFilters({[e]:null});return}let r=Number(n);this.patchFilters({[e]:Number.isFinite(r)&&r>=0?Math.floor(r):null})}resetFilters(){this.filters={...S},this.selectedProfile=``,this.mapQuery=``}applyProfile(e){if(this.selectedProfile=e,e===``)return;let t=M(this.profiles,e)?this.profiles[e]:void 0;t&&(this.filters={...t},this.profileName=e)}saveProfile(){let e=this.profileName.trim();e!==``&&(this.profiles=Ae(e,this.filters),this.selectedProfile=M(this.profiles,e)?e:this.selectedProfile)}deleteProfile(){this.selectedProfile!==``&&(this.profiles=je(this.selectedProfile),this.selectedProfile=``,this.defaultProfile=I(this.profiles))}setDefaultProfile(e){L(e),this.defaultProfile=I(this.profiles)}canPlay(){let e=document.querySelector(`username-input`);return e?e.canPlay():!0}blockedFromLobbyJoin(){return ge(this.desktopUpdateState,this.desktopSessionState)?(de(!1),!0):!1}join(e){if(this.canPlay()&&!this.blockedFromLobbyJoin()){if(!ae(e,this.viewerTrusted)){this.showTrustRequired=!0;return}if(this.close(),e.publicGameType===`hosted`){c(`join-lobby-modal`,()=>document.querySelector(`join-lobby-modal`)?.open({lobbyId:e.gameID}));return}this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e.gameID,source:`public`,publicLobbyInfo:e},bubbles:!0,composed:!0,cancelable:!0}))}}};n([m()],X.prototype,`lobbies`,void 0),n([m()],X.prototype,`filters`,void 0),n([m()],X.prototype,`showFilters`,void 0),n([m()],X.prototype,`mapQuery`,void 0),n([m()],X.prototype,`profiles`,void 0),n([m()],X.prototype,`selectedProfile`,void 0),n([m()],X.prototype,`defaultProfile`,void 0),n([m()],X.prototype,`profileName`,void 0),n([m()],X.prototype,`desktopUpdateState`,void 0),n([m()],X.prototype,`viewerTrusted`,void 0),n([m()],X.prototype,`viewerSignedIn`,void 0),n([m()],X.prototype,`showTrustRequired`,void 0),n([m()],X.prototype,`desktopSessionState`,void 0),X=n([i(`detailed-view-modal`)],X);function Z(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function Q(e){return _(e.translationKey)}function Ne(e){return l.map(e=>({map:e,name:Q(e)})).filter(({map:t,name:n})=>n.toLowerCase().includes(e)||t.id.toLowerCase().includes(e)).sort((t,n)=>Number(!t.name.toLowerCase().startsWith(e))-Number(!n.name.toLowerCase().startsWith(e))||t.name.localeCompare(n.name)).map(({map:e})=>e)}function $(e){return e===null?``:String(e)}export{X as DetailedGameViewModal};