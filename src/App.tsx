import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import { appConfig } from './config/appConfig';
import { HomeView } from './components/HomeView';
import { LessonDetailView } from './components/LessonDetailView';
import { LibraryView } from './components/LibraryView';
import { MaterialsView } from './components/MaterialsView';
import { Navigation } from './components/Navigation';
import { OnboardingView } from './components/OnboardingView';
import { PathView } from './components/PathView';
import { ProgressView } from './components/ProgressView';
import { HelpView, SafetyView } from './components/SafetyAndHelpView';
import { useLocalProgress } from './hooks/useLocalProgress';
import type { NavDestination, SecondaryRoute } from './types/curriculum';
import { showDiscreetNotification } from './utils/calendarReminder';

export default function App() {
  const {
    progress,
    isLoaded,
    storageError,
    nextRecommendedDay,
    currentLearningDay,
    completeOnboarding,
    markDayVisited,
    toggleDayComplete,
    toggleChecklistItem,
    setEaseRating,
    setPreferredReminderTime,
    setBrowserNotificationsEnabled,
    toggleNightModeItem,
    updateContinuityPlan,
    resetAllProgress,
  } = useLocalProgress();

  const [activeTab, setActiveTab] = useState<NavDestination>('inicio');
  const [secondaryRoute, setSecondaryRoute] = useState<SecondaryRoute>(null);
  const [selectedLessonDay, setSelectedLessonDay] = useState<number | null>(null);
  const [materialsSection, setMaterialsSection] = useState<
    'alimentacao' | 'tranquilidade' | 'modo-noite' | 'continuidade'
  >('alimentacao');
  const [editorMode, setEditorMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('editor') === '1';
    }
    return false;
  });

  const lastNotifiedDateRef = useRef<string | null>(null);

  // Honest in-app browser notification check while the app tab remains open
  useEffect(() => {
    if (!progress.browserNotificationsEnabled) return;

    const checkReminderTime = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const todayKey = now.toISOString().slice(0, 10);

      if (
        `${hh}:${mm}` === progress.preferredReminderTime &&
        lastNotifiedDateRef.current !== todayKey
      ) {
        lastNotifiedDateRef.current = todayKey;
        showDiscreetNotification(appConfig.productName);
      }
    };

    checkReminderTime();
    const interval = window.setInterval(checkReminderTime, 30000);
    return () => window.clearInterval(interval);
  }, [progress.browserNotificationsEnabled, progress.preferredReminderTime]);

  const openLesson = (day: number) => {
    setSecondaryRoute(null);
    setSelectedLessonDay(day);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectTab = (tab: NavDestination) => {
    setSecondaryRoute(null);
    setSelectedLessonDay(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectSecondary = (route: SecondaryRoute) => {
    setSelectedLessonDay(null);
    setSecondaryRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenMaterialsSection = (
    section: 'alimentacao' | 'tranquilidade' | 'modo-noite' | 'continuidade'
  ) => {
    setSecondaryRoute(null);
    setSelectedLessonDay(null);
    setMaterialsSection(section);
    setActiveTab('materiais');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const viewKey = selectedLessonDay
    ? `lesson-${selectedLessonDay}`
    : secondaryRoute
      ? `secondary-${secondaryRoute}`
      : `tab-${activeTab}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0B] text-[#F0ECE5]">
        <Navigation
          activeTab={activeTab}
          secondaryRoute={secondaryRoute}
          editorMode={editorMode}
          onSelectTab={handleSelectTab}
          onSelectSecondary={handleSelectSecondary}
          onToggleEditorMode={() => setEditorMode((prev) => !prev)}
        />

        <main className="lg:pl-64">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 pb-24 lg:pb-12">
            {/* Editor Mode Active Banner */}
            {editorMode && (
              <div className="mb-6 rounded-xl bg-[#1D1910] border border-[#C9A84C]/50 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-[#C9A84C] font-medium">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>
                    Modo Editor ativo: exibindo espaços reservados de mídia, revisão profissional e integrações pendentes.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setEditorMode(false)}
                  className="text-xs font-semibold text-[#F0ECE5] hover:text-[#C9A84C] underline min-h-[36px] cursor-pointer"
                >
                  Voltar para visualização do cliente
                </button>
              </div>
            )}

            {/* Local Storage Error State */}
            {storageError && (
              <div
                role="alert"
                className="mb-6 rounded-xl bg-[#241616] border border-red-400/40 px-4 py-3 text-sm text-red-100"
              >
                {storageError}
              </div>
            )}

            {/* Loading State on initial hydration */}
            {!isLoaded ? (
              <div className="py-16 text-center text-sm text-[#B9B3A8]">
                Carregando seu roteiro de aprendizagem...
              </div>
            ) : (
              <motion.div
                key={viewKey}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                {selectedLessonDay !== null ? (
                  <LessonDetailView
                    day={selectedLessonDay}
                    progress={progress}
                    editorMode={editorMode}
                    onBack={() => {
                      setSelectedLessonDay(null);
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                    onMarkVisited={markDayVisited}
                    onToggleComplete={(d) => toggleDayComplete(d)}
                    onToggleChecklistItem={toggleChecklistItem}
                    onSetEaseRating={setEaseRating}
                    onNavigateDay={(nextDay) => openLesson(nextDay)}
                    onOpenSafety={() => handleSelectSecondary('seguranca')}
                    onFinishDay21={() => handleSelectTab('progresso')}
                  />
                ) : secondaryRoute === 'orientacao' ? (
                  <OnboardingView
                    alreadyCompleted={progress.onboardingCompleted}
                    onCompleteAndStart={() => {
                      completeOnboarding();
                      openLesson(1);
                    }}
                    onOpenSafety={() => handleSelectSecondary('seguranca')}
                    onBackHome={() => handleSelectTab('inicio')}
                  />
                ) : secondaryRoute === 'seguranca' ? (
                  <SafetyView onBack={() => handleSelectSecondary(null)} />
                ) : secondaryRoute === 'ajuda' ? (
                  <HelpView
                    editorMode={editorMode}
                    onToggleEditorMode={() => setEditorMode((prev) => !prev)}
                    onBack={() => handleSelectSecondary(null)}
                    onOpenSafety={() => handleSelectSecondary('seguranca')}
                  />
                ) : activeTab === 'inicio' ? (
                  <HomeView
                    progress={progress}
                    currentLearningDay={currentLearningDay}
                    nextRecommendedDay={nextRecommendedDay}
                    onOpenLesson={openLesson}
                    onOpenOnboarding={() => handleSelectSecondary('orientacao')}
                    onOpenMaterialsSection={handleOpenMaterialsSection}
                    onOpenSafety={() => handleSelectSecondary('seguranca')}
                    onOpenPath={() => handleSelectTab('caminho')}
                  />
                ) : activeTab === 'caminho' ? (
                  <PathView
                    completedDays={progress.completedDays}
                    nextRecommendedDay={nextRecommendedDay}
                    editorMode={editorMode}
                    onOpenLesson={openLesson}
                  />
                ) : activeTab === 'aulas' ? (
                  <LibraryView
                    completedDays={progress.completedDays}
                    onOpenLesson={openLesson}
                  />
                ) : activeTab === 'materiais' ? (
                  <MaterialsView
                    activeSection={materialsSection}
                    progress={progress}
                    editorMode={editorMode}
                    onSelectSection={setMaterialsSection}
                    onToggleNightItem={toggleNightModeItem}
                    onUpdateContinuityPlan={updateContinuityPlan}
                    onOpenLibrary={() => handleSelectTab('aulas')}
                    onOpenSafety={() => handleSelectSecondary('seguranca')}
                  />
                ) : (
                  <ProgressView
                    progress={progress}
                    onOpenLesson={openLesson}
                    onToggleComplete={(d) => toggleDayComplete(d)}
                    onSetPreferredTime={setPreferredReminderTime}
                    onSetBrowserNotifications={setBrowserNotificationsEnabled}
                    onResetProgress={resetAllProgress}
                  />
                )}
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
