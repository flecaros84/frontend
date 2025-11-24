// karma.conf.js
const path = require("path");

module.exports = function (config) {
    config.set({
        frameworks: ["jasmine"],
        files: [
            "src/**/*.spec.js"
        ],
        preprocessors: {
            "src/**/*.spec.js": ["webpack"]
        },
        webpack: {
            mode: "development",
            module: {
                rules: [
                    {
                        test: /\.(js|jsx)$/,
                        exclude: /node_modules/,
                        use: {
                            loader: "babel-loader",
                            options: {
                                // ⚠️ Se asegura de que lea la configuración global
                                configFile: path.resolve(__dirname, "babel.config.json")
                            }
                        }
                    }
                ]
            },
            resolve: {
                extensions: [".js", ".jsx"]
            }
        },
        browsers: ["Chrome"],
        singleRun: false,
        autoWatch: false,
        reporters: ["progress","kjhtml"],
        files: [
            "src/**/*.spec.js",
            { pattern: "public/assets/img/**/*", watched: false, included: false, served: true, nocache: false }
        ],
        proxies: {
            "/assets/img/": "/base/public/assets/img/"
        },
    });
};
