import {readFileSync} from "node:fs";
import assert from "node:assert";
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const core=html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const module={exports:{}}; new Function("module","exports",core)(module,module.exports);
const S=module.exports; let n=0; const ok=(c,m)=>{assert.ok(c,m);n++};

ok(!/https?:\/\/cdn|src="http|href="http[^"]*\.css/.test(html),"no CDN");
ok(html.includes("connect-src 'none'"),"CSP blocks network");
ok(S.stripHtml("<p>Hello <b>world</b></p>")==="Hello world","stripHtml");
ok(S.parseHeadings("<h1>A</h1><h2>B</h2>").length===2,"html headings");
ok(S.parseHeadings("# A\n## B")[1].level===2,"md headings");
const links=S.parseLinks('<a href="/x">in</a><a href="https://other.com">out</a>',"https://example.com/p");
ok(links[0].internal&&!links[1].internal,"link classification");
ok(S.parseImages('<img src=a><img src=b alt="cat">')[0].alt===null,"missing alt detected");
ok(S.syllables("running")>=2&&S.syllables("cat")===1,"syllables");
const easy=S.readability("The cat sat. The dog ran. We had fun in the sun all day long.");
const hard=S.readability("Notwithstanding the aforementioned institutional conceptualization, interdisciplinary operationalization necessitates disproportionate administrative reconsideration.");
ok(easy.flesch>hard.flesch,"readability ordering "+easy.flesch+" vs "+hard.flesch);
const ks=S.keywordStats("best running shoes are great. best running shoes win.","best running shoes");
ok(ks.count===2&&ks.density>0,"keyword density");
ok(S.ngrams("red shoes red shoes blue shoes",2,5)[0].phrase==="red shoes","ngrams");
ok(S.pixelWidth("WWWW")>S.pixelWidth("iiii"),"pixel width");
const good=S.audit({url:"https://example.com/best-running-shoes",title:"Best Running Shoes 2026: 9 Tested Picks for Every Runner",
 meta:"Discover the best running shoes of 2026, tested over 500 km. Compare cushioning, grip and price, and find your perfect pair today.",
 keyword:"best running shoes",ogImage:"https://example.com/c.jpg",
 body:"<h1>Best Running Shoes</h1><p>"+"The best running shoes feel light and protect your feet on every run. ".repeat(60)+'</p><h2>Fit</h2><h2>Grip</h2><h3>Trail</h3><a href="/a">a</a><a href="/b">b</a><img alt="shoes">'});
const bad=S.audit({url:"",title:"",meta:"",keyword:"shoes",body:"<p>hi</p>"});
ok(good.score>bad.score+40,`good ${good.score} >> bad ${bad.score}`);
ok(good.score<=100&&bad.score>=0,"score bounds");
ok(Object.keys(good.cats).length===6,"six categories");
ok(good.checks.every(c=>c.fix&&c.max>=c.pts),"every check has a fix");
const opts=S.metaOptions("trail running","beginners",2026);
ok(opts.length===4&&opts.every(o=>o.titleLen>10&&o.metaLen>50),"meta options");
for(const t of ["Article","FAQPage","HowTo","Product","LocalBusiness","BreadcrumbList"]){
  const o=S.buildSchema(t,{name:"Test",author:"Ada",extra:t==="FAQPage"?"Q? | A.":t==="HowTo"?"Step one\nStep two":t==="Product"?"49.99 EUR":t==="BreadcrumbList"?"Home | https://example.com":"Street 1\n+33 1 23"});
  ok(o["@type"]===t&&S.validateSchema(o).length===0,t+" schema valid: "+S.validateSchema(o));
}
ok(S.validateSchema(S.buildSchema("FAQPage",{extra:"no answer"})).length>0,"invalid FAQ flagged");
ok(S.reportMarkdown({title:"T"},good).includes(good.score+"/100"),"markdown report");
ok(S.esc("<script>")==="&lt;script&gt;","escaping");
console.log(`seo-steroid: ${n} tests passed (sample good=${good.score}, bad=${bad.score})`);
