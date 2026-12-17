import { useEffect, useRef, useState } from "react";
import { isWorkEmail } from "@/lib/partner-profile";

export default function usePartnerEmail(address) {
  const email = address.trim().toLowerCase();
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [wait, setWait] = useState(0);
  const request = useRef(null);

  useEffect(() => {
    if (!wait) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  function reset(message = "") {
    request.current?.abort();
    request.current = null;
    setSent(false);
    setToken("");
    setBusy("");
    setWait(0);
    setCode("");
    setError(message);
  }

  async function run(action) {
    if (request.current || !isWorkEmail(email) || (action === "send" && wait)) return false;
    const controller = new AbortController();
    request.current = controller;
    setBusy(action);
    setError("");
    try {
      const response = await fetch("/api/partner-applications/email-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ action, email, code: action === "verify" ? code : undefined }),
      });
      const result = await response.json();
      if (controller.signal.aborted) return false;
      if (action === "send" && (response.ok || response.status === 429)) {
        setSent(true);
        setWait(result.retryAfter || 30);
        if (response.ok) setCode("");
      }
      if (!response.ok || !result.ok) {
        setError(result.error || "Please try again.");
        return false;
      }
      if (action === "verify" && result.token) {
        setToken(result.token);
        setCode("");
        return true;
      }
      return false;
    } catch {
      if (!controller.signal.aborted) setError("Could not reach the verification service. Please try again.");
      return false;
    } finally {
      if (request.current === controller) {
        request.current = null;
        setBusy("");
      }
    }
  }

  return {
    sent, code, token, busy, wait, error, reset,
    send: () => run("send"),
    verify: () => run("verify"),
    editCode(value) {
      setCode(value.replace(/\D/g, "").slice(0, 6));
      setError("");
    },
  };
}
