/* dev/generate-demo.js — regenerates demo-output/ from sample/sample-brief.json.
 * Developer utility only; the tool itself (index.html) needs no node and no terminal.
 * Usage: node dev/generate-demo.js
 */
var fs = require("fs");
var path = require("path");
var engine = require(path.join(__dirname, "..", "quote-engine.js"));
var brief = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "sample", "sample-brief.json"), "utf8"));
var q = engine.build(brief);
fs.writeFileSync(path.join(__dirname, "..", "demo-output", "sample-quote.html"), engine.renderHTML(q), "utf8");
console.log("demo output regenerated: total", q.total, q.currency);
