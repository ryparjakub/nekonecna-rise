import{Do as e,Xn as t,Zn as n,_l as r,_o as i,ps as a,xo as o,yo as s}from"./index-B-SJem1t.js";import"./RewardsPanel-Dm2oKeeq.js";var c=class extends n{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(r)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return t({title:a(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:a(`common.back`)})}renderBody(){return e`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};i([s()],c.prototype,`rewards`,void 0),i([s()],c.prototype,`signedIn`,void 0),c=i([o(`rewards-modal`)],c);export{c as RewardsModal};