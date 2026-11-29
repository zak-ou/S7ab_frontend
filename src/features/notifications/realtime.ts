import { Client } from "@stomp/stompjs";

const destination = "/user/queue/notifications";
const idPattern = /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i;

export function notificationSignal(value: string) {
  return idPattern.test(value) ? value : undefined;
}

export function startNotifications(sync: () => void) {
  let stopped = false;
  let client: Client | undefined;
  let retry: ReturnType<typeof setTimeout> | undefined;
  let renew: ReturnType<typeof setTimeout> | undefined;
  let delay = 1000;
  const controller = new AbortController();
  const seen = new Set<string>();

  function schedule(wait: number = delay) {
    if (stopped || retry) return;
    retry = setTimeout(() => { retry = undefined; void connect(); }, wait);
    if (wait) delay = Math.min(delay * 2, 30000);
  }

  async function connect() {
    if (stopped) return;
    try {
      const response = await fetch("/api/notifications/socket-ticket", {
        method: "POST", cache: "no-store", signal: controller.signal,
      });
      if (stopped || response.status === 401 || response.status === 403) return;
      if (!response.ok) { schedule(); return; }
      const { token, expiresAt, socketUrl } = await response.json();
      if (stopped) return;
      const url = new URL(socketUrl, window.location.href);
      if (url.protocol === "http:") url.protocol = "ws:";
      if (url.protocol === "https:") url.protocol = "wss:";
      const lifetime = Date.parse(expiresAt) - Date.now();
      if (!["ws:", "wss:"].includes(url.protocol) || !Number.isFinite(lifetime) || lifetime <= 0 ||
          typeof token !== "string" || !token) { schedule(); return; }
      const next = new Client({
        brokerURL: url.href, connectHeaders: { Authorization: "Bearer " + token },
        connectionTimeout: 8000, reconnectDelay: 0, heartbeatIncoming: 0, heartbeatOutgoing: 0,
        onConnect: () => {
          if (stopped) return;
          next.connectHeaders = {};
          delay = 1000;
          next.subscribe(destination, frame => {
            const id = notificationSignal(frame.body);
            if (stopped || !id || seen.has(id)) return;
            if (seen.size >= 256) seen.delete(seen.values().next().value!);
            seen.add(id);
            sync();
          });
          sync();
          renew = setTimeout(() => { void next.deactivate({ force: true }); }, Math.max(0, lifetime - 10000));
        },
        onWebSocketClose: () => {
          clearTimeout(renew);
          if (client === next) client = undefined;
          schedule();
        },
        onStompError: () => { void next.deactivate({ force: true }); },
      });
      client = next;
      next.activate();
    } catch {
      schedule();
    }
  }

  void connect();
  return () => {
    stopped = true;
    controller.abort();
    clearTimeout(renew);
    clearTimeout(retry);
    if (client) void client.deactivate({ force: true });
  };
}
