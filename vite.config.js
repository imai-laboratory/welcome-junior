import { defineConfig, loadEnv, lazyPlugins } from 'vite-plus';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import path from 'path';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
	// .env ファイル or process.env から読み込み
	const env = loadEnv(mode, process.cwd(), '');

	return {
		lint: {
			jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
			rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
			options: { typeAware: true, typeCheck: true },
		},
		fmt: {
			singleQuote: true,
			tabWidth: 2,
			useTabs: true,
			printWidth: 80,
			sortPackageJson: false,
			ignorePatterns: [
				'node_modules/',
				'package-lock.json',
				'.vscode/',
				'.idea/',
				'.DS_Store',
				'Thumbs.db',
				'tmp/',
				'temp/',
				'dist/',
			],
		},
		base: env.VITE_BASE_PATH,
		plugins: lazyPlugins(() => [
			vue(),
			tailwindcss(),
			viteStaticCopy({
				targets: [
					{
						src: 'public/past_images/**/*',
						dest: './images',
						rename: { stripBase: 2 },
					},
				],
			}),
		]),
		resolve: {
			alias: {
				'@': path.resolve(import.meta.dirname, './src'),
			},
		},
		server: {
			port: 3000,
		},
	};
});
