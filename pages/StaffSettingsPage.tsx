
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStaff, saveStaff, getStoreById } from '../services/dataService';
import { Staff, Store } from '../types';

const StaffSettingsPage: React.FC = () => {
  const { storeId } = useParams<{ storeId: string }>();
  const navigate = useNavigate();
  const [store, setStore] = useState<Store | null>(null);
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [newStaffName, setNewStaffName] = useState('');

  useEffect(() => {
    if (storeId) {
      setStore(getStoreById(storeId) || null);
      setStaffList(getStaff(storeId));
    }
  }, [storeId]);

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStaffName.trim() && storeId) {
      const newStaff: Staff = {
        id: `${storeId}-${new Date().getTime()}`,
        name: newStaffName.trim(),
      };
      setStaffList([...staffList, newStaff]);
      setNewStaffName('');
    }
  };

  const handleRemoveStaff = (id: string) => {
    setStaffList(staffList.filter((staff) => staff.id !== id));
  };

  const handleSaveChanges = () => {
    if (storeId) {
      saveStaff(storeId, staffList);
      alert('スタッフリストを保存しました。');
      navigate(`/store/${storeId}`);
    }
  };
  
  if (!store) {
    return <div className="text-center text-xl font-bold">店舗が見つかりません。</div>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-2">スタッフ名設定</h1>
      <h2 className="text-xl font-semibold text-blue-600 mb-6">{store.name}</h2>

      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-2">現在のスタッフ</h3>
        {staffList.length > 0 ? (
          <ul className="space-y-2">
            {staffList.map((staff) => (
              <li
                key={staff.id}
                className="flex justify-between items-center p-3 bg-slate-50 rounded-md"
              >
                <span className="text-slate-800">{staff.name}</span>
                <button
                  onClick={() => handleRemoveStaff(staff.id)}
                  className="px-2 py-1 text-xs font-semibold text-white bg-red-500 rounded-md hover:bg-red-600"
                >
                  削除
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500">スタッフが登録されていません。</p>
        )}
      </div>

      <form onSubmit={handleAddStaff} className="mb-8">
        <h3 className="text-lg font-semibold mb-2">新しいスタッフを追加</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={newStaffName}
            onChange={(e) => setNewStaffName(e.target.value)}
            placeholder="スタッフ名を入力"
            className="flex-grow mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            追加
          </button>
        </div>
      </form>

      <div className="flex justify-end gap-4 border-t pt-6">
        <button
          onClick={() => navigate(`/store/${storeId}`)}
          className="px-6 py-2 text-sm font-medium text-slate-700 bg-slate-100 border border-transparent rounded-md hover:bg-slate-200"
        >
          戻る
        </button>
        <button
          onClick={handleSaveChanges}
          className="px-6 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
        >
          変更を保存
        </button>
      </div>
    </div>
  );
};

export default StaffSettingsPage;
