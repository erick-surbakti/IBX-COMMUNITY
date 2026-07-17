import { NextRequest, NextResponse } from "next/server";
import { getMember, MembersError, softDeleteMember, updateMember } from "@/lib/server/members";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

function errorResponse(error: unknown) {
  if (error instanceof MembersError) return NextResponse.json({ success: false, data: null, message: error.message }, { status: error.status });
  console.error("Member API error", error);
  return NextResponse.json({ success: false, data: null, message: "Terjadi kesalahan pada server." }, { status: 500 });
}

export async function GET(_: NextRequest, { params }: Context) {
  try {
    const { id } = await params;
    return NextResponse.json({ success: true, data: await getMember(id, true), message: "" });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: NextRequest, { params }: Context) {
  try {
    const { id } = await params;
    return NextResponse.json({ success: true, data: await updateMember(id, await request.json()), message: "Anggota berhasil diperbarui." });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(_: NextRequest, { params }: Context) {
  try {
    const { id } = await params;
    return NextResponse.json({ success: true, data: await softDeleteMember(id), message: "Anggota berhasil dihapus secara lunak." });
  } catch (error) {
    return errorResponse(error);
  }
}
