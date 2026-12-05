import { ExportButton, AddButton } from "./CommonControl";
import { cn } from "@/lib/utils";

function CommonPageHeader({
  title,
  Icon,
  onExport,
  onAdd,
  addLabel
}) {
  return (
   <div
  className={cn(
    "page-header",
    "flex w-full items-center justify-between",
    "rounded-lg border border-slate-800",
    "bg-[#0f293a] px-5 py-4 mb-4"
  )}
>
      <div className="page-title">
        <div className="flex size-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-700 ring-1 ring-teal-500/20">
          {Icon && <Icon size={20} />}
        </div>
        <h1 className="text-white font-bold tracking-tight text-slate-900">
          {title}
        </h1>
      </div>

      <div className="header-actions">
        <ExportButton onClick={onExport} />
        <AddButton onClick={onAdd} label={addLabel} />
      </div>
    </div>
  );
}

export default CommonPageHeader;
