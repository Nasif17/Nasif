import {defineConfig} from 'vite'
export default defineConfig(({command,isPreview})=>({
 base:command==='build'||isPreview?'/Nasif/':'./',
 build:{target:'es2022',assetsDir:'bundles',chunkSizeWarningLimit:650}
}))
