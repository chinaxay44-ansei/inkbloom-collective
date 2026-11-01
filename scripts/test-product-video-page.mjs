import assert from "node:assert/strict";

const response = await fetch("http://127.0.0.1:5173/portfolio?entryLoader=0");
assert.equal(response.status, 200);
const html = await response.text();
assert.match(html, /aria-label="Product videos"/);
assert.match(html, /product-videos\/video-01\.jpg/);
assert.match(html, /aria-label="Next video"/);
console.log("product video page renders its carousel");
