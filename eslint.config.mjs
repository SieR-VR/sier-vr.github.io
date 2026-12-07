import nextVitals from "eslint-config-next/core-web-vitals";

const config = [...nextVitals, { ignores: [".yarn/**"] }];

export default config;
