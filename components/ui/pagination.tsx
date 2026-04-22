import Link from "next/link";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  visiblePages: number[];
};

function createPageHref(page: number) {
  return page <= 1 ? "/" : `/?page=${page}`;
}

export function Pagination({
  currentPage,
  totalPages,
  visiblePages,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const showLeftEllipsis = visiblePages[0] > 1;
  const showRightEllipsis = visiblePages[visiblePages.length - 1] < totalPages;

  return (
    <nav
      aria-label="Пагинация каталога"
      className="flex flex-wrap items-center justify-center gap-3"
    >
      <PageLink
        href={createPageHref(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
      >
        <ChevronLeft className="size-4" />
        Назад
      </PageLink>

      {showLeftEllipsis ? (
        <>
          <PageNumber href={createPageHref(1)} isActive={currentPage === 1}>
            1
          </PageNumber>
          <Ellipsis />
        </>
      ) : null}

      {visiblePages.map((page) => (
        <PageNumber
          key={page}
          href={createPageHref(page)}
          isActive={page === currentPage}
        >
          {page}
        </PageNumber>
      ))}

      {showRightEllipsis ? (
        <>
          <Ellipsis />
          <PageNumber
            href={createPageHref(totalPages)}
            isActive={currentPage === totalPages}
          >
            {totalPages}
          </PageNumber>
        </>
      ) : null}

      <PageLink
        href={createPageHref(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
      >
        Вперед
        <ChevronRight className="size-4" />
      </PageLink>
    </nav>
  );
}

function PageLink({
  href,
  disabled,
  children,
}: {
  href: string;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={disabled ? "#" : href}
      aria-disabled={disabled}
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-full border border-[#e4e7ec] bg-white px-5 text-sm font-semibold text-[#231F20] transition",
        disabled
          ? "pointer-events-none opacity-40"
          : "hover:border-[#F7D22D] hover:bg-[#fff4c8] hover:text-black"
      )}
    >
      {children}
    </Link>
  );
}

function PageNumber({
  href,
  isActive,
  children,
}: {
  href: string;
  isActive?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold transition",
        isActive
          ? "bg-[#F7D22D] text-[#231F20] shadow-[0_10px_24px_rgba(247,210,45,0.35)]"
          : "border border-[#e4e7ec] bg-white text-[#231F20] hover:border-[#F7D22D] hover:bg-[#fff4c8]"
      )}
    >
      {children}
    </Link>
  );
}

function Ellipsis() {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e4e7ec] bg-white text-[#8b8f99]">
      <MoreHorizontal className="size-4" />
    </span>
  );
}
