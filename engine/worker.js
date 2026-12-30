(() => {
  var __defProp = Object.defineProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // node_modules/onnxruntime-web/dist/ort.wasm.bundle.min.mjs
  var ort_wasm_bundle_min_exports = {};
  __export(ort_wasm_bundle_min_exports, {
    InferenceSession: () => rs,
    TRACE: () => Cr,
    TRACE_EVENT_BEGIN: () => Pe,
    TRACE_EVENT_END: () => Ue,
    TRACE_FUNC_BEGIN: () => _e,
    TRACE_FUNC_END: () => De,
    Tensor: () => de,
    default: () => iu,
    env: () => Y,
    registerBackend: () => Je
  });
  var qt = Object.defineProperty;
  var Qa = Object.getOwnPropertyDescriptor;
  var Ka = Object.getOwnPropertyNames;
  var es = Object.prototype.hasOwnProperty;
  var Jt = ((n) => typeof __require < "u" ? __require : typeof Proxy < "u" ? new Proxy(n, { get: (t, a) => (typeof __require < "u" ? __require : t)[a] }) : n)(function(n) {
    if (typeof __require < "u") return __require.apply(this, arguments);
    throw Error('Dynamic require of "' + n + '" is not supported');
  });
  var N = (n, t, a) => () => {
    if (a) throw a[0];
    try {
      return n && (t = n(n = 0)), t;
    } catch (u) {
      throw a = [u], u;
    }
  };
  var ut = (n, t) => {
    for (var a in t) qt(n, a, { get: t[a], enumerable: true });
  };
  var ts = (n, t, a, u) => {
    if (t && typeof t == "object" || typeof t == "function") for (let o of Ka(t)) !es.call(n, o) && o !== a && qt(n, o, { get: () => t[o], enumerable: !(u = Qa(t, o)) || u.enumerable });
    return n;
  };
  var Xt = (n) => ts(qt({}, "__esModule", { value: true }), n);
  var ft;
  var Be;
  var Je;
  var ns;
  var pr;
  var Zt = N(() => {
    "use strict";
    ft = /* @__PURE__ */ new Map(), Be = [], Je = (n, t, a) => {
      if (t && typeof t.init == "function" && typeof t.createInferenceSessionHandler == "function") {
        let u = ft.get(n);
        if (u === void 0) ft.set(n, { backend: t, priority: a });
        else {
          if (u.priority > a) return;
          if (u.priority === a && u.backend !== t) throw new Error(`cannot register backend "${n}" using priority ${a}`);
        }
        if (a >= 0) {
          let o = Be.indexOf(n);
          o !== -1 && Be.splice(o, 1);
          for (let d = 0; d < Be.length; d++) if (ft.get(Be[d]).priority <= a) {
            Be.splice(d, 0, n);
            return;
          }
          Be.push(n);
        }
        return;
      }
      throw new TypeError("not a valid backend");
    }, ns = async (n) => {
      let t = ft.get(n);
      if (!t) return "backend not found.";
      if (t.initialized) return t.backend;
      if (t.aborted) return t.error;
      {
        let a = !!t.initPromise;
        try {
          return a || (t.initPromise = t.backend.init(n)), await t.initPromise, t.initialized = true, t.backend;
        } catch (u) {
          return a || (t.error = `${u}`, t.aborted = true), t.error;
        } finally {
          delete t.initPromise;
        }
      }
    }, pr = async (n) => {
      let t = n.executionProviders || [], a = t.map((m) => typeof m == "string" ? m : m.name), u = a.length === 0 ? Be : a, o, d = [], c = /* @__PURE__ */ new Set();
      for (let m of u) {
        let h = await ns(m);
        typeof h == "string" ? d.push({ name: m, err: h }) : (o || (o = h), o === h && c.add(m));
      }
      if (!o) throw new Error(`no available backend found. ERR: ${d.map((m) => `[${m.name}] ${m.err}`).join(", ")}`);
      for (let { name: m, err: h } of d) a.includes(m) && console.warn(`removing requested execution provider "${m}" from session options because it is not available: ${h}`);
      let l = t.filter((m) => c.has(typeof m == "string" ? m : m.name));
      return [o, new Proxy(n, { get: (m, h) => h === "executionProviders" ? l : Reflect.get(m, h) })];
    };
  });
  var mr = N(() => {
    "use strict";
    Zt();
  });
  var hr;
  var wr = N(() => {
    "use strict";
    hr = "1.30.0";
  });
  var br;
  var q;
  var Qt = N(() => {
    "use strict";
    wr();
    br = "warning", q = { wasm: {}, webgl: {}, webgpu: {}, versions: { common: hr }, set logLevel(n) {
      if (n !== void 0) {
        if (typeof n != "string" || ["verbose", "info", "warning", "error", "fatal"].indexOf(n) === -1) throw new Error(`Unsupported logging level: ${n}`);
        br = n;
      }
    }, get logLevel() {
      return br;
    } };
    Object.defineProperty(q, "logLevel", { enumerable: true });
  });
  var Y;
  var yr = N(() => {
    "use strict";
    Qt();
    Y = q;
  });
  var gr;
  var Er;
  var Tr = N(() => {
    "use strict";
    gr = (n, t) => {
      let a = typeof document < "u" ? document.createElement("canvas") : new OffscreenCanvas(1, 1);
      a.width = n.dims[3], a.height = n.dims[2];
      let u = a.getContext("2d");
      if (u != null) {
        let o, d;
        t?.tensorLayout !== void 0 && t.tensorLayout === "NHWC" ? (o = n.dims[2], d = n.dims[3]) : (o = n.dims[3], d = n.dims[2]);
        let c = t?.format !== void 0 ? t.format : "RGB", l = t?.norm, m, h;
        l === void 0 || l.mean === void 0 ? m = [255, 255, 255, 255] : typeof l.mean == "number" ? m = [l.mean, l.mean, l.mean, l.mean] : (m = [l.mean[0], l.mean[1], l.mean[2], 0], l.mean[3] !== void 0 && (m[3] = l.mean[3])), l === void 0 || l.bias === void 0 ? h = [0, 0, 0, 0] : typeof l.bias == "number" ? h = [l.bias, l.bias, l.bias, l.bias] : (h = [l.bias[0], l.bias[1], l.bias[2], 0], l.bias[3] !== void 0 && (h[3] = l.bias[3]));
        let g = d * o, b = 0, y = g, T = g * 2, I = -1;
        c === "RGBA" ? (b = 0, y = g, T = g * 2, I = g * 3) : c === "RGB" ? (b = 0, y = g, T = g * 2) : c === "RBG" && (b = 0, T = g, y = g * 2);
        for (let D = 0; D < d; D++) for (let $ = 0; $ < o; $++) {
          let v = (n.data[b++] - h[0]) * m[0], A = (n.data[y++] - h[1]) * m[1], F = (n.data[T++] - h[2]) * m[2], P = I === -1 ? 255 : (n.data[I++] - h[3]) * m[3];
          u.fillStyle = "rgba(" + v + "," + A + "," + F + "," + P + ")", u.fillRect($, D, 1, 1);
        }
        if ("toDataURL" in a) return a.toDataURL();
        throw new Error("toDataURL is not supported");
      } else throw new Error("Can not access image data");
    }, Er = (n, t) => {
      let a = typeof document < "u" ? document.createElement("canvas").getContext("2d") : new OffscreenCanvas(1, 1).getContext("2d"), u;
      if (a != null) {
        let o, d, c;
        t?.tensorLayout !== void 0 && t.tensorLayout === "NHWC" ? (o = n.dims[2], d = n.dims[1], c = n.dims[3]) : (o = n.dims[3], d = n.dims[2], c = n.dims[1]);
        let l = t !== void 0 && t.format !== void 0 ? t.format : "RGB", m = t?.norm, h, g;
        m === void 0 || m.mean === void 0 ? h = [255, 255, 255, 255] : typeof m.mean == "number" ? h = [m.mean, m.mean, m.mean, m.mean] : (h = [m.mean[0], m.mean[1], m.mean[2], 255], m.mean[3] !== void 0 && (h[3] = m.mean[3])), m === void 0 || m.bias === void 0 ? g = [0, 0, 0, 0] : typeof m.bias == "number" ? g = [m.bias, m.bias, m.bias, m.bias] : (g = [m.bias[0], m.bias[1], m.bias[2], 0], m.bias[3] !== void 0 && (g[3] = m.bias[3]));
        let b = d * o;
        if (t !== void 0 && (t.format !== void 0 && c === 4 && t.format !== "RGBA" || c === 3 && t.format !== "RGB" && t.format !== "BGR")) throw new Error("Tensor format doesn't match input tensor dims");
        let y = 4, T = 0, I = 1, D = 2, $ = 3, v = 0, A = b, F = b * 2, P = -1;
        l === "RGBA" ? (v = 0, A = b, F = b * 2, P = b * 3) : l === "RGB" ? (v = 0, A = b, F = b * 2) : l === "RBG" && (v = 0, F = b, A = b * 2), u = a.createImageData(o, d);
        for (let k = 0; k < d * o; T += y, I += y, D += y, $ += y, k++) u.data[T] = (n.data[v++] - g[0]) * h[0], u.data[I] = (n.data[A++] - g[1]) * h[1], u.data[D] = (n.data[F++] - g[2]) * h[2], u.data[$] = P === -1 ? 255 : (n.data[P++] - g[3]) * h[3];
      } else throw new Error("Can not access image data");
      return u;
    };
  });
  var Kt;
  var Sr;
  var vr;
  var Ar;
  var Or;
  var Ir;
  var Br = N(() => {
    "use strict";
    ct();
    Kt = (n, t) => {
      if (n === void 0) throw new Error("Image buffer must be defined");
      if (t.height === void 0 || t.width === void 0) throw new Error("Image height and width must be defined");
      if (t.tensorLayout === "NHWC") throw new Error("NHWC Tensor layout is not supported yet");
      let { height: a, width: u } = t, o = t.norm ?? { mean: 255, bias: 0 }, d, c;
      typeof o.mean == "number" ? d = [o.mean, o.mean, o.mean, o.mean] : d = [o.mean[0], o.mean[1], o.mean[2], o.mean[3] ?? 255], typeof o.bias == "number" ? c = [o.bias, o.bias, o.bias, o.bias] : c = [o.bias[0], o.bias[1], o.bias[2], o.bias[3] ?? 0];
      let l = t.format !== void 0 ? t.format : "RGBA", m = t.tensorFormat !== void 0 && t.tensorFormat !== void 0 ? t.tensorFormat : "RGB", h = a * u, g = m === "RGBA" ? new Float32Array(h * 4) : new Float32Array(h * 3), b = 4, y = 0, T = 1, I = 2, D = 3, $ = 0, v = h, A = h * 2, F = -1;
      l === "RGB" && (b = 3, y = 0, T = 1, I = 2, D = -1), m === "RGBA" ? F = h * 3 : m === "RBG" ? ($ = 0, A = h, v = h * 2) : m === "BGR" && (A = 0, v = h, $ = h * 2);
      for (let k = 0; k < h; k++, y += b, I += b, T += b, D += b) g[$++] = (n[y] + c[0]) / d[0], g[v++] = (n[T] + c[1]) / d[1], g[A++] = (n[I] + c[2]) / d[2], F !== -1 && D !== -1 && (g[F++] = (n[D] + c[3]) / d[3]);
      return m === "RGBA" ? new Z("float32", g, [1, 4, a, u]) : new Z("float32", g, [1, 3, a, u]);
    }, Sr = async (n, t) => {
      let a = typeof HTMLImageElement < "u" && n instanceof HTMLImageElement, u = typeof ImageData < "u" && n instanceof ImageData, o = typeof ImageBitmap < "u" && n instanceof ImageBitmap, d = typeof n == "string", c, l = t ?? {}, m = () => {
        if (typeof document < "u") return document.createElement("canvas");
        if (typeof OffscreenCanvas < "u") return new OffscreenCanvas(1, 1);
        throw new Error("Canvas is not supported");
      }, h = (g) => typeof HTMLCanvasElement < "u" && g instanceof HTMLCanvasElement || g instanceof OffscreenCanvas ? g.getContext("2d") : null;
      if (a) {
        let g = m();
        g.width = n.width, g.height = n.height;
        let b = h(g);
        if (b != null) {
          let y = n.height, T = n.width;
          if (t !== void 0 && t.resizedHeight !== void 0 && t.resizedWidth !== void 0 && (y = t.resizedHeight, T = t.resizedWidth), t !== void 0) {
            if (l = t, t.tensorFormat !== void 0) throw new Error("Image input config format must be RGBA for HTMLImageElement");
            l.tensorFormat = "RGBA", l.height = y, l.width = T;
          } else l.tensorFormat = "RGBA", l.height = y, l.width = T;
          b.drawImage(n, 0, 0), c = b.getImageData(0, 0, T, y).data;
        } else throw new Error("Can not access image data");
      } else if (u) {
        let g, b;
        if (t !== void 0 && t.resizedWidth !== void 0 && t.resizedHeight !== void 0 ? (g = t.resizedHeight, b = t.resizedWidth) : (g = n.height, b = n.width), t !== void 0 && (l = t), l.format = "RGBA", l.height = g, l.width = b, t !== void 0) {
          let y = m();
          y.width = b, y.height = g;
          let T = h(y);
          if (T != null) T.putImageData(n, 0, 0), c = T.getImageData(0, 0, b, g).data;
          else throw new Error("Can not access image data");
        } else c = n.data;
      } else if (o) {
        if (t === void 0) throw new Error("Please provide image config with format for Imagebitmap");
        let g = m();
        g.width = n.width, g.height = n.height;
        let b = h(g);
        if (b != null) {
          let y = n.height, T = n.width;
          return b.drawImage(n, 0, 0, T, y), c = b.getImageData(0, 0, T, y).data, l.height = y, l.width = T, Kt(c, l);
        } else throw new Error("Can not access image data");
      } else {
        if (d) return new Promise((g, b) => {
          let y = m(), T = h(y);
          if (!n || !T) return b();
          let I = new Image();
          I.crossOrigin = "Anonymous", I.src = n, I.onload = () => {
            y.width = I.width, y.height = I.height, T.drawImage(I, 0, 0, y.width, y.height);
            let D = T.getImageData(0, 0, y.width, y.height);
            l.height = y.height, l.width = y.width, g(Kt(D.data, l));
          };
        });
        throw new Error("Input data provided is not supported - aborted tensor creation");
      }
      if (c !== void 0) return Kt(c, l);
      throw new Error("Input data provided is not supported - aborted tensor creation");
    }, vr = (n, t) => {
      let { width: a, height: u, download: o, dispose: d } = t, c = [1, u, a, 4];
      return new Z({ location: "texture", type: "float32", texture: n, dims: c, download: o, dispose: d });
    }, Ar = (n, t) => {
      let { dataType: a, dims: u, download: o, dispose: d } = t;
      return new Z({ location: "gpu-buffer", type: a ?? "float32", gpuBuffer: n, dims: u, download: o, dispose: d });
    }, Or = (n, t) => {
      let { dataType: a, dims: u, download: o, dispose: d } = t;
      return new Z({ location: "ml-tensor", type: a ?? "float32", mlTensor: n, dims: u, download: o, dispose: d });
    }, Ir = (n, t, a) => new Z({ location: "cpu-pinned", type: n, data: t, dims: a ?? [t.length] });
  });
  var Le;
  var Xe;
  var Lr;
  var _r;
  var Dr = N(() => {
    "use strict";
    Le = /* @__PURE__ */ new Map([["float32", Float32Array], ["uint8", Uint8Array], ["int8", Int8Array], ["uint16", Uint16Array], ["int16", Int16Array], ["int32", Int32Array], ["bool", Uint8Array], ["float64", Float64Array], ["uint32", Uint32Array], ["int4", Uint8Array], ["uint4", Uint8Array]]), Xe = /* @__PURE__ */ new Map([[Float32Array, "float32"], [Uint8Array, "uint8"], [Int8Array, "int8"], [Uint16Array, "uint16"], [Int16Array, "int16"], [Int32Array, "int32"], [Float64Array, "float64"], [Uint32Array, "uint32"]]), Lr = false, _r = () => {
      if (!Lr) {
        Lr = true;
        let n = typeof BigInt64Array < "u" && BigInt64Array.from, t = typeof BigUint64Array < "u" && BigUint64Array.from, a = globalThis.Float16Array, u = typeof a < "u" && a.from;
        n && (Le.set("int64", BigInt64Array), Xe.set(BigInt64Array, "int64")), t && (Le.set("uint64", BigUint64Array), Xe.set(BigUint64Array, "uint64")), u ? (Le.set("float16", a), Xe.set(a, "float16")) : Le.set("float16", Uint16Array);
      }
    };
  });
  var Pr;
  var Ur;
  var xr = N(() => {
    "use strict";
    ct();
    Pr = (n) => {
      let t = 1;
      for (let a = 0; a < n.length; a++) {
        let u = n[a];
        if (typeof u != "number" || !Number.isSafeInteger(u)) throw new TypeError(`dims[${a}] must be an integer, got: ${u}`);
        if (u < 0) throw new RangeError(`dims[${a}] must be a non-negative integer, got: ${u}`);
        t *= u;
      }
      return t;
    }, Ur = (n, t) => {
      switch (n.location) {
        case "cpu":
          return new Z(n.type, n.data, t);
        case "cpu-pinned":
          return new Z({ location: "cpu-pinned", data: n.data, type: n.type, dims: t });
        case "texture":
          return new Z({ location: "texture", texture: n.texture, type: n.type, dims: t });
        case "gpu-buffer":
          return new Z({ location: "gpu-buffer", gpuBuffer: n.gpuBuffer, type: n.type, dims: t });
        case "ml-tensor":
          return new Z({ location: "ml-tensor", mlTensor: n.mlTensor, type: n.type, dims: t });
        default:
          throw new Error(`tensorReshape: tensor location ${n.location} is not supported`);
      }
    };
  });
  var Z;
  var ct = N(() => {
    "use strict";
    Tr();
    Br();
    Dr();
    xr();
    Z = class {
      constructor(t, a, u) {
        _r();
        let o, d;
        if (typeof t == "object" && "location" in t) switch (this.dataLocation = t.location, o = t.type, d = t.dims, t.location) {
          case "cpu-pinned": {
            let l = Le.get(o);
            if (!l) throw new TypeError(`unsupported type "${o}" to create tensor from pinned buffer`);
            if (!(t.data instanceof l)) throw new TypeError(`buffer should be of type ${l.name}`);
            this.cpuData = t.data;
            break;
          }
          case "texture": {
            if (o !== "float32") throw new TypeError(`unsupported type "${o}" to create tensor from texture`);
            this.gpuTextureData = t.texture, this.downloader = t.download, this.disposer = t.dispose;
            break;
          }
          case "gpu-buffer": {
            if (o !== "float32" && o !== "float16" && o !== "int32" && o !== "int64" && o !== "uint32" && o !== "uint8" && o !== "bool" && o !== "uint4" && o !== "int4") throw new TypeError(`unsupported type "${o}" to create tensor from gpu buffer`);
            this.gpuBufferData = t.gpuBuffer, this.downloader = t.download, this.disposer = t.dispose;
            break;
          }
          case "ml-tensor": {
            if (o !== "float32" && o !== "float16" && o !== "int32" && o !== "int64" && o !== "uint32" && o !== "uint64" && o !== "int8" && o !== "uint8" && o !== "bool" && o !== "uint4" && o !== "int4") throw new TypeError(`unsupported type "${o}" to create tensor from MLTensor`);
            this.mlTensorData = t.mlTensor, this.downloader = t.download, this.disposer = t.dispose;
            break;
          }
          default:
            throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`);
        }
        else {
          let l, m;
          if (typeof t == "string") if (o = t, m = u, t === "string") {
            if (!Array.isArray(a)) throw new TypeError("A string tensor's data must be a string array.");
            l = a;
          } else {
            let h = Le.get(t);
            if (h === void 0) throw new TypeError(`Unsupported tensor type: ${t}.`);
            if (Array.isArray(a)) {
              if (t === "float16" && h === Uint16Array || t === "uint4" || t === "int4") throw new TypeError(`Creating a ${t} tensor from number array is not supported. Please use ${h.name} as data.`);
              t === "uint64" || t === "int64" ? l = h.from(a, BigInt) : l = h.from(a);
            } else if (a instanceof h) l = a;
            else if (a instanceof Uint8ClampedArray) if (t === "uint8") l = Uint8Array.from(a);
            else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");
            else if (t === "float16" && a instanceof Uint16Array && h !== Uint16Array) l = new globalThis.Float16Array(a.buffer, a.byteOffset, a.length);
            else throw new TypeError(`A ${o} tensor's data must be type of ${h}`);
          }
          else if (m = a, Array.isArray(t)) {
            if (t.length === 0) throw new TypeError("Tensor type cannot be inferred from an empty array.");
            let h = typeof t[0];
            if (h === "string") o = "string", l = t;
            else if (h === "boolean") o = "bool", l = Uint8Array.from(t);
            else throw new TypeError(`Invalid element type of data array: ${h}.`);
          } else if (t instanceof Uint8ClampedArray) o = "uint8", l = Uint8Array.from(t);
          else {
            let h = Xe.get(t.constructor);
            if (h === void 0) throw new TypeError(`Unsupported type for tensor data: ${t.constructor}.`);
            o = h, l = t;
          }
          if (m === void 0) m = [l.length];
          else if (!Array.isArray(m)) throw new TypeError("A tensor's dims must be a number array");
          d = m, this.cpuData = l, this.dataLocation = "cpu";
        }
        let c = Pr(d);
        if (this.cpuData && c !== this.cpuData.length && !((o === "uint4" || o === "int4") && Math.ceil(c / 2) === this.cpuData.length)) throw new Error(`Tensor's size(${c}) does not match data length(${this.cpuData.length}).`);
        this.type = o, this.dims = d, this.size = c;
      }
      static async fromImage(t, a) {
        return Sr(t, a);
      }
      static fromTexture(t, a) {
        return vr(t, a);
      }
      static fromGpuBuffer(t, a) {
        return Ar(t, a);
      }
      static fromMLTensor(t, a) {
        return Or(t, a);
      }
      static fromPinnedBuffer(t, a, u) {
        return Ir(t, a, u);
      }
      toDataURL(t) {
        return gr(this, t);
      }
      toImageData(t) {
        return Er(this, t);
      }
      get data() {
        if (this.ensureValid(), !this.cpuData) throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");
        return this.cpuData;
      }
      get location() {
        return this.dataLocation;
      }
      get texture() {
        if (this.ensureValid(), !this.gpuTextureData) throw new Error("The data is not stored as a WebGL texture.");
        return this.gpuTextureData;
      }
      get gpuBuffer() {
        if (this.ensureValid(), !this.gpuBufferData) throw new Error("The data is not stored as a WebGPU buffer.");
        return this.gpuBufferData;
      }
      get mlTensor() {
        if (this.ensureValid(), !this.mlTensorData) throw new Error("The data is not stored as a WebNN MLTensor.");
        return this.mlTensorData;
      }
      async getData(t) {
        switch (this.ensureValid(), this.dataLocation) {
          case "cpu":
          case "cpu-pinned":
            return this.data;
          case "texture":
          case "gpu-buffer":
          case "ml-tensor": {
            if (!this.downloader) throw new Error("The current tensor is not created with a specified data downloader.");
            if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
            try {
              this.isDownloading = true;
              let a = await this.downloader();
              return this.downloader = void 0, this.dataLocation = "cpu", this.cpuData = a, t && this.disposer && (this.disposer(), this.disposer = void 0), a;
            } finally {
              this.isDownloading = false;
            }
          }
          default:
            throw new Error(`cannot get data from location: ${this.dataLocation}`);
        }
      }
      dispose() {
        if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
        this.disposer && (this.disposer(), this.disposer = void 0), this.cpuData = void 0, this.gpuTextureData = void 0, this.gpuBufferData = void 0, this.mlTensorData = void 0, this.downloader = void 0, this.isDownloading = void 0, this.dataLocation = "none";
      }
      ensureValid() {
        if (this.dataLocation === "none") throw new Error("The tensor is disposed.");
      }
      reshape(t) {
        if (this.ensureValid(), this.downloader || this.disposer) throw new Error("Cannot reshape a tensor that owns GPU resource.");
        return Ur(this, t);
      }
    };
  });
  var de;
  var en = N(() => {
    "use strict";
    ct();
    de = Z;
  });
  var Cr;
  var Mr;
  var _e;
  var De;
  var Pe;
  var Ue;
  var tn = N(() => {
    "use strict";
    Qt();
    Cr = (n, t) => {
      (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || console.timeStamp(`${n}::ORT::${t}`);
    }, Mr = (n, t) => {
      let a = new Error().stack?.split(/\r\n|\r|\n/g) || [], u = false;
      for (let o = 0; o < a.length; o++) {
        if (u && !a[o].includes("TRACE_FUNC")) {
          let d = `FUNC_${n}::${a[o].trim().split(" ")[1]}`;
          t && (d += `::${t}`), Cr("CPU", d);
          return;
        }
        a[o].includes("TRACE_FUNC") && (u = true);
      }
    }, _e = (n) => {
      (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || Mr("BEGIN", n);
    }, De = (n) => {
      (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || Mr("END", n);
    }, Pe = (n) => {
      (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || console.time(`ORT::${n}`);
    }, Ue = (n) => {
      (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || console.timeEnd(`ORT::${n}`);
    };
  });
  var lt;
  var Rr = N(() => {
    "use strict";
    Zt();
    en();
    tn();
    lt = class n {
      constructor(t) {
        this.handler = t;
      }
      async run(t, a, u) {
        _e(), Pe("InferenceSession.run");
        let o = {}, d = {};
        if (typeof t != "object" || t === null || t instanceof de || Array.isArray(t)) throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");
        let c = true;
        if (typeof a == "object") {
          if (a === null) throw new TypeError("Unexpected argument[1]: cannot be null.");
          if (a instanceof de) throw new TypeError("'fetches' cannot be a Tensor");
          if (Array.isArray(a)) {
            if (a.length === 0) throw new TypeError("'fetches' cannot be an empty array.");
            c = false;
            for (let h of a) {
              if (typeof h != "string") throw new TypeError("'fetches' must be a string array or an object.");
              if (this.outputNames.indexOf(h) === -1) throw new RangeError(`'fetches' contains invalid output name: ${h}.`);
              o[h] = null;
            }
            if (typeof u == "object" && u !== null) d = u;
            else if (typeof u < "u") throw new TypeError("'options' must be an object.");
          } else {
            let h = false, g = Object.getOwnPropertyNames(a);
            for (let b of this.outputNames) if (g.indexOf(b) !== -1) {
              let y = a[b];
              (y === null || y instanceof de) && (h = true, c = false, o[b] = y);
            }
            if (h) {
              if (typeof u == "object" && u !== null) d = u;
              else if (typeof u < "u") throw new TypeError("'options' must be an object.");
            } else d = a;
          }
        } else if (typeof a < "u") throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");
        for (let h of this.inputNames) if (typeof t[h] > "u") throw new Error(`input '${h}' is missing in 'feeds'.`);
        if (c) for (let h of this.outputNames) o[h] = null;
        let l = await this.handler.run(t, o, d), m = {};
        for (let h in l) if (Object.hasOwnProperty.call(l, h)) {
          let g = l[h];
          g instanceof de ? m[h] = g : m[h] = new de(g.type, g.data, g.dims);
        }
        return Ue("InferenceSession.run"), De(), m;
      }
      async release() {
        return this.handler.dispose();
      }
      static async create(t, a, u, o) {
        _e(), Pe("InferenceSession.create");
        let d, c = {};
        if (typeof t == "string") {
          if (d = t, typeof a == "object" && a !== null) c = a;
          else if (typeof a < "u") throw new TypeError("'options' must be an object.");
        } else if (t instanceof Uint8Array) {
          if (d = t, typeof a == "object" && a !== null) c = a;
          else if (typeof a < "u") throw new TypeError("'options' must be an object.");
        } else if (t instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && t instanceof SharedArrayBuffer) {
          let g = t, b = 0, y = t.byteLength;
          if (typeof a == "object" && a !== null) c = a;
          else if (typeof a == "number") {
            if (b = a, !Number.isSafeInteger(b)) throw new RangeError("'byteOffset' must be an integer.");
            if (b < 0 || b >= g.byteLength) throw new RangeError(`'byteOffset' is out of range [0, ${g.byteLength}).`);
            if (y = t.byteLength - b, typeof u == "number") {
              if (y = u, !Number.isSafeInteger(y)) throw new RangeError("'byteLength' must be an integer.");
              if (y <= 0 || b + y > g.byteLength) throw new RangeError(`'byteLength' is out of range (0, ${g.byteLength - b}].`);
              if (typeof o == "object" && o !== null) c = o;
              else if (typeof o < "u") throw new TypeError("'options' must be an object.");
            } else if (typeof u < "u") throw new TypeError("'byteLength' must be a number.");
          } else if (typeof a < "u") throw new TypeError("'options' must be an object.");
          d = new Uint8Array(g, b, y);
        } else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");
        let [l, m] = await pr(c), h = await l.createInferenceSessionHandler(d, m);
        return Ue("InferenceSession.create"), De(), new n(h);
      }
      startProfiling() {
        this.handler.startProfiling();
      }
      endProfiling() {
        this.handler.endProfiling();
      }
      get inputNames() {
        return this.handler.inputNames;
      }
      get outputNames() {
        return this.handler.outputNames;
      }
      get inputMetadata() {
        return this.handler.inputMetadata;
      }
      get outputMetadata() {
        return this.handler.outputMetadata;
      }
    };
  });
  var rs;
  var Fr = N(() => {
    "use strict";
    Rr();
    rs = lt;
  });
  var Nr = N(() => {
    "use strict";
  });
  var kr = N(() => {
    "use strict";
  });
  var Wr = N(() => {
    "use strict";
  });
  var Gr = N(() => {
    "use strict";
  });
  var nn = {};
  ut(nn, { InferenceSession: () => rs, TRACE: () => Cr, TRACE_EVENT_BEGIN: () => Pe, TRACE_EVENT_END: () => Ue, TRACE_FUNC_BEGIN: () => _e, TRACE_FUNC_END: () => De, Tensor: () => de, env: () => Y, registerBackend: () => Je });
  var Te = N(() => {
    "use strict";
    mr();
    yr();
    Fr();
    en();
    Nr();
    kr();
    tn();
    Wr();
    Gr();
  });
  var dt = N(() => {
    "use strict";
  });
  var jr = {};
  ut(jr, { default: () => os });
  var zr;
  var Hr;
  var os;
  var Vr = N(() => {
    "use strict";
    rn();
    xe();
    pt();
    zr = "ort-wasm-proxy-worker", Hr = globalThis.self?.name === zr;
    Hr && (self.onmessage = (n) => {
      let { type: t, in: a } = n.data;
      try {
        switch (t) {
          case "init-wasm":
            mt(a.wasm).then(() => {
              ht(a).then(() => {
                postMessage({ type: t });
              }, (u) => {
                postMessage({ type: t, err: u });
              });
            }, (u) => {
              postMessage({ type: t, err: u });
            });
            break;
          case "init-ep": {
            let { epName: u, env: o } = a;
            wt(o, u).then(() => {
              postMessage({ type: t });
            }, (d) => {
              postMessage({ type: t, err: d });
            });
            break;
          }
          case "copy-from": {
            let { buffer: u } = a, o = Ze(u);
            postMessage({ type: t, out: o });
            break;
          }
          case "create": {
            let { model: u, options: o } = a;
            bt(u, o).then((d) => {
              postMessage({ type: t, out: d });
            }, (d) => {
              postMessage({ type: t, err: d });
            });
            break;
          }
          case "release":
            yt(a), postMessage({ type: t });
            break;
          case "run": {
            let { sessionId: u, inputIndices: o, inputs: d, outputIndices: c, options: l } = a;
            gt(u, o, d, c, new Array(c.length).fill(null), l).then((m) => {
              m.some((h) => h[3] !== "cpu") ? postMessage({ type: t, err: "Proxy does not support non-cpu tensor location." }) : postMessage({ type: t, out: m }, Tt([...d, ...m]));
            }, (m) => {
              postMessage({ type: t, err: m });
            });
            break;
          }
          case "end-profiling":
            Et(a), postMessage({ type: t });
            break;
          default:
        }
      } catch (u) {
        postMessage({ type: t, err: u });
      }
    });
    os = Hr ? null : (n) => new Worker(n ?? oe, { type: "module", name: zr });
  });
  var qr = {};
  ut(qr, { default: () => as });
  async function Yr(n = {}) {
    var t = n, a = !!globalThis.window, u = !!globalThis.WorkerGlobalScope, o = u && self.name?.startsWith("em-pthread");
    t.mountExternalData = (e, r) => {
      e.startsWith("./") && (e = e.substring(2)), (t.Tb || (t.Tb = /* @__PURE__ */ new Map())).set(e, r);
    }, t.unmountExternalData = () => {
      delete t.Tb, delete t.mc, delete t.lc, delete t.nc;
    }, globalThis.SharedArrayBuffer ?? new WebAssembly.Memory({ initial: 0, maximum: 0, shared: true }).buffer.constructor;
    var d, c, l = (e, r) => {
      throw r;
    }, m = self.location.href, h = "";
    if (a || u) {
      try {
        h = new URL(".", m).href;
      } catch {
      }
      u && (c = (e) => {
        var r = new XMLHttpRequest();
        return r.open("GET", e, false), r.responseType = "arraybuffer", r.send(null), new Uint8Array(r.response);
      }), d = async (e) => {
        if (k(e)) return new Promise((i, s) => {
          var f = new XMLHttpRequest();
          f.open("GET", e, true), f.responseType = "arraybuffer", f.onload = () => {
            f.status == 200 || f.status == 0 && f.response ? i(f.response) : s(f.status);
          }, f.onerror = s, f.send(null);
        });
        var r = await fetch(e, { credentials: "same-origin" });
        if (r.ok) return r.arrayBuffer();
        throw Error(r.status + " : " + r.url);
      };
    }
    var g, b, y, T, I, D, $ = console.log.bind(console), v = console.error.bind(console), A = $, F = v, P = false, k = (e) => e.startsWith("file://");
    function w() {
      ge.buffer != H.buffer && ee();
    }
    if (o) {
      let e = function(r) {
        try {
          var i = r.data, s = i.Rb;
          if (s === "load") {
            let f = [];
            self.onmessage = (p) => f.push(p), D = () => {
              postMessage({ Rb: "loaded" });
              for (let p of f) e(p);
              self.onmessage = e;
            };
            for (let p of i.ac) t[p] && !t[p].proxy || (t[p] = (...E) => {
              postMessage({ Rb: "callHandler", $b: p, args: E });
            }, p == "print" && (A = t[p]), p == "printErr" && (F = t[p]));
            ge = i.fc, ee(), b = i.hc, Ut(), it();
          } else if (s === "run") {
            (function(f) {
              var p = (w(), W)[f + 52 >>> 2 >>> 0];
              f = (w(), W)[f + 56 >>> 2 >>> 0], ir(p, p - f), _(p);
            })(i.Qb), zt(i.Qb, 0, 0, 1, 0, 0), wn(), Ft(i.Qb), Q ||= true;
            try {
              Io(i.dc, i.Vb);
            } catch (f) {
              if (f != "unwind") throw f;
            }
          } else i.target !== "setimmediate" && (s === "checkMailbox" ? Q && rt() : s && (F(`worker: received unknown command ${s}`), F(i)));
        } catch (f) {
          throw nr(), f;
        }
      };
      var As = e, Q = false;
      self.onunhandledrejection = (r) => {
        throw r.reason || r;
      }, self.onmessage = e;
    }
    var H, ne, pe, B, W, re, me, O, K, je = false;
    function ee() {
      var e = ge.buffer;
      t.HEAP8 = H = new Int8Array(e), pe = new Int16Array(e), t.HEAPU8 = ne = new Uint8Array(e), new Uint16Array(e), t.HEAP32 = B = new Int32Array(e), t.HEAPU32 = W = new Uint32Array(e), re = new Float32Array(e), me = new Float64Array(e), O = new BigInt64Array(e), new BigUint64Array(e);
    }
    function he() {
      je = true, o ? D() : Ee.Va();
    }
    function j(e) {
      throw F(e = "Aborted(" + e + ")"), P = true, e = new WebAssembly.RuntimeError(e + ". Build with -sASSERTIONS for more info."), I?.(e), e;
    }
    function J() {
      return { a: { T: ca, f: Bo, w: Lo, e: _o, k: Do, h: Po, L: Uo, b: xo, G: Co, ua: vn, j: Mo, M: In, La: Bn, qa: Ln, sa: _n, Ma: Dn, Ja: Pn, Ca: Un, Ia: xn, Z: Cn, ra: Mn, oa: Rn, Ka: Fn, pa: Nn, Ra: Ro, Fa: Fo, ma: ko, va: Wo, ja: Go, U: $o, Ea: Ft, Oa: zo, za: Ho, Aa: jo, Ba: Vo, xa: $n, ya: zn, ka: Hn, Ta: qo, Qa: Zo, W: Qo, V: Ko, Pa: Jo, F: ea, Na: ta, na, u: Yo, H: ra, S: at, la: aa, ba: oa, Ua: sa, Ga: Yn, Ha: qn, ta: ye, I: Jn, wa: Xn, Y: Zn, Da: Qn, X: Kn, $: Ya, N: $a, aa: Va, O: Ga, v: Da, d: ma, m: da, n: la, r: Aa, ca: Na, E: Fa, o: ba, P: ka, C: za, J: Ra, da: Ma, ea: Ca, z: Oa, fa: Ua, Q: xa, ga: Pa, y: La, D: Wa, c: pa, q: wa, i: ha, _: qa, l: ga, p: Ea, s: ya, t: Ta, x: Ia, R: _a, A: Ha, K: Ba, B: ja, ha: va, ia: Sa, g: ua, a: ge, Sa: V } };
    }
    async function Ut() {
      function e(s, f) {
        return Ee = s.exports, Ee = (function() {
          var p = Ee, E = (C) => () => C() >>> 0, S = (C) => (R) => C(R) >>> 0;
          return (p = Object.assign({}, p)).ub = E(p.ub), p.wb = S(p.wb), p.Kb = S(p.Kb), p.Lb = E(p.Lb), p.Pb = S(p.Pb), p;
        })(), mn.push(Ee.xb), s = Ee, t._OrtInit = s.Wa, t._OrtGetLastError = s.Xa, t._OrtCreateSessionOptions = s.Ya, t._OrtAppendExecutionProvider = s.Za, t._OrtAddFreeDimensionOverride = s._a, t._OrtAddSessionConfigEntry = s.$a, t._OrtReleaseSessionOptions = s.ab, t._OrtCreateSession = s.bb, t._OrtReleaseSession = s.cb, t._OrtGetInputOutputCount = s.db, t._OrtGetInputOutputMetadata = s.eb, t._OrtFree = s.fb, t._OrtCreateTensor = s.gb, t._OrtGetTensorData = s.hb, t._OrtReleaseTensor = s.ib, t._OrtCreateRunOptions = s.jb, t._OrtAddRunConfigEntry = s.kb, t._OrtReleaseRunOptions = s.lb, t._OrtCreateBinding = s.mb, t._OrtBindInput = s.nb, t._OrtBindOutput = s.ob, t._OrtClearBoundOutputs = s.pb, t._OrtReleaseBinding = s.qb, t._OrtRunWithBinding = s.rb, t._OrtRun = s.sb, t._OrtEndProfiling = s.tb, st = s.ub, er = t._free = s.vb, tr = t._malloc = s.wb, zt = s.zb, nr = s.Ab, rr = s.Bb, or = s.Cb, Ht = s.Db, ar = s.Eb, sr = s.Fb, x = s.Gb, qe = s.Hb, ir = s.Ib, _ = s.Jb, jt = s.Kb, U = s.Lb, ur = s.Mb, Vt = s.Nb, fr = s.Ob, cr = s.Pb, lr = s.yb, b = f, Ee;
      }
      var r, i = J();
      return t.instantiateWasm ? new Promise((s) => {
        t.instantiateWasm(i, (f, p) => {
          s(e(f, p));
        });
      }) : o ? e(new WebAssembly.Instance(b, J()), b) : (K ??= t.locateFile ? t.locateFile ? t.locateFile("ort-wasm-simd-threaded.wasm", h) : h + "ort-wasm-simd-threaded.wasm" : new URL("ort-wasm-simd-threaded.wasm", self.location.href).href, r = await (async function(s) {
        var f = K;
        if (!g && !k(f)) try {
          var p = fetch(f, { credentials: "same-origin" });
          return await WebAssembly.instantiateStreaming(p, s);
        } catch (E) {
          F(`wasm streaming compile failed: ${E}`), F("falling back to ArrayBuffer instantiation");
        }
        return (async function(E, S) {
          try {
            var C = await (async function(R) {
              if (!g) try {
                var X = await d(R);
                return new Uint8Array(X);
              } catch {
              }
              if (R == K && g) R = new Uint8Array(g);
              else {
                if (!c) throw "both async and sync fetching of the wasm failed";
                R = c(R);
              }
              return R;
            })(E);
            return await WebAssembly.instantiate(C, S);
          } catch (R) {
            F(`failed to asynchronously prepare wasm: ${R}`), j(R);
          }
        })(f, s);
      })(i), e(r.instance, r.module));
    }
    class Se {
      name = "ExitStatus";
      constructor(r) {
        this.message = `Program terminated with exit(${r})`, this.status = r;
      }
    }
    var ve = (e) => {
      e.terminate(), e.onmessage = () => {
      };
    }, Ve = [], Re = 0, te = null, ue = (e) => {
      ce.length == 0 && (yn(), bn(ce[0]));
      var r = ce.pop();
      if (!r) return 6;
      Fe.push(r), Ae[e.Qb] = r, r.Qb = e.Qb;
      var i = { Rb: "run", dc: e.cc, Vb: e.Vb, Qb: e.Qb };
      return r.postMessage(i, e.Zb), 0;
    }, se = 0, L = (e, r, ...i) => {
      var s, f = 16 * i.length, p = U(), E = jt(f), S = E >>> 3;
      for (s of i) typeof s == "bigint" ? ((w(), O)[S++ >>> 0] = 1n, (w(), O)[S++ >>> 0] = s) : ((w(), O)[S++ >>> 0] = 0n, (w(), me)[S++ >>> 0] = s);
      return e = rr(e, 0, f, E, r), _(p), e;
    };
    function V(e) {
      if (o) return L(0, 1, e);
      if (y = e, !(0 < se)) {
        for (var r of Fe) ve(r);
        for (r of ce) ve(r);
        ce = [], Fe = [], Ae = {}, P = true;
      }
      l(0, new Se(e));
    }
    function fe(e) {
      if (o) return L(1, 0, e);
      ye(e);
    }
    var ye = (e) => {
      if (y = e, o) throw fe(e), "unwind";
      V(e);
    }, ce = [], Fe = [], mn = [], Ae = {}, hn = (e) => {
      var r = e.Qb;
      delete Ae[r], ce.push(e), Fe.splice(Fe.indexOf(e), 1), e.Qb = 0, or(r);
    };
    function wn() {
      mn.forEach((e) => e());
    }
    var bn = (e) => new Promise((r) => {
      e.onmessage = (f) => {
        var p = f.data;
        if (f = p.Rb, p.Ub && p.Ub != st()) {
          var E = Ae[p.Ub];
          E ? E.postMessage(p, p.Zb) : F(`Internal error! Worker sent a message "${f}" to target pthread ${p.Ub}, but that thread no longer exists!`);
        } else f === "checkMailbox" ? rt() : f === "spawnThread" ? ue(p) : f === "cleanupThread" ? Rt(() => {
          hn(Ae[p.ec]);
        }) : f === "loaded" ? (e.loaded = true, r(e)) : p.target === "setimmediate" ? e.postMessage(p) : f === "uncaughtException" ? e.onerror(p.error) : f === "callHandler" ? t[p.$b](...p.args) : f && F(`worker sent an unknown command ${f}`);
      }, e.onerror = (f) => {
        throw F(`worker sent an error! ${f.filename}:${f.lineno}: ${f.message}`), f;
      };
      var i, s = [];
      for (i of []) t.propertyIsEnumerable(i) && s.push(i);
      e.postMessage({ Rb: "load", ac: s, fc: ge, hc: b });
    });
    function yn() {
      var e = new Worker((() => {
        let r = URL;
        return self.location.href > "file:" && self.location.href < "file;" ? new r("ort.wasm.bundle.min.mjs", self.location.href) : new URL(self.location.href);
      })(), { type: "module", workerData: "em-pthread", name: "em-pthread" });
      ce.push(e);
    }
    var ge, gn = [], M = (e) => {
      var r = gn[e];
      return r || (gn[e] = r = lr.get(e)), r;
    }, Io = (e, r) => {
      se = 0, e = M(e)(r), 0 < se ? y = e : Ht(e);
    }, tt = [], nt = 0;
    function Bo(e) {
      var r = new xt(e >>>= 0);
      return (w(), H)[r.Sb + 12 >>> 0] == 0 && (En(r, true), nt--), Tn(r, false), tt.push(r), cr(e);
    }
    var Ne = 0, Lo = () => {
      x(0, 0);
      var e = tt.pop();
      ur(e.Wb), Ne = 0;
    };
    function En(e, r) {
      r = r ? 1 : 0, (w(), H)[e.Sb + 12 >>> 0] = r;
    }
    function Tn(e, r) {
      r = r ? 1 : 0, (w(), H)[e.Sb + 13 >>> 0] = r;
    }
    class xt {
      constructor(r) {
        this.Wb = r, this.Sb = r - 24;
      }
    }
    var Ct = (e) => {
      var r = Ne;
      if (!r) return qe(0), 0;
      var i = new xt(r);
      (w(), W)[i.Sb + 16 >>> 2 >>> 0] = r;
      var s = (w(), W)[i.Sb + 4 >>> 2 >>> 0];
      if (!s) return qe(0), r;
      for (var f of e) {
        if (f === 0 || f === s) break;
        if (fr(f, s, i.Sb + 16)) return qe(f), r;
      }
      return qe(s), r;
    };
    function _o() {
      return Ct([]);
    }
    function Do(e) {
      return Ct([e >>> 0]);
    }
    function Po(e, r, i, s) {
      return Ct([e >>> 0, r >>> 0, i >>> 0, s >>> 0]);
    }
    var Uo = () => {
      var e = tt.pop();
      e || j("no exception to throw");
      var r = e.Wb;
      throw (w(), H)[e.Sb + 13 >>> 0] == 0 && (tt.push(e), Tn(e, true), En(e, false), nt++), Vt(r), Ne = r;
    };
    function xo(e, r, i) {
      var s = new xt(e >>>= 0);
      throw r >>>= 0, i >>>= 0, (w(), W)[s.Sb + 16 >>> 2 >>> 0] = 0, (w(), W)[s.Sb + 4 >>> 2 >>> 0] = r, (w(), W)[s.Sb + 8 >>> 2 >>> 0] = i, Vt(e), nt++, Ne = e;
    }
    var Co = () => nt;
    function Sn(e, r, i, s) {
      return o ? L(2, 1, e, r, i, s) : vn(e, r, i, s);
    }
    function vn(e, r, i, s) {
      if (e >>>= 0, r >>>= 0, i >>>= 0, s >>>= 0, !globalThis.SharedArrayBuffer) return 6;
      var f = [];
      return o && f.length === 0 ? Sn(e, r, i, s) : (e = { cc: i, Qb: e, Vb: s, Zb: f }, o ? (e.Rb = "spawnThread", postMessage(e, f), 0) : ue(e));
    }
    function Mo(e) {
      throw Ne ||= e >>> 0, Ne;
    }
    var An = globalThis.TextDecoder && new TextDecoder(), On = (e, r = 0, i, s) => {
      var f = r >>>= 0;
      if (i = f + i, s) s = i;
      else {
        for (; e[f] && !(f >= i); ) ++f;
        s = f;
      }
      if (16 < s - r && e.buffer && An) return An.decode(e.buffer instanceof ArrayBuffer ? e.subarray(r, s) : e.slice(r, s));
      for (f = ""; r < s; ) if (128 & (i = e[r++])) {
        var p = 63 & e[r++];
        if ((224 & i) == 192) f += String.fromCharCode((31 & i) << 6 | p);
        else {
          var E = 63 & e[r++];
          65536 > (i = (240 & i) == 224 ? (15 & i) << 12 | p << 6 | E : (7 & i) << 18 | p << 12 | E << 6 | 63 & e[r++]) ? f += String.fromCharCode(i) : (i -= 65536, f += String.fromCharCode(55296 | i >> 10, 56320 | 1023 & i));
        }
      } else f += String.fromCharCode(i);
      return f;
    }, Mt = (e, r, i) => (e >>>= 0) ? On((w(), ne), e, r, i) : "";
    function In(e, r, i) {
      return o ? L(3, 1, e, r, i) : 0;
    }
    function Bn(e, r) {
      if (o) return L(4, 1, e, r);
    }
    function Ln(e, r) {
      if (o) return L(5, 1, e, r);
    }
    function _n(e, r, i) {
      if (o) return L(6, 1, e, r, i);
    }
    function Dn(e, r, i) {
      return o ? L(7, 1, e, r, i) : 0;
    }
    function Pn(e, r) {
      if (o) return L(8, 1, e, r);
    }
    function Un(e, r, i) {
      if (o) return L(9, 1, e, r, i);
    }
    function xn(e, r, i, s) {
      if (o) return L(10, 1, e, r, i, s);
    }
    function Cn(e, r, i, s) {
      if (o) return L(11, 1, e, r, i, s);
    }
    function Mn(e, r, i, s) {
      if (o) return L(12, 1, e, r, i, s);
    }
    function Rn(e) {
      if (o) return L(13, 1, e);
    }
    function Fn(e, r) {
      if (o) return L(14, 1, e, r);
    }
    function Nn(e, r, i) {
      if (o) return L(15, 1, e, r, i);
    }
    var Ro = () => j("");
    function Fo(e) {
      zt(e >>> 0, !u, 1, !a, 131072, false), wn();
    }
    var Rt = (e) => {
      if (!P) try {
        if (e(), !(0 < se)) try {
          o ? st() && Ht(y) : ye(y);
        } catch (r) {
          r instanceof Se || r == "unwind" || l(0, r);
        }
      } catch (r) {
        r instanceof Se || r == "unwind" || l(0, r);
      }
    }, No = !Atomics.waitAsync || globalThis.navigator?.userAgent && 91 > Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./) || [])[2]);
    function Ft(e) {
      e >>>= 0, No || (Atomics.waitAsync((w(), B), e >>> 2, e).value.then(rt), e += 128, Atomics.store((w(), B), e >>> 2, 1));
    }
    var rt = () => Rt(() => {
      var e = st();
      e && (Ft(e), sr());
    });
    function ko(e, r) {
      (e >>>= 0) == r >>> 0 ? setTimeout(rt) : o ? postMessage({ Ub: e, Rb: "checkMailbox" }) : (e = Ae[e]) && e.postMessage({ Rb: "checkMailbox" });
    }
    var Nt = [];
    function Wo(e, r, i, s, f) {
      for (r >>>= 0, f >>>= 0, Nt.length = 0, i = f >>> 3, s = f + s >>> 3; i < s; ) {
        var p;
        p = (w(), O)[i++ >>> 0] ? (w(), O)[i++ >>> 0] : (w(), me)[i++ >>> 0], Nt.push(p);
      }
      return (r ? dr[r] : fa[e])(...Nt);
    }
    var Go = () => {
      se = 0;
    };
    function $o(e) {
      e >>>= 0, o ? postMessage({ Rb: "cleanupThread", ec: e }) : hn(Ae[e]);
    }
    function zo(e) {
    }
    function Ho(e, r) {
      e = -9007199254740992 > e || 9007199254740992 < e ? NaN : Number(e), r >>>= 0, e = new Date(1e3 * e), (w(), B)[r >>> 2 >>> 0] = e.getUTCSeconds(), (w(), B)[r + 4 >>> 2 >>> 0] = e.getUTCMinutes(), (w(), B)[r + 8 >>> 2 >>> 0] = e.getUTCHours(), (w(), B)[r + 12 >>> 2 >>> 0] = e.getUTCDate(), (w(), B)[r + 16 >>> 2 >>> 0] = e.getUTCMonth(), (w(), B)[r + 20 >>> 2 >>> 0] = e.getUTCFullYear() - 1900, (w(), B)[r + 24 >>> 2 >>> 0] = e.getUTCDay(), e = (e.getTime() - Date.UTC(e.getUTCFullYear(), 0, 1, 0, 0, 0, 0)) / 864e5 | 0, (w(), B)[r + 28 >>> 2 >>> 0] = e;
    }
    var kn = (e) => e % 4 == 0 && (e % 100 != 0 || e % 400 == 0), Wn = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], Gn = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    function jo(e, r) {
      e = -9007199254740992 > e || 9007199254740992 < e ? NaN : Number(e), r >>>= 0, e = new Date(1e3 * e), (w(), B)[r >>> 2 >>> 0] = e.getSeconds(), (w(), B)[r + 4 >>> 2 >>> 0] = e.getMinutes(), (w(), B)[r + 8 >>> 2 >>> 0] = e.getHours(), (w(), B)[r + 12 >>> 2 >>> 0] = e.getDate(), (w(), B)[r + 16 >>> 2 >>> 0] = e.getMonth(), (w(), B)[r + 20 >>> 2 >>> 0] = e.getFullYear() - 1900, (w(), B)[r + 24 >>> 2 >>> 0] = e.getDay();
      var i = (kn(e.getFullYear()) ? Wn : Gn)[e.getMonth()] + e.getDate() - 1 | 0;
      (w(), B)[r + 28 >>> 2 >>> 0] = i, (w(), B)[r + 36 >>> 2 >>> 0] = -60 * e.getTimezoneOffset(), i = new Date(e.getFullYear(), 6, 1).getTimezoneOffset();
      var s = new Date(e.getFullYear(), 0, 1).getTimezoneOffset();
      e = 0 | (i != s && e.getTimezoneOffset() == Math.min(s, i)), (w(), B)[r + 32 >>> 2 >>> 0] = e;
    }
    function Vo(e) {
      e >>>= 0;
      var r = new Date((w(), B)[e + 20 >>> 2 >>> 0] + 1900, (w(), B)[e + 16 >>> 2 >>> 0], (w(), B)[e + 12 >>> 2 >>> 0], (w(), B)[e + 8 >>> 2 >>> 0], (w(), B)[e + 4 >>> 2 >>> 0], (w(), B)[e >>> 2 >>> 0], 0), i = (w(), B)[e + 32 >>> 2 >>> 0], s = r.getTimezoneOffset(), f = new Date(r.getFullYear(), 6, 1).getTimezoneOffset(), p = new Date(r.getFullYear(), 0, 1).getTimezoneOffset(), E = Math.min(p, f);
      return 0 > i ? (w(), B)[e + 32 >>> 2 >>> 0] = +(f != p && E == s) : 0 < i != (E == s) && (f = Math.max(p, f), r.setTime(r.getTime() + 6e4 * ((0 < i ? E : f) - s))), (w(), B)[e + 24 >>> 2 >>> 0] = r.getDay(), i = (kn(r.getFullYear()) ? Wn : Gn)[r.getMonth()] + r.getDate() - 1 | 0, (w(), B)[e + 28 >>> 2 >>> 0] = i, (w(), B)[e >>> 2 >>> 0] = r.getSeconds(), (w(), B)[e + 4 >>> 2 >>> 0] = r.getMinutes(), (w(), B)[e + 8 >>> 2 >>> 0] = r.getHours(), (w(), B)[e + 12 >>> 2 >>> 0] = r.getDate(), (w(), B)[e + 16 >>> 2 >>> 0] = r.getMonth(), (w(), B)[e + 20 >>> 2 >>> 0] = r.getYear(), e = r.getTime(), BigInt(isNaN(e) ? -1 : e / 1e3);
    }
    function $n(e, r, i, s, f, p, E) {
      return o ? L(16, 1, e, r, i, s, f, p, E) : -52;
    }
    function zn(e, r, i, s, f, p) {
      if (o) return L(17, 1, e, r, i, s, f, p);
    }
    var Ye = {}, Yo = () => performance.timeOrigin + performance.now();
    function Hn(e, r) {
      if (o) return L(18, 1, e, r);
      if (Ye[e] && (clearTimeout(Ye[e].id), delete Ye[e]), !r) return 0;
      var i = setTimeout(() => {
        delete Ye[e], Rt(() => ar(e, performance.timeOrigin + performance.now()));
      }, r);
      return Ye[e] = { id: i, oc: r }, 0;
    }
    var Oe = (e, r, i) => {
      var s = (w(), ne);
      if (r >>>= 0, 0 < i) {
        var f = r;
        i = r + i - 1;
        for (var p = 0; p < e.length; ++p) {
          var E = e.codePointAt(p);
          if (127 >= E) {
            if (r >= i) break;
            s[r++ >>> 0] = E;
          } else if (2047 >= E) {
            if (r + 1 >= i) break;
            s[r++ >>> 0] = 192 | E >> 6, s[r++ >>> 0] = 128 | 63 & E;
          } else if (65535 >= E) {
            if (r + 2 >= i) break;
            s[r++ >>> 0] = 224 | E >> 12, s[r++ >>> 0] = 128 | E >> 6 & 63, s[r++ >>> 0] = 128 | 63 & E;
          } else {
            if (r + 3 >= i) break;
            s[r++ >>> 0] = 240 | E >> 18, s[r++ >>> 0] = 128 | E >> 12 & 63, s[r++ >>> 0] = 128 | E >> 6 & 63, s[r++ >>> 0] = 128 | 63 & E, p++;
          }
        }
        s[r >>> 0] = 0, e = r - f;
      } else e = 0;
      return e;
    };
    function qo(e, r, i, s) {
      e >>>= 0, r >>>= 0, i >>>= 0, s >>>= 0;
      var f = (/* @__PURE__ */ new Date()).getFullYear(), p = new Date(f, 0, 1).getTimezoneOffset();
      f = new Date(f, 6, 1).getTimezoneOffset();
      var E = Math.max(p, f);
      (w(), W)[e >>> 2 >>> 0] = 60 * E, (w(), B)[r >>> 2 >>> 0] = +(p != f), e = (r = (S) => {
        var C = Math.abs(S);
        return `UTC${0 <= S ? "-" : "+"}${String(Math.floor(C / 60)).padStart(2, "0")}${String(C % 60).padStart(2, "0")}`;
      })(p), r = r(f), f < p ? (Oe(e, i, 17), Oe(r, s, 17)) : (Oe(e, s, 17), Oe(r, i, 17));
    }
    var Jo = () => Date.now(), Xo = 1;
    function Zo(e, r, i) {
      if (i >>>= 0, !(0 <= e && 3 >= e)) return 28;
      if (e === 0) e = Date.now();
      else {
        if (!Xo) return 52;
        e = performance.timeOrigin + performance.now();
      }
      return e = Math.round(1e6 * e), (w(), O)[i >>> 3 >>> 0] = BigInt(e), 0;
    }
    var kt = [];
    function Qo(e, r, i) {
      e >>>= 0, r >>>= 0, i >>>= 0, kt.length = 0;
      for (var s; s = (w(), ne)[r++ >>> 0]; ) {
        var f = s != 105;
        i += (f &= s != 112) && i % 8 ? 4 : 0, kt.push(s == 112 ? (w(), W)[i >>> 2 >>> 0] : s == 106 ? (w(), O)[i >>> 3 >>> 0] : s == 105 ? (w(), B)[i >>> 2 >>> 0] : (w(), me)[i >>> 3 >>> 0]), i += f ? 8 : 4;
      }
      return dr[e](...kt);
    }
    var Ko = () => {
    };
    function ea(e, r) {
      return F(Mt(e >>> 0, r >>> 0));
    }
    var ta = () => {
      throw se += 1, "unwind";
    };
    function na() {
      return 4294901760;
    }
    var ra = () => navigator.hardwareConcurrency, Ie = {}, Wt = (e) => {
      for (var r = 0, i = 0; i < e.length; ++i) {
        var s = e.charCodeAt(i);
        127 >= s ? r++ : 2047 >= s ? r += 2 : 55296 <= s && 57343 >= s ? (r += 4, ++i) : r += 3;
      }
      return r;
    }, ot = (e) => {
      var r;
      return (r = /\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(e)) ? +r[1] : (r = /:(\d+):\d+(?:\)|$)/.exec(e)) ? 2147483648 | +r[1] : 0;
    }, jn = (e) => {
      for (var r of e) (e = ot(r)) && (Ie[e] = r);
    };
    function oa() {
      var e = Error().stack.toString().split(`
`);
      return e[0] == "Error" && e.shift(), jn(e), Ie.Xb = ot(e[3]), Ie.bc = e, Ie.Xb;
    }
    function at(e) {
      if (!(e = Ie[e >>> 0])) return 0;
      var r;
      if (r = /^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(e)) e = r[1];
      else if (r = /^\s+at (.*) \(.*\)$/.exec(e)) e = r[1];
      else {
        if (!(r = /^(.+?)@/.exec(e))) return 0;
        e = r[1];
      }
      er(at.Yb ?? 0), r = Wt(e) + 1;
      var i = tr(r);
      return i && Oe(e, i, r), at.Yb = i, at.Yb;
    }
    function aa(e) {
      e >>>= 0;
      var r = (w(), ne).length;
      if (e <= r || 4294901760 < e) return false;
      for (var i = 1; 4 >= i; i *= 2) {
        var s = r * (1 + 0.2 / i);
        s = Math.min(s, e + 100663296);
        e: {
          s = (Math.min(4294901760, 65536 * Math.ceil(Math.max(e, s) / 65536)) - ge.buffer.byteLength + 65535) / 65536 | 0;
          try {
            ge.grow(s), ee();
            var f = 1;
            break e;
          } catch {
          }
          f = void 0;
        }
        if (f) return true;
      }
      return false;
    }
    function sa(e, r, i) {
      if (e >>>= 0, r >>>= 0, Ie.Xb == e) var s = Ie.bc;
      else (s = Error().stack.toString().split(`
`))[0] == "Error" && s.shift(), jn(s);
      for (var f = 3; s[f] && ot(s[f]) != e; ) ++f;
      for (e = 0; e < i && s[e + f]; ++e) (w(), B)[r + 4 * e >>> 2 >>> 0] = ot(s[e + f]);
      return e;
    }
    var Gt, $t = {}, Vn = () => {
      if (!Gt) {
        var e, r = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", _: "./this.program" };
        for (e in $t) $t[e] === void 0 ? delete r[e] : r[e] = $t[e];
        var i = [];
        for (e in r) i.push(`${e}=${r[e]}`);
        Gt = i;
      }
      return Gt;
    };
    function Yn(e, r) {
      if (o) return L(19, 1, e, r);
      e >>>= 0, r >>>= 0;
      var i, s = 0, f = 0;
      for (i of Vn()) {
        var p = r + s;
        (w(), W)[e + f >>> 2 >>> 0] = p, s += Oe(i, p, 1 / 0) + 1, f += 4;
      }
      return 0;
    }
    function qn(e, r) {
      if (o) return L(20, 1, e, r);
      e >>>= 0, r >>>= 0;
      var i = Vn();
      for (var s of ((w(), W)[e >>> 2 >>> 0] = i.length, e = 0, i)) e += Wt(s) + 1;
      return (w(), W)[r >>> 2 >>> 0] = e, 0;
    }
    function Jn(e) {
      return o ? L(21, 1, e) : 52;
    }
    function Xn(e, r, i, s, f) {
      return o ? L(22, 1, e, r, i, s, f) : 52;
    }
    function Zn(e, r, i, s) {
      return o ? L(23, 1, e, r, i, s) : 52;
    }
    function Qn(e, r, i, s) {
      return o ? L(24, 1, e, r, i, s) : 70;
    }
    var ia = [null, [], []];
    function Kn(e, r, i, s) {
      if (o) return L(25, 1, e, r, i, s);
      r >>>= 0, i >>>= 0, s >>>= 0;
      for (var f = 0, p = 0; p < i; p++) {
        var E = (w(), W)[r >>> 2 >>> 0], S = (w(), W)[r + 4 >>> 2 >>> 0];
        r += 8;
        for (var C = 0; C < S; C++) {
          var R = e, X = (w(), ne)[E + C >>> 0], le = ia[R];
          X === 0 || X === 10 ? ((R === 1 ? A : F)(On(le)), le.length = 0) : le.push(X);
        }
        f += S;
      }
      return (w(), W)[s >>> 2 >>> 0] = f, 0;
    }
    function ua(e) {
      return e >>> 0;
    }
    o || (function() {
      for (var e = t.numThreads - 1; e--; ) yn();
      Ve.push(async () => {
        var r = (async function() {
          if (!o) return Promise.all(ce.map(bn));
        })();
        Re++, await r, --Re == 0 && te && (r = te, te = null, r());
      });
    })(), o || (ge = new WebAssembly.Memory({ initial: 256, maximum: 65536, shared: true }), ee()), t.wasmBinary && (g = t.wasmBinary), t.stackSave = () => U(), t.stackRestore = (e) => _(e), t.stackAlloc = (e) => jt(e), t.setValue = function(e, r, i = "i8") {
      switch (i.endsWith("*") && (i = "*"), i) {
        case "i1":
        case "i8":
          (w(), H)[e >>> 0] = r;
          break;
        case "i16":
          (w(), pe)[e >>> 1 >>> 0] = r;
          break;
        case "i32":
          (w(), B)[e >>> 2 >>> 0] = r;
          break;
        case "i64":
          (w(), O)[e >>> 3 >>> 0] = BigInt(r);
          break;
        case "float":
          (w(), re)[e >>> 2 >>> 0] = r;
          break;
        case "double":
          (w(), me)[e >>> 3 >>> 0] = r;
          break;
        case "*":
          (w(), W)[e >>> 2 >>> 0] = r;
          break;
        default:
          j(`invalid type for setValue: ${i}`);
      }
    }, t.getValue = function(e, r = "i8") {
      switch (r.endsWith("*") && (r = "*"), r) {
        case "i1":
        case "i8":
          return (w(), H)[e >>> 0];
        case "i16":
          return (w(), pe)[e >>> 1 >>> 0];
        case "i32":
          return (w(), B)[e >>> 2 >>> 0];
        case "i64":
          return (w(), O)[e >>> 3 >>> 0];
        case "float":
          return (w(), re)[e >>> 2 >>> 0];
        case "double":
          return (w(), me)[e >>> 3 >>> 0];
        case "*":
          return (w(), W)[e >>> 2 >>> 0];
        default:
          j(`invalid type for getValue: ${r}`);
      }
    }, t.UTF8ToString = Mt, t.stringToUTF8 = Oe, t.lengthBytesUTF8 = Wt;
    var st, er, tr, zt, nr, rr, or, Ht, ar, sr, x, qe, ir, _, jt, U, ur, Vt, fr, cr, lr, Ee, fa = [V, fe, Sn, In, Bn, Ln, _n, Dn, Pn, Un, xn, Cn, Mn, Rn, Fn, Nn, $n, zn, Hn, Yn, qn, Jn, Xn, Zn, Qn, Kn], dr = { 1042604: (e, r, i, s, f) => {
      if (t === void 0 || !t.Tb) return 1;
      if ((e = Mt(Number(e >>> 0))).startsWith("./") && (e = e.substring(2)), !(e = t.Tb.get(e))) return 2;
      if (r = Number(r >>> 0), i = Number(i >>> 0), s = Number(s >>> 0), r + i > e.byteLength) return 3;
      try {
        let p = e.subarray(r, r + i);
        switch (f) {
          case 0:
            (w(), ne).set(p, s >>> 0);
            break;
          case 1:
            t.ic ? t.ic(s, p) : t.kc(s, p);
            break;
          default:
            return 4;
        }
        return 0;
      } catch {
        return 4;
      }
    }, 1043428: () => typeof wasmOffsetConverter < "u" };
    function ca() {
      return typeof wasmOffsetConverter < "u";
    }
    function la(e, r, i, s) {
      var f = U();
      try {
        return M(e)(r, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        x(1, 0);
      }
    }
    function da(e, r, i) {
      var s = U();
      try {
        return M(e)(r, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        x(1, 0);
      }
    }
    function pa(e) {
      var r = U();
      try {
        M(e)();
      } catch (i) {
        if (_(r), i !== i + 0) throw i;
        x(1, 0);
      }
    }
    function ma(e, r) {
      var i = U();
      try {
        return M(e)(r);
      } catch (s) {
        if (_(i), s !== s + 0) throw s;
        x(1, 0);
      }
    }
    function ha(e, r, i) {
      var s = U();
      try {
        M(e)(r, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        x(1, 0);
      }
    }
    function wa(e, r) {
      var i = U();
      try {
        M(e)(r);
      } catch (s) {
        if (_(i), s !== s + 0) throw s;
        x(1, 0);
      }
    }
    function ba(e, r, i, s, f, p, E) {
      var S = U();
      try {
        return M(e)(r, i, s, f, p, E);
      } catch (C) {
        if (_(S), C !== C + 0) throw C;
        x(1, 0);
      }
    }
    function ya(e, r, i, s, f, p) {
      var E = U();
      try {
        M(e)(r, i, s, f, p);
      } catch (S) {
        if (_(E), S !== S + 0) throw S;
        x(1, 0);
      }
    }
    function ga(e, r, i, s) {
      var f = U();
      try {
        M(e)(r, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        x(1, 0);
      }
    }
    function Ea(e, r, i, s, f) {
      var p = U();
      try {
        M(e)(r, i, s, f);
      } catch (E) {
        if (_(p), E !== E + 0) throw E;
        x(1, 0);
      }
    }
    function Ta(e, r, i, s, f, p, E) {
      var S = U();
      try {
        M(e)(r, i, s, f, p, E);
      } catch (C) {
        if (_(S), C !== C + 0) throw C;
        x(1, 0);
      }
    }
    function Sa(e, r, i, s, f, p, E) {
      var S = U();
      try {
        M(e)(r, i, s, f, p, E);
      } catch (C) {
        if (_(S), C !== C + 0) throw C;
        x(1, 0);
      }
    }
    function va(e, r, i, s, f, p, E, S) {
      var C = U();
      try {
        M(e)(r, i, s, f, p, E, S);
      } catch (R) {
        if (_(C), R !== R + 0) throw R;
        x(1, 0);
      }
    }
    function Aa(e, r, i, s, f) {
      var p = U();
      try {
        return M(e)(r, i, s, f);
      } catch (E) {
        if (_(p), E !== E + 0) throw E;
        x(1, 0);
      }
    }
    function Oa(e, r, i) {
      var s = U();
      try {
        return M(e)(r, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        x(1, 0);
      }
    }
    function Ia(e, r, i, s, f, p, E, S) {
      var C = U();
      try {
        M(e)(r, i, s, f, p, E, S);
      } catch (R) {
        if (_(C), R !== R + 0) throw R;
        x(1, 0);
      }
    }
    function Ba(e, r, i, s, f, p, E, S, C, R, X, le) {
      var we = U();
      try {
        M(e)(r, i, s, f, p, E, S, C, R, X, le);
      } catch (be) {
        if (_(we), be !== be + 0) throw be;
        x(1, 0);
      }
    }
    function La(e, r, i) {
      var s = U();
      try {
        return M(e)(r, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        return x(1, 0), 0n;
      }
    }
    function _a(e, r, i, s, f, p, E, S, C) {
      var R = U();
      try {
        M(e)(r, i, s, f, p, E, S, C);
      } catch (X) {
        if (_(R), X !== X + 0) throw X;
        x(1, 0);
      }
    }
    function Da(e) {
      var r = U();
      try {
        return M(e)();
      } catch (i) {
        if (_(r), i !== i + 0) throw i;
        x(1, 0);
      }
    }
    function Pa(e, r) {
      var i = U();
      try {
        return M(e)(r);
      } catch (s) {
        if (_(i), s !== s + 0) throw s;
        return x(1, 0), 0n;
      }
    }
    function Ua(e, r, i, s) {
      var f = U();
      try {
        return M(e)(r, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        x(1, 0);
      }
    }
    function xa(e) {
      var r = U();
      try {
        return M(e)();
      } catch (i) {
        if (_(r), i !== i + 0) throw i;
        return x(1, 0), 0n;
      }
    }
    function Ca(e, r, i, s) {
      var f = U();
      try {
        return M(e)(r, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        x(1, 0);
      }
    }
    function Ma(e, r, i, s, f) {
      var p = U();
      try {
        return M(e)(r, i, s, f);
      } catch (E) {
        if (_(p), E !== E + 0) throw E;
        x(1, 0);
      }
    }
    function Ra(e, r, i, s, f, p) {
      var E = U();
      try {
        return M(e)(r, i, s, f, p);
      } catch (S) {
        if (_(E), S !== S + 0) throw S;
        x(1, 0);
      }
    }
    function Fa(e, r, i, s, f, p) {
      var E = U();
      try {
        return M(e)(r, i, s, f, p);
      } catch (S) {
        if (_(E), S !== S + 0) throw S;
        x(1, 0);
      }
    }
    function Na(e, r, i, s, f, p) {
      var E = U();
      try {
        return M(e)(r, i, s, f, p);
      } catch (S) {
        if (_(E), S !== S + 0) throw S;
        x(1, 0);
      }
    }
    function ka(e, r, i, s, f, p, E, S) {
      var C = U();
      try {
        return M(e)(r, i, s, f, p, E, S);
      } catch (R) {
        if (_(C), R !== R + 0) throw R;
        x(1, 0);
      }
    }
    function Wa(e, r, i, s, f) {
      var p = U();
      try {
        return M(e)(r, i, s, f);
      } catch (E) {
        if (_(p), E !== E + 0) throw E;
        return x(1, 0), 0n;
      }
    }
    function Ga(e, r, i, s) {
      var f = U();
      try {
        return M(e)(r, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        x(1, 0);
      }
    }
    function $a(e, r, i, s) {
      var f = U();
      try {
        return M(e)(r, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        x(1, 0);
      }
    }
    function za(e, r, i, s, f, p, E, S, C, R, X, le) {
      var we = U();
      try {
        return M(e)(r, i, s, f, p, E, S, C, R, X, le);
      } catch (be) {
        if (_(we), be !== be + 0) throw be;
        x(1, 0);
      }
    }
    function Ha(e, r, i, s, f, p, E, S, C, R, X) {
      var le = U();
      try {
        M(e)(r, i, s, f, p, E, S, C, R, X);
      } catch (we) {
        if (_(le), we !== we + 0) throw we;
        x(1, 0);
      }
    }
    function ja(e, r, i, s, f, p, E, S, C, R, X, le, we, be, Ja, Xa) {
      var Za = U();
      try {
        M(e)(r, i, s, f, p, E, S, C, R, X, le, we, be, Ja, Xa);
      } catch (Yt) {
        if (_(Za), Yt !== Yt + 0) throw Yt;
        x(1, 0);
      }
    }
    function Va(e, r, i) {
      var s = U();
      try {
        return M(e)(r, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        x(1, 0);
      }
    }
    function Ya(e, r, i) {
      var s = U();
      try {
        return M(e)(r, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        x(1, 0);
      }
    }
    function qa(e, r, i, s) {
      var f = U();
      try {
        M(e)(r, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        x(1, 0);
      }
    }
    function it() {
      if (0 < Re) te = it;
      else if (o) T?.(t), he();
      else {
        for (var e = Ve; 0 < e.length; ) e.shift()(t);
        0 < Re ? te = it : (t.calledRun = true, P || (he(), T?.(t)));
      }
    }
    return o || (Ee = await Ut(), it()), t.PTR_SIZE = 4, je ? t : new Promise((e, r) => {
      T = e, I = r;
    });
  }
  var as;
  var ss;
  var Jr = N(() => {
    "use strict";
    as = Yr, ss = globalThis.self?.name?.startsWith("em-pthread");
    ss && Yr();
  });
  var Qr;
  var an;
  var is;
  var oe;
  var Kr;
  var on;
  var us;
  var fs;
  var eo;
  var cs;
  var Xr;
  var to;
  var Zr;
  var no;
  var pt = N(() => {
    "use strict";
    dt();
    Qr = typeof location > "u" ? void 0 : location.origin, an = self.location.href > "file:" && self.location.href < "file;", is = () => {
      if (true) {
        if (an) {
          let n = URL;
          return new URL(new n("ort.wasm.bundle.min.mjs", self.location.href).href, Qr).href;
        }
        return self.location.href;
      }
    }, oe = is(), Kr = () => {
      if (oe && !oe.startsWith("blob:")) return oe.substring(0, oe.lastIndexOf("/") + 1);
    }, on = (n, t) => {
      try {
        let a = t ?? oe;
        return (a ? new URL(n, a) : new URL(n)).origin === Qr;
      } catch {
        return false;
      }
    }, us = (n, t) => {
      let a = t ?? oe;
      try {
        return (a ? new URL(n, a) : new URL(n)).href;
      } catch {
        return;
      }
    }, fs = (n, t) => `${t ?? "./"}${n}`, eo = async (n) => {
      let a = await (await fetch(n, { credentials: "same-origin" })).blob();
      return URL.createObjectURL(a);
    }, cs = async (n) => (await import(
      /*webpackIgnore:true*/
      /*@vite-ignore*/
      n
    )).default, Xr = (Vr(), Xt(jr)).default, to = async () => {
      if (!oe) throw new Error("Failed to load proxy worker: cannot determine the script source URL.");
      if (on(oe)) return [void 0, Xr()];
      let n = await eo(oe);
      return [n, Xr(n)];
    }, Zr = (Jr(), Xt(qr)).default, no = async (n, t, a, u) => {
      let o = Zr && !(n || t);
      if (o) if (oe) o = on(oe) || u && !a;
      else if (u && !a) o = true;
      else throw new Error("cannot determine the script source URL.");
      if (o) return [void 0, Zr];
      {
        let d = "ort-wasm-simd-threaded.mjs", c = n ?? us(d, t), l = a && c && !on(c, t), m = l ? await eo(c) : c ?? fs(d, t);
        return [l ? m : void 0, await cs(m)];
      }
    };
  });
  var sn;
  var un;
  var St;
  var ro;
  var ls;
  var ds;
  var ps;
  var mt;
  var z;
  var xe = N(() => {
    "use strict";
    pt();
    un = false, St = false, ro = false, ls = () => {
      if (typeof SharedArrayBuffer > "u") return false;
      try {
        return typeof MessageChannel < "u" && new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)), WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 5, 4, 1, 3, 1, 1, 10, 11, 1, 9, 0, 65, 0, 254, 16, 2, 0, 26, 11]));
      } catch {
        return false;
      }
    }, ds = () => {
      try {
        return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 30, 1, 28, 0, 65, 0, 253, 15, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 186, 1, 26, 11]));
      } catch {
        return false;
      }
    }, ps = () => {
      try {
        return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 19, 1, 17, 0, 65, 1, 253, 15, 65, 2, 253, 15, 65, 3, 253, 15, 253, 147, 2, 11]));
      } catch {
        return false;
      }
    }, mt = async (n) => {
      if (un) return Promise.resolve();
      if (St) throw new Error("multiple calls to 'initializeWebAssembly()' detected.");
      if (ro) throw new Error("previous call to 'initializeWebAssembly()' failed.");
      St = true;
      let t = n.initTimeout, a = n.numThreads;
      if (n.simd !== false) {
        if (n.simd === "relaxed") {
          if (!ps()) throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.");
        } else if (!ds()) throw new Error("WebAssembly SIMD is not supported in the current environment.");
      }
      let u = ls();
      a > 1 && !u && (typeof self < "u" && !self.crossOriginIsolated && console.warn("env.wasm.numThreads is set to " + a + ", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."), console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."), n.numThreads = a = 1);
      let o = n.wasmPaths, d = typeof o == "string" ? o : void 0, c = o?.mjs, l = c?.href ?? c, m = o?.wasm, h = m?.href ?? m, g = n.wasmBinary, [b, y] = await no(l, d, a > 1, !!g || !!h), T = false, I = [];
      if (t > 0 && I.push(new Promise((D) => {
        setTimeout(() => {
          T = true, D();
        }, t);
      })), I.push(new Promise((D, $) => {
        let v = { numThreads: a };
        if (g) v.wasmBinary = g, v.locateFile = (A) => A;
        else if (h || d) v.locateFile = (A) => h ?? d + A;
        else if (l && l.indexOf("blob:") !== 0) v.locateFile = (A) => new URL(A, l).href;
        else if (b) {
          let A = Kr();
          A && (v.locateFile = (F) => A + F);
        }
        y(v).then((A) => {
          St = false, un = true, sn = A, D(), b && URL.revokeObjectURL(b);
        }, (A) => {
          St = false, ro = true, $(A);
        });
      })), await Promise.race(I), T) throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`);
    }, z = () => {
      if (un && sn) return sn;
      throw new Error("WebAssembly is not initialized yet.");
    };
  });
  var ae;
  var Qe;
  var G;
  var vt = N(() => {
    "use strict";
    xe();
    ae = (n, t) => {
      let a = z(), u = a.lengthBytesUTF8(n) + 1, o = a._malloc(u);
      return a.stringToUTF8(n, o, u), t.push(o), o;
    }, Qe = (n, t, a, u) => {
      if (typeof n == "object" && n !== null) {
        if (a.has(n)) throw new Error("Circular reference in options");
        a.add(n);
      }
      Object.entries(n).forEach(([o, d]) => {
        let c = t ? t + o : o;
        if (typeof d == "object") Qe(d, c + ".", a, u);
        else if (typeof d == "string" || typeof d == "number") u(c, d.toString());
        else if (typeof d == "boolean") u(c, d ? "1" : "0");
        else throw new Error(`Can't handle extra config type: ${typeof d}`);
      });
    }, G = (n) => {
      let t = z(), a = t.stackSave();
      try {
        let u = t.PTR_SIZE, o = t.stackAlloc(2 * u);
        t._OrtGetLastError(o, o + u);
        let d = Number(t.getValue(o, u === 4 ? "i32" : "i64")), c = t.getValue(o + u, "*"), l = c ? t.UTF8ToString(c) : "";
        throw new Error(`${n} ERROR_CODE: ${d}, ERROR_MESSAGE: ${l}`);
      } finally {
        t.stackRestore(a);
      }
    };
  });
  var oo;
  var ao = N(() => {
    "use strict";
    xe();
    vt();
    oo = (n) => {
      let t = z(), a = 0, u = [], o = n || {};
      try {
        if (n?.logSeverityLevel === void 0) o.logSeverityLevel = 2;
        else if (typeof n.logSeverityLevel != "number" || !Number.isInteger(n.logSeverityLevel) || n.logSeverityLevel < 0 || n.logSeverityLevel > 4) throw new Error(`log severity level is not valid: ${n.logSeverityLevel}`);
        if (n?.logVerbosityLevel === void 0) o.logVerbosityLevel = 0;
        else if (typeof n.logVerbosityLevel != "number" || !Number.isInteger(n.logVerbosityLevel)) throw new Error(`log verbosity level is not valid: ${n.logVerbosityLevel}`);
        n?.terminate === void 0 && (o.terminate = false);
        let d = 0;
        return n?.tag !== void 0 && (d = ae(n.tag, u)), a = t._OrtCreateRunOptions(o.logSeverityLevel, o.logVerbosityLevel, !!o.terminate, d), a === 0 && G("Can't create run options."), n?.extra !== void 0 && Qe(n.extra, "", /* @__PURE__ */ new WeakSet(), (c, l) => {
          let m = ae(c, u), h = ae(l, u);
          t._OrtAddRunConfigEntry(a, m, h) !== 0 && G(`Can't set a run config entry: ${c} - ${l}.`);
        }), [a, u];
      } catch (d) {
        throw a !== 0 && t._OrtReleaseRunOptions(a), u.forEach((c) => t._free(c)), d;
      }
    };
  });
  var ms;
  var hs;
  var ws;
  var ke;
  var bs;
  var so;
  var io = N(() => {
    "use strict";
    xe();
    vt();
    ms = (n) => {
      switch (n) {
        case "disabled":
          return 0;
        case "basic":
          return 1;
        case "extended":
          return 2;
        case "layout":
          return 3;
        case "all":
          return 99;
        default:
          throw new Error(`unsupported graph optimization level: ${n}`);
      }
    }, hs = (n) => {
      switch (n) {
        case "sequential":
          return 0;
        case "parallel":
          return 1;
        default:
          throw new Error(`unsupported execution mode: ${n}`);
      }
    }, ws = (n) => {
      n.extra || (n.extra = {}), n.extra.session || (n.extra.session = {});
      let t = n.extra.session;
      t.use_ort_model_bytes_directly || (t.use_ort_model_bytes_directly = "1"), n.executionProviders && n.executionProviders.some((a) => (typeof a == "string" ? a : a.name) === "webgpu") && (n.enableMemPattern = false);
    }, ke = (n, t, a, u) => {
      let o = ae(t, u), d = ae(a, u);
      z()._OrtAddSessionConfigEntry(n, o, d) !== 0 && G(`Can't set a session config entry: ${t} - ${a}.`);
    }, bs = async (n, t, a) => {
      let u = t.executionProviders;
      for (let o of u) {
        let d = typeof o == "string" ? o : o.name, c = [];
        switch (d) {
          case "webnn":
            if (d = "WEBNN", ke(n, "session.disable_quant_qdq", "1", a), ke(n, "session.disable_qdq_constant_folding", "1", a), typeof o != "string") {
              let y = o?.deviceType;
              y && ke(n, "deviceType", y, a);
            }
            break;
          case "webgpu":
            if (d = "JS", typeof o != "string") {
              let b = o;
              if (b?.preferredLayout) {
                if (b.preferredLayout !== "NCHW" && b.preferredLayout !== "NHWC") throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${b.preferredLayout}`);
                ke(n, "preferredLayout", b.preferredLayout, a);
              }
            }
            break;
          case "wasm":
          case "cpu":
            continue;
          default:
            throw new Error(`not supported execution provider: ${d}`);
        }
        let l = ae(d, a), m = c.length, h = 0, g = 0;
        if (m > 0) {
          h = z()._malloc(m * z().PTR_SIZE), a.push(h), g = z()._malloc(m * z().PTR_SIZE), a.push(g);
          for (let b = 0; b < m; b++) z().setValue(h + b * z().PTR_SIZE, c[b][0], "*"), z().setValue(g + b * z().PTR_SIZE, c[b][1], "*");
        }
        await z()._OrtAppendExecutionProvider(n, l, h, g, m) !== 0 && G(`Can't append execution provider: ${d}.`);
      }
    }, so = async (n) => {
      let t = z(), a = 0, u = [], o = n || {};
      ws(o);
      try {
        let d = ms(o.graphOptimizationLevel ?? "all"), c = hs(o.executionMode ?? "sequential"), l = typeof o.logId == "string" ? ae(o.logId, u) : 0, m = o.logSeverityLevel ?? 2;
        if (!Number.isInteger(m) || m < 0 || m > 4) throw new Error(`log severity level is not valid: ${m}`);
        let h = o.logVerbosityLevel ?? 0;
        if (!Number.isInteger(h) || h < 0 || h > 4) throw new Error(`log verbosity level is not valid: ${h}`);
        let g = typeof o.optimizedModelFilePath == "string" ? ae(o.optimizedModelFilePath, u) : 0;
        if (a = t._OrtCreateSessionOptions(d, !!o.enableCpuMemArena, !!o.enableMemPattern, c, !!o.enableProfiling, 0, l, m, h, g), a === 0 && G("Can't create session options."), o.executionProviders && await bs(a, o, u), o.enableGraphCapture !== void 0) {
          if (typeof o.enableGraphCapture != "boolean") throw new Error(`enableGraphCapture must be a boolean value: ${o.enableGraphCapture}`);
          ke(a, "enableGraphCapture", o.enableGraphCapture.toString(), u);
        }
        if (o.freeDimensionOverrides) for (let [b, y] of Object.entries(o.freeDimensionOverrides)) {
          if (typeof b != "string") throw new Error(`free dimension override name must be a string: ${b}`);
          if (typeof y != "number" || !Number.isInteger(y) || y < 0) throw new Error(`free dimension override value must be a non-negative integer: ${y}`);
          let T = ae(b, u);
          t._OrtAddFreeDimensionOverride(a, T, y) !== 0 && G(`Can't set a free dimension override: ${b} - ${y}.`);
        }
        return o.extra !== void 0 && Qe(o.extra, "", /* @__PURE__ */ new WeakSet(), (b, y) => {
          ke(a, b, y, u);
        }), [a, u];
      } catch (d) {
        throw a !== 0 && t._OrtReleaseSessionOptions(a) !== 0 && G("Can't release session options."), u.forEach((c) => t._free(c)), d;
      }
    };
  });
  var We;
  var At;
  var Ge;
  var uo;
  var fo;
  var Ot;
  var It;
  var co;
  var fn = N(() => {
    "use strict";
    We = (n) => {
      switch (n) {
        case "int8":
          return 3;
        case "uint8":
          return 2;
        case "bool":
          return 9;
        case "int16":
          return 5;
        case "uint16":
          return 4;
        case "int32":
          return 6;
        case "uint32":
          return 12;
        case "float16":
          return 10;
        case "float32":
          return 1;
        case "float64":
          return 11;
        case "string":
          return 8;
        case "int64":
          return 7;
        case "uint64":
          return 13;
        case "int4":
          return 22;
        case "uint4":
          return 21;
        default:
          throw new Error(`unsupported data type: ${n}`);
      }
    }, At = (n) => {
      switch (n) {
        case 3:
          return "int8";
        case 2:
          return "uint8";
        case 9:
          return "bool";
        case 5:
          return "int16";
        case 4:
          return "uint16";
        case 6:
          return "int32";
        case 12:
          return "uint32";
        case 10:
          return "float16";
        case 1:
          return "float32";
        case 11:
          return "float64";
        case 8:
          return "string";
        case 7:
          return "int64";
        case 13:
          return "uint64";
        case 22:
          return "int4";
        case 21:
          return "uint4";
        default:
          throw new Error(`unsupported data type: ${n}`);
      }
    }, Ge = (n, t) => {
      let a = [-1, 4, 1, 1, 2, 2, 4, 8, -1, 1, 2, 8, 4, 8, -1, -1, -1, -1, -1, -1, -1, 0.5, 0.5][n], u = typeof t == "number" ? t : t.reduce((o, d) => o * d, 1);
      return a > 0 ? Math.ceil(u * a) : void 0;
    }, uo = (n) => {
      switch (n) {
        case "float16":
          return typeof Float16Array < "u" ? Float16Array : Uint16Array;
        case "float32":
          return Float32Array;
        case "uint8":
          return Uint8Array;
        case "int8":
          return Int8Array;
        case "uint16":
          return Uint16Array;
        case "int16":
          return Int16Array;
        case "int32":
          return Int32Array;
        case "bool":
          return Uint8Array;
        case "float64":
          return Float64Array;
        case "uint32":
          return Uint32Array;
        case "int64":
          return BigInt64Array;
        case "uint64":
          return BigUint64Array;
        default:
          throw new Error(`unsupported type: ${n}`);
      }
    }, fo = (n) => {
      switch (n) {
        case "verbose":
          return 0;
        case "info":
          return 1;
        case "warning":
          return 2;
        case "error":
          return 3;
        case "fatal":
          return 4;
        default:
          throw new Error(`unsupported logging level: ${n}`);
      }
    }, Ot = (n) => n === "float32" || n === "float16" || n === "int32" || n === "int64" || n === "uint32" || n === "uint8" || n === "bool" || n === "uint4" || n === "int4", It = (n) => n === "float32" || n === "float16" || n === "int32" || n === "int64" || n === "uint32" || n === "uint64" || n === "int8" || n === "uint8" || n === "bool" || n === "uint4" || n === "int4", co = (n) => {
      switch (n) {
        case "none":
          return 0;
        case "cpu":
          return 1;
        case "cpu-pinned":
          return 2;
        case "texture":
          return 3;
        case "gpu-buffer":
          return 4;
        case "ml-tensor":
          return 5;
        default:
          throw new Error(`unsupported data location: ${n}`);
      }
    };
  });
  var Ke;
  var cn = N(() => {
    "use strict";
    dt();
    Ke = async (n) => {
      if (typeof n == "string") if (false) try {
        let { readFile: t } = Jt("node:fs/promises");
        return new Uint8Array(await t(n));
      } catch (t) {
        if (t.code === "ERR_FS_FILE_TOO_LARGE") {
          let { createReadStream: a } = Jt("node:fs"), u = a(n), o = [];
          for await (let d of u) o.push(d);
          return new Uint8Array(Buffer.concat(o));
        }
        throw t;
      }
      else {
        let t = await fetch(n);
        if (!t.ok) throw new Error(`failed to load external data file: ${n}`);
        let a = t.headers.get("Content-Length"), u = a ? parseInt(a, 10) : 0;
        if (u < 1073741824) return new Uint8Array(await t.arrayBuffer());
        {
          if (!t.body) throw new Error(`failed to load external data file: ${n}, no response body.`);
          let o = t.body.getReader(), d;
          try {
            d = new ArrayBuffer(u);
          } catch (l) {
            if (l instanceof RangeError) {
              let m = Math.ceil(u / 65536);
              d = new WebAssembly.Memory({ initial: m, maximum: m }).buffer;
            } else throw l;
          }
          let c = 0;
          for (; ; ) {
            let { done: l, value: m } = await o.read();
            if (l) break;
            let h = m.byteLength;
            new Uint8Array(d, c, h).set(m), c += h;
          }
          return new Uint8Array(d, 0, u);
        }
      }
      else return n instanceof Blob ? new Uint8Array(await n.arrayBuffer()) : n instanceof Uint8Array ? n : new Uint8Array(n);
    };
  });
  var ys;
  var ht;
  var wt;
  var $e;
  var gs;
  var lo;
  var Ze;
  var bt;
  var yt;
  var po;
  var gt;
  var Et;
  var Tt;
  var rn = N(() => {
    "use strict";
    Te();
    ao();
    io();
    fn();
    xe();
    vt();
    cn();
    ys = (n, t) => {
      z()._OrtInit(n, t) !== 0 && G("Can't initialize onnxruntime.");
    }, ht = async (n) => {
      ys(n.wasm.numThreads, fo(n.logLevel));
    }, wt = async (n, t) => {
      z().asyncInit?.();
      let a = n.webgpu.adapter;
      if (t === "webgpu") {
        if (typeof navigator > "u" || !navigator.gpu) throw new Error("WebGPU is not supported in current environment");
        if (a) {
          if (typeof a.limits != "object" || typeof a.features != "object" || typeof a.requestDevice != "function") throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.");
        } else {
          let u = n.webgpu.powerPreference;
          if (u !== void 0 && u !== "low-power" && u !== "high-performance") throw new Error(`Invalid powerPreference setting: "${u}"`);
          let o = n.webgpu.forceFallbackAdapter;
          if (o !== void 0 && typeof o != "boolean") throw new Error(`Invalid forceFallbackAdapter setting: "${o}"`);
          if (a = await navigator.gpu.requestAdapter({ powerPreference: u, forceFallbackAdapter: o }), !a) throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.');
        }
      }
      if (t === "webnn" && (typeof navigator > "u" || !navigator.ml)) throw new Error("WebNN is not supported in current environment");
    }, $e = /* @__PURE__ */ new Map(), gs = (n) => {
      let t = z(), a = t.stackSave();
      try {
        let u = t.PTR_SIZE, o = t.stackAlloc(2 * u);
        t._OrtGetInputOutputCount(n, o, o + u) !== 0 && G("Can't get session input/output count.");
        let c = u === 4 ? "i32" : "i64";
        return [Number(t.getValue(o, c)), Number(t.getValue(o + u, c))];
      } finally {
        t.stackRestore(a);
      }
    }, lo = (n, t) => {
      let a = z(), u = a.stackSave(), o = 0;
      try {
        let d = a.PTR_SIZE, c = a.stackAlloc(2 * d);
        a._OrtGetInputOutputMetadata(n, t, c, c + d) !== 0 && G("Can't get session input/output metadata.");
        let m = Number(a.getValue(c, "*"));
        o = Number(a.getValue(c + d, "*"));
        let h = a.HEAP32[o / 4];
        if (h === 0) return [m, 0];
        let g = a.HEAPU32[o / 4 + 1], b = [];
        for (let y = 0; y < g; y++) {
          let T = Number(a.getValue(o + 8 + y * d, "*"));
          b.push(T !== 0 ? a.UTF8ToString(T) : Number(a.getValue(o + 8 + (y + g) * d, "*")));
        }
        return [m, h, b];
      } finally {
        a.stackRestore(u), o !== 0 && a._OrtFree(o);
      }
    }, Ze = (n) => {
      let t = z(), a = t._malloc(n.byteLength);
      if (a === 0) throw new Error(`Can't create a session. failed to allocate a buffer of size ${n.byteLength}.`);
      return t.HEAPU8.set(n, a), [a, n.byteLength];
    }, bt = async (n, t) => {
      let a, u, o = z();
      Array.isArray(n) ? [a, u] = n : n.buffer === o.HEAPU8.buffer ? [a, u] = [n.byteOffset, n.byteLength] : [a, u] = Ze(n);
      let d = 0, c = 0, l = 0, m = [], h = [], g = [];
      try {
        if ([c, m] = await so(t), t?.externalData && o.mountExternalData) {
          let P = [];
          for (let k of t.externalData) {
            let w = typeof k == "string" ? k : k.path, Q = typeof k == "string" ? k : k.data;
            P.push(Ke(Q).then((H) => {
              o.mountExternalData(w, H);
            }));
          }
          await Promise.all(P);
        }
        for (let P of t?.executionProviders ?? []) if ((typeof P == "string" ? P : P.name) === "webnn") {
          if (o.shouldTransferToMLTensor = false, typeof P != "string") {
            let w = P, Q = w?.context, H = w?.gpuDevice, ne = w?.deviceType, pe = w?.powerPreference;
            Q ? o.currentContext = Q : H ? o.currentContext = await o.webnnCreateMLContext(H) : o.currentContext = await o.webnnCreateMLContext({ deviceType: ne, powerPreference: pe });
          } else o.currentContext = await o.webnnCreateMLContext();
          break;
        }
        d = await o._OrtCreateSession(a, u, c), o.webgpuOnCreateSession?.(d), d === 0 && G("Can't create a session."), o.jsepOnCreateSession?.(), o.currentContext && (o.webnnRegisterMLContext(d, o.currentContext), o.currentContext = void 0, o.shouldTransferToMLTensor = true);
        let [b, y] = gs(d), T = !!t?.enableGraphCapture, I = [], D = [], $ = [], v = [], A = [];
        for (let P = 0; P < b; P++) {
          let [k, w, Q] = lo(d, P);
          k === 0 && G("Can't get an input name."), h.push(k);
          let H = o.UTF8ToString(k);
          I.push(H), $.push(w === 0 ? { name: H, isTensor: false } : { name: H, isTensor: true, type: At(w), shape: Q });
        }
        for (let P = 0; P < y; P++) {
          let [k, w, Q] = lo(d, P + b);
          k === 0 && G("Can't get an output name."), g.push(k);
          let H = o.UTF8ToString(k);
          D.push(H), v.push(w === 0 ? { name: H, isTensor: false } : { name: H, isTensor: true, type: At(w), shape: Q });
        }
        return $e.set(d, [d, h, g, null, T, false]), [d, I, D, $, v];
      } catch (b) {
        throw h.forEach((y) => o._OrtFree(y)), g.forEach((y) => o._OrtFree(y)), l !== 0 && o._OrtReleaseBinding(l) !== 0 && G("Can't release IO binding."), d !== 0 && o._OrtReleaseSession(d) !== 0 && G("Can't release session."), b;
      } finally {
        o._free(a), c !== 0 && o._OrtReleaseSessionOptions(c) !== 0 && G("Can't release session options."), m.forEach((b) => o._free(b)), o.unmountExternalData?.();
      }
    }, yt = (n) => {
      let t = z(), a = $e.get(n);
      if (!a) throw new Error(`cannot release session. invalid session id: ${n}`);
      let [u, o, d, c, l] = a;
      c && (l && t._OrtClearBoundOutputs(c.handle) !== 0 && G("Can't clear bound outputs."), t._OrtReleaseBinding(c.handle) !== 0 && G("Can't release IO binding.")), t.jsepOnReleaseSession?.(n), t.webnnOnReleaseSession?.(n), t.webgpuOnReleaseSession?.(n), o.forEach((m) => t._OrtFree(m)), d.forEach((m) => t._OrtFree(m)), t._OrtReleaseSession(u) !== 0 && G("Can't release session."), $e.delete(n);
    }, po = async (n, t, a, u, o, d, c = false) => {
      if (!n) {
        t.push(0);
        return;
      }
      let l = z(), m = l.PTR_SIZE, h = n[0], g = n[1], b = n[3], y = b, T, I;
      if (h === "string" && (b === "gpu-buffer" || b === "ml-tensor")) throw new Error("String tensor is not supported on GPU.");
      if (c && b !== "gpu-buffer") throw new Error(`External buffer must be provided for input/output index ${d} when enableGraphCapture is true.`);
      if (b === "gpu-buffer") {
        let v = n[2].gpuBuffer;
        I = Ge(We(h), g);
        {
          let A = l.jsepRegisterBuffer;
          if (!A) throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');
          T = A(u, d, v, I);
        }
      } else if (b === "ml-tensor") {
        let v = n[2].mlTensor;
        I = Ge(We(h), g);
        let A = l.webnnRegisterMLTensor;
        if (!A) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
        T = A(u, v, We(h), g);
      } else {
        let v = n[2];
        if (Array.isArray(v)) {
          I = m * v.length, T = l._malloc(I), a.push(T);
          for (let A = 0; A < v.length; A++) {
            if (typeof v[A] != "string") throw new TypeError(`tensor data at index ${A} is not a string`);
            l.setValue(T + A * m, ae(v[A], a), "*");
          }
        } else {
          let A = l.webnnIsGraphInput, F = l.webnnIsGraphOutput;
          if (h !== "string" && A && F) {
            let P = l.UTF8ToString(o);
            if (A(u, P) || F(u, P)) {
              let k = We(h);
              I = Ge(k, g), y = "ml-tensor";
              let w = l.webnnCreateTemporaryTensor, Q = l.webnnUploadTensor;
              if (!w || !Q) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
              let H = await w(u, k, g);
              Q(H, new Uint8Array(v.buffer, v.byteOffset, v.byteLength)), T = H;
            } else I = v.byteLength, T = l._malloc(I), a.push(T), l.HEAPU8.set(new Uint8Array(v.buffer, v.byteOffset, I), T);
          } else I = v.byteLength, T = l._malloc(I), a.push(T), l.HEAPU8.set(new Uint8Array(v.buffer, v.byteOffset, I), T);
        }
      }
      let D = l.stackSave(), $ = l.stackAlloc(4 * g.length);
      try {
        g.forEach((A, F) => l.setValue($ + F * m, A, m === 4 ? "i32" : "i64"));
        let v = l._OrtCreateTensor(We(h), T, I, $, g.length, co(y));
        v === 0 && G(`Can't create tensor for input/output. session=${u}, index=${d}.`), t.push(v);
      } finally {
        l.stackRestore(D);
      }
    }, gt = async (n, t, a, u, o, d) => {
      let c = z(), l = c.PTR_SIZE, m = $e.get(n);
      if (!m) throw new Error(`cannot run inference. invalid session id: ${n}`);
      let h = m[0], g = m[1], b = m[2], y = m[3], T = m[4], I = m[5], D = t.length, $ = u.length, v = 0, A = [], F = [], P = [], k = [], w = [], Q = c.stackSave(), H = c.stackAlloc(D * l), ne = c.stackAlloc(D * l), pe = c.stackAlloc($ * l), B = c.stackAlloc($ * l);
      try {
        [v, A] = oo(d), Pe("wasm prepareInputOutputTensor");
        for (let O = 0; O < D; O++) await po(a[O], F, k, n, g[t[O]], t[O], T);
        for (let O = 0; O < $; O++) await po(o[O], P, k, n, b[u[O]], D + u[O], T);
        Ue("wasm prepareInputOutputTensor");
        for (let O = 0; O < D; O++) c.setValue(H + O * l, F[O], "*"), c.setValue(ne + O * l, g[t[O]], "*");
        for (let O = 0; O < $; O++) c.setValue(pe + O * l, P[O], "*"), c.setValue(B + O * l, b[u[O]], "*");
        c.jsepOnRunStart?.(h), c.webnnOnRunStart?.(h);
        let W;
        W = await c._OrtRun(h, ne, H, D, B, $, pe, v), W !== 0 && G("failed to call OrtRun().");
        let re = [], me = [];
        Pe("wasm ProcessOutputTensor");
        for (let O = 0; O < $; O++) {
          let K = Number(c.getValue(pe + O * l, "*"));
          if (K === P[O] || w.includes(P[O])) {
            re.push(o[O]), K !== P[O] && c._OrtReleaseTensor(K) !== 0 && G("Can't release tensor.");
            continue;
          }
          let je = c.stackSave(), ee = c.stackAlloc(4 * l), he = false, j, J = 0;
          try {
            c._OrtGetTensorData(K, ee, ee + l, ee + 2 * l, ee + 3 * l) !== 0 && G(`Can't access output tensor data on index ${O}.`);
            let Se = l === 4 ? "i32" : "i64", ve = Number(c.getValue(ee, Se));
            J = c.getValue(ee + l, "*");
            let Ve = c.getValue(ee + l * 2, "*"), Re = Number(c.getValue(ee + l * 3, Se)), te = [];
            for (let L = 0; L < Re; L++) te.push(Number(c.getValue(Ve + L * l, Se)));
            c._OrtFree(Ve) !== 0 && G("Can't free memory for tensor dims.");
            let ue = te.reduce((L, V) => L * V, 1);
            j = At(ve);
            let se = y?.outputPreferredLocations[u[O]];
            if (j === "string") {
              if (se === "gpu-buffer" || se === "ml-tensor") throw new Error("String tensor is not supported on GPU.");
              let L = [];
              for (let V = 0; V < ue; V++) {
                let fe = c.getValue(J + V * l, "*"), ye = c.getValue(J + (V + 1) * l, "*"), ce = V === ue - 1 ? void 0 : ye - fe;
                L.push(c.UTF8ToString(fe, ce));
              }
              re.push([j, te, L, "cpu"]);
            } else if (se === "gpu-buffer" && ue > 0) {
              let L = c.jsepGetBuffer;
              if (!L) throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');
              let V = L(J), fe = Ge(ve, ue);
              if (fe === void 0 || !Ot(j)) throw new Error(`Unsupported data type: ${j}`);
              he = true, re.push([j, te, { gpuBuffer: V, download: c.jsepCreateDownloader(V, fe, j), dispose: () => {
                c._OrtReleaseTensor(K) !== 0 && G("Can't release tensor.");
              } }, "gpu-buffer"]);
            } else if (se === "ml-tensor" && ue > 0) {
              let L = c.webnnEnsureTensor, V = c.webnnIsGraphInputOutputTypeSupported;
              if (!L || !V) throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');
              if (Ge(ve, ue) === void 0 || !It(j)) throw new Error(`Unsupported data type: ${j}`);
              if (!V(n, j, false)) throw new Error(`preferredLocation "ml-tensor" for ${j} output is not supported by current WebNN Context.`);
              let ye = await L(n, J, ve, te, false);
              he = true, re.push([j, te, { mlTensor: ye, download: c.webnnCreateMLTensorDownloader(J, j), dispose: () => {
                c.webnnReleaseTensorId(J), c._OrtReleaseTensor(K);
              } }, "ml-tensor"]);
            } else if (se === "ml-tensor-cpu-output" && ue > 0) {
              let L = c.webnnCreateMLTensorDownloader(J, j)(), V = re.length;
              he = true, me.push((async () => {
                let fe = [V, await L];
                return c.webnnReleaseTensorId(J), c._OrtReleaseTensor(K), fe;
              })()), re.push([j, te, [], "cpu"]);
            } else {
              let L = uo(j), V = new L(ue);
              new Uint8Array(V.buffer, V.byteOffset, V.byteLength).set(c.HEAPU8.subarray(J, J + V.byteLength)), re.push([j, te, V, "cpu"]);
            }
          } finally {
            c.stackRestore(je), j === "string" && J && c._free(J), he || c._OrtReleaseTensor(K);
          }
        }
        y && !T && (c._OrtClearBoundOutputs(y.handle) !== 0 && G("Can't clear bound outputs."), $e.set(n, [h, g, b, y, T, false]));
        for (let [O, K] of await Promise.all(me)) re[O][2] = K;
        return Ue("wasm ProcessOutputTensor"), re;
      } finally {
        c.webnnOnRunEnd?.(h), c.stackRestore(Q), F.forEach((W) => c._OrtReleaseTensor(W)), P.forEach((W) => c._OrtReleaseTensor(W)), k.forEach((W) => c._free(W)), v !== 0 && c._OrtReleaseRunOptions(v), A.forEach((W) => c._free(W));
      }
    }, Et = (n) => {
      let t = z(), a = $e.get(n);
      if (!a) throw new Error("invalid session id");
      let u = a[0], o = t._OrtEndProfiling(u);
      o === 0 && G("Can't get an profile file name."), t._OrtFree(o);
    }, Tt = (n) => {
      let t = [];
      for (let a of n) {
        let u = a[2];
        !Array.isArray(u) && "buffer" in u && t.push(u.buffer);
      }
      return t;
    };
  });
  var Me;
  var ie;
  var et;
  var Lt;
  var _t;
  var Bt;
  var ln;
  var dn;
  var ze;
  var He;
  var Ts;
  var mo;
  var ho;
  var wo;
  var bo;
  var yo;
  var go;
  var Eo;
  var pn = N(() => {
    "use strict";
    Te();
    rn();
    xe();
    pt();
    Me = () => !!Y.wasm.proxy && typeof document < "u", et = false, Lt = false, _t = false, dn = /* @__PURE__ */ new Map(), ze = (n, t) => {
      let a = dn.get(n);
      a ? a.push(t) : dn.set(n, [t]);
    }, He = () => {
      if (et || !Lt || _t || !ie) throw new Error("worker not ready");
    }, Ts = (n) => {
      switch (n.data.type) {
        case "init-wasm":
          et = false, n.data.err ? (_t = true, ln[1](n.data.err)) : (Lt = true, ln[0]()), Bt && (URL.revokeObjectURL(Bt), Bt = void 0);
          break;
        case "init-ep":
        case "copy-from":
        case "create":
        case "release":
        case "run":
        case "end-profiling": {
          let t = dn.get(n.data.type);
          n.data.err ? t.shift()[1](n.data.err) : t.shift()[0](n.data.out);
          break;
        }
        default:
      }
    }, mo = async () => {
      if (!Lt) {
        if (et) throw new Error("multiple calls to 'initWasm()' detected.");
        if (_t) throw new Error("previous call to 'initWasm()' failed.");
        if (et = true, Me()) return new Promise((n, t) => {
          ie?.terminate(), to().then(([a, u]) => {
            try {
              ie = u, ie.onerror = (d) => t(d), ie.onmessage = Ts, ln = [n, t];
              let o = { type: "init-wasm", in: Y };
              !o.in.wasm.wasmPaths && (a || an) && (o.in.wasm.wasmPaths = { wasm: new URL("ort-wasm-simd-threaded.wasm", self.location.href).href }), ie.postMessage(o), Bt = a;
            } catch (o) {
              t(o);
            }
          }, t);
        });
        try {
          await mt(Y.wasm), await ht(Y), Lt = true;
        } catch (n) {
          throw _t = true, n;
        } finally {
          et = false;
        }
      }
    }, ho = async (n) => {
      if (Me()) return He(), new Promise((t, a) => {
        ze("init-ep", [t, a]);
        let u = { type: "init-ep", in: { epName: n, env: Y } };
        ie.postMessage(u);
      });
      await wt(Y, n);
    }, wo = async (n) => Me() ? (He(), new Promise((t, a) => {
      ze("copy-from", [t, a]);
      let u = { type: "copy-from", in: { buffer: n } };
      ie.postMessage(u, [n.buffer]);
    })) : Ze(n), bo = async (n, t) => {
      if (Me()) {
        if (t?.preferredOutputLocation) throw new Error('session option "preferredOutputLocation" is not supported for proxy.');
        return He(), new Promise((a, u) => {
          ze("create", [a, u]);
          let o = { type: "create", in: { model: n, options: { ...t } } }, d = [];
          n instanceof Uint8Array && d.push(n.buffer), ie.postMessage(o, d);
        });
      } else return bt(n, t);
    }, yo = async (n) => {
      if (Me()) return He(), new Promise((t, a) => {
        ze("release", [t, a]);
        let u = { type: "release", in: n };
        ie.postMessage(u);
      });
      yt(n);
    }, go = async (n, t, a, u, o, d) => {
      if (Me()) {
        if (a.some((c) => c[3] !== "cpu")) throw new Error("input tensor on GPU is not supported for proxy.");
        if (o.some((c) => c)) throw new Error("pre-allocated output tensor is not supported for proxy.");
        return He(), new Promise((c, l) => {
          ze("run", [c, l]);
          let m = a, h = { type: "run", in: { sessionId: n, inputIndices: t, inputs: m, outputIndices: u, options: d } };
          ie.postMessage(h, Tt(m));
        });
      } else return gt(n, t, a, u, o, d);
    }, Eo = async (n) => {
      if (Me()) return He(), new Promise((t, a) => {
        ze("end-profiling", [t, a]);
        let u = { type: "end-profiling", in: n };
        ie.postMessage(u);
      });
      Et(n);
    };
  });
  var To;
  var Ss;
  var Dt;
  var So = N(() => {
    "use strict";
    Te();
    pn();
    fn();
    dt();
    cn();
    To = (n, t) => {
      switch (n.location) {
        case "cpu":
          return [n.type, n.dims, n.data, "cpu"];
        case "gpu-buffer":
          return [n.type, n.dims, { gpuBuffer: n.gpuBuffer }, "gpu-buffer"];
        case "ml-tensor":
          return [n.type, n.dims, { mlTensor: n.mlTensor }, "ml-tensor"];
        default:
          throw new Error(`invalid data location: ${n.location} for ${t()}`);
      }
    }, Ss = (n) => {
      switch (n[3]) {
        case "cpu":
          return new de(n[0], n[2], n[1]);
        case "gpu-buffer": {
          let t = n[0];
          if (!Ot(t)) throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);
          let { gpuBuffer: a, download: u, dispose: o } = n[2];
          return de.fromGpuBuffer(a, { dataType: t, dims: n[1], download: u, dispose: o });
        }
        case "ml-tensor": {
          let t = n[0];
          if (!It(t)) throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);
          let { mlTensor: a, download: u, dispose: o } = n[2];
          return de.fromMLTensor(a, { dataType: t, dims: n[1], download: u, dispose: o });
        }
        default:
          throw new Error(`invalid data location: ${n[3]}`);
      }
    }, Dt = class {
      async fetchModelAndCopyToWasmMemory(t) {
        return wo(await Ke(t));
      }
      async loadModel(t, a) {
        _e();
        let u;
        typeof t == "string" ? u = await this.fetchModelAndCopyToWasmMemory(t) : u = t, [this.sessionId, this.inputNames, this.outputNames, this.inputMetadata, this.outputMetadata] = await bo(u, a), De();
      }
      async dispose() {
        return yo(this.sessionId);
      }
      async run(t, a, u) {
        _e();
        let o = [], d = [];
        Object.entries(t).forEach((y) => {
          let T = y[0], I = y[1], D = this.inputNames.indexOf(T);
          if (D === -1) throw new Error(`invalid input '${T}'`);
          o.push(I), d.push(D);
        });
        let c = [], l = [];
        Object.entries(a).forEach((y) => {
          let T = y[0], I = y[1], D = this.outputNames.indexOf(T);
          if (D === -1) throw new Error(`invalid output '${T}'`);
          c.push(I), l.push(D);
        });
        let m = o.map((y, T) => To(y, () => `input "${this.inputNames[d[T]]}"`)), h = c.map((y, T) => y ? To(y, () => `output "${this.outputNames[l[T]]}"`) : null), g = await go(this.sessionId, d, m, l, h, u), b = {};
        for (let y = 0; y < g.length; y++) b[this.outputNames[l[y]]] = c[y] ?? Ss(g[y]);
        return De(), b;
      }
      startProfiling() {
      }
      endProfiling() {
        Eo(this.sessionId);
      }
    };
  });
  var Ao = {};
  ut(Ao, { OnnxruntimeWebAssemblyBackend: () => Pt, initializeFlags: () => vo, wasmBackend: () => vs });
  var vo;
  var Pt;
  var vs;
  var Oo = N(() => {
    "use strict";
    Te();
    pn();
    So();
    vo = () => {
      (typeof Y.wasm.initTimeout != "number" || Y.wasm.initTimeout < 0) && (Y.wasm.initTimeout = 0);
      let n = Y.wasm.simd;
      if (typeof n != "boolean" && n !== void 0 && n !== "fixed" && n !== "relaxed" && (console.warn(`Property "env.wasm.simd" is set to unknown value "${n}". Reset it to \`false\` and ignore SIMD feature checking.`), Y.wasm.simd = false), typeof Y.wasm.proxy != "boolean" && (Y.wasm.proxy = false), typeof Y.wasm.trace != "boolean" && (Y.wasm.trace = false), typeof Y.wasm.numThreads != "number" || !Number.isInteger(Y.wasm.numThreads) || Y.wasm.numThreads <= 0) if (typeof self < "u" && !self.crossOriginIsolated) Y.wasm.numThreads = 1;
      else {
        let t = typeof navigator > "u" ? Jt("node:os").cpus().length : navigator.hardwareConcurrency;
        Y.wasm.numThreads = Math.min(4, Math.ceil((t || 1) / 2));
      }
    }, Pt = class {
      async init(t) {
        vo(), await mo(), await ho(t);
      }
      async createInferenceSessionHandler(t, a) {
        let u = new Dt();
        return await u.loadModel(t, a), u;
      }
    }, vs = new Pt();
  });
  Te();
  Te();
  Te();
  var $r = "1.30.0";
  var iu = nn;
  {
    let n = (Oo(), Xt(Ao)).wasmBackend;
    Je("cpu", n, 10), Je("wasm", n, 10);
  }
  Object.defineProperty(Y.versions, "web", { value: $r, enumerable: true });

  // node_modules/@tilawa/core/dist/runtime/models.js
  var MODEL_BUDGET_BYTES = 200 * 1024 * 1024;
  var ModelBudgetError = class extends Error {
  };
  var ModelIntegrityError = class extends Error {
  };
  var modelKey = (t) => `${t.id}@${t.version}/${t.manifest.file}`;
  var verifierKey = (v) => `${v.id}@${v.version}/${v.file}`;
  async function fetchModel(o) {
    const tier = o.registry.tiers.find((t) => t.tier === o.tier);
    if (!tier)
      throw new Error(`No ${o.tier} tier in the model registry`);
    const key = modelKey(tier);
    const budget = o.budgetBytes ?? MODEL_BUDGET_BYTES;
    const others = o.registry.tiers.filter((t) => t.tier !== o.tier);
    const held = (await o.storage.keys()).filter((k) => k !== key);
    const heldOther = others.filter((t) => held.includes(modelKey(t))).reduce((n, t) => n + t.bytes, 0);
    if (!o.allowOverBudget && tier.bytes + heldOther > budget)
      throw new ModelBudgetError(`${tier.id}@${tier.version} (${mb(tier.bytes)}) plus cached tiers (${mb(heldOther)}) exceeds the ${mb(budget)} model budget`);
    const cached = await o.storage.get(key);
    if (cached && cached.length === tier.bytes) {
      const cachedDigest = await sha256(cached);
      if (cachedDigest === null || cachedDigest === tier.sha256)
        return { tier, bytes: cached, fromCache: true };
    }
    if (cached)
      await o.storage.delete(key);
    const fetchFn = o.fetch ?? ((u) => fetch(u));
    const res = await fetchFn(tier.base + tier.manifest.file);
    if (!res.ok)
      throw new Error(`${res.status} fetching ${tier.base + tier.manifest.file}`);
    const bytes = await readAll(res, tier.bytes, o.onProgress);
    if (bytes.length !== tier.bytes)
      throw new ModelIntegrityError(`Truncated ${key}: ${bytes.length} of ${tier.bytes} bytes`);
    const digest = await sha256(bytes);
    if (digest !== null && digest !== tier.sha256)
      throw new ModelIntegrityError(`Checksum mismatch for ${key}`);
    for (const k of held)
      if (k.startsWith(`${tier.id}@`))
        await o.storage.delete(k);
    await o.storage.put(key, bytes);
    return { tier, bytes, fromCache: false };
  }
  async function fetchV6Verifier(o) {
    const v = o.verifier;
    const key = verifierKey(v);
    const cached = await o.storage.get(key);
    if (cached && cached.length === v.bytes) {
      const cachedDigest = await sha256(cached);
      if (cachedDigest === null || cachedDigest === v.sha256)
        return { verifier: v, bytes: cached, fromCache: true };
    }
    if (cached)
      await o.storage.delete(key);
    const fetchFn = o.fetch ?? ((u) => fetch(u));
    const res = await fetchFn(v.base + v.file);
    if (!res.ok)
      throw new Error(`${res.status} fetching ${v.base + v.file}`);
    const bytes = await readAll(res, v.bytes, o.onProgress);
    if (bytes.length !== v.bytes)
      throw new ModelIntegrityError(`Truncated ${key}: ${bytes.length} of ${v.bytes} bytes`);
    const digest = await sha256(bytes);
    if (digest !== null && digest !== v.sha256)
      throw new ModelIntegrityError(`Checksum mismatch for ${key}`);
    const held = (await o.storage.keys()).filter((k) => k !== key && k.startsWith(`${v.id}@`));
    for (const k of held)
      await o.storage.delete(k);
    await o.storage.put(key, bytes);
    return { verifier: v, bytes, fromCache: false };
  }
  var mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;
  async function readAll(res, total2, onProgress) {
    if (!res.body || !onProgress)
      return new Uint8Array(await res.arrayBuffer());
    const out = new Uint8Array(total2);
    let n = 0;
    const reader = res.body.getReader();
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done)
        break;
      if (n + value.length > total2)
        throw new ModelIntegrityError(`Download larger than the expected ${total2} bytes`);
      out.set(value, n);
      n += value.length;
      onProgress(n, total2);
    }
    return out.subarray(0, n);
  }
  async function sha256(bytes) {
    const subtle = globalThis.crypto?.subtle;
    if (!subtle)
      return null;
    const d = new Uint8Array(await subtle.digest("SHA-256", bytes));
    return Array.from(d, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  function memoryStorage() {
    const m = /* @__PURE__ */ new Map();
    return {
      get: async (k) => m.get(k) ?? null,
      put: async (k, b) => void m.set(k, b),
      delete: async (k) => void m.delete(k),
      keys: async () => [...m.keys()]
    };
  }

  // node_modules/@tilawa/core/dist/runtime/audio.js
  var gcd = (a, b) => b ? gcd(b, a % b) : a;
  var Resampler = class _Resampler {
    from;
    to;
    cutoff;
    taps;
    /** from / to, in lowest terms when they're whole. */
    up;
    down;
    /** One filter per phase. When they'd take too much room, each is computed in `scratch` as it's needed. */
    keep;
    kernels = [];
    scratch;
    history = new Float32Array(0);
    /** Input position of the next output sample, relative to `history[0]`. */
    at = 0;
    phase = 0;
    static TAPS = 16;
    /** Coefficients kept at most, half a megabyte. 11.025 kHz to 16 kHz, the most of the usual rates, needs 21,760. */
    static MAX_KEPT = 65536;
    constructor(from, to2) {
      this.from = from;
      this.to = to2;
      if (!Number.isFinite(from) || from <= 0) {
        throw new RangeError(`sampleRate (from) must be a finite number above 0, got ${from}`);
      }
      if (!Number.isFinite(to2) || to2 <= 0) {
        throw new RangeError(`sampleRate (to) must be a finite number above 0, got ${to2}`);
      }
      this.cutoff = Math.min(1, to2 / from) * 0.95;
      this.taps = Math.ceil(_Resampler.TAPS / this.cutoff);
      const whole = Number.isInteger(from) && Number.isInteger(to2);
      const g = whole ? gcd(from, to2) : 1;
      this.up = to2 / g;
      this.down = from / g;
      this.keep = whole && this.up * 2 * this.taps <= _Resampler.MAX_KEPT;
    }
    /** The filter around `at` for this phase, its sum 1. */
    kernel(phase) {
      const known = this.keep && this.kernels[phase];
      if (known)
        return known;
      const { taps, cutoff } = this;
      const h = this.keep ? this.kernels[phase] = new Float64Array(2 * taps) : this.scratch ??= new Float64Array(2 * taps);
      let norm2 = 0;
      for (let j = 0; j < h.length; j++) {
        const d = j - taps + 1 - phase / this.up;
        const x = d * cutoff;
        const w = 0.5 + 0.5 * Math.cos(Math.PI * d / (taps + 1));
        h[j] = (x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x)) * w;
        norm2 += h[j];
      }
      for (let j = 0; j < h.length; j++)
        h[j] /= norm2;
      return h;
    }
    push(input) {
      if (this.from === this.to)
        return input;
      const buf = new Float32Array(this.history.length + input.length);
      buf.set(this.history);
      buf.set(input, this.history.length);
      const { taps, up } = this;
      const out = [];
      while (this.at + taps < buf.length) {
        const h = this.kernel(this.phase);
        const first = this.at - taps + 1;
        let s = 0;
        for (let j = Math.max(0, -first); j < h.length; j++)
          s += buf[first + j] * h[j];
        out.push(s);
        const next = this.phase + this.down;
        this.phase = next % up;
        this.at += Math.round((next - this.phase) / up);
      }
      const keep = Math.max(0, this.at - taps);
      this.history = buf.slice(keep);
      this.at -= keep;
      return Float32Array.from(out);
    }
    /** The samples still held back for the filter's right side. */
    flush() {
      return this.from === this.to ? new Float32Array(0) : this.push(new Float32Array(this.taps + 1));
    }
  };
  var Vad = class _Vad {
    floorDb = -60;
    speaking = false;
    silentMs = 0;
    pre = [];
    rest = new Float32Array(0);
    margin;
    hang;
    preRoll;
    static FRAME = 320;
    constructor(options = {}) {
      this.margin = options.marginDb ?? 12;
      this.hang = options.hangMs ?? 4e3;
      this.preRoll = options.preRollMs ?? 300;
    }
    get active() {
      return this.speaking;
    }
    /** Returns the audio to pass on: speech plus pre-roll and hangover, in order. */
    push(samples) {
      const buf = new Float32Array(this.rest.length + samples.length);
      buf.set(this.rest);
      buf.set(samples, this.rest.length);
      const out = [];
      let off = 0;
      for (; off + _Vad.FRAME <= buf.length; off += _Vad.FRAME) {
        const f = buf.subarray(off, off + _Vad.FRAME);
        let e = 0;
        for (let i = 0; i < f.length; i++)
          e += f[i] * f[i];
        const db = 10 * Math.log10(e / f.length + 1e-12);
        const loud = db > this.floorDb + this.margin;
        if (!loud)
          this.floorDb += (db - this.floorDb) * (db < this.floorDb ? 0.2 : 0.01);
        if (loud) {
          if (!this.speaking)
            out.push(...this.pre);
          this.pre = [];
          this.speaking = true;
          this.silentMs = 0;
        } else if (this.speaking) {
          this.silentMs += 20;
          if (this.silentMs > this.hang)
            this.speaking = false;
        }
        if (this.speaking)
          out.push(f.slice());
        else {
          this.pre.push(f.slice());
          if (this.pre.length * 20 > this.preRoll)
            this.pre.shift();
        }
      }
      this.rest = buf.slice(off);
      const n = out.reduce((a, b) => a + b.length, 0);
      const res = new Float32Array(n);
      let o = 0;
      for (const f of out) {
        res.set(f, o);
        o += f.length;
      }
      return res;
    }
  };

  // node_modules/@tilawa/core/dist/runtime/ort.js
  async function ortBackend(ort, model, name, options = {}) {
    const session = await ort.InferenceSession.create(model, { graphOptimizationLevel: "all", ...options });
    return {
      name,
      async run(feeds) {
        const input = {};
        for (const [k, t] of Object.entries(feeds))
          input[k] = new ort.Tensor(t.type, t.data, t.dims);
        const out = await session.run(input);
        const res = {};
        for (const [k, t] of Object.entries(out))
          res[k] = { type: t.type, data: t.data, dims: t.dims };
        return res;
      },
      async release() {
        await session.release?.();
      }
    };
  }

  // node_modules/@tilawa/core/dist/engine/align.js
  function align(ref, obs) {
    const n = ref.length;
    const m = obs.length;
    const d = new Uint32Array((n + 1) * (m + 1));
    const at = (i2, j2) => i2 * (m + 1) + j2;
    for (let i2 = 0; i2 <= n; i2++)
      d[at(i2, 0)] = i2;
    for (let j2 = 0; j2 <= m; j2++)
      d[at(0, j2)] = j2;
    for (let i2 = 1; i2 <= n; i2++) {
      for (let j2 = 1; j2 <= m; j2++) {
        const diag = d[at(i2 - 1, j2 - 1)] + (ref[i2 - 1] === obs[j2 - 1] ? 0 : 1);
        d[at(i2, j2)] = Math.min(diag, d[at(i2 - 1, j2)] + 1, d[at(i2, j2 - 1)] + 1);
      }
    }
    const ops = [];
    let i = n;
    let j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && d[at(i, j)] === d[at(i - 1, j - 1)] + (ref[i - 1] === obs[j - 1] ? 0 : 1)) {
        ops.push(ref[i - 1] === obs[j - 1] ? { op: "match", ref: ref[i - 1], refAt: i - 1, obsAt: j - 1 } : { op: "sub", ref: ref[i - 1], obs: obs[j - 1], refAt: i - 1, obsAt: j - 1 });
        i--;
        j--;
      } else if (i > 0 && d[at(i, j)] === d[at(i - 1, j)] + 1) {
        ops.push({ op: "del", ref: ref[i - 1], refAt: i - 1 });
        i--;
      } else {
        ops.push({ op: "ins", obs: obs[j - 1], obsAt: j - 1 });
        j--;
      }
    }
    return ops.reverse();
  }

  // node_modules/@tilawa/core/dist/engine/events.js
  var EVENT_SCHEMA_VERSION = 1;

  // node_modules/@tilawa/core/dist/engine/evidence.js
  var EvidenceError = class extends Error {
  };

  // node_modules/@tilawa/core/dist/engine/ctc.js
  var MIN_P = 1e-6;
  var PosteriorFrames = class {
    size;
    ids = [];
    probs = [];
    k = 0;
    start = -1;
    cache = /* @__PURE__ */ new Map();
    /**
     * `nll` of a plain chain (no repeats, no cut) by labels and frame range. A row never changes once appended, so the
     * same question has the same answer while its first frame is kept; the checker asks the same ones at every cell
     * while a phrase stays in its window.
     */
    chains = /* @__PURE__ */ new Map();
    constructor(size) {
      this.size = size;
    }
    get startFrame() {
      return this.start;
    }
    get endFrame() {
      return this.start + this.ids.length / Math.max(1, this.k);
    }
    append(p) {
      if (p.ids.length !== p.nFrames * p.k || p.probs.length !== p.nFrames * p.k) {
        throw new EvidenceError(`Posterior rows hold ${p.ids.length} ids and ${p.probs.length} probs, expected nFrames x k = ${p.nFrames * p.k}`);
      }
      if (this.k && p.k !== this.k)
        throw new EvidenceError(`Posterior k changed from ${this.k} to ${p.k} within a session`);
      if (this.start !== -1 && p.startFrame !== this.endFrame) {
        throw new EvidenceError(`Posterior rows start at frame ${p.startFrame}, expected ${this.endFrame} to continue the session`);
      }
      for (let i = 0; i < p.ids.length; i++) {
        if (!Number.isInteger(p.ids[i]) || p.ids[i] < 0 || p.ids[i] > this.size) {
          throw new EvidenceError(`Posterior token id ${p.ids[i]} is outside the inventory's 0..${this.size}`);
        }
      }
      if (this.start === -1)
        this.start = p.startFrame;
      this.k = p.k;
      for (let i = 0; i < p.ids.length; i++) {
        this.ids.push(p.ids[i]);
        this.probs.push(p.probs[i]);
      }
    }
    /** Forget rows before `frame`. */
    dropBefore(frame) {
      const drop = Math.min(this.ids.length / Math.max(1, this.k), frame - this.start);
      if (drop <= 0)
        return;
      this.ids.splice(0, drop * this.k);
      this.probs.splice(0, drop * this.k);
      this.start += drop;
      for (const f of this.cache.keys())
        if (f < this.start)
          this.cache.delete(f);
      for (const [key, chain] of this.chains)
        if (chain.from < this.start)
          this.chains.delete(key);
    }
    /** Whether token `id` is among the listed top-k at `frame`. */
    lists(frame, id) {
      const r = (frame - this.start) * this.k;
      for (let c = 0; c < this.k; c++)
        if (this.ids[r + c] === id)
          return true;
      return false;
    }
    /** Log-probabilities of blank and every token at `frame`; omitted mass is spread over the unlisted tokens. */
    row(frame) {
      let row = this.cache.get(frame);
      if (row)
        return row;
      const r = (frame - this.start) * this.k;
      const p = new Float64Array(this.size + 1);
      let listed = 0;
      let unlisted = this.size + 1;
      for (let c = 0; c < this.k; c++) {
        const id = this.ids[r + c];
        if (p[id] === 0)
          unlisted--;
        p[id] += this.probs[r + c];
        listed += this.probs[r + c];
      }
      const rest = unlisted ? Math.max(0, 1 - listed) / unlisted : 0;
      let total2 = 0;
      for (let i = 0; i <= this.size; i++) {
        if (p[i] === 0)
          p[i] = rest;
        total2 += p[i];
      }
      row = new Float64Array(this.size + 1);
      for (let i = 0; i <= this.size; i++)
        row[i] = Math.log(Math.max(MIN_P, p[i] / total2));
      this.cache.set(frame, row);
      return row;
    }
    /**
     * CTC negative log-likelihood, in nats, of `labels` (token ids, no blanks) over frames `[from, to)`.
     * `repeats` are inclusive label spans that may be said again: from the end of the span, the forward
     * sum may re-enter its first label. The same arcs the alignment already uses to repeat a contiguous
     * word or ayah. No filler loop. Omitted, the sum is the plain chain.
     * `cut`, when present, removes those frames from both the emissions and the
     * recurrence; it does not replace them with blank or modify stored evidence.
     */
    nll(labels, from, to2, repeats, cut) {
      if (repeats || cut || from < this.start)
        return ctcNll((f) => this.row(f), labels, from, to2, repeats, cut);
      const key = `${from} ${to2} ${Array.prototype.join.call(labels, ",")}`;
      const known = this.chains.get(key);
      if (known)
        return known.nll;
      const nll = ctcNll((f) => this.row(f), labels, from, to2);
      if (this.chains.size >= 4096)
        this.chains.clear();
      this.chains.set(key, { from, nll });
      return nll;
    }
  };
  function ctcNll(rowAt, labels, from, to2, repeats, cut) {
    const L = labels.length;
    if (cut && from >= cut[0] && from < cut[1])
      from = cut[1];
    if (to2 <= from)
      return L ? Infinity : 0;
    const S = 2 * L + 1;
    const token = new Int32Array(S);
    const skips = new Uint8Array(S);
    for (let s = 1; s < S; s += 2)
      token[s] = labels[s - 1 >> 1];
    for (let s = 3; s < S; s += 2)
      skips[s] = token[s] !== token[s - 2] ? 1 : 0;
    const back = repeatBack(repeats, L);
    let prev = new Float64Array(S).fill(-Infinity);
    let next = new Float64Array(S);
    const r0 = rowAt(from);
    prev[0] = r0[0];
    if (L)
      prev[1] = r0[token[1]];
    for (let f = from + 1; f < to2; f++) {
      if (cut && f >= cut[0] && f < cut[1])
        continue;
      const row = rowAt(f);
      next[0] = prev[0] + row[0];
      for (let s = 1; s < S; s++) {
        let a = logAdd(prev[s], prev[s - 1]);
        if (skips[s] === 1)
          a = logAdd(a, prev[s - 2]);
        if (back && (s & 1) === 1) {
          const extra = back[s - 1 >> 1];
          for (let k = 0; k < extra.length; k++)
            a = logAdd(a, prev[extra[k]]);
        }
        next[s] = a + row[token[s]];
      }
      const swap = prev;
      prev = next;
      next = swap;
    }
    const end = L ? logAdd(prev[S - 1], prev[S - 2]) : prev[0];
    return -end;
  }
  function repeatBack(repeats, L) {
    if (!repeats?.length || !L)
      return null;
    const S = 2 * L + 1;
    const lists = Array.from({ length: L }, () => []);
    const seen = Array.from({ length: L }, () => /* @__PURE__ */ new Set());
    let any = false;
    for (const [start, end] of repeats) {
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < start || end >= L)
        continue;
      const add = (state) => {
        if (state < 0 || state >= S || state === 2 * start + 1 || seen[start].has(state))
          return;
        seen[start].add(state);
        lists[start].push(state);
        any = true;
      };
      add(2 * end + 1);
      add(2 * end + 2);
    }
    return any ? lists.map((xs) => Int32Array.from(xs)) : null;
  }
  function logAdd(a, b) {
    if (a === -Infinity)
      return b;
    if (b === -Infinity)
      return a;
    return a > b ? a + Math.log1p(Math.exp(b - a)) : b + Math.log1p(Math.exp(a - b));
  }

  // node_modules/@tilawa/core/dist/engine/fuzzy.js
  var UNIT = 10;
  var LENGTH_CHANGE = 2;
  var CONFUSABLE = 5;
  var SHORT_VOWEL = 5;
  var MADD_LETTERS = /* @__PURE__ */ new Set(["\u0101", "\u012B", "\u016B"]);
  var SHORT_VOWELS = /* @__PURE__ */ new Set(["a", "i", "u"]);
  var CONFUSABLE_PAIRS = ["\u0647\u062D", "\u0639\u0621", "\u0635\u0633", "\u0636\u062F", "\u0637\u062A", "\u0642\u0643", "\u0630\u0632", "\u062B\u0633"];
  var confusable = new Set(CONFUSABLE_PAIRS.flatMap(([a, b]) => [a + b, b + a]));
  var ALLOPHONE_BASE = {
    "\u026B": "\u0644",
    "\u0280": "\u0631",
    "\u014B": "\u0646",
    "\u0271": "\u0645",
    Q: "\u0642",
    T: "\u0637",
    B: "\u0628",
    J: "\u062C",
    D: "\u062F"
  };
  var CONSONANTS = new Set("\u0621\u0628\u062A\u062B\u062C\u062D\u062E\u062F\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063A\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u0648\u064A\u026B\u0280QTBJD");
  var V6_LONG_TO_SHORT = { "\u0101": "a", "\u012B": "i", "\u016B": "u" };
  function subCost(ref, obs) {
    if (ref === obs)
      return 0;
    const rb = ALLOPHONE_BASE[ref] ?? ref;
    const ob = ALLOPHONE_BASE[obs] ?? obs;
    if (rb === ob)
      return 0;
    if (confusable.has(rb + ob))
      return CONFUSABLE;
    if (SHORT_VOWELS.has(ref) && SHORT_VOWELS.has(obs))
      return SHORT_VOWEL;
    if ((V6_LONG_TO_SHORT[ref] ?? ref) === (V6_LONG_TO_SHORT[obs] ?? obs))
      return SHORT_VOWEL;
    return UNIT;
  }
  var GHUNNA_RUNS = /* @__PURE__ */ new Set(["\u014B", "\u0271"]);
  var GHUNNA_DOUBLED = /* @__PURE__ */ new Set(["\u0646", "\u0645"]);
  function isLengthening(p, run) {
    if (MADD_LETTERS.has(p) || GHUNNA_RUNS.has(p))
      return run >= 2;
    if (GHUNNA_DOUBLED.has(p))
      return run >= 3;
    return false;
  }
  var HELD = /* @__PURE__ */ new Set([...MADD_LETTERS, ...GHUNNA_RUNS]);
  var isHeld = (p) => HELD.has(p);
  function collapseHeld(tokens) {
    const out = [];
    for (let i = 0; i < tokens.length; ) {
      let j = i;
      while (j < tokens.length && tokens[j] === tokens[i])
        j++;
      const run = j - i;
      const keep = HELD.has(tokens[i]) ? 1 : GHUNNA_DOUBLED.has(tokens[i]) && run >= 3 ? 2 : run;
      for (let k = 0; k < keep; k++)
        out.push(tokens[i]);
      i = j;
    }
    return out;
  }
  function indelCost(p, lengthening) {
    if (lengthening)
      return LENGTH_CHANGE;
    if (SHORT_VOWELS.has(p))
      return SHORT_VOWEL;
    return UNIT;
  }
  function runAt(s, k) {
    let a = k;
    let b = k;
    while (a > 0 && s[a - 1] === s[k])
      a--;
    while (b + 1 < s.length && s[b + 1] === s[k])
      b++;
    return b - a + 1;
  }
  function insertionCost(ref, at, p, end = ref.length) {
    const before = at > 0 && ref[at - 1] === p ? runAt(ref, at - 1) : 0;
    const after = at < end && ref[at] === p ? runAt(ref, at) : 0;
    return indelCost(p, isLengthening(p, Math.max(before, after) + 1));
  }
  function deletionCost(ref, at) {
    return indelCost(ref[at], isLengthening(ref[at], runAt(ref, at)));
  }
  var INF = Infinity;
  var codes = /* @__PURE__ */ new Map();
  var tokenCode = (p) => {
    let c = codes.get(p);
    if (c === void 0)
      codes.set(p, c = codes.size);
    return c;
  };
  var subRows = [];
  function subTable(refCode) {
    const have = subRows[refCode];
    if (have && have.filled === codes.size)
      return have.row;
    const ref = [...codes.keys()][refCode];
    const row = new Float64Array(codes.size);
    for (const [obs, c] of codes)
      row[c] = ref === obs ? 0 : subCost(ref, obs) + EDIT;
    subRows[refCode] = { row, filled: codes.size };
    return row;
  }
  var EDIT = 2 ** -20;
  var MID_WORD_START = 10;
  function growingFit(ref, lo2, hi) {
    const n = hi - lo2;
    const del = new Float64Array(n + 1);
    for (let i = 1; i <= n; i++)
      del[i] = deletionCost(ref, lo2 + i - 1) + EDIT;
    let col = new Float64Array(n + 1).fill(INF);
    col[0] = 0;
    let cost = 0;
    let heard = 0;
    return {
      /** Phonemes pushed so far. */
      get heard() {
        return heard;
      },
      push(p) {
        const next = new Float64Array(n + 1);
        let min = next[0] = col[0] + (insertionCost(ref, lo2, p, hi) + EDIT);
        for (let i = 1; i <= n; i++) {
          const r = ref[lo2 + i - 1];
          let v = col[i] + (insertionCost(ref, lo2 + i, p, hi) + EDIT);
          const sub = col[i - 1] + (r === p ? 0 : subCost(r, p) + EDIT);
          if (sub < v)
            v = sub;
          const gap = next[i - 1] + del[i];
          if (gap < v)
            v = gap;
          next[i] = v;
          if (v < min)
            min = v;
        }
        col = next;
        cost = min;
        heard++;
      },
      // As `alignSubstring` reports it: the weighted cost, without the edit count that only breaks ties.
      cost: () => cost < INF ? Math.floor(cost) : null
    };
  }
  var indelFloor = (p) => indelCost(p, isLengthening(p, Infinity));
  function fitBounds(ref, starts, end, obs, bar) {
    const m = obs.length;
    const found = [];
    const floor = new Float64Array(m);
    const plain = new Float64Array(m);
    for (let j = 0; j < m; j++)
      [floor[j], plain[j]] = [indelFloor(obs[j]), indelCost(obs[j], false)];
    const subs = /* @__PURE__ */ new Map();
    const subRow = (r) => {
      let row = subs.get(r);
      if (!row) {
        row = new Float64Array(m);
        for (let j = 0; j < m; j++)
          row[j] = subCost(r, obs[j]);
        subs.set(r, row);
      }
      return row;
    };
    const rows = [new Float64Array(m + 1)];
    for (let j = 1; j <= m; j++)
      rows[0][j] = rows[0][j - 1] + floor[j - 1];
    const walk = (a, b, depth, best) => {
      if (best < bar) {
        for (let k = a; k < b; k++)
          found.push({ start: starts[k], bound: best });
        return;
      }
      const row = rows[depth];
      const next = rows[depth + 1] ??= new Float64Array(m + 1);
      for (let k = a; k < b; ) {
        const s = starts[k];
        const e = end(s);
        if (s + depth >= e) {
          k++;
          continue;
        }
        const r = ref[s + depth];
        let l = k + 1;
        while (l < b && starts[l] + depth < end(starts[l]) && ref[starts[l] + depth] === r)
          l++;
        const one = l - k === 1;
        const del = one ? deletionCost(ref, s + depth) : indelFloor(r);
        const sub = subRow(r);
        const at = s + depth + 1;
        const [before, after] = [ref[at - 1], at < e ? ref[at] : ""];
        let min = next[0] = row[0] + del;
        for (let j = 1; j <= m; j++) {
          const p = obs[j - 1];
          let v = row[j] + del;
          const d = row[j - 1] + sub[j - 1];
          if (d < v)
            v = d;
          const ins = next[j - 1] + (!one ? floor[j - 1] : p === before || p === after ? insertionCost(ref, at, p, e) : plain[j - 1]);
          if (ins < v)
            v = ins;
          next[j] = v;
          if (v < min)
            min = v;
        }
        if (min < bar)
          walk(k, l, depth + 1, Math.min(best, next[m]));
        k = l;
      }
    };
    walk(0, starts.length, 0, rows[0][m]);
    return found.sort((x, y) => x.bound - y.bound);
  }
  function alignSubstring(ref, lo2, hi, obs, isStart, options = {}) {
    const n = hi - lo2;
    const m = obs.length;
    const w = m + 1;
    const d = new Float64Array((n + 1) * w);
    const at = (i2, j2) => i2 * w + j2;
    const r = (i2) => ref[lo2 + i2 - 1];
    const insCost = (i2, j2) => insertionCost(ref, lo2 + i2, obs[j2 - 1], hi) + EDIT;
    const delCost = (i2) => deletionCost(ref, lo2 + i2 - 1) + EDIT;
    const sub = (i2, j2) => r(i2) === obs[j2 - 1] ? 0 : subCost(r(i2), obs[j2 - 1]) + EDIT;
    const startCost = (i2) => isStart(lo2 + i2) ? 0 : options.strictStart ? INF : MID_WORD_START;
    const skip = new Float64Array(m + 1).fill(INF);
    skip[0] = 0;
    if (options.conf)
      for (let j2 = 1; j2 <= m; j2++)
        skip[j2] = skip[j2 - 1] + Math.round(UNIT * options.conf[j2 - 1]) + EDIT;
    const obsCode = new Int32Array(m + 1);
    const insBase = new Float64Array(m + 1);
    for (let j2 = 1; j2 <= m; j2++) {
      obsCode[j2] = tokenCode(obs[j2 - 1]);
      insBase[j2] = indelCost(obs[j2 - 1], false) + EDIT;
    }
    for (let i2 = 0; i2 <= n; i2++) {
      const start = startCost(i2);
      const row = i2 * w;
      d[row] = start;
      const prevCode = lo2 + i2 > 0 ? tokenCode(ref[lo2 + i2 - 1]) : -1;
      const nextCode = lo2 + i2 < hi ? tokenCode(ref[lo2 + i2]) : -1;
      const del = i2 > 0 ? delCost(i2) : INF;
      const subRow = i2 > 0 ? subTable(prevCode) : null;
      for (let j2 = 1; j2 <= m; j2++) {
        const c = obsCode[j2];
        const ins = c === prevCode || c === nextCode ? insCost(i2, j2) : insBase[j2];
        let best = Math.min(d[row + j2 - 1] + ins, start + skip[j2]);
        if (subRow)
          best = Math.min(best, d[row - w + j2 - 1] + subRow[c], d[row - w + j2] + del);
        d[row + j2] = best;
      }
    }
    let endI = -1;
    for (let i2 = 0; i2 <= n; i2++)
      if (endI === -1 || d[at(i2, m)] < d[at(endI, m)])
        endI = i2;
    if (endI === -1 || d[at(endI, m)] >= INF)
      return null;
    const ops = [];
    let i = endI;
    let j = m;
    while (j > 0) {
      const here = d[at(i, j)];
      if (here === startCost(i) + skip[j]) {
        for (let k = j; k > 0; k--)
          ops.push({ op: "ins", obs: obs[k - 1], obsAt: k - 1 });
        break;
      }
      if (i > 0 && j > 0 && here === d[at(i - 1, j - 1)] + sub(i, j)) {
        ops.push(r(i) === obs[j - 1] ? { op: "match", ref: r(i), refAt: i - 1, obsAt: j - 1 } : { op: "sub", ref: r(i), obs: obs[j - 1], refAt: i - 1, obsAt: j - 1 });
        i--;
        j--;
      } else if (i > 0 && here === d[at(i - 1, j)] + delCost(i)) {
        ops.push({ op: "del", ref: r(i), refAt: i - 1 });
        i--;
      } else {
        ops.push({ op: "ins", obs: obs[j - 1], obsAt: j - 1 });
        j--;
      }
    }
    ops.reverse();
    for (const o of ops)
      if (o.op !== "ins")
        o.refAt -= i;
    const length = endI - i;
    const edits = ops.filter((o) => o.op !== "match").length;
    return { start: lo2 + i, end: lo2 + endI, cost: Math.floor(d[at(endI, m)]), per: length ? edits / length : edits ? Infinity : 0, path: ops };
  }

  // node_modules/@tilawa/core/dist/engine/noisy-channel.js
  var ALPHA = 0.5;
  function channelFromCounts(c) {
    const n = c.phones.length;
    const index = new Map(c.phones.map((p, i) => [p, i]));
    const logSub = [];
    const logDel = new Float64Array(n);
    for (let w = 0; w < n; w++) {
      let total2 = c.del[w] ?? 0;
      const rowCounts = c.sub[w] ?? [];
      for (let h = 0; h < n; h++)
        total2 += rowCounts[h] ?? 0;
      const z2 = total2 + ALPHA * (n + 1);
      const row = new Float64Array(n);
      for (let h = 0; h < n; h++)
        row[h] = Math.log(((rowCounts[h] ?? 0) + ALPHA) / z2);
      logDel[w] = Math.log(((c.del[w] ?? 0) + ALPHA) / z2);
      logSub.push(row);
    }
    const logIns = new Float64Array(n);
    const zIns = Math.max(1, c.nWritten) + ALPHA * n;
    for (let h = 0; h < n; h++)
      logIns[h] = Math.log(((c.ins[h] ?? 0) + ALPHA) / zIns);
    return { phones: c.phones, index, logSub, logDel, logIns, cut: c.cut };
  }
  var NEG = -1e9;
  function spanLogP(heard, written, ch) {
    const n = heard.length;
    const m = written.length;
    const hi = heard.map((p) => ch.index.get(p) ?? -1);
    const wi = written.map((p) => ch.index.get(p) ?? -1);
    const w = m + 1;
    const dp = new Float64Array((n + 1) * w).fill(NEG);
    const at = (i, j) => i * w + j;
    dp[0] = 0;
    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= m; j++) {
        const cur = dp[at(i, j)];
        if (cur <= NEG / 2)
          continue;
        if (i < n) {
          const h = hi[i];
          const add = h < 0 ? Math.log(ALPHA / (ALPHA * ch.phones.length)) : ch.logIns[h];
          const to2 = at(i + 1, j);
          if (cur + add > dp[to2])
            dp[to2] = cur + add;
        }
        if (j < m) {
          const wr2 = wi[j];
          const add = wr2 < 0 ? Math.log(ALPHA / (ALPHA * (ch.phones.length + 1))) : ch.logDel[wr2];
          const to2 = at(i, j + 1);
          if (cur + add > dp[to2])
            dp[to2] = cur + add;
        }
        if (i < n && j < m) {
          const h = hi[i];
          const wr2 = wi[j];
          const add = h < 0 || wr2 < 0 ? Math.log(ALPHA / (ALPHA * (ch.phones.length + 1))) : ch.logSub[wr2][h];
          const to2 = at(i + 1, j + 1);
          if (cur + add > dp[to2])
            dp[to2] = cur + add;
        }
      }
    }
    return dp[at(n, m)];
  }

  // node_modules/@tilawa/core/dist/engine/listener-channel.js
  var LISTENER_CHANNEL = {
    phones: [],
    sub: [],
    del: [],
    ins: [],
    nWritten: 0,
    cut: 0
  };

  // node_modules/@tilawa/core/dist/engine/gap-decode.js
  var GAP_PAD_S = 0.3;
  var CONSONANTS2 = new Set("\u0621\u0628\u062A\u062B\u062C\u062D\u062E\u062F\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063A\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u0648\u064A");
  function minGapFrames(frameMs) {
    return Math.max(1, Math.round(GAP_PAD_S * 1e3 / frameMs));
  }

  // node_modules/@tilawa/core/dist/engine/local.js
  var JUMP_COST = 2 * UNIT;
  var JUMP_DISTANCE = 1e-3;
  var BACK_AYAHS = 2;
  var AHEAD_AYAHS = 2;
  var SURAH_ENTRY = 3 * UNIT;
  var RECENT = 16;
  function createLocalSearch(index, start, options = {}) {
    const counting = options.countMatches !== false;
    const consonants2 = options.countConsonants === true && counting;
    let keepHistory = options.openingContest === true;
    const passage = options.passage;
    const ref = index.phonemes;
    const ayahOfWord = [];
    const ayahStart = [];
    const ayahEnd = [];
    index.words.forEach((w, i) => {
      const prev = index.words[i - 1];
      if (!prev || prev.surah !== w.surah || prev.ayah !== w.ayah)
        ayahStart.push(w.start);
      ayahOfWord.push(ayahStart.length - 1);
      ayahEnd[ayahStart.length - 1] = w.end;
    });
    const wordStarts = new Set(index.words.map((w) => w.start));
    const surahFirst = new Set(index.words.filter((w, i) => i > 0 && w.surah !== index.words[i - 1].surah && w.surah !== 9).map((w) => w.start));
    const surahOf = (offset) => index.words[index.wordAt(offset)].surah;
    const entry = (offset) => surahFirst.has(offset) ? SURAH_ENTRY : 0;
    const crossing = (offset) => surahOf(offset) === surahOf(Math.max(0, best - 1)) ? 0 : SURAH_ENTRY;
    const ayahOf = (offset) => ayahOfWord[index.wordAt(Math.max(0, offset - 1))];
    let lo2 = 0;
    let cost = new Float64Array(0);
    let origin = new Int32Array(0);
    let edits = new Int32Array(0);
    let matches = new Int32Array(0);
    let consonantHits = new Int32Array(0);
    let previous = new Int32Array(0);
    let matched = new Int32Array(0);
    let covered = new Int32Array(0);
    let previousMatched = new Int32Array(0);
    let previousCovered = new Int32Array(0);
    let history = [];
    let best = start.offset;
    let ayah = -1;
    const recent = [];
    const recentre = (offset) => {
      const a = ayahOf(offset);
      if (a === ayah)
        return;
      ayah = a;
      const newLo = ayahStart[Math.max(0, a - BACK_AYAHS)];
      const newHi = ayahEnd[Math.min(ayahEnd.length - 1, a + AHEAD_AYAHS)];
      const c = new Float64Array(newHi - newLo + 1).fill(Infinity);
      const o = new Int32Array(c.length);
      const e = new Int32Array(c.length);
      const m = new Int32Array(counting ? c.length : 0);
      const q2 = new Int32Array(consonants2 ? c.length : 0);
      const r = new Int32Array(consonants2 ? c.length : 0);
      const h = new Int32Array(c.length);
      const exact = new Int32Array(c.length);
      const pm = new Int32Array(c.length);
      const ph = new Int32Array(c.length);
      const past = keepHistory ? new Array(c.length) : [];
      for (let i = 0; i < c.length; i++) {
        const old = newLo + i - lo2;
        if (old >= 0 && old < cost.length) {
          c[i] = cost[old];
          o[i] = origin[old];
          e[i] = edits[old];
          if (counting)
            m[i] = matches[old];
          h[i] = covered[old];
          exact[i] = matched[old];
          pm[i] = previousMatched[old];
          ph[i] = previousCovered[old];
          if (keepHistory)
            past[i] = history[old];
          if (consonants2) {
            q2[i] = consonantHits[old];
            r[i] = previous[old];
          }
        }
      }
      lo2 = newLo;
      cost = c;
      origin = o;
      edits = e;
      matches = m;
      consonantHits = q2;
      previous = r;
      covered = h;
      matched = exact;
      previousMatched = pm;
      previousCovered = ph;
      history = past;
    };
    recentre(start.offset);
    cost[start.offset - lo2] = 0;
    origin[start.offset - lo2] = start.origin;
    edits[start.offset - lo2] = start.edits;
    const initialWord = index.wordAt(Math.max(0, start.offset - 1));
    const previousWord = (word) => {
      const offset = index.words[word].start;
      return offset > 0 ? index.wordAt(offset - 1) : -1;
    };
    const initial = start.support?.get(initialWord);
    const prior = start.support?.get(previousWord(initialWord));
    if (counting)
      matches[start.offset - lo2] = start.wordMatches ?? 0;
    matched[start.offset - lo2] = initial?.matched ?? 0;
    covered[start.offset - lo2] = initial?.covered ?? 0;
    previousMatched[start.offset - lo2] = prior?.matched ?? 0;
    previousCovered[start.offset - lo2] = prior?.covered ?? 0;
    if (consonants2)
      consonantHits[start.offset - lo2] = start.consonantMatches ?? 0;
    if (keepHistory) {
      let earlier;
      for (const [word, support] of start.support ?? []) {
        if (word < initialWord)
          earlier = { word, matched: support.matched, covered: support.covered, earlier };
      }
      history[start.offset - lo2] = earlier;
    }
    const remember = (at, nMatched, nCovered, earlier) => keepHistory && at > 1 ? { word: index.wordAt(at - 2), matched: nMatched, covered: nCovered, earlier } : earlier;
    return {
      step(p) {
        const n = cost.length;
        const base2 = cost[best - lo2];
        const jumpsTo = passage && best >= passage.from && best <= passage.to ? passage.to : Infinity;
        const c = new Float64Array(n);
        const o = new Int32Array(n);
        const e = new Int32Array(n);
        const m = new Int32Array(counting ? n : 0);
        const q2 = new Int32Array(consonants2 ? n : 0);
        const r = new Int32Array(consonants2 ? n : 0);
        const h = new Int32Array(n);
        const exact = new Int32Array(n);
        const pm = new Int32Array(n);
        const ph = new Int32Array(n);
        const past = keepHistory ? new Array(n) : [];
        for (let i = 0; i < n; i++) {
          const at = lo2 + i;
          let bc = cost[i] + insertionCost(ref, at, p);
          let bo2 = origin[i];
          let be = edits[i] + 1;
          let bm = counting ? matches[i] : 0;
          let bq = consonants2 ? consonantHits[i] : 0;
          let br2 = consonants2 ? previous[i] : 0;
          let bh = covered[i];
          let bExact = matched[i];
          let bpm = previousMatched[i];
          let bph = previousCovered[i];
          let earlier = history[i];
          if (i > 0) {
            const s = subCost(ref[at - 1], p) + entry(at - 1);
            const edit = ref[at - 1] === p ? 0 : 1;
            const opens = wordStarts.has(at - 1);
            const hit = consonants2 && edit === 0 && CONSONANTS.has(p) && (opens || ref[at - 2] !== p) ? 1 : 0;
            if (cost[i - 1] + s <= bc) {
              bc = cost[i - 1] + s;
              bo2 = origin[i - 1];
              be = edits[i - 1] + edit;
              if (counting)
                bm = (opens ? 0 : matches[i - 1]) + 1 - edit;
              bh = (opens ? 0 : covered[i - 1]) + 1;
              bExact = (opens ? 0 : matched[i - 1]) + 1 - edit;
              bpm = opens ? matched[i - 1] : previousMatched[i - 1];
              bph = opens ? covered[i - 1] : previousCovered[i - 1];
              earlier = opens && keepHistory && Number.isFinite(bc) ? remember(at, bpm, bph, history[i - 1]) : history[i - 1];
              if (consonants2) {
                bq = (opens ? 0 : consonantHits[i - 1]) + hit;
                br2 = opens ? matches[i - 1] : previous[i - 1];
              }
            }
            const from = at - 1;
            if (from !== best && from < jumpsTo && wordStarts.has(from)) {
              const enter = entry(at - 1) && !(options.restartNoEntry && !crossing(from)) ? entry(at - 1) : 0;
              const j = base2 + JUMP_COST + Math.abs(from - best) * JUMP_DISTANCE + s - entry(at - 1) + enter + (entry(at - 1) ? 0 : crossing(from));
              if (j < bc) {
                bc = j;
                bo2 = from;
                be = edit;
                bm = 1 - edit;
                bq = hit;
                br2 = 0;
                bh = 1;
                bExact = 1 - edit;
                bpm = 0;
                bph = 0;
                earlier = void 0;
              }
            }
            const d = c[i - 1] + deletionCost(ref, at - 1) + entry(at - 1);
            if (d < bc) {
              bc = d;
              bo2 = o[i - 1];
              be = e[i - 1] + 1;
              if (counting)
                bm = opens ? 0 : m[i - 1];
              bh = opens ? 0 : h[i - 1];
              bExact = opens ? 0 : exact[i - 1];
              bpm = opens ? exact[i - 1] : pm[i - 1];
              bph = opens ? h[i - 1] : ph[i - 1];
              earlier = opens && keepHistory && Number.isFinite(bc) ? remember(at, bpm, bph, past[i - 1]) : past[i - 1];
              if (consonants2) {
                bq = opens ? 0 : q2[i - 1];
                br2 = opens ? m[i - 1] : r[i - 1];
              }
            }
          }
          c[i] = bc;
          o[i] = bo2;
          e[i] = be;
          if (counting)
            m[i] = bm;
          h[i] = bh;
          exact[i] = bExact;
          pm[i] = bpm;
          ph[i] = bph;
          if (keepHistory)
            past[i] = earlier;
          if (consonants2) {
            q2[i] = bq;
            r[i] = br2;
          }
        }
        let k = -1;
        for (let i = 0; i < n; i++) {
          if (k === -1 || c[i] < c[k] || c[i] === c[k] && Math.abs(lo2 + i - best - 1) < Math.abs(lo2 + k - best - 1))
            k = i;
        }
        const min = c[k];
        for (let i = 0; i < n; i++)
          c[i] -= min;
        recent.push(min - base2);
        if (recent.length > RECENT)
          recent.shift();
        cost = c;
        origin = o;
        edits = e;
        matches = m;
        consonantHits = q2;
        previous = r;
        covered = h;
        matched = exact;
        previousMatched = pm;
        previousCovered = ph;
        history = past;
        best = lo2 + k;
        recentre(best);
      },
      position() {
        const i = best - lo2;
        const recentCost = recent.length ? recent.reduce((a, b) => a + b, 0) / UNIT / recent.length : 0;
        return {
          offset: best,
          origin: origin[i],
          edits: edits[i],
          recentCost,
          stepCost: (recent.at(-1) ?? 0) / UNIT,
          wordMatches: counting ? matches[i] : 0,
          consonantMatches: consonants2 ? consonantHits[i] : 0,
          previousMatches: consonants2 ? previous[i] : 0
        };
      },
      support(word) {
        const w = index.words[word];
        const i = best - lo2;
        if (!w || w.end <= w.start || w.end <= origin[i] || w.start >= best)
          return void 0;
        const length = w.end - w.start;
        const current = index.wordAt(best - 1);
        if (word === current)
          return { matched: matched[i], covered: covered[i], length };
        if (word === previousWord(current))
          return { matched: previousMatched[i], covered: previousCovered[i], length };
        for (let entry2 = history[i]; entry2; entry2 = entry2.earlier) {
          if (entry2.word === word)
            return { matched: entry2.matched, covered: entry2.covered, length };
        }
        return void 0;
      },
      endSupportHistory() {
        keepHistory = false;
        history = [];
      },
      // Steps replace the arrays rather than writing into them, so a saved state can share them.
      save: () => ({
        lo: lo2,
        cost,
        origin,
        edits,
        matches,
        consonantHits,
        previous,
        matched,
        covered,
        previousMatched,
        previousCovered,
        history,
        best,
        ayah,
        recent: [...recent]
      }),
      restore(state) {
        const s = state;
        ({ lo: lo2, cost, origin, edits, matches, consonantHits, previous, matched, covered, previousMatched, previousCovered, best, ayah } = s);
        history = keepHistory ? s.history : [];
        recent.splice(0, recent.length, ...s.recent);
      }
    };
  }

  // node_modules/@tilawa/core/dist/engine/reference.js
  var PHRASE_DIACRITIC_TO_V6 = {
    "\u064E": "a",
    "\u0650": "i",
    "\u064F": "u",
    "\u0627": "\u0101",
    "\u06E6": "\u012B",
    "\u06E5": "\u016B",
    "\u0672": "\u0621",
    "\u06FE": "\u0645",
    "\u06EA": "\u0101",
    "\u0640": "\u0101"
  };
  var SHORT_FOR_LONG = { "\u0101": "a", "\u012B": "i", "\u016B": "u" };
  function normalizePhonemesForReference(phonemes, index) {
    const isV62 = index.inventoryId.startsWith("tilawa-hafs-v6");
    if (!isV62 || [...phonemes].every((p) => index.tokens.has(p)))
      return phonemes;
    const out = [];
    for (const raw of phonemes) {
      const p = PHRASE_DIACRITIC_TO_V6[raw] ?? raw;
      if (!index.tokens.has(p))
        continue;
      if (SHORT_FOR_LONG[p] && out.at(-1) === SHORT_FOR_LONG[p])
        out.pop();
      if (out.at(-1) !== p)
        out.push(p);
    }
    return out.join("") || phonemes;
  }
  var GRAM_SIZE = 4;
  function plainOnset(connected, iso) {
    if (!connected || !iso || connected[0] !== iso[0])
      return void 0;
    const run = (s) => {
      let n = 1;
      while (s[n] === s[0])
        n++;
      return n;
    };
    const extra = run(connected) - run(iso);
    return extra > 0 ? connected.slice(extra) : void 0;
  }
  var EMPTY_STRINGS = Object.freeze([]);
  function dedupForms(connected, waqf, iso, wasl) {
    const wLen = waqf ? waqf.length : 0;
    const iLen = iso ? iso.length : 0;
    if (connected && !wasl && wLen <= 1 && iLen <= 1) {
      const w0 = wLen === 1 ? waqf[0] : "";
      const i0 = iLen === 1 ? iso[0] : "";
      if (!w0 || w0 === connected)
        return !i0 || i0 === connected ? [connected] : [connected, i0];
      return !i0 || i0 === connected || i0 === w0 ? [connected, w0] : [connected, w0, i0];
    }
    const out = [];
    if (connected)
      out.push(connected);
    if (waqf) {
      for (let i = 0; i < wLen; i++) {
        const s = waqf[i];
        if (s && out.indexOf(s) < 0)
          out.push(s);
      }
    }
    if (iso) {
      for (let i = 0; i < iLen; i++) {
        const s = iso[i];
        if (s && out.indexOf(s) < 0)
          out.push(s);
      }
    }
    if (wasl && out.indexOf(wasl) < 0)
      out.push(wasl);
    return out;
  }
  function loadReferenceIndex(asset) {
    if (isV6(asset))
      return loadV6(asset);
    const words = [];
    const wordForms = [];
    const isolatedWordForms = [];
    const wordText = [];
    const pParts = [];
    let offset = 0;
    for (let ai = 0; ai < asset.ayahs.length; ai++) {
      const ayah = asset.ayahs[ai];
      const base2 = offset;
      const w = ayah.w;
      const o = ayah.o;
      const p = ayah.p;
      const iso = ayah.iso;
      for (let i = 0; i < w.length; i++) {
        const start = o[i];
        const end = i + 1 < o.length ? o[i + 1] : p.length;
        words.push({ surah: ayah.s, ayah: ayah.a, word: i + 1, start: base2 + start, end: base2 + end });
        const connected = p.slice(start, end);
        const isoWord = iso[i];
        const onset = plainOnset(connected, isoWord);
        const forms = [];
        if (connected)
          forms.push(connected);
        if (isoWord && forms.indexOf(isoWord) < 0)
          forms.push(isoWord);
        if (onset && forms.indexOf(onset) < 0)
          forms.push(onset);
        wordForms.push(forms);
        isolatedWordForms.push(isoWord);
        wordText.push(w[i]);
      }
      pParts.push(p);
      offset += p.length;
    }
    return finish(asset.version, asset.inventory.id, asset.inventory.tokens, pParts.join(""), words, { wordForms, isolatedWordForms, wordText });
  }
  var isV6 = (a) => "capabilities" in a && a.inventory.id.startsWith("tilawa-hafs-v6");
  function loadV6(asset) {
    const words = [];
    const wordForms = [];
    const isolatedWordForms = [];
    const waqfForms = [];
    const waslForms = [];
    const waqfMadd = [];
    const wordText = [];
    const pParts = [];
    const hGem = [];
    const hNasal = [];
    const hMadd = [];
    const hQalq = [];
    const hTaf = [];
    let offset = 0;
    if (asset.dict && asset.packedAyahs) {
      if (!Array.isArray(asset.dict) || asset.dict.length === 0 || !Array.isArray(asset.packedAyahs) || asset.packedAyahs.length === 0) {
        throw new Error("Invalid ref-v6 asset: packed dict/packedAyahs must be non-empty arrays");
      }
      const dict = asset.dict;
      const packed = asset.packedAyahs;
      const zerosCache = [""];
      const zerosOf = (n) => {
        while (zerosCache.length <= n)
          zerosCache.push("0".repeat(zerosCache.length));
        return zerosCache[n];
      };
      for (let ai = 0; ai < packed.length; ai++) {
        const row = packed[ai];
        const surah = row[0];
        const ayahNum = row[1];
        const wIndices = row[2];
        const we = row[3] ?? "";
        const wLen = wIndices.length;
        for (let i = 0; i < wLen; i++) {
          const rec = dict[wIndices[i]];
          const wText = rec[0];
          const connected = rec[1];
          const n = connected.length;
          const z2 = zerosOf(n);
          const start = offset;
          offset += n;
          pParts.push(connected);
          hGem.push(rec[2] || z2);
          hNasal.push(rec[3] || z2);
          hMadd.push(rec[4] || z2);
          hQalq.push(rec[5] || z2);
          hTaf.push(rec[6] || z2);
          words.push({ surah, ayah: ayahNum, word: i + 1, start, end: offset });
          const last = i === wLen - 1;
          const wasl = last && we && we !== connected ? we : void 0;
          const wqEnc = rec[7];
          const isoEnc = rec[8];
          const wq = !wqEnc ? [connected] : wqEnc;
          const is2 = !isoEnc ? wq : isoEnc === 1 ? [connected] : isoEnc;
          wordForms.push(dedupForms(connected, wq, is2, wasl));
          isolatedWordForms.push(is2[0] ?? connected);
          waqfForms.push(wq);
          waslForms.push(wasl);
          waqfMadd.push(rec[9] ?? 0);
          wordText.push(wText);
        }
      }
    } else if (Array.isArray(asset.ayahs) && asset.ayahs.length > 0) {
      const ayahs = asset.ayahs;
      for (let ai = 0; ai < ayahs.length; ai++) {
        const ayah = ayahs[ai];
        const w = ayah.w;
        const o = ayah.o;
        const p = ayah.p;
        const aHolds = ayah.holds;
        const wLen = w.length;
        for (let i = 0; i < wLen; i++) {
          const oStart = o[i];
          const oEnd = i + 1 < o.length ? o[i + 1] : p.length;
          const connected = p.slice(oStart, oEnd);
          const start = offset;
          offset += connected.length;
          pParts.push(connected);
          hGem.push(aHolds.gem.slice(oStart, oEnd));
          hNasal.push(aHolds.nasal.slice(oStart, oEnd));
          hMadd.push(aHolds.madd.slice(oStart, oEnd));
          hQalq.push(aHolds.qalqalah_ctx.slice(oStart, oEnd));
          hTaf.push(aHolds.tafkheem_ctx.slice(oStart, oEnd));
          words.push({ surah: ayah.s, ayah: ayah.a, word: i + 1, start, end: offset });
          const last = i === wLen - 1;
          const wasl = last && ayah.we && ayah.we !== connected ? ayah.we : void 0;
          const wq = ayah.waqf[i];
          const is2 = ayah.iso[i];
          wordForms.push(dedupForms(connected, wq, is2, wasl));
          isolatedWordForms.push(is2?.[0] ?? connected);
          waqfForms.push(wq ?? EMPTY_STRINGS);
          waslForms.push(wasl);
          waqfMadd.push(ayah.wm?.[i] ?? 0);
          wordText.push(w[i]);
        }
      }
    } else {
      throw new Error("Invalid ref-v6 asset: missing both packed (dict/packedAyahs) and unpacked (ayahs) tables");
    }
    if (words.length === 0) {
      throw new Error("Invalid ref-v6 asset: reference contains zero words");
    }
    const holds = {
      gem: hGem.join(""),
      nasal: hNasal.join(""),
      madd: hMadd.join(""),
      qalqalah_ctx: hQalq.join(""),
      tafkheem_ctx: hTaf.join("")
    };
    return finish(asset.version, asset.inventory.id, asset.inventory.compact_tokens, pParts.join(""), words, {
      wordForms,
      isolatedWordForms,
      wordText,
      waqfForms,
      waslForms,
      waqfMadd,
      holds,
      capabilities: { ...asset.capabilities },
      baseFold: asset.inventory.base_fold ? { ...asset.inventory.base_fold } : void 0
    });
  }
  var loaderBuilt = /* @__PURE__ */ new WeakSet();
  function buildGramsMap(phonemes, gramSize) {
    const grams = /* @__PURE__ */ new Map();
    for (let i = 0; i + gramSize <= phonemes.length; i++) {
      const g = phonemes.slice(i, i + gramSize);
      const list = grams.get(g);
      if (list)
        list.push(i);
      else
        grams.set(g, [i]);
    }
    return grams;
  }
  function finish(version, inventoryId, tokens, phonemes, words, extra) {
    const starts = new Int32Array(words.length);
    for (let i = 0; i < words.length; i++)
      starts[i] = words[i].start;
    const wordAt = (offset) => {
      let lo2 = 0;
      let hi = starts.length - 1;
      while (lo2 < hi) {
        const mid = lo2 + hi + 1 >> 1;
        if (starts[mid] <= offset)
          lo2 = mid;
        else
          hi = mid - 1;
      }
      return lo2;
    };
    let gramsCache;
    const index = {
      version,
      inventoryId,
      tokens: new Set(tokens),
      phonemes,
      words,
      ...extra,
      gramSize: GRAM_SIZE,
      get grams() {
        return gramsCache ??= buildGramsMap(phonemes, GRAM_SIZE);
      },
      wordAt
    };
    loaderBuilt.add(index);
    return index;
  }
  var compactGramCache = /* @__PURE__ */ new WeakMap();
  function buildCompactGrams(phonemes) {
    const n = phonemes.length;
    if (n < 4)
      return null;
    const charToId = new Uint8Array(2048);
    const ids = new Uint8Array(n);
    let nextId = 1;
    for (let i = 0; i < n; i++) {
      const c = phonemes.charCodeAt(i);
      if (c >= 2048)
        return null;
      let id = charToId[c];
      if (id === 0) {
        if (nextId >= 64)
          return null;
        id = nextId++;
        charToId[c] = id;
      }
      ids[i] = id;
    }
    let cap = 64;
    const target = Math.min(1 << 17, n * 2);
    while (cap < target)
      cap <<= 1;
    let mask = cap - 1;
    let keys = new Int32Array(cap);
    let counts = new Int32Array(cap);
    let used = 0;
    let limit = cap * 2 / 3;
    let grew = false;
    const slotOf = new Int32Array(n);
    const grow = () => {
      grew = true;
      const oldKeys = keys;
      const oldCounts = counts;
      cap <<= 1;
      mask = cap - 1;
      limit = cap * 2 / 3;
      keys = new Int32Array(cap);
      counts = new Int32Array(cap);
      for (let s = 0; s < oldKeys.length; s++) {
        const k2 = oldKeys[s];
        if (k2 === 0)
          continue;
        let slot = Math.imul(k2, 2654435761) & mask;
        while (keys[slot] !== 0)
          slot = slot + 1 & mask;
        keys[slot] = k2;
        counts[slot] = oldCounts[s];
      }
    };
    let k = ids[0] << 12 | ids[1] << 6 | ids[2];
    for (let i = 3; i < n; i++) {
      k = k << 6 & 16777215 | ids[i];
      let slot = Math.imul(k, 2654435761) & mask;
      for (; ; ) {
        const cur = keys[slot];
        if (cur === k) {
          counts[slot]++;
          slotOf[i] = slot;
          break;
        }
        if (cur === 0) {
          keys[slot] = k;
          counts[slot] = 1;
          slotOf[i] = slot;
          if (++used >= limit)
            grow();
          break;
        }
        slot = slot + 1 & mask;
      }
    }
    const heads = new Int32Array(cap);
    const writePos = new Int32Array(cap);
    let total2 = 0;
    for (let s = 0; s < cap; s++) {
      if (keys[s] !== 0) {
        heads[s] = total2;
        writePos[s] = total2;
        total2 += counts[s];
      }
    }
    const offsets = new Int32Array(total2);
    if (!grew) {
      for (let i = 3; i < n; i++)
        offsets[writePos[slotOf[i]]++] = i - 3;
    } else {
      k = ids[0] << 12 | ids[1] << 6 | ids[2];
      for (let i = 3; i < n; i++) {
        k = k << 6 & 16777215 | ids[i];
        let slot = Math.imul(k, 2654435761) & mask;
        while (keys[slot] !== k)
          slot = slot + 1 & mask;
        offsets[writePos[slot]++] = i - 3;
      }
    }
    return { charToId, mask, keys, heads, counts, offsets };
  }
  function gramLookup(index) {
    if (!loaderBuilt.has(index) || index.gramSize !== 4)
      return (g) => index.grams.get(g);
    let table = compactGramCache.get(index);
    if (table === void 0) {
      table = buildCompactGrams(index.phonemes);
      compactGramCache.set(index, table);
    }
    if (!table)
      return (g) => index.grams.get(g);
    const { charToId, mask, keys, heads, counts, offsets } = table;
    return (gram) => {
      const c0 = gram.charCodeAt(0), c1 = gram.charCodeAt(1), c2 = gram.charCodeAt(2), c3 = gram.charCodeAt(3);
      if ((c0 | c1 | c2 | c3) >= 2048)
        return void 0;
      const i0 = charToId[c0], i1 = charToId[c1], i2 = charToId[c2], i3 = charToId[c3];
      if (i0 === 0 || i1 === 0 || i2 === 0 || i3 === 0)
        return void 0;
      const k = i0 << 18 | i1 << 12 | i2 << 6 | i3;
      let slot = Math.imul(k, 2654435761) & mask;
      for (; ; ) {
        const cur = keys[slot];
        if (cur === k) {
          const h = heads[slot];
          return offsets.subarray(h, h + counts[slot]);
        }
        if (cur === 0)
          return void 0;
        slot = slot + 1 & mask;
      }
    };
  }
  var wordStartCache = /* @__PURE__ */ new WeakMap();
  function wordStartFn(index) {
    let fn2 = wordStartCache.get(index);
    if (fn2)
      return fn2;
    const len = index.phonemes.length;
    let inBounds = true;
    for (let i = 0; i < index.words.length; i++) {
      const s = index.words[i].start;
      if (s < 0 || s > len) {
        inBounds = false;
        break;
      }
    }
    if (inBounds) {
      const mask = new Uint8Array(len + 1);
      for (let i = 0; i < index.words.length; i++)
        mask[index.words[i].start] = 1;
      fn2 = (offset) => offset >= 0 && offset <= len && mask[offset] === 1;
    } else {
      const set = new Set(index.words.map((w) => w.start));
      fn2 = (offset) => set.has(offset);
    }
    wordStartCache.set(index, fn2);
    return fn2;
  }
  var ayahLayoutCache = /* @__PURE__ */ new WeakMap();
  function ayahLayout(index) {
    let layout = ayahLayoutCache.get(index);
    if (layout)
      return layout;
    const words = index.words;
    const n = words.length;
    const ayahOf = new Int32Array(n);
    const first = [];
    const last = [];
    let prevSurah = -1;
    let prevAyah = -1;
    let idx = -1;
    for (let i = 0; i < n; i++) {
      const w = words[i];
      if (w.surah !== prevSurah || w.ayah !== prevAyah) {
        prevSurah = w.surah;
        prevAyah = w.ayah;
        idx++;
        first.push(i);
        last.push(i);
      } else {
        last[idx] = i;
      }
      ayahOf[i] = idx;
    }
    layout = { ayahOf, ayahFirst: Int32Array.from(first), ayahLast: Int32Array.from(last) };
    ayahLayoutCache.set(index, layout);
    return layout;
  }
  var fatihaCache = /* @__PURE__ */ new WeakMap();
  function fatihaMeta(index) {
    let meta = fatihaCache.get(index);
    if (meta)
      return meta;
    const words = index.words;
    let f1First = -1;
    let f1Last = -1;
    let ayah2Start = -1;
    let rabbiWord = -1;
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (w.surah === 1) {
        if (w.ayah === 1) {
          if (f1First < 0)
            f1First = i;
          f1Last = i;
        } else if (w.ayah === 2) {
          if (ayah2Start < 0)
            ayah2Start = w.start;
          if (w.word === 3 && rabbiWord < 0)
            rabbiWord = i;
        }
      } else if (f1First >= 0 && ayah2Start >= 0 && rabbiWord >= 0) {
        break;
      }
    }
    meta = {
      basmala: f1First >= 0 ? index.phonemes.slice(words[f1First].start, words[f1Last].end) : "",
      ayah1Start: f1First >= 0 ? words[f1First].start : -1,
      ayah2Start,
      rabbiWord
    };
    fatihaCache.set(index, meta);
    return meta;
  }

  // node_modules/@tilawa/core/dist/engine/parallel-phrases.js
  var PHRASE_SWITCH = 4;
  var PHRASE_PEAK = 0.1;
  var PHRASE = 4;
  var MARKS = new Set("aiu\u0101\u012B\u016B\xA7");
  function letterSkeleton(word) {
    const n = word.length;
    let out = "";
    let dirty = false;
    for (let i = 0; i < n; i++) {
      const c = word.charCodeAt(i);
      if (c === 1600 || c >= 1611 && c <= 1631 || c === 1648 || c >= 1750 && c <= 1773) {
        if (!dirty) {
          out = word.slice(0, i);
          dirty = true;
        }
        continue;
      }
      if (c === 1649 || c === 1571 || c === 1573 || c === 1570) {
        if (!dirty) {
          out = word.slice(0, i);
          dirty = true;
        }
        out += "\u0627";
        continue;
      }
      if (c === 1609) {
        if (!dirty) {
          out = word.slice(0, i);
          dirty = true;
        }
        out += "\u064A";
        continue;
      }
      if (dirty)
        out += word[i];
    }
    return dirty ? out : word;
  }
  var skelCache = /* @__PURE__ */ new WeakMap();
  function wordSkeletons(index) {
    let hit = skelCache.get(index);
    if (hit !== void 0)
      return hit;
    const text = index.wordText;
    if (!text || text.length !== index.words.length) {
      skelCache.set(index, null);
      return null;
    }
    const n = text.length;
    const skels = new Array(n);
    const ids = new Int32Array(n);
    const idBySkel = /* @__PURE__ */ new Map();
    const rawCache = /* @__PURE__ */ new Map();
    let nextId = 0;
    for (let i = 0; i < n; i++) {
      const raw = text[i] ?? "";
      let entry = rawCache.get(raw);
      if (entry === void 0) {
        const sk = letterSkeleton(raw);
        let id = idBySkel.get(sk);
        if (id === void 0) {
          id = nextId++;
          idBySkel.set(sk, id);
        }
        entry = { sk, id };
        rawCache.set(raw, entry);
      }
      skels[i] = entry.sk;
      ids[i] = entry.id;
    }
    hit = { skels, ids, uniqueCount: nextId, idBySkel };
    skelCache.set(index, hit);
    return hit;
  }
  function consonants(phonemes) {
    let out = "";
    for (let i = 0; i < phonemes.length; i++) {
      const ch = phonemes[i];
      if (!MARKS.has(ch))
        out += ch;
    }
    return out;
  }
  var cache = /* @__PURE__ */ new WeakMap();
  function parallelPaths(index) {
    let hit = cache.get(index);
    if (hit)
      return hit;
    const map = /* @__PURE__ */ new Map();
    const ws2 = wordSkeletons(index);
    if (!ws2) {
      cache.set(index, map);
      return map;
    }
    const { ids, uniqueCount } = ws2;
    const words = index.words;
    const phonemes = index.phonemes;
    const n = words.length;
    const stride = uniqueCount;
    const useIntKey = stride > 0 && 2 * stride * stride * stride < Number.MAX_SAFE_INTEGER;
    const stride2 = stride * stride;
    const groups = /* @__PURE__ */ new Map();
    const multiKeys = [];
    for (let i = 0; i + PHRASE <= n; i++) {
      const w0 = words[i];
      const w3 = words[i + 3];
      if (w0.surah !== w3.surah)
        continue;
      if (w0.start === w0.end || words[i + 1].start === words[i + 1].end || words[i + 2].start === words[i + 2].end || w3.start === w3.end)
        continue;
      const id0 = ids[i], id1 = ids[i + 1], id2 = ids[i + 2], id3 = ids[i + 3];
      const k1 = useIntKey ? 2 * (id0 + stride * id2 + stride2 * id3) : `1\0${id0}\0|\0${id2}\0${id3}`;
      const v1 = groups.get(k1);
      if (v1 === void 0)
        groups.set(k1, i);
      else if (typeof v1 === "number") {
        const arr = [v1, i];
        groups.set(k1, arr);
        multiKeys.push({ j: 1, starts: arr });
      } else
        v1.push(i);
      const k2 = useIntKey ? 1 + 2 * (id0 + stride * id1 + stride2 * id3) : `2\0${id0}\0${id1}\0|\0${id3}`;
      const v2 = groups.get(k2);
      if (v2 === void 0)
        groups.set(k2, i);
      else if (typeof v2 === "number") {
        const arr = [v2, i];
        groups.set(k2, arr);
        multiKeys.push({ j: 2, starts: arr });
      } else
        v2.push(i);
    }
    const wordPhone = (wi) => phonemes.slice(words[wi].start, words[wi].end);
    const seen = /* @__PURE__ */ new Set();
    multiKeys.sort((x, y) => x.starts[0] * 2 + x.j - (y.starts[0] * 2 + y.j));
    for (let g = 0; g < multiKeys.length; g++) {
      const { j, starts } = multiKeys[g];
      const by = /* @__PURE__ */ new Map();
      for (let si = 0; si < starts.length; si++) {
        const s = starts[si];
        const k = ids[s + j];
        const p = wordPhone(s + j);
        const set = by.get(k);
        if (set)
          set.add(p);
        else
          by.set(k, /* @__PURE__ */ new Set([p]));
      }
      if (by.size < 2)
        continue;
      for (let si = 0; si < starts.length; si++) {
        const s = starts[si];
        const ownPhone = wordPhone(s + j);
        const mine = consonants(ownPhone);
        const written = wordPhone(s) + wordPhone(s + 1) + wordPhone(s + 2) + wordPhone(s + 3);
        const prefix = j === 1 ? wordPhone(s) : wordPhone(s) + wordPhone(s + 1);
        const suffix = j === 1 ? wordPhone(s + 2) + wordPhone(s + 3) : wordPhone(s + 3);
        const ownId = ids[s + j];
        for (const [k, forms] of by) {
          if (k === ownId)
            continue;
          for (const altWord of forms) {
            if (consonants(altWord) === mine || altWord === ownPhone)
              continue;
            const id = `${s}\0${j}\0${altWord}`;
            if (seen.has(id))
              continue;
            seen.add(id);
            const alt = prefix + altWord + suffix;
            const path = { start: s, word: s + j, written, alt, altWord };
            const list = map.get(path.word);
            if (list)
              list.push(path);
            else
              map.set(path.word, [path]);
          }
        }
      }
    }
    cache.set(index, map);
    return map;
  }

  // node_modules/@tilawa/core/dist/engine/slot-spans.js
  var cache2 = /* @__PURE__ */ new WeakMap();
  function compat(ayahs, ids, i, j) {
    const a = ayahs[i];
    const b = ayahs[j];
    if (!a || !b || a.n !== b.n || a.n === 0)
      return null;
    const al = a.lo;
    const bl = b.lo;
    let diff = -1;
    for (let k = 0; k < a.n; k++) {
      if (ids[al + k] !== ids[bl + k]) {
        if (diff >= 0)
          return null;
        diff = k;
      }
    }
    return diff >= 0 ? [diff] : [];
  }
  function consecutive(ayahs, prev, next) {
    const a = ayahs[prev];
    const b = ayahs[next];
    return !!a && !!b && a.surah === b.surah && b.ayah === a.ayah + 1;
  }
  function spanId(span) {
    return `${span.starts.join(",")}:${span.length}`;
  }
  function longestSpanAt(spans, word) {
    let best = null;
    for (const span of spans) {
      if (!span.starts.some((st) => word >= st && word < st + span.length))
        continue;
      if (!best || span.length > best.length)
        best = span;
    }
    return best;
  }
  function slotSpans(index) {
    const hit = cache2.get(index);
    if (hit)
      return hit;
    const ws2 = wordSkeletons(index);
    if (!ws2) {
      cache2.set(index, []);
      return [];
    }
    const { ids } = ws2;
    const { ayahFirst, ayahLast } = ayahLayout(index);
    const words = index.words;
    const ayahs = new Array(ayahFirst.length);
    const lenCounts = /* @__PURE__ */ new Map();
    for (let i = 0; i < ayahFirst.length; i++) {
      const lo2 = ayahFirst[i];
      const n = ayahLast[i] - lo2 + 1;
      const w = words[lo2];
      ayahs[i] = { surah: w.surah, ayah: w.ayah, lo: lo2, n };
      lenCounts.set(n, (lenCounts.get(n) ?? 0) + 1);
    }
    const groups = /* @__PURE__ */ new Map();
    const addGroup = (key, idx) => {
      const list = groups.get(key);
      if (list)
        list.push(idx);
      else
        groups.set(key, [idx]);
    };
    for (let i = 0; i < ayahs.length; i++) {
      const a = ayahs[i];
      if ((lenCounts.get(a.n) ?? 0) < 2)
        continue;
      if (a.n === 1) {
        addGroup("1", i);
        continue;
      }
      const mid = a.n >> 1;
      let left = `${a.n}L`;
      for (let k = 0; k < mid; k++)
        left += `,${ids[a.lo + k]}`;
      addGroup(left, i);
      let right = `${a.n}R`;
      for (let k = mid; k < a.n; k++)
        right += `,${ids[a.lo + k]}`;
      addGroup(right, i);
    }
    const runs = /* @__PURE__ */ new Map();
    const N2 = ayahs.length;
    let maxN = 1;
    for (let i = 0; i < N2; i++)
      if (ayahs[i].n > maxN)
        maxN = ayahs[i].n;
    const firstMember = /* @__PURE__ */ new Map();
    for (const idxs of groups.values()) {
      if (idxs.length < 2)
        continue;
      for (let a = 0; a < idxs.length; a++) {
        for (let b = a + 1; b < idxs.length; b++) {
          const diff = compat(ayahs, ids, idxs[a], idxs[b]);
          if (!diff || diff.length !== 1)
            continue;
          let i = idxs[a];
          let j = idxs[b];
          while (i > 0 && j > 0 && consecutive(ayahs, i - 1, i) && consecutive(ayahs, j - 1, j) && compat(ayahs, ids, i - 1, j - 1)) {
            i--;
            j--;
          }
          const slots = [];
          let wordsN = 0;
          let ii = i;
          let jj = j;
          let ayahsN = 0;
          while (ii < ayahs.length && jj < ayahs.length) {
            if (ayahsN && (!consecutive(ayahs, ii - 1, ii) || !consecutive(ayahs, jj - 1, jj)))
              break;
            const d = compat(ayahs, ids, ii, jj);
            if (!d)
              break;
            for (let k = 0; k < d.length; k++)
              slots.push(wordsN + d[k]);
            wordsN += ayahs[ii].n;
            ayahsN++;
            ii++;
            jj++;
          }
          if (wordsN < 4 || !slots.length)
            continue;
          const starts = ayahs[i].lo < ayahs[j].lo ? [ayahs[i].lo, ayahs[j].lo] : [ayahs[j].lo, ayahs[i].lo];
          const span = { starts, length: wordsN, slots };
          const p = idxs[a];
          const d0 = diff[0];
          let first = firstMember.get(p * maxN + d0);
          if (first === void 0) {
            first = p;
            for (let c = 0; c < a; c++) {
              const dc = compat(ayahs, ids, idxs[c], p);
              if (dc && (dc.length === 0 || dc[0] === d0)) {
                first = idxs[c];
                break;
              }
            }
            firstMember.set(p * maxN + d0, first);
          }
          const rank = ((first * maxN + d0) * N2 + p) * N2 + idxs[b];
          const id = spanId(span);
          const had = runs.get(id);
          runs.set(id, { span, rank: had && had.rank < rank ? had.rank : rank });
        }
      }
    }
    const out = [...runs.values()].sort((x, y) => x.rank - y.rank).map((r) => r.span);
    cache2.set(index, out);
    return out;
  }
  function wordSubstringCost(word, heard, tail = false) {
    if (!word || !heard)
      return null;
    const n = word.length;
    const m = heard.length;
    let best = Infinity;
    let phones = 0;
    let end = 0;
    for (let s = 0; s < m; s++) {
      const len = m - s;
      let prev = new Float64Array(len + 1).fill(Infinity);
      prev[0] = 0;
      for (let i = 1; i <= n; i++) {
        const cur = new Float64Array(len + 1).fill(Infinity);
        cur[0] = prev[0] + deletionCost(word, i - 1);
        for (let j = 1; j <= len; j++) {
          const h = heard[s + j - 1];
          const sub = prev[j - 1] + subCost(word[i - 1], h);
          const del = prev[j] + deletionCost(word, i - 1);
          const ins = cur[j - 1] + insertionCost(word, i, h, n);
          cur[j] = Math.min(sub, del, ins);
        }
        prev = cur;
      }
      for (let j = 1; j <= len; j++) {
        if ((!tail || s + j >= m - 2) && prev[j] < best) {
          best = prev[j];
          phones = j;
          end = s + j;
        }
      }
    }
    if (!Number.isFinite(best))
      return null;
    return { edits: best / UNIT, phones, end };
  }
  function continuationSupport(word, heard) {
    const width = heard.length + 1;
    const cost = new Float64Array((word.length + 1) * width).fill(Infinity);
    cost[0] = 0;
    for (let i2 = 1; i2 <= word.length; i2++) {
      const row = i2 * width;
      cost[row] = cost[row - width] + deletionCost(word, i2 - 1);
      for (let j2 = 1; j2 < width; j2++) {
        const h = heard[j2 - 1];
        cost[row + j2] = Math.min(cost[row - width + j2 - 1] + subCost(word[i2 - 1], h), cost[row - width + j2] + deletionCost(word, i2 - 1), cost[row + j2 - 1] + insertionCost(word, i2, h, word.length));
      }
    }
    let matched = 0;
    let covered = 0;
    let i = word.length;
    let j = heard.length;
    while (i > 0 && j > 0) {
      const at = i * width + j;
      if (cost[at] === cost[at - width - 1] + subCost(word[i - 1], heard[j - 1])) {
        if (word[i - 1] === heard[j - 1])
          matched++;
        covered++;
        i--;
        j--;
      } else if (cost[at] === cost[at - width] + deletionCost(word, i - 1)) {
        i--;
      } else {
        j--;
      }
    }
    return { matched, covered, length: word.length };
  }
  function continuationDecision(heard, candidates, current, margin, maxCost) {
    if (heard.length < 4 || candidates.length < 2)
      return null;
    const scored = [];
    for (const c of candidates) {
      if (!c.phonemes)
        return null;
      const fit = wordSubstringCost(c.phonemes, heard, true);
      if (!fit)
        return null;
      scored.push({ id: c.id, edits: fit.edits, phones: fit.phones, per: fit.edits / c.phonemes.length, end: fit.end, word: c.phonemes });
    }
    const cur = scored.find((s) => s.id === current);
    if (!cur)
      return null;
    const beats = (a, b) => a.edits + margin(Math.max(1, a.phones)) <= b.edits;
    if (cur.per <= maxCost && scored.every((s) => s.id === current || !beats(s, cur))) {
      return { id: current, edits: cur.edits, phones: cur.phones };
    }
    const winners = scored.filter((s) => s.id !== current && s.per <= maxCost && beats(s, cur) && scored.every((o) => o.id === s.id || beats(s, o)));
    if (cur.per > maxCost && winners.length === 1) {
      const { id, edits, phones, end, word } = winners[0];
      return { id, edits, phones, support: continuationSupport(word, heard.slice(end - phones, end)) };
    }
    return null;
  }

  // node_modules/@tilawa/core/dist/engine/hypotheses.js
  var Hypotheses = class {
    list = [];
    k;
    resolveAfter;
    minLeadShare;
    dropAfter;
    constructor(o = {}) {
      this.k = o.k ?? 3;
      this.resolveAfter = o.resolveAfter ?? 2;
      this.minLeadShare = o.minLeadShare ?? 0.5;
      this.dropAfter = o.dropAfter ?? 2;
    }
    get retained() {
      return this.list;
    }
    reset() {
      this.list = [];
    }
    /**
     * One assessment: `pool` ranked best (lowest score) first, distinct locations. Returns whether the leader resolved
     * the ambiguity given the commit margin `required`.
     */
    update(pool, required) {
      const top = pool.slice(0, this.k);
      const seen = /* @__PURE__ */ new Set();
      for (const c of top) {
        const h = this.list.find((x) => !seen.has(x) && x.firstWord <= c.lastWord && c.firstWord <= x.lastWord);
        if (h) {
          h.extended = c.lastWord > h.lastWord;
          h.firstWord = c.firstWord;
          h.lastWord = c.lastWord;
          h.score = c.score;
          h.missed = 0;
          seen.add(h);
        } else {
          const n = { ...c, led: 0, leads: [], missed: 0, extended: true };
          this.list.push(n);
          seen.add(n);
        }
      }
      for (const h of this.list)
        if (!seen.has(h))
          h.missed++, h.extended = false;
      this.list = this.list.filter((h) => h.missed < this.dropAfter).sort((a, b) => Number(a.missed > 0) - Number(b.missed > 0) || a.score - b.score).slice(0, this.k);
      const [leader, runner] = this.list;
      if (!leader || leader.missed)
        return { resolved: false };
      const lead = runner && !runner.missed ? runner.score - leader.score : Infinity;
      for (const h of this.list)
        if (h !== leader)
          h.led = 0, h.leads = [];
      if (lead > 0) {
        leader.led++;
        leader.leads.push(lead);
      } else
        leader.led = 0, leader.leads = [];
      const steady = leader.leads.every((v, i) => i === 0 || v >= leader.leads[i - 1]);
      const resolved = !!runner && leader.led >= this.resolveAfter && steady && lead >= this.minLeadShare * required && leader.extended && !runner.extended;
      return { resolved };
    }
  };

  // node_modules/@tilawa/core/dist/engine/tracker.js
  var MAX_BASMALA_PER = 0.25;
  var MAX_PRIOR_BONUS = UNIT / 2;
  var NATS_PER_EDIT = 3;
  var MIN_LISTED = 0.5;
  var MAX_HISTORY = 96;
  var WEAK_COST = 0.3;
  var LOOKBACK = 6;
  var WINDOW = 48;
  var LOST_AFTER = 24;
  var NEAR_AYAHS = 2;
  var LEAD_AYAHS = NEAR_AYAHS;
  var WEAK_LAG = 8;
  var CONFIRM = 3;
  var CONFIRM_COST = 0.34;
  var DECLARED_MIN = 5;
  var FIT_REACH = 2 * WINDOW;
  var DISTINCT = UNIT / 2;
  var HELD2 = -2;
  var openingsByText = /* @__PURE__ */ new WeakMap();
  function ayahOpenings(index) {
    let sorted = openingsByText.get(index);
    if (sorted)
      return sorted;
    const openings = [];
    let last = null;
    for (const w of index.words) {
      if (w.end <= w.start || last && last.surah === w.surah && last.ayah === w.ayah)
        continue;
      last = w;
      openings.push({ offset: w.start, text: index.phonemes.slice(w.start, w.start + FIT_REACH) });
    }
    openings.sort((a, b) => a.text < b.text ? -1 : a.text > b.text ? 1 : a.offset - b.offset);
    openingsByText.set(index, sorted = Int32Array.from(openings, (o) => o.offset));
    return sorted;
  }
  var ADVANCE_MATCHES = 2;
  var CONFIRM_CONSONANTS = ADVANCE_MATCHES;
  var RIVAL_MATCHES = 2 * CONFIRM_CONSONANTS;
  var BREATH_CONFIDENCE = 0.6;
  var FATIHA_BONUS = 2 * UNIT;
  var PHRASE_MAX_COST = 0.3;
  var PHRASE_LOCAL_COST = 0.25;
  var HEARD = 64;
  var PHRASE_PREFIX = 12;
  var RESTART_PREFIX = 6;
  var MIN_REPEAT = 8;
  var MAX_REPEAT = 40;
  var REPEAT_MAX_COST = 0.15;
  var ayahCompare = (a, b) => a.surah - b.surah || a.ayah - b.ayah;
  var refOrder = (a, b) => ayahCompare(a, b) || a.word - b.word;
  var MISFIT_MAX_COST = 0.35;
  var COMMIT_MIN_SEPARATION = 1;
  var COMMIT_SEPARATION_SCALE = 30;
  function commitMargin(n, minSeparation = COMMIT_MIN_SEPARATION, separationScale = COMMIT_SEPARATION_SCALE) {
    return Math.max(minSeparation, separationScale / Math.max(1, n));
  }
  function anchorFitCost(reference, heard) {
    return anchorFit(reference, heard)?.cost ?? null;
  }
  function anchorFit(reference, heard) {
    if (!reference || !heard)
      return null;
    return alignSubstring(reference, 0, reference.length, heard, (offset) => offset === 0, { strictStart: true });
  }
  function issueDropFit(written, edited, heard, maxCost = MISFIT_MAX_COST, minSeparation = COMMIT_MIN_SEPARATION, separationScale = COMMIT_SEPARATION_SCALE) {
    const uneditedCost = anchorFitCost(written, heard);
    const editedCost = anchorFitCost(edited, heard);
    if (uneditedCost === null || editedCost === null)
      return null;
    const n = heard.length;
    const gain = (uneditedCost - editedCost) / UNIT;
    const margin = commitMargin(n, minSeparation, separationScale);
    const unedited = uneditedCost / UNIT / n;
    const editedPer = editedCost / UNIT / n;
    return { n, unedited, edited: editedPer, gain, margin, explains: gain >= margin && editedPer < maxCost };
  }
  function insertionDropFit(reference, heard, kept, maxCost = MISFIT_MAX_COST, minSeparation = COMMIT_MIN_SEPARATION, separationScale = COMMIT_SEPARATION_SCALE) {
    if (!reference || !heard || !kept)
      return null;
    const uneditedCost = anchorFitCost(reference, heard);
    const editedCost = anchorFitCost(reference, kept);
    if (uneditedCost === null || editedCost === null)
      return null;
    const n = heard.length;
    const gain = (uneditedCost - editedCost) / UNIT;
    const margin = commitMargin(n, minSeparation, separationScale);
    const unedited = uneditedCost / UNIT / n;
    const editedPer = editedCost / UNIT / n;
    return { n, unedited, edited: editedPer, gain, margin, explains: gain >= margin && editedPer < maxCost };
  }
  function relocationSupport(anchorWords, heard, minSeparation = COMMIT_MIN_SEPARATION, separationScale = COMMIT_SEPARATION_SCALE) {
    const words = heard.filter((h) => h.heard.length > 0 && h.destination.length > 0);
    if (!words.length || !anchorWords.length)
      return null;
    let best = null;
    for (let ins = 0; ins < words.length; ins++) {
      let ai = 0;
      let total2 = 0;
      let count = 0;
      let placed = true;
      for (let i = 0; i < words.length; i++) {
        const h = words[i];
        const dest = anchorFitCost(h.destination, h.heard);
        let hyp = null;
        if (i === ins) {
          let c = 0;
          for (const ch of h.heard)
            c += insertionCost("", 0, ch);
          hyp = c;
        } else if (ai < anchorWords.length) {
          hyp = anchorFitCost(anchorWords[ai], h.heard);
          ai++;
        }
        if (dest === null || hyp === null) {
          placed = false;
          break;
        }
        const gain = (hyp - dest) / UNIT;
        const margin = commitMargin(h.heard.length, minSeparation, separationScale);
        if (gain >= margin || dest === 0 && gain >= minSeparation)
          count++;
        total2 += hyp;
      }
      if (placed && (!best || total2 < best.total))
        best = { count, total: total2 };
    }
    return best;
  }
  function trackerInput(evidence) {
    return { ...evidence, posteriors: void 0 };
  }
  var TRACKER_ACQUIRE_MS = 1e3;
  function createTracker(index, options = {}) {
    const maxGramOccurrences = options.maxGramOccurrences ?? 5e3;
    const maxCandidates = options.maxCandidates ?? 64;
    const maxPer = options.maxPer ?? 0.35;
    const maxCost = options.maxCost ?? MISFIT_MAX_COST;
    const minPhonemes = options.minPhonemes ?? 10;
    const minWords = options.minWords ?? 2;
    const minSeparation = options.minSeparation ?? COMMIT_MIN_SEPARATION;
    const separationScale = options.separationScale ?? COMMIT_SEPARATION_SCALE;
    const minLockConfidence = options.minLockConfidence ?? 0.08;
    const prior = options.prior;
    const priorRange = options.priorRange;
    const jumpPhonemes = options.jumpPhonemes ?? 8;
    const memorization = options.mode === "memorization";
    const wordAt = (r) => index.words.findIndex((w) => w.surah === r.surah && w.ayah === r.ayah && w.word === r.word);
    const passage = options.passage && { from: wordAt(options.passage.from), to: wordAt(options.passage.to) };
    const refine = options.refinements ?? {};
    const declaredStart = memorization && refine.declaredStart !== false;
    const declaredLeadIn = declaredStart && refine.declaredLeadIn !== false;
    const declaredMove = declaredStart && refine.declaredMove !== false;
    const noLostBeforeLock = memorization && refine.noLostBeforeLock !== false;
    const consonantConfirm = refine.consonantConfirm !== false;
    const rivalHold = refine.rivalHold !== false;
    const passageWindow = memorization && refine.passageWindow !== false;
    const restartNoEntry = refine.restartNoEntry !== false;
    const bounds = passageWindow && passage && passage.from >= 0 && passage.to >= passage.from ? { from: passage.from, to: passage.to, phonemes: { from: index.words[passage.from].start, to: index.words[passage.to].end } } : null;
    const boundedAt = (offset) => !!bounds && offset >= bounds.phonemes.from && offset <= bounds.phonemes.to;
    const isWordStart = wordStartFn(index);
    const { basmala, ayah1Start: fatihaAyah1, ayah2Start: fatihaAyah2, rabbiWord: fatihaRabbi } = fatihaMeta(index);
    let getGrams = null;
    let observed = "";
    let observedConf = [];
    const observedFrames = [];
    const tokenIds = new Map([...index.tokens].map((t, i) => [t, i + 1]));
    const supportsHyps = Boolean(index.capabilities?.competingHypotheses);
    const hyps = options.hypotheses === false || !options.hypotheses && !supportsHyps ? null : new Hypotheses(typeof options.hypotheses === "object" ? options.hypotheses : {});
    let posteriors = null;
    let decodedOnly = false;
    let withPosteriors = false;
    let frameMs = null;
    let lastFrame = 0;
    let audioFrame;
    let speechFrame = 0;
    let previousPhoneEnd = -1;
    let last = null;
    let local = null;
    let lockedOn = null;
    let lockEvent = null;
    let emittedSinceLock = false;
    let weak = false;
    let pending = null;
    let reacquiring = false;
    let holding2 = null;
    let everLocked = false;
    let twin = null;
    let excursion = null;
    let arm = false;
    const twinSettled = /* @__PURE__ */ new Set();
    const allSpans = slotSpans(index);
    let heardEnd = -1;
    let breath = false;
    const isPause = (end, start) => frameMs !== null && frameMs > 0 && start - end - 1 >= minGapFrames(frameMs);
    let runWord = -1;
    let weakEntry = false;
    let wordHeard = { word: -1, heard: "" };
    let raw = "";
    let rawConf = [];
    let onsetCut = 0;
    let frozen = null;
    let steady = null;
    const expectedHistory = [];
    const stepCosts = [];
    const phraseList = options.phrases ? [
      ...options.phrases.phrases.map((phrase) => ({ ...phrase, p: normalizePhonemesForReference(phrase.p, index) })),
      // A declared al-Fatiha from 1:1 starts with the basmala as its own first ayah, not a phrase to skip.
      ...passage && passage.from === 0 ? [] : [{ name: "basmala", text: "", p: basmala }]
    ] : [];
    let heard = "";
    let heardCost = [];
    let heardState = [];
    let phraseCut = 0;
    let surahStart = false;
    let basmalaHeard = false;
    let fatihaNext = false;
    let afterBasmala = null;
    let takbirHeard = false;
    let afterPhrase = false;
    let pushes = 0;
    const validate = (e) => {
      if (e.inventory !== index.inventoryId) {
        throw new EvidenceError(`Evidence inventory "${e.inventory}" does not match index inventory "${index.inventoryId}"`);
      }
      if (frameMs !== null && e.frameMs !== frameMs) {
        throw new EvidenceError(`Frame stride changed from ${frameMs} ms to ${e.frameMs} ms within a session`);
      }
      for (const ph of e.phonemes) {
        if (!index.tokens.has(ph.p))
          throw new EvidenceError(`Phoneme "${ph.p}" is not in inventory "${index.inventoryId}"`);
      }
      if (e.posteriors ? decodedOnly : withPosteriors)
        throw new EvidenceError("Every chunk in a session must carry posteriors, or none");
      const p = e.posteriors;
      if (!p)
        return;
      if (p.ids.length !== p.nFrames * p.k || p.probs.length !== p.nFrames * p.k) {
        throw new EvidenceError(`Posterior rows hold ${p.ids.length} ids and ${p.probs.length} probs, expected nFrames x k = ${p.nFrames * p.k}`);
      }
      let listed = 0;
      for (const ph of e.phonemes) {
        if (ph.start < p.startFrame || ph.end >= p.startFrame + p.nFrames) {
          throw new EvidenceError(`Phoneme frames ${ph.start}..${ph.end} fall outside posterior frames ${p.startFrame}..${p.startFrame + p.nFrames - 1}; check the frame stride`);
        }
        const id = tokenIds.get(ph.p);
        let found = false;
        for (let f = ph.start; f <= ph.end && !found; f++) {
          for (let c = 0; c < p.k; c++)
            if (p.ids[(f - p.startFrame) * p.k + c] === id)
              found = true;
        }
        if (found)
          listed++;
      }
      if (e.phonemes.length && listed < MIN_LISTED * e.phonemes.length) {
        throw new EvidenceError(`Only ${listed} of ${e.phonemes.length} decoded phonemes appear in their frames' top-k; posterior ids don't follow the inventory order`);
      }
    };
    const exactScan = (query) => {
      const found = [];
      for (let at = index.phonemes.indexOf(query); at !== -1 && found.length < maxCandidates; at = index.phonemes.indexOf(query, at + 1)) {
        const path = [...query].map((p, k) => ({ op: "match", ref: p, refAt: k, obsAt: k }));
        found.push({ offset: at, length: query.length, cost: 0, per: 0, votes: 0, path });
      }
      return found;
    };
    const fuzzyMatches = (query, queryConf) => {
      if (query.length < index.gramSize)
        return exactScan(query);
      const lookup = getGrams ??= gramLookup(index);
      const votes = /* @__PURE__ */ new Map();
      for (let q2 = 0; q2 + index.gramSize <= query.length; q2++) {
        const hits = lookup(query.slice(q2, q2 + index.gramSize));
        if (!hits || hits.length > maxGramOccurrences)
          continue;
        for (let h = 0; h < hits.length; h++) {
          const diagonal = Math.max(0, hits[h] - q2);
          votes.set(diagonal, (votes.get(diagonal) ?? 0) + 1);
        }
      }
      if (votes.size === 0)
        return exactScan(query);
      const slack = Math.max(4, Math.ceil(query.length * 0.25));
      const diagonals = [...votes.keys()].sort((a, b) => a - b);
      const prefix = [0];
      for (const d of diagonals)
        prefix.push(prefix.at(-1) + votes.get(d));
      const firstAtLeast = (x) => {
        let a = 0;
        let b = diagonals.length;
        while (a < b) {
          const mid = a + b >> 1;
          if (diagonals[mid] < x)
            a = mid + 1;
          else
            b = mid;
        }
        return a;
      };
      const windowed = diagonals.map((d, k) => {
        const a = firstAtLeast(d - slack);
        const b = firstAtLeast(d + slack + 1);
        return { k, lo: diagonals[a], hi: diagonals[b - 1], votes: prefix[b] - prefix[a] };
      });
      windowed.sort((x, y) => y.votes - x.votes || diagonals[x.k] - diagonals[y.k]);
      const bins = [];
      for (const c of windowed) {
        if (bins.length >= maxCandidates)
          break;
        const centre = diagonals[c.k];
        if (bins.some((b) => Math.abs(b.centre - centre) <= slack))
          continue;
        bins.push({ lo: c.lo, hi: c.hi, votes: c.votes, centre });
      }
      const byStart = /* @__PURE__ */ new Map();
      for (const bin of bins) {
        const lo2 = Math.max(0, bin.lo - slack);
        const hi = Math.min(index.phonemes.length, bin.hi + query.length + slack);
        const a = alignSubstring(index.phonemes, lo2, hi, query, isWordStart, { conf: queryConf });
        if (!a || a.per > maxPer)
          continue;
        const prev = byStart.get(a.start);
        if (prev && prev.cost <= a.cost)
          continue;
        byStart.set(a.start, { offset: a.start, length: a.end - a.start, cost: a.cost, per: a.per, votes: bin.votes, path: a.path });
      }
      return [...byStart.values()].sort((a, b) => a.cost - b.cost || a.offset - b.offset);
    };
    const locate = () => {
      const plain = fuzzyMatches(observed, observedConf);
      const prefix = alignSubstring(observed, 0, observed.length, basmala, (o) => o === 0, { strictStart: true });
      if (!prefix || prefix.per > MAX_BASMALA_PER || observed.length - prefix.end < index.gramSize)
        return plain;
      const k = prefix.end;
      const after = fuzzyMatches(observed.slice(k), observedConf.slice(k)).filter((m) => m.offset !== fatihaAyah2).map((m) => ({
        ...m,
        cost: m.cost + prefix.cost,
        basmala: true,
        prefixEnd: k,
        prefixCost: prefix.cost,
        path: m.path.map((o) => o.op === "del" ? o : { ...o, obsAt: o.obsAt + k })
      }));
      const byStart = /* @__PURE__ */ new Map();
      for (const m of [...plain, ...after])
        if (!byStart.has(m.offset) || byStart.get(m.offset).cost > m.cost)
          byStart.set(m.offset, m);
      return [...byStart.values()].sort((a, b) => a.cost - b.cost || a.offset - b.offset);
    };
    const toIds = (tokens) => collapseHeld(tokens).map((t) => tokenIds.get(t));
    const posteriorCost = (frames, m, self2) => {
      const from = observedFrames[0].start;
      const to2 = observedFrames.at(-1).end + 1;
      const labels = [];
      const prefixEnd = m.basmala ? m.prefixEnd : 0;
      for (let j = 0; j < prefixEnd; j++)
        labels.push(observed[j]);
      let edits = (m.basmala ? m.prefixCost : 0) + (isWordStart(m.offset) ? 0 : MID_WORD_START);
      const token = (o) => !o ? void 0 : o.op === "ins" ? o.obs : o.ref;
      m.path.forEach((o, i) => {
        if (o.op === "ins") {
          const lengthens = isHeld(o.obs) && (labels.at(-1) === o.obs || token(m.path[i + 1]) === o.obs);
          if (!lengthens)
            edits += UNIT * observedConf[o.obsAt];
          labels.push(o.obs);
        } else
          labels.push(o.ref);
      });
      const nll = frames.nll(toIds(labels), from, to2);
      if (!Number.isFinite(nll) || !Number.isFinite(self2))
        return m.cost;
      return Math.max(0, edits + (nll - self2) * UNIT / NATS_PER_EDIT);
    };
    const ref = (i) => {
      const w = index.words[i];
      return { surah: w.surah, ayah: w.ayah, word: w.word };
    };
    const normCost = (m) => m.cost / UNIT / observed.length;
    const fitCost = (m) => Math.min(m.cost, m.decodedCost ?? m.cost) / UNIT / observed.length;
    const firstWord = (m) => index.wordAt(m.offset);
    const lastWord = (m) => index.wordAt(m.offset + Math.max(0, m.length - 1));
    const supportFromPath = (path, offset, wi) => {
      const w = index.words[wi];
      if (!w || w.end <= w.start)
        return void 0;
      let matched = 0;
      let covered = 0;
      for (const op of path) {
        if (op.op !== "match" && op.op !== "sub")
          continue;
        const r = offset + op.refAt;
        if (r < w.start || r >= w.end)
          continue;
        covered++;
        if (op.op === "match")
          matched++;
      }
      return { matched, covered, length: w.end - w.start };
    };
    const matchSupport = (m, wi) => supportFromPath(m.path, m.offset, wi);
    const withSupport = (candidate, support) => support ? { ...candidate, support } : candidate;
    const toCandidate = (m, confidence) => {
      const end = ref(lockWord(m, observedAt));
      return { word: end, span: { start: ref(firstWord(m)), end }, confidence, cost: normCost(m), per: m.per, ...m.basmala ? { prefix: "basmala" } : {} };
    };
    const priorBonus = (m) => {
      const first = index.words[firstWord(m)];
      const opening2 = first.word === 1 && (first.ayah === 1 || first.surah === 1 && first.ayah === 2);
      const nextSurah = afterBasmala && opening2 && first.ayah === 1 && first.surah === afterBasmala.from.surah + 1 ? MAX_PRIOR_BONUS : 0;
      const openingBonus = (surahStart && opening2 ? MAX_PRIOR_BONUS : 0) + nextSurah;
      if (fatihaNext && first.surah === 1 && first.word === 1 && first.ayah <= 2 && lastWord(m) >= fatihaRabbi)
        return FATIHA_BONUS;
      let bonus = openingBonus;
      if (priorRange) {
        const inside = priorRange.ranges.some(({ from, to: to2 }) => {
          for (let i = firstWord(m); i <= lastWord(m); i++) {
            const w = index.words[i];
            if (ayahCompare(w, from) >= 0 && ayahCompare(w, to2) <= 0)
              return true;
          }
          return false;
        });
        if (inside)
          bonus = Math.max(bonus, MAX_PRIOR_BONUS * Math.min(1, Math.max(0, priorRange.weight)));
      }
      if (!prior)
        return bonus;
      let best = 0;
      for (let i = firstWord(m); i <= lastWord(m); i++) {
        const w = index.words[i];
        if (w.surah !== prior.surah)
          continue;
        const d = Math.abs(w.ayah - prior.ayah);
        best = Math.max(best, d === 0 ? 1 : d === 1 ? 0.5 : 0);
      }
      return Math.max(bonus, best * MAX_PRIOR_BONUS * Math.min(1, Math.max(0, prior.weight)));
    };
    const sameLocation = (a, b) => a.offset <= b.offset + b.length && b.offset <= a.offset + a.length;
    const ayahOrigin = (offset) => {
      let i = index.wordAt(Math.max(0, Math.min(offset, index.phonemes.length - 1)));
      const w = index.words[i];
      while (i > 0) {
        const prev = index.words[i - 1];
        if (prev.surah !== w.surah || prev.ayah !== w.ayah)
          break;
        i--;
      }
      return index.words[i].start;
    };
    const previousAyahOrigin = (origin) => {
      const i = index.wordAt(origin);
      if (i <= 0)
        return -1;
      return ayahOrigin(index.words[i - 1].start);
    };
    const onsetSpeech = () => {
      const cut = leadingPhrases(raw.slice(onsetCut), phraseList);
      return { text: raw.slice(onsetCut + cut), conf: rawConf.slice(onsetCut + cut) };
    };
    const phraseLeads = /* @__PURE__ */ new Map();
    const leadEnd = (phrase, rest, hi) => {
      const key = `${phrase}\0${rest.slice(0, hi)}`;
      const known = phraseLeads.get(key);
      if (known !== void 0)
        return known;
      const n = phrase.length;
      const a = alignSubstring(rest, 0, hi, phrase, () => true);
      const end = !a || a.start !== 0 || a.cost / UNIT / n > PHRASE_MAX_COST || a.path.filter((o) => o.op === "match" && o.obsAt >= n - 2).length < 2 ? 0 : a.end;
      if (phraseLeads.size >= 4096)
        phraseLeads.clear();
      phraseLeads.set(key, end);
      return end;
    };
    const leadingPhrases = (text, list) => {
      let total2 = 0;
      for (let guard = 0; guard < 6 && total2 < text.length; guard++) {
        const rest = text.slice(total2);
        let cut = 0;
        for (const phrase of list) {
          const n = phrase.p.length;
          if (n < 2 || rest.length < 2)
            continue;
          const end = leadEnd(phrase.p, rest, Math.min(rest.length, Math.ceil(n * 1.6) + 4));
          if (end > cut)
            cut = end;
        }
        if (!cut)
          break;
        total2 += cut;
      }
      return total2;
    };
    const contiguousRunCost = (m, speech, conf) => {
      const refEnd = Math.min(index.phonemes.length, m.offset + Math.max(m.length, 0));
      if (refEnd <= 0 || !speech)
        return Infinity;
      let lo2 = ayahOrigin(Math.min(m.offset, refEnd - 1));
      for (let guard = 0; refEnd - lo2 < speech.length && guard < 30; guard++) {
        const prev = previousAyahOrigin(lo2);
        if (prev < 0 || prev >= lo2)
          break;
        lo2 = prev;
      }
      const a = alignSubstring(index.phonemes, lo2, refEnd, speech, isWordStart, {
        strictStart: true,
        ...conf.length === speech.length ? { conf } : {}
      });
      return a ? a.cost : Infinity;
    };
    const assess = () => {
      const frames = posteriors;
      const self2 = frames ? frames.nll(toIds([...observed]), observedFrames[0].start, observedFrames.at(-1).end + 1) : 0;
      const matches = frames ? locate().map((m) => ({ ...m, cost: posteriorCost(frames, m, self2), decodedCost: m.cost })) : locate();
      const scored = matches.map((m) => ({ m, score: m.cost - priorBonus(m) })).sort((a, b) => a.score - b.score || a.m.offset - b.m.offset);
      const distinct = [];
      for (const c of scored)
        if (!distinct.some((k) => sameLocation(k.m, c.m)))
          distinct.push(c);
      let fitting = distinct.filter((c) => c.m.per <= maxPer && fitCost(c.m) <= maxCost);
      const n = observed.length;
      const required = UNIT * Math.max(minSeparation, separationScale / n);
      if (passage) {
        const inPassage = (c) => lastWord(c.m) >= passage.from && firstWord(c.m) <= passage.to;
        const best = fitting.find(inPassage);
        if (best)
          fitting = fitting.filter((c) => inPassage(c) || Math.abs(c.score - best.score) >= required);
      }
      const decide = (pool, resolved = false) => {
        const lead = (c) => Math.min(...pool.filter((o) => o !== c).map((o) => o.score - c.score), Infinity);
        const top = pool[0];
        const separated = top !== void 0 && (resolved || lead(top) >= required);
        const terms = (c) => {
          const perFit = Math.max(0, 1 - c.m.per / maxPer);
          return {
            fit: perFit * Math.max(0, 1 - fitCost(c.m) / maxCost),
            separation: Math.min(1, Math.max(0, 0.5 + lead(c) / (2 * required)))
          };
        };
        const confidence = (c) => {
          const t = terms(c);
          return t.fit * t.separation;
        };
        const enough = n >= minPhonemes && top !== void 0 && lastWord(top.m) - firstWord(top.m) + 1 >= minWords && confidence(top) >= minLockConfidence;
        const state = !top ? "lost" : !separated ? "ambiguous" : !enough ? "acquiring" : "locked";
        const shown = !top ? [] : separated ? [top] : pool.filter((c) => c.score - top.score < required);
        const candidates = shown.map((c) => toCandidate(c.m, confidence(c)));
        const event = {
          type: "position",
          v: EVENT_SCHEMA_VERSION,
          timeMs: lastFrame * (frameMs ?? 0),
          referenceVersion: index.version,
          expected: state === "locked" ? candidates[0].word : null,
          observed: candidates,
          state
        };
        const trace = (from) => ({
          shortlist: scored.map(({ m }) => ({
            span: toCandidate(m, 0).span,
            offset: m.offset,
            length: m.length,
            votes: m.votes,
            cost: normCost(m),
            per: m.per
          })),
          transition: { from, to: state },
          path: scored[0]?.m.path ?? null,
          decision: top ? { ...terms(top), leadEdits: lead(top) / UNIT, requiredEdits: required / UNIT } : null
        });
        return { event, lock: state === "locked" ? top.m : null, trace, top: top && n >= minPhonemes && confidence(top) > 0 ? top.m : null, state };
      };
      let decision = decide(fitting);
      if (hyps) {
        const { resolved } = hyps.update(fitting.map((c) => ({ firstWord: firstWord(c.m), lastWord: lastWord(c.m), score: c.score })), required);
        if (decision.state === "ambiguous" && resolved)
          decision = decide(fitting, true);
        if (decision.state === "ambiguous") {
          const shown = fitting.slice(0, hyps.retained.length || 1);
          decision.event.hypotheses = shown.map((c) => toCandidate(c.m, 0));
        }
        if (decision.state === "locked")
          hyps.reset();
      }
      const ayahStart = decision.state === "locked" && index.words[firstWord(fitting[0].m)].word === 1;
      if (decision.state === "locked" && !everLocked && fitting.length > 1 && !ayahStart) {
        const speech = onsetSpeech();
        if (speech.text.length >= minPhonemes) {
          const costs = fitting.map((c) => contiguousRunCost(c.m, speech.text, speech.conf));
          const best = Math.min(...costs);
          if (costs[0] - best >= required) {
            const kept = fitting.filter((_, i) => costs[i] - best < required);
            if (kept.length)
              decision = decide(kept);
          }
        }
      }
      return { event: decision.event, lock: decision.lock, trace: decision.trace, top: decision.top };
    };
    const marked = (event) => arm ? { ...event, spanHold: true } : event;
    const wordOf = (r) => {
      let [lo2, hi] = [0, index.words.length - 1];
      while (lo2 < hi) {
        const mid = lo2 + hi >> 1;
        if (refOrder(index.words[mid], r) < 0)
          lo2 = mid + 1;
        else
          hi = mid;
      }
      return lo2;
    };
    const settled = (event) => {
      if (!event.withdrawn && !event.previousWordSupport)
        return event;
      const { withdrawn: _, previousWordSupport: __, ...rest } = event;
      return rest;
    };
    const emit = (event, trace) => {
      const from = last?.state ?? null;
      const out = marked(event);
      if (openingContest)
        pageLit(openingContest, out);
      last = out;
      const stamped = { ...out, speechMs: speechFrame * (frameMs ?? 0) };
      return options.trace ? { ...stamped, trace: trace(from) } : stamped;
    };
    const emitMatch = (event, trace, m) => emit(m ? { ...event, observed: event.observed.map((c) => withSupport(c, matchSupport(m, wordOf(c.word)))) } : event, trace);
    const freeRun = (event) => ({ ...event, speechMs: speechFrame * (frameMs ?? 0), freeRun: true });
    const bare = (event) => {
      const { spanHold: _, timeMs: __, trace: ___, withdrawn: ____, previousWordSupport: _____, ...rest } = event;
      return JSON.stringify(rest, (key, value) => key === "support" ? void 0 : value);
    };
    const unchanged = (event) => !!last && bare(last) === bare(event);
    const evaluate = (final) => {
      if (!observed)
        return [];
      const a = assessOutsidePhrases();
      if (a.lock && !everLocked && longestSpanAt(allSpans, lastWord(a.lock)) !== null)
        arm = true;
      if (unchanged(a.event) && !final)
        return [];
      if (a.lock && !final)
        lockedOn = a.lock;
      const out = emitMatch(a.event, a.trace, a.lock);
      if (noLostBeforeLock && !everLocked && out.state === "lost" && !final) {
        return [{ ...out, state: "acquiring", ...out.trace && { trace: { ...out.trace, transition: { ...out.trace.transition, to: "acquiring" } } } }];
      }
      return [out];
    };
    const quietTrace = (from, to2, shortlist = []) => ({
      shortlist,
      transition: { from, to: to2 },
      path: null,
      decision: null
    });
    const observeSpeech = (ph) => {
      if (ph.end <= previousPhoneEnd)
        return;
      const isBreath = previousPhoneEnd >= 0 && isPause(previousPhoneEnd, ph.start) && ph.conf < BREATH_CONFIDENCE;
      previousPhoneEnd = ph.end;
      if (!isBreath)
        speechFrame = ph.end + 1;
    };
    const observe = (ph) => {
      observeSpeech(ph);
      breath = heardEnd >= 0 && isPause(heardEnd, ph.start) && ph.conf < BREATH_CONFIDENCE;
      heardEnd = ph.end;
      observedFrames.push({ start: ph.start, end: ph.end });
      observed += ph.p;
      observedConf.push(ph.conf);
      if (!everLocked) {
        raw += ph.p;
        for (let i = 0; i < ph.p.length; i++)
          rawConf.push(ph.conf);
      }
      lastFrame = Math.max(lastFrame, ph.end + 1);
      if (excursion) {
        excursion.phones += ph.p;
        if (excursion.phones.length > 480) {
          excursion.phones = excursion.phones.slice(-480);
          excursion.trimmed = true;
        }
      }
    };
    const keepLast = (n) => {
      const drop = observed.length - n;
      if (drop <= 0)
        return;
      observed = observed.slice(drop);
      observedConf = observedConf.slice(drop);
      observedFrames.splice(0, drop);
    };
    const hear = (p, state, cost) => {
      if (!phraseList.length)
        return null;
      heard += p;
      heardCost.push(cost);
      heardState.push(state);
      if (heard.length > HEARD) {
        heard = heard.slice(1);
        heardCost = heardCost.slice(1);
        heardState = heardState.slice(1);
      }
      for (const phrase of phraseList) {
        const n = phrase.p.length;
        const lo2 = Math.max(0, heard.length - Math.ceil(n * 1.6) - 4);
        const a = alignSubstring(heard, lo2, heard.length, phrase.p, () => true);
        if (!a || a.end < heard.length - 1 || a.cost / UNIT / n > PHRASE_MAX_COST)
          continue;
        const heardEnd2 = a.path.filter((o) => o.op === "match" && o.obsAt >= n - 2).length;
        if (heardEnd2 < 2)
          continue;
        return { name: phrase.name, length: heard.length - a.start };
      }
      return null;
    };
    const phraseInProgress = () => {
      for (const phrase of phraseList) {
        const n = phrase.p.length;
        for (let k = Math.min(n - 2, heard.length); k >= PHRASE_PREFIX; k--) {
          const a = alignSubstring(phrase.p, 0, n - 2, heard.slice(-k), (o) => o === 0, { strictStart: true });
          if (a && a.cost / UNIT / k <= PHRASE_MAX_COST / 2)
            return true;
        }
      }
      return false;
    };
    const repeatInProgress = () => {
      for (let k = Math.min(MAX_REPEAT, observed.length >> 1); k >= RESTART_PREFIX; k--) {
        const a = alignSubstring(observed, 0, observed.length - k, observed.slice(-k), (o) => o === 0, { strictStart: true });
        if (a && a.cost / UNIT / k <= REPEAT_MAX_COST)
          return true;
      }
      return false;
    };
    const assessOutsidePhrases = () => {
      const a = assess();
      const phraseJustEnded = phraseCut > 0 && observed.length - phraseCut < minPhonemes;
      if (!a.lock || !phraseList.length || !phraseJustEnded && !phraseInProgress() && !repeatInProgress())
        return a;
      const event = { ...a.event, state: "acquiring", expected: null };
      return { ...a, event, lock: null, top: null, trace: (from) => ({ ...a.trace(from), transition: { from, to: "acquiring" } }) };
    };
    const collapseRepeat = () => {
      for (let n = Math.min(MAX_REPEAT, observed.length >> 1); n >= MIN_REPEAT; n--) {
        const tail = observed.slice(-n);
        const before = observed.slice(-2 * n, -n);
        const a = alignSubstring(before, 0, n, tail, (o) => o === 0, { strictStart: true });
        if (a && a.end >= n - 1 && a.cost / UNIT / n <= REPEAT_MAX_COST) {
          const at = observed.length - 2 * n;
          const collapsed = observed.slice(0, at) + tail;
          const conf = [...observedConf.slice(0, at), ...observedConf.slice(-n)];
          const cost = (text, confidence) => Math.min(...fuzzyMatches(text, confidence).map((m) => m.cost));
          if (cost(observed, observedConf) <= cost(collapsed, conf))
            continue;
          observed = collapsed;
          observedConf = [...observedConf.slice(0, at), ...observedConf.slice(-n)];
          observedFrames.splice(at, n);
          return;
        }
      }
    };
    const forget = () => {
      heard = "";
      heardCost = [];
      heardState = [];
    };
    const dropLast = (n) => {
      const keep = Math.max(0, observed.length - n);
      observed = observed.slice(0, keep);
      observedConf = observedConf.slice(0, keep);
      observedFrames.length = keep;
    };
    const lockEntry = (m, heardAt) => {
      const w = index.words[lastWord(m)];
      const inWord = m.path.filter((o) => o.op !== "ins" && m.offset + o.refAt >= w.start && m.offset + o.refAt < w.end);
      const first = inWord[0];
      let risky = !first || first.op !== "match";
      if (first?.op === "match") {
        const [at, before] = [heardAt(first.obsAt), heardAt(first.obsAt - 1)];
        risky = !!at && !!before && isPause(before.end, at.start) && at.conf < BREATH_CONFIDENCE;
      }
      const once = (refAt, r) => m.offset + refAt === w.start || index.phonemes[m.offset + refAt - 1] !== r;
      const consonants2 = inWord.filter((o) => o.op === "match" && CONSONANTS.has(o.ref) && once(o.refAt, o.ref)).length;
      let weak2 = !first;
      if (first) {
        let heard2 = 0;
        for (let k = m.path.indexOf(first); k >= 0 && heard2 < CONFIRM; k--) {
          const o = m.path[k];
          if (o.op !== "del")
            heard2++;
          if (o.op !== "match")
            weak2 = true;
        }
      }
      return { matches: inWord.filter((o) => o.op === "match").length, consonants: consonants2, weak: weak2 || risky };
    };
    const observedAt = (j) => observedFrames[j] ? { ...observedFrames[j], conf: observedConf[j] } : void 0;
    const fitsElsewhere = (wi, heard2, misheard) => {
      if (!heard2)
        return false;
      const fit = (start) => {
        const f = growingFit(index.phonemes, start, Math.min(index.phonemes.length, start + 2 * heard2.length + 2));
        for (const p of heard2)
          f.push(p);
        return f.cost();
      };
      const own = fit(index.words[wi].start);
      if (own === null || misheard && own === 0)
        return false;
      const end = ayahEndOf(wi);
      let last2 = end < index.words.length && index.words[end].surah === index.words[wi].surah ? spoken(end) : -1;
      if (last2 < 0)
        last2 = end - 1;
      if (boundedAt(index.words[wi].start))
        last2 = Math.min(last2, bounds.to);
      for (let k = wi + 1; k <= last2; k++) {
        if (index.words[k].end <= index.words[k].start)
          continue;
        const cost = fit(index.words[k].start);
        if (cost !== null && cost <= own)
          return true;
      }
      return false;
    };
    const heardIn = (m, wi) => {
      const w = index.words[wi];
      let heard2 = "";
      for (const op of m.path) {
        if (op.op === "del" || (op.op !== "ins" ? m.offset + op.refAt < w.start : !heard2))
          continue;
        heard2 += op.op === "match" ? op.ref : op.obs;
      }
      return heard2;
    };
    const lockWord = (m, heardAt) => {
      const last2 = lastWord(m);
      const before = spokenStep(last2, -1);
      if ((consonantConfirm || rivalHold) && before >= firstWord(m) && !opensAyah(last2) && m.offset + m.length < index.words[last2].end) {
        const { matches, consonants: consonants2, weak: weak2 } = lockEntry(m, heardAt);
        const length = index.words[last2].end - index.words[last2].start;
        const heard2 = heardIn(m, last2);
        if (consonantConfirm && weak2 && consonants2 < Math.min(CONFIRM_CONSONANTS, consonantsOf2(last2)) && fitsElsewhere(last2, heard2, false))
          return before;
        if (rivalHold && matches < Math.min(RIVAL_MATCHES, length) && fitsElsewhere(last2, heard2, true))
          return before;
      }
      return last2;
    };
    const startLocal = (m, heardAt = observedAt, contest = false) => {
      openingContest = null;
      rejudge = null;
      const entry = (consonantConfirm || rivalHold) && m.length > 0 ? lockEntry(m, heardAt) : { matches: 0, consonants: 0, weak: false };
      runWord = m.length > 0 ? lastWord(m) : index.wordAt(Math.max(0, m.offset - 1));
      weakEntry = consonantConfirm && entry.weak;
      wordHeard = { word: runWord, heard: (consonantConfirm || rivalHold) && m.length > 0 ? heardIn(m, runWord) : "" };
      const support = /* @__PURE__ */ new Map();
      if (m.length > 0) {
        const from = contest ? firstWord(m) : Math.max(firstWord(m), spokenStep(runWord, -1));
        for (let wi = from; wi <= runWord; wi++) {
          const own = matchSupport(m, wi);
          if (own)
            support.set(wi, own);
        }
      }
      local = createLocalSearch(index, { offset: m.offset + m.length, origin: m.offset, edits: Math.round(m.per * m.length), wordMatches: entry.matches, consonantMatches: entry.consonants, support }, {
        countMatches: consonantConfirm || rivalHold,
        countConsonants: consonantConfirm || rivalHold,
        openingContest: contest,
        restartNoEntry,
        ...bounds && { passage: bounds.phonemes }
      });
      weak = false;
      pending = null;
      reacquiring = false;
      holding2 = null;
      if (everLocked)
        arm = false;
      everLocked = true;
      raw = "";
      rawConf = [];
      phraseLeads.clear();
      onsetCut = 0;
      surahStart = false;
      basmalaHeard = false;
      fatihaNext = false;
      takbirHeard = false;
      afterBasmala = null;
      afterPhrase = false;
      twin = null;
      keepLast(0);
    };
    const expectedFor = (word) => frozen ?? word;
    const expectedWhileLost = () => frozen ?? steady;
    const near = (m, offset) => {
      if (boundedAt(offset) && lastWord(m) > bounds.to)
        return false;
      const a = index.words[lastWord(m)];
      const b = index.words[index.wordAt(Math.max(0, offset - 1))];
      return a.surah === b.surah && Math.abs(a.ayah - b.ayah) <= NEAR_AYAHS;
    };
    const nearWord = (a, b) => a.surah === b.surah && Math.abs(a.ayah - b.ayah) <= NEAR_AYAHS;
    const spokenStep = (wi, dir) => {
      if (wi < 0)
        return -1;
      for (let k = wi + dir; k >= 0 && k < index.words.length; k += dir) {
        if (index.words[k].end > index.words[k].start)
          return k;
      }
      return -1;
    };
    const destinationWords = (m) => {
      const groups = [];
      let cur = null;
      let lead = "";
      for (const op of m.path) {
        if (op.op === "ins") {
          if (cur)
            cur.heard += op.obs;
          else
            lead += op.obs;
          continue;
        }
        const wi = index.wordAt(Math.max(0, Math.min(index.phonemes.length - 1, m.offset + op.refAt)));
        if (!cur || cur.wi !== wi) {
          cur = { wi, heard: lead };
          lead = "";
          groups.push(cur);
        }
        if (op.op === "match")
          cur.heard += op.ref;
        else if (op.op === "sub")
          cur.heard += op.obs;
      }
      if (lead) {
        if (groups.length)
          groups[0].heard = lead + groups[0].heard;
        else
          groups.push({ wi: -1, heard: lead });
      }
      return groups.filter((g) => g.heard.length > 0 && g.wi >= 0).map((g) => ({
        destination: index.phonemes.slice(index.words[g.wi].start, index.words[g.wi].end),
        heard: g.heard
      }));
    };
    const anchorWordsFrom = (wi, n) => {
      const out = [];
      for (let k = wi; k < index.words.length && out.length < n; k++) {
        const w = index.words[k];
        if (w.end > w.start)
          out.push(index.phonemes.slice(w.start, w.end));
      }
      return out;
    };
    const relocationCommits = (m, anchorWi) => {
      const heard2 = destinationWords(m);
      if (heard2.length < minWords)
        return false;
      const seeds = [anchorWi, spokenStep(anchorWi, -1), spokenStep(anchorWi, 1), spokenStep(spokenStep(anchorWi, 1), 1)].filter((i) => i >= 0);
      let best = null;
      for (const seed of seeds) {
        const fit = relocationSupport(anchorWordsFrom(seed, heard2.length + 1), heard2, minSeparation, separationScale);
        if (fit && (!best || fit.total < best.total))
          best = fit;
      }
      return !!best && best.count >= minWords;
    };
    const beginHold = () => {
      if (twin) {
        twinSettled.add(spanId(twin.span));
        twin = null;
      }
      if (memorization)
        frozen ??= steady;
      const anchor = refreshPositionSupport(settled(last));
      holding2 = anchor;
      local = null;
      weak = false;
      pending = null;
      reacquiring = true;
      const event = { ...anchor, hold: "start" };
      return options.trace ? { ...event, trace: quietTrace(anchor.state, "locked") } : event;
    };
    const lostEvent = (timeMs, trace) => emit({ type: "position", v: EVENT_SCHEMA_VERSION, timeMs, referenceVersion: index.version, expected: expectedWhileLost(), observed: [], state: "lost" }, trace);
    const spoken = (wi) => {
      let k = wi;
      while (k < index.words.length && index.words[k].end === index.words[k].start)
        k++;
      return k;
    };
    const ayahStartOf = (wi) => {
      let k = wi;
      const w = index.words[wi];
      while (k > 0 && index.words[k - 1].surah === w.surah && index.words[k - 1].ayah === w.ayah)
        k--;
      return k;
    };
    const ayahEndOf = (wi) => {
      let k = wi + 1;
      const w = index.words[wi];
      while (k < index.words.length && index.words[k].surah === w.surah && index.words[k].ayah === w.ayah)
        k++;
      return k;
    };
    const phonesBetween = (from, to2) => {
      if (from < 0 || to2 <= from || to2 > index.words.length)
        return "";
      return index.phonemes.slice(index.words[from].start, index.words[to2 - 1].end);
    };
    const skeleton = (from, to2) => {
      let s = "";
      for (let i = from; i < to2; i++)
        s += `${letterSkeleton(index.wordText?.[i] ?? "")}\0`;
      return s;
    };
    const beginExcursion = (fromWi, m) => {
      const destWi = firstWord(m);
      if (fromWi < 0 || destWi < 0)
        return;
      if (excursion && destWi >= excursion.dest && destWi < excursion.dest + excursion.length)
        return;
      const at = lastWord(m);
      const span = longestSpanAt(allSpans, destWi);
      if (span) {
        const dest = span.starts.find((st) => destWi >= st && destWi < st + span.length);
        const home = span.starts.find((st) => fromWi >= st && fromWi < st + span.length);
        if (dest !== void 0 && home !== void 0 && dest !== home) {
          excursion = { home, dest, length: span.length, entry: Math.max(0, Math.min(span.length - 1, at - dest)), phones: "", trimmed: false };
          return;
        }
      }
      const homeLo = fromWi < index.words.length ? ayahEndOf(fromWi) : -1;
      const destLo = destWi < index.words.length ? ayahStartOf(destWi) : -1;
      if (homeLo >= 0 && homeLo < index.words.length && destLo >= 0 && destLo !== homeLo) {
        const homeHi = ayahEndOf(homeLo);
        const destHi = ayahEndOf(destLo);
        const length = homeHi - homeLo;
        if (length > 0 && destHi - destLo === length && skeleton(homeLo, homeHi) === skeleton(destLo, destHi)) {
          excursion = { home: homeLo, dest: destLo, length, entry: Math.max(0, Math.min(length - 1, at - destLo)), phones: "", trimmed: false };
          return;
        }
      }
      excursion = null;
    };
    const finishExcursion = (destWi) => {
      const ex = excursion;
      if (!ex || ex.trimmed || destWi < 0)
        return null;
      if (destWi >= ex.dest && destWi < ex.dest + ex.length)
        return null;
      const cont = spoken(ex.home + ex.length);
      if (destWi < cont || destWi >= cont + 4)
        return null;
      const from = ex.entry;
      const homeText = phonesBetween(ex.home + from, ex.home + ex.length);
      const destText = phonesBetween(ex.dest + from, ex.dest + ex.length);
      const homeFit = anchorFit(homeText, ex.phones);
      const destCost = anchorFitCost(destText, ex.phones);
      if (!homeFit || destCost === null || homeFit.cost > destCost)
        return null;
      const end = ex.home + ex.length - 1;
      const support = supportFromPath(homeFit.path, index.words[ex.home + from].start + homeFit.start, end);
      const event = {
        type: "position",
        v: EVENT_SCHEMA_VERSION,
        timeMs: lastFrame * (frameMs ?? 0),
        referenceVersion: index.version,
        expected: expectedFor(ref(ex.home)),
        observed: [withSupport({ word: ref(end), span: { start: ref(ex.home), end: ref(end) }, confidence: 1, cost: 0, per: 0 }, support)],
        state: "locked",
        relocated: { from: ref(ex.dest), to: ref(ex.home) }
      };
      return emit(event, (fromState) => quietTrace(fromState, "locked"));
    };
    const takeJump = (fromWi, m) => {
      const closing = finishExcursion(firstWord(m));
      if (closing) {
        excursion = null;
        return closing;
      }
      beginExcursion(fromWi, m);
      return null;
    };
    const considerTwin = (p, pos) => {
      const wi = index.wordAt(Math.max(0, pos.offset - 1));
      const outside = longestSpanAt(allSpans, wi) === null;
      if (!twin && !arm)
        return null;
      if (!twin) {
        if (outside) {
          arm = false;
          return null;
        }
        const span2 = longestSpanAt(allSpans, wi);
        if (!span2 || twinSettled.has(spanId(span2)))
          return null;
        const memberStart = span2.starts.find((st) => wi >= st && wi < st + span2.length);
        if (memberStart === void 0)
          return null;
        const endWi = memberStart + span2.length;
        if (endWi >= index.words.length)
          return null;
        twin = { span: span2, memberStart, endPhone: index.words[endWi].start, buf: "" };
      }
      if (pos.offset <= twin.endPhone && pos.stepCost < 1)
        twin.buf = "";
      else {
        twin.buf += p;
        if (twin.buf.length > 96)
          twin.buf = twin.buf.slice(-96);
      }
      const span = twin.span;
      const candidates = span.starts.map((st) => {
        const w = spoken(st + span.length);
        const word2 = index.words[w];
        return { id: st, phonemes: word2 ? index.phonemes.slice(word2.start, word2.end) : "" };
      });
      const pick = continuationDecision(twin.buf, candidates, twin.memberStart, (n) => commitMargin(n, minSeparation, separationScale), maxCost);
      if (pick)
        excursion = null;
      if (!pick && wi < twin.memberStart + twin.span.length + 4)
        return null;
      if (!pick) {
        const fromWi2 = twin.memberStart;
        twinSettled.add(spanId(twin.span));
        twin = null;
        if (outside)
          arm = false;
        const word2 = ref(wi);
        emittedSinceLock = true;
        return emit({
          type: "position",
          v: EVENT_SCHEMA_VERSION,
          timeMs: lastFrame * (frameMs ?? 0),
          referenceVersion: index.version,
          expected: expectedFor(word2),
          observed: [withSupport({ word: word2, span: { start: ref(index.wordAt(pos.origin)), end: word2 }, confidence: 1, cost: pos.recentCost, per: 0 }, local?.support(wi))],
          state: "locked",
          relocated: { from: ref(fromWi2), to: ref(fromWi2) }
        }, (from) => quietTrace(from, "locked"));
      }
      const fromWi = twin.memberStart;
      const toWi = pick.id;
      twinSettled.add(spanId(span));
      twin = null;
      if (outside)
        arm = false;
      const at = toWi === fromWi ? wi : spoken(toWi + span.length);
      const origin = toWi === fromWi ? index.wordAt(pos.origin) : toWi;
      const word = ref(at);
      const event = {
        type: "position",
        v: EVENT_SCHEMA_VERSION,
        timeMs: lastFrame * (frameMs ?? 0),
        referenceVersion: index.version,
        expected: expectedFor(word),
        observed: [withSupport({
          word,
          span: { start: ref(origin), end: word },
          confidence: 1,
          cost: pos.recentCost,
          per: 0
        }, toWi === fromWi ? local?.support(wi) : pick.support)],
        state: "locked",
        relocated: { from: ref(fromWi), to: ref(toWi) }
      };
      emittedSinceLock = true;
      if (toWi !== fromWi) {
        const dest = index.words[at];
        if (!dest)
          return null;
        stepCosts.length = 0;
        startLocal({ offset: dest.end, length: 0, cost: 0, per: 0, votes: 0, path: [] });
      }
      return emit(event, (from) => quietTrace(from, "locked"));
    };
    const opensAyah = (wi) => spoken(ayahStartOf(wi)) === wi;
    const consonantsOf2 = (wi) => {
      const w = index.words[wi];
      let n = 0;
      for (let k = w.start; k < w.end; k++)
        if (CONSONANTS.has(index.phonemes[k]) && (k === w.start || index.phonemes[k - 1] !== index.phonemes[k]))
          n++;
      return n;
    };
    const unconfirmed = (wi, pos) => consonantConfirm && weakEntry && pos.consonantMatches < Math.min(CONFIRM_CONSONANTS, consonantsOf2(wi)) && wordHeard.word === wi && fitsElsewhere(wi, wordHeard.heard, false);
    const contested = (wi, pos) => rivalHold && pos.wordMatches < Math.min(RIVAL_MATCHES, index.words[wi].end - index.words[wi].start) && wordHeard.word === wi && fitsElsewhere(wi, wordHeard.heard, true);
    const localReportSupport = (wi) => {
      const support = local?.support(wi);
      if (support || !openingContest || wi < declaredFirst || wi > openingContest.shows)
        return support;
      const fit = fitAt(declaredOffset, openingContest.text);
      return fit ? supportFromPath(fit.path, fit.start, wi) : void 0;
    };
    const refreshedSupport = (candidate) => {
      if (!local || refOrder(candidate.span.start, ref(index.wordAt(local.position().origin))) !== 0)
        return void 0;
      const support = localReportSupport(wordOf(candidate.word));
      if (support && (support.matched !== candidate.support?.matched || support.covered !== candidate.support?.covered))
        return support;
      return void 0;
    };
    const refreshPositionSupport = (event) => {
      if (event.state !== "locked")
        return event;
      const [candidate, ...others] = event.observed;
      const support = refreshedSupport(candidate);
      return support ? { ...event, observed: [withSupport(candidate, support), ...others] } : event;
    };
    const localEvent = (shortlist) => {
      const pos = local.position();
      const at = index.wordAt(pos.offset - 1);
      const shown = Math.min(at, openingContest ? openingContest.shows : Infinity);
      const word = ref(shown);
      const length = pos.offset - pos.origin;
      const per = length ? pos.edits / length : 0;
      const confidence = Math.max(0, 1 - per / maxPer) * Math.max(0, 1 - pos.recentCost / maxCost);
      const candidate = { word, span: { start: ref(index.wordAt(pos.origin)), end: word }, confidence, cost: pos.recentCost, per };
      const prev = last.observed[0];
      if (last.state === "locked" && JSON.stringify([prev.word, prev.span.start]) === JSON.stringify([word, candidate.span.start]))
        return null;
      const newRun = JSON.stringify(prev.span.start) !== JSON.stringify(candidate.span.start);
      if ((weak || openingContest?.held) && newRun)
        return null;
      if (newRun && stepCosts.length >= CONFIRM && stepCosts.slice(-CONFIRM).reduce((a, b) => a + b, 0) / CONFIRM > CONFIRM_COST)
        return null;
      if (at !== runWord) {
        runWord = at;
        weakEntry = consonantConfirm && (breath || pos.stepCost > 0 || stepCosts.some((c) => c > 0));
      }
      const later = !newRun && last.state === "locked" && shown === at && refOrder(word, prev.word) > 0;
      let observed2 = candidate;
      if (later && !opensAyah(at) && pos.offset < index.words[at].end && (unconfirmed(at, pos) || contested(at, pos))) {
        const before = spokenStep(at, -1);
        if (before < 0 || refOrder(ref(before), prev.word) <= 0)
          return null;
        if (pos.previousMatches < Math.min(ADVANCE_MATCHES, index.words[before].end - index.words[before].start))
          return null;
        observed2 = { ...candidate, word: ref(before), span: { ...candidate.span, end: ref(before) } };
      }
      const previousSupport = last.state === "locked" && !newRun && refOrder(observed2.word, prev.word) > 0 ? refreshedSupport(prev) : void 0;
      const event = {
        type: "position",
        v: EVENT_SCHEMA_VERSION,
        timeMs: lastFrame * (frameMs ?? 0),
        referenceVersion: index.version,
        expected: expectedFor(observed2.word),
        observed: [withSupport(observed2, localReportSupport(wordOf(observed2.word)))],
        state: "locked",
        ...previousSupport && { previousWordSupport: { word: prev.word, support: previousSupport } }
      };
      emittedSinceLock = true;
      return emit(event, (from) => quietTrace(from, "locked", shortlist));
    };
    const reacquire = () => {
      keepLast(WINDOW);
      if (phraseList.length)
        collapseRepeat();
      const a = assessOutsidePhrases();
      if (!a.lock && afterBasmala && afterBasmala.from.surah !== 1 && a.top) {
        const first = index.words[firstWord(a.top)];
        if (first.surah === afterBasmala.from.surah + 1 && first.ayah === 1) {
          a.lock = a.top;
          const c = toCandidate(a.top, a.event.observed[0]?.confidence ?? 0);
          a.event = { ...a.event, state: "locked", observed: [c], expected: c.word };
        }
      }
      if (a.lock) {
        const anchorWord = holding2?.observed[0]?.word;
        const dest = a.event.observed[0]?.word;
        const release = !!(holding2 && anchorWord && dest && !nearWord(anchorWord, dest));
        const anchorWi = anchorWord ? index.words.findIndex((w) => w.surah === anchorWord.surah && w.ayah === anchorWord.ayah && w.word === anchorWord.word) : -1;
        if (!(release && anchorWi >= 0 && !relocationCommits(a.lock, anchorWi))) {
          if (memorization && afterBasmala) {
            const first = index.words[firstWord(a.lock)];
            if (!(first.surah === afterBasmala.from.surah + 1 && first.ayah === 1))
              frozen ??= steady;
          }
          afterBasmala = null;
          const released = release ? [lostEvent(a.event.timeMs, (from) => quietTrace(from, "lost"))] : [];
          const fromWi = anchorWi >= 0 ? anchorWi : -1;
          const rebind = fromWi >= 0 ? takeJump(fromWi, a.lock) : null;
          startLocal(a.lock);
          return [...released, ...rebind ? [rebind] : [], emitMatch({ ...a.event, expected: expectedFor(a.event.observed[0].word) }, a.trace, a.lock)];
        }
      }
      if (afterBasmala && ++afterBasmala.held < WINDOW)
        return [];
      if (a.event.state === "lost")
        keepLast(LOOKBACK);
      if (holding2) {
        return unchanged(holding2) ? [] : [emit(holding2, (from) => quietTrace(from, "locked"))];
      }
      const event = { ...a.event, expected: expectedWhileLost() };
      return unchanged(event) ? [] : [emit(event, a.trace)];
    };
    const follow = (evidence) => {
      const events = [];
      for (const ph of evidence.phonemes) {
        const onset = heardEnd >= 0 && isPause(heardEnd, ph.start);
        observe(ph);
        if (onset && (rejudge === "after" || openingContest?.held && declaredMove)) {
          if (openingContest?.held)
            openingContest = null;
          rejudge = "on";
          opening = "";
          openingFrames = [];
          onsets = [];
          onsetFits = [];
          openingEnd = -1;
        }
        if (openingContest) {
          const contest = openingContest;
          const rival = hearContest(ph);
          if (!openingContest)
            local?.endSupportHistory();
          if (rival !== null) {
            local = null;
            weak = false;
            pending = null;
            reacquiring = true;
            const moved2 = rival >= 0 ? rivalLock(rival, contest) : null;
            if (moved2) {
              events.push(moved2);
              continue;
            }
          }
        }
        if (rejudge === "on" && local) {
          const moved2 = rejudgeOnset(ph);
          if (moved2) {
            events.push(moved2);
            continue;
          }
        }
        if (!local) {
          const heardPhrase2 = hear(ph.p, null, NaN);
          if (heardPhrase2) {
            forget();
            dropLast(heardPhrase2.length);
            if (heardPhrase2.name === "basmala")
              surahStart = true;
            if (heardPhrase2.name === "takbir")
              fatihaNext = true;
            continue;
          }
          const positions = reacquire();
          events.push(...holding2 ? positions.map(freeRun) : positions);
          continue;
        }
        const before = local.save();
        local.step(ph.p);
        if (consonantConfirm || rivalHold) {
          const w = index.wordAt(Math.max(0, local.position().offset - 1));
          wordHeard = w === wordHeard.word ? { word: w, heard: wordHeard.heard + ph.p } : { word: w, heard: ph.p };
        }
        stepCosts.push(local.position().stepCost);
        if (stepCosts.length > CONFIRM)
          stepCosts.shift();
        const heardPhrase = hear(ph.p, before, local.position().stepCost);
        if (heardPhrase) {
          const from = heardCost.length - heardPhrase.length;
          const cost = heardCost.slice(from).reduce((a, b) => a + b, 0) / heardPhrase.length;
          if (cost >= PHRASE_LOCAL_COST) {
            if (heardPhrase.name === "basmala") {
              afterBasmala = { from: last.observed[0].word, held: 0 };
              if (memorization)
                steady = last.expected;
              local = null;
              reacquiring = true;
              surahStart = true;
              forget();
              keepLast(0);
              continue;
            }
            local.restore(heardState[from]);
            wordHeard = { word: -1, heard: "" };
            if (heardPhrase.name === "takbir")
              fatihaNext = true;
            afterPhrase = true;
            forget();
            keepLast(0);
            const e2 = localEvent([]);
            if (e2)
              events.push(e2);
            continue;
          }
        }
        const pos = local.position();
        const relocated = considerTwin(ph.p, pos);
        if (relocated) {
          events.push(relocated);
          continue;
        }
        if (!weak && pos.recentCost > WEAK_COST) {
          weak = true;
          steady = expectedHistory[0] ?? last.expected;
        } else if (weak && pos.recentCost <= WEAK_COST) {
          weak = false;
          pending = null;
          afterPhrase = false;
        }
        let shortlist = [];
        if (!weak)
          keepLast(LOOKBACK);
        else {
          keepLast(WINDOW);
          const a = assessOutsidePhrases();
          if (options.trace)
            shortlist = a.trace(null).shortlist;
          if (a.lock && !near(a.lock, pos.offset)) {
            pending = { m: a.lock, held: pending && sameLocation(pending.m, a.lock) ? pending.held + 1 : 1 };
          } else
            pending = null;
          if (pending && pending.held >= (afterPhrase ? 1 : jumpPhonemes) && relocationCommits(pending.m, index.wordAt(Math.max(0, pos.offset - 1)))) {
            if (memorization)
              frozen ??= steady;
            const fromWi = index.wordAt(Math.max(0, pos.offset - 1));
            const rebind = takeJump(fromWi, pending.m);
            if (rebind)
              events.push(rebind);
            startLocal(pending.m);
          } else if (!pending && a.event.state === "lost" && pos.recentCost > maxCost && observed.length >= LOST_AFTER) {
            events.push(freeRun(beginHold()));
            continue;
          }
        }
        const e = localEvent(shortlist);
        if (e)
          events.push(e);
        expectedHistory.push(last.expected);
        if (expectedHistory.length > WEAK_LAG)
          expectedHistory.shift();
      }
      return events;
    };
    const trimHistory = () => {
      if (phraseCut) {
        if (!everLocked)
          onsetCut += phraseCut;
        keepLast(observed.length - phraseCut);
        phraseCut = 0;
      }
      if (basmalaHeard)
        surahStart = true;
      if (takbirHeard)
        fatihaNext = true;
      const keep = last?.state === "lost" ? LOOKBACK : MAX_HISTORY;
      if (observed.length <= keep)
        return;
      keepLast(keep);
      if (observedFrames.length)
        posteriors?.dropBefore(observedFrames[0].start);
    };
    const evaluateSuffix = (fresh) => {
      const keep = Math.max(WINDOW, fresh);
      if (observed.length <= keep)
        return [];
      const saved = { observed, observedConf, frames: [...observedFrames] };
      keepLast(keep);
      const a = assessOutsidePhrases();
      if (a.lock) {
        lockedOn = a.lock;
        if (!everLocked && longestSpanAt(allSpans, lastWord(a.lock)) !== null)
          arm = true;
        return [emitMatch(a.event, a.trace, a.lock)];
      }
      observed = saved.observed;
      observedConf = saved.observedConf;
      observedFrames.splice(0, observedFrames.length, ...saved.frames);
      return [];
    };
    const acquire = (phonemes) => {
      trimHistory();
      for (const ph of phonemes) {
        observe(ph);
        const heardPhrase = hear(ph.p, null, NaN);
        if (heardPhrase) {
          forget();
          phraseCut = observed.length;
          basmalaHeard ||= heardPhrase.name === "basmala";
          takbirHeard ||= heardPhrase.name === "takbir";
        }
      }
      if (pushes++ > 0 && phraseList.length)
        collapseRepeat();
      const events = evaluate(false);
      if (!lockedOn)
        events.push(...evaluateSuffix(phonemes.length));
      if (lockedOn) {
        lockEvent = events.at(-1);
        startLocal(lockedOn);
        posteriors = null;
      }
      return events;
    };
    const endLocal = () => {
      const timeMs = lastFrame * (frameMs ?? 0);
      if (holding2) {
        holding2 = null;
        return [freeRun(lostEvent(timeMs, (from) => quietTrace(from, "lost")))];
      }
      const event = settled(local && !emittedSinceLock ? lockEvent : last);
      const final = freeRun({ ...refreshPositionSupport(event), timeMs });
      if (local && !emittedSinceLock) {
        return [final.trace ? { ...final, trace: { ...final.trace, transition: { from: "locked", to: "locked" } } } : final];
      }
      return [options.trace ? { ...final, trace: quietTrace(final.state, final.state) } : final];
    };
    let cell = [];
    let cellAt = 0;
    const declaredOffset = (() => {
      const p = options.passage?.from;
      if (!declaredStart || !p)
        return -1;
      const w = index.words.find((x) => x.surah === p.surah && x.ayah === p.ayah && x.word === p.word);
      return w && w.end > w.start ? w.start : -1;
    })();
    const openingPhrases = declaredOffset === fatihaAyah1 ? phraseList.filter((ph) => ph.name !== "basmala") : phraseList;
    const longestPhrase = Math.max(0, ...openingPhrases.map((ph) => ph.p.length));
    const declaredAyah = (() => {
      const p = options.passage?.from;
      if (declaredOffset < 0 || !p)
        return -1;
      return index.words.find((x) => x.surah === p.surah && x.ayah === p.ayah && x.end > x.start)?.start ?? -1;
    })();
    const declaredFirst = declaredOffset < 0 ? -1 : index.wordAt(declaredOffset);
    const declaredFloor = declaredFirst < 0 ? DECLARED_MIN : Math.max(CONFIRM, Math.min(DECLARED_MIN, index.words[declaredFirst].end - index.words[declaredFirst].start));
    let openingContest = null;
    let rejudge = null;
    let moved = { start: -1, word: -1 };
    const hearContest = (ph) => {
      const c = openingContest;
      c.text += ph.p;
      for (let i = 0; i < ph.p.length; i++)
        c.frames.push({ start: ph.start, end: ph.end, conf: ph.conf });
      const n = c.text.length;
      const grow = (fit, bar = Infinity) => {
        for (let cost2 = fit.cost(); fit.heard < n; cost2 = fit.cost()) {
          if (cost2 === null || cost2 >= bar)
            return cost2;
          fit.push(c.text[fit.heard]);
        }
        return fit.cost();
      };
      const cost = grow(c.fits.declared);
      const fails = cost === null || cost / UNIT / n > CONFIRM_COST;
      const rival = !fails ? rivalAhead(c.fits, grow, cost, c.text) : declaredMove ? rivalAhead(c.fits, grow, Math.min(cost ?? Infinity, CONFIRM_COST * UNIT * n + minSeparation * UNIT), c.text) : -1;
      c.held = rival === HELD2;
      if (c.held)
        return null;
      if (fails || rival >= 0) {
        openingContest = null;
        return declaredMove && rival >= 0 && nearDeclared(rival) ? rival : -1;
      }
      const shared = n >= FIT_REACH ? Infinity : contestLimit(c.fits, grow, cost, c.text, -1);
      if (shared === Infinity)
        openingContest = null;
      else
        c.shows = Math.max(c.shows, declaredWord(shared - 1));
      return null;
    };
    const reachEnd = (offset) => Math.min(index.phonemes.length, offset + FIT_REACH);
    const writtenAs = (wi) => index.wordText?.[wi]?.replace(/[\u0640\u0653\u06D6-\u06ED]/g, "").replace(/\u0670/g, "\u0627");
    const soundsOf = (wi) => index.phonemes.slice(index.words[wi].start, index.words[wi].end);
    const sharedWords = /* @__PURE__ */ new Map();
    const sharedWith = (offset) => {
      let n = sharedWords.get(offset);
      if (n !== void 0)
        return n;
      const reach = reachEnd(declaredOffset);
      n = 0;
      for (let a = declaredFirst, b = index.wordAt(offset); a >= 0 && b >= 0 && index.words[a].start < reach; a = spokenStep(a, 1), b = spokenStep(b, 1)) {
        const text = writtenAs(a);
        if ((text === void 0 || text !== writtenAs(b)) && soundsOf(a) !== soundsOf(b))
          break;
        n++;
      }
      let ours = "";
      let theirs = "";
      for (let a = declaredFirst, b = index.wordAt(offset), k = 0; a >= 0 && index.words[a].start < reach; ) {
        if (ours.length <= theirs.length) {
          ours += soundsOf(a);
          a = spokenStep(a, 1);
          k++;
        } else if (b >= 0) {
          theirs += soundsOf(b);
          b = spokenStep(b, 1);
        } else
          break;
        const length = Math.min(ours.length, theirs.length);
        if (ours.slice(0, length) !== theirs.slice(0, length))
          break;
        if (ours.length === theirs.length)
          n = Math.max(n, k);
      }
      sharedWords.set(offset, n);
      return n;
    };
    const declaredWord = (k) => {
      let wi = declaredFirst;
      for (let i = 0; i < k && spokenStep(wi, 1) >= 0; i++)
        wi = spokenStep(wi, 1);
      return wi;
    };
    const contestLimit = (fits, grow, cost, text, floor) => {
      const bar = cost + DISTINCT;
      let fewest = Infinity;
      const inPlay = (start, shared) => {
        if (start === declaredAyah || shared >= fewest)
          return false;
        const rival = grow(rivalFit(fits, start), bar);
        if (rival === null || rival >= bar)
          return false;
        fewest = shared;
        return fewest <= floor;
      };
      for (const { start } of fitBounds(index.phonemes, ayahOpenings(index), reachEnd, text, bar))
        if (inPlay(start, sharedWith(start)))
          return fewest;
      for (const start of leadStarts)
        if (inPlay(start, 0))
          return fewest;
      return fewest;
    };
    const rivalFit = (fits, start) => {
      let fit = fits.rivals.get(start);
      if (!fit)
        fits.rivals.set(start, fit = growingFit(index.phonemes, start, reachEnd(start)));
      return fit;
    };
    const leadTail = (() => {
      if (declaredFirst < 0)
        return null;
      const d = index.words[declaredFirst];
      let from = declaredFirst;
      let ayahs = 0;
      let ayah = `${d.surah}:${d.ayah}`;
      for (let wi = declaredFirst - 1; wi >= 0; wi--) {
        const w = index.words[wi];
        if (w.end <= w.start)
          continue;
        const at = `${w.surah}:${w.ayah}`;
        if (at !== ayah && ++ayahs > LEAD_AYAHS)
          break;
        ayah = at;
        from = wi;
      }
      return { from, to: declaredFirst };
    })();
    const leadStarts = [];
    if (declaredLeadIn && leadTail) {
      for (let wi = leadTail.from; wi < leadTail.to; wi++)
        if (index.words[wi].end > index.words[wi].start && !opensAyah(wi))
          leadStarts.push(index.words[wi].start);
    }
    const nearEnd = (() => {
      const to2 = options.passage?.to;
      if (!declaredMove || !to2)
        return -1;
      let end = index.words.findIndex((w) => w.surah === to2.surah && w.ayah === to2.ayah && w.word === to2.word);
      if (end < 0)
        return -1;
      while (end + 1 < index.words.length && index.words[end + 1].surah === to2.surah && index.words[end + 1].ayah <= to2.ayah + NEAR_AYAHS)
        end++;
      return end;
    })();
    const nearDeclared = (offset) => {
      const wi = index.wordAt(offset);
      return !!leadTail && wi >= leadTail.from && wi <= nearEnd;
    };
    const rivalAhead = (fits, grow, cost, text) => {
      const bar = cost - minSeparation * UNIT;
      if (bar <= 0)
        return -1;
      let found = -1;
      const near2 = [];
      const ahead = (start) => {
        if (start === declaredAyah)
          return false;
        const rival = grow(rivalFit(fits, start), bar);
        if (rival === null || rival >= bar)
          return false;
        if (!declaredMove)
          return true;
        if (found < 0)
          found = start;
        if (nearDeclared(start))
          near2.push({ start, cost: rival });
        return false;
      };
      for (const { start } of fitBounds(index.phonemes, ayahOpenings(index), reachEnd, text, bar))
        if (ahead(start))
          return start;
      for (const start of leadStarts)
        if (ahead(start))
          return start;
      if (!near2.length)
        return found;
      const best = Math.min(...near2.map((r) => r.cost));
      const alike = near2.filter((r) => r.cost < best + DISTINCT).map((r) => r.start);
      if (alike.length === 1)
        return alike[0];
      if (text.length < FIT_REACH)
        return HELD2;
      const before = alike.filter((start) => start < declaredOffset);
      return before.length ? Math.max(...before) : Math.min(...alike);
    };
    let opening = "";
    let openingFrames = [];
    let onsets = [];
    let onsetFits = [];
    let openingEnd = -1;
    const fitAt = (offset, text) => alignSubstring(index.phonemes, offset, reachEnd(offset), text, (o) => o === offset, { strictStart: true });
    const declaredLock = () => {
      for (let k = 0; k < onsets.length; k++) {
        const said = opening.slice(onsets[k]);
        const cut = leadingPhrases(said, openingPhrases);
        const text = said.slice(cut);
        const n = text.length;
        if (n < declaredFloor || n > WINDOW)
          continue;
        let fits = onsetFits[k];
        if (!fits || fits.cut !== cut) {
          fits = onsetFits[k] = {
            cut,
            rivals: /* @__PURE__ */ new Map(),
            declared: growingFit(index.phonemes, declaredOffset, reachEnd(declaredOffset)),
            phrases: openingPhrases.map((phrase) => growingFit(phrase.p, 0, phrase.p.length))
          };
        }
        const grow = (fit, bar = Infinity) => {
          for (let c = fit.cost(); fit.heard < n; c = fit.cost()) {
            if (c === null || c >= bar)
              return c;
            fit.push(text[fit.heard]);
          }
          return fit.cost();
        };
        if (k + 1 < onsets.length && fits.other === void 0) {
          const before = text.slice(0, Math.max(0, onsets[k + 1] - onsets[k] - cut));
          const lead = growingFit(index.phonemes, declaredOffset, reachEnd(declaredOffset));
          for (const p of before)
            lead.push(p);
          const c = lead.cost();
          fits.other = before.length >= DECLARED_MIN && (c === null || c / UNIT / before.length > CONFIRM_COST);
        }
        if (fits.other)
          continue;
        const cost = grow(fits.declared);
        if (cost === null || cost / UNIT / n > CONFIRM_COST)
          continue;
        if (fits.phrases.some((fit) => {
          const b = grow(fit);
          return b !== null && b <= cost;
        }))
          continue;
        const a = fitAt(declaredOffset, text);
        if (!a || a.start !== declaredOffset || a.per > maxPer)
          continue;
        const shared = contestLimit(fits, grow, cost, text, 0);
        if (shared === 0)
          continue;
        const contest = shared === Infinity ? null : { fits, text, frames: openingFrames.slice(onsets[k] + cut), shows: declaredWord(shared - 1), lit: /* @__PURE__ */ new Set(), held: false };
        return { m: { offset: a.start, length: a.end - a.start, cost: a.cost, per: a.per, votes: 0, path: a.path }, n, base: onsets[k] + cut, contest };
      }
      return null;
    };
    const hearOpening = (ph) => {
      if (openingEnd < 0 || isPause(openingEnd, ph.start)) {
        onsets.push(opening.length);
        onsetFits.push(void 0);
      }
      openingEnd = ph.end;
      if (!onsets.length)
        return;
      opening += ph.p;
      for (let i = 0; i < ph.p.length; i++)
        openingFrames.push({ start: ph.start, end: ph.end, conf: ph.conf });
      while (onsets.length && opening.length - onsets[0] > WINDOW + longestPhrase) {
        onsets.shift();
        onsetFits.shift();
      }
      const keep = onsets[0] ?? opening.length;
      if (keep > 0) {
        opening = opening.slice(keep);
        openingFrames = openingFrames.slice(keep);
        onsets = onsets.map((o) => o - keep);
      }
    };
    const openingLock = ({ m, n, base: base2, contest }, midTake = false) => {
      const heardAt = (j) => openingFrames[base2 + j];
      let word = lockWord(m, heardAt);
      if (word > declaredFirst && word === lastWord(m) && lockEntry(m, heardAt).matches < ADVANCE_MATCHES && spokenStep(word, -1) >= firstWord(m)) {
        word = spokenStep(word, -1);
      }
      const shown = contest ? Math.min(word, contest.shows) : word;
      const end = ref(shown);
      const cost = m.cost / UNIT / n;
      const confidence = Math.max(0, 1 - m.per / maxPer) * Math.max(0, 1 - cost / maxCost);
      const event = {
        type: "position",
        v: EVENT_SCHEMA_VERSION,
        timeMs: lastFrame * (frameMs ?? 0),
        referenceVersion: index.version,
        expected: expectedFor(end),
        observed: [withSupport({ word: end, span: { start: ref(firstWord(m)), end }, confidence, cost, per: m.per }, matchSupport(m, shown))],
        state: "locked"
      };
      if (longestSpanAt(allSpans, lastWord(m)) !== null)
        arm = true;
      hyps?.reset();
      const out = emit(event, (from) => quietTrace(from, "locked"));
      lockEvent = out;
      startLocal(m, heardAt, contest !== null);
      openingContest = contest;
      if (contest)
        pageLit(contest, out);
      if (!midTake) {
        heardEnd = openingEnd;
        posteriors = null;
      }
      cell = [];
      opening = "";
      openingFrames = [];
      onsets = [];
      onsetFits = [];
      return out;
    };
    const rivalLock = (offset, contest) => {
      const { text, frames } = contest;
      const a = fitAt(offset, text);
      if (!a || a.start !== offset || a.per > maxPer)
        return null;
      const m = { offset: a.start, length: a.end - a.start, cost: a.cost, per: a.per, votes: 0, path: a.path };
      const heardAt = (j) => frames[j];
      const word = lockWord(m, heardAt);
      const end = ref(word);
      const cost = m.cost / UNIT / text.length;
      const confidence = Math.max(0, 1 - m.per / maxPer) * Math.max(0, 1 - cost / maxCost);
      const withdrawn = [];
      for (const wi of [...contest.lit].sort((a2, b) => a2 - b)) {
        if (wi >= firstWord(m) && wi <= word)
          continue;
        withdrawn.push(ref(wi));
      }
      const event = {
        type: "position",
        v: EVENT_SCHEMA_VERSION,
        timeMs: lastFrame * (frameMs ?? 0),
        referenceVersion: index.version,
        expected: expectedFor(end),
        observed: [withSupport({ word: end, span: { start: ref(firstWord(m)), end }, confidence, cost, per: m.per }, matchSupport(m, word))],
        state: "locked",
        ...withdrawn.length && { withdrawn }
      };
      const out = emit(event, (from) => quietTrace(from, "locked"));
      lockEvent = out;
      forget();
      startLocal(m, heardAt);
      rejudge = "after";
      moved = { start: firstWord(m), word };
      return out;
    };
    const rejudgeOnset = (ph) => {
      hearOpening(ph);
      const lock = declaredLock();
      if (!lock && opening.length <= WINDOW)
        return null;
      rejudge = null;
      const shown = last?.state === "locked" ? last.observed[0] : void 0;
      const covers = !!shown && wordOf(shown.span.start) <= declaredFirst && wordOf(shown.word) >= declaredFirst;
      const readOn = !!shown && wordOf(shown.span.start) === moved.start && wordOf(shown.word) > moved.word;
      if (lock && !covers && !readOn) {
        local = null;
        weak = false;
        pending = null;
        return openingLock(lock, true);
      }
      opening = "";
      openingFrames = [];
      onsets = [];
      onsetFits = [];
      return null;
    };
    function pageLit(contest, event) {
      const c = event.state === "locked" ? event.observed[0] : void 0;
      if (!c)
        return;
      for (let wi = wordOf(c.span.start); wi >= 0 && wi <= wordOf(c.word); wi = spokenStep(wi, 1))
        contest.lit.add(wi);
    }
    const stamp = (events) => {
      if (!events.length || frameMs === null || audioFrame === void 0)
        return events;
      const audioMs = audioFrame * frameMs;
      return events.map((event) => event.type === "position" ? { ...event, audioMs } : event);
    };
    return {
      push: (evidence) => stamp(pushPhonemes(evidence)),
      end: () => stamp(endTake())
    };
    function pushPhonemes(evidence) {
      validate(evidence);
      frameMs = evidence.frameMs;
      if (evidence.decodedTo !== void 0)
        audioFrame = Math.max(audioFrame ?? 0, evidence.decodedTo);
      if (evidence.posteriors)
        withPosteriors = true;
      else
        decodedOnly = true;
      if (local || reacquiring)
        return follow(evidence);
      if (evidence.posteriors)
        (posteriors ??= new PosteriorFrames(index.tokens.size)).append(evidence.posteriors);
      const opens = declaredOffset >= 0 && !everLocked;
      const events = [];
      const phs = evidence.phonemes;
      for (let i = 0; i < phs.length; i++) {
        if (options.acquireMs) {
          const at = Math.floor(phs[i].start * frameMs / options.acquireMs);
          while (at > cellAt && !local) {
            events.push(...acquire(cell));
            cell = [];
            cellAt++;
          }
          if (local)
            return [...events, ...follow({ ...evidence, phonemes: phs.slice(i), posteriors: void 0 })];
        }
        if (opens && !everLocked) {
          observeSpeech(phs[i]);
          hearOpening(phs[i]);
          const lock = declaredLock();
          if (lock) {
            lastFrame = Math.max(lastFrame, phs[i].end + 1);
            const event = openingLock(lock);
            return [...events, event, ...follow({ ...evidence, phonemes: phs.slice(i + 1), posteriors: void 0 })];
          }
        }
        if (options.acquireMs)
          cell.push(phs[i]);
      }
      if (!options.acquireMs)
        return acquire(evidence.phonemes);
      const complete = evidence.decodedTo === void 0 ? 0 : Math.floor(evidence.decodedTo * frameMs / options.acquireMs);
      while (complete > cellAt && !local) {
        events.push(...acquire(cell));
        cell = [];
        cellAt++;
      }
      return events;
    }
    function endTake() {
      if (!local && !reacquiring) {
        const events = cell.length ? acquire(cell) : [];
        cell = [];
        return [...events, ...local ? endLocal() : evaluate(true).map(freeRun)];
      }
      return endLocal();
    }
  }

  // node_modules/@tilawa/core/dist/engine/checker-lexical.js
  function isConsonant(ch) {
    return CONSONANTS.has(ch);
  }
  function isHeldCode(c) {
    return c === 257 || c === 299 || c === 363 || c === 331 || c === 625;
  }
  function isGhunnaDoubledCode(c) {
    return c === 1606 || c === 1605;
  }
  function form(s) {
    const n = s.length;
    if (n < 2)
      return s;
    let needs = false;
    for (let i = 0; i < n; ) {
      const c = s.charCodeAt(i);
      let j = i + 1;
      while (j < n && s.charCodeAt(j) === c)
        j++;
      const run = j - i;
      if (run >= 2 && (isHeldCode(c) || run >= 3 && isGhunnaDoubledCode(c))) {
        needs = true;
        break;
      }
      i = j;
    }
    if (!needs)
      return s;
    let out = "";
    for (let i = 0; i < n; ) {
      const c = s.charCodeAt(i);
      let j = i + 1;
      while (j < n && s.charCodeAt(j) === c)
        j++;
      const run = j - i;
      const keep = isHeldCode(c) ? 1 : isGhunnaDoubledCode(c) && run >= 3 ? 2 : run;
      if (keep === run)
        out += s.slice(i, j);
      else
        out += keep === 1 ? s[i] : s[i] + s[i];
      i = j;
    }
    return out;
  }
  function norm(s) {
    return form(s);
  }
  function consonantsOf(s) {
    let out = "";
    for (let i = 0; i < s.length; i++) {
      if (isConsonant(s[i]))
        out += s[i];
    }
    return out;
  }
  var END = 4;
  function residual(a, b) {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i])
      i++;
    const sa = a.slice(i), sb = b.slice(i);
    if (!i || sa.length > END || sb.length > END || i <= sa.length || i <= sb.length)
      return null;
    return { stem: a.slice(0, i), sa, sb };
  }
  function endSegment(sa, sb) {
    const ca = consonantsOf(sa), cb = consonantsOf(sb);
    if (ca.length === 0 === (cb.length === 0))
      return null;
    return ca || cb;
  }
  function endingCost(stem, sa, sb) {
    const ref = stem + sa, base2 = stem.length, n = sa.length, m = sb.length;
    let row = new Float64Array(m + 1);
    for (let j = 1; j <= m; j++)
      row[j] = row[j - 1] + insertionCost(ref, base2, sb[j - 1], ref.length);
    for (let i = 1; i <= n; i++) {
      const next = new Float64Array(m + 1);
      next[0] = row[0] + deletionCost(ref, base2 + i - 1);
      for (let j = 1; j <= m; j++) {
        next[j] = Math.min(row[j - 1] + subCost(sa[i - 1], sb[j - 1]), row[j] + deletionCost(ref, base2 + i - 1), next[j - 1] + insertionCost(ref, base2 + i, sb[j - 1], ref.length));
      }
      row = next;
    }
    return row[m];
  }
  function hardConsonantEdits(expected, observed) {
    const a = form(expected), b = form(observed);
    const consonants2 = (s) => {
      const out = [];
      let run = -1;
      for (let i = 0; i < s.length; i++)
        if (CONSONANTS.has(s[i])) {
          if (!i || s[i - 1] !== s[i])
            run++;
          out.push({ at: i, run });
        }
      return out;
    };
    const r = consonants2(a), o = consonants2(b), width = o.length + 1;
    const cell = (i, j, state) => (i * width + j) * 5 + state;
    const cost = new Float64Array((r.length + 1) * width * 5).fill(Infinity);
    const closed = new Float64Array(cost.length).fill(Infinity);
    cost[0] = closed[0] = 0;
    for (let i = 0; i <= r.length; i++)
      for (let j = 0; j <= o.length; j++)
        for (let state = 0; state < 5; state++) {
          const from = cell(i, j, state);
          if (!Number.isFinite(cost[from]))
            continue;
          const step = (di, dj, charge) => {
            let activeR = state === 1 || state >= 3, activeO = state === 2 || state >= 3;
            let joined = state === 4;
            if (charge >= UNIT) {
              if (di)
                activeR = true;
              if (dj)
                activeO = true;
              if (di && dj)
                joined = true;
            }
            const ni = i + di, nj = j + dj;
            const keepR = activeR && ni < r.length && r[ni].run === r[i]?.run;
            const keepO = activeO && nj < o.length && o[nj].run === o[j]?.run;
            const finished = joined ? Number(!keepR && !keepO) : Number(activeR && !keepR) + Number(activeO && !keepO);
            const next = keepR && keepO ? joined ? 4 : 3 : keepR ? 1 : keepO ? 2 : 0;
            const to2 = cell(ni, nj, next), c = cost[from] + charge, h = closed[from] + finished;
            if (c < cost[to2] || c === cost[to2] && h < closed[to2]) {
              cost[to2] = c;
              closed[to2] = h;
            }
          };
          if (i < r.length && j < o.length)
            step(1, 1, subCost(a[r[i].at], b[o[j].at]));
          if (i < r.length)
            step(1, 0, deletionCost(a, r[i].at));
          if (j < o.length)
            step(0, 1, insertionCost(a, r[i]?.at ?? a.length, b[o[j].at]));
        }
    return closed[cell(r.length, o.length, 0)];
  }
  var N_ENDINGS = ["\u016B", "\u012B", "\u0101", "ay"];
  var VERB_PREFIXES = ["\u064A", "\u062A", "\u0646", "\u0621"];
  var VERB_PROCLITICS = ["", "\u0648a", "\u0641a", "\u0644a", "\u0644i", "\u0633a", "\u0648a\u0644a", "\u0641a\u0644a", "\u0648a\u0633a", "\u0641a\u0633a"];
  var PROCLITICS = [
    "\u0644",
    "\u0621a\u0644",
    "\u0648a",
    "\u0641a",
    "\u0628i",
    "\u0644i",
    "\u0643a",
    "\u0648a\u0644",
    "\u0641a\u0644",
    "\u0628i\u0644",
    "\u0644i\u0644",
    "\u0643a\u0644",
    "\u0648a\u0621a\u0644",
    "\u0641a\u0621a\u0644",
    "\u0648a\u0628i",
    "\u0641a\u0628i",
    "\u0648a\u0644i",
    "\u0641a\u0644i",
    "\u0648a\u0628i\u0644",
    "\u0641a\u0628i\u0644",
    "\u0648a\u0644i\u0644",
    "\u0641a\u0644i\u0644"
  ];
  var RE_N_ENDING = /^(.*?)(ū|ī|ā|aي)\u0646([aiu])?$/;
  function endingKind(raw) {
    return raw === "a\u064A" ? "ay" : raw;
  }
  function expectedTrailVowel(kind) {
    return kind === "\u016B" || kind === "\u012B" ? "a" : "i";
  }
  function matchEnding(s) {
    const m = RE_N_ENDING.exec(s);
    if (!m)
      return null;
    const kind = endingKind(m[2]);
    if (m[3] && m[3] !== expectedTrailVowel(kind))
      return null;
    return { stem: m[1], kind, trail: Boolean(m[3]) };
  }
  function renderEnding(kind, trail) {
    const core = kind === "ay" ? "a\u064A" : kind;
    if (!trail)
      return `${core}\u0646`;
    return `${core}\u0646${expectedTrailVowel(kind)}`;
  }
  function stripTrailVowel(s) {
    if (!s.length)
      return s;
    const last = s[s.length - 1];
    return last === "a" || last === "i" || last === "u" ? s.slice(0, -1) : s;
  }
  var cache3 = /* @__PURE__ */ new WeakMap();
  function build(index) {
    const words = index.words;
    const phonemes = index.phonemes;
    const wordForms = index.wordForms;
    const isolatedWordForms = index.isolatedWordForms;
    const proclitics = PROCLITICS;
    const word = (wi) => phonemes.slice(words[wi].start, words[wi].end);
    const formsOf = (wi) => {
      const w = words[wi];
      const out = [];
      const add = (raw) => {
        if (!raw)
          return;
        const f = form(raw);
        if (f && out.indexOf(f) < 0)
          out.push(f);
      };
      add(phonemes.slice(w.start, w.end));
      const wf = wordForms?.[wi];
      if (wf)
        for (let i = 0; i < wf.length; i++)
          add(wf[i]);
      return out;
    };
    const wordNormsOf = (wi, includeIso = false) => {
      const own = formsOf(wi);
      const out = [];
      for (let i = 0; i < own.length; i++) {
        const n = norm(own[i]);
        if (n && out.indexOf(n) < 0)
          out.push(n);
      }
      if (includeIso) {
        const iso = norm(isolatedWordForms?.[wi] ?? "");
        if (iso && out.indexOf(iso) < 0)
          out.push(iso);
      }
      return out;
    };
    let attestedCache = null;
    let attestedBareCache = null;
    let attestedWordsBareCache = null;
    let stemCache = null;
    let skelCache2 = null;
    let altCache = null;
    const caseSwapCache = /* @__PURE__ */ new Map();
    const prefixSwapCache = /* @__PURE__ */ new Map();
    const getAttested = () => {
      if (attestedCache)
        return attestedCache;
      const seenRaw = /* @__PURE__ */ new Set();
      const attested = /* @__PURE__ */ new Set();
      for (let i = 0; i < words.length; i++) {
        const w = words[i];
        if (w.end > w.start) {
          const s = phonemes.slice(w.start, w.end);
          if (!seenRaw.has(s)) {
            seenRaw.add(s);
            const f = form(s);
            if (f)
              attested.add(f);
          }
        }
        const wf = wordForms?.[i];
        if (wf) {
          for (let j = 0; j < wf.length; j++) {
            const raw = wf[j];
            if (raw && !seenRaw.has(raw)) {
              seenRaw.add(raw);
              const f = form(raw);
              if (f)
                attested.add(f);
            }
          }
        }
      }
      attestedCache = attested;
      return attested;
    };
    const getStemTables = () => {
      if (stemCache)
        return stemCache;
      const attested = getAttested();
      const rawByForm = /* @__PURE__ */ new Map();
      const seenRaw = /* @__PURE__ */ new Set();
      if (wordForms) {
        for (let i = 0; i < wordForms.length; i++) {
          const list = wordForms[i];
          for (let j = 0; j < list.length; j++) {
            const raw = list[j];
            if (!raw || seenRaw.has(raw))
              continue;
            seenRaw.add(raw);
            const key = form(raw);
            const have = rawByForm.get(key);
            if (have)
              have.push(raw);
            else
              rawByForm.set(key, [raw]);
          }
        }
      }
      const byStem = /* @__PURE__ */ new Map();
      for (const f of attested) {
        for (let n = 0; n <= END && n < f.length; n++) {
          const stem = f.slice(0, f.length - n);
          if (stem.length <= n)
            continue;
          const list = byStem.get(stem);
          if (list)
            list.push(f);
          else
            byStem.set(stem, [f]);
        }
      }
      stemCache = { byStem, rawByForm };
      return stemCache;
    };
    const getBySkel = () => {
      if (skelCache2)
        return skelCache2;
      const bySkel = /* @__PURE__ */ new Map();
      const seenNorm = /* @__PURE__ */ new Set();
      for (const f of getAttested()) {
        const n = norm(f);
        if (!n || seenNorm.has(n))
          continue;
        seenNorm.add(n);
        const sk = consonantsOf(n);
        if (sk.length < 2)
          continue;
        const have = bySkel.get(sk);
        if (have)
          have.push(n);
        else
          bySkel.set(sk, [n]);
      }
      skelCache2 = bySkel;
      return bySkel;
    };
    const boundary = (text, before) => text.length ? before ? text[text.length - 1] : text[0] : void 0;
    const contextKey = (before, after) => `${before ?? "^"}|${after ?? "$"}`;
    const getAltTables = () => {
      if (altCache)
        return altCache;
      const isolated = /* @__PURE__ */ new Set();
      if (isolatedWordForms) {
        const seenIso = /* @__PURE__ */ new Set();
        for (let i = 0; i < isolatedWordForms.length; i++) {
          const raw = isolatedWordForms[i];
          if (!raw || seenIso.has(raw))
            continue;
          seenIso.add(raw);
          const f = form(raw);
          if (f)
            isolated.add(f);
        }
      }
      const connected = /* @__PURE__ */ new Map();
      const formMemo = /* @__PURE__ */ new Map();
      const nWords = words.length;
      for (let wi = 0; wi < nWords; wi++) {
        const w = words[wi];
        if (w.start === w.end)
          continue;
        let prevIdx = wi - 1;
        while (prevIdx >= 0 && words[prevIdx].surah === w.surah && words[prevIdx].ayah === w.ayah && words[prevIdx].start === words[prevIdx].end)
          prevIdx--;
        const before = prevIdx >= 0 && words[prevIdx].surah === w.surah && words[prevIdx].ayah === w.ayah ? phonemes[words[prevIdx].end - 1] : void 0;
        let nextIdx = wi + 1;
        while (nextIdx < nWords && words[nextIdx].surah === w.surah && words[nextIdx].ayah === w.ayah && words[nextIdx].start === words[nextIdx].end)
          nextIdx++;
        const after = nextIdx < nWords && words[nextIdx].surah === w.surah && words[nextIdx].ayah === w.ayah ? phonemes[words[nextIdx].start] : void 0;
        const key = `${before ?? "^"}|${after ?? "$"}`;
        const raw = phonemes.slice(w.start, w.end);
        let text = formMemo.get(raw);
        if (text === void 0) {
          text = form(raw);
          formMemo.set(raw, text);
        }
        let contexts = connected.get(text);
        if (!contexts) {
          contexts = /* @__PURE__ */ new Set();
          connected.set(text, contexts);
        }
        contexts.add(key);
      }
      altCache = { isolated, connected };
      return altCache;
    };
    const matches = (wi, heard) => formsOf(wi).includes(form(heard));
    const tajweedVariants = (own) => {
      const out = new Set(own);
      for (const f of own) {
        if (f.includes("\u014B") || f.includes("\u0271")) {
          out.add(f.replace(/[ŋɱ]/g, "\u0646"));
          if (f.includes("\u0271"))
            out.add(f.replace(/ŋ/g, "\u0646").replace(/ɱ/g, "\u0645"));
        }
      }
      return [...out];
    };
    const ending = (wi, heardRaw) => {
      const heard = form(heardRaw);
      const own = formsOf(wi);
      if (!heard || !own.length)
        return null;
      const ownAll = tajweedVariants(own);
      if (ownAll.includes(heard))
        return null;
      if (ownAll.some((f) => {
        const r = residual(f, heard);
        return !!r && !endSegment(r.sa, r.sb);
      }))
        return null;
      let written = null;
      for (const f of own) {
        const r = residual(f, heard);
        if (!r || !endSegment(r.sa, r.sb))
          continue;
        const cost = endingCost(r.stem, r.sa, r.sb);
        if (!written || cost < written.cost)
          written = { f, cost };
      }
      if (!written || written.cost < UNIT)
        return null;
      const { byStem } = getStemTables();
      let best = Infinity;
      const stems = /* @__PURE__ */ new Set();
      for (let n = 0; n <= END && n < written.f.length; n++) {
        const stem = written.f.slice(0, written.f.length - n);
        if (stem.length > n)
          stems.add(stem);
      }
      for (const stem of stems)
        for (const alt of byStem.get(stem) ?? []) {
          if (own.includes(alt))
            continue;
          const fromWritten = residual(written.f, alt);
          if (!fromWritten || !endSegment(fromWritten.sa, fromWritten.sb))
            continue;
          const fromHeard = residual(alt, heard);
          if (!fromHeard)
            continue;
          best = Math.min(best, endingCost(fromHeard.stem, fromHeard.sa, fromHeard.sb));
        }
      if (written.cost - best < UNIT)
        return null;
      const difference = residual(written.f, heard);
      return difference ? { observedConsonant: consonantsOf(difference.sb).length > 0 } : null;
    };
    const droppedSuffixes = (wi) => {
      const written = form(word(wi));
      const own = formsOf(wi);
      if (!written || !own.length)
        return [];
      const { byStem, rawByForm } = getStemTables();
      const stems = /* @__PURE__ */ new Set();
      for (let n = 0; n <= END && n < written.length; n++) {
        const stem = written.slice(0, written.length - n);
        if (stem.length > n)
          stems.add(stem);
      }
      const out = [];
      const seen = /* @__PURE__ */ new Set();
      for (const stem of stems)
        for (const alt of byStem.get(stem) ?? []) {
          if (own.includes(alt) || alt.length >= written.length)
            continue;
          const r = residual(written, alt);
          if (!r || !consonantsOf(r.sa).length || consonantsOf(r.sb).length)
            continue;
          for (const raw of rawByForm.get(alt) ?? []) {
            if (seen.has(raw))
              continue;
            seen.add(raw);
            out.push(raw);
          }
        }
      return out;
    };
    const same = (a, b) => {
      if (a.length !== b.length)
        return false;
      for (let i = 0; i < a.length; i++) {
        if (a[i] === b[i])
          continue;
        if (CONSONANTS.has(a[i]) || CONSONANTS.has(b[i]) || subCost(a[i], b[i]) >= UNIT)
          return false;
      }
      return true;
    };
    const nearIds = (wi) => {
      const before = [], after = [];
      for (let i = wi - 1; i >= 0 && before.length < 3; i--)
        if (words[i].start !== words[i].end)
          before.push(i);
      for (let i = wi + 1; i < words.length && after.length < 3; i++)
        if (words[i].start !== words[i].end)
          after.push(i);
      const ids = [...before.reverse(), wi, ...after];
      return words[wi].start === words[wi].end ? ids.filter((i) => i !== wi) : ids;
    };
    const explainsSeam = (wi, heard, fragments = false) => {
      const n = norm(heard);
      if (!n)
        return true;
      const ids = nearIds(wi);
      const lists = ids.map((i) => wordNormsOf(i, fragments));
      const matchesSeam = (f) => {
        if (fragments) {
          for (let a = 0; a + n.length <= f.length; a++)
            if (same(n, f.slice(a, a + n.length)))
              return true;
          return false;
        }
        return same(n, f) || n.length < f.length && same(n, f.slice(0, n.length));
      };
      for (const list of lists)
        for (const f of list)
          if (matchesSeam(f))
            return true;
      for (let a = 0; a < ids.length; a++) {
        let combos = [""];
        for (let b = a; b < ids.length && b < a + 4; b++) {
          const next = [];
          for (const c of combos)
            for (const f of lists[b])
              next.push(c + f);
          const uniq = [...new Set(next)];
          if (b > a)
            for (const acc of uniq) {
              if (matchesSeam(acc))
                return true;
            }
          combos = uniq.slice(0, 8);
        }
      }
      return false;
    };
    const surplusWord = (wi, heard) => {
      const n = norm(heard);
      const sk = consonantsOf(n);
      if (sk.length < 2)
        return null;
      for (const f of getBySkel().get(sk) ?? [])
        if (same(n, f))
          return explainsSeam(wi, heard) ? null : f;
      return null;
    };
    const hasMismatchedTrail = (raw) => {
      const m = RE_N_ENDING.exec(raw);
      return Boolean(m?.[3]) && matchEnding(raw) === null;
    };
    const getAttestedBare = () => {
      if (attestedBareCache)
        return attestedBareCache;
      const out = /* @__PURE__ */ new Set();
      for (let i = 0; i < words.length; i++) {
        const own = ownRawOf(i);
        if (!own.length)
          continue;
        if (!own.some((raw) => matchEnding(form(raw)) !== null))
          continue;
        if (own.some((raw) => hasMismatchedTrail(form(raw))))
          continue;
        for (const raw of own) {
          const m = matchEnding(form(raw));
          if (m)
            out.add(m.stem + renderEnding(m.kind, false));
        }
      }
      attestedBareCache = out;
      return out;
    };
    const ownRawOf = (wi) => {
      const w = words[wi];
      const out = [];
      const add = (raw) => {
        if (raw && out.indexOf(raw) < 0)
          out.push(raw);
      };
      add(phonemes.slice(w.start, w.end));
      for (const raw of index.waqfForms?.[wi] ?? [])
        add(raw);
      add(index.waslForms?.[wi]);
      for (const raw of wordForms?.[wi] ?? [])
        add(raw);
      return out;
    };
    const isCaseAttested = (stem, kind) => {
      const bare = getAttestedBare();
      const fStem = form(stem);
      const tail = renderEnding(kind, false);
      if (consonantsOf(fStem).length >= 2 && bare.has(fStem + tail))
        return true;
      for (const prefix of proclitics) {
        if (!fStem.startsWith(prefix))
          continue;
        const rest = fStem.slice(prefix.length);
        if (consonantsOf(rest).length >= 2 && bare.has(rest + tail))
          return true;
      }
      return false;
    };
    const caseEndingSwaps = (wi) => {
      if (caseSwapCache.has(wi))
        return caseSwapCache.get(wi);
      const ownRaw = ownRawOf(wi);
      if (!ownRaw.length) {
        caseSwapCache.set(wi, null);
        return null;
      }
      const primary = matchEnding(ownRaw[0]);
      if (!primary || consonantsOf(primary.stem).length < 2) {
        caseSwapCache.set(wi, null);
        return null;
      }
      if (ownRaw.some(hasMismatchedTrail)) {
        caseSwapCache.set(wi, null);
        return null;
      }
      const ownBare = new Set(ownRaw.map((raw) => stripTrailVowel(norm(raw))));
      const swaps = [];
      for (const alt of N_ENDINGS) {
        if (alt === primary.kind)
          continue;
        const altBare = form(primary.stem) + renderEnding(alt, false);
        if (ownBare.has(altBare) || !isCaseAttested(primary.stem, alt))
          continue;
        const forms = [];
        for (const raw of ownRaw) {
          const m = matchEnding(raw);
          if (!m || m.kind !== primary.kind)
            continue;
          const swapped = m.stem + renderEnding(alt, m.trail);
          if (forms.indexOf(swapped) < 0)
            forms.push(swapped);
        }
        if (forms.length)
          swaps.push({ observed: forms[0], forms });
      }
      const result = swaps.length ? { written: ownRaw, swaps } : null;
      caseSwapCache.set(wi, result);
      return result;
    };
    const caseVowelSwaps = (wi) => {
      const w = words[wi], next = words[wi + 1];
      if (!next || next.surah !== w.surah || next.ayah !== w.ayah)
        return null;
      const raw = word(wi);
      const tanwin = /[\u064b-\u064d\u08f0-\u08f2]/.test(index.wordText?.[wi] ?? "");
      const pos = "aiu".includes(raw.at(-1) ?? "") ? raw.length - 1 : tanwin && raw.length > 2 && "\u0646\u014B".includes(raw.at(-1)) && "aiu".includes(raw.at(-2)) ? raw.length - 2 : -1;
      if (pos < 0 || consonantsOf(form(raw)).length < 2)
        return null;
      const written = ownRawOf(wi);
      const swaps = [..."aiu"].filter((v) => v !== raw[pos]).map((v) => raw.slice(0, pos) + v + raw.slice(pos + 1)).filter((f) => !written.includes(f)).map((f) => ({ observed: f, forms: [f] }));
      return swaps.length ? { written, swaps } : null;
    };
    const isExactForm = (wi, heard) => ownRawOf(wi).includes(heard);
    const getAttestedWordsBare = () => {
      if (attestedWordsBareCache)
        return attestedWordsBareCache;
      const out = /* @__PURE__ */ new Set();
      for (const f of getAttested()) {
        const bare = stripTrailVowel(norm(f));
        if (bare)
          out.add(bare);
      }
      attestedWordsBareCache = out;
      return out;
    };
    const prefixSwaps = (wi) => {
      if (prefixSwapCache.has(wi))
        return prefixSwapCache.get(wi);
      const ownRaw = ownRawOf(wi);
      if (!ownRaw.length) {
        prefixSwapCache.set(wi, null);
        return null;
      }
      const primary = form(ownRaw[0]);
      let proclitic = "";
      let prefix = "";
      let tail = "";
      for (const p of VERB_PROCLITICS) {
        if (!primary.startsWith(p))
          continue;
        const rest = primary.slice(p.length);
        if (rest.length < 4 || !VERB_PREFIXES.includes(rest[0]))
          continue;
        const t = rest.slice(1);
        if (!"aiu".includes(t[0]) || consonantsOf(t).length < 2)
          continue;
        proclitic = p;
        prefix = rest[0];
        tail = t;
        break;
      }
      if (!prefix) {
        prefixSwapCache.set(wi, null);
        return null;
      }
      const ownBare = new Set(ownRaw.map((raw) => stripTrailVowel(norm(raw))));
      const attestedBare = getAttestedWordsBare();
      const tailBare = stripTrailVowel(norm(tail));
      const swaps = [];
      for (const alt of VERB_PREFIXES) {
        if (alt === prefix)
          continue;
        const altBareWithProc = proclitic + alt + tailBare;
        const altBareStem = alt + tailBare;
        if (ownBare.has(altBareWithProc))
          continue;
        if (!attestedBare.has(altBareWithProc) && !attestedBare.has(altBareStem))
          continue;
        const forms = [];
        for (const raw of ownRaw) {
          if (!raw.startsWith(proclitic + prefix))
            continue;
          const swapped = proclitic + alt + raw.slice(proclitic.length + 1);
          if (forms.indexOf(swapped) < 0)
            forms.push(swapped);
        }
        if (forms.length)
          swaps.push({ observed: forms[0], forms });
      }
      const result = swaps.length ? { written: ownRaw, swaps } : null;
      prefixSwapCache.set(wi, result);
      return result;
    };
    return {
      matches,
      ending,
      caseEndingSwaps,
      caseVowelSwaps,
      isExactForm,
      prefixSwaps,
      droppedSuffixes,
      surplusWord,
      /** A substring of the nearby text can leave enough of its word to beat total omission.
       * Excision must not call that fragment surplus, even when it is itself an attested word. */
      fragmentOfSeam: (wi, heard) => explainsSeam(wi, heard, true),
      alternative(wi, heard, context) {
        const normalized = form(heard);
        const { isolated, connected } = getAltTables();
        const key = context && contextKey(context.before === void 0 ? void 0 : boundary(context.before, true), context.after === void 0 ? void 0 : boundary(context.after, false));
        const known = isolated.has(normalized) || key !== void 0 && connected.get(normalized)?.has(key);
        if (!known || matches(wi, heard))
          return false;
        const own = formsOf(wi);
        return own.length > 0 && own.every((expected) => hardConsonantEdits(expected, normalized) >= 2);
      }
    };
  }
  function lexicalWords(index) {
    let words = cache3.get(index);
    if (!words) {
      words = build(index);
      cache3.set(index, words);
    }
    return words;
  }

  // node_modules/@tilawa/core/dist/engine/checker-swap-tail.js
  function swapTailUnion(wrong, added, context) {
    if (!wrong || wrong.cls !== "wrong_word" || added.cls !== "added_word" || added.lexicon || context.nextWord(wrong.last) !== added.word || wrong.obsFrom < 0 || wrong.obsTo <= wrong.obsFrom || added.obsTo <= added.obsFrom || wrong.obsTo > added.obsFrom)
      return null;
    if (context.visits.some((v) => v.obsFrom < added.obsFrom && v.obsTo > wrong.obsTo))
      return null;
    for (let k = wrong.obsTo - 1; k < added.obsFrom; k++)
      if (context.labelledPause(k))
        return null;
    const span = { obsFrom: wrong.obsFrom, obsTo: added.obsTo };
    const observed = context.heard(span);
    return context.spellsWord(wrong.word, observed) === null ? null : { ...span, observed };
  }

  // node_modules/@tilawa/core/dist/engine/mushaf-marks.js
  var WAQF = "AAAAAAAAACAAABIAAAAEAAAAQAAAAAAAAAAAAEAgQBAAAABAAAAAAAgAAiARAAQEAAIAgAABAEAACAABAAAgIAAAAAAAACAEAAEBABAAAIAAAAAgBAAAAAAAAAIAAAAAAAAABAAAAIQAAIAAAAAIIQAAACAgCAggAAAAAABAAAAAACABgAAIQAAAAAAAIkBAAAACgUAAAAAAAAgAAAAAAQABAgAEEAAAAAAAAAAAQgCCAAQAAgIAAQAAIAAAIAIAAAEAAAABAQAAgAAEgAAAAABAAAIAAAAEAAQgIEAIIARAAAQAIAQAAgACABAAAACCAAICAAUAAAAAgQAAICAAQsAgCAAgQAABQBAAACAAAAAAQEgAQAAAAAggAAIABAAEgAggAAAAAAAAQQBCAAAAAACCQggAAAAhIEAQABABAAQAAkIAEoIAAYAIAQAQQECBACACQAAAAAAAAARAACAAgAABCAAAAEAAAAEEAAAAAAAAQAgAAAAABAEAAgAAQAAABAAAAAQIAAAAAAggAAAAAAAQJABBAEIAAAAEgACAAAAIQBBEACAEEAAACAEgCCAQACEIAQAACAGIAAiACEgAgAAQIAAAQBAIAAhAABIQQAAEIQABAgAEAAEAAAACAqAAAAAAAVAAAUAAAAAIgAAAAAIAAASAAAIAEAACAhAABAIBiAAgAgQACQAIBBACSCREgEAIRBAQiEAAKASAACCAAAACAAJCQggABEAIACAABABEEAIgAAAIIAIIQQiIAAJAAAABCAAQAAICAgAIEAAAICIAgAAAIACCAAAABAAAAAIAAAgQAAICQAAggBAAACAAAAAgBIAAQAAAACAAAAJAAgIAQAAAAAQQAoEgIBIIARAAARIAAEAAIAAABAkCEAQEACAhAIAAACACAAAAEAAAAgQBAAAQAAAAEAAAAQggBAIBAAECEQAhCAAAAAQAAAAAgRAAISAAAAAAAAgAiAABAIiAAAgAEAEAQYAAAZAQKgAEICEAAQQBIAASQBAIQEAIAAAABAQAAAEACAAhgAAAAQgAEEAIIEAAQgAAEAECAAIAAAACEAACAIIIAQAAAAAAACAAAAAAUAAICAABIAEgEAAAIAFAIAAACAAQAEAAAAJCCEBAAAAAAAEIEAAAAAgAAAAAACAIAAAEgEAgAAACIAAEAAABAAABAAAgAIAAAAAAABACAAAAIAAAAQABAAAgAAAAAAAAAAAgIBAAAEAAAAAAAAAAAAAAAAAAAAEAAIICAAAAAAAAAAAACAAAAAAAAAAIAAQAAAgAAAEAgAgQAAAAIAAAAAIAAAgAAAEABIAAAQAAEAABAIGAAAAABBAIAAAAEABIAAAEAACACAAAEgAEAkAAAggAIAAAEAAAAABBAAIAAAAQAAAAAAQAAAAAAiAAAAAAAAIBASAAAgAgAAAABAAQAKAAAkBAJAAAgABAAIEQCCAAAgQAiAAAAAAJAAAABARCAAEBAgEAEAQAAAAAIQCAACEIAiAAIAAAAAAAAgAAAAgAACEgAAAgBAAIAAkAIIIIAAAAAAAQAAAAhIAAACAAAIAAAAgEAAAAAEAAEAAAAQASAAAIAAgAIAAAgBAAAAAIAiIEACBAQAAAAAAgiBAEAEAAAAAAgCAChAAECAIBCQAEBAIEBAIAAQIkCIAAAAABAEIAAAgAAAQAAlAAAEAAAAABAAAAAACAAEgAAgECAEASAAEQIgAIAAABACQABAAAEBEBIAQAgEBAEAAABCAAgAAABAACAAggAAAAAAAACAAACAAAAgAABAAAAAAgAEAACAACAAAgAACAAAABAAQAEAEAhABAABAAAAAAAAAAAAAAIAAAAAAAgAAAAAAEAgAAAAAAAAQAAAAAAAgQAAAACEAAAAQEQgAIEiAAgAhBAAACIABAgQAQEAAEQCAACAKAAEEAACAIAABAAAQAAUAAAoAAAQAAAAAgIAAAAiIAASAEJAAAAgABAAEAIAAAAEAABAAKAEQABIIAQBCAAACAAAAAAAAEAAAARAABACAAAAACAAEAAAAQAAIAACQAAQAAAAAIQEAAAAAEAACUAABBACAAAQggAAEEAAIACAgBAAAEAAAAAIAAAACQAAAAgBAAAACAAAABAABAAAgAAgAAAAAgAEAACAABCAAAAIAAAABAICAQAAIAACAAAAUAQAAEgABAABUAAAAQABAQABAAkkQABIAAAAIAAAAAAAIgEAgQAgSAAAAASAAgFAAAAFCAAAQAAkBAAQECABAAAAARAAAgAAAABYBAFAAAAAAoABABACAAIECABAAAAgCAAAAAAAQAECQAIgRBAACIAAAAAAAAAAAAAYAAQAAQAAAIABAACAAABCAAAAAIAAAAACEABAAAAAACIAAEgAAAAgAAACFAAAERIBCEAIAAAQACBAAACAIAQAAACAAAIRACUAAAAAIICAAgBAAQAACAAAAAgCAAAAAAAARAAAAAAAEIACAACAABAhBAIIgAAACABIAgAgBAAAEAAAACAAAIAAICEABAAEAAQAIAQAAAAAAgAAEEAAAAgAABAIAAAAAAAQBAAAIABABBKAAAAAAQEAAAAAIAEAAIAAAAEQIgEAAQAAAABAACAAAgAAAACABAAAgCAAAAEAAAAAAAAACQAIgAAIAgACICAAAAAEAAAAAAIEAAAAACEAIEAARBgAAgQAgQAASABAgAAAIAAAAAAAAQAAAAAAAUgQAIAAQEACAAAiCgBAQSAAAAEAAAACBAgEAAgAAAACAAABAJgACAAEJAAACIAABAEAAAAgAAggAEAAAAAAAAAAAAAAIAIAAAAAEAAABBCAAAgAAAAARACAAAAAIAEKIAIIAQAAAAIAACABAAAAAAAAAEIBAACAAAAAQAACEAAAAACAICiIIEIAAAJAAEAEAAQBAEEAIARAAAREAREAgEBAABIABQCABAAEKgAABCAAAAARAAAIAAASCgAAIAASAAAAAABAEIAgEJRAQgIAkAIAIiACAAAAgBAAAAAAAAQgAAgAABEgACAAIAAACCAAEABAEAQAAgAAAgAAABEAABBAABIEAAAAARAAAIEABAAIEAAAKBAEAIAAAQAAgKACAAAAQoICAIAghAAIEABAAAACAAQABAAgAAQEAgAAJACACAKCQgIAAgQiABBAIAAAAAAIBAQAAAQAAAAoAAQAAAEAAQAAQhAAAQAAAAEAAAAEAQAAAgAACAAAAAAAAAAgQAAAAAAAACIAAAABAAAIgAABAQACAIIECAAAAQAAggAAAAAAQBAAAQAEIACAAAQgBAAAAAAEAAAYAAEABCAAAABQBAEAQAAAAAAQBAABAAACAAAIAAAACACAgAAUAAQACCAAAAAAAAAAAAICBAAAAAAAACIAAQAAiAAEAgQAghAAAQAAAgAAAAAAAAAAAEAAEgQIAQAAIAIAQAgAAACAAgACEBAAAABAAEAAAAAAAAAAAgAAACIAABCAAEAAABAAAAAEAAAAAAgABAAAAAgAABAAACABAABARAAAAABAIAAAAAgAAAAAAABAgAgIAAAABABAAIAAAEQIAAAAAAgAAAAIAAIABAAAAAAIAEAgAABAACAAACgACEAIQAIIgAAAAAQAAAAEEAAIAAQgiEAACAAAAAAAABAAQAAAAAACIQAgAAAYAQAAAAAAACAAABAAAAAQQBAARAACAEhAAAECIAABBAgBAiIgAABBAAQCAAAAEAAAFAACGEABAAgAAACAAAAAEBAAAAAECEAAAAAAEAAAAAAAAAAIAgAAAAAAIACAAAAABAIBACACEAAAAAAEAAIACAAAAAAAAAAAQACQAAAAAAAQAIAAgAAgEAEAAAAAEgAAAAIAAQAAACCCAAAAEAAAMABAAgAIAAEAAAAABBAAAACAgAAAAAgAACAAACACAAAQFAAIBAAAAIBAQAQQAABQAACAABABAAARAgAAAIAAEBAAAAAAiBAABAAAABAQACABACgAAgAAIgAAAAgAEAIAQAAAIAAQAAAQAgAgAIAAgAIAAAAIAAAAAAAARAAEAAAQAAAABIUAAAEQAAAAAAEAAACAAAIBEEEAAgAgAgBAAgAAAAAkAEQACAAAAAAAgAAAAAAAIAAIiAAAAgAAEIgAAAAEAAAAAAAAAAAAAAJIAACAAAAAgAAUAABAACCQAVAABAEABAAkAAJAAAIgAFAAgQAgQAAAAAAAAAAAAAEAIAAEIAAAAEACAAAQAAAAAAEgACgAAAgBAAAAAgAEAAAgCACiAAABAAEgBARAAAAAEJBQBAAIgAAAACAAgAIAQEIAQAAAgAEACCQAgBAAQAAAAABAAIQAEAAAABAABAAAAAIAAAAAIAAEAAAAAEAAQAAAAAAAgAAAAKAQAAAQBQIEICEAAAEAQAAAAAAAKAAAABAAAgAAABAABAgCAAgCAAAgAIQAACAAQAABGAAAAAAAAIEgAAAAAAAgAgSACCQAJAAQBACAAAQIEQAACCACIABAgEAAAAAQBACAACCIAABAAAQAAAAAIAAJAgAAACAEAIACEBBAAAAAAAAAEgAAAACAAAAABABCAAAgIABLBACAAAAAAAAABACAAQAAAEAAAAIAAAAAAAJAAAAAEAAAAAAAIACAAAABAAAAAQAAACAAABAAAAAAAAAAKAAAgAEIAAAAACAAACAEEQgBACIAJAAAAQgAAECAAIAIAAAAABAAAAAgAAABIQAAAAAQAAAgAACYQAgAAEAAAACAAAACBAAgACAAAAAAAAEEIAEAAAEAIAAAAABAIAAAAQAAEAAAAAARAAAAAEEACAAAAAEQgAIACAABBgIECAIAAAAABAAAIQCACBAAAgAEAIECCAAAgAAAAEAABAAIAAACGAAgACAAAECAIAACEAAACBIAAAAAACEAkAIECACAACAAIAIABAQBABACCAAEACgAAECAAAIACAAAIECAgABEAABABAAAAQAAABBAQgEIAACAAAgAgAAIAAAECgAAAEAAAAQQAAAAAAAAIAAAgAAAAAAAAAAAAAAAAgAAAQAEEBiAIAABAgABAASAQCIQAIACAAAACAQAFAAgBAAAAIAQACAAEACAJQACACAAQEAAAAQIQAQCAAAAAACIAAAAAAAAAAAAAAAoAACAgAAICAAAJAAEQAAAAIAAAAAAAAAJAAIgIBAAQAQCAKAAAEAAgAAAAAAAAAQABIACIACEQAIAAACAAgAAEAACCgIAAAAAAAAAIAAAgAIEQAAEACAAACAAgAAAgAABCAAACEABAQQAAAAgAAAAAQAgAEIAQAAkAAgAQAEIkAgEACAAAQACAiARAIAAkAAgAAAAggIAAAAAAEABAAABCAAAIEACAAIQIBAYAgAAQAAAAAAEAAAQAAAAEACAAIAAAAAgAARAACAAQAAhACEBAACUAkAggBAgIAAAQICAAACAEIAQQgAAAgAEAACAQACAAAQAAEAAAAIAAAAAIEAAAABAgAEQAIEAAAAAQEBAEQAAAACAEAIAARBAEACAAACAAAABIAQEAAAAAAAIGAAEEAACACAAAAgAAACCAAgAAQAIAAAAAAAAEIAAACAAgAEAAAAAAAAAAAEAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJAAAAAAAAAAgAABAAAAAASAAABAggAACAARAAkAAAAAAICAgAAAQCAAQAAAQAAAAAAGAQAAEKEgAEQAAQAgAAAAAQgCAAAEABIAAAAAAABIAECAAAAAAAAAAAAAARAABAgAwQAAAAAgEkAAAggAIAAAAAAAIQAAACAAAgAABBEAAAiAAgAAAAAEAACoAABAABAgAAAAQAAAAAABAAAAAAAAAAAEEAAAgBAAAAgAIAAAQAQAgAAACBEAEAEAAAAAAABAAABAAAAACAAAAAAACAAAAAAAAAAAAAABAAABAAAAQAAAAAAQIAAEIABABAQQQAAAAQAAACAAAAAQAkAAACAAAAACBAEAAAQAIIQAAAAEAAAAACEAAABAAAABAAAAQAAAAAAEkIAAEIAAoAAEIAAIAgAAAAgAAAAACCAAAEAAAAAAAAEBCEAAAESAQQBAAAAACAAgABAEQAAEAAAAAAAAEIAAEACEAAAAAAAAACAAAAAQAAAACQAAIAAAAgAAAgAAABAAAQAAAAAAAAAAAAACAAAAAAAAEEBBQAAAAAAAABAgAAAAAAAACACAAAAAQBAAAgAAAAAAACAEAAAAAAAAAAIAAABBACAAAAACACAEIEQBCEAAAAAAAACIBAERAAAAQAABAJACAAAACAgCCQCAAAAAAIAAAgAAAAAAAAAAAAAgAAAAAAAAACAAAAhAAAAACAABEAAACAgAAAAAAAgAAgEAAgAACIBAAAAAAAAAAgAACAAAAAAAAAIAAAAAAAAAABAAAAhAAAAAAAAAAgAhAAAAAEAAAABAAAAAAAAAAAAAIBAAAQQABAABAAAAAAAAAAAAAAIAAAAAAAACAAAAAAACAAABAIAAAAAAAAAAAQAgAAAAAQAAAAQAIAAAAAAACYAAIBEAAAAAQAAAAAAEAQIQEAACAAIAAAIAAAAgAAIAAgAAAIIAAAAQIgAAAAAAAAAgAAAAAAAQAgAAAgAAAIABAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAgAAAAAAAAAAAEAAAAAAAAAAAAABAAEBAIAAAAAgABACAAAAAAEAAAgAAAAAAAAAIAAAAAEACAAAAARAAAhAAAgAgACAAAACAAAAAAAAIAAAAAAAAgEAAAAAAAAAAEAAAECAAAAAIRAABAAAYAAAQAAAAAQAAAAIAAAAIAAAQAAAAAAAAAAAoAEAAAAQAACAAEAAAgAAAKkgAAAACAAAAABAhAAAAgQAAAABAAAAAAAAACAAAEAAAgAkEAIAAADAAAACABBAAACEEBABAAAAgAAAAAAAARAAEBAEAAAgIAAAEAAAAAAAAAAAAAAAAAAAAAAACAAAACAAEAAEBAAAAIAgAgCBIAAEAAAASAIAAAABAAAAQEAAAIAAAAAAAAAIAAACAAAhAIAAAAIEAAAgAACAAAAAAAAAAAgAAgABAAAAAAAABABACAECAACCAAIAAAAAACAAAAARCCAAAAAAAAAEAAAAAEAAAAAAEAAACAQAAEAAAAAAEIAAAAhIAAQEBAAAQABABEAQAAAQQAAABAAEAAAAAAAAACAACAAgAAAABAAAAABAQABAAAAAIAABAAAIAACRAIAAEAEACAAEIQQEACBgAAEEAAAARIACAgAAAAAAAAAAAAAQAAAAEAAAABAAAAABAAAAAAAAABACAAAAAAAIAAAAAAAAAAAAAACACAIAQAAAAAAQABAAAAIAAAAACACAAAgAAAAAAgABIAAAAAAAAAgAIAAAAAAIAAEACAAgAACAAAACAAAACMAAAAAAAAAAAAAAAAAAAIAAgBAAAAABIAAAAQAQAAAAAAAAAAAACICAQAAAQAAAAAAAAAIACAAAAQEAAQAUBAAAAAAEBEAIAAQEgAIAAkAQAQAAAAAQEAAIBAAAhAEQAAAACEBAJAQAQAAAAAgAABAAEAAAQBACAgAAACAAAEQAIgAAgAQAAAAIAAAAQCQAgiQAAAAgBAAABQAEAAShBAAhAAARAAAAAAAAAQEQAAAICAAARAIAEAAAgAAAAAAAAAIAAABAABAAAAAAAQAAAAABAgAAAAAAEAAACEAEAAAAAAAAQAAIAAAAkAEAAAAAAAEAAQgAQAAAgAAIgAAAAAAAgAAAAAAAIAACAAAAAgAIAAAAAAAAABAAAAAAAQAAAgAAAAAAAAIIAAAAAAAAAAEACAAAKAAAAAAAAAAAAgAACAAAAAAAAAAAAAAAAAAAAAAQCCAAAAAAAAAABCAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAIAAAAABAAAAAIAAAABAAAAAAAAAgAgAAAAEAAAAAAAAAACIAAAAgAAAAQAAAAgEAAAAAgAAAAAAAIAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAIAAAAAAAAAAAAIEAAAAEEAAAEEgAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAQAAAASAEAAASAAIEggAAAEAAEQAAAAAAIAAAgACAABCAAACABACQACABAAkAEgAQIAQAAAAAAAAAAAAAAABAEAAAAgAAAAAAAAAEAIAABAEAAAAAASEABAAAABAAAABAAAEgAAQABAACAAAAAAABABAAIQAEAAACAAACAAAAIAAAACBBAAAAQEBAAABCCCAIAAAAAAAAAkQAgEAAACAACAAAAIAAAAAAAIAAAgQAAAAABAAAAAAAAACBAAAACBAAAAAAAAAAABCAAABAQABAACAEAAAAAAoAAQAAACIAgBAAAAIAQAAAAAAAQABAAEIIAQgAEEAAAAAAAAAAIBAAEBAAAAEAQABIABACACAABEBAAAAIQAAAAAAIAAAAgQAAAAAEAAEAAgQAASAEQAABAAAAEABAAAAgAEAAAAAEAAAAAkIAABAAAAAAAAAgAAJAAIAAAIQACAQIAEECAAIAhBAACIAACAAQAEIAAQAAAAACAAQACAACEAAACUAIAAAEQACAAAIACEJCAAAgAAEABIAAAAAAAAAAAAAAACAAAAABQAAIAAABIAAIgCAgAEAAhIAgAgAAAQAABAAgAIAAEAQAAgAQIAAAAAgAEARAAAAAAAEAgAAAACACAAAAAQAAJAACAAIAAAQAAAIAABAAIABAAEhAAAQAIABCAEAAAAAAEQIAABAAEAAEgAAAIAAAAAEABAgBAJAAAQBAAAIAAAAAAAAEAAABAAAiAABBEAAQAAAAAgIAAIAAAIQACAAAAAAAAAgAAAAAAEAAAAIAAAAIAAIQAABABAAIAAAAEIAAAQhEAiAggAAFAAgAICAAAAIAAAAAAAhAAAAAAgAAAAgAIBAAAgQBAiAAAAAABIBAABAAIgAAAAEAAAAAQAAAgAAAEAgAQAAAAAAAAAIAAAAEACAACAQAAgABAAACAQAAAAQAgAAAAAAAQAAQAIEAhAAAQAAAAEAgBCIACAAAAAAKAAEAAAAAEAQAAARAgBAAEAAAAAAAAQAEAAABgAAAAgAIEAQAAAgAAAAAAAAEAEAAAiACFEAEBABABAAIAIAIAgAAAgACAAQAAAAIgAAAAAQoQAEAAAAYAAAAAAACAAAABABAAAIAAAAAAAAAAAAgCABABAAAAABAAEAAgEAgAgBCAAAAggAAAAQAAgAIAYBAgAARIIAIIAACAAEhAAACBIIAICAAAQABAQAAIQCACCAAAAJAQAgAgBAACAAACAAIAAgCAAAEAAEQQAAQQAAAAEAAIEAAAoiAAAAAQAAgIAAgAIIQAgAgAAEAIAAAAAAAAAAAQAAEAAAAAAAAAlAAAAAAAABAAAAAAAIAAAAAABAAAAABAEAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAEAQEAAAAAAAEBAAAAEAAAAAAgAAIAAAQAAAAAAAAgAAAAQAAAAAAAAAgAAAAICAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgBAAEAAAAIAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAQAAAAAAEAAAAAAAAABAAABAiAAAEEAAAEAQAAAAAAEIAAASAAAAAAEAARAAAAgAAAiAAAAKAAABAAACAAAAAAAAQAgBQAACAEAAAACACABEgAAAAAIAAAAAAAAAABAgAAAAAAAAAAAAAAAAQAgAAADAhIBAAQgREBECAgAAAAiACAggCABAAAAAAECgBAAgQgAAIACAABAAEAQAAAQCAACAIAEAAAAUAAAgAAAAgAQAUAACAAAEkAAQEIAEEAABEAEgAAAAAAAAgAAAAgAAAIAIABACAAAAAAAAAAAAAAEAECAAAAAAABAAAABAAAAQAAABAABBAAAEAABAIAIAABCEAAAAAAAAEEQAAAAAIgAEAAAABAkQAIgACAQACAAAAABAABAAAgAAAAAQAgEAAABAACAAAAIAIAAAgCBAAAAAgIAAAACAAAAAAAAAIgAAQQAAAAAAABQAQBAAAAAAABQAAAAAQAIABAAAAIAAAkAAgAAAAAgBAgAABAAABBAAAAEBAAAAgQAAAAAAAIAAAAAAAIBAAAAAAAgAAAACAAAAACAEAAAIAAAEEAAQAIAAAAAAAEAAAAAgAAAAAgAAAARAAAAAAAIAAAABAAAAAEEAAAAgBAAApAAAiAACAAUBAhAIEACAoAAAAEAAACAAAAAAAAAAgABAAABAQEAAAAEABAAAQAIIKAEQgAACIIAAAQQAEkgiUgAAAABCAQAAiAAAEAIAIEQAAIEAgiCAACAAAABQAAIAAABAIAAAAAgAAAAAEAQAAAQAAACAEAAAgABAAgAREAASABEAAAQIAAgABAAAAAAAAAAAAAgAAAAAIAAAAAAQAFCAAAAAAAABAQAAAAAAAAQCBAAAACBAAAAAAAAAAAgIAAAAAAAAQAAACAAAAABAAAQAgAAQBAAQIBAAAAAAABAEAAAAAAIAAACAAAAIAAAAAABIIAABAECBAAIAAAgAAAECAAAAAEAAQAQAAAAAMAAAAAAEAAAAAAAAACAIAAAAAAAAAACAEAAgQAQAgAAAAQAACQAAAQQAAAAhAAAgAAAAAAgAAgBAAAAAAQQAAgABAAAAAAAAAAABABAAAAEAAABAAAAAAAAAUIIAAgAAAABAAKAAAAAAAgRAABAAAACAAAAAACBAAAAAAAAAAAAAACEACAAAAAAAACQAAABAAAAAAAgAAACAAkACMAAAAAAAAgAABBAAAAAAACABAAACAAAAAAgAAAEBAAAEAAAEgAIIAAAIQAAAAAAAAAEAAAAQAQAAAAAAAAAABAAABBEAAAAAABEAIAAQAJBAAAAggAABAGAAAAAAEAQAEJAAgAQBACAAAIAABAAAAAEAAAIAEAAgAAgCAAAAAQgAAIAQBAICCIAIAAABQAAAAACAIAAAAABABAIIAAEAQQAABCEAABBQAGAEAhAgAAABAACQgBACAAQIAAAAAAAAEAEAAgIAAQAABAQAAAAAAAAAAAAAAAABAAAAAAAAAAAAAFAQAQAAAAAAAAAAQAAAgAAEABAAgACAAAAAAAAAAAAAAAAIAAAEIAAAAgAAAAAAAAAAAAAAAAACAAAgAAAAQAAAAAAAQAAIBAAAAIAAQAAAQIAAAAAIAAAAAAAAAAAAAAAAAAQCAAAAACACAAAAgAAABABIAEAAAAAAAAAAAAAAQAAAAAAIAACAIAAAAAAAAAAAAAAAAAAAAAACAAAAAAhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBQAAEAAYAQEAABEAAAAEAAQIAAEQAAAEAAAAAAAgAAVAAAAAIIAAAQBABAAAQEAIAgAAACgAAEABAAAkABAAAAhAAAEAAAAgAIgBAEAJAAIIgEABFAAgACAAAEAQAAAEACAAIACAAQAAIAEQAEgAAAAAgAAEgARAAJAEAAAICAgJAAIAAQARABAAIIAAAAAAgAAICAAgAQAACAAAAAAAAAAAAAAAEAiQACAACAAFAABAgACAAJACBAggAAAAAECAAAEAEAAAAAAAIAAgACABQAAAEAEAASCEhAACkAgAAAAACAAAAAQAAAAAAAhAAAABAAQAAAAAAAAAEAEEIAACEQAAAAAAACBAACAQAAEIAAAAABAABAgAAEAAQAQCRSAAAABAAQACAAAAEAAAAEQARAAAIgAAAAChAQQEACAARAgBAQAAFAAASAAIAAAAlAAgEAgAABCCIAAIIAEACAACEBBAQCAAAAQQAABAABAAAAQAIUAAACAQggAAAAAABAAAAAgAAIgAIQAAAAAAAAAAAAAYEAAIAAAUAAAAAAAACAAABAAAAQAEAEAAEQAABAAAAAAAAAABAAIAAAAAAAAAAAAAAAAAAAAAAAAAASAAAAAAAAAAiAQAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAEEAAAAAAAAAAAAAIAAAAgAAAAAAAAAAAAAAAEAAAAAAQAAAAAAQCAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAIAAAAAAAAAAgAAAAAIAIAAEACAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAgCAAAEQQAgCIgAAoAAAAAABAAAAAAAAAAAAAAEBAEAAAAAAAAAAAAAAIAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAgAAAAAAAAEBAAAQQAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAARAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAABAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAEAAAIAQAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAA=";
  var PROCLITIC = "IYAACJClREAAACVhpQhJCgCpEEgQAAMmIhgQYYACiRwAAinGKmACUmgSAMAiAEpIpBVAJGABCJBJANSBgAIEYBEmNSYKkUSKhAAiSQOAfYrlrAoLHyCACIhIAAU1BRBAJKFEghAKkARFCEkFBpIVgAgBEzwIkyOVQrMiSTCAmMAonQAIJIAQEgBIIAII4KTQCGAkKoWCAaAgEAOgQExgxgRAAGBBAQHqFSgIBAJH6AAEBYxEhiFUMIECYRABwKRClgRIUIIZERAgJA0BCgUjOX6GAkAgABBIEA1QZKNUQkIGAA0gQAlAAEAOAiEDAACNQBWQAABgkQRBAgECCEKEFgiimBpAAERDBCBACGADiIBIYiQQh8QFBKZAQYDGAoGGAJEITSgBCMgMkhCAYOIzgJUVhTBoDR5AQIEkAECBiAgEFCQGJCQRSghVAhAkhYggQMKUhKRAU8CGDoYCMnPAgCFCmACEIJxgMCABYEMCIxQXoBigALRQCQpACAcKAKAkRAAGWIsCAAMIBR5iCGDswa0mQwD84sJIAABHCBAoAAQQiCBNAGYMgqpQBB4BC1RxAkCBInHCgAsREQQSEdAUoQUqRSFK6CIQIlCJhECggKgIRgAiLAKCFAKGgEQkREpFQJBQo7ACCggJBAAWAAEhIkQQMwgAEQZAgBEAgC8KjUYLAHFBBAgLAxQQhCMkGGpICKEQgrgEEQWIcSkyQUoCRaIUgBXEhFkACEIUqUABiNLMJERoSQpIGJcQaoAdwYTAkiQTOCEAAgQEBgAUEUEFSAZBKxUkQQGkSABiIEIEwDQAWADAIAZ0EKQCiCEDIARGwpRgSNAAoDQolkxYAA6AhAWAkhAAgAoARYBQESYAejEAAgAAAESSSRABCACAJA0oQACYCAABEEAFAIqEIMChjQJCICVxIEIoMQFQwhBwDCRCQAZVYxBiECQAQIjCRgIEBClMClCAKhIQkFkokgiAgJghIxEANGJAggBwACGp1kSKSMpEAloCIQ+UgAQgAuFOAKAUQwmAAAAAFIJCCAEwAAEAIRIbSQQQFEwYG4IEoBQsPmACIABUlE1ViioZcAAgSECQCAGIJAARkQASQAJAJAAISAqyYAEWEEAIAtU0KgEgAAIEFFAOlAQEIA8MDhAgAAJYDIqA2gMhVa0FxjBMMQIAjsoCFAEQJJxUgECgiADxCSSUEiBUQEUkgMUKFIFVABEVWUEgEgAAQiSCRACBCAcKklDKRAgRYRKJhIQQoRMYEQiNic+AhQRAFIABAQYAggUqA4iCAOAICCLgBhGggAoIUAEACjUA0hTIghLBSQWDAiUCMEYCmqMEAUAykUoBQHaSqIAQAAJMAAAQBLQIEEEskMAAVRYEAYMQNiCQAEWUAEQsIYUlAQ4hEAhI4CsghEhEICigAgAiUkQQFChUAkoRCQAhQFEJIgEITCCiIQWAEAgQiAAIhCgAEgAaAAo6gUQkDOkUQAuqJIBAKagAYCMAABAqA6AoFINAABAmiAwYJASXJhKgCABEICQoCwKQBN5EICI5AUKFZIAEWCg4CFFBBkJD4DKBkpIMsINFIKAB2RIhYACg5AQQABAEQIwmEgLgAJAYg2SAIHEEiEICdYJIkjlaGALCTQAFAEGESANKVUGEAAKqgASqgAQiQkBAkADJICEKUDYACREFQCIgNOgiBAkqRAAwfCUFjAkBIIBBVEKAAIFiRWpAZDiUEAACCAiKCQASIiKQYAJAEJnMAkQEAFWdLgA0mNClYlFAhOCAKIAgEABIDgCIboCmiXcGSCBEAKMGAAIMgAdASgQAYTKGAAIFIAIQhACUSIwACRCDgkAEIaBDWNBiAEABAGEbkgEPDIQOAGGEBAyJQQYwBhAEgFSAUACoQAgIgAAUbUhRAFGGIAJGRIyAAAkkJOgAgEAYBaRQAZoICEBaSUCApCkKIoGwhCIJIiIHYAFEJAIQY0SAAwAASjASRAADESICAJJFJVTACAGEJCtAQAUBkwoEAIgABRCAAJCIQCmGiBgCgEAQgQIFjBpAYHgmEAZEAUAwYKGAkmARkRIIAJOOFBAoTYLihkBEAtFIRAYOIAZoCBoigUPoCwDAYwCoADwAECygICEBBQQgKQAQgMKbABkQBICAwx7AdIAAEEQBEjmGyCowhgDViEEgwoSAoeQAJeoAkfxPEMGCQGwIQDwggLQxgAAQPQQUGTAxqWQKASKPAUBFKBGDDBRAAJAK2ABkDLD6QRSglAkGUoCIgMImAKQJgHIyAJAcoiESQ6ABDEHVAABSBSHSI0GICMQAhUBMJEAgIIEwAhAAI0MoKlCygACUIQEUAIyAIAGgCgANwCIghEgIRBLAkTFBAEgAEESRAMEABEQACCABhAYEVE5IGACJBQCYKADMKAAiaCGpUAAFRYdkSRL+1yZJhDg8kSSFSiAmIxhJAhQUEQJCAgIgQiCIBJACEEAwVBYABApBAWAiCFCGiGYJFogiMCDABBIRJjEkCABJAACGAAOalYQgKAZSAQRiaAKCEMAAICAAqAAQUACIAgJIEDmISAlkAgDIjEAB0gAwEERICQASUAIcAsgotQACRgaFMQIUgQBAoIR0IABbIAUEiGAEAApEAIEqkIIAIADAAAAABIYiKAg4IgigAYIAIIJ5tHYGBghmAAAAFAEA3YAICChAGEEAIgyCQA1AAIQsiEUAQcQEoIQAgBEOwQEhIUUZAkAUAkgYwAIIAFCyNEQAjBMABAQJEEIAEECIIEEASFGQCkFz0ACpQAAIECaQlBBRIQTgJCAIAERIAFCBAACAIMEJGSJAJAwwIAAACJuUIFIAyICIMEAwGeAYAMIkAAACGCIBZgMxCAWZCEgEEEABMgIBAIAAFqYgkEBAhBkJBVAUgAJBAFxGnARMAhEmQBBIRIAApAiKABARSZAqAFgiP4+PHhAKcJUhAAMAIKMQICDVCEAEAgECkQgBEiAEkUEaUTAKRiDIArG5CakyAAxIQJtpACREBlKBmQwCTSIUCCkEhAUHBAEjMgFAADSgAQV0MEECLhMnoSJQFgAAUAIDICBQKAECIwAIISAgAWBRAiHAAiIw1DcaKJiwBCZAApMAoAAJzQIRJISAACASAICBAgAAQGgUgQJAXggAigAwhBSAEuYAVGBQIAlBg0ZIzBCALTEAIiDhKEAAAAAAAARAmEYAIPCwgAgCjBACBsEDAREEQNQkSVQMggYAgKgIABpRBUikiGwQAGhHQWACOSiCAhgACAgBEigIYKgQgAAOAENAAuiKAgkC0KQBAQIAgACAAEAEpUXBSIBEUgAIoCzEkAAICACtMKAAEIIAQQIAAKZQhQEAnAkIQAC4CghBgQCgjRAFKYQAQKCAAwB3JAQIABkUMAAGRCBhAAgiYcUECIBCEwgkASgABVUkKCqOhCCAADBICBCgERAlWAyhCQEKAgBAAQDQBGGBACoOAQYQljBsAAFCgAAmQDaCkiAPAQBIwKEoAYEYEgYGAuGCUFSIiEQqAkFAgRmFJhgIIIkhioFI7jwTKHEEoDSBCBRmgmgABIgACuJQGBlApCRBgJOBnQAUDASaBhAgEEWIEwBoAFXACUAkEApkhQEUIOEZAhKrANAsiR4AIMHDCQsBBZAERRFFBAwJABBKBIAiSAlEAtCCnAAaACCJBoLEECACACAkBZWOBgADDCrFGKNADhArGAgAQyDQAIAgAAgoiAQGpHBIIgJUCQCAA6WUICCBBAknDAAJJADgcsI4AAYuBUAQBGJhBKBgMEwFE2EBgHBkgAAJmeEAJAilSiSAQGpCAaYSAMIGUzABIQAPwEoBUI4SlgABAQTKohECEVhABEIIBUIUISsFhe0wQKClDCEUkAkFEgIY2kKhmJJoEABBICLASE5UIABGohNAACSGECBgiAwESA9EcAAIQACAAAERCAoJkIAQAgQAnISCR6EEImgCUKNQsSIIghAiAVgLCUAEiHiqIAQIIqCDQJYIAKVKBQkCFgK4SAgEoRQBEcAqAqQFBMYQOgCAQAJfgokhCJEAFAmAAIEEAC4MAIVAAAhJAGAQWAQwI8OAjQEABCIJQCiEBEiACABJIAAQxIQIDwIaE4mSYFywIosBiDYMKQYNAQZIIYoYABDgKCWM2gRQIQLBQOBqQiLoE/EB4ABAAEUGAESYCBgogX44MABXZgxTBSAgBMBKIhMkBhyKmHCBEGAAQohIUgciIwCUBIcgCQQvQSoMBJEQLwQgjgASwCBBQACQiAAQJDhGkVgCGCCBIbEgBIhFAxACABQBAIcBUCjHKZKYSUgIAAgggBEAIMDB4DIDMIsxICIooQRCSAeFAQAkQAlAAEIBiiiEwABRGKRAAgAJEUiFGABIAIAIQAoQQAARICAAAAKAtCigEiQYDuyAIAIgkWQCQghBEWgDkAAEBAAAoAEBQqCAEAmGEMgQIACA4EZIFAkEAAMxCAZQphBkBIQJACDEggmBEEAMkRKhAAAAASAAmABAAUIALACZEDK2BRGIQABRACiBgIQJoCBIAAAqAhLagkNDBMEAcx1AEiEAERECECARAEIhghCIBECgwgARCAAAIEFgKYAKEI4yAG4JIE9ACCGMTiIIApApQMqCIaCRLBUUAglgMBUAEkknGCQAEAhChAIQEAFAEgBFAZgQQEABQCCEFAEVWVohALVkRAAAGQChAAECRAEKERGBgECAKUBBCKlgACDACNAUAkIgRAAJWQoQAhAAoAEKBIEAQAF4EAQAAQhQAEBkARREgCJRgBA0QDQQIKAIgNKBAiAFAQGCQpLKBAEAIIkqlSABIAZAWAMVAQBCBggAAAFEYNFACAQQCIoiQEiRCiFAAgQUAAAMACSIKDQDCCkgIgAjRIEA9EAhQCAEBEAIFxGABUgYDACcAMAgQAwQySBHQCQAgACIACApAEAMAJgmICQAEiFFBJMxCSUCwBIAiCDAQEnApgQBJRAQQBhRaCSyJKEBIsBBAABBaYlAiQKKD0jGCgBAiBBYgJFEEghRhgiQAASAcHgyIrFBS4Cok5BCBdWIEKBEhDCBCoAOJhQBAkAAE0wAgCEAiLKQVAARwwAEWYAgAQRAAAQAJyYBBQAAEQQIkAYYECGABAg1wgBIACgAQABQBgIEQADAxCAMkAYAFJBIpSsDkhU8AASIgyAJAFQAYAwQiACyAABYIQClACighEgEoAxQAkBAEoWCCADAAABBCIOQKsRIEBQRAEACMgAItAVgEAIMiAJGwYIACYQABASBQCwAhQFCAIKQgaA0wJCkABAAFQGAQAKCBCEIOQgCBEogkQFgkaUAKwhGMKFSARAgJQHNQwBi6gCmaSIJFjUIPQRQEJIBgUYAYkWiktBSAAFKSAnFCeKAEohEQRcIAAQlyAKEAigiEoCEAABlBGgQhCQTMgAgJBKAUgQIhS0VmIAEEBMCSiADgoDIACIIHUkChkkAqCCNIQrgACMdAJoAABMIKFVDojKSQhoICQ1UAAAYiysKAIEEcIGLJUgCBIAIlCQQCCUAghZCiADBGJdbGwIKGEAVEFAQQAGRSJA4AgSgEEBAgrkkCQA4ARIAD4EArBBQIAIMeCAoMIIEhAOkBNNBSuwtEggIJECxACBgQAWEAE0AEFAJUAFAAiEQgIAYAgKAoACIP0UCBFQAKEnAw7GFEiTIbEAISBoChgVAoSUgIQCQAVEWCoh+RAUk7MH2YgUsIiIFZwgBRQEhkAQICoQIQAgBBAABAUjIQJAAIgAEgJCIKQAUhCBAERIgmAEQRkBoQAQkIHBGgABQKABoIQwkgGMwQQBtAzFJBAiAJIkgBE2EEkwSxoWBTUBMhAUoEACxCAIIJAiKMUQgqhAAISIEEBCNjAAEbAAAKwbUUoyRoAAFKCEJAGIIBCTAiB4nY4QACgAAB5JIhCikAIGIAJQigxBQoQCAeQAEhACFQFNEEAAHgIAQICQALCZWEIDVKAoKABKgQIIQKBSRAAJQAGwg2qwzAQgCEEgBAEEkEAl5sFERkIIEiVJTicgIBghaQhAoBQ4QEbICEYAEJAhQzZAQVCygAiaIQEkgCApMBUIwxCjGIEAAAEFgSBggQZCFASESJACKAKCJAoCABHAYACEgyiBACECBAAAiiksxMIYaAoQgIXYOyBChAEIQQIAwVGQCmEmIClkCCSkFgCIEWiBkSBAcwgEUAUGDASARpgIhCWIgGAEFAAEAgIAkqSIYoFEAwRAASRAmApowiVDFQgQABS4AaaNQFAlKCILADCAgwBhAAMEIEIFYiCAAFCgiRoAQgCqVEkkBABWxBSASAgRBICyEIBQgQgShtBACDMEEBEq0pAwhgAAQAo04ENlBFRARSgBQAQgMhEAdiKgghEZMBCIoGVFAhYCIqEGICSYEmyRChIAAhLkSFYBEBE0gLAEEIQmABAFEQAgACAJKQQIUACiEUCAAAgEJIlDASKDEQI1MCAEIQEIABAgQJGUAALEAAIAoCJgAABAFgghSAgQAhICAVqBCAgAFCgAhBQBASsgQQQgoQRBBACHEZEeUACKDAAYlgpYTQAIouJBiCEAEABSOIwoAAtSMGBggSKACKBQAAhDAgAyiIaSgmRFIaBCQHAEBILKAQcESIAARQIoS7BQCyIUASgEgAoICggEUCkG4ABgpjAEQAgKACChUgFABSTcBEEgQREoTJDAgCCQNsCAFW2ACgxCAAGjBQEEEAgApjyAIKgUwBxgAADgiEgAUAAJAZGIQRhGTVgiIQsCREFwIIECBAAQghBJFiQhQAC4UDAUDEMEBNSQgEiTRjQBSUAAAQDCYKQWqAjMAAIADRMiwHBiBAgACAgIDAiCARCCwAWhQVYhSBBQFIlg1wlEUBZAWJAqKVEyQyEQlAbBQMZQRBGUDJ4AkCGJIASACEDAADkAgEAQrIIgAISAgAwIyEYMIABhAABBQADCAg1IEEiADgkFEHAqCKwAGUACABJMyhAEECAQAMBCEFIFLxwgFYxCSIICEQQQUyAACkYAAIAMEyBpcyahlAAThEUIDWBmWSQQTY4FcCh+CEALASUDeQJdY0CDqAjAkAEBAQBIIEEAADSAAsAiQIgASgwEAQEgjKEABEAB0AJQgSBhEQhAEFSKC5EAMCICAUCAAAByDCOgBAIj8iQwACSAGgIAAMCEQETMU1CUBDYCiJsogIhsRRAQgAqSAKEVCaoGiIQCgIgTCDoIAnRSumkRRMDGCIyJGIFUBQYAACVEJeAUBAKTQEyBKSolIECECASAQKSBiIAswiEgJAEAAgdoEgCAgGEADBAQCKGARCAAUUVMAoQqQSAsAAgAkgYAghJh8jIJPiCaEIACQCGhQOAWBQKIgBAsEBMECQIJQCFiARqgNAAGQBo1TmyCFIAkNEpACQCkRwEIGCIIAgBAAYMRFYyAZkZVoA4A0QpkAqAmgIEAEUaA4CFIAAwhBQYkBAEAQUZIAAgaCQgBPCAIACABEAAIOyDAwKGABEIiglAAjRVSAQAWIgSAGImCBMkQGOCuCBAgVAGGJAYiOQEgIYzAABg4I/KEACAmxcgAYiYhGgYkAAAAAgIaAJCABBCEIiAIhGAkAEAIkB4iGUGBIlAGkCAAAogExWBkACAETELEghABABDqgMSgAIAAMk80UIFQkAShhDChSAShEAEKQAClhSAkEzEBEAAAAAABIgAQcAHDNAAQQAESQDTCZIgWqUgGREQEhCASIABoQYFxAA4AA0AAKAUCgSKUgUEoCIAJMEFAGQwCAQAUobICrDEARggWbi0oAQAAIBAAAIAAKgKQEhIkyFDKBpKAJFCIAEHwwgFUpIEWBQKgBwFAEAgsimBAVoiQYyVBCRAEAoAJQBACMEgBAScIoABAiSEwCCAZBgBhEkKEoRWAMKQMQDZSgU0KIRFEJAIGQQF9uCgRCUwowSjAYAAiooKyIoIcwBAS1AyAjCMWkglGAIA1AmQIoIAJqDIBRQJAGQEQ0eQAA6BgFBGkAACc0IAAGFI2FUYAgDQAkQISQARKMAoQ0AMQiJBAqABoAo4yQDIEQBUIJAAAhqYZBUhQCAgCgAAJKCCCjgYqEAYJEQAEUCAAgAUAIOEMqIEGQcQCAiQDFqIBoKRNEFJMQTAAAhQBgIACAFECUEwbEnEAAggIIAkQtCCAgCgCJACAJEBTAAALihiuBEpaSBBAAGCQMgGMQAMgCAAoABgAgAgAiAICgEQAhQQBEEUUhAMDDBCBQgIWABAwspIDCIgKJAIgJDQBAQmqhLAAcCAgCahqCpJAsEwZIYJBNQuCCQiQTCCSgAIAHkiFJIUECBAG4BBCAAAKADAkCxAIAAACkACASYiAgEACABCIACEEAEgTgUhJQRCkQxBiYUjghRAgBOAUiCZAiAogEJQAIKAOQEQIogEIA0BIWAKEBBCCCgASAUGQECkABAAHZoIhkIRIJBbEAAAIAENJSQUgGoGAIEIQRAAAAKAQgSEDFFYgIIhggaKYBQMAQgAyQCAAUQEIEAMhUUgnVLKYSBgrBiBIVLEEI1JokgACKUwgAAAQAkEoGVZgAAgsAMM0CbIyUIqgICIAIAKBBcIkAQEIRCYvLpGfSECkZgEgAkAyMgcBECJS2iLEEKgAlAAIAR8GOU7FBAjCgAgAJmLCFmASGCMGEQIENCBIgMBUQECUECCAAzKIQgKIZAA0gFAspchHFQUQBiCixWJyDhTGwMICoIGGEAKIEClMAIbCASABAG1RhAqBYjEhEBAIAgMAIIIACBEoJCNIUOAIUCgUEGACFFBEowAAARAIkBiSCFGggIARgNCBBlASBoYCQYIgAAQjWIkMqCBOyImAAAghwAmQAJAhEYlApAAChisIQIIwQQSAAIAFAFBQRBEDBJIoKEAhAFCiCBAAABAADCAEAAAEBgNgIQoAQwFBENJAQWQATQhBQJAEGBYgAEVRkACAABGBIACAFEgRIhhAIJkJkGEGKIADCTsQAkBRIMiSBBBxQCFgCBAABQFQITCAgREACBECgIEqAjQCRZABERAQEdQIESywBkpDDIDQkoYpQQMD/v0k1RGQUoaAIAkAACAgwDJAKoDAMBpw1ZBkADAMhUIUQCEAiICKgCUEkgQCAIFtQSHAhAIAEVFIEIEAQTibhAIqIDECAAiCAAQEoDAQkAkTLAKcgj6FIBCSSgAEkgqSCEIAQAAKCBEQEYAIOSaIJCiA8iAAQABQI0xgGRYGgUMGEUEgQAEDGCAVAQBKAAAwERENAoNAEACIEQEK4EAABVCxoqEBTBABxlBAAUNRAAQCCBIQgQkGKQACDAEFCFIiiQxmlAAkMAKSVAAChQgBRFIJUkUICimIEgSQRQGQEQEBCIkGUUACIGUBgMQQIsJqsSqAAGihwEIARqQkAKEJBQBigNQAwBQIgCoYIAKADElABAQAQCABIAExCAIWhFAhEQiACQpIEhEJACpkA0IMMBuABBAADZgAIADQECCIMqAQQEAABIBgpjASAMqQhhIgYGNIghQhAAQFAACiRAACBEAKAIAEBQEIAIFApVVIghSIg7EoCmECAWBAwhIBBAC2qyIICCIEEACMCKhQJIAwiAgEABYQRFIKKSQAigBARCCCiwoAJUVIAArBQEESIAGlEAAEkYkBFkkgGirICsgAIADoQskBgVBbHJIECRQg5BAgUASYFpkJwIZgEQQZBRokAQ5BsBeKSKkYTAzICAhMCUAgRAAAAyALALECBJEAAnKoABNAClaKIQIm6DcgEkMjAgIJQBkgA6QQ4gokM0hZgcbEdIJOUFg5BA1EcaQABMigUABAQYABIACAoFghQAIgKCAEDSwABA4BJAgIAABAAQ5QAYAAAgojKAEMBALAQAAkIAEEgQAMAFICAIMiQQhAAQAAAQBAEDIYBAAACkiEMEARBAQCAQiBAMLAjIChoMhkSBkAgAIAg4JYEIQQMAJJEgAGQAAoaDIwpAIAAQQQUKAYAABkgAASAAgIo8ASAEYGQBUCiwoRQSQQgqjehAjCAIAASQENFIIFaAAQAQIDkNwEgPXBFiKEoIIDQQVADI6QAgABIIECABGkQQABIC+Ig4xSgIASAGBQAlBQAEAQAIQA4MYCQCYMABEAgARGIlQQBQEAEChXxLACRCBkYBgyIogAARAAQA4WAEmHhDQRwKISsQIQIgIoIABRBWhBACQAgAQBSSJgKACsIIACAEApICBQglAqDKmEKCKAEKabQCgACQJZAKgDoMCgYhlAgdEAIGQoCAbRKAYAFgqQRSUGAcwBRoAJEqcVGAYhQhABCBYgAQAMUAgJFkoQQhCHnA8UThAgAAACCDAgQQomQDAKi0MA2BJEBBAqQAhqhKcIJgACIEAAICUQCaoCADClAkqAEkhACoghKUhFKjQAgAggoiJfCWIgCQoGDGAFCBEhgkKBUQAsBAAGIABCkFCQpE1MkoMQQRFIGhRAYSpBILDG0JIgGIgBJSjIEIICAAAUyAiKmgMAkCRkMFAAGASjCQAQICAEEQZEwyBBOMQkgqhwETiEIARgYAANEAIBAoAoZUABRsAAAECIEGykDGbQJkAIAoYEMfAEgGQoBJoqBQAIACUAh6gCBAFAFb0QSh8KIASAIEIbIKJEAQIqCFgIKCkJBSMpSAIsKVAIAAIABFBABQIEAQAiQQE0ORgAXExMABAGCDhDIYABAAEAkAAACREcAAZQA8EINjARGApAFBEEgVECZRsAkFCyEkwgAAGAACOEBisgpIDICgXEgAAIAhAwCAAikgIAJAkDHlNAIiUTEADALACAEIICIaAEBUBAZIA4EwIGBBGSEIQMSIIUGAqAYBBCAihAgAAARJQBHKMEgAMgAZASAgEIEOwo0BREAJSACAILAEmEGADYAAakMCgCBoEYgIZAilEDaECWgTggCSIggkGkACpQAEMQICSmAACgKZASfQQQAVtKAYAAAcQVIUCgA9EgYIggCBUFZKrCEQqSoAGRQEoDIKCBBF+TKwL8AFEUEFxRECBCR5EolgACEAAIgKAARCYQAkSTAogkMIghQQoGCCAlSQAAglC5hgEQAiyEACEByGEQAAwBdBAAWgKABxhCAIRmYUAioAQkAECAFCQAKwADYAICEBADjAIYMACDAEhAIQEgATglMWMUJeoUESApAABIEYZAEgAABAiQ0iYLgRBQgwEIZIoZaAIEBoBxVbAQAAEAQAJCckSoACLIQLIqAAAIGgUTQcQoAjIiKBPQKRAQiAAh1pCAAgwZDhQIpACBAAKCEAqsKyAFKBEACYA1CIAADAAIgSiEQQkCAAJAh9mhBAcAxBAABABQwBEAEEqQBgMI4EAgCQFQkJQQIQQhFiIAiIDIjREYsYAmAAOsUWQIkAAAAakwJopJkhgQAZIaBAgDwgE6wDAJE5KihmaAAAQiFAGCchIIAwCtoSjJgEBSAwAgDwoAgJAgYAyzSCAo+IBIhCAQIIAEoGCASAsGBgIACChACkoQQQAA4KFEEgoAqChESGAIhKhhASAQIAAohAqAEACAA8NQQACAikQDhghEkMmLSwAcCQCJhMiDKITM7AIQ2SIAAYwAHIQDAADUEkIOFgAhFIQVAMEwjbYDLQIgMQNVAAAGAUAEtZDYcQ8YCp2CACAHDPAEoBEACAGCsoICTQOIJFCIwBoAAhAggCIC8pCAEugfIVCAyQQwQOAFIqgUAJQIQgQDADUAAQFCAwQBgAQiASAAIgiBYggSZAFBBKBAA7gCZQRAWCQRSkcAMARBUaIYoBAQAQCIgUQACATFUAgRAkAAIAACAiAFiQQJilUA5CIYQEawIL6CgQREVQCgAggAgoQAygZmASkACAxEAVYpxAAACkSAAAEAqCCEAwqAQiCATWAQAjgkFAaGAEEAoJAIAbCQGCECAAkCEpEDggIiIJEIgQAHKiAAiiQQQSihEBAAgQ0QHEJIAAhMokQqo4QVTARIxF4AtniE0BECDQGWqAAroDoq4EeAh4AKhRAAyo8SiEAESkAQRIBhQEVpbiACAwCRBAgAkaAAQCAIRQgQpgYYUAJJYAAAEEUAAAAAEIBANYIUIGIQEhIwgNhQwAgABQLFTggIAYAAE4MGKBEGSgAIgIUAQEAAAAgBsAAVABCIQASwAyuiZg2gwUAACQFChAwyICAgQAAAFAkUoASMNSBBaYCDQioArMRoR3A0koNQJYAmalARADBBAIYYAQAChMAJUpDBAqAQfs6ECAgRhA+AJIA4QgHAFoACJtAoQCACoghYAAAAAIFgCAGDI0AAXwDcpAJGASoCQROoEVAgABI4DQMAVKBBEkAokhpEQkiAgYVMqLVJAQwBQUIAAcwAigBBASLAAAAKAhIRQZMKEAYQkgEAA4EgogIAQFQUU4J8jQKYBggHIABAkglBEGKKQIJrIAAEAEFGIAQAASICoAIAgFQBQEBoLICAIkkIVmAGAIwEAgIBoAIIhTBAgdAKUlIAAAoRgBAqwIHYgKCAIAChVgUmSAoESBEYwQgggGIQmrIRRhIIFAwCAShIJG4CqIEAELIYsCDCAQCEAIFQFAAEQBQQUmXFEDGAF5gCVRIgAAABABGERBQEBgCCAAMi3Az4AASBJkiRJoCQCoBVLMAQgCYQYwAIqZACgCgQQggJSAQAAEggKIACgQgAVhBEAwJMHjBFBAgDqEhNADUUagCiIDBAJCoAYCAQBOAACIGJKVBTAJgJ0IIAgoYQAAAKBAEAFREQQA7ADgQBiIIHBiQSECKAUwxAAiWoBAECXAACAR4GTbCsEMTwnSebnB/wAgwE0qCS2VUvBAtpLACiSBIgAAQAgEhmBQQAoAEAAEIAkFSAABACABJJIKAiqjXMBQRGoIqIAAEAiEnpBkAAAIBCyMCAYYYBwAIQQCgYWEIIAgApBCIEAAAE=";
  var ALPHA2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function decode(b64) {
    const out = new Uint8Array(b64.length * 3 >> 2);
    let n = 0, buf = 0, bits = 0;
    for (let i = 0; i < b64.length; i++) {
      const v = ALPHA2.indexOf(b64[i]);
      if (v < 0)
        continue;
      buf = buf << 6 | v;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out[n++] = buf >> bits & 255;
      }
    }
    return out.subarray(0, n);
  }
  var waqfBits = decode(WAQF);
  var procliticBits = decode(PROCLITIC);
  function bit(table, i) {
    if (i < 0)
      return false;
    const byte = i >> 3;
    if (byte >= table.length)
      return false;
    return (table[byte] >> (i & 7) & 1) === 1;
  }
  function waqfMarked(word) {
    return bit(waqfBits, word);
  }
  function procliticOnset(word) {
    return bit(procliticBits, word);
  }

  // node_modules/@tilawa/core/dist/engine/ayah-ledger.js
  function hypothesis(ayahs, idOf) {
    const ids = [];
    const repeats = [];
    const span = (start) => {
      const end = ids.length - 1;
      if (end >= start)
        repeats.push([start, end]);
    };
    for (const words of ayahs) {
      const ayahStart = ids.length;
      for (const word of words) {
        if (!word)
          continue;
        const start = ids.length;
        for (const phone of word)
          ids.push(idOf(phone));
        if (ids.length > start)
          span(start);
      }
      if (ids.length > ayahStart)
        span(ayahStart);
    }
    return { ids, repeats };
  }
  function absenceMargin(frames, idOf, ayahs, drop, from, to2) {
    if (drop < 0 || drop >= ayahs.length || to2 <= from)
      return null;
    const read = hypothesis(ayahs, idOf);
    const skip = hypothesis(ayahs.filter((_, i) => i !== drop), idOf);
    if (!read.ids.length || !skip.ids.length)
      return null;
    const readNll = frames.nll(read.ids, from, to2, read.repeats);
    const skipNll = frames.nll(skip.ids, from, to2, skip.repeats);
    if (!Number.isFinite(skipNll))
      return Number.isFinite(readNll) ? -Infinity : null;
    if (!Number.isFinite(readNll))
      return Infinity;
    return readNll - skipNll;
  }

  // node_modules/@tilawa/core/dist/engine/seam-excision.js
  function surplusNasal(raw) {
    return raw.replace(/([^āīūŋɱ§])ŋ+/gu, "$1\u0646");
  }
  function excisedNeighbourMargins(frames, idOf, forms, from, to2, cut) {
    if (forms.length !== 3 || forms.some((f) => !f.length) || from < frames.startFrame || to2 > frames.endFrame || cut[0] < from || cut[1] > to2 || cut[1] <= cut[0])
      return null;
    const best = (drop) => {
      let nll = Infinity;
      const paths = [[]];
      for (let i = 0; i < forms.length; i++) {
        if (i === drop)
          continue;
        const prev = paths.splice(0);
        for (const path of prev)
          for (const form2 of forms[i])
            paths.push([...path, form2]);
      }
      for (const path of paths) {
        const h = hypothesis(path.map((p) => [p]), idOf);
        nll = Math.min(nll, frames.nll(h.ids, from, to2, h.repeats, cut));
      }
      return nll;
    };
    const read = best(-1);
    if (!Number.isFinite(read))
      return null;
    return [best(0) - read, best(1) - read];
  }

  // node_modules/@tilawa/core/dist/engine/madd-drops.js
  var MADD = /* @__PURE__ */ new Set(["\u0101", "\u012B", "\u016B"]);
  var CONSONANTS3 = new Set("\u0621\u0628\u062A\u062B\u062C\u062D\u062E\u062F\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063A\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u0648\u064A\u026B\u0280QTBJD");
  var isMaddLetter = (p) => MADD.has(p);
  function isMaddCode(c) {
    return c === 257 || c === 299 || c === 363;
  }
  function stemConsonant(phonemes, start, end) {
    let i = end - 1;
    while (i >= start && MADD.has(phonemes[i]))
      i--;
    while (i >= start && !CONSONANTS3.has(phonemes[i]))
      i--;
    return i;
  }
  var cache4 = /* @__PURE__ */ new WeakMap();
  function maddSites(index) {
    const hit = cache4.get(index);
    if (hit)
      return hit;
    const ws2 = wordSkeletons(index);
    const empty = { munfasil: /* @__PURE__ */ new Map(), drops: /* @__PURE__ */ new Map() };
    if (!ws2) {
      cache4.set(index, empty);
      return empty;
    }
    const { skels, ids, idBySkel } = ws2;
    const words = index.words;
    const phonemes = index.phonemes;
    const nWords = words.length;
    const munfasil = /* @__PURE__ */ new Map();
    const drops = /* @__PURE__ */ new Map();
    const byShortId = /* @__PURE__ */ new Map();
    let candidateCount = 0;
    for (let i = 0; i < nWords - 1; i++) {
      const w = words[i];
      if (w.end <= w.start || !isMaddCode(phonemes.charCodeAt(w.end - 1)))
        continue;
      const n = words[i + 1];
      if (n.surah !== w.surah || n.ayah !== w.ayah || n.end <= n.start || phonemes.charCodeAt(n.start) !== 1569)
        continue;
      munfasil.set(i, i + 1);
      const sk = skels[i] ?? "";
      if (sk.length < 2)
        continue;
      const last = sk.charCodeAt(sk.length - 1);
      if (last !== 1575 && last !== 1608 && last !== 1610)
        continue;
      const shortId = idBySkel.get(sk.slice(0, -1));
      if (shortId === void 0)
        continue;
      if (i + 3 >= nWords || words[i + 3].surah !== w.surah)
        continue;
      const cand = { i, surah: w.surah, ayah: w.ayah, s1: ids[i + 1], s2: ids[i + 2], s3: ids[i + 3] };
      const list = byShortId.get(shortId);
      if (list)
        list.push(cand);
      else
        byShortId.set(shortId, [cand]);
      candidateCount++;
    }
    if (candidateCount > 0) {
      for (let j = 0; j + 4 <= nWords; j++) {
        const cands = byShortId.get(ids[j]);
        if (!cands)
          continue;
        const there = words[j];
        if (there.surah !== words[j + 3].surah)
          continue;
        if (there.end <= there.start || isMaddCode(phonemes.charCodeAt(there.end - 1)))
          continue;
        const id1 = ids[j + 1], id2 = ids[j + 2], id3 = ids[j + 3];
        for (let c = 0; c < cands.length; c++) {
          const cand = cands[c];
          if (drops.has(cand.i))
            continue;
          if (cand.s1 !== id1 || cand.s2 !== id2 || cand.s3 !== id3)
            continue;
          if (there.surah === cand.surah && there.ayah === cand.ayah)
            continue;
          drops.set(cand.i, { next: cand.i + 1, alt: phonemes.slice(there.start, there.end) });
        }
      }
    }
    const sites = { munfasil, drops };
    cache4.set(index, sites);
    return sites;
  }

  // node_modules/@tilawa/core/dist/engine/formula-slots.js
  var cache5 = /* @__PURE__ */ new WeakMap();
  function formulaSlots(index) {
    const hit = cache5.get(index);
    if (hit)
      return hit;
    const slots = /* @__PURE__ */ new Map();
    const ws2 = wordSkeletons(index);
    if (!ws2) {
      cache5.set(index, slots);
      return slots;
    }
    const { ids, uniqueCount } = ws2;
    const { ayahFirst, ayahLast } = ayahLayout(index);
    const words = index.words;
    const phonemes = index.phonemes;
    const stride = uniqueCount;
    const useIntKey = stride > 0 && stride * stride < Number.MAX_SAFE_INTEGER;
    const groups = /* @__PURE__ */ new Map();
    const multi = [];
    for (let a = 0; a < ayahLast.length; a++) {
      const first = ayahFirst[a];
      const i = ayahLast[a];
      if (i - first < 2)
        continue;
      if (words[i - 2].start === words[i - 2].end || words[i - 1].start === words[i - 1].end || words[i].start === words[i].end)
        continue;
      const key = useIntKey ? ids[i - 2] * stride + ids[i - 1] : `${ids[i - 2]}\0${ids[i - 1]}`;
      const v = groups.get(key);
      if (v === void 0)
        groups.set(key, i);
      else if (typeof v === "number") {
        const arr = [v, i];
        groups.set(key, arr);
        multi.push(arr);
      } else
        v.push(i);
    }
    multi.sort((x, y) => x[0] - y[0]);
    for (let g = 0; g < multi.length; g++) {
      const group = multi[g];
      for (let a = 0; a < group.length; a++) {
        const i = group[a];
        const ownId = ids[i];
        const forms = /* @__PURE__ */ new Set();
        for (let b = 0; b < group.length; b++) {
          const j = group[b];
          if (ownId === ids[j])
            continue;
          const w = words[j];
          forms.add(phonemes.slice(w.start, w.end));
        }
        if (forms.size)
          slots.set(i, [...forms]);
      }
    }
    cache5.set(index, slots);
    return slots;
  }

  // node_modules/@tilawa/core/dist/engine/legal-forms.js
  function legalForms(index, wi) {
    const own = index.phonemes.slice(index.words[wi].start, index.words[wi].end);
    if (!index.capabilities?.legalVariants)
      return [own];
    const wasl = index.waslForms?.[wi];
    return [.../* @__PURE__ */ new Set([own, ...index.waqfForms?.[wi] ?? [], ...wasl ? [wasl] : [], ...index.wordForms?.[wi] ?? []])];
  }
  function legalReadings(index, ws2, vary, cap = 12) {
    const base2 = ws2.map((wi) => index.phonemes.slice(index.words[wi].start, index.words[wi].end));
    const out = /* @__PURE__ */ new Set([base2.join("")]);
    ws2.forEach((wi, i) => {
      if (vary.has(wi))
        for (const f of legalForms(index, wi))
          out.add(base2.map((b, j) => j === i ? f : b).join(""));
    });
    if (ws2.length > 1 && vary.has(ws2[0]) && vary.has(ws2[ws2.length - 1])) {
      for (const f of legalForms(index, ws2[0]))
        for (const g of legalForms(index, ws2[ws2.length - 1])) {
          out.add(base2.map((b, j) => j === 0 ? f : j === ws2.length - 1 ? g : b).join(""));
        }
    }
    return [...out].slice(0, cap);
  }

  // node_modules/@tilawa/core/dist/engine/checker.js
  var JUMP = 2 * UNIT;
  var LEAD = 1;
  var PHRASE2 = 1 / 64;
  var WRONG = 0.3;
  var SOFT = 3;
  var HELD3 = 2;
  var MIN_HARD = 2;
  var MIN_ADDED = 3;
  var MIN_COVERAGE = 0.5;
  var ONSET = 3;
  var HISTORY = 160;
  var AFTER_DROP = 24;
  var MAX_WINDOW = 240;
  var KEEP = 120;
  var AHEAD_AYAHS2 = 2;
  var PHRASE_MAX_COST2 = 0.3;
  var JUMP_WORDS = 4;
  var FITS_PASSAGE = 0.35;
  var SUPPORT = 10;
  var UNSURE = 0.8;
  var MANNER = {
    "\u0646": "nasal",
    "\u0645": "nasal",
    "\u014B": "nasal",
    "\u0271": "nasal",
    "\u0631": "liquid",
    "\u0644": "liquid",
    "\u0280": "liquid",
    "\u026B": "liquid",
    "\u0648": "glide",
    "\u064A": "glide",
    "\u0621": "obstruent",
    "\u0628": "obstruent",
    "\u062A": "obstruent",
    "\u062B": "obstruent",
    "\u062C": "obstruent",
    "\u062D": "obstruent",
    "\u062E": "obstruent",
    "\u062F": "obstruent",
    "\u0630": "obstruent",
    "\u0632": "obstruent",
    "\u0633": "obstruent",
    "\u0634": "obstruent",
    "\u0635": "obstruent",
    "\u0636": "obstruent",
    "\u0637": "obstruent",
    "\u0638": "obstruent",
    "\u0639": "obstruent",
    "\u063A": "obstruent",
    "\u0641": "obstruent",
    "\u0642": "obstruent",
    "\u0643": "obstruent",
    "\u0647": "obstruent",
    Q: "obstruent",
    T: "obstruent",
    B: "obstruent",
    J: "obstruent",
    D: "obstruent"
  };
  var PAUSE_TOKEN = new Set("\xA7");
  var SUFFIX_HOLD_MS = (1 + 2) * 2 * 40;
  var INF2 = Infinity;
  var OP_START = 0;
  var OP_INS = 1;
  var OP_DIAG = 2;
  var OP_DEL = 3;
  var OP_JUMP = 4;
  var OP_LEAD = 5;
  var copyTextCache = /* @__PURE__ */ new WeakMap();
  function copyTextOf(index) {
    const hit = copyTextCache.get(index);
    if (hit)
      return hit;
    const { ayahFirst, ayahLast } = ayahLayout(index);
    const words = index.words;
    const ref = index.phonemes;
    const ws2 = wordSkeletons(index);
    const copyText = /* @__PURE__ */ new Set();
    const skel = new Array(ayahFirst.length);
    const copies = /* @__PURE__ */ new Map();
    for (let a = 0; a < ayahFirst.length; a++) {
      const first = ayahFirst[a];
      const last = ayahLast[a];
      let t = "";
      if (ws2) {
        const skels = ws2.skels;
        for (let i = first; i <= last; i++)
          t += `${skels[i]}\0`;
      } else if (index.wordText) {
        for (let i = first; i <= last; i++)
          t += `${letterSkeleton(index.wordText[i] ?? "")}\0`;
      } else {
        t = ref.slice(words[first].start, words[last].end);
      }
      if (!t)
        t = ref.slice(words[first].start, words[last].end);
      skel[a] = t;
      copies.set(t, (copies.get(t) ?? 0) + 1);
    }
    for (let a = 0; a < skel.length; a++) {
      if ((copies.get(skel[a]) ?? 0) > 1) {
        for (let w = ayahFirst[a]; w <= ayahLast[a]; w++)
          copyText.add(w);
      }
    }
    for (const s of slotSpans(index)) {
      const slot = new Set(s.slots);
      for (const st of s.starts)
        for (let off = 0; off < s.length; off++)
          if (!slot.has(off))
            copyText.add(st + off);
    }
    copyTextCache.set(index, copyText);
    return copyText;
  }
  function createChecker(index, options = {}) {
    const policy = options.policy ?? {};
    const confirm = policy.confirm ?? { after: "delay", ms: 2500 };
    const afterOmissionWords = policy.confirmOmission?.afterWords;
    if (policy.confirmOmission !== void 0 && (afterOmissionWords === void 0 || !Number.isSafeInteger(afterOmissionWords) || afterOmissionWords < 1)) {
      throw new RangeError("confirmOmission.afterWords must be a positive integer");
    }
    const refine = policy.refinements ?? {};
    const omissionDue = refine.omissionDue !== false;
    const minConfidence = policy.minConfidence ?? 0.6;
    const tokenId = new Map([...index.tokens].map((t, i) => [t, i + 1]));
    const frames = policy.localWindow ?? true ? new PosteriorFrames(index.tokens.size) : null;
    const support = typeof policy.localWindow === "object" ? policy.localWindow.nats : SUPPORT;
    const feat = options.features ?? {};
    const modernRef = Boolean(index.capabilities?.legalVariants);
    const verifySkips = () => feat.verifySkips ?? modernRef;
    const flankAnchor = feat.declaredFlankAnchor ?? (index.capabilities?.declaredFlankAnchor ?? modernRef);
    const occurrencesOn = feat.occurrences ?? (index.capabilities?.occurrences ?? modernRef);
    let occurrence = 1;
    const omissionChannel = channelFromCounts(options.channel ?? LISTENER_CHANNEL);
    const rankOmission = omissionChannel.phones.length > 0;
    const ref = index.phonemes;
    const words = index.words;
    const lexical = lexicalWords(index);
    const insertionEvidence = /* @__PURE__ */ new Map();
    const insertionKey = (word, observed, from, to2) => JSON.stringify([word.surah, word.ayah, word.word, observed, from, to2]);
    const seamExcisionCache = /* @__PURE__ */ new Map();
    const parallels = parallelPaths(index);
    const madd = maddSites(index);
    const formulas = formulaSlots(index);
    const allSpans = slotSpans(index);
    const spanById = new Map(allSpans.map((s) => [spanId(s), s]));
    const resolvedSpans = /* @__PURE__ */ new Set();
    const watching = /* @__PURE__ */ new Set();
    let cursor = -1;
    const readAyah = /* @__PURE__ */ new Map();
    const lockedAyah = /* @__PURE__ */ new Map();
    const readEnds = /* @__PURE__ */ new Map();
    let settled = -1;
    let lockSurah = -1;
    let pendingGap = null;
    const ledgerDone = /* @__PURE__ */ new Set();
    const ledgerIssues = /* @__PURE__ */ new Map();
    const ledgerSpans = /* @__PURE__ */ new Map();
    let chunkFrom = 0;
    const frozen = /* @__PURE__ */ new Map();
    const isWordStart = wordStartFn(index);
    const { ayahOf, ayahFirst, ayahLast } = ayahLayout(index);
    const { basmala } = fatihaMeta(index);
    const phrases = [
      ...options.phrases?.phrases.map(({ p }) => normalizePhonemesForReference(p, index)) ?? [],
      basmala
    ];
    const nextWord = (wi) => {
      let k = wi + 1;
      while (k < words.length && words[k].end === words[k].start)
        k++;
      return k;
    };
    const prevWord = (wi) => {
      let k = wi - 1;
      while (k > 0 && words[k].end === words[k].start)
        k--;
      return k;
    };
    const wordIndex = (r) => words.findIndex((w) => w.surah === r.surah && w.ayah === r.ayah && w.word === r.word);
    const toRef = (i) => ({ surah: words[i].surah, ayah: words[i].ayah, word: words[i].word });
    const latched = !options.passage;
    let passage = options.passage && { from: wordIndex(options.passage.from), to: wordIndex(options.passage.to) };
    const offPassage = (wi) => !!passage && (ayahOf[wi] < ayahOf[passage.from] - 1 || ayahOf[wi] > ayahOf[passage.to] + 1);
    const fitsPassage = (from, to2) => {
      const text = ref.slice(words[from].start, words[to2].end);
      const a = alignSubstring(ref, words[passage.from].start, words[passage.to].end, text, isWordStart);
      return !!a && a.cost / UNIT / text.length < FITS_PASSAGE;
    };
    let frameMs = 0;
    let nowMs = 0;
    let trackerLocked = false;
    let placed = false;
    let declared = !!passage;
    let obs = [];
    const pastMadd = [];
    const labelledPause = (prev) => {
      if (frameMs <= 0 || prev < 0 || prev + 1 >= obs.length)
        return false;
      let a = obs[prev].end + 1;
      const b = obs[prev + 1].start;
      if (frames && frames.startFrame >= 0 && a >= frames.startFrame && b <= frames.endFrame) {
        const id = tokenId.get(obs[prev].p);
        if (id)
          while (a < b) {
            const row = frames.row(a);
            let best = 0;
            for (let i = 1; i < row.length; i++)
              if (row[i] > row[best])
                best = i;
            if (best !== id)
              break;
            a++;
          }
      }
      if (b - a < minGapFrames(frameMs))
        return false;
      if (!frames || frames.startFrame < 0 || a < frames.startFrame || b > frames.endFrame)
        return true;
      const owns = Math.log(0.5);
      for (let f = a; f < b; f++)
        if (frames.row(f)[0] < owns)
          return false;
      return true;
    };
    const measureMadd = (aligned) => {
      const exact = /* @__PURE__ */ new Map();
      const seen = /* @__PURE__ */ new Set();
      for (const s of aligned)
        if (s.op === "diag" && ref[s.ref] === obs[s.obs].p) {
          exact.set(s.ref, s.obs);
          seen.add(index.wordAt(s.ref));
        }
      const out = [];
      for (const wi of seen) {
        const next = madd.munfasil.get(wi);
        if (next === void 0)
          continue;
        const cons = stemConsonant(ref, words[wi].start, words[wi].end);
        const hamza = words[next].start;
        const consObs = exact.get(cons);
        const hamzaObs = exact.get(hamza);
        if (cons < words[wi].start || consObs === void 0 || hamzaObs === void 0 || hamzaObs <= consObs)
          continue;
        const span = obs[hamzaObs].start - obs[consObs].start;
        if (span <= 0)
          continue;
        let pause = false;
        for (let k = consObs; k < hamzaObs && !pause; k++)
          pause = labelledPause(k);
        let matched = false;
        if (!pause)
          for (const s of aligned) {
            if (s.op !== "diag" || s.obs <= consObs || s.obs >= hamzaObs)
              continue;
            if (s.ref < words[wi].start || s.ref >= words[wi].end)
              continue;
            if (ref[s.ref] === obs[s.obs].p && isMaddLetter(ref[s.ref]))
              matched = true;
          }
        out.push({ word: wi, frame: obs[consObs].start, span, consObs, hamzaObs, pause, matched });
      }
      return out;
    };
    const maddNow = (aligned) => {
      const hits = measureMadd(aligned).sort((a, b) => a.frame - b.frame);
      const baseline = pastMadd.map((p) => ({ ...p }));
      const flags = [];
      for (const m of hits) {
        const earlier = baseline.filter((b) => b.frame < m.frame);
        const min = earlier.reduce((n, b) => Math.min(n, b.span), Infinity);
        if (madd.drops.has(m.word) && !m.pause && earlier.length > 0 && m.span < min)
          flags.push(m);
        else if (m.matched && !m.pause && !baseline.some((b) => b.frame === m.frame))
          baseline.push({ frame: m.frame, span: m.span });
      }
      return { flags, baseline };
    };
    let anchor = null;
    let lead = 0;
    let fromLock = false;
    let lo2 = 0;
    let hi = 0;
    let furthest = -1;
    const open = /* @__PURE__ */ new Map();
    const decided = /* @__PURE__ */ new Set();
    const confirmedSkips = [];
    const overlapsConfirmedSkip = (word, last) => confirmedSkips.some((s) => word <= s.last && s.word <= last);
    const emitted = [];
    let seq = 0;
    const event = (o, state, confidence) => {
      const { issue } = o;
      const conf = confidence ?? clarity(issue);
      const e = {
        type: "checker",
        v: EVENT_SCHEMA_VERSION,
        id: o.id,
        timeMs: nowMs,
        state,
        errorClass: issue.cls,
        location: toRef(issue.shownFrom ?? issue.word),
        expected: ref.slice(words[issue.shownFrom ?? issue.word].start, words[issue.last].end),
        ...issue.heardUnion ? { observed: issue.heardUnion.observed } : issue.observed !== void 0 ? { observed: issue.observed } : {},
        confidence: conf,
        ...occurrencesOn ? { occurrence: o.occurrence ?? occurrence } : {},
        ...o.due && state === "suspected" && { due: true }
      };
      emitted.push(e);
      return e;
    };
    const clarity = (issue) => {
      const from = Math.max(0, Math.min(issue.obsFrom, obs.length - 1));
      const to2 = Math.min(obs.length, Math.max(issue.obsTo, from + 1));
      const span = issue.cls === "omitted_word" || issue.cls === "skipped_passage" ? obs.slice(Math.max(0, from - 3), to2 + 3) : obs.slice(from, to2);
      return span.length ? span.reduce((a, p) => a + p.conf, 0) / span.length : 0;
    };
    const decide = (o, out, state) => {
      open.delete(o.issue.word);
      decided.add(o.issue.word);
      if (o.issue.cls === "skipped_passage" && overlapsConfirmedSkip(o.issue.word, o.issue.last)) {
        out.push(event(o, "resolved"));
        return;
      }
      const finalState = state ?? (sureOf(o) ? "confirmed" : "uncertain");
      if (o.issue.cls === "skipped_passage" && finalState === "confirmed") {
        confirmedSkips.push({ word: o.issue.word, last: o.issue.last });
      }
      out.push(event(o, finalState));
    };
    let steps = [];
    const supported = (issue, requireFinite = false, margin) => {
      if (issue.lexicon)
        return null;
      if (issue.madd)
        return null;
      if (!frames || frames.startFrame < 0 || issue.cls === "skipped_passage" && !verifySkips())
        return null;
      const heardAt = (wi) => steps.filter((s) => s.op === "diag" && index.wordAt(s.ref) === wi).map((s) => s.obs);
      const before = prevWord(issue.word);
      const after = issue.cls === "added_word" ? issue.word : nextWord(issue.last);
      const left = before < issue.word ? heardAt(before) : [];
      const right = after < words.length ? heardAt(after) : [];
      const from = left.length ? before : issue.word;
      const to2 = right.length ? after : issue.cls === "added_word" ? issue.word : issue.last;
      const at = (issue.supportRange ? [issue.supportRange[0], issue.supportRange[1] - 1] : [...left, ...right, ...issue.obsTo > issue.obsFrom ? [issue.obsFrom, issue.obsTo - 1] : []]).filter((k) => k >= 0 && k < obs.length);
      if (!at.length && !issue.wordLocal)
        return null;
      const ids = (s) => [...s].map((p) => tokenId.get(p) ?? 0);
      if (issue.wordLocal && issue.obsTo > issue.obsFrom) {
        const a0 = obs[issue.obsFrom].start, b0 = obs[issue.obsTo - 1].end + 1;
        if (a0 < frames.startFrame || b0 > frames.endFrame)
          return null;
        const word = ref.slice(words[issue.word].start, words[issue.last].end);
        const need2 = margin ?? supportNeed(issue);
        const expectedNll2 = frames.nll(ids(word), a0, b0), observedNll2 = frames.nll(ids(issue.observed ?? ""), a0, b0);
        if (requireFinite && (!Number.isFinite(expectedNll2) || !Number.isFinite(observedNll2)))
          return null;
        return expectedNll2 - observedNll2 >= need2;
      }
      if (issue.pair && issue.supportRange && issue.supportRange[1] > issue.supportRange[0]) {
        const a0 = obs[issue.supportRange[0]].start, b0 = obs[issue.supportRange[1] - 1].end + 1;
        if (a0 < frames.startFrame || b0 > frames.endFrame)
          return null;
        const through = nextWord(issue.last);
        const writtenPair = ref.slice(words[issue.word].start, words[through].end);
        const need2 = margin ?? supportNeed(issue);
        const expectedNll2 = frames.nll(ids(writtenPair), a0, b0), observedNll2 = frames.nll(ids(issue.pair), a0, b0);
        if (requireFinite && (!Number.isFinite(expectedNll2) || !Number.isFinite(observedNll2)))
          return null;
        return expectedNll2 - observedNll2 >= need2;
      }
      if (!at.length)
        return null;
      const f0 = obs[Math.min(...at)].start;
      const f1 = obs[Math.max(...at)].end + 1;
      if (f0 < frames.startFrame || f1 > frames.endFrame)
        return null;
      if (issue.phrase && issue.supportRange) {
        const collapse = (t) => collapseHeld([...t]).join("");
        const altNll = frames.nll(ids(collapse(issue.phrase.alt)), f0, f1);
        if (!Number.isFinite(altNll))
          return requireFinite ? null : false;
        const writtenIds = ids(collapse(issue.phrase.written));
        return frames.nll(writtenIds, f0, f1) - altNll >= issue.phrase.need;
      }
      const span = (a, b) => a < b ? ref.slice(words[a].start, words[b - 1].end) : "";
      const written = ref.slice(words[from].start, words[to2].end);
      const observed = issue.observed ?? "";
      const decoded = issue.cls === "added_word" ? span(from, issue.word) + observed + span(issue.word, to2 + 1) : span(from, issue.word) + (issue.cls === "wrong_word" ? observed : "") + span(issue.last + 1, to2 + 1);
      const need = margin ?? supportNeed(issue);
      const nll = (labels, a, b) => issue.cls === "skipped_passage" && labels.length > b - a ? Infinity : frames.nll(labels, a, b);
      const expectedNll = nll(ids(written), f0, f1), observedNll = nll(ids(decoded), f0, f1);
      if (requireFinite && (!Number.isFinite(expectedNll) || !Number.isFinite(observedNll)))
        return null;
      if (!modernRef)
        return expectedNll - observedNll >= need;
      const leftWords = wordRange(from, issue.word);
      const rightWords = issue.cls === "added_word" ? wordRange(issue.word, to2 + 1) : wordRange(issue.last + 1, to2 + 1);
      const middle = issue.cls === "added_word" ? [] : wordRange(issue.word, issue.last + 1);
      const writtenForms = legalReadings(index, [...leftWords, ...middle, ...rightWords], /* @__PURE__ */ new Set([...leftWords, ...rightWords, ...middle.length === 1 ? middle : []]), 8).map(ids);
      const leftForms = legalReadings(index, leftWords, new Set(leftWords), 3);
      const rightForms = legalReadings(index, rightWords, new Set(rightWords), 3);
      const middleSaid = issue.cls === "omitted_word" || issue.cls === "skipped_passage" ? "" : observed;
      const decodedForms = [...new Set(leftForms.flatMap((l) => rightForms.map((r) => l + middleSaid + r)))].map(ids);
      const e = Math.min(...writtenForms.map((w) => nll(w, f0, f1)));
      const o = Math.min(...decodedForms.map((d) => nll(d, f0, f1)));
      return e - o >= need;
    };
    const wordRange = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i);
    const flankHeld = (issue) => {
      if (!flankAnchor || trackerLocked || !declared || !passage)
        return true;
      const anchored = (wi) => {
        const need = Math.min(ONSET, words[wi].end - words[wi].start);
        let n = 0;
        for (const s of steps)
          if (s.op === "diag" && index.wordAt(s.ref) === wi && ref[s.ref] === obs[s.obs]?.p)
            n++;
        return n >= need;
      };
      const before = prevWord(issue.word);
      const after = issue.cls === "added_word" ? issue.word : nextWord(issue.last);
      const inside = (wi) => wi >= passage.from && wi <= passage.to;
      const flanks = [before < issue.word ? before : -1, after < words.length ? after : -1].filter((wi) => wi >= 0 && inside(wi));
      return flanks.length > 0 && flanks.every(anchored);
    };
    const waqfEdge = new Set("\u014B\u0271\xA7");
    const stripEdge = (s) => {
      let a = 0, b = s.length;
      while (a < b && waqfEdge.has(s[a]))
        a++;
      while (b > a && waqfEdge.has(s[b - 1]))
        b--;
      return s.slice(a, b);
    };
    const heardSpan = (issue) => {
      const from = Math.max(0, issue.obsFrom);
      const to2 = Math.min(obs.length, issue.obsTo);
      const live2 = from < to2 ? obs.slice(from, to2).filter((p) => !p.junk).map((p) => p.p).join("") : "";
      return stripEdge(live2 || issue.observed || "");
    };
    const consonantCount = (s) => collapseHeld([...s]).filter((p) => CONSONANTS.has(p)).length;
    const lastManner = (phones) => {
      const bare = stripEdge(phones);
      for (let i = bare.length - 1; i >= 0; i--) {
        const m = MANNER[bare[i]];
        if (m)
          return m;
      }
      return null;
    };
    const pausalManner = (wi) => lastManner(index.isolatedWordForms?.[wi] || ref.slice(words[wi].start, words[wi].end));
    const heardSure = (issue) => issue.manner === true || clarity(issue) >= minConfidence;
    const supportNeed = (issue) => {
      const weak = issue.cls === "wrong_word" && changedClarity(issue) < UNSURE;
      if (issue.manner)
        return weak ? 2 * support : support;
      if (issue.stringPath) {
        const heard = heardSpan(issue);
        const written = ref.slice(words[issue.word].start, words[issue.last].end);
        if (consonantCount(heard) <= consonantCount(written) && lexical.surplusWord(issue.word, heard) === null)
          return 2 * support;
      }
      return weak ? 2 * support : support;
    };
    const changedClarity = (issue) => {
      const heard = obs.slice(Math.max(0, issue.obsFrom), issue.obsTo);
      const changed = align(ref.slice(words[issue.word].start, words[issue.last].end), heard.map((p) => p.p).join("")).flatMap((o) => o.op === "sub" || o.op === "ins" ? [heard[o.obsAt].conf] : []);
      return changed.length ? changed.reduce((a, c) => a + c, 0) / changed.length : 1;
    };
    const continuationFit = (issue, cutAt, to2) => {
      const from = words[issue.word]?.start;
      if (from === void 0 || cutAt <= from || from >= hi || cutAt > hi)
        return null;
      const heard = obs.slice(issue.obsTo, to2).map((p) => p.p).join("");
      return issueDropFit(ref.slice(from, hi), ref.slice(cutAt, hi), heard);
    };
    const insertionFit = (issue, to2) => {
      const from = words[issue.word]?.start;
      if (from === void 0 || issue.obsTo <= issue.obsFrom || to2 <= issue.obsTo || from >= hi)
        return null;
      const heard = obs.slice(issue.obsFrom, to2).map((p) => p.p).join("");
      const kept = obs.slice(issue.obsTo, to2).map((p) => p.p).join("");
      return insertionDropFit(ref.slice(from, hi), heard, kept);
    };
    const sealAll = (out) => {
      for (const o of [...open.values()]) {
        open.delete(o.issue.word);
        decided.add(o.issue.word);
        out.push(event(o, "uncertain"));
      }
    };
    const sealOpen = (out, skip) => {
      const ordered = [...open.values()].sort((a, b) => a.issue.obsFrom - b.issue.obsFrom);
      const keep = /* @__PURE__ */ new Set();
      for (const o of ordered) {
        const next = ordered.find((x) => x.issue.obsFrom > o.issue.obsTo);
        const to2 = next ? next.issue.obsFrom : obs.length;
        const fit = continuationFit(o.issue, words[o.issue.word].end, to2);
        const inserted = o.issue.cls === "added_word" ? insertionFit(o.issue, to2) : null;
        if (fit?.explains || inserted?.explains)
          keep.add(o.issue.word);
      }
      for (const o of [...open.values()]) {
        if (keep.has(o.issue.word) || skip?.has(o.issue.word))
          continue;
        open.delete(o.issue.word);
        decided.add(o.issue.word);
        out.push(event(o, "uncertain"));
      }
    };
    const noteSpan = (wi) => {
      if (wi < 0)
        return;
      for (const s of allSpans) {
        const id = spanId(s);
        if (resolvedSpans.has(id) || watching.has(id))
          continue;
        if (s.starts.some((st) => wi >= st && wi < st + s.length))
          watching.add(id);
      }
    };
    const heldSlot = (wi) => {
      for (const id of watching) {
        if (resolvedSpans.has(id))
          continue;
        const s = spanById.get(id);
        if (!s)
          continue;
        for (const st of s.starts)
          for (const off of s.slots)
            if (st + off === wi)
              return true;
      }
      return false;
    };
    const slotWords = () => {
      const out = /* @__PURE__ */ new Set();
      for (const id of watching) {
        if (resolvedSpans.has(id))
          continue;
        const s = spanById.get(id);
        if (!s)
          continue;
        for (const st of s.starts)
          for (const off of s.slots)
            out.add(st + off);
      }
      return out;
    };
    const resolveWatching = () => {
      for (const id of watching)
        resolvedSpans.add(id);
      watching.clear();
    };
    const sureOf = (o) => (declared && !latched || trackerLocked) && heardSure(o.issue) && supported(o.issue) !== false && flankHeld(o.issue);
    const releaseFrozen = (out, drop, from = -1, end = Infinity) => {
      for (const [wi, f] of [...frozen]) {
        if (wi < from || wi >= end)
          continue;
        frozen.delete(wi);
        decided.add(f.o.issue.word);
        out.push(event(f.o, drop ? "resolved" : f.sure ? "confirmed" : "uncertain"));
      }
    };
    const freezeSlot = (wi, o) => {
      if (frozen.has(wi))
        return;
      frozen.set(wi, { o, sure: sureOf(o) });
      open.delete(wi);
    };
    const spanStillOpen = (wi) => {
      for (const id of watching) {
        if (resolvedSpans.has(id))
          continue;
        const s = spanById.get(id);
        if (!s)
          continue;
        if (s.starts.some((st) => wi >= st && wi < st + s.length + 4))
          return true;
      }
      return false;
    };
    const rebase = (from, to2, out) => {
      const span = allSpans.find((s) => s.starts.includes(from) && s.starts.includes(to2));
      if (!span || anchor === null)
        return;
      const delta = to2 - from;
      const end = from + span.length;
      const slotAt = new Set(span.slots.map((off) => from + off));
      for (const wi of [...open.keys()]) {
        if (wi < from || wi >= end)
          continue;
        const o = open.get(wi);
        open.delete(wi);
        if (slotAt.has(wi))
          out.push(event(o, "resolved"));
        else {
          const moved = o.issue.word + delta;
          if (decided.has(moved)) {
            decided.add(o.issue.word);
            out.push(event(o, "resolved"));
          } else {
            const issue = { ...o.issue, word: moved, last: o.issue.last + delta };
            open.set(issue.word, { ...o, issue });
          }
        }
      }
      releaseFrozen(out, true, from, end);
      for (const w of [...decided])
        if (w >= from && w < end && !slotAt.has(w))
          decided.add(w + delta);
      for (const [w, last] of [...ledgerSpans]) {
        if (w < from || w >= end)
          continue;
        ledgerSpans.delete(w);
        if (!slotAt.has(w))
          ledgerSpans.set(w + delta, last + delta);
      }
      for (const sk of [...confirmedSkips]) {
        if (sk.word >= from && sk.word < end && !slotAt.has(sk.word)) {
          confirmedSkips.push({ word: sk.word + delta, last: sk.last + delta });
        }
      }
      if (anchor >= from && anchor <= end)
        anchor += delta;
      else if (anchor < from)
        anchor = to2;
      if (furthest >= from && furthest < end)
        furthest += delta;
      if (furthest < anchor)
        furthest = anchor;
      if (passage) {
        passage.from += delta;
        passage.to = Math.max(passage.from, passage.to + delta);
      }
      clearLedger();
      const ayah = ayahOf[anchor];
      lo2 = words[ayahFirst[Math.max(0, ayah - 1)]].start;
      const far = ayahOf[Math.max(anchor, furthest)];
      hi = words[ayahLast[Math.min(ayahLast.length - 1, far + AHEAD_AYAHS2)]].end;
    };
    const dropAnchor = (out) => {
      for (const wi of [...ledgerIssues.keys()]) {
        const o = open.get(wi);
        ledgerIssues.delete(wi);
        if (!o)
          continue;
        open.delete(wi);
        decided.add(wi);
        const finalState = sureOf(o) ? "confirmed" : "uncertain";
        if (o.issue.cls === "skipped_passage" && finalState === "confirmed") {
          confirmedSkips.push({ word: o.issue.word, last: o.issue.last });
        }
        out.push(event(o, finalState));
      }
      sealAll(out);
      anchor = null;
      furthest = -1;
      obs = obs.slice(-AFTER_DROP);
    };
    const clearLedger = () => {
      readAyah.clear();
      lockedAyah.clear();
      readEnds.clear();
      settled = -1;
      lockSurah = -1;
      pendingGap = null;
      ledgerIssues.clear();
    };
    const growSpan = (map, ayah, word, frameFrom, frameTo) => {
      const h = map.get(ayah);
      if (!h)
        map.set(ayah, { wordFrom: word, wordTo: word, frameFrom, frameTo });
      else {
        h.wordFrom = Math.min(h.wordFrom, word);
        h.wordTo = Math.max(h.wordTo, word);
        h.frameFrom = Math.min(h.frameFrom, frameFrom);
        h.frameTo = Math.max(h.frameTo, frameTo);
      }
    };
    const noteRead = (word, end) => {
      const ends = readEnds.get(word);
      if (!ends)
        return void readEnds.set(word, [end]);
      if (ends.includes(end))
        return;
      ends.push(end);
      ends.sort((x, y) => x - y);
      if (ends.length > 8)
        ends.shift();
    };
    const saidBefore = (word, by, past) => {
      const ends = readEnds.get(word);
      let end = -1;
      if (ends) {
        for (const e of ends)
          if (e <= by)
            end = e;
      }
      if (end < 0)
        return false;
      let onPast = Infinity;
      for (const [w, later] of readEnds) {
        if (w <= past)
          continue;
        const next = readEnds.get(nextWord(w));
        for (const e of later)
          if (e > end && e < onPast && next?.some((f) => f > e && f <= by))
            onPast = e;
      }
      if (onPast === Infinity)
        return true;
      for (const [w, later] of readEnds)
        if (w <= word && later.some((e) => e > onPast && e <= by))
          return false;
      return true;
    };
    const ayahText = (ayah) => {
      const ws2 = wordSkeletons(index);
      let s = "";
      if (ws2) {
        const skels = ws2.skels;
        for (let i = ayahFirst[ayah]; i <= ayahLast[ayah]; i++)
          s += `${skels[i]}\0`;
      } else {
        for (let i = ayahFirst[ayah]; i <= ayahLast[ayah]; i++)
          s += `${letterSkeleton(index.wordText?.[i] ?? "")}\0`;
      }
      return s || ref.slice(words[ayahFirst[ayah]].start, words[ayahLast[ayah]].end);
    };
    const copyText = copyTextOf(index);
    const wordPhones = (from, to2) => {
      const out = [];
      for (let i = from; i <= to2; i++)
        out.push(ref.slice(words[i].start, words[i].end));
      return out;
    };
    const spanFrames = (ayah) => readAyah.get(ayah) ?? lockedAyah.get(ayah);
    const ledgerFloor = () => {
      if (!pendingGap || !frames)
        return null;
      const span = spanFrames(pendingGap.left);
      return span ? span.frameFrom : null;
    };
    const closeGap = (out, issues, left, right, force) => {
      if (!frames || frames.startFrame < 0 || words[ayahFirst[left]].surah !== words[ayahFirst[right]].surah)
        return;
      const rightLock = lockedAyah.get(right);
      const rightRead = readAyah.get(right);
      const wordTo = Math.max(rightLock?.wordTo ?? -1, rightRead?.wordTo ?? -1);
      if (!force && wordTo < ayahLast[right] && settled <= right)
        return;
      if (pendingGap && pendingGap.left === left && pendingGap.right === right)
        pendingGap = null;
      const leftSpan = spanFrames(left);
      const rightTo = Math.max(rightLock?.frameTo ?? 0, rightRead?.frameTo ?? 0);
      if (!leftSpan || wordTo < ayahFirst[right] || rightTo <= leftSpan.frameFrom)
        return;
      if (leftSpan.frameFrom < frames.startFrame || rightTo > frames.endFrame)
        return;
      const leftTo = Math.max(leftSpan.wordTo, lockedAyah.get(left)?.wordTo ?? -1);
      const leftWords = wordPhones(Math.max(ayahFirst[left], leftSpan.wordFrom), Math.min(ayahLast[left], leftTo));
      const rightWords = wordPhones(ayahFirst[right], Math.min(ayahLast[right], wordTo));
      const idOf = (p) => tokenId.get(p) ?? 0;
      let at = 0;
      const boundary = rightLock?.frameFrom ?? rightRead?.frameFrom ?? rightTo;
      for (let i = 0; i < obs.length; i++)
        if (obs[i].start < boundary)
          at = i;
      for (let a = left + 1; a < right; a++) {
        if (ayahFinished(a) || ledgerDone.has(a))
          continue;
        if (ayahText(a) === ayahText(left) || ayahText(a) === ayahText(right))
          continue;
        const n = words.slice(ayahFirst[a], ayahLast[a] + 1).filter((w) => w.end > w.start).length;
        if (n < 3)
          continue;
        const margin = absenceMargin(frames, idOf, [leftWords, wordPhones(ayahFirst[a], ayahLast[a]), rightWords], 1, leftSpan.frameFrom, rightTo);
        ledgerDone.add(a);
        if (margin === null || margin < PHRASE_SWITCH)
          continue;
        let shown = ayahFirst[a];
        while (shown <= ayahLast[a] && saidBefore(shown, boundary, ayahLast[a]))
          shown++;
        if (shown > ayahLast[a])
          continue;
        const wi = ayahFirst[a];
        if (decided.has(wi) || heldSlot(wi) || overlapsConfirmedSkip(wi, ayahLast[a]))
          continue;
        const openIssue = open.get(wi);
        if (openIssue && openIssue.issue.cls !== "wrong_word" && openIssue.issue.cls !== "omitted_word") {
          if (openIssue.issue.cls === "skipped_passage")
            ledgerSpans.set(wi, ayahLast[a]);
          continue;
        }
        const existing = issues.get(wi);
        if (existing && existing.cls !== "wrong_word" && existing.cls !== "omitted_word") {
          if (existing.cls === "skipped_passage")
            ledgerSpans.set(wi, ayahLast[a]);
          continue;
        }
        if (openIssue) {
          open.delete(wi);
          out.push(event(openIssue, "resolved"));
        }
        const issue = { cls: "skipped_passage", word: wi, last: ayahLast[a], obsFrom: at, obsTo: at, ...shown > wi && { shownFrom: shown } };
        ledgerIssues.set(wi, issue);
        ledgerSpans.set(wi, issue.last);
        issues.set(wi, issue);
      }
    };
    const keepLedger = (issues) => {
      for (const [wi, issue] of [...ledgerIssues]) {
        if (decided.has(wi) || ayahFinished(ayahOf[wi])) {
          ledgerIssues.delete(wi);
          if (!decided.has(wi))
            ledgerSpans.delete(wi);
          continue;
        }
        const now = issues.get(wi);
        if (!now || now.cls === "wrong_word" || now.cls === "omitted_word")
          issues.set(wi, issue);
        const from = issue.shownFrom;
        if (from !== void 0 && issues.get(wi) === issue) {
          const misfiled = issues.get(from);
          if (misfiled && (misfiled.cls === "wrong_word" || misfiled.cls === "omitted_word"))
            issues.delete(from);
        }
      }
    };
    const ayahFinished = (ayah) => (lockedAyah.get(ayah)?.wordTo ?? -1) >= ayahLast[ayah] || (readAyah.get(ayah)?.wordTo ?? -1) >= ayahLast[ayah];
    const noteLock = () => {
      if (cursor < 0 || !obs.length)
        return;
      const ayah = ayahOf[cursor];
      const surah = words[ayahFirst[ayah]].surah;
      const from = obs[Math.min(chunkFrom, obs.length - 1)];
      const to2 = obs.at(-1);
      growSpan(lockedAyah, ayah, cursor, from.start, to2.end + 1);
      if (surah !== lockSurah) {
        settled = -1;
        lockSurah = surah;
        pendingGap = null;
      }
      if (settled < 0) {
        if (ayahFinished(ayah))
          settled = ayah;
        return;
      }
      if (ayah > settled + 1 && pendingGap?.right !== ayah && words[ayahFirst[settled]].surah === surah && ayah - settled <= AHEAD_AYAHS2 + 1) {
        pendingGap = { left: settled, right: ayah };
      }
      if (ayahFinished(ayah) && ayah > settled)
        settled = ayah;
    };
    const setWindow = () => {
      const a = ayahOf[anchor];
      lo2 = words[ayahFirst[Math.max(0, a - 1)]].start;
      const cursorAyah = cursor >= 0 && words[cursor].surah === words[anchor].surah && ayahOf[cursor] >= a && ayahOf[cursor] - a <= 6 ? ayahOf[cursor] : a;
      const f = Math.max(ayahOf[Math.max(anchor, furthest)], cursorAyah);
      hi = words[ayahLast[Math.min(ayahLast.length - 1, f + AHEAD_AYAHS2)]].end;
    };
    let costLo = -1;
    let costHi = -1;
    let delCost = new Float64Array(0);
    const rowCosts = /* @__PURE__ */ new Map();
    const dp = {
      lo: -1,
      hi: -1,
      a0: -1,
      lead: -1,
      rows: 0,
      d: new Float64Array(0),
      op: new Uint8Array(0),
      jumpFrom: new Int32Array(0),
      heard: [],
      junk: []
    };
    const costsFor = (p) => {
      let c = rowCosts.get(p);
      if (!c) {
        const n = hi - lo2;
        c = { sub: new Float64Array(n), ins: new Float64Array(n + 1) };
        for (let i = 0; i < n; i++)
          c.sub[i] = subCost(ref[lo2 + i], p);
        for (let i = 0; i <= n; i++)
          c.ins[i] = insertionCost(ref, lo2 + i, p, hi);
        rowCosts.set(p, c);
      }
      return c;
    };
    const align2 = () => {
      if (lo2 !== costLo || hi !== costHi) {
        costLo = lo2;
        costHi = hi;
        rowCosts.clear();
        delCost = new Float64Array(hi - lo2);
        for (let i2 = 0; i2 < hi - lo2; i2++) {
          const at = lo2 + i2;
          delCost[i2] = ref[at] === ref[at - 1] || ref[at] === ref[at + 1] ? HELD3 : deletionCost(ref, at);
        }
      }
      const a0 = words[anchor].start - lo2;
      const n = hi - lo2;
      const m = obs.length;
      const w = n + 1;
      if (dp.lo !== lo2 || dp.hi !== hi || dp.a0 !== a0 || dp.lead !== lead) {
        dp.lo = lo2;
        dp.hi = hi;
        dp.a0 = a0;
        dp.lead = lead;
        dp.rows = 0;
      }
      let kept = Math.min(dp.rows, m);
      for (let j2 = 0; j2 < kept; j2++) {
        const h = obs[j2];
        if (dp.heard[j2] !== h || dp.junk[j2] !== !!h.junk) {
          kept = j2;
          break;
        }
      }
      if ((m + 1) * w > dp.d.length) {
        const size = 2 * (m + 1) * w;
        const d2 = new Float64Array(size);
        const op2 = new Uint8Array(size);
        d2.set(dp.d.subarray(0, (kept + 1) * w));
        op2.set(dp.op.subarray(0, (kept + 1) * w));
        dp.d = d2;
        dp.op = op2;
      }
      if (m + 1 > dp.jumpFrom.length) {
        const jumpFrom2 = new Int32Array(2 * (m + 1));
        jumpFrom2.set(dp.jumpFrom.subarray(0, kept + 1));
        dp.jumpFrom = jumpFrom2;
      }
      const { d, op, jumpFrom } = dp;
      let startCount = 0;
      const starts = new Int32Array(n + 1);
      const between = new Uint8Array(n + 1);
      for (let i2 = 0; i2 <= n; i2++) {
        if (isWordStart(lo2 + i2)) {
          starts[startCount++] = i2;
          between[i2] = 1;
        }
      }
      between[n] = 1;
      const jumps = (j2) => {
        const row = j2 * w;
        let k = 0;
        let low = d[row];
        for (let i2 = 1; i2 <= n; i2++) {
          const v = d[row + i2];
          if (v < low) {
            low = v;
            k = i2;
          }
        }
        jumpFrom[j2] = k;
        const via = low + JUMP;
        for (let x = 0; x < startCount; x++) {
          const at = row + starts[x];
          if (via < d[at]) {
            d[at] = via;
            op[at] = OP_JUMP;
          }
        }
      };
      if (dp.rows === 0 || kept === 0) {
        d.fill(INF2, 0, w);
        op.fill(OP_START, 0, w);
        d[a0] = 0;
        op[a0] = OP_START;
        for (let i2 = a0 + 1; i2 <= n; i2++) {
          d[i2] = d[i2 - 1] + delCost[i2 - 1];
          op[i2] = OP_DEL;
        }
        jumps(0);
      }
      for (let j2 = kept + 1; j2 <= m; j2++) {
        const p = obs[j2 - 1].p;
        const { sub, ins: insCost } = costsFor(p);
        const noise = p === obs[j2 - 2]?.p ? HELD3 : UNIT;
        const row = j2 * w;
        const prev = row - w;
        const junk = obs[j2 - 1].junk;
        const leadAt = j2 <= lead ? a0 : -1;
        {
          const ins = d[prev] + (junk && between[0] ? PHRASE2 : leadAt === 0 ? LEAD : insCost[0] < noise ? insCost[0] : noise);
          d[row] = ins < INF2 ? ins : INF2;
          op[row] = ins < INF2 && leadAt === 0 ? OP_LEAD : OP_INS;
        }
        let left = d[row];
        for (let i2 = 1; i2 <= n; i2++) {
          let best = d[prev + i2 - 1] + sub[i2 - 1];
          let o = OP_DIAG;
          let extra;
          if (junk && between[i2])
            extra = PHRASE2;
          else if (i2 === leadAt)
            extra = LEAD;
          else {
            const c = insCost[i2];
            extra = c < noise ? c : noise;
          }
          const ins = d[prev + i2] + extra;
          if (ins < best) {
            best = ins;
            o = i2 === leadAt ? OP_LEAD : OP_INS;
          }
          const del = left + delCost[i2 - 1];
          if (del < best) {
            best = del;
            o = OP_DEL;
          }
          d[row + i2] = best;
          op[row + i2] = o;
          left = best;
        }
        jumps(j2);
      }
      dp.heard.length = m;
      dp.junk.length = m;
      for (let j2 = kept; j2 < m; j2++) {
        dp.heard[j2] = obs[j2];
        dp.junk[j2] = !!obs[j2].junk;
      }
      dp.rows = m;
      const start = declared && !latched && passage ? words[passage.from].start - lo2 : -1;
      let i = 0;
      for (let k = 1; k <= n; k++) {
        const v = d[m * w + k], best = d[m * w + i];
        if (v < best || v === best && i <= start && k > start)
          i = k;
      }
      const steps2 = [];
      let j = m;
      for (; ; ) {
        const o = op[j * w + i];
        if (o === OP_START)
          break;
        if (o === OP_INS)
          steps2.push({ op: "ins", at: lo2 + i, obs: --j });
        else if (o === OP_LEAD)
          steps2.push({ op: "lead", obs: --j });
        else if (o === OP_DIAG)
          steps2.push({ op: "diag", ref: lo2 + --i, obs: --j });
        else if (o === OP_DEL)
          steps2.push({ op: "del", ref: lo2 + --i });
        else {
          steps2.push({ op: "jump" });
          i = jumpFrom[j];
        }
      }
      return steps2.reverse();
    };
    const markPhrases = (from) => {
      for (let end = from + 1; end <= obs.length; end++) {
        for (const p of phrases) {
          const start = Math.max(0, end - Math.ceil(p.length * 1.6) - 4);
          const tail = obs.slice(start, end).map((x) => x.p).join("");
          const a = alignSubstring(tail, 0, tail.length, p, () => true);
          if (!a || a.end < tail.length - 1 || a.cost / UNIT / p.length > PHRASE_MAX_COST2)
            continue;
          if (anchor !== null) {
            const text = alignSubstring(ref, lo2, hi, tail.slice(a.start), () => true);
            if (text && text.cost <= a.cost)
              continue;
          }
          for (let k = start + a.start; k < end; k++)
            obs[k].junk = true;
        }
      }
    };
    const charge = (v, cost) => {
      v.cost += cost;
      if (cost >= UNIT)
        v.hard++;
    };
    const subCharge = (r, p) => r === p ? 0 : CONSONANTS.has(r) && CONSONANTS.has(p) ? subCost(r, p) : SOFT;
    const delCharge = (at) => ref[at] === ref[at - 1] || ref[at] === ref[at + 1] ? HELD3 : CONSONANTS.has(ref[at]) ? UNIT : SOFT;
    const insCharge = (at, p, prev) => p === ref[at - 1] || p === ref[at] || p === prev ? HELD3 : CONSONANTS.has(p) ? UNIT : SOFT;
    const chargeAlign = (wi, from, to2) => {
      const start = words[wi].start;
      const n = words[wi].end - start;
      const m = Math.max(0, to2 - from);
      const W = m + 1;
      const cost = new Float64Array((n + 1) * W);
      const back = new Int32Array((n + 1) * W);
      const kind = new Uint8Array((n + 1) * W);
      for (let j = 1; j <= m; j++) {
        cost[j] = cost[j - 1] + insCharge(start, obs[from + j - 1].p, obs[from + j - 2]?.p);
        back[j] = j - 1;
        kind[j] = OP_INS;
      }
      for (let i = 1; i <= n; i++) {
        const at = start + i - 1;
        const del = delCharge(at);
        const row = i * W;
        const above = row - W;
        cost[row] = cost[above] + del;
        back[row] = above;
        kind[row] = OP_DEL;
        for (let j = 1; j <= m; j++) {
          const p = obs[from + j - 1].p;
          const sub = subCharge(ref[at], p);
          let best = cost[above + j - 1] + sub;
          let b = above + j - 1;
          let k = OP_DIAG;
          const dcost = cost[above + j] + del;
          if (dcost < best) {
            best = dcost;
            b = above + j;
            k = OP_DEL;
          }
          const icost = cost[row + j - 1] + insCharge(at + 1, p, obs[from + j - 2]?.p);
          if (icost < best) {
            best = icost;
            b = row + j - 1;
            k = OP_INS;
          }
          cost[row + j] = best;
          back[row + j] = b;
          kind[row + j] = k;
        }
      }
      const path = [];
      for (let cell = n * W + m; cell > 0; ) {
        const i = Math.floor(cell / W);
        const j = cell % W;
        const how = kind[cell];
        if (how === OP_DIAG)
          path.push({ op: "diag", ref: start + i - 1, obs: from + j - 1 });
        else if (how === OP_DEL)
          path.push({ op: "del", ref: start + i - 1 });
        else
          path.push({ op: "ins", at: start + i, obs: from + j - 1 });
        cell = back[cell];
      }
      path.reverse();
      return path;
    };
    const wrong = (v, last = v.word) => {
      let weight = 0;
      let consonants2 = 0;
      for (let k = words[v.word].start; k < words[last].end; k++) {
        const hard = CONSONANTS.has(ref[k]);
        weight += hard ? UNIT : SOFT;
        if (hard)
          consonants2++;
      }
      const length = words[last].end - words[v.word].start;
      return v.cost / (weight * v.covered / length) > WRONG && v.hard >= Math.max(1, Math.min(MIN_HARD, consonants2));
    };
    const skeleton = (wi) => [...ref.slice(words[wi].start, words[wi].end)].filter((p) => CONSONANTS.has(p)).join("");
    const hasConsonant = (wi) => [...ref.slice(words[wi].start, words[wi].end)].some((p) => CONSONANTS.has(p));
    const scoreGap = (from, to2, said) => {
      const start = words[from].start;
      const end = words[to2].end;
      const v = { word: from, covered: end - start, consumed: said.length, cost: 0, hard: 0, kept: 0, obsFrom: 0, obsTo: 0 };
      const a = alignSubstring(ref, start, end, said.map((p) => p.p).join(""), (o) => o === start, { strictStart: true });
      if (!a)
        return { ...v, cost: Infinity, hard: Infinity };
      let at = start;
      for (const o of a.path) {
        if (o.op === "ins")
          charge(v, insCharge(at, o.obs, said[o.obsAt - 1]?.p));
        else {
          at = a.start + o.refAt + 1;
          charge(v, o.op === "del" ? delCharge(at - 1) : subCharge(o.ref, o.op === "sub" ? o.obs : o.ref));
        }
      }
      for (let k = a.end; k < end; k++)
        charge(v, delCharge(k));
      return v;
    };
    const edgeFit = (wi, heard, after, noise = false) => {
      const w = words[wi];
      const n = w.end - w.start;
      const r = (i) => after ? w.start + i : w.end - 1 - i;
      const pos = (i) => after ? w.start + i : w.end - i;
      const ins = (i, j) => {
        const cost = insertionCost(ref, pos(i), heard[j - 1], w.end);
        return noise ? Math.min(cost, heard[j - 1] === heard[j - 2] ? HELD3 : UNIT) : cost;
      };
      const del = (i) => noise && (ref[r(i)] === ref[r(i) - 1] || ref[r(i)] === ref[r(i) + 1]) ? HELD3 : deletionCost(ref, r(i));
      let row = new Float64Array(heard.length + 1);
      for (let j = 1; j <= heard.length; j++)
        row[j] = row[j - 1] + ins(0, j);
      for (let i = 1; i <= n; i++) {
        const next = new Float64Array(heard.length + 1);
        next[0] = row[0] + del(i - 1);
        for (let j = 1; j <= heard.length; j++) {
          next[j] = Math.min(row[j - 1] + subCost(ref[r(i - 1)], heard[j - 1]), row[j] + del(i - 1), next[j - 1] + ins(i, j));
        }
        row = next;
      }
      return row;
    };
    const resplit = (issue, v, after) => {
      if (v.obsFrom < 0)
        return;
      const at = [];
      for (let k = v.obsFrom; k < v.obsTo; k++)
        if (!obs[k].junk)
          at.push(k);
      if (!after)
        at.reverse();
      const heard = at.map((k) => obs[k].p);
      const keep = at.filter((k) => k < issue.obsFrom || k >= issue.obsTo).map((k) => obs[k].p);
      const now = edgeFit(v.word, keep, after)[keep.length];
      const fit = edgeFit(v.word, heard, after);
      let best = -1;
      for (let s = 0; s + MIN_ADDED + 1 <= heard.length; s++) {
        if (heard.slice(s).filter((p) => CONSONANTS.has(p)).length < 2)
          continue;
        if (best < 0 || fit[s] < fit[best])
          best = s;
      }
      if (best < 0 || fit[best] > now)
        return;
      const rest = at.slice(best).sort((a, b) => a - b);
      issue.obsFrom = rest[0];
      issue.obsTo = rest.at(-1) + 1;
      issue.observed = rest.map((k) => obs[k].p).join("");
    };
    const wordSteps = (wi, from, to2) => {
      const word = words[wi], n = word.end - word.start, m = to2 - from, width = m + 1;
      const d = new Float64Array((n + 1) * width);
      const op = new Uint8Array(d.length);
      const ins = (at, j2) => Math.min(insertionCost(ref, at, obs[from + j2 - 1].p, word.end), obs[from + j2 - 1].p === obs[from + j2 - 2]?.p ? HELD3 : UNIT);
      const del = (at) => ref[at] === ref[at - 1] || ref[at] === ref[at + 1] ? HELD3 : deletionCost(ref, at);
      for (let j2 = 1; j2 <= m; j2++) {
        d[j2] = d[j2 - 1] + ins(word.start, j2);
        op[j2] = OP_INS;
      }
      for (let i2 = 1; i2 <= n; i2++) {
        const row = i2 * width, prev = row - width, at = word.start + i2 - 1;
        d[row] = d[prev] + del(at);
        op[row] = OP_DEL;
        for (let j2 = 1; j2 <= m; j2++) {
          const p = obs[from + j2 - 1].p;
          d[row + j2] = d[prev + j2 - 1] + subCost(ref[at], p);
          op[row + j2] = OP_DIAG;
          const deletion = d[prev + j2] + del(at);
          if (deletion < d[row + j2]) {
            d[row + j2] = deletion;
            op[row + j2] = OP_DEL;
          }
          const insertion = d[row + j2 - 1] + ins(at + 1, j2);
          if (insertion < d[row + j2]) {
            d[row + j2] = insertion;
            op[row + j2] = OP_INS;
          }
        }
      }
      const path = [];
      let i = n, j = m;
      while (i || j) {
        const o = op[i * width + j];
        if (o === OP_DIAG)
          path.push({ op: "diag", ref: word.start + --i, obs: from + --j });
        else if (o === OP_DEL)
          path.push({ op: "del", ref: word.start + --i });
        else
          path.push({ op: "ins", at: word.start + i, obs: from + --j });
      }
      return path.reverse();
    };
    const fitSpan = (reference, from, to2) => {
      const n = reference.length, m = to2 - from;
      if (!n || m < 0 || from < 0 || to2 > obs.length)
        return null;
      const width = m + 1;
      const d = new Float64Array((n + 1) * width);
      const op = new Uint8Array(d.length);
      const ps2 = new Array(m + 1);
      const noise = new Float64Array(m + 1);
      const plain = new Float64Array(m + 1);
      for (let j2 = 1; j2 <= m; j2++) {
        const p = obs[from + j2 - 1].p;
        ps2[j2] = p;
        noise[j2] = p === obs[from + j2 - 2]?.p ? HELD3 : UNIT;
        const c = insertionCost("", 0, p, 0);
        plain[j2] = c < noise[j2] ? c : noise[j2];
      }
      const ins = (at, j2) => {
        const p = ps2[j2];
        if (!(at > 0 && reference[at - 1] === p || at < n && reference[at] === p))
          return plain[j2];
        return Math.min(insertionCost(reference, at, p, n), noise[j2]);
      };
      const del = (at) => reference[at] === reference[at - 1] || reference[at] === reference[at + 1] ? HELD3 : deletionCost(reference, at);
      const subRows2 = /* @__PURE__ */ new Map();
      for (let j2 = 1; j2 <= m; j2++) {
        d[j2] = d[j2 - 1] + ins(0, j2);
        op[j2] = OP_INS;
      }
      for (let i2 = 1; i2 <= n; i2++) {
        const row = i2 * width, prev = row - width, at = i2 - 1;
        const r = reference[at];
        let sub = subRows2.get(r);
        if (!sub) {
          sub = new Float64Array(m + 1);
          for (let j2 = 1; j2 <= m; j2++)
            sub[j2] = subCost(r, ps2[j2]);
          subRows2.set(r, sub);
        }
        const removal = del(at);
        d[row] = d[prev] + removal;
        op[row] = OP_DEL;
        for (let j2 = 1; j2 <= m; j2++) {
          let best = d[prev + j2 - 1] + sub[j2];
          let o = OP_DIAG;
          const deletion = d[prev + j2] + removal;
          if (deletion < best) {
            best = deletion;
            o = OP_DEL;
          }
          const insertion = d[row + j2 - 1] + ins(at + 1, j2);
          if (insertion < best) {
            best = insertion;
            o = OP_INS;
          }
          d[row + j2] = best;
          op[row + j2] = o;
        }
      }
      const matches = [];
      let i = n, j = m;
      while (i || j) {
        const o = op[i * width + j];
        if (o === OP_DIAG)
          matches.push({ refAt: --i, obs: from + --j });
        else if (o === OP_DEL)
          i--;
        else if (j)
          j--;
        else
          break;
      }
      return { cost: d[n * width + m], matches };
    };
    const suffixUnspoken = (formLength, matches) => {
      if (frameMs <= 0)
        return false;
      let stemEnd = -1, onsetStart = Infinity;
      for (const m of matches) {
        const ph = obs[m.obs];
        if (ph.conf < minConfidence)
          continue;
        if (m.refAt < formLength)
          stemEnd = Math.max(stemEnd, ph.end);
        else
          onsetStart = Math.min(onsetStart, ph.start);
      }
      return stemEnd >= 0 && onsetStart < Infinity && (onsetStart - stemEnd - 1) * frameMs < SUFFIX_HOLD_MS;
    };
    const judge = (steps2, recoverAdditions = true) => {
      const visits = [];
      const added = [];
      let cur = null;
      let block = [];
      let inner = [];
      let head = -1;
      const within = [];
      const flushInner = () => {
        const v = cur;
        if (!v || !inner.length)
          return void (inner = []);
        if (inner.length >= MIN_ADDED + 1 && inner.filter((k) => CONSONANTS.has(obs[k.obs].p)).length >= 2) {
          const w = words[v.word];
          const after = inner[0].at - w.start >= (w.end - w.start) / 2;
          const word = after ? nextWord(v.word) : v.word;
          const text = inner.map((k) => obs[k.obs].p).join("");
          const issue = { cls: "added_word", word, last: word, obsFrom: inner[0].obs, obsTo: inner.at(-1).obs + 1, observed: text };
          added.push(issue);
          within.push({ issue, v, after });
        } else
          for (const k of inner)
            charge(v, insCharge(k.at, obs[k.obs].p, obs[k.obs - 1]?.p));
        inner = [];
      };
      let stepAt = 0;
      const close = () => {
        flushInner();
        if (cur)
          visits.push(cur);
        cur = null;
      };
      for (; stepAt < steps2.length; stepAt++) {
        const s = steps2[stepAt];
        if (s.op === "jump") {
          close();
          block = [];
          continue;
        }
        if (s.op === "lead")
          continue;
        if (s.op === "ins") {
          const inside = cur && !isWordStart(s.at) && s.at > words[cur.word].start && s.at < words[cur.word].end;
          if (obs[s.obs].junk)
            continue;
          if (inside) {
            inner.push({ at: s.at, obs: s.obs });
            cur.obsTo = s.obs + 1;
            cur.stepTo = stepAt + 1;
          } else if (cur || visits.length)
            block.push(s.obs);
          continue;
        }
        const wi = index.wordAt(s.ref);
        if (!cur || cur.word !== wi) {
          const prev = cur;
          close();
          if (block.length >= MIN_ADDED && block.filter((k) => CONSONANTS.has(obs[k].p)).length >= 2 && prev && nextWord(prev.word) === wi) {
            const text = block.map((k) => obs[k].p).join("");
            added.push({ cls: "added_word", word: wi, last: wi, obsFrom: block[0], obsTo: block.at(-1) + 1, observed: text });
          }
          block = [];
          cur = { word: wi, covered: 0, consumed: 0, cost: 0, hard: 0, kept: 0, obsFrom: s.op === "diag" ? s.obs : -1, obsTo: -1, stepFrom: stepAt };
        }
        flushInner();
        const v = cur;
        v.stepTo = stepAt + 1;
        v.covered++;
        if (s.op === "diag") {
          if (v.obsFrom < 0)
            v.obsFrom = s.obs;
          v.obsTo = s.obs + 1;
          v.consumed++;
          charge(v, subCharge(ref[s.ref], obs[s.obs].p));
          if (ref[s.ref] === obs[s.obs].p && CONSONANTS.has(ref[s.ref]))
            v.kept++;
          head = wi;
        } else
          charge(v, delCharge(s.ref));
      }
      close();
      for (const x of within)
        resplit(x.issue, x.v, x.after);
      const length = (wi) => words[wi].end - words[wi].start;
      const counts = (v) => v.consumed > 0 && v.covered / length(v.word) >= MIN_COVERAGE && (hasConsonant(v.word) ? v.kept > 0 && v.consumed >= Math.min(2, length(v.word)) : true);
      const last = /* @__PURE__ */ new Map();
      const right = /* @__PURE__ */ new Set();
      for (const v of visits) {
        if (!counts(v) || v.word < anchor)
          continue;
        last.set(v.word, v);
        if (!wrong(v))
          right.add(v.word);
      }
      for (const v of visits) {
        if (!counts(v) || wrong(v) || v.word < anchor || v.obsFrom < 0 || v.obsTo <= v.obsFrom)
          continue;
        growSpan(readAyah, ayahOf[v.word], v.word, obs[v.obsFrom].start, obs[v.obsTo - 1].end + 1);
        noteRead(v.word, obs[v.obsTo - 1].end + 1);
      }
      if (recoverAdditions) {
        const original = visits.filter((v) => counts(v) && !wrong(v));
        const intact2 = original.filter((v) => lexical.matches(v.word, obs.slice(v.obsFrom, v.obsTo).map((p) => p.p).join("")));
        const repairs = [];
        const weight = (wi) => [...ref.slice(words[wi].start, words[wi].end)].reduce((n, p) => n + (CONSONANTS.has(p) ? UNIT : SOFT), 0);
        const pairs = original.slice(1).map((v, i) => [original[i], v, false]);
        for (let i = 1; i < intact2.length; i++) {
          pairs.push([intact2[i - 1], intact2[i], true]);
          if (i >= 2) {
            const left = intact2[i - 2], detour = intact2[i - 1], right2 = intact2[i];
            if (nextWord(left.word) === right2.word && detour.word > nextWord(right2.word) && !visits.some((v) => v.word === detour.word && v.obsTo <= left.obsFrom && v.obsFrom >= 0 && lexical.matches(v.word, obs.slice(v.obsFrom, v.obsTo).map((p) => p.p).join("")))) {
              pairs.push([left, right2, true]);
            }
          }
        }
        for (const [left, right2, strict] of pairs) {
          if (nextWord(left.word) !== right2.word || left.obsTo > right2.obsFrom || left.stepFrom === void 0 || right2.stepTo === void 0)
            continue;
          if (repairs.some((r2) => left.stepFrom < r2.to && right2.stepTo > r2.from))
            continue;
          if (strict && open.get(right2.word)?.issue.cls !== "added_word" && intact2.filter((v) => v.obsFrom >= right2.obsTo).length > 1)
            continue;
          if (strict && visits.some((v) => v.word === left.word && v.obsFrom >= left.obsTo && v.obsTo <= right2.obsFrom && counts(v) && !wrong(v)))
            continue;
          if (open.get(right2.word)?.issue.cls === "wrong_word" || visits.some((v) => v.word === right2.word && v.obsFrom >= left.obsTo && v.obsFrom < right2.obsFrom))
            continue;
          if (added.some((a2) => a2.word === right2.word && a2.obsFrom >= left.obsFrom && a2.obsTo <= right2.obsTo))
            continue;
          const from = left.obsFrom, to2 = right2.obsTo;
          const represented = steps2.slice(left.stepFrom, right2.stepTo).flatMap((s) => "obs" in s ? [s.obs] : []);
          if (represented.length !== to2 - from || represented.some((oi, j) => oi !== from + j))
            continue;
          const heard2 = obs.slice(from, to2);
          if (heard2.some((p) => p.junk))
            continue;
          const phones = heard2.map((p) => p.p), n = phones.length;
          const leftLength = words[left.word].end - words[left.word].start, rightLength = words[right2.word].end - words[right2.word].start;
          if (n < leftLength + rightLength + MIN_ADDED)
            continue;
          const leftNow = phones.slice(0, left.obsTo - from), rightNow = phones.slice(right2.obsFrom - from).reverse();
          const leftLimit = Math.min(WRONG * weight(left.word), edgeFit(left.word, leftNow, true, true)[leftNow.length]);
          const rightLimit = Math.min(WRONG * weight(right2.word), edgeFit(right2.word, rightNow, false, true)[rightNow.length]);
          const l = edgeFit(left.word, phones, true, true), r = edgeFit(right2.word, [...phones].reverse(), false, true);
          let joined = Infinity;
          for (let a2 = 0; a2 <= n; a2++)
            joined = Math.min(joined, l[a2] + r[n - a2]);
          const consonants2 = [0];
          for (const p of phones)
            consonants2.push(consonants2.at(-1) + Number(CONSONANTS.has(p)));
          let best = null;
          for (let a2 = 1; a2 + MIN_ADDED < n; a2++) {
            if (l[a2] > leftLimit)
              continue;
            for (let b2 = a2 + MIN_ADDED; b2 < n; b2++) {
              if (consonants2[b2] - consonants2[a2] < 2 || r[n - b2] > rightLimit)
                continue;
              const cost = l[a2] + r[n - b2];
              if (joined - cost < MIN_HARD * UNIT)
                continue;
              if (!best || cost < best.cost || cost === best.cost && b2 - a2 < best.b - best.a)
                best = { a: a2, b: b2, cost };
            }
          }
          if (!best || new Set(phones.slice(best.a, best.b).filter((p) => CONSONANTS.has(p))).size < 2)
            continue;
          const a = from + best.a, b = from + best.b;
          const insertion = Array.from({ length: b - a }, (_, j) => ({ op: "ins", at: words[right2.word].start, obs: a + j }));
          repairs.push({ from: left.stepFrom, to: right2.stepTo, path: [...wordSteps(left.word, from, a), ...insertion, ...wordSteps(right2.word, b, to2)] });
        }
        if (repairs.length) {
          const repaired = [...steps2];
          for (const r of repairs.sort((a, b) => b.from - a.from))
            repaired.splice(r.from, r.to - r.from, ...r.path);
          return judge(repaired, false);
        }
      }
      const stepEdits = [];
      const seen = [...last.keys()];
      const issues = /* @__PURE__ */ new Map();
      if (!seen.length)
        return null;
      const first = Math.min(...seen) + (fromLock ? 1 : 0);
      const reached = Math.max(...seen.filter((wi) => right.has(wi)), first);
      let gap = null;
      const flush = (after) => {
        if (!gap)
          return;
        const expected = words[gap.last].end - words[gap.word].start;
        const enough = Math.max(MIN_ADDED, expected / 2);
        let from = gap.obsFrom;
        const left = last.get(prevWord(gap.word));
        if (gap.word === gap.last && after && after.obsFrom - from < enough && left && right.has(left.word) && left.obsTo < from) {
          const between = visits.filter((v) => counts(v) && v.obsFrom >= left.obsTo && v.obsTo <= after.obsFrom);
          if (between.length === 1 && between[0].word < left.word)
            from = left.obsTo;
        }
        const said = after ? obs.slice(from, after.obsFrom) : [];
        if (said.length >= enough && said.some((p) => CONSONANTS.has(p.p))) {
          if (wrong(scoreGap(gap.word, gap.last, said), gap.last)) {
            issues.set(gap.word, { ...gap, cls: "wrong_word", obsFrom: from, obsTo: after.obsFrom, observed: said.map((p) => p.p).join(""), stringPath: true });
          }
          gap = null;
          return;
        }
        const was = open.get(gap.word)?.issue.cls;
        if (!(gap.last < head || was === "omitted_word" || was === "skipped_passage"))
          return void (gap = null);
        if (rankOmission && gap.word === gap.last && after && !said.length && !issues.has(prevWord(gap.word))) {
          const y = gap.word;
          const x = prevWord(y);
          const left2 = prevWord(x);
          const seg = last.get(x);
          const leftV = last.get(left2);
          if (ayahOf[x] === ayahOf[y] && seg && right.has(x) && seg.obsTo === gap.obsFrom && seg.obsFrom >= 0 && seg.stepFrom !== void 0 && seg.stepTo !== void 0 && leftV && right.has(left2) && leftV.obsTo >= 0 && after.word === nextWord(y)) {
            const from2 = leftV.obsTo;
            const to2 = seg.obsTo;
            const budget = words[x].end - words[x].start + (words[y].end - words[y].start);
            const heard2 = to2 > from2 && to2 - from2 <= budget ? collapseHeld(obs.slice(from2, to2).filter((p) => !p.junk).map((p) => p.p)) : [];
            const written = (wi) => collapseHeld([...ref.slice(words[wi].start, words[wi].end)]);
            if (heard2.length && spanLogP(heard2, written(y), omissionChannel) > spanLogP(heard2, written(x), omissionChannel)) {
              const dels = [];
              for (let k = words[x].start; k < words[x].end; k++)
                dels.push({ op: "del", ref: k });
              let lo3 = seg.stepFrom;
              let hi2 = seg.stepTo;
              for (let k = 0; k < steps2.length; k++) {
                const s = steps2[k];
                const o = s.op === "diag" || s.op === "ins" || s.op === "lead" ? s.obs : -1;
                const at = s.op === "diag" || s.op === "del" ? s.ref : s.op === "ins" ? s.at : -1;
                const w = at >= 0 ? index.wordAt(at) : -1;
                if (o >= from2 && o < to2 || w === x || w === y) {
                  lo3 = Math.min(lo3, k);
                  hi2 = Math.max(hi2, k + 1);
                }
              }
              if (hi2 < steps2.length && steps2[hi2].op === "jump") {
                let k = hi2 + 1;
                while (k < steps2.length && (steps2[k].op === "jump" || steps2[k].op === "lead"))
                  k++;
                const s = steps2[k];
                const at = s && (s.op === "diag" || s.op === "del") ? s.ref : s && s.op === "ins" ? s.at : -1;
                if (at >= 0 && index.wordAt(at) === after.word)
                  hi2++;
              }
              stepEdits.push({ lo: lo3, hi: hi2, path: [...dels, ...chargeAlign(y, from2, to2)] });
              right.delete(x);
              issues.set(x, { cls: "omitted_word", word: x, last: x, obsFrom: from2, obsTo: from2 });
              gap = null;
              return;
            }
          }
        }
        const onStart = (i) => ayahFirst[ayahOf[i.word]] === i.word;
        const alike = (a, b) => {
          const x = skeleton(a), y = skeleton(b);
          if (!x || !y || x === y)
            return false;
          const [longer, shorter] = x.length >= y.length ? [x, y] : [y, x];
          return longer.length === shorter.length + 1 && longer.endsWith(shorter);
        };
        const slide = (match) => {
          const out = [];
          let r = gap;
          for (let v = after; v && nextWord(r.last) === v.word && match(r.word, v.word); v = last.get(nextWord(v.word))) {
            r = { ...r, word: nextWord(r.word), last: v.word, obsFrom: v.obsTo, obsTo: v.obsTo };
            out.push(r);
          }
          let l = gap;
          for (let v = last.get(prevWord(l.word)); v && match(v.word, l.last); v = last.get(prevWord(v.word))) {
            l = { ...l, word: v.word, last: prevWord(l.last), obsFrom: v.obsFrom, obsTo: v.obsFrom };
            out.push(l);
          }
          return out;
        };
        const blankOwned = (from2, to2) => {
          if (!frames || frames.startFrame < 0 || from2 < frames.startFrame || to2 > frames.endFrame)
            return true;
          const owns = Math.log(0.5);
          for (let f = from2; f < to2; f++)
            if (frames.row(f)[0] < owns)
              return false;
          return true;
        };
        const anchored = (i) => {
          const at = i.obsFrom;
          if (at > 0 && at < obs.length && frameMs > 0) {
            const a = obs[at - 1].end + 1, b = obs[at].start;
            if (b - a >= minGapFrames(frameMs) && blankOwned(a, b))
              return true;
          }
          return visits.some((v) => v.consumed > 0 && v.obsFrom >= 0 && v.covered / length(v.word) < MIN_COVERAGE && v.obsFrom <= at && at <= v.obsTo);
        };
        if (!onStart(gap)) {
          const today = slide((a, b) => skeleton(a) === skeleton(b)).find(onStart) ?? gap;
          const pauseSeam = onStart(today) ? void 0 : slide(alike).find((i) => onStart(i) && anchored(i));
          gap = pauseSeam ?? today;
        }
        const start = obs[0]?.start ?? 0;
        const past = gap.last;
        const readBefore = (w) => saidBefore(w, start, past);
        let shown = gap.word;
        while (shown <= gap.last && readBefore(shown))
          shown = nextWord(shown);
        while (gap.last > shown && readBefore(gap.last))
          gap.last = prevWord(gap.last);
        if (shown > gap.last)
          return void (gap = null);
        const n = words.slice(gap.word, gap.last + 1).filter((x) => x.end > x.start).length;
        issues.set(gap.word, { ...gap, cls: n >= 3 ? "skipped_passage" : "omitted_word", ...shown > gap.word && { shownFrom: shown } });
        gap = null;
      };
      for (let wi = first, top = Math.max(...seen); wi <= top; wi++) {
        if (length(wi) === 0)
          continue;
        const v = last.get(wi);
        if (!v) {
          const before = [...last.values()].filter((x) => x.word < wi).reduce((a, x) => Math.max(a, x.obsTo), 0);
          if (gap)
            gap.last = wi;
          else
            gap = { cls: "omitted_word", word: wi, last: wi, obsFrom: before, obsTo: before };
          continue;
        }
        flush(v);
        if (wi === head && v.covered < length(wi))
          continue;
        if (!right.has(wi)) {
          issues.set(wi, { cls: "wrong_word", word: wi, last: wi, obsFrom: v.obsFrom, obsTo: v.obsTo, observed: obs.slice(v.obsFrom, v.obsTo).map((p) => p.p).join(""), stringPath: true });
        }
      }
      flush();
      for (const a of added)
        if (a.word >= first && !issues.has(a.word))
          issues.set(a.word, a);
      const candidates = [];
      const heard = (v) => obs.slice(v.obsFrom, v.obsTo).map((p) => p.p).join("");
      const complete = (v) => v.covered === length(v.word) && v.obsFrom >= 0 && v.stepFrom !== void 0 && v.stepTo !== void 0 && lexical.matches(v.word, heard(v));
      const intact = visits.filter((v) => counts(v) && !wrong(v) && complete(v));
      for (let i = 1; i < intact.length; i++) {
        const left = intact[i - 1], right2 = intact[i], wi = nextWord(left.word);
        if (wi < first || nextWord(wi) !== right2.word || left.obsTo >= right2.obsFrom || issues.has(wi))
          continue;
        if ([left.obsTo, right2.obsFrom].some((at) => obs[at - 1]?.p === obs[at]?.p))
          continue;
        if (visits.some((v) => v.word === wi && complete(v)))
          continue;
        if (added.some((a) => a.obsFrom < right2.obsTo && a.obsTo > left.obsFrom))
          continue;
        const path = steps2.slice(left.stepFrom, right2.stepTo);
        if (path.some((s) => s.op === "jump" || s.op === "lead" || "ref" in s && (index.wordAt(s.ref) < left.word || index.wordAt(s.ref) > right2.word)))
          continue;
        const represented = path.flatMap((s) => "obs" in s ? [s.obs] : []);
        if (represented.length !== right2.obsTo - left.obsFrom || represented.some((oi, j) => oi !== left.obsFrom + j))
          continue;
        if (obs.slice(left.obsFrom, right2.obsTo).some((p) => p.junk))
          continue;
        const observed = obs.slice(left.obsTo, right2.obsFrom).map((p) => p.p).join("");
        if (lexical.alternative(wi, observed, {
          before: ayahOf[left.word] === ayahOf[wi] ? heard(left) : void 0,
          after: ayahOf[right2.word] === ayahOf[wi] ? heard(right2) : void 0
        }))
          candidates.push({
            cls: "wrong_word",
            word: wi,
            last: wi,
            obsFrom: left.obsTo,
            obsTo: right2.obsFrom,
            observed,
            supportRange: [left.obsFrom, right2.obsTo]
          });
      }
      const settled2 = visits.filter((v) => counts(v) && !wrong(v) && v.word >= first && v.obsFrom >= 0 && v.stepFrom !== void 0 && v.stepTo !== void 0);
      for (let i = 0; i < settled2.length - 1; i++) {
        const left = settled2[i], right2 = settled2[i + 1];
        if (nextWord(left.word) !== right2.word || left.obsTo > right2.obsFrom || right2.stepFrom < left.stepTo)
          continue;
        if (issues.has(left.word))
          continue;
        if (settled2.some((v) => v !== left && v.word === left.word && lexical.matches(v.word, heard(v))))
          continue;
        const between = steps2.slice(left.stepTo, right2.stepFrom);
        if (between.some((s) => s.op !== "ins"))
          continue;
        const gap2 = between.flatMap((s) => s.op === "ins" ? [s.obs] : []);
        if (gap2.length !== right2.obsFrom - left.obsTo || gap2.some((oi, j) => oi !== left.obsTo + j))
          continue;
        if (obs.slice(left.obsFrom, right2.obsFrom).some((p) => p.junk))
          continue;
        if (added.some((a) => a.obsFrom < right2.obsFrom && a.obsTo > left.obsFrom))
          continue;
        const observed = obs.slice(left.obsFrom, right2.obsFrom).map((p) => p.p).join("");
        const ending = lexical.ending(left.word, observed);
        if (!ending?.observedConsonant)
          continue;
        candidates.push({
          cls: "wrong_word",
          word: left.word,
          last: left.word,
          obsFrom: left.obsFrom,
          obsTo: right2.obsFrom,
          observed,
          wordLocal: true
        });
      }
      for (let i = 0; i < settled2.length - 1; i++) {
        const left = settled2[i], right2 = settled2[i + 1];
        if (nextWord(left.word) !== right2.word || left.obsTo > right2.obsFrom || right2.stepFrom < left.stepTo)
          continue;
        if (issues.has(left.word) || candidates.some((c) => c.word === left.word))
          continue;
        if (settled2.some((v) => v !== left && v.word === left.word && lexical.matches(v.word, heard(v))))
          continue;
        const alts = lexical.droppedSuffixes(left.word);
        if (!alts.length)
          continue;
        const from = left.obsFrom, to2 = right2.obsTo;
        if (to2 <= from || obs.slice(from, to2).some((p) => p.junk))
          continue;
        if (visits.some((v) => v !== left && v !== right2 && v.obsFrom < to2 && v.obsTo > from))
          continue;
        if (added.some((a) => a.obsFrom < to2 && a.obsTo > from))
          continue;
        const next = ref.slice(words[right2.word].start, words[right2.word].end);
        const written = fitSpan(ref.slice(words[left.word].start, words[left.word].end) + next, from, to2);
        if (!written)
          continue;
        let best = null;
        for (const form2 of alts) {
          const fit = fitSpan(form2 + next, from, to2);
          if (fit && (!best || fit.cost < best.cost))
            best = { form: form2, cost: fit.cost, matches: fit.matches };
        }
        if (!best || written.cost - best.cost < UNIT)
          continue;
        if (!suffixUnspoken(best.form.length, best.matches))
          continue;
        candidates.push({
          cls: "wrong_word",
          word: left.word,
          last: left.word,
          obsFrom: from,
          obsTo: right2.obsFrom > from ? right2.obsFrom : left.obsTo,
          observed: best.form,
          supportRange: [from, to2],
          pair: best.form + next
        });
      }
      for (const left of settled2) {
        if (left.covered !== length(left.word))
          continue;
        if (issues.has(left.word) || candidates.some((c) => c.word === left.word))
          continue;
        if (settled2.some((v) => v !== left && v.word === left.word && lexical.matches(v.word, heard(v))))
          continue;
        const partner = nextWord(left.word);
        if (partner >= words.length || settled2.some((v) => v.word === partner))
          continue;
        const alts = lexical.droppedSuffixes(left.word);
        if (!alts.length)
          continue;
        const later = settled2.find((v) => v.obsFrom >= left.obsTo && v.word > left.word);
        const from = left.obsFrom, to2 = later ? later.obsFrom : left.obsTo;
        if (to2 <= from || obs.slice(from, to2).some((p) => p.junk))
          continue;
        if (visits.some((v) => v !== left && v.word !== partner && v.obsFrom < to2 && v.obsTo > from && counts(v)))
          continue;
        if (added.some((a) => a.obsFrom < to2 && a.obsTo > from))
          continue;
        const next = ref.slice(words[partner].start, words[partner].end);
        if (!next)
          continue;
        const written = fitSpan(ref.slice(words[left.word].start, words[left.word].end) + next, from, to2);
        if (!written)
          continue;
        let best = null;
        for (const form2 of alts) {
          const fit = fitSpan(form2 + next, from, to2);
          if (fit && (!best || fit.cost < best.cost))
            best = { form: form2, cost: fit.cost, matches: fit.matches };
        }
        if (!best || written.cost - best.cost < UNIT)
          continue;
        const seq2 = best.form + next;
        let need = 0, got2 = 0;
        for (let k = 0; k < next.length; k++)
          if (CONSONANTS.has(next[k])) {
            need++;
            const at = best.form.length + k;
            if (best.matches.some((m) => m.refAt === at && obs[m.obs].p === seq2[at]))
              got2++;
          }
        if (!need || got2 < need)
          continue;
        if (!suffixUnspoken(best.form.length, best.matches))
          continue;
        let onsetObs = to2;
        for (const m of best.matches)
          if (m.refAt >= best.form.length)
            onsetObs = Math.min(onsetObs, m.obs);
        candidates.push({
          cls: "wrong_word",
          word: left.word,
          last: left.word,
          obsFrom: from,
          obsTo: onsetObs > from ? onsetObs : left.obsTo,
          observed: best.form,
          supportRange: [from, to2],
          pair: seq2,
          pairOnset: true
        });
      }
      const phraseSpan = (s) => phrases.some((p) => {
        if (Math.abs(p.length - s.length) > Math.ceil(p.length * 0.6) + 4)
          return false;
        const hit = alignSubstring(s, 0, s.length, p, () => true);
        return !!hit && hit.start === 0 && hit.end >= s.length - 1 && hit.cost / UNIT / p.length <= PHRASE_MAX_COST2;
      });
      for (const w1 of new Set(visits.map((v) => v.word))) {
        if (w1 < first || words[w1].end === words[w1].start || ayahFirst[ayahOf[w1]] !== w1)
          continue;
        const prev = prevWord(w1);
        if (prev < 0 || ayahOf[prev] === ayahOf[w1])
          continue;
        const lefts = visits.filter((v) => v.word === prev && complete(v));
        const rights = visits.filter((v) => v.word === w1 && complete(v));
        let best = null;
        for (const right2 of rights)
          for (const left of lefts) {
            if (left.obsTo > right2.obsFrom)
              continue;
            if (left.stepTo !== void 0 && right2.stepFrom !== void 0 && right2.stepFrom < left.stepTo)
              continue;
            if (!best || right2.obsFrom < best.right.obsFrom || right2.obsFrom === best.right.obsFrom && left.obsTo > best.left.obsTo)
              best = { left, right: right2 };
          }
        if (!best || best.right.obsFrom <= best.left.obsTo)
          continue;
        const raw = obs.slice(best.left.obsTo, best.right.obsFrom).filter((p) => !p.junk).map((p) => p.p).join("");
        const said = stripEdge(raw);
        if (!said || phraseSpan(said))
          continue;
        const spelled = lexical.surplusWord(w1, said);
        if (!spelled)
          continue;
        const existing = issues.get(w1);
        if (existing && existing.cls !== "added_word")
          continue;
        issues.set(w1, {
          cls: "added_word",
          word: w1,
          last: w1,
          obsFrom: best.left.obsTo,
          obsTo: best.right.obsFrom,
          observed: said,
          lexicon: true
        });
      }
      const formed = (s) => collapseHeld([...s]).join("");
      const vowel = new Set("aiu\u0101\u012B\u016B");
      const residueConsonant = /* @__PURE__ */ new Set([...CONSONANTS, "\u014B", "\u0271"]);
      const inventory = [...index.tokens];
      const gapBlank = (from, to2) => {
        if (!frames || frames.startFrame < 0 || from < frames.startFrame || to2 > frames.endFrame)
          return true;
        const owns = Math.log(0.5);
        for (let f = from; f < to2; f++)
          if (frames.row(f)[0] < owns)
            return false;
        return true;
      };
      const argmax = (frame) => {
        const row = frames.row(frame);
        let best = 0;
        for (let i = 1; i < row.length; i++)
          if (row[i] > row[best])
            best = i;
        return best;
      };
      const runEndPause = (prev) => {
        if (frameMs <= 0 || prev < 0 || prev + 1 >= obs.length)
          return false;
        let a = obs[prev].end + 1;
        const b = obs[prev + 1].start;
        if (frames && frames.startFrame >= 0 && a >= frames.startFrame && b <= frames.endFrame) {
          const id = tokenId.get(obs[prev].p);
          if (id)
            while (a < b && argmax(a) === id)
              a++;
        }
        return b - a >= minGapFrames(frameMs) && gapBlank(a, b);
      };
      const pausalVisit = (v) => {
        const iso = index.isolatedWordForms?.[v.word];
        if (!iso || v.obsFrom < 0 || v.obsTo <= v.obsFrom || v.stepFrom === void 0 || v.stepTo === void 0)
          return false;
        return formed(heard(v)) === formed(iso) || formed(stripEdge(heard(v))) === formed(stripEdge(iso));
      };
      const residueClear = (at) => {
        if (!frames || frames.startFrame < 0)
          return true;
        const a = obs[at].start, b = obs[at].end + 1;
        if (a < frames.startFrame || b > frames.endFrame)
          return true;
        for (let f = a; f < b; f++) {
          const id = argmax(f);
          if (id !== 0 && residueConsonant.has(inventory[id - 1] ?? ""))
            return false;
        }
        return true;
      };
      const procliticCut = (v) => {
        if (!procliticOnset(v.word) || v.obsFrom < 0 || v.obsTo <= v.obsFrom || v.stepFrom === void 0 || v.stepTo === void 0)
          return null;
        const heardRaw = heard(v);
        const tails = [];
        for (const full of [ref.slice(words[v.word].start, words[v.word].end), index.isolatedWordForms?.[v.word] ?? ""]) {
          if (full && "\u0648\u0641\u0628\u0643\u0644".includes(full[0]) && formed(heardRaw) !== formed(full))
            tails.push(full.slice(1));
        }
        for (const tail of tails) {
          const stem = vowel.has(tail[0] ?? "") ? tail.slice(1) : tail;
          const wantTail = formed(tail), wantStem = formed(stem);
          if (!wantStem)
            continue;
          for (let i = 0; i < heardRaw.length; i++) {
            const suf = formed(heardRaw.slice(i));
            if (suf !== wantTail && suf !== wantStem)
              continue;
            const keepsVowel = suf === wantTail && vowel.has(tail[0] ?? "");
            if (keepsVowel && !residueClear(v.obsFrom + i))
              return null;
            return v.obsFrom + i;
          }
        }
        return null;
      };
      for (const rightWord of new Set(visits.map((v) => v.word))) {
        if (rightWord < first || words[rightWord].end === words[rightWord].start || ayahFirst[ayahOf[rightWord]] === rightWord)
          continue;
        const prev = prevWord(rightWord);
        if (prev < 0 || ayahOf[prev] !== ayahOf[rightWord] || !waqfMarked(prev))
          continue;
        const lefts = visits.filter((v) => v.word === prev && (complete(v) || pausalVisit(v)));
        const rights = visits.filter((v) => v.word === rightWord && (complete(v) || procliticCut(v) !== null));
        let best = null;
        for (const right2 of rights)
          for (const left of lefts) {
            if (left.obsTo > right2.obsFrom)
              continue;
            if (left.stepTo !== void 0 && right2.stepFrom !== void 0 && right2.stepFrom < left.stepTo)
              continue;
            if (!best || right2.obsFrom < best.right.obsFrom || right2.obsFrom === best.right.obsFrom && left.obsTo > best.left.obsTo)
              best = { left, right: right2 };
          }
        if (!best)
          continue;
        const cut = complete(best.right) ? best.right.obsFrom : procliticCut(best.right);
        let pauseAt = best.left.obsTo - 1;
        while (pauseAt + 1 < cut && waqfEdge.has(obs[pauseAt + 1].p))
          pauseAt++;
        if (cut <= best.left.obsTo || !runEndPause(pauseAt))
          continue;
        const raw = obs.slice(best.left.obsTo, cut).filter((p) => !p.junk).map((p) => p.p).join("");
        const said = stripEdge(raw);
        if (!said || phraseSpan(said))
          continue;
        const spelled = lexical.surplusWord(rightWord, said);
        if (!spelled)
          continue;
        const existing = issues.get(rightWord);
        if (existing && existing.cls !== "added_word")
          continue;
        issues.set(rightWord, {
          cls: "added_word",
          word: rightWord,
          last: rightWord,
          obsFrom: best.left.obsTo,
          obsTo: cut,
          observed: said,
          lexicon: true
        });
      }
      const inspectSeams = !!options.seamInsertion || insertionEvidence.size > 0;
      const seamPauses = [0], seamJunk = [0];
      const seamUtterances = [];
      let utteranceFrom = -1;
      for (const [key, value] of seamExcisionCache)
        if (value.until < obs[0].start)
          seamExcisionCache.delete(key);
      if (inspectSeams && frames && frames.startFrame >= 0)
        for (let i = 0; i < obs.length; i++) {
          seamPauses.push(seamPauses[i] + Number(runEndPause(i)));
          seamJunk.push(seamJunk[i] + Number(!!obs[i].junk));
          if (seamPauses[i + 1] > seamPauses[i]) {
            if (utteranceFrom >= 0)
              seamUtterances.push({ from: utteranceFrom, to: i + 1 });
            utteranceFrom = i + 1;
          }
        }
      seamUtterances.sort((a, b) => b.to - b.from - (a.to - a.from) || a.from - b.from);
      if (inspectSeams && frames && frames.startFrame >= 0)
        for (const w1 of new Set(visits.map((v) => v.word))) {
          if (w1 < first || !length(w1) || decided.has(w1) || issues.get(w1)?.lexicon)
            continue;
          const prev = prevWord(w1), w2 = nextWord(w1);
          if (prev < 0 || w2 >= words.length || words[prev].surah !== words[w1].surah)
            continue;
          const inner2 = ayahOf[prev] === ayahOf[w1];
          if (inner2 ? !waqfMarked(prev) : ayahFirst[ayahOf[w1]] !== w1)
            continue;
          const lefts = visits.filter((v) => v.word === prev && v.obsFrom >= 0 && v.obsTo > v.obsFrom);
          const ends = visits.filter((v) => v.word === w2 && v.obsFrom >= 0 && v.obsTo > v.obsFrom);
          let found;
          for (const left of lefts)
            for (const end of ends) {
              if (found || left.obsTo > end.obsFrom)
                continue;
              const from = left.obsFrom, to2 = end.obsTo;
              const f0 = obs[from].start, f1 = obs[to2 - 1].end + 1;
              if (f0 < frames.startFrame || f1 > frames.endFrame)
                continue;
              if (inner2 && seamPauses[end.obsFrom] === seamPauses[from])
                continue;
              if (!seamUtterances.some((s) => s.from >= from && s.to <= end.obsFrom))
                continue;
              const key = JSON.stringify([w1, f0, f1, obs.slice(from, end.obsFrom).map((p) => [p.p, p.start, p.end, !!p.junk])]);
              const cached = seamExcisionCache.get(key);
              if (cached) {
                if (cached.span)
                  found = {
                    cls: "added_word",
                    word: w1,
                    last: w1,
                    obsFrom: from + cached.span.from,
                    obsTo: from + cached.span.to,
                    observed: cached.span.said,
                    lexicon: true
                  };
                continue;
              }
              const forms = [prev, w1, w2].map((wi) => [...new Set([
                ref.slice(words[wi].start, words[wi].end),
                index.isolatedWordForms?.[wi] ?? ""
              ].filter(Boolean))]);
              for (const { from: a, to: b } of seamUtterances) {
                if (found)
                  break;
                if (a < from || b > end.obsFrom)
                  continue;
                if (seamJunk[b] !== seamJunk[a])
                  continue;
                const said = stripEdge(surplusNasal(obs.slice(a, b).map((p) => p.p).join("")));
                if (!said || !lexical.surplusWord(w1, said) || phraseSpan(said))
                  continue;
                if (lexical.fragmentOfSeam(w1, said))
                  continue;
                const margins = excisedNeighbourMargins(frames, (p) => tokenId.get(p) ?? 0, forms, f0, f1, [obs[a].start, obs[b - 1].end + 1]);
                if (!margins || margins.some((m) => m < PHRASE_SWITCH))
                  continue;
                const preceding = prevWord(prev);
                const prefix = visits.filter((v) => v.word === preceding && ayahOf[preceding] === ayahOf[prev] && v.obsFrom >= 0 && v.obsTo <= left.obsFrom).sort((a2, b2) => b2.obsTo - a2.obsTo)[0];
                const candidate = {
                  word: w1,
                  said,
                  fromFrame: obs[a].start,
                  toFrame: obs[b - 1].end + 1,
                  seamFromFrame: f0,
                  seamToFrame: f1,
                  prefixFrame: prefix && obs[prefix.obsFrom].start
                };
                const permitted = options.seamInsertion ? options.seamInsertion(candidate) : (insertionEvidence.get(insertionKey(words[w1], said, candidate.fromFrame, candidate.toFrame)) ?? 0) > 0.5;
                if (!permitted)
                  continue;
                found = { cls: "added_word", word: w1, last: w1, obsFrom: a, obsTo: b, observed: said, lexicon: true };
                break;
              }
              seamExcisionCache.set(key, { until: f1, span: found ? {
                from: found.obsFrom - from,
                to: found.obsTo - from,
                said: found.observed
              } : null });
            }
          if (found)
            issues.set(w1, found);
        }
      for (const e of stepEdits.sort((a, b) => b.lo - a.lo))
        steps2.splice(e.lo, e.hi - e.lo, ...e.path);
      if (rankOmission && trackerLocked)
        for (const slot of visits) {
          const wi = slot.word;
          const fillers = formulas.get(wi);
          if (!fillers || slot.obsFrom < 0 || slot.obsTo <= slot.obsFrom || slot.stepFrom === void 0)
            continue;
          if (wi < first || decided.has(wi))
            continue;
          if (cursor !== wi && (lockedAyah.get(ayahOf[wi])?.wordTo ?? -1) < wi)
            continue;
          const left = visits.find((v) => v.word === wi - 1 && v.obsTo <= slot.obsFrom && counts(v) && !wrong(v));
          const lead2 = left && visits.find((v) => v.word === wi - 2 && v.obsTo <= left.obsFrom && counts(v) && !wrong(v));
          if (!left || !lead2)
            continue;
          const from = slot.obsFrom;
          const next = visits.find((v) => v.obsFrom >= slot.obsTo && v.word > wi);
          const limit = next?.obsFrom ?? obs.length;
          let to2 = slot.obsTo;
          while (to2 < limit && !labelledPause(to2 - 1))
            to2++;
          if (!labelledPause(to2 - 1))
            continue;
          if (obs.slice(from, to2).some((p) => p.junk))
            continue;
          const path = steps2.slice(slot.stepFrom).filter((s) => "obs" in s && s.obs >= from && s.obs < to2);
          if (path.length !== to2 - from || path.some((s) => s.op !== "diag" && s.op !== "ins" || index.wordAt(s.op === "ins" ? s.at : s.ref) !== wi))
            continue;
          const said = stripEdge(obs.slice(from, to2).map((p) => p.p).join(""));
          const phones = (s) => collapseHeld([...stripEdge(s)]);
          if (!said)
            continue;
          const written = ref.slice(words[wi].start, words[wi].end);
          let best = spanLogP(phones(said), phones(written), omissionChannel);
          let alternative = null;
          for (const filler of fillers) {
            const score = spanLogP(phones(said), phones(filler), omissionChannel);
            if (score > best) {
              best = score;
              alternative = filler;
            }
          }
          if (!alternative)
            continue;
          candidates.push({
            cls: "wrong_word",
            word: wi,
            last: wi,
            obsFrom: from,
            obsTo: to2,
            observed: said
          });
        }
      for (const m of maddNow(steps2).flags) {
        if (issues.has(m.word) || decided.has(m.word))
          continue;
        const drop = madd.drops.get(m.word);
        const visit = visits.find((v) => v.word === m.word && v.obsFrom >= 0 && v.obsFrom <= m.consObs && v.obsTo > m.consObs);
        issues.set(m.word, {
          cls: "wrong_word",
          word: m.word,
          last: m.word,
          obsFrom: visit?.obsFrom ?? m.consObs,
          obsTo: m.hamzaObs,
          observed: drop.alt,
          madd: true
        });
        right.delete(m.word);
      }
      const closingSlot = (wi, fallbackFrom) => {
        if (ayahLast[ayahOf[wi]] !== wi)
          return null;
        const ayah = ayahOf[wi];
        const prev = prevWord(wi);
        let anchored = -1;
        for (const v of visits) {
          if (v.word !== prev || v.obsFrom < 0 || v.obsTo <= anchored)
            continue;
          if (visits.some((u) => u.obsFrom >= 0 && u.word > prev && u.obsTo > 0 && u.obsTo <= v.obsFrom))
            continue;
          anchored = v.obsTo;
        }
        const start = anchored >= 0 ? anchored : fallbackFrom;
        if (start < 0 || start > obs.length)
          return null;
        let limit = obs.length;
        for (const v of visits) {
          if (v.obsFrom < start || ayahOf[v.word] === ayah)
            continue;
          if (v.obsFrom < limit)
            limit = v.obsFrom;
        }
        if (limit <= start)
          return null;
        let to2 = -1;
        for (let i = start; i < limit; i++) {
          if (PAUSE_TOKEN.has(obs[i].p)) {
            to2 = i;
            break;
          }
          if (i + 1 < obs.length && runEndPause(i)) {
            to2 = i + 1;
            break;
          }
        }
        return to2 > start ? { from: start, to: to2 } : null;
      };
      const slotText = (from, to2) => obs.slice(from, to2).filter((p) => !p.junk && !PAUSE_TOKEN.has(p.p)).map((p) => p.p);
      const mannerContradicts = (wi, phones) => {
        const heard2 = lastManner(phones.join(""));
        const written = pausalManner(wi);
        return !!heard2 && !!written && heard2 !== written;
      };
      for (const [wi, issue] of [...issues]) {
        if (issue.phrase || issue.word !== wi)
          continue;
        if (issue.cls !== "wrong_word" && issue.cls !== "omitted_word")
          continue;
        const slot = closingSlot(wi, issue.obsFrom);
        if (!slot)
          continue;
        const phones = slotText(slot.from, slot.to);
        if (!mannerContradicts(wi, phones))
          continue;
        if (issue.cls === "wrong_word" && issue.last === wi) {
          issue.manner = true;
          continue;
        }
        if (issue.cls !== "omitted_word" || issue.word !== wi)
          continue;
        const consonant = phones.some((p) => CONSONANTS.has(p) || MANNER[p] === "nasal");
        if (phones.length < 2 || !consonant)
          continue;
        issues.set(wi, {
          cls: "wrong_word",
          word: wi,
          last: wi,
          obsFrom: slot.from,
          obsTo: slot.to,
          observed: phones.join(""),
          stringPath: true,
          manner: true
        });
      }
      return { issues, lexical: candidates, head, furthest: reached, steps: steps2, right, bound: new Set(last.keys()), visits: visits.filter(counts) };
    };
    const onset = (steps2, issue) => {
      if (issue.phrase)
        return true;
      const next = nextWord(issue.last);
      if (next >= words.length)
        return false;
      let n = 0;
      for (const s of steps2)
        if (s.op === "diag" && s.obs >= issue.obsTo && index.wordAt(s.ref) === next && ref[s.ref] === obs[s.obs].p)
          n++;
      return n >= Math.min(ONSET, words[next].end - words[next].start);
    };
    const readOnPast = (o, visits, minimumWords = 2) => {
      const skip = o.issue.cls === "skipped_passage";
      const tail = visits.at(-1);
      if (!tail || tail.word <= o.issue.last)
        return false;
      const after = /* @__PURE__ */ new Set();
      const afterSince = /* @__PURE__ */ new Set();
      for (const v of visits) {
        if (v.word <= o.issue.last || v.obsFrom < 0 || wrong(v))
          continue;
        after.add(v.word);
        if (obs[v.obsFrom].start * frameMs >= o.sinceMs)
          afterSince.add(v.word);
      }
      const trackerPast = trackerLocked && cursor > o.issue.last;
      if (skip) {
        const delay2 = confirm.after === "delay" && !trackerPast ? Math.min(confirm.ms, 500) : 0;
        if (nowMs - o.sinceMs < delay2)
          return false;
        return after.size >= minimumWords && sureOf(o);
      }
      const delay = confirm.after === "delay" ? Math.min(confirm.ms, 300) : 0;
      if (nowMs - o.sinceMs < delay)
        return false;
      return after.size >= minimumWords && (afterSince.size >= 1 || trackerPast) && sureOf(o);
    };
    const phraseMayContinue = (o, visits) => {
      let from = Infinity;
      for (const v of visits)
        if (v.word > o.issue.last && v.obsFrom >= 0 && !wrong(v))
          from = Math.min(from, v.obsFrom);
      if (!Number.isFinite(from))
        return false;
      const heard = obs.slice(from).filter((p) => !p.junk).map((p) => p.p).join("");
      if (!heard)
        return false;
      return phrases.some((p) => {
        const a = alignSubstring(p, 0, p.length, heard, () => true);
        return a !== null && a.cost / UNIT / heard.length <= PHRASE_MAX_COST2;
      });
    };
    const parallelCandidates = (aligned) => {
      if (!frames || frames.startFrame < 0 || !parallels.size)
        return [];
      let loW = Infinity;
      let hiW = -1;
      for (const s of aligned)
        if (s.op === "diag") {
          const wi = index.wordAt(s.ref);
          if (wi < loW)
            loW = wi;
          if (wi > hiW)
            hiW = wi;
        }
      if (hiW < loW)
        return [];
      const ids = (s) => [...s].map((p) => tokenId.get(p) ?? 0);
      const covered = (start, length) => {
        const w0 = words[start].start;
        const w1 = words[start + length - 1].end;
        const entry = start;
        const exit = start + length - 1;
        let from = -1;
        let to2 = -1;
        let entryDiag = false;
        let exitDiag = false;
        let run = false;
        const reset = () => {
          from = -1;
          to2 = -1;
          entryDiag = false;
          exitDiag = false;
          run = false;
        };
        for (const s of aligned) {
          if (s.op === "jump" || s.op === "lead") {
            if (exitDiag)
              break;
            reset();
            continue;
          }
          const refAt = s.op === "ins" ? s.at : s.ref;
          if (refAt < w0 || refAt >= w1) {
            if (exitDiag)
              break;
            if (run)
              reset();
            continue;
          }
          run = true;
          const wi = index.wordAt(Math.min(refAt, w1 - 1));
          if (s.op === "diag" && wi === entry)
            entryDiag = true;
          if (s.op === "diag" && wi === exit)
            exitDiag = true;
          if ("obs" in s && entryDiag) {
            if (from < 0)
              from = s.obs;
            to2 = s.obs + 1;
          }
        }
        return entryDiag && exitDiag && to2 > from ? { from, to: to2 } : null;
      };
      const collapse = (t) => collapseHeld([...t]).join("");
      const switchedClarity = (path, span) => {
        const heard = obs.slice(span.from, span.to);
        const said = heard.map((p) => p.p).join("");
        const wCol = collapse(path.written), aCol = collapse(path.alt), sCol = collapse(said);
        const off = new Set(align(path.written, said).flatMap((o) => o.op === "sub" || o.op === "ins" ? [o.obsAt] : []));
        const on2 = align(path.alt, said).flatMap((o) => o.op === "match" && off.has(o.obsAt) ? [heard[o.obsAt].conf] : []);
        if (on2.length)
          return on2.reduce((a, c) => a + c, 0) / on2.length;
        const edits = (a, b) => align(a, b).filter((o) => o.op !== "match").length;
        return edits(aCol, sCol) < edits(wCol, sCol) ? 1 : 0;
      };
      const out = [];
      const taken = /* @__PURE__ */ new Set();
      for (let w = loW; w <= hiW; w++) {
        const paths = parallels.get(w);
        if (!paths || taken.has(w) || decided.has(w))
          continue;
        let best = null;
        for (const path of paths) {
          const span = covered(path.start, 4);
          if (!span)
            continue;
          const f0 = obs[span.from].start;
          const f1 = obs[span.to - 1].end + 1;
          if (f1 - f0 < 4 || f0 < frames.startFrame || f1 > frames.endFrame)
            continue;
          const altNll = frames.nll(ids(collapse(path.alt)), f0, f1);
          if (!Number.isFinite(altNll))
            continue;
          let speech = 0;
          let heard = 0;
          const blankOwns = Math.log(0.5);
          for (let f = f0; f < f1; f++) {
            const row = frames.row(f);
            if (row[0] >= blankOwns)
              continue;
            let top = row[1];
            for (let i = 2; i < row.length; i++)
              if (row[i] > top)
                top = row[i];
            speech += Math.exp(top);
            heard++;
          }
          if (heard < 4 || speech / heard < PHRASE_PEAK)
            continue;
          const margin = frames.nll(ids(collapse(path.written)), f0, f1) - altNll;
          const need = switchedClarity(path, span) < UNSURE ? 2 * support : PHRASE_SWITCH;
          if (!(margin >= need) || best && margin <= best.margin)
            continue;
          best = { path, span, margin, need };
        }
        if (!best)
          continue;
        taken.add(w);
        out.push({
          cls: "wrong_word",
          word: w,
          last: w,
          obsFrom: best.span.from,
          obsTo: best.span.to,
          observed: best.path.altWord,
          supportRange: [best.span.from, best.span.to],
          phrase: { written: best.path.written, alt: best.path.alt, need: best.need }
        });
      }
      return out;
    };
    const evaluate = (out, final) => {
      if (watching.size && (final || cursor >= 0 && !spanStillOpen(cursor))) {
        resolveWatching();
        releaseFrozen(out, false);
      }
      if (anchor === null || !obs.length)
        return;
      setWindow();
      steps = align2();
      const judged = judge(steps);
      const beforeGap = pendingGap;
      noteLock();
      const issues = judged?.issues ?? /* @__PURE__ */ new Map();
      if (beforeGap && (!pendingGap || beforeGap.left !== pendingGap.left || beforeGap.right !== pendingGap.right)) {
        closeGap(out, issues, beforeGap.left, beforeGap.right, true);
      }
      if (pendingGap)
        closeGap(out, issues, pendingGap.left, pendingGap.right, final);
      keepLedger(issues);
      const bound = judged?.bound ?? /* @__PURE__ */ new Set();
      if (ledgerSpans.size)
        for (const [wi, issue] of [...issues]) {
          if (issue.cls !== "skipped_passage" || ledgerSpans.has(wi))
            continue;
          for (const [, last] of ledgerSpans) {
            if (issue.word <= last)
              continue;
            let same = true;
            for (let w = last + 1; w < issue.word; w++) {
              if (words[w].end === words[w].start)
                continue;
              if (!bound.has(w) || !copyText.has(w)) {
                same = false;
                break;
              }
            }
            if (same) {
              issues.delete(wi);
              break;
            }
          }
        }
      if (!judged && !issues.size)
        return;
      if (judged)
        steps = judged.steps;
      const head = judged?.head ?? cursor;
      const reached = judged?.furthest ?? cursor;
      const right = judged?.right ?? /* @__PURE__ */ new Set();
      if (judged) {
        for (const candidate of judged.lexical) {
          if (supported(candidate, true) !== true)
            continue;
          issues.set(candidate.word, candidate);
          right.delete(candidate.word);
        }
      }
      for (const candidate of parallelCandidates(steps)) {
        const existing = [...issues.values()].find((i) => i.word <= candidate.word && candidate.word <= i.last);
        if (existing && !(existing.cls === "omitted_word" && existing.word === candidate.word && existing.last === candidate.word))
          continue;
        if (supported(candidate, true) !== true)
          continue;
        issues.set(candidate.word, candidate);
        right.delete(candidate.word);
      }
      if (judged)
        for (const [wi, added] of [...issues]) {
          if (added.cls !== "added_word" || added.lexicon || decided.has(wi))
            continue;
          const wrong2 = issues.get(prevWord(wi));
          if (!wrong2 || wrong2.cls !== "wrong_word")
            continue;
          const location2 = toRef(wrong2.word);
          const confirmed = decided.has(wrong2.word) ? emitted.find((e) => e.state === "confirmed" && e.errorClass === "wrong_word" && e.location.surah === location2.surah && e.location.ayah === location2.ayah && e.location.word === location2.word) : void 0;
          if (decided.has(wrong2.word) && !confirmed)
            continue;
          const union = swapTailUnion(wrong2, added, {
            nextWord,
            visits: judged.visits,
            labelledPause,
            heard: (span) => heardSpan({ ...wrong2, ...span }),
            spellsWord: lexical.surplusWord
          });
          if (!union)
            continue;
          issues.set(wrong2.word, { ...wrong2, heardUnion: union });
          issues.delete(wi);
          if (confirmed)
            confirmed.observed = union.observed;
        }
      for (const wi of [...issues.keys()])
        if (wi >= words.length)
          issues.delete(wi);
      furthest = Math.max(furthest, reached);
      for (const [wi, o] of [...open]) {
        const now = issues.get(wi);
        if (!now) {
          if (heldSlot(wi) && wi < anchor) {
            freezeSlot(wi, o);
            continue;
          }
          open.delete(wi);
          out.push(event(o, "resolved"));
          ledgerSpans.delete(wi);
        } else {
          const moved = now.cls !== o.issue.cls;
          o.issue = now;
          if (moved)
            out.push(event(o, "suspected"));
        }
      }
      for (const [wi, issue] of issues) {
        if (open.has(wi) || decided.has(wi))
          continue;
        if (issue.cls === "skipped_passage" && (overlapsConfirmedSkip(issue.word, issue.last) || [...open.values()].some((o2) => o2.issue.cls === "skipped_passage" && issue.word <= o2.issue.last && o2.issue.word <= issue.last))) {
          continue;
        }
        const o = { id: `${words[wi].surah}:${words[wi].ayah}:${words[wi].word}#${++seq}`, issue, sinceMs: nowMs, ...occurrencesOn ? { occurrence } : {} };
        open.set(wi, o);
        out.push(event(o, "suspected"));
      }
      for (const o of [...open.values()]) {
        const { issue } = o;
        const omission = issue.cls === "omitted_word" || issue.cls === "skipped_passage";
        const followed = issue.pairOnset || onset(steps, issue);
        const past = head !== issue.word || issue.pairOnset === true && final;
        const due = omission ? final || placed && ayahOf[reached] >= ayahOf[issue.last] + 2 : past && followed && (confirm.after === "next-word" || nowMs - o.sinceMs >= confirm.ms || final && declared && (!latched || (policy.finaliseFree ?? true)) && [...right].some((wi) => wi > issue.last));
        if (heldSlot(issue.word))
          continue;
        if (due)
          decide(o, out);
        else if (final)
          decide(o, out, "uncertain");
        else if (omission && declared && !latched && judged) {
          if (afterOmissionWords !== void 0 && readOnPast(o, judged.visits, afterOmissionWords) && !phraseMayContinue(o, judged.visits)) {
            decide(o, out);
          } else if (omissionDue && !o.due && readOnPast(o, judged.visits)) {
            o.due = true;
            out.push(event(o, "suspected"));
          }
        }
      }
      if (latched && passage) {
        passage.from = Math.max(passage.from, ayahFirst[Math.max(0, ayahOf[anchor] - 1)]);
        passage.to = Math.max(passage.to, furthest, anchor);
      }
      if (!final && obs.length > MAX_WINDOW)
        commit(steps, out);
    };
    const commit = (steps2, out) => {
      const limit = obs.length - KEEP;
      let cut = -1;
      let at = -1;
      for (let k = 0; k < steps2.length; k++) {
        const s = steps2[k];
        if (s.op !== "diag" || s.obs >= limit)
          continue;
        const next = steps2[k + 1];
        if (isWordStart(s.ref + 1) && next?.op === "diag" && next.ref === s.ref + 1) {
          cut = s.obs + 1;
          at = s.ref + 1;
        }
      }
      if (cut < 0)
        return;
      const floor = obs[cut].start;
      for (const b of maddNow(steps2).baseline)
        if (b.frame < floor && !pastMadd.some((p) => p.frame === b.frame))
          pastMadd.push(b);
      const word = index.wordAt(at);
      for (const o of [...open.values()])
        if (o.issue.word < word && heldSlot(o.issue.word))
          freezeSlot(o.issue.word, o);
      for (const o of [...open.values()])
        if (o.issue.word < word && !heldSlot(o.issue.word))
          decide(o, out);
      for (const o of open.values()) {
        const range = o.issue.supportRange;
        const union = o.issue.heardUnion;
        o.issue = {
          ...o.issue,
          obsFrom: Math.max(0, o.issue.obsFrom - cut),
          obsTo: Math.max(0, o.issue.obsTo - cut),
          ...union ? { heardUnion: { ...union, obsFrom: Math.max(0, union.obsFrom - cut), obsTo: Math.max(0, union.obsTo - cut) } } : {},
          ...range ? { supportRange: [Math.max(0, range[0] - cut), Math.max(0, range[1] - cut)] } : {}
        };
      }
      obs = obs.slice(cut);
      anchor = word;
      lead = 0;
      fromLock = false;
    };
    const track = (events, out) => {
      let next = null;
      for (const e of events) {
        if (e.type !== "position")
          continue;
        const p = e;
        if (p.relocated) {
          trackerLocked = placed = true;
          const from = wordIndex(p.relocated.from);
          const to2 = wordIndex(p.relocated.to);
          resolveWatching();
          if (from >= 0 && to2 >= 0 && from !== to2)
            rebase(from, to2, out);
          else
            releaseFrozen(out, false);
          continue;
        }
        if (p.state === "locked" && p.observed[0]) {
          cursor = wordIndex(p.observed[0].word);
          if (p.spanHold) {
            noteSpan(cursor);
            noteSpan(wordIndex(p.observed[0].span.start));
          }
        }
        if (p.hold === "start") {
          const skip = slotWords();
          resolveWatching();
          releaseFrozen(out, false);
          sealOpen(out, skip);
        }
        if (p.state !== "locked") {
          trackerLocked = false;
          if (latched && passage) {
            passage = void 0;
            declared = false;
          }
          if (declared)
            continue;
          if (anchor !== null)
            dropAnchor(out);
          next = null;
          continue;
        }
        trackerLocked = placed = true;
        const start = wordIndex(p.observed[0].span.start);
        const end = wordIndex(p.observed[0].word);
        if (latched && !passage) {
          passage = { from: start, to: end };
          declared = true;
          next = start;
          continue;
        }
        if (declared) {
          if (end - start + 1 < JUMP_WORDS || !offPassage(start) || !offPassage(end) || fitsPassage(start, end))
            continue;
          if (latched)
            passage = { from: start, to: end };
          else
            declared = false;
          if (anchor !== null)
            dropAnchor(out);
          next = start;
          continue;
        }
        if (passage && !offPassage(end)) {
          declared = true;
          if (anchor !== null)
            dropAnchor(out);
          next = start;
          continue;
        }
        if (anchor === null)
          next ??= start;
        else if (words[end].start < lo2 || words[end].start >= hi) {
          dropAnchor(out);
          next = start;
        }
      }
      return next;
    };
    const newOccurrencePass = (from) => {
      let again = false;
      for (const wi of [...decided])
        if (wi >= from)
          decided.delete(wi), again = true;
      if (!again)
        return;
      occurrence++;
      for (let i = confirmedSkips.length - 1; i >= 0; i--)
        if (confirmedSkips[i].last >= from)
          confirmedSkips.splice(i, 1);
      for (const a of [...ledgerDone])
        if (a >= ayahOf[from])
          ledgerDone.delete(a);
    };
    const anchorOn = (next, events) => {
      if (anchor === null && next === null && declared && obs.length) {
        anchor = passage.from;
        lead = obs.length;
        fromLock = false;
        furthest = -1;
      } else if (anchor === null && next !== null) {
        if (occurrencesOn)
          newOccurrencePass(next);
        anchor = next;
        const end = events.filter((e) => e.type === "position").at(-1).observed[0].word;
        const endWord = wordIndex(end);
        const span = words[endWord].end - words[next].start;
        lead = Math.max(0, obs.length - span - 4);
        fromLock = true;
        furthest = modernRef ? Math.max(next, endWord) : -1;
      }
    };
    return {
      push(evidence, events) {
        for (const p of evidence.phonemes)
          for (const m of p.seamInsertions ?? []) {
            if (Number.isFinite(m.marginal) && m.marginal >= 0 && m.marginal <= 1 && Number.isInteger(m.fromFrame) && m.toFrame > m.fromFrame) {
              const key = insertionKey(m.word, m.observed, m.fromFrame, m.toFrame);
              insertionEvidence.set(key, Math.max(insertionEvidence.get(key) ?? 0, m.marginal));
            }
          }
        const out = [];
        frameMs = evidence.frameMs;
        if (frames && evidence.posteriors)
          frames.append(evidence.posteriors);
        const next = track(events, out);
        const before = obs.length;
        obs.push(...evidence.phonemes.map((p) => ({ ...p })));
        chunkFrom = before;
        markPhrases(before);
        const lastPh = obs.at(-1);
        if (lastPh)
          nowMs = Math.max(nowMs, (lastPh.end + 1) * frameMs);
        anchorOn(next, events);
        if (anchor === null) {
          if (obs.length > HISTORY)
            obs = obs.slice(-HISTORY);
        } else {
          evaluate(out, false);
        }
        if (frames && obs.length) {
          const floor = ledgerFloor();
          frames.dropBefore(floor === null ? obs[0].start : Math.min(obs[0].start, floor));
        }
        return out;
      },
      end(events = []) {
        const out = [];
        const next = track(events, out);
        anchorOn(next, events);
        evaluate(out, true);
        return out;
      },
      mistakes() {
        return emitted.filter((e) => e.state === "confirmed" || policy.countResolved && e.state === "resolved");
      }
    };
  }

  // node_modules/@tilawa/core/dist/engine/v6-gate.js
  var sigmoid = (x) => x >= 0 ? 1 / (1 + Math.exp(-x)) : Math.exp(x) / (1 + Math.exp(x));
  function defaultV6GateConfig() {
    const memBase = {
      bias: -4.2,
      wVerifierLlr: 0.42,
      wStreamLlr: 0.18,
      wHoldDurationDeficit: 0,
      wHoldAbsence: 0,
      wVadRecitation: 0.35,
      wVadNonSpeech: -2.2,
      wSignalQuality: 1.4,
      wVerifierEditRatio: 2,
      wDeclaredBonus: 0.35,
      confirmThreshold: 0.72,
      uncertainThreshold: 0.35,
      minSignalQuality: 0.25
    };
    const phoneBase = {
      bias: -4.5,
      wVerifierLlr: 0.55,
      wStreamLlr: 0.08,
      wHoldDurationDeficit: 0,
      wHoldAbsence: 0,
      wVadRecitation: 0.4,
      wVadNonSpeech: -2.5,
      wSignalQuality: 1.5,
      wVerifierEditRatio: 1.2,
      wDeclaredBonus: 0.25,
      confirmThreshold: 0.78,
      uncertainThreshold: 0.4,
      minSignalQuality: 0.3
    };
    const holdBase = {
      bias: -3.8,
      wVerifierLlr: 0.15,
      wStreamLlr: 0.05,
      wHoldDurationDeficit: 2.6,
      wHoldAbsence: 3.2,
      wVadRecitation: 0.3,
      wVadNonSpeech: -2.5,
      wSignalQuality: 1.4,
      wVerifierEditRatio: 0,
      wDeclaredBonus: 0.2,
      confirmThreshold: 0.8,
      uncertainThreshold: 0.42,
      minSignalQuality: 0.32
    };
    return {
      schema: "tilawa.v6.gate/1",
      classes: {
        wrong_word: { ...memBase },
        omitted_word: { ...memBase, wVadRecitation: -0.45, bias: -3.6 },
        added_word: { ...memBase, wVadRecitation: 1.2, bias: -4.6 },
        skipped_passage: { ...memBase, bias: -3.4 },
        makharij: { ...phoneBase },
        short_vowel: { ...phoneBase, bias: -4.3 },
        long_vowel: { ...phoneBase, bias: -4.3 },
        tafkheem: { ...phoneBase, bias: -4.1 },
        qalqalah: { ...phoneBase, bias: -4.1 },
        shadda: { ...holdBase },
        ghunna: { ...holdBase },
        madd_natural: { ...holdBase, wHoldDurationDeficit: 3.4, wHoldAbsence: 1.8 }
      }
    };
  }
  function evaluateV6Gate(errorClass, f, cfg = defaultV6GateConfig()) {
    const p = cfg.classes[errorClass];
    const deficit = Math.max(0, 1 - f.holdDurationRatio);
    const absence = Math.max(0, Math.min(1, 1 - f.holdPeakProb));
    const llrCap = p.maxVerifierLlr ?? 30;
    const llr = Math.max(-20, Math.min(llrCap, f.verifierLlr));
    const er = Math.max(0, Math.min(2, f.verifierEditRatio));
    const errFit = Math.max(0, Math.min(2, f.errorHypEditRatio ?? 0));
    const flankFit = Math.max(0, Math.min(1, f.flankFitRatio ?? 1));
    const llrPerPh = Math.max(-10, Math.min(15, f.llrPerPhoneme ?? 0));
    const logit = p.bias + p.wVerifierLlr * llr + p.wStreamLlr * f.streamLlr + p.wHoldDurationDeficit * deficit + p.wHoldAbsence * absence + p.wVadRecitation * f.vadRecitationProb + p.wVadNonSpeech * f.vadNonSpeechProb + p.wSignalQuality * f.signalQuality + p.wVerifierEditRatio * er + (f.declaredMode ? p.wDeclaredBonus : 0) + (p.wErrorHypEditRatio ?? 0) * errFit + (p.wFlankFitRatio ?? 0) * flankFit + (p.wLlrPerPhoneme ?? 0) * llrPerPh;
    const probability = sigmoid(logit);
    if (probability >= p.confirmThreshold) {
      if (f.signalQuality < p.minSignalQuality) {
        return { state: "uncertain", probability, logit, reason: "low_signal_quality" };
      }
      return { state: "confirmed", probability, logit, reason: "confirmed" };
    }
    if (probability >= p.uncertainThreshold) {
      return { state: "uncertain", probability, logit, reason: "below_confirm_threshold" };
    }
    return { state: "pass", probability, logit, reason: "pass" };
  }

  // node_modules/@tilawa/core/dist/engine/v6-word-align.js
  function alignWordsCtc40ms(pf, index, wordIndices, frameFrom, frameTo, options) {
    const f0 = Math.max(pf.startFrame, frameFrom);
    const f1 = Math.min(pf.endFrame, frameTo);
    const T = f1 - f0;
    if (T <= 0 || wordIndices.length === 0)
      return null;
    const tokMap = options.tokenToId;
    const labels = [];
    const wordLabelRanges = [];
    for (const wi of wordIndices) {
      const w = index.words[wi];
      if (!w || w.end <= w.start)
        continue;
      const lo2 = labels.length;
      for (let p = w.start; p < w.end; p++) {
        const id = tokMap.get(index.phonemes[p]);
        if (id !== void 0 && id > 0)
          labels.push(id);
      }
      if (labels.length > lo2) {
        wordLabelRanges.push({ wi, lo: lo2, hi: labels.length });
      }
    }
    const L = labels.length;
    if (L === 0)
      return null;
    const S = 2 * L + 1;
    if (T < L)
      return null;
    const stateTok = new Int32Array(S);
    for (let i = 0; i < L; i++)
      stateTok[2 * i + 1] = labels[i];
    const NEG_INF = -1e30;
    let prev = new Float64Array(S).fill(NEG_INF);
    let cur = new Float64Array(S).fill(NEG_INF);
    const bp = new Uint8Array(T * S);
    const row0 = pf.row(f0);
    prev[0] = row0[0];
    prev[1] = row0[stateTok[1]];
    for (let t = 1; t < T; t++) {
      const row = pf.row(f0 + t);
      const bpOff = t * S;
      cur.fill(NEG_INF);
      for (let s2 = 0; s2 < S; s2++) {
        let best = prev[s2];
        let delta = 0;
        if (s2 >= 1 && prev[s2 - 1] > best) {
          best = prev[s2 - 1];
          delta = 1;
        }
        if (s2 >= 2 && stateTok[s2] !== 0 && stateTok[s2] !== stateTok[s2 - 2] && prev[s2 - 2] > best) {
          best = prev[s2 - 2];
          delta = 2;
        }
        if (best > NEG_INF * 0.5) {
          cur[s2] = best + row[stateTok[s2]];
          bp[bpOff + s2] = delta;
        }
      }
      const tmp = prev;
      prev = cur;
      cur = tmp;
    }
    let s = prev[S - 1] >= prev[S - 2] ? S - 1 : S - 2;
    if (prev[s] <= NEG_INF * 0.5)
      return null;
    const path = new Int32Array(T);
    for (let t = T - 1; t >= 0; t--) {
      path[t] = s;
      s -= bp[t * S + s];
    }
    const lblFirst = new Int32Array(L).fill(-1);
    const lblLast = new Int32Array(L).fill(-1);
    const lblSumLp = new Float64Array(L);
    const lblCnt = new Int32Array(L);
    for (let t = 0; t < T; t++) {
      const st = path[t];
      if ((st & 1) === 1) {
        const li = st >> 1;
        const absF = f0 + t;
        if (lblFirst[li] === -1)
          lblFirst[li] = absF;
        lblLast[li] = absF;
        lblSumLp[li] += pf.row(absF)[stateTok[st]];
        lblCnt[li]++;
      }
    }
    const shift10 = options.shift10ms ?? 0;
    const spans = [];
    for (const r of wordLabelRanges) {
      let wStart = -1;
      let wEnd = -1;
      let sumLp = 0;
      let cnt = 0;
      for (let li = r.lo; li < r.hi; li++) {
        if (lblFirst[li] !== -1) {
          if (wStart === -1 || lblFirst[li] < wStart)
            wStart = lblFirst[li];
          if (lblLast[li] + 1 > wEnd)
            wEnd = lblLast[li] + 1;
          sumLp += lblSumLp[li];
          cnt += lblCnt[li];
        }
      }
      if (wStart === -1 || wEnd <= wStart)
        continue;
      const s10 = Math.max(0, wStart * 4 + shift10 - 2);
      const e10 = Math.max(s10 + 8, wEnd * 4 + shift10 + 2);
      spans.push({
        wi: r.wi,
        start40: wStart,
        end40: wEnd,
        start10: s10,
        end10: e10,
        meanLogProb: cnt > 0 ? sumLp / cnt : -10
      });
    }
    return spans;
  }
  function backfillPrefixWordsCtc(pf, index, lockedWordIndices, frameFrom, frameTo, options) {
    if (lockedWordIndices.length === 0)
      return [];
    const firstWi = lockedWordIndices[0];
    const firstW = index.words[firstWi];
    if (!firstW)
      return [...lockedWordIndices];
    const maxK = options.maxBackfill ?? 3;
    const minWi = options.minWi ?? 0;
    const f0 = Math.max(pf.startFrame, frameFrom);
    const f1 = Math.min(pf.endFrame, frameTo);
    if (f1 <= f0)
      return [...lockedWordIndices];
    const encodeWord = (wi) => {
      const w = index.words[wi];
      if (!w || w.end <= w.start)
        return [];
      const ids = [];
      for (let p = w.start; p < w.end; p++) {
        const id = options.tokenToId.get(index.phonemes[p]);
        if (id !== void 0 && id > 0)
          ids.push(id);
      }
      return ids;
    };
    const tailWis = lockedWordIndices.slice(0, Math.min(6, lockedWordIndices.length));
    const tailIds = tailWis.flatMap(encodeWord);
    if (!tailIds.length)
      return [...lockedWordIndices];
    const fullBaseAligned = alignWordsCtc40ms(pf, index, lockedWordIndices, f0, f1, { tokenToId: options.tokenToId });
    const tailEnd = fullBaseAligned && fullBaseAligned.length >= tailWis.length ? Math.min(f1, fullBaseAligned[tailWis.length - 1].end40 + 2) : f1;
    const baseTailAligned = alignWordsCtc40ms(pf, index, tailWis, f0, tailEnd, { tokenToId: options.tokenToId });
    const baseFirstLp = baseTailAligned?.[0]?.meanLogProb ?? -10;
    let bestK = 0;
    let bestNll = pf.nll(tailIds, f0, tailEnd);
    const prefWis = [];
    for (let k = 1; k <= maxK; k++) {
      const candWi = firstWi - k;
      if (candWi < minWi)
        break;
      const cw = index.words[candWi];
      if (!cw || cw.surah !== firstW.surah || cw.ayah !== firstW.ayah)
        break;
      const candWordIds = encodeWord(candWi);
      if (!candWordIds.length)
        break;
      prefWis.unshift(candWi);
      const candWis = [...prefWis, ...tailWis];
      const fullIds = [...prefWis.flatMap(encodeWord), ...tailIds];
      if (tailEnd - f0 < fullIds.length)
        break;
      const nll = pf.nll(fullIds, f0, tailEnd);
      const minGain = Math.max(8, 2 * candWordIds.length);
      if (nll >= bestNll - minGain)
        break;
      const candAligned = alignWordsCtc40ms(pf, index, candWis, f0, tailEnd, { tokenToId: options.tokenToId });
      if (!candAligned || candAligned.length !== candWis.length)
        break;
      let prefixValid = true;
      for (let pi = 0; pi < k; pi++) {
        const sp = candAligned[pi];
        if (sp.meanLogProb < -1.25 || sp.end40 - sp.start40 < 2) {
          prefixValid = false;
          break;
        }
      }
      if (!prefixValid || candAligned[k].meanLogProb < baseFirstLp - 0.35)
        break;
      bestNll = nll;
      bestK = k;
    }
    if (bestK === 0)
      return [...lockedWordIndices];
    const added = [];
    for (let k = bestK; k >= 1; k--)
      added.push(firstWi - k);
    return [...added, ...lockedWordIndices];
  }
  function fillSpokenGapsCtc(pf, index, wordIndices, frameFrom, frameTo, options) {
    if (wordIndices.length < 2)
      return [...wordIndices];
    const f0 = Math.max(pf.startFrame, frameFrom);
    const f1 = Math.min(pf.endFrame, frameTo);
    if (f1 <= f0)
      return [...wordIndices];
    const minGain = options.minGainNats ?? 3;
    const encodeWord = (wi) => {
      const w = index.words[wi];
      if (!w || w.end <= w.start)
        return [];
      const ids = [];
      for (let p = w.start; p < w.end; p++) {
        const id = options.tokenToId.get(index.phonemes[p]);
        if (id !== void 0 && id > 0)
          ids.push(id);
      }
      return ids;
    };
    let cur = [...wordIndices];
    let curIds = cur.flatMap(encodeWord);
    if (f1 - f0 < curIds.length)
      return cur;
    let curNll = pf.nll(curIds, f0, f1);
    for (let i = 0; i < cur.length - 1; i++) {
      if (cur[i + 1] === cur[i] + 2) {
        const midWi = cur[i] + 1;
        const wA = index.words[cur[i]];
        const wM = index.words[midWi];
        const wB = index.words[cur[i + 1]];
        if (!wA || !wM || !wB || wM.surah !== wA.surah || wM.ayah !== wA.ayah)
          continue;
        const cand = [...cur.slice(0, i + 1), midWi, ...cur.slice(i + 1)];
        const candIds = cand.flatMap(encodeWord);
        if (f1 - f0 < candIds.length)
          continue;
        const candNll = pf.nll(candIds, f0, f1);
        if (candNll < curNll - minGain) {
          cur = cand;
          curNll = candNll;
          i++;
        }
      }
    }
    return cur;
  }

  // node_modules/@tilawa/core/dist/engine/pronunciation.js
  var MAKHARIJ_TABLE = [
    { sounds: "\u0642\u0643", errorClass: "consonant_qaf_kaf" },
    { sounds: "\u0635\u0633", errorClass: "consonant_sad_sin" },
    { sounds: "\u0636\u062F", errorClass: "consonant_dad_dal" },
    { sounds: "\u0637\u062A", errorClass: "consonant_ta_ta" },
    { sounds: "\u062D\u0647", errorClass: "consonant_h_ha" },
    { sounds: "\u0639\u0621", errorClass: "consonant_ain_hamza" },
    { sounds: "\u0630\u0632\u062F", errorClass: "consonant_dhal_zay" },
    { sounds: "\u062B\u0633\u062A", errorClass: "consonant_tha_sin" },
    { sounds: "\u0638\u0630\u0632\u0636", errorClass: "consonant_zha_dhal" },
    { sounds: "\u062E\u062D\u063A", errorClass: "consonant_kha_ha" },
    { sounds: "\u0634\u0633", errorClass: "consonant_shin_sin" },
    { sounds: "aiu", errorClass: "short_vowel" },
    { sounds: "\u0101\u012B\u016B", errorClass: "long_vowel" },
    { sounds: "\u0101a", errorClass: "vowel_length" },
    { sounds: "\u012Bi", errorClass: "vowel_length" },
    { sounds: "\u016Bu", errorClass: "vowel_length" }
  ];
  var CONFUSION = /* @__PURE__ */ new Map();
  for (const { sounds, errorClass } of MAKHARIJ_TABLE) {
    for (const a of sounds) {
      for (const b of sounds) {
        if (a !== b && !CONFUSION.has(a + b))
          CONFUSION.set(a + b, errorClass);
      }
    }
  }
  var PRON_ALLOPHONE_BASE = {
    "\u026B": "\u0644",
    "\u0280": "\u0631",
    "\u014B": "\u0646",
    "\u0271": "\u0645",
    Q: "\u0642",
    T: "\u0637",
    B: "\u0628",
    J: "\u062C",
    D: "\u062F"
  };
  var confusionClass = (expected, heard) => {
    const direct = CONFUSION.get(expected + heard);
    if (direct)
      return direct;
    const eb = PRON_ALLOPHONE_BASE[expected] ?? expected;
    const hb = PRON_ALLOPHONE_BASE[heard] ?? heard;
    return eb === hb ? null : CONFUSION.get(eb + hb) ?? null;
  };

  // node_modules/@tilawa/core/dist/runtime/v6-verifier.js
  var CROP_PAD_10MS = 12;
  var SHORT_VOWELS2 = /* @__PURE__ */ new Set(["a", "i", "u"]);
  var LONG_VOWELS = /* @__PURE__ */ new Set(["\u0101", "\u012B", "\u016B"]);
  var LONG_TO_SHORT = { "\u0101": "a", "\u012B": "i", "\u016B": "u" };
  var TAFKHEEM_PAIR = /* @__PURE__ */ new Set(["\u0644:\u026B", "\u026B:\u0644", "\u0631:\u0280", "\u0280:\u0631"]);
  var QALQALAH_PAIR = /* @__PURE__ */ new Set(["\u0642:Q", "Q:\u0642", "\u0637:T", "T:\u0637", "\u0628:B", "B:\u0628", "\u062C:J", "J:\u062C", "\u062F:D", "D:\u062F"]);
  var QALQALAH_CHARS = /* @__PURE__ */ new Set(["Q", "T", "B", "J", "D"]);
  var BA_RELEASE_LLR = 9;
  var WAW_FA_LLR = 5;
  var LEXICAL_ALLOPHONE_BASE = {
    "\u026B": "\u0644",
    "\u0280": "\u0631",
    "\u014B": "\u0646",
    "\u0271": "\u0645",
    Q: "\u0642",
    T: "\u0637",
    B: "\u0628",
    J: "\u062C",
    D: "\u062F"
  };
  function lexicalWordKey(phonemes) {
    let out = "";
    for (let i = 0; i < phonemes.length; i++) {
      const raw = phonemes[i];
      if (raw === "\xA7")
        continue;
      const ch = LEXICAL_ALLOPHONE_BASE[raw] ?? raw;
      if (LONG_VOWELS.has(ch) && out.endsWith(ch))
        continue;
      out += ch;
    }
    if (out.length > 1 && SHORT_VOWELS2.has(out[out.length - 1])) {
      out = out.slice(0, -1);
    }
    return out;
  }
  var knownQuranWordsCache = /* @__PURE__ */ new WeakMap();
  function knownQuranLexicalKeys(index) {
    let cached = knownQuranWordsCache.get(index);
    if (cached)
      return cached;
    cached = /* @__PURE__ */ new Set();
    const add = (raw) => {
      if (!raw)
        return;
      const k = lexicalWordKey(raw);
      if (k.length >= 2)
        cached.add(k);
    };
    for (let wi = 0; wi < index.words.length; wi++) {
      const w = index.words[wi];
      add(index.phonemes.slice(w.start, w.end));
      for (const f of index.wordForms?.[wi] ?? [])
        add(f);
      for (const f of index.waqfForms?.[wi] ?? [])
        add(f);
      add(index.waslForms?.[wi]);
      for (const f of index.isolatedWordForms?.[wi] ?? [])
        add(f);
    }
    knownQuranWordsCache.set(index, cached);
    return cached;
  }
  function ownWordLexicalKeys(index, wi) {
    const out = /* @__PURE__ */ new Set();
    const w = index.words[wi];
    const add = (raw) => {
      if (!raw)
        return;
      const k = lexicalWordKey(raw);
      if (k)
        out.add(k);
    };
    add(index.phonemes.slice(w.start, w.end));
    for (const f of index.wordForms?.[wi] ?? [])
      add(f);
    for (const f of index.waqfForms?.[wi] ?? [])
      add(f);
    add(index.waslForms?.[wi]);
    for (const f of index.isolatedWordForms?.[wi] ?? [])
      add(f);
    return out;
  }
  function isAttestedLexicalWordSwap(index, wi, pClass, expCh, obsCh, altWordStr) {
    if (!expCh || !obsCh || !altWordStr)
      return false;
    const eligible = pClass === "long_vowel" && LONG_VOWELS.has(expCh) && LONG_VOWELS.has(obsCh) || pClass === "makharij" && confusionClass(expCh, obsCh) === null;
    if (!eligible)
      return false;
    const altKey = lexicalWordKey(altWordStr);
    if (altKey.length < 2)
      return false;
    if (ownWordLexicalKeys(index, wi).has(altKey))
      return false;
    return knownQuranLexicalKeys(index).has(altKey);
  }
  function isWawFaSwap(index, wi, expCh, obsCh, altWordStr) {
    const pair = `${expCh}${obsCh}`;
    return (pair === "\u0648\u0641" || pair === "\u0641\u0648") && index.phonemes[index.words[wi].start] === expCh && altWordStr?.[0] === obsCh;
  }
  var MAX_VERIFIER_FRAMES_10MS = 600;
  var RELIABLE_SKIP_VERIFIER_FRAMES_10MS = 400;
  var RELIABLE_ADDED_VERIFIER_FRAMES_10MS = 450;
  function safeLlr(a, b) {
    if (!Number.isFinite(a) && !Number.isFinite(b))
      return 0;
    if (!Number.isFinite(a))
      return 60;
    if (!Number.isFinite(b))
      return -60;
    return Math.max(-60, Math.min(60, a - b));
  }
  function dedupeIdSeqs(seqs, maxCount = 4) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const s of seqs) {
      if (!s.length)
        continue;
      const k = s.join(",");
      if (seen.has(k))
        continue;
      seen.add(k);
      out.push(s);
      if (out.length >= maxCount)
        break;
    }
    return out;
  }
  function greedyDecode(logProbs, t20, V, ignoreId = -1) {
    const out = [];
    let prev = -1;
    for (let t = 0; t < t20; t++) {
      const off = t * V;
      let best = 0;
      let bestV = logProbs[off];
      for (let v = 1; v < V; v++) {
        if (logProbs[off + v] > bestV) {
          bestV = logProbs[off + v];
          best = v;
        }
      }
      if (best !== prev && best !== 0 && best !== ignoreId)
        out.push(best);
      prev = best;
    }
    return out;
  }
  function editDistanceIds(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    let cur = new Array(b.length + 1);
    for (let i = 1; i <= a.length; i++) {
      cur[0] = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      [prev, cur] = [cur, prev];
    }
    return prev[b.length];
  }
  function computeFlankFit(leftIds, rightIds, hyp) {
    const denom = leftIds.length + rightIds.length;
    if (denom === 0)
      return 1;
    const leftHyp = leftIds.length ? hyp.slice(0, Math.min(hyp.length, leftIds.length + 2)) : [];
    const rightHyp = rightIds.length ? hyp.slice(Math.max(0, hyp.length - rightIds.length - 2)) : [];
    const edL = leftIds.length ? editDistanceIds(leftIds, leftHyp) : 0;
    const edR = rightIds.length ? editDistanceIds(rightIds, rightHyp) : 0;
    return Math.max(0, Math.min(1, 1 - (edL + edR) / denom));
  }
  function editBacktrace(a, b) {
    const n = a.length;
    const m = b.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i2 = 0; i2 <= n; i2++)
      dp[i2][0] = i2;
    for (let j2 = 0; j2 <= m; j2++)
      dp[0][j2] = j2;
    for (let i2 = 1; i2 <= n; i2++) {
      for (let j2 = 1; j2 <= m; j2++) {
        const sub = dp[i2 - 1][j2 - 1] + (a[i2 - 1] === b[j2 - 1] ? 0 : 1);
        dp[i2][j2] = Math.min(sub, dp[i2 - 1][j2] + 1, dp[i2][j2 - 1] + 1);
      }
    }
    const ops = [];
    let i = n;
    let j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
        if (a[i - 1] !== b[j - 1]) {
          ops.push({ op: "sub", expIdx: i - 1, expId: a[i - 1], hypId: b[j - 1] });
        }
        i--;
        j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
        ops.push({ op: "del", expIdx: i - 1, expId: a[i - 1], hypId: 0 });
        i--;
      } else {
        ops.push({ op: "ins", expIdx: i, expId: 0, hypId: b[j - 1] });
        j--;
      }
    }
    return ops.reverse();
  }
  function classifyPhonemeEdit(expCh, hypCh) {
    if (expCh && hypCh) {
      const pair = `${expCh}:${hypCh}`;
      if (TAFKHEEM_PAIR.has(pair))
        return "tafkheem";
      if (QALQALAH_PAIR.has(pair))
        return "qalqalah";
      if (LONG_VOWELS.has(expCh) || LONG_VOWELS.has(hypCh))
        return "long_vowel";
      if (SHORT_VOWELS2.has(expCh) && SHORT_VOWELS2.has(hypCh))
        return "short_vowel";
      return "makharij";
    }
    const ch = expCh || hypCh;
    if (QALQALAH_CHARS.has(ch))
      return "qalqalah";
    if (LONG_VOWELS.has(ch))
      return "long_vowel";
    if (SHORT_VOWELS2.has(ch))
      return "short_vowel";
    return "makharij";
  }
  function applySingleEdit(expIds, e) {
    if (e.op === "sub") {
      const alt = expIds.slice();
      alt[e.expIdx] = e.hypId;
      return alt;
    }
    if (e.op === "del") {
      return [...expIds.slice(0, e.expIdx), ...expIds.slice(e.expIdx + 1)];
    }
    return [...expIds.slice(0, e.expIdx), e.hypId, ...expIds.slice(e.expIdx)];
  }
  function createV6Verifier(manifest, backend) {
    const charToId = /* @__PURE__ */ new Map();
    const idToChar = [""];
    for (let i = 0; i < manifest.tokens.length; i++) {
      const ch = manifest.tokens[i];
      charToId.set(ch, i + 1);
      idToChar.push(ch);
    }
    const V = manifest.vocabSize;
    const shift10 = manifest.streamShift10ms ?? 0;
    const nsId = charToId.get("\xA7") ?? -1;
    const encode = (s) => {
      const out = [];
      for (const ch of s) {
        const id = charToId.get(ch);
        if (id !== void 0 && id > 0 && id !== nsId)
          out.push(id);
      }
      return out;
    };
    const isAyahEndWord = (index, wi) => {
      const w = index.words[wi];
      const next = index.words[wi + 1];
      return !next || next.ayah !== w.ayah || next.surah !== w.surah;
    };
    const legalFormsOf = (index, wi, isWaqf, isPhraseStart = false) => {
      const w = index.words[wi];
      const base2 = index.phonemes.slice(w.start, w.end);
      const ayahEnd = isAyahEndWord(index, wi);
      const out = [];
      const add = (s) => {
        if (s && !out.includes(s))
          out.push(s);
      };
      const iso = index.isolatedWordForms?.[wi];
      const hamzaPrefix = isPhraseStart && iso && iso.length >= 2 && iso[0] === "\u0621" && SHORT_VOWELS2.has(iso[1]) && !base2.startsWith("\u0621") ? iso.slice(0, 2) : "";
      if (isWaqf === true) {
        const wq = index.waqfForms?.[wi];
        if (wq && wq.length) {
          for (const f of wq) {
            add(f);
            if (hamzaPrefix && !f.startsWith("\u0621"))
              add(hamzaPrefix + f);
          }
        }
        if (hamzaPrefix) {
          add(iso);
          add(hamzaPrefix + base2);
        }
        add(base2);
        return out;
      }
      if (isWaqf === false) {
        if (ayahEnd) {
          const ws2 = index.waslForms?.[wi];
          add(ws2);
          if (hamzaPrefix && ws2 && !ws2.startsWith("\u0621"))
            add(hamzaPrefix + ws2);
        }
        if (hamzaPrefix)
          add(hamzaPrefix + base2);
        add(base2);
        return out;
      }
      add(base2);
      if (hamzaPrefix)
        add(hamzaPrefix + base2);
      const forms = index.wordForms?.[wi];
      if (forms) {
        for (const f of forms)
          add(f);
      }
      return out;
    };
    const pushIfEmit = (findings, includePass, kind, wi, errorClass, features, gateCfg, observedTokens) => {
      const gate = evaluateV6Gate(errorClass, features, gateCfg);
      if (includePass || gate.state !== "pass") {
        findings.push({
          kind,
          wi,
          errorClass,
          gate,
          features,
          verifierLlr: features.verifierLlr,
          verifierEditRatio: features.verifierEditRatio,
          holdPeakProb: features.holdPeakProb,
          holdDurationRatio: features.holdDurationRatio,
          signalQuality: features.signalQuality,
          observedTokens
        });
      }
    };
    const bInputs = backend.inputNames;
    const useCtxMask = manifest.inDim === 83 || Boolean(bInputs?.includes("feats_83"));
    const pad10 = useCtxMask ? 16 : CROP_PAD_10MS;
    const encodeFlankCands = (index, wis, opts) => {
      const valid = wis.filter((i) => i >= 0 && i < index.words.length && index.words[i].end > index.words[i].start);
      if (!valid.length)
        return [];
      const maxCands = opts.maxCands ?? 4;
      if (valid.length === 1) {
        const wi = valid[0];
        const forms = opts.allowEndWaqf ? legalFormsOf(index, wi, void 0, Boolean(opts.allowStartHamza)) : legalFormsOf(index, wi, false, Boolean(opts.allowStartHamza));
        return dedupeIdSeqs(forms.map(encode), maxCands);
      }
      const firstForms = dedupeIdSeqs(legalFormsOf(index, valid[0], false, Boolean(opts.allowStartHamza)).map(encode), 2);
      const midIds = [];
      for (let k = 1; k < valid.length - 1; k++) {
        const w = index.words[valid[k]];
        midIds.push(...encode(index.phonemes.slice(w.start, w.end)));
      }
      const lastWi = valid[valid.length - 1];
      const lastForms = dedupeIdSeqs((opts.allowEndWaqf ? legalFormsOf(index, lastWi, void 0, false) : legalFormsOf(index, lastWi, false, false)).map(encode), 2);
      const out = [];
      for (const f of firstForms) {
        for (const l of lastForms) {
          out.push([...f, ...midIds, ...l]);
        }
      }
      return dedupeIdSeqs(out, maxCands);
    };
    const basmalahIdsOf = (index) => {
      const ids = [];
      for (let i = 0; i < Math.min(8, index.words.length); i++) {
        const w = index.words[i];
        if (w.surah !== 1 || w.ayah !== 1)
          break;
        ids.push(...encode(index.phonemes.slice(w.start, w.end)));
      }
      return ids;
    };
    return {
      manifest,
      backend,
      async verifyCandidate(span, cmvn, index, gateCfg = defaultV6GateConfig(), opts = {}) {
        const includePass = Boolean(opts.includePass);
        const tgtStart = Math.max(0, span.start10ms - shift10);
        const tgtEnd = Math.max(tgtStart + 4, span.end10ms - shift10);
        const resolvedLeftWis = span.leftWis && span.leftWis.length ? [...span.leftWis] : span.prevWi != null && span.prevWi >= 0 && span.prevWi < index.words.length ? [span.prevWi] : [];
        const resolvedRightWis = span.rightWis && span.rightWis.length ? [...span.rightWis] : span.nextWi != null && span.nextWi >= 0 && span.nextWi < index.words.length ? [span.nextWi] : [];
        const usePhraseCtx = (span.kind === "aligned_word" || span.kind === "word_gap" || span.kind === "skipped_span" || span.kind === "unassigned_speech") && span.phraseStart10ms != null && span.phraseEnd10ms != null && span.phraseEnd10ms > span.phraseStart10ms && (resolvedLeftWis.length > 0 || resolvedRightWis.length > 0);
        const cropMaskStart = usePhraseCtx ? Math.max(0, span.phraseStart10ms - shift10) : tgtStart;
        const cropMaskEnd = usePhraseCtx ? Math.max(cropMaskStart + 4, span.phraseEnd10ms - shift10) : tgtEnd;
        const s10 = Math.max(0, cropMaskStart - pad10);
        const e10 = Math.max(s10 + 16, cropMaskEnd + pad10);
        const crop = cmvn.sliceWithSilenceTrim(s10, e10, cropMaskStart, cropMaskEnd, span.vad20, span.total20 ?? 0, 16, MAX_VERIFIER_FRAMES_10MS, 30, span.kind === "aligned_word" ? Infinity : 350);
        if (!crop)
          return [];
        if (span.kind === "skipped_span" && crop.trimmedFrames > RELIABLE_SKIP_VERIFIER_FRAMES_10MS) {
          if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length)
            return [];
          const occ = span.occupancyRatio ?? 1;
          const endWi = Math.max(span.wi, Math.min(index.words.length - 1, span.endWi ?? span.wi + 1));
          const skipIds = [];
          for (let k = span.wi; k <= endWi; k++) {
            const w = index.words[k];
            if (w && w.end > w.start)
              skipIds.push(...encode(index.phonemes.slice(w.start, w.end)));
          }
          if (!skipIds.length)
            return [];
          let verifierLlr2 = occ >= 0.5 ? -20 : 0;
          let editRatio2 = Math.max(0, Math.min(1, 1 - occ));
          let obsStr = "";
          if (span.streamSeqNll) {
            const leftCands = encodeFlankCands(index, resolvedLeftWis, {
              allowStartHamza: Boolean(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
              allowEndWaqf: true,
              maxCands: 4
            });
            const rightCands = encodeFlankCands(index, resolvedRightWis, {
              allowStartHamza: true,
              allowEndWaqf: true,
              maxCands: 4
            });
            if (leftCands.length && rightCands.length) {
              let bestWithoutNll = Infinity;
              let bestWithoutIds = [...leftCands[0], ...rightCands[0]];
              for (const pIds of leftCands) {
                for (const nIds of rightCands) {
                  const cand = [...pIds, ...nIds];
                  const nll = span.streamSeqNll(cand);
                  if (nll < bestWithoutNll) {
                    bestWithoutNll = nll;
                    bestWithoutIds = cand;
                  }
                }
              }
              let bestWithNll = Infinity;
              let bestWithIds = [...leftCands[0], ...skipIds, ...rightCands[0]];
              for (const pIds of leftCands) {
                for (const nIds of rightCands) {
                  const cand = [...pIds, ...skipIds, ...nIds];
                  const nll = span.streamSeqNll(cand);
                  if (nll < bestWithNll) {
                    bestWithNll = nll;
                    bestWithIds = cand;
                  }
                }
              }
              verifierLlr2 = safeLlr(bestWithNll, bestWithoutNll);
              const sHyp = span.streamPhraseHyp ? [...span.streamPhraseHyp] : [];
              obsStr = sHyp.map((id) => idToChar[id] ?? "").join("");
              if (!Number.isFinite(bestWithNll) && Number.isFinite(bestWithoutNll)) {
                editRatio2 = 1;
              } else if (sHyp.length > 0) {
                editRatio2 = Math.max(0, Math.min(1, (editDistanceIds(bestWithIds, sHyp) - editDistanceIds(bestWithoutIds, sHyp)) / Math.max(1, skipIds.length)));
              }
            }
          }
          const features = {
            verifierLlr: verifierLlr2,
            streamLlr: span.streamLlr,
            holdDurationRatio: Math.max(0, Math.min(1, occ)),
            holdPeakProb: 1,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality: 1,
            verifierEditRatio: editRatio2,
            declaredMode: span.declaredMode
          };
          const findings2 = [];
          pushIfEmit(findings2, includePass, span.kind, span.wi, "skipped_passage", features, gateCfg, obsStr);
          return findings2;
        }
        if (span.kind === "unassigned_speech" && crop.trimmedFrames > RELIABLE_ADDED_VERIFIER_FRAMES_10MS) {
          if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length || !span.streamSeqNll)
            return [];
          const leftCands = encodeFlankCands(index, resolvedLeftWis, {
            allowStartHamza: Boolean(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
            allowEndWaqf: true,
            maxCands: 4
          });
          const rightCands = encodeFlankCands(index, resolvedRightWis, {
            allowStartHamza: true,
            allowEndWaqf: true,
            maxCands: 4
          });
          if (!leftCands.length || !rightCands.length)
            return [];
          const targetW = index.words[span.wi];
          const allowBasmalah = Boolean(targetW) && targetW.ayah === 1 && targetW.word === 1 && targetW.surah !== 1 && targetW.surah !== 9;
          const basmalahIds = allowBasmalah ? basmalahIdsOf(index) : [];
          const restartSeqs = [];
          if (targetW) {
            for (let back = 2; back <= 3; back++) {
              const startW = span.wi - back;
              if (startW >= 0 && index.words[startW]?.surah === targetW.surah && index.words[startW]?.ayah === targetW.ayah) {
                const seq = [];
                for (let k = startW; k < span.wi; k++) {
                  const w = index.words[k];
                  if (w && w.end > w.start)
                    seq.push(...encode(index.phonemes.slice(w.start, w.end)));
                }
                if (seq.length >= 4)
                  restartSeqs.push(seq);
              }
            }
          }
          let bestENll = Infinity;
          let bestL = leftCands[0];
          let bestR = rightCands[0];
          let bestEIds = [...bestL, ...bestR];
          for (const lIds of leftCands) {
            for (const rIds of rightCands) {
              const lr = [...lIds, ...rIds];
              const repeats = [];
              if (lIds.length > 0)
                repeats.push([0, lIds.length - 1]);
              if (rIds.length > 0)
                repeats.push([lIds.length, lr.length - 1]);
              const nll = span.streamSeqNll(lr, repeats);
              if (nll < bestENll) {
                bestENll = nll;
                bestL = lIds;
                bestR = rIds;
                bestEIds = lr;
              }
              if (basmalahIds.length > 0) {
                const withBasm = [...lIds, ...basmalahIds, ...rIds];
                const bNll = span.streamSeqNll(withBasm);
                if (bNll < bestENll) {
                  bestENll = bNll;
                  bestL = lIds;
                  bestR = rIds;
                  bestEIds = withBasm;
                }
              }
              for (const rSeq of restartSeqs) {
                const withRestart = [...lIds, ...rSeq, ...rIds];
                const rNll = span.streamSeqNll(withRestart);
                if (rNll < bestENll) {
                  bestENll = rNll;
                  bestL = lIds;
                  bestR = rIds;
                  bestEIds = withRestart;
                }
              }
            }
          }
          const sHyp = span.streamPhraseHyp ? [...span.streamPhraseHyp] : [];
          const xCands = [];
          const hintIds = span.observedHint ? encode(span.observedHint) : [];
          if (hintIds.length >= 2)
            xCands.push(hintIds);
          if (sHyp.length > 0) {
            const baseLR = [...bestL, ...bestR];
            const bPos = bestL.length;
            const ops = editBacktrace(baseLR, sHyp);
            const insAtBoundary = [];
            for (const op of ops) {
              if (op.op === "ins" && op.expIdx >= Math.max(0, bPos - 1) && op.expIdx <= Math.min(baseLR.length, bPos + 1)) {
                insAtBoundary.push(op.hypId);
              }
            }
            if (insAtBoundary.length && bestL.length && insAtBoundary[0] === bestL[bestL.length - 1])
              insAtBoundary.shift();
            if (insAtBoundary.length && bestR.length && insAtBoundary[insAtBoundary.length - 1] === bestR[0])
              insAtBoundary.pop();
            if (insAtBoundary.length >= 2)
              xCands.push(insAtBoundary);
          }
          const uniqueX = dedupeIdSeqs(xCands, 3);
          if (!uniqueX.length)
            return [];
          let bestANll = Infinity;
          let bestAIds = [...bestL, ...uniqueX[0], ...bestR];
          let bestXLen = uniqueX[0].length;
          for (const xIds of uniqueX) {
            for (const lIds of leftCands) {
              for (const rIds of rightCands) {
                const cand = [...lIds, ...xIds, ...rIds];
                const nll = span.streamSeqNll(cand);
                if (Number.isFinite(nll) && nll < bestANll) {
                  bestANll = nll;
                  bestAIds = cand;
                  bestXLen = xIds.length;
                }
              }
            }
          }
          if (!Number.isFinite(bestANll))
            return [];
          const verifierLlr2 = safeLlr(bestENll, bestANll);
          const editRatio2 = !Number.isFinite(bestENll) ? 1 : sHyp.length > 0 ? Math.max(0, Math.min(1, (editDistanceIds(bestEIds, sHyp) - editDistanceIds(bestAIds, sHyp)) / Math.max(1, bestXLen))) : 0.5;
          const features = {
            verifierLlr: verifierLlr2,
            streamLlr: span.streamLlr,
            holdDurationRatio: 1,
            holdPeakProb: 1,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality: 1,
            verifierEditRatio: editRatio2,
            declaredMode: span.declaredMode
          };
          const findings2 = [];
          pushIfEmit(findings2, includePass, span.kind, span.wi, "added_word", features, gateCfg, sHyp.map((id) => idToChar[id] ?? "").join(""));
          return findings2;
        }
        if (crop.exceededMaxFrames && span.kind === "word_gap") {
          return [];
        }
        let feedKey = "feats_82";
        let feedData = crop.data;
        let feedDim = 82;
        if (useCtxMask) {
          feedKey = "feats_83";
          feedDim = 83;
          feedData = new Float32Array(crop.frames * 83);
          const relLo = crop.relLo;
          const relHi = crop.relHi;
          for (let t = 0; t < crop.frames; t++) {
            feedData.set(crop.data.subarray(t * 82, (t + 1) * 82), t * 83);
            feedData[t * 83 + 82] = t >= relLo && t < relHi ? 1 : 0;
          }
        }
        const out = await backend.run({
          [feedKey]: { type: "float32", data: feedData, dims: [1, crop.frames, feedDim] },
          lengths_10ms: { type: "int64", data: BigInt64Array.from([BigInt(crop.frames)]), dims: [1] }
        });
        const logProbs = out.verifier_phonemes?.data;
        const holds = out.verifier_holds?.data;
        const quality = out.verifier_quality?.data;
        const l20Arr = out.lengths_20ms?.data;
        if (!logProbs || !holds || !quality)
          return [];
        const t20 = l20Arr ? Number(l20Arr[0]) : Math.floor((crop.frames + 1) / 2);
        if (t20 <= 0)
          return [];
        let qSum = 0;
        for (let t = 0; t < t20; t++)
          qSum += quality[t];
        const signalQuality = qSum / t20;
        const rowAt = (f) => logProbs.subarray(f * V, (f + 1) * V);
        const hyp = greedyDecode(logProbs, t20, V, nsId);
        const observedTokens = hyp.map((id) => idToChar[id] ?? "").join("");
        const findings = [];
        if (span.kind === "word_gap") {
          if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length)
            return [];
          const endWi = Math.max(span.wi, Math.min(index.words.length - 1, span.endWi ?? span.wi));
          const missingWis = [];
          for (let k = span.wi; k <= endWi; k++) {
            if (index.words[k] && index.words[k].end > index.words[k].start)
              missingWis.push(k);
          }
          if (!missingWis.length)
            return [];
          const leftCands = encodeFlankCands(index, resolvedLeftWis, {
            allowStartHamza: Boolean(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
            allowEndWaqf: true,
            maxCands: 4
          });
          const rightCands = encodeFlankCands(index, resolvedRightWis, {
            allowStartHamza: true,
            allowEndWaqf: true,
            maxCands: 4
          });
          const missingCands = encodeFlankCands(index, missingWis, {
            allowStartHamza: true,
            allowEndWaqf: true,
            maxCands: 4
          });
          if (!leftCands.length || !rightCands.length || !missingCands.length)
            return [];
          let bestWithoutNll = Infinity;
          let bestWithoutL = leftCands[0];
          let bestWithoutR = rightCands[0];
          let bestWithoutIds = [...leftCands[0], ...rightCands[0]];
          for (const pIds of leftCands) {
            for (const nIds of rightCands) {
              const cand = [...pIds, ...nIds];
              const nll = ctcNll(rowAt, cand, 0, t20);
              if (nll < bestWithoutNll) {
                bestWithoutNll = nll;
                bestWithoutL = pIds;
                bestWithoutR = nIds;
                bestWithoutIds = cand;
              }
            }
          }
          let bestWithNll = Infinity;
          let bestWithIds = [...leftCands[0], ...missingCands[0], ...rightCands[0]];
          let bestMissingLen = missingCands[0].length;
          for (const pIds of leftCands) {
            for (const mIds of missingCands) {
              for (const nIds of rightCands) {
                const cand = [...pIds, ...mIds, ...nIds];
                const nll = ctcNll(rowAt, cand, 0, t20);
                if (nll < bestWithNll) {
                  bestWithNll = nll;
                  bestWithIds = cand;
                  bestMissingLen = mIds.length;
                }
              }
            }
          }
          const verifierLlr2 = safeLlr(bestWithNll, bestWithoutNll);
          const editRatio2 = !Number.isFinite(bestWithNll) && Number.isFinite(bestWithoutNll) ? 1 : Math.max(0, Math.min(1, (editDistanceIds(bestWithIds, hyp) - editDistanceIds(bestWithoutIds, hyp)) / Math.max(1, bestMissingLen)));
          const errorHypEditRatio = Math.min(2, editDistanceIds(bestWithoutIds, hyp) / Math.max(1, bestWithoutIds.length));
          const flankFitRatio = computeFlankFit(bestWithoutL, bestWithoutR, hyp);
          const llrPerPhoneme = Math.max(-10, Math.min(15, verifierLlr2 / Math.max(1, bestMissingLen)));
          const features = {
            verifierLlr: verifierLlr2,
            streamLlr: span.streamLlr,
            holdDurationRatio: 1,
            holdPeakProb: 1,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality,
            verifierEditRatio: editRatio2,
            declaredMode: span.declaredMode,
            errorHypEditRatio,
            flankFitRatio,
            llrPerPhoneme
          };
          pushIfEmit(findings, includePass, span.kind, span.wi, "omitted_word", features, gateCfg, observedTokens);
          return findings;
        }
        if (span.kind === "unassigned_speech") {
          if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length)
            return [];
          const leftCands = encodeFlankCands(index, resolvedLeftWis, {
            allowStartHamza: Boolean(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
            allowEndWaqf: true,
            maxCands: 4
          });
          const rightCands = encodeFlankCands(index, resolvedRightWis, {
            allowStartHamza: true,
            allowEndWaqf: true,
            maxCands: 4
          });
          if (!leftCands.length || !rightCands.length)
            return [];
          const targetW = index.words[span.wi];
          const allowBasmalah = Boolean(targetW) && targetW.ayah === 1 && targetW.word === 1 && targetW.surah !== 1 && targetW.surah !== 9;
          const basmalahIds = allowBasmalah ? basmalahIdsOf(index) : [];
          const restartSeqs = [];
          if (targetW) {
            for (let back = 2; back <= 3; back++) {
              const startW = span.wi - back;
              if (startW >= 0 && index.words[startW]?.surah === targetW.surah && index.words[startW]?.ayah === targetW.ayah) {
                const seq = [];
                for (let k = startW; k < span.wi; k++) {
                  const w = index.words[k];
                  if (w && w.end > w.start)
                    seq.push(...encode(index.phonemes.slice(w.start, w.end)));
                }
                if (seq.length >= 4)
                  restartSeqs.push(seq);
              }
            }
            if (targetW.word === 1 && span.wi >= 1) {
              const prevAyahEnd = index.words[span.wi - 1];
              if (prevAyahEnd && prevAyahEnd.end > prevAyahEnd.start) {
                const seq = encode(index.phonemes.slice(prevAyahEnd.start, prevAyahEnd.end));
                if (seq.length >= 2)
                  restartSeqs.push(seq);
              }
            }
          }
          let bestENll = Infinity;
          let bestL = leftCands[0];
          let bestR = rightCands[0];
          let bestEIds = [...bestL, ...bestR];
          for (const lIds of leftCands) {
            for (const rIds of rightCands) {
              const lr = [...lIds, ...rIds];
              const repeats = [];
              if (lIds.length > 0)
                repeats.push([0, lIds.length - 1]);
              if (rIds.length > 0)
                repeats.push([lIds.length, lr.length - 1]);
              const nll = ctcNll(rowAt, lr, 0, t20, repeats);
              if (nll < bestENll) {
                bestENll = nll;
                bestL = lIds;
                bestR = rIds;
                bestEIds = lr;
              }
              if (rIds.length >= 4) {
                const maxPref = Math.min(5, rIds.length - 1);
                for (let k = 2; k <= maxPref; k++) {
                  const withStumble = [...lIds, ...rIds.slice(0, k), ...rIds];
                  const sNll = ctcNll(rowAt, withStumble, 0, t20);
                  if (sNll < bestENll) {
                    bestENll = sNll;
                    bestL = lIds;
                    bestR = rIds;
                    bestEIds = withStumble;
                  }
                }
              }
              if (basmalahIds.length > 0) {
                const withBasm = [...lIds, ...basmalahIds, ...rIds];
                const bNll = ctcNll(rowAt, withBasm, 0, t20);
                if (bNll < bestENll) {
                  bestENll = bNll;
                  bestL = lIds;
                  bestR = rIds;
                  bestEIds = withBasm;
                }
              }
              for (const rSeq of restartSeqs) {
                const withRestart = [...lIds, ...rSeq, ...rIds];
                const rNll = ctcNll(rowAt, withRestart, 0, t20);
                if (rNll < bestENll) {
                  bestENll = rNll;
                  bestL = lIds;
                  bestR = rIds;
                  bestEIds = withRestart;
                }
              }
            }
          }
          const xCands = [];
          const hintIds = span.observedHint ? encode(span.observedHint) : [];
          if (hintIds.length >= 2)
            xCands.push(hintIds);
          const baseLR = [...bestL, ...bestR];
          const bPos = bestL.length;
          const ops = editBacktrace(baseLR, hyp);
          const insAtBoundary = [];
          for (const op of ops) {
            if (op.op === "ins" && op.expIdx >= Math.max(0, bPos - 1) && op.expIdx <= Math.min(baseLR.length, bPos + 1)) {
              insAtBoundary.push(op.hypId);
            }
          }
          if (insAtBoundary.length && bestL.length && insAtBoundary[0] === bestL[bestL.length - 1]) {
            insAtBoundary.shift();
          }
          if (insAtBoundary.length && bestR.length && insAtBoundary[insAtBoundary.length - 1] === bestR[0]) {
            insAtBoundary.pop();
          }
          if (insAtBoundary.length >= 2)
            xCands.push(insAtBoundary);
          const uniqueX = dedupeIdSeqs(xCands, 3);
          if (!uniqueX.length)
            return [];
          let bestANll = Infinity;
          let bestAL = bestL;
          let bestAR = bestR;
          let bestAIds = [...bestL, ...uniqueX[0], ...bestR];
          let bestXLen = uniqueX[0].length;
          for (const xIds of uniqueX) {
            for (const lIds of leftCands) {
              for (const rIds of rightCands) {
                const cand = [...lIds, ...xIds, ...rIds];
                const nll = ctcNll(rowAt, cand, 0, t20);
                if (Number.isFinite(nll) && nll < bestANll) {
                  bestANll = nll;
                  bestAL = lIds;
                  bestAR = rIds;
                  bestAIds = cand;
                  bestXLen = xIds.length;
                }
              }
            }
          }
          if (!Number.isFinite(bestANll))
            return [];
          const verifierLlr2 = safeLlr(bestENll, bestANll);
          const editRatio2 = !Number.isFinite(bestENll) && Number.isFinite(bestANll) ? 1 : Math.max(0, Math.min(1, (editDistanceIds(bestEIds, hyp) - editDistanceIds(bestAIds, hyp)) / Math.max(1, bestXLen)));
          const errorHypEditRatio = Math.min(2, editDistanceIds(bestAIds, hyp) / Math.max(1, bestAIds.length));
          const flankFitRatio = computeFlankFit(bestAL, bestAR, hyp);
          const llrPerPhoneme = Math.max(-10, Math.min(15, verifierLlr2 / Math.max(1, bestXLen)));
          const features = {
            verifierLlr: verifierLlr2,
            streamLlr: span.streamLlr,
            holdDurationRatio: 1,
            holdPeakProb: 1,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality,
            verifierEditRatio: editRatio2,
            declaredMode: span.declaredMode,
            errorHypEditRatio,
            flankFitRatio,
            llrPerPhoneme
          };
          pushIfEmit(findings, includePass, span.kind, span.wi, "added_word", features, gateCfg, observedTokens);
          return findings;
        }
        if (span.kind === "skipped_span") {
          if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length)
            return [];
          const endWi = Math.max(span.wi, Math.min(index.words.length - 1, span.endWi ?? span.wi + 1));
          const skipIds = [];
          for (let k = span.wi; k <= endWi; k++) {
            const w = index.words[k];
            if (w && w.end > w.start)
              skipIds.push(...encode(index.phonemes.slice(w.start, w.end)));
          }
          if (!skipIds.length)
            return [];
          const leftCands = encodeFlankCands(index, resolvedLeftWis, {
            allowStartHamza: Boolean(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
            allowEndWaqf: true,
            maxCands: 4
          });
          const rightCands = encodeFlankCands(index, resolvedRightWis, {
            allowStartHamza: true,
            allowEndWaqf: true,
            maxCands: 4
          });
          if (!leftCands.length || !rightCands.length)
            return [];
          let bestWithoutNll = Infinity;
          let bestWithoutL = leftCands[0];
          let bestWithoutR = rightCands[0];
          let bestWithoutIds = [...leftCands[0], ...rightCands[0]];
          for (const pIds of leftCands) {
            for (const nIds of rightCands) {
              const cand = [...pIds, ...nIds];
              const nll = ctcNll(rowAt, cand, 0, t20);
              if (nll < bestWithoutNll) {
                bestWithoutNll = nll;
                bestWithoutL = pIds;
                bestWithoutR = nIds;
                bestWithoutIds = cand;
              }
            }
          }
          let bestWithNll = Infinity;
          let bestWithIds = [...leftCands[0], ...skipIds, ...rightCands[0]];
          for (const pIds of leftCands) {
            for (const nIds of rightCands) {
              const cand = [...pIds, ...skipIds, ...nIds];
              const nll = ctcNll(rowAt, cand, 0, t20);
              if (nll < bestWithNll) {
                bestWithNll = nll;
                bestWithIds = cand;
              }
            }
          }
          const verifierLlr2 = safeLlr(bestWithNll, bestWithoutNll);
          const editRatio2 = !Number.isFinite(bestWithNll) && Number.isFinite(bestWithoutNll) ? 1 : Math.max(0, Math.min(1, (editDistanceIds(bestWithIds, hyp) - editDistanceIds(bestWithoutIds, hyp)) / Math.max(1, skipIds.length)));
          const occ = span.occupancyRatio ?? 1;
          const errorHypEditRatio = Math.min(2, editDistanceIds(bestWithoutIds, hyp) / Math.max(1, bestWithoutIds.length));
          const flankFitRatio = computeFlankFit(bestWithoutL, bestWithoutR, hyp);
          const llrPerPhoneme = Math.max(-10, Math.min(15, verifierLlr2 / Math.max(1, skipIds.length)));
          const features = {
            verifierLlr: verifierLlr2,
            streamLlr: span.streamLlr,
            holdDurationRatio: Math.max(0, Math.min(1, occ)),
            holdPeakProb: 1,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality,
            verifierEditRatio: editRatio2,
            declaredMode: span.declaredMode,
            errorHypEditRatio,
            flankFitRatio,
            llrPerPhoneme
          };
          pushIfEmit(findings, includePass, span.kind, span.wi, "skipped_passage", features, gateCfg, observedTokens);
          return findings;
        }
        const ayahEnd = isAyahEndWord(index, span.wi);
        const isWaqf = span.pausedAfter ?? ayahEnd;
        const isPhraseStart = span.pausedBefore ?? (span.prevWi == null || index.words[span.wi].word === 1);
        const legal = legalFormsOf(index, span.wi, isWaqf, isPhraseStart).map(encode).filter((ids) => ids.length > 0);
        if (!legal.length)
          return [];
        const prevCands = usePhraseCtx && span.leftWis && span.leftWis.length ? encodeFlankCands(index, span.leftWis, {
          allowStartHamza: Boolean(span.prevPausedBefore ?? index.words[span.leftWis[0]]?.word === 1),
          allowEndWaqf: true,
          maxCands: 4
        }) : usePhraseCtx && span.prevWi != null && span.prevWi >= 0 && span.prevWi < index.words.length ? legalFormsOf(index, span.prevWi, false, Boolean(span.prevPausedBefore ?? index.words[span.prevWi].word === 1)).map(encode).filter((ids) => ids.length > 0) : [[]];
        const nextCands = usePhraseCtx && span.rightWis && span.rightWis.length ? encodeFlankCands(index, span.rightWis, {
          allowStartHamza: true,
          allowEndWaqf: true,
          maxCands: 4
        }) : usePhraseCtx && span.nextWi != null && span.nextWi >= 0 && span.nextWi < index.words.length ? legalFormsOf(index, span.nextWi, span.nextPausedAfter ?? isAyahEndWord(index, span.nextWi), false).map(encode).filter((ids) => ids.length > 0) : [[]];
        if (!prevCands.length)
          prevCands.push([]);
        if (!nextCands.length)
          nextCands.push([]);
        let prevIds = prevCands[0] ?? [];
        let nextIds = nextCands[0] ?? [];
        let bestExpIds = legal[0];
        let bestPhraseIds = [...prevIds, ...legal[0], ...nextIds];
        let bestExpNll = Infinity;
        for (const pIds of prevCands) {
          for (const ids of legal) {
            for (const nIds of nextCands) {
              const phr = pIds.length || nIds.length ? [...pIds, ...ids, ...nIds] : ids;
              const nll = ctcNll(rowAt, phr, 0, t20);
              if (nll < bestExpNll) {
                bestExpNll = nll;
                prevIds = pIds;
                nextIds = nIds;
                bestExpIds = ids;
                bestPhraseIds = phr;
              }
            }
          }
        }
        const midLo = prevIds.length;
        const midHi = prevIds.length + bestExpIds.length;
        let midOps = [];
        let midHypIds = hyp;
        if (prevIds.length || nextIds.length) {
          const fullOps = editBacktrace(bestPhraseIds, hyp);
          const byPos = /* @__PURE__ */ new Map();
          for (const op of fullOps) {
            const list = byPos.get(op.expIdx) ?? [];
            list.push(op);
            byPos.set(op.expIdx, list);
          }
          midHypIds = [];
          for (let p = midLo; p < midHi; p++) {
            const opsAt = byPos.get(p) ?? [];
            for (const op of opsAt) {
              if (op.op === "ins") {
                if (p === midLo && prevIds.length && op.hypId === prevIds[prevIds.length - 1])
                  continue;
                midHypIds.push(op.hypId);
                midOps.push({ ...op, expIdx: p - midLo });
              }
            }
            const subOrDel = opsAt.find((o) => o.op === "sub" || o.op === "del");
            if (!subOrDel) {
              midHypIds.push(bestPhraseIds[p]);
            } else if (subOrDel.op === "sub") {
              midHypIds.push(subOrDel.hypId);
              midOps.push({ ...subOrDel, expIdx: p - midLo });
            } else {
              midOps.push({ ...subOrDel, expIdx: p - midLo });
            }
          }
          for (const op of byPos.get(midHi) ?? []) {
            if (op.op === "ins") {
              if (nextIds.length && op.hypId === nextIds[0])
                continue;
              midHypIds.push(op.hypId);
              midOps.push({ ...op, expIdx: bestExpIds.length });
            }
          }
        } else {
          midOps = editBacktrace(bestExpIds, hyp);
          midHypIds = hyp;
        }
        const midObsTokens = midHypIds.map((id) => idToChar[id] ?? "").join("");
        const hypPhrase = prevIds.length || nextIds.length ? [...prevIds, ...midHypIds, ...nextIds] : midHypIds;
        const hypNll = ctcNll(rowAt, hypPhrase, 0, t20);
        const verifierLlr = safeLlr(bestExpNll, hypNll);
        const editDist = editDistanceIds(bestExpIds, midHypIds);
        const editRatio = editDist / Math.max(1, bestExpIds.length);
        const wwValid = editRatio <= 1.8;
        if (includePass || wwValid && editRatio >= 0.35 && verifierLlr > 0) {
          const effLlr = wwValid ? verifierLlr : 0;
          const errorHypEditRatio = Math.min(2, editDistanceIds(hypPhrase, hyp) / Math.max(1, hypPhrase.length));
          const flankFitRatio = computeFlankFit(prevIds, nextIds, hyp);
          const llrPerPhoneme = Math.max(-10, Math.min(15, effLlr / Math.max(1, bestExpIds.length)));
          const features = {
            verifierLlr: effLlr,
            streamLlr: wwValid ? span.streamLlr : 0,
            holdDurationRatio: 1,
            holdPeakProb: 1,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality,
            verifierEditRatio: Math.min(editRatio, 2),
            declaredMode: span.declaredMode,
            errorHypEditRatio,
            flankFitRatio,
            llrPerPhoneme
          };
          pushIfEmit(findings, includePass, span.kind, span.wi, "wrong_word", features, gateCfg, midObsTokens);
        }
        const wordHeard = editRatio <= 0.67;
        if (wordHeard) {
          const streamBestExpNll = span.streamSeqNll ? span.streamSeqNll(bestExpIds) : NaN;
          const pairStreamLlrFor = (altIds) => {
            if (span.streamSeqNll && Number.isFinite(streamBestExpNll)) {
              const altNll = span.streamSeqNll(altIds);
              if (Number.isFinite(altNll)) {
                return Math.max(0, Math.min(30, streamBestExpNll - altNll));
              }
            }
            return span.streamLlr;
          };
          const bestByClass = /* @__PURE__ */ new Map();
          const recordBest = (pClass, siteLlr, pStreamLlr, expCh, hypCh, altWordIds) => {
            const prev = bestByClass.get(pClass);
            if (!prev || siteLlr + 0.25 * pStreamLlr > prev.siteLlr + 0.25 * prev.streamLlr) {
              bestByClass.set(pClass, {
                siteLlr,
                streamLlr: pStreamLlr,
                expCh,
                hypCh,
                altWordStr: altWordIds ? altWordIds.map((id) => idToChar[id] ?? "").join("") : void 0
              });
            }
          };
          if (editDist >= 1 && verifierLlr > 0) {
            for (const op of midOps) {
              const expCh = op.expId ? idToChar[op.expId] ?? "" : "";
              const hypCh = op.hypId ? idToChar[op.hypId] ?? "" : "";
              const pClass = classifyPhonemeEdit(expCh, hypCh);
              const altWordIds = applySingleEdit(bestExpIds, op);
              if (altWordIds.length === 0)
                continue;
              const altPhraseIds = prevIds.length || nextIds.length ? [...prevIds, ...altWordIds, ...nextIds] : altWordIds;
              let siteLlr = bestExpNll - ctcNll(rowAt, altPhraseIds, 0, t20);
              if (isWaqf && ayahEnd && op.expIdx >= bestExpIds.length - 1 && (pClass === "tafkheem" || pClass === "qalqalah")) {
                siteLlr -= 2.5;
              }
              recordBest(pClass, siteLlr, pairStreamLlrFor(altWordIds), expCh || void 0, hypCh || void 0, altWordIds);
            }
          }
          const svIds = ["a", "i", "u"].map((c) => charToId.get(c)).filter((id) => id !== void 0 && id > 0);
          if (svIds.length === 3 && bestExpIds.length >= 2) {
            for (let vi = 0; vi < bestExpIds.length; vi++) {
              const expId = bestExpIds[vi];
              if (!svIds.includes(expId))
                continue;
              const isFinalVowel = vi === bestExpIds.length - 1;
              if (isWaqf && isFinalVowel)
                continue;
              for (const altId of svIds) {
                if (altId === expId)
                  continue;
                const altWordIds = bestExpIds.slice();
                altWordIds[vi] = altId;
                const altPhraseIds = prevIds.length || nextIds.length ? [...prevIds, ...altWordIds, ...nextIds] : altWordIds;
                const siteLlr = bestExpNll - ctcNll(rowAt, altPhraseIds, 0, t20);
                const pStreamLlr = pairStreamLlrFor(altWordIds);
                if (siteLlr > 0 || pStreamLlr >= 1.5 && siteLlr > -1.5 || includePass && pStreamLlr >= 0.5 && siteLlr > -2.5) {
                  recordBest("short_vowel", siteLlr, pStreamLlr, idToChar[expId], idToChar[altId], altWordIds);
                }
              }
            }
          }
          const lvIds = ["\u0101", "\u012B", "\u016B"].map((c) => charToId.get(c)).filter((id) => id !== void 0 && id > 0);
          if (lvIds.length === 3 && bestExpIds.length >= 2) {
            for (let vi = 0; vi < bestExpIds.length; vi++) {
              const expId = bestExpIds[vi];
              if (!lvIds.includes(expId))
                continue;
              for (const altId of lvIds) {
                if (altId === expId)
                  continue;
                const altWordIds = bestExpIds.slice();
                altWordIds[vi] = altId;
                const altPhraseIds = prevIds.length || nextIds.length ? [...prevIds, ...altWordIds, ...nextIds] : altWordIds;
                const siteLlr = bestExpNll - ctcNll(rowAt, altPhraseIds, 0, t20);
                const pStreamLlr = pairStreamLlrFor(altWordIds);
                if (siteLlr > 0 || pStreamLlr >= 1.5 && siteLlr > -1.5) {
                  recordBest("long_vowel", siteLlr, pStreamLlr, idToChar[expId], idToChar[altId], altWordIds);
                }
              }
            }
          }
          const lastPos = bestExpIds.length - 1;
          const plainBa = charToId.get("\u0628");
          if (ayahEnd && plainBa && lastPos > 0 && idToChar[bestExpIds[lastPos]] === "B") {
            const altWordIds = [...bestExpIds.slice(0, lastPos), plainBa];
            const altPhraseIds = prevIds.length || nextIds.length ? [...prevIds, ...altWordIds, ...nextIds] : altWordIds;
            const siteLlr = bestExpNll - ctcNll(rowAt, altPhraseIds, 0, t20) + BA_RELEASE_LLR;
            recordBest("qalqalah", siteLlr, pairStreamLlrFor(altWordIds), "B", "\u0628", altWordIds);
          }
          const classResults = [];
          for (const [pClass, best] of bestByClass.entries()) {
            if (!includePass && best.siteLlr <= 0 && best.streamLlr < 1.5)
              continue;
            const features = {
              verifierLlr: best.siteLlr,
              streamLlr: best.streamLlr,
              holdDurationRatio: 1,
              holdPeakProb: 1,
              vadRecitationProb: span.vadRecitationProb,
              vadNonSpeechProb: span.vadNonSpeechProb,
              signalQuality,
              verifierEditRatio: Math.max(editRatio, 1 / Math.max(1, bestExpIds.length)),
              declaredMode: span.declaredMode
            };
            let gate = evaluateV6Gate(pClass, features, gateCfg);
            if (pClass === "makharij" && gate.state !== "confirmed" && signalQuality >= gateCfg.classes.makharij.minSignalQuality && best.siteLlr >= WAW_FA_LLR && isWawFaSwap(index, span.wi, best.expCh, best.hypCh, best.altWordStr)) {
              gate = { state: "confirmed", probability: 1 / (1 + Math.exp(-best.siteLlr)), logit: best.siteLlr, reason: "confirmed" };
            }
            classResults.push({
              pClass,
              features,
              gate,
              expectedToken: best.expCh,
              observedToken: best.hypCh,
              altWordStr: best.altWordStr
            });
          }
          const lexicalPromotion = !includePass ? classResults.find((r) => r.gate.state === "confirmed" && isAttestedLexicalWordSwap(index, span.wi, r.pClass, r.expectedToken, r.observedToken, r.altWordStr)) : void 0;
          if (lexicalPromotion) {
            findings.push({
              kind: span.kind,
              wi: span.wi,
              errorClass: "wrong_word",
              gate: lexicalPromotion.gate,
              features: lexicalPromotion.features,
              verifierLlr: lexicalPromotion.features.verifierLlr,
              verifierEditRatio: lexicalPromotion.features.verifierEditRatio,
              holdPeakProb: lexicalPromotion.features.holdPeakProb,
              holdDurationRatio: lexicalPromotion.features.holdDurationRatio,
              signalQuality: lexicalPromotion.features.signalQuality,
              observedTokens: lexicalPromotion.altWordStr || midObsTokens,
              lexicalWordSwap: true,
              ...lexicalPromotion.expectedToken ? { expectedToken: lexicalPromotion.expectedToken } : {},
              ...lexicalPromotion.observedToken ? { observedToken: lexicalPromotion.observedToken } : {}
            });
          } else {
            const hasConfirmedPhonemic = classResults.some((r) => r.gate.state === "confirmed" && (r.pClass === "short_vowel" || r.pClass === "long_vowel" || r.pClass === "makharij"));
            for (const r of classResults) {
              if (hasConfirmedPhonemic && r.pClass === "tafkheem" && !includePass)
                continue;
              if (includePass || r.gate.state !== "pass") {
                findings.push({
                  kind: span.kind,
                  wi: span.wi,
                  errorClass: r.pClass,
                  gate: r.gate,
                  features: r.features,
                  verifierLlr: r.features.verifierLlr,
                  verifierEditRatio: r.features.verifierEditRatio,
                  holdPeakProb: r.features.holdPeakProb,
                  holdDurationRatio: r.features.holdDurationRatio,
                  signalQuality: r.features.signalQuality,
                  observedTokens: r.altWordStr || midObsTokens,
                  ...r.expectedToken ? { expectedToken: r.expectedToken } : {},
                  ...r.observedToken ? { observedToken: r.observedToken } : {}
                });
              }
            }
          }
        }
        if (index.holds && wordHeard) {
          const w = index.words[span.wi];
          const gemSlice = index.holds.gem.slice(w.start, w.end);
          const nasalSlice = index.holds.nasal.slice(w.start, w.end);
          const maddSlice = index.holds.madd.slice(w.start, w.end);
          const from = isPhraseStart && index.isolatedWordForms?.[span.wi]?.[0] === index.phonemes[w.start] ? 1 : 0;
          const gemInterior = gemSlice.slice(from, isWaqf ? Math.max(0, gemSlice.length - 1) : void 0);
          const nasalEffective = nasalSlice.slice(from, isWaqf ? Math.max(0, nasalSlice.length - 1) : void 0);
          const hasGem = gemInterior.includes("1");
          const hasNasal = nasalEffective.includes("1");
          let maxMaddClass = 0;
          for (let k = 0; k < maddSlice.length; k++) {
            const d = maddSlice.charCodeAt(k) - 48;
            if (d > maxMaddClass && d <= 5)
              maxMaddClass = d;
          }
          const holdLo20 = usePhraseCtx ? Math.max(0, Math.floor((tgtStart - s10) / 2) - 2) : 0;
          const holdHi20 = usePhraseCtx ? Math.min(t20, Math.ceil((tgtEnd - s10) / 2) + 2) : t20;
          let peakGem = 0, sumGem = 0;
          let peakNasal = 0, sumNasal = 0;
          let peakMadd = 0, sumMadd = 0;
          for (let t = holdLo20; t < holdHi20; t++) {
            const g = holds[t * 3 + 0];
            const n = holds[t * 3 + 1];
            const m = holds[t * 3 + 2];
            if (g > peakGem)
              peakGem = g;
            if (n > peakNasal)
              peakNasal = n;
            if (m > peakMadd)
              peakMadd = m;
            sumGem += g;
            sumNasal += n;
            sumMadd += m;
          }
          if (hasGem) {
            const holdDurationRatio = Math.min(2, sumGem / 7);
            const features = {
              verifierLlr: 0,
              streamLlr: 0,
              holdDurationRatio,
              holdPeakProb: peakGem,
              vadRecitationProb: span.vadRecitationProb,
              vadNonSpeechProb: span.vadNonSpeechProb,
              signalQuality,
              verifierEditRatio: editRatio,
              declaredMode: span.declaredMode
            };
            pushIfEmit(findings, includePass, span.kind, span.wi, "shadda", features, gateCfg, observedTokens);
          }
          if (hasNasal) {
            const holdDurationRatio = Math.min(2, sumNasal / 10);
            const features = {
              verifierLlr: 0,
              streamLlr: 0,
              holdDurationRatio,
              holdPeakProb: peakNasal,
              vadRecitationProb: span.vadRecitationProb,
              vadNonSpeechProb: span.vadNonSpeechProb,
              signalQuality,
              verifierEditRatio: editRatio,
              declaredMode: span.declaredMode
            };
            pushIfEmit(findings, includePass, span.kind, span.wi, "ghunna", features, gateCfg, observedTokens);
          }
          if (maxMaddClass > 0) {
            const minFrames = maxMaddClass === 4 ? 24 : maxMaddClass === 3 ? 18 : 10;
            const holdDurationRatio = Math.min(2, sumMadd / minFrames);
            let maddLlr = 0;
            for (let pos = 0; pos < bestExpIds.length; pos++) {
              const ch = idToChar[bestExpIds[pos]] ?? "";
              const shortCh = LONG_TO_SHORT[ch];
              if (!shortCh)
                continue;
              const shortId = charToId.get(shortCh);
              if (!shortId)
                continue;
              const shortAlt = bestExpIds.slice();
              shortAlt[pos] = shortId;
              const shortPhrase = prevIds.length || nextIds.length ? [...prevIds, ...shortAlt, ...nextIds] : shortAlt;
              const llr = bestExpNll - ctcNll(rowAt, shortPhrase, 0, t20);
              if (llr > maddLlr)
                maddLlr = llr;
            }
            const features = {
              verifierLlr: maddLlr,
              streamLlr: span.streamLlr,
              holdDurationRatio,
              holdPeakProb: peakMadd,
              vadRecitationProb: span.vadRecitationProb,
              vadNonSpeechProb: span.vadNonSpeechProb,
              signalQuality,
              verifierEditRatio: editRatio,
              declaredMode: span.declaredMode
            };
            pushIfEmit(findings, includePass, span.kind, span.wi, "madd_natural", features, gateCfg, observedTokens);
          }
        }
        return findings;
      },
      release: () => backend.release()
    };
  }

  // node_modules/@tilawa/core/dist/runtime/capabilities.js
  var MEMORIZATION_CLASSES = ["wrong_word", "omitted_word", "added_word", "skipped_passage"];
  var ALL_CLASSES = [
    ...MEMORIZATION_CLASSES,
    "short_vowel",
    "long_vowel",
    "vowel_length",
    "consonant_h_ha",
    "consonant_ain_hamza",
    "consonant_sad_sin",
    "consonant_dad_dal",
    "consonant_ta_ta",
    "consonant_qaf_kaf",
    "consonant_dhal_zay",
    "consonant_tha_sin",
    "consonant_zha_dhal",
    "consonant_kha_ha",
    "consonant_shin_sin",
    "consonant_other",
    "missing_shadda",
    "madd_natural",
    "tafkheem",
    "ghunna",
    "qalqalah"
  ];
  function capabilities(supported) {
    const s = new Set(supported);
    return { supported: ALL_CLASSES.filter((c) => s.has(c)), unsupported: ALL_CLASSES.filter((c) => !s.has(c)) };
  }

  // node_modules/@tilawa/core/dist/runtime/fbank.js
  var SAMPLE_RATE = 16e3;
  var WIN = 400;
  var HOP = 160;
  var NFFT = 512;
  var MELS = 80;
  var EPS = 11920928955078125e-23;
  var mel = (hz) => 1127 * Math.log(1 + hz / 700);
  var povey = Float64Array.from({ length: WIN }, (_, i) => Math.pow(0.5 - 0.5 * Math.cos(2 * Math.PI * i / (WIN - 1)), 0.85));
  var makeMelBank = (highFrequency) => {
    const lo2 = mel(20);
    const hi = mel(highFrequency);
    const step = (hi - lo2) / (MELS + 1);
    return Array.from({ length: MELS }, (_, m) => {
      const [l, c, r] = [lo2 + m * step, lo2 + (m + 1) * step, lo2 + (m + 2) * step];
      const bins = [];
      const weights = [];
      for (let k = 0; k < NFFT / 2; k++) {
        const f = mel(k * SAMPLE_RATE / NFFT);
        const v = Math.min((f - l) / (c - l), (r - f) / (r - c));
        if (v > 0) {
          bins.push(k);
          weights.push(v);
        }
      }
      return { start: bins[0] ?? 0, weights: Float64Array.from(weights) };
    });
  };
  var melBank = makeMelBank(SAMPLE_RATE / 2 - 400);
  var cos = Float64Array.from({ length: NFFT / 2 }, (_, k) => Math.cos(-2 * Math.PI * k / NFFT));
  var sin = Float64Array.from({ length: NFFT / 2 }, (_, k) => Math.sin(-2 * Math.PI * k / NFFT));
  var reversed = Uint16Array.from({ length: NFFT }, (_, i) => {
    let r = 0;
    for (let b = 1, x = i; b < NFFT; b <<= 1, x >>= 1)
      r = r << 1 | x & 1;
    return r;
  });
  function fft(re, im) {
    for (let i = 0; i < NFFT; i++) {
      const j = reversed[i];
      if (i < j) {
        const r = re[i];
        re[i] = re[j];
        re[j] = r;
      }
    }
    for (let a = 0; a < NFFT; a += 2) {
      const xr2 = re[a + 1];
      re[a + 1] = re[a] - xr2;
      re[a] += xr2;
    }
    {
      const wr2 = cos[NFFT / 4];
      const wi = sin[NFFT / 4];
      for (let a = 0; a < NFFT; a += 4) {
        const b = a + 2;
        const xr2 = re[b];
        re[b] = re[a] - xr2;
        re[a] += xr2;
        const c = a + 1, e = a + 3;
        const yr2 = re[e] * wr2;
        const yi = re[e] * wi;
        re[e] = re[c] - yr2;
        im[e] = -yi;
        re[c] += yr2;
        im[c] = yi;
      }
    }
    for (let len = 8; len < NFFT; len <<= 1) {
      const half2 = len >> 1;
      const stride = NFFT / len;
      for (let a = 0; a < NFFT; a += len) {
        const b = a + half2;
        const xr2 = re[b];
        const xi = im[b];
        re[b] = re[a] - xr2;
        im[b] = im[a] - xi;
        re[a] += xr2;
        im[a] += xi;
      }
      for (let k = 1; k < half2; k++) {
        const wr2 = cos[k * stride];
        const wi = sin[k * stride];
        for (let a = k; a < NFFT; a += len) {
          const b = a + half2;
          const xr2 = re[b] * wr2 - im[b] * wi;
          const xi = re[b] * wi + im[b] * wr2;
          re[b] = re[a] - xr2;
          im[b] = im[a] - xi;
          re[a] += xr2;
          im[a] += xi;
        }
      }
    }
    const half = NFFT >> 1;
    re[0] += re[half];
    im[0] += im[half];
    for (let a = 1; a < half; a++) {
      const b = a + half;
      const wr2 = cos[a];
      const wi = sin[a];
      re[a] += re[b] * wr2 - im[b] * wi;
      im[a] += re[b] * wi + im[b] * wr2;
    }
  }
  var Fbank = class {
    bank;
    /** The bank's weights end to end, and each filter's first and last-plus-one bin: one array read a weight. */
    flat;
    constructor(options = {}) {
      this.bank = options.highFrequency === void 0 ? melBank : makeMelBank(options.highFrequency);
      const starts = Int32Array.from(this.bank, (b) => b.start);
      const ends = Int32Array.from(this.bank, (b) => b.start + b.weights.length);
      const weights = new Float64Array(this.bank.reduce((n, b) => n + b.weights.length, 0));
      let at = 0;
      for (const b of this.bank) {
        weights.set(b.weights, at);
        at += b.weights.length;
      }
      this.flat = { starts, ends, weights };
    }
    pending = new Float32Array(0);
    re = new Float64Array(NFFT);
    im = new Float64Array(NFFT);
    /** Accepts 16 kHz float samples in [-1, 1]; returns every newly complete frame. */
    push(samples) {
      const buf = new Float32Array(this.pending.length + samples.length);
      buf.set(this.pending);
      buf.set(samples, this.pending.length);
      const { re, im } = this;
      const out = [];
      let off = 0;
      for (; off + WIN <= buf.length; off += HOP) {
        re.fill(0, WIN);
        im.fill(0);
        let mean = 0;
        for (let i = 0; i < WIN; i++)
          mean += buf[off + i];
        mean /= WIN;
        let prev = buf[off] - mean;
        for (let i = 0; i < WIN; i++) {
          const x = buf[off + i] - mean;
          re[i] = (x - 0.97 * prev) * povey[i];
          prev = x;
        }
        fft(re, im);
        const frame = new Float32Array(MELS);
        const { starts, ends, weights } = this.flat;
        for (let m = 0, w = 0; m < MELS; m++) {
          let e = 0;
          for (let k = starts[m], end = ends[m]; k < end; k++, w++)
            e += weights[w] * (re[k] * re[k] + im[k] * im[k]);
          frame[m] = Math.log(Math.max(e, EPS));
        }
        out.push(frame);
      }
      this.pending = buf.slice(off);
      return out;
    }
  };

  // node_modules/@tilawa/core/dist/runtime/v6-cmvn.js
  var MEL_BINS = 80;
  var VERIFIER_FEAT_DIM = 82;
  var RUNNING_CMVN_WINDOW_FRAMES = 1e3;
  var CMVN_PRIOR_WEIGHT = 50;
  var CMVN_VAR_FLOOR = 0.01;
  var GLOBAL_PRIOR_MEAN = -8;
  var GLOBAL_PRIOR_VAR = 16;
  var RunningCmvnBuffer = class {
    maxFrames;
    windowFrames;
    raw;
    speech;
    sumX = new Float64Array(MEL_BINS);
    sumX2 = new Float64Array(MEL_BINS);
    speechCount = 0;
    totalFrames = 0;
    // Store pre-computed normalized 82-dim frames in a ring/growable buffer for O(1) crop slicing!
    norm82;
    capacity;
    prevLogE = 0;
    constructor(options = {}) {
      this.windowFrames = options.windowFrames ?? RUNNING_CMVN_WINDOW_FRAMES;
      this.maxFrames = this.windowFrames;
      this.raw = new Float32Array(this.maxFrames * MEL_BINS);
      this.speech = new Uint8Array(this.maxFrames);
      this.capacity = options.initialCapacity ?? 4096;
      this.norm82 = new Float32Array(this.capacity * VERIFIER_FEAT_DIM);
    }
    get length() {
      return this.totalFrames;
    }
    ensureCapacity(needed) {
      if (needed <= this.capacity)
        return;
      let next = this.capacity;
      while (next < needed)
        next *= 2;
      const grown = new Float32Array(next * VERIFIER_FEAT_DIM);
      grown.set(this.norm82.subarray(0, this.totalFrames * VERIFIER_FEAT_DIM));
      this.norm82 = grown;
      this.capacity = next;
    }
    /**
     * Push one or more 10 ms 80-dim fbank frames (`fbank.length === nFrames * 80`)
     * with optional per-frame speech mask (`isSpeech[t] === 1` updates running CMVN).
     */
    push(fbank80, isSpeech) {
      const nFrames = Math.floor(fbank80.length / MEL_BINS);
      if (nFrames <= 0)
        return;
      this.ensureCapacity(this.totalFrames + nFrames);
      const priorX = CMVN_PRIOR_WEIGHT * GLOBAL_PRIOR_MEAN;
      const priorX2 = CMVN_PRIOR_WEIGHT * (GLOBAL_PRIOR_VAR + GLOBAL_PRIOR_MEAN * GLOBAL_PRIOR_MEAN);
      for (let t = 0; t < nFrames; t++) {
        const srcOff = t * MEL_BINS;
        const slot = this.totalFrames % this.maxFrames;
        if (this.totalFrames >= this.maxFrames && this.speech[slot] === 1) {
          const oldOff = slot * MEL_BINS;
          for (let m = 0; m < MEL_BINS; m++) {
            const v = this.raw[oldOff + m];
            this.sumX[m] -= v;
            this.sumX2[m] -= v * v;
          }
          this.speechCount--;
        }
        let eSum = 0;
        for (let m = 0; m < MEL_BINS; m++)
          eSum += fbank80[srcOff + m];
        const frameMean = eSum / MEL_BINS;
        const spFlag = isSpeech !== void 0 ? isSpeech[t] ? 1 : 0 : frameMean >= -13.5 ? 1 : 0;
        const dstRawOff = slot * MEL_BINS;
        for (let m = 0; m < MEL_BINS; m++) {
          const v = fbank80[srcOff + m];
          this.raw[dstRawOff + m] = v;
          if (spFlag === 1) {
            this.sumX[m] += v;
            this.sumX2[m] += v * v;
          }
        }
        this.speech[slot] = spFlag;
        if (spFlag === 1)
          this.speechCount++;
        const totN = this.speechCount + CMVN_PRIOR_WEIGHT;
        const outOff = this.totalFrames * VERIFIER_FEAT_DIM;
        for (let m = 0; m < MEL_BINS; m++) {
          const mean = (this.sumX[m] + priorX) / totN;
          const ex2 = (this.sumX2[m] + priorX2) / totN;
          const variance = Math.max(CMVN_VAR_FLOOR, ex2 - mean * mean);
          this.norm82[outOff + m] = (fbank80[srcOff + m] - mean) / Math.sqrt(variance);
        }
        const logE = (frameMean - GLOBAL_PRIOR_MEAN) * 0.25;
        const deltaE = this.totalFrames > 0 ? logE - this.prevLogE : 0;
        this.prevLogE = logE;
        this.norm82[outOff + 80] = logE;
        this.norm82[outOff + 81] = deltaE;
        this.totalFrames++;
      }
    }
    /** Slice a pre-normalized `[start10, end10)` crop with padding if shorter than `minFrames`. */
    slice(start10, end10, minFrames = 16, maxFrames = 420) {
      if (this.totalFrames === 0)
        return null;
      const s = Math.max(0, Math.min(start10, this.totalFrames - 1));
      let e = Math.max(s + 1, Math.min(end10, this.totalFrames));
      if (e - s > maxFrames)
        e = s + maxFrames;
      const rawFrames = e - s;
      const outFrames = Math.max(minFrames, rawFrames);
      const out = new Float32Array(outFrames * VERIFIER_FEAT_DIM);
      out.set(this.norm82.subarray(s * VERIFIER_FEAT_DIM, e * VERIFIER_FEAT_DIM));
      return { data: out, frames: outFrames };
    }
    /**
     * Slice `[start10, end10)` capped at `maxFrames` (default 600 = 6.0 s).
     * Whenever the raw span exceeds `trimAboveFrames` (default 350 = 3.5 s) and 20 ms VAD is supplied,
     * compresses contiguous non-speech runs (`vadRec < 0.30`) longer than `maxSilenceRun10`
     * (default 30 = 300 ms) down to `maxSilenceRun10`, keeping cross-ayah pauses inside the verifier's
     * reliable training horizon without truncating flanking speech.
     */
    sliceWithSilenceTrim(start10, end10, maskStart10, maskEnd10, vad20, total20 = 0, minFrames = 16, maxFrames = 600, maxSilenceRun10 = 30, trimAboveFrames = 350) {
      if (this.totalFrames === 0)
        return null;
      const s = Math.max(0, Math.min(start10, this.totalFrames - 1));
      const e = Math.max(s + 1, Math.min(end10, this.totalFrames));
      const rawFrames = e - s;
      if (rawFrames <= trimAboveFrames || !vad20 || total20 <= 0) {
        const exceededMaxFrames2 = rawFrames > maxFrames;
        const effEnd = exceededMaxFrames2 ? s + maxFrames : e;
        const keepFrames = effEnd - s;
        const outFrames2 = Math.max(minFrames, keepFrames);
        const out2 = new Float32Array(outFrames2 * VERIFIER_FEAT_DIM);
        out2.set(this.norm82.subarray(s * VERIFIER_FEAT_DIM, effEnd * VERIFIER_FEAT_DIM));
        const relLo2 = Math.max(0, Math.min(outFrames2, maskStart10 - s));
        const relHi2 = Math.max(relLo2, Math.min(outFrames2, maskEnd10 - s));
        return { data: out2, frames: outFrames2, rawFrames, trimmedFrames: rawFrames, relLo: relLo2, relHi: relHi2, exceededMaxFrames: exceededMaxFrames2 };
      }
      const kept = [];
      let silenceRun = 0;
      let relLo = -1;
      let relHi = 0;
      for (let t = s; t < e; t++) {
        const f20 = Math.min(total20 - 1, Math.max(0, Math.floor(t / 2)));
        const isSpeech = vad20[f20 * 3 + 1] >= 0.3;
        if (isSpeech) {
          silenceRun = 0;
        } else {
          silenceRun++;
          if (silenceRun > maxSilenceRun10)
            continue;
        }
        const outIdx = kept.length;
        if (relLo < 0 && t >= maskStart10)
          relLo = outIdx;
        if (t < maskEnd10)
          relHi = outIdx + 1;
        kept.push(t);
      }
      const trimmedFrames = kept.length;
      const exceededMaxFrames = trimmedFrames > maxFrames;
      const keepCount = exceededMaxFrames ? maxFrames : trimmedFrames;
      const outFrames = Math.max(minFrames, keepCount);
      const out = new Float32Array(outFrames * VERIFIER_FEAT_DIM);
      for (let i = 0; i < keepCount; i++) {
        const srcOff = kept[i] * VERIFIER_FEAT_DIM;
        out.set(this.norm82.subarray(srcOff, srcOff + VERIFIER_FEAT_DIM), i * VERIFIER_FEAT_DIM);
      }
      const finalLo = relLo < 0 ? 0 : Math.min(outFrames, relLo);
      const finalHi = Math.max(finalLo, Math.min(outFrames, relHi));
      return { data: out, frames: outFrames, rawFrames, trimmedFrames, relLo: finalLo, relHi: finalHi, exceededMaxFrames };
    }
  };

  // node_modules/@tilawa/core/dist/runtime/v6-listener.js
  function makeZeroTensor(shape, dtype) {
    const n = shape.reduce((a, b) => a * b, 1);
    if (dtype === "int64")
      return { type: "int64", data: new BigInt64Array(n), dims: shape };
    return { type: "float32", data: new Float32Array(n), dims: shape };
  }
  function createV6StreamListener(manifest, backend, options = {}) {
    const topK = options.topK ?? 5;
    const resetOnPauseMs = options.resetOnPauseMs ?? 0;
    const pauseFrames40 = resetOnPauseMs > 0 ? Math.max(4, Math.round(resetOnPauseMs / 40)) : 0;
    const blankFallbackFrames40 = resetOnPauseMs > 0 ? Math.max(16, pauseFrames40 + 6) : 0;
    const V = manifest.vocabSize;
    const win10 = manifest.inputWindow10ms;
    const stride10 = manifest.stride10ms;
    const chunk20 = manifest.chunkFrames20ms;
    const chunk40 = chunk20 >> 1;
    const idToChar = [""];
    let nsId = -1;
    for (let i = 0; i < manifest.tokens.length; i++) {
      const ch = manifest.tokens[i];
      idToChar.push(ch);
      if (ch === "\xA7")
        nsId = i + 1;
    }
    let fbank = new Fbank();
    let resampler = null;
    let cmvn = new RunningCmvnBuffer();
    let states = [];
    let pending10 = [];
    let pendingCount = 0;
    let frame40 = 0;
    let frame20 = 0;
    let prevTok = 0;
    let prevStart = 0;
    let prevPeak = 0;
    let consecPause40 = 0;
    let consecBlank40 = 0;
    let speechSinceReset = false;
    const initStates = () => {
      states = manifest.stateShapes.map((sh, i) => makeZeroTensor(sh, manifest.stateDtypes[i] ?? "float32"));
    };
    initStates();
    const reset = () => {
      fbank = new Fbank();
      resampler = null;
      cmvn = new RunningCmvnBuffer();
      pending10 = [];
      pendingCount = 0;
      frame40 = 0;
      frame20 = 0;
      prevTok = 0;
      prevStart = 0;
      prevPeak = 0;
      consecPause40 = 0;
      consecBlank40 = 0;
      speechSinceReset = false;
      initStates();
    };
    async function runOneChunk(window80, emit40 = chunk40) {
      const emit20 = emit40 * 2;
      const emit10 = Math.min(stride10, emit40 * 4);
      const feeds = {
        fbank: { type: "float32", data: window80, dims: [1, win10, 80] }
      };
      for (let i = 0; i < states.length; i++) {
        feeds[manifest.inputNames[i + 1]] = states[i];
      }
      const out = await backend.run(feeds);
      const streamLp = out.stream_phonemes.data;
      const vadLp = out.vad_probs.data;
      const holds = out.prosody_holds.data;
      const sigQ = out.signal_quality.data;
      for (let i = 0; i < states.length; i++) {
        states[i] = out[manifest.outputNames[i + 4]];
      }
      const vadProbs = new Float32Array(emit20 * 3);
      const speechMask10 = new Uint8Array(emit10);
      for (let t = 0; t < emit20; t++) {
        const p0 = Math.exp(vadLp[t * 3 + 0]);
        const p1 = Math.exp(vadLp[t * 3 + 1]);
        const p2 = Math.exp(vadLp[t * 3 + 2]);
        vadProbs[t * 3 + 0] = p0;
        vadProbs[t * 3 + 1] = p1;
        vadProbs[t * 3 + 2] = p2;
        const isRec = p1 >= 0.5 ? 1 : 0;
        if (t * 2 < emit10)
          speechMask10[t * 2] = isRec;
        if (t * 2 + 1 < emit10)
          speechMask10[t * 2 + 1] = isRec;
      }
      cmvn.push(window80.subarray(0, emit10 * 80), speechMask10);
      const phonemes = [];
      const ids = new Uint16Array(emit40 * topK);
      const probs = new Float32Array(emit40 * topK);
      for (let t = 0; t < emit40; t++) {
        const off = t * V;
        let bestId = 0;
        let bestLp = streamLp[off];
        const topIds = new Int32Array(topK).fill(0);
        const topLps = new Float32Array(topK).fill(-Infinity);
        for (let v = 0; v < V; v++) {
          const lp = streamLp[off + v];
          if (lp > bestLp) {
            bestLp = lp;
            bestId = v;
          }
          if (lp > topLps[topK - 1]) {
            let pos = topK - 1;
            while (pos > 0 && lp > topLps[pos - 1]) {
              topLps[pos] = topLps[pos - 1];
              topIds[pos] = topIds[pos - 1];
              pos--;
            }
            topLps[pos] = lp;
            topIds[pos] = v;
          }
        }
        for (let k = 0; k < topK; k++) {
          ids[t * topK + k] = topIds[k];
          probs[t * topK + k] = Math.exp(topLps[k]);
        }
        const absF = frame40 + t;
        const prob = Math.exp(bestLp);
        const effId = bestId === nsId ? 0 : bestId;
        const vadRec = 0.5 * (vadProbs[t * 6 + 1] + vadProbs[t * 6 + 4]);
        if (effId === 0) {
          consecBlank40++;
          if (vadRec < 0.35)
            consecPause40++;
          else
            consecPause40 = 0;
        } else {
          consecBlank40 = 0;
          consecPause40 = 0;
          speechSinceReset = true;
        }
        if (effId !== prevTok) {
          if (prevTok !== 0) {
            phonemes.push({ p: idToChar[prevTok], start: prevStart, end: absF - 1, conf: prevPeak });
          }
          prevTok = effId;
          prevStart = absF;
          prevPeak = prob;
        } else if (effId !== 0 && prob > prevPeak) {
          prevPeak = prob;
        }
      }
      if (pauseFrames40 > 0 && speechSinceReset && (consecPause40 >= pauseFrames40 || consecBlank40 >= blankFallbackFrames40)) {
        initStates();
        consecPause40 = 0;
        consecBlank40 = 0;
        speechSinceReset = false;
      }
      const evidence = {
        inventory: manifest.inventory,
        frameMs: 40,
        phonemes,
        posteriors: { k: topK, startFrame: frame40, nFrames: emit40, ids: Array.from(ids), probs: Array.from(probs) }
      };
      const chunk = {
        evidence,
        vadProbs20ms: vadProbs,
        prosodyHolds20ms: Float32Array.from(holds.subarray(0, emit20 * 3)),
        signalQuality40ms: Float32Array.from(sigQ.subarray(0, emit40 * 2)),
        startFrame20ms: frame20,
        nFrames20ms: emit20
      };
      frame40 += emit40;
      frame20 += emit20;
      return chunk;
    }
    async function drainAvailable(flushAll) {
      const out = [];
      while (pendingCount >= win10) {
        const win = Float32Array.from(pending10.slice(0, win10 * 80));
        pending10 = pending10.slice(stride10 * 80);
        pendingCount -= stride10;
        out.push(await runOneChunk(win, chunk40));
      }
      if (flushAll) {
        while (pendingCount > 0) {
          const padded = new Float32Array(win10 * 80).fill(-15);
          const take = Math.min(pendingCount, win10);
          padded.set(pending10.slice(0, take * 80));
          const emit40 = pendingCount >= stride10 ? chunk40 : Math.max(1, Math.round(pendingCount / 4));
          if (pendingCount > stride10) {
            pending10 = pending10.slice(stride10 * 80);
            pendingCount -= stride10;
          } else {
            pending10 = [];
            pendingCount = 0;
          }
          out.push(await runOneChunk(padded, emit40));
        }
        if (prevTok !== 0) {
          const last = out.at(-1);
          if (last) {
            last.evidence.phonemes.push({ p: idToChar[prevTok], start: prevStart, end: Math.max(prevStart, frame40 - 1), conf: prevPeak });
          } else {
            out.push({
              evidence: {
                inventory: manifest.inventory,
                frameMs: 40,
                phonemes: [{ p: idToChar[prevTok], start: prevStart, end: Math.max(prevStart, frame40 - 1), conf: prevPeak }]
              },
              vadProbs20ms: new Float32Array(0),
              prosodyHolds20ms: new Float32Array(0),
              signalQuality40ms: new Float32Array(0),
              startFrame20ms: frame20,
              nFrames20ms: 0
            });
          }
          prevTok = 0;
        }
      }
      return out;
    }
    return {
      manifest,
      get cmvn() {
        return cmvn;
      },
      async pushAudio(samples, sampleRate) {
        let pcm = samples;
        if (sampleRate !== SAMPLE_RATE) {
          if (!resampler || resampler.from !== sampleRate)
            resampler = new Resampler(sampleRate, SAMPLE_RATE);
          pcm = resampler.push(samples);
        }
        const frames = fbank.push(pcm);
        for (const f of frames) {
          for (let m = 0; m < 80; m++)
            pending10.push(f[m]);
          pendingCount++;
        }
        return drainAvailable(false);
      },
      async end() {
        if (resampler) {
          const tail = resampler.flush();
          if (tail.length) {
            const frames = fbank.push(tail);
            for (const f of frames) {
              for (let m = 0; m < 80; m++)
                pending10.push(f[m]);
              pendingCount++;
            }
          }
        }
        if (pendingCount > 0 || frame40 > 0) {
          for (let t = 0; t < 12; t++) {
            for (let m = 0; m < 80; m++)
              pending10.push(-15);
            pendingCount++;
          }
        }
        return drainAvailable(true);
      },
      reset
    };
  }

  // node_modules/@tilawa/core/dist/runtime/v6-session.js
  var v6WordKey = (w) => `${w.surah}:${w.ayah}:${w.word}`;
  function v6StreamConfToLlr(conf) {
    const p = Math.max(0.05, Math.min(0.995, Number.isFinite(conf) ? conf : 0.75));
    return 2 + Math.log(p / (1 - p));
  }
  function v6VadStats(vad20, total20, s10, e10) {
    if (total20 <= 0)
      return { rec: 0.9, nonSpeech: 0.05 };
    const s20 = Math.max(0, Math.min(total20 - 1, Math.floor(s10 / 2)));
    const e20 = Math.max(s20 + 1, Math.min(total20, Math.ceil(e10 / 2)));
    let rec = 0;
    let ns2 = 0;
    let n = 0;
    for (let t = s20; t < e20; t++) {
      rec += vad20[t * 3 + 1];
      ns2 += vad20[t * 3 + 2];
      n++;
    }
    return { rec: n ? rec / n : 0.9, nonSpeech: n ? ns2 / n : 0.05 };
  }
  function v6PauseProbAfter(vad20, total20, end10, nextStart10 = null) {
    if (nextStart10 !== null) {
      const gap10 = nextStart10 - end10;
      if (gap10 >= 30)
        return true;
      if (gap10 < 18)
        return false;
      if (total20 <= 0)
        return false;
      const s202 = Math.max(0, Math.min(total20 - 1, Math.floor(end10 / 2)));
      const e202 = Math.max(s202 + 1, Math.min(total20, Math.ceil(nextStart10 / 2)));
      let pause2 = 0;
      for (let t = s202; t < e202; t++)
        pause2 += vad20[t * 3 + 0];
      return pause2 / (e202 - s202) >= 0.7;
    }
    if (total20 <= 0)
      return true;
    const s20 = Math.max(0, Math.min(total20 - 1, Math.floor(end10 / 2)));
    const e20 = Math.min(total20, s20 + 16);
    if (e20 <= s20)
      return true;
    let pause = 0;
    for (let t = s20; t < e20; t++)
      pause += vad20[t * 3 + 0];
    return pause / (e20 - s20) >= 0.65;
  }
  function v6PhraseWindowFor(timeline, idx) {
    const cur = timeline[idx];
    const prev = idx > 0 ? timeline[idx - 1] : null;
    const next = idx + 1 < timeline.length ? timeline[idx + 1] : null;
    const usePrev = Boolean(prev && prev.wi === cur.wi - 1 && cur.start10 - prev.end10 <= 25 && cur.end10 - prev.start10 <= 380);
    const useNext = Boolean(next && next.wi === cur.wi + 1 && next.start10 - cur.end10 <= 25 && next.end10 - cur.start10 <= 380);
    const pStart = usePrev ? prev.start10 : cur.start10;
    const pEnd = useNext ? next.end10 : cur.end10;
    if (pEnd - pStart > 400) {
      if (usePrev && cur.end10 - prev.start10 <= 400) {
        return { prevWi: prev.wi, nextWi: null, phraseStart10ms: prev.start10, phraseEnd10ms: cur.end10 };
      }
      if (useNext && next.end10 - cur.start10 <= 400) {
        return { prevWi: null, nextWi: next.wi, phraseStart10ms: cur.start10, phraseEnd10ms: next.end10 };
      }
      return { prevWi: null, nextWi: null };
    }
    return {
      prevWi: usePrev ? prev.wi : null,
      nextWi: useNext ? next.wi : null,
      phraseStart10ms: usePrev || useNext ? pStart : void 0,
      phraseEnd10ms: usePrev || useNext ? pEnd : void 0
    };
  }
  var DEFAULT_V6_SHIFT_10MS = -8;
  var SEAM_WORDS = 2;
  var SEAM_OVERLAP_10MS = 8;
  function refineV6TimelineFromPosteriorFrames(pf, rawTimeline, index, tokenToId, opts = {}) {
    if (!rawTimeline.length || !pf || pf.endFrame <= pf.startFrame)
      return [...rawTimeline];
    const minWi = opts.minWi ?? 0;
    const maxWi = opts.maxWi ?? Infinity;
    const fillGaps = Boolean(opts.fillGaps);
    const shift10ms = opts.shift10ms ?? DEFAULT_V6_SHIFT_10MS;
    const chunks = [];
    let cur = [];
    for (const node of rawTimeline) {
      const prev = cur.at(-1);
      if (prev && (node.wi < prev.wi || node.wi - prev.wi > 4 || cur.length >= 25)) {
        chunks.push(cur);
        cur = [node];
      } else {
        cur.push(node);
      }
    }
    if (cur.length)
      chunks.push(cur);
    const parts = [];
    const toNode = (a) => {
      const w = index.words[a.wi];
      return { wi: a.wi, t10: a.end10, start10: a.start10, end10: a.end10, ref: { surah: w.surah, ayah: w.ayah, word: w.word }, aligned: true };
    };
    for (let ci = 0; ci < chunks.length; ci++) {
      const ch = chunks[ci];
      const prevChunk = ci > 0 ? chunks[ci - 1] : null;
      const nextChunk = ci + 1 < chunks.length ? chunks[ci + 1] : null;
      const fStart = prevChunk ? Math.max(pf.startFrame, Math.floor((prevChunk.at(-1).t10 - 10) / 4)) : Math.max(pf.startFrame, Math.floor((ch[0].t10 - 400) / 4));
      const fEnd = nextChunk ? Math.min(pf.endFrame, Math.ceil((nextChunk[0].t10 + 40) / 4)) : pf.endFrame;
      let chWis = ci === 0 ? backfillPrefixWordsCtc(pf, index, ch.map((x) => x.wi), fStart, fEnd, { maxBackfill: 5, minWi, tokenToId }) : ch.map((x) => x.wi);
      if (fillGaps) {
        chWis = fillSpokenGapsCtc(pf, index, chWis, fStart, fEnd, { tokenToId });
      }
      const aligned = alignWordsCtc40ms(pf, index, chWis, fStart, fEnd, { shift10ms, tokenToId });
      const whole = aligned !== null && aligned.length === chWis.length;
      parts.push({ nodes: whole ? aligned.map(toNode) : ch.map((node) => ({ ...node, aligned: false })), fStart, fEnd });
    }
    const nllOf = (wis, f0, f1) => pf.nll(wis.flatMap((wi) => [...index.phonemes.slice(index.words[wi].start, index.words[wi].end)].map((p) => tokenToId.get(p) ?? 0)).filter((id) => id > 0), f0, f1);
    for (let ci = 1; ci < parts.length; ci++) {
      const before = parts[ci - 1], after = parts[ci];
      const last = before.nodes.at(-1), first = after.nodes[0];
      if (!last?.aligned || !first?.aligned || first.start10 >= last.end10 - SEAM_OVERLAP_10MS)
        continue;
      const left = before.nodes.slice(-SEAM_WORDS), right = after.nodes.slice(0, SEAM_WORDS);
      const outer = before.nodes.at(-SEAM_WORDS - 1), next = after.nodes[SEAM_WORDS];
      const f0 = outer ? Math.floor((outer.end10 - shift10ms) / 4) : before.fStart;
      const f1 = next ? Math.ceil((next.start10 - shift10ms) / 4) : after.fEnd;
      const said = left.map((n) => n.wi), then = right.map((n) => n.wi);
      if (last.wi !== first.wi - 1 && nllOf([...said.slice(0, -1), ...then], f0, f1) < nllOf([...said, ...then], f0, f1))
        said.pop();
      const joint = alignWordsCtc40ms(pf, index, [...said, ...then], f0, f1, { shift10ms, tokenToId });
      if (!joint || joint.length !== said.length + then.length)
        continue;
      before.nodes.splice(-left.length, left.length, ...joint.slice(0, said.length).map(toNode));
      after.nodes.splice(0, right.length, ...joint.slice(said.length).map(toNode));
    }
    const refined = parts.flatMap((p) => p.nodes).filter((n) => n.wi >= minWi && n.wi <= maxWi);
    return refined;
  }
  function buildV6WordSpanIndex(timeline) {
    const byWi = /* @__PURE__ */ new Map();
    for (let i = 0; i < timeline.length; i++) {
      const wi = timeline[i].wi;
      const list = byWi.get(wi);
      if (list)
        list.push({ node: timeline[i], idx: i });
      else
        byWi.set(wi, [{ node: timeline[i], idx: i }]);
    }
    return byWi;
  }
  function nearestWordSpan(wordSpanByWi, wi, t10, maxDelta10 = Infinity) {
    const list = wordSpanByWi.get(wi);
    if (!list || !list.length)
      return void 0;
    let best;
    let bestDist = Infinity;
    for (const entry of list) {
      const mid = 0.5 * (entry.node.start10 + entry.node.end10);
      const d = Math.abs(mid - t10);
      if (d <= maxDelta10 && d < bestDist) {
        bestDist = d;
        best = entry;
      }
    }
    return best;
  }
  function resolveExactEndWi(index, wi, expected) {
    let last = wi;
    if (expected && expected.length > 0 && wi >= 0 && wi < index.words.length) {
      const endP = index.words[wi].start + expected.length;
      while (last + 1 < index.words.length && index.words[last].end < endP)
        last++;
    }
    return last;
  }
  function wordPhonemeCount(index, wi) {
    const w = index.words[wi];
    return w && w.end > w.start ? w.end - w.start : 0;
  }
  function totalPhonemesInRange(index, wis) {
    let n = 0;
    for (const wi of wis)
      n += wordPhonemeCount(index, wi);
    return n;
  }
  function v6SpeechFrames10ms(vad20, total20, from10, to10) {
    const f0 = Math.max(0, Math.floor(from10 / 2));
    const f1 = Math.min(total20, Math.ceil(to10 / 2));
    let speech20 = 0;
    for (let f = f0; f < f1; f++) {
      if (vad20[f * 3 + 1] >= 0.35)
        speech20++;
    }
    return speech20 * 2;
  }
  function localFramesPerPhoneme(timeline, index, nearIdx) {
    const lo2 = Math.max(0, nearIdx - 12);
    const hi = Math.min(timeline.length, nearIdx + 12);
    const rates = [];
    for (let i = lo2; i < hi; i++) {
      const n = timeline[i];
      const ph = wordPhonemeCount(index, n.wi);
      const dur = n.end10 - n.start10;
      if (ph >= 3 && dur > 0)
        rates.push(dur / ph);
    }
    if (rates.length < 3)
      return 8;
    rates.sort((a, b) => a - b);
    const med = rates[Math.floor(rates.length / 2)];
    return Math.max(4, Math.min(18, med));
  }
  function findTwoSidedAnchors(timeline, index, first, last, t10, pf, tokenToId, shift10ms = DEFAULT_V6_SHIFT_10MS, maxRadius = 4, minWi = 0, maxWi = Infinity) {
    const leftLo = Math.max(minWi, first - maxRadius);
    const leftHi = first - 1;
    const rightLo = last + 1;
    const rightHi = Math.min(index.words.length - 1, maxWi, last + maxRadius);
    if (leftHi < minWi || rightLo > Math.min(index.words.length - 1, maxWi))
      return null;
    const buildRange = (lo2, hi) => {
      const out = [];
      for (let k = lo2; k <= hi; k++) {
        if (wordPhonemeCount(index, k) > 0)
          out.push(k);
      }
      return out;
    };
    const encodeWis = (wis) => {
      if (!tokenToId)
        return [];
      const ids = [];
      for (const wIdx of wis) {
        const w = index.words[wIdx];
        if (!w || w.end <= w.start)
          continue;
        for (let p = w.start; p < w.end; p++) {
          const id = tokenToId.get(index.phonemes[p]);
          if (id !== void 0 && id > 0)
            ids.push(id);
        }
      }
      return ids;
    };
    const leftCands = [];
    const rightCands = [];
    for (let i = 0; i < timeline.length; i++) {
      const n = timeline[i];
      if (n.wi >= leftLo && n.wi <= leftHi && n.start10 <= t10 + 200) {
        leftCands.push({ node: n, idx: i });
      }
      if (n.wi >= rightLo && n.wi <= rightHi) {
        rightCands.push({ node: n, idx: i });
      }
    }
    let bestL = null;
    let bestR = null;
    let bestScore = Infinity;
    for (const l of leftCands) {
      for (const r of rightCands) {
        if (r.idx <= l.idx)
          continue;
        if (r.node.end10 < l.node.start10)
          continue;
        if (r.node.start10 - l.node.end10 > 2500)
          continue;
        const wordGap = leftHi - l.node.wi + (r.node.wi - rightLo);
        const mid10 = 0.5 * (l.node.end10 + r.node.start10);
        const timeDist = Math.abs(mid10 - t10);
        const score = wordGap * 400 + timeDist;
        if (score < bestScore) {
          bestScore = score;
          bestL = l;
          bestR = r;
        }
      }
    }
    if ((!bestL || !bestR) && rightCands.length > 0 && pf && tokenToId) {
      let pickR = rightCands[0];
      let pickRScore = Infinity;
      for (const r of rightCands) {
        const s = (r.node.wi - rightLo) * 400 + Math.abs(r.node.start10 - t10);
        if (s < pickRScore) {
          pickRScore = s;
          pickR = r;
        }
      }
      const innerR = pickR;
      let rEntry2 = innerR;
      let rightWis2 = buildRange(rightLo, rEntry2.node.wi);
      if (totalPhonemesInRange(index, rightWis2) < 4 && rEntry2.node.wi + 1 < index.words.length && rEntry2.idx + 1 < timeline.length) {
        const next = timeline[rEntry2.idx + 1];
        if (next.wi === rEntry2.node.wi + 1 && next.start10 - rEntry2.node.end10 <= 250) {
          rEntry2 = { node: next, idx: rEntry2.idx + 1 };
          rightWis2 = buildRange(rightLo, rEntry2.node.wi);
        }
      }
      const rightIds = encodeWis(rightWis2);
      const refSurah = index.words[first]?.surah;
      const prevNode = innerR.idx > 0 ? timeline[innerR.idx - 1] : null;
      const lower10 = prevNode ? Math.max(0, prevNode.end10 - 16) : 0;
      const searchStart10 = Math.max(lower10, innerR.node.start10 - 600);
      const f0 = Math.max(pf.startFrame, Math.floor((searchStart10 - shift10ms) / 4));
      const f1 = Math.min(pf.endFrame, Math.ceil((rEntry2.node.end10 + 20 - shift10ms) / 4));
      if (rightIds.length > 0 && f1 > f0 + 4 && rEntry2.node.end10 - searchStart10 <= 1500) {
        const nllRight = pf.nll(rightIds, f0, f1);
        const baseRightAligned = alignWordsCtc40ms(pf, index, rightWis2, f0, f1, { tokenToId, shift10ms });
        const baseRightLp = baseRightAligned?.[0]?.meanLogProb ?? -10;
        let effLeftHi = leftHi;
        while (effLeftHi >= leftLo && wordPhonemeCount(index, effLeftHi) === 0)
          effLeftHi--;
        const candLeftLists = [];
        if (effLeftHi >= leftLo && index.words[effLeftHi]?.surah === refSurah) {
          if (wordPhonemeCount(index, effLeftHi) < 4 && effLeftHi - 1 >= leftLo && index.words[effLeftHi - 1]?.surah === refSurah) {
            const two = buildRange(effLeftHi - 1, effLeftHi);
            if (two.length >= 2)
              candLeftLists.push(two);
          }
          candLeftLists.push([effLeftHi]);
        }
        for (const leftWis2 of candLeftLists) {
          const leftIds = encodeWis(leftWis2);
          if (!leftIds.length || f1 - f0 < leftIds.length + rightIds.length)
            continue;
          const nllBoth = pf.nll([...leftIds, ...rightIds], f0, f1);
          const minGain = Math.max(8, 2 * leftIds.length);
          if (!(nllBoth < nllRight - minGain))
            continue;
          const flankWis = [...leftWis2, ...rightWis2];
          const aligned = alignWordsCtc40ms(pf, index, flankWis, f0, f1, { tokenToId, shift10ms });
          if (!aligned || aligned.length !== flankWis.length)
            continue;
          let leftOk = true;
          for (let pi = 0; pi < leftWis2.length; pi++) {
            if (aligned[pi].meanLogProb < -1.25 || aligned[pi].end40 - aligned[pi].start40 < 2) {
              leftOk = false;
              break;
            }
          }
          if (!leftOk)
            continue;
          const aLeftFirst = aligned[0];
          const aLeftLast = aligned[leftWis2.length - 1];
          const aRightFirst = aligned[leftWis2.length];
          const aRightLast = aligned[aligned.length - 1];
          if (aRightFirst.meanLogProb < baseRightLp - 0.5)
            continue;
          if (aLeftLast.end10 > aRightFirst.start10 + 16)
            continue;
          if (aRightFirst.start10 - aLeftLast.end10 > 350)
            continue;
          const phraseStart102 = aLeftFirst.start10;
          const phraseEnd102 = Math.min(rEntry2.node.end10 + 20, Math.max(innerR.node.start10, aRightLast.end10));
          if (phraseEnd102 <= phraseStart102)
            continue;
          const gapStart102 = Math.max(phraseStart102, aLeftLast.end10);
          const gapEnd102 = Math.max(gapStart102 + 4, Math.min(phraseEnd102, aRightFirst.start10));
          const lw = index.words[leftWis2[0]];
          const leftNode = {
            wi: leftWis2[0],
            t10: aLeftLast.end10,
            start10: aLeftFirst.start10,
            end10: aLeftLast.end10,
            ref: { surah: lw.surah, ayah: lw.ayah, word: lw.word },
            aligned: true
          };
          return {
            leftNode,
            leftIdx: prevNode ? innerR.idx : 0,
            rightNode: rEntry2.node,
            rightIdx: rEntry2.idx,
            leftWis: leftWis2,
            rightWis: rightWis2,
            phraseStart10: phraseStart102,
            phraseEnd10: phraseEnd102,
            gapStart10: gapStart102,
            gapEnd10: gapEnd102
          };
        }
      }
    }
    if ((!bestL || !bestR) && leftCands.length > 0 && pf && tokenToId) {
      let pickL = leftCands[0];
      let pickLScore = Infinity;
      for (const l of leftCands) {
        const s = (leftHi - l.node.wi) * 400 + Math.abs(l.node.end10 - t10);
        if (s < pickLScore) {
          pickLScore = s;
          pickL = l;
        }
      }
      const innerL = pickL;
      let lEntry2 = innerL;
      let leftWis2 = buildRange(lEntry2.node.wi, leftHi);
      if (totalPhonemesInRange(index, leftWis2) < 4 && lEntry2.node.wi > 0 && lEntry2.idx > 0) {
        const prev = timeline[lEntry2.idx - 1];
        if (prev.wi === lEntry2.node.wi - 1 && lEntry2.node.start10 - prev.end10 <= 250) {
          lEntry2 = { node: prev, idx: lEntry2.idx - 1 };
          leftWis2 = buildRange(lEntry2.node.wi, leftHi);
        }
      }
      const leftIds = encodeWis(leftWis2);
      const refSurah = index.words[last]?.surah ?? index.words[first]?.surah;
      const nextNode = innerL.idx + 1 < timeline.length ? timeline[innerL.idx + 1] : null;
      const upper10 = nextNode ? nextNode.start10 + 16 : innerL.node.end10 + 600;
      const searchEnd10 = Math.min(upper10, innerL.node.end10 + 600);
      const f0 = Math.max(pf.startFrame, Math.floor((lEntry2.node.start10 - 20 - shift10ms) / 4));
      const f1 = Math.min(pf.endFrame, Math.ceil((searchEnd10 - shift10ms) / 4));
      if (leftIds.length > 0 && f1 > f0 + 4 && searchEnd10 - lEntry2.node.start10 <= 1500) {
        const nllLeft = pf.nll(leftIds, f0, f1);
        const baseLeftAligned = alignWordsCtc40ms(pf, index, leftWis2, f0, f1, { tokenToId, shift10ms });
        const baseLeftLp = baseLeftAligned?.[leftWis2.length - 1]?.meanLogProb ?? -10;
        let effRightLo = rightLo;
        while (effRightLo <= rightHi && wordPhonemeCount(index, effRightLo) === 0)
          effRightLo++;
        const candRightLists = [];
        if (effRightLo <= rightHi && index.words[effRightLo]?.surah === refSurah) {
          if (wordPhonemeCount(index, effRightLo) < 4 && effRightLo + 1 <= rightHi && index.words[effRightLo + 1]?.surah === refSurah) {
            const two = buildRange(effRightLo, effRightLo + 1);
            if (two.length >= 2)
              candRightLists.push(two);
          }
          candRightLists.push([effRightLo]);
        }
        for (const rightWis2 of candRightLists) {
          const rightIds = encodeWis(rightWis2);
          if (!rightIds.length || f1 - f0 < leftIds.length + rightIds.length)
            continue;
          const nllBoth = pf.nll([...leftIds, ...rightIds], f0, f1);
          const minGain = Math.max(8, 2 * rightIds.length);
          if (!(nllBoth < nllLeft - minGain))
            continue;
          const flankWis = [...leftWis2, ...rightWis2];
          const aligned = alignWordsCtc40ms(pf, index, flankWis, f0, f1, { tokenToId, shift10ms });
          if (!aligned || aligned.length !== flankWis.length)
            continue;
          let rightOk = true;
          for (let pi = leftWis2.length; pi < flankWis.length; pi++) {
            if (aligned[pi].meanLogProb < -1.25 || aligned[pi].end40 - aligned[pi].start40 < 2) {
              rightOk = false;
              break;
            }
          }
          if (!rightOk)
            continue;
          const aLeftFirst = aligned[0];
          const aLeftLast = aligned[leftWis2.length - 1];
          const aRightFirst = aligned[leftWis2.length];
          const aRightLast = aligned[aligned.length - 1];
          if (aLeftLast.meanLogProb < baseLeftLp - 0.5)
            continue;
          if (aLeftLast.end10 > aRightFirst.start10 + 16)
            continue;
          if (aRightFirst.start10 - aLeftLast.end10 > 350)
            continue;
          const phraseStart102 = Math.max(lEntry2.node.start10 - 20, Math.min(innerL.node.end10, aLeftFirst.start10));
          const phraseEnd102 = aRightLast.end10;
          if (phraseEnd102 <= phraseStart102)
            continue;
          const gapStart102 = Math.max(phraseStart102, aLeftLast.end10);
          const gapEnd102 = Math.max(gapStart102 + 4, Math.min(phraseEnd102, aRightFirst.start10));
          const rw = index.words[rightWis2[0]];
          const rightNode = {
            wi: rightWis2[0],
            t10: aRightLast.end10,
            start10: aRightFirst.start10,
            end10: aRightLast.end10,
            ref: { surah: rw.surah, ayah: rw.ayah, word: rw.word },
            aligned: true
          };
          return {
            leftNode: lEntry2.node,
            leftIdx: lEntry2.idx,
            rightNode,
            rightIdx: nextNode ? innerL.idx : timeline.length,
            leftWis: leftWis2,
            rightWis: rightWis2,
            phraseStart10: phraseStart102,
            phraseEnd10: phraseEnd102,
            gapStart10: gapStart102,
            gapEnd10: gapEnd102
          };
        }
      }
    }
    if (!bestL || !bestR)
      return null;
    let lEntry = bestL;
    let rEntry = bestR;
    let leftWis = buildRange(lEntry.node.wi, leftHi);
    let rightWis = buildRange(rightLo, rEntry.node.wi);
    if (totalPhonemesInRange(index, leftWis) < 4 && lEntry.node.wi > 0 && lEntry.idx > 0) {
      const prev = timeline[lEntry.idx - 1];
      if (prev.wi === lEntry.node.wi - 1 && lEntry.node.start10 - prev.end10 <= 250) {
        lEntry = { node: prev, idx: lEntry.idx - 1 };
        leftWis = buildRange(lEntry.node.wi, leftHi);
      }
    }
    if (totalPhonemesInRange(index, rightWis) < 4 && rEntry.node.wi + 1 < index.words.length && rEntry.idx + 1 < timeline.length) {
      const next = timeline[rEntry.idx + 1];
      if (next.wi === rEntry.node.wi + 1 && next.start10 - rEntry.node.end10 <= 250) {
        rEntry = { node: next, idx: rEntry.idx + 1 };
        rightWis = buildRange(rightLo, rEntry.node.wi);
      }
    }
    if (!leftWis.length || !rightWis.length)
      return null;
    let phraseStart10 = lEntry.node.start10;
    let phraseEnd10 = rEntry.node.end10;
    let gapStart10 = Math.max(0, lEntry.node.end10);
    let gapEnd10 = Math.max(gapStart10 + 4, rEntry.node.start10);
    if (pf && tokenToId && phraseEnd10 - phraseStart10 <= 1500) {
      const flankWis = [...leftWis, ...rightWis];
      const f0 = Math.max(pf.startFrame, Math.floor((phraseStart10 - 20 - shift10ms) / 4));
      const f1 = Math.min(pf.endFrame, Math.ceil((phraseEnd10 + 20 - shift10ms) / 4));
      const aligned = alignWordsCtc40ms(pf, index, flankWis, f0, f1, { tokenToId, shift10ms });
      if (aligned && aligned.length === flankWis.length) {
        const aLeftFirst = aligned[0];
        const aLeftLast = aligned[leftWis.length - 1];
        const aRightFirst = aligned[leftWis.length];
        const aRightLast = aligned[aligned.length - 1];
        phraseStart10 = Math.max(lEntry.node.start10 - 20, Math.min(lEntry.node.end10, aLeftFirst.start10));
        phraseEnd10 = Math.min(rEntry.node.end10 + 20, Math.max(rEntry.node.start10, aRightLast.end10));
        if (phraseEnd10 <= phraseStart10) {
          phraseStart10 = lEntry.node.start10;
          phraseEnd10 = rEntry.node.end10;
        } else {
          gapStart10 = Math.max(phraseStart10, aLeftLast.end10);
          gapEnd10 = Math.max(gapStart10 + 4, Math.min(phraseEnd10, aRightFirst.start10));
        }
      }
    }
    return {
      leftNode: lEntry.node,
      leftIdx: lEntry.idx,
      rightNode: rEntry.node,
      rightIdx: rEntry.idx,
      leftWis,
      rightWis,
      phraseStart10,
      phraseEnd10,
      gapStart10,
      gapEnd10
    };
  }
  function makeStreamPhraseScorer(pf, start10, end10, tokenToId, shift10ms = DEFAULT_V6_SHIFT_10MS) {
    if (!pf || pf.endFrame <= pf.startFrame)
      return {};
    const f0 = Math.max(pf.startFrame, Math.floor((start10 - shift10ms) / 4));
    const f1 = Math.min(pf.endFrame, Math.ceil((end10 - shift10ms) / 4));
    if (f1 <= f0)
      return {};
    const nsId = tokenToId?.get("\xA7") ?? -1;
    const hyp = [];
    let prev = 0;
    for (let f = f0; f < f1; f++) {
      const row = pf.row(f);
      let bestId = 0;
      let bestLp = row[0];
      for (let v = 1; v < row.length; v++) {
        if (row[v] > bestLp) {
          bestLp = row[v];
          bestId = v;
        }
      }
      const eff = bestId === nsId ? 0 : bestId;
      if (eff !== prev) {
        if (eff > 0)
          hyp.push(eff);
        prev = eff;
      }
    }
    return {
      seqNll: (ids, repeats) => pf.nll(ids, f0, f1, repeats),
      hyp
    };
  }
  async function vetSingleV6MemorizationEvent(opts) {
    const { ev, timeline, wordSpanByWi, vad20, total20, cmvn, verifier, index, wordMap, gateCfg, declaredMode, pf, tokenToId, shift10ms = DEFAULT_V6_SHIFT_10MS, minWi = 0, maxWi = Infinity, onCandidate } = opts;
    const wi = ev.location ? wordMap.get(v6WordKey(ev.location)) : void 0;
    const t10 = Math.round((ev.timeMs ?? 0) / 10);
    if (wi !== void 0 && ev.errorClass === "wrong_word") {
      const hit = nearestWordSpan(wordSpanByWi, wi, t10);
      let s10;
      let e10;
      let pw = { prevWi: null, nextWi: null };
      let leftWis;
      let rightWis;
      let pausedBefore;
      let pausedAfter;
      let prevPausedBefore;
      let nextPausedAfter;
      if (hit) {
        s10 = hit.node.start10;
        e10 = hit.node.end10;
        pw = v6PhraseWindowFor(timeline, hit.idx);
        const prevNode = hit.idx > 0 ? timeline[hit.idx - 1] : null;
        const nextNode = hit.idx + 1 < timeline.length ? timeline[hit.idx + 1] : null;
        const nextNextNode = hit.idx + 2 < timeline.length ? timeline[hit.idx + 2] : null;
        pausedBefore = !prevNode || v6PauseProbAfter(vad20, total20, prevNode.end10, hit.node.start10);
        pausedAfter = v6PauseProbAfter(vad20, total20, hit.node.end10, nextNode?.start10 ?? null);
        if (pw.prevWi != null && hit.idx > 0) {
          const prevPrev = hit.idx > 1 ? timeline[hit.idx - 2] : null;
          prevPausedBefore = !prevPrev || v6PauseProbAfter(vad20, total20, prevPrev.end10, prevNode.start10);
        }
        if (pw.nextWi != null && nextNode) {
          nextPausedAfter = v6PauseProbAfter(vad20, total20, nextNode.end10, nextNextNode?.start10 ?? null);
        }
      } else {
        const anchor = findTwoSidedAnchors(timeline, index, wi, wi, t10, pf, tokenToId, shift10ms, 4, minWi, maxWi);
        if (!anchor) {
          if (onCandidate) {
            onCandidate("wrong_word", ev.location, ev.timeMs ?? 0, {
              verifierLlr: -60,
              streamLlr: v6StreamConfToLlr(ev.confidence),
              holdDurationRatio: 1,
              holdPeakProb: 1,
              vadRecitationProb: 0,
              vadNonSpeechProb: 0,
              signalQuality: 0,
              verifierEditRatio: 0,
              declaredMode
            }, { unanchored: true, reason: "wrong_word_no_anchor" });
          }
          return { keep: false, vetted: true };
        }
        s10 = anchor.gapStart10;
        e10 = anchor.gapEnd10;
        leftWis = anchor.leftWis;
        rightWis = anchor.rightWis;
        pw = {
          prevWi: anchor.leftWis[anchor.leftWis.length - 1],
          nextWi: anchor.rightWis[0],
          phraseStart10ms: anchor.phraseStart10,
          phraseEnd10ms: anchor.phraseEnd10
        };
        const prevPrev = anchor.leftIdx > 0 ? timeline[anchor.leftIdx - 1] : null;
        const nextNext = anchor.rightIdx + 1 < timeline.length ? timeline[anchor.rightIdx + 1] : null;
        prevPausedBefore = !prevPrev || v6PauseProbAfter(vad20, total20, prevPrev.end10, anchor.leftNode.start10);
        nextPausedAfter = v6PauseProbAfter(vad20, total20, anchor.rightNode.end10, nextNext?.start10 ?? null);
      }
      const vs2 = v6VadStats(vad20, total20, s10, e10);
      const findings = await verifier.verifyCandidate({
        kind: "aligned_word",
        wi,
        prevWi: pw.prevWi,
        nextWi: pw.nextWi,
        leftWis,
        rightWis,
        start10ms: s10,
        end10ms: e10,
        phraseStart10ms: pw.phraseStart10ms,
        phraseEnd10ms: pw.phraseEnd10ms,
        vad20,
        total20,
        streamLlr: v6StreamConfToLlr(ev.confidence),
        vadRecitationProb: vs2.rec,
        vadNonSpeechProb: vs2.nonSpeech,
        declaredMode,
        pausedBefore,
        pausedAfter,
        prevPausedBefore,
        nextPausedAfter
      }, cmvn, index, gateCfg, { includePass: true });
      const match = findings.find((f) => f.errorClass === "wrong_word");
      if (match && onCandidate) {
        onCandidate("wrong_word", ev.location, ev.timeMs ?? 0, match.features, {
          anchorLeftWis: leftWis,
          anchorRightWis: rightWis,
          cropFrames: Math.max(0, (pw.phraseEnd10ms ?? e10) - (pw.phraseStart10ms ?? s10)),
          observed: match.observedTokens
        });
      }
      if (match) {
        return { keep: match.gate.state === "confirmed" && match.features.verifierLlr > 0, vetted: true };
      }
      return { keep: false, vetted: true };
    }
    if (wi !== void 0 && (ev.errorClass === "omitted_word" || ev.errorClass === "skipped_passage" || ev.errorClass === "added_word")) {
      const isAdded = ev.errorClass === "added_word";
      const isSkip = ev.errorClass === "skipped_passage";
      const endWi = isAdded ? wi - 1 : resolveExactEndWi(index, wi, ev.expected);
      const spanCount = isAdded ? 0 : endWi - wi + 1;
      const anchor = findTwoSidedAnchors(timeline, index, wi, endWi, t10, pf, tokenToId, shift10ms, isSkip ? 6 : 4, minWi, maxWi);
      if (!anchor) {
        if (onCandidate) {
          onCandidate(ev.errorClass, ev.location, ev.timeMs ?? 0, {
            verifierLlr: -60,
            streamLlr: v6StreamConfToLlr(ev.confidence),
            holdDurationRatio: 1,
            holdPeakProb: 1,
            vadRecitationProb: 0,
            vadNonSpeechProb: 0,
            signalQuality: 0,
            verifierEditRatio: 0,
            declaredMode
          }, { spanCount, unanchored: true, reason: "no_two_sided_anchor" });
        }
        return { keep: false, vetted: true };
      }
      const prevPrev = anchor.leftIdx > 0 ? timeline[anchor.leftIdx - 1] : null;
      const nextNext = anchor.rightIdx + 1 < timeline.length ? timeline[anchor.rightIdx + 1] : null;
      const prevPausedBefore = !prevPrev || v6PauseProbAfter(vad20, total20, prevPrev.end10, anchor.leftNode.start10);
      const nextPausedAfter = v6PauseProbAfter(vad20, total20, anchor.rightNode.end10, nextNext?.start10 ?? null);
      const vs2 = v6VadStats(vad20, total20, anchor.gapStart10, anchor.gapEnd10);
      let occ;
      if (isSkip) {
        const fpp = localFramesPerPhoneme(timeline, index, anchor.leftIdx);
        const leftPh = totalPhonemesInRange(index, anchor.leftWis);
        const rightPh = totalPhonemesInRange(index, anchor.rightWis);
        const skipWis = [];
        for (let k = wi; k <= endWi; k++)
          skipWis.push(k);
        const skipPh = totalPhonemesInRange(index, skipWis);
        const denom = Math.max(8, skipPh * fpp);
        const outerSpeech10 = v6SpeechFrames10ms(vad20, total20, anchor.phraseStart10, anchor.phraseEnd10);
        const innerSpeech10 = v6SpeechFrames10ms(vad20, total20, anchor.gapStart10, anchor.gapEnd10);
        const occOuter = Math.max(0, Math.min(2, (outerSpeech10 - (leftPh + rightPh) * fpp) / denom));
        const occInner = Math.max(0, Math.min(2, innerSpeech10 / denom));
        occ = Math.min(occOuter, occInner);
      }
      const kind = ev.errorClass === "omitted_word" ? "word_gap" : ev.errorClass === "skipped_passage" ? "skipped_span" : "unassigned_speech";
      const streamPhrase = makeStreamPhraseScorer(pf, anchor.phraseStart10, anchor.phraseEnd10, tokenToId, shift10ms);
      const findings = await verifier.verifyCandidate({
        kind,
        wi,
        endWi: isAdded ? void 0 : endWi,
        prevWi: anchor.leftWis[anchor.leftWis.length - 1],
        nextWi: anchor.rightWis[0],
        leftWis: anchor.leftWis,
        rightWis: anchor.rightWis,
        observedHint: isAdded ? ev.observed : void 0,
        occupancyRatio: occ,
        vad20,
        total20,
        start10ms: anchor.gapStart10,
        end10ms: anchor.gapEnd10,
        phraseStart10ms: anchor.phraseStart10,
        phraseEnd10ms: anchor.phraseEnd10,
        streamLlr: v6StreamConfToLlr(ev.confidence),
        streamSeqNll: streamPhrase.seqNll,
        streamPhraseHyp: streamPhrase.hyp,
        vadRecitationProb: vs2.rec,
        vadNonSpeechProb: vs2.nonSpeech,
        declaredMode,
        prevPausedBefore,
        nextPausedAfter
      }, cmvn, index, gateCfg, { includePass: true });
      const targetCls = ev.errorClass;
      const match = findings.find((f) => f.errorClass === targetCls);
      if (match && onCandidate) {
        onCandidate(targetCls, ev.location, ev.timeMs ?? 0, match.features, {
          anchorLeftWis: anchor.leftWis,
          anchorRightWis: anchor.rightWis,
          spanCount,
          cropFrames: Math.max(0, anchor.phraseEnd10 - anchor.phraseStart10),
          occ,
          observed: match.observedTokens
        });
      }
      if (match) {
        const verifierAgrees = !isAdded || match.features.verifierLlr > 0;
        return { keep: match.gate.state === "confirmed" && verifierAgrees, vetted: true };
      }
      if (onCandidate) {
        onCandidate(targetCls, ev.location, ev.timeMs ?? 0, {
          verifierLlr: -60,
          streamLlr: v6StreamConfToLlr(ev.confidence),
          holdDurationRatio: occ !== void 0 ? Math.max(0, Math.min(1, occ)) : 1,
          holdPeakProb: 1,
          vadRecitationProb: vs2.rec,
          vadNonSpeechProb: vs2.nonSpeech,
          signalQuality: 0,
          verifierEditRatio: 0,
          declaredMode
        }, {
          anchorLeftWis: anchor.leftWis,
          anchorRightWis: anchor.rightWis,
          spanCount,
          cropFrames: Math.max(0, anchor.phraseEnd10 - anchor.phraseStart10),
          occ,
          unanchored: true,
          reason: "verifier_no_finding"
        });
      }
      return { keep: false, vetted: true };
    }
    return { keep: true, vetted: false };
  }
  function computeStreamWordLlr(pf, index, wi, start10, end10, tokenToId, shift10ms = DEFAULT_V6_SHIFT_10MS) {
    if (!pf || pf.endFrame <= pf.startFrame)
      return 0;
    const w = index.words[wi];
    if (!w || w.end <= w.start)
      return 0;
    const f0 = Math.max(pf.startFrame, Math.floor((start10 - shift10ms) / 4));
    const f1 = Math.min(pf.endFrame, Math.ceil((end10 - shift10ms) / 4));
    if (f1 <= f0)
      return 0;
    const nsId = tokenToId.get("\xA7") ?? -1;
    const heardIds = [];
    let prev = 0;
    for (let f = f0; f < f1; f++) {
      const row = pf.row(f);
      let bestId = 0;
      let bestLp = row[0];
      for (let v = 1; v < row.length; v++) {
        if (row[v] > bestLp) {
          bestLp = row[v];
          bestId = v;
        }
      }
      const eff = bestId === nsId ? 0 : bestId;
      if (eff !== prev) {
        if (eff > 0)
          heardIds.push(eff);
        prev = eff;
      }
    }
    if (heardIds.length === 0)
      return 0;
    const heardNll = pf.nll(heardIds, f0, f1);
    if (!Number.isFinite(heardNll))
      return 0;
    const formSet = /* @__PURE__ */ new Set();
    const base2 = index.phonemes.slice(w.start, w.end);
    if (base2)
      formSet.add(base2);
    for (const s of index.waqfForms?.[wi] ?? [])
      if (s)
        formSet.add(s);
    for (const s of index.waslForms?.[wi] ?? [])
      if (s)
        formSet.add(s);
    const iso = index.isolatedWordForms?.[wi];
    if (iso)
      formSet.add(iso);
    let bestExpNll = Infinity;
    for (const form2 of formSet) {
      const ids = [];
      for (const ch of form2) {
        const id = tokenToId.get(ch);
        if (id !== void 0 && id > 0 && id !== nsId)
          ids.push(id);
      }
      if (ids.length === 0)
        continue;
      const nll = pf.nll(ids, f0, f1);
      if (Number.isFinite(nll) && nll < bestExpNll)
        bestExpNll = nll;
    }
    if (!Number.isFinite(bestExpNll))
      return 0;
    return Math.max(0, Math.min(30, bestExpNll - heardNll));
  }
  function makeStreamWordSeqNll(pf, start10, end10, shift10ms = DEFAULT_V6_SHIFT_10MS) {
    if (!pf || pf.endFrame <= pf.startFrame)
      return void 0;
    const f0 = Math.max(pf.startFrame, Math.floor((start10 - shift10ms) / 4) - 1);
    const f1 = Math.min(pf.endFrame, Math.ceil((end10 - shift10ms) / 4) + 1);
    if (f1 <= f0)
      return void 0;
    return (ids) => pf.nll(ids, f0, f1);
  }
  async function verifyV6PronunciationNode(opts) {
    const { timeline, idx, vad20, total20, cmvn, verifier, index, gateCfg, declaredMode, confirmedMemWords, includePass, pf, tokenToId, shift10ms, nextSeq, allowedClasses } = opts;
    const sp = timeline[idx];
    const w = index.words[sp.wi];
    const wk = v6WordKey(w);
    if (confirmedMemWords?.has(wk))
      return { findings: [], events: [] };
    const prevSp = idx > 0 ? timeline[idx - 1] : null;
    const nextSp = idx + 1 < timeline.length ? timeline[idx + 1] : null;
    const nextNextSp = idx + 2 < timeline.length ? timeline[idx + 2] : null;
    const pw = v6PhraseWindowFor(timeline, idx);
    const vs2 = v6VadStats(vad20, total20, sp.start10, sp.end10);
    const pausedBefore = !prevSp || v6PauseProbAfter(vad20, total20, prevSp.end10, sp.start10);
    const pausedAfter = v6PauseProbAfter(vad20, total20, sp.end10, nextSp?.start10 ?? null);
    let prevPausedBefore;
    if (pw.prevWi != null && prevSp) {
      const prevPrev = idx > 1 ? timeline[idx - 2] : null;
      prevPausedBefore = !prevPrev || v6PauseProbAfter(vad20, total20, prevPrev.end10, prevSp.start10);
    }
    let nextPausedAfter;
    if (pw.nextWi != null && nextSp) {
      nextPausedAfter = v6PauseProbAfter(vad20, total20, nextSp.end10, nextNextSp?.start10 ?? null);
    }
    const streamLlr = pf && tokenToId ? computeStreamWordLlr(pf, index, sp.wi, sp.start10, sp.end10, tokenToId, shift10ms) : 0;
    const streamSeqNll = makeStreamWordSeqNll(pf, sp.start10, sp.end10, shift10ms);
    const findings = await verifier.verifyCandidate({
      kind: "aligned_word",
      wi: sp.wi,
      prevWi: pw.prevWi,
      nextWi: pw.nextWi,
      start10ms: sp.start10,
      end10ms: sp.end10,
      phraseStart10ms: pw.phraseStart10ms,
      phraseEnd10ms: pw.phraseEnd10ms,
      streamLlr,
      streamSeqNll,
      vadRecitationProb: vs2.rec,
      vadNonSpeechProb: vs2.nonSpeech,
      declaredMode,
      pausedBefore,
      pausedAfter,
      prevPausedBefore,
      nextPausedAfter
    }, cmvn, index, gateCfg, { includePass: Boolean(includePass) });
    const outFindings = [];
    const outEvents = [];
    const lexicalSwap = findings.find((f) => f.errorClass === "wrong_word" && f.lexicalWordSwap && f.gate.state === "confirmed");
    if (lexicalSwap) {
      outFindings.push(lexicalSwap);
      outEvents.push({
        type: "checker",
        v: EVENT_SCHEMA_VERSION,
        id: `v6-lex-${nextSeq()}`,
        state: "confirmed",
        errorClass: "wrong_word",
        location: { surah: w.surah, ayah: w.ayah, word: w.word },
        timeMs: sp.end10 * 10,
        confidence: lexicalSwap.gate.probability,
        expected: index.phonemes.slice(w.start, w.end),
        observed: lexicalSwap.observedTokens
      });
      return { findings: outFindings, events: outEvents };
    }
    for (const f of findings) {
      if (f.errorClass === "wrong_word")
        continue;
      outFindings.push(f);
      if (f.gate.state === "confirmed" || f.gate.state === "uncertain") {
        const errorClass = mapV6FindingToErrorClass(f);
        if (allowedClasses && !allowedClasses.has(errorClass))
          continue;
        outEvents.push({
          type: "checker",
          v: EVENT_SCHEMA_VERSION,
          id: `v6-pron-${nextSeq()}`,
          state: f.gate.state,
          errorClass,
          location: { surah: w.surah, ayah: w.ayah, word: w.word },
          timeMs: sp.end10 * 10,
          confidence: f.gate.probability,
          expected: index.phonemes.slice(w.start, w.end),
          observed: f.observedTokens
        });
      }
    }
    return { findings: outFindings, events: outEvents };
  }
  function mapV6FindingToErrorClass(f) {
    const cls = f.errorClass;
    if (cls === "shadda")
      return "missing_shadda";
    if (cls === "madd_natural")
      return "madd_natural";
    if (cls === "makharij") {
      const mapped = f.expectedToken && f.observedToken ? confusionClass(f.expectedToken, f.observedToken) : null;
      return mapped && mapped.startsWith("consonant_") ? mapped : "consonant_other";
    }
    if (cls === "long_vowel") {
      const mapped = f.expectedToken && f.observedToken ? confusionClass(f.expectedToken, f.observedToken) : null;
      return mapped === "vowel_length" ? "vowel_length" : "long_vowel";
    }
    return cls;
  }
  function createV6Session(opts) {
    const { index, phrases, model, streamManifest, verifier, mode, passage, policy, capabilities: capabilities2 } = opts;
    const gateCfg = opts.gate ?? defaultV6GateConfig();
    const pronAllowedClasses = policy.pronunciation && typeof policy.pronunciation === "object" && Array.isArray(policy.pronunciation.classes) ? new Set(policy.pronunciation.classes) : null;
    const pronEnabled = Boolean(policy.pronunciation) && (pronAllowedClasses === null || pronAllowedClasses.size > 0);
    const shift10ms = opts.shift10ms ?? streamManifest.shift10ms ?? DEFAULT_V6_SHIFT_10MS;
    const listener = createV6StreamListener(streamManifest, model.backend, { topK: 5 });
    const wordMap = /* @__PURE__ */ new Map();
    for (let i = 0; i < index.words.length; i++) {
      wordMap.set(v6WordKey(index.words[i]), i);
    }
    const tokenToId = /* @__PURE__ */ new Map();
    for (let i = 0; i < streamManifest.tokens.length; i++) {
      tokenToId.set(streamManifest.tokens[i], i + 1);
    }
    const pMinWi = passage ? wordMap.get(v6WordKey(passage.from)) ?? 0 : 0;
    const pMaxWi = passage ? wordMap.get(v6WordKey(passage.to)) ?? Infinity : Infinity;
    const tracker = createTracker(index, {
      mode,
      phrases,
      acquireMs: TRACKER_ACQUIRE_MS,
      refinements: policy.refinements,
      ...passage && { passage }
    });
    const checker = createChecker(index, {
      phrases,
      policy: {
        countResolved: policy.countSelfCorrections ?? false,
        confirm: policy.confirm,
        confirmOmission: policy.confirmOmission,
        minConfidence: policy.minConfidence,
        refinements: policy.refinements
      },
      ...passage && { passage }
    });
    const subscribers = /* @__PURE__ */ new Set();
    const pf = new PosteriorFrames(streamManifest.vocabSize);
    let vad20Buf = new Float32Array(3e3);
    let total20 = 0;
    const rawTimeline = [];
    const recorded = [];
    const pendingVet = [];
    const latestChecker = /* @__PURE__ */ new Map();
    const confirmedMemWords = /* @__PURE__ */ new Set();
    const verifiedPronStartsByWi = /* @__PURE__ */ new Map();
    const wasPronVerified = (wi, start10) => {
      const prev = verifiedPronStartsByWi.get(wi);
      return prev !== void 0 && prev.some((t) => Math.abs(t - start10) <= 80);
    };
    const markPronVerified = (wi, start10) => {
      let prev = verifiedPronStartsByWi.get(wi);
      if (!prev) {
        prev = [];
        verifiedPronStartsByWi.set(wi, prev);
      }
      prev.push(start10);
    };
    let pronSeq = 0;
    const nextPronSeq = () => ++pronSeq;
    let lastPronRawLen = 0;
    let alignedPrefixFrozen = [];
    let frozenRawStart = 0;
    let usedAudio = false;
    let finalMistakes = [];
    let queue = Promise.resolve();
    const openingChunks = [];
    let openingReplayed = mode !== "free";
    let openingReplaySeq = 0;
    const OPENING_BUFFER_MAX_MS = 5e3;
    const LIVE_VET_LOOKAHEAD_10MS = 50;
    const LIVE_PRON_PAD_10MS = 30;
    const appendChunkBuffers = (ch) => {
      if (ch.evidence.posteriors)
        pf.append(ch.evidence.posteriors);
      if (ch.nFrames20ms > 0) {
        const need = (total20 + ch.nFrames20ms) * 3;
        if (need > vad20Buf.length) {
          let cap = vad20Buf.length;
          while (cap < need)
            cap *= 2;
          const next = new Float32Array(cap);
          next.set(vad20Buf.subarray(0, total20 * 3));
          vad20Buf = next;
        }
        vad20Buf.set(ch.vadProbs20ms, total20 * 3);
        total20 += ch.nFrames20ms;
      }
    };
    const emit = (events) => {
      const audioMs = pf.endFrame * streamManifest.frameMs;
      if (usedAudio && audioMs > 0) {
        events = events.map((e) => e.type === "position" ? { ...e, audioMs } : e);
      }
      for (const e of events) {
        if (e.type === "checker")
          latestChecker.set(e.id, e);
        for (const s of subscribers)
          s(e);
      }
      if (events.some((e) => e.type === "checker")) {
        finalMistakes = [...latestChecker.values()].filter((e) => e.state === "confirmed" || policy.countSelfCorrections && e.state === "resolved");
      }
      return events;
    };
    const stepEvidence = (ev) => {
      if (opts.recordEvidence)
        recorded.push(ev);
      if (!openingReplayed) {
        const endMs = (ev.posteriors ? ev.posteriors.startFrame + ev.posteriors.nFrames : ev.phonemes.at(-1)?.end ?? 0) * ev.frameMs;
        if (endMs <= OPENING_BUFFER_MAX_MS) {
          openingChunks.push(ev);
        } else {
          openingReplayed = true;
          openingChunks.length = 0;
        }
      }
      const te = tracker.push(trackerInput(ev));
      const ce = checker.push(ev, te);
      const out = [...te, ...ce];
      const wasEmpty = rawTimeline.length === 0;
      for (const e of te) {
        if (e.type === "position" && e.state === "locked" && e.expected) {
          const wi = wordMap.get(v6WordKey(e.expected));
          if (wi !== void 0) {
            const t10 = Math.round((e.timeMs ?? 0) / 10);
            const prev = rawTimeline.at(-1);
            if (!prev || prev.wi !== wi) {
              rawTimeline.push({ wi, t10, start10: Math.max(0, t10 - 60), end10: t10 + 10, ref: e.expected, aligned: false });
            } else {
              prev.t10 = Math.max(prev.t10, t10);
              prev.end10 = Math.max(prev.end10, t10 + 10);
            }
          }
        }
      }
      if (!openingReplayed && wasEmpty && rawTimeline.length > 0 && verifier && usedAudio) {
        openingReplayed = true;
        const firstNode = rawTimeline[0];
        const replayBuf = openingChunks.splice(0);
        if (firstNode.ref.word >= 2 && firstNode.ref.word <= 6 && replayBuf.length >= 2) {
          const startWi = firstNode.wi - (firstNode.ref.word - 1);
          const startWord = index.words[startWi];
          if (startWord && startWord.surah === firstNode.ref.surah && startWord.ayah === firstNode.ref.ayah && startWord.word === 1) {
            const endWi = Math.min(index.words.length - 1, firstNode.wi + 2);
            const openingPassage = { from: startWord, to: index.words[endWi] };
            const rTracker = createTracker(index, {
              mode: "memorization",
              phrases,
              acquireMs: TRACKER_ACQUIRE_MS,
              refinements: policy.refinements,
              passage: openingPassage
            });
            const rChecker = createChecker(index, {
              phrases,
              policy: {
                countResolved: policy.countSelfCorrections ?? false,
                confirm: policy.confirm,
                confirmOmission: policy.confirmOmission,
                minConfidence: policy.minConfidence,
                refinements: policy.refinements
              },
              passage: openingPassage
            });
            const prefixNodes = [];
            const replayChecks = [];
            for (const chunk of replayBuf) {
              const rte = rTracker.push(trackerInput(chunk));
              const rce = rChecker.push(chunk, rte);
              for (const re of rte) {
                if (re.type === "position" && re.state === "locked" && re.expected) {
                  const rwi = wordMap.get(v6WordKey(re.expected));
                  if (rwi !== void 0 && rwi >= startWi && rwi < firstNode.wi) {
                    const rt10 = Math.round((re.timeMs ?? 0) / 10);
                    const rprev = prefixNodes.at(-1);
                    if (!rprev || rprev.wi !== rwi) {
                      prefixNodes.push({ wi: rwi, t10: rt10, start10: Math.max(0, rt10 - 60), end10: rt10 + 10, ref: re.expected, aligned: false });
                    } else {
                      rprev.t10 = Math.max(rprev.t10, rt10);
                      rprev.end10 = Math.max(rprev.end10, rt10 + 10);
                    }
                  }
                }
              }
              replayChecks.push(...rce);
            }
            const rteEnd = rTracker.end();
            replayChecks.push(...rChecker.end(rteEnd));
            const heardWord1 = prefixNodes.some((n) => n.wi === startWi);
            if (heardWord1) {
              rawTimeline.unshift(...prefixNodes);
              const seenLoc = /* @__PURE__ */ new Set();
              for (const rce of replayChecks) {
                if (rce.state === "confirmed" && (rce.errorClass === "wrong_word" || rce.errorClass === "omitted_word" || rce.errorClass === "added_word") && rce.location.surah === firstNode.ref.surah && rce.location.ayah === firstNode.ref.ayah && rce.location.word >= 2 && rce.location.word < firstNode.ref.word) {
                  const lk = `${rce.errorClass}@${v6WordKey(rce.location)}`;
                  if (seenLoc.has(lk))
                    continue;
                  seenLoc.add(lk);
                  pendingVet.push({ ...rce, id: `v6-open-${++openingReplaySeq}` });
                }
              }
            }
          }
        }
      }
      if (verifier && usedAudio) {
        const live2 = [];
        for (const e of out) {
          if (e.type === "checker" && e.state === "confirmed") {
            pendingVet.push(e);
          } else {
            if (e.type === "checker" && e.state === "resolved" && pendingVet.length) {
              for (let i = pendingVet.length - 1; i >= 0; i--) {
                if (pendingVet[i].id === e.id)
                  pendingVet.splice(i, 1);
              }
            }
            live2.push(e);
          }
        }
        return emit(live2);
      }
      return emit(out);
    };
    const effectiveMaxWi = () => {
      if (!Number.isFinite(pMaxWi))
        return pMaxWi;
      let hi = pMaxWi;
      for (let i = rawTimeline.length - 1; i >= 0 && i >= rawTimeline.length - 12; i--) {
        if (rawTimeline[i].wi > hi)
          hi = rawTimeline[i].wi;
      }
      return hi;
    };
    const getAlignedTimeline = (fillGaps) => {
      if (!rawTimeline.length)
        return [];
      const curMaxWi = effectiveMaxWi();
      if (fillGaps) {
        const tailRaw = rawTimeline.slice(frozenRawStart);
        const tailAligned = refineV6TimelineFromPosteriorFrames(pf, tailRaw, index, tokenToId, {
          minWi: pMinWi,
          maxWi: curMaxWi,
          fillGaps: true,
          shift10ms
        });
        return alignedPrefixFrozen.length ? [...alignedPrefixFrozen, ...tailAligned] : tailAligned;
      }
      const tailStart = Math.max(0, rawTimeline.length - 80);
      return refineV6TimelineFromPosteriorFrames(pf, rawTimeline.slice(tailStart), index, tokenToId, {
        minWi: pMinWi,
        maxWi: curMaxWi,
        fillGaps: false,
        shift10ms
      });
    };
    const flushPendingVet = async (forceAll) => {
      if (!verifier || !pendingVet.length)
        return [];
      const audioEnd10 = total20 * 2;
      const ready2 = [];
      const keepPending = [];
      for (const ev of pendingVet) {
        const t10 = Math.round((ev.timeMs ?? 0) / 10);
        if (forceAll || audioEnd10 >= t10 + LIVE_VET_LOOKAHEAD_10MS) {
          ready2.push(ev);
        } else {
          keepPending.push(ev);
        }
      }
      if (!ready2.length)
        return [];
      pendingVet.length = 0;
      pendingVet.push(...keepPending);
      const alignedTimeline = getAlignedTimeline(false);
      const wordSpanByWi = buildV6WordSpanIndex(alignedTimeline);
      const vettedOut = [];
      for (const ev of ready2) {
        const res = await vetSingleV6MemorizationEvent({
          ev,
          timeline: alignedTimeline,
          wordSpanByWi,
          vad20: vad20Buf,
          total20,
          cmvn: listener.cmvn,
          verifier,
          index,
          wordMap,
          gateCfg,
          declaredMode: mode === "memorization",
          pf,
          tokenToId,
          shift10ms,
          minWi: pMinWi,
          maxWi: effectiveMaxWi(),
          onCandidate: opts.onCandidate
        });
        if (res.keep) {
          vettedOut.push(ev);
          if (ev.location)
            confirmedMemWords.add(v6WordKey(ev.location));
        } else {
          vettedOut.push({ ...ev, state: "uncertain" });
        }
      }
      return emit(vettedOut);
    };
    const flushIncrementalPronunciation = async (forceAll) => {
      if (!verifier || !pronEnabled || !rawTimeline.length)
        return [];
      if (!forceAll && rawTimeline.length === lastPronRawLen) {
        return [];
      }
      lastPronRawLen = rawTimeline.length;
      const audioEnd10 = total20 * 2;
      if (!forceAll && rawTimeline.length - frozenRawStart >= 30) {
        const cutRawIdx = frozenRawStart + 25;
        const cutNode = rawTimeline[cutRawIdx - 1];
        const tailRaw = rawTimeline.slice(frozenRawStart);
        const tailAligned = refineV6TimelineFromPosteriorFrames(pf, tailRaw, index, tokenToId, {
          minWi: pMinWi,
          maxWi: effectiveMaxWi(),
          fillGaps: true,
          shift10ms
        });
        let splitIdx = -1;
        for (let i = tailAligned.length - 1; i >= 0; i--) {
          if (tailAligned[i].wi === cutNode.wi && tailAligned[i].start10 <= cutNode.end10 + 40) {
            splitIdx = i;
            break;
          }
        }
        if (splitIdx >= 0) {
          alignedPrefixFrozen = [...alignedPrefixFrozen, ...tailAligned.slice(0, splitIdx + 1)];
          frozenRawStart = cutRawIdx;
        }
      }
      const aligned = getAlignedTimeline(true);
      const pendingMemWis = /* @__PURE__ */ new Set();
      for (const ev of pendingVet) {
        if (ev.location) {
          const w = wordMap.get(v6WordKey(ev.location));
          if (w !== void 0)
            pendingMemWis.add(w);
        }
      }
      const maxIdx = forceAll ? aligned.length : Math.max(0, aligned.length - 2);
      const pronEvents = [];
      for (let idx = 0; idx < maxIdx; idx++) {
        const sp = aligned[idx];
        if (wasPronVerified(sp.wi, sp.start10))
          continue;
        if (!forceAll) {
          const nextSp = aligned[idx + 1];
          if (!nextSp || audioEnd10 < nextSp.end10 + LIVE_PRON_PAD_10MS)
            break;
          if (pendingMemWis.has(sp.wi))
            continue;
        }
        markPronVerified(sp.wi, sp.start10);
        const res = await verifyV6PronunciationNode({
          timeline: aligned,
          idx,
          vad20: vad20Buf,
          total20,
          cmvn: listener.cmvn,
          verifier,
          index,
          gateCfg,
          declaredMode: mode === "memorization",
          confirmedMemWords,
          pf,
          tokenToId,
          shift10ms,
          nextSeq: nextPronSeq,
          allowedClasses: pronAllowedClasses
        });
        if (res.events.length) {
          for (const ev of res.events) {
            if (ev.errorClass === "wrong_word" && ev.location)
              confirmedMemWords.add(v6WordKey(ev.location));
          }
          pronEvents.push(...res.events);
        }
      }
      return pronEvents.length ? emit(pronEvents) : [];
    };
    const serial = (f) => {
      const run = queue.then(f);
      queue = run.then(() => void 0, () => void 0);
      return run;
    };
    return {
      mode,
      passage,
      capabilities: capabilities2,
      subscribe(fn2) {
        subscribers.add(fn2);
        fn2(capabilities2);
        return () => subscribers.delete(fn2);
      },
      pushAudio: (samples, sampleRate) => serial(async () => {
        usedAudio = true;
        const outChunks = await listener.pushAudio(samples, sampleRate);
        const emitted = [];
        for (const ch of outChunks) {
          appendChunkBuffers(ch);
          emitted.push(...stepEvidence(ch.evidence));
        }
        if (verifier && pendingVet.length) {
          emitted.push(...await flushPendingVet(false));
        }
        if (verifier && pronEnabled) {
          emitted.push(...await flushIncrementalPronunciation(false));
        }
        return emitted;
      }),
      end: () => serial(async () => {
        const tailChunks = await listener.end();
        const emitted = [];
        for (const ch of tailChunks) {
          appendChunkBuffers(ch);
          emitted.push(...stepEvidence(ch.evidence));
        }
        const teEnd = tracker.end();
        const ceEnd = checker.end(teEnd);
        for (const e of teEnd) {
          if (e.type === "position" && e.state === "locked" && e.expected) {
            const wi = wordMap.get(v6WordKey(e.expected));
            if (wi !== void 0) {
              const t10 = Math.round((e.timeMs ?? 0) / 10);
              const prev = rawTimeline.at(-1);
              if (!prev || prev.wi !== wi) {
                rawTimeline.push({ wi, t10, start10: Math.max(0, t10 - 60), end10: t10 + 10, ref: e.expected, aligned: false });
              } else {
                prev.t10 = Math.max(prev.t10, t10);
                prev.end10 = Math.max(prev.end10, t10 + 10);
              }
            }
          }
        }
        emitted.push(...emit(teEnd));
        if (!verifier) {
          emitted.push(...emit(ceEnd));
          finalMistakes = checker.mistakes();
          return emitted;
        }
        const nonConfirmedEnd = [];
        for (const e of ceEnd) {
          if (e.state === "confirmed")
            pendingVet.push(e);
          else
            nonConfirmedEnd.push(e);
        }
        if (nonConfirmedEnd.length)
          emitted.push(...emit(nonConfirmedEnd));
        emitted.push(...await flushPendingVet(true));
        if (pronEnabled) {
          emitted.push(...await flushIncrementalPronunciation(true));
        }
        return emitted;
      }),
      pushEvidence: (e) => {
        if (usedAudio)
          throw new Error("Cannot mix pushEvidence() with pushAudio() in the same session");
        return stepEvidence(e);
      },
      endEvidence: () => {
        if (usedAudio)
          throw new Error("Cannot call endEvidence() after pushAudio(); use await session.end() for acoustic verification");
        const te = tracker.end();
        const ce = checker.end(te);
        finalMistakes = checker.mistakes();
        return emit([...te, ...ce]);
      },
      mistakes: () => finalMistakes,
      evidence: () => opts.recordEvidence ? recorded : []
    };
  }

  // node_modules/@tilawa/core/dist/runtime/session.js
  function createEngine(options) {
    const { reference: index, phrases, model } = options;
    const streamManifest = model.v6Stream?.manifest ?? model.manifest;
    const verifier = model.verifier ?? model.v6Stream?.verifier;
    const gate = model.gate ?? model.v6Stream?.gate;
    const shift10ms = model.shift10ms ?? model.v6Stream?.shift10ms;
    if (streamManifest.schema !== 3) {
      throw new Error(`Unsupported model manifest schema ${String(streamManifest.schema)}: Tilawa v6 requires schema 3`);
    }
    if (streamManifest.inventory !== index.inventoryId) {
      throw new Error(`Model inventory ${streamManifest.inventory} does not match reference ${index.inventoryId}`);
    }
    if (streamManifest.tokens.length !== streamManifest.vocabSize - 1) {
      throw new Error(`Model token length ${streamManifest.tokens.length} does not match vocabSize - 1 (${streamManifest.vocabSize - 1})`);
    }
    const expectedTokens = [...index.tokens].join("");
    if (streamManifest.tokens !== expectedTokens) {
      throw new Error(`Model token ordering does not match reference ${index.inventoryId}`);
    }
    if (verifier) {
      if (verifier.manifest.inventory !== index.inventoryId || verifier.manifest.vocabSize !== streamManifest.vocabSize) {
        throw new Error(`Verifier inventory ${verifier.manifest.inventory}/${verifier.manifest.vocabSize} does not match stream ${streamManifest.inventory}/${streamManifest.vocabSize}`);
      }
      if (verifier.manifest.tokens !== expectedTokens) {
        throw new Error(`Verifier token ordering does not match reference ${index.inventoryId}`);
      }
    }
    if (options.requireVerifier) {
      if (!verifier)
        throw new Error("Tilawa v6 requires a loaded acoustic verifier");
      if (!gate)
        throw new Error("Tilawa v6 requires a calibrated confirmation gate");
    }
    const caps = {
      type: "capabilities",
      v: EVENT_SCHEMA_VERSION,
      modelVersion: streamManifest.id,
      referenceVersion: index.version,
      ...capabilities(model.supported)
    };
    function declare(p) {
      const legacy = "surah" in p;
      const { from, to: to2 } = legacy ? {
        from: { surah: p.surah, ayah: p.fromAyah },
        to: { surah: p.surah, ayah: p.toAyah }
      } : p;
      if (!from || !to2)
        throw new RangeError("A memorization range needs both ayah endpoints");
      const words = (ayah) => index.words.filter((w) => w.surah === ayah.surah && w.ayah === ayah.ayah && w.end > w.start);
      const first = words(from)[0];
      const last = words(to2).at(-1);
      if (!first || !last || to2.surah < from.surah || to2.surah === from.surah && to2.ayah < from.ayah) {
        const label = legacy ? `${p.surah}:${p.fromAyah}-${p.toAyah}` : `${from.surah}:${from.ayah}-${to2.surah}:${to2.ayah}`;
        throw new RangeError(`No passage ${label}`);
      }
      const ref = (w) => ({ surah: w.surah, ayah: w.ayah, word: w.word });
      return { from: ref(first), to: ref(last) };
    }
    function start(mode, passage, policy = {}) {
      return createV6Session({
        index,
        phrases,
        model,
        streamManifest,
        verifier,
        gate,
        shift10ms,
        mode,
        passage,
        policy,
        capabilities: caps,
        recordEvidence: options.recordEvidence
      });
    }
    return {
      startMemorization(passage, policy) {
        return start("memorization", declare(passage), policy);
      },
      startFreeRecitation(policy) {
        return start("free", null, policy);
      }
    };
  }

  // node_modules/@tilawa/core/dist/runtime/registry.js
  function withBase(r, base2) {
    const root = base2.endsWith("/") ? base2 : `${base2}/`;
    const resolve = (u) => /^[a-z]+:/.test(u) ? u : root + u;
    return {
      ...r,
      tiers: r.tiers.map((t) => ({ ...t, base: resolve(t.base) })),
      verifier: { ...r.verifier, base: resolve(r.verifier.base) }
    };
  }

  // node_modules/@tilawa/core/dist/runtime/web.js
  function cacheStorage(name = "tilawa-models-v6") {
    const url = (k) => `https://tilawa.models/${k}`;
    return {
      async get(k) {
        const r = await (await caches.open(name)).match(url(k));
        return r ? new Uint8Array(await r.arrayBuffer()) : null;
      },
      async put(k, b) {
        await (await caches.open(name)).put(url(k), new Response(b, { headers: { "content-length": String(b.length) } }));
      },
      async delete(k) {
        await (await caches.open(name)).delete(url(k));
      },
      async keys() {
        return (await (await caches.open(name)).keys()).map((r) => new URL(r.url).pathname.slice(1));
      }
    };
  }
  async function loadWebModel(o) {
    const storage = o.storage ?? cacheStorage();
    const { tier, bytes, fromCache } = await fetchModel({
      tier: o.tier ?? "lite",
      registry: o.registry,
      storage,
      allowOverBudget: o.allowOverBudget,
      onProgress: o.onProgress
    });
    const { verifier: vSpec, bytes: vBytes } = await fetchV6Verifier({
      verifier: o.registry.verifier,
      storage
    });
    if (o.wasmPaths)
      Y.wasm.wasmPaths = o.wasmPaths;
    Y.wasm.numThreads = globalThis.crossOriginIsolated ? o.threads ?? 1 : 1;
    const providers = o.providers ?? ["wasm"];
    const errors = [];
    for (const p of providers) {
      if (p === "webgpu" && !("gpu" in navigator)) {
        errors.push("webgpu: navigator.gpu missing");
        continue;
      }
      try {
        const backend = await ortBackend(ort_wasm_bundle_min_exports, bytes, `onnxruntime-web/${p}`, { executionProviders: [p] });
        await warmupV6Stream(backend, tier.manifest);
        const vBackend = await ortBackend(ort_wasm_bundle_min_exports, vBytes, `onnxruntime-web/${p}`, { executionProviders: [p] });
        const releaseStream = backend.release.bind(backend);
        backend.release = async () => {
          await vBackend.release();
          await releaseStream();
        };
        return {
          manifest: tier.manifest,
          backend,
          supported: tier.supported,
          verifier: createV6Verifier(vSpec.manifest, vBackend),
          gate: o.registry.gate,
          shift10ms: tier.manifest.shift10ms,
          fromCache,
          fallbacks: errors
        };
      } catch (e) {
        errors.push(`${p}: ${e.message}`);
      }
    }
    throw new Error(`No onnxruntime-web provider could run the model (${errors.join("; ")})`);
  }
  async function warmupV6Stream(backend, m) {
    const feeds = {
      [m.inputNames[0]]: { type: "float32", data: new Float32Array(m.inputWindow10ms * 80), dims: [1, m.inputWindow10ms, 80] }
    };
    for (let i = 0; i < m.stateShapes.length; i++) {
      const shape = m.stateShapes[i];
      const dtype = m.stateDtypes[i];
      const n = shape.reduce((a, b) => a * b, 1);
      feeds[m.inputNames[i + 1]] = dtype === "int64" ? { type: "int64", data: new BigInt64Array(n), dims: shape } : { type: "float32", data: new Float32Array(n), dims: shape };
    }
    await backend.run(feeds);
  }

  // node_modules/@tilawa/core/dist/models-v6.json
  var models_v6_default = {
    schema: 2,
    tiers: [
      {
        tier: "lite",
        id: "tilawa-v6-lite-int8",
        version: "2",
        base: "models/tilawa-v6-lite-int8/2/",
        bytes: 25730001,
        sha256: "fa3afec750979740f4477cee9837f9fbe07290eea239e11743baddb06f19d8a0",
        supported: [
          "wrong_word",
          "omitted_word",
          "added_word",
          "skipped_passage",
          "short_vowel",
          "long_vowel",
          "vowel_length",
          "consonant_h_ha",
          "consonant_ain_hamza",
          "consonant_sad_sin",
          "consonant_dad_dal",
          "consonant_ta_ta",
          "consonant_qaf_kaf",
          "consonant_dhal_zay",
          "consonant_tha_sin",
          "consonant_zha_dhal",
          "consonant_kha_ha",
          "consonant_shin_sin",
          "consonant_other",
          "missing_shadda",
          "madd_natural",
          "tafkheem",
          "ghunna",
          "qalqalah"
        ],
        manifest: {
          schema: 3,
          id: "tilawa-v6-lite-int8",
          file: "model.onnx",
          sha256: "fa3afec750979740f4477cee9837f9fbe07290eea239e11743baddb06f19d8a0",
          bytes: 25730001,
          checkpointFile: "latest.pt",
          checkpointSha256: "54e0ebf87fda55a7ffc25f100046706beebf7aae1ef9b214e5a5ec1be1280edc",
          inventory: "tilawa-hafs-v6-45",
          vocabSize: 45,
          tokens: "\u0621\u0647\u0639\u062D\u063A\u062E\u0642\u0643\u062C\u0634\u064A\u0636\u0644\u026B\u0631\u0280\u0646\u0645\u062A\u062F\u0637\u0633\u0632\u0635\u062B\u0630\u0638\u0641\u0628\u0648\u014B\u0271aiu\u0101\u012B\u016B\xA7QTBJD",
          sampleRate: 16e3,
          frameMs: 40,
          auxFrameMs: 20,
          chunkFrames20ms: 16,
          leftContextFrames20ms: 128,
          rightContextFrames20ms: 0,
          inputWindow10ms: 45,
          stride10ms: 32,
          shift10ms: -8,
          inputNames: [
            "fbank",
            "state_in_0",
            "state_in_1",
            "state_in_2",
            "state_in_3",
            "state_in_4",
            "state_in_5",
            "state_in_6",
            "state_in_7",
            "state_in_8",
            "state_in_9",
            "state_in_10",
            "state_in_11",
            "state_in_12",
            "state_in_13",
            "state_in_14",
            "state_in_15",
            "state_in_16",
            "state_in_17",
            "state_in_18",
            "state_in_19",
            "state_in_20",
            "state_in_21",
            "state_in_22",
            "state_in_23",
            "state_in_24",
            "state_in_25",
            "state_in_26",
            "state_in_27",
            "state_in_28",
            "state_in_29",
            "state_in_30",
            "state_in_31",
            "state_in_32",
            "state_in_33",
            "state_in_34",
            "state_in_35",
            "state_in_36",
            "state_in_37",
            "state_in_38",
            "state_in_39",
            "state_in_40",
            "state_in_41",
            "state_in_42",
            "state_in_43",
            "state_in_44",
            "state_in_45",
            "state_in_46",
            "state_in_47",
            "state_in_48",
            "state_in_49",
            "state_in_50",
            "state_in_51",
            "state_in_52",
            "state_in_53",
            "state_in_54",
            "state_in_55",
            "state_in_56",
            "state_in_57",
            "state_in_58",
            "state_in_59",
            "state_in_60",
            "state_in_61",
            "state_in_62",
            "state_in_63",
            "state_in_64",
            "state_in_65",
            "state_in_66",
            "state_in_67",
            "state_in_68",
            "state_in_69",
            "state_in_70",
            "state_in_71",
            "state_in_72",
            "state_in_73",
            "state_in_74",
            "state_in_75",
            "state_in_76",
            "state_in_77",
            "state_in_78",
            "state_in_79"
          ],
          outputNames: [
            "stream_phonemes",
            "vad_probs",
            "prosody_holds",
            "signal_quality",
            "state_out_0",
            "state_out_1",
            "state_out_2",
            "state_out_3",
            "state_out_4",
            "state_out_5",
            "state_out_6",
            "state_out_7",
            "state_out_8",
            "state_out_9",
            "state_out_10",
            "state_out_11",
            "state_out_12",
            "state_out_13",
            "state_out_14",
            "state_out_15",
            "state_out_16",
            "state_out_17",
            "state_out_18",
            "state_out_19",
            "state_out_20",
            "state_out_21",
            "state_out_22",
            "state_out_23",
            "state_out_24",
            "state_out_25",
            "state_out_26",
            "state_out_27",
            "state_out_28",
            "state_out_29",
            "state_out_30",
            "state_out_31",
            "state_out_32",
            "state_out_33",
            "state_out_34",
            "state_out_35",
            "state_out_36",
            "state_out_37",
            "state_out_38",
            "state_out_39",
            "state_out_40",
            "state_out_41",
            "state_out_42",
            "state_out_43",
            "state_out_44",
            "state_out_45",
            "state_out_46",
            "state_out_47",
            "state_out_48",
            "state_out_49",
            "state_out_50",
            "state_out_51",
            "state_out_52",
            "state_out_53",
            "state_out_54",
            "state_out_55",
            "state_out_56",
            "state_out_57",
            "state_out_58",
            "state_out_59",
            "state_out_60",
            "state_out_61",
            "state_out_62",
            "state_out_63",
            "state_out_64",
            "state_out_65",
            "state_out_66",
            "state_out_67",
            "state_out_68",
            "state_out_69",
            "state_out_70",
            "state_out_71",
            "state_out_72",
            "state_out_73",
            "state_out_74",
            "state_out_75",
            "state_out_76",
            "state_out_77",
            "state_out_78",
            "state_out_79"
          ],
          stateShapes: [
            [
              128,
              1,
              96
            ],
            [
              1,
              1,
              128,
              120
            ],
            [
              128,
              1,
              48
            ],
            [
              128,
              1,
              48
            ],
            [
              1,
              160,
              15
            ],
            [
              1,
              160,
              15
            ],
            [
              128,
              1,
              96
            ],
            [
              1,
              1,
              128,
              120
            ],
            [
              128,
              1,
              48
            ],
            [
              128,
              1,
              48
            ],
            [
              1,
              160,
              15
            ],
            [
              1,
              160,
              15
            ],
            [
              64,
              1,
              96
            ],
            [
              1,
              1,
              64,
              144
            ],
            [
              64,
              1,
              48
            ],
            [
              64,
              1,
              48
            ],
            [
              1,
              192,
              15
            ],
            [
              1,
              192,
              15
            ],
            [
              64,
              1,
              96
            ],
            [
              1,
              1,
              64,
              144
            ],
            [
              64,
              1,
              48
            ],
            [
              64,
              1,
              48
            ],
            [
              1,
              192,
              15
            ],
            [
              1,
              192,
              15
            ],
            [
              32,
              1,
              96
            ],
            [
              1,
              1,
              32,
              192
            ],
            [
              32,
              1,
              48
            ],
            [
              32,
              1,
              48
            ],
            [
              1,
              256,
              7
            ],
            [
              1,
              256,
              7
            ],
            [
              32,
              1,
              96
            ],
            [
              1,
              1,
              32,
              192
            ],
            [
              32,
              1,
              48
            ],
            [
              32,
              1,
              48
            ],
            [
              1,
              256,
              7
            ],
            [
              1,
              256,
              7
            ],
            [
              16,
              1,
              192
            ],
            [
              1,
              1,
              16,
              240
            ],
            [
              16,
              1,
              96
            ],
            [
              16,
              1,
              96
            ],
            [
              1,
              320,
              7
            ],
            [
              1,
              320,
              7
            ],
            [
              16,
              1,
              192
            ],
            [
              1,
              1,
              16,
              240
            ],
            [
              16,
              1,
              96
            ],
            [
              16,
              1,
              96
            ],
            [
              1,
              320,
              7
            ],
            [
              1,
              320,
              7
            ],
            [
              16,
              1,
              192
            ],
            [
              1,
              1,
              16,
              240
            ],
            [
              16,
              1,
              96
            ],
            [
              16,
              1,
              96
            ],
            [
              1,
              320,
              7
            ],
            [
              1,
              320,
              7
            ],
            [
              32,
              1,
              96
            ],
            [
              1,
              1,
              32,
              192
            ],
            [
              32,
              1,
              48
            ],
            [
              32,
              1,
              48
            ],
            [
              1,
              256,
              7
            ],
            [
              1,
              256,
              7
            ],
            [
              32,
              1,
              96
            ],
            [
              1,
              1,
              32,
              192
            ],
            [
              32,
              1,
              48
            ],
            [
              32,
              1,
              48
            ],
            [
              1,
              256,
              7
            ],
            [
              1,
              256,
              7
            ],
            [
              64,
              1,
              96
            ],
            [
              1,
              1,
              64,
              144
            ],
            [
              64,
              1,
              48
            ],
            [
              64,
              1,
              48
            ],
            [
              1,
              192,
              15
            ],
            [
              1,
              192,
              15
            ],
            [
              64,
              1,
              96
            ],
            [
              1,
              1,
              64,
              144
            ],
            [
              64,
              1,
              48
            ],
            [
              64,
              1,
              48
            ],
            [
              1,
              192,
              15
            ],
            [
              1,
              192,
              15
            ],
            [
              1,
              128,
              3,
              19
            ],
            [
              1
            ]
          ],
          stateDtypes: [
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "float32",
            "int64"
          ],
          heads: {
            stream_phonemes: [
              "B",
              8,
              45
            ],
            vad_probs: [
              "B",
              16,
              3
            ],
            prosody_holds: [
              "B",
              16,
              3
            ],
            signal_quality: [
              "B",
              8,
              2
            ]
          },
          trainingManifestSha256: "a592cf0af403ca8d4e6fe3ba2c8a30cc9fe1e69cedd63e931f7850f5a039bb01",
          augNoiseSha256: "edf6f6f1e9a81df08d854f3a41dbfb38885ccc7ed868eb3dc5acc8534fcb02f9",
          augRirSha256: "5d935410f0bfe95ff782ebbf6ed2e506b35a0cd8450b22bb166098610344a2b7",
          trainingSources: [
            {
              id: "MBZUAI/ArVoice",
              license: "cc-by-4.0",
              manifestSha256: "98ade23b24851329f0a528dac4edc0f453f71121"
            },
            {
              id: "Salama1429/tarteel-ai-everyayah-Quran",
              license: "cc-by-4.0",
              manifestSha256: "f52cc1f0daadb3b69ac1aea519717f4a449b13cd"
            },
            {
              id: "fawazahmed0/quran-audio",
              license: "cc0-1.0",
              manifestSha256: "9d5921942a8358b46ebfe7a32f95522fa96b50c1"
            },
            {
              id: "obadx/muaalem-annotated-v3",
              license: "mit",
              manifestSha256: "8e3fe50ec5efcc4beab054acdbd0178bc690c246"
            },
            {
              id: "rabah2026/Quran-Ayah-Corpus",
              license: "apache-2.0",
              manifestSha256: "80cad1ab411c2e54ba3411553c8bb7fab5f47042"
            },
            {
              id: "tarteel-ai/tlog",
              license: "cc-by-4.0",
              manifestSha256: "9fe4f7e6d1b372c2c11157d6d2f0f91ca344eb51"
            },
            {
              id: "zaibihassan/Quranic-Recitation-Data",
              license: "apache-2.0",
              manifestSha256: "38cd909ac076"
            },
            {
              id: "field-dev-v2",
              license: "consented",
              manifestSha256: "field-dev-v2-2026-11-24"
            },
            {
              id: "help/v1",
              license: "consented",
              manifestSha256: "help-v1-2026-09-30"
            }
          ]
        }
      }
    ],
    verifier: {
      id: "tilawa-v6-verifier-int8",
      version: "2",
      base: "models/tilawa-v6-verifier-int8/2/",
      file: "verifier.onnx",
      bytes: 13692713,
      sha256: "292b3eb01361e3d6c43b4ab07f68770026708e74abd0f9b0a91fc95057299a2a",
      manifest: {
        schema: "tilawa.v6.verifier/1",
        id: "tilawa-v6-verifier-int8",
        inventory: "tilawa-hafs-v6-45",
        vocabSize: 45,
        tokens: "\u0621\u0647\u0639\u062D\u063A\u062E\u0642\u0643\u062C\u0634\u064A\u0636\u0644\u026B\u0631\u0280\u0646\u0645\u062A\u062F\u0637\u0633\u0632\u0635\u062B\u0630\u0638\u0641\u0628\u0648\u014B\u0271aiu\u0101\u012B\u016B\xA7QTBJD",
        frameMs: 20,
        inDim: 83,
        streamShift10ms: 0
      }
    },
    gate: {
      schema: "tilawa.v6.gate/1",
      calibrationSplit: "practice_dual_domain_channel_invariant_5fold_cv_1703.5min",
      classes: {
        skipped_passage: {
          bias: -9.92574,
          wVerifierLlr: 0.04371,
          wStreamLlr: 0.6,
          wHoldDurationDeficit: 2.57153,
          wHoldAbsence: 0,
          wVadRecitation: 0,
          wVadNonSpeech: 0,
          wSignalQuality: 0,
          wVerifierEditRatio: 3.19684,
          wDeclaredBonus: 0,
          wErrorHypEditRatio: 0,
          wFlankFitRatio: 0,
          wLlrPerPhoneme: 0.50217,
          confirmThreshold: 0.2324,
          uncertainThreshold: 0.12782,
          minSignalQuality: 0.25,
          maxVerifierLlr: 60
        },
        wrong_word: {
          bias: -6.49171,
          wVerifierLlr: 0.03404,
          wStreamLlr: 0.77275,
          wHoldDurationDeficit: 0,
          wHoldAbsence: 0,
          wVadRecitation: 0,
          wVadNonSpeech: 0,
          wSignalQuality: 0,
          wVerifierEditRatio: 0,
          wDeclaredBonus: 0,
          wErrorHypEditRatio: -0.86905,
          wFlankFitRatio: 0.55161,
          wLlrPerPhoneme: 0.16317,
          confirmThreshold: 0.51833,
          uncertainThreshold: 0.28508,
          minSignalQuality: 0.25,
          maxVerifierLlr: 60
        },
        omitted_word: {
          bias: -7.04964,
          wVerifierLlr: 0.01143,
          wStreamLlr: 0.67683,
          wHoldDurationDeficit: 0,
          wHoldAbsence: 0,
          wVadRecitation: 0,
          wVadNonSpeech: 0,
          wSignalQuality: 0,
          wVerifierEditRatio: 3.58618,
          wDeclaredBonus: 0,
          wErrorHypEditRatio: -3.40884,
          wFlankFitRatio: 3e-5,
          wLlrPerPhoneme: 0.39032,
          confirmThreshold: 0.2112,
          uncertainThreshold: 0.11616,
          minSignalQuality: 0.25,
          maxVerifierLlr: 60
        },
        added_word: {
          bias: -2.96169,
          wVerifierLlr: 0.08632,
          wStreamLlr: 0.30602,
          wHoldDurationDeficit: 0,
          wHoldAbsence: 0,
          wVadRecitation: 0,
          wVadNonSpeech: 0,
          wSignalQuality: 0,
          wVerifierEditRatio: 23e-5,
          wDeclaredBonus: 0,
          confirmThreshold: 0.39412,
          uncertainThreshold: 0.25,
          minSignalQuality: 0.25
        },
        short_vowel: {
          bias: -1.64498,
          wVerifierLlr: 0.02384,
          wStreamLlr: 0.13311,
          wHoldDurationDeficit: 0,
          wHoldAbsence: 0,
          wVadRecitation: 0.05865,
          wVadNonSpeech: -44e-5,
          wSignalQuality: 0,
          wVerifierEditRatio: 0,
          wDeclaredBonus: 5e-5,
          confirmThreshold: 0.32835,
          uncertainThreshold: 0.25,
          minSignalQuality: 0.3
        },
        makharij: {
          bias: -4.5,
          wVerifierLlr: 0.55,
          wStreamLlr: 0.08,
          wHoldDurationDeficit: 0,
          wHoldAbsence: 0,
          wVadRecitation: 0.4,
          wVadNonSpeech: -2.5,
          wSignalQuality: 1.5,
          wVerifierEditRatio: 1.2,
          wDeclaredBonus: 0.25,
          confirmThreshold: 0.98411,
          uncertainThreshold: 0.54126,
          minSignalQuality: 0.3
        },
        madd_natural: {
          bias: -2.50182,
          wVerifierLlr: 0.42891,
          wStreamLlr: 0.04468,
          wHoldDurationDeficit: 1.31879,
          wHoldAbsence: 1.66513,
          wVadRecitation: 0.16895,
          wVadNonSpeech: -64e-5,
          wSignalQuality: 572e-5,
          wVerifierEditRatio: 1.25663,
          wDeclaredBonus: 0.10148,
          confirmThreshold: 0.76733,
          uncertainThreshold: 0.42203,
          minSignalQuality: 0.3
        },
        long_vowel: {
          bias: -0.90227,
          wVerifierLlr: 0.05765,
          wStreamLlr: 0.26213,
          wHoldDurationDeficit: 0,
          wHoldAbsence: 0,
          wVadRecitation: 0,
          wVadNonSpeech: -3e-5,
          wSignalQuality: 0.13764,
          wVerifierEditRatio: -0.1436,
          wDeclaredBonus: 0,
          confirmThreshold: 0.84604,
          uncertainThreshold: 0.46532,
          minSignalQuality: 0.3
        },
        shadda: {
          bias: -3.8,
          wVerifierLlr: 0.15,
          wStreamLlr: 0.05,
          wHoldDurationDeficit: 2.6,
          wHoldAbsence: 3.2,
          wVadRecitation: 0.3,
          wVadNonSpeech: -2.5,
          wSignalQuality: 1.4,
          wVerifierEditRatio: 0,
          wDeclaredBonus: 0.2,
          confirmThreshold: 0.86606,
          uncertainThreshold: 0.47633,
          minSignalQuality: 0.32
        },
        ghunna: {
          bias: -3.8,
          wVerifierLlr: 0.15,
          wStreamLlr: 0.05,
          wHoldDurationDeficit: 2.6,
          wHoldAbsence: 3.2,
          wVadRecitation: 0.3,
          wVadNonSpeech: -2.5,
          wSignalQuality: 1.4,
          wVerifierEditRatio: 0,
          wDeclaredBonus: 0.2,
          confirmThreshold: 0.95753,
          uncertainThreshold: 0.52664,
          minSignalQuality: 0.32
        },
        tafkheem: {
          bias: -4.1,
          wVerifierLlr: 0.55,
          wStreamLlr: 0.08,
          wHoldDurationDeficit: 0,
          wHoldAbsence: 0,
          wVadRecitation: 0.4,
          wVadNonSpeech: -2.5,
          wSignalQuality: 1.5,
          wVerifierEditRatio: 1.2,
          wDeclaredBonus: 0.25,
          confirmThreshold: 0.78,
          uncertainThreshold: 0.429,
          minSignalQuality: 0.3
        },
        qalqalah: {
          bias: -4.1,
          wVerifierLlr: 0.55,
          wStreamLlr: 0.08,
          wHoldDurationDeficit: 0,
          wHoldAbsence: 0,
          wVadRecitation: 0.4,
          wVadNonSpeech: -2.5,
          wSignalQuality: 1.5,
          wVerifierEditRatio: 1.2,
          wDeclaredBonus: 0.25,
          confirmThreshold: 0.78,
          uncertainThreshold: 0.429,
          minSignalQuality: 0.3
        }
      }
    }
  };

  // node_modules/@tilawa/core/dist/registry.js
  var MODEL_REGISTRY = models_v6_default;

  // node_modules/@tilawa/core/dist/errors.js
  var SessionEndedError = class extends Error {
    name = "SessionEndedError";
    constructor(message = "The session has ended") {
      super(message);
    }
  };
  var TilawaLoadError = class extends Error {
    stage;
    cause;
    name = "TilawaLoadError";
    constructor(stage, cause) {
      super(`Could not load the ${stage}: ${cause instanceof Error ? cause.message : String(cause)}`, { cause });
      this.stage = stage;
      this.cause = cause;
    }
  };
  var MicrophoneError = class extends Error {
    reason;
    name = "MicrophoneError";
    constructor(reason, message, options) {
      super(message, options);
      this.reason = reason;
    }
  };
  function abortError(signal) {
    if (signal?.reason instanceof Error)
      return signal.reason;
    if (typeof DOMException === "function")
      return new DOMException("The operation was aborted", "AbortError");
    return Object.assign(new Error("The operation was aborted"), { name: "AbortError" });
  }
  var isAbortError = (e) => e instanceof Error && e.name === "AbortError";

  // node_modules/@tilawa/core/dist/engine/phrases-v1.json
  var phrases_v1_default = {
    version: "phrases-v1",
    profile: {
      rewaya: "hafs",
      madd_monfasel_len: 4,
      madd_mottasel_len: 4,
      madd_mottasel_waqf: 4,
      madd_aared_len: 2
    },
    phrases: [
      {
        name: "istiadha",
        text: "\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0671\u0644\u0644\u0651\u064E\u0647\u0650 \u0645\u0650\u0646\u064E \u0671\u0644\u0634\u0651\u064E\u064A\u0652\u0637\u064E\u0640\u0670\u0646\u0650 \u0671\u0644\u0631\u0651\u064E\u062C\u0650\u064A\u0645\u0650",
        p: "\u0621\u064E\u0639\u064F\u06E5\u06E5\u0630\u064F\u0628\u0650\u0644\u0644\u064E\u0627\u0627\u0647\u0650\u0645\u0650\u0646\u064E\u0634\u0634\u064E\u064A\u0637\u064E\u0627\u0627\u0646\u0650\u0631\u0631\u064E\u062C\u0650\u06E6\u06E6\u0645"
      },
      {
        name: "takbir",
        text: "\u0671\u0644\u0644\u0651\u064E\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F",
        p: "\u0621\u064E\u0644\u0644\u064E\u0627\u0627\u0647\u064F\u0621\u064E\u0643\u0628\u064E\u0631"
      },
      {
        name: "tasmi",
        text: "\u0633\u064E\u0645\u0650\u0639\u064E \u0671\u0644\u0644\u0651\u064E\u0647\u064F \u0644\u0650\u0645\u064E\u0646\u0652 \u062D\u064E\u0645\u0650\u062F\u064E\u0647\u064F\u06E5",
        p: "\u0633\u064E\u0645\u0650\u0639\u064E\u0644\u0644\u064E\u0627\u0627\u0647\u064F\u0644\u0650\u0645\u064E\u0646\u062D\u064E\u0645\u0650\u062F\u064E\u0647"
      },
      {
        name: "tahmid",
        text: "\u0631\u064E\u0628\u0651\u064E\u0646\u064E\u0627 \u0648\u064E\u0644\u064E\u0643\u064E \u0671\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F",
        p: "\u0631\u064E\u0628\u0628\u064E\u0646\u064E\u0627\u0627\u0648\u064E\u0644\u064E\u0643\u064E\u0644\u062D\u064E\u0645\u062F\u0687"
      },
      {
        name: "ruku",
        text: "\u0633\u064F\u0628\u0652\u062D\u064E\u0640\u0670\u0646\u064E \u0631\u064E\u0628\u0651\u0650\u0649\u064E \u0671\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u0650",
        p: "\u0633\u064F\u0628\u0687\u062D\u064E\u0627\u0627\u0646\u064E\u0631\u064E\u0628\u0628\u0650\u064A\u064E\u0644\u0639\u064E\u0638\u0650\u06E6\u06E6\u0645"
      },
      {
        name: "sujud",
        text: "\u0633\u064F\u0628\u0652\u062D\u064E\u0640\u0670\u0646\u064E \u0631\u064E\u0628\u0651\u0650\u0649\u064E \u0671\u0644\u0652\u0623\u064E\u0639\u0652\u0644\u064E\u0649\u0670",
        p: "\u0633\u064F\u0628\u0687\u062D\u064E\u0627\u0627\u0646\u064E\u0631\u064E\u0628\u0628\u0650\u064A\u064E\u0644\u0621\u064E\u0639\u0644\u064E\u0627\u0627"
      },
      {
        name: "taslim",
        text: "\u0671\u0644\u0633\u0651\u064E\u0644\u064E\u0640\u0670\u0645\u064F \u0639\u064E\u0644\u064E\u064A\u0652\u0643\u064F\u0645\u0652 \u0648\u064E\u0631\u064E\u062D\u0652\u0645\u064E\u0629\u064F \u0671\u0644\u0644\u0651\u064E\u0647\u0650",
        p: "\u0621\u064E\u0633\u0633\u064E\u0644\u064E\u0627\u0627\u0645\u064F\u0639\u064E\u0644\u064E\u064A\u0643\u064F\u0645\u0648\u064E\u0631\u064E\u062D\u0645\u064E\u062A\u064F\u0644\u0644\u064E\u0627\u0627\u0647"
      },
      {
        name: "amin",
        text: "\u0621\u064E\u0627\u0645\u0650\u064A\u0646\u064E",
        p: "\u0621\u064E\u0627\u0627\u0645\u0650\u06E6\u06E6\u0646"
      }
    ]
  };

  // node_modules/@tilawa/core/dist/defaults.js
  var REFERENCES = Object.freeze({
    "tilawa-hafs-v6-45": Object.freeze({
      version: "ref-v6-45",
      path: "reference/ref-v6-45.json",
      bytes: 2274422,
      sha256: "09d628ac59dde4dd5f2c6cb159a3019f1ac95761c012d2eea347991aadc8ee08"
    })
  });
  var REFERENCE = REFERENCES["tilawa-hafs-v6-45"];
  var DEFAULTS = Object.freeze({
    /** Models at `models/<id>/<version>/...`, reference at `reference/ref-v6-45.json`, ORT wasm at `runtime/ort/<ortVersion>/`. */
    assetBase: "https://tilawa.dev/v6/",
    tier: "lite",
    /** Cache API cache (web) holding model, verifier and reference bytes. */
    cacheName: "tilawa-models-v6",
    /** `listen()` gates audio with the VAD only when asked. */
    vad: false,
    policy: Object.freeze({
      countSelfCorrections: false,
      confirm: Object.freeze({ after: "delay", ms: 2500 }),
      minConfidence: 0.6
    })
  });

  // node_modules/@tilawa/core/dist/util.js
  function uuid() {
    const c = globalThis.crypto;
    if (typeof c?.randomUUID === "function") {
      try {
        return c.randomUUID();
      } catch {
      }
    }
    const b = new Uint8Array(16);
    if (typeof c?.getRandomValues === "function")
      c.getRandomValues(b);
    else
      for (let i = 0; i < 16; i++)
        b[i] = Math.floor(Math.random() * 256);
    b[6] = b[6] & 15 | 64;
    b[8] = b[8] & 63 | 128;
    const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  }
  async function sha256Hex(bytes) {
    const subtle = globalThis.crypto?.subtle;
    if (!subtle)
      return null;
    const d = new Uint8Array(await subtle.digest("SHA-256", bytes));
    return Array.from(d, (x) => x.toString(16).padStart(2, "0")).join("");
  }

  // node_modules/@tilawa/core/dist/version.js
  var SDK_VERSION = "3.1.0";

  // node_modules/@tilawa/core/dist/session.js
  var internals = /* @__PURE__ */ new WeakMap();
  function resolvePolicy(p = {}, frameMs) {
    return {
      countSelfCorrections: p.countSelfCorrections ?? DEFAULTS.policy.countSelfCorrections,
      confirm: p.confirm ? { ...p.confirm } : { ...DEFAULTS.policy.confirm },
      minConfidence: p.minConfidence ?? DEFAULTS.policy.minConfidence,
      evidenceMs: p.evidenceMs ?? frameMs
    };
  }
  function createAudioQueue() {
    const audioJobs = [];
    let drainingAudio = false;
    return (work) => new Promise((resolve, reject) => {
      audioJobs.push(async () => {
        try {
          resolve(await work());
        } catch (e) {
          reject(e);
        }
      });
      if (drainingAudio)
        return;
      drainingAudio = true;
      void (async () => {
        while (audioJobs.length)
          await audioJobs.shift()();
        drainingAudio = false;
      })();
    });
  }
  function createQueuedEngine(options, runAudio2) {
    const inner = createEngine(options);
    const { model } = options;
    const info = options.info ?? {};
    const backend = info.backend ?? model.backend.name;
    const modelSha256 = info.modelSha256 ?? model.manifest.sha256;
    let caps = null;
    const capsOf = (s) => caps ??= {
      ...s.capabilities,
      sdkVersion: SDK_VERSION,
      ...info.modelRelease && { modelRelease: info.modelRelease },
      ...modelSha256 && { modelSha256 },
      ...info.tier && { tier: info.tier },
      ...backend && { backend }
    };
    const frameMs = model.manifest.frameMs;
    const rate = model.manifest.sampleRate;
    const engine = {
      get capabilities() {
        return caps ?? capsOf(inner.startFreeRecitation());
      },
      startMemorization(passage, policy) {
        const s = inner.startMemorization(passage, policy);
        const p = s.passage;
        const declared = {
          surah: p.from.surah,
          fromAyah: p.from.ayah,
          ...p.to.surah !== p.from.surah ? { toSurah: p.to.surah } : {},
          toAyah: p.to.ayah,
          from: p.from,
          to: p.to
        };
        return wrap(s, declared, resolvePolicy(policy, frameMs), capsOf(s), rate, runAudio2);
      },
      startFreeRecitation(policy) {
        const s = inner.startFreeRecitation(policy);
        return wrap(s, null, resolvePolicy(policy, frameMs), capsOf(s), rate, runAudio2);
      }
    };
    return engine;
  }
  var raise = (e) => queueMicrotask(() => {
    throw e;
  });
  function wrap(research, passage, policy, capabilities2, rate, runAudio2) {
    let inner = research;
    let state = "active";
    let failed = false;
    let vad = false;
    let startedAt = null;
    let delivered = 0;
    const subscribers = /* @__PURE__ */ new Set();
    const taps = /* @__PURE__ */ new Set();
    const closers = [];
    const jobs = [];
    let running = false;
    let scheduled = false;
    const idlers = [];
    let ending = null;
    let onFail = () => {
    };
    let attached = false;
    research.subscribe((e) => {
      if (!attached)
        return;
      for (const s of [...subscribers]) {
        try {
          s(e);
        } catch (err) {
          raise(err);
        }
      }
    });
    attached = true;
    let resampler = null;
    const tapIn = (samples, sampleRate) => {
      let pcm = samples;
      if (sampleRate !== rate) {
        if (!resampler || resampler.from !== sampleRate)
          resampler = new Resampler(sampleRate, rate);
        pcm = resampler.push(samples);
      }
      deliver(pcm);
    };
    const deliver = (pcm) => {
      const startMs = delivered * 1e3 / rate;
      delivered += pcm.length;
      if (!taps.size || !pcm.length)
        return;
      const copy = Float32Array.from(pcm);
      for (const t of [...taps]) {
        try {
          t(copy, startMs);
        } catch (err) {
          raise(err);
        }
      }
    };
    const close = () => {
      for (const f of closers.splice(0))
        f();
    };
    const pump = () => {
      if (running || scheduled || !jobs.length)
        return;
      scheduled = true;
      void runAudio2(async () => {
        scheduled = false;
        const job = jobs.shift();
        if (!job)
          return;
        running = true;
        try {
          job.resolve(await job.run());
        } catch (e) {
          job.reject(e);
        }
        running = false;
        if (jobs.length)
          pump();
        else
          for (const f of idlers.splice(0))
            f();
      });
    };
    const enqueue = (run) => new Promise((resolve, reject) => {
      jobs.push({ run, resolve, reject });
      pump();
    });
    const ended = (why) => new SessionEndedError(why);
    const session = {
      id: uuid(),
      mode: research.mode,
      passage,
      policy: Object.freeze(policy),
      capabilities: capabilities2,
      get state() {
        return state;
      },
      get startedAt() {
        return startedAt;
      },
      get vad() {
        return vad;
      },
      now: () => delivered * 1e3 / rate,
      subscribe(fn2) {
        if (state === "disposed")
          return () => {
          };
        subscribers.add(fn2);
        fn2(capabilities2);
        return () => void subscribers.delete(fn2);
      },
      onAudio(fn2) {
        if (state === "disposed")
          return () => {
          };
        taps.add(fn2);
        return () => void taps.delete(fn2);
      },
      pushAudio(samples, sampleRate) {
        if (state !== "active")
          return Promise.reject(ended(`pushAudio after the session ${state === "disposed" ? "was disposed" : "ended"}`));
        if (!Number.isFinite(sampleRate) || sampleRate <= 0) {
          return Promise.reject(new RangeError(`sampleRate must be a finite number above 0, got ${sampleRate}`));
        }
        if (startedAt === null && samples.length)
          startedAt = (/* @__PURE__ */ new Date()).toISOString();
        return enqueue(async () => {
          const active = inner;
          if (failed || !active)
            throw ended("The session ended after an earlier inference failure");
          tapIn(samples, sampleRate);
          try {
            return await active.pushAudio(samples, sampleRate);
          } catch (e) {
            failed = true;
            if (state !== "disposed")
              state = "ended";
            onFail(e);
            close();
            throw e;
          }
        });
      },
      end() {
        if (ending)
          return ending;
        if (state === "disposed")
          return Promise.reject(ended("end() after the session was disposed"));
        if (state === "ended")
          return ending = Promise.resolve([]);
        state = "ending";
        ending = enqueue(async () => {
          const active = inner;
          if (failed || !active)
            return [];
          if (resampler)
            deliver(resampler.flush());
          try {
            return await active.end();
          } catch (e) {
            onFail(e);
            throw e;
          }
        });
        ending.then(() => {
          if (state !== "disposed")
            state = "ended";
          close();
        }, () => {
          if (state !== "disposed")
            state = "ended";
          close();
        });
        return ending;
      },
      dispose() {
        if (state === "disposed")
          return;
        state = "disposed";
        subscribers.clear();
        taps.clear();
        for (const job of jobs.splice(0))
          job.reject(ended("The session was disposed"));
        if (!running)
          for (const f of idlers.splice(0))
            f();
        inner = null;
        close();
      },
      pushEvidence(e) {
        if (state !== "active" || !inner)
          throw ended("pushEvidence after the session ended");
        return inner.pushEvidence(e);
      },
      endEvidence() {
        if (state !== "active" || !inner)
          throw ended("endEvidence after the session ended");
        const events = inner.endEvidence();
        state = "ended";
        ending = Promise.resolve(events);
        close();
        return events;
      },
      idle: () => running || jobs.length ? new Promise((r) => void idlers.push(r)) : Promise.resolve(),
      onEnded(fn2) {
        if (state === "ended" || state === "disposed") {
          fn2();
          return () => {
          };
        }
        let on2 = true;
        closers.push(() => on2 && fn2());
        return () => void (on2 = false);
      },
      mistakes: () => inner?.mistakes() ?? [],
      evidence: () => inner?.evidence() ?? []
    };
    internals.set(session, {
      setVad: (on2) => void (vad = on2),
      onClose: (fn2) => state === "ended" || state === "disposed" ? fn2() : void closers.push(fn2),
      onFail: (fn2) => void (onFail = fn2)
    });
    return session;
  }

  // node_modules/@tilawa/core/dist/telemetry.js
  var TELEMETRY_ENDPOINT = "https://tilawa.dev/api/v1/telemetry";
  var ID_KEY = "tilawa.telemetry.installId";
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
  var MAX_EVENTS = 100;
  var OFF = { model: null, send() {
  }, error() {
  }, close() {
  } };
  var memoryId = null;
  var envOf = () => globalThis.process?.env ?? {};
  function createTelemetry(option, defaults) {
    try {
      if (option === false)
        return OFF;
      const env = envOf();
      if (/^(0|false|off|no)$/i.test(env.TILAWA_TELEMETRY ?? ""))
        return OFF;
      const quiet = !!env.CI || !!env.VITEST || env.NODE_ENV === "test";
      const doFetch = option?.fetch ?? (quiet ? void 0 : globalThis.fetch?.bind(globalThis));
      if (typeof doFetch !== "function")
        return OFF;
      const d = defaults();
      return live(doFetch, option?.endpoint ?? TELEMETRY_ENDPOINT, {
        platform: clip(option?.platform || d.platform, 32),
        app: clip(option?.app || d.app, 128) || "unknown",
        store: option?.store ?? d.store
      });
    } catch {
      return OFF;
    }
  }
  function live(doFetch, endpoint, d) {
    let installId = null;
    let queue = [];
    let soon = false;
    const flush = () => {
      if (!queue.length)
        return;
      const events = queue;
      queue = [];
      const model = t.model;
      void (installId ??= readId(d.store)).then((id) => {
        const payload = { installId: id, app: d.app, platform: d.platform, sdkVersion: SDK_VERSION, model, events };
        return doFetch(endpoint, {
          method: "POST",
          headers: { "content-type": "text/plain" },
          body: JSON.stringify(payload),
          keepalive: true,
          signal: globalThis.AbortSignal?.timeout?.(1e4)
        });
      }).catch(() => {
      });
    };
    const doc = globalThis.document;
    const onHide = () => doc?.visibilityState === "hidden" && flush();
    doc?.addEventListener?.("visibilitychange", onHide);
    const t = {
      model: null,
      send(event) {
        try {
          if (queue.length >= MAX_EVENTS)
            queue.shift();
          queue.push(event);
          if (!soon) {
            soon = true;
            void Promise.resolve().then(() => {
              soon = false;
              flush();
            });
          }
        } catch {
        }
      },
      error(e) {
        try {
          t.send({ type: "error", ...describeError(e) });
        } catch {
        }
      },
      close() {
        try {
          doc?.removeEventListener?.("visibilitychange", onHide);
          flush();
        } catch {
        }
      }
    };
    return t;
  }
  async function readId(store) {
    if (!store)
      return memoryId ??= uuid();
    try {
      const kept = await store.get(ID_KEY);
      if (kept && UUID.test(kept))
        return kept;
      const id = uuid();
      await store.set(ID_KEY, id);
      return id;
    } catch {
      return memoryId ??= uuid();
    }
  }
  var clip = (s, n) => s.length > n ? s.slice(0, n) : s;
  var SCRUB = /([A-Za-z][A-Za-z0-9+.-]*):\/\/([^\s/?#'"`()<>]*)([^\s?#'"`()<>]*)(?:\?[^\s#'"`()<>]*)?(?:#[^\s'"`()<>]*)?|(['"`])((?:file:\/\/)?(?:[A-Za-z]:)?[\\/][^'"`\r\n]*)\4|(^|[\s(=,[@])((?:[A-Za-z]:)?(?:[\\/][^\s\\/()'"`<>]+(?: +[^\s\\/()'"`<>]+)*(?=[\\/]))*[\\/][^\s\\/()'"`<>]*)/g;
  function scrubPath(path) {
    const body = path.replace(/^file:\/\/[^/]*/, "").replace(/^[\\/]?[A-Za-z]:/, "");
    const dirs = body.split(/[\\/]+/).filter(Boolean);
    const last = /[\\/]$/.test(body) ? "" : dirs.pop();
    return dirs.length >= 2 || last === "" ? `\u2026/${last}` : "\u2026";
  }
  var scrubPaths = (s) => s.replace(SCRUB, (m, scheme, host, urlPath, quote, quoted, lead, path) => {
    if (quote)
      return quote + scrubPath(quoted) + quote;
    if (path !== void 0)
      return /[^\\/:]/.test(path.replace(/^[A-Za-z]:/, "")) ? lead + scrubPath(path) : m;
    if (scheme.toLowerCase() === "file")
      return scrubPath(m);
    const segs = urlPath.split("/").filter(Boolean);
    const last = segs.pop();
    return `${scheme}://${host.replace(/^.*@/, "")}${last === void 0 ? "" : segs.length ? `/\u2026/${last}` : `/${last}`}`;
  });
  function describeError(e) {
    const err = e instanceof Error ? e : null;
    const detail = e?.stage ?? e?.reason;
    const name = err?.name || typeof e;
    const code = clip(typeof detail === "string" ? `${name}:${detail}` : name, 100);
    const message = clip(scrubPaths(err ? err.message : String(e)), 500);
    const source = err?.cause instanceof Error ? err.cause : err;
    const lines = source?.stack?.split("\n").filter((l) => /^\s*at |@/.test(l)).slice(0, 10).map((l) => l.trim());
    const stack = lines?.length ? clip(scrubPaths(lines.join("\n")), 2e3) : void 0;
    return stack ? { code, message, stack } : { code, message };
  }

  // node_modules/@tilawa/core/dist/tilawa.js
  var BUNDLED_PHRASES = phrases_v1_default;
  var passThrough = (e) => isAbortError(e) || e instanceof ModelIntegrityError || e instanceof ModelBudgetError || e instanceof TilawaLoadError;
  var asLoadError = (stage, e) => passThrough(e) ? e : new TilawaLoadError(stage, e);
  function infoFor(model, registry, fallbacks = []) {
    const t = [registry, MODEL_REGISTRY].flatMap((r) => r.tiers).find((x) => x.id === model.manifest.id && x.sha256 === model.manifest.sha256);
    const vSpec = [registry.verifier, MODEL_REGISTRY.verifier].find((x) => model.verifier && x.id === model.verifier.manifest.id);
    return {
      id: model.manifest.id,
      version: t?.version ?? null,
      sha256: model.manifest.sha256 ?? null,
      tier: t?.tier ?? null,
      backend: model.backend.name,
      fallbacks,
      ...model.verifier ? {
        verifier: {
          id: model.verifier.manifest.id,
          version: vSpec?.version ?? null,
          sha256: vSpec?.sha256 ?? null
        }
      } : { verifier: null }
    };
  }
  async function createTilawaWith(platform, o) {
    const telemetry = createTelemetry(o.telemetry, () => platform.telemetry?.(o) ?? { platform: "unknown", app: "unknown" });
    try {
      return await load(platform, o, telemetry);
    } catch (e) {
      if (!isAbortError(e))
        telemetry.error(e);
      telemetry.close();
      throw e;
    }
  }
  async function load(platform, o, telemetry) {
    const signal = o.signal;
    if (signal?.aborted)
      throw abortError(signal);
    const assetBase = (o.assetBase ?? DEFAULTS.assetBase).replace(/\/?$/, "/");
    const tier = o.tier ?? platform.autoTier();
    const ctx = {
      assetBase,
      registry: withBase(MODEL_REGISTRY, assetBase),
      tier,
      signal,
      fetch: (url) => fetch(url, signal ? { signal } : void 0),
      progress: (stage2, loaded, total2, fromCache) => o.onProgress?.({ stage: stage2, loaded, total: total2, fraction: total2 > 0 ? Math.min(1, loaded / total2) : 1, fromCache })
    };
    const stage = async (name, f) => {
      try {
        return await f();
      } catch (e) {
        throw asLoadError(name, e);
      }
    };
    const loadReference = (inventory) => o.reference ? Promise.resolve(o.reference) : stage("reference", async () => {
      const ref = inventory === void 0 ? void 0 : REFERENCES[inventory];
      if (!ref)
        throw new Error(`No reference for model inventory ${inventory}`);
      return platform.loadReference(o, ctx, ref);
    });
    const expected = o.model?.manifest.inventory ?? ctx.registry.tiers.find((t) => t.tier === ctx.tier)?.manifest.inventory;
    if (o.reference && expected && o.reference.inventory.id !== expected)
      throw new TilawaLoadError("reference", new Error(`The reference is for ${o.reference.inventory.id}, the model for ${expected}`));
    const [m, first] = await Promise.allSettled([
      o.model ? Promise.resolve({ model: o.model, info: infoFor(o.model, ctx.registry) }) : stage("model", () => platform.loadModel(o, ctx)),
      loadReference(expected)
    ]);
    const owned = !o.model && m.status === "fulfilled" ? m.value.model : null;
    const runAudio2 = platform.runAudio ?? createAudioQueue();
    const release = async () => {
      await owned?.backend.release();
    };
    const fail = async (e) => {
      if (owned)
        await runAudio2(release).catch(() => {
        });
      throw e;
    };
    if (m.status === "rejected")
      return fail(m.reason);
    const { model: loadedModel, info: rawInfo } = m.value;
    const model = {
      ...loadedModel,
      ...o.verifier && { verifier: o.verifier },
      ...o.gate && { gate: o.gate }
    };
    const info = o.verifier ? infoFor(model, ctx.registry, rawInfo.fallbacks) : rawInfo;
    const r = model.manifest.inventory === expected ? first : (await Promise.allSettled([loadReference(model.manifest.inventory)]))[0];
    if (r.status === "rejected")
      return fail(r.reason);
    if (signal?.aborted)
      return fail(abortError(signal));
    const requireVerifier = !o.model;
    let engine;
    try {
      engine = createQueuedEngine({
        reference: loadReferenceIndex(r.value),
        phrases: o.phrases ?? BUNDLED_PHRASES,
        model,
        recordEvidence: o.recordEvidence,
        requireVerifier,
        info: {
          backend: info.backend,
          ...info.tier && { tier: info.tier },
          ...info.version && { modelRelease: info.version },
          ...info.sha256 && { modelSha256: info.sha256 }
        }
      }, runAudio2);
    } catch (e) {
      return fail(new TilawaLoadError("reference", e));
    }
    telemetry.model = { id: info.id, version: info.version };
    const sessions = /* @__PURE__ */ new Set();
    let disposal;
    const track = (s) => {
      sessions.add(s);
      telemetry.send({ type: "session_start", mode: s.mode });
      const hooks = internals.get(s);
      hooks.onFail((e) => telemetry.error(e));
      hooks.onClose(() => {
        sessions.delete(s);
        telemetry.send({ type: "session_end", mode: s.mode, durationMs: Math.round(s.now()) });
      });
      return s;
    };
    const live2 = () => {
      if (disposal)
        throw new Error("This Tilawa instance was disposed");
    };
    return {
      startFreeRecitation: (policy) => (live2(), track(engine.startFreeRecitation(policy))),
      startMemorization: (passage, policy) => (live2(), track(engine.startMemorization(passage, policy))),
      listen: (session, options) => platform.listen(session, options).catch((e) => {
        if (!(e instanceof SessionEndedError))
          telemetry.error(e);
        throw e;
      }),
      get capabilities() {
        return engine.capabilities;
      },
      model: info,
      async dispose() {
        if (disposal)
          return disposal;
        disposal = Promise.resolve().then(() => runAudio2(release));
        for (const s of [...sessions])
          s.dispose();
        telemetry.close();
        return disposal;
      }
    };
  }
  async function fetchReference(ctx, storage, ref) {
    const key = ref.path;
    let bytes = await storage.get(key);
    let fromCache = false;
    if (bytes && bytes.length === ref.bytes) {
      const cachedDigest = await sha256Hex(bytes);
      if (cachedDigest === null || cachedDigest === ref.sha256)
        fromCache = true;
    }
    if (!fromCache) {
      if (bytes)
        await storage.delete(key);
      const url = ctx.assetBase + ref.path;
      const res = await ctx.fetch(url);
      if (!res.ok)
        throw new Error(`${res.status} fetching ${url}`);
      bytes = await readBody(res, ref.bytes, (n) => ctx.progress("reference", n, ref.bytes, false));
      if (bytes.length !== ref.bytes)
        throw new ModelIntegrityError(`Truncated ${key}: ${bytes.length} of ${ref.bytes} bytes`);
      const digest = await sha256Hex(bytes);
      if (digest !== null && digest !== ref.sha256)
        throw new ModelIntegrityError(`Checksum mismatch for ${key}`);
      await storage.put(key, bytes);
    }
    ctx.progress("reference", bytes.length, bytes.length, fromCache);
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  async function readBody(res, total2, onProgress) {
    if (!res.body)
      return new Uint8Array(await res.arrayBuffer());
    const parts = [];
    let n = 0;
    const reader = res.body.getReader();
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done)
        break;
      parts.push(value);
      n += value.length;
      if (n > total2)
        throw new ModelIntegrityError(`Download larger than the expected ${total2} bytes`);
      onProgress(n);
    }
    const out = new Uint8Array(n);
    let o = 0;
    for (const p of parts)
      out.set(p, o), o += p.length;
    return out;
  }
  function holding(entries) {
    return {
      get: async (k) => entries[k] ?? null,
      put: async () => {
      },
      delete: async () => {
      },
      keys: async () => Object.keys(entries)
    };
  }
  var tierKey = modelKey;

  // node_modules/@tilawa/core/dist/web.js
  var loadWebModel2 = (o = {}) => runAudio(() => loadWebModel({ ...o, registry: o.registry ?? MODEL_REGISTRY }));
  function createTilawa(options = {}) {
    return createTilawaWith(web, options);
  }
  var defaultStorage = () => typeof caches !== "undefined" ? cacheStorage(DEFAULTS.cacheName) : memoryStorage();
  var runAudio = createAudioQueue();
  var web = {
    runAudio,
    autoTier: () => "lite",
    async loadModel(o, ctx) {
      const storage = o.storage ?? defaultStorage();
      const tierSpec = ctx.registry.tiers.find((t2) => t2.tier === ctx.tier);
      const vSpec = ctx.registry.verifier;
      const totalBytes = (tierSpec?.bytes ?? 0) + vSpec.bytes;
      let streamLoaded = 0;
      let verifierLoaded = 0;
      const emitProgress = (fromCache) => ctx.progress("model", streamLoaded + verifierLoaded, totalBytes, fromCache);
      const fetched = await fetchModel({
        tier: ctx.tier,
        registry: ctx.registry,
        storage,
        fetch: ctx.fetch,
        onProgress: (n) => {
          streamLoaded = n;
          emitProgress(false);
        }
      });
      streamLoaded = fetched.bytes.length;
      const vf = await fetchV6Verifier({
        verifier: vSpec,
        storage,
        fetch: ctx.fetch,
        onProgress: (n) => {
          verifierLoaded = n;
          emitProgress(false);
        }
      });
      verifierLoaded = vf.bytes.length;
      const allCached = fetched.fromCache && vf.fromCache;
      emitProgress(allCached);
      ctx.progress("warmup", 0, 1, allCached);
      const version = Y.versions?.web;
      const model = await loadWebModel2({
        tier: ctx.tier,
        registry: ctx.registry,
        storage: holding({
          [tierKey(fetched.tier)]: fetched.bytes,
          [verifierKey(vSpec)]: vf.bytes
        }),
        providers: o.providers ?? ["wasm"],
        threads: o.threads,
        wasmPaths: o.wasmPaths ?? (version ? `${ctx.assetBase}runtime/ort/${version}/` : void 0)
      });
      ctx.progress("warmup", 1, 1, allCached);
      const t = fetched.tier;
      return {
        model,
        info: {
          id: t.id,
          version: t.version,
          sha256: t.sha256,
          tier: t.tier,
          backend: model.backend.name,
          fallbacks: model.fallbacks,
          verifier: { id: vSpec.id, version: vSpec.version, sha256: vSpec.sha256 }
        }
      };
    },
    loadReference: (o, ctx, ref) => fetchReference(ctx, o.storage ?? defaultStorage(), ref),
    listen: startMicrophone,
    telemetry: () => ({ platform: "web", app: globalThis.location?.hostname || "web", store: localStore })
  };
  var localStore = {
    get(key) {
      try {
        return globalThis.localStorage?.getItem(key) ?? null;
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        globalThis.localStorage?.setItem(key, value);
      } catch {
      }
    }
  };
  var CONSTRAINTS = {
    audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false }
  };
  var WORKLET = `registerProcessor("tilawa-tap", class extends AudioWorkletProcessor {
  process(inputs) { const c = inputs[0] && inputs[0][0]; if (c) this.port.postMessage(c.slice(0)); return true; }
});`;
  function micApi() {
    const nav = globalThis.navigator;
    if (!nav?.mediaDevices?.getUserMedia) {
      if (globalThis.isSecureContext === false)
        throw new MicrophoneError("insecure-context", "The microphone needs a secure context (https or localhost)");
      throw new MicrophoneError("unavailable", "No microphone API in this environment");
    }
    return nav.mediaDevices;
  }
  async function startMicrophone(session, o = {}) {
    if (session.state !== "active") {
      o.prepared?.release();
      throw new SessionEndedError("listen() on a session that has ended");
    }
    let stream;
    let ctx;
    try {
      if (o.prepared) {
        ctx = o.prepared.context;
        stream = await o.prepared.stream;
      } else {
        const devices = micApi();
        stream = await devices.getUserMedia(CONSTRAINTS);
        ctx = new AudioContext();
      }
      if (ctx.state === "suspended")
        await ctx.resume().catch(() => {
        });
      const url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
      try {
        await ctx.audioWorklet.addModule(url);
      } finally {
        URL.revokeObjectURL(url);
      }
      if (session.state !== "active")
        throw new SessionEndedError("The session ended during microphone startup");
      return attachMicrophone(ctx, stream, session, o);
    } catch (e) {
      if (o.prepared)
        o.prepared.release();
      else
        releaseCapture(ctx, stream);
      if (e instanceof SessionEndedError)
        throw e;
      throw microphoneError(e);
    }
  }
  function releaseCapture(ctx, stream) {
    stream?.getTracks().forEach((t) => t.stop());
    void ctx?.close().catch(() => {
    });
  }
  function attachMicrophone(ctx, stream, session, o) {
    const vadOptions = o.vad === true ? {} : o.vad ?? DEFAULTS.vad;
    const onError = o.onError ?? ((e) => {
      if (!(e instanceof SessionEndedError))
        console.error("@tilawa/core: audio push failed", e);
    });
    const source = ctx.createMediaStreamSource(stream);
    const tap = new AudioWorkletNode(ctx, "tilawa-tap");
    const resampler = new Resampler(ctx.sampleRate, 16e3);
    const vad = vadOptions === false ? null : new Vad(vadOptions);
    const mute = ctx.createGain();
    mute.gain.value = 0;
    source.connect(tap);
    tap.connect(mute).connect(ctx.destination);
    let pending = Promise.resolve();
    let levelAcc = 0, levelN = 0;
    let stopped = false;
    const stopTracks = () => {
      if (stopped)
        return;
      stopped = true;
      tap.port.onmessage = null;
      releaseCapture(ctx, stream);
    };
    tap.port.onmessage = (ev) => {
      if (stopped || session.state !== "active")
        return;
      const raw = ev.data;
      for (let i = 0; i < raw.length; i++)
        levelAcc += raw[i] * raw[i];
      levelN += raw.length;
      if (levelN >= ctx.sampleRate / 50) {
        o.onLevel?.(10 * Math.log10(levelAcc / levelN + 1e-12));
        levelAcc = levelN = 0;
      }
      const pcm = resampler.push(raw);
      const gated = vad ? vad.push(pcm) : pcm;
      if (!gated.length)
        return;
      pending = session.pushAudio(gated, 16e3).then((events) => events.length && o.onEvents?.(events), onError);
    };
    const hooks = internals.get(session);
    hooks?.setVad(!!vad);
    hooks?.onClose(stopTracks);
    return {
      sampleRate: ctx.sampleRate,
      get speaking() {
        return vad?.active ?? true;
      },
      async stop() {
        stopTracks();
        await pending;
        if (session.state === "disposed")
          return [];
        const events = await session.end();
        if (events.length)
          o.onEvents?.(events);
        return events;
      }
    };
  }
  function microphoneError(e) {
    if (e instanceof MicrophoneError)
      return e;
    const name = e?.name;
    if (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError")
      return new MicrophoneError("denied", "Microphone permission denied", { cause: e });
    return new MicrophoneError("unavailable", e?.message || "No microphone found", { cause: e });
  }

  // worker-src.js
  var base = new URL("./", self.location.href);
  var SIZE = { "model.bin": 25730001, "verifier.bin": 13692713, "runtime.wasm": 14239897, "reference.json": 2274422 };
  var got = 0;
  var ready;
  var total = Object.values(SIZE).reduce((a, b) => a + b);
  var CACHE = "recite-engine-1";
  async function file(name) {
    const url = new URL(name, base).href;
    const kept = await self.caches?.open(CACHE).then((c) => c.match(url)).catch(() => null);
    const r = kept ?? await fetch(url);
    if (!r.ok) throw new Error(`${name}: ${r.status}`);
    const b = new Uint8Array(SIZE[name]), rd = r.body.getReader();
    let n = 0;
    for (; ; ) {
      const { done, value } = await rd.read();
      if (done) break;
      if (n + value.length > b.length) {
        n = -1;
        break;
      }
      b.set(value, n);
      n += value.length;
      got += value.length;
      postMessage({ type: "load", f: Math.min(1, got / total) });
    }
    if (n !== SIZE[name]) {
      await self.caches?.open(CACHE).then((c) => c.delete(url)).catch(() => {
      });
      throw new Error(`${name}: incomplete`);
    }
    if (!kept) await self.caches?.open(CACHE).then((c) => c.put(url, new Response(b))).catch(() => {
    });
    return b;
  }
  async function boot() {
    got = 0;
    let m = await file("model.bin"), v = await file("verifier.bin"), w = await file("runtime.wasm");
    Y.wasm.wasmBinary = w.buffer;
    Y.wasm.numThreads = 1;
    const tier = MODEL_REGISTRY.tiers[0];
    let hold = holding({ [tierKey(tier)]: m, [verifierKey(MODEL_REGISTRY.verifier)]: v });
    const model = await loadWebModel2({ storage: hold });
    hold = null;
    m = v = w = Y.wasm.wasmBinary = null;
    return createTilawa({ model, reference: JSON.parse(new TextDecoder().decode(await file("reference.json"))), telemetry: false });
  }
  var load2 = () => ready ??= boot().catch((e) => {
    ready = null;
    throw e;
  });
  self.onmessage = async ({ data }) => {
    try {
      const t = await load2();
      if (data.type === "warm") return postMessage({ type: "ready" });
      const s = t.startMemorization(data.passage, { pronunciation: true });
      const events = [];
      s.subscribe((e) => events.push(e));
      const pcm = data.pcm, step = 4800;
      for (let i = 0; i < pcm.length; i += step) {
        await s.pushAudio(pcm.subarray(i, i + step), 16e3);
        postMessage({ type: "progress", id: data.id, f: i / pcm.length });
      }
      await s.end();
      const mistakes = s.mistakes(), unsure = /* @__PURE__ */ new Map();
      let pos = null, inside = null, past = false;
      const key = (w) => w.surah * 1e6 + w.ayah * 1e3 + w.word, { surah: S, fromAyah: A, toAyah: Z2 } = data.passage;
      for (const e of events) {
        if (e.type === "checker") {
          if (e.state === "uncertain") unsure.set(e.id, e);
          else unsure.delete(e.id);
        }
        if (e.type === "position" && e.state === "locked" && e.observed[0]) {
          const w = e.observed[0].word;
          if (w.surah === S && w.ayah >= A && w.ayah <= Z2) {
            if (!inside || key(w) > key(inside)) inside = { ...w };
          } else if (w.surah === S && w.ayah === Z2 + 1 || w.surah === S + 1 && w.ayah === 1) past = true;
          if (!pos || key(w) > key(pos)) pos = { ...w };
        }
      }
      if (inside) pos = past ? { surah: S, ayah: Z2, word: 999 } : inside;
      postMessage({ type: "result", id: data.id, mistakes, unsure: [...unsure.values()], last: pos });
      s.dispose();
    } catch (e) {
      postMessage({ type: "error", id: data.id, message: String(e?.message ?? e) });
    }
  };
})();
/*! Bundled license information:

onnxruntime-web/dist/ort.wasm.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.30.0
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)
*/
