/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL || 'https://punkstats.com',
    exclude: ['*/signup', '*/dashboard', '*/login', '*/logout'],
    generateRobotsTxt: true,

    transform: async (config, path) => {
        // Assign priority based on the path
        return {
            loc: path, // The URL
            changefreq: 'daily',
            priority: path === '/' ? 1.0 : 0.7, // Higher priority for home page
            lastmod: new Date().toISOString(),
        };
    },

    robotsTxtOptions: {
        policies: [
            {
                userAgent: '*', // Applies to all user agents
                allow: '/', // Allows crawling the site
                disallow: ['/signup', '/dashboard', '/privacy', '/login', '/login/*', '/logout'], // Disallows specific paths
            },
        ],
    },
}
