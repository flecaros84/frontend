// spec/support/jasmine.mjs

export default {
  spec_dir: "src",
  spec_files: ["**/*.spec.js"],
  helpers: [
    "../spec/helpers/setupTestingLibrary.js"
  ],
  env: {
    stopSpecOnExpectationFailure: false,
    random: true,
    forbidDuplicateNames: true
  }
};