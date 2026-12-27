// Work only in the named isolated training organisation with instructor approval.
(async () => {
 const org="REPLACE_ORG_DEV", row="REPLACE_ROW", account="REPLACE_ACCOUNT", user="REPLACE_USER";
 const ctx=Xrm.Utility.getGlobalContext(), api=Xrm.WebApi.online;
 const norm=s=>String(s).replace(/[{}]/g,"").toLowerCase();
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 check(/^https:\/\/[^/]+$/.test(org) && ctx.getClientUrl()===org && location.origin===org,"Wrong DEV origin");
 check([row,account,user].every(x=>/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(x)) &&
 norm(ctx.userSettings.userId)===user,"Check caller and GUIDs");
 const table="d365lab_onboardingrequest", note="d365lab_followupnotes", flag="d365lab_followuprequired";
 const original="Restore this API control note.", trial="Activation confirmed.", name="Harbor D3 API Control";
 const read=id=>api.retrieveRecord(table,id,"?$select=d365lab_name,_d365lab_account_value,_ownerid_value,"+flag+","+note);
 const inspect=async(id,title)=>{
   const r=await read(id);
   check(r.d365lab_name===title && norm(r._d365lab_account_value)===account &&
    norm(r._ownerid_value)===user,"Unexpected row, account or owner");
   return r;
 };
 const verify=async(id,title,f,n)=>{
   const r=await inspect(id,title);
   check(r[flag]===f && (r[note]??null)===n,"Unexpected saved state for "+title);
 };
 const baseline=()=>verify(row,name,true,original);
 await baseline();
 const log=(...x)=>console.log(new Date().toISOString(),...x);
 const reject=async (label,call)=>{
   let result;
   try {result=await call()} catch(e) {
     check(String(e.message).includes("D3: Enter follow-up notes before saving."),label+" inconclusive: "+e.message);
     log(label,"business rejection");return;
   }
   throw Error("Unexpected acceptance "+label+". Isolate "+result.id);
 };
 const stamp=Date.now(), title=s=>"Harbor D3 "+s+" "+stamp;
 const events=[];
 async function write(label,action){
   const event={step:events.length+1,label,start:new Date().toISOString()};
   events.push(event);
   try {
     const result=await action();
     event.result="Saved";event.id=result.id;
     return result;
   } catch(e) {
     event.result=String(e.message).includes("D3: Enter follow-up notes before saving.")?"D3 rejection":"STOP";
     throw e;
   } finally {
     event.end=new Date().toISOString();
     console.log("D3 evidence",JSON.stringify(event));
   }
 }
 const create=(s,data)=>write("Create "+s,()=>api.createRecord(table,{d365lab_name:title(s),"d365lab_Account@odata.bind":"/accounts("+account+")",...data}));
 const update=(id,data)=>write(id!==row?"Blank flag only":flag in data?"Repeat Yes":
   data[note]===null?"Explicit null":data[note]===original?"Restore":data[note]===trial?"Valid note":"Three spaces",
   ()=>api.updateRecord(table,id,data));
 let attempted=false;
 try {
   await reject("Missing note",()=>create("Missing",{[flag]:true}));
   await reject("Spaces",()=>create("Spaces",{[flag]:true,[note]:"   "}));
   const good=await create("Valid",{[flag]:true,[note]:trial});
   log("Valid created",good.id,title("Valid"));await verify(good.id,title("Valid"),true,trial);
   const blank=await create("Blank",{[flag]:false});
   log("Blank created",blank.id,title("Blank"));await verify(blank.id,title("Blank"),false,null);
   try {
     await reject("Flag only",()=>update(blank.id,{[flag]:true}));
     await verify(blank.id,title("Blank"),false,null);
   } finally {
     const x=await inspect(blank.id,title("Blank"));
     if(x[flag]===true && x[note]==null)await update(blank.id,{[flag]:false});
     await verify(blank.id,title("Blank"),false,null);
   }
   await baseline();attempted=true;
   await reject("Null only",()=>update(row,{[note]:null}));await baseline();
   await reject("Spaces only",()=>update(row,{[note]:"   "}));await baseline();
   await update(row,{[flag]:true});await baseline();log("Same flag submitted",row);
   await update(row,{[note]:trial});await verify(row,name,true,trial);log("Valid update persisted",row);
 } finally {
   const now=await inspect(row,name);
   check(now[flag]===true,"Stop. Flag changed");
   if(attempted && (now[note]===trial || !(now[note]??"").trim()))await update(row,{[note]:original});
   await baseline();log("Baseline verified",row);
 }
 console.table(events);
 log("Complete. Retain the two new rows for owner review.");
})().catch(e=>console.error("STOP. Check control and contact owner.",e.message));
