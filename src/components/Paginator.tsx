'use client';
import Link from 'next/link';

interface PaginatorProps {
  currentPage: number;
  totalPages: number;
  query?: string;
  baseUrl?: string;
}

export function Paginator({ currentPage, totalPages, query = '', baseUrl = '' }: PaginatorProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="mt-4">
      <p className="text-center text-muted mb-2">
        Página {currentPage} de {totalPages}
      </p>
      <ul className="pagination justify-content-center">
        {currentPage > 1 && (
          <li className="page-item">
            <Link
              className="page-link"
              href={`${baseUrl}?page=${currentPage - 1}${query ? `&q=${query}` : ''}`}
            >
              ‹ Anterior
            </Link>
          </li>
        )}

        <li className="page-item active">
          <span className="page-link">{currentPage}</span>
        </li>

        {currentPage < totalPages && (
          <li className="page-item">
            <Link
              className="page-link"
              href={`${baseUrl}?page=${currentPage + 1}${query ? `&q=${query}` : ''}`}
            >
              Siguiente ›
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
