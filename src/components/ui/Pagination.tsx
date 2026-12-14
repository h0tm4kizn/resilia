import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  ariaLabel: string;
};

export default function Pagination({ currentPage, totalPages, onPageChange, ariaLabel }: Props) {
  const page = Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1));
  const pages = Math.max(totalPages, 1);
  return <nav className="pagination" aria-label={ariaLabel}>
    <button className="pagination-control" type="button" disabled={page === 1} onClick={() => onPageChange(Math.max(1, page - 1))}><ChevronLeft size={15} aria-hidden="true" />Previous</button>
    <span>Page {page} of {pages}</span>
    <button className="pagination-control" type="button" disabled={page === pages} onClick={() => onPageChange(Math.min(pages, page + 1))}>Next<ChevronRight size={15} aria-hidden="true" /></button>
  </nav>;
}
