"use strict";
/* Xgo API Tester Lite v1000.0 — tests. Run: node test.js
   Uses jsdom if available (incl. via NODE_PATH); otherwise pure
   string/logic tests. No network is used by these tests. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = __dirname;
let passed = 0, failed = 0;
const failures = [];
function check(name, cond) {
  if (cond) { passed++; }
  else { failed++; failures.push(name); console.log("FAIL: " + name); }
}
function eq(name, actual, expected) {
  check(name + " (got " + JSON.stringify(actual) + ")", actual === expected);
}
function includes(name, hay, needle) { check(name, String(hay).includes(needle)); }
function excludes(name, hay, needle) { check(name, !String(hay).includes(needle)); }

/* ---- Files: exactly 9 (incl. icon.webp) ---- */
const EXPECTED = ["BRANCH-PROTECTION.md", "CODEOWNERS", "CODE_OF_CONDUCT.md",
  "CONTRIBUTING.md", "LICENSE", "README.md", "icon.webp", "index.html", "test.js"];
const files = fs.readdirSync(dir).filter(f => !f.startsWith(".")).sort();
eq("folder has exactly 9 files", files.length, 9);
EXPECTED.forEach(f => check("file exists: " + f, files.includes(f)));
const read = f => fs.readFileSync(path.join(dir, f), "utf8");
const html = read("index.html"), readme = read("README.md"), license = read("LICENSE");
const contributing = read("CONTRIBUTING.md"), branch = read("BRANCH-PROTECTION.md");
const conduct = read("CODE_OF_CONDUCT.md"), owners = read("CODEOWNERS");

/* ---- Docs / licensing ---- */
includes("LICENSE All Rights Reserved", license, "All Rights Reserved");
includes("LICENSE Joel Garland", license, "Joel Garland");
includes("LICENSE Xgo", license, "Xgo");
includes("README title/version", readme, "Xgo API Tester Lite v1000.0");
includes("README A$20/month", readme, "A$20/month");
includes("README honest: does not call", readme, "does not call");
includes("README never paste secrets", readme.toLowerCase(), "never paste");
includes("README how to run tests", readme, "node test.js");
includes("CONTRIBUTING ask-first", contributing.toLowerCase(), "ask first");
includes("CONTRIBUTING PR-only", contributing.toLowerCase(), "pull request");
includes("CONTRIBUTING moelzy merges", contributing, "moelzy");
includes("BRANCH-PROTECTION mentions main", branch, "main");
includes("BRANCH-PROTECTION approval", branch.toLowerCase(), "approval");
includes("CODE_OF_CONDUCT respectful", conduct.toLowerCase(), "respect");
check("CODEOWNERS non-empty with owner rule", owners.trim().length > 0 && owners.includes("*"));

/* ---- HTML structure ---- */
includes("doctype", html, "<!DOCTYPE html>");
includes("viewport phone-first", html, 'name="viewport"');
includes("title version", html, "Xgo API Tester Lite v1000.0");
includes("left rail nav", html, 'class="rail"');
includes("rail scrolls", html, "overflow-y:auto");
["builder", "headers", "body", "auth", "code", "examples", "guide"].forEach(p => {
  includes("rail button " + p, html, 'data-panel="' + p + '"');
  includes("panel " + p, html, 'id="panel-' + p + '"');
});
["method", "url", "query", "header-rows", "add-header", "clear-headers",
 "body-type", "body", "format-json", "validate-json", "sample-body", "clear-body",
 "auth-type", "auth-placeholder", "auth-header", "auth-user", "clear-auth",
 "code-out", "copy-code", "download-code", "regen", "example-list",
 "clear-all", "go-code", "copy-price", "toast"].forEach(id =>
  includes("element #" + id, html, 'id="' + id + '"'));
["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"].forEach(m =>
  includes("method option " + m, html, "<option>" + m + "</option>"));
["none", "bearer", "basic", "apikey"].forEach(a =>
  includes("auth option " + a, html, 'value="' + a + '"'));
["curl", "fetch", "python"].forEach(l =>
  includes("code tab " + l, html, 'data-lang="' + l + '"'));
includes("A$20/month in page", html, "A$20/month");
includes("honest: does not call/send", html, "does <strong>not</strong> call");
includes("honest: never paste real secrets", html, "Never paste real secrets");
includes("placeholder shown", html, "YOUR_TOKEN_HERE");
includes("dark terminal bg", html, "--bg:#070b10");
includes("box-sizing in line", html, "box-sizing:border-box");
includes("phone media query", html, "@media(max-width:430px)");

