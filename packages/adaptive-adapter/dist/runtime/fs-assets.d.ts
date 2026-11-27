import { type H3Event } from "h3";
export declare function resolveRuntimeRoot(): string;
export declare const joinPath: (...parts: string[]) => string;
export declare function readTextIfExists(file: string): Promise<string | null>;
export declare function tryServeStatic(event: H3Event, pathname: string, search: string, clientDir: string, assetBase: string): Promise<import("fs").ReadStream | null>;
