'use client';
import { useEffect, useState } from 'react';

type Org = {
  id: string;
  name: string;
  description?: string;
  city?: string;
  category?: string;
  employees?: { id: string; fullName: string; position: string }[];
};

export default function Home() {
  const [q, setQ] = useState('');
  const [items, setItems] = useState<Org[]>([]);
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

  const search = async () => {
    const url = new URL(`${api}/api/orgs`);
    if (q) url.searchParams.set('q', q);
    const res = await fetch(url.toString());
    setItems(await res.json());
  };

  useEffect(() => { search(); }, []);

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Шар ном — Байгууллагын лавлах</h1>
        <a href="/admin" className="text-sm underline">Админ нэвтрэх (mock)</a>
      </header>

      <div className="flex gap-2">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Байгууллага, ажилтан, албан тушаал..."
          className="flex-1 border rounded-lg px-3 py-2"
        />
        <button onClick={search} className="px-4 py-2 rounded-lg bg-black text-white">Хайх</button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {items.map(org => (
          <div key={org.id} className="bg-white shadow rounded-xl p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">{org.name}</h3>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">{org.category || 'Тодорхойгүй'}</span>
            </div>
            {org.description && <p className="text-sm text-gray-600 mt-2">{org.description}</p>}
            <div className="mt-3">
              <p className="text-sm text-gray-700">Хот: {org.city || '—'}</p>
            </div>
            {org.employees?.length ? (
              <ul className="mt-3 space-y-1 text-sm">
                {org.employees.map(e => (
                  <li key={e.id} className="flex justify-between">
                    <span>{e.fullName}</span>
                    <span className="text-gray-500">{e.position}</span>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-gray-500 mt-2">Ажилтны бүртгэл алга.</p>}
          </div>
        ))}
      </div>
    </main>
  );
}
