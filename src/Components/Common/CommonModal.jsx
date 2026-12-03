import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FiX } from "react-icons/fi";

function CommonModal({
  title,
  Icon,
  children,
  onClose,
  onSubmit,
  onReset,
  submitLabel,
  noValidate = false
}) {
  return (
    <Dialog
      open
      modal={false}
      onOpenChange={(open, details) => {
        if (open) return;
        const target = details?.event?.target;
        if (
          document.querySelector(".swal2-container") ||
          target?.closest?.(".combobox-positioner, .swal2-container")
        ) {
          return;
        }
        onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] animate-in fade-in-0 duration-150"
          onClick={e => {
            if (
              e.target === e.currentTarget &&
              !document.querySelector(".swal2-container")
            ) {
              onClose();
            }
          }}
        />

        <DialogPrimitive.Popup
          data-slot="dialog-content"
          className="fixed top-1/2 left-1/2 z-50 w-full max-w-[440px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-slate-200 bg-card text-card-foreground shadow-2xl outline-none animate-in fade-in-0 zoom-in-95 duration-150"
        >
          <DialogHeader className="flex flex-row items-center justify-between px-6 py-4">
            <DialogTitle className="flex items-center gap-2.5 text-base font-bold text-slate-900">
              {Icon && (
                <span className="flex size-8 items-center justify-center rounded-lg bg-teal-500/10 text-teal-600">
                  <Icon size={16} />
                </span>
              )}
              <span>{title}</span>
            </DialogTitle>

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-8 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500"
              onClick={onClose}
              aria-label="Close modal"
            >
              <FiX size={18} />
            </Button>
          </DialogHeader>

          <Separator />

          <form onSubmit={onSubmit} noValidate={noValidate}>
            <div className="flex flex-col gap-4 px-6 py-5">
              {children}
            </div>

            <Separator />

            <DialogFooter className="flex flex-row items-center justify-end gap-2.5 bg-slate-50/70 px-6 py-3.5">
              <Button
                type="button"
                variant="outline"
                onClick={onReset}
                className="h-9 rounded-lg border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Reset
              </Button>

              <Button
                type="submit"
                className="h-9 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white shadow-xs hover:bg-teal-700"
              >
                {submitLabel}
              </Button>
            </DialogFooter>
          </form>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </Dialog>
  );
}

export default CommonModal;
