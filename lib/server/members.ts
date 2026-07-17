import { randomBytes } from "crypto";
import type { QueryResultRow } from "pg";
import { db } from "@/lib/server/db";
import type { Member, MemberInput, MemberQuery } from "@/lib/types";

type UserRow = QueryResultRow & {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  role: string;
  active: boolean;
  created_at: Date | string;
};

type MemberPayload = Omit<MemberInput, "status"> & { status?: Member["status"] };

export class MembersError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}

function toMember(row: UserRow): Member {
  return {
    id: row.id,
    name: row.name,
    email: row.email ?? "",
    phone_number: row.phone ?? "",
    role: row.role === "admin" ? "admin" : "member",
    status: row.active ? "active" : "inactive",
    joined_at: new Date(row.created_at).toISOString()
  };
}

function normalizePayload(input: unknown): Required<MemberPayload> {
  if (!input || typeof input !== "object") throw new MembersError("Payload tidak valid.");
  const body = input as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone_number = typeof body.phone_number === "string" ? body.phone_number.trim() : "";
  const role = body.role === "admin" ? "admin" : body.role === "member" ? "member" : null;
  const status = body.status === "inactive" ? "inactive" : body.status === "active" ? "active" : null;
  if (!name || !email || !role || !status) throw new MembersError("Nama, email, role, dan status wajib valid.");
  if (!email.includes("@")) throw new MembersError("Format email tidak valid.");
  return { name, email, phone_number, role, status };
}

function isUniqueViolation(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505";
}

export async function listMembers(query: MemberQuery): Promise<Member[]> {
  const where = ["role = 'customer'"];
  const values: string[] = [];

  if (query.status === "inactive") where.push("active = FALSE");
  if (query.status === "active") where.push("active = TRUE");
  if (query.role === "admin") where.push("FALSE");
  if (query.search?.trim()) {
    values.push(query.search.trim(), query.search.trim());
    const emailParam = values.length;
    const nameParam = emailParam - 1;
    where.push(`(name ILIKE '%' || $${nameParam} || '%' OR COALESCE(email, '') ILIKE '%' || $${emailParam} || '%')`);
  }
  const { rows } = await db.query<UserRow>(`
    SELECT id, name, email, phone, role, active, created_at
    FROM booking.users
    WHERE ${where.join(" AND ")}
    ORDER BY created_at DESC
  `, values);
  return rows.map(toMember);
}

export async function getMember(id: string, includeInactive = false): Promise<Member> {
  const { rows } = await db.query<UserRow>(`
    SELECT id, name, email, phone, role, active, created_at
    FROM booking.users
    WHERE id = $1 AND role = 'customer' ${includeInactive ? "" : "AND active = TRUE"}
  `, [id]);
  if (!rows[0]) throw new MembersError("Anggota tidak ditemukan.", 404);
  return toMember(rows[0]);
}

export async function createMember(input: unknown): Promise<Member> {
  const member = normalizePayload(input);
  const id = `usr_${randomBytes(8).toString("hex")}`;
  try {
    const { rows } = await db.query<UserRow>(`
      INSERT INTO booking.users (id, name, email, phone, role, active, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, NOW())
      RETURNING id, name, email, phone, role, active, created_at
    `, [id, member.name, member.email, member.phone_number || null, "customer", member.status === "active"]);
    return toMember(rows[0]);
  } catch (error) {
    if (isUniqueViolation(error)) throw new MembersError("Email atau nomor telepon sudah digunakan.", 409);
    throw error;
  }
}

export async function updateMember(id: string, input: unknown): Promise<Member> {
  const member = normalizePayload(input);
  try {
    const { rows } = await db.query<UserRow>(`
      UPDATE booking.users
      SET name = $2, email = $3, phone = $4, role = $5, active = $6
      WHERE id = $1 AND role = 'customer'
      RETURNING id, name, email, phone, role, active, created_at
    `, [id, member.name, member.email, member.phone_number || null, "customer", member.status === "active"]);
    if (!rows[0]) throw new MembersError("Anggota tidak ditemukan.", 404);
    return toMember(rows[0]);
  } catch (error) {
    if (isUniqueViolation(error)) throw new MembersError("Email atau nomor telepon sudah digunakan.", 409);
    throw error;
  }
}

export async function softDeleteMember(id: string): Promise<Member> {
  const { rows } = await db.query<UserRow>(`
    UPDATE booking.users
    SET active = FALSE
    WHERE id = $1 AND role = 'customer' AND active = TRUE
    RETURNING id, name, email, phone, role, active, created_at
  `, [id]);
  if (!rows[0]) throw new MembersError("Anggota tidak ditemukan atau sudah dihapus.", 404);
  return toMember(rows[0]);
}
