// spec/helpers/setupTestingLibrary.js

import * as matchers from "@testing-library/jest-dom/matchers";

// Jasmine no tiene expect.extend como Jest, así que adaptamos los matchers globalmente
beforeAll(() => {
  const jasmineExpect = global.expect;

  jasmine.addMatchers(
    Object.keys(matchers).reduce((acc, key) => {
      const matcher = matchers[key];
      if (typeof matcher === "function") {
        acc[key] = function () {
          return {
            compare(actual, ...expected) {
              const result = matcher(actual, ...expected);
              return {
                pass: result.pass,
                message: result.message(),
              };
            },
          };
        };
      }
      return acc;
    }, {})
  );
});
