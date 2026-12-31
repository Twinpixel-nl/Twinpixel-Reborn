// Run after astro build. Check the rendered pages, including CMS content.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { parse } from "parse5";

const site = "https://twinpixel.nl";
const read = path => readFileSync("dist" + path, "utf8");
const locations = path => [...read(path).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const sitemap = new Set(locations("/sitemap-index.xml").flatMap(url => locations(new URL(url).pathname)));
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const titles = new Set(), descriptions = new Set(), pages = new Map(), links = [];
const thumbnails = new Set();
const attr = (node, key) => node?.attrs?.find(a => a.name === key)?.value;
const content = node => node?.childNodes?.map(n => n.value || "").join("").trim();
function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

check(read("/robots.txt").includes("Sitemap: " + site + "/sitemap-index.xml"), "Wrong sitemap in robots.txt");
for (const file of readdirSync("dist", { recursive: true })) {
  const name = "/" + file.replaceAll("\\", "/");
  if (!name.endsWith("/index.html") || /^\/(admin|content-agent)\//.test(name)) continue;
  const path = name.slice(0, -"index.html".length);
  const url = site + path;
  const nodes = [...elements(parse(read(name)))];
  const tags = type => nodes.filter(n => n.tagName === type);
  const meta = key => attr(tags("meta").find(n => [attr(n, "name"), attr(n, "property")].includes(key)), "content");
  pages.set(path, new Set(nodes.map(n => attr(n, "id")).filter(Boolean)));
  const indexable = !meta("robots")?.includes("noindex");
  check(indexable === (path !== "/contact/bedankt/"), path + " robots");
  check(sitemap.has(url) === indexable, path + " sitemap");
  if (!indexable) continue;
  check(tags("main").length === 1 && tags("h1").length === 1, path + " main/h1");
  const title = content(tags("title")[0]), description = meta("description");
  check(title && !titles.has(title), path + " missing or duplicate title");
  check(description && !descriptions.has(description), path + " missing or duplicate description");
  titles.add(title);
  descriptions.add(description);
  const canonical = tags("link").filter(n => attr(n, "rel") === "canonical");
  check(canonical.length === 1 && attr(canonical[0], "href") === url && meta("og:url") === url, path + " canonical/OG URL");
  const graph = tags("script").filter(n => attr(n, "type") === "application/ld+json")
    .flatMap(n => JSON.parse(content(n)));
  check(graph.some(n => n["@id"] === site + "/#organization"), path + " missing business");
  check(path === "/" || graph.some(n => n["@type"] === "BreadcrumbList"), path + " breadcrumbs");

  const asset = src => {
    const target = new URL(src, url);
    if (target.origin === site) check(existsSync("dist" + decodeURIComponent(target.pathname)), path + " missing " + src);
  };
  asset(meta("og:image"));
  if (path.startsWith("/cases/") && path !== "/cases/") {
    const work = graph.find(n => n["@type"] === "CreativeWork");
    check(work?.url === url && work.image === meta("og:image"), path + " case metadata");
    const clients = tags("a").filter(n => attr(n, "data-client") !== undefined);
    const designs = tags("a").filter(n => attr(n, "data-design") !== undefined);
    if (path === "/cases/social-media-manager/") {
      const design = attr(designs[0], "href");
      check(designs.length === 1 && design?.startsWith("/_astro/") && !work?.workExample, "Use a local design for the archived case");
    }
    const expected = {"/cases/wur-hr-tools/":5};
    check(clients.length + designs.length === (expected[path] ?? 1), path + " missing project links");
    const destinations = clients.map(a => attr(a, "href"));
    if (path === "/cases/wur-hr-tools/") {
      const tools = work?.workExample ?? [];
      check(tools.length === 5 && tools.every(t => destinations.includes(t.url)), "WUR metadata and tool links differ");
      check(pages.get(path).has("optare") && destinations.includes("https://wuroptarerekentool.netlify.app/"), "Missing Optare destination");
    }
    if (path === "/cases/zonneberg-slotenmaker/") {
      const arnhem = "https://slotenmakerzonneberg.nl/";
      check(destinations[0] === arnhem && work?.workExample?.url === arnhem, path + " wrong Zonneberg domain");
    }
    check(new Set(destinations).size === destinations.length && destinations.every(h => h?.startsWith("https://")), path + " invalid client links");
  }
  if (path === "/cases/") {
    const brandCards = tags("li").filter(n => attr(n, "data-types")?.split(" ").includes("Huisstijl"));
    const brandLinks = brandCards.map(n => attr([...elements(n)].find(el => el.tagName === "a"), "href"));
    for (const slug of ["meurs-metaaldesign", "by-britt-nails", "jongerenraad-wageningen", "de-wet-van-staal",
      "hettraumavoorbij", "social-media-manager", "bjornos", "sv-null"]) {
      check(brandLinks.filter(link => link === "/cases/" + slug + "/").length === 1, "Missing or duplicate huisstijl: " + slug);
    }
    const list = graph.find(n => n["@type"] === "CollectionPage")?.mainEntity?.itemListElement ?? [];
    const detailUrls = [...sitemap].filter(url => url.startsWith(site + "/cases/") && url !== site + "/cases/");
    check(list.length > 0 && list.length === detailUrls.length && detailUrls.every(url => list.some(entry => entry.url === url)), "Case overview/sitemap mismatch");
  }
  for (const img of tags("img")) {
    const src = attr(img, "src");
    check(src && attr(img, "alt") !== undefined, path + " img src/alt");
    asset(src);
    const variants = attr(img, "srcset")?.split(",").map(v => v.trim().split(/\s+/)[0]) ?? [];
    variants.forEach(asset);
    if (path === "/insights/" && src?.startsWith("/_astro/insight-")) thumbnails.add(variants[0] ?? src);
    check(!src?.startsWith("/uploads/") || !/\.(png|jpe?g|webp)$/i.test(src), path + " original upload in img");
  }
  for (const anchor of tags("a")) {
    const href = attr(anchor, "href");
    if (href) links.push([path, new URL(href, url)]);
  }
}
for (const url of sitemap) check(url.startsWith(site + "/") && pages.has(new URL(url).pathname), "Invalid sitemap URL " + url);
for (const [source, target] of links) {
  if (target.origin !== site) continue;
  const { pathname, hash } = target;
  if (!pages.has(pathname)) check(existsSync("dist" + pathname) && statSync("dist" + pathname).isFile(), source + " → " + pathname);
  else if (hash) check(pages.get(pathname).has(decodeURIComponent(hash.slice(1))), source + " → " + pathname + hash);
}
check(pages.has("/cases/wur-hr-tools/") && !pages.has("/cases/wur-optare/"), "Keep all WUR tools together");
check(pages.has("/") && pages.has("/website-laten-maken-wageningen/"), "Missing core pages");
check(read("/404.html").includes("noindex"), "404 must not be indexed");
console.log({ pages: pages.size, sitemap: sitemap.size, links: links.length, thumbnails: thumbnails.size,
  thumbnailBytes: [...thumbnails].reduce((sum, path) => sum + statSync("dist" + path).size, 0) });
if (errors.length) throw new Error([...new Set(errors)].join("\n"));
