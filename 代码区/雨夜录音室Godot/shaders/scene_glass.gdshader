shader_type canvas_item;
render_mode unshaded, blend_premul_alpha;

// 玻璃水痕：列哈希 + 间歇下滑，只在玻璃遮罩内。

#include "res://shaders/scene_common.gdshaderinc"

uniform sampler2D u_glass : filter_nearest, repeat_disable;
uniform sampler2D u_noise : filter_linear_mipmap, repeat_enable;

float trail(vec2 p, float t, float seed) {
	float cell = 46.0;
	float id = floor(p.x / cell);
	float h = hash21(vec2(id, seed + u_seed));
	float h2 = hash21(vec2(id, seed + 3.0 + u_seed));
	float cx = (id + 0.5) * cell + (h - 0.5) * cell * 0.6;
	float cyc = fract(t * (0.08 + 0.07 * h2) + h * 5.0);
	float slide = smoothstep(0.0, 0.3, cyc) * 0.55 + smoothstep(0.5, 0.9, cyc) * 0.45;
	float headY = mix(-40.0, u_canvas.y + 40.0, slide);
	float warp = (texture(u_noise, vec2(p.x / 512.0, (p.y + t * 20.0) / 512.0)).r - 0.5) * 14.0;
	float dx = abs(p.x - cx - warp);
	float body = (1.0 - smoothstep(1.2, 3.2, dx)) * step(p.y, headY) * exp(-(headY - p.y) / 90.0);
	float drop = 1.0 - smoothstep(2.0, 4.5, length(vec2(p.x - cx - warp, p.y - headY)));
	return clamp(body * 0.55 + drop, 0.0, 1.0);
}

void fragment() {
	vec2 p = UV * u_canvas;
	float mask = texture(u_glass, UV).r;
	if (mask < 0.5) {
		COLOR = vec4(0.0, 0.0, 0.0, 0.0);
	} else {
		float tr = trail(p, u_time, 41.0);
		if (u_quality < 1.5) { tr += trail(p * 1.7 + 13.0, u_time, 53.0) * 0.6; }
		COLOR = vec4(vec3(0.10, 0.13, 0.18) * clamp(tr, 0.0, 1.0), 0.0);
	}
}
