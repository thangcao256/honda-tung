import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import type { Locale, WorkingHourRow } from '../config/site.config';
import { SERVICE_GROUPS_CONFIG } from '../config/site.config';
import {
  buildEditableOverride,
  buildPhoneContact,
  extractIframeSrc,
} from '../lib/configOverride';
import type {
  LocalizedBrandOverride,
  PublicConfigResponse,
  SiteOverridePayload,
} from '../types/siteOverride';

type AdminTab = 'general' | 'phones' | 'hours' | 'services';

export default function AdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>('general');
  const [editLocale, setEditLocale] = useState<Locale>('vi');
  const [draft, setDraft] = useState<SiteOverridePayload>(() =>
    buildEditableOverride(null),
  );
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [expandedServiceCode, setExpandedServiceCode] = useState<string | null>(
    'SV_01',
  );

  const loadAdminConfig = async () => {
    const res = await fetch('/api/admin/config', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('Không thể tải dữ liệu cấu hình từ D1.');
    }
    const data = (await res.json()) as PublicConfigResponse;
    setDraft(buildEditableOverride(data.config));
    setUpdatedAt(data.updatedAt);
  };

  useEffect(() => {
    let active = true;
    fetch('/api/admin/me', { cache: 'no-store' })
      .then((res) => (res.ok ? (res.json() as Promise<{ authenticated: boolean }>) : { authenticated: false }))
      .then(async (data) => {
        if (!active) return;
        setAuthenticated(Boolean(data.authenticated));
        if (data.authenticated) {
          await loadAdminConfig();
        }
      })
      .catch(() => {
        if (active) {
          setAuthError(
            'Không kết nối được Worker API (/api/admin/me). Hãy chạy bằng Cloudflare Worker hoặc kiểm tra triển khai.',
          );
        }
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setAuthError(data.error ?? 'Đăng nhập thất bại.');
        return;
      }
      setPassword('');
      setAuthenticated(true);
      await loadAdminConfig();
    } catch {
      setAuthError('Không kết nối được máy chủ xác thực.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
    setAuthenticated(false);
    setStatusMessage(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        updatedAt?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatusMessage({
          type: 'error',
          text: data.error ?? 'Lưu cấu hình thất bại.',
        });
        return;
      }
      setUpdatedAt(data.updatedAt ?? new Date().toISOString());
      setStatusMessage({
        type: 'success',
        text: 'Đã lưu cấu hình lên Cloudflare D1 thành công.',
      });
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Lỗi kết nối khi lưu lên Cloudflare D1.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    const confirmed = window.confirm(
      'Khôi phục toàn bộ thông tin về cấu hình mặc định trong site.config.ts? Dữ liệu chỉnh sửa trên D1 sẽ bị xóa.',
    );
    if (!confirmed) return;

    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/admin/config', { method: 'DELETE' });
      if (!res.ok) {
        setStatusMessage({
          type: 'error',
          text: 'Không thể khôi phục cấu hình mặc định.',
        });
        return;
      }
      setDraft(buildEditableOverride(null));
      setUpdatedAt(null);
      setStatusMessage({
        type: 'success',
        text: 'Đã khôi phục về dữ liệu mặc định.',
      });
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Lỗi kết nối khi khôi phục dữ liệu.',
      });
    } finally {
      setSaving(false);
    }
  };

  const updateLocaleField = <K extends keyof LocalizedBrandOverride>(
    lang: Locale,
    field: K,
    value: LocalizedBrandOverride[K],
  ) => {
    setDraft((prev) => ({
      ...prev,
      locales: {
        ...prev.locales,
        [lang]: {
          ...prev.locales?.[lang],
          [field]: value,
        },
      },
    }));
  };

  const updatePhone = (index: number, display: string) => {
    setDraft((prev) => {
      const phones = [...(prev.contact?.phones ?? [])];
      phones[index] = buildPhoneContact(display);
      return {
        ...prev,
        contact: {
          ...prev.contact,
          phones,
        },
      };
    });
  };

  const addPhone = () => {
    setDraft((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        phones: [...(prev.contact?.phones ?? []), buildPhoneContact('')],
      },
    }));
  };

  const removePhone = (index: number) => {
    setDraft((prev) => {
      const phones = [...(prev.contact?.phones ?? [])];
      phones.splice(index, 1);
      return {
        ...prev,
        contact: {
          ...prev.contact,
          phones,
        },
      };
    });
  };

  const updateWorkingHour = (
    lang: Locale,
    index: number,
    patch: Partial<WorkingHourRow>,
  ) => {
    const current = [...(draft.locales?.[lang]?.workingHours ?? [])];
    current[index] = { ...current[index], ...patch };
    updateLocaleField(lang, 'workingHours', current);
  };

  const addWorkingHour = (lang: Locale) => {
    const current = [...(draft.locales?.[lang]?.workingHours ?? [])];
    current.push({ days: '', hours: '', statusNote: '' });
    updateLocaleField(lang, 'workingHours', current);
  };

  const removeWorkingHour = (lang: Locale, index: number) => {
    const current = [...(draft.locales?.[lang]?.workingHours ?? [])];
    current.splice(index, 1);
    updateLocaleField(lang, 'workingHours', current);
  };

  const toggleServiceGroup = (code: string, enabled: boolean) => {
    setDraft((prev) => ({
      ...prev,
      services: {
        ...prev.services,
        [code]: {
          ...prev.services?.[code],
          enabled,
        },
      },
    }));
  };

  const updateServiceDesc = (code: string, lang: Locale, value: string) => {
    setDraft((prev) => ({
      ...prev,
      services: {
        ...prev.services,
        [code]: {
          ...prev.services?.[code],
          shortDesc: {
            ...prev.services?.[code]?.shortDesc,
            [lang]: value,
          },
        },
      },
    }));
  };

  const toggleServiceItem = (code: string, itemId: string, enabled: boolean) => {
    setDraft((prev) => ({
      ...prev,
      services: {
        ...prev.services,
        [code]: {
          ...prev.services?.[code],
          items: {
            ...prev.services?.[code]?.items,
            [itemId]: enabled,
          },
        },
      },
    }));
  };

  const setAllGroupItems = (code: string, enabled: boolean) => {
    const group = SERVICE_GROUPS_CONFIG.find((g) => g.code === code);
    if (!group) return;
    const nextItems: Record<string, boolean> = {};
    for (const item of group.items) {
      nextItems[item.id] = enabled;
    }
    setDraft((prev) => ({
      ...prev,
      services: {
        ...prev.services,
        [code]: {
          ...prev.services?.[code],
          items: nextItems,
        },
      },
    }));
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F6F3] font-mono text-xs text-[#5A5F62]">
        Đang kiểm tra phiên quản trị...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F6F3] px-4 py-12 text-[#161819]">
        <div className="w-full max-w-md overflow-hidden rounded-[2px] border border-[#D6D9D3] bg-white shadow-sm">
          <div className="border-b border-[#2E3234] bg-[#181A1B] px-6 py-5 text-[#F5F6F3]">
            <div className="flex items-center gap-2.5">
              <span className="h-5 w-[3px] bg-[#B82925]" aria-hidden="true" />
              <h1 className="text-base font-semibold tracking-tight">
                Honda Tùng — Quản trị cấu hình
              </h1>
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-[#A4AAAE]">
              Cloudflare Workers + D1 SQLite
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5 p-6">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#5A5F62]"
              >
                Mật khẩu quản trị
              </label>
              <div className="relative mt-2">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A5F62]"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="Nhập mật khẩu quản trị"
                  className="min-h-[46px] w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] py-2.5 pl-10 pr-11 text-sm text-[#161819] focus:border-[#181A1B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[2px] text-[#5A5F62] hover:bg-[#ECEEE9]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {authError && (
              <p
                role="alert"
                className="rounded-[2px] border border-[#B82925]/35 bg-[#B82925]/8 px-3.5 py-2.5 text-xs leading-relaxed text-[#B82925]"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[2px] bg-[#B82925] px-4 py-2.5 text-sm font-medium text-[#F5F6F3] transition-colors hover:bg-[#9E211E] disabled:opacity-60"
            >
              {loggingIn ? 'Đang xác thực...' : 'Đăng nhập quản trị'}
            </button>

            <div className="border-t border-[#D6D9D3] pt-4 text-center">
              <a
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5F62] hover:text-[#161819]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quay lại trang chủ</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const currentLocaleDraft = draft.locales?.[editLocale] ?? {};

  return (
    <div className="min-h-screen bg-[#F5F6F3] pb-16 text-[#161819]">
      <header className="sticky top-0 z-30 border-b border-[#2E3234] bg-[#181A1B] text-[#F5F6F3]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="h-6 w-[3px] bg-[#B82925]" aria-hidden="true" />
            <div>
              <h1 className="text-sm font-semibold sm:text-base">
                Quản trị Website Honda Tùng
              </h1>
              <p className="font-mono text-[11px] text-[#A4AAAE]">
                {updatedAt
                  ? `Cập nhật D1: ${new Date(updatedAt).toLocaleString('vi-VN')}`
                  : 'Đang dùng dữ liệu mặc định (site.config.ts)'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] border border-[#2E3234] px-3 py-1.5 text-xs font-medium text-[#F5F6F3] hover:border-[#F5F6F3]/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Trang chủ</span>
            </a>

            <button
              type="button"
              onClick={handleReset}
              disabled={saving}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] border border-[#2E3234] px-3 py-1.5 text-xs font-medium text-[#A4AAAE] hover:border-[#C99D28] hover:text-[#C99D28] disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Mặc định</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] bg-[#B82925] px-4 py-1.5 text-xs font-medium text-[#F5F6F3] hover:bg-[#9E211E] disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{saving ? 'Đang lưu...' : 'Lưu lên DB'}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Đăng xuất"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] border border-[#2E3234] px-3 py-1.5 text-xs font-medium text-[#A4AAAE] hover:border-[#F5F6F3]/40 hover:text-[#F5F6F3]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 pt-6 sm:px-6">
        {statusMessage && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2 rounded-[2px] border px-4 py-3 text-sm ${
              statusMessage.type === 'success'
                ? 'border-[#849C84] bg-[#849C84]/15 text-[#161819]'
                : 'border-[#B82925]/40 bg-[#B82925]/10 text-[#B82925]'
            }`}
          >
            {statusMessage.type === 'success' && (
              <Check className="h-4 w-4 shrink-0 text-[#4B6B50]" aria-hidden="true" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        <div className="mb-6 grid grid-cols-2 gap-2 sm:inline-flex sm:flex-wrap">
          {(
            [
              { id: 'general', label: 'Thông tin chung & Bản đồ' },
              { id: 'phones', label: 'Hotline & Zalo' },
              { id: 'hours', label: 'Giờ làm việc' },
              { id: 'services', label: 'Dịch vụ (SV_01–SV_12)' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[44px] rounded-[2px] border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                tab === t.id
                  ? 'border-[#181A1B] bg-[#181A1B] text-[#F5F6F3]'
                  : 'border-[#D6D9D3] bg-white text-[#161819] hover:border-[#849C84]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {(tab === 'general' || tab === 'hours') && (
          <div className="mb-5 flex items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#5A5F62]">
              Ngôn ngữ chỉnh sửa:
            </span>
            {(['vi', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setEditLocale(code)}
                className={`min-h-[34px] rounded-[2px] border px-3 py-1 font-mono text-xs uppercase ${
                  editLocale === code
                    ? 'border-[#181A1B] bg-[#181A1B] text-[#F5F6F3]'
                    : 'border-[#D6D9D3] bg-white text-[#5A5F62]'
                }`}
              >
                {code === 'vi' ? 'Tiếng Việt (VI)' : 'English (EN)'}
              </button>
            ))}
          </div>
        )}

        {tab === 'general' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="space-y-4 rounded-[2px] border border-[#D6D9D3] bg-white p-5 sm:p-6">
              <h2 className="border-b border-[#D6D9D3] pb-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#161819]">
                Nội dung cửa hàng ({editLocale.toUpperCase()})
              </h2>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">Tên cửa hàng</span>
                <input
                  type="text"
                  value={currentLocaleDraft.fullName ?? ''}
                  onChange={(e) => updateLocaleField(editLocale, 'fullName', e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">Phụ đề trên thanh điều hướng</span>
                <input
                  type="text"
                  value={currentLocaleDraft.headerSubtitle ?? ''}
                  onChange={(e) =>
                    updateLocaleField(editLocale, 'headerSubtitle', e.target.value)
                  }
                  className="mt-1.5 min-h-[42px] w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">Tiêu đề Hero</span>
                <input
                  type="text"
                  value={currentLocaleDraft.heroHeadline ?? ''}
                  onChange={(e) =>
                    updateLocaleField(editLocale, 'heroHeadline', e.target.value)
                  }
                  className="mt-1.5 min-h-[42px] w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">Mô tả Hero</span>
                <textarea
                  rows={3}
                  value={currentLocaleDraft.heroSubheadline ?? ''}
                  onChange={(e) =>
                    updateLocaleField(editLocale, 'heroSubheadline', e.target.value)
                  }
                  className="mt-1.5 w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">Địa chỉ hiển thị</span>
                <input
                  type="text"
                  value={currentLocaleDraft.addressValue ?? ''}
                  onChange={(e) =>
                    updateLocaleField(editLocale, 'addressValue', e.target.value)
                  }
                  className="mt-1.5 min-h-[42px] w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">Ghi chú chỉ đường / đỗ xe</span>
                <input
                  type="text"
                  value={currentLocaleDraft.directionHint ?? ''}
                  onChange={(e) =>
                    updateLocaleField(editLocale, 'directionHint', e.target.value)
                  }
                  className="mt-1.5 min-h-[42px] w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">Ghi chú đầu mục Liên hệ</span>
                <textarea
                  rows={2}
                  value={currentLocaleDraft.placeholderNotice ?? ''}
                  onChange={(e) =>
                    updateLocaleField(editLocale, 'placeholderNotice', e.target.value)
                  }
                  className="mt-1.5 w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 text-sm"
                />
              </label>
            </section>

            <section className="space-y-4 rounded-[2px] border border-[#D6D9D3] bg-white p-5 sm:p-6">
              <h2 className="border-b border-[#D6D9D3] pb-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#161819]">
                Google Maps &amp; Tọa độ (Dùng chung VI &amp; EN)
              </h2>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">Tọa độ hiển thị</span>
                <input
                  type="text"
                  value={draft.contact?.coordinates ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, coordinates: e.target.value },
                    }))
                  }
                  className="mt-1.5 min-h-[42px] w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 font-mono text-xs"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">
                  Link mở Google Maps (nút chỉ đường)
                </span>
                <textarea
                  rows={3}
                  value={draft.contact?.mapUrl ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, mapUrl: e.target.value },
                    }))
                  }
                  className="mt-1.5 w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 font-mono text-xs"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#5A5F62]">
                  Mã nhúng Google Maps (dán link embed hoặc nguyên thẻ &lt;iframe&gt;)
                </span>
                <textarea
                  rows={4}
                  value={draft.contact?.mapEmbedUrl ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: {
                        ...prev.contact,
                        mapEmbedUrl: extractIframeSrc(e.target.value),
                      },
                    }))
                  }
                  className="mt-1.5 w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-2 font-mono text-xs"
                />
              </label>
            </section>
          </div>
        )}

        {tab === 'phones' && (
          <section className="max-w-2xl space-y-4 rounded-[2px] border border-[#D6D9D3] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#D6D9D3] pb-3">
              <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#161819]">
                Danh sách Hotline &amp; Zalo
              </h2>
              <button
                type="button"
                onClick={addPhone}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] bg-[#181A1B] px-3 py-1.5 text-xs font-medium text-[#F5F6F3] hover:bg-[#B82925]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Thêm số</span>
              </button>
            </div>

            <div className="space-y-3">
              {(draft.contact?.phones ?? []).map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-2 rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] p-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex-1">
                    <input
                      type="text"
                      value={item.display}
                      onChange={(e) => updatePhone(idx, e.target.value)}
                      placeholder="Ví dụ: 0988 189 872"
                      className="min-h-[42px] w-full rounded-[2px] border border-[#D6D9D3] bg-white px-3 py-2 font-mono text-sm"
                    />
                    <p className="mt-1 font-mono text-[11px] text-[#5A5F62]">
                      {item.telHref || 'tel:...'} · {item.zaloUrl || 'https://zalo.me/...'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removePhone(idx)}
                    aria-label="Xóa số điện thoại"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-[2px] border border-[#D6D9D3] bg-white px-3 text-xs text-[#B82925] hover:border-[#B82925]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Xóa</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === 'hours' && (
          <section className="max-w-3xl space-y-4 rounded-[2px] border border-[#D6D9D3] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#D6D9D3] pb-3">
              <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#161819]">
                Khung giờ làm việc ({editLocale.toUpperCase()})
              </h2>
              <button
                type="button"
                onClick={() => addWorkingHour(editLocale)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] bg-[#181A1B] px-3 py-1.5 text-xs font-medium text-[#F5F6F3] hover:bg-[#B82925]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Thêm dòng</span>
              </button>
            </div>

            <div className="space-y-3">
              {(currentLocaleDraft.workingHours ?? []).map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-2 rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] p-3.5 sm:grid-cols-[1fr_1fr_1fr_auto]"
                >
                  <input
                    type="text"
                    value={row.days}
                    onChange={(e) =>
                      updateWorkingHour(editLocale, idx, { days: e.target.value })
                    }
                    placeholder="Ngày (vd: Thứ 2 – Thứ 7)"
                    className="min-h-[42px] rounded-[2px] border border-[#D6D9D3] bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={row.hours}
                    onChange={(e) =>
                      updateWorkingHour(editLocale, idx, { hours: e.target.value })
                    }
                    placeholder="Giờ (vd: 07:30 – 19:00)"
                    className="min-h-[42px] rounded-[2px] border border-[#D6D9D3] bg-white px-3 py-2 font-mono text-xs"
                  />
                  <input
                    type="text"
                    value={row.statusNote ?? ''}
                    onChange={(e) =>
                      updateWorkingHour(editLocale, idx, {
                        statusNote: e.target.value || undefined,
                      })
                    }
                    placeholder="Ghi chú nhỏ (tùy chọn)"
                    className="min-h-[42px] rounded-[2px] border border-[#D6D9D3] bg-white px-3 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeWorkingHour(editLocale, idx)}
                    aria-label="Xóa dòng giờ làm việc"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] border border-[#D6D9D3] bg-white px-3 text-[#B82925] hover:border-[#B82925]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === 'services' && (
          <div className="space-y-3">
            {SERVICE_GROUPS_CONFIG.map((group) => {
              const gState = draft.services?.[group.code];
              const isGroupEnabled = gState?.enabled ?? group.enabled;
              const isExpanded = expandedServiceCode === group.code;
              const enabledItemCount = group.items.filter(
                (it) => gState?.items?.[it.id] ?? it.enabled,
              ).length;

              return (
                <div
                  key={group.code}
                  className="overflow-hidden rounded-[2px] border border-[#D6D9D3] bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
                    <div className="flex items-center gap-3">
                      <input
                        id={`toggle-${group.code}`}
                        type="checkbox"
                        checked={isGroupEnabled}
                        onChange={(e) =>
                          toggleServiceGroup(group.code, e.target.checked)
                        }
                        className="h-4 w-4 accent-[#B82925]"
                      />
                      <label htmlFor={`toggle-${group.code}`} className="cursor-pointer">
                        <span className="mr-2 font-mono text-xs font-medium text-[#C99D28]">
                          {group.code}
                        </span>
                        <span className="text-sm font-semibold text-[#161819]">
                          {group.titleVi}
                        </span>
                        <span className="ml-2 hidden font-mono text-[11px] text-[#5A5F62] sm:inline">
                          ({enabledItemCount}/{group.items.length} hạng mục bật)
                        </span>
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedServiceCode(isExpanded ? null : group.code)
                      }
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] px-3 py-1.5 text-xs font-medium text-[#161819] hover:border-[#849C84]"
                    >
                      <span>{isExpanded ? 'Thu gọn' : 'Chi tiết hạng mục'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="space-y-4 border-t border-[#D6D9D3] bg-[#F5F6F3]/60 p-4 sm:p-5">
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        <label className="block">
                          <span className="text-xs font-medium text-[#5A5F62]">
                            Mô tả ngắn (Tiếng Việt)
                          </span>
                          <textarea
                            rows={2}
                            value={gState?.shortDesc?.vi ?? group.shortDesc.vi}
                            onChange={(e) =>
                              updateServiceDesc(group.code, 'vi', e.target.value)
                            }
                            className="mt-1 w-full rounded-[2px] border border-[#D6D9D3] bg-white px-3 py-2 text-xs"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-medium text-[#5A5F62]">
                            Short description (English)
                          </span>
                          <textarea
                            rows={2}
                            value={gState?.shortDesc?.en ?? group.shortDesc.en}
                            onChange={(e) =>
                              updateServiceDesc(group.code, 'en', e.target.value)
                            }
                            className="mt-1 w-full rounded-[2px] border border-[#D6D9D3] bg-white px-3 py-2 text-xs"
                          />
                        </label>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5A5F62]">
                          Bật / Tắt từng hạng mục
                        </span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setAllGroupItems(group.code, true)}
                            className="rounded-[2px] border border-[#D6D9D3] bg-white px-2.5 py-1 text-xs text-[#161819] hover:border-[#849C84]"
                          >
                            Bật tất cả
                          </button>
                          <button
                            type="button"
                            onClick={() => setAllGroupItems(group.code, false)}
                            className="rounded-[2px] border border-[#D6D9D3] bg-white px-2.5 py-1 text-xs text-[#5A5F62] hover:border-[#B82925] hover:text-[#B82925]"
                          >
                            Tắt tất cả
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {group.items.map((item) => {
                          const checked = gState?.items?.[item.id] ?? item.enabled;
                          return (
                            <label
                              key={item.id}
                              className="flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-[2px] border border-[#D6D9D3] bg-white px-3 py-2.5 text-xs"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) =>
                                  toggleServiceItem(
                                    group.code,
                                    item.id,
                                    e.target.checked,
                                  )
                                }
                                className="mt-0.5 h-4 w-4 shrink-0 accent-[#B82925]"
                              />
                              <span className="leading-snug text-[#161819]">
                                {item.label.vi}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
