/**
 * Cloudflare Worker 入口：只做一件事——把 www.502.pics 301 回主域，
 * 其余请求原样交给静态资源（dist）处理。
 */
interface Env {
	ASSETS: {
		fetch: (request: Request) => Promise<Response>;
	};
}

const CANONICAL_HOST = "502.pics";
const REDIRECT_HOSTS = new Set(["www.502.pics"]);

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		if (REDIRECT_HOSTS.has(url.hostname)) {
			url.hostname = CANONICAL_HOST;
			return Response.redirect(url.toString(), 301);
		}
		return env.ASSETS.fetch(request);
	},
};
