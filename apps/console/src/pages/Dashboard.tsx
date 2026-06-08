import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRightIcon } from "lucide-react";
import { useAuth } from "../lib/auth";
import { useApiQuery } from "../lib/useApiQuery";
import { toast } from "sonner";
import {
  Button,
  CopyCodeButton,
  EmptyState,
  InlineAction,
  MetricCard,
  Skeleton,
  StatusPill,
} from "@/design-system";

interface Stats {
  agents: number;
  sessions: number;
  environments: number;
  vaults: number;
  skills: number;
  model_cards: number;
  api_keys: number;
}

interface RecentSession {
  id: string;
  title: string;
  agent_id: string;
  status: string;
  created_at: string;
}

export function Dashboard() {
  const nav = useNavigate();
  const { user: _user } = useAuth();
  const [copied, setCopied] = useState<string | null>(null);

  // Headline cards + recent panel each ride their own TQ query so the
  // dashboard renders the parts it has — a flaky /v1/stats no longer
  // blocks the recent-sessions panel and vice versa. The previous
  // hand-rolled `Promise.all` + single `loading` boolean made one failure
  // hide both panels.
  const statsQuery = useApiQuery<Stats>("/v1/stats");
  const sessionsQuery = useApiQuery<{ data: RecentSession[] }>(
    "/v1/sessions",
    { limit: "5" },
  );
  const stats = statsQuery.data ?? null;
  const recentSessions = sessionsQuery.data?.data.slice(0, 5) ?? [];

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    toast.success("Copied");
    setTimeout(() => setCopied(null), 1600);
  };

  const stat = (label: string, value: number | undefined, to: string) => (
    <MetricCard key={label} onClick={() => nav(to)} label={label} value={value} />
  );

  const stats_ = [
    { label: "Agents", value: stats?.agents, to: "/agents" },
    { label: "Sessions", value: stats?.sessions, to: "/sessions" },
    { label: "Environments", value: stats?.environments, to: "/environments" },
    { label: "Vaults", value: stats?.vaults, to: "/vaults" },
    { label: "Skills", value: stats?.skills, to: "/skills" },
    { label: "Model Cards", value: stats?.model_cards, to: "/model-cards" },
  ];

  const cmd = "npx -y -p @openma/cli oma";
  const cmdGlobal = "npm i -g @openma/cli";
  const examplePrompt =
    "Use oma to create a research agent that monitors arXiv for new ML papers daily";

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="pl-3 pr-4 py-6 space-y-10">
        {/* Header */}
        <header>
          <h1 className="font-display text-[32px] leading-tight font-semibold tracking-tight text-fg">
            Get started with openma
          </h1>
          <p className="mt-1.5 text-[15px] text-fg-muted">
            Hand the platform to your agent — install the CLI, mint a key, point them at it.
          </p>
        </header>

        {/* Quickstart — single panel with three rows, no per-step cards */}
        <section className="border border-border rounded-lg overflow-hidden">
          {/* Step 1 */}
          <div className="grid md:grid-cols-[180px_1fr] gap-x-6 gap-y-2 p-5 md:p-6 border-b border-border">
            <div>
              <div className="font-mono text-[11px] tracking-wider text-brand">STEP 01</div>
              <div className="mt-1 font-medium text-fg text-[15px]">Install the CLI</div>
            </div>
            <div className="space-y-2.5 min-w-0">
              <p className="text-sm text-fg-muted">
                The <code className="font-mono text-[13px] text-fg">oma</code> CLI lets your
                agent (or you) drive the platform from the terminal.
              </p>
              <CopyCodeButton
                value={cmd}
                copied={copied === "cmd"}
                marker=">"
                onClick={() => copy(cmd, "cmd")}
              />
              <p className="text-[12px] text-fg-subtle">
                or globally:{" "}
                <InlineAction
                  onClick={() => copy(cmdGlobal, "cmd-global")}
                  className="font-mono text-fg-muted no-underline hover:no-underline hover:text-brand"
                >
                  {cmdGlobal}
                </InlineAction>
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid md:grid-cols-[180px_1fr] gap-x-6 gap-y-2 p-5 md:p-6 border-b border-border">
            <div>
              <div className="font-mono text-[11px] tracking-wider text-brand">STEP 02</div>
              <div className="mt-1 font-medium text-fg text-[15px]">Mint an API key</div>
            </div>
            <div className="space-y-2.5">
              <p className="text-sm text-fg-muted">
                Your agent needs this to authenticate. Keep it somewhere it can read.
              </p>
              <Button
                onClick={() => nav("/api-keys")}
              >
                Generate API key
                <ArrowRightIcon className="size-3.5" />
              </Button>
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid md:grid-cols-[180px_1fr] gap-x-6 gap-y-2 p-5 md:p-6">
            <div>
              <div className="font-mono text-[11px] tracking-wider text-brand">STEP 03</div>
              <div className="mt-1 font-medium text-fg text-[15px]">Hand it the reins</div>
            </div>
            <div className="space-y-2.5">
              <p className="text-sm text-fg-muted">
                Point your agent at the <code className="font-mono text-[13px] text-fg">openma-cli</code>{" "}
                or <code className="font-mono text-[13px] text-fg">openma-api</code> skill, then
                ask for what you want:
              </p>
              <CopyCodeButton
                value={examplePrompt}
                copied={copied === "prompt"}
                marker="PROMPT"
                multiline
                onClick={() => copy(examplePrompt, "prompt")}
                className="w-full sm:flex p-3 items-start"
              >
                {examplePrompt}
              </CopyCodeButton>
            </div>
          </div>
        </section>

        {/* Stats — number-forward, no decorative icons */}
        <section>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {stats_.map((s) => stat(s.label, s.value, s.to))}
          </div>
        </section>

        {/* Recent sessions */}
        <section>
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="font-display text-lg font-semibold text-fg">Recent sessions</h2>
            <InlineAction
              onClick={() => nav("/sessions")}
              className="text-[13px] text-fg-muted hover:text-brand no-underline hover:no-underline"
            >
              View all →
            </InlineAction>
          </div>

          {sessionsQuery.isLoading ? (
            <div className="border border-border rounded-lg divide-y divide-border">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 px-4 py-3">
                  <Skeleton className="h-3.5 w-[40%]" rounded="sm" />
                  <Skeleton className="h-3.5 w-16" rounded="sm" />
                  <Skeleton className="h-3.5 w-32" rounded="sm" />
                  <Skeleton className="h-3.5 w-20 ml-auto" rounded="sm" />
                </div>
              ))}
            </div>
          ) : recentSessions.length === 0 ? (
            <EmptyState
              title="No sessions yet — the stable's empty."
              body={
                <>
                  Tell your agent to start one, or visit the{" "}
                  <InlineAction
                    onClick={() => nav("/sessions")}
                  >
                    Sessions page
                  </InlineAction>
                  .
                </>
              }
            />
          ) : (
            <div className="border border-border rounded-lg overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-bg-surface/40 text-fg-subtle text-[11px] uppercase tracking-[0.08em]">
                    <th className="text-left px-4 py-2.5 font-medium">Title</th>
                    <th className="text-left px-4 py-2.5 font-medium">Status</th>
                    <th className="text-left px-4 py-2.5 font-medium">Agent</th>
                    <th className="text-left px-4 py-2.5 font-medium">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {recentSessions.map((s) => (
                    <tr
                      key={s.id}
                      onClick={() => nav(`/sessions/${s.id}`)}
                      className="border-t border-border hover:bg-bg-surface/40 cursor-pointer transition-colors duration-[var(--dur-quick)] ease-[var(--ease-soft)]"
                    >
                      <td className="px-4 py-2.5 text-fg">{s.title || "Untitled"}</td>
                      <td className="px-4 py-2.5">
                        <StatusPill status={s.status || "idle"} />
                      </td>
                      <td className="px-4 py-2.5 text-fg-muted font-mono text-[12px]">
                        {s.agent_id}
                      </td>
                      <td className="px-4 py-2.5 text-fg-muted text-[12px]">
                        {new Date(s.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
