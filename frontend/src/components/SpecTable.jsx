const SpecTable = ({ rows }) => (
  <div className="overflow-hidden bg-white rounded-xl shadow-sm">
    <table className="w-full text-start">
      <tbody className="divide-y divide-gray-200">
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th
              scope="row"
              className="w-2/5 px-5 py-4 text-start align-top text-sm font-semibold text-slate-900"
            >
              {label}
            </th>
            <td className="px-5 py-4 align-top text-sm text-slate-600">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default SpecTable;
