"""
声纹特征提取器（占位）。

后续实现：MFCC/梅尔频谱 + 预训练模型（如 ECAPA-TDNN、Wav2Vec2）提取嵌入向量。
"""

from pathlib import Path
from typing import List, Literal

# 占位类，不依赖 torch/librosa，便于框架先跑通


class Extractor:
    """
    声纹特征提取：从音频或路径得到嵌入向量。
    当前为占位实现，具体逻辑待后续开发。
    """

    def extract(
        self,
        path: Path,
        quality_mode: Literal["fast", "accurate"] = "accurate",
    ) -> List[float]:
        """
        从音频文件提取声纹嵌入向量。
        占位：未实现，返回空列表。
        """
        _ = path, quality_mode
        return []

    def similarity(self, embedding_a: List[float], embedding_b: List[float]) -> float:
        """
        计算两段声纹向量的相似度（0-1），如余弦相似度。
        占位：未实现，返回 0.0。
        """
        _ = embedding_a, embedding_b
        return 0.0
