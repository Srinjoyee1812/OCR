import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { useRef, useState } from "react";
import { UploadCloud, FileCheck2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/upload")({
  head: () => ({ meta: [{ title: "Upload Report — HemaCare" }] }),
  component: UploadPage,
});

interface FormValues { reportType: string; notes: string }

function UploadPage() {
  const { register, handleSubmit, reset } = useForm<FormValues>({ defaultValues: { reportType: "CBC", notes: "" } });
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [done, setDone] = useState(false);

  const onSubmit = (_data: FormValues) => {
    setDone(true);
    setTimeout(() => { setDone(false); reset(); setFile(null); }, 2200);
  };

  return (
    <AppShell title="Upload Report">
      <form onSubmit={handleSubmit(onSubmit)} className="card-soft p-8 max-w-3xl">
        <h2 className="text-xl font-bold">New Blood Report</h2>
        <p className="mt-1 text-sm text-muted-foreground">Add a recent blood test (mock upload — no data is sent).</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold">Report Type</span>
            <select {...register("reportType")} className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm">
              <option>CBC</option><option>Lipid Profile</option><option>Comprehensive Metabolic Panel</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Notes</span>
            <input {...register("notes")} className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm" placeholder="Optional" />
          </label>
        </div>

        <div
          onClick={() => inputRef.current?.click()}
          className="mt-6 border-2 border-dashed border-border rounded-2xl p-10 text-center cursor-pointer hover:border-primary hover:bg-accent/30 transition-colors"
        >
          <UploadCloud className="mx-auto h-10 w-10 text-primary" />
          <p className="mt-3 font-semibold">Click to select a file</p>
          <p className="text-xs text-muted-foreground mt-1">PDF, PNG or JPG — up to 10 MB</p>
          <input ref={inputRef} type="file" className="hidden" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          {file && <p className="mt-4 inline-flex items-center gap-2 text-sm text-primary font-semibold"><FileCheck2 className="h-4 w-4" />{file.name}</p>}
        </div>

        <button type="submit" className="mt-6 gradient-hero text-white font-semibold px-6 py-3 rounded-xl hover:opacity-95 transition-opacity">
          {done ? "Uploaded ✓" : "Submit Report"}
        </button>
      </form>
    </AppShell>
  );
}
