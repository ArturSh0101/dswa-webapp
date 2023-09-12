/** @type {import('next').NextConfig} */
const webpack = require('webpack');

module.exports = {
    webpack: (config, { isServer }) => {
        if (!isServer) {
            // Disable the 'fs' module for the client-side bundle
            config.resolve.fallback = {
                fs: false,
            };
            config.resolve.alias = {
                ...config.resolve.alias,
                child_process: 'empty-module', // Replace with the appropriate empty module or polyfill
            };

            // Add a ProvidePlugin to mock 'child_process' in client-side code
            config.plugins.push(
                new webpack.ProvidePlugin({
                    child_process: 'empty-module', // Replace with the appropriate empty module or polyfill
                })
            );
        }

        return config;
    },
};