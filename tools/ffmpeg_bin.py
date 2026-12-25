"""ffmpeg used by the tools: the one in the PATH, else the one bundled with imageio-ffmpeg (requirements.txt).
Usage as a script: ffmpeg_bin.py <ffmpeg arguments...>
"""
import shutil, subprocess, sys


def ffmpeg():
    found = shutil.which("ffmpeg")
    if found:
        return found
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


if __name__ == "__main__":
    sys.exit(subprocess.run([ffmpeg(), *sys.argv[1:]]).returncode)
