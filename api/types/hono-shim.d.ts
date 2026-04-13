declare module 'hono' {
  export class Hono {
    constructor(...args: any[])
    use(...args: any[]): any
    route(...args: any[]): any
    fetch: any
  }
}

declare module 'hono/cors' {
  export function cors(...args: any[]): any
}

declare module 'hono/timeout' {
  export function timeout(...args: any[]): any
}
