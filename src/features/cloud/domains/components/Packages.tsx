"use client";
import {CloudLoader} from "@/features/cloud/commerce/CloudLoader";
import {useEffect,useState} from "react";
import {useRouter} from "next/navigation";
import {getPublishedDomainPackages} from "@/lib/domain-pricing-adapter";
import {domainPriceCategories,type DomainPackage,type DomainPriceCategoryKey} from "@/features/cloud/data/domain-price";
const naira=new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN"});
const price=(amount:number|string|undefined)=>Number(amount)>0&&Number.isFinite(Number(amount))?naira.format(Number(amount)):"—";
export function Packages(){
 const router=useRouter(),[prices,setPrices]=useState<DomainPackage[]|null>(null),[category,setCategory]=useState<DomainPriceCategoryKey>("all"),[term,setTerm]=useState("1"),[query,setQuery]=useState(""),[failed,setFailed]=useState(false);
 useEffect(()=>{
   let active=true;let controller:AbortController|null=null;
   async function refresh(){
     if(!active||document.visibilityState==="hidden"||controller)return;
     const request=new AbortController();controller=request;
     try{const data=await getPublishedDomainPackages(request.signal);if(active&&!request.signal.aborted){setPrices(data);setFailed(false);}}
     catch{if(active&&!request.signal.aborted){setPrices(null);setFailed(true);}}
     finally{if(controller===request)controller=null;}
   }
   void refresh();const timer=window.setInterval(refresh,60000);
   window.addEventListener("focus",refresh);document.addEventListener("visibilitychange",refresh);
   return()=>{active=false;controller?.abort();window.clearInterval(timer);window.removeEventListener("focus",refresh);document.removeEventListener("visibilitychange",refresh);};
 },[]);
 const visible=(prices??[]).filter(p=>(category==="all"||p.category===category)&&p.tld.includes(query.trim().toLowerCase()));
 const terms=["1","2","3","5","10"].filter(t=>t==="1"||prices?.some(p=>Number(p.registrationTerms?.[t])>0));
 const selected=terms.includes(term)?term:"1";
 return <section id="extensions" className="scroll-mt-28 bg-slate-50 px-4 py-8 sm:px-6"><div className="mx-auto max-w-5xl space-y-4">
 <h2 className="text-xl font-medium text-slate-800">Compare domain prices</h2>
 <div className="flex flex-wrap gap-2">{domainPriceCategories.map(c=><button type="button" key={c.key} aria-pressed={category===c.key} onClick={()=>setCategory(c.key)} className={"min-h-11 rounded-xl border px-3 text-sm font-medium "+(category===c.key?"border-blue-600 bg-blue-50 text-blue-700":"border-slate-200 bg-white text-slate-600")}>{c.label}</button>)}</div>
 <div className="flex flex-wrap gap-3"><input aria-label="Find an extension" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find an extension" className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm"/>{terms.length>1&&<label className="flex items-center gap-2 text-sm text-slate-600">Registration term<select className="min-h-11 rounded-lg border border-slate-200 bg-white px-3" value={selected} onChange={e=>setTerm(e.target.value)}>{terms.map(t=><option key={t} value={t}>{t} {t==="1"?"year":"years"}</option>)}</select></label>}</div>
 {visible.length?<div className="overflow-x-auto rounded-xl border border-slate-200 bg-white"><table className="w-full min-w-[590px] text-left text-sm"><thead className="bg-slate-50 text-xs text-slate-600"><tr><th className="p-4">Extension</th><th className="p-4">Registration · {selected} yr</th><th className="p-4">Renewal / year</th><th className="p-4">Transfer</th><th className="p-4"><span className="sr-only">Search</span></th></tr></thead><tbody>{visible.map(p=><tr key={p.tld} className="border-t border-slate-200"><td className="p-4 font-medium">{p.tld}</td><td className="p-4 font-medium tabular-nums">{price(selected==="1"?p.currentPrice:p.registrationTerms?.[selected])}</td><td className="p-4 tabular-nums">{price(p.renewalPrice)}</td><td className="p-4 tabular-nums">{price(p.transferPrice)}</td><td className="p-4"><button type="button" className="min-h-11 rounded-lg px-3 text-sm font-medium text-blue-700 hover:bg-blue-50" onClick={()=>router.push("/tools/domain-name-search/?tld="+encodeURIComponent(p.tld))}>Search</button></td></tr>)}</tbody></table></div>:<p role="status" className="flex items-center gap-2 text-sm text-slate-500">{!failed&&prices===null&&<CloudLoader size={20}/>}{failed?"Published prices are temporarily unavailable.":prices===null?"Loading published extensions…":"No published prices match your selection."}</p>}
 </div></section>;
}
