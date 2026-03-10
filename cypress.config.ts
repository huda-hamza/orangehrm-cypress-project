import { defineConfig } from "cypress";

export default defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl:"https://opensource-demo.orangehrmlive.com/",
    viewportWidth:1440,
    viewportHeight:900,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});


