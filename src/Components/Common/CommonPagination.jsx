import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50, 100];

function CommonPagination({
  page,
  pageSize,
  total,
  setPage,
  setPageSize
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const startRecord = total === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endRecord = Math.min(safePage * pageSize, total);

  function getPageNumbers() {
    const pages = [];
    const delta = 1;
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - safePage) <= delta) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "ellipsis") {
        pages.push("ellipsis");
      }
    }
    return pages;
  }

  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-4">
      <span className="text-xs font-medium text-slate-500">
        {total === 0
          ? "Showing 0 of 0 records"
          : `Showing ${startRecord}-${endRecord} of ${total} records`}
      </span>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Rows:</span>
          <Select
            value={String(pageSize)}
            onValueChange={val => {
              setPageSize(Number(val));
              setPage(1);
            }}
          >
            <SelectTrigger
              size="sm"
              className="h-8 w-20 rounded-lg border-slate-200 bg-white text-xs text-slate-700 shadow-xs"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="min-w-20 rounded-xl">
              {PAGE_SIZE_OPTIONS.map(opt => (
                <SelectItem key={opt} value={String(opt)} className="rounded-lg text-xs">
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                className={`h-8 rounded-lg px-2.5 text-xs ${
                  safePage <= 1 ? "pointer-events-none opacity-40" : "cursor-pointer"
                }`}
                onClick={e => {
                  e.preventDefault();
                  if (safePage > 1) setPage(safePage - 1);
                }}
              />
            </PaginationItem>

            {getPageNumbers().map((p, idx) =>
              p === "ellipsis" ? (
                <PaginationItem key={`ellipsis-${idx}`}>
                  <PaginationEllipsis className="size-8" />
                </PaginationItem>
              ) : (
                <PaginationItem key={p}>
                  <PaginationLink
                    href="#"
                    isActive={p === safePage}
                    className={`size-8 rounded-lg text-xs cursor-pointer ${
                      p === safePage
                        ? "border-teal-600 bg-teal-600 text-white hover:bg-teal-700 hover:text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                    onClick={e => {
                      e.preventDefault();
                      setPage(p);
                    }}
                  >
                    {p}
                  </PaginationLink>
                </PaginationItem>
              )
            )}

            <PaginationItem>
              <PaginationNext
                href="#"
                className={`h-8 rounded-lg px-2.5 text-xs ${
                  safePage >= totalPages ? "pointer-events-none opacity-40" : "cursor-pointer"
                }`}
                onClick={e => {
                  e.preventDefault();
                  if (safePage < totalPages) setPage(safePage + 1);
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

export default CommonPagination;
