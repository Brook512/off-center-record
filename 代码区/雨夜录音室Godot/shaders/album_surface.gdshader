shader_type canvas_item;
render_mode unshaded;

// This clock is owned by AlbumEnvironment, never TIME or the music beat.
uniform float ambient_time = 0.0;
uniform float strength : hint_range(0.0,1.0) = 1.0;
uniform int effect_kind = 0; // 1: local water material; 2: exterior rain
uniform vec2 source_size = vec2(2172.0,724.0);
uniform vec4 zone0 = vec4(0.0);
uniform vec4 zone1 = vec4(0.0);
uniform vec4 zone2 = vec4(0.0);
uniform vec4 zone3 = vec4(0.0);
uniform float amplitude_px = 0.6;
uniform float period = 15.0;
uniform float reflection_gain = 0.0;
uniform float rain_density = 0.15;

float region(vec2 p, vec4 r) {
    if (r.z <= 0.0 || r.w <= 0.0) return 0.0;
    vec2 d = min(p-r.xy,r.xy+r.zw-p);
    return smoothstep(0.0,10.0,min(d.x,d.y));
}
float hash(float n) { return fract(sin(n*127.1)*43758.5453); }
void fragment() {
    vec2 p = UV * source_size;
    float area = max(max(region(p,zone0),region(p,zone1)),max(region(p,zone2),region(p,zone3)));
    vec4 base = texture(TEXTURE,UV);
    if (strength > 0.0 && area > 0.0) {
        if (effect_kind == 1) {
            float phase = ambient_time * 6.283185 / max(period,1.0);
            float wave = sin(p.y*0.075-phase)*0.68 + sin(p.y*0.133+phase*0.61)*0.32;
            vec2 displaced = UV + vec2(wave*amplitude_px*area*strength/source_size.x,0.0);
            base = texture(TEXTURE,displaced);
            base.rgb *= 1.0 + reflection_gain * sin(phase+p.y*0.055) * area * strength;
        } else if (effect_kind == 2) {
            // Sparse physical rain: 1 px threads, about 110 px/s, only pane rectangles.
            float column = floor((p.x + p.y*0.035)/39.0);
            float seed = hash(column);
            float center = 4.0 + seed*28.0;
            float dx = abs(mod(p.x+p.y*0.035,39.0)-center);
            float cycle = mod(p.y + ambient_time*(95.0+seed*35.0)+seed*431.0,140.0);
            float drop = (1.0-smoothstep(0.25,1.05,dx)) * smoothstep(0.0,3.0,cycle) * (1.0-smoothstep(10.0,15.0,cycle));
            float alpha = drop * rain_density * area * strength;
            base.rgb = mix(base.rgb,vec3(0.66,0.78,0.88),alpha);
        }
    }
    COLOR = base;
}
