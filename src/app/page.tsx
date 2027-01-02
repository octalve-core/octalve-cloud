import {pageMetadata} from "@/lib/public-seo";
export const metadata=pageMetadata("/");
import { CloudHomePage } from "@/features/cloud/home/page";

export default function Page() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"WebSite","@id":"https://cloud.octalve.com/#website",url:"https://cloud.octalve.com/",name:"Octalve Cloud",inLanguage:"en-NG",publisher:{"@id":"https://cloud.octalve.com/#organization"}}).replace(/</g,"\\u003c")}}/><CloudHomePage /></>;
}
