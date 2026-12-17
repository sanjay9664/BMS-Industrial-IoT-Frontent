import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Briefcase,
  Building,
  Building2,
  ChevronDown,
  ChevronRight,
  Cpu,
  Crosshair,
  Eye,
  Map as MapIcon,
  MapPin,
  MoreVertical,
  Plus,
  PlusCircle,
  Search,
} from 'lucide-react';
import type { IsmartLocationNode, IsmartLocationType } from '../ismartStore';
import { formatLocationTypeLabel, getNextChildType } from './locationHelpers';

interface LocationTreeProps {
  locations: IsmartLocationNode[];
  selectedId: string;
  activeScopeId: string;
  onSelect: (node: IsmartLocationNode) => void;
  onAddCompany: () => void;
  onAddChild: (parent: IsmartLocationNode) => void;
  onViewLocation: (node: IsmartLocationNode) => void;
  onSetScope: (node: IsmartLocationNode) => void;
}

function getNodeIcon(type: IsmartLocationType) {
  switch (type) {
    case 'COMPANY':
      return Building2;
    case 'ORGANIZATION':
      return Briefcase;
    case 'ZONE':
      return MapPin;
    case 'AREA':
      return MapIcon;
    case 'SITE_BUILDING':
      return Building;
    case 'ASSET':
      return Box;
    case 'DEVICE':
      return Cpu;
  }
}

function getNodeColor(type: IsmartLocationType, selected: boolean) {
  if (selected) return '#0284C7';
  switch (type) {
    case 'COMPANY':
      return '#063970';
    case 'ORGANIZATION':
      return '#2563EB';
    case 'ZONE':
      return '#0891B2';
    case 'AREA':
      return '#0D9488';
    case 'SITE_BUILDING':
      return '#0284C7';
    case 'ASSET':
      return '#D97706';
    case 'DEVICE':
      return '#16A36A';
  }
}

