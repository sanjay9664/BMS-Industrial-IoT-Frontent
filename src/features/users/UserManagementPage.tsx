import React, { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Copy,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Trash2,
  Unlock,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  ConfirmationModal,
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  Modal,
  PageHeader,
  StatCard,
  StatusBadge,
} from '@/components/common/Primitives';
import { useUiStore } from '@/stores/uiStore';
import {
  BmsUserRecord,
  BmsUserRole,
  BmsUserStatus,
  RbacRoleItem,
  UserFeatureFlags,
  changeUserPasswordInBackend,
  cloneRoleInBackend,
  createRoleInBackend,
  createUserInBackend,
  deleteRoleInBackend,
  deleteUserInBackend,
  exportUsersCsvFromBackend,
  extractRolePermissionCodes,
  fetchPermissionsFromBackend,
  fetchRolesFromBackend,
  fetchUserScopeOptionsFromBackend,
  fetchUsersFromBackend,
  sendUserInvitationInBackend,
  unlockUserAccountInBackend,
  updateRoleInBackend,
  updateUserInBackend,
} from './userApi';

const USER_ROLES: BmsUserRole[] = ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'OPERATOR', 'VIEWER'];
const USER_STATUSES: BmsUserStatus[] = ['ACTIVE', 'INACTIVE', 'SUSPENDED', 'PENDING_VERIFICATION'];

const FEATURE_FLAG_ITEMS: Array<{ key: keyof UserFeatureFlags; label: string }> = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'reports', label: 'Reports' },
  { key: 'alarm', label: 'Alarms' },
  { key: 'ackAlarm', label: 'Ack Alarms' },
  { key: 'ticket', label: 'Tickets' },
  { key: 'serviceHistory', label: 'Service History' },
  { key: 'dpr', label: 'DPR' },
];

const DEFAULT_FEATURES: UserFeatureFlags = {
  dashboard: true,
  reports: true,
  alarm: true,
  ackAlarm: false,
  ticket: false,
  serviceHistory: false,
  dpr: false,
};

interface UserFormState {
  name: string;
  email: string;
  password: string;
  phone: string;
  employeeId: string;
  role: BmsUserRole | string;
  bmsRoleId: string;
  status: BmsUserStatus | string;
  companyId: string;
  tenantId: string;
  siteId: string;
  features: UserFeatureFlags;
}

const EMPTY_USER_FORM: UserFormState = {
  name: '',
  email: '',
  password: '',
  phone: '',
  employeeId: '',
  role: 'OPERATOR',
  bmsRoleId: '',
  status: 'ACTIVE',
  companyId: '',
  tenantId: '',
  siteId: '',
  features: { ...DEFAULT_FEATURES },
};

