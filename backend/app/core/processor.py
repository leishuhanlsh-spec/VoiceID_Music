"""
音频处理器（占位）。

后续实现：基于 librosa 的加载、重采样；集成人声/伴奏分离（如 demucs、spleeter 等）。
"""

from pathlib import Path
from typing import Tuple

# 占位类，不依赖 librosa 等，便于框架先跑通


class Processor:
    """
    音频处理：加载、重采样、人声分离等。
    当前为占位实现，具体逻辑待后续开发。
    """

    def load_audio(self, path: Path) -> Tuple[object, int]:
        """
        加载音频文件，返回 (波形数据, 采样率)。
        占位：未实现。
        """
        raise NotImplementedError("音频加载待实现")

    def separate_vocal(self, path: Path, output_dir: Path) -> Path:
        """
        人声/伴奏分离，返回人声文件路径。
        占位：未实现。
        """
        raise NotImplementedError("人声分离待实现")
