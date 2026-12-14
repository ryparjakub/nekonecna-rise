import{$r as e,Ac as t,Bo as n,Co as r,Do as i,Gr as a,Jr as o,Jt as s,Ko as c,Kt as l,Mu as u,Qr as d,So as f,Xr as p,Yr as m,Zr as h,_o as g,bo as _,bu as v,cu as ee,ei as te,gu as ne,ko as re,lr as ie,ls as ae,ns as oe,os as se,ps as y,qo as ce,qr as le,qt as ue,ti as de,tl as fe,tr as b,us as pe,ut as me,vo as x,vu as he,wo as S,wu as C,xo as w,yo as T}from"./index-DbzMCk7u.js";import{n as E,t as D}from"./Format-Dhp90E0J.js";import{Nt as O}from"./PlayerPalette-BqkMo6he.js";import{H as ge,Nt as _e,Q as ve,W as ye,X as k,Y as be,Z as xe,an as Se,cn as Ce,ct as we,it as Te}from"./gl-CfIVWDRY.js";import{r as Ee}from"./UserSettingModal-DgY-i4Dx.js";import{t as A}from"./Sounds-DlKUSxaa.js";import{o as De}from"./SavedGamesApi-DVVy95pF.js";import{t as j}from"./repeat-T_ziCJeh.js";import{t as Oe}from"./purify.es-Cf1u914y.js";var ke=class{constructor(e,t,n,r,i,a,o){this.view=e,this.gameMap=t,this.userSettings=n,this.gameMapType=r,this.gameMapSize=i,this.mapLoader=a,this.abortSignal=o}init(){this.gameMap.layers?.length&&Ae(this.gameMapType,this.gameMapSize,this.mapLoader,this.gameMap.layers).then(e=>{this.abortSignal.aborted||(this.view.setMapLayers(this.gameMap.layers,e),Ee(this.userSettings,this.gameMap.layers,(e,t)=>this.view.setLayerVisible(e,t),(e,t)=>this.view.setLayerAlpha(e,t)))}).catch(e=>console.warn(`[MapLayerController] Failed to load layer images:`,e))}};async function Ae(e,t,n,r){let i=n.getMapData(e),a=t===ne.Compact,o=new Map;return await Promise.all(r.map(async t=>{try{o.set(t.id,await i.layerImage(t.id,a))}catch(n){console.warn(`[MapLoader] Failed to load layer "${t.id}" for map ${e}: ${n}`)}})),o}var je=`flex min-h-12 w-full items-center gap-3 rounded-lg px-2 py-1 text-start transition-colors disabled:opacity-60 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,M=`${je} text-white hover:bg-white/6 active:bg-white/10`,Me=`${je} text-red-400 hover:bg-red-500/15 active:bg-red-500/25`,Ne=class{constructor(e=!0,t=!1,n=!1){this.isVisible=e,this.shouldPause=t,this.isPaused=n}},N=class extends f{constructor(...e){super(...e),this.isVisible=!1,this.alternateView=!1,this.shouldPause=!1,this.wasPausedWhenOpened=!1,this.gameConfig=null,this.mapNationCount=null,this.game=null,this.saveStatus=null,this.isDesktopQuery=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(min-width: 640px)`):null,this.handleMediaChange=()=>{this.isAnimating=!1;let e=this.renderRoot?.querySelector(`details[data-game-modifiers]`);if(e){e.classList.remove(`is-closing`),e.open=this.isDesktop;let t=e.querySelector(`.details-grid-wrapper`);t&&(t.style.transition=`none`,t.style.gridTemplateRows=``,t.offsetHeight,t.style.transition=``)}this.requestUpdate()},this.handleOutsideClick=e=>{this.isVisible&&this.modalOverlay&&e.target===this.modalOverlay&&this.closeModal()},this.handleKeyDown=e=>{this.isVisible&&e.key===`Escape`&&this.closeModal()},this.isAnimating=!1,this.onSummaryClick=e=>{let t=e.currentTarget?.closest(`details`);if(!t||this.isAnimating){e.preventDefault();return}!t.open||b()||(e.preventDefault(),this.isAnimating=!0,t.classList.add(`is-closing`))},this.onTransitionEnd=e=>{if(e.propertyName!==`grid-template-rows`)return;let t=e.currentTarget.closest(`details`);t?.classList.contains(`is-closing`)&&(t.classList.remove(`is-closing`),t.open=this.isDesktop),this.isAnimating=!1}}init(){this.eventBus.on(_e,e=>{this.alternateView=e.alternateView,this.requestUpdate()}),this.eventBus.on(Ne,e=>{let t=document.getElementById(`game-settings`);e.isVisible&&t?.isGraphicsPanelOpen?.()||(this.isVisible=e.isVisible,this.shouldPause=e.shouldPause,this.wasPausedWhenOpened=e.isPaused,this.saveStatus!==`saving`&&(this.saveStatus=null),this.pauseGame(!0))})}get isDesktop(){return this.isDesktopQuery?.matches??!0}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`click`,this.handleOutsideClick,!0),window.addEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){window.removeEventListener(`click`,this.handleOutsideClick,!0),window.removeEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.removeEventListener(`change`,this.handleMediaChange),super.disconnectedCallback()}get open(){return this.isVisible}openModal(){this.isVisible=!0,this.requestUpdate()}closeModal({keepPause:e=!1}={}){this.isVisible=!1,this.requestUpdate(),e||this.pauseGame(!1)}pauseGame(e){e?re.gameplayStop():this.wasPausedWhenOpened||re.gameplayStart(),this.shouldPause&&!this.wasPausedWhenOpened&&this.eventBus.emit(new Te(e))}onTerrainButtonClick(){this.alternateView=!this.alternateView,this.eventBus.emit(new _e(this.alternateView)),this.requestUpdate()}onOpenSettingsButtonClick(){let e=document.getElementById(`game-settings`);if(e===null||typeof e.open!=`function`){console.warn(`In-game settings modal (#game-settings) not found`);return}this.closeModal({keepPause:!0}),e.open({tab:`gameplay`,onReturn:()=>this.openModal()})}onRenderDebugGuiButtonClick(){this.eventBus.emit(new Ce),this.closeModal()}onOpenGraphicsButtonClick(){document.getElementById(`game-settings`)?.openGraphicsPanel(()=>this.openModal())&&this.closeModal({keepPause:!0})}canSave(){let e=this.game;return e!==null&&e.config().gameConfig().gameType===he.Singleplayer&&e.config().gameConfig().tutorial!==!0&&e.config().gameConfig().gameMap!==`Custom`&&!e.config().isReplay()}async onSaveButtonClick(){let e=this.game;if(!(e===null||this.saveStatus===`saving`)){this.saveStatus=`saving`;try{let t=await e.worker.snapshot(fe.gitCommit()),n=e.config().gameConfig().gameMap,r=await De(t,{name:Pe(c(n)??n,new Date),map:n,tick:e.ticks()});this.saveStatus=typeof r==`string`?r:`saved`}catch(e){console.warn(`Failed to save the game`,e),this.saveStatus=`request_failed`}}}renderSaveRow(){if(!this.canSave())return null;let e=this.saveStatus,t=y(e===null?`saved_games.save_desc`:`saved_games.save_status.${e}`);return i`
      <button
        class=${M}
        data-save-game
        ?disabled=${e===`saving`}
        @click="${this.onSaveButtonClick}"
      >
        <of-icon name="save" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${y(`saved_games.save_label`)}
          </div>
          <div
            class="text-xs text-white/55"
            data-save-status
            aria-live="polite"
          >
            ${t}
          </div>
        </div>
      </button>
    `}onExitButtonClick(){n()}renderHeaderBadges(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return null;let t=this.visibleAt;return i`
      <div
        class="flex flex-wrap items-center gap-2 px-2 pt-1"
        data-header-badges
      >
        <span class="border rounded-md ${le}"
          >${p(e)}</span
        >
        <span class="border rounded-md ${o}"
          >${h(e.gameType,t)}</span
        >
      </div>
    `}getModifierData(){let t=this.gameConfig??this.game?.config().gameConfig()??null;if(t===null)return{c:null,settings:[],cheats:[],hasModifiers:!1,isSplitView:!1};let n=de(t,this.mapNationCount),r=(t.disabledUnits?.length??0)>0,i=e(t),a=i.length>0;return{c:t,settings:n,cheats:i,hasModifiers:n.length>0||r||a,isSplitView:r||a||n.length>=5}}renderMobileSummary(e){return i`
      <summary
        @click=${this.onSummaryClick}
        class="flex cursor-pointer list-none items-center justify-between px-2 py-1 select-none ${k} hover:text-white [&::-webkit-details-marker]:hidden sm:hidden"
      >
        <div class="flex items-center gap-2">
          <span>${y(`user_setting.modifiers`)}</span>
          <span
            class="rounded-full border border-white/10 bg-white/6 px-2 py-0.5 text-[10px] font-bold tracking-normal text-white/70"
          >
            ${e}
          </span>
        </div>
        <svg
          class="size-3.5 shrink-0 text-white/55 transition-transform duration-120 group-open:-rotate-90 group-[.is-closing]:rotate-0"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M9.78 12.78a.75.75 0 0 1-1.06 0L4.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 1.06L6.06 8l3.72 3.72a.75.75 0 0 1 0 1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </summary>
    `}renderAccordionStyles(){return i`
      <style>
        @media (max-width: 639px) {
          details[data-game-modifiers] > .details-grid-wrapper {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.16s ease-out;
          }

          details[data-game-modifiers][open] > .details-grid-wrapper {
            grid-template-rows: 1fr;
          }

          details[data-game-modifiers].is-closing > .details-grid-wrapper {
            grid-template-rows: 0fr;
          }

          details[data-game-modifiers]
            > .details-grid-wrapper
            > .details-grid-inner {
            overflow: hidden;
          }
        }

        @media (min-width: 640px) {
          details[data-game-modifiers] > .details-grid-wrapper {
            display: block;
          }
        }

        :where(:root.reduce-motion)
          details[data-game-modifiers]
          > .details-grid-wrapper {
          transition: none !important;
        }
      </style>
    `}renderModifierContent(e,t,n){let r=y(`public_lobby.custom_default_settings`);return i`
      <div class="flex flex-col gap-3 ${n?``:`pt-2 sm:pt-0`}">
        <div>
          <div
            class="${n?``:`hidden sm:block `}mb-1 px-2 ${k}"
          >
            ${y(`user_setting.modifiers`)}
          </div>
          ${t.length>0?i`<div
                  class="flex flex-wrap gap-1.5 px-2"
                  data-modifier-tags
                >
                  ${t.map(e=>i`<span class=${a}
                        >${te(e)}</span
                      >`)}
                </div>`:i`<div
                  class="px-2 text-sm text-white/70"
                  data-standard-settings
                >
                  ${r}
                </div>`}
        </div>
        ${m(e,`px-2`,`flat`)}
        ${d(e,`px-2`,`flat`)}
      </div>
    `}renderModifiers(){let{c:e,settings:t,cheats:n,hasModifiers:r,isSplitView:a}=this.getModifierData();if(!r||e===null)return null;if(!a)return i`
        <div data-game-modifiers>
          ${this.renderModifierContent(e,t,!0)}
        </div>
      `;let o=t.length+(e.disabledUnits?.length??0)+n.length;return i`
      ${this.renderAccordionStyles()}
      <details class="group" data-game-modifiers ?open=${this.isDesktop}>
        ${this.renderMobileSummary(o)}
        <div
          class="details-grid-wrapper"
          @transitionend=${this.onTransitionEnd}
          @transitioncancel=${this.onTransitionEnd}
        >
          <div class="details-grid-inner">
            ${this.renderModifierContent(e,t,!1)}
          </div>
        </div>
      </details>
    `}renderGameInfo(e){let t=this.renderHeaderBadges(),n=this.renderModifiers();return t===null&&n===null?null:i`
      <div
        class="mt-2 flex flex-col gap-3 border-t border-white/10 pt-2 ${e?`sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:border-t-0 sm:border-e sm:pe-6 sm:pt-0`:``}"
      >
        ${t} ${n}
      </div>
    `}renderTopActions(){return i`
      ${this.renderSaveRow()}

      <button
        type="button"
        data-open-graphics
        class=${M}
        @click=${this.onOpenGraphicsButtonClick}
      >
        <of-icon name="graphics" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${y(`user_setting.tab_graphics`)}
          </div>
        </div>
        <of-icon
          name="chevron-right"
          size="16"
          class="text-white/55 rtl:-scale-x-100"
        ></of-icon>
      </button>

      <button
        class=${M}
        data-open-settings
        @click="${this.onOpenSettingsButtonClick}"
      >
        <of-icon name="settings" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${y(`user_setting.open_settings_label`)}
          </div>
          <div class="text-xs text-white/55">
            ${y(`user_setting.open_settings_desc`)}
          </div>
        </div>
        <of-icon
          name="chevron-right"
          size="16"
          class="text-white/55 rtl:-scale-x-100"
        ></of-icon>
      </button>

      <button
        class=${M}
        role="switch"
        aria-checked=${this.alternateView}
        data-toggle-terrain
        @click="${this.onTerrainButtonClick}"
      >
        <of-icon name="terrain" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${y(`user_setting.toggle_terrain`)}
          </div>
          <div class="text-xs text-white/55">
            ${y(`user_setting.toggle_view_desc`)}
          </div>
        </div>
        ${ve(this.alternateView)}
      </button>
    `}renderBottomActions(){return i`
      <div class="mt-2 border-t border-white/10 pt-2">
        <div class="px-2 py-1 ${k}">
          ${y(`user_setting.development_only`)}
        </div>

        <button class=${M} @click="${this.onRenderDebugGuiButtonClick}">
          <of-icon name="debug" size="20" class="text-white/70"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${y(`user_setting.render_debug_gui`)}
            </div>
            <div class="text-xs text-white/55">
              ${y(`user_setting.render_debug_gui_desc`)}
            </div>
          </div>
          <of-icon
            name="chevron-right"
            size="16"
            class="text-white/55 rtl:-scale-x-100"
          ></of-icon>
        </button>
      </div>

      <div class="mt-2 border-t border-white/10 pt-2">
        <button class=${Me} @click="${this.onExitButtonClick}">
          <of-icon name="exit" size="20"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${y(`user_setting.exit_game_label`)}
            </div>
            <div class="text-xs text-white/55">
              ${y(`user_setting.exit_game_info`)}
            </div>
          </div>
        </button>
      </div>
    `}render(){if(!this.isVisible)return null;let{isSplitView:e}=this.getModifierData();return i`
      <div
        class="modal-overlay fixed inset-0 z-2000 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs"
        @contextmenu=${e=>e.preventDefault()}
      >
        <div
          class="hud-modal flex max-h-[calc(86dvh/var(--hud-zoom,1))] w-full ${e?`max-w-[420px] sm:max-w-3xl`:`max-w-[420px]`} flex-col overflow-hidden text-white animate-hud-rise motion-reduce:animate-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-menu-title"
        >
          ${xe({title:y(`user_setting.game_menu_title`),titleId:`settings-menu-title`,onClose:()=>this.closeModal()})}

          <div class="overflow-y-auto p-3">
            <div
              class="${e?`grid grid-cols-1 sm:grid-cols-[1fr_360px] sm:gap-x-6`:`flex flex-col`}"
            >
              <div
                class="flex flex-col ${e?`sm:col-start-2 sm:row-start-1`:``}"
              >
                ${this.renderTopActions()}
              </div>

              ${this.renderGameInfo(e)}

              <div
                class="flex flex-col ${e?`sm:col-start-2 sm:row-start-2`:``}"
              >
                ${this.renderBottomActions()}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}};g([T()],N.prototype,`isVisible`,void 0),g([T()],N.prototype,`alternateView`,void 0),g([x(`.modal-overlay`)],N.prototype,`modalOverlay`,void 0),g([_({type:Boolean})],N.prototype,`shouldPause`,void 0),g([_({type:Boolean})],N.prototype,`wasPausedWhenOpened`,void 0),g([_({attribute:!1})],N.prototype,`gameConfig`,void 0),g([_({attribute:!1})],N.prototype,`mapNationCount`,void 0),g([_({type:Number})],N.prototype,`visibleAt`,void 0),g([_({attribute:!1})],N.prototype,`game`,void 0),g([T()],N.prototype,`saveStatus`,void 0),N=g([w(`settings-modal`)],N);function Pe(e,t){let n=e=>String(e).padStart(2,`0`),r=`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`,i=`${n(t.getHours())}:${n(t.getMinutes())}`;return`${e.slice(0,47)} ${r} ${i}`}var Fe=class{constructor(e,t){this.eventBus=e,this.view=t}init(){this.eventBus.on(_e,e=>this.view.setAltView(e.alternateView)),this.eventBus.on(Se,e=>this.view.setGridView(e.enabled))}};function P(e){return e/10}function Ie(e,t,n){return n-(t-1-e)}var F=null;function I(e){let t=e.code===`Space`||e.key===` `;if(!t&&e.key!==`Enter`)return;let n=e.currentTarget;if(t&&e.type===`keyup`){let e=F!==null&&F===n;if(F=null,!e)return}else t&&!e.repeat&&(F=n,n?.addEventListener(`focusout`,()=>{F===n&&(F=null)},{once:!0}));e.stopPropagation()}function Le(e){e.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}var Re=`pointer-events-none absolute bottom-0 start-0 h-0.5 w-(--time-left) motion-reduce:hidden`,ze=`bg-yellow-400 transition-[width] duration-100 ease-linear`;function Be(e,t=ze){let n=Math.min(Math.max(e,0),1);return i`<span
    aria-hidden="true"
    data-time-left=${n}
    class="${Re} ${t}"
    style=${`--time-left: ${n*100}%`}
  ></span>`}var Ve=`pointer-events-none absolute inset-0 bg-linear-to-l from-current/40 via-current/10 via-55% to-transparent opacity-50 animate-event-arrive motion-reduce:animate-none`;function He(e){return Oe.sanitize(e,{ALLOWED_TAGS:[`span`,`img`],ALLOWED_ATTR:[`src`,`alt`,`class`,`style`],ALLOWED_URI_REGEXP:/^https:\/\/cdn\.jsdelivr\.net\/gh\/twitter\/twemoji/,ADD_ATTR:[`style`]})}var Ue=ue(class extends s{constructor(){super(...arguments),this.key=S}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(me(e),this.key=t),n}}),We=``,Ge=``,Ke=``,qe=/[-]/g,Je=/([][^-]*)/;function Ye(e,t){let n=pe(t)?ae():`en`;try{return new Intl.ListFormat(n,{type:`conjunction`}).format(e)}catch{return e.join(`, `)}}function Xe(e,t,n,r){let i=(e,t)=>t+e.replace(qe,``)+Ge,a={};for(let[o,s]of Object.entries(t)){let t=o===r?Ke:n.includes(o)?We:void 0;if(typeof s==`number`)a[o]=s;else if(typeof s==`string`)a[o]=t?i(s,t):s;else{let n=s.values.map(e=>t?i(e,t):e);a[o]=Ye(s.rest===void 0?n:[...n,s.rest],e)}}return y(e,a).split(Je).map((e,t)=>{if(t%2==0)return{text:e,strong:!1};let n=e.slice(1);return e[0]===Ke?{text:n,strong:!1,emoji:!0}:{text:n,strong:!0}}).filter(e=>e.text!==``)}var Ze=3,Qe={"events_display.atom_bomb_inbound":`events_display.atom_bomb_inbound_count`,"events_display.hydrogen_bomb_inbound":`events_display.hydrogen_bomb_inbound_count`,"events_display.mirv_inbound_alarm":`events_display.mirv_inbound_alarm_count`},$e=new Set([v.NUKE_INBOUND,v.HYDROGEN_BOMB_INBOUND,v.MIRV_INBOUND,v.NUKE_DETONATED,v.NAVAL_INVASION_INBOUND,v.ATTACK_REQUEST,v.ALLIANCE_ACCEPTED,v.ALLIANCE_REJECTED,v.ALLIANCE_BROKEN,v.RENEW_ALLIANCE,v.CONQUERED_PLAYER,v.CHAT,v.DONATION_RECEIVED]),L=e=>$e.has(e.type)&&!e.minor,R=(e,t)=>e.createdAt-t.createdAt,et=e=>e.filter(e=>!L(e)).sort(R).slice(-4);function z(e,t,n,r){let i=Xe(e,t,n,r);return{description:i.map(e=>e.text).join(``),parts:i}}var tt={[v.ATTACK_FAILED]:`sword`,[v.ATTACK_CANCELLED]:`sword`,[v.ATTACK_REQUEST]:`target`,[v.CONQUERED_PLAYER]:`sword`,[v.MIRV_INBOUND]:`mirv`,[v.NUKE_INBOUND]:`atom-bomb`,[v.NUKE_DETONATED]:`atom-bomb`,[v.HYDROGEN_BOMB_INBOUND]:`hydrogen-bomb`,[v.NAVAL_INVASION_INBOUND]:`boat`,[v.SAM_MISS]:`sam-launcher`,[v.SAM_HIT]:`sam-launcher`,[v.CAPTURED_ENEMY_UNIT]:`sword`,[v.UNIT_DESTROYED]:`explosion`,[v.ALLIANCE_ACCEPTED]:`alliance`,[v.ALLIANCE_REJECTED]:`alliance`,[v.ALLIANCE_REQUEST]:`alliance-request`,[v.ALLIANCE_BROKEN]:`break-alliance`,[v.ALLIANCE_EXPIRED]:`alliance`,[v.DONATION_SENT]:`donate-gold`,[v.DONATION_RECEIVED]:`donate-gold`,[v.CHAT]:`chat`,[v.RENEW_ALLIANCE]:`alliance`,[v.RESEARCH]:`hourglass`,[v.UNREST]:`warning`,[v.ERA]:`city`},nt=new Set([v.CONQUERED_PLAYER,v.DONATION_RECEIVED]),rt=`hud-panel rounded-lg sm:max-lg:landscape:rounded-l-none overflow-x-hidden overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,it=`grid grid-rows-[minmax(0,1fr)] gap-1 min-h-0`,at=`max-h-[calc(12vh/var(--hud-zoom,1))] lg:max-h-[calc(22vh/var(--hud-zoom,1))]`,ot=`max-h-[calc(30vh/var(--hud-zoom,1))] lg:max-h-[calc(40vh/var(--hud-zoom,1))]`,st=`relative overflow-clip not-first:shadow-[inset_0_1px_var(--color-hud-line)]`,ct=`grid animate-event-out`,lt=`relative grid w-full grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 ps-2 pe-2.5 text-start animate-hud-rise motion-reduce:animate-none`,ut=`pointer-fine:hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,dt=`flex items-center justify-center`,ft=`min-w-0 wrap-anywhere`,pt={important:{body:`py-1.5`,icon:`h-5 lg:h-6`,iconSize:16,text:`text-[15px]/5 lg:text-base/6 text-white/80`,strong:`font-bold text-white`},routine:{body:`py-1`,icon:`h-4 lg:h-5`,iconSize:14,text:`text-[13px]/4 lg:text-sm/5 text-white/70`,strong:`font-semibold text-white`}},mt=`text-[13px]/5 lg:text-sm/6 text-white/80`,ht=`inline-block text-[1.33em] leading-[0] translate-y-[0.1em] text-white`,gt=`text-yellow-400`,_t=`col-start-3 row-start-1 min-w-[3ch] text-end font-semibold tabular-nums`,vt={[v.NUKE_INBOUND]:`text-yellow-300`,[v.HYDROGEN_BOMB_INBOUND]:`text-yellow-300`,[v.NUKE_DETONATED]:`text-red-500`},yt=`pointer-events-none absolute inset-0 border-s-3 border-current bg-linear-to-r rtl:bg-linear-to-l from-current/30 via-current/10 via-70% to-current/6`,bt=`text-[15px]/5 lg:text-base/6 text-white`,xt=`pointer-events-none absolute inset-0 bg-hud-alarm bg-linear-to-l from-red-600/55 via-red-700/28 via-60% to-red-700/18 shadow-hud-alarm animate-event-alarm motion-reduce:animate-none`,St=`text-[15px]/5 lg:text-base/6 font-bold text-white`,Ct=`text-yellow-300`,wt=`items-center gap-1 text-yellow-300`,Tt=`hud-sheet:not-first:hidden animate-event-alarm-sign motion-reduce:animate-none`,B=e=>e.type===v.MIRV_INBOUND,V=class extends f{updated(e){super.updated(e),this.keepBlocksAtBottom();let t=[this._eventsContainer,this._importantEventsContainer].filter(e=>!!e);if(typeof ResizeObserver<`u`&&(t.length!==this.resizedBlocks.length||t.some((e,t)=>e!==this.resizedBlocks[t]))){this.blockResize??=new ResizeObserver(()=>this.keepBlocksAtBottom()),this.blockResize.disconnect();for(let e of t)this.blockResize.observe(e);this.resizedBlocks=t}}disconnectedCallback(){super.disconnectedCallback(),this.blockResize?.disconnect(),this.resizedBlocks=[]}keepBlocksAtBottom(){this._eventsContainer&&this._shouldScrollToBottom&&this.pinToBottom(this._eventsContainer),this._importantEventsContainer&&this._shouldScrollImportantToBottom&&this.pinToBottom(this._importantEventsContainer)}pinToBottom(e){e.scrollTop=e.scrollHeight,this.pinnedAt.set(e,e.scrollTop)}constructor(){super(),this.active=!1,this.events=[],this.leaving=[],this.drawn=new Set,this.nextEventID=0,this.userSettings=new t,this._isVisible=!1,this._shouldScrollToBottom=!0,this._shouldScrollImportantToBottom=!0,this.blockResize=null,this.resizedBlocks=[],this.pinnedAt=new WeakMap,this.onBlockScroll=e=>{let t=e.currentTarget;if(this.pinnedAt.get(t)===t.scrollTop)return;this.pinnedAt.delete(t);let n=t.scrollHeight-t.scrollTop-t.clientHeight<5;t===this._eventsContainer?this._shouldScrollToBottom=n:t===this._importantEventsContainer&&(this._shouldScrollImportantToBottom=n)},this.updateMap=[[O.DisplayEvent,this.onDisplayMessageEvent.bind(this)],[O.DisplayChatEvent,this.onDisplayChatEvent.bind(this)],[O.AllianceRequest,this.onAllianceRequestEvent.bind(this)],[O.AllianceRequestReply,this.onAllianceRequestReplyEvent.bind(this)],[O.BrokeAlliance,this.onBrokeAllianceEvent.bind(this)],[O.TargetPlayer,this.onTargetPlayerEvent.bind(this)],[O.Emoji,this.onEmojiMessageEvent.bind(this)],[O.UnitIncoming,this.onUnitIncomingEvent.bind(this)],[O.AllianceExpired,this.onAllianceExpiredEvent.bind(this)],[O.DonateEvent,this.onDonateEvent.bind(this)]],this.initGeneration=0,this.allianceConfirmationUnsub=null,this.onAllianceRequestSentConfirmationBound=this.onAllianceRequestSentConfirmation.bind(this),this.events=[]}unsubscribeBus(){this.allianceConfirmationUnsub?.(),this.allianceConfirmationUnsub=null}init(){this.unsubscribeBus();let e=++this.initGeneration,t=this.eventBus;return t&&(t.on(we,this.onAllianceRequestSentConfirmationBound),this.allianceConfirmationUnsub=()=>t.off?.(we,this.onAllianceRequestSentConfirmationBound)),()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.unsubscribeBus(),this.events=[],this.leaving=[],this.drawn.clear(),this.active=!1,this._isVisible=!1,this.requestUpdate()}onAllianceRequestSentConfirmation(e){let t=this.game.myPlayer();!t||e.requestor.id()!==t.id()||e.recipient.isRequestingAllianceWith(e.requestor)||this.addEvent({...z(`events_display.alliance_request_sent`,{name:e.recipient.displayName()},[`name`]),type:v.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipient.smallID()})}tick(){if(this.active=!0,this._eventsContainer){let e=this._eventsContainer;this._shouldScrollToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollToBottom=!0;if(this._importantEventsContainer){let e=this._importantEventsContainer;this._shouldScrollImportantToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollImportantToBottom=!0;!this._isVisible&&!this.game.inSpawnPhase()&&(this._isVisible=!0,this.requestUpdate());let e=this.game.myPlayer();if(!e||!e.isAlive()){this._isVisible&&(this._isVisible=!1,this.leaving=[],this.requestUpdate());return}let t=this.nextEventID,n=this.game.updatesSinceLastTick();if(n)for(let[e,t]of this.updateMap)n[e]?.forEach(t);let r=this._isVisible&&!this.game.config().isReplay()&&!this.game.isCatchingUp();for(let e of this.events)r&&(e.id>=t||e.joined)&&L(e)&&(e.spoken=e.description,e.spokenAt=this.game.ticks()),e.joined=!1;let i=this.events.filter(e=>{let t=this.game.ticks()-e.createdAt,n=t>=80||t<0;if(e.missileGroup)return this.keepMissileGroup(e,n);if(e.requestedAt!==void 0)return t>=0&&this.isRequestOpen(e);let r=(e.type===v.NUKE_INBOUND||e.type===v.HYDROGEN_BOMB_INBOUND||e.type===v.MIRV_INBOUND||e.type===v.NAVAL_INVASION_INBOUND)&&e.unitView!==void 0&&!e.unitView.isActive(),i=!n&&!r;return!i&&e.onDelete&&e.onDelete(),i}),a=i.filter(e=>e.requestedAt===void 0).sort(R);if(a.length>30){let e=new Set(a.slice(0,-30));i=i.filter(t=>!e.has(t))}this.events.length!==i.length&&(this.foldAway(this.events.filter(e=>!i.includes(e))),this.events=i,this.requestUpdate());let o=this.game.ticks();this.leaving=this.leaving.filter(e=>e.createdAt<=o),this.requestUpdate()}foldAway(e){if(!this._isVisible||document.hidden||b())return;let t=et(this.events),n=this.game.ticks();this.leaving=[...this.leaving,...e.filter(e=>e.createdAt<=n&&this.drawn.has(e)&&(L(e)||t.includes(e)))]}endLeaving(e,t){e.target===e.currentTarget&&(this.leaving=this.leaving.filter(e=>e!==t),this.requestUpdate())}addEvent(e){this.events=[...this.events,{...e,id:this.nextEventID++}],this.requestUpdate()}keepMissileGroup(e,t){let n=e.missileGroup,r=n.units.length;return n.units=n.units.filter(e=>e.isActive()),!t&&n.units.length>0?(n.units.length!==r&&(e.unitView=n.units[0],Object.assign(e,this.missileGroupSentence(n))),!0):(e.onDelete?.(),!1)}isRequestOpen(e){let t=this.game.playerBySmallID(e.focusID);return this.requestTicksLeft(e.requestedAt)>=0&&t.isAlive()&&this.game.myPlayer()?.isRequestingAllianceWith(t)===!0}requestTicksLeft(e){return Ie(e,this.game.ticks(),this.game.config().allianceRequestDuration())}missileGroupSentence(e){return e.units.length===1?z(e.messageKey,{name:e.senderName},[`name`]):z(e.countKey,{name:e.senderName,count:e.units.length},[`name`])}addInboundMissile(e,t,n,r){let i=e.owner(),a=i.smallID(),o=this.events.find(e=>e.type===r&&e.missileGroup?.senderID===a);if(o){let t=o.missileGroup;t.units.some(t=>t.id()===e.id())||(t.units.push(e),o.joined=B(o)),Object.assign(o,this.missileGroupSentence(t)),o.createdAt=this.game.ticks(),this.events=[...this.events],this.requestUpdate();return}let s={senderID:a,senderName:i.displayName(),messageKey:t,countKey:n,units:[e]};this.addEvent({...this.missileGroupSentence(s),type:r,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:e,missileGroup:s})}addCapturedShip(e,t){let n=this.game.ticks(),r=this.events.find(e=>{let t=n-e.createdAt;return e.captureGroup!==void 0&&t>=0&&t<80}),i=r?.captureGroup??{count:0,capturers:new Map};i.count++,i.capturers.set(e,(i.capturers.get(e)??0)+1);let a={...this.capturedShipsSentence(i),createdAt:n,focusID:e,unitView:t};if(r){Object.assign(r,a),this.events=[...this.events],this.requestUpdate();return}this.addEvent({...a,type:v.UNIT_DESTROYED,highlight:!0,captureGroup:i})}capturedShipsSentence(e){let t=[...e.capturers.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>this.game.playerBySmallID(e).displayName());if(e.count===1)return z(`events_display.trade_ship_captured`,{name:t[0]},[`name`]);let n=t.length<=Ze?t:t.slice(0,Ze-1),r=n.length<t.length?y(`events_display.other_players_count`,{count:t.length-n.length}).replace(/ /g,`\xA0`):void 0;return z(`events_display.trade_ships_captured`,{count:e.count,names:{values:n,rest:r}},[`names`])}resolveParams(e){let t=e.params??{};if((e.message===`events_display.missile_intercepted`||e.message===`events_display.unit_destroyed`)&&typeof t.unit==`string`&&t.unit.startsWith(`unit_type.`)&&(t={...t,unit:y(t.unit)}),t.name===void 0||e.focusPlayerID===void 0)return t;let n=this.game.playerBySmallID(e.focusPlayerID);return n.isPlayer()?{...t,name:n.displayName()}:t}onDisplayMessageEvent(e){let t=this.game.myPlayer();if(e.playerID!==null&&(!t||t.smallID()!==e.playerID)||e.message===`events_display.received_gold_from_captured_ship`)return;if(e.message===`events_display.trade_ship_captured`&&e.focusPlayerID!==void 0){this.addCapturedShip(e.focusPlayerID,e.unitID===void 0?void 0:this.game.unit(e.unitID));return}let n={description:e.message};if(e.message.startsWith(`events_display.`)||e.message.startsWith(`endless.msg.`)){let t=this.resolveParams(e),r=Object.keys(t).filter(e=>typeof t[e]==`string`);n=z(e.message,t,r)}let r=e.unitID===void 0?void 0:this.game.unit(e.unitID);this.addEvent({...n,createdAt:this.game.ticks(),highlight:!0,type:e.messageType,unsafeDescription:!0,unitView:r,focusID:e.focusPlayerID})}onDisplayChatEvent(e){let t=this.game.myPlayer();if(e.playerID===null||!t||t.smallID()!==e.playerID)return;let n=y(`chat.${e.category}.${e.key}`),r=n;if(e.target)try{let t=this.game.player(e.target)?.displayName()??e.target;r=n.replace(`[P1]`,t)}catch(t){console.warn(`Failed to resolve player for target ID '${e.target}'`,t);return}let i=``,a;if(e.recipient!==null){let t=this.game.player(e.recipient);i=t?t.displayName():``,a=t?.smallID()}let o=!e.isFrom;this.addEvent({...z(o?`chat.to`:`chat.from`,{user:i,msg:r},[`user`]),createdAt:this.game.ticks(),highlight:!o,minor:o,type:v.CHAT,unsafeDescription:!1,focusID:a}),o||this.eventBus.emit(new A(`message`))}onAllianceRequestEvent(e){let t=this.game.myPlayer();if(!t||e.requestorID!==t.smallID())return;let n=this.events.find(t=>t.type===v.ALLIANCE_REQUEST&&t.focusID===e.recipientID&&t.requestedAt===void 0);if(n){n.requestedAt=e.createdAt,this.requestUpdate();return}let r=this.game.playerBySmallID(e.recipientID);this.addEvent({...z(`events_display.alliance_request_sent`,{name:r.displayName()},[`name`]),type:v.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipientID,requestedAt:e.createdAt})}onAllianceRequestReplyEvent(e){let t=this.game.myPlayer();if(!t||e.request.requestorID!==t.smallID())return;this.events=this.events.filter(t=>t.requestedAt===void 0||t.focusID!==e.request.recipientID);let n=this.game.playerBySmallID(e.request.recipientID);this.addEvent({...z(`events_display.alliance_request_status`,{name:n.displayName(),status:e.accepted?y(`events_display.alliance_accepted`):y(`events_display.alliance_rejected`)},[`name`]),type:e.accepted?v.ALLIANCE_ACCEPTED:v.ALLIANCE_REJECTED,highlight:!0,createdAt:this.game.ticks(),focusID:e.request.recipientID}),this.eventBus.emit(new A(e.accepted?`alliance-accepted`:`alliance-declined`))}onBrokeAllianceEvent(e){let t=this.game.myPlayer();if(!t)return;let n=this.game.playerBySmallID(e.betrayedID),r=this.game.playerBySmallID(e.traitorID);if(!n.isDisconnected())if(!n.isTraitor()&&r===t){this.eventBus.emit(new A(`alliance-broken`));let t=Math.round((1-this.game.config().traitorDefenseDebuff())*100),r=Math.floor(P(this.game.config().traitorDuration())),i=r===1?y(`events_display.duration_second`):y(`events_display.duration_seconds_plural`,{seconds:r});this.addEvent({...z(`events_display.betrayal_description`,{name:n.displayName(),malusPercent:t,durationText:i},[`name`]),type:v.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.betrayedID})}else n===t&&(this.eventBus.emit(new A(`alliance-broken`)),this.addEvent({...z(`events_display.betrayed_you`,{name:r.displayName()},[`name`]),type:v.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.traitorID}))}onAllianceExpiredEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.player1ID===t.smallID()?e.player2ID:e.player2ID===t.smallID()?e.player1ID:null;if(n===null)return;let r=this.game.playerBySmallID(n);!r||!t.isAlive()||!r.isAlive()||this.addEvent({...z(`events_display.alliance_expired`,{name:r.displayName()},[`name`]),type:v.ALLIANCE_EXPIRED,highlight:!0,createdAt:this.game.ticks(),focusID:n})}onDonateEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.recipientId===t.id(),r=e.senderId===t.id();if(!n&&!r)return;let i=n?this.game.player(e.senderId):this.game.player(e.recipientId),a=e.donationType===`gold`,o=n?a?`events_display.received_gold_from_player`:`events_display.received_troops_from_player`:a?`events_display.sent_gold_to_player`:`events_display.sent_troops_to_player`,s={name:i.displayName(),[a?`gold`:`troops`]:a?D(e.amount):E(Number(e.amount))};this.addEvent({...z(o,s,[`name`,`gold`,`troops`]),type:n?v.DONATION_RECEIVED:v.DONATION_SENT,icon:a?`donate-gold`:`donate-troops`,highlight:!0,createdAt:this.game.ticks(),focusID:i.smallID()})}onTargetPlayerEvent(e){let t=this.game.playerBySmallID(e.playerID),n=this.game.myPlayer();if(!n||!n.isFriendly(t))return;let r=this.game.playerBySmallID(e.targetID);this.addEvent({...z(`events_display.attack_request`,{name:t.displayName(),target:r.displayName()},[`name`,`target`]),type:v.ATTACK_REQUEST,highlight:!0,createdAt:this.game.ticks(),focusID:e.targetID})}emitGoToPlayerEvent(e){let t=this.game.playerBySmallID(e);t&&this.eventBus.emit(new ge(t))}emitGoToUnitEvent(e){this.eventBus.emit(new ye(e))}onEmojiMessageEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.emoji.recipientID===`AllPlayers`?ee:this.game.playerBySmallID(e.emoji.recipientID),r=this.game.playerBySmallID(e.emoji.senderID);if(n===t){if(!this.userSettings.emojis())return;let t=r.displayName();this.addEvent({description:`${t}: ${e.emoji.message}`,parts:[{text:t,strong:!0},{text:`: `,strong:!1},{text:e.emoji.message,strong:!1,emoji:!0}],type:v.CHAT,icon:`emoji`,highlight:!0,createdAt:this.game.ticks(),focusID:e.emoji.senderID})}else r===t&&n!==`AllPlayers`?this.addEvent({...z(`events_display.sent_emoji`,{name:n.displayName(),emoji:e.emoji.message},[`name`],`emoji`),type:v.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks(),focusID:n.smallID()}):r===t&&this.addEvent({...z(`events_display.sent_emoji_all`,{emoji:e.emoji.message},[],`emoji`),type:v.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks()})}onUnitIncomingEvent(e){let t=this.game.myPlayer();if(!t||t.smallID()!==e.playerID)return;let n=this.game.unit(e.unitID),r=Qe[e.message];if(n&&r){this.addInboundMissile(n,e.message,r,e.messageType);return}let i={description:e.message};if(e.message.startsWith(`events_display.`)&&n){let t={name:n.owner().displayName()};e.messageType===v.NAVAL_INVASION_INBOUND&&(t.troops=E(n.troops())),i=z(e.message,t,[`name`,`troops`])}this.addEvent({...i,type:e.messageType,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:n})}getEventDescription(e){return e.unsafeDescription?l(He(e.description)):e.description}renderBetrayalDebuffTimer(){let e=this.game.myPlayer();if(!e||!e.isTraitor())return i``;let t=e.getTraitorRemainingTicks(),n=Math.ceil(P(t));if(n<=0)return i``;let r=pt.important;return i`
      <li data-betrayal-debuff class=${st}>
        <div class="${lt} ${r.body}">
          <span class="${dt} ${r.icon} ${gt}">
            <of-icon name="traitor" size=${r.iconSize}></of-icon>
          </span>
          <span class="${ft} ${r.text}">
            ${y(`events_display.betrayal_debuff_ends`,{time:n})}
          </span>
        </div>
        ${Be(t/this.game.config().traitorDuration())}
      </li>
    `}renderEventRow(e,t){let n=pt[t],r=this.leaving.includes(e),a=t===`important`&&nt.has(e.type),o=ce(e.type),s=Object.keys(se).find(e=>se[e]===o),c=B(e),l=t===`important`?vt[e.type]:void 0,u=t===`important`&&s!==`info`&&!c&&!l,d=c?Ct:l??o,f=c?St:l?bt:a?mt:n.text,p=t=>Ue(e.createdAt,i`<span class="${t} ${wt} ${n.icon}">
          <of-icon
            name="warning"
            size=${n.iconSize}
            class=${Tt}
          ></of-icon>
          <of-icon
            name="warning"
            size=${n.iconSize}
            class=${Tt}
          ></of-icon>
        </span>`),m=i`
      <span class="${dt} ${n.icon} ${d}">
        <of-icon
          name=${e.icon??tt[e.type]}
          size=${n.iconSize}
        ></of-icon>
      </span>
      <span class="${ft} ${f}">
        ${c?i`${p(`float-end ms-2 flex`)}${p(`me-1 inline-flex align-top`)}`:``}
        ${e.parts?e.parts.map(e=>e.strong?i`<strong dir="auto" class=${n.strong}
                      >${e.text}</strong
                    >`:e.emoji?i`<span data-emoji class=${ht}>${e.text}</span>`:e.text):this.getEventDescription(e)}
      </span>
      ${e.requestedAt===void 0?``:i`<span
              data-row-seconds
              aria-hidden="true"
              class="${_t} ${n.text}"
              >${oe(Math.ceil(P(this.requestTicksLeft(e.requestedAt))))}</span
            >`}
    `,{focusID:h,unitView:g}=e,_=h?()=>this.emitGoToPlayerEvent(h):g?()=>this.emitGoToUnitEvent(g):void 0;return i`
      <li
        data-event-row
        data-tier=${t}
        data-tone=${s}
        ?data-quiet=${a}
        ?data-request-pending=${e.requestedAt!==void 0}
        ?data-alarm=${c}
        ?data-threat=${l!==void 0}
        ?data-leaving=${r}
        ?inert=${r}
        class="${st} ${r?ct:``}"
        @animationend=${t=>this.endLeaving(t,e)}
        @animationcancel=${t=>this.endLeaving(t,e)}
      >
        ${u?i`<span data-tint class="${Ve} ${o}"></span>`:``}
        ${l?i`<span
                data-threat-mark
                class="${yt} ${l}"
              ></span>`:``}
        ${c?Ue(e.createdAt,i`<span data-alarm-fill class=${xt}></span>`):``}
        ${_?i`<button
                type="button"
                class="${lt} ${n.body} ${ut}"
                @mousedown=${Le}
                @click=${_}
              >
                ${m}
              </button>`:i`<div class="${lt} ${n.body}">${m}</div>`}
      </li>
    `}render(){if(!this.active||!this._isVisible)return this.drawn.clear(),i``;let e=this.game.myPlayer(),t=!!(e&&e.isTraitor()&&e.getTraitorRemainingTicks()>0),n=[...this.events,...this.leaving].filter(L).sort(R),r=[...et(this.events),...this.leaving.filter(e=>!L(e))].sort(R);this.drawn=new Set([...n,...r]);let a=this.events.filter(e=>e.spoken!==void 0);return i`
      <div
        class="${it} w-full min-[1200px]:w-96 max-w-full"
        @keydown=${I}
        @keyup=${I}
      >
        <div
          role="log"
          aria-relevant="additions"
          aria-label=${y(`events_display.log_label`)}
          class="sr-only"
        >
          ${j(a.filter(e=>!B(e)),e=>e.id,e=>i`<p>${e.spoken}</p>`)}
        </div>
        <div aria-live="assertive" class="sr-only">
          ${j(a.filter(B),e=>`${e.id}-${e.spokenAt}`,e=>i`<p>${e.spoken}</p>`)}
        </div>
        ${r.length>0?i`
                <div
                  class="${rt} ${at} events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${j(r,e=>e.id,e=>this.renderEventRow(e,`routine`))}
                  </ul>
                </div>
              `:``}
        ${n.length>0||t?i`
                <div
                  class="${rt} ${ot} important-events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${j(n,e=>e.id,e=>this.renderEventRow(e,`important`))}
                    ${t?this.renderBetrayalDebuffTimer():``}
                  </ul>
                </div>
              `:``}
      </div>
    `}createRenderRoot(){return this}};g([T()],V.prototype,`_isVisible`,void 0),g([x(`.events-container`)],V.prototype,`_eventsContainer`,void 0),g([x(`.important-events-container`)],V.prototype,`_importantEventsContainer`,void 0),V=g([w(`events-display`)],V);var Et={playerType:`leaderboard.desc_playerType`,tiles:`leaderboard.desc_owned`,goldIncomePerMin:`leaderboard.desc_goldIncomePerMin`,shipTradeGoldPerMin:`leaderboard.desc_shipTradeGoldPerMin`,piracyGoldPerMin:`leaderboard.desc_piracyGoldPerMin`,trainTradeGoldPerMin:`leaderboard.desc_trainTradeGoldPerMin`,maxtroops:`leaderboard.desc_maxtroops`},Dt=`fixed z-9400 hud-modal rounded-lg max-w-62 px-2.5 py-1.5 pointer-events-none text-white`,Ot=`text-[13px] font-bold`,kt=`text-xs text-white/70`,At=`mt-1 border-t border-white/12 pt-1 text-[11px] text-white/55`,jt=6,Mt=8,H=class extends f{constructor(...e){super(...e),this.column=null,this.anchor=null,this.hint=!1,this.tooltipId=``,this.portal=null}createRenderRoot(){return this}disconnectedCallback(){this.removePortal(),super.disconnectedCallback()}updated(){let e=this.column,t=this.anchor;if(e===null||t===null||!t.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal));let n=Et[e.id];r(i`<div
        id=${this.tooltipId}
        class=${Dt}
        role="tooltip"
        data-column-tooltip
      >
        <div class=${Ot}>${y(e.labelKey)}</div>
        ${n===void 0?S:i`<div class=${kt}>${y(n)}</div>`}
        ${this.hint?i`<div class=${At}>
                ${y(`leaderboard.columns_hint`)}
              </div>`:S}
      </div>`,this.portal);let a=ie(this.portal,t),o=this.portal.firstElementChild,s=t.getBoundingClientRect(),c=o.offsetWidth*a,l=o.offsetHeight*a,u=Math.max(Mt,Math.min(s.left+(s.width-c)/2,window.innerWidth-Mt-c)),d=s.bottom+jt,f=d+l+Mt<=window.innerHeight?d:s.top-jt-l;o.style.left=`${u/a}px`,o.style.top=`${f/a}px`}removePortal(){this.portal?.remove(),this.portal=null}};g([_({attribute:!1})],H.prototype,`column`,void 0),g([_({attribute:!1})],H.prototype,`anchor`,void 0),g([_({type:Boolean})],H.prototype,`hint`,void 0),g([_({attribute:!1})],H.prototype,`tooltipId`,void 0),H=g([w(`column-tooltip`)],H);var Nt=600,Pt=2*Nt,Ft=240,U=new class{constructor(){this.history=new Map}record(e,t,n){let r=this.history.get(e);(!r||r.length>0&&r[r.length-1].tick>n)&&(r=[],this.history.set(e,r)),r.push({...t,tick:n});let i=n-Pt;for(;r.length>0&&r[0].tick<i;)r.shift();r.length>Ft&&r.splice(0,r.length-Ft)}forget(e){this.history.delete(e)}resetAll(){this.history.clear()}goldIncomePerMin(e){return this.rate(e,e=>e.income)}shipTradeGoldPerMin(e){return this.rate(e,e=>e.trade)}trainTradeGoldPerMin(e){return this.rate(e,e=>e.train)}piracyGoldPerMin(e){return this.rate(e,e=>e.piracy)}rate(e,t){let n=this.history.get(e);if(!n||n.length<2)return 0;let r=n[0],i=n[n.length-1],a=(i.tick-r.tick)/Nt;return a<=0?0:(t(i)-t(r))/a}};function W(e){return{width:`auto`,widest:()=>[`88.8M`],align:`end`,kinds:[`player`,`team`],isHideable:!0,...e,isOrderable:e.value!==void 0}}function G(e,t,n,r){return W({id:e,labelKey:t,headerVisual:{kind:`icon`,icon:r},widest:()=>[`888`],align:`center`,value:e=>e.totalUnitLevels(n),cell:e=>D(e.value)})}var It={kind:`icon`,icon:`troops`},Lt=[W({id:`rank`,labelKey:`leaderboard.rank`,headerVisual:{kind:`text`,text:`#`},width:`30px`,widest:()=>[],align:`center`,isHideable:!1,cell:e=>String(e.position)}),W({id:`clan`,labelKey:`leaderboard.clan`,headerVisual:{kind:`icon`,icon:`clan`},width:`66px`,widest:()=>[],align:`center`,kinds:[`player`],cell:e=>e.clanTag??``}),W({id:`player`,labelKey:`leaderboard.player`,headerVisual:{kind:`icon`,icon:`player`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`player`],isHideable:!1,cell:e=>e.name}),W({id:`playerType`,labelKey:`leaderboard.playerType`,headerVisual:{kind:`text`,text:`leaderboard.type`},menuIcon:`player-type`,kinds:[`player`],widest:()=>[y(`player_type.player`),y(`player_type.nation`),y(`player_type.bot`)],align:`center`,value:e=>{switch(e.type()){case C.Human:return 0;case C.Nation:return 1;case C.Bot:return 2;default:return 3}},cell:e=>{switch(e.value){case 0:return y(`player_type.player`);case 1:return y(`player_type.nation`);case 2:return y(`player_type.bot`);default:return`?`}}}),W({id:`team`,labelKey:`leaderboard.team`,headerVisual:{kind:`icon`,icon:`team`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`team`],isHideable:!1,cell:e=>e.name}),W({id:`tiles`,labelKey:`leaderboard.owned`,headerVisual:{kind:`icon`,icon:`land`},widest:()=>[`99.9%`],value:e=>e.numTilesOwned(),cell:(e,t)=>{let n=t.numLandTiles()-t.numTilesWithFallout(),r=n>0?e.value/n*100:0;return`${r.toFixed(r<9.995?2:1)}%`}}),W({id:`gold`,labelKey:`leaderboard.gold`,headerVisual:{kind:`icon`,icon:`gold`},headerAlign:`center`,widest:()=>[`888.8M`],value:e=>Number(e.gold()),cell:e=>D(e.value)}),W({id:`gdp`,labelKey:`leaderboard.gdpPerMin`,headerVisual:{kind:`text`,text:`leaderboard.gdp`},menuIcon:`leaderboard`,headerAlign:`center`,widest:()=>[`888.8M`],value:e=>e.gdp()||U.goldIncomePerMin(e.smallID()),cell:e=>D(e.value)}),W({id:`goldIncomePerMin`,labelKey:`leaderboard.goldIncomePerMin`,headerVisual:{kind:`icon`,icon:`gold`,superscript:{text:`/m`}},value:e=>U.goldIncomePerMin(e.smallID()),cell:e=>D(e.value)}),W({id:`shipTradeGoldPerMin`,labelKey:`leaderboard.shipTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`port`,superscript:{text:`/m`}},value:e=>U.shipTradeGoldPerMin(e.smallID()),cell:e=>D(e.value)}),W({id:`piracyGoldPerMin`,labelKey:`leaderboard.piracyGoldPerMin`,headerVisual:{kind:`icon`,icon:`warship`,superscript:{text:`/m`}},value:e=>U.piracyGoldPerMin(e.smallID()),cell:e=>D(e.value)}),W({id:`trainTradeGoldPerMin`,labelKey:`leaderboard.trainTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`factory`,superscript:{text:`/m`}},value:e=>U.trainTradeGoldPerMin(e.smallID()),cell:e=>D(e.value)}),W({id:`troops`,labelKey:`leaderboard.troops`,headerVisual:It,value:e=>e.troops(),cell:e=>E(e.value)}),W({id:`maxtroops`,labelKey:`leaderboard.maxtroops`,headerVisual:{...It,superscript:{icon:`max`}},headerAlign:`center`,value:(e,t)=>t.config().maxTroops(e),cell:e=>E(e.value)}),G(`cities`,`leaderboard.cities`,u.City,`city`),G(`ports`,`leaderboard.ports`,u.Port,`port`),G(`factories`,`leaderboard.factories`,u.Factory,`factory`),G(`silos`,`leaderboard.launchers`,u.MissileSilo,`missile-silo`),G(`sams`,`leaderboard.sams`,u.SAMLauncher,`sam-launcher`),G(`warships`,`leaderboard.warships`,u.Warship,`warship`),W({id:`allies`,labelKey:`leaderboard.allies`,headerVisual:{kind:`icon`,icon:`alliance`,color:`text-green-400`},widest:()=>[`88`],align:`center`,value:e=>e.allies().length,cell:e=>D(e.value)}),W({id:`betrayals`,labelKey:`leaderboard.betrayals`,headerVisual:{kind:`icon`,icon:`traitor`,color:`text-red-400`},widest:()=>[`88`],align:`center`,value:e=>e.betrayals(),cell:e=>D(e.value)})];function K(e){return Lt.filter(t=>t.kinds.includes(e))}function Rt(e){for(let t of e.playerViews()){if(!t.isAlive()){U.forget(t.smallID());continue}U.record(t.smallID(),{income:t.goldEarned(),trade:t.tradeGold(),train:t.trainGold(),piracy:t.piracyGold()},e.ticks())}}function zt(e,t,n){let r=new Map;for(let i of n)i.value!==void 0&&r.set(i.id,i.value(e,t));return r}new Map(Lt.map(e=>[e.id,e]));function Bt(e,t){if(e.length===0)return null;let n=Math.min(e.length-1,Math.max(0,Math.ceil(t.share*e.length)-1));return Math.max(t.min,Math.min(t.max,e[n]))}var Vt=.5,q;function Ht(e,t,n){return q===void 0&&(q=typeof OffscreenCanvas>`u`?null:new OffscreenCanvas(1,1).getContext(`2d`)),q===null?[...e].length*Vt*n:(q.font=t,q.measureText(e).width)}var Ut=300,Wt=50,Gt=600,Kt=class{constructor(e){this.last=null,this.jumpTicks=e}next(e,t,n){let r=this.last;return this.last={sort:e,tick:t,speed:n},r!==null&&r.sort===e&&t>=r.tick&&t-r.tick<=this.jumpTicks*Math.max(n,r.speed)}forget(){this.last=null}},qt=class{constructor(){this.index=new Map,this.moves=new Map}note(e){let t=new Map;this.moves=new Map,e.forEach((e,n)=>{t.set(e,n);let r=this.index.get(e);r!==void 0&&r!==n&&this.moves.set(e,{from:r,to:n})}),this.index=t}take(){let e=this.moves;return this.moves=new Map,e}drop(){this.moves=new Map}forget(){this.index=new Map,this.moves=new Map}},Jt=class{constructor(){this.history=[],this.trends=new Map}note(e,t){let n=t.ticks();if(this.history[this.history.length-1]?.tick===n)return;for(this.history.push({tick:n,ranks:e});this.history.length>1&&this.history[1].tick<=n-Ut;)this.history.shift();this.trends=new Map;let[r]=this.history,i=this.history.filter(e=>e.tick>n-Wt);if(!(r.tick>n-Ut||t.ticksSinceStart()<Gt))for(let[e,t]of r.ranks){let n=i.map(t=>t.ranks.get(e));n.every(e=>e!==void 0&&e<t)?this.trends.set(e,`up`):n.every(e=>e!==void 0&&e>t)&&this.trends.set(e,`down`)}}shown(e){return e.filter(e=>this.trends.has(e)).length*2>e.length?new Map:this.trends}forget(){this.history=[],this.trends=new Map}},Yt=24,Xt=180,Zt=4,Qt=4,$t=7,en=`[--stats-room:50dvh] [--stats-floor:1] max-lg:landscape:[--stats-room:calc(100dvh-(4.625rem+var(--game-health-offset,0px))*var(--hud-zoom,1))]`,tn=4,nn=3,rn={duration:160,easing:`cubic-bezier(0.22, 1, 0.36, 1)`},an=3e3,on=300,sn={up:`leaderboard.trend_up`,down:`leaderboard.trend_down`},cn={player:`leaderboard.players_table`,team:`leaderboard.teams_table`},ln=.8,un=.95,dn=`relative mt-1 text-xs md:text-[13px] text-white max-[360px]:[--stats-chip:0px] [--stats-name:min(var(--stats-name-fit,100px),100px)] 2xl:[--stats-name:var(--stats-name-fit,10rem)]`,fn=5,pn={few:{share:.99,min:72,max:153},many:{share:.9,min:72,max:120}},mn=14,hn=500,gn=7,_n=15,vn=11,yn=4,bn=`[scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,xn=`h-5.5 md:h-6 lg:h-6.5 border-b border-white/15 font-bold`,Sn=`min-w-0 whitespace-nowrap`,Cn=`flex h-full w-full items-center gap-0.5`,J=`px-0.75`,wn=`group cursor-pointer pointer-fine:hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Tn={sorted:`text-white`,other:`text-white/85`},En=15,Dn=`shrink-0 transition-transform duration-120 motion-reduce:transition-none`,On=9,kn={start:{button:J,chevron:``},center:{button:`relative px-2.25`,chevron:`absolute end-0 top-1/2 -translate-y-1/2`},end:{button:J,chevron:`order-first`}},An={none:`rotate-90 opacity-0 pointer-fine:group-hover:opacity-60`,desc:`rotate-90 text-aquarius`,asc:`-rotate-90 text-aquarius`},jn=`h-6 md:h-7 pb-px not-last:border-b not-last:border-white/5`,Mn={me:`bg-hud-held bg-linear-to-r from-malibu-blue/25 to-malibu-blue/25 hud-backdrop font-bold text-white`,mate:`font-bold text-white`,other:``},Nn=`data-climbing:z-1 data-climbing:bg-hud-panel`,Pn=`data-climbing:bg-hud-panel`,Fn={me:`pointer-fine:hover:from-malibu-blue/35 pointer-fine:hover:to-malibu-blue/35`,mate:`pointer-fine:hover:bg-white/6`,other:`pointer-fine:hover:bg-white/6`},In=`border-s-2 border-aquarius`,Ln=`sticky z-2`,Rn=[`top-0`,`top-(--stats-row)`,`top-[calc(2*var(--stats-row))]`],zn=[`bottom-0`,`bottom-(--stats-row)`,`bottom-[calc(2*var(--stats-row))]`],Bn=`bg-hud-held hud-backdrop`,Vn=`pointer-fine:hover:bg-linear-to-r pointer-fine:hover:from-white/6 pointer-fine:hover:to-white/6`,Hn={bottom:`before:absolute before:inset-x-1 before:top-0 before:border-t before:border-dashed before:border-white/30`,top:`after:absolute after:inset-x-1 after:bottom-0 after:border-b after:border-dashed after:border-white/30`},Un=`flex min-w-0 items-center px-0.75 tabular-nums`,Wn={start:`justify-start text-start`,center:`justify-center text-center`,end:`justify-end text-end`},Gn={rank:`text-[11px] md:text-xs`,clan:`text-[11px]`,player:`md:text-sm`,team:`md:text-sm`},Kn=`font-medium text-white`,qn=`me-1 size-2 shrink-0 rounded-xs inset-ring inset-ring-black/40 max-[360px]:hidden`,Jn=`relative ms-auto shrink-0 ps-1 text-[11px]`,Yn=`text-white/65`,Xn={rank:`text-white/65`,player:Kn,team:Kn},Zn=`font-medium text-white/85`,Qn=`text-white/45`,$n={attack:{icon:`sword`,tone:`text-red-400`,label:`leaderboard.mark_attacking_you`},traitor:{icon:`traitor`,tone:`text-orange-400`,label:`leaderboard.mark_traitor`},ally:{icon:`alliance`,tone:`text-green-400`,label:`leaderboard.mark_ally`},embargo:{icon:`embargo`,tone:`text-amber-400`,label:`leaderboard.mark_embargo`},offline:{icon:`disconnected`,tone:`text-white/50`,label:`leaderboard.mark_disconnected`}},er=`ms-1 flex shrink-0`,tr=11,nr=`border-s border-white/8`,rr=`border-s border-white/12`,ir=`absolute inset-x-0.75 bottom-px md:bottom-0.5 h-[3px] overflow-hidden rounded-full bg-black/40 max-[360px]:hidden`,ar={ok:`bg-malibu-blue`,high:`bg-amber-400`,full:`bg-red-500`},or=`grid col-span-full h-0 overflow-hidden invisible`,sr=`flex flex-col px-0.75 font-bold tabular-nums whitespace-nowrap`,cr=`me-px h-1 w-1.25 shrink-0 [&+span]:shrink-0`,lr={up:`bg-green-400 [clip-path:polygon(50%_0,100%_100%,0_100%)]`,down:`bg-red-400 [clip-path:polygon(0_0,100%_0,50%_100%)]`},ur=`inline-flex items-baseline gap-px`,dr=`w-3 text-[10px] font-bold leading-0 text-white/75`,fr=`-ms-1 text-white/75`;function pr(e,t){let n=e.headerVisual;if(n===void 0)return i`<span>${y(e.labelKey)}</span>`;if(n.kind===`text`)return i`<span>${y(n.text)}</span>`;let r=n.superscript;return i`<span class=${ur}>
    <of-icon
      class=${n.color??S}
      name=${n.icon}
      size=${t}
    ></of-icon>
    ${r===void 0?S:`icon`in r?i`<of-icon
              class=${fr}
              name=${r.icon}
              size=${t-5}
            ></of-icon>`:i`<span class=${dr}>${y(r.text)}</span>`}
  </span>`}function mr(e){let t=e>=un?`full`:e>=ln?`high`:`ok`;return i`<div
    class=${ir}
    aria-hidden="true"
    data-gauge
    data-gauge-level=${t}
  >
    <div
      class="h-full ${ar[t]}"
      style="width: ${e*100}%"
    ></div>
  </div>`}var Y=class extends f{constructor(...e){super(...e),this.game=null,this.speed=1,this.visible=!1,this.short=!1,this.userSettings=new t,this.rows=[],this.pointerMovedAt=null,this.sortKey=null,this.sortOrder=`desc`,this.scrollOffsetPx=0,this.tip=null,this.rowHeightPx=Yt,this.viewportHeightPx=Xt,this.sizes=null,this.sizedScroller=null,this.sizedRow=null,this.clock=new Kt(on),this.moves=new qt,this.trends=new Jt,this.nameWidths=new Map,this.namesAscending=[],this.glides=new Set,this.latestGlide=new WeakMap,this.leaving=[],this.folding=new WeakSet}createRenderRoot(){return this}willUpdate(e){e.has(`visible`)&&!this.visible&&(this.tip=null,this.leaving=[]);let t=this.tip;t&&!this.visibleColumns().some(e=>e.id===t.column.id)&&(this.tip=null),e.has(`visible`)&&!this.visible&&this.clock.forget(),e.has(`visible`)&&!this.visible&&(this.pointerMovedAt=null),e.has(`visible`)&&this.visible&&(this.scrollOffsetPx=0,this.updateStats())}disconnectedCallback(){super.disconnectedCallback(),this.sizes?.disconnect(),this.sizes=null,this.sizedScroller=null,this.sizedRow=null}updated(){let e=this.querySelector(`.stats-table-scroll`);e instanceof HTMLElement&&(this.watchSizes(e),this.foldLeavingRows(e),this.glideMovedRows(e))}watchSizes(e){let t=e.querySelector(`.stats-table-row:not([data-leaving])`);if(typeof ResizeObserver>`u`){this.takeSizes(e,t);return}this.sizes??=new ResizeObserver(()=>{this.sizedScroller?.isConnected===!0&&this.takeSizes(this.sizedScroller,this.sizedRow?.isConnected===!0?this.sizedRow:null)}),e!==this.sizedScroller&&(this.sizedScroller!==null&&this.sizes.unobserve(this.sizedScroller),this.sizedScroller=e,this.sizes.observe(e)),t!==null&&this.sizedRow?.isConnected!==!0&&(this.sizedRow!==null&&this.sizes.unobserve(this.sizedRow),this.sizedRow=t,this.sizes.observe(t))}takeSizes(e,t){let n=t?.offsetHeight??0,r=e.clientHeight,i=!1;n>0&&n!==this.rowHeightPx&&(this.rowHeightPx=n,i=!0),r>0&&r!==this.viewportHeightPx&&(this.viewportHeightPx=r,i=!0),i&&this.requestUpdate()}glideMovedRows(e){let t=this.moves.take();if(t.size===0||!(`animate`in e)||b())return;let n=[...e.querySelectorAll(`.stats-table-row`)].flatMap(e=>{let n=t.get(e.dataset.key??``);return n===void 0?[]:[{row:e,...n}]}),r=this.scrollOffsetPx-this.rowHeightPx,i=this.scrollOffsetPx+this.viewportHeightPx;if(n.filter(({to:e})=>{let t=e*this.rowHeightPx;return t>=r&&t<i}).length>tn)return;let a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)).edge!==null;for(let{row:e,from:t,to:r}of n){if((e.hasAttribute(`data-me`)||e.hasAttribute(`data-near`))&&(a||this.outOfView(t)||this.outOfView(r)))continue;let n=Math.max(-3,Math.min(nn,t-r)),i=e.animate([{transform:`translateY(${n*this.rowHeightPx}px)`},{transform:`none`}],rn);e.toggleAttribute(`data-climbing`,r<t),this.glides.add(i),this.latestGlide.set(e,i);let o=()=>{this.glides.delete(i),this.latestGlide.get(e)===i&&e.removeAttribute(`data-climbing`)};i.finished.then(o,o)}}stopGlides(){for(let e of this.glides)e.cancel();this.glides.clear()}outOfView(e){let t=e*this.rowHeightPx;return t<this.scrollOffsetPx||t+this.rowHeightPx>this.scrollOffsetPx+this.viewportHeightPx}onScroll(e){this.scrollOffsetPx=e.target.scrollTop}refresh(){this.visible&&this.updateStats()}seeked(){this.clock.forget()}visibleColumns(){let e=this.userSettings.statsColumns(this.tableKind);return K(this.tableKind).filter(t=>!t.isHideable||e.includes(t.id))}setSort(e){this.sortKey===e?this.sortOrder=this.sortOrder===`asc`?`desc`:`asc`:(this.sortKey=e,this.sortOrder=`desc`),this.updateStats(!1)}tooltipId(){return`${this.tableKind}-column-tooltip`}hideTip(e){this.tip?.column.id===e.id&&(this.tip=null)}hideMouseTip(e){if(this.tip?.column.id!==e.id)return;this.tip=null;let t=document.activeElement;if(!(t instanceof HTMLElement)||!this.contains(t)||!t.matches(`:focus-visible`))return;let n=t.closest(`[role="columnheader"]`)?.dataset.column,r=this.visibleColumns().find(e=>e.id===n);r&&(this.tip={column:r,anchor:t,hint:!1})}onContextMenu(e){e.preventDefault();let t=e.target;!(t instanceof Element)||!t.closest(`.stats-table-header`)||this.dispatchEvent(new CustomEvent(`columns-menu`,{detail:{x:e.clientX,y:e.clientY,header:t.closest(`[role="columnheader"]`)},bubbles:!0}))}onListPointerMove(e){e.pointerType===`mouse`&&(this.pointerMovedAt=performance.now())}onListPointerLeave(){this.pointerMovedAt!==null&&(this.pointerMovedAt=null,this.updateStats())}holdingOrder(){return this.pointerMovedAt!==null&&performance.now()-this.pointerMovedAt<an}inDrawnOrder(e){let t=this.rows.length,n=new Map(this.rows.map(({row:e},t)=>[e.key,t]));return e.sort((e,r)=>(n.get(e.row.key)??t)-(n.get(r.row.key)??t))}updateStats(e=this.holdingOrder()){if(this.game===null)return;let t=this.visibleColumns(),n=t.filter(e=>e.isOrderable);if(n.length>0&&!n.some(e=>e.id===this.sortKey)){let e=this.game.config().gameConfig?.().endless===!0?`gdp`:`tiles`;this.sortKey=(n.find(t=>t.id===e)??n.find(e=>e.id===`tiles`)??n.find(e=>e.id!==`playerType`)??n[0]).id,this.sortOrder=`desc`}let r=this.sortKey,i=this.buildRows(this.game,t),a=this.sortOrder===`asc`?1:-1,o=this.rows,s=(n.length===0||r===null?i:i.sort((e,t)=>a*((e.values.get(r)??0)-(t.values.get(r)??0)))).map((e,t)=>({row:e,position:t+1}));this.rows=e?this.inDrawnOrder(s):s,this.measureNames(i);let c=this.clock.next(`${r} ${this.sortOrder}`,this.game.ticks(),this.speed);c||(this.stopGlides(),this.moves.forget(),this.trends.forget()),this.moves.note(this.rows.map(({row:e})=>e.key)),this.noteTrends(this.game),this.leaving=this.findLeavingRows(o,c),this.leaving.length>0&&this.moves.drop(),this.requestUpdate()}measureNames(e){let t=e=>e.alive===void 0?e.name:`${e.name} ${e.alive.total}/${e.alive.total}`,n=e.filter(e=>this.nameWidths.get(e.key)?.label!==t(e));if(n.length===0)return;let r=getComputedStyle(this).fontFamily||`sans-serif`,i=e=>`${hn} ${e}px ${r}`;for(let e of n){let n=e.alive===void 0?_n:yn+Ht(`${e.alive.total}/${e.alive.total}`,i(vn),vn);this.nameWidths.set(e.key,{label:t(e),width:Ht(e.name,i(mn),mn)+n})}this.namesAscending=[...this.nameWidths.values()].map(({width:e})=>e).sort((e,t)=>e-t)}nameColumnWidth(e){let t=e.filter(e=>e.isHideable).length>=fn,n=Bt(this.namesAscending,pn[t?`many`:`few`]);return n===null?null:Math.ceil(n)+gn}get rowsShown(){return Math.round(this.viewportHeightPx/this.rowHeightPx)}heldBlock(e){if(e<0)return{from:0,to:0,edge:null,apart:!1};let t=this.rowsShown,n=e>=t,r=n&&this.userSettings.leaderboardNeighbours(),i=r&&t>=Qt?e-1:e,a=r&&t>=$t?Math.min(e+2,this.rows.length):e+1,o=i*this.rowHeightPx,s=a*this.rowHeightPx,c=null;return o<this.scrollOffsetPx?c=`top`:s>this.scrollOffsetPx+this.viewportHeightPx&&(c=`bottom`),{from:i,to:a,edge:c,apart:n}}noteTrends(e){this.trends.note(new Map(this.rows.map(({row:e,position:t})=>[e.key,t])),e)}shownTrends(e){return this.trends.shown(e.flatMap(e=>`placed`in e?[e.placed.row.key]:[]))}findLeavingRows(e,t){if(!t||b()||typeof Element.prototype.animate!=`function`)return[];let n=new Set(this.rows.map(({row:e})=>e.key)),r=Math.floor(this.scrollOffsetPx/this.rowHeightPx),i=(this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx,a=[],o=0;return e.forEach(({row:e,position:t},s)=>{n.has(e.key)||(s>=r&&s<i&&a.push({placed:{row:{...e,marks:void 0,troopFill:void 0,onClick:void 0},position:t,leaving:!0},at:s-o}),o++)}),o===0?this.leaving.filter(({placed:e})=>!n.has(e.row.key)):a}placeLeavingRows(e){let t=e=>`placed`in e&&!e.placed.leaving?e.index:-1;for(let{placed:n,at:r}of this.leaving){let i=e.findIndex(e=>t(e)===r),a=e.findIndex(e=>t(e)===r-1);if(i>=0)e.splice(i,0,{placed:n,index:r});else if(a>=0){let t=a+1;for(;t<e.length;t++){let n=e[t];if(!(`placed`in n)||!n.placed.leaving)break}e.splice(t,0,{placed:n,index:r})}}}foldLeavingRows(e){let t=new Set;for(let n of e.querySelectorAll(`[data-leaving]`)){let e=n.dataset.leaving;if(t.add(e),this.folding.has(n))continue;this.folding.add(n);let r=()=>{this.leaving=this.leaving.filter(({placed:t})=>t.row.key!==e),this.requestUpdate()};n.animate({height:`0px`,paddingBottom:`0px`,borderBottomWidth:`0px`,opacity:0},{duration:140,easing:`ease-in`,fill:`forwards`}).finished.then(r,r)}t.size<this.leaving.length&&(this.leaving=this.leaving.filter(({placed:e})=>t.has(e.row.key)))}renderHeaderCell(e,t){let n=y(e.labelKey),r=pr(e,En),a=this.sortKey===e.id,o=e.headerAlign??e.align,s=`${Cn} ${Wn[o]} ${Tn[a?`sorted`:`other`]}`,c=kn[o];return i`
      <div
        class="stats-table-header-cell ${Sn} ${t>0?rr:``}"
        role="columnheader"
        aria-label=${e.isOrderable?S:n}
        data-column=${e.id}
        data-align=${o}
        ?data-rule=${t>0}
        aria-sort=${e.isOrderable?a?this.sortOrder===`asc`?`ascending`:`descending`:`none`:S}
        @pointerenter=${t=>{if(t.pointerType===`mouse`){let n=t.currentTarget;this.tip={column:e,anchor:n,hint:!0}}}}
        @pointerleave=${()=>this.hideMouseTip(e)}
        @contextmenu=${()=>this.hideMouseTip(e)}
      >
        ${e.isOrderable?i`<button
                type="button"
                class="${s} ${c.button} ${wn}"
                aria-label=${n}
                aria-describedby=${this.tip?.column.id===e.id&&Et[e.id]!==void 0?this.tooltipId():S}
                @mousedown=${e=>{e.preventDefault()}}
                @click=${()=>this.setSort(e.id)}
                @focus=${t=>{let n=t.currentTarget;n.matches(`:focus-visible`)&&(this.tip={column:e,anchor:n,hint:!1})}}
                @blur=${()=>this.hideTip(e)}
                @keydown=${I}
                @keyup=${I}
              >
                ${r}
                <of-icon
                  class="${Dn} ${c.chevron} ${An[a?this.sortOrder:`none`]}"
                  name="chevron-right"
                  size=${On}
                ></of-icon>
              </button>`:i`<span class="${s} ${J}">${r}</span>`}
      </div>
    `}renderCell(e,t,n,r,a,o,s,c,l,u=[]){let d=e.id===`clan`&&n===``,f=d||e.value!==void 0&&e.id!==`playerType`&&r===0,p=a===`other`?Xn[e.id]??Zn:``;f&&(p=Qn);let m=e.id===`player`||e.id===`team`,h=c!==void 0;return i`
      <div
        class="stats-table-cell ${Un} ${h?`relative`:``} ${Wn[e.align]} ${Gn[e.id]??``} ${p} ${t>0?nr:``} ${t===0&&a===`me`?In:``}"
        role="cell"
        data-column=${e.id}
        data-align=${e.align}
        ?data-rule=${t>0}
        ?data-zero=${f}
      >
        ${m&&o!==void 0?i`<span
                class=${qn}
                style="background: ${o}"
                aria-hidden="true"
                data-chip
              ></span>`:S}
        ${h?mr(c):S}
        ${e.id===`rank`?this.renderTrend(l):S}
        <span
          class="min-w-0 truncate"
          dir=${m?`auto`:S}
          title=${m?n:S}
          >${d?`–`:n}</span
        >${u.map(e=>this.renderMark(e))}
        ${m&&s!==void 0?this.renderAlive(s):S}
      </div>
    `}renderAlive({count:e,total:t}){let n=y(`leaderboard.players_alive`);return i`<span
      class="${Jn} ${e===0?Qn:Yn}"
      title="${n} ${e}/${t}"
      data-alive
      ?data-zero=${e===0}
      ><span class="sr-only">${n} </span>${e}/${t}</span
    >`}renderMark(e){let{icon:t,tone:n,label:r}=$n[e],a=y(r);return i`<span
      class="${er} ${n}"
      role="img"
      aria-label=${a}
      title=${a}
      data-mark=${e}
      ><of-icon name=${t} size=${tr}></of-icon
    ></span>`}renderTrend(e){if(e===void 0)return S;let t=y(sn[e]);return i`<span
      class="${cr} ${lr[e]}"
      role="img"
      aria-label=${t}
      title=${t}
      data-trend=${e}
    ></span>`}renderRow(e,t,{row:n,position:r,leaving:a=!1},o,s,c){let l=n.pinned?`me`:n.emphasized?`mate`:`other`,u=t.some(e=>e.id===`troops`)?`troops`:`maxtroops`,d=!a&&o>=s.from&&o<s.to,f=d&&!n.pinned,p=f&&s.edge!==null,m=s.edge===`bottom`?s.from:s.to-1,h=d&&s.apart&&o===m?s.edge:null;return i`
      <div
        class="stats-table-row grid col-span-full ${jn} ${d?Pn:Nn} ${Mn[l]} ${d?`${Ln} ${Rn[o-s.from]} ${zn[s.to-1-o]}`:``} ${p?Bn:``} ${h===null?``:Hn[h]} ${n.onClick?`cursor-pointer ${p?Vn:Fn[l]}`:``} ${a?`overflow-hidden`:``}"
        style="grid-template-columns: subgrid; grid-column: 1 / -1;"
        role="row"
        aria-rowindex=${a?S:r+1}
        aria-hidden=${a?`true`:S}
        data-leaving=${a?n.key:S}
        translate="no"
        data-key=${n.key}
        ?data-me=${l===`me`}
        ?data-mate=${l===`mate`}
        ?data-near=${f}
        ?data-gap=${h!==null}
        @click=${n.onClick??S}
      >
        ${j(t,e=>e.id,(t,i)=>{let o=n.values.get(t.id)??0;return this.renderCell(t,i,a&&t.id===`rank`?``:t.cell({...n,position:r,value:o},e),o,l,n.color,n.alive,t.id===u?n.troopFill:void 0,c,t.id===`player`?n.marks:void 0)})}
        <div aria-hidden="true"></div>
      </div>
    `}render(){let e=this.game;if(!this.visible||e===null)return i``;let t=this.visibleColumns(),n=Math.max(0,Math.floor(this.scrollOffsetPx/this.rowHeightPx)-Zt),r=Math.min(this.rows.length,Math.ceil((this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx)+Zt),a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)),o=this.userSettings.leaderboardRows(),s=[],c=0,l=e=>{e>c&&s.push({spacer:(e-c)*this.rowHeightPx,from:c})},u=e=>{l(e),s.push({placed:this.rows[e],index:e}),c=e+1};for(let e=a.from;e<a.to;e++)e<n&&u(e);for(let e=n;e<r;e++)u(e);for(let e=a.from;e<a.to;e++)e>=r&&u(e);l(this.rows.length);let d=this.shownTrends(s);this.placeLeavingRows(s);let f=[...t.map(e=>e.width),`minmax(0px, max-content)`].join(` `),p=this.nameColumnWidth(t);return i`
      <div
        class="stats-table ${dn}"
        style=${p===null?S:`--stats-name-fit: ${p}px`}
        data-name-fit=${p??S}
      >
        <!-- The room a host leaves at the table's end for a button over the
             header row (--stats-end-track) is kept outside the sideways
             scroll: it stays at the visible end, over no column. -->
        <div
          class="overflow-x-auto me-(--stats-end-track) ${bn}"
          @contextmenu=${this.onContextMenu}
        >
          <div
            class="stats-table-content grid w-max min-w-full"
            style="grid-template-columns: ${f};"
            role="table"
            aria-label=${y(cn[this.tableKind])}
            aria-rowcount=${this.rows.length+1}
          >
            <div
              class="stats-table-header grid col-span-full ${xn}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              role="row"
              aria-rowindex="1"
            >
              ${j(t,e=>e.id,(e,t)=>this.renderHeaderCell(e,t))}
            </div>

            <div
              class=${or}
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              aria-hidden="true"
              data-sizer
            >
              ${t.map((e,t)=>i`<div
                    class="${sr} ${t>0?nr:``}"
                  >
                    ${e.widest().map(e=>i`<span>${e}</span>`)}
                  </div>`)}
            </div>

            <div
              class="stats-table-scroll stats-rows grid col-span-full overflow-y-scroll overflow-x-hidden [overflow-anchor:none] ${bn} ${this.short?`[--stats-max-rows:5]`:``} ${o===null?``:en}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;${o===null?``:` --stats-rows: ${o};`}"
              data-rows=${o??S}
              role="rowgroup"
              @scroll=${this.onScroll}
              @pointerenter=${this.onListPointerMove}
              @pointermove=${this.onListPointerMove}
              @pointerleave=${this.onListPointerLeave}
            >
              ${j(s,e=>`spacer`in e?`spacer-${e.from}`:`${e.placed.leaving?`leaving`:`row`}-${e.placed.row.key}`,n=>`spacer`in n?i`<div
                        class="stats-table-spacer col-span-full"
                        style="height: ${n.spacer}px"
                        aria-hidden="true"
                      ></div>`:this.renderRow(e,t,n.placed,n.index,a,n.placed.leaving?void 0:d.get(n.placed.row.key)))}
            </div>
          </div>
        </div>
        <column-tooltip
          .column=${this.tip?.column??null}
          .anchor=${this.tip?.anchor??null}
          .hint=${this.tip?.hint??!1}
          .tooltipId=${this.tooltipId()}
        ></column-tooltip>
      </div>
    `}};g([_({type:Boolean})],Y.prototype,`visible`,void 0),g([_({type:Boolean})],Y.prototype,`short`,void 0),g([T()],Y.prototype,`sortKey`,void 0),g([T()],Y.prototype,`sortOrder`,void 0),g([T()],Y.prototype,`scrollOffsetPx`,void 0),g([T()],Y.prototype,`tip`,void 0);var hr=`group ms-auto grid h-6 shrink-0 self-start place-items-center rounded-md px-2 text-[11px] leading-4 tabular-nums text-white/70 cursor-copy select-all transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,gr=`col-start-1 row-start-1 transition-opacity duration-150 motion-reduce:transition-none group-data-copied:opacity-0`,_r=`col-start-1 row-start-1 inline-flex items-center gap-1 font-semibold text-aquarius opacity-0 group-data-copied:animate-hud-copied motion-reduce:group-data-copied:animate-hud-copied-swap`;function vr(e,t=``){return i`
    <button
      type="button"
      class="${hr} ${t}"
      data-game-id
      translate="no"
      title=${y(`common.click_to_copy`)}
      aria-label=${`${y(`help_modal.game_id_tooltip`)} ${e}`}
      @mousedown=${e=>{navigator.clipboard&&e.preventDefault()}}
      @click=${t=>{let n=t.currentTarget;navigator.clipboard?.writeText(e).then(()=>{n.toggleAttribute(`data-copied`,!0),n.nextElementSibling.textContent=y(`common.copied`)},()=>getSelection()?.selectAllChildren(n.firstElementChild))}}
      @animationend=${e=>{let t=e.currentTarget;t.removeAttribute(`data-copied`),t.nextElementSibling.textContent=``}}
      @keydown=${I}
      @keyup=${I}
    >
      <span class=${gr}>${e}</span>
      <span class=${_r}>
        <of-icon name="check" size="12"></of-icon>
        ${y(`common.copied`)}
      </span>
    </button>
    <span class="sr-only" role="status" data-game-id-status></span>
  `}var yr=`fixed left-(--menu-x) top-(--menu-y) z-9500 hud-modal rounded-xl p-1 flex flex-col w-max max-w-[calc(100vw/var(--hud-zoom,1)-1rem)] max-h-[calc(100dvh/var(--hud-zoom,1)-1rem)] text-white whitespace-nowrap animate-hud-rise motion-reduce:animate-none hud-sheet:inset-x-0 hud-sheet:top-auto hud-sheet:bottom-0 hud-sheet:w-auto hud-sheet:max-w-none hud-sheet:max-h-[calc(85dvh/var(--hud-zoom,1))] hud-sheet:rounded-b-none hud-sheet:pb-[calc(0.25rem+env(safe-area-inset-bottom))] hud-sheet:pl-[calc(0.25rem+env(safe-area-inset-left))] hud-sheet:pr-[calc(0.25rem+env(safe-area-inset-right))]`,br=`fixed inset-0 z-9500 hidden bg-black/50 hud-sheet:block`,xr=`flex shrink-0 items-center gap-2 ps-2`,Sr=`min-h-0 overflow-y-auto overscroll-contain`,Cr=`not-first:mt-1 not-first:border-t not-first:border-white/12`,wr=`px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-aquarius`,Tr=`grid grid-cols-[repeat(2,minmax(0,auto))] gap-x-1 hud-sheet:flex hud-sheet:flex-wrap hud-sheet:landscape:block hud-sheet:landscape:columns-3`,Er=`flex min-w-0 flex-col hud-sheet:grow hud-sheet:basis-0 hud-sheet:min-w-min hud-sheet:landscape:break-inside-avoid`,Dr=`col-span-2 grid grid-cols-subgrid hud-sheet:flex hud-sheet:w-full hud-sheet:flex-wrap hud-sheet:gap-x-1 hud-sheet:[&>label]:grow hud-sheet:[&>label]:basis-0 hud-sheet:[&>label]:min-w-min hud-sheet:landscape:break-inside-avoid`,Or=`col-span-full px-2 pt-1.5 pb-0.5 text-[11px] leading-4 font-semibold uppercase tracking-[0.08em] text-white/45 hud-sheet:w-full`,kr=`relative flex h-7 cursor-pointer items-center gap-2 rounded-lg px-2 text-[13px] text-white/70 transition-colors hover:bg-white/10 active:bg-white/15 has-checked:text-white has-disabled:cursor-default has-disabled:opacity-60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-aquarius hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,Ar=`flex w-8 shrink-0 items-center justify-end`,X=16,jr=`min-w-0 flex-1 truncate hud-sheet:whitespace-normal`,Mr=`ms-2 shrink-0 text-aquarius invisible peer-checked:visible`,Nr=`col-span-2 flex min-w-0 flex-col hud-sheet:w-full hud-sheet:landscape:break-inside-avoid`,Pr=`flex h-7 items-center gap-2 rounded-lg px-2 text-[13px] text-white hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,Fr=`ms-auto flex shrink-0 items-center`,Ir=`grid size-6 hud-sheet:size-9 place-items-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15 disabled:pointer-events-none disabled:opacity-35`,Lr=`min-w-10 rounded-sm px-1 text-center font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-aquarius`,Rr=`ms-2 shrink-0`,Z=[null,...Array.from({length:8},(e,t)=>3+t)],zr=`mt-1 hidden max-sm:side-bar:flex shrink-0 items-center gap-2 border-t border-white/12 pt-1 ps-2`,Br=`text-[11px] text-white/55`,Q=8,Vr=[[{title:`leaderboard.group_identity`,columns:[`clan`,`playerType`]}],[{title:`leaderboard.group_economy`,columns:[`tiles`,`gold`,`gdp`,`goldIncomePerMin`,`shipTradeGoldPerMin`,`piracyGoldPerMin`,`trainTradeGoldPerMin`]},{title:`leaderboard.group_units`,columns:[`cities`,`ports`,`factories`,`silos`,`sams`,`warships`]}],[{title:`leaderboard.group_military`,columns:[`troops`,`maxtroops`]}],[{title:`leaderboard.group_diplomacy`,columns:[`allies`,`betrayals`]}]],Hr=new Set(Vr.flat().flatMap(e=>e.columns)),$=class extends f{constructor(...e){super(...e),this.tables=[],this.gameId=``,this.open=!1,this.anchor=null,this.menuButton=null,this.returnFocus=null,this.returnRow=null,this.closedByHeaderPress=!1,this.portal=null,this.menuResize=typeof ResizeObserver>`u`?null:new ResizeObserver(([e])=>{this.anchor!==null&&this.place(e.target,this.anchor)}),this.userSettings=new t,this.onDocumentPointerDown=e=>{this.closedByHeaderPress=!1;let t=e.target;if(!this.open||this.portal?.contains(t))return;let n=t instanceof Element?t:null;if(n?.closest(`[data-column-menu-button]`))return;let r=n!==null&&n.closest(`.stats-table-header`)!==null;if(e.button===2&&r){e.preventDefault();return}this.closedByHeaderPress=r,this.close()},this.onDocumentPointerUp=()=>{this.closedByHeaderPress=!1},this.onFocusOut=e=>{let t=e.relatedTarget;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.close()},this.onKeyDown=e=>{e.key===`Escape`&&(e.stopPropagation(),this.closeAndReturnFocus())},this.onViewportChange=e=>{let t=e.target;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.renderPortal()},this.onRowsKeyDown=e=>{let t=this.rowStep(),n={ArrowUp:t+1,ArrowRight:t+1,ArrowDown:t-1,ArrowLeft:t-1,Home:0,End:Z.length-1}[e.key];n!==void 0&&(e.preventDefault(),e.stopPropagation(),this.setRowStep(n))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.addEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.addEventListener(`resize`,this.onViewportChange),window.addEventListener(`scroll`,this.onViewportChange,!0)}disconnectedCallback(){document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.removeEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.removeEventListener(`resize`,this.onViewportChange),window.removeEventListener(`scroll`,this.onViewportChange,!0),this.close(),this.removePortal(),super.disconnectedCallback()}updated(e){this.renderPortal(),e.has(`open`)&&this.open&&this.portal?.querySelector(this.returnFocus===null?`[data-column-menu]`:this.returnRow===null?`[data-rows-value], input:enabled`:`[data-column-section] input:enabled`)?.focus()}openFrom(e){if(this.open){this.closeAndReturnFocus();return}this.show(e,e)}toggleAt(e,t,n=null){if(this.closedByHeaderPress){this.closedByHeaderPress=!1;return}if(this.open){this.close();return}this.show({x:e,y:t},n)}show(e,t){let n=document.activeElement;this.returnFocus=n instanceof HTMLElement&&n.matches(`:focus-visible`)&&t!==null&&t.contains(n)?n:null,this.returnRow=this.returnFocus?.closest(`.stats-table-header`)??null,this.anchor=e,this.menuButton=this.getRootNode().querySelector(`[data-column-menu-button]`),this.menuButton?.setAttribute(`aria-expanded`,`true`),this.open=!0}close(){this.menuButton?.setAttribute(`aria-expanded`,`false`),this.menuButton=null,this.anchor=null,this.returnFocus=null,this.returnRow=null,this.open=!1}closeAndReturnFocus(){let e=this.focusToReturn();this.close(),e?.focus()}focusToReturn(){let e=this.returnFocus;return e===null||e.isConnected?e:(this.returnRow?.isConnected?this.returnRow:null)?.querySelector(`button`)??this.menuButton}toggle(e,t){let n=this.userSettings.statsColumns(e),r=n.includes(t);if(r&&n.length===1)return;let i=K(e).map(e=>e.id).filter(e=>e===t?!r:n.includes(e));this.userSettings.setStatsColumns(e,i),this.changed()}changed(){this.requestUpdate(),this.dispatchEvent(new Event(`columns-changed`,{bubbles:!0,composed:!0}))}rowStep(){return Z.indexOf(this.userSettings.leaderboardRows())}setRowStep(e){let t=Math.max(0,Math.min(Z.length-1,e));t!==this.rowStep()&&(this.userSettings.setLeaderboardRows(Z[t]),this.changed())}keepSpaceForGame(e){e.target.matches(`:focus-visible`)||this.portal?.querySelector(`[data-column-menu]`)?.focus()}renderRowSettings(){let e=y(`leaderboard.group_rows`),t=y(`leaderboard.rows`),n=y(`leaderboard.fewer_rows`),r=y(`leaderboard.more_rows`),a=y(`leaderboard.show_neighbours`),o=this.rowStep(),s=Z[o],c=s===null?y(`leaderboard.rows_auto`):`${s}`,l=this.userSettings.leaderboardNeighbours();return i`
      <div class=${Cr} role="group" aria-label=${e} data-row-settings>
        <div class=${Tr}>
          <div class=${Nr}>
            <div class=${Or} aria-hidden="true">${e}</div>
            <div class=${Pr} data-rows-setting>
              <span class=${Ar} aria-hidden="true">
                <of-icon name="leaderboard" size=${X}></of-icon>
              </span>
              <span class=${jr} id="leaderboard-rows-label">${t}</span>
              <span class=${Fr}>
                <button
                  type="button"
                  class=${Ir}
                  tabindex="-1"
                  aria-label=${n}
                  title=${n}
                  ?disabled=${o===0}
                  data-rows-step="-1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(o-1)}
                >
                  <of-icon name="minus" size="14"></of-icon>
                </button>
                <span
                  class=${Lr}
                  role="spinbutton"
                  tabindex="0"
                  aria-labelledby="leaderboard-rows-label"
                  aria-valuemin=${3}
                  aria-valuemax=${10}
                  aria-valuenow=${s??S}
                  aria-valuetext=${c}
                  data-rows-value=${s??`auto`}
                  @keydown=${this.onRowsKeyDown}
                  >${c}</span
                >
                <button
                  type="button"
                  class=${Ir}
                  tabindex="-1"
                  aria-label=${r}
                  title=${r}
                  ?disabled=${o===Z.length-1}
                  data-rows-step="1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(o+1)}
                >
                  <of-icon name="plus" size="14"></of-icon>
                </button>
              </span>
            </div>
            <label class=${kr} data-neighbours-setting>
              <input
                type="checkbox"
                role="switch"
                class="peer sr-only"
                .checked=${l}
                @change=${e=>{this.userSettings.setLeaderboardNeighbours(!l),this.changed(),this.keepSpaceForGame(e)}}
              />
              <span class=${Ar} aria-hidden="true">
                <of-icon name="focus" size=${X}></of-icon>
              </span>
              <span class=${jr} title=${a}>${a}</span>
              <span class=${Rr} aria-hidden="true"
                >${ve(l)}</span
              >
            </label>
          </div>
        </div>
      </div>
    `}renderSection(e){let t=this.userSettings.statsColumns(e),n=K(e).filter(e=>e.isHideable),r=y(cn[e]),a=Vr.map((e,t)=>e.map((e,r)=>({title:e.title,columns:n.filter(n=>e.columns.includes(n.id)||t===0&&r===0&&!Hr.has(n.id))})).filter(e=>e.columns.length>0)).filter(e=>e.length>0);return i`
      <div
        class=${Cr}
        role="group"
        aria-label=${r}
        data-column-section=${e}
      >
        ${this.tables.length>1?i`<div class=${wr} aria-hidden="true">${r}</div>`:S}
        <div class=${Tr}>
          ${a.map(n=>n.map(r=>this.renderGroup(e,r,t,n.length===1)))}
        </div>
      </div>
    `}renderGroup(e,t,n,r){let a=y(t.title);return i`
      <div class=${r?Dr:Er} role="group" aria-label=${a}>
        <div class=${Or} aria-hidden="true">${a}</div>
        ${t.columns.map(t=>this.renderItem(e,t,n))}
      </div>
    `}renderItem(e,t,n){let r=n.includes(t.id),a=y(t.labelKey);return i`
      <label class=${kr} data-column=${t.id}>
        <input
          type="checkbox"
          class="peer sr-only"
          .checked=${r}
          ?disabled=${r&&n.length===1}
          @change=${n=>{this.toggle(e,t.id),this.keepSpaceForGame(n)}}
        />
        <span class=${Ar} aria-hidden="true">
          ${t.menuIcon===void 0?pr(t,X):i`<of-icon
                  name=${t.menuIcon}
                  size=${X}
                ></of-icon>`}
        </span>
        <span class=${jr} title=${a}>${a}</span>
        <of-icon class=${Mr} name="check" size="14"></of-icon>
      </label>
    `}renderPortal(){let e=this.anchor;if(!this.open||e===null||!this.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),this.portal.className=`column-picker-portal`,document.body.appendChild(this.portal));let t=y(`leaderboard.settings`),n=y(`common.close`);r(i`
        <!--
          Closed once the press ends, not as it starts: gone any sooner, the
          release and a right-click's context menu would land on the map.
          Until then the press keeps focus in the menu.
        -->
        <div
          class=${br}
          data-column-scrim
          @pointerdown=${e=>e.preventDefault()}
          @click=${()=>this.close()}
          @contextmenu=${e=>{e.preventDefault(),this.close()}}
        ></div>
        <div
          class="column-picker-popover ${yr}"
          role="dialog"
          aria-label=${t}
          tabindex="-1"
          data-column-menu
          @keydown=${this.onKeyDown}
          @focusout=${this.onFocusOut}
        >
          <div class=${xr}>
            <span class="${k} hud-caps">${t}</span>
            <button
              type="button"
              class="${be} ms-auto"
              aria-label=${n}
              title=${n}
              @mousedown=${e=>e.preventDefault()}
              @keydown=${I}
              @keyup=${I}
              @click=${()=>this.closeAndReturnFocus()}
            >
              <of-icon name="close" size="14"></of-icon>
            </button>
          </div>
          <div class=${Sr}>
            ${this.renderRowSettings()}
            <!--
              Keyed: the player table opens above the team table when the
              spawn phase ends, and a focused box must stay its table's.
            -->
            ${j(this.tables,e=>e,e=>this.renderSection(e))}
          </div>
          ${this.gameId?i`
                  <div class=${zr} data-menu-game-id>
                    <span class=${Br} aria-hidden="true">
                      ${y(`help_modal.game_id_tooltip`)}
                    </span>
                    ${vr(this.gameId)}
                  </div>
                `:S}
        </div>
      `,this.portal);let a=this.portal.lastElementChild;ie(this.portal,this.parentElement),this.place(a,e),this.menuResize?.observe(a)}place(e,t){let{width:n,height:r}=e.getBoundingClientRect(),i,a,o;if(t instanceof HTMLElement){let e=t.getBoundingClientRect();i=e.left,a=e.bottom+4,o=e.top-4-r}else i=t.x,a=t.y,o=t.y-r;let s=window.innerWidth-Q-n,c=window.innerHeight-Q-r,l=a>c&&o>=Q?o:a,u=e.currentCSSZoom??1,d=Math.max(Q,Math.min(i,s))/u,f=Math.max(Q,Math.min(l,c))/u;e.style.setProperty(`--menu-x`,`${d}px`),e.style.setProperty(`--menu-y`,`${f}px`)}removePortal(){this.menuResize?.disconnect(),this.portal?.remove(),this.portal=null}render(){return null}};g([_({attribute:!1})],$.prototype,`tables`,void 0),g([_({attribute:!1})],$.prototype,`gameId`,void 0),g([T()],$.prototype,`open`,void 0),$=g([w(`column-picker`)],$);var Ur=class extends Y{constructor(...e){super(...e),this.eventBus=null,this.tableKind=`player`}refresh(){this.game!==null&&Rt(this.game),super.refresh()}buildRows(e,t){let n=e.myPlayer(),r=new Set((n?.incomingAttacks()??[]).filter(e=>!e.retreating).map(e=>e.attackerID)),i=t.some(e=>e.id===`troops`||e.id===`maxtroops`);return e.playerViews().filter(e=>e.isAlive()).map(a=>{let o=zt(a,e,t);return{key:a.id(),name:a.name(),clanTag:a.clanTag(),color:a.territoryColor().toRgbString(),values:o,emphasized:n!==null&&(a===n||a.isOnSameTeam(n)),pinned:a===n,marks:this.marks(a,n,r),troopFill:i?this.troopFill(a,e,o):void 0,onClick:()=>{this.eventBus!==null&&this.eventBus.emit(new ge(a))}}})}troopFill(e,t,n){let r=n.get(`troops`)??e.troops(),i=n.get(`maxtroops`)??t.config().maxTroops(e);return Math.min(1,r/Math.max(i,1))}marks(e,t,n){if(e===t)return[];let r=[];return n.has(e.smallID())&&r.push(`attack`),e.isTraitor()&&r.push(`traitor`),t?.isAlive()&&(e.isAlliedWith(t)?r.push(`ally`):e.hasEmbargoAgainst(t)&&r.push(`embargo`)),e.isDisconnected()&&r.push(`offline`),r.slice(0,2)}};Ur=g([w(`player-stats`)],Ur);export{ke as _,Ue as a,Be as c,Ie as d,P as f,Pe as g,Ne as h,V as i,I as l,N as m,Y as n,He as o,Fe as p,U as r,Ve as s,vr as t,Le as u};