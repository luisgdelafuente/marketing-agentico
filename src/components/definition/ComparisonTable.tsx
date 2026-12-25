type ComparisonTableProps = {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export function ComparisonTable({ headers, rows }: ComparisonTableProps) {
  return (
    <div className="comparison">
      <table>
        <thead>
          <tr>{headers.map(h => <th scope="col" key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([dimension, ...values]) => (
            <tr key={dimension}>
              <th scope="row">{dimension}</th>
              {values.map((cell, i) => <td key={headers[i + 1]}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
