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
var _e, _t2, _a2, _s2, _a_static, r_fn, _s_static, c_fn, i_fn, r_fn2, n_fn, o_fn, _l, _u, _d;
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
    if (!(__privateGet(_t, _s2) < 1)) {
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
    __privateGet(_t, _s2) < 3 || (e2 = e2.map((e3) => ` ${e3}`), _t.log(...e2));
  }
  static get logLevel() {
    switch (__privateGet(_t, _s2)) {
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
        __privateSet(_t, _s2, 0);
        break;
      case 1:
      case "error":
        __privateSet(_t, _s2, 1);
        break;
      case 2:
      case "warn":
      case "warning":
      default:
        __privateSet(_t, _s2, 2);
        break;
      case 3:
      case "info":
        __privateSet(_t, _s2, 3);
        break;
      case 4:
      case "debug":
        __privateSet(_t, _s2, 4);
        break;
      case 5:
      case "all":
        __privateSet(_t, _s2, 5);
    }
  }
  static warn(...e2) {
    __privateGet(_t, _s2) < 2 || (e2 = e2.map((e3) => ` ${e3}`), _t.log(...e2));
  }
};
_e = new WeakMap();
_t2 = new WeakMap();
_a2 = new WeakMap();
_s2 = new WeakMap();
__privateAdd(_t, _e, /* @__PURE__ */ new Map([]));
__privateAdd(_t, _t2, []);
__privateAdd(_t, _a2, /* @__PURE__ */ new Map([]));
__publicField(_t, "clear", () => {
});
__publicField(_t, "count", (e2 = "default") => {
  switch (__privateGet(_t, _e).has(e2)) {
    case true:
      __privateGet(_t, _e).set(e2, __privateGet(_t, _e).get(e2) + 1);
      break;
    case false:
      __privateGet(_t, _e).set(e2, 0);
  }
  _t.log(`${e2}: ${__privateGet(_t, _e).get(e2)}`);
});
__publicField(_t, "countReset", (e2 = "default") => {
  switch (__privateGet(_t, _e).has(e2)) {
    case true:
      __privateGet(_t, _e).set(e2, 0), _t.log(`${e2}: ${__privateGet(_t, _e).get(e2)}`);
      break;
    case false:
      _t.warn(`Counter "${e2}" doesn\u2019t exist`);
  }
});
__publicField(_t, "debug", (...e2) => {
  __privateGet(_t, _s2) < 4 || (e2 = e2.map((e3) => ` ${e3}`), _t.log(...e2));
});
__publicField(_t, "exception", (...e2) => _t.error(...e2));
__publicField(_t, "group", (e2) => __privateGet(_t, _t2).unshift(e2));
__publicField(_t, "groupEnd", () => __privateGet(_t, _t2).shift());
__privateAdd(_t, _s2, 3);
__publicField(_t, "log", (...e2) => {
  0 !== __privateGet(_t, _s2) && (e2 = e2.flatMap((e3) => {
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
  static get(e2 = {}, t2 = "", s2 = void 0) {
    Array.isArray(t2) || (t2 = _a.toPath(t2));
    const r2 = t2.reduce((e3, t3) => Object(e3)[t3], e2);
    return void 0 === r2 ? s2 : r2;
  }
  static merge(e2, ...t2) {
    var _a3, _b;
    if (null == e2) return e2;
    for (const s2 of t2) if (null != s2) for (const t3 of Object.keys(s2)) {
      const r2 = s2[t3], o2 = e2[t3];
      switch (true) {
        case (__privateMethod(_a3 = _a, _a_static, r_fn).call(_a3, r2) && __privateMethod(_b = _a, _a_static, r_fn).call(_b, o2)):
          e2[t3] = _a.merge(o2, r2);
          break;
        case (r2 instanceof Map && o2 instanceof Map):
          if (r2.size > 0) for (const [e3, t4] of r2) o2.set(e3, t4);
          break;
        case (r2 instanceof Set && o2 instanceof Set):
          if (r2.size > 0) for (const e3 of r2) o2.add(e3);
          break;
        case (Array.isArray(r2) && 0 === r2.length && void 0 !== o2):
        case (r2 instanceof Map && 0 === r2.size && void 0 !== o2):
        case (r2 instanceof Set && 0 === r2.size && void 0 !== o2):
          break;
        case void 0 !== r2:
          e2[t3] = r2;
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
  static set(e2, t2, s2) {
    return Array.isArray(t2) || (t2 = _a.toPath(t2)), t2.slice(0, -1).reduce((e3, a2, s3) => Object(e3[a2]) === e3[a2] ? e3[a2] : e3[a2] = /^\d+$/.test(t2[s3 + 1]) ? [] : {}, e2)[t2[t2.length - 1]] = s2, e2;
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
    return t2.reduce((e3, a2, s2) => s2 === t2.length - 1 ? (delete e3[a2], true) : Object(e3)[a2], e2);
  }
};
_a_static = new WeakSet();
r_fn = function(e2) {
  if (null === e2 || "object" != typeof e2) return false;
  const t2 = Object.getPrototypeOf(e2);
  return null === t2 || t2 === Object.prototype;
};
__privateAdd(_a, _a_static);
let a = _a;
const _s = class _s {
  static parse(e2) {
    let t2 = {};
    switch (typeof e2) {
      case "string": {
        const r2 = e2.replace(/^\?/, "");
        if (!r2) break;
        const o2 = Object.fromEntries(r2.split("&").filter(Boolean).map((e3) => {
          var _a3, _b;
          const [t3 = "", a2 = ""] = e3.split("=", 2);
          return [__privateMethod(_a3 = _s, _s_static, o_fn).call(_a3, t3).replace(/\[([^\[\]]+)\]/g, ".$1"), __privateMethod(_b = _s, _s_static, o_fn).call(_b, a2).replace(/\"/g, "")];
        }));
        Object.keys(o2).forEach((e3) => a.set(t2, e3, o2[e3]));
        break;
      }
      case "object":
        switch (e2) {
          case null:
            break;
          default: {
            const s2 = {};
            Object.keys(e2).forEach((t3) => a.set(s2, t3, e2[t3])), t2 = s2;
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
      return __privateMethod(_a3 = _s, _s_static, c_fn).call(_a3, e2, a2, t2);
    }), 0 === t2.length ? "" : t2.map(([e3, t3]) => {
      var _a3, _b, _c2;
      return `${__privateMethod(_b = _s, _s_static, n_fn).call(_b, __privateMethod(_a3 = _s, _s_static, i_fn).call(_a3, e3))}=${__privateMethod(_c2 = _s, _s_static, n_fn).call(_c2, t3)}`;
    }).join("&");
  }
};
_s_static = new WeakSet();
c_fn = function(e2, t2, r2) {
  var _a3;
  const o2 = a.get(e2, t2);
  void 0 !== o2 && (null !== o2 ? Array.isArray(o2) ? o2.forEach((a2, o3) => {
    var _a4;
    void 0 !== a2 && __privateMethod(_a4 = _s, _s_static, c_fn).call(_a4, e2, `${t2}[${o3}]`, r2);
  }) : __privateMethod(_a3 = _s, _s_static, r_fn2).call(_a3, o2) ? Object.keys(o2).forEach((a2) => {
    var _a4;
    return __privateMethod(_a4 = _s, _s_static, c_fn).call(_a4, e2, `${t2}.${a2}`, r2);
  }) : r2.push([t2, String(o2)]) : r2.push([t2, ""]));
};
i_fn = function(e2) {
  const [t2, ...s2] = a.toPath(e2);
  return s2.reduce((e3, t3) => /^\d+$/.test(t3) ? `${e3}[${t3}]` : `${e3}.${t3}`, t2);
};
r_fn2 = function(e2) {
  if (null === e2 || "object" != typeof e2 || Array.isArray(e2)) return false;
  const t2 = Object.getPrototypeOf(e2);
  return null === t2 || t2 === Object.prototype;
};
n_fn = function(e2) {
  return encodeURIComponent(e2);
};
o_fn = function(e2) {
  return decodeURIComponent(e2.replace(/\+/g, " "));
};
__privateAdd(_s, _s_static);
let s = _s;
t.debug(" $argument"), globalThis.$argument = s.parse(globalThis.$argument), globalThis.$argument.LogLevel && (t.logLevel = globalThis.$argument.LogLevel), t.debug(" $argument", `$argument: ${JSON.stringify(globalThis.$argument)}`);
const r = { 100: "Continue", 101: "Switching Protocols", 102: "Processing", 103: "Early Hints", 200: "OK", 201: "Created", 202: "Accepted", 203: "Non-Authoritative Information", 204: "No Content", 205: "Reset Content", 206: "Partial Content", 207: "Multi-Status", 208: "Already Reported", 226: "IM Used", 300: "Multiple Choices", 301: "Moved Permanently", 302: "Found", 304: "Not Modified", 307: "Temporary Redirect", 308: "Permanent Redirect", 400: "Bad Request", 401: "Unauthorized", 402: "Payment Required", 403: "Forbidden", 404: "Not Found", 405: "Method Not Allowed", 406: "Not Acceptable", 407: "Proxy Authentication Required", 408: "Request Timeout", 409: "Conflict", 410: "Gone", 411: "Length Required", 412: "Precondition Failed", 413: "Content Too Large", 414: "URI Too Long", 415: "Unsupported Media Type", 416: "Range Not Satisfiable", 417: "Expectation Failed", 418: "I'm a teapot", 421: "Misdirected Request", 422: "Unprocessable Entity", 423: "Locked", 424: "Failed Dependency", 425: "Too Early", 426: "Upgrade Required", 428: "Precondition Required", 429: "Too Many Requests", 431: "Request Header Fields Too Large", 451: "Unavailable For Legal Reasons", 500: "Internal Server Error", 501: "Not Implemented", 502: "Bad Gateway", 503: "Service Unavailable", 504: "Gateway Timeout", 505: "HTTP Version Not Supported", 506: "Variant Also Negotiates", 507: "Insufficient Storage", 508: "Loop Detected", 510: "Not Extended", 511: "Network Authentication Required" };
function o(s2 = {}) {
  switch (e) {
    case "Surge":
      s2.policy && a.set(s2, "headers.X-Surge-Policy", s2.policy), t.log(" \u6267\u884C\u7ED3\u675F!", ` ${(/* @__PURE__ */ new Date()).getTime() / 1e3 - $script.startTime} \u79D2`), $done(s2);
      break;
    case "Loon":
      s2.policy && (s2.node = s2.policy), t.log(" \u6267\u884C\u7ED3\u675F!", ` ${(/* @__PURE__ */ new Date() - $script.startTime) / 1e3} \u79D2`), $done(s2);
      break;
    case "Stash":
      s2.policy && a.set(s2, "headers.X-Stash-Selected-Proxy", encodeURI(s2.policy)), t.log(" \u6267\u884C\u7ED3\u675F!", ` ${(/* @__PURE__ */ new Date() - $script.startTime) / 1e3} \u79D2`), $done(s2);
      break;
    case "Egern":
    case "Shadowrocket":
      t.log(" \u6267\u884C\u7ED3\u675F!"), $done(s2);
      break;
    case "Quantumult X":
      switch (s2.policy && a.set(s2, "opts.policy", s2.policy), typeof (s2 = a.pick(s2, ["status", "url", "headers", "body", "bodyBytes"])).status) {
        case "number":
          s2.status = `HTTP/1.1 ${s2.status} ${r[s2.status]}`;
          break;
        case "string":
        case "undefined":
          break;
        default:
          throw new TypeError(`${Function.name}: \u53C2\u6570\u7C7B\u578B\u9519\u8BEF, status \u5FC5\u987B\u4E3A\u6570\u5B57\u6216\u5B57\u7B26\u4E32`);
      }
      s2.body instanceof ArrayBuffer ? (s2.bodyBytes = s2.body, s2.body = void 0) : ArrayBuffer.isView(s2.body) ? (s2.bodyBytes = s2.body.buffer.slice(s2.body.byteOffset, s2.body.byteLength + s2.body.byteOffset), s2.body = void 0) : s2.body && (s2.bodyBytes = void 0), t.log(" \u6267\u884C\u7ED3\u675F!"), $done(s2);
      break;
    case "Worker":
    default:
      t.log(" \u6267\u884C\u7ED3\u675F!");
      break;
    case "Node.js":
      t.log(" \u6267\u884C\u7ED3\u675F!"), process.exit(1);
  }
}
const _c = class _c {
  static getItem(t2, s2 = null) {
    var _a3;
    let r2 = s2;
    switch (t2.startsWith("@")) {
      case true: {
        const { key: e2, path: s3 } = t2.match(__privateGet(_c, _l))?.groups;
        t2 = e2;
        let o2 = _c.getItem(t2, {});
        "object" != typeof o2 && (o2 = {}), r2 = a.get(o2, s3);
        try {
          r2 = JSON.parse(r2);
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
            r2 = $persistentStore.read(t2);
            break;
          case "Quantumult X":
            r2 = $prefs.valueForKey(t2);
            break;
          case "Worker":
            _c.data = _c.data ?? {}, r2 = _c.data[t2];
            break;
          case "Node.js":
            _c.data = __privateGet(_a3 = _c, _u).call(_a3, _c.dataFile), r2 = _c.data?.[t2];
            break;
          default:
            r2 = _c.data?.[t2] || null;
        }
        try {
          r2 = JSON.parse(r2);
        } catch {
        }
    }
    return r2 ?? s2;
  }
  static setItem(t2 = new String(), s2 = new String()) {
    var _a3, _b;
    let r2 = false;
    if ("object" == typeof s2) s2 = JSON.stringify(s2);
    else s2 = String(s2);
    switch (t2.startsWith("@")) {
      case true: {
        const { key: e2, path: o2 } = t2.match(__privateGet(_c, _l))?.groups;
        t2 = e2;
        let n2 = _c.getItem(t2, {});
        "object" != typeof n2 && (n2 = {}), a.set(n2, o2, s2), r2 = _c.setItem(t2, n2);
        break;
      }
      default:
        switch (e) {
          case "Surge":
          case "Loon":
          case "Stash":
          case "Egern":
          case "Shadowrocket":
            r2 = $persistentStore.write(s2, t2);
            break;
          case "Quantumult X":
            r2 = $prefs.setValueForKey(s2, t2);
            break;
          case "Worker":
            _c.data = _c.data ?? {}, _c.data[t2] = s2, r2 = true;
            break;
          case "Node.js":
            _c.data = __privateGet(_a3 = _c, _u).call(_a3, _c.dataFile), _c.data[t2] = s2, __privateGet(_b = _c, _d).call(_b, _c.dataFile), r2 = true;
            break;
          default:
            r2 = _c.data?.[t2] || null;
        }
    }
    return r2;
  }
  static removeItem(t2) {
    var _a3, _b;
    let s2 = false;
    switch (t2.startsWith("@")) {
      case true: {
        const { key: e2, path: r2 } = t2.match(__privateGet(_c, _l))?.groups;
        t2 = e2;
        let o2 = _c.getItem(t2);
        "object" != typeof o2 && (o2 = {}), a.unset(o2, r2), s2 = _c.setItem(t2, o2);
        break;
      }
      default:
        switch (e) {
          case "Surge":
            s2 = $persistentStore.write(null, t2);
            break;
          case "Loon":
          case "Stash":
          case "Egern":
          case "Shadowrocket":
          default:
            s2 = false;
            break;
          case "Quantumult X":
            s2 = $prefs.removeValueForKey(t2);
            break;
          case "Worker":
            _c.data = _c.data ?? {}, delete _c.data[t2], s2 = true;
            break;
          case "Node.js":
            _c.data = __privateGet(_a3 = _c, _u).call(_a3, _c.dataFile), delete _c.data[t2], __privateGet(_b = _c, _d).call(_b, _c.dataFile), s2 = true;
        }
    }
    return s2;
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
        _c.data = {}, t2 = true;
        break;
      case "Node.js":
        _c.data = __privateGet(_a3 = _c, _u).call(_a3, _c.dataFile), _c.data = {}, __privateGet(_b = _c, _d).call(_b, _c.dataFile), t2 = true;
    }
    return t2;
  }
};
_l = new WeakMap();
_u = new WeakMap();
_d = new WeakMap();
__publicField(_c, "data", null);
__publicField(_c, "dataFile", "box.dat");
__privateAdd(_c, _l, /^@(?<key>[^.]+)(?:\.(?<path>.*))?$/);
__privateAdd(_c, _u, (t2) => {
  if ("Node.js" !== e) return {};
  {
    _c.fs = _c.fs ? _c.fs : require("fs"), _c.path = _c.path ? _c.path : require("path");
    const e2 = _c.path.resolve(t2), a2 = _c.path.resolve(process.cwd(), t2), s2 = _c.fs.existsSync(e2), r2 = !s2 && _c.fs.existsSync(a2);
    if (!s2 && !r2) return {};
    {
      const t3 = s2 ? e2 : a2;
      try {
        return JSON.parse(_c.fs.readFileSync(t3));
      } catch (e3) {
        return {};
      }
    }
  }
});
__privateAdd(_c, _d, (t2 = _c.dataFile) => {
  if ("Node.js" === e) {
    _c.fs = _c.fs ? _c.fs : require("fs"), _c.path = _c.path ? _c.path : require("path");
    const e2 = _c.path.resolve(t2), a2 = _c.path.resolve(process.cwd(), t2), s2 = _c.fs.existsSync(e2), r2 = !s2 && _c.fs.existsSync(a2), o2 = JSON.stringify(_c.data);
    s2 ? _c.fs.writeFileSync(e2, o2) : r2 ? _c.fs.writeFileSync(a2, o2) : _c.fs.writeFileSync(e2, o2);
  }
});
let c = _c;
const n = "wloc_settings", i = $request.url || "";
function l(e2) {
  return parseFloat(String(e2 || "0").replace(",", "."));
}
const u = function(e2) {
  const t2 = e2.split("?")[1] || "", a2 = /* @__PURE__ */ new Map();
  for (const e3 of t2.split("&")) {
    if (!e3) continue;
    const t3 = e3.indexOf("="), s2 = -1 === t3 ? e3 : e3.slice(0, t3), r2 = -1 === t3 ? "" : e3.slice(t3 + 1);
    let o2, c2;
    try {
      o2 = decodeURIComponent(s2.replace(/\+/g, " "));
    } catch {
      o2 = s2;
    }
    try {
      c2 = decodeURIComponent(r2.replace(/\+/g, " "));
    } catch {
      c2 = r2;
    }
    a2.has(o2) || a2.set(o2, c2);
  }
  return a2;
}(i), d = u.get("action") || "save";
let g;
if (t.debug(`[wloc-settings] url=${i}, action=${d}`), "query" === d) try {
  const e2 = c.getItem(n);
  e2 && "object" == typeof e2 && e2.longitude && e2.latitude ? (g = { success: true, longitude: e2.longitude, latitude: e2.latitude, accuracy: e2.accuracy || 25, randomRadius: e2.randomRadius ?? 0, updatedAt: e2.updatedAt || null }, t.debug(`[wloc-settings] \u67E5\u8BE2: ${e2.longitude}, ${e2.latitude}`)) : g = { success: false, error: "\u65E0\u5DF2\u4FDD\u5B58\u7684\u5750\u6807" };
} catch (e2) {
  g = { success: false, error: e2.message || "\u8BFB\u53D6\u5931\u8D25" };
}
else if ("clear" === d) try {
  c.setItem(n, null), g = { success: true }, t.info("[wloc-settings] \u5DF2\u6E05\u9664\u5750\u6807\u6570\u636E");
} catch (e2) {
  g = { success: false, error: e2.message || "\u6E05\u9664\u5931\u8D25" }, t.error(`[wloc-settings] \u6E05\u9664\u5931\u8D25: ${e2.message}`);
}
else {
  const e2 = l(u.get("lon") || u.get("longitude")), a2 = l(u.get("lat") || u.get("latitude")), s2 = parseInt(u.get("acc") || u.get("accuracy") || "25", 10);
  if (!Number.isFinite(e2) || !Number.isFinite(a2) || Math.abs(a2) > 90 || Math.abs(e2) > 180) g = { success: false, error: "\u7F3A\u5C11 lon/lat \u53C2\u6570" };
  else {
    let r2 = {};
    try {
      const e3 = c.getItem(n);
      e3 && "object" == typeof e3 && (r2 = e3);
    } catch {
    }
    const o2 = { ...r2, longitude: e2, latitude: a2, accuracy: s2, updatedAt: new Date(Date.now() + 288e5).toISOString().replace("Z", "+08:00") }, i2 = u.get("randomRadius");
    null != i2 && "" !== i2 && (o2.randomRadius = l(i2));
    try {
      c.setItem(n, o2) ? (g = { success: true, longitude: e2, latitude: a2, accuracy: s2, randomRadius: o2.randomRadius ?? 0 }, t.info(`[wloc-settings] \u5DF2\u4FDD\u5B58: ${e2}, ${a2}`)) : (g = { success: false, error: "Storage.setItem \u8FD4\u56DE false" }, t.error("[wloc-settings] setItem \u8FD4\u56DE false"));
    } catch (e3) {
      g = { success: false, error: e3.message || "\u5199\u5165\u5931\u8D25" }, t.error(`[wloc-settings] ${e3.message}`);
    }
  }
}
const p = { status: 200, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, OPTIONS" }, body: JSON.stringify(g) };
o("Quantumult X" === e ? p : { response: p });
