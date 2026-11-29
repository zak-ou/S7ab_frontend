"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { getPage, getUnread, updateNotification, type Mutation } from "./api";
import { startNotifications } from "./realtime";
import type { Filter, InboxPage } from "./model";

function useInbox() {
  const cache = useRef(new Map<string, { expires: number; result: Promise<InboxPage> }>());
  const counter = useRef<Promise<void> | null>(null);
  const [count, setCount] = useState(0);
  const [revision, setRevision] = useState(0);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);

  const refreshCount = useCallback(() => {
    if (counter.current) return counter.current;
    counter.current = getUnread().then(data => setCount(data.count)).catch(() => {}).finally(() => { counter.current = null; });
    return counter.current;
  }, []);
  useEffect(() => {
    void refreshCount();
    window.addEventListener("focus", refreshCount);
    return () => window.removeEventListener("focus", refreshCount);
  }, [refreshCount]);

  const reconcile = useCallback(() => {
    cache.current.clear();
    setRevision(value => value + 1);
    return refreshCount();
  }, [refreshCount]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stop = startNotifications(() => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = undefined;
        // An existing count request may have started before the notification arrived.
        void Promise.resolve(counter.current).then(reconcile);
      }, 80);
    });
    return () => { clearTimeout(timer); stop(); };
  }, [reconcile]);

  const load = useCallback((filter: Filter, page: number, force = false) => {
    const key = filter + ":" + page;
    const entry = cache.current.get(key);
    if (!force && entry && entry.expires > Date.now()) return entry.result;
    const result = getPage(filter, page).catch(error => {
      if (cache.current.get(key)?.result === result) cache.current.delete(key);
      throw error;
    });
    if (cache.current.size >= 20) cache.current.clear();
    cache.current.set(key, { expires: Date.now() + 30000, result });
    return result;
  }, []);

  async function change(action: Mutation) {
    if (lock.current) return false;
    lock.current = true;
    setBusy(true);
    try {
      await updateNotification(action);
      await counter.current;
      await reconcile();
      return true;
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return { count, revision, busy, change, load, refreshCount };
}

const Inbox = createContext<ReturnType<typeof useInbox> | null>(null);
export function NotificationsProvider({ children }: { children: ReactNode }) {
  return <Inbox.Provider value={useInbox()}>{children}</Inbox.Provider>;
}
export function useNotifications() {
  const state = useContext(Inbox);
  if (!state) throw new Error("NotificationsProvider required");
  return state;
}

export function useNotificationPage(filter: Filter, page: number, enabled = true) {
  const { load, revision } = useNotifications();
  const [attempt, setAttempt] = useState(0);
  const key = `${filter}:${page}:${revision}:${attempt}`;
  const [result, setResult] = useState<{ key: string; data?: InboxPage; error?: Error }>();
  const retry = () => { void load(filter, page, true).catch(() => {}); setAttempt(value => value + 1); };

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    load(filter, page).then(data => { if (active) setResult({ key, data }); },
      error => { if (active) setResult({ key, error }); });
    return () => { active = false; };
  }, [enabled, filter, page, key, load]);

  return { ...(result?.key === key ? result : undefined), retry };
}
