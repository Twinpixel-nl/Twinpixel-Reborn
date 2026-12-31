// Optional one-off portfolio capture. No browser dependency in the normal build.
// Run locally with npm install --no-save puppeteer-core@23 @sparticuz/chromium@131
// then node scripts/capture-projects.mjs. Review the images before committing.
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";

const projects = {
  "creationsbyjolan": "https://creationsbyjolan.nl",
  "corecase": "https://corecase.nl",
  "stadspartijwageningen": "https://stadspartijwageningen.nl",
  "tangerine-douhua-e623b8": "https://dewetvanstaal.nl",
  "verlofrechtenurenwijzigingwur": "https://verlofrechtenurenwijzigingwur.netlify.app",
  "jrwageningen": "https://jrwageningen.nl",
  "heldenzorg": "https://heldenzorg.nl",
  "wurvitaliteitspacttool": "https://wurvitaliteitspacttool.netlify.app",
  "slotenmakerzonneberg": "https://slotenmakerzonneberg.nl",
  "voet4u": "https://voet4u.nl",
  "zonneberg-slotenmaker-wageningen": "https://zonnebergslotenmaker.nl",
  "meurs-website": "https://meursmetaaldesign.nl",
  "wurouderschapsverlof": "https://wurouderschapsverlof.netlify.app",
  "globoplanteswebsite": "https://globoplantes.nl",
  "bennekamer": "https://debennekamer.nl",
  "bybrittnails": "https://bybrittnails.nl",
  "wurketenbepalingstool": "https://wurketenbepalingstool.netlify.app",
  "bjornos": "https://bjornos.nl",
  "hettraumavoorbij": "https://hettraumavoorbij.nl",
  "ssocialmediamanager": "https://socialmediamanager.nl",
  "vmh": "https://vmh-hbo.nl",
  "svnull": "https://svnull.nl",
  "optare": "https://wuroptarerekentool.netlify.app"
};
const dir = "dist/project-review";
await mkdir(dir, {recursive: true});
const browser = await puppeteer.launch({
  args: chromium.args.filter(arg => !arg.includes("single-process") && !arg.includes("disable-web-security")),
  executablePath: await chromium.executablePath(),
  env: { HOME:"/tmp", PATH:process.env.PATH, LD_LIBRARY_PATH:process.env.LD_LIBRARY_PATH ?? "" },
  headless: true,
  defaultViewport: { width: 1440, height: 900 }
});
const entries = Object.entries(projects);
const results = [];
async function collect() {
  while (entries.length) {
    const [name, url] = entries.shift();
    const page = await browser.newPage();
    try {
      await page.emulateMediaFeatures([{name: "prefers-reduced-motion", value:"reduce"}]);
      const response = await page.goto(url, {waitUntil:"domcontentloaded",timeout:22000});
      if(!response?.ok()) throw Error("Status " + response?.status());
      if (new URL(page.url()).hostname.replace(/^www\./, "") !== new URL(url).hostname) throw Error("Redirect " + page.url());
      await page.waitForNetworkIdle({timeout:4500}).catch(()=>{});
      await new Promise(resolve=>setTimeout(resolve,2000));
      const image = await page.screenshot({type:"png"});
      await sharp(image).webp({quality:91}).toFile(dir + "/" + name + ".webp");
      const title=await page.title();
      const brief=await page.evaluate(()=>document.body.innerText.trim().slice(0,320));
      results.push({name, url:page.url(),status:response.status(),title,brief});
    } catch (e) {
      results.push({name, url, error:e.message});
    } finally { await page.close(); }
  }
}
try {
  await Promise.all([collect(),collect(),collect()]);
} finally { await browser.close(); }
const escape = s => s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const files = results.filter(r=>!r.error).map(r=>r.name+".webp");
if (files.length) execFileSync("tar",["-czf","portfolio-beelden.tar.gz",...files],{cwd:dir});
await writeFile(dir+"/index.html", '<meta charset="utf-8"><meta name="robots" content="noindex"><title>Controle projectbeelden</title><style>body{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;font:12px system-ui} img{width:100%}a{grid-column:1/-1}</style><a download href="portfolio-beelden.tar.gz">Projectbeelden downloaden</a>'+ results.map(r=>'<div><strong>'+r.name+'</strong> '+ escape(r.error || (r.status+" "+r.title))+(r.error?"":'<img src="'+r.name+'.webp"><details><summary>Tekst</summary>'+escape(r.brief)+'</details>')+'</div>').join(""));
