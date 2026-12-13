shader_type canvas_item;
render_mode unshaded, blend_premul_alpha;

// 把动态层的 SubViewport 贴回舞台：预乘 alpha，alpha = 0 的像素即纯叠加。

void fragment() {
	COLOR = texture(TEXTURE, UV);
}
