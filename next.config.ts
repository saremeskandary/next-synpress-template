/** @type {import('next').NextConfig} */
const nextConfig = {
    distDir: "out",
    output: "export",
    images: {
        unoptimized: true,
    },
    basePath: "",
    assetPrefix: "",
    trailingSlash: true,
    outputFileTracingRoot: process.cwd(),
}

module.exports = nextConfig
