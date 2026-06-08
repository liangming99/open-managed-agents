import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { ArchiveIcon, TrashIcon } from "lucide-react";
import { useApi } from "../lib/api";
import { useInfiniteApiQuery } from "../lib/useApiQuery";
import {
  Button,
  CreatedFilterChip,
  DataTable,
  FacetedFilter,
  Field,
  FilterChip,
  Modal,
  PopoverContent,
  RecordStatusBadge,
  RowActionsMenu,
  Select,
  SelectOption,
  Textarea,
  TextInput,
  type ColumnDef,
} from "@/design-system";

interface Env {
  id: string;
  name: string;
  config: Record<string, unknown>;
  created_at: string;
  archived_at?: string;
  status?: string;
}

type StatusValue = "any" | "active" | "archived";

const STATUS_OPTIONS: { value: StatusValue; label: string }[] = [
  { value: "any", label: "All" },
  { value: "active", label: "Active" },
  { value: "archived", label: "Archived" },
];

export function EnvironmentsList() {
  const { api } = useApi();
  const nav = useNavigate();
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });

  // Server-driven filter state. Each piece flows into envsParams below
  // → useInfiniteApiQuery resets to page 1 on params change → the list
  // reflects exactly what the server returned (no client-side faking).
  const [status, setStatus] = useState<StatusValue>("active");
  const [created, setCreated] = useState<{ after?: number; before?: number }>({});
  const [search, setSearch] = useState("");

  const envsParams = useMemo(
    () => ({
      status,
      ...(created.after !== undefined
        ? { created_after: new Date(created.after).toISOString() }
        : {}),
      ...(created.before !== undefined
        ? { created_before: new Date(created.before).toISOString() }
        : {}),
      ...(search ? { q: search } : {}),
    }),
    [status, created.after, created.before, search],
  );

  const {
    items: envs,
    isLoading: loading,
    hasMore,
    isLoadingMore,
    loadMore,
    refresh: load,
  } = useInfiniteApiQuery<Env>("/v1/environments", { limit: 20, params: envsParams });

  const create = async () => {
    await api("/v1/environments", {
      method: "POST",
      body: JSON.stringify({ name: form.name, config: { type: "cloud" }, description: form.description || undefined }),
    });
    setShowCreate(false); setForm({ name: "", description: "" }); load();
  };

  // TanStack column defs. Order, filtering, and search all flow through
  // server params now — no per-column sort/filter UI. Required columns
  // (id, name) opt out of the Columns hide menu.
  const columns = useMemo<ColumnDef<Env>[]>(
    () => [
      {
        id: "id",
        accessorKey: "id",
        header: "ID",
        cell: ({ row }) => (
          <span title={row.original.id} className="font-mono text-xs text-fg-muted">
            {row.original.id}
          </span>
        ),
        enableHiding: false,
      },
      {
        id: "name",
        accessorKey: "name",
        header: "Name",
        cell: ({ row }) => <span className="font-medium text-fg">{row.original.name}</span>,
        enableHiding: false,
      },
      {
        id: "type",
        accessorFn: (e) => (e.config?.type as string) || "cloud",
        header: "Type",
        cell: ({ row }) => (
          <span className="text-fg-muted">
            {(row.original.config?.type as string) || "cloud"}
          </span>
        ),
      },
      {
        id: "status",
        accessorFn: (e) => (e.archived_at ? "archived" : "active"),
        header: "Status",
        cell: ({ row }) => (
          <RecordStatusBadge archived={!!row.original.archived_at} />
        ),
      },
      {
        id: "created",
        accessorFn: (e) => e.created_at,
        header: "Created",
        cell: ({ row }) => (
          <span className="text-fg-muted">
            {new Date(row.original.created_at).toLocaleDateString()}
          </span>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => {
          const e = row.original;
          const archived = !!e.archived_at;
          return (
            <RowActionsMenu
              label={`Actions for ${e.name}`}
              actions={[
                {
                  label: "Archive",
                  icon: <ArchiveIcon className="size-4" />,
                  disabled: archived,
                  onSelect: async () => {
                    try {
                      await api(`/v1/environments/${e.id}/archive`, {
                        method: "POST",
                        body: "{}",
                      });
                      load();
                    } catch {}
                  },
                },
                {
                  label: "Delete",
                  icon: <TrashIcon className="size-4" />,
                  destructive: true,
                  onSelect: async () => {
                    if (!confirm(`Delete environment ${e.name}? This can't be undone.`)) return;
                    try {
                      await api(`/v1/environments/${e.id}`, { method: "DELETE" });
                      load();
                    } catch {}
                  },
                },
              ]}
            />
          );
        },
        enableHiding: false,
        size: 56,
      },
    ],
    [api, load],
  );

  // Active-filter chip displays — kept null when matching the default so
  // the chip reads "Status ▾" rather than "Status: All ▾".
  const statusDisplay =
    status === "any" ? undefined : STATUS_OPTIONS.find((o) => o.value === status)?.label;

  const filters = (
    <>
      <FilterChip
        label="Status"
        active={status !== "any"}
        display={statusDisplay}
        onClear={() => setStatus("any")}
      >
        <PopoverContent
          align="start"
          sideOffset={4}
          collisionPadding={8}
          className="w-48 p-0"
        >
          <FacetedFilter
            options={STATUS_OPTIONS}
            value={status}
            onValueChange={(v) => setStatus(v as StatusValue)}
            searchPlaceholder="Status..."
          />
        </PopoverContent>
      </FilterChip>

      <CreatedFilterChip value={created} onChange={setCreated} />
    </>
  );

  return (
    <DataTable<Env>
      createLabel="+ Add environment"
      onCreate={() => setShowCreate(true)}
      searchPlaceholder="Search environments..."
      searchValue={search}
      onSearchChange={setSearch}
      filters={filters}
      data={envs}
      loading={loading}
      getRowId={(e) => e.id}
      onRowClick={(e) => nav(`/environments/${e.id}`)}
      hasMore={hasMore}
      loadingMore={isLoadingMore}
      onLoadMore={loadMore}
      emptyTitle={search ? "No matching environments" : "No environments yet"}
      emptyKind="env"
      emptyAction={
        !search && <Button onClick={() => setShowCreate(true)}>+ Add environment</Button>
      }
      emptySubtitle={
        search
          ? "Try a different search term."
          : "Create your first environment to get started."
      }
      columns={columns}
    >
      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Add Environment"
        subtitle="Environments provide isolated sandboxes for code execution."
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={create} disabled={!form.name}>Create</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Name" hint={`${form.name.length}/50 characters`}>
            <TextInput
              id="env-create-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value.slice(0, 50) })}
              placeholder="production"
            />
          </Field>
          <Field label="Hosting Type" hint="This cannot be changed after creation.">
            <Select value="cloud" onValueChange={() => {}} disabled>
              <SelectOption value="cloud">Cloud</SelectOption>
            </Select>
          </Field>
          <Field
            label={
              <>
                Description <span className="text-fg-subtle">(optional)</span>
              </>
            }
          >
            <Textarea
              id="env-create-description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="resize-none"
              placeholder="Production environment for customer-facing agents..."
            />
          </Field>
        </div>
      </Modal>
    </DataTable>
  );
}
