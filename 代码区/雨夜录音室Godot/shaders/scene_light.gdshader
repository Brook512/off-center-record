shader_type canvas_item;
render_mode unshaded, blend_premul_alpha;

// 光照：静态灯位图 + 主灯的锥体 / 光晕 / 闪烁。增益全部来自材料包 scene.light。

#include "res://shaders/scene_common.gdshaderinc"

uniform sampler2D u_lampmap : filter_linear, repeat_disable;
uniform sampler2D u_noise : filter_linear_mipmap, repeat_enable;
uniform vec3 u_lampPos = vec3(0.0, 0.0, 1.0);
uniform vec3 u_lampColor = vec3(1.0, 1.0, 1.0);
uniform float u_lampCone = 35.0;
uniform float u_lampFlicker = 0.0;
uniform float u_wickAmp = 0.08;
uniform float u_wickSpike = 0.92;
uniform float u_lampmapGain = 0.4;
uniform float u_coneGain = 0.85;
uniform float u_haloGain = 0.30;
uniform float u_haloFalloff = 130.0;

void fragment() {
	vec2 p = UV * u_canvas;
	vec3 color = texture(u_lampmap, UV).rgb * u_lampmapGain;
	vec2 d = p - u_lampPos.xy;
	float dist = length(d);
	float halfCone = radians(u_lampCone) * 0.5;
	float cone = 1.0 - smoothstep(halfCone, halfCone + 0.35, abs(atan(d.x, d.y)));
	float fall = 1.0 / (1.0 + dist * dist / 90000.0);
	float halo = exp(-dist / u_haloFalloff) * u_haloGain;
	float slow = texture(u_noise, vec2(u_time * 0.031 + u_seed * 0.13, 0.37)).r;
	float fast = texture(u_noise, vec2(u_time * 0.117 + u_seed * 0.29, 0.71)).g;
	float flicker = 1.0 + (slow - 0.5) * 2.0 * u_lampFlicker + (fast - 0.5) * 2.0 * u_wickAmp;
	flicker -= smoothstep(u_wickSpike, 1.0, fast) * 0.35;
	color += u_lampColor * u_lampPos.z * (cone * fall * u_coneGain + halo) * max(flicker, 0.0);
	COLOR = vec4(color, 0.0);
}