export function LocationTree({
  locations,
  selectedId,
  activeScopeId,
  onSelect,
  onAddCompany,
  onAddChild,
  onViewLocation,
  onSetScope,
}: LocationTreeProps) {
  const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [menuNodeId, setMenuNodeId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Auto-expand upper hierarchy nodes when locations are synced
  useEffect(() => {
    if (locations.length === 0) return;
    setExpandedIds((prev) => {
      const next = new Set(prev);
      for (const l of locations) {
        if (l.type === 'COMPANY' || l.type === 'ORGANIZATION' || l.type === 'ZONE' || l.type === 'AREA') {
          next.add(l.id);
        }
      }
      return next;
    });
  }, [locations]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuNodeId(null);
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

  const matchingIds = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return null;
    const matched = new Set<string>();
    const byId = new Map(locations.map((l) => [l.id, l]));
    for (const loc of locations) {
      if (
        loc.name.toLowerCase().includes(q) ||
        loc.code.toLowerCase().includes(q) ||
        (loc.city || '').toLowerCase().includes(q) ||
        (loc.serialOrMac || '').toLowerCase().includes(q)
      ) {
        let cur: IsmartLocationNode | undefined = loc;
        while (cur) {
          matched.add(cur.id);
          cur = cur.parentId ? byId.get(cur.parentId) : undefined;
        }
      }
    }
    return matched;
  }, [locations, search]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderBranch = (parentId: string | null, depth: number): React.ReactNode => {
    const kids = (childrenMap.get(parentId) || []).filter(
      (n) => !matchingIds || matchingIds.has(n.id)
    );
    if (kids.length === 0) return null;

    return kids.map((node) => {
      const nodeChildren = childrenMap.get(node.id) || [];
      const hasChildren = nodeChildren.length > 0;
      const isExpanded = Boolean(matchingIds) || expandedIds.has(node.id);
      const isSelected = node.id === selectedId;
      const isScoped = node.id === activeScopeId;
      const Icon = getNodeIcon(node.type);
      const nextChild = getNextChildType(node.type);
      const menuOpen = menuNodeId === node.id;

      return (
        <div key={node.id}>
          <div
            className="position-relative d-flex align-items-center justify-content-between rounded-2 px-2 py-1 my-1"
            style={{
              paddingLeft: `${8 + depth * 14}px`,
              backgroundColor: isSelected ? 'rgba(6, 159, 240, 0.12)' : 'transparent',
              borderLeft: isSelected ? '3px solid var(--sochiot-blue)' : '3px solid transparent',
            }}
          >
            <div className="d-flex align-items-center gap-1 overflow-hidden flex-grow-1">
              {hasChildren ? (
                <button
                  type="button"
                  className="btn btn-sm p-0 border-0 text-secondary flex-shrink-0"
                  style={{ width: 18, height: 18 }}
                  aria-label={isExpanded ? `Collapse ${node.name}` : `Expand ${node.name}`}
                  onClick={() => toggleExpand(node.id)}
                >
                  {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
              ) : (
                <span style={{ width: 18 }} className="flex-shrink-0" />
              )}

              <button
                type="button"
                className={`btn btn-sm text-start border-0 p-1 d-flex align-items-center gap-2 overflow-hidden flex-grow-1 ${
                  isSelected ? 'fw-semibold text-primary' : 'text-dark'
                }`}
                onClick={() => {
                  onSelect(node);
                  if (hasChildren && !expandedIds.has(node.id)) {
                    toggleExpand(node.id);
                  }
                }}
              >
                <Icon
                  size={15}
                  className="flex-shrink-0"
                  color={getNodeColor(node.type, isSelected)}
                />
                <span className="text-truncate" style={{ fontSize: 13 }}>
                  {node.name}
                </span>
                {isScoped && (
                  <span
                    className="badge rounded-pill flex-shrink-0"
                    style={{
                      fontSize: 9.5,
                      backgroundColor: 'rgba(13, 148, 136, 0.14)',
                      color: '#0F766E',
                    }}
                    title="Active Scope"
                  >
                    Scope
                  </span>
                )}
              </button>
            </div>

            <button
              type="button"
              className="btn btn-sm p-1 border-0 text-secondary flex-shrink-0"
              aria-label={`Actions for ${node.name}`}
              onClick={(e) => {
                e.stopPropagation();
                setMenuNodeId(menuOpen ? null : node.id);
              }}
            >
              <MoreVertical size={14} />
            </button>

            {menuOpen && (
              <div
                className="position-absolute bg-white border rounded-3 shadow-sm p-1 d-flex flex-column"
                style={{
                  top: '100%',
                  right: 6,
                  zIndex: 1040,
                  minWidth: 195,
                  borderColor: 'var(--sochiot-border)',
                  boxShadow: '0 10px 25px rgba(15, 23, 42, 0.14)',
                }}
              >
                {nextChild && (
                  <button
                    type="button"
                    className="btn btn-sm btn-link text-decoration-none text-dark text-start d-flex align-items-center gap-2 px-2 py-2 rounded-2"
                    onClick={() => {
                      setMenuNodeId(null);
                      onAddChild(node);
                    }}
                  >
                    <PlusCircle size={15} color="#063970" />
                    <span style={{ fontSize: 13 }}>Add {formatLocationTypeLabel(nextChild)}</span>
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-sm btn-link text-decoration-none text-dark text-start d-flex align-items-center gap-2 px-2 py-2 rounded-2"
                  onClick={() => {
                    setMenuNodeId(null);
                    onViewLocation(node);
                  }}
                >
                  <Eye size={15} color="#063970" />
                  <span style={{ fontSize: 13 }}>View Details</span>
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-link text-decoration-none text-dark text-start d-flex align-items-center gap-2 px-2 py-2 rounded-2"
                  onClick={() => {
                    setMenuNodeId(null);
                    onSetScope(node);
                  }}
                >
                  <Crosshair size={15} color="#063970" />
                  <span style={{ fontSize: 13 }}>Scope</span>
                </button>
              </div>
            )}
          </div>

          {hasChildren && isExpanded && renderBranch(node.id, depth + 1)}
        </div>
      );
    });
  };

  return (
    <div ref={containerRef} className="sochiot-card h-100 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="text-label-xs fw-bold text-uppercase" style={{ letterSpacing: '0.06em' }}>
          Location Tree
        </span>
        <button
          type="button"
          className="btn btn-sm btn-sochiot-outline py-0 px-2"
          onClick={onAddCompany}
        >
          <Plus size={12} />
          <span>Company</span>
        </button>
      </div>

      <div className="input-group input-group-sm mb-2">
        <span className="input-group-text bg-light border-end-0">
          <Search size={13} className="text-muted" />
        </span>
        <input
          type="text"
          className="form-control border-start-0"
          placeholder="Search company, area, asset, device..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div
        className="flex-grow-1 pe-1"
        style={{ maxHeight: 540, overflowY: 'auto', minHeight: 380 }}
      >
        {locations.length === 0 ? (
          <div className="text-center text-muted small py-5 px-2">
            No locations yet. Click <strong>+ Company</strong> above to create your first company.
          </div>
        ) : (
          renderBranch(null, 0)
        )}
      </div>
    </div>
  );
}
