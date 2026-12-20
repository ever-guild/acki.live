import{l as h,n as v,o as B,p as w}from"./chunk-H3IKBHIF.js";import{f as S}from"./chunk-QFB5Z7XO.js";import{a as b,c as I}from"./chunk-MORLG6DB.js";import{c as y,d as k,e as A}from"./chunk-H4QDCTQR.js";import{K as p,O as u,X as f,da as g,l}from"./chunk-IWZKUSOP.js";var F=(()=>{class o{constructor(){this._isSearching=g(!1),this.isSearching=this._isSearching.asReadonly(),this.injector=u(f),this.graphql=u(S)}isAddress(s){return y(s)}isHash(s){return k(s)}async searchByHash(s){let e=(await l(this.graphql.query(`
      query SearchByHash($id: String!) {
        blockchain {
          block(hash: $id) {
            id
          }
          transaction(hash: $id) {
            id
          }
          message(hash: $id) {
            id
          }
        }
      }
    `,{id:s},{timeout:15e3}))).blockchain;return{blocks:e?.block?[{id:s}]:[],transactions:e?.transaction?[e.transaction]:[],messages:e?.message?[e.message]:[]}}async resolveAccountByName(s){let t=await import("./chunk-SWQCEICN.js");return this.injector.get(t.BlockchainService).getAccountDetails(s,{noCache:!0})}async search(s){this._isSearching.set(!0);try{let t=s.trim(),c=t.toLowerCase(),e=[];if(this.isAddress(t)){let n=h(t);return e.push({type:"account",id:t,name:n?.name}),{found:!0,results:e}}let i=B(t);if(i)return e.push({type:"account",id:w(i),name:i.name}),{found:!0,results:e};if(this.isHash(c))try{let n=await this.searchByHash(c);if(n.transactions.length>0){let r=n.transactions[0];return e.push({type:"transaction",id:r.id,name:"Transaction"}),{found:!0,results:e}}else if(n.messages.length>0){let r=n.messages[0];return e.push({type:"message",id:r.id,name:"Message"}),{found:!0,results:e}}else if(n.blocks.length>0){let r=n.blocks[0];return e.push({type:"block",id:r.id,name:"Block"}),{found:!0,results:e}}}catch(n){throw n instanceof Error?n:new Error("Search lookup failed.")}let a=await this.resolveAccountByName(t);if(a){let n=this.isHash(c),r=a.id!==t&&!n,d=I(a.lookupAddress??a.id,{accountId:a.routingAccountId,dappId:a.dappId}),m=v(a.lookupAddress??a.id,{accountId:a.routingAccountId,dappId:a.dappId},a.vm??"tvm"),H=b(d)?d:A(d)?.accountId??a.id,N=r?t:m?h(m)?.name||a.contractName:void 0;return e.push({type:"account",id:r?a.id:H,name:N,slug:r?t:void 0}),{found:!0,results:e}}return{found:e.length>0,results:e}}finally{this._isSearching.set(!1)}}getSearchResultPath(s){switch(s.type){case"block":return`/blocks/${s.id}`;case"transaction":return`/transactions/${s.id}`;case"message":return`/messages/${s.id}`;case"account":return`/accounts/${s.slug||s.id}`;default:return"/"}}static{this.\u0275fac=function(t){return new(t||o)}}static{this.\u0275prov=p({token:o,factory:o.\u0275fac,providedIn:"root"})}}return o})();export{F as a};
