import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { EmptyState, ErrorState, LoadingSkeleton, SearchBar } from './Primitives';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading,
  error,
  onRetry,
  searchPlaceholder = 'Filter table...',
  emptyTitle = 'No records found',
  emptyMessage = 'Try adjusting your filters or create a new entry.',
  pageSize = 15,
  toolbarRight,
}: {
  data: T[];
  columns: DataTableColumn<T>[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  searchPlaceholder?: string;
  emptyTitle?: string;
  emptyMessage?: string;
  pageSize?: number;
  toolbarRight?: React.ReactNode;
}) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = data;
    if (q) {
      list = data.filter((row) =>
        JSON.stringify(row).toLowerCase().includes(q)
      );
    }
    if (sortKey) {
      const col = columns.find((c) => c.key === sortKey);
      list = [...list].sort((a, b) => {
        const av = col?.sortValue ? col.sortValue(a) : a[sortKey];
        const bv = col?.sortValue ? col.sortValue(b) : b[sortKey];
        if (av === bv) return 0;
        if (av === undefined || av === null) return 1;
        if (bv === undefined || bv === null) return -1;
        const cmp = av > bv ? 1 : -1;
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }
    return list;
  }, [data, search, sortKey, sortDir, columns]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <SearchBar
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder={searchPlaceholder}
        />
        {toolbarRight && <div className="d-flex flex-wrap gap-2">{toolbarRight}</div>}
      </div>

      {pageItems.length === 0 ? (
        <EmptyState title={emptyTitle} message={emptyMessage} />
      ) : (
        <>
          <div className="sochiot-table-wrap">
            <table className="table sochiot-table">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      onClick={() => col.sortable && toggleSort(col.key)}
                      className={col.sortable ? 'sortable-th' : undefined}
                      style={{ cursor: col.sortable ? 'pointer' : 'default' }}
                    >
                      <span className="d-inline-flex align-items-center gap-1">
                        <span>{col.header}</span>
                        {col.sortable && (
                          sortKey === col.key ? (
                            sortDir === 'asc' ? (
                              <ArrowUp size={12} color="var(--sochiot-blue)" />
                            ) : (
                              <ArrowDown size={12} color="var(--sochiot-blue)" />
                            )
                          ) : (
                            <ArrowUpDown size={11} color="#94A3B8" />
                          )
                        )}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pageItems.map((row, idx) => (
                  <tr key={row.id || row.gatewayUuid || row.deviceUuid || idx}>
                    {columns.map((col) => (
                      <td key={col.key}>
                        {col.render ? col.render(row) : String(row[col.key] ?? '—')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3 pt-1">
            <span className="text-label-xs tabular-nums">
              Showing <strong style={{ color: 'var(--sochiot-navy)' }}>{(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filtered.length)}</strong> of {filtered.length}
            </span>
            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft size={14} />
                <span>Previous</span>
              </button>
              <span
                className="px-3 py-1 rounded-3 border fw-semibold tabular-nums"
                style={{
                  fontSize: 12,
                  backgroundColor: '#F8FAFC',
                  borderColor: 'var(--sochiot-border)',
                  color: 'var(--sochiot-navy)',
                }}
              >
                Page {safePage} / {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <span>Next</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
