shader_type canvas_item;
render_mode unshaded;
uniform sampler2D note_data : filter_nearest, repeat_disable;
uniform sampler2D pending_note_data : filter_nearest, repeat_disable;
uniform float pending_rows[7];
uniform float pending_drums[7];
uniform float pending_motion = 1.0;
uniform vec2 resolution = vec2(960.0, 448.0);
uniform float playhead = 0.0;
uniform float playing = 0.0;
uniform float selected = -1.0;
uniform float active_rows[7];
uniform float row_kinds[7];
uniform float voice_counts[7];
uniform float pending_voice_counts[7];
uniform float phrase_modes[7];
uniform float phrase_boundary = 1.0;
uniform float row_count = 7.0;
uniform float step_count = 64.0;
uniform float texels_per_step = 12.0;
uniform float pulse_steps = 4.0;
uniform float bar_boundaries[65];
uniform int bar_boundary_count = 5;
vec3 palette(float row) {
	if(row < 0.5) return vec3(0.82, 0.57, 0.96);
	if(row < 1.5) return vec3(1.0, 0.59, 0.33);
	if(row < 2.5) return vec3(0.35, 0.79, 0.97);
	if(row < 3.5) return vec3(0.78, 0.53, 0.95);
	if(row < 4.5) return vec3(0.48, 0.91, 0.77);
	if(row < 5.5) return vec3(0.95, 0.76, 0.43);
	return vec3(0.57, 0.68, 0.98);
}
float band(float y, float center, float width) {return 1.0-step(width,abs(y-center));}
void fragment() {
	vec2 px = floor(UV * resolution / 2.0) * 2.0;
	vec2 uv = px / resolution;
	float row = min(row_count - 1.0, floor(uv.y * row_count));
	float y = fract(uv.y * row_count);
	int ri = int(row);
	float active = active_rows[ri];
	float kind = row_kinds[ri];
	vec3 tint = palette(kind);
	if(kind > 1.5 && kind < 2.5) tint = vec3(.33,.85,.72);
	if(kind > 3.5 && kind < 4.5) tint = vec3(.78,.51,.91);
	vec3 col = mix(vec3(.065,.077,.12),vec3(.085,.095,.155),mod(row,2.0));
	col += tint * .025 * active;
	if(abs(row-selected)<.1) col += tint*.07;
	col += vec3(.025,.028,.045)*(1.0-step(1.5,mod(px.x,resolution.x/step_count)));
	float bar_start=0.0;
	float bar_line=0.0;
	for(int boundary=0;boundary<65;boundary++) {
		if(boundary>=bar_boundary_count) break;
		float at=bar_boundaries[boundary];
		bar_line=max(bar_line,1.0-step(2.0/resolution.x,abs(uv.x-at)));
		if(uv.x>=at) bar_start=at;
	}
	float pulse_distance=mod(max(0.0,uv.x-bar_start)*step_count,pulse_steps);
	col += vec3(.038,.04,.055)*(1.0-step(1.5*step_count/resolution.x,pulse_distance));
	col += vec3(.06,.06,.085)*bar_line;
	col += vec3(.09,.075,.12)*step(.98,y);
	// A phrase pair uses two physical rows, with complementary time windows.
	// The strip follows the audible arrangement; queued notes stay dashed.
	float phrase_mode=phrase_modes[ri];
	if(phrase_mode>.5) {
		float in_tail=step(phrase_boundary,uv.x);
		float in_window=phrase_mode>1.5 ? in_tail : 1.0-in_tail;
		col*=mix(.68,1.0,in_window);
		col+=tint*.38*in_window*step(.92,y)*(1.0-step(.95,y));
		col+=tint*.20*(1.0-step(2.0/resolution.x,abs(uv.x-phrase_boundary)));
	}
	float cells = step_count * texels_per_step;
	float tx=(floor(uv.x*cells)+.5)/cells;
	float note=0.0;
	float glow=0.0;
	float highlight=0.0;
	for(int voice=0;voice<16;voice++) {
		if(float(voice)>=voice_counts[ri]) break;
		vec4 data=texture(note_data,vec2(tx,(row*16.0+float(voice)+.5)/112.0));
		float pitch_y=.78-data.r*.56;
		float stripe=band(y,pitch_y,.035);
		if(kind>.5 && kind<1.5) stripe=band(y,.55,.07);
		float gap=data.g>.1 ? step(.15,fract(uv.x*cells)) : 1.0;
		note=max(note,stripe*data.a*gap*active);
		highlight=max(highlight,band(y,pitch_y-.018,.007)*stripe*data.a*gap*active);
		glow=max(glow,exp(-abs(y-pitch_y)*29.0)*data.a*active*.18);
	}
	float distance_head=abs(uv.x-playhead);
	float flash=exp(-distance_head*85.0)*playing;
	col+=tint*glow;
	col=mix(col,tint*(.85+flash*.35),note);
	col+=vec3(.24)*highlight;
	// Dashed amber is the requested next arrangement; solid notes remain audible.
	float ghost=0.0;
	for(int voice=0;voice<16;voice++) {
		if(float(voice)>=pending_voice_counts[ri]) break;
		vec4 waiting=texture(pending_note_data,vec2(tx,(row*16.0+float(voice)+.5)/112.0));
		float pending_y=.78-waiting.r*.56;
		float stripe=band(y,pending_y,.032);
		if(pending_drums[ri]>.5) stripe=band(y,.55,.07);
		ghost=max(ghost,stripe*waiting.a);
	}
	float dash=step(.36,fract(px.x/14.0-TIME*.25*pending_motion));
	float pending= pending_rows[ri];
	col=mix(col,vec3(1.0,.76,.39),ghost*dash*pending*.60);
	col+=vec3(.16,.09,.015)*pending*(1.0-step(.025,y))*dash;
	float line=1.0-step(1.2/resolution.x,distance_head);
	col+=vec3(1.0,.79,.48)*(line*.85+exp(-distance_head*300.0)*.25);
	COLOR=vec4(col,1.0);
}
