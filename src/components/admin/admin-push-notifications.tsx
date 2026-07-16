"use client";

import { Bell, BellOff, LoaderCircle, Send } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

type PushConfig = {
  configured: boolean;
  publicKey: string | null;
  subscriptionCount: number;
};

type ViewState = "loading" | "unsupported" | "unconfigured" | "denied" | "enabled" | "disabled" | "error";

function applicationServerKey(value: string) {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const bytes = window.atob(base64);
  return Uint8Array.from(bytes, (character) => character.charCodeAt(0));
}

async function getRegistration() {
  await navigator.serviceWorker.register("/admin-push-sw.js", { scope: "/" });
  return navigator.serviceWorker.ready;
}

export function AdminPushNotifications() {
  const [viewState, setViewState] = useState<ViewState>("loading");
  const [config, setConfig] = useState<PushConfig | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
        if (active) setViewState("unsupported");
        return;
      }

      try {
        const response = await fetch("/api/admin/push-subscriptions", { cache: "no-store" });
        if (!response.ok) throw new Error("Could not load notification settings");
        const nextConfig = (await response.json()) as PushConfig;
        if (!active) return;
        setConfig(nextConfig);

        if (!nextConfig.configured || !nextConfig.publicKey) {
          setViewState("unconfigured");
          return;
        }
        if (Notification.permission === "denied") {
          setViewState("denied");
          return;
        }

        const registration = await getRegistration();
        const subscription = await registration.pushManager.getSubscription();
        setViewState(subscription ? "enabled" : "disabled");
      } catch {
        if (active) setViewState("error");
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  async function enableNotifications() {
    if (!config?.publicKey) return;
    setBusy(true);
    setMessage("");

    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setViewState(permission === "denied" ? "denied" : "disabled");
        return;
      }

      const registration = await getRegistration();
      const existing = await registration.pushManager.getSubscription();
      const subscription = existing ?? await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: applicationServerKey(config.publicKey)
      });

      const response = await fetch("/api/admin/push-subscriptions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(subscription.toJSON())
      });
      if (!response.ok) {
        if (!existing) await subscription.unsubscribe();
        throw new Error("Subscription could not be saved");
      }

      setConfig((current) => current ? { ...current, subscriptionCount: Math.max(1, current.subscriptionCount) } : current);
      setViewState("enabled");
      setMessage("Notifications are active on this browser.");
    } catch {
      setViewState("error");
      setMessage("Notifications could not be enabled. Check the browser permission and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function disableNotifications() {
    setBusy(true);
    setMessage("");

    try {
      const registration = await getRegistration();
      const subscription = await registration.pushManager.getSubscription();
      if (subscription) {
        const response = await fetch("/api/admin/push-subscriptions", {
          method: "DELETE",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ endpoint: subscription.endpoint })
        });
        if (!response.ok) throw new Error("Subscription could not be removed");
        await subscription.unsubscribe();
      }
      setViewState("disabled");
      setMessage("Notifications are off on this browser.");
    } catch {
      setViewState("error");
      setMessage("Notifications could not be disabled. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function sendTest() {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/push-subscriptions/test", { method: "POST" });
      const result = (await response.json()) as { delivered?: boolean };
      if (!response.ok || !result.delivered) throw new Error("Test was not delivered");
      setMessage("Test sent. It should appear in your system notifications.");
    } catch {
      setMessage("The test notification was not delivered. Re-enable notifications and try again.");
    } finally {
      setBusy(false);
    }
  }

  const statusText = {
    loading: "Checking this browser...",
    unsupported: "This browser does not support web push notifications.",
    unconfigured: "Add the VAPID environment variables before enabling notifications.",
    denied: "Notifications are blocked. Allow them in this site's browser settings, then reload.",
    enabled: "New orders and website enquiries can notify this device even when the admin tab is closed.",
    disabled: "Enable notifications on each admin device where you want to receive alerts.",
    error: "The notification status could not be confirmed."
  }[viewState];

  return (
    <section className="mt-6 max-w-2xl border-t pt-6" aria-labelledby="push-notification-heading">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-primary">
          {viewState === "enabled" ? <Bell className="h-5 w-5" aria-hidden /> : <BellOff className="h-5 w-5" aria-hidden />}
        </span>
        <div>
          <h3 id="push-notification-heading" className="font-semibold">Admin device notifications</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{statusText}</p>
          {config?.subscriptionCount ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {config.subscriptionCount} saved {config.subscriptionCount === 1 ? "device" : "devices"} for your admin account.
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {viewState === "enabled" ? (
          <>
            <Button type="button" onClick={sendTest} disabled={busy}>
              {busy ? <LoaderCircle className="animate-spin" aria-hidden /> : <Send aria-hidden />}
              Send test
            </Button>
            <Button type="button" variant="outline" onClick={disableNotifications} disabled={busy}>
              Turn off on this device
            </Button>
          </>
        ) : (
          <Button
            type="button"
            onClick={enableNotifications}
            disabled={busy || !["disabled", "error"].includes(viewState)}
          >
            {busy ? <LoaderCircle className="animate-spin" aria-hidden /> : <Bell aria-hidden />}
            Enable notifications
          </Button>
        )}
      </div>
      {message ? <p className="mt-3 text-sm text-muted-foreground" role="status">{message}</p> : null}
    </section>
  );
}
