shader_type canvas_item;
render_mode unshaded;
uniform float tilt_x : hint_range(-1.0,1.0) = 0.0;
uniform float tilt_y : hint_range(-1.0,1.0) = 0.0;
uniform float flip_y : hint_range(0.0,3.141593) = 0.0;
uniform sampler2D back_texture : source_color, filter_nearest;
void fragment() {
	vec2 uv=UV;
	float facing=cos(flip_y);
	float width=max(.035,abs(facing));
	uv.x=(uv.x-.5)/width+.5;
	uv.x+=(uv.y-.5)*tilt_y*.045;
	uv.y+=(uv.x-.5)*tilt_x*.045;
	vec4 tex;
	if(facing<0.0){tex=texture(back_texture,vec2(1.0-uv.x,uv.y));}
	else {tex=texture(TEXTURE,uv);}
	float inside=step(0.0,uv.x)*step(uv.x,1.0)*step(0.0,uv.y)*step(uv.y,1.0);
	float light=1.0+(uv.x-.5)*tilt_y*.3-(uv.y-.5)*tilt_x*.2;
	COLOR=vec4(tex.rgb*light,tex.a*inside);
}
