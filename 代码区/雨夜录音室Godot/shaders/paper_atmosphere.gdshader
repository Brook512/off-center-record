shader_type canvas_item;
render_mode unshaded;
uniform float rain_amount = .3;
uniform float motion = 1.0;
float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void fragment() {
    vec2 uv = UV;
    float time = TIME * motion;
    vec2 p = vec2(uv.x * 115.0 + uv.y*8.0, uv.y*26.0 + time*8.0);
    vec2 cell = floor(p);
    vec2 f = fract(p);
    float seed = hash(vec2(cell.x,0.0));
    float rain = (1.0-smoothstep(.018,.06,abs(f.x-.5)))*step(.77,f.y)*step(.66,seed);
    float rim = smoothstep(.3,.48,abs(uv.x-.5));
    float glow = exp(-length((uv-vec2(.12,.2))*vec2(1.0,1.4))*8.0);
    COLOR = vec4(mix(vec3(.65,.78,.93),vec3(1.0,.78,.43),glow),rain*rim*rain_amount*.45+glow*.075);
}
