import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router";

export default function TableView({
  columns = [],
  fetchData,
  pageSizeOptions = [5, 10, 20],
  initialPageSize = 10,
  keyword = "",
  filters = {},
  onRowClick,
  extraUsers = [],
  refreshKey,
}) {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(initialPageSize);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const filtersKey = useMemo(() => JSON.stringify(filters), [filters]);
  const extraUsersKey = useMemo(() => JSON.stringify(extraUsers), [extraUsers]);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line
  }, [page, size, sortBy, sortDir, filtersKey, keyword, extraUsersKey, refreshKey]);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await fetchData({
        page,
        size,
        sortBy,
        sortDir,
        filters: JSON.parse(filtersKey),
        keyword,
      });
      setData(response.content || []);
      setTotalPages(response.totalPages || 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>

      <div className="w-full overflow-x-auto bg-white shadow rounded-lg">
        {loading && <div className="p-2 text-center">Loading...</div>}
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-2 text-left text-sm font-medium text-gray-700 ${
                    col.sortable ? "cursor-pointer" : ""
                  }`}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  {col.label}{" "}
                  {col.sortable && sortBy === col.key && (
                    <span>{sortDir === "asc" ? "▲" : "▼"}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-2 text-center">
                  No data found
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  className="cursor-pointer hover:bg-gray-100"
                  onClick={() => onRowClick && onRowClick(row)}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-4 py-2 text-sm text-gray-700"
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between p-2">
          <div>
            Page {page} of {totalPages}
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-2 py-1 border rounded disabled:opacity-50"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>
            <button
              className="px-2 py-1 border rounded disabled:opacity-50"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
            <select
              className="px-2 py-1 border rounded"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
            >
              {pageSizeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt} / page
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </>
  );
}
