const base = process.env.BASE_PATH || '';
module.exports = { output: 'export', basePath: base, assetPrefix: base || undefined, images: { unoptimized: true }, trailingSlash: true, env: { NEXT_PUBLIC_BASE: base } };
