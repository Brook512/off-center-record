shader_type canvas_item;
uniform vec2 surface_size = vec2(1000.0, 600.0);
uniform vec2 lamp_a = vec2(0.2, 0.1);
uniform vec2 lamp_b = vec2(0.8, 0.1);
uniform float radius_px = 400.0;
uniform float strength = 0.65;
uniform bool interior = false;
float pool(vec2 at, vec2 source) {
    vec2 d = (at - source) * surface_size;
    float down = mix(0.26, 1.0, smoothstep(-40.0, 40.0, d.y));
    return exp(-dot(d,d)/(radius_px*radius_px))*down;
}
void fragment() {
    float light = clamp(pool(UV,lamp_a)+pool(UV,lamp_b),0.0,1.25) * strength;
    vec3 warm = vec3(1.0,0.52,0.16);
    vec3 base = COLOR.rgb;
    if(interior) base *= vec3(1.12,0.92,0.73);
    COLOR.rgb = base * (1.0 + light*vec3(0.82,0.43,0.08)) + warm*light*0.12;
}
