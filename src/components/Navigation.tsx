import React from 'react';
import {
  BookOpen,
  CalendarCheck,
  Compass,
  HelpCircle,
  Home,
  Info,
  Layers,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { appConfig } from '../config/appConfig';
import type { NavDestination, SecondaryRoute } from '../types/curriculum';

interface NavigationProps {
  activeTab: NavDestination;
  secondaryRoute: SecondaryRoute;
  editorMode: boolean;
  onSelectTab: (tab: NavDestination) => void;
  onSelectSecondary: (route: SecondaryRoute) => void;
  onToggleEditorMode: () => void;
}

const navItems: { id: NavDestination; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'caminho', label: 'Meu caminho', icon: Compass },
  { id: 'aulas', label: 'Aulas', icon: BookOpen },
  { id: 'materiais', label: 'Materiais', icon: Layers },
  { id: 'progresso', label: 'Progresso', icon: CalendarCheck },
];

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  secondaryRoute,
  editorMode,
  onSelectTab,
  onSelectSecondary,
  onToggleEditorMode,
}) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        aria-label="Navegação principal"
        className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-[#111111] border-r border-[#F0ECE5]/10 z-30"
      >
        <div className="px-6 py-6 border-b border-[#F0ECE5]/8">
          <button
            type="button"
            onClick={() => {
              onSelectSecondary(null);
              onSelectTab('inicio');
            }}
            className="text-left focus-visible:outline-2 rounded-lg cursor-pointer"
          >
            <span className="font-display text-lg font-medium text-[#F0ECE5] leading-snug block">
              {appConfig.productName}
            </span>
          </button>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = !secondaryRoute && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSecondary(null);
                  onSelectTab(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#181818] text-[#C9A84C] border border-[#C9A84C]/30'
                    : 'text-[#B9B3A8] hover:text-[#F0ECE5] hover:bg-[#181818]/60 border border-transparent'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-5 mt-5 border-t border-[#F0ECE5]/8 space-y-1">
            <button
              type="button"
              onClick={() => onSelectSecondary('orientacao')}
              aria-current={secondaryRoute === 'orientacao' ? 'page' : undefined}
              className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl flex items-center gap-3 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                secondaryRoute === 'orientacao'
                  ? 'bg-[#181818] text-[#C9A84C] border border-[#C9A84C]/30'
                  : 'text-[#B9B3A8] hover:text-[#F0ECE5] hover:bg-[#181818]/60 border border-transparent'
              }`}
            >
              <Info className="w-4 h-4 shrink-0" />
              <span>Orientação inicial</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectSecondary('seguranca')}
              aria-current={secondaryRoute === 'seguranca' ? 'page' : undefined}
              className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl flex items-center gap-3 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                secondaryRoute === 'seguranca'
                  ? 'bg-[#181818] text-[#C9A84C] border border-[#C9A84C]/30'
                  : 'text-[#B9B3A8] hover:text-[#F0ECE5] hover:bg-[#181818]/60 border border-transparent'
              }`}
            >
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Segurança e cuidados</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectSecondary('ajuda')}
              aria-current={secondaryRoute === 'ajuda' ? 'page' : undefined}
              className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl flex items-center gap-3 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                secondaryRoute === 'ajuda'
                  ? 'bg-[#181818] text-[#C9A84C] border border-[#C9A84C]/30'
                  : 'text-[#B9B3A8] hover:text-[#F0ECE5] hover:bg-[#181818]/60 border border-transparent'
              }`}
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>Ajuda e informações</span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-[#F0ECE5]/8">
          <button
            type="button"
            onClick={onToggleEditorMode}
            aria-pressed={editorMode}
            className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${
              editorMode
                ? 'bg-[#C9A84C]/15 text-[#C9A84C] border border-[#C9A84C]/40'
                : 'bg-[#181818] text-[#8C867C] hover:text-[#F0ECE5] border border-[#F0ECE5]/10'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              <span>Modo Editor</span>
            </span>
            <span>{editorMode ? 'Ativo' : 'Oculto'}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Header (non-fixed so mobile fixed chrome stays <= 15%) */}
      <header className="lg:hidden border-b border-[#F0ECE5]/10 bg-[#0B0B0B] px-4 py-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            onSelectSecondary(null);
            onSelectTab('inicio');
          }}
          className="text-left min-w-0 cursor-pointer"
        >
          <span className="font-display text-base font-medium text-[#F0ECE5] truncate block">
            {appConfig.productName}
          </span>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onSelectSecondary('seguranca')}
            aria-label="Segurança e cuidados"
            className={`min-h-[44px] min-w-[44px] px-2.5 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
              secondaryRoute === 'seguranca'
                ? 'bg-[#181818] text-[#C9A84C]'
                : 'text-[#B9B3A8] hover:text-[#F0ECE5]'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onSelectSecondary('ajuda')}
            aria-label="Ajuda e informações"
            className={`min-h-[44px] min-w-[44px] px-2.5 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
              secondaryRoute === 'ajuda'
                ? 'bg-[#181818] text-[#C9A84C]'
                : 'text-[#B9B3A8] hover:text-[#F0ECE5]'
            }`}
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation (5 destinations) */}
      <nav
        aria-label="Navegação inferior"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#121212]/95 backdrop-blur-md border-t border-[#F0ECE5]/12 pb-safe"
      >
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = !secondaryRoute && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSecondary(null);
                  onSelectTab(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-1 px-1 transition-colors cursor-pointer ${
                  isActive ? 'text-[#C9A84C]' : 'text-[#8C867C] hover:text-[#F0ECE5]'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="text-[11px] font-medium leading-none truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
