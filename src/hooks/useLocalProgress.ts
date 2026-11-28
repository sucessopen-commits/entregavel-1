import { useCallback, useEffect, useState } from 'react';
import type { ContinuityPlan, EaseRating, LocalProgressState } from '../types/curriculum';

const STORAGE_KEY = 'pratica_confianca_progresso_v1';

const defaultState: LocalProgressState = {
  onboardingCompleted: false,
  completedDays: [],
  lastVisitedDay: null,
  checkedItems: {},
  easeRatings: {},
  preferredReminderTime: '20:00',
  browserNotificationsEnabled: false,
  nightModeChecklist: [],
  continuityPlan: {
    daysPerWeek: 3,
    preferredPeriod: 'noite',
    focusTopic: 'Respiração e tensão',
  },
  updatedAt: new Date().toISOString(),
};

function sanitizeState(raw: unknown): LocalProgressState {
  if (!raw || typeof raw !== 'object') return defaultState;
  const parsed = raw as Partial<LocalProgressState>;

  const completedDays = Array.isArray(parsed.completedDays)
    ? Array.from(new Set(parsed.completedDays.filter((d) => typeof d === 'number' && d >= 1 && d <= 21))).sort(
        (a, b) => a - b
      )
    : [];

  const lastVisitedDay =
    typeof parsed.lastVisitedDay === 'number' && parsed.lastVisitedDay >= 1 && parsed.lastVisitedDay <= 21
      ? parsed.lastVisitedDay
      : null;

  const checkedItems: Record<number, number[]> = {};
  if (parsed.checkedItems && typeof parsed.checkedItems === 'object') {
    for (const [key, value] of Object.entries(parsed.checkedItems)) {
      const dayNum = Number(key);
      if (dayNum >= 1 && dayNum <= 21 && Array.isArray(value)) {
        checkedItems[dayNum] = value.filter((idx) => typeof idx === 'number' && idx >= 0 && idx < 10);
      }
    }
  }

  const easeRatings: Record<number, EaseRating> = {};
  if (parsed.easeRatings && typeof parsed.easeRatings === 'object') {
    for (const [key, value] of Object.entries(parsed.easeRatings)) {
      const dayNum = Number(key);
      if (
        dayNum >= 1 &&
        dayNum <= 21 &&
        (value === 'tranquilo' || value === 'moderado' || value === 'desafiador')
      ) {
        easeRatings[dayNum] = value;
      }
    }
  }

  const nightModeChecklist = Array.isArray(parsed.nightModeChecklist)
    ? parsed.nightModeChecklist.filter((idx) => typeof idx === 'number' && idx >= 0 && idx < 10)
    : [];

  const continuityPlan: ContinuityPlan = {
    daysPerWeek:
      parsed.continuityPlan &&
      typeof parsed.continuityPlan.daysPerWeek === 'number' &&
      parsed.continuityPlan.daysPerWeek >= 1 &&
      parsed.continuityPlan.daysPerWeek <= 7
        ? parsed.continuityPlan.daysPerWeek
        : defaultState.continuityPlan.daysPerWeek,
    preferredPeriod:
      parsed.continuityPlan?.preferredPeriod === 'manha' ||
      parsed.continuityPlan?.preferredPeriod === 'tarde' ||
      parsed.continuityPlan?.preferredPeriod === 'noite'
        ? parsed.continuityPlan.preferredPeriod
        : defaultState.continuityPlan.preferredPeriod,
    focusTopic: parsed.continuityPlan?.focusTopic || defaultState.continuityPlan.focusTopic,
  };

  return {
    onboardingCompleted: Boolean(parsed.onboardingCompleted),
    completedDays,
    lastVisitedDay,
    checkedItems,
    easeRatings,
    preferredReminderTime:
      typeof parsed.preferredReminderTime === 'string' && /^\d{2}:\d{2}$/.test(parsed.preferredReminderTime)
        ? parsed.preferredReminderTime
        : defaultState.preferredReminderTime,
    browserNotificationsEnabled: Boolean(parsed.browserNotificationsEnabled),
    nightModeChecklist,
    continuityPlan,
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
  };
}

