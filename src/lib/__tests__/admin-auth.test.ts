import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

vi.mock("../supabase/client", () => ({
  supabase: null,
  isSupabaseConfigured: false,
}));

import { useAdminAuth } from "../admin-auth";

describe("useAdminAuth (fallback mode)", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_ADMIN_PASS = "secret123";
  });

  it("starts unauthenticated when no session is stored", async () => {
    const { result } = renderHook(() => useAdminAuth());
    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(false);
    });
  });

  it("rejects invalid password and accepts valid fallback password", async () => {
    const { result } = renderHook(() => useAdminAuth());
    await waitFor(() => expect(result.current.isAuthenticated).toBe(false));

    let badResult: { success: boolean; error?: string } | undefined;
    await act(async () => {
      badResult = await result.current.login("admin@peakmimarlik.com", "wrong");
    });
    expect(badResult?.success).toBe(false);
    expect(result.current.isAuthenticated).toBe(false);

    let goodResult: { success: boolean; error?: string } | undefined;
    await act(async () => {
      goodResult = await result.current.login("admin@peakmimarlik.com", "secret123");
    });
    expect(goodResult?.success).toBe(true);
    expect(result.current.isAuthenticated).toBe(true);
  });

  it("clears auth state and redirects to /mertkaanerdem/login on logout", async () => {
    localStorage.setItem("peak_mimarlik_admin_authenticated", "true");
    const { result } = renderHook(() => useAdminAuth());

    await waitFor(() => expect(result.current.isAuthenticated).toBe(true));

    await act(async () => {
      await result.current.logout();
    });

    expect(result.current.isAuthenticated).toBe(false);
    expect(localStorage.getItem("peak_mimarlik_admin_authenticated")).toBeNull();
    expect(mockPush).toHaveBeenCalledWith("/mertkaanerdem/login");
  });

  it("returns error from updatePassword when Supabase is not configured", async () => {
    const { result } = renderHook(() => useAdminAuth());
    let res: { success: boolean; error?: string } | undefined;
    await act(async () => {
      res = await result.current.updatePassword("newpass123");
    });
    expect(res?.success).toBe(false);
    expect(res?.error).toContain("Supabase");
  });
});
