/**
 * 波形图组件 - 占位，后续使用 wavesurfer.js 实现
 * 文字提示在方框外加粗，图标提示，折叠按钮可隐藏方框（AGENTS）
 */
import { useState } from 'react';
import { Activity, ChevronDown, ChevronUp } from 'lucide-react';

export function Waveform() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div>
      <div className="font-bold text-black mb-2 flex items-center justify-between">
        <span className="flex items-center gap-2">
          <Activity className="w-4 h-4" aria-hidden />
          波形预览
        </span>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-1 text-sm font-medium hover:opacity-80 transition-opacity"
          aria-expanded={!collapsed}
        >
          {collapsed ? (
            <>
              展开 <ChevronDown className="w-4 h-4" />
            </>
          ) : (
            <>
              折叠 <ChevronUp className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
      {!collapsed && (
        <div className="p-4 rounded-lg border border-black/20 bg-black/5 min-h-[80px] flex items-center justify-center gap-2">
          <Activity className="w-8 h-8 text-black/40" aria-hidden />
          <span className="text-sm text-black/60">波形预览区域</span>
        </div>
      )}
    </div>
  );
}
