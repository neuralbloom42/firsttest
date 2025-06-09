declare var require: any;
declare var module: any;
declare var process: any;

declare module 'node:test' {
  export function test(name: string, fn: () => any): void;
}

declare module 'node:assert' {
  const assert: any;
  export = assert;
}
