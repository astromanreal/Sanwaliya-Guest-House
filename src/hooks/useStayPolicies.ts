import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_POLICY_CONFIG } from '../data/siteData';
import { HouseRule, StayPolicyConfig } from '../types/site';

const STORAGE_KEY = 'sanwaliya_stay_policies_v1';

function loadInitialPolicies(): StayPolicyConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_POLICY_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StayPolicyConfig>;
    if (
      typeof parsed.checkInTime === 'string' &&
      typeof parsed.checkOutTime === 'string' &&
      Array.isArray(parsed.rules) &&
      parsed.rules.length > 0
    ) {
      return {
        checkInTime: parsed.checkInTime,
        checkOutTime: parsed.checkOutTime,
        earlyCheckInNote: parsed.earlyCheckInNote ?? DEFAULT_POLICY_CONFIG.earlyCheckInNote,
        lateCheckOutNote: parsed.lateCheckOutNote ?? DEFAULT_POLICY_CONFIG.lateCheckOutNote,
        advanceBookingNote: parsed.advanceBookingNote ?? DEFAULT_POLICY_CONFIG.advanceBookingNote,
        rules: parsed.rules,
        lastUpdated: parsed.lastUpdated ?? new Date().toISOString(),
      };
    }
  } catch {
    // Ignore storage parse failures and fall back to defaults
  }
  return DEFAULT_POLICY_CONFIG;
}

export function useStayPolicies() {
  const [policies, setPolicies] = useState<StayPolicyConfig>(loadInitialPolicies);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(policies));
    } catch {
      // Ignore quota errors
    }
  }, [policies]);

  const flashSaved = useCallback((message: string) => {
    setSavedNotice(message);
    window.setTimeout(() => {
      setSavedNotice((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const updateTimings = useCallback(
    (patch: Partial<Pick<StayPolicyConfig, 'checkInTime' | 'checkOutTime' | 'earlyCheckInNote' | 'lateCheckOutNote' | 'advanceBookingNote'>>) => {
      setPolicies((prev) => ({
        ...prev,
        ...patch,
        lastUpdated: new Date().toISOString(),
      }));
      flashSaved('Timings updated and saved locally for this demo.');
    },
    [flashSaved],
  );

  const updateRule = useCallback(
    (id: string, patch: Partial<Omit<HouseRule, 'id'>>) => {
      setPolicies((prev) => ({
        ...prev,
        rules: prev.rules.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        lastUpdated: new Date().toISOString(),
      }));
      flashSaved('House rule updated.');
    },
    [flashSaved],
  );

  const addRule = useCallback(
    (rule: Omit<HouseRule, 'id'>) => {
      const id = `rule-${Date.now()}`;
      setPolicies((prev) => ({
        ...prev,
        rules: [...prev.rules, { id, ...rule }],
        lastUpdated: new Date().toISOString(),
      }));
      flashSaved('New house rule added.');
    },
    [flashSaved],
  );

  const removeRule = useCallback(
    (id: string) => {
      setPolicies((prev) => ({
        ...prev,
        rules: prev.rules.filter((r) => r.id !== id),
        lastUpdated: new Date().toISOString(),
      }));
      flashSaved('House rule removed.');
    },
    [flashSaved],
  );

  const resetPolicies = useCallback(() => {
    setPolicies({
      ...DEFAULT_POLICY_CONFIG,
      lastUpdated: new Date().toISOString(),
    });
    flashSaved('Timings and house rules restored to defaults.');
  }, [flashSaved]);

  return {
    policies,
    savedNotice,
    updateTimings,
    updateRule,
    addRule,
    removeRule,
    resetPolicies,
  };
}
