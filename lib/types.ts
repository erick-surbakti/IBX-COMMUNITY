export type MemberRole = "admin" | "member";
export type MemberStatus = "active" | "inactive";

export type Member = {
  id: number;
  name: string;
  email: string;
  phone_number: string;
  role: MemberRole;
  status: MemberStatus;
  joined_at: string;
};

export type MemberInput = {
  name: string;
  email: string;
  phone_number: string;
  role: MemberRole;
  status: MemberStatus;
};

export type ApiResponse<T> = {
  success: boolean;
  data: T;
  message: string;
};

export type MemberQuery = {
  search?: string;
  status?: "all" | MemberStatus;
  role?: "all" | MemberRole;
};
