var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,ee=c.length,u;l<ee;l++)u=c[l],!a.call(e,u)&&u!==o&&t(e,u,{get:(e=>i[e]).bind(null,u),enumerable:!(s=n(i,u))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=/* @__PURE__ */ (e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")}),ee=Object.defineProperty,u=(e,t)=>ee(e,`name`,{value:t,configurable:!0}),te=(e=>typeof l<`u`?l:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof l<`u`?l:e)[t]}):e)(function(e){if(typeof l<`u`)return l.apply(this,arguments);throw Error(`Dynamic require of "`+e+`" is not supported`)}),ne=(()=>{for(var e=/* @__PURE__ */ new Uint8Array(128),t=0;t<64;t++)e[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return t=>{for(var n=t.length,r=new Uint8Array((n-(t[n-1]==`=`)-(t[n-2]==`=`))*3/4|0),i=0,a=0;i<n;){var o=e[t.charCodeAt(i++)],s=e[t.charCodeAt(i++)],c=e[t.charCodeAt(i++)],l=e[t.charCodeAt(i++)];r[a++]=o<<2|s>>4,r[a++]=s<<4|c>>2,r[a++]=c<<6|l}return r}})();function re(e){return!isNaN(parseFloat(e))&&isFinite(e)}u(re,`_isNumber`);function d(e){return e.charAt(0).toUpperCase()+e.substring(1)}u(d,`_capitalize`);function f(e){return function(){return this[e]}}u(f,`_getter`);var p=[`isConstructor`,`isEval`,`isNative`,`isToplevel`],m=[`columnNumber`,`lineNumber`],h=[`fileName`,`functionName`,`source`],g=p.concat(m,h,[`args`],[`evalOrigin`]);function _(e){if(e)for(var t=0;t<g.length;t++)e[g[t]]!==void 0&&this[`set`+d(g[t])](e[g[t]])}for(u(_,`StackFrame`),_.prototype={getArgs:u(function(){return this.args},`getArgs`),setArgs:u(function(e){if(Object.prototype.toString.call(e)!==`[object Array]`)throw TypeError(`Args must be an Array`);this.args=e},`setArgs`),getEvalOrigin:u(function(){return this.evalOrigin},`getEvalOrigin`),setEvalOrigin:u(function(e){if(e instanceof _)this.evalOrigin=e;else if(e instanceof Object)this.evalOrigin=new _(e);else throw TypeError(`Eval Origin must be an Object or StackFrame`)},`setEvalOrigin`),toString:u(function(){var e=this.getFileName()||``,t=this.getLineNumber()||``,n=this.getColumnNumber()||``,r=this.getFunctionName()||``;return this.getIsEval()?e?`[eval] (`+e+`:`+t+`:`+n+`)`:`[eval]:`+t+`:`+n:r?r+` (`+e+`:`+t+`:`+n+`)`:e+`:`+t+`:`+n},`toString`)},_.fromString=u(function(e){var t=e.indexOf(`(`),n=e.lastIndexOf(`)`),r=e.substring(0,t),i=e.substring(t+1,n).split(`,`),a=e.substring(n+1);if(a.indexOf(`@`)===0)var o=/@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(a,``),s=o[1],c=o[2],l=o[3];return new _({functionName:r,args:i||void 0,fileName:s,lineNumber:c||void 0,columnNumber:l||void 0})},`StackFrame$$fromString`),v=0;v<p.length;v++)_.prototype[`get`+d(p[v])]=f(p[v]),_.prototype[`set`+d(p[v])]=function(e){return function(t){this[e]=!!t}}(p[v]);var v;for(y=0;y<m.length;y++)_.prototype[`get`+d(m[y])]=f(m[y]),_.prototype[`set`+d(m[y])]=function(e){return function(t){if(!re(t))throw TypeError(e+` must be a Number`);this[e]=Number(t)}}(m[y]);var y;for(b=0;b<h.length;b++)_.prototype[`get`+d(h[b])]=f(h[b]),_.prototype[`set`+d(h[b])]=function(e){return function(t){this[e]=String(t)}}(h[b]);var b,x=_;function S(){var e=/^\s*at .*(\S+:\d+|\(native\))/m,t=/^(eval@)?(\[native code])?$/;return{parse:u(function(t){if(t.stack&&t.stack.match(e))return this.parseV8OrIE(t);if(t.stack)return this.parseFFOrSafari(t);throw Error(`Cannot parse given Error object`)},`ErrorStackParser$$parse`),extractLocation:u(function(e){if(e.indexOf(`:`)===-1)return[e];var t=/(.+?)(?::(\d+))?(?::(\d+))?$/.exec(e.replace(/[()]/g,``));return[t[1],t[2]||void 0,t[3]||void 0]},`ErrorStackParser$$extractLocation`),parseV8OrIE:u(function(t){return t.stack.split(`
`).filter(function(t){return!!t.match(e)},this).map(function(e){e.indexOf(`(eval `)>-1&&(e=e.replace(/eval code/g,`eval`).replace(/(\(eval at [^()]*)|(,.*$)/g,``));var t=e.replace(/^\s+/,``).replace(/\(eval code/g,`(`).replace(/^.*?\s+/,``),n=t.match(/ (\(.+\)$)/);t=n?t.replace(n[0],``):t;var r=this.extractLocation(n?n[1]:t);return new x({functionName:n&&t||void 0,fileName:[`eval`,`<anonymous>`].indexOf(r[0])>-1?void 0:r[0],lineNumber:r[1],columnNumber:r[2],source:e})},this)},`ErrorStackParser$$parseV8OrIE`),parseFFOrSafari:u(function(e){return e.stack.split(`
`).filter(function(e){return!e.match(t)},this).map(function(e){if(e.indexOf(` > eval`)>-1&&(e=e.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g,`:$1`)),e.indexOf(`@`)===-1&&e.indexOf(`:`)===-1)return new x({functionName:e});var t=/((.*".+"[^@]*)?[^@]*)(?:@)/,n=e.match(t),r=n&&n[1]?n[1]:void 0,i=this.extractLocation(e.replace(t,``));return new x({functionName:r,fileName:i[0],lineNumber:i[1],columnNumber:i[2],source:e})},this)},`ErrorStackParser$$parseFFOrSafari`)}}u(S,`ErrorStackParser`);var ie=new S;function ae(){return typeof API<`u`&&API!==globalThis.API?API.runtimeEnv:oe({IN_BUN:typeof Bun<`u`,IN_DENO:typeof Deno<`u`,IN_NODE:typeof process==`object`&&typeof process.versions==`object`&&typeof process.versions.node==`string`&&!process.browser,IN_SAFARI:typeof navigator==`object`&&typeof navigator.userAgent==`string`&&navigator.userAgent.indexOf(`Chrome`)===-1&&navigator.userAgent.indexOf(`Safari`)>-1,IN_SHELL:typeof read==`function`&&typeof load==`function`,IN_WORKERD:typeof navigator==`object`&&navigator.userAgent?.includes(`Cloudflare-Workers`)})}u(ae,`getGlobalRuntimeEnv`);var C=ae();function oe(e){let t=e.IN_NODE&&typeof module<`u`&&module.exports&&typeof te==`function`&&typeof __dirname==`string`,n=e.IN_NODE&&!t,r=!e.IN_NODE&&!e.IN_DENO&&!e.IN_BUN,i=r&&typeof window<`u`&&typeof window.document<`u`&&typeof document.createElement==`function`&&`sessionStorage`in window&&typeof globalThis.importScripts!=`function`,a=r&&typeof globalThis.WorkerGlobalScope<`u`&&typeof globalThis.self<`u`&&globalThis.self instanceof globalThis.WorkerGlobalScope;if(a&&se())throw Error(`Classic web workers are not supported`);let o={...e,IN_BROWSER:r,IN_BROWSER_MAIN_THREAD:i,IN_BROWSER_WEB_WORKER:a,IN_NODE_COMMONJS:t,IN_NODE_ESM:n};if(!(o.IN_BROWSER_MAIN_THREAD||o.IN_BROWSER_WEB_WORKER||o.IN_NODE||o.IN_SHELL||o.IN_WORKERD))throw Error(`Cannot determine runtime environment: ${JSON.stringify(o)}`);return o}u(oe,`calculateDerivedFlags`);function se(){try{return globalThis.importScripts(`data:text/javascript,`),!0}catch{return!1}}u(se,`isClassicWorker`);var ce,w,le,T;async function E(){if(!C.IN_NODE||(ce=(await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1))).default,le=await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1)),T=await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1)),(await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1))).default,w=await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1)),A=w.sep,typeof te<`u`))return;let e={fs:le,crypto:await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1)),ws:await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1)),child_process:await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1))};globalThis.require=function(t){return e[t]}}u(E,`initNodeModules`);function D(e,t){return w.resolve(t||`.`,e)}u(D,`node_resolvePath`);function O(e,t){return t===void 0&&(t=location),new URL(e,t).toString()}u(O,`browser_resolvePath`);var k=C.IN_NODE?D:C.IN_SHELL?u(e=>e,`resolvePath`):O,A;C.IN_NODE||(A=`/`);function j(e,t){return e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`)?{response:fetch(e)}:{binary:T.readFile(e).then(e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength))}}u(j,`node_getBinaryResponse`);function M(e,t){if(e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`))throw Error(`Shell cannot fetch urls`);return{binary:Promise.resolve(new Uint8Array(readbuffer(e)))}}u(M,`shell_getBinaryResponse`);function N(e,t){let n=new URL(e,location);return{response:fetch(n,t?{integrity:t}:{})}}u(N,`browser_getBinaryResponse`);var P=C.IN_NODE?j:C.IN_SHELL?M:N;async function F(e,t){let{response:n,binary:r}=P(e,t);if(r)return r;let i=await n;if(!i.ok)throw Error(`Failed to load '${e}': request failed.`);return new Uint8Array(await i.arrayBuffer())}u(F,`loadBinaryFile`);var ue=C.IN_NODE?I:u(async e=>await import(e),`loadScript`);async function I(e){return e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`)?await import(e):await import(ce.pathToFileURL(e).href)}u(I,`nodeLoadScript`);async function L(e){if(C.IN_NODE){await E();let t=await T.readFile(e,{encoding:`utf8`});return JSON.parse(t)}if(C.IN_SHELL){let t=read(e);return JSON.parse(t)}return await(await fetch(e)).json()}u(L,`loadLockFile`);async function R(){if(C.IN_NODE_COMMONJS)return __dirname;let e;try{throw Error()}catch(t){e=t}let t=ie.parse(e)[0].fileName;if(C.IN_NODE&&!t.startsWith(`file://`)&&(t=`file://${t}`),C.IN_NODE_ESM){let e=await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1));return(await import(`./__vite-browser-external-CUT35B91.js`).then(e=>/* @__PURE__ */ c(e.default,1))).fileURLToPath(e.dirname(t))}let n=t.lastIndexOf(A);if(n===-1)throw Error(`Could not extract indexURL path from pyodide module location. Please pass the indexURL explicitly to loadPyodide.`);return t.slice(0,n)}u(R,`calculateDirname`);function z(e){return e.substring(0,e.lastIndexOf(`/`)+1)||globalThis.location?.toString()||`.`}u(z,`calculateInstallBaseUrl`);function B(e){let t=e.FS,n=e.FS.filesystems.MEMFS,r=e.PATH,i={DIR_MODE:16895,FILE_MODE:33279,mount:u(function(e){if(!e.opts.fileSystemHandle)throw Error(`opts.fileSystemHandle is required`);return n.mount.apply(null,arguments)},`mount`),syncfs:u(async(e,t,n)=>{try{let r=i.getLocalSet(e),a=await i.getRemoteSet(e),o=t?a:r,s=t?r:a;await i.reconcile(e,o,s),n(null)}catch(e){n(e)}},`syncfs`),getLocalSet:u(e=>{let n=Object.create(null);function i(e){return e!==`.`&&e!==`..`}u(i,`isRealDir`);function a(e){return t=>r.join2(e,t)}u(a,`toAbsolute`);let o=t.readdir(e.mountpoint).filter(i).map(a(e.mountpoint));for(;o.length;){let e=o.pop(),r=t.stat(e);t.isDir(r.mode)&&o.push.apply(o,t.readdir(e).filter(i).map(a(e))),n[e]={timestamp:r.mtime,mode:r.mode}}return{type:`local`,entries:n}},`getLocalSet`),getRemoteSet:u(async e=>{let t=Object.create(null),n=await de(e.opts.fileSystemHandle);for(let[a,o]of n)a!==`.`&&(t[r.join2(e.mountpoint,a)]={timestamp:o.kind===`file`?new Date((await o.getFile()).lastModified):/* @__PURE__ */ new Date,mode:o.kind===`file`?i.FILE_MODE:i.DIR_MODE});return{type:`remote`,entries:t,handles:n}},`getRemoteSet`),loadLocalEntry:u(e=>{let r=t.lookupPath(e,{}).node,i=t.stat(e);if(t.isDir(i.mode))return{timestamp:i.mtime,mode:i.mode};if(t.isFile(i.mode))return r.contents=n.getFileDataAsTypedArray(r),{timestamp:i.mtime,mode:i.mode,contents:r.contents};throw Error(`node type not supported`)},`loadLocalEntry`),storeLocalEntry:u((e,n)=>{if(t.isDir(n.mode))t.mkdirTree(e,n.mode);else if(t.isFile(n.mode))t.writeFile(e,n.contents,{canOwn:!0});else throw Error(`node type not supported`);t.chmod(e,n.mode),t.utime(e,n.timestamp,n.timestamp)},`storeLocalEntry`),removeLocalEntry:u(e=>{var n=t.stat(e);t.isDir(n.mode)?t.rmdir(e):t.isFile(n.mode)&&t.unlink(e)},`removeLocalEntry`),loadRemoteEntry:u(async e=>{if(e.kind===`file`){let t=await e.getFile();return{contents:new Uint8Array(await t.arrayBuffer()),mode:i.FILE_MODE,timestamp:new Date(t.lastModified)}}if(e.kind===`directory`)return{mode:i.DIR_MODE,timestamp:/* @__PURE__ */ new Date};throw Error(`unknown kind: `+e.kind)},`loadRemoteEntry`),storeRemoteEntry:u(async(e,n,i)=>{let a=e.get(r.dirname(n)),o=t.isFile(i.mode)?await a.getFileHandle(r.basename(n),{create:!0}):await a.getDirectoryHandle(r.basename(n),{create:!0});if(o.kind===`file`){let e=await o.createWritable();await e.write(i.contents),await e.close()}e.set(n,o)},`storeRemoteEntry`),removeRemoteEntry:u(async(e,t)=>{await e.get(r.dirname(t)).removeEntry(r.basename(t)),e.delete(t)},`removeRemoteEntry`),reconcile:u(async(e,n,a)=>{let o=0,s=[];Object.keys(n.entries).forEach(function(e){let r=n.entries[e],i=a.entries[e];(!i||t.isFile(r.mode)&&r.timestamp.getTime()>i.timestamp.getTime())&&(s.push(e),o++)}),s.sort();let c=[];if(Object.keys(a.entries).forEach(function(e){n.entries[e]||(c.push(e),o++)}),c.sort().reverse(),!o)return;let l=n.type===`remote`?n.handles:a.handles;for(let t of s){let n=r.normalize(t.replace(e.mountpoint,`/`)).substring(1);if(a.type===`local`){let e=l.get(n),r=await i.loadRemoteEntry(e);i.storeLocalEntry(t,r)}else{let e=i.loadLocalEntry(t);await i.storeRemoteEntry(l,n,e)}}for(let t of c)if(a.type===`local`)i.removeLocalEntry(t);else{let n=r.normalize(t.replace(e.mountpoint,`/`)).substring(1);await i.removeRemoteEntry(l,n)}},`reconcile`)};e.FS.filesystems.NATIVEFS_ASYNC=i}u(B,`initializeNativeFS`);var de=u(async e=>{let t=[];async function n(e){for await(let r of e.values())t.push(r),r.kind===`directory`&&await n(r)}u(n,`collect`),await n(e);let r=/* @__PURE__ */ new Map;r.set(`.`,e);for(let n of t){let t=(await e.resolve(n)).join(`/`);r.set(t,n)}return r},`getFsHandles`),fe=ne(`AGFzbQEAAAABDANfAGAAAW9gAW8BfwMDAgECBygCE0pzdl9HZXRFcnJvcl9pbXBvcnQAAA5Kc3ZFcnJvcl9DaGVjawABChMCBwD7AQD7GwsJACAA+xr7FAAL`),pe=async function(){try{let e=await WebAssembly.compile(fe);return await WebAssembly.instantiate(e)}catch(e){if(e instanceof WebAssembly.CompileError)return;throw e}}();async function V(){let e=await pe;if(e)return e.exports;let t=Symbol(`error marker`);return{Jsv_GetError_import:u(()=>t,`Jsv_GetError_import`),JsvError_Check:u(e=>e===t,`JsvError_Check`)}}u(V,`getJsvErrorImport`);function H(e){let t={config:e,runtimeEnv:C},n={noImageDecoding:!0,noAudioDecoding:!0,noWasmDecoding:!1,preRun:_e(e),print:e.stdout,printErr:e.stderr,onExit(e){n.exitCode=e},thisProgram:e._sysExecutable,arguments:e.args,API:t,locateFile:u(t=>e.indexURL+t,`locateFile`),instantiateWasm:ve(e.indexURL)};return n}u(H,`createSettings`);function U(e){return function(t){try{t.FS.mkdirTree(e)}catch(t){console.error(`Error occurred while making a home directory '${e}':`),console.error(t),console.error(`Using '/' for a home directory instead`),e=`/`}t.FS.chdir(e)}}u(U,`createHomeDirectory`);function W(e){return function(t){Object.assign(t.ENV,e)}}u(W,`setEnvironment`);function me(e){return e?[async t=>{t.addRunDependency(`fsInitHook`);try{await e(t.FS,{sitePackages:t.API.sitePackages})}finally{t.removeRunDependency(`fsInitHook`)}}]:[]}u(me,`callFsInitHook`);function he(e){let t=e.HEAPU32[e._Py_Version>>>2];return[t>>>24&255,t>>>16&255,t>>>8&255]}u(he,`computeVersionTuple`);function ge(e){let t=F(e);return async e=>{e.API.pyVersionTuple=he(e);let[n,r]=e.API.pyVersionTuple;e.FS.mkdirTree(`/lib`),e.API.sitePackages=`/lib/python${n}.${r}/site-packages`,e.FS.mkdirTree(e.API.sitePackages),e.FS.mkdirTree(`/lib/python${n}.${r}/lib-dynload`),e.addRunDependency(`install-stdlib`);try{let i=await t;e.FS.writeFile(`/lib/python${n}${r}.zip`,i)}catch(e){console.error(`Error occurred while installing the standard library:`),console.error(e)}finally{e.removeRunDependency(`install-stdlib`)}}}u(ge,`installStdlib`);function _e(e){let t;return t=e.stdLibURL==null?e.indexURL+`python_stdlib.zip`:e.stdLibURL,[ge(t),U(e.env.HOME),W(e.env),B,...me(e.fsInit)]}u(_e,`getFileSystemInitializationFuncs`);function ve(e){if(typeof WasmOffsetConverter<`u`)return;let{binary:t,response:n}=P(e+`pyodide.asm.wasm`),r=V();return function(e,i){return async function(){let{Jsv_GetError_import:a,JsvError_Check:o}=await r;e.env.Jsv_GetError_import=a,e.env.JsvError_Check=o;try{let r;r=n?await WebAssembly.instantiateStreaming(n,e):await WebAssembly.instantiate(await t,e);let{instance:a,module:o}=r;i(a,o)}catch(e){console.warn(`wasm instantiation failed!`),console.warn(e)}}(),{}}}u(ve,`getInstantiateWasmFunc`);var ye=`314.0.8`;function G(e){return e===void 0||e.endsWith(`/`)?e:e+`/`}u(G,`withTrailingSlash`);var be=ye;async function xe(e={}){if(await E(),e.lockFileContents&&e.lockFileURL)throw Error(`Can't pass both lockFileContents and lockFileURL`);let t=e.indexURL||await R();if(t=G(k(t)),e.packageBaseUrl=G(e.packageBaseUrl),e.cdnUrl=G(e.packageBaseUrl??`https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`),!e.lockFileContents){let n=e.lockFileURL??t+`pyodide-lock.json`;e.lockFileContents=L(n),e.packageBaseUrl??=z(n)}e.indexURL=t,e.packageCacheDir&&=G(k(e.packageCacheDir));let n={jsglobals:globalThis,stdin:globalThis.prompt?()=>globalThis.prompt():void 0,args:[],env:{},packages:[],packageCacheDir:e.packageBaseUrl,enableRunUntilComplete:!0,checkAPIVersion:!0,BUILD_ID:`1e170351f97e56f0814b6a94f77bf4f6ec7d8835c8b8b26c6b5282c473979fc3`},r=Object.assign(n,e);return r.env.HOME??=`/home/pyodide`,r.env.PYTHONINSPECT??=`1`,r}u(xe,`initializeConfiguration`);function Se(e){let t=H(e),n=t.API;return n.lockFilePromise=Promise.resolve(e.lockFileContents),t}u(Se,`createEmscriptenSettings`);async function Ce(e){return e.createPyodideModule?e.createPyodideModule:(await ue(`${e.indexURL}pyodide.asm.mjs`)).default}u(Ce,`loadWasmScript`);async function we(e,t){if(!e._loadSnapshot)return;let n=await e._loadSnapshot,r=ArrayBuffer.isView(n)?n:new Uint8Array(n);return t.noInitialRun=!0,t.INITIAL_MEMORY=r.length,r}u(we,`prepareSnapshot`);async function Te(e,t){let n=await e(t);if(t.exitCode!==void 0)throw new n.ExitStatus(t.exitCode);return n}u(Te,`instantiatePyodideModule`);function Ee(e,t){let n=e.API;if(t.pyproxyToStringRepr&&n.setPyProxyToStringMethod(!0),t.convertNullToNone&&n.setCompatNullToNone(!0),t.toJsLiteralMap&&n.setCompatToJsLiteralMap(!0),n.version!==`314.0.8`&&t.checkAPIVersion)throw Error(`Pyodide version does not match: '${be}' <==> '${n.version}'. If you updated the Pyodide version, make sure you also updated the 'indexURL' parameter passed to loadPyodide.`);e.locateFile=e=>{throw e.endsWith(`.so`)?/* @__PURE__ */ Error(`Failed to find dynamic library "${e}"`):/* @__PURE__ */ Error(`Unexpected call to locateFile("${e}")`)}}u(Ee,`configureAPI`);function De(e,t,n){let r=e.API,i;return t&&(i=r.restoreSnapshot(t)),r.finalizeBootstrap(i,n._snapshotDeserializer)}u(De,`bootstrapPyodide`);async function Oe(e,t){let n=e._api;return n.sys.path.insert(0,``),n._pyodide.set_excepthook(),await n.packageIndexReady,n.initializeStreams(t.stdin,t.stdout,t.stderr),e}u(Oe,`finalizeSetup`);async function ke(e={}){let t=await xe(e),n=Se(t),r=await Ce(t),i=await we(t,n),a=await Te(r,n);return Ee(a,t),await Oe(De(a,i,t),t)}u(ke,`loadPyodide`);const Ae=String.raw`
import builtins as _b, io as _io, json as _json, os as _os, sys as _sys, traceback as _tb

class _Limited(_io.StringIO):
    def __init__(self, limit):
        super().__init__()
        self._limit = limit
    def write(self, s):
        if self.tell() + len(s) > self._limit:
            raise RuntimeError('the program printed too much. Is a loop running for ever?')
        return super().write(s)

def _describe(e):
    if isinstance(e, SyntaxError):
        return f'SyntaxError on line {e.lineno}: {e.msg}'
    line = None
    for fr in _tb.extract_tb(e.__traceback__):
        if fr.filename == 'main.py':
            line = fr.lineno
    where = f' on line {line}' if line else ''
    return f'{type(e).__name__}{where}: {e}'

def _harness_run(code, inputs_json, files_json, call, limit=20000):
    inputs = _json.loads(inputs_json)
    files = _json.loads(files_json)
    run_dir = '/tmp/harness_run'
    _os.makedirs(run_dir, exist_ok=True)
    for name in _os.listdir(run_dir):
        p = _os.path.join(run_dir, name)
        if _os.path.isfile(p):
            _os.remove(p)
    _os.chdir(run_dir)
    for name, text in files.items():
        with open(name, 'w', newline='') as f:
            f.write(text)
    feed = list(inputs)
    def _input(prompt=''):
        if not feed:
            raise EOFError('the program asked for more input than the test gives')
        return str(feed.pop(0))
    b = dict(_b.__dict__)
    b['input'] = _input
    b['exit'] = b['quit'] = _sys.exit
    g = {'__name__': '__main__', '__builtins__': b}
    out = _Limited(limit)
    old = _sys.stdout
    _sys.stdout = out
    error = None
    returned = None
    try:
        exec(compile(code, 'main.py', 'exec'), g)
        if call:
            returned = repr(eval(call, g))
    except SystemExit:
        pass
    except KeyboardInterrupt:
        error = 'Stopped: the program ran for too long. Is a loop running for ever?'
    except BaseException as e:
        error = _describe(e)
    finally:
        _sys.stdout = old
    after = {}
    for name in sorted(_os.listdir(run_dir)):
        p = _os.path.join(run_dir, name)
        if _os.path.isfile(p):
            try:
                with open(p) as f:
                    after[name] = f.read()
            except Exception:
                pass
    return _json.dumps({'stdout': out.getvalue(), 'error': error, 'returned': returned, 'files': after})
`,je=String.raw`
def _harness_live(code, files_json, limit=20000):
    import harness_io
    files = _json.loads(files_json)
    run_dir = '/tmp/harness_live'
    _os.makedirs(run_dir, exist_ok=True)
    for name in _os.listdir(run_dir):
        p = _os.path.join(run_dir, name)
        if _os.path.isfile(p):
            _os.remove(p)
    _os.chdir(run_dir)
    for name, text in files.items():
        with open(name, 'w', newline='') as f:
            f.write(text)
    class _Out:
        def __init__(self):
            self.n = 0
        def write(self, s):
            self.n += len(s)
            if self.n > limit:
                raise RuntimeError('the program printed too much. Is a loop running for ever?')
            harness_io.write(s)
            return len(s)
        def flush(self):
            pass
    out = _Out()
    def _input(prompt=''):
        if prompt:
            out.write(str(prompt))
        line = harness_io.read_line()
        # A stop comes back as None or as JavaScript's null: anything but text.
        if not isinstance(line, str):
            raise KeyboardInterrupt()
        out.write(str(line) + '\n')
        return str(line)
    b = dict(_b.__dict__)
    b['input'] = _input
    b['exit'] = b['quit'] = _sys.exit
    g = {'__name__': '__main__', '__builtins__': b}
    old = _sys.stdout
    _sys.stdout = out
    error = None
    try:
        exec(compile(code, 'main.py', 'exec'), g)
    except SystemExit:
        pass
    except KeyboardInterrupt:
        error = 'Stopped.'
    except BaseException as e:
        error = _describe(e)
    finally:
        _sys.stdout = old
    return error
`;function K(e){let t=e.replace(/\r\n/g,`
`).split(`
`).map(e=>e.replace(/\s+$/,``));for(;t.length&&t[t.length-1]===``;)t.pop();return t}function Me(e){return(e.match(/-?\d+(?:\.\d+)?/g)??[]).map(Number)}function Ne(e,t,n){let r={name:e.name??`Test ${n+1}`,hidden:!!e.hidden,input:e.input??[],error:t.error};if(t.error)return{...r,passed:!1,expected:e.output??e.returns??``,got:t.stdout};let i=!0,a=[],o=[];if(e.output!==void 0){let n=K(e.output),r=K(t.stdout),s;if(e.match===`contains`){let e=0;for(let t of r)e<n.length&&t.includes(n[e])&&e++;s=e===n.length}else if(e.match===`number`){let n=Me(e.output),r=Me(t.stdout);s=n.length===r.length&&n.every((e,t)=>Math.abs(e-r[t])<1e-6)}else s=n.length===r.length&&n.every((e,t)=>e===r[t]);i&&=s,a.push(n.join(`
`)),o.push(r.join(`
`))}if(e.call!==void 0){let n=(e.returns??`None`).trim(),r=(t.returned??``).trim(),s=n===r||n!==``&&!Number.isNaN(Number(n))&&Number(n)===Number(r);i&&=s,a.push(`${e.call} → ${n}`),o.push(`${e.call} → ${r}`)}for(let[n,r]of Object.entries(e.expectFiles??{})){let e=t.files[n],s=e!==void 0&&K(e).join(`
`)===K(r).join(`
`);i&&=s,a.push(`${n}:\n${K(r).join(`
`)}`),o.push(e===void 0?`${n}: (no file)`:`${n}:\n${K(e).join(`
`)}`)}return{...r,passed:i,expected:a.join(`
`),got:o.join(`
`)}}let q=/* @__PURE__ */ new WeakSet;function Pe(e,t,n){q.has(e)||(e.runPython(Ae),q.add(e));let r=e.globals.get(`_harness_run`);return n.map((e,n)=>Ne(e,JSON.parse(String(r(t,JSON.stringify(e.input??[]),JSON.stringify(e.files??{}),e.call??null))),n))}let J=null,Y=null,X=null,Z=null,Q=0;const Fe=new TextDecoder,$=e=>self.postMessage(e);function Ie(){if(!X||!Z)return;for(Atomics.store(X,0,0),$({type:`input`,id:Q});Atomics.load(X,0)===0;)Atomics.wait(X,0,0,1e3);if(Atomics.load(X,0)===2)return;let e=Atomics.load(X,1);return Fe.decode(Z.slice(0,e))}self.onmessage=async e=>{let t=e.data;if(t.type===`init`)try{let e=await ke({indexURL:t.indexURL,stdout:()=>{},stderr:()=>{}});t.interrupt&&(Y=new Uint8Array(t.interrupt),e.setInterruptBuffer(Y)),t.input&&(X=new Int32Array(t.input,0,2),Z=new Uint8Array(t.input,8)),e.registerJsModule(`harness_io`,{write:e=>$({type:`out`,id:Q,text:String(e)}),read_line:()=>Ie()}),e.runPython(Ae),e.runPython(je),J=e,$({type:`ready`,version:String(e.runPython(`import sys; "%d.%d" % sys.version_info[:2]`))})}catch(e){$({type:`failed`,error:String(e)})}else if(!J)$({type:`failed`,error:`Python is not loaded.`});else if(Q=t.id,Y&&(Y[0]=0),t.type===`test`)try{let[e]=Pe(J,t.code,[t.test]);e.name=t.test.name??`Test ${t.index+1}`,$({type:`tested`,id:t.id,outcome:e})}catch{$({type:`tested`,id:t.id,outcome:{name:t.test.name??`Test ${t.index+1}`,passed:!1,hidden:!!t.test.hidden,expected:t.test.output??``,got:``,error:`Stopped.`,input:t.test.input??[]}})}else if(t.type===`run`){let e=null;try{let n=J.globals.get(`_harness_live`)(t.code,JSON.stringify(t.files??{}));e=n==null?null:String(n)}catch{e=`Stopped.`}$({type:`ran`,id:t.id,error:e})}};export{o as t};