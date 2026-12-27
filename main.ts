import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, resolve, basename, dirname, extname } from "node:path";
import { platform, arch, hostname, homedir, tmpdir } from "node:os";
import { format, inspect, promisify, types } from "node:util";
import { EventEmitter } from "node:events";
import { Readable, Writable, Transform, pipeline } from "node:stream";
import { Buffer } from "node:buffer";
import { createHash, randomUUID } from "node:crypto";
import { URL, URLSearchParams } from "node:url";
import { TextEncoder, TextDecoder } from "node:util";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const output = text.replace(/[a-z]/gi, (c) => String.fromCharCode(c.charCodeAt(0) ^ 32));
writeFileSync("/output/" + name.slice(0, -3) + ".out", output);
