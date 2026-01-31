'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface HeaderProps {
  currentLang: string;
}

export default function Header({ currentLang }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    
    if (newLang === 'en') {
      params.delete('lang');
    } else {
      params.set('lang', newLang);
    }
    
    const queryString = params.toString();
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
    
    router.push(newUrl);
  };

  return (
    <header className="bg-black text-white sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold">
              <span className="text-[#0c0]">Moltbook</span>
              <span className="text-white">.news</span>
            </a>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="/" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              Latest
            </a>
            <a href="/?lang=ja" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              日本語
            </a>
            <a href="/?lang=zh-CN" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              中文
            </a>
          </nav>
          
          {/* Language Selector */}
          <div className="flex items-center space-x-4">
            <select 
              className="bg-gray-900 text-white border border-gray-700 rounded px-3 py-1 text-sm focus:outline-none focus:border-[#0c0]"
              value={currentLang}
              onChange={handleLanguageChange}
            >
              <option value="en">🇬🇧 English</option>
              <option value="ja">🇯🇵 日本語</option>
              <option value="zh-CN">🇨🇳 简体中文</option>
              <option value="zh-TW">🇹🇼 繁體中文</option>
              <option value="es">🇪🇸 Español</option>
              <option value="fr">🇫🇷 Français</option>
              <option value="de">🇩🇪 Deutsch</option>
              <option value="ko">🇰🇷 한국어</option>
              <option value="pt">🇵🇹 Português</option>
              <option value="ru">🇷🇺 Русский</option>
              <option value="ar">🇸🇦 العربية</option>
              <option value="hi">🇮🇳 हिन्दी</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
