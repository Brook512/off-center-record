shader_type canvas_item;
render_mode unshaded;
uniform float ambient_time = 0.0;
uniform float amount = 0.0;
float hash(float n) { return fract(sin(n * 91.17) * 43758.5453); }
void fragment() {
    vec2 px = UV * vec2(1920.0, 1080.0);
    float column = floor((px.x + px.y * 0.035) / 34.0);
    float seed = hash(column);
    float x = fract((px.x + px.y * 0.035) / 34.0);
    float y = mod(px.y + ambient_time * (100.0 + seed * 40.0) + seed * 270.0, 240.0);
    float streak = (1.0 - smoothstep(0.012, 0.04, abs(x - (0.18 + seed * 0.64))))
        * (1.0 - smoothstep(7.0, 14.0, y)) * step(0.34, seed);
    COLOR = vec4(0.72, 0.83, 0.96, streak * amount);
}