export default function UserManagementPage() {
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [activeTab, setActiveTab] = useState<'USERS' | 'ROLES'>('USERS');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // User Create / Edit Modal
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<BmsUserRecord | null>(null);
  const [userForm, setUserForm] = useState<UserFormState>(EMPTY_USER_FORM);
  const [showCreatePwd, setShowCreatePwd] = useState(false);

  // Admin Action Modals
  const [passwordTarget, setPasswordTarget] = useState<BmsUserRecord | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [unlockTarget, setUnlockTarget] = useState<BmsUserRecord | null>(null);
  const [deleteUserTarget, setDeleteUserTarget] = useState<BmsUserRecord | null>(null);

  // Invitation Modal
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<BmsUserRole>('OPERATOR');

  // Role Create / Edit / Clone / Delete Modals
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<RbacRoleItem | null>(null);
  const [roleName, setRoleName] = useState('');
  const [roleDesc, setRoleDesc] = useState('');
  const [rolePermCodes, setRolePermCodes] = useState<string[]>([]);
  const [cloneTarget, setCloneTarget] = useState<RbacRoleItem | null>(null);
  const [cloneName, setCloneName] = useState('');
  const [deleteRoleTarget, setDeleteRoleTarget] = useState<RbacRoleItem | null>(null);

  const usersQuery = useQuery({
    queryKey: ['bms-users', search, roleFilter, statusFilter],
    queryFn: () =>
      fetchUsersFromBackend({
        search: search.trim() || undefined,
        role: roleFilter || undefined,
        status: statusFilter || undefined,
        pageSize: 100,
      }),
  });

  const rolesQuery = useQuery({
    queryKey: ['bms-roles'],
    queryFn: fetchRolesFromBackend,
  });

  const permissionsQuery = useQuery({
    queryKey: ['bms-permissions'],
    queryFn: fetchPermissionsFromBackend,
  });

  const scopeQuery = useQuery({
    queryKey: ['bms-user-scopes'],
    queryFn: fetchUserScopeOptionsFromBackend,
  });

  const users = usersQuery.data?.items || [];
  const roles = rolesQuery.data || [];
  const permissions = permissionsQuery.data || [];
  const scopes = scopeQuery.data || { companies: [], tenants: [], sites: [] };

  const stats = useMemo(() => {
    const activeCount = users.filter((u) => u.status === 'ACTIVE').length;
    const lockedCount = users.filter(
      (u) => u.status === 'SUSPENDED' || u.status === 'INACTIVE'
    ).length;
    return {
      total: usersQuery.data?.total ?? users.length,
      active: activeCount,
      locked: lockedCount,
      roles: roles.length,
    };
  }, [users, usersQuery.data?.total, roles.length]);

  const refreshAll = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['bms-users'] }),
      queryClient.invalidateQueries({ queryKey: ['bms-roles'] }),
    ]);
  };

  const saveUserMutation = useMutation({
    mutationFn: async () => {
      if (!userForm.name.trim()) throw new Error('Full Name is required.');
      if (!userForm.email.trim()) throw new Error('Email is required.');
      if (!editingUser && userForm.password.trim() && userForm.password.trim().length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }

      if (editingUser) {
        return updateUserInBackend(editingUser.id, {
          name: userForm.name.trim(),
          email: userForm.email.trim(),
          phone: userForm.phone.trim() || null,
          employeeId: userForm.employeeId.trim() || null,
          role: userForm.role,
          bmsRoleId: userForm.bmsRoleId || undefined,
          status: userForm.status,
          companyId: userForm.companyId || undefined,
          tenantId: userForm.tenantId || undefined,
          siteId: userForm.siteId ? Number(userForm.siteId) : undefined,
          features: userForm.features,
        });
      }

      const selectedSite = scopes.sites.find((s) => String(s.id) === userForm.siteId);
      const canMapSite = Boolean(
        userForm.role !== 'SUPER_ADMIN' &&
          userForm.siteId &&
          selectedSite?.tenantId &&
          (!userForm.tenantId || selectedSite.tenantId === userForm.tenantId)
      );
      const locationMappings = canMapSite ? [{ siteId: Number(userForm.siteId) }] : undefined;

      return createUserInBackend({
        name: userForm.name.trim(),
        email: userForm.email.trim(),
        password: userForm.password.trim() || undefined,
        phone: userForm.phone.trim() || undefined,
        employeeId: userForm.employeeId.trim() || undefined,
        role: userForm.role,
        bmsRoleId: userForm.bmsRoleId || undefined,
        status: userForm.status,
        companyId: userForm.companyId || undefined,
        tenantId: userForm.tenantId || undefined,
        siteId: userForm.siteId ? Number(userForm.siteId) : undefined,
        features: userForm.features,
        locationMappings,
      });
    },
    onSuccess: async (savedUser) => {
      if (!editingUser) {
        setSearch('');
        setRoleFilter('');
        setStatusFilter('');
        setActiveTab('USERS');
      }
      if (savedUser?.id) {
        queryClient.setQueryData<{ items: BmsUserRecord[]; total: number }>(
          ['bms-users', '', '', ''],
          (prev) => {
            const prevItems = prev?.items || [];
            const exists = prevItems.some((u) => u.id === savedUser.id);
            const nextItems = exists
              ? prevItems.map((u) => (u.id === savedUser.id ? savedUser : u))
              : [savedUser, ...prevItems];
            return {
              items: nextItems,
              total: exists ? prev?.total ?? nextItems.length : (prev?.total ?? prevItems.length) + 1,
            };
          }
        );
      }
      await refreshAll();
      addToast({
        type: 'success',
        title: editingUser ? 'User Updated' : 'User Created',
        message: `${userForm.name.trim()} saved successfully.`,
      });
      setUserModalOpen(false);
      setEditingUser(null);
    },
    onError: (err: Error) => {
      addToast({ type: 'error', title: 'Save User Failed', message: err.message });
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: (id: string) => deleteUserInBackend(id),
    onSuccess: async () => {
      await refreshAll();
      addToast({ type: 'info', title: 'User Deleted' });
      setDeleteUserTarget(null);
    },
    onError: (err: Error) => {
      addToast({ type: 'error', title: 'Delete Failed', message: err.message });
    },
  });

  const changePasswordMutation = useMutation({
    mutationFn: async () => {
      if (!passwordTarget) throw new Error('No user selected');
      if (newPassword.length < 6) throw new Error('Password must be at least 6 characters.');
      if (newPassword !== confirmPassword) throw new Error('Passwords do not match.');
      await changeUserPasswordInBackend(passwordTarget.id, newPassword);
    },
    onSuccess: () => {
      addToast({
        type: 'success',
        title: 'Password Changed',
        message: `Password updated for ${passwordTarget?.name}.`,
      });
      setPasswordTarget(null);
      setNewPassword('');
      setConfirmPassword('');
    },
    onError: (err: Error) => {
      addToast({ type: 'error', title: 'Password Update Failed', message: err.message });
    },
  });

  const unlockMutation = useMutation({
    mutationFn: (id: string) => unlockUserAccountInBackend(id),
    onSuccess: async () => {
      await refreshAll();
      addToast({
        type: 'success',
        title: 'Account Unlocked',
        message: `${unlockTarget?.name} is now ACTIVE.`,
      });
      setUnlockTarget(null);
    },
    onError: (err: Error) => {
      addToast({ type: 'error', title: 'Unlock Failed', message: err.message });
    },
  });

  const inviteMutation = useMutation({
    mutationFn: async () => {
      if (!inviteEmail.trim()) throw new Error('Email is required.');
      return sendUserInvitationInBackend({ email: inviteEmail.trim(), role: inviteRole });
    },
    onSuccess: () => {
      addToast({
        type: 'success',
        title: 'Invitation Sent',
        message: `Invitation dispatched to ${inviteEmail.trim()}.`,
      });
      setInviteOpen(false);
      setInviteEmail('');
    },
    onError: (err: Error) => {
      addToast({ type: 'error', title: 'Invitation Failed', message: err.message });
    },
  });

  const saveRoleMutation = useMutation({
    mutationFn: async () => {
      if (!roleName.trim()) throw new Error('Role name is required.');
      if (rolePermCodes.length === 0) throw new Error('Select at least one permission.');
      if (editingRole) {
        return updateRoleInBackend(editingRole.id, {
          name: roleName.trim(),
          description: roleDesc.trim(),
          permissionCodes: rolePermCodes,
        });
      }
      return createRoleInBackend({
        name: roleName.trim(),
        description: roleDesc.trim(),
        permissionCodes: rolePermCodes,
      });
    },
    onSuccess: async () => {
      await refreshAll();
      addToast({
        type: 'success',
        title: editingRole ? 'Role Updated' : 'Role Created',
        message: `${roleName.trim()} saved.`,
      });
      setRoleModalOpen(false);
      setEditingRole(null);
    },
    onError: (err: Error) => {
      addToast({ type: 'error', title: 'Save Role Failed', message: err.message });
    },
  });

  const cloneRoleMutation = useMutation({
    mutationFn: async () => {
      if (!cloneTarget) throw new Error('No role selected');
      if (!cloneName.trim()) throw new Error('New role name is required.');
      return cloneRoleInBackend(cloneTarget.id, { name: cloneName.trim() });
    },
    onSuccess: async () => {
      await refreshAll();
      addToast({ type: 'success', title: 'Role Cloned' });
      setCloneTarget(null);
      setCloneName('');
    },
    onError: (err: Error) => {
      addToast({ type: 'error', title: 'Clone Failed', message: err.message });
    },
  });

  const deleteRoleMutation = useMutation({
    mutationFn: (id: string) => deleteRoleInBackend(id),
    onSuccess: async () => {
      await refreshAll();
      addToast({ type: 'info', title: 'Role Deleted' });
      setDeleteRoleTarget(null);
    },
    onError: (err: Error) => {
      addToast({ type: 'error', title: 'Delete Role Failed', message: err.message });
    },
  });

  const handleExportCsv = async () => {
    try {
      const csv = await exportUsersCsvFromBackend();
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sochiot-users-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      addToast({ type: 'success', title: 'Users Exported' });
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Export Failed',
        message: err instanceof Error ? err.message : 'Unable to export users',
      });
    }
  };

  const openCreateUserModal = () => {
    setEditingUser(null);
    setShowCreatePwd(false);
    const defaultTenant = scopes.tenants[0];
    const matchingSite = defaultTenant
      ? scopes.sites.find((s) => s.tenantId && s.tenantId === defaultTenant.id)
      : scopes.sites[0];
    setUserForm({
      ...EMPTY_USER_FORM,
      tenantId: defaultTenant?.id || matchingSite?.tenantId || '',
      companyId:
        !defaultTenant && !matchingSite?.tenantId ? scopes.companies[0]?.id || '' : '',
      siteId: matchingSite?.id ? String(matchingSite.id) : '',
    });
    setUserModalOpen(true);
  };

  const openEditUserModal = (u: BmsUserRecord) => {
    setEditingUser(u);
    setUserForm({
      name: u.name,
      email: u.email,
      password: '',
      phone: u.phone || '',
      employeeId: u.employeeId || '',
      role: u.role || 'VIEWER',
      bmsRoleId: u.bmsRoleId || '',
      status: u.status || 'ACTIVE',
      companyId: u.companyId || '',
      tenantId: u.tenantId || '',
      siteId: u.siteId ? String(u.siteId) : '',
      features: { ...DEFAULT_FEATURES, ...(u.features || {}) },
    });
    setUserModalOpen(true);
  };

  const openCreateRoleModal = () => {
    setEditingRole(null);
    setRoleName('');
    setRoleDesc('');
    setRolePermCodes(permissions[0]?.code ? [permissions[0].code] : ['user:read']);
    setRoleModalOpen(true);
  };

  const openEditRoleModal = (r: RbacRoleItem) => {
    setEditingRole(r);
    setRoleName(r.name);
    setRoleDesc(r.description || '');
    setRolePermCodes(extractRolePermissionCodes(r));
    setRoleModalOpen(true);
  };

  return (
    <div>
      <PageHeader
        title="User Management"
        subtitle="Manage BMS users, RBAC roles, permissions, passwords, and account access"
        breadcrumbs={[{ label: 'Platform Core', href: '/dashboard' }, { label: 'User Management' }]}
        actions={
          <div className="d-flex flex-wrap align-items-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              onClick={() => void refreshAll()}
            >
              <RefreshCw size={14} className={usersQuery.isFetching ? 'spin' : ''} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              onClick={() => void handleExportCsv()}
            >
              <Download size={14} />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              onClick={() => setInviteOpen(true)}
            >
              <Mail size={14} />
              <span>Invite User</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              onClick={openCreateUserModal}
            >
              <UserPlus size={14} />
              <span>Add User</span>
            </button>
          </div>
        }
      />

      {/* KPI Row */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-3">
          <StatCard label="Total Users" value={stats.total} sublabel="Registered accounts" icon="bi-people" tone="navy" />
        </div>
        <div className="col-6 col-xl-3">
          <StatCard label="Active Users" value={stats.active} sublabel="Enabled logins" icon="bi-person-check" tone="success" />
        </div>
        <div className="col-6 col-xl-3">
          <StatCard label="Locked / Inactive" value={stats.locked} sublabel="Suspended or disabled" icon="bi-shield-lock" tone="warning" />
        </div>
        <div className="col-6 col-xl-3">
          <StatCard label="RBAC Roles" value={stats.roles} sublabel="Custom & system roles" icon="bi-shield-check" tone="info" />
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="sochiot-elevated-card">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-3 mb-3 border-bottom">
          <div className="sochiot-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'USERS'}
              className={`btn btn-link text-decoration-none sochiot-tab-link ${activeTab === 'USERS' ? 'active' : ''}`}
              onClick={() => setActiveTab('USERS')}
            >
              <Users size={15} className="me-1" />
              Users ({users.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ROLES'}
              className={`btn btn-link text-decoration-none sochiot-tab-link ${activeTab === 'ROLES' ? 'active' : ''}`}
              onClick={() => setActiveTab('ROLES')}
            >
              <Shield size={15} className="me-1" />
              Roles & Permissions ({roles.length})
            </button>
          </div>

          {activeTab === 'ROLES' && (
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary d-inline-flex align-items-center gap-1"
              onClick={openCreateRoleModal}
            >
              <Plus size={14} />
              <span>Create Role</span>
            </button>
          )}
        </div>

        {activeTab === 'USERS' && (
          <>
            {/* Filters */}
            <div className="row g-2 mb-3">
              <div className="col-md-5">
                <div className="input-group input-group-sm">
                  <span className="input-group-text bg-white">
                    <Search size={14} />
                  </span>
                  <input
                    type="search"
                    name="bms-user-filter-search"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    data-lpignore="true"
                    data-form-type="other"
                    readOnly
                    onFocus={(e) => {
                      e.currentTarget.readOnly = false;
                    }}
                    onBlur={(e) => {
                      if (!e.currentTarget.value) e.currentTarget.readOnly = true;
                    }}
                    className="form-control"
                    placeholder="Search user by name, email, or employee ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  {search && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      title="Clear search"
                      onClick={() => setSearch('')}
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select form-select-sm"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <option value="">All Roles</option>
                  {USER_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select form-select-sm"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Statuses</option>
                  {USER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {usersQuery.isLoading ? (
              <LoadingSkeleton rows={5} />
            ) : usersQuery.isError ? (
              <ErrorState
                message={(usersQuery.error as Error)?.message || 'Failed to load users.'}
                onRetry={() => void usersQuery.refetch()}
              />
            ) : users.length === 0 ? (
              <EmptyState
                title="No Users Found"
                message="Create a new user or invite a team member to get started."
                action={
                  <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={openCreateUserModal}>
                    Add User
                  </button>
                }
              />
            ) : (
              <div className="sochiot-table-wrap">
                <table className="table ismart-list-table align-middle mb-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>User</th>
                      <th>Role</th>
                      <th>Scope</th>
                      <th>Status</th>
                      <th>Phone</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, idx) => (
                      <tr key={u.id}>
                        <td className="text-muted fw-medium">{idx + 1}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <span
                              className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                              style={{
                                width: 32,
                                height: 32,
                                backgroundColor: '#EFF6FF',
                                color: '#2563EB',
                                fontSize: 12,
                              }}
                            >
                              {u.name.slice(0, 2).toUpperCase()}
                            </span>
                            <div>
                              <div className="fw-semibold text-dark">{u.name}</div>
                              <div className="text-muted small">
                                {u.email}
                                {u.employeeId ? ` · ${u.employeeId}` : ''}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-primary-subtle text-primary border border-primary-subtle">
                            {u.role}
                          </span>
                        </td>
                        <td className="small text-muted">
                          {u.siteId
                            ? `Site #${u.siteId}`
                            : u.tenantId
                              ? `Tenant (${u.tenantId.slice(0, 8)})`
                              : u.companyId
                                ? `Company (${u.companyId.slice(0, 8)})`
                                : u.scopeType || 'Global'}
                        </td>
                        <td>
                          <StatusBadge status={u.status} />
                        </td>
                        <td className="small text-muted">{u.phone || '--'}</td>
                        <td className="text-end">
                          <div className="d-inline-flex gap-1">
                            <button
                              type="button"
                              className="btn btn-sm btn-light border p-1 px-2 text-primary"
                              title={`Edit ${u.name}`}
                              onClick={() => openEditUserModal(u)}
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-light border p-1 px-2 text-secondary"
                              title={`Change password for ${u.name}`}
                              onClick={() => {
                                setPasswordTarget(u);
                                setNewPassword('');
                                setConfirmPassword('');
                              }}
                            >
                              <KeyRound size={13} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-light border p-1 px-2 text-success"
                              title={`Unlock ${u.name}`}
                              onClick={() => setUnlockTarget(u)}
                            >
                              <Unlock size={13} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-light border p-1 px-2 text-danger"
                              title={`Delete ${u.name}`}
                              onClick={() => setDeleteUserTarget(u)}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {activeTab === 'ROLES' && (
          <>
            {rolesQuery.isLoading ? (
              <LoadingSkeleton rows={4} />
            ) : roles.length === 0 ? (
              <EmptyState
                title="No Custom Roles Configured"
                message="Create an RBAC role to assign granular permissions to users."
                action={
                  <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={openCreateRoleModal}>
                    Create Role
                  </button>
                }
              />
            ) : (
              <div className="sochiot-table-wrap">
                <table className="table ismart-list-table align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Role Name</th>
                      <th>Description</th>
                      <th>Permissions</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roles.map((r) => {
                      const codes = extractRolePermissionCodes(r);
                      return (
                        <tr key={r.id}>
                          <td className="fw-semibold text-primary">
                            <span className="d-inline-flex align-items-center gap-2">
                              <UserCheck size={14} />
                              <span>{r.name}</span>
                              {(r.isSystem || r.isPredefined) && (
                                <span className="badge bg-secondary-subtle text-secondary">System</span>
                              )}
                            </span>
                          </td>
                          <td className="small text-muted">{r.description || '--'}</td>
                          <td>
                            <div className="d-flex flex-wrap gap-1">
                              {codes.slice(0, 5).map((code) => (
                                <code key={code} className="px-2 py-0.5 rounded bg-light border small">
                                  {code}
                                </code>
                              ))}
                              {codes.length > 5 && (
                                <span className="badge bg-light text-muted border">
                                  +{codes.length - 5} more
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="text-end">
                            <div className="d-inline-flex gap-1">
                              <button
                                type="button"
                                className="btn btn-sm btn-light border p-1 px-2 text-primary"
                                title={`Edit role ${r.name}`}
                                onClick={() => openEditRoleModal(r)}
                              >
                                <Pencil size={13} />
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-light border p-1 px-2 text-secondary"
                                title={`Clone role ${r.name}`}
                                onClick={() => {
                                  setCloneTarget(r);
                                  setCloneName(`${r.name} Copy`);
                                }}
                              >
                                <Copy size={13} />
                              </button>
                              {!r.isSystem && !r.isPredefined && (
                                <button
                                  type="button"
                                  className="btn btn-sm btn-light border p-1 px-2 text-danger"
                                  title={`Delete role ${r.name}`}
                                  onClick={() => setDeleteRoleTarget(r)}
                                >
                                  <Trash2 size={13} />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add / Edit User Modal */}
      <Modal
        open={userModalOpen}
        title={editingUser ? `Edit User — ${editingUser.name}` : 'Create New User'}
        onClose={() => setUserModalOpen(false)}
        size="lg"
        footer={
          <>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              onClick={() => setUserModalOpen(false)}
              disabled={saveUserMutation.isPending}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary px-4"
              disabled={saveUserMutation.isPending}
              onClick={() => saveUserMutation.mutate()}
            >
              {saveUserMutation.isPending ? 'Saving...' : editingUser ? 'Save Changes' : 'Create User'}
            </button>
          </>
        }
      >
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label fw-medium">Full Name *</label>
            <input
              className="form-control"
              placeholder="e.g. Rajesh Padhi"
              value={userForm.name}
              onChange={(e) => setUserForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-medium">Email *</label>
            <input
              type="email"
              name="new-user-email"
              autoComplete="off"
              className="form-control"
              placeholder="e.g. rajesh@sochiot.com"
              value={userForm.email}
              onChange={(e) => setUserForm((f) => ({ ...f, email: e.target.value }))}
            />
          </div>

          {!editingUser && (
            <div className="col-md-6">
              <label className="form-label fw-medium">Password (min 6 chars, optional)</label>
              <div className="input-group">
                <input
                  type={showCreatePwd ? 'text' : 'password'}
                  name="new-user-password"
                  autoComplete="new-password"
                  className="form-control"
                  placeholder="Leave blank for invite-only setup"
                  value={userForm.password}
                  onChange={(e) => setUserForm((f) => ({ ...f, password: e.target.value }))}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  aria-label={showCreatePwd ? 'Hide password' : 'Show password'}
                  onClick={() => setShowCreatePwd((v) => !v)}
                >
                  {showCreatePwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          )}

          <div className="col-md-3">
            <label className="form-label fw-medium">Phone</label>
            <input
              className="form-control"
              placeholder="+91 ..."
              value={userForm.phone}
              onChange={(e) => setUserForm((f) => ({ ...f, phone: e.target.value }))}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label fw-medium">Employee ID</label>
            <input
              className="form-control"
              placeholder="EMP-101"
              value={userForm.employeeId}
              onChange={(e) => setUserForm((f) => ({ ...f, employeeId: e.target.value }))}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label fw-medium">System Role *</label>
            <select
              className="form-select"
              value={userForm.role}
              onChange={(e) => setUserForm((f) => ({ ...f, role: e.target.value }))}
            >
              {USER_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label fw-medium">RBAC Custom Role</label>
            <select
              className="form-select"
              value={userForm.bmsRoleId}
              onChange={(e) => setUserForm((f) => ({ ...f, bmsRoleId: e.target.value }))}
            >
              <option value="">-- Default Role Permissions --</option>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label fw-medium">Status *</label>
            <select
              className="form-select"
              value={userForm.status}
              onChange={(e) => setUserForm((f) => ({ ...f, status: e.target.value }))}
            >
              {USER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label fw-medium">Company Scope</label>
            <select
              className="form-select"
              value={userForm.companyId}
              onChange={(e) => {
                const nextCompanyId = e.target.value;
                setUserForm((f) => {
                  const keepTenant =
                    !nextCompanyId ||
                    scopes.tenants.some(
                      (t) => t.id === f.tenantId && (!t.companyId || t.companyId === nextCompanyId)
                    );
                  const nextTenantId = keepTenant ? f.tenantId : '';
                  const keepSite =
                    !nextTenantId ||
                    scopes.sites.some(
                      (s) => String(s.id) === f.siteId && s.tenantId === nextTenantId
                    );
                  return {
                    ...f,
                    companyId: nextCompanyId,
                    tenantId: nextTenantId,
                    siteId: keepSite ? f.siteId : '',
                  };
                });
              }}
            >
              <option value="">-- Any Company --</option>
              {scopes.companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label fw-medium">Tenant / Org Scope</label>
            <select
              className="form-select"
              value={userForm.tenantId}
              onChange={(e) => {
                const nextTenantId = e.target.value;
                setUserForm((f) => {
                  const keepSite =
                    !nextTenantId ||
                    scopes.sites.some(
                      (s) => String(s.id) === f.siteId && s.tenantId === nextTenantId
                    );
                  return {
                    ...f,
                    tenantId: nextTenantId,
                    companyId: nextTenantId ? '' : f.companyId,
                    siteId: keepSite ? f.siteId : '',
                  };
                });
              }}
            >
              <option value="">-- Any Tenant --</option>
              {scopes.tenants
                .filter((t) => !userForm.companyId || !t.companyId || t.companyId === userForm.companyId)
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label fw-medium">Primary Site</label>
            <select
              className="form-select"
              value={userForm.siteId}
              onChange={(e) => {
                const nextSiteId = e.target.value;
                const matchedSite = scopes.sites.find((s) => String(s.id) === nextSiteId);
                setUserForm((f) => ({
                  ...f,
                  siteId: nextSiteId,
                  tenantId: matchedSite?.tenantId || f.tenantId,
                  companyId: matchedSite?.tenantId ? '' : f.companyId,
                }));
              }}
            >
              <option value="">-- All Sites --</option>
              {scopes.sites
                .filter((s) => !userForm.tenantId || s.tenantId === userForm.tenantId)
                .map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    {s.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="col-12 border-top pt-3">
            <label className="form-label fw-medium d-block mb-2">Feature Access Permissions</label>
            <div className="d-flex flex-wrap gap-3">
              {FEATURE_FLAG_ITEMS.map(({ key, label }) => (
                <label key={key} className="form-check form-check-inline m-0 d-inline-flex align-items-center gap-2">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={Boolean(userForm.features[key])}
                    onChange={(e) =>
                      setUserForm((f) => ({
                        ...f,
                        features: { ...f.features, [key]: e.target.checked },
                      }))
                    }
                  />
                  <span className="small">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        open={Boolean(passwordTarget)}
        title={`Change Password — ${passwordTarget?.name || ''}`}
        onClose={() => setPasswordTarget(null)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setPasswordTarget(null)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary px-4"
              disabled={changePasswordMutation.isPending}
              onClick={() => changePasswordMutation.mutate()}
            >
              {changePasswordMutation.isPending ? 'Updating...' : 'Update Password'}
            </button>
          </>
        }
      >
        <form
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            changePasswordMutation.mutate();
          }}
          className="d-flex flex-column gap-3"
        >
          <input
            type="text"
            name="username"
            autoComplete="username"
            value={passwordTarget?.email || ''}
            readOnly
            tabIndex={-1}
            aria-hidden="true"
            style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: 0, height: 0 }}
          />
          <div>
            <label className="form-label fw-medium">New Password *</label>
            <div className="input-group">
              <input
                type={showNewPwd ? 'text' : 'password'}
                name="admin-new-password"
                autoComplete="new-password"
                className="form-control"
                placeholder="Minimum 6 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                aria-label={showNewPwd ? 'Hide new password' : 'Show new password'}
                onClick={() => setShowNewPwd((v) => !v)}
              >
                {showNewPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>
          <div>
            <label className="form-label fw-medium">Confirm Password *</label>
            <div className="input-group">
              <input
                type={showConfirmPwd ? 'text' : 'password'}
                name="admin-confirm-password"
                autoComplete="new-password"
                className="form-control"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                aria-label={showConfirmPwd ? 'Hide confirm password' : 'Show confirm password'}
                onClick={() => setShowConfirmPwd((v) => !v)}
              >
                {showConfirmPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Invite User Modal */}
      <Modal
        open={inviteOpen}
        title="Send User Invitation"
        onClose={() => setInviteOpen(false)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setInviteOpen(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary px-4"
              disabled={inviteMutation.isPending}
              onClick={() => inviteMutation.mutate()}
            >
              {inviteMutation.isPending ? 'Sending...' : 'Send Invite'}
            </button>
          </>
        }
      >
        <div className="d-flex flex-column gap-3">
          <div>
            <label className="form-label fw-medium">Email Address *</label>
            <input
              type="email"
              className="form-control"
              placeholder="invitee@company.com"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="form-label fw-medium">Role *</label>
            <select
              className="form-select"
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as BmsUserRole)}
            >
              {USER_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Modal>

      {/* Create / Edit Role Modal */}
      <Modal
        open={roleModalOpen}
        title={editingRole ? `Edit Role — ${editingRole.name}` : 'Create RBAC Role'}
        onClose={() => setRoleModalOpen(false)}
        size="lg"
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setRoleModalOpen(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary px-4"
              disabled={saveRoleMutation.isPending}
              onClick={() => saveRoleMutation.mutate()}
            >
              {saveRoleMutation.isPending ? 'Saving...' : 'Save Role'}
            </button>
          </>
        }
      >
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label fw-medium">Role Name *</label>
            <input
              className="form-control"
              placeholder="e.g. Facility Supervisor"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-medium">Description</label>
            <input
              className="form-control"
              placeholder="Optional description"
              value={roleDesc}
              onChange={(e) => setRoleDesc(e.target.value)}
            />
          </div>
          <div className="col-12">
            <label className="form-label fw-medium d-block mb-2">Permissions *</label>
            <div className="row g-2" style={{ maxHeight: 240, overflowY: 'auto' }}>
              {permissions.map((perm) => {
                const checked = rolePermCodes.includes(perm.code);
                return (
                  <div key={perm.code} className="col-md-6">
                    <label className="d-flex align-items-center gap-2 p-2 rounded border bg-light small cursor-pointer">
                      <input
                        type="checkbox"
                        className="form-check-input m-0"
                        checked={checked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setRolePermCodes((prev) => [...prev, perm.code]);
                          } else {
                            setRolePermCodes((prev) => prev.filter((c) => c !== perm.code));
                          }
                        }}
                      />
                      <span>
                        <strong>{perm.name}</strong> <code className="text-muted">({perm.code})</code>
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Modal>

      {/* Clone Role Modal */}
      <Modal
        open={Boolean(cloneTarget)}
        title={`Clone Role — ${cloneTarget?.name || ''}`}
        onClose={() => setCloneTarget(null)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setCloneTarget(null)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary px-4"
              disabled={cloneRoleMutation.isPending}
              onClick={() => cloneRoleMutation.mutate()}
            >
              {cloneRoleMutation.isPending ? 'Cloning...' : 'Clone Role'}
            </button>
          </>
        }
      >
        <div>
          <label className="form-label fw-medium">New Role Name *</label>
          <input
            className="form-control"
            value={cloneName}
            onChange={(e) => setCloneName(e.target.value)}
          />
        </div>
      </Modal>

      {/* Unlock Confirmation */}
      <ConfirmationModal
        open={Boolean(unlockTarget)}
        title="Unlock User Account"
        message={`Unlock account for "${unlockTarget?.name}" (${unlockTarget?.email}) and restore ACTIVE status?`}
        confirmLabel="Unlock Account"
        loading={unlockMutation.isPending}
        onCancel={() => setUnlockTarget(null)}
        onConfirm={() => {
          if (unlockTarget) unlockMutation.mutate(unlockTarget.id);
        }}
      />

      {/* Delete User Confirmation */}
      <ConfirmationModal
        open={Boolean(deleteUserTarget)}
        title="Delete User"
        message={`Are you sure you want to delete user "${deleteUserTarget?.name}" (${deleteUserTarget?.email})?`}
        confirmLabel="Delete User"
        danger={true}
        loading={deleteUserMutation.isPending}
        onCancel={() => setDeleteUserTarget(null)}
        onConfirm={() => {
          if (deleteUserTarget) deleteUserMutation.mutate(deleteUserTarget.id);
        }}
      />

      {/* Delete Role Confirmation */}
      <ConfirmationModal
        open={Boolean(deleteRoleTarget)}
        title="Delete Role"
        message={`Delete RBAC role "${deleteRoleTarget?.name}"?`}
        confirmLabel="Delete Role"
        danger={true}
        loading={deleteRoleMutation.isPending}
        onCancel={() => setDeleteRoleTarget(null)}
        onConfirm={() => {
          if (deleteRoleTarget) deleteRoleMutation.mutate(deleteRoleTarget.id);
        }}
      />
    </div>
  );
}
