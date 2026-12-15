import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { EmptyState, ErrorState, LoadingSkeleton, SearchBar } from './Primitives';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
  searchValue?: (row: T) => string;
}

function extractPrimitiveSearchText(value: unknown, depth = 0): string {
  if (value === null || value === undefined || depth > 2) return '';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => extractPrimitiveSearchText(item, depth + 1)).join(' ');
  }
  if (typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>)
      .filter(([key]) => !key.toLowerCase().includes('password'))
      .map(([, val]) => extractPrimitiveSearchText(val, depth + 1))
      .join(' ');
  }
  return '';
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
  getSearchText,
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
  getSearchText?: (row: T) => string;
}) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = data;
    if (q) {
      list = data.filter((row) => {
        if (getSearchText) {
          return getSearchText(row).toLowerCase().includes(q);
        }
        const columnText = columns
          .map((col) => {
            if (col.searchValue) return col.searchValue(row);
            if (col.sortValue) return String(col.sortValue(row));
            return extractPrimitiveSearchText(row[col.key]);
          })
          .join(' ');
        const fallback = extractPrimitiveSearchText(row);
        return `${columnText} ${fallback}`.toLowerCase().includes(q);
      });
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
  }, [data, search, sortKey, sortDir, columns, getSearchText]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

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
                  <tr key={String(row.id || row.gatewayUuid || row.deviceUuid || idx)}>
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
