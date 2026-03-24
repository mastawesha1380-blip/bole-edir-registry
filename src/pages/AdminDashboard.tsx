import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { 
  Users, 
  Search, 
  Trash2, 
  Edit2, 
  Download, 
  Filter,
  LogOut,
  X,
  Check,
  Languages
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { MemberRegistration } from '../types';

export const AdminDashboard: React.FC = () => {
  const { members, deleteMember, updateMember, logout, t, language, setLanguage } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<MemberRegistration>>({});

  const filteredMembers = members.filter(m => 
    m.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.phone_number.includes(searchTerm) ||
    m.website_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categoryCounts = members.reduce((acc, m) => {
    acc[m.category] = (acc[m.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const handleEdit = (member: MemberRegistration) => {
    setEditingId(member.id);
    setEditForm(member);
  };

  const handleSave = () => {
    if (editingId && editForm) {
      updateMember(editingId, editForm);
      setEditingId(null);
      toast.success('Updated successfully');
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      deleteMember(id);
      toast.success('Deleted successfully');
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'am' : 'en');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Sidebar / Topbar */}
      <header className="bg-white border-b border-slate-200 h-16 sticky top-0 z-20">
        <div className="max-w-[1600px] mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-slate-900 text-lg hidden md:block">{t('dashboardTitle')}</h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-sm transition-colors"
            >
              <Languages className="w-4 h-4" />
              {language === 'en' ? 'አማርኛ' : 'English'}
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium text-sm"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{t('logout')}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
          >
            <p className="text-slate-500 text-sm font-medium mb-1">{t('totalMembers')}</p>
            <h2 className="text-3xl font-bold text-slate-900">{members.length}</h2>
          </motion.div>
          
          {Object.entries(categoryCounts).map(([cat, count], idx) => (
            <motion.div 
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (idx + 1) * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
            >
              <p className="text-slate-500 text-sm font-medium mb-1">{t('underCategory')} - {cat}</p>
              <h2 className="text-3xl font-bold text-slate-900">{count}</h2>
            </motion.div>
          ))}
        </div>

        {/* Filters and Actions */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors">
              <Filter className="w-4 h-4" />
              Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 text-sm font-medium transition-colors shadow-sm">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">{t('fullName')}</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">{t('phoneNumber')}</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">{t('websiteName')}</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">{t('category')}</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">{t('childrenCount')}</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600 text-right">{t('actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <AnimatePresence mode="popLayout">
                  {filteredMembers.map((member) => (
                    <motion.tr 
                      key={member.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        {editingId === member.id ? (
                          <input
                            type="text"
                            value={editForm.full_name || ''}
                            onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
                            className="w-full px-2 py-1 border border-indigo-300 rounded focus:ring-1 focus:ring-indigo-500 outline-none text-sm"
                          />
                        ) : (
                          <span className="font-medium text-slate-900">{member.full_name}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {editingId === member.id ? (
                          <input
                            type="text"
                            value={editForm.phone_number || ''}
                            onChange={(e) => setEditForm({ ...editForm, phone_number: e.target.value })}
                            className="w-full px-2 py-1 border border-indigo-300 rounded focus:ring-1 focus:ring-indigo-500 outline-none text-sm"
                          />
                        ) : (
                          member.phone_number
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                         {editingId === member.id ? (
                          <input
                            type="text"
                            value={editForm.website_name || ''}
                            onChange={(e) => setEditForm({ ...editForm, website_name: e.target.value })}
                            className="w-full px-2 py-1 border border-indigo-300 rounded focus:ring-1 focus:ring-indigo-500 outline-none text-sm"
                          />
                        ) : (
                          member.website_name
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                          {member.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{member.children_count}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {editingId === member.id ? (
                            <>
                              <button 
                                onClick={handleSave}
                                className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => setEditingId(null)}
                                className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button 
                                onClick={() => handleEdit(member)}
                                className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDelete(member.id)}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {filteredMembers.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-slate-500 text-sm">No members found matching your search.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};