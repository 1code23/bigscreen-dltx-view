declare module 'geobuf' {
  const geobuf: {
    encode: (geojson: any, pbf: any) => Uint8Array
    decode: (pbf: any) => any
  }
  export default geobuf
}

declare module 'pbf' {
  export default class Pbf {
    constructor(buffer?: Uint8Array | ArrayBuffer)
  }
}

declare module '*.png' {
  const value: string
  export default value
}

declare module '*.jpg' {
  const value: string
  export default value
}

declare module '*.jpeg' {
  const value: string
  export default value
}

declare module '*.svg' {
  const value: string
  export default value
}

declare module '*.gif' {
  const value: string
  export default value
}


