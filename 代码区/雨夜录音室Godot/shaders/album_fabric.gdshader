shader_type canvas_item;
render_mode unshaded;
uniform float ambient_time = 0.0;
uniform float strength : hint_range(0.0,1.0) = 1.0;
uniform float period = 12.0;
uniform float phase_offset = 0.0;
uniform float amplitude_uv = 0.004;
uniform float fixed_until = 0.1;
uniform float lower_edge = 0.95;

void fragment() {
    float weight = smoothstep(fixed_until,lower_edge,UV.y);
    float phase = ambient_time*6.283185/max(period,1.0)+phase_offset;
    float wind = sin(phase)*0.72+sin(phase*0.47+1.1)*0.28;
    vec2 sample_uv = UV - vec2(wind*amplitude_uv*weight*strength,0.0);
    if (sample_uv.x<0.0 || sample_uv.x>1.0) COLOR=vec4(0.0);
    else COLOR=texture(TEXTURE,sample_uv);
}
