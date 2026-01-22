import { defineConfig } from "vite";
import { dirname, resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input:{
                main: resolve(__dirname, "index.html"),
                pictures: resolve(__dirname, "pictures.html"),
                publish: resolve(__dirname, "publish.html")
            }
        }
    }
})