/* ---- Offline / no network ---- */
excludes("no external script src", html, "<script src");
check("no stylesheet link (favicon data URI only)", !/<link[^>]+stylesheet/i.test(html));
check("no http href except Stripe/PayPal subscription", !/href\s*=\s*"https?:/i.test(html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g, "")));
check("subscription-only Stripe+PayPal buttons present", html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now'));
check("subscription-only Stripe+PayPal buttons present", html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now'));
check("no http src", !/src\s*=\s*"https?:/i.test(html));
excludes("no @import", html, "@import");
excludes("no XMLHttpRequest", html, "XMLHttpRequest");
excludes("no WebSocket", html, "WebSocket");
excludes("no sendBeacon", html, "sendBeacon");
excludes("no EventSource", html, "EventSource");
eq("fetch( appears once, only in generated-code string",
   (html.match(/fetch\(/g) || []).length, 1);
includes("that fetch is inside a generated string", html, '"const response = await fetch("');

/* ---- Extract and run pure logic ---- */
const scriptMatch = html.match(/<script>([\s\S]*)<\/script>/);
check("inline script found", !!scriptMatch);
const sandbox = { module: { exports: {} }, console };
vm.createContext(sandbox);
vm.runInContext(scriptMatch[1], sandbox);
const api = sandbox.module.exports;
["normalizeMethod", "sanitizePlaceholder", "cleanHeaders", "authHeaders",
 "mergeHeaders", "fullUrl", "hasBody", "shellQuote", "validateUrl",
 "validateBody", "buildCurl", "buildFetch", "buildPython", "generate",
 "formatJson", "stats", "exampleById"].forEach(fn =>
  eq("exports " + fn, typeof api[fn], "function"));
eq("VERSION", api.VERSION, "1000.0");
eq("PRICE", api.PRICE, "A$20/month");
eq("7 methods", api.METHODS.length, 7);

/* normalizeMethod */
eq("method lower -> upper", api.normalizeMethod("post"), "POST");
eq("method trim", api.normalizeMethod("  delete "), "DELETE");
eq("method unknown -> GET", api.normalizeMethod("BREW"), "GET");
eq("method null -> GET", api.normalizeMethod(null), "GET");

/* placeholders */
eq("placeholder clean", api.sanitizePlaceholder("my token!", "X"), "MY_TOKEN");
eq("placeholder empty fallback", api.sanitizePlaceholder("", "YOUR_TOKEN_HERE"), "YOUR_TOKEN_HERE");
eq("placeholder keeps digits/underscore", api.sanitizePlaceholder("key_2", "X"), "KEY_2");

/* headers */
eq("cleanHeaders drops empty keys",
   api.cleanHeaders([{key:" A ",value:" 1 "},{key:"",value:"x"},null]).length, 1);
eq("cleanHeaders trims", api.cleanHeaders([{key:" A ",value:" 1 "}])[0].key, "A");
eq("auth none", api.authHeaders({authType:"none"}).length, 0);
eq("auth bearer", api.authHeaders({authType:"bearer",authPlaceholder:"YOUR_TOKEN_HERE"})[0].value,
   "Bearer YOUR_TOKEN_HERE");
eq("auth apikey name", api.authHeaders({authType:"apikey",authHeader:"X-Key",authPlaceholder:"YOUR_API_KEY"})[0].key, "X-Key");
includes("auth basic placeholder", api.authHeaders({authType:"basic",authUser:"YOUR_USERNAME",authPlaceholder:"YOUR_PASSWORD"})[0].value, "BASE64_OF_YOUR_USERNAME");
eq("merge dedupes case-insensitively",
   api.mergeHeaders({headers:[{key:"accept",value:"a"},{key:"Accept",value:"b"}]}).length, 1);
eq("merge adds auth header",
   api.mergeHeaders({headers:[],authType:"bearer",authPlaceholder:"T"}).length, 1);

/* URL / body helpers */
eq("fullUrl plain", api.fullUrl({url:"https://a.test/x",query:""}), "https://a.test/x");
eq("fullUrl adds ?", api.fullUrl({url:"https://a.test/x",query:"p=1"}), "https://a.test/x?p=1");
eq("fullUrl adds &", api.fullUrl({url:"https://a.test/x?a=1",query:"p=1"}), "https://a.test/x?a=1&p=1");
eq("fullUrl strips leading ?", api.fullUrl({url:"https://a.test/x",query:"?p=1"}), "https://a.test/x?p=1");
check("hasBody POST json", api.hasBody({method:"POST",bodyType:"json",body:"{}"}));
check("hasBody GET excluded", !api.hasBody({method:"GET",bodyType:"json",body:"{}"}));
check("hasBody HEAD excluded", !api.hasBody({method:"HEAD",bodyType:"text",body:"hi"}));
check("hasBody none excluded", !api.hasBody({method:"POST",bodyType:"none",body:"{}"}));
check("hasBody empty excluded", !api.hasBody({method:"POST",bodyType:"json",body:"  "}));
eq("shellQuote plain", api.shellQuote("abc"), "'abc'");
eq("shellQuote escapes quote", api.shellQuote("it's"), "'it'\\''s'");

/* validation */
check("validateUrl ok", api.validateUrl("https://api.example.com/v1").ok);
check("validateUrl empty bad", !api.validateUrl("").ok);
check("validateUrl no scheme bad", !api.validateUrl("api.example.com").ok);
check("validateUrl spaces bad", !api.validateUrl("https://a.test/x y").ok);
check("validateUrl no host bad", !api.validateUrl("https://").ok);
check("validateBody json ok", api.validateBody({method:"POST",bodyType:"json",body:'{"a":1}'}).ok);
check("validateBody json bad", !api.validateBody({method:"POST",bodyType:"json",body:"{a}"}).ok);
check("validateBody form ok", api.validateBody({method:"POST",bodyType:"form",body:"a=1&b=2"}).ok);
check("validateBody form bad", !api.validateBody({method:"POST",bodyType:"form",body:"hello"}).ok);
eq("formatJson pretty", api.formatJson('{"a":1}'), '{\n  "a": 1\n}');
eq("formatJson invalid -> null", api.formatJson("{nope"), null);

/* code generation */
const post = { method:"POST", url:"https://api.example.com/v1/users", query:"",
  headers:[{key:"Content-Type",value:"application/json"}],
  bodyType:"json", body:'{"name":"Ada","active":true}',
  authType:"bearer", authPlaceholder:"YOUR_TOKEN_HERE" };
const curl = api.buildCurl(post);
includes("curl method+url", curl, "curl -X POST 'https://api.example.com/v1/users'");
includes("curl content-type", curl, "-H 'Content-Type: application/json'");
includes("curl auth placeholder", curl, "-H 'Authorization: Bearer YOUR_TOKEN_HERE'");
includes("curl data", curl, "--data-raw '{\"name\":\"Ada\",\"active\":true}'");
const fetchCode = api.buildFetch(post);
includes("fetch call generated", fetchCode, 'await fetch("https://api.example.com/v1/users"');
includes("fetch method", fetchCode, 'method: "POST"');
includes("fetch JSON.stringify body", fetchCode, "body: JSON.stringify({");
includes("fetch logs status", fetchCode, "console.log(response.status)");
const py = api.buildPython(post);
includes("python import", py, "import requests");
includes("python request call", py, "requests.request(method=\"POST\"");
includes("python json payload", py, "json=payload");
includes("python True conversion", py, '"active": True');
includes("python auth placeholder", py, "Bearer YOUR_TOKEN_HERE");
eq("generate curl default", api.generate(post, "curl"), curl);
eq("generate fetch", api.generate(post, "fetch"), fetchCode);
eq("generate python", api.generate(post, "python"), py);
eq("generate unknown -> curl", api.generate(post, "ruby"), curl);

const get = { method:"GET", url:"https://api.example.com/v1/users", query:"page=1",
  headers:[{key:"Accept",value:"application/json"}], bodyType:"json", body:'{"x":1}',
  authType:"none" };
excludes("GET curl omits body", api.buildCurl(get), "--data-raw");
includes("GET curl query in url", api.buildCurl(get), "users?page=1");
excludes("GET fetch omits body", api.buildFetch(get), "body:");
excludes("GET python omits payload", api.buildPython(get), "payload");
const quoted = api.buildCurl({method:"POST",url:"https://a.test/x",headers:[],
  bodyType:"text",body:"it's fine",authType:"none"});
includes("curl escapes quotes in body", quoted, "'it'\\''s fine'");
const textPy = api.buildPython({method:"POST",url:"https://a.test/x",headers:[],
  bodyType:"text",body:"hello",authType:"none"});
includes("python text uses data=", textPy, "data=payload");
includes("python empty headers dict", textPy, "headers = {}");

/* stats + examples */
const st = api.stats(post);
eq("stats method", st.method, "POST");
eq("stats headers incl auth", st.headers, 2);
check("stats bodyChars > 0", st.bodyChars > 0);
eq("stats auth", st.auth, "bearer");
eq("stats no auth", api.stats(get).auth, "None");
eq("5 examples", api.EXAMPLES.length, 5);
api.EXAMPLES.forEach(ex => {
  check("example " + ex.id + " has title/blurb/state", !!(ex.title && ex.blurb && ex.state));
  check("example " + ex.id + " url valid", api.validateUrl(api.fullUrl(ex.state)).ok);
  check("example " + ex.id + " generates all 3",
    ["curl","fetch","python"].every(l => api.generate(ex.state, l).length > 20));
});
eq("exampleById found", api.exampleById("create-user").state.method, "POST");
eq("exampleById missing", api.exampleById("nope"), null);

/* ---- Optional jsdom DOM test ---- */
let JSDOM = null;
try { ({ JSDOM } = require("jsdom")); } catch (e) { /* graceful: pure tests above */ }
if (JSDOM) {
  const dom = new JSDOM(html, { runScripts: "dangerously", url: "https://localhost/" });
  const d = dom.window.document;
  check("jsdom: rail buttons render", d.querySelectorAll(".rail button").length === 7);
  check("jsdom: method chips render", d.querySelectorAll("#method-chips .chip").length === 7);
  check("jsdom: example cards render", d.querySelectorAll("#example-list .card").length === 5);
  d.querySelector('[data-panel="code"]').click();
  check("jsdom: code panel activates", d.getElementById("panel-code").classList.contains("active"));
  includes("jsdom: curl generated", d.getElementById("code-out").textContent, "curl -X GET");
  d.querySelector('[data-lang="python"]').click();
  includes("jsdom: python tab works", d.getElementById("code-out").textContent, "import requests");
  d.querySelector('[data-panel="headers"]').click();
  const before = d.querySelectorAll("#header-rows .hrow").length;
  d.getElementById("add-header").click();
  eq("jsdom: add header row", d.querySelectorAll("#header-rows .hrow").length, before + 1);
  d.querySelector('[data-preset="json"]').click();
  check("jsdom: preset fills a row",
    [...d.querySelectorAll(".h-key")].some(i => i.value === "Content-Type"));
  d.querySelector('[data-panel="body"]').click();
  d.getElementById("sample-body").click();
  includes("jsdom: sample body", d.getElementById("body").value, '"Ada"');
  d.getElementById("format-json").click();
  check("jsdom: format keeps valid JSON", !!JSON.parse(d.getElementById("body").value));
  d.getElementById("clear-body").click();
  eq("jsdom: clear body", d.getElementById("body").value, "");
  console.log("(jsdom DOM tests included)");
} else {
  console.log("(jsdom not available — pure string/logic tests only)");
}

/* Xgo style + picture guide */
;(()=>{const _h=require("fs").readFileSync(__dirname+"/index.html","utf8");const _ok=(c,m)=>{if(!c){console.error("FAIL style: "+m);process.exitCode=1;throw new Error(m);}};
_ok(_h.includes("xgo-watermark"),"watermark");_ok(_h.includes("data:image/webp;base64,"),"embedded icon");_ok(_h.includes('rel="icon"'),"favicon");_ok(_h.includes("AI-generated illustration"),"AI-generated label");_ok(_h.includes("xgo-diagram"),"diagram");_ok(_h.includes("How it works — picture guide"),"picture guide");_ok(_h.includes("Build request")&&_h.includes("Add headers")&&_h.includes("Generate code")&&_h.includes("Copy and run"),"diagram steps");_ok(_h.includes("font-size:15.5px"),"smaller clearer font");_ok(require("fs").existsSync(__dirname+"/icon.webp"),"icon.webp file");})();
check("at least 80 checks ran", passed >= 80);
console.log("\n" + passed + " passed, " + failed + " failed, " + (passed + failed) + " total");
if (failed) { console.log("Failures:\n- " + failures.join("\n- ")); process.exit(1); }
console.log("All tests passed (" + passed + " checks).");
