/**
 * 主页面 - 界面顺序：上传区域 → 提取人声 → 处理选项 → 对比结果（AGENTS）
 */
import { AudioUpload } from '../../components/AudioUpload';
import { VocalExtraction } from '../../components/VocalExtraction';
import { Controls } from '../../components/Controls';
import { ResultDisplay } from '../../components/ResultDisplay';

export function Home() {
  return (
    <main className="container mx-auto px-4 py-6 space-y-6">
      <section aria-label="上传区域">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AudioUpload slot="A" label="音频 A" />
          <AudioUpload slot="B" label="音频 B" />
        </div>
      </section>
      <section aria-label="提取人声">
        <VocalExtraction />
      </section>
      <section aria-label="处理选项">
        <Controls />
      </section>
      <section aria-label="对比结果">
        <ResultDisplay />
      </section>
    </main>
  );
}
