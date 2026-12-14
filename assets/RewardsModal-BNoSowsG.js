import{Cl as e,Co as t,Do as n,No as r,To as i,Xn as a,Zn as o,ys as s}from"./index-DWDyjfBm.js";import"./RewardsPanel-Dk1g_dMr.js";var c=class extends o{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(e)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return a({title:s(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:s(`common.back`)})}renderBody(){return r`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};t([i()],c.prototype,`rewards`,void 0),t([i()],c.prototype,`signedIn`,void 0),c=t([n(`rewards-modal`)],c);export{c as RewardsModal};