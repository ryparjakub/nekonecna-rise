import{Eo as e,Oo as t,Po as n,Xn as r,Zn as i,bs as a,wl as o,wo as s}from"./index-ikRtzqIa.js";import"./RewardsPanel-BOL_sCUY.js";var c=class extends i{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(o)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return r({title:a(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:a(`common.back`)})}renderBody(){return n`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};s([e()],c.prototype,`rewards`,void 0),s([e()],c.prototype,`signedIn`,void 0),c=s([t(`rewards-modal`)],c);export{c as RewardsModal};