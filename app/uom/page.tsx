import { getSupabase } from '@/utils/supabase';

export default async function UOMPage() {
  const supabase = getSupabase();
  const { data: uoms, error } = await supabase.from('uom').select('*');

  if (error) return <p className="p-10 text-red-500">Error: {error.message}</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Units of Measure</h1>
        <p className="text-slate-500 mb-8">Standard metrics for medical laboratory results</p>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800 text-slate-100">
                <th className="p-4 font-semibold">Unit Name</th>
                <th className="p-4 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {uoms?.map((uom) => (
                <tr key={uom.id} className="hover:bg-slate-50 transition">
                  <td className="p-4 font-bold text-blue-600">{uom.name}</td>
                  <td className="p-4 text-slate-600">{uom.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}