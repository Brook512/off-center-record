shader_type canvas_item;
render_mode unshaded, blend_premul_alpha;

// 雨：只落在控制图 0 区；方向 = 材料包 rain.direction 与 flow 图各半。

#include "res://shaders/scene_common.gdshaderinc"

uniform sampler2D u_control : filter_nearest, repeat_disable;
uniform sampler2D u_depth : filter_linear, repeat_disable;
uniform sampler2D u_flow : filter_linear, repeat_disable;
uniform sampler2D u_noise : filter_linear_mipmap, repeat_enable;
uniform vec2 u_rainDir = vec2(-0.1191, 0.9929);
uniform float u_rainDensity = 0.6;
uniform float u_rainSpeed = 1.0;
uniform float u_rainMaxOpacity = 0.55;
uniform vec3 u_lampPos = vec3(0.0, 0.0, 1.0);
uniform vec3 u_lampColor = vec3(1.0, 1.0, 1.0);

float rainLayer(vec2 p, vec2 dir, float cell, float len, float speed, float seed, float t) {
	vec2 nrm = vec2(-dir.y, dir.x);
	float across = dot(p, nrm);
	float along = dot(p, dir);
	float id = floor(across / cell);
	float h = hash21(vec2(id, seed + u_seed));
	float h2 = hash21(vec2(id, seed + 7.0 + u_seed));
	float fall = along - t * speed * (0.75 + 0.5 * h2);
	float cyc = fract(fall / len + h);
	float fx = fract(across / cell);
	float width = smoothstep(0.30, 0.50, fx) * (1.0 - smoothstep(0.50, 0.70, fx));
	float body = smoothstep(0.0, 0.08, cyc) * (1.0 - smoothstep(0.55, 0.95, cyc));
	return body * width * step(0.45, h);
}

void fragment() {
	vec2 p = UV * u_canvas;
	float zone = floor(texture(u_control, UV).r * 255.0 + 0.5);
	if (zone > 0.5) {
		COLOR = vec4(0.0, 0.0, 0.0, 0.0);
	} else {
		float depth = texture(u_depth, UV).r;
		vec3 flow = texture(u_flow, UV).rgb;
		vec2 dir = normalize(mix(u_rainDir, flow.rg * 2.0 - 1.0, 0.5));
		float t = u_time * u_rainSpeed;
		float a = rainLayer(p, dir, 9.0, 90.0, 900.0, 11.0, t) * 0.55;
		if (u_quality < 1.5) { a += rainLayer(p, dir, 14.0, 140.0, 700.0, 23.0, t) * 0.45; }
		if (u_quality < 0.5) { a += rainLayer(p, dir, 22.0, 210.0, 520.0, 37.0, t) * 0.35; }
		if (u_quality < 1.5) {
			float jitter = texture(u_noise, vec2(p.x / 512.0, p.y / 512.0 + u_time * 0.6)).b;
			a *= mix(0.55, 1.0, jitter);
		}
		a *= mix(0.35, 1.0, depth) * u_rainDensity;
		float warm = 1.0 / (1.0 + dot(p - u_lampPos.xy, p - u_lampPos.xy) / 120000.0);
		vec3 tint = mix(vec3(0.78, 0.86, 0.98), u_lampColor, warm * 0.35);
		COLOR = vec4(tint * clamp(a, 0.0, 1.0) * u_rainMaxOpacity, 0.0);
	}
}
