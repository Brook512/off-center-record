shader_type canvas_item;
render_mode unshaded, blend_premul_alpha;

// 材质受光：按控制图分区取粗糙度 / 高光 / 法线扰动 / 菲涅尔，对主灯有反应。
// 输出 alpha = 0，配合预乘 alpha 混合即为纯叠加。

#include "res://shaders/scene_common.gdshaderinc"

uniform sampler2D u_control : filter_nearest, repeat_disable;
uniform sampler2D u_noise : filter_linear_mipmap, repeat_enable;
uniform vec4 u_mat0 = vec4(0.85, 0.12, 0.40, 0.05);
uniform vec4 u_mat1 = vec4(0.62, 0.35, 0.25, 0.10);
uniform vec4 u_mat2 = vec4(0.62, 0.35, 0.25, 0.10);
uniform vec4 u_mat3 = vec4(0.85, 0.12, 0.40, 0.05);
uniform vec4 u_mat4 = vec4(0.85, 0.12, 0.40, 0.05);
uniform vec3 u_lampPos = vec3(0.0, 0.0, 1.0);
uniform vec3 u_lampColor = vec3(1.0, 1.0, 1.0);
uniform float u_lampOn = 1.0;
uniform vec2 u_view = vec2(0.0, 0.0);

void fragment() {
	vec2 p = UV * u_canvas;
	float zone = floor(texture(u_control, UV).r * 255.0 + 0.5);
	if (zone < 0.5) {
		COLOR = vec4(0.0, 0.0, 0.0, 0.0);
	} else {
		vec4 m = u_mat0;
		if (zone > 0.5) { m = u_mat1; }
		if (zone > 1.5) { m = u_mat2; }
		if (zone > 2.5) { m = u_mat3; }
		if (zone > 3.5) { m = u_mat4; }
		vec2 nuv = p / 512.0;
		float e = 1.0 / 512.0;
		float n0 = texture(u_noise, nuv).g;
		float nx = texture(u_noise, nuv + vec2(e, 0.0)).g;
		float ny = texture(u_noise, nuv + vec2(0.0, e)).g;
		vec3 n = normalize(vec3((n0 - nx) * m.z * 12.0, (n0 - ny) * m.z * 12.0, 1.0));
		vec3 L = normalize(vec3(u_lampPos.xy - p, 320.0));
		vec3 V = normalize(vec3(u_view, 1.0));
		vec3 H = normalize(L + V);
		float shininess = mix(120.0, 6.0, m.x);
		float spec = pow(max(dot(n, H), 0.0), shininess) * m.y;
		float fresnel = m.w * pow(1.0 - max(dot(n, V), 0.0), 5.0);
		float fall = 1.0 / (1.0 + dot(p - u_lampPos.xy, p - u_lampPos.xy) / 140000.0);
		vec3 color = u_lampColor * (spec * 1.3 + fresnel * 0.8) * fall * u_lampPos.z * u_lampOn;
		COLOR = vec4(color, 0.0);
	}
}
