import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  Loader2,
  Lock,
  MessageSquare,
  Save,
  Sparkles,
} from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

interface HiggsfieldModel {
  id: string;
  label: string;
  media_type: "image" | "video";
  aspect_ratios: string[];
  resolutions?: string[];
  durations?: number[];
  requires_image_url?: boolean;
  cost_note: string;
}

interface InboxMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: number;
}

export default function AdminStudioPage() {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem("bk_admin_token") || "");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [hfConfigured, setHfConfigured] = useState(false);
  const [models, setModels] = useState<HiggsfieldModel[]>([]);
  const [slots, setSlots] = useState<Record<string, string>>({});
  const [messages, setMessages] = useState<InboxMessage[]>([]);

  const [selectedModel, setSelectedModel] = useState("");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [prompt, setPrompt] = useState(
    "Cinematic futuristic 3D digital data environment on deep midnight navy canvas, floating frosted-glass planes, restrained electric blue and violet volumetric light rays, no text."
  );
  const [imageUrl, setImageUrl] = useState("");
  const [confirmPaid, setConfirmPaid] = useState(false);
  const [jobId, setJobId] = useState<string | null>(null);
  const [jobStatus, setJobStatus] = useState<string | null>(null);
  const [assetUrls, setAssetUrls] = useState<string[]>([]);
  const [targetSlot, setTargetSlot] = useState("project-datasphere");
  const [studioNotice, setStudioNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadDashboard = async (activeToken: string) => {
    try {
      const [cfgResp, msgResp] = await Promise.all([
        fetch("/api/admin/higgsfield/config", {
          headers: { Authorization: `Bearer ${activeToken}` },
        }),
        fetch("/api/admin/messages", {
          headers: { Authorization: `Bearer ${activeToken}` },
        }),
      ]);
      if (cfgResp.status === 401) {
        sessionStorage.removeItem("bk_admin_token");
        setToken("");
        return;
      }
      if (cfgResp.ok) {
        const cfg = await cfgResp.json();
        setHfConfigured(Boolean(cfg.higgsfield_configured));
        setModels(cfg.models || []);
        setSlots(cfg.slots || {});
        if (cfg.models?.length && !selectedModel) {
          setSelectedModel(cfg.models[0].id);
        }
      }
      if (msgResp.ok) {
        const msgData = await msgResp.json();
        setMessages(msgData.messages || []);
      }
    } catch {
      setStudioNotice("Could not reach backend admin endpoints.");
    }
  };

  useEffect(() => {
    if (token) {
      loadDashboard(token);
    }
  }, [token]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const resp = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        setAuthError(data.error || "Authentication failed.");
        return;
      }
      sessionStorage.setItem("bk_admin_token", data.token);
      setToken(data.token);
      setPassword("");
    } catch {
      setAuthError("Unable to reach backend authentication service.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    setStudioNotice(null);
    setBusy(true);
    setAssetUrls([]);
    try {
      const resp = await fetch("/api/admin/higgsfield/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          model_id: selectedModel,
          prompt,
          aspect_ratio: aspectRatio,
          image_url: imageUrl || undefined,
          confirm_paid_generation: confirmPaid,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        setStudioNotice(data.error || "Generation request failed.");
        setBusy(false);
        return;
      }
      setJobId(data.request_id);
      setJobStatus(data.status || "queued");
    } catch {
      setStudioNotice("Network error submitting generation.");
      setBusy(false);
    }
  };

  const pollStatus = async () => {
    if (!jobId) return;
    setBusy(true);
    try {
      const resp = await fetch(`/api/admin/higgsfield/status/${encodeURIComponent(jobId)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        setStudioNotice(data.error || "Failed to check status.");
        return;
      }
      setJobStatus(data.status);
      if (Array.isArray(data.asset_urls) && data.asset_urls.length > 0) {
        setAssetUrls(data.asset_urls);
      }
    } finally {
      setBusy(false);
    }
  };

  const saveAsset = async (url: string) => {
    setBusy(true);
    setStudioNotice(null);
    try {
      const resp = await fetch("/api/admin/higgsfield/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ asset_url: url, slot_key: targetSlot }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        setStudioNotice(data.error || "Failed saving asset.");
        return;
      }
      setStudioNotice(`Saved approved asset to ${data.saved_path}`);
    } finally {
      setBusy(false);
    }
  };

  const activeSpec = models.find((m) => m.id === selectedModel);

  return (
    <div className="min-h-screen bg-[#040711] text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-blue-300"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Public Portfolio</span>
            </Link>
            <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Admin Creative Studio &amp; Higgsfield Module
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Restricted owner-only console for Higgsfield AI generation &amp; contact inbox review.
            </p>
          </div>
          {token && (
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem("bk_admin_token");
                setToken("");
              }}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
            >
              Lock Studio
            </button>
          )}
        </div>

        {!token ? (
          <div className="glass-panel mx-auto mt-14 max-w-md rounded-3xl p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-white">
              Owner Authentication Required
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              API secrets remain strictly server-side so public visitors never trigger Higgsfield
              generation charges.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-passcode"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Server Admin Passcode
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Configured via ADMIN_STUDIO_PASSWORD"
                  className="w-full rounded-xl border border-slate-700 bg-[#050914] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
              {authError && <p className="text-xs text-rose-400">{authError}</p>}
              <button
                type="submit"
                disabled={authLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
              >
                <KeyRound className="h-4 w-4" />
                <span>{authLoading ? "Verifying..." : "Unlock Admin Studio"}</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Higgsfield Generator Panel */}
            <section className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-400" />
                  <h2 className="font-display text-xl font-bold text-white">
                    Higgsfield AI Asset Pipeline
                  </h2>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                    hfConfigured
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                  }`}
                >
                  {hfConfigured ? "HF_KEY Active (Server)" : "Offline Asset Mode (HF_KEY Unset)"}
                </span>
              </div>

              {!hfConfigured && (
                <div className="mt-4 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
                  Server environment variable <code className="font-mono">HF_KEY</code> is not set.
                  Pre-rendered local WebP &amp; MP4 portfolio visuals continue operating normally. To
                  enable live remote generation, add <code className="font-mono">HF_KEY</code> from{" "}
                  <a
                    href="https://open.higgsfield.ai/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="underline"
                  >
                    open.higgsfield.ai
                  </a>{" "}
                  on the backend.
                </div>
              )}

              <form onSubmit={handleGenerate} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate-300">
                    Official Higgsfield Model Endpoint
                  </label>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-[#050914] px-4 py-3 text-sm text-white"
                  >
                    {models.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label} ({m.id})
                      </option>
                    ))}
                  </select>
                  {activeSpec && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                      <span>{activeSpec.cost_note}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate-300">
                      Aspect Ratio
                    </label>
                    <select
                      value={aspectRatio}
                      onChange={(e) => setAspectRatio(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-[#050914] px-3 py-2.5 text-sm text-white"
                    >
                      {(activeSpec?.aspect_ratios || ["16:9", "1:1"]).map((ar) => (
                        <option key={ar} value={ar}>
                          {ar}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate-300">
                      Target Portfolio Slot
                    </label>
                    <select
                      value={targetSlot}
                      onChange={(e) => setTargetSlot(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-[#050914] px-3 py-2.5 text-sm text-white"
                    >
                      {Object.entries(slots).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {activeSpec?.requires_image_url && (
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate-300">
                      Source Keyframe Image URL
                    </label>
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full rounded-xl border border-slate-700 bg-[#050914] px-4 py-2.5 text-sm text-white"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate-300">
                    Generation Prompt
                  </label>
                  <textarea
                    rows={3}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-[#050914] px-4 py-3 text-sm text-white"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={confirmPaid}
                    onChange={(e) => setConfirmPaid(e.target.checked)}
                    className="mt-0.5 rounded border-slate-600 bg-slate-900 text-blue-600"
                  />
                  <span>
                    I understand submitting this job calls the official Higgsfield API and consumes
                    account credits.
                  </span>
                </label>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={busy || !hfConfigured || !confirmPaid}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    <span>Submit Generation</span>
                  </button>

                  {jobId && (
                    <button
                      type="button"
                      onClick={pollStatus}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-slate-200"
                    >
                      <span>Check Status ({jobStatus})</span>
                    </button>
                  )}
                </div>

                {studioNotice && (
                  <p className="rounded-xl border border-slate-700 bg-slate-900/90 p-3 text-xs text-slate-200">
                    {studioNotice}
                  </p>
                )}

                {assetUrls.length > 0 && (
                  <div className="space-y-3 border-t border-slate-800 pt-4">
                    <div className="flex items-center gap-2 text-xs text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Generation Completed</span>
                    </div>
                    {assetUrls.map((url) => (
                      <div key={url} className="rounded-xl border border-slate-800 bg-[#050914] p-3">
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 text-xs text-blue-300 underline"
                        >
                          <span>Preview Output</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => saveAsset(url)}
                          className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          <Save className="h-3.5 w-3.5" />
                          <span>Save to {slots[targetSlot]}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </form>
            </section>

            {/* Contact Submissions Inbox */}
            <section className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-violet-400" />
                <h2 className="font-display text-xl font-bold text-white">Contact Inbox</h2>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Recent verified submissions stored in SQLite.
              </p>

              <div className="mt-5 space-y-3">
                {messages.length === 0 ? (
                  <p className="rounded-2xl border border-slate-800 bg-[#050914] p-4 text-xs text-slate-400">
                    No messages recorded yet.
                  </p>
                ) : (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-2xl border border-slate-800 bg-[#050914] p-4 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-sm text-white">{m.name}</strong>
                        <span className="font-mono text-[10px] text-slate-500">{m.id}</span>
                      </div>
                      <p className="text-blue-300">{m.email}</p>
                      <p className="mt-2 font-medium text-slate-200">{m.subject}</p>
                      <p className="mt-1 leading-relaxed text-slate-400">{m.message}</p>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
