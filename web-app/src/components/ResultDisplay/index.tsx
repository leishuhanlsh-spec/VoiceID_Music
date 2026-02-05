/**
 * 结果展示 - AGENTSv1.0
 * Zustand 状态，结果展示提示进度（对比中、完成、失败），完成后展示结果
 */
import { useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
import { useAppStore, type ComparisonStatus } from '../../stores/appStore';

const COMPARISON_STATUS_TEXT: Record<ComparisonStatus, string> = {
  idle: '',
  comparing: '对比中',
  complete: '完成',
  failed: '失败',
};

export function ResultDisplay() {
  const [collapsed, setCollapsed] = useState(false);

  const comparisonStatus = useAppStore((s) => s.comparisonStatus);
  const comparisonResult = useAppStore((s) => s.comparisonResult);

  return (
    <div>
      <div className="font-bold text-black mb-2 flex items-center justify-between">
        <span className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4" aria-hidden />
          对比结果
          {comparisonStatus !== 'idle' && (
            <span
              className={`text-sm font-normal ${
                comparisonStatus === 'failed' ? 'text-red-600' : comparisonStatus === 'complete' ? 'text-green-700' : 'text-black/70'
              }`}
            >
              {COMPARISON_STATUS_TEXT[comparisonStatus]}
            </span>
          )}
        </span>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-1 text-sm font-medium hover:opacity-80 transition-opacity"
          aria-expanded={!collapsed}
        >
          {collapsed ? <>展开 <ChevronDown className="w-4 h-4" /></> : <>折叠 <ChevronUp className="w-4 h-4" /></>}
        </button>
      </div>
      {!collapsed && (
        <div className="p-4 rounded-lg border border-black/20 bg-black/5 min-h-[80px]">
          {comparisonStatus === 'complete' && comparisonResult ? (
            <div className="space-y-2">
              <p className="text-sm font-medium">
                相似度：<span className="font-bold">{(comparisonResult.similarity * 100).toFixed(0)}%</span>
              </p>
              <p className="text-sm font-medium">
                匹配：<span className="font-bold">{comparisonResult.match ? '是' : '否'}</span>
              </p>
              <p className="text-sm font-medium">
                置信度：<span className="font-bold">{comparisonResult.confidence}</span>
              </p>
            </div>
          ) : comparisonStatus === 'failed' ? (
            <p className="text-sm text-red-600">对比失败，请重试</p>
          ) : (
            <div className="flex items-center justify-center gap-2 min-h-[48px]">
              <BarChart3 className="w-8 h-8 text-black/40" aria-hidden />
              <span className="text-sm text-black/60">
                {comparisonStatus === 'comparing' ? '正在对比…' : '点击「开始对比」查看结果'}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
