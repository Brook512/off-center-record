// All paths are relative to viewer/index.html.
export const models = {
  sampler: { file: '../models/sampler.glb', label: '海岸采样器', view: [0.29, 1.95, 0.96] },
  studio: { file: '../studio/studio.glb', label: '录音室', view: [0.33, 4.35, 5.55], target: [0, 1.42, 0], hfov: 50 },
  turntable: { file: '../studio/turntable.glb', label: '唱机', view: [0.2, 1.8, 1.2] },
  pedals: { file: '../studio/pedals.glb', label: '效果器', view: [0.2, 1.8, 1.2] },
  band: { file: '../instruments/band.glb', label: '乐器', view: [0.2, 1.8, 1.2] },
};

export const groups = {
  Cart_1:'碎拍', Cart_2:'放克', Cart_3:'分解', Cart_4:'齐奏', Cart_5:'切分',
  Cards:'卡牌堆', Tape:'磁带', Sampler_Surface:'机身面板',
  Knob:'音量旋钮', VU_Needle:'电平表指针', Tape_L:'左卷盘', Tape_R:'右卷盘',
  Key_1:'音轨键 1', Key_2:'音轨键 2', Key_3:'音轨键 3', Key_4:'音轨键 4', Key_5:'音轨键 5',
  Play:'播放键', Loop:'循环键', Record:'录制键', Playhead:'播放指针',
  Turntable:'唱机', Pedals:'效果器组', Desk:'录音桌', Room:'房间', Bay:'窗景', Furniture:'家具', Accessories:'摆件',
  Monitor_L:'左音箱', Monitor_R:'右音箱', Receiver:'接收机', DeskLight:'桌灯', Coffee:'咖啡杯',
  'Sea fig':'盆栽', 'Vinyl library':'唱片架', Lounge:'单人椅', 'Striped pillow':'条纹靠枕',
  Chassis:'机身', Platter:'转盘', Vinyl:'黑胶唱片', ArmBase:'唱臂基座', ArmSwing:'唱臂',
  ArmLift:'升降杆', Cartridge:'唱头', DeckControls:'唱机控制区', Pitch:'调速杆',
  RPM33:'33 转键', RPM45:'45 转键', StartStop:'启停键',
  Delay:'延迟', Reverb:'混响', Compressor:'压缩', Drive:'过载',
  DelaySwitch:'延迟开关', ReverbSwitch:'混响开关', CompressorSwitch:'压缩开关', DriveSwitch:'过载开关',
  CompressorKnob1:'压缩旋钮 1', CompressorKnob2:'压缩旋钮 2', DriveKnob1:'过载旋钮',
  DelayKnob1:'延迟旋钮 1', DelayKnob2:'延迟旋钮 2', ReverbKnob1:'混响旋钮 1',
  ReverbKnob2:'混响旋钮 2', ReverbKnob3:'混响旋钮 3',
  Drums:'鼓组', Bass:'贝斯', Keys:'键盘',
};
