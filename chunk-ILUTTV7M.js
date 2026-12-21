import{b as J,l as G}from"./chunk-MORLG6DB.js";import{c as O,d as E,e as K,i as T,j as X,k as D,l as Z,q as Y}from"./chunk-IDYET7WZ.js";import{e as V}from"./chunk-H4QDCTQR.js";import{C as P,F as j,K as W,M as z,O as q,h as y,i as h,l as U,m as R,n as p,r as S,t as A,v as m}from"./chunk-IWZKUSOP.js";import{a as _,b as $,c as H}from"./chunk-IFGU66OU.js";function tt(s){return(s?.edges??[]).map(i=>i.node)}function et(s){let i=s.out_messages;return!Array.isArray(i)||!i.some(t=>t==null)?s:$(_({},s),{out_messages:i.filter(t=>t!=null)})}var k="https://api.acki.live/graphql",M="/graphql-block-manager";function Q(s){let i=s.trim().replace(/\/+$/,"");return i===k||i==="https://archive.acki.live/graphql"||i===M}var w="https://mainnet.ackinacki.org/graphql",L=class extends Error{constructor(){super("This record was not found in the Block Manager\u2019s recent history. The main network index could not be checked.")}};function ot(s,i,t){let e=s?.blockchain?.[i];if(e===null){if(Q(t))throw new L}else if(typeof e?.id!="string"||!e.id)throw new Error("The history service returned an incomplete record. Retry the request.")}var st=new z("GRAPHQL_MAINNET_FALLBACK",{providedIn:"root",factory:()=>T.mainnetFallback}),nt="id src dst value(format: DEC) created_at msg_type_name",at=`in_message { ${nt} } out_messages { ${nt} }`,it=25,ct=`
  id
  now
  account_addr
  total_fees(format: DEC)
  balance_delta(format: DEC)
  status
  aborted
  in_message { id src dst value(format: DEC) value_other { currency value(format: DEC) } msg_type_name }
  out_messages { id src dst value(format: DEC) value_other { currency value(format: DEC) } msg_type_name }
`;function B(s){return(s??[]).filter(i=>!!i?.cursor&&!!i.node).reverse()}function x(s,i,t){let e=s.at(-1)?.cursor??null;if(t&&(!e||e===i))throw new Error("Pagination cursor did not advance. Retry the request.");return{before:e??i,hasMore:t&&e!==null}}function ut(s){let i=(s.out_messages??[]).filter(t=>!!t?.id).reverse();return s.in_message?.id&&!s.in_message.src?.trim()&&i.push(s.in_message),i}var lt=4;function pt(s){let i=new URLSearchParams(s),t=i.get("account_id")??"",e=i.get("dapp_id")??"";return/^[\da-f]{64}$/i.test(t)&&/^[\da-f]{64}$/i.test(e)?{accountId:t,dappId:e}:null}var dt=`query WalletAccount($account_id: String!, $dapp_id: String) {
  info { time }
  blockchain { account(account_id: $account_id, dapp_id: $dapp_id) { info { boc } } }
}`,I=class extends Error{constructor(){super("The Block Manager could not answer the wallet account read.")}},ht="Original error: Can't find account in shard state";function rt(s){return s instanceof E?s.status===0||s.status===429||s.status>=500:s instanceof Error&&s.name==="TimeoutError"}var mt=6,ft=12e3,gt=35e3,v=class extends Error{constructor(i){super("The node could not forward the message to the block producer."),this.response=i}};function _t(s){return/redirection to the Block Producer has failed/i.test(s??"")}function yt(s,i,t){let e;if(s==="GET")e=new URLSearchParams(i).get("query")??"";else{let n;try{n=JSON.parse(t??"")}catch(r){if(r instanceof SyntaxError)return!1;throw r}if(typeof n!="object"||n===null||Array.isArray(n))return!1;e=n.query}return typeof e=="string"&&!/\b(?:mutation|subscription)\b/.test(e)}function Et(s){return s instanceof Error&&/is an AVM account: query it with blockchain\.avm_account/i.test(s.message)}function bt(s,i){let t=J(s);return!t||typeof i.account_id!="string"||typeof i.dapp_id!="string"||!/^[a-f0-9]{64}$/i.test(i.dapp_id)||i.account_id.toLowerCase()!==t.accountId||t.requestedRouting&&t.requestedRouting.dappId!==i.dapp_id.toLowerCase()||!["UNINIT","ACTIVE","FROZEN"].includes(i.state)?null:{accountId:t.accountId,dappId:i.dapp_id.toLowerCase()}}var Gt=(()=>{class s{constructor(){this.mainnetFallback=q(st),this.http=q(K),this.networkSelection=q(Y),this.buildEndpoint=q(D)}walletConnectTransport(t,e,n,r,o="/graphql"){let a=o==="/graphql",l=/^\/v2\/[a-z\d/_-]+$/.test(o);if(r!==this.networkSelection.activeNetwork()||this.networkSelection.switching()||!a&&!l||t!=="GET"&&t!=="POST"||e!==""&&!e.startsWith("?"))return h(()=>new Error("Wallet transport request is no longer active."));let u=!T.production&&T.api===""?`/wallet-rpc-${r}${o}`:new URL(o,r==="shellnet"?X:w).href,d=a?yt(t,e,n):t==="GET",f=t==="POST"&&o==="/v2/messages",g=r==="mainnet"&&t==="GET"&&o==="/v2/account"?pt(e):null,N=this.http.request(t,(a?this.resolveEndpoint():u)+e,{body:n,headers:{"Content-Type":a?"text/plain":"application/json"},observe:"response",responseType:"text",transferCache:!1}).pipe(R(f?gt:ft),p(c=>{if(f&&_t(c.body))throw new v(c);return c})),b=0,F=null;return(g?S(()=>b++%2===0?N.pipe(m(c=>(F=c,h(()=>c)))):this.walletAccountFromBlockManager(g).pipe(m(()=>h(()=>new I)))):N).pipe(P({count:d?lt:f?mt:0,delay:(c,C)=>c instanceof v?A(1e3*C):g&&(c instanceof I||rt(c))?A(150*C):d&&rt(c)?A(300*C):h(()=>c)}),m(c=>c instanceof v?y(c.response):h(()=>c)),m(c=>h(()=>c instanceof I?F??c:c)),p(c=>({status:c.status,body:c.body??""})),m(c=>c instanceof E&&c.status>=100?y({status:c.status,body:typeof c.error=="string"?c.error:JSON.stringify(c.error)}):h(()=>this.normalizeQueryError(c))))}isTransientTransportError(t){return t instanceof E?t.status===0||t.status>=500:t instanceof Error?t.name==="TimeoutError"||/pool timed out|timed out while waiting|connection|interrupted|request timeout|timeout has occurred/i.test(t.message):!1}normalizeQueryError(t){return t instanceof E?t.status===0?new Error("Unable to reach the GraphQL endpoint. Retry connection."):t.status>=500?new Error("GraphQL endpoint returned a server error. Retry connection."):new Error(t.message||"GraphQL request failed."):t instanceof Error&&t.name==="TimeoutError"?new Error("GraphQL request timed out. Retry connection."):t instanceof Error?t:new Error("GraphQL request failed.")}resolveEndpoint(){return this.networkSelection.graphqlEndpoint().trim()||w}blockManagerEndpoint(){return T.production?k:M}walletAccountFromBlockManager({accountId:t,dappId:e}){return this.executeQuery(this.blockManagerEndpoint(),dt,{account_id:t,dapp_id:e},{noCache:!0,retries:0}).pipe(p(({info:n,blockchain:r})=>{let o=r.account?.info?.boc;return o?new O({status:200,body:JSON.stringify({boc:o,account_id:t,dapp_id:e,state_timestamp:Math.trunc(n.time)})}):new O({status:404,body:ht})}))}fallbackEndpointFor(t){return t==="/graphql"?this.blockManagerEndpoint():t===w?k:Q(t)&&this.mainnetFallback?w:null}executeQuery(t,e,n,r={}){return this.http.post(t,JSON.stringify({query:e,variables:n}),{headers:{"Content-Type":"text/plain"},transferCache:!r.noCache}).pipe(R(r.timeout??8e3),p(o=>{if(o.errors?.length)throw new Error(o.errors[0].message);if(!o.data)throw new Error("No data returned from GraphQL query");return r.historicalEntity&&ot(o.data,r.historicalEntity,t),o.data}),P({count:r.retries??2,delay:(o,a)=>this.isTransientTransportError(o)?A(250*a):h(()=>o)}))}query(t,e,n={}){return this.queryAtEndpoint(this.resolveEndpoint(),t,e,n)}queryOnNetwork(t,e,n,r={}){return this.queryAtEndpoint(Z(t,this.buildEndpoint),e,n,r)}queryAtEndpoint(t,e,n,r){let o=this.fallbackEndpointFor(t);return this.executeQuery(t,e,n,r).pipe(m(a=>{let l=a instanceof E?a.status===0||a.status===429||a.status>=500:a instanceof L||a instanceof Error&&/All BK API endpoints failed/i.test(a.message);return o&&l?this.executeQuery(o,e,n,r):h(()=>a)}),m(a=>h(()=>this.normalizeQueryError(a))))}entityExistsOnNetwork(t,e,n){if(t==="account"){let r=this.accountQueryArgs(e);return this.queryOnNetwork(n,`query EntityAccount(${r.varDecls}) { blockchain { account(${r.argClause}) { info { boc } } } }`,r.variables,{timeout:8e3,noCache:!0,retries:0}).pipe(p(o=>{let a=o.blockchain?.account?.info?.boc;return typeof a=="string"&&a.trim().length>0}),m(o=>Et(o)?this.getAvmAccount(e,{noCache:!0,timeout:8e3,retries:0},n).pipe(p(a=>!!a&&!!bt(e,a))):h(()=>o)))}return this.queryOnNetwork(n,`query EntityLookup($id: String!) { blockchain { ${t}(hash: $id) { id } } }`,{id:e},{timeout:8e3,noCache:!0,retries:0,historicalEntity:t}).pipe(p(r=>!!r.blockchain?.[t]?.id))}queryRecentMainnet(t,e,n,r){let o=this.resolveEndpoint();if(o!==w)return this.query(t,e,n);let a=()=>this.executeQuery(o,t,e,n),l=$(_({},n),{timeout:Math.min(n.timeout??3e4,3e3),retries:0});return this.executeQuery(k,t,e,l).pipe(m(()=>y(null)),j(u=>u!==null&&r(u)?y(u):a()),m(u=>h(()=>this.normalizeQueryError(u))))}mapBlocksResponse(t){return tt(t.blockchain?.blocks).map(n=>({id:n.hash,seq_no:n.seq_no,gen_utime:n.gen_utime,tr_count:n.tr_count,hash:n.hash})).sort((n,r)=>r.seq_no-n.seq_no)}getBlocks(t=20,e={}){return this.query(`
      query GetBlocks($limit: Int!) {
        blockchain {
          blocks(last: $limit) {
            edges {
              node {
                seq_no
                gen_utime
                tr_count
                hash
              }
            }
          }
        }
      }
    `,{limit:t},{timeout:e.timeout??6e4,noCache:e.noCache}).pipe(p(r=>this.mapBlocksResponse(r)))}getLiveBlocks(t=20,e={}){return this.query(`
      query GetLiveBlocks($limit: Int!) {
        blockchain {
          blocks(last: $limit, allow_latest_inconsistent_data: true) {
            edges {
              node {
                seq_no
                gen_utime
                tr_count
                hash
              }
            }
          }
        }
      }
    `,{limit:t},{timeout:e.timeout??15e3,noCache:e.noCache}).pipe(p(r=>this.mapBlocksResponse(r)))}getLiveNonEmptyBlocks(t=80,e={}){return this.query(`
      query GetLiveNonEmptyBlocks($limit: Int!) {
        blockchain {
          blocks(last: $limit, allow_latest_inconsistent_data: true, min_tr_count: 1) {
            edges {
              node {
                seq_no
                gen_utime
                tr_count
                hash
              }
            }
          }
        }
      }
    `,{limit:t},{timeout:e.timeout??15e3,noCache:e.noCache}).pipe(p(r=>this.mapBlocksResponse(r)))}getBlocksPage(t,e=20){return this.query(`
      query BlocksPage($count: Int!, $before: String) {
        blockchain {
          blocks(last: $count, before: $before) {
            edges { cursor node { seq_no gen_utime tr_count hash } }
            pageInfo { hasPreviousPage }
          }
        }
      }
    `,{count:e,before:t},{timeout:6e4}).pipe(p(r=>{let o=r.blockchain?.blocks,a=B(o?.edges),l=x(a,t,!!o?.pageInfo?.hasPreviousPage);return _({items:a.map(({node:u})=>({id:u.hash,seq_no:u.seq_no,gen_utime:u.gen_utime,tr_count:u.tr_count,hash:u.hash}))},l)}))}getAppsTransactions(t){return t.length===0?y([]):this.query(`
      query AppsTransactions($apps: [AppInput!]!) {
        appsTransactions(apps: $apps) {
          appId
          metrics {
            total
            last24h
            last7d
            last30d
            change24h
            change7d
          }
        }
      }
    `,{apps:t},{timeout:3e4}).pipe(p(n=>n.appsTransactions??[]))}getTransactionsPage(t,e=20){let n=`
      query TransactionsPage($count: Int!, $before: String) {
        blockchain {
          transactions(last: $count, before: $before) {
            edges { cursor node { ${ct} } }
            pageInfo { hasPreviousPage }
          }
        }
      }
    `;return this.query(n,{count:e,before:t},{timeout:6e4}).pipe(p(r=>{let o=r.blockchain?.transactions,a=B(o?.edges),l=x(a,t,!!o?.pageInfo?.hasPreviousPage);return _({items:a.map(({node:u})=>et(u))},l)}))}getMessagesPage(t,e=20){let n=`
      query MessagesPage($count: Int!, $before: String) {
        blockchain {
          transactions(last: $count, before: $before) {
            edges { cursor node { ${at} } }
            pageInfo { hasPreviousPage }
          }
        }
      }
    `;return S(async()=>{let r=[],o=new Set,a=t,l=!0;for(;r.length<e&&l;){let d=(await U(this.query(n,{count:it,before:a},{timeout:6e4}))).blockchain?.transactions,f=B(d?.edges),g=x(f,a,!!d?.pageInfo?.hasPreviousPage);for(let{node:N}of f)for(let b of ut(N))o.has(b.id)||(o.add(b.id),r.push(this.toMessage(b)));l=g.hasMore,a=g.before}return{items:r,before:a,hasMore:l}})}toMessage(t){return{id:t.id,src:t.src?.trim()||void 0,dst:t.dst?.trim()||void 0,value:t.value??null,msg_type:this.msgTypeCodeFromName(t.msg_type_name),created_at:t.created_at??0}}msgTypeCodeFromName(t){let e=(t??"").replace(/[^a-z]/gi,"").toLowerCase();return e?e.includes("internal")?0:e.includes("externalin")||e.includes("extin")?1:e.includes("externalout")||e.includes("extout")?2:null:null}accountQueryArgs(t,e,n=""){let r=V(t);if(!r)throw new Error("Invalid account address");let o=r.accountId,a=e??r.dappId??o,l=G(a);if(!l)throw new Error("Invalid DApp identifier");return{varDecls:`$accountId${n}: String!, $dappId${n}: String!`,argClause:`account_id: $accountId${n}, dapp_id: $dappId${n}`,variables:{[`accountId${n}`]:o,[`dappId${n}`]:l}}}queryAccount(t,e,n={}){let d=n,{dappId:r,suffix:o,extraVariables:a}=d,l=H(d,["dappId","suffix","extraVariables"]),u=this.accountQueryArgs(e,r,o);return this.query(t(u),_(_({},u.variables),a),l)}getAvmAccount(t,e={},n){let r=this.accountQueryArgs(t),o=`query GetAvmAccount(${r.varDecls}) {
      blockchain { avm_account(${r.argClause}) {
        account_id dapp_id state code_hash last_trans_lt state_timestamp
      } }
    }`;return(n?this.queryOnNetwork(n,o,r.variables,e):this.query(o,r.variables,e)).pipe(p(l=>l?.blockchain?.avm_account??null))}getAccountBoc(t,e={}){return this.queryAccount(n=>`
        query GetAccount(${n.varDecls}) {
          blockchain {
            account(${n.argClause}) {
              info {
                boc
              }
            }
          }
        }
      `,t,{noCache:e.noCache}).pipe(p(n=>n?.blockchain?.account?.info?.boc||null))}getAccountBocWithDappId(t,e={}){return this.queryAccount(n=>`
        query GetAccountBocDapp(${n.varDecls}) {
          blockchain {
            account(${n.argClause}) {
              info {
                boc
                dapp_id
              }
            }
          }
        }
      `,t,{noCache:e.noCache}).pipe(p(n=>({boc:n?.blockchain?.account?.info?.boc||null,dappId:G(n?.blockchain?.account?.info?.dapp_id)||null})))}getAccountsBocs(t,e={}){let n=Array.from(new Set(t));if(n.length===0)return y({});let r=n.map((u,d)=>this.accountQueryArgs(u,void 0,`_${d}`)),o=r.map(u=>u.varDecls).join(", "),a=r.map((u,d)=>`a${d}: account(${u.argClause}) { info { boc } }`).join(`
          `),l={};for(let u of r)Object.assign(l,u.variables);return this.query(`
        query GetAccounts(${o}) {
          blockchain {
            ${a}
          }
        }
      `,l,{noCache:e.noCache}).pipe(p(u=>{let d={};return n.forEach((f,g)=>{d[f]=u?.blockchain?.[`a${g}`]?.info?.boc||null}),d}))}static{this.\u0275fac=function(e){return new(e||s)}}static{this.\u0275prov=W({token:s,factory:s.\u0275fac,providedIn:"root"})}}return s})();export{tt as a,et as b,L as c,Et as d,bt as e,Gt as f};
