import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import { useGetData } from "../hooks/useGetData";

const InnerTable = () => {
  const { data, isLoading, error } = useGetData();
  console.log("data", data);

  // Define columns for table
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: "firstname",
        header: "Name",
        cell: (info) =>
          `${info.row.original.firstname} ${info.row.original.lastname}`,
      },
      {
        accessorKey: "email",
        header: "Email",
      },
      {
        accessorKey: "gender",
        header: "Gender",
      },
      {
        accessorKey: "image",
        header: "Image",
        cell: (info) => (
          <img
            src={info.getValue() as string}
            alt="profile"
            className="w-12 h-12 rounded-full"
          />
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: data || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading)
    return <div className="text-center text-2xl font-semibold">Loading...</div>;
  if (error)
    return (
      <div className="text-center text-2xl font-semibold">Error fetching</div>
    );

  return (
    <div className="p-5">
      {/* Table */}
      <div className="overflow-x-auto border rounded-2xl shadow-md">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-100">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-2 text-left font-semibold border-b"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="border-b px-4 py-2">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InnerTable;
