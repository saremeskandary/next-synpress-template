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

    // Add allowedDevOrigins to fix cross-origin warning in tests
    allowedDevOrigins: ['127.0.0.1', 'localhost'],
}

module.exports = nextConfig
