var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _e2, _t2, _a2, _r2, _a_static, n_fn, _r_static, o_fn, l_fn, n_fn2, s_fn, i_fn, _c, _d, _u;
const e = (() => {
  const e2 = (e3) => e3 in globalThis;
  switch (true) {
    case e2("$task"):
      return "Quantumult X";
    case e2("$loon"):
      return "Loon";
    case e2("$rocket"):
      return "Shadowrocket";
    case e2("Egern"):
      return "Egern";
    case Boolean(globalThis.$environment?.["surge-version"]):
      return "Surge";
    case Boolean(globalThis.$environment?.["stash-version"]):
      return "Stash";
    case e2("Cloudflare"):
      return "Worker";
    case Boolean(globalThis.process?.versions?.node):
      return "Node.js";
    default:
      return;
  }
})();
const _t = class _t {
  static error(...a2) {
    if (!(__privateGet(_t, _r2) < 1)) {
      switch (e) {
        case "Surge":
        case "Loon":
        case "Stash":
        case "Egern":
        case "Shadowrocket":
        case "Quantumult X":
        default:
          a2 = a2.map((e2) => ` ${e2}`);
          break;
        case "Worker":
        case "Node.js":
          a2 = a2.map((e2) => ` ${e2?.stack ?? e2}`);
      }
      _t.log(...a2);
    }
  }
  static info(...e2) {
    __privateGet(_t, _r2) < 3 || (e2 = e2.map((e3) => ` ${e3}`), _t.log(...e2));
  }
  static get logLevel() {
    switch (__privateGet(_t, _r2)) {
      case 0:
        return "OFF";
      case 1:
        return "ERROR";
      case 2:
        return "WARN";
      case 3:
      default:
        return "INFO";
      case 4:
        return "DEBUG";
      case 5:
        return "ALL";
    }
  }
  static set logLevel(e2) {
    switch (typeof e2) {
      case "string":
        e2 = e2.toLowerCase();
        break;
      case "number":
        break;
      default:
        e2 = "warn";
    }
    switch (e2) {
      case 0:
      case "off":
        __privateSet(_t, _r2, 0);
        break;
      case 1:
      case "error":
        __privateSet(_t, _r2, 1);
        break;
      case 2:
      case "warn":
      case "warning":
      default:
        __privateSet(_t, _r2, 2);
        break;
      case 3:
      case "info":
        __privateSet(_t, _r2, 3);
        break;
      case 4:
      case "debug":
        __privateSet(_t, _r2, 4);
        break;
      case 5:
      case "all":
        __privateSet(_t, _r2, 5);
    }
  }
  static warn(...e2) {
    __privateGet(_t, _r2) < 2 || (e2 = e2.map((e3) => ` ${e3}`), _t.log(...e2));
  }
};
_e2 = new WeakMap();
_t2 = new WeakMap();
_a2 = new WeakMap();
_r2 = new WeakMap();
__privateAdd(_t, _e2, /* @__PURE__ */ new Map([]));
__privateAdd(_t, _t2, []);
__privateAdd(_t, _a2, /* @__PURE__ */ new Map([]));
__publicField(_t, "clear", () => {
});
__publicField(_t, "count", (e2 = "default") => {
  switch (__privateGet(_t, _e2).has(e2)) {
    case true:
      __privateGet(_t, _e2).set(e2, __privateGet(_t, _e2).get(e2) + 1);
      break;
    case false:
      __privateGet(_t, _e2).set(e2, 0);
  }
  _t.log(`${e2}: ${__privateGet(_t, _e2).get(e2)}`);
});
__publicField(_t, "countReset", (e2 = "default") => {
  switch (__privateGet(_t, _e2).has(e2)) {
    case true:
      __privateGet(_t, _e2).set(e2, 0), _t.log(`${e2}: ${__privateGet(_t, _e2).get(e2)}`);
      break;
    case false:
      _t.warn(`Counter "${e2}" doesn\u2019t exist`);
  }
});
__publicField(_t, "debug", (...e2) => {
  __privateGet(_t, _r2) < 4 || (e2 = e2.map((e3) => ` ${e3}`), _t.log(...e2));
});
__publicField(_t, "exception", (...e2) => _t.error(...e2));
__publicField(_t, "group", (e2) => __privateGet(_t, _t2).unshift(e2));
__publicField(_t, "groupEnd", () => __privateGet(_t, _t2).shift());
__privateAdd(_t, _r2, 3);
__publicField(_t, "log", (...e2) => {
  0 !== __privateGet(_t, _r2) && (e2 = e2.flatMap((e3) => {
    switch (typeof e3) {
      case "object":
        return [JSON.stringify(e3)];
      case "bigint":
      case "number":
      case "boolean":
        return [e3.toString()];
      case "string":
        return e3.split(/\r?\n/u);
      default:
        return [e3];
    }
  }), __privateGet(_t, _t2).forEach((t2) => {
    (e2 = e2.map((e3) => `  ${e3}`)).unshift(` ${t2}:`);
  }), e2 = ["", ...e2], console.log(e2.join("\n")));
});
__publicField(_t, "time", (e2 = "default") => __privateGet(_t, _a2).set(e2, Date.now()));
__publicField(_t, "timeEnd", (e2 = "default") => __privateGet(_t, _a2).delete(e2));
__publicField(_t, "timeLog", (e2 = "default") => {
  const a2 = __privateGet(_t, _a2).get(e2);
  a2 ? _t.log(`${e2}: ${Date.now() - a2}ms`) : _t.warn(`Timer "${e2}" doesn\u2019t exist`);
});
let t = _t;
const _a = class _a {
  static escape(e2) {
    const t2 = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return e2.replace(/[&<>"']/g, (e3) => t2[e3]);
  }
  static get(e2 = {}, t2 = "", r2 = void 0) {
    Array.isArray(t2) || (t2 = _a.toPath(t2));
    const n2 = t2.reduce((e3, t3) => Object(e3)[t3], e2);
    return void 0 === n2 ? r2 : n2;
  }
  static merge(e2, ...t2) {
    var _a3, _b;
    if (null == e2) return e2;
    for (const r2 of t2) if (null != r2) for (const t3 of Object.keys(r2)) {
      const n2 = r2[t3], i2 = e2[t3];
      switch (true) {
        case (__privateMethod(_a3 = _a, _a_static, n_fn).call(_a3, n2) && __privateMethod(_b = _a, _a_static, n_fn).call(_b, i2)):
          e2[t3] = _a.merge(i2, n2);
          break;
        case (n2 instanceof Map && i2 instanceof Map):
          if (n2.size > 0) for (const [e3, t4] of n2) i2.set(e3, t4);
          break;
        case (n2 instanceof Set && i2 instanceof Set):
          if (n2.size > 0) for (const e3 of n2) i2.add(e3);
          break;
        case (Array.isArray(n2) && 0 === n2.length && void 0 !== i2):
        case (n2 instanceof Map && 0 === n2.size && void 0 !== i2):
        case (n2 instanceof Set && 0 === n2.size && void 0 !== i2):
          break;
        case void 0 !== n2:
          e2[t3] = n2;
      }
    }
    return e2;
  }
  static omit(e2 = {}, t2 = []) {
    return Array.isArray(t2) || (t2 = [t2.toString()]), t2.forEach((t3) => _a.unset(e2, t3)), e2;
  }
  static pick(e2 = {}, t2 = []) {
    Array.isArray(t2) || (t2 = [t2.toString()]);
    const a2 = Object.entries(e2).filter(([e3, a3]) => t2.includes(e3));
    return Object.fromEntries(a2);
  }
  static set(e2, t2, r2) {
    return Array.isArray(t2) || (t2 = _a.toPath(t2)), t2.slice(0, -1).reduce((e3, a2, r3) => Object(e3[a2]) === e3[a2] ? e3[a2] : e3[a2] = /^\d+$/.test(t2[r3 + 1]) ? [] : {}, e2)[t2[t2.length - 1]] = r2, e2;
  }
  static toPath(e2) {
    return e2.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
  }
  static unescape(e2) {
    const t2 = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };
    return e2.replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g, (e3) => t2[e3]);
  }
  static unset(e2 = {}, t2 = "") {
    Array.isArray(t2) || (t2 = _a.toPath(t2));
    return t2.reduce((e3, a2, r2) => r2 === t2.length - 1 ? (delete e3[a2], true) : Object(e3)[a2], e2);
  }
};
_a_static = new WeakSet();
n_fn = function(e2) {
  if (null === e2 || "object" != typeof e2) return false;
  const t2 = Object.getPrototypeOf(e2);
  return null === t2 || t2 === Object.prototype;
};
__privateAdd(_a, _a_static);
let a = _a;
const _r = class _r {
  static parse(e2) {
    let t2 = {};
    switch (typeof e2) {
      case "string": {
        const n2 = e2.replace(/^\?/, "");
        if (!n2) break;
        const i2 = Object.fromEntries(n2.split("&").filter(Boolean).map((e3) => {
          var _a3, _b;
          const [t3 = "", a2 = ""] = e3.split("=", 2);
          return [__privateMethod(_a3 = _r, _r_static, i_fn).call(_a3, t3).replace(/\[([^\[\]]+)\]/g, ".$1"), __privateMethod(_b = _r, _r_static, i_fn).call(_b, a2).replace(/\"/g, "")];
        }));
        Object.keys(i2).forEach((e3) => a.set(t2, e3, i2[e3]));
        break;
      }
      case "object":
        switch (e2) {
          case null:
            break;
          default: {
            const r2 = {};
            Object.keys(e2).forEach((t3) => a.set(r2, t3, e2[t3])), t2 = r2;
            break;
          }
        }
        break;
      case "undefined":
        t2 = {};
    }
    return t2;
  }
  static stringify(e2 = {}) {
    if (!e2 || "object" != typeof e2) return "";
    const t2 = [];
    return Object.keys(e2).forEach((a2) => {
      var _a3;
      return __privateMethod(_a3 = _r, _r_static, o_fn).call(_a3, e2, a2, t2);
    }), 0 === t2.length ? "" : t2.map(([e3, t3]) => {
      var _a3, _b, _c2;
      return `${__privateMethod(_b = _r, _r_static, s_fn).call(_b, __privateMethod(_a3 = _r, _r_static, l_fn).call(_a3, e3))}=${__privateMethod(_c2 = _r, _r_static, s_fn).call(_c2, t3)}`;
    }).join("&");
  }
};
_r_static = new WeakSet();
o_fn = function(e2, t2, n2) {
  var _a3;
  const i2 = a.get(e2, t2);
  void 0 !== i2 && (null !== i2 ? Array.isArray(i2) ? i2.forEach((a2, i3) => {
    var _a4;
    void 0 !== a2 && __privateMethod(_a4 = _r, _r_static, o_fn).call(_a4, e2, `${t2}[${i3}]`, n2);
  }) : __privateMethod(_a3 = _r, _r_static, n_fn2).call(_a3, i2) ? Object.keys(i2).forEach((a2) => {
    var _a4;
    return __privateMethod(_a4 = _r, _r_static, o_fn).call(_a4, e2, `${t2}.${a2}`, n2);
  }) : n2.push([t2, String(i2)]) : n2.push([t2, ""]));
};
l_fn = function(e2) {
  const [t2, ...r2] = a.toPath(e2);
  return r2.reduce((e3, t3) => /^\d+$/.test(t3) ? `${e3}[${t3}]` : `${e3}.${t3}`, t2);
};
n_fn2 = function(e2) {
  if (null === e2 || "object" != typeof e2 || Array.isArray(e2)) return false;
  const t2 = Object.getPrototypeOf(e2);
  return null === t2 || t2 === Object.prototype;
};
s_fn = function(e2) {
  return encodeURIComponent(e2);
};
i_fn = function(e2) {
  return decodeURIComponent(e2.replace(/\+/g, " "));
};
__privateAdd(_r, _r_static);
let r = _r;
t.debug(" $argument"), globalThis.$argument = r.parse(globalThis.$argument), globalThis.$argument.LogLevel && (t.logLevel = globalThis.$argument.LogLevel), t.debug(" $argument", `$argument: ${JSON.stringify(globalThis.$argument)}`);
const n = { 100: "Continue", 101: "Switching Protocols", 102: "Processing", 103: "Early Hints", 200: "OK", 201: "Created", 202: "Accepted", 203: "Non-Authoritative Information", 204: "No Content", 205: "Reset Content", 206: "Partial Content", 207: "Multi-Status", 208: "Already Reported", 226: "IM Used", 300: "Multiple Choices", 301: "Moved Permanently", 302: "Found", 304: "Not Modified", 307: "Temporary Redirect", 308: "Permanent Redirect", 400: "Bad Request", 401: "Unauthorized", 402: "Payment Required", 403: "Forbidden", 404: "Not Found", 405: "Method Not Allowed", 406: "Not Acceptable", 407: "Proxy Authentication Required", 408: "Request Timeout", 409: "Conflict", 410: "Gone", 411: "Length Required", 412: "Precondition Failed", 413: "Content Too Large", 414: "URI Too Long", 415: "Unsupported Media Type", 416: "Range Not Satisfiable", 417: "Expectation Failed", 418: "I'm a teapot", 421: "Misdirected Request", 422: "Unprocessable Entity", 423: "Locked", 424: "Failed Dependency", 425: "Too Early", 426: "Upgrade Required", 428: "Precondition Required", 429: "Too Many Requests", 431: "Request Header Fields Too Large", 451: "Unavailable For Legal Reasons", 500: "Internal Server Error", 501: "Not Implemented", 502: "Bad Gateway", 503: "Service Unavailable", 504: "Gateway Timeout", 505: "HTTP Version Not Supported", 506: "Variant Also Negotiates", 507: "Insufficient Storage", 508: "Loop Detected", 510: "Not Extended", 511: "Network Authentication Required" };
function i(r2 = {}) {
  switch (e) {
    case "Surge":
      r2.policy && a.set(r2, "headers.X-Surge-Policy", r2.policy), t.log(" \u6267\u884C\u7ED3\u675F!", ` ${(/* @__PURE__ */ new Date()).getTime() / 1e3 - $script.startTime} \u79D2`), $done(r2);
      break;
    case "Loon":
      r2.policy && (r2.node = r2.policy), t.log(" \u6267\u884C\u7ED3\u675F!", ` ${(/* @__PURE__ */ new Date() - $script.startTime) / 1e3} \u79D2`), $done(r2);
      break;
    case "Stash":
      r2.policy && a.set(r2, "headers.X-Stash-Selected-Proxy", encodeURI(r2.policy)), t.log(" \u6267\u884C\u7ED3\u675F!", ` ${(/* @__PURE__ */ new Date() - $script.startTime) / 1e3} \u79D2`), $done(r2);
      break;
    case "Egern":
    case "Shadowrocket":
      t.log(" \u6267\u884C\u7ED3\u675F!"), $done(r2);
      break;
    case "Quantumult X":
      switch (r2.policy && a.set(r2, "opts.policy", r2.policy), typeof (r2 = a.pick(r2, ["status", "url", "headers", "body", "bodyBytes"])).status) {
        case "number":
          r2.status = `HTTP/1.1 ${r2.status} ${n[r2.status]}`;
          break;
        case "string":
        case "undefined":
          break;
        default:
          throw new TypeError(`${Function.name}: \u53C2\u6570\u7C7B\u578B\u9519\u8BEF, status \u5FC5\u987B\u4E3A\u6570\u5B57\u6216\u5B57\u7B26\u4E32`);
      }
      r2.body instanceof ArrayBuffer ? (r2.bodyBytes = r2.body, r2.body = void 0) : ArrayBuffer.isView(r2.body) ? (r2.bodyBytes = r2.body.buffer.slice(r2.body.byteOffset, r2.body.byteLength + r2.body.byteOffset), r2.body = void 0) : r2.body && (r2.bodyBytes = void 0), t.log(" \u6267\u884C\u7ED3\u675F!"), $done(r2);
      break;
    case "Worker":
    default:
      t.log(" \u6267\u884C\u7ED3\u675F!");
      break;
    case "Node.js":
      t.log(" \u6267\u884C\u7ED3\u675F!"), process.exit(1);
  }
}
const _o = class _o {
  static getItem(t2, r2 = null) {
    var _a3;
    let n2 = r2;
    switch (t2.startsWith("@")) {
      case true: {
        const { key: e2, path: r3 } = t2.match(__privateGet(_o, _c))?.groups;
        t2 = e2;
        let i2 = _o.getItem(t2, {});
        "object" != typeof i2 && (i2 = {}), n2 = a.get(i2, r3);
        try {
          n2 = JSON.parse(n2);
        } catch {
        }
        break;
      }
      default:
        switch (e) {
          case "Surge":
          case "Loon":
          case "Stash":
          case "Egern":
          case "Shadowrocket":
            n2 = $persistentStore.read(t2);
            break;
          case "Quantumult X":
            n2 = $prefs.valueForKey(t2);
            break;
          case "Worker":
            _o.data = _o.data ?? {}, n2 = _o.data[t2];
            break;
          case "Node.js":
            _o.data = __privateGet(_a3 = _o, _d).call(_a3, _o.dataFile), n2 = _o.data?.[t2];
            break;
          default:
            n2 = _o.data?.[t2] || null;
        }
        try {
          n2 = JSON.parse(n2);
        } catch {
        }
    }
    return n2 ?? r2;
  }
  static setItem(t2 = new String(), r2 = new String()) {
    var _a3, _b;
    let n2 = false;
    if ("object" == typeof r2) r2 = JSON.stringify(r2);
    else r2 = String(r2);
    switch (t2.startsWith("@")) {
      case true: {
        const { key: e2, path: i2 } = t2.match(__privateGet(_o, _c))?.groups;
        t2 = e2;
        let s2 = _o.getItem(t2, {});
        "object" != typeof s2 && (s2 = {}), a.set(s2, i2, r2), n2 = _o.setItem(t2, s2);
        break;
      }
      default:
        switch (e) {
          case "Surge":
          case "Loon":
          case "Stash":
          case "Egern":
          case "Shadowrocket":
            n2 = $persistentStore.write(r2, t2);
            break;
          case "Quantumult X":
            n2 = $prefs.setValueForKey(r2, t2);
            break;
          case "Worker":
            _o.data = _o.data ?? {}, _o.data[t2] = r2, n2 = true;
            break;
          case "Node.js":
            _o.data = __privateGet(_a3 = _o, _d).call(_a3, _o.dataFile), _o.data[t2] = r2, __privateGet(_b = _o, _u).call(_b, _o.dataFile), n2 = true;
            break;
          default:
            n2 = _o.data?.[t2] || null;
        }
    }
    return n2;
  }
  static removeItem(t2) {
    var _a3, _b;
    let r2 = false;
    switch (t2.startsWith("@")) {
      case true: {
        const { key: e2, path: n2 } = t2.match(__privateGet(_o, _c))?.groups;
        t2 = e2;
        let i2 = _o.getItem(t2);
        "object" != typeof i2 && (i2 = {}), a.unset(i2, n2), r2 = _o.setItem(t2, i2);
        break;
      }
      default:
        switch (e) {
          case "Surge":
            r2 = $persistentStore.write(null, t2);
            break;
          case "Loon":
          case "Stash":
          case "Egern":
          case "Shadowrocket":
          default:
            r2 = false;
            break;
          case "Quantumult X":
            r2 = $prefs.removeValueForKey(t2);
            break;
          case "Worker":
            _o.data = _o.data ?? {}, delete _o.data[t2], r2 = true;
            break;
          case "Node.js":
            _o.data = __privateGet(_a3 = _o, _d).call(_a3, _o.dataFile), delete _o.data[t2], __privateGet(_b = _o, _u).call(_b, _o.dataFile), r2 = true;
        }
    }
    return r2;
  }
  static clear() {
    var _a3, _b;
    let t2 = false;
    switch (e) {
      case "Surge":
      case "Loon":
      case "Stash":
      case "Egern":
      case "Shadowrocket":
      default:
        t2 = false;
        break;
      case "Quantumult X":
        t2 = $prefs.removeAllValues();
        break;
      case "Worker":
        _o.data = {}, t2 = true;
        break;
      case "Node.js":
        _o.data = __privateGet(_a3 = _o, _d).call(_a3, _o.dataFile), _o.data = {}, __privateGet(_b = _o, _u).call(_b, _o.dataFile), t2 = true;
    }
    return t2;
  }
};
_c = new WeakMap();
_d = new WeakMap();
_u = new WeakMap();
__publicField(_o, "data", null);
__publicField(_o, "dataFile", "box.dat");
__privateAdd(_o, _c, /^@(?<key>[^.]+)(?:\.(?<path>.*))?$/);
__privateAdd(_o, _d, (t2) => {
  if ("Node.js" !== e) return {};
  {
    _o.fs = _o.fs ? _o.fs : require("fs"), _o.path = _o.path ? _o.path : require("path");
    const e2 = _o.path.resolve(t2), a2 = _o.path.resolve(process.cwd(), t2), r2 = _o.fs.existsSync(e2), n2 = !r2 && _o.fs.existsSync(a2);
    if (!r2 && !n2) return {};
    {
      const t3 = r2 ? e2 : a2;
      try {
        return JSON.parse(_o.fs.readFileSync(t3));
      } catch (e3) {
        return {};
      }
    }
  }
});
__privateAdd(_o, _u, (t2 = _o.dataFile) => {
  if ("Node.js" === e) {
    _o.fs = _o.fs ? _o.fs : require("fs"), _o.path = _o.path ? _o.path : require("path");
    const e2 = _o.path.resolve(t2), a2 = _o.path.resolve(process.cwd(), t2), r2 = _o.fs.existsSync(e2), n2 = !r2 && _o.fs.existsSync(a2), i2 = JSON.stringify(_o.data);
    r2 ? _o.fs.writeFileSync(e2, i2) : n2 ? _o.fs.writeFileSync(a2, i2) : _o.fs.writeFileSync(e2, i2);
  }
});
let o = _o;
function s(e2) {
  let t2 = e2.length;
  for (; --t2 >= 0; ) e2[t2] = 0;
}
s(new Array(576));
s(new Array(60));
s(new Array(512));
s(new Array(256));
s(new Array(29));
s(new Array(30));
var l = (e2, t2, a2, r2) => {
  let n2 = 65535 & e2, i2 = e2 >>> 16 & 65535, o2 = 0;
  for (; 0 !== a2; ) {
    o2 = a2 > 2e3 ? 2e3 : a2, a2 -= o2;
    do {
      n2 = n2 + t2[r2++] | 0, i2 = i2 + n2 | 0;
    } while (--o2);
    n2 %= 65521, i2 %= 65521;
  }
  return n2 | i2 << 16;
};
const c = new Uint32Array((() => {
  let e2, t2 = [];
  for (var a2 = 0; a2 < 256; a2++) {
    e2 = a2;
    for (var r2 = 0; r2 < 8; r2++) e2 = 1 & e2 ? 3988292384 ^ e2 >>> 1 : e2 >>> 1;
    t2[a2] = e2;
  }
  return t2;
})());
var d = (e2, t2, a2, r2) => {
  const n2 = c, i2 = r2 + a2;
  e2 ^= -1;
  for (let a3 = r2; a3 < i2; a3++) e2 = e2 >>> 8 ^ n2[255 & (e2 ^ t2[a3])];
  return -1 ^ e2;
}, u = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" }, f = { Z_NO_FLUSH: 0, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_MEM_ERROR: -4, Z_BUF_ERROR: -5, Z_DEFLATED: 8 };
const h = (e2, t2) => Object.prototype.hasOwnProperty.call(e2, t2);
var w = function(e2) {
  const t2 = Array.prototype.slice.call(arguments, 1);
  for (; t2.length; ) {
    const a2 = t2.shift();
    if (a2) {
      if ("object" != typeof a2) throw new TypeError(a2 + "must be non-object");
      for (const t3 in a2) h(a2, t3) && (e2[t3] = a2[t3]);
    }
  }
  return e2;
}, g = (e2) => {
  let t2 = 0;
  for (let a3 = 0, r2 = e2.length; a3 < r2; a3++) t2 += e2[a3].length;
  const a2 = new Uint8Array(t2);
  for (let t3 = 0, r2 = 0, n2 = e2.length; t3 < n2; t3++) {
    let n3 = e2[t3];
    a2.set(n3, r2), r2 += n3.length;
  }
  return a2;
};
let p = true;
try {
  String.fromCharCode.apply(null, new Uint8Array(1));
} catch (e2) {
  p = false;
}
const b = new Uint8Array(256);
for (let e2 = 0; e2 < 256; e2++) b[e2] = e2 >= 252 ? 6 : e2 >= 248 ? 5 : e2 >= 240 ? 4 : e2 >= 224 ? 3 : e2 >= 192 ? 2 : 1;
b[254] = b[255] = 1;
var m = (e2) => {
  if ("function" == typeof TextEncoder && TextEncoder.prototype.encode) return new TextEncoder().encode(e2);
  let t2, a2, r2, n2, i2, o2 = e2.length, s2 = 0;
  for (n2 = 0; n2 < o2; n2++) a2 = e2.charCodeAt(n2), 55296 == (64512 & a2) && n2 + 1 < o2 && (r2 = e2.charCodeAt(n2 + 1), 56320 == (64512 & r2) && (a2 = 65536 + (a2 - 55296 << 10) + (r2 - 56320), n2++)), s2 += a2 < 128 ? 1 : a2 < 2048 ? 2 : a2 < 65536 ? 3 : 4;
  for (t2 = new Uint8Array(s2), i2 = 0, n2 = 0; i2 < s2; n2++) a2 = e2.charCodeAt(n2), 55296 == (64512 & a2) && n2 + 1 < o2 && (r2 = e2.charCodeAt(n2 + 1), 56320 == (64512 & r2) && (a2 = 65536 + (a2 - 55296 << 10) + (r2 - 56320), n2++)), a2 < 128 ? t2[i2++] = a2 : a2 < 2048 ? (t2[i2++] = 192 | a2 >>> 6, t2[i2++] = 128 | 63 & a2) : a2 < 65536 ? (t2[i2++] = 224 | a2 >>> 12, t2[i2++] = 128 | a2 >>> 6 & 63, t2[i2++] = 128 | 63 & a2) : (t2[i2++] = 240 | a2 >>> 18, t2[i2++] = 128 | a2 >>> 12 & 63, t2[i2++] = 128 | a2 >>> 6 & 63, t2[i2++] = 128 | 63 & a2);
  return t2;
}, y = (e2, t2) => {
  const a2 = t2 || e2.length;
  if ("function" == typeof TextDecoder && TextDecoder.prototype.decode) return new TextDecoder().decode(e2.subarray(0, t2));
  let r2, n2;
  const i2 = new Array(2 * a2);
  for (n2 = 0, r2 = 0; r2 < a2; ) {
    let t3 = e2[r2++];
    if (t3 < 128) {
      i2[n2++] = t3;
      continue;
    }
    let o2 = b[t3];
    if (o2 > 4) i2[n2++] = 65533, r2 += o2 - 1;
    else {
      for (t3 &= 2 === o2 ? 31 : 3 === o2 ? 15 : 7; o2 > 1 && r2 < a2; ) t3 = t3 << 6 | 63 & e2[r2++], o2--;
      o2 > 1 ? i2[n2++] = 65533 : t3 < 65536 ? i2[n2++] = t3 : (t3 -= 65536, i2[n2++] = 55296 | t3 >> 10 & 1023, i2[n2++] = 56320 | 1023 & t3);
    }
  }
  return ((e3, t3) => {
    if (t3 < 65534 && e3.subarray && p) return String.fromCharCode.apply(null, e3.length === t3 ? e3 : e3.subarray(0, t3));
    let a3 = "";
    for (let r3 = 0; r3 < t3; r3++) a3 += String.fromCharCode(e3[r3]);
    return a3;
  })(i2, n2);
}, k = (e2, t2) => {
  (t2 = t2 || e2.length) > e2.length && (t2 = e2.length);
  let a2 = t2 - 1;
  for (; a2 >= 0 && 128 == (192 & e2[a2]); ) a2--;
  return a2 < 0 || 0 === a2 ? t2 : a2 + b[e2[a2]] > t2 ? a2 : t2;
};
var v = function() {
  this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
};
const _ = 16209;
var x = function(e2, t2) {
  let a2, r2, n2, i2, o2, s2, l2, c2, d2, u2, f2, h2, w2, g2, p2, b2, m2, y2, k2, v2, x2, E2, A2, $2;
  const R2 = e2.state;
  a2 = e2.next_in, A2 = e2.input, r2 = a2 + (e2.avail_in - 5), n2 = e2.next_out, $2 = e2.output, i2 = n2 - (t2 - e2.avail_out), o2 = n2 + (e2.avail_out - 257), s2 = R2.dmax, l2 = R2.wsize, c2 = R2.whave, d2 = R2.wnext, u2 = R2.window, f2 = R2.hold, h2 = R2.bits, w2 = R2.lencode, g2 = R2.distcode, p2 = (1 << R2.lenbits) - 1, b2 = (1 << R2.distbits) - 1;
  e: do {
    h2 < 15 && (f2 += A2[a2++] << h2, h2 += 8, f2 += A2[a2++] << h2, h2 += 8), m2 = w2[f2 & p2];
    t: for (; ; ) {
      if (y2 = m2 >>> 24, f2 >>>= y2, h2 -= y2, y2 = m2 >>> 16 & 255, 0 === y2) $2[n2++] = 65535 & m2;
      else {
        if (!(16 & y2)) {
          if (64 & y2) {
            if (32 & y2) {
              R2.mode = 16191;
              break e;
            }
            e2.msg = "invalid literal/length code", R2.mode = _;
            break e;
          }
          m2 = w2[(65535 & m2) + (f2 & (1 << y2) - 1)];
          continue t;
        }
        for (k2 = 65535 & m2, y2 &= 15, y2 && (h2 < y2 && (f2 += A2[a2++] << h2, h2 += 8), k2 += f2 & (1 << y2) - 1, f2 >>>= y2, h2 -= y2), h2 < 15 && (f2 += A2[a2++] << h2, h2 += 8, f2 += A2[a2++] << h2, h2 += 8), m2 = g2[f2 & b2]; ; ) {
          if (y2 = m2 >>> 24, f2 >>>= y2, h2 -= y2, y2 = m2 >>> 16 & 255, 16 & y2) {
            if (v2 = 65535 & m2, y2 &= 15, h2 < y2 && (f2 += A2[a2++] << h2, h2 += 8, h2 < y2 && (f2 += A2[a2++] << h2, h2 += 8)), v2 += f2 & (1 << y2) - 1, v2 > s2) {
              e2.msg = "invalid distance too far back", R2.mode = _;
              break e;
            }
            if (f2 >>>= y2, h2 -= y2, y2 = n2 - i2, v2 > y2) {
              if (y2 = v2 - y2, y2 > c2 && R2.sane) {
                e2.msg = "invalid distance too far back", R2.mode = _;
                break e;
              }
              if (x2 = 0, E2 = u2, 0 === d2) {
                if (x2 += l2 - y2, y2 < k2) {
                  k2 -= y2;
                  do {
                    $2[n2++] = u2[x2++];
                  } while (--y2);
                  x2 = n2 - v2, E2 = $2;
                }
              } else if (d2 < y2) {
                if (x2 += l2 + d2 - y2, y2 -= d2, y2 < k2) {
                  k2 -= y2;
                  do {
                    $2[n2++] = u2[x2++];
                  } while (--y2);
                  if (x2 = 0, d2 < k2) {
                    y2 = d2, k2 -= y2;
                    do {
                      $2[n2++] = u2[x2++];
                    } while (--y2);
                    x2 = n2 - v2, E2 = $2;
                  }
                }
              } else if (x2 += d2 - y2, y2 < k2) {
                k2 -= y2;
                do {
                  $2[n2++] = u2[x2++];
                } while (--y2);
                x2 = n2 - v2, E2 = $2;
              }
              for (; k2 > 2; ) $2[n2++] = E2[x2++], $2[n2++] = E2[x2++], $2[n2++] = E2[x2++], k2 -= 3;
              k2 && ($2[n2++] = E2[x2++], k2 > 1 && ($2[n2++] = E2[x2++]));
            } else {
              x2 = n2 - v2;
              do {
                $2[n2++] = $2[x2++], $2[n2++] = $2[x2++], $2[n2++] = $2[x2++], k2 -= 3;
              } while (k2 > 2);
              k2 && ($2[n2++] = $2[x2++], k2 > 1 && ($2[n2++] = $2[x2++]));
            }
            break;
          }
          if (64 & y2) {
            e2.msg = "invalid distance code", R2.mode = _;
            break e;
          }
          m2 = g2[(65535 & m2) + (f2 & (1 << y2) - 1)];
        }
      }
      break;
    }
  } while (a2 < r2 && n2 < o2);
  k2 = h2 >> 3, a2 -= k2, h2 -= k2 << 3, f2 &= (1 << h2) - 1, e2.next_in = a2, e2.next_out = n2, e2.avail_in = a2 < r2 ? r2 - a2 + 5 : 5 - (a2 - r2), e2.avail_out = n2 < o2 ? o2 - n2 + 257 : 257 - (n2 - o2), R2.hold = f2, R2.bits = h2;
};
const E = 15, A = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]), $ = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 199, 75]), R = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]), S = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
var T = (e2, t2, a2, r2, n2, i2, o2, s2) => {
  const l2 = s2.bits;
  let c2, d2, u2, f2, h2, w2, g2 = 0, p2 = 0, b2 = 0, m2 = 0, y2 = 0, k2 = 0, v2 = 0, _2 = 0, x2 = 0, T2 = 0, N2 = null;
  const M2 = new Uint16Array(16), O2 = new Uint16Array(16);
  let j2, F2, I2, L2 = null;
  for (g2 = 0; g2 <= E; g2++) M2[g2] = 0;
  for (p2 = 0; p2 < r2; p2++) M2[t2[a2 + p2]]++;
  for (y2 = l2, m2 = E; m2 >= 1 && 0 === M2[m2]; m2--) ;
  if (y2 > m2 && (y2 = m2), 0 === m2) return n2[i2++] = 20971520, n2[i2++] = 20971520, s2.bits = 1, 0;
  for (b2 = 1; b2 < m2 && 0 === M2[b2]; b2++) ;
  for (y2 < b2 && (y2 = b2), _2 = 1, g2 = 1; g2 <= E; g2++) if (_2 <<= 1, _2 -= M2[g2], _2 < 0) return -1;
  if (_2 > 0 && (0 === e2 || 1 !== m2)) return -1;
  for (O2[1] = 0, g2 = 1; g2 < E; g2++) O2[g2 + 1] = O2[g2] + M2[g2];
  for (p2 = 0; p2 < r2; p2++) 0 !== t2[a2 + p2] && (o2[O2[t2[a2 + p2]]++] = p2);
  if (0 === e2 ? (N2 = L2 = o2, w2 = 20) : 1 === e2 ? (N2 = A, L2 = $, w2 = 257) : (N2 = R, L2 = S, w2 = 0), T2 = 0, p2 = 0, g2 = b2, h2 = i2, k2 = y2, v2 = 0, u2 = -1, x2 = 1 << y2, f2 = x2 - 1, 1 === e2 && x2 > 852 || 2 === e2 && x2 > 592) return 1;
  for (; ; ) {
    j2 = g2 - v2, o2[p2] + 1 < w2 ? (F2 = 0, I2 = o2[p2]) : o2[p2] >= w2 ? (F2 = L2[o2[p2] - w2], I2 = N2[o2[p2] - w2]) : (F2 = 96, I2 = 0), c2 = 1 << g2 - v2, d2 = 1 << k2, b2 = d2;
    do {
      d2 -= c2, n2[h2 + (T2 >> v2) + d2] = j2 << 24 | F2 << 16 | I2;
    } while (0 !== d2);
    for (c2 = 1 << g2 - 1; T2 & c2; ) c2 >>= 1;
    if (0 !== c2 ? (T2 &= c2 - 1, T2 += c2) : T2 = 0, p2++, 0 === --M2[g2]) {
      if (g2 === m2) break;
      g2 = t2[a2 + o2[p2]];
    }
    if (g2 > y2 && (T2 & f2) !== u2) {
      for (0 === v2 && (v2 = y2), h2 += b2, k2 = g2 - v2, _2 = 1 << k2; k2 + v2 < m2 && (_2 -= M2[k2 + v2], !(_2 <= 0)); ) k2++, _2 <<= 1;
      if (x2 += 1 << k2, 1 === e2 && x2 > 852 || 2 === e2 && x2 > 592) return 1;
      u2 = T2 & f2, n2[u2] = y2 << 24 | k2 << 16 | h2 - i2;
    }
  }
  return 0 !== T2 && (n2[h2 + T2] = g2 - v2 << 24 | 64 << 16), s2.bits = y2, 0;
};
const { Z_FINISH: N, Z_BLOCK: M, Z_TREES: O, Z_OK: j, Z_STREAM_END: F, Z_NEED_DICT: I, Z_STREAM_ERROR: L, Z_DATA_ERROR: B, Z_MEM_ERROR: C, Z_BUF_ERROR: U, Z_DEFLATED: P } = f, D = 16180, Z = 16190, z = 16191, q = 16192, H = 16194, W = 16199, K = 16200, X = 16206, Q = 16209, V = (e2) => (e2 >>> 24 & 255) + (e2 >>> 8 & 65280) + ((65280 & e2) << 8) + ((255 & e2) << 24);
function J() {
  this.strm = null, this.mode = 0, this.last = false, this.wrap = 0, this.havedict = false, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new Uint16Array(320), this.work = new Uint16Array(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
}
const G = (e2) => {
  if (!e2) return 1;
  const t2 = e2.state;
  return !t2 || t2.strm !== e2 || t2.mode < D || t2.mode > 16211 ? 1 : 0;
}, Y = (e2) => {
  if (G(e2)) return L;
  const t2 = e2.state;
  return e2.total_in = e2.total_out = t2.total = 0, e2.msg = "", t2.wrap && (e2.adler = 1 & t2.wrap), t2.mode = D, t2.last = 0, t2.havedict = 0, t2.flags = -1, t2.dmax = 32768, t2.head = null, t2.hold = 0, t2.bits = 0, t2.lencode = t2.lendyn = new Int32Array(852), t2.distcode = t2.distdyn = new Int32Array(592), t2.sane = 1, t2.back = -1, j;
}, ee = (e2) => {
  if (G(e2)) return L;
  const t2 = e2.state;
  return t2.wsize = 0, t2.whave = 0, t2.wnext = 0, Y(e2);
}, te = (e2, t2) => {
  let a2;
  if (G(e2)) return L;
  const r2 = e2.state;
  return t2 < 0 ? (a2 = 0, t2 = -t2) : (a2 = 5 + (t2 >> 4), t2 < 48 && (t2 &= 15)), t2 && (t2 < 8 || t2 > 15) ? L : (null !== r2.window && r2.wbits !== t2 && (r2.window = null), r2.wrap = a2, r2.wbits = t2, ee(e2));
}, ae = (e2, t2) => {
  if (!e2) return L;
  const a2 = new J();
  e2.state = a2, a2.strm = e2, a2.window = null, a2.mode = D;
  const r2 = te(e2, t2);
  return r2 !== j && (e2.state = null), r2;
};
let re, ne, ie = true;
const oe = (e2) => {
  if (ie) {
    re = new Int32Array(512), ne = new Int32Array(32);
    let t2 = 0;
    for (; t2 < 144; ) e2.lens[t2++] = 8;
    for (; t2 < 256; ) e2.lens[t2++] = 9;
    for (; t2 < 280; ) e2.lens[t2++] = 7;
    for (; t2 < 288; ) e2.lens[t2++] = 8;
    for (T(1, e2.lens, 0, 288, re, 0, e2.work, { bits: 9 }), t2 = 0; t2 < 32; ) e2.lens[t2++] = 5;
    T(2, e2.lens, 0, 32, ne, 0, e2.work, { bits: 5 }), ie = false;
  }
  e2.lencode = re, e2.lenbits = 9, e2.distcode = ne, e2.distbits = 5;
}, se = (e2, t2, a2, r2) => {
  let n2;
  const i2 = e2.state;
  return null === i2.window && (i2.window = new Uint8Array(1 << i2.wbits)), 0 === i2.wsize && (i2.wsize = 1 << i2.wbits, i2.wnext = 0, i2.whave = 0), r2 >= i2.wsize ? (i2.window.set(t2.subarray(a2 - i2.wsize, a2), 0), i2.wnext = 0, i2.whave = i2.wsize) : (n2 = i2.wsize - i2.wnext, n2 > r2 && (n2 = r2), i2.window.set(t2.subarray(a2 - r2, a2 - r2 + n2), i2.wnext), (r2 -= n2) ? (i2.window.set(t2.subarray(a2 - r2, a2), 0), i2.wnext = r2, i2.whave = i2.wsize) : (i2.wnext += n2, i2.wnext === i2.wsize && (i2.wnext = 0), i2.whave < i2.wsize && (i2.whave += n2))), 0;
};
var le = { inflateReset: ee, inflateReset2: te, inflateResetKeep: Y, inflateInit: (e2) => ae(e2, 15), inflateInit2: ae, inflate: (e2, t2) => {
  let a2, r2, n2, i2, o2, s2, c2, u2, f2, h2, w2, g2, p2, b2, m2, y2, k2, v2, _2, E2, A2, $2, R2 = 0;
  const S2 = new Uint8Array(4);
  let J2, Y2;
  const ee2 = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  if (G(e2) || !e2.output || !e2.input && 0 !== e2.avail_in) return L;
  a2 = e2.state, a2.mode === z && (a2.mode = q), o2 = e2.next_out, n2 = e2.output, c2 = e2.avail_out, i2 = e2.next_in, r2 = e2.input, s2 = e2.avail_in, u2 = a2.hold, f2 = a2.bits, h2 = s2, w2 = c2, $2 = j;
  e: for (; ; ) switch (a2.mode) {
    case D:
      if (0 === a2.wrap) {
        a2.mode = q;
        break;
      }
      for (; f2 < 16; ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      if (2 & a2.wrap && 35615 === u2) {
        0 === a2.wbits && (a2.wbits = 15), a2.check = 0, S2[0] = 255 & u2, S2[1] = u2 >>> 8 & 255, a2.check = d(a2.check, S2, 2, 0), u2 = 0, f2 = 0, a2.mode = 16181;
        break;
      }
      if (a2.head && (a2.head.done = false), !(1 & a2.wrap) || (((255 & u2) << 8) + (u2 >> 8)) % 31) {
        e2.msg = "incorrect header check", a2.mode = Q;
        break;
      }
      if ((15 & u2) !== P) {
        e2.msg = "unknown compression method", a2.mode = Q;
        break;
      }
      if (u2 >>>= 4, f2 -= 4, A2 = 8 + (15 & u2), 0 === a2.wbits && (a2.wbits = A2), A2 > 15 || A2 > a2.wbits) {
        e2.msg = "invalid window size", a2.mode = Q;
        break;
      }
      a2.dmax = 1 << a2.wbits, a2.flags = 0, e2.adler = a2.check = 1, a2.mode = 512 & u2 ? 16189 : z, u2 = 0, f2 = 0;
      break;
    case 16181:
      for (; f2 < 16; ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      if (a2.flags = u2, (255 & a2.flags) !== P) {
        e2.msg = "unknown compression method", a2.mode = Q;
        break;
      }
      if (57344 & a2.flags) {
        e2.msg = "unknown header flags set", a2.mode = Q;
        break;
      }
      a2.head && (a2.head.text = u2 >> 8 & 1), 512 & a2.flags && 4 & a2.wrap && (S2[0] = 255 & u2, S2[1] = u2 >>> 8 & 255, a2.check = d(a2.check, S2, 2, 0)), u2 = 0, f2 = 0, a2.mode = 16182;
    case 16182:
      for (; f2 < 32; ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      a2.head && (a2.head.time = u2), 512 & a2.flags && 4 & a2.wrap && (S2[0] = 255 & u2, S2[1] = u2 >>> 8 & 255, S2[2] = u2 >>> 16 & 255, S2[3] = u2 >>> 24 & 255, a2.check = d(a2.check, S2, 4, 0)), u2 = 0, f2 = 0, a2.mode = 16183;
    case 16183:
      for (; f2 < 16; ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      a2.head && (a2.head.xflags = 255 & u2, a2.head.os = u2 >> 8), 512 & a2.flags && 4 & a2.wrap && (S2[0] = 255 & u2, S2[1] = u2 >>> 8 & 255, a2.check = d(a2.check, S2, 2, 0)), u2 = 0, f2 = 0, a2.mode = 16184;
    case 16184:
      if (1024 & a2.flags) {
        for (; f2 < 16; ) {
          if (0 === s2) break e;
          s2--, u2 += r2[i2++] << f2, f2 += 8;
        }
        a2.length = u2, a2.head && (a2.head.extra_len = u2), 512 & a2.flags && 4 & a2.wrap && (S2[0] = 255 & u2, S2[1] = u2 >>> 8 & 255, a2.check = d(a2.check, S2, 2, 0)), u2 = 0, f2 = 0;
      } else a2.head && (a2.head.extra = null);
      a2.mode = 16185;
    case 16185:
      if (1024 & a2.flags && (g2 = a2.length, g2 > s2 && (g2 = s2), g2 && (a2.head && (A2 = a2.head.extra_len - a2.length, a2.head.extra || (a2.head.extra = new Uint8Array(a2.head.extra_len)), a2.head.extra.set(r2.subarray(i2, i2 + g2), A2)), 512 & a2.flags && 4 & a2.wrap && (a2.check = d(a2.check, r2, g2, i2)), s2 -= g2, i2 += g2, a2.length -= g2), a2.length)) break e;
      a2.length = 0, a2.mode = 16186;
    case 16186:
      if (2048 & a2.flags) {
        if (0 === s2) break e;
        g2 = 0;
        do {
          A2 = r2[i2 + g2++], a2.head && A2 && a2.length < 65536 && (a2.head.name += String.fromCharCode(A2));
        } while (A2 && g2 < s2);
        if (512 & a2.flags && 4 & a2.wrap && (a2.check = d(a2.check, r2, g2, i2)), s2 -= g2, i2 += g2, A2) break e;
      } else a2.head && (a2.head.name = null);
      a2.length = 0, a2.mode = 16187;
    case 16187:
      if (4096 & a2.flags) {
        if (0 === s2) break e;
        g2 = 0;
        do {
          A2 = r2[i2 + g2++], a2.head && A2 && a2.length < 65536 && (a2.head.comment += String.fromCharCode(A2));
        } while (A2 && g2 < s2);
        if (512 & a2.flags && 4 & a2.wrap && (a2.check = d(a2.check, r2, g2, i2)), s2 -= g2, i2 += g2, A2) break e;
      } else a2.head && (a2.head.comment = null);
      a2.mode = 16188;
    case 16188:
      if (512 & a2.flags) {
        for (; f2 < 16; ) {
          if (0 === s2) break e;
          s2--, u2 += r2[i2++] << f2, f2 += 8;
        }
        if (4 & a2.wrap && u2 !== (65535 & a2.check)) {
          e2.msg = "header crc mismatch", a2.mode = Q;
          break;
        }
        u2 = 0, f2 = 0;
      }
      a2.head && (a2.head.hcrc = a2.flags >> 9 & 1, a2.head.done = true), e2.adler = a2.check = 0, a2.mode = z;
      break;
    case 16189:
      for (; f2 < 32; ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      e2.adler = a2.check = V(u2), u2 = 0, f2 = 0, a2.mode = Z;
    case Z:
      if (0 === a2.havedict) return e2.next_out = o2, e2.avail_out = c2, e2.next_in = i2, e2.avail_in = s2, a2.hold = u2, a2.bits = f2, I;
      e2.adler = a2.check = 1, a2.mode = z;
    case z:
      if (t2 === M || t2 === O) break e;
    case q:
      if (a2.last) {
        u2 >>>= 7 & f2, f2 -= 7 & f2, a2.mode = X;
        break;
      }
      for (; f2 < 3; ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      switch (a2.last = 1 & u2, u2 >>>= 1, f2 -= 1, 3 & u2) {
        case 0:
          a2.mode = 16193;
          break;
        case 1:
          if (oe(a2), a2.mode = W, t2 === O) {
            u2 >>>= 2, f2 -= 2;
            break e;
          }
          break;
        case 2:
          a2.mode = 16196;
          break;
        case 3:
          e2.msg = "invalid block type", a2.mode = Q;
      }
      u2 >>>= 2, f2 -= 2;
      break;
    case 16193:
      for (u2 >>>= 7 & f2, f2 -= 7 & f2; f2 < 32; ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      if ((65535 & u2) != (u2 >>> 16 ^ 65535)) {
        e2.msg = "invalid stored block lengths", a2.mode = Q;
        break;
      }
      if (a2.length = 65535 & u2, u2 = 0, f2 = 0, a2.mode = H, t2 === O) break e;
    case H:
      a2.mode = 16195;
    case 16195:
      if (g2 = a2.length, g2) {
        if (g2 > s2 && (g2 = s2), g2 > c2 && (g2 = c2), 0 === g2) break e;
        n2.set(r2.subarray(i2, i2 + g2), o2), s2 -= g2, i2 += g2, c2 -= g2, o2 += g2, a2.length -= g2;
        break;
      }
      a2.mode = z;
      break;
    case 16196:
      for (; f2 < 14; ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      if (a2.nlen = 257 + (31 & u2), u2 >>>= 5, f2 -= 5, a2.ndist = 1 + (31 & u2), u2 >>>= 5, f2 -= 5, a2.ncode = 4 + (15 & u2), u2 >>>= 4, f2 -= 4, a2.nlen > 286 || a2.ndist > 30) {
        e2.msg = "too many length or distance symbols", a2.mode = Q;
        break;
      }
      a2.have = 0, a2.mode = 16197;
    case 16197:
      for (; a2.have < a2.ncode; ) {
        for (; f2 < 3; ) {
          if (0 === s2) break e;
          s2--, u2 += r2[i2++] << f2, f2 += 8;
        }
        a2.lens[ee2[a2.have++]] = 7 & u2, u2 >>>= 3, f2 -= 3;
      }
      for (; a2.have < 19; ) a2.lens[ee2[a2.have++]] = 0;
      if (a2.lencode = a2.lendyn, a2.lenbits = 7, J2 = { bits: a2.lenbits }, $2 = T(0, a2.lens, 0, 19, a2.lencode, 0, a2.work, J2), a2.lenbits = J2.bits, $2) {
        e2.msg = "invalid code lengths set", a2.mode = Q;
        break;
      }
      a2.have = 0, a2.mode = 16198;
    case 16198:
      for (; a2.have < a2.nlen + a2.ndist; ) {
        for (; R2 = a2.lencode[u2 & (1 << a2.lenbits) - 1], m2 = R2 >>> 24, y2 = R2 >>> 16 & 255, k2 = 65535 & R2, !(m2 <= f2); ) {
          if (0 === s2) break e;
          s2--, u2 += r2[i2++] << f2, f2 += 8;
        }
        if (k2 < 16) u2 >>>= m2, f2 -= m2, a2.lens[a2.have++] = k2;
        else {
          if (16 === k2) {
            for (Y2 = m2 + 2; f2 < Y2; ) {
              if (0 === s2) break e;
              s2--, u2 += r2[i2++] << f2, f2 += 8;
            }
            if (u2 >>>= m2, f2 -= m2, 0 === a2.have) {
              e2.msg = "invalid bit length repeat", a2.mode = Q;
              break;
            }
            A2 = a2.lens[a2.have - 1], g2 = 3 + (3 & u2), u2 >>>= 2, f2 -= 2;
          } else if (17 === k2) {
            for (Y2 = m2 + 3; f2 < Y2; ) {
              if (0 === s2) break e;
              s2--, u2 += r2[i2++] << f2, f2 += 8;
            }
            u2 >>>= m2, f2 -= m2, A2 = 0, g2 = 3 + (7 & u2), u2 >>>= 3, f2 -= 3;
          } else {
            for (Y2 = m2 + 7; f2 < Y2; ) {
              if (0 === s2) break e;
              s2--, u2 += r2[i2++] << f2, f2 += 8;
            }
            u2 >>>= m2, f2 -= m2, A2 = 0, g2 = 11 + (127 & u2), u2 >>>= 7, f2 -= 7;
          }
          if (a2.have + g2 > a2.nlen + a2.ndist) {
            e2.msg = "invalid bit length repeat", a2.mode = Q;
            break;
          }
          for (; g2--; ) a2.lens[a2.have++] = A2;
        }
      }
      if (a2.mode === Q) break;
      if (0 === a2.lens[256]) {
        e2.msg = "invalid code -- missing end-of-block", a2.mode = Q;
        break;
      }
      if (a2.lenbits = 9, J2 = { bits: a2.lenbits }, $2 = T(1, a2.lens, 0, a2.nlen, a2.lencode, 0, a2.work, J2), a2.lenbits = J2.bits, $2) {
        e2.msg = "invalid literal/lengths set", a2.mode = Q;
        break;
      }
      if (a2.distbits = 6, a2.distcode = a2.distdyn, J2 = { bits: a2.distbits }, $2 = T(2, a2.lens, a2.nlen, a2.ndist, a2.distcode, 0, a2.work, J2), a2.distbits = J2.bits, $2) {
        e2.msg = "invalid distances set", a2.mode = Q;
        break;
      }
      if (a2.mode = W, t2 === O) break e;
    case W:
      a2.mode = K;
    case K:
      if (s2 >= 6 && c2 >= 258) {
        e2.next_out = o2, e2.avail_out = c2, e2.next_in = i2, e2.avail_in = s2, a2.hold = u2, a2.bits = f2, x(e2, w2), o2 = e2.next_out, n2 = e2.output, c2 = e2.avail_out, i2 = e2.next_in, r2 = e2.input, s2 = e2.avail_in, u2 = a2.hold, f2 = a2.bits, a2.mode === z && (a2.back = -1);
        break;
      }
      for (a2.back = 0; R2 = a2.lencode[u2 & (1 << a2.lenbits) - 1], m2 = R2 >>> 24, y2 = R2 >>> 16 & 255, k2 = 65535 & R2, !(m2 <= f2); ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      if (y2 && !(240 & y2)) {
        for (v2 = m2, _2 = y2, E2 = k2; R2 = a2.lencode[E2 + ((u2 & (1 << v2 + _2) - 1) >> v2)], m2 = R2 >>> 24, y2 = R2 >>> 16 & 255, k2 = 65535 & R2, !(v2 + m2 <= f2); ) {
          if (0 === s2) break e;
          s2--, u2 += r2[i2++] << f2, f2 += 8;
        }
        u2 >>>= v2, f2 -= v2, a2.back += v2;
      }
      if (u2 >>>= m2, f2 -= m2, a2.back += m2, a2.length = k2, 0 === y2) {
        a2.mode = 16205;
        break;
      }
      if (32 & y2) {
        a2.back = -1, a2.mode = z;
        break;
      }
      if (64 & y2) {
        e2.msg = "invalid literal/length code", a2.mode = Q;
        break;
      }
      a2.extra = 15 & y2, a2.mode = 16201;
    case 16201:
      if (a2.extra) {
        for (Y2 = a2.extra; f2 < Y2; ) {
          if (0 === s2) break e;
          s2--, u2 += r2[i2++] << f2, f2 += 8;
        }
        a2.length += u2 & (1 << a2.extra) - 1, u2 >>>= a2.extra, f2 -= a2.extra, a2.back += a2.extra;
      }
      a2.was = a2.length, a2.mode = 16202;
    case 16202:
      for (; R2 = a2.distcode[u2 & (1 << a2.distbits) - 1], m2 = R2 >>> 24, y2 = R2 >>> 16 & 255, k2 = 65535 & R2, !(m2 <= f2); ) {
        if (0 === s2) break e;
        s2--, u2 += r2[i2++] << f2, f2 += 8;
      }
      if (!(240 & y2)) {
        for (v2 = m2, _2 = y2, E2 = k2; R2 = a2.distcode[E2 + ((u2 & (1 << v2 + _2) - 1) >> v2)], m2 = R2 >>> 24, y2 = R2 >>> 16 & 255, k2 = 65535 & R2, !(v2 + m2 <= f2); ) {
          if (0 === s2) break e;
          s2--, u2 += r2[i2++] << f2, f2 += 8;
        }
        u2 >>>= v2, f2 -= v2, a2.back += v2;
      }
      if (u2 >>>= m2, f2 -= m2, a2.back += m2, 64 & y2) {
        e2.msg = "invalid distance code", a2.mode = Q;
        break;
      }
      a2.offset = k2, a2.extra = 15 & y2, a2.mode = 16203;
    case 16203:
      if (a2.extra) {
        for (Y2 = a2.extra; f2 < Y2; ) {
          if (0 === s2) break e;
          s2--, u2 += r2[i2++] << f2, f2 += 8;
        }
        a2.offset += u2 & (1 << a2.extra) - 1, u2 >>>= a2.extra, f2 -= a2.extra, a2.back += a2.extra;
      }
      if (a2.offset > a2.dmax) {
        e2.msg = "invalid distance too far back", a2.mode = Q;
        break;
      }
      a2.mode = 16204;
    case 16204:
      if (0 === c2) break e;
      if (g2 = w2 - c2, a2.offset > g2) {
        if (g2 = a2.offset - g2, g2 > a2.whave && a2.sane) {
          e2.msg = "invalid distance too far back", a2.mode = Q;
          break;
        }
        g2 > a2.wnext ? (g2 -= a2.wnext, p2 = a2.wsize - g2) : p2 = a2.wnext - g2, g2 > a2.length && (g2 = a2.length), b2 = a2.window;
      } else b2 = n2, p2 = o2 - a2.offset, g2 = a2.length;
      g2 > c2 && (g2 = c2), c2 -= g2, a2.length -= g2;
      do {
        n2[o2++] = b2[p2++];
      } while (--g2);
      0 === a2.length && (a2.mode = K);
      break;
    case 16205:
      if (0 === c2) break e;
      n2[o2++] = a2.length, c2--, a2.mode = K;
      break;
    case X:
      if (a2.wrap) {
        for (; f2 < 32; ) {
          if (0 === s2) break e;
          s2--, u2 |= r2[i2++] << f2, f2 += 8;
        }
        if (w2 -= c2, e2.total_out += w2, a2.total += w2, 4 & a2.wrap && w2 && (e2.adler = a2.check = a2.flags ? d(a2.check, n2, w2, o2 - w2) : l(a2.check, n2, w2, o2 - w2)), w2 = c2, 4 & a2.wrap && (a2.flags ? u2 : V(u2)) !== a2.check) {
          e2.msg = "incorrect data check", a2.mode = Q;
          break;
        }
        u2 = 0, f2 = 0;
      }
      a2.mode = 16207;
    case 16207:
      if (a2.wrap && a2.flags) {
        for (; f2 < 32; ) {
          if (0 === s2) break e;
          s2--, u2 += r2[i2++] << f2, f2 += 8;
        }
        if (4 & a2.wrap && u2 !== (4294967295 & a2.total)) {
          e2.msg = "incorrect length check", a2.mode = Q;
          break;
        }
        u2 = 0, f2 = 0;
      }
      a2.mode = 16208;
    case 16208:
      $2 = F;
      break e;
    case Q:
      $2 = B;
      break e;
    case 16210:
      return C;
    default:
      return L;
  }
  return e2.next_out = o2, e2.avail_out = c2, e2.next_in = i2, e2.avail_in = s2, a2.hold = u2, a2.bits = f2, (a2.wsize || w2 !== e2.avail_out && a2.mode < Q && (a2.mode < X || t2 !== N)) && se(e2, e2.output, e2.next_out, w2 - e2.avail_out), h2 -= e2.avail_in, w2 -= e2.avail_out, e2.total_in += h2, e2.total_out += w2, a2.total += w2, 4 & a2.wrap && w2 && (e2.adler = a2.check = a2.flags ? d(a2.check, n2, w2, e2.next_out - w2) : l(a2.check, n2, w2, e2.next_out - w2)), e2.data_type = a2.bits + (a2.last ? 64 : 0) + (a2.mode === z ? 128 : 0) + (a2.mode === W || a2.mode === H ? 256 : 0), (0 === h2 && 0 === w2 || t2 === N) && $2 === j && ($2 = U), $2;
}, inflateEnd: (e2) => {
  if (G(e2)) return L;
  let t2 = e2.state;
  return t2.window && (t2.window = null), e2.state = null, j;
}, inflateGetHeader: (e2, t2) => {
  if (G(e2)) return L;
  const a2 = e2.state;
  return 2 & a2.wrap ? (a2.head = t2, t2.done = false, j) : L;
}, inflateSetDictionary: (e2, t2) => {
  const a2 = t2.length;
  let r2, n2, i2;
  return G(e2) ? L : (r2 = e2.state, 0 !== r2.wrap && r2.mode !== Z ? L : r2.mode === Z && (n2 = 1, n2 = l(n2, t2, a2, 0), n2 !== r2.check) ? B : (i2 = se(e2, t2, a2, a2), i2 ? (r2.mode = 16210, C) : (r2.havedict = 1, j)));
}, inflateInfo: "pako inflate (from Nodeca project)" };
var ce = function() {
  this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = false;
};
const de = Object.prototype.toString, { Z_NO_FLUSH: ue, Z_FINISH: fe, Z_OK: he, Z_STREAM_END: we, Z_NEED_DICT: ge, Z_STREAM_ERROR: pe, Z_DATA_ERROR: be, Z_MEM_ERROR: me, Z_BUF_ERROR: ye } = f, ke = { chunkSize: 65536, windowBits: 15, to: "" };
function ve(e2) {
  this.options = w({}, ke, e2 || {});
  const t2 = this.options;
  t2.raw && t2.windowBits >= 0 && t2.windowBits < 16 && (t2.windowBits = -t2.windowBits, 0 === t2.windowBits && (t2.windowBits = -15)), !(t2.windowBits >= 0 && t2.windowBits < 16) || e2 && e2.windowBits || (t2.windowBits += 32), t2.windowBits > 15 && t2.windowBits < 48 && (15 & t2.windowBits || (t2.windowBits |= 15)), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new v(), this.strm.avail_out = 0;
  let a2 = le.inflateInit2(this.strm, t2.windowBits);
  if (a2 !== he) throw new Error(u[a2]);
  if (this.header = new ce(), le.inflateGetHeader(this.strm, this.header), t2.dictionary && ("string" == typeof t2.dictionary ? t2.dictionary = m(t2.dictionary) : "[object ArrayBuffer]" === de.call(t2.dictionary) && (t2.dictionary = new Uint8Array(t2.dictionary)), t2.raw && (a2 = le.inflateSetDictionary(this.strm, t2.dictionary), a2 !== he))) throw new Error(u[a2]);
}
ve.prototype.push = function(e2, t2) {
  const a2 = this.strm, r2 = this.options.chunkSize, n2 = this.options.dictionary;
  let i2, o2, s2;
  if (this.ended) return false;
  for (o2 = t2 === ~~t2 ? t2 : true === t2 ? fe : ue, "[object ArrayBuffer]" === de.call(e2) ? a2.input = new Uint8Array(e2) : a2.input = e2, a2.next_in = 0, a2.avail_in = a2.input.length; ; ) {
    for (0 === a2.avail_out && (a2.output = new Uint8Array(r2), a2.next_out = 0, a2.avail_out = r2), i2 = le.inflate(a2, o2), i2 === ge && n2 && (i2 = le.inflateSetDictionary(a2, n2), i2 === he ? i2 = le.inflate(a2, o2) : i2 === be && (i2 = ge)); a2.avail_in > 0 && i2 === we && 2 & a2.state.wrap && 0 !== a2.state.flags && 0 !== a2.input[a2.next_in]; ) le.inflateReset(a2), i2 = le.inflate(a2, o2);
    switch (i2) {
      case pe:
      case be:
      case ge:
      case me:
        return this.onEnd(i2), this.ended = true, false;
    }
    if (s2 = a2.avail_out, a2.next_out && (0 === a2.avail_out || i2 === we || o2 > 0)) if ("string" === this.options.to) {
      let e3 = k(a2.output, a2.next_out), t3 = a2.next_out - e3, n3 = y(a2.output, e3);
      a2.next_out = t3, a2.avail_out = r2 - t3, t3 && a2.output.set(a2.output.subarray(e3, e3 + t3), 0), this.onData(n3);
    } else this.onData(a2.output.length === a2.next_out ? a2.output : a2.output.subarray(0, a2.next_out)), a2.avail_out = 0, a2.next_out = 0;
    if (i2 !== he && i2 !== ye || 0 !== s2) {
      if (i2 === we) return i2 = le.inflateEnd(this.strm), this.onEnd(i2), this.ended = true, true;
      if (0 === a2.avail_in) {
        if (o2 === fe) return i2 = le.inflateEnd(this.strm), this.onEnd(i2 === he ? ye : i2), this.ended = true, false;
        break;
      }
    }
  }
  return true;
}, ve.prototype.onData = function(e2) {
  this.chunks.push(e2);
}, ve.prototype.onEnd = function(e2) {
  e2 === he && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = g(this.chunks)), this.chunks = [], this.err = e2, this.msg = this.strm.msg;
};
var _e = { ungzip: function(e2, t2) {
  const a2 = new ve(t2);
  if (a2.push(e2, true), a2.err) throw a2.msg || u[a2.err];
  return a2.result;
} };
const { ungzip: xe } = _e;
var Ee = xe;
function Ae(e2, t2) {
  let a2 = 0, r2 = 1, n2 = 0;
  for (; t2 < e2.length; ) {
    const i2 = 255 & e2[t2++];
    if (n2 < 56 && (a2 += (127 & i2) * r2), !(128 & i2)) return [a2, t2];
    if (r2 *= 128, n2 += 7, n2 >= 70) throw new Error("varint too long at " + t2);
  }
  throw new Error("truncated varint");
}
function $e(e2) {
  let t2 = Math.floor(e2);
  if (t2 >= 0) {
    const e3 = [];
    for (; t2 >= 128; ) e3.push(t2 % 128 | 128), t2 = Math.floor(t2 / 128);
    return e3.push(t2), e3;
  }
  const a2 = [0, 0, 0, 0, 0, 0, 0, 0];
  let r2 = -t2;
  for (let e3 = 0; e3 < 8; e3++) a2[e3] = 255 & r2, r2 = Math.floor(r2 / 256);
  let n2 = 1;
  for (let e3 = 0; e3 < 8; e3++) {
    const t3 = (255 & ~a2[e3]) + n2;
    a2[e3] = 255 & t3, n2 = t3 >> 8;
  }
  const i2 = [];
  for (let e3 = 0; e3 < 10; e3++) {
    let t3 = 0;
    for (let r3 = 0; r3 < 7; r3++) {
      const n3 = 7 * e3 + r3;
      n3 < 64 && (t3 |= (a2[n3 >> 3] >> (7 & n3) & 1) << r3);
    }
    e3 < 9 && (t3 |= 128), i2.push(t3);
  }
  return i2;
}
function Re(e2) {
  const t2 = [];
  for (let a2 = 0; a2 < e2.length; a2++) for (let r2 = 0; r2 < e2[a2].length; r2++) t2.push(255 & e2[a2][r2]);
  return t2;
}
function Se(e2) {
  const t2 = [];
  let a2 = 0;
  for (; a2 < e2.length; ) {
    const r2 = a2, [n2, i2] = Ae(e2, a2);
    a2 = i2;
    const o2 = Math.floor(n2 / 8), s2 = 7 & n2;
    if (0 === o2) throw new Error("invalid protobuf field 0 at " + r2);
    let l2;
    if (0 === s2) {
      const [t3, r3] = Ae(e2, a2);
      l2 = t3, a2 = r3;
    } else if (1 === s2) l2 = e2.slice(a2, a2 + 8), a2 += 8;
    else if (2 === s2) {
      const [t3, r3] = Ae(e2, a2);
      a2 = r3, l2 = e2.slice(a2, a2 + t3), a2 += t3;
    } else {
      if (5 !== s2) throw new Error("unsupported wire type " + s2);
      l2 = e2.slice(a2, a2 + 4), a2 += 4;
    }
    t2.push({ fieldNo: o2, wireType: s2, value: l2, raw: e2.slice(r2, a2) });
  }
  return t2;
}
function Te(e2, t2, a2) {
  const r2 = $e(8 * e2 + t2);
  if (0 === t2) return Re([r2, $e(a2)]);
  if (1 === t2 || 5 === t2) return Re([r2, a2]);
  if (2 === t2) return Re([r2, $e(a2.length), a2]);
  throw new Error("cannot encode wire type " + t2);
}
function Ne(e2, t2, a2) {
  const r2 = Se(e2);
  let n2 = false, i2 = false;
  for (const e3 of r2) 1 === e3.fieldNo && 0 === e3.wireType && (n2 = true), 2 === e3.fieldNo && 0 === e3.wireType && (i2 = true);
  if (!n2 || !i2) return e2;
  const o2 = [];
  for (const e3 of r2) 1 === e3.fieldNo && 0 === e3.wireType ? o2.push(Te(1, 0, Math.round(1e8 * t2.latitude))) : 2 === e3.fieldNo && 0 === e3.wireType ? o2.push(Te(2, 0, Math.round(1e8 * t2.longitude))) : 3 === e3.fieldNo && 0 === e3.wireType ? o2.push(Te(3, 0, t2.accuracy)) : o2.push(e3.raw);
  return a2.locations++, Re(o2);
}
function Me(e2, t2, a2) {
  const r2 = Se(e2);
  let n2 = false;
  for (const e3 of r2) if (1 === e3.fieldNo && 2 === e3.wireType) {
    const t3 = Array.from(e3.value).map((e4) => String.fromCharCode(255 & e4)).join("");
    n2 = /^[0-9a-fA-F]{1,2}(:[0-9a-fA-F]{1,2}){5}$/.test(t3);
  }
  if (!n2) return e2;
  let i2 = false;
  const o2 = [];
  for (const e3 of r2) if (2 === e3.fieldNo && 2 === e3.wireType) try {
    const r3 = Ne(e3.value, t2, a2);
    r3.length === e3.value.length && r3.join(",") === e3.value.join(",") || (i2 = true), o2.push(Te(e3.fieldNo, e3.wireType, r3));
  } catch {
    a2.skipped++, o2.push(e3.raw);
  }
  else o2.push(e3.raw);
  return i2 && a2.wifi++, Re(o2);
}
function Oe(e2, t2, a2) {
  const r2 = Se(e2);
  let n2 = false;
  const i2 = [];
  for (const e3 of r2) if (5 === e3.fieldNo && 2 === e3.wireType) try {
    const r3 = Ne(e3.value, t2, a2);
    r3.length === e3.value.length && r3.join(",") === e3.value.join(",") || (n2 = true), i2.push(Te(e3.fieldNo, e3.wireType, r3));
  } catch {
    a2.skipped++, i2.push(e3.raw);
  }
  else i2.push(e3.raw);
  return n2 && a2.cell++, Re(i2);
}
function je(e2, t2, a2) {
  const r2 = Se(e2), n2 = [];
  for (const e3 of r2) 2 === e3.wireType && 2 === e3.fieldNo ? n2.push(Te(e3.fieldNo, e3.wireType, Me(e3.value, t2, a2))) : 2 !== e3.wireType || 22 !== e3.fieldNo && 24 !== e3.fieldNo ? n2.push(e3.raw) : n2.push(Te(e3.fieldNo, e3.wireType, Oe(e3.value, t2, a2)));
  return Re(n2);
}
function Fe(e2) {
  return { wifi: e2.wifi || 0, cell: e2.cell || 0, locations: e2.locations || 0, skipped: e2.skipped || 0 };
}
function Ie(e2, t2) {
  e2.wifi = t2.wifi, e2.cell = t2.cell, e2.locations = t2.locations, e2.skipped = t2.skipped;
}
function Le(e2, t2) {
  if (e2.length !== t2.length) return false;
  for (let a2 = 0; a2 < e2.length; a2++) if (e2[a2] !== t2[a2]) return false;
  return true;
}
function Be(e2, t2, a2, r2) {
  if (e2.length < t2 + 10) throw new Error("body too short: " + e2.length + ", base=" + t2);
  const n2 = (255 & e2[t2 + 8]) << 8 | 255 & e2[t2 + 9];
  if (n2 <= 0) throw new Error("invalid empty frame length at " + t2);
  if (n2 + t2 + 10 > e2.length) throw new Error("invalid frame length " + n2 + " at " + t2 + " for " + e2.length);
  const i2 = e2.slice(0, t2 + 8), o2 = e2.slice(t2 + 10, t2 + 10 + n2), s2 = e2.slice(t2 + 10 + n2), l2 = Fe(r2), c2 = je(o2, a2, r2), d2 = r2.locations - l2.locations + (r2.wifi - l2.wifi) + (r2.cell - l2.cell);
  if (c2.length > 65535) throw new Error("patched payload too large: " + c2.length);
  if (d2 <= 0 || Le(o2, c2)) throw Ie(r2, l2), new Error("frame parsed but no patchable wloc payload at " + t2);
  return Re([i2, [c2.length >> 8 & 255, 255 & c2.length], c2, s2]);
}
function Ce(e2, a2) {
  const r2 = { wifi: 0, cell: 0, locations: 0, skipped: 0 };
  if (e2.length < 10) throw new Error("body too short: " + e2.length);
  const n2 = [], i2 = [0, 2, 4, 6, 8, 10, 12, 14, 16], o2 = Math.min(96, Math.max(0, e2.length - 10));
  for (let e3 = 0; e3 <= o2; e3++) i2.indexOf(e3) < 0 && i2.push(e3);
  for (let o3 = 0; o3 < i2.length; o3++) {
    const s2 = i2[o3], l2 = Fe(r2);
    try {
      const n3 = Be(e2, s2, a2, r2);
      return t.info(`[wloc] patched at offset=${s2} locations=${r2.locations} wifi=${r2.wifi} cell=${r2.cell} skipped=${r2.skipped}`), { data: n3, stats: r2 };
    } catch (e3) {
      Ie(r2, l2), n2.length < 6 && n2.push("@" + s2 + ":" + (e3 && e3.message ? e3.message : String(e3)));
    }
  }
  try {
    const n3 = function(e3, t2, a3) {
      const r3 = [], n4 = Math.min(256, e3.length);
      for (let i3 = 0; i3 <= n4; i3++) {
        const n5 = Fe(a3);
        try {
          const r4 = e3.slice(i3), o3 = je(r4, t2, a3);
          if (a3.locations - n5.locations + (a3.wifi - n5.wifi) + (a3.cell - n5.cell) > 0 && !Le(r4, o3)) return Re([e3.slice(0, i3), o3]);
          Ie(a3, n5);
        } catch (e4) {
          Ie(a3, n5), r3.length < 6 && r3.push("raw@" + i3 + ":" + (e4 && e4.message ? e4.message : String(e4)));
        }
      }
      throw new Error("raw protobuf scan failed; " + r3.join(" | "));
    }(e2, a2, r2);
    return t.info(`[wloc] patched via raw fallback locations=${r2.locations} wifi=${r2.wifi} cell=${r2.cell} skipped=${r2.skipped}`), { data: n3, stats: r2 };
  } catch (e3) {
    n2.push("raw:" + (e3 && e3.message ? e3.message : String(e3)));
  }
  throw new Error("no patchable wloc payload found; " + n2.join(" | "));
}
function Ue(e2) {
  return e2.length >= 2 && 31 === e2[0] && 139 === e2[1];
}
async function Pe(e2, a2, r2) {
  const n2 = e2.url || "";
  t.group(`[wloc] Response ${n2}`);
  try {
    let e3 = function(e4) {
      if (!e4) return [];
      if ("undefined" != typeof ArrayBuffer) {
        if (e4 instanceof ArrayBuffer) return Array.prototype.slice.call(new Uint8Array(e4));
        if (ArrayBuffer.isView && ArrayBuffer.isView(e4)) return Array.prototype.slice.call(new Uint8Array(e4.buffer, e4.byteOffset, e4.byteLength));
      }
      if ("number" == typeof e4.length && "string" != typeof e4) {
        const t2 = [];
        for (let a3 = 0; a3 < e4.length; a3++) t2.push(255 & e4[a3]);
        return t2;
      }
      if ("string" == typeof e4) {
        const t2 = [];
        for (let a3 = 0; a3 < e4.length; a3++) t2.push(255 & e4.charCodeAt(a3));
        return t2;
      }
      return [];
    }(a2.bodyBytes || a2.rawBody || a2.body);
    if (!e3.length) return t.warn("[wloc] \u65E0\u4E8C\u8FDB\u5236 body\uFF0C\u8DF3\u8FC7"), a2;
    if (t.debug(`[wloc] input length=${e3.length} gzip=${Ue(e3)}`), null == r2.longitude || null == r2.latitude) return t.info("[wloc] \u900F\u4F20\u6A21\u5F0F\uFF1A\u672A\u8BBE\u7F6E\u5750\u6807\uFF0C\u4E0D\u4FEE\u6539\u54CD\u5E94\uFF08\u6062\u590D\u771F\u5B9E\u5B9A\u4F4D\uFF09"), a2;
    let n3 = e3;
    Ue(e3) && (n3 = Array.from(Ee(new Uint8Array(e3))));
    const i2 = function(e4) {
      const t2 = Number(e4.randomRadius);
      if (!Number.isFinite(t2) || t2 <= 0) return e4;
      const a3 = Math.sqrt(Math.random()) * t2, r3 = 2 * Math.random() * Math.PI, n4 = a3 / 6378137, i3 = e4.latitude * Math.PI / 180, o3 = e4.longitude * Math.PI / 180, s3 = Math.asin(Math.sin(i3) * Math.cos(n4) + Math.cos(i3) * Math.sin(n4) * Math.cos(r3)), l3 = (o3 + Math.atan2(Math.sin(r3) * Math.sin(n4) * Math.cos(i3), Math.cos(n4) - Math.sin(i3) * Math.sin(s3)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
      return { ...e4, longitude: Number((180 * l3 / Math.PI).toFixed(8)), latitude: Number((180 * s3 / Math.PI).toFixed(8)), randomDistance: a3 };
    }(r2), { data: o2, stats: s2 } = Ce(n3, i2), l2 = new Uint8Array(o2);
    return a2.body = l2, a2.bodyBytes = l2, a2.rawBody = l2, a2.headers && (delete a2.headers["Content-Encoding"], delete a2.headers["content-encoding"], delete a2.headers["Transfer-Encoding"], delete a2.headers["transfer-encoding"], a2.headers["Content-Length"] = String(l2.length)), a2.status = 200, a2.statusCode = 200, t.info(`[wloc] \u76EE\u6807\u5750\u6807: ${i2.longitude},${i2.latitude} \u7CBE\u5EA6=${i2.accuracy} \u6270\u52A8=${i2.randomDistance?.toFixed(1) || 0}m patched=${s2.locations}`), a2;
  } catch (e3) {
    return t.error(`[wloc] ${e3.message || e3}`), a2;
  } finally {
    t.groupEnd();
  }
}
const De = { longitude: null, latitude: null, accuracy: 25, randomRadius: 0, logLevel: "info" };
function Ze() {
  const e2 = globalThis.$argument || {}, a2 = function() {
    try {
      const e3 = o.getItem("wloc_settings");
      if (e3 && "object" == typeof e3) return e3;
    } catch (e3) {
      t.debug(`[settings] \u6301\u4E45\u5316\u6570\u636E\u8BFB\u53D6\u5931\u8D25: ${e3.message}`);
    }
    return null;
  }(), r2 = { ...De };
  if (e2.longitude && (r2.longitude = parseFloat(e2.longitude)), e2.latitude && (r2.latitude = parseFloat(e2.latitude)), e2.accuracy && (r2.accuracy = parseInt(e2.accuracy, 10)), void 0 !== e2.randomRadius && (r2.randomRadius = parseFloat(e2.randomRadius)), e2.logLevel && (r2.logLevel = e2.logLevel), e2.LogLevel && (r2.logLevel = e2.LogLevel), a2) a2.longitude && (r2.longitude = parseFloat(a2.longitude)), a2.latitude && (r2.latitude = parseFloat(a2.latitude)), a2.accuracy && (r2.accuracy = parseInt(a2.accuracy, 10)), void 0 !== a2.randomRadius && (r2.randomRadius = parseFloat(a2.randomRadius)), t.info(`[settings] \u4F7F\u7528\u5DF2\u4FDD\u5B58\u5750\u6807: ${r2.longitude},${r2.latitude}`);
  else if (113.94114 === r2.longitude && 22.544577 === r2.latitude) return r2.longitude = null, r2.latitude = null, t.info("[settings] \u900F\u4F20\u6A21\u5F0F\uFF1A\u6301\u4E45\u5316\u6570\u636E\u4E3A\u7A7A\u4E14\u4E3A\u9ED8\u8BA4\u53C2\u6570\uFF0C\u4E0D\u4FEE\u6539\u5B9A\u4F4D"), r2;
  return null == r2.longitude || null == r2.latitude ? t.info("[settings] \u900F\u4F20\u6A21\u5F0F\uFF1A\u672A\u8BBE\u7F6E\u5750\u6807\uFF0C\u5C06\u4E0D\u4FEE\u6539\u5B9A\u4F4D\u54CD\u5E94") : t.debug(`[settings] lon=${r2.longitude} lat=${r2.latitude} acc=${r2.accuracy} randomRadius=${r2.randomRadius}`), r2;
}
let ze;
(async () => {
  const e2 = function() {
    try {
      return "undefined" != typeof $response ? $response : void 0;
    } catch {
      return;
    }
  }();
  if (!e2) return void t.warn("[wloc] \u975E\u54CD\u5E94\u6A21\u5F0F\uFF0C\u8DF3\u8FC7");
  const a2 = Ze();
  t.logLevel = a2.logLevel, ze = await Pe($request, e2, a2);
})().catch((e2) => t.error(e2)).finally(() => {
  switch (typeof ze) {
    case "object":
      ze.headers?.["Content-Encoding"] && (ze.headers["Content-Encoding"] = "identity"), ze.headers?.["content-encoding"] && (ze.headers["content-encoding"] = "identity"), "Quantumult X" === e ? (ze.status || (ze.status = 200), delete ze.headers?.["Content-Length"], delete ze.headers?.["content-length"], delete ze.headers?.["Transfer-Encoding"], i(ze)) : i("Stash" === e ? ze : { response: ze });
      break;
    case "undefined":
      i({});
      break;
    default:
      t.error("[wloc] \u4E0D\u5408\u6CD5\u7684 response \u7C7B\u578B: " + typeof ze), i({});
  }
});
