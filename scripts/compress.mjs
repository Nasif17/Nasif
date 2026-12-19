import fs from 'node:fs/promises'
import sharp from 'sharp'
import {encodeToKTX2} from 'ktx2-encoder'
const src=await fs.readFile('public/assets/earth.jpg')
const imageDecoder=async buffer=>{
 const {data,info}=await sharp(buffer).resize(2048,1024).flip().ensureAlpha().raw().toBuffer({resolveWithObject:true})
 return {data:new Uint8Array(data),width:info.width,height:info.height}
}
const result=await encodeToKTX2(src,{isUASTC:false,generateMipmap:true,imageDecoder,qualityLevel:156})
await fs.writeFile('public/assets/earth.ktx2',result)
await sharp(src).resize({width:740}).webp({quality:78}).toFile('public/assets/map.webp')
console.log('KTX2 bytes',result.length)
