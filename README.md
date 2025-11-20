# React + Vite

このテンプレートは、ReactをViteで動作させるための最小限のセットアップを提供し、HMR（ホットモジュールリプレースメント）といくつかのESLintルールを含んでいます。

現在、2つの公式プラグインが利用可能です：

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) は [Babel](https://babeljs.io/) を使用してFast Refreshを実現します（[rolldown-vite](https://vite.dev/guide/rolldown)で使用する場合は [oxc](https://oxc.rs) を使用）。
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) は [SWC](https://swc.rs/) を使用してFast Refreshを実現します。

## React Compiler

このテンプレートでは、開発およびビルドのパフォーマンスへの影響を考慮して、React Compilerは有効になっていません。追加するには、[こちらのドキュメント](https://react.dev/learn/react-compiler/installation)を参照してください。

## ESLint設定の拡張

本番アプリケーションを開発する場合は、型認識可能なリントルールを有効にしたTypeScriptの使用を推奨します。TypeScriptと[`typescript-eslint`](https://typescript-eslint.io)をプロジェクトに統合する方法については、[TSテンプレート](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts)を確認してください。

