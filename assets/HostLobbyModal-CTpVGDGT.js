import{$c as e,Ao as t,As as n,Cu as r,Do as i,Eo as a,Gn as o,Gu as s,Ho as c,Hr as l,Io as u,Kn as ee,Lc as d,Oo as f,Po as p,Qc as te,Sc as ne,Wn as m,Xn as re,Zn as ie,Zs as ae,ac as oe,bs as h,bu as se,cl as g,cu as _,fi as v,jo as y,ki as ce,ko as b,ls as x,ms as S,nc as C,ts as w,ul as T,wo as E,wr as le,wu as D,xc as O,xu as k,yc as A}from"./index-ikRtzqIa.js";import"./PlutoniumIcon-B6D_QN1E.js";import"./InsufficientCurrencyDialog-CxnLy-wE.js";import{a as j,i as M,n as N,t as P}from"./ScenarioPicker-BhOp1fTj.js";import{a as F,i as I}from"./LobbyScenario-BpCHqGgL.js";import{n as L,r as R,t as z}from"./ScenarioPickerPanel-9MGou1xt.js";import{a as B,c as V,i as H,l as U,n as ue,o as W,r as G,s as K,t as de,u as q}from"./GameConfigHelpers-CnQrau-X.js";import{t as J}from"./LobbyScenarioCard-BgD3nk7F.js";var Y=class extends b{constructor(...e){super(...e),this.labelKey=``,this.inputType=`number`}createRenderRoot(){return this}render(){return p`
      <div class="${R(!0)}">
        <div
          class="w-full h-full p-3 flex flex-col items-center justify-between gap-2"
        >
          <div class="h-[30px] my-1"></div>

          <span class="${z} text-center text-white">
            ${h(this.labelKey)}
          </span>
        </div>

        <div class="absolute left-3 right-3 top-1/2 -translate-y-1/2 z-10">
          <input
            type=${this.inputType}
            id=${this.inputId??y}
            min=${this.inputMin??y}
            max=${this.inputMax??y}
            step=${this.inputStep??y}
            .value=${String(this.inputValue??``)}
            class=${L}
            aria-label=${this.inputAriaLabel??y}
            placeholder=${this.inputPlaceholder??y}
            @input=${this.onInput}
            @change=${this.onChange}
            @keydown=${this.onKeyDown}
          />
        </div>
      </div>
    `}};E([i({attribute:!1})],Y.prototype,`labelKey`,void 0),E([i({attribute:!1})],Y.prototype,`inputId`,void 0),E([i({attribute:!1})],Y.prototype,`inputType`,void 0),E([i({attribute:!1})],Y.prototype,`inputMin`,void 0),E([i({attribute:!1})],Y.prototype,`inputMax`,void 0),E([i({attribute:!1})],Y.prototype,`inputStep`,void 0),E([i({attribute:!1})],Y.prototype,`inputValue`,void 0),E([i({attribute:!1})],Y.prototype,`inputAriaLabel`,void 0),E([i({attribute:!1})],Y.prototype,`inputPlaceholder`,void 0),E([i({attribute:!1})],Y.prototype,`onInput`,void 0),E([i({attribute:!1})],Y.prototype,`onChange`,void 0),E([i({attribute:!1})],Y.prototype,`onKeyDown`,void 0),Y=E([f(`input-card`)],Y);var fe=ne/6e4,X=A/6e4,Z=class extends b{constructor(...e){super(...e),this.currentPlayers=1,this.startMinutes=X,this.maxPlayers=500,this.portal=null}willUpdate(e){e.has(`suggestedMaxPlayers`)&&this.suggestedMaxPlayers!==void 0&&(this.maxPlayers=Math.min(500,this.suggestedMaxPlayers))}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.portal=document.createElement(`div`),document.body.appendChild(this.portal)}disconnectedCallback(){super.disconnectedCallback(),this.portal&&=(t(p``,this.portal),this.portal.remove(),null)}render(){return this.portal&&t(this.renderOverlay(),this.portal),p``}minPlayers(){let e=this.playerTeams===`Duos`?2:this.playerTeams===`Trios`?3:this.playerTeams===`Quads`?4:1,t=Math.max(10,this.currentPlayers+1),n=e>1?Math.ceil(t/e)*e:t;return Math.min(500,n)}renderOverlay(){let e=this.minPlayers(),t=Math.max(this.maxPlayers,e);return p`
      <div
        class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
        @click=${e=>{e.target===e.currentTarget&&this.handleCancel()}}
      >
        <div
          class="relative mx-4 w-full max-w-md p-6 rounded-2xl border border-malibu-blue/50 bg-surface shadow-2xl"
        >
          <h2 class="text-lg font-bold text-white mb-2">
            ${h(`host_modal.list_lobby_title`)}
          </h2>
          <p class="text-sm font-medium text-white/70 mb-5">
            ${h(`host_modal.list_lobby_body`)}
          </p>
          <div class="flex flex-col gap-5 mb-6">
            <fluent-slider
              .min=${fe}
              .max=${X}
              .step=${1}
              .value=${this.startMinutes}
              labelKey="host_modal.list_lobby_start_minutes"
              @value-changed=${e=>this.startMinutes=e.detail.value}
            ></fluent-slider>
            ${this.scenarioPlayers===void 0?p`<fluent-slider
                    .min=${e}
                    .max=${500}
                    .step=${1}
                    .value=${t}
                    labelKey="host_modal.list_lobby_max_players"
                    @value-changed=${e=>this.maxPlayers=e.detail.value}
                  ></fluent-slider>`:p`<p class="text-sm font-medium text-white/70">
                    ${h(`host_modal.list_lobby_scenario_players`,{count:this.scenarioPlayers})}
                  </p>`}
          </div>
          <div class="flex gap-3">
            <button
              @click=${()=>this.handleCancel()}
              class="flex-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80 transition-all"
            >
              ${h(`common.cancel`)}
            </button>
            <button
              @click=${()=>this.handleConfirm(this.scenarioPlayers===void 0?t:void 0)}
              class="flex-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-malibu-blue text-white hover:brightness-110 transition-all border-0"
            >
              ${h(`host_modal.list_lobby_confirm`)}
            </button>
          </div>
        </div>
      </div>
    `}handleConfirm(e){this.dispatchEvent(new CustomEvent(`confirm`,{detail:{autoStartMs:this.startMinutes*6e4,maxPlayers:e}}))}handleCancel(){this.dispatchEvent(new CustomEvent(`cancel`))}};E([i({type:Number})],Z.prototype,`currentPlayers`,void 0),E([i({attribute:!1})],Z.prototype,`suggestedMaxPlayers`,void 0),E([i({attribute:!1})],Z.prototype,`playerTeams`,void 0),E([i({attribute:!1})],Z.prototype,`scenarioPlayers`,void 0),E([a()],Z.prototype,`startMinutes`,void 0),E([a()],Z.prototype,`maxPlayers`,void 0),Z=E([f(`list-lobby-dialog`)],Z);var Q=1e4,$=class extends ie{constructor(){super(),this.selectedMap=s.World,this.selectedDifficulty=k.Easy,this.nations=0,this.defaultNationCount=0,this.gameMode=D.FFA,this.teamCount=2,this.lobbyPresets=[],this.selectedPresetName=``,this.bots=400,this.spawnImmunity=!1,this.spawnImmunityDurationMinutes=void 0,this.infiniteGold=!1,this.donateGold=!1,this.infiniteTroops=!1,this.donateTroops=!1,this.maxTimer=!1,this.maxTimerValue=void 0,this.winThreshold=!1,this.winThresholdValue=void 0,this.playerLimit=!1,this.playerLimitValue=void 0,this.startDelayValue=3,this.instantBuild=!1,this.randomSpawn=!1,this.compactMap=!1,this.goldMultiplier=!1,this.goldMultiplierValue=void 0,this.startingGold=!1,this.startingGoldValue=void 0,this.customAlliances=!1,this.customAllianceMinutes=void 0,this.doomsdayClock=!1,this.doomsdayClockSpeed=`normal`,this.overtime=!1,this.overtimeStartMinutes=void 0,this.anonymizeNames=!1,this.disableClanTags=!1,this.nameReveals=[],this.whitelistEnabled=!1,this.allowedPublicIds=``,this.waterNukes=!1,this.lobbyId=``,this.lobbyUrlSuffix=``,this.clients=[],this.myFriends=[],this.useRandomMap=!1,this.disabledUnits=[],this.hostCheatsEnabled=!1,this.crowdControl=!1,this.hostCheatInfiniteGold=!1,this.hostCheatInfiniteTroops=!1,this.hostCheatGoldMultiplier=!1,this.hostCheatGoldMultiplierValue=void 0,this.hostCheatStartingGold=!1,this.hostCheatStartingGoldValue=void 0,this.lobbyCreatorClientID=``,this.lobbyStartAt=null,this.serverTimeOffset=0,this.canListPublicly=!1,this.publiclyListed=!1,this.showSubscriptionRequired=!1,this.showListLobbyDialog=!1,this.autoStartAt=null,this.queued=!1,this.queuePriceHard=null,this.queueRequestInFlight=!1,this.showQueueConfirm=!1,this.insufficientInfo=null,this.hardBalance=0,this.scenarioAllowed=!1,this.scenario=null,this.pendingScenario=null,this.pendingScenarioTimer=null,this.scenarioSeats=void 0,this.customMap=null,this.pendingCustomMap=null,this.pendingCustomMapTimer=null,this.customMapPick=null,this.customMapPicks=0,this.browserPick=null,this.lobbyGameMode=void 0,this.eventBus=null,this.botsUpdateTimer=null,this.nationsUpdateTimer=null,this.mapLoader=v,this.userSettings=new d,this.leaveLobbyOnClose=!0,this.clanOverflowBlocked=!1,this.currentClientID=``,this.pendingPlayAttempt=!1,this.listingRequestInFlight=!1,this.playerLimitLoadedFor=null,this.winThresholdLoadedFor=null,this.disableClanTagsLoadedFor=null,this.gameModeLoadedFor=null,this.handleLobbyInfo=e=>{let t=e.lobby;if(!this.lobbyId||t.gameID!==this.lobbyId)return;if(this.gameModeLoadedFor!==this.lobbyId&&(this.gameModeLoadedFor=this.lobbyId,t.gameConfig?.gameMode!==void 0&&(this.gameMode=t.gameConfig.gameMode,t.gameConfig.playerTeams!==void 0&&(this.teamCount=t.gameConfig.playerTeams))),this.playerLimitLoadedFor!==this.lobbyId){this.playerLimitLoadedFor=this.lobbyId;let e=t.gameConfig?.maxPlayers;e!==void 0&&(this.playerLimit=!0,this.playerLimitValue=e)}if(this.winThresholdLoadedFor!==this.lobbyId){this.winThresholdLoadedFor=this.lobbyId;let e=t.gameConfig?.winThresholdTenths;typeof e==`number`&&(this.winThreshold=!0,this.winThresholdValue=e/10)}this.disableClanTagsLoadedFor!==this.lobbyId&&(this.disableClanTagsLoadedFor=this.lobbyId,t.gameConfig?.disableClanTags===!0&&(this.disableClanTags=!0)),`serverTime`in t&&typeof t.serverTime==`number`&&(this.serverTimeOffset=c(t.serverTime)),this.lobbyStartAt=t.startsAt??null;let n=t.scenario??null;if(this.scenario!==null&&n===null&&t.gameConfig){let e=t.gameConfig.maxPlayers;this.playerLimit=e!==void 0,this.playerLimitValue=e}this.scenario=n,n!==null&&(this.setPendingScenario(null),this.scenarioSeats=t.gameConfig?.maxPlayers),this.customMap=t.gameConfig?.customMap??null,this.customMap!==null&&this.setPendingCustomMap(null),this.lobbyGameMode=t.gameConfig?.gameMode??this.lobbyGameMode,this.currentClientID=e.myClientID,this.lobbyCreatorClientID=t.lobbyCreatorClientID??``,t.clients&&(this.clients=t.clients),this.myFriends=e.myFriends??[];let r=this.clanOverflowBlocked;if(this.clanOverflowBlocked=e.clanOverflowBlocked,this.isSpectating&&this.clanOverflowBlocked?(!r||this.pendingPlayAttempt)&&S(h(`private_lobby.clan_team_full`),`red`,3e3):r&&!this.clanOverflowBlocked&&!this.isSpectating&&S(h(`private_lobby.clan_team_promoted`),`green`,3e3),this.pendingPlayAttempt=!1,!this.listingRequestInFlight&&t.listed!==void 0&&(this.publiclyListed=t.listed),this.autoStartAt=t.autoStartAt??null,this.queued=t.queued??!1,this.browserPick!==null){let e=this.browserPick;this.browserPick=null,this.applyBrowserPick(e)}},this.closeCount=0,this.openBrowser=e=>{let t=e.detail,n=this.closeCount;l(`scenario-browser-modal`,()=>{n===this.closeCount&&this.querySelector(`scenario-browser-picker`)?.open({tab:t})})},this.handleBrowserPick=e=>{if(!this.scenarioAllowed||this.publiclyListed)return;let t=e.detail;if(t.kind===`map`)this.querySelector(`game-config-settings`)?.showCustomMap(),this.pickCustomMap(t.entry);else{let e=this.querySelector(`scenario-picker-panel`);e===null?this.applyBrowserPick(t):e.preselect(t.entry)}},this.handleCustomMapPick=e=>this.pickCustomMap(e.detail),this.chooseScenario=e=>this.applyScenario(e.detail),this.handleConfigRandomMapSelected=()=>{this.handleSelectRandomMap()},this.handleConfigMapSelected=e=>{let t=e;this.handleMapSelection(t.detail.map)},this.handleConfigDifficultySelected=e=>{let t=e;this.handleDifficultySelection(t.detail.difficulty)},this.handleConfigDoomsdayClockSpeedSelected=e=>{let t=e;this.doomsdayClockSpeed=t.detail.speed,this.putGameConfig()},this.handleConfigGameModeSelected=e=>{let t=e;this.handleGameModeSelection(t.detail.mode)},this.handleConfigTeamCountSelected=e=>{let t=e;this.handleTeamCountSelection(t.detail.count)},this.handleConfigOptionToggleChanged=e=>{let{labelKey:t,checked:n}=e.detail;switch(t){case`game_settings.instant_build`:this.handleInstantBuildChange(n);break;case`game_settings.random_spawn`:this.handleRandomSpawnChange(n);break;case`host_modal.donate_gold`:this.handleDonateGoldChange(n);break;case`host_modal.donate_troops`:this.handleDonateTroopsChange(n);break;case`game_settings.infinite_gold`:this.handleInfiniteGoldChange(n);break;case`game_settings.infinite_troops`:this.handleInfiniteTroopsChange(n);break;case`game_settings.compact_map`:this.handleCompactMapChange(n);break;case`host_modal.anonymous_players`:this.anonymizeNames=n,this.putGameConfig();break;case`host_modal.disable_clan_tags`:this.disableClanTags=n,this.disableClanTagsLoadedFor=this.lobbyId||null,this.gameModeLoadedFor=this.lobbyId||null,this.putGameConfig();break;case`game_settings.water_nukes`:this.waterNukes=n,this.putGameConfig();break;case`game_settings.doomsday_clock`:this.doomsdayClock=n,this.putGameConfig();break;case`host_modal.host_cheats`:this.hostCheatsEnabled=n,this.putGameConfig();break;case`host_modal.crowd_control`:this.crowdControl=n,this.putGameConfig();break;default:break}},this.handleConfigHostCheatToggleChanged=e=>{let{labelKey:t,checked:n}=e.detail;switch(t){case`game_settings.infinite_gold`:this.hostCheatInfiniteGold=n,this.putGameConfig();break;case`game_settings.infinite_troops`:this.hostCheatInfiniteTroops=n,this.putGameConfig();break;default:break}},this.handleConfigUnitToggleChanged=e=>{let{unit:t,checked:n}=e.detail;this.disabledUnits=H(this.disabledUnits,t,n),this.putGameConfig()},this.handleBotsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>1e3||(this.bots=t,this.botsUpdateTimer!==null&&clearTimeout(this.botsUpdateTimer),this.botsUpdateTimer=window.setTimeout(()=>{this.putGameConfig(),this.botsUpdateTimer=null},300))},this.handleInstantBuildChange=e=>{this.instantBuild=e,this.putGameConfig()},this.handleMaxTimerToggle=(e,t)=>{this.maxTimer=e,this.maxTimerValue=q(t),this.putGameConfig()},this.handleWinThresholdToggle=(e,t)=>{this.winThreshold=e,this.winThresholdValue=q(t),this.winThresholdLoadedFor=this.lobbyId,this.putGameConfig()},this.handleWinThresholdValueKeyDown=e=>{V(e,[`-`,`+`,`e`,`E`])},this.handleWinThresholdValueChanges=e=>{let t=e.target,n=W(t,{min:10,max:99.9});this.winThresholdLoadedFor=this.lobbyId,n===void 0?(this.winThresholdValue=void 0,t.value=``):this.winThresholdValue=Math.round(n*10)/10,this.putGameConfig()},this.handleOvertimeToggle=(e,t)=>{this.overtime=e,this.overtimeStartMinutes=q(t),this.putGameConfig()},this.handleOvertimeMinutesKeyDown=e=>{V(e,[`-`,`+`,`e`])},this.handleOvertimeMinutesInput=e=>{let t=e.target,n=K(t,{min:1,max:120,stripPattern:/[e+-]/gi});n!==void 0&&(this.overtimeStartMinutes=n,this.putGameConfig())},this.handleSpawnImmunityToggle=(e,t)=>{this.spawnImmunity=e,this.spawnImmunityDurationMinutes=q(t),this.putGameConfig()},this.handleGoldMultiplierToggle=(e,t)=>{this.goldMultiplier=e,this.goldMultiplierValue=q(t),this.putGameConfig()},this.handleStartingGoldToggle=(e,t)=>{this.startingGold=e,this.startingGoldValue=q(t),this.putGameConfig()},this.handleSpawnImmunityDurationKeyDown=e=>{V(e,[`-`,`+`,`e`,`E`])},this.handleSpawnImmunityDurationInput=e=>{let t=e.target,n=K(t,{min:0,max:120});n!==void 0&&(this.spawnImmunityDurationMinutes=n,this.putGameConfig())},this.handleCustomAlliancesToggle=(e,t)=>{this.customAlliances=e,this.customAllianceMinutes=q(t),this.putGameConfig()},this.handleCustomAllianceMinutesKeyDown=e=>{V(e,[`-`,`+`,`e`,`E`])},this.handleCustomAllianceMinutesInput=e=>{let t=e.target,n=K(t,{min:0,max:15});n!==void 0&&(this.customAllianceMinutes=n,this.putGameConfig())},this.handleGoldMultiplierValueKeyDown=e=>{V(e,[`+`,`-`,`e`,`E`])},this.handleGoldMultiplierValueChanges=e=>{let t=e.target,n=W(t,{min:.1,max:1e3});n===void 0?(this.goldMultiplierValue=void 0,t.value=``):this.goldMultiplierValue=n,this.putGameConfig()},this.handleStartingGoldValueKeyDown=e=>{V(e,[`-`,`+`,`e`,`E`])},this.handleStartingGoldValueChanges=e=>{let t=e.target,n=W(t,{min:.1,max:1e3});n===void 0?(this.startingGoldValue=void 0,t.value=``):this.startingGoldValue=n,this.putGameConfig()},this.handleHostCheatGoldMultiplierToggle=(e,t)=>{this.hostCheatGoldMultiplier=e,this.hostCheatGoldMultiplierValue=q(t),this.putGameConfig()},this.handleHostCheatGoldMultiplierValueKeyDown=e=>{V(e,[`+`,`-`,`e`,`E`])},this.handleHostCheatGoldMultiplierValueChanges=e=>{let t=e.target,n=W(t,{min:.1,max:1e3});n===void 0?(this.hostCheatGoldMultiplierValue=void 0,t.value=``):this.hostCheatGoldMultiplierValue=n,this.putGameConfig()},this.handleHostCheatStartingGoldToggle=(e,t)=>{this.hostCheatStartingGold=e,this.hostCheatStartingGoldValue=q(t),this.putGameConfig()},this.handleHostCheatStartingGoldValueKeyDown=e=>{V(e,[`-`,`+`,`e`,`E`])},this.handleHostCheatStartingGoldValueChanges=e=>{let t=e.target,n=W(t,{min:.1,max:1e3});n===void 0?(this.hostCheatStartingGoldValue=void 0,t.value=``):this.hostCheatStartingGoldValue=n,this.putGameConfig()},this.handleRandomSpawnChange=e=>{this.randomSpawn=e,this.putGameConfig()},this.handleInfiniteGoldChange=e=>{this.infiniteGold=e,this.putGameConfig()},this.handleDonateGoldChange=e=>{this.donateGold=e,this.putGameConfig()},this.handleInfiniteTroopsChange=e=>{this.infiniteTroops=e,this.putGameConfig()},this.handleCompactMapChange=e=>{this.compactMap=e,this.bots=de(this.bots,e),this.nations=ue(this.nations,this.defaultNationCount,e),this.putGameConfig()},this.handleDonateTroopsChange=e=>{this.donateTroops=e,this.putGameConfig()},this.handleMaxTimerValueKeyDown=e=>{V(e,[`-`,`+`,`e`])},this.handleMaxTimerValueChanges=e=>{let t=e.target,n=K(t,{min:1,max:120,stripPattern:/[e+-]/gi});n!==void 0&&(this.maxTimerValue=n,this.putGameConfig())},this.handlePlayerLimitToggle=(e,t)=>{this.playerLimit=e,this.playerLimitValue=q(t),this.markPlayerLimitSettled(),this.putGameConfig()},this.handlePlayerLimitValueKeyDown=e=>{V(e,[`-`,`+`,`e`,`E`,`.`])},this.handlePlayerLimitValueChanges=e=>{let t=e.target,n=K(t,{min:2,max:1e3});n!==void 0&&(this.playerLimitValue=n,this.markPlayerLimitSettled(),this.putGameConfig())},this.handleStartDelayValueKeyDown=e=>{V(e,[`-`,`+`,`e`,`E`,`.`])},this.handleStartDelayValueChanges=e=>{let t=e.target,n=K(t,{min:0,max:600});n===void 0?(this.startDelayValue=void 0,t.value=``):this.startDelayValue=n,this.putGameConfig()},this.handleNationsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>400||(this.nations=t,this.nationsUpdateTimer!==null&&clearTimeout(this.nationsUpdateTimer),this.nationsUpdateTimer=window.setTimeout(()=>{this.putGameConfig(),this.nationsUpdateTimer=null},300))},this.handleWhitelistToggle=e=>{this.whitelistEnabled=e,this.putGameConfig()},this.handleAllowedPublicIdsChange=e=>{this.allowedPublicIds=e.target.value,this.putGameConfig()},this.handlePresetSelect=e=>{this.selectedPresetName=e.detail},this.handlePresetLoad=async e=>{if(this.publiclyListed)return;let t=e.detail,n=this.lobbyPresets.find(e=>e.name.toLowerCase()===t.toLowerCase());n&&(await this.importPresetConfig(n.config),this.selectedPresetName=n.name,S(h(`lobby_config.preset.loaded`),`green`))},this.handlePresetSave=t=>{if(this.shownCustomMap()!==null){S(h(`lobby_config.preset.no_custom_map`),`red`);return}let n=t.detail,r=e(n,this.exportPresetConfig(),this.userSettings);if(!r){S(h(`lobby_config.preset.save_failed`),`red`);return}this.lobbyPresets=r;let i=r.find(e=>e.name.toLowerCase()===n.trim().toLowerCase());this.selectedPresetName=i?i.name:n.trim(),S(h(`lobby_config.preset.saved`),`green`)},this.handlePresetDelete=e=>{let t=e.detail,n=te(t,this.userSettings);if(!n){S(h(`lobby_config.preset.delete_failed`),`red`);return}this.lobbyPresets=n,this.selectedPresetName.toLowerCase()===t.toLowerCase()&&(this.selectedPresetName=``),S(h(`lobby_config.preset.deleted`),`green`)},this.id=`page-host-lobby`}connectedCallback(){super.connectedCallback(),this.lobbyPresets=this.userSettings.getLobbyPresets()}get isSpectating(){let e=this.currentClientID||this.lobbyCreatorClientID;return this.clients.find(t=>t.clientID===e)?.spectator===!0}setSpectating(e){this.pendingPlayAttempt=!e,this.eventBus?.emit(new ee(e))}renderSpectateToggle(){if(!this.lobbyId)return p``;let e=this.isSpectating,t=this.clanOverflowBlocked,n=e=>`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest transition ${e?`bg-white text-black`:`text-white/60 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-white/60`}`;return p`
      <div class="flex items-center gap-1 rounded-xl bg-white/5 p-1 shrink-0">
        <button
          class=${n(!e)}
          ?disabled=${!e||t}
          title=${t?h(`private_lobby.clan_team_full`):y}
          @click=${()=>this.setSpectating(!1)}
        >
          ${h(`private_lobby.play`)}
        </button>
        <button
          class=${n(e&&!t)}
          ?disabled=${e&&!t}
          @click=${()=>this.setSpectating(!0)}
        >
          ${h(`private_lobby.spectate`)}
        </button>
      </div>
    `}async applyBrowserPick(e){if(e.kind===`map`){await this.pickCustomMap(e.entry);let t=this.customMapPick?.download;this.customMapPick?.entry===e.entry&&typeof t==`string`&&t!==`loading`&&S(h(j(t)),`red`);return}let t=this.lobbyId,n=this.customMapPicks,r=await N(e.entry.id);if(!(!this.isModalOpen||t!==this.lobbyId)&&n===this.customMapPicks&&!this.querySelector(`scenario-picker-panel`)?.hasPick()){if(typeof r==`string`){S(h(j(r)),`red`);return}this.applyScenario(r)}}getRandomString(){return Array.from({length:5},()=>`abcdefghijklmnopqrstuvwxyz0123456789`[Math.floor(Math.random()*36)]).join(``)}async buildLobbyUrl(){if(u.isOnGamePortal()){let e=await u.createInviteLink(this.lobbyId);if(e!==null)return e}return`${window.location.origin}${g.gamePath(this.lobbyId)}?lobby&s=${encodeURIComponent(this.lobbyUrlSuffix)}`}async constructUrl(){return this.lobbyUrlSuffix=this.getRandomString(),await this.buildLobbyUrl()}updateHistory(e){u.isOnGamePortal()||history.replaceState(null,``,e)}updateLobbyHistory(e){if(u.isOnGamePortal())return;let t=!this.userSettings.lobbyIdVisibility();history.replaceState(null,``,t?`/streamer-mode`:e)}startLobbyUpdates(){if(this.stopLobbyUpdates(),!this.eventBus){console.warn(`HostLobbyModal: eventBus not set, cannot subscribe to lobby updates`);return}this.eventBus.on(O,this.handleLobbyInfo)}stopLobbyUpdates(){this.eventBus?.off(O,this.handleLobbyInfo)}renderHeaderSlot(){return re({titleContent:p`
        <span
          class="text-white text-xl lg:text-2xl font-bold uppercase tracking-widest break-words hyphens-auto"
        >
          ${h(`host_modal.title`)}
        </span>
        ${this.renderVisibilityToggle()}
      `,onBack:()=>{this.leaveLobbyOnClose=!0,this.close()},ariaLabel:h(`common.back`),rightContent:p`<div class="flex flex-wrap items-center gap-2">
          ${p`<lobby-preset-controls
          .presets=${this.lobbyPresets}
          .selectedName=${this.selectedPresetName}
          ?disabled=${this.publiclyListed}
          @preset-select=${this.handlePresetSelect}
          @preset-load=${this.handlePresetLoad}
          @preset-save=${this.handlePresetSave}
          @preset-delete=${this.handlePresetDelete}
        ></lobby-preset-controls>`}${p`<copy-button
          .lobbyId=${this.lobbyId}
          .lobbySuffix=${this.lobbyUrlSuffix}
          include-lobby-query
        ></copy-button>`}${this.lobbyId?J():void 0}
        </div>`})}renderVisibilityToggle(){let e=(e,t)=>p`
      <button
        class="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${this.publiclyListed===t?`bg-malibu-blue text-white`:`text-white/50 hover:text-white`}"
        @click=${()=>this.handleVisibilitySelect(t)}
      >
        ${h(e)}
      </button>
    `;return p`
      <div
        class="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 shrink-0"
      >
        ${this.publiclyListed?y:e(`host_modal.visibility_private`,!1)}
        ${e(`host_modal.visibility_public`,!0)}
      </div>
      ${this.renderAutoStartTimer()} ${this.renderQueueButton()}
    `}renderQueueButton(){return this.publiclyListed?this.queued?p`<span
        class="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-green-500/15 text-green-400 border border-green-500/30 shrink-0"
        >${h(`host_modal.queued`)}</span
      >`:this.queuePriceHard===null||this.lobbyStartAt!==null||this.autoStartAt!==null&&w(this.autoStartAt,this.serverTimeOffset)*1e3<3e4?y:p`<button
      class="flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-green-500/15 text-green-400 border border-green-500/30 hover:bg-green-500/25 transition-all shrink-0 disabled:opacity-50"
      title=${h(`host_modal.queue_tooltip`)}
      ?disabled=${this.queueRequestInFlight}
      @click=${()=>this.showQueueConfirm=!0}
    >
      ${h(`host_modal.queue`)}
      <plutonium-icon .size=${12}></plutonium-icon>
      <span class="tabular-nums">${this.queuePriceHard}</span>
    </button>`:y}async handleQueue(){let e=this.queuePriceHard;if(this.queueRequestInFlight||e===null||!this.lobbyId)return;this.queueRequestInFlight=!0;let t=await C(this.lobbyId);if(this.queueRequestInFlight=!1,t.ok){this.queued=!0;return}if(t.error===`insufficient_balance`){this.insufficientInfo={currency:h(`cosmetics.hard`),shortfall:Math.max(1,e-this.hardBalance),item:h(`host_modal.queue_item`),canTopUp:!0};return}S(h(`host_modal.queue_failed`),`red`,3e3)}renderAutoStartTimer(){if(!this.publiclyListed||this.autoStartAt===null||this.lobbyStartAt!==null)return y;let e=w(this.autoStartAt,this.serverTimeOffset);return p`<span
      class="text-amber-300 text-xs font-bold tabular-nums shrink-0"
      title=${h(`host_modal.auto_start_timer`)}
      >${x(e)}</span
    >`}handleVisibilitySelect(e){if(!(this.listingRequestInFlight||e===this.publiclyListed||!this.lobbyId)){if(e&&!this.canListPublicly){this.showSubscriptionRequired=!0;return}if(e){this.showListLobbyDialog=!0;return}this.handlePublicListingToggle(e)}}render(){return p`${super.render()}
      <scenario-browser-picker
        @browser-pick=${this.handleBrowserPick}
      ></scenario-browser-picker>`}renderBody(){let e=this.lobbyStartAt===null?null:w(this.lobbyStartAt,this.serverTimeOffset),t=e===null?this.queued?h(`host_modal.queued_waiting`):this.seatedPlayerCount()<2?h(`host_modal.waiting`):h(`game_settings.start`):h(this.queued?`public_lobby.starting_in`:`host_modal.starting_in`,{time:x(e)}),n=[p`<toggle-input-card
        .labelKey=${`game_settings.max_timer`}
        .checked=${this.maxTimer}
        .inputMin=${1}
        .inputMax=${120}
        .inputValue=${this.maxTimerValue}
        .inputAriaLabel=${h(`game_settings.max_timer`)}
        .inputPlaceholder=${h(`game_settings.mins_placeholder`)}
        .defaultInputValue=${30}
        .minValidOnEnable=${1}
        .onToggle=${this.handleMaxTimerToggle}
        .onInput=${this.handleMaxTimerValueChanges}
        .onKeyDown=${this.handleMaxTimerValueKeyDown}
      ></toggle-input-card>`,p`<toggle-input-card
        .labelKey=${`host_modal.player_limit`}
        .checked=${this.playerLimit}
        .inputId=${`player-limit-value`}
        .inputMin=${2}
        .inputMax=${1e3}
        .inputValue=${this.playerLimitValue}
        .inputAriaLabel=${h(`host_modal.player_limit`)}
        .inputPlaceholder=${h(`host_modal.player_limit_placeholder`)}
        .defaultInputValue=${50}
        .minValidOnEnable=${2}
        .onToggle=${this.handlePlayerLimitToggle}
        .onInput=${this.handlePlayerLimitValueChanges}
        .onKeyDown=${this.handlePlayerLimitValueKeyDown}
      ></toggle-input-card>`,p`<input-card
        .labelKey=${`host_modal.start_delay`}
        .inputId=${`start-delay-value`}
        .inputMin=${0}
        .inputMax=${600}
        .inputStep=${`1`}
        .inputValue=${this.startDelayValue}
        .inputAriaLabel=${h(`host_modal.start_delay`)}
        .inputPlaceholder=${`3`}
        .defaultInputValue=${3}
        .onChange=${this.handleStartDelayValueChanges}
        .onKeyDown=${this.handleStartDelayValueKeyDown}
      ></input-card>`,p`<toggle-input-card
        .labelKey=${`host_modal.player_immunity_duration`}
        .checked=${this.spawnImmunity}
        .inputMin=${0}
        .inputMax=${120}
        .inputStep=${1}
        .inputValue=${this.spawnImmunityDurationMinutes}
        .inputAriaLabel=${h(`host_modal.player_immunity_duration`)}
        .inputPlaceholder=${h(`game_settings.mins_placeholder`)}
        .defaultInputValue=${5}
        .minValidOnEnable=${0}
        .onToggle=${this.handleSpawnImmunityToggle}
        .onInput=${this.handleSpawnImmunityDurationInput}
        .onKeyDown=${this.handleSpawnImmunityDurationKeyDown}
      ></toggle-input-card>`,p`<toggle-input-card
        .labelKey=${`game_settings.custom_alliances`}
        .checked=${this.customAlliances}
        .inputMin=${0}
        .inputMax=${15}
        .inputStep=${1}
        .inputValue=${this.customAllianceMinutes}
        .inputAriaLabel=${h(`game_settings.custom_alliances`)}
        .inputPlaceholder=${h(`game_settings.mins_placeholder`)}
        .defaultInputValue=${0}
        .minValidOnEnable=${0}
        .zeroLabel=${`(${h(`public_game_modifier.disable_alliances`)})`}
        .onToggle=${this.handleCustomAlliancesToggle}
        .onInput=${this.handleCustomAllianceMinutesInput}
        .onKeyDown=${this.handleCustomAllianceMinutesKeyDown}
      ></toggle-input-card>`,p`<toggle-input-card
        .labelKey=${`game_settings.overtime`}
        .checked=${this.overtime}
        .inputMin=${1}
        .inputMax=${120}
        .inputStep=${1}
        .inputValue=${this.overtimeStartMinutes}
        .inputAriaLabel=${h(`game_settings.overtime`)}
        .inputPlaceholder=${h(`game_settings.mins_placeholder`)}
        .defaultInputValue=${30}
        .minValidOnEnable=${1}
        .onToggle=${this.handleOvertimeToggle}
        .onInput=${this.handleOvertimeMinutesInput}
        .onKeyDown=${this.handleOvertimeMinutesKeyDown}
      ></toggle-input-card>`,p`<toggle-input-card
        .labelKey=${`game_settings.win_threshold`}
        .checked=${this.winThreshold}
        .inputId=${`win-threshold-value`}
        .inputMin=${10}
        .inputMax=${99.9}
        .inputStep=${`0.1`}
        .inputValue=${this.winThresholdValue}
        .inputAriaLabel=${h(`game_settings.win_threshold`)}
        .inputPlaceholder=${`80`}
        .defaultInputValue=${80}
        .minValidOnEnable=${10}
        .onToggle=${this.handleWinThresholdToggle}
        .onChange=${this.handleWinThresholdValueChanges}
        .onKeyDown=${this.handleWinThresholdValueKeyDown}
      ></toggle-input-card>`,p`<toggle-input-card
        .labelKey=${`game_settings.gold_multiplier`}
        .checked=${this.goldMultiplier}
        .inputId=${`gold-multiplier-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.goldMultiplierValue}
        .inputAriaLabel=${h(`game_settings.gold_multiplier`)}
        .inputPlaceholder=${`2.0x`}
        .defaultInputValue=${2}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleGoldMultiplierToggle}
        .onChange=${this.handleGoldMultiplierValueChanges}
        .onKeyDown=${this.handleGoldMultiplierValueKeyDown}
      ></toggle-input-card>`,p`<toggle-input-card
        .labelKey=${`game_settings.starting_gold`}
        .checked=${this.startingGold}
        .inputId=${`starting-gold-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.startingGoldValue}
        .inputAriaLabel=${h(`game_settings.starting_gold`)}
        .inputPlaceholder=${`5`}
        .defaultInputValue=${5}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleStartingGoldToggle}
        .onChange=${this.handleStartingGoldValueChanges}
        .onKeyDown=${this.handleStartingGoldValueKeyDown}
      ></toggle-input-card>`,...this.publiclyListed?[]:[p`<toggle-input-card
              .labelKey=${`host_modal.player_whitelist`}
              .checked=${this.whitelistEnabled}
              .inputType=${`text`}
              .inputId=${`allowed-public-ids`}
              .inputValue=${this.allowedPublicIds}
              .inputAriaLabel=${h(`host_modal.player_whitelist`)}
              .inputPlaceholder=${h(`host_modal.player_whitelist_placeholder`)}
              .onToggle=${this.handleWhitelistToggle}
              .onChange=${this.handleAllowedPublicIdsChange}
            ></toggle-input-card>`]],r=[p`<toggle-input-card
        .labelKey=${`game_settings.gold_multiplier`}
        .checked=${this.hostCheatGoldMultiplier}
        .inputId=${`host-cheat-gold-multiplier-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.hostCheatGoldMultiplierValue}
        .inputAriaLabel=${h(`game_settings.gold_multiplier`)}
        .inputPlaceholder=${`2.0x`}
        .defaultInputValue=${2}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleHostCheatGoldMultiplierToggle}
        .onChange=${this.handleHostCheatGoldMultiplierValueChanges}
        .onKeyDown=${this.handleHostCheatGoldMultiplierValueKeyDown}
      ></toggle-input-card>`,p`<toggle-input-card
        .labelKey=${`game_settings.starting_gold`}
        .checked=${this.hostCheatStartingGold}
        .inputId=${`host-cheat-starting-gold-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.hostCheatStartingGoldValue}
        .inputAriaLabel=${h(`game_settings.starting_gold`)}
        .inputPlaceholder=${`5`}
        .defaultInputValue=${5}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleHostCheatStartingGoldToggle}
        .onChange=${this.handleHostCheatStartingGoldValueChanges}
        .onKeyDown=${this.handleHostCheatStartingGoldValueKeyDown}
      ></toggle-input-card>`];return p`
      <div class="flex flex-col h-full">
        <div
          class="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-6 mr-1 mx-auto w-full max-w-5xl"
        >
          <jj-tracker class="mb-6"></jj-tracker>
          ${this.publiclyListed?p`<div
                  class="mb-6 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm font-medium text-amber-300"
                >
                  ${h(`host_modal.settings_locked_listed`)}
                </div>`:y}
          ${this.renderScenario()} ${this.renderCustomMap()}
          <!-- Players joined a listed lobby for its advertised settings, so
               they are frozen (the server rejects changes too). A scenario's
               snapshot has its own, so the lobby's don't apply. -->
          <game-config-settings
            class="block"
            ?hidden=${this.shownScenario()!==null}
            .locked=${this.publiclyListed}
            .sectionGapClass=${`space-y-10`}
            .settings=${{map:{selected:this.shownCustomMap()===null?this.selectedMap:se,useRandom:this.useRandomMap,randomMapDivider:!0,customTab:this.scenarioAllowed&&!this.publiclyListed?p`<custom-map-list
                        .selected=${this.customMapPick}
                        @custom-map-pick=${this.handleCustomMapPick}
                        @open-scenario-browser=${this.openBrowser}
                      ></custom-map-list>`:void 0},difficulty:{selected:this.selectedDifficulty,disabled:this.nations===0},gameMode:{selected:this.gameMode},teamCount:{selected:this.teamCount},options:{bots:{value:this.bots,labelKey:`game_settings.bots`,disabledKey:`common.disabled`},nations:{value:this.nations,defaultValue:this.defaultNationCount,labelKey:`game_settings.nations`,disabledKey:`common.disabled`},toggles:[{labelKey:`game_settings.instant_build`,checked:this.instantBuild},{labelKey:`game_settings.random_spawn`,checked:this.randomSpawn},{labelKey:`host_modal.donate_gold`,checked:this.donateGold},{labelKey:`host_modal.donate_troops`,checked:this.donateTroops},{labelKey:`game_settings.infinite_gold`,checked:this.infiniteGold},{labelKey:`game_settings.infinite_troops`,checked:this.infiniteTroops},{labelKey:`game_settings.compact_map`,checked:this.compactMap},{labelKey:`host_modal.anonymous_players`,checked:this.anonymizeNames},{labelKey:`host_modal.disable_clan_tags`,checked:this.disableClanTags,hidden:(this.lobbyGameMode??this.gameMode)!==D.Team},{labelKey:`game_settings.water_nukes`,checked:this.waterNukes},{labelKey:`game_settings.doomsday_clock`,checked:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed},...this.publiclyListed?[]:[{labelKey:`host_modal.host_cheats`,checked:this.hostCheatsEnabled},{labelKey:`host_modal.crowd_control`,checked:this.crowdControl}]],inputCards:n},hostCheats:{titleKey:`host_modal.host_cheats`,visible:this.hostCheatsEnabled&&!this.publiclyListed,toggles:[{labelKey:`game_settings.infinite_gold`,checked:this.hostCheatInfiniteGold},{labelKey:`game_settings.infinite_troops`,checked:this.hostCheatInfiniteTroops}],inputCards:r},unitTypes:{titleKey:`game_settings.disable_units`,disabledUnits:this.disabledUnits}}}
            @map-selected=${this.handleConfigMapSelected}
            @random-map-selected=${this.handleConfigRandomMapSelected}
            @difficulty-selected=${this.handleConfigDifficultySelected}
            @doomsday-clock-speed-selected=${this.handleConfigDoomsdayClockSpeedSelected}
            @game-mode-selected=${this.handleConfigGameModeSelected}
            @team-count-selected=${this.handleConfigTeamCountSelected}
            @bots-changed=${this.handleBotsChange}
            @nations-changed=${this.handleNationsChange}
            @option-toggle-changed=${this.handleConfigOptionToggleChanged}
            @host-cheat-toggle-changed=${this.handleConfigHostCheatToggleChanged}
            @unit-toggle-changed=${this.handleConfigUnitToggleChanged}
          ></game-config-settings>

          <lobby-player-view
            class="mt-10"
            .gameMode=${this.gameMode}
            .clients=${this.clients}
            .lobbyCreatorClientID=${this.lobbyCreatorClientID}
            .currentClientID=${this.lobbyCreatorClientID}
            .myFriends=${this.myFriends}
            .teamCount=${this.teamCount}
            .nationCount=${this.shownScenario()===null?this.nations:0}
            .onKickPlayer=${this.publiclyListed?void 0:e=>this.kickPlayer(e)}
            .onToggleNameReveal=${this.publiclyListed?void 0:e=>this.toggleNameReveal(e)}
            .nameReveals=${this.nameReveals}
            .anonymizeNames=${this.anonymizeNames}
          ></lobby-player-view>
        </div>

        <!-- Player List / footer -->
        <div
          class="p-6 pt-4 compact:py-3 border-t border-white/10 bg-black/20 shrink-0 flex items-center gap-3"
        >
          ${this.renderSpectateToggle()}
          <o-button
            class="flex-1"
            variant=${e===null?`primary`:`warning`}
            width="block"
            size="lg"
            .title=${t}
            .uppercase=${e===null}
            ?disable=${this.queued||this.lobbyStartAt===null&&this.seatedPlayerCount()<2}
            @click=${this.toggleGameStartTimer}
          ></o-button>
        </div>

        ${this.showListLobbyDialog?p`<list-lobby-dialog
                .currentPlayers=${this.seatedPlayerCount()}
                .suggestedMaxPlayers=${this.playerLimit?this.playerLimitValue:void 0}
                .playerTeams=${this.gameMode===D.Team?this.teamCount:void 0}
                .scenarioPlayers=${this.shownScenario()===null?void 0:this.scenarioSeats}
                @cancel=${()=>this.showListLobbyDialog=!1}
                @confirm=${e=>{this.showListLobbyDialog=!1,this.handlePublicListingToggle(!0,e.detail)}}
              ></list-lobby-dialog>`:``}
        ${this.showQueueConfirm&&this.queuePriceHard!==null?p`<confirm-dialog
                .heading=${h(`host_modal.queue_confirm_title`)}
                .message=${h(`host_modal.queue_confirm_body`,{price:this.queuePriceHard})}
                variant="warning"
                .confirmText=${h(`host_modal.queue_confirm`)}
                @cancel=${()=>this.showQueueConfirm=!1}
                @confirm=${()=>{this.showQueueConfirm=!1,this.handleQueue()}}
              ></confirm-dialog>`:``}
        <insufficient-currency-dialog
          .info=${this.insufficientInfo}
          @close=${()=>this.insufficientInfo=null}
        ></insufficient-currency-dialog>
        ${this.showSubscriptionRequired?p`<confirm-dialog
                .heading=${h(`host_modal.subscription_required_title`)}
                .message=${h(`host_modal.subscription_required_body`)}
                variant="warning"
                .showClose=${!0}
                .buttons=${`confirmOnly`}
                .confirmText=${h(`host_modal.view_subscriptions`)}
                @cancel=${()=>this.showSubscriptionRequired=!1}
                @confirm=${()=>{this.showSubscriptionRequired=!1,window.location.href=`/#modal=store&tab=subscriptions&from=host_lobby`}}
              ></confirm-dialog>`:``}
      </div>
    `}onOpen(e){this.lobbyPresets=this.userSettings.getLobbyPresets(),this.leaveLobbyOnClose=!0,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.currentClientID=``,this.browserPick=le(e),this.startLobbyUpdates(),ae().then(e=>{this.canListPublicly=g.env()===T.Dev||e!==!1&&e.player.canCreatePublicLobbies,this.hardBalance=e===!1?0:e.player.currency?.hard??0,this.scenarioAllowed=M(e)}),ce().then(e=>{this.queuePriceHard=e?.lobbyQueue?.priceHard??null});let t=typeof e?.existingLobbyId==`string`?e.existingLobbyId:null;if(t!==null){this.attachToExistingLobby(t).catch(()=>{navigator.clipboard.writeText(``).catch(()=>{})}),this.loadNationCount();return}n().then(async({lobby:e,creatorToken:t})=>{if(this.lobbyId=e.gameID,!_(this.lobbyId))throw Error(`Invalid lobby ID format: ${this.lobbyId}`);u.showInviteButton(this.lobbyId);let n=await this.constructUrl();return this.updateLobbyHistory(n),await this.updateComplete,this.querySelector(`copy-button`)?.handleCopy(),t}).then(e=>{this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:this.lobbyId,source:`host`,creatorToken:e},bubbles:!0,composed:!0,cancelable:!0}))}).catch(()=>{navigator.clipboard.writeText(``).catch(()=>{})}),this.loadNationCount()}async attachToExistingLobby(e){if(!_(e))throw Error(`Invalid lobby ID format: ${e}`);this.lobbyId=e,u.showInviteButton(this.lobbyId);let t=await this.constructUrl();this.updateLobbyHistory(t),await this.updateComplete,this.querySelector(`copy-button`)?.handleCopy(),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:this.lobbyId,source:`host`},bubbles:!0,composed:!0,cancelable:!0}))}leaveLobby(){this.lobbyId&&this.dispatchEvent(new CustomEvent(`leave-lobby`,{detail:{lobby:this.lobbyId},bubbles:!0,composed:!0}))}disarmLeaveOnClose(){this.leaveLobbyOnClose=!1}closeWithoutLeaving(){this.disarmLeaveOnClose(),this.close()}confirmBeforeClose(){return this.confirmClose(h(`host_modal.leave_confirmation`))}onClose(){console.log(`Closing host lobby modal`),this.closeCount++,this.browserPick=null,this.stopLobbyUpdates(),this.leaveLobbyOnClose&&(this.leaveLobby(),this.updateHistory(`/`)),u.hideInviteButton(),this.botsUpdateTimer!==null&&(clearTimeout(this.botsUpdateTimer),this.botsUpdateTimer=null),this.nationsUpdateTimer!==null&&(clearTimeout(this.nationsUpdateTimer),this.nationsUpdateTimer=null),this.selectedPresetName=``,this.selectedMap=s.World,this.selectedDifficulty=k.Easy,this.nations=0,this.defaultNationCount=0,this.gameMode=D.FFA,this.teamCount=2,this.bots=400,this.spawnImmunity=!1,this.spawnImmunityDurationMinutes=void 0,this.infiniteGold=!1,this.donateGold=!1,this.infiniteTroops=!1,this.donateTroops=!1,this.maxTimer=!1,this.maxTimerValue=void 0,this.winThreshold=!1,this.winThresholdValue=void 0,this.winThresholdLoadedFor=null,this.playerLimit=!1,this.playerLimitValue=void 0,this.playerLimitLoadedFor=null,this.startDelayValue=3,this.instantBuild=!1,this.randomSpawn=!1,this.compactMap=!1,this.useRandomMap=!1,this.disabledUnits=[],this.lobbyId=``,this.clients=[],this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.currentClientID=``,this.lobbyCreatorClientID=``,this.goldMultiplier=!1,this.goldMultiplierValue=void 0,this.startingGold=!1,this.startingGoldValue=void 0,this.customAlliances=!1,this.customAllianceMinutes=void 0,this.doomsdayClock=!1,this.doomsdayClockSpeed=`normal`,this.overtime=!1,this.overtimeStartMinutes=void 0,this.anonymizeNames=!1,this.disableClanTags=!1,this.disableClanTagsLoadedFor=null,this.gameModeLoadedFor=null,this.nameReveals=[],this.whitelistEnabled=!1,this.allowedPublicIds=``,this.waterNukes=!1,this.hostCheatsEnabled=!1,this.crowdControl=!1,this.hostCheatInfiniteGold=!1,this.hostCheatInfiniteTroops=!1,this.hostCheatGoldMultiplier=!1,this.hostCheatGoldMultiplierValue=void 0,this.hostCheatStartingGold=!1,this.hostCheatStartingGoldValue=void 0,this.publiclyListed=!1,this.showSubscriptionRequired=!1,this.showListLobbyDialog=!1,this.queued=!1,this.queueRequestInFlight=!1,this.showQueueConfirm=!1,this.insufficientInfo=null,this.autoStartAt=null,this.scenarioAllowed=!1,this.scenario=null,this.setPendingScenario(null),this.clearCustomMap(),this.lobbyGameMode=void 0,this.querySelector(`scenario-picker-panel`)?.reset();let e=this.querySelector(`scenario-browser-picker`);e?.isOpen?.()&&e.close()}shownScenario(){return this.scenario??this.pendingScenario}setPendingScenario(e){this.pendingScenarioTimer!==null&&(clearTimeout(this.pendingScenarioTimer),this.pendingScenarioTimer=null),this.pendingScenario=e,e!==null&&(this.pendingScenarioTimer=window.setTimeout(()=>{this.pendingScenarioTimer=null,this.pendingScenario=null},Q))}shownCustomMap(){return this.customMap??this.pendingCustomMap}setPendingCustomMap(e){this.pendingCustomMapTimer!==null&&(clearTimeout(this.pendingCustomMapTimer),this.pendingCustomMapTimer=null),this.pendingCustomMap=e,e!==null&&(this.pendingCustomMapTimer=window.setTimeout(()=>{this.pendingCustomMapTimer=null,this.pendingCustomMap=null},Q))}clearCustomMap(){this.customMapPicks++,this.customMapPick=null,this.customMap=null,this.setPendingCustomMap(null)}async pickCustomMap(e){let t=++this.customMapPicks;this.querySelector(`scenario-picker-panel`)?.reset(),this.customMapPick={entry:e,download:`loading`};let n=await P(e.id);if(t!==this.customMapPicks||(this.customMapPick={entry:e,download:n},typeof n==`string`))return;I(n.customMap,n.bundle),this.setPendingCustomMap(n.customMap),this.useRandomMap=!1;let r=n.bundle.files.manifest.nations.length;this.eventBus?.emit(new m({...n.customMap,nationCount:r})),this.defaultNationCount=r,this.nations=this.compactMap?Math.max(0,Math.floor(r*.25)):r,this.putGameConfig()}renderCustomMap(){let e=this.shownCustomMap();return e===null?y:p`<lobby-scenario-card
      class="block mb-10"
      map
      .scenario=${e}
      .onClear=${this.publiclyListed?void 0:()=>{this.clearCustomMap(),this.eventBus?.emit(new m(null)),this.loadNationCount().then(()=>this.putGameConfig())}}
    ></lobby-scenario-card>`}renderScenario(){let e=this.shownScenario();return e===null?!this.scenarioAllowed||this.publiclyListed?y:p`<scenario-picker-panel
      class="block mb-10"
      lobby
      @choose-scenario=${this.chooseScenario}
      @open-scenario-browser=${this.openBrowser}
    ></scenario-picker-panel>`:p`<lobby-scenario-card
        class="block mb-10"
        .scenario=${e}
        .onClear=${this.publiclyListed?void 0:()=>{this.setPendingScenario(null),this.eventBus?.emit(new o(null))}}
      ></lobby-scenario-card>`}applyScenario(e){let{id:t,version:n,bundle:r,nations:i}=e;if(this.gameMode===D.Team||this.lobbyGameMode===D.Team){S(h(`scenario_picker.lobby_team_mode`),`red`);return}if(i.length<2){S(h(`scenario_picker.lobby_too_few_nations`),`red`);return}let a=this.seatedPlayerCount();if(a>i.length){S(h(`scenario_picker.lobby_too_many_players`,{nations:i.length,players:a}),`red`);return}let s={id:t,version:n,hash:r.header.hash};this.clearCustomMap(),F(s,r),this.setPendingScenario(s),this.scenarioSeats=i.length;let{playerTeams:c}=r.header;this.eventBus?.emit(new o({...s,nations:i.map(e=>e.id),...c===void 0?{}:{playerTeams:c,teams:i.map(e=>e.team)}})),this.querySelector(`scenario-picker-panel`)?.reset()}async handleSelectRandomMap(){this.clearCustomMap();let e=this.customMapPicks;this.useRandomMap=!0,this.selectedMap=G(),await this.loadNationCount(),this.putGameConfig(e)}async handleMapSelection(e){this.clearCustomMap();let t=this.customMapPicks;this.selectedMap=e,this.useRandomMap=!1,await this.loadNationCount(),this.putGameConfig(t)}async handleDifficultySelection(e){this.selectedDifficulty=e,this.putGameConfig()}markPlayerLimitSettled(){this.playerLimitLoadedFor=this.lobbyId}seatedPlayerCount(){return this.clients.filter(e=>e.spectator!==!0).length}async handleGameModeSelection(e){this.gameMode=e,this.lobbyGameMode=e,this.gameModeLoadedFor=this.lobbyId||null,this.gameMode===D.Team?(this.donateGold=!0,this.donateTroops=!0):(this.donateGold=!1,this.donateTroops=!1),this.putGameConfig()}async handleTeamCountSelection(e){this.teamCount=e,this.putGameConfig()}async handlePublicListingToggle(e,t){this.listingRequestInFlight=!0;let n=this.publiclyListed;this.publiclyListed=e;let r=await oe(this.lobbyId,e,t);r.ok?(this.publiclyListed=r.listed,!n&&r.listed&&t?.maxPlayers!==void 0&&(this.playerLimit=!0,this.playerLimitValue=t.maxPlayers)):(this.publiclyListed=!e,this.showListingError(r.error)),this.listingRequestInFlight=!1}showListingError(e){let t=`private_lobby.listing_failed`;e===`subscription_required`?t=`private_lobby.listing_requires_subscription`:e===`listing_limit_reached`?t=`private_lobby.listing_limit_reached`:e===`listing_whitelist_enabled`?t=`private_lobby.listing_whitelist_enabled`:e===`listing_host_cheats_enabled`?t=`private_lobby.listing_host_cheats_enabled`:e===`listing_crowd_control_enabled`?t=`private_lobby.listing_crowd_control_enabled`:e===`listing_full`?t=`private_lobby.listing_full`:e===`listing_max_players_too_low`?t=`private_lobby.listing_max_players_too_low`:e===`listing_max_players_too_high`&&(t=`private_lobby.listing_max_players_too_high`),S(h(t),`red`,3e3)}parseAllowedPublicIds(){let e=this.allowedPublicIds.split(/[\s,]+/).map(e=>e.trim()).filter(e=>e.length>0).slice(0,200);return e.length>0?e:void 0}exportPresetConfig(){return{gameMap:this.selectedMap,useRandomMap:this.useRandomMap,compactMap:this.compactMap,difficulty:this.selectedDifficulty,gameMode:this.gameMode,teamCount:this.teamCount,bots:this.bots,nations:U(this.nations,this.defaultNationCount),infiniteGold:this.infiniteGold,donateGold:this.donateGold,infiniteTroops:this.infiniteTroops,donateTroops:this.donateTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,maxTimer:this.maxTimer,maxTimerValue:this.maxTimerValue,disabledUnits:[...this.disabledUnits],goldMultiplier:this.goldMultiplier,goldMultiplierValue:this.goldMultiplierValue,startingGold:this.startingGold,startingGoldValue:this.startingGoldValue,customAlliances:this.customAlliances,customAllianceMinutes:this.customAllianceMinutes,waterNukes:this.waterNukes,doomsdayClock:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed,overtime:this.overtime,overtimeStartMinutes:this.overtimeStartMinutes,spawnImmunity:this.spawnImmunity,spawnImmunityDurationMinutes:this.spawnImmunityDurationMinutes,playerLimit:this.playerLimit,playerLimitValue:this.playerLimitValue,startDelayValue:this.startDelayValue,anonymizeNames:this.anonymizeNames,disableClanTags:this.disableClanTags,whitelistEnabled:this.whitelistEnabled,allowedPublicIds:this.allowedPublicIds,hostCheatsEnabled:this.hostCheatsEnabled,hostCheatInfiniteGold:this.hostCheatInfiniteGold,hostCheatInfiniteTroops:this.hostCheatInfiniteTroops,hostCheatGoldMultiplier:this.hostCheatGoldMultiplier,hostCheatGoldMultiplierValue:this.hostCheatGoldMultiplierValue,hostCheatStartingGold:this.hostCheatStartingGold,hostCheatStartingGoldValue:this.hostCheatStartingGoldValue}}async importPresetConfig(e){this.clearCustomMap();let t=this.customMapPicks;this.useRandomMap=e.useRandomMap??!1,this.selectedMap=this.useRandomMap?G():e.gameMap,this.compactMap=e.compactMap??!1,this.selectedDifficulty=e.difficulty,this.gameMode=D.FFA,this.lobbyGameMode=D.FFA,this.teamCount=e.teamCount,this.bots=e.bots;let n=e.gameMode===D.Team;this.infiniteGold=e.infiniteGold??!1,this.donateGold=e.donateGold??n,this.infiniteTroops=e.infiniteTroops??!1,this.donateTroops=e.donateTroops??n,this.instantBuild=e.instantBuild??!1,this.randomSpawn=e.randomSpawn??!1,this.maxTimer=e.maxTimer??!1,this.maxTimerValue=e.maxTimerValue,this.disabledUnits=e.disabledUnits?[...e.disabledUnits]:[],this.goldMultiplier=e.goldMultiplier??!1,this.goldMultiplierValue=e.goldMultiplierValue,this.startingGold=e.startingGold??!1,this.startingGoldValue=e.startingGoldValue,this.customAlliances=e.customAlliances??!1,this.customAllianceMinutes=e.customAllianceMinutes,this.waterNukes=e.waterNukes??!1,this.doomsdayClock=e.doomsdayClock??!1,this.doomsdayClockSpeed=e.doomsdayClockSpeed??`normal`,this.overtime=e.overtime??!1,this.overtimeStartMinutes=e.overtimeStartMinutes,e.spawnImmunity!==void 0&&(this.spawnImmunity=e.spawnImmunity),e.spawnImmunityDurationMinutes!==void 0&&(this.spawnImmunityDurationMinutes=e.spawnImmunityDurationMinutes),e.playerLimit!==void 0&&(this.playerLimit=e.playerLimit,this.markPlayerLimitSettled()),e.playerLimitValue!==void 0&&(this.playerLimitValue=e.playerLimitValue),e.startDelayValue!==void 0&&(this.startDelayValue=e.startDelayValue),e.anonymizeNames!==void 0&&(this.anonymizeNames=e.anonymizeNames),e.disableClanTags!==void 0&&(this.disableClanTags=e.disableClanTags,this.disableClanTagsLoadedFor=this.lobbyId||null,this.gameModeLoadedFor=this.lobbyId||null),e.whitelistEnabled!==void 0&&(this.whitelistEnabled=e.whitelistEnabled),e.allowedPublicIds!==void 0&&(this.allowedPublicIds=e.allowedPublicIds),e.hostCheatsEnabled!==void 0&&(this.hostCheatsEnabled=e.hostCheatsEnabled),e.hostCheatInfiniteGold!==void 0&&(this.hostCheatInfiniteGold=e.hostCheatInfiniteGold),e.hostCheatInfiniteTroops!==void 0&&(this.hostCheatInfiniteTroops=e.hostCheatInfiniteTroops),e.hostCheatGoldMultiplier!==void 0&&(this.hostCheatGoldMultiplier=e.hostCheatGoldMultiplier),e.hostCheatGoldMultiplierValue!==void 0&&(this.hostCheatGoldMultiplierValue=e.hostCheatGoldMultiplierValue),e.hostCheatStartingGold!==void 0&&(this.hostCheatStartingGold=e.hostCheatStartingGold),e.hostCheatStartingGoldValue!==void 0&&(this.hostCheatStartingGoldValue=e.hostCheatStartingGoldValue),await this.loadNationCount(),e.nations!==void 0&&(this.nations=B(e.nations,this.defaultNationCount)),this.lobbyGameMode=e.gameMode,await this.putGameConfig(t)}async putGameConfig(e){let t=this.spawnImmunityDurationMinutes?this.spawnImmunityDurationMinutes*60*10:0,n=await this.constructUrl();this.updateLobbyHistory(n),this.dispatchEvent(new CustomEvent(`update-game-config`,{detail:{config:{gameMap:e===this.customMapPicks||this.shownCustomMap()===null?this.selectedMap:void 0,gameMapSize:this.compactMap?r.Compact:r.Normal,difficulty:this.selectedDifficulty,bots:this.bots,infiniteGold:this.infiniteGold,donateGold:this.donateGold,infiniteTroops:this.infiniteTroops,donateTroops:this.donateTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,crowdControl:this.crowdControl,gameMode:this.gameMode,disabledUnits:this.disabledUnits,spawnImmunityDuration:this.spawnImmunity?t:null,playerTeams:this.teamCount,nations:U(this.nations,this.defaultNationCount),maxTimerValue:this.maxTimer===!0?this.maxTimerValue:null,winThresholdTenths:this.winThreshold===!0&&this.winThresholdValue!==void 0?Math.round(this.winThresholdValue*10):this.winThresholdLoadedFor===this.lobbyId?null:void 0,maxPlayers:this.playerLimit===!0&&this.playerLimitValue!==void 0?this.playerLimitValue:this.playerLimitLoadedFor===this.lobbyId?null:void 0,startDelay:this.startDelayValue,goldMultiplier:this.goldMultiplier===!0?this.goldMultiplierValue:null,startingGold:this.startingGold===!0&&this.startingGoldValue!==void 0?Math.round(this.startingGoldValue*1e6):null,customAllianceDuration:this.customAlliances?this.customAllianceMinutes??0:null,doomsdayClock:this.doomsdayClock?{enabled:!0,speed:this.doomsdayClockSpeed}:{enabled:!1},overtime:this.overtime?{enabled:!0,startMinutes:this.overtimeStartMinutes??30}:{enabled:!1},anonymizeNames:this.anonymizeNames,disableClanTags:(this.lobbyGameMode??this.gameMode)===D.Team?this.disableClanTags:!1,nameReveals:this.nameReveals,allowedPublicIds:this.whitelistEnabled?this.parseAllowedPublicIds()??[]:[],waterNukes:this.waterNukes?!0:null,hostCheats:this.hostCheatsEnabled?{infiniteGold:this.hostCheatInfiniteGold||void 0,infiniteTroops:this.hostCheatInfiniteTroops||void 0,goldMultiplier:this.hostCheatGoldMultiplier===!0?this.hostCheatGoldMultiplierValue:null,startingGold:this.hostCheatStartingGold===!0&&this.hostCheatStartingGoldValue!==void 0?Math.round(this.hostCheatStartingGoldValue*1e6):null}:void 0}},bubbles:!0,composed:!0}))}toggleNameReveal(e){this.nameReveals=this.nameReveals.includes(e)?this.nameReveals.filter(t=>t!==e):[...this.nameReveals,e],this.putGameConfig()}async toggleGameStartTimer(){await this.putGameConfig(),console.log(`Starting private game with map: ${s[this.selectedMap]} ${this.useRandomMap?` (Randomly selected)`:``}`),this.leaveLobbyOnClose=!1,this.dispatchEvent(new CustomEvent(`toggle_game_start_timer`,{bubbles:!0,composed:!0}))}kickPlayer(e){this.dispatchEvent(new CustomEvent(`kick-player`,{detail:{target:e},bubbles:!0,composed:!0}))}async loadNationCount(){let e=this.selectedMap,t=this.customMapPicks;try{let n=await this.mapLoader.getMapData(e).manifest();this.selectedMap===e&&t===this.customMapPicks&&(this.defaultNationCount=n.nations.length,this.nations=this.compactMap?Math.max(0,Math.floor(n.nations.length*.25)):n.nations.length)}catch(e){console.warn(`Failed to load nation count`,e)}}};E([a()],$.prototype,`selectedMap`,void 0),E([a()],$.prototype,`selectedDifficulty`,void 0),E([a()],$.prototype,`nations`,void 0),E([a()],$.prototype,`defaultNationCount`,void 0),E([a()],$.prototype,`gameMode`,void 0),E([a()],$.prototype,`teamCount`,void 0),E([a()],$.prototype,`lobbyPresets`,void 0),E([a()],$.prototype,`selectedPresetName`,void 0),E([a()],$.prototype,`bots`,void 0),E([a()],$.prototype,`spawnImmunity`,void 0),E([a()],$.prototype,`spawnImmunityDurationMinutes`,void 0),E([a()],$.prototype,`infiniteGold`,void 0),E([a()],$.prototype,`donateGold`,void 0),E([a()],$.prototype,`infiniteTroops`,void 0),E([a()],$.prototype,`donateTroops`,void 0),E([a()],$.prototype,`maxTimer`,void 0),E([a()],$.prototype,`maxTimerValue`,void 0),E([a()],$.prototype,`winThreshold`,void 0),E([a()],$.prototype,`winThresholdValue`,void 0),E([a()],$.prototype,`playerLimit`,void 0),E([a()],$.prototype,`playerLimitValue`,void 0),E([a()],$.prototype,`startDelayValue`,void 0),E([a()],$.prototype,`instantBuild`,void 0),E([a()],$.prototype,`randomSpawn`,void 0),E([a()],$.prototype,`compactMap`,void 0),E([a()],$.prototype,`goldMultiplier`,void 0),E([a()],$.prototype,`goldMultiplierValue`,void 0),E([a()],$.prototype,`startingGold`,void 0),E([a()],$.prototype,`startingGoldValue`,void 0),E([a()],$.prototype,`customAlliances`,void 0),E([a()],$.prototype,`customAllianceMinutes`,void 0),E([a()],$.prototype,`doomsdayClock`,void 0),E([a()],$.prototype,`doomsdayClockSpeed`,void 0),E([a()],$.prototype,`overtime`,void 0),E([a()],$.prototype,`overtimeStartMinutes`,void 0),E([a()],$.prototype,`anonymizeNames`,void 0),E([a()],$.prototype,`disableClanTags`,void 0),E([a()],$.prototype,`nameReveals`,void 0),E([a()],$.prototype,`whitelistEnabled`,void 0),E([a()],$.prototype,`allowedPublicIds`,void 0),E([a()],$.prototype,`waterNukes`,void 0),E([a()],$.prototype,`lobbyId`,void 0),E([a()],$.prototype,`lobbyUrlSuffix`,void 0),E([a()],$.prototype,`clients`,void 0),E([a()],$.prototype,`myFriends`,void 0),E([a()],$.prototype,`useRandomMap`,void 0),E([a()],$.prototype,`disabledUnits`,void 0),E([a()],$.prototype,`hostCheatsEnabled`,void 0),E([a()],$.prototype,`crowdControl`,void 0),E([a()],$.prototype,`hostCheatInfiniteGold`,void 0),E([a()],$.prototype,`hostCheatInfiniteTroops`,void 0),E([a()],$.prototype,`hostCheatGoldMultiplier`,void 0),E([a()],$.prototype,`hostCheatGoldMultiplierValue`,void 0),E([a()],$.prototype,`hostCheatStartingGold`,void 0),E([a()],$.prototype,`hostCheatStartingGoldValue`,void 0),E([a()],$.prototype,`lobbyCreatorClientID`,void 0),E([a()],$.prototype,`lobbyStartAt`,void 0),E([a()],$.prototype,`serverTimeOffset`,void 0),E([a()],$.prototype,`canListPublicly`,void 0),E([a()],$.prototype,`publiclyListed`,void 0),E([a()],$.prototype,`showSubscriptionRequired`,void 0),E([a()],$.prototype,`showListLobbyDialog`,void 0),E([a()],$.prototype,`autoStartAt`,void 0),E([a()],$.prototype,`queued`,void 0),E([a()],$.prototype,`queuePriceHard`,void 0),E([a()],$.prototype,`queueRequestInFlight`,void 0),E([a()],$.prototype,`showQueueConfirm`,void 0),E([a()],$.prototype,`insufficientInfo`,void 0),E([a()],$.prototype,`scenarioAllowed`,void 0),E([a()],$.prototype,`scenario`,void 0),E([a()],$.prototype,`pendingScenario`,void 0),E([a()],$.prototype,`customMap`,void 0),E([a()],$.prototype,`pendingCustomMap`,void 0),E([a()],$.prototype,`customMapPick`,void 0),E([a()],$.prototype,`lobbyGameMode`,void 0),E([i({attribute:!1})],$.prototype,`eventBus`,void 0),E([a()],$.prototype,`clanOverflowBlocked`,void 0),E([a()],$.prototype,`currentClientID`,void 0),$=E([f(`host-lobby-modal`)],$);export{$ as HostLobbyModal};