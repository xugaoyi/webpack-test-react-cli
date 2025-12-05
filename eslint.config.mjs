import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import babelParser from "@babel/eslint-parser";

export default [
  // 应用推荐的 JavaScript 规则
  js.configs.recommended,

  // React 相关配置
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
        requireConfigFile: false,
        babelOptions: {
          presets: [
            ["babel-preset-react-app", false],
            "babel-preset-react-app/prod",
          ],
        },
      },
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        process: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        module: "readonly",
        require: "readonly",
        exports: "readonly",
        global: "readonly",
      },
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      // React 规则
      ...react.configs.recommended.rules,
      "react/react-in-jsx-scope": "off", // React 17+ 不需要导入 React
      "react/prop-types": "off", // 如果使用 TypeScript 可以关闭

      // React Hooks 规则
      ...reactHooks.configs.recommended.rules,

      // React Refresh 规则（开发环境）
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],

      // 其他规则
      "no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "no-console": "off", // 允许 console（开发环境）
    },
    settings: {
      react: {
        version: "detect", // 自动检测 React 版本
      },
    },
  },

  // 忽略文件
  {
    ignores: ["node_modules/**", "dist/**", "build/**", "config/**"],
  },
];