export function useLocalProgress() {
  const [progress, setProgress] = useState<LocalProgressState>(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setProgress(sanitizeState(JSON.parse(saved)));
      }
      setStorageError(null);
    } catch {
      setStorageError(
        'Não foi possível acessar o armazenamento local deste navegador. Seu progresso pode não permanecer salvo ao recarregar.'
      );
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const persist = useCallback((updater: (prev: LocalProgressState) => LocalProgressState) => {
    setProgress((prev) => {
      const next: LocalProgressState = {
        ...updater(prev),
        updatedAt: new Date().toISOString(),
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setStorageError(null);
      } catch {
        setStorageError(
          'Não foi possível salvar no armazenamento local deste navegador. Verifique o espaço disponível ou permissões de privacidade.'
        );
      }
      return next;
    });
  }, []);

  const completeOnboarding = useCallback(() => {
    persist((prev) => ({ ...prev, onboardingCompleted: true }));
  }, [persist]);

  const markDayVisited = useCallback(
    (day: number) => {
      persist((prev) => ({
        ...prev,
        lastVisitedDay: day,
      }));
    },
    [persist]
  );

  const toggleDayComplete = useCallback(
    (day: number, explicitState?: boolean) => {
      persist((prev) => {
        const exists = prev.completedDays.includes(day);
        const shouldComplete = explicitState !== undefined ? explicitState : !exists;
        const completedDays = shouldComplete
          ? Array.from(new Set([...prev.completedDays, day])).sort((a, b) => a - b)
          : prev.completedDays.filter((d) => d !== day);

        return {
          ...prev,
          completedDays,
          lastVisitedDay: day,
        };
      });
    },
    [persist]
  );

  const toggleChecklistItem = useCallback(
    (day: number, index: number) => {
      persist((prev) => {
        const current = prev.checkedItems[day] || [];
        const updated = current.includes(index)
          ? current.filter((i) => i !== index)
          : [...current, index];

        return {
          ...prev,
          checkedItems: {
            ...prev.checkedItems,
            [day]: updated,
          },
        };
      });
    },
    [persist]
  );

  const setEaseRating = useCallback(
    (day: number, rating: EaseRating | null) => {
      persist((prev) => {
        const nextRatings = { ...prev.easeRatings };
        if (rating === null) {
          delete nextRatings[day];
        } else {
          nextRatings[day] = rating;
        }
        return {
          ...prev,
          easeRatings: nextRatings,
        };
      });
    },
    [persist]
  );

  const setPreferredReminderTime = useCallback(
    (time: string) => {
      persist((prev) => ({
        ...prev,
        preferredReminderTime: time,
      }));
    },
    [persist]
  );

  const setBrowserNotificationsEnabled = useCallback(
    (enabled: boolean) => {
      persist((prev) => ({
        ...prev,
        browserNotificationsEnabled: enabled,
      }));
    },
    [persist]
  );

  const toggleNightModeItem = useCallback(
    (index: number) => {
      persist((prev) => {
        const exists = prev.nightModeChecklist.includes(index);
        const nightModeChecklist = exists
          ? prev.nightModeChecklist.filter((i) => i !== index)
          : [...prev.nightModeChecklist, index];
        return {
          ...prev,
          nightModeChecklist,
        };
      });
    },
    [persist]
  );

  const updateContinuityPlan = useCallback(
    (partial: Partial<ContinuityPlan>) => {
      persist((prev) => ({
        ...prev,
        continuityPlan: {
          ...prev.continuityPlan,
          ...partial,
        },
      }));
    },
    [persist]
  );

  const resetAllProgress = useCallback(() => {
    const fresh: LocalProgressState = {
      ...defaultState,
      onboardingCompleted: true,
      updatedAt: new Date().toISOString(),
    };
    setProgress(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      setStorageError(null);
    } catch {
      setStorageError('Não foi possível limpar o armazenamento local deste navegador.');
    }
  }, []);

  // Compute recommended next day cleanly from actual completion history
  const nextRecommendedDay = (() => {
    for (let d = 1; d <= 21; d++) {
      if (!progress.completedDays.includes(d)) {
        return d;
      }
    }
    return 21;
  })();

  const currentLearningDay = progress.lastVisitedDay ?? nextRecommendedDay;

  return {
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
  };
}
