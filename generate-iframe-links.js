const fs = require("fs");
const path = require("path");

const BASE_URL = "https://tryon-dev.internalsizebay.com";
const TENANT_ID = "7943";
const LANGUAGE = "br";

const inputPath = path.resolve(process.argv[2] || "catalog.json");
const outputPath = path.resolve(process.argv[3] || "iframe-links.json");

function buildIframeUrl(productData, productId) {
  const encodedProductData = encodeURIComponent(JSON.stringify(productData));
  let url = `${BASE_URL}/tryon/index.html?productData=${encodedProductData}`;
  url += `&id=${encodeURIComponent(productId)}`;
  url += `&tenantId=${encodeURIComponent(TENANT_ID)}`;
  url += `&lang=${encodeURIComponent(LANGUAGE)}`;
  return url;
}

function processProduct(product) {
  const productId =
    product.product_id != null ? String(product.product_id) : "";

  const productData = {
    title: product.title,
    product_id: productId,
    image_url: product.image_url,
    inferred_category_group: product.category,
    inferred_gender: product.gender,
    age_group: product.age_group,
    price: product.price || 0,
    product_url: product.permalink,
  };

  return {
    productId,
    iframeUrl: buildIframeUrl(productData, productId),
  };
}

function main() {
  const catalog = JSON.parse(fs.readFileSync(inputPath, "utf-8"));
  if (!Array.isArray(catalog)) {
    throw new Error("Input file must contain a JSON array of products");
  }

  const results = catalog.map(processProduct);

  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));

  console.log(`Processed ${results.length} products.`);
  console.log(`Output written to ${outputPath}`);
}

main();
