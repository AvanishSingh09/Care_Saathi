import { ExportIcon, PlusIcon, SaveIcon } from "./CommonIcons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { cn } from "cn";

function CommonSelect({
  value,
  onChange,
  options,
  className = "filter-select"
}) {
  const isRowsSelect = className?.includes("rows-select");

  return (
    <Select
      value={String(value)}
      onValueChange={val => onChange(val)}
    >
      <SelectTrigger
        size="sm"
        className={cn(
          "h-9 rounded-lg border-slate-200 bg-white text-slate-700 shadow-xs hover:bg-slate-50",
          isRowsSelect ? "w-20" : "min-w-30",
          className
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        className={cn(
          "rounded-xl",
          isRowsSelect ? "min-w-20" : "min-w-36"
        )}
      >
        {options.map(option => (
          <SelectItem
            key={option}
            value={String(option)}
            className="rounded-lg text-sm"
          >
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function TotalRecords({ total }) {
  return (
    <Badge
      variant="secondary"
      className="h-8 gap-2 rounded-full border border-teal-200/80 bg-teal-50/80 px-3 text-xs font-semibold text-teal-800"
    >
      <span className="size-2 rounded-full bg-teal-500" />
      Total Records: {total}
    </Badge>
  );
}

function ExportButton({ onClick }) {
  return (
    <Button
      type="button"
      onClick={onClick}
      className="h-9 rounded-lg bg-amber-500 px-4 text-xs font-semibold text-white shadow-xs hover:bg-amber-600"
    >
      <ExportIcon />
      Export
    </Button>
  );
}

function AddButton({ onClick, label }) {
  return (
    <Button
      type="button"
      onClick={onClick}
      className="h-9 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white shadow-xs hover:bg-teal-700"
    >
      <PlusIcon />
      {label}
    </Button>
  );
}


function SaveButton({
  onClick,
  label = "Save",
  disabled = false  
}) {
  return (
    <button
      type="button"
      className="btn btn-save"
      onClick={onClick}
      disabled={disabled}
    >
      <SaveIcon size={16} />

      {label}

    </button>
  );
}

export {
  CommonSelect,
  TotalRecords,
  ExportButton,
  AddButton,
  SaveButton
};
