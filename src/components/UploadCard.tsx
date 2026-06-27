import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

export function UploadCard() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <div className="card-soft p-6 h-full flex flex-col">
      <h3 className="text-xl font-bold">Upload Report</h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        Have a new blood test result? Upload it to get instant AI analysis.
      </p>

      <div className="flex-1" />

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        className="hidden"
        onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
      />
      <button
        onClick={() => inputRef.current?.click()}
        className="mt-6 w-full gradient-hero text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-95 hover:shadow-lg active:scale-[0.99] transition-all"
      >
        <UploadCloud className="h-5 w-5" />
        Upload New Report
      </button>
      {fileName && (
        <p className="mt-3 text-xs text-muted-foreground truncate">Selected: {fileName}</p>
      )}
    </div>
  );
}
