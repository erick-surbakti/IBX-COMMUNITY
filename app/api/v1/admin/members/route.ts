import { NextRequest, NextResponse } from "next/server";
import { createMember, listMembers, MembersError } from "@/lib/server/members";

export const runtime = "nodejs";

function errorResponse(error: unknown) {
  if (error instanceof MembersError) return NextResponse.json({ success: false, data: null, message: error.message }, { status: error.status });
  console.error("Members API error", error);
  return NextResponse.json({ success: false, data: null, message: "Terjadi kesalahan pada server." }, { status: 500 });
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const status = searchParams.get("status");
    const role = searchParams.get("role");
    const data = await listMembers({
      search: searchParams.get("search") ?? undefined,
      status: status === "active" || status === "inactive" ? status : "all",
      role: role === "admin" || role === "member" ? role : "all"
    });
    return NextResponse.json({ success: true, data, message: "" });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await createMember(await request.json());
    return NextResponse.json({ success: true, data, message: "Anggota berhasil ditambahkan." }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
