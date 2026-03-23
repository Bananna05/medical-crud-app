import { getSupabase } from '@/utils/supabase';

export default async function MedicalTestsPage() {
  const supabase = getSupabase();
  // We fetch the data using Supabase's join syntax (Inner Join)
  const { data: tests, error } = await supabase
    .from('medicaltests')
    .select(`
      id,
      name,
      normalmin,
      normalmax,
      testcategories ( name ),
      uom ( name )
    `);

  if (error) return <p>Error loading tests: {error.message}</p>;

  return (
  <div className="min-h-screen bg-slate-50 p-8">
    <div className="max-w-5xl mx-auto">
      {/* Header Section */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Medical Test Directory</h1>
          <p className="text-slate-500">Manage and view diagnostic test ranges</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm transition">
          + Add New Test
        </button>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800 text-slate-100">
              <th className="p-4 font-semibold">Test Name</th>
              <th className="p-4 font-semibold text-center">Category</th>
              <th className="p-4 font-semibold text-center">Unit</th>
              <th className="p-4 font-semibold text-right">Reference Range</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tests?.map((test: any) => (
              <tr key={test.id} className="hover:bg-blue-50/50 transition-colors">
                <td className="p-4 font-medium text-slate-700">{test.name}</td>
                <td className="p-4 text-center">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                    {test.testcategories?.name}
                  </span>
                </td>
                <td className="p-4 text-center text-slate-600 italic">
                  {test.uom?.name}
                </td>
                <td className="p-4 text-right font-mono text-slate-800">
                  <span className="text-green-600">{test.normalmin}</span> 
                  <span className="mx-2 text-slate-300">—</span> 
                  <span className="text-red-600">{test.normalmax}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Empty State */}
      {tests?.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl mt-4 border-2 border-dashed border-slate-200">
          <p className="text-slate-400 italic">No medical tests found in the database.</p>
        </div>
      )}
    </div>
  </div>
);
}