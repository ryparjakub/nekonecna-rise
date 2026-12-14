import{$a as e,Al as t,Ao as n,Ba as r,Bi as i,Ci as a,Co as o,Dc as s,Do as c,Ec as l,Ei as u,Eo as d,Fc as f,Fl as p,Hi as ee,Ic as te,Il as m,Kl as ne,Li as re,Mi as ie,Nc as ae,No as h,Oc as g,Oi as oe,Oo as _,Ri as se,To as v,Ui as ce,Vl as le,Xn as ue,Xs as de,Yi as fe,Zn as pe,al as me,ca as he,co as ge,eo as _e,ji as y,kl as ve,la as ye,no as be,nr as xe,oa as Se,pa as b,po as Ce,ql as we,xo as x,ya as Te,yo as Ee,ys as S,zc as C,zi as De,zl as Oe}from"./index-DWDyjfBm.js";import{a as w,o as ke}from"./PlayerCard-Dy_Qjnav.js";import{c as Ae,i as T,s as je}from"./CosmeticPreview-w6S5LAk7.js";import{t as Me}from"./SignedOutNotice-D2TYvGxp.js";import{t as Ne}from"./countries-BwkZSJ0T.js";import"./PurchaseButton-FYCdlRTH.js";import{t as Pe}from"./ProgressiveList-OM4qLSuE.js";import"./CosmeticPreviewModal-BJkS3efh.js";import{n as E,r as Fe,t as D}from"./InventoryBuyDialog-B4j8tXIp.js";async function Ie(e,t=()=>!0){try{let n=await be();if(!t())return{ok:!1,error:`cancelled`};let r=await fetch(`${me()}/users/@me/card`,{method:`PUT`,headers:{"Content-Type":`application/json`,Authorization:n},body:JSON.stringify(e)});if(r.status===401)return t()?(await Ce(),{ok:!1,error:`logged_out`}):{ok:!1,error:`cancelled`};if(r.status===403){let e=await r.json().catch(()=>null);return e?.error===`no_card`?{ok:!1,error:`no_card`}:e?.error===`not_owned`?{ok:!1,error:`not_owned`,slot:typeof e.slot==`string`?e.slot:``}:{ok:!1,error:`failed`}}if(!r.ok)return{ok:!1,error:`failed`};let i=await r.json();return await a().catch(()=>!1),{ok:!0,loadout:i}}catch{return{ok:!1,error:`failed`}}}var O={tracker:{section:`cardTrackers`,type:`cardTracker`,rows:3}},k=Object.keys(O);function A(e){return e.kind===`background`||e.kind===`title`}var j={background:`cardBackground`,title:`cardTitle`},M={background:`cardBackgrounds`,title:`cardTitles`},N=[`background`,`title`];function P(e,t){return e.kind===t.kind?A(e)?!0:e.index===t.index:!1}function Le(e,t){let n=e.slice(0,t);for(;n.length<t;)n.push(null);return n}function F(e){return{background:e?.background??null,title:e?.title??null,rows:{tracker:Le((e?.trackers??[]).map(e=>e.stat),O.tracker.rows)}}}function Re(e,t,n){let r=z(e);for(let e of k){let i=t.rows[e],a=n.rows[e],o=r.rows[e],s=o.map((e,t)=>e!==null&&i.includes(e)&&a.includes(e)?t:-1).filter(e=>e!==-1),c=s.map(e=>o[e]),l=(e,t)=>a.indexOf(e)<a.indexOf(t)&&i.indexOf(e)>i.indexOf(t),u=[...c],d=[];for(;u.length>0;){let e=u.find(e=>!u.some(t=>l(t,e)));d.push(e),u.splice(u.indexOf(e),1)}s.forEach((e,t)=>o[e]=d[t])}return r}function I(e,t,n){return Re(He(e,t,n),t,n)}function L(e,t,n){for(let r of N)if(n[r]!==t[r]&&e[r]!==n[r])return!1;let r=e=>e.filter(e=>e!==null);return k.every(i=>R(r(n.rows[i]),r(t.rows[i]))||R(r(e.rows[i]),r(n.rows[i])))}function ze(e,t){let n=Array.isArray(e?.trackers)?e:t;return F({background:n.background??null,title:n.title??null,trackers:n.trackers.map(e=>({stat:e}))})}function R(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function z(e){return{background:e.background,title:e.title,rows:Object.fromEntries(k.map(t=>[t,[...e.rows[t]]]))}}function B(e,t){let n=[];for(let r of N)e[r]!==t[r]&&n.push({slot:{kind:r},from:e[r],to:t[r]});for(let r of k)t.rows[r].forEach((t,i)=>{let a=e.rows[r][i]??null;a!==t&&n.push({slot:{kind:r,index:i},from:a,to:t})});return n}function Be(e,t,n){let r=z(e);if(A(t))return r[t.kind]=n,r;let i=r.rows[t.kind],a=i[t.index]??null;if(n!==null){let e=i.indexOf(n);e!==-1&&e!==t.index&&(i[e]=a)}return i[t.index]=n,r}function Ve(e,t,n){if(A(t))return null;let r=e.rows[t.kind],i=r.indexOf(n);return i===-1||i===t.index?null:{moved:n,to:t.index,displaced:r[t.index]??null,from:i}}function He(e,t,n){let r=z(e);for(let e of N)t[e]!==n[e]&&(r[e]=n[e]);for(let i of k){let a=t.rows[i],o=n.rows[i];if(R(e.rows[i],a)){r.rows[i]=[...o];continue}let s=r.rows[i],c=e=>e!==null&&!o.includes(e),l=e=>e!==null&&!a.includes(e),u=[];a.forEach((e,t)=>{if(!c(e))return;let n=s.indexOf(e),r=o[t];l(r)&&n!==-1?s[n]=s.includes(r)?null:r:(n!==-1&&(s[n]=null),l(r)&&u.push(r))}),o.forEach((e,t)=>{l(e)&&!c(a[t])&&u.push(e)});for(let e of u){if(s.includes(e))continue;if(s.includes(null)){Ue(s,e,o);continue}let t=s.findIndex(e=>e!==null&&!a.includes(e)&&!o.includes(e));t!==-1&&(s[t]=e)}}return r}function Ue(e,t,n){let r=Math.max(-1,...n.slice(0,n.indexOf(t)).map(t=>t===null?-1:e.indexOf(t)))+1,i=e.indexOf(null,r);if(i!==-1){e.splice(i,1),e.splice(r,0,t);return}e.splice(e.lastIndexOf(null),1),e.splice(r-1,0,t)}function We(e,t,n,r){let i=e.rows[t];if(n===r||n<0||n>=i.length||r<0||r>=i.length)return e;let a=z(e),[o]=a.rows[t].splice(n,1);return a.rows[t].splice(r,0,o),a}function Ge(e,t){return{background:e.background,title:e.title,taunt:t.taunt,trackers:e.rows.tracker.filter(e=>e!==null)}}function Ke(e,t){return`${A(e)?j[e.kind]:O[e.kind].type}:${t}`}function qe(e,t,n){if(A(t)){let r=e?.[M[t.kind]]?.[n];return r?{type:j[t.kind],item:r}:null}let r=O[t.kind],i=e?.[r.section]?.[n];return i?{type:r.type,item:i}:null}var Je=2e3,V=0;if(typeof document<`u`){let e=()=>{V++};document.addEventListener(`session-cleared`,e),document.addEventListener(`session-reauth`,e)}var Ye=class{constructor(t=e){this.sessionAccount=t,this.saved=F(null),this.draft=F(null),this.saveState=`idle`,this.held={taunt:null},this.values=new Map,this.flares=[],this.storedBackground=null,this.catalogue=null,this.seededFrom=null,this.savedTimer=null,this.droppedTo=null,this.sending=null,this.inFlight=null,this.queued=null,this.pending=new Map,this.landed=new Map,this.generation=0,this.seen=new WeakSet,this.awaitingProfile=!1,this.listeners=new Set}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(let e of this.listeners)e()}seed(e){if(e===this.seededFrom||e!==null&&this.sessionAccount()===null)return;if(e!==null&&e.player.publicId!==this.sessionAccount()){this.seededFrom!==null&&!this.holdsSessionAccount()&&this.clearToEmpty();return}if(e!==null){if(this.awaitingProfile&&this.seen.has(e))return;this.seen.add(e),this.awaitingProfile=!1}let t=e?.player.publicId??null,n=t!==null&&t===(this.seededFrom?.player.publicId??null);n||this.resetAccount(),this.seededFrom=e;let r=e?.player.card??null,i=this.changeCount()>0,a=this.saved;if(this.flares=e?.player.flares??[],this.saved=F(r),this.storedBackground=this.saved.background,this.saved.background=this.effectiveBackground(),this.held={taunt:r?.taunt??null},this.values=new Map((r?.trackers??[]).map(e=>[e.stat,e.value??null])),t!==null){let e=this.landed.get(t);e!==void 0&&L(this.saved,e.replaced,e.sent)&&this.landed.delete(t)}this.sending!==null||(i?n&&(this.draft=I(this.saved,a,this.draft)):this.draft=z(this.saved)),this.emit()}useCatalogue(e){if(e===this.catalogue||(this.catalogue=e,this.seededFrom===null))return;let t=this.saved.background,n=this.effectiveBackground();n!==t&&(this.saved.background=n,this.draft.background===t&&(this.draft.background=n),this.emit())}effectiveBackground(){let e=this.catalogue,t=e===null?()=>!0:t=>e.cardBackgrounds?.[t]!==void 0;return m(this.storedBackground,this.flares,t)??null}dropAccount(){this.resetAccount(),this.awaitingProfile=!0,this.emit()}holdsSessionAccount(){let e=this.seededFrom?.player.publicId;return e!==void 0&&e===this.sessionAccount()}clearToEmpty(){this.resetAccount(),this.saved=F(null),this.draft=F(null),this.held={taunt:null},this.values=new Map,this.flares=[],this.storedBackground=null,this.emit()}resetAccount(){this.generation++,this.inFlight=null,this.queued=null,this.clearSavedTimer(),this.seededFrom=null,this.draft=z(this.saved),this.droppedTo=null,this.sending=null,this.saveState=`idle`,this.emit()}isSeededWith(e){return e!==!1&&e!==null&&e===this.seededFrom}changes(){return B(this.saved,this.draft)}changeCount(){return this.changes().length}owns(e){return e.startsWith(`cardTracker:`)&&we(e.slice(12))?!0:this.flares.includes(e)}unownedInChanges(){let e=new Set,t=[];for(let n of this.changes()){if(n.to===null)continue;let r=Ke(n.slot,n.to);this.owns(r)||e.has(r)||(e.add(r),t.push({slot:n.slot,name:n.to,flare:r}))}return t}pick(e,t){this.draft=Be(this.draft,e,t),this.afterEdit()}move(e,t,n){this.draft=We(this.draft,e,t,n),this.afterEdit()}discard(){this.sending===null?(this.draft=z(this.saved),this.dropQueued()):this.dropToSending(this.sending),this.afterEdit()}dropQueued(){this.queued!==null&&(this.queued=null,this.inFlight=null,this.saveState=`idle`)}dropToSending(e){this.draft=z(e),this.droppedTo=z(e)}async whenSaved(){for(;this.inFlight!==null;)await this.inFlight}afterEdit(){(this.saveState===`failed`||this.saveState===`saved`)&&(this.clearSavedTimer(),this.saveState=`idle`),this.emit()}canSave(){return this.saveState!==`saving`&&this.eligible()}eligible(){return!this.awaitingProfile&&this.holdsSessionAccount()&&this.changeCount()>0&&this.unownedInChanges().length===0}captureOwner(){return{generation:this.generation,epoch:V,publicId:this.seededFrom.player.publicId,sub:_e()}}ownerNow(e){if(this.generation!==e.generation||V!==e.epoch||e.sub!==null&&ge(e.sub))return`gone`;let t=this.sessionAccount();return t===null?`unknown`:t===e.publicId?`ours`:`gone`}endQuietly(e){return this.generation===e.generation&&(this.sending=null,this.droppedTo=null,this.saveState=`idle`,this.emit()),!1}async save(){if(this.inFlight!==null)return await this.inFlight?this.changeCount()===0||this.save():!1;if(!this.canSave())return!1;let e=this.captureOwner(),t=this.pending.get(e.publicId)??null;if(t===null&&this.catchUp(e.publicId)&&!this.eligible())return this.emit(),this.changeCount()===0;let n=t===null?this.store(e):this.storeAfter(t,e);this.inFlight=n,this.pending.set(e.publicId,n);try{return await n}finally{this.inFlight===n&&(this.inFlight=null),this.pending.get(e.publicId)===n&&this.pending.delete(e.publicId)}}async storeAfter(e,t){let n=Symbol(`queued save`);if(this.queued=n,this.saveState=`saving`,this.emit(),await e.catch(()=>void 0),this.queued!==n)return!1;this.queued=null;let r=this.ownerNow(t);return r===`gone`?this.endQuietly(t):(this.catchUp(t.publicId),r===`ours`&&!this.eligible()?(this.endQuietly(t),this.changeCount()===0):this.store(t))}catchUp(e){let t=this.landed.get(e);if(t===void 0||(this.landed.delete(e),L(this.saved,t.replaced,t.sent)))return!1;let n=this.saved;return this.saved=z(t.stored),this.storedBackground=this.saved.background,this.draft=I(this.saved,n,this.draft),!0}async store(e){let t=z(this.draft);this.sending=t,this.clearSavedTimer(),this.saveState=`saving`,this.emit();let n=Ge(t,this.held),r=this.seededFrom,i=z(this.saved),a=await Ie(n,()=>this.ownerNow(e)===`ours`);if(this.ownerNow(e)===`gone`)return a.ok&&this.landed.set(e.publicId,{replaced:i,sent:t,stored:ze(a.loadout,n)}),this.endQuietly(e);if(this.sending=null,!a.ok){let e=this.droppedTo;return this.droppedTo=null,e===null?this.draft=I(this.saved,i,this.draft):this.draft=He(this.saved,e,this.draft),this.saveState=e===null?`failed`:`idle`,this.emit(),!1}let o=this.seededFrom!==r&&this.seededFrom!==null&&L(this.saved,i,t)?z(this.saved):ze(a.loadout,n);return this.droppedTo=null,this.draft=B(t,this.draft).length===0?z(o):I(o,t,this.draft),this.saved=o,this.storedBackground=this.saved.background,B(this.saved,this.draft).length>0?(this.saveState=`idle`,this.emit(),!0):(this.saveState=`saved`,this.savedTimer=setTimeout(()=>{this.savedTimer=null,this.saveState===`saved`&&(this.saveState=`idle`),this.emit()},Je),this.emit(),!0)}clearSavedTimer(){this.savedTimer!==null&&clearTimeout(this.savedTimer),this.savedTimer=null}settle(){this.clearSavedTimer(),this.sending===null?(this.draft=z(this.saved),this.dropQueued(),this.saveState=`idle`):this.dropToSending(this.sending),this.emit()}};function H(e,t,n){if(n===null)return S(t.kind===`background`?`inventory_card.background_none`:t.kind===`title`?`inventory_card.title_none`:`inventory_card.empty_slot`);let r=qe(e,t,n);return r===null?t.kind===`title`?S(`inventory_card.title_none`):t.kind===`tracker`?S(`player_card.tracker_${n}`):n:b(r.type,r.item)}function Xe(e){return A(e)?S(`inventory_card.${e.kind}`):S(`inventory_card.slot_${e.kind}`,{slot:e.index+1})}function Ze(e,t){return S(`inventory_card.change_line`,{slot:Xe(t.slot),from:H(e,t.slot,t.from),to:H(e,t.slot,t.to)})}var U=class extends _{constructor(...e){super(...e),this.count=0,this.lines=[],this.canSave=!0,this.buyFirst=!1,this.saving=!1,this.returnFocusTo=null,this.onKeyDown=e=>{if(e.key===`Tab`){let t=this.buttons();if(t.length===0){e.preventDefault();return}let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):!e.shiftKey&&(i===r||!a)&&(e.preventDefault(),n.focus());return}e.key===`Escape`&&(e.stopPropagation(),e.preventDefault(),this.onChoose?.(`keep`))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null,window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.querySelector(`[data-card-guard] button:not([disabled])`)?.focus()}buttons(){return[...this.querySelectorAll(`[data-card-guard] button:not([disabled])`)]}render(){return h`<div
      class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 p-4"
    >
      <div
        data-card-guard
        data-count=${this.count}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="card-guard-title"
        aria-describedby="card-guard-lines"
        class="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900 p-5 text-white shadow-2xl"
      >
        <h2 id="card-guard-title" class="text-lg font-bold">
          ${S(`inventory_card.guard_title`,{count:this.count})}
        </h2>
        <div id="card-guard-lines" class="flex flex-col gap-1">
          ${this.lines.map(e=>h`<p data-card-guard-line class="text-sm text-white/70">
                ${e}
              </p>`)}
          ${this.buyFirst?h`<p
                  data-card-guard-buy-first
                  class="text-sm text-amber-200"
                >
                  ${S(`inventory_card.guard_buy_first`)}
                </p>`:n}
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            data-card-guard-save
            ?disabled=${!this.canSave||this.saving}
            class="min-h-11 flex-1 rounded-lg bg-sky-600 px-4 text-sm font-bold text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
            @click=${()=>this.onChoose?.(`save`)}
          >
            ${S(this.saving?`inventory_card.saving`:`inventory_card.guard_save`)}
          </button>
          <button
            type="button"
            data-card-guard-discard
            ?disabled=${this.saving}
            class="min-h-11 flex-1 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold text-white hover:bg-white/10 disabled:opacity-40"
            @click=${()=>this.onChoose?.(`discard`)}
          >
            ${S(`inventory_card.discard`)}
          </button>
          <button
            type="button"
            data-card-guard-keep
            ?disabled=${this.saving}
            class="min-h-11 flex-1 rounded-lg px-4 text-sm font-bold text-white/80 hover:text-white disabled:opacity-40"
            @click=${()=>this.onChoose?.(`keep`)}
          >
            ${S(`inventory_card.guard_keep`)}
          </button>
        </div>
      </div>
    </div>`}};o([d({type:Number})],U.prototype,`count`,void 0),o([d({attribute:!1})],U.prototype,`lines`,void 0),o([d({type:Boolean})],U.prototype,`canSave`,void 0),o([d({type:Boolean})],U.prototype,`buyFirst`,void 0),o([d({type:Boolean})],U.prototype,`saving`,void 0),o([d({attribute:!1})],U.prototype,`onChoose`,void 0),U=o([c(`card-unsaved-dialog`)],U);function Qe(e,t,n=!1){return{type:e,cosmetic:t,colorPalette:null,relationship:n?`owned`:`purchasable`,key:`${e}:${t.name}`}}function $e(e){return{...e,leavesGame:!1}}var et={kind:`inventory`,subTab:`card`},tt=()=>window.showPage?.(`page-account`),W=new Map;async function nt(t,n,r=tt){let i=await u(t,n);return i.ok&&rt(i)&&(i=await u(t,n)),i.ok&&rt(i)?(W.delete(t.key),x(S(`inventory_card.server_unreachable`)),{ok:!1}):i.ok?(W.set(t.key,i.publicId??e()),i):(i.reason===`signed_out`?r():i.reason===`unreachable`&&x(S(`inventory_card.server_unreachable`)),i.info?{ok:!1,info:$e(i.info)}:i)}function rt(t){let n=e();return n!==null&&t.publicId!==void 0&&t.publicId!==n}async function it(t,n,r=tt,i){let a=W.has(t.key)?W.get(t.key):e();W.delete(t.key);let o=await se(t,n,et,void 0,a,i);switch(o.kind){case`owned`:o.notice&&await x(o.notice);return;case`insufficient`:return $e(o.info);case`signed_out`:r();return;case`unconfirmed`:await x(S(`inventory_card.purchase_unconfirmed`));return;case`failed`:await x(S(`inventory_card.purchase_failed`));return;case`unreachable`:await x(S(`inventory_card.server_unreachable`));return;case`handled`:return;default:return o}}function at(e){return A(e)?e.kind:`${e.kind}:${e.index}`}var G=class extends _{constructor(...e){super(...e),this.editor=null,this.userMe=null,this.cosmetics=null,this.priceEpoch=0,this.openSlot=null,this.showing=`changes`,this.filter=`owned`,this.hovered=null,this.unlockNote=null,this.previewing=null,this.dragFrom=null,this.unsubscribe=null,this.subscribedTo=null,this.onKeyDown=e=>{if(e.key!==`Escape`)return;let t=this.querySelectorAll(`confirm-dialog`);t.length!==0&&(e.stopPropagation(),e.preventDefault(),t[t.length-1].dispatchEvent(new CustomEvent(`cancel`)))},this.signIn=()=>{this.dispatchEvent(new CustomEvent(`sign-in`,{bubbles:!0,composed:!0}))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=null,this.subscribedTo=null}willUpdate(){if(!this.isConnected)return;let e=this.editor;e!==this.subscribedTo&&(this.unsubscribe?.(),this.subscribedTo=e,this.unsubscribe=e?.subscribe(()=>this.requestUpdate())??null),e?.useCatalogue(this.cosmetics),e?.seed(this.userMe)}itemName(e,t){return H(this.cosmetics,e,t)}slotLabel(e){return Xe(e)}view(e){let t=this.userMe,n=t?.player.progress,r=this.editor?.values??new Map;return w({username:t?.player.username??t?.player.publicId??``,clanTag:null,badge:n?{level:n.level,prestige:n.prestige,legend:n.legend}:null,card:{background:e.background??void 0,title:e.title??void 0,trackers:e.rows.tracker.filter(e=>e!==null).map(e=>{let t=r.get(e);return{stat:e,value:t===null?void 0:t??NaN}})}},this.cosmetics)}toggleSlot(e){this.openSlot=this.openSlot!==null&&P(this.openSlot,e)?null:e,this.hovered=null,this.unlockNote=null,this.filter=`owned`}onPick(e,t){let n=this.editor,r=t.resolved.cosmetic?.name;if(!(!n||r===void 0)){if(t.state===`earned`){this.unlockNote=S(`inventory_card.unlock_note`,{name:this.itemName(e,r),unlock:Fe(t.resolved)??``});return}this.unlockNote=null,this.hovered=null,n.pick(e,r),this.showing=`changes`}}openStore(e){this.dispatchEvent(new CustomEvent(`open-store`,{detail:e===void 0?{}:{item:e},bubbles:!0,composed:!0}))}singleSwatch(e,t){if(e===`title`){let e=t===null?void 0:this.cosmetics?.cardTitles?.[t];return h`<span
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-black/40 text-lg font-black"
        style=${e?`color: ${e.accent??`#fbbf24`}`:``}
        aria-hidden="true"
        >${e?e.text.slice(0,1):``}</span
      >`}let n=t===null?void 0:this.cosmetics?.cardBackgrounds?.[t]?.url;return h`<span
      class="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-black/40 bg-cover bg-center"
      style=${n?`background-image:url("${n}")`:``}
    ></span>`}titleRowShown(){let e=this.editor;return e.saved.title!==null||e.draft.title!==null?!0:Object.values(this.cosmetics?.cardTitles??{}).some(e=>E(this.resolve(`cardTitle`,e),!1)!==null)}renderSingleRow(e){let t=this.editor,r={kind:e},i=t.draft[e],a=i!==t.saved[e],o=this.openSlot?.kind===e;return h`<button
      type="button"
      data-card-slot=${e}
      aria-expanded=${o?`true`:`false`}
      class="flex min-h-14 w-full items-center gap-3 rounded-xl border p-2 text-left transition-colors ${a?`border-dashed border-white`:`border-white/10`} ${o?`bg-blue-500/15`:`bg-white/5 hover:bg-white/10`}"
      @click=${()=>this.toggleSlot(r)}
    >
      ${this.singleSwatch(e,i)}
      <span class="flex min-w-0 flex-1 flex-col">
        <span
          class="text-[11px] font-black uppercase tracking-wider text-white/60"
          >${this.slotLabel(r)}</span
        >
        <span class="truncate text-sm font-bold text-white"
          >${this.itemName(r,i)}</span
        >
        ${a?h`<span class="text-[11px] text-white/60"
                >${S(`inventory_card.was`,{name:this.itemName(r,t.saved[e])})}</span
              >`:n}
      </span>
      <span aria-hidden="true" class="text-white/50">›</span>
    </button>`}renderRow(e,t){let r=this.editor,i={kind:e,index:t},a=r.draft.rows[e],o=a[t]??null,s=r.saved.rows[e][t]??null,c=o!==s,l=this.openSlot!==null&&P(this.openSlot,i),u=this.itemName(i,o),d=`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg font-bold text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 md:h-9 md:w-9`,f=h`<button
      type="button"
      data-card-row-up
      ?disabled=${t===0}
      aria-label=${S(`inventory_card.move_up`,{name:u})}
      class=${d}
      @click=${()=>r.move(e,t,t-1)}
    >
      <span aria-hidden="true">↑</span>
    </button>`,p=h`<button
      type="button"
      data-card-row-down
      ?disabled=${t===a.length-1}
      aria-label=${S(`inventory_card.move_down`,{name:u})}
      class=${d}
      @click=${()=>r.move(e,t,t+1)}
    >
      <span aria-hidden="true">↓</span>
    </button>`;return h`<li
      data-card-slot-row=${at(i)}
      draggable="true"
      class="flex items-center gap-2 rounded-xl border p-1.5 ${c?`border-dashed border-white`:`border-white/10`} ${l?`bg-blue-500/15`:`bg-white/5`}"
      @dragstart=${n=>{this.dragFrom={kind:e,index:t},n.dataTransfer?.setData(`text/plain`,String(t))}}
      @dragover=${t=>{this.dragFrom?.kind===e&&t.preventDefault()}}
      @drop=${n=>{n.preventDefault();let i=this.dragFrom;this.dragFrom=null,i?.kind===e&&r.move(e,i.index,t)}}
      @dragend=${()=>this.dragFrom=null}
    >
      <span
        data-card-row-grip
        aria-hidden="true"
        title=${S(`inventory_card.drag`)}
        class="cursor-grab select-none px-1 text-white/40"
        >⋮⋮</span
      >
      <button
        type="button"
        data-card-row-open
        aria-expanded=${l?`true`:`false`}
        class="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-lg px-1 text-left"
        @click=${()=>this.toggleSlot(i)}
      >
        <span
          class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white"
          >${t+1}</span
        >
        <span class="flex min-w-0 flex-col">
          <span
            class="truncate text-sm font-bold ${o===null?`text-white/50`:`text-white`}"
            >${u}</span
          >
          ${c?h`<span class="text-[11px] leading-tight text-white/60"
                  >${S(`inventory_card.was`,{name:this.itemName(i,s)})}</span
                >`:n}
        </span>
      </button>
      ${f} ${p}
    </li>`}renderRows(e){let t=O[e];return h`<section
      data-card-rows=${e}
      class="flex flex-col gap-2 rounded-xl border border-white/10 bg-black/20 p-2"
    >
      <h3
        class="flex items-baseline justify-between px-1 text-[11px] font-black uppercase tracking-wider text-white/60"
      >
        <span>${S(`inventory_card.rows_${e}`)}</span>
        <span class="font-semibold normal-case tracking-normal text-white/40"
          >${S(`inventory_card.rows_order`)}</span
        >
      </h3>
      <ol class="flex flex-col gap-2">
        ${Array.from({length:t.rows},(t,n)=>this.renderRow(e,n))}
      </ol>
    </section>`}renderPreview(){let e=this.editor,t=e.changeCount()>0,n=t?this.showing:`saved`,r=(e,r)=>h`<button
        type="button"
        data-card-view=${e}
        aria-pressed=${n===e?`true`:`false`}
        ?disabled=${!t&&e===`changes`}
        class="min-h-11 rounded-md px-3 text-xs font-bold transition-colors disabled:opacity-40 md:min-h-8 ${n===e?`bg-white/15 text-white`:`text-white/60 hover:text-white`}"
        @click=${()=>this.showing=e}
      >
        ${r}
      </button>`;return h`<div class="flex min-w-0 flex-col gap-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label=${S(`inventory_card.view_label`)}
          class="flex rounded-lg border border-white/10 bg-black/30 p-0.5"
        >
          ${r(`saved`,S(`inventory_card.view_saved`))}
          ${r(`changes`,S(`inventory_card.view_changes`))}
        </div>
        <span class="text-xs text-white/50"
          >${S(`inventory_card.caption`)}</span
        >
      </div>
      <div data-card-preview data-showing=${n} class="min-w-0">
        <player-card
          size="account"
          animated
          .view=${this.view(n===`saved`?e.saved:e.draft)}
        ></player-card>
      </div>
    </div>`}resolve(e,t){let n=`${e}:${t.name}`;return{type:e,cosmetic:t,colorPalette:null,relationship:this.editor?.owns(n)?`owned`:`purchasable`,key:n}}pickerEntries(e){let t=this.editor,n=this.cosmetics?.[A(e)?M[e.kind]:O[e.kind].section]??{},r=A(e)?j[e.kind]:O[e.kind].type,i=[],a=[];if(r===`cardTracker`&&this.matchesFilter(`owned`))for(let i of ne){let o=n[i]??{name:i,stat:i,rarity:`common`,product:null};a.push(this.entryFor(e,this.resolve(r,o),`owned`,t))}for(let a of Object.values(n)){if(r===`cardTracker`&&we(a.name)||r===`cardTracker`&&a.stat!==a.name)continue;let n=this.resolve(r,a),o=E(n,!1);o===null||!this.matchesFilter(o)||i.push(this.entryFor(e,n,o,t))}return[...a,...i.sort(D)]}entryFor(e,t,n,r){let i=t.cosmetic.name;if(A(e))return r.draft[e.kind]===i?{resolved:t,state:r.saved[e.kind]===i?`equipped`:`unsaved`,note:null}:{resolved:t,state:n,note:null};let a=r.draft.rows[e.kind].indexOf(i);if(a===-1)return{resolved:t,state:n,note:null};let o=r.saved.rows[e.kind][a]!==i;return{resolved:t,state:o?`unsaved`:`equipped`,note:S(o?`inventory_card.not_saved_slot`:`inventory_card.in_slot`,{slot:a+1})}}matchesFilter(e){switch(this.filter){case`owned`:return e===`owned`;case`notOwned`:return e===`forSale`||e===`earned`;case`all`:return!0}}renderFilters(){return h`<div
      role="group"
      aria-label=${S(`inventory.filter_label`)}
      class="flex rounded-lg border border-white/10 bg-black/30 p-0.5"
    >
      ${[[`owned`,`inventory.filter_owned`],[`all`,`inventory.filter_all`],[`notOwned`,`inventory.filter_not_owned`]].map(([e,t])=>h`<button
            type="button"
            data-card-filter=${e}
            aria-pressed=${this.filter===e?`true`:`false`}
            class="min-h-11 rounded-md px-3 text-xs font-bold transition-colors md:min-h-8 ${this.filter===e?`bg-blue-600/80 text-white`:`text-white/70 hover:text-white`}"
            @click=${()=>this.filter=e}
          >
            ${S(t)}
          </button>`)}
    </div>`}artwork(e,t){if(A(e))return h`<player-card
        size="thumb"
        .view=${w({username:``,clanTag:null,badge:null,card:{[e.kind]:t.name,trackers:[]}},this.cosmetics)}
      ></player-card>`;let n=this.editor?.values.get(t.name);return h`<span class="flex flex-col items-center justify-center">
      <span class="text-xl font-black tabular-nums text-white"
        >${n==null?`—`:ke(t.name,n,!1)}</span
      >
      <span class="text-[11px] font-bold uppercase tracking-wider text-white/60"
        >${this.itemName(e,t.name)}</span
      >
    </span>`}hint(e){let t=this.editor;if(!A(e)&&this.hovered!==null){let n=Ve(t.draft,e,this.hovered);if(n!==null)return n.displaced===null?S(`inventory_card.swap_hint_single`,{a:this.itemName(e,n.moved),to:n.to+1}):S(`inventory_card.swap_hint`,{a:this.itemName(e,n.moved),to:n.to+1,b:this.itemName(e,n.displaced),from:n.from+1})}return A(e)?``:S(`inventory_card.swap_note`)}renderStoreTile(e){return h`<button
      type="button"
      data-card-store-tile
      class="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/20 p-4 text-center text-sm font-bold text-sky-300 hover:border-white/40 hover:bg-white/5"
      @click=${()=>this.openStore()}
    >
      <span>${S(`inventory_card.store_tile_${e.kind}`)}</span>
      <span aria-hidden="true">→</span>
    </button>`}renderPicker(){let e=this.openSlot;if(e===null||this.editor===null)return n;let t=this.pickerEntries(e),r=A(e)?S(`inventory_card.pick_${e.kind}`):S(`inventory_card.pick_${e.kind}`,{slot:e.index+1}),i=A(e)?this.editor.draft[e.kind]:this.editor.draft.rows[e.kind][e.index]??null;return h`<section
      data-card-picker=${at(e)}
      aria-label=${r}
      class="flex flex-col gap-3 border-t border-white/10 pt-4 max-md:max-h-[45vh] max-md:overflow-y-auto max-md:rounded-t-2xl max-md:border max-md:bg-slate-900 max-md:px-3 max-md:pb-3 max-md:shadow-2xl"
    >
      <div class="flex flex-wrap items-center gap-2">
        <h3 class="text-sm font-black uppercase tracking-wider text-white">
          ${r}
        </h3>
        <button
          type="button"
          data-card-picker-done
          class="ml-auto min-h-11 rounded-lg border border-white/15 bg-white/10 px-4 text-sm font-bold text-white hover:bg-white/15 md:hidden"
          @click=${()=>this.openSlot=null}
        >
          ${S(`inventory_card.done`)}
        </button>
        <p
          data-card-swap-hint
          aria-live="polite"
          class="min-w-0 flex-1 text-xs text-white/60"
        >
          ${this.hint(e)}
        </p>
        ${this.renderFilters()}
        ${e.kind===`background`?n:h`<button
                type="button"
                data-card-clear-slot
                ?disabled=${i===null}
                class="min-h-11 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-bold text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 md:min-h-8"
                @click=${()=>this.editor?.pick(e,null)}
              >
                ${S(e.kind===`title`?`inventory_card.title_none`:`inventory_card.leave_empty`)}
              </button>`}
      </div>
      ${this.unlockNote===null?n:h`<p
              data-card-unlock-note
              role="status"
              class="rounded-lg border border-dashed border-white/30 px-3 py-2 text-sm text-white/80"
            >
              ${this.unlockNote}
            </p>`}
      ${t.length===0?h`<p data-card-picker-empty class="text-sm text-white/60">
              ${S(`inventory_card.none_${this.filter}`)}
              ${this.filter===`owned`?h`<button
                      type="button"
                      data-card-show-all
                      class="ml-2 font-bold text-sky-300 hover:underline"
                      @click=${()=>this.filter=`all`}
                    >
                      ${S(`inventory_card.show_all`)}
                    </button>`:n}
            </p>`:n}
      <div
        data-card-grid
        class="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))]"
      >
        ${t.map(t=>h`<div
              data-card-pick=${t.resolved.key}
              @mouseenter=${()=>this.hovered=t.resolved.cosmetic?.name??null}
              @mouseleave=${()=>this.hovered=null}
              @focusin=${()=>this.hovered=t.resolved.cosmetic?.name??null}
              @focusout=${()=>this.hovered=null}
            >
              <inventory-item-tile
                .priceEpoch=${this.priceEpoch}
                .resolved=${t.resolved}
                .state=${t.state}
                .note=${t.note}
                .artwork=${this.artwork(e,t.resolved.cosmetic)}
                .onActivate=${()=>this.onPick(e,t)}
                .onPreview=${()=>{this.previewing={slot:e,type:t.resolved.type,item:t.resolved.cosmetic}}}
              ></inventory-item-tile>
            </div>`)}
        ${this.renderStoreTile(e)}
      </div>
    </section>`}renderBuy(e,t){let n=Qe(e,t),r=t;return h`<purchase-button
      .priceHard=${t.priceHard??null}
      .priceSoft=${t.priceSoft??null}
      .listPriceHard=${t.listPriceHard??null}
      .listPriceSoft=${t.listPriceSoft??null}
      .promotion=${r.promotion??null}
      .rarity=${String(t.rarity)}
      .itemName=${b(e,t)}
      .busyKey=${n.key}
      .preflight=${e=>nt(n,e,this.signIn)}
      .onPurchaseHard=${e=>it(n,`hard`,this.signIn,e)}
      .onPurchaseSoft=${e=>it(n,`soft`,this.signIn,e)}
    ></purchase-button>`}sampleBackground(){let e=Object.values(this.cosmetics?.cardBackgrounds??{}),t=this.userMe?.player.flares??[];return e.find(e=>t.includes(`cardBackground:${e.name}`))?.name??e.find(e=>(e.priceHard??0)>0||(e.priceSoft??0)>0)?.name??null}renderGetCard(){let e=Object.values(this.cosmetics?.playerCards??{})[0],t=e=>h`<li data-card-included=${e} class="flex gap-3">
        <span aria-hidden="true" class="font-bold text-sky-300">✓</span>
        <span class="flex flex-col">
          <span class="text-sm font-bold text-white"
            >${S(`inventory_card.included_${e}`)}</span
          >
          <span class="text-xs text-white/60"
            >${S(e===`trackers`?`inventory_card.included_trackers_free_note`:`inventory_card.included_background_note`)}</span
          >
        </span>
      </li>`;return h`<section
      data-card-get-card
      class="mx-auto flex w-full max-w-2xl flex-col items-center gap-5 py-4 text-center"
    >
      <div class="flex flex-col gap-1">
        <h2 class="text-xl font-black uppercase tracking-wider text-white">
          ${S(`inventory_card.get_background_title`)}
        </h2>
        <p class="text-sm text-white/60">
          ${S(`inventory_card.get_background_subtitle`)}
        </p>
      </div>
      <div class="flex w-full flex-col items-center gap-1">
        <player-card
          size="account"
          class="block w-full"
          .view=${this.view({background:this.sampleBackground(),title:null,rows:{tracker:[]}})}
        ></player-card>
        <span
          class="text-[11px] font-black uppercase tracking-wider text-white/50"
          >${S(`inventory_card.get_sample`)}</span
        >
      </div>
      <ul class="flex flex-col gap-3 self-stretch text-left sm:self-center">
        ${t(`background`)} ${t(`trackers`)}
      </ul>
      ${e===void 0?h`<button
              type="button"
              data-card-see-store
              class="min-h-11 rounded-lg bg-sky-500 px-5 text-sm font-bold text-white hover:bg-sky-400"
              @click=${()=>this.openStore()}
            >
              ${S(`inventory_card.see_backgrounds`)}
              <span aria-hidden="true">→</span>
            </button>`:h`<div data-card-get-buy class="w-full max-w-sm">
                ${this.renderBuy(`playerCard`,e)}
              </div>
              <button
                type="button"
                data-card-see-store
                class="min-h-11 text-sm font-bold text-sky-300 hover:underline"
                @click=${()=>this.openStore(`playerCard:${e.name}`)}
              >
                ${S(`inventory_card.see_in_store`)}
                <span aria-hidden="true">→</span>
              </button>`}
    </section>`}render(){return this.editor===null||this.userMe===null?n:le(this.userMe.player.flares??[])?h`<div
      data-card-tab
      class="flex flex-col gap-4 ${this.editor.changeCount()>0||this.editor.saveState!==`idle`||this.openSlot!==null?`max-md:pb-28`:``}"
    >
      <div class="@container grid gap-4">
        <div
          class="grid min-w-0 gap-4 @3xl:grid-cols-[17rem_minmax(0,1fr)] @3xl:items-start"
        >
          <div class="order-2 flex min-w-0 flex-col gap-3 @3xl:order-1">
            ${this.renderSingleRow(`background`)}
            ${k.map(e=>this.renderRows(e))}
            ${this.titleRowShown()?this.renderSingleRow(`title`):n}
          </div>
          <div class="order-1 min-w-0 @3xl:order-2">
            ${this.renderPreview()}
          </div>
        </div>
      </div>
      <div
        data-card-sheet
        class="flex flex-col gap-4 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:gap-0 md:contents"
      >
        ${this.renderPicker()} ${this.renderSaveBar()}
      </div>
      ${this.renderLargePreview()}
    </div>`:this.renderGetCard()}renderLargePreview(){let e=this.previewing;return e===null||this.editor===null?n:h`<card-item-preview
      .entry=${{type:e.type,item:e.item}}
      .view=${this.view(Be(this.editor.draft,e.slot,e.item.name))}
      .onClose=${()=>this.previewing=null}
    ></card-item-preview>`}save(){this.editor?.save()}renderSaveButton(){let e=this.editor,t=e.saveState,r=t===`saving`?`inventory_card.saving`:t===`saved`?`inventory_card.saved`:t===`failed`?`inventory_card.save_retry`:`inventory_card.save_card`,i=t===`failed`?`border border-rose-400/60 bg-rose-950 text-rose-100 hover:bg-rose-900`:t===`saved`?`border border-white/15 bg-slate-800 text-white`:`bg-sky-600 text-white hover:bg-sky-500`;return h`<button
      type="button"
      data-card-save
      data-save-state=${t}
      ?disabled=${t===`saving`||t!==`saved`&&!e.canSave()}
      class="flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50 ${i}"
      @click=${()=>{t!==`saved`&&this.save()}}
    >
      ${t===`saving`?h`<span
              aria-hidden="true"
              class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
            ></span>`:t===`saved`?h`<span aria-hidden="true">✓</span>`:n}
      ${S(r)}
    </button>`}renderSaveBar(){let e=this.editor,t=e.changes();return t.length===0&&e.saveState===`idle`?n:h`<div
      data-card-save-bar
      class="z-30 flex flex-wrap max-md:px-3 md:sticky md:bottom-0 md:-mx-3 items-center gap-3 border-t border-white/10 bg-slate-950 px-3 py-3"
    >
      ${this.renderToast()}
      <div
        class="flex min-w-0 flex-1 basis-auto md:basis-72 items-center gap-3"
      >
        ${t.length>0?h`<span
                data-card-change-count
                class="shrink-0 rounded-md border border-dashed border-white px-2 py-0.5 text-xs font-bold text-white"
                >${S(`inventory_card.changes_not_saved`,{count:t.length})}</span
              >`:n}
        <span
          data-card-changes-summary
          class="hidden min-w-0 truncate text-sm text-white/70 md:inline"
          >${t.map(e=>Ze(this.cosmetics,e)).join(` · `)}</span
        >
      </div>
      <div class="flex flex-wrap items-center justify-end gap-2 max-md:ml-auto">
        ${t.length>0?h`<button
                type="button"
                data-card-discard
                ?disabled=${e.saveState===`saving`}
                class="min-h-11 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold text-white hover:bg-white/10 disabled:opacity-50"
                @click=${()=>e.discard()}
              >
                ${S(`inventory_card.discard`)}
              </button>`:n}
        ${this.renderBuyInBar()} ${this.renderSaveButton()}
      </div>
    </div>`}renderBuyInBar(){return this.editor.unownedInChanges().flatMap(({slot:e,name:t,flare:n})=>{let r=qe(this.cosmetics,e,t);return r===null?[]:[h`<div
          data-card-buy=${n}
          role="group"
          aria-label=${S(`inventory_card.buy_item`,{name:b(r.type,r.item)})}
          class="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 py-1 pl-3 pr-1 max-md:w-full max-md:justify-between"
        >
          <span class="text-sm font-bold text-white"
            >${S(`inventory_card.buy_item`,{name:b(r.type,r.item)})}</span
          >
          <div
            class="w-56 [&_.purchase-btn-wrap]:mt-0 [&_.purchase-btn-wrap>div]:flex-row"
          >
            ${this.renderBuy(r.type,r.item)}
          </div>
        </div>`]})}renderToast(){return this.editor?.saveState===`failed`?h`<div
      data-card-save-toast
      role="alert"
      class="flex basis-full items-start gap-3 rounded-xl border border-rose-400/50 bg-rose-950 p-3 text-white md:ml-auto md:max-w-md"
    >
      <span
        aria-hidden="true"
        class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500 text-sm font-black"
        >!</span
      >
      <div class="flex min-w-0 flex-1 flex-col gap-0.5">
        <span class="text-sm font-bold"
          >${S(`inventory_card.save_failed_title`)}</span
        >
        <span class="text-xs text-white/80"
          >${S(`inventory_card.save_failed_body`)}</span
        >
      </div>
      <button
        type="button"
        data-card-toast-retry
        ?disabled=${!this.editor.canSave()}
        class="min-h-11 shrink-0 rounded-lg border border-white/20 bg-white/10 px-3 text-sm font-bold hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
        @click=${()=>this.save()}
      >
        ${S(`inventory_card.retry`)}
      </button>
    </div>`:n}};o([d({attribute:!1})],G.prototype,`editor`,void 0),o([d({attribute:!1})],G.prototype,`userMe`,void 0),o([d({attribute:!1})],G.prototype,`cosmetics`,void 0),o([d({type:Number})],G.prototype,`priceEpoch`,void 0),o([v()],G.prototype,`openSlot`,void 0),o([v()],G.prototype,`showing`,void 0),o([v()],G.prototype,`filter`,void 0),o([v()],G.prototype,`hovered`,void 0),o([v()],G.prototype,`unlockNote`,void 0),o([v()],G.prototype,`previewing`,void 0),G=o([c(`inventory-card-tab`)],G);var K=ve.flatMap(e=>e===`nukeExplosion`?[...t]:[e]),q=class extends _{constructor(...e){super(...e),this.rows=[],this.openSlot=null}createRenderRoot(){return this}renderChips(){return h`<div
      data-effect-chips
      class="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 md:hidden [scrollbar-width:none]"
    >
      ${this.rows.map(e=>{let t=e.slot===this.openSlot;return h`<button
          type="button"
          data-effect-chip=${e.slot}
          aria-pressed=${t?`true`:`false`}
          class="min-h-11 shrink-0 rounded-full border px-4 text-xs font-bold ${t?`border-blue-400 bg-blue-500/20 text-white`:`border-white/15 bg-white/5 text-white/75`}"
          @click=${()=>this.onToggle?.(e.slot)}
        >
          ${S(`inventory.effect_slot.${e.slot}`)}
        </button>`})}
    </div>`}renderRow(e){let t=e.slot===this.openSlot;return h`<li
      data-effect-row=${e.slot}
      class="border-b border-white/10 last:border-b-0 ${t?`bg-white/[0.03]`:``}"
    >
      <div class="flex min-h-14 items-center gap-3 px-3 py-2">
        <span
          data-effect-row-item
          class="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white"
        >
          <span
            data-effect-row-name
            class="w-full text-sm font-bold text-white lg:w-36 lg:shrink-0"
            >${S(`inventory.effect_slot.${e.slot}`)}</span
          >
          <span class="flex min-w-0 flex-1 items-center gap-2">
            <span
              class="flex h-9 w-12 shrink-0 items-center justify-center overflow-hidden rounded border border-white/15 bg-black/40"
              >${e.item?h`<cosmetic-preview
                      .resolved=${e.item}
                    ></cosmetic-preview>`:n}</span
            >
            <span class="flex min-w-0 flex-col">
              <span class="truncate font-semibold"
                >${e.item?T(e.item):S(`inventory.effect_default`)}</span
              >
              <span class="flex flex-wrap gap-x-2 text-xs text-white/50">
                ${e.item?h`<span
                        class="text-[11px] font-black uppercase tracking-wider"
                        >${je(e.item)}</span
                      >`:n}
                <span data-effect-row-owned
                  >${S(`inventory.owned_count`,{count:e.ownedCount})}</span
                >
              </span>
            </span>
          </span>
        </span>
        <button
          type="button"
          data-effect-row-change
          aria-expanded=${t?`true`:`false`}
          aria-label=${S(t?`inventory.effect_close_slot`:`inventory.effect_change_slot`,{slot:S(`inventory.effect_slot.${e.slot}`)})}
          class="min-h-11 min-w-24 rounded-lg border px-4 text-xs font-bold ${t?`border-blue-400/70 bg-blue-500/15 text-white`:`border-white/15 bg-white/5 text-white hover:bg-white/10`}"
          @click=${()=>this.onToggle?.(e.slot)}
        >
          ${S(t?`common.close`:`inventory.effect_change`)}
        </button>
      </div>
      ${t&&this.renderGrid?h`<div data-effect-row-grid class="px-3 pb-3">
              ${this.renderGrid(e.slot)}
            </div>`:n}
    </li>`}render(){return h`${this.renderChips()}
      <ul
        data-effect-list
        class="overflow-hidden rounded-xl border border-white/10"
      >
        ${this.rows.map(e=>this.renderRow(e))}
      </ul>`}};o([d({attribute:!1})],q.prototype,`rows`,void 0),o([d({type:String})],q.prototype,`openSlot`,void 0),o([d({attribute:!1})],q.prototype,`onToggle`,void 0),o([d({attribute:!1})],q.prototype,`renderGrid`,void 0),q=o([c(`inventory-effect-list`)],q);var J=class extends _{constructor(...e){super(...e),this.slots=[],this.effects=[],this.activeCategory=`skins`,this.loadout=null,this.cardThumbnail=null}createRenderRoot(){return this}renderSlot(e,t,r,i,a=n){let o=e===this.activeCategory;return h`<button
      type="button"
      data-your-look-slot=${e}
      aria-pressed=${o?`true`:`false`}
      class="flex min-h-14 w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors ${o?`border-blue-400/70 bg-blue-500/15`:`border-transparent hover:bg-white/5`}"
      @click=${()=>this.onSelect?.(e)}
    >
      <span
        class="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md bg-black/40 p-1"
        >${i}</span
      >
      <span class="flex min-w-0 flex-col">
        <span
          class="text-[11px] font-black uppercase tracking-wider text-white/50"
          >${t}</span
        >
        <span
          data-your-look-value=${e}
          class="text-sm font-bold leading-tight text-white"
          >${r}</span
        >
        ${a}
      </span>
    </button>`}renderEffects(){let e=this.effects.filter(e=>e.item!==null).length,t=this.effects.length-e,n=this.effects.find(e=>e.item!==null)?.item??null;return this.renderSlot(`effects`,S(`inventory.slot_effects`),S(`inventory.effects_summary`,{custom:e,defaults:t}),n?h`<cosmetic-preview .resolved=${n}></cosmetic-preview>`:h``,h`<span class="mt-1 flex flex-wrap gap-1" aria-hidden="true">
        ${this.effects.map(e=>e.item?h`<span
                data-your-look-effect-swatch="custom"
                class="h-5 w-5 overflow-hidden rounded border border-white/30 bg-black/40"
                ><cosmetic-preview .resolved=${e.item}></cosmetic-preview
              ></span>`:h`<span
                data-your-look-effect-swatch="default"
                class="h-5 w-5 rounded border border-white/15 bg-white/5 opacity-40"
              ></span>`)}
      </span>`)}render(){return h`<aside
      data-your-look
      aria-label=${S(`inventory.your_look`)}
      class="flex flex-col gap-1"
    >
      <h2
        class="px-1 pb-1 text-xs font-black uppercase tracking-wider text-white/60"
      >
        ${S(`inventory.your_look`)}
      </h2>
      ${this.slots.map(e=>this.renderSlot(e.category,e.label,e.item?T(e.item):S(`inventory.effect_default`),e.item?h`<cosmetic-preview .resolved=${e.item}></cosmetic-preview>`:h``))}
      ${this.renderEffects()}
      <div class="mt-3 border-t border-white/10 pt-3">${this.loadout}</div>
      <button
        type="button"
        data-your-look-card-link
        class="mt-3 flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm font-bold text-white/80 hover:bg-white/5 hover:text-white"
        @click=${()=>this.onOpenCard?.()}
      >
        <span
          aria-hidden="true"
          data-your-look-card-thumb
          class="h-6 w-12 shrink-0 rounded border border-white/20 bg-slate-700 bg-cover bg-center"
          style=${this.cardThumbnail?`background-image:url(${JSON.stringify(this.cardThumbnail)})`:n}
        ></span>
        <span class="flex-1 text-left"
          >${S(`inventory.player_card_link`)}</span
        >
        <span aria-hidden="true">→</span>
      </button>
    </aside>`}};o([d({attribute:!1})],J.prototype,`slots`,void 0),o([d({attribute:!1})],J.prototype,`effects`,void 0),o([d({type:String})],J.prototype,`activeCategory`,void 0),o([d({attribute:!1})],J.prototype,`loadout`,void 0),o([d({attribute:!1})],J.prototype,`onSelect`,void 0),o([d({attribute:!1})],J.prototype,`onOpenCard`,void 0),o([d({type:String})],J.prototype,`cardThumbnail`,void 0),J=o([c(`inventory-your-look`)],J);var Y=class extends _{constructor(...e){super(...e),this.entries=[],this.activeCategory=`skins`}createRenderRoot(){return this}renderPreviews(e){let t=e.category===`effects`?e.items.slice(0,3):e.items.slice(0,1),r=e.items.length-t.length;return h`<div
      data-loadout-previews
      class="flex h-10 items-center justify-center ${e.category===`effects`?`-space-x-3`:``}"
    >
      ${t.map((t,r)=>h`<div
            data-loadout-preview
            class="h-10 w-10 overflow-hidden rounded-lg border border-white/20 bg-black/30 p-1 ${e.category===`effects`?`relative`:``}"
            style=${e.category===`effects`?`z-index:${3-r}`:n}
          >
            <cosmetic-preview .resolved=${t}></cosmetic-preview>
          </div>`)}
      ${r>0?h`<span
              data-loadout-more
              class="relative z-10 flex h-7 min-w-7 items-center justify-center rounded-full border border-white/20 bg-slate-800 px-1 text-xs font-black text-white"
              >+${r}</span
            >`:n}
    </div>`}render(){return h`<section
      data-inventory-loadout
      aria-label=${S(`inventory.loadout`)}
    >
      <h2 class="sr-only">${S(`inventory.loadout`)}</h2>
      <div class="overflow-x-auto overflow-y-visible px-3 py-2">
        <div class="mx-auto flex w-max min-w-max gap-3">
          ${this.entries.map(e=>{let t=e.category===this.activeCategory,n=e.category===`effects`?S(`inventory.showing_effects`,{count:e.items.length}):e.summary;return h`<button
              type="button"
              data-loadout-category=${e.category}
              aria-pressed=${t?`true`:`false`}
              aria-label=${S(`inventory.loadout_category_label`,{category:e.label,summary:n})}
              class="flex min-h-24 min-w-36 flex-col items-center justify-center gap-1 rounded-xl border p-3 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${t?`border-blue-400 bg-blue-500/20 text-white`:`border-white/10 bg-white/5 text-white/75 hover:bg-white/10`}"
              @click=${()=>this.onCategorySelect?.(e.category)}
            >
              ${this.renderPreviews(e)}
              <span class="text-sm font-bold">${e.label}</span>
              <span class="text-xs text-white/60">${e.summary}</span>
            </button>`})}
        </div>
      </div>
    </section>`}};o([d({attribute:!1})],Y.prototype,`entries`,void 0),o([d({type:String})],Y.prototype,`activeCategory`,void 0),o([d({attribute:!1})],Y.prototype,`onCategorySelect`,void 0),Y=o([c(`inventory-loadout-bar`)],Y);var X=class extends _{constructor(...e){super(...e),this.names=[],this.active=``,this.edited=!1,this.canAdd=!0,this.canUnequip=!0}createRenderRoot(){return this}updated(){let e=this.querySelector(`[data-loadout-select]`);e!==null&&(e.value=this.names.includes(this.active)?this.active:``)}label(e){return S(`inventory.loadout_slot`,{name:e})}render(){let e=this.names.includes(this.active)?this.active:``;return h`<section
      data-inventory-loadout-menu
      aria-label=${S(`inventory.loadout_presets`)}
      class="flex flex-col gap-2"
    >
      <div class="flex items-center gap-2">
        <select
          data-loadout-select
          aria-label=${S(`inventory.loadout_presets`)}
          class="min-h-11 min-w-0 flex-1 rounded-lg border border-white/15 bg-black/40 px-3 text-sm font-bold text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          @change=${e=>{let t=e.target.value;t!==``&&this.onSelect?.(t)}}
        >
          ${e===``?h`<option value="" selected disabled>
                  ${S(this.names.length===0?`inventory.loadout_none_saved`:`inventory.loadout_none_active`)}
                </option>`:n}
          ${this.names.map(t=>h`<option
                data-loadout-slot=${t}
                value=${t}
                ?selected=${t===e}
              >
                ${this.label(t)}
              </option>`)}
        </select>
        ${e!==``&&this.edited?h`<button
                type="button"
                data-loadout-update
                class="min-h-11 shrink-0 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-500"
                @click=${()=>this.onUpdate?.(e)}
              >
                ${S(`inventory.loadout_update`)}
              </button>`:n}
      </div>
      ${e!==``&&this.edited?h`<span
              data-loadout-edited
              class="px-1 text-xs font-semibold text-amber-200"
              >${S(`inventory.loadout_edited`,{name:this.label(e)})}</span
            >`:n}
      <div class="flex flex-wrap items-center gap-x-3">
        <button
          type="button"
          data-loadout-add
          ?disabled=${!this.canAdd}
          class="min-h-11 text-left text-xs font-semibold text-white/70 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          @click=${()=>this.onAdd?.()}
        >
          ${S(`inventory.loadout_save_new`)}
        </button>
        ${e===``?n:h`<button
                type="button"
                data-loadout-delete=${e}
                aria-label=${S(`inventory.loadout_delete_target`,{name:this.label(e)})}
                class="min-h-11 text-xs font-semibold text-white/50 hover:text-white"
                @click=${()=>this.onDelete?.(e)}
              >
                ${S(`inventory.loadout_delete`)}
              </button>`}
        <button
          type="button"
          data-inventory-unequip-all
          ?disabled=${!this.canUnequip}
          class="ml-auto min-h-11 text-xs font-semibold text-white/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          @click=${()=>this.onUnequipAll?.()}
        >
          ${S(`inventory.unequip_all`)}
        </button>
      </div>
    </section>`}};o([d({attribute:!1})],X.prototype,`names`,void 0),o([d({type:String})],X.prototype,`active`,void 0),o([d({type:Boolean})],X.prototype,`edited`,void 0),o([d({type:Boolean})],X.prototype,`canAdd`,void 0),o([d({type:Boolean})],X.prototype,`canUnequip`,void 0),o([d({attribute:!1})],X.prototype,`onSelect`,void 0),o([d({attribute:!1})],X.prototype,`onAdd`,void 0),o([d({attribute:!1})],X.prototype,`onUpdate`,void 0),o([d({attribute:!1})],X.prototype,`onDelete`,void 0),o([d({attribute:!1})],X.prototype,`onUnequipAll`,void 0),X=o([c(`inventory-loadout-select`)],X);var Z=[`skins`,`flags`,`crowns`,`effects`],Q=`card`;function ot(e){switch(e.type){case`pattern`:case`skin`:return`skins`;case`flag`:return`flags`;case`crown`:return`crowns`;default:return`effects`}}function st(e,t){return{name:e,url:Te(`/flags/${t}.svg`),product:null,rarity:`common`,affiliateCode:null}}function ct(e,t){let n=Object.entries(e.effects).sort(),r=Object.entries(t.effects).sort();return e.pattern===t.pattern&&(e.flag===null?null:C(e.flag))===(t.flag===null?null:C(t.flag))&&e.crown===t.crown&&JSON.stringify(n)===JSON.stringify(r)}var $=class extends pe{constructor(...e){super(...e),this.routerName=`inventory`,this.search=``,this.isLoading=!1,this.loadFailed=!1,this.ownershipState=`loading`,this.previewingCosmetic=null,this.filter=`owned`,this.openEffectSlot=null,this.buying=null,this.buyingBought=!1,this.priceEpoch=0,this.saleEndTimer=null,this.catalogFetchedAt=0,this.refetchedForSaleEnd=null,this.statusMessage=``,this.statusTimer=null,this.cosmetics=null,this.cardEditor=new Ye,this.cardGuard=null,this.userSettings=new te,this.userMeResponse=!1,this.catalogLoad=null,this.inventoryLoadId=0,this.ownershipLoadId=0,this.lastInGameTab=`skins`,this.countryFlagTiles=Ne.filter(e=>e.code!==`xx`&&e.restricted!==!0).map(e=>({type:`flag`,cosmetic:st(e.name,e.code),colorPalette:null,relationship:`owned`,key:`country:${e.code}`})),this.pages=new Pe(this),this._onCosmeticSelected=()=>this.updateFromSettings(),this._onUserMe=e=>{this.onUserMe(e.detail)},this.onSessionChange=()=>{this.ownershipLoadId++,this.userMeResponse=!1,this.ownershipState=`loading`,this.buying=null,this.buyingBought=!1,this.cardGuard!==null&&(this.cardGuard.resolve(!1),this.cardGuard=null),this.cardEditor.dropAccount()},this.onOpenCosmeticPreview=e=>{let t=e;this.previewingCosmetic=t.detail},this.catalogChangeSeq=0,this.announcedCosmetics=null,this.onCosmeticsChanged=e=>{let t=e.detail;t&&(this.catalogChangeSeq++,this.announcedCosmetics=t,this.cosmetics!==null&&(this.setCatalogue(t),this.catalogFetchedAt=Date.now(),this.priceEpoch++,this.closeBuyIfGone()))}}modalConfig(){return{showScrollToTop:!0,hideTabs:!0,tabs:[{key:`skins`,label:S(`store.patterns`)},{key:`flags`,label:S(`store.flags`)},{key:`crowns`,label:S(`store.crowns`)},{key:`effects`,label:S(`store.effects`)},{key:Q,label:S(`inventory.tab_player_card`)}]}}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this._onUserMe),window.addEventListener(`session-reauth`,this.onSessionChange,{capture:!0}),window.addEventListener(`session-cleared`,this.onSessionChange,{capture:!0}),document.addEventListener(r,this.onCosmeticsChanged),this.addEventListener(`open-cosmetic-preview`,this.onOpenCosmeticPreview);for(let e of[ae,g,l,s])window.addEventListener(`${f}:${e}`,this._onCosmeticSelected)}disconnectedCallback(){this.clearSaleEndTimer(),this.clearStatus(),this.removeEventListener(`open-cosmetic-preview`,this.onOpenCosmeticPreview),super.disconnectedCallback(),document.removeEventListener(`userMeResponse`,this._onUserMe),window.removeEventListener(`session-reauth`,this.onSessionChange,{capture:!0}),window.removeEventListener(`session-cleared`,this.onSessionChange,{capture:!0}),document.removeEventListener(r,this.onCosmeticsChanged);for(let e of[ae,g,l,s])window.removeEventListener(`${f}:${e}`,this._onCosmeticSelected)}updateFromSettings(){this.requestUpdate()}async loadOwnership(e){let t=++this.ownershipLoadId;if(e!==void 0&&e!==!1){this.userMeResponse=e,this.ownershipState=`loaded`;return}try{let n=await Ee();if(t!==this.ownershipLoadId)return;if(n===!1){this.userMeResponse=!1,this.ownershipState=`guest`;return}let r=e===!1?!1:await de();if(t!==this.ownershipLoadId)return;if(r===!1){this.userMeResponse=!1,this.ownershipState=`error`;return}this.userMeResponse=r,this.ownershipState=`loaded`}catch{if(t!==this.ownershipLoadId)return;this.userMeResponse=!1,this.ownershipState=`error`}}loadCatalog(){if(this.catalogLoad!==null)return this.catalogLoad;let e=Promise.resolve(oe()).finally(()=>{this.catalogLoad===e&&(this.catalogLoad=null)});return this.catalogLoad=e,e}async loadInventory(e){let t=++this.inventoryLoadId,n=!(this.cosmetics===null||this.ownershipState!==`loaded`||e===!1);n||(this.isLoading=!0,this.ownershipState=`loading`),this.loadFailed=!1;let r=this.catalogChangeSeq;try{let[i]=await Promise.all([this.loadCatalog(),this.loadOwnership(e)]);if(t!==this.inventoryLoadId)return;let a=r!==this.catalogChangeSeq&&this.announcedCosmetics!==null?this.announcedCosmetics:i;if(a===null&&n&&this.cosmetics!==null)return;this.setCatalogue(a),a!==null&&(this.catalogFetchedAt=Date.now()),this.loadFailed=a===null}catch{if(t!==this.inventoryLoadId||n&&this.cosmetics!==null)return;this.setCatalogue(null),this.loadFailed=!0,this.ownershipState===`loading`&&(this.ownershipState=`error`)}finally{t===this.inventoryLoadId&&(this.isLoading=!1,this.resumePendingEquip(),this.updateFromSettings())}}async onUserMe(t){if(t!==!1){let n=e(),r=t.player.publicId;if(n!==null&&r!==void 0&&r!==n)return}if(t!==!1&&this.isModalOpen&&!this.isLoading&&this.ownershipState===`loaded`&&this.cosmetics!==null){this.inventoryLoadId++,this.ownershipLoadId++,this.userMeResponse=t,this.resumePendingEquip(),this.updateFromSettings();return}await this.loadInventory(t)}resumePendingEquip(){if(!this.isModalOpen||this.ownershipState!==`loaded`||this.userMeResponse===!1||this.cosmetics===null)return;let e=he(this.userMeResponse.player.publicId);if(e===null)return;let t=this.resolvedItems().find(t=>t.key===e&&t.relationship===`owned`);t!==void 0&&(Se(),this.buying=t,this.buyingBought=!0)}includedInSearch(e){return e.replace(/_/g,` `).toLowerCase().includes(this.search.toLowerCase())}handleSearch(e){this.search=e.target.value}resolvedItems(){if(this.resolvedCache?.cosmetics===this.cosmetics&&this.resolvedCache.userMeResponse===this.userMeResponse)return this.resolvedCache.items;let e=ee(this.cosmetics,this.userMeResponse,null);return this.resolvedCache={cosmetics:this.cosmetics,userMeResponse:this.userMeResponse,items:e},e}equippedSkin(){let e=this.resolvedItems(),t=this.userSettings.getSelectedSkinName();if(t!==null)return e.find(e=>e.type===`skin`&&e.relationship===`owned`&&e.cosmetic?.name===t)??null;let n=this.userSettings.getSelectedPatternName(this.cosmetics);return n===null?null:e.find(e=>e.type===`pattern`&&e.relationship===`owned`&&e.cosmetic?.name===n.name&&(e.colorPalette?.name??null)===(n.colorPalette?.name??null))??null}equippedFlag(){let e=this.userSettings.getFlag();return e===null?null:this.resolvedItems().find(t=>t.type===`flag`&&t.relationship===`owned`&&t.key===e)??this.countryFlagTiles.find(t=>t.key===e)??null}equippedCrown(){let e=this.userSettings.getSelectedCrownName();return e===null?null:this.resolvedItems().find(t=>t.type===`crown`&&t.relationship===`owned`&&t.cosmetic?.name===e)??null}effectSlotFor(e){if(e.type!==`effect`||e.cosmetic===null)return null;let t=e.cosmetic;return Oe(t)?t.attributes.nukeType:e.effectType??null}equippedEffects(){let e=this.userSettings.getSelectedEffects();return this.resolvedItems().filter(t=>t.type===`effect`&&t.relationship===`owned`&&t.cosmetic!==null&&this.effectSlotFor(t)!==null&&e[this.effectSlotFor(t)]===t.cosmetic.name)}equippedEffectIn(e){return this.equippedEffects().find(t=>this.effectSlotFor(t)===e)??null}loadoutEntries(){let e=this.equippedEffects();return[...this.lookSlots().map(({category:e,label:t,item:n})=>({category:e,label:t,items:n?[n]:[],summary:n?T(n):``})),{category:`effects`,label:S(`store.effects`),items:e,summary:S(`inventory.showing_effects`,{count:e.length})}]}lookSlots(){return[{category:`skins`,label:S(`inventory.slot_skin`),item:this.equippedSkin()??this.resolvedItems().find(e=>e.key===`pattern:default`)??null},{category:`flags`,label:S(`inventory.slot_flag`),item:this.equippedFlag()},{category:`crowns`,label:S(`inventory.slot_crown`),item:this.equippedCrown()}]}lookEffects(){return K.map(e=>({slot:e,item:this.equippedEffectIn(e)}))}loadoutNames(){return this.userSettings.getLoadouts().map(e=>e.name).sort()}hasEquippedCosmetic(){let e=this.userSettings.captureLoadout(``);return e.pattern!==null||e.flag!==null||e.crown!==null||Object.keys(e.effects).length>0}editedLoadout(){let e=this.userSettings.getActiveLoadout();if(e===null)return null;let t=this.userSettings.getLoadout(e);return t===null||ct(t,this.userSettings.captureLoadout(e))?null:e}renderLoadoutArea(){let e=this.loadoutNames(),t=this.editedLoadout();return h`<section
      data-inventory-loadout-area
      class="flex flex-col gap-2"
    >
      <h3
        class="px-1 text-xs font-black uppercase tracking-wider text-white/60"
      >
        ${S(`inventory.loadout_heading`)}
        <span class="font-semibold normal-case tracking-normal text-white/40"
          >· ${S(`inventory.loadout_on_device`)}</span
        >
      </h3>
      <inventory-loadout-select
        .names=${e}
        .active=${this.userSettings.getActiveLoadout()??``}
        .edited=${t!==null}
        .canAdd=${e.length<10}
        .canUnequip=${this.hasEquippedCosmetic()}
        .onSelect=${e=>this.applyLoadout(e)}
        .onAdd=${()=>this.addLoadout()}
        .onUpdate=${e=>this.updateLoadout(e)}
        .onDelete=${e=>this.deleteLoadout(e)}
        .onUnequipAll=${()=>this.unequipAll()}
      ></inventory-loadout-select>
    </section>`}applyLoadout(e){this.userSettings.getActiveLoadout()!==e&&this.userSettings.applyLoadout(e)&&(this.showMessage(S(`inventory.loadout_applied`,{name:e})),this.updateFromSettings())}addLoadout(){let e=this.userSettings.addLoadout();if(e===null){this.showMessage(S(`inventory.loadout_limit`,{count:10}));return}this.showMessage(S(`inventory.loadout_saved`,{name:e.name})),this.updateFromSettings()}updateLoadout(e){this.userSettings.saveLoadout(e),this.showMessage(S(`inventory.loadout_saved`,{name:e})),this.updateFromSettings()}deleteLoadout(e){this.userSettings.deleteLoadout(e),this.showMessage(S(`inventory.loadout_deleted`,{name:e})),this.updateFromSettings()}unequipAll(){this.userSettings.unequipAll(),this.showMessage(S(`inventory.unequipped_all`)),this.updateFromSettings()}equippedKeyFor(e){switch(e){case`skins`:return this.equippedSkin()?.key??`pattern:default`;case`flags`:return this.equippedFlag()?.key??null;case`crowns`:return this.equippedCrown()?.key??null}}itemsFor(e){let t=this.resolvedItems();if(typeof e==`object`){let n=p(e.slot);return t.filter(t=>t.type===`effect`&&t.cosmetic!==null&&t.effectType===n&&this.effectSlotFor(t)===e.slot)}switch(e){case`skins`:return t.filter(e=>e.type===`pattern`||e.type===`skin`);case`flags`:return t.filter(e=>e.type===`flag`);case`crowns`:return t.filter(e=>e.type===`crown`)}}matchesFilter(e){switch(this.filter){case`owned`:return e===`equipped`||e===`owned`;case`notOwned`:return e===`forSale`||e===`earned`;case`all`:return!0}}matchesSearch(e){return this.search===``?!0:e.cosmetic===null?!1:e.key.startsWith(`country:`)?this.includedInSearch(e.cosmetic.name)||this.includedInSearch(e.key.slice(8)):this.includedInSearch(e.cosmetic.name)||this.includedInSearch(T(e))}gridEntries(e){let t=typeof e==`object`?this.equippedEffectIn(e.slot)?.key??null:this.equippedKeyFor(e),n=new Map;for(let r of this.itemsFor(e)){let e=E(r,r.key===t);e!==null&&n.set(r,e)}let r=[...n.keys()].filter(e=>this.matchesFilter(n.get(e))&&this.matchesSearch(e)),i=[r.filter(e=>e.relationship===`owned`),r.filter(e=>e.relationship!==`owned`)].flatMap(e=>y(e).map(e=>{let r=e.find(e=>e.key===t),i=r??e[0];return{resolved:i,variants:e,state:r?`equipped`:n.get(i),free:!1}}));if(i.sort(D),e===`flags`&&this.filter!==`notOwned`){for(let e of this.countryFlagTiles)this.matchesSearch(e)&&i.push({resolved:e,variants:[e],state:e.key===t?`equipped`:`owned`,free:!0});i.sort(D)}return i}ownedCount(e){return y(this.itemsFor(e).filter(e=>e.relationship===`owned`&&e.cosmetic!==null)).length}categoryWord(e){return S(`inventory.category_word.${e}`)}renderTile(e,t){return h`<inventory-item-tile
      .priceEpoch=${this.priceEpoch}
      .resolved=${e.resolved}
      .variants=${e.variants}
      .activeVariantKey=${e.resolved.key}
      .state=${e.state}
      .free=${e.free}
      .footerAction=${e.resolved.type===`pattern`&&e.resolved.cosmetic!==null?h`<colour-set-offer-badge
              class="block px-2 pb-2 empty:hidden"
              .pattern=${e.resolved.cosmetic}
              .palettes=${this.cosmetics?.colorPalettes??{}}
            ></colour-set-offer-badge>`:null}
      .onActivate=${n=>this.activate(n,e.state,t)}
      .onVariantActivate=${n=>this.activate(n,e.state===`equipped`?`owned`:e.state,t)}
    ></inventory-item-tile>`}renderStoreTile(e){return h`<button
      type="button"
      data-inventory-store-tile
      class="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/20 p-4 text-center text-sm font-bold text-sky-300 hover:border-white/40 hover:bg-white/5"
      @click=${()=>this.openStore()}
    >
      <span
        >${S(`inventory.store_tile`,{category:this.categoryWord(e)})}</span
      >
      <span aria-hidden="true">→</span>
    </button>`}renderBrowseStore(){return h`<button
      type="button"
      data-inventory-browse-store
      class="min-h-11 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold text-white hover:bg-white/10"
      @click=${()=>this.openStore()}
    >
      ${S(`inventory.browse_store`)}
    </button>`}renderEmpty(e,t,r){return this.filter===`owned`&&!r&&this.search===``?e===`skins`?h`<div
          data-inventory-empty="nothing"
          class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
        >
          <p class="text-sm text-white/70">
            ${S(`inventory.no_owned_skins`)}
          </p>
          ${this.renderBrowseStore()}
        </div>`:h`<div
        data-inventory-empty="filter"
        class="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-6 text-center"
      >
        <p class="text-sm text-white/70">
          ${S(`inventory.empty_owned_${e}`)}
        </p>
        <div class="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            data-inventory-show-all
            class="min-h-11 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-500"
            @click=${()=>this.setFilter(`all`)}
          >
            ${S(`inventory.show_all_${e}`)}
          </button>
          ${this.renderBrowseStore()}
        </div>
      </div>`:t.length>0?n:h`<div
      data-inventory-empty="filter"
      class="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-6 text-center"
    >
      <p class="text-sm text-white/70">
        ${S(this.search===``?`inventory.empty_not_owned`:`inventory.no_search_results`)}
      </p>
      ${this.renderBrowseStore()}
    </div>`}renderGrid(e,t){let r=this.gridEntries(t),i=typeof t==`object`?t.slot:void 0,a=`${this.search}|${this.filter}`,o=this.pages.page(`inventory-${i??e}`,a,r);return h`
      ${this.renderEmpty(e,r,e===`flags`||this.ownedCount(t)>0)}
      <div
        data-inventory-grid=${i??e}
        class="grid grid-cols-2 gap-3 pt-3 sm:grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]"
      >
        ${o.items.map(e=>this.renderTile(e,i))} ${o.more}
        ${r.length>0?this.renderStoreTile(e):n}
      </div>
    `}renderFilters(){return h`<div
      role="group"
      aria-label=${S(`inventory.filter_label`)}
      class="flex rounded-lg border border-white/10 bg-black/30 p-0.5"
    >
      ${[[`owned`,`inventory.filter_owned`],[`all`,`inventory.filter_all`],[`notOwned`,`inventory.filter_not_owned`]].map(([e,t])=>h`<button
            type="button"
            data-inventory-filter=${e}
            aria-pressed=${this.filter===e?`true`:`false`}
            class="min-h-11 rounded-md px-3 text-xs font-bold transition-colors ${this.filter===e?`bg-blue-600/80 text-white`:`text-white/70 hover:text-white`}"
            @click=${()=>this.setFilter(e)}
          >
            ${S(t)}
          </button>`)}
    </div>`}renderSearch(){return h`<input
      data-inventory-search
      type="search"
      class="order-last min-h-11 w-full min-w-0 basis-full rounded-lg border border-white/10 bg-black/40 px-3 text-sm text-white placeholder-white/40 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      placeholder=${S(`inventory.search_owned`)}
      aria-label=${S(`inventory.search_owned`)}
      .value=${this.search}
      @input=${this.handleSearch}
      @change=${this.handleSearch}
    />`}renderUseDefault(e,t){return h`<button
      type="button"
      data-inventory-use-default
      ?disabled=${e}
      class="min-h-11 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-bold text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
      @click=${t}
    >
      ${S(`inventory.use_default`)}
    </button>`}renderCategory(e){let t=e===`skins`?this.equippedSkin():e===`flags`?this.equippedFlag():this.equippedCrown();return h`<div class="flex flex-col">
      <div class="flex flex-wrap items-center gap-2">
        <h2 class="text-lg font-black uppercase tracking-wider text-white">
          ${S(e===`skins`?`store.patterns`:`store.${e}`)}
        </h2>
        <span data-inventory-owned-count class="text-sm text-white/50"
          >${S(`inventory.owned_count`,{count:this.ownedCount(e)})}</span
        >
        ${t?h`<span
                data-inventory-equipped-chip
                class="flex min-h-7 items-center gap-1 rounded-md border border-blue-400/50 bg-blue-500/15 px-2 text-xs font-bold text-white"
                ><span aria-hidden="true">✓</span>${S(`inventory.item_equipped`,{name:Ae(t)})}</span
              >`:n}
      </div>
      <div class="mt-3 flex flex-wrap items-center gap-2">
        ${this.renderFilters()} ${this.renderSearch()}
        ${this.renderUseDefault(t===null,()=>this.useDefault(e))}
      </div>
      ${this.renderGrid(e,e)}
    </div>`}effectRows(){return K.map(e=>({slot:e,item:this.equippedEffectIn(e),ownedCount:this.ownedCount({slot:e})}))}renderEffects(){return h`<div class="flex flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <h2 class="text-lg font-black uppercase tracking-wider text-white">
          ${S(`store.effects`)}
        </h2>
        <span class="text-sm text-white/50"
          >${S(`inventory.effects_heading`,{count:K.length})}</span
        >
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${this.renderFilters()} ${this.renderSearch()}
      </div>
      <inventory-effect-list
        .rows=${this.effectRows()}
        .openSlot=${this.openEffectSlot}
        .onToggle=${e=>{this.openEffectSlot=this.openEffectSlot===e?null:e}}
        .renderGrid=${e=>h`
          <div class="flex justify-end pt-1">
            ${this.renderUseDefault(this.equippedEffectIn(e)===null,()=>this.useDefaultEffect(e))}
          </div>
          ${this.renderGrid(`effects`,{slot:e})}
        `}
      ></inventory-effect-list>
    </div>`}setCatalogue(e){this.cosmetics=e,this.cardEditor.useCatalogue(e)}cardThumbnail(){if(this.userMeResponse===!1)return null;let e=this.userMeResponse.player;if(!le(e.flares??[]))return null;let t=this.cardEditor.isSeededWith(this.userMeResponse)?this.cardEditor.saved.background:m(e.card?.background,e.flares??[],e=>this.cosmetics?.cardBackgrounds?.[e]!==void 0);return t?this.cosmetics?.cardBackgrounds?.[t]?.url??null:null}renderTopTabs(){let e=this.activeTab===Q,t=(e,t,n)=>h`<button
        type="button"
        role="tab"
        data-inventory-top-tab=${e}
        aria-selected=${n?`true`:`false`}
        class="-mb-px min-h-11 border-b-2 px-4 text-sm font-black uppercase tracking-wider transition-colors ${n?`border-sky-400 text-sky-300`:`border-transparent text-white/50 hover:text-white/80`}"
        @click=${()=>this.setActiveTab(e===`card`?Q:this.lastInGameTab)}
      >
        ${t}
      </button>`;return h`<div
      role="tablist"
      aria-label=${S(`inventory.title`)}
      class="mt-3 flex justify-center gap-2 border-b border-white/10"
    >
      ${t(`ingame`,S(`inventory.tab_in_game`),!e)}
      ${t(`card`,S(`inventory.tab_player_card`),e)}
    </div>`}renderHeaderSlot(){let e=this.userMeResponse!==!1;return h`
      <div class="relative flex shrink-0 flex-col">
        ${ue({title:S(`inventory.title`),onBack:()=>this.leaveThen(()=>this.close()),ariaLabel:S(`common.back`),rightContent:h`<o-button
            data-inventory-header-action
            class="no-game-portal"
            variant=${e?`primary`:`danger`}
            size="sm"
            .translationKey=${e?`main.store`:`common.not_logged_in`}
            @click=${()=>{e?this.openStore():window.showPage?.(`page-account`)}}
          ></o-button>`})}
        ${this.renderTopTabs()}
        <p
          data-inventory-status
          role="status"
          class="md:hidden ${this.statusMessage===``?`sr-only`:``} mx-3 mt-2 rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-3 py-2 text-center text-sm font-semibold text-white"
        >
          ${this.statusMessage}
        </p>
      </div>
      ${this.renderCardGuard()}
      ${this.buying&&this.isModalOpen?h`<inventory-buy-dialog
              .resolved=${this.currentBuying()}
              .bought=${this.buyingBought}
              .priceEpoch=${this.priceEpoch}
              .onPurchase=${(e,t)=>this.purchase(this.currentBuying(),e,t)}
              .onEquip=${()=>this.equipBought()}
              .onPreview=${()=>{this.previewingCosmetic=this.buying}}
              .onClose=${()=>this.closeBuy()}
            ></inventory-buy-dialog>`:n}
      ${this.previewingCosmetic?h`<cosmetic-preview-modal
              .resolved=${this.previewingCosmetic}
              @close-preview=${()=>{this.previewingCosmetic=null}}
            ></cosmetic-preview-modal>`:n}
    `}renderLoading(){return h`<div
      data-inventory-state="loading"
      aria-busy="true"
      class="grid gap-4 p-3 md:grid-cols-[14rem_minmax(0,1fr)]"
    >
      <span class="sr-only">${S(`inventory.loading`)}</span>
      <div
        data-inventory-skeleton="loadout"
        class="h-28 animate-pulse rounded-xl bg-white/5 md:h-96"
      ></div>
      <div
        data-inventory-skeleton="grid"
        class="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]"
      >
        ${Array.from({length:6},()=>h`<div
              data-inventory-skeleton-tile
              class="aspect-[3/4] animate-pulse rounded-xl bg-white/5"
            ></div>`)}
      </div>
    </div>`}renderSignIn(){return h`<div data-inventory-sign-in>
      ${Me(()=>window.showPage?.(`page-account`),S(`inventory.sign_in_for_cosmetics`))}
    </div>`}renderBody(e){if(!this.isModalOpen)return h``;if(this.isLoading||this.ownershipState===`loading`)return this.renderLoading();if(this.loadFailed||this.ownershipState===`error`)return h`<div
        data-inventory-state="error"
        class="flex flex-col items-center gap-4 p-8 text-center text-red-300"
      >
        <p>${S(`inventory.load_failed`)}</p>
        <button
          type="button"
          data-inventory-retry
          ?disabled=${this.isLoading}
          class="rounded-lg bg-blue-600 px-4 py-2 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
          @click=${e=>{this.isLoading||(e.currentTarget.disabled=!0,this.loadInventory())}}
        >
          ${S(`inventory.retry`)}
        </button>
      </div>`;if(e===Q)return this.ownershipState===`guest`?this.renderSignIn():h`<inventory-card-tab
        class="block p-3"
        .editor=${this.cardEditor}
        .userMe=${this.userMeResponse===!1?null:this.userMeResponse}
        .cosmetics=${this.cosmetics}
        .priceEpoch=${this.priceEpoch}
        @open-store=${e=>this.openStore(e.detail.item??`card`)}
        @top-up=${e=>this.topUp(e)}
        @sign-in=${()=>this.leaveThen(()=>window.showPage?.(`page-account`))}
      ></inventory-card-tab>`;let t=Z.includes(e)?e:`skins`,r=this.renderLoadoutArea();return h`
      ${this.ownershipState===`guest`?this.renderSignIn():n}
      <div class="md:hidden">
        <inventory-loadout-bar
          .entries=${this.loadoutEntries()}
          .activeCategory=${t}
          .onCategorySelect=${e=>this.setActiveTab(e)}
        ></inventory-loadout-bar>
        <div class="px-3 pb-2">${r}</div>
      </div>
      <div
        class="grid gap-4 p-3 md:grid-cols-[14rem_minmax(0,1fr)] md:items-start"
      >
        <div class="hidden md:block md:border-r md:border-white/10 md:pr-4">
          <inventory-your-look
            .slots=${this.lookSlots()}
            .effects=${this.lookEffects()}
            .activeCategory=${t}
            .loadout=${r}
            .cardThumbnail=${this.cardThumbnail()}
            .onSelect=${e=>this.setActiveTab(e)}
            .onOpenCard=${()=>this.setActiveTab(Q)}
          ></inventory-your-look>
        </div>
        <div class="min-w-0">
          ${t===`effects`?this.renderEffects():this.renderCategory(t)}
        </div>
      </div>
    `}open(e){let t=this.modalConfig().tabs??[],n=(typeof e?.tab==`string`&&t.some(t=>t.key===e.tab)?e.tab:null)??(this.activeTab||t[0]?.key);super.open({...e,...n?{tab:n}:{}})}async onOpen(){if(this.filter=`owned`,this.ownershipState===`loading`||this.cosmetics===null&&!this.loadFailed){await this.loadInventory();return}this.resumePendingEquip(),this.updateFromSettings();let e=this.endedSaleToRefetch();e===null?i():(this.refetchedForSaleEnd=e,ie()),await this.refreshCatalog()}async refreshCatalog(){let e=this.catalogChangeSeq,t=await this.loadCatalog().catch(()=>null);!t||!this.isModalOpen||e===this.catalogChangeSeq&&(this.setCatalogue(t),this.catalogFetchedAt=Date.now(),this.priceEpoch++,this.closeBuyIfGone())}salePromotions(){return this.resolvedItems().map(e=>e.cosmetic).filter(e=>e?.promotion!==void 0)}endedSaleToRefetch(){let e=Date.now(),t=null;for(let n of this.salePromotions()){let r=fe(n);r===null||r>e||r<=this.catalogFetchedAt||(t===null||r>t)&&(t=r)}return t!==null&&t!==this.refetchedForSaleEnd?t:null}updated(e){super.updated(e),this.scheduleSaleEnd()}scheduleSaleEnd(){if(this.clearSaleEndTimer(),!this.isModalOpen||this.cosmetics===null)return;let e=Date.now(),t=1/0;for(let n of this.salePromotions()){let r=fe(n);r!==null&&r>e&&r<t&&(t=r)}!Number.isFinite(t)||t-e>2**31-1||(this.saleEndTimer=setTimeout(()=>{this.saleEndTimer=null,this.priceEpoch++,this.refetchedForSaleEnd=t,ie(),this.refreshCatalog()},t-e+1))}clearSaleEndTimer(){this.saleEndTimer!==null&&clearTimeout(this.saleEndTimer),this.saleEndTimer=null}onClose(){this.cardGuard!==null&&(this.cardGuard.resolve(!1),this.cardGuard=null),this.cardEditor.settle(),this.clearSaleEndTimer(),this.clearStatus(),this.search=``,this.previewingCosmetic=null,this.buying=null,this.buyingBought=!1,this.openEffectSlot=null,this.pages.reset()}onTabEnter(e){this.search=``,Z.includes(e)&&(this.lastInGameTab=e)}setFilter(e){this.filter=e}openStore(e){this.leaveThen(()=>{this.close(),window.location.hash=e===void 0?`modal=store&tab=cosmetics&from=inventory`:e===`card`?`modal=store&tab=cosmetics&sub=card&from=inventory`:`modal=store&tab=cosmetics&item=${encodeURIComponent(e)}&from=inventory`})}topUp(e){e.preventDefault();let{remember:t}=e.detail;this.leaveThen(()=>{t(),this.close(),window.location.hash=`modal=store&tab=packs&from=inventory`})}hasCardChanges(){return this.activeTab===Q&&this.cardEditor.changeCount()>0}confirmLeaveCard(){return this.hasCardChanges()?this.cardGuard===null?new Promise(e=>{let t=this.cardEditor.saveState===`saving`;this.cardGuard={resolve:e,saving:t},t&&this.afterBarSave()}):Promise.resolve(!1):Promise.resolve(!0)}async afterBarSave(){let e=this.cardGuard;if(e!==null&&(await this.cardEditor.whenSaved(),this.cardGuard?.resolve===e.resolve)){if(this.cardEditor.changeCount()===0){this.cardGuard=null,e.resolve(!0);return}this.cardGuard={...e,saving:!1}}}leaveThen(e){if(!this.hasCardChanges()){e();return}this.confirmLeaveCard().then(t=>{t&&e()})}async chooseCardGuard(e){let t=this.cardGuard;if(t===null||t.saving)return;if(e===`keep`){this.cardGuard=null,t.resolve(!1);return}if(e===`discard`){this.cardEditor.discard(),this.cardGuard=null,t.resolve(!0);return}this.cardGuard={...t,saving:!0};let n=await this.cardEditor.save();this.cardGuard?.resolve===t.resolve&&(this.cardGuard=null),t.resolve(n)}renderCardGuard(){let e=this.cardGuard;if(e===null)return n;let t=this.cardEditor.changes();return h`<card-unsaved-dialog
      .count=${t.length}
      .lines=${t.map(e=>Ze(this.cosmetics,e))}
      .canSave=${e.saving||this.cardEditor.canSave()}
      .buyFirst=${this.cardEditor.unownedInChanges().length>0}
      .saving=${e.saving}
      .onChoose=${e=>void this.chooseCardGuard(e)}
    ></card-unsaved-dialog>`}confirmBeforeClose(){return this.confirmLeaveCard()}confirmRouteLeave(){return this.isModalOpen?this.confirmLeaveCard():Promise.resolve(!0)}setActiveTab(e){if(e===Q||this.activeTab!==Q){super.setActiveTab(e);return}if(!this.hasCardChanges()){super.setActiveTab(e);return}this.confirmLeaveCard().then(t=>{t?super.setActiveTab(e):xe.syncTab(this.routerName,Q)})}activate(e,t,n){if(t===`equipped`||t===`owned`){this.equip(e,n);return}if(this.ownershipState===`guest`||this.userMeResponse===!1){window.showPage?.(`page-account`);return}this.buying=e,this.buyingBought=!1}equip(e,t){switch(e.type){case`pattern`:{let t=ce(e);if(t===null)this.userSettings.setSelectedPatternName(void 0);else{let e=t.colorPalette?.name===void 0?t.name:`${t.name}:${t.colorPalette.name}`;this.userSettings.setSelectedPatternName(`pattern:${e}`)}break}case`skin`:{let t=e.cosmetic?.name??null;this.userSettings.setSelectedPatternName(t===null?void 0:`skin:${t}`);break}case`flag`:this.userSettings.setFlag(e.key);break;case`crown`:this.userSettings.setSelectedCrownName(e.cosmetic?.name??void 0);break;case`effect`:{let n=t??this.effectSlotFor(e);if(n===null||e.cosmetic===null)return;this.userSettings.setSelectedEffectName(n,e.cosmetic.name);break}default:return}this.showMessage(S(`inventory.item_equipped`,{name:Ae(e)})),this.updateFromSettings()}useDefault(e){e===`skins`?this.userSettings.setSelectedPatternName(void 0):e===`flags`?this.userSettings.clearFlag(!0):this.userSettings.setSelectedCrownName(void 0),this.updateFromSettings()}useDefaultEffect(e){this.userSettings.setSelectedEffectName(e,void 0),this.updateFromSettings()}async purchase(e,t,n){let r=this.userMeResponse===!1?null:ye(this.userMeResponse.player.publicId,e.key);try{return await re(e,t,{kind:`inventory`,subTab:ot(e)},n)}finally{!De()&&r!==null&&Se(r)}}async equipBought(){let e=this.buying;this.closeBuy(),e!==null&&(this.equip(e),await this.updateComplete,[...this.querySelectorAll(`inventory-item-tile`)].find(t=>t.resolved.key===e.key||t.variants.some(t=>t.key===e.key))?.querySelector(`[data-tile-main]`)?.focus())}currentBuying(){let e=this.buying?.key;return e===void 0?null:this.resolvedItems().find(t=>t.key===e)??this.buying}closeBuy(){this.buying=null,this.buyingBought=!1}closeBuyIfGone(){let e=this.buying?.key;e===void 0||this.buyingBought||this.resolvedItems().some(t=>t.key===e)||this.closeBuy()}clearStatus(){this.statusTimer!==null&&clearTimeout(this.statusTimer),this.statusTimer=null,this.statusMessage=``}showMessage(e){if(window.matchMedia?.(`(max-width: 767px)`).matches){this.statusMessage=e,this.statusTimer!==null&&clearTimeout(this.statusTimer),this.statusTimer=setTimeout(()=>{this.statusTimer=null,this.statusMessage=``},2e3);return}window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:e,duration:2e3}}))}async refresh(){this.requestUpdate()}};o([v()],$.prototype,`search`,void 0),o([v()],$.prototype,`isLoading`,void 0),o([v()],$.prototype,`loadFailed`,void 0),o([v()],$.prototype,`ownershipState`,void 0),o([v()],$.prototype,`previewingCosmetic`,void 0),o([v()],$.prototype,`filter`,void 0),o([v()],$.prototype,`openEffectSlot`,void 0),o([v()],$.prototype,`buying`,void 0),o([v()],$.prototype,`buyingBought`,void 0),o([v()],$.prototype,`priceEpoch`,void 0),o([v()],$.prototype,`statusMessage`,void 0),o([v()],$.prototype,`cardGuard`,void 0),$=o([c(`inventory-modal`)],$);export{$ as InventoryModal};