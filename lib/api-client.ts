"use client";

import { getToken, setToken } from "./auth";
import { seedMembers } from "./seed-demo";
import type { ApiResponse, Member, MemberInput, MemberQuery } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

let demoMode = false;
let demoMembers: Member[] = [...seedMembers];

function enableDemoMode() {
  demoMode = true;
}

function ok<T>(data: T, message = ""): ApiResponse<T> {
  return { success: true, data, message };
}

async function request<T>(path: string, init?: RequestInit): Promise<ApiResponse<T>> {
  if (demoMode) {
    throw new Error("Demo mode active");
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 1200);
  const headers = new Headers(init?.headers);
  headers.set("Content-Type", "application/json");
  const token = getToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers,
      signal: controller.signal
    });

    const payload = (await response.json().catch(() => null)) as ApiResponse<T> | null;
    if (!response.ok || !payload?.success) {
      throw new Error(payload?.message || "Request ke indobox-cms gagal");
    }
    return payload;
  } finally {
    window.clearTimeout(timeout);
  }
}

function filterMembers(query?: MemberQuery) {
  const search = query?.search?.trim().toLowerCase() ?? "";
  return demoMembers.filter((member) => {
    const matchesSearch =
      !search ||
      member.name.toLowerCase().includes(search) ||
      member.email.toLowerCase().includes(search);
    const matchesStatus = !query?.status || query.status === "all" || member.status === query.status;
    const matchesRole = !query?.role || query.role === "all" || member.role === query.role;
    return matchesSearch && matchesStatus && matchesRole;
  });
}

export function isDemoMode() {
  return demoMode;
}

export function demoMessage() {
  return "Tidak terhubung ke server. Menampilkan data contoh sementara.";
}

export const apiClient = {
  async login(email: string, password: string) {
    try {
      const response = await request<{ token?: string; access_token?: string }>("/v1/admin/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      setToken(response.data.token ?? response.data.access_token ?? null);
      return response;
    } catch {
      enableDemoMode();
      setToken("demo-token");
      return ok({ token: "demo-token" }, "Login demo aktif");
    }
  },

  async listMembers(query?: MemberQuery) {
    try {
      const params = new URLSearchParams();
      if (query?.search) params.set("search", query.search);
      if (query?.status && query.status !== "all") params.set("status", query.status);
      if (query?.role && query.role !== "all") params.set("role", query.role);
      const suffix = params.toString() ? `?${params.toString()}` : "";
      return await request<Member[]>(`/v1/admin/members${suffix}`);
    } catch {
      enableDemoMode();
      return ok(filterMembers(query));
    }
  },

  async getMember(id: number) {
    try {
      return await request<Member>(`/v1/admin/members/${id}`);
    } catch {
      enableDemoMode();
      const member = demoMembers.find((item) => item.id === id);
      if (!member) throw new Error("Anggota tidak ditemukan");
      return ok(member);
    }
  },

  async createMember(input: MemberInput) {
    try {
      return await request<Member>("/v1/admin/members", {
        method: "POST",
        body: JSON.stringify(input)
      });
    } catch {
      enableDemoMode();
      const member: Member = {
        ...input,
        id: Math.max(0, ...demoMembers.map((item) => item.id)) + 1,
        joined_at: new Date().toISOString()
      };
      demoMembers = [member, ...demoMembers];
      return ok(member, "Anggota demo ditambahkan");
    }
  },

  async updateMember(id: number, input: MemberInput) {
    try {
      return await request<Member>(`/v1/admin/members/${id}`, {
        method: "PATCH",
        body: JSON.stringify(input)
      });
    } catch {
      enableDemoMode();
      const index = demoMembers.findIndex((item) => item.id === id);
      if (index < 0) throw new Error("Anggota tidak ditemukan");
      const updated = { ...demoMembers[index], ...input };
      demoMembers = demoMembers.map((item) => (item.id === id ? updated : item));
      return ok(updated, "Anggota demo diperbarui");
    }
  },

  async deactivateMember(id: number) {
    try {
      return await request<Member>(`/v1/admin/members/${id}`, {
        method: "DELETE"
      });
    } catch {
      enableDemoMode();
      const member = demoMembers.find((item) => item.id === id);
      if (!member) throw new Error("Anggota tidak ditemukan");
      const updated = { ...member, status: "inactive" as const };
      demoMembers = demoMembers.map((item) => (item.id === id ? updated : item));
      return ok(updated, "Anggota demo dinonaktifkan");
    }
  },

  async stats() {
    const members = (await this.listMembers()).data;
    return ok({
      total: members.length,
      active: members.filter((item) => item.status === "active").length,
      inactive: members.filter((item) => item.status === "inactive").length,
      admins: members.filter((item) => item.role === "admin").length
    });
  }
};
