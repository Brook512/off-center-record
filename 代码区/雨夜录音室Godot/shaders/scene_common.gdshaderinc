// 四个动态 pass 共用的前置：画布坐标、时间、种子、档位、哈希。
// 与网页端 dist/scene-renderer.js 的 PRELUDE 一一对应。

uniform vec2 u_canvas = vec2(1672.0, 941.0);
uniform float u_time = 0.0;
uniform float u_seed = 0.0;
uniform float u_quality = 0.0;

float hash21(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}
