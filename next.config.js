/** @type {import('next').NextConfig} */
module.exports = {
    async redirects() {
        return [
            {source: '/product', destination: '/services', permanent: true},
            {source: '/pricing', destination: '/services', permanent: true},
        ];
    },
};
