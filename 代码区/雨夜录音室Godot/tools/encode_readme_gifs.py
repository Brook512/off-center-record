"""Encode continuous Godot captures for GitHub; never invent game animation.

python tools/encode_readme_gifs.py verification/readme-showcase/readme-r1 \
    --ffmpeg /path/to/ffmpeg --width 1280 --colors 160
Source PNG frames stay native 1920x1080. Only the README copies are downsampled.
"""
import argparse
import hashlib
import json
from pathlib import Path
import shutil
import subprocess

from PIL import Image

PROJECT = Path(__file__).resolve().parent.parent
REPO = PROJECT.parent.parent


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def encode(args):
    capture = Path(args.capture_directory).resolve()
    data = json.loads((capture / 'showcase-manifest.json').read_text(encoding='utf-8'))
    assert data['failures'] == 0
    ffmpeg = args.ffmpeg or shutil.which('ffmpeg')
    if not ffmpeg:
        import imageio_ffmpeg
        ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    output = REPO / 'docs/media'
    output.mkdir(parents=True, exist_ok=True)
    manifest = {'schema': 'rainy-night/readme-gifs/v1', 'runtime_sha256': data['runtime_sha256'],
                'capture_harness_sha256': data['capture_harness_sha256'], 'engine': data['engine'],
                'native_canvas': [1920, 1080], 'gif_is_silent': True,
                'capture_method': 'continuous actual Godot viewport frames with real press/release input',
                'playback_policy': 'All captured frames in original order at target capture FPS. No interpolation, staged screenshot tween, intentional speed-up or AI-generated gameplay.',
                'fixture_policy': data['fixture_policy'], 'clips': []}
    for clip in data['clips']:
        clip_dir = capture / clip['id']
        frames = sorted(clip_dir.glob('[0-9][0-9][0-9][0-9].png'))
        assert len(frames) == clip['frame_count']
        assert all(Image.open(frame).size == (1920, 1080) for frame in frames)
        assert [sha(frame) for frame in frames] == clip['frame_sha256']
        palette = clip_dir / 'readme-palette.png'
        target = output / (clip['id'] + '.gif')
        pattern = str(clip_dir / '%04d.png')
        base = [ffmpeg, '-hide_banner', '-loglevel', 'warning', '-y', '-framerate', str(clip['target_fps']), '-i', pattern]
        first = base + ['-vf', f'scale={args.width}:-1:flags=lanczos,palettegen=max_colors={args.colors}:stats_mode=diff', '-frames:v', '1', '-update', '1', str(palette)]
        second = base + ['-i', str(palette), '-lavfi', f'[0:v]scale={args.width}:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle', '-loop', '0', '-gifflags', '+transdiff', str(target)]
        subprocess.run(first, check=True)
        subprocess.run(second, check=True)
        with Image.open(target) as gif:
            duration = 0
            for index in range(gif.n_frames):
                gif.seek(index)
                duration += gif.info.get('duration', 0)
            dimensions = list(gif.size)
            frame_count = gif.n_frames
        assert frame_count == len(frames), 'Encoding dropped or invented frames'
        item = {'file': target.relative_to(REPO).as_posix(), 'sha256': sha(target), 'bytes': target.stat().st_size,
                'canvas': dimensions, 'frames': frame_count, 'duration_ms': duration,
                'native_capture_duration_seconds': clip['duration_seconds'],
                'description': clip['description'], 'actions': clip['actions'],
                'native_frame_directory_local_only': clip_dir.relative_to(PROJECT).as_posix(),
                'commands': [first, second]}
        manifest['clips'].append(item)
        print(f"{target.name}: {dimensions}, {frame_count} frames, {duration/1000:.2f}s, {target.stat().st_size/1048576:.2f} MiB")
    (output / 'gameplay-capture-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf-8')
    shutil.copy2(capture / 'showcase-manifest.json', output / 'gameplay-source-manifest.json')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('capture_directory')
    parser.add_argument('--ffmpeg')
    parser.add_argument('--width', type=int, default=1280)
    parser.add_argument('--colors', type=int, default=160)
    encode(parser.parse_args())
