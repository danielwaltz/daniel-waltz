import { danielwaltz } from "@danielwaltz/eslint-config";
import { withNuxt } from "./.nuxt/eslint.config.mjs";

export default withNuxt(danielwaltz()).removeRules(
  "vue/no-dollar-el",
  "vue/no-deprecated-html-elements",
  "vue/no-multiple-template-root",
);
