
import React from 'react';
import { Link } from 'react-router-dom';
import { getStores } from '../services/dataService';

const HomePage: React.FC = () => {
  const stores = getStores();

  return (
    <div className="text-center">
      <h1 className="text-4xl font-extrabold text-slate-800 mb-4">店舗を選択してください</h1>
      <p className="text-lg text-slate-600 mb-12">管理したい店舗を選んでシフトを確認・編集します。</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
        {stores.map((store) => (
          <Link
            key={store.id}
            to={`/store/${store.id}`}
            className="block p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out"
          >
            <h2 className="text-2xl font-bold text-blue-600">{store.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
