/**
 *
 *
 * @returns {*}
 */
declare function getPackageInfo(): {
    name: string;
    version: string;
    description: string;
    main: string;
    types: string;
    scripts: {
        "generate-docs": string;
        build: string;
        "build-test": string;
        "eslint:fix": string;
        test: string;
    };
    files: string[];
    repository: {
        type: string;
        url: string;
    };
    keywords: string[];
    author: string;
    license: string;
    bugs: {
        url: string;
    };
    homepage: string;
    dependencies: {
        "@microsoft/tsdoc": string;
        axios: string;
        chai: string;
        "crypto-js": string;
        mocha: string;
        nock: string;
        papaparse: string;
        qs: string;
        rimraf: string;
        ws: string;
    };
    devDependencies: {
        "@types/chai": string;
        "@types/crypto-js": string;
        "@types/mocha": string;
        "@types/node": string;
        "@types/papaparse": string;
        "@types/qs": string;
        "@types/ws": string;
        eslint: string;
        "eslint-plugin-tsdoc": string;
        typedoc: string;
        typescript: string;
        "typescript-eslint": string;
    };
    engines: {
        node: string;
    };
    engineStrict: boolean;
};
/**
 *
 *
 * @returns {string}
 */
declare function getUserAgent(): string;
declare const _default: {
    getPackageInfo: typeof getPackageInfo;
    getUserAgent: typeof getUserAgent;
};
export default _default;
