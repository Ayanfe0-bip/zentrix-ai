
import { requireAdmin } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function saveConfiguration(formData: FormData) {
  "use server";

  const admin = await requireAdmin();
  const supabase = await createClient();

  const rawConfig = formData.get("config");

  if (typeof rawConfig !== "string") {
    redirect("/admin/configuration?error=invalid");
  }

  let parsedConfig: unknown;

  try {
    parsedConfig = JSON.parse(rawConfig);
  } catch {
    redirect("/admin/configuration?error=json");
  }

  if (
    parsedConfig === null ||
    typeof parsedConfig !== "object" ||
    Array.isArray(parsedConfig)
  ) {
    redirect("/admin/configuration?error=object");
  }

  const { error } = await supabase
    .from("ai_configurations")
    .upsert(
      {
        config_key: "assistant",
        config: parsedConfig,
        updated_by: admin.user.id,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "config_key" }
    );

  if (error) {
    redirect("/admin/configuration?error=save");
  }

  revalidatePath("/admin/configuration");
  redirect("/admin/configuration?saved=1");
}

export default async function AIConfigurationPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requireAdmin();

  const params = await searchParams;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("ai_configurations")
    .select("config")
    .eq("config_key", "assistant")
    .maybeSingle();

  const configuration = data?.config ?? {};

  return (
    <main className="min-h-screen bg-[#090909] px-5 py-10 text-white">
      <div className="mx-auto max-w-4xl">
        <a
          href="/admin"
          className="text-sm text-emerald-400 hover:underline"
        >
          ← Back to Admin Dashboard
        </a>

        <h1 className="mt-7 text-3xl font-bold">
          AI Configuration
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Manage the stored configuration for the ZENTRIX AI assistant.
        </p>

        {params.saved === "1" && (
          <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-400">
            Configuration saved successfully.
          </div>
        )}

        {params.error && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {params.error === "json"
              ? "Invalid JSON. Please correct the configuration syntax."
              : params.error === "object"
                ? "Configuration must be a JSON object."
                : "Unable to save configuration. Please check the database and try again."}
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            Could not load the configuration from Supabase.
          </div>
        )}

        <form action={saveConfiguration} className="mt-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
            <div className="mb-5">
              <h2 className="text-lg font-semibold">
                Assistant Configuration
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                Edit the configuration as valid JSON. Keep the outer
                structure as an object.
              </p>
            </div>

            <textarea
              name="config"
              defaultValue={JSON.stringify(configuration, null, 2)}
              spellCheck={false}
              required
              className="min-h-[350px] w-full rounded-xl border border-white/10 bg-black p-4 font-mono text-sm leading-6 text-emerald-300 outline-none focus:border-emerald-400"
            />

            <button
              type="submit"
              className="mt-6 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400"
            >
              Save Configuration
            </button>
          </div>
        </form>

        <p className="mt-6 text-xs leading-5 text-gray-500">
          Changes are stored in Supabase. They will not alter the live
          assistant&apos;s behaviour until we connect this configuration
          to the chat API in a later step.
        </p>
      </div>
    </main>
  );
}
