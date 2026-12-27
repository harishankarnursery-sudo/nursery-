// Vercel function: /plant/<slug>  ->  share card (photo + name + price) and redirect to the shop
const PLANTS = require("../plants-data.json");

const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

module.exports = (req, res) => {
  const slug = String(req.query.slug || "").toLowerCase();
  const p = PLANTS.find(x => x.slug === slug);
  const site = "https://harishankarnursery.online";

  if (!p) {
    res.statusCode = 302;
    res.setHeader("Location", site + "/#shop");
    return res.end();
  }

  const url   = site + "/plant/" + p.slug;
  const image = site + "/share-img/" + p.slug + ".jpg";
  const title = p.n + " | From \u20B9" + p.p + " | Harishankar Shah Nursery";
  const desc  = p.d + " \u00B7 From \u20B9" + p.p + " \u00B7 Kandivali East, Mumbai \u00B7 Delivery across Mumbai";
  const go    = site + "/#shop-" + p.k;

  const html = `<!DOCTYPE html><html lang="en-IN"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="Harishankar Shah Nursery">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:secure_url" content="${image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${image}">
<meta http-equiv="refresh" content="0;url=${go}">
<script>location.replace(${JSON.stringify(go)});</script>
</head><body style="font-family:sans-serif;text-align:center;padding:40px">
<p><a href="${go}">${esc(p.n)}</a></p></body></html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  res.statusCode = 200;
  res.end(html);
};
