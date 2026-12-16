import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, MapPin, X } from 'lucide-react';
import type { IsmartLocationNode } from '../ismartStore';

interface LocationCascaderProps {
  locations: IsmartLocationNode[];
  selectedId: string | null;
  onChange: (node: IsmartLocationNode | null) => void;
}

export function LocationCascader({ locations, selectedId, onChange }: LocationCascaderProps) {
  const [open, setOpen] = useState(false);
  const [activePath, setActivePath] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const childrenMap = useMemo(() => {
    const map = new Map<string | null, IsmartLocationNode[]>();
    for (const loc of locations) {
      const list = map.get(loc.parentId) || [];
      list.push(loc);
      map.set(loc.parentId, list);
    }
    return map;
  }, [locations]);

  const selectedNode = useMemo(
    () => locations.find((l) => l.id === selectedId) || null,
    [locations, selectedId]
  );

  // Build visible cascading columns from activePath
  const columns = useMemo(() => {
    const cols: Array<{ level: number; nodes: IsmartLocationNode[] }> = [];
    const roots = childrenMap.get(null) || [];
    if (roots.length > 0) cols.push({ level: 0, nodes: roots });

    for (let i = 0; i < activePath.length; i++) {
      const next = childrenMap.get(activePath[i]) || [];
      if (next.length > 0) {
        cols.push({ level: i + 1, nodes: next });
      }
    }
    return cols;
  }, [childrenMap, activePath]);

  return (
    <div ref={ref} className="position-relative d-inline-flex align-items-center gap-2">
      <span
        className="d-inline-flex align-items-center justify-content-center rounded-2 flex-shrink-0"
        style={{ width: 32, height: 32, backgroundColor: '#BAE6FD', color: '#0369A1' }}
      >
        <MapPin size={16} />
      </span>

      <div
        className="d-inline-flex align-items-center justify-content-between gap-2 bg-white border rounded-3 px-3 py-1"
        style={{
          minWidth: 210,
          height: 34,
          borderColor: open ? '#2563EB' : '#CBD5E1',
          cursor: 'pointer',
          fontSize: 13,
        }}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={selectedNode ? 'fw-medium text-dark text-truncate' : 'text-muted'}>
          {selectedNode ? selectedNode.name : 'All Locations'}
        </span>
        <div className="d-inline-flex align-items-center gap-1 flex-shrink-0">
          {selectedNode && (
            <button
              type="button"
              className="btn btn-sm p-0 border-0 text-secondary"
              aria-label="Clear location filter"
              onClick={(e) => {
                e.stopPropagation();
                onChange(null);
                setActivePath([]);
              }}
            >
              <X size={13} />
            </button>
          )}
          <ChevronRight size={14} className="text-muted" />
        </div>
      </div>

      {open && (
        <div
          className="position-absolute bg-white border rounded-3 d-flex overflow-auto"
          style={{
            top: 'calc(100% + 6px)',
            left: 40,
            zIndex: 1050,
            maxWidth: '85vw',
            borderColor: '#E2E8F0',
            boxShadow: 'rgba(149, 157, 165, 0.25) 0px 8px 24px',
          }}
        >
          {columns.map((col) => (
            <div
              key={col.level}
              className="border-end py-1"
              style={{ minWidth: 180, maxHeight: 260, overflowY: 'auto' }}
            >
              {col.nodes.map((node) => {
                const hasKids = (childrenMap.get(node.id) || []).length > 0;
                const isActive = activePath[col.level] === node.id || selectedId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`w-100 btn btn-sm text-start border-0 rounded-0 d-flex justify-content-between align-items-center px-3 py-2 ${
                      isActive ? 'fw-semibold bg-light text-primary' : 'text-dark'
                    }`}
                    style={{ fontSize: 12.5 }}
                    onMouseEnter={() => {
                      setActivePath((prev) => [...prev.slice(0, col.level), node.id]);
                    }}
                    onClick={() => {
                      onChange(node);
                      if (!hasKids) {
                        setOpen(false);
                      } else {
                        setActivePath((prev) => [...prev.slice(0, col.level), node.id]);
                      }
                    }}
                  >
                    <span className="text-truncate">{node.name}</span>
                    {hasKids && <ChevronRight size={13} className="text-muted flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
