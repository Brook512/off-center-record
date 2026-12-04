shader_type canvas_item;
render_mode unshaded;
uniform float angle = 0.0;
void fragment() {
    // Rotate the circular source before the TextureRect projects it to a platter.
    // The ellipse itself never rotates in screen space.
    vec2 centre = vec2(0.496, 0.504);
    vec2 p = UV - centre;
    float c = cos(angle), s = sin(angle);
    vec2 at = mat2(vec2(c, -s), vec2(s, c)) * p + centre;
    vec4 pixel = texture(TEXTURE, clamp(at, vec2(0.0), vec2(1.0)));
    float inside = step(0.0, at.x) * step(at.x, 1.0) * step(0.0, at.y) * step(at.y, 1.0);
    COLOR = pixel * inside;
}
