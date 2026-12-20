import{b as J,c as K}from"./chunk-2TQQI3RU.js";import{a as h,c as N,d as j,e as P,f as z,g as W}from"./chunk-ZHFPWEET.js";import{b as V}from"./chunk-EAQV27G6.js";import{m as C,n as U,q as D}from"./chunk-H3IKBHIF.js";import{b as $,d as B,e as H,f as G}from"./chunk-QFB5Z7XO.js";import{b as T,f as S,l as A}from"./chunk-MORLG6DB.js";import{q as O}from"./chunk-U3HAOJZK.js";import{a as b,b as L,d as F,e as f}from"./chunk-H4QDCTQR.js";import{K as q,O as g,l as v,n as E}from"./chunk-IWZKUSOP.js";function M(u){if(!u)return null;let i=u.trim().replace(/^0x/i,"");if(!i)return null;try{return BigInt(`0x${i}`).toString()}catch{return null}}function R(u){if(u==null||u==="")return null;let i=String(u).trim();if(!i)return null;try{return BigInt(i).toString()}catch{return null}}function Q(u){let i=Number(u);return Number.isFinite(i)&&i>0?new Date(i*1e3):null}function Y(u,i,t){return u?.map(e=>{let r=Number(e.currency),a=i.get(r);return{id:r,name:a?.name||`Currency ${r}`,value:t(e.value)??"0",decimals:a?.decimals}})??[]}function X({address:u,accountBoc:i,accountData:t,currencyMap:e,contractName:r,dataParsed:a,dappId:n}){return{id:t.id||u,lookupAddress:u,accType:t.acc_type,accTypeName:t.acc_type_name,balances:Y(t.balance_other,e,M).concat([{id:0,name:"SHELL",value:M(t.balance)??"0",decimals:9}]),bits:parseInt(t.bits,16),boc:i,cells:parseInt(t.cells,16),code:t.code||"",codeHash:t.code_hash||"",data:t.data||"",dataHash:t.data_hash||"",initCodeHash:t.init_code_hash||"",jsonVersion:t.json_version,lastPaid:Q(t.last_paid),lastTransLt:M(t.last_trans_lt),publicCells:parseInt(t.public_cells,16),workchainId:t.workchain_id,isUpdatable:D(u),contractName:r,dataParsed:a,dappId:n,routingAccountId:t.id,snapshotCompleteness:"full",degradedReasons:[]}}function Z({address:u,info:i,currencyMap:t,mainCurrencyName:e,contractName:r}){return{id:u,lookupAddress:u,routingAccountId:i.address,accType:i.acc_type||0,accTypeName:i.acc_type_name||"Unknown",balances:Y(i.balance_other,t,R).concat([{id:0,name:e,value:R(i.balance)??"0"}]),bits:0,cells:0,publicCells:0,boc:i.boc||"",code:i.code||"",codeHash:i.code_hash||"",data:i.data||"",dataHash:i.data_hash||"",initCodeHash:i.init_code_hash||"",jsonVersion:0,lastPaid:Q(i.last_paid),lastTransLt:R(i.last_trans_lt),workchainId:0,isUpdatable:D(u),contractName:r,dappId:A(i.dapp_id)??void 0,snapshotCompleteness:"partial",degradedReasons:["tvm-sdk-fallback"]}}var w=class{constructor(i,t,e){this.tvmClientService=t,Object.assign(this,i),this.detectedType=e??void 0}get type(){return this.vm==="avm"?null:typeof this.detectedType<"u"?this.detectedType:P(this.codeHash,this.initCodeHash??"")}async getName(){let i=U(this.lookupAddress??this.id,{accountId:this.routingAccountId,dappId:this.dappId},this.vm??"tvm");if(!i)return null;if(this.vm==="avm")return C(i)??null;let t=this.data;return typeof this.nameCache<"u"?this.nameCache:this.namePromise?this.namePromise:(this.namePromise=(async()=>{try{let e=C(i);if(e)return this.nameCache=e,e;if(this.type===h.MvMultifactor&&t){let r=await this.tvmClientService.decodeAccountData(t,{type:"Json",value:JSON.stringify(this.tvmClientService.getMvMultifactorAbi())});this.nameCache=r?.data?._name||null}else if(this.type===h.Indexer&&t){let r=await this.tvmClientService.decodeAccountData(t,{type:"Json",value:JSON.stringify(this.tvmClientService.getIndexerAbi())});this.nameCache=r?.data?._name||null}else this.nameCache=null}catch(e){return null}finally{this.namePromise=void 0}return this.nameCache})(),this.namePromise)}async getLinkedAccounts(){let i=new Map;if(this.vm==="avm")return i;try{if(this.type===h.MvMultifactor){let t=await this.getName();if(t){let r=await this.tvmClientService.getIndexerAddressByName(t);i.set(h.Indexer,r)}let e=await this.tvmClientService.getPopitGameAddress(this.id);return e&&i.set(h.PopitGame,e),i}if(this.type===h.Indexer&&this.data){let t=await this.tvmClientService.getMvFromIndexerData(this.data);if(t){i.set(h.MvMultifactor,t);let e=await this.tvmClientService.getPopitGameAddress(t);e&&i.set(h.PopitGame,e)}}else if(this.type===h.PopitGame&&this.data){let e=(await this.tvmClientService.decodeAccountData(this.data,{type:"Json",value:JSON.stringify(this.tvmClientService.getPopitGameAbi())}))?.data?._owner;e&&i.set(h.MvMultifactor,e)}}catch(t){}return i}};var tt=1500,at=15e3,ot=15e3,Dt=(()=>{class u{constructor(){this.graphql=g(G),this.tvmClientService=g(V),this.apiService=g(W),this.currencyService=g(K),this.networkSelection=g(O),this.nameToMvCache=new Map,this.scopedRoutingProbes=new Map,this.lookupRoutingProbes=new Map}probeAccountRoutingFromLookup(t,e){let r=this.networkSelection.activeNetwork(),a=this.networkSelection.revision(),n=e?f(e)?.accountId:null,c=t.trim();if(!T(c)||this.networkSelection.switching()||e&&!n)return Promise.resolve(null);let o=`${r}:${a}:${c}:${n??""}`,s=this.lookupRoutingProbes.get(o);if(s)return s;let d=(async()=>{try{let l=await this.readRoutingObservation(c,r,a);if(!l||n&&l.accountId!==n)return null;let p={accountId:l.accountId,dappId:l.dappId},m=await this.readRoutingObservation(S(p),r,a);return!m||m.accountId!==l.accountId||m.dappId!==l.dappId?null:{source:l,scoped:m}}catch(l){return null}})();return this.lookupRoutingProbes.set(o,d),d.finally(()=>{this.lookupRoutingProbes.get(o)===d&&this.lookupRoutingProbes.delete(o)}),d}probeScopedAccountRouting(t){let e=this.networkSelection.activeNetwork(),r=this.networkSelection.revision(),a=f(t.accountId)?.accountId,n=A(t.dappId);if(this.networkSelection.switching()||!a||!n)return Promise.resolve(null);let c=S({accountId:a,dappId:n}),o=`${e}:${r}:${c}`,s=this.scopedRoutingProbes.get(o);if(s)return s;let d=(async()=>{try{let{boc:l,dappId:p}=await v(this.graphql.getAccountBocWithDappId(c,{noCache:!0}));if(!l||!p||this.networkSelection.switching()||this.networkSelection.activeNetwork()!==e||this.networkSelection.revision()!==r)return null;let m=await this.parseAccountWithinUiDeadline(l,tt);if(m.timedOut||!m.result.parsed?.id||this.networkSelection.switching()||this.networkSelection.activeNetwork()!==e||this.networkSelection.revision()!==r)return null;let y=f(m.result.parsed.id)?.accountId,_=A(p);return!y||!_?null:{accountId:y,dappId:_}}catch(l){return null}})();return this.scopedRoutingProbes.set(o,d),d.finally(()=>{this.scopedRoutingProbes.get(o)===d&&this.scopedRoutingProbes.delete(o)}),d}async getAccountDetails(t,e={}){let r=this.networkSelection.activeNetwork(),a=this.networkSelection.revision(),n=t.trim();if(!this.isAddress(n))try{let o=await this.tvmClientService.getIndexerAddressByName(n);n=await this.resolveMvFromIndexer(o)||o}catch(o){throw o instanceof Error?o:new Error("Failed to resolve account name.")}try{let{boc:o,dappId:s}=await v(this.graphql.getAccountBocWithDappId(n,{noCache:e.noCache}));if(o)try{let d=await this.parseAccountWithinUiDeadline(o,e.requireParsedData?at:tt);if(d.timedOut){if(e.requireParsedData)throw new Error("Account data parsing exceeded its deadline.");return await this.getAccountDetailsFallback(n,e.noCache)}let{parsed:l}=d.result;if(l){let p=l.code_hash||"",m=l.init_code_hash||"",y=N(p),_;for(let nt of new Set([p,m].filter(Boolean))){let I=await this.apiService.getCodeSchema(nt);if(I){if(y=N(p)??I.name,I.abi&&l.data)try{let k=await this.tvmClientService.decodeAccountData(l.data,I.abi);k?.data&&(_=k.data)}catch(k){}break}}let et=await this.currencyService.getCurrencyMap(),rt=await this.resolveAccountType(p,m,y),x=X({address:n,accountBoc:o,accountData:l,currencyMap:et,contractName:y,dataParsed:_,dappId:s??void 0});if(e.requireParsedData&&!x.dataParsed)throw new Error("Parsed account data is unavailable.");return new w(x,this.tvmClientService,rt)}if(e.requireParsedData)throw new Error("Account data could not be parsed.")}catch(d){if(e.requireParsedData)throw d}if(e.requireParsedData)throw new Error("Parsed account data is unavailable.");return await this.getAccountDetailsFallback(n,e.noCache)}catch(o){if(B(o)){if(this.networkSelection.revision()!==a||this.networkSelection.activeNetwork()!==r)throw new Error("Account request belongs to a previous network");if(e.requireParsedData)throw new Error("TVM ABI decoding is unavailable for this AVM account");let s=await v(this.graphql.getAvmAccount(n,e));if(this.networkSelection.revision()!==a||this.networkSelection.activeNetwork()!==r)throw new Error("Account request belongs to a previous network");if(!s)throw new Error("The API identified an AVM account but did not return its state");let d=H(n,s);if(!d)throw new Error("The AVM account response did not match the requested address or state");let{accountId:l,dappId:p}=d;return new w({id:l,lookupAddress:S({accountId:l,dappId:p}),vm:"avm",dappId:p,routingAccountId:l,accTypeName:s.state,codeHash:s.code_hash??"",balances:[],lastPaid:null,lastTransLt:s.last_trans_lt,stateTimestamp:s.state_timestamp,snapshotCompleteness:"partial",degradedReasons:["avm-account-summary"]},this.tvmClientService)}throw o instanceof Error?o:new Error("Failed to load account details.")}}async getAccountDetailsFallback(t,e=!1){try{let r=await v(this.graphql.queryAccount(s=>`
              query GetAccountInfo(${s.varDecls}) {
                blockchain {
                  account(${s.argClause}) {
                    info {
                      address
                      balance(format: DEC)
                      acc_type
                      acc_type_name
                      last_paid
                      code_hash
                      data_hash
                      init_code_hash
                      last_trans_lt(format: DEC)
                      code
                      data
                      boc
                      dapp_id
                      balance_other {
                        currency
                        value(format: DEC)
                      }
                    }
                  }
                }
              }
            `,t,{noCache:e}).pipe(E(s=>{let d=s?.blockchain?.account;if(d===null||d?.info===null)return null;if(!d?.info||typeof d.info!="object"||!Object.keys(d.info).length)throw new Error("Incomplete GraphQL account response");return d.info})));if(!r)return null;let a=r.code_hash||"",n=N(a),c=await this.resolveAccountType(a,r.init_code_hash||"",n),o=Z({address:t,info:r,currencyMap:new Map(J.map(s=>[s.id,s])),mainCurrencyName:"SHELL",contractName:n});return new w(o,this.tvmClientService,c)}catch(r){throw r instanceof Error?r:new Error("Failed to load fallback account details.")}}parseAccountWithinUiDeadline(t,e){return new Promise((r,a)=>{let n=setTimeout(()=>r({timedOut:!0}),e);this.tvmClientService.parseAccount(t).then(c=>{clearTimeout(n),r({timedOut:!1,result:c})},c=>{clearTimeout(n),a(c)})})}async readRoutingObservation(t,e,r){if(!this.isCurrentRoutingRevision(e,r))return null;let{boc:a,dappId:n}=await v(this.graphql.getAccountBocWithDappId(t,{noCache:!0}));if(!a||!this.isCurrentRoutingRevision(e,r))return null;let c=A(n);if(!c)return null;let o=await this.parseAccountWithinUiDeadline(a,ot);if(o.timedOut||!this.isCurrentRoutingRevision(e,r))return null;let s=f(o.result.parsed?.id)?.accountId;return s?{accountId:s,dappId:c}:null}isCurrentRoutingRevision(t,e){return!this.networkSelection.switching()&&this.networkSelection.activeNetwork()===t&&this.networkSelection.revision()===e}async resolveAccountType(t,e,r){let a=P(t,e);if(a)return a;let n=[t,e].filter(Boolean);try{let c=await this.apiService.getLatestCodeHashes(),o=z(n,c);if(o)return o}catch(c){}return j(r)}getAccountName(t){return C(t)||null}isAddress(t){return L(t)}isHash(t){return F(t)}async getTransactionLookupAddresses(t,e,r=[]){let a=new Set,n=[],c=s=>{let d=b(s);a.has(d)||(a.add(d),n.push(d))};c(t);for(let s of r)s&&c(s);let o=e.trim();if(!this.isAddress(o))try{c(await this.tvmClientService.getIndexerAddressByName(o))}catch(s){}return n}getAccountTransactionSelector(t,e,r){let a=f(t.routingAccountId)?.accountId??f(t.id)?.accountId;for(let n of[r,e]){if(!n)continue;let c=T(n);if(c?.kind==="scoped"&&c.accountId===a)return n}return null}async getTransactionLookupAddressesForAccount(t,e){let a=[...(await t.getLinkedAccounts()).values()];try{let n=await this.tvmClientService.getPopitGameAddress(t.id);if(n){let c=b(n);a.some(s=>b(s)===c)||a.push(n)}}catch(n){}return this.getTransactionLookupAddresses(t.id,e,a)}async resolveWalletName(t){let e=t.trim().toLowerCase();if(!e||!/^[a-z0-9_-]{1,64}$/.test(e))return null;try{let r=await this.tvmClientService.getIndexerAddressByName(e);return await this.resolveMvFromIndexer(r)}catch{return null}}async resolveMvFromIndexer(t){let e=`${this.networkSelection.activeNetwork()}:${t}`,r=this.nameToMvCache.get(e);if(r)return r;try{let n=(await v(this.graphql.queryAccount(o=>`
            query GetIndexerData(${o.varDecls}) {
              blockchain {
                account(${o.argClause}) {
                  info {
                    data
                  }
                }
              }
            }
          `,t)))?.blockchain?.account?.info?.data;if(!n)return null;let c=await this.tvmClientService.getMvFromIndexerData(n);return c&&this.nameToMvCache.set(e,c),c}catch(a){return null}}async getTransactionDetails(t){return await v(this.graphql.query(`
      query GetTransaction($hash: String!) {
        blockchain {
          transaction(hash: $hash) {
            id
            account_addr
            now
            now_string
            aborted
            balance_delta(format: DEC)
            total_fees(format: DEC)
            status_name
            orig_status_name
            end_status_name
            tr_type_name
            workchain_id
            compute {
              success
              exit_code
              gas_used(format: DEC)
              gas_fees(format: DEC)
            }
            in_message {
              id
              src
              dst
              value(format: DEC)
              value_other { currency value(format: DEC) }
              msg_type_name
            }
            out_messages {
              id
              src
              dst
              value(format: DEC)
              value_other { currency value(format: DEC) }
              msg_type_name
            }
          }
        }
      }
    `,{hash:t},{timeout:6e4,historicalEntity:"transaction"}).pipe(E(r=>{let a=r?.blockchain?.transaction;return a?$(a):null})))}static{this.\u0275fac=function(e){return new(e||u)}}static{this.\u0275prov=q({token:u,factory:u.\u0275fac,providedIn:"root"})}}return u})();export{w as a,Dt as b};
