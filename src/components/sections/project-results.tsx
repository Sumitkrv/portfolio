import type { ProjectResults } from "@/types/project";

export function ClassificationResults({
  results,
}: {
  results: NonNullable<ProjectResults["classification"]>;
}) {
  const { comparison, baseline } = results;

  return (
    <div className="mt-5 grid gap-4 xl:grid-cols-2">
      <div className="min-w-0 rounded-panel border border-line bg-surface p-3.5 sm:p-5">
        <h3 className="font-extrabold">Classifier comparison</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {comparison.description}
        </p>
        <table className="case-table case-table-comparison mt-3">
          <caption className="sr-only">Accuracy by classifier</caption>
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col" className="text-right">
                Accuracy
              </th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map(({ model, accuracy }) => (
              <tr key={model}>
                <th scope="row" className="font-semibold">
                  {model}
                </th>
                <td className="text-right tabular-nums">{accuracy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="min-w-0 rounded-panel border border-line bg-surface p-3.5 sm:p-5">
        <h3 className="font-extrabold">Logistic regression baseline</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {baseline.description}
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
          {baseline.metrics.map(({ label, value }) => (
            <div key={label} className="border-t border-line pt-2">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="font-extrabold text-accent-strong tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <table className="case-table mt-4 text-center">
          <caption className="mb-2 text-left text-sm font-extrabold">
            Confusion matrix
          </caption>
          <thead>
            <tr>
              <th scope="col" className="text-left">
                Actual class
              </th>
              <th scope="col">Predicted 0</th>
              <th scope="col">Predicted 1</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            <tr>
              <th scope="row" className="text-left font-semibold">
                0
              </th>
              <td>{baseline.matrix.actualNegative[0]}</td>
              <td>{baseline.matrix.actualNegative[1]}</td>
            </tr>
            <tr>
              <th scope="row" className="text-left font-semibold">
                1
              </th>
              <td>{baseline.matrix.actualPositive[0]}</td>
              <td>{baseline.matrix.actualPositive[1]}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
