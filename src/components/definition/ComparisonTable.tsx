import React from 'react';
type ComparisonTableProps = {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};
export function ComparisonTable({ headers, rows }: ComparisonTableProps) {
  return (
    <div className="my-6 overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-surface2">
          <tr>
            {headers.map((h, i) =>
            <th
              key={i}
              scope="col"
              className="border-b border-border px-4 py-3 text-xs uppercase tracking-wider text-text-tertiary font-medium">
              
                {h}
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) =>
          <tr
            key={ri}
            className="border-b border-border last:border-0 align-top">
            
              {row.map((cell, ci) =>
            <td
              key={ci}
              className={`px-4 py-4 ${ci === 0 ? 'font-medium text-text-primary' : 'text-text-secondary'}`}>
              
                  {cell}
                </td>
            )}
            </tr>
          )}
        </tbody>
      </table>
    </div>);

}