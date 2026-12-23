
import { requireAdmin } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function createInstruction(formData: FormData) {
  "use server";

  const admin = await requireAdmin();
  const supabase = await createClient();

  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (!title || !content) {
    redirect("/admin/instructions?error=required");
  }

  const { error } = await supabase.from("ai_instructions").insert({
    title,
    content,
    status: "draft",
    version: 1,
    created_by: admin.user.id,
    updated_by: admin.user.id,
  });

  if (error) {
    redirect("/admin/instructions?error=create");
  }

  revalidatePath("/admin/instructions");
  redirect("/admin/instructions?saved=created");
}

async function updateInstruction(formData: FormData) {
  "use server";

  const admin = await requireAdmin();
  const supabase = await createClient();

  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (!id || !title || !content) {
    redirect("/admin/instructions?error=required");
  }

  const { data: existing, error: fetchError } = await supabase
    .from("ai_instructions")
    .select("version")
    .eq("id", id)
    .maybeSingle();

  if (fetchError || !existing) {
    redirect("/admin/instructions?error=notfound");
  }

  const { error } = await supabase
    .from("ai_instructions")
    .update({
      title,
      content,
      version: existing.version + 1,
      updated_by: admin.user.id,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    redirect("/admin/instructions?error=update");
  }

  revalidatePath("/admin/instructions");
  redirect("/admin/instructions?saved=updated");
}

async function changeInstructionStatus(formData: FormData) {
  "use server";

  const admin = await requireAdmin();
  const supabase = await createClient();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");

  if (!id || !["draft", "published", "disabled"].includes(status)) {
    redirect("/admin/instructions?error=status");
  }

  const { error } = await supabase
    .from("ai_instructions")
    .update({
      status,
      updated_by: admin.user.id,
      updated_at: new Date().toISOString(),
      published_at:
        status === "published" ? new Date().toISOString() : null,
    })
    .eq("id", id);

  if (error) {
    redirect("/admin/instructions?error=status");
  }

  revalidatePath("/admin/instructions");
  redirect("/admin/instructions?saved=status");
}

export default async function AIInstructionsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requireAdmin();

  const params = await searchParams;
  const supabase = await createClient();

  const { data: instructions, error } = await supabase
    .from("ai_instructions")
    .select(
      "id, title, content, status, version, created_at, updated_at, published_at"
    )
    .order("created_at", { ascending: false });

  const savedMessages: Record<string, string> = {
    created: "Instruction created successfully.",
    updated: "Instruction updated successfully.",
    status: "Instruction status changed successfully.",
  };

  const errorMessages: Record<string, string> = {
    required: "Please provide both a title and instruction content.",
    create: "Could not create the instruction.",
    update: "Could not update the instruction.",
    notfound: "The selected instruction could not be found.",
    status: "Could not change the instruction status.",
  };

  return (
    <main className="min-h-screen bg-[#090909] px-5 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <a
          href="/admin"
          className="text-sm text-emerald-400 hover:underline"
        >
          ← Back to Admin Dashboard
        </a>

        <div className="mt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
            ZENTRIX CONTROL
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            AI Instructions
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Create and manage the behavioural instructions for the
            ZENTRIX AI assistant.
          </p>
        </div>

        {params.saved && savedMessages[params.saved] && (
          <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-400">
            {savedMessages[params.saved]}
          </div>
        )}

        {params.error && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {errorMessages[params.error] ??
              "An unexpected error occurred."}
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            Could not load instructions from Supabase. Check your
            database permissions.
          </div>
        )}

        <section className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
          <h2 className="text-xl font-semibold">
            Create New Instruction
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            New instructions are saved as drafts until you publish them.
          </p>

          <form action={createInstruction} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Instruction Title
              </label>
              <input
                name="title"
                type="text"
                required
                maxLength={150}
                placeholder="e.g. Response Accuracy"
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Instruction Content
              </label>
              <textarea
                name="content"
                required
                rows={7}
                placeholder="Write the instruction that should guide the AI..."
                className="w-full rounded-xl border border-white/10 bg-black p-4 text-sm leading-6 text-white outline-none focus:border-emerald-400"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400"
            >
              Create Instruction
            </button>
          </form>
        </section>

        <section className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">
                Existing Instructions
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Review, edit and control saved instructions.
              </p>
            </div>

            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
              {instructions?.length ?? 0} total
            </span>
          </div>

          {!instructions?.length && !error && (
            <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-gray-500">
              No instructions created yet.
            </div>
          )}

          <div className="space-y-5">
            {instructions?.map((instruction) => (
              <article
                key={instruction.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {instruction.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Version {instruction.version}
                    </p>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 text-xs ${
                      instruction.status === "published"
                        ? "border-emerald-500/30 text-emerald-400"
                        : instruction.status === "disabled"
                          ? "border-red-500/30 text-red-400"
                          : "border-yellow-500/30 text-yellow-400"
                    }`}
                  >
                    {instruction.status}
                  </span>
                </div>

                <form action={updateInstruction} className="mt-6 space-y-4">
                  <input
                    type="hidden"
                    name="id"
                    value={instruction.id}
                  />

                  <div>
                    <label className="mb-2 block text-xs text-gray-400">
                      Title
                    </label>
                    <input
                      name="title"
                      type="text"
                      required
                      maxLength={150}
                      defaultValue={instruction.title}
                      className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-gray-400">
                      Content
                    </label>
                    <textarea
                      name="content"
                      required
                      rows={6}
                      defaultValue={instruction.content}
                      className="w-full rounded-xl border border-white/10 bg-black p-4 text-sm leading-6 text-white outline-none focus:border-emerald-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    Save Changes
                  </button>
                </form>

                <div className="my-6 border-t border-white/10" />

                <div className="flex flex-wrap items-center gap-3">
                  {(
                    ["draft", "published", "disabled"] as const
                  ).filter((status) => status !== instruction.status).map(
                    (status) => (
                      <form
                        key={status}
                        action={changeInstructionStatus}
                      >
                        <input
                          type="hidden"
                          name="id"
                          value={instruction.id}
                        />
                        <input
                          type="hidden"
                          name="status"
                          value={status}
                        />
                        <button
                          type="submit"
                          className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                            status === "published"
                              ? "bg-emerald-500 text-black hover:bg-emerald-400"
                              : status === "disabled"
                                ? "border border-red-500/30 text-red-400 hover:bg-red-500/10"
                                : "border border-white/15 text-gray-300 hover:bg-white/10"
                          }`}
                        >
                          {status === "published"
                            ? "Publish"
                            : status === "disabled"
                              ? "Disable"
                              : "Move to Draft"}
                        </button>
                      </form>
                    )
                  )}
                </div>

                <p className="mt-5 text-xs text-gray-500">
                  Last updated:{" "}
                  {instruction.updated_at
                    ? new Date(instruction.updated_at).toLocaleString()
                    : "Not available"}
                </p>
              </article>
            ))}
          </div>
        </section>

        <p className="mt-10 text-xs leading-6 text-gray-500">
          Instructions are currently managed and stored in Supabase.
          Publishing changes their database status; connecting published
          instructions to the live assistant will be a separate step.
        </p>
      </div>
    </main>
  );
}
