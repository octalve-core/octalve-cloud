import {readFileSync,existsSync} from "node:fs";
import {join} from "node:path";
import assert from "node:assert/strict";
const out="out", origin="https://cloud.octalve.com";
const read=path=>readFileSync(join(out,path),"utf8");
const sitemap=read("sitemap.xml");
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert(urls.length>=37,"Expected complete public sitemap");
assert.equal(new Set(urls).size,urls.length,"Duplicate sitemap URL");
const attr=(tag,key)=>tag.match(new RegExp('(?:^|\\s)'+key+'="([^"]*)"'))?.[1];
const titles=new Set(),descriptions=new Set();
for(const address of urls){
 const url=new URL(address);
 assert.equal(url.origin,origin);
 assert(url.pathname.endsWith("/"));
 const html=read(join(url.pathname.slice(1),"index.html"));
 const tags=[...html.matchAll(/<(?:link|meta)\b[^>]*>/g)].map(m=>m[0]);
 const canonical=tags.find(t=>attr(t,"rel")==="canonical");
 assert.equal(attr(canonical??"","href"),address,"canonical: "+address);
 const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
 const description=attr(tags.find(t=>attr(t,"name")==="description")??"","content");
 assert(title&&description,"missing title or description: "+address);
 assert(!titles.has(title)&&!descriptions.has(description),"duplicated metadata: "+address);
 titles.add(title);descriptions.add(description);
 assert(!tags.some(t=>attr(t,"name")==="robots"&&/noindex/i.test(attr(t,"content")??"")),"public noindex: "+address);
 const image=attr(tags.find(t=>attr(t,"property")==="og:image")??"","content");
 assert(image&&new URL(image).origin===origin,"missing branded Open Graph image: "+address);
 assert(existsSync(join(out,decodeURIComponent(new URL(image).pathname).slice(1))),"missing exported image file: "+image);
}
assert(read("robots.txt").includes(origin+"/sitemap.xml"));
const home=read("index.html");
assert(home.includes('"@type":"WebSite"')&&home.includes('"@type":"Organization"'));
const hub=read("guides/index.html");
for(const slug of ["register-domain-nigeria","shared-hosting-vs-vps","business-email-setup"]){
 assert(urls.includes(origin+"/guides/"+slug+"/"));
 assert(hub.includes('/guides/'+slug+'/'),"Guide must have an internal link");
}
assert(!urls.includes(origin+"/help/"),"Duplicate help alias in sitemap");
console.log("PASS: "+urls.length+" canonical public routes, unique metadata, social image, sitemap, robots, site identity and guide links.");
