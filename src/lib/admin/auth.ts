
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function requireAdmin() {
  const supabase = await createClient();

  // Verify the current authenticated user
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/auth");
  }

  // Verify administrator privileges in Supabase
  const { data: admin, error: adminError } = await supabase
    .from("zentrix_admins")
    .select("user_id, role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError || !admin) {
    redirect("/");
  }

  return {
    user,
    role: admin.role,
    isSuperAdmin: admin.role === "super_admin",
  };
}

export async function requireSuperAdmin() {
  const admin = await requireAdmin();

  if (!admin.isSuperAdmin) {
    redirect("/");
  }

  return admin;
}
