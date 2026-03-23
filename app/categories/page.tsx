import { getSupabase } from '@/utils/supabase';

export default async function CategoriesPage() {
  const supabase = getSupabase();
  const { data: categories, error } = await supabase.from('testcategories').select('*');

  if (error) return <p className="p-10 text-red-500">Error: {error.message}</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Test Categories</h1>
        <p className="text-slate-500 mb-8">Classifications for diagnostic medical testing</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories?.map((cat) => (
            <div key={cat.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-500">Category ID: {cat.id}</span>
              <h2 className="text-xl font-bold text-slate-800 mt-1">{cat.name}</h2>
              <p className="text-slate-600 mt-2 text-sm leading-relaxed">{cat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}