/**
 * 控制面板 - AGENTSv1.0
 * 开始对比时通过 Zustand 更新对比状态（对比中 → 完成/失败）
 */
import { useAppStore } from '../../stores/appStore';

export function Controls() {
  const setComparisonStatus = useAppStore((s) => s.setComparisonStatus);
  const setComparisonResult = useAppStore((s) => s.setComparisonResult);

  const handleStartCompare = () => {
    setComparisonStatus('comparing');
    setComparisonResult(null);
    setTimeout(() => {
      setComparisonResult({
        similarity: 0.85,
        match: true,
        confidence: '高',
      });
      setComparisonStatus('complete');
    }, 1500);
  };

  return (
    <div>
      <p className="font-bold text-black mb-2">处理选项</p>
      <div className="p-4 flex flex-wrap items-center gap-4">
        <select className="rounded-lg border border-black/20 bg-white px-3 py-2 text-sm">
          <option value="fast">快速模式</option>
          <option value="accurate">精确模式</option>
        </select>
        <button type="button" className="btn-primary" onClick={handleStartCompare}>
          开始对比
        </button>
      </div>
    </div>
  );
}
