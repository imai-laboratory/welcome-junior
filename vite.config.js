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
			options: { typeAware: true, typeCheck: true },
		},
		fmt: {
			singleQuote: true,
			tabWidth: 2,
			useTabs: true,
			printWidth: 80,
			sortPackageJson: false,
		},
		base: env.VITE_BASE_PATH,
		build: { copyPublicDir: false },
		plugins: lazyPlugins(() => [
			vue(),
			tailwindcss(),
			viteStaticCopy({
				targets: [
					{
						src: 'public/favicon.ico',
						dest: '.',
						rename: { stripBase: 1 },
					},
					{
						src: 'public/images/**/*',
						dest: './images',
						rename: { stripBase: 2 },
					},
					{
						src: 'public/past_images/demos_2024/**/*',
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
