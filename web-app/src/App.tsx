/**
 * 声纹识曲（VoiceID Music）- 根组件
 * 深色渐变主题、黑色标题栏+渐变色字体、主内容区
 * 参考 empathyexperiment.com 的简洁配色与布局
 */
import { Home } from './pages/Home';

function App() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#be93c5] via-[#be93c5] to-[#7bc6cc] text-black"
      style={{ backgroundAttachment: 'fixed' }}
    >
      {/* 标题栏：黑色背景，字体渐变色（AGENTS：标题栏为黑色，字体为渐变色） */}
      <header className="sticky top-0 z-10 bg-black border-b border-white/10">
        <div className="container mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h1 className="text-xl font-semibold tracking-tight">
            <span className="bg-gradient-to-r from-[#e8c4ed] via-[#be93c5] to-[#7bc6cc] bg-clip-text text-transparent">
              声纹识曲
            </span>
            <span className="ml-2 text-sm font-normal bg-gradient-to-r from-[#be93c5] to-[#7bc6cc] bg-clip-text text-transparent opacity-90">
              VoiceID Music
            </span>
          </h1>
          <nav className="flex gap-4 text-sm" aria-label="主导航">
            <a
              href="#"
              className="bg-gradient-to-r from-[#be93c5] to-[#7bc6cc] bg-clip-text text-transparent font-medium underline underline-offset-2 hover:opacity-90 transition-opacity"
            >
              声纹对比
            </a>
            <span className="text-white/50" aria-hidden>
              歌手识别（敬请期待）
            </span>
          </nav>
        </div>
      </header>

      <Home />
    </div>
  );
}

export default App;
